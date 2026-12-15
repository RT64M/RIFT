(()=>{var Dm=Object.defineProperty;var R1=(t,e,n)=>e in t?Dm(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var I1=(t,e)=>{for(var n in e)Dm(t,n,{get:e[n],enumerable:!0})};var Bo=(t,e,n)=>R1(t,typeof e!="symbol"?e+"":e,n);function P1(t){return/^zh(?:$|[-_])/i.test(t)?"zh-CN":"en"}var kf=typeof document>"u"?"zh-CN":P1(navigator.language||navigator.languages?.[0]||"en"),Yr=kf==="zh-CN",S=(t,e)=>Yr?t:e;var yc={\u62D6\u52A8\u65CB\u8F6C\u8F66\u8EAB:"Drag to rotate the bike",\u5149\u5899\u751F\u5B58:"Light Wall Survival",\u89C2\u6218:"Spectate",\u56DE\u653E:"Replays",\u7ECF\u5178\u6218\u672F:"Classic tactics","\u5168\u90E8\u9009\u81EA\u6B63\u5E38\u53D1\u8F66\u7684 AI \u5BF9\u5C40\u3002\u6253\u5F00\u7247\u6BB5\u53EF\u4ECE\u53D1\u8F66\u5F00\u59CB\u89C2\u6218\u3002":"All clips come from standard AI matches. Open a clip to watch from the start.",\u5173\u95ED:"Close","\u5168\u573A\u7531 AI \u9A7E\u9A76":"All riders are AI-controlled",\u968F\u65F6\u63A5\u624B\u81EA\u5DF1\u7684\u8D5B\u8F66:"Take over while your rider is in play",\u5F00\u5C40\u89C2\u6218:"Spectate",\u751F\u5B58\u699C:"Scores",\u8F66\u961F\u6218:"Team Battle",\u5355\u8F66\u7A81\u56F4:"Breakout",\u81EA\u7531\u751F\u5B58:"Free-for-All",\u8FDB\u5165\u7ADE\u6280\u573A:"Enter Arena",\u56DE\u8F66:"ENTER",\u7CBE\u5F69\u56DE\u653E:"Highlights",\u7ECF\u5178\u56DE\u653E:"Classic replay",\u7A7A\u4E2D\u622A\u51FB:"Air intercept",\u53EF\u63A5\u7BA1\u89C2\u6218:"Watch & Take Over",\u9A7E\u9A76\u6307\u5357:"Rider Guide",\u5207\u6362\u8D5B\u5236:"Change mode",\u8F66\u8EAB\u6D82\u88C5:"Paint",\u62D6\u52A8\u65CB\u8F6C:"DRAG TO ROTATE","\u753B\u8D28 G":"Quality G",\u753B\u8D28:"Quality",\u81EA\u52A8:"Auto",\u58F0\u97F3:"Sound","\u58F0\u97F3 M":"Sound M",\u5168\u5C4F:"Fullscreen","\u5168\u5C4F F":"Fullscreen F",\u6218\u672F\u663E\u793A:"Tactics",\u5207\u6362\u8F66\u624B:"Next rider","\u5207\u6362\u64AD\u653E\u901F\u5EA6 [Y]":"Playback speed [Y]",\u770B\u5939\u51FB:"Jump to pincer","\u6682\u505C Esc":"Pause Esc",\u5207\u6362\u89C6\u89D2:"Switch camera","\u5207\u6362\u89C6\u89D2 C":"Switch camera C","\u6218\u672F\u5730\u56FE Z":"Tactical map Z",\u6218\u672F\u5730\u56FE:"Map","\u6218\u672F\u4FEF\u89C6 X":"Overhead view X",\u6218\u672F\u4FEF\u89C6:"Overhead",\u51B2\u523A:"Boost",\u8F6C\u5411:"Steer",\u52A0\u901F:"Gas",\u5239\u8F66:"Brake",\u7A7A\u683C:"Space",\u817E\u8DC3:"Jump",\u89C6\u89D2:"Camera",\u5B8C\u5168\u51FB\u6BC1:"Destroyed","\u5DE6\u53F3\u6ED1\u52A8\u8F6C\u5411\uFF0C\u677E\u5F00\u56DE\u6B63":"Slide left or right to steer. Release to center.",\u8DEF\u7EBF\u56DE\u653E:"Route replay","\u56DE\u8F66 \u21B5":"ENTER \u21B5",\u91CD\u65B0\u5F00\u59CB:"Restart",\u8FD4\u56DE\u8F66\u5E93:"Garage",\u6218\u672F\u4E0E\u8DEF\u7EBF\u56DE\u653E:"Tactics and route replay","\u5173\u95ED\u3000ESC":"Close ESC",\u5168\u573A\u8F66\u624B\u4E0E\u8F68\u8FF9:"Riders and tracks","\u5207\u6362\u8F66\u961F\u6A21\u5F0F Q":"Cycle squad mode Q",\u8F66\u624B:"Rider",\u67E5\u770B\u65F6\u95F4:"Replay time",\u8DEF\u7EBF\u7C7B\u578B:"Route type",\u884C\u9A76\u8DEF\u7EBF:"Tracks",\u5149\u5899\u8DEF\u7EBF:"Light walls",\u56DE\u653E\u89C6\u89D2:"Replay camera",\u5BFC\u64AD:"Director",\u4E3B\u89D2\u8DDF\u8F66:"Follow rider",\u7B2C\u4E00\u4EBA\u79F0:"First person",\u4FEF\u89C6:"Overhead",\u89C2\u770B\u5168\u5C40:"Full match","\u8FD4\u56DE\u7ED3\u7B97\u3000ESC":"Results ESC",\u7CBE\u5F69\u7247\u6BB5:"Highlight clip",\u6682\u505C:"Pause",\u4ECE\u5934\u770B:"Restart",\u91CD\u70B9\u6162\u653E:"Slow highlights",\u518D\u6B21\u4FDD\u5B58:"Save again","\u5BFC\u51FA MP4":"Export MP4","RIFT\u3000 //\u3000 \u6B63\u5728\u88C5\u914D\u8D5B\u8F66":"RIFT  //  Assembling bikes",\u590D\u5236\u94FE\u63A5:"Copy link",\u6B63\u5728\u52A0\u8F7D\u7ADE\u6280\u573A:"Loading arena",\u91CD\u65B0\u52A0\u8F7D:"Retry","\u8BF7\u5F00\u542F JavaScript \u540E\u5237\u65B0\u9875\u9762\u3002":"Enable JavaScript and reload."};function zm(){if(document.documentElement.lang=kf,Yr)return;document.title=document.title.replace("\u5149\u5899\u751F\u5B58","Light Wall Survival");for(let n of document.querySelectorAll('meta[name=description],meta[property="og:description"]'))n.content="Ride across three levels, jump light walls and coordinate with your squad. Play, spectate or watch highlights.";let t=document.querySelector('meta[property="og:title"]');t&&(t.content=document.title);let e=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);for(;e.nextNode();){let n=e.currentNode;if(n.parentElement.tagName==="SCRIPT")continue;let i=n.data.trim();Object.hasOwn(yc,i)&&(n.data=n.data.replace(i,yc[i]))}for(let n of document.querySelectorAll("[title],[aria-label]"))for(let i of["title","aria-label"]){let r=n.getAttribute(i);Object.hasOwn(yc,r)&&n.setAttribute(i,yc[r])}}var k1={\u534F\u540C\u4F5C\u6218:"Team play",\u4E24\u7FFC\u5939\u903C:"Pincer",\u7A7A\u4E2D\u62E6\u622A:"Air intercept",\u8FD1\u8DDD\u5C01\u9501:"Close block",\u8DC3\u5899\u7A81\u56F4:"Wall vault",\u8FDE\u7EED\u5C01\u9501:"Streak",\u7A81\u56F4\u53CD\u51FB:"Counter",\u51B3\u80DC\u5C01\u9501:"Winning block",\u6DF7\u6218\u622A\u51FB:"Melee intercept",\u7A7A\u4E2D\u53CC\u622A:"Double air intercept",\u6211\u7684\u51FA\u5C40:"My elimination",\u51B3\u80DC:"Match point"};function mr(t){return Yr?t:t.split(" \xB7 ").map(e=>k1[e]??e).join(" \xB7 ")}function _c(t){return t+(Yr?" \u6BB5":t===1?" clip":" clips")}function Um(t,e,n,i){let r=new Set,s=new Map,a=0,o=0,l=null,c=0;function h(v){if(l?.id!==v.pointerId)return;let _=(v.clientX-l.center)/l.travel,y=Math.min(1,Math.max(0,(Math.abs(_)-.14)/.86)),M=y?Math.sign(_)*y*(.65+.35*y):0;c!==M&&(c=M,i.style.setProperty("--turn",c),i.setAttribute("aria-valuenow",Math.round(c*100)))}function f(){l&&(l=null,c=0,i.classList.remove("down"),i.style.removeProperty("--turn"),i.setAttribute("aria-valuenow","0"))}i&&(i.onpointerdown=v=>{if(v.preventDefault(),l||!e()||v.button!==0)return;let{left:_,width:y}=i.getBoundingClientRect();i.setPointerCapture(v.pointerId),l={id:v.pointerId,center:_+y/2,travel:y*.33},i.classList.add("down"),h(v)},i.onpointermove=h,i.onpointerup=i.onpointercancel=i.onlostpointercapture=v=>{l?.id===v.pointerId&&f()});function d(v){(v==="KeyS"||v==="ArrowDown")&&n()&&(o=.067),(v==="Space"||v==="KeyE")&&(a=.17)}function u(v){e()&&(r.add(v),d(v))}function m(v,_){if(r.has(v)||r.has(_))return!0;for(let{dataset:y}of s.values())if(y.key===v||y.key===_)return!0;return!1}for(let v of t){v.onpointerdown=y=>{y.preventDefault(),e()&&(v.setPointerCapture(y.pointerId),s.set(y.pointerId,v),d(v.dataset.key),v.classList.add("down"))};let _=y=>{s.get(y.pointerId)===v&&(s.delete(y.pointerId),[...s.values()].includes(v)||v.classList.remove("down"))};v.onpointerup=v.onpointercancel=v.onlostpointercapture=_}function x(){f(),o=a=0,r.clear();for(let v of s.values())v.classList.remove("down");s.clear()}function g(){return{steer:c||+m("ArrowRight","KeyD")-m("ArrowLeft","KeyA"),gas:m("ArrowUp","KeyW"),brake:m("ArrowDown","KeyS")||o>0,jump:a>0,boost:m("ShiftLeft","ShiftRight")}}function p(v,_,y){o>0&&(o=Math.max(0,o-_),o||(v.brake=m("KeyS","ArrowDown"))),v.jump&&(a=y>5.96?0:Math.max(0,a-_),v.jump=a>0)}return{down:u,up:v=>r.delete(v),clear:x,read:g,advance:p}}var o0=0,pd=1,l0=2;var md=1,c0=2,Zi=3,Pi=0,vn=1,qt=2,br=0,Sr=1,ii=2,gd=3,xd=4,u0=5,ns=100,h0=101,f0=102,d0=103,p0=104,m0=200,g0=201,x0=202,v0=203,Yc=204,Zc=205,y0=206,_0=207,M0=208,S0=209,w0=210,T0=211,E0=212,A0=213,C0=214,_u=0,Mu=1,Su=2,Ls=3,wu=4,Tu=5,Eu=6,Au=7,vd=0,b0=1,R0=2,Rr=0,I0=1,P0=2,k0=3,L0=4,D0=5,z0=6,U0=7;var yd=300,Os=301,Bs=302,Cu=303,bu=304,_l=306,Kc=1e3,es=1001,$c=1002,Wn=1003,N0=1004;var Ml=1005;var ki=1006,Ru=1007;var os=1008;var Ki=1009,_d=1010,Md=1011,Ya=1012,Iu=1013,ls=1014,Li=1015,Za=1016,Pu=1017,ku=1018,Ka=1020,Sd=35902,wd=35899,Td=1021,Ed=1022,gi=1023,Fa=1026,$a=1027,Lu=1028,Du=1029,Ad=1030,zu=1031;var Uu=1033,Sl=33776,wl=33777,Tl=33778,El=33779,Nu=35840,Fu=35841,Ou=35842,Bu=35843,Vu=36196,Hu=37492,Gu=37496,Wu=37808,Xu=37809,qu=37810,Yu=37811,Zu=37812,Ku=37813,$u=37814,ju=37815,Ju=37816,Qu=37817,eh=37818,th=37819,nh=37820,ih=37821,rh=36492,sh=36494,ah=36495,oh=36283,lh=36284,ch=36285,uh=36286;var jo=2300,jc=2301,qc=2302,ad=2400,od=2401,ld=2402;var F0=3200,O0=3201;var B0=0,V0=1,Ir="",ln="srgb",Ds="srgb-linear",Jo="linear",bt="srgb";var ks=7680;var cd=519,H0=512,G0=513,W0=514,Cd=515,X0=516,q0=517,Y0=518,Z0=519,Jc=35044,hh=35048;var bd="300 es",Ii=2e3,Qo=2001;var wr=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let n=this._listeners;if(n===void 0)return;let i=n[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Lf=Math.PI/180,Qc=180/Math.PI;function ts(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Sn[t&255]+Sn[t>>8&255]+Sn[t>>16&255]+Sn[t>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[n&63|128]+Sn[n>>8&255]+"-"+Sn[n>>16&255]+Sn[n>>24&255]+Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]).toLowerCase()}function mt(t,e,n){return Math.max(e,Math.min(n,t))}function L1(t,e){return(t%e+e)%e}function Df(t,e,n){return(1-n)*t+n*e}function qi(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Lt(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var $e=class t{constructor(e=0,n=0){t.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=mt(this.x,e.x,n.x),this.y=mt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=mt(this.x,e,n),this.y=mt(this.y,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tr=class{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let l=i[r+0],c=i[r+1],h=i[r+2],f=i[r+3],d=s[a+0],u=s[a+1],m=s[a+2],x=s[a+3];if(o===0){e[n+0]=l,e[n+1]=c,e[n+2]=h,e[n+3]=f;return}if(o===1){e[n+0]=d,e[n+1]=u,e[n+2]=m,e[n+3]=x;return}if(f!==x||l!==d||c!==u||h!==m){let g=1-o,p=l*d+c*u+h*m+f*x,v=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let M=Math.sqrt(_),E=Math.atan2(M,p*v);g=Math.sin(g*E)/M,o=Math.sin(o*E)/M}let y=o*v;if(l=l*g+d*y,c=c*g+u*y,h=h*g+m*y,f=f*g+x*y,g===1-o){let M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}e[n]=l,e[n+1]=c,e[n+2]=h,e[n+3]=f}static multiplyQuaternionsFlat(e,n,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],f=s[a],d=s[a+1],u=s[a+2],m=s[a+3];return e[n]=o*m+h*f+l*u-c*d,e[n+1]=l*m+h*d+c*f-o*u,e[n+2]=c*m+h*u+o*d-l*f,e[n+3]=h*m-o*f-l*d-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),f=o(s/2),d=l(i/2),u=l(r/2),m=l(s/2);switch(a){case"XYZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"YXZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"ZXY":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"ZYX":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"YZX":this._x=d*h*f+c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f-d*u*m;break;case"XZY":this._x=d*h*f-c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f+d*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],l=n[9],c=n[2],h=n[6],f=n[10],d=i+o+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(s-c)*u,this._z=(a-r)*u}else if(i>o&&i>f){let u=2*Math.sqrt(1+i-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(r+a)/u,this._z=(s+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-i-f);this._w=(s-c)/u,this._x=(r+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-i-o);this._w=(a-r)/u,this._x=(s+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-r*o,this._w=a*h-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let u=1-n;return this._w=u*a+n*this._w,this._x=u*i+n*this._x,this._y=u*r+n*this._y,this._z=u*s+n*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-n)*h)/c,d=Math.sin(n*h)/c;return this._w=a*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class t{constructor(e=0,n=0,i=0){t.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Nm.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Nm.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),h=2*(o*n-s*r),f=2*(s*i-a*n);return this.x=n+l*c+a*f-o*h,this.y=i+l*h+o*c-s*f,this.z=r+l*f+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=mt(this.x,e.x,n.x),this.y=mt(this.y,e.y,n.y),this.z=mt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=mt(this.x,e,n),this.y=mt(this.y,e,n),this.z=mt(this.z,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,l=n.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return zf.copy(this).projectOnVector(e),this.sub(zf)}reflect(e){return this.sub(zf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zf=new X,Nm=new Tr,ot=class t{constructor(e,n,i,r,s,a,o,l,c){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c)}set(e,n,i,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=n,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],d=i[2],u=i[5],m=i[8],x=r[0],g=r[3],p=r[6],v=r[1],_=r[4],y=r[7],M=r[2],E=r[5],A=r[8];return s[0]=a*x+o*v+l*M,s[3]=a*g+o*_+l*E,s[6]=a*p+o*y+l*A,s[1]=c*x+h*v+f*M,s[4]=c*g+h*_+f*E,s[7]=c*p+h*y+f*A,s[2]=d*x+u*v+m*M,s[5]=d*g+u*_+m*E,s[8]=d*p+u*y+m*A,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return n*a*h-n*o*c-i*s*h+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,d=o*l-h*s,u=c*s-a*l,m=n*f+i*d+r*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=f*x,e[1]=(r*c-h*i)*x,e[2]=(o*i-r*a)*x,e[3]=d*x,e[4]=(h*n-r*l)*x,e[5]=(r*s-o*n)*x,e[6]=u*x,e[7]=(i*l-c*n)*x,e[8]=(a*n-i*s)*x,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return this.premultiply(Uf.makeScale(e,n)),this}rotate(e){return this.premultiply(Uf.makeRotation(-e)),this}translate(e,n){return this.premultiply(Uf.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Uf=new ot;function Rd(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function el(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function K0(){let t=el("canvas");return t.style.display="block",t}var Fm={};function Oa(t){t in Fm||(Fm[t]=!0,console.warn(t))}function $0(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}var Om=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bm=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function D1(){let t={enabled:!0,workingColorSpace:Ds,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===bt&&(r.r=Mr(r.r),r.g=Mr(r.g),r.b=Mr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===bt&&(r.r=Na(r.r),r.g=Na(r.g),r.b=Na(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ir?Jo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Oa("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Oa("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Ds]:{primaries:e,whitePoint:i,transfer:Jo,toXYZ:Om,fromXYZ:Bm,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:e,whitePoint:i,transfer:bt,toXYZ:Om,fromXYZ:Bm,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),t}var _t=D1();function Mr(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Na(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var _a,eu=class{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{_a===void 0&&(_a=el("canvas")),_a.width=e.width,_a.height=e.height;let r=_a.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=_a}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=el("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Mr(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Mr(n[i]/255)*255):n[i]=Mr(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},z1=0,Ba=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:z1++}),this.uuid=ts(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?e.set(n.displayHeight,n.displayWidth,0):n!==null?e.set(n.width,n.height,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Nf(r[a].image)):s.push(Nf(r[a]))}else s=Nf(r);i.url=s}return n||(e.images[this.uuid]=i),i}};function Nf(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?eu.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var U1=0,Ff=new X,kn=class t extends wr{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=es,r=es,s=ki,a=os,o=gi,l=Ki,c=t.DEFAULT_ANISOTROPY,h=Ir){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:U1++}),this.uuid=ts(),this.name="",this.source=new Ba(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ff).x}get height(){return this.source.getSize(Ff).y}get depth(){return this.source.getSize(Ff).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let n in e){let i=e[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Kc:e.x=e.x-Math.floor(e.x);break;case es:e.x=e.x<0?0:1;break;case $c:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Kc:e.y=e.y-Math.floor(e.y);break;case es:e.y=e.y<0?0:1;break;case $c:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=yd;kn.DEFAULT_ANISOTROPY=1;var Zt=class t{constructor(e=0,n=0,i=0,r=1){t.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s,l=e.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let _=(c+1)/2,y=(u+1)/2,M=(p+1)/2,E=(h+d)/4,A=(f+x)/4,C=(m+g)/4;return _>y&&_>M?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=E/i,s=A/i):y>M?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=E/r,s=C/r):M<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),i=A/s,r=C/s),this.set(i,r,s,n),this}let v=Math.sqrt((g-m)*(g-m)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(f-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=mt(this.x,e.x,n.x),this.y=mt(this.y,e.y,n.y),this.z=mt(this.z,e.z,n.z),this.w=mt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=mt(this.x,e,n),this.y=mt(this.y,e,n),this.z=mt(this.z,e,n),this.w=mt(this.w,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tu=class extends wr{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ki,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Zt(0,0,e,n),this.scissorTest=!1,this.viewport=new Zt(0,0,e,n);let r={width:e,height:n,depth:i.depth},s=new kn(r);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let n={minFilter:ki,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let r=Object.assign({},e.textures[n].image);this.textures[n].source=new Ba(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},di=class extends tu{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},tl=class extends kn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var nu=class extends kn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pi=class{constructor(e=new X(1/0,1/0,1/0),n=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Ci.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Ci.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=Ci.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ci):Ci.fromBufferAttribute(s,a),Ci.applyMatrix4(e.matrixWorld),this.expandByPoint(Ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Mc.copy(i.boundingBox)),Mc.applyMatrix4(e.matrixWorld),this.union(Mc)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ci),Ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vo),Sc.subVectors(this.max,Vo),Ma.subVectors(e.a,Vo),Sa.subVectors(e.b,Vo),wa.subVectors(e.c,Vo),Zr.subVectors(Sa,Ma),Kr.subVectors(wa,Sa),bs.subVectors(Ma,wa);let n=[0,-Zr.z,Zr.y,0,-Kr.z,Kr.y,0,-bs.z,bs.y,Zr.z,0,-Zr.x,Kr.z,0,-Kr.x,bs.z,0,-bs.x,-Zr.y,Zr.x,0,-Kr.y,Kr.x,0,-bs.y,bs.x,0];return!Of(n,Ma,Sa,wa,Sc)||(n=[1,0,0,0,1,0,0,0,1],!Of(n,Ma,Sa,wa,Sc))?!1:(wc.crossVectors(Zr,Kr),n=[wc.x,wc.y,wc.z],Of(n,Ma,Sa,wa,Sc))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},gr=[new X,new X,new X,new X,new X,new X,new X,new X],Ci=new X,Mc=new pi,Ma=new X,Sa=new X,wa=new X,Zr=new X,Kr=new X,bs=new X,Vo=new X,Sc=new X,wc=new X,Rs=new X;function Of(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){Rs.fromArray(t,s);let o=r.x*Math.abs(Rs.x)+r.y*Math.abs(Rs.y)+r.z*Math.abs(Rs.z),l=e.dot(Rs),c=n.dot(Rs),h=i.dot(Rs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var N1=new pi,Ho=new X,Bf=new X,mi=class{constructor(e=new X,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):N1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ho.subVectors(e,this.center);let n=Ho.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Ho,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ho.copy(e.center).add(Bf)),this.expandByPoint(Ho.copy(e.center).sub(Bf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},xr=new X,Vf=new X,Tc=new X,$r=new X,Hf=new X,Ec=new X,Gf=new X,Va=class{constructor(e=new X,n=new X(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xr)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=xr.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(xr.copy(this.origin).addScaledVector(this.direction,n),xr.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Vf.copy(e).add(n).multiplyScalar(.5),Tc.copy(n).sub(e).normalize(),$r.copy(this.origin).sub(Vf);let s=e.distanceTo(n)*.5,a=-this.direction.dot(Tc),o=$r.dot(this.direction),l=-$r.dot(Tc),c=$r.lengthSq(),h=Math.abs(1-a*a),f,d,u,m;if(h>0)if(f=a*l-o,d=a*o-l,m=s*h,f>=0)if(d>=-m)if(d<=m){let x=1/h;f*=x,d*=x,u=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=s,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d<=-m?(f=Math.max(0,-(-a*s+o)),d=f>0?-s:Math.min(Math.max(-s,-l),s),u=-f*f+d*(d+2*l)+c):d<=m?(f=0,d=Math.min(Math.max(-s,-l),s),u=d*(d+2*l)+c):(f=Math.max(0,-(a*s+o)),d=f>0?s:Math.min(Math.max(-s,-l),s),u=-f*f+d*(d+2*l)+c);else d=a>0?-s:s,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Vf).addScaledVector(Tc,d),u}intersectSphere(e,n){xr.subVectors(e.center,this.origin);let i=xr.dot(this.direction),r=xr.dot(xr)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,xr)!==null}intersectTriangle(e,n,i,r,s){Hf.subVectors(n,e),Ec.subVectors(i,e),Gf.crossVectors(Hf,Ec);let a=this.direction.dot(Gf),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;$r.subVectors(this.origin,e);let l=o*this.direction.dot(Ec.crossVectors($r,Ec));if(l<0)return null;let c=o*this.direction.dot(Hf.cross($r));if(c<0||l+c>a)return null;let h=-o*$r.dot(Gf);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dt=class t{constructor(e,n,i,r,s,a,o,l,c,h,f,d,u,m,x,g){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c,h,f,d,u,m,x,g)}set(e,n,i,r,s,a,o,l,c,h,f,d,u,m,x,g){let p=this.elements;return p[0]=e,p[4]=n,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=d,p[3]=u,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){let n=this.elements,i=e.elements,r=1/Ta.setFromMatrixColumn(e,0).length(),s=1/Ta.setFromMatrixColumn(e,1).length(),a=1/Ta.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let d=a*h,u=a*f,m=o*h,x=o*f;n[0]=l*h,n[4]=-l*f,n[8]=c,n[1]=u+m*c,n[5]=d-x*c,n[9]=-o*l,n[2]=x-d*c,n[6]=m+u*c,n[10]=a*l}else if(e.order==="YXZ"){let d=l*h,u=l*f,m=c*h,x=c*f;n[0]=d+x*o,n[4]=m*o-u,n[8]=a*c,n[1]=a*f,n[5]=a*h,n[9]=-o,n[2]=u*o-m,n[6]=x+d*o,n[10]=a*l}else if(e.order==="ZXY"){let d=l*h,u=l*f,m=c*h,x=c*f;n[0]=d-x*o,n[4]=-a*f,n[8]=m+u*o,n[1]=u+m*o,n[5]=a*h,n[9]=x-d*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){let d=a*h,u=a*f,m=o*h,x=o*f;n[0]=l*h,n[4]=m*c-u,n[8]=d*c+x,n[1]=l*f,n[5]=x*c+d,n[9]=u*c-m,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){let d=a*l,u=a*c,m=o*l,x=o*c;n[0]=l*h,n[4]=x-d*f,n[8]=m*f+u,n[1]=f,n[5]=a*h,n[9]=-o*h,n[2]=-c*h,n[6]=u*f+m,n[10]=d-x*f}else if(e.order==="XZY"){let d=a*l,u=a*c,m=o*l,x=o*c;n[0]=l*h,n[4]=-f,n[8]=c*h,n[1]=d*f+x,n[5]=a*h,n[9]=u*f-m,n[2]=m*f-u,n[6]=o*h,n[10]=x*f+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(F1,e,O1)}lookAt(e,n,i){let r=this.elements;return Qn.subVectors(e,n),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),jr.crossVectors(i,Qn),jr.lengthSq()===0&&(Math.abs(i.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),jr.crossVectors(i,Qn)),jr.normalize(),Ac.crossVectors(Qn,jr),r[0]=jr.x,r[4]=Ac.x,r[8]=Qn.x,r[1]=jr.y,r[5]=Ac.y,r[9]=Qn.y,r[2]=jr.z,r[6]=Ac.z,r[10]=Qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],d=i[9],u=i[13],m=i[2],x=i[6],g=i[10],p=i[14],v=i[3],_=i[7],y=i[11],M=i[15],E=r[0],A=r[4],C=r[8],T=r[12],w=r[1],k=r[5],U=r[9],N=r[13],V=r[2],O=r[6],D=r[10],I=r[14],F=r[3],Z=r[7],se=r[11],ae=r[15];return s[0]=a*E+o*w+l*V+c*F,s[4]=a*A+o*k+l*O+c*Z,s[8]=a*C+o*U+l*D+c*se,s[12]=a*T+o*N+l*I+c*ae,s[1]=h*E+f*w+d*V+u*F,s[5]=h*A+f*k+d*O+u*Z,s[9]=h*C+f*U+d*D+u*se,s[13]=h*T+f*N+d*I+u*ae,s[2]=m*E+x*w+g*V+p*F,s[6]=m*A+x*k+g*O+p*Z,s[10]=m*C+x*U+g*D+p*se,s[14]=m*T+x*N+g*I+p*ae,s[3]=v*E+_*w+y*V+M*F,s[7]=v*A+_*k+y*O+M*Z,s[11]=v*C+_*U+y*D+M*se,s[15]=v*T+_*N+y*I+M*ae,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],d=e[10],u=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+s*l*f-r*c*f-s*o*d+i*c*d+r*o*u-i*l*u)+x*(+n*l*u-n*c*d+s*a*d-r*a*u+r*c*h-s*l*h)+g*(+n*c*f-n*o*u-s*a*f+i*a*u+s*o*h-i*c*h)+p*(-r*o*h-n*l*f+n*o*d+r*a*f-i*a*d+i*l*h)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],d=e[10],u=e[11],m=e[12],x=e[13],g=e[14],p=e[15],v=f*g*c-x*d*c+x*l*u-o*g*u-f*l*p+o*d*p,_=m*d*c-h*g*c-m*l*u+a*g*u+h*l*p-a*d*p,y=h*x*c-m*f*c+m*o*u-a*x*u-h*o*p+a*f*p,M=m*f*l-h*x*l-m*o*d+a*x*d+h*o*g-a*f*g,E=n*v+i*_+r*y+s*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return e[0]=v*A,e[1]=(x*d*s-f*g*s-x*r*u+i*g*u+f*r*p-i*d*p)*A,e[2]=(o*g*s-x*l*s+x*r*c-i*g*c-o*r*p+i*l*p)*A,e[3]=(f*l*s-o*d*s-f*r*c+i*d*c+o*r*u-i*l*u)*A,e[4]=_*A,e[5]=(h*g*s-m*d*s+m*r*u-n*g*u-h*r*p+n*d*p)*A,e[6]=(m*l*s-a*g*s-m*r*c+n*g*c+a*r*p-n*l*p)*A,e[7]=(a*d*s-h*l*s+h*r*c-n*d*c-a*r*u+n*l*u)*A,e[8]=y*A,e[9]=(m*f*s-h*x*s-m*i*u+n*x*u+h*i*p-n*f*p)*A,e[10]=(a*x*s-m*o*s+m*i*c-n*x*c-a*i*p+n*o*p)*A,e[11]=(h*o*s-a*f*s-h*i*c+n*f*c+a*i*u-n*o*u)*A,e[12]=M*A,e[13]=(h*x*r-m*f*r+m*i*d-n*x*d-h*i*g+n*f*g)*A,e[14]=(m*o*r-a*x*r-m*i*l+n*x*l+a*i*g-n*o*g)*A,e[15]=(a*f*r-h*o*r+h*i*l-n*f*l-a*i*d+n*o*d)*A,this}scale(e){let n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){let r=this.elements,s=n._x,a=n._y,o=n._z,l=n._w,c=s+s,h=a+a,f=o+o,d=s*c,u=s*h,m=s*f,x=a*h,g=a*f,p=o*f,v=l*c,_=l*h,y=l*f,M=i.x,E=i.y,A=i.z;return r[0]=(1-(x+p))*M,r[1]=(u+y)*M,r[2]=(m-_)*M,r[3]=0,r[4]=(u-y)*E,r[5]=(1-(d+p))*E,r[6]=(g+v)*E,r[7]=0,r[8]=(m+_)*A,r[9]=(g-v)*A,r[10]=(1-(d+x))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){let r=this.elements,s=Ta.set(r[0],r[1],r[2]).length(),a=Ta.set(r[4],r[5],r[6]).length(),o=Ta.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],bi.copy(this);let c=1/s,h=1/a,f=1/o;return bi.elements[0]*=c,bi.elements[1]*=c,bi.elements[2]*=c,bi.elements[4]*=h,bi.elements[5]*=h,bi.elements[6]*=h,bi.elements[8]*=f,bi.elements[9]*=f,bi.elements[10]*=f,n.setFromRotationMatrix(bi),i.x=s,i.y=a,i.z=o,this}makePerspective(e,n,i,r,s,a,o=Ii,l=!1){let c=this.elements,h=2*s/(n-e),f=2*s/(i-r),d=(n+e)/(n-e),u=(i+r)/(i-r),m,x;if(l)m=s/(a-s),x=a*s/(a-s);else if(o===Ii)m=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Qo)m=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=Ii,l=!1){let c=this.elements,h=2/(n-e),f=2/(i-r),d=-(n+e)/(n-e),u=-(i+r)/(i-r),m,x;if(l)m=1/(a-s),x=a/(a-s);else if(o===Ii)m=-2/(a-s),x=-(a+s)/(a-s);else if(o===Qo)m=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},Ta=new X,bi=new Dt,F1=new X(0,0,0),O1=new X(1,1,1),jr=new X,Ac=new X,Qn=new X,Vm=new Dt,Hm=new Tr,Yi=class t{constructor(e=0,n=0,i=0,r=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],f=r[2],d=r[6],u=r[10];switch(n){case"XYZ":this._y=Math.asin(mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(mt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-mt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Vm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vm,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Hm.setFromEuler(this),this.setFromQuaternion(Hm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yi.DEFAULT_ORDER="XYZ";var nl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},B1=0,Gm=new X,Ea=new Tr,vr=new Dt,Cc=new X,Go=new X,V1=new X,H1=new Tr,Wm=new X(1,0,0),Xm=new X(0,1,0),qm=new X(0,0,1),Ym={type:"added"},G1={type:"removed"},Aa={type:"childadded",child:null},Wf={type:"childremoved",child:null},Ln=class t extends wr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:B1++}),this.uuid=ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new X,n=new Yi,i=new Tr,r=new X(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Dt},normalMatrix:{value:new ot}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Ea.setFromAxisAngle(e,n),this.quaternion.multiply(Ea),this}rotateOnWorldAxis(e,n){return Ea.setFromAxisAngle(e,n),this.quaternion.premultiply(Ea),this}rotateX(e){return this.rotateOnAxis(Wm,e)}rotateY(e){return this.rotateOnAxis(Xm,e)}rotateZ(e){return this.rotateOnAxis(qm,e)}translateOnAxis(e,n){return Gm.copy(e).applyQuaternion(this.quaternion),this.position.add(Gm.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Wm,e)}translateY(e){return this.translateOnAxis(Xm,e)}translateZ(e){return this.translateOnAxis(qm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vr.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Cc.copy(e):Cc.set(e,n,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vr.lookAt(Go,Cc,this.up):vr.lookAt(Cc,Go,this.up),this.quaternion.setFromRotationMatrix(vr),r&&(vr.extractRotation(r.matrixWorld),Ea.setFromRotationMatrix(vr),this.quaternion.premultiply(Ea.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ym),Aa.child=e,this.dispatchEvent(Aa),Aa.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(G1),Wf.child=e,this.dispatchEvent(Wf),Wf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vr.multiply(e.parent.matrixWorld)),e.applyMatrix4(vr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ym),Aa.child=e,this.dispatchEvent(Aa),Aa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Go,e,V1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Go,H1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(n){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),d=a(e.skeletons),u=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),m.length>0&&(i.nodes=m)}return i.object=r,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Ln.DEFAULT_UP=new X(0,1,0);Ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ri=new X,yr=new X,Xf=new X,_r=new X,Ca=new X,ba=new X,Zm=new X,qf=new X,Yf=new X,Zf=new X,Kf=new Zt,$f=new Zt,jf=new Zt,fi=class t{constructor(e=new X,n=new X,i=new X){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),Ri.subVectors(e,n),r.cross(Ri);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){Ri.subVectors(r,n),yr.subVectors(i,n),Xf.subVectors(e,n);let a=Ri.dot(Ri),o=Ri.dot(yr),l=Ri.dot(Xf),c=yr.dot(yr),h=yr.dot(Xf),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;let d=1/f,u=(c*l-o*h)*d,m=(a*h-o*l)*d;return s.set(1-u-m,m,u)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,_r)===null?!1:_r.x>=0&&_r.y>=0&&_r.x+_r.y<=1}static getInterpolation(e,n,i,r,s,a,o,l){return this.getBarycoord(e,n,i,r,_r)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,_r.x),l.addScaledVector(a,_r.y),l.addScaledVector(o,_r.z),l)}static getInterpolatedAttribute(e,n,i,r,s,a){return Kf.setScalar(0),$f.setScalar(0),jf.setScalar(0),Kf.fromBufferAttribute(e,n),$f.fromBufferAttribute(e,i),jf.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Kf,s.x),a.addScaledVector($f,s.y),a.addScaledVector(jf,s.z),a}static isFrontFacing(e,n,i,r){return Ri.subVectors(i,n),yr.subVectors(e,n),Ri.cross(yr).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ri.subVectors(this.c,this.b),yr.subVectors(this.a,this.b),Ri.cross(yr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return t.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,r=this.b,s=this.c,a,o;Ca.subVectors(r,i),ba.subVectors(s,i),qf.subVectors(e,i);let l=Ca.dot(qf),c=ba.dot(qf);if(l<=0&&c<=0)return n.copy(i);Yf.subVectors(e,r);let h=Ca.dot(Yf),f=ba.dot(Yf);if(h>=0&&f<=h)return n.copy(r);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),n.copy(i).addScaledVector(Ca,a);Zf.subVectors(e,s);let u=Ca.dot(Zf),m=ba.dot(Zf);if(m>=0&&u<=m)return n.copy(s);let x=u*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),n.copy(i).addScaledVector(ba,o);let g=h*m-u*f;if(g<=0&&f-h>=0&&u-m>=0)return Zm.subVectors(s,r),o=(f-h)/(f-h+(u-m)),n.copy(r).addScaledVector(Zm,o);let p=1/(g+x+d);return a=x*p,o=d*p,n.copy(i).addScaledVector(Ca,a).addScaledVector(ba,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},j0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jr={h:0,s:0,l:0},bc={h:0,s:0,l:0};function Jf(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var it=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=_t.workingColorSpace){return this.r=e,this.g=n,this.b=i,_t.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=_t.workingColorSpace){if(e=L1(e,1),n=mt(n,0,1),i=mt(i,0,1),n===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=Jf(a,s,e+1/3),this.g=Jf(a,s,e),this.b=Jf(a,s,e-1/3)}return _t.colorSpaceToWorking(this,r),this}setStyle(e,n=ln){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=ln){let i=j0[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mr(e.r),this.g=Mr(e.g),this.b=Mr(e.b),this}copyLinearToSRGB(e){return this.r=Na(e.r),this.g=Na(e.g),this.b=Na(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ln){return _t.workingToColorSpace(wn.copy(this),e),Math.round(mt(wn.r*255,0,255))*65536+Math.round(mt(wn.g*255,0,255))*256+Math.round(mt(wn.b*255,0,255))}getHexString(e=ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=_t.workingColorSpace){_t.workingToColorSpace(wn.copy(this),n);let i=wn.r,r=wn.g,s=wn.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,n=_t.workingColorSpace){return _t.workingToColorSpace(wn.copy(this),n),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=ln){_t.workingToColorSpace(wn.copy(this),e);let n=wn.r,i=wn.g,r=wn.b;return e!==ln?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(Jr),this.setHSL(Jr.h+e,Jr.s+n,Jr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Jr),e.getHSL(bc);let i=Df(Jr.h,bc.h,n),r=Df(Jr.s,bc.s,n),s=Df(Jr.l,bc.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new it;it.NAMES=j0;var W1=0,is=class extends wr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:W1++}),this.uuid=ts(),this.name="",this.type="Material",this.blending=Sr,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yc,this.blendDst=Zc,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=Ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ks,this.stencilZFail=ks,this.stencilZPass=ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Sr&&(i.blending=this.blending),this.side!==Pi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Yc&&(i.blendSrc=this.blendSrc),this.blendDst!==Zc&&(i.blendDst=this.blendDst),this.blendEquation!==ns&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ls&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ks&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ks&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ks&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Er=class extends is{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=vd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Jt=new X,Rc=new $e,X1=0,Qt=class{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:X1++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Jc,this.updateRanges=[],this.gpuType=Li,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Rc.fromBufferAttribute(this,n),Rc.applyMatrix3(e),this.setXY(n,Rc.x,Rc.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Jt.fromBufferAttribute(this,n),Jt.applyMatrix3(e),this.setXYZ(n,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Jt.fromBufferAttribute(this,n),Jt.applyMatrix4(e),this.setXYZ(n,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Jt.fromBufferAttribute(this,n),Jt.applyNormalMatrix(e),this.setXYZ(n,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Jt.fromBufferAttribute(this,n),Jt.transformDirection(e),this.setXYZ(n,Jt.x,Jt.y,Jt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=qi(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=Lt(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=qi(n,this.array)),n}setX(e,n){return this.normalized&&(n=Lt(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=qi(n,this.array)),n}setY(e,n){return this.normalized&&(n=Lt(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=qi(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Lt(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=qi(n,this.array)),n}setW(e,n){return this.normalized&&(n=Lt(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=Lt(n,this.array),i=Lt(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=Lt(n,this.array),i=Lt(i,this.array),r=Lt(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=Lt(n,this.array),i=Lt(i,this.array),r=Lt(r,this.array),s=Lt(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Jc&&(e.usage=this.usage),e}};var il=class extends Qt{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var rl=class extends Qt{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var Rt=class extends Qt{constructor(e,n,i){super(new Float32Array(e),n,i)}},q1=0,hi=new Dt,Qf=new Ln,Ra=new X,ei=new pi,Wo=new pi,on=new X,Ht=class t extends wr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:q1++}),this.uuid=ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rd(e)?rl:il)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ot().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return hi.makeRotationFromQuaternion(e),this.applyMatrix4(hi),this}rotateX(e){return hi.makeRotationX(e),this.applyMatrix4(hi),this}rotateY(e){return hi.makeRotationY(e),this.applyMatrix4(hi),this}rotateZ(e){return hi.makeRotationZ(e),this.applyMatrix4(hi),this}translate(e,n,i){return hi.makeTranslation(e,n,i),this.applyMatrix4(hi),this}scale(e,n,i){return hi.makeScale(e,n,i),this.applyMatrix4(hi),this}lookAt(e){return Qf.lookAt(e),Qf.updateMatrix(),this.applyMatrix4(Qf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ra).negate(),this.translate(Ra.x,Ra.y,Ra.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Rt(i,3))}else{let i=Math.min(e.length,n.count);for(let r=0;r<i;r++){let s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){let s=n[i];ei.setFromBufferAttribute(s),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let i=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){let o=n[s];Wo.setFromBufferAttribute(o),this.morphTargetsRelative?(on.addVectors(ei.min,Wo.min),ei.expandByPoint(on),on.addVectors(ei.max,Wo.max),ei.expandByPoint(on)):(ei.expandByPoint(Wo.min),ei.expandByPoint(Wo.max))}ei.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)on.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(on));if(n)for(let s=0,a=n.length;s<a;s++){let o=n[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)on.fromBufferAttribute(o,c),l&&(Ra.fromBufferAttribute(e,c),on.add(Ra)),r=Math.max(r,i.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,r=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<i.count;C++)o[C]=new X,l[C]=new X;let c=new X,h=new X,f=new X,d=new $e,u=new $e,m=new $e,x=new X,g=new X;function p(C,T,w){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,T),f.fromBufferAttribute(i,w),d.fromBufferAttribute(s,C),u.fromBufferAttribute(s,T),m.fromBufferAttribute(s,w),h.sub(c),f.sub(c),u.sub(d),m.sub(d);let k=1/(u.x*m.y-m.x*u.y);isFinite(k)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(f,-u.y).multiplyScalar(k),g.copy(f).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(k),o[C].add(x),o[T].add(x),o[w].add(x),l[C].add(g),l[T].add(g),l[w].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let C=0,T=v.length;C<T;++C){let w=v[C],k=w.start,U=w.count;for(let N=k,V=k+U;N<V;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let _=new X,y=new X,M=new X,E=new X;function A(C){M.fromBufferAttribute(r,C),E.copy(M);let T=o[C];_.copy(T),_.sub(M.multiplyScalar(M.dot(T))).normalize(),y.crossVectors(E,T);let k=y.dot(l[C])<0?-1:1;a.setXYZW(C,_.x,_.y,_.z,k)}for(let C=0,T=v.length;C<T;++C){let w=v[C],k=w.start,U=w.count;for(let N=k,V=k+U;N<V;N+=3)A(e.getX(N+0)),A(e.getX(N+1)),A(e.getX(N+2))}}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Qt(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);let r=new X,s=new X,a=new X,o=new X,l=new X,c=new X,h=new X,f=new X;if(e)for(let d=0,u=e.count;d<u;d+=3){let m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);r.fromBufferAttribute(n,m),s.fromBufferAttribute(n,x),a.fromBufferAttribute(n,g),h.subVectors(a,s),f.subVectors(r,s),h.cross(f),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,u=n.count;d<u;d+=3)r.fromBufferAttribute(n,d+0),s.fromBufferAttribute(n,d+1),a.fromBufferAttribute(n,d+2),h.subVectors(a,s),f.subVectors(r,s),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)on.fromBufferAttribute(e,n),on.normalize(),e.setXYZ(n,on.x,on.y,on.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),u=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?u=l[x]*o.data.stride+o.offset:u=l[x]*h;for(let p=0;p<h;p++)d[m++]=c[u++]}return new Qt(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,i);n.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=e(d,i);l.push(u)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(n))}let s=e.morphAttributes;for(let c in s){let h=[],f=s[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Km=new Dt,Is=new Va,Ic=new mi,$m=new X,Pc=new X,kc=new X,Lc=new X,ed=new X,Dc=new X,jm=new X,zc=new X,en=class extends Ln{constructor(e=new Ht,n=new Er){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Dc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],f=s[l];h!==0&&(ed.fromBufferAttribute(f,e),a?Dc.addScaledVector(ed,h):Dc.addScaledVector(ed.sub(n),h))}n.add(Dc)}return n}raycast(e,n){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ic.copy(i.boundingSphere),Ic.applyMatrix4(s),Is.copy(e.ray).recast(e.near),!(Ic.containsPoint(Is.origin)===!1&&(Is.intersectSphere(Ic,$m)===null||Is.origin.distanceToSquared($m)>(e.far-e.near)**2))&&(Km.copy(s).invert(),Is.copy(e.ray).applyMatrix4(Km),!(i.boundingBox!==null&&Is.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Is)))}_computeIntersections(e,n,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,d=s.groups,u=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=a[g.materialIndex],v=Math.max(g.start,u.start),_=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let y=v,M=_;y<M;y+=3){let E=o.getX(y),A=o.getX(y+1),C=o.getX(y+2);r=Uc(this,p,e,i,c,h,f,E,A,C),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{let m=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let g=m,p=x;g<p;g+=3){let v=o.getX(g),_=o.getX(g+1),y=o.getX(g+2);r=Uc(this,a,e,i,c,h,f,v,_,y),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=a[g.materialIndex],v=Math.max(g.start,u.start),_=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let y=v,M=_;y<M;y+=3){let E=y,A=y+1,C=y+2;r=Uc(this,p,e,i,c,h,f,E,A,C),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{let m=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let g=m,p=x;g<p;g+=3){let v=g,_=g+1,y=g+2;r=Uc(this,a,e,i,c,h,f,v,_,y),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}}};function Y1(t,e,n,i,r,s,a,o){let l;if(e.side===vn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Pi,o),l===null)return null;zc.copy(o),zc.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(zc);return c<n.near||c>n.far?null:{distance:c,point:zc.clone(),object:t}}function Uc(t,e,n,i,r,s,a,o,l,c){t.getVertexPosition(o,Pc),t.getVertexPosition(l,kc),t.getVertexPosition(c,Lc);let h=Y1(t,e,n,i,Pc,kc,Lc,jm);if(h){let f=new X;fi.getBarycoord(jm,Pc,kc,Lc,f),r&&(h.uv=fi.getInterpolatedAttribute(r,o,l,c,f,new $e)),s&&(h.uv1=fi.getInterpolatedAttribute(s,o,l,c,f,new $e)),a&&(h.normal=fi.getInterpolatedAttribute(a,o,l,c,f,new X),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new X,materialIndex:0};fi.getNormal(Pc,kc,Lc,d.normal),h.face=d,h.barycoord=f}return h}var Ha=class t extends Ht{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,u=0;m("z","y","x",-1,-1,i,n,e,a,s,0),m("z","y","x",1,-1,i,n,-e,a,s,1),m("x","z","y",1,1,e,i,n,r,a,2),m("x","z","y",1,-1,e,i,-n,r,a,3),m("x","y","z",1,-1,e,n,i,r,s,4),m("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Rt(c,3)),this.setAttribute("normal",new Rt(h,3)),this.setAttribute("uv",new Rt(f,2));function m(x,g,p,v,_,y,M,E,A,C,T){let w=y/A,k=M/C,U=y/2,N=M/2,V=E/2,O=A+1,D=C+1,I=0,F=0,Z=new X;for(let se=0;se<D;se++){let ae=se*k-N;for(let ge=0;ge<O;ge++){let Ue=ge*w-U;Z[x]=Ue*v,Z[g]=ae*_,Z[p]=V,c.push(Z.x,Z.y,Z.z),Z[x]=0,Z[g]=0,Z[p]=E>0?1:-1,h.push(Z.x,Z.y,Z.z),f.push(ge/A),f.push(1-se/C),I+=1}}for(let se=0;se<C;se++)for(let ae=0;ae<A;ae++){let ge=d+ae+O*se,Ue=d+ae+O*(se+1),_e=d+(ae+1)+O*(se+1),j=d+(ae+1)+O*se;l.push(ge,Ue,j),l.push(Ue,_e,j),F+=6}o.addGroup(u,F,T),u+=F,d+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Vs(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function Tn(t){let e={};for(let n=0;n<t.length;n++){let i=Vs(t[n]);for(let r in i)e[r]=i[r]}return e}function Z1(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Id(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}var J0={clone:Vs,merge:Tn},K1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends is{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=K1,this.fragmentShader=$1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vs(e.uniforms),this.uniformsGroups=Z1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},sl=class extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=Ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qr=new X,Jm=new $e,Qm=new $e,cn=class extends sl{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=Qc*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Lf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qc*2*Math.atan(Math.tan(Lf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Qr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qr.x,Qr.y).multiplyScalar(-e/Qr.z),Qr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Qr.x,Qr.y).multiplyScalar(-e/Qr.z)}getViewSize(e,n){return this.getViewBounds(e,Jm,Qm),n.subVectors(Qm,Jm)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(Lf*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,n-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},Ia=-90,Pa=1,iu=class extends Ln{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new cn(Ia,Pa,e,n);r.layers=this.layers,this.add(r);let s=new cn(Ia,Pa,e,n);s.layers=this.layers,this.add(s);let a=new cn(Ia,Pa,e,n);a.layers=this.layers,this.add(a);let o=new cn(Ia,Pa,e,n);o.layers=this.layers,this.add(o);let l=new cn(Ia,Pa,e,n);l.layers=this.layers,this.add(l);let c=new cn(Ia,Pa,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,l]=n;for(let c of n)this.remove(c);if(e===Ii)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Qo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,s),e.setRenderTarget(i,1,r),e.render(n,a),e.setRenderTarget(i,2,r),e.render(n,o),e.setRenderTarget(i,3,r),e.render(n,l),e.setRenderTarget(i,4,r),e.render(n,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(n,h),e.setRenderTarget(f,d,u),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},al=class extends kn{constructor(e=[],n=Os,i,r,s,a,o,l,c,h){super(e,n,i,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ru=class extends di{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new al(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ha(5,5,5),s=new xn({name:"CubemapFromEquirect",uniforms:Vs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:vn,blending:br});s.uniforms.tEquirect.value=n;let a=new en(r,s),o=n.minFilter;return n.minFilter===os&&(n.minFilter=ki),new iu(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}},gn=class extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},j1={type:"move"},Ga=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let g=n.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,m=.005;c.inputState.pinching&&d>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(j1)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new gn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}};var zs=class extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yi,this.environmentIntensity=1,this.environmentRotation=new Yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}},Wa=class{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=Jc,this.updateRanges=[],this.version=0,this.uuid=ts()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=n.array[i+r];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ts()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ts()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Pn=new X,Us=class t{constructor(e,n,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)Pn.fromBufferAttribute(this,n),Pn.applyMatrix4(e),this.setXYZ(n,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Pn.fromBufferAttribute(this,n),Pn.applyNormalMatrix(e),this.setXYZ(n,Pn.x,Pn.y,Pn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Pn.fromBufferAttribute(this,n),Pn.transformDirection(e),this.setXYZ(n,Pn.x,Pn.y,Pn.z);return this}getComponent(e,n){let i=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(i=qi(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=Lt(i,this.array)),this.data.array[e*this.data.stride+this.offset+n]=i,this}setX(e,n){return this.normalized&&(n=Lt(n,this.array)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=Lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=Lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=Lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=qi(n,this.array)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=qi(n,this.array)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=qi(n,this.array)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=qi(n,this.array)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=Lt(n,this.array),i=Lt(i,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=Lt(n,this.array),i=Lt(i,this.array),r=Lt(r,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=Lt(n,this.array),i=Lt(i,this.array),r=Lt(r,this.array),s=Lt(s,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return new Qt(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new t(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ar=class extends is{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ka,Xo=new X,La=new X,Da=new X,za=new $e,qo=new $e,Q0=new Dt,Nc=new X,Yo=new X,Fc=new X,e0=new $e,td=new $e,t0=new $e,rs=class extends Ln{constructor(e=new Ar){if(super(),this.isSprite=!0,this.type="Sprite",ka===void 0){ka=new Ht;let n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Wa(n,5);ka.setIndex([0,1,2,0,2,3]),ka.setAttribute("position",new Us(i,3,0,!1)),ka.setAttribute("uv",new Us(i,2,3,!1))}this.geometry=ka,this.material=e,this.center=new $e(.5,.5),this.count=1}raycast(e,n){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),La.setFromMatrixScale(this.matrixWorld),Q0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Da.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&La.multiplyScalar(-Da.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let a=this.center;Oc(Nc.set(-.5,-.5,0),Da,a,La,r,s),Oc(Yo.set(.5,-.5,0),Da,a,La,r,s),Oc(Fc.set(.5,.5,0),Da,a,La,r,s),e0.set(0,0),td.set(1,0),t0.set(1,1);let o=e.ray.intersectTriangle(Nc,Yo,Fc,!1,Xo);if(o===null&&(Oc(Yo.set(-.5,.5,0),Da,a,La,r,s),td.set(0,1),o=e.ray.intersectTriangle(Nc,Fc,Yo,!1,Xo),o===null))return;let l=e.ray.origin.distanceTo(Xo);l<e.near||l>e.far||n.push({distance:l,point:Xo.clone(),uv:fi.getInterpolation(Xo,Nc,Yo,Fc,e0,td,t0,new $e),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Oc(t,e,n,i,r,s){za.subVectors(t,n).addScalar(.5).multiply(i),r!==void 0?(qo.x=s*za.x-r*za.y,qo.y=r*za.x+s*za.y):qo.copy(za),t.copy(e),t.x+=qo.x,t.y+=qo.y,t.applyMatrix4(Q0)}var su=class extends kn{constructor(e=null,n=1,i=1,r,s,a,o,l,c=Wn,h=Wn,f,d){super(null,a,o,l,c,h,r,s,f,d),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ol=class extends Qt{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ua=new Dt,n0=new Dt,Bc=[],i0=new pi,J1=new Dt,Zo=new en,Ko=new mi,ll=class extends en{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new ol(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,J1)}computeBoundingBox(){let e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new pi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Ua),i0.copy(e.boundingBox).applyMatrix4(Ua),this.boundingBox.union(i0)}computeBoundingSphere(){let e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Ua),Ko.copy(e.boundingSphere).applyMatrix4(Ua),this.boundingSphere.union(Ko)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,n){n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){let i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,n){let i=this.matrixWorld,r=this.count;if(Zo.geometry=this.geometry,Zo.material=this.material,Zo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ko.copy(this.boundingSphere),Ko.applyMatrix4(i),e.ray.intersectsSphere(Ko)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ua),n0.multiplyMatrices(i,Ua),Zo.matrixWorld=n0,Zo.raycast(e,Bc);for(let a=0,o=Bc.length;a<o;a++){let l=Bc[a];l.instanceId=s,l.object=this,n.push(l)}Bc.length=0}}setColorAt(e,n){this.instanceColor===null&&(this.instanceColor=new ol(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,n){n.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,n){let i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new su(new Float32Array(r*this.count),r,this.count,Lu,Li));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},nd=new X,Q1=new X,e_=new ot,Xi=class{constructor(e=new X(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let r=nd.subVectors(i,n).cross(Q1.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){let i=e.delta(nd),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||e_.getNormalMatrix(e),r=this.coplanarPoint(nd).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ps=new mi,t_=new $e(.5,.5),Vc=new X,cl=class{constructor(e=new Xi,n=new Xi,i=new Xi,r=new Xi,s=new Xi,a=new Xi){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Ii,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],f=s[5],d=s[6],u=s[7],m=s[8],x=s[9],g=s[10],p=s[11],v=s[12],_=s[13],y=s[14],M=s[15];if(r[0].setComponents(c-a,u-h,p-m,M-v).normalize(),r[1].setComponents(c+a,u+h,p+m,M+v).normalize(),r[2].setComponents(c+o,u+f,p+x,M+_).normalize(),r[3].setComponents(c-o,u-f,p-x,M-_).normalize(),i)r[4].setComponents(l,d,g,y).normalize(),r[5].setComponents(c-l,u-d,p-g,M-y).normalize();else if(r[4].setComponents(c-l,u-d,p-g,M-y).normalize(),n===Ii)r[5].setComponents(c+l,u+d,p+g,M+y).normalize();else if(n===Qo)r[5].setComponents(l,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Ps.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(e){Ps.center.set(0,0,0);let n=t_.distanceTo(e.center);return Ps.radius=.7071067811865476+n,Ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(e){let n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let r=n[i];if(Vc.x=r.normal.x>0?e.max.x:e.min.x,Vc.y=r.normal.y>0?e.max.y:e.min.y,Vc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Vc)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Cr=class extends kn{constructor(e,n,i,r,s,a,o,l,c){super(e,n,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ul=class extends kn{constructor(e,n,i=ls,r,s,a,o=Wn,l=Wn,c,h=Fa,f=1){if(h!==Fa&&h!==$a)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:n,depth:f};super(d,r,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ba(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},hl=class extends kn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var au=class t extends Ht{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};let s=[],a=[];o(r),c(i),h(),this.setAttribute("position",new Rt(s,3)),this.setAttribute("normal",new Rt(s.slice(),3)),this.setAttribute("uv",new Rt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let _=new X,y=new X,M=new X;for(let E=0;E<n.length;E+=3)u(n[E+0],_),u(n[E+1],y),u(n[E+2],M),l(_,y,M,v)}function l(v,_,y,M){let E=M+1,A=[];for(let C=0;C<=E;C++){A[C]=[];let T=v.clone().lerp(y,C/E),w=_.clone().lerp(y,C/E),k=E-C;for(let U=0;U<=k;U++)U===0&&C===E?A[C][U]=T:A[C][U]=T.clone().lerp(w,U/k)}for(let C=0;C<E;C++)for(let T=0;T<2*(E-C)-1;T++){let w=Math.floor(T/2);T%2===0?(d(A[C][w+1]),d(A[C+1][w]),d(A[C][w])):(d(A[C][w+1]),d(A[C+1][w+1]),d(A[C+1][w]))}}function c(v){let _=new X;for(let y=0;y<s.length;y+=3)_.x=s[y+0],_.y=s[y+1],_.z=s[y+2],_.normalize().multiplyScalar(v),s[y+0]=_.x,s[y+1]=_.y,s[y+2]=_.z}function h(){let v=new X;for(let _=0;_<s.length;_+=3){v.x=s[_+0],v.y=s[_+1],v.z=s[_+2];let y=g(v)/2/Math.PI+.5,M=p(v)/Math.PI+.5;a.push(y,1-M)}m(),f()}function f(){for(let v=0;v<a.length;v+=6){let _=a[v+0],y=a[v+2],M=a[v+4],E=Math.max(_,y,M),A=Math.min(_,y,M);E>.9&&A<.1&&(_<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),M<.2&&(a[v+4]+=1))}}function d(v){s.push(v.x,v.y,v.z)}function u(v,_){let y=v*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function m(){let v=new X,_=new X,y=new X,M=new X,E=new $e,A=new $e,C=new $e;for(let T=0,w=0;T<s.length;T+=9,w+=6){v.set(s[T+0],s[T+1],s[T+2]),_.set(s[T+3],s[T+4],s[T+5]),y.set(s[T+6],s[T+7],s[T+8]),E.set(a[w+0],a[w+1]),A.set(a[w+2],a[w+3]),C.set(a[w+4],a[w+5]),M.copy(v).add(_).add(y).divideScalar(3);let k=g(M);x(E,w+0,v,k),x(A,w+2,_,k),x(C,w+4,y,k)}}function x(v,_,y,M){M<0&&v.x===1&&(a[_]=v.x-1),y.x===0&&y.z===0&&(a[_]=M/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.vertices,e.indices,e.radius,e.details)}};var ou=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,n){let i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,r=this.getPoint(0),s=0;n.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){let i=this.getLengths(),r=0,s=i.length,a;n?a=n:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);let h=i[r],d=i[r+1]-h,u=(a-h)/d;return(r+u)/(s-1)}getTangent(e,n){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=n||(a.isVector2?new $e:new X);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,n){let i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){let i=new X,r=[],s=[],a=[],o=new X,l=new Dt;for(let u=0;u<=e;u++){let m=u/e;r[u]=this.getTangentAt(m,new X)}s[0]=new X,a[0]=new X;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),f=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let u=1;u<=e;u++){if(s[u]=s[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(r[u-1],r[u]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(mt(r[u-1].dot(r[u]),-1,1));s[u].applyMatrix4(l.makeRotationAxis(o,m))}a[u].crossVectors(r[u],s[u])}if(n===!0){let u=Math.acos(mt(s[0].dot(s[e]),-1,1));u/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(u=-u);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],u*m)),a[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function Pd(){let t=0,e=0,n=0,i=0;function r(s,a,o,l){t=s,e=o,n=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,f){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+f)+(l-o)/f;d*=h,u*=h,r(a,o,d,u)},calc:function(s){let a=s*s,o=a*s;return t+e*s+n*a+i*o}}}var Hc=new X,id=new Pd,rd=new Pd,sd=new Pd,fl=class extends ou{constructor(e=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=r}getPoint(e,n=new X){let i=n,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:(Hc.subVectors(r[0],r[1]).add(r[0]),c=Hc);let f=r[o%s],d=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(Hc.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Hc),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(h),u);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),id.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,m,x,g),rd.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,m,x,g),sd.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(id.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),rd.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),sd.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return i.set(id.calc(l),rd.calc(l),sd.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let r=this.points[n];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(new X().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function n_(t,e,n=2){let i=e&&e.length,r=i?e[0]*n:t.length,s=eg(t,0,r,n,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(i&&(s=o_(t,e,s,n)),t.length>80*n){o=1/0,l=1/0;let h=-1/0,f=-1/0;for(let d=n;d<r;d+=n){let u=t[d],m=t[d+1];u<o&&(o=u),m<l&&(l=m),u>h&&(h=u),m>f&&(f=m)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return dl(s,a,n,o,l,c,0),a}function eg(t,e,n,i,r){let s;if(r===v_(t,e,n,i)>0)for(let a=e;a<n;a+=i)s=r0(a/i|0,t[a],t[a+1],s);else for(let a=n-i;a>=e;a-=i)s=r0(a/i|0,t[a],t[a+1],s);return s&&Xa(s,s.next)&&(ml(s),s=s.next),s}function Ns(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(Xa(n,n.next)||Xt(n.prev,n,n.next)===0)){if(ml(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function dl(t,e,n,i,r,s,a){if(!t)return;!a&&s&&f_(t,i,r,s);let o=t;for(;t.prev!==t.next;){let l=t.prev,c=t.next;if(s?r_(t,i,r,s):i_(t)){e.push(l.i,t.i,c.i),ml(t),t=c.next,o=c.next;continue}if(t=c,t===o){a?a===1?(t=s_(Ns(t),e),dl(t,e,n,i,r,s,2)):a===2&&a_(t,e,n,i,r,s):dl(Ns(t),e,n,i,r,s,1);break}}}function i_(t){let e=t.prev,n=t,i=t.next;if(Xt(e,n,i)>=0)return!1;let r=e.x,s=n.x,a=i.x,o=e.y,l=n.y,c=i.y,h=Math.min(r,s,a),f=Math.min(o,l,c),d=Math.max(r,s,a),u=Math.max(o,l,c),m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=f&&m.y<=u&&$o(r,o,s,l,a,c,m.x,m.y)&&Xt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function r_(t,e,n,i){let r=t.prev,s=t,a=t.next;if(Xt(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,f=s.y,d=a.y,u=Math.min(o,l,c),m=Math.min(h,f,d),x=Math.max(o,l,c),g=Math.max(h,f,d),p=ud(u,m,e,n,i),v=ud(x,g,e,n,i),_=t.prevZ,y=t.nextZ;for(;_&&_.z>=p&&y&&y.z<=v;){if(_.x>=u&&_.x<=x&&_.y>=m&&_.y<=g&&_!==r&&_!==a&&$o(o,h,l,f,c,d,_.x,_.y)&&Xt(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=u&&y.x<=x&&y.y>=m&&y.y<=g&&y!==r&&y!==a&&$o(o,h,l,f,c,d,y.x,y.y)&&Xt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=p;){if(_.x>=u&&_.x<=x&&_.y>=m&&_.y<=g&&_!==r&&_!==a&&$o(o,h,l,f,c,d,_.x,_.y)&&Xt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=v;){if(y.x>=u&&y.x<=x&&y.y>=m&&y.y<=g&&y!==r&&y!==a&&$o(o,h,l,f,c,d,y.x,y.y)&&Xt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function s_(t,e){let n=t;do{let i=n.prev,r=n.next.next;!Xa(i,r)&&ng(i,n,n.next,r)&&pl(i,r)&&pl(r,i)&&(e.push(i.i,n.i,r.i),ml(n),ml(n.next),n=t=r),n=n.next}while(n!==t);return Ns(n)}function a_(t,e,n,i,r,s){let a=t;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&m_(a,o)){let l=ig(a,o);a=Ns(a,a.next),l=Ns(l,l.next),dl(a,e,n,i,r,s,0),dl(l,e,n,i,r,s,0);return}o=o.next}a=a.next}while(a!==t)}function o_(t,e,n,i){let r=[];for(let s=0,a=e.length;s<a;s++){let o=e[s]*i,l=s<a-1?e[s+1]*i:t.length,c=eg(t,o,l,i,!1);c===c.next&&(c.steiner=!0),r.push(p_(c))}r.sort(l_);for(let s=0;s<r.length;s++)n=c_(r[s],n);return n}function l_(t,e){let n=t.x-e.x;if(n===0&&(n=t.y-e.y,n===0)){let i=(t.next.y-t.y)/(t.next.x-t.x),r=(e.next.y-e.y)/(e.next.x-e.x);n=i-r}return n}function c_(t,e){let n=u_(t,e);if(!n)return e;let i=ig(n,t);return Ns(i,i.next),Ns(n,n.next)}function u_(t,e){let n=e,i=t.x,r=t.y,s=-1/0,a;if(Xa(t,n))return n;do{if(Xa(t,n.next))return n.next;if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){let f=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(f<=i&&f>s&&(s=f,a=n.x<n.next.x?n:n.next,f===i))return a}n=n.next}while(n!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&tg(r<c?i:s,r,l,c,r<c?s:i,r,n.x,n.y)){let f=Math.abs(r-n.y)/(i-n.x);pl(n,t)&&(f<h||f===h&&(n.x>a.x||n.x===a.x&&h_(a,n)))&&(a=n,h=f)}n=n.next}while(n!==o);return a}function h_(t,e){return Xt(t.prev,t,e.prev)<0&&Xt(e.next,t,t.next)<0}function f_(t,e,n,i){let r=t;do r.z===0&&(r.z=ud(r.x,r.y,e,n,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==t);r.prevZ.nextZ=null,r.prevZ=null,d_(r)}function d_(t){let e,n=1;do{let i=t,r;t=null;let s=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<n&&(o++,a=a.nextZ,!!a);c++);let l=n;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:t=r,r.prevZ=s,s=r;i=a}s.nextZ=null,n*=2}while(e>1);return t}function ud(t,e,n,i,r){return t=(t-n)*r|0,e=(e-i)*r|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function p_(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function tg(t,e,n,i,r,s,a,o){return(r-a)*(e-o)>=(t-a)*(s-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(s-o)>=(r-a)*(i-o)}function $o(t,e,n,i,r,s,a,o){return!(t===a&&e===o)&&tg(t,e,n,i,r,s,a,o)}function m_(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!g_(t,e)&&(pl(t,e)&&pl(e,t)&&x_(t,e)&&(Xt(t.prev,t,e.prev)||Xt(t,e.prev,e))||Xa(t,e)&&Xt(t.prev,t,t.next)>0&&Xt(e.prev,e,e.next)>0)}function Xt(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function Xa(t,e){return t.x===e.x&&t.y===e.y}function ng(t,e,n,i){let r=Wc(Xt(t,e,n)),s=Wc(Xt(t,e,i)),a=Wc(Xt(n,i,t)),o=Wc(Xt(n,i,e));return!!(r!==s&&a!==o||r===0&&Gc(t,n,e)||s===0&&Gc(t,i,e)||a===0&&Gc(n,t,i)||o===0&&Gc(n,e,i))}function Gc(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Wc(t){return t>0?1:t<0?-1:0}function g_(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&ng(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function pl(t,e){return Xt(t.prev,t,t.next)<0?Xt(t,e,t.next)>=0&&Xt(t,t.prev,e)>=0:Xt(t,e,t.prev)<0||Xt(t,t.next,e)<0}function x_(t,e){let n=t,i=!1,r=(t.x+e.x)/2,s=(t.y+e.y)/2;do n.y>s!=n.next.y>s&&n.next.y!==n.y&&r<(n.next.x-n.x)*(s-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function ig(t,e){let n=hd(t.i,t.x,t.y),i=hd(e.i,e.x,e.y),r=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function r0(t,e,n,i){let r=hd(t,e,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function ml(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function hd(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function v_(t,e,n,i){let r=0;for(let s=e,a=n-i;s<n;s+=i)r+=(t[a]-t[s])*(t[s+1]+t[a+1]),a=s;return r}var fd=class{static triangulate(e,n,i=2){return n_(e,n,i)}},gl=class t{static area(e){let n=e.length,i=0;for(let r=n-1,s=0;s<n;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return t.area(e)<0}static triangulateShape(e,n){let i=[],r=[],s=[];s0(e),a0(i,e);let a=e.length;n.forEach(s0);for(let l=0;l<n.length;l++)r.push(a),a+=n[l].length,a0(i,n[l]);let o=fd.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function s0(t){let e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function a0(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}var xl=class t extends au{constructor(e=1,n=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,n),this.type="OctahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new t(e.radius,e.detail)}},ti=class t extends Ht{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};let s=e/2,a=n/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,f=e/o,d=n/l,u=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let v=p*d-a;for(let _=0;_<c;_++){let y=_*f-s;m.push(y,-v,0),x.push(0,0,1),g.push(_/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let _=v+c*p,y=v+c*(p+1),M=v+1+c*(p+1),E=v+1+c*p;u.push(_,y,E),u.push(y,M,E)}this.setIndex(u),this.setAttribute("position",new Rt(m,3)),this.setAttribute("normal",new Rt(x,3)),this.setAttribute("uv",new Rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}};var vl=class t extends Ht{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new X,d=new X,u=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let v=[],_=p/i,y=0;p===0&&a===0?y=.5/n:p===i&&l===Math.PI&&(y=-.5/n);for(let M=0;M<=n;M++){let E=M/n;f.x=-e*Math.cos(r+E*s)*Math.sin(a+_*o),f.y=e*Math.cos(a+_*o),f.z=e*Math.sin(r+E*s)*Math.sin(a+_*o),m.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),g.push(E+y,1-_),v.push(c++)}h.push(v)}for(let p=0;p<i;p++)for(let v=0;v<n;v++){let _=h[p][v+1],y=h[p][v],M=h[p+1][v],E=h[p+1][v+1];(p!==0||a>0)&&u.push(_,y,E),(p!==i-1||l<Math.PI)&&u.push(y,M,E)}this.setIndex(u),this.setAttribute("position",new Rt(m,3)),this.setAttribute("normal",new Rt(x,3)),this.setAttribute("uv",new Rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var lu=class extends is{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=F0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cu=class extends is{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Xc(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function y_(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var Fs=class{constructor(e,n,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,r=n[i],s=n[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=n[++i],e<r)break e}a=n.length;break t}if(!(e>=s)){let o=n[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=n[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<n[o]?a=o:i=o+1}if(r=n[i],s=n[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)n[a]=i[s+a];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},uu=class extends Fs{constructor(e,n,i,r){super(e,n,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ad,endingEnd:ad}}intervalChanged_(e,n,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case od:s=e,o=2*n-i;break;case ld:s=r.length-2,o=n+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case od:a=e,l=2*i-n;break;case ld:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=n}let c=(i-n)*.5,h=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(i-n)/(r-n),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,v=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,_=(-1-u)*g+(1.5+u)*x+.5*m,y=u*g-u*x;for(let M=0;M!==o;++M)s[M]=p*a[h+M]+v*a[c+M]+_*a[l+M]+y*a[f+M];return s}},hu=class extends Fs{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-n)/(r-n),f=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*f+a[l+d]*h;return s}},fu=class extends Fs{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ni=class{constructor(e,n,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xc(n,this.TimeBufferType),this.values=Xc(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:Xc(e.times,Array),values:Xc(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new fu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new uu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let n;switch(e){case jo:n=this.InterpolantFactoryMethodDiscrete;break;case jc:n=this.InterpolantFactoryMethodLinear;break;case qc:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jo;case this.InterpolantFactoryMethodLinear:return jc;case this.InterpolantFactoryMethodSmooth:return qc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]+=e}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]*=e}return this}trim(e,n){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>n;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&y_(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===qc,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(r)l=!0;else{let f=o*i,d=f-i,u=f+i;for(let m=0;m!==i;++m){let x=n[f+m];if(x!==n[d+m]||x!==n[u+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*i,d=a*i;for(let u=0;u!==i;++u)n[d+u]=n[f+u]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)n[l+c]=n[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=n.slice(0,a*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,r=new i(this.name,e,n);return r.createInterpolant=this.createInterpolant,r}};ni.prototype.ValueTypeName="";ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=jc;var ss=class extends ni{constructor(e,n,i){super(e,n,i)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=jo;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var du=class extends ni{constructor(e,n,i,r){super(e,n,i,r)}};du.prototype.ValueTypeName="color";var pu=class extends ni{constructor(e,n,i,r){super(e,n,i,r)}};pu.prototype.ValueTypeName="number";var mu=class extends Fs{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-n)/(r-n),c=e*o;for(let h=c+o;c!==h;c+=4)Tr.slerpFlat(s,0,a,c-o,a,c,l);return s}},yl=class extends ni{constructor(e,n,i,r){super(e,n,i,r)}InterpolantFactoryMethodLinear(e){return new mu(this.times,this.values,this.getValueSize(),e)}};yl.prototype.ValueTypeName="quaternion";yl.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends ni{constructor(e,n,i){super(e,n,i)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=jo;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var gu=class extends ni{constructor(e,n,i,r){super(e,n,i,r)}};gu.prototype.ValueTypeName="vector";var xu=class{constructor(e,n,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],m=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},rg=new xu,vu=class{constructor(e){this.manager=e!==void 0?e:rg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){let i=this;return new Promise(function(r,s){i.load(e,r,n,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};vu.DEFAULT_MATERIAL_NAME="__DEFAULT";var qa=class extends sl{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+n,l=r-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}};var yu=class extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var kd="\\[\\]\\.:\\/",__=new RegExp("["+kd+"]","g"),Ld="[^"+kd+"]",M_="[^"+kd.replace("\\.","")+"]",S_=/((?:WC+[\/:])*)/.source.replace("WC",Ld),w_=/(WCOD+)?/.source.replace("WCOD",M_),T_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ld),E_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ld),A_=new RegExp("^"+S_+w_+T_+E_+"$"),C_=["material","materials","bones","map"],dd=class{constructor(e,n,i){let r=i||Ot.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,r)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},Ot=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(__,"")}static parseTrackName(e){let n=A_.exec(e);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);C_.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[n++]=i[r]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,r=n.propertyName,s=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=dd;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _C=new Float32Array(1);function Dd(t,e,n,i){let r=b_(i);switch(n){case Td:return t*e;case Lu:return t*e/r.components*r.byteLength;case Du:return t*e/r.components*r.byteLength;case Ad:return t*e*2/r.components*r.byteLength;case zu:return t*e*2/r.components*r.byteLength;case Ed:return t*e*3/r.components*r.byteLength;case gi:return t*e*4/r.components*r.byteLength;case Uu:return t*e*4/r.components*r.byteLength;case Sl:case wl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Tl:case El:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Fu:case Bu:return Math.max(t,16)*Math.max(e,8)/4;case Nu:case Ou:return Math.max(t,8)*Math.max(e,8)/2;case Vu:case Hu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Gu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Wu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Xu:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case qu:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Yu:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Zu:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Ku:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case $u:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case ju:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Ju:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Qu:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case eh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case th:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case nh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case ih:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case rh:case sh:case ah:return Math.ceil(t/4)*Math.ceil(e/4)*16;case oh:case lh:return Math.ceil(t/4)*Math.ceil(e/4)*8;case ch:case uh:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function b_(t){switch(t){case Ki:case _d:return{byteLength:1,components:1};case Ya:case Md:case Za:return{byteLength:2,components:1};case Pu:case ku:return{byteLength:2,components:4};case ls:case Iu:case Li:return{byteLength:4,components:1};case Sd:case wd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function bg(){let t=null,e=!1,n=null,i=null;function r(s,a){n(s,a),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function I_(t){let e=new WeakMap;function n(o,l){let c=o.array,h=o.usage,f=c.byteLength,d=t.createBuffer();t.bindBuffer(l,d),t.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=t.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=t.HALF_FLOAT:u=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=t.SHORT;else if(c instanceof Uint32Array)u=t.UNSIGNED_INT;else if(c instanceof Int32Array)u=t.INT;else if(c instanceof Int8Array)u=t.BYTE;else if(c instanceof Uint8Array)u=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let h=l.array,f=l.updateRanges;if(t.bindBuffer(c,o),f.length===0)t.bufferSubData(c,0,h);else{f.sort((u,m)=>u.start-m.start);let d=0;for(let u=1;u<f.length;u++){let m=f[d],x=f[u];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,f[d]=x)}f.length=d+1;for(let u=0,m=f.length;u<m;u++){let x=f[u];t.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var P_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,k_=`#ifdef USE_ALPHAHASH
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
#endif`,L_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,D_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,z_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,U_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,N_=`#ifdef USE_AOMAP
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
#endif`,F_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,O_=`#ifdef USE_BATCHING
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
#endif`,B_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,V_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,H_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,G_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,W_=`#ifdef USE_IRIDESCENCE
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
#endif`,X_=`#ifdef USE_BUMPMAP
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
#endif`,q_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Y_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Z_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,K_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,j_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,J_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Q_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,eM=`#define PI 3.141592653589793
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
} // validated`,tM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,nM=`vec3 transformedNormal = objectNormal;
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
#endif`,iM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,aM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,oM="gl_FragColor = linearToOutputTexel( gl_FragColor );",lM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cM=`#ifdef USE_ENVMAP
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
#endif`,uM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hM=`#ifdef USE_ENVMAP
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
#endif`,fM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dM=`#ifdef USE_ENVMAP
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
#endif`,pM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vM=`#ifdef USE_GRADIENTMAP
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
}`,yM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_M=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,MM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,SM=`uniform bool receiveShadow;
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
#endif`,wM=`#ifdef USE_ENVMAP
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
#endif`,TM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,EM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,AM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,CM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bM=`PhysicalMaterial material;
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
#endif`,RM=`struct PhysicalMaterial {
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
}`,IM=`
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
#endif`,PM=`#if defined( RE_IndirectDiffuse )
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
#endif`,kM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,LM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,DM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,UM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,NM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,FM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,OM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,BM=`#if defined( USE_POINTS_UV )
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
#endif`,VM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,HM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,GM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,WM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,XM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qM=`#ifdef USE_MORPHTARGETS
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
#endif`,YM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ZM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,KM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$M=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,JM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,QM=`#ifdef USE_NORMALMAP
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
#endif`,eS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,aS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,oS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,uS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mS=`float getShadowMask() {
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
}`,gS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xS=`#ifdef USE_SKINNING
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
#endif`,vS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yS=`#ifdef USE_SKINNING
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
#endif`,_S=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,MS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,SS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,TS=`#ifdef USE_TRANSMISSION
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
#endif`,ES=`#ifdef USE_TRANSMISSION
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
#endif`,AS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,CS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,RS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,IS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,PS=`uniform sampler2D t2D;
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
}`,kS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,LS=`#ifdef ENVMAP_TYPE_CUBE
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
}`,DS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,US=`#include <common>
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
}`,NS=`#if DEPTH_PACKING == 3200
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
}`,FS=`#define DISTANCE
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
}`,OS=`#define DISTANCE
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
}`,BS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,VS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,HS=`uniform float scale;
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
}`,GS=`uniform vec3 diffuse;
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
}`,WS=`#include <common>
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
}`,XS=`uniform vec3 diffuse;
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
}`,qS=`#define LAMBERT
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
}`,YS=`#define LAMBERT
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
}`,ZS=`#define MATCAP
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
}`,KS=`#define MATCAP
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
}`,$S=`#define NORMAL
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
}`,jS=`#define NORMAL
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
}`,JS=`#define PHONG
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
}`,QS=`#define PHONG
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
}`,ew=`#define STANDARD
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
}`,tw=`#define STANDARD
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
}`,nw=`#define TOON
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
}`,iw=`#define TOON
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
}`,rw=`uniform float size;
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
}`,sw=`uniform vec3 diffuse;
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
}`,aw=`#include <common>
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
}`,ow=`uniform vec3 color;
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
}`,lw=`uniform float rotation;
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
}`,cw=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:P_,alphahash_pars_fragment:k_,alphamap_fragment:L_,alphamap_pars_fragment:D_,alphatest_fragment:z_,alphatest_pars_fragment:U_,aomap_fragment:N_,aomap_pars_fragment:F_,batching_pars_vertex:O_,batching_vertex:B_,begin_vertex:V_,beginnormal_vertex:H_,bsdfs:G_,iridescence_fragment:W_,bumpmap_pars_fragment:X_,clipping_planes_fragment:q_,clipping_planes_pars_fragment:Y_,clipping_planes_pars_vertex:Z_,clipping_planes_vertex:K_,color_fragment:$_,color_pars_fragment:j_,color_pars_vertex:J_,color_vertex:Q_,common:eM,cube_uv_reflection_fragment:tM,defaultnormal_vertex:nM,displacementmap_pars_vertex:iM,displacementmap_vertex:rM,emissivemap_fragment:sM,emissivemap_pars_fragment:aM,colorspace_fragment:oM,colorspace_pars_fragment:lM,envmap_fragment:cM,envmap_common_pars_fragment:uM,envmap_pars_fragment:hM,envmap_pars_vertex:fM,envmap_physical_pars_fragment:wM,envmap_vertex:dM,fog_vertex:pM,fog_pars_vertex:mM,fog_fragment:gM,fog_pars_fragment:xM,gradientmap_pars_fragment:vM,lightmap_pars_fragment:yM,lights_lambert_fragment:_M,lights_lambert_pars_fragment:MM,lights_pars_begin:SM,lights_toon_fragment:TM,lights_toon_pars_fragment:EM,lights_phong_fragment:AM,lights_phong_pars_fragment:CM,lights_physical_fragment:bM,lights_physical_pars_fragment:RM,lights_fragment_begin:IM,lights_fragment_maps:PM,lights_fragment_end:kM,logdepthbuf_fragment:LM,logdepthbuf_pars_fragment:DM,logdepthbuf_pars_vertex:zM,logdepthbuf_vertex:UM,map_fragment:NM,map_pars_fragment:FM,map_particle_fragment:OM,map_particle_pars_fragment:BM,metalnessmap_fragment:VM,metalnessmap_pars_fragment:HM,morphinstance_vertex:GM,morphcolor_vertex:WM,morphnormal_vertex:XM,morphtarget_pars_vertex:qM,morphtarget_vertex:YM,normal_fragment_begin:ZM,normal_fragment_maps:KM,normal_pars_fragment:$M,normal_pars_vertex:jM,normal_vertex:JM,normalmap_pars_fragment:QM,clearcoat_normal_fragment_begin:eS,clearcoat_normal_fragment_maps:tS,clearcoat_pars_fragment:nS,iridescence_pars_fragment:iS,opaque_fragment:rS,packing:sS,premultiplied_alpha_fragment:aS,project_vertex:oS,dithering_fragment:lS,dithering_pars_fragment:cS,roughnessmap_fragment:uS,roughnessmap_pars_fragment:hS,shadowmap_pars_fragment:fS,shadowmap_pars_vertex:dS,shadowmap_vertex:pS,shadowmask_pars_fragment:mS,skinbase_vertex:gS,skinning_pars_vertex:xS,skinning_vertex:vS,skinnormal_vertex:yS,specularmap_fragment:_S,specularmap_pars_fragment:MS,tonemapping_fragment:SS,tonemapping_pars_fragment:wS,transmission_fragment:TS,transmission_pars_fragment:ES,uv_pars_fragment:AS,uv_pars_vertex:CS,uv_vertex:bS,worldpos_vertex:RS,background_vert:IS,background_frag:PS,backgroundCube_vert:kS,backgroundCube_frag:LS,cube_vert:DS,cube_frag:zS,depth_vert:US,depth_frag:NS,distanceRGBA_vert:FS,distanceRGBA_frag:OS,equirect_vert:BS,equirect_frag:VS,linedashed_vert:HS,linedashed_frag:GS,meshbasic_vert:WS,meshbasic_frag:XS,meshlambert_vert:qS,meshlambert_frag:YS,meshmatcap_vert:ZS,meshmatcap_frag:KS,meshnormal_vert:$S,meshnormal_frag:jS,meshphong_vert:JS,meshphong_frag:QS,meshphysical_vert:ew,meshphysical_frag:tw,meshtoon_vert:nw,meshtoon_frag:iw,points_vert:rw,points_frag:sw,shadow_vert:aw,shadow_frag:ow,sprite_vert:lw,sprite_frag:cw},Te={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},$i={basic:{uniforms:Tn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:Tn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new it(0)}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:Tn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:Tn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:Tn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new it(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:Tn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:Tn([Te.points,Te.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:Tn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:Tn([Te.common,Te.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:Tn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:Tn([Te.sprite,Te.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distanceRGBA:{uniforms:Tn([Te.common,Te.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distanceRGBA_vert,fragmentShader:ft.distanceRGBA_frag},shadow:{uniforms:Tn([Te.lights,Te.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};$i.physical={uniforms:Tn([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var fh={r:0,b:0,g:0},Hs=new Yi,uw=new Dt;function hw(t,e,n,i,r,s,a){let o=new it(0),l=s===!0?0:1,c,h,f=null,d=0,u=null;function m(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?n:e).get(y)),y}function x(_){let y=!1,M=m(_);M===null?p(o,l):M&&M.isColor&&(p(M,1),y=!0);let E=t.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(t.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function g(_,y){let M=m(y);M&&(M.isCubeTexture||M.mapping===_l)?(h===void 0&&(h=new en(new Ha(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:Vs($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Hs.copy(y.backgroundRotation),Hs.x*=-1,Hs.y*=-1,Hs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Hs.y*=-1,Hs.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(uw.makeRotationFromEuler(Hs)),h.material.toneMapped=_t.getTransfer(M.colorSpace)!==bt,(f!==M||d!==M.version||u!==t.toneMapping)&&(h.material.needsUpdate=!0,f=M,d=M.version,u=t.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new en(new ti(2,2),new xn({name:"BackgroundMaterial",uniforms:Vs($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=_t.getTransfer(M.colorSpace)!==bt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||d!==M.version||u!==t.toneMapping)&&(c.material.needsUpdate=!0,f=M,d=M.version,u=t.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,y){_.getRGB(fh,Id(t)),i.buffers.color.setClear(fh.r,fh.g,fh.b,y,a)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(o,l)},render:x,addToRenderList:g,dispose:v}}function fw(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,a=!1;function o(w,k,U,N,V){let O=!1,D=f(N,U,k);s!==D&&(s=D,c(s.object)),O=u(w,N,U,V),O&&m(w,N,U,V),V!==null&&e.update(V,t.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,y(w,k,U,N),V!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return t.createVertexArray()}function c(w){return t.bindVertexArray(w)}function h(w){return t.deleteVertexArray(w)}function f(w,k,U){let N=U.wireframe===!0,V=i[w.id];V===void 0&&(V={},i[w.id]=V);let O=V[k.id];O===void 0&&(O={},V[k.id]=O);let D=O[N];return D===void 0&&(D=d(l()),O[N]=D),D}function d(w){let k=[],U=[],N=[];for(let V=0;V<n;V++)k[V]=0,U[V]=0,N[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:U,attributeDivisors:N,object:w,attributes:{},index:null}}function u(w,k,U,N){let V=s.attributes,O=k.attributes,D=0,I=U.getAttributes();for(let F in I)if(I[F].location>=0){let se=V[F],ae=O[F];if(ae===void 0&&(F==="instanceMatrix"&&w.instanceMatrix&&(ae=w.instanceMatrix),F==="instanceColor"&&w.instanceColor&&(ae=w.instanceColor)),se===void 0||se.attribute!==ae||ae&&se.data!==ae.data)return!0;D++}return s.attributesNum!==D||s.index!==N}function m(w,k,U,N){let V={},O=k.attributes,D=0,I=U.getAttributes();for(let F in I)if(I[F].location>=0){let se=O[F];se===void 0&&(F==="instanceMatrix"&&w.instanceMatrix&&(se=w.instanceMatrix),F==="instanceColor"&&w.instanceColor&&(se=w.instanceColor));let ae={};ae.attribute=se,se&&se.data&&(ae.data=se.data),V[F]=ae,D++}s.attributes=V,s.attributesNum=D,s.index=N}function x(){let w=s.newAttributes;for(let k=0,U=w.length;k<U;k++)w[k]=0}function g(w){p(w,0)}function p(w,k){let U=s.newAttributes,N=s.enabledAttributes,V=s.attributeDivisors;U[w]=1,N[w]===0&&(t.enableVertexAttribArray(w),N[w]=1),V[w]!==k&&(t.vertexAttribDivisor(w,k),V[w]=k)}function v(){let w=s.newAttributes,k=s.enabledAttributes;for(let U=0,N=k.length;U<N;U++)k[U]!==w[U]&&(t.disableVertexAttribArray(U),k[U]=0)}function _(w,k,U,N,V,O,D){D===!0?t.vertexAttribIPointer(w,k,U,V,O):t.vertexAttribPointer(w,k,U,N,V,O)}function y(w,k,U,N){x();let V=N.attributes,O=U.getAttributes(),D=k.defaultAttributeValues;for(let I in O){let F=O[I];if(F.location>=0){let Z=V[I];if(Z===void 0&&(I==="instanceMatrix"&&w.instanceMatrix&&(Z=w.instanceMatrix),I==="instanceColor"&&w.instanceColor&&(Z=w.instanceColor)),Z!==void 0){let se=Z.normalized,ae=Z.itemSize,ge=e.get(Z);if(ge===void 0)continue;let Ue=ge.buffer,_e=ge.type,j=ge.bytesPerElement,$=_e===t.INT||_e===t.UNSIGNED_INT||Z.gpuType===Iu;if(Z.isInterleavedBufferAttribute){let B=Z.data,re=B.stride,he=Z.offset;if(B.isInstancedInterleavedBuffer){for(let ue=0;ue<F.locationSize;ue++)p(F.location+ue,B.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let ue=0;ue<F.locationSize;ue++)g(F.location+ue);t.bindBuffer(t.ARRAY_BUFFER,Ue);for(let ue=0;ue<F.locationSize;ue++)_(F.location+ue,ae/F.locationSize,_e,se,re*j,(he+ae/F.locationSize*ue)*j,$)}else{if(Z.isInstancedBufferAttribute){for(let B=0;B<F.locationSize;B++)p(F.location+B,Z.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let B=0;B<F.locationSize;B++)g(F.location+B);t.bindBuffer(t.ARRAY_BUFFER,Ue);for(let B=0;B<F.locationSize;B++)_(F.location+B,ae/F.locationSize,_e,se,ae*j,ae/F.locationSize*B*j,$)}}else if(D!==void 0){let se=D[I];if(se!==void 0)switch(se.length){case 2:t.vertexAttrib2fv(F.location,se);break;case 3:t.vertexAttrib3fv(F.location,se);break;case 4:t.vertexAttrib4fv(F.location,se);break;default:t.vertexAttrib1fv(F.location,se)}}}}v()}function M(){C();for(let w in i){let k=i[w];for(let U in k){let N=k[U];for(let V in N)h(N[V].object),delete N[V];delete k[U]}delete i[w]}}function E(w){if(i[w.id]===void 0)return;let k=i[w.id];for(let U in k){let N=k[U];for(let V in N)h(N[V].object),delete N[V];delete k[U]}delete i[w.id]}function A(w){for(let k in i){let U=i[k];if(U[w.id]===void 0)continue;let N=U[w.id];for(let V in N)h(N[V].object),delete N[V];delete U[w.id]}}function C(){T(),a=!0,s!==r&&(s=r,c(s.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:C,resetDefaultState:T,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function dw(t,e,n){let i;function r(c){i=c}function s(c,h){t.drawArrays(i,c,h),n.update(h,i,1)}function a(c,h,f){f!==0&&(t.drawArraysInstanced(i,c,h,f),n.update(h,i,f))}function o(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let u=0;for(let m=0;m<f;m++)u+=h[m];n.update(u,i,1)}function l(c,h,f,d){if(f===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<c.length;m++)a(c[m],h[m],d[m]);else{u.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,f);let m=0;for(let x=0;x<f;x++)m+=h[x]*d[x];n.update(m,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function pw(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(A){return!(A!==gi&&i.convert(A)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let C=A===Za&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Ki&&i.convert(A)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Li&&!C)}function l(A){if(A==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=n.logarithmicDepthBuffer===!0,d=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),m=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),p=t.getParameter(t.MAX_VERTEX_ATTRIBS),v=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),_=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),M=m>0,E=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:M,maxSamples:E}}function mw(t){let e=this,n=null,i=0,r=!1,s=!1,a=new Xi,o=new ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||i!==0||r;return r=d,i=f.length,u},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){n=h(f,d,0)},this.setState=function(f,d,u){let m=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,p=t.get(f);if(!r||m===null||m.length===0||s&&!g)s?h(null):c();else{let v=s?0:i,_=v*4,y=p.clippingState||null;l.value=y,y=h(m,d,_,u);for(let M=0;M!==_;++M)y[M]=n[M];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,d,u,m){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=u+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,y=u;_!==x;++_,y+=4)a.copy(f[_]).applyMatrix4(v,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function gw(t){let e=new WeakMap;function n(a,o){return o===Cu?a.mapping=Os:o===bu&&(a.mapping=Bs),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Cu||o===bu)if(e.has(a)){let l=e.get(a).texture;return n(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new ru(l.height);return c.fromEquirectangularTexture(t,a),e.set(a,c),a.addEventListener("dispose",r),n(c.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var Ja=4,sg=[.125,.215,.35,.446,.526,.582],Xs=20,zd=new qa,ag=new it,Ud=null,Nd=0,Fd=0,Od=!1,Ws=(1+Math.sqrt(5))/2,ja=1/Ws,og=[new X(-Ws,ja,0),new X(Ws,ja,0),new X(-ja,0,Ws),new X(ja,0,Ws),new X(0,Ws,-ja),new X(0,Ws,ja),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],xw=new X,mh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,r=100,s={}){let{size:a=256,position:o=xw}=s;Ud=this._renderer.getRenderTarget(),Nd=this._renderer.getActiveCubeFace(),Fd=this._renderer.getActiveMipmapLevel(),Od=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,o),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ug(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ud,Nd,Fd),this._renderer.xr.enabled=Od,e.scissorTest=!1,dh(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Os||e.mapping===Bs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ud=this._renderer.getRenderTarget(),Nd=this._renderer.getActiveCubeFace(),Fd=this._renderer.getActiveMipmapLevel(),Od=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:ki,minFilter:ki,generateMipmaps:!1,type:Za,format:gi,colorSpace:Ds,depthBuffer:!1},r=lg(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lg(e,n,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vw(s)),this._blurMaterial=yw(s,e,n)}return r}_compileMaterial(e){let n=new en(this._lodPlanes[0],e);this._renderer.compile(n,zd)}_sceneToCubeUV(e,n,i,r,s){let l=new cn(90,1,n,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,u=f.toneMapping;f.getClearColor(ag),f.toneMapping=Rr,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let x=new Er({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),g=new en(new Ha,x),p=!1,v=e.background;v?v.isColor&&(x.color.copy(v),e.background=null,p=!0):(x.color.copy(ag),p=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[_],s.y,s.z)):y===1?(l.up.set(0,0,c[_]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[_],s.z)):(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[_]));let M=this._cubeSize;dh(r,y*M,_>2?M:0,M,M),f.setRenderTarget(r),p&&f.render(g,l),f.render(e,l)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=u,f.autoClear=d,e.background=v}_textureToCubeUV(e,n){let i=this._renderer,r=e.mapping===Os||e.mapping===Bs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ug()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cg());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new en(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;dh(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(a,zd)}_applyPMREM(e){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=og[(r-s-1)%og.length];this._blur(e,s-1,s,a,o)}n.autoClear=i}_blur(e,n,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,n,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,n,i,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new en(this._lodPlanes[r],c),d=c.uniforms,u=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*u):2*Math.PI/(2*Xs-1),x=s/m,g=isFinite(s)?1+Math.floor(h*x):Xs;g>Xs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Xs}`);let p=[],v=0;for(let A=0;A<Xs;++A){let C=A/x,T=Math.exp(-C*C/2);p.push(T),A===0?v+=T:A<g&&(v+=2*T)}for(let A=0;A<p.length;A++)p[A]=p[A]/v;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=m,d.mipInt.value=_-i;let y=this._sizeLods[r],M=3*y*(r>_-Ja?r-_+Ja:0),E=4*(this._cubeSize-y);dh(n,M,E,3*y,2*y),l.setRenderTarget(n),l.render(f,zd)}};function vw(t){let e=[],n=[],i=[],r=t,s=t-Ja+1+sg.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);n.push(o);let l=1/o;a>t-Ja?l=sg[a-t+Ja-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,m=6,x=3,g=2,p=1,v=new Float32Array(x*m*u),_=new Float32Array(g*m*u),y=new Float32Array(p*m*u);for(let E=0;E<u;E++){let A=E%3*2/3-1,C=E>2?0:-1,T=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];v.set(T,x*m*E),_.set(d,g*m*E);let w=[E,E,E,E,E,E];y.set(w,p*m*E)}let M=new Ht;M.setAttribute("position",new Qt(v,x)),M.setAttribute("uv",new Qt(_,g)),M.setAttribute("faceIndex",new Qt(y,p)),e.push(M),r>Ja&&r--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function lg(t,e,n){let i=new di(t,e,n);return i.texture.mapping=_l,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function dh(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function yw(t,e,n){let i=new Float32Array(Xs),r=new X(0,1,0);return new xn({name:"SphericalGaussianBlur",defines:{n:Xs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Kd(),fragmentShader:`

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
		`,blending:br,depthTest:!1,depthWrite:!1})}function cg(){return new xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kd(),fragmentShader:`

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
		`,blending:br,depthTest:!1,depthWrite:!1})}function ug(){return new xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:br,depthTest:!1,depthWrite:!1})}function Kd(){return`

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
	`}function _w(t){let e=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Cu||l===bu,h=l===Os||l===Bs;if(c||h){let f=e.get(o),d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return n===null&&(n=new mh(t)),f=c?n.fromEquirectangular(o,f):n.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let u=o.image;return c&&u&&u.height>0||h&&u&&r(u)?(n===null&&(n=new mh(t)),f=c?n.fromEquirectangular(o):n.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",s),f.texture):null}}}return o}function r(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:a}}function Mw(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=t.getExtension(i)}return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let r=n(i);return r===null&&Oa("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Sw(t,e,n,i){let r={},s=new WeakMap;function a(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete r[d.id];let u=s.get(d);u&&(e.remove(u),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function o(f,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,n.memory.geometries++),d}function l(f){let d=f.attributes;for(let u in d)e.update(d[u],t.ARRAY_BUFFER)}function c(f){let d=[],u=f.index,m=f.attributes.position,x=0;if(u!==null){let v=u.array;x=u.version;for(let _=0,y=v.length;_<y;_+=3){let M=v[_+0],E=v[_+1],A=v[_+2];d.push(M,E,E,A,A,M)}}else if(m!==void 0){let v=m.array;x=m.version;for(let _=0,y=v.length/3-1;_<y;_+=3){let M=_+0,E=_+1,A=_+2;d.push(M,E,E,A,A,M)}}else return;let g=new(Rd(d)?rl:il)(d,1);g.version=x;let p=s.get(f);p&&e.remove(p),s.set(f,g)}function h(f){let d=s.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&c(f)}else c(f);return s.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function ww(t,e,n){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,u){t.drawElements(i,u,s,d*a),n.update(u,i,1)}function c(d,u,m){m!==0&&(t.drawElementsInstanced(i,u,s,d*a,m),n.update(u,i,m))}function h(d,u,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,d,0,m);let g=0;for(let p=0;p<m;p++)g+=u[p];n.update(g,i,1)}function f(d,u,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/a,u[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,u,0,s,d,0,x,0,m);let p=0;for(let v=0;v<m;v++)p+=u[v]*x[v];n.update(p,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Tw(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(s/3);break;case t.LINES:n.lines+=o*(s/2);break;case t.LINE_STRIP:n.lines+=o*(s-1);break;case t.LINE_LOOP:n.lines+=o*s;break;case t.POINTS:n.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function Ew(t,e,n){let i=new WeakMap,r=new Zt;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==f){let T=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],_=0;u===!0&&(_=1),m===!0&&(_=2),x===!0&&(_=3);let y=o.attributes.position.count*_,M=1;y>e.maxTextureSize&&(M=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*M*4*f),A=new tl(E,y,M,f);A.type=Li,A.needsUpdate=!0;let C=_*4;for(let w=0;w<f;w++){let k=g[w],U=p[w],N=v[w],V=y*M*4*w;for(let O=0;O<k.count;O++){let D=O*C;u===!0&&(r.fromBufferAttribute(k,O),E[V+D+0]=r.x,E[V+D+1]=r.y,E[V+D+2]=r.z,E[V+D+3]=0),m===!0&&(r.fromBufferAttribute(U,O),E[V+D+4]=r.x,E[V+D+5]=r.y,E[V+D+6]=r.z,E[V+D+7]=0),x===!0&&(r.fromBufferAttribute(N,O),E[V+D+8]=r.x,E[V+D+9]=r.y,E[V+D+10]=r.z,E[V+D+11]=N.itemSize===4?r.w:1)}}d={count:f,texture:A,size:new $e(y,M)},i.set(o,d),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let m=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(t,"morphTargetBaseInfluence",m),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:s}}function Aw(t,e,n,i){let r=new WeakMap;function s(l){let c=i.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function a(){r=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:s,dispose:a}}var Rg=new kn,hg=new ul(1,1),Ig=new tl,Pg=new nu,kg=new al,fg=[],dg=[],pg=new Float32Array(16),mg=new Float32Array(9),gg=new Float32Array(4);function eo(t,e,n){let i=t[0];if(i<=0||i>0)return t;let r=e*n,s=fg[r];if(s===void 0&&(s=new Float32Array(r),fg[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function rn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function sn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function xh(t,e){let n=dg[e];n===void 0&&(n=new Int32Array(e),dg[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function Cw(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function bw(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(rn(n,e))return;t.uniform2fv(this.addr,e),sn(n,e)}}function Rw(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(rn(n,e))return;t.uniform3fv(this.addr,e),sn(n,e)}}function Iw(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(rn(n,e))return;t.uniform4fv(this.addr,e),sn(n,e)}}function Pw(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(rn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),sn(n,e)}else{if(rn(n,i))return;gg.set(i),t.uniformMatrix2fv(this.addr,!1,gg),sn(n,i)}}function kw(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(rn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),sn(n,e)}else{if(rn(n,i))return;mg.set(i),t.uniformMatrix3fv(this.addr,!1,mg),sn(n,i)}}function Lw(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(rn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),sn(n,e)}else{if(rn(n,i))return;pg.set(i),t.uniformMatrix4fv(this.addr,!1,pg),sn(n,i)}}function Dw(t,e){let n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function zw(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(rn(n,e))return;t.uniform2iv(this.addr,e),sn(n,e)}}function Uw(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(rn(n,e))return;t.uniform3iv(this.addr,e),sn(n,e)}}function Nw(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(rn(n,e))return;t.uniform4iv(this.addr,e),sn(n,e)}}function Fw(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function Ow(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(rn(n,e))return;t.uniform2uiv(this.addr,e),sn(n,e)}}function Bw(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(rn(n,e))return;t.uniform3uiv(this.addr,e),sn(n,e)}}function Vw(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(rn(n,e))return;t.uniform4uiv(this.addr,e),sn(n,e)}}function Hw(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?(hg.compareFunction=Cd,s=hg):s=Rg,n.setTexture2D(e||s,r)}function Gw(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||Pg,r)}function Ww(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||kg,r)}function Xw(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||Ig,r)}function qw(t){switch(t){case 5126:return Cw;case 35664:return bw;case 35665:return Rw;case 35666:return Iw;case 35674:return Pw;case 35675:return kw;case 35676:return Lw;case 5124:case 35670:return Dw;case 35667:case 35671:return zw;case 35668:case 35672:return Uw;case 35669:case 35673:return Nw;case 5125:return Fw;case 36294:return Ow;case 36295:return Bw;case 36296:return Vw;case 35678:case 36198:case 36298:case 36306:case 35682:return Hw;case 35679:case 36299:case 36307:return Gw;case 35680:case 36300:case 36308:case 36293:return Ww;case 36289:case 36303:case 36311:case 36292:return Xw}}function Yw(t,e){t.uniform1fv(this.addr,e)}function Zw(t,e){let n=eo(e,this.size,2);t.uniform2fv(this.addr,n)}function Kw(t,e){let n=eo(e,this.size,3);t.uniform3fv(this.addr,n)}function $w(t,e){let n=eo(e,this.size,4);t.uniform4fv(this.addr,n)}function jw(t,e){let n=eo(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function Jw(t,e){let n=eo(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function Qw(t,e){let n=eo(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function eT(t,e){t.uniform1iv(this.addr,e)}function tT(t,e){t.uniform2iv(this.addr,e)}function nT(t,e){t.uniform3iv(this.addr,e)}function iT(t,e){t.uniform4iv(this.addr,e)}function rT(t,e){t.uniform1uiv(this.addr,e)}function sT(t,e){t.uniform2uiv(this.addr,e)}function aT(t,e){t.uniform3uiv(this.addr,e)}function oT(t,e){t.uniform4uiv(this.addr,e)}function lT(t,e,n){let i=this.cache,r=e.length,s=xh(n,r);rn(i,s)||(t.uniform1iv(this.addr,s),sn(i,s));for(let a=0;a!==r;++a)n.setTexture2D(e[a]||Rg,s[a])}function cT(t,e,n){let i=this.cache,r=e.length,s=xh(n,r);rn(i,s)||(t.uniform1iv(this.addr,s),sn(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||Pg,s[a])}function uT(t,e,n){let i=this.cache,r=e.length,s=xh(n,r);rn(i,s)||(t.uniform1iv(this.addr,s),sn(i,s));for(let a=0;a!==r;++a)n.setTextureCube(e[a]||kg,s[a])}function hT(t,e,n){let i=this.cache,r=e.length,s=xh(n,r);rn(i,s)||(t.uniform1iv(this.addr,s),sn(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||Ig,s[a])}function fT(t){switch(t){case 5126:return Yw;case 35664:return Zw;case 35665:return Kw;case 35666:return $w;case 35674:return jw;case 35675:return Jw;case 35676:return Qw;case 5124:case 35670:return eT;case 35667:case 35671:return tT;case 35668:case 35672:return nT;case 35669:case 35673:return iT;case 5125:return rT;case 36294:return sT;case 36295:return aT;case 36296:return oT;case 35678:case 36198:case 36298:case 36306:case 35682:return lT;case 35679:case 36299:case 36307:return cT;case 35680:case 36300:case 36308:case 36293:return uT;case 36289:case 36303:case 36311:case 36292:return hT}}var Vd=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=qw(n.type)}},Hd=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=fT(n.type)}},Gd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,n[o.id],i)}}},Bd=/(\w+)(\])?(\[|\.)?/g;function xg(t,e){t.seq.push(e),t.map[e.id]=e}function dT(t,e,n){let i=t.name,r=i.length;for(Bd.lastIndex=0;;){let s=Bd.exec(i),a=Bd.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){xg(n,c===void 0?new Vd(o,t,e):new Hd(o,t,e));break}else{let f=n.map[o];f===void 0&&(f=new Gd(o),xg(n,f)),n=f}}}var Qa=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(n,r),a=e.getUniformLocation(n,s.name);dT(s,a,this)}}setValue(e,n,i,r){let s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){let r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){let o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,n){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in n&&i.push(a)}return i}};function vg(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var pT=37297,mT=0;function gT(t,e){let n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var yg=new ot;function xT(t){_t._getMatrix(yg,_t.workingColorSpace,t);let e=`mat3( ${yg.elements.map(n=>n.toFixed(4))} )`;switch(_t.getTransfer(t)){case Jo:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function _g(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+s+`

`+gT(t.getShaderSource(e),o)}else return s}function vT(t,e){let n=xT(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function yT(t,e){let n;switch(e){case I0:n="Linear";break;case P0:n="Reinhard";break;case k0:n="Cineon";break;case L0:n="ACESFilmic";break;case z0:n="AgX";break;case U0:n="Neutral";break;case D0:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var ph=new X;function _T(){_t.getLuminanceCoefficients(ph);let t=ph.x.toFixed(4),e=ph.y.toFixed(4),n=ph.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function MT(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Al).join(`
`)}function ST(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function wT(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=t.getActiveAttrib(e,r),a=s.name,o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),n[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function Al(t){return t!==""}function Mg(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Sg(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var TT=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wd(t){return t.replace(TT,AT)}var ET=new Map;function AT(t,e){let n=ft[e];if(n===void 0){let i=ET.get(e);if(i!==void 0)n=ft[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Wd(n)}var CT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wg(t){return t.replace(CT,bT)}function bT(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Tg(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}function RT(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===md?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===c0?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===Zi&&(e="SHADOWMAP_TYPE_VSM"),e}function IT(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case Os:case Bs:e="ENVMAP_TYPE_CUBE";break;case _l:e="ENVMAP_TYPE_CUBE_UV";break}return e}function PT(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case Bs:e="ENVMAP_MODE_REFRACTION";break}return e}function kT(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case vd:e="ENVMAP_BLENDING_MULTIPLY";break;case b0:e="ENVMAP_BLENDING_MIX";break;case R0:e="ENVMAP_BLENDING_ADD";break}return e}function LT(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function DT(t,e,n,i){let r=t.getContext(),s=n.defines,a=n.vertexShader,o=n.fragmentShader,l=RT(n),c=IT(n),h=PT(n),f=kT(n),d=LT(n),u=MT(n),m=ST(s),x=r.createProgram(),g,p,v=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Al).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Al).join(`
`),p.length>0&&(p+=`
`)):(g=[Tg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Al).join(`
`),p=[Tg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Rr?"#define TONE_MAPPING":"",n.toneMapping!==Rr?ft.tonemapping_pars_fragment:"",n.toneMapping!==Rr?yT("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,vT("linearToOutputTexel",n.outputColorSpace),_T(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Al).join(`
`)),a=Wd(a),a=Mg(a,n),a=Sg(a,n),o=Wd(o),o=Mg(o,n),o=Sg(o,n),a=wg(a),o=wg(o),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",n.glslVersion===bd?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===bd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=v+g+a,y=v+p+o,M=vg(r,r.VERTEX_SHADER,_),E=vg(r,r.FRAGMENT_SHADER,y);r.attachShader(x,M),r.attachShader(x,E),n.index0AttributeName!==void 0?r.bindAttribLocation(x,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function A(k){if(t.debug.checkShaderErrors){let U=r.getProgramInfoLog(x)||"",N=r.getShaderInfoLog(M)||"",V=r.getShaderInfoLog(E)||"",O=U.trim(),D=N.trim(),I=V.trim(),F=!0,Z=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(F=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,x,M,E);else{let se=_g(r,M,"vertex"),ae=_g(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+O+`
`+se+`
`+ae)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(D===""||I==="")&&(Z=!1);Z&&(k.diagnostics={runnable:F,programLog:O,vertexShader:{log:D,prefix:g},fragmentShader:{log:I,prefix:p}})}r.deleteShader(M),r.deleteShader(E),C=new Qa(r,x),T=wT(r,x)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let w=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=r.getProgramParameter(x,pT)),w},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=mT++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=E,this}var zT=0,Xd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new qd(e),n.set(e,i)),i}},qd=class{constructor(e){this.id=zT++,this.code=e,this.usedTimes=0}};function UT(t,e,n,i,r,s,a){let o=new nl,l=new Xd,c=new Set,h=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures,u=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return c.add(T),T===0?"uv":`uv${T}`}function g(T,w,k,U,N){let V=U.fog,O=N.geometry,D=T.isMeshStandardMaterial?U.environment:null,I=(T.isMeshStandardMaterial?n:e).get(T.envMap||D),F=I&&I.mapping===_l?I.image.height:null,Z=m[T.type];T.precision!==null&&(u=r.getMaxPrecision(T.precision),u!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",u,"instead."));let se=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ae=se!==void 0?se.length:0,ge=0;O.morphAttributes.position!==void 0&&(ge=1),O.morphAttributes.normal!==void 0&&(ge=2),O.morphAttributes.color!==void 0&&(ge=3);let Ue,_e,j,$;if(Z){let Ct=$i[Z];Ue=Ct.vertexShader,_e=Ct.fragmentShader}else Ue=T.vertexShader,_e=T.fragmentShader,l.update(T),j=l.getVertexShaderID(T),$=l.getFragmentShaderID(T);let B=t.getRenderTarget(),re=t.state.buffers.depth.getReversed(),he=N.isInstancedMesh===!0,ue=N.isBatchedMesh===!0,Ae=!!T.map,We=!!T.matcap,L=!!I,Ve=!!T.aoMap,Oe=!!T.lightMap,Me=!!T.bumpMap,Q=!!T.normalMap,ut=!!T.displacementMap,ye=!!T.emissiveMap,Re=!!T.metalnessMap,rt=!!T.roughnessMap,Ie=T.anisotropy>0,P=T.clearcoat>0,b=T.dispersion>0,K=T.iridescence>0,ne=T.sheen>0,le=T.transmission>0,q=Ie&&!!T.anisotropyMap,De=P&&!!T.clearcoatMap,ve=P&&!!T.clearcoatNormalMap,ze=P&&!!T.clearcoatRoughnessMap,Be=K&&!!T.iridescenceMap,de=K&&!!T.iridescenceThicknessMap,Ee=ne&&!!T.sheenColorMap,Ye=ne&&!!T.sheenRoughnessMap,be=!!T.specularMap,we=!!T.specularColorMap,st=!!T.specularIntensityMap,G=le&&!!T.transmissionMap,xe=le&&!!T.thicknessMap,Se=!!T.gradientMap,Le=!!T.alphaMap,fe=T.alphaTest>0,oe=!!T.alphaHash,Fe=!!T.extensions,at=Rr;T.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(at=t.toneMapping);let Nt={shaderID:Z,shaderType:T.type,shaderName:T.name,vertexShader:Ue,fragmentShader:_e,defines:T.defines,customVertexShaderID:j,customFragmentShaderID:$,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:u,batching:ue,batchingColor:ue&&N._colorsTexture!==null,instancing:he,instancingColor:he&&N.instanceColor!==null,instancingMorph:he&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:B===null?t.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Ds,alphaToCoverage:!!T.alphaToCoverage,map:Ae,matcap:We,envMap:L,envMapMode:L&&I.mapping,envMapCubeUVHeight:F,aoMap:Ve,lightMap:Oe,bumpMap:Me,normalMap:Q,displacementMap:d&&ut,emissiveMap:ye,normalMapObjectSpace:Q&&T.normalMapType===V0,normalMapTangentSpace:Q&&T.normalMapType===B0,metalnessMap:Re,roughnessMap:rt,anisotropy:Ie,anisotropyMap:q,clearcoat:P,clearcoatMap:De,clearcoatNormalMap:ve,clearcoatRoughnessMap:ze,dispersion:b,iridescence:K,iridescenceMap:Be,iridescenceThicknessMap:de,sheen:ne,sheenColorMap:Ee,sheenRoughnessMap:Ye,specularMap:be,specularColorMap:we,specularIntensityMap:st,transmission:le,transmissionMap:G,thicknessMap:xe,gradientMap:Se,opaque:T.transparent===!1&&T.blending===Sr&&T.alphaToCoverage===!1,alphaMap:Le,alphaTest:fe,alphaHash:oe,combine:T.combine,mapUv:Ae&&x(T.map.channel),aoMapUv:Ve&&x(T.aoMap.channel),lightMapUv:Oe&&x(T.lightMap.channel),bumpMapUv:Me&&x(T.bumpMap.channel),normalMapUv:Q&&x(T.normalMap.channel),displacementMapUv:ut&&x(T.displacementMap.channel),emissiveMapUv:ye&&x(T.emissiveMap.channel),metalnessMapUv:Re&&x(T.metalnessMap.channel),roughnessMapUv:rt&&x(T.roughnessMap.channel),anisotropyMapUv:q&&x(T.anisotropyMap.channel),clearcoatMapUv:De&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:ve&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ze&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:de&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:Ye&&x(T.sheenRoughnessMap.channel),specularMapUv:be&&x(T.specularMap.channel),specularColorMapUv:we&&x(T.specularColorMap.channel),specularIntensityMapUv:st&&x(T.specularIntensityMap.channel),transmissionMapUv:G&&x(T.transmissionMap.channel),thicknessMapUv:xe&&x(T.thicknessMap.channel),alphaMapUv:Le&&x(T.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Q||Ie),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!O.attributes.uv&&(Ae||Le),fog:!!V,useFog:T.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:re,skinning:N.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:ge,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:t.shadowMap.enabled&&k.length>0,shadowMapType:t.shadowMap.type,toneMapping:at,decodeVideoTexture:Ae&&T.map.isVideoTexture===!0&&_t.getTransfer(T.map.colorSpace)===bt,decodeVideoTextureEmissive:ye&&T.emissiveMap.isVideoTexture===!0&&_t.getTransfer(T.emissiveMap.colorSpace)===bt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===qt,flipSided:T.side===vn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Fe&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&T.extensions.multiDraw===!0||ue)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Nt.vertexUv1s=c.has(1),Nt.vertexUv2s=c.has(2),Nt.vertexUv3s=c.has(3),c.clear(),Nt}function p(T){let w=[];if(T.shaderID?w.push(T.shaderID):(w.push(T.customVertexShaderID),w.push(T.customFragmentShaderID)),T.defines!==void 0)for(let k in T.defines)w.push(k),w.push(T.defines[k]);return T.isRawShaderMaterial===!1&&(v(w,T),_(w,T),w.push(t.outputColorSpace)),w.push(T.customProgramCacheKey),w.join()}function v(T,w){T.push(w.precision),T.push(w.outputColorSpace),T.push(w.envMapMode),T.push(w.envMapCubeUVHeight),T.push(w.mapUv),T.push(w.alphaMapUv),T.push(w.lightMapUv),T.push(w.aoMapUv),T.push(w.bumpMapUv),T.push(w.normalMapUv),T.push(w.displacementMapUv),T.push(w.emissiveMapUv),T.push(w.metalnessMapUv),T.push(w.roughnessMapUv),T.push(w.anisotropyMapUv),T.push(w.clearcoatMapUv),T.push(w.clearcoatNormalMapUv),T.push(w.clearcoatRoughnessMapUv),T.push(w.iridescenceMapUv),T.push(w.iridescenceThicknessMapUv),T.push(w.sheenColorMapUv),T.push(w.sheenRoughnessMapUv),T.push(w.specularMapUv),T.push(w.specularColorMapUv),T.push(w.specularIntensityMapUv),T.push(w.transmissionMapUv),T.push(w.thicknessMapUv),T.push(w.combine),T.push(w.fogExp2),T.push(w.sizeAttenuation),T.push(w.morphTargetsCount),T.push(w.morphAttributeCount),T.push(w.numDirLights),T.push(w.numPointLights),T.push(w.numSpotLights),T.push(w.numSpotLightMaps),T.push(w.numHemiLights),T.push(w.numRectAreaLights),T.push(w.numDirLightShadows),T.push(w.numPointLightShadows),T.push(w.numSpotLightShadows),T.push(w.numSpotLightShadowsWithMaps),T.push(w.numLightProbes),T.push(w.shadowMapType),T.push(w.toneMapping),T.push(w.numClippingPlanes),T.push(w.numClipIntersection),T.push(w.depthPacking)}function _(T,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),w.gradientMap&&o.enable(22),T.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),T.push(o.mask)}function y(T){let w=m[T.type],k;if(w){let U=$i[w];k=J0.clone(U.uniforms)}else k=T.uniforms;return k}function M(T,w){let k;for(let U=0,N=h.length;U<N;U++){let V=h[U];if(V.cacheKey===w){k=V,++k.usedTimes;break}}return k===void 0&&(k=new DT(t,w,T,s),h.push(k)),k}function E(T){if(--T.usedTimes===0){let w=h.indexOf(T);h[w]=h[h.length-1],h.pop(),T.destroy()}}function A(T){l.remove(T)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:M,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:C}}function NT(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function r(a,o,l){t.get(a)[o]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function FT(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function Eg(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Ag(){let t=[],e=0,n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function a(f,d,u,m,x,g){let p=t[e];return p===void 0?(p={id:f.id,object:f,geometry:d,material:u,groupOrder:m,renderOrder:f.renderOrder,z:x,group:g},t[e]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=u,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=x,p.group=g),e++,p}function o(f,d,u,m,x,g){let p=a(f,d,u,m,x,g);u.transmission>0?i.push(p):u.transparent===!0?r.push(p):n.push(p)}function l(f,d,u,m,x,g){let p=a(f,d,u,m,x,g);u.transmission>0?i.unshift(p):u.transparent===!0?r.unshift(p):n.unshift(p)}function c(f,d){n.length>1&&n.sort(f||FT),i.length>1&&i.sort(d||Eg),r.length>1&&r.sort(d||Eg)}function h(){for(let f=e,d=t.length;f<d;f++){let u=t[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:h,sort:c}}function OT(){let t=new WeakMap;function e(i,r){let s=t.get(i),a;return s===void 0?(a=new Ag,t.set(i,[a])):r>=s.length?(a=new Ag,s.push(a)):a=s[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function BT(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new X,color:new it};break;case"SpotLight":n={position:new X,direction:new X,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new X,color:new it,distance:0,decay:0};break;case"HemisphereLight":n={direction:new X,skyColor:new it,groundColor:new it};break;case"RectAreaLight":n={color:new it,position:new X,halfWidth:new X,halfHeight:new X};break}return t[e.id]=n,n}}}function VT(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var HT=0;function GT(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function WT(t){let e=new BT,n=VT(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new X);let r=new X,s=new Dt,a=new Dt;function o(c){let h=0,f=0,d=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let u=0,m=0,x=0,g=0,p=0,v=0,_=0,y=0,M=0,E=0,A=0;c.sort(GT);for(let T=0,w=c.length;T<w;T++){let k=c[T],U=k.color,N=k.intensity,V=k.distance,O=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)h+=U.r*N,f+=U.g*N,d+=U.b*N;else if(k.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(k.sh.coefficients[D],N);A++}else if(k.isDirectionalLight){let D=e.get(k);if(D.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let I=k.shadow,F=n.get(k);F.shadowIntensity=I.intensity,F.shadowBias=I.bias,F.shadowNormalBias=I.normalBias,F.shadowRadius=I.radius,F.shadowMapSize=I.mapSize,i.directionalShadow[u]=F,i.directionalShadowMap[u]=O,i.directionalShadowMatrix[u]=k.shadow.matrix,v++}i.directional[u]=D,u++}else if(k.isSpotLight){let D=e.get(k);D.position.setFromMatrixPosition(k.matrixWorld),D.color.copy(U).multiplyScalar(N),D.distance=V,D.coneCos=Math.cos(k.angle),D.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),D.decay=k.decay,i.spot[x]=D;let I=k.shadow;if(k.map&&(i.spotLightMap[M]=k.map,M++,I.updateMatrices(k),k.castShadow&&E++),i.spotLightMatrix[x]=I.matrix,k.castShadow){let F=n.get(k);F.shadowIntensity=I.intensity,F.shadowBias=I.bias,F.shadowNormalBias=I.normalBias,F.shadowRadius=I.radius,F.shadowMapSize=I.mapSize,i.spotShadow[x]=F,i.spotShadowMap[x]=O,y++}x++}else if(k.isRectAreaLight){let D=e.get(k);D.color.copy(U).multiplyScalar(N),D.halfWidth.set(k.width*.5,0,0),D.halfHeight.set(0,k.height*.5,0),i.rectArea[g]=D,g++}else if(k.isPointLight){let D=e.get(k);if(D.color.copy(k.color).multiplyScalar(k.intensity),D.distance=k.distance,D.decay=k.decay,k.castShadow){let I=k.shadow,F=n.get(k);F.shadowIntensity=I.intensity,F.shadowBias=I.bias,F.shadowNormalBias=I.normalBias,F.shadowRadius=I.radius,F.shadowMapSize=I.mapSize,F.shadowCameraNear=I.camera.near,F.shadowCameraFar=I.camera.far,i.pointShadow[m]=F,i.pointShadowMap[m]=O,i.pointShadowMatrix[m]=k.shadow.matrix,_++}i.point[m]=D,m++}else if(k.isHemisphereLight){let D=e.get(k);D.skyColor.copy(k.color).multiplyScalar(N),D.groundColor.copy(k.groundColor).multiplyScalar(N),i.hemi[p]=D,p++}}g>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;let C=i.hash;(C.directionalLength!==u||C.pointLength!==m||C.spotLength!==x||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==v||C.numPointShadows!==_||C.numSpotShadows!==y||C.numSpotMaps!==M||C.numLightProbes!==A)&&(i.directional.length=u,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+M-E,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=A,C.directionalLength=u,C.pointLength=m,C.spotLength=x,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=v,C.numPointShadows=_,C.numSpotShadows=y,C.numSpotMaps=M,C.numLightProbes=A,i.version=HT++)}function l(c,h){let f=0,d=0,u=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let _=c[p];if(_.isDirectionalLight){let y=i.directional[f];y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),f++}else if(_.isSpotLight){let y=i.spot[u];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),u++}else if(_.isRectAreaLight){let y=i.rectArea[m];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),a.identity(),s.copy(_.matrixWorld),s.premultiply(g),a.extractRotation(s),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),m++}else if(_.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:i}}function Cg(t){let e=new WT(t),n=[],i=[];function r(h){c.camera=h,n.length=0,i.length=0}function s(h){n.push(h)}function a(h){i.push(h)}function o(){e.setup(n)}function l(h){e.setupView(n,h)}let c={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function XT(t){let e=new WeakMap;function n(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Cg(t),e.set(r,[o])):s>=a.length?(o=new Cg(t),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:n,dispose:i}}var qT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,YT=`uniform sampler2D shadow_pass;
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
}`;function ZT(t,e,n){let i=new cl,r=new $e,s=new $e,a=new Zt,o=new lu({depthPacking:O0}),l=new cu,c={},h=n.maxTextureSize,f={[Pi]:vn,[vn]:Pi,[qt]:qt},d=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:qT,fragmentShader:YT}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let m=new Ht;m.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new en(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=md;let p=this.type;this.render=function(E,A,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let T=t.getRenderTarget(),w=t.getActiveCubeFace(),k=t.getActiveMipmapLevel(),U=t.state;U.setBlending(br),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let N=p!==Zi&&this.type===Zi,V=p===Zi&&this.type!==Zi;for(let O=0,D=E.length;O<D;O++){let I=E[O],F=I.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",I,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;r.copy(F.mapSize);let Z=F.getFrameExtents();if(r.multiply(Z),s.copy(F.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/Z.x),r.x=s.x*Z.x,F.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/Z.y),r.y=s.y*Z.y,F.mapSize.y=s.y)),F.map===null||N===!0||V===!0){let ae=this.type!==Zi?{minFilter:Wn,magFilter:Wn}:{};F.map!==null&&F.map.dispose(),F.map=new di(r.x,r.y,ae),F.map.texture.name=I.name+".shadowMap",F.camera.updateProjectionMatrix()}t.setRenderTarget(F.map),t.clear();let se=F.getViewportCount();for(let ae=0;ae<se;ae++){let ge=F.getViewport(ae);a.set(s.x*ge.x,s.y*ge.y,s.x*ge.z,s.y*ge.w),U.viewport(a),F.updateMatrices(I,ae),i=F.getFrustum(),y(A,C,F.camera,I,this.type)}F.isPointLightShadow!==!0&&this.type===Zi&&v(F,C),F.needsUpdate=!1}p=this.type,g.needsUpdate=!1,t.setRenderTarget(T,w,k)};function v(E,A){let C=e.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new di(r.x,r.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,t.setRenderTarget(E.mapPass),t.clear(),t.renderBufferDirect(A,null,C,d,x,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,t.setRenderTarget(E.map),t.clear(),t.renderBufferDirect(A,null,C,u,x,null)}function _(E,A,C,T){let w=null,k=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(k!==void 0)w=k;else if(w=C.isPointLight===!0?l:o,t.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let U=w.uuid,N=A.uuid,V=c[U];V===void 0&&(V={},c[U]=V);let O=V[N];O===void 0&&(O=w.clone(),V[N]=O,A.addEventListener("dispose",M)),w=O}if(w.visible=A.visible,w.wireframe=A.wireframe,T===Zi?w.side=A.shadowSide!==null?A.shadowSide:A.side:w.side=A.shadowSide!==null?A.shadowSide:f[A.side],w.alphaMap=A.alphaMap,w.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,w.map=A.map,w.clipShadows=A.clipShadows,w.clippingPlanes=A.clippingPlanes,w.clipIntersection=A.clipIntersection,w.displacementMap=A.displacementMap,w.displacementScale=A.displacementScale,w.displacementBias=A.displacementBias,w.wireframeLinewidth=A.wireframeLinewidth,w.linewidth=A.linewidth,C.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let U=t.properties.get(w);U.light=C}return w}function y(E,A,C,T,w){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&w===Zi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);let N=e.update(E),V=E.material;if(Array.isArray(V)){let O=N.groups;for(let D=0,I=O.length;D<I;D++){let F=O[D],Z=V[F.materialIndex];if(Z&&Z.visible){let se=_(E,Z,T,w);E.onBeforeShadow(t,E,A,C,N,se,F),t.renderBufferDirect(C,null,N,se,E,F),E.onAfterShadow(t,E,A,C,N,se,F)}}}else if(V.visible){let O=_(E,V,T,w);E.onBeforeShadow(t,E,A,C,N,O,null),t.renderBufferDirect(C,null,N,O,E,null),E.onAfterShadow(t,E,A,C,N,O,null)}}let U=E.children;for(let N=0,V=U.length;N<V;N++)y(U[N],A,C,T,w)}function M(E){E.target.removeEventListener("dispose",M);for(let C in c){let T=c[C],w=E.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}var KT={[_u]:Mu,[Su]:Eu,[wu]:Au,[Ls]:Tu,[Mu]:_u,[Eu]:Su,[Au]:wu,[Tu]:Ls};function $T(t,e){function n(){let G=!1,xe=new Zt,Se=null,Le=new Zt(0,0,0,0);return{setMask:function(fe){Se!==fe&&!G&&(t.colorMask(fe,fe,fe,fe),Se=fe)},setLocked:function(fe){G=fe},setClear:function(fe,oe,Fe,at,Nt){Nt===!0&&(fe*=at,oe*=at,Fe*=at),xe.set(fe,oe,Fe,at),Le.equals(xe)===!1&&(t.clearColor(fe,oe,Fe,at),Le.copy(xe))},reset:function(){G=!1,Se=null,Le.set(-1,0,0,0)}}}function i(){let G=!1,xe=!1,Se=null,Le=null,fe=null;return{setReversed:function(oe){if(xe!==oe){let Fe=e.get("EXT_clip_control");oe?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),xe=oe;let at=fe;fe=null,this.setClear(at)}},getReversed:function(){return xe},setTest:function(oe){oe?B(t.DEPTH_TEST):re(t.DEPTH_TEST)},setMask:function(oe){Se!==oe&&!G&&(t.depthMask(oe),Se=oe)},setFunc:function(oe){if(xe&&(oe=KT[oe]),Le!==oe){switch(oe){case _u:t.depthFunc(t.NEVER);break;case Mu:t.depthFunc(t.ALWAYS);break;case Su:t.depthFunc(t.LESS);break;case Ls:t.depthFunc(t.LEQUAL);break;case wu:t.depthFunc(t.EQUAL);break;case Tu:t.depthFunc(t.GEQUAL);break;case Eu:t.depthFunc(t.GREATER);break;case Au:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Le=oe}},setLocked:function(oe){G=oe},setClear:function(oe){fe!==oe&&(xe&&(oe=1-oe),t.clearDepth(oe),fe=oe)},reset:function(){G=!1,Se=null,Le=null,fe=null,xe=!1}}}function r(){let G=!1,xe=null,Se=null,Le=null,fe=null,oe=null,Fe=null,at=null,Nt=null;return{setTest:function(Ct){G||(Ct?B(t.STENCIL_TEST):re(t.STENCIL_TEST))},setMask:function(Ct){xe!==Ct&&!G&&(t.stencilMask(Ct),xe=Ct)},setFunc:function(Ct,pr,Wi){(Se!==Ct||Le!==pr||fe!==Wi)&&(t.stencilFunc(Ct,pr,Wi),Se=Ct,Le=pr,fe=Wi)},setOp:function(Ct,pr,Wi){(oe!==Ct||Fe!==pr||at!==Wi)&&(t.stencilOp(Ct,pr,Wi),oe=Ct,Fe=pr,at=Wi)},setLocked:function(Ct){G=Ct},setClear:function(Ct){Nt!==Ct&&(t.clearStencil(Ct),Nt=Ct)},reset:function(){G=!1,xe=null,Se=null,Le=null,fe=null,oe=null,Fe=null,at=null,Nt=null}}}let s=new n,a=new i,o=new r,l=new WeakMap,c=new WeakMap,h={},f={},d=new WeakMap,u=[],m=null,x=!1,g=null,p=null,v=null,_=null,y=null,M=null,E=null,A=new it(0,0,0),C=0,T=!1,w=null,k=null,U=null,N=null,V=null,O=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,I=0,F=t.getParameter(t.VERSION);F.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(F)[1]),D=I>=1):F.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),D=I>=2);let Z=null,se={},ae=t.getParameter(t.SCISSOR_BOX),ge=t.getParameter(t.VIEWPORT),Ue=new Zt().fromArray(ae),_e=new Zt().fromArray(ge);function j(G,xe,Se,Le){let fe=new Uint8Array(4),oe=t.createTexture();t.bindTexture(G,oe),t.texParameteri(G,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(G,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Fe=0;Fe<Se;Fe++)G===t.TEXTURE_3D||G===t.TEXTURE_2D_ARRAY?t.texImage3D(xe,0,t.RGBA,1,1,Le,0,t.RGBA,t.UNSIGNED_BYTE,fe):t.texImage2D(xe+Fe,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,fe);return oe}let $={};$[t.TEXTURE_2D]=j(t.TEXTURE_2D,t.TEXTURE_2D,1),$[t.TEXTURE_CUBE_MAP]=j(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[t.TEXTURE_2D_ARRAY]=j(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),$[t.TEXTURE_3D]=j(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),B(t.DEPTH_TEST),a.setFunc(Ls),Me(!1),Q(pd),B(t.CULL_FACE),Ve(br);function B(G){h[G]!==!0&&(t.enable(G),h[G]=!0)}function re(G){h[G]!==!1&&(t.disable(G),h[G]=!1)}function he(G,xe){return f[G]!==xe?(t.bindFramebuffer(G,xe),f[G]=xe,G===t.DRAW_FRAMEBUFFER&&(f[t.FRAMEBUFFER]=xe),G===t.FRAMEBUFFER&&(f[t.DRAW_FRAMEBUFFER]=xe),!0):!1}function ue(G,xe){let Se=u,Le=!1;if(G){Se=d.get(xe),Se===void 0&&(Se=[],d.set(xe,Se));let fe=G.textures;if(Se.length!==fe.length||Se[0]!==t.COLOR_ATTACHMENT0){for(let oe=0,Fe=fe.length;oe<Fe;oe++)Se[oe]=t.COLOR_ATTACHMENT0+oe;Se.length=fe.length,Le=!0}}else Se[0]!==t.BACK&&(Se[0]=t.BACK,Le=!0);Le&&t.drawBuffers(Se)}function Ae(G){return m!==G?(t.useProgram(G),m=G,!0):!1}let We={[ns]:t.FUNC_ADD,[h0]:t.FUNC_SUBTRACT,[f0]:t.FUNC_REVERSE_SUBTRACT};We[d0]=t.MIN,We[p0]=t.MAX;let L={[m0]:t.ZERO,[g0]:t.ONE,[x0]:t.SRC_COLOR,[Yc]:t.SRC_ALPHA,[w0]:t.SRC_ALPHA_SATURATE,[M0]:t.DST_COLOR,[y0]:t.DST_ALPHA,[v0]:t.ONE_MINUS_SRC_COLOR,[Zc]:t.ONE_MINUS_SRC_ALPHA,[S0]:t.ONE_MINUS_DST_COLOR,[_0]:t.ONE_MINUS_DST_ALPHA,[T0]:t.CONSTANT_COLOR,[E0]:t.ONE_MINUS_CONSTANT_COLOR,[A0]:t.CONSTANT_ALPHA,[C0]:t.ONE_MINUS_CONSTANT_ALPHA};function Ve(G,xe,Se,Le,fe,oe,Fe,at,Nt,Ct){if(G===br){x===!0&&(re(t.BLEND),x=!1);return}if(x===!1&&(B(t.BLEND),x=!0),G!==u0){if(G!==g||Ct!==T){if((p!==ns||y!==ns)&&(t.blendEquation(t.FUNC_ADD),p=ns,y=ns),Ct)switch(G){case Sr:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ii:t.blendFunc(t.ONE,t.ONE);break;case gd:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case xd:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Sr:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ii:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case gd:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}v=null,_=null,M=null,E=null,A.set(0,0,0),C=0,g=G,T=Ct}return}fe=fe||xe,oe=oe||Se,Fe=Fe||Le,(xe!==p||fe!==y)&&(t.blendEquationSeparate(We[xe],We[fe]),p=xe,y=fe),(Se!==v||Le!==_||oe!==M||Fe!==E)&&(t.blendFuncSeparate(L[Se],L[Le],L[oe],L[Fe]),v=Se,_=Le,M=oe,E=Fe),(at.equals(A)===!1||Nt!==C)&&(t.blendColor(at.r,at.g,at.b,Nt),A.copy(at),C=Nt),g=G,T=!1}function Oe(G,xe){G.side===qt?re(t.CULL_FACE):B(t.CULL_FACE);let Se=G.side===vn;xe&&(Se=!Se),Me(Se),G.blending===Sr&&G.transparent===!1?Ve(br):Ve(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),s.setMask(G.colorWrite);let Le=G.stencilWrite;o.setTest(Le),Le&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),ye(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?B(t.SAMPLE_ALPHA_TO_COVERAGE):re(t.SAMPLE_ALPHA_TO_COVERAGE)}function Me(G){w!==G&&(G?t.frontFace(t.CW):t.frontFace(t.CCW),w=G)}function Q(G){G!==o0?(B(t.CULL_FACE),G!==k&&(G===pd?t.cullFace(t.BACK):G===l0?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):re(t.CULL_FACE),k=G}function ut(G){G!==U&&(D&&t.lineWidth(G),U=G)}function ye(G,xe,Se){G?(B(t.POLYGON_OFFSET_FILL),(N!==xe||V!==Se)&&(t.polygonOffset(xe,Se),N=xe,V=Se)):re(t.POLYGON_OFFSET_FILL)}function Re(G){G?B(t.SCISSOR_TEST):re(t.SCISSOR_TEST)}function rt(G){G===void 0&&(G=t.TEXTURE0+O-1),Z!==G&&(t.activeTexture(G),Z=G)}function Ie(G,xe,Se){Se===void 0&&(Z===null?Se=t.TEXTURE0+O-1:Se=Z);let Le=se[Se];Le===void 0&&(Le={type:void 0,texture:void 0},se[Se]=Le),(Le.type!==G||Le.texture!==xe)&&(Z!==Se&&(t.activeTexture(Se),Z=Se),t.bindTexture(G,xe||$[G]),Le.type=G,Le.texture=xe)}function P(){let G=se[Z];G!==void 0&&G.type!==void 0&&(t.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function b(){try{t.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function K(){try{t.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ne(){try{t.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function le(){try{t.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function q(){try{t.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function De(){try{t.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ve(){try{t.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ze(){try{t.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Be(){try{t.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function de(){try{t.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ee(G){Ue.equals(G)===!1&&(t.scissor(G.x,G.y,G.z,G.w),Ue.copy(G))}function Ye(G){_e.equals(G)===!1&&(t.viewport(G.x,G.y,G.z,G.w),_e.copy(G))}function be(G,xe){let Se=c.get(xe);Se===void 0&&(Se=new WeakMap,c.set(xe,Se));let Le=Se.get(G);Le===void 0&&(Le=t.getUniformBlockIndex(xe,G.name),Se.set(G,Le))}function we(G,xe){let Le=c.get(xe).get(G);l.get(xe)!==Le&&(t.uniformBlockBinding(xe,Le,G.__bindingPointIndex),l.set(xe,Le))}function st(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),h={},Z=null,se={},f={},d=new WeakMap,u=[],m=null,x=!1,g=null,p=null,v=null,_=null,y=null,M=null,E=null,A=new it(0,0,0),C=0,T=!1,w=null,k=null,U=null,N=null,V=null,Ue.set(0,0,t.canvas.width,t.canvas.height),_e.set(0,0,t.canvas.width,t.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:B,disable:re,bindFramebuffer:he,drawBuffers:ue,useProgram:Ae,setBlending:Ve,setMaterial:Oe,setFlipSided:Me,setCullFace:Q,setLineWidth:ut,setPolygonOffset:ye,setScissorTest:Re,activeTexture:rt,bindTexture:Ie,unbindTexture:P,compressedTexImage2D:b,compressedTexImage3D:K,texImage2D:Be,texImage3D:de,updateUBOMapping:be,uniformBlockBinding:we,texStorage2D:ve,texStorage3D:ze,texSubImage2D:ne,texSubImage3D:le,compressedTexSubImage2D:q,compressedTexSubImage3D:De,scissor:Ee,viewport:Ye,reset:st}}function jT(t,e,n,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $e,h=new WeakMap,f,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,b){return u?new OffscreenCanvas(P,b):el("canvas")}function x(P,b,K){let ne=1,le=Ie(P);if((le.width>K||le.height>K)&&(ne=K/Math.max(le.width,le.height)),ne<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let q=Math.floor(ne*le.width),De=Math.floor(ne*le.height);f===void 0&&(f=m(q,De));let ve=b?m(q,De):f;return ve.width=q,ve.height=De,ve.getContext("2d").drawImage(P,0,0,q,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+q+"x"+De+")."),ve}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){t.generateMipmap(P)}function v(P){return P.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?t.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function _(P,b,K,ne,le=!1){if(P!==null){if(t[P]!==void 0)return t[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let q=b;if(b===t.RED&&(K===t.FLOAT&&(q=t.R32F),K===t.HALF_FLOAT&&(q=t.R16F),K===t.UNSIGNED_BYTE&&(q=t.R8)),b===t.RED_INTEGER&&(K===t.UNSIGNED_BYTE&&(q=t.R8UI),K===t.UNSIGNED_SHORT&&(q=t.R16UI),K===t.UNSIGNED_INT&&(q=t.R32UI),K===t.BYTE&&(q=t.R8I),K===t.SHORT&&(q=t.R16I),K===t.INT&&(q=t.R32I)),b===t.RG&&(K===t.FLOAT&&(q=t.RG32F),K===t.HALF_FLOAT&&(q=t.RG16F),K===t.UNSIGNED_BYTE&&(q=t.RG8)),b===t.RG_INTEGER&&(K===t.UNSIGNED_BYTE&&(q=t.RG8UI),K===t.UNSIGNED_SHORT&&(q=t.RG16UI),K===t.UNSIGNED_INT&&(q=t.RG32UI),K===t.BYTE&&(q=t.RG8I),K===t.SHORT&&(q=t.RG16I),K===t.INT&&(q=t.RG32I)),b===t.RGB_INTEGER&&(K===t.UNSIGNED_BYTE&&(q=t.RGB8UI),K===t.UNSIGNED_SHORT&&(q=t.RGB16UI),K===t.UNSIGNED_INT&&(q=t.RGB32UI),K===t.BYTE&&(q=t.RGB8I),K===t.SHORT&&(q=t.RGB16I),K===t.INT&&(q=t.RGB32I)),b===t.RGBA_INTEGER&&(K===t.UNSIGNED_BYTE&&(q=t.RGBA8UI),K===t.UNSIGNED_SHORT&&(q=t.RGBA16UI),K===t.UNSIGNED_INT&&(q=t.RGBA32UI),K===t.BYTE&&(q=t.RGBA8I),K===t.SHORT&&(q=t.RGBA16I),K===t.INT&&(q=t.RGBA32I)),b===t.RGB&&(K===t.UNSIGNED_INT_5_9_9_9_REV&&(q=t.RGB9_E5),K===t.UNSIGNED_INT_10F_11F_11F_REV&&(q=t.R11F_G11F_B10F)),b===t.RGBA){let De=le?Jo:_t.getTransfer(ne);K===t.FLOAT&&(q=t.RGBA32F),K===t.HALF_FLOAT&&(q=t.RGBA16F),K===t.UNSIGNED_BYTE&&(q=De===bt?t.SRGB8_ALPHA8:t.RGBA8),K===t.UNSIGNED_SHORT_4_4_4_4&&(q=t.RGBA4),K===t.UNSIGNED_SHORT_5_5_5_1&&(q=t.RGB5_A1)}return(q===t.R16F||q===t.R32F||q===t.RG16F||q===t.RG32F||q===t.RGBA16F||q===t.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function y(P,b){let K;return P?b===null||b===ls||b===Ka?K=t.DEPTH24_STENCIL8:b===Li?K=t.DEPTH32F_STENCIL8:b===Ya&&(K=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ls||b===Ka?K=t.DEPTH_COMPONENT24:b===Li?K=t.DEPTH_COMPONENT32F:b===Ya&&(K=t.DEPTH_COMPONENT16),K}function M(P,b){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==Wn&&P.minFilter!==ki?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function E(P){let b=P.target;b.removeEventListener("dispose",E),C(b),b.isVideoTexture&&h.delete(b)}function A(P){let b=P.target;b.removeEventListener("dispose",A),w(b)}function C(P){let b=i.get(P);if(b.__webglInit===void 0)return;let K=P.source,ne=d.get(K);if(ne){let le=ne[b.__cacheKey];le.usedTimes--,le.usedTimes===0&&T(P),Object.keys(ne).length===0&&d.delete(K)}i.remove(P)}function T(P){let b=i.get(P);t.deleteTexture(b.__webglTexture);let K=P.source,ne=d.get(K);delete ne[b.__cacheKey],a.memory.textures--}function w(P){let b=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(b.__webglFramebuffer[ne]))for(let le=0;le<b.__webglFramebuffer[ne].length;le++)t.deleteFramebuffer(b.__webglFramebuffer[ne][le]);else t.deleteFramebuffer(b.__webglFramebuffer[ne]);b.__webglDepthbuffer&&t.deleteRenderbuffer(b.__webglDepthbuffer[ne])}else{if(Array.isArray(b.__webglFramebuffer))for(let ne=0;ne<b.__webglFramebuffer.length;ne++)t.deleteFramebuffer(b.__webglFramebuffer[ne]);else t.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&t.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&t.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ne=0;ne<b.__webglColorRenderbuffer.length;ne++)b.__webglColorRenderbuffer[ne]&&t.deleteRenderbuffer(b.__webglColorRenderbuffer[ne]);b.__webglDepthRenderbuffer&&t.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let K=P.textures;for(let ne=0,le=K.length;ne<le;ne++){let q=i.get(K[ne]);q.__webglTexture&&(t.deleteTexture(q.__webglTexture),a.memory.textures--),i.remove(K[ne])}i.remove(P)}let k=0;function U(){k=0}function N(){let P=k;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),k+=1,P}function V(P){let b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function O(P,b){let K=i.get(P);if(P.isVideoTexture&&Re(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&K.__version!==P.version){let ne=P.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(K,P,b);return}}else P.isExternalTexture&&(K.__webglTexture=P.sourceTexture?P.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,K.__webglTexture,t.TEXTURE0+b)}function D(P,b){let K=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){$(K,P,b);return}n.bindTexture(t.TEXTURE_2D_ARRAY,K.__webglTexture,t.TEXTURE0+b)}function I(P,b){let K=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){$(K,P,b);return}n.bindTexture(t.TEXTURE_3D,K.__webglTexture,t.TEXTURE0+b)}function F(P,b){let K=i.get(P);if(P.version>0&&K.__version!==P.version){B(K,P,b);return}n.bindTexture(t.TEXTURE_CUBE_MAP,K.__webglTexture,t.TEXTURE0+b)}let Z={[Kc]:t.REPEAT,[es]:t.CLAMP_TO_EDGE,[$c]:t.MIRRORED_REPEAT},se={[Wn]:t.NEAREST,[N0]:t.NEAREST_MIPMAP_NEAREST,[Ml]:t.NEAREST_MIPMAP_LINEAR,[ki]:t.LINEAR,[Ru]:t.LINEAR_MIPMAP_NEAREST,[os]:t.LINEAR_MIPMAP_LINEAR},ae={[H0]:t.NEVER,[Z0]:t.ALWAYS,[G0]:t.LESS,[Cd]:t.LEQUAL,[W0]:t.EQUAL,[Y0]:t.GEQUAL,[X0]:t.GREATER,[q0]:t.NOTEQUAL};function ge(P,b){if(b.type===Li&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===ki||b.magFilter===Ru||b.magFilter===Ml||b.magFilter===os||b.minFilter===ki||b.minFilter===Ru||b.minFilter===Ml||b.minFilter===os)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(P,t.TEXTURE_WRAP_S,Z[b.wrapS]),t.texParameteri(P,t.TEXTURE_WRAP_T,Z[b.wrapT]),(P===t.TEXTURE_3D||P===t.TEXTURE_2D_ARRAY)&&t.texParameteri(P,t.TEXTURE_WRAP_R,Z[b.wrapR]),t.texParameteri(P,t.TEXTURE_MAG_FILTER,se[b.magFilter]),t.texParameteri(P,t.TEXTURE_MIN_FILTER,se[b.minFilter]),b.compareFunction&&(t.texParameteri(P,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(P,t.TEXTURE_COMPARE_FUNC,ae[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Wn||b.minFilter!==Ml&&b.minFilter!==os||b.type===Li&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");t.texParameterf(P,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Ue(P,b){let K=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",E));let ne=b.source,le=d.get(ne);le===void 0&&(le={},d.set(ne,le));let q=V(b);if(q!==P.__cacheKey){le[q]===void 0&&(le[q]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,K=!0),le[q].usedTimes++;let De=le[P.__cacheKey];De!==void 0&&(le[P.__cacheKey].usedTimes--,De.usedTimes===0&&T(b)),P.__cacheKey=q,P.__webglTexture=le[q].texture}return K}function _e(P,b,K){return Math.floor(Math.floor(P/K)/b)}function j(P,b,K,ne){let q=P.updateRanges;if(q.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,b.width,b.height,K,ne,b.data);else{q.sort((de,Ee)=>de.start-Ee.start);let De=0;for(let de=1;de<q.length;de++){let Ee=q[De],Ye=q[de],be=Ee.start+Ee.count,we=_e(Ye.start,b.width,4),st=_e(Ee.start,b.width,4);Ye.start<=be+1&&we===st&&_e(Ye.start+Ye.count-1,b.width,4)===we?Ee.count=Math.max(Ee.count,Ye.start+Ye.count-Ee.start):(++De,q[De]=Ye)}q.length=De+1;let ve=t.getParameter(t.UNPACK_ROW_LENGTH),ze=t.getParameter(t.UNPACK_SKIP_PIXELS),Be=t.getParameter(t.UNPACK_SKIP_ROWS);t.pixelStorei(t.UNPACK_ROW_LENGTH,b.width);for(let de=0,Ee=q.length;de<Ee;de++){let Ye=q[de],be=Math.floor(Ye.start/4),we=Math.ceil(Ye.count/4),st=be%b.width,G=Math.floor(be/b.width),xe=we,Se=1;t.pixelStorei(t.UNPACK_SKIP_PIXELS,st),t.pixelStorei(t.UNPACK_SKIP_ROWS,G),n.texSubImage2D(t.TEXTURE_2D,0,st,G,xe,Se,K,ne,b.data)}P.clearUpdateRanges(),t.pixelStorei(t.UNPACK_ROW_LENGTH,ve),t.pixelStorei(t.UNPACK_SKIP_PIXELS,ze),t.pixelStorei(t.UNPACK_SKIP_ROWS,Be)}}function $(P,b,K){let ne=t.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ne=t.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ne=t.TEXTURE_3D);let le=Ue(P,b),q=b.source;n.bindTexture(ne,P.__webglTexture,t.TEXTURE0+K);let De=i.get(q);if(q.version!==De.__version||le===!0){n.activeTexture(t.TEXTURE0+K);let ve=_t.getPrimaries(_t.workingColorSpace),ze=b.colorSpace===Ir?null:_t.getPrimaries(b.colorSpace),Be=b.colorSpace===Ir||ve===ze?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let de=x(b.image,!1,r.maxTextureSize);de=rt(b,de);let Ee=s.convert(b.format,b.colorSpace),Ye=s.convert(b.type),be=_(b.internalFormat,Ee,Ye,b.colorSpace,b.isVideoTexture);ge(ne,b);let we,st=b.mipmaps,G=b.isVideoTexture!==!0,xe=De.__version===void 0||le===!0,Se=q.dataReady,Le=M(b,de);if(b.isDepthTexture)be=y(b.format===$a,b.type),xe&&(G?n.texStorage2D(t.TEXTURE_2D,1,be,de.width,de.height):n.texImage2D(t.TEXTURE_2D,0,be,de.width,de.height,0,Ee,Ye,null));else if(b.isDataTexture)if(st.length>0){G&&xe&&n.texStorage2D(t.TEXTURE_2D,Le,be,st[0].width,st[0].height);for(let fe=0,oe=st.length;fe<oe;fe++)we=st[fe],G?Se&&n.texSubImage2D(t.TEXTURE_2D,fe,0,0,we.width,we.height,Ee,Ye,we.data):n.texImage2D(t.TEXTURE_2D,fe,be,we.width,we.height,0,Ee,Ye,we.data);b.generateMipmaps=!1}else G?(xe&&n.texStorage2D(t.TEXTURE_2D,Le,be,de.width,de.height),Se&&j(b,de,Ee,Ye)):n.texImage2D(t.TEXTURE_2D,0,be,de.width,de.height,0,Ee,Ye,de.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){G&&xe&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Le,be,st[0].width,st[0].height,de.depth);for(let fe=0,oe=st.length;fe<oe;fe++)if(we=st[fe],b.format!==gi)if(Ee!==null)if(G){if(Se)if(b.layerUpdates.size>0){let Fe=Dd(we.width,we.height,b.format,b.type);for(let at of b.layerUpdates){let Nt=we.data.subarray(at*Fe/we.data.BYTES_PER_ELEMENT,(at+1)*Fe/we.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,fe,0,0,at,we.width,we.height,1,Ee,Nt)}b.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,fe,0,0,0,we.width,we.height,de.depth,Ee,we.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,fe,be,we.width,we.height,de.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?Se&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,fe,0,0,0,we.width,we.height,de.depth,Ee,Ye,we.data):n.texImage3D(t.TEXTURE_2D_ARRAY,fe,be,we.width,we.height,de.depth,0,Ee,Ye,we.data)}else{G&&xe&&n.texStorage2D(t.TEXTURE_2D,Le,be,st[0].width,st[0].height);for(let fe=0,oe=st.length;fe<oe;fe++)we=st[fe],b.format!==gi?Ee!==null?G?Se&&n.compressedTexSubImage2D(t.TEXTURE_2D,fe,0,0,we.width,we.height,Ee,we.data):n.compressedTexImage2D(t.TEXTURE_2D,fe,be,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?Se&&n.texSubImage2D(t.TEXTURE_2D,fe,0,0,we.width,we.height,Ee,Ye,we.data):n.texImage2D(t.TEXTURE_2D,fe,be,we.width,we.height,0,Ee,Ye,we.data)}else if(b.isDataArrayTexture)if(G){if(xe&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Le,be,de.width,de.height,de.depth),Se)if(b.layerUpdates.size>0){let fe=Dd(de.width,de.height,b.format,b.type);for(let oe of b.layerUpdates){let Fe=de.data.subarray(oe*fe/de.data.BYTES_PER_ELEMENT,(oe+1)*fe/de.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,oe,de.width,de.height,1,Ee,Ye,Fe)}b.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Ee,Ye,de.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,be,de.width,de.height,de.depth,0,Ee,Ye,de.data);else if(b.isData3DTexture)G?(xe&&n.texStorage3D(t.TEXTURE_3D,Le,be,de.width,de.height,de.depth),Se&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Ee,Ye,de.data)):n.texImage3D(t.TEXTURE_3D,0,be,de.width,de.height,de.depth,0,Ee,Ye,de.data);else if(b.isFramebufferTexture){if(xe)if(G)n.texStorage2D(t.TEXTURE_2D,Le,be,de.width,de.height);else{let fe=de.width,oe=de.height;for(let Fe=0;Fe<Le;Fe++)n.texImage2D(t.TEXTURE_2D,Fe,be,fe,oe,0,Ee,Ye,null),fe>>=1,oe>>=1}}else if(st.length>0){if(G&&xe){let fe=Ie(st[0]);n.texStorage2D(t.TEXTURE_2D,Le,be,fe.width,fe.height)}for(let fe=0,oe=st.length;fe<oe;fe++)we=st[fe],G?Se&&n.texSubImage2D(t.TEXTURE_2D,fe,0,0,Ee,Ye,we):n.texImage2D(t.TEXTURE_2D,fe,be,Ee,Ye,we);b.generateMipmaps=!1}else if(G){if(xe){let fe=Ie(de);n.texStorage2D(t.TEXTURE_2D,Le,be,fe.width,fe.height)}Se&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,Ee,Ye,de)}else n.texImage2D(t.TEXTURE_2D,0,be,Ee,Ye,de);g(b)&&p(ne),De.__version=q.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function B(P,b,K){if(b.image.length!==6)return;let ne=Ue(P,b),le=b.source;n.bindTexture(t.TEXTURE_CUBE_MAP,P.__webglTexture,t.TEXTURE0+K);let q=i.get(le);if(le.version!==q.__version||ne===!0){n.activeTexture(t.TEXTURE0+K);let De=_t.getPrimaries(_t.workingColorSpace),ve=b.colorSpace===Ir?null:_t.getPrimaries(b.colorSpace),ze=b.colorSpace===Ir||De===ve?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);let Be=b.isCompressedTexture||b.image[0].isCompressedTexture,de=b.image[0]&&b.image[0].isDataTexture,Ee=[];for(let oe=0;oe<6;oe++)!Be&&!de?Ee[oe]=x(b.image[oe],!0,r.maxCubemapSize):Ee[oe]=de?b.image[oe].image:b.image[oe],Ee[oe]=rt(b,Ee[oe]);let Ye=Ee[0],be=s.convert(b.format,b.colorSpace),we=s.convert(b.type),st=_(b.internalFormat,be,we,b.colorSpace),G=b.isVideoTexture!==!0,xe=q.__version===void 0||ne===!0,Se=le.dataReady,Le=M(b,Ye);ge(t.TEXTURE_CUBE_MAP,b);let fe;if(Be){G&&xe&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Le,st,Ye.width,Ye.height);for(let oe=0;oe<6;oe++){fe=Ee[oe].mipmaps;for(let Fe=0;Fe<fe.length;Fe++){let at=fe[Fe];b.format!==gi?be!==null?G?Se&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Fe,0,0,at.width,at.height,be,at.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Fe,st,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?Se&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Fe,0,0,at.width,at.height,be,we,at.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Fe,st,at.width,at.height,0,be,we,at.data)}}}else{if(fe=b.mipmaps,G&&xe){fe.length>0&&Le++;let oe=Ie(Ee[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Le,st,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(de){G?Se&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Ee[oe].width,Ee[oe].height,be,we,Ee[oe].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,st,Ee[oe].width,Ee[oe].height,0,be,we,Ee[oe].data);for(let Fe=0;Fe<fe.length;Fe++){let Nt=fe[Fe].image[oe].image;G?Se&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Fe+1,0,0,Nt.width,Nt.height,be,we,Nt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Fe+1,st,Nt.width,Nt.height,0,be,we,Nt.data)}}else{G?Se&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,be,we,Ee[oe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,st,be,we,Ee[oe]);for(let Fe=0;Fe<fe.length;Fe++){let at=fe[Fe];G?Se&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Fe+1,0,0,be,we,at.image[oe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Fe+1,st,be,we,at.image[oe])}}}g(b)&&p(t.TEXTURE_CUBE_MAP),q.__version=le.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function re(P,b,K,ne,le,q){let De=s.convert(K.format,K.colorSpace),ve=s.convert(K.type),ze=_(K.internalFormat,De,ve,K.colorSpace),Be=i.get(b),de=i.get(K);if(de.__renderTarget=b,!Be.__hasExternalTextures){let Ee=Math.max(1,b.width>>q),Ye=Math.max(1,b.height>>q);le===t.TEXTURE_3D||le===t.TEXTURE_2D_ARRAY?n.texImage3D(le,q,ze,Ee,Ye,b.depth,0,De,ve,null):n.texImage2D(le,q,ze,Ee,Ye,0,De,ve,null)}n.bindFramebuffer(t.FRAMEBUFFER,P),ye(b)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ne,le,de.__webglTexture,0,ut(b)):(le===t.TEXTURE_2D||le>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ne,le,de.__webglTexture,q),n.bindFramebuffer(t.FRAMEBUFFER,null)}function he(P,b,K){if(t.bindRenderbuffer(t.RENDERBUFFER,P),b.depthBuffer){let ne=b.depthTexture,le=ne&&ne.isDepthTexture?ne.type:null,q=y(b.stencilBuffer,le),De=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ve=ut(b);ye(b)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ve,q,b.width,b.height):K?t.renderbufferStorageMultisample(t.RENDERBUFFER,ve,q,b.width,b.height):t.renderbufferStorage(t.RENDERBUFFER,q,b.width,b.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,De,t.RENDERBUFFER,P)}else{let ne=b.textures;for(let le=0;le<ne.length;le++){let q=ne[le],De=s.convert(q.format,q.colorSpace),ve=s.convert(q.type),ze=_(q.internalFormat,De,ve,q.colorSpace),Be=ut(b);K&&ye(b)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Be,ze,b.width,b.height):ye(b)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Be,ze,b.width,b.height):t.renderbufferStorage(t.RENDERBUFFER,ze,b.width,b.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ue(P,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ne=i.get(b.depthTexture);ne.__renderTarget=b,(!ne.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),O(b.depthTexture,0);let le=ne.__webglTexture,q=ut(b);if(b.depthTexture.format===Fa)ye(b)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,le,0,q):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,le,0);else if(b.depthTexture.format===$a)ye(b)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,le,0,q):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function Ae(P){let b=i.get(P),K=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){let ne=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ne){let le=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ne.removeEventListener("dispose",le)};ne.addEventListener("dispose",le),b.__depthDisposeCallback=le}b.__boundDepthTexture=ne}if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");let ne=P.texture.mipmaps;ne&&ne.length>0?ue(b.__webglFramebuffer[0],P):ue(b.__webglFramebuffer,P)}else if(K){b.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer[ne]),b.__webglDepthbuffer[ne]===void 0)b.__webglDepthbuffer[ne]=t.createRenderbuffer(),he(b.__webglDepthbuffer[ne],P,!1);else{let le=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,q=b.__webglDepthbuffer[ne];t.bindRenderbuffer(t.RENDERBUFFER,q),t.framebufferRenderbuffer(t.FRAMEBUFFER,le,t.RENDERBUFFER,q)}}else{let ne=P.texture.mipmaps;if(ne&&ne.length>0?n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=t.createRenderbuffer(),he(b.__webglDepthbuffer,P,!1);else{let le=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,q=b.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,q),t.framebufferRenderbuffer(t.FRAMEBUFFER,le,t.RENDERBUFFER,q)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function We(P,b,K){let ne=i.get(P);b!==void 0&&re(ne.__webglFramebuffer,P,P.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),K!==void 0&&Ae(P)}function L(P){let b=P.texture,K=i.get(P),ne=i.get(b);P.addEventListener("dispose",A);let le=P.textures,q=P.isWebGLCubeRenderTarget===!0,De=le.length>1;if(De||(ne.__webglTexture===void 0&&(ne.__webglTexture=t.createTexture()),ne.__version=b.version,a.memory.textures++),q){K.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(b.mipmaps&&b.mipmaps.length>0){K.__webglFramebuffer[ve]=[];for(let ze=0;ze<b.mipmaps.length;ze++)K.__webglFramebuffer[ve][ze]=t.createFramebuffer()}else K.__webglFramebuffer[ve]=t.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){K.__webglFramebuffer=[];for(let ve=0;ve<b.mipmaps.length;ve++)K.__webglFramebuffer[ve]=t.createFramebuffer()}else K.__webglFramebuffer=t.createFramebuffer();if(De)for(let ve=0,ze=le.length;ve<ze;ve++){let Be=i.get(le[ve]);Be.__webglTexture===void 0&&(Be.__webglTexture=t.createTexture(),a.memory.textures++)}if(P.samples>0&&ye(P)===!1){K.__webglMultisampledFramebuffer=t.createFramebuffer(),K.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ve=0;ve<le.length;ve++){let ze=le[ve];K.__webglColorRenderbuffer[ve]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,K.__webglColorRenderbuffer[ve]);let Be=s.convert(ze.format,ze.colorSpace),de=s.convert(ze.type),Ee=_(ze.internalFormat,Be,de,ze.colorSpace,P.isXRRenderTarget===!0),Ye=ut(P);t.renderbufferStorageMultisample(t.RENDERBUFFER,Ye,Ee,P.width,P.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ve,t.RENDERBUFFER,K.__webglColorRenderbuffer[ve])}t.bindRenderbuffer(t.RENDERBUFFER,null),P.depthBuffer&&(K.__webglDepthRenderbuffer=t.createRenderbuffer(),he(K.__webglDepthRenderbuffer,P,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(q){n.bindTexture(t.TEXTURE_CUBE_MAP,ne.__webglTexture),ge(t.TEXTURE_CUBE_MAP,b);for(let ve=0;ve<6;ve++)if(b.mipmaps&&b.mipmaps.length>0)for(let ze=0;ze<b.mipmaps.length;ze++)re(K.__webglFramebuffer[ve][ze],P,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ze);else re(K.__webglFramebuffer[ve],P,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);g(b)&&p(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(De){for(let ve=0,ze=le.length;ve<ze;ve++){let Be=le[ve],de=i.get(Be),Ee=t.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Ee=P.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(Ee,de.__webglTexture),ge(Ee,Be),re(K.__webglFramebuffer,P,Be,t.COLOR_ATTACHMENT0+ve,Ee,0),g(Be)&&p(Ee)}n.unbindTexture()}else{let ve=t.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ve=P.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ve,ne.__webglTexture),ge(ve,b),b.mipmaps&&b.mipmaps.length>0)for(let ze=0;ze<b.mipmaps.length;ze++)re(K.__webglFramebuffer[ze],P,b,t.COLOR_ATTACHMENT0,ve,ze);else re(K.__webglFramebuffer,P,b,t.COLOR_ATTACHMENT0,ve,0);g(b)&&p(ve),n.unbindTexture()}P.depthBuffer&&Ae(P)}function Ve(P){let b=P.textures;for(let K=0,ne=b.length;K<ne;K++){let le=b[K];if(g(le)){let q=v(P),De=i.get(le).__webglTexture;n.bindTexture(q,De),p(q),n.unbindTexture()}}}let Oe=[],Me=[];function Q(P){if(P.samples>0){if(ye(P)===!1){let b=P.textures,K=P.width,ne=P.height,le=t.COLOR_BUFFER_BIT,q=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,De=i.get(P),ve=b.length>1;if(ve)for(let Be=0;Be<b.length;Be++)n.bindFramebuffer(t.FRAMEBUFFER,De.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Be,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,De.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Be,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer);let ze=P.texture.mipmaps;ze&&ze.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Be=0;Be<b.length;Be++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(le|=t.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(le|=t.STENCIL_BUFFER_BIT)),ve){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,De.__webglColorRenderbuffer[Be]);let de=i.get(b[Be]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,de,0)}t.blitFramebuffer(0,0,K,ne,0,0,K,ne,le,t.NEAREST),l===!0&&(Oe.length=0,Me.length=0,Oe.push(t.COLOR_ATTACHMENT0+Be),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Oe.push(q),Me.push(q),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,Me)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Oe))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ve)for(let Be=0;Be<b.length;Be++){n.bindFramebuffer(t.FRAMEBUFFER,De.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Be,t.RENDERBUFFER,De.__webglColorRenderbuffer[Be]);let de=i.get(b[Be]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,De.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Be,t.TEXTURE_2D,de,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let b=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[b])}}}function ut(P){return Math.min(r.maxSamples,P.samples)}function ye(P){let b=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Re(P){let b=a.render.frame;h.get(P)!==b&&(h.set(P,b),P.update())}function rt(P,b){let K=P.colorSpace,ne=P.format,le=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||K!==Ds&&K!==Ir&&(_t.getTransfer(K)===bt?(ne!==gi||le!==Ki)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),b}function Ie(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=U,this.setTexture2D=O,this.setTexture2DArray=D,this.setTexture3D=I,this.setTextureCube=F,this.rebindTextures=We,this.setupRenderTarget=L,this.updateRenderTargetMipmap=Ve,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=re,this.useMultisampledRTT=ye}function JT(t,e){function n(i,r=Ir){let s,a=_t.getTransfer(r);if(i===Ki)return t.UNSIGNED_BYTE;if(i===Pu)return t.UNSIGNED_SHORT_4_4_4_4;if(i===ku)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Sd)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===wd)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===_d)return t.BYTE;if(i===Md)return t.SHORT;if(i===Ya)return t.UNSIGNED_SHORT;if(i===Iu)return t.INT;if(i===ls)return t.UNSIGNED_INT;if(i===Li)return t.FLOAT;if(i===Za)return t.HALF_FLOAT;if(i===Td)return t.ALPHA;if(i===Ed)return t.RGB;if(i===gi)return t.RGBA;if(i===Fa)return t.DEPTH_COMPONENT;if(i===$a)return t.DEPTH_STENCIL;if(i===Lu)return t.RED;if(i===Du)return t.RED_INTEGER;if(i===Ad)return t.RG;if(i===zu)return t.RG_INTEGER;if(i===Uu)return t.RGBA_INTEGER;if(i===Sl||i===wl||i===Tl||i===El)if(a===bt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Sl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Tl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===El)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Sl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Tl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===El)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Nu||i===Fu||i===Ou||i===Bu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Nu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ou)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Bu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Vu||i===Hu||i===Gu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Vu||i===Hu)return a===bt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Gu)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Wu||i===Xu||i===qu||i===Yu||i===Zu||i===Ku||i===$u||i===ju||i===Ju||i===Qu||i===eh||i===th||i===nh||i===ih)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Wu)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Xu)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===qu)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Yu)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Zu)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ku)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$u)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ju)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ju)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Qu)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===eh)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===th)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===nh)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ih)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===rh||i===sh||i===ah)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===rh)return a===bt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===sh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ah)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===oh||i===lh||i===ch||i===uh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===oh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===lh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ch)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===uh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ka?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}var QT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e2=`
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

}`,Yd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){let i=new hl(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,i=new xn({vertexShader:QT,fragmentShader:e2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new en(new ti(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zd=class extends wr{constructor(e,n){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,m=null,x=typeof XRWebGLBinding<"u",g=new Yd,p={},v=n.getContextAttributes(),_=null,y=null,M=[],E=[],A=new $e,C=null,T=new cn;T.viewport=new Zt;let w=new cn;w.viewport=new Zt;let k=[T,w],U=new yu,N=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let B=M[$];return B===void 0&&(B=new Ga,M[$]=B),B.getTargetRaySpace()},this.getControllerGrip=function($){let B=M[$];return B===void 0&&(B=new Ga,M[$]=B),B.getGripSpace()},this.getHand=function($){let B=M[$];return B===void 0&&(B=new Ga,M[$]=B),B.getHandSpace()};function O($){let B=E.indexOf($.inputSource);if(B===-1)return;let re=M[B];re!==void 0&&(re.update($.inputSource,$.frame,c||a),re.dispatchEvent({type:$.type,data:$.inputSource}))}function D(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",D),r.removeEventListener("inputsourceschange",I);for(let $=0;$<M.length;$++){let B=E[$];B!==null&&(E[$]=null,M[$].disconnect(B))}N=null,V=null,g.reset();for(let $ in p)delete p[$];e.setRenderTarget(_),u=null,d=null,f=null,r=null,y=null,j.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(r,n)),f},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",D),r.addEventListener("inputsourceschange",I),v.xrCompatible!==!0&&await n.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,he=null,ue=null;v.depth&&(ue=v.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,re=v.stencil?$a:Fa,he=v.stencil?Ka:ls);let Ae={colorFormat:n.RGBA8,depthFormat:ue,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(Ae),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new di(d.textureWidth,d.textureHeight,{format:gi,type:Ki,depthTexture:new ul(d.textureWidth,d.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let re={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(r,n,re),r.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new di(u.framebufferWidth,u.framebufferHeight,{format:gi,type:Ki,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),j.setContext(r),j.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function I($){for(let B=0;B<$.removed.length;B++){let re=$.removed[B],he=E.indexOf(re);he>=0&&(E[he]=null,M[he].disconnect(re))}for(let B=0;B<$.added.length;B++){let re=$.added[B],he=E.indexOf(re);if(he===-1){for(let Ae=0;Ae<M.length;Ae++)if(Ae>=E.length){E.push(re),he=Ae;break}else if(E[Ae]===null){E[Ae]=re,he=Ae;break}if(he===-1)break}let ue=M[he];ue&&ue.connect(re)}}let F=new X,Z=new X;function se($,B,re){F.setFromMatrixPosition(B.matrixWorld),Z.setFromMatrixPosition(re.matrixWorld);let he=F.distanceTo(Z),ue=B.projectionMatrix.elements,Ae=re.projectionMatrix.elements,We=ue[14]/(ue[10]-1),L=ue[14]/(ue[10]+1),Ve=(ue[9]+1)/ue[5],Oe=(ue[9]-1)/ue[5],Me=(ue[8]-1)/ue[0],Q=(Ae[8]+1)/Ae[0],ut=We*Me,ye=We*Q,Re=he/(-Me+Q),rt=Re*-Me;if(B.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(rt),$.translateZ(Re),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),ue[10]===-1)$.projectionMatrix.copy(B.projectionMatrix),$.projectionMatrixInverse.copy(B.projectionMatrixInverse);else{let Ie=We+Re,P=L+Re,b=ut-rt,K=ye+(he-rt),ne=Ve*L/P*Ie,le=Oe*L/P*Ie;$.projectionMatrix.makePerspective(b,K,ne,le,Ie,P),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ae($,B){B===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(B.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let B=$.near,re=$.far;g.texture!==null&&(g.depthNear>0&&(B=g.depthNear),g.depthFar>0&&(re=g.depthFar)),U.near=w.near=T.near=B,U.far=w.far=T.far=re,(N!==U.near||V!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),N=U.near,V=U.far),U.layers.mask=$.layers.mask|6,T.layers.mask=U.layers.mask&3,w.layers.mask=U.layers.mask&5;let he=$.parent,ue=U.cameras;ae(U,he);for(let Ae=0;Ae<ue.length;Ae++)ae(ue[Ae],he);ue.length===2?se(U,T,w):U.projectionMatrix.copy(T.projectionMatrix),ge($,U,he)};function ge($,B,re){re===null?$.matrix.copy(B.matrixWorld):($.matrix.copy(re.matrixWorld),$.matrix.invert(),$.matrix.multiply(B.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(B.projectionMatrix),$.projectionMatrixInverse.copy(B.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Qc*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function($){return p[$]};let Ue=null;function _e($,B){if(h=B.getViewerPose(c||a),m=B,h!==null){let re=h.views;u!==null&&(e.setRenderTargetFramebuffer(y,u.framebuffer),e.setRenderTarget(y));let he=!1;re.length!==U.cameras.length&&(U.cameras.length=0,he=!0);for(let L=0;L<re.length;L++){let Ve=re[L],Oe=null;if(u!==null)Oe=u.getViewport(Ve);else{let Q=f.getViewSubImage(d,Ve);Oe=Q.viewport,L===0&&(e.setRenderTargetTextures(y,Q.colorTexture,Q.depthStencilTexture),e.setRenderTarget(y))}let Me=k[L];Me===void 0&&(Me=new cn,Me.layers.enable(L),Me.viewport=new Zt,k[L]=Me),Me.matrix.fromArray(Ve.transform.matrix),Me.matrix.decompose(Me.position,Me.quaternion,Me.scale),Me.projectionMatrix.fromArray(Ve.projectionMatrix),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert(),Me.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),L===0&&(U.matrix.copy(Me.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),he===!0&&U.cameras.push(Me)}let ue=r.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let L=f.getDepthInformation(re[0]);L&&L.isValid&&L.texture&&g.init(L,r.renderState)}if(ue&&ue.includes("camera-access")&&x){e.state.unbindTexture(),f=i.getBinding();for(let L=0;L<re.length;L++){let Ve=re[L].camera;if(Ve){let Oe=p[Ve];Oe||(Oe=new hl,p[Ve]=Oe);let Me=f.getCameraImage(Ve);Oe.sourceTexture=Me}}}}for(let re=0;re<M.length;re++){let he=E[re],ue=M[re];he!==null&&ue!==void 0&&ue.update(he,B,c||a)}Ue&&Ue($,B),B.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:B}),m=null}let j=new bg;j.setAnimationLoop(_e),this.setAnimationLoop=function($){Ue=$},this.dispose=function(){}}},Gs=new Yi,t2=new Dt;function n2(t,e){function n(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Id(t)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,v,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),f(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),d(g,p),p.isMeshPhysicalMaterial&&u(g,p,y)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),x(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,v,_):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,n(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,n(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===vn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,n(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===vn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,n(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,n(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=e.get(p),_=v.envMap,y=v.envMapRotation;_&&(g.envMap.value=_,Gs.copy(y),Gs.x*=-1,Gs.y*=-1,Gs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Gs.y*=-1,Gs.z*=-1),g.envMapRotation.value.setFromMatrix4(t2.makeRotationFromEuler(Gs)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,n(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,v,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=_*.5,p.map&&(g.map.value=p.map,n(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,n(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===vn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function i2(t,e,n,i){let r={},s={},a=[],o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,_){let y=_.program;i.uniformBlockBinding(v,y)}function c(v,_){let y=r[v.id];y===void 0&&(m(v),y=h(v),r[v.id]=y,v.addEventListener("dispose",g));let M=_.program;i.updateUBOMapping(v,M);let E=e.render.frame;s[v.id]!==E&&(d(v),s[v.id]=E)}function h(v){let _=f();v.__bindingPointIndex=_;let y=t.createBuffer(),M=v.__size,E=v.usage;return t.bindBuffer(t.UNIFORM_BUFFER,y),t.bufferData(t.UNIFORM_BUFFER,M,E),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,_,y),y}function f(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let _=r[v.id],y=v.uniforms,M=v.__cache;t.bindBuffer(t.UNIFORM_BUFFER,_);for(let E=0,A=y.length;E<A;E++){let C=Array.isArray(y[E])?y[E]:[y[E]];for(let T=0,w=C.length;T<w;T++){let k=C[T];if(u(k,E,T,M)===!0){let U=k.__offset,N=Array.isArray(k.value)?k.value:[k.value],V=0;for(let O=0;O<N.length;O++){let D=N[O],I=x(D);typeof D=="number"||typeof D=="boolean"?(k.__data[0]=D,t.bufferSubData(t.UNIFORM_BUFFER,U+V,k.__data)):D.isMatrix3?(k.__data[0]=D.elements[0],k.__data[1]=D.elements[1],k.__data[2]=D.elements[2],k.__data[3]=0,k.__data[4]=D.elements[3],k.__data[5]=D.elements[4],k.__data[6]=D.elements[5],k.__data[7]=0,k.__data[8]=D.elements[6],k.__data[9]=D.elements[7],k.__data[10]=D.elements[8],k.__data[11]=0):(D.toArray(k.__data,V),V+=I.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,U,k.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function u(v,_,y,M){let E=v.value,A=_+"_"+y;if(M[A]===void 0)return typeof E=="number"||typeof E=="boolean"?M[A]=E:M[A]=E.clone(),!0;{let C=M[A];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return M[A]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function m(v){let _=v.uniforms,y=0,M=16;for(let A=0,C=_.length;A<C;A++){let T=Array.isArray(_[A])?_[A]:[_[A]];for(let w=0,k=T.length;w<k;w++){let U=T[w],N=Array.isArray(U.value)?U.value:[U.value];for(let V=0,O=N.length;V<O;V++){let D=N[V],I=x(D),F=y%M,Z=F%I.boundary,se=F+Z;y+=Z,se!==0&&M-se<I.storage&&(y+=M-se),U.__data=new Float32Array(I.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=I.storage}}}let E=y%M;return E>0&&(y+=M-E),v.__size=y,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function g(v){let _=v.target;_.removeEventListener("dispose",g);let y=a.indexOf(_.__bindingPointIndex);a.splice(y,1),t.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function p(){for(let v in r)t.deleteBuffer(r[v]);a=[],r={},s={}}return{bind:l,update:c,dispose:p}}var gh=class{constructor(e={}){let{canvas:n=K0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=a;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,v=[],_=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Rr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,M=!1;this._outputColorSpace=ln;let E=0,A=0,C=null,T=-1,w=null,k=new Zt,U=new Zt,N=null,V=new it(0),O=0,D=n.width,I=n.height,F=1,Z=null,se=null,ae=new Zt(0,0,D,I),ge=new Zt(0,0,D,I),Ue=!1,_e=new cl,j=!1,$=!1,B=new Dt,re=new X,he=new Zt,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ae=!1;function We(){return C===null?F:1}let L=i;function Ve(R,W){return n.getContext(R,W)}try{let R={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"180"}`),n.addEventListener("webglcontextlost",Se,!1),n.addEventListener("webglcontextrestored",Le,!1),n.addEventListener("webglcontextcreationerror",fe,!1),L===null){let W="webgl2";if(L=Ve(W,R),L===null)throw Ve(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Oe,Me,Q,ut,ye,Re,rt,Ie,P,b,K,ne,le,q,De,ve,ze,Be,de,Ee,Ye,be,we,st;function G(){Oe=new Mw(L),Oe.init(),be=new JT(L,Oe),Me=new pw(L,Oe,e,be),Q=new $T(L,Oe),Me.reversedDepthBuffer&&d&&Q.buffers.depth.setReversed(!0),ut=new Tw(L),ye=new NT,Re=new jT(L,Oe,Q,ye,Me,be,ut),rt=new gw(y),Ie=new _w(y),P=new I_(L),we=new fw(L,P),b=new Sw(L,P,ut,we),K=new Aw(L,b,P,ut),de=new Ew(L,Me,Re),ve=new mw(ye),ne=new UT(y,rt,Ie,Oe,Me,we,ve),le=new n2(y,ye),q=new OT,De=new XT(Oe),Be=new hw(y,rt,Ie,Q,K,u,l),ze=new ZT(y,K,Me),st=new i2(L,ut,Me,Q),Ee=new dw(L,Oe,ut),Ye=new ww(L,Oe,ut),ut.programs=ne.programs,y.capabilities=Me,y.extensions=Oe,y.properties=ye,y.renderLists=q,y.shadowMap=ze,y.state=Q,y.info=ut}G();let xe=new Zd(y,L);this.xr=xe,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let R=Oe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Oe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(R){R!==void 0&&(F=R,this.setSize(D,I,!1))},this.getSize=function(R){return R.set(D,I)},this.setSize=function(R,W,J=!0){if(xe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=R,I=W,n.width=Math.floor(R*F),n.height=Math.floor(W*F),J===!0&&(n.style.width=R+"px",n.style.height=W+"px"),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(D*F,I*F).floor()},this.setDrawingBufferSize=function(R,W,J){D=R,I=W,F=J,n.width=Math.floor(R*J),n.height=Math.floor(W*J),this.setViewport(0,0,R,W)},this.getCurrentViewport=function(R){return R.copy(k)},this.getViewport=function(R){return R.copy(ae)},this.setViewport=function(R,W,J,ee){R.isVector4?ae.set(R.x,R.y,R.z,R.w):ae.set(R,W,J,ee),Q.viewport(k.copy(ae).multiplyScalar(F).round())},this.getScissor=function(R){return R.copy(ge)},this.setScissor=function(R,W,J,ee){R.isVector4?ge.set(R.x,R.y,R.z,R.w):ge.set(R,W,J,ee),Q.scissor(U.copy(ge).multiplyScalar(F).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(R){Q.setScissorTest(Ue=R)},this.setOpaqueSort=function(R){Z=R},this.setTransparentSort=function(R){se=R},this.getClearColor=function(R){return R.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(R=!0,W=!0,J=!0){let ee=0;if(R){let Y=!1;if(C!==null){let pe=C.texture.format;Y=pe===Uu||pe===zu||pe===Du}if(Y){let pe=C.texture.type,Ce=pe===Ki||pe===ls||pe===Ya||pe===Ka||pe===Pu||pe===ku,Ne=Be.getClearColor(),ke=Be.getClearAlpha(),Ke=Ne.r,et=Ne.g,Ge=Ne.b;Ce?(m[0]=Ke,m[1]=et,m[2]=Ge,m[3]=ke,L.clearBufferuiv(L.COLOR,0,m)):(x[0]=Ke,x[1]=et,x[2]=Ge,x[3]=ke,L.clearBufferiv(L.COLOR,0,x))}else ee|=L.COLOR_BUFFER_BIT}W&&(ee|=L.DEPTH_BUFFER_BIT),J&&(ee|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",Se,!1),n.removeEventListener("webglcontextrestored",Le,!1),n.removeEventListener("webglcontextcreationerror",fe,!1),Be.dispose(),q.dispose(),De.dispose(),ye.dispose(),rt.dispose(),Ie.dispose(),K.dispose(),we.dispose(),st.dispose(),ne.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",Wi),xe.removeEventListener("sessionend",bm),As.stop()};function Se(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let R=ut.autoReset,W=ze.enabled,J=ze.autoUpdate,ee=ze.needsUpdate,Y=ze.type;G(),ut.autoReset=R,ze.enabled=W,ze.autoUpdate=J,ze.needsUpdate=ee,ze.type=Y}function fe(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function oe(R){let W=R.target;W.removeEventListener("dispose",oe),Fe(W)}function Fe(R){at(R),ye.remove(R)}function at(R){let W=ye.get(R).programs;W!==void 0&&(W.forEach(function(J){ne.releaseProgram(J)}),R.isShaderMaterial&&ne.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,J,ee,Y,pe){W===null&&(W=ue);let Ce=Y.isMesh&&Y.matrixWorld.determinant()<0,Ne=w1(R,W,J,ee,Y);Q.setMaterial(ee,Ce);let ke=J.index,Ke=1;if(ee.wireframe===!0){if(ke=b.getWireframeAttribute(J),ke===void 0)return;Ke=2}let et=J.drawRange,Ge=J.attributes.position,gt=et.start*Ke,kt=(et.start+et.count)*Ke;pe!==null&&(gt=Math.max(gt,pe.start*Ke),kt=Math.min(kt,(pe.start+pe.count)*Ke)),ke!==null?(gt=Math.max(gt,0),kt=Math.min(kt,ke.count)):Ge!=null&&(gt=Math.max(gt,0),kt=Math.min(kt,Ge.count));let Yt=kt-gt;if(Yt<0||Yt===1/0)return;we.setup(Y,ee,Ne,J,ke);let Ft,Ut=Ee;if(ke!==null&&(Ft=P.get(ke),Ut=Ye,Ut.setIndex(Ft)),Y.isMesh)ee.wireframe===!0?(Q.setLineWidth(ee.wireframeLinewidth*We()),Ut.setMode(L.LINES)):Ut.setMode(L.TRIANGLES);else if(Y.isLine){let qe=ee.linewidth;qe===void 0&&(qe=1),Q.setLineWidth(qe*We()),Y.isLineSegments?Ut.setMode(L.LINES):Y.isLineLoop?Ut.setMode(L.LINE_LOOP):Ut.setMode(L.LINE_STRIP)}else Y.isPoints?Ut.setMode(L.POINTS):Y.isSprite&&Ut.setMode(L.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Oa("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ut.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(Oe.get("WEBGL_multi_draw"))Ut.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let qe=Y._multiDrawStarts,Gt=Y._multiDrawCounts,wt=Y._multiDrawCount,jn=ke?P.get(ke).bytesPerElement:1,ya=ye.get(ee).currentProgram.getUniforms();for(let Jn=0;Jn<wt;Jn++)ya.setValue(L,"_gl_DrawID",Jn),Ut.render(qe[Jn]/jn,Gt[Jn])}else if(Y.isInstancedMesh)Ut.renderInstances(gt,Yt,Y.count);else if(J.isInstancedBufferGeometry){let qe=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Gt=Math.min(J.instanceCount,qe);Ut.renderInstances(gt,Yt,Gt)}else Ut.render(gt,Yt)};function Nt(R,W,J){R.transparent===!0&&R.side===qt&&R.forceSinglePass===!1?(R.side=vn,R.needsUpdate=!0,vc(R,W,J),R.side=Pi,R.needsUpdate=!0,vc(R,W,J),R.side=qt):vc(R,W,J)}this.compile=function(R,W,J=null){J===null&&(J=R),p=De.get(J),p.init(W),_.push(p),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(W.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),R!==J&&R.traverseVisible(function(Y){Y.isLight&&Y.layers.test(W.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights();let ee=new Set;return R.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let pe=Y.material;if(pe)if(Array.isArray(pe))for(let Ce=0;Ce<pe.length;Ce++){let Ne=pe[Ce];Nt(Ne,J,Y),ee.add(Ne)}else Nt(pe,J,Y),ee.add(pe)}),p=_.pop(),ee},this.compileAsync=function(R,W,J=null){let ee=this.compile(R,W,J);return new Promise(Y=>{function pe(){if(ee.forEach(function(Ce){ye.get(Ce).currentProgram.isReady()&&ee.delete(Ce)}),ee.size===0){Y(R);return}setTimeout(pe,10)}Oe.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Ct=null;function pr(R){Ct&&Ct(R)}function Wi(){As.stop()}function bm(){As.start()}let As=new bg;As.setAnimationLoop(pr),typeof self<"u"&&As.setContext(self),this.setAnimationLoop=function(R){Ct=R,xe.setAnimationLoop(R),R===null?As.stop():As.start()},xe.addEventListener("sessionstart",Wi),xe.addEventListener("sessionend",bm),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(W),W=xe.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,W,C),p=De.get(R,_.length),p.init(W),_.push(p),B.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),_e.setFromProjectionMatrix(B,Ii,W.reversedDepth),$=this.localClippingEnabled,j=ve.init(this.clippingPlanes,$),g=q.get(R,v.length),g.init(),v.push(g),xe.enabled===!0&&xe.isPresenting===!0){let pe=y.xr.getDepthSensingMesh();pe!==null&&If(pe,W,-1/0,y.sortObjects)}If(R,W,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(Z,se),Ae=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,Ae&&Be.addToRenderList(g,R),this.info.render.frame++,j===!0&&ve.beginShadows();let J=p.state.shadowsArray;ze.render(J,R,W),j===!0&&ve.endShadows(),this.info.autoReset===!0&&this.info.reset();let ee=g.opaque,Y=g.transmissive;if(p.setupLights(),W.isArrayCamera){let pe=W.cameras;if(Y.length>0)for(let Ce=0,Ne=pe.length;Ce<Ne;Ce++){let ke=pe[Ce];Im(ee,Y,R,ke)}Ae&&Be.render(R);for(let Ce=0,Ne=pe.length;Ce<Ne;Ce++){let ke=pe[Ce];Rm(g,R,ke,ke.viewport)}}else Y.length>0&&Im(ee,Y,R,W),Ae&&Be.render(R),Rm(g,R,W);C!==null&&A===0&&(Re.updateMultisampleRenderTarget(C),Re.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(y,R,W),we.resetDefaultState(),T=-1,w=null,_.pop(),_.length>0?(p=_[_.length-1],j===!0&&ve.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function If(R,W,J,ee){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||_e.intersectsSprite(R)){ee&&he.setFromMatrixPosition(R.matrixWorld).applyMatrix4(B);let Ce=K.update(R),Ne=R.material;Ne.visible&&g.push(R,Ce,Ne,J,he.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||_e.intersectsObject(R))){let Ce=K.update(R),Ne=R.material;if(ee&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),he.copy(R.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),he.copy(Ce.boundingSphere.center)),he.applyMatrix4(R.matrixWorld).applyMatrix4(B)),Array.isArray(Ne)){let ke=Ce.groups;for(let Ke=0,et=ke.length;Ke<et;Ke++){let Ge=ke[Ke],gt=Ne[Ge.materialIndex];gt&&gt.visible&&g.push(R,Ce,gt,J,he.z,Ge)}}else Ne.visible&&g.push(R,Ce,Ne,J,he.z,null)}}let pe=R.children;for(let Ce=0,Ne=pe.length;Ce<Ne;Ce++)If(pe[Ce],W,J,ee)}function Rm(R,W,J,ee){let Y=R.opaque,pe=R.transmissive,Ce=R.transparent;p.setupLightsView(J),j===!0&&ve.setGlobalState(y.clippingPlanes,J),ee&&Q.viewport(k.copy(ee)),Y.length>0&&xc(Y,W,J),pe.length>0&&xc(pe,W,J),Ce.length>0&&xc(Ce,W,J),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function Im(R,W,J,ee){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ee.id]===void 0&&(p.state.transmissionRenderTarget[ee.id]=new di(1,1,{generateMipmaps:!0,type:Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float")?Za:Ki,minFilter:os,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_t.workingColorSpace}));let pe=p.state.transmissionRenderTarget[ee.id],Ce=ee.viewport||k;pe.setSize(Ce.z*y.transmissionResolutionScale,Ce.w*y.transmissionResolutionScale);let Ne=y.getRenderTarget(),ke=y.getActiveCubeFace(),Ke=y.getActiveMipmapLevel();y.setRenderTarget(pe),y.getClearColor(V),O=y.getClearAlpha(),O<1&&y.setClearColor(16777215,.5),y.clear(),Ae&&Be.render(J);let et=y.toneMapping;y.toneMapping=Rr;let Ge=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),p.setupLightsView(ee),j===!0&&ve.setGlobalState(y.clippingPlanes,ee),xc(R,J,ee),Re.updateMultisampleRenderTarget(pe),Re.updateRenderTargetMipmap(pe),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let gt=!1;for(let kt=0,Yt=W.length;kt<Yt;kt++){let Ft=W[kt],Ut=Ft.object,qe=Ft.geometry,Gt=Ft.material,wt=Ft.group;if(Gt.side===qt&&Ut.layers.test(ee.layers)){let jn=Gt.side;Gt.side=vn,Gt.needsUpdate=!0,Pm(Ut,J,ee,qe,Gt,wt),Gt.side=jn,Gt.needsUpdate=!0,gt=!0}}gt===!0&&(Re.updateMultisampleRenderTarget(pe),Re.updateRenderTargetMipmap(pe))}y.setRenderTarget(Ne,ke,Ke),y.setClearColor(V,O),Ge!==void 0&&(ee.viewport=Ge),y.toneMapping=et}function xc(R,W,J){let ee=W.isScene===!0?W.overrideMaterial:null;for(let Y=0,pe=R.length;Y<pe;Y++){let Ce=R[Y],Ne=Ce.object,ke=Ce.geometry,Ke=Ce.group,et=Ce.material;et.allowOverride===!0&&ee!==null&&(et=ee),Ne.layers.test(J.layers)&&Pm(Ne,W,J,ke,et,Ke)}}function Pm(R,W,J,ee,Y,pe){R.onBeforeRender(y,W,J,ee,Y,pe),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Y.onBeforeRender(y,W,J,ee,R,pe),Y.transparent===!0&&Y.side===qt&&Y.forceSinglePass===!1?(Y.side=vn,Y.needsUpdate=!0,y.renderBufferDirect(J,W,ee,Y,R,pe),Y.side=Pi,Y.needsUpdate=!0,y.renderBufferDirect(J,W,ee,Y,R,pe),Y.side=qt):y.renderBufferDirect(J,W,ee,Y,R,pe),R.onAfterRender(y,W,J,ee,Y,pe)}function vc(R,W,J){W.isScene!==!0&&(W=ue);let ee=ye.get(R),Y=p.state.lights,pe=p.state.shadowsArray,Ce=Y.state.version,Ne=ne.getParameters(R,Y.state,pe,W,J),ke=ne.getProgramCacheKey(Ne),Ke=ee.programs;ee.environment=R.isMeshStandardMaterial?W.environment:null,ee.fog=W.fog,ee.envMap=(R.isMeshStandardMaterial?Ie:rt).get(R.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,Ke===void 0&&(R.addEventListener("dispose",oe),Ke=new Map,ee.programs=Ke);let et=Ke.get(ke);if(et!==void 0){if(ee.currentProgram===et&&ee.lightsStateVersion===Ce)return Lm(R,Ne),et}else Ne.uniforms=ne.getUniforms(R),R.onBeforeCompile(Ne,y),et=ne.acquireProgram(Ne,ke),Ke.set(ke,et),ee.uniforms=Ne.uniforms;let Ge=ee.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ge.clippingPlanes=ve.uniform),Lm(R,Ne),ee.needsLights=E1(R),ee.lightsStateVersion=Ce,ee.needsLights&&(Ge.ambientLightColor.value=Y.state.ambient,Ge.lightProbe.value=Y.state.probe,Ge.directionalLights.value=Y.state.directional,Ge.directionalLightShadows.value=Y.state.directionalShadow,Ge.spotLights.value=Y.state.spot,Ge.spotLightShadows.value=Y.state.spotShadow,Ge.rectAreaLights.value=Y.state.rectArea,Ge.ltc_1.value=Y.state.rectAreaLTC1,Ge.ltc_2.value=Y.state.rectAreaLTC2,Ge.pointLights.value=Y.state.point,Ge.pointLightShadows.value=Y.state.pointShadow,Ge.hemisphereLights.value=Y.state.hemi,Ge.directionalShadowMap.value=Y.state.directionalShadowMap,Ge.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ge.spotShadowMap.value=Y.state.spotShadowMap,Ge.spotLightMatrix.value=Y.state.spotLightMatrix,Ge.spotLightMap.value=Y.state.spotLightMap,Ge.pointShadowMap.value=Y.state.pointShadowMap,Ge.pointShadowMatrix.value=Y.state.pointShadowMatrix),ee.currentProgram=et,ee.uniformsList=null,et}function km(R){if(R.uniformsList===null){let W=R.currentProgram.getUniforms();R.uniformsList=Qa.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function Lm(R,W){let J=ye.get(R);J.outputColorSpace=W.outputColorSpace,J.batching=W.batching,J.batchingColor=W.batchingColor,J.instancing=W.instancing,J.instancingColor=W.instancingColor,J.instancingMorph=W.instancingMorph,J.skinning=W.skinning,J.morphTargets=W.morphTargets,J.morphNormals=W.morphNormals,J.morphColors=W.morphColors,J.morphTargetsCount=W.morphTargetsCount,J.numClippingPlanes=W.numClippingPlanes,J.numIntersection=W.numClipIntersection,J.vertexAlphas=W.vertexAlphas,J.vertexTangents=W.vertexTangents,J.toneMapping=W.toneMapping}function w1(R,W,J,ee,Y){W.isScene!==!0&&(W=ue),Re.resetTextureUnits();let pe=W.fog,Ce=ee.isMeshStandardMaterial?W.environment:null,Ne=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ds,ke=(ee.isMeshStandardMaterial?Ie:rt).get(ee.envMap||Ce),Ke=ee.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,et=!!J.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Ge=!!J.morphAttributes.position,gt=!!J.morphAttributes.normal,kt=!!J.morphAttributes.color,Yt=Rr;ee.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Yt=y.toneMapping);let Ft=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Ut=Ft!==void 0?Ft.length:0,qe=ye.get(ee),Gt=p.state.lights;if(j===!0&&($===!0||R!==w)){let In=R===w&&ee.id===T;ve.setState(ee,R,In)}let wt=!1;ee.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==Gt.state.version||qe.outputColorSpace!==Ne||Y.isBatchedMesh&&qe.batching===!1||!Y.isBatchedMesh&&qe.batching===!0||Y.isBatchedMesh&&qe.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&qe.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&qe.instancing===!1||!Y.isInstancedMesh&&qe.instancing===!0||Y.isSkinnedMesh&&qe.skinning===!1||!Y.isSkinnedMesh&&qe.skinning===!0||Y.isInstancedMesh&&qe.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&qe.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&qe.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&qe.instancingMorph===!1&&Y.morphTexture!==null||qe.envMap!==ke||ee.fog===!0&&qe.fog!==pe||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==ve.numPlanes||qe.numIntersection!==ve.numIntersection)||qe.vertexAlphas!==Ke||qe.vertexTangents!==et||qe.morphTargets!==Ge||qe.morphNormals!==gt||qe.morphColors!==kt||qe.toneMapping!==Yt||qe.morphTargetsCount!==Ut)&&(wt=!0):(wt=!0,qe.__version=ee.version);let jn=qe.currentProgram;wt===!0&&(jn=vc(ee,W,Y));let ya=!1,Jn=!1,Oo=!1,Wt=jn.getUniforms(),ci=qe.uniforms;if(Q.useProgram(jn.program)&&(ya=!0,Jn=!0,Oo=!0),ee.id!==T&&(T=ee.id,Jn=!0),ya||w!==R){Q.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Wt.setValue(L,"projectionMatrix",R.projectionMatrix),Wt.setValue(L,"viewMatrix",R.matrixWorldInverse);let Gn=Wt.map.cameraPosition;Gn!==void 0&&Gn.setValue(L,re.setFromMatrixPosition(R.matrixWorld)),Me.logarithmicDepthBuffer&&Wt.setValue(L,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Wt.setValue(L,"isOrthographic",R.isOrthographicCamera===!0),w!==R&&(w=R,Jn=!0,Oo=!0)}if(Y.isSkinnedMesh){Wt.setOptional(L,Y,"bindMatrix"),Wt.setOptional(L,Y,"bindMatrixInverse");let In=Y.skeleton;In&&(In.boneTexture===null&&In.computeBoneTexture(),Wt.setValue(L,"boneTexture",In.boneTexture,Re))}Y.isBatchedMesh&&(Wt.setOptional(L,Y,"batchingTexture"),Wt.setValue(L,"batchingTexture",Y._matricesTexture,Re),Wt.setOptional(L,Y,"batchingIdTexture"),Wt.setValue(L,"batchingIdTexture",Y._indirectTexture,Re),Wt.setOptional(L,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Wt.setValue(L,"batchingColorTexture",Y._colorsTexture,Re));let ui=J.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&de.update(Y,J,jn),(Jn||qe.receiveShadow!==Y.receiveShadow)&&(qe.receiveShadow=Y.receiveShadow,Wt.setValue(L,"receiveShadow",Y.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(ci.envMap.value=ke,ci.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&W.environment!==null&&(ci.envMapIntensity.value=W.environmentIntensity),Jn&&(Wt.setValue(L,"toneMappingExposure",y.toneMappingExposure),qe.needsLights&&T1(ci,Oo),pe&&ee.fog===!0&&le.refreshFogUniforms(ci,pe),le.refreshMaterialUniforms(ci,ee,F,I,p.state.transmissionRenderTarget[R.id]),Qa.upload(L,km(qe),ci,Re)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Qa.upload(L,km(qe),ci,Re),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Wt.setValue(L,"center",Y.center),Wt.setValue(L,"modelViewMatrix",Y.modelViewMatrix),Wt.setValue(L,"normalMatrix",Y.normalMatrix),Wt.setValue(L,"modelMatrix",Y.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){let In=ee.uniformsGroups;for(let Gn=0,Pf=In.length;Gn<Pf;Gn++){let Cs=In[Gn];st.update(Cs,jn),st.bind(Cs,jn)}}return jn}function T1(R,W){R.ambientLightColor.needsUpdate=W,R.lightProbe.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function E1(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,W,J){let ee=ye.get(R);ee.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),ye.get(R.texture).__webglTexture=W,ye.get(R.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:J,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,W){let J=ye.get(R);J.__webglFramebuffer=W,J.__useDefaultFramebuffer=W===void 0};let A1=L.createFramebuffer();this.setRenderTarget=function(R,W=0,J=0){C=R,E=W,A=J;let ee=!0,Y=null,pe=!1,Ce=!1;if(R){let ke=ye.get(R);if(ke.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(L.FRAMEBUFFER,null),ee=!1;else if(ke.__webglFramebuffer===void 0)Re.setupRenderTarget(R);else if(ke.__hasExternalTextures)Re.rebindTextures(R,ye.get(R.texture).__webglTexture,ye.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ge=R.depthTexture;if(ke.__boundDepthTexture!==Ge){if(Ge!==null&&ye.has(Ge)&&(R.width!==Ge.image.width||R.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Re.setupDepthRenderbuffer(R)}}let Ke=R.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(Ce=!0);let et=ye.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(et[W])?Y=et[W][J]:Y=et[W],pe=!0):R.samples>0&&Re.useMultisampledRTT(R)===!1?Y=ye.get(R).__webglMultisampledFramebuffer:Array.isArray(et)?Y=et[J]:Y=et,k.copy(R.viewport),U.copy(R.scissor),N=R.scissorTest}else k.copy(ae).multiplyScalar(F).floor(),U.copy(ge).multiplyScalar(F).floor(),N=Ue;if(J!==0&&(Y=A1),Q.bindFramebuffer(L.FRAMEBUFFER,Y)&&ee&&Q.drawBuffers(R,Y),Q.viewport(k),Q.scissor(U),Q.setScissorTest(N),pe){let ke=ye.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+W,ke.__webglTexture,J)}else if(Ce){let ke=W;for(let Ke=0;Ke<R.textures.length;Ke++){let et=ye.get(R.textures[Ke]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ke,et.__webglTexture,J,ke)}}else if(R!==null&&J!==0){let ke=ye.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ke.__webglTexture,J)}T=-1},this.readRenderTargetPixels=function(R,W,J,ee,Y,pe,Ce,Ne=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=ye.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ce!==void 0&&(ke=ke[Ce]),ke){Q.bindFramebuffer(L.FRAMEBUFFER,ke);try{let Ke=R.textures[Ne],et=Ke.format,Ge=Ke.type;if(!Me.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Me.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-ee&&J>=0&&J<=R.height-Y&&(R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ne),L.readPixels(W,J,ee,Y,be.convert(et),be.convert(Ge),pe))}finally{let Ke=C!==null?ye.get(C).__webglFramebuffer:null;Q.bindFramebuffer(L.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(R,W,J,ee,Y,pe,Ce,Ne=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=ye.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ce!==void 0&&(ke=ke[Ce]),ke)if(W>=0&&W<=R.width-ee&&J>=0&&J<=R.height-Y){Q.bindFramebuffer(L.FRAMEBUFFER,ke);let Ke=R.textures[Ne],et=Ke.format,Ge=Ke.type;if(!Me.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Me.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let gt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,gt),L.bufferData(L.PIXEL_PACK_BUFFER,pe.byteLength,L.STREAM_READ),R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ne),L.readPixels(W,J,ee,Y,be.convert(et),be.convert(Ge),0);let kt=C!==null?ye.get(C).__webglFramebuffer:null;Q.bindFramebuffer(L.FRAMEBUFFER,kt);let Yt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await $0(L,Yt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,gt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,pe),L.deleteBuffer(gt),L.deleteSync(Yt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,W=null,J=0){let ee=Math.pow(2,-J),Y=Math.floor(R.image.width*ee),pe=Math.floor(R.image.height*ee),Ce=W!==null?W.x:0,Ne=W!==null?W.y:0;Re.setTexture2D(R,0),L.copyTexSubImage2D(L.TEXTURE_2D,J,0,0,Ce,Ne,Y,pe),Q.unbindTexture()};let C1=L.createFramebuffer(),b1=L.createFramebuffer();this.copyTextureToTexture=function(R,W,J=null,ee=null,Y=0,pe=null){pe===null&&(Y!==0?(Oa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pe=Y,Y=0):pe=0);let Ce,Ne,ke,Ke,et,Ge,gt,kt,Yt,Ft=R.isCompressedTexture?R.mipmaps[pe]:R.image;if(J!==null)Ce=J.max.x-J.min.x,Ne=J.max.y-J.min.y,ke=J.isBox3?J.max.z-J.min.z:1,Ke=J.min.x,et=J.min.y,Ge=J.isBox3?J.min.z:0;else{let ui=Math.pow(2,-Y);Ce=Math.floor(Ft.width*ui),Ne=Math.floor(Ft.height*ui),R.isDataArrayTexture?ke=Ft.depth:R.isData3DTexture?ke=Math.floor(Ft.depth*ui):ke=1,Ke=0,et=0,Ge=0}ee!==null?(gt=ee.x,kt=ee.y,Yt=ee.z):(gt=0,kt=0,Yt=0);let Ut=be.convert(W.format),qe=be.convert(W.type),Gt;W.isData3DTexture?(Re.setTexture3D(W,0),Gt=L.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Re.setTexture2DArray(W,0),Gt=L.TEXTURE_2D_ARRAY):(Re.setTexture2D(W,0),Gt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,W.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,W.unpackAlignment);let wt=L.getParameter(L.UNPACK_ROW_LENGTH),jn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),ya=L.getParameter(L.UNPACK_SKIP_PIXELS),Jn=L.getParameter(L.UNPACK_SKIP_ROWS),Oo=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ft.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ft.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ke),L.pixelStorei(L.UNPACK_SKIP_ROWS,et),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ge);let Wt=R.isDataArrayTexture||R.isData3DTexture,ci=W.isDataArrayTexture||W.isData3DTexture;if(R.isDepthTexture){let ui=ye.get(R),In=ye.get(W),Gn=ye.get(ui.__renderTarget),Pf=ye.get(In.__renderTarget);Q.bindFramebuffer(L.READ_FRAMEBUFFER,Gn.__webglFramebuffer),Q.bindFramebuffer(L.DRAW_FRAMEBUFFER,Pf.__webglFramebuffer);for(let Cs=0;Cs<ke;Cs++)Wt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ye.get(R).__webglTexture,Y,Ge+Cs),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ye.get(W).__webglTexture,pe,Yt+Cs)),L.blitFramebuffer(Ke,et,Ce,Ne,gt,kt,Ce,Ne,L.DEPTH_BUFFER_BIT,L.NEAREST);Q.bindFramebuffer(L.READ_FRAMEBUFFER,null),Q.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(Y!==0||R.isRenderTargetTexture||ye.has(R)){let ui=ye.get(R),In=ye.get(W);Q.bindFramebuffer(L.READ_FRAMEBUFFER,C1),Q.bindFramebuffer(L.DRAW_FRAMEBUFFER,b1);for(let Gn=0;Gn<ke;Gn++)Wt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ui.__webglTexture,Y,Ge+Gn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ui.__webglTexture,Y),ci?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,In.__webglTexture,pe,Yt+Gn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,In.__webglTexture,pe),Y!==0?L.blitFramebuffer(Ke,et,Ce,Ne,gt,kt,Ce,Ne,L.COLOR_BUFFER_BIT,L.NEAREST):ci?L.copyTexSubImage3D(Gt,pe,gt,kt,Yt+Gn,Ke,et,Ce,Ne):L.copyTexSubImage2D(Gt,pe,gt,kt,Ke,et,Ce,Ne);Q.bindFramebuffer(L.READ_FRAMEBUFFER,null),Q.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else ci?R.isDataTexture||R.isData3DTexture?L.texSubImage3D(Gt,pe,gt,kt,Yt,Ce,Ne,ke,Ut,qe,Ft.data):W.isCompressedArrayTexture?L.compressedTexSubImage3D(Gt,pe,gt,kt,Yt,Ce,Ne,ke,Ut,Ft.data):L.texSubImage3D(Gt,pe,gt,kt,Yt,Ce,Ne,ke,Ut,qe,Ft):R.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,pe,gt,kt,Ce,Ne,Ut,qe,Ft.data):R.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,pe,gt,kt,Ft.width,Ft.height,Ut,Ft.data):L.texSubImage2D(L.TEXTURE_2D,pe,gt,kt,Ce,Ne,Ut,qe,Ft);L.pixelStorei(L.UNPACK_ROW_LENGTH,wt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,jn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ya),L.pixelStorei(L.UNPACK_SKIP_ROWS,Jn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Oo),pe===0&&W.generateMipmaps&&L.generateMipmap(Gt),Q.unbindTexture()},this.initRenderTarget=function(R){ye.get(R).__webglFramebuffer===void 0&&Re.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Re.setTextureCube(R,0):R.isData3DTexture?Re.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Re.setTexture2DArray(R,0):Re.setTexture2D(R,0),Q.unbindTexture()},this.resetState=function(){E=0,A=0,C=null,Q.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),n.unpackColorSpace=_t._getUnpackColorSpace()}};var ie=X,te=(t,e,n)=>Math.max(e,Math.min(t,n)),to=(t,e)=>(t%e+e)%e,Pr=(t,e,n,i)=>t+(e-t)*(1-Math.exp(-n*i)),xi=Math.PI*2,nt=480,vh=(t,e=0,n=0,i=0)=>t.p.clone().addScaledVector(t.r,e).addScaledVector(t.u,n).addScaledVector(t.f,i);var zt=140,Mt=nt-zt,Tt=8,yh=20,no=Math.PI*zt/2,En=2*Mt+no,Xn=4*En,qs=Math.PI*Tt/2;function lt(t,e){let n=Math.abs(t)-Mt,i=Math.abs(e)-Mt;return zt-(n<=0||i<=0?Math.max(n,i):Math.sqrt(n*n+i*i))}function zi(t,e){if(Math.abs(t)>Mt&&Math.abs(e)>Mt){let n=Math.atan2(t-Math.sign(t)*Mt,Math.sign(e)*Mt-e),i=n<0?n+Math.PI*2:n,r=Math.floor(i*2/Math.PI)%4;return r*En+2*Mt+(i-r*Math.PI/2)*zt}return Math.abs(t)>Math.abs(e)?t>0?En+Mt+e:3*En+Mt-e:e>0?2*En+Mt-t:Mt+t}function Bt(t){let e=to(t,Xn),n=Math.floor(e/En),i=e-n*En,r=i>=2*Mt,s=Math.PI/2*n,a=Math.sin(s),o=Math.cos(s),l=s+(r?(i-2*Mt)/zt:0),c=-Math.sin(l),h=Math.cos(l),f=r?Mt:i-Mt;return{x:f*o+Mt*a-c*zt,z:f*a-Mt*o-h*zt,dx:c,dz:h,bend:r,q:n}}function $d(t){let e=te(t/Tt,0,Math.PI/2),n=Math.sin(e),i=Math.cos(e);return{inset:Tt*(1-n),y:Tt*(1-i)+Math.max(t-qs,0),s:n,c:i}}function Lg(t,e,n=0){let i=Bt(t),r=$d(e);return new ie(i.x+(r.inset+n*r.s)*i.dx,r.y+n*r.c,i.z+(r.inset+n*r.s)*i.dz)}function _h(t){let e=te(Tt-t,0,Tt);return Tt-Math.sqrt(Math.max(0,Tt*Tt-e*e))}function Dg(t,e){let n=lt(t.x,t.z);if(n>=e)return;let i=Bt(zi(t.x,t.z));t.x+=i.dx*(e-n),t.z+=i.dz*(e-n)}var GR=[nt-Tt-15,70-Mt,.34];var yn=17,qn=16,bl=74,YR=[0,qn,2*qn],ji={inner:186,outer:300},kr=ji.inner-bl,un={x0:-84,x1:-30,near:212,far:274},Ys=24,zg=[],Zs=0,Ug=0;var Cl=[],jd=[],Yn=(t,e,n)=>{for(let i=0;i<t;i++)[e,n]=[-n,e];return[e,n]};function Jd(t,e,n,i,r,s,a,o){let l=-r,c=i,h=bl,f={id:t,dx:i,dz:r,nx:l,nz:c,span:h,low:Math.min(s,a),high:Math.max(s,a),...o,s:(p,v)=>(p-e)*i+(v-n)*r,w:(p,v)=>(p-e)*l+(v-n)*c,point:(p,v=0,_=0)=>new ie(e+i*p+l*v,_,n+r*p+c*v),heightAt:p=>{let v=te(p/h,0,1);return s+(a-s)*v*v*(3-2*v)}},d=f.point(0),u=f.point(h),m=Math.abs(l)*yn,x=Math.abs(c)*yn,g={road:f,code:"RAMP",h:s,end:a,axis:"d",a:0,b:h,solid:!0,x0:Math.min(d.x,u.x)-m,x1:Math.max(d.x,u.x)+m,z0:Math.min(d.z,u.z)-x,z1:Math.max(d.z,u.z)+x,contains(p,v){if(p<this.x0-1e-4||p>this.x1+1e-4||v<this.z0-1e-4||v>this.z1+1e-4)return!1;let _=f.s(p,v);return _>=-1e-5&&_<=h+1e-5&&Math.abs(f.w(p,v))<=yn+1e-5},height:(p,v)=>f.heightAt(f.s(p,v)),up(p,v){let _=te(f.s(p,v)/h,0,1),y=(s-a)*6*_*(1-_)/h;return new ie(i*y,1,r*y).normalize()},separation(p,v,_){let y=f.w(p,v),M=Math.sign(y);return Math.abs(y)>yn?[l*M,c*M,yn-M*f.w(_.x,_.z)]:[0,0,0]},point(p,v,_=0){let y=f.point(v,p);return y.y=f.heightAt(v)+_,y}};return f.parts=[g],f}var io=S(["\u5317","\u4E1C","\u5357","\u897F"],["N","E","S","W"]);for(let t=0;t<4;t++){let e=(r,s,a,o,l)=>{let[c,h]=Yn(t,r,s),[f,d]=Yn(t,0,1),u=Jd(Cl.length+1,c,h,f,d,a,o,{side:t,...l});jd.push(...u.parts),Cl.push(u)},{inner:n,outer:i}=ji;for(let r of[-110,110])e(r,-i-bl,0,qn,{kind:"climb",label:S("\u767B\u53F0\u5761 ","Lift ")+io[t],sign:S("\u767B\u53F0\u5761   /   ","LIFT   /   ")+io[t]+(r<0?"1":"2")});e(0,-n,qn,2*qn,{kind:"bridge",label:S("\u738B\u5EA7\u5F15\u6865 ","Crown ")+io[t],sign:S("\u738B\u5EA7   /   ","CROWN   /   ")+io[t]}),e(60,-n,qn,0,{kind:"drop",label:S("\u5185\u5EAD\u5761 ","Court ")+io[t],sign:S("\u5185\u5EAD   /   ","COURT   /   ")+io[t]})}function Qd(t){return t.flatMap(e=>[1,-1].map(n=>{let i=n===1?0:e.span,r=e.point(i),s=e.heightAt(i);return{road:e,dir:n,x:r.x,z:r.z,y:s,fx:n*e.dx,fz:n*e.dz,up:s===e.low}}))}var cs=Qd(Cl);function Ks(t){let e=t|0;return()=>(e=Math.imul(e,1664525)+1013904223|0,(e>>>0)/4294967296)}var Ui=[S("\u8F66\u961F\u6218","Team Battle"),S("\u5355\u8F66\u7A81\u56F4","Breakout"),S("\u81EA\u7531\u751F\u5B58","Free-for-All")],Ng=["#ff521e","#19eaff","#f141a9","#a77bff"],Fg=[S("\u4F60","YOU"),"NOVA","KITE","ONYX","FENN","YUKI","RAI","VALE","ARC","LUX","ECHO","LYNX","SOL","IVY","RUNE","ZEN"],Lr=["#ff521e","#29f6ff","#d080ff","#eaff41","#ff428e","#538bff","#ffbf27","#25fd91","#a1b5ff","#ff8080","#4ef2c6","#fe85df","#ffe07a","#7dffb0","#b88cff","#ff9b5c"];function Og(t,e){let n=Ks(e*43367+45);if(t===1){let i=n()<.5?1:-1,r=(n()<.5?1:-1)*(74+n()*36),s=[[-146*i,r,i*Math.PI/2]],a=[];for(let o of[-145,-95,-48,0,48,95,145])for(let l of[-135,-88,-43,0,43,88,135])Math.abs(o)<20&&Math.abs(l)>122||Math.hypot(o+146*i,l-r)<57||a.push([o,l]);for(;s.length<5;){let o=Math.floor(n()*a.length),[l,c]=a.splice(o,1)[0],h=Math.atan2(-78*i-l,c-r);Math.abs(l)>136&&Math.abs(c)===43&&(h=-Math.sign(l)*Math.PI/2),s.push([l,c,h])}return s}return[[-146,90,1.571],[-146,43,1.571],[-146,2,1.571],[-146,128,1.31],[146,89,-1.571],[146,43,-1.571],[146,4,-1.571],[146,-43,-1.571],[-90,-145,Math.PI],[-44,-145,Math.PI],[0,-149,Math.PI],[68,-145,Math.PI]]}var Bg=(t,e)=>t===1?+(e>0):t>=2?e:Math.floor(e/4);var ro=[];function wh(t,e,n,i,r,s,a=!0,o=ro){let l={code:t,x0:e,x1:n,z0:i,z1:r,h:s,end:s,axis:"",solid:a,contains(c,h){return c>=e-1e-5&&c<=n+1e-5&&h>=i-1e-5&&h<=r+1e-5},height:()=>s,up:()=>new ie(0,1,0)};return o.push(l),l}var Wg=wh("BASE",-nt,nt,-nt,nt,0,!1);function Mh(t,e,n,i,r,s,a){let o=Yn(e,n,r),l=Yn(e,i,s),c=wh(t,Math.min(o[0],l[0]),Math.max(o[0],l[0]),Math.min(o[1],l[1]),Math.max(o[1],l[1]),a);return c.side=e,c}function Xg(t,e,[n,i,r,s],[a,o,l,c],h){return[Mh(t,e,n,a,r,s,h),Mh(t,e,o,i,r,s,h),Mh(t,e,a,o,r,l,h),Mh(t,e,a,o,c,s,h)]}var r2=[];for(let t=0;t<4;t++){let{inner:e,outer:n}=ji,i=t%2===0?n:e;r2.push(...Xg("TERRACE",t,[-i,i,-n,-e],[un.x0,un.x1,-un.far,-un.near],qn))}var tI=Xg("CROWN",0,[-kr,kr,-kr,kr],[-Ys,Ys,-Ys,Ys],2*qn);ro.push(...jd);var Th=[],Eh=[],tp=[],np=[];wh("BASE",-nt,nt,-nt,nt,-qn,!1,Th);var ip=wh("STREET",-nt,nt,-nt,nt,0,!0,Th);ip.cuts=Eh;ip.contains=(t,e)=>Math.abs(t)<=nt&&Math.abs(e)<=nt&&!Eh.some(n=>t>n.x0&&t<n.x1&&e>n.z0&&e<n.z1);ip.separation=(t,e,n)=>{let i=Eh.find(r=>t>r.x0&&t<r.x1&&e>r.z0&&e<r.z1);return i?n.x<=i.x0?[1,0,i.x0-n.x]:n.x>=i.x1?[-1,0,n.x-i.x1]:n.z<=i.z0?[0,1,i.z0-n.z]:n.z>=i.z1?[0,-1,n.z-i.z1]:[0,0,0]:[0,0,0]};for(let t=0;t<4;t++){let e=(n,i,r,s,a=!1)=>{let[o,l]=Yn(t,n,i),[c,h]=t%2?[s,r]:[r,s];Eh.push({x0:o-c,x1:o+c,z0:l-h,z1:l+h,shaft:a}),np.push([o,l])};e(-42,-168,26,28,!0);for(let[n,i,r]of[[94,-257,0],[-240,-250,1]]){e(n,i,r?115:yn,r?yn:115);for(let a of[-1,1]){let[o,l]=Yn(t,n,i),[c,h]=Yn(t,r?a:0,r?0:a),f=tp.length+1,d=String(f).padStart(2,"0"),u=Jd(f,o+c*115,l+h*115,-c,-h,0,-qn,{side:t,kind:"tunnel",label:S("\u901A\u9053 ","Link ")+d,sign:S("\u5730\u9762  /  ","OUT  /  ")+d});tp.push(u),Th.push(...u.parts);let m=u.point(bl+10);np.push([m.x,m.z])}}}var s2=[[0,0],...[0,1,2,3].map(t=>Yn(t,(un.x0+un.x1)/2,-(un.near+un.far)/2))];function a2(t){let n=Math.ceil(2*nt/32),i=s=>Math.floor((s+nt)/32),r=Array.from({length:n*n},()=>[]);for(let s of t){let a=Math.max(0,i(s.x0-2.001)),o=Math.min(n-1,i(s.x1+2.001)),l=Math.max(0,i(s.z0-2.001)),c=Math.min(n-1,i(s.z1+2.001));for(let h=a;h<=o;h++)for(let f=l;f<=c;f++)r[h+n*f].push(s)}return(s,a)=>{let o=i(s),l=i(a);return o>=0&&o<n&&l>=0&&l<n?r[o+n*l]:t}}function ep(t,e,n,i,r=[],s=Cl.filter(a=>i.includes(a.parts[0]))){let a=i[0].h;return[t,{id:t,name:e,description:n,depths:i,nearby:a2(i),skyways:s,mouths:Qd(s),cuts:i.find(o=>o.cuts)?.cuts??[],base:a,drops:r,top:(Math.max(...i.map(o=>Math.max(o.h,o.end)))-a)/qn}]}var Dn=new Map([ep(1,S("\u6DF1\u7A7A\u67A2\u7EBD","Deep Space Nexus"),S("\u4E09\u5C42 \xB7 16 \u6761\u5761\u9053\uFF0C\u7A7F\u8FC7\u5929\u4E95\u98DE\u964D\u622A\u51FB","3 levels \xB7 16 ramps and five drop shafts"),ro,s2),ep(2,S("\u6C89\u57CE\u96A7\u9053","Sunken City"),S("\u5730\u9762\u4E0E\u5730\u4E0B \xB7 16 \u6761\u53CC\u5411\u5761\u9053\uFF0C4 \u5904\u7AD6\u4E95\u53EF\u98DE\u964D\u622A\u51FB","Street and below \xB7 16 two-way ramps and four drop shafts"),Th,np,tp),ep(3,S("\u6781\u591C\u5E73\u539F","Polar Night"),S("\u5355\u5C42 \xB7 \u6CA1\u6709\u5761\u9053\uFF0C\u9760\u5149\u5899\u548C\u5916\u5708\u8D34\u58C1\u7A81\u56F4","Flat arena \xB7 Dodge trails and ride the rim"),[Wg])]);function Ah(t,e,n,i=ro){let r=null,s=-1/0;for(let a of i){if(t<a.x0-1e-4||t>a.x1+1e-4||e<a.z0-1e-4||e>a.z1+1e-4||!a.contains(t,e))continue;let o=a.height(t,e);o<=n+1e-5&&o>s&&(r=a,s=o)}return r||i[0]||Wg}var qg=Math.PI/2,Sh=(t,e,n)=>{let[i,r]=Yn(t,e,n);return[i,r,qg+t*Math.PI/2,0]},Vg=[0,1,2,3].flatMap(t=>[Sh(t,-220,-418),Sh(t,170,-418),Sh(t,-100,-60)]);function Hg(t){return[0,1,2,3].map(e=>{let[n,i]=Yn(t,-e*3,-418+(e-1.5)*12);return[n,i,qg+t*Math.PI/2,0]})}function Gg(t,e){for(let n=t.length-1;n>0;n--){let i=Math.floor(e()*(n+1));[t[n],t[i]]=[t[i],t[n]]}return t}function Yg(t,e,n=!1){let i=Ks(e*43367+45),r=Gg([0,1,2,3],i);if(t===0)return r.flatMap(Hg);if(t===1&&!n){let a=Sh(Math.floor(i()*4),-100,-60),o=r.map(l=>{let[c,h]=Yn(l,-70+Math.floor(i()*101),-230-Math.floor(i()*66));return[c,h,Math.atan2(a[0]-c,h-a[1]),0]});return[a,...o]}let s=Gg(Vg.map(a=>[...a]),i);if(t===1){let a=r[0],o=Vg.filter((l,c)=>Math.floor(c/3)!==a);return[[...o[Math.floor(i()*o.length)]],...Hg(a)]}return s}var{sign:o2,sin:Ch,cos:bh,atan2:rp,max:Rh,sqrt:Zg}=Math,sp=40;function Kg(t){let e=t.bank,n=Bt(e.s),i=$d(e.l);e.dx=n.dx,e.dz=n.dz,e.tx=n.dz*e.dir,e.tz=-n.dx*e.dir,e.bend=n.bend,e.roll=i.s,e.up=i.c,e.inset=i.inset;let r=Zg(Rh(0,t.speed*t.speed-e.climb*e.climb));e.vx=r*e.tx-n.dx*i.c*e.climb,e.vz=r*e.tz-n.dz*i.c*e.climb,t.x=n.x+n.dx*i.inset,t.z=n.z+n.dz*i.inset,t.y=i.y,t.yaw=rp(e.vx,-e.vz),t.vy=i.s*e.climb,t.vh=0,t.h=t.y,t.top=Rh(t.top,t.y)}function $g(t,e){if(t.air||t.y>.5||t.y<-.01||t.bankLock>0||t.deck.axis||t.speed<sp)return!1;let n=lt(t.x,t.z);if(n>Tt||n<-.01)return!1;let i=zi(t.x,t.z),r=Bt(i),s=Ch(t.yaw),a=-bh(t.yaw),o=-(r.dx*s+r.dz*a);if(o<.012||o>.82)return!1;let l=o2(s*r.dz-a*r.dx)||1;return t.bank={s:i,l:Tt*Math.asin(te((Tt-n)/Tt,0,1)),dir:l,age:0,climb:te(t.speed*o,5.5,26),travel:0},t.turn=0,t.lean*=.5,Kg(t),t.i||e(S("\u8D34\u58C1\u75BE\u884C","Wall ride"),"pass"),!0}function jg(t){let e=t.bank;return new ie(e.dx*e.roll,e.up,e.dz*e.roll)}function ap(t,e,n){if(t.bank)return;let i=lt(t.x,t.z);if(i>Tt)return;let r=_h(t.y)+.24;if(i>r)return;let s=Bt(zi(t.x,t.z)),a=Ch(t.yaw),o=-bh(t.yaw),l=-(s.dx*a+s.dz*o);if(i<-.01||l>.82){n(t,null,S("\u6B63\u649E\u5916\u5899","Hit the outer wall"));return}let c=r-i+.05;t.x+=s.dx*c,t.z+=s.dz*c,l>0&&(t.yaw=rp(a+s.dx*(l+.17),-o-s.dz*(l+.17)),t.turn*=.16,t.cool<=0&&(t.impact=.22,t.cool=.2,t.spark=new ie(t.x,t.y+.24,t.z),t.impactDir=new ie(s.dx,0,s.dz),e(t.i?"":S("\u6CBF\u5899\u6ED1\u5F00","Glanced off the wall"),"graze",t)))}function Jg(t,e,n,i){let r=t.bank,s=-(n.steer||0)*r.dir,a=n.jump&&t.energy>=.32&&t.jumpLock<=0,o=r.age>.19&&s<-.55;if(a||o||t.speed<34){a&&(t.energy-=.32,t.jumpLock=6,t.takeoff={time:t.clock,x:t.x,y:t.y,z:t.z,dive:!0});let d=a?.7:o?.59:.41;return t.yaw=rp(r.tx*bh(d)+r.dx*Ch(d),-r.tz*bh(d)-r.dz*Ch(d)),t.x+=r.dx*.34,t.z+=r.dz*.34,t.vy=a?10:te(t.vy,-7,4),t.releaseTilt=r.dir*Math.asin(r.roll),t.releaseTime=0,t.air=!0,t.bank=null,t.bankLock=.6,t.turn=0,t.i||i(a?S("\u8E6C\u58C1\u8DC3\u51FA","Wall jump"):S("\u8131\u79BB\u5899\u9762","Off the wall"),a?"pad":"land"),!1}r.age+=e;let l=te((t.speed-36)/9,0,1),c=qs+1.6+7.6*Rh(0,s)+te((t.speed-45)*.13,0,1.55),h=te((c-r.l)*2.5,-11,15.3);r.climb=Pr(r.climb,l*h-(1-l)*8,5,e),r.l=te(r.l+r.climb*e,0,qs+yh-Tt-2.3);let f=e*Zg(Rh(0,t.speed*t.speed-r.climb*r.climb));return r.s=to(r.s+f*r.dir*(r.bend?zt/(zt-r.inset):1),Xn),r.travel+=f,Kg(t),r.l<=0&&r.climb<0&&(t.bank=null,t.bankLock=.36,t.turn=0,t.vy=0),!0}var{abs:so,min:nx,max:ao,sin:Qg,cos:ex,sqrt:Rl}=Math,tx=[[1.24,.586,.56,.214,.58],[-1.22,.655,.635,.248,.647],[.89,1.08,.56,.391,.32],[-1.31,1.34,.57,.34,.19],[-.55,.76,.58,.5,.5],[.23,.86,.54,.52,.57],[-.36,1.44,.55,.36,.33],[.4,1.76,.36,.285,.299]];function oo(t){let e=t.parts??(t.parts=tx.map(()=>({}))),n=te(t.vh*.016,-.19,.22),i=t.lean+(t.sway||0),r=ex(i),s=Qg(i),a=ex(n),o=Qg(n);for(let l=0;l<e.length;l++){let c=tx[l],h=e[l],f=c[1]*r,d=c[0]*a-f*o,u=a*f+c[0]*o+.095*(1-r)-(t.landing||0)*.05,m=c[1]*s;if(h.x=t.x+d*t.f.x+u*t.u.x+m*t.r.x,h.y=t.y+d*t.f.y+u*t.u.y+m*t.r.y,h.z=t.z+d*t.f.z+u*t.u.z+m*t.r.z,h.f=c[2],h.r=c[3],h.h=c[4],t.bank||t.air&&t.releaseTilt){let x=1-t.u.y**2;h.h=Rl(c[4]**2*(1-x)+c[3]**2*x),h.r=Rl(c[3]**2*(1-x)+c[4]**2*x)}}return e}function Il(t,e,n,i,r,s){let a=ao(r-t.y,t.y-s,0),o=e.air?.065:.012;if(a>=t.h-o)return 0;let l=so(e.f.x*n+e.f.z*i),c=Rl(ao(0,t.r*t.r+(t.f*t.f-t.r*t.r)*l*l));return ao(0,(c+.03)*Rl(1-(a/t.h)**2)-o)}function op(t,e,n){t.rollRate=te((t.rollRate||0)+e*n*10,-13,13),t.stress=te((t.stress||0)+n,0,1.5),t.impact=ao(t.impact,nx(1,n*.94))}function ix(t,e){t.stress=ao(0,(t.stress||0)-e*.63),t.sway=t.sway||0,t.rollRate=((t.rollRate||0)-e*t.sway*132)*Math.exp(-e*5.9),t.sway=te(t.sway+e*t.rollRate,-.85,.85)}function rx(t,e,n,i,r,s){if(so(t.y-e.y)>2.38||so(t.x-e.x)>4.4||so(t.z-e.z)>4.4)return;let a=oo(t),o=oo(e),l=0,c=0,h=0,f=0,d=0,u=0;for(let p of a)for(let v of o){let _=p.x-v.x,y=p.z-v.z,M=so(p.y-v.y),E=p.h+v.h-.06;if(M>=E||_*_+y*y>1.75)continue;let A=Math.hypot(_,y),C=A?_/A:1,T=A?y/A:0,w=(Il(p,t,C,T,p.y,p.y)+Il(v,e,C,T,v.y,v.y))*Rl(1-(M/E)**2)-A;w>l&&(l=w,c=C,h=T,f=(p.x+v.x)*.5,d=(p.y+v.y)*.5,u=(p.z+v.z)*.5)}if(!l)return;let m=ao(0,(e.f.x*e.speed-t.f.x*t.speed)*c+(e.f.z*e.speed-t.f.z*t.speed)*h),x=new ie(f,d,u),g=m*.58;for(let[p,v,_]of[[t,1,e],[e,-1,t]]){let y=c*p.r.x+h*p.r.z;p.bank||(p.x+=v*c*(l+.018)*.5,p.z+=v*h*(l+.018)*.5);let M=p.f.x*p.speed+c*v*g,E=p.f.z*p.speed+h*v*g,A=Math.atan2(M*p.r.x+E*p.r.z,M*p.f.x+E*p.f.z);if(p.bank||(p.yaw+=te(A,-.38,.38)),p.speed=te(Math.hypot(M,E),r,nx(s,p.speed+3)),m<2.5||p.bodyLock>0)continue;p.bodyLock=.2;let C=m*(.0125+.012*so(y))*(p.air?1.12:1);op(p,Math.sign(v*y)||v,C),p.spark=x.clone(),p.impactDir=new ie(c*v,0,h*v),p.stress>=1?(p.fall={side:Math.sign(y*v)||v,point:x.clone()},i(p,_,S("\u8F66\u8EAB\u91CD\u649E \xB7 \u5931\u8861\u6454\u8F66","Heavy hit \xB7 Lost balance"))):n(p.i?"":C>.53?S("\u5931\u8861\u3000\xB7\u3000\u7A33\u4F4F\u65B9\u5411","Unsteady \xB7 Ease off steering"):S("\u8F66\u8EAB\u78B0\u649E","Collision"),"bump",p)}}function vi(t){let e=Math.max(.14,.34-t.jumpLock*.088);return t.boost?t.energy>e:!(t.clock<t.boostAfter)&&t.energy>=e+.17}function $s(t,e,n,i,r){let s=e?25:n?57:i?45:36,a=e?11.5:n?4.7:i?3.2:2.4;return Math.max(25,s+(Math.max(25,t)-s)*Math.exp(-a*r))}function zn(t,e,n){if(e)return .69;let i=n>0?.43*Math.max(0,1-n/.32):0;return Math.max(1.72,2.42+(45-t)*.048)+i}var An=[],It=3.25,l2=6,Nn=7;function Ni(t,e,n,i,r,s,a="",o=s){let l=n-e,c=r-i,h=(u,m)=>a==="x"?(u-e)/l:a==="z"?(m-i)/c:0;function f(u,m){let x=te(h(u,m),0,1);return s+(o-s)*x*x*(3-2*x)}let d={code:t,x0:e,x1:n,z0:i,z1:r,h:s,end:o,axis:a,height:f,sample:h,contains:(u,m)=>u>=e-1e-5&&u<=n+1e-5&&m>=i-1e-5&&m<=r+1e-5,up(u,m){let x=te(h(u,m),0,1),g=6*x*(1-x)*(s-o);return new ie(a==="x"?g/l:0,1,a==="z"?g/c:0).normalize()}};return An.push(d),d}var Pl=Ni("BASE",-156,156,-156,156,0);for(let t of[-43,43])Ni("LINK",-90,90,t-16,t+16,13),Ni("R1",-135,-90,t-16,t+16,0,"x",13),Ni("R1",90,135,t-16,t+16,13,"x",0);Ni("WEST",-90,-58,-27,27,13);Ni("EAST",58,90,-27,27,13);Ni("R2",-58,-20,-14,14,13,"x",26);Ni("R2",20,58,-14,14,26,"x",13);Ni("CROWN",-20,20,-76,76,26);Ni("R3",-20,20,76,138,26,"z",0);Ni("R3",-20,20,-138,-76,0,"z",26);function c2(t,e,n){let i=Pl,r=0;for(let s=1;s<An.length;s++){let a=An[s];if(!a.contains(t,e))continue;let o=a.height(t,e);o>r&&o<=n&&(i=a,r=o)}return i}var lx=t=>t<6.5?0:t<19.5?1:2;function cp(t,e,n){for(let i of An){if(!i.axis||!i.contains(t,e))continue;let r=i.height(t,e)-n;if(r>.6&&r<3.36)return i}return null}function cx(t,e=[0,150,0,0]){let[n,i,r,s=0]=e;Object.assign(t,{x:n,z:i,yaw:r,y:s,deck:Pl,air:!1,vy:0,slide:0,landing:0,distance:0,grind:0,jumpLock:0,stun:0,brakeTime:0,stress:0,sway:0,rollRate:0,bank:null,bankLock:0,releaseTilt:0,releaseTime:0,bodyLock:0,decision:0,top:0,plan:null,climbs:0}),Dr(t)}function Dr(t){let e=t.bank?jg(t):t.air?new ie(0,1,0):t.deck.up(t.x,t.z);t.p.set(t.x,t.y,t.z),t.u.copy(e);let n=Math.sin(t.yaw),i=-Math.cos(t.yaw);if(t.bank?t.f.set(t.bank.vx,t.vy,t.bank.vz).normalize():t.f.set(n,-(e.x*n+e.z*i)/e.y,i).normalize(),t.air&&t.releaseTilt){let r=te(t.releaseTime/.34,0,1);t.u.applyAxisAngle(t.f,t.releaseTilt*(1-r*r*(3-2*r)))}t.r.crossVectors(t.f,t.u).normalize()}function Fn(t,e,n,i){return t.district?Ah(e,n,i,lo(t,e,n)):c2(e,n,i)}function u2(t){return t.district?t.layout?.depths??ro:An}function lo(t,e,n){return t.district&&t.layout?.nearby?t.layout.nearby(e,n):u2(t)}function up(t,e,n,i){let r=1/0;for(let s of lo(t,e,n)){if(s.solid===!1||s===Pl||Math.max(s.end,s.h)<=i+.57||!s.contains(e,n))continue;let a=s.height(e,n);a>i+.57&&(r=Math.min(r,a-1.15))}return r}function h2(t,e,n,i){let r=t.deck,s=t.y,a=Fn(t,t.x,t.z,s+(t.air?.015:.56)),o=a.height(t.x,t.z);!t.air&&o<s-.58&&(t.air=!0,t.vy=te(t.vy,-7,8)),t.air&&(t.vy-=26*e,t.y+=t.vy*e);for(let l of lo(t,t.x,t.z)){if(l===Pl||!l.contains(t.x,t.z))continue;let c=l.height(t.x,t.z),h=l.contains(t.p.x,t.p.z),f=h?l.height(t.p.x,t.p.z):c;if((h&&s>=f-.005||!h&&t.vy<=0&&s>=c-.18)&&c>=t.y&&c>=o&&t.air&&(a=l,o=c,t.vy=Math.min(t.vy,0)),l.solid===!1||l===a&&!t.air)continue;let d=c-3.36;if(s<=f-3.36+.005&&t.y>d&&c>o+.57&&t.air)t.y=Math.max(o,d),t.vy=-Math.abs(t.vy)*.21,t.impact=.34,t.spark=new ie(t.x,c-1.15,t.z),t.cool<=0&&(t.cool=.2,n(t.i?"":S("\u89E6\u78B0\u6865\u5E95","Hit the underside"),"ceiling",t));else if(c>t.y+(t.air?.015:.56)&&t.y>d+.002&&c>o+.56){if(h&&t.air&&s>=f-.005)continue;if(t.air&&t.vy<=0&&!h){t.x=t.p.x,t.z=t.p.z,t.speed*=.97,t.impact=.34,t.spark=new ie(t.x,t.y,t.z),t.cool<=0&&(t.cool=.2,n(t.i?"":S("\u64E6\u8FC7\u5E73\u53F0\u8FB9\u6CBF","Grazed the deck"),"ceiling",t));continue}if(i){i(t,null,S("\u649E\u4E0A\u6865\u6881\u4FA7\u58C1","Hit the bridge"));return}}}t.air&&t.y<=o+.001&&t.vy<=0&&(t.landing=te(-t.vy/26,0,1),t.air=!1,t.vy=0,t.i||n("","land")),t.air||(t.y=o,t.vy=(o-s)/e,t.deck=a,r!==t.deck&&t.deck.axis&&t.climbs++),t.top=Math.max(t.top,t.y),t.h=t.air?Math.max(0,t.y-o):0,t.vh=t.air?t.vy:0}var Ji=(t,e)=>Math.floor(t/7)+256*Math.floor(e/7);function Ih(t,e){let n=t.trail;for(;n.length&&(e-n[0].age>Nn||n.length>870);)n.shift();!t.alive&&t.flare&&e-t.deadAt>.43&&(t.flare=null)}function f2(t,e,n){let i=t.trail,r=t.p.clone();r.addScaledVector(t.f,-1.62),r.cap=te(up(t,r.x,r.z,r.y)-r.y-.04,0,It),(t.bank||t.air&&t.releaseTilt)&&(r.normal=t.u.clone()),r.age=e,r.d=t.distance;let s=i.length<2||i[i.length-2].distanceToSquared(r)>1.21;if(s?i.push(r):i[i.length-1]=r,Ih(t,e),i.length<2||!n)return;let a=i[i.length-2];if(s){a.rider=t;let o=a.normal||r.normal?8:5.8;for(let l=Math.floor((a.x-o)/7);l<=Math.floor((a.x+o)/7);l++)for(let c=Math.floor((a.z-o)/7);c<=Math.floor((a.z+o)/7);c++){let h=l+256*c,f=n.get(h);f||(f=[],n.set(h,f)),f.push(a)}}a.to=r,a.dx=r.x-a.x,a.dz=r.z-a.z,a.inv=1/(a.dx*a.dx+a.dz*a.dz+1e-6)}var Qi=t=>te(.43+t*.16,.43,1);function ux(t){t.alive=!1,t.shine=null,t.near=!1,t.grind=0}var sx=new ie(0,1,0),hx=new ie,hp=new ie,fp=new ie,fx=new ie,yi=new ie,Un=new ie,lp=new fi(hx,fp,hp),dx=new fi(hp,fp,fx);function px(t,e,n,i){let r=t.normal||sx,s=e.normal||sx;hx.copy(t).addScaledVector(r,.034),hp.copy(e).addScaledVector(s,.034),fp.copy(t).addScaledVector(r,n),fx.copy(e).addScaledVector(s,i)}function d2(t,e,n,i,r,s,a,o){if(Math.abs(t.y-n.y)>6)return null;px(n,i,r,s);let l=null;for(let c of a)for(let h of[lp,dx]){h.closestPointToPoint(c,yi);let f=Un.subVectors(c,yi).length();if(f<3.1&&e!==t&&(t.near=!0),f<4.5&&(!t.shine||f<t.shine.d)&&(t.shine={d:f,owner:e,at:yi.clone()}),f>.8)continue;f>1e-5?Un.multiplyScalar(1/f):(h.getNormal(Un),Un.dot(t.f)>0&&Un.negate());let{x:d,y:u,z:m}=Un,x=Math.hypot(d,m),g=x>1e-5?Il(c,t,d/x,m/x,c.y,c.y):0,p=Math.hypot(g*x,u*(c.h-(t.air?.065:.012)))-f;if(p<=o)continue;let v=-Un.dot(t.f)-(t.air?u*t.vy/Math.max(1,t.speed):0);o=p,l={owner:e,y:n.y,impactY:yi.y,age:n.age,nx:d,ny:u,nz:m,into:v,x:yi.x,z:yi.z,depth:o}}return l}function kl(t,e,n,i,r,s){if(!t.alive)return;let a=oo(t),o=Math.sin(t.yaw),l=-Math.cos(t.yaw),c=e?.trail,h=null,f=0;for(let y=s?s.length:c.length-1;y>0;y--){let M=s?s[y-1]:c[y-1],E=s?M.to:c[y];if(s&&(e=M.rider,c=e.trail,!c.length||M.age<c[0].age)||(e===t||e===t.simulation)&&t.distance-M.d<5.4||Math.abs(t.x-M.x)>(M.normal||E.normal?7.9:5.6)||Math.abs(t.z-M.z)>(M.normal||E.normal?7.9:5.6))continue;let A=E.x-M.x,C=E.z-M.z,T=A*A+C*C;if(T<1e-7)continue;let w=Math.sqrt(T),k=c[c.length-1].d,U=Math.min(M.cap??It,It*Qi(k-M.d)),N=Math.min(E.cap??It,It*Qi(k-E.d));if(M.normal||E.normal){let V=d2(t,e,M,E,U,N,a,f);V&&(f=V.depth,h=V);continue}for(let V of a){let O=V.x-M.x,D=V.z-M.z,I=te((O*A+D*C)/T,0,1),F=O-I*A,Z=D-I*C,se=M.y+(E.y-M.y)*I+.034,ae=M.y+(E.y-M.y)*I+U+(N-U)*I;if(V.y-V.h>=ae||V.y+V.h<=se||ae<se+.04)continue;let ge=Math.sqrt(F*F+Z*Z);if(ge<3.1&&e!==t&&(t.near=!0),ge<4.5&&(!t.shine||ge<t.shine.d)&&(t.shine={d:ge,owner:e,at:new ie(M.x+A*I,(ae+se)*.5,M.z+C*I)}),ge>.8)continue;let Ue=-C/w,_e=A/w;Ue*F+_e*Z<0&&(Ue=-Ue,_e=-_e),(I===0&&M===c[0]||I===1&&E===c[c.length-1])&&ge>.001&&Math.abs(o*Ue+l*_e)>.535&&(Ue=F/ge,_e=Z/ge);let $=Il(V,t,Ue,_e,se,ae)-ge;if($<=f)continue;let B=-(o*Ue+l*_e);f=$,h={owner:e,y:se-.034,impactY:te(V.y,se,ae),age:M.age+(E.age-M.age)*I,nx:Ue,nz:_e,into:B,x:M.x+A*I,z:M.z+C*I}}}if(!h)return;e=h.owner;let{nx:d,nz:u,into:m,x,z:g,impactY:p}=h;if(m>.535&&m*t.speed>7.5)return mx(t,h,r);t.spark=new ie(x,p,g),t.impactDir=new ie(d,h.ny||0,u),t.simulation||(e.flare={at:t.spark.clone(),remaining:.44,power:.9});let _=Math.max(0,m)*1.09;_>0&&(t.bank||(t.yaw=Math.atan2(o+d*_,-l-u*_)),t.turn*=.24,t.speed=Math.max(25,t.speed*Math.sqrt(Math.max(0,1-m*m))*.996)),t.bank||(t.x+=d*(f+.032),t.z+=u*(f+.032)),t.grind=.22,t.near=!0,t.cool<=0&&(t.cool=.093,m>.09&&op(t,Math.sign(d*t.r.x+u*t.r.z)||1,Math.min(.18,m*.36)),i(t.i?"":S("\u4FA7\u64E6  \xB7  \u6ED1\u79BB","Glanced off"),"graze",t)),Dr(t)}function mx(t,e,n){let{owner:i,x:r,impactY:s,z:a,nx:o,ny:l,nz:c}=e;t.spark=new ie(r,s,a),t.impactDir=new ie(o,l||0,c),t.simulation||(i.flare={at:t.spark.clone(),remaining:.44,power:2.45}),t.strike={...e,owner:i.i},t.impact=1,n(t,i)}var us=new Va,ax=new ie;function p2(t,e){let n=t.wallStart;if(!n||!e)return null;ax.copy(t.p).addScaledVector(t.u,.85),us.origin.copy(n),us.direction.subVectors(ax,n);let i=us.direction.length();if(!i)return null;us.direction.multiplyScalar(1/i);let r=i,s=null;for(let a of e){let o=a.rider,l=o.trail,c=a.to;if(!l.length||a.age<l[0].age||o===t&&t.distance-a.d<5.4)continue;let h=i+(a.normal||c.normal?It:0);if(Math.abs(a.x-n.x)>h+Math.abs(a.dx)||Math.abs(a.z-n.z)>h+Math.abs(a.dz)||Math.abs(a.y-n.y)>i+It+Math.abs(c.y-a.y))continue;let f=l.at(-1).d,d=Math.min(a.cap??It,It*Qi(f-a.d)),u=Math.min(c.cap??It,It*Qi(f-c.d));if(!(Math.max(d,u)<.074)){px(a,c,d,u);for(let m of[lp,dx]){if(!us.intersectTriangle(m.a,m.b,m.c,!1,yi))continue;let x=n.distanceTo(yi);if(x>r)continue;let g=m.getBarycoord(yi,Un);if(!g)continue;let p=m===lp?g.z:1-g.y;d+(u-d)*p<.074||(m.getNormal(Un),Un.dot(us.direction)>0&&Un.negate(),r=x,s={owner:o,x:yi.x,z:yi.z,impactY:yi.y,y:a.y+(c.y-a.y)*p,age:a.age+(c.age-a.age)*p,nx:Un.x,ny:Un.y,nz:Un.z,into:-Un.dot(us.direction)})}}}return s}function gx(t,e,n=0){if(t.bank)return;let i,r=!1;for(let s of lo(t,t.x,t.z))if(!(s===Pl||s.solid===!1||!t.air&&(t.deck===s||s.road&&t.deck.road===s.road))&&!(Math.max(s.end,s.h)<t.y+.57||Math.min(s.end,s.h)>t.y+3.89)&&!(t.x<s.x0-2||t.x>s.x1+2||t.z<s.z0-2||t.z>s.z1+2)){i??(i=oo(t));for(let a of i){if(!s.contains(a.x,a.z))continue;let o=s.height(a.x,a.z),l=a.y+a.h-(o-1.15);if(o<=t.y+.57||l<.001)continue;let c=0,h=0,f=0;if(s.separation?[c,h,f]=s.separation(t.x,t.z,a):t.x<s.x0?(c=-1,f=a.x-s.x0):t.x>s.x1?(c=1,f=s.x1-a.x):t.z<s.z0?(h=-1,f=a.z-s.z0):t.z>s.z1&&(h=1,f=s.z1-a.z),!c&&!h)if(t.air&&l<t.h&&l<.58)t.y-=l+.008,t.vy=Math.min(t.vy,-.4),t.h=Math.max(0,t.h-l-.008);else{let u=s.up(a.x,a.z),m=Math.hypot(u.x,u.z);if(m<.01)continue;c=-u.x/m,h=-u.z/m,f=Math.min(.55,l*u.y/m)}t.cool<=0&&(t.cool=.16,t.spark=new ie(a.x,o-1.15,a.z),t.impactDir=new ie(c,c||h?0:-1,h),t.impact=.22,e(t.i?"":S("\u6865\u6CBF\u64E6\u78B0","Grazed the bridge"),"ceiling",t));let d=t.f.x*c+t.f.z*h;if(d<0){let u=Math.atan2(t.f.x-d*c*1.04,-t.f.z+d*h*1.04);t.yaw+=te(Math.atan2(Math.sin(u-t.yaw),Math.cos(u-t.yaw)),-.34,.34),t.turn*=.45}t.x+=c*(f+.074),t.z+=h*(f+.074),Dr(t),oo(t),r=!0}}r&&n<3&&gx(t,e,n+1)}function xx(t,e,n,i){for(let r of t.bikes){if(!r.alive){Ih(r,t.time);continue}r.near=!1,r.shine=null;for(let o of t.bikes)r.alive&&o.alive&&r.i<o.i&&rx(r,o,n,i,25,57);if(!r.alive)continue;Dr(r);let s=t.grid.get(Ji(r.x,r.z));if(s&&kl(r,null,e,n,i,s),!r.alive)continue;if(Dr(r),gx(r,n),r.district&&!r.bank&&lt(r.x,r.z)<=Tt){if(ap(r,n,i),!r.alive)continue;Dr(r)}let a=p2(r,t.grid.get(Ji(r.x,r.z)));if(a){r.p.set(a.x,a.impactY,a.z).addScaledVector(r.u,-.85),r.p.addScaledVector(us.direction,-.001),r.x=r.p.x,r.y=r.p.y,r.z=r.p.z,mx(r,a,i);continue}f2(r,t.time,t.grid)}}function hs(t,e,n,i,r){if(t.cool=Math.max(0,t.cool-e),t.bodyLock=Math.max(0,t.bodyLock-e),t.bankLock=Math.max(0,t.bankLock-e),t.releaseTilt&&(!t.air||(t.releaseTime+=e)>=.34)&&(t.releaseTilt=0),ix(t,e),t.flare&&(t.flare.remaining-=e)<=0&&(t.flare=null),t.grind=Math.max(0,t.grind-e),t.landing=Math.max(0,t.landing-e*3),t.impact=Math.max(0,t.impact-2.8*e),t.jumpLock=Math.max(0,t.jumpLock-e),t.braking=!!n.brake,n.jump&&!t.bank&&!t.air&&t.jumpLock===0&&t.energy>=.32){t.jumpLock=l2,t.energy-=.32;let l=t.y>=(t.layout?.base??0)+7&&!t.deck.axis&&Fn(t,t.x+t.f.x*5,t.z+t.f.z*5,t.y+.1).height(t.x+t.f.x*5,t.z+t.f.z*5)<t.y-5;t.vy=l?3.4:15.8,t.takeoff={time:t.clock,x:t.x,y:t.y,z:t.z,dive:l},t.air=!0,t.i||i(l?S("\u98DE\u964D","Dive"):S("\u8DC3\u5347","Jump"),"pad")}t.boost=!t.braking&&n.boost&&t.energy>(t.boost?0:.14),t.energy=te(t.energy+e*(t.boost?-.34:.088),0,1);let s=n.steer||0;if(t.turn=Pr(t.turn,s,t.turn*s<0?15:10,e),t.brakeTime=t.braking?t.brakeTime+e:0,t.speed=$s(t.speed,t.braking,t.boost,n.gas,e),t.bank&&Jg(t,e,n,i)){t.roll+=e*t.speed,t.distance+=e*t.speed,t.lean=Pr(t.lean,0,12,e),Dr(t);return}let a=zn(t.speed,t.air,t.brakeTime);t.yaw+=e*(t.turn*a+t.sway*1.16),t.lean=Pr(t.lean,t.turn*(t.air?.29:.81),9,e);let o=e*t.speed*(t.air?1:Math.sqrt(Math.max(.52,1-t.f.y**2)));if(t.x+=Math.sin(t.yaw)*o,t.z-=Math.cos(t.yaw)*o,t.roll+=e*t.speed,t.distance+=e*t.speed,$g(t,i)){Dr(t);return}if(h2(t,e,i,r),!!t.alive&&(ap(t,i,r),!!t.alive&&(Dr(t),!t.district&&!t.air&&cp(t.x,t.z,t.y)))){r(t,null,S("\u649E\u4E0A\u5761\u9053\u4FA7\u58C1","Hit the ramp"));return}}function m2(t,e,n){if(!e.air||e.h<2||e.bank)return;let i=e.x-n.x,r=e.z-n.z;for(let s of t.grid.get(Ji(e.x,e.z))||[]){if(s.rider.team===e.team||s.normal||s.to.normal||t.time-s.age>Math.min(1.6,Nn))continue;let a=i*s.dz-r*s.dx;if(Math.abs(a)<1e-6)continue;let o=s.x-n.x,l=s.z-n.z,c=(o*s.dz-l*s.dx)/a,h=(o*r-l*i)/a;if(c<0||c>1||h<0||h>1)continue;let f=s.y+(s.to.y-s.y)*h,d=u=>Math.min(u.cap??It,It*Qi(s.rider.distance-u.d));if(Math.abs(f-(e.y-e.h))<1.5&&e.y>f+d(s)*(1-h)+d(s.to)*h)return s.rider}}function vx(t,e){let n=t.bikes.map(o=>({x:o.x,z:o.z})),i=new Map,r=new Map;function s(o,l){if(t.classic||t.mode!==2&&o.i!==0)return;let c=n[o.i],h=o.alive&&m2(t,o,c);if(c.x=o.x,c.z=o.z,!o.alive){i.delete(o);return}if(h&&!i.has(o)){let d=t.bikes.filter(u=>u!==h&&u.alive&&u.team!==o.team&&o.p.distanceToSquared(u.p)<484);i.set(o,{at:l,kind:"vault",team:h.team,target:o.i,ids:[h.i,...d.map(u=>u.i)],score:(t.mode===1?73:44)+Math.min(30,d.length*15)})}let f=i.get(o);f&&!o.air&&l-f.at>=54&&(e(f),i.delete(o))}function a(o,l,c){if(t.mode!==2&&!(t.mode===1&&o.i===0)||!o.alive||t.classic)return;let h=r.get(o);h&&c.at-h.at<=1200&&e({kind:"chain",final:c.final,doubleAir:h.kind==="air"&&c.kind==="air",airAt:h.kind==="air"?h.at:c.kind==="air"?c.at:null,at:c.at,opening:h.at,team:o.team,target:o.i,ids:[h.target,l.i],score:132+(10-(c.at-h.at)/120)*3+(c.final?30:0)}),r.set(o,c)}return{observe:s,finish:a}}var{abs:fs,sin:Dl,cos:ds,hypot:g2,max:zl,min:x2}=Math,_x=t=>!t.bank&&!t.air&&!t.deck.axis&&!t.deck.road,er=(t,e)=>g2(t.x-e.x,t.z-e.z),Ul=(t,e)=>(e.x-t.x)*Dl(t.yaw)-(e.z-t.z)*ds(t.yaw),Mx=(t,e)=>(e.x-t.x)*ds(t.yaw)+(e.z-t.z)*Dl(t.yaw);function Ll(t,e,n,i,r=e){let s=Math.ceil(er(r,n)/5);for(let a=1;a<=s;a++){let o=r.x+(n.x-r.x)*a/s,l=r.z+(n.z-r.z)*a/s,c=Fn(e,o,l,e.y+.6);if(c.axis||fs(c.height(o,l)-e.y)>.6||up(e,o,l,e.y)<e.y+3||i(t,e,o,l,e.y)<7)return!1}return!0}function Sx(t,e,n){return(t.autopilot||e!==t.me)&&_x(e)&&fs(e.y-n.y)<1&&!e.shortcut&&!(e.climb?.lined&&t.time-e.climb.seen<.25)&&!(e.escapeUntil>t.time)&&!(e.yieldUntil>t.time)}function wx(t,e,n,i,r=!1){let s=!1,a=0;for(let o of e){if(o===n||fs(o.y-i.y)>=7||o.bank||o.deck.axis)continue;let l=er(o,i);l>=145||(a++,(r||l<45||l<95&&Ul(o,i)>0&&ds(o.yaw-i.yaw)>.35)&&(s=!0))}return s&&(t.mode!==1||a>=2)}function v2(t,e,n,i){if(fs(n.turn)>.38||n.braking)return;let r=n.yaw+n.turn*zn(n.speed,!1,0)*.2,s=Dl(r),a=-ds(r),o=te(n.speed,36,57),l=e.filter(f=>!Sx(t,f,n)||!wx(t,e,f,n)?!1:er(f,n)>=38||n.speed<41&&vi(f)&&ds(n.yaw-f.yaw)>.84&&fs(Mx(n,f))>7);if(!l.length)return;let c=1/0,h;for(let f of[1.15,1.65,2.15,2.75,3.35]){let d={x:n.x+o*f*s,z:n.z+o*f*a,y:n.y};if(lt(d.x,d.z)<34||!Ll(t,n,d,i))break;for(let u of l){let m=(u.x-d.x)*-a+(u.z-d.z)*s,x=Math.sign(m)||(u.i%2?1:-1),g={x:d.x-x*a*24-s*9,z:d.z+x*s*24-a*9},p=er(u,g);if(p<9||lt(g.x,g.z)<20)continue;let v=Ul(u,g)/p;if(v<-.55)continue;let _=p+26,y=.36*(1-v),M=vi(u)?x2(55,45+zl(0,u.energy-.34)*30/f):45,E=_/M+y,A=f-E;if(A<.24||_/30+y<f-.85)continue;let C=fs(A-.55)+.3*y+f*.1+zl(0,20-fs(m))*.012;C>=c||!Ll(t,u,g,i)||!Ll(t,u,d,i,g)||(c=C,h={bike:u,trap:{gate:d,entry:g,heading:r,side:x,until:t.time+f+.8}})}}return h}function y2(t,e,n,i,r){if(!Sx(t,e,n)||e.target!==n||t.time>i.until)return!1;if(i.exit)return t.time<i.finish;let{gate:s,heading:a}=i,o=Ul(n,s);return o>5&&ds(n.yaw-a)>.84&&fs(Mx(n,s))<12+o*.16&&er(e,s)/57<o/zl(25,n.speed)+.12&&Ll(t,n,s,r)&&Ll(t,e,i.cross?s:i.entry,r)}function Tx(t,e,n,i){if(e.length<3||!_x(n))return;let r=e.find(x=>x.role==="ambush"&&x.task?.trap),s=r?.task.trap;if(!s||!s.cross&&!wx(t,e,r,n,!0)||!y2(t,r,n,s,i)){if(e.filter(g=>er(g,n)<38).length>=2&&e.some(g=>Ul(n,g)>5&&er(g,n)<40)||e.some(g=>g.task?.phase==="dropCut"||g.task?.phase==="leap"))return;let x=v2(t,e,n,i);if(!x)return;r=x.bike,s=x.trap}let{gate:a,entry:o,side:l,heading:c}=s,h=er(r,a),f=Ul(n,a)/zl(25,n.speed);!s.cross&&(er(r,o)<16||h<30||f<.96)&&(s.cross=!0),s.cross&&!s.exit&&(l*((r.x-a.x)*ds(c)+(r.z-a.z)*Dl(c))<3&&h<15||h<5)&&(s.exit=[r.x+32*Dl(r.yaw),r.z-32*ds(r.yaw)],s.finish=t.time+.35);let d=s.cross?"spring":"post",u=s.exit||(s.cross?[a.x,a.z]:[o.x,o.z]),m=(s.cross?h:er(r,o)+26)/zl(.1,f-.44);return(r.task?.trap!==s||r.task.phase!==d||s.exit&&r.task.goal!==u)&&(r.decision=0,r.cut=r.counter=r.climb=r.mistake=null),r.target=n,r.role="ambush",r.task={role:r.role,phase:d,goal:u,trap:s,active:!0,boost:m>46,coast:!s.cross&&m<42,slow:!s.cross&&m<32&&r.speed>34},r}var{abs:Xe,sin:Zn,cos:On,hypot:Nr,min:ps,max:Mi,sign:tr}=Math,ct=(t,e)=>(e.x-t.x)*Zn(t.yaw)-(e.z-t.z)*On(t.yaw),ht=(t,e)=>(e.x-t.x)*On(t.yaw)+(e.z-t.z)*Zn(t.yaw),je=(t,e)=>Nr(e.x-t.x,e.z-t.z)+Xe(t.y-e.y)*2,Cn=(t,e,n)=>[t.x+Zn(t.yaw)*e+On(t.yaw)*n,t.z-On(t.yaw)*e+Zn(t.yaw)*n],vt=t=>te(t.speed,25,57),hn=t=>!t.air&&!t.bank&&t.energy>=.32&&t.jumpLock<=0,ms=26,Ax=15.8,Cx=2*Ax/ms;function _i(t,e,n=0){let i=t.turn*zn(vt(t),t.air,t.brakeTime)*ps(e*.5,.22),r=vt(t)*e;return Cn(t,On(i)*r,Zn(i)*r+n)}function _2(t){let e=Cx;for(let n=0;n<3;n++){let[i,r]=_i(t,e),s=Fn(t,i,r,t.y+.1).height(i,r);e=(t.vy+Math.sqrt(Mi(0,t.vy**2+2*ms*(t.y-s))))/ms}return te(e,0,2.4)}function M2(t,e,n,i){let r=e.target,s=d=>ps(...n.map(u=>je(u,d))),a=s(r),l=i.filter(d=>d!==r).map(d=>{let u=s(d),m=n.some(x=>x.task&&x.target===d);return{o:d,distance:u,cost:u+(d.team===r.team?0:12)-(m?25:0)}}).sort((d,u)=>d.cost-u.cost).filter(d=>d.cost<155||i.length===2&&a>100),c=l[0],h=n.length;return c?a<60&&c.distance>105&&je(r,c.o)>110?[[r,h]]:h===2?[[r,1],[c.o,1]]:h===3?[[r,2],[c.o,1]]:l[1]?.cost<105?[[r,2],[c.o,1],[l[1].o,1]]:c.cost>85||!hn(r)&&!r.air&&hn(c.o)?[[r,3],[c.o,1]]:[[r,2],[c.o,2]]:[[r,h]]}function S2(t,e,n,i,r){if(e===1)return["mark"];if(e===2)return i?["press","drop"]:t.air?["press","catch"]:n.every(a=>ct(t,a)<-8)?["left","right"]:["press","cross"];if(e===4&&r)return["press","seal","drop",t.air||hn(t)?"catch":"reserve"];let s=["press","cross",t.air||hn(t)?"catch":"seal"];return i&&(e===4||t.air||hn(t))&&(s[2]="drop"),e===4&&s.push(i&&(hn(t)||t.air)?"catch":s[2]==="seal"?"reserve":"seal"),s}function w2(t,{role:e,o:n,laneSign:i,preferred:r}){let s=ct(n,t),a=ht(n,t),o={mark:15,press:-3,cross:27,catch:55,seal:18,reserve:62,drop:35,left:10,right:10}[e],l=e==="left"?-6:e==="right"?6:0,c=Nr(s-o,a-l)+Xe(n.y-t.y)*2;if(i){let h=On(n.yaw-t.yaw),f=s+.5*(vt(t)*h-vt(n));c=Nr(f,a-i*4)+Xe(n.y-t.y)*3+24*(1-h)+(a*i<-1.5?46:0),r===t&&(c-=120)}else e==="press"&&(c+=18*(1-On(n.yaw-t.yaw))+Xe(a)*.45);return(e==="cross"||e==="catch")&&(c+=Mi(0,6-s)*.72+Xe(Xe(a)-14)*.3,c+=Mi(0,-ct(t,n)-o)*.2,e==="catch"&&!hn(t)&&!t.air&&(c+=10),e==="cross"&&t.air&&(c+=35)),e==="drop"&&(c+=r===t?-170:t.y>n.y+7||t.air&&t.takeoff?.dive?-100:85),(t.bank||t.deck.axis)&&(c+=e==="press"||e==="cross"?24:0),t.target===n&&(c-=12,t.role===e&&(c-=t.task?.until>t.clock?75:i?5:15)),c}function T2(t,e){if(t.bank||t.deck.axis)return;let n=[];for(let s of e){if(s.bank||s.deck.axis||Xe(s.y-t.y)>5.5)continue;let a=ct(t,s),o=ht(t,s),l=s.target===t&&s.task?.laneSign;if(a<-47||a>(l?15:9)||Xe(o)>31||On(s.yaw-t.yaw)<(l?.5:.73))continue;let c=l&&s.air&&s.task.phase==="vault",h=c||Xe(o)<.8?l:tr(o);if(!h)continue;let f=Nr(a,o)-(s.role==="press"&&s.target===t?9:0);n.push({b:s,lane:h,u:a,w:o,rank:f,switching:c})}n.sort((s,a)=>s.rank-a.rank);let i=n.find(s=>!s.switching&&s.u>-24&&Xe(s.w)<19);if(!i)return;let r=n.find(s=>s.lane!==i.lane);if(!r&&!t.air&&Xe(t.turn)<.16&&Xe(i.w)<8&&lt(t.x,t.z)>66&&(r=n.find(({b:s,u:a,w:o})=>s!==i.b&&hn(s)&&s.energy>.62&&Xe(s.y-t.y)<1&&a<ps(i.u-8,-7)&&a>-21&&Xe(o)>4&&Xe(o)<10&&Xe(Zn(s.yaw-t.yaw))<.22&&o*Zn(s.yaw-t.yaw)<.35)),r)return{a:i,partner:r}}function E2(t,e,n){if(!n||n.bank)return;for(let c=n.trail.length-1;c>0;c--){let h=n.trail[c],f=n.trail[c-1];if(t.time-h.age>.72)break;let d=ht(e,h),u=ht(e,f);if(d*u>0||Xe(d-u)<.46*Nr(h.x-f.x,h.z-f.z)||d===u)continue;let m=d/(d-u),x=ct(e,h)*(1-m)+ct(e,f)*m,g=h.y*(1-m)+f.y*m;if(x>2&&x<35&&Xe(e.y-g)<2.6)return x/vt(e)}let i=n.yaw-e.yaw,r=Zn(i)*vt(n);if(Xe(r)<vt(n)*.46)return;let s=-ht(e,n)/r;if(s<-.16||s>1.05)return;let o=(ct(e,n)+On(i)*vt(n)*s)/vt(e);if(o<.09||o>1.5||s>o-.065)return;let l=n.air?n.y+n.vy*s-.5*ms*s*s:n.y;if(!(l-e.y>2.6||l-e.y<-It))return o}function A2(t,e){if(t.bank||t.air||e.bank||e.deck.axis||e.y-t.y<1||Xe(t.turn)>.55)return;let[n,i]=Cn(e,4.85,0);if(!e.air&&Fn(e,n,i,e.y+.1).height(n,i)>e.y-5)return;let r=e.air?e.vy:hn(e)?3.4:0,s=(r+Math.sqrt(r*r+2*ms*(e.y-t.y)))/ms,a=ht(t,e);if(s<.09||s>1.85||Xe(a)<4)return;let o=1/0,l;for(let c of[.28,.43,.58]){let[h,f]=_i(t,s+c);if(lt(h,f)<18||Xe(Fn(e,h,f,e.y+.1).height(h,f)-t.y)>1.5)continue;let d=h-e.x,u=f-e.z,m=Nr(d,u),x=(m+1.62)/s;if(x<27||x>57||Xe(a)<m*.55)continue;let g=(e.f.x*d+e.f.z*u)/m;if(g<On(ps(.45,s*.32)))continue;let p=Xe(x-vt(e))+(1-g)*80;p<o&&(o=p,l={goal:[h+d*12/m,f+u*12/m],v:x,jump:!e.air&&hn(e)})}return l}function C2(t,e){if(t.bank||e.bank||t.air||e.air||e.deck.axis||Xe(e.y-t.y)>2)return;let n=ct(t,e),i=ht(t,e),r=e.yaw-t.yaw;if(n<-12||n>78||Xe(i)<9||Xe(i)>52||Zn(r)*tr(i)>-.16)return;let s=Math.acos(On(r));if(s<.65)return;let a=zn(vt(e),!1,e.brakeTime),o=vt(e)/a,l=o*(1-On(r))+vt(e)*.075*Xe(Zn(r)),c=n+o*Xe(Zn(r))-vt(t)*(s/a+.075);if(!(c<-15||c>12||Xe(Xe(i)-l-5)>8))return _i(t,(n+o*Xe(Zn(r))+18)/vt(t),tr(i)*5)}function b2(t,e,n,i,r){let s=ct(e,t),a=ht(e,t),o=s+.3*(vt(t)*On(e.yaw-t.yaw)-vt(e)),l=te(12+Xe(a)*.38,13,22),c=r?12:te(4.1+Xe(e.turn)*1.6+Mi(0,-s-6)*.18,4.1,8);if(n.laneSign=i,a*i<-1.5&&!r){n.phase="vault",n.goal=Cn(e,s+26,i*6),n.jump=hn(t),n.boost=t.air&&s<-8;return}n.phase=r?"peel":i<0?"pincerLeft":"pincerRight",n.goal=_i(e,te((s+l)/vt(e),.12,.8),c*i);let h=(r?-8:n.role==="press"?-1.6:2.4)-o;n.boost=!r&&(h>3.5||e.boost&&h>-.5),n.coast=h<-.8,n.slow=h<-5&&t.speed>e.speed-3}function R2(t,e){let n=e.map(o=>t.map(l=>w2(l,o))),i=1/0,r,s=[];function a(o,l,c){if(o===e.length){c<i&&(i=c,r=s.slice());return}for(let h=0;h<t.length;h++)l&1<<h||(s[o]=t[h],a(o+1,l|1<<h,c+n[o][h]))}return a(0,0,0),r}function pp(t,e,n,i,r,s){let a=e.target===n&&e.role===i.role&&e.task;if(a?.until>t.time&&a.phase===s&&On(a.heading-n.yaw)>.8){Object.assign(i,{goal:a.goal,until:a.until,heading:a.heading,phase:s,meet:a.meet});return}let o=ht(n,e),[l,c]=_i(n,r),h=Nr(l-e.x,c-e.z),f=te(14/Mi(h,1),.2,2);i.goal=[l+(l-e.x)*f,c+(c-e.z)*f],i.phase=s,i.meet=t.time+r,i.boost=h>vt(e)*(r-.18),h<26&&Xe(o)>3&&r>.15&&(i.until=t.time+te(h/vt(e)+.13,.24,.65),i.heading=n.yaw)}function Ex(t,e,n,i){let r=_2(n);if(hn(e)&&!e.deck.axis&&Xe(e.y-n.y)<6&&r>.48)for(let s=.36;s<ps(r,.96);s+=.05){let[a,o]=_i(n,s),l=a-e.x,c=o-e.z,h=Nr(l,c),f=h/vt(e);if(f<.16||f>s-.09||f>.78||lt(a,o)<24||(l*e.f.x+c*e.f.z)/h<.965||Xe(Zn(e.yaw-n.yaw))<.43)continue;let u=n.y+n.vy*s-.5*ms*s*s,m=e.y+Ax*f-.5*ms*f*f;if(!(u<e.y+It||m>u+.9||m+It<u+.35)){pp(t,e,n,i,s,"leap"),i.jump=!0,i.boost=!1;return}}if(e.air&&e.task?.phase==="leap"&&e.target===n&&e.task.meet>t.time){i.phase="leap",i.goal=e.task.goal,i.meet=e.task.meet;return}pp(t,e,n,i,Mi(.18,r),"landing")}function dp(t,e,n,i){if(n.length>=2&&e.air){let m=n.find(x=>x.role==="catch");if(m){let x=g=>{let p={role:"catch"};return Ex(t,g,e,p),!g.bank&&p.phase==="leap"&&je(g,e)<145&&lt(...p.goal)>12};if(!x(m.b)){let g=n.find(p=>(p.role==="press"||p.role==="seal")&&x(p.b));g&&([m.b,g.b]=[g.b,m.b])}}}let r=m=>n.find(x=>x.role===m)?.b,s=r("catch")||r("drop"),a=r("press"),l=(a&&a.role==="press"&&a.target===e&&Xe(ht(e,a))<1.6?a.task?.wing:tr(a&&ht(e,a)))||1,c=r("cross")||r("drop"),h=(i||n.length>=3)&&!e.air?E2(t,e,i||c):void 0,f=n.length>=3&&n.some(({b:m})=>je(e,m)<20&&On(e.yaw-m.yaw)>.8),d=s&&je(s,e)<110&&ct(e,s)>10,u=.7;if(c){let m=ct(e,c),x=ht(e,c);u=te(Mi(m/vt(e),Xe(x)/vt(c)+.28),.25,1.65),c.target===e&&c.task?.phase==="cut"&&c.task.until>t.time&&(u=Mi(.08,c.task.meet-t.time))}for(let{b:m,role:x,rescue:g,laneSign:p,preferred:v,lowCut:_}of n){let y=m.target===e&&m.role===x&&m.task,M=ct(e,m),E=ht(e,m),A=je(m,e),C={role:x,phase:"approach",wing:l,boost:!1,coast:!1,slow:!1},T=f&&(x==="press"||x==="seal")&&C2(e,m);if(x==="break")C.phase="escape",C.helper=g.helper.i,C.goal=g.exit,C.boost=!0;else if(x==="relief")C.phase=g.phase,C.protect=g.rider.i,C.goal=g.goal,C.boost=M<10&&g.distance>14;else if(_&&m===v)C.phase="dropCut",C.goal=_.goal,C.jump=_.jump,C.boost=_.v>47,C.coast=_.v<39,C.slow=m.speed>_.v+4;else if(p&&m===v)b2(m,e,C,p,h<.68);else if(T)C.phase="merge",C.goal=T;else if(x==="press")C.phase="shadow",C.goal=_i(e,te((M+14)/vt(e),.2,.68),l*3.8),C.boost=M<-7||e.boost&&M<0,C.coast=M>-2||m.speed>e.speed+4&&M>-6,C.slow=M>1&&m.speed>e.speed-2;else if(x==="cross"||x==="mark"){let w=x==="cross"&&s&&!d&&hn(e);C.since=y?.since??t.time;let k=w&&t.time-C.since<.55&&M<24,U=tr(E)||-l;if(!k&&(y?.phase==="cut"&&y.until>t.time||M>5&&Xe(E)<65&&M>Xe(E)*.45&&A<95)){let N=x==="cross"?u:te(Mi(M/vt(e),Xe(E)/vt(m)+.23),.25,1.5);pp(t,m,e,C,N,"cut")}else C.phase=k?"wait":"overtake",C.goal=_i(e,te((M+40)/vt(e),.6,2),U*(x==="mark"?5:10)),C.boost=M<12,C.coast=k&&M>14}else if(x==="catch")if(e.air)Ex(t,m,e,C);else if(h&&n.length===4&&hn(e)&&hn(m)&&M>4&&Xe(E)>5){let w=h+.32;C.phase="cover",C.crossing=h,C.goal=_i(e,w,tr(E)*te((Xe(E)-vt(m)*Mi(0,h-.32))*.45,3,14)),C.boost=M<vt(e)*w-16,C.coast=M>vt(e)*w}else{let w=u+Cx-.4;C.phase="cover",C.goal=_i(e,w,(tr(E)||-l)*te(10+M-vt(e)*w,8,24)),C.boost=M<vt(e)*w-28,C.coast=M>vt(e)*w-10}else if(x==="seal"||x==="reserve"){let w=x==="reserve";C.phase=w?"backstop":"squeeze",C.goal=_i(e,w?1.55:.65,w?l*12:-l*6),C.boost=M<(w?32:4),C.coast=!w&&M>12}C.active=!!C.goal&&A<145&&!e.bank&&!m.bank&&!m.deck.axis&&(Xe(m.y-e.y)<7||C.phase==="dropCut")&&lt(...C.goal)>12,(m.target!==e||m.role!==x||m.task?.phase!==C.phase||m.task?.active!==C.active)&&(m.decision=0,m.counter=null,m.cut=null),m.target=e,m.role=x,m.task=C}}function I2(t,e,n,i){if(t.mode!==0)return;let r=o=>!o.bank&&!o.air&&!o.deck.axis&&!o.deck.road,s=1/0,a;for(let o of n){if(!r(o))continue;let l=o===t.me&&(!t.autopilot||t.mapPilot),c=[],h=[];for(let u of i){if(!r(u)||Xe(u.y-o.y)>2||je(o,u)>38)continue;let m=ht(o,u),x=ct(o,u);x<-4&&ct(u,o)>4&&Xe(ht(u,o))<14&&o.f.dot(u.f)>.7&&c.push(u),Xe(x)<15&&Xe(m)>3&&Xe(m)<26&&Zn(u.yaw-o.yaw)*tr(m)<-.15&&o.f.dot(u.f)>0&&h.push(u)}let f=h.some(u=>ht(o,u)*ht(o,h[0])<0),d=!hn(o)||o.stress>.28;if(!(!f&&c.length<2&&!(c.length&&(l||d)&&je(o,c[0])<(l?38:25)))){for(let u of n)if(!(u===o||u===t.me&&!t.autopilot||!r(u)||Xe(u.y-o.y)>2||je(u,o)>75||u.escapeUntil>t.time))for(let m of f?h:c){let x=ht(o,m),g=tr(ht(o,u))||tr(x)||1;if(f&&g*x<0)continue;let p=te(je(u,m)/vt(u),.38,.85),[v,_]=_i(m,p+.16),y=Mi(4.5,g*ht(o,{x:v,z:_})-5),M=ps(ct(o,{x:v,z:_}),vt(o)*p-(f?0:7)),E=Cn(o,M,g*y),A=Cn(o,38,-g*(f?4:13));if(lt(...E)<14||lt(...A)<14)continue;let C=Nr(E[0]-u.x,E[1]-u.z),T=ct(u,{x:E[0],z:E[1]})/Mi(C,1);if(C>68||T<-.45)continue;let w=C+(1-T)*18+je(o,m)*.5+(x*g<0?24:0)-(l?120:0)-(d?12:0)-(f||c.length>1?18:0)-(u.task?.protect===o.i&&u.target===m?20:0);w>=s||(s=w,a={rider:o,helper:u,o:m,goal:E,exit:A,distance:C,phase:f?"screen":"rescue"})}}}return a}function bx(t,e,n,i,r){if(!t.district||n.length<2)return!1;let s=I2(t,e,n,i);if(s){let{rider:d,helper:u,o:m}=s;if(dp(t,m,[{role:"break",b:d,rescue:s},{role:"relief",b:u,rescue:s}]),n=n.filter(x=>x!==d&&x!==u),!n.length)return!0;if(d===t.me&&(!t.autopilot||t.mapPilot)&&i.length>1&&(i=i.filter(x=>x!==m),e.target===m&&(e.target=i.reduce((x,g)=>{let p=v=>ps(...n.map(_=>je(_,v)));return p(x)<=p(g)?x:g}))),n.length===1)return dp(t,e.target,[{role:"mark",b:n[0]}]),!0}let a=ps(...n.map(d=>je(d,e.target)));if(!s&&a>(n.some(d=>d.task)?185:155)&&i.length>2)return!1;let o=!s&&!e.runner&&Tx(t,n,e.target,r);o&&(n=n.filter(d=>d!==o));let l=M2(t,e,n,i),c=new Set(n),h=l.flatMap(([d,u])=>{let m=u>1&&n.find(v=>c.has(v)&&(v.y-d.y>7||v.air&&v.task?.phase==="dropCut"&&v.target===d)&&je(v,d)<115&&!v.bank),x;if(u===4){for(let v of n)if(!(v.y-d.y<7&&!(v.air&&v.task?.phase==="dropCut"&&v.target===d))&&!(je(d,v)>=145)&&(x=A2(d,v),x)){m=v;break}}let g=u>=3&&u===n.length&&T2(d,n),p=o&&d===e.target&&u===2&&n.every(v=>Xe(v.y-d.y)<1)?["press",m?"drop":hn(d)?"catch":"seal"]:o&&d===e.target&&u===3?["press","seal",m?"drop":hn(d)?"catch":"reserve"]:S2(d,u,n,m,x);return u===3&&g?.partner&&!d.air&&!m&&!o&&p.includes("catch")&&!n.some(v=>ct(d,v)>10&&je(d,v)<85)&&(p[2]="seal"),p.includes("drop")&&c.delete(m),p.map(v=>x&&v==="drop"?{role:v,o:d,preferred:m,lowCut:x}:g&&p.includes("seal")&&v==="press"?{role:v,o:d,laneSign:g.a.lane,preferred:g.a.b}:g?.partner&&v==="seal"?{role:v,o:d,laneSign:-g.a.lane,preferred:g.partner.b}:{role:v,o:d})}),f=R2(n,h);h.forEach((d,u)=>d.b=f[u]);for(let[d]of l)dp(t,d,h.filter(u=>u.o===d),d===e.target?o:null);return!0}function co({tape:t,tasks:e}){let n=t.map(()=>0),i=e.map(()=>0);return(r,s)=>{let a=r.i,o=e[a][i[a]];if(o?.[0]===s.stepN){i[a]++;let[,f,d,u,m,x]=o;r.target=s.bikes[f],r.role=d,r.task=u?{active:!0,phase:u,goal:m==null?null:[m,x]}:null}let l=t[a][n[a]];if(l?.[0]!==s.stepN)return r.intent;n[a]++;let[,c,h]=l;return{steer:c,gas:!!(h&1),brake:!!(h&2),boost:!!(h&4),jump:!!(h&8)}}}var uo={cover:S("\u63A9\u62A4\u6211","Cover Me"),guide:S("\u6307\u6325\u6211","Guide Me"),ignore:S("\u5FFD\u7565\u6211","Ignore Me")};function gs(t){let e=t.me,n=e.target;return t.squadMode!=="guide"||!e.alive||!n?.alive||t.over?null:e.squad.some(i=>i!==e&&i.alive&&i.target===n)?n:null}function mp(t,e){let n=h=>Math.hypot(h.x-t.x,h.z-t.z),i=e.y-t.y,r=e,s="";if(Math.abs(i)>8&&!e.air&&!t.air)if(s=i>0?S("\u4E0A\u5761","Ramp up"):S("\u4E0B\u5C42","Ramp down"),t.deck.road){let h=t.deck.road,f=(t.layout?.mouths??cs).find(d=>d.road===h&&d.up===i<0);r={x:f.x-f.fx*16,z:f.z-f.fz*16}}else{let h=1/0;for(let f of t.layout?.mouths??cs){if(f.up!==i>0||Math.abs(f.y-t.y)>1)continue;let d=n(f)+Math.hypot(f.x-e.x,f.z-e.z)*.6;d<h&&(r=f,h=d)}r===e?s=S("\u98DE\u964D","Dive"):n(r)<14&&(r={x:r.x+r.fx*30,z:r.z+r.fz*30})}let a=r.x-t.x,o=r.z-t.z,l=Math.atan2(a*Math.cos(t.yaw)+o*Math.sin(t.yaw),a*Math.sin(t.yaw)-o*Math.cos(t.yaw));return{direction:Math.abs(l)<.22?S("\u2191 \u76F4\u884C","\u2191 Straight"):Math.abs(l)>2.45?l<0?S("\u21B6 \u5DE6\u6389\u5934","\u21B6 U-turn left"):S("\u21B7 \u53F3\u6389\u5934","\u21B7 U-turn right"):l<0?S("\u2196 \u5DE6\u8F6C","\u2196 Turn left"):S("\u2197 \u53F3\u8F6C","\u2197 Turn right"),cue:s,metres:Math.round(n(e))}}var Rx={regular:.18,elite:.06};function P2(t,e){let n=e.mistakeTrials=(e.mistakeTrials??0)+1;return Ks(Math.imul(t.seed,2654435761)^Math.imul(e.i+1,2246822507)^Math.imul(n,3266489909))}function k2(t,e,n){return e==="turn"?{...t,steer:n*.85+t.steer*.15}:{...t,gas:!1,boost:!1}}function Ix(t,e,n,i,r,s){if(!e.district||e.replay||t.simulation||e.mistakes===!1||!t.i&&!e.autopilot)return n;let a=e.time,o=t.target,l=t.mistake?.until>a?t.mistake:null;if(!l&&(a<.8||a<t.nextTrial||a<t.squad.recoverUntil))return n;if(!o?.alive||t.air||t.bank||t.deck.axis||t.deck.road||t.speed<32||n.jump||n.brake||n.hook||n.bend||t.escapeUntil>a||t.regroupUntil>a||t.yieldUntil>a||i.at!==1/0||i.cost>4||lt(t.x,t.z)<38||(o.x-t.x)**2+(o.z-t.z)**2>50**2||Math.abs(t.y-o.y)>7||l&&o.i!==l.target)return l&&(t.mistake=null),n;let c=l?.kind??(Math.abs(n.steer-t.turn)>.43?"turn":"coast"),h=l?.turn??t.turn;if(c==="coast"&&(t.boost||!l&&!n.gas))return n;let f=k2(n,c,h),d=s(t,e,f,r);if(d.at!==1/0||d.cost>4)return l?t.mistake=null:t.nextTrial=a+.2,n;if(!l){let u=P2(e,t),m=t.elite?Rx.elite:Rx.regular;if(t.nextTrial=a+1.6,u()>=m)return n;let x=(c==="turn"?.26:.4)+.12*u();t.mistake={kind:c,turn:h,since:a,until:a+x*(t.elite?.72:1),target:o.i},t.nextTrial=a+6,t.squad.recoverUntil=a+1.2}return f}var ri=X,Pt=(t,e,n)=>Math.max(e,Math.min(t,n)),Fr=(t,e)=>(t%e+e)%e,Or=(t,e,n,i)=>t+(e-t)*(1-Math.exp(-n*i)),kx=Math.PI*2,fo=15,xs=156,xp=2,L2=new ri(0,1,0),D2=[[0,0,180],[0,0,73],[0,0,-80],[25,3,-170],[117,15,-237],[234,26,-234],[319,34,-164],[336,32,-60],[267,34,8],[143,38,12],[0,34,0],[-132,24,16],[-238,15,104],[-246,6,210],[-174,1,279],[-92,-3,255],[-83,-5,166],[-139,-5,63],[-205,3,-62],[-200,16,-172],[-287,31,-218],[-393,42,-153],[-410,49,-6],[-349,54,149],[-360,59,277],[-305,62,381],[-173,58,427],[-32,44,378],[2,21,293]],Ph=new fl(D2.map(t=>new ri(...t)),!0);Ph.arcLengthDivisions=6e3;Ph.updateArcLengths();var _n=Ph.getLength(),ho=Math.round(_n/2),gp=_n/ho,Nl=t=>Ph.getPointAt(Fr(t,ho)/ho),Px=Array.from({length:ho},(t,e)=>{let n=Nl(e),i=Nl(e+1).sub(Nl(e-1)).normalize(),r=i.clone().cross(L2).normalize(),s=Nl(e+5).add(Nl(e-5)).addScaledVector(n,-2).dot(r)/(25*gp*gp),a=Pt(s*17,-.26,.26);return r.applyAxisAngle(i,a),{p:n,f:i,r,u:r.clone().cross(i).normalize(),k:s}});function kh(t){let e=Fr(t,_n)/gp,n=Math.floor(e)%ho,i=Px[n],r=Px[(n+1)%ho];return e%=1,{p:i.p.clone().lerp(r.p,e),f:i.f.clone().lerp(r.f,e).normalize(),r:i.r.clone().lerp(r.r,e).normalize(),u:i.u.clone().lerp(r.u,e).normalize(),k:i.k+(r.k-i.k)*e}}var Lx=(t,e=0,n=0,i=0)=>t.p.clone().addScaledVector(t.r,e).addScaledVector(t.u,n).addScaledVector(t.f,i),z2=Array.from({length:15},(t,e)=>({s:64+_n*e/15,x:[0,7,-6,-8,5,8,0,-7,7,-5,0,6,-6,5,-4][e],jump:e==3||e==10}));function vp(t){return z2[Fr(Math.round((Fr(t,_n)-64)*15/_n),15)]}var Fl=[],yp=3.25,U2=6,_p=13;function Fi(t,e,n,i,r,s,a="",o=s){let l=n-e,c=r-i,h=(u,m)=>a==="x"?(u-e)/l:a==="z"?(m-i)/c:0;function f(u,m){let x=Pt(h(u,m),0,1);return s+(o-s)*x*x*(3-2*x)}let d={code:t,x0:e,x1:n,z0:i,z1:r,h:s,end:o,axis:a,height:f,sample:h,contains:(u,m)=>u>=e-1e-5&&u<=n+1e-5&&m>=i-1e-5&&m<=r+1e-5,up(u,m){let x=Pt(h(u,m),0,1),g=6*x*(1-x)*(s-o);return new ri(a==="x"?g/l:0,1,a==="z"?g/c:0).normalize()}};return Fl.push(d),d}var Dx=Fi("BASE",-xs,xs,-xs,xs,0);for(let t of[-43,43])Fi("LINK",-90,90,t-16,t+16,13),Fi("R1",-135,-90,t-16,t+16,0,"x",13),Fi("R1",90,135,t-16,t+16,13,"x",0);Fi("WEST",-90,-58,-27,27,13);Fi("EAST",58,90,-27,27,13);Fi("R2",-58,-20,-14,14,13,"x",26);Fi("R2",20,58,-14,14,26,"x",13);Fi("CROWN",-20,20,-76,76,26);Fi("R3",-20,20,76,138,26,"z",0);Fi("R3",-20,20,-138,-76,0,"z",26);function Ol(t,e,n){let i=Dx,r=0;for(let s=1;s<Fl.length;s++){let a=Fl[s];if(!a.contains(t,e))continue;let o=a.height(t,e);o>r&&o<=n&&(i=a,r=o)}return i}function Mp(t,e,n){for(let i of Fl){if(!i.axis||!i.contains(t,e))continue;let r=i.height(t,e)-n;if(r>.6&&r<3.36)return i}return null}function zx(t,e=[0,150,0,0]){let[n,i,r,s=0]=e;Object.assign(t,{x:n,z:i,yaw:r,y:s,deck:Dx,air:!1,vy:0,slide:0,landing:0,distance:0,grind:0,jumpLock:0,stun:0,decision:0,top:0,plan:null,climbs:0}),Bl(t)}function Bl(t){let e=t.air?new ri(0,1,0):t.deck.up(t.x,t.z);t.p.set(t.x,t.y,t.z),t.u.copy(e);let n=Math.sin(t.yaw),i=-Math.cos(t.yaw);t.f.set(n,-(e.x*n+e.z*i)/e.y,i).normalize(),t.r.crossVectors(t.f,t.u).normalize()}function N2(t,e,n){let i=t.deck,r=t.y,s=Ol(t.x,t.z,r+(t.air?.015:.56)),a=s.height(t.x,t.z);if(!t.air&&a<r-.58&&(t.air=!0,t.vy=Pt(t.vy,-7,8)),t.air){t.vy-=26*e,t.y+=e*t.vy;for(let o of Fl){if(!o.axis||!o.contains(t.x,t.z))continue;let l=o.height(t.x,t.z),c=o.height(t.p.x,t.p.z);l>=t.y&&l>=a&&r>=c-.001&&o.contains(t.p.x,t.p.z)?(s=o,a=l,t.vy=Math.min(t.vy,0)):r<=c-3.36&&l-t.y<3.36&&o.contains(t.p.x,t.p.z)&&(t.y=Math.max(a,l-3.36),t.vy=-Math.abs(t.vy)*.28,t.impact=.18)}t.y<=a+.001&&t.vy<=0&&(t.landing=Pt(-t.vy/26,0,1),t.air=!1,t.vy=0,t.i||n("","land"))}t.air||(t.y=a,t.vy=(a-r)/e,t.deck=s,i!==t.deck&&t.deck.axis&&t.climbs++),t.top=Math.max(t.y,t.top),t.h=t.air?t.y-a:0,t.vh=t.air?t.vy:0}var Sp=(t,e)=>Math.floor(t/7)+64*Math.floor(e/7);function Ux(t,e){let n=t.trail;for(;n.length&&(e-n[0].age>_p||n.length>870);)n.shift();!t.alive&&t.flare&&e-t.deadAt>.43&&(t.flare=null)}function F2(t,e,n){let i=t.trail,r=t.p.clone();r.addScaledVector(t.f,-1.62),r.age=e,r.d=t.distance;let s=i.length<2||i[i.length-2].distanceToSquared(r)>1.21;if(s?i.push(r):i[i.length-1]=r,Ux(t,e),i.length<2||!n)return;let a=i[i.length-2];if(s){a.rider=t;for(let o=Math.floor((a.x-5.8)/7);o<=Math.floor((a.x+5.8)/7);o++)for(let l=Math.floor((a.z-5.8)/7);l<=Math.floor((a.z+5.8)/7);l++){let c=o+64*l,h=n.get(c);h||(h=[],n.set(c,h)),h.push(a)}}a.to=r,a.dx=r.x-a.x,a.dz=r.z-a.z,a.inv=1/(a.dx*a.dx+a.dz*a.dz+1e-6)}var O2=t=>Pt(.43+t*.16,.43,1);function Nx(t){t.alive=!1,t.shine=null,t.near=!1,t.grind=0}function B2(t,e,n,i,r,s){if(!t.alive)return;let a=e?.trail,o=Math.sin(t.yaw),l=-Math.cos(t.yaw),c=null,h=0;for(let p=s?s.length:a.length-1;p>0;p--){let v=s?s[p-1]:a[p-1],_=s?v.to:a[p];if(s&&(e=v.rider,a=e.trail,!a.length||v.age<a[0].age)||e===t&&t.distance-v.d<5.4||Math.abs(t.x-v.x)>6||Math.abs(t.z-v.z)>6)continue;let y=_.x-v.x,M=_.z-v.z,E=y*y+M*M;if(E<1e-7)continue;let A=Math.sqrt(E);for(let C of[1.32,.66,0,-.66,-1.32]){let T=t.x+C*o-v.x,w=t.z+C*l-v.z,k=Pt((T*y+w*M)/E,0,1),U=T-k*y,N=w-k*M,V=v.y+(_.y-v.y)*k,O=t.y+C*t.f.y,D=a[a.length-1].d-v.d-(_.d-v.d)*k;if(O>V+yp*O2(D)-.06||O+1.86<V+.08)continue;let I=Math.hypot(U,N);I<3.1&&e!==t&&(t.near=!0),I<4.5&&(!t.shine||I<t.shine.d)&&(t.shine={d:I,owner:e,at:new ri(v.x+y*k,V+1.35,v.z+M*k)});let F=.535-I;if(F<=h)continue;let Z=-M/A,se=y/A;Z*U+se*N<0&&(Z=-Z,se=-se),(k===0&&v===a[0]||k===1&&_===a[a.length-1])&&I>.001&&Math.abs(o*Z+l*se)>.535&&(Z=U/I,se=N/I);let ge=-(o*Z+l*se);h=F,c={owner:e,y:V,age:v.age+(_.age-v.age)*k,nx:Z,nz:se,into:ge,x:v.x+y*k,z:v.z+M*k}}}if(!c)return;e=c.owner;let{nx:f,nz:d,into:u,x:m,z:x}=c;if(e.flare={at:new ri(m,t.y+.68,x),remaining:.44},u>.535&&u*t.speed>7.5){t.strike={...c,owner:e.i},r(t,e);return}let g=Math.max(0,u)*1.09;g>0&&(t.yaw=Math.atan2(o+f*g,-l-d*g),t.turn*=.24,t.speed*=Math.max(.63,Math.sqrt(Math.max(0,1-u*u))*.996)),t.x+=f*(h+.032),t.z+=d*(h+.032),t.grind=.22,t.near=!0,t.spark=new ri(m,t.y+.68,x),t.cool<=0&&(t.cool=.18,i(t.i?"":S("\u4FA7\u64E6  \xB7  \u6ED1\u79BB","Glanced off"),"graze",t)),Bl(t)}function V2(t,e,n){let i=t.x-e.x,r=t.z-e.z;if(Math.abs(t.y-e.y)>1.78||Math.hypot(i,r)>4)return;let s=1.07,a,o;for(let c of[-1.17,0,1.17])for(let h of[-1.17,0,1.17]){let f=i+c*t.f.x-h*e.f.x,d=r+c*t.f.z-h*e.f.z,u=Math.hypot(f,d);u<s&&(s=u,a=u?f/u:1,o=u?d/u:0)}if(s>=1.07)return;let l=Math.max(0,((e.f.x*e.speed-t.f.x*t.speed)*a+(e.f.z*e.speed-t.f.z*t.speed)*o)*.56);for(let[c,h]of[[t,1],[e,-1]]){c.x+=h*a*(1.08-s)*.5,c.z+=h*o*(1.08-s)*.5;let f=c.f.x*c.speed+a*h*l,d=c.f.z*c.speed+o*h*l,u=Math.atan2(f*c.r.x+d*c.r.z,f*c.f.x+d*c.f.z);c.yaw+=Pt(u,-.21,.21),c.speed=Math.max(5,Math.min(c.speed+2,Math.hypot(f,d))),c.cool<=0&&l>2&&(n(c.i?"":S("\u8F66\u8EAB\u78B0\u649E","Collision"),"hit",c),c.cool=.37,c.impact=.22),Bl(c)}}function Fx(t,e,n,i){for(let r of t.bikes){if(!r.alive){Ux(r,t.time);continue}r.near=!1,r.shine=null;for(let a of t.bikes)a.alive&&r.i<a.i&&V2(r,a,n);let s=t.grid.get(Sp(r.x,r.z));s&&B2(r,null,e,n,i,s),r.alive&&(Bl(r),F2(r,t.time,t.grid))}}function Lh(t,e,n,i,r){if(t.cool=Math.max(0,t.cool-e),t.flare&&(t.flare.remaining-=e)<=0&&(t.flare=null),t.grind=Math.max(0,t.grind-e),t.landing=Math.max(0,t.landing-e*3),t.impact=Math.max(0,t.impact-2.8*e),t.jumpLock=Math.max(0,t.jumpLock-e),t.braking=!!n.brake,n.jump&&!t.air&&t.jumpLock===0&&t.energy>=.32){t.jumpLock=U2,t.energy-=.32;let l=t.y>=7&&!t.deck.axis&&Ol(t.x+t.f.x*5,t.z+t.f.z*5,t.y+.1).height(t.x+t.f.x*5,t.z+t.f.z*5)<t.y-5;t.vy=l?3.4:15.8,t.takeoff={time:t.clock,x:t.x,y:t.y,z:t.z,dive:l},t.air=!0,t.i||i(l?S("\u98DE\u964D","Dive"):S("\u8DC3\u5347","Jump"),"pad")}t.boost=!t.braking&&n.boost&&t.energy>(t.boost?0:.14),t.energy=Pt(t.energy+e*(t.boost?-.34:.088),0,1);let s=n.steer||0;t.turn=Or(t.turn,s,t.turn*s<0?15:10,e);let a=n.brake?12:t.boost?42:n.gas?33:22;t.speed=Or(t.speed,a,t.braking?5.8:t.boost?3.5:1.75,e),t.yaw+=e*t.turn*(t.air?.62:n.brake?3.1:t.boost?1.52:2.08),t.lean=Or(t.lean,t.turn*(t.air?.29:.81),9,e);let o=e*t.speed*(t.air?1:Math.sqrt(Math.max(.52,1-t.f.y**2)));if(t.x+=Math.sin(t.yaw)*o,t.z-=Math.cos(t.yaw)*o,t.roll+=e*t.speed,t.distance+=e*t.speed,N2(t,e,i),Bl(t),Math.max(Math.abs(t.x),Math.abs(t.z))>xs-.54){r(t);return}if(!t.air&&Mp(t.x,t.z,t.y)){r(t,null,S("\u649E\u4E0A\u5761\u9053\u4FA7\u58C1","Hit the ramp"));return}}var Ox=()=>{};function wp(t){return{...t,p:t.p.clone(),f:t.f.clone(),u:t.u.clone(),r:t.r.clone(),bank:t.bank?{...t.bank}:null,parts:null,flare:null,simulation:t,shortcut:t.shortcut?{...t.shortcut}:null,climb:t.climb?{...t.climb}:null}}function Dh(t,e,n){let i=wp(t),r=e.classic?Lh:hs,s=[];function a(){let m=i.p.clone().set(i.x,i.y,i.z);n&&(m.right=i.r.clone(),m.up=i.u.clone()),s.push(m)}a();let o={...t.intent},l,c;n&&(i.squad=Object.assign([],t.squad),i.squad[i.squad.indexOf(t)]=i,l={...e,me:i,autopilot:!0,bikes:e.bikes.map(m=>m===t?i:m)},t.target?.alive&&(c=Dh(t.target,e),i.target={...t.target,p:t.target.p.clone()},l.bikes[i.target.i]=i.target),i.plan=null,i.decision=0);let h=t.task?.active&&t.task.goal,f=h&&!t.task.drive&&["shadow","overtake","squeeze","cover","backstop","wait","pincerLeft","pincerRight"].includes(t.task.phase),d=()=>{i.alive=!1},u=1/60;for(let m=0;m<120&&i.alive;m++){if(i.clock=e.time+m*u,n&&m%12===0){if(l.time=i.clock,c){let x=c[Math.min(m/2,c.length-1)],g=l.bikes[t.target.i];g.p.copy(x),g.x=x.x,g.y=x.y,g.z=x.z,f&&(i.task={...t.task,goal:[h[0]+x.x-t.target.x,h[1]+x.z-t.target.z]})}o={...n(i,l)}}else if(m>0&&(o.jump=!1),m%12===10&&(o.brake=!1),!n&&m>=21&&!i.bank&&(o.steer=0,h)){let x=h[0]-i.x,g=h[1]-i.z,p=x*Math.sin(i.yaw)-g*Math.cos(i.yaw);p>4&&(o.steer=te(1.94*Math.atan2(x*Math.cos(i.yaw)+g*Math.sin(i.yaw),p)-i.turn*.16,-1,1))}if(r(i,u,o,Ox,d),!e.classic&&i.alive){let x=e.grid.get(Ji(i.x,i.z));x&&kl(i,null,u,Ox,d,x.filter(g=>i.clock-g.age<=Nn))}i.alive&&m%2===1&&a()}return s}var H2=()=>{},Bx=1/30,Gx=18,zh=27,Wx=(t,e)=>(t.x-e.x)**2+(t.z-e.z)**2<72**2;function Xx(t,e,n,i){let r=wp(e),s={...n},a=[];for(let o=0;o<=i;o++){if(o>0){if(r.clock=t.time+o*Bx,o>5&&(s.brake=!1),o>11&&!s.bend&&(s.steer=0),hs(r,Bx,s,H2,()=>{r.alive=!1}),!r.alive)break;s.jump=!1}a.push({x:r.x,y:r.y,z:r.z,fx:r.x+1.35*r.f.x,fz:r.z+1.35*r.f.z,tx:r.x-1.62*r.f.x,tz:r.z-1.62*r.f.z,ty:r.y-1.62*r.f.y})}return a}function Vx(t,e){return t.y-e.ty>=It||e.ty-t.y>=1.85?1/0:(t.fx-e.tx)**2+(t.fz-e.tz)**2}function Hx(t,e,n){let i=0,r=n?zh:Gx;for(let s=1;s<=r&&s<t.length&&s<e.length;s++){let a=t[s],o=e[s];if(Math.abs(a.y-o.y)<1.9){let l=(a.x-o.x)**2+(a.z-o.z)**2;if(l<2.65**2)return(n?150:80)-s;n&&s>=6&&l<5**2&&(i=28)}for(let l=0;l<s;l++){let c=Math.min(Vx(a,e[l]),Vx(o,t[l]));if(c<1.52**2)return(n?190:120)-s;n&&s>=6&&c<3**2&&(i=28)}}return i}function G2(t,e,n,i){let{bike:r,input:s}=e;if(e.manual||r.air||r.bank||s.jump||r.escapeUntil>t.time||r.deck.axis||r.deck.road)return[];let a=t.bikes.filter(h=>h.alive&&h.team!==r.team&&Wx(r,h)),o=[],l=(h,f)=>{let d=n(r,t,h,a);if(d.at!==1/0||d.cost>10)return;let u=Xx(t,r,h,i);u.length<=i||o.push({input:h,path:u,cost:f+d.cost*.6+(r.task?.drive?4:0)})},c=i===zh?[-1,-.5,-.24,0,.24,.5,1]:[-1,0,1];for(let h of c){let f=6+Math.abs(h-(s.steer||0))*3;h!==s.steer&&l({gas:!0,steer:h,boost:s.boost,brake:s.brake},f),(!s.boost||i===zh)&&!s.brake&&r.speed>32&&!(r.releaseUntil>t.time)&&l({gas:!0,steer:h,brake:!0},f+3)}return r.jumpLock<=0&&r.energy>=.36&&!s.boost&&!s.brake&&l({gas:!0,steer:s.steer,jump:!0},21),o}function W2(t,e,n){let i=[],r=new Set,s=e.some(u=>u.manual)?zh:Gx,a=0,o=e.map(()=>[]);function l(u){var g;let{bike:m,input:x}=e[u];return(g=o[u])[0]??(g[0]={input:x,path:Xx(t,m,x,s),cost:0})}for(let u=1;u<e.length;u++)for(let m=0;m<u;m++){let x=e[u].manual||e[m].manual;if(x?je(e[u].bike,e[m].bike)>112:!Wx(e[u].bike,e[m].bike))continue;let g=Hx(l(u).path,l(m).path,x);i.push({i:u,j:m,player:x}),g&&(r.add(u),r.add(m),a+=g)}if(!a)return;for(let u of r)o[u].push(...G2(t,e[u],n,s));let c=e.map(()=>[]);for(let{i:u,j:m,player:x}of i){let g=o[u].map(p=>o[m].map(v=>Hx(p.path,v.path,x)));c[u].push({j:m,table:g})}let h=[],f;function d(u,m){if(!(m>=a)){if(u===e.length){a=m,f=h.slice();return}for(let x=0;x<Math.max(1,o[u].length);x++){h[u]=x;let g=o[u][x]?.cost||0;for(let{j:p,table:v}of c[u])g+=v[x][h[p]];d(u+1,m+g)}}}d(0,0),f?.forEach((u,m)=>{if(!u)return;let x=e[m],g=x.bike;x.input=g.plan=o[m][u].input,x.yielding=!0,g.mistake=null,g.counter=null,g.decision=g.yieldUntil=t.time+.099,g.task&&(g.task.mate=null)})}function X2(t,e){let n=[];for(let s of e){let a=s.bike;if(!(e.length<3||s.manual||a.bank||a.shortcut||a.perchAt>t.time||a.climbAfter>t.time)&&!(a.task?.active&&!a.deck.axis)){if(a.deck.axis||a.air||a.y>24){a.levelOrder&&n.push({b:a,cost:-500-a.y,m:a.rampOrder});continue}for(let o of t.layout?.mouths??cs){if(!o.up||Math.abs(o.y-a.y)>1)continue;let l=o.x-a.x,c=o.z-a.z,h=Math.hypot(l,c),f=o.fx*a.f.x+o.fz*a.f.z,d=h+Math.hypot(o.x-a.target.x,o.z-a.target.z)*.36+(1-f)*46+Math.max(0,-l*o.fx-c*o.fz)*.8-a.y*6-(o===a.rampOrder?95:0)-(a.levelOrder===2?50:0);n.push({b:a,cost:d,m:o})}}}n.sort((s,a)=>s.cost-a.cost);let i=new Set;for(let{bike:s}of e)s.levelOrder=e.length>=3?0:null,s.rampOrder=null;let r=2;for(let{b:s,m:a}of n)if(!(s.levelOrder||a&&i.has(a))&&(s.levelOrder=Math.min(r--,t.layout?.top??2),s.rampOrder=a,a&&i.add(a),r<=4-e.length))break}function q2(t){if(t.length===1)return t[0].role==="duel"?S("\u6B8B\u5C40\u5BF9\u51B3","Duel"):t[0].role==="attack"?S("\u4E3B\u52A8\u622A\u51FB","Intercept"):S("\u5355\u8F66\u5E94\u6218","Solo");let e=t.find(i=>i.role==="relief");if(e)return e.bike.task.phase==="screen"?S("\u62C6\u89E3\u5939\u51FB","Break pincer"):S("\u63A9\u62A4\u7A81\u56F4","Cover escape");if(t.some(i=>i.role==="ambush"))return S("\u524D\u4F0F\u540E\u8FFD","Chase and ambush");if(t.some(i=>i.role==="runner"))return S("\u7ED5\u8DEF\u622A\u51FB","Flank");let n=new Map;for(let{target:i}of t)n.set(i,(n.get(i)||0)+1);return n.size===1?["","",S("\u53CC\u8F66\u5939\u51FB","Pincer"),S("\u4E09\u8F66\u5C01\u9501","Triple block"),S("\u5168\u961F\u5408\u56F4","Encircle")][t.length]:[...n.values()].sort((i,r)=>r-i).join("\uFF0B")+S(" \u5206\u9632"," split")}var Uh=class{approach(e,n){if(e.length<2)return 0;let i=e.slice().sort((s,a)=>je(s,n)-je(a,n)).slice(0,2),r=0;for(let s of i){let a=n.x-s.x,o=n.z-s.z;r+=6*(1-(s.f.x*a+s.f.z*o)/Math.max(1,Math.hypot(a,o)))}return r-(n.jumpLock>1.5?8:0)}coordinate(e,n,i,r,s){s(e,n,i,r);let a=i.map(o=>({bike:o,target:o.target,role:o.role,manual:o===e.me&&!e.autopilot}));X2(e,a),this.plan={time:e.time,focus:n.target,orders:a,tactic:q2(a),pending:!0}}drive(e,n,i,r){if(!this.plan)return;let{orders:s,pending:a}=this.plan,o=a;for(let l of s){let c=l.bike;if(c.clock=e.time,l.manual&&!a){let h=this.lastInput;o=n.steer!==h.steer||n.brake!==h.brake||n.boost!==h.boost||n.jump!==h.jump||n.gas!==h.gas}l.manual&&o&&(this.lastInput={...n}),l.input=l.manual?n:i(c,e)}o&&s.length>1&&W2(e,s,r),this.plan.pending=!1;for(let l of s)l.bike.intent=l.input}};var{abs:fn,sign:po,min:Ep,max:qx,hypot:Kx,sin:Yx,cos:Zx,atan2:Y2}=Math,Z2=(t,e)=>t.f.x*e.dz-t.f.z*e.dx,Br=(t,e)=>Kx(t.x-e.x,t.z-e.z),Vl=(t,e)=>t.f.x*(e.x-t.x)+t.f.z*(e.z-t.z);function Nh(t){if(t.bank||t.y<-.1||t.y>6||t.deck.road)return null;let e=lt(t.x,t.z);if(e<15||e>119)return null;let n=zi(t.x,t.z),i=Bt(n),r=Z2(t,i);return fn(r)<.77?null:{s:n,d:e,p:i,dir:po(r)}}function Fh(t,e,n){let i=2*Mt+no*(1-n/zt),r=t.s-t.p.q*En,s=t.p.q*i+Ep(2*Mt,r)+qx(0,r-2*Mt)*(1-n/zt),a=to(s+e*t.dir,4*i),o=a%i,l=Math.floor(a/i)*En+Ep(o,2*Mt)+qx(0,o-2*Mt)/(1-n/zt),c=Bt(l);return{x:c.x+c.dx*n,z:c.z+c.dz*n}}var Ap=(t,e,n=0,i=0)=>t.point(e===1?n:Zs-n,i),$x=(t,e)=>e.dir===1?e.road.s(t.x,t.z):Zs-e.road.s(t.x,t.z);function jx(t,e,n,i){let r=e.runner;if(r?.alive&&r.shortcut){let h=r.shortcut;if($x(r,h)>=0||h.enemy.alive&&Nh(h.enemy))return;r.shortcut=null}if(e.runner=null,n.length<2||!i||!t.district)return;let s=Nh(i);if(!s||s.p.bend||s.d>95||!n.some(h=>h!==r&&Br(h,i)<110&&h.f.dot(i.f)>.68))return;let o=1/0,l=null,c;for(let h of zg)for(let f of[-1,1]){let d=Ap(h,f),u=Ap(h,-f),m=Vl(i,d);if(m>175||m<-208||Br(i,d)>231)continue;let x=f===1?h.sx:0,g=f===1?0:h.sz;if(x*i.f.x+g*i.f.z<.87)continue;let v=(2*(Mt-Ug)+Math.PI*.5*(zt-s.d)+m)/te(i.speed,38,53);for(let _ of n){if(!_.i&&!t.autopilot||_.air||_.bank||_.deck.road||t.time<_.noCutUntil)continue;let y=lt(_.x,_.z),M=Vl(_,d);if(y<52||y>104||M<36||M>200||_.f.dot(i.f)<.84)continue;let E=Br(_,d);if(E>218||E-M>28)continue;let A=0;for(let w of t.bikes){if(!w.alive||w===_||Br(_,w)>52)continue;let k=lt(w.x,w.z);k>y+1&&k<101&&Vl(_,w)>-7&&A++}let C=v-(E+Zs+38)/te(_.speed,41,52);if(C<.45||A>1)continue;let T=A*48+(100-y)*1.6+fn(C-2.7)*6-(_.elite?5:0);T<o&&(o=T,l=_,c={road:h,dir:f,enemy:i,issued:t.time,gain:C,exit:u,offset:te((y-84)*.45,-8,8)*f})}}l&&(e.runner=l,l.shortcut=c,l.plan=null,l.counter=null)}function js(t,e,n=!1,i=!1){let r=e.x-t.x,s=e.z-t.z,a=Y2(r*Zx(t.yaw)+s*Yx(t.yaw),r*Yx(t.yaw)-s*Zx(t.yaw));return{steer:te(a*1.98-t.turn*.16,-1,1),gas:!i,boost:n&&fn(a)<.45}}function Tp(t,e){t.shortcut=null,t.noCutUntil=e.time+3,t.squad.runner===t&&(t.squad.runner=null)}function K2(t,e){let n=t.shortcut;if(!n)return null;let i=$x(t,n),r=n.road.w(t.x,t.z);if(t.bank||t.y<-.01||e.time-n.issued>21||!n.arrived&&i>20&&i<Zs-10&&fn(r)>yn+5)return Tp(t,e),null;if(!n.arrived&&i<Zs-1){let l=i<-46?-24:i<-19?4:i+41;return js(t,Ap(n.road,n.dir,l,n.offset),i>16&&i<Zs-95&&n.gain<2&&(t.boost||t.energy>.54))}n.arrived=!0;let s=1/0,a=null,o;for(let l of e.bikes){if(!l.alive||l.team===t.team||l.bank||l.deck.road||l.y>5||t.squad.commander&&l!==t.target)continue;let c=Nh(l);if(!c)continue;let h=n.dir===1?-l.f.z*n.road.sz:-l.f.x*n.road.sx,f=Br(t,l);if(h<.43||f>350||Vl(l,t)<-25)continue;let d=t.squad.some(m=>m.alive&&m!==t&&Br(m,l)<58&&m.f.dot(l.f)>.6),u=f-(d?80:0)-(n.enemy===l?28:0)-(t.squad.target===l?22:0);u<s&&(s=u,a=l,o=c)}if(a){n.enemy=a;let l=Br(t,a);if(l<49){let h=po(lt(t.x,t.z)-o.d)||1,f=Fh(o,te(l*.52+5,9,26),te(o.d-h*13,23,95));return Tp(t,e),t.intercept=a,t.interceptPoint=f,t.interceptUntil=e.time+Ep(.77,l/45),js(t,f,!0)}let c=te(o.d+15,31,96);return js(t,Fh(o,te(l*.52+12,14,145),c))}return Tp(t,e),null}function Jx(t,e){if(!e.district)return null;if(t.shortcut){let x=K2(t,e);if(x)return x}if(t.bank||t.air)return null;if(t.deck.road){let x=t.deck.road,g=po(t.f.x*x.dx+t.f.z*x.dz)||1,p=x.s(t.x,t.z);return js(t,x.point(p+43*g,te(x.w(t.x,t.z),-10,10)),t.boost||t.energy>.65)}if(t.role==="duel"||t.role==="attack")return null;let n=Nh(t);if(!n)return null;if(t.interceptUntil>e.time&&t.intercept?.alive&&(!t.squad.commander||t.intercept===t.target))return js(t,t.interceptPoint,!0);let i=null,r=1/0,s=0,a=0,o=0,{d:l,dir:c,p:h}=n;for(let x of e.bikes){if(!x.alive||t===x||x.bank||fn(x.y-t.y)>4)continue;let g=x.x-t.x,p=x.z-t.z;if(Kx(g,p)>155||x.f.dot(t.f)<.56||(o++,x.team===t.team||t.squad.commander&&x!==t.target))continue;let _=(g*h.dz-p*h.dx)*c,y=lt(x.x,x.z)-l,M=fn(_-5)*.51+fn(y)-(x===t.target?6:0);M<r&&(r=M,i=x,s=_,a=y)}if(!i&&!(o&&t.squad.runner?.alive))return t.paceStart=null,null;if(t.distance<t.attackThrough)return null;(t.paceStart==null||t.distance-t.lastAlong>130)&&(t.paceStart=t.distance),t.lastAlong=t.distance;let f=te(195+o*173+80*t.style,210,1370);if(t.distance-t.paceStart>f&&!h.bend&&!t.squad.runner?.alive)return t.paceStart=null,t.attackThrough=t.distance+te(760-52*o,320,680),null;let d=te(l,29,84),u=!1,m=!1;if(i){let x=fn(s)<24&&fn(a)<26,g=t.squad.some(y=>y!==t&&y.alive&&fn(y.y-t.y)<3&&Br(y,i)<37&&y.f.dot(t.f)>.81&&(lt(y.x,y.z)-lt(i.x,i.z))*a>0),p=g?3.35:5.25,v=po(a||t.style)*(fn(a)-p);if(d=te(l+te(v,-3.3,3.3),29,84),u=s>13&&(fn(a)>3||s>39),x&&fn(a)<2.9&&(d=te(l-po(a||1)*4.5,26,86)),x&&i.boost&&s>0&&(u=!0),t.role==="evade"&&fn(a)<7&&s>-12&&(u=!0),s<-6&&s>-19&&fn(a)<11&&fn(a)>2.7&&(g||t.elite||t.role==="cross")&&!h.bend&&!t.squad.some(M=>M!==t&&M.alive&&Br(M,t)<28&&Vl(t,M)<6&&(lt(M.x,M.z)-l)*a>0&&fn(lt(M.x,M.z)-l)<fn(a)+3)){let M=Fh(n,19,te(l+a+po(a)*5,22,88));return js(t,M,!0)}s<-28&&i.speed<39&&l>36&&(m=!0)}return js(t,Fh(n,h.bend?29:38,d),u,m)}var Qx=()=>{};function ev(t){t.alive=!1}function tv(t,e,n,i){let r={...t,p:t.p.clone(),u:new ie,r:t.r.clone(),f:t.f.clone(),parts:null,flare:null,simulation:t},s=1/60;for(let a=0;a<i;a++){if(a===9&&n.brake&&(n={...n,brake:!1}),n.hook&&a===Math.ceil(n.hook*60)&&(n={steer:-n.steer,gas:!0,brake:!0}),hs(r,s,n,Qx,ev),!r.alive)return a;let o=e.grid.get(Ji(r.x,r.z));if(o&&kl(r,null,s,Qx,ev,o),!r.alive)return a}return 1/0}function nv(t,e,n,i,r){if(t.bank||t.lookAgain>e.time&&!n.jump&&!n.hook)return n;t.lookAgain=e.time+.064;let s=n.jump?t.apex?90:68:t.air?47:35,a=tv(t,e,n,s);if(a===1/0||a>31&&!n.jump)return n;let o=t.apex?Math.min(a,50):a,l=n,c=!t.air&&t.jumpLock<=0&&t.energy>=.32;for(let h of[n.steer,0,-1,1,-.53,.53]){for(let f=0;f<4;f++){if(f===2&&!c||f===3&&!vi(t)||f===1&&t.brakeTime>.15)continue;let d={steer:h,gas:!0,brake:f===1,jump:f===2,boost:f===3},u=r(t,e,d,i);if(u.at<.15&&a>14)continue;let m=tv(t,e,d,d.jump?t.apex?90:64:38),x=(m===1/0?54:t.apex?Math.min(m,50):m)-Math.min(11,u.cost*.18)-Math.abs(n.steer-h)*2-(d.jump?4:0)-(d.brake?1:0);if(x>o&&(o=x,l=d),x>53)break}if(o>53)break}return l!==n&&(t.counter=null,t.escapeUntil=e.time+.098,t.escapes=(t.escapes||0)+1),l}var{abs:Oh,cos:bp,sin:Rp,max:iv,min:Cp}=Math,Kt=.05,rv=21;function mo(t,e=!1){let n=[],i=[t.turn,0,-1,1,-.65,.65].map((r,s)=>({steer:r,primary:s<2}));if(e){i.push({steer:-.4},{steer:.4}),t.air||i.push({steer:-1,delay:5},{steer:1,delay:5}),t.energy>.14&&i.push({steer:0,sprint:!0,primary:!0});let r=iv(t.jumpLock,(.32-t.energy)/.088,0);!t.air&&r<.86&&i.push({steer:0,launch:r})}for(let{steer:r,sprint:s,launch:a,primary:o,delay:l}of i){let c=t.x,h=t.z,f=t.yaw,d=t.speed,u=t.turn,m=[];m.primary=o,m.jump=a!=null;let x=t.y,g=t.vy,p=t.air;for(let v=1;v<=rv;v++){a!=null&&!p&&v*Kt>a&&(g=15.8,p=!0);let _=!p&&Oh(r)===.65&&v<=4;d=$s(d,_,s?v*Kt*.34<t.energy:a==null&&t.boost&&v<10,!0,Kt);let y=v<=l?t.turn:r;u+=(y-u)*(u*y<0?.53:.39),f+=u*zn(d,p,_?v*Kt:0)*Kt;let M=Rp(f),E=-bp(f);if(c+=M*Kt*d,h+=E*Kt*d,p){let A=Fn(t,c,h,x+.02).height(c,h);x+=g*Kt-13*Kt*Kt,g-=26*Kt,x<=A&&g<0&&(x=A,p=!1)}m.push({x:c+M*1.25,z:h+E*1.25,dx:M,dz:E,height:x})}n.push(m)}return n}function go(t,e,n,i){let r=t.x,s=t.z,a=t.yaw,o=t.turn,l=t.speed,c=r-1.62*Rp(a),h=s+1.62*bp(a),f=0,d=0;for(let u=0;u<15;u++){let m=e.hook?(u+1)*Kt>=e.hook&&(u+1)*Kt<e.hook+.13:e.brake&&u<4;l=$s(l,m,e.boost,e.gas,Kt);let x=e.hook?(u+1)*Kt<e.hook?e.steer:(u+1)*Kt<2*e.hook+.06?-e.steer:0:u<9?e.steer:0;o+=(x-o)*(o*x<0?.53:.39),a+=o*zn(l,!1,m?(u+1)*Kt:0)*Kt;let g=Rp(a),p=-bp(a);r+=g*Kt*l,s+=p*Kt*l;let v=r-1.62*g,_=s-1.62*p;i&&i.line.push({x:r,z:s,ex:v,ez:_,fx:r+1.25*g,fz:s+1.25*p});let y=v-c,M=_-h,E=1/(y*y+M*M);for(let A=0;A<n.length;A++){if(d>>A&1)continue;let C=n[A];for(let T=u+1;T<rv;T++){let w=C[T],k=w.x-c,U=w.z-h;if(Oh(k)>4.4||Oh(U)>4.4)continue;let N=iv(0,Cp(1,(k*y+U*M)*E));if((k-N*y)**2+(U-N*M)**2>1.82)continue;let V=Oh(g*w.dz-p*w.dx);if(V<(i?.56:.48)||i&&(w.height>t.y+It*Qi((T-u)*l*Kt)-.1||w.height<t.y-1.6))continue;let O=(1.31-T*.04)*(A===0?1.7:1)*Cp(1,V*1.28)*(T-u<6?1.3:1);f+=O,i&&(i.cover[A]=O*(T-u<=4?1.65:1),(A===0||A===1)&&(i.first=Cp(i.first,(T+1)*Kt))),d|=1<<A;break}}c=v,h=_}return f}var{abs:bn,cos:Vh,sin:sv,atan2:$2,min:Hl,max:xo,sign:Ip}=Math;function j2(t,[e,n]){let i=e-t.x,r=n-t.z;return $2(i*Vh(t.yaw)+r*sv(t.yaw),i*sv(t.yaw)-r*Vh(t.yaw))}function J2(t,e,n){let i=ht(n,t),r=ht(n,e),s=Ip(i)||-Ip(r)||(t.i<e.i?-1:1),a=i*r>0&&(bn(i)>bn(r)||bn(i)===bn(r)&&t.i>e.i);return s*(a?10:5.6)}function Q2(t,e,n){let i=t.task,r=ct(n,t),s=ht(n,t),a=J2(t,e,n);if(r>15||bn(s)>50||Vh(n.yaw-t.yaw)<.42||t.air||t.deck.axis)return;let o=r+te(15+bn(s)*.55,17,40),l=Cn(n,o,a+n.turn*te(o*.27,0,9));lt(...l)<15||(i.goal=l,i.active=!0,i.boost=r<10&&(r<2||Vh(t.yaw-n.yaw)>.86),i.coast=i.slow=!1,i.phase=n.air&&t.role==="catch"?"stageLanding":a<0?"pincerLeft":"pincerRight",i.until=0)}function av(t,e){for(let n=0;n<t.length;n++){let i=t[n],r=e[n];if((i.x-r.x)**2+(i.z-r.z)**2<3.2**2)return!0;for(let s=0;s<n;s++)if((i.fx-e[s].ex)**2+(i.fz-e[s].ez)**2<2.1**2||(r.fx-t[s].ex)**2+(r.fz-t[s].ez)**2<2.1**2)return!0}return!1}function ov(t,e,n,i,r,s){let a=!t.i&&!i.autopilot,o=t.task,l=j2(t,o.goal),c=a?{steer:t.turn,boost:t.boost,brake:t.braking,gas:!0}:{steer:te(l*1.94-t.turn*.16,-1,1),gas:!o.coast,brake:!!o.slow,boost:o.boost&&bn(l)<.8&&vi(t)},h=i.bikes.filter(u=>u.alive&&u!==t&&u!==e&&bn(u.x-t.x)<72&&bn(u.z-t.z)<72),f=[];function d(u,m=!1){let x={k:u,line:[],cover:Array(r.length).fill(0),first:1/0,defaultLine:m};go(t,u,r,x);let g=a?{cost:0,at:1/0}:s(t,i,u,h);g.at!==1/0||g.cost>10||(x.cost=g.cost*.38+bn(u.steer-c.steer)*.74+bn(u.steer-t.turn)*.2+(u.brake?.28:0),f.push(x))}if(d(c,!0),a)return f;for(let u of[-1,-.72,-.4,0,.4,.72,1])d({steer:u,gas:!0,boost:c.boost}),bn(u)>.5&&t.speed>33&&t.brakeTime<.14&&!(t.releaseUntil>i.time)&&d({steer:u,gas:!0,brake:!0});return f}function Bh(t,e,n,i){if(!t.i&&!e.autopilot)return;let r=t.task;r.phase=i,r.until=0,r.drive=n.k,r.expires=e.time+.105,r.goal=[n.line[8].x,n.line[8].z],t.decision=0,t.counter=null}function eE(t,e,n,i){let r=lt(i.x,i.z);if(r>46||i.deck.axis||Math.max(je(e,i),je(n,i))>185)return!1;let s=Bt(zi(i.x,i.z)),a=i.f.x*s.dz-i.f.z*s.dx;if(!i.bank&&bn(a)<.55)return!1;let o=x=>ct(i,x)-.5*lt(x.x,x.z)+(x.bank?120:0)-(x.innerUntil>t.time?65:0),l=o(e)<o(n)?e:n;if(l.air||l.bank||l.deck.axis||l.y>1||l.task.jump||!l.i&&!t.autopilot||lt(l.x,l.z)>110)return!1;let h=Ip(a),f=te(28+je(l,i)*.38,34,81),d=Bt(zi(l.x,l.z)+h*f),u=te(r+20,26,54),m=l.task;return l.innerUntil=t.time+.85,m.goal=[d.x+d.dx*u,d.z+d.dz*u],m.active=!0,m.phase="insideLine",m.coast=m.slow=!1,m.boost=ct(i,l)<5,!0}function tE(t,e,n,i,r){if(e.task.pair=n.task.pair=!0,eE(t,e,n,i)||i.bank||i.deck.axis||e.bank||n.bank||e.deck.axis||n.deck.axis||e.deck.road||n.deck.road||e.role==="drop"||n.role==="drop")return;let s=je(e,i),a=je(n,i);if(Hl(s,a)>145||bn(e.y-n.y)>4||!i.air&&xo(bn(e.y-i.y),bn(n.y-i.y))>2)return;for(let[y,M]of[[e,n],[n,e]])y.task.phase!=="leap"&&je(y,i)<120&&Q2(y,M,i);if(e.air||n.air||!e.task.active||!n.task.active||e.task.jump||n.task.jump||Hl(s,a)>46||xo(s,a)>89)return;let o=je(e,n)<35;if(!o&&xo(ct(i,e),ct(i,n))<3)return;let l=mo(i,!0),c=ov(e,n,i,t,l,r),h=ov(n,e,i,t,l,r),f=l.some(y=>y.jump);if(!c.length||!h.length)return;let d=o&&(!c[0].defaultLine||!h[0].defaultLine||av(c[0].line,h[0].line)),u=d?-1/0:1.75,m;for(let y of c)for(let M of h){let E=-y.cost-M.cost,A=1/0;for(let T=0;T<l.length;T++){let w=xo(y.cover[T],M.cover[T]);A=Hl(A,w),E+=w*(l[T].primary?1.6:l[T].jump?2:.53)}A>0&&(E+=5+A*4);let C=Hl(y.first,M.first);C<1/0&&(E+=f?xo(0,.59-C)*7:1),f&&xo(y.first,M.first)<1/0&&(E-=5),!(C===1/0&&!d)&&(E<=u||av(y.line,M.line)||(u=E,m=[y,M]))}if(!m)return;let[x,g]=m;if((e.i&&n.i||t.autopilot)&&(e.task.mate=n.i,n.task.mate=e.i),Hl(x.first,g.first)===1/0){d&&(Bh(e,t,x,x.defaultLine?e.task.phase:"yield"),Bh(n,t,g,g.defaultLine?n.task.phase:"yield"));return}let p=x.first<=g.first,v=f?"guardJump":"guardTurn",_=i.air?"landing":"pairCut";Bh(e,t,x,p?_:v),Bh(n,t,g,p?v:_)}function lv(t,e,n){e=e.filter(i=>i.task&&i.role!=="break"&&i.role!=="relief"&&i.role!=="ambush");for(let i of e){let r=e.filter(s=>s.target===i.target);r.length===2&&r[0]===i&&tE(t,i,r[1],i.target,n)}}var{abs:Js,sin:Vr,cos:vs,hypot:nE,min:iE,max:cv,sign:Pp,atan2:rE}=Math;function Hh(t,e,n,i,r){if(t.bank){let h=Bt(t.bank.s+(t.speed*e+r)*t.bank.dir),f=te(12+i*t.bank.dir,10,26);return[h.x+f*h.dx,h.z+f*h.dz]}let s=iE(e,.83),a=n*s*.5,o=t.speed*s*(Js(a)<.001?1:Vr(a)/a),l=t.yaw+2*a,c=t.speed*(e-s)+r;return[t.x+o*Vr(t.yaw+a)+c*Vr(l)+i*vs(l),t.z-o*vs(t.yaw+a)-c*vs(l)+i*Vr(l)]}function kp(t,e,n,i,r,s){let a=n.time,o=a-(t.attackSince??n.duelSince??0),l=vi(t),c=vs(e.yaw-t.yaw),h=Js(r),f=e.jumpLock>1.25,d=Pp(r)||(t.style>0?1:-1),u=Js(t.y-e.y)<4;t.curve=.53*(t.curve||0)+.47*e.turn*zn(e.speed,e.air,e.brakeTime);let m=Js(t.curve)>.32?t.curve*.84:0;if(t.push&&c>.55&&Js(i)<44&&h<28&&!t.air){let T=-Pp(t.x*vs(t.yaw)+t.z*Vr(t.yaw)),w=lt(t.x,t.z)<61;if(!t.gambit||t.gambit.recover<a){let k=w?T:i<0?d:-d;t.gambit={goal:Hh(e,0,m,k*54,i-12),slow:!0,until:a+.86,recover:a+1.9}}if(a<t.gambit.until)return t.gambit}if(t.slash?.until>a&&u)return t.slash;if(u&&c>.42&&i>4&&i<30&&h<19&&!t.air){let T=Hh(e,0,m,-d*18,i-4);return t.slash={goal:T,slow:i>7||h<9,until:a+.43},t.slash}if(u&&i>4.8&&i<29&&h<17&&c>-.35&&(c>.64||r*Vr(t.yaw-e.yaw)<0)&&!t.air){let T=te(h/32+.14,.22,.59),w=Hh(e,T,m,-d*13,6);return t.slash={goal:w,boost:l&&i<14,until:a+T*.88},t.slash}let x=i<3&&c>.42,g=x&&h<21,p=x?d*(f?4.8:7.3):0;x&&m&&h>8&&(p=Pp(m)*5.5),c<-.6&&h<18&&(p=d*(3.4+1.25*t.style));let v=g||s>45&&c>-.35||f&&s<67,_=l&&v,y=cv(32,(_?57:45)*.76+t.speed*.24),M=(f?5:9)+t.style*2,E,A=1/0;for(let T=1;T<=16;T++){let w=T*.125,k=Hh(e,w,m,p,M),U=k[0]-t.x,N=k[1]-t.z,V=Js(rE(U*vs(t.yaw)+N*Vr(t.yaw),U*Vr(t.yaw)-N*vs(t.yaw))),O=nE(U,N)/y+.14*V*V,D=Js(O-w)+.105*w+cv(0,9-lt(k[0],k[1]))*.053;D<A&&(A=D,E=k)}if(s>54){let T=nt-(o>9?44:27);if(E=E.map(w=>te(w,-T,T)),o>8&&!g){let w=(Math.floor(o/4+t.style)%2?1:-1)*12;E[0]+=vs(e.yaw)*w,E[1]+=Vr(e.yaw)*w}}let C=u&&i>3&&i<18&&h>7&&h<21&&c>.7&&t.speed>e.speed+6;return{goal:E,boost:_,slow:C}}var{abs:me,sin:Qs,cos:ea,hypot:Bi,min:Bn,max:jt,sign:Oi,atan2:sE}=Math,aE=(t,e,n)=>sE((e-t.x)*ea(t.yaw)+(n-t.z)*Qs(t.yaw),(e-t.x)*Qs(t.yaw)-(n-t.z)*ea(t.yaw));function Lp(t){if(t.air)return null;for(let e of t.layout?.mouths??cs){if(!e.up||me(e.y-t.y)>1)continue;let n=e.x-t.x,i=e.z-t.z,r=n*e.fx+i*e.fz,s=me(n*e.fz-i*e.fx);if(r>-2&&r<70&&s<12&&t.f.x*e.fx+t.f.z*e.fz>.88)return e}return null}var uv=[0,1,2,1,2,1,0,2,1,0,1,2];function hv(t,e){let n=t.deck;if(n.road||n.h<(t.layout?.base??0)+1)return null;let i=1/0,r=null;for(let[s,a]of[[n.x0-16,e.z],[n.x1+16,e.z],[e.x,n.z0-16],[e.x,n.z1+16],...(t.layout??Dn.get(1)).drops]){if(Fn(t,s,a,t.y+.1).height(s,a)>t.y-4)continue;let o=Bi(s-t.x,a-t.z)+Bi(s-e.x,a-e.z)*.7;o<i&&(i=o,r=[s,a])}return r}function mv(t,e){t.climb=null,t.climbAfter=e.time+Nn,t.perchAt=e.time+12}function oE(t,e,n){if(n.time<t.climbAfter)return null;let i=t.climb;if(i&&(me(i.m.y-t.y)>1||n.time-i.seen>1.6)&&(i=t.climb=null),!i){let d=1/0,u=null;for(let g of t.layout?.mouths??cs){if(!g.up||me(g.y-t.y)>1)continue;let p=Bi(g.x-t.x,g.z-t.z)+Bi(g.x-e.x,g.z-e.z)*.6;p<d&&(d=p,u=g)}if(t.rampOrder&&me(t.rampOrder.y-t.y)<1&&(u=t.rampOrder),!u)return null;let m=te(t.f.x*u.fx+t.f.z*u.fz,0,1),x=45+55*(1-m);i=t.climb={m:u,x:te(u.x-u.fx*x,-440,440),z:te(u.z-u.fz*x,-440,440),best:1/0,lined:!1}}i.seen=n.time;let r=i.m,s=r.x-t.x,a=r.z-t.z,o=s*r.fx+a*r.fz,l=me(s*r.fz-a*r.fx),c=Bi(i.x-t.x,i.z-t.z),h=t.speed/zn(t.speed,!1,0);!i.lined&&o>15&&(c<jt(22,h+5)||l<10&&t.f.x*r.fx+t.f.z*r.fz>.5)&&(i.lined=!0,i.best=1/0);let f=i.lined?Bi(s,a):c;return f<i.best-5&&(i.best=f,i.progressAt=n.time),n.time-i.progressAt>1.8||i.lined&&o<-4?(mv(t,n),null):i.lined?[r.x+r.fx*60,r.z+r.fz*60]:[i.x,i.z]}function lE(t,e){if(!t.district||t.bank||t.air||t.deck.axis||!t.target?.alive)return!1;if(t.task?.active||je(t,t.target)<85)return t.regroupUntil=0,!1;if(e.time<t.regroupUntil)return!0;if(e.time<t.nextLoopCheck||t.trail.length<2)return!1;t.nextLoopCheck=e.time+.25;let n=t.trail.find(i=>e.time-i.age<=4.5);return!n||t.distance-n.d<145||me(n.y-t.y)>5||Bi(n.x-t.x,n.z-t.z)>(t.distance-n.d)*.24||e.bikes.some(i=>i.alive&&t.team!==i.team&&je(t,i)<55)?!1:(mv(t,e),t.regroupUntil=e.time+2.8,t.counter=t.cut=null,!0)}function gv(t){return t.district?!t.air&&(!!t.deck.axis&&t.f.y>0||!!Lp(t)):t.air?!1:t.deck.axis?t.f.y>0:t.y>2?!1:me(t.x)>135&&me(me(t.z)-43)<15&&t.x*t.f.x<-85||me(t.z)>138&&me(t.x)<18&&t.z*t.f.z<-85}function cE(t,e,n,i,r,s){for(let a of lo(t,e,n))if(!(a.solid===!1||Math.max(a.h,a.end)<=i+.57||Math.min(a.h,a.end)-1.15>=i+3)&&(Gh(a,e,n,i)||Gh(a,e+r*1.7,n+s*1.7,i)||Gh(a,e-s*1.2,n+r*1.2,i)||Gh(a,e+s*1.2,n-r*1.2,i)))return!0;return!1}function Gh(t,e,n,i){if(!t.contains(e,n))return!1;let r=t.height(e,n);return r>i+.57&&r-1.15<i+3}var uE={cover:"guide",guide:"ignore",ignore:"cover"};function xv(t){let e=t.me,n=e.squad;if(!(t.broadcast||t.replay||t.mode!==0||!t.district||t.over||!e.alive||!n.some(i=>i!==e&&i.alive))){t.squadMode=uE[t.squadMode],n.target=n.runner=null;for(let i of n)i.decision=i.yieldUntil=0,i.mistake=i.counter=i.cut=i.shortcut=i.task=null,i.target=i.role=i.climb=null;return Dp(t,n),uo[t.squadMode]}}function hE(t,e,n){let i=t.me,r,s;if(t.squadMode==="guide"){let a=1/0;for(let h of e){let f=h.target,d=je(i,f)+je(h,f)*.6-(f===i.target?45:0);d<a&&(a=d,r=f)}let o=e.filter(h=>h.target===r),l=o.some(h=>h.role==="left"),c=o.some(h=>h.role==="right");l&&c?s="cross":l||c?s=l?"right":"left":s=ht(r,o[0])>0?"left":"right"}else t.autopilot&&(r=n.reduce((a,o)=>je(i,a)<je(i,o)?a:o),s="hunt");(i.target!==r||i.role!==s)&&(i.decision=0,i.cut=i.counter=i.task=null),i.target=r,i.role=s,i.levelOrder=i.rampOrder=null}function Dp(t,e){let n=t.bikes.filter(i=>i.alive);for(let i of t.squads){if(e&&e!==i)continue;let r=i.filter(a=>a.alive),s=n.filter(a=>a.team!==i[0].team);if(!r.length||!s.length){i.commander&&(i.commander.plan=null);continue}if(t.district&&t.mode===0){i.commander??(i.commander=new Uh);let a=i===t.me.squad&&t.me.alive&&r.length>1&&t.squadMode!=="cover",o=a?r.filter(l=>l!==t.me):r;if(i.commander.coordinate(t,i,o,s,fv),a&&(hE(t,o,s),t.squadMode==="guide")){let l=t.me;i.commander.plan.orders.unshift({bike:l,target:l.target,role:l.role,manual:!t.autopilot})}}else fv(t,i,r,s)}}function vv(t,e,n){e.commander?.drive(t,n,Xh,dn);let i=t.me;e===i.squad&&i.alive&&t.squadMode==="ignore"&&e.some(r=>r!==i&&r.alive)&&(i.clock=t.time,i.intent=n??Xh(i,t))}var Si=t=>t.role==="attack"||t.role==="duel";function fE(t,e,n,i){let r=i.length===1;r&&(t.duelSince??(t.duelSince=t.time));let s=r?"duel":"attack",a,o=1/0;for(let l of i){let c=je(n,l),h=c+(ct(n,l)<-8?12:0)-(l.jumpLock>1.5&&c<60?8:0)-(n.role===s&&l===n.target?14:0);h<o&&(o=h,a=l)}(n.role!==s||n.target!==a)&&(n.plan=n.gambit=n.slash=n.counter=n.cut=n.climb=n.paceRival=null,n.decision=n.yieldUntil=n.regroupUntil=n.escapeUntil=n.curve=0,n.attackSince=t.time,n.push=!1),n.task=n.shortcut=n.levelOrder=n.rampOrder=e.runner=null,n.role=s,n.target=e.target=a}function fv(t,e,n,i){if(n.length===1&&!e.some(l=>l.alive&&l!==n[0])){fE(t,e,n[0],i);return}let r=n.some(l=>l.task?.trap&&l.target===e.target);if(!e.target?.alive||!r&&t.time>=e.replan){let l=1/0;for(let c of i){let h=n.map(d=>je(d,c)).sort((d,u)=>d-u),f=h[0]+(h[1]||0)*.62+i.filter(d=>d!==c&&d.team===c.team&&je(d,c)<24).length*8;e.commander&&(f+=e.commander.approach(n,c)),c===e.target&&(f-=22),f<l&&(l=f,e.target=c)}e.replan=t.time+.85}let s=e.target;jx(t,e,n,s);let a=n.filter(l=>!l.shortcut);if(bx(t,e,a,i,Gl)){lv(t,a,dn),e.runner&&(e.runner.role="runner",e.runner.task=null,e.runner.target=s);return}for(let l of n)(l.task||l.target!==s)&&(l.decision=0,l.task=null,l.counter=null,l.cut=null),l.target=s,l.previous=l.role,l.role=l.shortcut?"runner":"hunt";function o(l,c){let h=1/0,f;for(let d of a){let u=c(d)-(d.previous===l?23:0);u<h&&(h=u,f=d)}return f&&(f.role=l,a.splice(a.indexOf(f),1)),f}if(n.length>1){let l=o("drop",c=>c.y>s.y+6||gv(c)||c.air&&c.takeoff?.dive?je(c,s)-c.y*4:1/0);if(a.length>=2){let c,h=1/0,f=(d,u)=>me(ct(s,d)-8)*.88+me(ht(s,d)-u*10)+jt(0,-u*ht(s,d))*.85+(d.previous===(u<0?"left":"right")?-24:0);for(let d of a)for(let u of a)if(d!==u){let m=f(d,-1)+f(u,1);m<h&&(h=m,c=[d,u])}c[0].role="left",c[1].role="right",a=a.filter(d=>!c.includes(d))}a.length&&o("cross",c=>me(ct(s,c)-38)+me(ht(s,c)))}for(let l of n){if(l.role==="hunt"&&n.length===1&&i.length>1){let c=i.reduce((h,f)=>je(h,l)<je(f,l)?h:f);i.some(h=>h.team===c.team&&h!==c&&h.alive)&&(l.role="evade"),l.target=c}l.role!==l.previous&&(l.decision=0)}}function Gl(t,e,n,i,r){let s=t.grid.get(Ji(n,i));if(!s)return 1/0;let a=1/0;for(let o of s){if(t.time-o.age>Nn||(o.rider===e||o.rider===e.simulation)&&e.distance-o.d<4)continue;let l=n-o.x,c=i-o.z,h=te((l*o.dx+c*o.dz)*o.inv,0,1),f=r-o.y-(o.to.y-o.y)*h,d=o.normal||o.to.normal;if(d){let u=l-h*o.dx,m=c-h*o.dz,x=f+.95,g=te(u*d.x+x*d.y+m*d.z,0,It);a=Bn(a,(u-d.x*g)**2+(m-d.z*g)**2+(x-d.y*g)**2);continue}f>It||f<-1.84||(a=Bn(a,(l-h*o.dx)**2+(c-h*o.dz)**2))}return a}function Wh(t,e,n){let i=jt(24,e.speed),r=ct(e,t),s=ht(e,t),a=Oi(s)||1,o=te((me(s)-2)/jt(26,t.speed),.1,3);for(let c=0;c<4;c++){let h=te(i*o+n-r,-70,70);o=te(Bi(h,s)/jt(29,t.speed),.12,3.8)}let l=i*o+n;return Cn(e,l,-a*te(10-me(s)*.35,0,9))}function dE(t,e){let n=t.target||e.me,i=je(t,n),r=ct(n,t),s=ht(n,t),a=!1,o=!1,l=!1,c=!1,h,f=t.task?.active&&t.task.phase==="dropCut";if(f)h=t.task.goal,c=!!t.task.jump&&!t.air,a=t.task.boost,l=t.task.coast,o=t.task.slow;else if(t.elite&&t.role==="evade")h=Cn(t,38,0);else if(t.role==="evade"){let g=1/0,p=1/0,v=1/0;for(let _ of e.bikes)if(_.alive&&_.team!==t.team&&me(_.y-t.y)<4){let y=ct(t,_),M=ht(t,_);if(y+jt(0,_.speed-t.speed)*.45<-4||y>25)continue;M<0?g=Bn(g,me(M)):p=Bn(p,M),y>0&&me(M)<4&&(v=Bn(v,y))}(g<12&&p<12||Bn(g,p)<5.2&&v<21)&&(t.runUntil=e.time+1.25),a=t.runUntil>e.time,v<8&&Bn(g,p)<3&&(a=!1),h=Cn(t,38,0),lt(...h)<Tt+4&&(h=[0,0])}else if(t.air&&t.takeoff?.dive&&t.y>(t.layout?.base??0)+1.8){let g=Math.min(t.takeoff.y-2,n.air?Math.max(3.35,n.y):4.15),p=(t.vy+Math.sqrt(Math.max(0,t.vy**2+52*(t.y-g))))/26,v=me(s)/Math.max(.055,p),_=me(Qs(t.yaw-n.yaw)),y=v/jt(.54,_);o=t.speed>y+2.4,l=y<36,a=y>46,h=Cn(t,30,0)}else if(!t.air&&t.deck.axis&&t.f.y>0){let g=t.deck;h=g.axis==="x"?[t.f.x>0?g.x1+8:g.x0-8,(g.z0+g.z1)/2]:[(g.x0+g.x1)/2,t.f.z>0?g.z1+8:g.z0-8]}else if(t.role==="drop"&&gv(t)){let g=t.district&&Lp(t);h=t.district?g?[g.x+g.fx*90,g.z+g.fz*90]:Cn(t,40,0):me(t.x)>135?[Oi(t.x)*71,Oi(t.z)*43]:[0,Oi(t.z)*55]}else if(t.role==="drop"&&t.y>n.y+5){let g=(3.4+Math.sqrt(11.559999999999999+52*jt(0,t.y-n.y-4.4)))/26,p=Wh(t,n,25+t.style*3),v=ct(n,t),_=v/jt(23,n.speed),y=Qs(t.yaw-n.yaw),M=me(y)>.46,E=t.deck;if(!t.air&&_>g+1.48&&!M){if(h=Cn(t,34,0),E.road){let A=E.road,C=Oi(t.f.x*A.dx+t.f.z*A.dz)||1,T=A.point(A.s(t.x,t.z)+34*C,te(A.w(t.x,t.z),-9,9));h=[T.x,T.z]}}else{h=p;let A=t.x+t.f.x*4.85,C=t.z+t.f.z*4.85;!t.air&&Fn(t,A,C,t.y+.1).height(A,C)<t.y-5&&(c=me(s)>14&&me(s)<64,o=me(s)<24,a=me(s)>38)}}else if(t.task?.active){if(t.task.drive&&t.task.expires>e.time&&!t.air)return t.aim=t.task.goal,t.dropOK=!1,{...t.task.drive};h=t.task.goal,a=t.task.boost,l=t.task.coast,o=t.task.slow,c=!!t.task.jump&&!t.air&&t.jumpLock<=0&&t.energy>=.32}else if(Si(t)){let g=kp(t,n,e,r,s,i);h=g.goal,a=g.boost||i>35&&ct(t,n)>5&&!g.slow,o=g.slow}else if(t.role==="left"||t.role==="right"){let g=t.role==="left"?-1:1,p=te(2.35+jt(0,i-6)*.18,2.4,10.5),v=te((me(s)-p)/30+.32,.28,1.8),_=jt(23,n.speed)*v+5;r>_-2&&me(s)>9&&(_=r+jt(3,18-me(s)*.3)),h=Cn(n,_,p*g),o=r>7&&me(s)<13&&t.speed>n.speed+3,l=r>5&&me(s)<14&&n.speed<40,a=r<-7&&i>15}else t.role==="cross"?(!t.cut||e.time>t.cut.until||t.cut.target!==n?(h=Wh(t,n,15+3*t.style),me(s)<9&&r>4&&me(Qs(n.yaw-t.yaw))>.48&&(t.cut={goal:Cn(t,33,0),until:e.time+.56,target:n})):h=t.cut.goal,a=me(s)>48&&r<35):(h=Wh(t,n,5+3*t.style),a=i>44&&r<0);if(!t.district&&!t.air&&!t.deck.axis&&t.y<1&&n.y>9&&i>60&&t.role!=="evade"){let g=Oi(t.x)||1,p=Oi(t.z)||1;me(t.x)>70?h=me(t.x)>129&&me(me(t.z)-43)<16?[g*71,p*43]:[g*146,p*43]:h=me(t.z)>129&&me(t.x)<18?[0,p*66]:[0,p*146]}if((t.elite||t.push&&t.role==="hunt")&&!t.task?.active&&!t.air&&!t.deck.axis&&!Si(t)&&t.role!=="evade"&&me(t.y-n.y)<3)if(i<50&&(r>3||t.role==="hunt"||t.role==="cross")){let g=kp(t,n,e,r,s,i);h=g.goal,a=g.boost,o=!!g.slow}else r<0&&i>25&&(a=!0);let d=e.mode===1&&t.team===1,u=(Si(t)||d||yv(e))&&!t.task?.active&&t.role!=="evade"&&!t.levelOrder;if(t.dropOK=!!f||u&&e.time<t.regroupUntil&&n.y<t.y-8,!f&&t.district&&!t.air&&!t.deck.axis&&!(e.time<t.regroupUntil)){let g=Math.round((t.y-(t.layout?.base??0))/16);t.perch=Bn(t.layout?.top??2,t.levelOrder??uv[t.i%uv.length]),t.tier!==void 0&&g<t.tier&&(t.perchAt=e.time+12),t.tier=g;let p=!u&&!t.task?.active&&g<t.perch&&e.time>(t.perchAt||0)&&i>45,v=n.y>t.y+8&&!(n.air&&n.vy<0)&&!(u&&(n.bank||n.air||n.deck.axis&&n.f.y<0));u&&!v&&(t.climb=null);let _=n.y<t.y-8&&Bi(n.x-t.x,n.z-t.z)<50+(t.y-n.y)*1.5;if(v||p&&n.y<t.y+8&&!_){let y=Lp(t);y?h=[y.x+y.fx*60,y.z+y.fz*60]:h=oE(t,n,e)||h}else if(n.y<t.y-8&&t.deck.h>(t.layout?.base??0)+1){let y=Bi(n.x-t.x,n.z-t.z),M=t.deck;M.cuts?(t.dropOK=!0,h=hv(t,n)||h):y<(g===t.perch?30:50)+(t.y-n.y)*1.5?(t.dropOK=!0,t.role!=="drop"&&(h=hv(t,n)||h)):u?(t.dropOK=!0,h=Wh(t,n,0)):Fn(t,n.x,n.z,t.y+.1).height(n.x,n.z)>t.y-1?h=[n.x,n.z]:h=[te(n.x,M.x0+14,M.x1-14),te(n.z,M.z0+14,M.z1-14)]}}if(n.bank&&!t.air&&t.y>=0&&t.task?.phase!=="insideLine"){let g=te(i/jt(34,t.speed),.28,3.8)*n.speed+24,p=Bt(n.bank.s+g*n.bank.dir);h=[p.x+p.dx*5,p.z+p.dz*5],a=i>68,o=l=!1}t.aim=h;let m=aE(t,...h),x=te(m*1.94-t.turn*.16,-1,1);return!t.air&&me(m)>1.24&&t.speed>38&&(o=!0),(t.brakeTime>=.165||e.time<t.releaseUntil||t.speed<30)&&(o=!1),a=a&&(t.air||me(m)<.8),t.brakeTime&&!o&&!t.air&&(l=!1),{steer:x,gas:!l,brake:!!o,boost:a&&!o,jump:c}}var pE=An.filter(t=>t.axis);function dv(t,e,n){if(n>17||jt(me(t),me(e))<108&&n<8)return!1;for(let i of pE){if(t<i.x0-1.6||t>i.x1+1.6||e<i.z0-1.6||e>i.z1+1.6)continue;let r=i.height(t,e)-n;if(r>.46&&r<4.6)return!0}return!1}function dn(t,e,n,i,r){let s=t.x,a=t.z,o=t.yaw,l=t.speed,c=t.turn,h=t.y,f=n.jump?t.task?.phase==="dropCut"&&t.dropOK?3.4:15.8:t.vy,d=t.air||n.jump,u=.04,m=t.brakeTime,x=t.f.y,g=n.jump?34:t.elite?30:26,p=0,v=!t.district||t.dropOK||t.y<8||t.air;for(let _=1;_<=g;_++){let y=_*u,M=n.hook?y<n.hook?n.steer:y<n.hook*2+.06?-n.steer:0:_<=(n.bend?21:11)?n.steer:0;c+=(M-c)*(M*c<0?.45:.33);let E=n.hook?y>=n.hook&&y<n.hook+.13:n.brake&&m<.18&&_<=5;m=E?m+u:0,l=$s(l,E,n.boost,n.gas,u),o+=c*zn(l,d,m)*u;let A=Qs(o),C=-ea(o),T=s,w=a,k=h,U=l*u*(d?1:Math.sqrt(jt(.52,1-x*x)));s+=A*U,a+=C*U;let N=Fn(t,s,a,h+(d?.12:1.54)),V=N.height(s,a),O=V>h+.57&&!d&&N.axis&&!N.contains(T,w);d||V<h-1.82?(d=!0,f-=26*u,h+=f*u,f<0&&h<V&&(h=V,d=!1,f=0)):(h=V,x=(h-k)/(u*l),f=te((h-k)/u,-7,8));let D=lt(s,a)-Tt;!v&&h<t.y-4&&(v=!0,p+=10),t.elite&&(!t.district&&_>6&&dv(s+A*4,a+C*4,h)&&(p+=9),D<28&&_>8&&(p+=(28-D)*.045));let I=Bn(Gl(e,t,s+A*1.3,a+C*1.3,h),Gl(e,t,(s+T)*.5+A,(a+w)*.5+C,(h+k)*.5));if(I<.89||D<2.4||O||(t.district?cE(t,s,a,h,A,C):!d&&(cp(s,a,h)||dv(s,a,h))))return{cost:p+40+(g+1-_)*7,at:y,wall:I<.89};(D<7||I<4)&&(p+=.53),!t.elite&&t.role==="duel"&&D<21&&_>10&&(p+=(21-D)*.027);for(let F of i){if(r&&(_===8||_===18)&&F.team!==t.team){let ae=F.x+F.f.x*F.speed*y,ge=F.z+F.f.z*F.speed*y,Ue=F.air?F.y+F.vy*y-13*y*y:F.y,_e=Bi(s-ae,a-ge)+Bn(4,me(h-Ue)),j=_===8?0:1;r[j]=Bn(r[j],_e)}if(me(F.y-h)>3.1||y>.28&&y<=.75&&t.task?.mate===F.i&&t.task.expires>e.time&&F.task?.mate===t.i&&n.steer===t.task.drive.steer&&!!n.gas==!!t.task.drive.gas&&!!n.boost==!!t.task.drive.boost&&!!n.brake==!!t.task.drive.brake&&!n.jump||t.role==="evade"&&t.f.dot(F.f)>.73&&me(ht(t,F))>2.05)continue;let Z=(s-F.x)*F.f.x+(a-F.z)*F.f.z,se=me((s-F.x)*F.f.z-(a-F.z)*F.f.x);if(F.team===t.team&&y<.69&&se<2.1&&Z>F.speed*y+1.6&&Z<F.speed*(y+.43)&&me(A*F.f.z-C*F.f.x)>.46&&(p+=7),!(se>3.1||Z<-2.7)){if(se<(t.elite?1.7:1.04)&&Z<F.speed*y-1.2&&Z>0&&y<(t.elite?.76:.67))return{cost:p+42+(g+1-_)*5,at:y,wall:!0};me(Z-F.speed*y)<3.2&&y<.52&&(p+=se<1.22?11:1.25)}}}return{cost:p,at:1/0}}function mE(t,e,n,i,r){if(t.role!=="evade"&&t.role!=="attack"||!e.district||t.bank||t.deck.axis||t.deck.road||t.air||n.jump||n.brake||me(n.steer)>.6)return n;let s=1/0,a=1/0,o=0,l=!1;for(let x of i){if(x.team===t.team||me(x.y-t.y)>2.8||ea(x.yaw-t.yaw)<.68)continue;let g=ct(t,x),p=ht(t,x);if(g+jt(0,x.speed-t.speed)*.45<-5||g>17||me(p)>11)continue;let v=p+Qs(x.yaw-t.yaw)*x.speed*.32,_=Bn(me(p),me(v))+jt(0,me(g)-7)*.4;p<0?s=Bn(s,_):a=Bn(a,_),_<4.8&&(me(p)-me(v)>.55||me(p)<3.6)&&(l=!0),g>2&&g<15&&_<4.5&&(o=Oi(p))}let c=jt(s,a)<7;if(!c&&!l)return n;let h=[n],f=s>a?-1:1,d={gas:!0,boost:r};h.push({...d,steer:n.steer}),(!c||jt(s,a)>5.5)&&h.push({...d,steer:f*.33}),c&&o&&t.jumpLock<=0&&t.energy>=.32&&lt(t.x,t.z)>45&&h.push({gas:!0,boost:r&&t.energy>.56,steer:o*.72,jump:!0});let u=-1/0,m=n;for(let x of h){let g=[12,16],p=dn(t,e,x,i,g);if(p.at!==1/0)continue;let v=g[0]*.4+g[1]-p.cost*.35-me(x.steer-n.steer)*4+(x.boost?.85:0)-(x.jump?3:0);v>u&&(m=x,u=v)}return m}function gE(t,e){let n=!1,i=!1;for(let r of e.bikes){if(!r.alive||r.team===t.team||me(r.y-t.y)>3||r.f.dot(t.f)<.65||me(ct(t,r))>12)continue;let s=ht(t,r);me(s)>8||(s<0?n=!0:i=!0)}return n&&i}function Xh(t,e){t.role==="attack"&&!(e.time<t.escapeAfter)&&gE(t,e)&&(t.openLaneUntil=e.time+1.35,t.escapeAfter=e.time+4,t.counter=t.slash=t.gambit=t.plan=null);let n=t.role==="attack"&&e.time<t.openLaneUntil;n&&(t.role="evade");let i=vE(t,e);n&&(t.role="attack");let r=i.boost&&!i.brake&&vi(t);return t.boost&&!r&&(t.boostAfter=e.time+(e.time<t.burstUntil?1.2:.6),t.boostRequest=null),!t.boost&&r&&(t.burstUntil=e.time+.3),i.boost&&!r?{...i,boost:!1}:i}var yv=t=>t.district&&t.mode===0&&t.left<=4;function xE(t,e){let n=t.target;return!Si(t)&&t.role!=="hunt"||t.task?.active||t.shortcut||!n?.alive||t.air||n.air||n.bank||t.deck.axis||n.deck.axis||t.deck.road||n.deck.road||me(t.y-n.y)>3||je(t,n)>42?(t.paceRival=null,!1):((t.paceRival!==n.i||e.time-t.paceSeen>.3)&&(t.paceRival=n.i,t.parallelSince=e.time,t.cutUntil=0),t.paceSeen=e.time,e.time<t.cutUntil?!0:(t.f.dot(n.f)<.75&&(t.parallelSince=e.time),e.time-t.parallelSince<(Si(t)?1.35+t.style*.3:3.5+t.style)?!1:(t.cutUntil=e.time+1.4,t.parallelSince=t.cutUntil,!0)))}function vE(t,e){if(t.bank){let m=t.bank,x=t.target,g=(x?.x??0)-t.x,p=(x?.z??0)-t.z,v=g*m.dx+p*m.dz,_=g*m.tx+p*m.tz,y=m.age>1.1&&v>14&&v<114&&_>0&&me(_-v)<39,M=Bt(m.s+m.dir*t.speed*.36),E=Gl(e,t,M.x,M.z,t.y)<1.9;return y||E||m.age>(Si(t)?2.1:5.3)||m.age>1.7&&_<-40&&!m.bend?(t.plan=null,{gas:!0,steer:m.dir,jump:(E||y&&v>34)&&t.jumpLock<=0&&t.energy>=.32}):{gas:!0,steer:0,boost:t.elite&&(t.boost||t.energy>.68)}}if(t.task?.phase!=="insideLine"&&!t.air&&t.district&&t.speed>sp&&t.bankLock<=0&&Math.abs(t.y)<.05){let m=lt(t.x,t.z);if(m<34){let x=Bt(zi(t.x,t.z)),g=-t.f.x*x.dx-t.f.z*x.dz;if(g>.15&&g<.73&&(t.target?.bank||t.role==="evade"||m<23||t.elite)){let p=Oi(t.f.x*x.dz-t.f.z*x.dx),v=te((g-.44)*p*2,-.48,.48);if(Gl(e,t,t.x+t.f.x*9,t.z+t.f.z*9,t.y)>2)return t.plan=null,{gas:!0,steer:v}}}}if(t.plan&&e.time<t.decision)return t.plan;if(!t.squad.commander&&!t.task&&t.elite&&!Si(t)){let m=t.target,x=m?.alive?je(t,m)-10:1/0;for(let g of e.bikes)if(g.alive&&g.team!==t.team){let p=je(t,g)-(g.jumpLock>2?12:0);p<x&&p<49&&(m=g,x=p)}t.target=m}let n=(Si(t)||yv(e))&&xE(t,e);if(t.push=n||t.role==="duel"&&e.time-e.duelSince>(t.elite?3:4)||!!t.elite&&t.role==="hunt",t.counter&&e.time>=t.counter.at&&e.time<t.counter.end&&!t.air){let m={steer:t.counter.steer,brake:e.time<t.counter.at+.13,gas:!0};if(dn(t,e,m,[]).at>.28)return t.decision=e.time+.045,t.plan=m}let i=lE(t,e),r=t.task?.active||i||n?null:Jx(t,e),s=e.bikes.filter(m=>m.alive&&m!==t&&me(m.x-t.x)<72&&me(m.z-t.z)<72),a=vi(t),o=mE(t,e,r||dE(t,e),s,a);t.boost&&e.time<t.burstUntil&&o.gas&&!o.brake&&!o.jump&&!t.task?.active&&me(o.steer)<.6&&(o.boost=!0),(!a||o.brake)&&(o.boost=!1);let l=dn(t,e,o,s),c=o,h=l.cost,f=!t.air&&t.jumpLock<=0&&t.energy>.32;if(l.wall&&l.at>.49&&f&&t.role==="evade"&&(h=0),t.role==="evade"&&l.at===1/0&&h<10&&(h=0),l.wall&&l.at<=.49&&l.at>=(t.elite?.3:.21)&&f){let m={...o,jump:!0,brake:!1};dn(t,e,m,s).at>1.12&&(c=m,h=0)}if(h>4){for(let m of[-1,-.54,0,.54,1])for(let x of[!1,!0]){if(x&&(t.brakeTime>=.19||t.speed<29||e.time<t.releaseUntil&&l.at>.36))continue;let g={steer:m,brake:x,gas:!0},p=dn(t,e,g,s).cost+me(o.steer-m)*3+(x?3:0)+me(t.turn-m)*.75;p<h&&(c=g,h=p)}if(h>18&&f&&t.role!=="evade")for(let m of[o.steer,-1,1]){let x={steer:m,jump:!0,gas:!0},g=dn(t,e,x,s).cost+12+me(o.steer-m)*2;g<h&&(h=g,c=x)}}let d=t.target;if(!r&&(Si(t)||t.elite&&!t.task?.active)&&!t.air&&!d.air&&!t.deck.axis&&!d.deck.axis&&!c.jump&&me(t.y-d.y)<2&&je(t,d)<50&&h<25){let m=mo(d),x=t.apex?s.filter(v=>v!==d&&!v.air&&!v.bank&&me(v.y-t.y)<2&&je(t,v)<25&&ct(v,t)>1).map(v=>({paths:mo(v),weight:v.jumpLock>1?1.45:.9})):null,g=v=>{let _=go(t,v,m);if(x)for(let y of x)_+=y.weight*go(t,v,y.paths);return _*4.6-.42*me(v.steer-t.turn)-.5*me(v.steer-o.steer)},p=jt(.48,g(c));for(let v of t.elite?[-1,-.82,-.62,-.35,0,.35,.62,.82,1]:[-1,-.55,0,.55,1])for(let _=0;_<3;_++){if(_===1&&(!a||t.speed>55)||_===2&&(t.speed<33||t.brakeTime>=.165||e.time<t.releaseUntil))continue;let y={steer:v,gas:!0,boost:_===1,brake:_===2},M=g(y);if(M<=p+.05)continue;let E=dn(t,e,y,s);if(E.at!==1/0||E.cost>9)continue;let A=M-.36*E.cost;A>p+.05&&(c=y,p=A)}}if(!t.elite&&t.push&&!c.jump&&!t.air&&me(t.y-d.y)<3){let m=ct(d,t),x=ht(d,t);if(m>4&&m<32&&me(x)<22&&ea(d.yaw-t.yaw)>.2){let g={steer:-Oi(x||1),gas:!0,brake:t.speed>32&&t.brakeTime<.15,boost:!1};dn(t,e,g,s).at>.75&&(c=g)}}if(!r&&(Si(t)||t.elite&&!t.task?.active)&&!c.jump&&!t.air&&me(t.y-d.y)<2&&!t.deck.axis&&!d.air){let m=ct(d,t),x=ht(d,t);if(m>5&&m<34&&me(x)>2.25&&me(x)<17&&ea(d.yaw-t.yaw)>.86&&!(e.time<t.rearm)){let g=mo(d),p=1.15;for(let v of[.27,.32,.37,.42,.47,.52]){let _={steer:-Oi(x),gas:!0,hook:v},y=go(t,_,g);y>p&&dn(t,e,_,s).at===1/0&&(c=_,p=y)}c.hook&&(t.counter={steer:-c.steer,at:e.time+c.hook,end:e.time+c.hook*2},t.rearm=t.counter.end+.35)}}if(Si(t)&&!c.jump&&!t.air&&me(t.y-d.y)<2&&ea(d.yaw-t.yaw)>.86&&ct(d,t)<8&&ct(d,t)>-38&&me(ht(d,t))<19&&a&&!c.brake&&me(c.steer)<.48){let m={...c,boost:!0,gas:!0};dn(t,e,m,s).at===1/0&&(c=m)}if(!r&&!t.task?.active&&t.elite&&!t.air&&!c.jump&&!c.hook&&!c.brake&&me(o.steer)<.48&&a&&je(t,d)<65){let m={...c,gas:!0,boost:!0};dn(t,e,m,s).at===1/0&&(c=m)}let u=e.mode===1&&t.task?.active;if(t.elite&&!u&&!c.hook&&!t.deck.axis){let m=dn(t,e,c,s);if(m.at<.94||c.jump||m.cost>6||t.air&&t.vy<0){let x=p=>{let v=dn(t,e,p,s),_=me(p.steer-t.turn)*.47+me(p.steer-o.steer)*1.8;return(v.at===1/0?Math.min(v.cost,22):85+145*jt(0,1.42-v.at))+_+(p.jump?8:0)+(p.brake?2:0)},g=x(c);if(g>5)for(let p of[-1,-.82,-.6,-.33,0,.33,.6,.82,1])for(let v=0;v<4;v++){if(v===1&&(t.speed<30||t.brakeTime>.16)||v===2&&!f||v===3&&(t.air||Math.abs(p)<.8))continue;let _={steer:p,gas:!0,brake:v===1,jump:v===2,bend:v===3},y=x(_);y<g&&(g=y,c=_)}}}if(!t.boost&&c.boost&&!c.jump&&t.role!=="evade"){if(t.boostRequest??(t.boostRequest=e.time),e.time-t.boostRequest<.1){let m={...c,boost:!1};dn(t,e,m,s).at===1/0&&(c=m)}}else t.boostRequest=null;if(c=Ix(t,e,c,l,s,dn),t.elite||t.task?.pair){let m=nv(t,e,c,s,dn);m!==c&&(t.mistake=null),c=m}return t.braking&&!c.brake&&(t.releaseUntil=e.time+.39),t.decision=e.time+(l.wall||c.brake||Si(t)?.048:.084)+.009*t.style,t.elite&&(t.decision=e.time+(t.decision-e.time)*.7),t.escapeUntil>e.time&&(t.decision=t.escapeUntil),c.hook&&(t.decision=t.counter.at),t.mistake?.until>e.time&&(t.decision=Bn(t.decision,t.mistake.until)),t.plan=c}var yE={ambush:[S("\u524D\u8DEF\u8BBE\u4F0F","Ambush"),90,24],attack:[S("\u4E3B\u52A8\u622A\u51FB","Intercept"),16,0],duel:[S("\u6B8B\u5C40\u5BF9\u51B3","Duel"),16,0],break:[S("\u62C9\u5F00\u7A81\u56F4","Break free"),38,14],relief:[S("\u63A9\u62A4\u622A\u51FB","Cover"),30,0],press:[S("\u8D34\u8EAB\u538B\u8FEB","Pressure"),10,4],catch:[S("\u843D\u70B9\u622A\u51FB","Intercept"),55,0],seal:[S("\u4FA7\u8DEF\u5C01\u9501","Block side"),26,-6],mark:[S("\u5206\u5934\u76EF\u9632","Mark"),18,5],reserve:[S("\u7EB5\u6DF1\u8865\u9632","Backstop"),66,12],left:[S("\u5DE6\u7FFC\u5305\u5939","Left flank"),26,-13],right:[S("\u53F3\u7FFC\u5305\u5939","Right flank"),26,13],cross:[S("\u524D\u65B9\u6A2A\u5207","Cut across"),46,0],drop:[S("\u9AD8\u5904\u98DE\u964D","Dive"),18,0],runner:[S("\u7ED5\u8DEF\u622A\u51FB","Flank"),70,0],hunt:[S("\u6B63\u9762\u8FFD\u51FB","Pursue"),14,0],evade:[S("\u62C9\u5F00\u8DDD\u79BB","Evade"),-40,0]},pv={post:S("\u62A2\u5360\u4F0F\u51FB\u70B9","Stage ambush"),spring:S("\u6A2A\u5207\u5C01\u8DEF","Spring trap"),merge:S("\u8F6C\u5165\u8DDF\u9632","Shadow"),vault:S("\u8DC3\u5899\u6362\u4FA7","Vault"),peel:S("\u4E24\u7FFC\u8BA9\u7EBF","Peel off"),dropCut:S("\u98DE\u964D\u6A2A\u5207","Dive cut"),rescue:S("\u622A\u51FB\u89E3\u56F4","Rescue"),screen:S("\u4FA7\u7FFC\u63A9\u62A4","Screen"),insideLine:S("\u5185\u7EBF\u63A5\u5E94","Inside line"),leap:S("\u7A7A\u4E2D\u622A\u51FB","Air cut"),landing:S("\u5C01\u5835\u843D\u70B9","Trap landing"),wait:S("\u7B49\u5F85\u63A5\u5E94","Wait"),cover:S("\u9884\u5224\u8DF3\u8DC3","Cover jump"),pincerLeft:S("\u5DE6\u4FA7\u903C\u8FD1","Close left"),pincerRight:S("\u53F3\u4FA7\u903C\u8FD1","Close right"),pairCut:S("\u62A2\u5148\u6A2A\u5207","Cut ahead"),stageLanding:S("\u51C6\u5907\u622A\u843D","Cover drop"),guardJump:S("\u63A5\u5E94\u9632\u8DF3","Guard jump"),guardTurn:S("\u5C01\u5835\u8F6C\u5411","Block turn"),yield:S("\u9519\u5F00\u8BA9\u884C","Yield")};function _v(t,e=t.role){return e===t.role&&t.yieldUntil>t.clock?S("\u9519\u5F00\u8BA9\u884C","Yield"):e===t.role&&t.levelOrder&&!t.task?.active&&t.climb&&t.climb.seen>=t.clock-.12?t.layout?.base<0?S("\u8FD4\u56DE\u5730\u9762","To street"):t.levelOrder===2?S("\u9AD8\u4F4D\u8FC2\u56DE","High route"):S("\u4E2D\u5C42\u8FC2\u56DE","Mid route"):e===t.role&&t.task?.active&&pv[t.task.phase]?pv[t.task.phase]:yE[e]?.[0]}var _E=Math.sin,ME=Math.cos;function SE(t,e){let n=t*xi/6,i={i:t,alive:!0,x:_E(n)*64,z:ME(n)*64,yaw:-n+(t?.69:.06),vx:0,turn:0,lean:0,speed:0,trail:[],cool:0,energy:.72,pulse:0,shield:0,boost:!1,h:0,vh:0,roll:0,impact:0,steer:0,next:0,p:new ie,f:new ie,r:new ie,u:new ie(0,1,0),kills:0};return cx(i,e),i}function ys(t=!0,e=()=>{},n=0,i=0,r=1,s=!1){var f,d;if(!t)throw new RangeError("Racing has been removed");if(![0,1,2].includes(i))throw new RangeError("Unknown survival format");if(r&&!Dn.has(r))throw new RangeError("Unknown arena");let o=(r?Yg(i,n,s):Og(i,n)).map((u,m)=>SE(m,u)),l=o[0],c={bikes:o,me:l,seed:n,mode:i,archived:s,layout:Dn.get(r),mistakes:i!==1,squadMode:i===0?"cover":null,district:r,grid:new Map,stepN:0,left:o.length,squads:[],time:0,arena:t,rank:6,over:!1,crashView:!1};for(let u of o)u.district=r,u.layout=c.layout,r&&(u.deck=Ah(u.x,u.z,u.y+.01,c.layout.depths)),u.style=Math.sin(n*.609+u.i*4.43),u.team=Bg(i,u.i),u.dye=i!==2?Ng[u.team]:Lr[u.i],u.name=Fg[u.i],u.squad=(f=c.squads)[d=u.team]??(f[d]=[]),u.squad.push(u);c.teams=c.squads.length;{let u=Ks(n*136713+17^2781490191),m=g=>{g.elite=!0,g.name="\u2726 "+g.name},x=g=>{let p=g.filter(v=>v.i);p.length&&m(p[Math.floor(u()*p.length)])};if(i===0)for(let g of c.squads)x(g);else i===2?(x(o.slice(1,6)),x(o.slice(6))):s?x(o):c.squads[1].forEach(m);c.elites=o.filter(g=>g.elite)}c.focus=l;function h(u,m,x){u.alive&&(ux(u),u.killer=m?.i??-1,u.cause=x||null,u.deadAt=c.time,u===l&&i===0&&!c.broadcast&&!c.replay&&(!c.autopilot||c.mapPilot)&&(c.crashView=!0),u.impact=1,!u.fall&&!u.strike&&(u.spark=u.p.clone().addScaledVector(u.u,.9)),m&&m.team!==u.team&&(m.kills++,m.i||e(S("\u5C01\u9501\u6210\u529F  +1","Elimination  +1"),"pass")),e(u.fall?u.i?u.name+S("\u3000\u5931\u8861\u6454\u8F66"," crashed"):S("\u91CD\u649E ","Hit ")+m.name+S(" \xB7 \u5931\u8861\u6454\u8F66"," \xB7 Lost balance"):u.i?u.name+S("  \u51FA\u5C40"," is out"):m?m===u?S("\u649E\u4E0A\u81EA\u5DF1\u7684\u5149\u5899","You hit your own wall"):(m.team===u.team?S("\u961F\u53CB ","Teammate "):"")+m.name+S("  \u5C01\u9501\u4E86\u4F60"," blocked you"):x||S("\u649E\u4E0A\u8FB9\u754C","Hit the boundary"),"crash",u))}return c.step=(u,m)=>{if(c.over)return;c.broadcast&&(m=null),c.time+=u;let x=c.autopilot!==(m==null);x&&(l.mistake=null),c.autopilot=m==null,i===1&&!s&&!c.replay&&!c.originalPilot&&x&&(l.apex=l.elite=c.autopilot,l.plan=l.counter=l.slash=l.gambit=null,l.decision=l.lookAgain=l.openLaneUntil=l.escapeUntil=0),c.autopilot&&(c.usedPilot=!0),c.stepN++;for(let p of o)Ih(p,c.time);if(!c.replay&&(c.stepN%12===1||c.plannedCount!==c.left||x&&i===0)&&(Dp(c),c.plannedCount=c.left),c.stepN%120===0)for(let[p,v]of c.grid){let _=0;for(;_<v.length&&v[_].age<c.time-Nn;)_++;_===v.length?c.grid.delete(p):_&&v.splice(0,_)}if(i===0&&r&&!c.replay)for(let p of c.squads)vv(c,p,m);else for(let p of o)p.alive&&(p.clock=c.time,p.intent=c.replay?c.replay(p,c):!p.i&&m!=null?m:Xh(p,c));for(let p of o)p.alive&&(c.archived||(p.wallStart??(p.wallStart=new ie),p.wallStart.copy(p.p).addScaledVector(p.u,.85)),hs(p,u,p.intent,e,h));xx(c,u,e,h),c.left=o.filter(p=>p.alive).length,c.teams=c.squads.filter(p=>p.some(v=>v.alive)).length,c.allies=l.squad.filter(p=>p.alive).length,c.rank=c.allies?1:c.teams+1,(!c.broadcast&&!c.allies||c.teams<=1)&&(c.over=!0),c.crashView&&(c.over||c.time-l.deadAt>=1.2)&&(c.crashView=!1);let g=c.focus===c.watchTarget&&(c.over||c.time-c.focus.deadAt<1.2);!c.focus.alive&&!c.crashView&&!g&&(c.focus=(c.broadcast?c.focus.squad:l.squad).find(p=>p.alive)||c.broadcast&&o.find(p=>p.alive)||c.focus)},c}var{abs:Ze,sin:nr,cos:ia,hypot:Sv,min:ta,max:wi,sign:vo,atan2:wE}=Math;function Mo(t,e){return(e.x-t.x)*nr(t.yaw)-(e.z-t.z)*ia(t.yaw)}function na(t,e){return(e.x-t.x)*ia(t.yaw)+(e.z-t.z)*nr(t.yaw)}function yo(t,e){return Sv(e.x-t.x,e.z-t.z)+Ze(t.y-e.y)*2}var TE=(t,e,n)=>wE((e-t.x)*ia(t.yaw)+(n-t.z)*nr(t.yaw),(e-t.x)*nr(t.yaw)-(n-t.z)*ia(t.yaw));function _o(t,e,n){return[t.x+nr(t.yaw)*e+ia(t.yaw)*n,t.z-ia(t.yaw)*e+nr(t.yaw)*n]}function wv(t){return t.air?!1:t.deck.axis?t.f.y>0:t.y>2?!1:Ze(t.x)>135&&Ze(Ze(t.z)-43)<15&&t.x*t.f.x<-85||Ze(t.z)>138&&Ze(t.x)<18&&t.z*t.f.z<-85}function Tv(t){let e=t.bikes.filter(n=>n.alive);for(let n of t.squads){let o=function(l,c){let h=1/0,f;for(let d of a){let u=c(d)-(d.previous===l?23:0);u<h&&(h=u,f=d)}return f&&(f.role=l,a.splice(a.indexOf(f),1)),f},i=n.filter(l=>l.alive),r=e.filter(l=>l.team!==n[0].team);if(!i.length||!r.length)continue;if(!n.target?.alive||t.time>=n.replan){n.order=0;let l=1/0;for(let c of r){let h=i.map(d=>yo(d,c)).sort((d,u)=>d-u),f=h[0]+(h[1]||0)*.62+r.filter(d=>d!==c&&d.team===c.team&&yo(d,c)<24).length*8;c===n.target&&(f-=22),f<l&&(l=f,n.target=c)}n.replan=t.time+.85}let s=n.target,a=i.slice();for(let l of i)l.target=s,l.previous=l.role,l.role="hunt";if(i.length>1){let l=o("drop",c=>c.y>s.y+6||wv(c)||c.air&&c.takeoff?.dive?yo(c,s)-c.y*4:1/0);if(a.length>=2){let c,h=1/0,f=(d,u)=>Ze(Mo(s,d)-8)*.88+Ze(na(s,d)-u*10)+wi(0,-u*na(s,d))*.85+(d.previous===(u<0?"left":"right")?-24:0);for(let d of a)for(let u of a)if(d!==u){let m=f(d,-1)+f(u,1);m<h&&(h=m,c=[d,u])}c[0].role="left",c[1].role="right",a=a.filter(d=>!c.includes(d))}a.length&&o("cross",c=>Ze(Mo(s,c)-38)+Ze(na(s,c)))}for(let l of i){if(l.role==="hunt"&&i.length===1&&r.length>1){let c=r.reduce((h,f)=>yo(h,l)<yo(f,l)?h:f);r.some(h=>h.team===c.team&&h!==c&&h.alive)&&(l.role="evade"),l.target=c}l.role!==l.previous&&(l.decision=0)}}}function Mv(t,e,n,i,r){let s=t.grid.get(Sp(n,i));if(!s)return 1/0;let a=1/0;for(let o of s){if(t.time-o.age>13||o.rider===e&&e.distance-o.d<4)continue;let l=n-o.x,c=i-o.z,h=Pt((l*o.dx+c*o.dz)*o.inv,0,1),f=r-o.y-(o.to.y-o.y)*h;f>yp||f<-1.84||(a=ta(a,(l-h*o.dx)**2+(c-h*o.dz)**2))}return a}function zp(t,e,n){let i=wi(24,e.speed),r=Mo(e,t),s=na(e,t),a=vo(s)||1,o=Pt((Ze(s)-2)/wi(26,t.speed),.1,3);for(let c=0;c<4;c++){let h=Pt(i*o+n-r,-70,70);o=Pt(Sv(h,s)/wi(29,t.speed),.12,3.8)}let l=i*o+n;return _o(e,l,-a*Pt(10-Ze(s)*.35,0,9))}function EE(t,e){let n=t.target||e.me,i=yo(t,n),r=Mo(n,t),s=na(n,t),a=!1,o=!1,l=!1,c=!1,h;if(t.role==="evade"){let u=1/0,m=1/0,x=1/0;for(let g of e.bikes)if(g.alive&&g.team!==t.team&&Ze(g.y-t.y)<4){let p=Mo(t,g),v=na(t,g);if(p<-12||p>25)continue;v<0?u=ta(u,Ze(v)):m=ta(m,v),p>0&&Ze(v)<4&&(x=ta(x,p))}(u<12&&m<12||ta(u,m)<5.2&&x<21)&&(t.runUntil=e.time+1.25),a=t.runUntil>e.time&&t.energy>.38,l=!a&&ta(u,m)>14&&i>28,h=_o(t,38,0),wi(Ze(h[0]),Ze(h[1]))>146&&(h=[0,0])}else if(t.air&&t.takeoff?.dive&&t.y>1.8){let u=Math.min(t.takeoff.y-2,n.air?Math.max(3.35,n.y):4.15),m=(t.vy+Math.sqrt(Math.max(0,t.vy**2+52*(t.y-u))))/26,x=Ze(s)/Math.max(.055,m),g=Ze(nr(t.yaw-n.yaw)),p=x/wi(.54,g);o=t.speed>p+2.4,l=p<27,a=p>36,h=_o(t,30,0)}else if(!t.air&&t.deck.axis&&t.f.y>0){let u=t.deck;h=u.axis==="x"?[t.f.x>0?u.x1+8:u.x0-8,(u.z0+u.z1)/2]:[(u.x0+u.x1)/2,t.f.z>0?u.z1+8:u.z0-8]}else if(t.role==="drop"&&wv(t))h=Ze(t.x)>135?[vo(t.x)*71,vo(t.z)*43]:[0,vo(t.z)*55];else if(t.role==="drop"&&t.y>n.y+5){let u=(3.4+Math.sqrt(11.559999999999999+52*wi(0,t.y-n.y-4.4)))/26,m=zp(t,n,25+t.style*3),x=Mo(n,t),g=x/wi(23,n.speed),p=nr(t.yaw-n.yaw),v=Ze(p)>.46,_=t.deck;if(!t.air&&g>u+1.48&&!v)h=_o(t,34,0),_.code==="LINK"&&(h[1]=(_.z0+_.z1)/2),_.code==="CROWN"&&(h[0]=0);else{h=m;let y=t.x+t.f.x*4.85,M=t.z+t.f.z*4.85;!t.air&&Ol(y,M,t.y+.1).height(y,M)<t.y-5&&(c=Ze(s)>14&&Ze(s)<64,o=Ze(s)<24,a=Ze(s)>38)}}else if(t.role==="left"||t.role==="right"){let u=t.role==="left"?-1:1,m=Pt(2.35+wi(0,i-6)*.18,2.4,10.5),x=Pt((Ze(s)-m)/30+.32,.28,1.8),g=wi(23,n.speed)*x+5;r>g-2&&Ze(s)>9&&(g=r+wi(3,18-Ze(s)*.3)),h=_o(n,g,m*u),o=r>5&&Ze(s)<13&&n.speed<35,l=r>2&&Ze(s)<14,a=r<-13&&i>23}else t.role==="cross"?(!t.cut||e.time>t.cut.until||t.cut.target!==n?(h=zp(t,n,15+3*t.style),Ze(s)<9&&r>4&&Ze(nr(n.yaw-t.yaw))>.48&&(t.cut={goal:_o(t,33,0),until:e.time+.56,target:n})):h=t.cut.goal,a=Ze(s)>48&&r<35):(h=zp(t,n,5+3*t.style),a=i>44&&r<0);if(!t.air&&!t.deck.axis&&t.y<1&&n.y>9&&i>60&&t.role!=="evade"){let u=vo(t.x)||1,m=vo(t.z)||1;Ze(t.x)>70?h=Ze(t.x)>129&&Ze(Ze(t.z)-43)<16?[u*71,m*43]:[u*146,m*43]:h=Ze(t.z)>129&&Ze(t.x)<18?[0,m*66]:[0,m*146]}let f=TE(t,...h),d=Pt(f*1.94-t.turn*.16,-1,1);return Ze(f)>1.3&&!t.air&&(o=!0),{steer:d,gas:!l,brake:!!o,boost:a&&t.energy>.18&&!o,jump:c}}function qh(t,e,n,i){let r=t.x,s=t.z,a=t.yaw,o=t.speed,l=t.turn,c=t.y,h=n.jump?15.8:t.vy,f=t.air||n.jump,d=.056,u=1/0,m=0;for(let x=1;x<=20;x++){let g=x*d;l+=((x<9?n.steer:0)-l)*.46;let p=n.brake&&x<10;o+=((p?12:n.boost?42:n.gas?33:22)-o)*(p?.28:n.boost?.18:.095),a+=l*(f?.62:p?3.1:n.boost?1.52:2.08)*d;let v=nr(a),_=-ia(a),y=r,M=s,E=c;r+=v*o*d,s+=_*o*d;let A=Ol(r,s,c+(f?.12:1.75)),C=A.height(r,s),T=C>c+.57&&!f&&A.axis&&!A.contains(y,M);f||C<c-1.82?(f=!0,h-=26*d,c+=h*d,h<0&&c<C&&(c=C,f=!1,h=0)):(c=C,h=Pt((c-E)/d,-7,7));let w=xs-wi(Ze(r),Ze(s)),k=ta(Mv(e,t,r+v*1.3,s+_*1.3,c),Mv(e,t,(r+y)*.5+v,(s+M)*.5+_,(c+E)*.5));if(k<.89||w<1.6||T||!f&&Mp(r,s,c))return{cost:m+40+(21-x)*7,at:g,wall:k<.89};(w<5||k<4)&&(m+=.46);for(let U of i){if(Ze(U.y-c)>3.1||t.role==="evade"&&t.f.dot(U.f)>.73&&Ze(na(t,U))>2.05)continue;let N=(r-U.x)*U.f.x+(s-U.z)*U.f.z,V=Ze((r-U.x)*U.f.z-(s-U.z)*U.f.x);if(!(V>3.1||N<-2.7)){if(V<1.04&&N<U.speed*g-1.2&&N>0&&g<.67)return{cost:m+42+(21-x)*5,at:g,wall:!0};Ze(N-U.speed*g)<3.2&&g<.52&&(m+=V<1.22?11:1.25)}}}return{cost:m,at:u}}function Ev(t,e){if(t.plan&&e.time<t.decision)return t.plan;let n=EE(t,e),i=e.bikes.filter(l=>l.alive&&l!==t&&Ze(l.x-t.x)<52&&Ze(l.z-t.z)<52),r=qh(t,e,n,i),s=n,a=r.cost,o=!t.air&&t.jumpLock<=0&&t.energy>.32;if(r.wall&&r.at>.49&&o&&t.role==="evade"&&(a=0),t.role==="evade"&&r.at===1/0&&a<10&&(a=0),r.wall&&r.at<=.49&&r.at>=.23&&o){let l={...n,jump:!0,brake:!1};qh(t,e,l,i).at>.7&&(s=l,a=0)}if(a>4){for(let l of[-1,-.54,0,.54,1])for(let c of[!1,!0]){let h={steer:l,brake:c,gas:!0},f=qh(t,e,h,i).cost+Ze(n.steer-l)*3+(c?3:0)+Ze(t.turn-l)*.75;f<a&&(s=h,a=f)}if(a>18&&o&&t.role!=="evade")for(let l of[n.steer,-1,1]){let c={steer:l,jump:!0,gas:!0},h=qh(t,e,c,i).cost+12;h<a&&(a=h,s=c)}}return t.decision=e.time+(r.wall?.052:.091)+.011*t.style,t.plan=s}function AE(t){let e=t|0;return()=>(e=Math.imul(e,1664525)+1013904223|0,(e>>>0)/4294967296)}var ek=[S("\u8F66\u961F\u6218","Team Battle"),S("\u5355\u8F66\u7A81\u56F4","Breakout"),S("\u81EA\u7531\u751F\u5B58","Free-for-All")],Av=["#ff521e","#19eaff","#f141a9"],Yh=[S("\u4F60","YOU"),"NOVA","KITE","ONYX","FENN","YUKI","RAI","VALE","ARC","LUX","ECHO","LYNX"],Cv=["#ff521e","#29f6ff","#d080ff","#eaff41","#ff428e","#538bff","#ffbf27","#25fd91","#a1b5ff","#ff8080","#4ef2c6","#fe85df"];function bv(t,e){let n=AE(e*43367+45);if(t===1){let i=n()<.5?1:-1,r=(n()<.5?1:-1)*(74+n()*36),s=[[-146*i,r,i*Math.PI/2]],a=[];for(let o of[-145,-95,-48,0,48,95,145])for(let l of[-135,-88,-43,0,43,88,135])Math.abs(o)<20&&Math.abs(l)>122||Math.hypot(o+146*i,l-r)<57||a.push([o,l]);for(;s.length<5;){let o=Math.floor(n()*a.length),[l,c]=a.splice(o,1)[0],h=Math.atan2(-78*i-l,c-r);Math.abs(l)>136&&Math.abs(c)===43&&(h=-Math.sign(l)*Math.PI/2),s.push([l,c,h])}return s}return[[-146,90,1.571],[-146,43,1.571],[-146,2,1.571],[-146,128,1.31],[146,89,-1.571],[146,43,-1.571],[146,4,-1.571],[146,-43,-1.571],[-90,-145,Math.PI],[-44,-145,Math.PI],[0,-149,Math.PI],[68,-145,Math.PI]]}var Rv=(t,e)=>t===1?+(e>0):t===2?e:Math.floor(e/4);var Wl=Math.sin,Iv=Math.cos,ra=Math.abs;function Pv(t,e){{let n=kh(t.s);t.p=Lx(n,t.x,t.h),t.u=n.u;let i=Math.asin(Pt(t.vx/Math.max(1,t.speed),-.45,.45));t.f=n.f.clone().multiplyScalar(Iv(i)).addScaledVector(n.r,Wl(i)),t.r=t.f.clone().cross(n.u).normalize()}}function CE(t,e,n){let i=t*kx/6,r={i:t,alive:!0,s:[0,7,10,16,19,25][t],x:e?Wl(i)*64:[0,6,-6,11,-11,2][t],z:Iv(i)*64,yaw:-i+(e?t?.69:.06:.12),vx:0,turn:0,lean:0,speed:0,trail:[],cool:0,energy:.72,pulse:0,shield:0,boost:!1,h:0,vh:0,roll:0,impact:0,steer:0,next:0,p:new ri,f:new ri,r:new ri,u:new ri(0,1,0),kills:0};return e?zx(r,n):Pv(r,e),r}function Zh(t=!1,e=()=>{},n=0,i=0){var f,d;let s=(t?bv(i,n):Array(6).fill(null)).map((u,m)=>CE(m,t,u)),a=s[0],o={bikes:s,me:a,seed:n,mode:i,grid:new Map,stepN:0,left:s.length,squads:[],time:0,arena:t,rank:6,over:!1,lap:1,splits:[],last:0};for(let u of s)u.style=Math.sin(n*.609+u.i*4.43),u.team=t?Rv(i,u.i):u.i,u.dye=t&&i!==2?Av[u.team]:Cv[u.i],u.name=Yh[u.i],u.squad=(f=o.squads)[d=u.team]??(f[d]=[]),u.squad.push(u);o.teams=o.squads.length,o.focus=a;function l(u,m,x){u.alive&&(Nx(u),u.killer=m?.i??-1,u.deadAt=o.time,m&&m.team!==u.team&&(m.kills++,m.i||e(S("\u5C01\u9501\u6210\u529F  +1","Elimination  +1"),"pass")),e(u.i?Yh[u.i]+S("  \u51FA\u5C40"," is out"):m?m===u?S("\u649E\u4E0A\u81EA\u5DF1\u7684\u5149\u5899","You hit your own wall"):(m.team===u.team?S("\u961F\u53CB ","Teammate "):"")+Yh[m.i]+S("  \u5C01\u9501\u4E86\u4F60"," blocked you"):x||S("\u649E\u4E0A\u8FB9\u754C","Hit the boundary"),"crash",u))}function c(u,m,x){let g=u.i!==0,p=x.steer,v=x.brake,_=x.gas,y=x.boost;if(u.cool=Math.max(0,u.cool-m),u.shield=Math.max(0,u.shield-m),u.pulse=Math.max(0,u.pulse-m),u.impact=Math.max(0,u.impact-2.6*m),g){let C=vp(u.s+48),T=Fr(C.s-u.s+_n/2,_n)-_n/2,w=T<100&&T>0&&(u.i+Math.floor(C.s))%3?C.x:9*Wl(.0067*u.s+u.i*1.36);for(let k of s)k!==u&&k.s>u.s&&k.s-u.s<38&&ra(k.x-u.x)<3.8&&(w=Pt(k.x+(u.x>k.x?5:-5),-12,12));p=Pt((w-u.x)*.175-u.vx*.028+kh(u.s+6).k*15,-1,1),v=!1,_=!0,y=Wl(u.s*.016+u.i*1.9)>.8&&u.energy>.08}u.braking=v,u.boost=!v&&y&&u.energy>(u.boost?0:.14),u.energy=Pt(u.energy+m*(u.boost?-.31:t?.11:.056),0,1),u.turn=Or(u.turn,p,p*u.turn<0?15:10,m);let M=u.boost||u.pulse>0,E=(v?30:g?73.3-u.i*1.5+Pt((a.s-u.s)*.021,-3,3)+Wl(u.s*.015+u.i)*1.6:_?78:60)+(M&&!v?26:0);u.speed=Or(u.speed,E,v?4.6:M?3.5:u.speed<E?1.32:1.75,m),u.roll+=m*u.speed;{let C=kh(u.s),T=-C.k*u.speed*u.speed*.079,w=u.turn*Math.min(u.speed*.42,v?19:22)+T;u.vx=Or(u.vx,w,v?12:u.h>0?3.2:7.7,m),u.x+=u.vx*m,ra(u.x)>fo-.66&&(u.x=Math.sign(u.x)*(fo-.67),u.cool<=0&&(u.speed*=.68,u.cool=.65,u.impact=1,g||e(S("\u64E6\u78B0\u62A4\u680F","Grazed the rail"),"hit",u)),u.vx=-Math.sign(u.x)*7);let k=u.s;u.s+=m*Math.sqrt(Math.max(0,u.speed*u.speed-u.vx*u.vx))/Pt(1-C.k*u.x,.88,1.14),u.lean=Or(u.lean,Pt(u.turn*.51+C.k*u.speed*.38,-.88,.88),9,m),u.vh-=25*m,u.h=Math.max(0,u.h+u.vh*m),u.h||(u.vh<-5&&!g&&e("","land"),u.vh=0);let U=vp(u.s);Fr(k,_n)<U.s&&Fr(u.s,_n)>=U.s&&ra(u.x-U.x)<3.3&&(u.energy=Math.min(1,u.energy+.38),u.pulse=1.36,U.jump&&(u.vh=14),g||e(U.jump?S("\u817E\u8DC3","AIR"):S("\u52A0\u901F\u5E26","RUSH"),"pad")),!u.finish&&u.s>=xp*_n&&(u.finish=o.time)}Pv(u,t);let A=u.trail;if(!A.length||u.p.distanceToSquared(A[A.length-1])>(t?1:1.69)){let C=u.p.clone();C.age=o.time,C.s=u.s,C.xLane=u.x,A.push(C)}for(;A.length&&(o.time-A[0].age>(t?8:1.1)||A.length>355);)A.shift()}function h(u,m){let x=!1;if(!u.h)for(let g of s){if(u===g)continue;let p=Fr(g.s-u.s+_n/2,_n)-_n/2;if(p<0||p>115||g.finish)continue;if(p<3.45&&ra(g.x-u.x)<1.02&&g.h<1.6){let M=u.x>g.x?1:-1;ra(u.x+M*.8)>fo-.7&&(M*=-1),u.vx+=M*m*100,u.x=Pt(u.x+M*m*3,-fo+.67,fo-.67),!u.boost&&!u.pulse&&!u.cool&&(u.speed=Math.min(u.speed,g.speed*.95))}let v=g.trail;if(!v.length||g.s-v[0].s<p)continue;let _=v[v.length-1];for(let M=v.length-1;M>=0&&(_=v[M],!(g.s-_.s>=p));M--);let y=ra(_.xLane-u.x);ra(_.y-u.p.y)>2||(y<(p<3?1.18:.86)&&!u.cool&&!u.boost&&!u.pulse?(u.speed*=.77,u.impact=1,u.cool=.97,u.i||e(S("\u5149\u8F68\u5E72\u6270","Trail interference"),"hit",u)):y>=.9&&y<3.6&&(x=!0))}u.near=x}return o.step=(u,m)=>{if(!o.over){if(o.time+=u,t){if(o.stepN++,o.autopilot=m==null,!o.replay&&o.stepN%12===1&&Tv(o),o.stepN%120===0)for(let[x,g]of o.grid){let p=0;for(;p<g.length&&g[p].age<o.time-13;)p++;p===g.length?o.grid.delete(x):p&&g.splice(0,p)}for(let x of s)x.alive&&(x.clock=o.time,x.intent=o.replay?o.replay(x,o):x.i||m==null?Ev(x,o):m);for(let x of s)x.alive&&Lh(x,u,x.intent,e,l);Fx(o,u,e,l)}else{for(let x of s)x.alive&&c(x,u,m);for(let x of s)x.alive&&h(x,u)}if(t){let x=s.filter(g=>g.alive).length;o.left=x,o.teams=o.squads.filter(g=>g.some(p=>p.alive)).length,o.allies=a.squad.filter(g=>g.alive).length,o.rank=o.allies?1:o.teams+1,o.focus.alive||(o.focus=a.squad.find(g=>g.alive)||o.focus),(!o.allies||o.teams<=1)&&(o.over=!0)}else o.rank=1+s.filter(x=>x.s>a.s).length,a.s>=o.lap*_n&&(o.splits.push(o.time-o.last),o.last=o.time,o.lap===xp?o.over=!0:(o.lap++,e(S("\u6700\u540E\u4E00\u5708","Final lap"),"pass")))}},o}var Kn=120,So={coop:"\u534F\u540C\u4F5C\u6218",pinch:"\u4E24\u7FFC\u5939\u903C",air:"\u7A7A\u4E2D\u62E6\u622A",hit:"\u8FD1\u8DDD\u5C01\u9501",vault:"\u8DC3\u5899\u7A81\u56F4",chain:"\u8FDE\u7EED\u5C01\u9501",counter:"\u7A81\u56F4\u53CD\u51FB",final:"\u51B3\u80DC\u5C01\u9501",crowd:"\u6DF7\u6218\u622A\u51FB"};function kv(t,e,n){let i=t.me;if(n||t.broadcast||i.alive||i.deadAt==null)return e;let r=Math.round(i.deadAt*Kn),s=i.killer>=0&&i.killer!==i.i?[i.killer]:[],a={kind:"exit",at:r,target:i.i,ids:s};return[...e,{personal:!0,title:"\u6211\u7684\u51FA\u5C40",kinds:[a.kind],marks:[a],target:i.i,ids:s,first:r,start:Math.max(0,r-10*Kn),end:r}]}function Lv(t,e){let n=t.bikes.map(()=>[]),i=t.bikes.map(()=>new Uint8Array(Kn)),r=new Map,s=[],a,o;function l(g){if(!e||t.autopilot||t.broadcast||t.replay||!t.me.alive)return;(g.kind==="chain"||g.kind==="vault"?g.target===t.me.i:g.ids.includes(t.me.i))&&(!a||a.score<g.score)&&(a=g)}function c(){let g=a;if(a=null,!!g){if(o){let p=d-o.tick;if(p<Kn&&o.score>=g.score||o.kind===g.kind&&p<2*Kn)return}o={tick:d,kind:g.kind,score:g.score},e(g.kind)}}function h(g){s.push(g),l(g)}let f=vx(t,h),d=0;function u(){if(!(t.stepN<=d)){d=t.stepN;for(let g of t.bikes)i[g.i][d%Kn]=+(g.air&&g.h>.25);for(let g of t.bikes){if(!g.alive&&g.deadAt!==t.time)continue;f.observe(g,d);let p=g.intent;if(p){let v=n[g.i],_=v.at(-1),y=+!!p.gas+2*!!p.brake+4*!!p.boost+8*!!p.jump;(!_||_[1]!==p.steer||_[2]!==y)&&v.push([d,p.steer,y])}if(!g.alive){let v=t.bikes[g.killer];if(!v||v.team===g.team)continue;let _=g.strike,y=_?t.time-_.age:0;if(_?_.owner!==v.i||y<0||y>.85:!g.fall)continue;let M=_?i[v.i][Math.round(_.age*Kn)%Kn]:v.air&&v.h>.5,E=g.air&&g.h>1.25&&M,A=t.mode===2,C=t.mode===1&&v.i===0,T=!t.classic&&t.over&&v.alive;if(!E&&(!v.alive||y>(A||C||T?.8:.5)))continue;let w=A&&t.bikes.some(N=>N.alive&&N!==v&&g.p.distanceToSquared(N.p)<16**2),U={kind:E?"air":C?"counter":T?"final":w?"crowd":"hit",final:T,at:d,target:g.i,team:v.team,ids:[v.i],score:(E?110:C?82:T?67:w?54:14)+Math.round(10*(1-y))+(T?10:0)};h(U),f.finish(v,g,U)}}if(d%12||t.mode===2)return c();for(let g of t.bikes){if(!g.alive)continue;let p=t.bikes.filter(v=>v.alive&&v.team!==g.team&&(v.target===g||!v.i&&t.autopilot===!1)&&Math.abs(v.y-g.y)<=5.5&&v.p.distanceToSquared(g.p)<27**2);for(let v=0;v<p.length;v++)for(let _=v+1;_<p.length;_++){let y=p[v],M=p[_];if(y.team!==M.team||y.target!==g&&M.target!==g)continue;let E=ht(g,y),A=ht(g,M),C=ct(g,y),T=ct(g,M),w=Math.min(y.p.distanceTo(g.p),M.p.distanceTo(g.p));if(w>13)continue;let k=E*A<0&&Math.min(Math.abs(E),Math.abs(A))>1.5&&Math.max(Math.abs(C),Math.abs(T))<18;if(!k&&!(Math.max(C,T)>1&&Math.min(C,T)<0&&Math.abs(C-T)>7||Math.abs(E-A)>6&&y.role!==M.role&&Math.max(C,T)>-3))continue;let U=(g.i*32+y.i)*32+M.i,N=r.get(U);(!N||d-N.last>12)&&(N={start:d,streak:0},r.set(U,N)),N.last=d,N.streak=k?N.streak+1:0;let V=N.streak>=4?"pinch":"coop";if(d-N.start<48&&V==="coop")continue;let O=(V==="pinch"?60:32)+Math.min(14,(d-N.start)/24)+13-w;if((!N.event||d-N.event.at>Kn*10)&&(N.event={target:g.i,team:y.team,ids:[y.i,M.i],score:0},s.push(N.event)),O>N.event.score){let D=N.event.kind!==V;Object.assign(N.event,{kind:V,at:d,score:O}),D&&l(N.event)}}}c()}}function m(){let g=[];for(let v of s.slice().sort((_,y)=>_.at-y.at)){let _=g.findLast(y=>y.target===v.target&&v.kind!=="chain"&&!y.kinds.includes("chain")&&y.team===v.team&&v.at-y.first<=Kn*13&&v.ids.some(M=>y.ids.includes(M)));_||(_={first:v.opening??v.at,target:v.target,team:v.team,ids:[],marks:[]},g.push(_)),_.ids=[...new Set([..._.ids,...v.ids])],_.marks.push(v),_.start=Math.max(0,_.first-4*Kn),_.end=Math.min(d,v.at+(["coop","pinch","vault"].includes(v.kind)?2*Kn:Kn)),_.kinds=[...new Set(_.marks.map(y=>y.kind))],_.score=Math.max(..._.marks.map(y=>y.score))+_.kinds.length*10+(_.kinds.includes("pinch")&&_.kinds.includes("air")?50:0),v.kind==="chain"&&(_.chain=!0),_.title=_.kinds.filter(y=>y!=="coop"||!_.kinds.includes("pinch")).filter(y=>y!=="hit"||_.kinds.length===1).slice(0,3).map(y=>So[y]).join(" \xB7 "),v.kind==="chain"&&(v.doubleAir?_.title="\u7A7A\u4E2D\u53CC\u622A":v.airAt?_.title="\u7A7A\u4E2D\u62E6\u622A \xB7 \u8FDE\u7EED\u5C01\u9501":v.final&&(_.title="\u8FDE\u7EED\u5C01\u9501 \xB7 \u51B3\u80DC"))}let p=[];for(let v of g.sort((_,y)=>y.score-_.score))p.length>=6||p.length>=2&&v.kinds.length===1&&v.kinds[0]==="hit"||p.some(_=>_.chain&&_.ids.includes(v.target)&&v.ids.includes(_.target)&&v.first>=_.first&&v.first<=_.marks.at(-1).at)||p.some(_=>_.target===v.target&&Math.min(_.end,v.end)-Math.max(_.start,v.start)>Kn)||p.push(v);return p}function x(g){let p=(t.classic?Zh:ys)(!0,g,t.seed,t.mode,t.district,t.archived);return p.broadcast=t.broadcast,p.classic=t.classic,p.me.name=t.me.name,p.replay=co({tape:n,tasks:n.map(()=>[])}),p}return{sample:u,clips:m,restore:x,tape:n}}function Dv(t,e){let n=[],i=t.marks.filter(s=>s.kind!=="coop");t.chain&&i.push({at:t.first}),i.length||i.push(t.marks.at(-1));for(let s=t.start;s<t.end;){let a=e&&t.tactical&&i.some(l=>Math.abs(s-l.at)<78),o=e&&(a||i.some(l=>s>=l.at-132&&s<l.at+48));if(a){n.push({tick:s,quarter:a},{tick:s,quarter:a}),s++;continue}n.push({tick:s,half:o}),s+=o?1:2}let r=t.soloWin?100:t.end-t.marks.at(-1).at<48?t.tactical&&e?84:40:1;for(let s=0;s<r;s++)n.push({tick:t.end,half:!1});return n}function Up(t,e,n,i,r,s){let a=t.canvas.width/r,o=t.canvas.height/r,l=new ie,c=[],h=[];t.save(),t.scale(r,r),t.font="bold 13px Menlo, monospace",t.textAlign="center",t.textBaseline="middle",t.lineJoin="round";for(let f of n){let d=f.air&&f.h>.1,u=s?.includes(f.i)?f.name.replace("\u2726 ",""):"";if(!f.alive||!u&&!d||(l.copy(f.p).project(e),Math.max(Math.abs(l.x),Math.abs(l.y),Math.abs(l.z))>1))continue;let m=(1+l.x)*a/2,x=(1-l.y)*o/2,g=f.team?f.dye:i,v=te(1.95*o/(2*e.position.distanceTo(f.p)*Math.tan(e.fov*Math.PI/360)),11,29)+Math.min(7,f.h),_=d?(f.vy>0?"\u2191 ":"\u2193 ")+f.h.toFixed(1)+" m":"",y=s?.[0]===f.i&&x<o*.73;c.push({x:m,y:x,ring:v,color:g,below:y,label:[u,_].filter(Boolean).join(" ")}),d&&(t.beginPath(),t.arc(m,x,v,0,Math.PI*2),t.lineWidth=4,t.strokeStyle="#041322d9",t.stroke(),t.strokeStyle=g,t.lineWidth=2,t.stroke())}for(let{x:f,y:d,ring:u,color:m,below:x,label:g}of c){t.strokeStyle=m;let p=t.measureText(g).width/2+7,v=te(f,p+3,a-p-3),_;for(let y=0;y<8&&(_=te(d+(y%2?1:-1)*(x?-1:1)*(u+18+Math.floor(y/2)*26),14,o-14),!(c.every(M=>Math.abs(M.y-_)>M.ring+12||Math.abs(M.x-v)>p+M.ring+2)&&h.every(M=>Math.abs(M.y-_)>24||Math.abs(M.x-v)>p+M.half+3)));y++);h.push({x:v,y:_,half:p}),t.beginPath(),t.moveTo(f,d+Math.sign(_-d)*u),t.lineTo(v,_),t.lineWidth=1.5,t.stroke(),t.beginPath(),t.roundRect(v-p,_-11,p*2,22,5),t.fillStyle="#031326ed",t.fill(),t.stroke(),t.fillStyle="#fff",t.fillText(g,v,_+.5)}t.restore()}function zv(t){let e=t.getContext("2d");return(n,i,r)=>{if(!(n?.overview&&n.bikes.some(c=>c.alive&&c.air&&c.h>.1))){t.hidden||(t.hidden=!0);return}t.hidden=!1;let a=Math.min(1.5,devicePixelRatio),o=Math.round(innerWidth*a),l=Math.round(innerHeight*a);t.width!==o||t.height!==l?(t.width=o,t.height=l):e.clearRect(0,0,o,l),Up(e,i,n.bikes,r,a)}}function bE(t,e=t.start){return t.chain?t.ids[e>t.first?1:0]:t.target}function RE(t){return t.soloWin||t.personal||t.chain||t.kinds.includes("vault")?t.target:t.marks.findLast(n=>!["pinch","coop"].includes(n.kind))?.ids[0]??t.ids[0]}function Kh(t,e){let n=e.bikes[t.target],i=[...t.ids,...t.extra||[]].map(y=>e.bikes[y]),r=t.marks.find(y=>y.kind==="air")?.at??t.marks[0].airAt,s=e.bikes[RE(t)],a=new ie,o=new ie,l=0,c=new ie,h=t.chain||t.kinds.includes("counter"),f=h?48:30,d=new ie,u=new ie,m=new ie,x=0;function g(y){return te((f+20-y.p.distanceTo(n.p))/20,0,1)*te(1-(e.time-(y.deadAt??e.time))*2,0,1)}function p(y=!0){y&&(e.focus=n);let M=s.x,E=s.x,A=s.z,C=s.z;for(let O of[n,...i]){let D=(t.tactical&&!t.soloWin?1:te((95-O.p.distanceTo(s.p))/28,0,1))*te(1-(e.time-(O.deadAt??e.time))*1.6,0,1),I=s.x+(O.x-s.x)*D,F=s.z+(O.z-s.z)*D;M=Math.min(M,I),E=Math.max(E,I),A=Math.min(A,F),C=Math.max(C,F)}o.set((M+E)/2,s.y,(A+C)/2),a.lerp(o,l?.13:1);let T=Math.max(42,(E-M+24)*9/16,C-A+30)*(t.tactical?1.12:1);l+=(T-l)*(l?.09:1),m.copy(n.p);let w=1;for(let O of i){let D=g(O);m.addScaledVector(O.p,D),w+=D}m.divideScalar(w),m.y+=1.2,d.lerp(m,x?.17:1);let k=0;for(let O of[n,...i]){let D=O===n?1:g(O);k=Math.max(k,O.p.distanceTo(d)*D)}let U=r?te((e.stepN-r+260)/160,0,1):0,N=U*U*(3-2*U);if(u.set(-10-9*N,23-11*N,16-21*N).normalize(),e.district){c.set(-Math.sign(d.x)*Math.max(0,Math.abs(d.x)-372),0,-Math.sign(d.z)*Math.max(0,Math.abs(d.z)-372));let O=te(c.length()/65,0,1);c.normalize(),c.y=.82,u.lerp(c.normalize(),O*O*(3-2*O)).normalize()}let V=Math.max(26-6*N,Math.min(h?67:49,(k+3)*2.35));x+=(V-x)*(x?.08:1)}function v(y){y.up.set(0,1,0),y.position.copy(d).addScaledVector(u,x*Math.max(1,1/y.aspect)),y.lookAt(d),y.fov=60}function _(y){y.up.set(0,0,-1),y.position.copy(a),y.position.y+=l*1.32,y.lookAt(a),y.fov=54}return{update:p,direct:v,overhead:_,anchor:s,get hero(){return e.bikes[bE(t,e.stepN)]}}}function Uv(t,e){let n=r=>e.bikes[r].name,i=t.ids.map(n).join(" + ");if(t.personal){let r=(t.end-t.start)/120;return S("\u51FA\u5C40\u524D ","Last ")+(r===10?"10":r.toFixed(2))+S(" \u79D2"," s")+(i?S("  \xB7  \u5C01\u9501\u8005 ","  \xB7  Blocked by ")+i:"")}return t.chain?n(t.target)+" \u2192 "+i:t.kinds[0]==="vault"?n(t.target)+S(" \u8D8A\u8FC7 "," clears ")+n(t.marks[0].ids[0])+S(" \u7684\u5149\u5899","\u2019s wall"):i+" \u2192 "+n(t.target)}function Np(t,e){if(t.tactical)return t.cues.findLast(([r])=>e>=r)[1];if(t.personal)return e===t.end?S("\u51FA\u5C40","Eliminated"):S("\u8DDD\u51FA\u5C40 ","Elimination in ")+((t.end-e)/120).toFixed(1)+S(" \u79D2"," s");let n=t.marks.at(-1);if(t.chain)return e<t.first-130?S("\u8FFD\u9010","Chase"):e<t.first?n.airAt===t.first?S("\u7A7A\u4E2D\u62E6\u622A","Air intercept"):S("\u62A2\u5360\u524D\u8DEF","Taking the lead"):e<n.at?n.doubleAir?S("\u7A7A\u4E2D\u62E6\u622A \xB7 \u9996\u6B21\u547D\u4E2D","Air intercept \xB7 First hit"):S("\u9996\u6B21\u5C01\u9501 \xB7 \u518D\u6B21\u51FA\u51FB","First hit \xB7 Back in pursuit"):n.doubleAir?S("\u7A7A\u4E2D\u53CC\u622A","Double air intercept"):n.final?S("\u8FDE\u7EED\u5C01\u9501 \xB7 \u51B3\u80DC","Streak \xB7 Match point"):S("\u8FDE\u7EED\u5C01\u9501","Streak");let i=t.marks.find(r=>r.kind!=="coop"&&r.at>=e-36)??n;return e>=n.at&&["hit","air","counter","final","crowd"].includes(n.kind)?mr(So[n.kind])+S("\u6210\u529F"," \xB7 Success"):e>=i.at-155&&e<=i.at+72?mr(So[i.kind]):t.ids.length>1&&IE(t)?S("\u534F\u540C\u8FFD\u51FB","Team pursuit"):S("\u8FFD\u9010","Chase")}function IE(t){return t.kinds.some(e=>e==="pinch"||e==="coop")}function Nv(t,e,n,i,r,s,a,o,l){let c=l==="chase"||l==="helmet"?i.focus:null,h=r.tick,f=n.marks.find(A=>A.at>=h-36&&A.kind!=="coop")??n.marks.at(-1),d=h>=f.at-155?f.ids:n.ids,u=A=>A.team?A.dye:a,m='Arial,"PingFang SC","Microsoft YaHei",sans-serif',x=(A,C,T,w,k,U="left",N=m)=>(t.font="bold "+w+"px "+N,t.fillStyle=k,t.textAlign=U,t.fillText(A,C,T),t.measureText(A).width);t.drawImage(e,0,0,1920,1080),l==="top"&&Up(t,o,i.bikes,a,2,n.tactical?[n.target,...n.ids,...n.extra||[]]:null);let g=t.createLinearGradient(0,0,0,1080);if(g.addColorStop(0,"#020a18db"),g.addColorStop(.17,"#020a1800"),g.addColorStop(.73,"#020a1800"),g.addColorStop(1,"#020a18ef"),t.fillStyle=g,t.fillRect(0,0,1920,1080),x("RIFT",62,82,48,"#ff6638","left","Arial Black,Arial"),x(n.tactical?n.title+"   /   "+n.source:(i.classic?S("\u7ECF\u5178\u56DE\u653E","Classic replay"):Ui[i.mode])+"   /   #"+i.seed,218,79,28,"#edf5ff"),x(s(h/120),1858,82,38,"#fff","right","Menlo,monospace"),c){let A=n.tactical&&!n.soloWin?S("\u88AB\u5C01\u9501\u8005","Target"):S("\u4E3B\u89D2\u89C6\u89D2","Rider");if(x(A+"  /  "+c.name,1858,130,28,u(c),"right"),l==="chase"&&n.tactical){let C=c.p.clone().project(o),T=(1+C.x)*960,w=(1-C.y)*540,k=c.alive?c.name:c.name+S(" \xB7 \u51FA\u5C40"," \xB7 OUT");t.save(),t.font="bold 25px Arial,sans-serif";let U=t.measureText(k).width+30;t.strokeStyle=u(c),t.lineWidth=3,t.beginPath(),t.moveTo(T+36,w),t.lineTo(T+70,w-25),t.lineTo(T+92,w-25),t.stroke(),t.fillStyle="#041322df",t.beginPath(),t.roundRect(T+92,w-48,U,46,8),t.fill(),t.stroke(),t.textBaseline="middle",x(k,T+107,w-24,25,"#fff"),t.restore()}}let p=f.kind==="vault",v=n.personal||n.chain||n.soloWin||p?[n.target]:d,_=n.personal||n.soloWin?[]:n.chain?d:p?[f.ids[0]]:[n.target],y=u(i.bikes[v[0]]),M=v.map(A=>i.bikes[A].name).join("  +  "),E=92+x(M,92,938,30,y);n.soloWin?x(S("   /   \u5269\u4F59\u5BF9\u624B ","   /   Rivals left ")+(i.left-1)+S("   \xB7   \u5C01\u9501 ","   \xB7   KOs ")+i.bikes[n.target].kills,E,938,30,"#fff"):n.personal&&d.length?x(S("   /   \u5C01\u9501\u8005 ","   /   Blocked by ")+i.bikes[d[0]].name,E,938,30,u(i.bikes[d[0]])):n.personal||(E+=x(p?"   \u2191   ":"   \u2192   ",E,938,30,"#fff"));for(let[A,C]of _.entries())A&&(E+=x("   +   ",E,938,30,"#fff")),E+=x(i.bikes[C].name,E,938,30,u(i.bikes[C]));t.fillStyle=y,t.fillRect(63,912,7,100),x(Np(n,h),92,1009,n.tactical?45:53,"#fff"),r.quarter?x(S("0.25\xD7   \u6162\u52A8\u4F5C","0.25\xD7   Slow motion"),1858,1005,32,"#83fff2","right"):r.half&&x(S("0.5\xD7   \u6162\u52A8\u4F5C","0.5\xD7   Slow motion"),1858,1005,32,"#83fff2","right"),t.fillStyle="#73f7e3",t.fillRect(0,1075,1920*(h-n.start)/(n.end-n.start),5)}var Zp=(t,e,n)=>{if(!e.has(t))throw TypeError("Cannot "+n)},H=(t,e,n)=>(Zp(t,e,"read from private field"),n?n.call(t):e.get(t)),dt=(t,e,n)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,n)},mn=(t,e,n,i)=>(Zp(t,e,"write to private field"),i?i.call(t,n):e.set(t,n),n),PE=(t,e,n,i)=>({set _(r){mn(t,e,r,n)},get _(){return H(t,e,i)}}),xt=(t,e,n)=>(Zp(t,e,"access private method"),n),yt=new Uint8Array(8),ar=new DataView(yt.buffer),an=t=>[(t%256+256)%256],Et=t=>(ar.setUint16(0,t,!1),[yt[0],yt[1]]),kE=t=>(ar.setInt16(0,t,!1),[yt[0],yt[1]]),Ov=t=>(ar.setUint32(0,t,!1),[yt[1],yt[2],yt[3]]),Pe=t=>(ar.setUint32(0,t,!1),[yt[0],yt[1],yt[2],yt[3]]),LE=t=>(ar.setInt32(0,t,!1),[yt[0],yt[1],yt[2],yt[3]]),ua=t=>(ar.setUint32(0,Math.floor(t/2**32),!1),ar.setUint32(4,t,!1),[yt[0],yt[1],yt[2],yt[3],yt[4],yt[5],yt[6],yt[7]]),Kp=t=>(ar.setInt16(0,2**8*t,!1),[yt[0],yt[1]]),rr=t=>(ar.setInt32(0,2**16*t,!1),[yt[0],yt[1],yt[2],yt[3]]),Fp=t=>(ar.setInt32(0,2**30*t,!1),[yt[0],yt[1],yt[2],yt[3]]),Ti=(t,e=!1)=>{let n=Array(t.length).fill(null).map((i,r)=>t.charCodeAt(r));return e&&n.push(0),n},tf=t=>t&&t[t.length-1],$p=t=>{let e;for(let n of t)(!e||n.presentationTimestamp>e.presentationTimestamp)&&(e=n);return e},sr=(t,e,n=!0)=>{let i=t*e;return n?Math.round(i):i},Bv=t=>{let e=t*(Math.PI/180),n=Math.cos(e),i=Math.sin(e);return[n,i,0,-i,n,0,0,0,1]},Vv=Bv(0),Hv=t=>[rr(t[0]),rr(t[1]),Fp(t[2]),rr(t[3]),rr(t[4]),Fp(t[5]),rr(t[6]),rr(t[7]),Fp(t[8])],Yl=t=>!t||typeof t!="object"?t:Array.isArray(t)?t.map(Yl):Object.fromEntries(Object.entries(t).map(([e,n])=>[e,Yl(n)])),Ao=t=>t>=0&&t<2**32,tn=(t,e,n)=>({type:t,contents:e&&new Uint8Array(e.flat(10)),children:n}),Vt=(t,e,n,i,r)=>tn(t,[an(e),Ov(n),i??[]],r),DE=t=>{let e=512;return t.fragmented?tn("ftyp",[Ti("iso5"),Pe(e),Ti("iso5"),Ti("iso6"),Ti("mp41")]):tn("ftyp",[Ti("isom"),Pe(e),Ti("isom"),t.holdsAvc?Ti("avc1"):[],Ti("mp41")])},Op=t=>({type:"mdat",largeSize:t}),zE=t=>({type:"free",size:t}),$h=(t,e,n=!1)=>tn("moov",null,[UE(e,t),...t.map(i=>NE(i,e)),n?pA(t):null]),UE=(t,e)=>{let n=sr(Math.max(0,...e.filter(a=>a.samples.length>0).map(a=>{let o=$p(a.samples);return o.presentationTimestamp+o.duration})),Hp),i=Math.max(...e.map(a=>a.id))+1,r=!Ao(t)||!Ao(n),s=r?ua:Pe;return Vt("mvhd",+r,0,[s(t),s(t),Pe(Hp),s(n),rr(1),Kp(1),Array(10).fill(0),Hv(Vv),Array(24).fill(0),Pe(i)])},NE=(t,e)=>tn("trak",null,[FE(t,e),OE(t,e)]),FE=(t,e)=>{let n=$p(t.samples),i=sr(n?n.presentationTimestamp+n.duration:0,Hp),r=!Ao(e)||!Ao(i),s=r?ua:Pe,a;return t.info.type==="video"?a=typeof t.info.rotation=="number"?Bv(t.info.rotation):t.info.rotation:a=Vv,Vt("tkhd",+r,3,[s(e),s(e),Pe(t.id),Pe(0),s(i),Array(8).fill(0),Et(0),Et(0),Kp(t.info.type==="audio"?1:0),Et(0),Hv(a),rr(t.info.type==="video"?t.info.width:0),rr(t.info.type==="video"?t.info.height:0)])},OE=(t,e)=>tn("mdia",null,[BE(t,e),VE(t.info.type==="video"?"vide":"soun"),HE(t)]),BE=(t,e)=>{let n=$p(t.samples),i=sr(n?n.presentationTimestamp+n.duration:0,t.timescale),r=!Ao(e)||!Ao(i),s=r?ua:Pe;return Vt("mdhd",+r,0,[s(e),s(e),Pe(t.timescale),s(i),Et(21956),Et(0)])},VE=t=>Vt("hdlr",0,0,[Ti("mhlr"),Ti(t),Pe(0),Pe(0),Pe(0),Ti("mp4-muxer-hdlr",!0)]),HE=t=>tn("minf",null,[t.info.type==="video"?GE():WE(),XE(),ZE(t)]),GE=()=>Vt("vmhd",0,1,[Et(0),Et(0),Et(0),Et(0)]),WE=()=>Vt("smhd",0,0,[Et(0),Et(0)]),XE=()=>tn("dinf",null,[qE()]),qE=()=>Vt("dref",0,0,[Pe(1)],[YE()]),YE=()=>Vt("url ",0,1),ZE=t=>{let e=t.compositionTimeOffsetTable.length>1||t.compositionTimeOffsetTable.some(n=>n.sampleCompositionTimeOffset!==0);return tn("stbl",null,[KE(t),lA(t),cA(t),uA(t),hA(t),fA(t),e?dA(t):null])},KE=t=>Vt("stsd",0,0,[Pe(1)],[t.info.type==="video"?$E(TA[t.info.codec],t):sA(AA[t.info.codec],t)]),$E=(t,e)=>tn(t,[Array(6).fill(0),Et(1),Et(0),Et(0),Array(12).fill(0),Et(e.info.width),Et(e.info.height),Pe(4718592),Pe(4718592),Pe(0),Et(1),Array(32).fill(0),Et(24),kE(65535)],[EA[e.info.codec](e),e.info.decoderConfig.colorSpace?eA(e):null]),jE={bt709:1,bt470bg:5,smpte170m:6},JE={bt709:1,smpte170m:6,"iec61966-2-1":13},QE={rgb:0,bt709:1,bt470bg:5,smpte170m:6},eA=t=>tn("colr",[Ti("nclx"),Et(jE[t.info.decoderConfig.colorSpace.primaries]),Et(JE[t.info.decoderConfig.colorSpace.transfer]),Et(QE[t.info.decoderConfig.colorSpace.matrix]),an((t.info.decoderConfig.colorSpace.fullRange?1:0)<<7)]),tA=t=>t.info.decoderConfig&&tn("avcC",[...new Uint8Array(t.info.decoderConfig.description)]),nA=t=>t.info.decoderConfig&&tn("hvcC",[...new Uint8Array(t.info.decoderConfig.description)]),iA=t=>{if(!t.info.decoderConfig)return null;let e=t.info.decoderConfig;if(!e.colorSpace)throw new Error("'colorSpace' is required in the decoder config for VP9.");let n=e.codec.split("."),i=Number(n[1]),r=Number(n[2]),o=(Number(n[3])<<4)+(0<<1)+Number(e.colorSpace.fullRange);return Vt("vpcC",1,0,[an(i),an(r),an(o),an(2),an(2),an(2),Et(0)])},rA=()=>{let n=(1<<7)+1;return tn("av1C",[n,0,0,0])},sA=(t,e)=>tn(t,[Array(6).fill(0),Et(1),Et(0),Et(0),Pe(0),Et(e.info.numberOfChannels),Et(16),Et(0),Et(0),rr(e.info.sampleRate)],[CA[e.info.codec](e)]),aA=t=>{let e=new Uint8Array(t.info.decoderConfig.description);return Vt("esds",0,0,[Pe(58753152),an(32+e.byteLength),Et(1),an(0),Pe(75530368),an(18+e.byteLength),an(64),an(21),Ov(0),Pe(130071),Pe(130071),Pe(92307584),an(e.byteLength),...e,Pe(109084800),an(1),an(2)])},oA=t=>{let e=3840,n=0,i=t.info.decoderConfig?.description;if(i){if(i.byteLength<18)throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");let r=ArrayBuffer.isView(i)?new DataView(i.buffer,i.byteOffset,i.byteLength):new DataView(i);e=r.getUint16(10,!0),n=r.getInt16(14,!0)}return tn("dOps",[an(0),an(t.info.numberOfChannels),Et(e),Pe(t.info.sampleRate),Kp(n),an(0)])},lA=t=>Vt("stts",0,0,[Pe(t.timeToSampleTable.length),t.timeToSampleTable.map(e=>[Pe(e.sampleCount),Pe(e.sampleDelta)])]),cA=t=>{if(t.samples.every(n=>n.type==="key"))return null;let e=[...t.samples.entries()].filter(([,n])=>n.type==="key");return Vt("stss",0,0,[Pe(e.length),e.map(([n])=>Pe(n+1))])},uA=t=>Vt("stsc",0,0,[Pe(t.compactlyCodedChunkTable.length),t.compactlyCodedChunkTable.map(e=>[Pe(e.firstChunk),Pe(e.samplesPerChunk),Pe(1)])]),hA=t=>Vt("stsz",0,0,[Pe(0),Pe(t.samples.length),t.samples.map(e=>Pe(e.size))]),fA=t=>t.finalizedChunks.length>0&&tf(t.finalizedChunks).offset>=2**32?Vt("co64",0,0,[Pe(t.finalizedChunks.length),t.finalizedChunks.map(e=>ua(e.offset))]):Vt("stco",0,0,[Pe(t.finalizedChunks.length),t.finalizedChunks.map(e=>Pe(e.offset))]),dA=t=>Vt("ctts",0,0,[Pe(t.compositionTimeOffsetTable.length),t.compositionTimeOffsetTable.map(e=>[Pe(e.sampleCount),Pe(e.sampleCompositionTimeOffset)])]),pA=t=>tn("mvex",null,t.map(mA)),mA=t=>Vt("trex",0,0,[Pe(t.id),Pe(1),Pe(0),Pe(0),Pe(0)]),Fv=(t,e)=>tn("moof",null,[gA(t),...e.map(xA)]),gA=t=>Vt("mfhd",0,0,[Pe(t)]),Gv=t=>{let e=0,n=0,i=0,r=0,s=t.type==="delta";return n|=+s,s?e|=1:e|=2,e<<24|n<<16|i<<8|r},xA=t=>tn("traf",null,[vA(t),yA(t),_A(t)]),vA=t=>{let e=0;e|=8,e|=16,e|=32,e|=131072;let n=t.currentChunk.samples[1]??t.currentChunk.samples[0],i={duration:n.timescaleUnitsToNextSample,size:n.size,flags:Gv(n)};return Vt("tfhd",0,e,[Pe(t.id),Pe(i.duration),Pe(i.size),Pe(i.flags)])},yA=t=>Vt("tfdt",1,0,[ua(sr(t.currentChunk.startTimestamp,t.timescale))]),_A=t=>{let e=t.currentChunk.samples.map(x=>x.timescaleUnitsToNextSample),n=t.currentChunk.samples.map(x=>x.size),i=t.currentChunk.samples.map(Gv),r=t.currentChunk.samples.map(x=>sr(x.presentationTimestamp-x.decodeTimestamp,t.timescale)),s=new Set(e),a=new Set(n),o=new Set(i),l=new Set(r),c=o.size===2&&i[0]!==i[1],h=s.size>1,f=a.size>1,d=!c&&o.size>1,u=l.size>1||[...l].some(x=>x!==0),m=0;return m|=1,m|=4*+c,m|=256*+h,m|=512*+f,m|=1024*+d,m|=2048*+u,Vt("trun",1,m,[Pe(t.currentChunk.samples.length),Pe(t.currentChunk.offset-t.currentChunk.moofOffset||0),c?Pe(i[0]):[],t.currentChunk.samples.map((x,g)=>[h?Pe(e[g]):[],f?Pe(n[g]):[],d?Pe(i[g]):[],u?LE(r[g]):[]])])},MA=t=>tn("mfra",null,[...t.map(SA),wA()]),SA=(t,e)=>Vt("tfra",1,0,[Pe(t.id),Pe(63),Pe(t.finalizedChunks.length),t.finalizedChunks.map(i=>[ua(sr(i.startTimestamp,t.timescale)),ua(i.moofOffset),Pe(e+1),Pe(1),Pe(1)])]),wA=()=>Vt("mfro",0,0,[Pe(0)]),TA={avc:"avc1",hevc:"hvc1",vp9:"vp09",av1:"av01"},EA={avc:tA,hevc:nA,vp9:iA,av1:rA},AA={aac:"mp4a",opus:"Opus"},CA={aac:aA,opus:oA},Tk=Symbol("isTarget"),lf=class{},jp=class extends lf{constructor(){super(...arguments),this.buffer=null}},Wv=class extends lf{constructor(t){if(super(),this.options=t,typeof t!="object")throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");if(t.onData){if(typeof t.onData!="function")throw new TypeError("options.onData, when provided, must be a function.");if(t.onData.length<2)throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.")}if(t.chunked!==void 0&&typeof t.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(t.chunkSize!==void 0&&(!Number.isInteger(t.chunkSize)||t.chunkSize<1024))throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.")}},bA=class extends lf{constructor(t,e){if(super(),this.stream=t,this.options=e,!(t instanceof FileSystemWritableFileStream))throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");if(e!==void 0&&typeof e!="object")throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");if(e&&e.chunkSize!==void 0&&(!Number.isInteger(e.chunkSize)||e.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer")}},sa,wo,Xv=class{constructor(){this.pos=0,dt(this,sa,new Uint8Array(8)),dt(this,wo,new DataView(H(this,sa).buffer)),this.offsets=new WeakMap}seek(t){this.pos=t}writeU32(t){H(this,wo).setUint32(0,t,!1),this.write(H(this,sa).subarray(0,4))}writeU64(t){H(this,wo).setUint32(0,Math.floor(t/2**32),!1),H(this,wo).setUint32(4,t,!1),this.write(H(this,sa).subarray(0,8))}writeAscii(t){for(let e=0;e<t.length;e++)H(this,wo).setUint8(e%8,t.charCodeAt(e)),e%8===7&&this.write(H(this,sa));t.length%8!==0&&this.write(H(this,sa).subarray(0,t.length%8))}writeBox(t){if(this.offsets.set(t,this.pos),t.contents&&!t.children)this.writeBoxHeader(t,t.size??t.contents.byteLength+8),this.write(t.contents);else{let e=this.pos;if(this.writeBoxHeader(t,0),t.contents&&this.write(t.contents),t.children)for(let r of t.children)r&&this.writeBox(r);let n=this.pos,i=t.size??n-e;this.seek(e),this.writeBoxHeader(t,i),this.seek(n)}}writeBoxHeader(t,e){this.writeU32(t.largeSize?1:e),this.writeAscii(t.type),t.largeSize&&this.writeU64(e)}measureBoxHeader(t){return 8+(t.largeSize?8:0)}patchBox(t){let e=this.pos;this.seek(this.offsets.get(t)),this.writeBox(t),this.seek(e)}measureBox(t){if(t.contents&&!t.children)return this.measureBoxHeader(t)+t.contents.byteLength;{let e=this.measureBoxHeader(t);if(t.contents&&(e+=t.contents.byteLength),t.children)for(let n of t.children)n&&(e+=this.measureBox(n));return e}}};sa=new WeakMap;wo=new WeakMap;var jh,ca,Jl,Xl,Jh,Bp,RA=class extends Xv{constructor(t){super(),dt(this,Jh),dt(this,jh,void 0),dt(this,ca,new ArrayBuffer(2**16)),dt(this,Jl,new Uint8Array(H(this,ca))),dt(this,Xl,0),mn(this,jh,t)}write(t){xt(this,Jh,Bp).call(this,this.pos+t.byteLength),H(this,Jl).set(t,this.pos),this.pos+=t.byteLength,mn(this,Xl,Math.max(H(this,Xl),this.pos))}finalize(){xt(this,Jh,Bp).call(this,this.pos),H(this,jh).buffer=H(this,ca).slice(0,Math.max(H(this,Xl),this.pos))}};jh=new WeakMap;ca=new WeakMap;Jl=new WeakMap;Xl=new WeakMap;Jh=new WeakSet;Bp=function(t){let e=H(this,ca).byteLength;for(;e<t;)e*=2;if(e===H(this,ca).byteLength)return;let n=new ArrayBuffer(e),i=new Uint8Array(n);i.set(H(this,Jl),0),mn(this,ca,n),mn(this,Jl,i)};var IA=2**24,PA=2,Zl,aa,ql,Gr,ai,nf,Vp,Jp,qv,Qp,Yv,Kl,rf,em=class extends Xv{constructor(t){super(),dt(this,nf),dt(this,Jp),dt(this,Qp),dt(this,Kl),dt(this,Zl,void 0),dt(this,aa,[]),dt(this,ql,void 0),dt(this,Gr,void 0),dt(this,ai,[]),mn(this,Zl,t),mn(this,ql,t.options?.chunked??!1),mn(this,Gr,t.options?.chunkSize??IA)}write(t){H(this,aa).push({data:t.slice(),start:this.pos}),this.pos+=t.byteLength}flush(){if(H(this,aa).length===0)return;let t=[],e=[...H(this,aa)].sort((n,i)=>n.start-i.start);t.push({start:e[0].start,size:e[0].data.byteLength});for(let n=1;n<e.length;n++){let i=t[t.length-1],r=e[n];r.start<=i.start+i.size?i.size=Math.max(i.size,r.start+r.data.byteLength-i.start):t.push({start:r.start,size:r.data.byteLength})}for(let n of t){n.data=new Uint8Array(n.size);for(let i of H(this,aa))n.start<=i.start&&i.start<n.start+n.size&&n.data.set(i.data,i.start-n.start);H(this,ql)?(xt(this,nf,Vp).call(this,n.data,n.start),xt(this,Kl,rf).call(this)):H(this,Zl).options.onData?.(n.data,n.start)}H(this,aa).length=0}finalize(){H(this,ql)&&xt(this,Kl,rf).call(this,!0)}};Zl=new WeakMap;aa=new WeakMap;ql=new WeakMap;Gr=new WeakMap;ai=new WeakMap;nf=new WeakSet;Vp=function(t,e){let n=H(this,ai).findIndex(o=>o.start<=e&&e<o.start+H(this,Gr));n===-1&&(n=xt(this,Qp,Yv).call(this,e));let i=H(this,ai)[n],r=e-i.start,s=t.subarray(0,Math.min(H(this,Gr)-r,t.byteLength));i.data.set(s,r);let a={start:r,end:r+s.byteLength};if(xt(this,Jp,qv).call(this,i,a),i.written[0].start===0&&i.written[0].end===H(this,Gr)&&(i.shouldFlush=!0),H(this,ai).length>PA){for(let o=0;o<H(this,ai).length-1;o++)H(this,ai)[o].shouldFlush=!0;xt(this,Kl,rf).call(this)}s.byteLength<t.byteLength&&xt(this,nf,Vp).call(this,t.subarray(s.byteLength),e+s.byteLength)};Jp=new WeakSet;qv=function(t,e){let n=0,i=t.written.length-1,r=-1;for(;n<=i;){let s=Math.floor(n+(i-n+1)/2);t.written[s].start<=e.start?(n=s+1,r=s):i=s-1}for(t.written.splice(r+1,0,e),(r===-1||t.written[r].end<e.start)&&r++;r<t.written.length-1&&t.written[r].end>=t.written[r+1].start;)t.written[r].end=Math.max(t.written[r].end,t.written[r+1].end),t.written.splice(r+1,1)};Qp=new WeakSet;Yv=function(t){let n={start:Math.floor(t/H(this,Gr))*H(this,Gr),data:new Uint8Array(H(this,Gr)),written:[],shouldFlush:!1};return H(this,ai).push(n),H(this,ai).sort((i,r)=>i.start-r.start),H(this,ai).indexOf(n)};Kl=new WeakSet;rf=function(t=!1){for(let e=0;e<H(this,ai).length;e++){let n=H(this,ai)[e];if(!(!n.shouldFlush&&!t)){for(let i of n.written)H(this,Zl).options.onData?.(n.data.subarray(i.start,i.end),n.start+i.start);H(this,ai).splice(e--,1)}}};var kA=class extends em{constructor(t){super(new Wv({onData:(e,n)=>t.stream.write({type:"write",data:e,position:n}),chunked:!0,chunkSize:t.options?.chunkSize}))}},Hp=1e3,LA=["avc","hevc","vp9","av1"],DA=["aac","opus"],zA=2082844800,UA=["strict","offset","cross-track-offset"],He,Je,sf,si,Mn,pn,To,Eo,tm,oa,la,$l,Gp,Zv,Wp,Kv,nm,$v,Xp,jv,im,Jv,Qh,qp,ir,Hr,rm,Qv,jl,af,of,sm,Co,Ql,ef,Yp,ey=class{constructor(t){if(dt(this,Gp),dt(this,Wp),dt(this,nm),dt(this,Xp),dt(this,im),dt(this,Qh),dt(this,ir),dt(this,rm),dt(this,jl),dt(this,of),dt(this,Co),dt(this,ef),dt(this,He,void 0),dt(this,Je,void 0),dt(this,sf,void 0),dt(this,si,void 0),dt(this,Mn,null),dt(this,pn,null),dt(this,To,Math.floor(Date.now()/1e3)+zA),dt(this,Eo,[]),dt(this,tm,1),dt(this,oa,[]),dt(this,la,[]),dt(this,$l,!1),xt(this,Gp,Zv).call(this,t),t.video=Yl(t.video),t.audio=Yl(t.audio),t.fastStart=Yl(t.fastStart),this.target=t.target,mn(this,He,{firstTimestampBehavior:"strict",...t}),t.target instanceof jp)mn(this,Je,new RA(t.target));else if(t.target instanceof Wv)mn(this,Je,new em(t.target));else if(t.target instanceof bA)mn(this,Je,new kA(t.target));else throw new Error(`Invalid target: ${t.target}`);xt(this,Xp,jv).call(this),xt(this,Wp,Kv).call(this)}addVideoChunk(t,e,n,i){if(!(t instanceof EncodedVideoChunk))throw new TypeError("addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.");if(e&&typeof e!="object")throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");if(n!==void 0&&(!Number.isFinite(n)||n<0))throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");if(i!==void 0&&!Number.isFinite(i))throw new TypeError("addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number.");let r=new Uint8Array(t.byteLength);t.copyTo(r),this.addVideoChunkRaw(r,t.type,n??t.timestamp,t.duration,e,i)}addVideoChunkRaw(t,e,n,i,r,s){if(!(t instanceof Uint8Array))throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(n)||n<0)throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.");if(r&&typeof r!="object")throw new TypeError("addVideoChunkRaw's fifth argument (meta), when provided, must be an object.");if(s!==void 0&&!Number.isFinite(s))throw new TypeError("addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number.");if(xt(this,ef,Yp).call(this),!H(this,He).video)throw new Error("No video track declared.");if(typeof H(this,He).fastStart=="object"&&H(this,Mn).samples.length===H(this,He).fastStart.expectedVideoChunks)throw new Error(`Cannot add more video chunks than specified in 'fastStart' (${H(this,He).fastStart.expectedVideoChunks}).`);let a=xt(this,Qh,qp).call(this,H(this,Mn),t,e,n,i,r,s);if(H(this,He).fastStart==="fragmented"&&H(this,pn)){for(;H(this,la).length>0&&H(this,la)[0].decodeTimestamp<=a.decodeTimestamp;){let o=H(this,la).shift();xt(this,ir,Hr).call(this,H(this,pn),o)}a.decodeTimestamp<=H(this,pn).lastDecodeTimestamp?xt(this,ir,Hr).call(this,H(this,Mn),a):H(this,oa).push(a)}else xt(this,ir,Hr).call(this,H(this,Mn),a)}addAudioChunk(t,e,n){if(!(t instanceof EncodedAudioChunk))throw new TypeError("addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.");if(e&&typeof e!="object")throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");if(n!==void 0&&(!Number.isFinite(n)||n<0))throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");let i=new Uint8Array(t.byteLength);t.copyTo(i),this.addAudioChunkRaw(i,t.type,n??t.timestamp,t.duration,e)}addAudioChunkRaw(t,e,n,i,r){if(!(t instanceof Uint8Array))throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(n)||n<0)throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.");if(r&&typeof r!="object")throw new TypeError("addAudioChunkRaw's fifth argument (meta), when provided, must be an object.");if(xt(this,ef,Yp).call(this),!H(this,He).audio)throw new Error("No audio track declared.");if(typeof H(this,He).fastStart=="object"&&H(this,pn).samples.length===H(this,He).fastStart.expectedAudioChunks)throw new Error(`Cannot add more audio chunks than specified in 'fastStart' (${H(this,He).fastStart.expectedAudioChunks}).`);let s=xt(this,Qh,qp).call(this,H(this,pn),t,e,n,i,r);if(H(this,He).fastStart==="fragmented"&&H(this,Mn)){for(;H(this,oa).length>0&&H(this,oa)[0].decodeTimestamp<=s.decodeTimestamp;){let a=H(this,oa).shift();xt(this,ir,Hr).call(this,H(this,Mn),a)}s.decodeTimestamp<=H(this,Mn).lastDecodeTimestamp?xt(this,ir,Hr).call(this,H(this,pn),s):H(this,la).push(s)}else xt(this,ir,Hr).call(this,H(this,pn),s)}finalize(){if(H(this,$l))throw new Error("Cannot finalize a muxer more than once.");if(H(this,He).fastStart==="fragmented"){for(let e of H(this,oa))xt(this,ir,Hr).call(this,H(this,Mn),e);for(let e of H(this,la))xt(this,ir,Hr).call(this,H(this,pn),e);xt(this,of,sm).call(this,!1)}else H(this,Mn)&&xt(this,jl,af).call(this,H(this,Mn)),H(this,pn)&&xt(this,jl,af).call(this,H(this,pn));let t=[H(this,Mn),H(this,pn)].filter(Boolean);if(H(this,He).fastStart==="in-memory"){let e;for(let i=0;i<2;i++){let r=$h(t,H(this,To)),s=H(this,Je).measureBox(r);e=H(this,Je).measureBox(H(this,si));let a=H(this,Je).pos+s+e;for(let o of H(this,Eo)){o.offset=a;for(let{data:l}of o.samples)a+=l.byteLength,e+=l.byteLength}if(a<2**32)break;e>=2**32&&(H(this,si).largeSize=!0)}let n=$h(t,H(this,To));H(this,Je).writeBox(n),H(this,si).size=e,H(this,Je).writeBox(H(this,si));for(let i of H(this,Eo))for(let r of i.samples)H(this,Je).write(r.data),r.data=null}else if(H(this,He).fastStart==="fragmented"){let e=H(this,Je).pos,n=MA(t);H(this,Je).writeBox(n);let i=H(this,Je).pos-e;H(this,Je).seek(H(this,Je).pos-4),H(this,Je).writeU32(i)}else{let e=H(this,Je).offsets.get(H(this,si)),n=H(this,Je).pos-e;H(this,si).size=n,H(this,si).largeSize=n>=2**32,H(this,Je).patchBox(H(this,si));let i=$h(t,H(this,To));if(typeof H(this,He).fastStart=="object"){H(this,Je).seek(H(this,sf)),H(this,Je).writeBox(i);let r=e-H(this,Je).pos;H(this,Je).writeBox(zE(r))}else H(this,Je).writeBox(i)}xt(this,Co,Ql).call(this),H(this,Je).finalize(),mn(this,$l,!0)}};He=new WeakMap;Je=new WeakMap;sf=new WeakMap;si=new WeakMap;Mn=new WeakMap;pn=new WeakMap;To=new WeakMap;Eo=new WeakMap;tm=new WeakMap;oa=new WeakMap;la=new WeakMap;$l=new WeakMap;Gp=new WeakSet;Zv=function(t){if(typeof t!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(t.target instanceof lf))throw new TypeError("The target must be provided and an instance of Target.");if(t.video){if(!LA.includes(t.video.codec))throw new TypeError(`Unsupported video codec: ${t.video.codec}`);if(!Number.isInteger(t.video.width)||t.video.width<=0)throw new TypeError(`Invalid video width: ${t.video.width}. Must be a positive integer.`);if(!Number.isInteger(t.video.height)||t.video.height<=0)throw new TypeError(`Invalid video height: ${t.video.height}. Must be a positive integer.`);let e=t.video.rotation;if(typeof e=="number"&&![0,90,180,270].includes(e))throw new TypeError(`Invalid video rotation: ${e}. Has to be 0, 90, 180 or 270.`);if(Array.isArray(e)&&(e.length!==9||e.some(n=>typeof n!="number")))throw new TypeError(`Invalid video transformation matrix: ${e.join()}`);if(t.video.frameRate!==void 0&&(!Number.isInteger(t.video.frameRate)||t.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${t.video.frameRate}. Must be a positive integer.`)}if(t.audio){if(!DA.includes(t.audio.codec))throw new TypeError(`Unsupported audio codec: ${t.audio.codec}`);if(!Number.isInteger(t.audio.numberOfChannels)||t.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${t.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(t.audio.sampleRate)||t.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${t.audio.sampleRate}. Must be a positive integer.`)}if(t.firstTimestampBehavior&&!UA.includes(t.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${t.firstTimestampBehavior}`);if(typeof t.fastStart=="object"){if(t.video){if(t.fastStart.expectedVideoChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedVideoChunks'.");if(!Number.isInteger(t.fastStart.expectedVideoChunks)||t.fastStart.expectedVideoChunks<0)throw new TypeError("'expectedVideoChunks' must be a non-negative integer.")}if(t.audio){if(t.fastStart.expectedAudioChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedAudioChunks'.");if(!Number.isInteger(t.fastStart.expectedAudioChunks)||t.fastStart.expectedAudioChunks<0)throw new TypeError("'expectedAudioChunks' must be a non-negative integer.")}}else if(![!1,"in-memory","fragmented"].includes(t.fastStart))throw new TypeError("'fastStart' option must be false, 'in-memory', 'fragmented' or an object.");if(t.minFragmentDuration!==void 0&&(!Number.isFinite(t.minFragmentDuration)||t.minFragmentDuration<0))throw new TypeError("'minFragmentDuration' must be a non-negative number.")};Wp=new WeakSet;Kv=function(){if(H(this,Je).writeBox(DE({holdsAvc:H(this,He).video?.codec==="avc",fragmented:H(this,He).fastStart==="fragmented"})),mn(this,sf,H(this,Je).pos),H(this,He).fastStart==="in-memory")mn(this,si,Op(!1));else if(H(this,He).fastStart!=="fragmented"){if(typeof H(this,He).fastStart=="object"){let t=xt(this,nm,$v).call(this);H(this,Je).seek(H(this,Je).pos+t)}mn(this,si,Op(!0)),H(this,Je).writeBox(H(this,si))}xt(this,Co,Ql).call(this)};nm=new WeakSet;$v=function(){if(typeof H(this,He).fastStart!="object")return;let t=0,e=[H(this,He).fastStart.expectedVideoChunks,H(this,He).fastStart.expectedAudioChunks];for(let n of e)n&&(t+=8*Math.ceil(2/3*n),t+=4*n,t+=12*Math.ceil(2/3*n),t+=4*n,t+=8*n);return t+=4096,t};Xp=new WeakSet;jv=function(){if(H(this,He).video&&mn(this,Mn,{id:1,info:{type:"video",codec:H(this,He).video.codec,width:H(this,He).video.width,height:H(this,He).video.height,rotation:H(this,He).video.rotation??0,decoderConfig:null},timescale:H(this,He).video.frameRate??57600,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),H(this,He).audio&&(mn(this,pn,{id:H(this,He).video?2:1,info:{type:"audio",codec:H(this,He).audio.codec,numberOfChannels:H(this,He).audio.numberOfChannels,sampleRate:H(this,He).audio.sampleRate,decoderConfig:null},timescale:H(this,He).audio.sampleRate,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),H(this,He).audio.codec==="aac")){let t=xt(this,im,Jv).call(this,2,H(this,He).audio.sampleRate,H(this,He).audio.numberOfChannels);H(this,pn).info.decoderConfig={codec:H(this,He).audio.codec,description:t,numberOfChannels:H(this,He).audio.numberOfChannels,sampleRate:H(this,He).audio.sampleRate}}};im=new WeakSet;Jv=function(t,e,n){let r=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350].indexOf(e),s=n,a="";a+=t.toString(2).padStart(5,"0"),a+=r.toString(2).padStart(4,"0"),r===15&&(a+=e.toString(2).padStart(24,"0")),a+=s.toString(2).padStart(4,"0");let o=Math.ceil(a.length/8)*8;a=a.padEnd(o,"0");let l=new Uint8Array(a.length/8);for(let c=0;c<a.length;c+=8)l[c/8]=parseInt(a.slice(c,c+8),2);return l};Qh=new WeakSet;qp=function(t,e,n,i,r,s,a){let o=i/1e6,l=(i-(a??0))/1e6,c=r/1e6,h=xt(this,rm,Qv).call(this,o,l,t);return o=h.presentationTimestamp,l=h.decodeTimestamp,s?.decoderConfig&&(t.info.decoderConfig===null?t.info.decoderConfig=s.decoderConfig:Object.assign(t.info.decoderConfig,s.decoderConfig)),{presentationTimestamp:o,decodeTimestamp:l,duration:c,data:e,size:e.byteLength,type:n,timescaleUnitsToNextSample:sr(c,t.timescale)}};ir=new WeakSet;Hr=function(t,e){H(this,He).fastStart!=="fragmented"&&t.samples.push(e);let n=sr(e.presentationTimestamp-e.decodeTimestamp,t.timescale);if(t.lastTimescaleUnits!==null){let r=sr(e.decodeTimestamp,t.timescale,!1),s=Math.round(r-t.lastTimescaleUnits);if(t.lastTimescaleUnits+=s,t.lastSample.timescaleUnitsToNextSample=s,H(this,He).fastStart!=="fragmented"){let a=tf(t.timeToSampleTable);a.sampleCount===1?(a.sampleDelta=s,a.sampleCount++):a.sampleDelta===s?a.sampleCount++:(a.sampleCount--,t.timeToSampleTable.push({sampleCount:2,sampleDelta:s}));let o=tf(t.compositionTimeOffsetTable);o.sampleCompositionTimeOffset===n?o.sampleCount++:t.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:n})}}else t.lastTimescaleUnits=0,H(this,He).fastStart!=="fragmented"&&(t.timeToSampleTable.push({sampleCount:1,sampleDelta:sr(e.duration,t.timescale)}),t.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:n}));t.lastSample=e;let i=!1;if(!t.currentChunk)i=!0;else{let r=e.presentationTimestamp-t.currentChunk.startTimestamp;if(H(this,He).fastStart==="fragmented"){let s=H(this,Mn)??H(this,pn),a=H(this,He).minFragmentDuration??1;t===s&&e.type==="key"&&r>=a&&(i=!0,xt(this,of,sm).call(this))}else i=r>=.5}i&&(t.currentChunk&&xt(this,jl,af).call(this,t),t.currentChunk={startTimestamp:e.presentationTimestamp,samples:[]}),t.currentChunk.samples.push(e)};rm=new WeakSet;Qv=function(t,e,n){let i=H(this,He).firstTimestampBehavior==="strict",r=n.lastDecodeTimestamp===-1;if(i&&r&&e!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received DTS=${e}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`);if(H(this,He).firstTimestampBehavior==="offset"||H(this,He).firstTimestampBehavior==="cross-track-offset"){n.firstDecodeTimestamp===void 0&&(n.firstDecodeTimestamp=e);let a;H(this,He).firstTimestampBehavior==="offset"?a=n.firstDecodeTimestamp:a=Math.min(H(this,Mn)?.firstDecodeTimestamp??1/0,H(this,pn)?.firstDecodeTimestamp??1/0),e-=a,t-=a}if(e<n.lastDecodeTimestamp)throw new Error(`Timestamps must be monotonically increasing (DTS went from ${n.lastDecodeTimestamp*1e6} to ${e*1e6}).`);return n.lastDecodeTimestamp=e,{presentationTimestamp:t,decodeTimestamp:e}};jl=new WeakSet;af=function(t){if(H(this,He).fastStart==="fragmented")throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");if(t.currentChunk){if(t.finalizedChunks.push(t.currentChunk),H(this,Eo).push(t.currentChunk),(t.compactlyCodedChunkTable.length===0||tf(t.compactlyCodedChunkTable).samplesPerChunk!==t.currentChunk.samples.length)&&t.compactlyCodedChunkTable.push({firstChunk:t.finalizedChunks.length,samplesPerChunk:t.currentChunk.samples.length}),H(this,He).fastStart==="in-memory"){t.currentChunk.offset=0;return}t.currentChunk.offset=H(this,Je).pos;for(let e of t.currentChunk.samples)H(this,Je).write(e.data),e.data=null;xt(this,Co,Ql).call(this)}};of=new WeakSet;sm=function(t=!0){if(H(this,He).fastStart!=="fragmented")throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");let e=[H(this,Mn),H(this,pn)].filter(o=>o&&o.currentChunk);if(e.length===0)return;let n=PE(this,tm)._++;if(n===1){let o=$h(e,H(this,To),!0);H(this,Je).writeBox(o)}let i=H(this,Je).pos,r=Fv(n,e);H(this,Je).writeBox(r);{let o=Op(!1),l=0;for(let h of e)for(let f of h.currentChunk.samples)l+=f.size;let c=H(this,Je).measureBox(o)+l;c>=2**32&&(o.largeSize=!0,c=H(this,Je).measureBox(o)+l),o.size=c,H(this,Je).writeBox(o)}for(let o of e){o.currentChunk.offset=H(this,Je).pos,o.currentChunk.moofOffset=i;for(let l of o.currentChunk.samples)H(this,Je).write(l.data),l.data=null}let s=H(this,Je).pos;H(this,Je).seek(H(this,Je).offsets.get(r));let a=Fv(n,e);H(this,Je).writeBox(a),H(this,Je).seek(s);for(let o of e)o.finalizedChunks.push(o.currentChunk),H(this,Eo).push(o.currentChunk),o.currentChunk=null;t&&xt(this,Co,Ql).call(this)};Co=new WeakSet;Ql=function(){H(this,Je)instanceof em&&H(this,Je).flush()};ef=new WeakSet;Yp=function(){if(H(this,$l))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")};var ec={};I1(ec,{createMixer:()=>cf,init:()=>am,mix:()=>Wr,mute:()=>uf,sound:()=>or});function cf(t){let e=0,n=()=>t?e:i.currentTime,i,r,s,a,o,l,c,h=0,f=0,d=!1;function u(){if(i){i.resume();return}try{i=t||new AudioContext,r=i.createGain();let v=i.createDynamicsCompressor();r.connect(v),v.connect(i.destination),r.gain.value=.52,s=i.createGain(),s.gain.value=0,s.connect(r),a=[1,1.008,2.01,3.98].map((M,E)=>{let A=i.createOscillator(),C=i.createGain();return C.gain.value=[.21,.1,.047,.02][E],A.type=E?"sine":"triangle",A.connect(C),C.connect(s),A.start(),A});let _=i.createBuffer(1,i.sampleRate*2,i.sampleRate),y=_.getChannelData(0);for(let M=0;M<y.length;M++)y[M]=Math.random()*2-1;l=i.createBufferSource(),l.buffer=_,l.loop=!0,c=i.createBiquadFilter(),o=i.createGain(),l.connect(c),c.connect(o),o.connect(r),o.gain.value=0,l.start()}catch{i=null}}function m(v,_,y,M,E="sine",A=n()){let C=E==="noise"?i.createBufferSource():i.createOscillator(),T=i.createGain();E==="noise"?C.buffer=l.buffer:(C.type=E,C.frequency.setValueAtTime(v,A),C.frequency.exponentialRampToValueAtTime(_,A+y)),T.gain.setValueAtTime(1e-4,A),T.gain.exponentialRampToValueAtTime(M,A+.009),T.gain.exponentialRampToValueAtTime(1e-4,A+y),C.connect(T),T.connect(r),C.start(A),C.stop(A+y+.01)}function x(v){if(i){if(v==="bump"||v==="ceiling"){m(196,37,.28,.46,"triangle"),m(0,0,.19,.28,"noise"),m(690,91,.125,.11,"sawtooth");return}if(v==="graze"){m(0,0,.17,.12,"noise"),m(1020,174,.22,.076,"triangle");return}if(v==="hit"||v==="crash"||v==="land")m(124,29,.46,.39,"triangle"),m(0,0,v==="crash"?.73:.24,.23,"noise");else if(v==="moment")m(660,740,.11,.095,"triangle"),m(988,1175,.22,.11,"sine",n()+.075);else if(v==="pad"||v==="pass")m(330,1320,.39,.17),m(660,1980,.52,.064);else if(v==="go"||v==="win")for(let _=0;_<3;_++)m([440,660,880][_],880,.52,.2,"sine",n()+.072*_);else m(v==="tick"?440:770,v==="tick"?440:500,.19,.16)}}function g(v){i&&r.gain.setTargetAtTime(v?0:.52,n(),.025)}function p(v,_=!1){if(!i)return;let y=n(),M=v?.focus||v?.me,E=M?M.speed/(v.arena?v.classic?42:57:100):0,A=M?.alive&&!_&&!v.broadcast;if(s.gain.setTargetAtTime(A?.29+.52*E:0,y,.07),o.gain.setTargetAtTime(A?.24*E*E:0,y,.09),c.frequency.setTargetAtTime(420+E*1260,y,.11),a.forEach((C,T)=>C.frequency.setTargetAtTime((57+E*147+(M?.boost?28:0)+Math.sin(y*6)*1.34)*[1,1.008,2.01,3.98][T],y,.04)),!M){d=!1;return}for(d||(h=0,f=y,d=!0),f<y&&(f=y);f<y+.12;){let C=h%16,T=[55,55,43.654,48.999][(h>>4)%4];if(C%4===0&&m(133,34,.34,.47,"sine",f),C%8===4&&m(0,0,.2,.11,"noise",f),C%2===0&&m(0,0,.052,.045,"noise",f),(C%4===2||C===7||C===13)&&m(T,T,.31,.29,"triangle",f),h>=32&&C%2===1){let w=T*[4,6,8,12,8,6,8,6][C>>1];m(w,w,.33,.045,"triangle",f)}f+=60/132/4,h++}}return{init:u,sound:x,mix:p,mute:g,at(v){e=v}}}var{init:am,sound:or,mix:Wr,mute:uf}=cf();var ty=()=>new Promise(t=>setTimeout(t,0)),tc=48e3,om=1;async function NA(){if(!(!globalThis.AudioEncoder||!globalThis.OfflineAudioContext))for(let t of["mp4a.40.2","opus"]){let e={codec:t,sampleRate:tc,numberOfChannels:om,bitrate:128e3};if((await AudioEncoder.isConfigSupported(e).catch(()=>null))?.supported)return e}}async function FA(t,e,n,i){let r=(await t.startRendering()).getChannelData(0),s=e.codec==="opus"?960:1024,a,o=new AudioEncoder({output:(l,c)=>{try{n.addAudioChunk(l,c)}catch(h){a=h}},error:l=>a=l});try{o.configure(e);for(let l=0;l<r.length;l+=s){i.throwIfAborted();let c=r.subarray(l,l+s),h=new AudioData({format:"f32",numberOfFrames:c.length,numberOfChannels:om,sampleRate:tc,data:c,timestamp:Math.round(l*1e6/tc)});try{o.encode(h)}finally{h.close()}for(;o.encodeQueueSize>=48;)await ty(),i.throwIfAborted();if(a)throw a}if(await o.flush(),a)throw a}finally{o.state!=="closed"&&o.close()}}async function ny(t,e,n,i,r,s){let a=t.width,o=t.height,l={codec:"avc1.64002a",width:a,height:o,bitrate:22e6,framerate:60,latencyMode:"realtime",avc:{format:"avc"}};if(!globalThis.VideoEncoder||!(await VideoEncoder.isConfigSupported(l)).supported)throw new Error(S("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u7F16\u7801 H.264\uFF0C\u8BF7\u7528\u652F\u6301\u786C\u4EF6\u52A0\u901F\u7684 Edge \u6216 Chrome \u6253\u5F00\u6E38\u620F\u3002","H.264 encoding unavailable. Try Edge or Chrome with hardware acceleration."));let c=s?null:await NA(),h=c&&new OfflineAudioContext(1,e*800,tc),f=h&&cf(h);f?.init();let d=new jp,u=new ey({target:d,video:{codec:"avc",width:a,height:o,frameRate:60},audio:c?{codec:c.codec==="opus"?"opus":"aac",sampleRate:tc,numberOfChannels:om}:void 0,fastStart:"in-memory",firstTimestampBehavior:"offset"}),m,x=0,g=new VideoEncoder({output:(p,v)=>{try{u.addVideoChunk(p,v),x++}catch(_){m=_}},error:p=>m=p});try{g.configure(l);for(let p=0;p<e;p++){r.throwIfAborted(),f?.at(p/60),n(p,f);let v=new VideoFrame(t,{timestamp:Math.round(p*1e6/60),duration:Math.round(1e6/60)});try{g.encode(v,{keyFrame:p%60===0})}finally{v.close()}if((g.encodeQueueSize>=6||p%60===59)&&await g.flush(),p%8===0&&(i(Math.floor(p*98/e)),await ty()),m)throw m}if(await g.flush(),m)throw m;if(x!==e)throw new Error(S("\u89C6\u9891\u7F16\u7801\u65F6\u4E22\u5E27\uFF0C\u8BF7\u5173\u95ED\u5176\u4ED6\u89C6\u9891\u5E94\u7528\u540E\u91CD\u8BD5\u3002","Dropped video frames. Close other video apps and retry."))}finally{g.state!=="closed"&&g.close()}return i(99),c&&await FA(h,c,u,r),r.throwIfAborted(),u.finalize(),{blob:new Blob([d.buffer],{type:"video/mp4"}),sound:!!c}}var $t=t=>document.getElementById(t),OA=()=>new Promise(t=>setTimeout(t,0));function iy(t,e,n){let i=$t("cinema"),r=$t("footage"),s=$t("moments"),a=$t("saveMovie"),o=$t("playClip"),l=$t("clipSpeed"),c=$t("exportClip"),h=$t("clipInfo"),f=r.getContext("2d",{alpha:!1}),d=[...$t("clipViews").children],u="director",m;function x(D){if(!M&&D.dataset.view!==u){u=D.dataset.view;for(let I of d)I.setAttribute("aria-pressed",String(I===D));if(T(),g&&A)return N();m?.()}}for(let D of d)D.onclick=()=>x(D);i.addEventListener("keydown",D=>{D.code!=="KeyC"||D.repeat||D.ctrlKey||D.metaKey||D.altKey||(D.preventDefault(),x(d[(d.findIndex(I=>I.dataset.view===u)+1)%d.length]))});let g,p,v,_,y=!0,M=!1,E=!1,A=!1,C=0;function T(){_&&URL.revokeObjectURL(_),_=null,a.hidden=!0,a.removeAttribute("href")}function w(){m=null,M=!1,v?.abort(),cancelAnimationFrame(C),Wr(null),T()}function k(){if(A)return N();E=!E,o.textContent=E?S("\u7EE7\u7EED","Resume"):S("\u6682\u505C","Pause"),E&&Wr(null)}function U(D){$t("watchFull").disabled=M,o.disabled=D||M,l.disabled=$t("restartClip").disabled=M,c.textContent=M?S("\u53D6\u6D88\u5BFC\u51FA","Cancel export"):S("\u5BFC\u51FA MP4","Export MP4");for(let I of s.children)I.disabled=M;for(let I of d)I.disabled=M}async function N(D=!1){w(),v=new AbortController;let{signal:I}=v,{reel:F,dye:Z}=g;E=A=!1,M=D,U(!0),o.textContent=S("\u6682\u505C","Pause"),l.textContent=y?S("\u91CD\u70B9\u6162\u653E","Slow highlights"):S("\u5168\u7A0B\u539F\u901F","Real time"),h.textContent=S("\u6B63\u5728\u5B9A\u4F4D\u7247\u6BB5\u2026","Seeking\u2026");let se=p,ae=Dv(se,y),ge=[...se.ids,se.target],Ue=null,_e=(ue,Ae,We)=>{j.stepN<se.start||!We||(["crash","bump","graze","hit","ceiling"].includes(Ae)&&t.explode(We,Ae==="crash"?140:Ae==="graze"?21:43),ge.includes(We.i)&&Ue?.sound(Ae))},j=F.restore(_e,se),$=Kh(se,j),B="1080p  /  60 FPS\u3000\xB7\u3000"+(ae.length/60).toFixed(1)+S(" \u79D2"," s"),re=ue=>{I.aborted||(Wr(null),M=!1,A=!0,o.textContent=S("\u91CD\u64AD","Replay"),h.textContent=ue,U(!1))},he=ue=>re(S("\u672A\u5B8C\u6210\u3000","Failed \xB7 ")+ue.message);try{let ue=function(){se.tactical||u==="chase"||u==="helmet"?j.focus=$.hero:j.focus=u==="top"?$.anchor:j.bikes[se.target]},We=function(ye,Re){ue();let rt=u==="director"?$.direct:u==="top"?$.overhead:null,Ie=t.render(j,Re,u==="helmet"?3:2,j.time,rt);Nv(f,$t("world"),se,j,ye,e,Z,Ie,u)},Ve=function(ye,Re){let rt=ae[ye];for(Ue=Re;j.stepN<rt.tick;){if(j.over)throw new Error(S("\u56DE\u653E\u4E0E\u539F\u5C40\u4E0D\u4E00\u81F4","Replay mismatch"));j.step(1/120,null),$.update(!1),ue(),t.track(j)}Re?.mix(j,!0),We(rt,Math.max(1,j.stepN-Ae)/120),Ae=j.stepN,L=rt},ut=function(ye){if(!I.aborted){if(!E&&!document.hidden){Oe+=Me===null?0:Math.min(100,ye-Me);let Re=Math.min(ae.length-1,Math.floor(Oe*.06));if(Re!==Q){try{Ve(Re,ec)}catch(rt){he(rt);return}Q=Re}if(Re===ae.length-1){re(B);return}}Me=ye,C=requestAnimationFrame(ut)}};for(t.film(!0,D),t.reset(),f.fillStyle="#06101b",f.fillRect(0,0,r.width,r.height);j.stepN<se.start;){let ye=performance.now()+15;for(;j.stepN<se.start&&performance.now()<ye;){if(j.over)throw new Error(S("\u56DE\u653E\u63D0\u524D\u7ED3\u675F","Replay ended early"));j.step(1/120,null)}h.textContent=S("\u6B63\u5728\u5B9A\u4F4D\u7247\u6BB5\u3000","Seeking ")+Math.round(100*j.stepN/se.start)+"%",await OA(),I.throwIfAborted()}$.update(!1),ue();let Ae=j.stepN,L;if(D||(m=()=>{L&&We(L,0)}),D){let ye=rt=>h.textContent=S("\u6B63\u5728\u5BFC\u51FA MP4\u3000","Exporting MP4 ")+rt+"%",Re=await ny(r,ae.length,Ve,ye,I,n());I.throwIfAborted(),a.href=_=URL.createObjectURL(Re.blob),a.download="RIFT-"+j.seed+"-"+mr(se.title).replaceAll(" \xB7 ","-")+"-"+Math.floor(se.start/120)+"s-"+u+"-"+(y?S("\u6162\u653E","slow"):S("\u539F\u901F","real-time"))+".mp4",a.hidden=!1,re(S("\u5DF2\u751F\u6210 ","Saved ")+(Re.blob.size/1048576).toFixed(1)+" MB"+(Re.sound?"":S(" \xB7 \u65E0\u58F0"," \xB7 Silent"))),a.click();return}Ve(0,ec),U(!1),h.textContent=B;let Oe=0,Me=null,Q=0;C=requestAnimationFrame(ut)}catch(ue){he(ue)}}function V(D,I,F,Z,se,ae=0){if(i.open||!F.length)return;let ge=F[ae].tactical;ge&&(y=!0);let Ue=F[ae].soloWin?"chase":ge?"top":"director";x(d.find(j=>j.dataset.view===Ue)),g={reel:I,dye:Z,fullMatch:se},$t("filmTitle").textContent=ge?S("\u7ECF\u5178\u6218\u672F","Classic tactics"):se?Ui[D.mode]+S(" \xB7 \u7CBE\u5F69\u56DE\u653E"," \xB7 Highlights"):S("\u7CBE\u5F69\u56DE\u653E","Highlights"),$t("watchFull").hidden=!se,$t("watchFull").textContent=ge?S("\u4ECE\u53D1\u8F66\u89C2\u6218","Watch from start"):S("\u89C2\u770B\u5168\u5C40","Full match"),$t("exitCinema").textContent=ge?S("\u8FD4\u56DE\u56DE\u653E","Replays"):se?S("\u8FD4\u56DE\u8F66\u5E93","Garage"):S("\u8FD4\u56DE\u7ED3\u7B97","Results"),s.replaceChildren(),$t("matchNo").textContent=(ge?"":"#"+D.seed+"\u3000/\u3000")+_c(F.length);for(let j of F){let $=document.createElement("button"),B=document.createElement("time"),re=document.createElement("strong"),he=document.createElement("span");B.textContent=j.tactical?j.tag+"   /   "+j.source:j.personal?e(j.start/120)+" \u2013 "+e(j.end/120):e(j.start/120).slice(0,5)+" \u2013 "+e(Math.ceil(j.end/120)).slice(0,5),re.textContent=mr(j.title),he.textContent=j.detail??Uv(j,D),$.append(B,re,he),$.onclick=()=>{for(let ue of s.children)ue.setAttribute("aria-pressed",String(ue===$));p=j,j.tactical&&($t("matchNo").textContent="#"+j.seed+" \xB7 "+e(j.start/120)+" \u2013 "+e(j.end/120)),N()},s.append($)}i.showModal();let _e=s.children[ae];_e.click(),_e.scrollIntoView({block:"nearest",inline:"nearest"})}o.onclick=k,c.onclick=()=>N(!M),l.onclick=()=>{y=!y,N()},$t("restartClip").onclick=()=>N();function O(D=!0){w(),i.close(),t.film(!1),t.reset(),s.replaceChildren();let I=p?.tactical;g=p=null,I&&D&&$t("replays").click()}return i.oncancel=D=>{D.preventDefault(),O()},$t("watchFull").onclick=()=>{let D=g.fullMatch,I=p;O(!1),D(I)},$t("exitCinema").onclick=()=>O(),{open:V,visible:()=>i.open}}var ry=[{seed:23,mode:1,arena:3,ids:[1,2,3,4],target:0,start:0,soloWin:!0},{seed:378,mode:1,originalPilot:!0,arena:1,ids:[2,3],target:0,start:252},{seed:416,mode:1,originalPilot:!0,arena:1,ids:[4,3,1],target:0,start:1020},{seed:44,mode:0,arena:1,ids:[8,10],target:2,start:1500,tail:90},{seed:525,mode:1,originalPilot:!0,arena:1,ids:[3,1,2],target:0,start:852}];function sy(t,e){let n=ys(!0,e,t.seed,t.mode,t.arena);return n.originalPilot=t.originalPilot,n.broadcast=!0,n.me.name="APEX",n}var hf=globalThis.riftData["reel-tapes"];var BA={23:{title:S("APEX \u4EE5\u4E00\u654C\u56DB","APEX vs four"),tag:"1 v 4",detail:S("\u6781\u591C\u5E73\u539F\u5168\u573A \xB7 \u8FDE\u5C01\u4E24\u8F66\uFF0C\u72EC\u81EA\u53D6\u80DC","Full match on Polar Night \xB7 Two quick cuts and a solo win"),cues:[[0,S("\u56DB\u9762\u6765\u8F66\uFF0CAPEX \u5148\u8FCE\u5411 FENN","Four hunters converge. APEX heads toward FENN")],[480,S("FENN \u8D34\u8EAB\u8FFD\u51FB\uFF0CONYX \u4ECE\u53E6\u4E00\u4FA7\u9760\u8FD1","FENN shadows APEX as ONYX closes from the side")],[793,S("FENN \u649E\u4E0A\u961F\u53CB ONYX \u65E9\u5148\u7559\u4E0B\u7684\u5149\u5899","FENN hits teammate ONYX\u2019s earlier wall")],[960,S("KITE \u6A2A\u5207\uFF0CAPEX \u52A0\u901F\u62A2\u5230\u524D\u65B9","KITE cuts across, APEX accelerates ahead")],[1056,S("KITE \u5C1A\u5728\u7A7A\u4E2D\uFF0CAPEX \u5F00\u59CB\u8F6C\u5411","APEX turns while KITE is still in the air")],[1129,S("KITE \u843D\u5730\uFF0C\u649E\u4E0A APEX \u521A\u62C9\u51FA\u7684\u5149\u5899","KITE lands on APEX\u2019s fresh wall")],[1189,S("ONYX \u4ECE\u540E\u65B9\u8DC3\u8D77\uFF0CAPEX \u5411\u5DE6\u56DE\u5207","ONYX jumps from behind. APEX cuts back left")],[1287,S("ONYX \u843D\u5730\u540E\u88AB\u5C01\uFF0C\u53EA\u5269 NOVA","ONYX is caught after landing. Only NOVA remains")],[1560,S("NOVA \u8FCE\u4E0A\u6765\uFF0C\u53CC\u65B9\u8F6C\u5165\u8FD1\u8EAB\u7F20\u6597","NOVA closes in for the final duel")],[2400,S("APEX \u52A0\u901F\uFF0CNOVA \u7D27\u8D34\u4FA7\u7FFC","APEX boosts with NOVA close on the flank")],[3480,S("\u63A5\u8FD1\u5916\u5899\uFF0C\u4E24\u8F66\u5E76\u6392\u6025\u8F6C","Both riders turn sharply near the perimeter")],[3747,S("APEX \u8D77\u8DF3\uFF0CNOVA \u8D34\u5730\u62A2\u5230\u524D\u65B9","APEX jumps. NOVA stays low and takes the lead")],[3891,S("APEX \u843D\u5730\uFF0C\u4E24\u8F66\u6298\u8FD4\u5230\u5148\u524D\u7684\u8DEF\u7EBF","APEX lands as both riders double back")],[3970,S("NOVA \u649E\u4E0A APEX \u7684\u65E7\u5149\u5899\uFF0CAPEX \u72EC\u81EA\u83B7\u80DC","NOVA hits APEX\u2019s earlier wall. APEX wins")]]},378:{title:S("\u53CC\u8F66\u7ACB\u4F53\u4EA4\u53C9","Split-level pincer"),tag:"2 v 1",detail:S("ONYX \u6A2A\u5207\u5730\u9762\uFF0CKITE \u4ECE\u5BF9\u4FA7\u8D77\u8DF3\u5C01\u7A7A","ONYX cuts low as KITE jumps in from the other side."),cues:[[252,S("ONYX \u4ECE\u4FA7\u7FFC\u5207\u5165\uFF0CKITE \u8FCE\u9762\u63A5\u8FD1","ONYX flanks as KITE closes head-on")],[426,S("APEX \u8D77\u8DF3\uFF0CONYX \u7EE7\u7EED\u8D34\u5730\u6A2A\u5207","APEX jumps as ONYX cuts across the road")],[492,S("APEX \u8D8A\u8FC7 ONYX \u7684\u5730\u9762\u5149\u5899","APEX clears the ground wall")],[507,S("KITE \u53CD\u5411\u8DC3\u8D77\uFF0C\u5C01\u4F4F\u7A7A\u4E2D\u8DEF\u7EBF","KITE jumps across from the opposite side")],[537,S("APEX \u5728\u7A7A\u4E2D\u649E\u4E0A KITE \u7684\u5149\u5899","APEX hits KITE\u2019s wall in midair")]]},416:{title:S("\u4E09\u8F66\u5C01\u843D\u70B9","Landing trap"),tag:"3 v 1",detail:S("ONYX \u8DDF\u8FFD\uFF0CNOVA \u8865\u4F4D\uFF0CFENN \u5C01\u843D\u70B9","ONYX tails, NOVA covers and FENN cuts off the landing."),cues:[[1020,S("ONYX \u8D34\u8EAB\u8FFD\u51FB\uFF0CNOVA \u4ECE\u4FA7\u9762\u9760\u8FD1","ONYX tails APEX as NOVA closes from the side")],[1255,S("APEX \u8D77\u8DF3\uFF0CNOVA \u8FFD\u5411\u843D\u70B9","APEX takes off, NOVA tracks the landing")],[1333,S("FENN \u62A2\u5148\u6A2A\u5207\uFF0C\u5728\u524D\u65B9\u7559\u4E0B\u5149\u5899","FENN lays a wall across the exit")],[1399,S("APEX \u843D\u5730\u8F6C\u5411\uFF0C\u51FA\u53E3\u5DF2\u88AB\u5C01\u4F4F","APEX turns on landing into the blocked exit")]]},44:{title:S("\u6362\u4F4D\u89E3\u56F4","Rescue cut"),tag:S("\u89E3\u56F4","Rescue"),detail:S("ARC \u63A5\u5E94 ECHO\uFF0C\u5C01\u4F4F\u8FFD\u5175\u843D\u70B9","ARC covers ECHO and catches the pursuer on landing."),cues:[[1500,S("KITE \u5207\u5165\uFF0CECHO \u4E0E ARC \u5E76\u884C\u9760\u62E2","KITE moves in as ECHO and ARC converge")],[1657,S("ECHO \u906D\u5230\u7D27\u903C\uFF0CARC \u8F6C\u5165\u63A9\u62A4","ARC moves to protect ECHO from KITE")],[1787,S("KITE \u8D77\u8DF3\uFF0CARC \u63D0\u524D\u8F6C\u5411\u843D\u70B9","KITE jumps, ARC lines up the landing")],[1875,S("KITE \u8D8A\u8FC7 ECHO \u7684\u5149\u5899\uFF0CARC \u6A2A\u5C01\u524D\u8DEF","KITE clears ECHO\u2019s wall, ARC seals the exit")],[1932,S("KITE \u843D\u5730\u649E\u5899\uFF0CECHO \u4E0E ARC \u8131\u8EAB","KITE hits the wall on landing, both teammates escape")]]},525:{title:S("\u524D\u54E8\u8BBE\u4F0F","Ambush ahead"),tag:"3 v 1",detail:S("ONYX \u524D\u65B9\u8BBE\u4F0F\uFF0C\u4E24\u540D\u961F\u53CB\u903C\u8FD1\u5F2F\u9053","ONYX sets up ahead while two teammates close in."),cues:[[852,S("NOVA \u548C KITE \u903C\u8FD1\uFF0CONYX \u7ED5\u5230\u524D\u65B9","NOVA and KITE pursue as ONYX moves ahead")],[937,S("ONYX \u5C31\u4F4D\uFF0C\u7B49\u5F85\u5BF9\u624B\u9760\u8FD1","ONYX takes position ahead of APEX")],[1045,S("ONYX \u51FA\u51FB\uFF0C\u53E6\u5916\u4E24\u8F66\u8BA9\u51FA\u5207\u5165\u8DEF\u7EBF","ONYX springs the trap as the pair makes room")],[1153,S("NOVA \u8D34\u8EAB\u6324\u538B\uFF0CONYX \u56DE\u5207\u5C01\u8DEF","NOVA squeezes as ONYX cuts back across the exit")]]}},lm=ry.map(t=>{let{at:e,end:n,counters:i}=hf[t.seed],r=BA[t.seed];return{...t,...r,tactical:!0,end:n,first:e,source:(t.mode===1?S("\u7A81\u56F4","Breakout"):S("\u8F66\u961F\u6218","Teams"))+" #"+t.seed,kinds:["tactic"],marks:t.soloWin?i.map(s=>({...s,kind:"tactic",ids:[t.target]})):[{at:e,kind:"tactic",ids:t.ids,target:t.target}]}});function ay(t,e){let n=sy(e,t),{tape:i}=hf[e.seed];return n.replay=co({tape:i,tasks:i.map(()=>[])}),n}function VA(t){let e=document.createElement("canvas");e.width=216,e.height=144,e.setAttribute("aria-hidden","true");let n=e.getContext("2d"),i=hf[t.seed].marks,r=i.flat(),s=m=>[Math.min(...r.map(x=>x[m])),Math.max(...r.map(x=>x[m]))],[a,o]=s(0),[l,c]=s(1),h=c-l>o-a,f=h?c-l:o-a,d=h?o-a:c-l,u=Math.min(186/f,112/d);return n.translate(108,72),h&&n.rotate(Math.PI/2),n.scale(u,u),n.translate(-(a+o)/2,-(l+c)/2),n.lineWidth=4/u,n.lineCap=n.lineJoin="round",i.forEach((m,x)=>{let g=x>=t.ids.length;n.strokeStyle=n.fillStyle=g?"#ff7850":x===0?"#84ffec":"#42b9ef",n.beginPath();let p=!1;for(let[y,M,E]of m)n.lineTo(y,M),!!E!==p&&(n.stroke(),n.beginPath(),n.moveTo(y,M),p=!!E,n.setLineDash(p?[6/u,7/u]:[]));n.stroke(),n.setLineDash([]);let[v,_]=m.at(-1);n.beginPath(),n.arc(v,_,6/u,0,Math.PI*2),n.fill()}),e}function oy(t,e){for(let[n,i]of lm.entries()){let r=document.createElement("button"),s=document.createElement("span"),a=document.createElement("small"),o=document.createElement("strong");i.soloWin&&(r.className="soloWin"),a.textContent=i.tag+"   /   "+i.source+(i.soloWin?S("   \xB7   \u5168\u573A","   \xB7   Full match"):""),o.textContent=i.title,s.append(a,o),r.append(VA(i),s),r.onclick=()=>e(n),t.append(r)}}var nc=[[0,S("\u65B0\u661F","Rookie"),"#e1edff"],[10,S("\u9010\u5149\u8005","Chaser"),"#75ffdf"],[30,S("\u7834\u9635\u8005","Breaker"),"#75cdff"],[60,S("\u591C\u884C\u8005","Phantom"),"#ddb0ff"],[120,S("\u6781\u5149\u4E4B\u5DC5","Aurora"),"#ffcf68"]];function ic(t,e){let n=(t.deadAt??e)+t.kills*10,i=0;for(;i+1<nc.length&&n+1e-6>=nc[i+1][0];)i++;let[,r,s]=nc[i],a=nc[i+1]?.[0],o=nc[i][0],l=a?Math.max(0,(n-o)/(a-o)):1;return{tier:i,name:r,color:s,progress:l}}function HA(t){return t.mode===1&&t.district&&t.bikes.length===5&&t.over&&!t.assisted&&!t.broadcast&&!t.replay&&!t.classic&&!t.archived&&!t.usedPilot&&t.stepN>0}var ly=(t,e)=>e.ticks-t.ticks||e.kills-t.kills,GA=t=>Number.isSafeInteger(t?.ticks)&&t.ticks>0&&Number.isSafeInteger(t.seed)&&Number.isInteger(t.kills)&&t.kills>=0&&t.kills<=4;function cy(t=()=>localStorage){let e=new Map,n=s=>s===2?"rift.breakout.v2.2":"rift.breakout.v1."+s;function i(s){if(e.has(s))return{rows:e.get(s),temporary:!0};let a;try{a=t().getItem(n(s))}catch{return{rows:[],temporary:!0}}let o=[];try{let l=JSON.parse(a);Array.isArray(l)&&(o=l.filter(GA).sort(ly).slice(0,10))}catch{}return{rows:o,temporary:!1}}function r(s){if(!HA(s))return null;let a=s.district,o={ticks:s.stepN,kills:s.me.kills,seed:s.seed},{rows:l}=i(a),c=!l.length||o.ticks>l[0].ticks,h=[...l,o].sort(ly).slice(0,10);try{t().setItem(n(a),JSON.stringify(h)),e.delete(a)}catch{e.set(a,h)}return{best:c,rank:h.indexOf(o)+1,record:h[0],temporary:e.has(a)}}return{read:i,submit:r}}var lr=t=>document.getElementById(t),uy=cy();function WA(t){let e=document.createElement("canvas");e.width=e.height=160,e.setAttribute("aria-hidden","true");let n=e.getContext("2d");if(n.translate(80,80),n.scale(76/nt,76/nt),n.beginPath(),n.roundRect(-nt,-nt,nt*2,nt*2,zt),n.fillStyle="#09111f",n.fill(),n.lineWidth=11,n.strokeStyle="#66bddd",n.stroke(),!t.top){n.strokeStyle="#425b95";for(let i=80;i<nt;i+=80)n.beginPath(),n.arc(0,0,i,0,Math.PI*2),n.stroke()}for(let i of t.depths){if(i.cuts){for(let r of i.cuts)n.fillStyle=r.shaft?"#ff6684":"#ffad42",n.fillRect(r.x0,r.z0,r.x1-r.x0,r.z1-r.z0);continue}i.code!=="BASE"&&(n.fillStyle=i.road?"#c1ff63":i.code==="CROWN"?"#c5a1ff":"#59c8b3",n.fillRect(i.x0,i.z0,i.x1-i.x0,i.z1-i.z0))}return e}function hy(t){let e=lr("challenges"),n=lr("challengeContent"),i=1;function r(a){i=a;let o=Dn.get(a).name;lr("arenaName").textContent=o,lr("track").textContent=S(["\u5355\u5C42","\u53CC\u5C42","\u4E09\u5C42"][Dn.get(a).top],["1 level","2 levels","3 levels"][Dn.get(a).top])+" / "+nt*2+" M"}function s(a){lr("challengeTitle").textContent=lr(a).textContent.trim(),n.replaceChildren();let o=(c,h,f="")=>{let d=document.createElement(c);return d.className=f,d.textContent=h,n.append(d),d},l=(c,h,f)=>{let d=o("button",c,"choice"),u=document.createElement("span");return u.textContent=h,d.append(u),d.onclick=()=>{e.close(),f()},d};if(a==="arenaChoice"){lr("challengeTitle").textContent=S("\u9009\u62E9\u5730\u56FE","Choose arena");for(let[c,h]of Dn){let f=l(h.name,h.description,()=>r(c));f.prepend(WA(h)),f.setAttribute("aria-pressed",c===i)}}else{let d=function(u){for(let v of c.children)v.setAttribute("aria-pressed",Number(v.value)===u);let{rows:m,temporary:x}=uy.read(u);h.replaceChildren();let g=h.createTHead().insertRow();for(let v of S(["\u540D\u6B21","\u5B58\u6D3B","\u5C01\u9501","\u5BF9\u5C40"],["Rank","Time","KOs","Match"])){let _=document.createElement("th");_.textContent=v,g.append(_)}let p=h.createTBody();if(m.forEach(({ticks:v,kills:_,seed:y},M)=>{let E=p.insertRow();for(let A of[M+1,t(v/120),_,"#"+y])E.insertCell().textContent=A}),!m.length){let v=p.insertRow().insertCell();v.colSpan=4,v.textContent=S("\u6682\u65E0\u6210\u7EE9\uFF0C\u5B8C\u6210\u4E00\u5C40\u5355\u8F66\u7A81\u56F4\u5373\u53EF\u4E0A\u699C\u3002","No scores yet. Finish a Breakout run.")}f.textContent=(x?S("\u672C\u6B21\u6253\u5F00\u671F\u95F4\u6709\u6548\u3002","Session only. "):"")+S("\u4EC5\u8BB0\u5F55\u5168\u7A0B\u624B\u52A8\u7684 1 \u5BF9 4\u3002\u6309\u5B58\u6D3B\u65F6\u95F4\u6392\u540D\uFF0C\u540C\u5206\u65F6\u5C01\u9501\u66F4\u591A\u8005\u4F18\u5148\u3002","Manual 1 vs 4 runs only. Longest survival wins, then most KOs.")};lr("challengeTitle").textContent=S("\u5355\u8F66\u7A81\u56F4 \xB7 \u672C\u673A\u699C","Breakout \xB7 Local Top 10");let c=o("div","","rankTabs"),h=o("table",""),f=o("p","");for(let[u,m]of Dn){let x=document.createElement("button");x.value=u,x.textContent=m.name,x.onclick=()=>d(u),c.append(x)}d(i)}e.showModal(),e.scrollTop=0}for(let a of["arenaChoice","leaderboard"])lr(a).onclick=()=>s(a);return lr("closeChallenges").onclick=()=>e.close(),r(1),{select:r,show:s,panel:e,book:uy,get district(){return i}}}var fy=120,ha=1024,ff=64;function XA(t,e,{trail:n,air:i}){var o;if(!n.length)return;let r=t[o=Math.floor(e/ha)]??(t[o]=new Int16Array(ha*4)),s=e%ha*4,a=n.at(-1);r[s]=Math.round(a.x*ff),r[s+1]=Math.round(a.z*ff),r[s+2]=n.length>1?e-Math.round(n.at(-2).age*fy):0,r[s+3]=i?-n.length:n.length}function dy(t,e,n){let i=Math.floor(e*fy+1e-6),r=t[Math.floor(i/ha)],s=i%ha*4,a=Math.abs(r?.[s+3]??0);if(a<2)return!1;for(let o=0;o<a;o++)n(r[s]/ff,r[s+1]/ff,r[s+3]<0),i-=r[s+2],r=t[Math.floor(i/ha)],s=i%ha*4;return!0}function py(t,e){let n=Lv(t,e),i=t.bikes.map(()=>[]),r=t.bikes.map(()=>[]),s=12e3,a=1/30,o=0,l=0;function c(){n.sample();let h=!1;for(let d of t.bikes){XA(r[d.i],t.stepN,d);let u=i[d.i].at(-1);u&&!u.out&&u.air!==!!d.air&&(h=!0)}let f=t.time+1e-6>=o;if(!(!f&&!h&&!t.over&&l===t.left)){f&&(o=t.time+a),l=t.left;for(let d of t.bikes){let u=i[d.i],m=u.at(-1),x=!!d.air;m?.out||!f&&!t.over&&d.alive&&m?.air===x||u.push({t:t.time,x:d.x,z:d.z,y:d.y,out:!d.alive,air:x,h:x?d.h:0,rising:x&&d.vy>0})}if(i.some(d=>d.length>=s)){a*=2;for(let d=0;d<i.length;d++)i[d]=i[d].filter((u,m,x)=>!(m%2)||m===x.length-1||u.air!==x[m-1].air||u.air!==x[m+1].air);s=Math.max(12e3,...i.map(d=>d.length+1e3))}}}return c(),{sample:c,tracks:i,walls:r,reel:n}}function df(t,e){let n=0,i=t.length;for(;n<i;){let r=n+i>>1;t[r].t<=e+1e-6?n=r+1:i=r}return n}function rc(t){return t.alive?_v(t)||S("\u5F85\u547D","Stand by"):S("\u5DF2\u51FA\u5C40","Out")}function my(t){for(let e=1;e<=t.bikes.length;e++){let n=t.bikes[(t.focus.i+e)%t.bikes.length];if(n.alive){t.focus=n;return}}}function gy(t,e,n){return t.bikes.filter(i=>i.team!==e.team&&i.killer===e.i&&i.deadAt<=n+1e-6).length}function xy(t,e,n){let i=t.me,r=!!((t.overview||n)&&!e&&!t.broadcast&&!t.replay&&!t.over&&i.alive);r!==!!t.mapPilot&&(t.mapPilot=r,r&&(t.usedPilot=!0),!(!i.alive||t.over)&&(t.focus=i,i.mistake=i.plan=i.counter=i.boostRequest=null,i.decision=i.escapeUntil=0,t.plannedCount=null,!r&&i.squad.runner===i&&(i.shortcut=null,i.squad.runner=null)))}function sc(t){if(!t.mapPilot||!t.me.alive)return"";let e=t.me;return(t.squadMode!=="ignore"&&e.squad.some(i=>i!==e&&i.alive)?S("\u961F\u53CB\u6307\u6325","Squad"):S("\u81EA\u52A8\u9A7E\u9A76","Autopilot"))+" \xB7 "+rc(e)+(e.target?.alive?" \u2192 "+e.target.name:"")}function vy(t,e,n){return e||t.mapPilot?null:n}var pt=t=>document.getElementById(t),pf=t=>String(t.i+1).padStart(2,"0"),cm=t=>t.name.replace("\u2726 ",""),oi=(t,e)=>{t.textContent!==e&&(t.textContent=e)},yy=(t,e)=>{let n=document.createElement("button");return n.textContent=t,n.onclick=()=>{e(),n.blur()},n};function _y(t,e,n){let i=pt("board"),r=pt("plot"),s=r.getContext("2d"),a,o,l,c,h,f,d,u,m,x,g,p,v,_,y=()=>!i.hidden;function M(O){p=p===O?-1:O,v=-1,l&&!a.mapPilot&&p>=0&&a.bikes[p].alive&&(a.directed=!1,a.focus=a.bikes[p]),N()}r.onclick=O=>{let D=r.getBoundingClientRect(),I=Math.min(D.width,D.height),F=(O.clientX-D.left-D.width/2)*1e3/I+500,Z=(O.clientY-D.top-D.height/2)*1e3/I+500,se,ae=Math.max(24,16e3/I);for(let ge of g){let Ue=Math.hypot(ge.x-F,ge.z-Z);Ue<=ae&&(ae=Ue,se=ge)}se&&M(se.i)};let E=()=>a.mapPilot&&a.squadMode==="guide";function A(O){c=O,oi(pt("boardTitle"),l?S("\u5B9E\u65F6\u6218\u672F","Live tactics"):S("\u8DEF\u7EBF\u56DE\u653E","Route replay")),pt("entire").setAttribute("aria-pressed",String(c)),pt("wallRoute").setAttribute("aria-pressed",String(!c));let D=a.classic?_p:Nn,I=(Z,se)=>"<span><b>"+Z+"</b>"+se+"</span>",F=I("\u2191\u2505\u2193",S("\u817E\u7A7A","Airborne"));pt("legend").innerHTML=l?I("\u2501",S("\u8FD1 3 \u79D2","Last 3 s"))+(E()?"":I("\u2504\u27A4",S("\u9884\u8BA1 2 \u79D2","Next 2 s")))+F+I("\u25CE",S("\u9009\u4E2D\u76EE\u6807","Target"))+(!E()&&(a.mode===0||a.broadcast&&a.mode===1)&&!a.replay&&!a.classic?I("\u25C7",S("\u4F0F\u51FB\u70B9","Ambush")):""):(c?I("\u25CB",S("\u8D77\u70B9","Start")):I("\u2501",D+S(" \u79D2\u5149\u5899"," s walls")))+F+I("\xD7",S("\u51FA\u5C40","Out"))+I("\u25CF",S("\u5F53\u524D\u4F4D\u7F6E","Position"))}function C(){h=!h,!l&&h&&f>=a.time&&(f=0),N()}pt("boardPause").onclick=C,pt("exitBoard").onclick=w,pt("boardOrder").onclick=()=>{!l||!h||!a.mapPilot||a.mode!==0||a.allies<2||(n(),A(!1),N())};for(let O of["entire","wallRoute"])pt(O).onclick=()=>{A(O==="entire"),N()};pt("timeline").oninput=O=>{f=+O.target.value,h=!1,N()};function T(O,D,I,F){a=O,o=D,l=I,_=document.activeElement,i.hidden=!1;let Z=Math.min(1600,Math.max(800,Math.round(Math.min(innerWidth,innerHeight)*2)));r.width!==Z&&(r.width=r.height=Z),pt("hud").inert=pt("layer").inert=!0,pt("exitBoard").focus(),h=l,p=v=-1,f=a.time,d=-1,x=ae=>ae.team===0?F:ae.dye,A(!l),oi(pt("boardMode"),Ui[a.mode]+"\u3000/\u3000#"+a.seed),oi(pt("jobTitle"),l?S("\u5F53\u524D\u5206\u5DE5","Role"):S("\u5B58\u6D3B\u65F6\u95F4","Survival")),oi(pt("targetTitle"),l?S("\u9501\u5B9A\u76EE\u6807","Target"):S("\u5C01\u9501\u6570","KOs")),pt("scrub").hidden=l,pt("timeline").max=a.time,pt("timeline").step="any",pt("boardMeta").hidden=!l;let se=[[-1,S("\u5168\u573A","All")]];!l&&!a.broadcast&&se.push([-2,S("\u4E2A\u4EBA","Me")]),a.mode!==2&&a.squads.forEach((ae,ge)=>se.push([ge,a.mode===1?[S("\u72EC\u884C","Solo"),S("\u8FFD\u51FB\u961F","Hunters")][ge]:[S("A \u961F","Team A"),S("B \u961F","Team B"),S("C \u961F","Team C"),S("D \u961F","Team D")][ge]])),m=se.map(([ae,ge])=>{let Ue=yy(ge,()=>{p=ae===-2?0:-1,v=ae<0?-1:ae,N()});if(ae>=0){let _e=document.createElement("i");_e.style.color=x(a.squads[ae][0]),Ue.prepend(_e)}return{id:ae,el:Ue}}),pt("teams").replaceChildren(...m.map(ae=>ae.el)),u=a.bikes.map(ae=>{let ge=yy("",()=>M(ae.i));ge.className="rider",ge.style.setProperty("--ink",x(ae)),ge.innerHTML="<b></b><strong></strong><span></span><em></em>";let[Ue,_e,j,$]=ge.children;return Ue.textContent=pf(ae),_e.textContent=ae.name,{el:ge,role:j,target:$}}),pt("roster").replaceChildren(...u.map(ae=>ae.el)),pt("roster").scrollTop=0,N()}function w(){y()&&(i.hidden=!0,l&&e(),pt("hud").inert=pt("layer").inert=!1,_?.isConnected&&_.focus(),a=o=_=x=null)}function k(O){y()&&(l?f=a.time:h&&(f=Math.min(a.time,f+O*2),f>=a.time&&(h=!1)),(Math.abs(f-d)>=.08||f!==d&&(!h||a.over))&&N())}function U(O){if(!y())return!1;if(O.code==="Tab"){let D=[...i.querySelectorAll("button,input")].filter(F=>!F.disabled&&!F.closest("[hidden]")),I=D.indexOf(document.activeElement);D[(I+(O.shiftKey?-1:1)+D.length)%D.length].focus()}else{if(O.code==="Enter"&&document.activeElement?.tagName==="BUTTON")return!0;if(O.target===pt("timeline")&&(O.code.startsWith("Arrow")||["Home","End","PageUp","PageDown"].includes(O.code)))return!0;O.repeat||(["Escape","KeyZ","KeyL"].includes(O.code)&&w(),O.code==="KeyQ"&&pt("boardOrder").click(),["Space","KeyP"].includes(O.code)&&C())}return O.preventDefault(),!0}function N(){d=f,oi(pt("boardTime"),t(f)),oi(pt("boardPause"),l?h?S("\u6682\u505C","Pause"):S("\u7EE7\u7EED","Resume"):h?S("\u6682\u505C","Pause"):S("\u56DE\u653E \xD72","Play \xD72")),l||(pt("timeline").value=f),oi(pt("boardMeta"),(h?S("\u5B9E\u65F6","LIVE"):S("\u6682\u505C\u4E2D","HOLD"))+"\u3000/\u3000"+a.left+S(" \u8F86\u5B58\u6D3B"," left"));let O=l&&a.mapPilot&&a.me.alive;pt("boardDrive").hidden=!O,oi(pt("exitBoard"),O?S("\u63A5\u7BA1\u9A7E\u9A76","Take over"):S("\u5173\u95ED","Close")),O&&(oi(pt("boardPilot"),sc(a)),pt("boardOrder").hidden=a.mode!==0||a.allies<2||!a.district,pt("boardOrder").disabled=!h,oi(pt("boardOrder"),uo[a.squadMode]||""));for(let{id:_e,el:j}of m)j.setAttribute("aria-pressed",String(_e===-2?p===0:p<0&&v===_e));p>=0&&l&&!a.bikes[p].alive&&(p=-1);let D=a.bikes[p],I=l&&D?.alive&&D.target?.alive?D.target:O&&gs(a),F=_e=>D&&I&&_e.alive&&_e.team===D.team&&_e.target===I&&!(a.squadMode==="ignore"&&(_e===a.me||D===a.me)&&_e!==D),Z=_e=>p>=0?_e===D||F(_e):v<0||_e.team===v;for(let _e of a.bikes){let{el:j,role:$,target:B}=u[_e.i],re=l&&_e.alive&&_e.target?.alive?_e.target:null;j.hidden=v>=0&&_e.team!==v,j.disabled=l&&!_e.alive,j.classList.toggle("linked",!!F(_e)),j.classList.toggle("out",!_e.alive&&(l||f>=_e.deadAt)),j.setAttribute("aria-pressed",String(_e===D)),oi($,l?rc(_e):t(Math.min(f,_e.deadAt??f))),oi(B,l?re?"\u2192 "+cm(re):"\u2014":String(gy(a,_e,f))),j.style.setProperty("--to",re?x(re):"#b2c4d5")}let se=D&&o.tracks[D.i],ae=D?.squad??(v>=0?a.squads[v]:(O?a.me:a.focus)?.squad),ge=l&&!(D===a.me&&a.squadMode==="ignore")&&ae?.commander?.plan,Ue=ge&&S("","Team ")+"ABCD"[ae[0].team]+S(" \u961F \xB7 "," \xB7 ")+ge.tactic;oi(pt("boardHint"),D?pf(D)+" "+D.name+"\u3000"+(l?D.alive?(ge?ge.tactic+" \xB7 ":"")+rc(D)+(D.task?.protect!=null?S(" \xB7 \u63A5\u5E94 "," \xB7 Assist ")+cm(a.bikes[D.task.protect]):"")+"\u3000"+Math.round(D.y)+" m"+(I?"\u3000\u2192 "+pf(I)+" "+cm(I)+"\u3000\xB7\u3000"+a.bikes.filter(F).length+S(" \u4EBA\u534F\u540C"," on target"):""):S("\u5DF2\u51FA\u5C40","Out"):(D.deadAt<=f?S("\u5DF2\u51FA\u5C40","Out"):S("\u5B58\u6D3B","Alive"))+S("\u3000\xB7\u3000\u9AD8\u5EA6 "," \xB7 Height ")+se[df(se,f)-1].y.toFixed(1)+S(" m\u3000\xB7\u3000\u518D\u6B21\u70B9\u51FB\u663E\u793A\u5168\u573A"," m \xB7 Select again to show all")):l?ge?Ue+(O?S("\u3000\xB7\u3000\u63A5\u7BA1\u540E\u6062\u590D\u624B\u52A8"," \xB7 Take over to ride"):S("\u3000\xB7\u3000\u70B9\u9009\u8F66\u624B\u67E5\u770B\u914D\u5408"," \xB7 Select a rider for details")):O?S("\u70B9\u9009\u67E5\u770B\u914D\u5408\u4E0E\u76EE\u6807\uFF0C\u63A5\u7BA1\u540E\u56DE\u5230\u81EA\u5DF1\u7684\u8F66","Select a rider to see targets. Take over to ride."):S("\u70B9\u9009\u8F66\u624B\u8DDF\u968F\uFF0C\u7A81\u51FA\u663E\u793A\u5171\u540C\u56F4\u5835\u7684\u961F\u53CB\u4E0E\u76EE\u6807","Select a rider to follow their team and target."):c?S("\u70B9\u9009\u8F66\u624B\u67E5\u770B\u4E2A\u4EBA\u8DEF\u7EBF\u3002\u865A\u7EBF\u8868\u793A\u817E\u7A7A\uFF0C\u7BAD\u5934\u6807\u51FA\u8D77\u8DF3\u548C\u843D\u5730\u3002","Select a rider to isolate a track. Arrows mark takeoff and landing on dashed air paths."):S("\u62D6\u52A8\u65F6\u95F4\u8F74\u67E5\u770B\u5F53\u65F6\u7684\u5149\u5899\uFF0C\u8F66\u624B\u51FA\u5C40\u540E\u5899\u6BB5\u4ECD\u4F1A\u9010\u6BB5\u6D88\u5931","Scrub to view walls. They fade even after a rider is out.")),V(Z,I)}function V(O,D){let I=s,F=444/(a.district?nt:156),Z=j=>500+j*F;I.setTransform(r.width/1e3,0,0,r.height/1e3,0,0),I.clearRect(0,0,1e3,1e3),I.lineJoin=I.lineCap="round",I.beginPath(),I.roundRect(56,56,888,888,a.district?zt*F:0),I.fillStyle="#081727",I.fill(),I.strokeStyle="#6999b4",I.lineWidth=2,I.stroke(),I.save(),I.clip(),I.lineWidth=1,I.strokeStyle="#213449";for(let j=1;j<16;j++){let $=56+j*55.5;I.beginPath(),I.moveTo($,56),I.lineTo($,944),I.moveTo(56,$),I.lineTo(944,$),I.stroke()}for(let j of a.district?a.layout.depths:An){if(j.cuts){for(let re of j.cuts)I.fillStyle=re.shaft?"#ff648b99":"#ffb54d50",I.fillRect(Z(re.x0),Z(re.z0),(re.x1-re.x0)*F,(re.z1-re.z0)*F);continue}if(j.code==="BASE")continue;let $=j.axis||j.road?"#c5ed76":Math.max(j.h,j.end)>20?"#b497ff":"#55eaca";I.fillStyle=$+"12",I.strokeStyle=$+"42";let B=[Z(j.x0),Z(j.z0),(j.x1-j.x0)*F,(j.z1-j.z0)*F];I.fillRect(...B),I.strokeRect(...B)}I.restore();function se(j,$,B,re,he,ue=[]){if(!(B-$<2)){I.setLineDash(ue),I.strokeStyle=re,I.lineWidth=he,I.beginPath();for(let Ae=$;Ae<B;Ae++){let We=j[Ae];I.lineTo(Z(We.x),Z(We.z))}I.stroke(),I.setLineDash([])}}function ae(j,$,B,re,he){I.strokeStyle=re,I.lineWidth=he,I.beginPath(),I.arc(j,$,B,0,Math.PI*2),I.stroke()}function ge(j,$,B,re,he){let ue=!l&&!c,Ae=new Path2D,We=new Path2D,L=[],Ve,Oe,Me,Q,ut=!1;function ye(Re,rt,Ie){let P=Z(Re),b=Z(rt);if(Ve!=null){let K=ue?Ie:Me,ne=K?We:Ae;K&&(ut=!0),Ie!==Me&&L.push(ue?[Ve,Oe,Me]:[P,b,Ie]),Q!==ne&&ne.moveTo(Ve,Oe),ne.lineTo(P,b),Q=ne}Ve=P,Oe=b,Me=Ie}if(ue){if(!dy(o.walls[j.i],f,ye))return!1}else for(let Re=l?df($,f-3):0;Re<B;Re++){let rt=$[Re];ye(rt.x,rt.z,rt.air)}if(I.save(),I.strokeStyle=re,ue&&(I.globalAlpha=.2,I.lineWidth=he?10:7,I.stroke(Ae),I.globalAlpha=he?1:.9),I.lineWidth=he?5:3.4,I.stroke(Ae),ut){I.strokeStyle="#041120",I.lineWidth=he?9:6,I.stroke(We),I.strokeStyle=re,I.lineWidth=he?5:3.8,I.setLineDash([5,6]),I.stroke(We),I.setLineDash([]);let Re=he||p>=0||ue||l?L:L.slice(-2);for(let[rt,Ie,P]of Re){let b=P?-1:1;I.beginPath(),I.moveTo(rt-5,Ie-b*3),I.lineTo(rt,Ie+b*3),I.lineTo(rt+5,Ie-b*3),I.strokeStyle="#051423",I.lineWidth=6,I.stroke(),I.strokeStyle=he?"#fff":re,I.lineWidth=3,I.stroke()}}return I.restore(),!0}let Ue=[];for(let j of a.bikes){let $=o.tracks[j.i],B=df($,f);if(!B)continue;let re=O(j),he=x(j),ue=l?j:$[B-1];if(!re&&!l||l&&!j.alive)continue;let Ae=p===j.i||(!l||a.mapPilot)&&!a.broadcast&&p<0&&j.i===0;if((l||c)&&(I.globalAlpha=re?Ae?1:l?.6:.72:.11,c&&ae(Z($[0].x),Z($[0].z),7,he,3)),!ge(j,$,B,he,Ae)&&ue.out&&p!==j.i&&f-ue.t>1)continue;let We=j.task?.trap?.gate;if(l&&!a.replay&&re&&We&&(a.broadcast||j.team===a.me.team)&&!E()){let L=Z(We.x),Ve=Z(We.z);I.save(),I.globalAlpha=Ae?1:.88,I.translate(L,Ve),I.rotate(Math.PI/4),I.fillStyle="#061620",I.fillRect(-8,-8,16,16),I.strokeStyle=he,I.lineWidth=3,I.strokeRect(-8,-8,16,16),I.fillStyle=he,I.fillRect(-3,-3,6,6),I.restore()}if(l&&(re||j===D)&&!E()){let L=Dh(j,a);if(I.globalAlpha=re?1:.65,se(L,0,L.length,he,Ae?5:3.7,[9,8]),L.length>1){let Ve=L.at(-1),Oe=L.at(-2);I.save(),I.translate(Z(Ve.x),Z(Ve.z)),I.rotate(Math.atan2(Ve.z-Oe.z,Ve.x-Oe.x)),I.fillStyle=he,I.beginPath(),I.moveTo(4,0),I.lineTo(-11,-7),I.lineTo(-9,0),I.lineTo(-11,7),I.fill(),I.restore()}}I.globalAlpha=1,Ue.push({i:j.i,x:Z(ue.x),z:Z(ue.z),color:he,active:re||j===D,out:!l&&ue.out,air:ue.air&&!ue.out,rising:l?ue.vy>0:ue.rising,h:ue.h})}if(D){let j=D===gs(a);ae(Z(D.x),Z(D.z),j?22:17,j?"#52fff2":"#ffe990",j?5:3)}g=[...Ue];let _e=[];for(let j of Ue){let{x:$,z:B,color:re,i:he}=j;if(I.globalAlpha=j.active?1:.27,I.fillStyle=re,I.strokeStyle="#08121c",I.lineWidth=2.5,I.beginPath(),j.out?(I.moveTo($-7,B-7),I.lineTo($+7,B+7),I.moveTo($-7,B+7),I.lineTo($+7,B-7),I.strokeStyle=re,I.lineWidth=4):(I.arc($,B,7,0,Math.PI*2),I.fill()),I.stroke(),!j.active)continue;if(j.air){ae($,B,12+Math.min(7,j.h||0),re,2.7),I.font="bold 18px Arial",I.textAlign="center",I.textBaseline="middle",I.strokeStyle="#04111f",I.lineWidth=5,I.fillStyle="#fff";let Ve=j.rising?"\u2191":"\u2193";I.strokeText(Ve,$,B),I.fillText(Ve,$,B)}let ue=pf(a.bikes[he])+(j.air?(j.rising?" \u2191":" \u2193")+(j.h||0).toFixed(1)+"m":"");I.font="bold 21px Menlo,monospace";let Ae=j.air?Math.ceil(I.measureText(ue).width/2)+8:20,We,L;for(let Ve=0;Ve<48;Ve++){let Oe=Ve*2.4-.8,Me=Ae+12+Math.floor(Ve/8)*28;if(We=te($+Math.cos(Oe)*Me,Ae+4,996-Ae),L=te(B+Math.sin(Oe)*Me,20,980),_e.every(Q=>Math.abs(Q.x-We)>Ae+Q.half+6||Math.abs(Q.z-L)>33)&&Ue.every(Q=>Math.abs(Q.x-We)>Ae+(Q.air?18:8)||Math.abs(Q.z-L)>(Q.air?33:22)))break}_e.push({x:We,z:L,i:he,half:Ae}),I.strokeStyle=re,I.lineWidth=1.5,I.beginPath(),I.moveTo($,B),I.lineTo(We,L),I.stroke(),I.fillStyle=p===he?re:"#051221",I.beginPath(),I.roundRect(We-Ae,L-14,Ae*2,28,5),I.fill(),I.stroke(),I.fillStyle=p===he?"#051221":re,I.font="bold 21px Menlo,monospace",I.textAlign="center",I.textBaseline="middle",I.fillText(ue,We,L+1)}g.push(..._e),I.globalAlpha=1}return{open:T,close:w,visible:y,tick:k,key:U,paused:()=>y()&&l&&!h}}var My=globalThis.riftData["best-team"];var Sy=globalThis.riftData["best-hunt"];var wy=globalThis.riftData["best-solo"];var mf=globalThis.riftData["team-3"];var um=[[0,0,2],[19,0,1],[31,1,2],[39,1,1],[43.6,6,1],[48,3,2],[54,3,1,S("ONYX \u7D27\u8FFD YUKI","ONYX closes on YUKI")],[55.6,0,1,S("APEX \u4ECE\u4FA7\u9762\u5207\u5165","APEX cuts in from the side")],[57.5,0,.5,S("\u4E24\u7FFC\u5939\u51FB\u3000\xB7\u3000APEX \u8D34\u9632\uFF0CONYX \u6A2A\u5207","Pincer \xB7 APEX shadows, ONYX cuts across")],[60.5,0,1],[66.4,0,1,S("ONYX \u62A2\u5230\u524D\u65B9","ONYX pulls ahead")],[68.85,0,.5,S("YUKI \u8D77\u8DF3\u7A81\u56F4","YUKI jumps clear")],[69.5,0,.25,S("ONYX \u8D77\u8DF3\u622A\u51FB","ONYX jumps to intercept")],[70.4,3,1],[72,3,4],[89,10,4],[108,10,1],[114,4,2],[121,4,1],[124.65,8,4],[151,1,2],[158,1,4],[180,10,4],[201,10,1],[207.5,8,4],[232,8,1,S("\u4E8C\u5BF9\u4E00\u3000\xB7\u3000ARC \u4E0E ECHO \u8FFD\u51FB RAI","Two on one \xB7 ARC and ECHO chase RAI")],[239.5,8,.5,S("ARC \u6A2A\u5207\u5C01\u8DEF","ARC cuts off the escape")]];function Ty(t){let e=um.length-1;for(;e&&t<um[e][0];)e--;return um[e]}function Ey(t,e){let n=t.time,i=n>=56.75&&n<61,r=n>=66.4&&n<70.4;if(!i&&!r)return;let[s,,,a,,o]=t.bikes,l=new ie().copy(s.p).add(a.p).add(o.p).multiplyScalar(1/3);l.y+=1.15;let c=te((n-67.7)/1.1,0,1),h=c*c*(3-2*c),f=i?new ie(-10,23,16):new ie(-27+h*10,18-h*7,-6);e.up.set(0,1,0),e.position.copy(l).add(f),e.lookAt(l);let d=e.quaternion.clone().invert(),u=Math.tan(Math.PI/6),m=0;for(let x of[s,a,o]){let g=x.p.clone().sub(e.position).applyQuaternion(d),p=Math.max((Math.abs(g.x)+2.5)/e.aspect,Math.abs(g.y)+2.5);m=Math.max(m,g.z+p/(.8*u))}e.position.addScaledVector(f.normalize(),m),e.fov=60}var bo=[My,Sy,wy],gf=["team","hunt","solo"],hm=mf;function fm(t,e){let n=t===mf||bo.includes(t),i=ys(!0,e,t.seed,t.mode??0,1,n);return i.broadcast=!0,i.me.name="APEX",i.replay=co(t),i}function Ay(t,e){if(e===mf)return{jump:6480,at:()=>Ty(t.time),lens:f=>Ey(t,f),update:()=>{}};let n=e.clips,i=e.results.map(([f,d],u)=>({attacker:f,tick:d,victim:u})).filter(f=>f.tick>0).sort((f,d)=>f.tick-d.tick),r=e.results.findIndex(([,f])=>f===0),s,a,o=-1;function l(){return n.find(f=>t.stepN>=f.start&&t.stepN<=f.end)}function c(){let f=l();if(f){let v=f.marks.some(y=>y.at-t.stepN<=132&&y.at-t.stepN>=-48)||f.chain&&Math.abs(t.stepN-f.first)<125,_=[f.target,...f.ids].find(y=>t.bikes[y].alive)??t.focus.i;return[f.start/120,_,v?.5:1,Np(f,t.stepN)]}let d=i.find(v=>v.tick>=t.stepN),u=d?d.tick-t.stepN:1/0,m=d&&u<600,x=t.mode===1?0:r,g=m?d.victim:x,p=u<100?.5:m?1:u<1440?2:4;return[t.time,t.bikes[g]?.alive?g:t.focus.i,p]}function h(){let f=l();(f!==s||t.stepN-o>1)&&(s=f,a=f?Kh(f,t):null),o=t.stepN,a?.update(!1)}return{cutaway:!0,jump:n[0].start,at:c,update:h,get lens(){return a?.direct}}}var Cy=globalThis.riftData.road;var by=globalThis.riftData.mid;var Ry=globalThis.riftData.far;var Iy=globalThis.riftData.distant;var Py=globalThis.riftData.strix;var Hn=t=>new it(t).convertLinearToSRGB(),dm={value:0},pm={value:-2e3},mm={value:2e3},gm={value:0},qA={value:new ie(.93,.158,-.52).normalize()},xf={value:new ie},Vi={value:Hn(Lr[0])},vf={value:0},ky=`
varying vec3 wp,vn;varying vec2 st;
uniform vec3 sun,player,paint;
uniform float time,night,cutY,filmY;
float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
vec3 mist(vec3 c){
 vec3 d=wp-cameraPosition;float l=length(d);float h=pow(max(0.,dot(normalize(d),sun)),5.);
 vec3 fog=mix(vec3(.33,.51,.64),vec3(1.,.61,.39),h);
 fog=mix(fog,vec3(.068,.147,.258),night);return mix(c,fog,1.-exp(-.00195*max(0.,l-26.)-.017*max(0.,-wp.y-6.))); }
`;function li(t,e={},n={},i="",r=""){return new xn({uniforms:{time:gm,night:dm,cutY:pm,filmY:mm,sun:qA,player:xf,paint:Vi,...n},vertexShader:ky+r+"void main(){wp=(modelMatrix*vec4(position,1)).xyz;vn=mat3(modelMatrix)*normal;st=uv;"+i+"gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}",fragmentShader:ky+r.replace(/attribute [^;]+;/g,"")+t.replace(/void main\(\)\s*\{/,"void main(){if(wp.y<cutY)discard;"),...e})}function Rn(t,e,n){let i=new en(e,n);return t.add(i),i}function zy(t){let e=Rn(t,new vl(1600,48,32),li(`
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
 `,{side:vn,depthWrite:!1}));return e.renderOrder=-10,e}var Ly=2,Vn=()=>(Ly=Math.imul(Ly,1664525)+1013904223>>>0)/4294967296,nn=class{constructor(){Bo(this,"p",[]);Bo(this,"c",[]);Bo(this,"uv",[]);Bo(this,"idx",[])}quad(e,n,i,r,s,a=1,o=1){let l=this.p.length/3,c=typeof s=="string"?Hn(s):s;for(let h of[e,n,i,r])this.p.push(h.x,h.y,h.z),this.c.push(c.r,c.g,c.b);this.uv.push(0,0,a,0,a,o,0,o),this.idx.push(l,l+1,l+2,l,l+2,l+3)}box(e,n,i,r,s,a){let o=n.clone().sub(e).normalize(),l=a?a.clone():o.clone().cross(Math.abs(o.y)>.999?new ie(0,0,1):new ie(0,1,0)).normalize(),c=l.clone().cross(o).normalize(),h=[e,n].flatMap(f=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([d,u])=>f.clone().addScaledVector(l,d*i*.5).addScaledVector(c,u*r*.5)));for(let f=0;f<4;f++){let d=(f+1)%4;this.quad(h[f],h[d],h[d+4],h[f+4],s)}this.quad(h[0],h[1],h[2],h[3],s),this.quad(h[7],h[6],h[5],h[4],s)}build(e,n="gl_FragColor=vec4(mist(vCol),1.);"){let i=new Ht;for(let[r,s,a]of[["position",this.p,3],["uv",this.uv,2],["aCol",this.c,3]])i.setAttribute(r,new Rt(s,a));return i.setIndex(this.idx),i.computeVertexNormals(),Rn(e,i,li("void main(){"+n+"}",{side:qt},{},"vCol=aCol;","attribute vec3 aCol;varying vec3 vCol;"))}},fa="#58e9ff",Ro="#ff5629",Uy="#ddffff",da="#101928",xm="#233347";function Ny(t){let e=new nn,n=new nn;function i(r,s,a,o,l,c){let h=l+120,f=Hn(["#091629","#172439","#1c3249","#0d1928","#121a2d"][c]),d=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,m])=>new ie(r+u*a*.5,l,s+m*o*.5));for(let u=0;u<4;u++){let m=d[u],x=d[(u+1)%4],g=p=>new ie(p.x,-120,p.z);e.quad(g(m),g(x),x,m,f.clone().multiplyScalar(u%2?.76:1.13),u%2?o:a,h)}if(n.quad(...d,xm),a>12&&l>5){let u=Vn()<.56?Ro:fa,m=(p,v)=>d[p].clone().add(new ie(0,v,0));if(Vn()<.68)for(let p of[0,2])n.box(m(p,-h*.5),m(p,-3),.54,.48,u);n.box(m(2,-1),m(3,-1),.26,.5,Uy);let x=new ie(r,l,s),g=x.clone();g.y+=Vn()*35+6,n.box(x,g,.72,.72,da),n.box(g,g.clone().add(new ie(0,1.6,0)),1,1,Ro)}}for(let r=0;r<1e3;r++){let s=Vn()*2160-1080,a=Vn()*2160-1080,o=Vn()*38+13,l=Vn()*35+13;if(Math.abs(s)<nt+46&&Math.abs(a)<nt+46)continue;let c=8+Math.pow(Vn(),3)*223;s>0&&a<0&&Math.abs(a/s+.55)<.235&&(c=Math.min(48,c*.22));let h=Math.floor(Vn()*5);i(s,a,o,l,c,h),c>60&&i(s+.09*o,a,o*.67,l*.82,c+Vn()*39,h)}for(let r=0;r<650;r++)i(1500*Vn()-750,1500*Vn()-750,17+Vn()*30,22+Vn()*24,-28-Vn()*64,0);e.build(t,`
  vec2 p=st*vec2(.57,.84);vec2 id=floor(p);float n=hash(id);vec2 f=fract(p);
  float col=hash(vec2(id.x,13.));float panel=hash(floor(p/vec2(3.,16.)));
  float win=step(.24,f.y)*step(.26,f.x)*step(.67,n)*step(.46,panel);
  vec3 c=vCol*(.65+.5*col+step(.84,f.y)*.25+panel*.4)+vec3(.018,.04,.055)*step(.94,f.x);
  c+=mix(vec3(.21,.66,.9),vec3(1.,.55,.29),step(.74,panel))*win*col;
  c+=vec3(.27,.53,.74)*step(.985,col)*step(.49,panel);
  c+=.34*vec3(1.,.41,.2)*pow(max(0.,dot(normalize(wp-cameraPosition),sun)),14.)*col;
  gl_FragColor=vec4(mist(c),1.);`);for(let r=0;r<5;r++){let s=727+r*51;for(let a=0;a<128;a++){let o=(l,c,h)=>new ie((s+c)*Math.cos(xi*l/128),92+r*14+Math.sin(l*xi/128+r)*68+h,(s+c)*Math.sin(xi*l/128));n.box(o(a,0,0),o(a+1,0,0),11,3.8,da),n.box(o(a,-5.7,1),o(a+1,-5.7,1),.6,.9,r%2?fa:Ro),a%8||n.box(o(a,0,-200),o(a,0,-2),5,7,da)}}n.build(t)}var YA=`
float stripe(float x,float w){float f=max(fwidth(x)*.68,.0002);return 1.-smoothstep(w-f,w+f,abs(x));}
float grid(float x,float scale,float width){return stripe((fract(x/scale+.5)-.5)*scale,width);}
`;function ZA(t,e){let n=e===0,i=n?54:nt*2,r=new ti(i,i).rotateX(-Math.PI/2),s={value:null},a={value:new $e},o=li(YA+`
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
 `,{side:qt},{reflection:s,size:a});return{obj:Rn(t,r,o),rt:s,res:a}}var KA={Groove:["#04070b",.025],Ceramic:["#f5f2e9",.44],Livery:["#f42",.38],Carbon:["#161e2d",.29],Rubber:["#141622",.08],Titanium:["#53606c",.66],Alloy:["#bdc9cd",.65],Leather:["#333746",.13],Glass:["#0e2036",.81],Visor:["#fa4516",.97],Arc:["#ff5016",-1],Beam:["#cfffff",-1],Core:["#fff0ae",-1],Tail:["#ff2411",-1]},Io={};function Dy(t){if(Io[t])return Io[t];let e=[Ry,by,Cy,Py,Iy][t],n=new Ht,i=0,r=Object.entries(e).map(([l,c])=>{let[h,f]=l.split("_"),[d,u]=KA[h],m=Hn(d),x=c instanceof Int16Array?c:new Int16Array(Uint8Array.from(atob(c),g=>g.charCodeAt(0)).buffer);return i+=x.length/6,[x,[m.r,m.g,m.b,u,+(h==="Livery"||h==="Arc"||h==="Visor"),+(h==="Tail"),f==="front"?1:f==="rear"?-1:0]]}),s=new Float32Array(i*13),a=0;for(let[l,c]of r)for(let h=0;h<l.length;h+=6){for(let f=0;f<6;f++)s[a++]=l[h+f]/12e3;for(let f=0;f<7;f++)s[a++]=c[f]}let o=new Wa(s,13);for(let[l,c]of["position","normal","aCol","props","wheel"].entries())n.setAttribute(c,new Us(o,l===4?1:3,l*3));return n.boundingSphere=new mi(new ie(0,1,0),2.52),Io[t]=n,n}function vm(t,e){let n=new gn;t.add(n);let i=e?{value:Hn(Lr[e])}:Vi,r=li(`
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
 `,{},{livery:i,spill:{value:new it(0)},source:{value:new ie},brake:e?{value:0}:vf,distanceRolled:{value:0}},`
 vec3 pos=position,n=normal;
 loc=pos;vCol=aCol;fp=props;
 if(abs(wheel)>.5){
   vec2 axle=wheel>0.?vec2(.586,-1.24):vec2(.655,1.22);
   float a=-distanceRolled/axle.x;
   mat2 rot=mat2(cos(a),sin(a),-sin(a),cos(a));
   pos.yz=rot*(pos.yz-axle)+axle;n.yz=rot*n.yz;
 }
 wp=(modelMatrix*vec4(pos,1)).xyz;vn=mat3(modelMatrix)*n;
 `,"uniform float distanceRolled;attribute float wheel;attribute vec3 aCol;attribute vec3 props;varying vec3 vCol,fp,loc;"),s=Rn(n,Dy(e?0:3),r);s.userData.lod=l=>{s.geometry=Dy(l)};let a=Rn(n,new ti(3.2,5.3).rotateX(-Math.PI/2),li("void main(){float a=length((st-.5)*2.);gl_FragColor=vec4(.001,.003,.012,.94*(1.-smoothstep(.31,1.,a)));}",{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}));a.position.y=.036;let o=[];if(!Io.glow){let l=document.createElement("canvas");l.width=l.height=128;let c=l.getContext("2d"),h=c.createRadialGradient(64,64,0,64,64,64);for(let[f,d]of[[0,1],[.06,.68],[.18,.27],[.5,.064],[1,0]])h.addColorStop(f,"rgba(255,255,255,"+d+")");c.fillStyle=h,c.fillRect(0,0,128,128),Io.glow=new Cr(l)}for(let l of[-1,1]){let c=new rs(new Ar({map:Io.glow,color:16721928,depthWrite:!1,transparent:!0,blending:ii}));c.position.set(l*.265,1.495,1.85),c.scale.set(1.52,.68,1),s.add(c),o.push(c)}return{group:n,body:s,shadow:a,lights:o}}function _s(t,e,n,i,r,s,a="#ff5524"){let o=document.createElement("canvas");o.width=1024,o.height=128;let l=o.getContext("2d");l.fillStyle="#080e1a",l.fillRect(0,0,1024,128),l.font="italic 1000 88px Arial",l.textAlign="center",l.fillStyle="#f9ffff",l.fillText(n,512,96,675);for(let d of[-1,1])for(let u=0;u<4;u++)l.fillStyle=u===3?"white":a,l.setTransform(1,0,-.35,1,51,0),l.fillRect(d<0?u*32:856+u*32,0,18,128);let c=new Cr(o);c.colorSpace=ln,c.anisotropy=4;let h=Rn(t,new ti(i,r),new Er({map:c,side:Pi}));h.position.copy(vh(e,0,s)),h.quaternion.setFromRotationMatrix(new Dt().makeBasis(e.r,e.u,e.f.clone().negate()));let f=h.clone();f.rotateY(Math.PI),t.add(f)}function Fy(t){let e=new nn,n=new nn,i=new nn;for(let r=0;r<4;r++){let s=r*xi/4,a=new ie(Math.sin(s),0,-Math.cos(s)),o=new ie(Math.cos(s),0,Math.sin(s)),l=new ie(0,1,0),c={p:a.clone().multiplyScalar(156),f:a,r:o,u:l},h=(f,d,u=0)=>vh(c,f,d,u);for(let f=0;f<3;f++){let d=8+14*f,u=1+7*f;n.quad(h(-156-d,u,d),h(156+d,u,d),h(168+d,u+6,d+12),h(-168-d,u+6,d+12),"#20315a",130+f*24,9),e.box(h(-156-d,u,d),h(156+d,u,d),1,1.3,da),e.box(h(-156-d,u+.68,d),h(156+d,u+.68,d),.7,.32,f%2?"#8766ff":fa)}for(let f=-8;f<=8;f++){let d=f*15,u=33+10*Math.cos(f*.76),m=f%4?"#9b69f5":Uy;e.box(h(d,16,45),h(d*.93,u,38),3.7,2.4,da),e.box(h(d,16,43),h(d*.93,u,36),1.2,.7,m),f%2===0&&e.box(h(d*.93,u,38),h(d*.156,u+2,29),3.4,.74,fa)}i.quad(h(-156,.08),h(156,.08),h(156,5.6),h(-156,5.6),fa,312,5.6)}n.build(t,`
  vec2 q=st*vec2(2.,2.);
  float n=hash(floor(q));
  float point=1.-smoothstep(.07,.38,length(fract(q)-.5));
  vec3 c=mix(vec3(.39,.75,.98),vec3(1.,.51,.34),step(.74,n));
  gl_FragColor=vec4(mist(vCol*.41+c*step(.38,n)*point*(.75+.3*sin(time*4.+n*20.))),1.);`),i.build(t,`
  float k=fract((st.x-st.y*.5)*.24+time*.4);
  vec3 c=mix(vec3(.07,.14,.27),vec3(.21,.5,.75),step(.94,k)*.62+exp(-st.y));
  gl_FragColor=vec4(mist(c),1.);`);for(let r=0;r<4;r++){let s=r*xi/4,a=new ie(Math.sin(s),0,-Math.cos(s)),o=new ie(Math.cos(s),0,Math.sin(s)),l=new ie(0,1,0),c={p:a.clone().multiplyScalar(156),f:a,r:o,u:l},h=(f,d,u=0)=>vh(c,f,d,u);for(let f of[0,2.8,5.6])e.box(h(-156,f),h(156,f),.3,.14,f===0?Ro:fa);for(let f=-156;f<=156;f+=8)e.box(h(f,0,.7),h(f,6,.7),.74,1,da),e.box(h(f,.1),h(f,5.6),.23,.23,Ro),f%32===0&&e.box(h(f,0,2.1),h(f,18,4),2,3,xm);_s(t,c,S("\u5206\u533A    /    0","ZONE    /    0")+(r+1),32,4,10)}e.build(t)}function Oy(t){let e=ZA(t,0),n=new nn;for(let i of[-1,1])n.box(new ie(12,.25,i*16),new ie(12,.25,-i*16),.32,.3,da),n.box(new ie(11.9,.45,i*16),new ie(11.9,.45,-i*16),.18,.06,fa);for(let i=-24;i<=24;i+=3)n.box(new ie(12,0,i),new ie(12,.62,i),.38,.21,xm),n.box(new ie(12,.58,i),new ie(12,.69,i),.38,.21,Ro);return n.build(t),e}var $A=`
float band(float x,float r){
  float aa=clamp(fwidth(x)*.63,.002,.22);
  return 1.-smoothstep(r-aa,r+aa,abs(x));
}
float repeatBand(float x,float span,float r){
  return band((fract(x/span+.5)-.5)*span,r);
}
void main(){
  float s=st.x*(3520./${Xn.toFixed(5)}),h=st.y;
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
}`,jA=t=>{let e=t*3520/Xn,n=(.5+.5*Math.cos(2*Math.PI*(e-772.5)/880))**3;return"#"+new it("#4ff1ff").lerp(new it("#ac80ff"),n).getHexString()};function By(t){let e=[],n=[],i=[],r=[];for(let v=0;v<4;v++){for(let _=0;_<118;_++)r.push(v*En+_*2*Mt/118);for(let _=0;_<144;_++)r.push(v*En+2*Mt+_*no/144)}r.push(Xn);let s=Array.from({length:17},(v,_)=>_*qs/16);s.push(qs+yh-Tt);let a=s.length;for(let v=0;v<r.length;v++)for(let _=0;_<a;_++){let y=Lg(r[v],s[_]);e.push(y.x,y.y,y.z),n.push(r[v],s[_]);let M=v*a+_;v&&_&&i.push(M-a-1,M-a,M-1,M-1,M-a,M)}let o=new Ht;o.setAttribute("position",new Rt(e,3)),o.setAttribute("uv",new Rt(n,2)),o.setIndex(i),o.computeVertexNormals();let l=o.getAttribute("normal"),c=(r.length-1)*a;for(let v=0;v<a;v++){let _=new ie().fromBufferAttribute(l,v).add(new ie().fromBufferAttribute(l,c+v));_.normalize(),l.setXYZ(v,_.x,_.y,_.z),l.setXYZ(c+v,_.x,_.y,_.z)}Rn(t,o,li($A,{side:qt}));let h=new nn,f=new nn,d=new nn,u=(v,_,y=0)=>{let M=Bt(v);return new ie(M.x-M.dx*y,_,M.z-M.dz*y)},m="#0b192c",x="#4ff1ff",g="#ff6630",p="#bffaff";for(let v=0;v<384;v++){let _=v*Xn/384,y=(v+1)*Xn/384,M=jA((_+y)/2);h.box(u(_,20.36,1),u(y,20.36,1),2.1,.79,m),f.box(u(_,20.13),u(y,20.13),.18,.19,M);for(let E=0;E<2;E++){let A=3+E*11,C=20.1+E*6;d.quad(u(_,C,A),u(y,C,A),u(y,C+5,A+10),u(_,C+5,A+10),M,7,5),h.quad(u(_,C+5,A+10),u(y,C+5,A+10),u(y,C+6,A+10),u(_,C+6,A+10),m),f.box(u(_,C+5.25,A+10),u(y,C+5.25,A+10),.3,.23,v%8===0?p:M)}if(v%4===0&&(h.box(u(_,20,2),u(_,32.4,24),1.2,.53,m),f.box(u(_,20.5,2),u(_,32.9,24),.2,.14,v%16?M:g)),v%16===0){h.box(u(_,29,25),u(_,39,14),1.9,1.3,m),h.box(u(_-11,39,14),u(_+11,39,14),2.6,.89,m);for(let E=-2;E<3;E++)f.box(u(_-1.7+E*4,38.52,13),u(_+1.7+E*4,38.52,13),.53,.39,p)}}for(let v=0;v<4;v++){let _=v*En+2*Mt+no*.5,y=Bt(_);_s(t,{p:u(_,0,8),u:new ie(0,1,0),r:new ie(y.dz,0,-y.dx),f:new ie(-y.dx,0,-y.dz)},S("\u5F2F\u9053   /   0","ARC   /   0")+(v+1),32,4,26.8,v%2?g:x)}h.build(t),f.build(t,"gl_FragColor=vec4(mist(vCol*1.4),1.);"),d.build(t,`
   vec2 tile=st*vec2(1.7,1.5);
   float n=hash(floor(tile)+floor(wp.xz*.08));
   float dots=step(.49,n)*(1.-smoothstep(.26,.42,length(fract(tile)-.5)));
   vec3 tint=mix(vCol,vec3(1.,.38,.14),step(.8,n));
   gl_FragColor=vec4(mist(vec3(.016,.04,.081)+tint*dots*(.5+.25*sin(time*2.+n*28.))),1.);
 `)}var Ms=156;var JA="#1b3555",Vy="#82faff";var QA="#ff9f3c";function Hy(t){let e=new nn,n=new nn;for(let i=0;i<4;i++){let r=i*Math.PI/2,s=Math.cos(r),a=Math.sin(r),o=(l,c,h=0)=>new ie(s*(Ms+h)+a*l,c,a*(Ms+h)-s*l);e.quad(o(-Ms,0,-.1),o(Ms,0,-.1),o(Ms,13,-.1),o(-Ms,13,-.1),JA,312,13);for(let l of[.1,1.15,8.5,12.85])n.box(o(-Ms,l,-.14),o(Ms,l,-.14),.12,.14,l===8.5?Vy:QA);for(let l=-144;l<=144;l+=12)n.box(o(l,11.86,-.15),o(l+5.9,11.86,-.15),.13,.14,Vy)}e.build(t,`
   vec2 f=abs(fract(st*vec2(.16667,.5))-.5);
   vec3 c=vec3(.017,.041,.087)+vCol*(.12+step(.48,max(f.x,f.y))*.55);
   float y=abs(st.y-5.);float stripes=step(.73,fract((st.x-y*.86)/6.0))*step(y,2.4);
   float energy=exp(-abs(fract(st.x*.024-time*.6)-.5)*7.);
   c+=vec3(.16,.88,.97)*stripes*(.28+energy*.68);
   c+=vec3(1.,.32,.04)*step(.84,fract(st.x*.62+st.y*.62))*step(9.2,st.y)*step(st.y,10.);
   c+=vec3(.16,.74,.92)*.26*exp(-abs(st.y-1.6));
   gl_FragColor=vec4(mist(c),1.);`),n.build(t,"gl_FragColor=vec4(mist(vCol*1.35),1.);")}function Gy(t){let e=[],n=new ie(0,0,1),i=0,r=new ti(2,2);for(let s=0;s<14;s++){let a=new xn({transparent:!0,blending:ii,side:qt,depthWrite:!1,uniforms:{phase:{value:0},ink:{value:new it}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform vec3 ink;uniform float phase;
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
    }`}),o=new en(r,a);o.renderOrder=10,o.visible=!1,o.frustumCulled=!1,t.add(o),e.push(o)}return{fire(s,a,o){if(!s.spark)return;let l=e[i++%e.length],c=s.impactDir||s.r;l.position.copy(s.spark).addScaledVector(c,.075),l.quaternion.setFromUnitVectors(n,c),l.scale.setScalar(a>80?6.2:a>=30?3.7:1.55),l.duration=a>80?.57:a>=30?.37:.25,l.visible=!0,l.material.uniforms.phase.value=.001,l.material.uniforms.ink.value.copy(o)},update(s){for(let a of e)if(a.visible){let o=a.material.uniforms.phase;o.value+=s/a.duration,o.value>=1&&(a.visible=!1)}},reset(){for(let s of e)s.visible=!1}}}function Wy(t){let e=document.createElement("canvas");e.width=128,e.height=64;let n=e.getContext("2d");n.shadowColor="#ff9633",n.shadowBlur=6,n.fillStyle="#ffdc78";for(let a of[0,1])n.beginPath(),n.moveTo(29,9+16*a),n.lineTo(64,21+16*a),n.lineTo(99,9+16*a),n.lineTo(99,20+16*a),n.lineTo(64,34+16*a),n.lineTo(29,20+16*a),n.fill();let i=new Cr(e);i.colorSpace=ln;let r=Array.from({length:3},()=>{let a=new rs(new Ar({map:i,depthWrite:!1,transparent:!0}));return a.visible=!1,t.add(a),a.renderOrder=6,a}),s=["#ffffff","#c4ff63","#52fff2"].map(a=>{let o=document.createElement("canvas");o.width=o.height=96;let l=o.getContext("2d");l.lineWidth=7,l.lineJoin="round",l.strokeStyle="#071529",l.fillStyle=a,l.beginPath(),l.moveTo(11,14),l.lineTo(85,14),l.lineTo(48,77),l.closePath(),l.stroke(),l.fill();let c=new Cr(o);c.colorSpace=ln;let h=new rs(new Ar({map:c,transparent:!0,depthWrite:!1,depthTest:!1}));return h.renderOrder=18,t.add(h),h});return a=>{let o=gs(a),l=s[2];if(l.visible=!!o,o){let h=a.overview?c(a.eyeHeight||86):Math.max(1.3,o.p.distanceTo(a.me.p)*.038);l.scale.setScalar(h),l.position.copy(o.p),a.overview?l.position.z-=h:l.position.y+=2.8+h*.65}for(let h=0;h<2;h++){let f=s[h],d=h?a.focus.squad?.runner:a.focus;if(f.visible=!!(a.overview&&d?.alive&&(!h||d!==a.focus&&d.shortcut)),!f.visible)continue;let u=c(a.eyeHeight||86);f.scale.setScalar(u),f.position.copy(d.p),f.position.y+=1,f.position.z-=u*.94}function c(h){return Math.max(2.4,Math.min(18,h*.036))}for(let h=0;h<r.length;h++){let f=r[h],d=a.elites?.[h];if(f.visible=!!(!a.overview&&d?.alive&&d!==a.focus&&d!==o),!f.visible)continue;let u=d.p.distanceTo(a.focus.p),m=Math.min(8,1.65+u*.065);f.position.copy(d.p).addScaledVector(d.u,2.78+m*.16),f.scale.set(m,.5*m,1),f.material.opacity=Math.max(.15,Math.min(1,1.8-u/132))}}}function Xy(t){let e=Gy(t),n=920,i=new ll(new xl(1),new Er({transparent:!0,blending:ii,depthWrite:!1}),n);i.frustumCulled=!1,i.count=0,i.renderOrder=8,t.add(i);let r=new Ln,s=new it,a=new ie(0,0,1),o=new ie,l=[];function c(f,d){let u=d>80,m=f.team?Hn(f.dye):Vi.value;e.fire(f,d,m);for(let x=0;x<d*(u?2:1);x++){let g=Math.random()>.4,p=f.spark?f.spark.clone():f.p.clone().addScaledVector(f.u,.9);u&&!f.spark&&p.addScaledVector(f.f,(Math.random()-.5)*2.85).addScaledVector(f.u,Math.random()-.55);let v=new ie(Math.random()-.5,Math.random()-(u?.38:.05),Math.random()-.5);v.multiplyScalar((u?38:14)*(.25+.75*Math.random())).addScaledVector(f.f,Math.min(4,f.speed*.13)),f.impactDir&&v.addScaledVector(f.impactDir,Math.random()*(u?20:8)),d<26&&v.addScaledVector(f.f,-f.speed*(.22+.48*Math.random()));let _=(.6+Math.random())*(u?1:.4),y=(u?.32:.12)+Math.random()*(u?.68:.22);l.push({p,v,life:y,time:y,paint:Math.random()>.68?new it(1,.72,.28):m.clone(),size:_,line:g,j:x})}}function h(f){e.update(f),l=l.filter(d=>d.life>0).slice(-n),i.count=l.length;for(let d=0;d<l.length;d++){let u=l[d],m=te(u.life*3,0,1),x=u.time-u.life;u.p.addScaledVector(u.v,f),u.v.y-=f*18,u.v.multiplyScalar(Math.exp(-f*1.25)),u.life-=f,r.position.copy(u.p),u.line?(r.quaternion.setFromUnitVectors(a,o.copy(u.v).normalize()),r.scale.set(.023,.018,.025*u.v.length()+.045)):(r.rotation.set(u.j+x*9,.74*u.j+x*17,u.j),r.scale.set(.086,.048,.155)),r.scale.multiplyScalar(u.size*m),r.updateMatrix(),i.setMatrixAt(d,r.matrix),s.copy(u.paint).lerp(new it(1,.85,.58),Math.exp(-x*17)).multiplyScalar(m),i.setColorAt(d,s)}l.length&&(i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0)}return{draw:h,burst:c,reset(){e.reset(),l=[],i.count=0}}}var eC=`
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
 }`;function qy(t,e){let n={neon:e?{value:Hn(Lr[e])}:Vi,headD:{value:0},impactPoint:{value:new ie},ripple:{value:0},force:{value:1},tailD:{value:0},owner:{value:e?0:1}},i=new pi,r=new mi,s=[];for(let a of[0,1,2]){let o=a===0?4:a===1?6:3,l=new Ht,c=new Qt(new Float32Array(o*880*3),3),h=new Qt(new Float32Array(o*880*2),2),f=[];for(let m=0;m<879;m++)for(let x=0;x<o-1;x++){if(a===1&&x===2)continue;let g=m*o+x,p=g+o;f.push(g,g+1,p,p,g+1,p+1)}l.setIndex(f),l.setAttribute("position",c),l.setAttribute("uv",h);let d=li(eC,{side:qt,transparent:!0,depthWrite:!1,forceSinglePass:!0,blending:a?ii:Sr},{...n,kind:{value:a}}),u=Rn(t,l,d);l.boundingSphere=r,c.setUsage(hh),h.setUsage(hh),u.renderOrder=a===0?4:5,s.push({g:l,pts:c,uv:h,o:u,stride:f.length/879,k:0})}return(a,o,l)=>{n.owner.value=+(o===a),e&&l&&n.neon.value.copy(l);let c=a.trail,h=c.length;for(let u of s)u.o.visible=h>1,u.k=0;if(h<2)return;let f=c[h-1],d=h;n.ripple.value=a.flare?a.flare.remaining:0,n.force.value=a.flare?.power||1,a.flare&&n.impactPoint.value.copy(a.flare.at),n.headD.value=f.d,n.tailD.value=c[0].d,i.makeEmpty();for(let u=0;u<d;u++){let w=function(k,U,N,V){let O=s[k],D=O.k++;E?O.pts.setXYZ(D,m.x+E.x*U+A.x*V,m.y+E.y*U+A.y*V,m.z+E.z*U+A.z*V):O.pts.setXYZ(D,m.x+y*V,m.y+U,m.z+M*V),O.uv.setXY(D,C,N)},m=u===d-1?f:c[u],x=c[Math.max(0,u-1)],g=u>=d-2?f:c[u+1];i.expandByPoint(m);let p=g.x-x.x,v=g.z-x.z,_=Math.hypot(p,v)||1,y=-v/_,M=p/_,E=m.normal,A=E?new ie(p,g.y-x.y,v).cross(E).normalize():null,C=m.d,T=Math.min(m.cap??It,It*Qi(n.headD.value-C));w(0,.034,0,-.037),w(0,T,1,-.037),w(0,T,1,.037),w(0,.034,0,.037);for(let k of[0,T])w(1,k-.56,-1,0),w(1,k,0,0),w(1,k+.56,1,0);for(let k of[-1,0,1])w(2,.061,k,k*2.7)}i.getBoundingSphere(r),r.radius+=It+1;for(let u of s)u.g.setDrawRange(0,(d-1)*u.stride),u.pts.clearUpdateRanges(),u.uv.clearUpdateRanges(),u.pts.addUpdateRange(0,u.k*3),u.uv.addUpdateRange(0,u.k*2),u.pts.needsUpdate=u.uv.needsUpdate=!0}}function Yy(t,e,n,i,r,s){function a({x0:u,x1:m,z0:x,z1:g}){return[[u,x],[m,x],[m,g],[u,g]].map(([p,v])=>new $e(p,v))}let o=a(e),l=e.cuts.map(a),c=new Ht,h=gl.triangulateShape(o,l),f=[...o,...l.flat()];c.setAttribute("position",new Rt(f.flatMap(u=>[u.x,0,u.y]),3)),c.setAttribute("uv",new Rt(f.flatMap(u=>[u.x,u.y]),2)),c.setAttribute("surface",new Rt(new Float32Array(f.length*3),3)),c.setIndex(h.flat()),c.computeVertexNormals();let d=Rn(t,c,n);for(let[u,m]of l.entries()){let x=e.cuts[u].shaft?"#ff647c":"#ffaf39";for(let g=0;g<4;g++){let p=m[g],v=m[(g+1)%4],_=(y,M)=>new ie(y.x,M,y.y);if(i.quad(_(p,0),_(v,0),_(v,-1.15),_(p,-1.15),"#12233d"),r.box(_(p,-.88),_(v,-.88),.17,.16,"#55f9ff"),p.distanceTo(v)>35){r.box(_(p,.03),_(v,.03),.36,.06,x);let y=Math.floor(p.distanceTo(v)/5);for(let M=0;M<y;M++)r.box(_(p.clone().lerp(v,M/y),-.29),_(p.clone().lerp(v,(M+.62)/y),-.29),.25,.25,x)}}}for(let u=0;u<4;u++){let m=(g,p,v)=>{let[_,y]=Yn(u,g,p);return new ie(_,v,y)},x={p:m(-42,-168,0),f:m(0,-1,0),r:m(1,0,0),u:new ie(0,1,0)};_s(t,x,S("\u98DE\u964D  /  ","DIVE  /  ")+"0"+(u+1),24,3,11,"#ff5773");for(let g of[-1,1])for(let p=0;p<4;p++){let v=-42+g*(31+p*6);for(let _ of[-1,1]){let y=-168+_*21;r.box(m(v,y,.055),m(v+g*3,y+_*4,.055),.48,.06,"#ff688a")}}for(let g of[120,392]){let p=g===120?"#ff8b38":"#4ee6ff",v=(y,M,E=0)=>m(y,-g+E,M),_=Math.round(g/12);for(let y=0;y<_;y++){let M=-g+2*g*y/_,E=M+2*g/_;i.box(v(M,-1.2),v(E,-1.2),6.6,1.9,"#122440"),i.box(v(M,-2.36),v(E,-2.36),4.8,.52,"#28435e");for(let A of[-1,1])r.box(v(M,-1.78,A*3.34),v(E,-1.78,A*3.34),.22,.21,p),r.box(v(M+1,-2.68,A*1.8),v(E-1,-2.68,A*1.8),.34,.1,p);for(let A=0;A<3;A++)r.box(v(M+A*1.2,-2.68,-1),v(M+A*1.2+.65,-2.68,1),.45,.1,"#d7faff")}}}for(let u=0;u<320;u++){let m=(x,g)=>{let p=Bt(Xn*x/320);return new ie(p.x+p.dx*Tt,g,p.z+p.dz*Tt)};i.quad(m(u,s),m(u+1,s),m(u+1,0),m(u,0),"#0a142f");for(let x of[s+1.6,-2])r.box(m(u,x),m(u+1,x),.24,.2,"#ff9348");r.box(m(u,s+3),m(u,-4),.25,.42,u%4?"#225789":"#64fff3")}return d}var Zy="#32eeff",yf="#e1ffff",Ky="#ff814b",Po="#080f21",_f="#2b4965",ym="if(wp.y>filmY)discard;",tC=`
 uniform sampler2D reflection;uniform vec2 size;
 uniform float floors; uniform float activeY; uniform vec3 rim; uniform float veil;
 float stroke(float x,float w){float f=max(fwidth(x)*.63,.0005);return 1.-smoothstep(w-f,w+f,abs(x));}
 float grid(float x,float span,float w){return stroke((fract(x/span+.5)-.5)*span,w);}
 // Distance along the outer wall, continuous round the whole loop and
 // scaled to 3520 so every rim pattern repeats a whole number of times.
 float loopS(vec2 p){
   float H=${Mt.toFixed(1)},C=${zt.toFixed(1)},S=${En.toFixed(4)},s;
   if(abs(p.x)>H&&abs(p.y)>H){
     float a=atan(p.x-sign(p.x)*H,sign(p.y)*H-p.y);
     if(a<0.)a+=6.2831853;
     float q=floor(a/1.5707963);
     s=q*S+2.*H+(a-q*1.5707963)*C;
   }else if(abs(p.x)>abs(p.y))s=p.x>0.?S+H+p.y:3.*S+H-p.y;
   else s=p.y>0.?2.*S+H-p.x:H+p.x;
   return mod(s,${Xn.toFixed(4)})*(3520./${Xn.toFixed(4)});
 }
 void main(){
   ${ym}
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
      float under=step(box,${kr.toFixed(1)});
      col*=1.-.32*under;
      col+=violet*(.55*stroke(box-${kr.toFixed(1)},.1)+.16*exp(-abs(box-${kr.toFixed(1)})*.5));
      }
      if(floors>.5){
      float deck=step(${ji.inner.toFixed(1)},box)*step(box,${ji.outer.toFixed(1)});
      col*=1.-.26*deck;
      col+=mint*(.42*stroke(box-${ji.outer.toFixed(1)},.1)+.42*stroke(box-${ji.inner.toFixed(1)},.1));
      // Landing zones under the drop shafts, so riders below see where
      // attackers can fall through.
      if(floors>1.5){
      float zone=0.;
      for(int k=0;k<4;k++){
        vec2 l=k==0?p:k==1?vec2(p.y,-p.x):k==2?-p:vec2(-p.y,p.x);
        vec2 c=vec2(${((un.x0+un.x1)/2).toFixed(1)},${(-(un.near+un.far)/2).toFixed(1)});
        vec2 hs=vec2(${((un.x1-un.x0)/2).toFixed(1)},${((un.far-un.near)/2).toFixed(1)});
        vec2 d=abs(l-c)-hs;
        zone=max(zone,1.-smoothstep(0.,1.,length(max(d,0.))+min(max(d.x,d.y),0.)+.5));
        col+=lime*(.6*stroke(max(d.x,d.y),.12)+.2*stroke(max(d.x,d.y)+3.,.06));
      }
      float core=box-${Ys.toFixed(1)};
      zone=max(zone,step(core,0.));
      col+=lime*(.6*stroke(core,.12)+.2*stroke(core+3.,.06));
      col+=lime*zone*(.05+.08*grid(box+lo-time*4.,8.,.6));
      }else{
        float laneMark=abs(box-243.);
        col+=vec3(.98,.48,.06)*(.33*stroke(laneMark-32.,.14)+.15*grid(laneMark,16.,.08));
      }
      // Diagonal guides through the corners under the ring, towards the court.
      float diag=abs(ax-az)*.70710678;
      col+=lime*deck*step(${ji.inner.toFixed(1)},lo)*(.45*grid((ax+az)*.70710678-time*6.,14.,.5)*step(diag,14.)+.35*stroke(diag-15.,.07));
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
 }`;function _m(t,e=0){let n=Dn.get(e),i={value:null},r={value:new $e},s={value:0},a=li(tC,{side:qt},{floors:{value:n?.base<0?-1:n?.top??0},reflection:i,size:r,activeY:s,rim:{value:new ie(Mt,zt,e?Tt:0)}},"local=surface;","attribute vec3 surface;varying vec3 local;"),o=a.clone();o.uniforms={...a.uniforms,veil:{value:1}},a.uniforms.veil={value:0},Object.assign(o,{transparent:!0,depthWrite:!1});let l=new nn,c=new nn,h=new gn;t.add(h);let f;for(let x of e?n.depths:An){let y=function(U,N,V=0){if(x.road)return x.point(U,N,V);let O=x.x0+(g?N:U+p),D=x.z0+(g?U+p:N);return new ie(O,x.height(O,D)+V,D)};if(x.cuts){f=Yy(t,x,a,l,c,n.base);continue}let g=x.axis==="x"||!x.axis&&(x.code==="LINK"||x.code==="CROWN"),p=(g?x.z1-x.z0:x.x1-x.x0)/2,v=g?x.x1-x.x0:x.z1-x.z0;x.road&&(p=yn,v=x.b-x.a);let _=x.road?Math.ceil(v/(x.axis?2:6)):x.axis?Math.ceil(v):Math.ceil(v/6),M=x.road?3:x.code==="SUB"||x.code==="SINK"?4:Math.max(x.h,x.end)/(e?qn:13),E=M===3?"#bdff62":M===4?"#ff8b38":M===2?"#c298ff":"#25f6d8",A=[],C=[],T=[],w=[];for(let U=0;U<=_;U++){let N=v*U/_;for(let F of[-1,1])A.push(...y(p*F,N).toArray()),C.push(p*F,N),T.push(M,p,Math.sign(x.end-x.h));if(!U)continue;let V=U*2;if(w.push(V-2,V-1,V,V,V-1,V+1),M<=0&&!x.solid)continue;let O=v*(U-1)/_,D=e&&!x.road&&M>0,I=F=>M>0&&M<=3&&x.height(y(0,F).x,y(0,F).z)<(n?.base??0)+3.47?-3.5:-.72;for(let F of[-1,1]){let Z=(se,ae,ge=0)=>y((p+ge)*F,se,ae);l.quad(Z(O,0),Z(N,0),Z(N,I(N)),Z(O,I(O)),Po),l.quad(Z(O,-.69),Z(N,-.69),Z(N,-1.03,-1),Z(O,-1.03,-1),_f),c.quad(Z(O,-.055,.02),Z(N,-.055,.02),Z(N,-.21,.02),Z(O,-.21,.02),E),c.quad(Z(O,-.56,.02),Z(N,-.56,.02),Z(N,-.62,.02),Z(O,-.62,.02),yf),U%2===0&&l.box(Z(O,-.34,.04),Z((O+N)*.5,-.34,.04),.19,.13,_f),x.axis&&I(N)<-2&&c.box(Z(O,-1,.056),Z(N,-1,.056),.18,.18,Ky)}if(!D){l.quad(y(-p,O,-.75),y(p,O,-.75),y(p,N,-.75),y(-p,N,-.75),Po);for(let F of[-.72,.72]){let Z=p*F;l.box(y(Z,O,-.81),y(Z,N,-.81),.84,.39,_f),c.box(y(Z,O,-1.025),y(Z,N,-1.025),.24,.048,E)}U%(x.axis?6:1)===0&&l.box(y(1-p,N,-1.04),y(p-1,N,-1.04),.43,.2,Po)}}if(!x.road&&!x.axis&&M>0)for(let U of[0,v]){let N=U?1:-1,V=(O,D,I=0)=>y(O,U+N*I,D);l.quad(V(-p,0),V(p,0),V(p,-.72),V(-p,-.72),Po),l.quad(V(-p,-.69),V(p,-.69),V(p,-1.03,-1),V(-p,-1.03,-1),_f),c.quad(V(-p,-.055,.02),V(p,-.055,.02),V(p,-.21,.02),V(-p,-.21,.02),E),c.quad(V(-p,-.56,.02),V(p,-.56,.02),V(p,-.62,.02),V(-p,-.62,.02),yf)}let k=new Ht;for(let[U,N,V]of[["position",A,3],["uv",C,2],["surface",T,3]])k.setAttribute(U,new Rt(N,V));k.setIndex(w),k.computeVertexNormals(),Rn(h,k,e&&!x.road&&M>0?o:a)}if(e)for(let x of n.skyways){let g=x.heightAt(0)<x.heightAt(x.span)?1:-1;for(let p of[-1,1]){let v=p===1?0:x.span,_=x.heightAt(v),y=(A,C,T)=>x.point(v+p*A,C,_+T),M=new ie(x.dx*p,0,x.dz*p),E=new ie(-M.z,0,M.x);for(let A of[-1,1])c.box(y(-2,A*17.4,0),y(-2,A*17.4,6),.3,.3,"#baff43"),c.box(y(-2,A*17.4,6),y(-2,A*11,6),.26,.26,yf);if(p!==g){n.base<0&&_s(t,{p:y(-3,0,0),f:M,r:E,u:new ie(0,1,0)},S("\u5730\u4E0B  /  ","DOWN  /  ")+String(x.id).padStart(2,"0"),26,3.15,9,"#ffb545");continue}_s(t,{p:y(-3,0,0),f:M,r:E,u:new ie(0,1,0)},x.sign,26,3.15,10.8,"#bcff58");for(let A of[-1,1])for(let C=0;C<6;C++){let T=-6-C*5;c.box(y(T,A*16,.04),y(T-2,A*16,.04),.26,.04,"#baff43")}for(let A=0;A<5;A++){let C=-6-A*7;for(let T of[-1,1])c.box(y(C,0,.045),y(C-2,T*3,.045),.52,.045,"#c1ff63")}}}let d=new gn,u=new nn,m=new nn;t.add(d);for(let x=0;x<4;x++){let g=x*xi/4,p=(v,_,y)=>new ie(v*Math.cos(g)-y*Math.sin(g),_,v*Math.sin(g)+y*Math.cos(g));for(let v of[-1,1]){let _=(y,M,E)=>p(y*v,M,E+(e?nt-156:0));for(let y=0;y<4;y++){let M=54+y*26,E=45+24*Math.sin(y*1.1);l.box(_(M,-4,184),_(M-15,E,167),4.8,6,Po),c.box(_(M,.1,180),_(M-15,E,163),.66,.44,x%2?Zy:"#b386ff");for(let A=0;A<3;A++)c.box(_(M-16,E-A*1.23,163),_(M-14,E-A*1.23,163),.3,.52,yf)}}for(let v=0;v<90;v++){let M=function(C,T,w){return new ie(T*Math.cos(C),w,T*Math.sin(C))},_=v*xi/90,y=_+xi/90,E=86+x*12,A=76+7*x;u.box(M(_,E,A),M(y,E,A),3.7,1.3,Po),m.box(M(_,E,A-.73),M(y,E,A-.73),.41,.2,x%2?Zy:Ky)}}return u.build(d),m.build(d,"gl_FragColor=vec4(mist(vCol*1.23),1.);"),l.build(t,ym+"gl_FragColor=vec4(mist(vCol),1.);"),c.build(t,ym+"gl_FragColor=vec4(mist(vCol*1.23),1.);"),{rt:i,res:r,active:s,plates:h,roof:f,crown:d,cutY:pm,arena:!0,height:0}}function $y(){let t=new ie,e=new ie,n,i,r,s;function a(o){let l=o.focus||o.me,c=o.time-i,h=n!==l||c<0||c>.25;s=h?l.speed:Pr(s,l.speed,9,c);let f=te(o.classic?(s-33)/9:(s-45)/12,0,1),d=f*f*(3-2*f);if(h)t.copy(l.f),e.copy(l.u),r=d;else if(c>0){let u=te((l.speed-36)/21,0,1),m=te((1-t.dot(l.f))*14,0,1);t.lerp(l.f,1-Math.exp(-c*(12+6*u+12*m))).normalize();let x=t.dot(l.f);x<Math.cos(.28)&&(t.addScaledVector(l.f,-x).setLength(Math.sin(.28)),t.addScaledVector(l.f,Math.cos(.28)).normalize()),e.lerp(l.u,1-Math.exp(-c*(7+4*u))).normalize(),r=Pr(r,d,6,c)}return n=l,i=o.time,r}return{forward:t,up:e,track:a,get speed(){return s}}}function jy(t){let e=(p=!0)=>new di(1,1,{depthBuffer:p}),n=new zs,i=new qa(-1,1,1,-1,0,1),r=e(),s=e(!1),a=e(!1),o=e(),l=new en(new ti(2,2));l.frustumCulled=!1,n.add(l);let c=p=>new xn({vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",depthTest:!1,depthWrite:!1,uniforms:{src:{value:r.texture},glow:{value:s.texture},delta:{value:new $e},boost:{value:0},hit:{value:0},time:{value:0}},fragmentShader:"varying vec2 v;uniform sampler2D src,glow;uniform vec2 delta;uniform float boost,hit,time; void main(){"+p+"}"}),h=c(`
 vec3 c=vec3(0.);
 for(int i=0;i<4;i++){vec2 p=v+(vec2(float(i/2),float(i%2))-.5)*delta*1.6;
 vec3 k=texture2D(src,p).rgb;c+=k*smoothstep(.72,1.,max(max(k.x,k.y),k.z))*.25;}
 gl_FragColor=vec4(c,1.);`),f=c(`
 vec3 c=texture2D(src,v).rgb*.2;
 for(int i=1;i<=4;i++){float d=float(i)*1.6; c+=(texture2D(src,v+delta*d).rgb+texture2D(src,v-delta*d).rgb)*(.2-.04*float(i));}
 gl_FragColor=vec4(c,1.);`),d=c(`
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
 gl_FragColor=vec4(c,1.);`);function u(p,v,_,y,M){l.material=p,p.uniforms.src.value=_.texture,p.uniforms.delta.value.set(y,M),t.setRenderTarget(v),t.render(n,i)}function m(p,v,_=2){t.setSize(p,v,!1),r.samples!==_&&r.dispose(),r.samples=_,r.setSize(p,v),o.setSize(Math.ceil(p*.4),Math.ceil(v*.4)),s.setSize(Math.ceil(p/3),Math.ceil(v/3)),a.setSize(s.width,s.height)}let x=new cn;function g(p,v,_,y,M,E){if(_){x.copy(v),x.view&&(x.view.offsetY*=-1),x.updateProjectionMatrix(),x.position.y=(_.height||0)*2-x.position.y,x.up.set(-v.up.x,v.up.y,-v.up.z);let A=v.getWorldDirection(new X);A.y*=-1,x.lookAt(x.position.clone().add(A)),_.rt.value=null,_.arena?(_.cutY.value=_.height+.06,_.plates.visible=!1):_.obj.visible=!1,t.setRenderTarget(o),t.render(p,x),_.arena?(_.cutY.value=-2e3,_.plates.visible=!0):_.obj.visible=!0,_.rt.value=o.texture,_.res.value.set(r.width,r.height)}t.setRenderTarget(r),t.render(p,v),u(h,s,r,1/r.width,1/r.height),u(f,a,s,1/s.width,0),u(f,s,a,0,1/s.height);for(let[A,C]of Object.entries({time:y,boost:M,hit:E}))d.uniforms[A].value=C;u(d,null,r,0,0)}return{resize:m,draw:g}}function nC(t){let e=[-1,1].map(n=>{let i=new Ht,r=new Qt(new Float32Array(144),3),s=[],a=[];for(let c=0;c<24;c++){s.push(c/23,0,c/23,1);let h=c*2;c&&a.push(h-2,h-1,h,h,h-1,h+1)}i.setAttribute("position",r),i.setAttribute("uv",new Rt(s,2)),i.setIndex(a);let o=li(`
   uniform float intensity, streak; uniform vec3 accent;
   void main(){
    float x=abs(st.y-.5)*2.;
    float core=1.-smoothstep(.0,.16,x);
    float fall=(1.-smoothstep(.32,1.,st.x));
    vec3 col=paint*1.1+vec3(.69,.46,.24)*core;
    float pulse=pow(.5+.5*cos(st.x*(13.+streak*4.)-time*12.),5.);
    col=mix(col,accent*(1.15+.65*pulse),min(.82,streak*.24)*smoothstep(.0,.4,st.x));
    gl_FragColor=vec4(col,fall*(.92*core+.75*exp(-x*3.))*(.63+intensity*.36));}
  `,{side:qt,transparent:!0,depthWrite:!1,blending:ii,forceSinglePass:!0},{intensity:{value:0},streak:{value:0},accent:{value:Hn("#ffffff")}}),l=Rn(t,i,o);return l.frustumCulled=!1,(c,h,f)=>{if(l.visible=c.speed>6&&c.alive,!l.visible)return;o.uniforms.intensity.value=h,o.uniforms.streak.value=f?.tier??0,f&&o.uniforms.accent.value.set(f.color).convertLinearToSRGB();let d=Math.cos(c.lean),u=Math.sin(c.lean);for(let m=0;m<24;m++){let x=m/23,g=x*(3.25+h*2.35),p=n*.298*d+1.49*u,v=1.49*d-n*.298*u,_=c.p.clone().addScaledVector(c.r,p+n*g*.058-c.turn*g*g*.016).addScaledVector(c.u,v-.113*g).addScaledVector(c.f,-1.84-g),y=.158+h*.18+x*.16;for(let M=0;M<2;M++){let E=_.clone().addScaledVector(c.u,(M-.5)*y*2).addScaledVector(c.r,(M-.5)*y*n*.78);r.setXYZ(m*2+M,E.x,E.y,E.z)}}r.needsUpdate=!0}});return(n,i,r)=>e.forEach(s=>s(n,i,r))}function Jy(t){let e=new gh({canvas:t,antialias:!1,powerPreference:"high-performance",alpha:!1}),n=new zs,i=new cn(54,1,.082,2300),r=jy(e);function s(){let B=new gn;return n.add(B),B}let a=s(),o=s(),l=s(),c=zy(n),h=Oy(a),f=vm(a,0);Ny(n);let d=Wy(l),u=new gn,m=new gn;o.add(u,m),Fy(u),Hy(u),By(m);let x=_m(u),g=new Map;function p(B){if(!g.has(B)){let re=new gn;m.add(re),g.set(B,{group:re,levels:_m(re,B)})}for(let[re,he]of g)he.group.visible=re===B;return g.get(B).levels}let v=nC(l),_=Lr.map((B,re)=>({...vm(l,re),trail:qy(l,re)})),y=Xy(l),M=y.burst,E=new ie,A=0,C,T=$y(),{forward:w,up:k,track:U}=T,N=new Dt,V=new ie,O=0,D=0,I=0,F=1,Z=0,se=matchMedia("(pointer: coarse)"),ae=!1,ge=!1,Ue=0,_e=1;function j(){let B=se.matches,re=B&&ae&&!ge&&Z!==2,he=B?[76e4,43e4,25e5]:[15e5,87e4,25e5],ue=ae?re?1024:1920:Math.max(1,innerWidth),Ae=ae?re?576:1080:Math.max(1,innerHeight),We=ae?1:Math.min(1.5,devicePixelRatio,Math.sqrt(he[Z]/(ue*Ae)))*(Z===0?F:1);r.resize(Math.floor(ue*We),Math.floor(Ae*We),ae?re?0:2:Z===2?4:B||Z===1||F<.85?0:2),i.aspect=ue/Ae,i.updateProjectionMatrix()}j(),addEventListener("resize",j);function $(B,re,he,ue,Ae){let We=!B,L=!We,Ve=B?.district?p(B.district):x,Oe=ae&&!!Ae||!!(Ae&&B?.program?.cutaway);if(mm.value=Oe&&B?B.focus.y+6.5:2e3,Ve.roof&&(Ve.roof.visible=!((B.overview||Oe)&&B.focus.y<-2)),Ve.crown.visible=!Oe&&!B?.overview,u.visible=!B?.district,m.visible=!!B?.district,a.visible=We,o.visible=!We&&L,l.visible=!We,gm.value=ue,dm.value=L?1:0,We){let Me=I+Math.sin(ue*.23)*.091;f.group.rotation.y=Me;let Q=i.aspect<=7/6;i.fov=Q?44:32;let ut=Math.max(.18,_e-Ue),ye=Q?Math.max(6,5.24/i.aspect,3.2/ut):Math.max(5.85,11.27/i.aspect,4.55/ut);i.position.set(-.83*ye,1.83+.146*Math.sin(ue*.36),.558*ye),i.up.set(0,1,0),i.lookAt(0,1.07,0),i.setViewOffset(innerWidth,innerHeight,Q?innerWidth*.033:-innerWidth*.146,innerHeight*(.5-(Ue+_e)/2+(Q?0:.022)),innerWidth,innerHeight),xf.value.set(0,0,0),O=0,vf.value=0}else{i.clearViewOffset();let Me=!B.overview&&he===3,Q=B.focus||B.me;xf.value.copy(Q.p),vf.value=+Q.braking,O=U(B),v(Q,O,Q===B.me&&!B.archived&&!B.classic?ic(Q,B.time):null),d(B),Q.alive||(Q.impact=Math.max(0,Q.impact-re*1.6)),D=Math.max(D-re*3,Q.impact*.63,0),_.forEach(({group:Ie,body:P,shadow:b,trail:K,lights:ne},le)=>{let q=B.bikes[le];if(!q){Ie.visible=!1,K({trail:[]});return}let De=q.team===0?Vi.value:q.rgb??(q.rgb=Hn(q.dye));le&&P.material.uniforms.livery.value.copy(De),q.fall&&(q.fall.elapsed=(q.fall.elapsed||0)+re);let ve=!!q.fall&&q.fall.elapsed<.68;if(Ie.visible=(q.alive||ve)&&!(Me&&Q===q&&!B.intro)&&q.p.distanceToSquared(Q.p)<(B.district?805:380)**2,Ie.visible){Ie.position.copy(q.p);let ze=q.p.distanceToSquared(Q.p),Be=Z===1||Z===0&&F<.85,de=ze<1?Z===2?3:Be&&!ae?1:2:ze<484?1:ze>90**2&&!ae&&Z!==2?4:0;P.userData.lod(de),Ie.quaternion.setFromRotationMatrix(N.makeBasis(q.r,q.u,V.copy(q.f).negate())),P.material.uniforms.distanceRolled.value=q.roll;let{spill:Ee,source:Ye}=P.material.uniforms;if(q.shine?.owner){let be=q.shine.owner.i;Ye.value.copy(q.shine.at),Ee.value.copy(B.bikes[be].team===0?Vi.value:Hn(B.bikes[be].dye)).multiplyScalar(1.13-q.shine.d*.25)}else Ee.value.setRGB(0,0,0);if(P.position.y=.095*(1-Math.cos(q.lean))-(q.landing||0)*.05,P.rotation.z=-q.lean-(q.sway||0),P.rotation.y=0,le&&(P.material.uniforms.brake.value=+!!q.braking),P.rotation.x=te(q.vh*.016,-.19,.22),b.position.y=.045-q.h,b.visible=!q.air&&!q.bank,ve){let be=q.fall.elapsed,we=te(be/.28,0,1),st=we*1.52+.21*Math.sin(19*be)*Math.exp(-be*3);Ie.position.addScaledVector(q.f,Math.min(q.speed,37)*(1-Math.exp(-4.2*be))*.16),P.position.y=.48*we+Math.abs(Math.sin(be*18))*.17,P.rotation.z=-q.fall.side*st,P.rotation.y=q.fall.side*be*1.48,P.rotation.x=.1*Math.sin(be*13)}for(let be of ne)be.scale.set(q.braking?3:1.6,q.boost?1.35:.69,1)}K(q,Q,De)}),y.draw(re);let ut=te(T.speed/(B.classic?35:53),0,1),ye=Me?-.68:he===2?11.2:he?5.15:7.32+ut*.54,Re=Me?1.68:he===2?9.5:he?2.08:4.25,rt=Q.f;if(i.position.copy(Q.p).addScaledVector(w,-ye).addScaledVector(k,Re),L){B.district||(i.position.x=te(i.position.x,-155.7,155.7),i.position.z=te(i.position.z,-155.7,155.7)),Ve.height=Q.deck.height(Q.x,Q.z),Ve.active.value=Q.deck.axis||Q.air||Q.bank||Z===1||Z===0&&F<.85?-100:Ve.height;for(let Ie of B.district?B.layout.depths:An){if(!Ie.contains(i.position.x,i.position.z))continue;let P=Ie.height(i.position.x,i.position.z);P>Q.y+2.6&&P<i.position.y+1.6&&Ie!==Q.deck&&(i.position.y=Math.max(Q.y+1.5,P-1.6))}i.position.y-=.32*Q.landing;for(let Ie=1;Ie<=16;Ie++){let P=Ie/16,b=Q.x+(i.position.x-Q.x)*P,K=Q.z+(i.position.z-Q.z)*P,ne=!1;for(let le of B.district?B.layout.depths:An){if(le===Q.deck&&!Q.air||!le.contains(b,K))continue;let q=le.height(b,K);if(!(q<=Q.y+1.6)&&q<Q.y+1.4+(i.position.y-Q.y-1.4)*P+1.05){let De=Math.max(.12,(Ie-1)/16);i.position.x=Q.x+De*(i.position.x-Q.x),i.position.z=Q.z+De*(i.position.z-Q.z),i.position.y=Math.max(Q.y+1.55,Math.min(i.position.y,q-1.24)),ne=!0;break}}if(ne)break}}if(Q.bank||Q.air&&Q.releaseTilt){let Ie=new ie(Q.u.x,0,Q.u.z);i.position.addScaledVector(Ie,Me?.25:he===2?0:he?-.1:-.55),i.position.y+=Ie.length()*(Me?.18:he?1.38:1.75)}if(i.position.y+=(Math.random()-.5)*.1*D,L&&B.district){let Ie=B.layout?.base??0;Q.y>=Ie&&(i.position.y=Math.max(Ie+.85,i.position.y)),Dg(i.position,_h(i.position.y)+.65)}if(i.up.copy(k).lerp(new ie(0,1,0),Q.bank?.54:.55).addScaledVector(Q.r,Q.lean*(Me?.14:.073)+(Q.sway||0)*.24).normalize(),V.copy(Q.p).addScaledVector(w,2).addScaledVector(rt,4).addScaledVector(k,.36),Me&&V.copy(i.position).addScaledVector(rt,25).addScaledVector(Q.r,Q.turn*2.7).addScaledVector(k,-1.34),Q.bank){let Ie=Q.bank,P=Me?25:12,b=Bt(Ie.s+Ie.dir*P),K=(1-Ie.dx*b.dx-Ie.dz*b.dz)*zt;V.addScaledVector(new ie(Ie.dx,0,Ie.dz),K)}if(i.lookAt(V),L&&B.intro>0){let Ie=B.intro*B.intro*(3-2*B.intro);i.position.lerp(B.district?new ie(330,300,420):new ie(116,102,171),Ie),i.up.lerp(new ie(0,1,0),Ie),V.lerp(new ie(0,12,0),Ie),i.lookAt(V)}i.fov=(Me?73:he===2?63:he?61:56)+ut*9+O*7+(i.aspect<1?9:0)}if(B?.overview){let Me=B.focus,Q=Me.x,ut=Me.x,ye=Me.z,Re=Me.z;for(let b of B.bikes)!b.alive||b.p.distanceToSquared(Me.p)>400*400||(Q=Math.min(Q,b.x),ut=Math.max(ut,b.x),ye=Math.min(ye,b.z),Re=Math.max(Re,b.z));let rt=new ie((Q+ut)/2,Math.max(0,Me.y*.4),(ye+Re)/2),Ie=te(Math.max((ut-Q+46)/i.aspect,Re-ye+44)*.98,59,Math.min(1540,620/Math.min(1,i.aspect))),P=A&&C===Me?1-Math.exp(-re*4.8):1;C=Me,E.lerp(rt,P),A+=(Ie-A)*P,B.eyeHeight=A,i.position.copy(E),i.position.y+=A,i.position.z+=A*.41,i.up.set(0,1,0),i.lookAt(E),i.fov=65,Ve.active.value=-100}else A=0;return Ae&&Ae(i),i.updateProjectionMatrix(),c.position.copy(i.position),r.draw(n,i,We?h:L&&Ve.active.value>-90&&!(B.intro>.01)?Ve:null,ue,O,B?.focus.impact||0),i}return{render:$,frameGarage(B,re){Ue=B,_e=re},film(B,re=!1){ae=B,ge=re,j()},track:U,explode:M,reset(){A=0,C=null,y.reset(),D=O=0},orbit(B){I+=B},grade(B){Z=B,F=1,j()},quality(B){Z||(F=B,j())}}}var ce=t=>document.getElementById(t),Qe=(t,e)=>{ce(t).textContent!==String(e)&&(ce(t).textContent=e)};ce("bootStatus")||zm();var Ai;try{Ai=Jy(ce("world"))}catch(t){throw Qe("loading",S("\u8BF7\u4F7F\u7528\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\u5E76\u5F00\u542F\u786C\u4EF6\u52A0\u901F","Enable hardware acceleration in a WebGL 2 browser.")),t}var tt="home",z=null,va=2,Ss=!1,pa=0,zo=0,Gi=0,ac=0,i1="",wf="",hc="",fc=0,xa=[],iC=ce("map").getContext("2d"),fr=["#ff521e","#70ffbc","#ffca32","#efeaff"],rC=S("\u5149\u5899\u6301\u7EED 7 \u79D2\uFF0C\u53CB\u519B\u4E5F\u4F1A\u53D7\u4F24\u3002\u9EC4\u7EFF\u8272\u5761\u9053\u8FDE\u901A\u4E09\u5C42\uFF0C\u5728\u8FB9\u6CBF\u6216\u6D1E\u53E3\u817E\u8DC3\u53EF\u98DE\u964D\u622A\u51FB\u3002\u6253\u5F00\u5730\u56FE\uFF08Z\uFF09\u6216\u4FEF\u89C6\uFF08X\uFF09\u81EA\u52A8\u9A7E\u9A76\uFF0C\u5173\u95ED\u5373\u63A5\u7BA1\u3002","Light walls last 7 seconds and can hit teammates. Use green ramps to change levels or jump near an edge to dive. Map (Z) and overhead view (X) engage autopilot until you close them."),r1=matchMedia("(pointer: coarse) and (hover: none)"),s1=matchMedia("(any-pointer: fine)"),oc=()=>document.documentElement.dataset.input==="touch";function Tf(t){let e=document.documentElement,n=t?"touch":"keyboard";e.dataset.input!==n&&(e.dataset.input&&mc(),e.dataset.input=n)}function a1(){Tf(r1.matches&&!s1.matches)}a1();var sC=new ResizeObserver(()=>{if(ce("home").hidden)return;let{top:t,bottom:e}=ce("garage").getBoundingClientRect();Ai.frameGarage(t/innerHeight,e/innerHeight)});for(let t of["home","garage"])sC.observe(ce(t));!document.documentElement.requestFullscreen&&!document.documentElement.webkitRequestFullscreen&&(ce("full").hidden=!0);function ws(t){let e=Math.floor(t*100+1e-7),n=i=>String(i).padStart(2,"0");return n(Math.floor(e/6e3))+":"+n(Math.floor(e/100)%60)+"."+n(e%100)}function ur(){am(),uf(Ss)}var aC=zv(ce("airHUD")),qr=_y(ws,()=>Fo(!1),Em),pc=iy(Ai,ws,()=>Ss),Xr=[];function o1(){if(tt!=="home")return;ur();let t=bo[At],e=n=>fm(t,n);pc.open(e(),{restore:e},t.clips,fr[Gi],()=>hr(t,!0))}function l1(){tt==="result"&&Xr.length&&(ur(),pc.open(z,Ts.reel,Xr,fr[Gi]))}var Ts,$n=!1;function wm(){dr||tt!=="ride"||z.crashView||qr.visible()||(!St&&z.me.alive&&(z.overview=!1),Fo(!0),qr.open(z,Ts,!0,fr[Gi]))}var dc=Um(document.querySelectorAll("[data-key]"),()=>["start","ride"].includes(tt)&&!St&&z.me.alive&&!z.mapPilot,()=>tt==="ride"&&!z.classic,ce("steer")),mc=dc.clear;function Fo(t){mc(),xy(z,St,t),ce("hud").classList.toggle("piloting",!!z.mapPilot),ce("pilot").hidden=!z.mapPilot,Qe("pilot",sc(z)),Qe("scope",z.overview?z.mapPilot?S("\u63A5\u7BA1\u9A7E\u9A76","Take over"):S("\u8FD4\u56DE\u9A91\u884C","Ride view"):S("\u6218\u672F\u4FEF\u89C6","Overhead")),ce("scope").setAttribute("aria-pressed",String(!!z.overview))}function c1(){tt==="result"&&qr.open(z,Ts,!1,fr[Gi])}function u1(){tt!=="ride"||z.crashView||!St&&z.me.alive||(z.directed=!1,my(z))}var Uo=1,dr=!1;function h1(){return Uo||z.program.at()[2]}function f1(){if(tt!=="ride"||z.crashView||!St&&z.me.alive)return;let t=z.replay?[0,1,2,4,.5,.25]:[1,2,4,.5];Uo=t[(t.indexOf(Uo)+1)%t.length]}function Ef(){if(!z.directed)return;let t=z.bikes[z.program.at()[1]];t.alive&&(z.focus=t),z.program.update()}function d1(){!z?.replay||tt!=="ride"||(z.overview&&Rf(),z.directed=!z.directed,z.directed&&(va=2),Ef())}function p1(){dr||!z?.replay||tt!=="ride"||(No(cr.seed,!0),Es("ride"),z.intro=0,ma=0,Qe("count",S("\u5B9A\u4F4D\u4E2D","Seeking")))}var At=0,lc=0,St=!1,cr=!1,Mf=-1,gc=hy(ws);function Hi(t){At=t,x1()}function m1(){lc=(lc+1)%3,ga=1,Sf=0,ko=cc=0,Ai.grade(lc),ce("gradeValue").textContent=[S("\u81EA\u52A8","Auto"),S("\u6D41\u7545","Fast"),S("\u7CBE\u7EC6","High")][lc]}function hr(t=!1,e=!1,n,i){$n=e,t===!0&&Hi(1),cr=t,St=!0,No(n,!1,i)}function oC(t){Hi(t.mode),hr(!1,!0,t.seed,t)}function Em(){if(St||tt!=="ride")return;let t=xv(z);t&&(hc=t+" \xB7 "+{cover:S("\u9644\u8FD1\u961F\u53CB\u62E9\u673A\u63A9\u62A4","Nearby riders can assist"),guide:S("\u8DDF\u968F\u9752\u8272\u6807\u8BB0","Follow the cyan marker"),ignore:S("\u961F\u53CB\u72EC\u7ACB\u884C\u52A8","Squad riding independently")}[z.squadMode],fc=z.time+1.5,or("pass"))}function g1(){$n||!["ride","start","pause"].includes(tt)||!St||!z||!z.me.alive||(St=!1,Uo=1,z.focus=z.me,z.overview=!1,Fo(!1),ce("hud").classList.remove("observing"),ce("broadcastBar").hidden=!0,z.me.squad.runner===z.me&&(z.me.shortcut=null,z.me.squad.runner=null),cr=!1,z.assisted=!0,ce("watching").hidden=!0,ce("order").hidden=At!==0||z.allies<2||tt!=="ride")}function x1(){Qe("watchMode",Ui[At]),Qe("reelTitle",Ui[At]+" \xB7 "+mr(bo[At].clips[0].title)),Qe("reelSeed","#"+bo[At].seed);for(let[t,e]of[...ce("formats").children].entries())e.setAttribute("aria-pressed",String(t===At));Qe("info",[S("\u4E0E\u4F60\u7684\u961F\u53CB\u901A\u8FC7\u6218\u672F\u914D\u5408\u6218\u80DC\u6240\u6709\u654C\u4EBA","Use team tactics to defeat every rival"),S("\u5728\u6700\u9876\u5C16\u7684\u8F66\u961F\u56F4\u653B\u4E0B\u5B58\u6D3B","Survive the best squad\u2019s onslaught"),S("12 \u4EBA\u6DF7\u6218\u3000\xB7\u3000\u6D3B\u5230\u6700\u540E","12 riders  \xB7  Last rider standing")][At])}fr.forEach((t,e)=>{let n=document.createElement("button");n.className="swatch",n.style.setProperty("--ink",t),n.title=[S("\u7194\u6A59","Molten orange"),S("\u8584\u8377","Mint"),S("\u7425\u73C0","Amber"),S("\u51B0\u767D","Ice white")][e],n.setAttribute("aria-label",n.title),n.setAttribute("aria-pressed",String(e===Gi)),n.onclick=()=>{Gi=e,Vi.value.copy(Hn(t)),document.querySelectorAll(".swatch").forEach((i,r)=>i.setAttribute("aria-pressed",String(r===e))),or("ui")},ce("paints").append(n)});function Es(t){qr.close(),mc(),tt=t,ce("layer").dataset.screen=t,ce("layer").firstElementChild.scrollTop=0,ce("copy").scrollTop=0,ce("home").hidden=!["home","guide"].includes(t),ce("home").inert=t==="guide",ce("tools").hidden=t!=="home",ce("hud").hidden=!["start","ride","end"].includes(t),ce("layer").hidden=!["guide","pause","result"].includes(t),t!=="ride"&&Wr(null)}function Mm(t,e,n){dr||($n&&(e==="crash"?t=n.name+S("\u3000\u51FA\u5C40"," is out"):n||(t="")),(!n||!n.i||e==="crash")&&or(e),n&&["crash","bump","graze","hit","ceiling"].includes(e)&&Ai.explode(n,e==="crash"?140:e==="graze"?21:43),e==="crash"?n.i===0?(wf=t,xa.push({text:t,at:z.time})):xa.push({text:t,at:z.time}):t&&(hc=t,fc=z.time+.82))}function lC(t){if(St||z.mapPilot||tt!=="ride")return;let e=ce("moment");Qe("momentText",mr(So[t])),e.dataset.kind=t,e.hidden=!1,e.getAnimations().forEach(i=>i.cancel());let n=matchMedia("(prefers-reduced-motion: reduce)").matches;e.animate([{opacity:0,translate:n?"none":"0 9px"},{opacity:1,translate:"none",offset:.11},{opacity:1,offset:.77},{opacity:0}],{duration:1550,easing:"ease-out"}),or("moment")}function No(t,e=!1,n){dr=e,ur();let i=cr===!0,r=!!cr&&!i;Uo=r?0:1,z=i?Zh(!0,Mm,598945,1):r?fm(cr,Mm):ys(!0,Mm,t??1+Math.floor(Math.random()*9999999),At,n?.arena??gc.district),z.classic=i,z.broadcast=$n,r&&(z.program=Ay(z,cr),z.directed=!0,Ef(),Qe("jumpClip",cr===hm?S("\u770B\u5939\u51FB","Jump to pincer"):S("\u8DF3\u5230\u7CBE\u5F69\u65F6\u523B","Skip to highlight"))),ce("autoCam").hidden=ce("jumpClip").hidden=!r,$n&&(z.me.name="APEX"),n&&(z.originalPilot=n.originalPilot,z.watchTarget=z.bikes[n.target],z.focus=z.watchTarget),Xr=[],ce("moment").hidden=!0,Ts=py(z,lC),ce("hud").classList.toggle("observing",St),ce("watching").disabled=$n,ce("broadcastBar").hidden=!0,ce("sign").hidden=!0,ce("sign").label=null,ce("scope").hidden=!z.district,Fo(!1),z.assisted=St,Mf=-1,ce("watching").hidden=!St,ce("order").hidden=At!==0||St,Qe("watching",$n?S("\u7EAF\u89C2\u6218\u3000/\u3000","Spectating / ")+z.focus.name:(i?S("\u7ECF\u5178\u56DE\u653E 3.0\u3000#","Classic 3.0 #"):S("AI \u89C2\u6218\u3000#","AI match #"))+z.seed+S("\u3000/\u3000T \u63A5\u7BA1"," / T to ride")),Qe("total","/ "+z.left),cr&&(va=2),Ai.reset(),z.intro=1,ce("jumpKey").hidden=ce("jumpTouch").hidden=!1,ce("tier").hidden=ce("ready").hidden=!1,Es("start"),pa=2.95,zo=performance.now(),ac=0,wf="",hc="",fc=0,xa.length=0,Qe("posLabel",S("\u5B58\u6D3B","Alive")),Qe("note",""),Qe("count","3"),dr||or("tick"),S1()}function Af(t,e,n,i){Qe("tag",t),Qe("title",e),ce("copy").innerHTML=n,ce("resume").firstElementChild.textContent=i,ce("resultScores").hidden=!0,ce("again").hidden=tt!=="pause",ce("highlights").hidden=tt!=="result",ce("review").hidden=tt!=="result",ce("back").hidden=tt==="guide",ce("back").querySelector("small").textContent=tt==="pause"?"B":"ESC"}function v1(){Es("guide"),Af(S("\u8F66\u624B\u624B\u518C\u3000/\u30005.0","RIDER MANUAL\u3000/\u30005.0"),S("\u9A7E\u9A76\u6307\u5357","Rider Guide"),Yr?`
 <article class="keyboardGuide"><b>\u952E\u76D8\u9A7E\u9A76</b>\u3000A / D \u8F6C\u5411\uFF0CW \u52A0\u901F\uFF0CS \u5239\u8F66\u3002\u6309 Shift \u51B2\u523A\uFF0C\u7A7A\u683C\u817E\u8DC3\uFF0CC \u5207\u6362\u89C6\u89D2\u3002\u677E\u5F00\u6CB9\u95E8\u540E\u81EA\u52A8\u5DE1\u822A\u3002</article>
 <article class="touchGuide"><b>\u624B\u673A\u9A7E\u9A76</b>\u3000\u7528\u4E00\u6839\u62C7\u6307\u5728\u5DE6\u4E0B\u65B9\u6ED1\u6746\u4E0A\u5DE6\u53F3\u6ED1\u52A8\u3002\u8F7B\u63A8\u5FAE\u8C03\uFF0C\u63A8\u5230\u4E24\u7AEF\u6025\u8F6C\uFF0C\u6ED1\u8FC7\u4E2D\u70B9\u5C31\u80FD\u6362\u5411\uFF0C\u677E\u5F00\u56DE\u6B63\u3002\u8D5B\u8F66\u4F1A\u81EA\u52A8\u5DE1\u822A\u3002\u53F3\u624B\u53EF\u540C\u65F6\u52A0\u901F\u3001\u5239\u8F66\u3001\u817E\u8DC3\u6216\u51B2\u523A\u3002\u70B9\u76F8\u673A\u5207\u6362\u89C6\u89D2\u3002</article>
 <article><b>\u8F66\u961F\u6218 \xB7 Q</b>\u3000\u6309 Q \u6216\u70B9\u5F53\u524D\u6A21\u5F0F\u5FAA\u73AF\u5207\u6362\uFF0C\u672C\u5C40\u6301\u7EED\u751F\u6548\u3002\u9ED8\u8BA4\u300C\u63A9\u62A4\u6211\u300D\uFF0C\u961F\u53CB\u9884\u5224\u4F60\u7684\u8DEF\u7EBF\u5E76\u8BA9\u884C\uFF0C\u53D7\u8FFD\u51FB\u65F6\u7531\u4E00\u540D\u5408\u9002\u7684\u961F\u53CB\u5C1D\u8BD5\u89E3\u56F4\u3002\u300C\u6307\u6325\u6211\u300D\u4F1A\u6807\u8BB0\u961F\u53CB\u6B63\u5728\u8FFD\u8E2A\u7684\u5BF9\u624B\uFF0C\u9752\u8272\u4E09\u89D2\u548C\u96F7\u8FBE\u5149\u5708\u6807\u51FA\u76EE\u6807\uFF0C\u6309\u7BAD\u5934\u548C\u6362\u5C42\u63D0\u793A\u63A5\u8FD1\uFF0C\u4E0D\u753B\u5BFC\u822A\u7EBF\u3002\u300C\u5FFD\u7565\u6211\u300D\u8BA9\u5176\u4F59\u4E09\u4EBA\u72EC\u7ACB\u7EC4\u961F\u3002\u5DF2\u7ECF\u7559\u4E0B\u7684\u53CB\u519B\u5149\u5899\u4ECD\u6709\u4F24\u5BB3\u3002</article>
 <article><b>\u6218\u672F\u6258\u7BA1</b>\u3000\u70B9\u5C0F\u5730\u56FE\uFF08Z\uFF09\u6216\u6218\u672F\u4FEF\u89C6\uFF08X\uFF09\u81EA\u52A8\u9A7E\u9A76\u3002\u5730\u56FE\u4E2D\u53EF\u70B9\u8F66\u624B\u67E5\u770B\u914D\u5408\uFF0C\u4E5F\u80FD\u5207\u6362\u8F66\u961F\u6A21\u5F0F\u3002\u65E0\u961F\u53CB\u6216\u9009\u62E9\u300C\u5FFD\u7565\u6211\u300D\u65F6\u72EC\u7ACB\u9A7E\u9A76\u3002\u70B9\u300C\u63A5\u7BA1\u9A7E\u9A76\u300D\u6216\u518D\u6309\u539F\u952E\u8FD4\u56DE\u3002\u5F00\u56FE\u671F\u95F4\u4ECD\u4F1A\u51FA\u5C40\u3002</article>
 <article><b>\u5149\u5899\u751F\u5B58</b>\u3000\u540C\u8272\u4E3A\u961F\u53CB\uFF0C\u53CB\u519B\u5149\u5899\u540C\u6837\u81F4\u547D\u3002\u6BCF\u6BB5\u5899\u4FDD\u7559 ${Nn} \u79D2\uFF0C\u51FA\u5C40\u540E\u4ECD\u7136\u6709\u6548\u3002\u6D45\u89D2\u53EF\u6ED1\u5F00\uFF0C\u6B63\u649E\u5916\u5899\u6216\u9AD8\u901F\u649E\u5165\u5149\u5899\u4F1A\u51FA\u5C40\u3002\u6309\u7A7A\u683C\u8DC3\u5347\uFF0C\u9760\u8FD1\u9AD8\u53F0\u8FB9\u6CBF\u6309\u7A7A\u683C\u98DE\u964D\u3002\u6D88\u8017 32% \u80FD\u91CF\uFF0C\u51B7\u5374 6 \u79D2\u3002</article>
 <article><b>\u63A7\u901F</b>\u3000\u751F\u5B58\u6A21\u5F0F\u4E0B\uFF0C\u677E\u6CB9\u95E8\u4EE5 130 km/h \u5DE1\u822A\u3002\u6309\u4F4F W \u63D0\u5230 162\uFF0C\u51B2\u523A\u6700\u9AD8 205\u3002\u5165\u5F2F\u70B9\u5239 S \u6536\u7D27\u8F6C\u5F2F\uFF0C\u6309\u4F4F\u964D\u81F3 90\u3002\u5239\u8F66\u4F18\u5148\u4E8E\u51B2\u523A\u3002</article>
 <article><b>\u6DF1\u7A7A\u67A2\u7EBD</b>\u3000${2*nt} \xD7 ${2*nt} \u7C73\u7684\u4E09\u5C42\u7ACB\u4F53\u7ADE\u6280\u573A\uFF1A\u5730\u9762\u300116 \u7C73\u4E2D\u5C42\u300132 \u7C73\u9876\u5C42\u3002\u6240\u6709\u8F66\u961F\u548C\u8F66\u624B\u90FD\u4ECE\u5730\u9762\u51FA\u53D1\uFF0C\u5404\u81EA\u7AD9\u5728\u573A\u5730\u56DB\u5468\u4E0D\u540C\u7684\u4F4D\u7F6E\u3002\u4E2D\u5C42\u662F\u4E00\u5708\u5BBD 114 \u7C73\u7684\u73AF\u5F62\u5E73\u53F0\uFF0C\u9876\u5C42\u738B\u5EA7\u60AC\u5728\u4E2D\u592E\u5185\u5EAD\u4E0A\u7A7A\uFF0C\u4E24\u5C42\u90FD\u662F\u534A\u900F\u660E\u7684\u7F51\u683C\u73BB\u7483\uFF0C\u4E0A\u4E0B\u5C42\u7684\u8F66\u548C\u5149\u5899\u4E92\u76F8\u770B\u5F97\u89C1\u3002\u9EC4\u7EFF\u8272\u5761\u9053\u8FDE\u901A\u5404\u5C42\uFF1A\u5916\u5708\u5730\u9762\u767B\u4E0A\u4E2D\u5C42\uFF0C\u4E2D\u5C42\u5F15\u6865\u767B\u4E0A\u738B\u5EA7\uFF0C\u5185\u5EAD\u5761\u5728\u4E2D\u5C42\u4E0E\u5185\u5EAD\u5730\u9762\u4E4B\u95F4\u5F80\u8FD4\u3002\u4E2D\u5C42\u6BCF\u8FB9\u548C\u738B\u5EA7\u4E2D\u592E\u5404\u6709\u4E00\u4E2A\u6D1E\u53E3\uFF0C\u5730\u9762\u4E0A\u7684\u9EC4\u7EFF\u8272\u65B9\u6846\u6807\u51FA\u843D\u70B9\uFF1B\u4EFB\u4F55\u8FB9\u6CBF\u548C\u6D1E\u53E3\u90FD\u80FD\u76F4\u63A5\u843D\u4E0B\uFF0C\u9760\u8FD1\u65F6\u6309\u7A7A\u683C\u98DE\u964D\uFF0C\u4ECE\u9AD8\u5904\u622A\u51FB\u4E0B\u65B9\u7684\u5BF9\u624B\u3002\u5916\u5708\u5F27\u5F62\u5899\u53EF\u4EE5\u8D34\u58C1\uFF1A\u65F6\u901F\u8FBE\u5230 144 km/h \u540E\u659C\u5207\u5916\u6CBF\uFF0C\u5411\u573A\u5185\u8F6C\u5411\u79BB\u5899\uFF0C\u6216\u6309\u7A7A\u683C\u8E6C\u79BB\u3002\u6309 X \u5207\u6362\u6218\u672F\u4FEF\u89C6\u3002</article>
 <article><b>\u751F\u5B58\u699C</b>\u3000\u5355\u8F66\u7A81\u56F4\u6309\u5730\u56FE\u8BB0\u5F55\u672C\u673A\u524D\u5341\uFF0C\u5168\u7A0B\u624B\u52A8\u624D\u4E0A\u699C\uFF0C\u6309 Z \u6216 X \u542F\u7528\u6258\u7BA1\u540E\u672C\u5C40\u4E0D\u8BA1\u6392\u540D\u3002</article>
 <article><b>\u5C40\u5185\u79F0\u53F7</b>\u3000\u6BCF\u5C01\u9501\u4E00\u540D\u5BF9\u624B\uFF0C\u79F0\u53F7\u8FDB\u5EA6\u989D\u5916\u589E\u52A0 10 \u79D2\u3002\u7D2F\u8BA1\u8FBE\u5230 10\u300130\u300160\u3001120 \u79D2\u65F6\u5347\u7EA7\u79F0\u53F7\u548C\u8F66\u5C3E\u5149\u6548\u3002\u6BCF\u5C40\u91CD\u65B0\u5F00\u59CB\uFF0C\u8D5B\u8F66\u6027\u80FD\u548C\u751F\u5B58\u6210\u7EE9\u4E0D\u53D8\u3002</article>
 <article><b>\u5730\u56FE</b>\u3000\u6C89\u57CE\u96A7\u9053\u7528 16 \u6761\u53CC\u5411\u5761\u9053\u8FDE\u63A5\u5730\u9762\u4E0E\u5730\u4E0B 16 \u7C73\u7684\u8DEF\u7F51\uFF0C\u7EA2\u8272\u7AD6\u4E95\u53EF\u76F4\u63A5\u98DE\u964D\u3002\u6781\u591C\u5E73\u539F\u6CA1\u6709\u5761\u9053\uFF0C\u5229\u7528\u5916\u5899\u8D34\u58C1\u6539\u53D8\u8FFD\u51FB\u8DEF\u7EBF\u3002\u4E09\u5F20\u5730\u56FE\u5747\u53EF\u7528\u4E8E\u4E09\u79CD\u8D5B\u5236\u3002</article>
 <article><b>\u5355\u8F66\u7A81\u56F4</b>\u3000\u4F60\u4ECE\u5185\u5EAD\u51FA\u53D1\uFF0C\u56DB\u540D\u7CBE\u82F1\u4ECE\u4E1C\u5357\u897F\u5317\u540C\u65F6\u903C\u8FD1\u3002\u72EC\u884C\u8F66\u7531 AI \u9A7E\u9A76\u65F6\u4F7F\u7528\u6700\u9AD8\u96BE\u5EA6\uFF0C\u53CC\u65B9\u90FD\u6CA1\u6709\u968F\u673A\u5931\u8BEF\u3002\u8D81\u4E24\u7FFC\u8FD8\u6CA1\u5408\u62E2\uFF0C\u5148\u627E\u51FA\u4E00\u6761\u9000\u8DEF\u3002</article>
 <article><b>\u78B0\u649E</b>\u3000\u91D1\u6807\u4EE3\u8868\u7CBE\u82F1\u8F66\u624B\u3002\u4FA7\u649E\u4F1A\u6270\u52A8\u91CD\u5FC3\uFF0C\u677E\u5F00\u65B9\u5411\u952E\u8BA9\u8F66\u8EAB\u56DE\u7A33\u3002\u731B\u70C8\u6216\u8FDE\u7EED\u649E\u8F66\u80FD\u4F7F\u53CC\u65B9\u6454\u5012\u51FA\u5C40\u3002</article>
 <article>\u80FD\u91CF\u81EA\u7136\u6062\u590D\uFF0C\u4FA7\u64E6\u4E0D\u56DE\u80FD\u3002\u8F66\u961F\u4F1A\u5206\u5934\u76EF\u9632\u6216\u96C6\u4E2D\u56F4\u5835\u3002\u4E09\u4EBA\u56F4\u5835\u65F6\uFF0C\u4E00\u4EBA\u8D34\u8EAB\u3001\u4E00\u4EBA\u6A2A\u5207\u3001\u4E00\u4EBA\u9884\u5224\u8DF3\u8DC3\u548C\u843D\u70B9\u3002\u5BF9\u624B\u65E0\u6CD5\u8D77\u8DF3\u65F6\uFF0C\u7B2C\u4E09\u4EBA\u4F1A\u5C01\u4F4F\u4FA7\u8DEF\u3002O \u5F00\u5C40\u7EAF\u89C2\u6218\uFF0CV \u89C2\u6218\u53EF\u7528 T \u63A5\u7BA1\u3002\u89C2\u6218\u6309 Z \u6253\u5F00\u6218\u672F\u677F\uFF0CN \u5207\u6362\u8F66\u624B\uFF0C\u8D5B\u540E\u6309 L \u6253\u5F00\u8DEF\u7EBF\u56DE\u653E\uFF0C\u5207\u6362\u5149\u5899\u8DEF\u7EBF\u548C\u884C\u9A76\u8DEF\u7EBF\uFF0C\u6309 H \u56DE\u770B\u7CBE\u5F69\u7247\u6BB5\u5E76\u5BFC\u51FA MP4\u3002\u81EA\u5DF1\u51FA\u5C40\u540E\u4F1A\u989D\u5916\u4FDD\u7559\u51FA\u5C40\u524D 10 \u79D2\u3002C \u5728\u9AD8\u4F4D\u8DDF\u8F66\u4E0E\u7B2C\u4E00\u4EBA\u79F0\u4E4B\u95F4\u5207\u6362\u3002\u9996\u9875\u9009\u597D\u8D5B\u5236\u540E\uFF0C\u6253\u5F00\u300C\u56DE\u653E\u300D\uFF0C\u70B9\u300C\u7ECF\u5178\u6218\u672F\u300D\u67E5\u770B AI \u5B9E\u6218\uFF0C\u9009\u300C\u4ECE\u53D1\u8F66\u89C2\u6218\u300D\u53EF\u590D\u770B\u914D\u5408\u8FC7\u7A0B\u3002\u70B9\u300C\u7CBE\u5F69\u56DE\u653E\u300D\u770B\u672C\u6A21\u5F0F\u7CBE\u9009\uFF0C\u70B9\u300C\u89C2\u770B\u5168\u5C40\u300D\u8DDF\u968F\u5BFC\u64AD\uFF0C\u6309 J \u8DF3\u5230\u7CBE\u5F69\u65F6\u523B\u3002\u56DE\u770B\u6CBF\u7528\u5F55\u5236\u65F6\u89C4\u5219\u3002</article>
 <div class="row">\u8F66\u5E93\u5207\u6362\u8D5B\u5236\u3000\uFF0F\u3000\u5F00\u5C40<strong>\u2190 \u2192\u3000/\u3000Enter</strong></div>
 <div class="row">\u8F6C\u5411\u3000\uFF0F\u3000\u52A0\u901F\u3000\uFF0F\u3000\u5239\u8F66<strong>A D\u3000/\u3000W\u3000/\u3000S</strong></div>
 <div class="row">\u817E\u8DC3\u3000\uFF0F\u3000\u51B2\u523A\u3000\uFF0F\u3000\u5207\u6362\u89C6\u89D2<strong>\u7A7A\u683C\u3000/\u3000Shift\u3000/\u3000C</strong></div>
 <div class="row">\u63A9\u62A4\u6211 \uFF0F \u6307\u6325\u6211 \uFF0F \u5FFD\u7565\u6211<strong>Q</strong></div>
 <div class="row">\u6682\u505C\u3000\uFF0F\u3000\u91CD\u5F00\u3000\uFF0F\u3000\u58F0\u97F3<strong>Esc\u3000/\u3000R\u3000/\u3000M</strong></div>`:`
 <article class="keyboardGuide"><b>Keyboard controls</b> Steer with A / D, accelerate with W and brake with S. Use Shift to boost, Space to jump and C to switch views. Release W to cruise.</article>
 <article class="touchGuide"><b>Touch controls</b> Slide one thumb along the lower left steering pad. Move a little for a gentle turn, press either end for a tight turn, or slide across to reverse. Release to straighten. The bike cruises automatically. Use your other thumb for gas, brake, jump or boost. Tap the camera to change view.</article>
 <article><b>Team Battle \xB7 Q</b> Press Q or tap the current mode to cycle. You start in Cover Me. Teammates try to leave your line clear and one nearby rider can intercept a pursuer. In Guide Me, follow the cyan marker and radar ring to an opponent a teammate is tracking. Arrows and level cues replace a route line. In Ignore Me, the other three ride as a squad of their own. Your choice lasts until you switch or restart.</article>
 <article><b>Autopilot</b> Open the map (Z) or overhead view (X) to hand over control. Select riders to see assignments. Autopilot rides independently in Ignore Me or with no teammates left. Choose Take over or press the same key again to return. You can still be eliminated.</article>
 <article><b>Light walls</b> Matching colors are teammates. All walls are lethal, even your own. They last ${Nn} seconds, even after a crash. Glancing hits can slide off. Press Space to jump or dive near an edge. Each jump costs 32% energy and takes 6 seconds to recharge.</article>
 <article><b>Speed</b> Cruise at 130 km/h. Hold W for 162 or boost up to 205. Tap S to tighten a turn or hold it to slow to 90. Braking overrides boost.</article>
 <article><b>Deep Space Nexus</b> The arena spans ${2*nt} \xD7 ${2*nt} m. Everyone starts at ground level. Green ramps connect the outer floor to the 114 m wide terrace at 16 m, the terrace to the central crown at 32 m, and the terrace to the inner court. Both decks are transparent. Green frames mark the shafts below. Drop through an opening or dive off an edge to intercept riders below. Approach the curved outer wall at an angle at 144 km/h or faster to ride it. Steer inward or jump to detach.</article>
 <article><b>Scores</b> The local top 10 tracks manual 1 vs 4 runs per arena. Using autopilot (Z or X) makes a run unranked.</article>
 <article><b>Titles</b> Each KO adds 10 seconds toward your title. Reach 10, 30, 60 and 120 seconds to upgrade your title and exhaust glow. These reset each match and never change performance or survival time.</article>
 <article><b>Arenas</b> Sunken City has 16 two-way ramps to a lower road network 16 m underground. Drop through the red shafts. Polar Night has no ramps. Ride the outer wall to change direction. All arenas support all three modes.</article>
 <article><b>Breakout</b> You start in the inner court. Four elite hunters close in from four sides. The solo AI uses the highest difficulty. Neither side makes random mistakes. Find an exit before the flanks close.</article>
 <article><b>Collisions</b> Gold marks identify elite riders. Release steering to recover after a side hit. Heavy or repeated impacts can take both riders out. Energy regenerates over time. Grazing a wall gives no energy.</article>
 <article><b>Squads and replays</b> Riders can split up or surround a target. One shadows, another cuts across, and a third covers the landing or closes a side lane. Press O to spectate, or V to watch with the option to take over with T. Z opens tactics and N switches riders. C switches between high chase and first person. After a match, L opens route replay with light walls or full tracks. H opens highlights and MP4 export, including your last 10 seconds if eliminated. In the garage, choose a mode, then open Replays. In Classic tactics, choose Watch from start to see the AI match unfold. Select Highlights for featured clips. Choose Full match for directed playback and J to skip ahead. Replays use the original rules.</article>
 <div class="row">Change mode / Start<strong>\u2190 \u2192 / Enter</strong></div>
 <div class="row">Steer / Gas / Brake<strong>A D / W / S</strong></div>
 <div class="row">Jump / Boost / Camera<strong>Space / Shift / C</strong></div>
 <div class="row">Cover Me / Guide Me / Ignore Me<strong>Q</strong></div>
 <div class="row">Pause / Restart / Sound<strong>Esc / R / M</strong></div>`,S("\u8FD4\u56DE\u8F66\u5E93","Garage"))}function bf(){["ride","start"].includes(tt)&&(i1=tt,Es("pause"),Af(S("\u6682\u505C\u83DC\u5355","SESSION PAUSED"),S("\u6BD4\u8D5B\u6682\u505C","Paused"),`<article>${(z.district?z.layout.name:S("\u7ECF\u5178\u56DE\u653E","Classic replay"))+S("\u3000 /\u3000\u5269\u4F59 "," / ")+z.left+S(" \u8F86"," left")}\u3000 \xB7\u3000${ws(z.time)}</article>
 <article>${St?($n?S("\u7EAF\u89C2\u6218\uFF0C\u5168\u573A\u7531 AI \u9A7E\u9A76\u3002","All riders are AI-controlled. "):S("AI \u89C2\u6218\uFF0C\u6309 T \u63A5\u7BA1\u539F\u8F66\u624B\u3002","Press T to take over your bike. "))+S("\u6309 Z \u663E\u793A\u5B9E\u65F6\u6218\u672F\uFF0CN \u5207\u6362\u8F66\u624B\uFF0CC \u5207\u6362\u89C6\u89D2\u3002","Z opens tactics, N switches riders and C changes the camera."):z.classic?S("\u7ECF\u5178 3.0 \u56DE\u653E\u4FDD\u7559\u539F\u59CB\u573A\u5730\u4E0E 13 \u79D2\u5149\u5899\u3002","Classic 3.0 retains the original arena and 13-second walls."):z.layout.top===2?rC:z.layout.description}</article>
 <div class="row">${S("\u58F0\u97F3","Sound")} <button id="sMute">${Ss?S("\u5173\u95ED","Off"):S("\u5F00\u542F","On")}\u3000 [ M ]</button></div><div class="row">${S("\u89C6\u89D2","Camera")} <button id="sCam">${y1()}\u3000 [ C ]</button></div>`,S("\u7EE7\u7EED\u6BD4\u8D5B","Resume")),ce("sMute").onclick=Am,ce("sCam").onclick=Cm)}function Am(){Ss=!Ss,ur(),uf(Ss),ce("wave").setAttribute("d",Ss?"M16 9l6 6m0-6-6 6":"M15 8q4 4 0 8m3-11q7 7 0 14"),ce("sMute")&&Qe("sMute",(Ss?S("\u5173\u95ED","Off"):S("\u5F00\u542F","On"))+"\u3000 [ M ]")}function y1(){return va===2?S("\u9AD8\u4F4D\u8DDF\u8F66","High chase"):S("\u7B2C\u4E00\u4EBA\u79F0","First person")}function Cm(){z&&(z.directed=!1),z?.overview&&Rf(),va=va===2?3:2,ce("sCam")&&Qe("sCam",y1()+"\u3000 [ C ]")}function cC(){Es("result"),Xr=kv(z,Ts.reel.clips(),St),ce("highlights").disabled=!Xr.length,ce("highlights").firstElementChild.textContent=Xr.length?S("\u7CBE\u5F69\u56DE\u653E\u3000\xB7\u3000","Highlights \xB7 ")+_c(Xr.length):S("\u672C\u5C40\u6682\u65E0\u7CBE\u5F69\u7247\u6BB5","No highlights this match"),ce("highlights").lastElementChild.hidden=!Xr.length;let t=!$n&&z.rank===1&&z.allies>0;t&&or("win");let e=(a,o)=>'<div class="row">'+a+"<strong>"+o+"</strong></div>",n=0,i=!1;try{let a="rift.1.wins."+At;n=+localStorage.getItem(a),!z.assisted&&t&&(n=n+1,localStorage.setItem(a,String(n)),i=!0)}catch{n=0}if($n){let a=z.bikes.find(l=>l.alive),o=a?At===0?[S("A \u961F","Team A"),S("B \u961F","Team B"),S("C \u961F","Team C"),S("D \u961F","Team D")][a.team]:At===1?a.team?S("\u8FFD\u51FB\u961F","Hunters"):S("\u72EC\u884C\u8F66\u624B","Solo rider"):a.name:"";Af(Ui[At]+S("   /   \u7EAF\u89C2\u6218"," / Spectator"),a?o+S("\u83B7\u80DC",At===1&&a.team?" win":" wins"):S("\u5168\u5458\u51FA\u5C40","No survivors"),e(S("\u6BD4\u8D5B\u65F6\u957F","Duration"),ws(z.time))+e(S("\u5B58\u6D3B\u8F66\u624B","Riders left"),z.left+" / "+z.bikes.length)+e(S("\u5BF9\u5C40\u7F16\u53F7","Match"),"#"+z.seed),z.replay?S("\u91CD\u770B\u672C\u5C40","Replay match"):S("\u518D\u770B\u4E00\u5C40","Watch another"));return}let r=gc.book.submit(z),s=e(S("\u4E2A\u4EBA\u5B58\u6D3B","Survival time"),ws(z.me.deadAt??z.time))+e(At===0?S("\u5168\u961F\u5C01\u9501","Team eliminations"):S("\u5C01\u9501\u5BF9\u624B","Eliminations"),z.me.squad.reduce((a,o)=>a+o.kills,0))+e(S("\u5BF9\u5C40\u7F16\u53F7","Match"),"#"+z.seed)+(!St&&!z.classic?e(S("\u672C\u5C40\u79F0\u53F7","Title"),ic(z.me,z.time).name):"")+(n?e(S("\u7D2F\u8BA1\u80DC\u573A","Total wins"),n):"");At===1&&!z.classic&&!St&&(s+=r?e(r.best?S("\u5237\u65B0\u7EAA\u5F55","New record"):S("\u672C\u673A\u6700\u4F73","Local best"),ws(r.record.ticks/120)):"<article>"+S("\u63A5\u7BA1\u6216\u6258\u7BA1\u7684\u5BF9\u5C40\u4E0D\u8BA1\u5165\u751F\u5B58\u699C\u3002","Takeovers and autopilot runs are unranked.")+"</article>"),Af((z.classic?S("\u7ECF\u5178 3.0","Classic 3.0"):Ui[At])+"   /   "+(St?S("AI \u89C2\u6218","AI match"):S("\u751F\u5B58\u8D5B","SURVIVAL")),t?At===0?S("\u8F66\u961F\u80DC\u5229","Team victory"):S("\u6700\u540E\u751F\u8FD8","Last rider"):z.left?At===1?S("\u7A81\u56F4\u5931\u8D25","Caught"):(At===0?S("\u8F66\u961F","Team "):"")+S("\u7B2C "+z.rank+" \u540D","Rank #"+z.rank):S("\u5168\u5458\u51FA\u5C40","No survivors"),(wf?"<article>"+wf+"</article>":"")+s,St?S("\u518D\u6B21\u89C2\u6218","Watch again"):S("\u518D\u6765\u4E00\u5C40","Play again")),At===1&&!z.classic&&!St&&(ce("resultScores").hidden=!1,Qe("resultScores",z.layout.name+S(" \xB7 \u751F\u5B58\u699C"," \xB7 Scores")+(r?.rank?"  #"+r.rank:"")+(r?.temporary?S(" \xB7 \u4E34\u65F6"," \xB7 Session"):"")+"  \u2197"))}function Cf(){dr=!1,$n=St=cr=!1,Xr=[],Ts=null,ce("watching").hidden=!0,va=2,Es("home"),z=null,Ai.reset()}function Tm(){tt==="pause"?(Es(i1),zo=performance.now(),ur()):tt==="guide"?Cf():["home","result"].includes(tt)&&No()}function _1(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?document.documentElement.requestFullscreen().catch(()=>ce("full").hidden=!0):document.documentElement.webkitRequestFullscreen?.()}var Ei=ce("broadcast");function Qy(t){Qe("broadcastTitle",t?S("\u56DE\u653E","Replays"):S("\u89C2\u6218","Spectate"));for(let e of["observe","watch","watchMode"])ce(e).hidden=t;for(let e of["library","spotlight","featured"])ce(e).hidden=!t;Ei.classList.toggle("replays",t),t&&!ce("tacticGrid").childElementCount&&oy(ce("tacticGrid"),e=>{Ei.close(),ur(),pc.open(null,{restore:ay},lm,fr[Gi],oC,e)}),Ei.showModal(),Ei.scrollTop=0}Ei.onclick=t=>{if(t.target!==Ei)return;let{left:e,right:n,top:i,bottom:r}=Ei.getBoundingClientRect();(t.clientX<e||t.clientX>n||t.clientY<i||t.clientY>r)&&Ei.close()};for(let[t,e]of Object.entries({start:No,hold:bf,order:Em,spectate:()=>Qy(!1),replays:()=>Qy(!0),dismiss:()=>Ei.close(),observe:()=>hr(!1,!0),intel:wm,switchCam:u1,rate:f1,autoCam:d1,jumpClip:p1,highlights:l1,review:c1,scope:Rf,liveMap:wm,angle:Cm,grade:m1,watch:()=>hr(),featured:()=>hr(!0),spotlight:o1,watching:g1,squad:()=>Hi(0),hunt:()=>Hi(1),solo:()=>Hi(2),resultScores:()=>gc.show("leaderboard"),resume:Tm,help:v1,again:No,back:Cf,audio:Am,full:_1}))ce(t).onclick=()=>{Ei.open&&t!=="dismiss"&&Ei.close(),e(),ce(t).blur()};var uc=null;ce("garage").onpointerdown=t=>{uc=t.clientX,t.currentTarget.setPointerCapture(t.pointerId)};ce("garage").onpointermove=t=>{uc!==null&&(Ai.orbit((t.clientX-uc)*.009),uc=t.clientX)};ce("garage").onlostpointercapture=()=>uc=null;ce("touch").oncontextmenu=t=>t.preventDefault();function M1(){oc()&&mc()}addEventListener("orientationchange",M1);matchMedia("(orientation: portrait)").addEventListener("change",M1);for(let t of[r1,s1])t.addEventListener("change",a1);addEventListener("pointerdown",t=>{t.pointerType==="touch"?Tf(!0):t.pointerType==="mouse"&&Tf(!1)},!0);addEventListener("keydown",t=>{let e=t.code;if(!(t.metaKey||t.altKey||t.ctrlKey)&&(/^(Key[WASDQ]|Arrow.*|Space|Enter|ShiftLeft|ShiftRight)$/.test(e)&&Tf(!1),!gc.panel.open)){if(Ei.open){!ce("observe").hidden&&!t.repeat&&(e==="KeyO"||e==="KeyV")&&ce(e==="KeyO"?"observe":"watch").click();return}if(!(pc.visible()||qr.key(t))){if(e==="KeyH"&&tt==="result"){l1();return}(e==="Enter"||e==="Space"&&tt==="home")&&document.activeElement?.tagName==="BUTTON"&&document.activeElement.matches(":focus-visible")&&!document.activeElement.closest("[hidden]")||((e.startsWith("Arrow")||["Space","Enter","Escape"].includes(e))&&t.preventDefault(),!t.repeat&&(dc.down(e),e==="KeyZ"&&wm(),e==="KeyL"&&c1(),e==="KeyN"&&u1(),e==="KeyY"&&f1(),e==="KeyD"&&d1(),e==="KeyJ"&&p1(),e==="KeyO"&&tt==="home"&&hr(!1,!0),e==="KeyT"&&g1(),e==="KeyQ"&&Em(),e==="KeyX"&&Rf(),e==="KeyV"&&tt==="home"&&hr(),e==="KeyG"&&m1(),e==="KeyM"&&Am(),e==="KeyF"&&_1(),e==="KeyC"&&Cm(),e==="Enter"&&Tm(),e==="KeyR"&&["pause","ride","result","end","start"].includes(tt)&&No(),e==="KeyB"&&tt==="pause"&&Cf(),(e==="Escape"||e==="KeyP")&&(tt==="pause"?Tm():["guide","result"].includes(tt)?Cf():bf()),tt==="home"&&(["KeyA","ArrowLeft"].includes(e)&&Hi((At+2)%3),["KeyD","ArrowRight"].includes(e)&&Hi((At+1)%3),e==="KeyH"&&v1())))}}});addEventListener("keyup",t=>dc.up(t.code));addEventListener("blur",()=>{mc(),bf()});document.addEventListener("visibilitychange",()=>{document.hidden&&bf(),zo=performance.now()});function uC(){let t=iC,e=176/(z.district?nt:156);if(t.clearRect(0,0,430,430),t.lineJoin="round",t.lineCap="round",t.fillStyle="#06132291",t.beginPath(),t.roundRect(39,39,352,352,z.district?zt*e:0),t.fill(),t.strokeStyle="#ffcb9c",t.lineWidth=3,t.stroke(),z.district){t.strokeStyle="#42ebff99";let i=Tt*e;t.beginPath(),t.roundRect(39+i,39+i,352-2*i,352-2*i,zt*e-i),t.lineWidth=2,t.stroke()}for(let i of z.district?z.layout.depths:An.slice(1)){if(i.cuts){for(let a of i.cuts)t.fillStyle=a.shaft?"#ff648bbb":"#ffb45c5e",t.fillRect(215+a.x0*e,215+a.z0*e,(a.x1-a.x0)*e,(a.z1-a.z0)*e);continue}if(i.code==="BASE"||i.road)continue;let r=Math.abs(i.height(z.focus.x,z.focus.z)-z.focus.y)<4;t.fillStyle=z.district?i.h>20?"#b18fff66":"#28e9c94a":i.axis?"#ffb9797a":Math.max(i.h,i.end)>15?"#b18fff51":"#28cfe942",t.strokeStyle=r?"#e7fcffcc":z.district?"#7dffe066":"#79e5ff55",t.lineWidth=1.5;let s=[215+i.x0*e,215+i.z0*e,(i.x1-i.x0)*e,(i.z1-i.z0)*e];t.fillRect(...s),t.strokeRect(...s)}if(z.district){t.lineWidth=1.6,t.strokeStyle="#7dbcde88",t.beginPath();let i=60*e;t.roundRect(39+i,39+i,352-2*i,352-2*i,(zt-60)*e),t.stroke();for(let r of z.layout.skyways){t.beginPath();for(let[a,o]of[[0,-yn],[r.span,-yn],[r.span,yn],[0,yn]]){let l=r.point(a,o);t.lineTo(215+l.x*e,215+l.z*e)}t.closePath();let s=r===z.focus.deck.road||r===z.focus.squad.runner?.shortcut?.road;t.fillStyle=s?"#c3ff586e":"#c3ff5825",t.strokeStyle=s?"#d7ff71":"#cdff7788",t.fill(),t.stroke()}}let n=St||!z.me.alive?z.focus.target:gs(z);for(let i=z.bikes.length-1;i>=0;i--){let r=z.bikes[i],s=r.team?r.dye:fr[Gi],a=215+r.x*e,o=215+r.z*e;{t.globalAlpha=Math.abs(r.y-z.focus.y)>5?.4:1,t.strokeStyle=s;for(let l of[!1,!0]){t.globalAlpha=l?.98:.19,t.lineWidth=l?4:2,t.beginPath();let c=!1;for(let h of r.trail)Math.abs(h.y-z.focus.y)<4===l?(t[c?"lineTo":"moveTo"](215+h.x*e,215+h.z*e),c=!0):c=!1;t.stroke()}t.globalAlpha=Math.abs(r.y-z.focus.y)>5?.52:1}if(!r.alive){t.globalAlpha=1;continue}r.elite&&(t.strokeStyle="#ffdc6b",t.lineWidth=3.6,t.beginPath(),t.moveTo(a,o-16),t.lineTo(a+15,o),t.lineTo(a,o+16),t.lineTo(a-15,o),t.closePath(),t.stroke()),t.save(),t.translate(a,o),t.rotate(Math.atan2(r.f.x,-r.f.z)),t.beginPath(),i!==z.focus.i?t.arc(0,0,8,0,Math.PI*2):(t.moveTo(0,-18),t.lineTo(13,14),t.lineTo(0,9),t.lineTo(-13,14),t.closePath()),t.lineWidth=i?3:4,t.fillStyle=s,t.strokeStyle=i?"#0c1327":"white",t.fill(),t.stroke(),t.restore(),t.globalAlpha=1}At===0&&n?.alive&&(t.beginPath(),t.arc(215+n.x*e,215+n.z*e,20+3*Math.sin(z.time*7),0,Math.PI*2),t.strokeStyle="#061222",t.lineWidth=9,t.stroke(),t.strokeStyle=St||!z.me.alive?"#fff4c6":"#52fff2",t.lineWidth=5,t.stroke())}function Rf(){!z?.district||z.crashView||!["start","ride","pause"].includes(tt)||(z.directed=!1,z.overview=!z.overview,Fo(!1))}function hC(t){let e=ce("sign"),n="",i=gs(z);if(i){let{direction:s,cue:a,metres:o}=mp(t,i);n=[i.name,o+S(" \u7C73"," m"),s,a].filter(Boolean).join(" \xB7 ")}else if(!t.bank&&t.alive){if(t.deck.road&&!t.air){let s=t.deck.road,a=s.s(t.x,t.z),o=t.f.x*s.dx+t.f.z*s.dz>0?s.span-a:a;n=s.label+S("\u3000 /\u3000 \u51FA\u53E3 "," / Exit ")+Math.max(0,Math.round(o))+" M"}else if(!t.air&&t.y>=z.layout.base-.01){let s=165;for(let a of z.layout.mouths){if(Math.abs(a.y-t.y)>1)continue;let o=a.x-t.x,l=a.z-t.z,c=o*t.f.x+l*t.f.z,h=o*t.r.x+l*t.r.z;c>24&&c<s&&Math.abs(h)<85&&c>Math.abs(h)*.65&&t.f.x*a.fx+t.f.z*a.fz>.38&&(s=c,n=(h<-9?S("\u2196\u3000\u5DE6\u5207","\u2196 Bear left"):h>9?S("\u53F3\u5207\u3000\u2197","Bear right \u2197"):S("\u2191\u3000\u76F4\u884C","\u2191 Straight"))+"\u3000 /\u3000 "+(a.road.kind==="tunnel"?a.up?S("\u4E0A\u884C ","Up "):S("\u4E0B\u884C ","Down "):"")+a.road.label+"\u3000 "+Math.round(Math.hypot(o,l))+" M")}if(!n&&t.y<-8){let a=1/0;for(let o of z.layout.mouths){if(!o.up||Math.abs(o.y-t.y)>1)continue;let l={x:o.x-o.fx*32,z:o.z-o.fz*32,y:o.y},{direction:c,metres:h}=mp(t,l);h>=a||(a=h,n=c+S(" \xB7 \u4E0A\u884C\u901A\u9053 "," \xB7 Exit ")+String(o.road.id).padStart(2,"0")+" \xB7 "+Math.round(Math.hypot(o.x-t.x,o.z-t.z))+" M")}}}}let r=t.squad.runner;if(!n&&r?.alive&&r.shortcut&&r!==t&&At!==2){let s=r.shortcut;n=r.name+(s.arrived?S("\u3000\u524D\u65B9\u62E6\u622A\u3000"," intercepting "):S("\u3000\u659C\u6865\u8FC2\u56DE\u3000"," flanking "))+s.enemy.name}if(e.hidden===!!n&&(e.hidden=!n),n){let s=i?"mark":"chord";e.dataset.kind!==s&&(e.dataset.kind=s,e.label=null,e.replaceChildren(document.createElement("b"))),e.firstChild.textContent!==n&&(e.firstChild.textContent=n)}}function S1(){z.crashView&&z.mapPilot&&(z.overview=!1,qr.close()),ce("destroyed").hidden=!z.crashView,ce("scope").disabled=!!z.crashView,z.mapPilot&&(!z.me.alive||z.over)&&Fo(!1),z.mapPilot&&Qe("pilot",sc(z)),ce("liveMap").disabled=tt!=="ride"||dr||!!z.crashView;let t=z.focus,e=z.elites?.filter(o=>o.alive).map(o=>o.name).join("\u3000");Qe("elite",e?S("\u7CBE\u82F1\u3000","Elite  ")+e:"");let n=t.alive&&(t.stress>.28||Math.abs(t.sway||0)>.19);ce("recovery").classList.toggle("onRail",!!t.bank&&!n),ce("recovery").hidden=!n&&!t.bank,(n||t.bank)&&Qe("recovery",n?S("\u5E73\u8861\u3000","Balance  ")+Math.round(Math.max(0,1-t.stress)*100)+"%":(t.bank.bend?S("\u8D34\u58C1\u8FC7\u5F2F","Banked turn"):S("\u8D34\u58C1\u884C\u9A76","Wall ride"))+(oc()?S("\u3000/\u3000\u817E\u8DC3\u8E6C\u79BB"," / Jump off"):S("\u3000/\u3000\u7A7A\u683C \u8E6C\u79BB"," / Space to jump off")));let i=z.left===2&&z.teams===2&&t.alive&&!z.classic;if(i){let o=z.bikes.find(l=>l.alive&&l!==t);Qe("status",S("\u6700\u7EC8\u5BF9\u51B3\u3000/\u3000","Duel / ")+o.name+"\u3000"+Math.round(t.p.distanceTo(o.p))+" M")}else if(At===0){let o=z.squads.map((l,c)=>'<span style="color:'+(c?l[0].dye:fr[Gi])+'">'+($n?[S("A \u961F","Team A"),S("B \u961F","Team B"),S("C \u961F","Team C"),S("D \u961F","Team D")]:[S("\u6211\u65B9","Us"),S("\u9752\u961F","Cyan"),S("\u73AB\u961F","Rose"),S("\u7D2B\u961F","Violet")])[c]+" "+l.filter(h=>h.alive).length+"</span>").join("");(ce("status").standings!==o||!ce("status").firstElementChild)&&(ce("status").standings=o,ce("status").innerHTML=o)}else Qe("status",z.classic?S("\u7ECF\u5178 3.0\u3000/\u3000#598945","Classic 3.0 / #598945"):"");ce("broadcastBar").hidden=dr||z.crashView||!(tt==="ride"&&(St||!z.me.alive)),ce("broadcastBar").hidden||(Qe("rate",(Uo?"":S("\u81EA\u52A8 ","Auto "))+h1()+"\xD7"),z.replay&&Qe("autoCam",z.directed?S("\u5BFC\u64AD\u4E2D","Directed"):S("\u6062\u590D\u5BFC\u64AD","Auto cam"))),ce("hud").classList.toggle("observing",St||!z.me.alive),$n?Qe("watching",(z.replay?S("\u7CBE\u9009\u56DE\u653E","Replay"):S("\u7EAF\u89C2\u6218","Spectator"))+"\u3000/\u3000"+t.name+"\u3000#"+z.seed):St&&z.me.alive&&!z.classic?Qe("watching",S("\u89C2\u6218\u3000/\u3000","Watching / ")+t.name+(oc()?S("\u3000\xB7\u3000\u70B9\u51FB\u63A5\u7BA1"," \xB7 Tap to ride"):S("\u3000\xB7\u3000T \u63A5\u7BA1"," \xB7 T to ride"))):!z.me.alive&&t.alive&&(ce("watching").hidden=!1,Qe("watching",S("\u5DF2\u51FA\u5C40\u3000/\u3000\u8DDF\u968F ","Out / Following ")+t.name)),Qe("tier",(t.bank?S("\u8D34\u58C1","Wall"):t.air?S("\u817E\u7A7A","Air"):t.deck.road?t.deck.road.label:t.deck.axis?S("\u5761\u9053","Ramp"):z.layout?.base<0&&t.y<-6?S("\u5730\u4E0B","Underground"):[S("\u5730\u9762","Ground"),S("\u4E2D\u5C42","Terrace"),S("\u9876\u5C42","Crown")][lx(t.y)])+"  /  "+Math.round(t.y)+" M"),z.directed||z.overview?ce("sign").hidden=!0:z.district&&hC(t),Qe("rank",z.left),Qe("elapsed",ws(z.time)),Qe("speed",String(Math.round((t.alive?t.speed:0)*3.6)).padStart(3,"0")),At===0&&Qe("order",(uo[z.squadMode]||"")+(oc()?"  \u21BB":"  [Q]")),ce("order").hidden=At!==0||!z.me.alive||i||St||!z.district||z.allies<2||tt!=="ride";let r=!St&&!z.classic&&z.me.alive?ic(z.me,z.time):null,s=S("\u5C01\u9501 ","KOs ")+t.kills;Qe("lap",r?r.name+" \xB7 "+s:s),ce("lap").style.color=r?.color??"",ce("titleProgress").hidden=!r,ce("titleProgress").hidden||(ce("titleProgress").style.color=r.color,ce("titleProgress").style.setProperty("--earned",r.progress.toFixed(3))),r&&r.tier>(z.lastTier??0)&&(hc="\u2726 "+r.name,fc=z.time+1.5,z.lastTier=r.tier),ce("power").style.width=t.energy*100+"%",ce("power").style.background=t.team===0?fr[Gi]:t.dye,Qe("burn",t.braking?S("\u5236\u52A8","BRAKE"):t.boost?S("\u51B2\u523A\u4E2D","BOOSTING"):t.grind>0?S("\u4FA7\u64E6\u6ED1\u884C","Glancing hit"):t.energy<=.14?S("\u6062\u590D\u4E2D","Charging"):S("\u51B2\u523A","BOOST"));let a=t.braking?"brake":t.boost?"boost":"drive";if(ce("dash").dataset.gear!==a&&(ce("dash").dataset.gear=a),Qe("percent",Math.round(t.energy*100)+"%"),Qe("ready",t.alive?t.jumpLock>0?S("\u8DC3\u5347\u51B7\u5374 ","Jump in ")+t.jumpLock.toFixed(1)+"s":t.energy<.32?S("\u8DC3\u5347 \xB7 \u80FD\u91CF\u4E0D\u8DB3","Jump \xB7 Low energy"):oc()?S("\u817E\u8DC3\u5C31\u7EEA","Jump ready"):S("\u7A7A\u683C   /   \u8DC3\u5347\u5C31\u7EEA","Space / Jump ready"):""),ce("ready").style.color=t.energy>=.32&&t.jumpLock<=0?"#99fffa":"#ffb581",tt==="ride"){let o=z.time<1.65&&!St?[S("\u540C\u8272\u961F\u53CB\u3000\xB7\u3000\u53CB\u4F24\u5F00\u542F","Same color \xB7 Friendly fire on"),S("\u51B2\u51FA\u5305\u56F4\uFF0C\u6D3B\u5230\u6700\u540E","Break through and survive"),S("\u5404\u81EA\u4E3A\u6218","Every rider for themselves")][At]:"",l=!St&&z.me.alive&&z.bikes[z.me.task?.helper],c=l?.alive&&l.task?.protect===z.me.i?l.name+(l.task.phase==="screen"?S("\u3000\u4FA7\u7FFC\u63A9\u62A4"," covering your flank"):S("\u3000\u6B63\u5728\u89E3\u56F4"," intercepting")):"";for(Qe("note",z.crashView?"":z.directed&&z.program.at()[3]||(z.time<fc?hc:c||o));xa.length&&xa[0].at+2<z.time;)xa.shift();ce("ticker").innerHTML=xa.map(h=>h.text).join("<br>")}else Qe("ticker","");(Mf<0||z.time-Mf>.045||z.over)&&(uC(),Mf=z.time)}var ma=0,e1=0,ko=0,cc=0,ga=1,Sf=0;function fC(t){if(lc||t<=0||!Number.isFinite(t)||(ko+=Math.min(t,.1),Sf++,ko<.45))return;let e=ko/Sf;cc=e<.0178?cc+ko:0;let n=ga;e>.0215?n=Math.max(.56,ga-(e>.034?.28:.16)):cc>=4&&(n=Math.min(1,ga+.12)),ga!==n&&(ga=n,cc=0,Ai.quality(ga)),Sf=ko=0}function Lo(t){let e=(t-zo)/1e3,n=te(e,0,.1);if(zo=t,document.hidden){requestAnimationFrame(Lo);return}if(pc.visible()){requestAnimationFrame(Lo);return}if(qr.paused()){Wr(null),requestAnimationFrame(Lo);return}if(tt==="ride"&&dr){let r=performance.now()+16;for(;z.stepN<z.program.jump&&!z.over&&performance.now()<r;)z.step(1/120,null),Ts.sample();if(z.stepN<z.program.jump&&!z.over){requestAnimationFrame(Lo);return}dr=!1,Ef(),n=0}let i=z?.time;if(e1+=n,tt==="start"){let r=Math.ceil(pa);pa-=n,z.intro=te((pa-.5)/2.45,0,1),pa<=0?(tt="ride",ma=0,or("go"),Qe("count",S("\u51FA\u53D1","GO"))):Math.ceil(pa)!==r&&(Qe("count",Math.ceil(pa)),or("tick"))}else if(tt==="ride"){ma=Math.min(.15,ma+n*h1());let r=dc.read(),s=performance.now()+9;for(;ma>=1/120&&!z.over&&(z.step(1/120,vy(z,St,r)),Ef(),Ai.track(z),Ts.sample(),dc.advance(r,1/120,z.me.jumpLock),ma-=1/120,!(ma>=1/120&&performance.now()>=s)););(z.time>.67||z.crashView)&&Qe("count",""),S1(),Wr(z,St||z.mapPilot||!z.me.alive),z.over&&(ac=.84,Es("end"),Qe("note",""),Qe("count",""),ce("watching").hidden=!0)}else tt==="end"&&(ac-=n,ac<.55&&Qe("count",$n?S("\u7ED3\u675F","FINISH"):z.allies?S("\u83B7\u80DC","WIN"):S("\u51FA\u5C40","OUT")),ac<0&&cC());if(qr.tick(n),!qr.visible()&&tt!=="pause"&&tt!=="result"){let r=z&&z.time>i?z.time-i:n,s=Ai.render(z,r,z?.crashView?0:va,e1,z?.directed&&!z.intro?z.program.lens:null);aC(z,s,fr[Gi]),fC(e)}requestAnimationFrame(Lo)}x1();Ai.render(null,0,0,0);ce("loading").hidden=!0;var Do=new URLSearchParams(location.hash.slice(1)),t1=gf.indexOf(Do.get("watch")),n1=gf.indexOf(Do.get("highlights")),Sm=gf.indexOf(Do.get("replay"));if(Do.get("replay")==="team-3")Hi(0),hr(hm,!0),addEventListener("pointerdown",ur,{once:!0});else if(n1>=0)Hi(n1),o1(),addEventListener("pointerdown",ur,{once:!0});else if(Sm>=0)Hi(Sm),hr(bo[Sm],!0),addEventListener("pointerdown",ur,{once:!0});else if(t1>=0){Hi(t1);let t=Number(Do.get("arena"));Dn.has(t)&&gc.select(t);let e=Number(Do.get("seed"));hr(!1,!0,Number.isInteger(e)&&e>0&&e<=9999999?e:void 0),addEventListener("pointerdown",ur,{once:!0})}zo=performance.now();requestAnimationFrame(Lo);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
