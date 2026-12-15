(()=>{var sg=Object.defineProperty;var qM=(t,e,n)=>e in t?sg(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var YM=(t,e)=>{for(var n in e)sg(t,n,{get:e[n],enumerable:!0})};var qn=(t,e,n)=>qM(t,typeof e!="symbol"?e+"":e,n);function jM(t){return/^zh(?:$|[-_])/i.test(t)?"zh-CN":"en"}var kd=typeof document>"u"?"zh-CN":jM(navigator.language||navigator.languages?.[0]||"en"),hr=kd==="zh-CN",w=(t,e)=>hr?t:e;var ou={\u62D6\u52A8\u65CB\u8F6C\u8F66\u8EAB:"Drag to rotate the bike",\u5149\u5899\u751F\u5B58:"Light Wall Survival",\u89C2\u6218:"Spectate",\u56DE\u653E:"Replays",\u7ECF\u5178\u6218\u672F:"Classic tactics","\u5168\u90E8\u9009\u81EA\u6B63\u5E38\u53D1\u8F66\u7684 AI \u5BF9\u5C40\u3002\u6253\u5F00\u7247\u6BB5\u53EF\u4ECE\u53D1\u8F66\u5F00\u59CB\u89C2\u6218\u3002":"All clips come from standard AI matches. Open a clip to watch from the start.",\u5173\u95ED:"Close","\u5168\u573A\u7531 AI \u9A7E\u9A76":"All riders are AI-controlled",\u968F\u65F6\u63A5\u624B\u81EA\u5DF1\u7684\u8D5B\u8F66:"Take over while your rider is in play",\u5F00\u5C40\u89C2\u6218:"Spectate",\u751F\u5B58\u699C:"Scores",\u8F66\u961F\u6218:"Team Battle",\u5355\u8F66\u7A81\u56F4:"Breakout",\u81EA\u7531\u751F\u5B58:"Free-for-All",\u8FDB\u5165\u7ADE\u6280\u573A:"Enter Arena",\u56DE\u8F66:"ENTER",\u7CBE\u5F69\u56DE\u653E:"Highlights",\u7ECF\u5178\u56DE\u653E:"Classic replay",\u7A7A\u4E2D\u622A\u51FB:"Air intercept",\u53EF\u63A5\u7BA1\u89C2\u6218:"Watch & Take Over",\u9A7E\u9A76\u6307\u5357:"Rider Guide",\u5207\u6362\u8D5B\u5236:"Change mode",\u8F66\u8EAB\u6D82\u88C5:"Paint",\u62D6\u52A8\u65CB\u8F6C:"DRAG TO ROTATE","\u753B\u8D28 G":"Quality G",\u753B\u8D28:"Quality",\u81EA\u52A8:"Auto",\u58F0\u97F3:"Sound","\u58F0\u97F3 M":"Sound M",\u5168\u5C4F:"Fullscreen","\u5168\u5C4F F":"Fullscreen F",\u6218\u672F\u663E\u793A:"Tactics",\u5207\u6362\u8F66\u624B:"Next rider","\u5207\u6362\u64AD\u653E\u901F\u5EA6 [Y]":"Playback speed [Y]",\u770B\u5939\u51FB:"Jump to pincer","\u6682\u505C Esc":"Pause Esc",\u5207\u6362\u89C6\u89D2:"Switch camera","\u5207\u6362\u89C6\u89D2 C":"Switch camera C","\u6218\u672F\u5730\u56FE Z":"Tactical map Z",\u6218\u672F\u5730\u56FE:"Map","\u6218\u672F\u4FEF\u89C6 X":"Overhead view X",\u6218\u672F\u4FEF\u89C6:"Overhead",\u51B2\u523A:"Boost",\u8F6C\u5411:"Steer",\u52A0\u901F:"Gas",\u5239\u8F66:"Brake",\u7A7A\u683C:"Space",\u817E\u8DC3:"Jump",\u89C6\u89D2:"Camera",\u5B8C\u5168\u51FB\u6BC1:"Destroyed","\u5DE6\u53F3\u6ED1\u52A8\u8F6C\u5411\uFF0C\u677E\u5F00\u56DE\u6B63":"Slide left or right to steer. Release to center.",\u8DEF\u7EBF\u56DE\u653E:"Route replay","\u56DE\u8F66 \u21B5":"ENTER \u21B5",\u91CD\u65B0\u5F00\u59CB:"Restart",\u8FD4\u56DE\u8F66\u5E93:"Garage",\u6218\u672F\u4E0E\u8DEF\u7EBF\u56DE\u653E:"Tactics and route replay","\u5173\u95ED\u3000ESC":"Close ESC",\u5168\u573A\u8F66\u624B\u4E0E\u8F68\u8FF9:"Riders and tracks","\u5207\u6362\u8F66\u961F\u6A21\u5F0F Q":"Cycle squad mode Q",\u8F66\u624B:"Rider",\u67E5\u770B\u65F6\u95F4:"Replay time",\u8DEF\u7EBF\u7C7B\u578B:"Route type",\u884C\u9A76\u8DEF\u7EBF:"Tracks",\u5149\u5899\u8DEF\u7EBF:"Light walls",\u56DE\u653E\u89C6\u89D2:"Replay camera",\u5BFC\u64AD:"Director",\u4E3B\u89D2\u8DDF\u8F66:"Follow rider",\u7B2C\u4E00\u4EBA\u79F0:"First person",\u4FEF\u89C6:"Overhead",\u89C2\u770B\u5168\u5C40:"Full match","\u8FD4\u56DE\u7ED3\u7B97\u3000ESC":"Results ESC",\u7CBE\u5F69\u7247\u6BB5:"Highlight clip",\u6682\u505C:"Pause",\u4ECE\u5934\u770B:"Restart",\u91CD\u70B9\u6162\u653E:"Slow highlights",\u518D\u6B21\u4FDD\u5B58:"Save again","\u5BFC\u51FA MP4":"Export MP4","RIFT\u3000 //\u3000 \u6B63\u5728\u88C5\u914D\u8D5B\u8F66":"RIFT  //  Assembling bikes",\u590D\u5236\u94FE\u63A5:"Copy link",\u6B63\u5728\u52A0\u8F7D\u7ADE\u6280\u573A:"Loading arena",\u91CD\u65B0\u52A0\u8F7D:"Retry","\u8BF7\u5F00\u542F JavaScript \u540E\u5237\u65B0\u9875\u9762\u3002":"Enable JavaScript and reload."};function rg(){if(document.documentElement.lang=kd,hr)return;document.title=document.title.replace("\u5149\u5899\u751F\u5B58","Light Wall Survival");for(let n of document.querySelectorAll('meta[name=description],meta[property="og:description"]'))n.content="Ride across three levels, jump light walls and coordinate with your squad. Play, spectate or watch highlights.";let t=document.querySelector('meta[property="og:title"]');t&&(t.content=document.title);let e=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);for(;e.nextNode();){let n=e.currentNode;if(n.parentElement.tagName==="SCRIPT")continue;let i=n.data.trim();Object.hasOwn(ou,i)&&(n.data=n.data.replace(i,ou[i]))}for(let n of document.querySelectorAll("[title],[aria-label]"))for(let i of["title","aria-label"]){let s=n.getAttribute(i);Object.hasOwn(ou,s)&&n.setAttribute(i,ou[s])}}var ZM={\u534F\u540C\u4F5C\u6218:"Team play",\u4E24\u7FFC\u5939\u903C:"Pincer",\u7A7A\u4E2D\u62E6\u622A:"Air intercept",\u8FD1\u8DDD\u5C01\u9501:"Close block",\u8DC3\u5899\u7A81\u56F4:"Wall vault",\u8FDE\u7EED\u5C01\u9501:"Streak",\u7A81\u56F4\u53CD\u51FB:"Counter",\u51B3\u80DC\u5C01\u9501:"Winning block",\u6DF7\u6218\u622A\u51FB:"Melee intercept",\u7A7A\u4E2D\u53CC\u622A:"Double air intercept",\u6211\u7684\u51FA\u5C40:"My elimination",\u51B3\u80DC:"Match point"};function Is(t){return hr?t:t.split(" \xB7 ").map(e=>ZM[e]??e).join(" \xB7 ")}function au(t){return t+(hr?" \u6BB5":t===1?" clip":" clips")}function og(t,e,n,i){let s=new Set,r=new Map,o=0,a=0,l=null,c=0;function u(v){if(l?.id!==v.pointerId)return;let _=(v.clientX-l.center)/l.travel,y=Math.min(1,Math.max(0,(Math.abs(_)-.14)/.86)),M=y?Math.sign(_)*y*(.65+.35*y):0;c!==M&&(c=M,i.style.setProperty("--turn",c),i.setAttribute("aria-valuenow",Math.round(c*100)))}function h(){l&&(l=null,c=0,i.classList.remove("down"),i.style.removeProperty("--turn"),i.setAttribute("aria-valuenow","0"))}i&&(i.onpointerdown=v=>{if(v.preventDefault(),l||!e()||v.button!==0)return;let{left:_,width:y}=i.getBoundingClientRect();i.setPointerCapture(v.pointerId),l={id:v.pointerId,center:_+y/2,travel:y*.33},i.classList.add("down"),u(v)},i.onpointermove=u,i.onpointerup=i.onpointercancel=i.onlostpointercapture=v=>{l?.id===v.pointerId&&h()});function d(v){(v==="KeyS"||v==="ArrowDown")&&n()&&(a=.067),(v==="Space"||v==="KeyE")&&(o=.17)}function f(v){e()&&(s.add(v),d(v))}function g(v,_){if(s.has(v)||s.has(_))return!0;for(let{dataset:y}of r.values())if(y.key===v||y.key===_)return!0;return!1}for(let v of t){v.onpointerdown=y=>{y.preventDefault(),e()&&(v.setPointerCapture(y.pointerId),r.set(y.pointerId,v),d(v.dataset.key),v.classList.add("down"))};let _=y=>{r.get(y.pointerId)===v&&(r.delete(y.pointerId),[...r.values()].includes(v)||v.classList.remove("down"))};v.onpointerup=v.onpointercancel=v.onlostpointercapture=_}function x(){h(),a=o=0,s.clear();for(let v of r.values())v.classList.remove("down");r.clear()}function m(){return{steer:c||+g("ArrowRight","KeyD")-g("ArrowLeft","KeyA"),gas:g("ArrowUp","KeyW"),brake:g("ArrowDown","KeyS")||a>0,jump:o>0,boost:g("ShiftLeft","ShiftRight")}}function p(v,_,y){a>0&&(a=Math.max(0,a-_),a||(v.brake=g("KeyS","ArrowDown"))),v.jump&&(o=y>5.96?0:Math.max(0,o-_),v.jump=o>0)}return{down:f,up:v=>s.delete(v),clear:x,read:m,advance:p}}var zg=0,mp=1,Lg=2;var gp=1,Dg=2,fs=3,Ji=0,Pn=1,Dt=2,Ws=0,Us=1,kn=2,xp=3,vp=4,Ng=5,Mr=100,Ug=101,Fg=102,Og=103,Bg=104,Vg=200,Hg=201,Gg=202,Wg=203,Nu=204,Uu=205,Xg=206,qg=207,Yg=208,jg=209,Zg=210,Kg=211,Jg=212,$g=213,Qg=214,uf=0,Ra=1,ff=2,ro=3,hf=4,df=5,pf=6,mf=7,yp=0,ex=1,tx=2,Xs=0,nx=1,ix=2,sx=3,rx=4,ox=5,ax=6,lx=7;var _p=300,go=301,xo=302,gf=303,xf=304,oc=306,Ma=1e3,yr=1001,Fu=1002,li=1003,cx=1004;var ac=1005;var $i=1006,vf=1007;var Er=1008;var hs=1009,Mp=1010,wp=1011,Ia=1012,yf=1013,ds=1014,Qi=1015,Pa=1016,_f=1017,Mf=1018,ka=1020,Sp=35902,Tp=35899,Ap=1021,Ep=1022,Ni=1023,wa=1026,za=1027,wf=1028,Sf=1029,bp=1030,Tf=1031;var Af=1033,lc=33776,cc=33777,uc=33778,fc=33779,Ef=35840,bf=35841,Cf=35842,Rf=35843,If=36196,Pf=37492,kf=37496,zf=37808,Lf=37809,Df=37810,Nf=37811,Uf=37812,Ff=37813,Of=37814,Bf=37815,Vf=37816,Hf=37817,Gf=37818,Wf=37819,Xf=37820,qf=37821,Yf=36492,jf=36494,Zf=36495,Kf=36283,Jf=36284,$f=36285,Qf=36286;var Bl=2300,Ou=2301,Du=2302,op=2400,ap=2401,lp=2402;var ux=3200,fx=3201;var hx=0,dx=1,qs="",Tn="srgb",oo="srgb-linear",Vl="linear",zt="srgb";var so=7680;var cp=519,px=512,mx=513,gx=514,Cp=515,xx=516,vx=517,yx=518,_x=519,Bu=35044,vo=35048;var Rp="300 es",Ki=2e3,Hl=2001;var Fs=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let n=this._listeners;if(n===void 0)return;let i=n[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zd=Math.PI/180,Vu=180/Math.PI;function _r(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Fn[t&255]+Fn[t>>8&255]+Fn[t>>16&255]+Fn[t>>24&255]+"-"+Fn[e&255]+Fn[e>>8&255]+"-"+Fn[e>>16&15|64]+Fn[e>>24&255]+"-"+Fn[n&63|128]+Fn[n>>8&255]+"-"+Fn[n>>16&255]+Fn[n>>24&255]+Fn[i&255]+Fn[i>>8&255]+Fn[i>>16&255]+Fn[i>>24&255]).toLowerCase()}function xt(t,e,n){return Math.max(e,Math.min(n,t))}function KM(t,e){return(t%e+e)%e}function Ld(t,e,n){return(1-n)*t+n*e}function cs(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Ot(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var Je=class t{constructor(e=0,n=0){t.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=xt(this.x,e.x,n.x),this.y=xt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=xt(this.x,e,n),this.y=xt(this.y,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Os=class{constructor(e=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=s}static slerpFlat(e,n,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[n+0]=l,e[n+1]=c,e[n+2]=u,e[n+3]=h;return}if(a===1){e[n+0]=d,e[n+1]=f,e[n+2]=g,e[n+3]=x;return}if(h!==x||l!==d||c!==f||u!==g){let m=1-a,p=l*d+c*f+u*g+h*x,v=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let M=Math.sqrt(_),A=Math.atan2(M,p*v);m=Math.sin(m*A)/M,a=Math.sin(a*A)/M}let y=a*v;if(l=l*m+d*y,c=c*m+f*y,u=u*m+g*y,h=h*m+x*y,m===1-a){let M=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=M,c*=M,u*=M,h*=M}}e[n]=l,e[n+1]=c,e[n+2]=u,e[n+3]=h}static multiplyQuaternionsFlat(e,n,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[n]=a*g+u*h+l*f-c*d,e[n+1]=l*g+u*d+c*h-a*f,e[n+2]=c*g+u*f+a*d-l*h,e[n+3]=u*g-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,s){return this._x=e,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],s=n[4],r=n[8],o=n[1],a=n[5],l=n[9],c=n[2],u=n[6],h=n[10],d=i+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>h){let f=2*Math.sqrt(1+i-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-i-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,s=e._y,r=e._z,o=e._w,a=n._x,l=n._y,c=n._z,u=n._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-n;return this._w=f*o+n*this._w,this._x=f*i+n*this._x,this._y=f*s+n*this._y,this._z=f*r+n*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-n)*u)/c,d=Math.sin(n*u)/c;return this._w=o*h+this._w*d,this._x=i*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(n),r*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class t{constructor(e=0,n=0,i=0){t.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(ag.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(ag.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let n=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*n-r*s),h=2*(r*i-o*n);return this.x=n+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=xt(this.x,e.x,n.x),this.y=xt(this.y,e.y,n.y),this.z=xt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=xt(this.x,e,n),this.y=xt(this.y,e,n),this.z=xt(this.z,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,s=e.y,r=e.z,o=n.x,a=n.y,l=n.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Dd.copy(this).projectOnVector(e),this.sub(Dd)}reflect(e){return this.sub(Dd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return n*n+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let s=Math.sin(n)*e;return this.x=s*Math.sin(i),this.y=Math.cos(n)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dd=new Y,ag=new Os,ct=class t{constructor(e,n,i,s,r,o,a,l,c){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,o,a,l,c)}set(e,n,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=n,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],f=i[5],g=i[8],x=s[0],m=s[3],p=s[6],v=s[1],_=s[4],y=s[7],M=s[2],A=s[5],E=s[8];return r[0]=o*x+a*v+l*M,r[3]=o*m+a*_+l*A,r[6]=o*p+a*y+l*E,r[1]=c*x+u*v+h*M,r[4]=c*m+u*_+h*A,r[7]=c*p+u*y+h*E,r[2]=d*x+f*v+g*M,r[5]=d*m+f*_+g*A,r[8]=d*p+f*y+g*E,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return n*o*u-n*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,g=n*h+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(s*c-u*i)*x,e[2]=(a*i-s*o)*x,e[3]=d*x,e[4]=(u*n-s*l)*x,e[5]=(s*r-a*n)*x,e[6]=f*x,e[7]=(i*l-c*n)*x,e[8]=(o*n-i*r)*x,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+n,0,0,1),this}scale(e,n){return this.premultiply(Nd.makeScale(e,n)),this}rotate(e){return this.premultiply(Nd.makeRotation(-e)),this}translate(e,n){return this.premultiply(Nd.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Nd=new ct;function Ip(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Gl(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Mx(){let t=Gl("canvas");return t.style.display="block",t}var lg={};function Sa(t){t in lg||(lg[t]=!0,console.warn(t))}function wx(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var cg=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ug=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function JM(){let t={enabled:!0,workingColorSpace:oo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===zt&&(s.r=Ns(s.r),s.g=Ns(s.g),s.b=Ns(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===zt&&(s.r=_a(s.r),s.g=_a(s.g),s.b=_a(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qs?Vl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Sa("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Sa("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[oo]:{primaries:e,whitePoint:i,transfer:Vl,toXYZ:cg,fromXYZ:ug,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:e,whitePoint:i,transfer:zt,toXYZ:cg,fromXYZ:ug,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),t}var At=JM();function Ns(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function _a(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var ia,Hu=class{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ia===void 0&&(ia=Gl("canvas")),ia.width=e.width,ia.height=e.height;let s=ia.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ia}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=Gl("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ns(r[o]/255)*255;return i.putImageData(s,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Ns(n[i]/255)*255):n[i]=Ns(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$M=0,Ta=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$M++}),this.uuid=_r(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?e.set(n.displayHeight,n.displayWidth,0):n!==null?e.set(n.width,n.height,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ud(s[o].image)):r.push(Ud(s[o]))}else r=Ud(s);i.url=r}return n||(e.images[this.uuid]=i),i}};function Ud(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Hu.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var QM=0,Fd=new Y,jn=class t extends Fs{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=yr,s=yr,r=$i,o=Er,a=Ni,l=hs,c=t.DEFAULT_ANISOTROPY,u=qs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:QM++}),this.uuid=_r(),this.name="",this.source=new Ta(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Fd).x}get height(){return this.source.getSize(Fd).y}get depth(){return this.source.getSize(Fd).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let n in e){let i=e[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_p)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ma:e.x=e.x-Math.floor(e.x);break;case yr:e.x=e.x<0?0:1;break;case Fu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ma:e.y=e.y-Math.floor(e.y);break;case yr:e.y=e.y<0?0:1;break;case Fu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=_p;jn.DEFAULT_ANISOTROPY=1;var Yt=class t{constructor(e=0,n=0,i=0,s=1){t.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,s){return this.x=e,this.y=n,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*n+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*n+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*n+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let _=(c+1)/2,y=(f+1)/2,M=(p+1)/2,A=(u+d)/4,E=(h+x)/4,b=(g+m)/4;return _>y&&_>M?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=A/i,r=E/i):y>M?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=A/s,r=b/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=E/r,s=b/r),this.set(i,s,r,n),this}let v=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(h-x)/v,this.z=(d-u)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=xt(this.x,e.x,n.x),this.y=xt(this.y,e.y,n.y),this.z=xt(this.z,e.z,n.z),this.w=xt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=xt(this.x,e,n),this.y=xt(this.y,e,n),this.z=xt(this.z,e,n),this.w=xt(this.w,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gu=class extends Fs{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$i,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Yt(0,0,e,n),this.scissorTest=!1,this.viewport=new Yt(0,0,e,n);let s={width:e,height:n,depth:i.depth},r=new jn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let n={minFilter:$i,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},e.textures[n].image);this.textures[n].source=new Ta(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Li=class extends Gu{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},Wl=class extends jn{constructor(e=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=li,this.minFilter=li,this.wrapR=yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wu=class extends jn{constructor(e=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=li,this.minFilter=li,this.wrapR=yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Di=class{constructor(e=new Y(1/0,1/0,1/0),n=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Yi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Yi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=Yi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Yi):Yi.fromBufferAttribute(r,o),Yi.applyMatrix4(e.matrixWorld),this.expandByPoint(Yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),lu.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),lu.copy(i.boundingBox)),lu.applyMatrix4(e.matrixWorld),this.union(lu)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yi),Yi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Il),cu.subVectors(this.max,Il),sa.subVectors(e.a,Il),ra.subVectors(e.b,Il),oa.subVectors(e.c,Il),dr.subVectors(ra,sa),pr.subVectors(oa,ra),eo.subVectors(sa,oa);let n=[0,-dr.z,dr.y,0,-pr.z,pr.y,0,-eo.z,eo.y,dr.z,0,-dr.x,pr.z,0,-pr.x,eo.z,0,-eo.x,-dr.y,dr.x,0,-pr.y,pr.x,0,-eo.y,eo.x,0];return!Od(n,sa,ra,oa,cu)||(n=[1,0,0,0,1,0,0,0,1],!Od(n,sa,ra,oa,cu))?!1:(uu.crossVectors(dr,pr),n=[uu.x,uu.y,uu.z],Od(n,sa,ra,oa,cu))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ps[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ps[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ps[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ps[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ps[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ps[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ps[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ps[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ps),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ps=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Yi=new Y,lu=new Di,sa=new Y,ra=new Y,oa=new Y,dr=new Y,pr=new Y,eo=new Y,Il=new Y,cu=new Y,uu=new Y,to=new Y;function Od(t,e,n,i,s){for(let r=0,o=t.length-3;r<=o;r+=3){to.fromArray(t,r);let a=s.x*Math.abs(to.x)+s.y*Math.abs(to.y)+s.z*Math.abs(to.z),l=e.dot(to),c=n.dot(to),u=i.dot(to);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var ew=new Di,Pl=new Y,Bd=new Y,Zn=class{constructor(e=new Y,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):ew.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pl.subVectors(e,this.center);let n=Pl.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(Pl,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pl.copy(e.center).add(Bd)),this.expandByPoint(Pl.copy(e.center).sub(Bd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ks=new Y,Vd=new Y,fu=new Y,mr=new Y,Hd=new Y,hu=new Y,Gd=new Y,ao=class{constructor(e=new Y,n=new Y(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ks)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=ks.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(ks.copy(this.origin).addScaledVector(this.direction,n),ks.distanceToSquared(e))}distanceSqToSegment(e,n,i,s){Vd.copy(e).add(n).multiplyScalar(.5),fu.copy(n).sub(e).normalize(),mr.copy(this.origin).sub(Vd);let r=e.distanceTo(n)*.5,o=-this.direction.dot(fu),a=mr.dot(this.direction),l=-mr.dot(fu),c=mr.lengthSq(),u=Math.abs(1-o*o),h,d,f,g;if(u>0)if(h=o*l-a,d=o*a-l,g=r*u,h>=0)if(d>=-g)if(d<=g){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Vd).addScaledVector(fu,d),f}intersectSphere(e,n){ks.subVectors(e.center,this.origin);let i=ks.dot(this.direction),s=ks.dot(ks)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(e){return this.intersectBox(e,ks)!==null}intersectTriangle(e,n,i,s,r){Hd.subVectors(n,e),hu.subVectors(i,e),Gd.crossVectors(Hd,hu);let o=this.direction.dot(Gd),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;mr.subVectors(this.origin,e);let l=a*this.direction.dot(hu.crossVectors(mr,hu));if(l<0)return null;let c=a*this.direction.dot(Hd.cross(mr));if(c<0||l+c>o)return null;let u=-a*mr.dot(Gd);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},It=class t{constructor(e,n,i,s,r,o,a,l,c,u,h,d,f,g,x,m){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,o,a,l,c,u,h,d,f,g,x,m)}set(e,n,i,s,r,o,a,l,c,u,h,d,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=n,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){let n=this.elements,i=e.elements,s=1/aa.setFromMatrixColumn(e,0).length(),r=1/aa.setFromMatrixColumn(e,1).length(),o=1/aa.setFromMatrixColumn(e,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,g=a*u,x=a*h;n[0]=l*u,n[4]=-l*h,n[8]=c,n[1]=f+g*c,n[5]=d-x*c,n[9]=-a*l,n[2]=x-d*c,n[6]=g+f*c,n[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,g=c*u,x=c*h;n[0]=d+x*a,n[4]=g*a-f,n[8]=o*c,n[1]=o*h,n[5]=o*u,n[9]=-a,n[2]=f*a-g,n[6]=x+d*a,n[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,g=c*u,x=c*h;n[0]=d-x*a,n[4]=-o*h,n[8]=g+f*a,n[1]=f+g*a,n[5]=o*u,n[9]=x-d*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,g=a*u,x=a*h;n[0]=l*u,n[4]=g*c-f,n[8]=d*c+x,n[1]=l*h,n[5]=x*c+d,n[9]=f*c-g,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,x=a*c;n[0]=l*u,n[4]=x-d*h,n[8]=g*h+f,n[1]=h,n[5]=o*u,n[9]=-a*u,n[2]=-c*u,n[6]=f*h+g,n[10]=d-x*h}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,x=a*c;n[0]=l*u,n[4]=-h,n[8]=c*u,n[1]=d*h+x,n[5]=o*u,n[9]=f*h-g,n[2]=g*h-f,n[6]=a*u,n[10]=x*h+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tw,e,nw)}lookAt(e,n,i){let s=this.elements;return xi.subVectors(e,n),xi.lengthSq()===0&&(xi.z=1),xi.normalize(),gr.crossVectors(i,xi),gr.lengthSq()===0&&(Math.abs(i.z)===1?xi.x+=1e-4:xi.z+=1e-4,xi.normalize(),gr.crossVectors(i,xi)),gr.normalize(),du.crossVectors(xi,gr),s[0]=gr.x,s[4]=du.x,s[8]=xi.x,s[1]=gr.y,s[5]=du.y,s[9]=xi.y,s[2]=gr.z,s[6]=du.z,s[10]=xi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],v=i[3],_=i[7],y=i[11],M=i[15],A=s[0],E=s[4],b=s[8],T=s[12],S=s[1],R=s[5],k=s[9],L=s[13],F=s[2],V=s[6],D=s[10],I=s[14],C=s[3],O=s[7],H=s[11],J=s[15];return r[0]=o*A+a*S+l*F+c*C,r[4]=o*E+a*R+l*V+c*O,r[8]=o*b+a*k+l*D+c*H,r[12]=o*T+a*L+l*I+c*J,r[1]=u*A+h*S+d*F+f*C,r[5]=u*E+h*R+d*V+f*O,r[9]=u*b+h*k+d*D+f*H,r[13]=u*T+h*L+d*I+f*J,r[2]=g*A+x*S+m*F+p*C,r[6]=g*E+x*R+m*V+p*O,r[10]=g*b+x*k+m*D+p*H,r[14]=g*T+x*L+m*I+p*J,r[3]=v*A+_*S+y*F+M*C,r[7]=v*E+_*R+y*V+M*O,r[11]=v*b+_*k+y*D+M*H,r[15]=v*T+_*L+y*I+M*J,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*l*h-s*c*h-r*a*d+i*c*d+s*a*f-i*l*f)+x*(+n*l*f-n*c*d+r*o*d-s*o*f+s*c*u-r*l*u)+m*(+n*c*h-n*a*f-r*o*h+i*o*f+r*a*u-i*c*u)+p*(-s*a*u-n*l*h+n*a*d+s*o*h-i*o*d+i*l*u)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=n,s[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],v=h*m*c-x*d*c+x*l*f-a*m*f-h*l*p+a*d*p,_=g*d*c-u*m*c-g*l*f+o*m*f+u*l*p-o*d*p,y=u*x*c-g*h*c+g*a*f-o*x*f-u*a*p+o*h*p,M=g*h*l-u*x*l-g*a*d+o*x*d+u*a*m-o*h*m,A=n*v+i*_+s*y+r*M;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/A;return e[0]=v*E,e[1]=(x*d*r-h*m*r-x*s*f+i*m*f+h*s*p-i*d*p)*E,e[2]=(a*m*r-x*l*r+x*s*c-i*m*c-a*s*p+i*l*p)*E,e[3]=(h*l*r-a*d*r-h*s*c+i*d*c+a*s*f-i*l*f)*E,e[4]=_*E,e[5]=(u*m*r-g*d*r+g*s*f-n*m*f-u*s*p+n*d*p)*E,e[6]=(g*l*r-o*m*r-g*s*c+n*m*c+o*s*p-n*l*p)*E,e[7]=(o*d*r-u*l*r+u*s*c-n*d*c-o*s*f+n*l*f)*E,e[8]=y*E,e[9]=(g*h*r-u*x*r-g*i*f+n*x*f+u*i*p-n*h*p)*E,e[10]=(o*x*r-g*a*r+g*i*c-n*x*c-o*i*p+n*a*p)*E,e[11]=(u*a*r-o*h*r-u*i*c+n*h*c+o*i*f-n*a*f)*E,e[12]=M*E,e[13]=(u*x*s-g*h*s+g*i*d-n*x*d-u*i*m+n*h*m)*E,e[14]=(g*a*s-o*x*s-g*i*l+n*x*l+o*i*m-n*a*m)*E,e[15]=(o*h*s-u*a*s+u*i*l-n*h*l-o*i*d+n*a*d)*E,this}scale(e){let n=this.elements,i=e.x,s=e.y,r=e.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,n,s,1,0,0,0,0,1),this}compose(e,n,i){let s=this.elements,r=n._x,o=n._y,a=n._z,l=n._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,g=r*h,x=o*u,m=o*h,p=a*h,v=l*c,_=l*u,y=l*h,M=i.x,A=i.y,E=i.z;return s[0]=(1-(x+p))*M,s[1]=(f+y)*M,s[2]=(g-_)*M,s[3]=0,s[4]=(f-y)*A,s[5]=(1-(d+p))*A,s[6]=(m+v)*A,s[7]=0,s[8]=(g+_)*E,s[9]=(m-v)*E,s[10]=(1-(d+x))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,n,i){let s=this.elements,r=aa.set(s[0],s[1],s[2]).length(),o=aa.set(s[4],s[5],s[6]).length(),a=aa.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ji.copy(this);let c=1/r,u=1/o,h=1/a;return ji.elements[0]*=c,ji.elements[1]*=c,ji.elements[2]*=c,ji.elements[4]*=u,ji.elements[5]*=u,ji.elements[6]*=u,ji.elements[8]*=h,ji.elements[9]*=h,ji.elements[10]*=h,n.setFromRotationMatrix(ji),i.x=r,i.y=o,i.z=a,this}makePerspective(e,n,i,s,r,o,a=Ki,l=!1){let c=this.elements,u=2*r/(n-e),h=2*r/(i-s),d=(n+e)/(n-e),f=(i+s)/(i-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===Ki)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Hl)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,s,r,o,a=Ki,l=!1){let c=this.elements,u=2/(n-e),h=2/(i-s),d=-(n+e)/(n-e),f=-(i+s)/(i-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===Ki)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Hl)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},aa=new Y,ji=new It,tw=new Y(0,0,0),nw=new Y(1,1,1),gr=new Y,du=new Y,xi=new Y,fg=new It,hg=new Os,us=class t{constructor(e=0,n=0,i=0,s=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,s=this._order){return this._x=e,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(n){case"XYZ":this._y=Math.asin(xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return fg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fg,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return hg.setFromEuler(this),this.setFromQuaternion(hg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};us.DEFAULT_ORDER="XYZ";var Xl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},iw=0,dg=new Y,la=new Os,zs=new It,pu=new Y,kl=new Y,sw=new Y,rw=new Os,pg=new Y(1,0,0),mg=new Y(0,1,0),gg=new Y(0,0,1),xg={type:"added"},ow={type:"removed"},ca={type:"childadded",child:null},Wd={type:"childremoved",child:null},Bn=class t extends Fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:iw++}),this.uuid=_r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new Y,n=new us,i=new Os,s=new Y(1,1,1);function r(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new It},normalMatrix:{value:new ct}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return la.setFromAxisAngle(e,n),this.quaternion.multiply(la),this}rotateOnWorldAxis(e,n){return la.setFromAxisAngle(e,n),this.quaternion.premultiply(la),this}rotateX(e){return this.rotateOnAxis(pg,e)}rotateY(e){return this.rotateOnAxis(mg,e)}rotateZ(e){return this.rotateOnAxis(gg,e)}translateOnAxis(e,n){return dg.copy(e).applyQuaternion(this.quaternion),this.position.add(dg.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(pg,e)}translateY(e){return this.translateOnAxis(mg,e)}translateZ(e){return this.translateOnAxis(gg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zs.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?pu.copy(e):pu.set(e,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),kl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zs.lookAt(kl,pu,this.up):zs.lookAt(pu,kl,this.up),this.quaternion.setFromRotationMatrix(zs),s&&(zs.extractRotation(s.matrixWorld),la.setFromRotationMatrix(zs),this.quaternion.premultiply(la.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xg),ca.child=e,this.dispatchEvent(ca),ca.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(ow),Wd.child=e,this.dispatchEvent(Wd),Wd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zs.multiply(e.parent.matrixWorld)),e.applyMatrix4(zs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xg),ca.child=e,this.dispatchEvent(ca),ca.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kl,e,sw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kl,rw,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(n){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Bn.DEFAULT_UP=new Y(0,1,0);Bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zi=new Y,Ls=new Y,Xd=new Y,Ds=new Y,ua=new Y,fa=new Y,vg=new Y,qd=new Y,Yd=new Y,jd=new Y,Zd=new Yt,Kd=new Yt,Jd=new Yt,zi=class t{constructor(e=new Y,n=new Y,i=new Y){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,s){s.subVectors(i,n),Zi.subVectors(e,n),s.cross(Zi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,n,i,s,r){Zi.subVectors(s,n),Ls.subVectors(i,n),Xd.subVectors(e,n);let o=Zi.dot(Zi),a=Zi.dot(Ls),l=Zi.dot(Xd),c=Ls.dot(Ls),u=Ls.dot(Xd),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,g=(o*u-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,n,i,s){return this.getBarycoord(e,n,i,s,Ds)===null?!1:Ds.x>=0&&Ds.y>=0&&Ds.x+Ds.y<=1}static getInterpolation(e,n,i,s,r,o,a,l){return this.getBarycoord(e,n,i,s,Ds)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ds.x),l.addScaledVector(o,Ds.y),l.addScaledVector(a,Ds.z),l)}static getInterpolatedAttribute(e,n,i,s,r,o){return Zd.setScalar(0),Kd.setScalar(0),Jd.setScalar(0),Zd.fromBufferAttribute(e,n),Kd.fromBufferAttribute(e,i),Jd.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Zd,r.x),o.addScaledVector(Kd,r.y),o.addScaledVector(Jd,r.z),o}static isFrontFacing(e,n,i,s){return Zi.subVectors(i,n),Ls.subVectors(e,n),Zi.cross(Ls).dot(s)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,s){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,n,i,s){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zi.subVectors(this.c,this.b),Ls.subVectors(this.a,this.b),Zi.cross(Ls).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,s,r){return t.getInterpolation(e,this.a,this.b,this.c,n,i,s,r)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,s=this.b,r=this.c,o,a;ua.subVectors(s,i),fa.subVectors(r,i),qd.subVectors(e,i);let l=ua.dot(qd),c=fa.dot(qd);if(l<=0&&c<=0)return n.copy(i);Yd.subVectors(e,s);let u=ua.dot(Yd),h=fa.dot(Yd);if(u>=0&&h<=u)return n.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),n.copy(i).addScaledVector(ua,o);jd.subVectors(e,r);let f=ua.dot(jd),g=fa.dot(jd);if(g>=0&&f<=g)return n.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),n.copy(i).addScaledVector(fa,a);let m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return vg.subVectors(r,s),a=(h-u)/(h-u+(f-g)),n.copy(s).addScaledVector(vg,a);let p=1/(m+x+d);return o=x*p,a=d*p,n.copy(i).addScaledVector(ua,o).addScaledVector(fa,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Sx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xr={h:0,s:0,l:0},mu={h:0,s:0,l:0};function $d(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var Ke=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,n),this}setRGB(e,n,i,s=At.workingColorSpace){return this.r=e,this.g=n,this.b=i,At.colorSpaceToWorking(this,s),this}setHSL(e,n,i,s=At.workingColorSpace){if(e=KM(e,1),n=xt(n,0,1),i=xt(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,o=2*i-r;this.r=$d(o,r,e+1/3),this.g=$d(o,r,e),this.b=$d(o,r,e-1/3)}return At.colorSpaceToWorking(this,s),this}setStyle(e,n=Tn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(r,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Tn){let i=Sx[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ns(e.r),this.g=Ns(e.g),this.b=Ns(e.b),this}copyLinearToSRGB(e){return this.r=_a(e.r),this.g=_a(e.g),this.b=_a(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tn){return At.workingToColorSpace(On.copy(this),e),Math.round(xt(On.r*255,0,255))*65536+Math.round(xt(On.g*255,0,255))*256+Math.round(xt(On.b*255,0,255))}getHexString(e=Tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=At.workingColorSpace){At.workingToColorSpace(On.copy(this),n);let i=On.r,s=On.g,r=On.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,n=At.workingColorSpace){return At.workingToColorSpace(On.copy(this),n),e.r=On.r,e.g=On.g,e.b=On.b,e}getStyle(e=Tn){At.workingToColorSpace(On.copy(this),e);let n=On.r,i=On.g,s=On.b;return e!==Tn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,n,i){return this.getHSL(xr),this.setHSL(xr.h+e,xr.s+n,xr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(xr),e.getHSL(mu);let i=Ld(xr.h,mu.h,n),s=Ld(xr.s,mu.s,n),r=Ld(xr.l,mu.l,n);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},On=new Ke;Ke.NAMES=Sx;var aw=0,Bs=class extends Fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:aw++}),this.uuid=_r(),this.name="",this.type="Material",this.blending=Us,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nu,this.blendDst=Uu,this.blendEquation=Mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=ro,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=so,this.stencilZFail=so,this.stencilZPass=so,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Us&&(i.blending=this.blending),this.side!==Ji&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Nu&&(i.blendSrc=this.blendSrc),this.blendDst!==Uu&&(i.blendDst=this.blendDst),this.blendEquation!==Mr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ro&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cp&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==so&&(i.stencilFail=this.stencilFail),this.stencilZFail!==so&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==so&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(n){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Vs=class extends Bs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new us,this.combine=yp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var fn=new Y,gu=new Je,lw=0,rn=class{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lw++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Bu,this.updateRanges=[],this.gpuType=Qi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=n.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)gu.fromBufferAttribute(this,n),gu.applyMatrix3(e),this.setXY(n,gu.x,gu.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)fn.fromBufferAttribute(this,n),fn.applyMatrix3(e),this.setXYZ(n,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)fn.fromBufferAttribute(this,n),fn.applyMatrix4(e),this.setXYZ(n,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)fn.fromBufferAttribute(this,n),fn.applyNormalMatrix(e),this.setXYZ(n,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)fn.fromBufferAttribute(this,n),fn.transformDirection(e),this.setXYZ(n,fn.x,fn.y,fn.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=cs(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=Ot(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=cs(n,this.array)),n}setX(e,n){return this.normalized&&(n=Ot(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=cs(n,this.array)),n}setY(e,n){return this.normalized&&(n=Ot(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=cs(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Ot(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=cs(n,this.array)),n}setW(e,n){return this.normalized&&(n=Ot(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=Ot(n,this.array),i=Ot(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,s){return e*=this.itemSize,this.normalized&&(n=Ot(n,this.array),i=Ot(i,this.array),s=Ot(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e*=this.itemSize,this.normalized&&(n=Ot(n,this.array),i=Ot(i,this.array),s=Ot(s,this.array),r=Ot(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Bu&&(e.usage=this.usage),e}};var lo=class extends rn{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var ql=class extends rn{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var Mt=class extends rn{constructor(e,n,i){super(new Float32Array(e),n,i)}},cw=0,ki=new It,Qd=new Bn,ha=new Y,vi=new Di,zl=new Di,Sn=new Y,Lt=class t extends Fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cw++}),this.uuid=_r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ip(e)?ql:lo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ct().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ki.makeRotationFromQuaternion(e),this.applyMatrix4(ki),this}rotateX(e){return ki.makeRotationX(e),this.applyMatrix4(ki),this}rotateY(e){return ki.makeRotationY(e),this.applyMatrix4(ki),this}rotateZ(e){return ki.makeRotationZ(e),this.applyMatrix4(ki),this}translate(e,n,i){return ki.makeTranslation(e,n,i),this.applyMatrix4(ki),this}scale(e,n,i){return ki.makeScale(e,n,i),this.applyMatrix4(ki),this}lookAt(e){return Qd.lookAt(e),Qd.updateMatrix(),this.applyMatrix4(Qd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ha).negate(),this.translate(ha.x,ha.y,ha.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Mt(i,3))}else{let i=Math.min(e.length,n.count);for(let s=0;s<i;s++){let r=e[s];n.setXYZ(s,r.x,r.y,r.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];vi.setFromBufferAttribute(r),this.morphTargetsRelative?(Sn.addVectors(this.boundingBox.min,vi.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zn);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){let i=this.boundingSphere.center;if(vi.setFromBufferAttribute(e),n)for(let r=0,o=n.length;r<o;r++){let a=n[r];zl.setFromBufferAttribute(a),this.morphTargetsRelative?(Sn.addVectors(vi.min,zl.min),vi.expandByPoint(Sn),Sn.addVectors(vi.max,zl.max),vi.expandByPoint(Sn)):(vi.expandByPoint(zl.min),vi.expandByPoint(zl.max))}vi.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Sn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Sn));if(n)for(let r=0,o=n.length;r<o;r++){let a=n[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Sn.fromBufferAttribute(a,c),l&&(ha.fromBufferAttribute(e,c),Sn.add(ha)),s=Math.max(s,i.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,r=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let b=0;b<i.count;b++)a[b]=new Y,l[b]=new Y;let c=new Y,u=new Y,h=new Y,d=new Je,f=new Je,g=new Je,x=new Y,m=new Y;function p(b,T,S){c.fromBufferAttribute(i,b),u.fromBufferAttribute(i,T),h.fromBufferAttribute(i,S),d.fromBufferAttribute(r,b),f.fromBufferAttribute(r,T),g.fromBufferAttribute(r,S),u.sub(c),h.sub(c),f.sub(d),g.sub(d);let R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(R),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(R),a[b].add(x),a[T].add(x),a[S].add(x),l[b].add(m),l[T].add(m),l[S].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let b=0,T=v.length;b<T;++b){let S=v[b],R=S.start,k=S.count;for(let L=R,F=R+k;L<F;L+=3)p(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let _=new Y,y=new Y,M=new Y,A=new Y;function E(b){M.fromBufferAttribute(s,b),A.copy(M);let T=a[b];_.copy(T),_.sub(M.multiplyScalar(M.dot(T))).normalize(),y.crossVectors(A,T);let R=y.dot(l[b])<0?-1:1;o.setXYZW(b,_.x,_.y,_.z,R)}for(let b=0,T=v.length;b<T;++b){let S=v[b],R=S.start,k=S.count;for(let L=R,F=R+k;L<F;L+=3)E(e.getX(L+0)),E(e.getX(L+1)),E(e.getX(L+2))}}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new rn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new Y,r=new Y,o=new Y,a=new Y,l=new Y,c=new Y,u=new Y,h=new Y;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(n,g),r.fromBufferAttribute(n,x),o.fromBufferAttribute(n,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=n.count;d<f;d+=3)s.fromBufferAttribute(n,d+0),r.fromBufferAttribute(n,d+1),o.fromBufferAttribute(n,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Sn.fromBufferAttribute(e,n),Sn.normalize(),e.setXYZ(n,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let p=0;p<u;p++)d[g++]=c[f++]}return new rn(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);n.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,i);l.push(f)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(n))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(n));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yg=new It,no=new ao,xu=new Zn,_g=new Y,vu=new Y,yu=new Y,_u=new Y,ep=new Y,Mu=new Y,Mg=new Y,wu=new Y,on=class extends Bn{constructor(e=new Lt,n=new Vs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,n){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Mu.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(ep.fromBufferAttribute(h,e),o?Mu.addScaledVector(ep,u):Mu.addScaledVector(ep.sub(n),u))}n.add(Mu)}return n}raycast(e,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xu.copy(i.boundingSphere),xu.applyMatrix4(r),no.copy(e.ray).recast(e.near),!(xu.containsPoint(no.origin)===!1&&(no.intersectSphere(xu,_g)===null||no.origin.distanceToSquared(_g)>(e.far-e.near)**2))&&(yg.copy(r).invert(),no.copy(e.ray).applyMatrix4(yg),!(i.boundingBox!==null&&no.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,no)))}_computeIntersections(e,n,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),_=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,M=_;y<M;y+=3){let A=a.getX(y),E=a.getX(y+1),b=a.getX(y+2);s=Su(this,p,e,i,c,u,h,A,E,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),_=a.getX(m+1),y=a.getX(m+2);s=Su(this,o,e,i,c,u,h,v,_,y),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,M=_;y<M;y+=3){let A=y,E=y+1,b=y+2;s=Su(this,p,e,i,c,u,h,A,E,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=m,_=m+1,y=m+2;s=Su(this,o,e,i,c,u,h,v,_,y),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}}};function uw(t,e,n,i,s,r,o,a){let l;if(e.side===Pn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Ji,a),l===null)return null;wu.copy(a),wu.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(wu);return c<n.near||c>n.far?null:{distance:c,point:wu.clone(),object:t}}function Su(t,e,n,i,s,r,o,a,l,c){t.getVertexPosition(a,vu),t.getVertexPosition(l,yu),t.getVertexPosition(c,_u);let u=uw(t,e,n,i,vu,yu,_u,Mg);if(u){let h=new Y;zi.getBarycoord(Mg,vu,yu,_u,h),s&&(u.uv=zi.getInterpolatedAttribute(s,a,l,c,h,new Je)),r&&(u.uv1=zi.getInterpolatedAttribute(r,a,l,c,h,new Je)),o&&(u.normal=zi.getInterpolatedAttribute(o,a,l,c,h,new Y),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new Y,materialIndex:0};zi.getNormal(vu,yu,_u,d.normal),u.face=d,u.barycoord=h}return u}var Aa=class t extends Lt{constructor(e=1,n=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,i,n,e,o,r,0),g("z","y","x",1,-1,i,n,-e,o,r,1),g("x","z","y",1,1,e,i,n,s,o,2),g("x","z","y",1,-1,e,i,-n,s,o,3),g("x","y","z",1,-1,e,n,i,s,r,4),g("x","y","z",-1,-1,e,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(h,2));function g(x,m,p,v,_,y,M,A,E,b,T){let S=y/E,R=M/b,k=y/2,L=M/2,F=A/2,V=E+1,D=b+1,I=0,C=0,O=new Y;for(let H=0;H<D;H++){let J=H*R-L;for(let le=0;le<V;le++){let ie=le*S-k;O[x]=ie*v,O[m]=J*_,O[p]=F,c.push(O.x,O.y,O.z),O[x]=0,O[m]=0,O[p]=A>0?1:-1,u.push(O.x,O.y,O.z),h.push(le/E),h.push(1-H/b),I+=1}}for(let H=0;H<b;H++)for(let J=0;J<E;J++){let le=d+J+V*H,ie=d+J+V*(H+1),Ee=d+(J+1)+V*(H+1),ce=d+(J+1)+V*H;l.push(le,ie,ce),l.push(ie,Ee,ce),C+=6}a.addGroup(f,C,T),f+=C,d+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function yo(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=s.clone():Array.isArray(s)?e[n][i]=s.slice():e[n][i]=s}}return e}function Vn(t){let e={};for(let n=0;n<t.length;n++){let i=yo(t[n]);for(let s in i)e[s]=i[s]}return e}function fw(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Pp(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}var Tx={clone:yo,merge:Vn},hw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends Bs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hw,this.fragmentShader=dw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yo(e.uniforms),this.uniformsGroups=fw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?n.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[s]={type:"m4",value:o.toArray()}:n.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},Yl=class extends Bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=Ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vr=new Y,wg=new Je,Sg=new Je,An=class extends Yl{constructor(e=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=Vu*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(zd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vu*2*Math.atan(Math.tan(zd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){vr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vr.x,vr.y).multiplyScalar(-e/vr.z),vr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vr.x,vr.y).multiplyScalar(-e/vr.z)}getViewSize(e,n){return this.getViewBounds(e,wg,Sg),n.subVectors(Sg,wg)}setViewOffset(e,n,i,s,r,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(zd*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,n-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},da=-90,pa=1,Xu=class extends Bn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new An(da,pa,e,n);s.layers=this.layers,this.add(s);let r=new An(da,pa,e,n);r.layers=this.layers,this.add(r);let o=new An(da,pa,e,n);o.layers=this.layers,this.add(o);let a=new An(da,pa,e,n);a.layers=this.layers,this.add(a);let l=new An(da,pa,e,n);l.layers=this.layers,this.add(l);let c=new An(da,pa,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,s,r,o,a,l]=n;for(let c of n)this.remove(c);if(e===Ki)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Hl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(n,r),e.setRenderTarget(i,1,s),e.render(n,o),e.setRenderTarget(i,2,s),e.render(n,a),e.setRenderTarget(i,3,s),e.render(n,l),e.setRenderTarget(i,4,s),e.render(n,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(n,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},jl=class extends jn{constructor(e=[],n=go,i,s,r,o,a,l,c,u){super(e,n,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qu=class extends Li{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new jl(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Aa(5,5,5),r=new xn({name:"CubemapFromEquirect",uniforms:yo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pn,blending:Ws});r.uniforms.tEquirect.value=n;let o=new on(s,r),a=n.minFilter;return n.minFilter===Er&&(n.minFilter=$i),new Xu(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,s);e.setRenderTarget(r)}},gn=class extends Bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},pw={type:"move"},Ea=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=n.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=n.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=n.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(pw)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new gn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}};var co=class extends Bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new us,this.environmentIntensity=1,this.environmentRotation=new us,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}},wr=class{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=Bu,this.updateRanges=[],this.version=0,this.uuid=_r()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=n.array[i+s];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_r()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_r()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Yn=new Y,Hs=class t{constructor(e,n,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)Yn.fromBufferAttribute(this,n),Yn.applyMatrix4(e),this.setXYZ(n,Yn.x,Yn.y,Yn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Yn.fromBufferAttribute(this,n),Yn.applyNormalMatrix(e),this.setXYZ(n,Yn.x,Yn.y,Yn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Yn.fromBufferAttribute(this,n),Yn.transformDirection(e),this.setXYZ(n,Yn.x,Yn.y,Yn.z);return this}getComponent(e,n){let i=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(i=cs(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=Ot(i,this.array)),this.data.array[e*this.data.stride+this.offset+n]=i,this}setX(e,n){return this.normalized&&(n=Ot(n,this.array)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=Ot(n,this.array)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=Ot(n,this.array)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=Ot(n,this.array)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=cs(n,this.array)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=cs(n,this.array)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=cs(n,this.array)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=cs(n,this.array)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=Ot(n,this.array),i=Ot(i,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=Ot(n,this.array),i=Ot(i,this.array),s=Ot(s,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=Ot(n,this.array),i=Ot(i,this.array),s=Ot(s,this.array),r=Ot(r,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return new rn(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new t(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Gs=class extends Bs{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ma,Ll=new Y,ga=new Y,xa=new Y,va=new Je,Dl=new Je,Ax=new It,Tu=new Y,Nl=new Y,Au=new Y,Tg=new Je,tp=new Je,Ag=new Je,Sr=class extends Bn{constructor(e=new Gs){if(super(),this.isSprite=!0,this.type="Sprite",ma===void 0){ma=new Lt;let n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new wr(n,5);ma.setIndex([0,1,2,0,2,3]),ma.setAttribute("position",new Hs(i,3,0,!1)),ma.setAttribute("uv",new Hs(i,2,3,!1))}this.geometry=ma,this.material=e,this.center=new Je(.5,.5),this.count=1}raycast(e,n){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ga.setFromMatrixScale(this.matrixWorld),Ax.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),xa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ga.multiplyScalar(-xa.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Eu(Tu.set(-.5,-.5,0),xa,o,ga,s,r),Eu(Nl.set(.5,-.5,0),xa,o,ga,s,r),Eu(Au.set(.5,.5,0),xa,o,ga,s,r),Tg.set(0,0),tp.set(1,0),Ag.set(1,1);let a=e.ray.intersectTriangle(Tu,Nl,Au,!1,Ll);if(a===null&&(Eu(Nl.set(-.5,.5,0),xa,o,ga,s,r),tp.set(0,1),a=e.ray.intersectTriangle(Tu,Au,Nl,!1,Ll),a===null))return;let l=e.ray.origin.distanceTo(Ll);l<e.near||l>e.far||n.push({distance:l,point:Ll.clone(),uv:zi.getInterpolation(Ll,Tu,Nl,Au,Tg,tp,Ag,new Je),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Eu(t,e,n,i,s,r){va.subVectors(t,n).addScalar(.5).multiply(i),s!==void 0?(Dl.x=r*va.x-s*va.y,Dl.y=s*va.x+r*va.y):Dl.copy(va),t.copy(e),t.x+=Dl.x,t.y+=Dl.y,t.applyMatrix4(Ax)}var Yu=class extends jn{constructor(e=null,n=1,i=1,s,r,o,a,l,c=li,u=li,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zl=class extends rn{constructor(e,n,i,s=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ya=new It,Eg=new It,bu=[],bg=new Di,mw=new It,Ul=new on,Fl=new Zn,Kl=class extends on{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new Zl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,mw)}computeBoundingBox(){let e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Di),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,ya),bg.copy(e.boundingBox).applyMatrix4(ya),this.boundingBox.union(bg)}computeBoundingSphere(){let e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,ya),Fl.copy(e.boundingSphere).applyMatrix4(ya),this.boundingSphere.union(Fl)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,n){n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){let i=n.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,n){let i=this.matrixWorld,s=this.count;if(Ul.geometry=this.geometry,Ul.material=this.material,Ul.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fl.copy(this.boundingSphere),Fl.applyMatrix4(i),e.ray.intersectsSphere(Fl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ya),Eg.multiplyMatrices(i,ya),Ul.matrixWorld=Eg,Ul.raycast(e,bu);for(let o=0,a=bu.length;o<a;o++){let l=bu[o];l.instanceId=r,l.object=this,n.push(l)}bu.length=0}}setColorAt(e,n){this.instanceColor===null&&(this.instanceColor=new Zl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,n){n.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,n){let i=n.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Yu(new Float32Array(s*this.count),s,this.count,wf,Qi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},np=new Y,gw=new Y,xw=new ct,ls=class{constructor(e=new Y(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,s){return this.normal.set(e,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let s=np.subVectors(i,n).cross(gw.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){let i=e.delta(np),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||xw.getNormalMatrix(e),s=this.coplanarPoint(np).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},io=new Zn,vw=new Je(.5,.5),Cu=new Y,uo=class{constructor(e=new ls,n=new ls,i=new ls,s=new ls,r=new ls,o=new ls){this.planes=[e,n,i,s,r,o]}set(e,n,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Ki,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],v=r[12],_=r[13],y=r[14],M=r[15];if(s[0].setComponents(c-o,f-u,p-g,M-v).normalize(),s[1].setComponents(c+o,f+u,p+g,M+v).normalize(),s[2].setComponents(c+a,f+h,p+x,M+_).normalize(),s[3].setComponents(c-a,f-h,p-x,M-_).normalize(),i)s[4].setComponents(l,d,m,y).normalize(),s[5].setComponents(c-l,f-d,p-m,M-y).normalize();else if(s[4].setComponents(c-l,f-d,p-m,M-y).normalize(),n===Ki)s[5].setComponents(c+l,f+d,p+m,M+y).normalize();else if(n===Hl)s[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),io.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),io.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(io)}intersectsSprite(e){io.center.set(0,0,0);let n=vw.distanceTo(e.center);return io.radius=.7071067811865476+n,io.applyMatrix4(e.matrixWorld),this.intersectsSphere(io)}intersectsSphere(e){let n=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(Cu.x=s.normal.x>0?e.max.x:e.min.x,Cu.y=s.normal.y>0?e.max.y:e.min.y,Cu.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Cu)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ju=class extends Bs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Cg=new It,up=new ao,Ru=new Zn,Iu=new Y,Jl=class extends Bn{constructor(e=new Lt,n=new ju){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ru.copy(i.boundingSphere),Ru.applyMatrix4(s),Ru.radius+=r,e.ray.intersectsSphere(Ru)===!1)return;Cg.copy(s).invert(),up.copy(e.ray).applyMatrix4(Cg);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let m=c.getX(g);Iu.fromBufferAttribute(h,m),Rg(Iu,m,l,s,e,n,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,x=f;g<x;g++)Iu.fromBufferAttribute(h,g),Rg(Iu,g,l,s,e,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Rg(t,e,n,i,s,r,o){let a=up.distanceSqToPoint(t);if(a<n){let l=new Y;up.closestPointToPoint(t,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Kn=class extends jn{constructor(e,n,i,s,r,o,a,l,c){super(e,n,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},fo=class extends jn{constructor(e,n,i=ds,s,r,o,a=li,l=li,c,u=wa,h=1){if(u!==wa&&u!==za)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:n,depth:h};super(d,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ta(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},$l=class extends jn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Zu=class t extends Lt{constructor(e=[],n=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:s};let r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new Mt(r,3)),this.setAttribute("normal",new Mt(r.slice(),3)),this.setAttribute("uv",new Mt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let _=new Y,y=new Y,M=new Y;for(let A=0;A<n.length;A+=3)f(n[A+0],_),f(n[A+1],y),f(n[A+2],M),l(_,y,M,v)}function l(v,_,y,M){let A=M+1,E=[];for(let b=0;b<=A;b++){E[b]=[];let T=v.clone().lerp(y,b/A),S=_.clone().lerp(y,b/A),R=A-b;for(let k=0;k<=R;k++)k===0&&b===A?E[b][k]=T:E[b][k]=T.clone().lerp(S,k/R)}for(let b=0;b<A;b++)for(let T=0;T<2*(A-b)-1;T++){let S=Math.floor(T/2);T%2===0?(d(E[b][S+1]),d(E[b+1][S]),d(E[b][S])):(d(E[b][S+1]),d(E[b+1][S+1]),d(E[b+1][S]))}}function c(v){let _=new Y;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(v),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function u(){let v=new Y;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let y=m(v)/2/Math.PI+.5,M=p(v)/Math.PI+.5;o.push(y,1-M)}g(),h()}function h(){for(let v=0;v<o.length;v+=6){let _=o[v+0],y=o[v+2],M=o[v+4],A=Math.max(_,y,M),E=Math.min(_,y,M);A>.9&&E<.1&&(_<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),M<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,_){let y=v*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function g(){let v=new Y,_=new Y,y=new Y,M=new Y,A=new Je,E=new Je,b=new Je;for(let T=0,S=0;T<r.length;T+=9,S+=6){v.set(r[T+0],r[T+1],r[T+2]),_.set(r[T+3],r[T+4],r[T+5]),y.set(r[T+6],r[T+7],r[T+8]),A.set(o[S+0],o[S+1]),E.set(o[S+2],o[S+3]),b.set(o[S+4],o[S+5]),M.copy(v).add(_).add(y).divideScalar(3);let R=m(M);x(A,S+0,v,R),x(E,S+2,_,R),x(b,S+4,y,R)}}function x(v,_,y,M){M<0&&v.x===1&&(o[_]=v.x-1),y.x===0&&y.z===0&&(o[_]=M/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.vertices,e.indices,e.radius,e.details)}};var Ku=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,n){let i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,s=this.getPoint(0),r=0;n.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),n.push(r),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){let i=this.getLengths(),s=0,r=i.length,o;n?o=n:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let u=i[s],d=i[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(e,n){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=n||(o.isVector2?new Je:new Y);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,n){let i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){let i=new Y,s=[],r=[],o=[],a=new Y,l=new It;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new Y)}r[0]=new Y,o[0]=new Y;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(xt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(n===!0){let f=Math.acos(xt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function kp(){let t=0,e=0,n=0,i=0;function s(r,o,a,l){t=r,e=a,n=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return t+e*r+n*o+i*a}}}var Pu=new Y,ip=new kp,sp=new kp,rp=new kp,Ql=class extends Ku{constructor(e=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=s}getPoint(e,n=new Y){let i=n,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Pu.subVectors(s[0],s[1]).add(s[0]),c=Pu);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Pu.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Pu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),ip.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,g,x,m),sp.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,g,x,m),rp.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(ip.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),sp.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),rp.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return i.set(ip.calc(l),sp.calc(l),rp.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(new Y().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function yw(t,e,n=2){let i=e&&e.length,s=i?e[0]*n:t.length,r=Ex(t,0,s,n,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Tw(t,e,r,n)),t.length>80*n){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let d=n;d<s;d+=n){let f=t[d],g=t[d+1];f<a&&(a=f),g<l&&(l=g),f>u&&(u=f),g>h&&(h=g)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return ec(r,o,n,a,l,c,0),o}function Ex(t,e,n,i,s){let r;if(s===Dw(t,e,n,i)>0)for(let o=e;o<n;o+=i)r=Ig(o/i|0,t[o],t[o+1],r);else for(let o=n-i;o>=e;o-=i)r=Ig(o/i|0,t[o],t[o+1],r);return r&&ba(r,r.next)&&(nc(r),r=r.next),r}function ho(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(ba(n,n.next)||Jt(n.prev,n,n.next)===0)){if(nc(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function ec(t,e,n,i,s,r,o){if(!t)return;!o&&r&&Rw(t,i,s,r);let a=t;for(;t.prev!==t.next;){let l=t.prev,c=t.next;if(r?Mw(t,i,s,r):_w(t)){e.push(l.i,t.i,c.i),nc(t),t=c.next,a=c.next;continue}if(t=c,t===a){o?o===1?(t=ww(ho(t),e),ec(t,e,n,i,s,r,2)):o===2&&Sw(t,e,n,i,s,r):ec(ho(t),e,n,i,s,r,1);break}}}function _w(t){let e=t.prev,n=t,i=t.next;if(Jt(e,n,i)>=0)return!1;let s=e.x,r=n.x,o=i.x,a=e.y,l=n.y,c=i.y,u=Math.min(s,r,o),h=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&Ol(s,a,r,l,o,c,g.x,g.y)&&Jt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Mw(t,e,n,i){let s=t.prev,r=t,o=t.next;if(Jt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,d=o.y,f=Math.min(a,l,c),g=Math.min(u,h,d),x=Math.max(a,l,c),m=Math.max(u,h,d),p=fp(f,g,e,n,i),v=fp(x,m,e,n,i),_=t.prevZ,y=t.nextZ;for(;_&&_.z>=p&&y&&y.z<=v;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Ol(a,u,l,h,c,d,_.x,_.y)&&Jt(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Ol(a,u,l,h,c,d,y.x,y.y)&&Jt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Ol(a,u,l,h,c,d,_.x,_.y)&&Jt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Ol(a,u,l,h,c,d,y.x,y.y)&&Jt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function ww(t,e){let n=t;do{let i=n.prev,s=n.next.next;!ba(i,s)&&Cx(i,n,n.next,s)&&tc(i,s)&&tc(s,i)&&(e.push(i.i,n.i,s.i),nc(n),nc(n.next),n=t=s),n=n.next}while(n!==t);return ho(n)}function Sw(t,e,n,i,s,r){let o=t;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&kw(o,a)){let l=Rx(o,a);o=ho(o,o.next),l=ho(l,l.next),ec(o,e,n,i,s,r,0),ec(l,e,n,i,s,r,0);return}a=a.next}o=o.next}while(o!==t)}function Tw(t,e,n,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:t.length,c=Ex(t,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Pw(c))}s.sort(Aw);for(let r=0;r<s.length;r++)n=Ew(s[r],n);return n}function Aw(t,e){let n=t.x-e.x;if(n===0&&(n=t.y-e.y,n===0)){let i=(t.next.y-t.y)/(t.next.x-t.x),s=(e.next.y-e.y)/(e.next.x-e.x);n=i-s}return n}function Ew(t,e){let n=bw(t,e);if(!n)return e;let i=Rx(n,t);return ho(i,i.next),ho(n,n.next)}function bw(t,e){let n=e,i=t.x,s=t.y,r=-1/0,o;if(ba(t,n))return n;do{if(ba(t,n.next))return n.next;if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let h=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(h<=i&&h>r&&(r=h,o=n.x<n.next.x?n:n.next,h===i))return o}n=n.next}while(n!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;n=o;do{if(i>=n.x&&n.x>=l&&i!==n.x&&bx(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let h=Math.abs(s-n.y)/(i-n.x);tc(n,t)&&(h<u||h===u&&(n.x>o.x||n.x===o.x&&Cw(o,n)))&&(o=n,u=h)}n=n.next}while(n!==a);return o}function Cw(t,e){return Jt(t.prev,t,e.prev)<0&&Jt(e.next,t,t.next)<0}function Rw(t,e,n,i){let s=t;do s.z===0&&(s.z=fp(s.x,s.y,e,n,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==t);s.prevZ.nextZ=null,s.prevZ=null,Iw(s)}function Iw(t){let e,n=1;do{let i=t,s;t=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<n&&(a++,o=o.nextZ,!!o);c++);let l=n;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:t=s,s.prevZ=r,r=s;i=o}r.nextZ=null,n*=2}while(e>1);return t}function fp(t,e,n,i,s){return t=(t-n)*s|0,e=(e-i)*s|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function Pw(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function bx(t,e,n,i,s,r,o,a){return(s-o)*(e-a)>=(t-o)*(r-a)&&(t-o)*(i-a)>=(n-o)*(e-a)&&(n-o)*(r-a)>=(s-o)*(i-a)}function Ol(t,e,n,i,s,r,o,a){return!(t===o&&e===a)&&bx(t,e,n,i,s,r,o,a)}function kw(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!zw(t,e)&&(tc(t,e)&&tc(e,t)&&Lw(t,e)&&(Jt(t.prev,t,e.prev)||Jt(t,e.prev,e))||ba(t,e)&&Jt(t.prev,t,t.next)>0&&Jt(e.prev,e,e.next)>0)}function Jt(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function ba(t,e){return t.x===e.x&&t.y===e.y}function Cx(t,e,n,i){let s=zu(Jt(t,e,n)),r=zu(Jt(t,e,i)),o=zu(Jt(n,i,t)),a=zu(Jt(n,i,e));return!!(s!==r&&o!==a||s===0&&ku(t,n,e)||r===0&&ku(t,i,e)||o===0&&ku(n,t,i)||a===0&&ku(n,e,i))}function ku(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function zu(t){return t>0?1:t<0?-1:0}function zw(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&Cx(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function tc(t,e){return Jt(t.prev,t,t.next)<0?Jt(t,e,t.next)>=0&&Jt(t,t.prev,e)>=0:Jt(t,e,t.prev)<0||Jt(t,t.next,e)<0}function Lw(t,e){let n=t,i=!1,s=(t.x+e.x)/2,r=(t.y+e.y)/2;do n.y>r!=n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function Rx(t,e){let n=hp(t.i,t.x,t.y),i=hp(e.i,e.x,e.y),s=t.next,r=e.prev;return t.next=e,e.prev=t,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function Ig(t,e,n,i){let s=hp(t,e,n);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function nc(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function hp(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Dw(t,e,n,i){let s=0;for(let r=e,o=n-i;r<n;r+=i)s+=(t[o]-t[r])*(t[r+1]+t[o+1]),o=r;return s}var dp=class{static triangulate(e,n,i=2){return yw(e,n,i)}},po=class t{static area(e){let n=e.length,i=0;for(let s=n-1,r=0;r<n;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return t.area(e)<0}static triangulateShape(e,n){let i=[],s=[],r=[];Pg(e),kg(i,e);let o=e.length;n.forEach(Pg);for(let l=0;l<n.length;l++)s.push(o),o+=n[l].length,kg(i,n[l]);let a=dp.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Pg(t){let e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function kg(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}var ic=class t extends Zu{constructor(e=1,n=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,n),this.type="OctahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new t(e.radius,e.detail)}},yi=class t extends Lt{constructor(e=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:s};let r=e/2,o=n/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=n/l,f=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let v=p*d-o;for(let _=0;_<c;_++){let y=_*h-r;g.push(y,-v,0),x.push(0,0,1),m.push(_/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let _=v+c*p,y=v+c*(p+1),M=v+1+c*(p+1),A=v+1+c*p;f.push(_,y,A),f.push(y,M,A)}this.setIndex(f),this.setAttribute("position",new Mt(g,3)),this.setAttribute("normal",new Mt(x,3)),this.setAttribute("uv",new Mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}};var sc=class t extends Lt{constructor(e=1,n=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new Y,d=new Y,f=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let v=[],_=p/i,y=0;p===0&&o===0?y=.5/n:p===i&&l===Math.PI&&(y=-.5/n);for(let M=0;M<=n;M++){let A=M/n;h.x=-e*Math.cos(s+A*r)*Math.sin(o+_*a),h.y=e*Math.cos(o+_*a),h.z=e*Math.sin(s+A*r)*Math.sin(o+_*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),m.push(A+y,1-_),v.push(c++)}u.push(v)}for(let p=0;p<i;p++)for(let v=0;v<n;v++){let _=u[p][v+1],y=u[p][v],M=u[p+1][v],A=u[p+1][v+1];(p!==0||o>0)&&f.push(_,y,A),(p!==i-1||l<Math.PI)&&f.push(y,M,A)}this.setIndex(f),this.setAttribute("position",new Mt(g,3)),this.setAttribute("normal",new Mt(x,3)),this.setAttribute("uv",new Mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ju=class extends Bs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ux,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$u=class extends Bs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Lu(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function Nw(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var mo=class{constructor(e,n,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=n[++i],e<s)break e}o=n.length;break t}if(!(e>=r)){let a=n[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=n[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<n[a]?o=a:i=a+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)n[o]=i[r+o];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Qu=class extends mo{constructor(e,n,i,s){super(e,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:op,endingEnd:op}}intervalChanged_(e,n,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ap:r=e,a=2*n-i;break;case lp:r=s.length-2,a=n+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ap:o=e,l=2*i-n;break;case lp:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=n}let c=(i-n)*.5,u=this.valueSize;this._weightPrev=c/(n-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-n)/(s-n),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,_=(-1-f)*m+(1.5+f)*x+.5*g,y=f*m-f*x;for(let M=0;M!==a;++M)r[M]=p*o[u+M]+v*o[c+M]+_*o[l+M]+y*o[h+M];return r}},ef=class extends mo{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-n)/(s-n),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},tf=class extends mo{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},_i=class{constructor(e,n,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Lu(n,this.TimeBufferType),this.values=Lu(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:Lu(e.times,Array),values:Lu(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new tf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ef(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Qu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let n;switch(e){case Bl:n=this.InterpolantFactoryMethodDiscrete;break;case Ou:n=this.InterpolantFactoryMethodLinear;break;case Du:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bl;case this.InterpolantFactoryMethodLinear:return Ou;case this.InterpolantFactoryMethodSmooth:return Du}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=e}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=e}return this}trim(e,n){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>n;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Nw(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Du,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*i,d=h-i,f=h+i;for(let g=0;g!==i;++g){let x=n[h+g];if(x!==n[d+g]||x!==n[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,d=o*i;for(let f=0;f!==i;++f)n[d+f]=n[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)n[l+c]=n[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=n.slice(0,o*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,e,n);return s.createInterpolant=this.createInterpolant,s}};_i.prototype.ValueTypeName="";_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=Ou;var Tr=class extends _i{constructor(e,n,i){super(e,n,i)}};Tr.prototype.ValueTypeName="bool";Tr.prototype.ValueBufferType=Array;Tr.prototype.DefaultInterpolation=Bl;Tr.prototype.InterpolantFactoryMethodLinear=void 0;Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var nf=class extends _i{constructor(e,n,i,s){super(e,n,i,s)}};nf.prototype.ValueTypeName="color";var sf=class extends _i{constructor(e,n,i,s){super(e,n,i,s)}};sf.prototype.ValueTypeName="number";var rf=class extends mo{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-n)/(s-n),c=e*a;for(let u=c+a;c!==u;c+=4)Os.slerpFlat(r,0,o,c-a,o,c,l);return r}},rc=class extends _i{constructor(e,n,i,s){super(e,n,i,s)}InterpolantFactoryMethodLinear(e){return new rf(this.times,this.values,this.getValueSize(),e)}};rc.prototype.ValueTypeName="quaternion";rc.prototype.InterpolantFactoryMethodSmooth=void 0;var Ar=class extends _i{constructor(e,n,i){super(e,n,i)}};Ar.prototype.ValueTypeName="string";Ar.prototype.ValueBufferType=Array;Ar.prototype.DefaultInterpolation=Bl;Ar.prototype.InterpolantFactoryMethodLinear=void 0;Ar.prototype.InterpolantFactoryMethodSmooth=void 0;var of=class extends _i{constructor(e,n,i,s){super(e,n,i,s)}};of.prototype.ValueTypeName="vector";var af=class{constructor(e,n,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ix=new af,lf=class{constructor(e){this.manager=e!==void 0?e:Ix,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){let i=this;return new Promise(function(s,r){i.load(e,s,n,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};lf.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ca=class extends Yl{constructor(e=-1,n=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}};var cf=class extends An{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var zp="\\[\\]\\.:\\/",Uw=new RegExp("["+zp+"]","g"),Lp="[^"+zp+"]",Fw="[^"+zp.replace("\\.","")+"]",Ow=/((?:WC+[\/:])*)/.source.replace("WC",Lp),Bw=/(WCOD+)?/.source.replace("WCOD",Fw),Vw=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lp),Hw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lp),Gw=new RegExp("^"+Ow+Bw+Vw+Hw+"$"),Ww=["material","materials","bones","map"],pp=class{constructor(e,n,i){let s=i||Gt.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,s)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},Gt=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Uw,"")}static parseTrackName(e){let n=Gw.exec(e);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ww.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===n||a.uuid===n)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[n++]=i[s]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=pp;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var IR=new Float32Array(1);function Dp(t,e,n,i){let s=Xw(i);switch(n){case Ap:return t*e;case wf:return t*e/s.components*s.byteLength;case Sf:return t*e/s.components*s.byteLength;case bp:return t*e*2/s.components*s.byteLength;case Tf:return t*e*2/s.components*s.byteLength;case Ep:return t*e*3/s.components*s.byteLength;case Ni:return t*e*4/s.components*s.byteLength;case Af:return t*e*4/s.components*s.byteLength;case lc:case cc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case uc:case fc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case bf:case Rf:return Math.max(t,16)*Math.max(e,8)/4;case Ef:case Cf:return Math.max(t,8)*Math.max(e,8)/2;case If:case Pf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case kf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case zf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Lf:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Df:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Nf:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Uf:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Ff:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Of:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Bf:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Vf:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Hf:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Gf:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Wf:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Xf:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case qf:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Yf:case jf:case Zf:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Kf:case Jf:return Math.ceil(t/4)*Math.ceil(e/4)*8;case $f:case Qf:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Xw(t){switch(t){case hs:case Mp:return{byteLength:1,components:1};case Ia:case wp:case Pa:return{byteLength:2,components:1};case _f:case Mf:return{byteLength:2,components:4};case ds:case yf:case Qi:return{byteLength:4,components:1};case Sp:case Tp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function ev(){let t=null,e=!1,n=null,i=null;function s(r,o){n(r,o),i=t.requestAnimationFrame(s)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(s),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function Yw(t){let e=new WeakMap;function n(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=t.createBuffer();t.bindBuffer(l,d),t.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=t.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=t.HALF_FLOAT:f=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=t.SHORT;else if(c instanceof Uint32Array)f=t.UNSIGNED_INT;else if(c instanceof Int32Array)f=t.INT;else if(c instanceof Int8Array)f=t.BYTE;else if(c instanceof Uint8Array)f=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(t.bindBuffer(c,a),h.length===0)t.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){let g=h[d],x=h[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){let x=h[f];t.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var jw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zw=`#ifdef USE_ALPHAHASH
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
#endif`,Kw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$w=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,e2=`#ifdef USE_AOMAP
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
#endif`,t2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,n2=`#ifdef USE_BATCHING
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
#endif`,i2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,s2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,r2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,o2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,a2=`#ifdef USE_IRIDESCENCE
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
#endif`,l2=`#ifdef USE_BUMPMAP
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
#endif`,c2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,u2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,f2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,h2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,d2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,p2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,m2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,g2=`#if defined( USE_COLOR_ALPHA )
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
#endif`,x2=`#define PI 3.141592653589793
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
} // validated`,v2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,y2=`vec3 transformedNormal = objectNormal;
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
#endif`,_2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,M2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,w2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,S2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,T2="gl_FragColor = linearToOutputTexel( gl_FragColor );",A2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,E2=`#ifdef USE_ENVMAP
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
#endif`,b2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,C2=`#ifdef USE_ENVMAP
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
#endif`,R2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,I2=`#ifdef USE_ENVMAP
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
#endif`,P2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,k2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,z2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,L2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,D2=`#ifdef USE_GRADIENTMAP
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
}`,N2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,U2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,F2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,O2=`uniform bool receiveShadow;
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
#endif`,B2=`#ifdef USE_ENVMAP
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
#endif`,V2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,H2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,G2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,W2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,X2=`PhysicalMaterial material;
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
#endif`,q2=`struct PhysicalMaterial {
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
}`,Y2=`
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
#endif`,j2=`#if defined( RE_IndirectDiffuse )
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
#endif`,Z2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,K2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,J2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,eS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,iS=`#if defined( USE_POINTS_UV )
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
#endif`,sS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,oS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,aS=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cS=`#ifdef USE_MORPHTARGETS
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
#endif`,uS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gS=`#ifdef USE_NORMALMAP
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
#endif`,xS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_S=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,MS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,SS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,TS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,AS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ES=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,CS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,RS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,IS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,PS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kS=`float getShadowMask() {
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
}`,zS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,LS=`#ifdef USE_SKINNING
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
#endif`,DS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,NS=`#ifdef USE_SKINNING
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
#endif`,US=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,FS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,OS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,BS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,VS=`#ifdef USE_TRANSMISSION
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
#endif`,HS=`#ifdef USE_TRANSMISSION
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
#endif`,GS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,WS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,YS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jS=`uniform sampler2D t2D;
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
}`,ZS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,KS=`#ifdef ENVMAP_TYPE_CUBE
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
}`,JS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$S=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,QS=`#include <common>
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
}`,eT=`#if DEPTH_PACKING == 3200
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
}`,tT=`#define DISTANCE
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
}`,nT=`#define DISTANCE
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
}`,iT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rT=`uniform float scale;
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
}`,oT=`uniform vec3 diffuse;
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
}`,aT=`#include <common>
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
}`,lT=`uniform vec3 diffuse;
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
}`,cT=`#define LAMBERT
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
}`,uT=`#define LAMBERT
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
}`,fT=`#define MATCAP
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
}`,hT=`#define MATCAP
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
}`,dT=`#define NORMAL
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
}`,pT=`#define NORMAL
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
}`,mT=`#define PHONG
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
}`,gT=`#define PHONG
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
}`,xT=`#define STANDARD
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
}`,vT=`#define STANDARD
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
}`,yT=`#define TOON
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
}`,_T=`#define TOON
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
}`,MT=`uniform float size;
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
}`,wT=`uniform vec3 diffuse;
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
}`,ST=`#include <common>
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
}`,TT=`uniform vec3 color;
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
}`,AT=`uniform float rotation;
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
}`,ET=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:jw,alphahash_pars_fragment:Zw,alphamap_fragment:Kw,alphamap_pars_fragment:Jw,alphatest_fragment:$w,alphatest_pars_fragment:Qw,aomap_fragment:e2,aomap_pars_fragment:t2,batching_pars_vertex:n2,batching_vertex:i2,begin_vertex:s2,beginnormal_vertex:r2,bsdfs:o2,iridescence_fragment:a2,bumpmap_pars_fragment:l2,clipping_planes_fragment:c2,clipping_planes_pars_fragment:u2,clipping_planes_pars_vertex:f2,clipping_planes_vertex:h2,color_fragment:d2,color_pars_fragment:p2,color_pars_vertex:m2,color_vertex:g2,common:x2,cube_uv_reflection_fragment:v2,defaultnormal_vertex:y2,displacementmap_pars_vertex:_2,displacementmap_vertex:M2,emissivemap_fragment:w2,emissivemap_pars_fragment:S2,colorspace_fragment:T2,colorspace_pars_fragment:A2,envmap_fragment:E2,envmap_common_pars_fragment:b2,envmap_pars_fragment:C2,envmap_pars_vertex:R2,envmap_physical_pars_fragment:B2,envmap_vertex:I2,fog_vertex:P2,fog_pars_vertex:k2,fog_fragment:z2,fog_pars_fragment:L2,gradientmap_pars_fragment:D2,lightmap_pars_fragment:N2,lights_lambert_fragment:U2,lights_lambert_pars_fragment:F2,lights_pars_begin:O2,lights_toon_fragment:V2,lights_toon_pars_fragment:H2,lights_phong_fragment:G2,lights_phong_pars_fragment:W2,lights_physical_fragment:X2,lights_physical_pars_fragment:q2,lights_fragment_begin:Y2,lights_fragment_maps:j2,lights_fragment_end:Z2,logdepthbuf_fragment:K2,logdepthbuf_pars_fragment:J2,logdepthbuf_pars_vertex:$2,logdepthbuf_vertex:Q2,map_fragment:eS,map_pars_fragment:tS,map_particle_fragment:nS,map_particle_pars_fragment:iS,metalnessmap_fragment:sS,metalnessmap_pars_fragment:rS,morphinstance_vertex:oS,morphcolor_vertex:aS,morphnormal_vertex:lS,morphtarget_pars_vertex:cS,morphtarget_vertex:uS,normal_fragment_begin:fS,normal_fragment_maps:hS,normal_pars_fragment:dS,normal_pars_vertex:pS,normal_vertex:mS,normalmap_pars_fragment:gS,clearcoat_normal_fragment_begin:xS,clearcoat_normal_fragment_maps:vS,clearcoat_pars_fragment:yS,iridescence_pars_fragment:_S,opaque_fragment:MS,packing:wS,premultiplied_alpha_fragment:SS,project_vertex:TS,dithering_fragment:AS,dithering_pars_fragment:ES,roughnessmap_fragment:bS,roughnessmap_pars_fragment:CS,shadowmap_pars_fragment:RS,shadowmap_pars_vertex:IS,shadowmap_vertex:PS,shadowmask_pars_fragment:kS,skinbase_vertex:zS,skinning_pars_vertex:LS,skinning_vertex:DS,skinnormal_vertex:NS,specularmap_fragment:US,specularmap_pars_fragment:FS,tonemapping_fragment:OS,tonemapping_pars_fragment:BS,transmission_fragment:VS,transmission_pars_fragment:HS,uv_pars_fragment:GS,uv_pars_vertex:WS,uv_vertex:XS,worldpos_vertex:qS,background_vert:YS,background_frag:jS,backgroundCube_vert:ZS,backgroundCube_frag:KS,cube_vert:JS,cube_frag:$S,depth_vert:QS,depth_frag:eT,distanceRGBA_vert:tT,distanceRGBA_frag:nT,equirect_vert:iT,equirect_frag:sT,linedashed_vert:rT,linedashed_frag:oT,meshbasic_vert:aT,meshbasic_frag:lT,meshlambert_vert:cT,meshlambert_frag:uT,meshmatcap_vert:fT,meshmatcap_frag:hT,meshnormal_vert:dT,meshnormal_frag:pT,meshphong_vert:mT,meshphong_frag:gT,meshphysical_vert:xT,meshphysical_frag:vT,meshtoon_vert:yT,meshtoon_frag:_T,points_vert:MT,points_frag:wT,shadow_vert:ST,shadow_frag:TT,sprite_vert:AT,sprite_frag:ET},Re={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},ps={basic:{uniforms:Vn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:Vn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ke(0)}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:Vn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:Vn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:Vn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Ke(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:Vn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:Vn([Re.points,Re.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:Vn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:Vn([Re.common,Re.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:Vn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:Vn([Re.sprite,Re.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distanceRGBA:{uniforms:Vn([Re.common,Re.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distanceRGBA_vert,fragmentShader:pt.distanceRGBA_frag},shadow:{uniforms:Vn([Re.lights,Re.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};ps.physical={uniforms:Vn([ps.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var eh={r:0,b:0,g:0},_o=new us,bT=new It;function CT(t,e,n,i,s,r,o){let a=new Ke(0),l=r===!0?0:1,c,u,h=null,d=0,f=null;function g(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?n:e).get(y)),y}function x(_){let y=!1,M=g(_);M===null?p(a,l):M&&M.isColor&&(p(M,1),y=!0);let A=t.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(t.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function m(_,y){let M=g(y);M&&(M.isCubeTexture||M.mapping===oc)?(u===void 0&&(u=new on(new Aa(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:yo(ps.backgroundCube.uniforms),vertexShader:ps.backgroundCube.vertexShader,fragmentShader:ps.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,E,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),_o.copy(y.backgroundRotation),_o.x*=-1,_o.y*=-1,_o.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(_o.y*=-1,_o.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(bT.makeRotationFromEuler(_o)),u.material.toneMapped=At.getTransfer(M.colorSpace)!==zt,(h!==M||d!==M.version||f!==t.toneMapping)&&(u.material.needsUpdate=!0,h=M,d=M.version,f=t.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new on(new yi(2,2),new xn({name:"BackgroundMaterial",uniforms:yo(ps.background.uniforms),vertexShader:ps.background.vertexShader,fragmentShader:ps.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=At.getTransfer(M.colorSpace)!==zt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||f!==t.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,f=t.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,y){_.getRGB(eh,Pp(t)),i.buffers.color.setClear(eh.r,eh.g,eh.b,y,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:x,addToRenderList:m,dispose:v}}function RT(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(S,R,k,L,F){let V=!1,D=h(L,k,R);r!==D&&(r=D,c(r.object)),V=f(S,L,k,F),V&&g(S,L,k,F),F!==null&&e.update(F,t.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,y(S,R,k,L),F!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return t.createVertexArray()}function c(S){return t.bindVertexArray(S)}function u(S){return t.deleteVertexArray(S)}function h(S,R,k){let L=k.wireframe===!0,F=i[S.id];F===void 0&&(F={},i[S.id]=F);let V=F[R.id];V===void 0&&(V={},F[R.id]=V);let D=V[L];return D===void 0&&(D=d(l()),V[L]=D),D}function d(S){let R=[],k=[],L=[];for(let F=0;F<n;F++)R[F]=0,k[F]=0,L[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:k,attributeDivisors:L,object:S,attributes:{},index:null}}function f(S,R,k,L){let F=r.attributes,V=R.attributes,D=0,I=k.getAttributes();for(let C in I)if(I[C].location>=0){let H=F[C],J=V[C];if(J===void 0&&(C==="instanceMatrix"&&S.instanceMatrix&&(J=S.instanceMatrix),C==="instanceColor"&&S.instanceColor&&(J=S.instanceColor)),H===void 0||H.attribute!==J||J&&H.data!==J.data)return!0;D++}return r.attributesNum!==D||r.index!==L}function g(S,R,k,L){let F={},V=R.attributes,D=0,I=k.getAttributes();for(let C in I)if(I[C].location>=0){let H=V[C];H===void 0&&(C==="instanceMatrix"&&S.instanceMatrix&&(H=S.instanceMatrix),C==="instanceColor"&&S.instanceColor&&(H=S.instanceColor));let J={};J.attribute=H,H&&H.data&&(J.data=H.data),F[C]=J,D++}r.attributes=F,r.attributesNum=D,r.index=L}function x(){let S=r.newAttributes;for(let R=0,k=S.length;R<k;R++)S[R]=0}function m(S){p(S,0)}function p(S,R){let k=r.newAttributes,L=r.enabledAttributes,F=r.attributeDivisors;k[S]=1,L[S]===0&&(t.enableVertexAttribArray(S),L[S]=1),F[S]!==R&&(t.vertexAttribDivisor(S,R),F[S]=R)}function v(){let S=r.newAttributes,R=r.enabledAttributes;for(let k=0,L=R.length;k<L;k++)R[k]!==S[k]&&(t.disableVertexAttribArray(k),R[k]=0)}function _(S,R,k,L,F,V,D){D===!0?t.vertexAttribIPointer(S,R,k,F,V):t.vertexAttribPointer(S,R,k,L,F,V)}function y(S,R,k,L){x();let F=L.attributes,V=k.getAttributes(),D=R.defaultAttributeValues;for(let I in V){let C=V[I];if(C.location>=0){let O=F[I];if(O===void 0&&(I==="instanceMatrix"&&S.instanceMatrix&&(O=S.instanceMatrix),I==="instanceColor"&&S.instanceColor&&(O=S.instanceColor)),O!==void 0){let H=O.normalized,J=O.itemSize,le=e.get(O);if(le===void 0)continue;let ie=le.buffer,Ee=le.type,ce=le.bytesPerElement,$=Ee===t.INT||Ee===t.UNSIGNED_INT||O.gpuType===yf;if(O.isInterleavedBufferAttribute){let re=O.data,ye=re.stride,oe=O.offset;if(re.isInstancedInterleavedBuffer){for(let ue=0;ue<C.locationSize;ue++)p(C.location+ue,re.meshPerAttribute);S.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let ue=0;ue<C.locationSize;ue++)m(C.location+ue);t.bindBuffer(t.ARRAY_BUFFER,ie);for(let ue=0;ue<C.locationSize;ue++)_(C.location+ue,J/C.locationSize,Ee,H,ye*ce,(oe+J/C.locationSize*ue)*ce,$)}else{if(O.isInstancedBufferAttribute){for(let re=0;re<C.locationSize;re++)p(C.location+re,O.meshPerAttribute);S.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let re=0;re<C.locationSize;re++)m(C.location+re);t.bindBuffer(t.ARRAY_BUFFER,ie);for(let re=0;re<C.locationSize;re++)_(C.location+re,J/C.locationSize,Ee,H,J*ce,J/C.locationSize*re*ce,$)}}else if(D!==void 0){let H=D[I];if(H!==void 0)switch(H.length){case 2:t.vertexAttrib2fv(C.location,H);break;case 3:t.vertexAttrib3fv(C.location,H);break;case 4:t.vertexAttrib4fv(C.location,H);break;default:t.vertexAttrib1fv(C.location,H)}}}}v()}function M(){b();for(let S in i){let R=i[S];for(let k in R){let L=R[k];for(let F in L)u(L[F].object),delete L[F];delete R[k]}delete i[S]}}function A(S){if(i[S.id]===void 0)return;let R=i[S.id];for(let k in R){let L=R[k];for(let F in L)u(L[F].object),delete L[F];delete R[k]}delete i[S.id]}function E(S){for(let R in i){let k=i[R];if(k[S.id]===void 0)continue;let L=k[S.id];for(let F in L)u(L[F].object),delete L[F];delete k[S.id]}}function b(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:b,resetDefaultState:T,dispose:M,releaseStatesOfGeometry:A,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function IT(t,e,n){let i;function s(c){i=c}function r(c,u){t.drawArrays(i,c,u),n.update(u,i,1)}function o(c,u,h){h!==0&&(t.drawArraysInstanced(i,c,u,h),n.update(u,i,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];n.update(f,i,1)}function l(c,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*d[x];n.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function PT(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Ni&&i.convert(E)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let b=E===Pa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==hs&&i.convert(E)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Qi&&!b)}function l(E){if(E==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=n.logarithmicDepthBuffer===!0,d=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),p=t.getParameter(t.MAX_VERTEX_ATTRIBS),v=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),_=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,A=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:M,maxSamples:A}}function kT(t){let e=this,n=null,i=0,s=!1,r=!1,o=new ls,a=new ct,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){n=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=t.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let v=r?0:i,_=v*4,y=p.clippingState||null;l.value=y,y=u(g,d,_,f);for(let M=0;M!==_;++M)y[M]=n[M];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,y=f;_!==x;++_,y+=4)o.copy(h[_]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function zT(t){let e=new WeakMap;function n(o,a){return a===gf?o.mapping=go:a===xf&&(o.mapping=xo),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===gf||a===xf)if(e.has(o)){let l=e.get(o).texture;return n(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new qu(l.height);return c.fromEquirectangularTexture(t,o),e.set(o,c),o.addEventListener("dispose",s),n(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Da=4,Px=[.125,.215,.35,.446,.526,.582],So=20,Np=new Ca,kx=new Ke,Up=null,Fp=0,Op=0,Bp=!1,wo=(1+Math.sqrt(5))/2,La=1/wo,zx=[new Y(-wo,La,0),new Y(wo,La,0),new Y(-La,0,wo),new Y(La,0,wo),new Y(0,wo,-La),new Y(0,wo,La),new Y(-1,1,-1),new Y(1,1,-1),new Y(-1,1,1),new Y(1,1,1)],LT=new Y,ih=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,s=100,r={}){let{size:o=256,position:a=LT}=r;Up=this._renderer.getRenderTarget(),Fp=this._renderer.getActiveCubeFace(),Op=this._renderer.getActiveMipmapLevel(),Bp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Up,Fp,Op),this._renderer.xr.enabled=Bp,e.scissorTest=!1,th(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===go||e.mapping===xo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Up=this._renderer.getRenderTarget(),Fp=this._renderer.getActiveCubeFace(),Op=this._renderer.getActiveMipmapLevel(),Bp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:$i,minFilter:$i,generateMipmaps:!1,type:Pa,format:Ni,colorSpace:oo,depthBuffer:!1},s=Lx(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lx(e,n,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=DT(r)),this._blurMaterial=NT(r,e,n)}return s}_compileMaterial(e){let n=new on(this._lodPlanes[0],e);this._renderer.compile(n,Np)}_sceneToCubeUV(e,n,i,s,r){let l=new An(90,1,n,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(kx),h.toneMapping=Xs,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new Vs({name:"PMREM.Background",side:Pn,depthWrite:!1,depthTest:!1}),m=new on(new Aa,x),p=!1,v=e.background;v?v.isColor&&(x.color.copy(v),e.background=null,p=!0):(x.color.copy(kx),p=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[_],r.y,r.z)):y===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[_]));let M=this._cubeSize;th(s,y*M,_>2?M:0,M,M),h.setRenderTarget(s),p&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=v}_textureToCubeUV(e,n){let i=this._renderer,s=e.mapping===go||e.mapping===xo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nx()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dx());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new on(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;th(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(o,Np)}_applyPMREM(e){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=zx[(s-r-1)%zx.length];this._blur(e,r-1,r,o,a)}n.autoClear=i}_blur(e,n,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,n,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,n,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new on(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*So-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):So;m>So&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${So}`);let p=[],v=0;for(let E=0;E<So;++E){let b=E/x,T=Math.exp(-b*b/2);p.push(T),E===0?v+=T:E<m&&(v+=2*T)}for(let E=0;E<p.length;E++)p[E]=p[E]/v;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-i;let y=this._sizeLods[s],M=3*y*(s>_-Da?s-_+Da:0),A=4*(this._cubeSize-y);th(n,M,A,3*y,2*y),l.setRenderTarget(n),l.render(h,Np)}};function DT(t){let e=[],n=[],i=[],s=t,r=t-Da+1+Px.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);n.push(a);let l=1/a;o>t-Da?l=Px[o-t+Da-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*f),_=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let A=0;A<f;A++){let E=A%3*2/3-1,b=A>2?0:-1,T=[E,b,0,E+2/3,b,0,E+2/3,b+1,0,E,b,0,E+2/3,b+1,0,E,b+1,0];v.set(T,x*g*A),_.set(d,m*g*A);let S=[A,A,A,A,A,A];y.set(S,p*g*A)}let M=new Lt;M.setAttribute("position",new rn(v,x)),M.setAttribute("uv",new rn(_,m)),M.setAttribute("faceIndex",new rn(y,p)),e.push(M),s>Da&&s--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function Lx(t,e,n){let i=new Li(t,e,n);return i.texture.mapping=oc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function th(t,e,n,i,s){t.viewport.set(e,n,i,s),t.scissor.set(e,n,i,s)}function NT(t,e,n){let i=new Float32Array(So),s=new Y(0,1,0);return new xn({name:"SphericalGaussianBlur",defines:{n:So,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Kp(),fragmentShader:`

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
		`,blending:Ws,depthTest:!1,depthWrite:!1})}function Dx(){return new xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kp(),fragmentShader:`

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
		`,blending:Ws,depthTest:!1,depthWrite:!1})}function Nx(){return new xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ws,depthTest:!1,depthWrite:!1})}function Kp(){return`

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
	`}function UT(t){let e=new WeakMap,n=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===gf||l===xf,u=l===go||l===xo;if(c||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return n===null&&(n=new ih(t)),h=c?n.fromEquirectangular(a,h):n.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(n===null&&(n=new ih(t)),h=c?n.fromEquirectangular(a):n.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function FT(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=t.getExtension(i)}return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&Sa("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function OT(t,e,n,i){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,n.memory.geometries++),d}function l(h){let d=h.attributes;for(let f in d)e.update(d[f],t.ARRAY_BUFFER)}function c(h){let d=[],f=h.index,g=h.attributes.position,x=0;if(f!==null){let v=f.array;x=f.version;for(let _=0,y=v.length;_<y;_+=3){let M=v[_+0],A=v[_+1],E=v[_+2];d.push(M,A,A,E,E,M)}}else if(g!==void 0){let v=g.array;x=g.version;for(let _=0,y=v.length/3-1;_<y;_+=3){let M=_+0,A=_+1,E=_+2;d.push(M,A,A,E,E,M)}}else return;let m=new(Ip(d)?ql:lo)(d,1);m.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function BT(t,e,n){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){t.drawElements(i,f,r,d*o),n.update(f,i,1)}function c(d,f,g){g!==0&&(t.drawElementsInstanced(i,f,r,d*o,g),n.update(f,i,g))}function u(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];n.update(m,i,1)}function h(d,f,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=f[v]*x[v];n.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function VT(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(r/3);break;case t.LINES:n.lines+=a*(r/2);break;case t.LINE_STRIP:n.lines+=a*(r-1);break;case t.LINE_LOOP:n.lines+=a*r;break;case t.POINTS:n.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function HT(t,e,n){let i=new WeakMap,s=new Yt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let T=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;f===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let y=a.attributes.position.count*_,M=1;y>e.maxTextureSize&&(M=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let A=new Float32Array(y*M*4*h),E=new Wl(A,y,M,h);E.type=Qi,E.needsUpdate=!0;let b=_*4;for(let S=0;S<h;S++){let R=m[S],k=p[S],L=v[S],F=y*M*4*S;for(let V=0;V<R.count;V++){let D=V*b;f===!0&&(s.fromBufferAttribute(R,V),A[F+D+0]=s.x,A[F+D+1]=s.y,A[F+D+2]=s.z,A[F+D+3]=0),g===!0&&(s.fromBufferAttribute(k,V),A[F+D+4]=s.x,A[F+D+5]=s.y,A[F+D+6]=s.z,A[F+D+7]=0),x===!0&&(s.fromBufferAttribute(L,V),A[F+D+8]=s.x,A[F+D+9]=s.y,A[F+D+10]=s.z,A[F+D+11]=L.itemSize===4?s.w:1)}}d={count:h,texture:E,size:new Je(y,M)},i.set(a,d),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(t,"morphTargetBaseInfluence",g),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:r}}function GT(t,e,n,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:r,dispose:o}}var tv=new jn,Ux=new fo(1,1),nv=new Wl,iv=new Wu,sv=new jl,Fx=[],Ox=[],Bx=new Float32Array(16),Vx=new Float32Array(9),Hx=new Float32Array(4);function Ua(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=Fx[s];if(r===void 0&&(r=new Float32Array(s),Fx[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(r,a)}return r}function vn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function yn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function rh(t,e){let n=Ox[e];n===void 0&&(n=new Int32Array(e),Ox[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function WT(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function XT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(vn(n,e))return;t.uniform2fv(this.addr,e),yn(n,e)}}function qT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(vn(n,e))return;t.uniform3fv(this.addr,e),yn(n,e)}}function YT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(vn(n,e))return;t.uniform4fv(this.addr,e),yn(n,e)}}function jT(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(vn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),yn(n,e)}else{if(vn(n,i))return;Hx.set(i),t.uniformMatrix2fv(this.addr,!1,Hx),yn(n,i)}}function ZT(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(vn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),yn(n,e)}else{if(vn(n,i))return;Vx.set(i),t.uniformMatrix3fv(this.addr,!1,Vx),yn(n,i)}}function KT(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(vn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),yn(n,e)}else{if(vn(n,i))return;Bx.set(i),t.uniformMatrix4fv(this.addr,!1,Bx),yn(n,i)}}function JT(t,e){let n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function $T(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(vn(n,e))return;t.uniform2iv(this.addr,e),yn(n,e)}}function QT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(vn(n,e))return;t.uniform3iv(this.addr,e),yn(n,e)}}function eA(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(vn(n,e))return;t.uniform4iv(this.addr,e),yn(n,e)}}function tA(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function nA(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(vn(n,e))return;t.uniform2uiv(this.addr,e),yn(n,e)}}function iA(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(vn(n,e))return;t.uniform3uiv(this.addr,e),yn(n,e)}}function sA(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(vn(n,e))return;t.uniform4uiv(this.addr,e),yn(n,e)}}function rA(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_2D_SHADOW?(Ux.compareFunction=Cp,r=Ux):r=tv,n.setTexture2D(e||r,s)}function oA(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(e||iv,s)}function aA(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(e||sv,s)}function lA(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(e||nv,s)}function cA(t){switch(t){case 5126:return WT;case 35664:return XT;case 35665:return qT;case 35666:return YT;case 35674:return jT;case 35675:return ZT;case 35676:return KT;case 5124:case 35670:return JT;case 35667:case 35671:return $T;case 35668:case 35672:return QT;case 35669:case 35673:return eA;case 5125:return tA;case 36294:return nA;case 36295:return iA;case 36296:return sA;case 35678:case 36198:case 36298:case 36306:case 35682:return rA;case 35679:case 36299:case 36307:return oA;case 35680:case 36300:case 36308:case 36293:return aA;case 36289:case 36303:case 36311:case 36292:return lA}}function uA(t,e){t.uniform1fv(this.addr,e)}function fA(t,e){let n=Ua(e,this.size,2);t.uniform2fv(this.addr,n)}function hA(t,e){let n=Ua(e,this.size,3);t.uniform3fv(this.addr,n)}function dA(t,e){let n=Ua(e,this.size,4);t.uniform4fv(this.addr,n)}function pA(t,e){let n=Ua(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function mA(t,e){let n=Ua(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function gA(t,e){let n=Ua(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function xA(t,e){t.uniform1iv(this.addr,e)}function vA(t,e){t.uniform2iv(this.addr,e)}function yA(t,e){t.uniform3iv(this.addr,e)}function _A(t,e){t.uniform4iv(this.addr,e)}function MA(t,e){t.uniform1uiv(this.addr,e)}function wA(t,e){t.uniform2uiv(this.addr,e)}function SA(t,e){t.uniform3uiv(this.addr,e)}function TA(t,e){t.uniform4uiv(this.addr,e)}function AA(t,e,n){let i=this.cache,s=e.length,r=rh(n,s);vn(i,r)||(t.uniform1iv(this.addr,r),yn(i,r));for(let o=0;o!==s;++o)n.setTexture2D(e[o]||tv,r[o])}function EA(t,e,n){let i=this.cache,s=e.length,r=rh(n,s);vn(i,r)||(t.uniform1iv(this.addr,r),yn(i,r));for(let o=0;o!==s;++o)n.setTexture3D(e[o]||iv,r[o])}function bA(t,e,n){let i=this.cache,s=e.length,r=rh(n,s);vn(i,r)||(t.uniform1iv(this.addr,r),yn(i,r));for(let o=0;o!==s;++o)n.setTextureCube(e[o]||sv,r[o])}function CA(t,e,n){let i=this.cache,s=e.length,r=rh(n,s);vn(i,r)||(t.uniform1iv(this.addr,r),yn(i,r));for(let o=0;o!==s;++o)n.setTexture2DArray(e[o]||nv,r[o])}function RA(t){switch(t){case 5126:return uA;case 35664:return fA;case 35665:return hA;case 35666:return dA;case 35674:return pA;case 35675:return mA;case 35676:return gA;case 5124:case 35670:return xA;case 35667:case 35671:return vA;case 35668:case 35672:return yA;case 35669:case 35673:return _A;case 5125:return MA;case 36294:return wA;case 36295:return SA;case 36296:return TA;case 35678:case 36198:case 36298:case 36306:case 35682:return AA;case 35679:case 36299:case 36307:return EA;case 35680:case 36300:case 36308:case 36293:return bA;case 36289:case 36303:case 36311:case 36292:return CA}}var Hp=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=cA(n.type)}},Gp=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=RA(n.type)}},Wp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,n[a.id],i)}}},Vp=/(\w+)(\])?(\[|\.)?/g;function Gx(t,e){t.seq.push(e),t.map[e.id]=e}function IA(t,e,n){let i=t.name,s=i.length;for(Vp.lastIndex=0;;){let r=Vp.exec(i),o=Vp.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Gx(n,c===void 0?new Hp(a,t,e):new Gp(a,t,e));break}else{let h=n.map[a];h===void 0&&(h=new Wp(a),Gx(n,h)),n=h}}}var Na=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(n,s),o=e.getUniformLocation(n,r.name);IA(r,o,this)}}setValue(e,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(e,i,s)}setOptional(e,n,i){let s=n[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,n,i,s){for(let r=0,o=n.length;r!==o;++r){let a=n[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,n){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in n&&i.push(o)}return i}};function Wx(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var PA=37297,kA=0;function zA(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var Xx=new ct;function LA(t){At._getMatrix(Xx,At.workingColorSpace,t);let e=`mat3( ${Xx.elements.map(n=>n.toFixed(4))} )`;switch(At.getTransfer(t)){case Vl:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function qx(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+zA(t.getShaderSource(e),a)}else return r}function DA(t,e){let n=LA(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function NA(t,e){let n;switch(e){case nx:n="Linear";break;case ix:n="Reinhard";break;case sx:n="Cineon";break;case rx:n="ACESFilmic";break;case ax:n="AgX";break;case lx:n="Neutral";break;case ox:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var nh=new Y;function UA(){At.getLuminanceCoefficients(nh);let t=nh.x.toFixed(4),e=nh.y.toFixed(4),n=nh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function FA(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hc).join(`
`)}function OA(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function BA(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),o=r.name,a=1;r.type===t.FLOAT_MAT2&&(a=2),r.type===t.FLOAT_MAT3&&(a=3),r.type===t.FLOAT_MAT4&&(a=4),n[o]={type:r.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function hc(t){return t!==""}function Yx(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function jx(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var VA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xp(t){return t.replace(VA,GA)}var HA=new Map;function GA(t,e){let n=pt[e];if(n===void 0){let i=HA.get(e);if(i!==void 0)n=pt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Xp(n)}var WA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zx(t){return t.replace(WA,XA)}function XA(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kx(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}function qA(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===gp?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===Dg?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===fs&&(e="SHADOWMAP_TYPE_VSM"),e}function YA(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case go:case xo:e="ENVMAP_TYPE_CUBE";break;case oc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function jA(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case xo:e="ENVMAP_MODE_REFRACTION";break}return e}function ZA(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case yp:e="ENVMAP_BLENDING_MULTIPLY";break;case ex:e="ENVMAP_BLENDING_MIX";break;case tx:e="ENVMAP_BLENDING_ADD";break}return e}function KA(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function JA(t,e,n,i){let s=t.getContext(),r=n.defines,o=n.vertexShader,a=n.fragmentShader,l=qA(n),c=YA(n),u=jA(n),h=ZA(n),d=KA(n),f=FA(n),g=OA(r),x=s.createProgram(),m,p,v=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(hc).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(hc).join(`
`),p.length>0&&(p+=`
`)):(m=[Kx(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hc).join(`
`),p=[Kx(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Xs?"#define TONE_MAPPING":"",n.toneMapping!==Xs?pt.tonemapping_pars_fragment:"",n.toneMapping!==Xs?NA("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,DA("linearToOutputTexel",n.outputColorSpace),UA(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(hc).join(`
`)),o=Xp(o),o=Yx(o,n),o=jx(o,n),a=Xp(a),a=Yx(a,n),a=jx(a,n),o=Zx(o),a=Zx(a),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",n.glslVersion===Rp?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Rp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=v+m+o,y=v+p+a,M=Wx(s,s.VERTEX_SHADER,_),A=Wx(s,s.FRAGMENT_SHADER,y);s.attachShader(x,M),s.attachShader(x,A),n.index0AttributeName!==void 0?s.bindAttribLocation(x,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(R){if(t.debug.checkShaderErrors){let k=s.getProgramInfoLog(x)||"",L=s.getShaderInfoLog(M)||"",F=s.getShaderInfoLog(A)||"",V=k.trim(),D=L.trim(),I=F.trim(),C=!0,O=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(C=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(s,x,M,A);else{let H=qx(s,M,"vertex"),J=qx(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+H+`
`+J)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(D===""||I==="")&&(O=!1);O&&(R.diagnostics={runnable:C,programLog:V,vertexShader:{log:D,prefix:m},fragmentShader:{log:I,prefix:p}})}s.deleteShader(M),s.deleteShader(A),b=new Na(s,x),T=BA(s,x)}let b;this.getUniforms=function(){return b===void 0&&E(this),b};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let S=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,PA)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=kA++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=A,this}var $A=0,qp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let n=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new Yp(e),n.set(e,i)),i}},Yp=class{constructor(e){this.id=$A++,this.code=e,this.usedTimes=0}};function QA(t,e,n,i,s,r,o){let a=new Xl,l=new qp,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return c.add(T),T===0?"uv":`uv${T}`}function m(T,S,R,k,L){let F=k.fog,V=L.geometry,D=T.isMeshStandardMaterial?k.environment:null,I=(T.isMeshStandardMaterial?n:e).get(T.envMap||D),C=I&&I.mapping===oc?I.image.height:null,O=g[T.type];T.precision!==null&&(f=s.getMaxPrecision(T.precision),f!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",f,"instead."));let H=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,J=H!==void 0?H.length:0,le=0;V.morphAttributes.position!==void 0&&(le=1),V.morphAttributes.normal!==void 0&&(le=2),V.morphAttributes.color!==void 0&&(le=3);let ie,Ee,ce,$;if(O){let lt=ps[O];ie=lt.vertexShader,Ee=lt.fragmentShader}else ie=T.vertexShader,Ee=T.fragmentShader,l.update(T),ce=l.getVertexShaderID(T),$=l.getFragmentShaderID(T);let re=t.getRenderTarget(),ye=t.state.buffers.depth.getReversed(),oe=L.isInstancedMesh===!0,ue=L.isBatchedMesh===!0,Te=!!T.map,Oe=!!T.matcap,U=!!I,He=!!T.aoMap,Ue=!!T.lightMap,ke=!!T.bumpMap,j=!!T.normalMap,Le=!!T.displacementMap,he=!!T.emissiveMap,Ie=!!T.metalnessMap,dt=!!T.roughnessMap,bt=T.anisotropy>0,N=T.clearcoat>0,P=T.dispersion>0,q=T.iridescence>0,te=T.sheen>0,ae=T.transmission>0,X=bt&&!!T.anisotropyMap,ze=N&&!!T.clearcoatMap,de=N&&!!T.clearcoatNormalMap,be=N&&!!T.clearcoatRoughnessMap,Be=q&&!!T.iridescenceMap,_e=q&&!!T.iridescenceThicknessMap,Ce=te&&!!T.sheenColorMap,Ge=te&&!!T.sheenRoughnessMap,Ae=!!T.specularMap,xe=!!T.specularColorMap,Xe=!!T.specularIntensityMap,G=ae&&!!T.transmissionMap,ve=ae&&!!T.thicknessMap,Se=!!T.gradientMap,pe=!!T.alphaMap,me=T.alphaTest>0,fe=!!T.alphaHash,De=!!T.extensions,at=Xs;T.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(at=t.toneMapping);let Ut={shaderID:O,shaderType:T.type,shaderName:T.name,vertexShader:ie,fragmentShader:Ee,defines:T.defines,customVertexShaderID:ce,customFragmentShaderID:$,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:f,batching:ue,batchingColor:ue&&L._colorsTexture!==null,instancing:oe,instancingColor:oe&&L.instanceColor!==null,instancingMorph:oe&&L.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:re===null?t.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:oo,alphaToCoverage:!!T.alphaToCoverage,map:Te,matcap:Oe,envMap:U,envMapMode:U&&I.mapping,envMapCubeUVHeight:C,aoMap:He,lightMap:Ue,bumpMap:ke,normalMap:j,displacementMap:d&&Le,emissiveMap:he,normalMapObjectSpace:j&&T.normalMapType===dx,normalMapTangentSpace:j&&T.normalMapType===hx,metalnessMap:Ie,roughnessMap:dt,anisotropy:bt,anisotropyMap:X,clearcoat:N,clearcoatMap:ze,clearcoatNormalMap:de,clearcoatRoughnessMap:be,dispersion:P,iridescence:q,iridescenceMap:Be,iridescenceThicknessMap:_e,sheen:te,sheenColorMap:Ce,sheenRoughnessMap:Ge,specularMap:Ae,specularColorMap:xe,specularIntensityMap:Xe,transmission:ae,transmissionMap:G,thicknessMap:ve,gradientMap:Se,opaque:T.transparent===!1&&T.blending===Us&&T.alphaToCoverage===!1,alphaMap:pe,alphaTest:me,alphaHash:fe,combine:T.combine,mapUv:Te&&x(T.map.channel),aoMapUv:He&&x(T.aoMap.channel),lightMapUv:Ue&&x(T.lightMap.channel),bumpMapUv:ke&&x(T.bumpMap.channel),normalMapUv:j&&x(T.normalMap.channel),displacementMapUv:Le&&x(T.displacementMap.channel),emissiveMapUv:he&&x(T.emissiveMap.channel),metalnessMapUv:Ie&&x(T.metalnessMap.channel),roughnessMapUv:dt&&x(T.roughnessMap.channel),anisotropyMapUv:X&&x(T.anisotropyMap.channel),clearcoatMapUv:ze&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:de&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&x(T.sheenRoughnessMap.channel),specularMapUv:Ae&&x(T.specularMap.channel),specularColorMapUv:xe&&x(T.specularColorMap.channel),specularIntensityMapUv:Xe&&x(T.specularIntensityMap.channel),transmissionMapUv:G&&x(T.transmissionMap.channel),thicknessMapUv:ve&&x(T.thicknessMap.channel),alphaMapUv:pe&&x(T.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(j||bt),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!V.attributes.uv&&(Te||pe),fog:!!F,useFog:T.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ye,skinning:L.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:le,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:t.shadowMap.enabled&&R.length>0,shadowMapType:t.shadowMap.type,toneMapping:at,decodeVideoTexture:Te&&T.map.isVideoTexture===!0&&At.getTransfer(T.map.colorSpace)===zt,decodeVideoTextureEmissive:he&&T.emissiveMap.isVideoTexture===!0&&At.getTransfer(T.emissiveMap.colorSpace)===zt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Dt,flipSided:T.side===Pn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:De&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&T.extensions.multiDraw===!0||ue)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Ut.vertexUv1s=c.has(1),Ut.vertexUv2s=c.has(2),Ut.vertexUv3s=c.has(3),c.clear(),Ut}function p(T){let S=[];if(T.shaderID?S.push(T.shaderID):(S.push(T.customVertexShaderID),S.push(T.customFragmentShaderID)),T.defines!==void 0)for(let R in T.defines)S.push(R),S.push(T.defines[R]);return T.isRawShaderMaterial===!1&&(v(S,T),_(S,T),S.push(t.outputColorSpace)),S.push(T.customProgramCacheKey),S.join()}function v(T,S){T.push(S.precision),T.push(S.outputColorSpace),T.push(S.envMapMode),T.push(S.envMapCubeUVHeight),T.push(S.mapUv),T.push(S.alphaMapUv),T.push(S.lightMapUv),T.push(S.aoMapUv),T.push(S.bumpMapUv),T.push(S.normalMapUv),T.push(S.displacementMapUv),T.push(S.emissiveMapUv),T.push(S.metalnessMapUv),T.push(S.roughnessMapUv),T.push(S.anisotropyMapUv),T.push(S.clearcoatMapUv),T.push(S.clearcoatNormalMapUv),T.push(S.clearcoatRoughnessMapUv),T.push(S.iridescenceMapUv),T.push(S.iridescenceThicknessMapUv),T.push(S.sheenColorMapUv),T.push(S.sheenRoughnessMapUv),T.push(S.specularMapUv),T.push(S.specularColorMapUv),T.push(S.specularIntensityMapUv),T.push(S.transmissionMapUv),T.push(S.thicknessMapUv),T.push(S.combine),T.push(S.fogExp2),T.push(S.sizeAttenuation),T.push(S.morphTargetsCount),T.push(S.morphAttributeCount),T.push(S.numDirLights),T.push(S.numPointLights),T.push(S.numSpotLights),T.push(S.numSpotLightMaps),T.push(S.numHemiLights),T.push(S.numRectAreaLights),T.push(S.numDirLightShadows),T.push(S.numPointLightShadows),T.push(S.numSpotLightShadows),T.push(S.numSpotLightShadowsWithMaps),T.push(S.numLightProbes),T.push(S.shadowMapType),T.push(S.toneMapping),T.push(S.numClippingPlanes),T.push(S.numClipIntersection),T.push(S.depthPacking)}function _(T,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),T.push(a.mask)}function y(T){let S=g[T.type],R;if(S){let k=ps[S];R=Tx.clone(k.uniforms)}else R=T.uniforms;return R}function M(T,S){let R;for(let k=0,L=u.length;k<L;k++){let F=u[k];if(F.cacheKey===S){R=F,++R.usedTimes;break}}return R===void 0&&(R=new JA(t,S,T,r),u.push(R)),R}function A(T){if(--T.usedTimes===0){let S=u.indexOf(T);u[S]=u[u.length-1],u.pop(),T.destroy()}}function E(T){l.remove(T)}function b(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:M,releaseProgram:A,releaseShaderCache:E,programs:u,dispose:b}}function eE(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function s(o,a,l){t.get(o)[a]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function tE(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function Jx(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function $x(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function o(h,d,f,g,x,m){let p=t[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},t[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),e++,p}function a(h,d,f,g,x,m){let p=o(h,d,f,g,x,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):n.push(p)}function l(h,d,f,g,x,m){let p=o(h,d,f,g,x,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):n.unshift(p)}function c(h,d){n.length>1&&n.sort(h||tE),i.length>1&&i.sort(d||Jx),s.length>1&&s.sort(d||Jx)}function u(){for(let h=e,d=t.length;h<d;h++){let f=t[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function nE(){let t=new WeakMap;function e(i,s){let r=t.get(i),o;return r===void 0?(o=new $x,t.set(i,[o])):s>=r.length?(o=new $x,r.push(o)):o=r[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function iE(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new Y,color:new Ke};break;case"SpotLight":n={position:new Y,direction:new Y,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new Y,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":n={direction:new Y,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":n={color:new Ke,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return t[e.id]=n,n}}}function sE(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var rE=0;function oE(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function aE(t){let e=new iE,n=sE(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Y);let s=new Y,r=new It,o=new It;function a(c){let u=0,h=0,d=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,v=0,_=0,y=0,M=0,A=0,E=0;c.sort(oE);for(let T=0,S=c.length;T<S;T++){let R=c[T],k=R.color,L=R.intensity,F=R.distance,V=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=k.r*L,h+=k.g*L,d+=k.b*L;else if(R.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(R.sh.coefficients[D],L);E++}else if(R.isDirectionalLight){let D=e.get(R);if(D.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let I=R.shadow,C=n.get(R);C.shadowIntensity=I.intensity,C.shadowBias=I.bias,C.shadowNormalBias=I.normalBias,C.shadowRadius=I.radius,C.shadowMapSize=I.mapSize,i.directionalShadow[f]=C,i.directionalShadowMap[f]=V,i.directionalShadowMatrix[f]=R.shadow.matrix,v++}i.directional[f]=D,f++}else if(R.isSpotLight){let D=e.get(R);D.position.setFromMatrixPosition(R.matrixWorld),D.color.copy(k).multiplyScalar(L),D.distance=F,D.coneCos=Math.cos(R.angle),D.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),D.decay=R.decay,i.spot[x]=D;let I=R.shadow;if(R.map&&(i.spotLightMap[M]=R.map,M++,I.updateMatrices(R),R.castShadow&&A++),i.spotLightMatrix[x]=I.matrix,R.castShadow){let C=n.get(R);C.shadowIntensity=I.intensity,C.shadowBias=I.bias,C.shadowNormalBias=I.normalBias,C.shadowRadius=I.radius,C.shadowMapSize=I.mapSize,i.spotShadow[x]=C,i.spotShadowMap[x]=V,y++}x++}else if(R.isRectAreaLight){let D=e.get(R);D.color.copy(k).multiplyScalar(L),D.halfWidth.set(R.width*.5,0,0),D.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=D,m++}else if(R.isPointLight){let D=e.get(R);if(D.color.copy(R.color).multiplyScalar(R.intensity),D.distance=R.distance,D.decay=R.decay,R.castShadow){let I=R.shadow,C=n.get(R);C.shadowIntensity=I.intensity,C.shadowBias=I.bias,C.shadowNormalBias=I.normalBias,C.shadowRadius=I.radius,C.shadowMapSize=I.mapSize,C.shadowCameraNear=I.camera.near,C.shadowCameraFar=I.camera.far,i.pointShadow[g]=C,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=R.shadow.matrix,_++}i.point[g]=D,g++}else if(R.isHemisphereLight){let D=e.get(R);D.skyColor.copy(R.color).multiplyScalar(L),D.groundColor.copy(R.groundColor).multiplyScalar(L),i.hemi[p]=D,p++}}m>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Re.LTC_FLOAT_1,i.rectAreaLTC2=Re.LTC_FLOAT_2):(i.rectAreaLTC1=Re.LTC_HALF_1,i.rectAreaLTC2=Re.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let b=i.hash;(b.directionalLength!==f||b.pointLength!==g||b.spotLength!==x||b.rectAreaLength!==m||b.hemiLength!==p||b.numDirectionalShadows!==v||b.numPointShadows!==_||b.numSpotShadows!==y||b.numSpotMaps!==M||b.numLightProbes!==E)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+M-A,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=E,b.directionalLength=f,b.pointLength=g,b.spotLength=x,b.rectAreaLength=m,b.hemiLength=p,b.numDirectionalShadows=v,b.numPointShadows=_,b.numSpotShadows=y,b.numSpotMaps=M,b.numLightProbes=E,i.version=rE++)}function l(c,u){let h=0,d=0,f=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let _=c[p];if(_.isDirectionalLight){let y=i.directional[h];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),h++}else if(_.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(_.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function Qx(t){let e=new aE(t),n=[],i=[];function s(u){c.camera=u,n.length=0,i.length=0}function r(u){n.push(u)}function o(u){i.push(u)}function a(){e.setup(n)}function l(u){e.setupView(n,u)}let c={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function lE(t){let e=new WeakMap;function n(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Qx(t),e.set(s,[a])):r>=o.length?(a=new Qx(t),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:n,dispose:i}}var cE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uE=`uniform sampler2D shadow_pass;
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
}`;function fE(t,e,n){let i=new uo,s=new Je,r=new Je,o=new Yt,a=new Ju({depthPacking:fx}),l=new $u,c={},u=n.maxTextureSize,h={[Ji]:Pn,[Pn]:Ji,[Dt]:Dt},d=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:cE,fragmentShader:uE}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Lt;g.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new on(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gp;let p=this.type;this.render=function(A,E,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let T=t.getRenderTarget(),S=t.getActiveCubeFace(),R=t.getActiveMipmapLevel(),k=t.state;k.setBlending(Ws),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let L=p!==fs&&this.type===fs,F=p===fs&&this.type!==fs;for(let V=0,D=A.length;V<D;V++){let I=A[V],C=I.shadow;if(C===void 0){console.warn("THREE.WebGLShadowMap:",I,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;s.copy(C.mapSize);let O=C.getFrameExtents();if(s.multiply(O),r.copy(C.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/O.x),s.x=r.x*O.x,C.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/O.y),s.y=r.y*O.y,C.mapSize.y=r.y)),C.map===null||L===!0||F===!0){let J=this.type!==fs?{minFilter:li,magFilter:li}:{};C.map!==null&&C.map.dispose(),C.map=new Li(s.x,s.y,J),C.map.texture.name=I.name+".shadowMap",C.camera.updateProjectionMatrix()}t.setRenderTarget(C.map),t.clear();let H=C.getViewportCount();for(let J=0;J<H;J++){let le=C.getViewport(J);o.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),k.viewport(o),C.updateMatrices(I,J),i=C.getFrustum(),y(E,b,C.camera,I,this.type)}C.isPointLightShadow!==!0&&this.type===fs&&v(C,b),C.needsUpdate=!1}p=this.type,m.needsUpdate=!1,t.setRenderTarget(T,S,R)};function v(A,E){let b=e.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Li(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,t.setRenderTarget(A.mapPass),t.clear(),t.renderBufferDirect(E,null,b,d,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,t.setRenderTarget(A.map),t.clear(),t.renderBufferDirect(E,null,b,f,x,null)}function _(A,E,b,T){let S=null,R=b.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)S=R;else if(S=b.isPointLight===!0?l:a,t.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let k=S.uuid,L=E.uuid,F=c[k];F===void 0&&(F={},c[k]=F);let V=F[L];V===void 0&&(V=S.clone(),F[L]=V,E.addEventListener("dispose",M)),S=V}if(S.visible=E.visible,S.wireframe=E.wireframe,T===fs?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:h[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,b.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let k=t.properties.get(S);k.light=b}return S}function y(A,E,b,T,S){if(A.visible===!1)return;if(A.layers.test(E.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===fs)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld);let L=e.update(A),F=A.material;if(Array.isArray(F)){let V=L.groups;for(let D=0,I=V.length;D<I;D++){let C=V[D],O=F[C.materialIndex];if(O&&O.visible){let H=_(A,O,T,S);A.onBeforeShadow(t,A,E,b,L,H,C),t.renderBufferDirect(b,null,L,H,A,C),A.onAfterShadow(t,A,E,b,L,H,C)}}}else if(F.visible){let V=_(A,F,T,S);A.onBeforeShadow(t,A,E,b,L,V,null),t.renderBufferDirect(b,null,L,V,A,null),A.onAfterShadow(t,A,E,b,L,V,null)}}let k=A.children;for(let L=0,F=k.length;L<F;L++)y(k[L],E,b,T,S)}function M(A){A.target.removeEventListener("dispose",M);for(let b in c){let T=c[b],S=A.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}var hE={[uf]:Ra,[ff]:pf,[hf]:mf,[ro]:df,[Ra]:uf,[pf]:ff,[mf]:hf,[df]:ro};function dE(t,e){function n(){let G=!1,ve=new Yt,Se=null,pe=new Yt(0,0,0,0);return{setMask:function(me){Se!==me&&!G&&(t.colorMask(me,me,me,me),Se=me)},setLocked:function(me){G=me},setClear:function(me,fe,De,at,Ut){Ut===!0&&(me*=at,fe*=at,De*=at),ve.set(me,fe,De,at),pe.equals(ve)===!1&&(t.clearColor(me,fe,De,at),pe.copy(ve))},reset:function(){G=!1,Se=null,pe.set(-1,0,0,0)}}}function i(){let G=!1,ve=!1,Se=null,pe=null,me=null;return{setReversed:function(fe){if(ve!==fe){let De=e.get("EXT_clip_control");fe?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),ve=fe;let at=me;me=null,this.setClear(at)}},getReversed:function(){return ve},setTest:function(fe){fe?re(t.DEPTH_TEST):ye(t.DEPTH_TEST)},setMask:function(fe){Se!==fe&&!G&&(t.depthMask(fe),Se=fe)},setFunc:function(fe){if(ve&&(fe=hE[fe]),pe!==fe){switch(fe){case uf:t.depthFunc(t.NEVER);break;case Ra:t.depthFunc(t.ALWAYS);break;case ff:t.depthFunc(t.LESS);break;case ro:t.depthFunc(t.LEQUAL);break;case hf:t.depthFunc(t.EQUAL);break;case df:t.depthFunc(t.GEQUAL);break;case pf:t.depthFunc(t.GREATER);break;case mf:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}pe=fe}},setLocked:function(fe){G=fe},setClear:function(fe){me!==fe&&(ve&&(fe=1-fe),t.clearDepth(fe),me=fe)},reset:function(){G=!1,Se=null,pe=null,me=null,ve=!1}}}function s(){let G=!1,ve=null,Se=null,pe=null,me=null,fe=null,De=null,at=null,Ut=null;return{setTest:function(lt){G||(lt?re(t.STENCIL_TEST):ye(t.STENCIL_TEST))},setMask:function(lt){ve!==lt&&!G&&(t.stencilMask(lt),ve=lt)},setFunc:function(lt,Ci,Ri){(Se!==lt||pe!==Ci||me!==Ri)&&(t.stencilFunc(lt,Ci,Ri),Se=lt,pe=Ci,me=Ri)},setOp:function(lt,Ci,Ri){(fe!==lt||De!==Ci||at!==Ri)&&(t.stencilOp(lt,Ci,Ri),fe=lt,De=Ci,at=Ri)},setLocked:function(lt){G=lt},setClear:function(lt){Ut!==lt&&(t.clearStencil(lt),Ut=lt)},reset:function(){G=!1,ve=null,Se=null,pe=null,me=null,fe=null,De=null,at=null,Ut=null}}}let r=new n,o=new i,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,v=null,_=null,y=null,M=null,A=null,E=new Ke(0,0,0),b=0,T=!1,S=null,R=null,k=null,L=null,F=null,V=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,I=0,C=t.getParameter(t.VERSION);C.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(C)[1]),D=I>=1):C.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(C)[1]),D=I>=2);let O=null,H={},J=t.getParameter(t.SCISSOR_BOX),le=t.getParameter(t.VIEWPORT),ie=new Yt().fromArray(J),Ee=new Yt().fromArray(le);function ce(G,ve,Se,pe){let me=new Uint8Array(4),fe=t.createTexture();t.bindTexture(G,fe),t.texParameteri(G,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(G,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let De=0;De<Se;De++)G===t.TEXTURE_3D||G===t.TEXTURE_2D_ARRAY?t.texImage3D(ve,0,t.RGBA,1,1,pe,0,t.RGBA,t.UNSIGNED_BYTE,me):t.texImage2D(ve+De,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,me);return fe}let $={};$[t.TEXTURE_2D]=ce(t.TEXTURE_2D,t.TEXTURE_2D,1),$[t.TEXTURE_CUBE_MAP]=ce(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[t.TEXTURE_2D_ARRAY]=ce(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),$[t.TEXTURE_3D]=ce(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),re(t.DEPTH_TEST),o.setFunc(ro),ke(!1),j(mp),re(t.CULL_FACE),He(Ws);function re(G){u[G]!==!0&&(t.enable(G),u[G]=!0)}function ye(G){u[G]!==!1&&(t.disable(G),u[G]=!1)}function oe(G,ve){return h[G]!==ve?(t.bindFramebuffer(G,ve),h[G]=ve,G===t.DRAW_FRAMEBUFFER&&(h[t.FRAMEBUFFER]=ve),G===t.FRAMEBUFFER&&(h[t.DRAW_FRAMEBUFFER]=ve),!0):!1}function ue(G,ve){let Se=f,pe=!1;if(G){Se=d.get(ve),Se===void 0&&(Se=[],d.set(ve,Se));let me=G.textures;if(Se.length!==me.length||Se[0]!==t.COLOR_ATTACHMENT0){for(let fe=0,De=me.length;fe<De;fe++)Se[fe]=t.COLOR_ATTACHMENT0+fe;Se.length=me.length,pe=!0}}else Se[0]!==t.BACK&&(Se[0]=t.BACK,pe=!0);pe&&t.drawBuffers(Se)}function Te(G){return g!==G?(t.useProgram(G),g=G,!0):!1}let Oe={[Mr]:t.FUNC_ADD,[Ug]:t.FUNC_SUBTRACT,[Fg]:t.FUNC_REVERSE_SUBTRACT};Oe[Og]=t.MIN,Oe[Bg]=t.MAX;let U={[Vg]:t.ZERO,[Hg]:t.ONE,[Gg]:t.SRC_COLOR,[Nu]:t.SRC_ALPHA,[Zg]:t.SRC_ALPHA_SATURATE,[Yg]:t.DST_COLOR,[Xg]:t.DST_ALPHA,[Wg]:t.ONE_MINUS_SRC_COLOR,[Uu]:t.ONE_MINUS_SRC_ALPHA,[jg]:t.ONE_MINUS_DST_COLOR,[qg]:t.ONE_MINUS_DST_ALPHA,[Kg]:t.CONSTANT_COLOR,[Jg]:t.ONE_MINUS_CONSTANT_COLOR,[$g]:t.CONSTANT_ALPHA,[Qg]:t.ONE_MINUS_CONSTANT_ALPHA};function He(G,ve,Se,pe,me,fe,De,at,Ut,lt){if(G===Ws){x===!0&&(ye(t.BLEND),x=!1);return}if(x===!1&&(re(t.BLEND),x=!0),G!==Ng){if(G!==m||lt!==T){if((p!==Mr||y!==Mr)&&(t.blendEquation(t.FUNC_ADD),p=Mr,y=Mr),lt)switch(G){case Us:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case kn:t.blendFunc(t.ONE,t.ONE);break;case xp:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case vp:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Us:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case kn:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case xp:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vp:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}v=null,_=null,M=null,A=null,E.set(0,0,0),b=0,m=G,T=lt}return}me=me||ve,fe=fe||Se,De=De||pe,(ve!==p||me!==y)&&(t.blendEquationSeparate(Oe[ve],Oe[me]),p=ve,y=me),(Se!==v||pe!==_||fe!==M||De!==A)&&(t.blendFuncSeparate(U[Se],U[pe],U[fe],U[De]),v=Se,_=pe,M=fe,A=De),(at.equals(E)===!1||Ut!==b)&&(t.blendColor(at.r,at.g,at.b,Ut),E.copy(at),b=Ut),m=G,T=!1}function Ue(G,ve){G.side===Dt?ye(t.CULL_FACE):re(t.CULL_FACE);let Se=G.side===Pn;ve&&(Se=!Se),ke(Se),G.blending===Us&&G.transparent===!1?He(Ws):He(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let pe=G.stencilWrite;a.setTest(pe),pe&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),he(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?re(t.SAMPLE_ALPHA_TO_COVERAGE):ye(t.SAMPLE_ALPHA_TO_COVERAGE)}function ke(G){S!==G&&(G?t.frontFace(t.CW):t.frontFace(t.CCW),S=G)}function j(G){G!==zg?(re(t.CULL_FACE),G!==R&&(G===mp?t.cullFace(t.BACK):G===Lg?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):ye(t.CULL_FACE),R=G}function Le(G){G!==k&&(D&&t.lineWidth(G),k=G)}function he(G,ve,Se){G?(re(t.POLYGON_OFFSET_FILL),(L!==ve||F!==Se)&&(t.polygonOffset(ve,Se),L=ve,F=Se)):ye(t.POLYGON_OFFSET_FILL)}function Ie(G){G?re(t.SCISSOR_TEST):ye(t.SCISSOR_TEST)}function dt(G){G===void 0&&(G=t.TEXTURE0+V-1),O!==G&&(t.activeTexture(G),O=G)}function bt(G,ve,Se){Se===void 0&&(O===null?Se=t.TEXTURE0+V-1:Se=O);let pe=H[Se];pe===void 0&&(pe={type:void 0,texture:void 0},H[Se]=pe),(pe.type!==G||pe.texture!==ve)&&(O!==Se&&(t.activeTexture(Se),O=Se),t.bindTexture(G,ve||$[G]),pe.type=G,pe.texture=ve)}function N(){let G=H[O];G!==void 0&&G.type!==void 0&&(t.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function P(){try{t.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function q(){try{t.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function te(){try{t.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ae(){try{t.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function X(){try{t.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ze(){try{t.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function de(){try{t.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function be(){try{t.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Be(){try{t.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function _e(){try{t.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ce(G){ie.equals(G)===!1&&(t.scissor(G.x,G.y,G.z,G.w),ie.copy(G))}function Ge(G){Ee.equals(G)===!1&&(t.viewport(G.x,G.y,G.z,G.w),Ee.copy(G))}function Ae(G,ve){let Se=c.get(ve);Se===void 0&&(Se=new WeakMap,c.set(ve,Se));let pe=Se.get(G);pe===void 0&&(pe=t.getUniformBlockIndex(ve,G.name),Se.set(G,pe))}function xe(G,ve){let pe=c.get(ve).get(G);l.get(ve)!==pe&&(t.uniformBlockBinding(ve,pe,G.__bindingPointIndex),l.set(ve,pe))}function Xe(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),u={},O=null,H={},h={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,v=null,_=null,y=null,M=null,A=null,E=new Ke(0,0,0),b=0,T=!1,S=null,R=null,k=null,L=null,F=null,ie.set(0,0,t.canvas.width,t.canvas.height),Ee.set(0,0,t.canvas.width,t.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:re,disable:ye,bindFramebuffer:oe,drawBuffers:ue,useProgram:Te,setBlending:He,setMaterial:Ue,setFlipSided:ke,setCullFace:j,setLineWidth:Le,setPolygonOffset:he,setScissorTest:Ie,activeTexture:dt,bindTexture:bt,unbindTexture:N,compressedTexImage2D:P,compressedTexImage3D:q,texImage2D:Be,texImage3D:_e,updateUBOMapping:Ae,uniformBlockBinding:xe,texStorage2D:de,texStorage3D:be,texSubImage2D:te,texSubImage3D:ae,compressedTexSubImage2D:X,compressedTexSubImage3D:ze,scissor:Ce,viewport:Ge,reset:Xe}}function pE(t,e,n,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Je,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,P){return f?new OffscreenCanvas(N,P):Gl("canvas")}function x(N,P,q){let te=1,ae=bt(N);if((ae.width>q||ae.height>q)&&(te=q/Math.max(ae.width,ae.height)),te<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let X=Math.floor(te*ae.width),ze=Math.floor(te*ae.height);h===void 0&&(h=g(X,ze));let de=P?g(X,ze):h;return de.width=X,de.height=ze,de.getContext("2d").drawImage(N,0,0,X,ze),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+X+"x"+ze+")."),de}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),N;return N}function m(N){return N.generateMipmaps}function p(N){t.generateMipmap(N)}function v(N){return N.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?t.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function _(N,P,q,te,ae=!1){if(N!==null){if(t[N]!==void 0)return t[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let X=P;if(P===t.RED&&(q===t.FLOAT&&(X=t.R32F),q===t.HALF_FLOAT&&(X=t.R16F),q===t.UNSIGNED_BYTE&&(X=t.R8)),P===t.RED_INTEGER&&(q===t.UNSIGNED_BYTE&&(X=t.R8UI),q===t.UNSIGNED_SHORT&&(X=t.R16UI),q===t.UNSIGNED_INT&&(X=t.R32UI),q===t.BYTE&&(X=t.R8I),q===t.SHORT&&(X=t.R16I),q===t.INT&&(X=t.R32I)),P===t.RG&&(q===t.FLOAT&&(X=t.RG32F),q===t.HALF_FLOAT&&(X=t.RG16F),q===t.UNSIGNED_BYTE&&(X=t.RG8)),P===t.RG_INTEGER&&(q===t.UNSIGNED_BYTE&&(X=t.RG8UI),q===t.UNSIGNED_SHORT&&(X=t.RG16UI),q===t.UNSIGNED_INT&&(X=t.RG32UI),q===t.BYTE&&(X=t.RG8I),q===t.SHORT&&(X=t.RG16I),q===t.INT&&(X=t.RG32I)),P===t.RGB_INTEGER&&(q===t.UNSIGNED_BYTE&&(X=t.RGB8UI),q===t.UNSIGNED_SHORT&&(X=t.RGB16UI),q===t.UNSIGNED_INT&&(X=t.RGB32UI),q===t.BYTE&&(X=t.RGB8I),q===t.SHORT&&(X=t.RGB16I),q===t.INT&&(X=t.RGB32I)),P===t.RGBA_INTEGER&&(q===t.UNSIGNED_BYTE&&(X=t.RGBA8UI),q===t.UNSIGNED_SHORT&&(X=t.RGBA16UI),q===t.UNSIGNED_INT&&(X=t.RGBA32UI),q===t.BYTE&&(X=t.RGBA8I),q===t.SHORT&&(X=t.RGBA16I),q===t.INT&&(X=t.RGBA32I)),P===t.RGB&&(q===t.UNSIGNED_INT_5_9_9_9_REV&&(X=t.RGB9_E5),q===t.UNSIGNED_INT_10F_11F_11F_REV&&(X=t.R11F_G11F_B10F)),P===t.RGBA){let ze=ae?Vl:At.getTransfer(te);q===t.FLOAT&&(X=t.RGBA32F),q===t.HALF_FLOAT&&(X=t.RGBA16F),q===t.UNSIGNED_BYTE&&(X=ze===zt?t.SRGB8_ALPHA8:t.RGBA8),q===t.UNSIGNED_SHORT_4_4_4_4&&(X=t.RGBA4),q===t.UNSIGNED_SHORT_5_5_5_1&&(X=t.RGB5_A1)}return(X===t.R16F||X===t.R32F||X===t.RG16F||X===t.RG32F||X===t.RGBA16F||X===t.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function y(N,P){let q;return N?P===null||P===ds||P===ka?q=t.DEPTH24_STENCIL8:P===Qi?q=t.DEPTH32F_STENCIL8:P===Ia&&(q=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===ds||P===ka?q=t.DEPTH_COMPONENT24:P===Qi?q=t.DEPTH_COMPONENT32F:P===Ia&&(q=t.DEPTH_COMPONENT16),q}function M(N,P){return m(N)===!0||N.isFramebufferTexture&&N.minFilter!==li&&N.minFilter!==$i?Math.log2(Math.max(P.width,P.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?P.mipmaps.length:1}function A(N){let P=N.target;P.removeEventListener("dispose",A),b(P),P.isVideoTexture&&u.delete(P)}function E(N){let P=N.target;P.removeEventListener("dispose",E),S(P)}function b(N){let P=i.get(N);if(P.__webglInit===void 0)return;let q=N.source,te=d.get(q);if(te){let ae=te[P.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&T(N),Object.keys(te).length===0&&d.delete(q)}i.remove(N)}function T(N){let P=i.get(N);t.deleteTexture(P.__webglTexture);let q=N.source,te=d.get(q);delete te[P.__cacheKey],o.memory.textures--}function S(N){let P=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(P.__webglFramebuffer[te]))for(let ae=0;ae<P.__webglFramebuffer[te].length;ae++)t.deleteFramebuffer(P.__webglFramebuffer[te][ae]);else t.deleteFramebuffer(P.__webglFramebuffer[te]);P.__webglDepthbuffer&&t.deleteRenderbuffer(P.__webglDepthbuffer[te])}else{if(Array.isArray(P.__webglFramebuffer))for(let te=0;te<P.__webglFramebuffer.length;te++)t.deleteFramebuffer(P.__webglFramebuffer[te]);else t.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&t.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&t.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let te=0;te<P.__webglColorRenderbuffer.length;te++)P.__webglColorRenderbuffer[te]&&t.deleteRenderbuffer(P.__webglColorRenderbuffer[te]);P.__webglDepthRenderbuffer&&t.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let q=N.textures;for(let te=0,ae=q.length;te<ae;te++){let X=i.get(q[te]);X.__webglTexture&&(t.deleteTexture(X.__webglTexture),o.memory.textures--),i.remove(q[te])}i.remove(N)}let R=0;function k(){R=0}function L(){let N=R;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),R+=1,N}function F(N){let P=[];return P.push(N.wrapS),P.push(N.wrapT),P.push(N.wrapR||0),P.push(N.magFilter),P.push(N.minFilter),P.push(N.anisotropy),P.push(N.internalFormat),P.push(N.format),P.push(N.type),P.push(N.generateMipmaps),P.push(N.premultiplyAlpha),P.push(N.flipY),P.push(N.unpackAlignment),P.push(N.colorSpace),P.join()}function V(N,P){let q=i.get(N);if(N.isVideoTexture&&Ie(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&q.__version!==N.version){let te=N.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(q,N,P);return}}else N.isExternalTexture&&(q.__webglTexture=N.sourceTexture?N.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,q.__webglTexture,t.TEXTURE0+P)}function D(N,P){let q=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&q.__version!==N.version){$(q,N,P);return}n.bindTexture(t.TEXTURE_2D_ARRAY,q.__webglTexture,t.TEXTURE0+P)}function I(N,P){let q=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&q.__version!==N.version){$(q,N,P);return}n.bindTexture(t.TEXTURE_3D,q.__webglTexture,t.TEXTURE0+P)}function C(N,P){let q=i.get(N);if(N.version>0&&q.__version!==N.version){re(q,N,P);return}n.bindTexture(t.TEXTURE_CUBE_MAP,q.__webglTexture,t.TEXTURE0+P)}let O={[Ma]:t.REPEAT,[yr]:t.CLAMP_TO_EDGE,[Fu]:t.MIRRORED_REPEAT},H={[li]:t.NEAREST,[cx]:t.NEAREST_MIPMAP_NEAREST,[ac]:t.NEAREST_MIPMAP_LINEAR,[$i]:t.LINEAR,[vf]:t.LINEAR_MIPMAP_NEAREST,[Er]:t.LINEAR_MIPMAP_LINEAR},J={[px]:t.NEVER,[_x]:t.ALWAYS,[mx]:t.LESS,[Cp]:t.LEQUAL,[gx]:t.EQUAL,[yx]:t.GEQUAL,[xx]:t.GREATER,[vx]:t.NOTEQUAL};function le(N,P){if(P.type===Qi&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===$i||P.magFilter===vf||P.magFilter===ac||P.magFilter===Er||P.minFilter===$i||P.minFilter===vf||P.minFilter===ac||P.minFilter===Er)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(N,t.TEXTURE_WRAP_S,O[P.wrapS]),t.texParameteri(N,t.TEXTURE_WRAP_T,O[P.wrapT]),(N===t.TEXTURE_3D||N===t.TEXTURE_2D_ARRAY)&&t.texParameteri(N,t.TEXTURE_WRAP_R,O[P.wrapR]),t.texParameteri(N,t.TEXTURE_MAG_FILTER,H[P.magFilter]),t.texParameteri(N,t.TEXTURE_MIN_FILTER,H[P.minFilter]),P.compareFunction&&(t.texParameteri(N,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(N,t.TEXTURE_COMPARE_FUNC,J[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===li||P.minFilter!==ac&&P.minFilter!==Er||P.type===Qi&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");t.texParameterf(N,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function ie(N,P){let q=!1;N.__webglInit===void 0&&(N.__webglInit=!0,P.addEventListener("dispose",A));let te=P.source,ae=d.get(te);ae===void 0&&(ae={},d.set(te,ae));let X=F(P);if(X!==N.__cacheKey){ae[X]===void 0&&(ae[X]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ae[X].usedTimes++;let ze=ae[N.__cacheKey];ze!==void 0&&(ae[N.__cacheKey].usedTimes--,ze.usedTimes===0&&T(P)),N.__cacheKey=X,N.__webglTexture=ae[X].texture}return q}function Ee(N,P,q){return Math.floor(Math.floor(N/q)/P)}function ce(N,P,q,te){let X=N.updateRanges;if(X.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,P.width,P.height,q,te,P.data);else{X.sort((_e,Ce)=>_e.start-Ce.start);let ze=0;for(let _e=1;_e<X.length;_e++){let Ce=X[ze],Ge=X[_e],Ae=Ce.start+Ce.count,xe=Ee(Ge.start,P.width,4),Xe=Ee(Ce.start,P.width,4);Ge.start<=Ae+1&&xe===Xe&&Ee(Ge.start+Ge.count-1,P.width,4)===xe?Ce.count=Math.max(Ce.count,Ge.start+Ge.count-Ce.start):(++ze,X[ze]=Ge)}X.length=ze+1;let de=t.getParameter(t.UNPACK_ROW_LENGTH),be=t.getParameter(t.UNPACK_SKIP_PIXELS),Be=t.getParameter(t.UNPACK_SKIP_ROWS);t.pixelStorei(t.UNPACK_ROW_LENGTH,P.width);for(let _e=0,Ce=X.length;_e<Ce;_e++){let Ge=X[_e],Ae=Math.floor(Ge.start/4),xe=Math.ceil(Ge.count/4),Xe=Ae%P.width,G=Math.floor(Ae/P.width),ve=xe,Se=1;t.pixelStorei(t.UNPACK_SKIP_PIXELS,Xe),t.pixelStorei(t.UNPACK_SKIP_ROWS,G),n.texSubImage2D(t.TEXTURE_2D,0,Xe,G,ve,Se,q,te,P.data)}N.clearUpdateRanges(),t.pixelStorei(t.UNPACK_ROW_LENGTH,de),t.pixelStorei(t.UNPACK_SKIP_PIXELS,be),t.pixelStorei(t.UNPACK_SKIP_ROWS,Be)}}function $(N,P,q){let te=t.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(te=t.TEXTURE_2D_ARRAY),P.isData3DTexture&&(te=t.TEXTURE_3D);let ae=ie(N,P),X=P.source;n.bindTexture(te,N.__webglTexture,t.TEXTURE0+q);let ze=i.get(X);if(X.version!==ze.__version||ae===!0){n.activeTexture(t.TEXTURE0+q);let de=At.getPrimaries(At.workingColorSpace),be=P.colorSpace===qs?null:At.getPrimaries(P.colorSpace),Be=P.colorSpace===qs||de===be?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,P.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let _e=x(P.image,!1,s.maxTextureSize);_e=dt(P,_e);let Ce=r.convert(P.format,P.colorSpace),Ge=r.convert(P.type),Ae=_(P.internalFormat,Ce,Ge,P.colorSpace,P.isVideoTexture);le(te,P);let xe,Xe=P.mipmaps,G=P.isVideoTexture!==!0,ve=ze.__version===void 0||ae===!0,Se=X.dataReady,pe=M(P,_e);if(P.isDepthTexture)Ae=y(P.format===za,P.type),ve&&(G?n.texStorage2D(t.TEXTURE_2D,1,Ae,_e.width,_e.height):n.texImage2D(t.TEXTURE_2D,0,Ae,_e.width,_e.height,0,Ce,Ge,null));else if(P.isDataTexture)if(Xe.length>0){G&&ve&&n.texStorage2D(t.TEXTURE_2D,pe,Ae,Xe[0].width,Xe[0].height);for(let me=0,fe=Xe.length;me<fe;me++)xe=Xe[me],G?Se&&n.texSubImage2D(t.TEXTURE_2D,me,0,0,xe.width,xe.height,Ce,Ge,xe.data):n.texImage2D(t.TEXTURE_2D,me,Ae,xe.width,xe.height,0,Ce,Ge,xe.data);P.generateMipmaps=!1}else G?(ve&&n.texStorage2D(t.TEXTURE_2D,pe,Ae,_e.width,_e.height),Se&&ce(P,_e,Ce,Ge)):n.texImage2D(t.TEXTURE_2D,0,Ae,_e.width,_e.height,0,Ce,Ge,_e.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){G&&ve&&n.texStorage3D(t.TEXTURE_2D_ARRAY,pe,Ae,Xe[0].width,Xe[0].height,_e.depth);for(let me=0,fe=Xe.length;me<fe;me++)if(xe=Xe[me],P.format!==Ni)if(Ce!==null)if(G){if(Se)if(P.layerUpdates.size>0){let De=Dp(xe.width,xe.height,P.format,P.type);for(let at of P.layerUpdates){let Ut=xe.data.subarray(at*De/xe.data.BYTES_PER_ELEMENT,(at+1)*De/xe.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,me,0,0,at,xe.width,xe.height,1,Ce,Ut)}P.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,me,0,0,0,xe.width,xe.height,_e.depth,Ce,xe.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,me,Ae,xe.width,xe.height,_e.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?Se&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,me,0,0,0,xe.width,xe.height,_e.depth,Ce,Ge,xe.data):n.texImage3D(t.TEXTURE_2D_ARRAY,me,Ae,xe.width,xe.height,_e.depth,0,Ce,Ge,xe.data)}else{G&&ve&&n.texStorage2D(t.TEXTURE_2D,pe,Ae,Xe[0].width,Xe[0].height);for(let me=0,fe=Xe.length;me<fe;me++)xe=Xe[me],P.format!==Ni?Ce!==null?G?Se&&n.compressedTexSubImage2D(t.TEXTURE_2D,me,0,0,xe.width,xe.height,Ce,xe.data):n.compressedTexImage2D(t.TEXTURE_2D,me,Ae,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?Se&&n.texSubImage2D(t.TEXTURE_2D,me,0,0,xe.width,xe.height,Ce,Ge,xe.data):n.texImage2D(t.TEXTURE_2D,me,Ae,xe.width,xe.height,0,Ce,Ge,xe.data)}else if(P.isDataArrayTexture)if(G){if(ve&&n.texStorage3D(t.TEXTURE_2D_ARRAY,pe,Ae,_e.width,_e.height,_e.depth),Se)if(P.layerUpdates.size>0){let me=Dp(_e.width,_e.height,P.format,P.type);for(let fe of P.layerUpdates){let De=_e.data.subarray(fe*me/_e.data.BYTES_PER_ELEMENT,(fe+1)*me/_e.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,fe,_e.width,_e.height,1,Ce,Ge,De)}P.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Ce,Ge,_e.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,Ae,_e.width,_e.height,_e.depth,0,Ce,Ge,_e.data);else if(P.isData3DTexture)G?(ve&&n.texStorage3D(t.TEXTURE_3D,pe,Ae,_e.width,_e.height,_e.depth),Se&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Ce,Ge,_e.data)):n.texImage3D(t.TEXTURE_3D,0,Ae,_e.width,_e.height,_e.depth,0,Ce,Ge,_e.data);else if(P.isFramebufferTexture){if(ve)if(G)n.texStorage2D(t.TEXTURE_2D,pe,Ae,_e.width,_e.height);else{let me=_e.width,fe=_e.height;for(let De=0;De<pe;De++)n.texImage2D(t.TEXTURE_2D,De,Ae,me,fe,0,Ce,Ge,null),me>>=1,fe>>=1}}else if(Xe.length>0){if(G&&ve){let me=bt(Xe[0]);n.texStorage2D(t.TEXTURE_2D,pe,Ae,me.width,me.height)}for(let me=0,fe=Xe.length;me<fe;me++)xe=Xe[me],G?Se&&n.texSubImage2D(t.TEXTURE_2D,me,0,0,Ce,Ge,xe):n.texImage2D(t.TEXTURE_2D,me,Ae,Ce,Ge,xe);P.generateMipmaps=!1}else if(G){if(ve){let me=bt(_e);n.texStorage2D(t.TEXTURE_2D,pe,Ae,me.width,me.height)}Se&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,Ce,Ge,_e)}else n.texImage2D(t.TEXTURE_2D,0,Ae,Ce,Ge,_e);m(P)&&p(te),ze.__version=X.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version}function re(N,P,q){if(P.image.length!==6)return;let te=ie(N,P),ae=P.source;n.bindTexture(t.TEXTURE_CUBE_MAP,N.__webglTexture,t.TEXTURE0+q);let X=i.get(ae);if(ae.version!==X.__version||te===!0){n.activeTexture(t.TEXTURE0+q);let ze=At.getPrimaries(At.workingColorSpace),de=P.colorSpace===qs?null:At.getPrimaries(P.colorSpace),be=P.colorSpace===qs||ze===de?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,P.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let Be=P.isCompressedTexture||P.image[0].isCompressedTexture,_e=P.image[0]&&P.image[0].isDataTexture,Ce=[];for(let fe=0;fe<6;fe++)!Be&&!_e?Ce[fe]=x(P.image[fe],!0,s.maxCubemapSize):Ce[fe]=_e?P.image[fe].image:P.image[fe],Ce[fe]=dt(P,Ce[fe]);let Ge=Ce[0],Ae=r.convert(P.format,P.colorSpace),xe=r.convert(P.type),Xe=_(P.internalFormat,Ae,xe,P.colorSpace),G=P.isVideoTexture!==!0,ve=X.__version===void 0||te===!0,Se=ae.dataReady,pe=M(P,Ge);le(t.TEXTURE_CUBE_MAP,P);let me;if(Be){G&&ve&&n.texStorage2D(t.TEXTURE_CUBE_MAP,pe,Xe,Ge.width,Ge.height);for(let fe=0;fe<6;fe++){me=Ce[fe].mipmaps;for(let De=0;De<me.length;De++){let at=me[De];P.format!==Ni?Ae!==null?G?Se&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De,0,0,at.width,at.height,Ae,at.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De,Xe,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?Se&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De,0,0,at.width,at.height,Ae,xe,at.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De,Xe,at.width,at.height,0,Ae,xe,at.data)}}}else{if(me=P.mipmaps,G&&ve){me.length>0&&pe++;let fe=bt(Ce[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,pe,Xe,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(_e){G?Se&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Ce[fe].width,Ce[fe].height,Ae,xe,Ce[fe].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Xe,Ce[fe].width,Ce[fe].height,0,Ae,xe,Ce[fe].data);for(let De=0;De<me.length;De++){let Ut=me[De].image[fe].image;G?Se&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De+1,0,0,Ut.width,Ut.height,Ae,xe,Ut.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De+1,Xe,Ut.width,Ut.height,0,Ae,xe,Ut.data)}}else{G?Se&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Ae,xe,Ce[fe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Xe,Ae,xe,Ce[fe]);for(let De=0;De<me.length;De++){let at=me[De];G?Se&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De+1,0,0,Ae,xe,at.image[fe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De+1,Xe,Ae,xe,at.image[fe])}}}m(P)&&p(t.TEXTURE_CUBE_MAP),X.__version=ae.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version}function ye(N,P,q,te,ae,X){let ze=r.convert(q.format,q.colorSpace),de=r.convert(q.type),be=_(q.internalFormat,ze,de,q.colorSpace),Be=i.get(P),_e=i.get(q);if(_e.__renderTarget=P,!Be.__hasExternalTextures){let Ce=Math.max(1,P.width>>X),Ge=Math.max(1,P.height>>X);ae===t.TEXTURE_3D||ae===t.TEXTURE_2D_ARRAY?n.texImage3D(ae,X,be,Ce,Ge,P.depth,0,ze,de,null):n.texImage2D(ae,X,be,Ce,Ge,0,ze,de,null)}n.bindFramebuffer(t.FRAMEBUFFER,N),he(P)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,te,ae,_e.__webglTexture,0,Le(P)):(ae===t.TEXTURE_2D||ae>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,te,ae,_e.__webglTexture,X),n.bindFramebuffer(t.FRAMEBUFFER,null)}function oe(N,P,q){if(t.bindRenderbuffer(t.RENDERBUFFER,N),P.depthBuffer){let te=P.depthTexture,ae=te&&te.isDepthTexture?te.type:null,X=y(P.stencilBuffer,ae),ze=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,de=Le(P);he(P)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,de,X,P.width,P.height):q?t.renderbufferStorageMultisample(t.RENDERBUFFER,de,X,P.width,P.height):t.renderbufferStorage(t.RENDERBUFFER,X,P.width,P.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,ze,t.RENDERBUFFER,N)}else{let te=P.textures;for(let ae=0;ae<te.length;ae++){let X=te[ae],ze=r.convert(X.format,X.colorSpace),de=r.convert(X.type),be=_(X.internalFormat,ze,de,X.colorSpace),Be=Le(P);q&&he(P)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Be,be,P.width,P.height):he(P)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Be,be,P.width,P.height):t.renderbufferStorage(t.RENDERBUFFER,be,P.width,P.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ue(N,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,N),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let te=i.get(P.depthTexture);te.__renderTarget=P,(!te.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),V(P.depthTexture,0);let ae=te.__webglTexture,X=Le(P);if(P.depthTexture.format===wa)he(P)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ae,0,X):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ae,0);else if(P.depthTexture.format===za)he(P)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ae,0,X):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function Te(N){let P=i.get(N),q=N.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==N.depthTexture){let te=N.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),te){let ae=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,te.removeEventListener("dispose",ae)};te.addEventListener("dispose",ae),P.__depthDisposeCallback=ae}P.__boundDepthTexture=te}if(N.depthTexture&&!P.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let te=N.texture.mipmaps;te&&te.length>0?ue(P.__webglFramebuffer[0],N):ue(P.__webglFramebuffer,N)}else if(q){P.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(n.bindFramebuffer(t.FRAMEBUFFER,P.__webglFramebuffer[te]),P.__webglDepthbuffer[te]===void 0)P.__webglDepthbuffer[te]=t.createRenderbuffer(),oe(P.__webglDepthbuffer[te],N,!1);else{let ae=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,X=P.__webglDepthbuffer[te];t.bindRenderbuffer(t.RENDERBUFFER,X),t.framebufferRenderbuffer(t.FRAMEBUFFER,ae,t.RENDERBUFFER,X)}}else{let te=N.texture.mipmaps;if(te&&te.length>0?n.bindFramebuffer(t.FRAMEBUFFER,P.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=t.createRenderbuffer(),oe(P.__webglDepthbuffer,N,!1);else{let ae=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,X=P.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,X),t.framebufferRenderbuffer(t.FRAMEBUFFER,ae,t.RENDERBUFFER,X)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Oe(N,P,q){let te=i.get(N);P!==void 0&&ye(te.__webglFramebuffer,N,N.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),q!==void 0&&Te(N)}function U(N){let P=N.texture,q=i.get(N),te=i.get(P);N.addEventListener("dispose",E);let ae=N.textures,X=N.isWebGLCubeRenderTarget===!0,ze=ae.length>1;if(ze||(te.__webglTexture===void 0&&(te.__webglTexture=t.createTexture()),te.__version=P.version,o.memory.textures++),X){q.__webglFramebuffer=[];for(let de=0;de<6;de++)if(P.mipmaps&&P.mipmaps.length>0){q.__webglFramebuffer[de]=[];for(let be=0;be<P.mipmaps.length;be++)q.__webglFramebuffer[de][be]=t.createFramebuffer()}else q.__webglFramebuffer[de]=t.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){q.__webglFramebuffer=[];for(let de=0;de<P.mipmaps.length;de++)q.__webglFramebuffer[de]=t.createFramebuffer()}else q.__webglFramebuffer=t.createFramebuffer();if(ze)for(let de=0,be=ae.length;de<be;de++){let Be=i.get(ae[de]);Be.__webglTexture===void 0&&(Be.__webglTexture=t.createTexture(),o.memory.textures++)}if(N.samples>0&&he(N)===!1){q.__webglMultisampledFramebuffer=t.createFramebuffer(),q.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let de=0;de<ae.length;de++){let be=ae[de];q.__webglColorRenderbuffer[de]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,q.__webglColorRenderbuffer[de]);let Be=r.convert(be.format,be.colorSpace),_e=r.convert(be.type),Ce=_(be.internalFormat,Be,_e,be.colorSpace,N.isXRRenderTarget===!0),Ge=Le(N);t.renderbufferStorageMultisample(t.RENDERBUFFER,Ge,Ce,N.width,N.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+de,t.RENDERBUFFER,q.__webglColorRenderbuffer[de])}t.bindRenderbuffer(t.RENDERBUFFER,null),N.depthBuffer&&(q.__webglDepthRenderbuffer=t.createRenderbuffer(),oe(q.__webglDepthRenderbuffer,N,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(X){n.bindTexture(t.TEXTURE_CUBE_MAP,te.__webglTexture),le(t.TEXTURE_CUBE_MAP,P);for(let de=0;de<6;de++)if(P.mipmaps&&P.mipmaps.length>0)for(let be=0;be<P.mipmaps.length;be++)ye(q.__webglFramebuffer[de][be],N,P,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+de,be);else ye(q.__webglFramebuffer[de],N,P,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);m(P)&&p(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(ze){for(let de=0,be=ae.length;de<be;de++){let Be=ae[de],_e=i.get(Be),Ce=t.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Ce=N.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(Ce,_e.__webglTexture),le(Ce,Be),ye(q.__webglFramebuffer,N,Be,t.COLOR_ATTACHMENT0+de,Ce,0),m(Be)&&p(Ce)}n.unbindTexture()}else{let de=t.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(de=N.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(de,te.__webglTexture),le(de,P),P.mipmaps&&P.mipmaps.length>0)for(let be=0;be<P.mipmaps.length;be++)ye(q.__webglFramebuffer[be],N,P,t.COLOR_ATTACHMENT0,de,be);else ye(q.__webglFramebuffer,N,P,t.COLOR_ATTACHMENT0,de,0);m(P)&&p(de),n.unbindTexture()}N.depthBuffer&&Te(N)}function He(N){let P=N.textures;for(let q=0,te=P.length;q<te;q++){let ae=P[q];if(m(ae)){let X=v(N),ze=i.get(ae).__webglTexture;n.bindTexture(X,ze),p(X),n.unbindTexture()}}}let Ue=[],ke=[];function j(N){if(N.samples>0){if(he(N)===!1){let P=N.textures,q=N.width,te=N.height,ae=t.COLOR_BUFFER_BIT,X=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ze=i.get(N),de=P.length>1;if(de)for(let Be=0;Be<P.length;Be++)n.bindFramebuffer(t.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Be,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,ze.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Be,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer);let be=N.texture.mipmaps;be&&be.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ze.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let Be=0;Be<P.length;Be++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ae|=t.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ae|=t.STENCIL_BUFFER_BIT)),de){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ze.__webglColorRenderbuffer[Be]);let _e=i.get(P[Be]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,_e,0)}t.blitFramebuffer(0,0,q,te,0,0,q,te,ae,t.NEAREST),l===!0&&(Ue.length=0,ke.length=0,Ue.push(t.COLOR_ATTACHMENT0+Be),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Ue.push(X),ke.push(X),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,ke)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Ue))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),de)for(let Be=0;Be<P.length;Be++){n.bindFramebuffer(t.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Be,t.RENDERBUFFER,ze.__webglColorRenderbuffer[Be]);let _e=i.get(P[Be]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,ze.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Be,t.TEXTURE_2D,_e,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){let P=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[P])}}}function Le(N){return Math.min(s.maxSamples,N.samples)}function he(N){let P=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Ie(N){let P=o.render.frame;u.get(N)!==P&&(u.set(N,P),N.update())}function dt(N,P){let q=N.colorSpace,te=N.format,ae=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||q!==oo&&q!==qs&&(At.getTransfer(q)===zt?(te!==Ni||ae!==hs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),P}function bt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=k,this.setTexture2D=V,this.setTexture2DArray=D,this.setTexture3D=I,this.setTextureCube=C,this.rebindTextures=Oe,this.setupRenderTarget=U,this.updateRenderTargetMipmap=He,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=he}function mE(t,e){function n(i,s=qs){let r,o=At.getTransfer(s);if(i===hs)return t.UNSIGNED_BYTE;if(i===_f)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Mf)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Sp)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Tp)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Mp)return t.BYTE;if(i===wp)return t.SHORT;if(i===Ia)return t.UNSIGNED_SHORT;if(i===yf)return t.INT;if(i===ds)return t.UNSIGNED_INT;if(i===Qi)return t.FLOAT;if(i===Pa)return t.HALF_FLOAT;if(i===Ap)return t.ALPHA;if(i===Ep)return t.RGB;if(i===Ni)return t.RGBA;if(i===wa)return t.DEPTH_COMPONENT;if(i===za)return t.DEPTH_STENCIL;if(i===wf)return t.RED;if(i===Sf)return t.RED_INTEGER;if(i===bp)return t.RG;if(i===Tf)return t.RG_INTEGER;if(i===Af)return t.RGBA_INTEGER;if(i===lc||i===cc||i===uc||i===fc)if(o===zt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===lc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===cc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===uc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===lc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===cc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===uc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ef||i===bf||i===Cf||i===Rf)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ef)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===bf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Cf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Rf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===If||i===Pf||i===kf)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===If||i===Pf)return o===zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===kf)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===zf||i===Lf||i===Df||i===Nf||i===Uf||i===Ff||i===Of||i===Bf||i===Vf||i===Hf||i===Gf||i===Wf||i===Xf||i===qf)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===zf)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Lf)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Df)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Nf)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Uf)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ff)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Of)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Bf)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Vf)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Hf)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Gf)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wf)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xf)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===qf)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Yf||i===jf||i===Zf)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Yf)return o===zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===jf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Zf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Kf||i===Jf||i===$f||i===Qf)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Kf)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Jf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$f)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Qf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ka?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}var gE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xE=`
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

}`,jp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){let i=new $l(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,i=new xn({vertexShader:gE,fragmentShader:xE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new on(new yi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zp=class extends Fs{constructor(e,n){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new jp,p={},v=n.getContextAttributes(),_=null,y=null,M=[],A=[],E=new Je,b=null,T=new An;T.viewport=new Yt;let S=new An;S.viewport=new Yt;let R=[T,S],k=new cf,L=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let re=M[$];return re===void 0&&(re=new Ea,M[$]=re),re.getTargetRaySpace()},this.getControllerGrip=function($){let re=M[$];return re===void 0&&(re=new Ea,M[$]=re),re.getGripSpace()},this.getHand=function($){let re=M[$];return re===void 0&&(re=new Ea,M[$]=re),re.getHandSpace()};function V($){let re=A.indexOf($.inputSource);if(re===-1)return;let ye=M[re];ye!==void 0&&(ye.update($.inputSource,$.frame,c||o),ye.dispatchEvent({type:$.type,data:$.inputSource}))}function D(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",I);for(let $=0;$<M.length;$++){let re=A[$];re!==null&&(A[$]=null,M[$].disconnect(re))}L=null,F=null,m.reset();for(let $ in p)delete p[$];e.setRenderTarget(_),f=null,d=null,h=null,s=null,y=null,ce.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,n)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",D),s.addEventListener("inputsourceschange",I),v.xrCompatible!==!0&&await n.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,oe=null,ue=null;v.depth&&(ue=v.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ye=v.stencil?za:wa,oe=v.stencil?ka:ds);let Te={colorFormat:n.RGBA8,depthFormat:ue,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Te),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Li(d.textureWidth,d.textureHeight,{format:Ni,type:hs,depthTexture:new fo(d.textureWidth,d.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ye={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,n,ye),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Li(f.framebufferWidth,f.framebufferHeight,{format:Ni,type:hs,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ce.setContext(s),ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function I($){for(let re=0;re<$.removed.length;re++){let ye=$.removed[re],oe=A.indexOf(ye);oe>=0&&(A[oe]=null,M[oe].disconnect(ye))}for(let re=0;re<$.added.length;re++){let ye=$.added[re],oe=A.indexOf(ye);if(oe===-1){for(let Te=0;Te<M.length;Te++)if(Te>=A.length){A.push(ye),oe=Te;break}else if(A[Te]===null){A[Te]=ye,oe=Te;break}if(oe===-1)break}let ue=M[oe];ue&&ue.connect(ye)}}let C=new Y,O=new Y;function H($,re,ye){C.setFromMatrixPosition(re.matrixWorld),O.setFromMatrixPosition(ye.matrixWorld);let oe=C.distanceTo(O),ue=re.projectionMatrix.elements,Te=ye.projectionMatrix.elements,Oe=ue[14]/(ue[10]-1),U=ue[14]/(ue[10]+1),He=(ue[9]+1)/ue[5],Ue=(ue[9]-1)/ue[5],ke=(ue[8]-1)/ue[0],j=(Te[8]+1)/Te[0],Le=Oe*ke,he=Oe*j,Ie=oe/(-ke+j),dt=Ie*-ke;if(re.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(dt),$.translateZ(Ie),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),ue[10]===-1)$.projectionMatrix.copy(re.projectionMatrix),$.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{let bt=Oe+Ie,N=U+Ie,P=Le-dt,q=he+(oe-dt),te=He*U/N*bt,ae=Ue*U/N*bt;$.projectionMatrix.makePerspective(P,q,te,ae,bt,N),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function J($,re){re===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(re.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let re=$.near,ye=$.far;m.texture!==null&&(m.depthNear>0&&(re=m.depthNear),m.depthFar>0&&(ye=m.depthFar)),k.near=S.near=T.near=re,k.far=S.far=T.far=ye,(L!==k.near||F!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),L=k.near,F=k.far),k.layers.mask=$.layers.mask|6,T.layers.mask=k.layers.mask&3,S.layers.mask=k.layers.mask&5;let oe=$.parent,ue=k.cameras;J(k,oe);for(let Te=0;Te<ue.length;Te++)J(ue[Te],oe);ue.length===2?H(k,T,S):k.projectionMatrix.copy(T.projectionMatrix),le($,k,oe)};function le($,re,ye){ye===null?$.matrix.copy(re.matrixWorld):($.matrix.copy(ye.matrixWorld),$.matrix.invert(),$.matrix.multiply(re.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(re.projectionMatrix),$.projectionMatrixInverse.copy(re.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Vu*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function($){return p[$]};let ie=null;function Ee($,re){if(u=re.getViewerPose(c||o),g=re,u!==null){let ye=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let oe=!1;ye.length!==k.cameras.length&&(k.cameras.length=0,oe=!0);for(let U=0;U<ye.length;U++){let He=ye[U],Ue=null;if(f!==null)Ue=f.getViewport(He);else{let j=h.getViewSubImage(d,He);Ue=j.viewport,U===0&&(e.setRenderTargetTextures(y,j.colorTexture,j.depthStencilTexture),e.setRenderTarget(y))}let ke=R[U];ke===void 0&&(ke=new An,ke.layers.enable(U),ke.viewport=new Yt,R[U]=ke),ke.matrix.fromArray(He.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(He.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),U===0&&(k.matrix.copy(ke.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),oe===!0&&k.cameras.push(ke)}let ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let U=h.getDepthInformation(ye[0]);U&&U.isValid&&U.texture&&m.init(U,s.renderState)}if(ue&&ue.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let U=0;U<ye.length;U++){let He=ye[U].camera;if(He){let Ue=p[He];Ue||(Ue=new $l,p[He]=Ue);let ke=h.getCameraImage(He);Ue.sourceTexture=ke}}}}for(let ye=0;ye<M.length;ye++){let oe=A[ye],ue=M[ye];oe!==null&&ue!==void 0&&ue.update(oe,re,c||o)}ie&&ie($,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),g=null}let ce=new ev;ce.setAnimationLoop(Ee),this.setAnimationLoop=function($){ie=$},this.dispose=function(){}}},Mo=new us,vE=new It;function yE(t,e){function n(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Pp(t)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,n(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,n(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Pn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,n(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Pn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,n(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,n(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),_=v.envMap,y=v.envMapRotation;_&&(m.envMap.value=_,Mo.copy(y),Mo.x*=-1,Mo.y*=-1,Mo.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Mo.y*=-1,Mo.z*=-1),m.envMapRotation.value.setFromMatrix4(vE.makeRotationFromEuler(Mo)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,n(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=_*.5,p.map&&(m.map.value=p.map,n(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,n(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Pn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function _E(t,e,n,i){let s={},r={},o=[],a=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,_){let y=_.program;i.uniformBlockBinding(v,y)}function c(v,_){let y=s[v.id];y===void 0&&(g(v),y=u(v),s[v.id]=y,v.addEventListener("dispose",m));let M=_.program;i.updateUBOMapping(v,M);let A=e.render.frame;r[v.id]!==A&&(d(v),r[v.id]=A)}function u(v){let _=h();v.__bindingPointIndex=_;let y=t.createBuffer(),M=v.__size,A=v.usage;return t.bindBuffer(t.UNIFORM_BUFFER,y),t.bufferData(t.UNIFORM_BUFFER,M,A),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,_,y),y}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let _=s[v.id],y=v.uniforms,M=v.__cache;t.bindBuffer(t.UNIFORM_BUFFER,_);for(let A=0,E=y.length;A<E;A++){let b=Array.isArray(y[A])?y[A]:[y[A]];for(let T=0,S=b.length;T<S;T++){let R=b[T];if(f(R,A,T,M)===!0){let k=R.__offset,L=Array.isArray(R.value)?R.value:[R.value],F=0;for(let V=0;V<L.length;V++){let D=L[V],I=x(D);typeof D=="number"||typeof D=="boolean"?(R.__data[0]=D,t.bufferSubData(t.UNIFORM_BUFFER,k+F,R.__data)):D.isMatrix3?(R.__data[0]=D.elements[0],R.__data[1]=D.elements[1],R.__data[2]=D.elements[2],R.__data[3]=0,R.__data[4]=D.elements[3],R.__data[5]=D.elements[4],R.__data[6]=D.elements[5],R.__data[7]=0,R.__data[8]=D.elements[6],R.__data[9]=D.elements[7],R.__data[10]=D.elements[8],R.__data[11]=0):(D.toArray(R.__data,F),F+=I.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,k,R.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function f(v,_,y,M){let A=v.value,E=_+"_"+y;if(M[E]===void 0)return typeof A=="number"||typeof A=="boolean"?M[E]=A:M[E]=A.clone(),!0;{let b=M[E];if(typeof A=="number"||typeof A=="boolean"){if(b!==A)return M[E]=A,!0}else if(b.equals(A)===!1)return b.copy(A),!0}return!1}function g(v){let _=v.uniforms,y=0,M=16;for(let E=0,b=_.length;E<b;E++){let T=Array.isArray(_[E])?_[E]:[_[E]];for(let S=0,R=T.length;S<R;S++){let k=T[S],L=Array.isArray(k.value)?k.value:[k.value];for(let F=0,V=L.length;F<V;F++){let D=L[F],I=x(D),C=y%M,O=C%I.boundary,H=C+O;y+=O,H!==0&&M-H<I.storage&&(y+=M-H),k.__data=new Float32Array(I.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=y,y+=I.storage}}}let A=y%M;return A>0&&(y+=M-A),v.__size=y,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function m(v){let _=v.target;_.removeEventListener("dispose",m);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),t.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let v in s)t.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var sh=class{constructor(e={}){let{canvas:n=Mx(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,v=[],_=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,M=!1;this._outputColorSpace=Tn;let A=0,E=0,b=null,T=-1,S=null,R=new Yt,k=new Yt,L=null,F=new Ke(0),V=0,D=n.width,I=n.height,C=1,O=null,H=null,J=new Yt(0,0,D,I),le=new Yt(0,0,D,I),ie=!1,Ee=new uo,ce=!1,$=!1,re=new It,ye=new Y,oe=new Yt,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Te=!1;function Oe(){return b===null?C:1}let U=i;function He(z,Z){return n.getContext(z,Z)}try{let z={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"180"}`),n.addEventListener("webglcontextlost",Se,!1),n.addEventListener("webglcontextrestored",pe,!1),n.addEventListener("webglcontextcreationerror",me,!1),U===null){let Z="webgl2";if(U=He(Z,z),U===null)throw He(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(z){throw console.error("THREE.WebGLRenderer: "+z.message),z}let Ue,ke,j,Le,he,Ie,dt,bt,N,P,q,te,ae,X,ze,de,be,Be,_e,Ce,Ge,Ae,xe,Xe;function G(){Ue=new FT(U),Ue.init(),Ae=new mE(U,Ue),ke=new PT(U,Ue,e,Ae),j=new dE(U,Ue),ke.reversedDepthBuffer&&d&&j.buffers.depth.setReversed(!0),Le=new VT(U),he=new eE,Ie=new pE(U,Ue,j,he,ke,Ae,Le),dt=new zT(y),bt=new UT(y),N=new Yw(U),xe=new RT(U,N),P=new OT(U,N,Le,xe),q=new GT(U,P,N,Le),_e=new HT(U,ke,Ie),de=new kT(he),te=new QA(y,dt,bt,Ue,ke,xe,de),ae=new yE(y,he),X=new nE,ze=new lE(Ue),Be=new CT(y,dt,bt,j,q,f,l),be=new fE(y,q,ke),Xe=new _E(U,Le,ke,j),Ce=new IT(U,Ue,Le),Ge=new BT(U,Ue,Le),Le.programs=te.programs,y.capabilities=ke,y.extensions=Ue,y.properties=he,y.renderLists=X,y.shadowMap=be,y.state=j,y.info=Le}G();let ve=new Zp(y,U);this.xr=ve,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let z=Ue.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=Ue.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return C},this.setPixelRatio=function(z){z!==void 0&&(C=z,this.setSize(D,I,!1))},this.getSize=function(z){return z.set(D,I)},this.setSize=function(z,Z,ne=!0){if(ve.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=z,I=Z,n.width=Math.floor(z*C),n.height=Math.floor(Z*C),ne===!0&&(n.style.width=z+"px",n.style.height=Z+"px"),this.setViewport(0,0,z,Z)},this.getDrawingBufferSize=function(z){return z.set(D*C,I*C).floor()},this.setDrawingBufferSize=function(z,Z,ne){D=z,I=Z,C=ne,n.width=Math.floor(z*ne),n.height=Math.floor(Z*ne),this.setViewport(0,0,z,Z)},this.getCurrentViewport=function(z){return z.copy(R)},this.getViewport=function(z){return z.copy(J)},this.setViewport=function(z,Z,ne,se){z.isVector4?J.set(z.x,z.y,z.z,z.w):J.set(z,Z,ne,se),j.viewport(R.copy(J).multiplyScalar(C).round())},this.getScissor=function(z){return z.copy(le)},this.setScissor=function(z,Z,ne,se){z.isVector4?le.set(z.x,z.y,z.z,z.w):le.set(z,Z,ne,se),j.scissor(k.copy(le).multiplyScalar(C).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(z){j.setScissorTest(ie=z)},this.setOpaqueSort=function(z){O=z},this.setTransparentSort=function(z){H=z},this.getClearColor=function(z){return z.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(z=!0,Z=!0,ne=!0){let se=0;if(z){let K=!1;if(b!==null){let we=b.texture.format;K=we===Af||we===Tf||we===Sf}if(K){let we=b.texture.type,Pe=we===hs||we===ds||we===Ia||we===ka||we===_f||we===Mf,Ve=Be.getClearColor(),Fe=Be.getClearAlpha(),it=Ve.r,ot=Ve.g,Ze=Ve.b;Pe?(g[0]=it,g[1]=ot,g[2]=Ze,g[3]=Fe,U.clearBufferuiv(U.COLOR,0,g)):(x[0]=it,x[1]=ot,x[2]=Ze,x[3]=Fe,U.clearBufferiv(U.COLOR,0,x))}else se|=U.COLOR_BUFFER_BIT}Z&&(se|=U.DEPTH_BUFFER_BIT),ne&&(se|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",Se,!1),n.removeEventListener("webglcontextrestored",pe,!1),n.removeEventListener("webglcontextcreationerror",me,!1),Be.dispose(),X.dispose(),ze.dispose(),he.dispose(),dt.dispose(),bt.dispose(),q.dispose(),xe.dispose(),Xe.dispose(),te.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",Ri),ve.removeEventListener("sessionend",$0),$r.stop()};function Se(z){z.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let z=Le.autoReset,Z=be.enabled,ne=be.autoUpdate,se=be.needsUpdate,K=be.type;G(),Le.autoReset=z,be.enabled=Z,be.autoUpdate=ne,be.needsUpdate=se,be.type=K}function me(z){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function fe(z){let Z=z.target;Z.removeEventListener("dispose",fe),De(Z)}function De(z){at(z),he.remove(z)}function at(z){let Z=he.get(z).programs;Z!==void 0&&(Z.forEach(function(ne){te.releaseProgram(ne)}),z.isShaderMaterial&&te.releaseShaderCache(z))}this.renderBufferDirect=function(z,Z,ne,se,K,we){Z===null&&(Z=ue);let Pe=K.isMesh&&K.matrixWorld.determinant()<0,Ve=BM(z,Z,ne,se,K);j.setMaterial(se,Pe);let Fe=ne.index,it=1;if(se.wireframe===!0){if(Fe=P.getWireframeAttribute(ne),Fe===void 0)return;it=2}let ot=ne.drawRange,Ze=ne.attributes.position,vt=ot.start*it,Ft=(ot.start+ot.count)*it;we!==null&&(vt=Math.max(vt,we.start*it),Ft=Math.min(Ft,(we.start+we.count)*it)),Fe!==null?(vt=Math.max(vt,0),Ft=Math.min(Ft,Fe.count)):Ze!=null&&(vt=Math.max(vt,0),Ft=Math.min(Ft,Ze.count));let en=Ft-vt;if(en<0||en===1/0)return;xe.setup(K,se,Ve,ne,Fe);let Ht,Bt=Ce;if(Fe!==null&&(Ht=N.get(Fe),Bt=Ge,Bt.setIndex(Ht)),K.isMesh)se.wireframe===!0?(j.setLineWidth(se.wireframeLinewidth*Oe()),Bt.setMode(U.LINES)):Bt.setMode(U.TRIANGLES);else if(K.isLine){let et=se.linewidth;et===void 0&&(et=1),j.setLineWidth(et*Oe()),K.isLineSegments?Bt.setMode(U.LINES):K.isLineLoop?Bt.setMode(U.LINE_LOOP):Bt.setMode(U.LINE_STRIP)}else K.isPoints?Bt.setMode(U.POINTS):K.isSprite&&Bt.setMode(U.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Sa("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Bt.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(Ue.get("WEBGL_multi_draw"))Bt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let et=K._multiDrawStarts,Zt=K._multiDrawCounts,Ct=K._multiDrawCount,mi=Fe?N.get(Fe).bytesPerElement:1,na=he.get(se).currentProgram.getUniforms();for(let gi=0;gi<Ct;gi++)na.setValue(U,"_gl_DrawID",gi),Bt.render(et[gi]/mi,Zt[gi])}else if(K.isInstancedMesh)Bt.renderInstances(vt,en,K.count);else if(ne.isInstancedBufferGeometry){let et=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Zt=Math.min(ne.instanceCount,et);Bt.renderInstances(vt,en,Zt)}else Bt.render(vt,en)};function Ut(z,Z,ne){z.transparent===!0&&z.side===Dt&&z.forceSinglePass===!1?(z.side=Pn,z.needsUpdate=!0,ru(z,Z,ne),z.side=Ji,z.needsUpdate=!0,ru(z,Z,ne),z.side=Dt):ru(z,Z,ne)}this.compile=function(z,Z,ne=null){ne===null&&(ne=z),p=ze.get(ne),p.init(Z),_.push(p),ne.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),z!==ne&&z.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),p.setupLights();let se=new Set;return z.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let we=K.material;if(we)if(Array.isArray(we))for(let Pe=0;Pe<we.length;Pe++){let Ve=we[Pe];Ut(Ve,ne,K),se.add(Ve)}else Ut(we,ne,K),se.add(we)}),p=_.pop(),se},this.compileAsync=function(z,Z,ne=null){let se=this.compile(z,Z,ne);return new Promise(K=>{function we(){if(se.forEach(function(Pe){he.get(Pe).currentProgram.isReady()&&se.delete(Pe)}),se.size===0){K(z);return}setTimeout(we,10)}Ue.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let lt=null;function Ci(z){lt&&lt(z)}function Ri(){$r.stop()}function $0(){$r.start()}let $r=new ev;$r.setAnimationLoop(Ci),typeof self<"u"&&$r.setContext(self),this.setAnimationLoop=function(z){lt=z,ve.setAnimationLoop(z),z===null?$r.stop():$r.start()},ve.addEventListener("sessionstart",Ri),ve.addEventListener("sessionend",$0),this.render=function(z,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(Z),Z=ve.getCamera()),z.isScene===!0&&z.onBeforeRender(y,z,Z,b),p=ze.get(z,_.length),p.init(Z),_.push(p),re.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Ee.setFromProjectionMatrix(re,Ki,Z.reversedDepth),$=this.localClippingEnabled,ce=de.init(this.clippingPlanes,$),m=X.get(z,v.length),m.init(),v.push(m),ve.enabled===!0&&ve.isPresenting===!0){let we=y.xr.getDepthSensingMesh();we!==null&&Id(we,Z,-1/0,y.sortObjects)}Id(z,Z,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(O,H),Te=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,Te&&Be.addToRenderList(m,z),this.info.render.frame++,ce===!0&&de.beginShadows();let ne=p.state.shadowsArray;be.render(ne,z,Z),ce===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();let se=m.opaque,K=m.transmissive;if(p.setupLights(),Z.isArrayCamera){let we=Z.cameras;if(K.length>0)for(let Pe=0,Ve=we.length;Pe<Ve;Pe++){let Fe=we[Pe];eg(se,K,z,Fe)}Te&&Be.render(z);for(let Pe=0,Ve=we.length;Pe<Ve;Pe++){let Fe=we[Pe];Q0(m,z,Fe,Fe.viewport)}}else K.length>0&&eg(se,K,z,Z),Te&&Be.render(z),Q0(m,z,Z);b!==null&&E===0&&(Ie.updateMultisampleRenderTarget(b),Ie.updateRenderTargetMipmap(b)),z.isScene===!0&&z.onAfterRender(y,z,Z),xe.resetDefaultState(),T=-1,S=null,_.pop(),_.length>0?(p=_[_.length-1],ce===!0&&de.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Id(z,Z,ne,se){if(z.visible===!1)return;if(z.layers.test(Z.layers)){if(z.isGroup)ne=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(Z);else if(z.isLight)p.pushLight(z),z.castShadow&&p.pushShadow(z);else if(z.isSprite){if(!z.frustumCulled||Ee.intersectsSprite(z)){se&&oe.setFromMatrixPosition(z.matrixWorld).applyMatrix4(re);let Pe=q.update(z),Ve=z.material;Ve.visible&&m.push(z,Pe,Ve,ne,oe.z,null)}}else if((z.isMesh||z.isLine||z.isPoints)&&(!z.frustumCulled||Ee.intersectsObject(z))){let Pe=q.update(z),Ve=z.material;if(se&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),oe.copy(z.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),oe.copy(Pe.boundingSphere.center)),oe.applyMatrix4(z.matrixWorld).applyMatrix4(re)),Array.isArray(Ve)){let Fe=Pe.groups;for(let it=0,ot=Fe.length;it<ot;it++){let Ze=Fe[it],vt=Ve[Ze.materialIndex];vt&&vt.visible&&m.push(z,Pe,vt,ne,oe.z,Ze)}}else Ve.visible&&m.push(z,Pe,Ve,ne,oe.z,null)}}let we=z.children;for(let Pe=0,Ve=we.length;Pe<Ve;Pe++)Id(we[Pe],Z,ne,se)}function Q0(z,Z,ne,se){let K=z.opaque,we=z.transmissive,Pe=z.transparent;p.setupLightsView(ne),ce===!0&&de.setGlobalState(y.clippingPlanes,ne),se&&j.viewport(R.copy(se)),K.length>0&&su(K,Z,ne),we.length>0&&su(we,Z,ne),Pe.length>0&&su(Pe,Z,ne),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function eg(z,Z,ne,se){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[se.id]===void 0&&(p.state.transmissionRenderTarget[se.id]=new Li(1,1,{generateMipmaps:!0,type:Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float")?Pa:hs,minFilter:Er,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:At.workingColorSpace}));let we=p.state.transmissionRenderTarget[se.id],Pe=se.viewport||R;we.setSize(Pe.z*y.transmissionResolutionScale,Pe.w*y.transmissionResolutionScale);let Ve=y.getRenderTarget(),Fe=y.getActiveCubeFace(),it=y.getActiveMipmapLevel();y.setRenderTarget(we),y.getClearColor(F),V=y.getClearAlpha(),V<1&&y.setClearColor(16777215,.5),y.clear(),Te&&Be.render(ne);let ot=y.toneMapping;y.toneMapping=Xs;let Ze=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),p.setupLightsView(se),ce===!0&&de.setGlobalState(y.clippingPlanes,se),su(z,ne,se),Ie.updateMultisampleRenderTarget(we),Ie.updateRenderTargetMipmap(we),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let vt=!1;for(let Ft=0,en=Z.length;Ft<en;Ft++){let Ht=Z[Ft],Bt=Ht.object,et=Ht.geometry,Zt=Ht.material,Ct=Ht.group;if(Zt.side===Dt&&Bt.layers.test(se.layers)){let mi=Zt.side;Zt.side=Pn,Zt.needsUpdate=!0,tg(Bt,ne,se,et,Zt,Ct),Zt.side=mi,Zt.needsUpdate=!0,vt=!0}}vt===!0&&(Ie.updateMultisampleRenderTarget(we),Ie.updateRenderTargetMipmap(we))}y.setRenderTarget(Ve,Fe,it),y.setClearColor(F,V),Ze!==void 0&&(se.viewport=Ze),y.toneMapping=ot}function su(z,Z,ne){let se=Z.isScene===!0?Z.overrideMaterial:null;for(let K=0,we=z.length;K<we;K++){let Pe=z[K],Ve=Pe.object,Fe=Pe.geometry,it=Pe.group,ot=Pe.material;ot.allowOverride===!0&&se!==null&&(ot=se),Ve.layers.test(ne.layers)&&tg(Ve,Z,ne,Fe,ot,it)}}function tg(z,Z,ne,se,K,we){z.onBeforeRender(y,Z,ne,se,K,we),z.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),K.onBeforeRender(y,Z,ne,se,z,we),K.transparent===!0&&K.side===Dt&&K.forceSinglePass===!1?(K.side=Pn,K.needsUpdate=!0,y.renderBufferDirect(ne,Z,se,K,z,we),K.side=Ji,K.needsUpdate=!0,y.renderBufferDirect(ne,Z,se,K,z,we),K.side=Dt):y.renderBufferDirect(ne,Z,se,K,z,we),z.onAfterRender(y,Z,ne,se,K,we)}function ru(z,Z,ne){Z.isScene!==!0&&(Z=ue);let se=he.get(z),K=p.state.lights,we=p.state.shadowsArray,Pe=K.state.version,Ve=te.getParameters(z,K.state,we,Z,ne),Fe=te.getProgramCacheKey(Ve),it=se.programs;se.environment=z.isMeshStandardMaterial?Z.environment:null,se.fog=Z.fog,se.envMap=(z.isMeshStandardMaterial?bt:dt).get(z.envMap||se.environment),se.envMapRotation=se.environment!==null&&z.envMap===null?Z.environmentRotation:z.envMapRotation,it===void 0&&(z.addEventListener("dispose",fe),it=new Map,se.programs=it);let ot=it.get(Fe);if(ot!==void 0){if(se.currentProgram===ot&&se.lightsStateVersion===Pe)return ig(z,Ve),ot}else Ve.uniforms=te.getUniforms(z),z.onBeforeCompile(Ve,y),ot=te.acquireProgram(Ve,Fe),it.set(Fe,ot),se.uniforms=Ve.uniforms;let Ze=se.uniforms;return(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)&&(Ze.clippingPlanes=de.uniform),ig(z,Ve),se.needsLights=HM(z),se.lightsStateVersion=Pe,se.needsLights&&(Ze.ambientLightColor.value=K.state.ambient,Ze.lightProbe.value=K.state.probe,Ze.directionalLights.value=K.state.directional,Ze.directionalLightShadows.value=K.state.directionalShadow,Ze.spotLights.value=K.state.spot,Ze.spotLightShadows.value=K.state.spotShadow,Ze.rectAreaLights.value=K.state.rectArea,Ze.ltc_1.value=K.state.rectAreaLTC1,Ze.ltc_2.value=K.state.rectAreaLTC2,Ze.pointLights.value=K.state.point,Ze.pointLightShadows.value=K.state.pointShadow,Ze.hemisphereLights.value=K.state.hemi,Ze.directionalShadowMap.value=K.state.directionalShadowMap,Ze.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ze.spotShadowMap.value=K.state.spotShadowMap,Ze.spotLightMatrix.value=K.state.spotLightMatrix,Ze.spotLightMap.value=K.state.spotLightMap,Ze.pointShadowMap.value=K.state.pointShadowMap,Ze.pointShadowMatrix.value=K.state.pointShadowMatrix),se.currentProgram=ot,se.uniformsList=null,ot}function ng(z){if(z.uniformsList===null){let Z=z.currentProgram.getUniforms();z.uniformsList=Na.seqWithValue(Z.seq,z.uniforms)}return z.uniformsList}function ig(z,Z){let ne=he.get(z);ne.outputColorSpace=Z.outputColorSpace,ne.batching=Z.batching,ne.batchingColor=Z.batchingColor,ne.instancing=Z.instancing,ne.instancingColor=Z.instancingColor,ne.instancingMorph=Z.instancingMorph,ne.skinning=Z.skinning,ne.morphTargets=Z.morphTargets,ne.morphNormals=Z.morphNormals,ne.morphColors=Z.morphColors,ne.morphTargetsCount=Z.morphTargetsCount,ne.numClippingPlanes=Z.numClippingPlanes,ne.numIntersection=Z.numClipIntersection,ne.vertexAlphas=Z.vertexAlphas,ne.vertexTangents=Z.vertexTangents,ne.toneMapping=Z.toneMapping}function BM(z,Z,ne,se,K){Z.isScene!==!0&&(Z=ue),Ie.resetTextureUnits();let we=Z.fog,Pe=se.isMeshStandardMaterial?Z.environment:null,Ve=b===null?y.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:oo,Fe=(se.isMeshStandardMaterial?bt:dt).get(se.envMap||Pe),it=se.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,ot=!!ne.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),Ze=!!ne.morphAttributes.position,vt=!!ne.morphAttributes.normal,Ft=!!ne.morphAttributes.color,en=Xs;se.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(en=y.toneMapping);let Ht=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Bt=Ht!==void 0?Ht.length:0,et=he.get(se),Zt=p.state.lights;if(ce===!0&&($===!0||z!==S)){let Xn=z===S&&se.id===T;de.setState(se,z,Xn)}let Ct=!1;se.version===et.__version?(et.needsLights&&et.lightsStateVersion!==Zt.state.version||et.outputColorSpace!==Ve||K.isBatchedMesh&&et.batching===!1||!K.isBatchedMesh&&et.batching===!0||K.isBatchedMesh&&et.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&et.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&et.instancing===!1||!K.isInstancedMesh&&et.instancing===!0||K.isSkinnedMesh&&et.skinning===!1||!K.isSkinnedMesh&&et.skinning===!0||K.isInstancedMesh&&et.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&et.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&et.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&et.instancingMorph===!1&&K.morphTexture!==null||et.envMap!==Fe||se.fog===!0&&et.fog!==we||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==de.numPlanes||et.numIntersection!==de.numIntersection)||et.vertexAlphas!==it||et.vertexTangents!==ot||et.morphTargets!==Ze||et.morphNormals!==vt||et.morphColors!==Ft||et.toneMapping!==en||et.morphTargetsCount!==Bt)&&(Ct=!0):(Ct=!0,et.__version=se.version);let mi=et.currentProgram;Ct===!0&&(mi=ru(se,Z,K));let na=!1,gi=!1,Rl=!1,Kt=mi.getUniforms(),Ii=et.uniforms;if(j.useProgram(mi.program)&&(na=!0,gi=!0,Rl=!0),se.id!==T&&(T=se.id,gi=!0),na||S!==z){j.buffers.depth.getReversed()&&z.reversedDepth!==!0&&(z._reversedDepth=!0,z.updateProjectionMatrix()),Kt.setValue(U,"projectionMatrix",z.projectionMatrix),Kt.setValue(U,"viewMatrix",z.matrixWorldInverse);let ai=Kt.map.cameraPosition;ai!==void 0&&ai.setValue(U,ye.setFromMatrixPosition(z.matrixWorld)),ke.logarithmicDepthBuffer&&Kt.setValue(U,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&Kt.setValue(U,"isOrthographic",z.isOrthographicCamera===!0),S!==z&&(S=z,gi=!0,Rl=!0)}if(K.isSkinnedMesh){Kt.setOptional(U,K,"bindMatrix"),Kt.setOptional(U,K,"bindMatrixInverse");let Xn=K.skeleton;Xn&&(Xn.boneTexture===null&&Xn.computeBoneTexture(),Kt.setValue(U,"boneTexture",Xn.boneTexture,Ie))}K.isBatchedMesh&&(Kt.setOptional(U,K,"batchingTexture"),Kt.setValue(U,"batchingTexture",K._matricesTexture,Ie),Kt.setOptional(U,K,"batchingIdTexture"),Kt.setValue(U,"batchingIdTexture",K._indirectTexture,Ie),Kt.setOptional(U,K,"batchingColorTexture"),K._colorsTexture!==null&&Kt.setValue(U,"batchingColorTexture",K._colorsTexture,Ie));let Pi=ne.morphAttributes;if((Pi.position!==void 0||Pi.normal!==void 0||Pi.color!==void 0)&&_e.update(K,ne,mi),(gi||et.receiveShadow!==K.receiveShadow)&&(et.receiveShadow=K.receiveShadow,Kt.setValue(U,"receiveShadow",K.receiveShadow)),se.isMeshGouraudMaterial&&se.envMap!==null&&(Ii.envMap.value=Fe,Ii.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),se.isMeshStandardMaterial&&se.envMap===null&&Z.environment!==null&&(Ii.envMapIntensity.value=Z.environmentIntensity),gi&&(Kt.setValue(U,"toneMappingExposure",y.toneMappingExposure),et.needsLights&&VM(Ii,Rl),we&&se.fog===!0&&ae.refreshFogUniforms(Ii,we),ae.refreshMaterialUniforms(Ii,se,C,I,p.state.transmissionRenderTarget[z.id]),Na.upload(U,ng(et),Ii,Ie)),se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(Na.upload(U,ng(et),Ii,Ie),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&Kt.setValue(U,"center",K.center),Kt.setValue(U,"modelViewMatrix",K.modelViewMatrix),Kt.setValue(U,"normalMatrix",K.normalMatrix),Kt.setValue(U,"modelMatrix",K.matrixWorld),se.isShaderMaterial||se.isRawShaderMaterial){let Xn=se.uniformsGroups;for(let ai=0,Pd=Xn.length;ai<Pd;ai++){let Qr=Xn[ai];Xe.update(Qr,mi),Xe.bind(Qr,mi)}}return mi}function VM(z,Z){z.ambientLightColor.needsUpdate=Z,z.lightProbe.needsUpdate=Z,z.directionalLights.needsUpdate=Z,z.directionalLightShadows.needsUpdate=Z,z.pointLights.needsUpdate=Z,z.pointLightShadows.needsUpdate=Z,z.spotLights.needsUpdate=Z,z.spotLightShadows.needsUpdate=Z,z.rectAreaLights.needsUpdate=Z,z.hemisphereLights.needsUpdate=Z}function HM(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(z,Z,ne){let se=he.get(z);se.__autoAllocateDepthBuffer=z.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),he.get(z.texture).__webglTexture=Z,he.get(z.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:ne,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(z,Z){let ne=he.get(z);ne.__webglFramebuffer=Z,ne.__useDefaultFramebuffer=Z===void 0};let GM=U.createFramebuffer();this.setRenderTarget=function(z,Z=0,ne=0){b=z,A=Z,E=ne;let se=!0,K=null,we=!1,Pe=!1;if(z){let Fe=he.get(z);if(Fe.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(U.FRAMEBUFFER,null),se=!1;else if(Fe.__webglFramebuffer===void 0)Ie.setupRenderTarget(z);else if(Fe.__hasExternalTextures)Ie.rebindTextures(z,he.get(z.texture).__webglTexture,he.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let Ze=z.depthTexture;if(Fe.__boundDepthTexture!==Ze){if(Ze!==null&&he.has(Ze)&&(z.width!==Ze.image.width||z.height!==Ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ie.setupDepthRenderbuffer(z)}}let it=z.texture;(it.isData3DTexture||it.isDataArrayTexture||it.isCompressedArrayTexture)&&(Pe=!0);let ot=he.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(Array.isArray(ot[Z])?K=ot[Z][ne]:K=ot[Z],we=!0):z.samples>0&&Ie.useMultisampledRTT(z)===!1?K=he.get(z).__webglMultisampledFramebuffer:Array.isArray(ot)?K=ot[ne]:K=ot,R.copy(z.viewport),k.copy(z.scissor),L=z.scissorTest}else R.copy(J).multiplyScalar(C).floor(),k.copy(le).multiplyScalar(C).floor(),L=ie;if(ne!==0&&(K=GM),j.bindFramebuffer(U.FRAMEBUFFER,K)&&se&&j.drawBuffers(z,K),j.viewport(R),j.scissor(k),j.setScissorTest(L),we){let Fe=he.get(z.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Fe.__webglTexture,ne)}else if(Pe){let Fe=Z;for(let it=0;it<z.textures.length;it++){let ot=he.get(z.textures[it]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+it,ot.__webglTexture,ne,Fe)}}else if(z!==null&&ne!==0){let Fe=he.get(z.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Fe.__webglTexture,ne)}T=-1},this.readRenderTargetPixels=function(z,Z,ne,se,K,we,Pe,Ve=0){if(!(z&&z.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=he.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Pe!==void 0&&(Fe=Fe[Pe]),Fe){j.bindFramebuffer(U.FRAMEBUFFER,Fe);try{let it=z.textures[Ve],ot=it.format,Ze=it.type;if(!ke.textureFormatReadable(ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ke.textureTypeReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=z.width-se&&ne>=0&&ne<=z.height-K&&(z.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ve),U.readPixels(Z,ne,se,K,Ae.convert(ot),Ae.convert(Ze),we))}finally{let it=b!==null?he.get(b).__webglFramebuffer:null;j.bindFramebuffer(U.FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(z,Z,ne,se,K,we,Pe,Ve=0){if(!(z&&z.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=he.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Pe!==void 0&&(Fe=Fe[Pe]),Fe)if(Z>=0&&Z<=z.width-se&&ne>=0&&ne<=z.height-K){j.bindFramebuffer(U.FRAMEBUFFER,Fe);let it=z.textures[Ve],ot=it.format,Ze=it.type;if(!ke.textureFormatReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ke.textureTypeReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let vt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,vt),U.bufferData(U.PIXEL_PACK_BUFFER,we.byteLength,U.STREAM_READ),z.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ve),U.readPixels(Z,ne,se,K,Ae.convert(ot),Ae.convert(Ze),0);let Ft=b!==null?he.get(b).__webglFramebuffer:null;j.bindFramebuffer(U.FRAMEBUFFER,Ft);let en=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await wx(U,en,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,vt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,we),U.deleteBuffer(vt),U.deleteSync(en),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(z,Z=null,ne=0){let se=Math.pow(2,-ne),K=Math.floor(z.image.width*se),we=Math.floor(z.image.height*se),Pe=Z!==null?Z.x:0,Ve=Z!==null?Z.y:0;Ie.setTexture2D(z,0),U.copyTexSubImage2D(U.TEXTURE_2D,ne,0,0,Pe,Ve,K,we),j.unbindTexture()};let WM=U.createFramebuffer(),XM=U.createFramebuffer();this.copyTextureToTexture=function(z,Z,ne=null,se=null,K=0,we=null){we===null&&(K!==0?(Sa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),we=K,K=0):we=0);let Pe,Ve,Fe,it,ot,Ze,vt,Ft,en,Ht=z.isCompressedTexture?z.mipmaps[we]:z.image;if(ne!==null)Pe=ne.max.x-ne.min.x,Ve=ne.max.y-ne.min.y,Fe=ne.isBox3?ne.max.z-ne.min.z:1,it=ne.min.x,ot=ne.min.y,Ze=ne.isBox3?ne.min.z:0;else{let Pi=Math.pow(2,-K);Pe=Math.floor(Ht.width*Pi),Ve=Math.floor(Ht.height*Pi),z.isDataArrayTexture?Fe=Ht.depth:z.isData3DTexture?Fe=Math.floor(Ht.depth*Pi):Fe=1,it=0,ot=0,Ze=0}se!==null?(vt=se.x,Ft=se.y,en=se.z):(vt=0,Ft=0,en=0);let Bt=Ae.convert(Z.format),et=Ae.convert(Z.type),Zt;Z.isData3DTexture?(Ie.setTexture3D(Z,0),Zt=U.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(Ie.setTexture2DArray(Z,0),Zt=U.TEXTURE_2D_ARRAY):(Ie.setTexture2D(Z,0),Zt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,Z.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,Z.unpackAlignment);let Ct=U.getParameter(U.UNPACK_ROW_LENGTH),mi=U.getParameter(U.UNPACK_IMAGE_HEIGHT),na=U.getParameter(U.UNPACK_SKIP_PIXELS),gi=U.getParameter(U.UNPACK_SKIP_ROWS),Rl=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ht.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ht.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,it),U.pixelStorei(U.UNPACK_SKIP_ROWS,ot),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ze);let Kt=z.isDataArrayTexture||z.isData3DTexture,Ii=Z.isDataArrayTexture||Z.isData3DTexture;if(z.isDepthTexture){let Pi=he.get(z),Xn=he.get(Z),ai=he.get(Pi.__renderTarget),Pd=he.get(Xn.__renderTarget);j.bindFramebuffer(U.READ_FRAMEBUFFER,ai.__webglFramebuffer),j.bindFramebuffer(U.DRAW_FRAMEBUFFER,Pd.__webglFramebuffer);for(let Qr=0;Qr<Fe;Qr++)Kt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,he.get(z).__webglTexture,K,Ze+Qr),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,he.get(Z).__webglTexture,we,en+Qr)),U.blitFramebuffer(it,ot,Pe,Ve,vt,Ft,Pe,Ve,U.DEPTH_BUFFER_BIT,U.NEAREST);j.bindFramebuffer(U.READ_FRAMEBUFFER,null),j.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(K!==0||z.isRenderTargetTexture||he.has(z)){let Pi=he.get(z),Xn=he.get(Z);j.bindFramebuffer(U.READ_FRAMEBUFFER,WM),j.bindFramebuffer(U.DRAW_FRAMEBUFFER,XM);for(let ai=0;ai<Fe;ai++)Kt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pi.__webglTexture,K,Ze+ai):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Pi.__webglTexture,K),Ii?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xn.__webglTexture,we,en+ai):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Xn.__webglTexture,we),K!==0?U.blitFramebuffer(it,ot,Pe,Ve,vt,Ft,Pe,Ve,U.COLOR_BUFFER_BIT,U.NEAREST):Ii?U.copyTexSubImage3D(Zt,we,vt,Ft,en+ai,it,ot,Pe,Ve):U.copyTexSubImage2D(Zt,we,vt,Ft,it,ot,Pe,Ve);j.bindFramebuffer(U.READ_FRAMEBUFFER,null),j.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ii?z.isDataTexture||z.isData3DTexture?U.texSubImage3D(Zt,we,vt,Ft,en,Pe,Ve,Fe,Bt,et,Ht.data):Z.isCompressedArrayTexture?U.compressedTexSubImage3D(Zt,we,vt,Ft,en,Pe,Ve,Fe,Bt,Ht.data):U.texSubImage3D(Zt,we,vt,Ft,en,Pe,Ve,Fe,Bt,et,Ht):z.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,we,vt,Ft,Pe,Ve,Bt,et,Ht.data):z.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,we,vt,Ft,Ht.width,Ht.height,Bt,Ht.data):U.texSubImage2D(U.TEXTURE_2D,we,vt,Ft,Pe,Ve,Bt,et,Ht);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ct),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,mi),U.pixelStorei(U.UNPACK_SKIP_PIXELS,na),U.pixelStorei(U.UNPACK_SKIP_ROWS,gi),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Rl),we===0&&Z.generateMipmaps&&U.generateMipmap(Zt),j.unbindTexture()},this.initRenderTarget=function(z){he.get(z).__webglFramebuffer===void 0&&Ie.setupRenderTarget(z)},this.initTexture=function(z){z.isCubeTexture?Ie.setTextureCube(z,0):z.isData3DTexture?Ie.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?Ie.setTexture2DArray(z,0):Ie.setTexture2D(z,0),j.unbindTexture()},this.resetState=function(){A=0,E=0,b=null,j.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),n.unpackColorSpace=At._getUnpackColorSpace()}};var Q=Y,ee=(t,e,n)=>Math.max(e,Math.min(t,n)),br=(t,e)=>(t%e+e)%e,Ys=(t,e,n,i)=>t+(e-t)*(1-Math.exp(-n*i)),$t=Math.PI*2,gt=480,Fa=(t,e=0,n=0,i=0)=>t.p.clone().addScaledVector(t.r,e).addScaledVector(t.u,n).addScaledVector(t.f,i);var $n=17,Qn=16,pc=74,$4=[0,Qn,2*Qn],En={inner:186,outer:300},ci=En.inner-pc,Vt={x0:-84,x1:-30,near:212,far:274},ms=24,rv=[],To=0,ov=0;var dc=[],Jp=[],an=(t,e,n)=>{for(let i=0;i<t;i++)[e,n]=[-n,e];return[e,n]};function $p(t,e,n,i,s,r,o,a){let l=-s,c=i,u=pc,h={id:t,dx:i,dz:s,nx:l,nz:c,span:u,low:Math.min(r,o),high:Math.max(r,o),...a,s:(p,v)=>(p-e)*i+(v-n)*s,w:(p,v)=>(p-e)*l+(v-n)*c,point:(p,v=0,_=0)=>new Q(e+i*p+l*v,_,n+s*p+c*v),heightAt:p=>{let v=ee(p/u,0,1);return r+(o-r)*v*v*(3-2*v)}},d=h.point(0),f=h.point(u),g=Math.abs(l)*$n,x=Math.abs(c)*$n,m={road:h,code:"RAMP",h:r,end:o,axis:"d",a:0,b:u,solid:!0,x0:Math.min(d.x,f.x)-g,x1:Math.max(d.x,f.x)+g,z0:Math.min(d.z,f.z)-x,z1:Math.max(d.z,f.z)+x,contains(p,v){if(p<this.x0-1e-4||p>this.x1+1e-4||v<this.z0-1e-4||v>this.z1+1e-4)return!1;let _=h.s(p,v);return _>=-1e-5&&_<=u+1e-5&&Math.abs(h.w(p,v))<=$n+1e-5},height:(p,v)=>h.heightAt(h.s(p,v)),up(p,v){let _=ee(h.s(p,v)/u,0,1),y=(r-o)*6*_*(1-_)/u;return new Q(i*y,1,s*y).normalize()},separation(p,v,_){let y=h.w(p,v),M=Math.sign(y);return Math.abs(y)>$n?[l*M,c*M,$n-M*h.w(_.x,_.z)]:[0,0,0]},point(p,v,_=0){let y=h.point(v,p);return y.y=h.heightAt(v)+_,y}};return h.parts=[m],h}var Oa=w(["\u5317","\u4E1C","\u5357","\u897F"],["N","E","S","W"]);for(let t=0;t<4;t++){let e=(s,r,o,a,l)=>{let[c,u]=an(t,s,r),[h,d]=an(t,0,1),f=$p(dc.length+1,c,u,h,d,o,a,{side:t,...l});Jp.push(...f.parts),dc.push(f)},{inner:n,outer:i}=En;for(let s of[-110,110])e(s,-i-pc,0,Qn,{kind:"climb",label:w("\u767B\u53F0\u5761 ","Lift ")+Oa[t],sign:w("\u767B\u53F0\u5761   /   ","LIFT   /   ")+Oa[t]+(s<0?"1":"2")});e(0,-n,Qn,2*Qn,{kind:"bridge",label:w("\u738B\u5EA7\u5F15\u6865 ","Crown ")+Oa[t],sign:w("\u738B\u5EA7   /   ","CROWN   /   ")+Oa[t]}),e(60,-n,Qn,0,{kind:"drop",label:w("\u5185\u5EAD\u5761 ","Court ")+Oa[t],sign:w("\u5185\u5EAD   /   ","COURT   /   ")+Oa[t]})}function Qp(t){return t.flatMap(e=>[1,-1].map(n=>{let i=n===1?0:e.span,s=e.point(i),r=e.heightAt(i);return{road:e,dir:n,x:s.x,z:s.z,y:r,fx:n*e.dx,fz:n*e.dz,up:r===e.low}}))}var Cr=Qp(dc);var Ba={cover:w("\u63A9\u62A4\u6211","Cover Me"),guide:w("\u6307\u6325\u6211","Guide Me"),ignore:w("\u5FFD\u7565\u6211","Ignore Me")};function es(t){let e=t.me,n=e.target;return t.squadMode!=="guide"||!e.alive||!n?.alive||t.over?null:e.squad.some(i=>i!==e&&i.alive&&i.target===n)?n:null}function mc(t,e){let n=u=>Math.hypot(u.x-t.x,u.z-t.z),i=e.y-t.y,s=e,r="";if(Math.abs(i)>8&&!e.air&&!t.air)if(r=i>0?w("\u4E0A\u5761","Ramp up"):w("\u4E0B\u5C42","Ramp down"),t.deck.road){let u=t.deck.road,h=(t.layout?.mouths??Cr).find(d=>d.road===u&&d.up===i<0);s={x:h.x-h.fx*16,z:h.z-h.fz*16}}else{let u=1/0;for(let h of t.layout?.mouths??Cr){if(h.up!==i>0||Math.abs(h.y-t.y)>1)continue;let d=n(h)+Math.hypot(h.x-e.x,h.z-e.z)*.6;d<u&&(s=h,u=d)}s===e?r=w("\u98DE\u964D","Dive"):n(s)<14&&(s={x:s.x+s.fx*30,z:s.z+s.fz*30})}let o=s.x-t.x,a=s.z-t.z,l=Math.atan2(o*Math.cos(t.yaw)+a*Math.sin(t.yaw),o*Math.sin(t.yaw)-a*Math.cos(t.yaw));return{direction:Math.abs(l)<.22?w("\u2191 \u76F4\u884C","\u2191 Straight"):Math.abs(l)>2.45?l<0?w("\u21B6 \u5DE6\u6389\u5934","\u21B6 U-turn left"):w("\u21B7 \u53F3\u6389\u5934","\u21B7 U-turn right"):l<0?w("\u2196 \u5DE6\u8F6C","\u2196 Turn left"):w("\u2197 \u53F3\u8F6C","\u2197 Turn right"),angle:l,cue:r,steer:Math.abs(l)<.22?0:Math.sign(l),metres:Math.round(n(e))}}var Wt=140,Rt=gt-Wt,ut=8,oh=20,Rr=Math.PI*Wt/2,Hn=2*Rt+Rr,ln=4*Hn,Ir=Math.PI*ut/2;function We(t,e){let n=Math.abs(t)-Rt,i=Math.abs(e)-Rt;return Wt-(n<=0||i<=0?Math.max(n,i):Math.sqrt(n*n+i*i))}function zn(t,e){if(Math.abs(t)>Rt&&Math.abs(e)>Rt){let n=Math.atan2(t-Math.sign(t)*Rt,Math.sign(e)*Rt-e),i=n<0?n+Math.PI*2:n,s=Math.floor(i*2/Math.PI)%4;return s*Hn+2*Rt+(i-s*Math.PI/2)*Wt}return Math.abs(t)>Math.abs(e)?t>0?Hn+Rt+e:3*Hn+Rt-e:e>0?2*Hn+Rt-t:Rt+t}function wt(t){let e=br(t,ln),n=Math.floor(e/Hn),i=e-n*Hn,s=i>=2*Rt,r=Math.PI/2*n,o=Math.sin(r),a=Math.cos(r),l=r+(s?(i-2*Rt)/Wt:0),c=-Math.sin(l),u=Math.cos(l),h=s?Rt:i-Rt;return{x:h*a+Rt*o-c*Wt,z:h*o-Rt*a-u*Wt,dx:c,dz:u,bend:s,q:n}}function em(t){let e=ee(t/ut,0,Math.PI/2),n=Math.sin(e),i=Math.cos(e);return{inset:ut*(1-n),y:ut*(1-i)+Math.max(t-Ir,0),s:n,c:i}}function av(t,e,n=0){let i=wt(t),s=em(e);return new Q(i.x+(s.inset+n*s.s)*i.dx,s.y+n*s.c,i.z+(s.inset+n*s.s)*i.dz)}function Va(t){let e=ee(ut-t,0,ut);return ut-Math.sqrt(Math.max(0,ut*ut-e*e))}function lv(t,e){let n=We(t.x,t.z);if(n>=e)return;let i=wt(zn(t.x,t.z));t.x+=i.dx*(e-n),t.z+=i.dz*(e-n)}var sP=[gt-ut-15,70-Rt,.34];function Ao(t){let e=t|0;return()=>(e=Math.imul(e,1664525)+1013904223|0,(e>>>0)/4294967296)}var ts=[w("\u8F66\u961F\u6218","Team Battle"),w("\u5355\u8F66\u7A81\u56F4","Breakout"),w("\u81EA\u7531\u751F\u5B58","Free-for-All")],cv=["#ff521e","#19eaff","#f141a9","#a77bff"],uv=[w("\u4F60","YOU"),"NOVA","KITE","ONYX","FENN","YUKI","RAI","VALE","ARC","LUX","ECHO","LYNX","SOL","IVY","RUNE","ZEN"],ui=["#ff521e","#29f6ff","#d080ff","#eaff41","#ff428e","#538bff","#ffbf27","#25fd91","#a1b5ff","#ff8080","#4ef2c6","#fe85df","#ffe07a","#7dffb0","#b88cff","#ff9b5c"];function fv(t,e){let n=Ao(e*43367+45);if(t===1){let i=n()<.5?1:-1,s=(n()<.5?1:-1)*(74+n()*36),r=[[-146*i,s,i*Math.PI/2]],o=[];for(let a of[-145,-95,-48,0,48,95,145])for(let l of[-135,-88,-43,0,43,88,135])Math.abs(a)<20&&Math.abs(l)>122||Math.hypot(a+146*i,l-s)<57||o.push([a,l]);for(;r.length<5;){let a=Math.floor(n()*o.length),[l,c]=o.splice(a,1)[0],u=Math.atan2(-78*i-l,c-s);Math.abs(l)>136&&Math.abs(c)===43&&(u=-Math.sign(l)*Math.PI/2),r.push([l,c,u])}return r}return[[-146,90,1.571],[-146,43,1.571],[-146,2,1.571],[-146,128,1.31],[146,89,-1.571],[146,43,-1.571],[146,4,-1.571],[146,-43,-1.571],[-90,-145,Math.PI],[-44,-145,Math.PI],[0,-149,Math.PI],[68,-145,Math.PI]]}var hv=(t,e)=>t===1?+(e>0):t>=2?e:Math.floor(e/4);var Ha=[];function ch(t,e,n,i,s,r,o=!0,a=Ha){let l={code:t,x0:e,x1:n,z0:i,z1:s,h:r,end:r,axis:"",solid:o,contains(c,u){return c>=e-1e-5&&c<=n+1e-5&&u>=i-1e-5&&u<=s+1e-5},height:()=>r,up:()=>new Q(0,1,0)};return a.push(l),l}var gv=ch("BASE",-gt,gt,-gt,gt,0,!1);function ah(t,e,n,i,s,r,o){let a=an(e,n,s),l=an(e,i,r),c=ch(t,Math.min(a[0],l[0]),Math.max(a[0],l[0]),Math.min(a[1],l[1]),Math.max(a[1],l[1]),o);return c.side=e,c}function xv(t,e,[n,i,s,r],[o,a,l,c],u){return[ah(t,e,n,o,s,r,u),ah(t,e,a,i,s,r,u),ah(t,e,o,a,s,l,u),ah(t,e,o,a,c,r,u)]}var ME=[];for(let t=0;t<4;t++){let{inner:e,outer:n}=En,i=t%2===0?n:e;ME.push(...xv("TERRACE",t,[-i,i,-n,-e],[Vt.x0,Vt.x1,-Vt.far,-Vt.near],Qn))}var hP=xv("CROWN",0,[-ci,ci,-ci,ci],[-ms,ms,-ms,ms],2*Qn);Ha.push(...Jp);var uh=[],fh=[],nm=[],im=[];ch("BASE",-gt,gt,-gt,gt,-Qn,!1,uh);var sm=ch("STREET",-gt,gt,-gt,gt,0,!0,uh);sm.cuts=fh;sm.contains=(t,e)=>Math.abs(t)<=gt&&Math.abs(e)<=gt&&!fh.some(n=>t>n.x0&&t<n.x1&&e>n.z0&&e<n.z1);sm.separation=(t,e,n)=>{let i=fh.find(s=>t>s.x0&&t<s.x1&&e>s.z0&&e<s.z1);return i?n.x<=i.x0?[1,0,i.x0-n.x]:n.x>=i.x1?[-1,0,n.x-i.x1]:n.z<=i.z0?[0,1,i.z0-n.z]:n.z>=i.z1?[0,-1,n.z-i.z1]:[0,0,0]:[0,0,0]};for(let t=0;t<4;t++){let e=(n,i,s,r,o=!1)=>{let[a,l]=an(t,n,i),[c,u]=t%2?[r,s]:[s,r];fh.push({x0:a-c,x1:a+c,z0:l-u,z1:l+u,shaft:o}),im.push([a,l])};e(-42,-168,26,28,!0);for(let[n,i,s]of[[94,-257,0],[-240,-250,1]]){e(n,i,s?115:$n,s?$n:115);for(let o of[-1,1]){let[a,l]=an(t,n,i),[c,u]=an(t,s?o:0,s?0:o),h=nm.length+1,d=String(h).padStart(2,"0"),f=$p(h,a+c*115,l+u*115,-c,-u,0,-Qn,{side:t,kind:"tunnel",label:w("\u901A\u9053 ","Link ")+d,sign:w("\u5730\u9762  /  ","OUT  /  ")+d});nm.push(f),uh.push(...f.parts);let g=f.point(pc+10);im.push([g.x,g.z])}}}var wE=[[0,0],...[0,1,2,3].map(t=>an(t,(Vt.x0+Vt.x1)/2,-(Vt.near+Vt.far)/2))];function SE(t){let n=Math.ceil(2*gt/32),i=r=>Math.floor((r+gt)/32),s=Array.from({length:n*n},()=>[]);for(let r of t){let o=Math.max(0,i(r.x0-2.001)),a=Math.min(n-1,i(r.x1+2.001)),l=Math.max(0,i(r.z0-2.001)),c=Math.min(n-1,i(r.z1+2.001));for(let u=o;u<=a;u++)for(let h=l;h<=c;h++)s[u+n*h].push(r)}return(r,o)=>{let a=i(r),l=i(o);return a>=0&&a<n&&l>=0&&l<n?s[a+n*l]:t}}function tm(t,e,n,i,s=[],r=dc.filter(o=>i.includes(o.parts[0]))){let o=i[0].h;return[t,{id:t,name:e,description:n,depths:i,nearby:SE(i),skyways:r,mouths:Qp(r),cuts:i.find(a=>a.cuts)?.cuts??[],base:o,drops:s,top:(Math.max(...i.map(a=>Math.max(a.h,a.end)))-o)/Qn}]}var ei=new Map([tm(1,w("\u6DF1\u7A7A\u67A2\u7EBD","Deep Space Nexus"),w("\u4E09\u5C42 \xB7 16 \u6761\u5761\u9053\uFF0C\u7A7F\u8FC7\u5929\u4E95\u98DE\u964D\u622A\u51FB","3 levels \xB7 16 ramps and five drop shafts"),Ha,wE),tm(2,w("\u6C89\u57CE\u96A7\u9053","Sunken City"),w("\u5730\u9762\u4E0E\u5730\u4E0B \xB7 16 \u6761\u53CC\u5411\u5761\u9053\uFF0C4 \u5904\u7AD6\u4E95\u53EF\u98DE\u964D\u622A\u51FB","Street and below \xB7 16 two-way ramps and four drop shafts"),uh,im,nm),tm(3,w("\u6781\u591C\u5E73\u539F","Polar Night"),w("\u5355\u5C42 \xB7 \u6CA1\u6709\u5761\u9053\uFF0C\u9760\u5149\u5899\u548C\u5916\u5708\u8D34\u58C1\u7A81\u56F4","Flat arena \xB7 Dodge trails and ride the rim"),[gv])]);function hh(t,e,n,i=Ha){let s=null,r=-1/0;for(let o of i){if(t<o.x0-1e-4||t>o.x1+1e-4||e<o.z0-1e-4||e>o.z1+1e-4||!o.contains(t,e))continue;let a=o.height(t,e);a<=n+1e-5&&a>r&&(s=o,r=a)}return s||i[0]||gv}var vv=Math.PI/2,lh=(t,e,n)=>{let[i,s]=an(t,e,n);return[i,s,vv+t*Math.PI/2,0]},dv=[0,1,2,3].flatMap(t=>[lh(t,-220,-418),lh(t,170,-418),lh(t,-100,-60)]);function pv(t){return[0,1,2,3].map(e=>{let[n,i]=an(t,-e*3,-418+(e-1.5)*12);return[n,i,vv+t*Math.PI/2,0]})}function mv(t,e){for(let n=t.length-1;n>0;n--){let i=Math.floor(e()*(n+1));[t[n],t[i]]=[t[i],t[n]]}return t}function yv(t,e,n=!1){let i=Ao(e*43367+45),s=mv([0,1,2,3],i);if(t===0)return s.flatMap(pv);if(t===1&&!n){let o=lh(Math.floor(i()*4),-100,-60),a=s.map(l=>{let[c,u]=an(l,-70+Math.floor(i()*101),-230-Math.floor(i()*66));return[c,u,Math.atan2(o[0]-c,u-o[1]),0]});return[o,...a]}let r=mv(dv.map(o=>[...o]),i);if(t===1){let o=s[0],a=dv.filter((l,c)=>Math.floor(c/3)!==o);return[[...a[Math.floor(i()*a.length)]],...pv(o)]}return r}var{sign:TE,sin:dh,cos:ph,atan2:rm,max:mh,sqrt:_v}=Math,om=40;function Mv(t){let e=t.bank,n=wt(e.s),i=em(e.l);e.dx=n.dx,e.dz=n.dz,e.tx=n.dz*e.dir,e.tz=-n.dx*e.dir,e.bend=n.bend,e.roll=i.s,e.up=i.c,e.inset=i.inset;let s=_v(mh(0,t.speed*t.speed-e.climb*e.climb));e.vx=s*e.tx-n.dx*i.c*e.climb,e.vz=s*e.tz-n.dz*i.c*e.climb,t.x=n.x+n.dx*i.inset,t.z=n.z+n.dz*i.inset,t.y=i.y,t.yaw=rm(e.vx,-e.vz),t.vy=i.s*e.climb,t.vh=0,t.h=t.y,t.top=mh(t.top,t.y)}function wv(t,e){if(t.air||t.y>.5||t.y<-.01||t.bankLock>0||t.deck.axis||t.speed<om)return!1;let n=We(t.x,t.z);if(n>ut||n<-.01)return!1;let i=zn(t.x,t.z),s=wt(i),r=dh(t.yaw),o=-ph(t.yaw),a=-(s.dx*r+s.dz*o);if(a<.012||a>.82)return!1;let l=TE(r*s.dz-o*s.dx)||1;return t.bank={s:i,l:ut*Math.asin(ee((ut-n)/ut,0,1)),dir:l,age:0,climb:ee(t.speed*a,5.5,26),travel:0},t.turn=0,t.lean*=.5,Mv(t),t.i||e(w("\u8D34\u58C1\u75BE\u884C","Wall ride"),"pass"),!0}function Sv(t){let e=t.bank;return new Q(e.dx*e.roll,e.up,e.dz*e.roll)}function am(t,e,n){if(t.bank)return;let i=We(t.x,t.z);if(i>ut)return;let s=Va(t.y)+.24;if(i>s)return;let r=wt(zn(t.x,t.z)),o=dh(t.yaw),a=-ph(t.yaw),l=-(r.dx*o+r.dz*a);if(i<-.01||l>.82){n(t,null,w("\u6B63\u649E\u5916\u5899","Hit the outer wall"));return}let c=s-i+.05;t.x+=r.dx*c,t.z+=r.dz*c,l>0&&(t.yaw=rm(o+r.dx*(l+.17),-a-r.dz*(l+.17)),t.turn*=.16,t.cool<=0&&(t.impact=.22,t.cool=.2,t.spark=new Q(t.x,t.y+.24,t.z),t.impactDir=new Q(r.dx,0,r.dz),e(t.i?"":w("\u6CBF\u5899\u6ED1\u5F00","Glanced off the wall"),"graze",t)))}function Tv(t,e,n,i){let s=t.bank,r=-(n.steer||0)*s.dir,o=n.jump&&t.energy>=.32&&t.jumpLock<=0,a=s.age>.19&&r<-.55;if(o||a||t.speed<34){o&&(t.energy-=.32,t.jumpLock=6,t.takeoff={time:t.clock,x:t.x,y:t.y,z:t.z,dive:!0});let d=o?.7:a?.59:.41;return t.yaw=rm(s.tx*ph(d)+s.dx*dh(d),-s.tz*ph(d)-s.dz*dh(d)),t.x+=s.dx*.34,t.z+=s.dz*.34,t.vy=o?10:ee(t.vy,-7,4),t.releaseTilt=s.dir*Math.asin(s.roll),t.releaseTime=0,t.air=!0,t.bank=null,t.bankLock=.6,t.turn=0,t.i||i(o?w("\u8E6C\u58C1\u8DC3\u51FA","Wall jump"):w("\u8131\u79BB\u5899\u9762","Off the wall"),o?"pad":"land"),!1}s.age+=e;let l=ee((t.speed-36)/9,0,1),c=Ir+1.6+7.6*mh(0,r)+ee((t.speed-45)*.13,0,1.55),u=ee((c-s.l)*2.5,-11,15.3);s.climb=Ys(s.climb,l*u-(1-l)*8,5,e),s.l=ee(s.l+s.climb*e,0,Ir+oh-ut-2.3);let h=e*_v(mh(0,t.speed*t.speed-s.climb*s.climb));return s.s=br(s.s+h*s.dir*(s.bend?Wt/(Wt-s.inset):1),ln),s.travel+=h,Mv(t),s.l<=0&&s.climb<0&&(t.bank=null,t.bankLock=.36,t.turn=0,t.vy=0),!0}var{abs:Ga,min:Cv,max:Wa,sin:Av,cos:Ev,sqrt:gc}=Math,bv=[[1.24,.586,.56,.214,.58],[-1.22,.655,.635,.248,.647],[.89,1.08,.56,.391,.32],[-1.31,1.34,.57,.34,.19],[-.55,.76,.58,.5,.5],[.23,.86,.54,.52,.57],[-.36,1.44,.55,.36,.33],[.4,1.76,.36,.285,.299]];function Xa(t){let e=t.parts??(t.parts=bv.map(()=>({}))),n=ee(t.vh*.016,-.19,.22),i=t.lean+(t.sway||0),s=Ev(i),r=Av(i),o=Ev(n),a=Av(n);for(let l=0;l<e.length;l++){let c=bv[l],u=e[l],h=c[1]*s,d=c[0]*o-h*a,f=o*h+c[0]*a+.095*(1-s)-(t.landing||0)*.05,g=c[1]*r;if(u.x=t.x+d*t.f.x+f*t.u.x+g*t.r.x,u.y=t.y+d*t.f.y+f*t.u.y+g*t.r.y,u.z=t.z+d*t.f.z+f*t.u.z+g*t.r.z,u.f=c[2],u.r=c[3],u.h=c[4],t.bank||t.air&&t.releaseTilt){let x=1-t.u.y**2;u.h=gc(c[4]**2*(1-x)+c[3]**2*x),u.r=gc(c[3]**2*(1-x)+c[4]**2*x)}}return e}function xc(t,e,n,i,s,r){let o=Wa(s-t.y,t.y-r,0),a=e.air?.065:.012;if(o>=t.h-a)return 0;let l=Ga(e.f.x*n+e.f.z*i),c=gc(Wa(0,t.r*t.r+(t.f*t.f-t.r*t.r)*l*l));return Wa(0,(c+.03)*gc(1-(o/t.h)**2)-a)}function lm(t,e,n){t.rollRate=ee((t.rollRate||0)+e*n*10,-13,13),t.stress=ee((t.stress||0)+n,0,1.5),t.impact=Wa(t.impact,Cv(1,n*.94))}function Rv(t,e){t.stress=Wa(0,(t.stress||0)-e*.63),t.sway=t.sway||0,t.rollRate=((t.rollRate||0)-e*t.sway*132)*Math.exp(-e*5.9),t.sway=ee(t.sway+e*t.rollRate,-.85,.85)}function Iv(t,e,n,i,s,r){if(Ga(t.y-e.y)>2.38||Ga(t.x-e.x)>4.4||Ga(t.z-e.z)>4.4)return;let o=Xa(t),a=Xa(e),l=0,c=0,u=0,h=0,d=0,f=0;for(let p of o)for(let v of a){let _=p.x-v.x,y=p.z-v.z,M=Ga(p.y-v.y),A=p.h+v.h-.06;if(M>=A||_*_+y*y>1.75)continue;let E=Math.hypot(_,y),b=E?_/E:1,T=E?y/E:0,S=(xc(p,t,b,T,p.y,p.y)+xc(v,e,b,T,v.y,v.y))*gc(1-(M/A)**2)-E;S>l&&(l=S,c=b,u=T,h=(p.x+v.x)*.5,d=(p.y+v.y)*.5,f=(p.z+v.z)*.5)}if(!l)return;let g=Wa(0,(e.f.x*e.speed-t.f.x*t.speed)*c+(e.f.z*e.speed-t.f.z*t.speed)*u),x=new Q(h,d,f),m=g*.58;for(let[p,v,_]of[[t,1,e],[e,-1,t]]){let y=c*p.r.x+u*p.r.z;p.bank||(p.x+=v*c*(l+.018)*.5,p.z+=v*u*(l+.018)*.5);let M=p.f.x*p.speed+c*v*m,A=p.f.z*p.speed+u*v*m,E=Math.atan2(M*p.r.x+A*p.r.z,M*p.f.x+A*p.f.z);if(p.bank||(p.yaw+=ee(E,-.38,.38)),p.speed=ee(Math.hypot(M,A),s,Cv(r,p.speed+3)),g<2.5||p.bodyLock>0)continue;p.bodyLock=.2;let b=g*(.0125+.012*Ga(y))*(p.air?1.12:1);lm(p,Math.sign(v*y)||v,b),p.spark=x.clone(),p.impactDir=new Q(c*v,0,u*v),p.stress>=1?(p.fall={side:Math.sign(y*v)||v,point:x.clone()},i(p,_,w("\u8F66\u8EAB\u91CD\u649E \xB7 \u5931\u8861\u6454\u8F66","Heavy hit \xB7 Lost balance"))):n(p.i?"":b>.53?w("\u5931\u8861\u3000\xB7\u3000\u7A33\u4F4F\u65B9\u5411","Unsteady \xB7 Ease off steering"):w("\u8F66\u8EAB\u78B0\u649E","Collision"),"bump",p)}}function hn(t){let e=Math.max(.14,.34-t.jumpLock*.088);return t.boost?t.energy>e:!(t.clock<t.boostAfter)&&t.energy>=e+.17}function js(t,e,n,i,s){let r=e?25:n?57:i?45:36,o=e?11.5:n?4.7:i?3.2:2.4;return Math.max(25,r+(Math.max(25,t)-r)*Math.exp(-o*s))}function dn(t,e,n){if(e)return .69;let i=n>0?.43*Math.max(0,1-n/.32):0;return Math.max(1.72,2.42+(45-t)*.048)+i}var fi=[],ft=3.25,AE=6,tn=7;function ns(t,e,n,i,s,r,o="",a=r){let l=n-e,c=s-i,u=(f,g)=>o==="x"?(f-e)/l:o==="z"?(g-i)/c:0;function h(f,g){let x=ee(u(f,g),0,1);return r+(a-r)*x*x*(3-2*x)}let d={code:t,x0:e,x1:n,z0:i,z1:s,h:r,end:a,axis:o,height:h,sample:u,contains:(f,g)=>f>=e-1e-5&&f<=n+1e-5&&g>=i-1e-5&&g<=s+1e-5,up(f,g){let x=ee(u(f,g),0,1),m=6*x*(1-x)*(r-a);return new Q(o==="x"?m/l:0,1,o==="z"?m/c:0).normalize()}};return fi.push(d),d}var vc=ns("BASE",-156,156,-156,156,0);for(let t of[-43,43])ns("LINK",-90,90,t-16,t+16,13),ns("R1",-135,-90,t-16,t+16,0,"x",13),ns("R1",90,135,t-16,t+16,13,"x",0);ns("WEST",-90,-58,-27,27,13);ns("EAST",58,90,-27,27,13);ns("R2",-58,-20,-14,14,13,"x",26);ns("R2",20,58,-14,14,26,"x",13);ns("CROWN",-20,20,-76,76,26);ns("R3",-20,20,76,138,26,"z",0);ns("R3",-20,20,-138,-76,0,"z",26);function EE(t,e,n){let i=vc,s=0;for(let r=1;r<fi.length;r++){let o=fi[r];if(!o.contains(t,e))continue;let a=o.height(t,e);a>s&&a<=n&&(i=o,s=a)}return i}var Lv=t=>t<6.5?0:t<19.5?1:2;function um(t,e,n){for(let i of fi){if(!i.axis||!i.contains(t,e))continue;let s=i.height(t,e)-n;if(s>.6&&s<3.36)return i}return null}function Dv(t,e=[0,150,0,0]){let[n,i,s,r=0]=e;Object.assign(t,{x:n,z:i,yaw:s,y:r,deck:vc,air:!1,vy:0,slide:0,landing:0,distance:0,grind:0,jumpLock:0,stun:0,brakeTime:0,stress:0,sway:0,rollRate:0,bank:null,bankLock:0,releaseTilt:0,releaseTime:0,bodyLock:0,decision:0,top:0,plan:null,climbs:0}),Zs(t)}function Zs(t){let e=t.bank?Sv(t):t.air?new Q(0,1,0):t.deck.up(t.x,t.z);t.p.set(t.x,t.y,t.z),t.u.copy(e);let n=Math.sin(t.yaw),i=-Math.cos(t.yaw);if(t.bank?t.f.set(t.bank.vx,t.vy,t.bank.vz).normalize():t.f.set(n,-(e.x*n+e.z*i)/e.y,i).normalize(),t.air&&t.releaseTilt){let s=ee(t.releaseTime/.34,0,1);t.u.applyAxisAngle(t.f,t.releaseTilt*(1-s*s*(3-2*s)))}t.r.crossVectors(t.f,t.u).normalize()}function Qt(t,e,n,i){return t.district?hh(e,n,i,qa(t,e,n)):EE(e,n,i)}function bE(t){return t.district?t.layout?.depths??Ha:fi}function qa(t,e,n){return t.district&&t.layout?.nearby?t.layout.nearby(e,n):bE(t)}function fm(t,e,n,i){let s=1/0;for(let r of qa(t,e,n)){if(r.solid===!1||r===vc||Math.max(r.end,r.h)<=i+.57||!r.contains(e,n))continue;let o=r.height(e,n);o>i+.57&&(s=Math.min(s,o-1.15))}return s}function CE(t,e,n,i){let s=t.deck,r=t.y,o=Qt(t,t.x,t.z,r+(t.air?.015:.56)),a=o.height(t.x,t.z);!t.air&&a<r-.58&&(t.air=!0,t.vy=ee(t.vy,-7,8)),t.air&&(t.vy-=26*e,t.y+=t.vy*e);for(let l of qa(t,t.x,t.z)){if(l===vc||!l.contains(t.x,t.z))continue;let c=l.height(t.x,t.z),u=l.contains(t.p.x,t.p.z),h=u?l.height(t.p.x,t.p.z):c;if((u&&r>=h-.005||!u&&t.vy<=0&&r>=c-.18)&&c>=t.y&&c>=a&&t.air&&(o=l,a=c,t.vy=Math.min(t.vy,0)),l.solid===!1||l===o&&!t.air)continue;let d=c-3.36;if(r<=h-3.36+.005&&t.y>d&&c>a+.57&&t.air)t.y=Math.max(a,d),t.vy=-Math.abs(t.vy)*.21,t.impact=.34,t.spark=new Q(t.x,c-1.15,t.z),t.cool<=0&&(t.cool=.2,n(t.i?"":w("\u89E6\u78B0\u6865\u5E95","Hit the underside"),"ceiling",t));else if(c>t.y+(t.air?.015:.56)&&t.y>d+.002&&c>a+.56){if(u&&t.air&&r>=h-.005)continue;if(t.air&&t.vy<=0&&!u){t.x=t.p.x,t.z=t.p.z,t.speed*=.97,t.impact=.34,t.spark=new Q(t.x,t.y,t.z),t.cool<=0&&(t.cool=.2,n(t.i?"":w("\u64E6\u8FC7\u5E73\u53F0\u8FB9\u6CBF","Grazed the deck"),"ceiling",t));continue}if(i){i(t,null,w("\u649E\u4E0A\u6865\u6881\u4FA7\u58C1","Hit the bridge"));return}}}t.air&&t.y<=a+.001&&t.vy<=0&&(t.landing=ee(-t.vy/26,0,1),t.air=!1,t.vy=0,t.i||n("","land")),t.air||(t.y=a,t.vy=(a-r)/e,t.deck=o,s!==t.deck&&t.deck.axis&&t.climbs++),t.top=Math.max(t.top,t.y),t.h=t.air?Math.max(0,t.y-a):0,t.vh=t.air?t.vy:0}var Fi=(t,e)=>Math.floor(t/7)+256*Math.floor(e/7);function gh(t,e){let n=t.trail;for(;n.length&&(e-n[0].age>tn||n.length>870);)n.shift();!t.alive&&t.flare&&e-t.deadAt>.43&&(t.flare=null)}function RE(t,e,n){let i=t.trail,s=t.p.clone();s.addScaledVector(t.f,-1.62),s.cap=ee(fm(t,s.x,s.z,s.y)-s.y-.04,0,ft),(t.bank||t.air&&t.releaseTilt)&&(s.normal=t.u.clone()),s.age=e,s.d=t.distance;let r=i.length<2||i[i.length-2].distanceToSquared(s)>1.21;if(r?i.push(s):i[i.length-1]=s,gh(t,e),i.length<2||!n)return;let o=i[i.length-2];if(r){o.rider=t;let a=o.normal||s.normal?8:5.8;for(let l=Math.floor((o.x-a)/7);l<=Math.floor((o.x+a)/7);l++)for(let c=Math.floor((o.z-a)/7);c<=Math.floor((o.z+a)/7);c++){let u=l+256*c,h=n.get(u);h||(h=[],n.set(u,h)),h.push(o)}}o.to=s,o.dx=s.x-o.x,o.dz=s.z-o.z,o.inv=1/(o.dx*o.dx+o.dz*o.dz+1e-6)}var ni=t=>ee(.43+t*.16,.43,1);function Nv(t){t.alive=!1,t.shine=null,t.near=!1,t.grind=0}var Pv=new Q(0,1,0),Uv=new Q,hm=new Q,dm=new Q,Fv=new Q,Ui=new Q,ti=new Q,cm=new zi(Uv,dm,hm),Ov=new zi(hm,dm,Fv);function Bv(t,e,n,i){let s=t.normal||Pv,r=e.normal||Pv;Uv.copy(t).addScaledVector(s,.034),hm.copy(e).addScaledVector(r,.034),dm.copy(t).addScaledVector(s,n),Fv.copy(e).addScaledVector(r,i)}function IE(t,e,n,i,s,r,o,a){if(Math.abs(t.y-n.y)>6)return null;Bv(n,i,s,r);let l=null;for(let c of o)for(let u of[cm,Ov]){u.closestPointToPoint(c,Ui);let h=ti.subVectors(c,Ui).length();if(h<3.1&&e!==t&&(t.near=!0),h<4.5&&(!t.shine||h<t.shine.d)&&(t.shine={d:h,owner:e,at:Ui.clone()}),h>.8)continue;h>1e-5?ti.multiplyScalar(1/h):(u.getNormal(ti),ti.dot(t.f)>0&&ti.negate());let{x:d,y:f,z:g}=ti,x=Math.hypot(d,g),m=x>1e-5?xc(c,t,d/x,g/x,c.y,c.y):0,p=Math.hypot(m*x,f*(c.h-(t.air?.065:.012)))-h;if(p<=a)continue;let v=-ti.dot(t.f)-(t.air?f*t.vy/Math.max(1,t.speed):0);a=p,l={owner:e,y:n.y,impactY:Ui.y,age:n.age,nx:d,ny:f,nz:g,into:v,x:Ui.x,z:Ui.z,depth:a}}return l}function yc(t,e,n,i,s,r){if(!t.alive)return;let o=Xa(t),a=Math.sin(t.yaw),l=-Math.cos(t.yaw),c=e?.trail,u=null,h=0;for(let y=r?r.length:c.length-1;y>0;y--){let M=r?r[y-1]:c[y-1],A=r?M.to:c[y];if(r&&(e=M.rider,c=e.trail,!c.length||M.age<c[0].age||t.previewTime&&t.previewTime-M.age>tn)||(e===t||e===t.simulation)&&t.distance-M.d<5.4||Math.abs(t.x-M.x)>(M.normal||A.normal?7.9:5.6)||Math.abs(t.z-M.z)>(M.normal||A.normal?7.9:5.6))continue;let E=A.x-M.x,b=A.z-M.z,T=E*E+b*b;if(T<1e-7)continue;let S=Math.sqrt(T),R=c[c.length-1].d,k=Math.min(M.cap??ft,ft*ni(R-M.d)),L=Math.min(A.cap??ft,ft*ni(R-A.d));if(M.normal||A.normal){let F=IE(t,e,M,A,k,L,o,h);F&&(h=F.depth,u=F);continue}for(let F of o){let V=F.x-M.x,D=F.z-M.z,I=ee((V*E+D*b)/T,0,1),C=V-I*E,O=D-I*b,H=M.y+(A.y-M.y)*I+.034,J=M.y+(A.y-M.y)*I+k+(L-k)*I;if(F.y-F.h>=J||F.y+F.h<=H||J<H+.04)continue;let le=Math.sqrt(C*C+O*O);if(le<3.1&&e!==t&&(t.near=!0),le<4.5&&(!t.shine||le<t.shine.d)&&(t.shine={d:le,owner:e,at:new Q(M.x+E*I,(J+H)*.5,M.z+b*I)}),le>.8)continue;let ie=-b/S,Ee=E/S;ie*C+Ee*O<0&&(ie=-ie,Ee=-Ee),(I===0&&M===c[0]||I===1&&A===c[c.length-1])&&le>.001&&Math.abs(a*ie+l*Ee)>.535&&(ie=C/le,Ee=O/le);let $=xc(F,t,ie,Ee,H,J)-le;if($<=h)continue;let re=-(a*ie+l*Ee);h=$,u={owner:e,y:H-.034,impactY:ee(F.y,H,J),age:M.age+(A.age-M.age)*I,nx:ie,nz:Ee,into:re,x:M.x+E*I,z:M.z+b*I}}}if(!u)return;e=u.owner;let{nx:d,nz:f,into:g,x,z:m,impactY:p}=u;if(g>.535&&g*t.speed>7.5)return Vv(t,u,s);t.spark=new Q(x,p,m),t.impactDir=new Q(d,u.ny||0,f),t.simulation||(e.flare={at:t.spark.clone(),remaining:.44,power:.9});let _=Math.max(0,g)*1.09;_>0&&(t.bank||(t.yaw=Math.atan2(a+d*_,-l-f*_)),t.turn*=.24,t.speed=Math.max(25,t.speed*Math.sqrt(Math.max(0,1-g*g))*.996)),t.bank||(t.x+=d*(h+.032),t.z+=f*(h+.032)),t.grind=.22,t.near=!0,t.cool<=0&&(t.cool=.093,g>.09&&lm(t,Math.sign(d*t.r.x+f*t.r.z)||1,Math.min(.18,g*.36)),i(t.i?"":w("\u4FA7\u64E6  \xB7  \u6ED1\u79BB","Glanced off"),"graze",t)),Zs(t)}function Vv(t,e,n){let{owner:i,x:s,impactY:r,z:o,nx:a,ny:l,nz:c}=e;t.spark=new Q(s,r,o),t.impactDir=new Q(a,l||0,c),t.simulation||(i.flare={at:t.spark.clone(),remaining:.44,power:2.45}),t.strike={...e,owner:i.i},t.impact=1,n(t,i)}var Pr=new ao,kv=new Q;function PE(t,e){let n=t.wallStart;if(!n||!e)return null;kv.copy(t.p).addScaledVector(t.u,.85),Pr.origin.copy(n),Pr.direction.subVectors(kv,n);let i=Pr.direction.length();if(!i)return null;Pr.direction.multiplyScalar(1/i);let s=i,r=null;for(let o of e){let a=o.rider,l=a.trail,c=o.to;if(!l.length||o.age<l[0].age||t.previewTime&&t.previewTime-o.age>tn||(a===t||a===t.simulation)&&t.distance-o.d<5.4)continue;let u=i+(o.normal||c.normal?ft:0);if(Math.abs(o.x-n.x)>u+Math.abs(o.dx)||Math.abs(o.z-n.z)>u+Math.abs(o.dz)||Math.abs(o.y-n.y)>i+ft+Math.abs(c.y-o.y))continue;let h=l.at(-1).d,d=Math.min(o.cap??ft,ft*ni(h-o.d)),f=Math.min(c.cap??ft,ft*ni(h-c.d));if(!(Math.max(d,f)<.074)){Bv(o,c,d,f);for(let g of[cm,Ov]){if(!Pr.intersectTriangle(g.a,g.b,g.c,!1,Ui))continue;let x=n.distanceTo(Ui);if(x>s)continue;let m=g.getBarycoord(Ui,ti);if(!m)continue;let p=g===cm?m.z:1-m.y;d+(f-d)*p<.074||(g.getNormal(ti),ti.dot(Pr.direction)>0&&ti.negate(),s=x,r={owner:a,x:Ui.x,z:Ui.z,impactY:Ui.y,y:o.y+(c.y-o.y)*p,age:o.age+(c.age-o.age)*p,nx:ti.x,ny:ti.y,nz:ti.z,into:-ti.dot(Pr.direction)})}}}return r}function Hv(t,e,n=0){if(t.bank)return;let i,s=!1;for(let r of qa(t,t.x,t.z))if(!(r===vc||r.solid===!1||!t.air&&(t.deck===r||r.road&&t.deck.road===r.road))&&!(Math.max(r.end,r.h)<t.y+.57||Math.min(r.end,r.h)>t.y+3.89)&&!(t.x<r.x0-2||t.x>r.x1+2||t.z<r.z0-2||t.z>r.z1+2)){i??(i=Xa(t));for(let o of i){if(!r.contains(o.x,o.z))continue;let a=r.height(o.x,o.z),l=o.y+o.h-(a-1.15);if(a<=t.y+.57||l<.001)continue;let c=0,u=0,h=0;if(r.separation?[c,u,h]=r.separation(t.x,t.z,o):t.x<r.x0?(c=-1,h=o.x-r.x0):t.x>r.x1?(c=1,h=r.x1-o.x):t.z<r.z0?(u=-1,h=o.z-r.z0):t.z>r.z1&&(u=1,h=r.z1-o.z),!c&&!u)if(t.air&&l<t.h&&l<.58)t.y-=l+.008,t.vy=Math.min(t.vy,-.4),t.h=Math.max(0,t.h-l-.008);else{let f=r.up(o.x,o.z),g=Math.hypot(f.x,f.z);if(g<.01)continue;c=-f.x/g,u=-f.z/g,h=Math.min(.55,l*f.y/g)}t.cool<=0&&(t.cool=.16,t.spark=new Q(o.x,a-1.15,o.z),t.impactDir=new Q(c,c||u?0:-1,u),t.impact=.22,e(t.i?"":w("\u6865\u6CBF\u64E6\u78B0","Grazed the bridge"),"ceiling",t));let d=t.f.x*c+t.f.z*u;if(d<0){let f=Math.atan2(t.f.x-d*c*1.04,-t.f.z+d*u*1.04);t.yaw+=ee(Math.atan2(Math.sin(f-t.yaw),Math.cos(f-t.yaw)),-.34,.34),t.turn*=.45}t.x+=c*(h+.074),t.z+=u*(h+.074),Zs(t),Xa(t),s=!0}}s&&n<3&&Hv(t,e,n+1)}function pm(t,e,n,i,s){Zs(t);let r=e.grid.get(Fi(t.x,t.z));if(r&&yc(t,null,n,i,s,r),!t.alive)return;if(Zs(t),Hv(t,i),t.district&&!t.bank&&We(t.x,t.z)<=ut){if(am(t,i,s),!t.alive)return;Zs(t)}let o=PE(t,e.grid.get(Fi(t.x,t.z)));o&&(t.p.set(o.x,o.impactY,o.z).addScaledVector(t.u,-.85),t.p.addScaledVector(Pr.direction,-.001),t.x=t.p.x,t.y=t.p.y,t.z=t.p.z,Vv(t,o,s))}function Gv(t,e,n,i){for(let s of t.bikes){if(!s.alive){gh(s,t.time);continue}s.near=!1,s.shine=null;for(let r of t.bikes)s.alive&&r.alive&&s.i<r.i&&Iv(s,r,n,i,25,57);s.alive&&(pm(s,t,e,n,i),s.alive&&RE(s,t.time,t.grid))}}function Js(t,e,n,i,s){if(t.cool=Math.max(0,t.cool-e),t.bodyLock=Math.max(0,t.bodyLock-e),t.bankLock=Math.max(0,t.bankLock-e),t.releaseTilt&&(!t.air||(t.releaseTime+=e)>=.34)&&(t.releaseTilt=0),Rv(t,e),t.flare&&(t.flare.remaining-=e)<=0&&(t.flare=null),t.grind=Math.max(0,t.grind-e),t.landing=Math.max(0,t.landing-e*3),t.impact=Math.max(0,t.impact-2.8*e),t.jumpLock=Math.max(0,t.jumpLock-e),t.braking=!!n.brake,n.jump&&!t.bank&&!t.air&&t.jumpLock===0&&t.energy>=.32){t.jumpLock=AE,t.energy-=.32;let l=t.y>=(t.layout?.base??0)+7&&!t.deck.axis&&Qt(t,t.x+t.f.x*5,t.z+t.f.z*5,t.y+.1).height(t.x+t.f.x*5,t.z+t.f.z*5)<t.y-5;t.vy=l?3.4:15.8,t.takeoff={time:t.clock,x:t.x,y:t.y,z:t.z,dive:l},t.air=!0,t.i||i(l?w("\u98DE\u964D","Dive"):w("\u8DC3\u5347","Jump"),"pad")}t.boost=!t.braking&&n.boost&&t.energy>(t.boost?0:.14),t.energy=ee(t.energy+e*(t.boost?-.34:.088),0,1);let r=n.steer||0;if(t.turn=Ys(t.turn,r,t.turn*r<0?15:10,e),t.brakeTime=t.braking?t.brakeTime+e:0,t.speed=js(t.speed,t.braking,t.boost,n.gas,e),t.bank&&Tv(t,e,n,i)){t.roll+=e*t.speed,t.distance+=e*t.speed,t.lean=Ys(t.lean,0,12,e),Zs(t);return}let o=dn(t.speed,t.air,t.brakeTime);t.yaw+=e*(t.turn*o+t.sway*1.16),t.lean=Ys(t.lean,t.turn*(t.air?.29:.81),9,e);let a=e*t.speed*(t.air?1:Math.sqrt(Math.max(.52,1-t.f.y**2)));if(t.x+=Math.sin(t.yaw)*a,t.z-=Math.cos(t.yaw)*a,t.roll+=e*t.speed,t.distance+=e*t.speed,wv(t,i)){Zs(t);return}if(CE(t,e,i,s),!!t.alive&&(am(t,i,s),!!t.alive&&(Zs(t),!t.district&&!t.air&&um(t.x,t.z,t.y)))){s(t,null,w("\u649E\u4E0A\u5761\u9053\u4FA7\u58C1","Hit the ramp"));return}}var{abs:kr,sin:Mc,cos:zr,hypot:kE,max:wc,min:zE}=Math,Xv=t=>!t.bank&&!t.air&&!t.deck.axis&&!t.deck.road,gs=(t,e)=>kE(t.x-e.x,t.z-e.z),Sc=(t,e)=>(e.x-t.x)*Mc(t.yaw)-(e.z-t.z)*zr(t.yaw),qv=(t,e)=>(e.x-t.x)*zr(t.yaw)+(e.z-t.z)*Mc(t.yaw);function _c(t,e,n,i,s=e){let r=Math.ceil(gs(s,n)/5);for(let o=1;o<=r;o++){let a=s.x+(n.x-s.x)*o/r,l=s.z+(n.z-s.z)*o/r,c=Qt(e,a,l,e.y+.6);if(c.axis||kr(c.height(a,l)-e.y)>.6||fm(e,a,l,e.y)<e.y+3||i(t,e,a,l,e.y)<7)return!1}return!0}function Yv(t,e,n){return(t.autopilot||e!==t.me)&&Xv(e)&&kr(e.y-n.y)<1&&!e.shortcut&&!(e.climb?.lined&&t.time-e.climb.seen<.25)&&!(e.escapeUntil>t.time)&&!(e.yieldUntil>t.time)}function jv(t,e,n,i,s=!1){let r=!1,o=0;for(let a of e){if(a===n||kr(a.y-i.y)>=7||a.bank||a.deck.axis)continue;let l=gs(a,i);l>=145||(o++,(s||l<45||l<95&&Sc(a,i)>0&&zr(a.yaw-i.yaw)>.35)&&(r=!0))}return r&&(t.mode!==1||o>=2)}function LE(t,e,n,i){if(kr(n.turn)>.38||n.braking)return;let s=n.yaw+n.turn*dn(n.speed,!1,0)*.2,r=Mc(s),o=-zr(s),a=ee(n.speed,36,57),l=e.filter(h=>!Yv(t,h,n)||!jv(t,e,h,n)?!1:gs(h,n)>=38||n.speed<41&&hn(h)&&zr(n.yaw-h.yaw)>.84&&kr(qv(n,h))>7);if(!l.length)return;let c=1/0,u;for(let h of[1.15,1.65,2.15,2.75,3.35]){let d={x:n.x+a*h*r,z:n.z+a*h*o,y:n.y};if(We(d.x,d.z)<34||!_c(t,n,d,i))break;for(let f of l){let g=(f.x-d.x)*-o+(f.z-d.z)*r,x=Math.sign(g)||(f.i%2?1:-1),m={x:d.x-x*o*24-r*9,z:d.z+x*r*24-o*9},p=gs(f,m);if(p<9||We(m.x,m.z)<20)continue;let v=Sc(f,m)/p;if(v<-.55)continue;let _=p+26,y=.36*(1-v),M=hn(f)?zE(55,45+wc(0,f.energy-.34)*30/h):45,A=_/M+y,E=h-A;if(E<.24||_/30+y<h-.85)continue;let b=kr(E-.55)+.3*y+h*.1+wc(0,20-kr(g))*.012;b>=c||!_c(t,f,m,i)||!_c(t,f,d,i,m)||(c=b,u={bike:f,trap:{gate:d,entry:m,heading:s,side:x,until:t.time+h+.8}})}}return u}function DE(t,e,n,i,s){if(!Yv(t,e,n)||e.target!==n||t.time>i.until)return!1;if(i.exit)return t.time<i.finish;let{gate:r,heading:o}=i,a=Sc(n,r);return a>5&&zr(n.yaw-o)>.84&&kr(qv(n,r))<12+a*.16&&gs(e,r)/57<a/wc(25,n.speed)+.12&&_c(t,n,r,s)&&_c(t,e,i.cross?r:i.entry,s)}function Zv(t,e,n,i){if(e.length<3||!Xv(n))return;let s=e.find(x=>x.role==="ambush"&&x.task?.trap),r=s?.task.trap;if(!r||!r.cross&&!jv(t,e,s,n,!0)||!DE(t,s,n,r,i)){if(e.filter(m=>gs(m,n)<38).length>=2&&e.some(m=>Sc(n,m)>5&&gs(m,n)<40)||e.some(m=>m.task?.phase==="dropCut"||m.task?.phase==="leap"))return;let x=LE(t,e,n,i);if(!x)return;s=x.bike,r=x.trap}let{gate:o,entry:a,side:l,heading:c}=r,u=gs(s,o),h=Sc(n,o)/wc(25,n.speed);!r.cross&&(gs(s,a)<16||u<30||h<.96)&&(r.cross=!0),r.cross&&!r.exit&&(l*((s.x-o.x)*zr(c)+(s.z-o.z)*Mc(c))<3&&u<15||u<5)&&(r.exit=[s.x+32*Mc(s.yaw),s.z-32*zr(s.yaw)],r.finish=t.time+.35);let d=r.cross?"spring":"post",f=r.exit||(r.cross?[o.x,o.z]:[a.x,a.z]),g=(r.cross?u:gs(s,a)+26)/wc(.1,h-.44);return(s.task?.trap!==r||s.task.phase!==d||r.exit&&s.task.goal!==f)&&(s.decision=0,s.cut=s.counter=s.climb=s.mistake=null),s.target=n,s.role="ambush",s.task={role:s.role,phase:d,goal:f,trap:r,active:!0,boost:g>46,coast:!r.cross&&g<42,slow:!r.cross&&g<32&&s.speed>34},s}var{abs:$e,sin:hi,cos:ii,hypot:Qs,min:Lr,max:Bi,sign:xs}=Math,je=(t,e)=>(e.x-t.x)*hi(t.yaw)-(e.z-t.z)*ii(t.yaw),tt=(t,e)=>(e.x-t.x)*ii(t.yaw)+(e.z-t.z)*hi(t.yaw),qe=(t,e)=>Qs(e.x-t.x,e.z-t.z)+$e(t.y-e.y)*2,_n=(t,e,n)=>[t.x+hi(t.yaw)*e+ii(t.yaw)*n,t.z-ii(t.yaw)*e+hi(t.yaw)*n],_t=t=>ee(t.speed,25,57),bn=t=>!t.air&&!t.bank&&t.energy>=.32&&t.jumpLock<=0,Dr=26,Jv=15.8,$v=2*Jv/Dr;function Oi(t,e,n=0){let i=t.turn*dn(_t(t),t.air,t.brakeTime)*Lr(e*.5,.22),s=_t(t)*e;return _n(t,ii(i)*s,hi(i)*s+n)}function NE(t){let e=$v;for(let n=0;n<3;n++){let[i,s]=Oi(t,e),r=Qt(t,i,s,t.y+.1).height(i,s);e=(t.vy+Math.sqrt(Bi(0,t.vy**2+2*Dr*(t.y-r))))/Dr}return ee(e,0,2.4)}function UE(t,e,n,i){let s=e.target,r=d=>Lr(...n.map(f=>qe(f,d))),o=r(s),l=i.filter(d=>d!==s).map(d=>{let f=r(d),g=n.some(x=>x.task&&x.target===d);return{o:d,distance:f,cost:f+(d.team===s.team?0:12)-(g?25:0)}}).sort((d,f)=>d.cost-f.cost).filter(d=>d.cost<155||i.length===2&&o>100),c=l[0],u=n.length;return c?o<60&&c.distance>105&&qe(s,c.o)>110?[[s,u]]:u===2?[[s,1],[c.o,1]]:u===3?[[s,2],[c.o,1]]:l[1]?.cost<105?[[s,2],[c.o,1],[l[1].o,1]]:c.cost>85||!bn(s)&&!s.air&&bn(c.o)?[[s,3],[c.o,1]]:[[s,2],[c.o,2]]:[[s,u]]}function FE(t,e,n,i,s){if(e===1)return["mark"];if(e===2)return i?["press","drop"]:t.air?["press","catch"]:n.every(o=>je(t,o)<-8)?["left","right"]:["press","cross"];if(e===4&&s)return["press","seal","drop",t.air||bn(t)?"catch":"reserve"];let r=["press","cross",t.air||bn(t)?"catch":"seal"];return i&&(e===4||t.air||bn(t))&&(r[2]="drop"),e===4&&r.push(i&&(bn(t)||t.air)?"catch":r[2]==="seal"?"reserve":"seal"),r}function OE(t,{role:e,o:n,laneSign:i,preferred:s}){let r=je(n,t),o=tt(n,t),a={mark:15,press:-3,cross:27,catch:55,seal:18,reserve:62,drop:35,left:10,right:10}[e],l=e==="left"?-6:e==="right"?6:0,c=Qs(r-a,o-l)+$e(n.y-t.y)*2;if(i){let u=ii(n.yaw-t.yaw),h=r+.5*(_t(t)*u-_t(n));c=Qs(h,o-i*4)+$e(n.y-t.y)*3+24*(1-u)+(o*i<-1.5?46:0),s===t&&(c-=120)}else e==="press"&&(c+=18*(1-ii(n.yaw-t.yaw))+$e(o)*.45);return(e==="cross"||e==="catch")&&(c+=Bi(0,6-r)*.72+$e($e(o)-14)*.3,c+=Bi(0,-je(t,n)-a)*.2,e==="catch"&&!bn(t)&&!t.air&&(c+=10),e==="cross"&&t.air&&(c+=35)),e==="drop"&&(c+=s===t?-170:t.y>n.y+7||t.air&&t.takeoff?.dive?-100:85),(t.bank||t.deck.axis)&&(c+=e==="press"||e==="cross"?24:0),t.target===n&&(c-=12,t.role===e&&(c-=t.task?.until>t.clock?75:i?5:15)),c}function BE(t,e){if(t.bank||t.deck.axis)return;let n=[];for(let r of e){if(r.bank||r.deck.axis||$e(r.y-t.y)>5.5)continue;let o=je(t,r),a=tt(t,r),l=r.target===t&&r.task?.laneSign;if(o<-47||o>(l?15:9)||$e(a)>31||ii(r.yaw-t.yaw)<(l?.5:.73))continue;let c=l&&r.air&&r.task.phase==="vault",u=c||$e(a)<.8?l:xs(a);if(!u)continue;let h=Qs(o,a)-(r.role==="press"&&r.target===t?9:0);n.push({b:r,lane:u,u:o,w:a,rank:h,switching:c})}n.sort((r,o)=>r.rank-o.rank);let i=n.find(r=>!r.switching&&r.u>-24&&$e(r.w)<19);if(!i)return;let s=n.find(r=>r.lane!==i.lane);if(!s&&!t.air&&$e(t.turn)<.16&&$e(i.w)<8&&We(t.x,t.z)>66&&(s=n.find(({b:r,u:o,w:a})=>r!==i.b&&bn(r)&&r.energy>.62&&$e(r.y-t.y)<1&&o<Lr(i.u-8,-7)&&o>-21&&$e(a)>4&&$e(a)<10&&$e(hi(r.yaw-t.yaw))<.22&&a*hi(r.yaw-t.yaw)<.35)),s)return{a:i,partner:s}}function VE(t,e,n){if(!n||n.bank)return;for(let c=n.trail.length-1;c>0;c--){let u=n.trail[c],h=n.trail[c-1];if(t.time-u.age>.72)break;let d=tt(e,u),f=tt(e,h);if(d*f>0||$e(d-f)<.46*Qs(u.x-h.x,u.z-h.z)||d===f)continue;let g=d/(d-f),x=je(e,u)*(1-g)+je(e,h)*g,m=u.y*(1-g)+h.y*g;if(x>2&&x<35&&$e(e.y-m)<2.6)return x/_t(e)}let i=n.yaw-e.yaw,s=hi(i)*_t(n);if($e(s)<_t(n)*.46)return;let r=-tt(e,n)/s;if(r<-.16||r>1.05)return;let a=(je(e,n)+ii(i)*_t(n)*r)/_t(e);if(a<.09||a>1.5||r>a-.065)return;let l=n.air?n.y+n.vy*r-.5*Dr*r*r:n.y;if(!(l-e.y>2.6||l-e.y<-ft))return a}function HE(t,e){if(t.bank||t.air||e.bank||e.deck.axis||e.y-t.y<1||$e(t.turn)>.55)return;let[n,i]=_n(e,4.85,0);if(!e.air&&Qt(e,n,i,e.y+.1).height(n,i)>e.y-5)return;let s=e.air?e.vy:bn(e)?3.4:0,r=(s+Math.sqrt(s*s+2*Dr*(e.y-t.y)))/Dr,o=tt(t,e);if(r<.09||r>1.85||$e(o)<4)return;let a=1/0,l;for(let c of[.28,.43,.58]){let[u,h]=Oi(t,r+c);if(We(u,h)<18||$e(Qt(e,u,h,e.y+.1).height(u,h)-t.y)>1.5)continue;let d=u-e.x,f=h-e.z,g=Qs(d,f),x=(g+1.62)/r;if(x<27||x>57||$e(o)<g*.55)continue;let m=(e.f.x*d+e.f.z*f)/g;if(m<ii(Lr(.45,r*.32)))continue;let p=$e(x-_t(e))+(1-m)*80;p<a&&(a=p,l={goal:[u+d*12/g,h+f*12/g],v:x,jump:!e.air&&bn(e)})}return l}function GE(t,e){if(t.bank||e.bank||t.air||e.air||e.deck.axis||$e(e.y-t.y)>2)return;let n=je(t,e),i=tt(t,e),s=e.yaw-t.yaw;if(n<-12||n>78||$e(i)<9||$e(i)>52||hi(s)*xs(i)>-.16)return;let r=Math.acos(ii(s));if(r<.65)return;let o=dn(_t(e),!1,e.brakeTime),a=_t(e)/o,l=a*(1-ii(s))+_t(e)*.075*$e(hi(s)),c=n+a*$e(hi(s))-_t(t)*(r/o+.075);if(!(c<-15||c>12||$e($e(i)-l-5)>8))return Oi(t,(n+a*$e(hi(s))+18)/_t(t),xs(i)*5)}function WE(t,e,n,i,s){let r=je(e,t),o=tt(e,t),a=r+.3*(_t(t)*ii(e.yaw-t.yaw)-_t(e)),l=ee(12+$e(o)*.38,13,22),c=s?12:ee(4.1+$e(e.turn)*1.6+Bi(0,-r-6)*.18,4.1,8);if(n.laneSign=i,o*i<-1.5&&!s){n.phase="vault",n.goal=_n(e,r+26,i*6),n.jump=bn(t),n.boost=t.air&&r<-8;return}n.phase=s?"peel":i<0?"pincerLeft":"pincerRight",n.goal=Oi(e,ee((r+l)/_t(e),.12,.8),c*i);let u=(s?-8:n.role==="press"?-1.6:2.4)-a;n.boost=!s&&(u>3.5||e.boost&&u>-.5),n.coast=u<-.8,n.slow=u<-5&&t.speed>e.speed-3}function XE(t,e){let n=e.map(a=>t.map(l=>OE(l,a))),i=1/0,s,r=[];function o(a,l,c){if(a===e.length){c<i&&(i=c,s=r.slice());return}for(let u=0;u<t.length;u++)l&1<<u||(r[a]=t[u],o(a+1,l|1<<u,c+n[a][u]))}return o(0,0,0),s}function gm(t,e,n,i,s,r){let o=e.target===n&&e.role===i.role&&e.task;if(o?.until>t.time&&o.phase===r&&ii(o.heading-n.yaw)>.8){Object.assign(i,{goal:o.goal,until:o.until,heading:o.heading,phase:r,meet:o.meet});return}let a=tt(n,e),[l,c]=Oi(n,s),u=Qs(l-e.x,c-e.z),h=ee(14/Bi(u,1),.2,2);i.goal=[l+(l-e.x)*h,c+(c-e.z)*h],i.phase=r,i.meet=t.time+s,i.boost=u>_t(e)*(s-.18),u<26&&$e(a)>3&&s>.15&&(i.until=t.time+ee(u/_t(e)+.13,.24,.65),i.heading=n.yaw)}function Kv(t,e,n,i){let s=NE(n);if(bn(e)&&!e.deck.axis&&$e(e.y-n.y)<6&&s>.48)for(let r=.36;r<Lr(s,.96);r+=.05){let[o,a]=Oi(n,r),l=o-e.x,c=a-e.z,u=Qs(l,c),h=u/_t(e);if(h<.16||h>r-.09||h>.78||We(o,a)<24||(l*e.f.x+c*e.f.z)/u<.965||$e(hi(e.yaw-n.yaw))<.43)continue;let f=n.y+n.vy*r-.5*Dr*r*r,g=e.y+Jv*h-.5*Dr*h*h;if(!(f<e.y+ft||g>f+.9||g+ft<f+.35)){gm(t,e,n,i,r,"leap"),i.jump=!0,i.boost=!1;return}}if(e.air&&e.task?.phase==="leap"&&e.target===n&&e.task.meet>t.time){i.phase="leap",i.goal=e.task.goal,i.meet=e.task.meet;return}gm(t,e,n,i,Bi(.18,s),"landing")}function mm(t,e,n,i){if(n.length>=2&&e.air){let g=n.find(x=>x.role==="catch");if(g){let x=m=>{let p={role:"catch"};return Kv(t,m,e,p),!m.bank&&p.phase==="leap"&&qe(m,e)<145&&We(...p.goal)>12};if(!x(g.b)){let m=n.find(p=>(p.role==="press"||p.role==="seal")&&x(p.b));m&&([g.b,m.b]=[m.b,g.b])}}}let s=g=>n.find(x=>x.role===g)?.b,r=s("catch")||s("drop"),o=s("press"),l=(o&&o.role==="press"&&o.target===e&&$e(tt(e,o))<1.6?o.task?.wing:xs(o&&tt(e,o)))||1,c=s("cross")||s("drop"),u=(i||n.length>=3)&&!e.air?VE(t,e,i||c):void 0,h=n.length>=3&&n.some(({b:g})=>qe(e,g)<20&&ii(e.yaw-g.yaw)>.8),d=r&&qe(r,e)<110&&je(e,r)>10,f=.7;if(c){let g=je(e,c),x=tt(e,c);f=ee(Bi(g/_t(e),$e(x)/_t(c)+.28),.25,1.65),c.target===e&&c.task?.phase==="cut"&&c.task.until>t.time&&(f=Bi(.08,c.task.meet-t.time))}for(let{b:g,role:x,rescue:m,laneSign:p,preferred:v,lowCut:_}of n){let y=g.target===e&&g.role===x&&g.task,M=je(e,g),A=tt(e,g),E=qe(g,e),b={role:x,phase:"approach",wing:l,boost:!1,coast:!1,slow:!1},T=h&&(x==="press"||x==="seal")&&GE(e,g);if(x==="break")b.phase="escape",b.helper=m.helper.i,b.goal=m.exit,b.boost=!0;else if(x==="relief")b.phase=m.phase,b.protect=m.rider.i,b.goal=m.goal,b.boost=M<10&&m.distance>14;else if(_&&g===v)b.phase="dropCut",b.goal=_.goal,b.jump=_.jump,b.boost=_.v>47,b.coast=_.v<39,b.slow=g.speed>_.v+4;else if(p&&g===v)WE(g,e,b,p,u<.68);else if(T)b.phase="merge",b.goal=T;else if(x==="press")b.phase="shadow",b.goal=Oi(e,ee((M+14)/_t(e),.2,.68),l*3.8),b.boost=M<-7||e.boost&&M<0,b.coast=M>-2||g.speed>e.speed+4&&M>-6,b.slow=M>1&&g.speed>e.speed-2;else if(x==="cross"||x==="mark"){let S=x==="cross"&&r&&!d&&bn(e);b.since=y?.since??t.time;let R=S&&t.time-b.since<.55&&M<24,k=xs(A)||-l;if(!R&&(y?.phase==="cut"&&y.until>t.time||M>5&&$e(A)<65&&M>$e(A)*.45&&E<95)){let L=x==="cross"?f:ee(Bi(M/_t(e),$e(A)/_t(g)+.23),.25,1.5);gm(t,g,e,b,L,"cut")}else b.phase=R?"wait":"overtake",b.goal=Oi(e,ee((M+40)/_t(e),.6,2),k*(x==="mark"?5:10)),b.boost=M<12,b.coast=R&&M>14}else if(x==="catch")if(e.air)Kv(t,g,e,b);else if(u&&n.length===4&&bn(e)&&bn(g)&&M>4&&$e(A)>5){let S=u+.32;b.phase="cover",b.crossing=u,b.goal=Oi(e,S,xs(A)*ee(($e(A)-_t(g)*Bi(0,u-.32))*.45,3,14)),b.boost=M<_t(e)*S-16,b.coast=M>_t(e)*S}else{let S=f+$v-.4;b.phase="cover",b.goal=Oi(e,S,(xs(A)||-l)*ee(10+M-_t(e)*S,8,24)),b.boost=M<_t(e)*S-28,b.coast=M>_t(e)*S-10}else if(x==="seal"||x==="reserve"){let S=x==="reserve";b.phase=S?"backstop":"squeeze",b.goal=Oi(e,S?1.55:.65,S?l*12:-l*6),b.boost=M<(S?32:4),b.coast=!S&&M>12}b.active=!!b.goal&&E<145&&!e.bank&&!g.bank&&!g.deck.axis&&($e(g.y-e.y)<7||b.phase==="dropCut")&&We(...b.goal)>12,(g.target!==e||g.role!==x||g.task?.phase!==b.phase||g.task?.active!==b.active)&&(g.decision=0,g.counter=null,g.cut=null),g.target=e,g.role=x,g.task=b}}function qE(t,e,n,i){if(t.mode!==0)return;let s=a=>!a.bank&&!a.air&&!a.deck.axis&&!a.deck.road,r=1/0,o;for(let a of n){if(!s(a))continue;let l=a===t.me&&(!t.autopilot||t.mapPilot),c=[],u=[];for(let f of i){if(!s(f)||$e(f.y-a.y)>2||qe(a,f)>38)continue;let g=tt(a,f),x=je(a,f);x<-4&&je(f,a)>4&&$e(tt(f,a))<14&&a.f.dot(f.f)>.7&&c.push(f),$e(x)<15&&$e(g)>3&&$e(g)<26&&hi(f.yaw-a.yaw)*xs(g)<-.15&&a.f.dot(f.f)>0&&u.push(f)}let h=u.some(f=>tt(a,f)*tt(a,u[0])<0),d=!bn(a)||a.stress>.28;if(!(!h&&c.length<2&&!(c.length&&(l||d)&&qe(a,c[0])<(l?38:25)))){for(let f of n)if(!(f===a||f===t.me&&!t.autopilot||!s(f)||$e(f.y-a.y)>2||qe(f,a)>75||f.escapeUntil>t.time))for(let g of h?u:c){let x=tt(a,g),m=xs(tt(a,f))||xs(x)||1;if(h&&m*x<0)continue;let p=ee(qe(f,g)/_t(f),.38,.85),[v,_]=Oi(g,p+.16),y=Bi(4.5,m*tt(a,{x:v,z:_})-5),M=Lr(je(a,{x:v,z:_}),_t(a)*p-(h?0:7)),A=_n(a,M,m*y),E=_n(a,38,-m*(h?4:13));if(We(...A)<14||We(...E)<14)continue;let b=Qs(A[0]-f.x,A[1]-f.z),T=je(f,{x:A[0],z:A[1]})/Bi(b,1);if(b>68||T<-.45)continue;let S=b+(1-T)*18+qe(a,g)*.5+(x*m<0?24:0)-(l?120:0)-(d?12:0)-(h||c.length>1?18:0)-(f.task?.protect===a.i&&f.target===g?20:0);S>=r||(r=S,o={rider:a,helper:f,o:g,goal:A,exit:E,distance:b,phase:h?"screen":"rescue"})}}}return o}function Qv(t,e,n,i,s){if(!t.district||n.length<2)return!1;let r=qE(t,e,n,i);if(r){let{rider:d,helper:f,o:g}=r;if(mm(t,g,[{role:"break",b:d,rescue:r},{role:"relief",b:f,rescue:r}]),n=n.filter(x=>x!==d&&x!==f),!n.length)return!0;if(d===t.me&&(!t.autopilot||t.mapPilot)&&i.length>1&&(i=i.filter(x=>x!==g),e.target===g&&(e.target=i.reduce((x,m)=>{let p=v=>Lr(...n.map(_=>qe(_,v)));return p(x)<=p(m)?x:m}))),n.length===1)return mm(t,e.target,[{role:"mark",b:n[0]}]),!0}let o=Lr(...n.map(d=>qe(d,e.target)));if(!r&&o>(n.some(d=>d.task)?185:155)&&i.length>2)return!1;let a=!r&&!e.runner&&Zv(t,n,e.target,s);a&&(n=n.filter(d=>d!==a));let l=UE(t,e,n,i),c=new Set(n),u=l.flatMap(([d,f])=>{let g=f>1&&n.find(v=>c.has(v)&&(v.y-d.y>7||v.air&&v.task?.phase==="dropCut"&&v.target===d)&&qe(v,d)<115&&!v.bank),x;if(f===4){for(let v of n)if(!(v.y-d.y<7&&!(v.air&&v.task?.phase==="dropCut"&&v.target===d))&&!(qe(d,v)>=145)&&(x=HE(d,v),x)){g=v;break}}let m=f>=3&&f===n.length&&BE(d,n),p=a&&d===e.target&&f===2&&n.every(v=>$e(v.y-d.y)<1)?["press",g?"drop":bn(d)?"catch":"seal"]:a&&d===e.target&&f===3?["press","seal",g?"drop":bn(d)?"catch":"reserve"]:FE(d,f,n,g,x);return f===3&&m?.partner&&!d.air&&!g&&!a&&p.includes("catch")&&!n.some(v=>je(d,v)>10&&qe(d,v)<85)&&(p[2]="seal"),p.includes("drop")&&c.delete(g),p.map(v=>x&&v==="drop"?{role:v,o:d,preferred:g,lowCut:x}:m&&p.includes("seal")&&v==="press"?{role:v,o:d,laneSign:m.a.lane,preferred:m.a.b}:m?.partner&&v==="seal"?{role:v,o:d,laneSign:-m.a.lane,preferred:m.partner.b}:{role:v,o:d})}),h=XE(n,u);u.forEach((d,f)=>d.b=h[f]);for(let[d]of l)mm(t,d,u.filter(f=>f.o===d),d===e.target?a:null);return!0}var{abs:xh,cos:vm,sin:ym,max:e1,min:xm}=Math,nn=.05,t1=21;function Ya(t,e=!1){let n=[],i=[t.turn,0,-1,1,-.65,.65].map((s,r)=>({steer:s,primary:r<2}));if(e){i.push({steer:-.4},{steer:.4}),t.air||i.push({steer:-1,delay:5},{steer:1,delay:5}),t.energy>.14&&i.push({steer:0,sprint:!0,primary:!0});let s=e1(t.jumpLock,(.32-t.energy)/.088,0);!t.air&&s<.86&&i.push({steer:0,launch:s})}for(let{steer:s,sprint:r,launch:o,primary:a,delay:l}of i){let c=t.x,u=t.z,h=t.yaw,d=t.speed,f=t.turn,g=[];g.primary=a,g.jump=o!=null;let x=t.y,m=t.vy,p=t.air;for(let v=1;v<=t1;v++){o!=null&&!p&&v*nn>o&&(m=15.8,p=!0);let _=!p&&xh(s)===.65&&v<=4;d=js(d,_,r?v*nn*.34<t.energy:o==null&&t.boost&&v<10,!0,nn);let y=v<=l?t.turn:s;f+=(y-f)*(f*y<0?.53:.39),h+=f*dn(d,p,_?v*nn:0)*nn;let M=ym(h),A=-vm(h);if(c+=M*nn*d,u+=A*nn*d,p){let E=Qt(t,c,u,x+.02).height(c,u);x+=m*nn-13*nn*nn,m-=26*nn,x<=E&&m<0&&(x=E,p=!1)}g.push({x:c+M*1.25,z:u+A*1.25,dx:M,dz:A,height:x})}n.push(g)}return n}function ja(t,e,n,i){let s=t.x,r=t.z,o=t.yaw,a=t.turn,l=t.speed,c=s-1.62*ym(o),u=r+1.62*vm(o),h=0,d=0;for(let f=0;f<15;f++){let g=e.hook?(f+1)*nn>=e.hook&&(f+1)*nn<e.hook+.13:e.brake&&f<4;l=js(l,g,e.boost,e.gas,nn);let x=e.hook?(f+1)*nn<e.hook?e.steer:(f+1)*nn<2*e.hook+.06?-e.steer:0:f<9?e.steer:0;a+=(x-a)*(a*x<0?.53:.39),o+=a*dn(l,!1,g?(f+1)*nn:0)*nn;let m=ym(o),p=-vm(o);s+=m*nn*l,r+=p*nn*l;let v=s-1.62*m,_=r-1.62*p;i&&i.line.push({x:s,z:r,ex:v,ez:_,fx:s+1.25*m,fz:r+1.25*p});let y=v-c,M=_-u,A=1/(y*y+M*M);for(let E=0;E<n.length;E++){if(d>>E&1)continue;let b=n[E];for(let T=f+1;T<t1;T++){let S=b[T],R=S.x-c,k=S.z-u;if(xh(R)>4.4||xh(k)>4.4)continue;let L=e1(0,xm(1,(R*y+k*M)*A));if((R-L*y)**2+(k-L*M)**2>1.82)continue;let F=xh(m*S.dz-p*S.dx);if(F<(i?.56:.48)||i&&(S.height>t.y+ft*ni((T-f)*l*nn)-.1||S.height<t.y-1.6))continue;let V=(1.31-T*.04)*(E===0?1.7:1)*xm(1,F*1.28)*(T-f<6?1.3:1);h+=V,i&&(i.cover[E]=V*(T-f<=4?1.65:1),(E===0||E===1)&&(i.first=xm(i.first,(T+1)*nn))),d|=1<<E;break}}c=v,u=_}return h}var{abs:Gn,cos:yh,sin:n1,atan2:YE,min:Tc,max:Za,sign:_m}=Math;function jE(t,[e,n]){let i=e-t.x,s=n-t.z;return YE(i*yh(t.yaw)+s*n1(t.yaw),i*n1(t.yaw)-s*yh(t.yaw))}function ZE(t,e,n){let i=tt(n,t),s=tt(n,e),r=_m(i)||-_m(s)||(t.i<e.i?-1:1),o=i*s>0&&(Gn(i)>Gn(s)||Gn(i)===Gn(s)&&t.i>e.i);return r*(o?10:5.6)}function KE(t,e,n){let i=t.task,s=je(n,t),r=tt(n,t),o=ZE(t,e,n);if(s>15||Gn(r)>50||yh(n.yaw-t.yaw)<.42||t.air||t.deck.axis)return;let a=s+ee(15+Gn(r)*.55,17,40),l=_n(n,a,o+n.turn*ee(a*.27,0,9));We(...l)<15||(i.goal=l,i.active=!0,i.boost=s<10&&(s<2||yh(t.yaw-n.yaw)>.86),i.coast=i.slow=!1,i.phase=n.air&&t.role==="catch"?"stageLanding":o<0?"pincerLeft":"pincerRight",i.until=0)}function i1(t,e){for(let n=0;n<t.length;n++){let i=t[n],s=e[n];if((i.x-s.x)**2+(i.z-s.z)**2<3.2**2)return!0;for(let r=0;r<n;r++)if((i.fx-e[r].ex)**2+(i.fz-e[r].ez)**2<2.1**2||(s.fx-t[r].ex)**2+(s.fz-t[r].ez)**2<2.1**2)return!0}return!1}function s1(t,e,n,i,s,r){let o=!t.i&&!i.autopilot,a=t.task,l=jE(t,a.goal),c=o?{steer:t.turn,boost:t.boost,brake:t.braking,gas:!0}:{steer:ee(l*1.94-t.turn*.16,-1,1),gas:!a.coast,brake:!!a.slow,boost:a.boost&&Gn(l)<.8&&hn(t)},u=i.bikes.filter(f=>f.alive&&f!==t&&f!==e&&Gn(f.x-t.x)<72&&Gn(f.z-t.z)<72),h=[];function d(f,g=!1){let x={k:f,line:[],cover:Array(s.length).fill(0),first:1/0,defaultLine:g};ja(t,f,s,x);let m=o?{cost:0,at:1/0}:r(t,i,f,u);m.at!==1/0||m.cost>10||(x.cost=m.cost*.38+Gn(f.steer-c.steer)*.74+Gn(f.steer-t.turn)*.2+(f.brake?.28:0),h.push(x))}if(d(c,!0),o)return h;for(let f of[-1,-.72,-.4,0,.4,.72,1])d({steer:f,gas:!0,boost:c.boost}),Gn(f)>.5&&t.speed>33&&t.brakeTime<.14&&!(t.releaseUntil>i.time)&&d({steer:f,gas:!0,brake:!0});return h}function vh(t,e,n,i){if(!t.i&&!e.autopilot)return;let s=t.task;s.phase=i,s.until=0,s.drive=n.k,s.expires=e.time+.105,s.goal=[n.line[8].x,n.line[8].z],t.decision=0,t.counter=null}function JE(t,e,n,i){let s=We(i.x,i.z);if(s>46||i.deck.axis||Math.max(qe(e,i),qe(n,i))>185)return!1;let r=wt(zn(i.x,i.z)),o=i.f.x*r.dz-i.f.z*r.dx;if(!i.bank&&Gn(o)<.55)return!1;let a=x=>je(i,x)-.5*We(x.x,x.z)+(x.bank?120:0)-(x.innerUntil>t.time?65:0),l=a(e)<a(n)?e:n;if(l.air||l.bank||l.deck.axis||l.y>1||l.task.jump||!l.i&&!t.autopilot||We(l.x,l.z)>110)return!1;let u=_m(o),h=ee(28+qe(l,i)*.38,34,81),d=wt(zn(l.x,l.z)+u*h),f=ee(s+20,26,54),g=l.task;return l.innerUntil=t.time+.85,g.goal=[d.x+d.dx*f,d.z+d.dz*f],g.active=!0,g.phase="insideLine",g.coast=g.slow=!1,g.boost=je(i,l)<5,!0}function $E(t,e,n,i,s){if(e.task.pair=n.task.pair=!0,JE(t,e,n,i)||i.bank||i.deck.axis||e.bank||n.bank||e.deck.axis||n.deck.axis||e.deck.road||n.deck.road||e.role==="drop"||n.role==="drop")return;let r=qe(e,i),o=qe(n,i);if(Tc(r,o)>145||Gn(e.y-n.y)>4||!i.air&&Za(Gn(e.y-i.y),Gn(n.y-i.y))>2)return;for(let[y,M]of[[e,n],[n,e]])y.task.phase!=="leap"&&qe(y,i)<120&&KE(y,M,i);if(e.air||n.air||!e.task.active||!n.task.active||e.task.jump||n.task.jump||Tc(r,o)>46||Za(r,o)>89)return;let a=qe(e,n)<35;if(!a&&Za(je(i,e),je(i,n))<3)return;let l=Ya(i,!0),c=s1(e,n,i,t,l,s),u=s1(n,e,i,t,l,s),h=l.some(y=>y.jump);if(!c.length||!u.length)return;let d=a&&(!c[0].defaultLine||!u[0].defaultLine||i1(c[0].line,u[0].line)),f=d?-1/0:1.75,g;for(let y of c)for(let M of u){let A=-y.cost-M.cost,E=1/0;for(let T=0;T<l.length;T++){let S=Za(y.cover[T],M.cover[T]);E=Tc(E,S),A+=S*(l[T].primary?1.6:l[T].jump?2:.53)}E>0&&(A+=5+E*4);let b=Tc(y.first,M.first);b<1/0&&(A+=h?Za(0,.59-b)*7:1),h&&Za(y.first,M.first)<1/0&&(A-=5),!(b===1/0&&!d)&&(A<=f||i1(y.line,M.line)||(f=A,g=[y,M]))}if(!g)return;let[x,m]=g;if((e.i&&n.i||t.autopilot)&&(e.task.mate=n.i,n.task.mate=e.i),Tc(x.first,m.first)===1/0){d&&(vh(e,t,x,x.defaultLine?e.task.phase:"yield"),vh(n,t,m,m.defaultLine?n.task.phase:"yield"));return}let p=x.first<=m.first,v=h?"guardJump":"guardTurn",_=i.air?"landing":"pairCut";vh(e,t,x,p?_:v),vh(n,t,m,p?v:_)}function _h(t,e,n){e=e.filter(i=>i.task&&i.role!=="break"&&i.role!=="relief"&&i.role!=="ambush");for(let i of e){let s=e.filter(r=>r.target===i.target);s.length===2&&s[0]===i&&$E(t,i,s[1],i.target,n)}}var{abs:Ac,sign:Mh,max:QE}=Math,e3=new Set(["cut","spring","dropCut","pairCut","leap","landing"]);function r1(t,e,n){let i=t.me,s=i.target,r=t.guide?.target===s?t.guide:null,o=O=>qe(O,s)+(O.role==="break"?100:0)-(O===r?.mate?28:0),a=e.reduce((O,H)=>o(O)<=o(H)?O:H),l=je(s,i),c=tt(s,i),u=qe(i,s),d=u<60&&Ac(c)>3&&l<6?Mh(c):r?.mate===a&&r.flank||-Mh(tt(s,a))||Mh(c)||1,f=mc(i,s),g=!f.cue&&Ac(s.y-i.y)<7&&!s.bank&&!i.bank&&!i.deck.axis&&!s.deck.axis,x=g&&u<95&&qe(a,s)<95&&Ac(a.y-i.y)<6;x&&e.length===1&&!a.shortcut&&["mark","hunt","left","right"].includes(a.role)&&(i.task={active:!0,goal:_n(s,18,d*7)},a.task??(a.task={role:a.role,phase:"approach"}),_h(t,[i,a],n),i.task=null);let m=!e.some(O=>O.task?.active&&e3.has(O.task.phase)),p=Ac(c)<17&&l>9+Ac(c)*.55&&l<38&&Math.cos(i.yaw-s.yaw)>.62&&qe(a,s)<55,v=r?.mate===a&&r.until>t.time,_=x&&!i.air&&!s.air&&m&&(v||p&&!(r?.reset>t.time)),y=_?v?r.until:t.time+.48:0,M=_?v?r.lane:-(Mh(c)||d)*13:d*8,A=_?l+12:QE(l+18,ee(u*.55,20,60)),[E,b]=_n(s,A,M),T=g&&u<145&&We(E,b)>12,S=T?mc(i,{x:E,z:b,y:i.y}):f,R=_&&T?y+.75:r?.reset,k=!T||!x?"join":_?"cut":!m||R>t.time||l>30?"hold":"flank",L=S.angle-i.turn*(i.air?.17:.58),F=Math.abs(L)<.23?0:Math.sign(L),V=!F&&!f.cue&&(k==="flank"?l<13:k==="join"&&u>50)&&hn(i),D={steer:F,gas:k!=="hold"||l<0,boost:V},I={mate:a,target:s,flank:d,lane:M,until:T?y:0,reset:R,phase:k,key:D,cue:f.cue,reverse:Math.abs(S.angle)>2.45};if(!i.air&&!i.bank&&!i.deck.axis){let O=t.bikes.filter(J=>J.alive&&J!==i&&qe(J,i)<72),H=n(i,t,D,O);if(H.at<=.64){let J=[0,-1,1].map(ie=>({steer:ie,gas:!1}));if(H.wall&&i.jumpLock<=0&&i.energy>=.32&&H.at>=.22){let ie={steer:F,gas:!0,jump:!0};k==="join"?J.push(ie):J.unshift(ie)}let le=J.find(ie=>n(i,t,ie,O).at===1/0);I.phase=le?"avoid":"danger",I.key=le,I.until=0}}let C=O=>["join","hold","flank"].includes(O);return r?.mate===a&&r.keep>t.time&&C(r.phase)&&C(I.phase)&&!I.cue&&!r.cue&&r.key.steer===I.key.steer?(I.message=r.message,I.keep=r.keep):(I.message=t3(I),I.keep=t.time+.38),I}function t3(t){if(t.message)return t.message;let{phase:e,key:n,cue:i,reverse:s}=t;if(!n)return w("\u5148\u907F\u9669","Find an exit");let r=n.steer<0?"\u2196":n.steer>0?"\u2197":"\u2191";if(e==="avoid")return r+" "+(n.jump?w("\u8DC3\u5899","Vault"):w("\u907F\u8BA9","Dodge"));if(s)return(n.steer<0?"\u21B6 ":"\u21B7 ")+w("\u6389\u5934","Turn back");let o=i||{join:w("\u9760\u8FD1\u76EE\u6807","Close in"),flank:w("\u4FA7\u7FFC\u8DDF\u8FDB","Flank"),hold:w("\u5B88\u4F4F\u4FA7\u8DEF","Hold flank"),cut:w("\u6A2A\u5207\u5C01\u8DEF","Cut across")}[e];return r+" "+o}function o1(t){let e=t.guide;return e&&!t.mapPilot&&e.target===es(t)&&e.mate.alive&&e.mate.target===e.target?e.message:""}var n3={regular:.18,elite:.06},i3={regular:.26,elite:.13};function Mm(t,e){return e.mode===0&&e.district&&!e.archived&&!e.broadcast&&!e.replay&&e.autopilot===!1&&!e.mapPilot&&!t.simulation&&e.mistakes!==!1&&t.target===e.me&&e.me.alive&&t.team!==e.me.team}function s3(t,e){let n=e.mistakeTrials=(e.mistakeTrials??0)+1;return Ao(Math.imul(t.seed,2654435761)^Math.imul(e.i+1,2246822507)^Math.imul(n,3266489909))}function r3(t,e,n){return e==="turn"?{...t,steer:n*.85+t.steer*.15}:{...t,gas:!1,boost:!1}}function a1(t,e,n,i,s,r){if(!e.district||e.replay||t.simulation||e.mistakes===!1||!t.i&&!e.autopilot)return n;let o=e.time,a=t.target,l=t.mistake?.until>o?t.mistake:null,c=!l&&(o<.8||o<t.nextTrial||o<t.squad.recoverUntil),u=a?.alive&&Mm(t,e);if(c&&(!u||t.elite))return n;if(!a?.alive||t.air||t.bank||t.deck.axis||t.deck.road||t.speed<32||n.jump||n.brake||n.hook||n.bend||t.escapeUntil>o||t.regroupUntil>o||t.yieldUntil>o||i.at!==1/0||i.cost>4||We(t.x,t.z)<38||(a.x-t.x)**2+(a.z-t.z)**2>50**2||Math.abs(t.y-a.y)>7||l&&(a.i!==l.target||l.manual&&!u))return l&&(t.mistake=null),n;let h=n.steer-t.turn,d=n;if(u&&!t.elite&&!l&&Math.abs(h)>.25){let p={...n,steer:t.turn+h*.48},v=r(t,e,p,s);v.at===1/0&&v.cost<=4&&(d=p)}if(c)return d;let f=l?.kind??(Math.abs(h)>.43?"turn":"coast"),g=l?.turn??t.turn;if(f==="coast"&&(t.boost||!l&&!n.gas))return d;let x=r3(n,f,g),m=r(t,e,x,s);if(m.at!==1/0||m.cost>4)return l?t.mistake=null:t.nextTrial=o+.2,d;if(!l){let p=s3(e,t),v=u?i3:n3,_=t.elite?v.elite:v.regular;if(t.nextTrial=o+1.6,p()>=_)return d;let y=(f==="turn"?.26:.4)+.12*p();t.mistake={manual:u,kind:f,turn:g,since:o,until:o+y*(t.elite?.72:1),target:a.i},t.nextTrial=o+6,t.squad.recoverUntil=o+1.2}return x}var Mi=Y,Nt=(t,e,n)=>Math.max(e,Math.min(t,n)),er=(t,e)=>(t%e+e)%e,tr=(t,e,n,i)=>t+(e-t)*(1-Math.exp(-n*i)),c1=Math.PI*2,Ja=15,Nr=156,Sm=2,o3=new Mi(0,1,0),a3=[[0,0,180],[0,0,73],[0,0,-80],[25,3,-170],[117,15,-237],[234,26,-234],[319,34,-164],[336,32,-60],[267,34,8],[143,38,12],[0,34,0],[-132,24,16],[-238,15,104],[-246,6,210],[-174,1,279],[-92,-3,255],[-83,-5,166],[-139,-5,63],[-205,3,-62],[-200,16,-172],[-287,31,-218],[-393,42,-153],[-410,49,-6],[-349,54,149],[-360,59,277],[-305,62,381],[-173,58,427],[-32,44,378],[2,21,293]],wh=new Ql(a3.map(t=>new Mi(...t)),!0);wh.arcLengthDivisions=6e3;wh.updateArcLengths();var Ln=wh.getLength(),Ka=Math.round(Ln/2),wm=Ln/Ka,Ec=t=>wh.getPointAt(er(t,Ka)/Ka),l1=Array.from({length:Ka},(t,e)=>{let n=Ec(e),i=Ec(e+1).sub(Ec(e-1)).normalize(),s=i.clone().cross(o3).normalize(),r=Ec(e+5).add(Ec(e-5)).addScaledVector(n,-2).dot(s)/(25*wm*wm),o=Nt(r*17,-.26,.26);return s.applyAxisAngle(i,o),{p:n,f:i,r:s,u:s.clone().cross(i).normalize(),k:r}});function Sh(t){let e=er(t,Ln)/wm,n=Math.floor(e)%Ka,i=l1[n],s=l1[(n+1)%Ka];return e%=1,{p:i.p.clone().lerp(s.p,e),f:i.f.clone().lerp(s.f,e).normalize(),r:i.r.clone().lerp(s.r,e).normalize(),u:i.u.clone().lerp(s.u,e).normalize(),k:i.k+(s.k-i.k)*e}}var u1=(t,e=0,n=0,i=0)=>t.p.clone().addScaledVector(t.r,e).addScaledVector(t.u,n).addScaledVector(t.f,i),l3=Array.from({length:15},(t,e)=>({s:64+Ln*e/15,x:[0,7,-6,-8,5,8,0,-7,7,-5,0,6,-6,5,-4][e],jump:e==3||e==10}));function Tm(t){return l3[er(Math.round((er(t,Ln)-64)*15/Ln),15)]}var bc=[],Am=3.25,c3=6,Em=13;function is(t,e,n,i,s,r,o="",a=r){let l=n-e,c=s-i,u=(f,g)=>o==="x"?(f-e)/l:o==="z"?(g-i)/c:0;function h(f,g){let x=Nt(u(f,g),0,1);return r+(a-r)*x*x*(3-2*x)}let d={code:t,x0:e,x1:n,z0:i,z1:s,h:r,end:a,axis:o,height:h,sample:u,contains:(f,g)=>f>=e-1e-5&&f<=n+1e-5&&g>=i-1e-5&&g<=s+1e-5,up(f,g){let x=Nt(u(f,g),0,1),m=6*x*(1-x)*(r-a);return new Mi(o==="x"?m/l:0,1,o==="z"?m/c:0).normalize()}};return bc.push(d),d}var f1=is("BASE",-Nr,Nr,-Nr,Nr,0);for(let t of[-43,43])is("LINK",-90,90,t-16,t+16,13),is("R1",-135,-90,t-16,t+16,0,"x",13),is("R1",90,135,t-16,t+16,13,"x",0);is("WEST",-90,-58,-27,27,13);is("EAST",58,90,-27,27,13);is("R2",-58,-20,-14,14,13,"x",26);is("R2",20,58,-14,14,26,"x",13);is("CROWN",-20,20,-76,76,26);is("R3",-20,20,76,138,26,"z",0);is("R3",-20,20,-138,-76,0,"z",26);function Cc(t,e,n){let i=f1,s=0;for(let r=1;r<bc.length;r++){let o=bc[r];if(!o.contains(t,e))continue;let a=o.height(t,e);a>s&&a<=n&&(i=o,s=a)}return i}function bm(t,e,n){for(let i of bc){if(!i.axis||!i.contains(t,e))continue;let s=i.height(t,e)-n;if(s>.6&&s<3.36)return i}return null}function h1(t,e=[0,150,0,0]){let[n,i,s,r=0]=e;Object.assign(t,{x:n,z:i,yaw:s,y:r,deck:f1,air:!1,vy:0,slide:0,landing:0,distance:0,grind:0,jumpLock:0,stun:0,decision:0,top:0,plan:null,climbs:0}),Rc(t)}function Rc(t){let e=t.air?new Mi(0,1,0):t.deck.up(t.x,t.z);t.p.set(t.x,t.y,t.z),t.u.copy(e);let n=Math.sin(t.yaw),i=-Math.cos(t.yaw);t.f.set(n,-(e.x*n+e.z*i)/e.y,i).normalize(),t.r.crossVectors(t.f,t.u).normalize()}function u3(t,e,n){let i=t.deck,s=t.y,r=Cc(t.x,t.z,s+(t.air?.015:.56)),o=r.height(t.x,t.z);if(!t.air&&o<s-.58&&(t.air=!0,t.vy=Nt(t.vy,-7,8)),t.air){t.vy-=26*e,t.y+=e*t.vy;for(let a of bc){if(!a.axis||!a.contains(t.x,t.z))continue;let l=a.height(t.x,t.z),c=a.height(t.p.x,t.p.z);l>=t.y&&l>=o&&s>=c-.001&&a.contains(t.p.x,t.p.z)?(r=a,o=l,t.vy=Math.min(t.vy,0)):s<=c-3.36&&l-t.y<3.36&&a.contains(t.p.x,t.p.z)&&(t.y=Math.max(o,l-3.36),t.vy=-Math.abs(t.vy)*.28,t.impact=.18)}t.y<=o+.001&&t.vy<=0&&(t.landing=Nt(-t.vy/26,0,1),t.air=!1,t.vy=0,t.i||n("","land"))}t.air||(t.y=o,t.vy=(o-s)/e,t.deck=r,i!==t.deck&&t.deck.axis&&t.climbs++),t.top=Math.max(t.y,t.top),t.h=t.air?t.y-o:0,t.vh=t.air?t.vy:0}var Cm=(t,e)=>Math.floor(t/7)+64*Math.floor(e/7);function d1(t,e){let n=t.trail;for(;n.length&&(e-n[0].age>Em||n.length>870);)n.shift();!t.alive&&t.flare&&e-t.deadAt>.43&&(t.flare=null)}function f3(t,e,n){let i=t.trail,s=t.p.clone();s.addScaledVector(t.f,-1.62),s.age=e,s.d=t.distance;let r=i.length<2||i[i.length-2].distanceToSquared(s)>1.21;if(r?i.push(s):i[i.length-1]=s,d1(t,e),i.length<2||!n)return;let o=i[i.length-2];if(r){o.rider=t;for(let a=Math.floor((o.x-5.8)/7);a<=Math.floor((o.x+5.8)/7);a++)for(let l=Math.floor((o.z-5.8)/7);l<=Math.floor((o.z+5.8)/7);l++){let c=a+64*l,u=n.get(c);u||(u=[],n.set(c,u)),u.push(o)}}o.to=s,o.dx=s.x-o.x,o.dz=s.z-o.z,o.inv=1/(o.dx*o.dx+o.dz*o.dz+1e-6)}var h3=t=>Nt(.43+t*.16,.43,1);function p1(t){t.alive=!1,t.shine=null,t.near=!1,t.grind=0}function d3(t,e,n,i,s,r){if(!t.alive)return;let o=e?.trail,a=Math.sin(t.yaw),l=-Math.cos(t.yaw),c=null,u=0;for(let p=r?r.length:o.length-1;p>0;p--){let v=r?r[p-1]:o[p-1],_=r?v.to:o[p];if(r&&(e=v.rider,o=e.trail,!o.length||v.age<o[0].age)||e===t&&t.distance-v.d<5.4||Math.abs(t.x-v.x)>6||Math.abs(t.z-v.z)>6)continue;let y=_.x-v.x,M=_.z-v.z,A=y*y+M*M;if(A<1e-7)continue;let E=Math.sqrt(A);for(let b of[1.32,.66,0,-.66,-1.32]){let T=t.x+b*a-v.x,S=t.z+b*l-v.z,R=Nt((T*y+S*M)/A,0,1),k=T-R*y,L=S-R*M,F=v.y+(_.y-v.y)*R,V=t.y+b*t.f.y,D=o[o.length-1].d-v.d-(_.d-v.d)*R;if(V>F+Am*h3(D)-.06||V+1.86<F+.08)continue;let I=Math.hypot(k,L);I<3.1&&e!==t&&(t.near=!0),I<4.5&&(!t.shine||I<t.shine.d)&&(t.shine={d:I,owner:e,at:new Mi(v.x+y*R,F+1.35,v.z+M*R)});let C=.535-I;if(C<=u)continue;let O=-M/E,H=y/E;O*k+H*L<0&&(O=-O,H=-H),(R===0&&v===o[0]||R===1&&_===o[o.length-1])&&I>.001&&Math.abs(a*O+l*H)>.535&&(O=k/I,H=L/I);let le=-(a*O+l*H);u=C,c={owner:e,y:F,age:v.age+(_.age-v.age)*R,nx:O,nz:H,into:le,x:v.x+y*R,z:v.z+M*R}}}if(!c)return;e=c.owner;let{nx:h,nz:d,into:f,x:g,z:x}=c;if(e.flare={at:new Mi(g,t.y+.68,x),remaining:.44},f>.535&&f*t.speed>7.5){t.strike={...c,owner:e.i},s(t,e);return}let m=Math.max(0,f)*1.09;m>0&&(t.yaw=Math.atan2(a+h*m,-l-d*m),t.turn*=.24,t.speed*=Math.max(.63,Math.sqrt(Math.max(0,1-f*f))*.996)),t.x+=h*(u+.032),t.z+=d*(u+.032),t.grind=.22,t.near=!0,t.spark=new Mi(g,t.y+.68,x),t.cool<=0&&(t.cool=.18,i(t.i?"":w("\u4FA7\u64E6  \xB7  \u6ED1\u79BB","Glanced off"),"graze",t)),Rc(t)}function p3(t,e,n){let i=t.x-e.x,s=t.z-e.z;if(Math.abs(t.y-e.y)>1.78||Math.hypot(i,s)>4)return;let r=1.07,o,a;for(let c of[-1.17,0,1.17])for(let u of[-1.17,0,1.17]){let h=i+c*t.f.x-u*e.f.x,d=s+c*t.f.z-u*e.f.z,f=Math.hypot(h,d);f<r&&(r=f,o=f?h/f:1,a=f?d/f:0)}if(r>=1.07)return;let l=Math.max(0,((e.f.x*e.speed-t.f.x*t.speed)*o+(e.f.z*e.speed-t.f.z*t.speed)*a)*.56);for(let[c,u]of[[t,1],[e,-1]]){c.x+=u*o*(1.08-r)*.5,c.z+=u*a*(1.08-r)*.5;let h=c.f.x*c.speed+o*u*l,d=c.f.z*c.speed+a*u*l,f=Math.atan2(h*c.r.x+d*c.r.z,h*c.f.x+d*c.f.z);c.yaw+=Nt(f,-.21,.21),c.speed=Math.max(5,Math.min(c.speed+2,Math.hypot(h,d))),c.cool<=0&&l>2&&(n(c.i?"":w("\u8F66\u8EAB\u78B0\u649E","Collision"),"hit",c),c.cool=.37,c.impact=.22),Rc(c)}}function m1(t,e,n,i){for(let s of t.bikes){if(!s.alive){d1(s,t.time);continue}s.near=!1,s.shine=null;for(let o of t.bikes)o.alive&&s.i<o.i&&p3(s,o,n);let r=t.grid.get(Cm(s.x,s.z));r&&d3(s,null,e,n,i,r),s.alive&&(Rc(s),f3(s,t.time,t.grid))}}function Th(t,e,n,i,s){if(t.cool=Math.max(0,t.cool-e),t.flare&&(t.flare.remaining-=e)<=0&&(t.flare=null),t.grind=Math.max(0,t.grind-e),t.landing=Math.max(0,t.landing-e*3),t.impact=Math.max(0,t.impact-2.8*e),t.jumpLock=Math.max(0,t.jumpLock-e),t.braking=!!n.brake,n.jump&&!t.air&&t.jumpLock===0&&t.energy>=.32){t.jumpLock=c3,t.energy-=.32;let l=t.y>=7&&!t.deck.axis&&Cc(t.x+t.f.x*5,t.z+t.f.z*5,t.y+.1).height(t.x+t.f.x*5,t.z+t.f.z*5)<t.y-5;t.vy=l?3.4:15.8,t.takeoff={time:t.clock,x:t.x,y:t.y,z:t.z,dive:l},t.air=!0,t.i||i(l?w("\u98DE\u964D","Dive"):w("\u8DC3\u5347","Jump"),"pad")}t.boost=!t.braking&&n.boost&&t.energy>(t.boost?0:.14),t.energy=Nt(t.energy+e*(t.boost?-.34:.088),0,1);let r=n.steer||0;t.turn=tr(t.turn,r,t.turn*r<0?15:10,e);let o=n.brake?12:t.boost?42:n.gas?33:22;t.speed=tr(t.speed,o,t.braking?5.8:t.boost?3.5:1.75,e),t.yaw+=e*t.turn*(t.air?.62:n.brake?3.1:t.boost?1.52:2.08),t.lean=tr(t.lean,t.turn*(t.air?.29:.81),9,e);let a=e*t.speed*(t.air?1:Math.sqrt(Math.max(.52,1-t.f.y**2)));if(t.x+=Math.sin(t.yaw)*a,t.z-=Math.cos(t.yaw)*a,t.roll+=e*t.speed,t.distance+=e*t.speed,u3(t,e,i),Rc(t),Math.max(Math.abs(t.x),Math.abs(t.z))>Nr-.54){s(t);return}if(!t.air&&bm(t.x,t.z,t.y)){s(t,null,w("\u649E\u4E0A\u5761\u9053\u4FA7\u58C1","Hit the ramp"));return}}var g1=()=>{};function $a(t){return{...t,p:t.p.clone(),f:t.f.clone(),u:t.u.clone(),r:t.r.clone(),bank:t.bank?{...t.bank}:null,parts:null,flare:null,simulation:t,shortcut:t.shortcut?{...t.shortcut}:null,climb:t.climb?{...t.climb}:null}}function Ah(t,e,n){let i=$a(t),s=e.classic?Th:Js,r=[];function o(){let x=i.p.clone().set(i.x,i.y,i.z);n&&(x.right=i.r.clone(),x.up=i.u.clone()),r.push(x)}o();let a={...t.intent},l,c;n&&(i.squad=Object.assign([],t.squad),i.squad[i.squad.indexOf(t)]=i,l={...e,me:i,autopilot:!0,bikes:e.bikes.map(x=>x===t?i:x)},t.target?.alive&&(c=Ah(t.target,e),i.target={...t.target,p:t.target.p.clone()},l.bikes[i.target.i]=i.target),i.plan=null,i.decision=0);let u=t.task?.active&&t.task.goal,h=u&&!t.task.drive&&["shadow","overtake","squeeze","cover","backstop","wait","pincerLeft","pincerRight"].includes(t.task.phase),d=()=>{i.alive=!1},f=n&&t.huntOrder&&t.intent&&e.mode===1&&!e.replay&&!e.originalHunters,g=1/60;for(let x=0;x<120&&i.alive;x++){if(i.clock=e.time+x*g,n&&(x%12===0||f&&x===4)){if(l.time=i.clock,c){let m=c[Math.min(x/2,c.length-1)],p=l.bikes[t.target.i];p.p.copy(m),p.x=m.x,p.y=m.y,p.z=m.z,h&&(i.task={...t.task,goal:[u[0]+m.x-t.target.x,u[1]+m.z-t.target.z]})}a=f&&!x?{...t.intent,jump:!1}:{...n(i,l)}}else if(x>0&&(a.jump=!1),x%12===10&&(a.brake=!1),!n&&x>=21&&!i.bank&&(a.steer=0,u)){let m=u[0]-i.x,p=u[1]-i.z,v=m*Math.sin(i.yaw)-p*Math.cos(i.yaw);v>4&&(a.steer=ee(1.94*Math.atan2(m*Math.cos(i.yaw)+p*Math.sin(i.yaw),v)-i.turn*.16,-1,1))}if(s(i,g,a,g1,d),!e.classic&&i.alive){let m=e.grid.get(Fi(i.x,i.z));m&&yc(i,null,g,g1,d,m.filter(p=>i.clock-p.age<=tn))}i.alive&&x%2===1&&o()}return r}var m3=()=>{},x1=1/30,_1=18,Eh=27,M1=(t,e)=>(t.x-e.x)**2+(t.z-e.z)**2<72**2;function w1(t,e,n,i){let s=$a(e),r={...n},o=[];for(let a=0;a<=i;a++){if(a>0){if(s.clock=t.time+a*x1,a>5&&(r.brake=!1),a>11&&!r.bend&&(r.steer=0),Js(s,x1,r,m3,()=>{s.alive=!1}),!s.alive)break;r.jump=!1}o.push({x:s.x,y:s.y,z:s.z,fx:s.x+1.35*s.f.x,fz:s.z+1.35*s.f.z,tx:s.x-1.62*s.f.x,tz:s.z-1.62*s.f.z,ty:s.y-1.62*s.f.y})}return o}function v1(t,e){return t.y-e.ty>=ft||e.ty-t.y>=1.85?1/0:(t.fx-e.tx)**2+(t.fz-e.tz)**2}function y1(t,e,n){let i=0,s=n?Eh:_1;for(let r=1;r<=s&&r<t.length&&r<e.length;r++){let o=t[r],a=e[r];if(Math.abs(o.y-a.y)<1.9){let l=(o.x-a.x)**2+(o.z-a.z)**2;if(l<2.65**2)return(n?150:80)-r;n&&r>=6&&l<5**2&&(i=28)}for(let l=0;l<r;l++){let c=Math.min(v1(o,e[l]),v1(a,t[l]));if(c<1.52**2)return(n?190:120)-r;n&&r>=6&&c<3**2&&(i=28)}}return i}function g3(t,e,n,i){let{bike:s,input:r}=e;if(e.manual||s.air||s.bank||r.jump||s.escapeUntil>t.time||s.deck.axis||s.deck.road)return[];let o=t.bikes.filter(u=>u.alive&&u.team!==s.team&&M1(s,u)),a=[],l=(u,h)=>{let d=n(s,t,u,o);if(d.at!==1/0||d.cost>10)return;let f=w1(t,s,u,i);f.length<=i||a.push({input:u,path:f,cost:h+d.cost*.6+(s.task?.drive?4:0)})},c=i===Eh?[-1,-.5,-.24,0,.24,.5,1]:[-1,0,1];for(let u of c){let h=6+Math.abs(u-(r.steer||0))*3;u!==r.steer&&l({gas:!0,steer:u,boost:r.boost,brake:r.brake},h),(!r.boost||i===Eh)&&!r.brake&&s.speed>32&&!(s.releaseUntil>t.time)&&l({gas:!0,steer:u,brake:!0},h+3)}return s.jumpLock<=0&&s.energy>=.36&&!r.boost&&!r.brake&&l({gas:!0,steer:r.steer,jump:!0},21),a}function x3(t,e,n){let i=[],s=new Set,r=e.some(f=>f.manual)?Eh:_1,o=0,a=e.map(()=>[]);function l(f){var m;let{bike:g,input:x}=e[f];return(m=a[f])[0]??(m[0]={input:x,path:w1(t,g,x,r),cost:0})}for(let f=1;f<e.length;f++)for(let g=0;g<f;g++){let x=e[f].manual||e[g].manual;if(x?qe(e[f].bike,e[g].bike)>112:!M1(e[f].bike,e[g].bike))continue;let m=y1(l(f).path,l(g).path,x);i.push({i:f,j:g,player:x}),m&&(s.add(f),s.add(g),o+=m)}if(!o)return;for(let f of s)a[f].push(...g3(t,e[f],n,r));let c=e.map(()=>[]);for(let{i:f,j:g,player:x}of i){let m=a[f].map(p=>a[g].map(v=>y1(p.path,v.path,x)));c[f].push({j:g,table:m})}let u=[],h;function d(f,g){if(!(g>=o)){if(f===e.length){o=g,h=u.slice();return}for(let x=0;x<Math.max(1,a[f].length);x++){u[f]=x;let m=a[f][x]?.cost||0;for(let{j:p,table:v}of c[f])m+=v[x][u[p]];d(f+1,g+m)}}}d(0,0),h?.forEach((f,g)=>{if(!f)return;let x=e[g],m=x.bike;x.input=m.plan=a[g][f].input,x.yielding=!0,m.mistake=null,m.counter=null,m.decision=m.yieldUntil=t.time+.099,m.task&&(m.task.mate=null)})}function v3(t,e){let n=[];for(let r of e){let o=r.bike;if(!(e.length<3||r.manual||o.bank||o.shortcut||o.perchAt>t.time||o.climbAfter>t.time)&&!(o.task?.active&&!o.deck.axis)){if(o.deck.axis||o.air||o.y>24){o.levelOrder&&n.push({b:o,cost:-500-o.y,m:o.rampOrder});continue}for(let a of t.layout?.mouths??Cr){if(!a.up||Math.abs(a.y-o.y)>1)continue;let l=a.x-o.x,c=a.z-o.z,u=Math.hypot(l,c),h=a.fx*o.f.x+a.fz*o.f.z,d=u+Math.hypot(a.x-o.target.x,a.z-o.target.z)*.36+(1-h)*46+Math.max(0,-l*a.fx-c*a.fz)*.8-o.y*6-(a===o.rampOrder?95:0)-(o.levelOrder===2?50:0);n.push({b:o,cost:d,m:a})}}}n.sort((r,o)=>r.cost-o.cost);let i=new Set;for(let{bike:r}of e)r.levelOrder=e.length>=3?0:null,r.rampOrder=null;let s=2;for(let{b:r,m:o}of n)if(!(r.levelOrder||o&&i.has(o))&&(r.levelOrder=Math.min(s--,t.layout?.top??2),r.rampOrder=o,o&&i.add(o),s<=4-e.length))break}function y3(t){if(t.length===1)return t[0].role==="duel"?w("\u6B8B\u5C40\u5BF9\u51B3","Duel"):t[0].role==="attack"?w("\u4E3B\u52A8\u622A\u51FB","Intercept"):w("\u5355\u8F66\u5E94\u6218","Solo");let e=t.find(i=>i.role==="relief");if(e)return e.bike.task.phase==="screen"?w("\u62C6\u89E3\u5939\u51FB","Break pincer"):w("\u63A9\u62A4\u7A81\u56F4","Cover escape");if(t.some(i=>i.role==="ambush"))return w("\u524D\u4F0F\u540E\u8FFD","Chase and ambush");if(t.some(i=>i.role==="runner"))return w("\u7ED5\u8DEF\u622A\u51FB","Flank");let n=new Map;for(let{target:i}of t)n.set(i,(n.get(i)||0)+1);return n.size===1?["","",w("\u53CC\u8F66\u5939\u51FB","Pincer"),w("\u4E09\u8F66\u5C01\u9501","Triple block"),w("\u5168\u961F\u5408\u56F4","Encircle")][t.length]:[...n.values()].sort((i,s)=>s-i).join("\uFF0B")+w(" \u5206\u9632"," split")}var bh=class{approach(e,n){if(e.length<2)return 0;let i=e.slice().sort((r,o)=>qe(r,n)-qe(o,n)).slice(0,2),s=0;for(let r of i){let o=n.x-r.x,a=n.z-r.z;s+=6*(1-(r.f.x*o+r.f.z*a)/Math.max(1,Math.hypot(o,a)))}return s-(n.jumpLock>1.5?8:0)}coordinate(e,n,i,s,r){r(e,n,i,s);let o=i.map(a=>({bike:a,target:a.target,role:a.role,manual:a===e.me&&!e.autopilot}));v3(e,o),this.plan={time:e.time,focus:n.target,orders:o,tactic:y3(o),pending:!0}}drive(e,n,i,s){if(!this.plan)return;let{orders:r,pending:o}=this.plan,a=o;for(let l of r){let c=l.bike;if(c.clock=e.time,l.manual&&!o){let u=this.lastInput;a=n.steer!==u.steer||n.brake!==u.brake||n.boost!==u.boost||n.jump!==u.jump||n.gas!==u.gas}l.manual&&a&&(this.lastInput={...n}),l.input=l.manual?n:i(c,e)}a&&r.length>1&&x3(e,r,s),this.plan.pending=!1;for(let l of r)l.bike.intent=l.input}};var{abs:Cn,sign:Qa,min:Im,max:S1,hypot:E1,sin:T1,cos:A1,atan2:_3}=Math,M3=(t,e)=>t.f.x*e.dz-t.f.z*e.dx,nr=(t,e)=>E1(t.x-e.x,t.z-e.z),Ic=(t,e)=>t.f.x*(e.x-t.x)+t.f.z*(e.z-t.z);function Ch(t){if(t.bank||t.y<-.1||t.y>6||t.deck.road)return null;let e=We(t.x,t.z);if(e<15||e>119)return null;let n=zn(t.x,t.z),i=wt(n),s=M3(t,i);return Cn(s)<.77?null:{s:n,d:e,p:i,dir:Qa(s)}}function el(t,e,n){let i=2*Rt+Rr*(1-n/Wt),s=t.s-t.p.q*Hn,r=t.p.q*i+Im(2*Rt,s)+S1(0,s-2*Rt)*(1-n/Wt),o=br(r+e*t.dir,4*i),a=o%i,l=Math.floor(o/i)*Hn+Im(a,2*Rt)+S1(0,a-2*Rt)/(1-n/Wt),c=wt(l);return{x:c.x+c.dx*n,z:c.z+c.dz*n}}var Pm=(t,e,n=0,i=0)=>t.point(e===1?n:To-n,i),b1=(t,e)=>e.dir===1?e.road.s(t.x,t.z):To-e.road.s(t.x,t.z);function C1(t,e,n,i){let s=e.runner;if(s?.alive&&s.shortcut){let u=s.shortcut;if(b1(s,u)>=0||u.enemy.alive&&Ch(u.enemy))return;s.shortcut=null}if(e.runner=null,n.length<2||!i||!t.district)return;let r=Ch(i);if(!r||r.p.bend||r.d>95||!n.some(u=>u!==s&&nr(u,i)<110&&u.f.dot(i.f)>.68))return;let a=1/0,l=null,c;for(let u of rv)for(let h of[-1,1]){let d=Pm(u,h),f=Pm(u,-h),g=Ic(i,d);if(g>175||g<-208||nr(i,d)>231)continue;let x=h===1?u.sx:0,m=h===1?0:u.sz;if(x*i.f.x+m*i.f.z<.87)continue;let v=(2*(Rt-ov)+Math.PI*.5*(Wt-r.d)+g)/ee(i.speed,38,53);for(let _ of n){if(!_.i&&!t.autopilot||_.air||_.bank||_.deck.road||t.time<_.noCutUntil)continue;let y=We(_.x,_.z),M=Ic(_,d);if(y<52||y>104||M<36||M>200||_.f.dot(i.f)<.84)continue;let A=nr(_,d);if(A>218||A-M>28)continue;let E=0;for(let S of t.bikes){if(!S.alive||S===_||nr(_,S)>52)continue;let R=We(S.x,S.z);R>y+1&&R<101&&Ic(_,S)>-7&&E++}let b=v-(A+To+38)/ee(_.speed,41,52);if(b<.45||E>1)continue;let T=E*48+(100-y)*1.6+Cn(b-2.7)*6-(_.elite?5:0);T<a&&(a=T,l=_,c={road:u,dir:h,enemy:i,issued:t.time,gain:b,exit:f,offset:ee((y-84)*.45,-8,8)*h})}}l&&(e.runner=l,l.shortcut=c,l.plan=null,l.counter=null)}function Eo(t,e,n=!1,i=!1){let s=e.x-t.x,r=e.z-t.z,o=_3(s*A1(t.yaw)+r*T1(t.yaw),s*T1(t.yaw)-r*A1(t.yaw));return{steer:ee(o*1.98-t.turn*.16,-1,1),gas:!i,boost:n&&Cn(o)<.45}}function Rm(t,e){t.shortcut=null,t.noCutUntil=e.time+3,t.squad.runner===t&&(t.squad.runner=null)}function w3(t,e){let n=t.shortcut;if(!n)return null;let i=b1(t,n),s=n.road.w(t.x,t.z);if(t.bank||t.y<-.01||e.time-n.issued>21||!n.arrived&&i>20&&i<To-10&&Cn(s)>$n+5)return Rm(t,e),null;if(!n.arrived&&i<To-1){let l=i<-46?-24:i<-19?4:i+41;return Eo(t,Pm(n.road,n.dir,l,n.offset),i>16&&i<To-95&&n.gain<2&&(t.boost||t.energy>.54))}n.arrived=!0;let r=1/0,o=null,a;for(let l of e.bikes){if(!l.alive||l.team===t.team||l.bank||l.deck.road||l.y>5||t.squad.commander&&l!==t.target)continue;let c=Ch(l);if(!c)continue;let u=n.dir===1?-l.f.z*n.road.sz:-l.f.x*n.road.sx,h=nr(t,l);if(u<.43||h>350||Ic(l,t)<-25)continue;let d=t.squad.some(g=>g.alive&&g!==t&&nr(g,l)<58&&g.f.dot(l.f)>.6),f=h-(d?80:0)-(n.enemy===l?28:0)-(t.squad.target===l?22:0);f<r&&(r=f,o=l,a=c)}if(o){n.enemy=o;let l=nr(t,o);if(l<49){let u=Qa(We(t.x,t.z)-a.d)||1,h=el(a,ee(l*.52+5,9,26),ee(a.d-u*13,23,95));return Rm(t,e),t.intercept=o,t.interceptPoint=h,t.interceptUntil=e.time+Im(.77,l/45),Eo(t,h,!0)}let c=ee(a.d+15,31,96);return Eo(t,el(a,ee(l*.52+12,14,145),c))}return Rm(t,e),null}function R1(t,e){if(!e.district)return null;if(t.shortcut){let x=w3(t,e);if(x)return x}if(t.bank||t.air)return null;if(t.deck.road){let x=t.deck.road,m=Qa(t.f.x*x.dx+t.f.z*x.dz)||1,p=x.s(t.x,t.z);return Eo(t,x.point(p+43*m,ee(x.w(t.x,t.z),-10,10)),t.boost||t.energy>.65)}if(t.role==="duel"||t.role==="attack")return null;let n=Ch(t);if(!n)return null;if(t.interceptUntil>e.time&&t.intercept?.alive&&(!t.squad.commander||t.intercept===t.target))return Eo(t,t.interceptPoint,!0);let i=null,s=1/0,r=0,o=0,a=0,{d:l,dir:c,p:u}=n;for(let x of e.bikes){if(!x.alive||t===x||x.bank||Cn(x.y-t.y)>4)continue;let m=x.x-t.x,p=x.z-t.z;if(E1(m,p)>155||x.f.dot(t.f)<.56||(a++,x.team===t.team||t.squad.commander&&x!==t.target))continue;let _=(m*u.dz-p*u.dx)*c,y=We(x.x,x.z)-l,M=Cn(_-5)*.51+Cn(y)-(x===t.target?6:0);M<s&&(s=M,i=x,r=_,o=y)}if(!i&&!(a&&t.squad.runner?.alive))return t.paceStart=null,null;if(t.distance<t.attackThrough)return null;(t.paceStart==null||t.distance-t.lastAlong>130)&&(t.paceStart=t.distance),t.lastAlong=t.distance;let h=ee(195+a*173+80*t.style,210,1370);if(t.distance-t.paceStart>h&&!u.bend&&!t.squad.runner?.alive)return t.paceStart=null,t.attackThrough=t.distance+ee(760-52*a,320,680),null;let d=ee(l,29,84),f=!1,g=!1;if(i){let x=Cn(r)<24&&Cn(o)<26,m=t.squad.some(y=>y!==t&&y.alive&&Cn(y.y-t.y)<3&&nr(y,i)<37&&y.f.dot(t.f)>.81&&(We(y.x,y.z)-We(i.x,i.z))*o>0),p=m?3.35:5.25,v=Qa(o||t.style)*(Cn(o)-p);if(d=ee(l+ee(v,-3.3,3.3),29,84),f=r>13&&(Cn(o)>3||r>39),x&&Cn(o)<2.9&&(d=ee(l-Qa(o||1)*4.5,26,86)),x&&i.boost&&r>0&&(f=!0),t.role==="evade"&&Cn(o)<7&&r>-12&&(f=!0),r<-6&&r>-19&&Cn(o)<11&&Cn(o)>2.7&&(m||t.elite||t.role==="cross")&&!u.bend&&!t.squad.some(M=>M!==t&&M.alive&&nr(M,t)<28&&Ic(t,M)<6&&(We(M.x,M.z)-l)*o>0&&Cn(We(M.x,M.z)-l)<Cn(o)+3)){let M=el(n,19,ee(l+o+Qa(o)*5,22,88));return Eo(t,M,!0)}r<-28&&i.speed<39&&l>36&&(g=!0)}return Eo(t,el(n,u.bend?29:38,d),f,g)}var Ih=()=>{};function Ph(t){t.alive=!1}function I1(t,e,n,i){let s=$a(t),r=1/60;for(let o=0;o<i;o++){if(o===9&&n.brake&&(n={...n,brake:!1}),n.hook&&o===Math.ceil(n.hook*60)&&(n={steer:-n.steer,gas:!0,brake:!0}),Js(s,r,n,Ih,Ph),!s.alive)return o;let a=e.grid.get(Fi(s.x,s.z));if(a&&yc(s,null,r,Ih,Ph,a),!s.alive)return o}return 1/0}function ir(t,e,n,i,s,r=!1){let o=$a(t);o.wallStart=new Q,o.previewTime=e.time-1/120;for(let a=0;a<i;a++){let l=r||a<10?2:1,c=1/(l*60);!r&&a===9&&n.brake&&(n={...n,brake:!1});for(let u=0;u<l;u++)if(o.previewTime+=c,o.wallStart.copy(o.p).addScaledVector(o.u,.85),Js(o,c,n,Ih,Ph),!o.alive||(pm(o,e,c,Ih,Ph),!o.alive))return a;s&&a%3===2&&s(o)}return 1/0}function P1(t,e,n,i,s){if(t.bank||t.lookAgain>e.time&&!n.jump&&!n.hook)return n;t.lookAgain=e.time+.064;let r=n.jump?t.apex?90:68:t.air?47:35,o=I1(t,e,n,r);if(o===1/0||o>31&&!n.jump)return n;let a=t.apex?Math.min(o,50):o,l=n,c=!t.air&&t.jumpLock<=0&&t.energy>=.32;for(let u of[n.steer,0,-1,1,-.53,.53]){for(let h=0;h<4;h++){if(h===2&&!c||h===3&&!hn(t)||h===1&&t.brakeTime>.15)continue;let d={steer:u,gas:!0,brake:h===1,jump:h===2,boost:h===3},f=s(t,e,d,i);if(f.at<.15&&o>14)continue;let g=I1(t,e,d,d.jump?t.apex?90:64:38),x=(g===1/0?54:t.apex?Math.min(g,50):g)-Math.min(11,f.cost*.18)-Math.abs(n.steer-u)*2-(d.jump?4:0)-(d.brake?1:0);if(x>a&&(a=x,l=d),x>53)break}if(a>53)break}return l!==n&&(t.counter=null,t.escapeUntil=e.time+.098,t.escapes=(t.escapes||0)+1),l}function kh(t,e,n,i,s,r){for(let o of qa(t,e,n))if(!(o.solid===!1||Math.max(o.h,o.end)<=i+.57||Math.min(o.h,o.end)-1.15>=i+3)&&(Rh(o,e,n,i)||Rh(o,e+s*1.7,n+r*1.7,i)||Rh(o,e-r*1.2,n+s*1.2,i)||Rh(o,e+r*1.2,n-s*1.2,i)))return!0;return!1}function Rh(t,e,n,i){if(!t.contains(e,n))return!1;let s=t.height(e,n);return s>i+.57&&s-1.15<i+3}var{abs:bo,sin:sr,cos:Ur,hypot:S3,min:T3,max:k1,sign:km,atan2:A3}=Math;function zh(t,e,n,i,s){if(t.bank){let u=wt(t.bank.s+(t.speed*e+s)*t.bank.dir),h=ee(12+i*t.bank.dir,10,26);return[u.x+h*u.dx,u.z+h*u.dz]}let r=T3(e,.83),o=n*r*.5,a=t.speed*r*(bo(o)<.001?1:sr(o)/o),l=t.yaw+2*o,c=t.speed*(e-r)+s;return[t.x+a*sr(t.yaw+o)+c*sr(l)+i*Ur(l),t.z-a*Ur(t.yaw+o)-c*Ur(l)+i*sr(l)]}function zm(t,e,n,i,s,r){let o=n.time,a=o-(t.attackSince??n.duelSince??0),l=hn(t),c=Ur(e.yaw-t.yaw),u=bo(s),h=e.jumpLock>1.25,d=km(s)||(t.style>0?1:-1),f=bo(t.y-e.y)<4;t.curve=.53*(t.curve||0)+.47*e.turn*dn(e.speed,e.air,e.brakeTime);let g=bo(t.curve)>.32?t.curve*.84:0;if(t.push&&c>.55&&bo(i)<44&&u<28&&!t.air){let T=-km(t.x*Ur(t.yaw)+t.z*sr(t.yaw)),S=We(t.x,t.z)<61;if(!t.gambit||t.gambit.recover<o){let R=S?T:i<0?d:-d;t.gambit={goal:zh(e,0,g,R*54,i-12),slow:!0,until:o+.86,recover:o+1.9}}if(o<t.gambit.until)return t.gambit}if(t.slash?.until>o&&f)return t.slash;if(f&&c>.42&&i>4&&i<30&&u<19&&!t.air){let T=zh(e,0,g,-d*18,i-4);return t.slash={goal:T,slow:i>7||u<9,until:o+.43},t.slash}if(f&&i>4.8&&i<29&&u<17&&c>-.35&&(c>.64||s*sr(t.yaw-e.yaw)<0)&&!t.air){let T=ee(u/32+.14,.22,.59),S=zh(e,T,g,-d*13,6);return t.slash={goal:S,boost:l&&i<14,until:o+T*.88},t.slash}let x=i<3&&c>.42,m=x&&u<21,p=x?d*(h?4.8:7.3):0;x&&g&&u>8&&(p=km(g)*5.5),c<-.6&&u<18&&(p=d*(3.4+1.25*t.style));let v=m||r>45&&c>-.35||h&&r<67,_=l&&v,y=k1(32,(_?57:45)*.76+t.speed*.24),M=(h?5:9)+t.style*2,A,E=1/0;for(let T=1;T<=16;T++){let S=T*.125,R=zh(e,S,g,p,M),k=R[0]-t.x,L=R[1]-t.z,F=bo(A3(k*Ur(t.yaw)+L*sr(t.yaw),k*sr(t.yaw)-L*Ur(t.yaw))),V=S3(k,L)/y+.14*F*F,D=bo(V-S)+.105*S+k1(0,9-We(R[0],R[1]))*.053;D<E&&(E=D,A=R)}if(r>54){let T=gt-(a>9?44:27);if(A=A.map(S=>ee(S,-T,T)),a>8&&!m){let S=(Math.floor(a/4+t.style)%2?1:-1)*12;A[0]+=Ur(e.yaw)*S,A[1]+=sr(e.yaw)*S}}let b=f&&i>3&&i<18&&u>7&&u<21&&c>.7&&t.speed>e.speed+6;return{goal:A,boost:_,slow:b}}var{abs:Me,sin:Co,cos:Ro,hypot:rs,min:si,max:cn,sign:ss,atan2:E3}=Math,b3=(t,e,n)=>E3((e-t.x)*Ro(t.yaw)+(n-t.z)*Co(t.yaw),(e-t.x)*Co(t.yaw)-(n-t.z)*Ro(t.yaw));function Lm(t){if(t.air)return null;for(let e of t.layout?.mouths??Cr){if(!e.up||Me(e.y-t.y)>1)continue;let n=e.x-t.x,i=e.z-t.z,s=n*e.fx+i*e.fz,r=Me(n*e.fz-i*e.fx);if(s>-2&&s<70&&r<12&&t.f.x*e.fx+t.f.z*e.fz>.88)return e}return null}var z1=[0,1,2,1,2,1,0,2,1,0,1,2];function L1(t,e){let n=t.deck;if(n.road||n.h<(t.layout?.base??0)+1)return null;let i=1/0,s=null;for(let[r,o]of[[n.x0-16,e.z],[n.x1+16,e.z],[e.x,n.z0-16],[e.x,n.z1+16],...(t.layout??ei.get(1)).drops]){if(Qt(t,r,o,t.y+.1).height(r,o)>t.y-4)continue;let a=rs(r-t.x,o-t.z)+rs(r-e.x,o-e.z)*.7;a<i&&(i=a,s=[r,o])}return s}function U1(t,e){t.climb=null,t.climbAfter=e.time+tn,t.perchAt=e.time+12}function C3(t,e,n){if(n.time<t.climbAfter)return null;let i=t.climb;if(i&&(Me(i.m.y-t.y)>1||n.time-i.seen>1.6)&&(i=t.climb=null),!i){let d=1/0,f=null;for(let m of t.layout?.mouths??Cr){if(!m.up||Me(m.y-t.y)>1)continue;let p=rs(m.x-t.x,m.z-t.z)+rs(m.x-e.x,m.z-e.z)*.6;p<d&&(d=p,f=m)}if(t.rampOrder&&Me(t.rampOrder.y-t.y)<1&&(f=t.rampOrder),!f)return null;let g=ee(t.f.x*f.fx+t.f.z*f.fz,0,1),x=45+55*(1-g);i=t.climb={m:f,x:ee(f.x-f.fx*x,-440,440),z:ee(f.z-f.fz*x,-440,440),best:1/0,lined:!1}}i.seen=n.time;let s=i.m,r=s.x-t.x,o=s.z-t.z,a=r*s.fx+o*s.fz,l=Me(r*s.fz-o*s.fx),c=rs(i.x-t.x,i.z-t.z),u=t.speed/dn(t.speed,!1,0);!i.lined&&a>15&&(c<cn(22,u+5)||l<10&&t.f.x*s.fx+t.f.z*s.fz>.5)&&(i.lined=!0,i.best=1/0);let h=i.lined?rs(r,o):c;return h<i.best-5&&(i.best=h,i.progressAt=n.time),n.time-i.progressAt>1.8||i.lined&&a<-4?(U1(t,n),null):i.lined?[s.x+s.fx*60,s.z+s.fz*60]:[i.x,i.z]}function R3(t,e){if(!t.district||t.bank||t.air||t.deck.axis||!t.target?.alive)return!1;if(t.task?.active||qe(t,t.target)<85)return t.regroupUntil=0,!1;if(e.time<t.regroupUntil)return!0;if(e.time<t.nextLoopCheck||t.trail.length<2)return!1;t.nextLoopCheck=e.time+.25;let n=t.trail.find(i=>e.time-i.age<=4.5);return!n||t.distance-n.d<145||Me(n.y-t.y)>5||rs(n.x-t.x,n.z-t.z)>(t.distance-n.d)*.24||e.bikes.some(i=>i.alive&&t.team!==i.team&&qe(t,i)<55)?!1:(U1(t,e),t.regroupUntil=e.time+2.8,t.counter=t.cut=null,!0)}function F1(t){return t.district?!t.air&&(!!t.deck.axis&&t.f.y>0||!!Lm(t)):t.air?!1:t.deck.axis?t.f.y>0:t.y>2?!1:Me(t.x)>135&&Me(Me(t.z)-43)<15&&t.x*t.f.x<-85||Me(t.z)>138&&Me(t.x)<18&&t.z*t.f.z<-85}var I3={cover:"guide",guide:"ignore",ignore:"cover"};function O1(t){let e=t.me,n=e.squad;if(!(t.broadcast||t.replay||t.mode!==0||!t.district||t.over||!e.alive||!n.some(i=>i!==e&&i.alive))){t.squadMode=I3[t.squadMode],n.target=n.runner=null;for(let i of n)i.decision=i.yieldUntil=0,i.mistake=i.counter=i.cut=i.shortcut=i.task=null,i.target=i.role=i.climb=null;return Dm(t,n),Ba[t.squadMode]}}function P3(t,e,n){let i=t.me,s,r,o;if(t.squadMode==="guide"){let a=1/0;for(let u of e){let h=u.target,d=qe(i,h)+qe(u,h)*.6-(h===i.target?45:0);d<a&&(a=d,s=h)}o=e.filter(u=>u.target===s);let l=o.some(u=>u.role==="left"),c=o.some(u=>u.role==="right");l&&c?r="cross":l||c?r=l?"right":"left":r=tt(s,o[0])>0?"left":"right"}else t.autopilot&&(s=n.reduce((a,l)=>qe(i,a)<qe(i,l)?a:l),r="hunt");(i.target!==s||i.role!==r)&&(i.decision=0,i.cut=i.counter=i.task=null),i.target=s,i.role=r,i.levelOrder=i.rampOrder=null,o&&!t.autopilot&&!t.mapPilot&&!t.broadcast&&!t.replay&&!t.archived&&(t.guide=r1(t,o,Mn),i.role=t.guide.phase==="cut"?"cross":t.guide.flank<0?"left":"right")}function Dm(t,e){let n=t.bikes.filter(i=>i.alive);for(let i of t.squads){if(e&&e!==i)continue;let s=i.filter(o=>o.alive),r=n.filter(o=>o.team!==i[0].team);if(t.guide&&i===t.me.squad&&(t.squadMode!=="guide"||t.autopilot||t.mapPilot||!t.me.alive||s.length<2||!r.length)&&(t.guide=null),!s.length||!r.length){i.commander&&(i.commander.plan=null);continue}if(t.district&&t.mode===0){i.commander??(i.commander=new bh);let o=i===t.me.squad&&t.me.alive&&s.length>1&&t.squadMode!=="cover",a=o?s.filter(l=>l!==t.me):s;if(i.commander.coordinate(t,i,a,r,D1),o&&(P3(t,a,r),t.squadMode==="guide")){let l=t.me;i.commander.plan.orders.unshift({bike:l,target:l.target,role:l.role,manual:!t.autopilot})}}else D1(t,i,s,r)}}function B1(t,e,n){e.commander?.drive(t,n,tl,Mn);let i=t.me;e===i.squad&&i.alive&&t.squadMode==="ignore"&&e.some(s=>s!==i&&s.alive)&&(i.clock=t.time,i.intent=n??tl(i,t))}var Vi=t=>t.role==="attack"||t.role==="duel";function k3(t,e,n,i){let s=i.length===1;s&&(t.duelSince??(t.duelSince=t.time));let r=s?"duel":"attack",o,a=1/0;for(let l of i){let c=qe(n,l),u=c+(je(n,l)<-8?12:0)-(l.jumpLock>1.5&&c<60?8:0)-(n.role===r&&l===n.target?14:0);u<a&&(a=u,o=l)}(n.role!==r||n.target!==o)&&(n.plan=n.gambit=n.slash=n.counter=n.cut=n.climb=n.paceRival=null,n.decision=n.yieldUntil=n.regroupUntil=n.escapeUntil=n.curve=0,n.attackSince=t.time,n.push=!1),n.task=n.shortcut=n.levelOrder=n.rampOrder=e.runner=null,n.role=r,n.target=e.target=o}function D1(t,e,n,i){if(n.length===1&&!e.some(l=>l.alive&&l!==n[0])){k3(t,e,n[0],i);return}let s=n.some(l=>l.task?.trap&&l.target===e.target);if(!e.target?.alive||!s&&t.time>=e.replan){let l=1/0;for(let c of i){let u=n.map(d=>qe(d,c)).sort((d,f)=>d-f),h=u[0]+(u[1]||0)*.62+i.filter(d=>d!==c&&d.team===c.team&&qe(d,c)<24).length*8;e.commander&&(h+=e.commander.approach(n,c)),c===e.target&&(h-=22),h<l&&(l=h,e.target=c)}e.replan=t.time+.85}let r=e.target;C1(t,e,n,r);let o=n.filter(l=>!l.shortcut);if(Qv(t,e,o,i,Pc)){_h(t,o,Mn),e.runner&&(e.runner.role="runner",e.runner.task=null,e.runner.target=r);return}for(let l of n)(l.task||l.target!==r)&&(l.decision=0,l.task=null,l.counter=null,l.cut=null),l.target=r,l.previous=l.role,l.role=l.shortcut?"runner":"hunt";function a(l,c){let u=1/0,h;for(let d of o){let f=c(d)-(d.previous===l?23:0);f<u&&(u=f,h=d)}return h&&(h.role=l,o.splice(o.indexOf(h),1)),h}if(n.length>1){let l=a("drop",c=>c.y>r.y+6||F1(c)||c.air&&c.takeoff?.dive?qe(c,r)-c.y*4:1/0);if(o.length>=2){let c,u=1/0,h=(d,f)=>Me(je(r,d)-8)*.88+Me(tt(r,d)-f*10)+cn(0,-f*tt(r,d))*.85+(d.previous===(f<0?"left":"right")?-24:0);for(let d of o)for(let f of o)if(d!==f){let g=h(d,-1)+h(f,1);g<u&&(u=g,c=[d,f])}c[0].role="left",c[1].role="right",o=o.filter(d=>!c.includes(d))}o.length&&a("cross",c=>Me(je(r,c)-38)+Me(tt(r,c)))}for(let l of n){if(l.role==="hunt"&&n.length===1&&i.length>1){let c=i.reduce((u,h)=>qe(u,l)<qe(h,l)?u:h);i.some(u=>u.team===c.team&&u!==c&&u.alive)&&(l.role="evade"),l.target=c}l.role!==l.previous&&(l.decision=0)}}function Pc(t,e,n,i,s){let r=t.grid.get(Fi(n,i));if(!r)return 1/0;let o=1/0;for(let a of r){if(t.time-a.age>tn||(a.rider===e||a.rider===e.simulation)&&e.distance-a.d<4)continue;let l=n-a.x,c=i-a.z,u=ee((l*a.dx+c*a.dz)*a.inv,0,1),h=s-a.y-(a.to.y-a.y)*u,d=a.normal||a.to.normal;if(d){let f=l-u*a.dx,g=c-u*a.dz,x=h+.95,m=ee(f*d.x+x*d.y+g*d.z,0,ft);o=si(o,(f-d.x*m)**2+(g-d.z*m)**2+(x-d.y*m)**2);continue}h>ft||h<-1.84||(o=si(o,(l-u*a.dx)**2+(c-u*a.dz)**2))}return o}function Lh(t,e,n){let i=cn(24,e.speed),s=je(e,t),r=tt(e,t),o=ss(r)||1,a=ee((Me(r)-2)/cn(26,t.speed),.1,3);for(let c=0;c<4;c++){let u=ee(i*a+n-s,-70,70);a=ee(rs(u,r)/cn(29,t.speed),.12,3.8)}let l=i*a+n;return _n(e,l,-o*ee(10-Me(r)*.35,0,9))}function z3(t,e){let n=t.target||e.me,i=qe(t,n),s=je(n,t),r=tt(n,t),o=!1,a=!1,l=!1,c=!1,u,h=t.task?.active&&t.task.phase==="dropCut";if(h)u=t.task.goal,c=!!t.task.jump&&!t.air,o=t.task.boost,l=t.task.coast,a=t.task.slow;else if(t.elite&&t.role==="evade")u=_n(t,38,0);else if(t.role==="evade"){let m=1/0,p=1/0,v=1/0;for(let _ of e.bikes)if(_.alive&&_.team!==t.team&&Me(_.y-t.y)<4){let y=je(t,_),M=tt(t,_);if(y+cn(0,_.speed-t.speed)*.45<-4||y>25)continue;M<0?m=si(m,Me(M)):p=si(p,M),y>0&&Me(M)<4&&(v=si(v,y))}(m<12&&p<12||si(m,p)<5.2&&v<21)&&(t.runUntil=e.time+1.25),o=t.runUntil>e.time,v<8&&si(m,p)<3&&(o=!1),u=_n(t,38,0),We(...u)<ut+4&&(u=[0,0])}else if(t.air&&t.takeoff?.dive&&t.y>(t.layout?.base??0)+1.8){let m=Math.min(t.takeoff.y-2,n.air?Math.max(3.35,n.y):4.15),p=(t.vy+Math.sqrt(Math.max(0,t.vy**2+52*(t.y-m))))/26,v=Me(r)/Math.max(.055,p),_=Me(Co(t.yaw-n.yaw)),y=v/cn(.54,_);a=t.speed>y+2.4,l=y<36,o=y>46,u=_n(t,30,0)}else if(!t.air&&t.deck.axis&&t.f.y>0){let m=t.deck;u=m.axis==="x"?[t.f.x>0?m.x1+8:m.x0-8,(m.z0+m.z1)/2]:[(m.x0+m.x1)/2,t.f.z>0?m.z1+8:m.z0-8]}else if(t.role==="drop"&&F1(t)){let m=t.district&&Lm(t);u=t.district?m?[m.x+m.fx*90,m.z+m.fz*90]:_n(t,40,0):Me(t.x)>135?[ss(t.x)*71,ss(t.z)*43]:[0,ss(t.z)*55]}else if(t.role==="drop"&&t.y>n.y+5){let m=(3.4+Math.sqrt(11.559999999999999+52*cn(0,t.y-n.y-4.4)))/26,p=Lh(t,n,25+t.style*3),v=je(n,t),_=v/cn(23,n.speed),y=Co(t.yaw-n.yaw),M=Me(y)>.46,A=t.deck;if(!t.air&&_>m+1.48&&!M){if(u=_n(t,34,0),A.road){let E=A.road,b=ss(t.f.x*E.dx+t.f.z*E.dz)||1,T=E.point(E.s(t.x,t.z)+34*b,ee(E.w(t.x,t.z),-9,9));u=[T.x,T.z]}}else{u=p;let E=t.x+t.f.x*4.85,b=t.z+t.f.z*4.85;!t.air&&Qt(t,E,b,t.y+.1).height(E,b)<t.y-5&&(c=Me(r)>14&&Me(r)<64,a=Me(r)<24,o=Me(r)>38)}}else if(t.task?.active){if(t.task.drive&&t.task.expires>e.time&&!t.air)return t.aim=t.task.goal,t.dropOK=!1,{...t.task.drive};u=t.task.goal,o=t.task.boost,l=t.task.coast,a=t.task.slow,c=!!t.task.jump&&!t.air&&t.jumpLock<=0&&t.energy>=.32}else if(Vi(t)){let m=zm(t,n,e,s,r,i);u=m.goal,o=m.boost||i>35&&je(t,n)>5&&!m.slow,a=m.slow}else if(t.role==="left"||t.role==="right"){let m=t.role==="left"?-1:1,p=ee(2.35+cn(0,i-6)*.18,2.4,10.5),v=ee((Me(r)-p)/30+.32,.28,1.8),_=cn(23,n.speed)*v+5;s>_-2&&Me(r)>9&&(_=s+cn(3,18-Me(r)*.3)),u=_n(n,_,p*m),a=s>7&&Me(r)<13&&t.speed>n.speed+3,l=s>5&&Me(r)<14&&n.speed<40,o=s<-7&&i>15}else t.role==="cross"?(!t.cut||e.time>t.cut.until||t.cut.target!==n?(u=Lh(t,n,15+3*t.style),Me(r)<9&&s>4&&Me(Co(n.yaw-t.yaw))>.48&&(t.cut={goal:_n(t,33,0),until:e.time+.56,target:n})):u=t.cut.goal,o=Me(r)>48&&s<35):(u=Lh(t,n,5+3*t.style),o=i>44&&s<0);if(!t.district&&!t.air&&!t.deck.axis&&t.y<1&&n.y>9&&i>60&&t.role!=="evade"){let m=ss(t.x)||1,p=ss(t.z)||1;Me(t.x)>70?u=Me(t.x)>129&&Me(Me(t.z)-43)<16?[m*71,p*43]:[m*146,p*43]:u=Me(t.z)>129&&Me(t.x)<18?[0,p*66]:[0,p*146]}if((t.elite||t.push&&t.role==="hunt")&&!t.task?.active&&!t.air&&!t.deck.axis&&!Vi(t)&&t.role!=="evade"&&Me(t.y-n.y)<3)if(i<50&&(s>3||t.role==="hunt"||t.role==="cross")){let m=zm(t,n,e,s,r,i);u=m.goal,o=m.boost,a=!!m.slow}else s<0&&i>25&&(o=!0);let d=e.mode===1&&t.team===1,f=(Vi(t)||d||V1(e))&&!t.task?.active&&t.role!=="evade"&&!t.levelOrder;if(t.dropOK=!!h||f&&e.time<t.regroupUntil&&n.y<t.y-8,!h&&t.district&&!t.air&&!t.deck.axis&&!(e.time<t.regroupUntil)){let m=Math.round((t.y-(t.layout?.base??0))/16);t.perch=si(t.layout?.top??2,t.levelOrder??z1[t.i%z1.length]),t.tier!==void 0&&m<t.tier&&(t.perchAt=e.time+12),t.tier=m;let p=!f&&!t.task?.active&&m<t.perch&&e.time>(t.perchAt||0)&&i>45,v=t.task?.phase==="rimClimb"||!t.task?.rim&&n.y>t.y+8&&!(n.air&&n.vy<0)&&!(f&&(n.bank||n.air||n.deck.axis&&n.f.y<0));f&&!v&&(t.climb=null);let _=n.y<t.y-8&&rs(n.x-t.x,n.z-t.z)<50+(t.y-n.y)*1.5;if(v||p&&n.y<t.y+8&&!_){let y=Lm(t);y?u=[y.x+y.fx*60,y.z+y.fz*60]:u=C3(t,n,e)||u}else if(n.y<t.y-8&&t.deck.h>(t.layout?.base??0)+1){let y=rs(n.x-t.x,n.z-t.z),M=t.deck;M.cuts?(t.dropOK=!0,u=L1(t,n)||u):y<(m===t.perch?30:50)+(t.y-n.y)*1.5?(t.dropOK=!0,t.role!=="drop"&&(u=L1(t,n)||u)):f?(t.dropOK=!0,u=Lh(t,n,0)):Qt(t,n.x,n.z,t.y+.1).height(n.x,n.z)>t.y-1?u=[n.x,n.z]:u=[ee(n.x,M.x0+14,M.x1-14),ee(n.z,M.z0+14,M.z1-14)]}}if(n.bank&&!t.task?.rim&&!t.air&&t.y>=0&&t.task?.phase!=="insideLine"&&t.task?.phase!=="relay"){let m=ee(i/cn(34,t.speed),.28,3.8)*n.speed+24,p=wt(n.bank.s+m*n.bank.dir);u=[p.x+p.dx*5,p.z+p.dz*5],o=i>68,a=l=!1}t.aim=u;let g=b3(t,...u),x=ee(g*1.94-t.turn*.16,-1,1);return!t.air&&Me(g)>1.24&&t.speed>38&&(a=!0),(t.brakeTime>=.165||e.time<t.releaseUntil||t.speed<30)&&(a=!1),o=o&&(t.air||Me(g)<.8),t.brakeTime&&!a&&!t.air&&(l=!1),{steer:x,gas:!l,brake:!!a,boost:o&&!a,jump:c}}var L3=fi.filter(t=>t.axis);function N1(t,e,n){if(n>17||cn(Me(t),Me(e))<108&&n<8)return!1;for(let i of L3){if(t<i.x0-1.6||t>i.x1+1.6||e<i.z0-1.6||e>i.z1+1.6)continue;let s=i.height(t,e)-n;if(s>.46&&s<4.6)return!0}return!1}function Mn(t,e,n,i,s){let r=t.x,o=t.z,a=t.yaw,l=t.speed,c=t.turn,u=t.y,h=n.jump?t.task?.phase==="dropCut"&&t.dropOK?3.4:15.8:t.vy,d=t.air||n.jump,f=.04,g=t.brakeTime,x=t.f.y,m=n.jump?34:t.elite?30:26,p=!t.elite&&Mm(t,e)&&Me(e.me.turn)>.5&&!t.air&&!e.me.air&&!t.bank&&!t.deck.axis&&!t.deck.road&&qe(t,e.me)<50,v=0,_=!t.district||t.dropOK||t.y<8||t.air;for(let y=1;y<=m;y++){let M=y*f,A=n.hook?M<n.hook?n.steer:M<n.hook*2+.06?-n.steer:0:y<=(n.bend?21:11)?n.steer:0;c+=(A-c)*(A*c<0?.45:.33);let E=n.hook?M>=n.hook&&M<n.hook+.13:n.brake&&g<.18&&y<=5;g=E?g+f:0,l=js(l,E,n.boost,n.gas,f),a+=c*dn(l,d,g)*f;let b=Co(a),T=-Ro(a),S=r,R=o,k=u,L=l*f*(d?1:Math.sqrt(cn(.52,1-x*x)));r+=b*L,o+=T*L;let F=Qt(t,r,o,u+(d?.12:1.54)),V=F.height(r,o),D=V>u+.57&&!d&&F.axis&&!F.contains(S,R);d||V<u-1.82?(d=!0,h-=26*f,u+=h*f,h<0&&u<V&&(u=V,d=!1,h=0)):(u=V,x=(u-k)/(f*l),h=ee((u-k)/f,-7,8));let I=We(r,o)-ut;!_&&u<t.y-4&&(_=!0,v+=10),t.elite&&(!t.district&&y>6&&N1(r+b*4,o+T*4,u)&&(v+=9),I<28&&y>8&&(v+=(28-I)*.045));let C=si(Pc(e,t,r+b*1.3,o+T*1.3,u),Pc(e,t,(r+S)*.5+b,(o+R)*.5+T,(u+k)*.5));if(C<.89||I<2.4||D||(t.district?kh(t,r,o,u,b,T):!d&&(um(r,o,u)||N1(r,o,u))))return{cost:v+40+(m+1-y)*7,at:M,wall:C<.89};(I<7||C<4)&&(v+=.53),!t.elite&&t.role==="duel"&&I<21&&y>10&&(v+=(21-I)*.027);for(let O of i){if(s&&(y===8||y===18)&&O.team!==t.team){let le=O.x+O.f.x*O.speed*M,ie=O.z+O.f.z*O.speed*M,Ee=O.air?O.y+O.vy*M-13*M*M:O.y,ce=rs(r-le,o-ie)+si(4,Me(u-Ee)),$=y===8?0:1;s[$]=si(s[$],ce)}if(Me(O.y-u)>3.1||M>.28&&M<=.75&&t.task?.mate===O.i&&t.task.expires>e.time&&O.task?.mate===t.i&&n.steer===t.task.drive.steer&&!!n.gas==!!t.task.drive.gas&&!!n.boost==!!t.task.drive.boost&&!!n.brake==!!t.task.drive.brake&&!n.jump||t.role==="evade"&&t.f.dot(O.f)>.73&&Me(tt(t,O))>2.05)continue;let H=(r-O.x)*O.f.x+(o-O.z)*O.f.z,J=Me((r-O.x)*O.f.z-(o-O.z)*O.f.x);if(O.team===t.team&&M<.69&&J<2.1&&H>O.speed*M+1.6&&H<O.speed*(M+.43)&&Me(b*O.f.z-T*O.f.x)>.46&&(v+=7),!(J>3.1||H<-2.7)){if(J<(t.elite?1.7:1.04)&&H<O.speed*M-1.2&&H>0&&M<(p&&O===e.me?.32:t.elite?.76:.67))return{cost:v+42+(m+1-y)*5,at:M,wall:!0};Me(H-O.speed*M)<3.2&&M<.52&&(v+=J<1.22?11:1.25)}}}return{cost:v,at:1/0}}function D3(t,e,n,i,s){if(t.role!=="evade"&&t.role!=="attack"||!e.district||t.bank||t.deck.axis||t.deck.road||t.air||n.jump||n.brake||Me(n.steer)>.6)return n;let r=1/0,o=1/0,a=0,l=!1;for(let x of i){if(x.team===t.team||Me(x.y-t.y)>2.8||Ro(x.yaw-t.yaw)<.68)continue;let m=je(t,x),p=tt(t,x);if(m+cn(0,x.speed-t.speed)*.45<-5||m>17||Me(p)>11)continue;let v=p+Co(x.yaw-t.yaw)*x.speed*.32,_=si(Me(p),Me(v))+cn(0,Me(m)-7)*.4;p<0?r=si(r,_):o=si(o,_),_<4.8&&(Me(p)-Me(v)>.55||Me(p)<3.6)&&(l=!0),m>2&&m<15&&_<4.5&&(a=ss(p))}let c=cn(r,o)<7;if(!c&&!l)return n;let u=[n],h=r>o?-1:1,d={gas:!0,boost:s};u.push({...d,steer:n.steer}),(!c||cn(r,o)>5.5)&&u.push({...d,steer:h*.33}),c&&a&&t.jumpLock<=0&&t.energy>=.32&&We(t.x,t.z)>45&&u.push({gas:!0,boost:s&&t.energy>.56,steer:a*.72,jump:!0});let f=-1/0,g=n;for(let x of u){let m=[12,16],p=Mn(t,e,x,i,m);if(p.at!==1/0)continue;let v=m[0]*.4+m[1]-p.cost*.35-Me(x.steer-n.steer)*4+(x.boost?.85:0)-(x.jump?3:0);v>f&&(g=x,f=v)}return g}function N3(t,e){let n=!1,i=!1;for(let s of e.bikes){if(!s.alive||s.team===t.team||Me(s.y-t.y)>3||s.f.dot(t.f)<.65||Me(je(t,s))>12)continue;let r=tt(t,s);Me(r)>8||(r<0?n=!0:i=!0)}return n&&i}function tl(t,e){t.role==="attack"&&!(e.time<t.escapeAfter)&&N3(t,e)&&(t.openLaneUntil=e.time+1.35,t.escapeAfter=e.time+4,t.counter=t.slash=t.gambit=t.plan=null);let n=t.role==="attack"&&e.time<t.openLaneUntil;n&&(t.role="evade");let i=F3(t,e);n&&(t.role="attack");let s=i.boost&&!i.brake&&hn(t);return t.boost&&!s&&(t.boostAfter=e.time+(e.time<t.burstUntil?1.2:.6),t.boostRequest=null),!t.boost&&s&&(t.burstUntil=e.time+.3),i.boost&&!s?{...i,boost:!1}:i}var V1=t=>t.district&&t.mode===0&&t.left<=4;function U3(t,e){let n=t.target;return!Vi(t)&&t.role!=="hunt"||t.task?.active||t.shortcut||!n?.alive||t.air||n.air||n.bank||t.deck.axis||n.deck.axis||t.deck.road||n.deck.road||Me(t.y-n.y)>3||qe(t,n)>42?(t.paceRival=null,!1):((t.paceRival!==n.i||e.time-t.paceSeen>.3)&&(t.paceRival=n.i,t.parallelSince=e.time,t.cutUntil=0),t.paceSeen=e.time,e.time<t.cutUntil?!0:(t.f.dot(n.f)<.75&&(t.parallelSince=e.time),e.time-t.parallelSince<(Vi(t)?1.35+t.style*.3:3.5+t.style)?!1:(t.cutUntil=e.time+1.4,t.parallelSince=t.cutUntil,!0)))}function F3(t,e){if(t.bank){let g=t.bank,x=t.target,m=(x?.x??0)-t.x,p=(x?.z??0)-t.z,v=m*g.dx+p*g.dz,_=m*g.tx+p*g.tz,y=g.age>1.1&&v>14&&v<114&&_>0&&Me(_-v)<39,M=wt(g.s+g.dir*t.speed*.36),A=Pc(e,t,M.x,M.z,t.y)<1.9;return y||A||g.age>(Vi(t)?2.1:5.3)||g.age>1.7&&_<-40&&!g.bend?(t.plan=null,{gas:!0,steer:g.dir,jump:(A||y&&v>34)&&t.jumpLock<=0&&t.energy>=.32}):{gas:!0,steer:0,boost:t.elite&&(t.boost||t.energy>.68)}}if(t.task?.phase!=="insideLine"&&!t.air&&t.district&&t.speed>om&&t.bankLock<=0&&Math.abs(t.y)<.05){let g=We(t.x,t.z);if(g<34){let x=wt(zn(t.x,t.z)),m=-t.f.x*x.dx-t.f.z*x.dz;if(m>.15&&m<.73&&(t.target?.bank||t.role==="evade"||g<23||t.elite)){let p=ss(t.f.x*x.dz-t.f.z*x.dx),v=ee((m-.44)*p*2,-.48,.48);if(Pc(e,t,t.x+t.f.x*9,t.z+t.f.z*9,t.y)>2)return t.plan=null,{gas:!0,steer:v}}}}if(t.plan&&e.time<t.decision)return t.plan;if(!t.squad.commander&&!t.task&&t.elite&&!Vi(t)){let g=t.target,x=g?.alive?qe(t,g)-10:1/0;for(let m of e.bikes)if(m.alive&&m.team!==t.team){let p=qe(t,m)-(m.jumpLock>2?12:0);p<x&&p<49&&(g=m,x=p)}t.target=g}let n=(Vi(t)||V1(e))&&U3(t,e);if(t.push=n||t.role==="duel"&&e.time-e.duelSince>(t.elite?3:4)||!!t.elite&&t.role==="hunt",t.counter&&e.time>=t.counter.at&&e.time<t.counter.end&&!t.air){let g={steer:t.counter.steer,brake:e.time<t.counter.at+.13,gas:!0};if(Mn(t,e,g,[]).at>.28)return t.decision=e.time+.045,t.plan=g}let i=R3(t,e),s=t.task?.active||i||n?null:R1(t,e),r=e.bikes.filter(g=>g.alive&&g!==t&&Me(g.x-t.x)<72&&Me(g.z-t.z)<72),o=hn(t),a=D3(t,e,s||z3(t,e),r,o);t.boost&&e.time<t.burstUntil&&a.gas&&!a.brake&&!a.jump&&!t.task?.active&&Me(a.steer)<.6&&(a.boost=!0),(!o||a.brake)&&(a.boost=!1);let l=Mn(t,e,a,r),c=a,u=l.cost,h=!t.air&&t.jumpLock<=0&&t.energy>.32;if(l.wall&&l.at>.49&&h&&t.role==="evade"&&(u=0),t.role==="evade"&&l.at===1/0&&u<10&&(u=0),l.wall&&l.at<=.49&&l.at>=(t.elite?.3:.21)&&h){let g={...a,jump:!0,brake:!1};Mn(t,e,g,r).at>1.12&&(c=g,u=0)}if(u>4){for(let g of[-1,-.54,0,.54,1])for(let x of[!1,!0]){if(x&&(t.brakeTime>=.19||t.speed<29||e.time<t.releaseUntil&&l.at>.36))continue;let m={steer:g,brake:x,gas:!0},p=Mn(t,e,m,r).cost+Me(a.steer-g)*3+(x?3:0)+Me(t.turn-g)*.75;p<u&&(c=m,u=p)}if(u>18&&h&&t.role!=="evade")for(let g of[a.steer,-1,1]){let x={steer:g,jump:!0,gas:!0},m=Mn(t,e,x,r).cost+12+Me(a.steer-g)*2;m<u&&(u=m,c=x)}}let d=t.target;if(!s&&(Vi(t)||t.elite&&!t.task?.active)&&!t.air&&!d.air&&!t.deck.axis&&!d.deck.axis&&!c.jump&&Me(t.y-d.y)<2&&qe(t,d)<50&&u<25){let g=Ya(d),x=t.apex?r.filter(v=>v!==d&&!v.air&&!v.bank&&Me(v.y-t.y)<2&&qe(t,v)<25&&je(v,t)>1).map(v=>({paths:Ya(v),weight:v.jumpLock>1?1.45:.9})):null,m=v=>{let _=ja(t,v,g);if(x)for(let y of x)_+=y.weight*ja(t,v,y.paths);return _*4.6-.42*Me(v.steer-t.turn)-.5*Me(v.steer-a.steer)},p=cn(.48,m(c));for(let v of t.elite?[-1,-.82,-.62,-.35,0,.35,.62,.82,1]:[-1,-.55,0,.55,1])for(let _=0;_<3;_++){if(_===1&&(!o||t.speed>55)||_===2&&(t.speed<33||t.brakeTime>=.165||e.time<t.releaseUntil))continue;let y={steer:v,gas:!0,boost:_===1,brake:_===2},M=m(y);if(M<=p+.05)continue;let A=Mn(t,e,y,r);if(A.at!==1/0||A.cost>9)continue;let E=M-.36*A.cost;E>p+.05&&(c=y,p=E)}}if(!t.elite&&t.push&&!c.jump&&!t.air&&Me(t.y-d.y)<3){let g=je(d,t),x=tt(d,t);if(g>4&&g<32&&Me(x)<22&&Ro(d.yaw-t.yaw)>.2){let m={steer:-ss(x||1),gas:!0,brake:t.speed>32&&t.brakeTime<.15,boost:!1};Mn(t,e,m,r).at>.75&&(c=m)}}if(!s&&(Vi(t)||t.elite&&!t.task?.active)&&!c.jump&&!t.air&&Me(t.y-d.y)<2&&!t.deck.axis&&!d.air){let g=je(d,t),x=tt(d,t);if(g>5&&g<34&&Me(x)>2.25&&Me(x)<17&&Ro(d.yaw-t.yaw)>.86&&!(e.time<t.rearm)){let m=Ya(d),p=1.15;for(let v of[.27,.32,.37,.42,.47,.52]){let _={steer:-ss(x),gas:!0,hook:v},y=ja(t,_,m);y>p&&Mn(t,e,_,r).at===1/0&&(c=_,p=y)}c.hook&&(t.counter={steer:-c.steer,at:e.time+c.hook,end:e.time+c.hook*2},t.rearm=t.counter.end+.35)}}if(Vi(t)&&!c.jump&&!t.air&&Me(t.y-d.y)<2&&Ro(d.yaw-t.yaw)>.86&&je(d,t)<8&&je(d,t)>-38&&Me(tt(d,t))<19&&o&&!c.brake&&Me(c.steer)<.48){let g={...c,boost:!0,gas:!0};Mn(t,e,g,r).at===1/0&&(c=g)}if(!s&&!t.task?.active&&t.elite&&!t.air&&!c.jump&&!c.hook&&!c.brake&&Me(a.steer)<.48&&o&&qe(t,d)<65){let g={...c,gas:!0,boost:!0};Mn(t,e,g,r).at===1/0&&(c=g)}let f=e.mode===1&&t.task?.active;if(t.elite&&!f&&!c.hook&&!t.deck.axis){let g=Mn(t,e,c,r);if(g.at<.94||c.jump||g.cost>6||t.air&&t.vy<0){let x=p=>{let v=Mn(t,e,p,r),_=Me(p.steer-t.turn)*.47+Me(p.steer-a.steer)*1.8;return(v.at===1/0?Math.min(v.cost,22):85+145*cn(0,1.42-v.at))+_+(p.jump?8:0)+(p.brake?2:0)},m=x(c);if(m>5)for(let p of[-1,-.82,-.6,-.33,0,.33,.6,.82,1])for(let v=0;v<4;v++){if(v===1&&(t.speed<30||t.brakeTime>.16)||v===2&&!h||v===3&&(t.air||Math.abs(p)<.8))continue;let _={steer:p,gas:!0,brake:v===1,jump:v===2,bend:v===3},y=x(_);y<m&&(m=y,c=_)}}}if(!t.boost&&c.boost&&!c.jump&&t.role!=="evade"){if(t.boostRequest??(t.boostRequest=e.time),e.time-t.boostRequest<.1){let g={...c,boost:!1};Mn(t,e,g,r).at===1/0&&(c=g)}}else t.boostRequest=null;if(c=a1(t,e,c,l,r,Mn),t.elite||t.task?.pair){let g=P1(t,e,c,r,Mn);g!==c&&(t.mistake=null),c=g}return t.braking&&!c.brake&&(t.releaseUntil=e.time+.39),t.decision=e.time+(l.wall||c.brake||Vi(t)?.048:.084)+.009*t.style,t.elite&&(t.decision=e.time+(t.decision-e.time)*.7),t.escapeUntil>e.time&&(t.decision=t.escapeUntil),c.hook&&(t.decision=t.counter.at),t.mistake?.until>e.time&&(t.decision=si(t.decision,t.mistake.until)),t.plan=c}var Nm={ambush:[w("\u524D\u8DEF\u8BBE\u4F0F","Ambush"),90,24],attack:[w("\u4E3B\u52A8\u622A\u51FB","Intercept"),16,0],duel:[w("\u6B8B\u5C40\u5BF9\u51B3","Duel"),16,0],break:[w("\u62C9\u5F00\u7A81\u56F4","Break free"),38,14],relief:[w("\u63A9\u62A4\u622A\u51FB","Cover"),30,0],press:[w("\u8D34\u8EAB\u538B\u8FEB","Pressure"),10,4],catch:[w("\u843D\u70B9\u622A\u51FB","Intercept"),55,0],seal:[w("\u4FA7\u8DEF\u5C01\u9501","Block side"),26,-6],mark:[w("\u5206\u5934\u76EF\u9632","Mark"),18,5],reserve:[w("\u7EB5\u6DF1\u8865\u9632","Backstop"),66,12],left:[w("\u5DE6\u7FFC\u5305\u5939","Left flank"),26,-13],right:[w("\u53F3\u7FFC\u5305\u5939","Right flank"),26,13],cross:[w("\u524D\u65B9\u6A2A\u5207","Cut across"),46,0],drop:[w("\u9AD8\u5904\u98DE\u964D","Dive"),18,0],runner:[w("\u7ED5\u8DEF\u622A\u51FB","Flank"),70,0],hunt:[w("\u6B63\u9762\u8FFD\u51FB","Pursue"),14,0],evade:[w("\u62C9\u5F00\u8DDD\u79BB","Evade"),-40,0]},Fr={rimEntry:w("\u62A2\u5148\u4E0A\u5899","Wall entry"),rimSweep:w("\u722C\u5899\u5C01\u7EBF","Wall sweep"),rimReturn:w("\u79BB\u5899\u6362\u4F4D","Exit the wall"),rimRelay:w("\u5185\u5708\u63A5\u529B","Inside relay"),rimClimb:w("\u51FA\u96A7\u9053\u63A5\u5E94","Return to street"),rimLanding:w("\u622A\u51FB\u79BB\u5899","Cover wall exit"),rimVault:w("\u8D8A\u8FC7\u961F\u53CB\u5149\u5899","Vault the team trail"),rimGuard:w("\u5730\u9762\u8865\u9632","Guard the landing"),relay:w("\u5F2F\u9053\u63A5\u529B","Bend relay"),rush:w("\u9519\u901F\u62A2\u4F4D","Surge past"),escortPass:w("\u63A9\u62A4\u8D85\u8F66","Supported pass"),cut:w("\u524D\u65B9\u6A2A\u5207","Cut across"),evade:w("\u907F\u9669\u6362\u7EBF","Change line"),post:w("\u62A2\u5360\u4F0F\u51FB\u70B9","Stage ambush"),spring:w("\u6A2A\u5207\u5C01\u8DEF","Spring trap"),merge:w("\u8F6C\u5165\u8DDF\u9632","Shadow"),vault:w("\u8DC3\u5899\u6362\u4FA7","Vault"),peel:w("\u4E24\u7FFC\u8BA9\u7EBF","Peel off"),dropCut:w("\u98DE\u964D\u6A2A\u5207","Dive cut"),rescue:w("\u622A\u51FB\u89E3\u56F4","Rescue"),screen:w("\u4FA7\u7FFC\u63A9\u62A4","Screen"),insideLine:w("\u5185\u7EBF\u63A5\u5E94","Inside line"),leap:w("\u7A7A\u4E2D\u622A\u51FB","Air cut"),landing:w("\u5C01\u5835\u843D\u70B9","Trap landing"),wait:w("\u7B49\u5F85\u63A5\u5E94","Wait"),cover:w("\u9884\u5224\u8DF3\u8DC3","Cover jump"),pincerLeft:w("\u5DE6\u4FA7\u903C\u8FD1","Close left"),pincerRight:w("\u53F3\u4FA7\u903C\u8FD1","Close right"),pairCut:w("\u62A2\u5148\u6A2A\u5207","Cut ahead"),stageLanding:w("\u51C6\u5907\u622A\u843D","Cover drop"),guardJump:w("\u63A5\u5E94\u9632\u8DF3","Guard jump"),guardTurn:w("\u5C01\u5835\u8F6C\u5411","Block turn"),yield:w("\u9519\u5F00\u8BA9\u884C","Yield")};function H1(t,e=t.role){return e===t.role&&t.huntOrder&&Fr[t.huntOrder]?Fr[t.huntOrder]:e===t.role&&t.yieldUntil>t.clock?w("\u9519\u5F00\u8BA9\u884C","Yield"):e===t.role&&t.levelOrder&&!t.task?.active&&t.climb&&t.climb.seen>=t.clock-.12?t.layout?.base<0?w("\u8FD4\u56DE\u5730\u9762","To street"):t.levelOrder===2?w("\u9AD8\u4F4D\u8FC2\u56DE","High route"):w("\u4E2D\u5C42\u8FC2\u56DE","Mid route"):e===t.role&&t.task?.active&&Fr[t.task.phase]?Fr[t.task.phase]:Nm[e]?.[0]}var Um=120,{abs:O3,hypot:B3,min:G1,max:V3,round:H3}=Math,W1=new Set(["cut","spring","pairCut","dropCut","leap","landing"]);function X1(t){if(t.mode!==1||!t.district||t.replay||t.classic||t.archived)return null;let e=t.squads[1],n=t.me,i=[],s=[],r=t.bikes.map(()=>[]),o=[],a=[],l=[],c=t.bikes.map(x=>x.energy),u=0,h;function d(x,m){let p=x.i,v=r[p],_=x.task?.active?x.task.phase:"approach",y=v.at(-1);(!y||y.role!==x.role||y.phase!==_)&&(y={id:i.length,i:p,role:x.role,phase:_,start:m,end:m,closest:1/0,allyGap:1/0,supported:0,near:0,energyIn:c[p],jumps:0,boosted:0,braking:0,orders:{},victims:[]},v.push(y),i.push(y)),y.end=m,y.energyOut=c[p]=x.energy,x.boost&&y.boosted++,x.braking&&y.braking++,x.huntOrder&&(y.orders[x.huntOrder]=1+(y.orders[x.huntOrder]||0)),x.takeoff?.time===t.time&&(y.jumps++,y.launch??(y.launch=m)),o[p]&&!x.air&&(y.landing=a[p]=m),o[p]=x.air;let M=x.p.distanceTo(n.p);y.entryGap??(y.entryGap=M),y.exitGap=M,M<y.closest&&(y.closest=M,y.nearest=m);let A=M<=35;A&&y.near++;let E=!1,b=!1;for(let F of e)F===x||!F.alive||(b=!0,y.allyGap=G1(y.allyGap,x.p.distanceTo(F.p)),A&&F.p.distanceToSquared(n.p)<=50**2&&(E=!0));E&&y.supported++,A&&b&&!E&&(y.alone=(y.alone||0)+1);let T=l[p],S=x.trail.at(-1);if(!S||S.age!==t.time||(l[p]=S,!T||M>64))return;let R=tt(n,T),k=tt(n,S),L=je(n,S);if(!(R<0==k<0||L<1.6||L>60||O3(k-R)<.46*B3(T.x-S.x,T.z-S.z))&&(y.crossings=(y.crossings||0)+1,!y.cross)){y.cross=m;for(let F=v.length-2;F>=0&&m-v[F].end<=60;F--){let V=v[F];W1.has(V.phase)&&!V.cross&&(V.followThrough??(V.followThrough=m))}y.lead=L,y.height=S.y-n.y}}function f(x,m,p){let v=x.i,_=x.killer,y=x.strike?.age,M=y==null?m:V3(1,G1(m,H3(y*Um))),A=_>0?r[_].findLast(T=>T.start<=M&&M<=T.end):null,E={i:v,tick:m,owner:_,emitted:M,source:A?.id,type:x.fall?"fall":x.strike?"wall":"terrain",cause:x.cause,loss:_<0?"terrain":_===v?"self":_===0?"opponent":"friendly",age:y==null?null:t.time-y,afterExit:_>0&&t.bikes[_].deadAt<t.time,air:!!x.air,sinceLanding:x.air||!a[v]?null:(m-a[v])/Um,lock:x.jumpLock,energy:x.energy,speed:x.speed};if(!v){E.loss=null,h=E,A&&(A.block=E);return}let b=r[v].at(-1);E.row=b.id,E.task=b.phase==="approach"?b.role:b.phase,E.remaining=p,b.loss=E,s.push(E),A&&_!==v&&A.victims.push(E)}function g(){let x=t.stepN;if(x<=u)return;u=x;for(let p of e)(p.alive||p.deadAt===t.time)&&d(p,x);let m=e.reduce((p,v)=>p+Number(v.alive),0);for(let p of e)p.deadAt===t.time&&f(p,x,m);n.deadAt===t.time&&f(n,x,m)}return{rows:i,losses:s,sample:g,get finish(){return h}}}function Io(t){return t.loss?t.loss.loss:t.victims.length?"source":t.block?null:t.alone>=Um&&!t.supported?"alone":!t.cross&&!t.followThrough&&(W1.has(t.phase)||(t.orders.cut||0)>=30)&&t.end-t.start+1>=36&&t.closest<30?"miss":null}function Or({tape:t,tasks:e}){let n=t.map(()=>0),i=e.map(()=>0);return(s,r)=>{let o=s.i,a=e[o][i[o]];if(a?.[0]===r.stepN){i[o]++;let[,h,d,f,g,x]=a;s.target=r.bikes[h],s.role=d,s.task=f?{active:!0,phase:f,goal:g==null?null:[g,x]}:null}let l=t[o][n[o]];if(l?.[0]!==r.stepN)return s.intent;n[o]++;let[,c,u]=l;return{steer:c,gas:!!(u&1),brake:!!(u&2),boost:!!(u&4),jump:!!(u&8)}}}var j1=120,Fm=()=>{},G3=[6,12,24,36,54,78,108,144,180],Z1=[];for(let t of["turn","brake","boost","jump"])for(let e of[0,-1,1,-.5,.5])Z1.push({action:t,steer:e});function q1(t,e){let n=t.restore(Fm);n.stepN=e.stepN,n.time=e.time;let i=new Map;for(let r of e.bikes){let o=n.bikes[r.i];Object.assign(o,r,{squad:o.squad,p:r.p.clone(),f:r.f.clone(),u:r.u.clone(),r:r.r.clone(),wallStart:r.wallStart?.clone(),parts:null,bank:r.bank?{...r.bank}:null,flare:null,trail:[]});for(let a of r.trail){let l=a.clone();l.age=a.age,l.d=a.d,l.cap=a.cap,l.normal=a.normal,a.to&&(l.rider=o,l.dx=a.dx,l.dz=a.dz,l.inv=a.inv,i.set(a,l));let c=o.trail.at(-1);c&&(c.to=l),o.trail.push(l)}}for(let[r,o]of e.grid){let a=[];for(let l of o){let c=i.get(l);c&&a.push(c)}a.length&&n.grid.set(r,a)}let s=t.tape.map(r=>r.filter(([o])=>o>n.stepN));return n.replay=Or({tape:s,tasks:s.map(()=>[])}),n}function K1(t,e,n){let i=t.replay,s=t.bikes[e.i],r={i:e.i,intent:s.intent},{action:o,steer:a,start:l,frames:c}=n;return t.replay=(u,h)=>u!==s?i(u,h):(r.intent=i(r,h),h.stepN>e.tick?{steer:0,gas:!0}:h.stepN<l||h.stepN>=l+c?r.intent:{gas:!0,steer:a,boost:o==="boost",brake:o==="brake",jump:o==="jump"&&h.stepN===l}),t}function Om(t,e,n){return{restore:i=>K1(t.restore(i),e,n)}}function Y1(t,e,n){return e.bikes[n.i].alive&&e.squads[1].every(i=>i.alive||i.deadAt>=(t.bikes[i.i].deadAt??1/0))}function*Dh(t,e,n){for(;!t.over&&t.stepN<e&&t.bikes[n].alive;)t.step(1/j1,null),t.stepN%48===0&&(yield)}function*J1(t,e,n){let i=Math.min(n.tick+60,t.stepN),s=e.restore(Fm),r=[];for(let a of G3.slice().reverse())a>n.tick||(yield*Dh(s,n.tick-a,n.i),r.push(q1(e,s)),yield);yield*Dh(s,n.tick,n.i);let o=s.bikes[n.i];if(o.alive||s.stepN!==n.tick||o.killer!==n.owner)throw Error("The recorded impact could not be reproduced");for(let a of r.reverse()){let l=a.bikes[n.i];for(let c of Z1){if(c.action==="jump"&&(l.air||l.bank||l.jumpLock>1/j1||l.energy<.32)||c.action==="boost"&&l.energy<=(l.boost?0:.14))continue;let u={start:a.stepN+1,frames:Math.min(24,n.tick-a.stepN),...c};yield;let h=K1(q1(e,a),n,u);if(yield*Dh(h,i,n.i),!Y1(t,h,n))continue;let d=Om(e,n,u).restore(Fm);if(yield*Dh(d,i,n.i),!!Y1(t,d,n))return{...u,survivedThrough:d.stepN,earlyWin:d.over&&!d.me.alive}}}return null}var $1=120,W3=t=>Math.floor(t*100/$1)/100,pn=t=>W3(t).toFixed(2)+"\xA0s",vs=(t,e)=>t.bikes[e].name.replace(/^✦\s*/,""),Q1=w("\u56DB\u8F66\u590D\u76D8","Hunter review"),X3={shadow:w("\u8D34\u8EAB\u8DDF\u9632","Shadow"),overtake:w("\u8D85\u8F66\u62A2\u4F4D","Overtake"),squeeze:w("\u538B\u7F29\u4FA7\u8DEF","Squeeze"),backstop:w("\u7EB5\u6DF1\u8865\u9632","Backstop"),escape:w("\u8131\u79BB\u5305\u5939","Break away")},Hm=t=>Fr[t.phase]||X3[t.phase]||Nm[t.role]?.[0]||w("\u63A5\u8FD1\u76EE\u6807","Approach");function q3(t,e){return e.type==="terrain"?e.cause||w("\u649E\u4E0A\u8FB9\u754C","Hit the boundary"):e.type==="fall"?w("\u78B0\u649E\u6454\u8F66 \xB7 ","Fall after contact \xB7 ")+vs(t,e.owner):e.owner===e.i?w("\u649E\u4E0A\u81EA\u5DF1\u7684\u5899","Own wall"):e.owner===0?w("\u649E\u4E0A\u5BF9\u624B\u7684\u5899","Rival wall"):w("\u649E\u4E0A\u961F\u53CB ","Hit ")+vs(t,e.owner)+w(" \u7684\u5899","\u2019s wall")}function Bm(t,e){let n=e.loss;return n?q3(t,n)+w(" \xB7 \u5269\u4F59 "," \xB7 ")+n.remaining+w(" \u8F86"," left"):e.block?w("\u5C01\u9501\u5BF9\u624B","Blocked the rival"):e.victims.length?e.victims[0].type==="wall"?w("\u961F\u53CB\u649E\u4E0A\u8FD9\u6BB5\u5899","Teammate hit this wall"):w("\u78B0\u649E\u5BFC\u81F4\u961F\u53CB\u6454\u8F66","Contact caused a teammate to fall"):e.followThrough?w("\u8F6C\u5165\u4E0B\u4E00\u6BB5\u6A2A\u5207","Continued into a cut"):e.cross?w("\u8F66\u5C3E\u6A2A\u8FC7\u524D\u8DEF","Crossed the rival\u2019s heading"):Io(e)==="alone"?w("\u8FD1\u8EAB\u65F6\u7F3A\u5C11\u63A5\u5E94","No close support"):Io(e)==="miss"?w("\u672A\u6A2A\u8FC7\u5BF9\u624B\u524D\u8DEF","No crossing ahead"):e.launch?w("\u817E\u8DC3","Jump"):e.landing?w("\u843D\u5730","Landing"):w("\u6700\u8FD1\u76F8\u8DDD ","Closest gap ")+e.closest.toFixed(1)+" m"}function Y3(t,e,n){let i=n.loss,s=[];if(i){if(i.type==="wall"){let r=e.rows[i.source];s.push(w("\u7559\u5899 ","Wall laid ")+pn(i.emitted)+(r?" \xB7 "+Hm(r):"")),s.push(w("\u5899\u9F84 ","Wall age ")+i.age.toFixed(2)+" s"),i.afterExit&&s.push(w("\u7559\u5899\u8F66\u624B\u5DF2\u51FA\u5C40","Owner already out"))}i.air?s.push(w("\u7A7A\u4E2D","Airborne")):i.sinceLanding!=null&&i.sinceLanding<.6&&s.push(w("\u843D\u5730\u540E ","After landing ")+i.sinceLanding.toFixed(2)+" s"),s.push(i.lock>0?w("\u817E\u8DC3\u51B7\u5374 ","Jump cooldown ")+i.lock.toFixed(2)+" s":i.energy>=.32?w("\u80FD\u91CF\u4E0E\u51B7\u5374\u5C31\u7EEA","Charge and cooldown ready"):w("\u817E\u8DC3\u80FD\u91CF\u4E0D\u8DB3","Low jump charge")),s.push(i.speed.toFixed(1)+"\xA0m/s")}for(let r of n.victims)s.push((r.type==="wall"?pn(r.emitted)+w(" \u7559\u5899\uFF0C"," wall \xB7 "):"")+vs(t,r.i)+" "+pn(r.tick)+w(" \u51FA\u5C40"," out"));if(n.block&&s.push((n.block.type==="wall"?w("\u7559\u5899 ","Wall ")+pn(n.block.emitted)+" \u2192 ":"")+pn(n.block.tick)+w(" \u5BF9\u624B\u51FA\u5C40"," rival out")),!i){n.followThrough&&s.push(pn(n.followThrough)+w(" \u6A2A\u8FC7\u5BF9\u624B\u524D\u8DEF"," crossed ahead")),n.cross&&s.push(pn(n.cross)+w(" \u9886\u5148 "," lead ")+n.lead.toFixed(1)+w(" m\uFF0C\u5782\u76F4\u5DEE "," m \xB7 \u0394y ")+n.height.toFixed(1)+" m"),n.launch&&s.push(w("\u8D77\u8DF3 ","Launch ")+pn(n.launch)),n.landing&&s.push(w("\u843D\u5730 ","Landing ")+pn(n.landing)),Io(n)==="alone"&&s.push(w("\u72EC\u81EA\u8D34\u8FD1 ","Alone within 35 m for ")+pn(n.alone)+w("\uFF0C\u5BF9\u624B\u5468\u56F4 50 m \u5185\u6CA1\u6709\u961F\u53CB"," \xB7 no teammate within 50 m")),Io(n)==="miss"&&s.push(w("\u6700\u8FD1\u76F8\u8DDD ","Closest gap ")+n.closest.toFixed(1)+w(" m\uFF0C\u672A\u5728\u524D\u65B9 60 m \u5185\u5F62\u6210\u6A2A\u5207"," m \xB7 no crossing within 60 m ahead"));for(let[r,o]of Object.entries(n.orders))r!==n.phase&&Fr[r]&&s.push(Fr[r]+" "+pn(o));n.boosted&&s.push(w("\u51B2\u523A ","Boost ")+pn(n.boosted)),n.braking&&s.push(w("\u5236\u52A8 ","Brake ")+pn(n.braking)),!s.length&&n.entryGap-n.exitGap>5&&s.push(w("\u7F29\u77ED\u8DDD\u79BB ","Closed by ")+(n.entryGap-n.exitGap).toFixed(1)+" m"),s.length||s.push(w("\u80FD\u91CF ","Charge ")+Math.round(100*n.energyIn)+"% \u2192 "+Math.round(100*n.energyOut)+"%")}return s.join(" \xB7 ")}function ey(t,e){let n=e.loss||e.block,i=n?.tick??e.victims[0]?.emitted??e.followThrough??e.cross??e.launch??e.landing??e.nearest,s=Math.max(0,Math.min(i-300,(n?.emitted??i)-96)),r=n?n.tick:Math.min(t.stepN,i+90,t.bikes[e.i].deadAt!=null?Math.round(t.bikes[e.i].deadAt*$1):1/0),o=!e.loss&&e.block&&(e.block.afterExit||i-e.end>60)?0:e.i,a=[...new Set([0,e.i,n?.owner,e.victims[0]?.i].filter(u=>u>=0&&u!==o))],l=vs(t,e.i)+" \xB7 "+Hm(e),c=[[s,w("\u52A8\u4F5C\u524D","Lead-in")+" \xB7 "+l]];return n?.type==="wall"&&n.emitted<e.start&&c.push([n.emitted,w("\u5149\u5899\u751F\u6210","Wall laid")+" \xB7 "+vs(t,n.owner)]),e.start<=i&&c.push([e.start,l]),n?.type==="wall"&&n.emitted>=e.start&&n.emitted<i-20&&c.push([n.emitted,w("\u5149\u5899\u751F\u6210","Wall laid")+" \xB7 "+vs(t,n.owner)]),c.push([i,Bm(t,e)]),{tactical:!0,audit:!0,seed:t.seed,tag:pn(i),source:Q1,title:l,target:o,ids:a,cues:c,first:i,start:s,end:r,detail:Bm(t,e),kinds:["audit"],marks:[{kind:"audit",at:i,target:o,ids:a}]}}function Vm(t){let e=t.steer<0?w("\u5DE6\u8F6C","left"):t.steer>0?w("\u53F3\u8F6C","right"):w("\u56DE\u6B63","straight"),n=Math.abs(t.steer)===.5?w("\u534A\u5E45","half "):"";return{turn:w("\u52A0\u6CB9","Throttle"),brake:w("\u5239\u8F66","Brake"),boost:w("\u51B2\u523A","Boost"),jump:w("\u817E\u8DC3","Jump")}[t.action]+" + "+n+e+" \xB7 "+pn(t.frames)}function j3(t,e,n,i){let s=ey(t,e);s.source=w("\u539F\u59CB\u64CD\u4F5C","Original");let r=e.loss,o={...s,title:vs(t,e.i)+" \xB7 "+w("\u6539\u7EBF\u6A21\u62DF","What if"),source:w("\u4EC5\u6539\u4E00\u8F86\u8F66","One rider changed"),detail:pn(i.start)+" \xB7 "+Vm(i),alternate:Om(n,r,i),end:i.survivedThrough,first:Math.min(r.tick,i.survivedThrough),cues:[[s.start,w("\u6539\u7EBF\u6A21\u62DF \xB7 \u5176\u4F59\u56DB\u8F66\u6CBF\u7528\u539F\u64CD\u4F5C","What if \xB7 Other four inputs unchanged")],[i.start,Vm(i)],[Math.min(r.tick,i.survivedThrough),i.survivedThrough<r.tick?w("\u6A21\u62DF\u63D0\u524D\u7ED3\u675F \xB7 \u8F66\u624B\u5B58\u6D3B","Simulation ended early \xB7 Rider alive"):w("\u539F\u51FA\u5C40\u65F6\u523B \xB7 \u8F66\u624B\u5B58\u6D3B","Original crash time \xB7 Rider alive")]],marks:[{kind:"audit",at:i.start,target:e.i,ids:s.ids},{kind:"audit",at:Math.min(r.tick,i.survivedThrough),target:e.i,ids:s.ids}]};return[s,o]}function Xt(t,e){let n=document.createElement(t);return e!=null&&(n.textContent=e),n}function ty(){let t=Xt("dialog");t.id="hunterReview",t.setAttribute("aria-labelledby","hunterTitle"),document.body.append(t),t.onclose=()=>t.replaceChildren();let e=new WeakMap;function n(i,s,r,o){if(t.open||!s)return;let{rows:a,losses:l,finish:c}=s,u=Xt("header"),h=Xt("button","\xD7");h.setAttribute("aria-label",w("\u8FD4\u56DE\u7ED3\u7B97","Back to results")),h.onclick=()=>t.close();let d=Xt("h2",Q1);d.id="hunterTitle",u.append(d,Xt("small",(i.originalHunters?w("\u7ECF\u5178 ","Classic "):"")+"#"+i.seed),h);let f=Xt("div");f.className="lossTotals";let g=R=>l.filter(k=>k.loss===R).length,x=[[w("\u5B58\u6D3B","Survived"),4-l.length+" / 4"],[w("\u53CB\u4F24","Friendly"),g("friendly")],[w("\u81EA\u649E","Own wall"),g("self")],[w("\u5BF9\u624B\u9020\u6210","Rival"),g("opponent")],[w("\u5730\u5F62","Terrain"),g("terrain")]];for(let[R,k]of x){let L=Xt("span");L.append(Xt("b",k),Xt("small",R)),f.append(L)}let m=Xt("nav"),p=Xt("select"),v=Xt("div");v.className="orders",v.setAttribute("aria-live","polite"),p.setAttribute("aria-label",w("\u7B5B\u9009\u8F66\u624B","Filter by rider")),p.add(new Option(w("\u5168\u961F","All riders"),"0"));for(let R of i.squads[1])p.add(new Option(vs(i,R.i),String(R.i)));function _(R){return R.loss||R.block||R.victims.length||R.cross||R.launch||Io(R)}let y=[[w("\u5173\u952E\u52A8\u4F5C","Key moves"),_],[w("\u51CF\u5458","Losses"),R=>R.loss],[w("\u5168\u90E8","All"),()=>!0]],M=a.some(_)?0:2,A;function E(R){let k=Xt("div");k.className="reroute";let L=R.loss,F=Xt("small"),V=Xt("button"),D=O=>{V.textContent=O,V.setAttribute("aria-label",vs(i,R.i)+" \xB7 "+O)};k.append(F,V),v.append(k);function I(){let O=e.get(L);O?(F.textContent=pn(O.start)+" \xB7 "+Vm(O)+" \xB7 "+(O.survivedThrough===L.tick?w("\u4EC5\u6838\u5230\u539F\u51FA\u5C40\u65F6\u523B","Checked up to the original crash"):w("\u5B58\u6D3B\u81F3 ","Alive at ")+pn(O.survivedThrough)),D(w("\u5BF9\u6BD4\u56DE\u653E","Compare")),V.onclick=()=>o(j3(i,R,r,O),1)):(F.textContent=O===null?w("\u8FD9\u7EC4\u77ED\u64CD\u4F5C\u5747\u672A\u907F\u5F00\uFF0C\u4ECD\u53EF\u80FD\u6709\u5176\u4ED6\u8D70\u6CD5","No escape found in this set of short inputs"):w("\u53EA\u6539\u8FD9\u8F86\u8F66\u6700\u591A 0.20 \u79D2\u7684\u64CD\u4F5C","Change this rider\u2019s controls for up to 0.20 s"),D(w("\u8BD5\u7B97\u907F\u8BA9","Test escape")),V.hidden=O===null,V.onclick=C)}function C(){A?.();let O=J1(i,r,L);function H(){A=null,I()}A=H,F.textContent=w("\u6B63\u5728\u7528\u672C\u5C40\u64CD\u4F5C\u91CD\u6F14\u5E76\u6838\u5BF9\u78B0\u649E\u2026","Replaying this race and checking impacts\u2026"),D(w("\u505C\u6B62","Stop")),V.onclick=H;function J(){if(A!==H||!t.open||!k.isConnected)return;let le=performance.now()+6;try{do{let ie=O.next();if(ie.done){e.set(L,ie.value),H();return}}while(performance.now()<le);requestAnimationFrame(J)}catch{H(),F.textContent=w("\u672A\u80FD\u6838\u5BF9\u539F\u78B0\u649E\uFF0C\u53EF\u91CD\u8BD5","Could not verify the impact. Try again.")}}requestAnimationFrame(J)}I()}function b(){A?.(),T.textContent=M===1&&l.length?w("\u5176\u4F59\u56DB\u8F66\u6CBF\u7528\u539F\u64CD\u4F5C\u3002\u68C0\u67E5\u5230\u539F\u78B0\u649E\u540E 0.5 \u79D2\u6216\u8BB0\u5F55\u7ED3\u675F\uFF0C\u53EA\u9A8C\u8BC1\u8FD9\u6B21\u907F\u8BA9\u3002","Other inputs are fixed. Tests end 0.5 s after impact or at race end, whichever comes first."):S;let R=a.filter(L=>!+p.value||+p.value===L.i);for(let[L,[F,V]]of y.entries()){let D=m.children[L];D.setAttribute("aria-pressed",String(L===M)),D.textContent=F+" "+R.filter(V).length}let k=R.filter(y[M][1]);v.replaceChildren(),k.length||v.append(Xt("p",w("\u5F53\u524D\u7B5B\u9009\u4E0B\u6CA1\u6709\u8BB0\u5F55","No matching actions")));for(let L of k){let F=Xt("button"),V=Xt("span");L.loss?F.dataset.event="loss":L.block?F.dataset.event="block":Io(L)&&(F.dataset.event="risk");let D=Xt("time",pn(L.start)+" \u2013 "+pn(L.end)),I=Xt("b",vs(i,L.i)+" \xB7 "+Hm(L)),C=Xt("strong",Bm(i,L)),O=Xt("small",Y3(i,s,L));V.append(D,I),F.append(V,C,O,Xt("i","\u25B6")),F.onclick=()=>o([ey(i,L)]),v.append(F),M===1&&L.loss&&r&&E(L)}v.scrollTop=0}for(let[R]of y.entries()){let k=Xt("button");k.onclick=()=>{M=R,b()},m.append(k)}p.onchange=b,m.append(p);let T=Xt("p",w("\u70B9\u4EFB\u4E00\u52A8\u4F5C\u770B\u6162\u653E\u3002\u9EC4\u8272\u4E3A\u590D\u67E5\u7EBF\u7D22\uFF0C\u51CF\u5458\u53EA\u6309\u51FA\u5C40\u8F66\u624B\u8BA1\u3002","Select a move to replay it. Amber marks review cues. Each rider out counts once."));c&&c.owner<=0&&T.prepend(w("\u5BF9\u624B\u81EA\u884C\u51FA\u5C40\u3002","The solo rider went out unassisted. "));let S=T.textContent;t.append(u,f,m,T,v),b(),t.showModal()}return{panel:t,open:n}}var Br={arena:2,seed:6,target:0,input(t){return{gas:!0,boost:!0,steer:t<84||t>=1062?-1:t>=914&&t<950?1:0}}};function Z3(t,e,n){if(!e.air||e.h<2||e.bank)return;let i=e.x-n.x,s=e.z-n.z;for(let r of t.grid.get(Fi(e.x,e.z))||[]){if(r.rider.team===e.team||r.normal||r.to.normal||t.time-r.age>Math.min(1.6,tn))continue;let o=i*r.dz-s*r.dx;if(Math.abs(o)<1e-6)continue;let a=r.x-n.x,l=r.z-n.z,c=(a*r.dz-l*r.dx)/o,u=(a*s-l*i)/o;if(c<0||c>1||u<0||u>1)continue;let h=r.y+(r.to.y-r.y)*u,d=f=>Math.min(f.cap??ft,ft*ni(r.rider.distance-f.d));if(Math.abs(h-(e.y-e.h))<1.5&&e.y>h+d(r)*(1-u)+d(r.to)*u)return r.rider}}function ny(t,e){let n=t.bikes.map(a=>({x:a.x,z:a.z})),i=new Map,s=new Map;function r(a,l){if(t.classic||t.mode!==2&&a.i!==0)return;let c=n[a.i],u=a.alive&&Z3(t,a,c);if(c.x=a.x,c.z=a.z,!a.alive){i.delete(a);return}if(u&&!i.has(a)){let d=t.bikes.filter(f=>f!==u&&f.alive&&f.team!==a.team&&a.p.distanceToSquared(f.p)<484);i.set(a,{at:l,kind:"vault",team:u.team,target:a.i,ids:[u.i,...d.map(f=>f.i)],score:(t.mode===1?73:44)+Math.min(30,d.length*15)})}let h=i.get(a);h&&!a.air&&l-h.at>=54&&(e(h),i.delete(a))}function o(a,l,c){if(t.mode!==2&&!(t.mode===1&&a.i===0)||!a.alive||t.classic)return;let u=s.get(a);u&&c.at-u.at<=1200&&e({kind:"chain",final:c.final,doubleAir:u.kind==="air"&&c.kind==="air",airAt:u.kind==="air"?u.at:c.kind==="air"?c.at:null,at:c.at,opening:u.at,team:a.team,target:a.i,ids:[u.target,l.i],score:132+(10-(c.at-u.at)/120)*3+(c.final?30:0)}),s.set(a,c)}return{observe:r,finish:o}}var{abs:Po,sign:K3,min:J3,max:$3,hypot:Gm,cos:Q3}=Math;function iy(t,e,n){let i=We(n.x,n.z),s=n.y<-1?t.layout.base:0,r=zn(n.x,n.z),o=wt(r),a=n.f.x*o.dz-n.f.z*o.dx,l={s:r,p:o,dir:K3(a)},c=0;for(let g of e){let x=Gm(g.x-n.x,g.z-n.z);x<55&&Po(g.y-n.y)<7&&c++,x<25&&Po(je(n,g))<14&&Q3(g.yaw-n.yaw)>.75&&Po(g.y-n.y)<3&&!g.bank&&!n.bank&&!g.air&&!n.air?g.besideSince??(g.besideSince=t.time):g.besideSince=null}if(e.length<2||!c||i>127||Po(a)<.74||n.deck.axis||n.y-s>6&&!n.bank&&!n.air)return;let u=ee(n.speed,43,52),h=ee(i,27,86),d=[],f=[];for(let g of e){let x=Gm(g.x-n.x,g.z-n.z);if(!(x<68||g.bank||g.air||g.deck.axis||Po(g.y-s)>1||g.task?.trap||je(n,g)>-4&&x<140))for(let m=2;m<=14;m+=.5){let p=el(l,m*u,h),v=p.x-g.x,_=p.z-g.z,y=Gm(v,_),M=y/46+(1-(v*g.f.x+_*g.f.z)/$3(1,y))*.55,A=m-M;if(A<-.5)continue;let E=Po(A-.42)+m*.12;if(f.push({b:g,q:p,t:m,slack:A,score:E}),A>.85)break}}f.sort((g,x)=>g.score-x.score);for(let{b:g,q:x,t:m,slack:p}of f){if(d.length>=J3(2,e.length-c))break;if(d.some(_=>_.b===g||Po(_.t-m)<1.55))continue;let v=[x.x,x.z];g.task?.phase!=="relay"&&(g.decision=0),g.task={role:g.role,phase:"relay",goal:v,active:!0,boost:p<.24,coast:p>1.3,slow:!1},d.push({b:g,t:m})}}var{min:nl,max:Vr,abs:il,sin:ry,cos:oy}=Math,wi=.05;function Hr(t,e,n,i,s){let r=ry(i),o=-oy(i);return{x:t,y:e,z:n,dx:r,dz:o,v:s,fx:t+1.4*r,fz:n+1.4*o,tx:t-1.62*r,tz:n-1.62*o}}function eb(t,e,n,i,s,r){let o=e.grid.get(Fi(i.x,i.z));if(!o)return 16;let a=16,l=i.y!==n.y||t.air;for(let c of o){if(e.time-c.age>tn||s-c.to.age>tn+.14||c.rider===t&&t.distance+r-c.d<5.4)continue;let u=c.normal||c.to.normal;if(!(!u&&(il(i.x-c.x)>5.8||il(i.z-c.z)>5.8)))for(let h=0;h<(l?4:2);h++){let d=(h===0?(n.fx+i.fx)*.5:h===1?i.fx:h===2?i.x:i.tx)-c.x,f=(h===0?(n.fz+i.fz)*.5:h===1?i.fz:h===2?i.z:i.tz)-c.z,g=ee((d*c.dx+f*c.dz)*c.inv,0,1),x=(h?i.y:(n.y+i.y)*.5)-c.y-(c.to.y-c.y)*g,m=d-c.dx*g,p=f-c.dz*g;if(u){let v=ee(m*u.x+(x+.95)*u.y+p*u.z,0,ft);a=nl(a,(m-u.x*v)**2+(p-u.z*v)**2+(x+.95-u.y*v)**2)}else x<ft+.1&&x>-1.96&&(a=nl(a,m*m+p*p))}}return a}function Nh(t,e,n,i,s=!0){let r=t.x,o=t.y,a=t.z,l=t.yaw,c=t.turn,u=t.speed,h=t.vy,d=t.air,f=t.brakeTime,g=t.energy,x=0,m=t.f.y,p=!1;if(n.jump){let _=r+t.f.x*5,y=a+t.f.z*5;p=!t.deck.axis&&Qt(t,_,y,o+.1).height(_,y)<o-5}let v=[Hr(r,o,a,l,u)];v.clear=1/0,v.cost=0;for(let _=1;_<=i;_++){let y=v[_-1];n.jump&&_===(n.launch||1)&&!d&&(d=!0,h=p?3.4:15.8,g-=.32);let M=_<=n.delay?t.turn:_<=(n.hold??(d?16:9))&&n.steer||0,A=n.brake&&_<=4&&f<.2,E=!A&&n.boost&&g>0,b=u;g+=wi*(E?-.34:.088),f=A?f+wi:0,u=js(u,A,E,n.gas,wi);let T=.42*b+.58*u,S=c+(M-c)*(M*c<0?.528:.3935),R=(.36*c+.64*S)*dn(T,d,f)*wi,k=l+R*.58;l+=R,c=S;let L=T*wi*(d?1:Math.sqrt(Vr(.52,1-m*m)));x+=L,r+=ry(k)*L,a-=oy(k)*L;let F=Qt(t,r,a,o+(d?.12:1.55)).height(r,a),V=s&&!d&&F>o+.57&&!Qt(t,r,a,o+1.55).contains(y.x,y.z);!d&&F<o-1.65&&(d=!0,h=ee(h,-7,8)),d?(o+=(h-13*(wi+1/120))*wi,h-=26*wi,o<=F&&h<0&&(o=F,d=!1,h=m=0)):(h=(F-o)/wi,m=(F-o)/L,o=F);let D=Hr(r,o,a,l,u);if(v.push(D),!s)continue;let I=We(r,a),C=eb(t,e,y,D,e.time+_*wi,x);if(C<.96||I<ut+1||e.district!==3&&(V||kh(t,r,a,o,D.dx,D.dz))){v.clear=_*wi;break}C<4.84&&(v.cost+=(4.84-C)*(_<9?.22:.08)),I<22&&(v.cost+=(22-I)*.025)}return v}function sy(t,e,n,i,s){let r=t.fx-e.tx,o=t.fz-e.tz;if(il(r)>5||il(o)>5)return 0;let a=n.tx-e.tx,l=n.tz-e.tz,c=ee((r*a+o*l)/(a*a+l*l+1e-6),0,1),u=(r-a*c)**2+(o-l*c)**2;if(u>s)return 0;let h=t.y-e.y-(n.y-e.y)*c;if(h<-1.84||h>ft*ni((i+1-c)*n.v*wi))return 0;let d=il(t.dx*n.dz-t.dz*n.dx);return d<.48?0:nl(1,(d-.43)*3.6)*(1-.46*u/s)}function kc(t,e,n=!1){let i=0,s=0,r=0,o=1/0,a=n?Vr(t.length,e.length):nl(t.length,e.length),l=n?5.1**2:3.4**2;for(let c=1;c<a;c++){let u=t[c]||t[t.length-1],h=e[c]||e[e.length-1],d=(h.x-u.x)**2+(h.z-u.z)**2;if(d>(c*3+6)**2)continue;t[c]&&e[c]&&d<l&&il(u.y-h.y)<2.2&&(r=Vr(r,(1-d/l)*Vr(.16,1.35-c*.069)));let f=nl(c,c+1-Math.floor((Math.sqrt(d)-5)/3.2),t.length-1,e.length-1);for(let g=1;g<=f;g++){let x=c-g,m=e[c]&&sy(h,t[g-1],t[g],x,n?4.5:1.8);m&&(o=nl(o,c*wi),i=Vr(i,m*Vr(.15,1.44-c*.057)*(x<5?1.32:1)));let p=t[c]&&sy(u,e[g-1],e[g],x,n?4.5:2.9);p&&(s=Vr(s,p*Vr(.18,1.52-c*.077)))}}return{attack:i,risk:s,body:r,at:o}}var{abs:al,min:ll,max:Si,hypot:Fh,atan2:Uh,cos:tb,sin:nb}=Math,ko=(t,e)=>br((e-t.s)*t.dir+ln/2,ln)-ln/2,Oh=t=>!t.bank&&!t.air&&!t.deck.axis&&al(t.y)<.1,rr=(t,e)=>{let n=wt(t);return[n.x+e*n.dx,n.z+e*n.dz]},rl=(t,e)=>Fh(e[0]-t.x,e[1]-t.z),ol=(t,e,n)=>n*(t.f.x*e.dz-t.f.z*e.dx);function ib(t,e){let n=ll(e,t.energy/.34);return 45*e+Si(0,t.speed-45)*ll(n+.33,e)+Si(0,e-n)*2.1}function sb(t,e){let n=e.bank,i=zn(t.x,t.z),s=We(t.x,t.z),r=wt(i),o=ol(t,r,n.dir),a=ko(n,i);if(s<82&&a>30&&a<224&&o>.48){let c=Si(.3,(s-ut)/20);return{i:t.i,s:i+n.dir*Si(16,(s-ut)*1.85),t:c,score:c+a/47,ready:!0}}let l;for(let c=1.5;c<=30;c+=.5){let u=n.s+n.dir*(ib(e,c)+96),h=rr(u-n.dir*58,40),d=rl(t,h),f=(h[0]-t.x)/Si(1,d),g=(h[1]-t.z)/Si(1,d),x=wt(u-n.dir*58),m=ee(n.dir*(f*x.dz-g*x.dx),-1,1),p=d/46+1.46+(1-t.f.x*f-t.f.z*g)*.48+(1-m)*.44;if(p>c+.16)continue;let v=p+al(c-p)*.65+(1-m)*.3;if((!l||v<l.score)&&(l={i:t.i,s:u,t:c,score:v,start:h}),c>p+1)break}return l}function Wm(t,e,n,i,s,r){let o=n-t||1e-8,a=i-e||1e-8,l=(s.x0-r-t)/o,c=(s.x1+r-t)/o,u=(s.z0-r-e)/a,h=(s.z1+r-e)/a,d=Si(0,ll(l,c),ll(u,h));return d<ll(1,Si(l,c),Si(u,h))?d:1/0}function rb(t,e){if(!t.layout.cuts.length||!Oh(t))return e;let[n,i]=e,s=1/0,r;for(let c of t.layout.cuts){let u=Wm(t.x,t.z,n,i,c,10);u<s&&(s=u,r=c)}if(!r)return e;let o=[r.x0-25,r.x1+25].flatMap(c=>[r.z0-25,r.z1+25].map(u=>[c,u])),a=e,l=1/0;for(let[c,u]of o){let h=Fh(c-t.x,u-t.z);if(!(h<9||Wm(t.x,t.z,c,u,r,2)<1))for(let[d,f]of o){if(c!==d&&u!==f||Wm(d,f,n,i,r,4)<1)continue;let g=1-((c-t.x)*t.f.x+(u-t.z)*t.f.z)/h,x=h+Fh(c-d,u-f)+Fh(d-n,f-i)+g*20;x<l&&(l=x,a=[c,u])}}return a}function sl(t,e,n,i,s,r=!1){s=rb(t,s),(!t.task?.rim||t.task.phase!==i)&&(t.plan=t.counter=t.cut=t.shortcut=null,t.decision=0),t.role=n,t.target=e,t.task={role:n,phase:i,active:!0,rim:!0,goal:s,boost:r},t.aim=s}function ay(t,e,n){let i=t.me,s=i.bank,r=e.rimPlan;if(!s||s.age<.2){if(r){e.rimPlan=null;for(let p of n)p.task?.rim&&(p.rimExitUntil=t.time+1.5,p.task=null),p.huntOrder=p.plan=p.counter=p.rimJump=null,p.decision=0}return!1}if(!r&&s.age<2.5&&n.some(p=>p.p.distanceToSquared(i.p)<67**2))return!1;if(r&&t.stepN%12!==1&&n.length===e.size&&n.every(p=>!!p.bank==!!p.ridingRim))return!0;e.crossing=null,e.runner=null;let o=n.filter(Oh),a=n.filter(p=>p.bank&&p.bank.dir===s.dir&&ko(s,p.bank.s)>6&&ko(s,p.bank.s)<260).sort((p,v)=>v.bank.age-p.bank.age)[0],l=r?.gate;l&&(!o.some(p=>p.i===l.i)||t.time>l.until||ko(s,l.s)<19)&&(l=null);let c=o.map(p=>sb(p,i)).filter(Boolean).sort((p,v)=>p.score-v.score),u=o.find(p=>p.i===l?.i),h=c.find(p=>p.ready&&p.i!==l?.i);if(u&&l.ready){let p=We(u.x,u.z);(l.depth==null||p<l.depth-2)&&(l.depth=p,l.progress=t.time),h&&t.time-l.progress>.85&&(l=null)}let d=h&&(!l||!l.ready&&l.until-t.time>h.t+.55);if(a)l=null;else if(d||!l){let p=d?h:c[0];p&&(l={...p,until:t.time+p.t+1.55})}e.rimPlan={gate:l};let f=l?.i??a?.i,g=c.find(p=>p.i!==f),x=o.filter(p=>p.i!==f&&p.i!==g?.i),m=rr(s.s+s.dir*35,34);x.sort((p,v)=>rl(p,m)-rl(v,m));for(let p of n)if(p.ridingRim=!!p.bank,p.air||(p.rimJump=null),p.air&&p.rimJump)sl(p,i,"seal","rimVault",rr(s.s+s.dir*65,52));else if(p.bank){let v=a===p;sl(p,i,v?"cross":"seal",v?"rimSweep":"rimReturn",rr(p.bank.s+p.bank.dir*48,v?0:30))}else if(p.y<-1&&!p.air&&t.layout.base<0)sl(p,i,"runner","rimClimb",rr(s.s+s.dir*180,58));else if(!Oh(p))p.task?.rim&&(p.task=null);else if(p.i===l?.i){let v=l.start||rr(l.s,ut);sl(p,i,"runner","rimEntry",v,rl(p,v)>67)}else if(p.i===g?.i){let v=g.start||rr(g.s,41);sl(p,i,"reserve","rimRelay",v,rl(p,v)>80)}else{let v=x[0]===p,_=rr(s.s+s.dir*(v?34:95),v?33:61);sl(p,i,v?"catch":"seal",v?"rimLanding":"rimGuard",_,rl(p,_)>72)}return!0}function ob(t,e){let n=t.bank,i=ko(e.bank,n.s);if(t.task.phase!=="rimSweep"||n.dir!==e.bank.dir||i<6||i>e.speed*(tn-.5)){let o=n.dir===e.bank.dir&&i<0&&i>-28;return{gas:!0,steer:n.dir,jump:o&&t.jumpLock<=0&&t.energy>=.32}}let s=n.age<2.1||(n.age-2.1)%3.1>1.48,r=hn(t)&&(i<45||s&&e.y>16.5&&n.age>1.05);return{gas:!0,steer:s?-n.dir:0,boost:r}}function ly(t,e){if(!t.task?.rim)return null;let n=e.me,i=n.bank;if(t.bank)return ob(t,n);if(t.air&&t.rimJump)return{gas:!0,steer:t.rimJump.steer};if(!Oh(t))return null;let s=We(t.x,t.z),r=zn(t.x,t.z),o=wt(r),a=ko(i,r),l=t.squad.rimPlan.gate;if(!l||l.i!==t.i||a<14||a>242){if(s>74)return null;let x=ol(t,o,1)<0?-1:1,p=x!==i.dir||a<-94||a>265?110:t.task.phase==="rimLanding"?35:t.task.phase==="rimRelay"?67:52,v=ee(Uh(s-p,29),-1.08,.42),_=Uh(-t.f.x*o.dx-t.f.z*o.dz,ol(t,o,x)),y=dn(t.speed,!1,t.brakeTime),M=o.bend?x*t.speed/(Wt-s)/y:0,A=ee(x*(_-v)*2.1-.27*t.turn+M,-1,1);return{gas:a<185||x!==i.dir,steer:A,brake:_>.72&&s<30&&t.speed>31||a>220&&a<360&&x===i.dir&&s>36&&t.speed>33}}if(!l.ready&&s<86&&a>25&&a<220&&(al(ko(i,l.s)-a)<122||ol(t,o,i.dir)>.65)&&(l.ready=!0),!l.ready||s>97||t.bankLock>.1)return null;let c=Uh(-t.f.x*o.dx-t.f.z*o.dz,ol(t,o,i.dir)),u=i.dir*(c-.46),h=Uh(nb(u),tb(u)),d=dn(t.speed,!1,t.brakeTime),f=o.bend?i.dir*t.speed/Si(50,Wt-s)/d:0,g=ee(h*2.15-t.turn*.32+f,-1,1);return t.aim=rr(r+i.dir*Si(9,(s-ut)*1.92),ut),{gas:!0,steer:g,boost:hn(t)&&al(h)<.38&&(t.speed<41||a<39),brake:al(h)>1.05&&t.speed>34&&s>21}}function cy(t,e,n){let i=t.intent,s=!t.bank&&t.task.phase!=="rimEntry",r=[],o=(u,h=!1)=>{let d=[Hr(t.x,t.y,t.z,t.yaw,t.speed)],f=1/0,g=!1,x=0,m=u.jump?t.bank?110:84:t.air?Si(36,84-Math.floor((e.time-(t.takeoff?.time??e.time))*60)):s?47:36;if(ir(t,e,u,m,_=>{d.push(Hr(_.x,_.y,_.z,_.yaw,_.speed)),s&&(_.bank&&(g=!0),f=ll(f,We(_.x,_.z)),_.grind>0&&x++)},!0)!==1/0||g)return!1;d.clear=1/0,d.cost=0;let v=(h?0:1+al(u.steer-i.steer))+(u.brake?1.4:u.jump?3.5:0)+Si(0,21-f)*1.3+x*2;return r.push({k:u,path:d,cost:v,merit:-v,best:0,cover:[],original:h}),v<2},a=o(i,!0);if(!s)return r.length?r:null;if(a&&!n.some(u=>u!==t&&!u.bank&&u.p.distanceToSquared(t.p)<28**2))return r;let l=wt(zn(t.x,t.z)),c=ol(t,l,1)>0?1:-1;for(let u of[c,.5*c,0,-.55*c])o({gas:!0,steer:u}),!t.air&&(u===c||u===0)&&o({gas:!0,steer:u,brake:!0}),!a&&!t.air&&t.jumpLock<=0&&t.energy>=.32&&o({gas:!0,steer:u,jump:!0});return r.length?r.sort((u,h)=>u.cost-h.cost).slice(0,5):null}var{max:ys,min:Xm,abs:Dn,sin:qm,cos:zo,sign:ab,hypot:lb,atan2:cb}=Math,Gr=(t,e)=>lb(t.x-e.x,t.z-e.z),cl=3.6,Bh=t=>!t.air&&!t.bank&&t.energy>=.32&&t.jumpLock<=0;function ub(t,e,n){let i=t.squads[1],s=i.habits??(i.habits={fits:{},samples:0}),r=t.stepN-(s.tick??-1e3);if(r>=48){if(r<=66){let a=0;for(let c of s.cases){let u=c.path[Math.round(r/6)],h=(u.x-e.x)**2+(u.z-e.z)**2+1.6*(u.y-e.y)**2;c.fit=1/(1+h*.22+3*(1-u.dx*e.f.x-u.dz*e.f.z)),a+=c.fit}let l=a/s.cases.length;for(let c of s.cases)s.fits[c.id]=(s.fits[c.id]||0)*.86+(c.fit-l)*.14;s.samples++}s.tick=t.stepN,s.cases=n}let o=ee((s.samples-22)/12,0,1);if(o)for(let a of n)a.weight*=ee(1+o*2.9*(s.fits[a.id]||0),.52,2.1)}function fb(t,e){let n=[];function i(s,r,o,a={}){let l=Nh(e,t,{steer:r,gas:!0,...a},23,!1);n.push({id:s,path:l,weight:o})}i("coast",e.turn,1.65,{boost:e.boost,brake:e.braking}),i("straight",0,1.25);for(let s of[-1,1]){let r=s<0?"left":"right";i(r,s,.83,{hold:15}),i(r+"Soft",.52*s,.58),e.air||(i(r+"Brake",s,.74,{brake:!0,hold:13}),i(r+"Late",s,.62,{delay:4,hold:15}))}if(e.energy>.14&&i("sprint",0,.78,{boost:!0}),!e.air){let s=ys(e.jumpLock,(.32-e.energy)/.088,0);if(s<.75){let r=1+Math.ceil(s*20);i("vault",e.turn,1.1,{jump:!0,launch:r}),i("lateVault",0,.8,{jump:!0,launch:ys(r,5)})}}return ub(t,e,n),n}function uy(t,e){let n=e[0]-t.x,i=e[1]-t.z;return ee(cb(n*t.f.z*-1+i*t.f.x,n*t.f.x+i*t.f.z)*2-t.turn*.12,-1,1)}function hb(t,e,n){let i=t.squads[1];if(!(i.habits?.samples>=80)||e.length<2||n.air||n.bank||n.deck.axis)return null;let s,r=1/0,o=i.sprint;for(let a of e){let l=o?.i===a.i&&o.until>t.time;if(!l&&i.recoverUntil>t.time||a.bank||a.air||a.deck.axis||Dn(a.y-n.y)>2||zo(a.yaw-n.yaw)<.84||a.energy<(l?.16:.34))continue;let c=je(n,a),u=Dn(tt(n,a));if(c<-24||c>7||u<2.4||u>17||!e.some(f=>f!==a&&Bh(f)&&!f.deck.axis&&Dn(f.y-n.y)<3&&Gr(f,n)<46))continue;let d=Dn(2-c)+Dn(5-u)*.7-a.energy*4;d<r&&(s=a,r=d)}return s&&!(o?.i===s.i&&o.until>t.time)&&(i.sprint={i:s.i,until:t.time+1.25},i.recoverUntil=t.time+2.25),s}function db(t,e,n,i,s){if(e.rimDrive){let I=cy(e,t,i);if(I)return I}let r=t.me,o=e.intent.jump&&(e.air||e.jumpLock>0||e.energy<.32)?{...e.intent,jump:!1}:e.intent,a=Gr(e,r),l=je(r,e),c=tt(r,e),u=zo(e.yaw-r.yaw),h=e.task?.active?e.task:null,d=h?.phase,f=d==="leap"||d==="dropCut"||d==="spring"||d==="post"||d==="peel"||d==="vault"||h?.drive,g=n&&a<57&&Dn(e.y-r.y)<8&&!f&&!e.deck.axis&&!r.bank,x=s||hn(e),m=ab(c)||(e.i%2?1:-1),p=u>.48&&l<10&&Dn(c)<30,v=g&&p&&!e.air&&!r.air&&!r.deck.axis&&l>-45,_=e.besideSince==null?0:t.time-e.besideSince,y=v&&_>1.2,M=v&&i.length===1&&_>1.8,A=M&&!e.boost&&e.energy<.7&&r.jumpLock<.8,E=y&&(M?!A:(_-1.2)%4.2<2.45),b=E&&l>-5&&Bh(e),T=m*(E?3.2:r.jumpLock>1?6:8.5),S=h?uy(e,h.goal):o.steer??0;if(v){let I=l+20+Dn(c)*.24;S=uy(e,[r.x+qm(r.yaw)*I+zo(r.yaw)*T,r.z-zo(r.yaw)*I+qm(r.yaw)*T])}let R=[];function k(I,C=!1){if(I.jump&&!Bh(e)&&!C)return;let O=Nh(e,t,I,I.jump?32:e.air?26:20),H=O.clear;if(H<=.64&&R.some(ue=>ue.path.clear>.75))return;let le=n&&a<67&&Dn(e.y-r.y)<8,ie=Xm(O.cost,8)*.7,Ee=0;H!==1/0&&(Ee=I.jump||e.air||H<.63?56+ys(0,1.6-H)*110:(1.05-H)*22,ie+=Ee);let ce=Dn((I.steer||0)-(o.steer||0));ie+=Dn((I.steer||0)-e.turn)*.35,ie+=Dn((I.steer||0)-S)*(v?2:1.18),C||(ie+=(f?48:g?.65:5)+ce*(v?.18:.68)),I.brake&&(ie+=.64),I.jump&&!h?.jump&&(ie+=r.air&&(i.length<=3||e.role!=="catch")?48:12),s&&v&&!I.boost?ie+=4.5:A&&I.boost?ie+=18:y&&!E&&I.boost&&e.energy<.72&&(ie+=5),v&&x&&!I.boost&&l<7&&Dn(S)<.65&&(ie+=2.85),v&&!I.boost&&!I.gas&&(ie+=1.4),I.boost&&(!v||l>=7)&&!o.boost&&(ie+=.85);let $=[],re=0,ye=0,oe=0;if(le&&H>.2){for(let{path:ue,weight:Te}of n){let{attack:Oe,risk:U,body:He,at:Ue}=kc(O,ue),ke=ys(U,He*.92);ye=ys(ye,ke),re+=Te*ke;let j=Te*Oe*(Ue<.6?1.35:1);oe+=j,$.push(j)}if(ie+=(re*3.8+ye*6.5)*(e.air||e.jumpLock>0?1.2:b?.5:1),v&&l<5){let ue=Xm(9,O.length-1),Te=O[ue],Oe=n[1].path[ue],U=((Te.z-Oe.z)*Oe.dx-(Te.x-Oe.x)*Oe.dz)*m;ie+=ys(0,(E?2.9:5.4)-U)*1.15,E&&(ie+=ys(0,U-3.7)*(M?3.5:b?2:.85))}}R.push({k:I,path:O,cost:ie,obstruction:Ee,cover:$,best:oe,original:C,merit:oe*cl-ie})}if(k(o,!0),e.bank||e.deck.axis||d==="dropCut")return R;let L=R[0]?.path.clear<.72||o.jump||e.air,F=i.some(I=>I!==e&&Gr(e,I)<50);if(!g&&!L&&!F)return R;v&&k({gas:!0,steer:S,boost:x&&l<9});for(let I of g||L?[-1,-.65,-.33,0,.33,.65,1]:[-1,0,1])k({gas:!0,steer:I}),x&&(g||L)&&k({gas:!0,boost:!0,steer:I}),e.speed>29&&e.brakeTime<.18&&(L||Dn(I)>.5||I===0)&&k({gas:!0,brake:!0,steer:I});if(Bh(e)&&(o.jump||L||r.air||F||R.every(I=>I.merit<-3)))for(let I of[-1,0,1])k({gas:!0,jump:!0,steer:I});if(R.every(I=>I.path.clear<.53))for(let I of R){let C=I.k.jump?80:35,O=F?[I.path[0]]:null,H=ir(e,t,I.k,C,O?le=>O.push(Hr(le.x,le.y,le.z,le.yaw,le.speed)):null);O&&O.length>I.path.length&&(O.clear=I.path.clear,I.path=O),I.rescue=H===1/0;let J=H===1/0?Xm(I.obstruction*.06,18):98+(1-H/C)*90;I.cost+=J-I.obstruction,I.merit=I.best*cl-I.cost}R.sort((I,C)=>C.merit-I.merit);let D=[R[0]];for(let I of R.slice(1)){if(D.length>=5)break;!I.original&&D.some(C=>Dn(C.k.steer-I.k.steer)<.3&&!!C.k.jump==!!I.k.jump&&!!C.k.brake==!!I.k.brake)||D.push(I)}if(F&&i.some(I=>I!==e&&Gr(e,I)<33))for(let I of[C=>C.k.jump,C=>C.k.brake,C=>C.original,C=>Dn(C.k.steer)<.1]){let C=R.find(O=>O.path.clear===1/0&&I(O));C&&!D.includes(C)&&D.push(C)}return D}function fy(t,e,n){let i=e.map(()=>[]);for(let u=1;u<t.length;u++)for(let h=0;h<u;h++){if(Gr(t[u],t[h])>79)continue;let d=e[u].map(f=>e[h].map(g=>{let{attack:x,risk:m,body:p}=kc(f.path,g.path,!0);return 145*ys(x,m,p)}));i[u].push({j:h,penalty:d})}let s=[],r=Array.from({length:t.length+1},()=>Array(n).fill(0)),o=[0];for(let u=t.length-1;u>=0;u--)o[u]=(o[u+1]||0)+e[u][0].merit;let a=-1/0,l;function c(u,h){if(u===t.length){h>a&&(a=h,l=s.slice());return}if(!(h+o[u]<=a))for(let d=0;d<e[u].length;d++){let f=e[u][d],g=h-f.cost;for(let x of i[u])g-=x.penalty[d][s[x.j]];if(!(g+cl*f.best+(o[u+1]||0)<=a)){for(let x=0;x<n;x++){let m=r[u][x],p=ys(m,f.cover[x]||0);r[u+1][x]=p,g+=(p-m)*cl}s[u]=d,c(u+1,g)}}}return c(0,0),l.map((u,h)=>e[h][u])}function pb(t,e,n,i){if(e.yieldUntil>t.time)return!1;let s=e.crossing;if(s&&s.until>t.time&&s.size===n.length&&zo(i.yaw-s.yaw)>.88)return!0;if(e.crossing=null,n.length<3||i.air||i.bank)return!1;if(!n.some(o=>o.task?.active&&o.task.phase==="dropCut")){let o=n.some(c=>c.task?.active&&c.task.phase==="shadow"&&Gr(i,c)<12&&zo(c.yaw-i.yaw)>.8),a=n.some(c=>c.task?.active&&c.task.phase==="cover"&&je(i,c)>12);if(!o||!a||!n.some(c=>{if(!c.task?.active||c.task.phase!=="cut")return!1;let u=qm(c.yaw-i.yaw)*c.speed,h=-tt(i,c)/u;return Dn(u)>22&&h>0&&h<.7&&je(i,c)+zo(c.yaw-i.yaw)*c.speed*h>(h+.07)*i.speed}))return!1}return e.crossing={until:t.time+1.6,yaw:i.yaw,size:n.length},!0}function mb(t,e){let n=[];for(let i of e){let s=Nh(i,t,i.intent,10);if(!i.bank&&s.clear<.42&&ir(i,t,i.intent,23)!==1/0)return!0;for(let r of n){let{body:o,attack:a,risk:l}=kc(s,r,!0);if(Math.max(o,a,l)>.42)return!0}n.push(s)}return!1}function gb(t,e,n,i){let s=!t.bank&&!t.air&&e.time<t.rimExitUntil&&We(t.x,t.z)<22;if(!s&&!t.bank&&n.path.clear>.68&&!t.grind||ir(t,e,n.k,s?48:32,null,!0)===1/0)return;let o=[],a=hn(t),l=t.jumpLock<=0&&!t.air&&t.energy>=.32,c=i&&Gr(t,e.me)<60;for(let u of[-1,1,0]){let h=[{gas:!0,steer:u,brake:!0},{gas:!0,steer:u}];a&&h.push({gas:!0,steer:u,boost:!0}),l&&h.push({gas:!0,steer:u,jump:!0});for(let d of h){let f=[n.path[0]],g=d.jump?80:54;if(ir(t,e,d,g,_=>f.push(Hr(_.x,_.y,_.z,_.yaw,_.speed)),!0)!==1/0)continue;f.clear=1/0;let m=Math.abs((n.k.steer||0)-u)+(d.brake?1:d.jump?3:d.boost?.45:0),p=0,v=[];if(c)for(let{path:_,weight:y}of i){let{attack:M,risk:A,body:E,at:b}=kc(f,_);m+=y*4*ys(A,E);let T=y*M*(b<.6?1.35:1);v.push(T),p+=T}o.push({k:d,path:f,cost:m,cover:v,best:p,merit:p*cl-m,rescue:!0})}}if(o.length)return o.sort((u,h)=>h.merit-u.merit).slice(0,5)}function hy(t,e,n){let i=e.filter(m=>m.alive);if(!i.length)return;let s=t.me,r=e.rimPlan,o=ay(t,e,i);!o&&(t.stepN%12===1||e.size!==i.length)&&iy(t,i,s);let a=!o&&pb(t,e,i,s),l=t.stepN%6===1||e.size!==i.length||e.flying!==s.air||r!==e.rimPlan,c=a||e.retake||l;e.size=i.length,e.retake=a,e.flying=s.air;for(let m of i){if(m.clock=t.time,c){let p=o&&ly(m,t);m.rimDrive=!!p,m.intent=p||n(m,t)}else m.intent.jump&&(m.intent={...m.intent,jump:!1});a&&(m.huntOrder=null)}if(!c)return;if(a){if(!l||!mb(t,i))return;e.crossing=null,e.yieldUntil=t.time+.35,e.retake=!1}let u=!s.bank&&i.some(m=>Gr(m,s)<67),h=u?fb(t,s):null,d=u?hb(t,i,s):null,f=i.map(m=>db(t,m,h,i,m===d)),g=fy(i,f,h?.length||0),x=!1;for(let m=0;m<i.length;m++){let p=i[m],v=g[m];if(p.bank||v.path.clear<.53||!p.air&&!v.k.jump&&!p.grind&&v.path.cost<.4)continue;let _=M=>M.jump?80:p.air?34:24,y=ir(p,t,v.k,_(v.k));if(y!==1/0){for(let M of f[m]){let A=_(M.k),E=M===v?y:ir(p,t,M.k,A);E!==1/0&&(M.cost+=70+(1-E/A)*72,M.merit=M.best*cl-M.cost)}f[m].sort((M,A)=>A.merit-M.merit),x=!0}}for(let m=0;m<i.length;m++){let p=gb(i[m],t,g[m],h);p&&(f[m]=p,x=!0)}x&&(g=fy(i,f,h?.length||0));for(let m=0;m<i.length;m++){let p=i[m],v=g[m];p.intent=v.k,o&&!p.air&&!p.bank&&v.k.jump&&p.task?.rim&&(p.rimJump={steer:v.k.steer??0}),v.original||(p.counter=null,p.decision=0),p.huntOrder=v.rescue&&!v.original?"evade":v.best>1.4&&!v.original?s.air?"landing":"cut":p===d&&v.k.boost?"escortPass":p.task?.rim?p.task.phase:p.besideSince!=null&&t.time-p.besideSince>1.2&&v.k.boost?"rush":null}}var xb=Math.sin,vb=Math.cos;function yb(t,e){let n=t*$t/6,i={i:t,alive:!0,x:xb(n)*64,z:vb(n)*64,yaw:-n+(t?.69:.06),vx:0,turn:0,lean:0,speed:0,trail:[],cool:0,energy:.72,pulse:0,shield:0,boost:!1,h:0,vh:0,roll:0,impact:0,steer:0,next:0,p:new Q,f:new Q,r:new Q,u:new Q(0,1,0),kills:0};return Dv(i,e),i}function or(t=!0,e=()=>{},n=0,i=0,s=1,r=!1){var h,d;if(!t)throw new RangeError("Racing has been removed");if(![0,1,2].includes(i))throw new RangeError("Unknown survival format");if(s&&!ei.has(s))throw new RangeError("Unknown arena");let a=(s?yv(i,n,r):fv(i,n)).map((f,g)=>yb(g,f)),l=a[0],c={bikes:a,me:l,seed:n,mode:i,archived:r,layout:ei.get(s),mistakes:i!==1,squadMode:i===0?"cover":null,district:s,grid:new Map,stepN:0,left:a.length,squads:[],time:0,arena:t,rank:6,over:!1,crashView:!1};for(let f of a)f.district=s,f.layout=c.layout,s&&(f.deck=hh(f.x,f.z,f.y+.01,c.layout.depths)),f.style=Math.sin(n*.609+f.i*4.43),f.team=hv(i,f.i),f.dye=i!==2?cv[f.team]:ui[f.i],f.name=uv[f.i],f.squad=(h=c.squads)[d=f.team]??(h[d]=[]),f.squad.push(f);c.teams=c.squads.length;{let f=Ao(n*136713+17^2781490191),g=m=>{m.elite=!0,m.name="\u2726 "+m.name},x=m=>{let p=m.filter(v=>v.i);p.length&&g(p[Math.floor(f()*p.length)])};if(i===0)for(let m of c.squads)x(m);else i===2?(x(a.slice(1,6)),x(a.slice(6))):r?x(a):c.squads[1].forEach(g);c.elites=a.filter(m=>m.elite)}c.focus=l;function u(f,g,x){f.alive&&(Nv(f),f.killer=g?.i??-1,f.cause=x||null,f.deadAt=c.time,f===l&&i===0&&!c.broadcast&&!c.replay&&(!c.autopilot||c.mapPilot)&&(c.crashView=!0),f.impact=1,!f.fall&&!f.strike&&(f.spark=f.p.clone().addScaledVector(f.u,.9)),g&&g.team!==f.team&&(g.kills++,g.i||e(w("\u5C01\u9501\u6210\u529F  +1","Elimination  +1"),"pass")),e(f.fall?f.i?f.name+w("\u3000\u5931\u8861\u6454\u8F66"," crashed"):w("\u91CD\u649E ","Hit ")+g.name+w(" \xB7 \u5931\u8861\u6454\u8F66"," \xB7 Lost balance"):f.i?f.name+w("  \u51FA\u5C40"," is out"):g?g===f?w("\u649E\u4E0A\u81EA\u5DF1\u7684\u5149\u5899","You hit your own wall"):(g.team===f.team?w("\u961F\u53CB ","Teammate "):"")+g.name+w("  \u5C01\u9501\u4E86\u4F60"," blocked you"):x||w("\u649E\u4E0A\u8FB9\u754C","Hit the boundary"),"crash",f))}return c.step=(f,g)=>{if(c.over)return;c.broadcast&&(g=null),c.time+=f;let x=c.autopilot!==(g==null);x&&(l.mistake=null),c.autopilot=g==null,i===1&&!r&&!c.replay&&!c.originalPilot&&x&&(l.apex=l.elite=c.autopilot,l.plan=l.counter=l.slash=l.gambit=null,l.decision=l.lookAgain=l.openLaneUntil=l.escapeUntil=0),c.autopilot&&(c.usedPilot=!0),c.stepN++;for(let p of a)gh(p,c.time);if(!c.replay&&(c.stepN%12===1||c.plannedCount!==c.left||x&&i===0)&&(Dm(c),c.plannedCount=c.left),c.stepN%120===0)for(let[p,v]of c.grid){let _=0;for(;_<v.length&&v[_].age<c.time-tn;)_++;_===v.length?c.grid.delete(p):_&&v.splice(0,_)}if(i===0&&s&&!c.replay)for(let p of c.squads)B1(c,p,g);else if(i===1&&s&&!r&&!c.replay&&!c.originalHunters)hy(c,c.squads[1],tl),l.alive&&(l.clock=c.time,l.intent=g??tl(l,c));else for(let p of a)p.alive&&(p.clock=c.time,p.intent=c.replay?c.replay(p,c):!p.i&&g!=null?g:tl(p,c));for(let p of a)p.alive&&(c.archived||(p.wallStart??(p.wallStart=new Q),p.wallStart.copy(p.p).addScaledVector(p.u,.85)),Js(p,f,p.intent,e,u));Gv(c,f,e,u),c.left=a.filter(p=>p.alive).length,c.teams=c.squads.filter(p=>p.some(v=>v.alive)).length,c.allies=l.squad.filter(p=>p.alive).length,c.rank=c.allies?1:c.teams+1,(!c.broadcast&&!c.allies||c.teams<=1)&&(c.over=!0),c.crashView&&(c.over||c.time-l.deadAt>=1.2)&&(c.crashView=!1);let m=c.focus===c.watchTarget&&(c.over||c.time-c.focus.deadAt<1.2);!c.focus.alive&&!c.crashView&&!m&&(c.focus=(c.broadcast?c.focus.squad:l.squad).find(p=>p.alive)||c.broadcast&&a.find(p=>p.alive)||c.focus)},c}var{abs:nt,sin:_s,cos:No,hypot:py,min:Lo,max:Hi,sign:ul,atan2:_b}=Math;function dl(t,e){return(e.x-t.x)*_s(t.yaw)-(e.z-t.z)*No(t.yaw)}function Do(t,e){return(e.x-t.x)*No(t.yaw)+(e.z-t.z)*_s(t.yaw)}function fl(t,e){return py(e.x-t.x,e.z-t.z)+nt(t.y-e.y)*2}var Mb=(t,e,n)=>_b((e-t.x)*No(t.yaw)+(n-t.z)*_s(t.yaw),(e-t.x)*_s(t.yaw)-(n-t.z)*No(t.yaw));function hl(t,e,n){return[t.x+_s(t.yaw)*e+No(t.yaw)*n,t.z-No(t.yaw)*e+_s(t.yaw)*n]}function my(t){return t.air?!1:t.deck.axis?t.f.y>0:t.y>2?!1:nt(t.x)>135&&nt(nt(t.z)-43)<15&&t.x*t.f.x<-85||nt(t.z)>138&&nt(t.x)<18&&t.z*t.f.z<-85}function gy(t){let e=t.bikes.filter(n=>n.alive);for(let n of t.squads){let a=function(l,c){let u=1/0,h;for(let d of o){let f=c(d)-(d.previous===l?23:0);f<u&&(u=f,h=d)}return h&&(h.role=l,o.splice(o.indexOf(h),1)),h},i=n.filter(l=>l.alive),s=e.filter(l=>l.team!==n[0].team);if(!i.length||!s.length)continue;if(!n.target?.alive||t.time>=n.replan){n.order=0;let l=1/0;for(let c of s){let u=i.map(d=>fl(d,c)).sort((d,f)=>d-f),h=u[0]+(u[1]||0)*.62+s.filter(d=>d!==c&&d.team===c.team&&fl(d,c)<24).length*8;c===n.target&&(h-=22),h<l&&(l=h,n.target=c)}n.replan=t.time+.85}let r=n.target,o=i.slice();for(let l of i)l.target=r,l.previous=l.role,l.role="hunt";if(i.length>1){let l=a("drop",c=>c.y>r.y+6||my(c)||c.air&&c.takeoff?.dive?fl(c,r)-c.y*4:1/0);if(o.length>=2){let c,u=1/0,h=(d,f)=>nt(dl(r,d)-8)*.88+nt(Do(r,d)-f*10)+Hi(0,-f*Do(r,d))*.85+(d.previous===(f<0?"left":"right")?-24:0);for(let d of o)for(let f of o)if(d!==f){let g=h(d,-1)+h(f,1);g<u&&(u=g,c=[d,f])}c[0].role="left",c[1].role="right",o=o.filter(d=>!c.includes(d))}o.length&&a("cross",c=>nt(dl(r,c)-38)+nt(Do(r,c)))}for(let l of i){if(l.role==="hunt"&&i.length===1&&s.length>1){let c=s.reduce((u,h)=>fl(u,l)<fl(h,l)?u:h);s.some(u=>u.team===c.team&&u!==c&&u.alive)&&(l.role="evade"),l.target=c}l.role!==l.previous&&(l.decision=0)}}}function dy(t,e,n,i,s){let r=t.grid.get(Cm(n,i));if(!r)return 1/0;let o=1/0;for(let a of r){if(t.time-a.age>13||a.rider===e&&e.distance-a.d<4)continue;let l=n-a.x,c=i-a.z,u=Nt((l*a.dx+c*a.dz)*a.inv,0,1),h=s-a.y-(a.to.y-a.y)*u;h>Am||h<-1.84||(o=Lo(o,(l-u*a.dx)**2+(c-u*a.dz)**2))}return o}function Ym(t,e,n){let i=Hi(24,e.speed),s=dl(e,t),r=Do(e,t),o=ul(r)||1,a=Nt((nt(r)-2)/Hi(26,t.speed),.1,3);for(let c=0;c<4;c++){let u=Nt(i*a+n-s,-70,70);a=Nt(py(u,r)/Hi(29,t.speed),.12,3.8)}let l=i*a+n;return hl(e,l,-o*Nt(10-nt(r)*.35,0,9))}function wb(t,e){let n=t.target||e.me,i=fl(t,n),s=dl(n,t),r=Do(n,t),o=!1,a=!1,l=!1,c=!1,u;if(t.role==="evade"){let f=1/0,g=1/0,x=1/0;for(let m of e.bikes)if(m.alive&&m.team!==t.team&&nt(m.y-t.y)<4){let p=dl(t,m),v=Do(t,m);if(p<-12||p>25)continue;v<0?f=Lo(f,nt(v)):g=Lo(g,v),p>0&&nt(v)<4&&(x=Lo(x,p))}(f<12&&g<12||Lo(f,g)<5.2&&x<21)&&(t.runUntil=e.time+1.25),o=t.runUntil>e.time&&t.energy>.38,l=!o&&Lo(f,g)>14&&i>28,u=hl(t,38,0),Hi(nt(u[0]),nt(u[1]))>146&&(u=[0,0])}else if(t.air&&t.takeoff?.dive&&t.y>1.8){let f=Math.min(t.takeoff.y-2,n.air?Math.max(3.35,n.y):4.15),g=(t.vy+Math.sqrt(Math.max(0,t.vy**2+52*(t.y-f))))/26,x=nt(r)/Math.max(.055,g),m=nt(_s(t.yaw-n.yaw)),p=x/Hi(.54,m);a=t.speed>p+2.4,l=p<27,o=p>36,u=hl(t,30,0)}else if(!t.air&&t.deck.axis&&t.f.y>0){let f=t.deck;u=f.axis==="x"?[t.f.x>0?f.x1+8:f.x0-8,(f.z0+f.z1)/2]:[(f.x0+f.x1)/2,t.f.z>0?f.z1+8:f.z0-8]}else if(t.role==="drop"&&my(t))u=nt(t.x)>135?[ul(t.x)*71,ul(t.z)*43]:[0,ul(t.z)*55];else if(t.role==="drop"&&t.y>n.y+5){let f=(3.4+Math.sqrt(11.559999999999999+52*Hi(0,t.y-n.y-4.4)))/26,g=Ym(t,n,25+t.style*3),x=dl(n,t),m=x/Hi(23,n.speed),p=_s(t.yaw-n.yaw),v=nt(p)>.46,_=t.deck;if(!t.air&&m>f+1.48&&!v)u=hl(t,34,0),_.code==="LINK"&&(u[1]=(_.z0+_.z1)/2),_.code==="CROWN"&&(u[0]=0);else{u=g;let y=t.x+t.f.x*4.85,M=t.z+t.f.z*4.85;!t.air&&Cc(y,M,t.y+.1).height(y,M)<t.y-5&&(c=nt(r)>14&&nt(r)<64,a=nt(r)<24,o=nt(r)>38)}}else if(t.role==="left"||t.role==="right"){let f=t.role==="left"?-1:1,g=Nt(2.35+Hi(0,i-6)*.18,2.4,10.5),x=Nt((nt(r)-g)/30+.32,.28,1.8),m=Hi(23,n.speed)*x+5;s>m-2&&nt(r)>9&&(m=s+Hi(3,18-nt(r)*.3)),u=hl(n,m,g*f),a=s>5&&nt(r)<13&&n.speed<35,l=s>2&&nt(r)<14,o=s<-13&&i>23}else t.role==="cross"?(!t.cut||e.time>t.cut.until||t.cut.target!==n?(u=Ym(t,n,15+3*t.style),nt(r)<9&&s>4&&nt(_s(n.yaw-t.yaw))>.48&&(t.cut={goal:hl(t,33,0),until:e.time+.56,target:n})):u=t.cut.goal,o=nt(r)>48&&s<35):(u=Ym(t,n,5+3*t.style),o=i>44&&s<0);if(!t.air&&!t.deck.axis&&t.y<1&&n.y>9&&i>60&&t.role!=="evade"){let f=ul(t.x)||1,g=ul(t.z)||1;nt(t.x)>70?u=nt(t.x)>129&&nt(nt(t.z)-43)<16?[f*71,g*43]:[f*146,g*43]:u=nt(t.z)>129&&nt(t.x)<18?[0,g*66]:[0,g*146]}let h=Mb(t,...u),d=Nt(h*1.94-t.turn*.16,-1,1);return nt(h)>1.3&&!t.air&&(a=!0),{steer:d,gas:!l,brake:!!a,boost:o&&t.energy>.18&&!a,jump:c}}function Vh(t,e,n,i){let s=t.x,r=t.z,o=t.yaw,a=t.speed,l=t.turn,c=t.y,u=n.jump?15.8:t.vy,h=t.air||n.jump,d=.056,f=1/0,g=0;for(let x=1;x<=20;x++){let m=x*d;l+=((x<9?n.steer:0)-l)*.46;let p=n.brake&&x<10;a+=((p?12:n.boost?42:n.gas?33:22)-a)*(p?.28:n.boost?.18:.095),o+=l*(h?.62:p?3.1:n.boost?1.52:2.08)*d;let v=_s(o),_=-No(o),y=s,M=r,A=c;s+=v*a*d,r+=_*a*d;let E=Cc(s,r,c+(h?.12:1.75)),b=E.height(s,r),T=b>c+.57&&!h&&E.axis&&!E.contains(y,M);h||b<c-1.82?(h=!0,u-=26*d,c+=u*d,u<0&&c<b&&(c=b,h=!1,u=0)):(c=b,u=Nt((c-A)/d,-7,7));let S=Nr-Hi(nt(s),nt(r)),R=Lo(dy(e,t,s+v*1.3,r+_*1.3,c),dy(e,t,(s+y)*.5+v,(r+M)*.5+_,(c+A)*.5));if(R<.89||S<1.6||T||!h&&bm(s,r,c))return{cost:g+40+(21-x)*7,at:m,wall:R<.89};(S<5||R<4)&&(g+=.46);for(let k of i){if(nt(k.y-c)>3.1||t.role==="evade"&&t.f.dot(k.f)>.73&&nt(Do(t,k))>2.05)continue;let L=(s-k.x)*k.f.x+(r-k.z)*k.f.z,F=nt((s-k.x)*k.f.z-(r-k.z)*k.f.x);if(!(F>3.1||L<-2.7)){if(F<1.04&&L<k.speed*m-1.2&&L>0&&m<.67)return{cost:g+42+(21-x)*5,at:m,wall:!0};nt(L-k.speed*m)<3.2&&m<.52&&(g+=F<1.22?11:1.25)}}}return{cost:g,at:f}}function xy(t,e){if(t.plan&&e.time<t.decision)return t.plan;let n=wb(t,e),i=e.bikes.filter(l=>l.alive&&l!==t&&nt(l.x-t.x)<52&&nt(l.z-t.z)<52),s=Vh(t,e,n,i),r=n,o=s.cost,a=!t.air&&t.jumpLock<=0&&t.energy>.32;if(s.wall&&s.at>.49&&a&&t.role==="evade"&&(o=0),t.role==="evade"&&s.at===1/0&&o<10&&(o=0),s.wall&&s.at<=.49&&s.at>=.23&&a){let l={...n,jump:!0,brake:!1};Vh(t,e,l,i).at>.7&&(r=l,o=0)}if(o>4){for(let l of[-1,-.54,0,.54,1])for(let c of[!1,!0]){let u={steer:l,brake:c,gas:!0},h=Vh(t,e,u,i).cost+nt(n.steer-l)*3+(c?3:0)+nt(t.turn-l)*.75;h<o&&(r=u,o=h)}if(o>18&&a&&t.role!=="evade")for(let l of[n.steer,-1,1]){let c={steer:l,jump:!0,gas:!0},u=Vh(t,e,c,i).cost+12;u<o&&(o=u,r=c)}}return t.decision=e.time+(s.wall?.052:.091)+.011*t.style,t.plan=r}function Sb(t){let e=t|0;return()=>(e=Math.imul(e,1664525)+1013904223|0,(e>>>0)/4294967296)}var nL=[w("\u8F66\u961F\u6218","Team Battle"),w("\u5355\u8F66\u7A81\u56F4","Breakout"),w("\u81EA\u7531\u751F\u5B58","Free-for-All")],vy=["#ff521e","#19eaff","#f141a9"],Hh=[w("\u4F60","YOU"),"NOVA","KITE","ONYX","FENN","YUKI","RAI","VALE","ARC","LUX","ECHO","LYNX"],yy=["#ff521e","#29f6ff","#d080ff","#eaff41","#ff428e","#538bff","#ffbf27","#25fd91","#a1b5ff","#ff8080","#4ef2c6","#fe85df"];function _y(t,e){let n=Sb(e*43367+45);if(t===1){let i=n()<.5?1:-1,s=(n()<.5?1:-1)*(74+n()*36),r=[[-146*i,s,i*Math.PI/2]],o=[];for(let a of[-145,-95,-48,0,48,95,145])for(let l of[-135,-88,-43,0,43,88,135])Math.abs(a)<20&&Math.abs(l)>122||Math.hypot(a+146*i,l-s)<57||o.push([a,l]);for(;r.length<5;){let a=Math.floor(n()*o.length),[l,c]=o.splice(a,1)[0],u=Math.atan2(-78*i-l,c-s);Math.abs(l)>136&&Math.abs(c)===43&&(u=-Math.sign(l)*Math.PI/2),r.push([l,c,u])}return r}return[[-146,90,1.571],[-146,43,1.571],[-146,2,1.571],[-146,128,1.31],[146,89,-1.571],[146,43,-1.571],[146,4,-1.571],[146,-43,-1.571],[-90,-145,Math.PI],[-44,-145,Math.PI],[0,-149,Math.PI],[68,-145,Math.PI]]}var My=(t,e)=>t===1?+(e>0):t===2?e:Math.floor(e/4);var zc=Math.sin,wy=Math.cos,Uo=Math.abs;function Sy(t,e){{let n=Sh(t.s);t.p=u1(n,t.x,t.h),t.u=n.u;let i=Math.asin(Nt(t.vx/Math.max(1,t.speed),-.45,.45));t.f=n.f.clone().multiplyScalar(wy(i)).addScaledVector(n.r,zc(i)),t.r=t.f.clone().cross(n.u).normalize()}}function Tb(t,e,n){let i=t*c1/6,s={i:t,alive:!0,s:[0,7,10,16,19,25][t],x:e?zc(i)*64:[0,6,-6,11,-11,2][t],z:wy(i)*64,yaw:-i+(e?t?.69:.06:.12),vx:0,turn:0,lean:0,speed:0,trail:[],cool:0,energy:.72,pulse:0,shield:0,boost:!1,h:0,vh:0,roll:0,impact:0,steer:0,next:0,p:new Mi,f:new Mi,r:new Mi,u:new Mi(0,1,0),kills:0};return e?h1(s,n):Sy(s,e),s}function Gh(t=!1,e=()=>{},n=0,i=0){var h,d;let r=(t?_y(i,n):Array(6).fill(null)).map((f,g)=>Tb(g,t,f)),o=r[0],a={bikes:r,me:o,seed:n,mode:i,grid:new Map,stepN:0,left:r.length,squads:[],time:0,arena:t,rank:6,over:!1,lap:1,splits:[],last:0};for(let f of r)f.style=Math.sin(n*.609+f.i*4.43),f.team=t?My(i,f.i):f.i,f.dye=t&&i!==2?vy[f.team]:yy[f.i],f.name=Hh[f.i],f.squad=(h=a.squads)[d=f.team]??(h[d]=[]),f.squad.push(f);a.teams=a.squads.length,a.focus=o;function l(f,g,x){f.alive&&(p1(f),f.killer=g?.i??-1,f.deadAt=a.time,g&&g.team!==f.team&&(g.kills++,g.i||e(w("\u5C01\u9501\u6210\u529F  +1","Elimination  +1"),"pass")),e(f.i?Hh[f.i]+w("  \u51FA\u5C40"," is out"):g?g===f?w("\u649E\u4E0A\u81EA\u5DF1\u7684\u5149\u5899","You hit your own wall"):(g.team===f.team?w("\u961F\u53CB ","Teammate "):"")+Hh[g.i]+w("  \u5C01\u9501\u4E86\u4F60"," blocked you"):x||w("\u649E\u4E0A\u8FB9\u754C","Hit the boundary"),"crash",f))}function c(f,g,x){let m=f.i!==0,p=x.steer,v=x.brake,_=x.gas,y=x.boost;if(f.cool=Math.max(0,f.cool-g),f.shield=Math.max(0,f.shield-g),f.pulse=Math.max(0,f.pulse-g),f.impact=Math.max(0,f.impact-2.6*g),m){let b=Tm(f.s+48),T=er(b.s-f.s+Ln/2,Ln)-Ln/2,S=T<100&&T>0&&(f.i+Math.floor(b.s))%3?b.x:9*zc(.0067*f.s+f.i*1.36);for(let R of r)R!==f&&R.s>f.s&&R.s-f.s<38&&Uo(R.x-f.x)<3.8&&(S=Nt(R.x+(f.x>R.x?5:-5),-12,12));p=Nt((S-f.x)*.175-f.vx*.028+Sh(f.s+6).k*15,-1,1),v=!1,_=!0,y=zc(f.s*.016+f.i*1.9)>.8&&f.energy>.08}f.braking=v,f.boost=!v&&y&&f.energy>(f.boost?0:.14),f.energy=Nt(f.energy+g*(f.boost?-.31:t?.11:.056),0,1),f.turn=tr(f.turn,p,p*f.turn<0?15:10,g);let M=f.boost||f.pulse>0,A=(v?30:m?73.3-f.i*1.5+Nt((o.s-f.s)*.021,-3,3)+zc(f.s*.015+f.i)*1.6:_?78:60)+(M&&!v?26:0);f.speed=tr(f.speed,A,v?4.6:M?3.5:f.speed<A?1.32:1.75,g),f.roll+=g*f.speed;{let b=Sh(f.s),T=-b.k*f.speed*f.speed*.079,S=f.turn*Math.min(f.speed*.42,v?19:22)+T;f.vx=tr(f.vx,S,v?12:f.h>0?3.2:7.7,g),f.x+=f.vx*g,Uo(f.x)>Ja-.66&&(f.x=Math.sign(f.x)*(Ja-.67),f.cool<=0&&(f.speed*=.68,f.cool=.65,f.impact=1,m||e(w("\u64E6\u78B0\u62A4\u680F","Grazed the rail"),"hit",f)),f.vx=-Math.sign(f.x)*7);let R=f.s;f.s+=g*Math.sqrt(Math.max(0,f.speed*f.speed-f.vx*f.vx))/Nt(1-b.k*f.x,.88,1.14),f.lean=tr(f.lean,Nt(f.turn*.51+b.k*f.speed*.38,-.88,.88),9,g),f.vh-=25*g,f.h=Math.max(0,f.h+f.vh*g),f.h||(f.vh<-5&&!m&&e("","land"),f.vh=0);let k=Tm(f.s);er(R,Ln)<k.s&&er(f.s,Ln)>=k.s&&Uo(f.x-k.x)<3.3&&(f.energy=Math.min(1,f.energy+.38),f.pulse=1.36,k.jump&&(f.vh=14),m||e(k.jump?w("\u817E\u8DC3","AIR"):w("\u52A0\u901F\u5E26","RUSH"),"pad")),!f.finish&&f.s>=Sm*Ln&&(f.finish=a.time)}Sy(f,t);let E=f.trail;if(!E.length||f.p.distanceToSquared(E[E.length-1])>(t?1:1.69)){let b=f.p.clone();b.age=a.time,b.s=f.s,b.xLane=f.x,E.push(b)}for(;E.length&&(a.time-E[0].age>(t?8:1.1)||E.length>355);)E.shift()}function u(f,g){let x=!1;if(!f.h)for(let m of r){if(f===m)continue;let p=er(m.s-f.s+Ln/2,Ln)-Ln/2;if(p<0||p>115||m.finish)continue;if(p<3.45&&Uo(m.x-f.x)<1.02&&m.h<1.6){let M=f.x>m.x?1:-1;Uo(f.x+M*.8)>Ja-.7&&(M*=-1),f.vx+=M*g*100,f.x=Nt(f.x+M*g*3,-Ja+.67,Ja-.67),!f.boost&&!f.pulse&&!f.cool&&(f.speed=Math.min(f.speed,m.speed*.95))}let v=m.trail;if(!v.length||m.s-v[0].s<p)continue;let _=v[v.length-1];for(let M=v.length-1;M>=0&&(_=v[M],!(m.s-_.s>=p));M--);let y=Uo(_.xLane-f.x);Uo(_.y-f.p.y)>2||(y<(p<3?1.18:.86)&&!f.cool&&!f.boost&&!f.pulse?(f.speed*=.77,f.impact=1,f.cool=.97,f.i||e(w("\u5149\u8F68\u5E72\u6270","Trail interference"),"hit",f)):y>=.9&&y<3.6&&(x=!0))}f.near=x}return a.step=(f,g)=>{if(!a.over){if(a.time+=f,t){if(a.stepN++,a.autopilot=g==null,!a.replay&&a.stepN%12===1&&gy(a),a.stepN%120===0)for(let[x,m]of a.grid){let p=0;for(;p<m.length&&m[p].age<a.time-13;)p++;p===m.length?a.grid.delete(x):p&&m.splice(0,p)}for(let x of r)x.alive&&(x.clock=a.time,x.intent=a.replay?a.replay(x,a):x.i||g==null?xy(x,a):g);for(let x of r)x.alive&&Th(x,f,x.intent,e,l);m1(a,f,e,l)}else{for(let x of r)x.alive&&c(x,f,g);for(let x of r)x.alive&&u(x,f)}if(t){let x=r.filter(m=>m.alive).length;a.left=x,a.teams=a.squads.filter(m=>m.some(p=>p.alive)).length,a.allies=o.squad.filter(m=>m.alive).length,a.rank=a.allies?1:a.teams+1,a.focus.alive||(a.focus=o.squad.find(m=>m.alive)||a.focus),(!a.allies||a.teams<=1)&&(a.over=!0)}else a.rank=1+r.filter(x=>x.s>o.s).length,o.s>=a.lap*Ln&&(a.splits.push(a.time-a.last),a.last=a.time,a.lap===Sm?a.over=!0:(a.lap++,e(w("\u6700\u540E\u4E00\u5708","Final lap"),"pass")))}},a}var di=120,pl={coop:"\u534F\u540C\u4F5C\u6218",pinch:"\u4E24\u7FFC\u5939\u903C",air:"\u7A7A\u4E2D\u62E6\u622A",hit:"\u8FD1\u8DDD\u5C01\u9501",vault:"\u8DC3\u5899\u7A81\u56F4",chain:"\u8FDE\u7EED\u5C01\u9501",counter:"\u7A81\u56F4\u53CD\u51FB",final:"\u51B3\u80DC\u5C01\u9501",crowd:"\u6DF7\u6218\u622A\u51FB"};function Ty(t,e,n){let i=t.me;if(n||t.broadcast||i.alive||i.deadAt==null)return e;let s=Math.round(i.deadAt*di),r=i.killer>=0&&i.killer!==i.i?[i.killer]:[],o={kind:"exit",at:s,target:i.i,ids:r};return[...e,{personal:!0,title:"\u6211\u7684\u51FA\u5C40",kinds:[o.kind],marks:[o],target:i.i,ids:r,first:s,start:Math.max(0,s-10*di),end:s}]}function Ay(t,e){let n=t.bikes.map(()=>[]),i=t.bikes.map(()=>new Uint8Array(di)),s=new Map,r=[],o,a;function l(m){if(!e||t.autopilot||t.broadcast||t.replay||!t.me.alive)return;(m.kind==="chain"||m.kind==="vault"?m.target===t.me.i:m.ids.includes(t.me.i))&&(!o||o.score<m.score)&&(o=m)}function c(){let m=o;if(o=null,!!m){if(a){let p=d-a.tick;if(p<di&&a.score>=m.score||a.kind===m.kind&&p<2*di)return}a={tick:d,kind:m.kind,score:m.score},e(m.kind)}}function u(m){r.push(m),l(m)}let h=ny(t,u),d=0;function f(){if(!(t.stepN<=d)){d=t.stepN;for(let m of t.bikes)i[m.i][d%di]=+(m.air&&m.h>.25);for(let m of t.bikes){if(!m.alive&&m.deadAt!==t.time)continue;h.observe(m,d);let p=m.intent;if(p){let v=n[m.i],_=v.at(-1),y=+!!p.gas+2*!!p.brake+4*!!p.boost+8*!!p.jump;(!_||_[1]!==p.steer||_[2]!==y)&&v.push([d,p.steer,y])}if(!m.alive){let v=t.bikes[m.killer];if(!v||v.team===m.team)continue;let _=m.strike,y=_?t.time-_.age:0;if(_?_.owner!==v.i||y<0||y>.85:!m.fall)continue;let M=_?i[v.i][Math.round(_.age*di)%di]:v.air&&v.h>.5,A=m.air&&m.h>1.25&&M,E=t.mode===2,b=t.mode===1&&v.i===0,T=!t.classic&&t.over&&v.alive;if(!A&&(!v.alive||y>(E||b||T?.8:.5)))continue;let S=E&&t.bikes.some(L=>L.alive&&L!==v&&m.p.distanceToSquared(L.p)<16**2),k={kind:A?"air":b?"counter":T?"final":S?"crowd":"hit",final:T,at:d,target:m.i,team:v.team,ids:[v.i],score:(A?110:b?82:T?67:S?54:14)+Math.round(10*(1-y))+(T?10:0)};u(k),h.finish(v,m,k)}}if(d%12||t.mode===2)return c();for(let m of t.bikes){if(!m.alive)continue;let p=t.bikes.filter(v=>v.alive&&v.team!==m.team&&(v.target===m||!v.i&&t.autopilot===!1)&&Math.abs(v.y-m.y)<=5.5&&v.p.distanceToSquared(m.p)<27**2);for(let v=0;v<p.length;v++)for(let _=v+1;_<p.length;_++){let y=p[v],M=p[_];if(y.team!==M.team||y.target!==m&&M.target!==m)continue;let A=tt(m,y),E=tt(m,M),b=je(m,y),T=je(m,M),S=Math.min(y.p.distanceTo(m.p),M.p.distanceTo(m.p));if(S>13)continue;let R=A*E<0&&Math.min(Math.abs(A),Math.abs(E))>1.5&&Math.max(Math.abs(b),Math.abs(T))<18;if(!R&&!(Math.max(b,T)>1&&Math.min(b,T)<0&&Math.abs(b-T)>7||Math.abs(A-E)>6&&y.role!==M.role&&Math.max(b,T)>-3))continue;let k=(m.i*32+y.i)*32+M.i,L=s.get(k);(!L||d-L.last>12)&&(L={start:d,streak:0},s.set(k,L)),L.last=d,L.streak=R?L.streak+1:0;let F=L.streak>=4?"pinch":"coop";if(d-L.start<48&&F==="coop")continue;let V=(F==="pinch"?60:32)+Math.min(14,(d-L.start)/24)+13-S;if((!L.event||d-L.event.at>di*10)&&(L.event={target:m.i,team:y.team,ids:[y.i,M.i],score:0},r.push(L.event)),V>L.event.score){let D=L.event.kind!==F;Object.assign(L.event,{kind:F,at:d,score:V}),D&&l(L.event)}}}c()}}function g(){let m=[];for(let v of r.slice().sort((_,y)=>_.at-y.at)){let _=m.findLast(y=>y.target===v.target&&v.kind!=="chain"&&!y.kinds.includes("chain")&&y.team===v.team&&v.at-y.first<=di*13&&v.ids.some(M=>y.ids.includes(M)));_||(_={first:v.opening??v.at,target:v.target,team:v.team,ids:[],marks:[]},m.push(_)),_.ids=[...new Set([..._.ids,...v.ids])],_.marks.push(v),_.start=Math.max(0,_.first-4*di),_.end=Math.min(d,v.at+(["coop","pinch","vault"].includes(v.kind)?2*di:di)),_.kinds=[...new Set(_.marks.map(y=>y.kind))],_.score=Math.max(..._.marks.map(y=>y.score))+_.kinds.length*10+(_.kinds.includes("pinch")&&_.kinds.includes("air")?50:0),v.kind==="chain"&&(_.chain=!0),_.title=_.kinds.filter(y=>y!=="coop"||!_.kinds.includes("pinch")).filter(y=>y!=="hit"||_.kinds.length===1).slice(0,3).map(y=>pl[y]).join(" \xB7 "),v.kind==="chain"&&(v.doubleAir?_.title="\u7A7A\u4E2D\u53CC\u622A":v.airAt?_.title="\u7A7A\u4E2D\u62E6\u622A \xB7 \u8FDE\u7EED\u5C01\u9501":v.final&&(_.title="\u8FDE\u7EED\u5C01\u9501 \xB7 \u51B3\u80DC"))}let p=[];for(let v of m.sort((_,y)=>y.score-_.score))p.length>=6||p.length>=2&&v.kinds.length===1&&v.kinds[0]==="hit"||p.some(_=>_.chain&&_.ids.includes(v.target)&&v.ids.includes(_.target)&&v.first>=_.first&&v.first<=_.marks.at(-1).at)||p.some(_=>_.target===v.target&&Math.min(_.end,v.end)-Math.max(_.start,v.start)>di)||p.push(v);return p}function x(m){let p=(t.classic?Gh:or)(!0,m,t.seed,t.mode,t.district,t.archived);return p.broadcast=t.broadcast,p.classic=t.classic,p.me.name=t.me.name,p.replay=Or({tape:n,tasks:n.map(()=>[])}),p}return{sample:f,clips:g,restore:x,tape:n,events:r}}function Ey(t,e){let n=[],i=t.marks.filter(r=>r.kind!=="coop");t.chain&&i.push({at:t.first}),i.length||i.push(t.marks.at(-1));for(let r=t.start;r<t.end;){let o=e&&t.tactical&&i.some(l=>Math.abs(r-l.at)<78),a=e&&(o||i.some(l=>r>=l.at-132&&r<l.at+48));if(o){n.push({tick:r,quarter:o},{tick:r,quarter:o}),r++;continue}n.push({tick:r,half:a}),r+=a?1:2}let s=t.soloWin?100:t.end-t.marks.at(-1).at<48?t.tactical&&e?84:40:1;for(let r=0;r<s;r++)n.push({tick:t.end,half:!1});return n}function jm(t,e,n,i,s,r){let o=t.canvas.width/s,a=t.canvas.height/s,l=new Q,c=[],u=[];t.save(),t.scale(s,s),t.font="bold 13px Menlo, monospace",t.textAlign="center",t.textBaseline="middle",t.lineJoin="round";for(let h of n){let d=h.air&&h.h>.1,f=r?.includes(h.i)?h.name.replace("\u2726 ",""):"";if(!h.alive||!f&&!d||(l.copy(h.p).project(e),Math.max(Math.abs(l.x),Math.abs(l.y),Math.abs(l.z))>1))continue;let g=(1+l.x)*o/2,x=(1-l.y)*a/2,m=h.team?h.dye:i,v=ee(1.95*a/(2*e.position.distanceTo(h.p)*Math.tan(e.fov*Math.PI/360)),11,29)+Math.min(7,h.h),_=d?(h.vy>0?"\u2191 ":"\u2193 ")+h.h.toFixed(1)+" m":"",y=r?.[0]===h.i&&x<a*.73;c.push({x:g,y:x,ring:v,color:m,below:y,label:[f,_].filter(Boolean).join(" ")}),d&&(t.beginPath(),t.arc(g,x,v,0,Math.PI*2),t.lineWidth=4,t.strokeStyle="#041322d9",t.stroke(),t.strokeStyle=m,t.lineWidth=2,t.stroke())}for(let{x:h,y:d,ring:f,color:g,below:x,label:m}of c){t.strokeStyle=g;let p=t.measureText(m).width/2+7,v=ee(h,p+3,o-p-3),_;for(let y=0;y<8&&(_=ee(d+(y%2?1:-1)*(x?-1:1)*(f+18+Math.floor(y/2)*26),14,a-14),!(c.every(M=>Math.abs(M.y-_)>M.ring+12||Math.abs(M.x-v)>p+M.ring+2)&&u.every(M=>Math.abs(M.y-_)>24||Math.abs(M.x-v)>p+M.half+3)));y++);u.push({x:v,y:_,half:p}),t.beginPath(),t.moveTo(h,d+Math.sign(_-d)*f),t.lineTo(v,_),t.lineWidth=1.5,t.stroke(),t.beginPath(),t.roundRect(v-p,_-11,p*2,22,5),t.fillStyle="#031326ed",t.fill(),t.stroke(),t.fillStyle="#fff",t.fillText(m,v,_+.5)}t.restore()}function by(t){let e=t.getContext("2d");return(n,i,s)=>{if(!(n?.overview&&n.bikes.some(c=>c.alive&&c.air&&c.h>.1))){t.hidden||(t.hidden=!0);return}t.hidden&&(t.hidden=!1);let o=Math.min(1.5,devicePixelRatio),a=Math.round(innerWidth*o),l=Math.round(innerHeight*o);t.width!==a||t.height!==l?(t.width=a,t.height=l):e.clearRect(0,0,a,l),jm(e,i,n.bikes,s,o)}}function Ab(t,e=t.start){return t.chain?t.ids[e>t.first?1:0]:t.target}function Eb(t){return t.audit||t.soloWin||t.personal||t.chain||t.kinds.includes("vault")?t.target:t.marks.findLast(n=>!["pinch","coop"].includes(n.kind))?.ids[0]??t.ids[0]}function Wh(t,e){let n=e.bikes[t.target],i=[...t.ids,...t.extra||[]].map(y=>e.bikes[y]),s=t.marks.find(y=>y.kind==="air")?.at??t.marks[0].airAt,r=e.bikes[Eb(t)],o=new Q,a=new Q,l=0,c=new Q,u=t.chain||t.kinds.includes("counter"),h=u?48:30,d=new Q,f=new Q,g=new Q,x=0;function m(y){return ee((h+20-y.p.distanceTo(n.p))/20,0,1)*ee(1-(e.time-(y.deadAt??e.time))*2,0,1)}function p(y=!0){y&&(e.focus=n);let M=r.x,A=r.x,E=r.z,b=r.z;for(let V of[n,...i]){let D=(t.tactical&&!t.soloWin&&!t.audit?1:ee((95-V.p.distanceTo(r.p))/28,0,1))*ee(1-(e.time-(V.deadAt??e.time))*1.6,0,1),I=r.x+(V.x-r.x)*D,C=r.z+(V.z-r.z)*D;M=Math.min(M,I),A=Math.max(A,I),E=Math.min(E,C),b=Math.max(b,C)}a.set((M+A)/2,r.y,(E+b)/2),o.lerp(a,l?.13:1);let T=Math.max(42,(A-M+24)*9/16,b-E+30)*(t.tactical?1.12:1);l+=(T-l)*(l?.09:1),g.copy(n.p);let S=1;for(let V of i){let D=m(V);g.addScaledVector(V.p,D),S+=D}g.divideScalar(S),g.y+=1.2,d.lerp(g,x?.17:1);let R=0;for(let V of[n,...i]){let D=V===n?1:m(V);R=Math.max(R,V.p.distanceTo(d)*D)}let k=s?ee((e.stepN-s+260)/160,0,1):0,L=k*k*(3-2*k);if(f.set(-10-9*L,23-11*L,16-21*L).normalize(),e.district){c.set(-Math.sign(d.x)*Math.max(0,Math.abs(d.x)-372),0,-Math.sign(d.z)*Math.max(0,Math.abs(d.z)-372));let V=ee(c.length()/65,0,1);c.normalize(),c.y=.82,f.lerp(c.normalize(),V*V*(3-2*V)).normalize()}let F=Math.max(26-6*L,Math.min(u?67:49,(R+3)*2.35));x+=(F-x)*(x?.08:1)}function v(y){y.up.set(0,1,0),y.position.copy(d).addScaledVector(f,x*Math.max(1,1/y.aspect)),y.lookAt(d),y.fov=60}function _(y){y.up.set(0,0,-1),y.position.copy(o),y.position.y+=l*1.32,y.lookAt(o),y.fov=54}return{update:p,direct:v,overhead:_,anchor:r,get hero(){return e.bikes[Ab(t,e.stepN)]}}}function Cy(t,e){let n=s=>e.bikes[s].name,i=t.ids.map(n).join(" + ");if(t.personal){let s=(t.end-t.start)/120;return w("\u51FA\u5C40\u524D ","Last ")+(s===10?"10":s.toFixed(2))+w(" \u79D2"," s")+(i?w("  \xB7  \u5C01\u9501\u8005 ","  \xB7  Blocked by ")+i:"")}return t.chain?n(t.target)+" \u2192 "+i:t.kinds[0]==="vault"?n(t.target)+w(" \u8D8A\u8FC7 "," clears ")+n(t.marks[0].ids[0])+w(" \u7684\u5149\u5899","\u2019s wall"):i+" \u2192 "+n(t.target)}function Zm(t,e){if(t.tactical)return t.cues.findLast(([s])=>e>=s)[1];if(t.personal)return e===t.end?w("\u51FA\u5C40","Eliminated"):w("\u8DDD\u51FA\u5C40 ","Elimination in ")+((t.end-e)/120).toFixed(1)+w(" \u79D2"," s");let n=t.marks.at(-1);if(t.chain)return e<t.first-130?w("\u8FFD\u9010","Chase"):e<t.first?n.airAt===t.first?w("\u7A7A\u4E2D\u62E6\u622A","Air intercept"):w("\u62A2\u5360\u524D\u8DEF","Taking the lead"):e<n.at?n.doubleAir?w("\u7A7A\u4E2D\u62E6\u622A \xB7 \u9996\u6B21\u547D\u4E2D","Air intercept \xB7 First hit"):w("\u9996\u6B21\u5C01\u9501 \xB7 \u518D\u6B21\u51FA\u51FB","First hit \xB7 Back in pursuit"):n.doubleAir?w("\u7A7A\u4E2D\u53CC\u622A","Double air intercept"):n.final?w("\u8FDE\u7EED\u5C01\u9501 \xB7 \u51B3\u80DC","Streak \xB7 Match point"):w("\u8FDE\u7EED\u5C01\u9501","Streak");let i=t.marks.find(s=>s.kind!=="coop"&&s.at>=e-36)??n;return e>=n.at&&["hit","air","counter","final","crowd"].includes(n.kind)?Is(pl[n.kind])+w("\u6210\u529F"," \xB7 Success"):e>=i.at-155&&e<=i.at+72?Is(pl[i.kind]):t.ids.length>1&&bb(t)?w("\u534F\u540C\u8FFD\u51FB","Team pursuit"):w("\u8FFD\u9010","Chase")}function bb(t){return t.kinds.some(e=>e==="pinch"||e==="coop")}function Ry(t,e,n,i,s,r,o,a,l){let c=l==="chase"||l==="helmet"?i.focus:null,u=s.tick,h=n.marks.find(E=>E.at>=u-36&&E.kind!=="coop")??n.marks.at(-1),d=u>=h.at-155?h.ids:n.ids,f=E=>E.team?E.dye:o,g='Arial,"PingFang SC","Microsoft YaHei",sans-serif',x=(E,b,T,S,R,k="left",L=g)=>(t.font="bold "+S+"px "+L,t.fillStyle=R,t.textAlign=k,t.fillText(E,b,T),t.measureText(E).width);t.drawImage(e,0,0,1920,1080),l==="top"&&jm(t,a,i.bikes,o,2,n.tactical?[n.target,...n.ids,...n.extra||[]]:null);let m=t.createLinearGradient(0,0,0,1080);if(m.addColorStop(0,"#020a18db"),m.addColorStop(.17,"#020a1800"),m.addColorStop(.73,"#020a1800"),m.addColorStop(1,"#020a18ef"),t.fillStyle=m,t.fillRect(0,0,1920,1080),x("RIFT",62,82,48,"#ff6638","left","Arial Black,Arial"),x(n.tactical?n.title+"   /   "+n.source:(i.classic?w("\u7ECF\u5178\u56DE\u653E","Classic replay"):ts[i.mode])+"   /   #"+i.seed,218,79,28,"#edf5ff"),x(r(u/120),1858,82,38,"#fff","right","Menlo,monospace"),c){let E=n.tactical&&!n.soloWin&&!n.audit?w("\u88AB\u5C01\u9501\u8005","Target"):w("\u4E3B\u89D2\u89C6\u89D2","Rider");if(x(E+"  /  "+c.name,1858,130,28,f(c),"right"),l==="chase"&&n.tactical){let b=c.p.clone().project(a),T=(1+b.x)*960,S=(1-b.y)*540,R=c.alive?c.name:c.name+w(" \xB7 \u51FA\u5C40"," \xB7 OUT");t.save(),t.font="bold 25px Arial,sans-serif";let k=t.measureText(R).width+30;t.strokeStyle=f(c),t.lineWidth=3,t.beginPath(),t.moveTo(T+36,S),t.lineTo(T+70,S-25),t.lineTo(T+92,S-25),t.stroke(),t.fillStyle="#041322df",t.beginPath(),t.roundRect(T+92,S-48,k,46,8),t.fill(),t.stroke(),t.textBaseline="middle",x(R,T+107,S-24,25,"#fff"),t.restore()}}let p=h.kind==="vault",v=n.audit||n.personal||n.chain||n.soloWin||p?[n.target]:d,_=n.audit||n.personal||n.soloWin?[]:n.chain?d:p?[h.ids[0]]:[n.target],y=f(i.bikes[v[0]]),M=v.map(E=>i.bikes[E].name).join("  +  "),A=92+x(M,92,938,30,y);n.soloWin?x(w("   /   \u5269\u4F59\u5BF9\u624B ","   /   Rivals left ")+(i.left-1)+w("   \xB7   \u5C01\u9501 ","   \xB7   KOs ")+i.bikes[n.target].kills,A,938,30,"#fff"):n.personal&&d.length?x(w("   /   \u5C01\u9501\u8005 ","   /   Blocked by ")+i.bikes[d[0]].name,A,938,30,f(i.bikes[d[0]])):!n.personal&&!n.audit&&(A+=x(p?"   \u2191   ":"   \u2192   ",A,938,30,"#fff"));for(let[E,b]of _.entries())E&&(A+=x("   +   ",A,938,30,"#fff")),A+=x(i.bikes[b].name,A,938,30,f(i.bikes[b]));t.fillStyle=y,t.fillRect(63,912,7,100),x(Zm(n,u),92,1009,n.tactical?45:53,"#fff"),s.quarter?x(w("0.25\xD7   \u6162\u52A8\u4F5C","0.25\xD7   Slow motion"),1858,1005,32,"#83fff2","right"):s.half&&x(w("0.5\xD7   \u6162\u52A8\u4F5C","0.5\xD7   Slow motion"),1858,1005,32,"#83fff2","right"),t.fillStyle="#73f7e3",t.fillRect(0,1075,1920*(u-n.start)/(n.end-n.start),5)}var o0=(t,e,n)=>{if(!e.has(t))throw TypeError("Cannot "+n)},W=(t,e,n)=>(o0(t,e,"read from private field"),n?n.call(t):e.get(t)),mt=(t,e,n)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,n)},In=(t,e,n,i)=>(o0(t,e,"write to private field"),i?i.call(t,n):e.set(t,n),n),Cb=(t,e,n,i)=>({set _(s){In(t,e,s,n)},get _(){return W(t,e,i)}}),yt=(t,e,n)=>(o0(t,e,"access private method"),n),St=new Uint8Array(8),Ts=new DataView(St.buffer),wn=t=>[(t%256+256)%256],Pt=t=>(Ts.setUint16(0,t,!1),[St[0],St[1]]),Rb=t=>(Ts.setInt16(0,t,!1),[St[0],St[1]]),Py=t=>(Ts.setUint32(0,t,!1),[St[1],St[2],St[3]]),Ne=t=>(Ts.setUint32(0,t,!1),[St[0],St[1],St[2],St[3]]),Ib=t=>(Ts.setInt32(0,t,!1),[St[0],St[1],St[2],St[3]]),Go=t=>(Ts.setUint32(0,Math.floor(t/2**32),!1),Ts.setUint32(4,t,!1),[St[0],St[1],St[2],St[3],St[4],St[5],St[6],St[7]]),a0=t=>(Ts.setInt16(0,2**8*t,!1),[St[0],St[1]]),ws=t=>(Ts.setInt32(0,2**16*t,!1),[St[0],St[1],St[2],St[3]]),Km=t=>(Ts.setInt32(0,2**30*t,!1),[St[0],St[1],St[2],St[3]]),Gi=(t,e=!1)=>{let n=Array(t.length).fill(null).map((i,s)=>t.charCodeAt(s));return e&&n.push(0),n},Kh=t=>t&&t[t.length-1],l0=t=>{let e;for(let n of t)(!e||n.presentationTimestamp>e.presentationTimestamp)&&(e=n);return e},Ss=(t,e,n=!0)=>{let i=t*e;return n?Math.round(i):i},ky=t=>{let e=t*(Math.PI/180),n=Math.cos(e),i=Math.sin(e);return[n,i,0,-i,n,0,0,0,1]},zy=ky(0),Ly=t=>[ws(t[0]),ws(t[1]),Km(t[2]),ws(t[3]),ws(t[4]),Km(t[5]),ws(t[6]),ws(t[7]),Km(t[8])],Nc=t=>!t||typeof t!="object"?t:Array.isArray(t)?t.map(Nc):Object.fromEntries(Object.entries(t).map(([e,n])=>[e,Nc(n)])),vl=t=>t>=0&&t<2**32,mn=(t,e,n)=>({type:t,contents:e&&new Uint8Array(e.flat(10)),children:n}),qt=(t,e,n,i,s)=>mn(t,[wn(e),Py(n),i??[]],s),Pb=t=>{let e=512;return t.fragmented?mn("ftyp",[Gi("iso5"),Ne(e),Gi("iso5"),Gi("iso6"),Gi("mp41")]):mn("ftyp",[Gi("isom"),Ne(e),Gi("isom"),t.holdsAvc?Gi("avc1"):[],Gi("mp41")])},Jm=t=>({type:"mdat",largeSize:t}),kb=t=>({type:"free",size:t}),Xh=(t,e,n=!1)=>mn("moov",null,[zb(e,t),...t.map(i=>Lb(i,e)),n?fC(t):null]),zb=(t,e)=>{let n=Ss(Math.max(0,...e.filter(o=>o.samples.length>0).map(o=>{let a=l0(o.samples);return a.presentationTimestamp+a.duration})),e0),i=Math.max(...e.map(o=>o.id))+1,s=!vl(t)||!vl(n),r=s?Go:Ne;return qt("mvhd",+s,0,[r(t),r(t),Ne(e0),r(n),ws(1),a0(1),Array(10).fill(0),Ly(zy),Array(24).fill(0),Ne(i)])},Lb=(t,e)=>mn("trak",null,[Db(t,e),Nb(t,e)]),Db=(t,e)=>{let n=l0(t.samples),i=Ss(n?n.presentationTimestamp+n.duration:0,e0),s=!vl(e)||!vl(i),r=s?Go:Ne,o;return t.info.type==="video"?o=typeof t.info.rotation=="number"?ky(t.info.rotation):t.info.rotation:o=zy,qt("tkhd",+s,3,[r(e),r(e),Ne(t.id),Ne(0),r(i),Array(8).fill(0),Pt(0),Pt(0),a0(t.info.type==="audio"?1:0),Pt(0),Ly(o),ws(t.info.type==="video"?t.info.width:0),ws(t.info.type==="video"?t.info.height:0)])},Nb=(t,e)=>mn("mdia",null,[Ub(t,e),Fb(t.info.type==="video"?"vide":"soun"),Ob(t)]),Ub=(t,e)=>{let n=l0(t.samples),i=Ss(n?n.presentationTimestamp+n.duration:0,t.timescale),s=!vl(e)||!vl(i),r=s?Go:Ne;return qt("mdhd",+s,0,[r(e),r(e),Ne(t.timescale),r(i),Pt(21956),Pt(0)])},Fb=t=>qt("hdlr",0,0,[Gi("mhlr"),Gi(t),Ne(0),Ne(0),Ne(0),Gi("mp4-muxer-hdlr",!0)]),Ob=t=>mn("minf",null,[t.info.type==="video"?Bb():Vb(),Hb(),Xb(t)]),Bb=()=>qt("vmhd",0,1,[Pt(0),Pt(0),Pt(0),Pt(0)]),Vb=()=>qt("smhd",0,0,[Pt(0),Pt(0)]),Hb=()=>mn("dinf",null,[Gb()]),Gb=()=>qt("dref",0,0,[Ne(1)],[Wb()]),Wb=()=>qt("url ",0,1),Xb=t=>{let e=t.compositionTimeOffsetTable.length>1||t.compositionTimeOffsetTable.some(n=>n.sampleCompositionTimeOffset!==0);return mn("stbl",null,[qb(t),rC(t),oC(t),aC(t),lC(t),cC(t),e?uC(t):null])},qb=t=>qt("stsd",0,0,[Ne(1)],[t.info.type==="video"?Yb(MC[t.info.codec],t):nC(SC[t.info.codec],t)]),Yb=(t,e)=>mn(t,[Array(6).fill(0),Pt(1),Pt(0),Pt(0),Array(12).fill(0),Pt(e.info.width),Pt(e.info.height),Ne(4718592),Ne(4718592),Ne(0),Pt(1),Array(32).fill(0),Pt(24),Rb(65535)],[wC[e.info.codec](e),e.info.decoderConfig.colorSpace?Jb(e):null]),jb={bt709:1,bt470bg:5,smpte170m:6},Zb={bt709:1,smpte170m:6,"iec61966-2-1":13},Kb={rgb:0,bt709:1,bt470bg:5,smpte170m:6},Jb=t=>mn("colr",[Gi("nclx"),Pt(jb[t.info.decoderConfig.colorSpace.primaries]),Pt(Zb[t.info.decoderConfig.colorSpace.transfer]),Pt(Kb[t.info.decoderConfig.colorSpace.matrix]),wn((t.info.decoderConfig.colorSpace.fullRange?1:0)<<7)]),$b=t=>t.info.decoderConfig&&mn("avcC",[...new Uint8Array(t.info.decoderConfig.description)]),Qb=t=>t.info.decoderConfig&&mn("hvcC",[...new Uint8Array(t.info.decoderConfig.description)]),eC=t=>{if(!t.info.decoderConfig)return null;let e=t.info.decoderConfig;if(!e.colorSpace)throw new Error("'colorSpace' is required in the decoder config for VP9.");let n=e.codec.split("."),i=Number(n[1]),s=Number(n[2]),a=(Number(n[3])<<4)+(0<<1)+Number(e.colorSpace.fullRange);return qt("vpcC",1,0,[wn(i),wn(s),wn(a),wn(2),wn(2),wn(2),Pt(0)])},tC=()=>{let n=(1<<7)+1;return mn("av1C",[n,0,0,0])},nC=(t,e)=>mn(t,[Array(6).fill(0),Pt(1),Pt(0),Pt(0),Ne(0),Pt(e.info.numberOfChannels),Pt(16),Pt(0),Pt(0),ws(e.info.sampleRate)],[TC[e.info.codec](e)]),iC=t=>{let e=new Uint8Array(t.info.decoderConfig.description);return qt("esds",0,0,[Ne(58753152),wn(32+e.byteLength),Pt(1),wn(0),Ne(75530368),wn(18+e.byteLength),wn(64),wn(21),Py(0),Ne(130071),Ne(130071),Ne(92307584),wn(e.byteLength),...e,Ne(109084800),wn(1),wn(2)])},sC=t=>{let e=3840,n=0,i=t.info.decoderConfig?.description;if(i){if(i.byteLength<18)throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");let s=ArrayBuffer.isView(i)?new DataView(i.buffer,i.byteOffset,i.byteLength):new DataView(i);e=s.getUint16(10,!0),n=s.getInt16(14,!0)}return mn("dOps",[wn(0),wn(t.info.numberOfChannels),Pt(e),Ne(t.info.sampleRate),a0(n),wn(0)])},rC=t=>qt("stts",0,0,[Ne(t.timeToSampleTable.length),t.timeToSampleTable.map(e=>[Ne(e.sampleCount),Ne(e.sampleDelta)])]),oC=t=>{if(t.samples.every(n=>n.type==="key"))return null;let e=[...t.samples.entries()].filter(([,n])=>n.type==="key");return qt("stss",0,0,[Ne(e.length),e.map(([n])=>Ne(n+1))])},aC=t=>qt("stsc",0,0,[Ne(t.compactlyCodedChunkTable.length),t.compactlyCodedChunkTable.map(e=>[Ne(e.firstChunk),Ne(e.samplesPerChunk),Ne(1)])]),lC=t=>qt("stsz",0,0,[Ne(0),Ne(t.samples.length),t.samples.map(e=>Ne(e.size))]),cC=t=>t.finalizedChunks.length>0&&Kh(t.finalizedChunks).offset>=2**32?qt("co64",0,0,[Ne(t.finalizedChunks.length),t.finalizedChunks.map(e=>Go(e.offset))]):qt("stco",0,0,[Ne(t.finalizedChunks.length),t.finalizedChunks.map(e=>Ne(e.offset))]),uC=t=>qt("ctts",0,0,[Ne(t.compositionTimeOffsetTable.length),t.compositionTimeOffsetTable.map(e=>[Ne(e.sampleCount),Ne(e.sampleCompositionTimeOffset)])]),fC=t=>mn("mvex",null,t.map(hC)),hC=t=>qt("trex",0,0,[Ne(t.id),Ne(1),Ne(0),Ne(0),Ne(0)]),Iy=(t,e)=>mn("moof",null,[dC(t),...e.map(pC)]),dC=t=>qt("mfhd",0,0,[Ne(t)]),Dy=t=>{let e=0,n=0,i=0,s=0,r=t.type==="delta";return n|=+r,r?e|=1:e|=2,e<<24|n<<16|i<<8|s},pC=t=>mn("traf",null,[mC(t),gC(t),xC(t)]),mC=t=>{let e=0;e|=8,e|=16,e|=32,e|=131072;let n=t.currentChunk.samples[1]??t.currentChunk.samples[0],i={duration:n.timescaleUnitsToNextSample,size:n.size,flags:Dy(n)};return qt("tfhd",0,e,[Ne(t.id),Ne(i.duration),Ne(i.size),Ne(i.flags)])},gC=t=>qt("tfdt",1,0,[Go(Ss(t.currentChunk.startTimestamp,t.timescale))]),xC=t=>{let e=t.currentChunk.samples.map(x=>x.timescaleUnitsToNextSample),n=t.currentChunk.samples.map(x=>x.size),i=t.currentChunk.samples.map(Dy),s=t.currentChunk.samples.map(x=>Ss(x.presentationTimestamp-x.decodeTimestamp,t.timescale)),r=new Set(e),o=new Set(n),a=new Set(i),l=new Set(s),c=a.size===2&&i[0]!==i[1],u=r.size>1,h=o.size>1,d=!c&&a.size>1,f=l.size>1||[...l].some(x=>x!==0),g=0;return g|=1,g|=4*+c,g|=256*+u,g|=512*+h,g|=1024*+d,g|=2048*+f,qt("trun",1,g,[Ne(t.currentChunk.samples.length),Ne(t.currentChunk.offset-t.currentChunk.moofOffset||0),c?Ne(i[0]):[],t.currentChunk.samples.map((x,m)=>[u?Ne(e[m]):[],h?Ne(n[m]):[],d?Ne(i[m]):[],f?Ib(s[m]):[]])])},vC=t=>mn("mfra",null,[...t.map(yC),_C()]),yC=(t,e)=>qt("tfra",1,0,[Ne(t.id),Ne(63),Ne(t.finalizedChunks.length),t.finalizedChunks.map(i=>[Go(Ss(i.startTimestamp,t.timescale)),Go(i.moofOffset),Ne(e+1),Ne(1),Ne(1)])]),_C=()=>qt("mfro",0,0,[Ne(0)]),MC={avc:"avc1",hevc:"hvc1",vp9:"vp09",av1:"av01"},wC={avc:$b,hevc:Qb,vp9:eC,av1:tC},SC={aac:"mp4a",opus:"Opus"},TC={aac:iC,opus:sC},EL=Symbol("isTarget"),nd=class{},c0=class extends nd{constructor(){super(...arguments),this.buffer=null}},Ny=class extends nd{constructor(t){if(super(),this.options=t,typeof t!="object")throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");if(t.onData){if(typeof t.onData!="function")throw new TypeError("options.onData, when provided, must be a function.");if(t.onData.length<2)throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.")}if(t.chunked!==void 0&&typeof t.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(t.chunkSize!==void 0&&(!Number.isInteger(t.chunkSize)||t.chunkSize<1024))throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.")}},AC=class extends nd{constructor(t,e){if(super(),this.stream=t,this.options=e,!(t instanceof FileSystemWritableFileStream))throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");if(e!==void 0&&typeof e!="object")throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");if(e&&e.chunkSize!==void 0&&(!Number.isInteger(e.chunkSize)||e.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer")}},Fo,ml,Uy=class{constructor(){this.pos=0,mt(this,Fo,new Uint8Array(8)),mt(this,ml,new DataView(W(this,Fo).buffer)),this.offsets=new WeakMap}seek(t){this.pos=t}writeU32(t){W(this,ml).setUint32(0,t,!1),this.write(W(this,Fo).subarray(0,4))}writeU64(t){W(this,ml).setUint32(0,Math.floor(t/2**32),!1),W(this,ml).setUint32(4,t,!1),this.write(W(this,Fo).subarray(0,8))}writeAscii(t){for(let e=0;e<t.length;e++)W(this,ml).setUint8(e%8,t.charCodeAt(e)),e%8===7&&this.write(W(this,Fo));t.length%8!==0&&this.write(W(this,Fo).subarray(0,t.length%8))}writeBox(t){if(this.offsets.set(t,this.pos),t.contents&&!t.children)this.writeBoxHeader(t,t.size??t.contents.byteLength+8),this.write(t.contents);else{let e=this.pos;if(this.writeBoxHeader(t,0),t.contents&&this.write(t.contents),t.children)for(let s of t.children)s&&this.writeBox(s);let n=this.pos,i=t.size??n-e;this.seek(e),this.writeBoxHeader(t,i),this.seek(n)}}writeBoxHeader(t,e){this.writeU32(t.largeSize?1:e),this.writeAscii(t.type),t.largeSize&&this.writeU64(e)}measureBoxHeader(t){return 8+(t.largeSize?8:0)}patchBox(t){let e=this.pos;this.seek(this.offsets.get(t)),this.writeBox(t),this.seek(e)}measureBox(t){if(t.contents&&!t.children)return this.measureBoxHeader(t)+t.contents.byteLength;{let e=this.measureBoxHeader(t);if(t.contents&&(e+=t.contents.byteLength),t.children)for(let n of t.children)n&&(e+=this.measureBox(n));return e}}};Fo=new WeakMap;ml=new WeakMap;var qh,Ho,Vc,Lc,Yh,$m,EC=class extends Uy{constructor(t){super(),mt(this,Yh),mt(this,qh,void 0),mt(this,Ho,new ArrayBuffer(2**16)),mt(this,Vc,new Uint8Array(W(this,Ho))),mt(this,Lc,0),In(this,qh,t)}write(t){yt(this,Yh,$m).call(this,this.pos+t.byteLength),W(this,Vc).set(t,this.pos),this.pos+=t.byteLength,In(this,Lc,Math.max(W(this,Lc),this.pos))}finalize(){yt(this,Yh,$m).call(this,this.pos),W(this,qh).buffer=W(this,Ho).slice(0,Math.max(W(this,Lc),this.pos))}};qh=new WeakMap;Ho=new WeakMap;Vc=new WeakMap;Lc=new WeakMap;Yh=new WeakSet;$m=function(t){let e=W(this,Ho).byteLength;for(;e<t;)e*=2;if(e===W(this,Ho).byteLength)return;let n=new ArrayBuffer(e),i=new Uint8Array(n);i.set(W(this,Vc),0),In(this,Ho,n),In(this,Vc,i)};var bC=2**24,CC=2,Uc,Oo,Dc,lr,Ai,Jh,Qm,u0,Fy,f0,Oy,Fc,$h,h0=class extends Uy{constructor(t){super(),mt(this,Jh),mt(this,u0),mt(this,f0),mt(this,Fc),mt(this,Uc,void 0),mt(this,Oo,[]),mt(this,Dc,void 0),mt(this,lr,void 0),mt(this,Ai,[]),In(this,Uc,t),In(this,Dc,t.options?.chunked??!1),In(this,lr,t.options?.chunkSize??bC)}write(t){W(this,Oo).push({data:t.slice(),start:this.pos}),this.pos+=t.byteLength}flush(){if(W(this,Oo).length===0)return;let t=[],e=[...W(this,Oo)].sort((n,i)=>n.start-i.start);t.push({start:e[0].start,size:e[0].data.byteLength});for(let n=1;n<e.length;n++){let i=t[t.length-1],s=e[n];s.start<=i.start+i.size?i.size=Math.max(i.size,s.start+s.data.byteLength-i.start):t.push({start:s.start,size:s.data.byteLength})}for(let n of t){n.data=new Uint8Array(n.size);for(let i of W(this,Oo))n.start<=i.start&&i.start<n.start+n.size&&n.data.set(i.data,i.start-n.start);W(this,Dc)?(yt(this,Jh,Qm).call(this,n.data,n.start),yt(this,Fc,$h).call(this)):W(this,Uc).options.onData?.(n.data,n.start)}W(this,Oo).length=0}finalize(){W(this,Dc)&&yt(this,Fc,$h).call(this,!0)}};Uc=new WeakMap;Oo=new WeakMap;Dc=new WeakMap;lr=new WeakMap;Ai=new WeakMap;Jh=new WeakSet;Qm=function(t,e){let n=W(this,Ai).findIndex(a=>a.start<=e&&e<a.start+W(this,lr));n===-1&&(n=yt(this,f0,Oy).call(this,e));let i=W(this,Ai)[n],s=e-i.start,r=t.subarray(0,Math.min(W(this,lr)-s,t.byteLength));i.data.set(r,s);let o={start:s,end:s+r.byteLength};if(yt(this,u0,Fy).call(this,i,o),i.written[0].start===0&&i.written[0].end===W(this,lr)&&(i.shouldFlush=!0),W(this,Ai).length>CC){for(let a=0;a<W(this,Ai).length-1;a++)W(this,Ai)[a].shouldFlush=!0;yt(this,Fc,$h).call(this)}r.byteLength<t.byteLength&&yt(this,Jh,Qm).call(this,t.subarray(r.byteLength),e+r.byteLength)};u0=new WeakSet;Fy=function(t,e){let n=0,i=t.written.length-1,s=-1;for(;n<=i;){let r=Math.floor(n+(i-n+1)/2);t.written[r].start<=e.start?(n=r+1,s=r):i=r-1}for(t.written.splice(s+1,0,e),(s===-1||t.written[s].end<e.start)&&s++;s<t.written.length-1&&t.written[s].end>=t.written[s+1].start;)t.written[s].end=Math.max(t.written[s].end,t.written[s+1].end),t.written.splice(s+1,1)};f0=new WeakSet;Oy=function(t){let n={start:Math.floor(t/W(this,lr))*W(this,lr),data:new Uint8Array(W(this,lr)),written:[],shouldFlush:!1};return W(this,Ai).push(n),W(this,Ai).sort((i,s)=>i.start-s.start),W(this,Ai).indexOf(n)};Fc=new WeakSet;$h=function(t=!1){for(let e=0;e<W(this,Ai).length;e++){let n=W(this,Ai)[e];if(!(!n.shouldFlush&&!t)){for(let i of n.written)W(this,Uc).options.onData?.(n.data.subarray(i.start,i.end),n.start+i.start);W(this,Ai).splice(e--,1)}}};var RC=class extends h0{constructor(t){super(new Ny({onData:(e,n)=>t.stream.write({type:"write",data:e,position:n}),chunked:!0,chunkSize:t.options?.chunkSize}))}},e0=1e3,IC=["avc","hevc","vp9","av1"],PC=["aac","opus"],kC=2082844800,zC=["strict","offset","cross-track-offset"],Ye,st,Qh,Ti,Nn,Rn,gl,xl,d0,Bo,Vo,Oc,t0,By,n0,Vy,p0,Hy,i0,Gy,m0,Wy,jh,s0,Ms,ar,g0,Xy,Bc,ed,td,x0,yl,Hc,Zh,r0,qy=class{constructor(t){if(mt(this,t0),mt(this,n0),mt(this,p0),mt(this,i0),mt(this,m0),mt(this,jh),mt(this,Ms),mt(this,g0),mt(this,Bc),mt(this,td),mt(this,yl),mt(this,Zh),mt(this,Ye,void 0),mt(this,st,void 0),mt(this,Qh,void 0),mt(this,Ti,void 0),mt(this,Nn,null),mt(this,Rn,null),mt(this,gl,Math.floor(Date.now()/1e3)+kC),mt(this,xl,[]),mt(this,d0,1),mt(this,Bo,[]),mt(this,Vo,[]),mt(this,Oc,!1),yt(this,t0,By).call(this,t),t.video=Nc(t.video),t.audio=Nc(t.audio),t.fastStart=Nc(t.fastStart),this.target=t.target,In(this,Ye,{firstTimestampBehavior:"strict",...t}),t.target instanceof c0)In(this,st,new EC(t.target));else if(t.target instanceof Ny)In(this,st,new h0(t.target));else if(t.target instanceof AC)In(this,st,new RC(t.target));else throw new Error(`Invalid target: ${t.target}`);yt(this,i0,Gy).call(this),yt(this,n0,Vy).call(this)}addVideoChunk(t,e,n,i){if(!(t instanceof EncodedVideoChunk))throw new TypeError("addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.");if(e&&typeof e!="object")throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");if(n!==void 0&&(!Number.isFinite(n)||n<0))throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");if(i!==void 0&&!Number.isFinite(i))throw new TypeError("addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number.");let s=new Uint8Array(t.byteLength);t.copyTo(s),this.addVideoChunkRaw(s,t.type,n??t.timestamp,t.duration,e,i)}addVideoChunkRaw(t,e,n,i,s,r){if(!(t instanceof Uint8Array))throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(n)||n<0)throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.");if(s&&typeof s!="object")throw new TypeError("addVideoChunkRaw's fifth argument (meta), when provided, must be an object.");if(r!==void 0&&!Number.isFinite(r))throw new TypeError("addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number.");if(yt(this,Zh,r0).call(this),!W(this,Ye).video)throw new Error("No video track declared.");if(typeof W(this,Ye).fastStart=="object"&&W(this,Nn).samples.length===W(this,Ye).fastStart.expectedVideoChunks)throw new Error(`Cannot add more video chunks than specified in 'fastStart' (${W(this,Ye).fastStart.expectedVideoChunks}).`);let o=yt(this,jh,s0).call(this,W(this,Nn),t,e,n,i,s,r);if(W(this,Ye).fastStart==="fragmented"&&W(this,Rn)){for(;W(this,Vo).length>0&&W(this,Vo)[0].decodeTimestamp<=o.decodeTimestamp;){let a=W(this,Vo).shift();yt(this,Ms,ar).call(this,W(this,Rn),a)}o.decodeTimestamp<=W(this,Rn).lastDecodeTimestamp?yt(this,Ms,ar).call(this,W(this,Nn),o):W(this,Bo).push(o)}else yt(this,Ms,ar).call(this,W(this,Nn),o)}addAudioChunk(t,e,n){if(!(t instanceof EncodedAudioChunk))throw new TypeError("addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.");if(e&&typeof e!="object")throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");if(n!==void 0&&(!Number.isFinite(n)||n<0))throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");let i=new Uint8Array(t.byteLength);t.copyTo(i),this.addAudioChunkRaw(i,t.type,n??t.timestamp,t.duration,e)}addAudioChunkRaw(t,e,n,i,s){if(!(t instanceof Uint8Array))throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(n)||n<0)throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.");if(s&&typeof s!="object")throw new TypeError("addAudioChunkRaw's fifth argument (meta), when provided, must be an object.");if(yt(this,Zh,r0).call(this),!W(this,Ye).audio)throw new Error("No audio track declared.");if(typeof W(this,Ye).fastStart=="object"&&W(this,Rn).samples.length===W(this,Ye).fastStart.expectedAudioChunks)throw new Error(`Cannot add more audio chunks than specified in 'fastStart' (${W(this,Ye).fastStart.expectedAudioChunks}).`);let r=yt(this,jh,s0).call(this,W(this,Rn),t,e,n,i,s);if(W(this,Ye).fastStart==="fragmented"&&W(this,Nn)){for(;W(this,Bo).length>0&&W(this,Bo)[0].decodeTimestamp<=r.decodeTimestamp;){let o=W(this,Bo).shift();yt(this,Ms,ar).call(this,W(this,Nn),o)}r.decodeTimestamp<=W(this,Nn).lastDecodeTimestamp?yt(this,Ms,ar).call(this,W(this,Rn),r):W(this,Vo).push(r)}else yt(this,Ms,ar).call(this,W(this,Rn),r)}finalize(){if(W(this,Oc))throw new Error("Cannot finalize a muxer more than once.");if(W(this,Ye).fastStart==="fragmented"){for(let e of W(this,Bo))yt(this,Ms,ar).call(this,W(this,Nn),e);for(let e of W(this,Vo))yt(this,Ms,ar).call(this,W(this,Rn),e);yt(this,td,x0).call(this,!1)}else W(this,Nn)&&yt(this,Bc,ed).call(this,W(this,Nn)),W(this,Rn)&&yt(this,Bc,ed).call(this,W(this,Rn));let t=[W(this,Nn),W(this,Rn)].filter(Boolean);if(W(this,Ye).fastStart==="in-memory"){let e;for(let i=0;i<2;i++){let s=Xh(t,W(this,gl)),r=W(this,st).measureBox(s);e=W(this,st).measureBox(W(this,Ti));let o=W(this,st).pos+r+e;for(let a of W(this,xl)){a.offset=o;for(let{data:l}of a.samples)o+=l.byteLength,e+=l.byteLength}if(o<2**32)break;e>=2**32&&(W(this,Ti).largeSize=!0)}let n=Xh(t,W(this,gl));W(this,st).writeBox(n),W(this,Ti).size=e,W(this,st).writeBox(W(this,Ti));for(let i of W(this,xl))for(let s of i.samples)W(this,st).write(s.data),s.data=null}else if(W(this,Ye).fastStart==="fragmented"){let e=W(this,st).pos,n=vC(t);W(this,st).writeBox(n);let i=W(this,st).pos-e;W(this,st).seek(W(this,st).pos-4),W(this,st).writeU32(i)}else{let e=W(this,st).offsets.get(W(this,Ti)),n=W(this,st).pos-e;W(this,Ti).size=n,W(this,Ti).largeSize=n>=2**32,W(this,st).patchBox(W(this,Ti));let i=Xh(t,W(this,gl));if(typeof W(this,Ye).fastStart=="object"){W(this,st).seek(W(this,Qh)),W(this,st).writeBox(i);let s=e-W(this,st).pos;W(this,st).writeBox(kb(s))}else W(this,st).writeBox(i)}yt(this,yl,Hc).call(this),W(this,st).finalize(),In(this,Oc,!0)}};Ye=new WeakMap;st=new WeakMap;Qh=new WeakMap;Ti=new WeakMap;Nn=new WeakMap;Rn=new WeakMap;gl=new WeakMap;xl=new WeakMap;d0=new WeakMap;Bo=new WeakMap;Vo=new WeakMap;Oc=new WeakMap;t0=new WeakSet;By=function(t){if(typeof t!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(t.target instanceof nd))throw new TypeError("The target must be provided and an instance of Target.");if(t.video){if(!IC.includes(t.video.codec))throw new TypeError(`Unsupported video codec: ${t.video.codec}`);if(!Number.isInteger(t.video.width)||t.video.width<=0)throw new TypeError(`Invalid video width: ${t.video.width}. Must be a positive integer.`);if(!Number.isInteger(t.video.height)||t.video.height<=0)throw new TypeError(`Invalid video height: ${t.video.height}. Must be a positive integer.`);let e=t.video.rotation;if(typeof e=="number"&&![0,90,180,270].includes(e))throw new TypeError(`Invalid video rotation: ${e}. Has to be 0, 90, 180 or 270.`);if(Array.isArray(e)&&(e.length!==9||e.some(n=>typeof n!="number")))throw new TypeError(`Invalid video transformation matrix: ${e.join()}`);if(t.video.frameRate!==void 0&&(!Number.isInteger(t.video.frameRate)||t.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${t.video.frameRate}. Must be a positive integer.`)}if(t.audio){if(!PC.includes(t.audio.codec))throw new TypeError(`Unsupported audio codec: ${t.audio.codec}`);if(!Number.isInteger(t.audio.numberOfChannels)||t.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${t.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(t.audio.sampleRate)||t.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${t.audio.sampleRate}. Must be a positive integer.`)}if(t.firstTimestampBehavior&&!zC.includes(t.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${t.firstTimestampBehavior}`);if(typeof t.fastStart=="object"){if(t.video){if(t.fastStart.expectedVideoChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedVideoChunks'.");if(!Number.isInteger(t.fastStart.expectedVideoChunks)||t.fastStart.expectedVideoChunks<0)throw new TypeError("'expectedVideoChunks' must be a non-negative integer.")}if(t.audio){if(t.fastStart.expectedAudioChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedAudioChunks'.");if(!Number.isInteger(t.fastStart.expectedAudioChunks)||t.fastStart.expectedAudioChunks<0)throw new TypeError("'expectedAudioChunks' must be a non-negative integer.")}}else if(![!1,"in-memory","fragmented"].includes(t.fastStart))throw new TypeError("'fastStart' option must be false, 'in-memory', 'fragmented' or an object.");if(t.minFragmentDuration!==void 0&&(!Number.isFinite(t.minFragmentDuration)||t.minFragmentDuration<0))throw new TypeError("'minFragmentDuration' must be a non-negative number.")};n0=new WeakSet;Vy=function(){if(W(this,st).writeBox(Pb({holdsAvc:W(this,Ye).video?.codec==="avc",fragmented:W(this,Ye).fastStart==="fragmented"})),In(this,Qh,W(this,st).pos),W(this,Ye).fastStart==="in-memory")In(this,Ti,Jm(!1));else if(W(this,Ye).fastStart!=="fragmented"){if(typeof W(this,Ye).fastStart=="object"){let t=yt(this,p0,Hy).call(this);W(this,st).seek(W(this,st).pos+t)}In(this,Ti,Jm(!0)),W(this,st).writeBox(W(this,Ti))}yt(this,yl,Hc).call(this)};p0=new WeakSet;Hy=function(){if(typeof W(this,Ye).fastStart!="object")return;let t=0,e=[W(this,Ye).fastStart.expectedVideoChunks,W(this,Ye).fastStart.expectedAudioChunks];for(let n of e)n&&(t+=8*Math.ceil(2/3*n),t+=4*n,t+=12*Math.ceil(2/3*n),t+=4*n,t+=8*n);return t+=4096,t};i0=new WeakSet;Gy=function(){if(W(this,Ye).video&&In(this,Nn,{id:1,info:{type:"video",codec:W(this,Ye).video.codec,width:W(this,Ye).video.width,height:W(this,Ye).video.height,rotation:W(this,Ye).video.rotation??0,decoderConfig:null},timescale:W(this,Ye).video.frameRate??57600,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),W(this,Ye).audio&&(In(this,Rn,{id:W(this,Ye).video?2:1,info:{type:"audio",codec:W(this,Ye).audio.codec,numberOfChannels:W(this,Ye).audio.numberOfChannels,sampleRate:W(this,Ye).audio.sampleRate,decoderConfig:null},timescale:W(this,Ye).audio.sampleRate,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),W(this,Ye).audio.codec==="aac")){let t=yt(this,m0,Wy).call(this,2,W(this,Ye).audio.sampleRate,W(this,Ye).audio.numberOfChannels);W(this,Rn).info.decoderConfig={codec:W(this,Ye).audio.codec,description:t,numberOfChannels:W(this,Ye).audio.numberOfChannels,sampleRate:W(this,Ye).audio.sampleRate}}};m0=new WeakSet;Wy=function(t,e,n){let s=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350].indexOf(e),r=n,o="";o+=t.toString(2).padStart(5,"0"),o+=s.toString(2).padStart(4,"0"),s===15&&(o+=e.toString(2).padStart(24,"0")),o+=r.toString(2).padStart(4,"0");let a=Math.ceil(o.length/8)*8;o=o.padEnd(a,"0");let l=new Uint8Array(o.length/8);for(let c=0;c<o.length;c+=8)l[c/8]=parseInt(o.slice(c,c+8),2);return l};jh=new WeakSet;s0=function(t,e,n,i,s,r,o){let a=i/1e6,l=(i-(o??0))/1e6,c=s/1e6,u=yt(this,g0,Xy).call(this,a,l,t);return a=u.presentationTimestamp,l=u.decodeTimestamp,r?.decoderConfig&&(t.info.decoderConfig===null?t.info.decoderConfig=r.decoderConfig:Object.assign(t.info.decoderConfig,r.decoderConfig)),{presentationTimestamp:a,decodeTimestamp:l,duration:c,data:e,size:e.byteLength,type:n,timescaleUnitsToNextSample:Ss(c,t.timescale)}};Ms=new WeakSet;ar=function(t,e){W(this,Ye).fastStart!=="fragmented"&&t.samples.push(e);let n=Ss(e.presentationTimestamp-e.decodeTimestamp,t.timescale);if(t.lastTimescaleUnits!==null){let s=Ss(e.decodeTimestamp,t.timescale,!1),r=Math.round(s-t.lastTimescaleUnits);if(t.lastTimescaleUnits+=r,t.lastSample.timescaleUnitsToNextSample=r,W(this,Ye).fastStart!=="fragmented"){let o=Kh(t.timeToSampleTable);o.sampleCount===1?(o.sampleDelta=r,o.sampleCount++):o.sampleDelta===r?o.sampleCount++:(o.sampleCount--,t.timeToSampleTable.push({sampleCount:2,sampleDelta:r}));let a=Kh(t.compositionTimeOffsetTable);a.sampleCompositionTimeOffset===n?a.sampleCount++:t.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:n})}}else t.lastTimescaleUnits=0,W(this,Ye).fastStart!=="fragmented"&&(t.timeToSampleTable.push({sampleCount:1,sampleDelta:Ss(e.duration,t.timescale)}),t.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:n}));t.lastSample=e;let i=!1;if(!t.currentChunk)i=!0;else{let s=e.presentationTimestamp-t.currentChunk.startTimestamp;if(W(this,Ye).fastStart==="fragmented"){let r=W(this,Nn)??W(this,Rn),o=W(this,Ye).minFragmentDuration??1;t===r&&e.type==="key"&&s>=o&&(i=!0,yt(this,td,x0).call(this))}else i=s>=.5}i&&(t.currentChunk&&yt(this,Bc,ed).call(this,t),t.currentChunk={startTimestamp:e.presentationTimestamp,samples:[]}),t.currentChunk.samples.push(e)};g0=new WeakSet;Xy=function(t,e,n){let i=W(this,Ye).firstTimestampBehavior==="strict",s=n.lastDecodeTimestamp===-1;if(i&&s&&e!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received DTS=${e}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`);if(W(this,Ye).firstTimestampBehavior==="offset"||W(this,Ye).firstTimestampBehavior==="cross-track-offset"){n.firstDecodeTimestamp===void 0&&(n.firstDecodeTimestamp=e);let o;W(this,Ye).firstTimestampBehavior==="offset"?o=n.firstDecodeTimestamp:o=Math.min(W(this,Nn)?.firstDecodeTimestamp??1/0,W(this,Rn)?.firstDecodeTimestamp??1/0),e-=o,t-=o}if(e<n.lastDecodeTimestamp)throw new Error(`Timestamps must be monotonically increasing (DTS went from ${n.lastDecodeTimestamp*1e6} to ${e*1e6}).`);return n.lastDecodeTimestamp=e,{presentationTimestamp:t,decodeTimestamp:e}};Bc=new WeakSet;ed=function(t){if(W(this,Ye).fastStart==="fragmented")throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");if(t.currentChunk){if(t.finalizedChunks.push(t.currentChunk),W(this,xl).push(t.currentChunk),(t.compactlyCodedChunkTable.length===0||Kh(t.compactlyCodedChunkTable).samplesPerChunk!==t.currentChunk.samples.length)&&t.compactlyCodedChunkTable.push({firstChunk:t.finalizedChunks.length,samplesPerChunk:t.currentChunk.samples.length}),W(this,Ye).fastStart==="in-memory"){t.currentChunk.offset=0;return}t.currentChunk.offset=W(this,st).pos;for(let e of t.currentChunk.samples)W(this,st).write(e.data),e.data=null;yt(this,yl,Hc).call(this)}};td=new WeakSet;x0=function(t=!0){if(W(this,Ye).fastStart!=="fragmented")throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");let e=[W(this,Nn),W(this,Rn)].filter(a=>a&&a.currentChunk);if(e.length===0)return;let n=Cb(this,d0)._++;if(n===1){let a=Xh(e,W(this,gl),!0);W(this,st).writeBox(a)}let i=W(this,st).pos,s=Iy(n,e);W(this,st).writeBox(s);{let a=Jm(!1),l=0;for(let u of e)for(let h of u.currentChunk.samples)l+=h.size;let c=W(this,st).measureBox(a)+l;c>=2**32&&(a.largeSize=!0,c=W(this,st).measureBox(a)+l),a.size=c,W(this,st).writeBox(a)}for(let a of e){a.currentChunk.offset=W(this,st).pos,a.currentChunk.moofOffset=i;for(let l of a.currentChunk.samples)W(this,st).write(l.data),l.data=null}let r=W(this,st).pos;W(this,st).seek(W(this,st).offsets.get(s));let o=Iy(n,e);W(this,st).writeBox(o),W(this,st).seek(r);for(let a of e)a.finalizedChunks.push(a.currentChunk),W(this,xl).push(a.currentChunk),a.currentChunk=null;t&&yt(this,yl,Hc).call(this)};yl=new WeakSet;Hc=function(){W(this,st)instanceof h0&&W(this,st).flush()};Zh=new WeakSet;r0=function(){if(W(this,Oc))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")};var Gc={};YM(Gc,{createMixer:()=>id,init:()=>v0,mix:()=>cr,mute:()=>sd,sound:()=>As});var Yy=[1,1.008,2.01,3.98];function id(t){let e=0,n=()=>t?e:i.currentTime,i,s,r,o,a,l,c,u,h=!1,d=0,f=0,g=!1;function x(){try{if(i&&!t&&i.state!=="running"&&i.resume(),s)return;if(i??(i=t||new AudioContext),!t&&i.state==="suspended"&&!navigator.userActivation?.hasBeenActive){i.onstatechange=()=>{i?.state==="running"&&x()};return}t||(i.onstatechange=null),s=i.createGain();let y=i.createDynamicsCompressor();s.connect(y),y.connect(i.destination),s.gain.value=h?0:.52,r=i.createGain(),r.gain.value=0,r.connect(s),o=Yy.map((E,b)=>{let T=i.createOscillator(),S=i.createGain();return S.gain.value=[.21,.1,.047,.02][b],T.type=b?"sine":"triangle",T.connect(S),S.connect(r),T.start(),T});let M=i.createBuffer(1,i.sampleRate*2,i.sampleRate),A=M.getChannelData(0);for(let E=0;E<A.length;E++)A[E]=Math.random()*2-1;l=i.createBufferSource(),l.buffer=M,l.loop=!0,c=i.createBiquadFilter(),a=i.createGain(),l.connect(c),c.connect(a),a.connect(s),a.gain.value=0,l.start()}catch{i=s=null}}function m(y,M,A,E,b="sine",T=n()){let S=b==="noise"?i.createBufferSource():i.createOscillator(),R=i.createGain();b==="noise"?S.buffer=l.buffer:(S.type=b,S.frequency.setValueAtTime(y,T),S.frequency.exponentialRampToValueAtTime(M,T+A)),R.gain.setValueAtTime(1e-4,T),R.gain.exponentialRampToValueAtTime(E,T+.009),R.gain.exponentialRampToValueAtTime(1e-4,T+A),S.connect(R),R.connect(s),S.start(T),S.stop(T+A+.01)}function p(y){if(s){if(y==="bump"||y==="ceiling"){m(196,37,.28,.46,"triangle"),m(0,0,.19,.28,"noise"),m(690,91,.125,.11,"sawtooth");return}if(y==="graze"){m(0,0,.17,.12,"noise"),m(1020,174,.22,.076,"triangle");return}if(y==="hit"||y==="crash"||y==="land")m(124,29,.46,.39,"triangle"),m(0,0,y==="crash"?.73:.24,.23,"noise");else if(y==="moment")m(660,740,.11,.095,"triangle"),m(988,1175,.22,.11,"sine",n()+.075);else if(y==="pad"||y==="pass")m(330,1320,.39,.17),m(660,1980,.52,.064);else if(y==="go"||y==="win")for(let M=0;M<3;M++)m([440,660,880][M],880,.52,.2,"sine",n()+.072*M);else m(y==="tick"?440:770,y==="tick"?440:500,.19,.16)}}function v(y){h=y,s&&s.gain.setTargetAtTime(y?0:.52,n(),.025)}function _(y,M=!1){if(!s)return;let A=n(),E=y?.focus||y?.me,b=E?E.speed/(y.arena?y.classic?42:57:100):0,T=E?.alive&&!M&&!y.broadcast,S=T?b:-1;if(S!==u&&(r.gain.setTargetAtTime(T?.4*(.29+.52*b):0,A,.07),a.gain.setTargetAtTime(T?.24*b*b:0,A,.09),c.frequency.setTargetAtTime(420+b*1260,A,.11)),T||u!==-1){let R=57+b*147+(E?.boost?28:0)+Math.sin(A*6)*1.34;for(let k=0;k<o.length;k++)o[k].frequency.setTargetAtTime(R*Yy[k],A,.04)}if(u=S,!E){g=!1;return}for(g||(d=0,f=A,g=!0),f<A&&(f=A);f<A+.12;){let R=d%16,k=[55,55,43.654,48.999][(d>>4)%4];if(R%4===0&&m(133,34,.34,.47,"sine",f),R%8===4&&m(0,0,.2,.11,"noise",f),R%2===0&&m(0,0,.052,.045,"noise",f),(R%4===2||R===7||R===13)&&m(k,k,.31,.29,"triangle",f),d>=32&&R%2===1){let L=k*[4,6,8,12,8,6,8,6][R>>1];m(L,L,.33,.045,"triangle",f)}f+=60/132/4,d++}}return{init:x,sound:p,mix:_,mute:v,at(y){e=y}}}var{init:v0,sound:As,mix:cr,mute:sd}=id();var jy=()=>new Promise(t=>setTimeout(t,0)),Wc=48e3,y0=1;async function LC(){if(!(!globalThis.AudioEncoder||!globalThis.OfflineAudioContext))for(let t of["mp4a.40.2","opus"]){let e={codec:t,sampleRate:Wc,numberOfChannels:y0,bitrate:128e3};if((await AudioEncoder.isConfigSupported(e).catch(()=>null))?.supported)return e}}async function DC(t,e,n,i){let s=(await t.startRendering()).getChannelData(0),r=e.codec==="opus"?960:1024,o,a=new AudioEncoder({output:(l,c)=>{try{n.addAudioChunk(l,c)}catch(u){o=u}},error:l=>o=l});try{a.configure(e);for(let l=0;l<s.length;l+=r){i.throwIfAborted();let c=s.subarray(l,l+r),u=new AudioData({format:"f32",numberOfFrames:c.length,numberOfChannels:y0,sampleRate:Wc,data:c,timestamp:Math.round(l*1e6/Wc)});try{a.encode(u)}finally{u.close()}for(;a.encodeQueueSize>=48;)await jy(),i.throwIfAborted();if(o)throw o}if(await a.flush(),o)throw o}finally{a.state!=="closed"&&a.close()}}async function Zy(t,e,n,i,s,r){let o=t.width,a=t.height,l={codec:"avc1.64002a",width:o,height:a,bitrate:22e6,framerate:60,latencyMode:"realtime",avc:{format:"avc"}};if(!globalThis.VideoEncoder||!(await VideoEncoder.isConfigSupported(l)).supported)throw new Error(w("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u7F16\u7801 H.264\uFF0C\u8BF7\u7528\u652F\u6301\u786C\u4EF6\u52A0\u901F\u7684 Edge \u6216 Chrome \u6253\u5F00\u6E38\u620F\u3002","H.264 encoding unavailable. Try Edge or Chrome with hardware acceleration."));let c=r?null:await LC(),u=c&&new OfflineAudioContext(1,e*800,Wc),h=u&&id(u);h?.init();let d=new c0,f=new qy({target:d,video:{codec:"avc",width:o,height:a,frameRate:60},audio:c?{codec:c.codec==="opus"?"opus":"aac",sampleRate:Wc,numberOfChannels:y0}:void 0,fastStart:"in-memory",firstTimestampBehavior:"offset"}),g,x=0,m=new VideoEncoder({output:(p,v)=>{try{f.addVideoChunk(p,v),x++}catch(_){g=_}},error:p=>g=p});try{m.configure(l);for(let p=0;p<e;p++){s.throwIfAborted(),h?.at(p/60),n(p,h);let v=new VideoFrame(t,{timestamp:Math.round(p*1e6/60),duration:Math.round(1e6/60)});try{m.encode(v,{keyFrame:p%60===0})}finally{v.close()}if((m.encodeQueueSize>=6||p%60===59)&&await m.flush(),p%8===0&&(i(Math.floor(p*98/e)),await jy()),g)throw g}if(await m.flush(),g)throw g;if(x!==e)throw new Error(w("\u89C6\u9891\u7F16\u7801\u65F6\u4E22\u5E27\uFF0C\u8BF7\u5173\u95ED\u5176\u4ED6\u89C6\u9891\u5E94\u7528\u540E\u91CD\u8BD5\u3002","Dropped video frames. Close other video apps and retry."))}finally{m.state!=="closed"&&m.close()}return i(99),c&&await DC(u,c,f,s),s.throwIfAborted(),f.finalize(),{blob:new Blob([d.buffer],{type:"video/mp4"}),sound:!!c}}var sn=t=>document.getElementById(t),NC=()=>new Promise(t=>setTimeout(t,0));function Ky(t,e,n){let i=sn("cinema"),s=sn("footage"),r=sn("moments"),o=sn("saveMovie"),a=sn("playClip"),l=sn("clipSpeed"),c=sn("exportClip"),u=sn("clipInfo"),h=s.getContext("2d",{alpha:!1}),d=[...sn("clipViews").children],f="director",g;function x(D){if(!M&&D.dataset.view!==f){f=D.dataset.view;for(let I of d)I.setAttribute("aria-pressed",String(I===D));if(T(),m&&E)return L();g?.()}}for(let D of d)D.onclick=()=>x(D);i.addEventListener("keydown",D=>{D.code!=="KeyC"||D.repeat||D.ctrlKey||D.metaKey||D.altKey||(D.preventDefault(),x(d[(d.findIndex(I=>I.dataset.view===f)+1)%d.length]))});let m,p,v,_,y=!0,M=!1,A=!1,E=!1,b=0;function T(){_&&URL.revokeObjectURL(_),_=null,o.hidden=!0,o.removeAttribute("href")}function S(){g=null,M=!1,v?.abort(),cancelAnimationFrame(b),cr(null),T()}function R(){if(E)return L();A=!A,a.textContent=A?w("\u7EE7\u7EED","Resume"):w("\u6682\u505C","Pause"),A&&cr(null)}function k(D){sn("watchFull").disabled=M,a.disabled=D||M,l.disabled=sn("restartClip").disabled=M,c.textContent=M?w("\u53D6\u6D88\u5BFC\u51FA","Cancel export"):w("\u5BFC\u51FA MP4","Export MP4");for(let I of r.children)I.disabled=M;for(let I of d)I.disabled=M}async function L(D=!1){S(),v=new AbortController;let{signal:I}=v,{reel:C,dye:O}=m;A=E=!1,M=D,k(!0),a.textContent=w("\u6682\u505C","Pause"),l.textContent=y?w("\u91CD\u70B9\u6162\u653E","Slow highlights"):w("\u5168\u7A0B\u539F\u901F","Real time"),u.textContent=w("\u6B63\u5728\u5B9A\u4F4D\u7247\u6BB5\u2026","Seeking\u2026");let H=p,J=Ey(H,y),le=[...H.ids,H.target],ie=null,Ee=(ue,Te,Oe)=>{ce.stepN<H.start||!Oe||(["crash","bump","graze","hit","ceiling"].includes(Te)&&t.explode(Oe,Te==="crash"?140:Te==="graze"?21:43),le.includes(Oe.i)&&ie?.sound(Te))},ce=C.restore(Ee,H),$=Wh(H,ce),re="1080p  /  60 FPS\u3000\xB7\u3000"+(J.length/60).toFixed(1)+w(" \u79D2"," s"),ye=ue=>{I.aborted||(cr(null),M=!1,E=!0,a.textContent=w("\u91CD\u64AD","Replay"),u.textContent=ue,k(!1))},oe=ue=>ye(w("\u672A\u5B8C\u6210\u3000","Failed \xB7 ")+ue.message);try{let ue=function(){H.tactical||f==="chase"||f==="helmet"?ce.focus=$.hero:ce.focus=f==="top"?$.anchor:ce.bikes[H.target]},Oe=function(he,Ie){ue();let dt=f==="director"?$.direct:f==="top"?$.overhead:null,bt=t.render(ce,Ie,f==="helmet"?3:2,ce.time,dt);Ry(h,sn("world"),H,ce,he,e,O,bt,f)},He=function(he,Ie){let dt=J[he];for(ie=Ie;ce.stepN<dt.tick;){if(ce.over)throw new Error(w("\u56DE\u653E\u4E0E\u539F\u5C40\u4E0D\u4E00\u81F4","Replay mismatch"));ce.step(1/120,null),$.update(!1),ue(),t.track(ce)}Ie?.mix(ce,!0),Oe(dt,Math.max(1,ce.stepN-Te)/120),Te=ce.stepN,U=dt},Le=function(he){if(!I.aborted){if(!A&&!document.hidden){Ue+=ke===null?0:Math.min(100,he-ke);let Ie=Math.min(J.length-1,Math.floor(Ue*.06));if(Ie!==j){try{He(Ie,Gc)}catch(dt){oe(dt);return}j=Ie}if(Ie===J.length-1){ye(re);return}}ke=he,b=requestAnimationFrame(Le)}};for(t.film(!0,D),t.reset(),h.fillStyle="#06101b",h.fillRect(0,0,s.width,s.height);ce.stepN<H.start;){let he=performance.now()+15;for(;ce.stepN<H.start&&performance.now()<he;){if(ce.over)throw new Error(w("\u56DE\u653E\u63D0\u524D\u7ED3\u675F","Replay ended early"));ce.step(1/120,null)}u.textContent=w("\u6B63\u5728\u5B9A\u4F4D\u7247\u6BB5\u3000","Seeking ")+Math.round(100*ce.stepN/H.start)+"%",await NC(),I.throwIfAborted()}$.update(!1),ue();let Te=ce.stepN,U;if(D||(g=()=>{U&&Oe(U,0)}),D){let he=dt=>u.textContent=w("\u6B63\u5728\u5BFC\u51FA MP4\u3000","Exporting MP4 ")+dt+"%",Ie=await Zy(s,J.length,He,he,I,n());I.throwIfAborted(),o.href=_=URL.createObjectURL(Ie.blob),o.download="RIFT-"+ce.seed+"-"+Is(H.title).replaceAll(" \xB7 ","-")+"-"+Math.floor(H.start/120)+"s-"+f+"-"+(y?w("\u6162\u653E","slow"):w("\u539F\u901F","real-time"))+".mp4",o.hidden=!1,ye(w("\u5DF2\u751F\u6210 ","Saved ")+(Ie.blob.size/1048576).toFixed(1)+" MB"+(Ie.sound?"":w(" \xB7 \u65E0\u58F0"," \xB7 Silent"))),o.click();return}He(0,Gc),k(!1),u.textContent=re;let Ue=0,ke=null,j=0;b=requestAnimationFrame(Le)}catch(ue){oe(ue)}}function F(D,I,C,O,H,J=0){if(i.open||!C.length)return;let le=C[J].tactical;le&&(y=!0);let ie=C[J].soloWin?"chase":le?"top":"director";x(d.find(ce=>ce.dataset.view===ie)),m={reel:I,dye:O,fullMatch:H},sn("filmTitle").textContent=C[J].audit?w("\u56DB\u8F66\u590D\u76D8","Hunter review"):le?w("\u7ECF\u5178\u6218\u672F","Classic tactics"):H?ts[D.mode]+w(" \xB7 \u7CBE\u5F69\u56DE\u653E"," \xB7 Highlights"):w("\u7CBE\u5F69\u56DE\u653E","Highlights"),sn("watchFull").hidden=!H,sn("watchFull").textContent=le?w("\u4ECE\u53D1\u8F66\u89C2\u6218","Watch from start"):w("\u89C2\u770B\u5168\u5C40","Full match"),sn("exitCinema").textContent=C[J].audit?w("\u8FD4\u56DE\u590D\u76D8","Back to review"):le?w("\u8FD4\u56DE\u56DE\u653E","Replays"):H?w("\u8FD4\u56DE\u8F66\u5E93","Garage"):w("\u8FD4\u56DE\u7ED3\u7B97","Results"),r.replaceChildren(),sn("matchNo").textContent=(le?"":"#"+D.seed+"\u3000/\u3000")+au(C.length);for(let ce of C){let $=document.createElement("button"),re=document.createElement("time"),ye=document.createElement("strong"),oe=document.createElement("span");re.textContent=ce.tactical?ce.tag+"   /   "+ce.source:ce.personal?e(ce.start/120)+" \u2013 "+e(ce.end/120):e(ce.start/120).slice(0,5)+" \u2013 "+e(Math.ceil(ce.end/120)).slice(0,5),ye.textContent=Is(ce.title),oe.textContent=ce.detail??Cy(ce,D),$.append(re,ye,oe),$.onclick=()=>{for(let ue of r.children)ue.setAttribute("aria-pressed",String(ue===$));p=ce,ce.tactical&&(sn("matchNo").textContent="#"+ce.seed+" \xB7 "+e(ce.start/120)+" \u2013 "+e(ce.end/120)),L()},r.append($)}i.showModal();let Ee=r.children[J];Ee.click(),Ee.scrollIntoView({block:"nearest",inline:"nearest"})}a.onclick=R,c.onclick=()=>L(!M),l.onclick=()=>{y=!y,L()},sn("restartClip").onclick=()=>L();function V(D=!0){S(),i.close(),t.film(!1),t.reset(),r.replaceChildren();let I=p?.tactical&&!p.audit;m=p=null,I&&D&&sn("replays").click()}return i.oncancel=D=>{D.preventDefault(),V()},sn("watchFull").onclick=()=>{let D=m.fullMatch,I=p;V(!1),D(I)},sn("exitCinema").onclick=()=>V(),{open:F,visible:()=>i.open}}var Jy=[{seed:23,mode:1,arena:3,ids:[1,2,3,4],target:0,start:0,soloWin:!0},{seed:4269,mode:1,arena:3,ids:[1,3,2,4],target:0,start:336},{seed:378,mode:1,originalPilot:!0,arena:1,ids:[2,3],target:0,start:252},{seed:416,mode:1,originalPilot:!0,arena:1,ids:[4,3,1],target:0,start:1020},{seed:44,mode:0,arena:1,ids:[8,10],target:2,start:1500,tail:90},{seed:525,mode:1,originalPilot:!0,arena:1,ids:[3,1,2],target:0,start:852}];function $y(t,e){let n=or(!0,e,t.seed,t.mode,t.arena);return n.originalPilot=t.originalPilot,n.originalHunters=t.mode===1,n.broadcast=!0,n.me.name="APEX",n}var rd=globalThis.riftData["reel-tapes"];var UC={23:{title:w("APEX \u4EE5\u4E00\u654C\u56DB","APEX vs four"),tag:"1 v 4",detail:w("\u6781\u591C\u5E73\u539F\u5168\u573A \xB7 \u8FDE\u5C01\u4E24\u8F66\uFF0C\u72EC\u81EA\u53D6\u80DC","Full match on Polar Night \xB7 Two quick cuts and a solo win"),cues:[[0,w("\u56DB\u9762\u6765\u8F66\uFF0CAPEX \u5148\u8FCE\u5411 FENN","Four hunters converge. APEX heads toward FENN")],[480,w("FENN \u8D34\u8EAB\u8FFD\u51FB\uFF0CONYX \u4ECE\u53E6\u4E00\u4FA7\u9760\u8FD1","FENN shadows APEX as ONYX closes from the side")],[793,w("FENN \u649E\u4E0A\u961F\u53CB ONYX \u65E9\u5148\u7559\u4E0B\u7684\u5149\u5899","FENN hits teammate ONYX\u2019s earlier wall")],[960,w("KITE \u6A2A\u5207\uFF0CAPEX \u52A0\u901F\u62A2\u5230\u524D\u65B9","KITE cuts across, APEX accelerates ahead")],[1056,w("KITE \u5C1A\u5728\u7A7A\u4E2D\uFF0CAPEX \u5F00\u59CB\u8F6C\u5411","APEX turns while KITE is still in the air")],[1129,w("KITE \u843D\u5730\uFF0C\u649E\u4E0A APEX \u521A\u62C9\u51FA\u7684\u5149\u5899","KITE lands on APEX\u2019s fresh wall")],[1189,w("ONYX \u4ECE\u540E\u65B9\u8DC3\u8D77\uFF0CAPEX \u5411\u5DE6\u56DE\u5207","ONYX jumps from behind. APEX cuts back left")],[1287,w("ONYX \u843D\u5730\u540E\u88AB\u5C01\uFF0C\u53EA\u5269 NOVA","ONYX is caught after landing. Only NOVA remains")],[1560,w("NOVA \u8FCE\u4E0A\u6765\uFF0C\u53CC\u65B9\u8F6C\u5165\u8FD1\u8EAB\u7F20\u6597","NOVA closes in for the final duel")],[2400,w("APEX \u52A0\u901F\uFF0CNOVA \u7D27\u8D34\u4FA7\u7FFC","APEX boosts with NOVA close on the flank")],[3480,w("\u63A5\u8FD1\u5916\u5899\uFF0C\u4E24\u8F66\u5E76\u6392\u6025\u8F6C","Both riders turn sharply near the perimeter")],[3747,w("APEX \u8D77\u8DF3\uFF0CNOVA \u8D34\u5730\u62A2\u5230\u524D\u65B9","APEX jumps. NOVA stays low and takes the lead")],[3891,w("APEX \u843D\u5730\uFF0C\u4E24\u8F66\u6298\u8FD4\u5230\u5148\u524D\u7684\u8DEF\u7EBF","APEX lands as both riders double back")],[3970,w("NOVA \u649E\u4E0A APEX \u7684\u65E7\u5149\u5899\uFF0CAPEX \u72EC\u81EA\u83B7\u80DC","NOVA hits APEX\u2019s earlier wall. APEX wins")]]},4269:{title:w("\u56DB\u8F66\u63A5\u529B\u5C01\u7A7A","Four-rider air trap"),tag:"4 v 1",detail:w("KITE \u548C FENN \u8FDE\u7EED\u903C\u8F6C\uFF0CONYX \u5C01\u5730\uFF0CNOVA \u5C01\u7A7A","KITE and FENN force two turns. ONYX cuts low, NOVA high."),cues:[[336,w("KITE \u4ECE\u53F3\u4FA7\u5207\u5165\uFF0CAPEX \u5411\u5DE6\u907F\u8BA9","KITE cuts in from the right. APEX veers left")],[516,w("FENN \u63A5\u4E0A\uFF0C\u62A2\u5230 APEX \u524D\u65B9","FENN takes over and pulls ahead of APEX")],[654,w("FENN \u8D77\u8DF3\u8D34\u8FD1\uFF0CNOVA \u5728\u524D\u65B9\u8BBE\u4F0F","FENN jumps alongside. NOVA waits up ahead")],[780,w("NOVA \u4ECE\u5DE6\u4FA7\u5207\u5165\uFF0CONYX \u7ED5\u5230\u524D\u65B9","NOVA cuts in from the left. ONYX moves ahead")],[910,w("APEX \u8D77\u8DF3\uFF0CNOVA \u4EC5\u9694 0.025 \u79D2\u8DDF\u8DF3","APEX jumps. NOVA follows 0.025 s later")],[960,w("ONYX \u8D34\u5730\u6A2A\u5207\uFF0CNOVA \u5728\u7A7A\u4E2D\u5C01\u8DEF","ONYX cuts low as NOVA seals the air route")],[1024,w("APEX \u5728\u7A7A\u4E2D\u649E\u4E0A NOVA \u7684\u5149\u5899","APEX hits NOVA\u2019s wall in midair")]]},378:{title:w("\u53CC\u8F66\u7ACB\u4F53\u4EA4\u53C9","Split-level pincer"),tag:"2 v 1",detail:w("ONYX \u6A2A\u5207\u5730\u9762\uFF0CKITE \u4ECE\u5BF9\u4FA7\u8D77\u8DF3\u5C01\u7A7A","ONYX cuts low as KITE jumps in from the other side."),cues:[[252,w("ONYX \u4ECE\u4FA7\u7FFC\u5207\u5165\uFF0CKITE \u8FCE\u9762\u63A5\u8FD1","ONYX flanks as KITE closes head-on")],[426,w("APEX \u8D77\u8DF3\uFF0CONYX \u7EE7\u7EED\u8D34\u5730\u6A2A\u5207","APEX jumps as ONYX cuts across the road")],[492,w("APEX \u8D8A\u8FC7 ONYX \u7684\u5730\u9762\u5149\u5899","APEX clears the ground wall")],[507,w("KITE \u53CD\u5411\u8DC3\u8D77\uFF0C\u5C01\u4F4F\u7A7A\u4E2D\u8DEF\u7EBF","KITE jumps across from the opposite side")],[537,w("APEX \u5728\u7A7A\u4E2D\u649E\u4E0A KITE \u7684\u5149\u5899","APEX hits KITE\u2019s wall in midair")]]},416:{title:w("\u4E09\u8F66\u5C01\u843D\u70B9","Landing trap"),tag:"3 v 1",detail:w("ONYX \u8DDF\u8FFD\uFF0CNOVA \u8865\u4F4D\uFF0CFENN \u5C01\u843D\u70B9","ONYX tails, NOVA covers and FENN cuts off the landing."),cues:[[1020,w("ONYX \u8D34\u8EAB\u8FFD\u51FB\uFF0CNOVA \u4ECE\u4FA7\u9762\u9760\u8FD1","ONYX tails APEX as NOVA closes from the side")],[1255,w("APEX \u8D77\u8DF3\uFF0CNOVA \u8FFD\u5411\u843D\u70B9","APEX takes off, NOVA tracks the landing")],[1333,w("FENN \u62A2\u5148\u6A2A\u5207\uFF0C\u5728\u524D\u65B9\u7559\u4E0B\u5149\u5899","FENN lays a wall across the exit")],[1399,w("APEX \u843D\u5730\u8F6C\u5411\uFF0C\u51FA\u53E3\u5DF2\u88AB\u5C01\u4F4F","APEX turns on landing into the blocked exit")]]},44:{title:w("\u6362\u4F4D\u89E3\u56F4","Rescue cut"),tag:w("\u89E3\u56F4","Rescue"),detail:w("ARC \u63A5\u5E94 ECHO\uFF0C\u5C01\u4F4F\u8FFD\u5175\u843D\u70B9","ARC covers ECHO and catches the pursuer on landing."),cues:[[1500,w("KITE \u5207\u5165\uFF0CECHO \u4E0E ARC \u5E76\u884C\u9760\u62E2","KITE moves in as ECHO and ARC converge")],[1657,w("ECHO \u906D\u5230\u7D27\u903C\uFF0CARC \u8F6C\u5165\u63A9\u62A4","ARC moves to protect ECHO from KITE")],[1787,w("KITE \u8D77\u8DF3\uFF0CARC \u63D0\u524D\u8F6C\u5411\u843D\u70B9","KITE jumps, ARC lines up the landing")],[1875,w("KITE \u8D8A\u8FC7 ECHO \u7684\u5149\u5899\uFF0CARC \u6A2A\u5C01\u524D\u8DEF","KITE clears ECHO\u2019s wall, ARC seals the exit")],[1932,w("KITE \u843D\u5730\u649E\u5899\uFF0CECHO \u4E0E ARC \u8131\u8EAB","KITE hits the wall on landing, both teammates escape")]]},525:{title:w("\u524D\u54E8\u8BBE\u4F0F","Ambush ahead"),tag:"3 v 1",detail:w("ONYX \u524D\u65B9\u8BBE\u4F0F\uFF0C\u4E24\u540D\u961F\u53CB\u903C\u8FD1\u5F2F\u9053","ONYX sets up ahead while two teammates close in."),cues:[[852,w("NOVA \u548C KITE \u903C\u8FD1\uFF0CONYX \u7ED5\u5230\u524D\u65B9","NOVA and KITE pursue as ONYX moves ahead")],[937,w("ONYX \u5C31\u4F4D\uFF0C\u7B49\u5F85\u5BF9\u624B\u9760\u8FD1","ONYX takes position ahead of APEX")],[1045,w("ONYX \u51FA\u51FB\uFF0C\u53E6\u5916\u4E24\u8F66\u8BA9\u51FA\u5207\u5165\u8DEF\u7EBF","ONYX springs the trap as the pair makes room")],[1153,w("NOVA \u8D34\u8EAB\u6324\u538B\uFF0CONYX \u56DE\u5207\u5C01\u8DEF","NOVA squeezes as ONYX cuts back across the exit")]]}},_0=Jy.map(t=>{let{at:e,end:n,counters:i}=rd[t.seed],s=UC[t.seed];return{...t,...s,tactical:!0,end:n,first:e,source:(t.mode===1?w("\u7A81\u56F4","Breakout"):w("\u8F66\u961F\u6218","Teams"))+" #"+t.seed,kinds:["tactic"],marks:t.soloWin?i.map(r=>({...r,kind:"tactic",ids:[t.target]})):[{at:e,kind:"tactic",ids:t.ids,target:t.target}]}});function Qy(t,e){let n=$y(e,t),{tape:i}=rd[e.seed];return n.replay=Or({tape:i,tasks:i.map(()=>[])}),n}function FC(t){let e=document.createElement("canvas");e.width=216,e.height=144,e.setAttribute("aria-hidden","true");let n=e.getContext("2d"),i=rd[t.seed].marks,s=i.flat(),r=g=>[Math.min(...s.map(x=>x[g])),Math.max(...s.map(x=>x[g]))],[o,a]=r(0),[l,c]=r(1),u=c-l>a-o,h=u?c-l:a-o,d=u?a-o:c-l,f=Math.min(186/h,112/d);return n.translate(108,72),u&&n.rotate(Math.PI/2),n.scale(f,f),n.translate(-(o+a)/2,-(l+c)/2),n.lineWidth=4/f,n.lineCap=n.lineJoin="round",i.forEach((g,x)=>{let m=x>=t.ids.length;n.strokeStyle=n.fillStyle=m?"#ff7850":x===0?"#84ffec":"#42b9ef",n.beginPath();let p=!1;for(let[y,M,A]of g)n.lineTo(y,M),!!A!==p&&(n.stroke(),n.beginPath(),n.moveTo(y,M),p=!!A,n.setLineDash(p?[6/f,7/f]:[]));n.stroke(),n.setLineDash([]);let[v,_]=g.at(-1);n.beginPath(),n.arc(v,_,6/f,0,Math.PI*2),n.fill()}),e}function e_(t,e){for(let[n,i]of _0.entries()){let s=document.createElement("button"),r=document.createElement("span"),o=document.createElement("small"),a=document.createElement("strong");i.soloWin&&(s.className="soloWin"),o.textContent=i.tag+"   /   "+i.source,a.textContent=i.title,r.append(o,a),s.append(FC(i),r),s.onclick=()=>e(n),t.append(s)}}var t_=[1,.9,.78,.68,.58],OC=[182e4,182e4,145e4,118e4,94e4],BC=[76e4,76e4,59e4,455e3,34e4];function n_({width:t,height:e,dpr:n,mobile:i,grade:s,quality:r,film:o,exporting:a}){if(o){let f=i&&!a&&s!==2;return{w:f?1024:1920,h:f?576:1080,samples:f?0:2,optics:!f,mirror:f?.36:.62,fast:f,reflect:!0}}let l=s||r>=.95?0:r>=.84?1:r>=.74?2:r>=.63?3:4,c=s===1||l>=1,u=s===2,h=u?i?25e5:32e5:s===1?i?43e4:102e4:(i?BC:OC)[l],d=Math.min(i?1.5:2,Math.max(n,.5),Math.sqrt(h/(t*e)));return{w:Math.max(1,Math.floor(t*d)),h:Math.max(1,Math.floor(e*d)),samples:u?4:0,optics:u||!i&&!s&&l<2,mirror:u?.62:c?.32:i?.36:.45,fast:c,reflect:l<3}}function i_(t){let e=0,n=0,i=0,s=0,r=0,o=0,a=0,l=6,c=0,u=0,h=0;function d(){n=i=s=r=c=u=0}function f(){e=o=a=h=0,l=6,d()}function g(){o=h=0,d()}function x(m,p){if(!(m>0)||m>.18||!Number.isFinite(p))return;if(a>0){a-=m;return}if(n+=m,i++,m>.0215&&s++,m<.0125?c++:m>=.014&&m<=.019&&u++,Math.abs(m-1/30)<.0016&&p<.016&&r++,n<.82)return;let v=n/i,_=s/i,M=!(r>=i*.92)&&(v>.0245||v>.0185&&_>.15),A=c>=i*.28&&u>=i*.22;h=A?h+1:0,o=!A&&v<.0178&&_<.035?o+n:0;let b=e;M?b=Math.min(t_.length-1,e+(v>.039?2:1)):e===0&&h>=2?b=1:o>=l&&e>0&&b--,b!==e&&(b<e&&(l=Math.min(24,l*1.65)),e=b,t(t_[e]),o=0,a=.55),d()}return{frame:x,reset:f,suspend:g}}function od(t){return[[-t,-t],[t,-t],[t,t],[-t,t]]}var ad=[od(En.outer),od(En.inner),...[0,1,2,3].map(t=>[an(t,Vt.x0,-Vt.far),an(t,Vt.x1,-Vt.far),an(t,Vt.x1,-Vt.near),an(t,Vt.x0,-Vt.near)])],ld=[od(ci),od(ms)];function cd(t,e,n){let i=e?430:1e3,s=e?180:444,r=document.createElement("canvas"),o=t.getContext("2d");r.className="terrain",r.setAttribute("aria-hidden","true"),t.before(r);let a,l,c,u,h=f=>{let g=u!==f;if(u=f,!u)return;c=devicePixelRatio;let x=ee(Math.ceil(u*Math.max(c,1.25)),e?320:720,e?840:2304);if(a===x){g&&n?.();return}a=x,r.width=r.height=t.width=t.height=x,l=void 0,n?.()};new ResizeObserver(([f])=>{let{width:g,height:x}=f.contentRect;h(Math.min(g,x))}).observe(t),addEventListener("resize",()=>{u&&c!==devicePixelRatio&&h(u)});function d(f){if(!u)return 0;let g=f.district?f.layout:null,x=s/(g?gt:156),m=t.width/i;return l!==g&&a&&(l=g,r_(r.getContext("2d"),i,m,x,l,e)),o.setTransform(m,0,0,m,0,0),o.clearRect(0,0,i,i),o.lineJoin=o.lineCap="round",x}return{ctx:o,begin:d,get size(){return u}}}function s_(t){let e=document.createElement("canvas");return e.width=e.height=256,e.setAttribute("aria-hidden","true"),r_(e.getContext("2d"),256,1,118/gt,t,!0),e}function r_(t,e,n,i,s,r){let o=s?gt:156,a=s?Wt:0,l=e/2,c=(r?1.85:1)/i;t.save(),t.setTransform(n,0,0,n,0,0),t.clearRect(0,0,e,e),t.translate(l,l),t.scale(i,i),t.lineJoin="round";function u(_){let y=new Path2D;return y.roundRect(_-o,_-o,2*(o-_),2*(o-_),Math.max(0,a-_)),y}function h(_,y,M=1){t.strokeStyle=y,t.lineWidth=M*c,t.stroke(_)}function d(_,y){t.fillStyle=y,t.fill(_,"evenodd")}function f(){t.save();for(let E=0;E<4;E++){let b=new Path2D;for(let S=-10;S<=10;S++){let R=S*o/15;b.moveTo(R,-o+2*c),b.lineTo(R,-o+(S%5===0?8:4)*c)}h(b,"#9ed3ea8c",1.15);let T=new Path2D;T.moveTo(-5*c,-o-4*c),T.lineTo(0,-o+c),T.lineTo(5*c,-o-4*c),d(T,E===0?"#91fff3":"#7698b1"),t.rotate(Math.PI/2)}if(t.restore(),r)return;t.textAlign="center",t.textBaseline="middle",t.font="bold "+20*c+"px Menlo,monospace";for(let[E,b]of["N","E","S","W"].entries()){t.fillStyle=E?"#93afc6":"#91fff3";let[T,S]=an(E,0,-o-27*c);t.fillText(b,T,S)}let _=new Path2D,y=o>200?100:50,M=o+27*c,A=-o*.79;_.moveTo(A,M-7*c),_.lineTo(A,M),_.lineTo(A+y,M),_.lineTo(A+y,M-7*c),h(_,"#74a3bd",2),t.fillStyle="#aac2d6",t.textAlign="left",t.font="bold "+16*c+"px Menlo,monospace",t.fillText(y+" m",A+y+11*c,M-2*c)}let g=u(0),x=t.createRadialGradient(0,0,0,0,0,1.4*o);x.addColorStop(0,"#11283b"),x.addColorStop(.7,"#071827"),x.addColorStop(1,"#07101e"),h(g,"#020912d9",7),d(g,x),t.save(),t.clip(g);let m=new Path2D,p=new Path2D,v=s?48:13;for(let _=-Math.floor(o/v);_<=o/v;_++){let y=_%5===0?p:m;y.moveTo(-o,_*v),y.lineTo(o,_*v),y.moveTo(_*v,-o),y.lineTo(_*v,o)}if(h(m,r?"#6092b320":"#6092b32b",.85),h(p,r?"#83bbe332":"#83bbe344",1.05),s){if(s.id===3){for(let y of[80,160,240,320,400]){let M=new Path2D;M.moveTo(y,0),M.arc(0,0,y,0,$t),h(M,y%160?"#aa9fff80":"#5ae2ee8a",1.35)}let _=new Path2D;for(let y=0;y<32;y++){let M=y*$t/32,A=Math.cos(M),E=Math.sin(M),b=y%4?389:64;_.moveTo(A*400,E*400),_.lineTo(A*b,E*b)}h(_,"#9cc9e15a",1.1)}else if(s.id===2){let _=new Path2D;for(let M of[128,386])_.rect(-M,-M,2*M,2*M);h(_,"#e1a67365",1.45);let y=new Path2D;y.arc(0,0,62,0,$t),h(y,"#f5b57285",1.4)}if(h(u(60),"#64bfff5e",1.2),h(u(ut/2),"#f9be7640",ut/c),h(u(ut),"#78b6d485",1.2),s.id===1){let _=function(M,A,E){let b=new Path2D;for(let[T,,S]of M)b.rect(T[0],T[1],S[0]-T[0],S[1]-T[1]);h(b,"#010914",5),d(b,A),h(b,E,1.65)};_(ad,"#228d9166","#5bc3be"),_(ld,"#7664ca77","#b099ed");let y=new Path2D;for(let M of[En.inner+9,En.outer-9,ci-9])y.rect(-M,-M,M*2,M*2);h(y,"#c9fdff3a",1)}for(let _ of s.cuts){let y=new Path2D;if(y.rect(_.x0,_.z0,_.x1-_.x0,_.z1-_.z0),d(y,_.shaft?"#42243b":"#162f41"),h(y,_.shaft?"#fd829d":"#e3b176",1.7),_.shaft){let M=(_.x0+_.x1)/2,A=(_.z0+_.z1)/2,E=new Path2D;E.moveTo(M,A-11),E.lineTo(M+11,A),E.lineTo(M,A+11),E.lineTo(M-11,A),E.closePath(),h(E,"#ed8fa7",1.4)}}for(let _ of s.skyways){let y=_.kind==="tunnel",M=_.span,A=_.point(0),E=_.heightAt(M)>_.heightAt(0),b=y?"#ffc482":"#c8ed89";t.save(),t.translate(A.x,A.z),t.rotate(Math.atan2(_.dz,_.dx));let T=new Path2D;T.rect(0,-$n,M,$n*2),d(T,y?"#60452c":"#344c3a"),h(T,b+"b0",1.2),E||(t.translate(M,0),t.scale(-1,1));let S=new Path2D;for(let R of r?[.5]:[.32,.66]){let k=R*M;S.moveTo(k-5,-9),S.lineTo(k+4,0),S.lineTo(k-5,9)}h(S,b,2.2),t.restore()}}else for(let _ of fi){if(_.code==="BASE")continue;let y=new Path2D;y.rect(_.x0,_.z0,_.x1-_.x0,_.z1-_.z0);let M=_.axis?"#ffc582":_.h>15?"#b497ff":"#55eaca";d(y,M+"40"),h(y,M+"aa",1.25)}t.restore(),h(g,"#92c5de",1.9),f(),t.restore()}function o_(t,e){let{ctx:n,begin:i}=cd(t,!0,e);function s(a,l,c,u){let h=a.trail;if(h.length<2)return;let d=new Path2D,f=new Path2D,g,x,m,p=!1,v=!1;for(let _=0;_<h.length;_++){let y=h[_],M=y.x*l,A=y.z*l,E=Math.abs(y.y-u.y)<4?d:f;if(m!==E)m&&m.lineTo(M,A),E.moveTo(M,A),m=E;else{if(_!==h.length-1&&(M-g)**2+(A-x)**2<2.25)continue;E.lineTo(M,A)}E===d?p=!0:v=!0,g=M,x=A}n.strokeStyle=c,v&&(n.globalAlpha=.34,n.lineWidth=2.7,n.stroke(f)),p&&(n.globalAlpha=a===u?1:.9,n.lineWidth=a===u?4.8:3.75,n.stroke(d))}function r(a,l,c,u){if(!a.alive)return;let h=a===u;n.save(),n.globalAlpha=Math.abs(a.y-u.y)>5?.55:1,n.translate(a.x*l,a.z*l),a.elite&&(n.beginPath(),n.moveTo(0,-13),n.lineTo(13,0),n.lineTo(0,13),n.lineTo(-13,0),n.closePath(),n.strokeStyle="#081320",n.lineWidth=5,n.stroke(),n.strokeStyle="#ffdb71",n.lineWidth=2.9,n.stroke()),n.rotate(Math.atan2(a.f.x,-a.f.z)),n.beginPath(),h?(n.moveTo(0,-19),n.lineTo(13,13),n.lineTo(0,8),n.lineTo(-13,13),n.closePath()):n.arc(0,0,6.8,0,$t),n.strokeStyle="#030c19",n.lineWidth=h?9:3,n.fillStyle=c,n.fill(),n.stroke(),h&&(n.fill(),n.strokeStyle="#fff",n.lineWidth=3.8,n.stroke()),n.restore()}function o(a,l,c){let u=a.focus,h=i(a);if(!h)return;let d=l?u.target:es(a);if(n.save(),n.translate(215,215),a.district)for(let f of[u.deck.road,u.squad.runner?.shortcut?.road]){if(!f)continue;let g=f.parts[0];n.strokeStyle="#ecffab",n.lineWidth=2.5,n.strokeRect(g.x0*h,g.z0*h,(g.x1-g.x0)*h,(g.z1-g.z0)*h)}for(let f of a.bikes)f!==u&&s(f,h,f.team?f.dye:c,u);s(u,h,u.team?u.dye:c,u),n.globalAlpha=1;for(let f of a.bikes)f!==u&&r(f,h,f.team?f.dye:c,u);a.mode===0&&d?.alive&&(n.beginPath(),n.arc(d.x*h,d.z*h,17+1.5*Math.sin(a.time*7),0,$t),n.strokeStyle="#031021",n.lineWidth=8,n.stroke(),n.strokeStyle=l?"#fff1be":"#52fff2",n.lineWidth=3.6,n.stroke()),r(u,h,u.team?u.dye:c,u),n.restore()}return o}var Xc=[[0,w("\u65B0\u661F","Rookie"),"#e1edff"],[10,w("\u9010\u5149\u8005","Chaser"),"#75ffdf"],[30,w("\u7834\u9635\u8005","Breaker"),"#75cdff"],[60,w("\u591C\u884C\u8005","Phantom"),"#ddb0ff"],[120,w("\u6781\u5149\u4E4B\u5DC5","Aurora"),"#ffcf68"]];function qc(t,e){let n=(t.deadAt??e)+t.kills*10,i=0;for(;i+1<Xc.length&&n+1e-6>=Xc[i+1][0];)i++;let[,s,r]=Xc[i],o=Xc[i+1]?.[0],a=Xc[i][0],l=o?Math.max(0,(n-a)/(o-a)):1;return{tier:i,name:s,color:r,progress:l}}function VC(t){return t.mode===1&&t.district&&t.bikes.length===5&&t.over&&!t.assisted&&!t.broadcast&&!t.replay&&!t.classic&&!t.archived&&!t.usedPilot&&t.stepN>0}var a_=(t,e)=>e.ticks-t.ticks||e.kills-t.kills,HC=t=>Number.isSafeInteger(t?.ticks)&&t.ticks>0&&Number.isSafeInteger(t.seed)&&Number.isInteger(t.kills)&&t.kills>=0&&t.kills<=4;function l_(t=()=>localStorage){let e=new Map,n=r=>r===2?"rift.breakout.v2.2":"rift.breakout.v1."+r;function i(r){if(e.has(r))return{rows:e.get(r),temporary:!0};let o;try{o=t().getItem(n(r))}catch{return{rows:[],temporary:!0}}let a=[];try{let l=JSON.parse(o);Array.isArray(l)&&(a=l.filter(HC).sort(a_).slice(0,10))}catch{}return{rows:a,temporary:!1}}function s(r){if(!VC(r))return null;let o=r.district,a={ticks:r.stepN,kills:r.me.kills,seed:r.seed},{rows:l}=i(o),c=!l.length||a.ticks>l[0].ticks,u=[...l,a].sort(a_).slice(0,10);try{t().setItem(n(o),JSON.stringify(u)),e.delete(o)}catch{e.set(o,u)}return{best:c,rank:u.indexOf(a)+1,record:u[0],temporary:e.has(o)}}return{read:i,submit:s}}var Es=t=>document.getElementById(t),c_=l_();function u_(t,e){let n=Es("challenges"),i=Es("challengeContent"),s=1;function r(a){s=a,e?.(a);let l=ei.get(a).name;Es("arenaName").textContent=l,Es("track").textContent=w(["\u5355\u5C42","\u53CC\u5C42","\u4E09\u5C42"][ei.get(a).top],["1 level","2 levels","3 levels"][ei.get(a).top])+" / "+gt*2+" M"}function o(a){Es("challengeTitle").textContent=Es(a).textContent.trim(),i.replaceChildren();let l=(u,h,d="")=>{let f=document.createElement(u);return f.className=d,f.textContent=h,i.append(f),f},c=(u,h,d)=>{let f=l("button",u,"choice"),g=document.createElement("span");return g.textContent=h,f.append(g),f.onclick=()=>{n.close(),d()},f};if(a==="arenaChoice"){Es("challengeTitle").textContent=w("\u9009\u62E9\u5730\u56FE","Choose arena");for(let[u,h]of ei){let d=c(h.name,h.description,()=>r(u));d.prepend(s_(h)),d.setAttribute("aria-pressed",u===s)}}else{let f=function(g){for(let _ of u.children)_.setAttribute("aria-pressed",Number(_.value)===g);let{rows:x,temporary:m}=c_.read(g);h.replaceChildren();let p=h.createTHead().insertRow();for(let _ of w(["\u540D\u6B21","\u5B58\u6D3B","\u5C01\u9501","\u5BF9\u5C40"],["Rank","Time","KOs","Match"])){let y=document.createElement("th");y.textContent=_,p.append(y)}let v=h.createTBody();if(x.forEach(({ticks:_,kills:y,seed:M},A)=>{let E=v.insertRow();for(let b of[A+1,t(_/120),y,"#"+M])E.insertCell().textContent=b}),!x.length){let _=v.insertRow().insertCell();_.colSpan=4,_.textContent=w("\u6682\u65E0\u6210\u7EE9\uFF0C\u5B8C\u6210\u4E00\u5C40\u5355\u8F66\u7A81\u56F4\u5373\u53EF\u4E0A\u699C\u3002","No scores yet. Finish a Breakout run.")}d.textContent=(m?w("\u672C\u6B21\u6253\u5F00\u671F\u95F4\u6709\u6548\u3002","Session only. "):"")+w("\u4EC5\u8BB0\u5F55\u5168\u7A0B\u624B\u52A8\u7684 1 \u5BF9 4\u3002\u6309\u5B58\u6D3B\u65F6\u95F4\u6392\u540D\uFF0C\u540C\u5206\u65F6\u5C01\u9501\u66F4\u591A\u8005\u4F18\u5148\u3002","Manual 1 vs 4 runs only. Longest survival wins, then most KOs.")};Es("challengeTitle").textContent=w("\u5355\u8F66\u7A81\u56F4 \xB7 \u672C\u673A\u699C","Breakout \xB7 Local Top 10");let u=l("div","","rankTabs"),h=l("table",""),d=l("p","");for(let[g,x]of ei){let m=document.createElement("button");m.value=g,m.textContent=x.name,m.onclick=()=>f(g),u.append(m)}f(s)}n.showModal(),n.scrollTop=0}for(let a of["arenaChoice","leaderboard"])Es(a).onclick=()=>o(a);return Es("closeChallenges").onclick=()=>n.close(),r(1),{select:r,show:o,panel:n,book:c_,get district(){return s}}}var f_=120,Wo=1024,ud=64;function GC(t,e,{trail:n,air:i}){var a;if(!n.length)return;let s=t[a=Math.floor(e/Wo)]??(t[a]=new Int16Array(Wo*4)),r=e%Wo*4,o=n.at(-1);s[r]=Math.round(o.x*ud),s[r+1]=Math.round(o.z*ud),s[r+2]=n.length>1?e-Math.round(n.at(-2).age*f_):0,s[r+3]=i?-n.length:n.length}function h_(t,e,n){let i=Math.floor(e*f_+1e-6),s=t[Math.floor(i/Wo)],r=i%Wo*4,o=Math.abs(s?.[r+3]??0);if(o<2)return!1;for(let a=0;a<o;a++)n(s[r]/ud,s[r+1]/ud,s[r+3]<0),i-=s[r+2],s=t[Math.floor(i/Wo)],r=i%Wo*4;return!0}function d_(t,e){let n=Ay(t,e),i=X1(t),s=t.bikes.map(()=>[]),r=t.bikes.map(()=>[]),o=12e3,a=1/30,l=0,c=0;function u(){n.sample(),i?.sample();let h=!1;for(let f of t.bikes){GC(r[f.i],t.stepN,f);let g=s[f.i].at(-1);g&&!g.out&&g.air!==!!f.air&&(h=!0)}let d=t.time+1e-6>=l;if(!(!d&&!h&&!t.over&&c===t.left)){d&&(l=t.time+a),c=t.left;for(let f of t.bikes){let g=s[f.i],x=g.at(-1),m=!!f.air;x?.out||!d&&!t.over&&f.alive&&x?.air===m||g.push({t:t.time,x:f.x,z:f.z,y:f.y,out:!f.alive,air:m,h:m?f.h:0,rising:m&&f.vy>0})}if(s.some(f=>f.length>=o)){a*=2;for(let f=0;f<s.length;f++)s[f]=s[f].filter((g,x,m)=>!(x%2)||x===m.length-1||g.air!==m[x-1].air||g.air!==m[x+1].air);o=Math.max(12e3,...s.map(f=>f.length+1e3))}}}return u(),{sample:u,tracks:s,walls:r,reel:n,audit:i}}function fd(t,e){let n=0,i=t.length;for(;n<i;){let s=n+i>>1;t[s].t<=e+1e-6?n=s+1:i=s}return n}function Yc(t){return t.alive?H1(t)||w("\u5F85\u547D","Stand by"):w("\u5DF2\u51FA\u5C40","Out")}function p_(t){for(let e=1;e<=t.bikes.length;e++){let n=t.bikes[(t.focus.i+e)%t.bikes.length];if(n.alive){t.focus=n;return}}}function m_(t,e,n){return t.bikes.filter(i=>i.team!==e.team&&i.killer===e.i&&i.deadAt<=n+1e-6).length}var M0=[];for(let t=0;t<9;t++){let e=8+4*t;for(let n=0;n<e;n++){let i=-Math.PI/4+2*Math.PI*n/e;M0.push([Math.cos(i),Math.sin(i),t*32])}}function g_(t,e,n){let i=[];for(let s of t){if(!s.active)continue;let{i:r,half:o}=s,a=e[r],l;for(let c=-1;c<M0.length;c++){if(c===-1&&a==null)continue;let u=c<0?a:c,[h,d,f]=M0[u],g=ee(s.x+h*(o+20+f),o+4,996-o),x=ee(s.z+d*(n+27+f),n+4,996-n),m=c<0?2:5,p=0;for(let v of i)Math.abs(v.x-g)<v.half+o+m&&Math.abs(v.z-x)<2*n+m&&(p+=3);for(let v of t){let _=(v.air||v.focus?17:8)+m;Math.abs(v.x-g)<o+_&&Math.abs(v.z-x)<n+_&&p++}if((!l||p<l.overlaps)&&(l={x:g,z:x,i:r,half:o,height:n,index:u,overlaps:p,anchor:s}),!p)break}e[r]=l.index,i.push(l)}return i}function x_(t,e,n){let i=t.me,s=!!((t.overview||n)&&!e&&!t.broadcast&&!t.replay&&!t.over&&i.alive);s!==!!t.mapPilot&&(t.mapPilot=s,s&&(t.usedPilot=!0),!(!i.alive||t.over)&&(t.focus=i,i.mistake=i.plan=i.counter=i.boostRequest=null,i.decision=i.escapeUntil=0,t.plannedCount=null,!s&&i.squad.runner===i&&(i.shortcut=null,i.squad.runner=null)))}function jc(t){if(!t.mapPilot||!t.me.alive)return"";let e=t.me;return(t.squadMode!=="ignore"&&e.squad.some(i=>i!==e&&i.alive)?w("\u961F\u53CB\u6307\u6325","Squad"):w("\u81EA\u52A8\u9A7E\u9A76","Autopilot"))+" \xB7 "+Yc(e)+(e.target?.alive?" \u2192 "+e.target.name:"")}function v_(t,e,n){return e||t.mapPilot?null:n}var ht=t=>document.getElementById(t),hd=t=>String(t.i+1).padStart(2,"0"),w0=t=>t.name.replace("\u2726 ",""),Ei=(t,e)=>{t.textContent!==e&&(t.textContent=e)},y_=(t,e)=>{let n=document.createElement("button");return n.textContent=t,n.onclick=()=>{e(),n.blur()},n};function __(t,e,n){let i=ht("board"),s=ht("plot"),r=cd(s,!1,()=>{y()&&F()}),o,a,l,c,u,h,d,f,g,x,m,p,v,_,y=()=>!i.hidden,M=[];function A(D){p=p===D?-1:D,v=-1,l&&!o.mapPilot&&p>=0&&o.bikes[p].alive&&(o.directed=!1,o.focus=o.bikes[p]),F()}s.onclick=D=>{let I=s.getBoundingClientRect(),C=Math.min(I.width,I.height),O=(D.clientX-I.left-I.width/2)*1e3/C+500,H=(D.clientY-I.top-I.height/2)*1e3/C+500,J,le=Math.max(24,16e3/C);for(let ie of m){if(ie.half&&Math.abs(ie.x-O)<=ie.half&&Math.abs(ie.z-H)<=ie.height)return A(ie.i);let Ee=Math.hypot(ie.x-O,ie.z-H);Ee<=le&&(le=Ee,J=ie)}J&&A(J.i)};let E=()=>o.mapPilot&&o.squadMode==="guide";function b(D){c=D,Ei(ht("boardTitle"),l?w("\u5B9E\u65F6\u6218\u672F","Live tactics"):w("\u8DEF\u7EBF\u56DE\u653E","Route replay")),ht("entire").setAttribute("aria-pressed",String(c)),ht("wallRoute").setAttribute("aria-pressed",String(!c));let I=o.classic?Em:tn,C=(H,J)=>"<span><b>"+H+"</b>"+J+"</span>",O=C("\u2191\u2505\u2193",w("\u817E\u7A7A","Airborne"));ht("legend").innerHTML=l?C("\u2501",w("\u8FD1 3 \u79D2","Last 3 s"))+(E()?"":C("\u2504\u27A4",w("\u9884\u8BA1 2 \u79D2","Next 2 s")))+O+C("\u25CE",w("\u9009\u4E2D\u76EE\u6807","Target"))+(!E()&&(o.mode===0||o.broadcast&&o.mode===1)&&!o.replay&&!o.classic?C("\u25C7",w("\u4F0F\u51FB\u70B9","Ambush")):""):(c?C("\u25CB",w("\u8D77\u70B9","Start")):C("\u2501",I+w(" \u79D2\u5149\u5899"," s walls")))+O+C("\xD7",w("\u51FA\u5C40","Out"))+C("\u25CF",w("\u5F53\u524D\u4F4D\u7F6E","Position"))}function T(){u=!u,!l&&u&&h>=o.time&&(h=0),F()}ht("boardPause").onclick=T,ht("exitBoard").onclick=R,ht("boardOrder").onclick=()=>{!l||!u||!o.mapPilot||o.mode!==0||o.allies<2||(n(),b(!1),F())};for(let D of["entire","wallRoute"])ht(D).onclick=()=>{b(D==="entire"),F()};ht("timeline").oninput=D=>{h=+D.target.value,u=!1,F()};function S(D,I,C,O){M.length=0,m=[],o=D,a=I,l=C,_=document.activeElement,i.hidden=!1,ht("hud").inert=ht("layer").inert=!0,ht("exitBoard").focus(),u=l,p=v=-1,h=o.time,d=-1,x=J=>J.team===0?O:J.dye,b(!l),Ei(ht("boardMode"),ts[o.mode]+"\u3000/\u3000#"+o.seed),Ei(ht("jobTitle"),l?w("\u5F53\u524D\u5206\u5DE5","Role"):w("\u5B58\u6D3B\u65F6\u95F4","Survival")),Ei(ht("targetTitle"),l?w("\u9501\u5B9A\u76EE\u6807","Target"):w("\u5C01\u9501\u6570","KOs")),ht("scrub").hidden=l,ht("timeline").max=o.time,ht("timeline").step="any",ht("boardMeta").hidden=!l;let H=[[-1,w("\u5168\u573A","All")]];!l&&!o.broadcast&&H.push([-2,w("\u4E2A\u4EBA","Me")]),o.mode!==2&&o.squads.forEach((J,le)=>H.push([le,o.mode===1?[w("\u72EC\u884C","Solo"),w("\u8FFD\u51FB\u961F","Hunters")][le]:[w("A \u961F","Team A"),w("B \u961F","Team B"),w("C \u961F","Team C"),w("D \u961F","Team D")][le]])),g=H.map(([J,le])=>{let ie=y_(le,()=>{p=J===-2?0:-1,v=J<0?-1:J,F()});if(J>=0){let Ee=document.createElement("i");Ee.style.color=x(o.squads[J][0]),ie.prepend(Ee)}return{id:J,el:ie}}),ht("teams").replaceChildren(...g.map(J=>J.el)),f=o.bikes.map(J=>{let le=y_("",()=>A(J.i));le.className="rider",le.style.setProperty("--ink",x(J)),le.innerHTML="<b></b><strong></strong><span></span><em></em>";let[ie,Ee,ce,$]=le.children;return ie.textContent=hd(J),Ee.textContent=J.name,{el:le,role:ce,target:$}}),ht("roster").replaceChildren(...f.map(J=>J.el)),ht("roster").scrollTop=0,F()}function R(){y()&&(i.hidden=!0,l&&e(),ht("hud").inert=ht("layer").inert=!1,_?.isConnected&&_.focus(),ht("roster").replaceChildren(),ht("teams").replaceChildren(),f=g=m=null,o=a=_=x=null)}function k(D){y()&&(l?h=o.time:u&&(h=Math.min(o.time,h+D*2),h>=o.time&&(u=!1)),(Math.abs(h-d)>=.08||h!==d&&(!u||o.over))&&F())}function L(D){if(!y())return!1;if(D.code==="Tab"){let I=[...i.querySelectorAll("button,input")].filter(O=>!O.disabled&&!O.closest("[hidden]")),C=I.indexOf(document.activeElement);I[(C+(D.shiftKey?-1:1)+I.length)%I.length].focus()}else{if(D.code==="Enter"&&document.activeElement?.tagName==="BUTTON")return!0;if(D.target===ht("timeline")&&(D.code.startsWith("Arrow")||["Home","End","PageUp","PageDown"].includes(D.code)))return!0;D.repeat||(["Escape","KeyZ","KeyL"].includes(D.code)&&R(),D.code==="KeyQ"&&ht("boardOrder").click(),["Space","KeyP"].includes(D.code)&&T())}return D.preventDefault(),!0}function F(){d=h,Ei(ht("boardTime"),t(h)),Ei(ht("boardPause"),l?u?w("\u6682\u505C","Pause"):w("\u7EE7\u7EED","Resume"):u?w("\u6682\u505C","Pause"):w("\u56DE\u653E \xD72","Play \xD72")),l||(ht("timeline").value=h),Ei(ht("boardMeta"),(u?w("\u5B9E\u65F6","LIVE"):w("\u6682\u505C\u4E2D","HOLD"))+"\u3000/\u3000"+o.left+w(" \u8F86\u5B58\u6D3B"," left"));let D=l&&o.mapPilot&&o.me.alive;ht("boardDrive").hidden=!D,Ei(ht("exitBoard"),D?w("\u63A5\u7BA1\u9A7E\u9A76","Take over"):w("\u5173\u95ED","Close")),D&&(Ei(ht("boardPilot"),jc(o)),ht("boardOrder").hidden=o.mode!==0||o.allies<2||!o.district,ht("boardOrder").disabled=!u,Ei(ht("boardOrder"),Ba[o.squadMode]||""));for(let{id:ce,el:$}of g)$.setAttribute("aria-pressed",String(ce===-2?p===0:p<0&&v===ce));p>=0&&l&&!o.bikes[p].alive&&(p=-1);let I=o.bikes[p],C=l&&I?.alive&&I.target?.alive?I.target:D&&es(o),O=ce=>I&&C&&ce.alive&&ce.team===I.team&&ce.target===C&&!(o.squadMode==="ignore"&&(ce===o.me||I===o.me)&&ce!==I),H=ce=>p>=0?ce===I||O(ce):v<0||ce.team===v;for(let ce of o.bikes){let{el:$,role:re,target:ye}=f[ce.i],oe=l&&ce.alive&&ce.target?.alive?ce.target:null;$.hidden=v>=0&&ce.team!==v,$.disabled=l&&!ce.alive,$.classList.toggle("linked",!!O(ce)),$.classList.toggle("out",!ce.alive&&(l||h>=ce.deadAt)),$.setAttribute("aria-pressed",String(ce===I)),Ei(re,l?Yc(ce):t(Math.min(h,ce.deadAt??h))),Ei(ye,l?oe?"\u2192 "+w0(oe):"\u2014":String(m_(o,ce,h))),$.style.setProperty("--to",oe?x(oe):"#b2c4d5")}let J=I&&a.tracks[I.i],le=I?.squad??(v>=0?o.squads[v]:(D?o.me:o.focus)?.squad),ie=l&&!(I===o.me&&o.squadMode==="ignore")&&le?.commander?.plan,Ee=ie&&w("","Team ")+"ABCD"[le[0].team]+w(" \u961F \xB7 "," \xB7 ")+ie.tactic;Ei(ht("boardHint"),I?hd(I)+" "+I.name+"\u3000"+(l?I.alive?(ie?ie.tactic+" \xB7 ":"")+Yc(I)+(I.task?.protect!=null?w(" \xB7 \u63A5\u5E94 "," \xB7 Assist ")+w0(o.bikes[I.task.protect]):"")+"\u3000"+Math.round(I.y)+" m"+(C?"\u3000\u2192 "+hd(C)+" "+w0(C)+"\u3000\xB7\u3000"+o.bikes.filter(O).length+w(" \u4EBA\u534F\u540C"," on target"):""):w("\u5DF2\u51FA\u5C40","Out"):(I.deadAt<=h?w("\u5DF2\u51FA\u5C40","Out"):w("\u5B58\u6D3B","Alive"))+w("\u3000\xB7\u3000\u9AD8\u5EA6 "," \xB7 Height ")+J[fd(J,h)-1].y.toFixed(1)+w(" m\u3000\xB7\u3000\u518D\u6B21\u70B9\u51FB\u663E\u793A\u5168\u573A"," m \xB7 Select again to show all")):l?ie?Ee+(D?w("\u3000\xB7\u3000\u63A5\u7BA1\u540E\u6062\u590D\u624B\u52A8"," \xB7 Take over to ride"):w("\u3000\xB7\u3000\u70B9\u9009\u8F66\u624B\u67E5\u770B\u914D\u5408"," \xB7 Select a rider for details")):D?w("\u70B9\u9009\u67E5\u770B\u914D\u5408\u4E0E\u76EE\u6807\uFF0C\u63A5\u7BA1\u540E\u56DE\u5230\u81EA\u5DF1\u7684\u8F66","Select a rider to see targets. Take over to ride."):w("\u70B9\u9009\u8F66\u624B\u8DDF\u968F\uFF0C\u7A81\u51FA\u663E\u793A\u5171\u540C\u56F4\u5835\u7684\u961F\u53CB\u4E0E\u76EE\u6807","Select a rider to follow their team and target."):c?w("\u70B9\u9009\u8F66\u624B\u67E5\u770B\u4E2A\u4EBA\u8DEF\u7EBF\u3002\u865A\u7EBF\u8868\u793A\u817E\u7A7A\uFF0C\u7BAD\u5934\u6807\u51FA\u8D77\u8DF3\u548C\u843D\u5730\u3002","Select a rider to isolate a track. Arrows mark takeoff and landing on dashed air paths."):w("\u62D6\u52A8\u65F6\u95F4\u8F74\u67E5\u770B\u5F53\u65F6\u7684\u5149\u5899\uFF0C\u8F66\u624B\u51FA\u5C40\u540E\u5899\u6BB5\u4ECD\u4F1A\u9010\u6BB5\u6D88\u5931","Scrub to view walls. They fade even after a rider is out.")),V(H,C)}function V(D,I){let C=r.ctx,O=r.begin(o),H=oe=>500+oe*O;if(!O)return;function J(oe,ue,Te,Oe,U,He=[]){if(!(Te-ue<2)){C.setLineDash(He),C.strokeStyle=Oe,C.lineWidth=U,C.beginPath();for(let Ue=ue;Ue<Te;Ue++){let ke=oe[Ue];C.lineTo(H(ke.x),H(ke.z))}C.stroke(),C.setLineDash([])}}function le(oe,ue,Te,Oe,U){C.strokeStyle=Oe,C.lineWidth=U,C.beginPath(),C.arc(oe,ue,Te,0,Math.PI*2),C.stroke()}function ie(oe,ue,Te,Oe,U){let He=!l&&!c,Ue=new Path2D,ke=new Path2D,j=[],Le,he,Ie,dt,bt=!1;function N(P,q,te){let ae=H(P),X=H(q);if(Le!=null){let ze=He?te:Ie,de=ze?ke:Ue;ze&&(bt=!0),te!==Ie&&j.push(He?[Le,he,Ie]:[ae,X,te]),dt!==de&&de.moveTo(Le,he),de.lineTo(ae,X),dt=de}Le=ae,he=X,Ie=te}if(He){if(!h_(a.walls[oe.i],h,N))return!1}else for(let P=l?fd(ue,h-3):0;P<Te;P++){let q=ue[P];N(q.x,q.z,q.air)}if(C.save(),C.strokeStyle=Oe,He&&(C.globalAlpha=.2,C.lineWidth=U?10:7,C.stroke(Ue),C.globalAlpha=U?1:.9),C.lineWidth=U?5.5:l?4.3:3.4,C.stroke(Ue),bt){C.strokeStyle="#041120",C.lineWidth=U?9:6,C.stroke(ke),C.strokeStyle=Oe,C.lineWidth=U?5:3.8,C.setLineDash([5,6]),C.stroke(ke),C.setLineDash([]);let P=U||p>=0||He||l?j:j.slice(-2);for(let[q,te,ae]of P){let X=ae?-1:1;C.beginPath(),C.moveTo(q-5,te-X*3),C.lineTo(q,te+X*3),C.lineTo(q+5,te-X*3),C.strokeStyle="#051423",C.lineWidth=6,C.stroke(),C.strokeStyle=U?"#fff":Oe,C.lineWidth=3,C.stroke()}}return C.restore(),!0}let Ee=[];for(let oe of o.bikes){let ue=a.tracks[oe.i],Te=fd(ue,h);if(!Te)continue;let Oe=D(oe),U=x(oe),He=l?oe:ue[Te-1];if(!Oe&&!l||l&&!oe.alive)continue;let Ue=p===oe.i||(!l||o.mapPilot)&&!o.broadcast&&p<0&&oe.i===0;if((l||c)&&(C.globalAlpha=Oe?Ue?1:l?.92:.8:.18,c&&le(H(ue[0].x),H(ue[0].z),7,U,3)),!ie(oe,ue,Te,U,Ue)&&He.out&&p!==oe.i&&h-He.t>1)continue;let ke=oe.task?.trap?.gate;if(l&&!o.replay&&Oe&&ke&&(o.broadcast||oe.team===o.me.team)&&!E()){let j=H(ke.x),Le=H(ke.z);C.save(),C.globalAlpha=Ue?1:.88,C.translate(j,Le),C.rotate(Math.PI/4),C.fillStyle="#061620",C.fillRect(-8,-8,16,16),C.strokeStyle=U,C.lineWidth=3,C.strokeRect(-8,-8,16,16),C.fillStyle=U,C.fillRect(-3,-3,6,6),C.restore()}if(l&&(Oe||oe===I)&&!E()){let j=Ah(oe,o);if(C.globalAlpha=Ue?1:Oe?.86:.65,J(j,0,j.length,U,Ue?4.5:3.3,[8,9]),j.length>1){let Le=j.at(-1),he=j.at(-2);C.save(),C.translate(H(Le.x),H(Le.z)),C.rotate(Math.atan2(Le.z-he.z,Le.x-he.x)),C.fillStyle=U,C.beginPath(),C.moveTo(4,0),C.lineTo(-11,-7),C.lineTo(-9,0),C.lineTo(-11,7),C.fill(),C.restore()}}C.globalAlpha=1,Ee.push({i:oe.i,x:H(He.x),z:H(He.z),color:U,active:Oe||oe===I,focus:l&&oe===o.focus&&!o.directed&&Oe,yaw:l&&Math.atan2(oe.f.x,-oe.f.z),out:!l&&He.out,air:He.air&&!He.out,rising:l?He.vy>0:He.rising,h:He.h})}if(I){let oe=I===es(o);le(H(I.x),H(I.z),oe?22:17,oe?"#52fff2":"#ffe990",oe?5:3)}let ce=r.size<470?17:14,$="bold "+(ce===17?26:21)+"px Menlo,monospace";C.font=$;for(let oe of Ee)oe.active&&(oe.label=hd(o.bikes[oe.i])+(oe.air?(oe.rising?" \u2191":" \u2193")+(oe.h||0).toFixed(1)+"m":""),oe.half=oe.air?Math.ceil(C.measureText(oe.label).width/2)+8:ce+6);let re=oe=>oe.focus?2:oe.i===p?1:0;Ee.sort((oe,ue)=>re(ue)-re(oe));let ye=g_(Ee,M,ce);C.globalAlpha=1;for(let{x:oe,z:ue,anchor:Te}of ye)C.strokeStyle=Te.color,C.lineWidth=1.8,C.beginPath(),C.moveTo(Te.x,Te.z),C.lineTo(oe,ue),C.stroke();m=[...Ee.reverse()];for(let oe of Ee){let{x:ue,z:Te,color:Oe}=oe;if(C.globalAlpha=oe.active?1:.27,C.fillStyle=Oe,C.strokeStyle="#08121c",C.lineWidth=2.5,C.beginPath(),oe.out?(C.moveTo(ue-7,Te-7),C.lineTo(ue+7,Te+7),C.moveTo(ue-7,Te+7),C.lineTo(ue+7,Te-7),C.strokeStyle=Oe,C.lineWidth=4):(oe.focus?(C.save(),C.translate(ue,Te),C.rotate(oe.yaw),C.moveTo(0,-17),C.lineTo(11,12),C.lineTo(0,7),C.lineTo(-11,12),C.closePath(),C.restore(),C.strokeStyle="#fff",C.lineWidth=3.3):C.arc(ue,Te,7.5,0,Math.PI*2),C.fill()),C.stroke(),!!oe.active&&oe.air){le(ue,Te,12+Math.min(7,oe.h||0),Oe,2.7),C.font="bold 18px Arial",C.textAlign="center",C.textBaseline="middle",C.strokeStyle="#04111f",C.lineWidth=5,C.fillStyle="#fff";let U=oe.rising?"\u2191":"\u2193";C.strokeText(U,ue,Te),C.fillText(U,ue,Te)}}C.globalAlpha=1,C.font=$,C.textAlign="center",C.textBaseline="middle",C.lineWidth=1.9;for(let{x:oe,z:ue,i:Te,half:Oe,anchor:U}of ye){let He=p===Te||U.focus;C.strokeStyle=U.color,C.fillStyle=He?U.color:"#020d19",C.beginPath(),C.roundRect(oe-Oe,ue-ce,Oe*2,ce*2,5),C.fill(),C.stroke(),C.fillStyle=He?"#051221":U.color,C.fillText(U.label,oe,ue+1)}m.push(...ye),C.globalAlpha=1}return{open:S,close:R,visible:y,tick:k,key:L,paused:()=>y()&&l&&!u}}var M_=globalThis.riftData["best-team"];var w_=globalThis.riftData["best-hunt"];var S_=globalThis.riftData["best-solo"];var dd=globalThis.riftData["team-3"];var S0=[[0,0,2],[19,0,1],[31,1,2],[39,1,1],[43.6,6,1],[48,3,2],[54,3,1,w("ONYX \u7D27\u8FFD YUKI","ONYX closes on YUKI")],[55.6,0,1,w("APEX \u4ECE\u4FA7\u9762\u5207\u5165","APEX cuts in from the side")],[57.5,0,.5,w("\u4E24\u7FFC\u5939\u51FB\u3000\xB7\u3000APEX \u8D34\u9632\uFF0CONYX \u6A2A\u5207","Pincer \xB7 APEX shadows, ONYX cuts across")],[60.5,0,1],[66.4,0,1,w("ONYX \u62A2\u5230\u524D\u65B9","ONYX pulls ahead")],[68.85,0,.5,w("YUKI \u8D77\u8DF3\u7A81\u56F4","YUKI jumps clear")],[69.5,0,.25,w("ONYX \u8D77\u8DF3\u622A\u51FB","ONYX jumps to intercept")],[70.4,3,1],[72,3,4],[89,10,4],[108,10,1],[114,4,2],[121,4,1],[124.65,8,4],[151,1,2],[158,1,4],[180,10,4],[201,10,1],[207.5,8,4],[232,8,1,w("\u4E8C\u5BF9\u4E00\u3000\xB7\u3000ARC \u4E0E ECHO \u8FFD\u51FB RAI","Two on one \xB7 ARC and ECHO chase RAI")],[239.5,8,.5,w("ARC \u6A2A\u5207\u5C01\u8DEF","ARC cuts off the escape")]];function T_(t){let e=S0.length-1;for(;e&&t<S0[e][0];)e--;return S0[e]}function A_(t,e){let n=t.time,i=n>=56.75&&n<61,s=n>=66.4&&n<70.4;if(!i&&!s)return;let[r,,,o,,a]=t.bikes,l=new Q().copy(r.p).add(o.p).add(a.p).multiplyScalar(1/3);l.y+=1.15;let c=ee((n-67.7)/1.1,0,1),u=c*c*(3-2*c),h=i?new Q(-10,23,16):new Q(-27+u*10,18-u*7,-6);e.up.set(0,1,0),e.position.copy(l).add(h),e.lookAt(l);let d=e.quaternion.clone().invert(),f=Math.tan(Math.PI/6),g=0;for(let x of[r,o,a]){let m=x.p.clone().sub(e.position).applyQuaternion(d),p=Math.max((Math.abs(m.x)+2.5)/e.aspect,Math.abs(m.y)+2.5);g=Math.max(g,m.z+p/(.8*f))}e.position.addScaledVector(h.normalize(),g),e.fov=60}var _l=[M_,w_,S_],pd=["team","hunt","solo"],T0=dd;function A0(t,e){let n=t===dd||_l.includes(t),i=or(!0,e,t.seed,t.mode??0,1,n);return i.broadcast=!0,i.me.name="APEX",i.replay=Or(t),i}function E_(t,e){if(e===dd)return{jump:6480,at:()=>T_(t.time),lens:h=>A_(t,h),update:()=>{}};let n=e.clips,i=e.results.map(([h,d],f)=>({attacker:h,tick:d,victim:f})).filter(h=>h.tick>0).sort((h,d)=>h.tick-d.tick),s=e.results.findIndex(([,h])=>h===0),r,o,a=-1;function l(){return n.find(h=>t.stepN>=h.start&&t.stepN<=h.end)}function c(){let h=l();if(h){let v=h.marks.some(y=>y.at-t.stepN<=132&&y.at-t.stepN>=-48)||h.chain&&Math.abs(t.stepN-h.first)<125,_=[h.target,...h.ids].find(y=>t.bikes[y].alive)??t.focus.i;return[h.start/120,_,v?.5:1,Zm(h,t.stepN)]}let d=i.find(v=>v.tick>=t.stepN),f=d?d.tick-t.stepN:1/0,g=d&&f<600,x=t.mode===1?0:s,m=g?d.victim:x,p=f<100?.5:g?1:f<1440?2:4;return[t.time,t.bikes[m]?.alive?m:t.focus.i,p]}function u(){let h=l();(h!==r||t.stepN-a>1)&&(r=h,o=h?Wh(h,t):null),a=t.stepN,o?.update(!1)}return{cutaway:!0,jump:n[0].start,at:c,update:u,get lens(){return o?.direct}}}var Xo;function md(){if(Xo)return Xo;let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d"),n=5381,i=()=>(n=Math.imul(n,1664525)+1013904223>>>0)>>>24;function s(o,a,l){let c=document.createElement("canvas");c.width=o,c.height=a;let u=c.getContext("2d"),h=u.createImageData(o,a);for(let d=0;d<h.data.length;d+=4)h.data[d]=i(),h.data[d+1]=i(),h.data[d+2]=128,h.data[d+3]=255;u.putImageData(h,0,0),e.globalAlpha=l,e.drawImage(c,0,0,512,512)}s(7,7,1),s(18,96,.49),s(54,512,.33),e.globalAlpha=1,e.lineJoin="round";let r=(o,a)=>{e.strokeStyle=o,e.lineWidth=a,e.stroke()};for(let o=0;o<4;o++){e.beginPath(),e.moveTo(6,23),e.lineTo(23,6),e.lineTo(489,6),r("#808022",3.3),r("#8080b9",1.25),e.beginPath(),e.moveTo(11,36),e.lineTo(36,11),e.lineTo(65,11),r("#8080ce",1.8),e.fillStyle="#8080ee",e.fillRect(12,12,4,4);for(let a of[73,410])e.fillStyle="#808032",e.fillRect(a,10,29,4),e.fillStyle="#8080dc",e.fillRect(a+4,11,11,1.8);e.fillStyle="#808055",e.fillRect(231,9,50,5),e.fillStyle="#8080ed";for(let a=0;a<6;a++)e.fillRect(234+a*8,10,4,3);e.translate(512,0),e.rotate(Math.PI/2)}return Xo=new Kn(t),Xo.wrapS=Xo.wrapT=Ma,Xo.anisotropy=2,Xo}var b_={indexed:globalThis.riftData.road};var C_={indexed:globalThis.riftData.mid};var R_={indexed:globalThis.riftData.far};var I_={indexed:globalThis.riftData.distant};var P_={indexed:globalThis.riftData.strix};function k_(t){if(t.length%18!==0)throw new Error("Incomplete bike triangle");let e=t.length/6,n=2**Math.ceil(Math.log2(2*e+1)),i=n-1,s=new Uint32Array(n),r=new Int16Array(e),o=new Int16Array(t.length),a=0,l=0;for(let u=0;u<t.length;u+=6){let h=t[u],d=t[u+1],f=t[u+2],g=(Math.imul(h,73856093)^Math.imul(d,19349663)^Math.imul(f,83492791)^Math.imul(t[u+3],2654435761))&i;for(;s[g];){let m=(s[g]-1)*6;if(h===o[m]&&d===o[m+1]&&f===o[m+2]&&t[u+3]===o[m+3]&&t[u+4]===o[m+4]&&t[u+5]===o[m+5])break;g=g+1&i}if(!s[g]){for(let m=0;m<6;m++)o[a*6+m]=t[u+m];s[g]=++a}let x=s[g]-1;r[u/6]=x-l,l=x}if(a>65535)throw new Error("Bike part exceeds 16-bit index range");let c=new Int16Array(1+a*6+e);return c[0]=a,c.set(o.subarray(0,a*6),1),c.set(r,1+a*6),c}function z_(t){let e=t[0]&65535,n=1+e*6;return{count:e,vertices:t.subarray(1,n),deltas:t.subarray(n)}}function L_(t,e,n,i){let s=0;for(let r=0;r<t.length;r++)s=s+t[r]&65535,e[n+r]=i+s}var Wn=t=>new Ke(t).convertLinearToSRGB(),Sl=5,b0={value:0},C0={value:0},R0={value:-2e3},I0={value:2e3},P0={value:0},WC={value:new Q(.93,.158,-.52).normalize()},gd={value:new Q},ur={value:Wn(ui[0])},xd={value:0},Wr=t=>t.team===0?ur.value:t.rgb??(t.rgb=Wn(t.dye)),D_=`
varying vec3 wp,vn;varying vec2 st;
uniform vec3 sun,player,paint;
uniform float time,night,cutY,filmY,venue;
vec3 arenaLight(){
  return venue>2.5?vec3(.39,.91,1.):venue>1.5?vec3(1.,.51,.19):vec3(.26,.83,1.);
}
float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
vec3 mist(vec3 c){
 vec3 d=wp-cameraPosition;float l=length(d);float h=pow(max(0.,dot(normalize(d),sun)),5.);
 vec3 fog=mix(vec3(.33,.51,.64),vec3(1.,.61,.39),h);
 // Cool, low-lying haze behind the stands. Keep the upper skyline in shadow.
 float altitude=smoothstep(20.,215.,wp.y);
 vec3 horizon=venue>2.5?vec3(.116,.207,.32):venue>1.5?vec3(.179,.177,.238):vec3(.093,.183,.24);
 vec3 air=mix(horizon,vec3(.027,.059,.089),altitude);
 air+=vec3(.09,.145,.186)*h*(1.-altitude);
 air*=1.-.53*smoothstep(0.,12.,-wp.y);
 fog=mix(fog,air,night);
 float extinction=.00195-night*(.00036+.0009*smoothstep(52.,260.,cameraPosition.y));
 return mix(c,fog,1.-exp(-extinction*max(0.,l-26.)-.017*max(0.,-wp.y-6.))); }
`;function un(t,e={},n={},i="",s=""){return new xn({uniforms:{time:P0,night:b0,venue:C0,cutY:R0,filmY:I0,sun:WC,player:gd,paint:ur,...n},vertexShader:D_+s+"void main(){wp=(modelMatrix*vec4(position,1)).xyz;vn=mat3(modelMatrix)*normal;st=uv;"+i+"gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}",fragmentShader:D_+s.replace(/attribute [^;]+;/g,"")+t.replace(/void main\(\)\s*\{/,"void main(){if(wp.y<cutY)discard;"),...e})}function jt(t,e,n){let i=new on(e,n);return t.add(i),i}function O_(t){let e=jt(t,new sc(1600,48,32),un(`
 void main(){
 vec3 d=normalize(wp-cameraPosition);float y=max(.001,d.y);
 if(night>.5){
  // Open oculus above the stands. The atmosphere thins towards the zenith.
  vec2 q=d.xz/(y+.18)*1.6;
  q.x+=time*.006;
  mat2 rot=mat2(.8,.6,-.6,.8);
  float n=.5*noise(q)+.26*noise(rot*q*2.1)+.15*noise(q*4.4)+.09*noise(rot*q*10.);
  float gap=smoothstep(.22,.74,n);
  float rim=exp(-abs(n-.55)*12.);
  vec3 c=mix(vec3(.015,.028,.05),vec3(.11,.24,.31),exp(-3.3*y));
  c+=vec3(.32,.54,.67)*(gap+.18*rim)*(.26+.41*exp(-length(d-sun)*3.));
  c*=.53+.47*gap;
  c=mix(c,vec3(.029,.055,.076),1.-smoothstep(.0,.13,d.y));
  if(venue>2.5){
    // A soft auroral curtain over the open polar bowl.
    float fold=d.z+.34*d.x+.18*sin(8.*d.x+time*.046)+.046*sin(22.*d.x+time*.15);
    float base=.29+.18*fold;
    float band=exp(-abs(y-base)*12.)*smoothstep(.06,.32,y);
    vec3 silk=mix(vec3(.12,.98,.79),vec3(.36,.23,1.),smoothstep(base-.015,base+.14,y));
    c=c*vec3(.71,.78,1.05)+silk*band*(.19+.44*noise(d.xz*vec2(53.,25.)));
    c+=vec3(.16,.095,.34)*exp(-abs(y-base-.125)*11.);
  }else if(venue>1.5){
    c=mix(c,vec3(.48,.193,.094),.58*(1.-smoothstep(.12,.55,y)));
  }
  gl_FragColor=vec4(c,1.);
  return;
 }
 float s=length(d-sun),w=exp(-s*2.7);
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

 gl_FragColor=vec4(c,1.);}
 `,{side:Pn,depthWrite:!1}));return e.renderOrder=10,e}var N_=2,ri=()=>(N_=Math.imul(N_,1664525)+1013904223>>>0)/4294967296,E0=new Map,XC=new Q(0,1,0),qC=new Q(0,0,1);function U_(t){return typeof t!="string"?t:(E0.has(t)||E0.set(t,Wn(t)),E0.get(t))}var kt=class{constructor(){qn(this,"p",[]);qn(this,"c",[]);qn(this,"uv",[]);qn(this,"idx",[]);qn(this,"corners",Array.from({length:8},()=>new Q));qn(this,"forward",new Q);qn(this,"right",new Q);qn(this,"up",new Q)}quad(e,n,i,s,r,o=1,a=1,l=0,c=0){let u=this.p.length/3,h=U_(r);for(let d of[e,n,i,s])this.p.push(d.x,d.y,d.z),this.c.push(h.r,h.g,h.b);this.uv.push(l,c,l+o,c,l+o,c+a,l,c+a),this.idx.push(u,u+1,u+2,u,u+2,u+3)}box(e,n,i,s,r,o){let a=this.forward.subVectors(n,e).normalize(),l=o||this.right.crossVectors(a,Math.abs(a.y)>.999?qC:XC).normalize(),c=this.up.crossVectors(l,a).normalize(),u=this.corners;for(let h=0;h<8;h++){let d=h&3;u[h].copy(h<4?e:n).addScaledVector(l,(d===0||d===3?-.5:.5)*i).addScaledVector(c,(d<2?-.5:.5)*s)}r=U_(r);for(let h=0;h<4;h++){let d=(h+1)%4;this.quad(u[h],u[d],u[d+4],u[h+4],r)}this.quad(u[0],u[1],u[2],u[3],r),this.quad(u[7],u[6],u[5],u[4],r)}geometry(e=!0){let n=new Lt;for(let[i,s,r]of[["position",this.p,3],["uv",this.uv,2],["aCol",this.c,3]])n.setAttribute(i,new Mt(s,r));return n.setIndex(this.idx),e&&n.computeVertexNormals(),n}build(e,n="gl_FragColor=vec4(mist(vCol),1.);"){return jt(e,this.geometry(n.includes("vn")),un("void main(){"+n+"}",{side:Dt},{},"vCol=aCol;","attribute vec3 aCol;varying vec3 vCol;"))}},qo="#58e9ff",Ml="#ff5629",B_="#ddffff",Yo="#101928",k0="#233347";function V_(t){let e=new kt,n=new kt;function i(s,r,o,a,l,c){let u=l+120,h=Wn(["#091629","#172439","#1c3249","#0d1928","#121a2d"][c]),d=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([f,g])=>new Q(s+f*o*.5,l,r+g*a*.5));for(let f=0;f<4;f++){let g=d[f],x=d[(f+1)%4],m=p=>new Q(p.x,-120,p.z);e.quad(m(g),m(x),x,g,h.clone().multiplyScalar(f%2?.76:1.13),f%2?a:o,u)}if(n.quad(...d,k0),o>12&&l>5){let f=ri()<.56?Ml:qo,g=(p,v)=>d[p].clone().add(new Q(0,v,0));if(ri()<.68)for(let p of[0,2])n.box(g(p,-u*.5),g(p,-3),.54,.48,f);n.box(g(2,-1),g(3,-1),.26,.5,B_);let x=new Q(s,l,r),m=x.clone();m.y+=ri()*35+6,n.box(x,m,.72,.72,Yo),n.box(m,m.clone().add(new Q(0,1.6,0)),1,1,Ml)}}for(let s=0;s<1e3;s++){let r=ri()*2160-1080,o=ri()*2160-1080,a=ri()*38+13,l=ri()*35+13;if(Math.abs(r)<gt+46&&Math.abs(o)<gt+46)continue;let c=8+Math.pow(ri(),3)*223;r>0&&o<0&&Math.abs(o/r+.55)<.235&&(c=Math.min(48,c*.22));let u=Math.floor(ri()*5);i(r,o,a,l,c,u),c>60&&i(r+.09*a,o,a*.67,l*.82,c+ri()*39,u)}for(let s=0;s<650;s++)i(1500*ri()-750,1500*ri()-750,17+ri()*30,22+ri()*24,-28-ri()*64,0);e.build(t,`
  vec2 p=st*vec2(.57,.84);vec2 id=floor(p);float n=hash(id);vec2 f=fract(p);
  float col=hash(vec2(id.x,13.));float panel=hash(floor(p/vec2(3.,16.)));
  float win=step(.24,f.y)*step(.26,f.x)*step(.67,n)*step(.46,panel);
  vec3 c=vCol*(.65+.5*col+step(.84,f.y)*.25+panel*.4)+vec3(.018,.04,.055)*step(.94,f.x);
  c+=mix(vec3(.21,.66,.9),vec3(1.,.55,.29),step(.74,panel))*win*col;
  c+=vec3(.27,.53,.74)*step(.985,col)*step(.49,panel);
  c+=.34*vec3(1.,.41,.2)*pow(max(0.,dot(normalize(wp-cameraPosition),sun)),14.)*col;
  gl_FragColor=vec4(mist(c),1.);`);for(let s=0;s<5;s++){let r=727+s*51;for(let o=0;o<128;o++){let a=(l,c,u)=>new Q((r+c)*Math.cos($t*l/128),92+s*14+Math.sin(l*$t/128+s)*68+u,(r+c)*Math.sin($t*l/128));n.box(a(o,0,0),a(o+1,0,0),11,3.8,Yo),n.box(a(o,-5.7,1),a(o+1,-5.7,1),.6,.9,s%2?qo:Ml),o%8||n.box(a(o,0,-200),a(o,0,-2),5,7,Yo)}}n.build(t)}var YC=`
float stripe(float x,float w){float f=max(fwidth(x)*.68,.0002);return 1.-smoothstep(w-f,w+f,abs(x));}
float grid(float x,float scale,float width){return stripe((fract(x/scale+.5)-.5)*scale,width);}
`;function jC(t,e){let n=e===0,i=n?54:gt*2,s=new yi(i,i).rotateX(-Math.PI/2),r={value:null},o={value:new Je},a=un(YC+`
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
 `,{side:Dt},{reflection:r,size:o});return{obj:jt(t,s,a),rt:r,res:o}}var ZC={Groove:["#04070b",.025],Ceramic:["#f5f2e9",.44],Livery:["#f42",.38],Carbon:["#161e2d",.29],Rubber:["#141622",.08],Titanium:["#53606c",.66],Alloy:["#bdc9cd",.65],Leather:["#333746",.13],Glass:["#0e2036",.81],Visor:["#fa4516",.97],Arc:["#ff5016",-1],Beam:["#cfffff",-1],Core:["#fff0ae",-1],Tail:["#ff2411",-1]},wl={};function KC(t){if(t instanceof Int16Array)return t;if(Uint8Array.fromBase64)return new Int16Array(Uint8Array.fromBase64(t).buffer);let e=atob(t),n=new Uint8Array(e.length);for(let i=0;i<e.length;i++)n[i]=e.charCodeAt(i);return new Int16Array(n.buffer)}function F_(t){if(wl[t])return wl[t];let e=[R_,C_,b_,P_,I_][t],n=new Lt,i=0,s=0,r=Object.entries(e.indexed||e).map(([h,d])=>{let[f,g]=h.split("_"),[x,m]=ZC[f],p=Wn(x),v=KC(d),{count:_,vertices:y,deltas:M}=z_(e.indexed?v:k_(v));return i+=M.length,s+=_,{vertices:y,deltas:M,props:[p.r,p.g,p.b,m,+(f==="Livery"||f==="Arc"||f==="Visor"),+(f==="Tail"),g==="front"?1:g==="rear"?-1:0]}}),o=new Float32Array(s*13),a=s<65535?new Uint16Array(i):new Uint32Array(i),l=0,c=0;for(let{vertices:h,deltas:d,props:f}of r){L_(d,a,c,l/13),c+=d.length;for(let g=0;g<h.length;g+=6){for(let x=0;x<6;x++)o[l++]=h[g+x]/12e3;for(let x=0;x<7;x++)o[l++]=f[x]}}n.setIndex(new rn(a,1));let u=new wr(o,13);for(let[h,d]of["position","normal","aCol","props","wheel"].entries())n.setAttribute(d,new Hs(u,h===4?1:3,h*3));return n.boundingSphere=new Zn(new Q(0,1,0),2.52),wl[t]=n,n}function z0(t,e,n=e?0:3){let i=new gn;t.add(i);let s=e?{value:Wn(ui[e])}:ur,r=un(`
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
 `,{},{livery:s,spill:{value:new Ke(0)},source:{value:new Q},brake:e?{value:0}:xd,distanceRolled:{value:0}},`
 vec3 pos=position,n=normal;
 loc=pos;vCol=aCol;fp=props;
 if(abs(wheel)>.5){
   vec2 axle=wheel>0.?vec2(.586,-1.24):vec2(.655,1.22);
   float a=-distanceRolled/axle.x;
   mat2 rot=mat2(cos(a),sin(a),-sin(a),cos(a));
   pos.yz=rot*(pos.yz-axle)+axle;n.yz=rot*n.yz;
 }
 wp=(modelMatrix*vec4(pos,1)).xyz;vn=mat3(modelMatrix)*n;
 `,"uniform float distanceRolled;attribute float wheel;attribute vec3 aCol;attribute vec3 props;varying vec3 vCol,fp,loc;"),o=jt(i,F_(n),r);o.userData.lod=c=>{o.geometry=F_(c)};let a=jt(i,new yi(3.2,5.3).rotateX(-Math.PI/2),un("void main(){float a=length((st-.5)*2.);gl_FragColor=vec4(.001,.003,.012,.94*(1.-smoothstep(.31,1.,a)));}",{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}));a.position.y=.036;let l=[];if(!wl.glow){let c=document.createElement("canvas");c.width=c.height=128;let u=c.getContext("2d"),h=u.createRadialGradient(64,64,0,64,64,64);for(let[d,f]of[[0,1],[.06,.68],[.18,.27],[.5,.064],[1,0]])h.addColorStop(d,"rgba(255,255,255,"+f+")");u.fillStyle=h,u.fillRect(0,0,128,128),wl.glow=new Kn(c)}for(let c of[-1,1]){let u=new Sr(new Gs({map:wl.glow,color:16721928,depthWrite:!1,transparent:!0,blending:kn}));u.position.set(c*.265,1.495,1.85),u.scale.set(1.52,.68,1),o.add(u),l.push(u)}return{group:i,body:o,shadow:a,lights:l}}function JC(t,e,n,i,s,r,o="#ff5524"){let a=document.createElement("canvas");a.width=1024,a.height=128;let l=a.getContext("2d");l.fillStyle="#080e1a",l.fillRect(0,0,1024,128),l.font="italic 1000 88px Arial",l.textAlign="center",l.fillStyle="#f9ffff",l.fillText(n,512,96,675);for(let d of[-1,1])for(let f=0;f<4;f++)l.fillStyle=f===3?"white":o,l.setTransform(1,0,-.35,1,51,0),l.fillRect(d<0?f*32:856+f*32,0,18,128);let c=new Kn(a);c.colorSpace=Tn,c.anisotropy=4;let u=jt(t,new yi(i,s),new Vs({map:c,side:Ji}));u.position.copy(Fa(e,0,r)),u.quaternion.setFromRotationMatrix(new It().makeBasis(e.r,e.u,e.f.clone().negate()));let h=u.clone();h.rotateY(Math.PI),t.add(h)}function H_(t){let e=new kt,n=new kt,i=new kt;for(let s=0;s<4;s++){let r=s*$t/4,o=new Q(Math.sin(r),0,-Math.cos(r)),a=new Q(Math.cos(r),0,Math.sin(r)),l=new Q(0,1,0),c={p:o.clone().multiplyScalar(156),f:o,r:a,u:l},u=(h,d,f=0)=>Fa(c,h,d,f);for(let h=0;h<3;h++){let d=8+14*h,f=1+7*h;n.quad(u(-156-d,f,d),u(156+d,f,d),u(168+d,f+6,d+12),u(-168-d,f+6,d+12),"#20315a",130+h*24,9),e.box(u(-156-d,f,d),u(156+d,f,d),1,1.3,Yo),e.box(u(-156-d,f+.68,d),u(156+d,f+.68,d),.7,.32,h%2?"#8766ff":qo)}for(let h=-8;h<=8;h++){let d=h*15,f=33+10*Math.cos(h*.76),g=h%4?"#9b69f5":B_;e.box(u(d,16,45),u(d*.93,f,38),3.7,2.4,Yo),e.box(u(d,16,43),u(d*.93,f,36),1.2,.7,g),h%2===0&&e.box(u(d*.93,f,38),u(d*.156,f+2,29),3.4,.74,qo)}i.quad(u(-156,.08),u(156,.08),u(156,5.6),u(-156,5.6),qo,312,5.6)}n.build(t,`
  vec2 q=st*vec2(2.,2.);
  float n=hash(floor(q));
  float point=1.-smoothstep(.07,.38,length(fract(q)-.5));
  vec3 c=mix(vec3(.39,.75,.98),vec3(1.,.51,.34),step(.74,n));
  gl_FragColor=vec4(mist(vCol*.41+c*step(.38,n)*point*(.75+.3*sin(time*4.+n*20.))),1.);`),i.build(t,`
  float k=fract((st.x-st.y*.5)*.24+time*.4);
  vec3 c=mix(vec3(.07,.14,.27),vec3(.21,.5,.75),step(.94,k)*.62+exp(-st.y));
  gl_FragColor=vec4(mist(c),1.);`);for(let s=0;s<4;s++){let r=s*$t/4,o=new Q(Math.sin(r),0,-Math.cos(r)),a=new Q(Math.cos(r),0,Math.sin(r)),l=new Q(0,1,0),c={p:o.clone().multiplyScalar(156),f:o,r:a,u:l},u=(h,d,f=0)=>Fa(c,h,d,f);for(let h of[0,2.8,5.6])e.box(u(-156,h),u(156,h),.3,.14,h===0?Ml:qo);for(let h=-156;h<=156;h+=8)e.box(u(h,0,.7),u(h,6,.7),.74,1,Yo),e.box(u(h,.1),u(h,5.6),.23,.23,Ml),h%32===0&&e.box(u(h,0,2.1),u(h,18,4),2,3,k0);JC(t,c,w("\u5206\u533A    /    0","ZONE    /    0")+(s+1),32,4,10)}e.build(t)}function G_(t){let e=jC(t,0),n=new kt;for(let i of[-1,1])n.box(new Q(12,.25,i*16),new Q(12,.25,-i*16),.32,.3,Yo),n.box(new Q(11.9,.45,i*16),new Q(11.9,.45,-i*16),.18,.06,qo);for(let i=-24;i<=24;i+=3)n.box(new Q(12,0,i),new Q(12,.62,i),.38,.21,k0),n.box(new Q(12,.58,i),new Q(12,.69,i),.38,.21,Ml);return n.build(t),e}function $C(){let t=document.createElement("canvas");t.width=t.height=1024;let e=t.getContext("2d"),n=new Path2D("M0 0H107L123 14V47L108 63H91L121 100H76L45 61H37V100H0V44H82L87 39V29L82 25H0ZM135 0H172V100H135ZM185 0H289V25H185ZM185 35H277V60H222V100H185ZM299 0H394V26H365V100H328V26H299Z");for(let s=0;s<4;s++)e.save(),e.translate(0,s*256),e.fillStyle="#061320",e.fillRect(0,0,1024,256),e.fillStyle="#426580",e.fillRect(10,12,1004,3),e.fillRect(10,241,1004,3),e.fillStyle="#aeedff",e.save(),e.transform(1.43,0,-.35,1.43,114,56),e.fill(n),e.fillStyle="#ff7528",e.fillRect(0,0,37,25),e.restore(),e.transform(1,0,-.24,1,32,0),e.fillStyle="#ff923e",e.fillRect(713,44,9,168),e.font="900 176px Arial",e.fillStyle="#ebfbff",e.fillText("0"+(s+1),760,190),e.restore();let i=new Kn(t);return i.anisotropy=4,i}var W_=`
 uniform float eventAge;
 uniform vec2 origin;
 float surge() {
   float sweep=dot(normalize(wp.xz),origin);
   return exp(-abs(sweep-cos(min(3.14,eventAge*2.9)))*8.)*(1.-smoothstep(.74,1.2,eventAge));
 }`,QC=W_+`
 void main(){
   // Filter the seats towards their mean brightness before they shrink
   // below one pixel. Rows of access aisles remain visible at distance.
   vec2 tile=st*vec2(.66,.65), id=floor(tile);
   float n=hash(id), block=hash(floor(tile/vec2(21.,8.)));
   float aisle=smoothstep(.02,.06,abs(fract(tile.x/32.)-.5));
   float row=.6+.4*smoothstep(.06,.32,fract(tile.y));
   vec2 center=vec2(.36+.28*n,.39+.22*hash(id.yx));
   float point=1.-smoothstep(.13,.41,length(fract(tile)-center));
   float glint=pow(.5+.5*cos(time*2.7+n*143.),9.);
   float lit=step(.16,n)*point*(.48+.92*n+.52*glint);
   float small=smoothstep(.46,1.17,max(fwidth(tile.x),fwidth(tile.y)));
   lit=mix(lit,.158+.025*cos(st.x*.25-time*2.)+.07*block,small);
   vec3 accent=arenaLight();
   vec3 tint=mix(vCol,accent,step(.44,block)*.65);
   tint=mix(tint,vec3(1.,.56,.23),step(.932,block));
   float cheer=.039*cos(st.x*.03-time*1.6)+surge()*.55;
   vec3 c=vec3(.012,.024,.036)+tint*(lit*mix(row,.89,small)*(.92+block*.54)+cheer)*aisle;
   c+=vec3(.19,.35,.47)*(1.-aisle)*.34;
   c+=accent*.077*exp(-abs(fract((st.y-1.)/31.)-.12)*11.);
   gl_FragColor=vec4(mix(c,mist(c),.66),1.);
 }`;function X_(t,e,n,i,s){let r=new kt,o=new kt,a=new kt,l=new kt,c=new kt,u=new kt,h="#07141f",d="#233748",f="#92ddff",g="#d8f6ff",x=384,m=ln/x,p=(R,k,L=0)=>{let F=e(R,k,24),V=Math.hypot(F.x,F.z),D=1+L*(754/V-1);return F.x*=D,F.z*=D,F},v=R=>144+26*Math.pow(.5+.5*Math.cos(Math.PI*8*(R+Rr/2)/ln),3);for(let R=0;R<x;R++){let k=R*m+s,L=k+m,F=(D,I,C,O,H,J=n)=>J.box(p(k,D,I),p(L,D,I),C,O,H);for(let D=0;D<3;D++){let I=32+D*31,C=D*.29;r.quad(p(k,I,C),p(L,I,C),p(L,I+22,C+.27),p(k,I+22,C+.27),D===1?"#73caff":"#aedfff",m,22,R*m,I),u.quad(p(k,I+22,C+.27),p(L,I+22,C+.27),p(L,I+31,C+.29),p(k,I+31,C+.29),h,1,1,R,D),F(I+23,C+.25,4,3,d),F(I+24,C+.23,1,1.1,D===0&&R%32<7?"#ff8b38":f,i),F(I+29,C+.26,1,1.4,R%8===7?h:g,i),R%4===0&&(n.box(p(k,I,C),p(k,I+23,C+.27),2.1,2.1,h),i.box(p(k,I+1,C),p(k,I+23,C+.27),.55,.56,"#72b0ce"))}o.quad(p(k,125,.87),p(L,125,.87),p(L,v(L)+2,1),p(k,v(k)+2,1),d,m,25);let V=(D,I,C)=>p(D,v(D)+I,C);if(o.quad(V(k,0,1),V(L,0,1),V(L,7,-.02),V(k,7,-.02),h,m,110),o.quad(V(k,7,-.02),V(L,7,-.02),V(L,17,.03),V(k,17,.03),d,m,10),n.box(V(k,7,-.02),V(L,7,-.02),3,3,h),i.box(V(k,6,-.03),V(L,6,-.03),1.2,1.4,f),i.box(V(k,16,.014),V(L,16,.014),1,.8,g),R%16===8){for(let I of[-1,1]){let C=k+21*I;n.box(p(k,39,.045),V(C,4,.65),10,9,h),i.box(p(k,40,-.035),V(C,4,.51),1.5,1.5,f),n.box(V(C,1,.73),V(k,6,-.01),6,5,d)}n.box(V(k-25,3,0),V(k+25,3,0),8,5,h);for(let I=-5;I<=5;I++){let C=k+I*4.4;i.box(V(C-1.82,2,-.035),V(C+1.82,2,-.035),2.2,3.8,g)}let D=(I,C)=>e(k+I,v(k)+C,1);a.quad(D(-72,-60),D(72,-60),D(72,64),D(-72,64),g),c.quad(D(-69,-118),D(69,-118),D(69,3),D(-69,3),g)}if(R%96===0){let D=(C,O)=>p(k+C,O,.17),I=R/96;l.quad(D(-57,55),D(57,55),D(57,94),D(-57,94),g,1,1,0,3-I);for(let C of[-58,58])n.box(D(C,59),D(C,95),4,3,h),i.box(D(C,63),D(C,91),1.6,1.6,"#ff8a40");for(let C of[54,95])n.box(D(-59,C),D(59,C),4,2,h)}}let _={value:2},y={value:new Je(1,0)},M={value:ui.map(()=>new Ke)},A={value:0};jt(t,r.geometry(!1),un(QC,{side:Dt},{eventAge:_,origin:y},"vCol=aCol;","attribute vec3 aCol;varying vec3 vCol;"));let E=jt(t,u.geometry(!1),un(W_+`
    void main(){
      float y=fract(st.y), tier=floor(st.y);
      float pulse=fract(st.x/32.-time*.081+.33*tier);
      float packet=smoothstep(.61,.97,pulse)*step(.11,fract(st.x*2.));
      float light=1.-smoothstep(.075,.19,abs(y-.52));
      vec3 tone=tier==1.?arenaLight():vec3(.45,.81,1.);
      vec3 color=mix(tone,vec3(.88,.97,1.),packet*.69);
      vec3 c=vec3(.011,.026,.046)+color*light*(.42+.88*packet+surge());
      c+=tone*(.24*exp(-abs(y-.52)*4.)+.36*(1.-smoothstep(.02,.095,abs(y-.855))));
      c+=tone*.26*step(.48,fract(st.x*.125))*(1.-smoothstep(.02,.09,abs(y-.2)));
      gl_FragColor=vec4(mix(c,mist(c),.66),1.);
    }`,{side:Dt},{eventAge:_,origin:y})),b=jt(t,l.geometry(!1),un(`
    uniform sampler2D atlas;
    uniform vec3 riders[${ui.length}];
    uniform float total;
    void main(){
      float y=fract(st.y);
      float row=(floor(st.y)+clamp((y-.14)/.86,.006,.994))*.25;
      vec3 c=texture2D(atlas,vec2(st.x,row)).rgb;
      float scan=.98+.062*sin(st.y*556.-time*2.)*(1.-smoothstep(.0012,.006,fwidth(st.y)));
      vec3 col=mix(c*scan,mist(c*scan),.42);
      if(y<.14){
        float slot=clamp(st.x*total,0.,total-.001);
        float on=step(.055,fract(slot))*step(fract(slot),.945)*step(abs(y-.067),.042);
        col=vec3(.012,.035,.052)+on*riders[int(slot)];
      }
      gl_FragColor=vec4(col,1.);
    }`,{side:Dt},{atlas:{value:$C()},riders:M,total:A}));o.build(t,`
    float panel=step(.93,fract(st.x*.43))*(1.-smoothstep(.48,1.24,fwidth(st.x)*.43));
    float rib=step(.85,fract(st.y*.25))*(1.-smoothstep(.5,1.2,fwidth(st.y)*.25));
    float strip=exp(-abs(st.y-29.)*1.6)+.37*exp(-abs(st.y-7.)*1.2);
    vec3 c=vCol*(.62+.23*rib-.24*panel)+vec3(.23,.52,.7)*strip;
    gl_FragColor=vec4(mist(c),1.);`);let T=c.build(t,`
    float v=st.y,x=abs(st.x-.5)*2.;
    float width=1.-.7*v;
    float beam=1.-smoothstep(width*.18,width,x);
    float fan=.65+.35*pow(abs(cos(x/width*11.)),2.);
    float alpha=.34*v*v*beam*fan*exp(-distance(wp,cameraPosition)*.00078);
    gl_FragColor=vec4(mix(vec3(.54,.79,1.),arenaLight(),.35),alpha);`),S=a.build(t,`
    vec2 d=abs(st-.5)*2.;
    float a=exp(-length(d)*4.3)+.63*exp(-d.y*20.-d.x*3.1);
    a*=1.-smoothstep(.72,1.,max(d.x,d.y));
    gl_FragColor=vec4(mix(vec3(.64,.86,1.),arenaLight(),.3),a*1.24*exp(-distance(wp,cameraPosition)*.00068));`);for(let R of[E,b,S])R.layers.enable(Sl);for(let R of[T,S])Object.assign(R.material,{transparent:!0,depthWrite:!1,blending:kn,forceSinglePass:!0});return R=>{A.value=R.bikes.length,_.value=2;for(let k of R.bikes){let L=M.value[k.i];k.alive?L.copy(Wr(k)):L.setRGB(.05,.074,.09),!(k.deadAt==null||R.time-k.deadAt>=_.value)&&(_.value=R.time-k.deadAt,y.value.set(k.x,k.z).normalize())}}}var jo=class{constructor(){qn(this,"positions",[]);qn(this,"directions",[]);qn(this,"sizes",[]);qn(this,"colors",[]);qn(this,"indices",[])}box(e,n,i,s,r){let o=new Q().subVectors(n,e).normalize(),a=Wn(r),l=this.positions.length/3;for(let c of[e,n])for(let u of[-1,1])this.positions.push(c.x,c.y,c.z),this.directions.push(o.x,o.y,o.z),this.sizes.push(u*i*.5,s*.5),this.colors.push(a.r,a.g,a.b);this.indices.push(l,l+1,l+2,l+2,l+1,l+3)}quad(e,n,i,s,r){this.box(e.clone().lerp(s,.5),n.clone().lerp(i,.5),.025,e.distanceTo(s),r)}build(e,n){let i=new Lt;for(let[a,l,c]of[["position",this.positions,3],["normal",this.directions,3],["aCol",this.colors,3],["uv",this.sizes,2]])i.setAttribute(a,new Mt(l,c));i.setIndex(this.indices);let s={value:1},r=un(`void main(){
        ${n}
        float edge=abs(coverage.x);
        float radius=coverage.y;
        float alpha=clamp(radius+.55-edge,0.,1.)-clamp(.55-radius-edge,0.,1.);
        gl_FragColor.a=alpha;
      }`,{transparent:!0,side:Dt,depthWrite:!1,forceSinglePass:!0},{rasterHeight:s},`
       vCol=aCol;
       vec3 ray=cameraPosition-wp;
       vec3 wing=cross(ray,vn);
       wing*=inversesqrt(max(dot(wing,wing),.000001));
       vec3 right=abs(vn.y)>.999 ? vec3(1.,0.,0.) : normalize(vec3(-vn.z,0.,vn.x));
       float side=abs(dot(wing,right));
       float radius=abs(uv.x)*side+uv.y*sqrt(max(0.,1.-side*side));
       float depth=max(.01,-(viewMatrix*vec4(wp,1.)).z);
       float px=2.*depth/(projectionMatrix[1][1]*rasterHeight);
       // As a luminous rail becomes sub-pixel, retain a small fraction
       // of a pixel of energy. Fade it away for end-on and very distant rays.
       float gain=smoothstep(.018,.19,radius)*(.22+.03*side);
       radius=max(radius,px*gain*(1.-smoothstep(600.,1150.,depth)));
       float width=radius+.7*px;
       wp+=wing*sign(uv.x)*width;
       coverage=vec2(sign(uv.x)*width,radius)/px;
      `,"attribute vec3 aCol;varying vec3 vCol; varying vec2 coverage; uniform float rasterHeight;"),o=jt(e,i,r);return o.renderOrder=-2,o.onBeforeRender=a=>{s.value=a.getRenderTarget()?.height||a.domElement.height},o}};function vd(){let t=[];function e(i,s,r,o,a,l){t.push({frame:i,text:s,w:r,h:o,y:a,color:l})}function n(i){if(!t.length)return;let s=4,r=Math.ceil(t.length/s),o=document.createElement("canvas"),a=new kt;o.width=s*512,o.height=r*88;let l=o.getContext("2d");l.fillStyle="#081527",l.fillRect(0,0,o.width,o.height);for(let[u,{frame:h,text:d,w:f,h:g,y:x,color:m}]of t.entries()){let p=u%s*512,v=Math.floor(u/s)*88;l.save(),l.translate(p+256,v+44);let _=l.createLinearGradient(0,-32,0,32);_.addColorStop(0,"#1c3548"),_.addColorStop(.52,"#081524"),_.addColorStop(1,"#0e2032"),l.fillStyle=_,l.fillRect(-240,-32,480,64),l.fillStyle=m,l.fillRect(-240,28,480,4),l.fillRect(-240,-32,480,2);for(let y of[-1,1]){l.save(),l.scale(y,1),l.transform(1,0,-.36,1,0,0);for(let M=0;M<3;M++)l.fillStyle=M===0?"#defff8":m,l.fillRect(181+M*17,-28,M===0?6:11,55);l.restore()}l.font='italic 900 43px Arial, "PingFang SC", sans-serif',l.textAlign="center",l.fillStyle="#f2fcff",l.fillText(d,0,14,330),l.restore();for(let y of[-1,1]){let M=(A,E)=>Fa(h,y*A*f,x+E*g);a.quad(M(-.5,-.5),M(.5,-.5),M(.5,.5),M(-.5,.5),m,480/o.width,64/o.height,(p+16)/o.width,1-(v+76)/o.height)}}let c=new Kn(o);c.anisotropy=4,jt(i,a.geometry(!1),un(`
      uniform sampler2D signs;
      void main(){
        if(wp.y>filmY)discard;
        vec3 col=texture2D(signs,st).rgb;
        gl_FragColor=vec4(mix(col,mist(col),.52),1.);
      }`,{},{signs:{value:c}}))}return{add:e,build:n}}var eR=`
uniform sampler2D finish;
float band(float x,float r){
  float aa=max(fwidth(x)*.55,.002);
  return (1.-smoothstep(max(0.,r-aa),r+aa,abs(x)))*min(1.,r/aa);
}
float repeatBand(float x,float span,float r){
  float footprint=fwidth(x), aa=max(footprint*.55,.002);
  float d=abs(fract(x/span+.5)-.5)*span;
  return (1.-smoothstep(max(0.,r-aa),r+aa,d))*min(1.,r/aa)*(1.-smoothstep(span*.32,span,footprint));
}
void main(){
  float s=st.x*(3520./${ln.toFixed(5)}),h=st.y;
  vec3 eye=normalize(cameraPosition-wp);
  float facing=abs(dot(eye,normalize(vn)));
  float sheen=pow(max(0.,1.-facing),3.);
  vec3 ice=mix(vec3(.43,.81,1.),arenaLight(),.29);
  vec3 amber=vec3(1.,.43,.1);
  // One continuous colour wave round the loop: steel blue at the middle of
  // each bend, ice blue on the straights, with no hard boundary.
  float bend=pow(.5+.5*cos(6.2831853*(s-772.5)/880.),3.);
  vec3 accent=mix(ice,vec3(.35,.61,1.),bend);
  vec3 tile=texture2D(finish,vec2(s/8.,h*.5)).rgb;
  float grit=.55*tile.r+.45*tile.g;
  float seam=repeatBand(s+.25*h,8.,.028)+repeatBand(h,2.,.018);
  float plate=hash(floor(vec2((s+.25*h)/8.,h*.5)));
  vec3 r=reflect(-eye,normalize(vn));
  float spec=exp(-abs(r.y-.13)*12.)*(.46+.33*cos(12.*r.x+7.*r.z)+.21*plate);
  vec3 col=vec3(.018,.034,.052)+vec3(.042,.065,.08)*(.34*grit+plate*.37+sheen);
  col+=accent*(.085*(tile.b-.5)+.165*seam+.04*exp(-abs(h-10.))+.086*sheen+.32*spec);
  float track=abs(h-14.2);
  float lane=abs(track-4.1);
  float flash=.44+.56*smoothstep(.57,.98,cos(6.28318*s/40.));
  col+=accent*(.34*exp(-1.05*lane)+.91*band(lane,.144)+.52*band(lane-.42,.047));
  col+=vec3(.8,1.,1.)*.56*band(lane,.063);
  col+=accent*step(.52,fract(s*.125))*band(track-1.98,.034)*.41;
  col+=accent*.64*repeatBand(s,20.,.11)*band(lane-.87,.31);
  col+=accent*repeatBand(s,2.,.06)*band(lane-.9,.195)*.42;
  col+=accent*band(track,.07)*step(.82,fract(s/20.))*.35;
  float upArrow=repeatBand(h+.66*abs(mod(s,10.)-5.)-6.5,24.,.25)*band(mod(s,10.)-5.,3.4);
  col+=accent*(.43+.32*flash)*upArrow;
  col+=ice*.35*band(h-1.67,.07)*step(.38,fract(s*.05));
  col+=amber*(.27*exp(-abs(h-.5))+.86*band(h-.54,.082)+.55*band(h-.94,.025));
  col+=amber*band(h-21.4,.53)*step(.58,fract((s+h)*.5))*.66;
  col+=ice*(.8*band(h-22.8,.17)+.18*exp(-abs(h-22.8)));
  col+=vec3(.76,.97,1.)*band(h-23.9,.13)*(.53+.45*step(.35,fract(s*.125)));
  col+=paint*(.71*exp(-.81*distance(player,wp)));
  gl_FragColor=vec4(mist(col),1.);
}`,tR=t=>{let e=t*3520/ln,n=(.5+.5*Math.cos(2*Math.PI*(e-772.5)/880))**3;return"#"+new Ke("#79dfff").lerp(new Ke("#679eff"),n).getHexString()};function q_(t){let e=[],n=[],i=[],s=[],r=[];for(let y=0;y<4;y++){r.push(y*Hn);for(let M=0;M<100;M++)r.push(y*Hn+2*Rt+M*Rr/100)}r.push(ln);let o=Array.from({length:17},(y,M)=>M*Ir/16);o.push(Ir+oh-ut);let a=o.length;for(let y=0;y<r.length;y++){let M=wt(r[y]);for(let A=0;A<a;A++){let E=av(r[y],o[A]),b=Math.min(o[A],Ir)/ut;n.push(M.dx*Math.sin(b),Math.cos(b),M.dz*Math.sin(b)),e.push(E.x,E.y,E.z),i.push(r[y],o[A]);let T=y*a+A;y&&A&&s.push(T-a-1,T-a,T-1,T-1,T-a,T)}}let l=new Lt;l.setAttribute("position",new Mt(e,3)),l.setAttribute("uv",new Mt(i,2)),l.setAttribute("normal",new Mt(n,3)),l.setIndex(s),jt(t,l,un(eR,{side:Dt},{finish:{value:md()}}));let c=new kt,u=new jo,h=new kt,d=(y,M,A=0)=>{let E=wt(y);return new Q(E.x-E.dx*A,M,E.z-E.dz*A)},f="#0b192c",g="#4ff1ff",x="#ff6630",m="#bffaff";for(let y=0;y<384;y++){let M=y*ln/384,A=(y+1)*ln/384,E=tR((M+A)/2);c.box(d(M,20.36,1),d(A,20.36,1),2.1,.79,f),u.box(d(M,20.13),d(A,20.13),.18,.19,E);for(let b=0;b<2;b++){let T=3+b*11,S=20.1+b*6;h.quad(d(M,S,T),d(A,S,T),d(A,S+5,T+10),d(M,S+5,T+10),E,7,5),c.quad(d(M,S+5,T+10),d(A,S+5,T+10),d(A,S+6,T+10),d(M,S+6,T+10),f),u.box(d(M,S+5.25,T+10),d(A,S+5.25,T+10),.3,.23,y%8===0?m:E)}if(y%4===0&&(c.box(d(M,20,2),d(M,32.4,24),1.2,.53,f),u.box(d(M,20.5,2),d(M,32.9,24),.2,.14,y%16?E:x)),y%16===0){c.box(d(M,29,25),d(M,39,14),1.9,1.3,f),c.box(d(M-11,39,14),d(M+11,39,14),2.6,.89,f);for(let b=-2;b<3;b++)u.box(d(M-1.7+b*4,38.52,13),d(M+1.7+b*4,38.52,13),.53,.39,m)}}let p=vd(),v=2*Rt+Rr*.5;for(let y=0;y<4;y++){let M=y*Hn+v,A=wt(M);p.add({p:d(M,0,8),u:new Q(0,1,0),r:new Q(A.dz,0,-A.dx),f:new Q(-A.dx,0,-A.dz)},w("\u5F2F\u9053   /   0","ARC   /   0")+(y+1),32,4,26.8,y%2?x:g)}p.build(t);let _=X_(t,d,c,u,v);return c.build(t,`
    vec3 n=normalize(vn),eye=normalize(cameraPosition-wp);
    float rim=pow(1.-abs(dot(eye,n)),3.);
    float spec=exp(-abs(reflect(-eye,n).y-.18)*15.);
    gl_FragColor=vec4(mist(vCol*.67+vec3(.11,.2,.26)*(.42*rim+.58*spec)),1.);`),u.build(t,"gl_FragColor=vec4(mist(vCol*1.4),1.);"),h.build(t,`
   vec2 tile=st*vec2(1.7,1.5);
   float n=hash(floor(tile)+floor(wp.xz*.08));
   float dots=step(.49,n)*(1.-smoothstep(.26,.42,length(fract(tile)-.5)));
   float small=smoothstep(.48,1.14,length(fwidth(tile)));
   vec3 tint=mix(vCol,vec3(1.,.63,.32),step(.94,n)*(1.-small));
   dots=mix(dots,.152,small);
   gl_FragColor=vec4(mist(vec3(.016,.04,.058)+tint*dots*(.71+.18*sin(time*2.+n*28.)*(1.-small))),1.);
 `),_}var Xr=156;var nR="#1b3555",Y_="#82faff";var iR="#ff9f3c";function j_(t){let e=new kt,n=new kt;for(let i=0;i<4;i++){let s=i*Math.PI/2,r=Math.cos(s),o=Math.sin(s),a=(l,c,u=0)=>new Q(r*(Xr+u)+o*l,c,o*(Xr+u)-r*l);e.quad(a(-Xr,0,-.1),a(Xr,0,-.1),a(Xr,13,-.1),a(-Xr,13,-.1),nR,312,13);for(let l of[.1,1.15,8.5,12.85])n.box(a(-Xr,l,-.14),a(Xr,l,-.14),.12,.14,l===8.5?Y_:iR);for(let l=-144;l<=144;l+=12)n.box(a(l,11.86,-.15),a(l+5.9,11.86,-.15),.13,.14,Y_)}e.build(t,`
   vec2 f=abs(fract(st*vec2(.16667,.5))-.5);
   vec3 c=vec3(.017,.041,.087)+vCol*(.12+step(.48,max(f.x,f.y))*.55);
   float y=abs(st.y-5.);float stripes=step(.73,fract((st.x-y*.86)/6.0))*step(y,2.4);
   float energy=exp(-abs(fract(st.x*.024-time*.6)-.5)*7.);
   c+=vec3(.16,.88,.97)*stripes*(.28+energy*.68);
   c+=vec3(1.,.32,.04)*step(.84,fract(st.x*.62+st.y*.62))*step(9.2,st.y)*step(st.y,10.);
   c+=vec3(.16,.74,.92)*.26*exp(-abs(st.y-1.6));
   gl_FragColor=vec4(mist(c),1.);`),n.build(t,"gl_FragColor=vec4(mist(vCol*1.35),1.);")}function Z_(t){let e=[],n=new Q(0,0,1),i=0,s=new yi(2,2);for(let r=0;r<14;r++){let o=new xn({transparent:!0,blending:kn,side:Dt,depthWrite:!1,uniforms:{phase:{value:0},ink:{value:new Ke}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform vec3 ink;uniform float phase;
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
    }`}),a=new on(s,o);a.renderOrder=10,a.visible=!1,a.frustumCulled=!1,t.add(a),e.push(a)}return{fire(r,o,a){if(!r.spark)return;let l=e[i++%e.length],c=r.impactDir||r.r;l.position.copy(r.spark).addScaledVector(c,.075),l.quaternion.setFromUnitVectors(n,c),l.scale.setScalar(o>80?6.2:o>=30?3.7:1.55),l.duration=o>80?.57:o>=30?.37:.25,l.visible=!0,l.material.uniforms.phase.value=.001,l.material.uniforms.ink.value.copy(a)},update(r){for(let o of e)if(o.visible){let a=o.material.uniforms.phase;a.value+=r/o.duration,a.value>=1&&(o.visible=!1)}},reset(){for(let r of e)r.visible=!1}}}function sR(t){let e=new Lt;function n(c,u){let h=new rn(new Float32Array(ui.length*u),u).setUsage(vo);return e.setAttribute(c,h),h}let i=n("position",3),s=n("heading",3),r=n("dye",4),o={value:24},a=new xn({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{size:o},vertexShader:`
      attribute vec3 heading;
      attribute vec4 dye;
      uniform float size;
      varying vec4 paint;
      varying vec2 dir;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        vec3 h=mat3(modelViewMatrix)*heading;
        vec2 d=h.xy*p.z-p.xy*h.z;
        dir=length(d)>.0001?normalize(d*vec2(-1.,1.)):vec2(0.,-1.);
        gl_Position=projectionMatrix*p;
        gl_PointSize=size*(1.+dye.a*.56);
        paint=dye;
      }`,fragmentShader:`
      varying vec4 paint;
      varying vec2 dir;
      void main(){
        vec2 p=gl_PointCoord*2.-1.;
        float x=abs(dot(p,vec2(dir.y,-dir.x))),y=dot(p,dir);
        float dist=max(.88*x+.48*(y-.74),-.34-.4*x-y);
        float aa=clamp(.65*fwidth(dist),.02,.089);
        vec3 ink=mix(paint.rgb,vec3(1.),.13+.24*smoothstep(-.19,.67,y));
        ink=mix(ink,vec3(1.),paint.a*smoothstep(-.155,-.077,dist));
        vec3 c=mix(ink,vec3(.008,.025,.052),smoothstep(-aa,aa,dist));
        gl_FragColor=vec4(c,1.-smoothstep(.1-aa,.1+aa,dist));
      }`}),l=new Jl(e,a);return l.frustumCulled=!1,l.renderOrder=17,l.visible=!1,t.add(l),(c,u)=>{if(l.visible=!!c.overview,!l.visible)return;o.value=Math.min(36,Math.max(17,u*.026));let h=0;function d(f){if(!f.alive)return;let g=Wr(f);i.setXYZ(h,f.p.x,f.p.y+1,f.p.z),s.setXYZ(h,f.f.x,f.f.y,f.f.z),r.setXYZW(h,g.r,g.g,g.b,+(f===c.focus)),h++}for(let f of c.bikes)f!==c.focus&&d(f);d(c.focus),e.setDrawRange(0,h),i.needsUpdate=s.needsUpdate=r.needsUpdate=!0}}function K_(t){let e=sR(t),n=document.createElement("canvas");n.width=128,n.height=64;let i=n.getContext("2d");i.shadowColor="#ff9633",i.shadowBlur=6,i.fillStyle="#ffdc78";for(let l of[0,1])i.beginPath(),i.moveTo(29,9+16*l),i.lineTo(64,21+16*l),i.lineTo(99,9+16*l),i.lineTo(99,20+16*l),i.lineTo(64,34+16*l),i.lineTo(29,20+16*l),i.fill();let s=new Kn(n);s.colorSpace=Tn;let r=Array.from({length:3},()=>{let l=new Sr(new Gs({map:s,depthWrite:!1,transparent:!0}));return l.visible=!1,t.add(l),l.renderOrder=6,l}),[o,a]=["#c4ff63","#52fff2"].map(l=>{let c=document.createElement("canvas");c.width=c.height=96;let u=c.getContext("2d");u.lineWidth=7,u.lineJoin="round",u.strokeStyle="#071529",u.fillStyle=l,u.beginPath(),u.moveTo(11,14),u.lineTo(85,14),u.lineTo(48,77),u.closePath(),u.stroke(),u.fill();let h=new Kn(c);h.colorSpace=Tn;let d=new Sr(new Gs({map:h,transparent:!0,depthWrite:!1,depthTest:!1}));return d.renderOrder=18,t.add(d),d});return(l,c=900)=>{e(l,c);let u=es(l);if(a.visible=!!u,u){let f=l.overview?d(l.eyeHeight||86):Math.max(1.3,u.p.distanceTo(l.me.p)*.038);a.scale.setScalar(f),a.position.copy(u.p),l.overview?a.position.z-=f:a.position.y+=2.8+f*.65}let h=l.focus.squad?.runner;if(o.visible=!!(l.overview&&h?.alive&&h!==l.focus&&h.shortcut),o.visible){let f=d(l.eyeHeight||86);o.scale.setScalar(f),o.position.copy(h.p),o.position.y+=1,o.position.z-=f*1.15}function d(f){return Math.max(2.4,Math.min(18,f*.036))}for(let f=0;f<r.length;f++){let g=r[f],x=l.elites?.[f];if(g.visible=!!(!l.overview&&x?.alive&&x!==l.focus&&x!==u),!g.visible)continue;let m=x.p.distanceTo(l.focus.p),p=Math.min(8,1.65+m*.065);g.position.copy(x.p).addScaledVector(x.u,2.78+p*.16),g.scale.set(p,.5*p,1),g.material.opacity=Math.max(.15,Math.min(1,1.8-m/132))}}}function J_(t){let e=Z_(t),n=920,i=new Kl(new ic(1),new Vs({transparent:!0,blending:kn,depthWrite:!1}),n);i.frustumCulled=!1,i.count=0,i.renderOrder=8,t.add(i);let s=new Bn,r=new Ke,o=new Q(0,0,1),a=new Q,l=[];function c(h,d){let f=d>80,g=h.team?Wn(h.dye):ur.value;e.fire(h,d,g);for(let x=0;x<d*(f?2:1);x++){let m=Math.random()>.4,p=h.spark?h.spark.clone():h.p.clone().addScaledVector(h.u,.9);f&&!h.spark&&p.addScaledVector(h.f,(Math.random()-.5)*2.85).addScaledVector(h.u,Math.random()-.55);let v=new Q(Math.random()-.5,Math.random()-(f?.38:.05),Math.random()-.5);v.multiplyScalar((f?38:14)*(.25+.75*Math.random())).addScaledVector(h.f,Math.min(4,h.speed*.13)),h.impactDir&&v.addScaledVector(h.impactDir,Math.random()*(f?20:8)),d<26&&v.addScaledVector(h.f,-h.speed*(.22+.48*Math.random()));let _=(.6+Math.random())*(f?1:.4),y=(f?.32:.12)+Math.random()*(f?.68:.22);l.push({p,v,life:y,time:y,paint:Math.random()>.68?new Ke(1,.72,.28):g.clone(),size:_,line:m,j:x})}}function u(h){e.update(h),l=l.filter(d=>d.life>0).slice(-n),i.count=l.length;for(let d=0;d<l.length;d++){let f=l[d],g=ee(f.life*3,0,1),x=f.time-f.life;f.p.addScaledVector(f.v,h),f.v.y-=h*18,f.v.multiplyScalar(Math.exp(-h*1.25)),f.life-=h,s.position.copy(f.p),f.line?(s.quaternion.setFromUnitVectors(o,a.copy(f.v).normalize()),s.scale.set(.023,.018,.025*f.v.length()+.045)):(s.rotation.set(f.j+x*9,.74*f.j+x*17,f.j),s.scale.set(.086,.048,.155)),s.scale.multiplyScalar(f.size*g),s.updateMatrix(),i.setMatrixAt(d,s.matrix),r.copy(f.paint).lerp(new Ke(1,.85,.58),Math.exp(-x*17)).multiplyScalar(g),i.setColorAt(d,r)}l.length&&(i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0)}return{draw:u,burst:c,reset(){e.reset(),l=[],i.count=0}}}var rR=ft*ni(0),oR=ft*(ni(1)-ni(0));function $_(t){if(t>=5)return ft;let e=rR+oR*t+.087*(1-Math.exp(-t*1.38)),n=.52,i=Math.max(0,n-Math.abs(e-ft));return Math.min(e,ft)-i*i/(4*n)}var aR=`
 uniform vec3 neon,impactPoint,focusPos,heading;
 uniform float force,ripple,headD,tailD,owner;
 const float kind = float(PASS);
 uniform sampler2D background;
 uniform highp sampler2D zMap;
 uniform vec2 pixel;
 uniform vec4 projection;
 uniform float refractGlass;
 uniform bool fineRays;
 float depthAt(vec2 uv){
   return projection.w/(texture2D(zMap,uv).r*2.-1.+projection.z);
 }
 // Test the reflected ray only in the neighbourhood of the wall. Anything
 // beyond that distance is supplied by the soft sky and rim highlights.
 vec4 glint(vec3 origin,vec3 dir) {
   float t0=0.;
   for(int i=1;i<=13;i++) {
     if(!fineRays && i>9)break;
     // Both presets reach the same neighbourhood. Only ray spacing changes.
     float t=float(i)*(fineRays ? .16+.064*float(i) : .173+.14*float(i));
     vec3 q=origin+dir*t;
     if(q.z>-.22)break;
     vec2 uv=.5-.5*q.xy*projection.xy/q.z;
     if(any(greaterThan(abs(uv-.5),vec2(.5))))break;
     float gap=-q.z-depthAt(uv);
     if(gap>0.) {
       if(gap>(fineRays?2.7:3.1))break;
       vec3 hit=vec3(uv,gap);
       for(int j=0;j<4;j++) {
         float mid=.5*(t+t0);
         q=origin+dir*mid;
         uv=.5-.5*q.xy*projection.xy/q.z;
         gap=-q.z-depthAt(uv);
         if(gap>0.){ t=mid; hit=vec3(uv,gap); }else t0=mid;
       }
       uv=hit.xy;
       float ok=(1.-smoothstep(.1,.45,hit.z))*(1.-smoothstep(8.,13.,t));
       ok*=1.-smoothstep(.4,.5,max(abs(uv.x-.5),abs(uv.y-.5)));
       return vec4(texture2D(background,uv).rgb,ok);
     }
     t0=t;
   }
   return vec4(0.);
 }
 // Coloured glass carries the team hue. The emitter has a hotter, narrower
 // spectrum, biased toward gold for orange and ice-white for cyan.
 vec3 lamp(vec3 c){
   float warm=smoothstep(.32,.68,c.r-c.b)*smoothstep(.04,.44,c.r-c.g);
   float ice=smoothstep(.31,.77,c.b-c.r)*smoothstep(.54,.91,c.g);
   c=mix(c,vec3(1.,.51,.06),.66*warm);
   return mix(c,vec3(.42,.98,1.),.93*ice);
 }
 float line(float d,float w,float aa){
   return 1.-smoothstep(w-aa,w+aa,d);
 }
 void main(){
   float s=st.x,h=st.y,d=distance(wp,cameraPosition);
   if(mapScale>0.){
     gl_FragColor=vec4(lamp(neon)*(.9+.15*owner),.98);
     return;
   }
   float end=max(0.,headD-s),start=max(0.,s-tailD);
   float fade=(.45+.55*smoothstep(0.,1.7,start))*smoothstep(.78,2.,d);
   fade*=1.-smoothstep(filmY-1.,filmY+1.,wp.y);
   vec3 eye=cameraPosition-focusPos;
   float behind=dot(eye,-heading);
   float offset=length(eye+heading*behind);
   float chase=owner*smoothstep(1.,3.,behind)*(1.-smoothstep(.83,1.42,offset/max(1.,behind)));
   float along=dot((wp-focusPos).xz,eye.xz)/max(1.,dot(eye.xz,eye.xz));
   float below=eye.y*along-(wp.y-focusPos.y);
   float clear=max(smoothstep(behind-1.5,behind+2.,end),smoothstep(.85,2.4,below)*.84);
   float beside=length((wp-focusPos).xz-eye.xz*along);
   clear=max(clear,smoothstep(.33,1.08,beside/max(.32,1.-along)));
   fade*=mix(1.,kind>1.5?.6:.026+.974*clear,chase);
   vec3 light=lamp(neon);
   if(kind>.5){
     float a=abs(h);
     float energy=kind>1.5
       ? (.57*exp(-a*11.)+.084*exp(-a*2.7))*(.38+.62*smoothstep(0.,.8,end))
       : (.37*exp(-a*7.1)+.068*exp(-a*2.1));
     gl_FragColor=vec4(light,energy*(1.-a)*fade);
     return;
   }

   float y=clamp(h/max(.001,rise),0.,1.);
   float top=1.-y;
   float px=min(.45,fwidth(y));

   float farView = smoothstep(14.,70.,d);
   vec3 ray=(wp-cameraPosition)/max(d,.001);
   vec3 n=vn*inversesqrt(max(.00001,dot(vn,vn)));
   float ndv=min(1.,abs(dot(n,ray)));
   // Fade the narrow top cap into the edge towards a side view.
   if(h>rise*1.5)fade*=1.-smoothstep(.06,.68,ndv);
   else if(refractGlass<.5 && px>.0001)fade*=.64+.36*smoothstep(0.,px*.92,top);
   if(fade<.035)discard;
   float fres=pow(1.-ndv,3.);
   float close=1.-smoothstep(18.,58.,d);
   float wake=exp(-end*.1);
   // Slowly varying surface slope. Warped, continuous highlights stretch
   // along the direction of travel while the trail stays fixed to the track.
   vec2 f=vec2(s*.18+time*.55,h*1.56);
   float a=noise(f)-.5;
   vec3 specN=n;
   float caustic=0.;
   if(close>0.){
     float b=noise(f*1.64+vec2(4.79+a*.8,-time*.27))-.5;
     vec2 u=f*vec2(1.7,1.9)+vec2(b*1.42,a*.93);
     float c=noise(u+vec2(1.1,time*.3))-.5;
     vec2 slope=vec2(.42*a+.22*b,.72*b+.33*c);
     specN=normalize(n+vec3(n.z*slope.x,slope.y,-n.x*slope.x)*(.046+.227*wake)*close);
     caustic=smoothstep(.12,.32,b*.7+c*.23)*wake*close;
   }
   vec3 r=reflect(ray,specN);
   float incidence=abs(r.y);
   // Broaden the stadium reflections where the sheet is still settling.
   float horizon=exp(-incidence*8.);
   float source=exp(-abs(incidence-.145)*38.)*(.46+.54*pow(abs(r.x),4.));
   float sheen=.13*horizon+.51*source;
   float approach=.04+.48*exp(-end*.88);
   float veil=.33+.15*fres+.042*a+.22*farView;
   vec3 glass=light*(veil+approach+sheen*.41+.43*caustic);
   glass+=vec3(.62,.85,.98)*(.23*sheen+.12*caustic);
   // Use one luminous boundary on each side of the glass, with an
   // asymmetric falloff around the denser contact at the tyre.
   float lineTop=line(top,.017+.34*px,.009+px*.78);
   float lineLow=line(y,.034+.48*px,.009+px*.72);
   float core=max(lineTop,lineLow);
   float edge=.86*exp(-y*9.5)+.39*exp(-top*13.);
   float rim=max(core,edge);
   float alpha=.47+.11*fres+.14*wake+.03*a+.145*farView;
   if(refractGlass>.5 && d<58. && core<1.){
     vec2 uv=gl_FragCoord.xy*pixel;
     vec3 pos=(viewMatrix*vec4(wp,1.)).xyz;
     vec2 shift=(mat3(viewMatrix)*(specN-n)).xy;
     vec2 look=uv+shift*projection.xy*min(.43,2.1/d);
     float valid=smoothstep(.02,.47,depthAt(look)+pos.z);
     vec3 transmitted=texture2D(background,look).rgb*(.45+.84*light);
     float off=max(abs(look.x-.5),abs(look.y-.5));
     float k=close*valid*.82*(1.-smoothstep(.47,.5,off));
     glass=mix(glass,glass*.58+transmitted*.57,k);
     alpha=mix(alpha,.88,k);
     if(d<22. && core<.99){
       vec4 m=glint(pos,mat3(viewMatrix)*r);
       glass+=m.rgb*(.54+.34*light)*m.a*(.46+.47*fres)*(1.-smoothstep(13.,22.,d));
     }
   }
   vec3 hot=light*vec3(1.5,1.2,1.04)+vec3(.35,.15,.22);
   vec3 col=glass+light*edge*.73;
   col=mix(col,hot*mix(vec3(1.),vec3(.95,.62,.62),lineTop),core);
   alpha=mix(alpha,1.,min(1.,rim*1.4));
   if(ripple>.0){
     float gap=distance(wp,impactPoint);
     float t=.44-ripple;
     float wave=exp(-abs(gap-t*15.)*6.)+.4*exp(-abs(gap-t*8.)*10.);
     float shock=ripple*(2.*wave+2.6*exp(-gap*1.65));
     float split=step(.79,hash(floor(vec2(wp.x+wp.z,wp.y)*6.)))*exp(-abs(gap-t*10.)*2.);
     col+=force*(shock*mix(light,vec3(1.),.66)+split*vec3(1.,.71,.36));alpha+=shock*.7;
   }

   gl_FragColor=vec4(mist(col),fade*min(1.,alpha));
 }`,lR=`
  int corner=gl_VertexID & 3;
  float signX=(corner & 1)==0 ? -1. : 1.;
  float height=0., offset=0.;
  rise=limit;
  #if PASS == 0
    height=corner==0 ? .002 : rise;
    float width=mapScale>0. ? clamp(mapScale*distance(cameraPosition,wp),.11,2.4) : .036;
    offset=corner<2 ? 0. : signX*width;
    st.y=corner<2 ? float(corner)*rise : 2.*rise;
  #elif PASS == 1
    height=(corner<2 ? 0. : rise)+signX*.78;
    st.y=signX;
  #else
    height=.025;
    offset=signX*uv.y;
    st.y=signX;
  #endif
  wp+=lift*height+vn*offset;
`,D0=4,yd=8,Q_=(D0-1)*yd,_d=1008+Q_,N0=12,L0=N0*4;function eM(t){let e=[];for(let n=0;n<_d-1;n++)for(let i=0;i<t;i++){let s=n*4+i*2;e.push(s,s+1,s+4,s+4,s+1,s+5)}return new lo(e,1)}var cR=eM(2),uR=eM(1);function tM(t,e,n){let i={neon:e?{value:Wn(ui[e])}:ur,focusPos:{value:new Q},heading:{value:new Q},headD:{value:0},impactPoint:{value:new Q},ripple:{value:0},force:{value:1},tailD:{value:0},owner:{value:e?0:1},mapScale:{value:0}},s=new Di,r=new Zn,o=[],a=new Q,l=new Q,c=new Q,u=new Q(0,1,0),h=[],d=0,f=0,g=0,x,m,p=new Float32Array(L0*_d),v=new wr(p,N0).setUsage(vo),_=(S,R)=>new Hs(v,S,R),y={position:_(3,0),limit:_(1,3),normal:_(3,4),lift:_(3,7),uv:_(2,10)},M=new WeakMap;function A(S,R){let k=M.get(R);if(k===void 0){let L=Qt(S,R.x,R.z,R.y+.12),F=Math.abs(R.y-L.height(R.x,R.z)),V=R.normal?Math.min(F,Math.abs(We(R.x,R.z)-Va(R.y))):F;k=(R.normal?1.65:3.6)*Math.max(0,1-V*2),M.set(R,k)}return k}let E=new Q;for(let S of[0,1,2]){let R=new Lt,k=S===2?uR:cR;R.setIndex(k);for(let[V,D]of Object.entries(y))R.setAttribute(V,D);let L=un(aR,{defines:{PASS:S},side:Dt,transparent:!0,depthWrite:S===0,polygonOffset:S===0,polygonOffsetFactor:1,polygonOffsetUnits:1,forceSinglePass:!0,blending:S?kn:Us},S?i:{...i,...n},lR,"uniform float mapScale;attribute float limit;attribute vec3 lift;varying float rise;"),F=jt(t,R,L);F.layers.set(S?3:2),R.boundingSphere=r,F.renderOrder=S===0?4:5,o.push({g:R,o:F,indices:k.count/(_d-1)})}function b(S,R,k,L,F,V){for(let D=0,I=f++*L0;D<4;D++,I+=N0)p[I]=S.x,p[I+1]=S.y,p[I+2]=S.z,p[I+3]=k,p[I+4]=F.x,p[I+5]=F.y,p[I+6]=F.z,p[I+7]=L.x,p[I+8]=L.y,p[I+9]=L.z,p[I+10]=R,p[I+11]=V}function T(S,R,k,L,F){S.updateRanges.length&&(k=d),S.clearUpdateRanges(),F&&k>d&&S.addUpdateRange(d*R,R),S.addUpdateRange(k*R,(L-k)*R),S.needsUpdate=!0}return(S,R,k,L=!1)=>{i.owner.value=+(R===S),e&&k&&i.neon.value.copy(k);let F=S.trail,V=F.length;if(i.mapScale.value=L?n.pixel.value.y*1.72:0,o[0].o.visible=V>1,o[1].o.visible=o[2].o.visible=V>1&&!L,V<2){x=m=null,h.length=d=0;return}i.focusPos.value.copy(S.p),i.heading.value.copy(S.f);let D=F[V-1];if(i.ripple.value=S.flare?S.flare.remaining:0,i.force.value=S.flare?.power||1,S.flare&&i.impactPoint.value.copy(S.flare.at),i.headD.value=D.d,i.tailD.value=F[0].d,x===F[0]&&m===D)return;x=F[0],m=D;let I=h.indexOf(F[0],d),C=I>=0&&I+V+Q_<=_d,O=C&&I!==d;d=C?I:0;let H=C?Math.min(h.length-d,Math.max(0,V-yd-1)):0;if(h.length=d+H,!C||g++>=24)s.setFromPoints(F),g=0;else for(let Ee=H;Ee<V;Ee++)s.expandByPoint(F[Ee]);let J=O&&H>0;function le(Ee,ce){f=d+Ee;let $=0;for(let re=Ee;re<ce;re++){let ye=F[re],oe=F[Math.max(0,re-1)],ue=F[Math.min(V-1,re+1)],Te=ye.normal||u;E.subVectors(ue,oe).cross(Te).normalize();let Oe=A(S,ye),U=D.d-ye.d;re<V-yd-1&&U>=5&&(h[d+re]=ye);let He=ye.normal||(ye.cap??ft)<ft;if(re>0&&re>=V-yd&&U<5&&!He&&!oe.normal&&(oe.cap??ft)>=ft)for(let ke=1;ke<D0;ke++){let j=ke/D0,Le=oe.d+(ye.d-oe.d)*j;a.lerpVectors(oe,ye,j),l.lerpVectors(c,E,j).normalize(),b(a,Le,$_(D.d-Le),u,l,$+(Oe-$)*j)}let Ue=He?Math.min(ye.cap??ft,ft*ni(U)):$_(U);b(ye,ye.d,Ue,Te,E,Oe),c.copy(E),$=Oe}}J&&le(0,1),le(H,V);let ie=f;s.getBoundingSphere(r),r.radius+=ft+1,T(v,L0,d+H,ie,J);for(let Ee of o)Ee.g.setDrawRange(d*Ee.indices,(ie-d-1)*Ee.indices)}}function nM(t,e,n,i,s,r,o){function a({x0:m,x1:p,z0:v,z1:_}){return[[m,v],[p,v],[p,_],[m,_]].map(([y,M])=>new Je(y,M))}let l=a(e),c=e.cuts.map(a),u=new Lt,h=po.triangulateShape(l,c),d=[...l,...c.flat()];u.setAttribute("position",new Mt(d.flatMap(m=>[m.x,0,m.y]),3)),u.setAttribute("uv",new Mt(d.flatMap(m=>[m.x,m.y]),2)),u.setAttribute("surface",new Mt(new Float32Array(d.length*3),3)),u.setIndex(h.flat()),u.computeVertexNormals();let f=jt(t,u,n),g=new kt;for(let[m,p]of c.entries()){let v=e.cuts[m].shaft?"#ff647c":"#ffaf39";for(let _=0;_<4;_++){let y=p[_],M=p[(_+1)%4],A=(R,k)=>new Q(R.x,k,R.y),E=y.distanceTo(M),b=new Q(M.y-y.y,0,y.x-M.x).multiplyScalar(5.5/E),T=A(y,.015),S=A(M,.015);if(g.quad(T,S,S.clone().add(b),T.clone().add(b),v,E,5.5),i.quad(A(y,0),A(M,0),A(M,-1.15),A(y,-1.15),"#12233d"),s.box(A(y,-.88),A(M,-.88),.17,.16,"#55f9ff"),y.distanceTo(M)>35){s.box(A(y,.03),A(M,.03),.36,.06,v);let R=Math.floor(y.distanceTo(M)/5);for(let k=0;k<R;k++)s.box(A(y.clone().lerp(M,k/R),-.29),A(y.clone().lerp(M,(k+.62)/R),-.29),.25,.25,v)}}}let x=g.build(f,`
    if(cameraPosition.y<0.)discard;
    float aerial=smoothstep(42.,155.,cameraPosition.y);
    float t=st.y;
    float stripe=1.-smoothstep(.15+aerial*1.27,.28+aerial*1.68,t);
    float hatch=abs(fract((st.x-t*.62)/6.)-.5);
    float chevrons=(1.-smoothstep(.14,.21,hatch))*smoothstep(1.85,2.4,t)*(1.-smoothstep(4.,4.57,t));
    float guide=1.-smoothstep(.054,.194,abs(t-5.));
    float intensity=.83*stripe+.36*exp(-t*.55)+chevrons*(.56+.31*aerial)+.46*guide;
    gl_FragColor=vec4(vCol,intensity*exp(-.00092*distance(wp,cameraPosition))); `);Object.assign(x.material,{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,forceSinglePass:!0,blending:kn});for(let m=0;m<4;m++){let p=(_,y,M)=>{let[A,E]=an(m,_,y);return new Q(A,M,E)},v={p:p(-42,-168,0),f:p(0,-1,0),r:p(1,0,0),u:new Q(0,1,0)};o.add(v,w("\u98DE\u964D  /  ","DIVE  /  ")+"0"+(m+1),27,3.8,11,"#ff5773");for(let _ of[-1,1])for(let y=0;y<4;y++){let M=-42+_*(31+y*6);for(let A of[-1,1]){let E=-168+A*21;s.box(p(M,E,.055),p(M+_*3,E+A*4,.055),.48,.06,"#ff688a")}}for(let _ of[120,392]){let y=_===120?"#ff8b38":"#4ee6ff",M=(E,b,T=0)=>p(E,-_+T,b),A=Math.round(_/12);for(let E=0;E<A;E++){let b=-_+2*_*E/A,T=b+2*_/A;i.box(M(b,-1.2),M(T,-1.2),6.6,1.9,"#122440"),i.box(M(b,-2.36),M(T,-2.36),4.8,.52,"#28435e");for(let S of[-1,1])s.box(M(b,-1.78,S*3.34),M(T,-1.78,S*3.34),.22,.21,y),s.box(M(b+1,-2.68,S*1.8),M(T-1,-2.68,S*1.8),.34,.1,y);for(let S=0;S<3;S++)s.box(M(b+S*1.2,-2.68,-1),M(b+S*1.2+.65,-2.68,1),.45,.1,"#d7faff")}}}for(let m=0;m<320;m++){let p=(v,_)=>{let y=wt(ln*v/320);return new Q(y.x+y.dx*ut,_,y.z+y.dz*ut)};i.quad(p(m,r),p(m+1,r),p(m+1,0),p(m,0),"#0a142f");for(let v of[r+1.6,-2])s.box(p(m,v),p(m+1,v),.24,.2,"#ff9348");s.box(p(m,r+3),p(m,-4),.25,.42,m%4?"#225789":"#64fff3")}return f}function iM(t,e){let n=new kt,i=8923+e,s=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,r=(a,l,c)=>new Q(Math.cos(a)*l,c,Math.sin(a)*l);if(e===3){for(let a=0;a<2;a++){let l=a?140:110,c=[];for(let u=0;u<l;u++){let h=$t*u/l,f=140+((.5+.5*Math.sin(6*h+a))*58+(.5+.5*Math.cos(h*17))*41)+s()*53+(a?0:55),g=(a?840:986)+s()*36;c.push([r(h,g,25),r(h,g,f),r(h,g+65,f-28-s()*54)])}for(let u=0;u<l;u++){let[h,d,f]=c[u],[g,x,m]=c[(u+1)%l];n.quad(h,g,x,d,a?"#0c1932":"#192944"),n.quad(d,x,m,f,a?"#375875":"#526886")}}n.build(t,`
      vec3 n=normalize(vn);
      float rim=pow(abs(dot(n,vec3(.69,.66,.29))),3.);
      vec3 c=vCol*(.55+rim*.88);
      c+=vec3(.038,.055,.094)*smoothstep(185.,302.,wp.y);
      gl_FragColor=vec4(mix(c,mist(c),.52),1.);`);return}let o=(a,l,c,u,h,d,f)=>{let g=(v,_,y)=>r(a,l+_,y).addScaledVector(new Q(-Math.sin(a),0,Math.cos(a)),v),x=[[-c,-u],[c,-u],[c,u],[-c,u]],m=x.map(([v,_])=>g(v,_,28)),p=x.map(([v,_])=>g(v*.83,_*.9,h+v*d));for(let v=0;v<4;v++){let _=(v+1)%4;n.quad(m[v],m[_],p[_],p[v],new Ke(v%2?.54:1,f,s()),1,1)}n.quad(...p,new Ke(.3,0,.4))};if(e===2)for(let a=0;a<2;a++){let l=a?56:82;for(let c=0;c<l;c++){let u=$t*(c+.22*s())/l,h=13+s()*19,d=a?811:933,f=135+s()**1.4*194+(a?0:85)+32*Math.sin(u*8);o(u,d,h,16+s()*34,f,(s()-.5)*.49,s()),c%6===0&&o(u,d,7,9,f+73,.42,.86)}}else for(let a=0;a<12;a++){let l=$t*a/12,c=a%3===0?398:311;for(let u of[-1,1])o(l+.038*u,846,17,31,c,.92*u,.97),o(l+.093*u,867,9,24,c-72,.89*u,.7)}n.build(t,`
    vec2 d=min(st,1.-st);
    float frame=smoothstep(.03,.07,d.x)*smoothstep(0.,.03,d.y);
    float edge=1.-smoothstep(.012,.036,abs(d.x-.068));
    float cap=1.-smoothstep(.002,.011,abs(st.y-.98));
    vec3 tone=arenaLight();
    vec3 shade=mix(vec3(.016,.029,.054),vec3(.067,.097,.147),vCol.b)*vCol.r;
    vec3 c=shade*(.4+.6*frame);
    c+=tone*vCol.g*(.81*cap+edge*(.47+.28*vCol.r)*smoothstep(.28,.99,st.y));
    if(venue>1.5){
      vec2 cell=st*vec2(8.,39.);
      float n=hash(floor(cell)+floor(vCol.b*100.));
      vec2 f=abs(fract(cell)-.5);
      float alpha=(1.-smoothstep(.09,.32,f.y))*step(f.x,.33);
      alpha=mix(alpha,.23,smoothstep(.52,1.4,length(fwidth(cell))));
      c+=mix(tone,vec3(.48,.81,1.),step(.7,vCol.b))*frame*alpha*step(.63,n)*.72;
    }
    c+=tone*.074*smoothstep(208.,412.,wp.y);
    gl_FragColor=vec4(mix(c,mist(c),.54),1.);`)}var fR="#32eeff",Zo="#e1ffff",hR="#ff814b",Ko="#080f21",Zc="#2b4965",U0="if(wp.y>filmY)discard;",dR=`
 uniform sampler2D reflection,panel;uniform vec2 size;
 uniform float floors,activeY,fast,veil; uniform vec3 rim;
 // Pixel coverage in metres. Differentiating the wrapped coordinate would
 // generate spurious full-bright lines near the horizon and on distant decks.
 float lineAA(float x,float w,float f){
   float aa=max(f*.54,.0005);
   return (1.-smoothstep(max(w-aa,0.),w+aa,abs(x)))*min(1.,w/aa);
 }
 float stroke(float x,float w){return lineAA(x,w,fwidth(x));}
 float grid(float x,float span,float w){
   float f=fwidth(x);
   return lineAA((fract(x/span+.5)-.5)*span,w,f)*(1.-smoothstep(span*.3,span,f));
 }
 float lattice(vec2 p,float span,float w){
   return max(grid(p.x,span,w),grid(p.y,span,w));
 }
 // Distance along the outer wall, continuous round the whole loop and
 // scaled to 3520 so every rim pattern repeats a whole number of times.
 float loopS(vec2 p){
   float H=${Rt.toFixed(1)},C=${Wt.toFixed(1)},S=${Hn.toFixed(4)},s;
   if(abs(p.x)>H&&abs(p.y)>H){
     float a=atan(p.x-sign(p.x)*H,sign(p.y)*H-p.y);
     if(a<0.)a+=6.2831853;
     float q=floor(a/1.5707963);
     s=q*S+2.*H+(a-q*1.5707963)*C;
   }else if(abs(p.x)>abs(p.y))s=p.x>0.?S+H+p.y:3.*S+H-p.y;
   else s=p.y>0.?2.*S+H-p.x:H+p.x;
   return mod(s,${ln.toFixed(4)})*(3520./${ln.toFixed(4)});
 }
 // All four drop shafts fit entirely inside their own side quadrant.
 // Rotate only the closest quadrant into the north-side coordinate frame.
 float shaftEdge(vec2 p){
   vec2 l=abs(p.x)>abs(p.y)?vec2(p.y,-p.x)*sign(p.x):-p*sign(p.y);
   vec2 delta=abs(l-vec2(${((Vt.x0+Vt.x1)/2).toFixed(1)},${(-(Vt.near+Vt.far)/2).toFixed(1)}));
   vec2 d=delta-vec2(${((Vt.x1-Vt.x0)/2).toFixed(1)},${((Vt.far-Vt.near)/2).toFixed(1)});
   return max(d.x,d.y);
 }
 void main(){
   ${U0}
   vec2 p=wp.xz;
   vec3 eye=cameraPosition-wp;
   float dist=length(eye);
   vec3 view=eye/max(dist,.001);
   float tier=local.x;
   float fres=max(0.,1.-abs(dot(view,normalize(vn))));
   fres*=fres*fres;
   vec3 finish=texture2D(panel,p/12.).rgb-.5;
   float grain=finish.g, polish=finish.r;
   float tile=hash(floor(p/12.))-.5;
   vec3 col=vec3(.034,.060,.086)+vec3(.082,.154,.197)*(.42*fres+.11*grain+.073*polish+.063*tile);
   vec3 tone=mix(vec3(.39,.76,1.),vec3(.26,.9,.89),step(.5,tier));
   tone=mix(tone,vec3(.66,.65,1.),step(1.5,tier));
   if(tier>2.5)tone=tier<3.5&&floors>-.5?vec3(.75,1.,.42):vec3(1.,.52,.14);
   bool mirrored=abs(activeY-wp.y)<.06&&cutY< -500.;
   if(mirrored){
    vec2 uv=gl_FragCoord.xy/size;
    uv.y=1.-uv.y;
    uv+=vec2(polish,grain+polish)*(.0022+.001*fres);
    vec2 spread=vec2(.0004,.00145+.0016*fres)*(1.+fast*.45);
    vec3 env=texture2D(reflection,uv).rgb*.58+
       (texture2D(reflection,uv+spread).rgb+texture2D(reflection,uv-spread).rgb)*.21;
    // Lift the highlights of reflected lamps without losing the floor
    // under the much larger areas of dark reflected structure.
    col+=env*(.25+.19*fres+.048*tile+.06*grain+.21*env);

   }
   if(!mirrored||fast>.5){
     // Broad reflected stadium light on ramps and on the fast renderer.
     col+=vec3(.085,.15,.19)*fres*(.59+.14*polish);
     vec3 r=reflect(-view,normalize(vn));
     float lighting=exp(-abs(r.y-.27)*14.)*(.65+.35*cos(14.*r.x+19.*r.z));
     col+=vec3(.048,.099,.14)*lighting;
   }
   // A narrow light below the join between black glass tiles. The second
   // image separates at oblique angles, like a line under a glass cover.
   float aerial=smoothstep(52.,160.,cameraPosition.y);
   vec2 span=max(fwidth(p),vec2(.0001));
   vec2 delta=(fract(p/12.+.5)-.5)*12.;
   vec2 recess=delta-view.xz*.107;
   vec3 ice=mix(vec3(.52,.81,1.),tone,.29);
   float thin=.032+aerial*.16;
   float line=max(lineAA(delta.x,thin,span.x),lineAA(delta.y,thin,span.y));
   float under=max(lineAA(recess.x,.043,span.x),lineAA(recess.y,.043,span.y));
   float join=max(lineAA(delta.x,.13,span.x),lineAA(delta.y,.13,span.y));
   float major=lattice(p,48.,.058+aerial*.45);
   col*=1.-.52*join;
   col+=ice*(.6*line+.245*major+.135*under+.066*join);
   col+=ice*.35*max(grid(p.x,24.,.042)*grid(p.y,24.,.29),grid(p.y,24.,.042)*grid(p.x,24.,.29));
   col+=vec3(.19,.28,.36)*finish.b;
   float u=st.x,z=st.y;
   float x=abs(u),edge=local.y-x;
   if(tier>.1){
    if(veil>.5){
      vec2 ap=abs(p);
      float box=max(ap.x,ap.y);
      bool crown=tier>1.5;
      float inner=crown?box-${ms.toFixed(1)}:box-${En.inner.toFixed(1)};
      float outer=crown?${ci.toFixed(1)}-box:${En.outer.toFixed(1)}-box;
      float hole=crown?inner:shaftEdge(p);
      edge=max(0.,min(hole,min(inner,outer)));
      u=min(ap.x,ap.y);
      z=box;
      vec3 trim=mix(tone,vec3(.72,1.,.39),1.-smoothstep(2.,6.,hole));
      col+=trim*(.052+.25*exp(-edge*.43)+.4*stroke(edge-1.6,.17));
      col+=trim*(.45*stroke(edge-3.1,.082)+.24*stroke(edge-3.6,.034));
      // A broken light inset and the short beacons in the edge frame
      // give the sheet depth from both the top and the underpass.
      float rhythm=grid(ap.x+ap.y,12.,.82);
      col+=trim*rhythm*stroke(edge-5.,.16)*.44;
      col+=tone*(.116*grid(u,24.,.075)+.062*grid(z,24.,.075));
    }
    col+=tone*aerial*(.77*stroke(edge-1.,1.36)+.1);
    col+=tone*(.22*exp(-abs(edge)*.67)+.68*stroke(edge-.32,.089)+.51*stroke(edge-1.,.03));
    col+=tone*.38*stroke(edge-1.6,.15)*grid(z+.46*x,2.,.44);
    if(veil<.5)col+=tone*.27*grid(u,8.,.047)*grid(z,10.,2.);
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
      float station=inset<164.?loopS(p):0.;
      float wide=abs(inset-60.);
      float stripe=step(.49,fract(station/11.));
      vec3 mint=vec3(.34,.76,.9);
      vec3 lime=vec3(.64,1.,.18);
      if(inset<164.){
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
      }
      // Inner court: a ring around the crown and the footprints of the
      // levels above, so riders on the ground can read the tiers overhead.
      vec3 violet=vec3(.6,.64,1.);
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
          col+=amber*(.51*stroke(route-9.,.12+aerial*.61)+.13*exp(-route*.13));
          col+=cyan*.43*stroke(route,.23+aerial*.57)*step(.48,fract((ax+az)/12.));
          col+=amber*.58*stroke(radius-62.,.52+aerial*.84)*step(.33,fract(atan(p.y,p.x)*7.64));
        }
      }
      if(floors>1.5){
      float under=step(box,${ci.toFixed(1)});
      col*=1.-.32*under;
      col+=violet*(.55*stroke(box-${ci.toFixed(1)},.1)+.16*exp(-abs(box-${ci.toFixed(1)})*.5));
      }
      if(floors>.5){
      float deck=step(${En.inner.toFixed(1)},box)*step(box,${En.outer.toFixed(1)});
      col*=1.-.26*deck;
      col+=mint*(.42*stroke(box-${En.outer.toFixed(1)},.1)+.42*stroke(box-${En.inner.toFixed(1)},.1));
      // Landing zones under the drop shafts, so riders below see where
      // attackers can fall through.
      if(floors>1.5){
      float core=box-${ms.toFixed(1)};
      float gap=min(shaftEdge(p),core);
      float zone=1.-smoothstep(-.5,.5,gap);
      col+=lime*(.67*stroke(gap,.15)+.25*stroke(gap+3.,.08));
      col+=lime*zone*(.054+.098*grid(box+lo-time*4.,8.,.6));
      }else{
        float laneMark=abs(box-243.);
        col+=vec3(.98,.48,.06)*(.33*stroke(laneMark-32.,.14)+.15*grid(laneMark,16.,.08));
      }
      // Diagonal guides through the corners under the ring, towards the court.
      float diag=abs(ax-az)*.70710678;
      col+=lime*deck*step(${En.inner.toFixed(1)},lo)*(.45*grid((ax+az)*.70710678-time*6.,14.,.5)*step(diag,14.)+.35*stroke(diag-15.,.07));
      }else if(floors>-.5){
        // Polar Night has no overhead geometry. Use radial distance
        // markers and eight spokes in place of landing outlines.
        float spoke=min(min(ax,az),abs(ax-az)*.7071);
        float arc=abs(mod(radius+40.,80.)-40.);
        float band=step(80.,mod(radius+40.,160.));
        vec3 beacon=mix(vec3(.32,.92,1.),vec3(.62,.54,1.),band);
        float weight=smoothstep(29.,74.,radius)*(1.-smoothstep(392.,481.,radius));
        float segment=grid(spoke,16.,1.1+aerial*1.4);
        col+=beacon*weight*(.67*grid(radius,80.,.14+aerial*.83)+.115*exp(-arc*.39));
        col+=ice*weight*stroke(arc-3.,.28+aerial*.75)*(.12+.6*segment);
        col+=mint*weight*(.4*stroke(spoke-3.,.086+aerial*.39)+
           .47*stroke(spoke-5.,.19+aerial*.47)*step(.4,fract(radius/12.)));
        col+=ice*weight*stroke(spoke,.15+aerial*.84)*stroke(arc-7.,3.);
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
   if(veil>0.)col+=tone*(.026+.05*fres);
   float alpha=veil>0.?clamp(.22+dot(col,vec3(.77,.85,.67)),.3,.96):1.;
   gl_FragColor=vec4(mist(col),alpha);
 }`;function F0(t,e,{pos:n,uv:i,attr:s,ix:r}){let o=new Lt;return o.setAttribute("position",new Mt(n,3)),o.setAttribute("uv",new Mt(i,2)),o.setAttribute("surface",new Mt(s,3)),o.setIndex(r),o.computeVertexNormals(),jt(t,o,e)}function sM(t,e,n,i,s,r){let o=n.map(d=>d.map(([f,g])=>new Je(f,g))),a=po.triangulateShape(o[0],o.slice(1)).flat(),l=[],c=[],u=[],h=i*Qn;for(let d of o.flat())l.push(d.x,h,d.y),c.push(d.x,d.y),u.push(i,n[0][1][0],0);F0(t,e,{pos:l,uv:c,attr:u,ix:a});for(let[d,f]of o.entries()){let g=d>1||d===1&&i===2?"#c1ff69":i===1?"#64ffee":"#bdadff";for(let x=0;x<f.length;x++){let m=f[x],p=f[(x+1)%f.length],v=(y,M)=>new Q(y.x,h+M,y.y);s.quad(v(m,0),v(p,0),v(p,-1.05),v(m,-1.05),Ko),r.box(v(m,-.2),v(p,-.2),.2,.36,g),r.box(v(m,-.86),v(p,-.86),.18,.09,Zo);let _=Math.ceil(m.distanceTo(p)/24);for(let y=0;y<_;y++){let M=A=>v(m,-1.11).lerp(v(p,-1.11),(y+A)/_);r.box(M(.34),M(.66),.48,.13,g)}}}}function O0(t,e=0){let n=ei.get(e);e&&iM(t,e);let i={value:null},s={value:new Je},r={value:0},o={value:0},a=un(dR,{side:Dt},{floors:{value:n?.base<0?-1:n?.top??0},reflection:i,panel:{value:md()},size:s,activeY:o,fast:r,rim:{value:new Q(Rt,Wt,e?ut:0)}},"local=surface;","attribute vec3 surface;varying vec3 local;"),l=a.clone();l.uniforms={...a.uniforms,veil:{value:1}},a.uniforms.veil={value:0},Object.assign(l,{transparent:!0,depthWrite:!1,forceSinglePass:!0});let c=vd(),u=new kt,h=new jo,d=new gn;t.add(d);let f,g={pos:[],uv:[],attr:[],ix:[]};e===1&&(sM(d,l,ad,1,u,h),sM(d,l,ld,2,u,h));for(let _ of e?n.depths:fi){let b=function(I,C,O=0){if(_.road)return _.point(I,C,O);let H=_.x0+(y?C:I+M),J=_.z0+(y?I+M:C);return new Q(H,_.height(H,J)+O,J)};if(_.cuts){f=nM(t,_,a,u,h,n.base,c);continue}if(e===1&&!_.road&&_.h>0)continue;let y=_.axis==="x"||!_.axis&&(_.code==="LINK"||_.code==="CROWN"),M=(y?_.z1-_.z0:_.x1-_.x0)/2,A=y?_.x1-_.x0:_.z1-_.z0;_.road&&(M=$n,A=_.b-_.a);let E=_.road?Math.ceil(A/(_.axis?2:6)):_.axis?Math.ceil(A):e&&!_.solid?1:Math.ceil(A/(e?28:6)),T=_.road?3:_.code==="SUB"||_.code==="SINK"?4:Math.max(_.h,_.end)/(e?Qn:13),S=T===3?n?.base<0?"#ffad45":"#bdff62":T===4?"#ff8b38":T===2?"#c298ff":"#25f6d8",R=_.road?g:{pos:[],uv:[],attr:[],ix:[]},{pos:k,uv:L,attr:F,ix:V}=R,D=k.length/3;for(let I=0;I<=E;I++){let C=A*I/E;for(let le of[-1,1])k.push(...b(M*le,C).toArray()),L.push(M*le,C),F.push(T,M,Math.sign(_.end-_.h));if(!I)continue;let O=D+I*2;if(V.push(O-2,O-1,O,O,O-1,O+1),T<=0&&!_.solid)continue;let H=A*(I-1)/E,J=le=>T>0&&T<=3&&_.height(b(0,le).x,b(0,le).z)<(n?.base??0)+3.47?-3.5:-.72;for(let le of[-1,1]){let ie=(Ee,ce,$=0)=>b((M+$)*le,Ee,ce);u.quad(ie(H,0),ie(C,0),ie(C,J(C)),ie(H,J(H)),Ko),u.quad(ie(H,-.69),ie(C,-.69),ie(C,-1.03,-1),ie(H,-1.03,-1),Zc),h.quad(ie(H,-.055,.02),ie(C,-.055,.02),ie(C,-.21,.02),ie(H,-.21,.02),S),h.quad(ie(H,-.56,.02),ie(C,-.56,.02),ie(C,-.62,.02),ie(H,-.62,.02),Zo),I%2===0&&u.box(ie(H,-.34,.04),ie((H+C)*.5,-.34,.04),.19,.13,Zc),_.axis&&J(C)<-2&&h.box(ie(H,-1,.056),ie(C,-1,.056),.18,.18,hR)}u.quad(b(-M,H,-.75),b(M,H,-.75),b(M,C,-.75),b(-M,C,-.75),Ko);for(let le of[-.72,.72]){let ie=M*le;u.box(b(ie,H,-.81),b(ie,C,-.81),.84,.39,Zc),h.box(b(ie,H,-1.025),b(ie,C,-1.025),.24,.048,S)}I%(_.axis?6:1)===0&&u.box(b(1-M,C,-1.04),b(M-1,C,-1.04),.43,.2,Ko)}if(!_.road&&!_.axis&&T>0)for(let I of[0,A]){let C=I?1:-1,O=(H,J,le=0)=>b(H,I+C*le,J);u.quad(O(-M,0),O(M,0),O(M,-.72),O(-M,-.72),Ko),u.quad(O(-M,-.69),O(M,-.69),O(M,-1.03,-1),O(-M,-1.03,-1),Zc),h.quad(O(-M,-.055,.02),O(M,-.055,.02),O(M,-.21,.02),O(-M,-.21,.02),S),h.quad(O(-M,-.56,.02),O(M,-.56,.02),O(M,-.62,.02),O(-M,-.62,.02),Zo)}_.road||F0(d,a,R)}if(g.pos.length&&F0(d,a,g),e)for(let _ of n.skyways){let y=_.heightAt(0)<_.heightAt(_.span)?1:-1;for(let M of[-1,1]){let A=M===1?0:_.span,E=_.heightAt(A),b=(R,k,L)=>_.point(A+M*R,k,E+L),T=new Q(_.dx*M,0,_.dz*M),S=new Q(-T.z,0,T.x);for(let R of[-1,1]){let k=n.base<0&&M!==y?"#ffb545":"#baff43";h.box(b(-2,R*17.4,0),b(-2,R*17.4,6),.3,.3,k),h.box(b(-2,R*17.4,6),b(-2,R*11,6),.26,.26,Zo)}if(M!==y){n.base<0&&c.add({p:b(-3,0,0),f:T,r:S,u:new Q(0,1,0)},w("\u5730\u4E0B  /  ","DOWN  /  ")+String(_.id).padStart(2,"0"),29,4,9,"#ffb545");continue}c.add({p:b(-3,0,0),f:T,r:S,u:new Q(0,1,0)},_.sign,29,4,10.8,"#bcff58");for(let R of[-1,1])for(let k=0;k<6;k++){let L=-6-k*5;h.box(b(L,R*16,.04),b(L-2,R*16,.04),.26,.04,"#baff43")}for(let R=0;R<5;R++){let k=-6-R*7;for(let L of[-1,1])h.box(b(k,0,.045),b(k-2,L*3,.045),.52,.045,"#c1ff63")}}}c.build(t);let x=new gn,m=new kt,p=new jo;t.add(x);for(let _=0;_<4;_++){let y=_*$t/4,M=(A,E,b)=>new Q(A*Math.cos(y)-b*Math.sin(y),E,A*Math.sin(y)+b*Math.cos(y));for(let A of[-1,1]){let E=(b,T,S)=>M(b*A,T,S+(e?gt-156:0));for(let b=0;b<4;b++){let T=54+b*26,S=45+24*Math.sin(b*1.1);u.box(E(T,-4,184),E(T-15,S,167),4.8,6,Ko),h.box(E(T,.1,180),E(T-15,S,163),.66,.44,_%2?fR:"#b386ff");for(let R=0;R<3;R++)h.box(E(T-16,S-R*1.23,163),E(T-14,S-R*1.23,163),.3,.52,Zo)}}for(let A=0;A<90;A++){let T=function(L,F,V){return new Q(F*Math.cos(L),V,F*Math.sin(L))},E=A*$t/90,b=E+$t/90,S=86+_*12,R=76+7*_,k=e===2?"#ff9c4a":e===1?"#75edeb":"#74bfff";m.box(T(E,S,R),T(b,S,R),5.4,2.4,Ko),p.box(T(E,S,R-1.27),T(b,S,R-1.27),1.85,.52,_%2?k:Zo),A%5!==0&&p.box(T(E,S+2.76,R),T(b,S+2.76,R),.25,1.1,k),A%5===0&&_<3&&(m.box(T(E,S,R),T(E,S+12,R+7),3.2,1.1,Zc),p.box(T(E,S,R-.72),T(E,S+12,R+6.28),.66,.32,Zo))}}return m.build(x,`
    float r=length(wp.xz);
    float tier=clamp(floor((r-80.)/12.),0.,3.);
    float edge=abs(r-(86.+tier*12.));
    float a=atan(wp.x,wp.z);
    float d=abs(fract(a*14.32394)-.5);
    float bar=1.-smoothstep(.4,.48,d);
    float sweep=pow(max(0.,cos(a*3.+time*.56+tier*.92)),8.);
    float inset=1.-smoothstep(.54,.91,abs(edge-1.6));
    vec3 tone=mix(arenaLight(),vec3(.69,.86,1.),.3*tier);
    vec3 c=vCol*.95+tone*(.045+.095*sweep+.29*inset);
    c+=tone*bar*inset*(.17+.49*sweep);
    c+=vec3(.83,.96,1.)*step(2.49,edge)*(.17+.18*bar);
    gl_FragColor=vec4(mist(c),1.);`),p.build(x,`
    float spin=atan(wp.x,wp.z)*6.+time*.91;
    float pulse=smoothstep(.35,1.,cos(spin));
    gl_FragColor=vec4(mist(vCol*(1.02+.46*pulse)),1.);`).layers.enable(Sl),u.build(t,U0+"gl_FragColor=vec4(mist(vCol),1.);"),h.build(t,U0+"gl_FragColor=vec4(mist(vCol*1.23),1.);"),{rt:i,res:s,active:o,fast:r,roof:f,crown:x,cutY:R0,arena:!0,height:0}}function rM(){let t=new Q,e=new Q,n,i,s,r;function o(a){let l=a.focus||a.me,c=a.time-i,u=n!==l||c<0||c>.25;r=u?l.speed:Ys(r,l.speed,9,c);let h=ee(a.classic?(r-33)/9:(r-45)/12,0,1),d=h*h*(3-2*h);if(u)t.copy(l.f),e.copy(l.u),s=d;else if(c>0){let f=ee((l.speed-36)/21,0,1),g=ee((1-t.dot(l.f))*14,0,1);t.lerp(l.f,1-Math.exp(-c*(12+6*f+12*g))).normalize();let x=t.dot(l.f);x<Math.cos(.28)&&(t.addScaledVector(l.f,-x).setLength(Math.sin(.28)),t.addScaledVector(l.f,Math.cos(.28)).normalize()),e.lerp(l.u,1-Math.exp(-c*(7+4*f))).normalize(),s=Ys(s,d,6,c)}return n=l,i=a.time,s}return{forward:t,up:e,track:o,get speed(){return r}}}function oM(t,e){let n=(I=!0)=>new Li(1,1,{depthBuffer:I}),i=new co,s=new Ca(-1,1,1,-1,0,1),r=n(),o=n(),a=n(!1),l=n(!1),c=n(!1),u=n(!1),h=n();r.depthTexture=new fo(1,1,ds);let d={background:{value:null},zMap:{value:null},pixel:{value:new Je},refractGlass:{value:0},fineRays:{value:!1},projection:{value:new Yt}},f=new on(new yi(2,2));f.frustumCulled=!1,i.add(f);let g=I=>new xn({vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",depthTest:!1,depthWrite:!1,uniforms:{src:{value:r.texture},glow:{value:a.texture},halo:{value:u.texture},arena:{value:0},delta:{value:new Je},boost:{value:0},hit:{value:0}},fragmentShader:"varying vec2 v;uniform sampler2D src,glow,halo;uniform vec2 delta;uniform float boost,hit,arena; void main(){"+I+"}"}),x=new xn({uniforms:d,depthFunc:Ra,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
      varying vec2 v;
      uniform sampler2D background;
      uniform highp sampler2D zMap;
      void main(){
        gl_FragColor=texture2D(background,v);
        gl_FragDepth=texture2D(zMap,v).x;
      }`}),m=new on(f.geometry,x);m.layers.set(4),m.renderOrder=-100,m.frustumCulled=!1,e.add(m);let p=g(`
 vec3 c=vec3(0.);
 for(int i=0;i<4;i++){vec2 p=v+(vec2(float(i/2),float(i%2))-.5)*delta*1.6;
 vec3 k=texture2D(src,p).rgb;c+=k*smoothstep(.72-.22*arena,1.,max(max(k.x,k.y),k.z))*.25;}
 gl_FragColor=vec4(c,1.);`),v=g(`
 vec2 a=delta*1.42857,b=delta*3.33333;
 vec3 c=texture2D(src,v).rgb*.2;
 c+=(texture2D(src,v+a).rgb+texture2D(src,v-a).rgb)*.28;
 c+=(texture2D(src,v+b).rgb+texture2D(src,v-b).rgb)*.12;
 gl_FragColor=vec4(c,1.);`),_=g(`
 vec2 p=v-.5;float r=dot(p,p);
 vec3 c=texture2D(src,v).rgb;
 // Keep the channels registered on distant signs and the horizon.
 // Follow the edge tangent on diagonals. Inside a panel the same 4 taps
 // restore subtle local contrast without clipping bright lamps or text.
 if(delta.x>0.){
   vec3 luma=vec3(.25,.625,.125);
   vec2 inv=delta*.72;
   vec3 nw=texture2D(src,v-inv).rgb;
   vec3 se=texture2D(src,v+inv).rgb;
   vec3 ne=texture2D(src,v+vec2(inv.x,-inv.y)).rgb;
   vec3 sw=texture2D(src,v+vec2(-inv.x,inv.y)).rgb;
   float x=dot(c,luma);
   float a=dot(nw,luma),b=dot(ne,luma),e=dot(sw,luma),f=dot(se,luma);
   float hi=max(x,max(max(a,b),max(e,f)));
   float lo=min(x,min(min(a,b),min(e,f)));
   float contrast=hi-lo;
   if(contrast>max(.066,.14*hi)){
     vec2 dir=vec2(e+f-a-b,a+e-b-f);
     float cutoff=max((a+b+e+f)*.03125,.0078);
     dir=delta*clamp(dir/(min(abs(dir.x),abs(dir.y))+cutoff),vec2(-4.),vec2(4.));
     vec3 inner=.5*(texture2D(src,v-dir*.167).rgb+texture2D(src,v+dir*.167).rgb);
     vec3 broad=.5*inner+.25*(texture2D(src,v-dir*.5).rgb+texture2D(src,v+dir*.5).rgb);
     float l=dot(broad,luma);
     float isolated=smoothstep(.22,.62,abs(x-(a+b+e+f)*.25)/contrast);
     c=mix(c,(l<lo||l>hi)?inner:broad,.91-.48*isolated);
   } else {
     c+=clamp((c-.25*(nw+ne+sw+se))*.32,vec3(-.013),vec3(.019));
   }
 }
 if(boost>.02 && r>.12){
   vec2 stepUV=p*r*.007;
   vec3 smear=(texture2D(src,v-stepUV).rgb+texture2D(src,v-stepUV*2.).rgb)*.5;
   c=mix(c,smear,boost*.38*smoothstep(.12,.39,r));
   c+=vec3(.034,.064,.092)*smoothstep(.18,.48,r)*boost;
 }
 vec3 glowC=texture2D(glow,v).rgb;
 vec3 haloC=texture2D(halo,v).rgb;
 c+=mix(glowC*.54*(1.-c*.44),(glowC*.57+haloC*.62)*(1.-c*.84),arena);
 c=(c-.36)*1.063+.358;
 c*=1.-r*.49;
 c+=vec3(1.,.092,.014)*r*hit*2.3;
 c+=(.02-.012*arena)*(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5);
 gl_FragColor=vec4(c,1.);`);function y(I,C,O,H,J){f.material=I,I.uniforms.src.value=O.texture,I.uniforms.delta.value.set(H,J),t.setRenderTarget(C),t.render(i,s)}let M=!1;function A(I,C,O,H,J){(t.domElement.width!==I||t.domElement.height!==C)&&t.setSize(I,C,!1),M=H,d.fineRays.value=O>0;let le=Math.min(2,O);r.samples!==O&&r.dispose(),o.samples!==le&&o.dispose(),r.samples=O,o.samples=le,r.setSize(I,C),o.setSize(I,C),d.pixel.value.set(1/I,1/C),h.setSize(Math.ceil(I*J),Math.ceil(C*J)),a.setSize(Math.ceil(I/3),Math.ceil(C/3)),l.setSize(a.width,a.height),c.setSize(Math.ceil(I/9),Math.ceil(C/9)),u.setSize(c.width,c.height)}let E=new An,b=new Y,T=new Y;function S(I,C){let{width:O,height:H}=h;E.updateMatrixWorld();let J=E.matrixWorld.elements,le=E.projectionMatrix.elements,ie=0;if(I.arena&&C.position.y>I.height+1&&!E.view?.enabled&&J[5]>.2){let Ee=.5+.5*(J[9]-Math.abs(J[1]/le[0]))*le[5]/J[5];ie=Math.max(0,Math.floor((Math.min(1,Ee)-.019)*H)-2)}h.scissorTest=ie>0,h.scissor.set(0,ie,O,H-ie)}let R=new uo,k=new It,L=new Zn;function F(I,C){I.updateMatrixWorld(),R.setFromProjectionMatrix(k.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse));for(let{trail:O}of C)for(let H=O.length-1;H>0;H-=6){let J=O[H],le=O[Math.max(0,H-6)],ie=Math.max(0,J.d-le.d)+4.5;if(!(I.position.distanceToSquared(J)>(58+ie)**2)&&(L.set(J,ie),R.intersectsSphere(L)))return!0}return!1}function V(I,C,O,H,J,le){C&&(E.copy(I),E.layers.set(2),C.fast?.value?C.height>=0&&E.layers.enable(Sl):(E.layers.enable(0),E.layers.enable(3)),E.view&&(E.view.offsetY*=-1),E.updateProjectionMatrix(),E.position.y=(C.height||0)*2-E.position.y,E.up.set(-I.up.x,I.up.y,-I.up.z),I.getWorldDirection(b),b.y*=-1,E.lookAt(T.copy(E.position).add(b)),S(C,I),C.rt.value=null,C.arena?C.cutY.value=C.height+.015:C.obj.visible=!1,t.setRenderTarget(h),t.render(e,E),C.arena?C.cutY.value=-2e3:C.obj.visible=!0,C.rt.value=h.texture,C.res.value.set(r.width,r.height)),t.setRenderTarget(r);let ie=I.layers.mask,Ee=M&&J&&le&&I.position.y<120&&F(I,le);Ee&&I.layers.set(0);try{if(t.render(e,I),Ee){d.background.value=r.texture,d.zMap.value=r.depthTexture,t.setRenderTarget(o);let re=I.projectionMatrix.elements;d.projection.value.set(re[0],re[5],re[10],re[14]),d.refractGlass.value=1,I.layers.mask=ie,I.layers.disable(0),I.layers.enable(4),t.render(e,I)}}finally{I.layers.mask=ie,d.refractGlass.value=0,d.background.value=d.zMap.value=null}let ce=Ee?o:r;p.uniforms.arena.value=_.uniforms.arena.value=+J,y(p,a,ce,1/r.width,1/r.height),y(v,l,a,1.48/a.width,0),y(v,a,l,0,1.48/a.height),J&&(y(v,c,a,2.3/c.width,0),y(v,u,c,0,1.25/c.height)),_.uniforms.boost.value=O,_.uniforms.hit.value=H;let $=!r.samples;y(_,null,ce,$?1/r.width:0,$?1/r.height:0)}function D(I){let C=t.getRenderTarget();try{t.setRenderTarget(r),t.compile(e,I),M&&t.initRenderTarget(o)}finally{t.setRenderTarget(C)}}return{resize:A,draw:V,optics:d,prepare:D}}function lM(t,e,n){return n!==1||e>=3/120?9:Math.min(12,Math.max(9,t*1e3-5))}function aM(){return{p:new Q,f:new Q,u:new Q,r:new Q}}function cM(){let t=[],e=new Q,n=new Q,i=new Q,s=new Q,r,o,a,l=1;function c(g,x){var m;r=g,o=g.stepN,a=g.focus,e.copy(x.forward),n.copy(x.up);for(let p of g.bikes){if(!p.alive)continue;let v=t[m=p.i]??(t[m]={...aM(),display:aM()});v.bike=p,v.p.copy(p.p),v.f.copy(p.f),v.u.copy(p.u),v.lean=p.lean,v.roll=p.roll,v.turn=p.turn}}function u(g,x,m){let p=r===g&&o+1===g.stepN&&a===g.focus&&g.focus.alive&&!g.over&&m>=0&&m<1;return l=p?m:1,p?(i.lerpVectors(e,x.forward,m).normalize(),s.lerpVectors(n,x.up,m).normalize(),d):x}function h(g){if(l===1||!g.alive)return g;let x=t[g.i];if(x?.bike!==g||x.p.distanceToSquared(g.p)>4)return g;let m=x.display;return m.p.lerpVectors(x.p,g.p,l),m.f.lerpVectors(x.f,g.f,l).normalize(),m.u.lerpVectors(x.u,g.u,l).normalize(),m.r.crossVectors(m.f,m.u).normalize(),m.lean=x.lean+(g.lean-x.lean)*l,m.roll=x.roll+(g.roll-x.roll)*l,m.turn=x.turn+(g.turn-x.turn)*l,m}let d={forward:i,up:s};function f(){r=a=null,l=1,t.length=0}return{beforeStep:c,frame:u,sample:h,reset:f}}function pR(t){let e=new Lt,n=new rn(new Float32Array(144),3),i=[],s=[];for(let l=0;l<24;l++){i.push(l/23,0,l/23,1);let c=l*2;l&&s.push(c-2,c-1,c,c,c-1,c+1)}e.setAttribute("position",n.setUsage(vo)),e.setAttribute("uv",new Mt(i,2)),e.setIndex(s);let r=un(`
    uniform float intensity, streak;
    uniform vec3 accent, ink;
    void main(){
      float t=st.x,x=abs(st.y-.5)*2.;
      float peak=.68*(1.-smoothstep(.19,.67,t));
      float u=(x-peak)/(.13+.29*t);
      float heat=exp(-u*u);
      float fall=(1.-smoothstep(.28,1.,t))*(1.-smoothstep(.68,1.,x));
      vec3 col=ink*1.08+vec3(.24,.18,.12)*heat;
      float pulse=pow(.5+.5*cos(t*(13.+streak*4.)-time*12.),5.);
      col=mix(col,accent*(1.15+.65*pulse),min(.82,streak*.24)*smoothstep(.0,.4,t));
      gl_FragColor=vec4(col,fall*(.74*heat+.055)*(.74+intensity*.22));
    }`,{side:Dt,transparent:!0,depthWrite:!1,blending:kn,forceSinglePass:!0},{intensity:{value:0},streak:{value:0},accent:{value:Wn("#ffffff")},ink:{value:new Ke}}),o=jt(t,e,r);o.frustumCulled=!1;let a=new Q;return(l,c,u,h)=>{if(o.visible=l.speed>6&&l.alive,!o.visible)return;r.uniforms.intensity.value=c,r.uniforms.streak.value=u?.tier??0,u&&r.uniforms.accent.value.set(u.color).convertLinearToSRGB(),r.uniforms.ink.value.copy(Wr(l));let d=Math.cos(h.lean),f=Math.sin(h.lean);for(let g=0;g<24;g++){let x=g/23,m=x*(4.75+c*2.35);for(let p=0;p<2;p++){let v=(p*2-1)*(.49+.19*x+c*.19);a.copy(h.p).addScaledVector(h.r,v*d+1.49*f-h.turn*m*m*.016).addScaledVector(h.u,1.49*d-v*f-.11*m).addScaledVector(h.f,-1.84-m),n.setXYZ(g*2+p,a.x,a.y,a.z)}}n.needsUpdate=!0}}function uM(t){let e=new sh({canvas:t,antialias:!1,powerPreference:"high-performance",alpha:!1}),n=new co,i=new An(54,1,.082,2300),s=oM(e,n);n.matrixWorldAutoUpdate=!1;function r(){let j=new gn;return n.add(j),j}let o=r(),a=r(),l=r(),c=O_(n),u,h,d;function f(){h||(u=G_(o),h=z0(o,0),V_(o),o.updateMatrixWorld(!0))}let g=new gn;l.add(g);let x=K_(g);g.traverse(j=>j.layers.set(1)),i.layers.enable(1),i.layers.enable(2),i.layers.enable(3);let m=new gn,p=new gn;a.add(m,p);function v(){d||(d=q_(p),p.updateMatrixWorld(!0))}let _,y=new Map;function M(j){if(!j)return _||(H_(m),j_(m),_=O0(m),m.updateMatrixWorld(!0)),_;if(v(),!y.has(j)){let Le=new gn;p.add(Le),y.set(j,{group:Le,levels:O0(Le,j)}),Le.updateMatrixWorld(!0)}for(let[Le,he]of y)he.group.visible=Le===j;return y.get(j).levels}let A=pR(l),E=ui.map((j,Le)=>({...z0(l,Le,4),trail:tM(l,Le,s.optics)}));n.onBeforeRender=(j,Le,he)=>{if(!l.visible||!he.layers.isEnabled(0))return;let dt=e.getRenderTarget().height*he.projectionMatrix.elements[5],bt=he!==i,N=ce||ie===2;for(let{group:P,body:q}of E)if(P.visible){let te=dt/Math.max(1,he.position.distanceTo(P.position)),ae=bt?te>260?1:te>90?0:4:N?te>215?3:te>147?2:te>80?1:te>30?0:4:te>245?2:te>126?1:te>56?0:4;q.userData.lod(ae)}};let b=new gn;l.add(b);let T=J_(b);b.traverse(j=>j.layers.set(3));let S=T.burst;n.updateMatrixWorld(!0);let R=new Q,k=0,L,F=rM(),V=cM(),{track:D}=F,I=new It,C=new Q,O=0,H=0,J=0,le=1,ie=0,Ee=matchMedia("(pointer: coarse)"),ce=!1,$=!1,re=-1/0,ye=new Ke,oe=0,ue=1,Te;function Oe(){re=-1/0;let j=Math.max(1,innerWidth),Le=Math.max(1,innerHeight);Te=n_({width:j,height:Le,dpr:devicePixelRatio,mobile:Ee.matches,grade:ie,quality:le,film:ce,exporting:$});let{w:he,h:Ie,samples:dt,optics:bt,mirror:N}=Te;s.resize(he,Ie,dt,bt,N),i.aspect=ce?he/Ie:j/Le,i.updateProjectionMatrix()}Oe(),addEventListener("resize",Oe);function U(j,Le,he,Ie,dt,bt=1){if(j||f(),!j&&!ce){let ae=h.body.material.uniforms.livery.value;if(Ie>=re&&Ie-re<1/30-.001&&ye.equals(ae))return i;ye.copy(ae),re=Ie}else re=-1/0;let N=!j,P=!N,q=j&&M(j.district),te=ce&&!!dt||!!(dt&&j?.program?.cutaway);if(I0.value=te&&j?j.focus.y+6.5:2e3,q?.roof&&(q.roof.visible=!((j.overview||te)&&j.focus.y<-2)),q&&(q.crown.visible=!te&&!j.overview),m.visible=!j?.district,p.visible=!!j?.district,o.visible=N,a.visible=!N&&P,l.visible=!N,P0.value=Ie,b0.value=P?1:0,C0.value=j?.district||0,N){let ae=J+Math.sin(Ie*.23)*.091;h.group.rotation.y=ae;let X=i.aspect<=7/6;i.fov=X?44:32;let ze=Math.max(.18,ue-oe),de=X?Math.max(6,5.24/i.aspect,3.2/ze):Math.max(5.85,11.27/i.aspect,4.55/ze);i.position.set(-.83*de,1.83+.146*Math.sin(Ie*.36),.558*de),i.up.set(0,1,0),i.lookAt(0,1.07,0),i.setViewOffset(innerWidth,innerHeight,X?innerWidth*.033:-innerWidth*.146,innerHeight*(.5-(oe+ue)/2+(X?0:.022)),innerWidth,innerHeight),gd.value.set(0,0,0),O=0,xd.value=0}else{i.clearViewOffset();let ae=!j.overview&&he===3,X=j.focus||j.me;xd.value=+X.braking,O=D(j);let{forward:ze,up:de}=V.frame(j,F,bt),be=V.sample(X);gd.value.copy(be.p),A(X,O,X===j.me&&!j.archived&&!j.classic?qc(X,j.time):null,be),X.alive||(X.impact=Math.max(0,X.impact-Le*1.6)),H=Math.max(H-Le*3,X.impact*.63,0),E.forEach(({group:Ae,body:xe,shadow:Xe,trail:G,lights:ve},Se)=>{let pe=j.bikes[Se];if(!pe){Ae.visible=!1,G({trail:[]});return}let me=Wr(pe);Se&&xe.material.uniforms.livery.value.copy(me),pe.fall&&(pe.fall.elapsed=(pe.fall.elapsed||0)+Le);let fe=!!pe.fall&&pe.fall.elapsed<.68;if(Ae.visible=(pe.alive||fe)&&!(ae&&X===pe&&!j.intro)&&pe.p.distanceToSquared(X.p)<(j.district?805:380)**2,Ae.visible){let De=pe===X?be:V.sample(pe);Ae.position.copy(De.p),Ae.quaternion.setFromRotationMatrix(I.makeBasis(De.r,De.u,C.copy(De.f).negate())),xe.material.uniforms.distanceRolled.value=De.roll;let{spill:at,source:Ut}=xe.material.uniforms;if(pe.shine?.owner){let lt=pe.shine.owner.i;Ut.value.copy(pe.shine.at),at.value.copy(Wr(j.bikes[lt])).multiplyScalar(1.13-pe.shine.d*.25)}else at.value.setRGB(0,0,0);if(xe.position.y=.095*(1-Math.cos(De.lean))-(pe.landing||0)*.05,xe.rotation.z=-De.lean-(pe.sway||0),xe.rotation.y=0,Se&&(xe.material.uniforms.brake.value=+!!pe.braking),xe.rotation.x=ee(pe.vh*.016,-.19,.22),Xe.position.y=.045-pe.h,Xe.visible=!pe.air&&!pe.bank,fe){let lt=pe.fall.elapsed,Ci=ee(lt/.28,0,1),Ri=Ci*1.52+.21*Math.sin(19*lt)*Math.exp(-lt*3);Ae.position.addScaledVector(pe.f,Math.min(pe.speed,37)*(1-Math.exp(-4.2*lt))*.16),xe.position.y=.48*Ci+Math.abs(Math.sin(lt*18))*.17,xe.rotation.z=-pe.fall.side*Ri,xe.rotation.y=pe.fall.side*lt*1.48,xe.rotation.x=.1*Math.sin(lt*13)}for(let lt of ve)lt.scale.set(pe.braking?3:1.6,pe.boost?1.35:.69,1)}G(pe,X,me,j.overview)}),p.visible&&d(j),T.draw(Le);let Be=ee(F.speed/(j.classic?35:53),0,1),_e=ae?-.68:he===2?11.2:he?5.15:7.32+Be*.54,Ce=ae?1.68:he===2?9.5:he?2.08:4.25,Ge=be.f;if(i.position.copy(be.p).addScaledVector(ze,-_e).addScaledVector(de,Ce),P){j.district||(i.position.x=ee(i.position.x,-155.7,155.7),i.position.z=ee(i.position.z,-155.7,155.7));let Ae=X.air?Qt(X,X.x,X.z,X.y+.02):X.deck;q.height=Ae.height(X.x,X.z),q.fast.value=+Te.fast,q.active.value=Ae.axis||X.bank||j.intro>.01||!Te.reflect?-100:q.height;for(let xe of j.district?j.layout.nearby(i.position.x,i.position.z):fi){if(!xe.contains(i.position.x,i.position.z))continue;let Xe=xe.height(i.position.x,i.position.z);Xe>X.y+2.6&&Xe<i.position.y+1.6&&xe!==X.deck&&(i.position.y=Math.max(X.y+1.5,Xe-1.6))}i.position.y-=.32*X.landing;for(let xe=1;xe<=16;xe++){let Xe=xe/16,G=X.x+(i.position.x-X.x)*Xe,ve=X.z+(i.position.z-X.z)*Xe,Se=!1;for(let pe of j.district?j.layout.nearby(G,ve):fi){if(pe===X.deck&&!X.air||!pe.contains(G,ve))continue;let me=pe.height(G,ve);if(!(me<=X.y+1.6)&&me<X.y+1.4+(i.position.y-X.y-1.4)*Xe+1.05){let fe=Math.max(.12,(xe-1)/16);i.position.x=X.x+fe*(i.position.x-X.x),i.position.z=X.z+fe*(i.position.z-X.z),i.position.y=Math.max(X.y+1.55,Math.min(i.position.y,me-1.24)),Se=!0;break}}if(Se)break}}if(X.bank||X.air&&X.releaseTilt){let Ae=new Q(be.u.x,0,be.u.z);i.position.addScaledVector(Ae,ae?.25:he===2?0:he?-.1:-.55),i.position.y+=Ae.length()*(ae?.18:he?1.38:1.75)}if(i.position.y+=(Math.random()-.5)*.1*H,P&&j.district){let Ae=j.layout?.base??0;X.y>=Ae&&(i.position.y=Math.max(Ae+.85,i.position.y)),lv(i.position,Va(i.position.y)+.65)}if(i.up.copy(de).lerp(new Q(0,1,0),X.bank?.54:.55).addScaledVector(be.r,be.lean*(ae?.14:.073)+(X.sway||0)*.24).normalize(),C.copy(be.p).addScaledVector(ze,2).addScaledVector(Ge,4).addScaledVector(de,.36),he===2&&C.addScaledVector(ze,3.8*ee(i.aspect,.55,1)*de.y*de.y),ae&&C.copy(i.position).addScaledVector(Ge,25).addScaledVector(be.r,be.turn*2.7).addScaledVector(de,-1.34),X.bank){let Ae=X.bank,xe=ae?25:12,Xe=wt(Ae.s+Ae.dir*xe),G=(1-Ae.dx*Xe.dx-Ae.dz*Xe.dz)*Wt;C.addScaledVector(new Q(Ae.dx,0,Ae.dz),G)}if(i.lookAt(C),P&&j.intro>0){let Ae=j.intro*j.intro*(3-2*j.intro);i.position.lerp(j.district?new Q(330,300,420):new Q(116,102,171),Ae),i.up.lerp(new Q(0,1,0),Ae),C.lerp(new Q(0,12,0),Ae),i.lookAt(C)}i.fov=(ae?73:he===2?63:he?61:56)+Be*9+O*7+(i.aspect<1?9:0)}if(j?.overview){let ae=j.focus,X=ae.x,ze=ae.x,de=ae.z,be=ae.z;for(let Ge of j.bikes)!Ge.alive||Ge.p.distanceToSquared(ae.p)>400*400||(X=Math.min(X,Ge.x),ze=Math.max(ze,Ge.x),de=Math.min(de,Ge.z),be=Math.max(be,Ge.z));let Be=new Q((X+ze)/2,Math.max(0,ae.y*.4),(de+be)/2),_e=ee(Math.max((ze-X+46)/i.aspect,be-de+44)*.98,59,Math.min(1540,620/Math.min(1,i.aspect))),Ce=k&&L===ae?1-Math.exp(-Le*4.8):1;L=ae,R.lerp(Be,Ce),k+=(_e-k)*Ce,j.eyeHeight=k,i.position.copy(R),i.position.y+=k,i.position.z+=k*.41,i.up.set(0,1,0),i.lookAt(R),i.fov=65,q.active.value=-100}else k=0;return j&&x(j,Te.h),dt&&dt(i),i.updateProjectionMatrix(),c.position.copy(i.position),c.updateMatrixWorld(),N?h.group.updateMatrixWorld():l.updateMatrixWorld(),s.draw(i,N?u:q.active.value>-90?q:null,j?.overview?0:O,j?.focus.impact||0,P,j?.overview?null:j?.bikes),i}let He=new Set,Ue=!1;function*ke(j){if(!j||He.has(j))return;if(d||(v(),yield),M(j),yield,!Ue){s.prepare(i),yield;for(let he of[0,1,2])E[0].body.userData.lod(he),yield;Ue=!0}y.get(j).group.traverse(he=>{let Ie=he.material?.uniforms?.signs?.value;Ie&&e.initTexture(Ie)}),He.add(j)}return{render:U,prepare:ke,beforeStep(j){V.beforeStep(j,F)},frameGarage(j,Le){(oe!==j||ue!==Le)&&(re=-1/0),oe=j,ue=Le},film(j,Le=!1){ce=j,$=Le,Oe()},track:D,explode:S,reset(){k=0,L=null,V.reset(),T.reset(),H=O=0},orbit(j){re=-1/0,J+=j},grade(j){ie=j,le=1,Oe()},quality(j){ie||le===j||(le=j,Oe())}}}var ge=t=>document.getElementById(t),rt=(t,e)=>{let n=ge(t);n.textContent!==String(e)&&(n.textContent=e)},Jo=(t,e)=>{let n=ge(t);n.hidden!==e&&(n.hidden=e)},fM=(t,e)=>{let n=ge(t);n.disabled!==e&&(n.disabled=e)};ge("bootStatus")||rg();var pi;try{pi=uM(ge("world"))}catch(t){throw rt("loading",w("\u8BF7\u4F7F\u7528\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\u5E76\u5F00\u542F\u786C\u4EF6\u52A0\u901F","Enable hardware acceleration in a WebGL 2 browser.")),t}var Qe="home",B=null,ea=2,Yr=!1,qr=0,Qo=0,oi=0,Kc=0,yM="",wd="",eu="",tu=0,$o=[],_M=o_(ge("map"),()=>{B&&!as.visible()&&_M(B,Et||!B.me.alive,qi[oi])}),qi=["#ff521e","#70ffbc","#ffca32","#efeaff"],mR=w("\u5149\u5899\u6301\u7EED 7 \u79D2\uFF0C\u53CB\u519B\u4E5F\u4F1A\u53D7\u4F24\u3002\u9EC4\u7EFF\u8272\u5761\u9053\u8FDE\u901A\u4E09\u5C42\uFF0C\u5728\u8FB9\u6CBF\u6216\u6D1E\u53E3\u817E\u8DC3\u53EF\u98DE\u964D\u622A\u51FB\u3002\u6253\u5F00\u5730\u56FE\uFF08Z\uFF09\u6216\u4FEF\u89C6\uFF08X\uFF09\u81EA\u52A8\u9A7E\u9A76\uFF0C\u5173\u95ED\u5373\u63A5\u7BA1\u3002","Light walls last 7 seconds and can hit teammates. Use green ramps to change levels or jump near an edge to dive. Map (Z) and overhead view (X) engage autopilot until you close them."),MM=matchMedia("(pointer: coarse) and (hover: none)"),wM=matchMedia("(any-pointer: fine)"),Jc=()=>document.documentElement.dataset.input==="touch";function Sd(t){let e=document.documentElement,n=t?"touch":"keyboard";e.dataset.input!==n&&(e.dataset.input&&iu(),e.dataset.input=n)}function SM(){Sd(MM.matches&&!wM.matches)}SM();var gR=new ResizeObserver(()=>{if(ge("home").hidden)return;let{top:t,bottom:e}=ge("garage").getBoundingClientRect();pi.frameGarage(t/innerHeight,e/innerHeight)});for(let t of["home","garage"])gR.observe(ge(t));!document.documentElement.requestFullscreen&&!document.documentElement.webkitRequestFullscreen&&(ge("full").hidden=!0);function Zr(t){let e=Math.floor(t*100+1e-7),n=i=>String(i).padStart(2,"0");return n(Math.floor(e/6e3))+":"+n(Math.floor(e/100)%60)+"."+n(e%100)}function Kr(){v0(),sd(Yr)}var xR=by(ge("airHUD")),as=__(Zr,()=>bl(!1),j0),ta=Ky(pi,Zr,()=>Yr),TM=ty();function vR(){if(Qe!=="result"||!bi?.audit)return;let{audit:t,reel:e}=bi,n={restore:(i,s)=>(s.alternate??e).restore(i)};TM.open(B,t,e,(i,s)=>ta.open(B,n,i,qi[oi],null,s))}var fr=[];function AM(){if(Qe!=="home")return;Kr();let t=_l[Tt],e=n=>A0(t,n);ta.open(e(),{restore:e},t.clips,qi[oi],()=>os(t,!0))}function EM(){Qe==="result"&&fr.length&&(Kr(),ta.open(B,bi.reel,fr,qi[oi]))}var bi,Un=!1;function G0(){Rs||Qe!=="ride"||B.crashView||as.visible()||(!Et&&B.me.alive&&(B.overview=!1),bl(!0),bd.suspend(),as.open(B,bi,!0,qi[oi]))}var nu=og(document.querySelectorAll("[data-key]"),()=>["start","ride"].includes(Qe)&&!Et&&B.me.alive&&!B.mapPilot,()=>Qe==="ride"&&!B.classic,ge("steer")),iu=nu.clear;function bl(t){iu(),x_(B,Et,t),ge("hud").classList.toggle("piloting",!!B.mapPilot),ge("pilot").hidden=!B.mapPilot,rt("pilot",jc(B)),rt("scope",B.overview?B.mapPilot?w("\u63A5\u7BA1\u9A7E\u9A76","Take over"):w("\u8FD4\u56DE\u9A91\u884C","Ride view"):w("\u6218\u672F\u4FEF\u89C6","Overhead")),ge("scope").setAttribute("aria-pressed",String(!!B.overview))}function bM(){Qe==="result"&&as.open(B,bi,!1,qi[oi])}function CM(){Qe!=="ride"||B.crashView||!Et&&B.me.alive||(B.directed=!1,p_(B))}var Al=1,Rs=!1;function W0(){return Al||B.program.at()[2]}function RM(){if(Qe!=="ride"||B.crashView||!Et&&B.me.alive)return;let t=B.replay?[0,1,2,4,.5,.25]:[1,2,4,.5];Al=t[(t.indexOf(Al)+1)%t.length]}function Td(){if(!B.directed)return;let t=B.bikes[B.program.at()[1]];t.alive&&(B.focus=t),B.program.update()}function IM(){!B?.replay||Qe!=="ride"||(B.overview&&Rd(),B.directed=!B.directed,B.directed&&(ea=2),Td())}function PM(){Rs||!B?.replay||Qe!=="ride"||(El(Cs.seed,!0),Jr("ride"),B.intro=0,bs=0,rt("count",w("\u5B9A\u4F4D\u4E2D","Seeking")))}var Tt=0,$c=0,Et=!1,Cs=!1,Md=-1,hM=new Set,dM=0;function Y0(t){let e=++dM,n=pi.prepare?.(t),i=()=>{window.requestIdleCallback?requestIdleCallback(s,{timeout:160}):setTimeout(s,55)};function s(){if(e!==dM||document.hidden||!t||Qe!=="home"&&!(Qe==="start"&&B.district===t&&qr>.65))return;if(n&&!n.next().done)return i();if(hM.has(Tt)||B?.replay)return;hM.add(Tt);let r=or(!0,void 0,1,Tt,t);r.step(1/120,null),r.step(1/120,null)}i()}var Cl=u_(Zr,Y0);function Wi(t){Tt=t,LM()}function kM(){$c=($c+1)%3,bd.reset(),pi.grade($c),ge("gradeValue").textContent=[w("\u81EA\u52A8","Auto"),w("\u6D41\u7545","Fast"),w("\u7CBE\u7EC6","High")][$c]}function os(t=!1,e=!1,n,i){Un=e,t===!0&&Wi(1),Cs=t,Et=!0,El(n,!1,i)}function yR(t){Wi(t.mode),os(!1,!0,t.seed,t)}function j0(){if(Et||Qe!=="ride")return;let t=O1(B);t&&(eu=t+" \xB7 "+{cover:w("\u9644\u8FD1\u961F\u53CB\u62E9\u673A\u63A9\u62A4","Nearby riders can assist"),guide:w("\u9752\u6807\u662F\u76EE\u6807","Cyan marks the rival"),ignore:w("\u961F\u53CB\u72EC\u7ACB\u884C\u52A8","Squad riding independently")}[B.squadMode],tu=B.time+1.5,As("pass"))}function zM(){Un||!["ride","start","pause"].includes(Qe)||!Et||!B||!B.me.alive||(Et=!1,Al=1,B.focus=B.me,B.overview=!1,bl(!1),ge("hud").classList.remove("observing"),ge("broadcastBar").hidden=!0,B.me.squad.runner===B.me&&(B.me.shortcut=null,B.me.squad.runner=null),Cs=!1,B.assisted=!0,ge("watching").hidden=!0,ge("order").hidden=Tt!==0||B.allies<2||Qe!=="ride")}function LM(){rt("watchMode",ts[Tt]),rt("reelTitle",ts[Tt]+" \xB7 "+Is(_l[Tt].clips[0].title)),rt("reelSeed","#"+_l[Tt].seed);for(let[t,e]of[...ge("formats").children].entries())e.setAttribute("aria-pressed",String(t===Tt));rt("info",[w("\u4E0E\u4F60\u7684\u961F\u53CB\u901A\u8FC7\u6218\u672F\u914D\u5408\u6218\u80DC\u6240\u6709\u654C\u4EBA","Use team tactics to defeat every rival"),w("\u5728\u6700\u9876\u5C16\u7684\u8F66\u961F\u56F4\u653B\u4E0B\u5B58\u6D3B","Survive the best squad\u2019s onslaught"),w("12 \u4EBA\u6DF7\u6218\u3000\xB7\u3000\u6D3B\u5230\u6700\u540E","12 riders  \xB7  Last rider standing")][Tt])}qi.forEach((t,e)=>{let n=document.createElement("button");n.className="swatch",n.style.setProperty("--ink",t),n.title=[w("\u7194\u6A59","Molten orange"),w("\u8584\u8377","Mint"),w("\u7425\u73C0","Amber"),w("\u51B0\u767D","Ice white")][e],n.setAttribute("aria-label",n.title),n.setAttribute("aria-pressed",String(e===oi)),n.onclick=()=>{oi=e,ur.value.copy(Wn(t)),document.querySelectorAll(".swatch").forEach((i,s)=>i.setAttribute("aria-pressed",String(s===e))),As("ui")},ge("paints").append(n)});function Jr(t){as.close(),iu(),Qe=t,ge("layer").dataset.screen=t,ge("layer").firstElementChild.scrollTop=0,ge("copy").scrollTop=0,ge("home").hidden=!["home","guide"].includes(t),ge("home").inert=t==="guide",ge("tools").hidden=t!=="home",ge("hud").hidden=!["start","ride","end"].includes(t),ge("layer").hidden=!["guide","pause","result"].includes(t),t!=="ride"&&cr(null)}function B0(t,e,n){Rs||(Un&&(e==="crash"?t=n.name+w("\u3000\u51FA\u5C40"," is out"):n||(t="")),(!n||!n.i||e==="crash")&&As(e),n&&["crash","bump","graze","hit","ceiling"].includes(e)&&pi.explode(n,e==="crash"?140:e==="graze"?21:43),e==="crash"?n.i===0?(wd=t,$o.push({text:t,at:B.time})):$o.push({text:t,at:B.time}):t&&(eu=t,tu=B.time+.82))}function _R(t){if(Et||B.mapPilot||Qe!=="ride")return;let e=ge("moment");rt("momentText",Is(pl[t])),e.dataset.kind=t,e.hidden=!1,e.getAnimations().forEach(i=>i.cancel());let n=matchMedia("(prefers-reduced-motion: reduce)").matches;e.animate([{opacity:0,translate:n?"none":"0 9px"},{opacity:1,translate:"none",offset:.11},{opacity:1,offset:.77},{opacity:0}],{duration:1550,easing:"ease-out"}),As("moment")}function Z0(){return B.wallExample?w("\u8D34\u5899\u6F14\u793A","Wall run"):B.replay?w("\u7CBE\u9009\u56DE\u653E","Replay"):B.originalHunters?w("\u65E7\u7248\u8FFD\u51FB","Original hunters"):w("\u7EAF\u89C2\u6218","Spectator")}function El(t,e=!1,n){Un&&!n&&B?.wallExample&&(n=Br),n===Br&&(t=Br.seed),Rs=e,Kr();let i=Cs===!0,s=!!Cs&&!i;Al=s?0:1,B=i?Gh(!0,B0,598945,1):s?A0(Cs,B0):or(!0,B0,t??1+Math.floor(Math.random()*9999999),Tt,n?.arena??Cl.district),B.classic=i,B.wallExample=n===Br,B.broadcast=Un&&!B.wallExample,s&&(B.program=E_(B,Cs),B.directed=!0,Td(),rt("jumpClip",Cs===T0?w("\u770B\u5939\u51FB","Jump to pincer"):w("\u8DF3\u5230\u7CBE\u5F69\u65F6\u523B","Skip to highlight"))),ge("autoCam").hidden=ge("jumpClip").hidden=!s,Un&&(B.me.name=B.wallExample?"RIDER":"APEX"),n&&(B.originalPilot=n.originalPilot,B.originalHunters=n.mode===1,B.watchTarget=B.bikes[n.target],B.focus=B.watchTarget),fr=[],ge("moment").hidden=!0,bi=d_(B,_R),ge("hud").classList.toggle("observing",Et),ge("watching").disabled=Un,ge("broadcastBar").hidden=!0,ge("sign").hidden=!0,ge("sign").label=null,ge("scope").hidden=!B.district,bl(!1),B.assisted=Et,Md=-1,q0=-1,ge("watching").hidden=!Et,ge("order").hidden=Tt!==0||Et,rt("watching",Un?Z0()+"\u3000/\u3000"+B.focus.name:(i?w("\u7ECF\u5178\u56DE\u653E 3.0\u3000#","Classic 3.0 #"):w("AI \u89C2\u6218\u3000#","AI match #"))+B.seed+w("\u3000/\u3000T \u63A5\u7BA1"," / T to ride")),rt("total","/ "+B.left),Cs&&(ea=2),pi.reset(),B.intro=1,ge("jumpKey").hidden=ge("jumpTouch").hidden=!1,ge("tier").hidden=ge("ready").hidden=!1,Jr("start"),qr=2.95,Y0(B.district),Qo=performance.now(),Kc=0,wd="",eu="",tu=0,$o.length=0,rt("posLabel",w("\u5B58\u6D3B","Alive")),rt("note",""),rt("count","3"),Rs||As("tick"),OM()}function Ad(t,e,n,i){rt("tag",t),rt("title",e),ge("copy").innerHTML=n,ge("resume").firstElementChild.textContent=i,ge("resultScores").hidden=!0,ge("again").hidden=Qe!=="pause",ge("highlights").hidden=Qe!=="result",ge("review").hidden=Qe!=="result",ge("reviewHunt").hidden=Qe!=="result"||!bi?.audit,ge("back").hidden=Qe==="guide",ge("back").querySelector("small").textContent=Qe==="pause"?"B":"ESC"}function DM(){Jr("guide"),Ad(w("\u8F66\u624B\u624B\u518C\u3000/\u30005.0","RIDER MANUAL\u3000/\u30005.0"),w("\u9A7E\u9A76\u6307\u5357","Rider Guide"),hr?`
 <article class="keyboardGuide"><b>\u952E\u76D8\u9A7E\u9A76</b>\u3000A / D \u8F6C\u5411\uFF0CW \u52A0\u901F\uFF0CS \u5239\u8F66\u3002\u6309 Shift \u51B2\u523A\uFF0C\u7A7A\u683C\u817E\u8DC3\uFF0CC \u5207\u6362\u89C6\u89D2\u3002\u677E\u5F00\u6CB9\u95E8\u540E\u81EA\u52A8\u5DE1\u822A\u3002</article>
 <article class="touchGuide"><b>\u624B\u673A\u9A7E\u9A76</b>\u3000\u7528\u4E00\u6839\u62C7\u6307\u5728\u5DE6\u4E0B\u65B9\u6ED1\u6746\u4E0A\u5DE6\u53F3\u6ED1\u52A8\u3002\u8F7B\u63A8\u5FAE\u8C03\uFF0C\u63A8\u5230\u4E24\u7AEF\u6025\u8F6C\uFF0C\u6ED1\u8FC7\u4E2D\u70B9\u5C31\u80FD\u6362\u5411\uFF0C\u677E\u5F00\u56DE\u6B63\u3002\u8D5B\u8F66\u4F1A\u81EA\u52A8\u5DE1\u822A\u3002\u53F3\u624B\u53EF\u540C\u65F6\u52A0\u901F\u3001\u5239\u8F66\u3001\u817E\u8DC3\u6216\u51B2\u523A\u3002\u70B9\u76F8\u673A\u5207\u6362\u89C6\u89D2\u3002</article>
 <article><b>\u8F66\u961F\u6218 \xB7 Q</b>\u3000\u6309 Q \u6216\u70B9\u5F53\u524D\u6A21\u5F0F\u5FAA\u73AF\u5207\u6362\uFF0C\u672C\u5C40\u6301\u7EED\u751F\u6548\u3002\u9ED8\u8BA4\u300C\u63A9\u62A4\u6211\u300D\uFF0C\u961F\u53CB\u9884\u5224\u4F60\u7684\u8DEF\u7EBF\u5E76\u8BA9\u884C\uFF0C\u53D7\u8FFD\u51FB\u65F6\u7531\u4E00\u540D\u5408\u9002\u7684\u961F\u53CB\u5C1D\u8BD5\u89E3\u56F4\u3002\u300C\u6307\u6325\u6211\u300D\u7528\u9752\u8272\u4E09\u89D2\u548C\u96F7\u8FBE\u5149\u5708\u6807\u51FA\u5BF9\u624B\u3002\u7BAD\u5934\u53EA\u6307\u5927\u81F4\u65B9\u5411\u3002\u4FA7\u7FFC\u8DDF\u8FDB\u65F6\u8D34\u8FD1\u5BF9\u624B\uFF0C\u5B88\u4F4F\u4FA7\u8DEF\u65F6\u7ED9\u961F\u53CB\u7559\u51FA\u6A2A\u5207\u7A7A\u95F4\u3002\u770B\u5230\u300C\u6A2A\u5207\u5C01\u8DEF\u300D\uFF0C\u81EA\u5DF1\u5224\u65AD\u4F55\u65F6\u5207\u5230\u5BF9\u624B\u524D\u9762\u3002\u9047\u9669\u5148\u907F\u969C\u3002\u300C\u5FFD\u7565\u6211\u300D\u8BA9\u5176\u4F59\u4E09\u4EBA\u72EC\u7ACB\u7EC4\u961F\u3002\u5DF2\u7ECF\u7559\u4E0B\u7684\u53CB\u519B\u5149\u5899\u4ECD\u6709\u4F24\u5BB3\u3002</article>
 <article><b>\u6218\u672F\u6258\u7BA1</b>\u3000\u70B9\u5C0F\u5730\u56FE\uFF08Z\uFF09\u6216\u6218\u672F\u4FEF\u89C6\uFF08X\uFF09\u81EA\u52A8\u9A7E\u9A76\u3002\u5730\u56FE\u4E2D\u53EF\u70B9\u8F66\u624B\u67E5\u770B\u914D\u5408\uFF0C\u4E5F\u80FD\u5207\u6362\u8F66\u961F\u6A21\u5F0F\u3002\u65E0\u961F\u53CB\u6216\u9009\u62E9\u300C\u5FFD\u7565\u6211\u300D\u65F6\u72EC\u7ACB\u9A7E\u9A76\u3002\u70B9\u300C\u63A5\u7BA1\u9A7E\u9A76\u300D\u6216\u518D\u6309\u539F\u952E\u8FD4\u56DE\u3002\u5F00\u56FE\u671F\u95F4\u4ECD\u4F1A\u51FA\u5C40\u3002</article>
 <article><b>\u5149\u5899\u751F\u5B58</b>\u3000\u540C\u8272\u4E3A\u961F\u53CB\uFF0C\u53CB\u519B\u5149\u5899\u540C\u6837\u81F4\u547D\u3002\u6BCF\u6BB5\u5899\u4FDD\u7559 ${tn} \u79D2\uFF0C\u51FA\u5C40\u540E\u4ECD\u7136\u6709\u6548\u3002\u6D45\u89D2\u53EF\u6ED1\u5F00\uFF0C\u6B63\u649E\u5916\u5899\u6216\u9AD8\u901F\u649E\u5165\u5149\u5899\u4F1A\u51FA\u5C40\u3002\u6309\u7A7A\u683C\u8DC3\u5347\uFF0C\u9760\u8FD1\u9AD8\u53F0\u8FB9\u6CBF\u6309\u7A7A\u683C\u98DE\u964D\u3002\u6D88\u8017 32% \u80FD\u91CF\uFF0C\u51B7\u5374 6 \u79D2\u3002</article>
 <article><b>\u63A7\u901F</b>\u3000\u751F\u5B58\u6A21\u5F0F\u4E0B\uFF0C\u677E\u6CB9\u95E8\u4EE5 130 km/h \u5DE1\u822A\u3002\u6309\u4F4F W \u63D0\u5230 162\uFF0C\u51B2\u523A\u6700\u9AD8 205\u3002\u5165\u5F2F\u70B9\u5239 S \u6536\u7D27\u8F6C\u5F2F\uFF0C\u6309\u4F4F\u964D\u81F3 90\u3002\u5239\u8F66\u4F18\u5148\u4E8E\u51B2\u523A\u3002</article>
 <article><b>\u6DF1\u7A7A\u67A2\u7EBD</b>\u3000${2*gt} \xD7 ${2*gt} \u7C73\u7684\u4E09\u5C42\u7ACB\u4F53\u7ADE\u6280\u573A\uFF1A\u5730\u9762\u300116 \u7C73\u4E2D\u5C42\u300132 \u7C73\u9876\u5C42\u3002\u6240\u6709\u8F66\u961F\u548C\u8F66\u624B\u90FD\u4ECE\u5730\u9762\u51FA\u53D1\uFF0C\u5404\u81EA\u7AD9\u5728\u573A\u5730\u56DB\u5468\u4E0D\u540C\u7684\u4F4D\u7F6E\u3002\u4E2D\u5C42\u662F\u4E00\u5708\u5BBD 114 \u7C73\u7684\u73AF\u5F62\u5E73\u53F0\uFF0C\u9876\u5C42\u738B\u5EA7\u60AC\u5728\u4E2D\u592E\u5185\u5EAD\u4E0A\u7A7A\uFF0C\u4E24\u5C42\u90FD\u662F\u534A\u900F\u660E\u7684\u7F51\u683C\u73BB\u7483\uFF0C\u4E0A\u4E0B\u5C42\u7684\u8F66\u548C\u5149\u5899\u4E92\u76F8\u770B\u5F97\u89C1\u3002\u9EC4\u7EFF\u8272\u5761\u9053\u8FDE\u901A\u5404\u5C42\uFF1A\u5916\u5708\u5730\u9762\u767B\u4E0A\u4E2D\u5C42\uFF0C\u4E2D\u5C42\u5F15\u6865\u767B\u4E0A\u738B\u5EA7\uFF0C\u5185\u5EAD\u5761\u5728\u4E2D\u5C42\u4E0E\u5185\u5EAD\u5730\u9762\u4E4B\u95F4\u5F80\u8FD4\u3002\u4E2D\u5C42\u6BCF\u8FB9\u548C\u738B\u5EA7\u4E2D\u592E\u5404\u6709\u4E00\u4E2A\u6D1E\u53E3\uFF0C\u5730\u9762\u4E0A\u7684\u9EC4\u7EFF\u8272\u65B9\u6846\u6807\u51FA\u843D\u70B9\uFF1B\u4EFB\u4F55\u8FB9\u6CBF\u548C\u6D1E\u53E3\u90FD\u80FD\u76F4\u63A5\u843D\u4E0B\uFF0C\u9760\u8FD1\u65F6\u6309\u7A7A\u683C\u98DE\u964D\uFF0C\u4ECE\u9AD8\u5904\u622A\u51FB\u4E0B\u65B9\u7684\u5BF9\u624B\u3002\u5916\u5708\u5F27\u5F62\u5899\u53EF\u4EE5\u8D34\u58C1\uFF1A\u65F6\u901F\u8FBE\u5230 144 km/h \u540E\u659C\u5207\u5916\u6CBF\uFF0C\u5411\u573A\u5185\u8F6C\u5411\u79BB\u5899\uFF0C\u6216\u6309\u7A7A\u683C\u8E6C\u79BB\u3002\u6309 X \u5207\u6362\u6218\u672F\u4FEF\u89C6\u3002</article>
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
 <article><b>Team Battle \xB7 Q</b> Press Q or tap the current mode to cycle. You start in Cover Me. Teammates try to leave your line clear and one nearby rider can intercept a pursuer. In Guide Me, cyan marks the rival. The arrow gives a rough direction. Hold your flank while your partner cuts. On \u201CCut across\u201D, choose your moment to cross ahead. Avoid hazards first. In Ignore Me, the other three ride as a squad of their own. Your choice lasts until you switch or restart.</article>
 <article><b>Autopilot</b> Open the map (Z) or overhead view (X) to hand over control. Select riders to see assignments. Autopilot rides independently in Ignore Me or with no teammates left. Choose Take over or press the same key again to return. You can still be eliminated.</article>
 <article><b>Light walls</b> Matching colors are teammates. All walls are lethal, even your own. They last ${tn} seconds, even after a crash. Glancing hits can slide off. Press Space to jump or dive near an edge. Each jump costs 32% energy and takes 6 seconds to recharge.</article>
 <article><b>Speed</b> Cruise at 130 km/h. Hold W for 162 or boost up to 205. Tap S to tighten a turn or hold it to slow to 90. Braking overrides boost.</article>
 <article><b>Deep Space Nexus</b> The arena spans ${2*gt} \xD7 ${2*gt} m. Everyone starts at ground level. Green ramps connect the outer floor to the 114 m wide terrace at 16 m, the terrace to the central crown at 32 m, and the terrace to the inner court. Both decks are transparent. Green frames mark the shafts below. Drop through an opening or dive off an edge to intercept riders below. Approach the curved outer wall at an angle at 144 km/h or faster to ride it. Steer inward or jump to detach.</article>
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
 <div class="row">Pause / Restart / Sound<strong>Esc / R / M</strong></div>`,w("\u8FD4\u56DE\u8F66\u5E93","Garage"))}function Cd(){["ride","start"].includes(Qe)&&(yM=Qe,Jr("pause"),Ad(w("\u6682\u505C\u83DC\u5355","SESSION PAUSED"),w("\u6BD4\u8D5B\u6682\u505C","Paused"),`<article>${(B.district?B.layout.name:w("\u7ECF\u5178\u56DE\u653E","Classic replay"))+w("\u3000 /\u3000\u5269\u4F59 "," / ")+B.left+w(" \u8F86"," left")}\u3000 \xB7\u3000${Zr(B.time)}</article>
 <article>${Et?(B.wallExample?w("\u72EC\u884C\u8F66\u6309\u5F55\u5236\u7684\u64CD\u4F5C\u6301\u7EED\u8D34\u5899\uFF0C\u56DB\u540D\u8FFD\u5175\u5B9E\u65F6\u9A7E\u9A76\u3002","The solo rider follows recorded inputs. The four hunters drive live. "):Un?w("\u7EAF\u89C2\u6218\uFF0C\u5168\u573A\u7531 AI \u9A7E\u9A76\u3002","All riders are AI-controlled. "):w("AI \u89C2\u6218\uFF0C\u6309 T \u63A5\u7BA1\u539F\u8F66\u624B\u3002","Press T to take over your bike. "))+w("\u6309 Z \u663E\u793A\u5B9E\u65F6\u6218\u672F\uFF0CN \u5207\u6362\u8F66\u624B\uFF0CC \u5207\u6362\u89C6\u89D2\u3002","Z opens tactics, N switches riders and C changes the camera."):B.classic?w("\u7ECF\u5178 3.0 \u56DE\u653E\u4FDD\u7559\u539F\u59CB\u573A\u5730\u4E0E 13 \u79D2\u5149\u5899\u3002","Classic 3.0 retains the original arena and 13-second walls."):B.layout.top===2?mR:B.layout.description}</article>
 <div class="row">${w("\u58F0\u97F3","Sound")} <button id="sMute">${Yr?w("\u5173\u95ED","Off"):w("\u5F00\u542F","On")}\u3000 [ M ]</button></div><div class="row">${w("\u89C6\u89D2","Camera")} <button id="sCam">${NM()}\u3000 [ C ]</button></div>`,w("\u7EE7\u7EED\u6BD4\u8D5B","Resume")),ge("sMute").onclick=K0,ge("sCam").onclick=J0)}function K0(){Yr=!Yr,Kr(),sd(Yr),ge("wave").setAttribute("d",Yr?"M16 9l6 6m0-6-6 6":"M15 8q4 4 0 8m3-11q7 7 0 14"),ge("sMute")&&rt("sMute",(Yr?w("\u5173\u95ED","Off"):w("\u5F00\u542F","On"))+"\u3000 [ M ]")}function NM(){return ea===2?w("\u9AD8\u4F4D\u8DDF\u8F66","High chase"):w("\u7B2C\u4E00\u4EBA\u79F0","First person")}function J0(){B&&(B.directed=!1),B?.overview&&Rd(),ea=ea===2?3:2,ge("sCam")&&rt("sCam",NM()+"\u3000 [ C ]")}function MR(){if(Jr("result"),fr=Ty(B,bi.reel.clips(),Et),ge("highlights").disabled=!fr.length,ge("highlights").firstElementChild.textContent=fr.length?w("\u7CBE\u5F69\u56DE\u653E\u3000\xB7\u3000","Highlights \xB7 ")+au(fr.length):w("\u672C\u5C40\u6682\u65E0\u7CBE\u5F69\u7247\u6BB5","No highlights this match"),ge("highlights").lastElementChild.hidden=!fr.length,bi.audit){let o=4-bi.audit.losses.length;ge("reviewHunt").firstElementChild.textContent=w("\u56DB\u8F66\u590D\u76D8 \xB7 \u5B58\u6D3B ","Hunter review \xB7 Survived ")+o+" / 4"}let t=!Un&&B.rank===1&&B.allies>0;t&&As("win");let e=(o,a)=>'<div class="row">'+o+"<strong>"+a+"</strong></div>",n=0,i=!1;try{let o="rift.1.wins."+Tt;n=+localStorage.getItem(o),!B.assisted&&t&&(n=n+1,localStorage.setItem(o,String(n)),i=!0)}catch{n=0}if(Un){let o=B.bikes.find(l=>l.alive),a=o?Tt===0?[w("A \u961F","Team A"),w("B \u961F","Team B"),w("C \u961F","Team C"),w("D \u961F","Team D")][o.team]:Tt===1?o.team?w("\u8FFD\u51FB\u961F","Hunters"):w("\u72EC\u884C\u8F66\u624B","Solo rider"):o.name:"";Ad(ts[Tt]+"   /   "+Z0(),o?a+w("\u83B7\u80DC",Tt===1&&o.team?" win":" wins"):w("\u5168\u5458\u51FA\u5C40","No survivors"),e(w("\u6BD4\u8D5B\u65F6\u957F","Duration"),Zr(B.time))+e(w("\u5B58\u6D3B\u8F66\u624B","Riders left"),B.left+" / "+B.bikes.length)+e(w("\u5BF9\u5C40\u7F16\u53F7","Match"),"#"+B.seed),B.replay||B.wallExample?w("\u91CD\u770B\u672C\u5C40","Replay match"):w("\u518D\u770B\u4E00\u5C40","Watch another"));return}let s=Cl.book.submit(B),r=e(w("\u4E2A\u4EBA\u5B58\u6D3B","Survival time"),Zr(B.me.deadAt??B.time))+e(Tt===0?w("\u5168\u961F\u5C01\u9501","Team eliminations"):w("\u5C01\u9501\u5BF9\u624B","Eliminations"),B.me.squad.reduce((o,a)=>o+a.kills,0))+e(w("\u5BF9\u5C40\u7F16\u53F7","Match"),"#"+B.seed)+(!Et&&!B.classic?e(w("\u672C\u5C40\u79F0\u53F7","Title"),qc(B.me,B.time).name):"")+(n?e(w("\u7D2F\u8BA1\u80DC\u573A","Total wins"),n):"");Tt===1&&!B.classic&&!Et&&(r+=s?e(s.best?w("\u5237\u65B0\u7EAA\u5F55","New record"):w("\u672C\u673A\u6700\u4F73","Local best"),Zr(s.record.ticks/120)):"<article>"+w("\u63A5\u7BA1\u6216\u6258\u7BA1\u7684\u5BF9\u5C40\u4E0D\u8BA1\u5165\u751F\u5B58\u699C\u3002","Takeovers and autopilot runs are unranked.")+"</article>"),Ad((B.classic?w("\u7ECF\u5178 3.0","Classic 3.0"):ts[Tt])+"   /   "+(Et?w("AI \u89C2\u6218","AI match"):w("\u751F\u5B58\u8D5B","SURVIVAL")),t?Tt===0?w("\u8F66\u961F\u80DC\u5229","Team victory"):w("\u6700\u540E\u751F\u8FD8","Last rider"):B.left?Tt===1?w("\u7A81\u56F4\u5931\u8D25","Caught"):(Tt===0?w("\u8F66\u961F","Team "):"")+w("\u7B2C "+B.rank+" \u540D","Rank #"+B.rank):w("\u5168\u5458\u51FA\u5C40","No survivors"),(wd?"<article>"+wd+"</article>":"")+r,Et?w("\u518D\u6B21\u89C2\u6218","Watch again"):w("\u518D\u6765\u4E00\u5C40","Play again")),Tt===1&&!B.classic&&!Et&&(ge("resultScores").hidden=!1,rt("resultScores",B.layout.name+w(" \xB7 \u751F\u5B58\u699C"," \xB7 Scores")+(s?.rank?"  #"+s.rank:"")+(s?.temporary?w(" \xB7 \u4E34\u65F6"," \xB7 Session"):"")+"  \u2197"))}function Ed(){Rs=!1,Un=Et=Cs=!1,fr=[],bi=null,ge("watching").hidden=!0,ea=2,Jr("home"),B=null,pi.reset(),Y0(Cl.district)}function X0(){Qe==="pause"?(Jr(yM),Qo=performance.now(),Kr()):Qe==="guide"?Ed():["home","result"].includes(Qe)&&El()}function UM(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?document.documentElement.requestFullscreen().catch(()=>ge("full").hidden=!0):document.documentElement.webkitRequestFullscreen?.()}var Xi=ge("broadcast");function pM(t){rt("broadcastTitle",t?w("\u56DE\u653E","Replays"):w("\u89C2\u6218","Spectate"));for(let e of["observe","watch","watchMode"])ge(e).hidden=t;for(let e of["library","spotlight","featured"])ge(e).hidden=!t;Xi.classList.toggle("replays",t),t&&!ge("tacticGrid").childElementCount&&e_(ge("tacticGrid"),e=>{Xi.close(),Kr(),ta.open(null,{restore:Qy},_0,qi[oi],yR,e)}),Xi.showModal(),Xi.scrollTop=0}Xi.onclick=t=>{if(t.target!==Xi)return;let{left:e,right:n,top:i,bottom:s}=Xi.getBoundingClientRect();(t.clientX<e||t.clientX>n||t.clientY<i||t.clientY>s)&&Xi.close()};for(let[t,e]of Object.entries({start:El,hold:Cd,order:j0,spectate:()=>pM(!1),replays:()=>pM(!0),dismiss:()=>Xi.close(),observe:()=>os(!1,!0),intel:G0,switchCam:CM,rate:RM,autoCam:IM,jumpClip:PM,highlights:EM,reviewHunt:vR,review:bM,scope:Rd,liveMap:G0,angle:J0,grade:kM,watch:()=>os(),featured:()=>os(!0),spotlight:AM,watching:zM,squad:()=>Wi(0),hunt:()=>Wi(1),solo:()=>Wi(2),resultScores:()=>Cl.show("leaderboard"),resume:X0,help:DM,again:El,back:Ed,audio:K0,full:UM}))ge(t).onclick=()=>{Xi.open&&t!=="dismiss"&&Xi.close(),e(),ge(t).blur()};var Qc=null;ge("garage").onpointerdown=t=>{Qc=t.clientX,t.currentTarget.setPointerCapture(t.pointerId)};ge("garage").onpointermove=t=>{Qc!==null&&(pi.orbit((t.clientX-Qc)*.009),Qc=t.clientX)};ge("garage").onlostpointercapture=()=>Qc=null;ge("touch").oncontextmenu=t=>t.preventDefault();function FM(){Jc()&&iu()}addEventListener("orientationchange",FM);matchMedia("(orientation: portrait)").addEventListener("change",FM);for(let t of[MM,wM])t.addEventListener("change",SM);addEventListener("pointerdown",t=>{t.pointerType==="touch"?Sd(!0):t.pointerType==="mouse"&&Sd(!1)},!0);addEventListener("keydown",t=>{let e=t.code;if(!(t.metaKey||t.altKey||t.ctrlKey)&&(/^(Key[WASDQ]|Arrow.*|Space|Enter|ShiftLeft|ShiftRight)$/.test(e)&&Sd(!1),!(Cl.panel.open||TM.panel.open))){if(Xi.open){!ge("observe").hidden&&!t.repeat&&(e==="KeyO"||e==="KeyV")&&ge(e==="KeyO"?"observe":"watch").click();return}if(!(ta.visible()||as.key(t))){if(e==="KeyH"&&Qe==="result"){EM();return}(e==="Enter"||e==="Space"&&Qe==="home")&&document.activeElement?.tagName==="BUTTON"&&document.activeElement.matches(":focus-visible")&&!document.activeElement.closest("[hidden]")||((e.startsWith("Arrow")||["Space","Enter","Escape"].includes(e))&&t.preventDefault(),!t.repeat&&(nu.down(e),e==="KeyZ"&&G0(),e==="KeyL"&&bM(),e==="KeyN"&&CM(),e==="KeyY"&&RM(),e==="KeyD"&&IM(),e==="KeyJ"&&PM(),e==="KeyO"&&Qe==="home"&&os(!1,!0),e==="KeyT"&&zM(),e==="KeyQ"&&j0(),e==="KeyX"&&Rd(),e==="KeyV"&&Qe==="home"&&os(),e==="KeyG"&&kM(),e==="KeyM"&&K0(),e==="KeyF"&&UM(),e==="KeyC"&&J0(),e==="Enter"&&X0(),e==="KeyR"&&["pause","ride","result","end","start"].includes(Qe)&&El(),e==="KeyB"&&Qe==="pause"&&Ed(),(e==="Escape"||e==="KeyP")&&(Qe==="pause"?X0():["guide","result"].includes(Qe)?Ed():Cd()),Qe==="home"&&(["KeyA","ArrowLeft"].includes(e)&&Wi((Tt+2)%3),["KeyD","ArrowRight"].includes(e)&&Wi((Tt+1)%3),e==="KeyH"&&DM())))}}});addEventListener("keyup",t=>nu.up(t.code));addEventListener("blur",()=>{iu(),Cd()});document.addEventListener("visibilitychange",()=>{document.hidden&&Cd(),Qo=performance.now()});function Rd(){!B?.district||B.crashView||!["start","ride","pause"].includes(Qe)||(B.directed=!1,B.overview=!B.overview,bl(!1))}function wR(t){let e=ge("sign"),n="",i=es(B);if(i)n=o1(B);else if(!t.bank&&t.alive){if(t.deck.road&&!t.air){let r=t.deck.road,o=r.s(t.x,t.z),a=t.f.x*r.dx+t.f.z*r.dz>0?r.span-o:o;n=r.label+w("\u3000 /\u3000 \u51FA\u53E3 "," / Exit ")+Math.max(0,Math.round(a))+" M"}else if(!t.air&&t.y>=B.layout.base-.01){let r=165;for(let o of B.layout.mouths){if(Math.abs(o.y-t.y)>1)continue;let a=o.x-t.x,l=o.z-t.z,c=a*t.f.x+l*t.f.z,u=a*t.r.x+l*t.r.z;c>24&&c<r&&Math.abs(u)<85&&c>Math.abs(u)*.65&&t.f.x*o.fx+t.f.z*o.fz>.38&&(r=c,n=(u<-9?w("\u2196\u3000\u5DE6\u5207","\u2196 Bear left"):u>9?w("\u53F3\u5207\u3000\u2197","Bear right \u2197"):w("\u2191\u3000\u76F4\u884C","\u2191 Straight"))+"\u3000 /\u3000 "+(o.road.kind==="tunnel"?o.up?w("\u4E0A\u884C ","Up "):w("\u4E0B\u884C ","Down "):"")+o.road.label+"\u3000 "+Math.round(Math.hypot(a,l))+" M")}if(!n&&t.y<-8){let o=1/0;for(let a of B.layout.mouths){if(!a.up||Math.abs(a.y-t.y)>1)continue;let l={x:a.x-a.fx*32,z:a.z-a.fz*32,y:a.y},{direction:c,metres:u}=mc(t,l);u>=o||(o=u,n=c+w(" \xB7 \u4E0A\u884C\u901A\u9053 "," \xB7 Exit ")+String(a.road.id).padStart(2,"0")+" \xB7 "+Math.round(Math.hypot(a.x-t.x,a.z-t.z))+" M")}}}}let s=t.squad.runner;if(!n&&s?.alive&&s.shortcut&&s!==t&&Tt!==2){let r=s.shortcut;n=s.name+(r.arrived?w("\u3000\u524D\u65B9\u62E6\u622A\u3000"," intercepting "):w("\u3000\u659C\u6865\u8FC2\u56DE\u3000"," flanking "))+r.enemy.name}if(e.hidden===!!n&&(e.hidden=!n),n){let r=i?"mark":"chord";e.dataset.kind!==r&&(e.dataset.kind=r,e.label=null,e.replaceChildren(document.createElement("b"))),e.firstChild.textContent!==n&&(e.firstChild.textContent=n)}}var q0=-1,mM,gM;function OM(){B.crashView&&B.mapPilot&&(B.overview=!1,as.close()),Jo("destroyed",!B.crashView),fM("scope",!!B.crashView),B.mapPilot&&(!B.me.alive||B.over)&&bl(!1),B.mapPilot&&rt("pilot",jc(B)),fM("liveMap",Qe!=="ride"||Rs||!!B.crashView);let t=B.focus,e=q0!==B.left||mM!==oi||gM!==Un;if(e){q0=B.left,mM=oi,gM=Un;let a=B.elites?.filter(l=>l.alive).map(l=>l.name).join("\u3000");rt("elite",a?w("\u7CBE\u82F1\u3000","Elite  ")+a:"")}let n=t.alive&&(t.stress>.28||Math.abs(t.sway||0)>.19);ge("recovery").classList.toggle("onRail",!!t.bank&&!n),Jo("recovery",!n&&!t.bank),(n||t.bank)&&rt("recovery",n?w("\u5E73\u8861\u3000","Balance  ")+Math.round(Math.max(0,1-t.stress)*100)+"%":(t.bank.bend?w("\u8D34\u58C1\u8FC7\u5F2F","Banked turn"):w("\u8D34\u58C1\u884C\u9A76","Wall ride"))+(Jc()?w("\u3000/\u3000\u817E\u8DC3\u8E6C\u79BB"," / Jump off"):w("\u3000/\u3000\u7A7A\u683C \u8E6C\u79BB"," / Space to jump off")));let i=B.left===2&&B.teams===2&&t.alive&&!B.classic;if(i){let a=B.bikes.find(l=>l.alive&&l!==t);rt("status",w("\u6700\u7EC8\u5BF9\u51B3\u3000/\u3000","Duel / ")+a.name+"\u3000"+Math.round(t.p.distanceTo(a.p))+" M")}else if(Tt===0&&(e||!ge("status").firstElementChild)){let a=B.squads.map((l,c)=>'<span style="color:'+(c?l[0].dye:qi[oi])+'">'+(Un?[w("A \u961F","Team A"),w("B \u961F","Team B"),w("C \u961F","Team C"),w("D \u961F","Team D")]:[w("\u6211\u65B9","Us"),w("\u9752\u961F","Cyan"),w("\u73AB\u961F","Rose"),w("\u7D2B\u961F","Violet")])[c]+" "+l.filter(u=>u.alive).length+"</span>").join("");ge("status").innerHTML=a}else Tt!==0&&rt("status",B.classic?w("\u7ECF\u5178 3.0\u3000/\u3000#598945","Classic 3.0 / #598945"):"");Jo("broadcastBar",Rs||!!B.crashView||!(Qe==="ride"&&(Et||!B.me.alive))),ge("broadcastBar").hidden||(rt("rate",(Al?"":w("\u81EA\u52A8 ","Auto "))+W0()+"\xD7"),B.replay&&rt("autoCam",B.directed?w("\u5BFC\u64AD\u4E2D","Directed"):w("\u6062\u590D\u5BFC\u64AD","Auto cam"))),ge("hud").classList.toggle("observing",Et||!B.me.alive),Un?rt("watching",Z0()+"\u3000/\u3000"+t.name+"\u3000#"+B.seed):Et&&B.me.alive&&!B.classic?rt("watching",w("\u89C2\u6218\u3000/\u3000","Watching / ")+t.name+(Jc()?w("\u3000\xB7\u3000\u70B9\u51FB\u63A5\u7BA1"," \xB7 Tap to ride"):w("\u3000\xB7\u3000T \u63A5\u7BA1"," \xB7 T to ride"))):!B.me.alive&&t.alive&&(Jo("watching",!1),rt("watching",w("\u5DF2\u51FA\u5C40\u3000/\u3000\u8DDF\u968F ","Out / Following ")+t.name)),rt("tier",(t.bank?w("\u8D34\u58C1","Wall"):t.air?w("\u817E\u7A7A","Air"):t.deck.road?t.deck.road.label:t.deck.axis?w("\u5761\u9053","Ramp"):B.layout?.base<0&&t.y<-6?w("\u5730\u4E0B","Underground"):[w("\u5730\u9762","Ground"),w("\u4E2D\u5C42","Terrace"),w("\u9876\u5C42","Crown")][Lv(t.y)])+"  /  "+Math.round(t.y)+" M"),B.directed||B.overview?Jo("sign",!0):B.district&&wR(t),rt("rank",B.left),rt("elapsed",Zr(B.time)),rt("speed",String(Math.round((t.alive?t.speed:0)*3.6)).padStart(3,"0")),Tt===0&&rt("order",(Ba[B.squadMode]||"")+(Jc()?"  \u21BB":"  [Q]")),Jo("order",Tt!==0||!B.me.alive||i||Et||!B.district||B.allies<2||Qe!=="ride");let s=!Et&&!B.classic&&B.me.alive?qc(B.me,B.time):null,r=w("\u5C01\u9501 ","KOs ")+t.kills;rt("lap",s?s.name+" \xB7 "+r:r),ge("lap").style.color=s?.color??"",Jo("titleProgress",!s),s&&(ge("titleProgress").style.color=s.color,ge("titleProgress").style.setProperty("--earned",s.progress.toFixed(3))),s&&s.tier>(B.lastTier??0)&&(eu="\u2726 "+s.name,tu=B.time+1.5,B.lastTier=s.tier),ge("power").style.transform="scaleX("+t.energy.toFixed(3)+")",ge("power").style.background=t.team===0?qi[oi]:t.dye,rt("burn",t.braking?w("\u5236\u52A8","BRAKE"):t.boost?w("\u51B2\u523A\u4E2D","BOOSTING"):t.grind>0?w("\u4FA7\u64E6\u6ED1\u884C","Glancing hit"):t.energy<=.14?w("\u6062\u590D\u4E2D","Charging"):w("\u51B2\u523A","BOOST"));let o=t.braking?"brake":t.boost?"boost":"drive";if(ge("dash").dataset.gear!==o&&(ge("dash").dataset.gear=o),rt("percent",Math.round(t.energy*100)+"%"),rt("ready",t.alive?t.jumpLock>0?w("\u8DC3\u5347\u51B7\u5374 ","Jump in ")+t.jumpLock.toFixed(1)+"s":t.energy<.32?w("\u8DC3\u5347 \xB7 \u80FD\u91CF\u4E0D\u8DB3","Jump \xB7 Low energy"):Jc()?w("\u817E\u8DC3\u5C31\u7EEA","Jump ready"):w("\u7A7A\u683C   /   \u8DC3\u5347\u5C31\u7EEA","Space / Jump ready"):""),ge("ready").style.color=t.energy>=.32&&t.jumpLock<=0?"#99fffa":"#ffb581",Qe==="ride"){let a=B.time<1.65&&!Et?[w("\u540C\u8272\u961F\u53CB\u3000\xB7\u3000\u53CB\u4F24\u5F00\u542F","Same color \xB7 Friendly fire on"),w("\u51B2\u51FA\u5305\u56F4\uFF0C\u6D3B\u5230\u6700\u540E","Break through and survive"),w("\u5404\u81EA\u4E3A\u6218","Every rider for themselves")][Tt]:"",l=!Et&&B.me.alive&&B.bikes[B.me.task?.helper],c=l?.alive&&l.task?.protect===B.me.i?l.name+(l.task.phase==="screen"?w("\u3000\u4FA7\u7FFC\u63A9\u62A4"," covering your flank"):w("\u3000\u6B63\u5728\u89E3\u56F4"," intercepting")):"";for(rt("note",B.crashView?"":B.directed&&B.program.at()[3]||(B.time<tu?eu:c||a));$o.length&&$o[0].at+2<B.time;)$o.shift();let u=$o.map(h=>h.text).join("<br>");ge("ticker").innerHTML!==u&&(ge("ticker").innerHTML=u)}else rt("ticker","");!as.visible()&&(Md<0||B.time-Md>.045||B.over)&&(_M(B,Et||!B.me.alive,qi[oi]),Md=B.time)}var bs=0,xM=0,bd=i_(t=>pi.quality(t));function Tl(t){let e=performance.now(),n=(t-Qo)/1e3,i=ee(n,0,.1);if(Qo=Math.max(t,Qo),document.hidden){requestAnimationFrame(Tl);return}if(ta.visible()){requestAnimationFrame(Tl);return}if(as.paused()){cr(null),requestAnimationFrame(Tl);return}if(Qe==="ride"&&Rs){let r=performance.now()+16;for(;B.stepN<B.program.jump&&!B.over&&performance.now()<r;)B.step(1/120,null),bi.sample();if(B.stepN<B.program.jump&&!B.over){requestAnimationFrame(Tl);return}Rs=!1,Td(),i=0}let s=B?.time;if(xM+=i,Qe==="start"){let r=Math.ceil(qr);qr-=i,B.intro=ee((qr-.5)/2.45,0,1),qr<=0?(Qe="ride",bs=0,As("go"),rt("count",w("\u51FA\u53D1","GO"))):Math.ceil(qr)!==r&&(rt("count",Math.ceil(qr)),As("tick"))}else if(Qe==="ride"){let r=W0();bs=Math.min(.15,bs+i*r);let o=nu.read(),a=performance.now()+lM(i,bs,r);for(;bs>=1/120&&!B.over&&(bs<2/120&&!B.directed&&!B.classic&&pi.beforeStep?.(B),B.step(1/120,B.wallExample?Br.input(B.stepN):v_(B,Et,o)),Td(),pi.track(B),bi.sample(),nu.advance(o,1/120,B.me.jumpLock),bs-=1/120,!(bs>=1/120&&performance.now()>=a)););(B.time>.67||B.crashView)&&rt("count",""),OM(),cr(B,Et||B.mapPilot||!B.me.alive),B.over&&(Kc=.84,Jr("end"),rt("note",""),rt("count",""),ge("watching").hidden=!0)}else Qe==="end"&&(Kc-=i,Kc<.55&&rt("count",Un?w("\u7ED3\u675F","FINISH"):B.allies?w("\u83B7\u80DC","WIN"):w("\u51FA\u5C40","OUT")),Kc<0&&MR());if(as.tick(i),!as.visible()&&Qe!=="pause"&&Qe!=="result"){let r=B&&B.time>s?B.time-s:i,o=pi.render(B,r,B?.crashView?0:ea,xM,B?.directed&&!B.intro?B.program.lens:null,Qe==="ride"&&!B.directed&&!B.classic?bs*120:1);xR(B,o,qi[oi]),!$c&&Qe==="ride"&&B.time>.7&&!B.overview&&W0()===1?bd.frame(n,(performance.now()-e)/1e3):bd.suspend()}requestAnimationFrame(Tl)}LM();var jr=new URLSearchParams(location.hash.slice(1)),V0=pd.indexOf(jr.get("watch")),vM=pd.indexOf(jr.get("highlights")),H0=pd.indexOf(jr.get("replay"));if(jr.get("replay")==="team-3")Wi(0),os(T0,!0);else if(vM>=0)Wi(vM),AM();else if(H0>=0)Wi(H0),os(_l[H0],!0);else if(jr.get("watch")==="wall")Wi(1),os(!1,!0,Br.seed,Br);else if(V0>=0){Wi(V0);let t=Number(jr.get("arena"));ei.has(t)&&Cl.select(t);let e=Number(jr.get("seed")),n=Number.isInteger(e)&&e>0&&e<=9999999,i=V0===1&&n&&jr.get("hunters")==="original";os(!1,!0,n?e:void 0,i?{mode:1,target:0}:void 0)}else pi.render(null,0,0,0);(B||ta.visible())&&(addEventListener("pointerdown",Kr,{once:!0}),addEventListener("keydown",Kr,{once:!0}));ge("loading").hidden=!0;Qo=performance.now();requestAnimationFrame(Tl);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
