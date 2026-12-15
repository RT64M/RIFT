(()=>{var D0=Object.defineProperty;var J_=(t,e,n)=>e in t?D0(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var $_=(t,e)=>{for(var n in e)D0(t,n,{get:e[n],enumerable:!0})};var wl=(t,e,n)=>J_(t,typeof e!="symbol"?e+"":e,n);function Q_(t){return/^zh(?:$|[-_])/i.test(t)?"zh-CN":"en"}var _d=typeof document>"u"?"zh-CN":Q_(navigator.language||navigator.languages?.[0]||"en"),or=_d==="zh-CN",w=(t,e)=>or?t:e;var iu={\u62D6\u52A8\u65CB\u8F6C\u8F66\u8EAB:"Drag to rotate the bike",\u5149\u5899\u751F\u5B58:"Light Wall Survival",\u89C2\u6218:"Spectate",\u56DE\u653E:"Replays",\u7ECF\u5178\u6218\u672F:"Classic tactics","\u5168\u90E8\u9009\u81EA\u6B63\u5E38\u53D1\u8F66\u7684 AI \u5BF9\u5C40\u3002\u6253\u5F00\u7247\u6BB5\u53EF\u4ECE\u53D1\u8F66\u5F00\u59CB\u89C2\u6218\u3002":"All clips come from standard AI matches. Open a clip to watch from the start.",\u5173\u95ED:"Close","\u5168\u573A\u7531 AI \u9A7E\u9A76":"All riders are AI-controlled",\u968F\u65F6\u63A5\u624B\u81EA\u5DF1\u7684\u8D5B\u8F66:"Take over while your rider is in play",\u5F00\u5C40\u89C2\u6218:"Spectate",\u751F\u5B58\u699C:"Scores",\u8F66\u961F\u6218:"Team Battle",\u5355\u8F66\u7A81\u56F4:"Breakout",\u81EA\u7531\u751F\u5B58:"Free-for-All",\u8FDB\u5165\u7ADE\u6280\u573A:"Enter Arena",\u56DE\u8F66:"ENTER",\u7CBE\u5F69\u56DE\u653E:"Highlights",\u7ECF\u5178\u56DE\u653E:"Classic replay",\u7A7A\u4E2D\u622A\u51FB:"Air intercept",\u53EF\u63A5\u7BA1\u89C2\u6218:"Watch & Take Over",\u9A7E\u9A76\u6307\u5357:"Rider Guide",\u5207\u6362\u8D5B\u5236:"Change mode",\u8F66\u8EAB\u6D82\u88C5:"Paint",\u62D6\u52A8\u65CB\u8F6C:"DRAG TO ROTATE","\u753B\u8D28 G":"Quality G",\u753B\u8D28:"Quality",\u81EA\u52A8:"Auto",\u58F0\u97F3:"Sound","\u58F0\u97F3 M":"Sound M",\u5168\u5C4F:"Fullscreen","\u5168\u5C4F F":"Fullscreen F",\u6218\u672F\u663E\u793A:"Tactics",\u5207\u6362\u8F66\u624B:"Next rider","\u5207\u6362\u64AD\u653E\u901F\u5EA6 [Y]":"Playback speed [Y]",\u770B\u5939\u51FB:"Jump to pincer","\u6682\u505C Esc":"Pause Esc",\u5207\u6362\u89C6\u89D2:"Switch camera","\u5207\u6362\u89C6\u89D2 C":"Switch camera C","\u6218\u672F\u5730\u56FE Z":"Tactical map Z",\u6218\u672F\u5730\u56FE:"Map","\u6218\u672F\u4FEF\u89C6 X":"Overhead view X",\u6218\u672F\u4FEF\u89C6:"Overhead",\u51B2\u523A:"Boost",\u8F6C\u5411:"Steer",\u52A0\u901F:"Gas",\u5239\u8F66:"Brake",\u7A7A\u683C:"Space",\u817E\u8DC3:"Jump",\u89C6\u89D2:"Camera",\u5B8C\u5168\u51FB\u6BC1:"Destroyed","\u5DE6\u53F3\u6ED1\u52A8\u8F6C\u5411\uFF0C\u677E\u5F00\u56DE\u6B63":"Slide left or right to steer. Release to center.",\u8DEF\u7EBF\u56DE\u653E:"Route replay","\u56DE\u8F66 \u21B5":"ENTER \u21B5",\u91CD\u65B0\u5F00\u59CB:"Restart",\u8FD4\u56DE\u8F66\u5E93:"Garage",\u6218\u672F\u4E0E\u8DEF\u7EBF\u56DE\u653E:"Tactics and route replay","\u5173\u95ED\u3000ESC":"Close ESC",\u5168\u573A\u8F66\u624B\u4E0E\u8F68\u8FF9:"Riders and tracks","\u5207\u6362\u8F66\u961F\u6A21\u5F0F Q":"Cycle squad mode Q",\u8F66\u624B:"Rider",\u67E5\u770B\u65F6\u95F4:"Replay time",\u8DEF\u7EBF\u7C7B\u578B:"Route type",\u884C\u9A76\u8DEF\u7EBF:"Tracks",\u5149\u5899\u8DEF\u7EBF:"Light walls",\u56DE\u653E\u89C6\u89D2:"Replay camera",\u5BFC\u64AD:"Director",\u4E3B\u89D2\u8DDF\u8F66:"Follow rider",\u7B2C\u4E00\u4EBA\u79F0:"First person",\u4FEF\u89C6:"Overhead",\u89C2\u770B\u5168\u5C40:"Full match","\u8FD4\u56DE\u7ED3\u7B97\u3000ESC":"Results ESC",\u7CBE\u5F69\u7247\u6BB5:"Highlight clip",\u6682\u505C:"Pause",\u4ECE\u5934\u770B:"Restart",\u91CD\u70B9\u6162\u653E:"Slow highlights",\u518D\u6B21\u4FDD\u5B58:"Save again","\u5BFC\u51FA MP4":"Export MP4","RIFT\u3000 //\u3000 \u6B63\u5728\u88C5\u914D\u8D5B\u8F66":"RIFT  //  Assembling bikes",\u590D\u5236\u94FE\u63A5:"Copy link",\u6B63\u5728\u52A0\u8F7D\u7ADE\u6280\u573A:"Loading arena",\u91CD\u65B0\u52A0\u8F7D:"Retry","\u8BF7\u5F00\u542F JavaScript \u540E\u5237\u65B0\u9875\u9762\u3002":"Enable JavaScript and reload."};function N0(){if(document.documentElement.lang=_d,or)return;document.title=document.title.replace("\u5149\u5899\u751F\u5B58","Light Wall Survival");for(let n of document.querySelectorAll('meta[name=description],meta[property="og:description"]'))n.content="Ride across three levels, jump light walls and coordinate with your squad. Play, spectate or watch highlights.";let t=document.querySelector('meta[property="og:title"]');t&&(t.content=document.title);let e=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);for(;e.nextNode();){let n=e.currentNode;if(n.parentElement.tagName==="SCRIPT")continue;let i=n.data.trim();Object.hasOwn(iu,i)&&(n.data=n.data.replace(i,iu[i]))}for(let n of document.querySelectorAll("[title],[aria-label]"))for(let i of["title","aria-label"]){let s=n.getAttribute(i);Object.hasOwn(iu,s)&&n.setAttribute(i,iu[s])}}var eM={\u534F\u540C\u4F5C\u6218:"Team play",\u4E24\u7FFC\u5939\u903C:"Pincer",\u7A7A\u4E2D\u62E6\u622A:"Air intercept",\u8FD1\u8DDD\u5C01\u9501:"Close block",\u8DC3\u5899\u7A81\u56F4:"Wall vault",\u8FDE\u7EED\u5C01\u9501:"Streak",\u7A81\u56F4\u53CD\u51FB:"Counter",\u51B3\u80DC\u5C01\u9501:"Winning block",\u6DF7\u6218\u622A\u51FB:"Melee intercept",\u7A7A\u4E2D\u53CC\u622A:"Double air intercept",\u6211\u7684\u51FA\u5C40:"My elimination",\u51B3\u80DC:"Match point"};function Es(t){return or?t:t.split(" \xB7 ").map(e=>eM[e]??e).join(" \xB7 ")}function su(t){return t+(or?" \u6BB5":t===1?" clip":" clips")}function U0(t,e,n,i){let s=new Set,r=new Map,a=0,o=0,l=null,c=0;function u(x){if(l?.id!==x.pointerId)return;let _=(x.clientX-l.center)/l.travel,y=Math.min(1,Math.max(0,(Math.abs(_)-.14)/.86)),M=y?Math.sign(_)*y*(.65+.35*y):0;c!==M&&(c=M,i.style.setProperty("--turn",c),i.setAttribute("aria-valuenow",Math.round(c*100)))}function f(){l&&(l=null,c=0,i.classList.remove("down"),i.style.removeProperty("--turn"),i.setAttribute("aria-valuenow","0"))}i&&(i.onpointerdown=x=>{if(x.preventDefault(),l||!e()||x.button!==0)return;let{left:_,width:y}=i.getBoundingClientRect();i.setPointerCapture(x.pointerId),l={id:x.pointerId,center:_+y/2,travel:y*.33},i.classList.add("down"),u(x)},i.onpointermove=u,i.onpointerup=i.onpointercancel=i.onlostpointercapture=x=>{l?.id===x.pointerId&&f()});function p(x){(x==="KeyS"||x==="ArrowDown")&&n()&&(o=.067),(x==="Space"||x==="KeyE")&&(a=.17)}function h(x){e()&&(s.add(x),p(x))}function g(x,_){if(s.has(x)||s.has(_))return!0;for(let{dataset:y}of r.values())if(y.key===x||y.key===_)return!0;return!1}for(let x of t){x.onpointerdown=y=>{y.preventDefault(),e()&&(x.setPointerCapture(y.pointerId),r.set(y.pointerId,x),p(x.dataset.key),x.classList.add("down"))};let _=y=>{r.get(y.pointerId)===x&&(r.delete(y.pointerId),[...r.values()].includes(x)||x.classList.remove("down"))};x.onpointerup=x.onpointercancel=x.onlostpointercapture=_}function v(){f(),o=a=0,s.clear();for(let x of r.values())x.classList.remove("down");r.clear()}function m(){return{steer:c||+g("ArrowRight","KeyD")-g("ArrowLeft","KeyA"),gas:g("ArrowUp","KeyW"),brake:g("ArrowDown","KeyS")||o>0,jump:a>0,boost:g("ShiftLeft","ShiftRight")}}function d(x,_,y){o>0&&(o=Math.max(0,o-_),o||(x.brake=g("KeyS","ArrowDown"))),x.jump&&(a=y>5.96?0:Math.max(0,a-_),x.jump=a>0)}return{down:h,up:x=>s.delete(x),clear:v,read:m,advance:d}}var lg=0,np=1,cg=2;var ip=1,ug=2,as=3,Wi=0,bn=1,Ft=2,Fs=0,Ls=1,Wn=2,sp=3,rp=4,hg=5,gr=100,fg=101,dg=102,pg=103,mg=104,gg=200,xg=201,vg=202,yg=203,ku=204,Pu=205,_g=206,Mg=207,wg=208,Sg=209,Tg=210,Ag=211,Eg=212,bg=213,Cg=214,sh=0,vo=1,rh=2,Qr=3,ah=4,oh=5,lh=6,ch=7,ap=0,Rg=1,Ig=2,Os=0,kg=1,Pg=2,Lg=3,zg=4,Dg=5,Ng=6,Ug=7;var op=300,aa=301,oa=302,uh=303,hh=304,tc=306,Lu=1e3,pr=1001,zu=1002,Qn=1003,Fg=1004;var nc=1005;var Xi=1006,fh=1007;var Mr=1008;var os=1009,lp=1010,cp=1011,yo=1012,dh=1013,ls=1014,Yi=1015,_o=1016,ph=1017,mh=1018,Mo=1020,up=35902,hp=35899,fp=1021,dp=1022,Ai=1023,lo=1026,wo=1027,gh=1028,xh=1029,pp=1030,vh=1031;var yh=1033,ic=33776,sc=33777,rc=33778,ac=33779,_h=35840,Mh=35841,wh=35842,Sh=35843,Th=36196,Ah=37492,Eh=37496,bh=37808,Ch=37809,Rh=37810,Ih=37811,kh=37812,Ph=37813,Lh=37814,zh=37815,Dh=37816,Nh=37817,Uh=37818,Fh=37819,Oh=37820,Bh=37821,Vh=36492,Hh=36494,Gh=36495,Wh=36283,Xh=36284,qh=36285,Yh=36286;var Ll=2300,Du=2301,Iu=2302,jd=2400,Zd=2401,Kd=2402;var Og=3200,Bg=3201;var Vg=0,Hg=1,Bs="",yn="srgb",ea="srgb-linear",zl="linear",kt="srgb";var $r=7680;var Jd=519,Gg=512,Wg=513,Xg=514,mp=515,qg=516,Yg=517,jg=518,Zg=519,Nu=35044,wr=35048;var gp="300 es",Gi=2e3,Dl=2001;var zs=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let n=this._listeners;if(n===void 0)return;let i=n[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Md=Math.PI/180,Uu=180/Math.PI;function mr(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(zn[t&255]+zn[t>>8&255]+zn[t>>16&255]+zn[t>>24&255]+"-"+zn[e&255]+zn[e>>8&255]+"-"+zn[e>>16&15|64]+zn[e>>24&255]+"-"+zn[n&63|128]+zn[n>>8&255]+"-"+zn[n>>16&255]+zn[n>>24&255]+zn[i&255]+zn[i>>8&255]+zn[i>>16&255]+zn[i>>24&255]).toLowerCase()}function xt(t,e,n){return Math.max(e,Math.min(n,t))}function tM(t,e){return(t%e+e)%e}function wd(t,e,n){return(1-n)*t+n*e}function ss(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Dt(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var Je=class t{constructor(e=0,n=0){t.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=xt(this.x,e.x,n.x),this.y=xt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=xt(this.x,e,n),this.y=xt(this.y,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ds=class{constructor(e=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=s}static slerpFlat(e,n,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3],p=r[a+0],h=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[n+0]=l,e[n+1]=c,e[n+2]=u,e[n+3]=f;return}if(o===1){e[n+0]=p,e[n+1]=h,e[n+2]=g,e[n+3]=v;return}if(f!==v||l!==p||c!==h||u!==g){let m=1-o,d=l*p+c*h+u*g+f*v,x=d>=0?1:-1,_=1-d*d;if(_>Number.EPSILON){let M=Math.sqrt(_),A=Math.atan2(M,d*x);m=Math.sin(m*A)/M,o=Math.sin(o*A)/M}let y=o*x;if(l=l*m+p*y,c=c*m+h*y,u=u*m+g*y,f=f*m+v*y,m===1-o){let M=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=M,c*=M,u*=M,f*=M}}e[n]=l,e[n+1]=c,e[n+2]=u,e[n+3]=f}static multiplyQuaternionsFlat(e,n,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],f=r[a],p=r[a+1],h=r[a+2],g=r[a+3];return e[n]=o*g+u*f+l*h-c*p,e[n+1]=l*g+u*p+c*f-o*h,e[n+2]=c*g+u*h+o*p-l*f,e[n+3]=u*g-o*f-l*p-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,s){return this._x=e,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),f=o(r/2),p=l(i/2),h=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=p*u*f+c*h*g,this._y=c*h*f-p*u*g,this._z=c*u*g+p*h*f,this._w=c*u*f-p*h*g;break;case"YXZ":this._x=p*u*f+c*h*g,this._y=c*h*f-p*u*g,this._z=c*u*g-p*h*f,this._w=c*u*f+p*h*g;break;case"ZXY":this._x=p*u*f-c*h*g,this._y=c*h*f+p*u*g,this._z=c*u*g+p*h*f,this._w=c*u*f-p*h*g;break;case"ZYX":this._x=p*u*f-c*h*g,this._y=c*h*f+p*u*g,this._z=c*u*g-p*h*f,this._w=c*u*f+p*h*g;break;case"YZX":this._x=p*u*f+c*h*g,this._y=c*h*f+p*u*g,this._z=c*u*g-p*h*f,this._w=c*u*f-p*h*g;break;case"XZY":this._x=p*u*f-c*h*g,this._y=c*h*f-p*u*g,this._z=c*u*g+p*h*f,this._w=c*u*f+p*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],s=n[4],r=n[8],a=n[1],o=n[5],l=n[9],c=n[2],u=n[6],f=n[10],p=i+o+f;if(p>0){let h=.5/Math.sqrt(p+1);this._w=.25/h,this._x=(u-l)*h,this._y=(r-c)*h,this._z=(a-s)*h}else if(i>o&&i>f){let h=2*Math.sqrt(1+i-o-f);this._w=(u-l)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+c)/h}else if(o>f){let h=2*Math.sqrt(1+o-i-f);this._w=(r-c)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+f-i-o);this._w=(a-s)/h,this._x=(r+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,s=e._y,r=e._z,a=e._w,o=n._x,l=n._y,c=n._z,u=n._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let h=1-n;return this._w=h*a+n*this._w,this._x=h*i+n*this._x,this._y=h*s+n*this._y,this._z=h*r+n*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),f=Math.sin((1-n)*u)/c,p=Math.sin(n*u)/c;return this._w=a*f+this._w*p,this._x=i*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(n),r*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class t{constructor(e=0,n=0,i=0){t.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(F0.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(F0.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let n=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*n-r*s),f=2*(r*i-a*n);return this.x=n+l*c+a*f-o*u,this.y=i+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=xt(this.x,e.x,n.x),this.y=xt(this.y,e.y,n.y),this.z=xt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=xt(this.x,e,n),this.y=xt(this.y,e,n),this.z=xt(this.z,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,s=e.y,r=e.z,a=n.x,o=n.y,l=n.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Sd.copy(this).projectOnVector(e),this.sub(Sd)}reflect(e){return this.sub(Sd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return n*n+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let s=Math.sin(n)*e;return this.x=s*Math.sin(i),this.y=Math.cos(n)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sd=new q,F0=new Ds,ht=class t{constructor(e,n,i,s,r,a,o,l,c){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,c)}set(e,n,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=n,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],f=i[7],p=i[2],h=i[5],g=i[8],v=s[0],m=s[3],d=s[6],x=s[1],_=s[4],y=s[7],M=s[2],A=s[5],b=s[8];return r[0]=a*v+o*x+l*M,r[3]=a*m+o*_+l*A,r[6]=a*d+o*y+l*b,r[1]=c*v+u*x+f*M,r[4]=c*m+u*_+f*A,r[7]=c*d+u*y+f*b,r[2]=p*v+h*x+g*M,r[5]=p*m+h*_+g*A,r[8]=p*d+h*y+g*b,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return n*a*u-n*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,p=o*l-u*r,h=c*r-a*l,g=n*f+i*p+s*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=f*v,e[1]=(s*c-u*i)*v,e[2]=(o*i-s*a)*v,e[3]=p*v,e[4]=(u*n-s*l)*v,e[5]=(s*r-o*n)*v,e[6]=h*v,e[7]=(i*l-c*n)*v,e[8]=(a*n-i*r)*v,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return this.premultiply(Td.makeScale(e,n)),this}rotate(e){return this.premultiply(Td.makeRotation(-e)),this}translate(e,n){return this.premultiply(Td.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Td=new ht;function xp(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Nl(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Kg(){let t=Nl("canvas");return t.style.display="block",t}var O0={};function co(t){t in O0||(O0[t]=!0,console.warn(t))}function Jg(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var B0=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),V0=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nM(){let t={enabled:!0,workingColorSpace:ea,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===kt&&(s.r=Ps(s.r),s.g=Ps(s.g),s.b=Ps(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===kt&&(s.r=oo(s.r),s.g=oo(s.g),s.b=oo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bs?zl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return co("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return co("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[ea]:{primaries:e,whitePoint:i,transfer:zl,toXYZ:B0,fromXYZ:V0,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:e,whitePoint:i,transfer:kt,toXYZ:B0,fromXYZ:V0,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),t}var wt=nM();function Ps(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function oo(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var Wa,Fu=class{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Wa===void 0&&(Wa=Nl("canvas")),Wa.width=e.width,Wa.height=e.height;let s=Wa.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Wa}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=Nl("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ps(r[a]/255)*255;return i.putImageData(s,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Ps(n[i]/255)*255):n[i]=Ps(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},iM=0,uo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:iM++}),this.uuid=mr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?e.set(n.displayHeight,n.displayWidth,0):n!==null?e.set(n.width,n.height,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ad(s[a].image)):r.push(Ad(s[a]))}else r=Ad(s);i.url=r}return n||(e.images[this.uuid]=i),i}};function Ad(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Fu.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var sM=0,Ed=new q,Hn=class t extends zs{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=pr,s=pr,r=Xi,a=Mr,o=Ai,l=os,c=t.DEFAULT_ANISOTROPY,u=Bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sM++}),this.uuid=mr(),this.name="",this.source=new uo(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ed).x}get height(){return this.source.getSize(Ed).y}get depth(){return this.source.getSize(Ed).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let n in e){let i=e[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==op)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Lu:e.x=e.x-Math.floor(e.x);break;case pr:e.x=e.x<0?0:1;break;case zu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Lu:e.y=e.y-Math.floor(e.y);break;case pr:e.y=e.y<0?0:1;break;case zu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=op;Hn.DEFAULT_ANISOTROPY=1;var qt=class t{constructor(e=0,n=0,i=0,s=1){t.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,s){return this.x=e,this.y=n,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*n+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*n+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*n+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],p=l[1],h=l[5],g=l[9],v=l[2],m=l[6],d=l[10];if(Math.abs(u-p)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+h+d-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let _=(c+1)/2,y=(h+1)/2,M=(d+1)/2,A=(u+p)/4,b=(f+v)/4,E=(g+m)/4;return _>y&&_>M?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=A/i,r=b/i):y>M?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=A/s,r=E/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=b/r,s=E/r),this.set(i,s,r,n),this}let x=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(p-u)*(p-u));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(f-v)/x,this.z=(p-u)/x,this.w=Math.acos((c+h+d-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=xt(this.x,e.x,n.x),this.y=xt(this.y,e.y,n.y),this.z=xt(this.z,e.z,n.z),this.w=xt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=xt(this.x,e,n),this.y=xt(this.y,e,n),this.z=xt(this.z,e,n),this.w=xt(this.w,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ou=class extends zs{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new qt(0,0,e,n),this.scissorTest=!1,this.viewport=new qt(0,0,e,n);let s={width:e,height:n,depth:i.depth},r=new Hn(s);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let n={minFilter:Xi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},e.textures[n].image);this.textures[n].source=new uo(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},wi=class extends Ou{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},Ul=class extends Hn{constructor(e=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=pr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bu=class extends Hn{constructor(e=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=pr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Si=class{constructor(e=new q(1/0,1/0,1/0),n=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Bi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Bi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=Bi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Bi):Bi.fromBufferAttribute(r,a),Bi.applyMatrix4(e.matrixWorld),this.expandByPoint(Bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ru.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ru.copy(i.boundingBox)),ru.applyMatrix4(e.matrixWorld),this.union(ru)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bi),Bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Sl),au.subVectors(this.max,Sl),Xa.subVectors(e.a,Sl),qa.subVectors(e.b,Sl),Ya.subVectors(e.c,Sl),lr.subVectors(qa,Xa),cr.subVectors(Ya,qa),jr.subVectors(Xa,Ya);let n=[0,-lr.z,lr.y,0,-cr.z,cr.y,0,-jr.z,jr.y,lr.z,0,-lr.x,cr.z,0,-cr.x,jr.z,0,-jr.x,-lr.y,lr.x,0,-cr.y,cr.x,0,-jr.y,jr.x,0];return!bd(n,Xa,qa,Ya,au)||(n=[1,0,0,0,1,0,0,0,1],!bd(n,Xa,qa,Ya,au))?!1:(ou.crossVectors(lr,cr),n=[ou.x,ou.y,ou.z],bd(n,Xa,qa,Ya,au))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},bs=[new q,new q,new q,new q,new q,new q,new q,new q],Bi=new q,ru=new Si,Xa=new q,qa=new q,Ya=new q,lr=new q,cr=new q,jr=new q,Sl=new q,au=new q,ou=new q,Zr=new q;function bd(t,e,n,i,s){for(let r=0,a=t.length-3;r<=a;r+=3){Zr.fromArray(t,r);let o=s.x*Math.abs(Zr.x)+s.y*Math.abs(Zr.y)+s.z*Math.abs(Zr.z),l=e.dot(Zr),c=n.dot(Zr),u=i.dot(Zr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var rM=new Si,Tl=new q,Cd=new q,Ti=class{constructor(e=new q,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):rM.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Tl.subVectors(e,this.center);let n=Tl.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(Tl,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Tl.copy(e.center).add(Cd)),this.expandByPoint(Tl.copy(e.center).sub(Cd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Cs=new q,Rd=new q,lu=new q,ur=new q,Id=new q,cu=new q,kd=new q,ho=class{constructor(e=new q,n=new q(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Cs)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=Cs.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Cs.copy(this.origin).addScaledVector(this.direction,n),Cs.distanceToSquared(e))}distanceSqToSegment(e,n,i,s){Rd.copy(e).add(n).multiplyScalar(.5),lu.copy(n).sub(e).normalize(),ur.copy(this.origin).sub(Rd);let r=e.distanceTo(n)*.5,a=-this.direction.dot(lu),o=ur.dot(this.direction),l=-ur.dot(lu),c=ur.lengthSq(),u=Math.abs(1-a*a),f,p,h,g;if(u>0)if(f=a*l-o,p=a*o-l,g=r*u,f>=0)if(p>=-g)if(p<=g){let v=1/u;f*=v,p*=v,h=f*(f+a*p+2*o)+p*(a*f+p+2*l)+c}else p=r,f=Math.max(0,-(a*p+o)),h=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(a*p+o)),h=-f*f+p*(p+2*l)+c;else p<=-g?(f=Math.max(0,-(-a*r+o)),p=f>0?-r:Math.min(Math.max(-r,-l),r),h=-f*f+p*(p+2*l)+c):p<=g?(f=0,p=Math.min(Math.max(-r,-l),r),h=p*(p+2*l)+c):(f=Math.max(0,-(a*r+o)),p=f>0?r:Math.min(Math.max(-r,-l),r),h=-f*f+p*(p+2*l)+c);else p=a>0?-r:r,f=Math.max(0,-(a*p+o)),h=-f*f+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Rd).addScaledVector(lu,p),h}intersectSphere(e,n){Cs.subVectors(e.center,this.origin);let i=Cs.dot(this.direction),s=Cs.dot(Cs)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),u>=0?(r=(e.min.y-p.y)*u,a=(e.max.y-p.y)*u):(r=(e.max.y-p.y)*u,a=(e.min.y-p.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-p.z)*f,l=(e.max.z-p.z)*f):(o=(e.max.z-p.z)*f,l=(e.min.z-p.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(e){return this.intersectBox(e,Cs)!==null}intersectTriangle(e,n,i,s,r){Id.subVectors(n,e),cu.subVectors(i,e),kd.crossVectors(Id,cu);let a=this.direction.dot(kd),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ur.subVectors(this.origin,e);let l=o*this.direction.dot(cu.crossVectors(ur,cu));if(l<0)return null;let c=o*this.direction.dot(Id.cross(ur));if(c<0||l+c>a)return null;let u=-o*ur.dot(kd);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nt=class t{constructor(e,n,i,s,r,a,o,l,c,u,f,p,h,g,v,m){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,c,u,f,p,h,g,v,m)}set(e,n,i,s,r,a,o,l,c,u,f,p,h,g,v,m){let d=this.elements;return d[0]=e,d[4]=n,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=p,d[3]=h,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){let n=this.elements,i=e.elements,s=1/ja.setFromMatrixColumn(e,0).length(),r=1/ja.setFromMatrixColumn(e,1).length(),a=1/ja.setFromMatrixColumn(e,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let p=a*u,h=a*f,g=o*u,v=o*f;n[0]=l*u,n[4]=-l*f,n[8]=c,n[1]=h+g*c,n[5]=p-v*c,n[9]=-o*l,n[2]=v-p*c,n[6]=g+h*c,n[10]=a*l}else if(e.order==="YXZ"){let p=l*u,h=l*f,g=c*u,v=c*f;n[0]=p+v*o,n[4]=g*o-h,n[8]=a*c,n[1]=a*f,n[5]=a*u,n[9]=-o,n[2]=h*o-g,n[6]=v+p*o,n[10]=a*l}else if(e.order==="ZXY"){let p=l*u,h=l*f,g=c*u,v=c*f;n[0]=p-v*o,n[4]=-a*f,n[8]=g+h*o,n[1]=h+g*o,n[5]=a*u,n[9]=v-p*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){let p=a*u,h=a*f,g=o*u,v=o*f;n[0]=l*u,n[4]=g*c-h,n[8]=p*c+v,n[1]=l*f,n[5]=v*c+p,n[9]=h*c-g,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){let p=a*l,h=a*c,g=o*l,v=o*c;n[0]=l*u,n[4]=v-p*f,n[8]=g*f+h,n[1]=f,n[5]=a*u,n[9]=-o*u,n[2]=-c*u,n[6]=h*f+g,n[10]=p-v*f}else if(e.order==="XZY"){let p=a*l,h=a*c,g=o*l,v=o*c;n[0]=l*u,n[4]=-f,n[8]=c*u,n[1]=p*f+v,n[5]=a*u,n[9]=h*f-g,n[2]=g*f-h,n[6]=o*u,n[10]=v*f+p}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(aM,e,oM)}lookAt(e,n,i){let s=this.elements;return oi.subVectors(e,n),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),hr.crossVectors(i,oi),hr.lengthSq()===0&&(Math.abs(i.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),hr.crossVectors(i,oi)),hr.normalize(),uu.crossVectors(oi,hr),s[0]=hr.x,s[4]=uu.x,s[8]=oi.x,s[1]=hr.y,s[5]=uu.y,s[9]=oi.y,s[2]=hr.z,s[6]=uu.z,s[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],f=i[5],p=i[9],h=i[13],g=i[2],v=i[6],m=i[10],d=i[14],x=i[3],_=i[7],y=i[11],M=i[15],A=s[0],b=s[4],E=s[8],T=s[12],S=s[1],I=s[5],N=s[9],D=s[13],F=s[2],U=s[6],k=s[10],C=s[14],O=s[3],V=s[7],W=s[11],Q=s[15];return r[0]=a*A+o*S+l*F+c*O,r[4]=a*b+o*I+l*U+c*V,r[8]=a*E+o*N+l*k+c*W,r[12]=a*T+o*D+l*C+c*Q,r[1]=u*A+f*S+p*F+h*O,r[5]=u*b+f*I+p*U+h*V,r[9]=u*E+f*N+p*k+h*W,r[13]=u*T+f*D+p*C+h*Q,r[2]=g*A+v*S+m*F+d*O,r[6]=g*b+v*I+m*U+d*V,r[10]=g*E+v*N+m*k+d*W,r[14]=g*T+v*D+m*C+d*Q,r[3]=x*A+_*S+y*F+M*O,r[7]=x*b+_*I+y*U+M*V,r[11]=x*E+_*N+y*k+M*W,r[15]=x*T+_*D+y*C+M*Q,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],p=e[10],h=e[14],g=e[3],v=e[7],m=e[11],d=e[15];return g*(+r*l*f-s*c*f-r*o*p+i*c*p+s*o*h-i*l*h)+v*(+n*l*h-n*c*p+r*a*p-s*a*h+s*c*u-r*l*u)+m*(+n*c*f-n*o*h-r*a*f+i*a*h+r*o*u-i*c*u)+d*(-s*o*u-n*l*f+n*o*p+s*a*f-i*a*p+i*l*u)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=n,s[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],p=e[10],h=e[11],g=e[12],v=e[13],m=e[14],d=e[15],x=f*m*c-v*p*c+v*l*h-o*m*h-f*l*d+o*p*d,_=g*p*c-u*m*c-g*l*h+a*m*h+u*l*d-a*p*d,y=u*v*c-g*f*c+g*o*h-a*v*h-u*o*d+a*f*d,M=g*f*l-u*v*l-g*o*p+a*v*p+u*o*m-a*f*m,A=n*x+i*_+s*y+r*M;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/A;return e[0]=x*b,e[1]=(v*p*r-f*m*r-v*s*h+i*m*h+f*s*d-i*p*d)*b,e[2]=(o*m*r-v*l*r+v*s*c-i*m*c-o*s*d+i*l*d)*b,e[3]=(f*l*r-o*p*r-f*s*c+i*p*c+o*s*h-i*l*h)*b,e[4]=_*b,e[5]=(u*m*r-g*p*r+g*s*h-n*m*h-u*s*d+n*p*d)*b,e[6]=(g*l*r-a*m*r-g*s*c+n*m*c+a*s*d-n*l*d)*b,e[7]=(a*p*r-u*l*r+u*s*c-n*p*c-a*s*h+n*l*h)*b,e[8]=y*b,e[9]=(g*f*r-u*v*r-g*i*h+n*v*h+u*i*d-n*f*d)*b,e[10]=(a*v*r-g*o*r+g*i*c-n*v*c-a*i*d+n*o*d)*b,e[11]=(u*o*r-a*f*r-u*i*c+n*f*c+a*i*h-n*o*h)*b,e[12]=M*b,e[13]=(u*v*s-g*f*s+g*i*p-n*v*p-u*i*m+n*f*m)*b,e[14]=(g*o*s-a*v*s-g*i*l+n*v*l+a*i*m-n*o*m)*b,e[15]=(a*f*s-u*o*s+u*i*l-n*f*l-a*i*p+n*o*p)*b,this}scale(e){let n=this.elements,i=e.x,s=e.y,r=e.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,n,s,1,0,0,0,0,1),this}compose(e,n,i){let s=this.elements,r=n._x,a=n._y,o=n._z,l=n._w,c=r+r,u=a+a,f=o+o,p=r*c,h=r*u,g=r*f,v=a*u,m=a*f,d=o*f,x=l*c,_=l*u,y=l*f,M=i.x,A=i.y,b=i.z;return s[0]=(1-(v+d))*M,s[1]=(h+y)*M,s[2]=(g-_)*M,s[3]=0,s[4]=(h-y)*A,s[5]=(1-(p+d))*A,s[6]=(m+x)*A,s[7]=0,s[8]=(g+_)*b,s[9]=(m-x)*b,s[10]=(1-(p+v))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,n,i){let s=this.elements,r=ja.set(s[0],s[1],s[2]).length(),a=ja.set(s[4],s[5],s[6]).length(),o=ja.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Vi.copy(this);let c=1/r,u=1/a,f=1/o;return Vi.elements[0]*=c,Vi.elements[1]*=c,Vi.elements[2]*=c,Vi.elements[4]*=u,Vi.elements[5]*=u,Vi.elements[6]*=u,Vi.elements[8]*=f,Vi.elements[9]*=f,Vi.elements[10]*=f,n.setFromRotationMatrix(Vi),i.x=r,i.y=a,i.z=o,this}makePerspective(e,n,i,s,r,a,o=Gi,l=!1){let c=this.elements,u=2*r/(n-e),f=2*r/(i-s),p=(n+e)/(n-e),h=(i+s)/(i-s),g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===Gi)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Dl)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,s,r,a,o=Gi,l=!1){let c=this.elements,u=2/(n-e),f=2/(i-s),p=-(n+e)/(n-e),h=-(i+s)/(i-s),g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===Gi)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===Dl)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},ja=new q,Vi=new Nt,aM=new q(0,0,0),oM=new q(1,1,1),hr=new q,uu=new q,oi=new q,H0=new Nt,G0=new Ds,rs=class t{constructor(e=0,n=0,i=0,s=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,s=this._order){return this._x=e,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],p=s[6],h=s[10];switch(n){case"XYZ":this._y=Math.asin(xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(xt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return H0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(H0,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return G0.setFromEuler(this),this.setFromQuaternion(G0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rs.DEFAULT_ORDER="XYZ";var Fl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},lM=0,W0=new q,Za=new Ds,Rs=new Nt,hu=new q,Al=new q,cM=new q,uM=new Ds,X0=new q(1,0,0),q0=new q(0,1,0),Y0=new q(0,0,1),j0={type:"added"},hM={type:"removed"},Ka={type:"childadded",child:null},Pd={type:"childremoved",child:null},Gn=class t extends zs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lM++}),this.uuid=mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new q,n=new rs,i=new Ds,s=new q(1,1,1);function r(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Nt},normalMatrix:{value:new ht}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Za.setFromAxisAngle(e,n),this.quaternion.multiply(Za),this}rotateOnWorldAxis(e,n){return Za.setFromAxisAngle(e,n),this.quaternion.premultiply(Za),this}rotateX(e){return this.rotateOnAxis(X0,e)}rotateY(e){return this.rotateOnAxis(q0,e)}rotateZ(e){return this.rotateOnAxis(Y0,e)}translateOnAxis(e,n){return W0.copy(e).applyQuaternion(this.quaternion),this.position.add(W0.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(X0,e)}translateY(e){return this.translateOnAxis(q0,e)}translateZ(e){return this.translateOnAxis(Y0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Rs.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?hu.copy(e):hu.set(e,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Al.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rs.lookAt(Al,hu,this.up):Rs.lookAt(hu,Al,this.up),this.quaternion.setFromRotationMatrix(Rs),s&&(Rs.extractRotation(s.matrixWorld),Za.setFromRotationMatrix(Rs),this.quaternion.premultiply(Za.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(j0),Ka.child=e,this.dispatchEvent(Ka),Ka.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(hM),Pd.child=e,this.dispatchEvent(Pd),Pd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Rs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Rs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Rs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(j0),Ka.child=e,this.dispatchEvent(Ka),Ka.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Al,e,cM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Al,uM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(n){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),p=a(e.skeletons),h=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),h.length>0&&(i.animations=h),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Gn.DEFAULT_UP=new q(0,1,0);Gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hi=new q,Is=new q,Ld=new q,ks=new q,Ja=new q,$a=new q,Z0=new q,zd=new q,Dd=new q,Nd=new q,Ud=new qt,Fd=new qt,Od=new qt,Mi=class t{constructor(e=new q,n=new q,i=new q){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,s){s.subVectors(i,n),Hi.subVectors(e,n),s.cross(Hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,n,i,s,r){Hi.subVectors(s,n),Is.subVectors(i,n),Ld.subVectors(e,n);let a=Hi.dot(Hi),o=Hi.dot(Is),l=Hi.dot(Ld),c=Is.dot(Is),u=Is.dot(Ld),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let p=1/f,h=(c*l-o*u)*p,g=(a*u-o*l)*p;return r.set(1-h-g,g,h)}static containsPoint(e,n,i,s){return this.getBarycoord(e,n,i,s,ks)===null?!1:ks.x>=0&&ks.y>=0&&ks.x+ks.y<=1}static getInterpolation(e,n,i,s,r,a,o,l){return this.getBarycoord(e,n,i,s,ks)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ks.x),l.addScaledVector(a,ks.y),l.addScaledVector(o,ks.z),l)}static getInterpolatedAttribute(e,n,i,s,r,a){return Ud.setScalar(0),Fd.setScalar(0),Od.setScalar(0),Ud.fromBufferAttribute(e,n),Fd.fromBufferAttribute(e,i),Od.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ud,r.x),a.addScaledVector(Fd,r.y),a.addScaledVector(Od,r.z),a}static isFrontFacing(e,n,i,s){return Hi.subVectors(i,n),Is.subVectors(e,n),Hi.cross(Is).dot(s)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,s){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,n,i,s){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hi.subVectors(this.c,this.b),Is.subVectors(this.a,this.b),Hi.cross(Is).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,s,r){return t.getInterpolation(e,this.a,this.b,this.c,n,i,s,r)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,s=this.b,r=this.c,a,o;Ja.subVectors(s,i),$a.subVectors(r,i),zd.subVectors(e,i);let l=Ja.dot(zd),c=$a.dot(zd);if(l<=0&&c<=0)return n.copy(i);Dd.subVectors(e,s);let u=Ja.dot(Dd),f=$a.dot(Dd);if(u>=0&&f<=u)return n.copy(s);let p=l*f-u*c;if(p<=0&&l>=0&&u<=0)return a=l/(l-u),n.copy(i).addScaledVector(Ja,a);Nd.subVectors(e,r);let h=Ja.dot(Nd),g=$a.dot(Nd);if(g>=0&&h<=g)return n.copy(r);let v=h*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),n.copy(i).addScaledVector($a,o);let m=u*g-h*f;if(m<=0&&f-u>=0&&h-g>=0)return Z0.subVectors(r,s),o=(f-u)/(f-u+(h-g)),n.copy(s).addScaledVector(Z0,o);let d=1/(m+v+p);return a=v*d,o=p*d,n.copy(i).addScaledVector(Ja,a).addScaledVector($a,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$g={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fr={h:0,s:0,l:0},fu={h:0,s:0,l:0};function Bd(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var tt=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=yn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,s=wt.workingColorSpace){return this.r=e,this.g=n,this.b=i,wt.colorSpaceToWorking(this,s),this}setHSL(e,n,i,s=wt.workingColorSpace){if(e=tM(e,1),n=xt(n,0,1),i=xt(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,a=2*i-r;this.r=Bd(a,r,e+1/3),this.g=Bd(a,r,e),this.b=Bd(a,r,e-1/3)}return wt.colorSpaceToWorking(this,s),this}setStyle(e,n=yn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(r,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=yn){let i=$g[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ps(e.r),this.g=Ps(e.g),this.b=Ps(e.b),this}copyLinearToSRGB(e){return this.r=oo(e.r),this.g=oo(e.g),this.b=oo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yn){return wt.workingToColorSpace(Dn.copy(this),e),Math.round(xt(Dn.r*255,0,255))*65536+Math.round(xt(Dn.g*255,0,255))*256+Math.round(xt(Dn.b*255,0,255))}getHexString(e=yn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=wt.workingColorSpace){wt.workingToColorSpace(Dn.copy(this),n);let i=Dn.r,s=Dn.g,r=Dn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,n=wt.workingColorSpace){return wt.workingToColorSpace(Dn.copy(this),n),e.r=Dn.r,e.g=Dn.g,e.b=Dn.b,e}getStyle(e=yn){wt.workingToColorSpace(Dn.copy(this),e);let n=Dn.r,i=Dn.g,s=Dn.b;return e!==yn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,n,i){return this.getHSL(fr),this.setHSL(fr.h+e,fr.s+n,fr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(fr),e.getHSL(fu);let i=wd(fr.h,fu.h,n),s=wd(fr.s,fu.s,n),r=wd(fr.l,fu.l,n);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new tt;tt.NAMES=$g;var fM=0,xr=class extends zs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fM++}),this.uuid=mr(),this.name="",this.type="Material",this.blending=Ls,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ku,this.blendDst=Pu,this.blendEquation=gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=Qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$r,this.stencilZFail=$r,this.stencilZPass=$r,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ls&&(i.blending=this.blending),this.side!==Wi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ku&&(i.blendSrc=this.blendSrc),this.blendDst!==Pu&&(i.blendDst=this.blendDst),this.blendEquation!==gr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Qr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$r&&(i.stencilFail=this.stencilFail),this.stencilZFail!==$r&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==$r&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(n){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ns=class extends xr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.combine=ap,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var an=new q,du=new Je,dM=0,Xt=class{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dM++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Nu,this.updateRanges=[],this.gpuType=Yi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=n.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)du.fromBufferAttribute(this,n),du.applyMatrix3(e),this.setXY(n,du.x,du.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)an.fromBufferAttribute(this,n),an.applyMatrix3(e),this.setXYZ(n,an.x,an.y,an.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)an.fromBufferAttribute(this,n),an.applyMatrix4(e),this.setXYZ(n,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)an.fromBufferAttribute(this,n),an.applyNormalMatrix(e),this.setXYZ(n,an.x,an.y,an.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)an.fromBufferAttribute(this,n),an.transformDirection(e),this.setXYZ(n,an.x,an.y,an.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=ss(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=Dt(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=ss(n,this.array)),n}setX(e,n){return this.normalized&&(n=Dt(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=ss(n,this.array)),n}setY(e,n){return this.normalized&&(n=Dt(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=ss(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Dt(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=ss(n,this.array)),n}setW(e,n){return this.normalized&&(n=Dt(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=Dt(n,this.array),i=Dt(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,s){return e*=this.itemSize,this.normalized&&(n=Dt(n,this.array),i=Dt(i,this.array),s=Dt(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e*=this.itemSize,this.normalized&&(n=Dt(n,this.array),i=Dt(i,this.array),s=Dt(s,this.array),r=Dt(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Nu&&(e.usage=this.usage),e}};var Ol=class extends Xt{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var Bl=class extends Xt{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var Pt=class extends Xt{constructor(e,n,i){super(new Float32Array(e),n,i)}},pM=0,_i=new Nt,Vd=new Gn,Qa=new q,li=new Si,El=new Si,vn=new q,Yt=class t extends zs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pM++}),this.uuid=mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xp(e)?Bl:Ol)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ht().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _i.makeRotationFromQuaternion(e),this.applyMatrix4(_i),this}rotateX(e){return _i.makeRotationX(e),this.applyMatrix4(_i),this}rotateY(e){return _i.makeRotationY(e),this.applyMatrix4(_i),this}rotateZ(e){return _i.makeRotationZ(e),this.applyMatrix4(_i),this}translate(e,n,i){return _i.makeTranslation(e,n,i),this.applyMatrix4(_i),this}scale(e,n,i){return _i.makeScale(e,n,i),this.applyMatrix4(_i),this}lookAt(e){return Vd.lookAt(e),Vd.updateMatrix(),this.applyMatrix4(Vd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qa).negate(),this.translate(Qa.x,Qa.y,Qa.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pt(i,3))}else{let i=Math.min(e.length,n.count);for(let s=0;s<i;s++){let r=e[s];n.setXYZ(s,r.x,r.y,r.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];li.setFromBufferAttribute(r),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,li.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){let i=this.boundingSphere.center;if(li.setFromBufferAttribute(e),n)for(let r=0,a=n.length;r<a;r++){let o=n[r];El.setFromBufferAttribute(o),this.morphTargetsRelative?(vn.addVectors(li.min,El.min),li.expandByPoint(vn),vn.addVectors(li.max,El.max),li.expandByPoint(vn)):(li.expandByPoint(El.min),li.expandByPoint(El.max))}li.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)vn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(vn));if(n)for(let r=0,a=n.length;r<a;r++){let o=n[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)vn.fromBufferAttribute(o,c),l&&(Qa.fromBufferAttribute(e,c),vn.add(Qa)),s=Math.max(s,i.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,r=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let E=0;E<i.count;E++)o[E]=new q,l[E]=new q;let c=new q,u=new q,f=new q,p=new Je,h=new Je,g=new Je,v=new q,m=new q;function d(E,T,S){c.fromBufferAttribute(i,E),u.fromBufferAttribute(i,T),f.fromBufferAttribute(i,S),p.fromBufferAttribute(r,E),h.fromBufferAttribute(r,T),g.fromBufferAttribute(r,S),u.sub(c),f.sub(c),h.sub(p),g.sub(p);let I=1/(h.x*g.y-g.x*h.y);isFinite(I)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(f,-h.y).multiplyScalar(I),m.copy(f).multiplyScalar(h.x).addScaledVector(u,-g.x).multiplyScalar(I),o[E].add(v),o[T].add(v),o[S].add(v),l[E].add(m),l[T].add(m),l[S].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let E=0,T=x.length;E<T;++E){let S=x[E],I=S.start,N=S.count;for(let D=I,F=I+N;D<F;D+=3)d(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let _=new q,y=new q,M=new q,A=new q;function b(E){M.fromBufferAttribute(s,E),A.copy(M);let T=o[E];_.copy(T),_.sub(M.multiplyScalar(M.dot(T))).normalize(),y.crossVectors(A,T);let I=y.dot(l[E])<0?-1:1;a.setXYZW(E,_.x,_.y,_.z,I)}for(let E=0,T=x.length;E<T;++E){let S=x[E],I=S.start,N=S.count;for(let D=I,F=I+N;D<F;D+=3)b(e.getX(D+0)),b(e.getX(D+1)),b(e.getX(D+2))}}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Xt(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let p=0,h=i.count;p<h;p++)i.setXYZ(p,0,0,0);let s=new q,r=new q,a=new q,o=new q,l=new q,c=new q,u=new q,f=new q;if(e)for(let p=0,h=e.count;p<h;p+=3){let g=e.getX(p+0),v=e.getX(p+1),m=e.getX(p+2);s.fromBufferAttribute(n,g),r.fromBufferAttribute(n,v),a.fromBufferAttribute(n,m),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,h=n.count;p<h;p+=3)s.fromBufferAttribute(n,p+0),r.fromBufferAttribute(n,p+1),a.fromBufferAttribute(n,p+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)vn.fromBufferAttribute(e,n),vn.normalize(),e.setXYZ(n,vn.x,vn.y,vn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,f=o.normalized,p=new c.constructor(l.length*u),h=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?h=l[v]*o.data.stride+o.offset:h=l[v]*u;for(let d=0;d<u;d++)p[g++]=c[h++]}return new Xt(p,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);n.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let p=c[u],h=e(p,i);l.push(h)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,p=c.length;f<p;f++){let h=c[f];u.push(h.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(n))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let p=0,h=f.length;p<h;p++)u.push(f[p].clone(n));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},K0=new Nt,Kr=new ho,pu=new Ti,J0=new q,mu=new q,gu=new q,xu=new q,Hd=new q,vu=new q,$0=new q,yu=new q,nn=class extends Gn{constructor(e=new Yt,n=new Ns){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,n){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){vu.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],f=r[l];u!==0&&(Hd.fromBufferAttribute(f,e),a?vu.addScaledVector(Hd,u):vu.addScaledVector(Hd.sub(n),u))}n.add(vu)}return n}raycast(e,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pu.copy(i.boundingSphere),pu.applyMatrix4(r),Kr.copy(e.ray).recast(e.near),!(pu.containsPoint(Kr.origin)===!1&&(Kr.intersectSphere(pu,J0)===null||Kr.origin.distanceToSquared(J0)>(e.far-e.near)**2))&&(K0.copy(r).invert(),Kr.copy(e.ray).applyMatrix4(K0),!(i.boundingBox!==null&&Kr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Kr)))}_computeIntersections(e,n,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,p=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=p.length;g<v;g++){let m=p[g],d=a[m.materialIndex],x=Math.max(m.start,h.start),_=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let y=x,M=_;y<M;y+=3){let A=o.getX(y),b=o.getX(y+1),E=o.getX(y+2);s=_u(this,d,e,i,c,u,f,A,b,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let g=Math.max(0,h.start),v=Math.min(o.count,h.start+h.count);for(let m=g,d=v;m<d;m+=3){let x=o.getX(m),_=o.getX(m+1),y=o.getX(m+2);s=_u(this,a,e,i,c,u,f,x,_,y),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=p.length;g<v;g++){let m=p[g],d=a[m.materialIndex],x=Math.max(m.start,h.start),_=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let y=x,M=_;y<M;y+=3){let A=y,b=y+1,E=y+2;s=_u(this,d,e,i,c,u,f,A,b,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let g=Math.max(0,h.start),v=Math.min(l.count,h.start+h.count);for(let m=g,d=v;m<d;m+=3){let x=m,_=m+1,y=m+2;s=_u(this,a,e,i,c,u,f,x,_,y),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}}};function mM(t,e,n,i,s,r,a,o){let l;if(e.side===bn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Wi,o),l===null)return null;yu.copy(o),yu.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(yu);return c<n.near||c>n.far?null:{distance:c,point:yu.clone(),object:t}}function _u(t,e,n,i,s,r,a,o,l,c){t.getVertexPosition(o,mu),t.getVertexPosition(l,gu),t.getVertexPosition(c,xu);let u=mM(t,e,n,i,mu,gu,xu,$0);if(u){let f=new q;Mi.getBarycoord($0,mu,gu,xu,f),s&&(u.uv=Mi.getInterpolatedAttribute(s,o,l,c,f,new Je)),r&&(u.uv1=Mi.getInterpolatedAttribute(r,o,l,c,f,new Je)),a&&(u.normal=Mi.getInterpolatedAttribute(a,o,l,c,f,new q),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new q,materialIndex:0};Mi.getNormal(mu,gu,xu,p.normal),u.face=p,u.barycoord=f}return u}var fo=class t extends Yt{constructor(e=1,n=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],p=0,h=0;g("z","y","x",-1,-1,i,n,e,a,r,0),g("z","y","x",1,-1,i,n,-e,a,r,1),g("x","z","y",1,1,e,i,n,s,a,2),g("x","z","y",1,-1,e,i,-n,s,a,3),g("x","y","z",1,-1,e,n,i,s,r,4),g("x","y","z",-1,-1,e,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Pt(c,3)),this.setAttribute("normal",new Pt(u,3)),this.setAttribute("uv",new Pt(f,2));function g(v,m,d,x,_,y,M,A,b,E,T){let S=y/b,I=M/E,N=y/2,D=M/2,F=A/2,U=b+1,k=E+1,C=0,O=0,V=new q;for(let W=0;W<k;W++){let Q=W*I-D;for(let re=0;re<U;re++){let he=re*S-N;V[v]=he*x,V[m]=Q*_,V[d]=F,c.push(V.x,V.y,V.z),V[v]=0,V[m]=0,V[d]=A>0?1:-1,u.push(V.x,V.y,V.z),f.push(re/b),f.push(1-W/E),C+=1}}for(let W=0;W<E;W++)for(let Q=0;Q<b;Q++){let re=p+Q+U*W,he=p+Q+U*(W+1),pe=p+(Q+1)+U*(W+1),j=p+(Q+1)+U*W;l.push(re,he,j),l.push(he,pe,j),O+=6}o.addGroup(h,O,T),h+=O,p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function la(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=s.clone():Array.isArray(s)?e[n][i]=s.slice():e[n][i]=s}}return e}function Nn(t){let e={};for(let n=0;n<t.length;n++){let i=la(t[n]);for(let s in i)e[s]=i[s]}return e}function gM(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function vp(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}var Qg={clone:la,merge:Nn},xM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mn=class extends xr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xM,this.fragmentShader=vM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=la(e.uniforms),this.uniformsGroups=gM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?n.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[s]={type:"m4",value:a.toArray()}:n.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},Vl=class extends Gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=Gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},dr=new q,Q0=new Je,eg=new Je,_n=class extends Vl{constructor(e=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=Uu*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Md*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Uu*2*Math.atan(Math.tan(Md*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){dr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(dr.x,dr.y).multiplyScalar(-e/dr.z),dr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(dr.x,dr.y).multiplyScalar(-e/dr.z)}getViewSize(e,n){return this.getViewBounds(e,Q0,eg),n.subVectors(eg,Q0)}setViewOffset(e,n,i,s,r,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(Md*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,n-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},eo=-90,to=1,Vu=class extends Gn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(eo,to,e,n);s.layers=this.layers,this.add(s);let r=new _n(eo,to,e,n);r.layers=this.layers,this.add(r);let a=new _n(eo,to,e,n);a.layers=this.layers,this.add(a);let o=new _n(eo,to,e,n);o.layers=this.layers,this.add(o);let l=new _n(eo,to,e,n);l.layers=this.layers,this.add(l);let c=new _n(eo,to,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,s,r,a,o,l]=n;for(let c of n)this.remove(c);if(e===Gi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Dl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(n,r),e.setRenderTarget(i,1,s),e.render(n,a),e.setRenderTarget(i,2,s),e.render(n,o),e.setRenderTarget(i,3,s),e.render(n,l),e.setRenderTarget(i,4,s),e.render(n,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(n,u),e.setRenderTarget(f,p,h),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Hl=class extends Hn{constructor(e=[],n=aa,i,s,r,a,o,l,c,u){super(e,n,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Hu=class extends wi{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Hl(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fo(5,5,5),r=new Mn({name:"CubemapFromEquirect",uniforms:la(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bn,blending:Fs});r.uniforms.tEquirect.value=n;let a=new nn(s,r),o=n.minFilter;return n.minFilter===Mr&&(n.minFilter=Xi),new Vu(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,s);e.setRenderTarget(r)}},fn=class extends Gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},yM={type:"move"},po=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=n.getJointPose(v,i),d=this._getHandJoint(c,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=u.position.distanceTo(f.position),h=.02,g=.005;c.inputState.pinching&&p>h+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=h-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=n.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=n.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yM)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new fn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}};var ta=class extends Gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rs,this.environmentIntensity=1,this.environmentRotation=new rs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}},mo=class{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=Nu,this.updateRanges=[],this.version=0,this.uuid=mr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=n.array[i+s];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Vn=new q,na=class t{constructor(e,n,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)Vn.fromBufferAttribute(this,n),Vn.applyMatrix4(e),this.setXYZ(n,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Vn.fromBufferAttribute(this,n),Vn.applyNormalMatrix(e),this.setXYZ(n,Vn.x,Vn.y,Vn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Vn.fromBufferAttribute(this,n),Vn.transformDirection(e),this.setXYZ(n,Vn.x,Vn.y,Vn.z);return this}getComponent(e,n){let i=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(i=ss(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=Dt(i,this.array)),this.data.array[e*this.data.stride+this.offset+n]=i,this}setX(e,n){return this.normalized&&(n=Dt(n,this.array)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=Dt(n,this.array)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=Dt(n,this.array)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=Dt(n,this.array)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=ss(n,this.array)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=ss(n,this.array)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=ss(n,this.array)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=ss(n,this.array)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=Dt(n,this.array),i=Dt(i,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=Dt(n,this.array),i=Dt(i,this.array),s=Dt(s,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=Dt(n,this.array),i=Dt(i,this.array),s=Dt(s,this.array),r=Dt(r,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return new Xt(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new t(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Us=class extends xr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},no,bl=new q,io=new q,so=new q,ro=new Je,Cl=new Je,ex=new Nt,Mu=new q,Rl=new q,wu=new q,tg=new Je,Gd=new Je,ng=new Je,vr=class extends Gn{constructor(e=new Us){if(super(),this.isSprite=!0,this.type="Sprite",no===void 0){no=new Yt;let n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new mo(n,5);no.setIndex([0,1,2,0,2,3]),no.setAttribute("position",new na(i,3,0,!1)),no.setAttribute("uv",new na(i,2,3,!1))}this.geometry=no,this.material=e,this.center=new Je(.5,.5),this.count=1}raycast(e,n){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),io.setFromMatrixScale(this.matrixWorld),ex.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),so.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&io.multiplyScalar(-so.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Su(Mu.set(-.5,-.5,0),so,a,io,s,r),Su(Rl.set(.5,-.5,0),so,a,io,s,r),Su(wu.set(.5,.5,0),so,a,io,s,r),tg.set(0,0),Gd.set(1,0),ng.set(1,1);let o=e.ray.intersectTriangle(Mu,Rl,wu,!1,bl);if(o===null&&(Su(Rl.set(-.5,.5,0),so,a,io,s,r),Gd.set(0,1),o=e.ray.intersectTriangle(Mu,wu,Rl,!1,bl),o===null))return;let l=e.ray.origin.distanceTo(bl);l<e.near||l>e.far||n.push({distance:l,point:bl.clone(),uv:Mi.getInterpolation(bl,Mu,Rl,wu,tg,Gd,ng,new Je),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Su(t,e,n,i,s,r){ro.subVectors(t,n).addScalar(.5).multiply(i),s!==void 0?(Cl.x=r*ro.x-s*ro.y,Cl.y=s*ro.x+r*ro.y):Cl.copy(ro),t.copy(e),t.x+=Cl.x,t.y+=Cl.y,t.applyMatrix4(ex)}var Gu=class extends Hn{constructor(e=null,n=1,i=1,s,r,a,o,l,c=Qn,u=Qn,f,p){super(null,a,o,l,c,u,s,r,f,p),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gl=class extends Xt{constructor(e,n,i,s=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ao=new Nt,ig=new Nt,Tu=[],sg=new Si,_M=new Nt,Il=new nn,kl=new Ti,Wl=class extends nn{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new Gl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,_M)}computeBoundingBox(){let e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,ao),sg.copy(e.boundingBox).applyMatrix4(ao),this.boundingBox.union(sg)}computeBoundingSphere(){let e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ti),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,ao),kl.copy(e.boundingSphere).applyMatrix4(ao),this.boundingSphere.union(kl)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,n){n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){let i=n.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,n){let i=this.matrixWorld,s=this.count;if(Il.geometry=this.geometry,Il.material=this.material,Il.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kl.copy(this.boundingSphere),kl.applyMatrix4(i),e.ray.intersectsSphere(kl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ao),ig.multiplyMatrices(i,ao),Il.matrixWorld=ig,Il.raycast(e,Tu);for(let a=0,o=Tu.length;a<o;a++){let l=Tu[a];l.instanceId=r,l.object=this,n.push(l)}Tu.length=0}}setColorAt(e,n){this.instanceColor===null&&(this.instanceColor=new Gl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,n){n.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,n){let i=n.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Gu(new Float32Array(s*this.count),s,this.count,gh,Yi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Wd=new q,MM=new q,wM=new ht,is=class{constructor(e=new q(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,s){return this.normal.set(e,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let s=Wd.subVectors(i,n).cross(MM.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){let i=e.delta(Wd),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||wM.getNormalMatrix(e),s=this.coplanarPoint(Wd).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Jr=new Ti,SM=new Je(.5,.5),Au=new q,Xl=class{constructor(e=new is,n=new is,i=new is,s=new is,r=new is,a=new is){this.planes=[e,n,i,s,r,a]}set(e,n,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Gi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],p=r[6],h=r[7],g=r[8],v=r[9],m=r[10],d=r[11],x=r[12],_=r[13],y=r[14],M=r[15];if(s[0].setComponents(c-a,h-u,d-g,M-x).normalize(),s[1].setComponents(c+a,h+u,d+g,M+x).normalize(),s[2].setComponents(c+o,h+f,d+v,M+_).normalize(),s[3].setComponents(c-o,h-f,d-v,M-_).normalize(),i)s[4].setComponents(l,p,m,y).normalize(),s[5].setComponents(c-l,h-p,d-m,M-y).normalize();else if(s[4].setComponents(c-l,h-p,d-m,M-y).normalize(),n===Gi)s[5].setComponents(c+l,h+p,d+m,M+y).normalize();else if(n===Dl)s[5].setComponents(l,p,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Jr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Jr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Jr)}intersectsSprite(e){Jr.center.set(0,0,0);let n=SM.distanceTo(e.center);return Jr.radius=.7071067811865476+n,Jr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Jr)}intersectsSphere(e){let n=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(Au.x=s.normal.x>0?e.max.x:e.min.x,Au.y=s.normal.y>0?e.max.y:e.min.y,Au.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Au)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var qi=class extends Hn{constructor(e,n,i,s,r,a,o,l,c){super(e,n,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ia=class extends Hn{constructor(e,n,i=ls,s,r,a,o=Qn,l=Qn,c,u=lo,f=1){if(u!==lo&&u!==wo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:n,depth:f};super(p,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new uo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},ql=class extends Hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Wu=class t extends Yt{constructor(e=[],n=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new Pt(r,3)),this.setAttribute("normal",new Pt(r.slice(),3)),this.setAttribute("uv",new Pt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let _=new q,y=new q,M=new q;for(let A=0;A<n.length;A+=3)h(n[A+0],_),h(n[A+1],y),h(n[A+2],M),l(_,y,M,x)}function l(x,_,y,M){let A=M+1,b=[];for(let E=0;E<=A;E++){b[E]=[];let T=x.clone().lerp(y,E/A),S=_.clone().lerp(y,E/A),I=A-E;for(let N=0;N<=I;N++)N===0&&E===A?b[E][N]=T:b[E][N]=T.clone().lerp(S,N/I)}for(let E=0;E<A;E++)for(let T=0;T<2*(A-E)-1;T++){let S=Math.floor(T/2);T%2===0?(p(b[E][S+1]),p(b[E+1][S]),p(b[E][S])):(p(b[E][S+1]),p(b[E+1][S+1]),p(b[E+1][S]))}}function c(x){let _=new q;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(x),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function u(){let x=new q;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];let y=m(x)/2/Math.PI+.5,M=d(x)/Math.PI+.5;a.push(y,1-M)}g(),f()}function f(){for(let x=0;x<a.length;x+=6){let _=a[x+0],y=a[x+2],M=a[x+4],A=Math.max(_,y,M),b=Math.min(_,y,M);A>.9&&b<.1&&(_<.2&&(a[x+0]+=1),y<.2&&(a[x+2]+=1),M<.2&&(a[x+4]+=1))}}function p(x){r.push(x.x,x.y,x.z)}function h(x,_){let y=x*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function g(){let x=new q,_=new q,y=new q,M=new q,A=new Je,b=new Je,E=new Je;for(let T=0,S=0;T<r.length;T+=9,S+=6){x.set(r[T+0],r[T+1],r[T+2]),_.set(r[T+3],r[T+4],r[T+5]),y.set(r[T+6],r[T+7],r[T+8]),A.set(a[S+0],a[S+1]),b.set(a[S+2],a[S+3]),E.set(a[S+4],a[S+5]),M.copy(x).add(_).add(y).divideScalar(3);let I=m(M);v(A,S+0,x,I),v(b,S+2,_,I),v(E,S+4,y,I)}}function v(x,_,y,M){M<0&&x.x===1&&(a[_]=x.x-1),y.x===0&&y.z===0&&(a[_]=M/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function d(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.vertices,e.indices,e.radius,e.details)}};var Xu=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,n){let i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,s=this.getPoint(0),r=0;n.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),n.push(r),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){let i=this.getLengths(),s=0,r=i.length,a;n?a=n:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],p=i[s+1]-u,h=(a-u)/p;return(s+h)/(r-1)}getTangent(e,n){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=n||(a.isVector2?new Je:new q);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,n){let i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){let i=new q,s=[],r=[],a=[],o=new q,l=new Nt;for(let h=0;h<=e;h++){let g=h/e;s[h]=this.getTangentAt(g,new q)}r[0]=new q,a[0]=new q;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),p<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(s[h-1],s[h]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(xt(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(l.makeRotationAxis(o,g))}a[h].crossVectors(s[h],r[h])}if(n===!0){let h=Math.acos(xt(r[0].dot(r[e]),-1,1));h/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(h=-h);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],h*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function yp(){let t=0,e=0,n=0,i=0;function s(r,a,o,l){t=r,e=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let p=(a-r)/c-(o-r)/(c+u)+(o-a)/u,h=(o-a)/u-(l-a)/(u+f)+(l-o)/f;p*=u,h*=u,s(a,o,p,h)},calc:function(r){let a=r*r,o=a*r;return t+e*r+n*a+i*o}}}var Eu=new q,Xd=new yp,qd=new yp,Yd=new yp,Yl=class extends Xu{constructor(e=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=s}getPoint(e,n=new q){let i=n,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Eu.subVectors(s[0],s[1]).add(s[0]),c=Eu);let f=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Eu.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Eu),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),h),v=Math.pow(f.distanceToSquared(p),h),m=Math.pow(p.distanceToSquared(u),h);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Xd.initNonuniformCatmullRom(c.x,f.x,p.x,u.x,g,v,m),qd.initNonuniformCatmullRom(c.y,f.y,p.y,u.y,g,v,m),Yd.initNonuniformCatmullRom(c.z,f.z,p.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(Xd.initCatmullRom(c.x,f.x,p.x,u.x,this.tension),qd.initCatmullRom(c.y,f.y,p.y,u.y,this.tension),Yd.initCatmullRom(c.z,f.z,p.z,u.z,this.tension));return i.set(Xd.calc(l),qd.calc(l),Yd.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(new q().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function TM(t,e,n=2){let i=e&&e.length,s=i?e[0]*n:t.length,r=tx(t,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=RM(t,e,r,n)),t.length>80*n){o=1/0,l=1/0;let u=-1/0,f=-1/0;for(let p=n;p<s;p+=n){let h=t[p],g=t[p+1];h<o&&(o=h),g<l&&(l=g),h>u&&(u=h),g>f&&(f=g)}c=Math.max(u-o,f-l),c=c!==0?32767/c:0}return jl(r,a,n,o,l,c,0),a}function tx(t,e,n,i,s){let r;if(s===BM(t,e,n,i)>0)for(let a=e;a<n;a+=i)r=rg(a/i|0,t[a],t[a+1],r);else for(let a=n-i;a>=e;a-=i)r=rg(a/i|0,t[a],t[a+1],r);return r&&go(r,r.next)&&(Kl(r),r=r.next),r}function sa(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(go(n,n.next)||Kt(n.prev,n,n.next)===0)){if(Kl(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function jl(t,e,n,i,s,r,a){if(!t)return;!a&&r&&zM(t,i,s,r);let o=t;for(;t.prev!==t.next;){let l=t.prev,c=t.next;if(r?EM(t,i,s,r):AM(t)){e.push(l.i,t.i,c.i),Kl(t),t=c.next,o=c.next;continue}if(t=c,t===o){a?a===1?(t=bM(sa(t),e),jl(t,e,n,i,s,r,2)):a===2&&CM(t,e,n,i,s,r):jl(sa(t),e,n,i,s,r,1);break}}}function AM(t){let e=t.prev,n=t,i=t.next;if(Kt(e,n,i)>=0)return!1;let s=e.x,r=n.x,a=i.x,o=e.y,l=n.y,c=i.y,u=Math.min(s,r,a),f=Math.min(o,l,c),p=Math.max(s,r,a),h=Math.max(o,l,c),g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=p&&g.y>=f&&g.y<=h&&Pl(s,o,r,l,a,c,g.x,g.y)&&Kt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function EM(t,e,n,i){let s=t.prev,r=t,a=t.next;if(Kt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,f=r.y,p=a.y,h=Math.min(o,l,c),g=Math.min(u,f,p),v=Math.max(o,l,c),m=Math.max(u,f,p),d=$d(h,g,e,n,i),x=$d(v,m,e,n,i),_=t.prevZ,y=t.nextZ;for(;_&&_.z>=d&&y&&y.z<=x;){if(_.x>=h&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Pl(o,u,l,f,c,p,_.x,_.y)&&Kt(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=h&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Pl(o,u,l,f,c,p,y.x,y.y)&&Kt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=d;){if(_.x>=h&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Pl(o,u,l,f,c,p,_.x,_.y)&&Kt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=x;){if(y.x>=h&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Pl(o,u,l,f,c,p,y.x,y.y)&&Kt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function bM(t,e){let n=t;do{let i=n.prev,s=n.next.next;!go(i,s)&&ix(i,n,n.next,s)&&Zl(i,s)&&Zl(s,i)&&(e.push(i.i,n.i,s.i),Kl(n),Kl(n.next),n=t=s),n=n.next}while(n!==t);return sa(n)}function CM(t,e,n,i,s,r){let a=t;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&UM(a,o)){let l=sx(a,o);a=sa(a,a.next),l=sa(l,l.next),jl(a,e,n,i,s,r,0),jl(l,e,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==t)}function RM(t,e,n,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:t.length,c=tx(t,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(NM(c))}s.sort(IM);for(let r=0;r<s.length;r++)n=kM(s[r],n);return n}function IM(t,e){let n=t.x-e.x;if(n===0&&(n=t.y-e.y,n===0)){let i=(t.next.y-t.y)/(t.next.x-t.x),s=(e.next.y-e.y)/(e.next.x-e.x);n=i-s}return n}function kM(t,e){let n=PM(t,e);if(!n)return e;let i=sx(n,t);return sa(i,i.next),sa(n,n.next)}function PM(t,e){let n=e,i=t.x,s=t.y,r=-1/0,a;if(go(t,n))return n;do{if(go(t,n.next))return n.next;if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let f=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(f<=i&&f>r&&(r=f,a=n.x<n.next.x?n:n.next,f===i))return a}n=n.next}while(n!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&nx(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let f=Math.abs(s-n.y)/(i-n.x);Zl(n,t)&&(f<u||f===u&&(n.x>a.x||n.x===a.x&&LM(a,n)))&&(a=n,u=f)}n=n.next}while(n!==o);return a}function LM(t,e){return Kt(t.prev,t,e.prev)<0&&Kt(e.next,t,t.next)<0}function zM(t,e,n,i){let s=t;do s.z===0&&(s.z=$d(s.x,s.y,e,n,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==t);s.prevZ.nextZ=null,s.prevZ=null,DM(s)}function DM(t){let e,n=1;do{let i=t,s;t=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<n&&(o++,a=a.nextZ,!!a);c++);let l=n;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:t=s,s.prevZ=r,r=s;i=a}r.nextZ=null,n*=2}while(e>1);return t}function $d(t,e,n,i,s){return t=(t-n)*s|0,e=(e-i)*s|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function NM(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function nx(t,e,n,i,s,r,a,o){return(s-a)*(e-o)>=(t-a)*(r-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function Pl(t,e,n,i,s,r,a,o){return!(t===a&&e===o)&&nx(t,e,n,i,s,r,a,o)}function UM(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!FM(t,e)&&(Zl(t,e)&&Zl(e,t)&&OM(t,e)&&(Kt(t.prev,t,e.prev)||Kt(t,e.prev,e))||go(t,e)&&Kt(t.prev,t,t.next)>0&&Kt(e.prev,e,e.next)>0)}function Kt(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function go(t,e){return t.x===e.x&&t.y===e.y}function ix(t,e,n,i){let s=Cu(Kt(t,e,n)),r=Cu(Kt(t,e,i)),a=Cu(Kt(n,i,t)),o=Cu(Kt(n,i,e));return!!(s!==r&&a!==o||s===0&&bu(t,n,e)||r===0&&bu(t,i,e)||a===0&&bu(n,t,i)||o===0&&bu(n,e,i))}function bu(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Cu(t){return t>0?1:t<0?-1:0}function FM(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&ix(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function Zl(t,e){return Kt(t.prev,t,t.next)<0?Kt(t,e,t.next)>=0&&Kt(t,t.prev,e)>=0:Kt(t,e,t.prev)<0||Kt(t,t.next,e)<0}function OM(t,e){let n=t,i=!1,s=(t.x+e.x)/2,r=(t.y+e.y)/2;do n.y>r!=n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function sx(t,e){let n=Qd(t.i,t.x,t.y),i=Qd(e.i,e.x,e.y),s=t.next,r=e.prev;return t.next=e,e.prev=t,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function rg(t,e,n,i){let s=Qd(t,e,n);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Kl(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function Qd(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function BM(t,e,n,i){let s=0;for(let r=e,a=n-i;r<n;r+=i)s+=(t[a]-t[r])*(t[r+1]+t[a+1]),a=r;return s}var ep=class{static triangulate(e,n,i=2){return TM(e,n,i)}},Jl=class t{static area(e){let n=e.length,i=0;for(let s=n-1,r=0;r<n;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return t.area(e)<0}static triangulateShape(e,n){let i=[],s=[],r=[];ag(e),og(i,e);let a=e.length;n.forEach(ag);for(let l=0;l<n.length;l++)s.push(a),a+=n[l].length,og(i,n[l]);let o=ep.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function ag(t){let e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function og(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}var $l=class t extends Wu{constructor(e=1,n=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,n),this.type="OctahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new t(e.radius,e.detail)}},ci=class t extends Yt{constructor(e=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:s};let r=e/2,a=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,f=e/o,p=n/l,h=[],g=[],v=[],m=[];for(let d=0;d<u;d++){let x=d*p-a;for(let _=0;_<c;_++){let y=_*f-r;g.push(y,-x,0),v.push(0,0,1),m.push(_/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let x=0;x<o;x++){let _=x+c*d,y=x+c*(d+1),M=x+1+c*(d+1),A=x+1+c*d;h.push(_,y,A),h.push(y,M,A)}this.setIndex(h),this.setAttribute("position",new Pt(g,3)),this.setAttribute("normal",new Pt(v,3)),this.setAttribute("uv",new Pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ql=class t extends Yt{constructor(e=1,n=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new q,p=new q,h=[],g=[],v=[],m=[];for(let d=0;d<=i;d++){let x=[],_=d/i,y=0;d===0&&a===0?y=.5/n:d===i&&l===Math.PI&&(y=-.5/n);for(let M=0;M<=n;M++){let A=M/n;f.x=-e*Math.cos(s+A*r)*Math.sin(a+_*o),f.y=e*Math.cos(a+_*o),f.z=e*Math.sin(s+A*r)*Math.sin(a+_*o),g.push(f.x,f.y,f.z),p.copy(f).normalize(),v.push(p.x,p.y,p.z),m.push(A+y,1-_),x.push(c++)}u.push(x)}for(let d=0;d<i;d++)for(let x=0;x<n;x++){let _=u[d][x+1],y=u[d][x],M=u[d+1][x],A=u[d+1][x+1];(d!==0||a>0)&&h.push(_,y,A),(d!==i-1||l<Math.PI)&&h.push(y,M,A)}this.setIndex(h),this.setAttribute("position",new Pt(g,3)),this.setAttribute("normal",new Pt(v,3)),this.setAttribute("uv",new Pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var qu=class extends xr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Og,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Yu=class extends xr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ru(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function VM(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var ra=class{constructor(e,n,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=n[++i],e<s)break e}a=n.length;break t}if(!(e>=r)){let o=n[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=n[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<n[o]?a=o:i=o+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)n[a]=i[r+a];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ju=class extends ra{constructor(e,n,i,s){super(e,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jd,endingEnd:jd}}intervalChanged_(e,n,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Zd:r=e,o=2*n-i;break;case Kd:r=s.length-2,o=n+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Zd:a=e,l=2*i-n;break;case Kd:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=n}let c=(i-n)*.5,u=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,h=this._weightNext,g=(i-n)/(s-n),v=g*g,m=v*g,d=-p*m+2*p*v-p*g,x=(1+p)*m+(-1.5-2*p)*v+(-.5+p)*g+1,_=(-1-h)*m+(1.5+h)*v+.5*g,y=h*m-h*v;for(let M=0;M!==o;++M)r[M]=d*a[u+M]+x*a[c+M]+_*a[l+M]+y*a[f+M];return r}},Zu=class extends ra{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-n)/(s-n),f=1-u;for(let p=0;p!==o;++p)r[p]=a[c+p]*f+a[l+p]*u;return r}},Ku=class extends ra{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ui=class{constructor(e,n,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ru(n,this.TimeBufferType),this.values=Ru(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:Ru(e.times,Array),values:Ru(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ku(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ju(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let n;switch(e){case Ll:n=this.InterpolantFactoryMethodDiscrete;break;case Du:n=this.InterpolantFactoryMethodLinear;break;case Iu:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ll;case this.InterpolantFactoryMethodLinear:return Du;case this.InterpolantFactoryMethodSmooth:return Iu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=e}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=e}return this}trim(e,n){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>n;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&VM(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Iu,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*i,p=f-i,h=f+i;for(let g=0;g!==i;++g){let v=n[f+g];if(v!==n[p+g]||v!==n[h+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*i,p=a*i;for(let h=0;h!==i;++h)n[p+h]=n[f+h]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)n[l+c]=n[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=n.slice(0,a*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,e,n);return s.createInterpolant=this.createInterpolant,s}};ui.prototype.ValueTypeName="";ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=Du;var yr=class extends ui{constructor(e,n,i){super(e,n,i)}};yr.prototype.ValueTypeName="bool";yr.prototype.ValueBufferType=Array;yr.prototype.DefaultInterpolation=Ll;yr.prototype.InterpolantFactoryMethodLinear=void 0;yr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ju=class extends ui{constructor(e,n,i,s){super(e,n,i,s)}};Ju.prototype.ValueTypeName="color";var $u=class extends ui{constructor(e,n,i,s){super(e,n,i,s)}};$u.prototype.ValueTypeName="number";var Qu=class extends ra{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=e*o;for(let u=c+o;c!==u;c+=4)Ds.slerpFlat(r,0,a,c-o,a,c,l);return r}},ec=class extends ui{constructor(e,n,i,s){super(e,n,i,s)}InterpolantFactoryMethodLinear(e){return new Qu(this.times,this.values,this.getValueSize(),e)}};ec.prototype.ValueTypeName="quaternion";ec.prototype.InterpolantFactoryMethodSmooth=void 0;var _r=class extends ui{constructor(e,n,i){super(e,n,i)}};_r.prototype.ValueTypeName="string";_r.prototype.ValueBufferType=Array;_r.prototype.DefaultInterpolation=Ll;_r.prototype.InterpolantFactoryMethodLinear=void 0;_r.prototype.InterpolantFactoryMethodSmooth=void 0;var eh=class extends ui{constructor(e,n,i,s){super(e,n,i,s)}};eh.prototype.ValueTypeName="vector";var th=class{constructor(e,n,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,p=c.length;f<p;f+=2){let h=c[f],g=c[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},rx=new th,nh=class{constructor(e){this.manager=e!==void 0?e:rx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){let i=this;return new Promise(function(s,r){i.load(e,s,n,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};nh.DEFAULT_MATERIAL_NAME="__DEFAULT";var xo=class extends Vl{constructor(e=-1,n=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}};var ih=class extends _n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var _p="\\[\\]\\.:\\/",HM=new RegExp("["+_p+"]","g"),Mp="[^"+_p+"]",GM="[^"+_p.replace("\\.","")+"]",WM=/((?:WC+[\/:])*)/.source.replace("WC",Mp),XM=/(WCOD+)?/.source.replace("WCOD",GM),qM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mp),YM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mp),jM=new RegExp("^"+WM+XM+qM+YM+"$"),ZM=["material","materials","bones","map"],tp=class{constructor(e,n,i){let s=i||Ht.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,s)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},Ht=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(HM,"")}static parseTrackName(e){let n=jM.exec(e);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ZM.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[n++]=i[s]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ht.Composite=tp;Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray];Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kC=new Float32Array(1);function wp(t,e,n,i){let s=KM(i);switch(n){case fp:return t*e;case gh:return t*e/s.components*s.byteLength;case xh:return t*e/s.components*s.byteLength;case pp:return t*e*2/s.components*s.byteLength;case vh:return t*e*2/s.components*s.byteLength;case dp:return t*e*3/s.components*s.byteLength;case Ai:return t*e*4/s.components*s.byteLength;case yh:return t*e*4/s.components*s.byteLength;case ic:case sc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case rc:case ac:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Mh:case Sh:return Math.max(t,16)*Math.max(e,8)/4;case _h:case wh:return Math.max(t,8)*Math.max(e,8)/2;case Th:case Ah:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Eh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case bh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Ch:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Rh:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Ih:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case kh:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Ph:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Lh:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case zh:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Dh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Nh:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Uh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Fh:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Oh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Bh:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Vh:case Hh:case Gh:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Wh:case Xh:return Math.ceil(t/4)*Math.ceil(e/4)*8;case qh:case Yh:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function KM(t){switch(t){case os:case lp:return{byteLength:1,components:1};case yo:case cp:case _o:return{byteLength:2,components:1};case ph:case mh:return{byteLength:2,components:4};case ls:case dh:case Yi:return{byteLength:4,components:1};case up:case hp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Rx(){let t=null,e=!1,n=null,i=null;function s(r,a){n(r,a),i=t.requestAnimationFrame(s)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(s),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function $M(t){let e=new WeakMap;function n(o,l){let c=o.array,u=o.usage,f=c.byteLength,p=t.createBuffer();t.bindBuffer(l,p),t.bufferData(l,c,u),o.onUploadCallback();let h;if(c instanceof Float32Array)h=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=t.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=t.HALF_FLOAT:h=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=t.SHORT;else if(c instanceof Uint32Array)h=t.UNSIGNED_INT;else if(c instanceof Int32Array)h=t.INT;else if(c instanceof Int8Array)h=t.BYTE;else if(c instanceof Uint8Array)h=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let u=l.array,f=l.updateRanges;if(t.bindBuffer(c,o),f.length===0)t.bufferSubData(c,0,u);else{f.sort((h,g)=>h.start-g.start);let p=0;for(let h=1;h<f.length;h++){let g=f[p],v=f[h];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++p,f[p]=v)}f.length=p+1;for(let h=0,g=f.length;h<g;h++){let v=f[h];t.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var QM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ew=`#ifdef USE_ALPHAHASH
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
#endif`,tw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,iw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rw=`#ifdef USE_AOMAP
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
#endif`,aw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ow=`#ifdef USE_BATCHING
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
#endif`,lw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fw=`#ifdef USE_IRIDESCENCE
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
#endif`,dw=`#ifdef USE_BUMPMAP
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
#endif`,pw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vw=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yw=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_w=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Mw=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ww=`#define PI 3.141592653589793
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
} // validated`,Sw=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Tw=`vec3 transformedNormal = objectNormal;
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
#endif`,Aw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ew=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rw="gl_FragColor = linearToOutputTexel( gl_FragColor );",Iw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kw=`#ifdef USE_ENVMAP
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
#endif`,Pw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lw=`#ifdef USE_ENVMAP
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
#endif`,zw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dw=`#ifdef USE_ENVMAP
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
#endif`,Nw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Uw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ow=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bw=`#ifdef USE_GRADIENTMAP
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
}`,Vw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ww=`uniform bool receiveShadow;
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
#endif`,Xw=`#ifdef USE_ENVMAP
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
#endif`,qw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kw=`PhysicalMaterial material;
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
#endif`,Jw=`struct PhysicalMaterial {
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
}`,$w=`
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
#endif`,Qw=`#if defined( RE_IndirectDiffuse )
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
#endif`,eS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,aS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,oS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lS=`#if defined( USE_POINTS_UV )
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
#endif`,cS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fS=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pS=`#ifdef USE_MORPHTARGETS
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
#endif`,mS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_S=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,MS=`#ifdef USE_NORMALMAP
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
#endif`,wS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,SS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,TS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,AS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ES=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,CS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,RS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,IS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,PS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,LS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,DS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,NS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,US=`float getShadowMask() {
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
}`,FS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,OS=`#ifdef USE_SKINNING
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
#endif`,BS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,VS=`#ifdef USE_SKINNING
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
#endif`,HS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,GS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,WS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,XS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qS=`#ifdef USE_TRANSMISSION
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
#endif`,YS=`#ifdef USE_TRANSMISSION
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
#endif`,jS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ZS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,KS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,JS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$S=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,QS=`uniform sampler2D t2D;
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
}`,e2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,n2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s2=`#include <common>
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
}`,r2=`#if DEPTH_PACKING == 3200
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
}`,a2=`#define DISTANCE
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
}`,o2=`#define DISTANCE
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
}`,l2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,c2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u2=`uniform float scale;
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
}`,h2=`uniform vec3 diffuse;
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
}`,f2=`#include <common>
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
}`,d2=`uniform vec3 diffuse;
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
}`,p2=`#define LAMBERT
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
}`,m2=`#define LAMBERT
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
}`,g2=`#define MATCAP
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
}`,x2=`#define MATCAP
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
}`,v2=`#define NORMAL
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
}`,y2=`#define NORMAL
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
}`,_2=`#define PHONG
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
}`,M2=`#define PHONG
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
}`,w2=`#define STANDARD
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
}`,S2=`#define STANDARD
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
}`,T2=`#define TOON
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
}`,A2=`#define TOON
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
}`,E2=`uniform float size;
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
}`,b2=`uniform vec3 diffuse;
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
}`,C2=`#include <common>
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
}`,R2=`uniform vec3 color;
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
}`,I2=`uniform float rotation;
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
}`,k2=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:QM,alphahash_pars_fragment:ew,alphamap_fragment:tw,alphamap_pars_fragment:nw,alphatest_fragment:iw,alphatest_pars_fragment:sw,aomap_fragment:rw,aomap_pars_fragment:aw,batching_pars_vertex:ow,batching_vertex:lw,begin_vertex:cw,beginnormal_vertex:uw,bsdfs:hw,iridescence_fragment:fw,bumpmap_pars_fragment:dw,clipping_planes_fragment:pw,clipping_planes_pars_fragment:mw,clipping_planes_pars_vertex:gw,clipping_planes_vertex:xw,color_fragment:vw,color_pars_fragment:yw,color_pars_vertex:_w,color_vertex:Mw,common:ww,cube_uv_reflection_fragment:Sw,defaultnormal_vertex:Tw,displacementmap_pars_vertex:Aw,displacementmap_vertex:Ew,emissivemap_fragment:bw,emissivemap_pars_fragment:Cw,colorspace_fragment:Rw,colorspace_pars_fragment:Iw,envmap_fragment:kw,envmap_common_pars_fragment:Pw,envmap_pars_fragment:Lw,envmap_pars_vertex:zw,envmap_physical_pars_fragment:Xw,envmap_vertex:Dw,fog_vertex:Nw,fog_pars_vertex:Uw,fog_fragment:Fw,fog_pars_fragment:Ow,gradientmap_pars_fragment:Bw,lightmap_pars_fragment:Vw,lights_lambert_fragment:Hw,lights_lambert_pars_fragment:Gw,lights_pars_begin:Ww,lights_toon_fragment:qw,lights_toon_pars_fragment:Yw,lights_phong_fragment:jw,lights_phong_pars_fragment:Zw,lights_physical_fragment:Kw,lights_physical_pars_fragment:Jw,lights_fragment_begin:$w,lights_fragment_maps:Qw,lights_fragment_end:eS,logdepthbuf_fragment:tS,logdepthbuf_pars_fragment:nS,logdepthbuf_pars_vertex:iS,logdepthbuf_vertex:sS,map_fragment:rS,map_pars_fragment:aS,map_particle_fragment:oS,map_particle_pars_fragment:lS,metalnessmap_fragment:cS,metalnessmap_pars_fragment:uS,morphinstance_vertex:hS,morphcolor_vertex:fS,morphnormal_vertex:dS,morphtarget_pars_vertex:pS,morphtarget_vertex:mS,normal_fragment_begin:gS,normal_fragment_maps:xS,normal_pars_fragment:vS,normal_pars_vertex:yS,normal_vertex:_S,normalmap_pars_fragment:MS,clearcoat_normal_fragment_begin:wS,clearcoat_normal_fragment_maps:SS,clearcoat_pars_fragment:TS,iridescence_pars_fragment:AS,opaque_fragment:ES,packing:bS,premultiplied_alpha_fragment:CS,project_vertex:RS,dithering_fragment:IS,dithering_pars_fragment:kS,roughnessmap_fragment:PS,roughnessmap_pars_fragment:LS,shadowmap_pars_fragment:zS,shadowmap_pars_vertex:DS,shadowmap_vertex:NS,shadowmask_pars_fragment:US,skinbase_vertex:FS,skinning_pars_vertex:OS,skinning_vertex:BS,skinnormal_vertex:VS,specularmap_fragment:HS,specularmap_pars_fragment:GS,tonemapping_fragment:WS,tonemapping_pars_fragment:XS,transmission_fragment:qS,transmission_pars_fragment:YS,uv_pars_fragment:jS,uv_pars_vertex:ZS,uv_vertex:KS,worldpos_vertex:JS,background_vert:$S,background_frag:QS,backgroundCube_vert:e2,backgroundCube_frag:t2,cube_vert:n2,cube_frag:i2,depth_vert:s2,depth_frag:r2,distanceRGBA_vert:a2,distanceRGBA_frag:o2,equirect_vert:l2,equirect_frag:c2,linedashed_vert:u2,linedashed_frag:h2,meshbasic_vert:f2,meshbasic_frag:d2,meshlambert_vert:p2,meshlambert_frag:m2,meshmatcap_vert:g2,meshmatcap_frag:x2,meshnormal_vert:v2,meshnormal_frag:y2,meshphong_vert:_2,meshphong_frag:M2,meshphysical_vert:w2,meshphysical_frag:S2,meshtoon_vert:T2,meshtoon_frag:A2,points_vert:E2,points_frag:b2,shadow_vert:C2,shadow_frag:R2,sprite_vert:I2,sprite_frag:k2},Pe={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},cs={basic:{uniforms:Nn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:Nn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new tt(0)}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:Nn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:Nn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:Nn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new tt(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:Nn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:Nn([Pe.points,Pe.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:Nn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:Nn([Pe.common,Pe.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:Nn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:Nn([Pe.sprite,Pe.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distanceRGBA:{uniforms:Nn([Pe.common,Pe.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distanceRGBA_vert,fragmentShader:dt.distanceRGBA_frag},shadow:{uniforms:Nn([Pe.lights,Pe.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};cs.physical={uniforms:Nn([cs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var jh={r:0,b:0,g:0},ca=new rs,P2=new Nt;function L2(t,e,n,i,s,r,a){let o=new tt(0),l=r===!0?0:1,c,u,f=null,p=0,h=null;function g(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?n:e).get(y)),y}function v(_){let y=!1,M=g(_);M===null?d(o,l):M&&M.isColor&&(d(M,1),y=!0);let A=t.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(t.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function m(_,y){let M=g(y);M&&(M.isCubeTexture||M.mapping===tc)?(u===void 0&&(u=new nn(new fo(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:la(cs.backgroundCube.uniforms),vertexShader:cs.backgroundCube.vertexShader,fragmentShader:cs.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,b,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ca.copy(y.backgroundRotation),ca.x*=-1,ca.y*=-1,ca.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ca.y*=-1,ca.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(P2.makeRotationFromEuler(ca)),u.material.toneMapped=wt.getTransfer(M.colorSpace)!==kt,(f!==M||p!==M.version||h!==t.toneMapping)&&(u.material.needsUpdate=!0,f=M,p=M.version,h=t.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new nn(new ci(2,2),new Mn({name:"BackgroundMaterial",uniforms:la(cs.background.uniforms),vertexShader:cs.background.vertexShader,fragmentShader:cs.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=wt.getTransfer(M.colorSpace)!==kt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||p!==M.version||h!==t.toneMapping)&&(c.material.needsUpdate=!0,f=M,p=M.version,h=t.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function d(_,y){_.getRGB(jh,vp(t)),i.buffers.color.setClear(jh.r,jh.g,jh.b,y,a)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),l=y,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,d(o,l)},render:v,addToRenderList:m,dispose:x}}function z2(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,a=!1;function o(S,I,N,D,F){let U=!1,k=f(D,N,I);r!==k&&(r=k,c(r.object)),U=h(S,D,N,F),U&&g(S,D,N,F),F!==null&&e.update(F,t.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,y(S,I,N,D),F!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return t.createVertexArray()}function c(S){return t.bindVertexArray(S)}function u(S){return t.deleteVertexArray(S)}function f(S,I,N){let D=N.wireframe===!0,F=i[S.id];F===void 0&&(F={},i[S.id]=F);let U=F[I.id];U===void 0&&(U={},F[I.id]=U);let k=U[D];return k===void 0&&(k=p(l()),U[D]=k),k}function p(S){let I=[],N=[],D=[];for(let F=0;F<n;F++)I[F]=0,N[F]=0,D[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:D,object:S,attributes:{},index:null}}function h(S,I,N,D){let F=r.attributes,U=I.attributes,k=0,C=N.getAttributes();for(let O in C)if(C[O].location>=0){let W=F[O],Q=U[O];if(Q===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(Q=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(Q=S.instanceColor)),W===void 0||W.attribute!==Q||Q&&W.data!==Q.data)return!0;k++}return r.attributesNum!==k||r.index!==D}function g(S,I,N,D){let F={},U=I.attributes,k=0,C=N.getAttributes();for(let O in C)if(C[O].location>=0){let W=U[O];W===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(W=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(W=S.instanceColor));let Q={};Q.attribute=W,W&&W.data&&(Q.data=W.data),F[O]=Q,k++}r.attributes=F,r.attributesNum=k,r.index=D}function v(){let S=r.newAttributes;for(let I=0,N=S.length;I<N;I++)S[I]=0}function m(S){d(S,0)}function d(S,I){let N=r.newAttributes,D=r.enabledAttributes,F=r.attributeDivisors;N[S]=1,D[S]===0&&(t.enableVertexAttribArray(S),D[S]=1),F[S]!==I&&(t.vertexAttribDivisor(S,I),F[S]=I)}function x(){let S=r.newAttributes,I=r.enabledAttributes;for(let N=0,D=I.length;N<D;N++)I[N]!==S[N]&&(t.disableVertexAttribArray(N),I[N]=0)}function _(S,I,N,D,F,U,k){k===!0?t.vertexAttribIPointer(S,I,N,F,U):t.vertexAttribPointer(S,I,N,D,F,U)}function y(S,I,N,D){v();let F=D.attributes,U=N.getAttributes(),k=I.defaultAttributeValues;for(let C in U){let O=U[C];if(O.location>=0){let V=F[C];if(V===void 0&&(C==="instanceMatrix"&&S.instanceMatrix&&(V=S.instanceMatrix),C==="instanceColor"&&S.instanceColor&&(V=S.instanceColor)),V!==void 0){let W=V.normalized,Q=V.itemSize,re=e.get(V);if(re===void 0)continue;let he=re.buffer,pe=re.type,j=re.bytesPerElement,X=pe===t.INT||pe===t.UNSIGNED_INT||V.gpuType===dh;if(V.isInterleavedBufferAttribute){let ee=V.data,ae=ee.stride,_e=V.offset;if(ee.isInstancedInterleavedBuffer){for(let ce=0;ce<O.locationSize;ce++)d(O.location+ce,ee.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ce=0;ce<O.locationSize;ce++)m(O.location+ce);t.bindBuffer(t.ARRAY_BUFFER,he);for(let ce=0;ce<O.locationSize;ce++)_(O.location+ce,Q/O.locationSize,pe,W,ae*j,(_e+Q/O.locationSize*ce)*j,X)}else{if(V.isInstancedBufferAttribute){for(let ee=0;ee<O.locationSize;ee++)d(O.location+ee,V.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ee=0;ee<O.locationSize;ee++)m(O.location+ee);t.bindBuffer(t.ARRAY_BUFFER,he);for(let ee=0;ee<O.locationSize;ee++)_(O.location+ee,Q/O.locationSize,pe,W,Q*j,Q/O.locationSize*ee*j,X)}}else if(k!==void 0){let W=k[C];if(W!==void 0)switch(W.length){case 2:t.vertexAttrib2fv(O.location,W);break;case 3:t.vertexAttrib3fv(O.location,W);break;case 4:t.vertexAttrib4fv(O.location,W);break;default:t.vertexAttrib1fv(O.location,W)}}}}x()}function M(){E();for(let S in i){let I=i[S];for(let N in I){let D=I[N];for(let F in D)u(D[F].object),delete D[F];delete I[N]}delete i[S]}}function A(S){if(i[S.id]===void 0)return;let I=i[S.id];for(let N in I){let D=I[N];for(let F in D)u(D[F].object),delete D[F];delete I[N]}delete i[S.id]}function b(S){for(let I in i){let N=i[I];if(N[S.id]===void 0)continue;let D=N[S.id];for(let F in D)u(D[F].object),delete D[F];delete N[S.id]}}function E(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:T,dispose:M,releaseStatesOfGeometry:A,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function D2(t,e,n){let i;function s(c){i=c}function r(c,u){t.drawArrays(i,c,u),n.update(u,i,1)}function a(c,u,f){f!==0&&(t.drawArraysInstanced(i,c,u,f),n.update(u,i,f))}function o(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let h=0;for(let g=0;g<f;g++)h+=u[g];n.update(h,i,1)}function l(c,u,f,p){if(f===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<c.length;g++)a(c[g],u[g],p[g]);else{h.multiDrawArraysInstancedWEBGL(i,c,0,u,0,p,0,f);let g=0;for(let v=0;v<f;v++)g+=u[v]*p[v];n.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function N2(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==Ai&&i.convert(b)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let E=b===_o&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==os&&i.convert(b)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Yi&&!E)}function l(b){if(b==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=n.logarithmicDepthBuffer===!0,p=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),d=t.getParameter(t.MAX_VERTEX_ATTRIBS),x=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),_=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,A=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:h,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:M,maxSamples:A}}function U2(t){let e=this,n=null,i=0,s=!1,r=!1,a=new is,o=new ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let h=f.length!==0||p||i!==0||s;return s=p,i=f.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){n=u(f,p,0)},this.setState=function(f,p,h){let g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,d=t.get(f);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let x=r?0:i,_=x*4,y=d.clippingState||null;l.value=y,y=u(g,p,_,h);for(let M=0;M!==_;++M)y[M]=n[M];d.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,p,h,g){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let d=h+v*4,x=p.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<d)&&(m=new Float32Array(d));for(let _=0,y=h;_!==v;++_,y+=4)a.copy(f[_]).applyMatrix4(x,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function F2(t){let e=new WeakMap;function n(a,o){return o===uh?a.mapping=aa:o===hh&&(a.mapping=oa),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===uh||o===hh)if(e.has(a)){let l=e.get(a).texture;return n(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Hu(l.height);return c.fromEquirectangularTexture(t,a),e.set(a,c),a.addEventListener("dispose",s),n(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var To=4,ax=[.125,.215,.35,.446,.526,.582],fa=20,Sp=new xo,ox=new tt,Tp=null,Ap=0,Ep=0,bp=!1,ha=(1+Math.sqrt(5))/2,So=1/ha,lx=[new q(-ha,So,0),new q(ha,So,0),new q(-So,0,ha),new q(So,0,ha),new q(0,ha,-So),new q(0,ha,So),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],O2=new q,Jh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,s=100,r={}){let{size:a=256,position:o=O2}=r;Tp=this._renderer.getRenderTarget(),Ap=this._renderer.getActiveCubeFace(),Ep=this._renderer.getActiveMipmapLevel(),bp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ux(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Tp,Ap,Ep),this._renderer.xr.enabled=bp,e.scissorTest=!1,Zh(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===aa||e.mapping===oa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Tp=this._renderer.getRenderTarget(),Ap=this._renderer.getActiveCubeFace(),Ep=this._renderer.getActiveMipmapLevel(),bp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Xi,minFilter:Xi,generateMipmaps:!1,type:_o,format:Ai,colorSpace:ea,depthBuffer:!1},s=cx(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cx(e,n,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=B2(r)),this._blurMaterial=V2(r,e,n)}return s}_compileMaterial(e){let n=new nn(this._lodPlanes[0],e);this._renderer.compile(n,Sp)}_sceneToCubeUV(e,n,i,s,r){let l=new _n(90,1,n,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,h=f.toneMapping;f.getClearColor(ox),f.toneMapping=Os,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let v=new Ns({name:"PMREM.Background",side:bn,depthWrite:!1,depthTest:!1}),m=new nn(new fo,v),d=!1,x=e.background;x?x.isColor&&(v.color.copy(x),e.background=null,d=!0):(v.color.copy(ox),d=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[_],r.y,r.z)):y===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[_]));let M=this._cubeSize;Zh(s,y*M,_>2?M:0,M,M),f.setRenderTarget(s),d&&f.render(m,l),f.render(e,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=h,f.autoClear=p,e.background=x}_textureToCubeUV(e,n){let i=this._renderer,s=e.mapping===aa||e.mapping===oa;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hx()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ux());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new nn(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Zh(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(a,Sp)}_applyPMREM(e){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=lx[(s-r-1)%lx.length];this._blur(e,r-1,r,a,o)}n.autoClear=i}_blur(e,n,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,n,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,n,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new nn(this._lodPlanes[s],c),p=c.uniforms,h=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*fa-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):fa;m>fa&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${fa}`);let d=[],x=0;for(let b=0;b<fa;++b){let E=b/v,T=Math.exp(-E*E/2);d.push(T),b===0?x+=T:b<m&&(x+=2*T)}for(let b=0;b<d.length;b++)d[b]=d[b]/x;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:_}=this;p.dTheta.value=g,p.mipInt.value=_-i;let y=this._sizeLods[s],M=3*y*(s>_-To?s-_+To:0),A=4*(this._cubeSize-y);Zh(n,M,A,3*y,2*y),l.setRenderTarget(n),l.render(f,Sp)}};function B2(t){let e=[],n=[],i=[],s=t,r=t-To+1+ax.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);n.push(o);let l=1/o;a>t-To?l=ax[a-t+To-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),u=-c,f=1+c,p=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,g=6,v=3,m=2,d=1,x=new Float32Array(v*g*h),_=new Float32Array(m*g*h),y=new Float32Array(d*g*h);for(let A=0;A<h;A++){let b=A%3*2/3-1,E=A>2?0:-1,T=[b,E,0,b+2/3,E,0,b+2/3,E+1,0,b,E,0,b+2/3,E+1,0,b,E+1,0];x.set(T,v*g*A),_.set(p,m*g*A);let S=[A,A,A,A,A,A];y.set(S,d*g*A)}let M=new Yt;M.setAttribute("position",new Xt(x,v)),M.setAttribute("uv",new Xt(_,m)),M.setAttribute("faceIndex",new Xt(y,d)),e.push(M),s>To&&s--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function cx(t,e,n){let i=new wi(t,e,n);return i.texture.mapping=tc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Zh(t,e,n,i,s){t.viewport.set(e,n,i,s),t.scissor.set(e,n,i,s)}function V2(t,e,n){let i=new Float32Array(fa),s=new q(0,1,0);return new Mn({name:"SphericalGaussianBlur",defines:{n:fa,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Up(),fragmentShader:`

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
		`,blending:Fs,depthTest:!1,depthWrite:!1})}function ux(){return new Mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Up(),fragmentShader:`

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
		`,blending:Fs,depthTest:!1,depthWrite:!1})}function hx(){return new Mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Up(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fs,depthTest:!1,depthWrite:!1})}function Up(){return`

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
	`}function H2(t){let e=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===uh||l===hh,u=l===aa||l===oa;if(c||u){let f=e.get(o),p=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return n===null&&(n=new Jh(t)),f=c?n.fromEquirectangular(o,f):n.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let h=o.image;return c&&h&&h.height>0||u&&h&&s(h)?(n===null&&(n=new Jh(t)),f=c?n.fromEquirectangular(o):n.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:a}}function G2(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=t.getExtension(i)}return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&co("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function W2(t,e,n,i){let s={},r=new WeakMap;function a(f){let p=f.target;p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id];let h=r.get(p);h&&(e.remove(h),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,n.memory.geometries--}function o(f,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,n.memory.geometries++),p}function l(f){let p=f.attributes;for(let h in p)e.update(p[h],t.ARRAY_BUFFER)}function c(f){let p=[],h=f.index,g=f.attributes.position,v=0;if(h!==null){let x=h.array;v=h.version;for(let _=0,y=x.length;_<y;_+=3){let M=x[_+0],A=x[_+1],b=x[_+2];p.push(M,A,A,b,b,M)}}else if(g!==void 0){let x=g.array;v=g.version;for(let _=0,y=x.length/3-1;_<y;_+=3){let M=_+0,A=_+1,b=_+2;p.push(M,A,A,b,b,M)}}else return;let m=new(xp(p)?Bl:Ol)(p,1);m.version=v;let d=r.get(f);d&&e.remove(d),r.set(f,m)}function u(f){let p=r.get(f);if(p){let h=f.index;h!==null&&p.version<h.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function X2(t,e,n){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,h){t.drawElements(i,h,r,p*a),n.update(h,i,1)}function c(p,h,g){g!==0&&(t.drawElementsInstanced(i,h,r,p*a,g),n.update(h,i,g))}function u(p,h,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,p,0,g);let m=0;for(let d=0;d<g;d++)m+=h[d];n.update(m,i,1)}function f(p,h,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)c(p[d]/a,h[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(i,h,0,r,p,0,v,0,g);let d=0;for(let x=0;x<g;x++)d+=h[x]*v[x];n.update(d,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function q2(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(r/3);break;case t.LINES:n.lines+=o*(r/2);break;case t.LINE_STRIP:n.lines+=o*(r-1);break;case t.LINE_LOOP:n.lines+=o*r;break;case t.POINTS:n.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Y2(t,e,n){let i=new WeakMap,s=new qt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,p=i.get(o);if(p===void 0||p.count!==f){let T=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",T)};p!==void 0&&p.texture.dispose();let h=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],_=0;h===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let y=o.attributes.position.count*_,M=1;y>e.maxTextureSize&&(M=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let A=new Float32Array(y*M*4*f),b=new Ul(A,y,M,f);b.type=Yi,b.needsUpdate=!0;let E=_*4;for(let S=0;S<f;S++){let I=m[S],N=d[S],D=x[S],F=y*M*4*S;for(let U=0;U<I.count;U++){let k=U*E;h===!0&&(s.fromBufferAttribute(I,U),A[F+k+0]=s.x,A[F+k+1]=s.y,A[F+k+2]=s.z,A[F+k+3]=0),g===!0&&(s.fromBufferAttribute(N,U),A[F+k+4]=s.x,A[F+k+5]=s.y,A[F+k+6]=s.z,A[F+k+7]=0),v===!0&&(s.fromBufferAttribute(D,U),A[F+k+8]=s.x,A[F+k+9]=s.y,A[F+k+10]=s.z,A[F+k+11]=D.itemSize===4?s.w:1)}}p={count:f,texture:b,size:new Je(y,M)},i.set(o,p),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let h=0;for(let v=0;v<c.length;v++)h+=c[v];let g=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(t,"morphTargetBaseInfluence",g),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",p.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",p.size)}return{update:r}}function j2(t,e,n,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,f=e.get(l,u);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:r,dispose:a}}var Ix=new Hn,fx=new ia(1,1),kx=new Ul,Px=new Bu,Lx=new Hl,dx=[],px=[],mx=new Float32Array(16),gx=new Float32Array(9),xx=new Float32Array(4);function Eo(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=dx[s];if(r===void 0&&(r=new Float32Array(s),dx[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(r,o)}return r}function dn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function pn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Qh(t,e){let n=px[e];n===void 0&&(n=new Int32Array(e),px[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function Z2(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function K2(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(dn(n,e))return;t.uniform2fv(this.addr,e),pn(n,e)}}function J2(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(dn(n,e))return;t.uniform3fv(this.addr,e),pn(n,e)}}function $2(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(dn(n,e))return;t.uniform4fv(this.addr,e),pn(n,e)}}function Q2(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(dn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),pn(n,e)}else{if(dn(n,i))return;xx.set(i),t.uniformMatrix2fv(this.addr,!1,xx),pn(n,i)}}function eT(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(dn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),pn(n,e)}else{if(dn(n,i))return;gx.set(i),t.uniformMatrix3fv(this.addr,!1,gx),pn(n,i)}}function tT(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(dn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),pn(n,e)}else{if(dn(n,i))return;mx.set(i),t.uniformMatrix4fv(this.addr,!1,mx),pn(n,i)}}function nT(t,e){let n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function iT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(dn(n,e))return;t.uniform2iv(this.addr,e),pn(n,e)}}function sT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(dn(n,e))return;t.uniform3iv(this.addr,e),pn(n,e)}}function rT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(dn(n,e))return;t.uniform4iv(this.addr,e),pn(n,e)}}function aT(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function oT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(dn(n,e))return;t.uniform2uiv(this.addr,e),pn(n,e)}}function lT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(dn(n,e))return;t.uniform3uiv(this.addr,e),pn(n,e)}}function cT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(dn(n,e))return;t.uniform4uiv(this.addr,e),pn(n,e)}}function uT(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_2D_SHADOW?(fx.compareFunction=mp,r=fx):r=Ix,n.setTexture2D(e||r,s)}function hT(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(e||Px,s)}function fT(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(e||Lx,s)}function dT(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(e||kx,s)}function pT(t){switch(t){case 5126:return Z2;case 35664:return K2;case 35665:return J2;case 35666:return $2;case 35674:return Q2;case 35675:return eT;case 35676:return tT;case 5124:case 35670:return nT;case 35667:case 35671:return iT;case 35668:case 35672:return sT;case 35669:case 35673:return rT;case 5125:return aT;case 36294:return oT;case 36295:return lT;case 36296:return cT;case 35678:case 36198:case 36298:case 36306:case 35682:return uT;case 35679:case 36299:case 36307:return hT;case 35680:case 36300:case 36308:case 36293:return fT;case 36289:case 36303:case 36311:case 36292:return dT}}function mT(t,e){t.uniform1fv(this.addr,e)}function gT(t,e){let n=Eo(e,this.size,2);t.uniform2fv(this.addr,n)}function xT(t,e){let n=Eo(e,this.size,3);t.uniform3fv(this.addr,n)}function vT(t,e){let n=Eo(e,this.size,4);t.uniform4fv(this.addr,n)}function yT(t,e){let n=Eo(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function _T(t,e){let n=Eo(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function MT(t,e){let n=Eo(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function wT(t,e){t.uniform1iv(this.addr,e)}function ST(t,e){t.uniform2iv(this.addr,e)}function TT(t,e){t.uniform3iv(this.addr,e)}function AT(t,e){t.uniform4iv(this.addr,e)}function ET(t,e){t.uniform1uiv(this.addr,e)}function bT(t,e){t.uniform2uiv(this.addr,e)}function CT(t,e){t.uniform3uiv(this.addr,e)}function RT(t,e){t.uniform4uiv(this.addr,e)}function IT(t,e,n){let i=this.cache,s=e.length,r=Qh(n,s);dn(i,r)||(t.uniform1iv(this.addr,r),pn(i,r));for(let a=0;a!==s;++a)n.setTexture2D(e[a]||Ix,r[a])}function kT(t,e,n){let i=this.cache,s=e.length,r=Qh(n,s);dn(i,r)||(t.uniform1iv(this.addr,r),pn(i,r));for(let a=0;a!==s;++a)n.setTexture3D(e[a]||Px,r[a])}function PT(t,e,n){let i=this.cache,s=e.length,r=Qh(n,s);dn(i,r)||(t.uniform1iv(this.addr,r),pn(i,r));for(let a=0;a!==s;++a)n.setTextureCube(e[a]||Lx,r[a])}function LT(t,e,n){let i=this.cache,s=e.length,r=Qh(n,s);dn(i,r)||(t.uniform1iv(this.addr,r),pn(i,r));for(let a=0;a!==s;++a)n.setTexture2DArray(e[a]||kx,r[a])}function zT(t){switch(t){case 5126:return mT;case 35664:return gT;case 35665:return xT;case 35666:return vT;case 35674:return yT;case 35675:return _T;case 35676:return MT;case 5124:case 35670:return wT;case 35667:case 35671:return ST;case 35668:case 35672:return TT;case 35669:case 35673:return AT;case 5125:return ET;case 36294:return bT;case 36295:return CT;case 36296:return RT;case 35678:case 36198:case 36298:case 36306:case 35682:return IT;case 35679:case 36299:case 36307:return kT;case 35680:case 36300:case 36308:case 36293:return PT;case 36289:case 36303:case 36311:case 36292:return LT}}var Rp=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=pT(n.type)}},Ip=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=zT(n.type)}},kp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,n[o.id],i)}}},Cp=/(\w+)(\])?(\[|\.)?/g;function vx(t,e){t.seq.push(e),t.map[e.id]=e}function DT(t,e,n){let i=t.name,s=i.length;for(Cp.lastIndex=0;;){let r=Cp.exec(i),a=Cp.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){vx(n,c===void 0?new Rp(o,t,e):new Ip(o,t,e));break}else{let f=n.map[o];f===void 0&&(f=new kp(o),vx(n,f)),n=f}}}var Ao=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(n,s),a=e.getUniformLocation(n,r.name);DT(r,a,this)}}setValue(e,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(e,i,s)}setOptional(e,n,i){let s=n[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,n,i,s){for(let r=0,a=n.length;r!==a;++r){let o=n[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,n){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in n&&i.push(a)}return i}};function yx(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var NT=37297,UT=0;function FT(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var _x=new ht;function OT(t){wt._getMatrix(_x,wt.workingColorSpace,t);let e=`mat3( ${_x.elements.map(n=>n.toFixed(4))} )`;switch(wt.getTransfer(t)){case zl:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Mx(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+FT(t.getShaderSource(e),o)}else return r}function BT(t,e){let n=OT(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function VT(t,e){let n;switch(e){case kg:n="Linear";break;case Pg:n="Reinhard";break;case Lg:n="Cineon";break;case zg:n="ACESFilmic";break;case Ng:n="AgX";break;case Ug:n="Neutral";break;case Dg:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Kh=new q;function HT(){wt.getLuminanceCoefficients(Kh);let t=Kh.x.toFixed(4),e=Kh.y.toFixed(4),n=Kh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function GT(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oc).join(`
`)}function WT(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function XT(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),a=r.name,o=1;r.type===t.FLOAT_MAT2&&(o=2),r.type===t.FLOAT_MAT3&&(o=3),r.type===t.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function oc(t){return t!==""}function wx(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Sx(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var qT=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pp(t){return t.replace(qT,jT)}var YT=new Map;function jT(t,e){let n=dt[e];if(n===void 0){let i=YT.get(e);if(i!==void 0)n=dt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Pp(n)}var ZT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tx(t){return t.replace(ZT,KT)}function KT(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ax(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}function JT(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===ip?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===ug?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===as&&(e="SHADOWMAP_TYPE_VSM"),e}function $T(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case aa:case oa:e="ENVMAP_TYPE_CUBE";break;case tc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function QT(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case oa:e="ENVMAP_MODE_REFRACTION";break}return e}function eA(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case ap:e="ENVMAP_BLENDING_MULTIPLY";break;case Rg:e="ENVMAP_BLENDING_MIX";break;case Ig:e="ENVMAP_BLENDING_ADD";break}return e}function tA(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function nA(t,e,n,i){let s=t.getContext(),r=n.defines,a=n.vertexShader,o=n.fragmentShader,l=JT(n),c=$T(n),u=QT(n),f=eA(n),p=tA(n),h=GT(n),g=WT(r),v=s.createProgram(),m,d,x=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(oc).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(oc).join(`
`),d.length>0&&(d+=`
`)):(m=[Ax(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oc).join(`
`),d=[Ax(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Os?"#define TONE_MAPPING":"",n.toneMapping!==Os?dt.tonemapping_pars_fragment:"",n.toneMapping!==Os?VT("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,BT("linearToOutputTexel",n.outputColorSpace),HT(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(oc).join(`
`)),a=Pp(a),a=wx(a,n),a=Sx(a,n),o=Pp(o),o=wx(o,n),o=Sx(o,n),a=Tx(a),o=Tx(o),n.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",n.glslVersion===gp?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===gp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=x+m+a,y=x+d+o,M=yx(s,s.VERTEX_SHADER,_),A=yx(s,s.FRAGMENT_SHADER,y);s.attachShader(v,M),s.attachShader(v,A),n.index0AttributeName!==void 0?s.bindAttribLocation(v,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function b(I){if(t.debug.checkShaderErrors){let N=s.getProgramInfoLog(v)||"",D=s.getShaderInfoLog(M)||"",F=s.getShaderInfoLog(A)||"",U=N.trim(),k=D.trim(),C=F.trim(),O=!0,V=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(O=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(s,v,M,A);else{let W=Mx(s,M,"vertex"),Q=Mx(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+U+`
`+W+`
`+Q)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(k===""||C==="")&&(V=!1);V&&(I.diagnostics={runnable:O,programLog:U,vertexShader:{log:k,prefix:m},fragmentShader:{log:C,prefix:d}})}s.deleteShader(M),s.deleteShader(A),E=new Ao(s,v),T=XT(s,v)}let E;this.getUniforms=function(){return E===void 0&&b(this),E};let T;this.getAttributes=function(){return T===void 0&&b(this),T};let S=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,NT)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=UT++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=A,this}var iA=0,Lp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let n=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new zp(e),n.set(e,i)),i}},zp=class{constructor(e){this.id=iA++,this.code=e,this.usedTimes=0}};function sA(t,e,n,i,s,r,a){let o=new Fl,l=new Lp,c=new Set,u=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures,h=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(T){return c.add(T),T===0?"uv":`uv${T}`}function m(T,S,I,N,D){let F=N.fog,U=D.geometry,k=T.isMeshStandardMaterial?N.environment:null,C=(T.isMeshStandardMaterial?n:e).get(T.envMap||k),O=C&&C.mapping===tc?C.image.height:null,V=g[T.type];T.precision!==null&&(h=s.getMaxPrecision(T.precision),h!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",h,"instead."));let W=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,Q=W!==void 0?W.length:0,re=0;U.morphAttributes.position!==void 0&&(re=1),U.morphAttributes.normal!==void 0&&(re=2),U.morphAttributes.color!==void 0&&(re=3);let he,pe,j,X;if(V){let It=cs[V];he=It.vertexShader,pe=It.fragmentShader}else he=T.vertexShader,pe=T.fragmentShader,l.update(T),j=l.getVertexShaderID(T),X=l.getFragmentShaderID(T);let ee=t.getRenderTarget(),ae=t.state.buffers.depth.getReversed(),_e=D.isInstancedMesh===!0,ce=D.isBatchedMesh===!0,be=!!T.map,Ye=!!T.matcap,L=!!C,Ae=!!T.aoMap,Ee=!!T.lightMap,Re=!!T.bumpMap,Me=!!T.normalMap,ot=!!T.displacementMap,we=!!T.emissiveMap,Ie=!!T.metalnessMap,ut=!!T.roughnessMap,Ve=T.anisotropy>0,P=T.clearcoat>0,R=T.dispersion>0,K=T.iridescence>0,se=T.sheen>0,fe=T.transmission>0,J=Ve&&!!T.anisotropyMap,Se=P&&!!T.clearcoatMap,de=P&&!!T.clearcoatNormalMap,De=P&&!!T.clearcoatRoughnessMap,Fe=K&&!!T.iridescenceMap,me=K&&!!T.iridescenceThicknessMap,oe=se&&!!T.sheenColorMap,Ge=se&&!!T.sheenRoughnessMap,Ue=!!T.specularMap,Ce=!!T.specularColorMap,lt=!!T.specularIntensityMap,G=fe&&!!T.transmissionMap,xe=fe&&!!T.thicknessMap,Te=!!T.gradientMap,ke=!!T.alphaMap,ge=T.alphaTest>0,le=!!T.alphaHash,Be=!!T.extensions,ct=Os;T.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(ct=t.toneMapping);let Bt={shaderID:V,shaderType:T.type,shaderName:T.name,vertexShader:he,fragmentShader:pe,defines:T.defines,customVertexShaderID:j,customFragmentShaderID:X,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:h,batching:ce,batchingColor:ce&&D._colorsTexture!==null,instancing:_e,instancingColor:_e&&D.instanceColor!==null,instancingMorph:_e&&D.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ee===null?t.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:ea,alphaToCoverage:!!T.alphaToCoverage,map:be,matcap:Ye,envMap:L,envMapMode:L&&C.mapping,envMapCubeUVHeight:O,aoMap:Ae,lightMap:Ee,bumpMap:Re,normalMap:Me,displacementMap:p&&ot,emissiveMap:we,normalMapObjectSpace:Me&&T.normalMapType===Hg,normalMapTangentSpace:Me&&T.normalMapType===Vg,metalnessMap:Ie,roughnessMap:ut,anisotropy:Ve,anisotropyMap:J,clearcoat:P,clearcoatMap:Se,clearcoatNormalMap:de,clearcoatRoughnessMap:De,dispersion:R,iridescence:K,iridescenceMap:Fe,iridescenceThicknessMap:me,sheen:se,sheenColorMap:oe,sheenRoughnessMap:Ge,specularMap:Ue,specularColorMap:Ce,specularIntensityMap:lt,transmission:fe,transmissionMap:G,thicknessMap:xe,gradientMap:Te,opaque:T.transparent===!1&&T.blending===Ls&&T.alphaToCoverage===!1,alphaMap:ke,alphaTest:ge,alphaHash:le,combine:T.combine,mapUv:be&&v(T.map.channel),aoMapUv:Ae&&v(T.aoMap.channel),lightMapUv:Ee&&v(T.lightMap.channel),bumpMapUv:Re&&v(T.bumpMap.channel),normalMapUv:Me&&v(T.normalMap.channel),displacementMapUv:ot&&v(T.displacementMap.channel),emissiveMapUv:we&&v(T.emissiveMap.channel),metalnessMapUv:Ie&&v(T.metalnessMap.channel),roughnessMapUv:ut&&v(T.roughnessMap.channel),anisotropyMapUv:J&&v(T.anisotropyMap.channel),clearcoatMapUv:Se&&v(T.clearcoatMap.channel),clearcoatNormalMapUv:de&&v(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&v(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&v(T.iridescenceMap.channel),iridescenceThicknessMapUv:me&&v(T.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&v(T.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&v(T.sheenRoughnessMap.channel),specularMapUv:Ue&&v(T.specularMap.channel),specularColorMapUv:Ce&&v(T.specularColorMap.channel),specularIntensityMapUv:lt&&v(T.specularIntensityMap.channel),transmissionMapUv:G&&v(T.transmissionMap.channel),thicknessMapUv:xe&&v(T.thicknessMap.channel),alphaMapUv:ke&&v(T.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Me||Ve),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!U.attributes.uv&&(be||ke),fog:!!F,useFog:T.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ae,skinning:D.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:re,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:t.shadowMap.enabled&&I.length>0,shadowMapType:t.shadowMap.type,toneMapping:ct,decodeVideoTexture:be&&T.map.isVideoTexture===!0&&wt.getTransfer(T.map.colorSpace)===kt,decodeVideoTextureEmissive:we&&T.emissiveMap.isVideoTexture===!0&&wt.getTransfer(T.emissiveMap.colorSpace)===kt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Ft,flipSided:T.side===bn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Be&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&T.extensions.multiDraw===!0||ce)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Bt.vertexUv1s=c.has(1),Bt.vertexUv2s=c.has(2),Bt.vertexUv3s=c.has(3),c.clear(),Bt}function d(T){let S=[];if(T.shaderID?S.push(T.shaderID):(S.push(T.customVertexShaderID),S.push(T.customFragmentShaderID)),T.defines!==void 0)for(let I in T.defines)S.push(I),S.push(T.defines[I]);return T.isRawShaderMaterial===!1&&(x(S,T),_(S,T),S.push(t.outputColorSpace)),S.push(T.customProgramCacheKey),S.join()}function x(T,S){T.push(S.precision),T.push(S.outputColorSpace),T.push(S.envMapMode),T.push(S.envMapCubeUVHeight),T.push(S.mapUv),T.push(S.alphaMapUv),T.push(S.lightMapUv),T.push(S.aoMapUv),T.push(S.bumpMapUv),T.push(S.normalMapUv),T.push(S.displacementMapUv),T.push(S.emissiveMapUv),T.push(S.metalnessMapUv),T.push(S.roughnessMapUv),T.push(S.anisotropyMapUv),T.push(S.clearcoatMapUv),T.push(S.clearcoatNormalMapUv),T.push(S.clearcoatRoughnessMapUv),T.push(S.iridescenceMapUv),T.push(S.iridescenceThicknessMapUv),T.push(S.sheenColorMapUv),T.push(S.sheenRoughnessMapUv),T.push(S.specularMapUv),T.push(S.specularColorMapUv),T.push(S.specularIntensityMapUv),T.push(S.transmissionMapUv),T.push(S.thicknessMapUv),T.push(S.combine),T.push(S.fogExp2),T.push(S.sizeAttenuation),T.push(S.morphTargetsCount),T.push(S.morphAttributeCount),T.push(S.numDirLights),T.push(S.numPointLights),T.push(S.numSpotLights),T.push(S.numSpotLightMaps),T.push(S.numHemiLights),T.push(S.numRectAreaLights),T.push(S.numDirLightShadows),T.push(S.numPointLightShadows),T.push(S.numSpotLightShadows),T.push(S.numSpotLightShadowsWithMaps),T.push(S.numLightProbes),T.push(S.shadowMapType),T.push(S.toneMapping),T.push(S.numClippingPlanes),T.push(S.numClipIntersection),T.push(S.depthPacking)}function _(T,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),T.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),T.push(o.mask)}function y(T){let S=g[T.type],I;if(S){let N=cs[S];I=Qg.clone(N.uniforms)}else I=T.uniforms;return I}function M(T,S){let I;for(let N=0,D=u.length;N<D;N++){let F=u[N];if(F.cacheKey===S){I=F,++I.usedTimes;break}}return I===void 0&&(I=new nA(t,S,T,r),u.push(I)),I}function A(T){if(--T.usedTimes===0){let S=u.indexOf(T);u[S]=u[u.length-1],u.pop(),T.destroy()}}function b(T){l.remove(T)}function E(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:y,acquireProgram:M,releaseProgram:A,releaseShaderCache:b,programs:u,dispose:E}}function rA(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function s(a,o,l){t.get(a)[o]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function aA(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function Ex(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function bx(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function a(f,p,h,g,v,m){let d=t[e];return d===void 0?(d={id:f.id,object:f,geometry:p,material:h,groupOrder:g,renderOrder:f.renderOrder,z:v,group:m},t[e]=d):(d.id=f.id,d.object=f,d.geometry=p,d.material=h,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=v,d.group=m),e++,d}function o(f,p,h,g,v,m){let d=a(f,p,h,g,v,m);h.transmission>0?i.push(d):h.transparent===!0?s.push(d):n.push(d)}function l(f,p,h,g,v,m){let d=a(f,p,h,g,v,m);h.transmission>0?i.unshift(d):h.transparent===!0?s.unshift(d):n.unshift(d)}function c(f,p){n.length>1&&n.sort(f||aA),i.length>1&&i.sort(p||Ex),s.length>1&&s.sort(p||Ex)}function u(){for(let f=e,p=t.length;f<p;f++){let h=t[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function oA(){let t=new WeakMap;function e(i,s){let r=t.get(i),a;return r===void 0?(a=new bx,t.set(i,[a])):s>=r.length?(a=new bx,r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function lA(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new q,color:new tt};break;case"SpotLight":n={position:new q,direction:new q,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new q,color:new tt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new q,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":n={color:new tt,position:new q,halfWidth:new q,halfHeight:new q};break}return t[e.id]=n,n}}}function cA(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var uA=0;function hA(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function fA(t){let e=new lA,n=cA(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new q);let s=new q,r=new Nt,a=new Nt;function o(c){let u=0,f=0,p=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let h=0,g=0,v=0,m=0,d=0,x=0,_=0,y=0,M=0,A=0,b=0;c.sort(hA);for(let T=0,S=c.length;T<S;T++){let I=c[T],N=I.color,D=I.intensity,F=I.distance,U=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=N.r*D,f+=N.g*D,p+=N.b*D;else if(I.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(I.sh.coefficients[k],D);b++}else if(I.isDirectionalLight){let k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let C=I.shadow,O=n.get(I);O.shadowIntensity=C.intensity,O.shadowBias=C.bias,O.shadowNormalBias=C.normalBias,O.shadowRadius=C.radius,O.shadowMapSize=C.mapSize,i.directionalShadow[h]=O,i.directionalShadowMap[h]=U,i.directionalShadowMatrix[h]=I.shadow.matrix,x++}i.directional[h]=k,h++}else if(I.isSpotLight){let k=e.get(I);k.position.setFromMatrixPosition(I.matrixWorld),k.color.copy(N).multiplyScalar(D),k.distance=F,k.coneCos=Math.cos(I.angle),k.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),k.decay=I.decay,i.spot[v]=k;let C=I.shadow;if(I.map&&(i.spotLightMap[M]=I.map,M++,C.updateMatrices(I),I.castShadow&&A++),i.spotLightMatrix[v]=C.matrix,I.castShadow){let O=n.get(I);O.shadowIntensity=C.intensity,O.shadowBias=C.bias,O.shadowNormalBias=C.normalBias,O.shadowRadius=C.radius,O.shadowMapSize=C.mapSize,i.spotShadow[v]=O,i.spotShadowMap[v]=U,y++}v++}else if(I.isRectAreaLight){let k=e.get(I);k.color.copy(N).multiplyScalar(D),k.halfWidth.set(I.width*.5,0,0),k.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=k,m++}else if(I.isPointLight){let k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),k.distance=I.distance,k.decay=I.decay,I.castShadow){let C=I.shadow,O=n.get(I);O.shadowIntensity=C.intensity,O.shadowBias=C.bias,O.shadowNormalBias=C.normalBias,O.shadowRadius=C.radius,O.shadowMapSize=C.mapSize,O.shadowCameraNear=C.camera.near,O.shadowCameraFar=C.camera.far,i.pointShadow[g]=O,i.pointShadowMap[g]=U,i.pointShadowMatrix[g]=I.shadow.matrix,_++}i.point[g]=k,g++}else if(I.isHemisphereLight){let k=e.get(I);k.skyColor.copy(I.color).multiplyScalar(D),k.groundColor.copy(I.groundColor).multiplyScalar(D),i.hemi[d]=k,d++}}m>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pe.LTC_FLOAT_1,i.rectAreaLTC2=Pe.LTC_FLOAT_2):(i.rectAreaLTC1=Pe.LTC_HALF_1,i.rectAreaLTC2=Pe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=p;let E=i.hash;(E.directionalLength!==h||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==m||E.hemiLength!==d||E.numDirectionalShadows!==x||E.numPointShadows!==_||E.numSpotShadows!==y||E.numSpotMaps!==M||E.numLightProbes!==b)&&(i.directional.length=h,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+M-A,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=b,E.directionalLength=h,E.pointLength=g,E.spotLength=v,E.rectAreaLength=m,E.hemiLength=d,E.numDirectionalShadows=x,E.numPointShadows=_,E.numSpotShadows=y,E.numSpotMaps=M,E.numLightProbes=b,i.version=uA++)}function l(c,u){let f=0,p=0,h=0,g=0,v=0,m=u.matrixWorldInverse;for(let d=0,x=c.length;d<x;d++){let _=c[d];if(_.isDirectionalLight){let y=i.directional[f];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(_.isSpotLight){let y=i.spot[h];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),h++}else if(_.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let y=i.point[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),p++}else if(_.isHemisphereLight){let y=i.hemi[v];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:i}}function Cx(t){let e=new fA(t),n=[],i=[];function s(u){c.camera=u,n.length=0,i.length=0}function r(u){n.push(u)}function a(u){i.push(u)}function o(){e.setup(n)}function l(u){e.setupView(n,u)}let c={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function dA(t){let e=new WeakMap;function n(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Cx(t),e.set(s,[o])):r>=a.length?(o=new Cx(t),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:n,dispose:i}}var pA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mA=`uniform sampler2D shadow_pass;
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
}`;function gA(t,e,n){let i=new Xl,s=new Je,r=new Je,a=new qt,o=new qu({depthPacking:Bg}),l=new Yu,c={},u=n.maxTextureSize,f={[Wi]:bn,[bn]:Wi,[Ft]:Ft},p=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:pA,fragmentShader:mA}),h=p.clone();h.defines.HORIZONTAL_PASS=1;let g=new Yt;g.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new nn(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ip;let d=this.type;this.render=function(A,b,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let T=t.getRenderTarget(),S=t.getActiveCubeFace(),I=t.getActiveMipmapLevel(),N=t.state;N.setBlending(Fs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let D=d!==as&&this.type===as,F=d===as&&this.type!==as;for(let U=0,k=A.length;U<k;U++){let C=A[U],O=C.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",C,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let V=O.getFrameExtents();if(s.multiply(V),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/V.x),s.x=r.x*V.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/V.y),s.y=r.y*V.y,O.mapSize.y=r.y)),O.map===null||D===!0||F===!0){let Q=this.type!==as?{minFilter:Qn,magFilter:Qn}:{};O.map!==null&&O.map.dispose(),O.map=new wi(s.x,s.y,Q),O.map.texture.name=C.name+".shadowMap",O.camera.updateProjectionMatrix()}t.setRenderTarget(O.map),t.clear();let W=O.getViewportCount();for(let Q=0;Q<W;Q++){let re=O.getViewport(Q);a.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),N.viewport(a),O.updateMatrices(C,Q),i=O.getFrustum(),y(b,E,O.camera,C,this.type)}O.isPointLightShadow!==!0&&this.type===as&&x(O,E),O.needsUpdate=!1}d=this.type,m.needsUpdate=!1,t.setRenderTarget(T,S,I)};function x(A,b){let E=e.update(v);p.defines.VSM_SAMPLES!==A.blurSamples&&(p.defines.VSM_SAMPLES=A.blurSamples,h.defines.VSM_SAMPLES=A.blurSamples,p.needsUpdate=!0,h.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new wi(s.x,s.y)),p.uniforms.shadow_pass.value=A.map.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,t.setRenderTarget(A.mapPass),t.clear(),t.renderBufferDirect(b,null,E,p,v,null),h.uniforms.shadow_pass.value=A.mapPass.texture,h.uniforms.resolution.value=A.mapSize,h.uniforms.radius.value=A.radius,t.setRenderTarget(A.map),t.clear(),t.renderBufferDirect(b,null,E,h,v,null)}function _(A,b,E,T){let S=null,I=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)S=I;else if(S=E.isPointLight===!0?l:o,t.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let N=S.uuid,D=b.uuid,F=c[N];F===void 0&&(F={},c[N]=F);let U=F[D];U===void 0&&(U=S.clone(),F[D]=U,b.addEventListener("dispose",M)),S=U}if(S.visible=b.visible,S.wireframe=b.wireframe,T===as?S.side=b.shadowSide!==null?b.shadowSide:b.side:S.side=b.shadowSide!==null?b.shadowSide:f[b.side],S.alphaMap=b.alphaMap,S.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,S.map=b.map,S.clipShadows=b.clipShadows,S.clippingPlanes=b.clippingPlanes,S.clipIntersection=b.clipIntersection,S.displacementMap=b.displacementMap,S.displacementScale=b.displacementScale,S.displacementBias=b.displacementBias,S.wireframeLinewidth=b.wireframeLinewidth,S.linewidth=b.linewidth,E.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let N=t.properties.get(S);N.light=E}return S}function y(A,b,E,T,S){if(A.visible===!1)return;if(A.layers.test(b.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===as)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);let D=e.update(A),F=A.material;if(Array.isArray(F)){let U=D.groups;for(let k=0,C=U.length;k<C;k++){let O=U[k],V=F[O.materialIndex];if(V&&V.visible){let W=_(A,V,T,S);A.onBeforeShadow(t,A,b,E,D,W,O),t.renderBufferDirect(E,null,D,W,A,O),A.onAfterShadow(t,A,b,E,D,W,O)}}}else if(F.visible){let U=_(A,F,T,S);A.onBeforeShadow(t,A,b,E,D,U,null),t.renderBufferDirect(E,null,D,U,A,null),A.onAfterShadow(t,A,b,E,D,U,null)}}let N=A.children;for(let D=0,F=N.length;D<F;D++)y(N[D],b,E,T,S)}function M(A){A.target.removeEventListener("dispose",M);for(let E in c){let T=c[E],S=A.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}var xA={[sh]:vo,[rh]:lh,[ah]:ch,[Qr]:oh,[vo]:sh,[lh]:rh,[ch]:ah,[oh]:Qr};function vA(t,e){function n(){let G=!1,xe=new qt,Te=null,ke=new qt(0,0,0,0);return{setMask:function(ge){Te!==ge&&!G&&(t.colorMask(ge,ge,ge,ge),Te=ge)},setLocked:function(ge){G=ge},setClear:function(ge,le,Be,ct,Bt){Bt===!0&&(ge*=ct,le*=ct,Be*=ct),xe.set(ge,le,Be,ct),ke.equals(xe)===!1&&(t.clearColor(ge,le,Be,ct),ke.copy(xe))},reset:function(){G=!1,Te=null,ke.set(-1,0,0,0)}}}function i(){let G=!1,xe=!1,Te=null,ke=null,ge=null;return{setReversed:function(le){if(xe!==le){let Be=e.get("EXT_clip_control");le?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),xe=le;let ct=ge;ge=null,this.setClear(ct)}},getReversed:function(){return xe},setTest:function(le){le?ee(t.DEPTH_TEST):ae(t.DEPTH_TEST)},setMask:function(le){Te!==le&&!G&&(t.depthMask(le),Te=le)},setFunc:function(le){if(xe&&(le=xA[le]),ke!==le){switch(le){case sh:t.depthFunc(t.NEVER);break;case vo:t.depthFunc(t.ALWAYS);break;case rh:t.depthFunc(t.LESS);break;case Qr:t.depthFunc(t.LEQUAL);break;case ah:t.depthFunc(t.EQUAL);break;case oh:t.depthFunc(t.GEQUAL);break;case lh:t.depthFunc(t.GREATER);break;case ch:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ke=le}},setLocked:function(le){G=le},setClear:function(le){ge!==le&&(xe&&(le=1-le),t.clearDepth(le),ge=le)},reset:function(){G=!1,Te=null,ke=null,ge=null,xe=!1}}}function s(){let G=!1,xe=null,Te=null,ke=null,ge=null,le=null,Be=null,ct=null,Bt=null;return{setTest:function(It){G||(It?ee(t.STENCIL_TEST):ae(t.STENCIL_TEST))},setMask:function(It){xe!==It&&!G&&(t.stencilMask(It),xe=It)},setFunc:function(It,As,ns){(Te!==It||ke!==As||ge!==ns)&&(t.stencilFunc(It,As,ns),Te=It,ke=As,ge=ns)},setOp:function(It,As,ns){(le!==It||Be!==As||ct!==ns)&&(t.stencilOp(It,As,ns),le=It,Be=As,ct=ns)},setLocked:function(It){G=It},setClear:function(It){Bt!==It&&(t.clearStencil(It),Bt=It)},reset:function(){G=!1,xe=null,Te=null,ke=null,ge=null,le=null,Be=null,ct=null,Bt=null}}}let r=new n,a=new i,o=new s,l=new WeakMap,c=new WeakMap,u={},f={},p=new WeakMap,h=[],g=null,v=!1,m=null,d=null,x=null,_=null,y=null,M=null,A=null,b=new tt(0,0,0),E=0,T=!1,S=null,I=null,N=null,D=null,F=null,U=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,C=0,O=t.getParameter(t.VERSION);O.indexOf("WebGL")!==-1?(C=parseFloat(/^WebGL (\d)/.exec(O)[1]),k=C>=1):O.indexOf("OpenGL ES")!==-1&&(C=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),k=C>=2);let V=null,W={},Q=t.getParameter(t.SCISSOR_BOX),re=t.getParameter(t.VIEWPORT),he=new qt().fromArray(Q),pe=new qt().fromArray(re);function j(G,xe,Te,ke){let ge=new Uint8Array(4),le=t.createTexture();t.bindTexture(G,le),t.texParameteri(G,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(G,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Be=0;Be<Te;Be++)G===t.TEXTURE_3D||G===t.TEXTURE_2D_ARRAY?t.texImage3D(xe,0,t.RGBA,1,1,ke,0,t.RGBA,t.UNSIGNED_BYTE,ge):t.texImage2D(xe+Be,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ge);return le}let X={};X[t.TEXTURE_2D]=j(t.TEXTURE_2D,t.TEXTURE_2D,1),X[t.TEXTURE_CUBE_MAP]=j(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[t.TEXTURE_2D_ARRAY]=j(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),X[t.TEXTURE_3D]=j(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ee(t.DEPTH_TEST),a.setFunc(Qr),Re(!1),Me(np),ee(t.CULL_FACE),Ae(Fs);function ee(G){u[G]!==!0&&(t.enable(G),u[G]=!0)}function ae(G){u[G]!==!1&&(t.disable(G),u[G]=!1)}function _e(G,xe){return f[G]!==xe?(t.bindFramebuffer(G,xe),f[G]=xe,G===t.DRAW_FRAMEBUFFER&&(f[t.FRAMEBUFFER]=xe),G===t.FRAMEBUFFER&&(f[t.DRAW_FRAMEBUFFER]=xe),!0):!1}function ce(G,xe){let Te=h,ke=!1;if(G){Te=p.get(xe),Te===void 0&&(Te=[],p.set(xe,Te));let ge=G.textures;if(Te.length!==ge.length||Te[0]!==t.COLOR_ATTACHMENT0){for(let le=0,Be=ge.length;le<Be;le++)Te[le]=t.COLOR_ATTACHMENT0+le;Te.length=ge.length,ke=!0}}else Te[0]!==t.BACK&&(Te[0]=t.BACK,ke=!0);ke&&t.drawBuffers(Te)}function be(G){return g!==G?(t.useProgram(G),g=G,!0):!1}let Ye={[gr]:t.FUNC_ADD,[fg]:t.FUNC_SUBTRACT,[dg]:t.FUNC_REVERSE_SUBTRACT};Ye[pg]=t.MIN,Ye[mg]=t.MAX;let L={[gg]:t.ZERO,[xg]:t.ONE,[vg]:t.SRC_COLOR,[ku]:t.SRC_ALPHA,[Tg]:t.SRC_ALPHA_SATURATE,[wg]:t.DST_COLOR,[_g]:t.DST_ALPHA,[yg]:t.ONE_MINUS_SRC_COLOR,[Pu]:t.ONE_MINUS_SRC_ALPHA,[Sg]:t.ONE_MINUS_DST_COLOR,[Mg]:t.ONE_MINUS_DST_ALPHA,[Ag]:t.CONSTANT_COLOR,[Eg]:t.ONE_MINUS_CONSTANT_COLOR,[bg]:t.CONSTANT_ALPHA,[Cg]:t.ONE_MINUS_CONSTANT_ALPHA};function Ae(G,xe,Te,ke,ge,le,Be,ct,Bt,It){if(G===Fs){v===!0&&(ae(t.BLEND),v=!1);return}if(v===!1&&(ee(t.BLEND),v=!0),G!==hg){if(G!==m||It!==T){if((d!==gr||y!==gr)&&(t.blendEquation(t.FUNC_ADD),d=gr,y=gr),It)switch(G){case Ls:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Wn:t.blendFunc(t.ONE,t.ONE);break;case sp:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case rp:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Ls:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Wn:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case sp:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rp:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}x=null,_=null,M=null,A=null,b.set(0,0,0),E=0,m=G,T=It}return}ge=ge||xe,le=le||Te,Be=Be||ke,(xe!==d||ge!==y)&&(t.blendEquationSeparate(Ye[xe],Ye[ge]),d=xe,y=ge),(Te!==x||ke!==_||le!==M||Be!==A)&&(t.blendFuncSeparate(L[Te],L[ke],L[le],L[Be]),x=Te,_=ke,M=le,A=Be),(ct.equals(b)===!1||Bt!==E)&&(t.blendColor(ct.r,ct.g,ct.b,Bt),b.copy(ct),E=Bt),m=G,T=!1}function Ee(G,xe){G.side===Ft?ae(t.CULL_FACE):ee(t.CULL_FACE);let Te=G.side===bn;xe&&(Te=!Te),Re(Te),G.blending===Ls&&G.transparent===!1?Ae(Fs):Ae(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);let ke=G.stencilWrite;o.setTest(ke),ke&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),we(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ee(t.SAMPLE_ALPHA_TO_COVERAGE):ae(t.SAMPLE_ALPHA_TO_COVERAGE)}function Re(G){S!==G&&(G?t.frontFace(t.CW):t.frontFace(t.CCW),S=G)}function Me(G){G!==lg?(ee(t.CULL_FACE),G!==I&&(G===np?t.cullFace(t.BACK):G===cg?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):ae(t.CULL_FACE),I=G}function ot(G){G!==N&&(k&&t.lineWidth(G),N=G)}function we(G,xe,Te){G?(ee(t.POLYGON_OFFSET_FILL),(D!==xe||F!==Te)&&(t.polygonOffset(xe,Te),D=xe,F=Te)):ae(t.POLYGON_OFFSET_FILL)}function Ie(G){G?ee(t.SCISSOR_TEST):ae(t.SCISSOR_TEST)}function ut(G){G===void 0&&(G=t.TEXTURE0+U-1),V!==G&&(t.activeTexture(G),V=G)}function Ve(G,xe,Te){Te===void 0&&(V===null?Te=t.TEXTURE0+U-1:Te=V);let ke=W[Te];ke===void 0&&(ke={type:void 0,texture:void 0},W[Te]=ke),(ke.type!==G||ke.texture!==xe)&&(V!==Te&&(t.activeTexture(Te),V=Te),t.bindTexture(G,xe||X[G]),ke.type=G,ke.texture=xe)}function P(){let G=W[V];G!==void 0&&G.type!==void 0&&(t.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function R(){try{t.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function K(){try{t.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function se(){try{t.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function fe(){try{t.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function J(){try{t.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Se(){try{t.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function de(){try{t.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function De(){try{t.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Fe(){try{t.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function me(){try{t.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function oe(G){he.equals(G)===!1&&(t.scissor(G.x,G.y,G.z,G.w),he.copy(G))}function Ge(G){pe.equals(G)===!1&&(t.viewport(G.x,G.y,G.z,G.w),pe.copy(G))}function Ue(G,xe){let Te=c.get(xe);Te===void 0&&(Te=new WeakMap,c.set(xe,Te));let ke=Te.get(G);ke===void 0&&(ke=t.getUniformBlockIndex(xe,G.name),Te.set(G,ke))}function Ce(G,xe){let ke=c.get(xe).get(G);l.get(xe)!==ke&&(t.uniformBlockBinding(xe,ke,G.__bindingPointIndex),l.set(xe,ke))}function lt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),u={},V=null,W={},f={},p=new WeakMap,h=[],g=null,v=!1,m=null,d=null,x=null,_=null,y=null,M=null,A=null,b=new tt(0,0,0),E=0,T=!1,S=null,I=null,N=null,D=null,F=null,he.set(0,0,t.canvas.width,t.canvas.height),pe.set(0,0,t.canvas.width,t.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ee,disable:ae,bindFramebuffer:_e,drawBuffers:ce,useProgram:be,setBlending:Ae,setMaterial:Ee,setFlipSided:Re,setCullFace:Me,setLineWidth:ot,setPolygonOffset:we,setScissorTest:Ie,activeTexture:ut,bindTexture:Ve,unbindTexture:P,compressedTexImage2D:R,compressedTexImage3D:K,texImage2D:Fe,texImage3D:me,updateUBOMapping:Ue,uniformBlockBinding:Ce,texStorage2D:de,texStorage3D:De,texSubImage2D:se,texSubImage3D:fe,compressedTexSubImage2D:J,compressedTexSubImage3D:Se,scissor:oe,viewport:Ge,reset:lt}}function yA(t,e,n,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Je,u=new WeakMap,f,p=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,R){return h?new OffscreenCanvas(P,R):Nl("canvas")}function v(P,R,K){let se=1,fe=Ve(P);if((fe.width>K||fe.height>K)&&(se=K/Math.max(fe.width,fe.height)),se<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let J=Math.floor(se*fe.width),Se=Math.floor(se*fe.height);f===void 0&&(f=g(J,Se));let de=R?g(J,Se):f;return de.width=J,de.height=Se,de.getContext("2d").drawImage(P,0,0,J,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+J+"x"+Se+")."),de}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),P;return P}function m(P){return P.generateMipmaps}function d(P){t.generateMipmap(P)}function x(P){return P.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?t.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function _(P,R,K,se,fe=!1){if(P!==null){if(t[P]!==void 0)return t[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let J=R;if(R===t.RED&&(K===t.FLOAT&&(J=t.R32F),K===t.HALF_FLOAT&&(J=t.R16F),K===t.UNSIGNED_BYTE&&(J=t.R8)),R===t.RED_INTEGER&&(K===t.UNSIGNED_BYTE&&(J=t.R8UI),K===t.UNSIGNED_SHORT&&(J=t.R16UI),K===t.UNSIGNED_INT&&(J=t.R32UI),K===t.BYTE&&(J=t.R8I),K===t.SHORT&&(J=t.R16I),K===t.INT&&(J=t.R32I)),R===t.RG&&(K===t.FLOAT&&(J=t.RG32F),K===t.HALF_FLOAT&&(J=t.RG16F),K===t.UNSIGNED_BYTE&&(J=t.RG8)),R===t.RG_INTEGER&&(K===t.UNSIGNED_BYTE&&(J=t.RG8UI),K===t.UNSIGNED_SHORT&&(J=t.RG16UI),K===t.UNSIGNED_INT&&(J=t.RG32UI),K===t.BYTE&&(J=t.RG8I),K===t.SHORT&&(J=t.RG16I),K===t.INT&&(J=t.RG32I)),R===t.RGB_INTEGER&&(K===t.UNSIGNED_BYTE&&(J=t.RGB8UI),K===t.UNSIGNED_SHORT&&(J=t.RGB16UI),K===t.UNSIGNED_INT&&(J=t.RGB32UI),K===t.BYTE&&(J=t.RGB8I),K===t.SHORT&&(J=t.RGB16I),K===t.INT&&(J=t.RGB32I)),R===t.RGBA_INTEGER&&(K===t.UNSIGNED_BYTE&&(J=t.RGBA8UI),K===t.UNSIGNED_SHORT&&(J=t.RGBA16UI),K===t.UNSIGNED_INT&&(J=t.RGBA32UI),K===t.BYTE&&(J=t.RGBA8I),K===t.SHORT&&(J=t.RGBA16I),K===t.INT&&(J=t.RGBA32I)),R===t.RGB&&(K===t.UNSIGNED_INT_5_9_9_9_REV&&(J=t.RGB9_E5),K===t.UNSIGNED_INT_10F_11F_11F_REV&&(J=t.R11F_G11F_B10F)),R===t.RGBA){let Se=fe?zl:wt.getTransfer(se);K===t.FLOAT&&(J=t.RGBA32F),K===t.HALF_FLOAT&&(J=t.RGBA16F),K===t.UNSIGNED_BYTE&&(J=Se===kt?t.SRGB8_ALPHA8:t.RGBA8),K===t.UNSIGNED_SHORT_4_4_4_4&&(J=t.RGBA4),K===t.UNSIGNED_SHORT_5_5_5_1&&(J=t.RGB5_A1)}return(J===t.R16F||J===t.R32F||J===t.RG16F||J===t.RG32F||J===t.RGBA16F||J===t.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function y(P,R){let K;return P?R===null||R===ls||R===Mo?K=t.DEPTH24_STENCIL8:R===Yi?K=t.DEPTH32F_STENCIL8:R===yo&&(K=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ls||R===Mo?K=t.DEPTH_COMPONENT24:R===Yi?K=t.DEPTH_COMPONENT32F:R===yo&&(K=t.DEPTH_COMPONENT16),K}function M(P,R){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Qn&&P.minFilter!==Xi?Math.log2(Math.max(R.width,R.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?R.mipmaps.length:1}function A(P){let R=P.target;R.removeEventListener("dispose",A),E(R),R.isVideoTexture&&u.delete(R)}function b(P){let R=P.target;R.removeEventListener("dispose",b),S(R)}function E(P){let R=i.get(P);if(R.__webglInit===void 0)return;let K=P.source,se=p.get(K);if(se){let fe=se[R.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&T(P),Object.keys(se).length===0&&p.delete(K)}i.remove(P)}function T(P){let R=i.get(P);t.deleteTexture(R.__webglTexture);let K=P.source,se=p.get(K);delete se[R.__cacheKey],a.memory.textures--}function S(P){let R=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(R.__webglFramebuffer[se]))for(let fe=0;fe<R.__webglFramebuffer[se].length;fe++)t.deleteFramebuffer(R.__webglFramebuffer[se][fe]);else t.deleteFramebuffer(R.__webglFramebuffer[se]);R.__webglDepthbuffer&&t.deleteRenderbuffer(R.__webglDepthbuffer[se])}else{if(Array.isArray(R.__webglFramebuffer))for(let se=0;se<R.__webglFramebuffer.length;se++)t.deleteFramebuffer(R.__webglFramebuffer[se]);else t.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&t.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&t.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let se=0;se<R.__webglColorRenderbuffer.length;se++)R.__webglColorRenderbuffer[se]&&t.deleteRenderbuffer(R.__webglColorRenderbuffer[se]);R.__webglDepthRenderbuffer&&t.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let K=P.textures;for(let se=0,fe=K.length;se<fe;se++){let J=i.get(K[se]);J.__webglTexture&&(t.deleteTexture(J.__webglTexture),a.memory.textures--),i.remove(K[se])}i.remove(P)}let I=0;function N(){I=0}function D(){let P=I;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),I+=1,P}function F(P){let R=[];return R.push(P.wrapS),R.push(P.wrapT),R.push(P.wrapR||0),R.push(P.magFilter),R.push(P.minFilter),R.push(P.anisotropy),R.push(P.internalFormat),R.push(P.format),R.push(P.type),R.push(P.generateMipmaps),R.push(P.premultiplyAlpha),R.push(P.flipY),R.push(P.unpackAlignment),R.push(P.colorSpace),R.join()}function U(P,R){let K=i.get(P);if(P.isVideoTexture&&Ie(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&K.__version!==P.version){let se=P.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(K,P,R);return}}else P.isExternalTexture&&(K.__webglTexture=P.sourceTexture?P.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,K.__webglTexture,t.TEXTURE0+R)}function k(P,R){let K=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){X(K,P,R);return}n.bindTexture(t.TEXTURE_2D_ARRAY,K.__webglTexture,t.TEXTURE0+R)}function C(P,R){let K=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){X(K,P,R);return}n.bindTexture(t.TEXTURE_3D,K.__webglTexture,t.TEXTURE0+R)}function O(P,R){let K=i.get(P);if(P.version>0&&K.__version!==P.version){ee(K,P,R);return}n.bindTexture(t.TEXTURE_CUBE_MAP,K.__webglTexture,t.TEXTURE0+R)}let V={[Lu]:t.REPEAT,[pr]:t.CLAMP_TO_EDGE,[zu]:t.MIRRORED_REPEAT},W={[Qn]:t.NEAREST,[Fg]:t.NEAREST_MIPMAP_NEAREST,[nc]:t.NEAREST_MIPMAP_LINEAR,[Xi]:t.LINEAR,[fh]:t.LINEAR_MIPMAP_NEAREST,[Mr]:t.LINEAR_MIPMAP_LINEAR},Q={[Gg]:t.NEVER,[Zg]:t.ALWAYS,[Wg]:t.LESS,[mp]:t.LEQUAL,[Xg]:t.EQUAL,[jg]:t.GEQUAL,[qg]:t.GREATER,[Yg]:t.NOTEQUAL};function re(P,R){if(R.type===Yi&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Xi||R.magFilter===fh||R.magFilter===nc||R.magFilter===Mr||R.minFilter===Xi||R.minFilter===fh||R.minFilter===nc||R.minFilter===Mr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(P,t.TEXTURE_WRAP_S,V[R.wrapS]),t.texParameteri(P,t.TEXTURE_WRAP_T,V[R.wrapT]),(P===t.TEXTURE_3D||P===t.TEXTURE_2D_ARRAY)&&t.texParameteri(P,t.TEXTURE_WRAP_R,V[R.wrapR]),t.texParameteri(P,t.TEXTURE_MAG_FILTER,W[R.magFilter]),t.texParameteri(P,t.TEXTURE_MIN_FILTER,W[R.minFilter]),R.compareFunction&&(t.texParameteri(P,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(P,t.TEXTURE_COMPARE_FUNC,Q[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Qn||R.minFilter!==nc&&R.minFilter!==Mr||R.type===Yi&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");t.texParameterf(P,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function he(P,R){let K=!1;P.__webglInit===void 0&&(P.__webglInit=!0,R.addEventListener("dispose",A));let se=R.source,fe=p.get(se);fe===void 0&&(fe={},p.set(se,fe));let J=F(R);if(J!==P.__cacheKey){fe[J]===void 0&&(fe[J]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,K=!0),fe[J].usedTimes++;let Se=fe[P.__cacheKey];Se!==void 0&&(fe[P.__cacheKey].usedTimes--,Se.usedTimes===0&&T(R)),P.__cacheKey=J,P.__webglTexture=fe[J].texture}return K}function pe(P,R,K){return Math.floor(Math.floor(P/K)/R)}function j(P,R,K,se){let J=P.updateRanges;if(J.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,R.width,R.height,K,se,R.data);else{J.sort((me,oe)=>me.start-oe.start);let Se=0;for(let me=1;me<J.length;me++){let oe=J[Se],Ge=J[me],Ue=oe.start+oe.count,Ce=pe(Ge.start,R.width,4),lt=pe(oe.start,R.width,4);Ge.start<=Ue+1&&Ce===lt&&pe(Ge.start+Ge.count-1,R.width,4)===Ce?oe.count=Math.max(oe.count,Ge.start+Ge.count-oe.start):(++Se,J[Se]=Ge)}J.length=Se+1;let de=t.getParameter(t.UNPACK_ROW_LENGTH),De=t.getParameter(t.UNPACK_SKIP_PIXELS),Fe=t.getParameter(t.UNPACK_SKIP_ROWS);t.pixelStorei(t.UNPACK_ROW_LENGTH,R.width);for(let me=0,oe=J.length;me<oe;me++){let Ge=J[me],Ue=Math.floor(Ge.start/4),Ce=Math.ceil(Ge.count/4),lt=Ue%R.width,G=Math.floor(Ue/R.width),xe=Ce,Te=1;t.pixelStorei(t.UNPACK_SKIP_PIXELS,lt),t.pixelStorei(t.UNPACK_SKIP_ROWS,G),n.texSubImage2D(t.TEXTURE_2D,0,lt,G,xe,Te,K,se,R.data)}P.clearUpdateRanges(),t.pixelStorei(t.UNPACK_ROW_LENGTH,de),t.pixelStorei(t.UNPACK_SKIP_PIXELS,De),t.pixelStorei(t.UNPACK_SKIP_ROWS,Fe)}}function X(P,R,K){let se=t.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(se=t.TEXTURE_2D_ARRAY),R.isData3DTexture&&(se=t.TEXTURE_3D);let fe=he(P,R),J=R.source;n.bindTexture(se,P.__webglTexture,t.TEXTURE0+K);let Se=i.get(J);if(J.version!==Se.__version||fe===!0){n.activeTexture(t.TEXTURE0+K);let de=wt.getPrimaries(wt.workingColorSpace),De=R.colorSpace===Bs?null:wt.getPrimaries(R.colorSpace),Fe=R.colorSpace===Bs||de===De?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let me=v(R.image,!1,s.maxTextureSize);me=ut(R,me);let oe=r.convert(R.format,R.colorSpace),Ge=r.convert(R.type),Ue=_(R.internalFormat,oe,Ge,R.colorSpace,R.isVideoTexture);re(se,R);let Ce,lt=R.mipmaps,G=R.isVideoTexture!==!0,xe=Se.__version===void 0||fe===!0,Te=J.dataReady,ke=M(R,me);if(R.isDepthTexture)Ue=y(R.format===wo,R.type),xe&&(G?n.texStorage2D(t.TEXTURE_2D,1,Ue,me.width,me.height):n.texImage2D(t.TEXTURE_2D,0,Ue,me.width,me.height,0,oe,Ge,null));else if(R.isDataTexture)if(lt.length>0){G&&xe&&n.texStorage2D(t.TEXTURE_2D,ke,Ue,lt[0].width,lt[0].height);for(let ge=0,le=lt.length;ge<le;ge++)Ce=lt[ge],G?Te&&n.texSubImage2D(t.TEXTURE_2D,ge,0,0,Ce.width,Ce.height,oe,Ge,Ce.data):n.texImage2D(t.TEXTURE_2D,ge,Ue,Ce.width,Ce.height,0,oe,Ge,Ce.data);R.generateMipmaps=!1}else G?(xe&&n.texStorage2D(t.TEXTURE_2D,ke,Ue,me.width,me.height),Te&&j(R,me,oe,Ge)):n.texImage2D(t.TEXTURE_2D,0,Ue,me.width,me.height,0,oe,Ge,me.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){G&&xe&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ke,Ue,lt[0].width,lt[0].height,me.depth);for(let ge=0,le=lt.length;ge<le;ge++)if(Ce=lt[ge],R.format!==Ai)if(oe!==null)if(G){if(Te)if(R.layerUpdates.size>0){let Be=wp(Ce.width,Ce.height,R.format,R.type);for(let ct of R.layerUpdates){let Bt=Ce.data.subarray(ct*Be/Ce.data.BYTES_PER_ELEMENT,(ct+1)*Be/Ce.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ge,0,0,ct,Ce.width,Ce.height,1,oe,Bt)}R.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ge,0,0,0,Ce.width,Ce.height,me.depth,oe,Ce.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ge,Ue,Ce.width,Ce.height,me.depth,0,Ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?Te&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ge,0,0,0,Ce.width,Ce.height,me.depth,oe,Ge,Ce.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ge,Ue,Ce.width,Ce.height,me.depth,0,oe,Ge,Ce.data)}else{G&&xe&&n.texStorage2D(t.TEXTURE_2D,ke,Ue,lt[0].width,lt[0].height);for(let ge=0,le=lt.length;ge<le;ge++)Ce=lt[ge],R.format!==Ai?oe!==null?G?Te&&n.compressedTexSubImage2D(t.TEXTURE_2D,ge,0,0,Ce.width,Ce.height,oe,Ce.data):n.compressedTexImage2D(t.TEXTURE_2D,ge,Ue,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?Te&&n.texSubImage2D(t.TEXTURE_2D,ge,0,0,Ce.width,Ce.height,oe,Ge,Ce.data):n.texImage2D(t.TEXTURE_2D,ge,Ue,Ce.width,Ce.height,0,oe,Ge,Ce.data)}else if(R.isDataArrayTexture)if(G){if(xe&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ke,Ue,me.width,me.height,me.depth),Te)if(R.layerUpdates.size>0){let ge=wp(me.width,me.height,R.format,R.type);for(let le of R.layerUpdates){let Be=me.data.subarray(le*ge/me.data.BYTES_PER_ELEMENT,(le+1)*ge/me.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,le,me.width,me.height,1,oe,Ge,Be)}R.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,oe,Ge,me.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,Ue,me.width,me.height,me.depth,0,oe,Ge,me.data);else if(R.isData3DTexture)G?(xe&&n.texStorage3D(t.TEXTURE_3D,ke,Ue,me.width,me.height,me.depth),Te&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,oe,Ge,me.data)):n.texImage3D(t.TEXTURE_3D,0,Ue,me.width,me.height,me.depth,0,oe,Ge,me.data);else if(R.isFramebufferTexture){if(xe)if(G)n.texStorage2D(t.TEXTURE_2D,ke,Ue,me.width,me.height);else{let ge=me.width,le=me.height;for(let Be=0;Be<ke;Be++)n.texImage2D(t.TEXTURE_2D,Be,Ue,ge,le,0,oe,Ge,null),ge>>=1,le>>=1}}else if(lt.length>0){if(G&&xe){let ge=Ve(lt[0]);n.texStorage2D(t.TEXTURE_2D,ke,Ue,ge.width,ge.height)}for(let ge=0,le=lt.length;ge<le;ge++)Ce=lt[ge],G?Te&&n.texSubImage2D(t.TEXTURE_2D,ge,0,0,oe,Ge,Ce):n.texImage2D(t.TEXTURE_2D,ge,Ue,oe,Ge,Ce);R.generateMipmaps=!1}else if(G){if(xe){let ge=Ve(me);n.texStorage2D(t.TEXTURE_2D,ke,Ue,ge.width,ge.height)}Te&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,oe,Ge,me)}else n.texImage2D(t.TEXTURE_2D,0,Ue,oe,Ge,me);m(R)&&d(se),Se.__version=J.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function ee(P,R,K){if(R.image.length!==6)return;let se=he(P,R),fe=R.source;n.bindTexture(t.TEXTURE_CUBE_MAP,P.__webglTexture,t.TEXTURE0+K);let J=i.get(fe);if(fe.version!==J.__version||se===!0){n.activeTexture(t.TEXTURE0+K);let Se=wt.getPrimaries(wt.workingColorSpace),de=R.colorSpace===Bs?null:wt.getPrimaries(R.colorSpace),De=R.colorSpace===Bs||Se===de?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let Fe=R.isCompressedTexture||R.image[0].isCompressedTexture,me=R.image[0]&&R.image[0].isDataTexture,oe=[];for(let le=0;le<6;le++)!Fe&&!me?oe[le]=v(R.image[le],!0,s.maxCubemapSize):oe[le]=me?R.image[le].image:R.image[le],oe[le]=ut(R,oe[le]);let Ge=oe[0],Ue=r.convert(R.format,R.colorSpace),Ce=r.convert(R.type),lt=_(R.internalFormat,Ue,Ce,R.colorSpace),G=R.isVideoTexture!==!0,xe=J.__version===void 0||se===!0,Te=fe.dataReady,ke=M(R,Ge);re(t.TEXTURE_CUBE_MAP,R);let ge;if(Fe){G&&xe&&n.texStorage2D(t.TEXTURE_CUBE_MAP,ke,lt,Ge.width,Ge.height);for(let le=0;le<6;le++){ge=oe[le].mipmaps;for(let Be=0;Be<ge.length;Be++){let ct=ge[Be];R.format!==Ai?Ue!==null?G?Te&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+le,Be,0,0,ct.width,ct.height,Ue,ct.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+le,Be,lt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?Te&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+le,Be,0,0,ct.width,ct.height,Ue,Ce,ct.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+le,Be,lt,ct.width,ct.height,0,Ue,Ce,ct.data)}}}else{if(ge=R.mipmaps,G&&xe){ge.length>0&&ke++;let le=Ve(oe[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,ke,lt,le.width,le.height)}for(let le=0;le<6;le++)if(me){G?Te&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,oe[le].width,oe[le].height,Ue,Ce,oe[le].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,lt,oe[le].width,oe[le].height,0,Ue,Ce,oe[le].data);for(let Be=0;Be<ge.length;Be++){let Bt=ge[Be].image[le].image;G?Te&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+le,Be+1,0,0,Bt.width,Bt.height,Ue,Ce,Bt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+le,Be+1,lt,Bt.width,Bt.height,0,Ue,Ce,Bt.data)}}else{G?Te&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Ue,Ce,oe[le]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,lt,Ue,Ce,oe[le]);for(let Be=0;Be<ge.length;Be++){let ct=ge[Be];G?Te&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+le,Be+1,0,0,Ue,Ce,ct.image[le]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+le,Be+1,lt,Ue,Ce,ct.image[le])}}}m(R)&&d(t.TEXTURE_CUBE_MAP),J.__version=fe.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function ae(P,R,K,se,fe,J){let Se=r.convert(K.format,K.colorSpace),de=r.convert(K.type),De=_(K.internalFormat,Se,de,K.colorSpace),Fe=i.get(R),me=i.get(K);if(me.__renderTarget=R,!Fe.__hasExternalTextures){let oe=Math.max(1,R.width>>J),Ge=Math.max(1,R.height>>J);fe===t.TEXTURE_3D||fe===t.TEXTURE_2D_ARRAY?n.texImage3D(fe,J,De,oe,Ge,R.depth,0,Se,de,null):n.texImage2D(fe,J,De,oe,Ge,0,Se,de,null)}n.bindFramebuffer(t.FRAMEBUFFER,P),we(R)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,se,fe,me.__webglTexture,0,ot(R)):(fe===t.TEXTURE_2D||fe>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,se,fe,me.__webglTexture,J),n.bindFramebuffer(t.FRAMEBUFFER,null)}function _e(P,R,K){if(t.bindRenderbuffer(t.RENDERBUFFER,P),R.depthBuffer){let se=R.depthTexture,fe=se&&se.isDepthTexture?se.type:null,J=y(R.stencilBuffer,fe),Se=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,de=ot(R);we(R)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,de,J,R.width,R.height):K?t.renderbufferStorageMultisample(t.RENDERBUFFER,de,J,R.width,R.height):t.renderbufferStorage(t.RENDERBUFFER,J,R.width,R.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Se,t.RENDERBUFFER,P)}else{let se=R.textures;for(let fe=0;fe<se.length;fe++){let J=se[fe],Se=r.convert(J.format,J.colorSpace),de=r.convert(J.type),De=_(J.internalFormat,Se,de,J.colorSpace),Fe=ot(R);K&&we(R)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Fe,De,R.width,R.height):we(R)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Fe,De,R.width,R.height):t.renderbufferStorage(t.RENDERBUFFER,De,R.width,R.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ce(P,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,P),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let se=i.get(R.depthTexture);se.__renderTarget=R,(!se.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),U(R.depthTexture,0);let fe=se.__webglTexture,J=ot(R);if(R.depthTexture.format===lo)we(R)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,fe,0,J):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,fe,0);else if(R.depthTexture.format===wo)we(R)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,fe,0,J):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,fe,0);else throw new Error("Unknown depthTexture format")}function be(P){let R=i.get(P),K=P.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==P.depthTexture){let se=P.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),se){let fe=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,se.removeEventListener("dispose",fe)};se.addEventListener("dispose",fe),R.__depthDisposeCallback=fe}R.__boundDepthTexture=se}if(P.depthTexture&&!R.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");let se=P.texture.mipmaps;se&&se.length>0?ce(R.__webglFramebuffer[0],P):ce(R.__webglFramebuffer,P)}else if(K){R.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(n.bindFramebuffer(t.FRAMEBUFFER,R.__webglFramebuffer[se]),R.__webglDepthbuffer[se]===void 0)R.__webglDepthbuffer[se]=t.createRenderbuffer(),_e(R.__webglDepthbuffer[se],P,!1);else{let fe=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,J=R.__webglDepthbuffer[se];t.bindRenderbuffer(t.RENDERBUFFER,J),t.framebufferRenderbuffer(t.FRAMEBUFFER,fe,t.RENDERBUFFER,J)}}else{let se=P.texture.mipmaps;if(se&&se.length>0?n.bindFramebuffer(t.FRAMEBUFFER,R.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=t.createRenderbuffer(),_e(R.__webglDepthbuffer,P,!1);else{let fe=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,J=R.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,J),t.framebufferRenderbuffer(t.FRAMEBUFFER,fe,t.RENDERBUFFER,J)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ye(P,R,K){let se=i.get(P);R!==void 0&&ae(se.__webglFramebuffer,P,P.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),K!==void 0&&be(P)}function L(P){let R=P.texture,K=i.get(P),se=i.get(R);P.addEventListener("dispose",b);let fe=P.textures,J=P.isWebGLCubeRenderTarget===!0,Se=fe.length>1;if(Se||(se.__webglTexture===void 0&&(se.__webglTexture=t.createTexture()),se.__version=R.version,a.memory.textures++),J){K.__webglFramebuffer=[];for(let de=0;de<6;de++)if(R.mipmaps&&R.mipmaps.length>0){K.__webglFramebuffer[de]=[];for(let De=0;De<R.mipmaps.length;De++)K.__webglFramebuffer[de][De]=t.createFramebuffer()}else K.__webglFramebuffer[de]=t.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){K.__webglFramebuffer=[];for(let de=0;de<R.mipmaps.length;de++)K.__webglFramebuffer[de]=t.createFramebuffer()}else K.__webglFramebuffer=t.createFramebuffer();if(Se)for(let de=0,De=fe.length;de<De;de++){let Fe=i.get(fe[de]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=t.createTexture(),a.memory.textures++)}if(P.samples>0&&we(P)===!1){K.__webglMultisampledFramebuffer=t.createFramebuffer(),K.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let de=0;de<fe.length;de++){let De=fe[de];K.__webglColorRenderbuffer[de]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,K.__webglColorRenderbuffer[de]);let Fe=r.convert(De.format,De.colorSpace),me=r.convert(De.type),oe=_(De.internalFormat,Fe,me,De.colorSpace,P.isXRRenderTarget===!0),Ge=ot(P);t.renderbufferStorageMultisample(t.RENDERBUFFER,Ge,oe,P.width,P.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+de,t.RENDERBUFFER,K.__webglColorRenderbuffer[de])}t.bindRenderbuffer(t.RENDERBUFFER,null),P.depthBuffer&&(K.__webglDepthRenderbuffer=t.createRenderbuffer(),_e(K.__webglDepthRenderbuffer,P,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(J){n.bindTexture(t.TEXTURE_CUBE_MAP,se.__webglTexture),re(t.TEXTURE_CUBE_MAP,R);for(let de=0;de<6;de++)if(R.mipmaps&&R.mipmaps.length>0)for(let De=0;De<R.mipmaps.length;De++)ae(K.__webglFramebuffer[de][De],P,R,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+de,De);else ae(K.__webglFramebuffer[de],P,R,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);m(R)&&d(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Se){for(let de=0,De=fe.length;de<De;de++){let Fe=fe[de],me=i.get(Fe),oe=t.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(oe=P.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(oe,me.__webglTexture),re(oe,Fe),ae(K.__webglFramebuffer,P,Fe,t.COLOR_ATTACHMENT0+de,oe,0),m(Fe)&&d(oe)}n.unbindTexture()}else{let de=t.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(de=P.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(de,se.__webglTexture),re(de,R),R.mipmaps&&R.mipmaps.length>0)for(let De=0;De<R.mipmaps.length;De++)ae(K.__webglFramebuffer[De],P,R,t.COLOR_ATTACHMENT0,de,De);else ae(K.__webglFramebuffer,P,R,t.COLOR_ATTACHMENT0,de,0);m(R)&&d(de),n.unbindTexture()}P.depthBuffer&&be(P)}function Ae(P){let R=P.textures;for(let K=0,se=R.length;K<se;K++){let fe=R[K];if(m(fe)){let J=x(P),Se=i.get(fe).__webglTexture;n.bindTexture(J,Se),d(J),n.unbindTexture()}}}let Ee=[],Re=[];function Me(P){if(P.samples>0){if(we(P)===!1){let R=P.textures,K=P.width,se=P.height,fe=t.COLOR_BUFFER_BIT,J=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Se=i.get(P),de=R.length>1;if(de)for(let Fe=0;Fe<R.length;Fe++)n.bindFramebuffer(t.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Fe,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Se.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Fe,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer);let De=P.texture.mipmaps;De&&De.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Fe=0;Fe<R.length;Fe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(fe|=t.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(fe|=t.STENCIL_BUFFER_BIT)),de){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Se.__webglColorRenderbuffer[Fe]);let me=i.get(R[Fe]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,me,0)}t.blitFramebuffer(0,0,K,se,0,0,K,se,fe,t.NEAREST),l===!0&&(Ee.length=0,Re.length=0,Ee.push(t.COLOR_ATTACHMENT0+Fe),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Ee.push(J),Re.push(J),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,Re)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Ee))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),de)for(let Fe=0;Fe<R.length;Fe++){n.bindFramebuffer(t.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Fe,t.RENDERBUFFER,Se.__webglColorRenderbuffer[Fe]);let me=i.get(R[Fe]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Se.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Fe,t.TEXTURE_2D,me,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let R=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[R])}}}function ot(P){return Math.min(s.maxSamples,P.samples)}function we(P){let R=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ie(P){let R=a.render.frame;u.get(P)!==R&&(u.set(P,R),P.update())}function ut(P,R){let K=P.colorSpace,se=P.format,fe=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||K!==ea&&K!==Bs&&(wt.getTransfer(K)===kt?(se!==Ai||fe!==os)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),R}function Ve(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=N,this.setTexture2D=U,this.setTexture2DArray=k,this.setTexture3D=C,this.setTextureCube=O,this.rebindTextures=Ye,this.setupRenderTarget=L,this.updateRenderTargetMipmap=Ae,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=we}function _A(t,e){function n(i,s=Bs){let r,a=wt.getTransfer(s);if(i===os)return t.UNSIGNED_BYTE;if(i===ph)return t.UNSIGNED_SHORT_4_4_4_4;if(i===mh)return t.UNSIGNED_SHORT_5_5_5_1;if(i===up)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===hp)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===lp)return t.BYTE;if(i===cp)return t.SHORT;if(i===yo)return t.UNSIGNED_SHORT;if(i===dh)return t.INT;if(i===ls)return t.UNSIGNED_INT;if(i===Yi)return t.FLOAT;if(i===_o)return t.HALF_FLOAT;if(i===fp)return t.ALPHA;if(i===dp)return t.RGB;if(i===Ai)return t.RGBA;if(i===lo)return t.DEPTH_COMPONENT;if(i===wo)return t.DEPTH_STENCIL;if(i===gh)return t.RED;if(i===xh)return t.RED_INTEGER;if(i===pp)return t.RG;if(i===vh)return t.RG_INTEGER;if(i===yh)return t.RGBA_INTEGER;if(i===ic||i===sc||i===rc||i===ac)if(a===kt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ic)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===sc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===rc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ac)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ic)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===sc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===rc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ac)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_h||i===Mh||i===wh||i===Sh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===_h)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Mh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Sh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Th||i===Ah||i===Eh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Th||i===Ah)return a===kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Eh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===bh||i===Ch||i===Rh||i===Ih||i===kh||i===Ph||i===Lh||i===zh||i===Dh||i===Nh||i===Uh||i===Fh||i===Oh||i===Bh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===bh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ch)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Rh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ih)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===kh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ph)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Lh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===zh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Dh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Nh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Uh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Oh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Bh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vh||i===Hh||i===Gh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Vh)return a===kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Hh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Gh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Wh||i===Xh||i===qh||i===Yh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Wh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Xh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===qh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Mo?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}var MA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wA=`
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

}`,Dp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){let i=new ql(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,i=new Mn({vertexShader:MA,fragmentShader:wA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new nn(new ci(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Np=class extends zs{constructor(e,n){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,p=null,h=null,g=null,v=typeof XRWebGLBinding<"u",m=new Dp,d={},x=n.getContextAttributes(),_=null,y=null,M=[],A=[],b=new Je,E=null,T=new _n;T.viewport=new qt;let S=new _n;S.viewport=new qt;let I=[T,S],N=new ih,D=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ee=M[X];return ee===void 0&&(ee=new po,M[X]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(X){let ee=M[X];return ee===void 0&&(ee=new po,M[X]=ee),ee.getGripSpace()},this.getHand=function(X){let ee=M[X];return ee===void 0&&(ee=new po,M[X]=ee),ee.getHandSpace()};function U(X){let ee=A.indexOf(X.inputSource);if(ee===-1)return;let ae=M[ee];ae!==void 0&&(ae.update(X.inputSource,X.frame,c||a),ae.dispatchEvent({type:X.type,data:X.inputSource}))}function k(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",C);for(let X=0;X<M.length;X++){let ee=A[X];ee!==null&&(A[X]=null,M[X].disconnect(ee))}D=null,F=null,m.reset();for(let X in d)delete d[X];e.setRenderTarget(_),h=null,p=null,f=null,s=null,y=null,j.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return p!==null?p:h},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,n)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",k),s.addEventListener("inputsourceschange",C),x.xrCompatible!==!0&&await n.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(b),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,_e=null,ce=null;x.depth&&(ce=x.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ae=x.stencil?wo:lo,_e=x.stencil?Mo:ls);let be={colorFormat:n.RGBA8,depthFormat:ce,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(be),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),y=new wi(p.textureWidth,p.textureHeight,{format:Ai,type:os,depthTexture:new ia(p.textureWidth,p.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let ae={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,n,ae),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new wi(h.framebufferWidth,h.framebufferHeight,{format:Ai,type:os,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),j.setContext(s),j.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function C(X){for(let ee=0;ee<X.removed.length;ee++){let ae=X.removed[ee],_e=A.indexOf(ae);_e>=0&&(A[_e]=null,M[_e].disconnect(ae))}for(let ee=0;ee<X.added.length;ee++){let ae=X.added[ee],_e=A.indexOf(ae);if(_e===-1){for(let be=0;be<M.length;be++)if(be>=A.length){A.push(ae),_e=be;break}else if(A[be]===null){A[be]=ae,_e=be;break}if(_e===-1)break}let ce=M[_e];ce&&ce.connect(ae)}}let O=new q,V=new q;function W(X,ee,ae){O.setFromMatrixPosition(ee.matrixWorld),V.setFromMatrixPosition(ae.matrixWorld);let _e=O.distanceTo(V),ce=ee.projectionMatrix.elements,be=ae.projectionMatrix.elements,Ye=ce[14]/(ce[10]-1),L=ce[14]/(ce[10]+1),Ae=(ce[9]+1)/ce[5],Ee=(ce[9]-1)/ce[5],Re=(ce[8]-1)/ce[0],Me=(be[8]+1)/be[0],ot=Ye*Re,we=Ye*Me,Ie=_e/(-Re+Me),ut=Ie*-Re;if(ee.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(ut),X.translateZ(Ie),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),ce[10]===-1)X.projectionMatrix.copy(ee.projectionMatrix),X.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let Ve=Ye+Ie,P=L+Ie,R=ot-ut,K=we+(_e-ut),se=Ae*L/P*Ve,fe=Ee*L/P*Ve;X.projectionMatrix.makePerspective(R,K,se,fe,Ve,P),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function Q(X,ee){ee===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ee.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let ee=X.near,ae=X.far;m.texture!==null&&(m.depthNear>0&&(ee=m.depthNear),m.depthFar>0&&(ae=m.depthFar)),N.near=S.near=T.near=ee,N.far=S.far=T.far=ae,(D!==N.near||F!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),D=N.near,F=N.far),N.layers.mask=X.layers.mask|6,T.layers.mask=N.layers.mask&3,S.layers.mask=N.layers.mask&5;let _e=X.parent,ce=N.cameras;Q(N,_e);for(let be=0;be<ce.length;be++)Q(ce[be],_e);ce.length===2?W(N,T,S):N.projectionMatrix.copy(T.projectionMatrix),re(X,N,_e)};function re(X,ee,ae){ae===null?X.matrix.copy(ee.matrixWorld):(X.matrix.copy(ae.matrixWorld),X.matrix.invert(),X.matrix.multiply(ee.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ee.projectionMatrix),X.projectionMatrixInverse.copy(ee.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Uu*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(p===null&&h===null))return l},this.setFoveation=function(X){l=X,p!==null&&(p.fixedFoveation=X),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(X){return d[X]};let he=null;function pe(X,ee){if(u=ee.getViewerPose(c||a),g=ee,u!==null){let ae=u.views;h!==null&&(e.setRenderTargetFramebuffer(y,h.framebuffer),e.setRenderTarget(y));let _e=!1;ae.length!==N.cameras.length&&(N.cameras.length=0,_e=!0);for(let L=0;L<ae.length;L++){let Ae=ae[L],Ee=null;if(h!==null)Ee=h.getViewport(Ae);else{let Me=f.getViewSubImage(p,Ae);Ee=Me.viewport,L===0&&(e.setRenderTargetTextures(y,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(y))}let Re=I[L];Re===void 0&&(Re=new _n,Re.layers.enable(L),Re.viewport=new qt,I[L]=Re),Re.matrix.fromArray(Ae.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(Ae.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),L===0&&(N.matrix.copy(Re.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),_e===!0&&N.cameras.push(Re)}let ce=s.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=i.getBinding();let L=f.getDepthInformation(ae[0]);L&&L.isValid&&L.texture&&m.init(L,s.renderState)}if(ce&&ce.includes("camera-access")&&v){e.state.unbindTexture(),f=i.getBinding();for(let L=0;L<ae.length;L++){let Ae=ae[L].camera;if(Ae){let Ee=d[Ae];Ee||(Ee=new ql,d[Ae]=Ee);let Re=f.getCameraImage(Ae);Ee.sourceTexture=Re}}}}for(let ae=0;ae<M.length;ae++){let _e=A[ae],ce=M[ae];_e!==null&&ce!==void 0&&ce.update(_e,ee,c||a)}he&&he(X,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),g=null}let j=new Rx;j.setAnimationLoop(pe),this.setAnimationLoop=function(X){he=X},this.dispose=function(){}}},ua=new rs,SA=new Nt;function TA(t,e){function n(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,vp(t)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,x,_,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),p(m,d),d.isMeshPhysicalMaterial&&h(m,d,y)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,x,_):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,n(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,n(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===bn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,n(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===bn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,n(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,n(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let x=e.get(d),_=x.envMap,y=x.envMapRotation;_&&(m.envMap.value=_,ua.copy(y),ua.x*=-1,ua.y*=-1,ua.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ua.y*=-1,ua.z*=-1),m.envMapRotation.value.setFromMatrix4(SA.makeRotationFromEuler(ua)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,n(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,n(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,x,_){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*x,m.scale.value=_*.5,d.map&&(m.map.value=d.map,n(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,n(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function h(m,d,x){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===bn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){let x=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function AA(t,e,n,i){let s={},r={},a=[],o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,_){let y=_.program;i.uniformBlockBinding(x,y)}function c(x,_){let y=s[x.id];y===void 0&&(g(x),y=u(x),s[x.id]=y,x.addEventListener("dispose",m));let M=_.program;i.updateUBOMapping(x,M);let A=e.render.frame;r[x.id]!==A&&(p(x),r[x.id]=A)}function u(x){let _=f();x.__bindingPointIndex=_;let y=t.createBuffer(),M=x.__size,A=x.usage;return t.bindBuffer(t.UNIFORM_BUFFER,y),t.bufferData(t.UNIFORM_BUFFER,M,A),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,_,y),y}function f(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(x){let _=s[x.id],y=x.uniforms,M=x.__cache;t.bindBuffer(t.UNIFORM_BUFFER,_);for(let A=0,b=y.length;A<b;A++){let E=Array.isArray(y[A])?y[A]:[y[A]];for(let T=0,S=E.length;T<S;T++){let I=E[T];if(h(I,A,T,M)===!0){let N=I.__offset,D=Array.isArray(I.value)?I.value:[I.value],F=0;for(let U=0;U<D.length;U++){let k=D[U],C=v(k);typeof k=="number"||typeof k=="boolean"?(I.__data[0]=k,t.bufferSubData(t.UNIFORM_BUFFER,N+F,I.__data)):k.isMatrix3?(I.__data[0]=k.elements[0],I.__data[1]=k.elements[1],I.__data[2]=k.elements[2],I.__data[3]=0,I.__data[4]=k.elements[3],I.__data[5]=k.elements[4],I.__data[6]=k.elements[5],I.__data[7]=0,I.__data[8]=k.elements[6],I.__data[9]=k.elements[7],I.__data[10]=k.elements[8],I.__data[11]=0):(k.toArray(I.__data,F),F+=C.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,N,I.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(x,_,y,M){let A=x.value,b=_+"_"+y;if(M[b]===void 0)return typeof A=="number"||typeof A=="boolean"?M[b]=A:M[b]=A.clone(),!0;{let E=M[b];if(typeof A=="number"||typeof A=="boolean"){if(E!==A)return M[b]=A,!0}else if(E.equals(A)===!1)return E.copy(A),!0}return!1}function g(x){let _=x.uniforms,y=0,M=16;for(let b=0,E=_.length;b<E;b++){let T=Array.isArray(_[b])?_[b]:[_[b]];for(let S=0,I=T.length;S<I;S++){let N=T[S],D=Array.isArray(N.value)?N.value:[N.value];for(let F=0,U=D.length;F<U;F++){let k=D[F],C=v(k),O=y%M,V=O%C.boundary,W=O+V;y+=V,W!==0&&M-W<C.storage&&(y+=M-W),N.__data=new Float32Array(C.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=C.storage}}}let A=y%M;return A>0&&(y+=M-A),x.__size=y,x.__cache={},this}function v(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function m(x){let _=x.target;_.removeEventListener("dispose",m);let y=a.indexOf(_.__bindingPointIndex);a.splice(y,1),t.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function d(){for(let x in s)t.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}var $h=class{constructor(e={}){let{canvas:n=Kg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,d=null,x=[],_=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Os,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,M=!1;this._outputColorSpace=yn;let A=0,b=0,E=null,T=-1,S=null,I=new qt,N=new qt,D=null,F=new tt(0),U=0,k=n.width,C=n.height,O=1,V=null,W=null,Q=new qt(0,0,k,C),re=new qt(0,0,k,C),he=!1,pe=new Xl,j=!1,X=!1,ee=new Nt,ae=new q,_e=new qt,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function Ye(){return E===null?O:1}let L=i;function Ae(z,Y){return n.getContext(z,Y)}try{let z={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"180"}`),n.addEventListener("webglcontextlost",Te,!1),n.addEventListener("webglcontextrestored",ke,!1),n.addEventListener("webglcontextcreationerror",ge,!1),L===null){let Y="webgl2";if(L=Ae(Y,z),L===null)throw Ae(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(z){throw console.error("THREE.WebGLRenderer: "+z.message),z}let Ee,Re,Me,ot,we,Ie,ut,Ve,P,R,K,se,fe,J,Se,de,De,Fe,me,oe,Ge,Ue,Ce,lt;function G(){Ee=new G2(L),Ee.init(),Ue=new _A(L,Ee),Re=new N2(L,Ee,e,Ue),Me=new vA(L,Ee),Re.reversedDepthBuffer&&p&&Me.buffers.depth.setReversed(!0),ot=new q2(L),we=new rA,Ie=new yA(L,Ee,Me,we,Re,Ue,ot),ut=new F2(y),Ve=new H2(y),P=new $M(L),Ce=new z2(L,P),R=new W2(L,P,ot,Ce),K=new j2(L,R,P,ot),me=new Y2(L,Re,Ie),de=new U2(we),se=new sA(y,ut,Ve,Ee,Re,Ce,de),fe=new TA(y,we),J=new oA,Se=new dA(Ee),Fe=new L2(y,ut,Ve,Me,K,h,l),De=new gA(y,K,Re),lt=new AA(L,ot,Re,Me),oe=new D2(L,Ee,ot),Ge=new X2(L,Ee,ot),ot.programs=se.programs,y.capabilities=Re,y.extensions=Ee,y.properties=we,y.renderLists=J,y.shadowMap=De,y.state=Me,y.info=ot}G();let xe=new Np(y,L);this.xr=xe,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let z=Ee.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=Ee.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(z){z!==void 0&&(O=z,this.setSize(k,C,!1))},this.getSize=function(z){return z.set(k,C)},this.setSize=function(z,Y,te=!0){if(xe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=z,C=Y,n.width=Math.floor(z*O),n.height=Math.floor(Y*O),te===!0&&(n.style.width=z+"px",n.style.height=Y+"px"),this.setViewport(0,0,z,Y)},this.getDrawingBufferSize=function(z){return z.set(k*O,C*O).floor()},this.setDrawingBufferSize=function(z,Y,te){k=z,C=Y,O=te,n.width=Math.floor(z*te),n.height=Math.floor(Y*te),this.setViewport(0,0,z,Y)},this.getCurrentViewport=function(z){return z.copy(I)},this.getViewport=function(z){return z.copy(Q)},this.setViewport=function(z,Y,te,ne){z.isVector4?Q.set(z.x,z.y,z.z,z.w):Q.set(z,Y,te,ne),Me.viewport(I.copy(Q).multiplyScalar(O).round())},this.getScissor=function(z){return z.copy(re)},this.setScissor=function(z,Y,te,ne){z.isVector4?re.set(z.x,z.y,z.z,z.w):re.set(z,Y,te,ne),Me.scissor(N.copy(re).multiplyScalar(O).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(z){Me.setScissorTest(he=z)},this.setOpaqueSort=function(z){V=z},this.setTransparentSort=function(z){W=z},this.getClearColor=function(z){return z.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(z=!0,Y=!0,te=!0){let ne=0;if(z){let Z=!1;if(E!==null){let ye=E.texture.format;Z=ye===yh||ye===vh||ye===xh}if(Z){let ye=E.texture.type,Le=ye===os||ye===ls||ye===yo||ye===Mo||ye===ph||ye===mh,Oe=Fe.getClearColor(),Ne=Fe.getClearAlpha(),et=Oe.r,rt=Oe.g,je=Oe.b;Le?(g[0]=et,g[1]=rt,g[2]=je,g[3]=Ne,L.clearBufferuiv(L.COLOR,0,g)):(v[0]=et,v[1]=rt,v[2]=je,v[3]=Ne,L.clearBufferiv(L.COLOR,0,v))}else ne|=L.COLOR_BUFFER_BIT}Y&&(ne|=L.DEPTH_BUFFER_BIT),te&&(ne|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",Te,!1),n.removeEventListener("webglcontextrestored",ke,!1),n.removeEventListener("webglcontextcreationerror",ge,!1),Fe.dispose(),J.dispose(),Se.dispose(),we.dispose(),ut.dispose(),Ve.dispose(),K.dispose(),Ce.dispose(),lt.dispose(),se.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",ns),xe.removeEventListener("sessionend",R0),qr.stop()};function Te(z){z.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function ke(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let z=ot.autoReset,Y=De.enabled,te=De.autoUpdate,ne=De.needsUpdate,Z=De.type;G(),ot.autoReset=z,De.enabled=Y,De.autoUpdate=te,De.needsUpdate=ne,De.type=Z}function ge(z){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function le(z){let Y=z.target;Y.removeEventListener("dispose",le),Be(Y)}function Be(z){ct(z),we.remove(z)}function ct(z){let Y=we.get(z).programs;Y!==void 0&&(Y.forEach(function(te){se.releaseProgram(te)}),z.isShaderMaterial&&se.releaseShaderCache(z))}this.renderBufferDirect=function(z,Y,te,ne,Z,ye){Y===null&&(Y=ce);let Le=Z.isMesh&&Z.matrixWorld.determinant()<0,Oe=X_(z,Y,te,ne,Z);Me.setMaterial(ne,Le);let Ne=te.index,et=1;if(ne.wireframe===!0){if(Ne=R.getWireframeAttribute(te),Ne===void 0)return;et=2}let rt=te.drawRange,je=te.attributes.position,vt=rt.start*et,zt=(rt.start+rt.count)*et;ye!==null&&(vt=Math.max(vt,ye.start*et),zt=Math.min(zt,(ye.start+ye.count)*et)),Ne!==null?(vt=Math.max(vt,0),zt=Math.min(zt,Ne.count)):je!=null&&(vt=Math.max(vt,0),zt=Math.min(zt,je.count));let $t=zt-vt;if($t<0||$t===1/0)return;Ce.setup(Z,ne,Oe,te,Ne);let Vt,Ut=oe;if(Ne!==null&&(Vt=P.get(Ne),Ut=Ge,Ut.setIndex(Vt)),Z.isMesh)ne.wireframe===!0?(Me.setLineWidth(ne.wireframeLinewidth*Ye()),Ut.setMode(L.LINES)):Ut.setMode(L.TRIANGLES);else if(Z.isLine){let Ke=ne.linewidth;Ke===void 0&&(Ke=1),Me.setLineWidth(Ke*Ye()),Z.isLineSegments?Ut.setMode(L.LINES):Z.isLineLoop?Ut.setMode(L.LINE_LOOP):Ut.setMode(L.LINE_STRIP)}else Z.isPoints?Ut.setMode(L.POINTS):Z.isSprite&&Ut.setMode(L.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)co("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ut.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(Ee.get("WEBGL_multi_draw"))Ut.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Ke=Z._multiDrawStarts,jt=Z._multiDrawCounts,Et=Z._multiDrawCount,ri=Ne?P.get(Ne).bytesPerElement:1,Ga=we.get(ne).currentProgram.getUniforms();for(let ai=0;ai<Et;ai++)Ga.setValue(L,"_gl_DrawID",ai),Ut.render(Ke[ai]/ri,jt[ai])}else if(Z.isInstancedMesh)Ut.renderInstances(vt,$t,Z.count);else if(te.isInstancedBufferGeometry){let Ke=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,jt=Math.min(te.instanceCount,Ke);Ut.renderInstances(vt,$t,jt)}else Ut.render(vt,$t)};function Bt(z,Y,te){z.transparent===!0&&z.side===Ft&&z.forceSinglePass===!1?(z.side=bn,z.needsUpdate=!0,nu(z,Y,te),z.side=Wi,z.needsUpdate=!0,nu(z,Y,te),z.side=Ft):nu(z,Y,te)}this.compile=function(z,Y,te=null){te===null&&(te=z),d=Se.get(te),d.init(Y),_.push(d),te.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(d.pushLight(Z),Z.castShadow&&d.pushShadow(Z))}),z!==te&&z.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(d.pushLight(Z),Z.castShadow&&d.pushShadow(Z))}),d.setupLights();let ne=new Set;return z.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let ye=Z.material;if(ye)if(Array.isArray(ye))for(let Le=0;Le<ye.length;Le++){let Oe=ye[Le];Bt(Oe,te,Z),ne.add(Oe)}else Bt(ye,te,Z),ne.add(ye)}),d=_.pop(),ne},this.compileAsync=function(z,Y,te=null){let ne=this.compile(z,Y,te);return new Promise(Z=>{function ye(){if(ne.forEach(function(Le){we.get(Le).currentProgram.isReady()&&ne.delete(Le)}),ne.size===0){Z(z);return}setTimeout(ye,10)}Ee.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let It=null;function As(z){It&&It(z)}function ns(){qr.stop()}function R0(){qr.start()}let qr=new Rx;qr.setAnimationLoop(As),typeof self<"u"&&qr.setContext(self),this.setAnimationLoop=function(z){It=z,xe.setAnimationLoop(z),z===null?qr.stop():qr.start()},xe.addEventListener("sessionstart",ns),xe.addEventListener("sessionend",R0),this.render=function(z,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(Y),Y=xe.getCamera()),z.isScene===!0&&z.onBeforeRender(y,z,Y,E),d=Se.get(z,_.length),d.init(Y),_.push(d),ee.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),pe.setFromProjectionMatrix(ee,Gi,Y.reversedDepth),X=this.localClippingEnabled,j=de.init(this.clippingPlanes,X),m=J.get(z,x.length),m.init(),x.push(m),xe.enabled===!0&&xe.isPresenting===!0){let ye=y.xr.getDepthSensingMesh();ye!==null&&vd(ye,Y,-1/0,y.sortObjects)}vd(z,Y,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(V,W),be=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,be&&Fe.addToRenderList(m,z),this.info.render.frame++,j===!0&&de.beginShadows();let te=d.state.shadowsArray;De.render(te,z,Y),j===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();let ne=m.opaque,Z=m.transmissive;if(d.setupLights(),Y.isArrayCamera){let ye=Y.cameras;if(Z.length>0)for(let Le=0,Oe=ye.length;Le<Oe;Le++){let Ne=ye[Le];k0(ne,Z,z,Ne)}be&&Fe.render(z);for(let Le=0,Oe=ye.length;Le<Oe;Le++){let Ne=ye[Le];I0(m,z,Ne,Ne.viewport)}}else Z.length>0&&k0(ne,Z,z,Y),be&&Fe.render(z),I0(m,z,Y);E!==null&&b===0&&(Ie.updateMultisampleRenderTarget(E),Ie.updateRenderTargetMipmap(E)),z.isScene===!0&&z.onAfterRender(y,z,Y),Ce.resetDefaultState(),T=-1,S=null,_.pop(),_.length>0?(d=_[_.length-1],j===!0&&de.setGlobalState(y.clippingPlanes,d.state.camera)):d=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function vd(z,Y,te,ne){if(z.visible===!1)return;if(z.layers.test(Y.layers)){if(z.isGroup)te=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(Y);else if(z.isLight)d.pushLight(z),z.castShadow&&d.pushShadow(z);else if(z.isSprite){if(!z.frustumCulled||pe.intersectsSprite(z)){ne&&_e.setFromMatrixPosition(z.matrixWorld).applyMatrix4(ee);let Le=K.update(z),Oe=z.material;Oe.visible&&m.push(z,Le,Oe,te,_e.z,null)}}else if((z.isMesh||z.isLine||z.isPoints)&&(!z.frustumCulled||pe.intersectsObject(z))){let Le=K.update(z),Oe=z.material;if(ne&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),_e.copy(z.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),_e.copy(Le.boundingSphere.center)),_e.applyMatrix4(z.matrixWorld).applyMatrix4(ee)),Array.isArray(Oe)){let Ne=Le.groups;for(let et=0,rt=Ne.length;et<rt;et++){let je=Ne[et],vt=Oe[je.materialIndex];vt&&vt.visible&&m.push(z,Le,vt,te,_e.z,je)}}else Oe.visible&&m.push(z,Le,Oe,te,_e.z,null)}}let ye=z.children;for(let Le=0,Oe=ye.length;Le<Oe;Le++)vd(ye[Le],Y,te,ne)}function I0(z,Y,te,ne){let Z=z.opaque,ye=z.transmissive,Le=z.transparent;d.setupLightsView(te),j===!0&&de.setGlobalState(y.clippingPlanes,te),ne&&Me.viewport(I.copy(ne)),Z.length>0&&tu(Z,Y,te),ye.length>0&&tu(ye,Y,te),Le.length>0&&tu(Le,Y,te),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function k0(z,Y,te,ne){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[ne.id]===void 0&&(d.state.transmissionRenderTarget[ne.id]=new wi(1,1,{generateMipmaps:!0,type:Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float")?_o:os,minFilter:Mr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:wt.workingColorSpace}));let ye=d.state.transmissionRenderTarget[ne.id],Le=ne.viewport||I;ye.setSize(Le.z*y.transmissionResolutionScale,Le.w*y.transmissionResolutionScale);let Oe=y.getRenderTarget(),Ne=y.getActiveCubeFace(),et=y.getActiveMipmapLevel();y.setRenderTarget(ye),y.getClearColor(F),U=y.getClearAlpha(),U<1&&y.setClearColor(16777215,.5),y.clear(),be&&Fe.render(te);let rt=y.toneMapping;y.toneMapping=Os;let je=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),d.setupLightsView(ne),j===!0&&de.setGlobalState(y.clippingPlanes,ne),tu(z,te,ne),Ie.updateMultisampleRenderTarget(ye),Ie.updateRenderTargetMipmap(ye),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let vt=!1;for(let zt=0,$t=Y.length;zt<$t;zt++){let Vt=Y[zt],Ut=Vt.object,Ke=Vt.geometry,jt=Vt.material,Et=Vt.group;if(jt.side===Ft&&Ut.layers.test(ne.layers)){let ri=jt.side;jt.side=bn,jt.needsUpdate=!0,P0(Ut,te,ne,Ke,jt,Et),jt.side=ri,jt.needsUpdate=!0,vt=!0}}vt===!0&&(Ie.updateMultisampleRenderTarget(ye),Ie.updateRenderTargetMipmap(ye))}y.setRenderTarget(Oe,Ne,et),y.setClearColor(F,U),je!==void 0&&(ne.viewport=je),y.toneMapping=rt}function tu(z,Y,te){let ne=Y.isScene===!0?Y.overrideMaterial:null;for(let Z=0,ye=z.length;Z<ye;Z++){let Le=z[Z],Oe=Le.object,Ne=Le.geometry,et=Le.group,rt=Le.material;rt.allowOverride===!0&&ne!==null&&(rt=ne),Oe.layers.test(te.layers)&&P0(Oe,Y,te,Ne,rt,et)}}function P0(z,Y,te,ne,Z,ye){z.onBeforeRender(y,Y,te,ne,Z,ye),z.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),Z.onBeforeRender(y,Y,te,ne,z,ye),Z.transparent===!0&&Z.side===Ft&&Z.forceSinglePass===!1?(Z.side=bn,Z.needsUpdate=!0,y.renderBufferDirect(te,Y,ne,Z,z,ye),Z.side=Wi,Z.needsUpdate=!0,y.renderBufferDirect(te,Y,ne,Z,z,ye),Z.side=Ft):y.renderBufferDirect(te,Y,ne,Z,z,ye),z.onAfterRender(y,Y,te,ne,Z,ye)}function nu(z,Y,te){Y.isScene!==!0&&(Y=ce);let ne=we.get(z),Z=d.state.lights,ye=d.state.shadowsArray,Le=Z.state.version,Oe=se.getParameters(z,Z.state,ye,Y,te),Ne=se.getProgramCacheKey(Oe),et=ne.programs;ne.environment=z.isMeshStandardMaterial?Y.environment:null,ne.fog=Y.fog,ne.envMap=(z.isMeshStandardMaterial?Ve:ut).get(z.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&z.envMap===null?Y.environmentRotation:z.envMapRotation,et===void 0&&(z.addEventListener("dispose",le),et=new Map,ne.programs=et);let rt=et.get(Ne);if(rt!==void 0){if(ne.currentProgram===rt&&ne.lightsStateVersion===Le)return z0(z,Oe),rt}else Oe.uniforms=se.getUniforms(z),z.onBeforeCompile(Oe,y),rt=se.acquireProgram(Oe,Ne),et.set(Ne,rt),ne.uniforms=Oe.uniforms;let je=ne.uniforms;return(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)&&(je.clippingPlanes=de.uniform),z0(z,Oe),ne.needsLights=Y_(z),ne.lightsStateVersion=Le,ne.needsLights&&(je.ambientLightColor.value=Z.state.ambient,je.lightProbe.value=Z.state.probe,je.directionalLights.value=Z.state.directional,je.directionalLightShadows.value=Z.state.directionalShadow,je.spotLights.value=Z.state.spot,je.spotLightShadows.value=Z.state.spotShadow,je.rectAreaLights.value=Z.state.rectArea,je.ltc_1.value=Z.state.rectAreaLTC1,je.ltc_2.value=Z.state.rectAreaLTC2,je.pointLights.value=Z.state.point,je.pointLightShadows.value=Z.state.pointShadow,je.hemisphereLights.value=Z.state.hemi,je.directionalShadowMap.value=Z.state.directionalShadowMap,je.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,je.spotShadowMap.value=Z.state.spotShadowMap,je.spotLightMatrix.value=Z.state.spotLightMatrix,je.spotLightMap.value=Z.state.spotLightMap,je.pointShadowMap.value=Z.state.pointShadowMap,je.pointShadowMatrix.value=Z.state.pointShadowMatrix),ne.currentProgram=rt,ne.uniformsList=null,rt}function L0(z){if(z.uniformsList===null){let Y=z.currentProgram.getUniforms();z.uniformsList=Ao.seqWithValue(Y.seq,z.uniforms)}return z.uniformsList}function z0(z,Y){let te=we.get(z);te.outputColorSpace=Y.outputColorSpace,te.batching=Y.batching,te.batchingColor=Y.batchingColor,te.instancing=Y.instancing,te.instancingColor=Y.instancingColor,te.instancingMorph=Y.instancingMorph,te.skinning=Y.skinning,te.morphTargets=Y.morphTargets,te.morphNormals=Y.morphNormals,te.morphColors=Y.morphColors,te.morphTargetsCount=Y.morphTargetsCount,te.numClippingPlanes=Y.numClippingPlanes,te.numIntersection=Y.numClipIntersection,te.vertexAlphas=Y.vertexAlphas,te.vertexTangents=Y.vertexTangents,te.toneMapping=Y.toneMapping}function X_(z,Y,te,ne,Z){Y.isScene!==!0&&(Y=ce),Ie.resetTextureUnits();let ye=Y.fog,Le=ne.isMeshStandardMaterial?Y.environment:null,Oe=E===null?y.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:ea,Ne=(ne.isMeshStandardMaterial?Ve:ut).get(ne.envMap||Le),et=ne.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,rt=!!te.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),je=!!te.morphAttributes.position,vt=!!te.morphAttributes.normal,zt=!!te.morphAttributes.color,$t=Os;ne.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&($t=y.toneMapping);let Vt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Ut=Vt!==void 0?Vt.length:0,Ke=we.get(ne),jt=d.state.lights;if(j===!0&&(X===!0||z!==S)){let Bn=z===S&&ne.id===T;de.setState(ne,z,Bn)}let Et=!1;ne.version===Ke.__version?(Ke.needsLights&&Ke.lightsStateVersion!==jt.state.version||Ke.outputColorSpace!==Oe||Z.isBatchedMesh&&Ke.batching===!1||!Z.isBatchedMesh&&Ke.batching===!0||Z.isBatchedMesh&&Ke.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Ke.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Ke.instancing===!1||!Z.isInstancedMesh&&Ke.instancing===!0||Z.isSkinnedMesh&&Ke.skinning===!1||!Z.isSkinnedMesh&&Ke.skinning===!0||Z.isInstancedMesh&&Ke.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ke.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ke.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ke.instancingMorph===!1&&Z.morphTexture!==null||Ke.envMap!==Ne||ne.fog===!0&&Ke.fog!==ye||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==de.numPlanes||Ke.numIntersection!==de.numIntersection)||Ke.vertexAlphas!==et||Ke.vertexTangents!==rt||Ke.morphTargets!==je||Ke.morphNormals!==vt||Ke.morphColors!==zt||Ke.toneMapping!==$t||Ke.morphTargetsCount!==Ut)&&(Et=!0):(Et=!0,Ke.__version=ne.version);let ri=Ke.currentProgram;Et===!0&&(ri=nu(ne,Y,Z));let Ga=!1,ai=!1,Ml=!1,Zt=ri.getUniforms(),vi=Ke.uniforms;if(Me.useProgram(ri.program)&&(Ga=!0,ai=!0,Ml=!0),ne.id!==T&&(T=ne.id,ai=!0),Ga||S!==z){Me.buffers.depth.getReversed()&&z.reversedDepth!==!0&&(z._reversedDepth=!0,z.updateProjectionMatrix()),Zt.setValue(L,"projectionMatrix",z.projectionMatrix),Zt.setValue(L,"viewMatrix",z.matrixWorldInverse);let $n=Zt.map.cameraPosition;$n!==void 0&&$n.setValue(L,ae.setFromMatrixPosition(z.matrixWorld)),Re.logarithmicDepthBuffer&&Zt.setValue(L,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Zt.setValue(L,"isOrthographic",z.isOrthographicCamera===!0),S!==z&&(S=z,ai=!0,Ml=!0)}if(Z.isSkinnedMesh){Zt.setOptional(L,Z,"bindMatrix"),Zt.setOptional(L,Z,"bindMatrixInverse");let Bn=Z.skeleton;Bn&&(Bn.boneTexture===null&&Bn.computeBoneTexture(),Zt.setValue(L,"boneTexture",Bn.boneTexture,Ie))}Z.isBatchedMesh&&(Zt.setOptional(L,Z,"batchingTexture"),Zt.setValue(L,"batchingTexture",Z._matricesTexture,Ie),Zt.setOptional(L,Z,"batchingIdTexture"),Zt.setValue(L,"batchingIdTexture",Z._indirectTexture,Ie),Zt.setOptional(L,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Zt.setValue(L,"batchingColorTexture",Z._colorsTexture,Ie));let yi=te.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&me.update(Z,te,ri),(ai||Ke.receiveShadow!==Z.receiveShadow)&&(Ke.receiveShadow=Z.receiveShadow,Zt.setValue(L,"receiveShadow",Z.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(vi.envMap.value=Ne,vi.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&Y.environment!==null&&(vi.envMapIntensity.value=Y.environmentIntensity),ai&&(Zt.setValue(L,"toneMappingExposure",y.toneMappingExposure),Ke.needsLights&&q_(vi,Ml),ye&&ne.fog===!0&&fe.refreshFogUniforms(vi,ye),fe.refreshMaterialUniforms(vi,ne,O,C,d.state.transmissionRenderTarget[z.id]),Ao.upload(L,L0(Ke),vi,Ie)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(Ao.upload(L,L0(Ke),vi,Ie),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Zt.setValue(L,"center",Z.center),Zt.setValue(L,"modelViewMatrix",Z.modelViewMatrix),Zt.setValue(L,"normalMatrix",Z.normalMatrix),Zt.setValue(L,"modelMatrix",Z.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){let Bn=ne.uniformsGroups;for(let $n=0,yd=Bn.length;$n<yd;$n++){let Yr=Bn[$n];lt.update(Yr,ri),lt.bind(Yr,ri)}}return ri}function q_(z,Y){z.ambientLightColor.needsUpdate=Y,z.lightProbe.needsUpdate=Y,z.directionalLights.needsUpdate=Y,z.directionalLightShadows.needsUpdate=Y,z.pointLights.needsUpdate=Y,z.pointLightShadows.needsUpdate=Y,z.spotLights.needsUpdate=Y,z.spotLightShadows.needsUpdate=Y,z.rectAreaLights.needsUpdate=Y,z.hemisphereLights.needsUpdate=Y}function Y_(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(z,Y,te){let ne=we.get(z);ne.__autoAllocateDepthBuffer=z.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),we.get(z.texture).__webglTexture=Y,we.get(z.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:te,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(z,Y){let te=we.get(z);te.__webglFramebuffer=Y,te.__useDefaultFramebuffer=Y===void 0};let j_=L.createFramebuffer();this.setRenderTarget=function(z,Y=0,te=0){E=z,A=Y,b=te;let ne=!0,Z=null,ye=!1,Le=!1;if(z){let Ne=we.get(z);if(Ne.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(L.FRAMEBUFFER,null),ne=!1;else if(Ne.__webglFramebuffer===void 0)Ie.setupRenderTarget(z);else if(Ne.__hasExternalTextures)Ie.rebindTextures(z,we.get(z.texture).__webglTexture,we.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let je=z.depthTexture;if(Ne.__boundDepthTexture!==je){if(je!==null&&we.has(je)&&(z.width!==je.image.width||z.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ie.setupDepthRenderbuffer(z)}}let et=z.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(Le=!0);let rt=we.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(Array.isArray(rt[Y])?Z=rt[Y][te]:Z=rt[Y],ye=!0):z.samples>0&&Ie.useMultisampledRTT(z)===!1?Z=we.get(z).__webglMultisampledFramebuffer:Array.isArray(rt)?Z=rt[te]:Z=rt,I.copy(z.viewport),N.copy(z.scissor),D=z.scissorTest}else I.copy(Q).multiplyScalar(O).floor(),N.copy(re).multiplyScalar(O).floor(),D=he;if(te!==0&&(Z=j_),Me.bindFramebuffer(L.FRAMEBUFFER,Z)&&ne&&Me.drawBuffers(z,Z),Me.viewport(I),Me.scissor(N),Me.setScissorTest(D),ye){let Ne=we.get(z.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ne.__webglTexture,te)}else if(Le){let Ne=Y;for(let et=0;et<z.textures.length;et++){let rt=we.get(z.textures[et]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+et,rt.__webglTexture,te,Ne)}}else if(z!==null&&te!==0){let Ne=we.get(z.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ne.__webglTexture,te)}T=-1},this.readRenderTargetPixels=function(z,Y,te,ne,Z,ye,Le,Oe=0){if(!(z&&z.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=we.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Le!==void 0&&(Ne=Ne[Le]),Ne){Me.bindFramebuffer(L.FRAMEBUFFER,Ne);try{let et=z.textures[Oe],rt=et.format,je=et.type;if(!Re.textureFormatReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Re.textureTypeReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=z.width-ne&&te>=0&&te<=z.height-Z&&(z.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Oe),L.readPixels(Y,te,ne,Z,Ue.convert(rt),Ue.convert(je),ye))}finally{let et=E!==null?we.get(E).__webglFramebuffer:null;Me.bindFramebuffer(L.FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(z,Y,te,ne,Z,ye,Le,Oe=0){if(!(z&&z.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=we.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Le!==void 0&&(Ne=Ne[Le]),Ne)if(Y>=0&&Y<=z.width-ne&&te>=0&&te<=z.height-Z){Me.bindFramebuffer(L.FRAMEBUFFER,Ne);let et=z.textures[Oe],rt=et.format,je=et.type;if(!Re.textureFormatReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Re.textureTypeReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let vt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,vt),L.bufferData(L.PIXEL_PACK_BUFFER,ye.byteLength,L.STREAM_READ),z.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Oe),L.readPixels(Y,te,ne,Z,Ue.convert(rt),Ue.convert(je),0);let zt=E!==null?we.get(E).__webglFramebuffer:null;Me.bindFramebuffer(L.FRAMEBUFFER,zt);let $t=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Jg(L,$t,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,vt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ye),L.deleteBuffer(vt),L.deleteSync($t),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(z,Y=null,te=0){let ne=Math.pow(2,-te),Z=Math.floor(z.image.width*ne),ye=Math.floor(z.image.height*ne),Le=Y!==null?Y.x:0,Oe=Y!==null?Y.y:0;Ie.setTexture2D(z,0),L.copyTexSubImage2D(L.TEXTURE_2D,te,0,0,Le,Oe,Z,ye),Me.unbindTexture()};let Z_=L.createFramebuffer(),K_=L.createFramebuffer();this.copyTextureToTexture=function(z,Y,te=null,ne=null,Z=0,ye=null){ye===null&&(Z!==0?(co("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ye=Z,Z=0):ye=0);let Le,Oe,Ne,et,rt,je,vt,zt,$t,Vt=z.isCompressedTexture?z.mipmaps[ye]:z.image;if(te!==null)Le=te.max.x-te.min.x,Oe=te.max.y-te.min.y,Ne=te.isBox3?te.max.z-te.min.z:1,et=te.min.x,rt=te.min.y,je=te.isBox3?te.min.z:0;else{let yi=Math.pow(2,-Z);Le=Math.floor(Vt.width*yi),Oe=Math.floor(Vt.height*yi),z.isDataArrayTexture?Ne=Vt.depth:z.isData3DTexture?Ne=Math.floor(Vt.depth*yi):Ne=1,et=0,rt=0,je=0}ne!==null?(vt=ne.x,zt=ne.y,$t=ne.z):(vt=0,zt=0,$t=0);let Ut=Ue.convert(Y.format),Ke=Ue.convert(Y.type),jt;Y.isData3DTexture?(Ie.setTexture3D(Y,0),jt=L.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Ie.setTexture2DArray(Y,0),jt=L.TEXTURE_2D_ARRAY):(Ie.setTexture2D(Y,0),jt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,Y.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,Y.unpackAlignment);let Et=L.getParameter(L.UNPACK_ROW_LENGTH),ri=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ga=L.getParameter(L.UNPACK_SKIP_PIXELS),ai=L.getParameter(L.UNPACK_SKIP_ROWS),Ml=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Vt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Vt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,et),L.pixelStorei(L.UNPACK_SKIP_ROWS,rt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,je);let Zt=z.isDataArrayTexture||z.isData3DTexture,vi=Y.isDataArrayTexture||Y.isData3DTexture;if(z.isDepthTexture){let yi=we.get(z),Bn=we.get(Y),$n=we.get(yi.__renderTarget),yd=we.get(Bn.__renderTarget);Me.bindFramebuffer(L.READ_FRAMEBUFFER,$n.__webglFramebuffer),Me.bindFramebuffer(L.DRAW_FRAMEBUFFER,yd.__webglFramebuffer);for(let Yr=0;Yr<Ne;Yr++)Zt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,we.get(z).__webglTexture,Z,je+Yr),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,we.get(Y).__webglTexture,ye,$t+Yr)),L.blitFramebuffer(et,rt,Le,Oe,vt,zt,Le,Oe,L.DEPTH_BUFFER_BIT,L.NEAREST);Me.bindFramebuffer(L.READ_FRAMEBUFFER,null),Me.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(Z!==0||z.isRenderTargetTexture||we.has(z)){let yi=we.get(z),Bn=we.get(Y);Me.bindFramebuffer(L.READ_FRAMEBUFFER,Z_),Me.bindFramebuffer(L.DRAW_FRAMEBUFFER,K_);for(let $n=0;$n<Ne;$n++)Zt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,yi.__webglTexture,Z,je+$n):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,yi.__webglTexture,Z),vi?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Bn.__webglTexture,ye,$t+$n):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Bn.__webglTexture,ye),Z!==0?L.blitFramebuffer(et,rt,Le,Oe,vt,zt,Le,Oe,L.COLOR_BUFFER_BIT,L.NEAREST):vi?L.copyTexSubImage3D(jt,ye,vt,zt,$t+$n,et,rt,Le,Oe):L.copyTexSubImage2D(jt,ye,vt,zt,et,rt,Le,Oe);Me.bindFramebuffer(L.READ_FRAMEBUFFER,null),Me.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else vi?z.isDataTexture||z.isData3DTexture?L.texSubImage3D(jt,ye,vt,zt,$t,Le,Oe,Ne,Ut,Ke,Vt.data):Y.isCompressedArrayTexture?L.compressedTexSubImage3D(jt,ye,vt,zt,$t,Le,Oe,Ne,Ut,Vt.data):L.texSubImage3D(jt,ye,vt,zt,$t,Le,Oe,Ne,Ut,Ke,Vt):z.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ye,vt,zt,Le,Oe,Ut,Ke,Vt.data):z.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ye,vt,zt,Vt.width,Vt.height,Ut,Vt.data):L.texSubImage2D(L.TEXTURE_2D,ye,vt,zt,Le,Oe,Ut,Ke,Vt);L.pixelStorei(L.UNPACK_ROW_LENGTH,Et),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ri),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ga),L.pixelStorei(L.UNPACK_SKIP_ROWS,ai),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ml),ye===0&&Y.generateMipmaps&&L.generateMipmap(jt),Me.unbindTexture()},this.initRenderTarget=function(z){we.get(z).__webglFramebuffer===void 0&&Ie.setupRenderTarget(z)},this.initTexture=function(z){z.isCubeTexture?Ie.setTextureCube(z,0):z.isData3DTexture?Ie.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?Ie.setTexture2DArray(z,0):Ie.setTexture2D(z,0),Me.unbindTexture()},this.resetState=function(){A=0,b=0,E=null,Me.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=wt._getDrawingBufferColorSpace(e),n.unpackColorSpace=wt._getUnpackColorSpace()}};var ie=q,$=(t,e,n)=>Math.max(e,Math.min(t,n)),Sr=(t,e)=>(t%e+e)%e,Vs=(t,e,n,i)=>t+(e-t)*(1-Math.exp(-n*i)),bi=Math.PI*2,at=480,ef=(t,e=0,n=0,i=0)=>t.p.clone().addScaledVector(t.r,e).addScaledVector(t.u,n).addScaledVector(t.f,i);var Cn=17,ei=16,cc=74,tP=[0,ei,2*ei],us={inner:186,outer:300},Hs=us.inner-cc,wn={x0:-84,x1:-30,near:212,far:274},da=24,zx=[],pa=0,Dx=0;var lc=[],Fp=[],ti=(t,e,n)=>{for(let i=0;i<t;i++)[e,n]=[-n,e];return[e,n]};function Op(t,e,n,i,s,r,a,o){let l=-s,c=i,u=cc,f={id:t,dx:i,dz:s,nx:l,nz:c,span:u,low:Math.min(r,a),high:Math.max(r,a),...o,s:(d,x)=>(d-e)*i+(x-n)*s,w:(d,x)=>(d-e)*l+(x-n)*c,point:(d,x=0,_=0)=>new ie(e+i*d+l*x,_,n+s*d+c*x),heightAt:d=>{let x=$(d/u,0,1);return r+(a-r)*x*x*(3-2*x)}},p=f.point(0),h=f.point(u),g=Math.abs(l)*Cn,v=Math.abs(c)*Cn,m={road:f,code:"RAMP",h:r,end:a,axis:"d",a:0,b:u,solid:!0,x0:Math.min(p.x,h.x)-g,x1:Math.max(p.x,h.x)+g,z0:Math.min(p.z,h.z)-v,z1:Math.max(p.z,h.z)+v,contains(d,x){if(d<this.x0-1e-4||d>this.x1+1e-4||x<this.z0-1e-4||x>this.z1+1e-4)return!1;let _=f.s(d,x);return _>=-1e-5&&_<=u+1e-5&&Math.abs(f.w(d,x))<=Cn+1e-5},height:(d,x)=>f.heightAt(f.s(d,x)),up(d,x){let _=$(f.s(d,x)/u,0,1),y=(r-a)*6*_*(1-_)/u;return new ie(i*y,1,s*y).normalize()},separation(d,x,_){let y=f.w(d,x),M=Math.sign(y);return Math.abs(y)>Cn?[l*M,c*M,Cn-M*f.w(_.x,_.z)]:[0,0,0]},point(d,x,_=0){let y=f.point(x,d);return y.y=f.heightAt(x)+_,y}};return f.parts=[m],f}var bo=w(["\u5317","\u4E1C","\u5357","\u897F"],["N","E","S","W"]);for(let t=0;t<4;t++){let e=(s,r,a,o,l)=>{let[c,u]=ti(t,s,r),[f,p]=ti(t,0,1),h=Op(lc.length+1,c,u,f,p,a,o,{side:t,...l});Fp.push(...h.parts),lc.push(h)},{inner:n,outer:i}=us;for(let s of[-110,110])e(s,-i-cc,0,ei,{kind:"climb",label:w("\u767B\u53F0\u5761 ","Lift ")+bo[t],sign:w("\u767B\u53F0\u5761   /   ","LIFT   /   ")+bo[t]+(s<0?"1":"2")});e(0,-n,ei,2*ei,{kind:"bridge",label:w("\u738B\u5EA7\u5F15\u6865 ","Crown ")+bo[t],sign:w("\u738B\u5EA7   /   ","CROWN   /   ")+bo[t]}),e(60,-n,ei,0,{kind:"drop",label:w("\u5185\u5EAD\u5761 ","Court ")+bo[t],sign:w("\u5185\u5EAD   /   ","COURT   /   ")+bo[t]})}function Bp(t){return t.flatMap(e=>[1,-1].map(n=>{let i=n===1?0:e.span,s=e.point(i),r=e.heightAt(i);return{road:e,dir:n,x:s.x,z:s.z,y:r,fx:n*e.dx,fz:n*e.dz,up:r===e.low}}))}var Tr=Bp(lc);var Co={cover:w("\u63A9\u62A4\u6211","Cover Me"),guide:w("\u6307\u6325\u6211","Guide Me"),ignore:w("\u5FFD\u7565\u6211","Ignore Me")};function hs(t){let e=t.me,n=e.target;return t.squadMode!=="guide"||!e.alive||!n?.alive||t.over?null:e.squad.some(i=>i!==e&&i.alive&&i.target===n)?n:null}function uc(t,e){let n=u=>Math.hypot(u.x-t.x,u.z-t.z),i=e.y-t.y,s=e,r="";if(Math.abs(i)>8&&!e.air&&!t.air)if(r=i>0?w("\u4E0A\u5761","Ramp up"):w("\u4E0B\u5C42","Ramp down"),t.deck.road){let u=t.deck.road,f=(t.layout?.mouths??Tr).find(p=>p.road===u&&p.up===i<0);s={x:f.x-f.fx*16,z:f.z-f.fz*16}}else{let u=1/0;for(let f of t.layout?.mouths??Tr){if(f.up!==i>0||Math.abs(f.y-t.y)>1)continue;let p=n(f)+Math.hypot(f.x-e.x,f.z-e.z)*.6;p<u&&(s=f,u=p)}s===e?r=w("\u98DE\u964D","Dive"):n(s)<14&&(s={x:s.x+s.fx*30,z:s.z+s.fz*30})}let a=s.x-t.x,o=s.z-t.z,l=Math.atan2(a*Math.cos(t.yaw)+o*Math.sin(t.yaw),a*Math.sin(t.yaw)-o*Math.cos(t.yaw));return{direction:Math.abs(l)<.22?w("\u2191 \u76F4\u884C","\u2191 Straight"):Math.abs(l)>2.45?l<0?w("\u21B6 \u5DE6\u6389\u5934","\u21B6 U-turn left"):w("\u21B7 \u53F3\u6389\u5934","\u21B7 U-turn right"):l<0?w("\u2196 \u5DE6\u8F6C","\u2196 Turn left"):w("\u2197 \u53F3\u8F6C","\u2197 Turn right"),angle:l,cue:r,steer:Math.abs(l)<.22?0:Math.sign(l),metres:Math.round(n(e))}}var bt=140,St=at-bt,mt=8,tf=20,Ar=Math.PI*bt/2,Un=2*St+Ar,sn=4*Un,ma=Math.PI*mt/2;function He(t,e){let n=Math.abs(t)-St,i=Math.abs(e)-St;return bt-(n<=0||i<=0?Math.max(n,i):Math.sqrt(n*n+i*i))}function Rn(t,e){if(Math.abs(t)>St&&Math.abs(e)>St){let n=Math.atan2(t-Math.sign(t)*St,Math.sign(e)*St-e),i=n<0?n+Math.PI*2:n,s=Math.floor(i*2/Math.PI)%4;return s*Un+2*St+(i-s*Math.PI/2)*bt}return Math.abs(t)>Math.abs(e)?t>0?Un+St+e:3*Un+St-e:e>0?2*Un+St-t:St+t}function Tt(t){let e=Sr(t,sn),n=Math.floor(e/Un),i=e-n*Un,s=i>=2*St,r=Math.PI/2*n,a=Math.sin(r),o=Math.cos(r),l=r+(s?(i-2*St)/bt:0),c=-Math.sin(l),u=Math.cos(l),f=s?St:i-St;return{x:f*o+St*a-c*bt,z:f*a-St*o-u*bt,dx:c,dz:u,bend:s,q:n}}function Vp(t){let e=$(t/mt,0,Math.PI/2),n=Math.sin(e),i=Math.cos(e);return{inset:mt*(1-n),y:mt*(1-i)+Math.max(t-ma,0),s:n,c:i}}function Nx(t,e,n=0){let i=Tt(t),s=Vp(e);return new ie(i.x+(s.inset+n*s.s)*i.dx,s.y+n*s.c,i.z+(s.inset+n*s.s)*i.dz)}function Ro(t){let e=$(mt-t,0,mt);return mt-Math.sqrt(Math.max(0,mt*mt-e*e))}function Ux(t,e){let n=He(t.x,t.z);if(n>=e)return;let i=Tt(Rn(t.x,t.z));t.x+=i.dx*(e-n),t.z+=i.dz*(e-n)}var oP=[at-mt-15,70-St,.34];function ga(t){let e=t|0;return()=>(e=Math.imul(e,1664525)+1013904223|0,(e>>>0)/4294967296)}var ji=[w("\u8F66\u961F\u6218","Team Battle"),w("\u5355\u8F66\u7A81\u56F4","Breakout"),w("\u81EA\u7531\u751F\u5B58","Free-for-All")],Fx=["#ff521e","#19eaff","#f141a9","#a77bff"],Ox=[w("\u4F60","YOU"),"NOVA","KITE","ONYX","FENN","YUKI","RAI","VALE","ARC","LUX","ECHO","LYNX","SOL","IVY","RUNE","ZEN"],Ci=["#ff521e","#29f6ff","#d080ff","#eaff41","#ff428e","#538bff","#ffbf27","#25fd91","#a1b5ff","#ff8080","#4ef2c6","#fe85df","#ffe07a","#7dffb0","#b88cff","#ff9b5c"];function Bx(t,e){let n=ga(e*43367+45);if(t===1){let i=n()<.5?1:-1,s=(n()<.5?1:-1)*(74+n()*36),r=[[-146*i,s,i*Math.PI/2]],a=[];for(let o of[-145,-95,-48,0,48,95,145])for(let l of[-135,-88,-43,0,43,88,135])Math.abs(o)<20&&Math.abs(l)>122||Math.hypot(o+146*i,l-s)<57||a.push([o,l]);for(;r.length<5;){let o=Math.floor(n()*a.length),[l,c]=a.splice(o,1)[0],u=Math.atan2(-78*i-l,c-s);Math.abs(l)>136&&Math.abs(c)===43&&(u=-Math.sign(l)*Math.PI/2),r.push([l,c,u])}return r}return[[-146,90,1.571],[-146,43,1.571],[-146,2,1.571],[-146,128,1.31],[146,89,-1.571],[146,43,-1.571],[146,4,-1.571],[146,-43,-1.571],[-90,-145,Math.PI],[-44,-145,Math.PI],[0,-149,Math.PI],[68,-145,Math.PI]]}var Vx=(t,e)=>t===1?+(e>0):t>=2?e:Math.floor(e/4);var Io=[];function rf(t,e,n,i,s,r,a=!0,o=Io){let l={code:t,x0:e,x1:n,z0:i,z1:s,h:r,end:r,axis:"",solid:a,contains(c,u){return c>=e-1e-5&&c<=n+1e-5&&u>=i-1e-5&&u<=s+1e-5},height:()=>r,up:()=>new ie(0,1,0)};return o.push(l),l}var Xx=rf("BASE",-at,at,-at,at,0,!1);function nf(t,e,n,i,s,r,a){let o=ti(e,n,s),l=ti(e,i,r),c=rf(t,Math.min(o[0],l[0]),Math.max(o[0],l[0]),Math.min(o[1],l[1]),Math.max(o[1],l[1]),a);return c.side=e,c}function qx(t,e,[n,i,s,r],[a,o,l,c],u){return[nf(t,e,n,a,s,r,u),nf(t,e,o,i,s,r,u),nf(t,e,a,o,s,l,u),nf(t,e,a,o,c,r,u)]}var EA=[];for(let t=0;t<4;t++){let{inner:e,outer:n}=us,i=t%2===0?n:e;EA.push(...qx("TERRACE",t,[-i,i,-n,-e],[wn.x0,wn.x1,-wn.far,-wn.near],ei))}var mP=qx("CROWN",0,[-Hs,Hs,-Hs,Hs],[-da,da,-da,da],2*ei);Io.push(...Fp);var af=[],of=[],Gp=[],Wp=[];rf("BASE",-at,at,-at,at,-ei,!1,af);var Xp=rf("STREET",-at,at,-at,at,0,!0,af);Xp.cuts=of;Xp.contains=(t,e)=>Math.abs(t)<=at&&Math.abs(e)<=at&&!of.some(n=>t>n.x0&&t<n.x1&&e>n.z0&&e<n.z1);Xp.separation=(t,e,n)=>{let i=of.find(s=>t>s.x0&&t<s.x1&&e>s.z0&&e<s.z1);return i?n.x<=i.x0?[1,0,i.x0-n.x]:n.x>=i.x1?[-1,0,n.x-i.x1]:n.z<=i.z0?[0,1,i.z0-n.z]:n.z>=i.z1?[0,-1,n.z-i.z1]:[0,0,0]:[0,0,0]};for(let t=0;t<4;t++){let e=(n,i,s,r,a=!1)=>{let[o,l]=ti(t,n,i),[c,u]=t%2?[r,s]:[s,r];of.push({x0:o-c,x1:o+c,z0:l-u,z1:l+u,shaft:a}),Wp.push([o,l])};e(-42,-168,26,28,!0);for(let[n,i,s]of[[94,-257,0],[-240,-250,1]]){e(n,i,s?115:Cn,s?Cn:115);for(let a of[-1,1]){let[o,l]=ti(t,n,i),[c,u]=ti(t,s?a:0,s?0:a),f=Gp.length+1,p=String(f).padStart(2,"0"),h=Op(f,o+c*115,l+u*115,-c,-u,0,-ei,{side:t,kind:"tunnel",label:w("\u901A\u9053 ","Link ")+p,sign:w("\u5730\u9762  /  ","OUT  /  ")+p});Gp.push(h),af.push(...h.parts);let g=h.point(cc+10);Wp.push([g.x,g.z])}}}var bA=[[0,0],...[0,1,2,3].map(t=>ti(t,(wn.x0+wn.x1)/2,-(wn.near+wn.far)/2))];function CA(t){let n=Math.ceil(2*at/32),i=r=>Math.floor((r+at)/32),s=Array.from({length:n*n},()=>[]);for(let r of t){let a=Math.max(0,i(r.x0-2.001)),o=Math.min(n-1,i(r.x1+2.001)),l=Math.max(0,i(r.z0-2.001)),c=Math.min(n-1,i(r.z1+2.001));for(let u=a;u<=o;u++)for(let f=l;f<=c;f++)s[u+n*f].push(r)}return(r,a)=>{let o=i(r),l=i(a);return o>=0&&o<n&&l>=0&&l<n?s[o+n*l]:t}}function Hp(t,e,n,i,s=[],r=lc.filter(a=>i.includes(a.parts[0]))){let a=i[0].h;return[t,{id:t,name:e,description:n,depths:i,nearby:CA(i),skyways:r,mouths:Bp(r),cuts:i.find(o=>o.cuts)?.cuts??[],base:a,drops:s,top:(Math.max(...i.map(o=>Math.max(o.h,o.end)))-a)/ei}]}var Xn=new Map([Hp(1,w("\u6DF1\u7A7A\u67A2\u7EBD","Deep Space Nexus"),w("\u4E09\u5C42 \xB7 16 \u6761\u5761\u9053\uFF0C\u7A7F\u8FC7\u5929\u4E95\u98DE\u964D\u622A\u51FB","3 levels \xB7 16 ramps and five drop shafts"),Io,bA),Hp(2,w("\u6C89\u57CE\u96A7\u9053","Sunken City"),w("\u5730\u9762\u4E0E\u5730\u4E0B \xB7 16 \u6761\u53CC\u5411\u5761\u9053\uFF0C4 \u5904\u7AD6\u4E95\u53EF\u98DE\u964D\u622A\u51FB","Street and below \xB7 16 two-way ramps and four drop shafts"),af,Wp,Gp),Hp(3,w("\u6781\u591C\u5E73\u539F","Polar Night"),w("\u5355\u5C42 \xB7 \u6CA1\u6709\u5761\u9053\uFF0C\u9760\u5149\u5899\u548C\u5916\u5708\u8D34\u58C1\u7A81\u56F4","Flat arena \xB7 Dodge trails and ride the rim"),[Xx])]);function lf(t,e,n,i=Io){let s=null,r=-1/0;for(let a of i){if(t<a.x0-1e-4||t>a.x1+1e-4||e<a.z0-1e-4||e>a.z1+1e-4||!a.contains(t,e))continue;let o=a.height(t,e);o<=n+1e-5&&o>r&&(s=a,r=o)}return s||i[0]||Xx}var Yx=Math.PI/2,sf=(t,e,n)=>{let[i,s]=ti(t,e,n);return[i,s,Yx+t*Math.PI/2,0]},Hx=[0,1,2,3].flatMap(t=>[sf(t,-220,-418),sf(t,170,-418),sf(t,-100,-60)]);function Gx(t){return[0,1,2,3].map(e=>{let[n,i]=ti(t,-e*3,-418+(e-1.5)*12);return[n,i,Yx+t*Math.PI/2,0]})}function Wx(t,e){for(let n=t.length-1;n>0;n--){let i=Math.floor(e()*(n+1));[t[n],t[i]]=[t[i],t[n]]}return t}function jx(t,e,n=!1){let i=ga(e*43367+45),s=Wx([0,1,2,3],i);if(t===0)return s.flatMap(Gx);if(t===1&&!n){let a=sf(Math.floor(i()*4),-100,-60),o=s.map(l=>{let[c,u]=ti(l,-70+Math.floor(i()*101),-230-Math.floor(i()*66));return[c,u,Math.atan2(a[0]-c,u-a[1]),0]});return[a,...o]}let r=Wx(Hx.map(a=>[...a]),i);if(t===1){let a=s[0],o=Hx.filter((l,c)=>Math.floor(c/3)!==a);return[[...o[Math.floor(i()*o.length)]],...Gx(a)]}return r}var{sign:RA,sin:cf,cos:uf,atan2:qp,max:hf,sqrt:Zx}=Math,Yp=40;function Kx(t){let e=t.bank,n=Tt(e.s),i=Vp(e.l);e.dx=n.dx,e.dz=n.dz,e.tx=n.dz*e.dir,e.tz=-n.dx*e.dir,e.bend=n.bend,e.roll=i.s,e.up=i.c,e.inset=i.inset;let s=Zx(hf(0,t.speed*t.speed-e.climb*e.climb));e.vx=s*e.tx-n.dx*i.c*e.climb,e.vz=s*e.tz-n.dz*i.c*e.climb,t.x=n.x+n.dx*i.inset,t.z=n.z+n.dz*i.inset,t.y=i.y,t.yaw=qp(e.vx,-e.vz),t.vy=i.s*e.climb,t.vh=0,t.h=t.y,t.top=hf(t.top,t.y)}function Jx(t,e){if(t.air||t.y>.5||t.y<-.01||t.bankLock>0||t.deck.axis||t.speed<Yp)return!1;let n=He(t.x,t.z);if(n>mt||n<-.01)return!1;let i=Rn(t.x,t.z),s=Tt(i),r=cf(t.yaw),a=-uf(t.yaw),o=-(s.dx*r+s.dz*a);if(o<.012||o>.82)return!1;let l=RA(r*s.dz-a*s.dx)||1;return t.bank={s:i,l:mt*Math.asin($((mt-n)/mt,0,1)),dir:l,age:0,climb:$(t.speed*o,5.5,26),travel:0},t.turn=0,t.lean*=.5,Kx(t),t.i||e(w("\u8D34\u58C1\u75BE\u884C","Wall ride"),"pass"),!0}function $x(t){let e=t.bank;return new ie(e.dx*e.roll,e.up,e.dz*e.roll)}function jp(t,e,n){if(t.bank)return;let i=He(t.x,t.z);if(i>mt)return;let s=Ro(t.y)+.24;if(i>s)return;let r=Tt(Rn(t.x,t.z)),a=cf(t.yaw),o=-uf(t.yaw),l=-(r.dx*a+r.dz*o);if(i<-.01||l>.82){n(t,null,w("\u6B63\u649E\u5916\u5899","Hit the outer wall"));return}let c=s-i+.05;t.x+=r.dx*c,t.z+=r.dz*c,l>0&&(t.yaw=qp(a+r.dx*(l+.17),-o-r.dz*(l+.17)),t.turn*=.16,t.cool<=0&&(t.impact=.22,t.cool=.2,t.spark=new ie(t.x,t.y+.24,t.z),t.impactDir=new ie(r.dx,0,r.dz),e(t.i?"":w("\u6CBF\u5899\u6ED1\u5F00","Glanced off the wall"),"graze",t)))}function Qx(t,e,n,i){let s=t.bank,r=-(n.steer||0)*s.dir,a=n.jump&&t.energy>=.32&&t.jumpLock<=0,o=s.age>.19&&r<-.55;if(a||o||t.speed<34){a&&(t.energy-=.32,t.jumpLock=6,t.takeoff={time:t.clock,x:t.x,y:t.y,z:t.z,dive:!0});let p=a?.7:o?.59:.41;return t.yaw=qp(s.tx*uf(p)+s.dx*cf(p),-s.tz*uf(p)-s.dz*cf(p)),t.x+=s.dx*.34,t.z+=s.dz*.34,t.vy=a?10:$(t.vy,-7,4),t.releaseTilt=s.dir*Math.asin(s.roll),t.releaseTime=0,t.air=!0,t.bank=null,t.bankLock=.6,t.turn=0,t.i||i(a?w("\u8E6C\u58C1\u8DC3\u51FA","Wall jump"):w("\u8131\u79BB\u5899\u9762","Off the wall"),a?"pad":"land"),!1}s.age+=e;let l=$((t.speed-36)/9,0,1),c=ma+1.6+7.6*hf(0,r)+$((t.speed-45)*.13,0,1.55),u=$((c-s.l)*2.5,-11,15.3);s.climb=Vs(s.climb,l*u-(1-l)*8,5,e),s.l=$(s.l+s.climb*e,0,ma+tf-mt-2.3);let f=e*Zx(hf(0,t.speed*t.speed-s.climb*s.climb));return s.s=Sr(s.s+f*s.dir*(s.bend?bt/(bt-s.inset):1),sn),s.travel+=f,Kx(t),s.l<=0&&s.climb<0&&(t.bank=null,t.bankLock=.36,t.turn=0,t.vy=0),!0}var{abs:ko,min:iv,max:Po,sin:ev,cos:tv,sqrt:hc}=Math,nv=[[1.24,.586,.56,.214,.58],[-1.22,.655,.635,.248,.647],[.89,1.08,.56,.391,.32],[-1.31,1.34,.57,.34,.19],[-.55,.76,.58,.5,.5],[.23,.86,.54,.52,.57],[-.36,1.44,.55,.36,.33],[.4,1.76,.36,.285,.299]];function Lo(t){let e=t.parts??(t.parts=nv.map(()=>({}))),n=$(t.vh*.016,-.19,.22),i=t.lean+(t.sway||0),s=tv(i),r=ev(i),a=tv(n),o=ev(n);for(let l=0;l<e.length;l++){let c=nv[l],u=e[l],f=c[1]*s,p=c[0]*a-f*o,h=a*f+c[0]*o+.095*(1-s)-(t.landing||0)*.05,g=c[1]*r;if(u.x=t.x+p*t.f.x+h*t.u.x+g*t.r.x,u.y=t.y+p*t.f.y+h*t.u.y+g*t.r.y,u.z=t.z+p*t.f.z+h*t.u.z+g*t.r.z,u.f=c[2],u.r=c[3],u.h=c[4],t.bank||t.air&&t.releaseTilt){let v=1-t.u.y**2;u.h=hc(c[4]**2*(1-v)+c[3]**2*v),u.r=hc(c[3]**2*(1-v)+c[4]**2*v)}}return e}function fc(t,e,n,i,s,r){let a=Po(s-t.y,t.y-r,0),o=e.air?.065:.012;if(a>=t.h-o)return 0;let l=ko(e.f.x*n+e.f.z*i),c=hc(Po(0,t.r*t.r+(t.f*t.f-t.r*t.r)*l*l));return Po(0,(c+.03)*hc(1-(a/t.h)**2)-o)}function Zp(t,e,n){t.rollRate=$((t.rollRate||0)+e*n*10,-13,13),t.stress=$((t.stress||0)+n,0,1.5),t.impact=Po(t.impact,iv(1,n*.94))}function sv(t,e){t.stress=Po(0,(t.stress||0)-e*.63),t.sway=t.sway||0,t.rollRate=((t.rollRate||0)-e*t.sway*132)*Math.exp(-e*5.9),t.sway=$(t.sway+e*t.rollRate,-.85,.85)}function rv(t,e,n,i,s,r){if(ko(t.y-e.y)>2.38||ko(t.x-e.x)>4.4||ko(t.z-e.z)>4.4)return;let a=Lo(t),o=Lo(e),l=0,c=0,u=0,f=0,p=0,h=0;for(let d of a)for(let x of o){let _=d.x-x.x,y=d.z-x.z,M=ko(d.y-x.y),A=d.h+x.h-.06;if(M>=A||_*_+y*y>1.75)continue;let b=Math.hypot(_,y),E=b?_/b:1,T=b?y/b:0,S=(fc(d,t,E,T,d.y,d.y)+fc(x,e,E,T,x.y,x.y))*hc(1-(M/A)**2)-b;S>l&&(l=S,c=E,u=T,f=(d.x+x.x)*.5,p=(d.y+x.y)*.5,h=(d.z+x.z)*.5)}if(!l)return;let g=Po(0,(e.f.x*e.speed-t.f.x*t.speed)*c+(e.f.z*e.speed-t.f.z*t.speed)*u),v=new ie(f,p,h),m=g*.58;for(let[d,x,_]of[[t,1,e],[e,-1,t]]){let y=c*d.r.x+u*d.r.z;d.bank||(d.x+=x*c*(l+.018)*.5,d.z+=x*u*(l+.018)*.5);let M=d.f.x*d.speed+c*x*m,A=d.f.z*d.speed+u*x*m,b=Math.atan2(M*d.r.x+A*d.r.z,M*d.f.x+A*d.f.z);if(d.bank||(d.yaw+=$(b,-.38,.38)),d.speed=$(Math.hypot(M,A),s,iv(r,d.speed+3)),g<2.5||d.bodyLock>0)continue;d.bodyLock=.2;let E=g*(.0125+.012*ko(y))*(d.air?1.12:1);Zp(d,Math.sign(x*y)||x,E),d.spark=v.clone(),d.impactDir=new ie(c*x,0,u*x),d.stress>=1?(d.fall={side:Math.sign(y*x)||x,point:v.clone()},i(d,_,w("\u8F66\u8EAB\u91CD\u649E \xB7 \u5931\u8861\u6454\u8F66","Heavy hit \xB7 Lost balance"))):n(d.i?"":E>.53?w("\u5931\u8861\u3000\xB7\u3000\u7A33\u4F4F\u65B9\u5411","Unsteady \xB7 Ease off steering"):w("\u8F66\u8EAB\u78B0\u649E","Collision"),"bump",d)}}function on(t){let e=Math.max(.14,.34-t.jumpLock*.088);return t.boost?t.energy>e:!(t.clock<t.boostAfter)&&t.energy>=e+.17}function Gs(t,e,n,i,s){let r=e?25:n?57:i?45:36,a=e?11.5:n?4.7:i?3.2:2.4;return Math.max(25,r+(Math.max(25,t)-r)*Math.exp(-a*s))}function ln(t,e,n){if(e)return .69;let i=n>0?.43*Math.max(0,1-n/.32):0;return Math.max(1.72,2.42+(45-t)*.048)+i}var Fn=[],ft=3.25,IA=6,Qt=7;function Zi(t,e,n,i,s,r,a="",o=r){let l=n-e,c=s-i,u=(h,g)=>a==="x"?(h-e)/l:a==="z"?(g-i)/c:0;function f(h,g){let v=$(u(h,g),0,1);return r+(o-r)*v*v*(3-2*v)}let p={code:t,x0:e,x1:n,z0:i,z1:s,h:r,end:o,axis:a,height:f,sample:u,contains:(h,g)=>h>=e-1e-5&&h<=n+1e-5&&g>=i-1e-5&&g<=s+1e-5,up(h,g){let v=$(u(h,g),0,1),m=6*v*(1-v)*(r-o);return new ie(a==="x"?m/l:0,1,a==="z"?m/c:0).normalize()}};return Fn.push(p),p}var dc=Zi("BASE",-156,156,-156,156,0);for(let t of[-43,43])Zi("LINK",-90,90,t-16,t+16,13),Zi("R1",-135,-90,t-16,t+16,0,"x",13),Zi("R1",90,135,t-16,t+16,13,"x",0);Zi("WEST",-90,-58,-27,27,13);Zi("EAST",58,90,-27,27,13);Zi("R2",-58,-20,-14,14,13,"x",26);Zi("R2",20,58,-14,14,26,"x",13);Zi("CROWN",-20,20,-76,76,26);Zi("R3",-20,20,76,138,26,"z",0);Zi("R3",-20,20,-138,-76,0,"z",26);function kA(t,e,n){let i=dc,s=0;for(let r=1;r<Fn.length;r++){let a=Fn[r];if(!a.contains(t,e))continue;let o=a.height(t,e);o>s&&o<=n&&(i=a,s=o)}return i}var cv=t=>t<6.5?0:t<19.5?1:2;function Jp(t,e,n){for(let i of Fn){if(!i.axis||!i.contains(t,e))continue;let s=i.height(t,e)-n;if(s>.6&&s<3.36)return i}return null}function uv(t,e=[0,150,0,0]){let[n,i,s,r=0]=e;Object.assign(t,{x:n,z:i,yaw:s,y:r,deck:dc,air:!1,vy:0,slide:0,landing:0,distance:0,grind:0,jumpLock:0,stun:0,brakeTime:0,stress:0,sway:0,rollRate:0,bank:null,bankLock:0,releaseTilt:0,releaseTime:0,bodyLock:0,decision:0,top:0,plan:null,climbs:0}),Ws(t)}function Ws(t){let e=t.bank?$x(t):t.air?new ie(0,1,0):t.deck.up(t.x,t.z);t.p.set(t.x,t.y,t.z),t.u.copy(e);let n=Math.sin(t.yaw),i=-Math.cos(t.yaw);if(t.bank?t.f.set(t.bank.vx,t.vy,t.bank.vz).normalize():t.f.set(n,-(e.x*n+e.z*i)/e.y,i).normalize(),t.air&&t.releaseTilt){let s=$(t.releaseTime/.34,0,1);t.u.applyAxisAngle(t.f,t.releaseTilt*(1-s*s*(3-2*s)))}t.r.crossVectors(t.f,t.u).normalize()}function Jt(t,e,n,i){return t.district?lf(e,n,i,zo(t,e,n)):kA(e,n,i)}function PA(t){return t.district?t.layout?.depths??Io:Fn}function zo(t,e,n){return t.district&&t.layout?.nearby?t.layout.nearby(e,n):PA(t)}function $p(t,e,n,i){let s=1/0;for(let r of zo(t,e,n)){if(r.solid===!1||r===dc||Math.max(r.end,r.h)<=i+.57||!r.contains(e,n))continue;let a=r.height(e,n);a>i+.57&&(s=Math.min(s,a-1.15))}return s}function LA(t,e,n,i){let s=t.deck,r=t.y,a=Jt(t,t.x,t.z,r+(t.air?.015:.56)),o=a.height(t.x,t.z);!t.air&&o<r-.58&&(t.air=!0,t.vy=$(t.vy,-7,8)),t.air&&(t.vy-=26*e,t.y+=t.vy*e);for(let l of zo(t,t.x,t.z)){if(l===dc||!l.contains(t.x,t.z))continue;let c=l.height(t.x,t.z),u=l.contains(t.p.x,t.p.z),f=u?l.height(t.p.x,t.p.z):c;if((u&&r>=f-.005||!u&&t.vy<=0&&r>=c-.18)&&c>=t.y&&c>=o&&t.air&&(a=l,o=c,t.vy=Math.min(t.vy,0)),l.solid===!1||l===a&&!t.air)continue;let p=c-3.36;if(r<=f-3.36+.005&&t.y>p&&c>o+.57&&t.air)t.y=Math.max(o,p),t.vy=-Math.abs(t.vy)*.21,t.impact=.34,t.spark=new ie(t.x,c-1.15,t.z),t.cool<=0&&(t.cool=.2,n(t.i?"":w("\u89E6\u78B0\u6865\u5E95","Hit the underside"),"ceiling",t));else if(c>t.y+(t.air?.015:.56)&&t.y>p+.002&&c>o+.56){if(u&&t.air&&r>=f-.005)continue;if(t.air&&t.vy<=0&&!u){t.x=t.p.x,t.z=t.p.z,t.speed*=.97,t.impact=.34,t.spark=new ie(t.x,t.y,t.z),t.cool<=0&&(t.cool=.2,n(t.i?"":w("\u64E6\u8FC7\u5E73\u53F0\u8FB9\u6CBF","Grazed the deck"),"ceiling",t));continue}if(i){i(t,null,w("\u649E\u4E0A\u6865\u6881\u4FA7\u58C1","Hit the bridge"));return}}}t.air&&t.y<=o+.001&&t.vy<=0&&(t.landing=$(-t.vy/26,0,1),t.air=!1,t.vy=0,t.i||n("","land")),t.air||(t.y=o,t.vy=(o-r)/e,t.deck=a,s!==t.deck&&t.deck.axis&&t.climbs++),t.top=Math.max(t.top,t.y),t.h=t.air?Math.max(0,t.y-o):0,t.vh=t.air?t.vy:0}var Ii=(t,e)=>Math.floor(t/7)+256*Math.floor(e/7);function ff(t,e){let n=t.trail;for(;n.length&&(e-n[0].age>Qt||n.length>870);)n.shift();!t.alive&&t.flare&&e-t.deadAt>.43&&(t.flare=null)}function zA(t,e,n){let i=t.trail,s=t.p.clone();s.addScaledVector(t.f,-1.62),s.cap=$($p(t,s.x,s.z,s.y)-s.y-.04,0,ft),(t.bank||t.air&&t.releaseTilt)&&(s.normal=t.u.clone()),s.age=e,s.d=t.distance;let r=i.length<2||i[i.length-2].distanceToSquared(s)>1.21;if(r?i.push(s):i[i.length-1]=s,ff(t,e),i.length<2||!n)return;let a=i[i.length-2];if(r){a.rider=t;let o=a.normal||s.normal?8:5.8;for(let l=Math.floor((a.x-o)/7);l<=Math.floor((a.x+o)/7);l++)for(let c=Math.floor((a.z-o)/7);c<=Math.floor((a.z+o)/7);c++){let u=l+256*c,f=n.get(u);f||(f=[],n.set(u,f)),f.push(a)}}a.to=s,a.dx=s.x-a.x,a.dz=s.z-a.z,a.inv=1/(a.dx*a.dx+a.dz*a.dz+1e-6)}var Yn=t=>$(.43+t*.16,.43,1);function hv(t){t.alive=!1,t.shine=null,t.near=!1,t.grind=0}var av=new ie(0,1,0),fv=new ie,Qp=new ie,em=new ie,dv=new ie,Ri=new ie,qn=new ie,Kp=new Mi(fv,em,Qp),pv=new Mi(Qp,em,dv);function mv(t,e,n,i){let s=t.normal||av,r=e.normal||av;fv.copy(t).addScaledVector(s,.034),Qp.copy(e).addScaledVector(r,.034),em.copy(t).addScaledVector(s,n),dv.copy(e).addScaledVector(r,i)}function DA(t,e,n,i,s,r,a,o){if(Math.abs(t.y-n.y)>6)return null;mv(n,i,s,r);let l=null;for(let c of a)for(let u of[Kp,pv]){u.closestPointToPoint(c,Ri);let f=qn.subVectors(c,Ri).length();if(f<3.1&&e!==t&&(t.near=!0),f<4.5&&(!t.shine||f<t.shine.d)&&(t.shine={d:f,owner:e,at:Ri.clone()}),f>.8)continue;f>1e-5?qn.multiplyScalar(1/f):(u.getNormal(qn),qn.dot(t.f)>0&&qn.negate());let{x:p,y:h,z:g}=qn,v=Math.hypot(p,g),m=v>1e-5?fc(c,t,p/v,g/v,c.y,c.y):0,d=Math.hypot(m*v,h*(c.h-(t.air?.065:.012)))-f;if(d<=o)continue;let x=-qn.dot(t.f)-(t.air?h*t.vy/Math.max(1,t.speed):0);o=d,l={owner:e,y:n.y,impactY:Ri.y,age:n.age,nx:p,ny:h,nz:g,into:x,x:Ri.x,z:Ri.z,depth:o}}return l}function pc(t,e,n,i,s,r){if(!t.alive)return;let a=Lo(t),o=Math.sin(t.yaw),l=-Math.cos(t.yaw),c=e?.trail,u=null,f=0;for(let y=r?r.length:c.length-1;y>0;y--){let M=r?r[y-1]:c[y-1],A=r?M.to:c[y];if(r&&(e=M.rider,c=e.trail,!c.length||M.age<c[0].age||t.previewTime&&t.previewTime-M.age>Qt)||(e===t||e===t.simulation)&&t.distance-M.d<5.4||Math.abs(t.x-M.x)>(M.normal||A.normal?7.9:5.6)||Math.abs(t.z-M.z)>(M.normal||A.normal?7.9:5.6))continue;let b=A.x-M.x,E=A.z-M.z,T=b*b+E*E;if(T<1e-7)continue;let S=Math.sqrt(T),I=c[c.length-1].d,N=Math.min(M.cap??ft,ft*Yn(I-M.d)),D=Math.min(A.cap??ft,ft*Yn(I-A.d));if(M.normal||A.normal){let F=DA(t,e,M,A,N,D,a,f);F&&(f=F.depth,u=F);continue}for(let F of a){let U=F.x-M.x,k=F.z-M.z,C=$((U*b+k*E)/T,0,1),O=U-C*b,V=k-C*E,W=M.y+(A.y-M.y)*C+.034,Q=M.y+(A.y-M.y)*C+N+(D-N)*C;if(F.y-F.h>=Q||F.y+F.h<=W||Q<W+.04)continue;let re=Math.sqrt(O*O+V*V);if(re<3.1&&e!==t&&(t.near=!0),re<4.5&&(!t.shine||re<t.shine.d)&&(t.shine={d:re,owner:e,at:new ie(M.x+b*C,(Q+W)*.5,M.z+E*C)}),re>.8)continue;let he=-E/S,pe=b/S;he*O+pe*V<0&&(he=-he,pe=-pe),(C===0&&M===c[0]||C===1&&A===c[c.length-1])&&re>.001&&Math.abs(o*he+l*pe)>.535&&(he=O/re,pe=V/re);let X=fc(F,t,he,pe,W,Q)-re;if(X<=f)continue;let ee=-(o*he+l*pe);f=X,u={owner:e,y:W-.034,impactY:$(F.y,W,Q),age:M.age+(A.age-M.age)*C,nx:he,nz:pe,into:ee,x:M.x+b*C,z:M.z+E*C}}}if(!u)return;e=u.owner;let{nx:p,nz:h,into:g,x:v,z:m,impactY:d}=u;if(g>.535&&g*t.speed>7.5)return gv(t,u,s);t.spark=new ie(v,d,m),t.impactDir=new ie(p,u.ny||0,h),t.simulation||(e.flare={at:t.spark.clone(),remaining:.44,power:.9});let _=Math.max(0,g)*1.09;_>0&&(t.bank||(t.yaw=Math.atan2(o+p*_,-l-h*_)),t.turn*=.24,t.speed=Math.max(25,t.speed*Math.sqrt(Math.max(0,1-g*g))*.996)),t.bank||(t.x+=p*(f+.032),t.z+=h*(f+.032)),t.grind=.22,t.near=!0,t.cool<=0&&(t.cool=.093,g>.09&&Zp(t,Math.sign(p*t.r.x+h*t.r.z)||1,Math.min(.18,g*.36)),i(t.i?"":w("\u4FA7\u64E6  \xB7  \u6ED1\u79BB","Glanced off"),"graze",t)),Ws(t)}function gv(t,e,n){let{owner:i,x:s,impactY:r,z:a,nx:o,ny:l,nz:c}=e;t.spark=new ie(s,r,a),t.impactDir=new ie(o,l||0,c),t.simulation||(i.flare={at:t.spark.clone(),remaining:.44,power:2.45}),t.strike={...e,owner:i.i},t.impact=1,n(t,i)}var Er=new ho,ov=new ie;function NA(t,e){let n=t.wallStart;if(!n||!e)return null;ov.copy(t.p).addScaledVector(t.u,.85),Er.origin.copy(n),Er.direction.subVectors(ov,n);let i=Er.direction.length();if(!i)return null;Er.direction.multiplyScalar(1/i);let s=i,r=null;for(let a of e){let o=a.rider,l=o.trail,c=a.to;if(!l.length||a.age<l[0].age||t.previewTime&&t.previewTime-a.age>Qt||(o===t||o===t.simulation)&&t.distance-a.d<5.4)continue;let u=i+(a.normal||c.normal?ft:0);if(Math.abs(a.x-n.x)>u+Math.abs(a.dx)||Math.abs(a.z-n.z)>u+Math.abs(a.dz)||Math.abs(a.y-n.y)>i+ft+Math.abs(c.y-a.y))continue;let f=l.at(-1).d,p=Math.min(a.cap??ft,ft*Yn(f-a.d)),h=Math.min(c.cap??ft,ft*Yn(f-c.d));if(!(Math.max(p,h)<.074)){mv(a,c,p,h);for(let g of[Kp,pv]){if(!Er.intersectTriangle(g.a,g.b,g.c,!1,Ri))continue;let v=n.distanceTo(Ri);if(v>s)continue;let m=g.getBarycoord(Ri,qn);if(!m)continue;let d=g===Kp?m.z:1-m.y;p+(h-p)*d<.074||(g.getNormal(qn),qn.dot(Er.direction)>0&&qn.negate(),s=v,r={owner:o,x:Ri.x,z:Ri.z,impactY:Ri.y,y:a.y+(c.y-a.y)*d,age:a.age+(c.age-a.age)*d,nx:qn.x,ny:qn.y,nz:qn.z,into:-qn.dot(Er.direction)})}}}return r}function xv(t,e,n=0){if(t.bank)return;let i,s=!1;for(let r of zo(t,t.x,t.z))if(!(r===dc||r.solid===!1||!t.air&&(t.deck===r||r.road&&t.deck.road===r.road))&&!(Math.max(r.end,r.h)<t.y+.57||Math.min(r.end,r.h)>t.y+3.89)&&!(t.x<r.x0-2||t.x>r.x1+2||t.z<r.z0-2||t.z>r.z1+2)){i??(i=Lo(t));for(let a of i){if(!r.contains(a.x,a.z))continue;let o=r.height(a.x,a.z),l=a.y+a.h-(o-1.15);if(o<=t.y+.57||l<.001)continue;let c=0,u=0,f=0;if(r.separation?[c,u,f]=r.separation(t.x,t.z,a):t.x<r.x0?(c=-1,f=a.x-r.x0):t.x>r.x1?(c=1,f=r.x1-a.x):t.z<r.z0?(u=-1,f=a.z-r.z0):t.z>r.z1&&(u=1,f=r.z1-a.z),!c&&!u)if(t.air&&l<t.h&&l<.58)t.y-=l+.008,t.vy=Math.min(t.vy,-.4),t.h=Math.max(0,t.h-l-.008);else{let h=r.up(a.x,a.z),g=Math.hypot(h.x,h.z);if(g<.01)continue;c=-h.x/g,u=-h.z/g,f=Math.min(.55,l*h.y/g)}t.cool<=0&&(t.cool=.16,t.spark=new ie(a.x,o-1.15,a.z),t.impactDir=new ie(c,c||u?0:-1,u),t.impact=.22,e(t.i?"":w("\u6865\u6CBF\u64E6\u78B0","Grazed the bridge"),"ceiling",t));let p=t.f.x*c+t.f.z*u;if(p<0){let h=Math.atan2(t.f.x-p*c*1.04,-t.f.z+p*u*1.04);t.yaw+=$(Math.atan2(Math.sin(h-t.yaw),Math.cos(h-t.yaw)),-.34,.34),t.turn*=.45}t.x+=c*(f+.074),t.z+=u*(f+.074),Ws(t),Lo(t),s=!0}}s&&n<3&&xv(t,e,n+1)}function tm(t,e,n,i,s){Ws(t);let r=e.grid.get(Ii(t.x,t.z));if(r&&pc(t,null,n,i,s,r),!t.alive)return;if(Ws(t),xv(t,i),t.district&&!t.bank&&He(t.x,t.z)<=mt){if(jp(t,i,s),!t.alive)return;Ws(t)}let a=NA(t,e.grid.get(Ii(t.x,t.z)));a&&(t.p.set(a.x,a.impactY,a.z).addScaledVector(t.u,-.85),t.p.addScaledVector(Er.direction,-.001),t.x=t.p.x,t.y=t.p.y,t.z=t.p.z,gv(t,a,s))}function vv(t,e,n,i){for(let s of t.bikes){if(!s.alive){ff(s,t.time);continue}s.near=!1,s.shine=null;for(let r of t.bikes)s.alive&&r.alive&&s.i<r.i&&rv(s,r,n,i,25,57);s.alive&&(tm(s,t,e,n,i),s.alive&&zA(s,t.time,t.grid))}}function qs(t,e,n,i,s){if(t.cool=Math.max(0,t.cool-e),t.bodyLock=Math.max(0,t.bodyLock-e),t.bankLock=Math.max(0,t.bankLock-e),t.releaseTilt&&(!t.air||(t.releaseTime+=e)>=.34)&&(t.releaseTilt=0),sv(t,e),t.flare&&(t.flare.remaining-=e)<=0&&(t.flare=null),t.grind=Math.max(0,t.grind-e),t.landing=Math.max(0,t.landing-e*3),t.impact=Math.max(0,t.impact-2.8*e),t.jumpLock=Math.max(0,t.jumpLock-e),t.braking=!!n.brake,n.jump&&!t.bank&&!t.air&&t.jumpLock===0&&t.energy>=.32){t.jumpLock=IA,t.energy-=.32;let l=t.y>=(t.layout?.base??0)+7&&!t.deck.axis&&Jt(t,t.x+t.f.x*5,t.z+t.f.z*5,t.y+.1).height(t.x+t.f.x*5,t.z+t.f.z*5)<t.y-5;t.vy=l?3.4:15.8,t.takeoff={time:t.clock,x:t.x,y:t.y,z:t.z,dive:l},t.air=!0,t.i||i(l?w("\u98DE\u964D","Dive"):w("\u8DC3\u5347","Jump"),"pad")}t.boost=!t.braking&&n.boost&&t.energy>(t.boost?0:.14),t.energy=$(t.energy+e*(t.boost?-.34:.088),0,1);let r=n.steer||0;if(t.turn=Vs(t.turn,r,t.turn*r<0?15:10,e),t.brakeTime=t.braking?t.brakeTime+e:0,t.speed=Gs(t.speed,t.braking,t.boost,n.gas,e),t.bank&&Qx(t,e,n,i)){t.roll+=e*t.speed,t.distance+=e*t.speed,t.lean=Vs(t.lean,0,12,e),Ws(t);return}let a=ln(t.speed,t.air,t.brakeTime);t.yaw+=e*(t.turn*a+t.sway*1.16),t.lean=Vs(t.lean,t.turn*(t.air?.29:.81),9,e);let o=e*t.speed*(t.air?1:Math.sqrt(Math.max(.52,1-t.f.y**2)));if(t.x+=Math.sin(t.yaw)*o,t.z-=Math.cos(t.yaw)*o,t.roll+=e*t.speed,t.distance+=e*t.speed,Jx(t,i)){Ws(t);return}if(LA(t,e,i,s),!!t.alive&&(jp(t,i,s),!!t.alive&&(Ws(t),!t.district&&!t.air&&Jp(t.x,t.z,t.y)))){s(t,null,w("\u649E\u4E0A\u5761\u9053\u4FA7\u58C1","Hit the ramp"));return}}var{abs:br,sin:gc,cos:Cr,hypot:UA,max:xc,min:FA}=Math,_v=t=>!t.bank&&!t.air&&!t.deck.axis&&!t.deck.road,fs=(t,e)=>UA(t.x-e.x,t.z-e.z),vc=(t,e)=>(e.x-t.x)*gc(t.yaw)-(e.z-t.z)*Cr(t.yaw),Mv=(t,e)=>(e.x-t.x)*Cr(t.yaw)+(e.z-t.z)*gc(t.yaw);function mc(t,e,n,i,s=e){let r=Math.ceil(fs(s,n)/5);for(let a=1;a<=r;a++){let o=s.x+(n.x-s.x)*a/r,l=s.z+(n.z-s.z)*a/r,c=Jt(e,o,l,e.y+.6);if(c.axis||br(c.height(o,l)-e.y)>.6||$p(e,o,l,e.y)<e.y+3||i(t,e,o,l,e.y)<7)return!1}return!0}function wv(t,e,n){return(t.autopilot||e!==t.me)&&_v(e)&&br(e.y-n.y)<1&&!e.shortcut&&!(e.climb?.lined&&t.time-e.climb.seen<.25)&&!(e.escapeUntil>t.time)&&!(e.yieldUntil>t.time)}function Sv(t,e,n,i,s=!1){let r=!1,a=0;for(let o of e){if(o===n||br(o.y-i.y)>=7||o.bank||o.deck.axis)continue;let l=fs(o,i);l>=145||(a++,(s||l<45||l<95&&vc(o,i)>0&&Cr(o.yaw-i.yaw)>.35)&&(r=!0))}return r&&(t.mode!==1||a>=2)}function OA(t,e,n,i){if(br(n.turn)>.38||n.braking)return;let s=n.yaw+n.turn*ln(n.speed,!1,0)*.2,r=gc(s),a=-Cr(s),o=$(n.speed,36,57),l=e.filter(f=>!wv(t,f,n)||!Sv(t,e,f,n)?!1:fs(f,n)>=38||n.speed<41&&on(f)&&Cr(n.yaw-f.yaw)>.84&&br(Mv(n,f))>7);if(!l.length)return;let c=1/0,u;for(let f of[1.15,1.65,2.15,2.75,3.35]){let p={x:n.x+o*f*r,z:n.z+o*f*a,y:n.y};if(He(p.x,p.z)<34||!mc(t,n,p,i))break;for(let h of l){let g=(h.x-p.x)*-a+(h.z-p.z)*r,v=Math.sign(g)||(h.i%2?1:-1),m={x:p.x-v*a*24-r*9,z:p.z+v*r*24-a*9},d=fs(h,m);if(d<9||He(m.x,m.z)<20)continue;let x=vc(h,m)/d;if(x<-.55)continue;let _=d+26,y=.36*(1-x),M=on(h)?FA(55,45+xc(0,h.energy-.34)*30/f):45,A=_/M+y,b=f-A;if(b<.24||_/30+y<f-.85)continue;let E=br(b-.55)+.3*y+f*.1+xc(0,20-br(g))*.012;E>=c||!mc(t,h,m,i)||!mc(t,h,p,i,m)||(c=E,u={bike:h,trap:{gate:p,entry:m,heading:s,side:v,until:t.time+f+.8}})}}return u}function BA(t,e,n,i,s){if(!wv(t,e,n)||e.target!==n||t.time>i.until)return!1;if(i.exit)return t.time<i.finish;let{gate:r,heading:a}=i,o=vc(n,r);return o>5&&Cr(n.yaw-a)>.84&&br(Mv(n,r))<12+o*.16&&fs(e,r)/57<o/xc(25,n.speed)+.12&&mc(t,n,r,s)&&mc(t,e,i.cross?r:i.entry,s)}function Tv(t,e,n,i){if(e.length<3||!_v(n))return;let s=e.find(v=>v.role==="ambush"&&v.task?.trap),r=s?.task.trap;if(!r||!r.cross&&!Sv(t,e,s,n,!0)||!BA(t,s,n,r,i)){if(e.filter(m=>fs(m,n)<38).length>=2&&e.some(m=>vc(n,m)>5&&fs(m,n)<40)||e.some(m=>m.task?.phase==="dropCut"||m.task?.phase==="leap"))return;let v=OA(t,e,n,i);if(!v)return;s=v.bike,r=v.trap}let{gate:a,entry:o,side:l,heading:c}=r,u=fs(s,a),f=vc(n,a)/xc(25,n.speed);!r.cross&&(fs(s,o)<16||u<30||f<.96)&&(r.cross=!0),r.cross&&!r.exit&&(l*((s.x-a.x)*Cr(c)+(s.z-a.z)*gc(c))<3&&u<15||u<5)&&(r.exit=[s.x+32*gc(s.yaw),s.z-32*Cr(s.yaw)],r.finish=t.time+.35);let p=r.cross?"spring":"post",h=r.exit||(r.cross?[a.x,a.z]:[o.x,o.z]),g=(r.cross?u:fs(s,o)+26)/xc(.1,f-.44);return(s.task?.trap!==r||s.task.phase!==p||r.exit&&s.task.goal!==h)&&(s.decision=0,s.cut=s.counter=s.climb=s.mistake=null),s.target=n,s.role="ambush",s.task={role:s.role,phase:p,goal:h,trap:r,active:!0,boost:g>46,coast:!r.cross&&g<42,slow:!r.cross&&g<32&&s.speed>34},s}var{abs:Ze,sin:ni,cos:jn,hypot:js,min:Rr,max:Pi,sign:ds}=Math,qe=(t,e)=>(e.x-t.x)*ni(t.yaw)-(e.z-t.z)*jn(t.yaw),$e=(t,e)=>(e.x-t.x)*jn(t.yaw)+(e.z-t.z)*ni(t.yaw),We=(t,e)=>js(e.x-t.x,e.z-t.z)+Ze(t.y-e.y)*2,mn=(t,e,n)=>[t.x+ni(t.yaw)*e+jn(t.yaw)*n,t.z-jn(t.yaw)*e+ni(t.yaw)*n],_t=t=>$(t.speed,25,57),Sn=t=>!t.air&&!t.bank&&t.energy>=.32&&t.jumpLock<=0,Ir=26,Ev=15.8,bv=2*Ev/Ir;function ki(t,e,n=0){let i=t.turn*ln(_t(t),t.air,t.brakeTime)*Rr(e*.5,.22),s=_t(t)*e;return mn(t,jn(i)*s,ni(i)*s+n)}function VA(t){let e=bv;for(let n=0;n<3;n++){let[i,s]=ki(t,e),r=Jt(t,i,s,t.y+.1).height(i,s);e=(t.vy+Math.sqrt(Pi(0,t.vy**2+2*Ir*(t.y-r))))/Ir}return $(e,0,2.4)}function HA(t,e,n,i){let s=e.target,r=p=>Rr(...n.map(h=>We(h,p))),a=r(s),l=i.filter(p=>p!==s).map(p=>{let h=r(p),g=n.some(v=>v.task&&v.target===p);return{o:p,distance:h,cost:h+(p.team===s.team?0:12)-(g?25:0)}}).sort((p,h)=>p.cost-h.cost).filter(p=>p.cost<155||i.length===2&&a>100),c=l[0],u=n.length;return c?a<60&&c.distance>105&&We(s,c.o)>110?[[s,u]]:u===2?[[s,1],[c.o,1]]:u===3?[[s,2],[c.o,1]]:l[1]?.cost<105?[[s,2],[c.o,1],[l[1].o,1]]:c.cost>85||!Sn(s)&&!s.air&&Sn(c.o)?[[s,3],[c.o,1]]:[[s,2],[c.o,2]]:[[s,u]]}function GA(t,e,n,i,s){if(e===1)return["mark"];if(e===2)return i?["press","drop"]:t.air?["press","catch"]:n.every(a=>qe(t,a)<-8)?["left","right"]:["press","cross"];if(e===4&&s)return["press","seal","drop",t.air||Sn(t)?"catch":"reserve"];let r=["press","cross",t.air||Sn(t)?"catch":"seal"];return i&&(e===4||t.air||Sn(t))&&(r[2]="drop"),e===4&&r.push(i&&(Sn(t)||t.air)?"catch":r[2]==="seal"?"reserve":"seal"),r}function WA(t,{role:e,o:n,laneSign:i,preferred:s}){let r=qe(n,t),a=$e(n,t),o={mark:15,press:-3,cross:27,catch:55,seal:18,reserve:62,drop:35,left:10,right:10}[e],l=e==="left"?-6:e==="right"?6:0,c=js(r-o,a-l)+Ze(n.y-t.y)*2;if(i){let u=jn(n.yaw-t.yaw),f=r+.5*(_t(t)*u-_t(n));c=js(f,a-i*4)+Ze(n.y-t.y)*3+24*(1-u)+(a*i<-1.5?46:0),s===t&&(c-=120)}else e==="press"&&(c+=18*(1-jn(n.yaw-t.yaw))+Ze(a)*.45);return(e==="cross"||e==="catch")&&(c+=Pi(0,6-r)*.72+Ze(Ze(a)-14)*.3,c+=Pi(0,-qe(t,n)-o)*.2,e==="catch"&&!Sn(t)&&!t.air&&(c+=10),e==="cross"&&t.air&&(c+=35)),e==="drop"&&(c+=s===t?-170:t.y>n.y+7||t.air&&t.takeoff?.dive?-100:85),(t.bank||t.deck.axis)&&(c+=e==="press"||e==="cross"?24:0),t.target===n&&(c-=12,t.role===e&&(c-=t.task?.until>t.clock?75:i?5:15)),c}function XA(t,e){if(t.bank||t.deck.axis)return;let n=[];for(let r of e){if(r.bank||r.deck.axis||Ze(r.y-t.y)>5.5)continue;let a=qe(t,r),o=$e(t,r),l=r.target===t&&r.task?.laneSign;if(a<-47||a>(l?15:9)||Ze(o)>31||jn(r.yaw-t.yaw)<(l?.5:.73))continue;let c=l&&r.air&&r.task.phase==="vault",u=c||Ze(o)<.8?l:ds(o);if(!u)continue;let f=js(a,o)-(r.role==="press"&&r.target===t?9:0);n.push({b:r,lane:u,u:a,w:o,rank:f,switching:c})}n.sort((r,a)=>r.rank-a.rank);let i=n.find(r=>!r.switching&&r.u>-24&&Ze(r.w)<19);if(!i)return;let s=n.find(r=>r.lane!==i.lane);if(!s&&!t.air&&Ze(t.turn)<.16&&Ze(i.w)<8&&He(t.x,t.z)>66&&(s=n.find(({b:r,u:a,w:o})=>r!==i.b&&Sn(r)&&r.energy>.62&&Ze(r.y-t.y)<1&&a<Rr(i.u-8,-7)&&a>-21&&Ze(o)>4&&Ze(o)<10&&Ze(ni(r.yaw-t.yaw))<.22&&o*ni(r.yaw-t.yaw)<.35)),s)return{a:i,partner:s}}function qA(t,e,n){if(!n||n.bank)return;for(let c=n.trail.length-1;c>0;c--){let u=n.trail[c],f=n.trail[c-1];if(t.time-u.age>.72)break;let p=$e(e,u),h=$e(e,f);if(p*h>0||Ze(p-h)<.46*js(u.x-f.x,u.z-f.z)||p===h)continue;let g=p/(p-h),v=qe(e,u)*(1-g)+qe(e,f)*g,m=u.y*(1-g)+f.y*g;if(v>2&&v<35&&Ze(e.y-m)<2.6)return v/_t(e)}let i=n.yaw-e.yaw,s=ni(i)*_t(n);if(Ze(s)<_t(n)*.46)return;let r=-$e(e,n)/s;if(r<-.16||r>1.05)return;let o=(qe(e,n)+jn(i)*_t(n)*r)/_t(e);if(o<.09||o>1.5||r>o-.065)return;let l=n.air?n.y+n.vy*r-.5*Ir*r*r:n.y;if(!(l-e.y>2.6||l-e.y<-ft))return o}function YA(t,e){if(t.bank||t.air||e.bank||e.deck.axis||e.y-t.y<1||Ze(t.turn)>.55)return;let[n,i]=mn(e,4.85,0);if(!e.air&&Jt(e,n,i,e.y+.1).height(n,i)>e.y-5)return;let s=e.air?e.vy:Sn(e)?3.4:0,r=(s+Math.sqrt(s*s+2*Ir*(e.y-t.y)))/Ir,a=$e(t,e);if(r<.09||r>1.85||Ze(a)<4)return;let o=1/0,l;for(let c of[.28,.43,.58]){let[u,f]=ki(t,r+c);if(He(u,f)<18||Ze(Jt(e,u,f,e.y+.1).height(u,f)-t.y)>1.5)continue;let p=u-e.x,h=f-e.z,g=js(p,h),v=(g+1.62)/r;if(v<27||v>57||Ze(a)<g*.55)continue;let m=(e.f.x*p+e.f.z*h)/g;if(m<jn(Rr(.45,r*.32)))continue;let d=Ze(v-_t(e))+(1-m)*80;d<o&&(o=d,l={goal:[u+p*12/g,f+h*12/g],v,jump:!e.air&&Sn(e)})}return l}function jA(t,e){if(t.bank||e.bank||t.air||e.air||e.deck.axis||Ze(e.y-t.y)>2)return;let n=qe(t,e),i=$e(t,e),s=e.yaw-t.yaw;if(n<-12||n>78||Ze(i)<9||Ze(i)>52||ni(s)*ds(i)>-.16)return;let r=Math.acos(jn(s));if(r<.65)return;let a=ln(_t(e),!1,e.brakeTime),o=_t(e)/a,l=o*(1-jn(s))+_t(e)*.075*Ze(ni(s)),c=n+o*Ze(ni(s))-_t(t)*(r/a+.075);if(!(c<-15||c>12||Ze(Ze(i)-l-5)>8))return ki(t,(n+o*Ze(ni(s))+18)/_t(t),ds(i)*5)}function ZA(t,e,n,i,s){let r=qe(e,t),a=$e(e,t),o=r+.3*(_t(t)*jn(e.yaw-t.yaw)-_t(e)),l=$(12+Ze(a)*.38,13,22),c=s?12:$(4.1+Ze(e.turn)*1.6+Pi(0,-r-6)*.18,4.1,8);if(n.laneSign=i,a*i<-1.5&&!s){n.phase="vault",n.goal=mn(e,r+26,i*6),n.jump=Sn(t),n.boost=t.air&&r<-8;return}n.phase=s?"peel":i<0?"pincerLeft":"pincerRight",n.goal=ki(e,$((r+l)/_t(e),.12,.8),c*i);let u=(s?-8:n.role==="press"?-1.6:2.4)-o;n.boost=!s&&(u>3.5||e.boost&&u>-.5),n.coast=u<-.8,n.slow=u<-5&&t.speed>e.speed-3}function KA(t,e){let n=e.map(o=>t.map(l=>WA(l,o))),i=1/0,s,r=[];function a(o,l,c){if(o===e.length){c<i&&(i=c,s=r.slice());return}for(let u=0;u<t.length;u++)l&1<<u||(r[o]=t[u],a(o+1,l|1<<u,c+n[o][u]))}return a(0,0,0),s}function im(t,e,n,i,s,r){let a=e.target===n&&e.role===i.role&&e.task;if(a?.until>t.time&&a.phase===r&&jn(a.heading-n.yaw)>.8){Object.assign(i,{goal:a.goal,until:a.until,heading:a.heading,phase:r,meet:a.meet});return}let o=$e(n,e),[l,c]=ki(n,s),u=js(l-e.x,c-e.z),f=$(14/Pi(u,1),.2,2);i.goal=[l+(l-e.x)*f,c+(c-e.z)*f],i.phase=r,i.meet=t.time+s,i.boost=u>_t(e)*(s-.18),u<26&&Ze(o)>3&&s>.15&&(i.until=t.time+$(u/_t(e)+.13,.24,.65),i.heading=n.yaw)}function Av(t,e,n,i){let s=VA(n);if(Sn(e)&&!e.deck.axis&&Ze(e.y-n.y)<6&&s>.48)for(let r=.36;r<Rr(s,.96);r+=.05){let[a,o]=ki(n,r),l=a-e.x,c=o-e.z,u=js(l,c),f=u/_t(e);if(f<.16||f>r-.09||f>.78||He(a,o)<24||(l*e.f.x+c*e.f.z)/u<.965||Ze(ni(e.yaw-n.yaw))<.43)continue;let h=n.y+n.vy*r-.5*Ir*r*r,g=e.y+Ev*f-.5*Ir*f*f;if(!(h<e.y+ft||g>h+.9||g+ft<h+.35)){im(t,e,n,i,r,"leap"),i.jump=!0,i.boost=!1;return}}if(e.air&&e.task?.phase==="leap"&&e.target===n&&e.task.meet>t.time){i.phase="leap",i.goal=e.task.goal,i.meet=e.task.meet;return}im(t,e,n,i,Pi(.18,s),"landing")}function nm(t,e,n,i){if(n.length>=2&&e.air){let g=n.find(v=>v.role==="catch");if(g){let v=m=>{let d={role:"catch"};return Av(t,m,e,d),!m.bank&&d.phase==="leap"&&We(m,e)<145&&He(...d.goal)>12};if(!v(g.b)){let m=n.find(d=>(d.role==="press"||d.role==="seal")&&v(d.b));m&&([g.b,m.b]=[m.b,g.b])}}}let s=g=>n.find(v=>v.role===g)?.b,r=s("catch")||s("drop"),a=s("press"),l=(a&&a.role==="press"&&a.target===e&&Ze($e(e,a))<1.6?a.task?.wing:ds(a&&$e(e,a)))||1,c=s("cross")||s("drop"),u=(i||n.length>=3)&&!e.air?qA(t,e,i||c):void 0,f=n.length>=3&&n.some(({b:g})=>We(e,g)<20&&jn(e.yaw-g.yaw)>.8),p=r&&We(r,e)<110&&qe(e,r)>10,h=.7;if(c){let g=qe(e,c),v=$e(e,c);h=$(Pi(g/_t(e),Ze(v)/_t(c)+.28),.25,1.65),c.target===e&&c.task?.phase==="cut"&&c.task.until>t.time&&(h=Pi(.08,c.task.meet-t.time))}for(let{b:g,role:v,rescue:m,laneSign:d,preferred:x,lowCut:_}of n){let y=g.target===e&&g.role===v&&g.task,M=qe(e,g),A=$e(e,g),b=We(g,e),E={role:v,phase:"approach",wing:l,boost:!1,coast:!1,slow:!1},T=f&&(v==="press"||v==="seal")&&jA(e,g);if(v==="break")E.phase="escape",E.helper=m.helper.i,E.goal=m.exit,E.boost=!0;else if(v==="relief")E.phase=m.phase,E.protect=m.rider.i,E.goal=m.goal,E.boost=M<10&&m.distance>14;else if(_&&g===x)E.phase="dropCut",E.goal=_.goal,E.jump=_.jump,E.boost=_.v>47,E.coast=_.v<39,E.slow=g.speed>_.v+4;else if(d&&g===x)ZA(g,e,E,d,u<.68);else if(T)E.phase="merge",E.goal=T;else if(v==="press")E.phase="shadow",E.goal=ki(e,$((M+14)/_t(e),.2,.68),l*3.8),E.boost=M<-7||e.boost&&M<0,E.coast=M>-2||g.speed>e.speed+4&&M>-6,E.slow=M>1&&g.speed>e.speed-2;else if(v==="cross"||v==="mark"){let S=v==="cross"&&r&&!p&&Sn(e);E.since=y?.since??t.time;let I=S&&t.time-E.since<.55&&M<24,N=ds(A)||-l;if(!I&&(y?.phase==="cut"&&y.until>t.time||M>5&&Ze(A)<65&&M>Ze(A)*.45&&b<95)){let D=v==="cross"?h:$(Pi(M/_t(e),Ze(A)/_t(g)+.23),.25,1.5);im(t,g,e,E,D,"cut")}else E.phase=I?"wait":"overtake",E.goal=ki(e,$((M+40)/_t(e),.6,2),N*(v==="mark"?5:10)),E.boost=M<12,E.coast=I&&M>14}else if(v==="catch")if(e.air)Av(t,g,e,E);else if(u&&n.length===4&&Sn(e)&&Sn(g)&&M>4&&Ze(A)>5){let S=u+.32;E.phase="cover",E.crossing=u,E.goal=ki(e,S,ds(A)*$((Ze(A)-_t(g)*Pi(0,u-.32))*.45,3,14)),E.boost=M<_t(e)*S-16,E.coast=M>_t(e)*S}else{let S=h+bv-.4;E.phase="cover",E.goal=ki(e,S,(ds(A)||-l)*$(10+M-_t(e)*S,8,24)),E.boost=M<_t(e)*S-28,E.coast=M>_t(e)*S-10}else if(v==="seal"||v==="reserve"){let S=v==="reserve";E.phase=S?"backstop":"squeeze",E.goal=ki(e,S?1.55:.65,S?l*12:-l*6),E.boost=M<(S?32:4),E.coast=!S&&M>12}E.active=!!E.goal&&b<145&&!e.bank&&!g.bank&&!g.deck.axis&&(Ze(g.y-e.y)<7||E.phase==="dropCut")&&He(...E.goal)>12,(g.target!==e||g.role!==v||g.task?.phase!==E.phase||g.task?.active!==E.active)&&(g.decision=0,g.counter=null,g.cut=null),g.target=e,g.role=v,g.task=E}}function JA(t,e,n,i){if(t.mode!==0)return;let s=o=>!o.bank&&!o.air&&!o.deck.axis&&!o.deck.road,r=1/0,a;for(let o of n){if(!s(o))continue;let l=o===t.me&&(!t.autopilot||t.mapPilot),c=[],u=[];for(let h of i){if(!s(h)||Ze(h.y-o.y)>2||We(o,h)>38)continue;let g=$e(o,h),v=qe(o,h);v<-4&&qe(h,o)>4&&Ze($e(h,o))<14&&o.f.dot(h.f)>.7&&c.push(h),Ze(v)<15&&Ze(g)>3&&Ze(g)<26&&ni(h.yaw-o.yaw)*ds(g)<-.15&&o.f.dot(h.f)>0&&u.push(h)}let f=u.some(h=>$e(o,h)*$e(o,u[0])<0),p=!Sn(o)||o.stress>.28;if(!(!f&&c.length<2&&!(c.length&&(l||p)&&We(o,c[0])<(l?38:25)))){for(let h of n)if(!(h===o||h===t.me&&!t.autopilot||!s(h)||Ze(h.y-o.y)>2||We(h,o)>75||h.escapeUntil>t.time))for(let g of f?u:c){let v=$e(o,g),m=ds($e(o,h))||ds(v)||1;if(f&&m*v<0)continue;let d=$(We(h,g)/_t(h),.38,.85),[x,_]=ki(g,d+.16),y=Pi(4.5,m*$e(o,{x,z:_})-5),M=Rr(qe(o,{x,z:_}),_t(o)*d-(f?0:7)),A=mn(o,M,m*y),b=mn(o,38,-m*(f?4:13));if(He(...A)<14||He(...b)<14)continue;let E=js(A[0]-h.x,A[1]-h.z),T=qe(h,{x:A[0],z:A[1]})/Pi(E,1);if(E>68||T<-.45)continue;let S=E+(1-T)*18+We(o,g)*.5+(v*m<0?24:0)-(l?120:0)-(p?12:0)-(f||c.length>1?18:0)-(h.task?.protect===o.i&&h.target===g?20:0);S>=r||(r=S,a={rider:o,helper:h,o:g,goal:A,exit:b,distance:E,phase:f?"screen":"rescue"})}}}return a}function Cv(t,e,n,i,s){if(!t.district||n.length<2)return!1;let r=JA(t,e,n,i);if(r){let{rider:p,helper:h,o:g}=r;if(nm(t,g,[{role:"break",b:p,rescue:r},{role:"relief",b:h,rescue:r}]),n=n.filter(v=>v!==p&&v!==h),!n.length)return!0;if(p===t.me&&(!t.autopilot||t.mapPilot)&&i.length>1&&(i=i.filter(v=>v!==g),e.target===g&&(e.target=i.reduce((v,m)=>{let d=x=>Rr(...n.map(_=>We(_,x)));return d(v)<=d(m)?v:m}))),n.length===1)return nm(t,e.target,[{role:"mark",b:n[0]}]),!0}let a=Rr(...n.map(p=>We(p,e.target)));if(!r&&a>(n.some(p=>p.task)?185:155)&&i.length>2)return!1;let o=!r&&!e.runner&&Tv(t,n,e.target,s);o&&(n=n.filter(p=>p!==o));let l=HA(t,e,n,i),c=new Set(n),u=l.flatMap(([p,h])=>{let g=h>1&&n.find(x=>c.has(x)&&(x.y-p.y>7||x.air&&x.task?.phase==="dropCut"&&x.target===p)&&We(x,p)<115&&!x.bank),v;if(h===4){for(let x of n)if(!(x.y-p.y<7&&!(x.air&&x.task?.phase==="dropCut"&&x.target===p))&&!(We(p,x)>=145)&&(v=YA(p,x),v)){g=x;break}}let m=h>=3&&h===n.length&&XA(p,n),d=o&&p===e.target&&h===2&&n.every(x=>Ze(x.y-p.y)<1)?["press",g?"drop":Sn(p)?"catch":"seal"]:o&&p===e.target&&h===3?["press","seal",g?"drop":Sn(p)?"catch":"reserve"]:GA(p,h,n,g,v);return h===3&&m?.partner&&!p.air&&!g&&!o&&d.includes("catch")&&!n.some(x=>qe(p,x)>10&&We(p,x)<85)&&(d[2]="seal"),d.includes("drop")&&c.delete(g),d.map(x=>v&&x==="drop"?{role:x,o:p,preferred:g,lowCut:v}:m&&d.includes("seal")&&x==="press"?{role:x,o:p,laneSign:m.a.lane,preferred:m.a.b}:m?.partner&&x==="seal"?{role:x,o:p,laneSign:-m.a.lane,preferred:m.partner.b}:{role:x,o:p})}),f=KA(n,u);u.forEach((p,h)=>p.b=f[h]);for(let[p]of l)nm(t,p,u.filter(h=>h.o===p),p===e.target?o:null);return!0}var{abs:df,cos:rm,sin:am,max:Rv,min:sm}=Math,en=.05,Iv=21;function Do(t,e=!1){let n=[],i=[t.turn,0,-1,1,-.65,.65].map((s,r)=>({steer:s,primary:r<2}));if(e){i.push({steer:-.4},{steer:.4}),t.air||i.push({steer:-1,delay:5},{steer:1,delay:5}),t.energy>.14&&i.push({steer:0,sprint:!0,primary:!0});let s=Rv(t.jumpLock,(.32-t.energy)/.088,0);!t.air&&s<.86&&i.push({steer:0,launch:s})}for(let{steer:s,sprint:r,launch:a,primary:o,delay:l}of i){let c=t.x,u=t.z,f=t.yaw,p=t.speed,h=t.turn,g=[];g.primary=o,g.jump=a!=null;let v=t.y,m=t.vy,d=t.air;for(let x=1;x<=Iv;x++){a!=null&&!d&&x*en>a&&(m=15.8,d=!0);let _=!d&&df(s)===.65&&x<=4;p=Gs(p,_,r?x*en*.34<t.energy:a==null&&t.boost&&x<10,!0,en);let y=x<=l?t.turn:s;h+=(y-h)*(h*y<0?.53:.39),f+=h*ln(p,d,_?x*en:0)*en;let M=am(f),A=-rm(f);if(c+=M*en*p,u+=A*en*p,d){let b=Jt(t,c,u,v+.02).height(c,u);v+=m*en-13*en*en,m-=26*en,v<=b&&m<0&&(v=b,d=!1)}g.push({x:c+M*1.25,z:u+A*1.25,dx:M,dz:A,height:v})}n.push(g)}return n}function No(t,e,n,i){let s=t.x,r=t.z,a=t.yaw,o=t.turn,l=t.speed,c=s-1.62*am(a),u=r+1.62*rm(a),f=0,p=0;for(let h=0;h<15;h++){let g=e.hook?(h+1)*en>=e.hook&&(h+1)*en<e.hook+.13:e.brake&&h<4;l=Gs(l,g,e.boost,e.gas,en);let v=e.hook?(h+1)*en<e.hook?e.steer:(h+1)*en<2*e.hook+.06?-e.steer:0:h<9?e.steer:0;o+=(v-o)*(o*v<0?.53:.39),a+=o*ln(l,!1,g?(h+1)*en:0)*en;let m=am(a),d=-rm(a);s+=m*en*l,r+=d*en*l;let x=s-1.62*m,_=r-1.62*d;i&&i.line.push({x:s,z:r,ex:x,ez:_,fx:s+1.25*m,fz:r+1.25*d});let y=x-c,M=_-u,A=1/(y*y+M*M);for(let b=0;b<n.length;b++){if(p>>b&1)continue;let E=n[b];for(let T=h+1;T<Iv;T++){let S=E[T],I=S.x-c,N=S.z-u;if(df(I)>4.4||df(N)>4.4)continue;let D=Rv(0,sm(1,(I*y+N*M)*A));if((I-D*y)**2+(N-D*M)**2>1.82)continue;let F=df(m*S.dz-d*S.dx);if(F<(i?.56:.48)||i&&(S.height>t.y+ft*Yn((T-h)*l*en)-.1||S.height<t.y-1.6))continue;let U=(1.31-T*.04)*(b===0?1.7:1)*sm(1,F*1.28)*(T-h<6?1.3:1);f+=U,i&&(i.cover[b]=U*(T-h<=4?1.65:1),(b===0||b===1)&&(i.first=sm(i.first,(T+1)*en))),p|=1<<b;break}}c=x,u=_}return f}var{abs:On,cos:mf,sin:kv,atan2:$A,min:yc,max:Uo,sign:om}=Math;function QA(t,[e,n]){let i=e-t.x,s=n-t.z;return $A(i*mf(t.yaw)+s*kv(t.yaw),i*kv(t.yaw)-s*mf(t.yaw))}function eE(t,e,n){let i=$e(n,t),s=$e(n,e),r=om(i)||-om(s)||(t.i<e.i?-1:1),a=i*s>0&&(On(i)>On(s)||On(i)===On(s)&&t.i>e.i);return r*(a?10:5.6)}function tE(t,e,n){let i=t.task,s=qe(n,t),r=$e(n,t),a=eE(t,e,n);if(s>15||On(r)>50||mf(n.yaw-t.yaw)<.42||t.air||t.deck.axis)return;let o=s+$(15+On(r)*.55,17,40),l=mn(n,o,a+n.turn*$(o*.27,0,9));He(...l)<15||(i.goal=l,i.active=!0,i.boost=s<10&&(s<2||mf(t.yaw-n.yaw)>.86),i.coast=i.slow=!1,i.phase=n.air&&t.role==="catch"?"stageLanding":a<0?"pincerLeft":"pincerRight",i.until=0)}function Pv(t,e){for(let n=0;n<t.length;n++){let i=t[n],s=e[n];if((i.x-s.x)**2+(i.z-s.z)**2<3.2**2)return!0;for(let r=0;r<n;r++)if((i.fx-e[r].ex)**2+(i.fz-e[r].ez)**2<2.1**2||(s.fx-t[r].ex)**2+(s.fz-t[r].ez)**2<2.1**2)return!0}return!1}function Lv(t,e,n,i,s,r){let a=!t.i&&!i.autopilot,o=t.task,l=QA(t,o.goal),c=a?{steer:t.turn,boost:t.boost,brake:t.braking,gas:!0}:{steer:$(l*1.94-t.turn*.16,-1,1),gas:!o.coast,brake:!!o.slow,boost:o.boost&&On(l)<.8&&on(t)},u=i.bikes.filter(h=>h.alive&&h!==t&&h!==e&&On(h.x-t.x)<72&&On(h.z-t.z)<72),f=[];function p(h,g=!1){let v={k:h,line:[],cover:Array(s.length).fill(0),first:1/0,defaultLine:g};No(t,h,s,v);let m=a?{cost:0,at:1/0}:r(t,i,h,u);m.at!==1/0||m.cost>10||(v.cost=m.cost*.38+On(h.steer-c.steer)*.74+On(h.steer-t.turn)*.2+(h.brake?.28:0),f.push(v))}if(p(c,!0),a)return f;for(let h of[-1,-.72,-.4,0,.4,.72,1])p({steer:h,gas:!0,boost:c.boost}),On(h)>.5&&t.speed>33&&t.brakeTime<.14&&!(t.releaseUntil>i.time)&&p({steer:h,gas:!0,brake:!0});return f}function pf(t,e,n,i){if(!t.i&&!e.autopilot)return;let s=t.task;s.phase=i,s.until=0,s.drive=n.k,s.expires=e.time+.105,s.goal=[n.line[8].x,n.line[8].z],t.decision=0,t.counter=null}function nE(t,e,n,i){let s=He(i.x,i.z);if(s>46||i.deck.axis||Math.max(We(e,i),We(n,i))>185)return!1;let r=Tt(Rn(i.x,i.z)),a=i.f.x*r.dz-i.f.z*r.dx;if(!i.bank&&On(a)<.55)return!1;let o=v=>qe(i,v)-.5*He(v.x,v.z)+(v.bank?120:0)-(v.innerUntil>t.time?65:0),l=o(e)<o(n)?e:n;if(l.air||l.bank||l.deck.axis||l.y>1||l.task.jump||!l.i&&!t.autopilot||He(l.x,l.z)>110)return!1;let u=om(a),f=$(28+We(l,i)*.38,34,81),p=Tt(Rn(l.x,l.z)+u*f),h=$(s+20,26,54),g=l.task;return l.innerUntil=t.time+.85,g.goal=[p.x+p.dx*h,p.z+p.dz*h],g.active=!0,g.phase="insideLine",g.coast=g.slow=!1,g.boost=qe(i,l)<5,!0}function iE(t,e,n,i,s){if(e.task.pair=n.task.pair=!0,nE(t,e,n,i)||i.bank||i.deck.axis||e.bank||n.bank||e.deck.axis||n.deck.axis||e.deck.road||n.deck.road||e.role==="drop"||n.role==="drop")return;let r=We(e,i),a=We(n,i);if(yc(r,a)>145||On(e.y-n.y)>4||!i.air&&Uo(On(e.y-i.y),On(n.y-i.y))>2)return;for(let[y,M]of[[e,n],[n,e]])y.task.phase!=="leap"&&We(y,i)<120&&tE(y,M,i);if(e.air||n.air||!e.task.active||!n.task.active||e.task.jump||n.task.jump||yc(r,a)>46||Uo(r,a)>89)return;let o=We(e,n)<35;if(!o&&Uo(qe(i,e),qe(i,n))<3)return;let l=Do(i,!0),c=Lv(e,n,i,t,l,s),u=Lv(n,e,i,t,l,s),f=l.some(y=>y.jump);if(!c.length||!u.length)return;let p=o&&(!c[0].defaultLine||!u[0].defaultLine||Pv(c[0].line,u[0].line)),h=p?-1/0:1.75,g;for(let y of c)for(let M of u){let A=-y.cost-M.cost,b=1/0;for(let T=0;T<l.length;T++){let S=Uo(y.cover[T],M.cover[T]);b=yc(b,S),A+=S*(l[T].primary?1.6:l[T].jump?2:.53)}b>0&&(A+=5+b*4);let E=yc(y.first,M.first);E<1/0&&(A+=f?Uo(0,.59-E)*7:1),f&&Uo(y.first,M.first)<1/0&&(A-=5),!(E===1/0&&!p)&&(A<=h||Pv(y.line,M.line)||(h=A,g=[y,M]))}if(!g)return;let[v,m]=g;if((e.i&&n.i||t.autopilot)&&(e.task.mate=n.i,n.task.mate=e.i),yc(v.first,m.first)===1/0){p&&(pf(e,t,v,v.defaultLine?e.task.phase:"yield"),pf(n,t,m,m.defaultLine?n.task.phase:"yield"));return}let d=v.first<=m.first,x=f?"guardJump":"guardTurn",_=i.air?"landing":"pairCut";pf(e,t,v,d?_:x),pf(n,t,m,d?x:_)}function gf(t,e,n){e=e.filter(i=>i.task&&i.role!=="break"&&i.role!=="relief"&&i.role!=="ambush");for(let i of e){let s=e.filter(r=>r.target===i.target);s.length===2&&s[0]===i&&iE(t,i,s[1],i.target,n)}}var{abs:_c,sign:xf,max:sE}=Math,rE=new Set(["cut","spring","dropCut","pairCut","leap","landing"]);function zv(t,e,n){let i=t.me,s=i.target,r=t.guide?.target===s?t.guide:null,a=V=>We(V,s)+(V.role==="break"?100:0)-(V===r?.mate?28:0),o=e.reduce((V,W)=>a(V)<=a(W)?V:W),l=qe(s,i),c=$e(s,i),u=We(i,s),p=u<60&&_c(c)>3&&l<6?xf(c):r?.mate===o&&r.flank||-xf($e(s,o))||xf(c)||1,h=uc(i,s),g=!h.cue&&_c(s.y-i.y)<7&&!s.bank&&!i.bank&&!i.deck.axis&&!s.deck.axis,v=g&&u<95&&We(o,s)<95&&_c(o.y-i.y)<6;v&&e.length===1&&!o.shortcut&&["mark","hunt","left","right"].includes(o.role)&&(i.task={active:!0,goal:mn(s,18,p*7)},o.task??(o.task={role:o.role,phase:"approach"}),gf(t,[i,o],n),i.task=null);let m=!e.some(V=>V.task?.active&&rE.has(V.task.phase)),d=_c(c)<17&&l>9+_c(c)*.55&&l<38&&Math.cos(i.yaw-s.yaw)>.62&&We(o,s)<55,x=r?.mate===o&&r.until>t.time,_=v&&!i.air&&!s.air&&m&&(x||d&&!(r?.reset>t.time)),y=_?x?r.until:t.time+.48:0,M=_?x?r.lane:-(xf(c)||p)*13:p*8,A=_?l+12:sE(l+18,$(u*.55,20,60)),[b,E]=mn(s,A,M),T=g&&u<145&&He(b,E)>12,S=T?uc(i,{x:b,z:E,y:i.y}):h,I=_&&T?y+.75:r?.reset,N=!T||!v?"join":_?"cut":!m||I>t.time||l>30?"hold":"flank",D=S.angle-i.turn*(i.air?.17:.58),F=Math.abs(D)<.23?0:Math.sign(D),U=!F&&!h.cue&&(N==="flank"?l<13:N==="join"&&u>50)&&on(i),k={steer:F,gas:N!=="hold"||l<0,boost:U},C={mate:o,target:s,flank:p,lane:M,until:T?y:0,reset:I,phase:N,key:k,cue:h.cue,reverse:Math.abs(S.angle)>2.45};if(!i.air&&!i.bank&&!i.deck.axis){let V=t.bikes.filter(Q=>Q.alive&&Q!==i&&We(Q,i)<72),W=n(i,t,k,V);if(W.at<=.64){let Q=[0,-1,1].map(he=>({steer:he,gas:!1}));if(W.wall&&i.jumpLock<=0&&i.energy>=.32&&W.at>=.22){let he={steer:F,gas:!0,jump:!0};N==="join"?Q.push(he):Q.unshift(he)}let re=Q.find(he=>n(i,t,he,V).at===1/0);C.phase=re?"avoid":"danger",C.key=re,C.until=0}}let O=V=>["join","hold","flank"].includes(V);return r?.mate===o&&r.keep>t.time&&O(r.phase)&&O(C.phase)&&!C.cue&&!r.cue&&r.key.steer===C.key.steer?(C.message=r.message,C.keep=r.keep):(C.message=aE(C),C.keep=t.time+.38),C}function aE(t){if(t.message)return t.message;let{phase:e,key:n,cue:i,reverse:s}=t;if(!n)return w("\u5148\u907F\u9669","Find an exit");let r=n.steer<0?"\u2196":n.steer>0?"\u2197":"\u2191";if(e==="avoid")return r+" "+(n.jump?w("\u8DC3\u5899","Vault"):w("\u907F\u8BA9","Dodge"));if(s)return(n.steer<0?"\u21B6 ":"\u21B7 ")+w("\u6389\u5934","Turn back");let a=i||{join:w("\u9760\u8FD1\u76EE\u6807","Close in"),flank:w("\u4FA7\u7FFC\u8DDF\u8FDB","Flank"),hold:w("\u5B88\u4F4F\u4FA7\u8DEF","Hold flank"),cut:w("\u6A2A\u5207\u5C01\u8DEF","Cut across")}[e];return r+" "+a}function Dv(t){let e=t.guide;return e&&!t.mapPilot&&e.target===hs(t)&&e.mate.alive&&e.mate.target===e.target?e.message:""}var oE={regular:.18,elite:.06},lE={regular:.26,elite:.13};function lm(t,e){return e.mode===0&&e.district&&!e.archived&&!e.broadcast&&!e.replay&&e.autopilot===!1&&!e.mapPilot&&!t.simulation&&e.mistakes!==!1&&t.target===e.me&&e.me.alive&&t.team!==e.me.team}function cE(t,e){let n=e.mistakeTrials=(e.mistakeTrials??0)+1;return ga(Math.imul(t.seed,2654435761)^Math.imul(e.i+1,2246822507)^Math.imul(n,3266489909))}function uE(t,e,n){return e==="turn"?{...t,steer:n*.85+t.steer*.15}:{...t,gas:!1,boost:!1}}function Nv(t,e,n,i,s,r){if(!e.district||e.replay||t.simulation||e.mistakes===!1||!t.i&&!e.autopilot)return n;let a=e.time,o=t.target,l=t.mistake?.until>a?t.mistake:null,c=!l&&(a<.8||a<t.nextTrial||a<t.squad.recoverUntil),u=o?.alive&&lm(t,e);if(c&&(!u||t.elite))return n;if(!o?.alive||t.air||t.bank||t.deck.axis||t.deck.road||t.speed<32||n.jump||n.brake||n.hook||n.bend||t.escapeUntil>a||t.regroupUntil>a||t.yieldUntil>a||i.at!==1/0||i.cost>4||He(t.x,t.z)<38||(o.x-t.x)**2+(o.z-t.z)**2>50**2||Math.abs(t.y-o.y)>7||l&&(o.i!==l.target||l.manual&&!u))return l&&(t.mistake=null),n;let f=n.steer-t.turn,p=n;if(u&&!t.elite&&!l&&Math.abs(f)>.25){let d={...n,steer:t.turn+f*.48},x=r(t,e,d,s);x.at===1/0&&x.cost<=4&&(p=d)}if(c)return p;let h=l?.kind??(Math.abs(f)>.43?"turn":"coast"),g=l?.turn??t.turn;if(h==="coast"&&(t.boost||!l&&!n.gas))return p;let v=uE(n,h,g),m=r(t,e,v,s);if(m.at!==1/0||m.cost>4)return l?t.mistake=null:t.nextTrial=a+.2,p;if(!l){let d=cE(e,t),x=u?lE:oE,_=t.elite?x.elite:x.regular;if(t.nextTrial=a+1.6,d()>=_)return p;let y=(h==="turn"?.26:.4)+.12*d();t.mistake={manual:u,kind:h,turn:g,since:a,until:a+y*(t.elite?.72:1),target:o.i},t.nextTrial=a+6,t.squad.recoverUntil=a+1.2}return v}var hi=q,Lt=(t,e,n)=>Math.max(e,Math.min(t,n)),Zs=(t,e)=>(t%e+e)%e,Ks=(t,e,n,i)=>t+(e-t)*(1-Math.exp(-n*i)),Fv=Math.PI*2,Oo=15,kr=156,um=2,hE=new hi(0,1,0),fE=[[0,0,180],[0,0,73],[0,0,-80],[25,3,-170],[117,15,-237],[234,26,-234],[319,34,-164],[336,32,-60],[267,34,8],[143,38,12],[0,34,0],[-132,24,16],[-238,15,104],[-246,6,210],[-174,1,279],[-92,-3,255],[-83,-5,166],[-139,-5,63],[-205,3,-62],[-200,16,-172],[-287,31,-218],[-393,42,-153],[-410,49,-6],[-349,54,149],[-360,59,277],[-305,62,381],[-173,58,427],[-32,44,378],[2,21,293]],vf=new Yl(fE.map(t=>new hi(...t)),!0);vf.arcLengthDivisions=6e3;vf.updateArcLengths();var In=vf.getLength(),Fo=Math.round(In/2),cm=In/Fo,Mc=t=>vf.getPointAt(Zs(t,Fo)/Fo),Uv=Array.from({length:Fo},(t,e)=>{let n=Mc(e),i=Mc(e+1).sub(Mc(e-1)).normalize(),s=i.clone().cross(hE).normalize(),r=Mc(e+5).add(Mc(e-5)).addScaledVector(n,-2).dot(s)/(25*cm*cm),a=Lt(r*17,-.26,.26);return s.applyAxisAngle(i,a),{p:n,f:i,r:s,u:s.clone().cross(i).normalize(),k:r}});function yf(t){let e=Zs(t,In)/cm,n=Math.floor(e)%Fo,i=Uv[n],s=Uv[(n+1)%Fo];return e%=1,{p:i.p.clone().lerp(s.p,e),f:i.f.clone().lerp(s.f,e).normalize(),r:i.r.clone().lerp(s.r,e).normalize(),u:i.u.clone().lerp(s.u,e).normalize(),k:i.k+(s.k-i.k)*e}}var Ov=(t,e=0,n=0,i=0)=>t.p.clone().addScaledVector(t.r,e).addScaledVector(t.u,n).addScaledVector(t.f,i),dE=Array.from({length:15},(t,e)=>({s:64+In*e/15,x:[0,7,-6,-8,5,8,0,-7,7,-5,0,6,-6,5,-4][e],jump:e==3||e==10}));function hm(t){return dE[Zs(Math.round((Zs(t,In)-64)*15/In),15)]}var wc=[],fm=3.25,pE=6,dm=13;function Ki(t,e,n,i,s,r,a="",o=r){let l=n-e,c=s-i,u=(h,g)=>a==="x"?(h-e)/l:a==="z"?(g-i)/c:0;function f(h,g){let v=Lt(u(h,g),0,1);return r+(o-r)*v*v*(3-2*v)}let p={code:t,x0:e,x1:n,z0:i,z1:s,h:r,end:o,axis:a,height:f,sample:u,contains:(h,g)=>h>=e-1e-5&&h<=n+1e-5&&g>=i-1e-5&&g<=s+1e-5,up(h,g){let v=Lt(u(h,g),0,1),m=6*v*(1-v)*(r-o);return new hi(a==="x"?m/l:0,1,a==="z"?m/c:0).normalize()}};return wc.push(p),p}var Bv=Ki("BASE",-kr,kr,-kr,kr,0);for(let t of[-43,43])Ki("LINK",-90,90,t-16,t+16,13),Ki("R1",-135,-90,t-16,t+16,0,"x",13),Ki("R1",90,135,t-16,t+16,13,"x",0);Ki("WEST",-90,-58,-27,27,13);Ki("EAST",58,90,-27,27,13);Ki("R2",-58,-20,-14,14,13,"x",26);Ki("R2",20,58,-14,14,26,"x",13);Ki("CROWN",-20,20,-76,76,26);Ki("R3",-20,20,76,138,26,"z",0);Ki("R3",-20,20,-138,-76,0,"z",26);function Sc(t,e,n){let i=Bv,s=0;for(let r=1;r<wc.length;r++){let a=wc[r];if(!a.contains(t,e))continue;let o=a.height(t,e);o>s&&o<=n&&(i=a,s=o)}return i}function pm(t,e,n){for(let i of wc){if(!i.axis||!i.contains(t,e))continue;let s=i.height(t,e)-n;if(s>.6&&s<3.36)return i}return null}function Vv(t,e=[0,150,0,0]){let[n,i,s,r=0]=e;Object.assign(t,{x:n,z:i,yaw:s,y:r,deck:Bv,air:!1,vy:0,slide:0,landing:0,distance:0,grind:0,jumpLock:0,stun:0,decision:0,top:0,plan:null,climbs:0}),Tc(t)}function Tc(t){let e=t.air?new hi(0,1,0):t.deck.up(t.x,t.z);t.p.set(t.x,t.y,t.z),t.u.copy(e);let n=Math.sin(t.yaw),i=-Math.cos(t.yaw);t.f.set(n,-(e.x*n+e.z*i)/e.y,i).normalize(),t.r.crossVectors(t.f,t.u).normalize()}function mE(t,e,n){let i=t.deck,s=t.y,r=Sc(t.x,t.z,s+(t.air?.015:.56)),a=r.height(t.x,t.z);if(!t.air&&a<s-.58&&(t.air=!0,t.vy=Lt(t.vy,-7,8)),t.air){t.vy-=26*e,t.y+=e*t.vy;for(let o of wc){if(!o.axis||!o.contains(t.x,t.z))continue;let l=o.height(t.x,t.z),c=o.height(t.p.x,t.p.z);l>=t.y&&l>=a&&s>=c-.001&&o.contains(t.p.x,t.p.z)?(r=o,a=l,t.vy=Math.min(t.vy,0)):s<=c-3.36&&l-t.y<3.36&&o.contains(t.p.x,t.p.z)&&(t.y=Math.max(a,l-3.36),t.vy=-Math.abs(t.vy)*.28,t.impact=.18)}t.y<=a+.001&&t.vy<=0&&(t.landing=Lt(-t.vy/26,0,1),t.air=!1,t.vy=0,t.i||n("","land"))}t.air||(t.y=a,t.vy=(a-s)/e,t.deck=r,i!==t.deck&&t.deck.axis&&t.climbs++),t.top=Math.max(t.y,t.top),t.h=t.air?t.y-a:0,t.vh=t.air?t.vy:0}var mm=(t,e)=>Math.floor(t/7)+64*Math.floor(e/7);function Hv(t,e){let n=t.trail;for(;n.length&&(e-n[0].age>dm||n.length>870);)n.shift();!t.alive&&t.flare&&e-t.deadAt>.43&&(t.flare=null)}function gE(t,e,n){let i=t.trail,s=t.p.clone();s.addScaledVector(t.f,-1.62),s.age=e,s.d=t.distance;let r=i.length<2||i[i.length-2].distanceToSquared(s)>1.21;if(r?i.push(s):i[i.length-1]=s,Hv(t,e),i.length<2||!n)return;let a=i[i.length-2];if(r){a.rider=t;for(let o=Math.floor((a.x-5.8)/7);o<=Math.floor((a.x+5.8)/7);o++)for(let l=Math.floor((a.z-5.8)/7);l<=Math.floor((a.z+5.8)/7);l++){let c=o+64*l,u=n.get(c);u||(u=[],n.set(c,u)),u.push(a)}}a.to=s,a.dx=s.x-a.x,a.dz=s.z-a.z,a.inv=1/(a.dx*a.dx+a.dz*a.dz+1e-6)}var xE=t=>Lt(.43+t*.16,.43,1);function Gv(t){t.alive=!1,t.shine=null,t.near=!1,t.grind=0}function vE(t,e,n,i,s,r){if(!t.alive)return;let a=e?.trail,o=Math.sin(t.yaw),l=-Math.cos(t.yaw),c=null,u=0;for(let d=r?r.length:a.length-1;d>0;d--){let x=r?r[d-1]:a[d-1],_=r?x.to:a[d];if(r&&(e=x.rider,a=e.trail,!a.length||x.age<a[0].age)||e===t&&t.distance-x.d<5.4||Math.abs(t.x-x.x)>6||Math.abs(t.z-x.z)>6)continue;let y=_.x-x.x,M=_.z-x.z,A=y*y+M*M;if(A<1e-7)continue;let b=Math.sqrt(A);for(let E of[1.32,.66,0,-.66,-1.32]){let T=t.x+E*o-x.x,S=t.z+E*l-x.z,I=Lt((T*y+S*M)/A,0,1),N=T-I*y,D=S-I*M,F=x.y+(_.y-x.y)*I,U=t.y+E*t.f.y,k=a[a.length-1].d-x.d-(_.d-x.d)*I;if(U>F+fm*xE(k)-.06||U+1.86<F+.08)continue;let C=Math.hypot(N,D);C<3.1&&e!==t&&(t.near=!0),C<4.5&&(!t.shine||C<t.shine.d)&&(t.shine={d:C,owner:e,at:new hi(x.x+y*I,F+1.35,x.z+M*I)});let O=.535-C;if(O<=u)continue;let V=-M/b,W=y/b;V*N+W*D<0&&(V=-V,W=-W),(I===0&&x===a[0]||I===1&&_===a[a.length-1])&&C>.001&&Math.abs(o*V+l*W)>.535&&(V=N/C,W=D/C);let re=-(o*V+l*W);u=O,c={owner:e,y:F,age:x.age+(_.age-x.age)*I,nx:V,nz:W,into:re,x:x.x+y*I,z:x.z+M*I}}}if(!c)return;e=c.owner;let{nx:f,nz:p,into:h,x:g,z:v}=c;if(e.flare={at:new hi(g,t.y+.68,v),remaining:.44},h>.535&&h*t.speed>7.5){t.strike={...c,owner:e.i},s(t,e);return}let m=Math.max(0,h)*1.09;m>0&&(t.yaw=Math.atan2(o+f*m,-l-p*m),t.turn*=.24,t.speed*=Math.max(.63,Math.sqrt(Math.max(0,1-h*h))*.996)),t.x+=f*(u+.032),t.z+=p*(u+.032),t.grind=.22,t.near=!0,t.spark=new hi(g,t.y+.68,v),t.cool<=0&&(t.cool=.18,i(t.i?"":w("\u4FA7\u64E6  \xB7  \u6ED1\u79BB","Glanced off"),"graze",t)),Tc(t)}function yE(t,e,n){let i=t.x-e.x,s=t.z-e.z;if(Math.abs(t.y-e.y)>1.78||Math.hypot(i,s)>4)return;let r=1.07,a,o;for(let c of[-1.17,0,1.17])for(let u of[-1.17,0,1.17]){let f=i+c*t.f.x-u*e.f.x,p=s+c*t.f.z-u*e.f.z,h=Math.hypot(f,p);h<r&&(r=h,a=h?f/h:1,o=h?p/h:0)}if(r>=1.07)return;let l=Math.max(0,((e.f.x*e.speed-t.f.x*t.speed)*a+(e.f.z*e.speed-t.f.z*t.speed)*o)*.56);for(let[c,u]of[[t,1],[e,-1]]){c.x+=u*a*(1.08-r)*.5,c.z+=u*o*(1.08-r)*.5;let f=c.f.x*c.speed+a*u*l,p=c.f.z*c.speed+o*u*l,h=Math.atan2(f*c.r.x+p*c.r.z,f*c.f.x+p*c.f.z);c.yaw+=Lt(h,-.21,.21),c.speed=Math.max(5,Math.min(c.speed+2,Math.hypot(f,p))),c.cool<=0&&l>2&&(n(c.i?"":w("\u8F66\u8EAB\u78B0\u649E","Collision"),"hit",c),c.cool=.37,c.impact=.22),Tc(c)}}function Wv(t,e,n,i){for(let s of t.bikes){if(!s.alive){Hv(s,t.time);continue}s.near=!1,s.shine=null;for(let a of t.bikes)a.alive&&s.i<a.i&&yE(s,a,n);let r=t.grid.get(mm(s.x,s.z));r&&vE(s,null,e,n,i,r),s.alive&&(Tc(s),gE(s,t.time,t.grid))}}function _f(t,e,n,i,s){if(t.cool=Math.max(0,t.cool-e),t.flare&&(t.flare.remaining-=e)<=0&&(t.flare=null),t.grind=Math.max(0,t.grind-e),t.landing=Math.max(0,t.landing-e*3),t.impact=Math.max(0,t.impact-2.8*e),t.jumpLock=Math.max(0,t.jumpLock-e),t.braking=!!n.brake,n.jump&&!t.air&&t.jumpLock===0&&t.energy>=.32){t.jumpLock=pE,t.energy-=.32;let l=t.y>=7&&!t.deck.axis&&Sc(t.x+t.f.x*5,t.z+t.f.z*5,t.y+.1).height(t.x+t.f.x*5,t.z+t.f.z*5)<t.y-5;t.vy=l?3.4:15.8,t.takeoff={time:t.clock,x:t.x,y:t.y,z:t.z,dive:l},t.air=!0,t.i||i(l?w("\u98DE\u964D","Dive"):w("\u8DC3\u5347","Jump"),"pad")}t.boost=!t.braking&&n.boost&&t.energy>(t.boost?0:.14),t.energy=Lt(t.energy+e*(t.boost?-.34:.088),0,1);let r=n.steer||0;t.turn=Ks(t.turn,r,t.turn*r<0?15:10,e);let a=n.brake?12:t.boost?42:n.gas?33:22;t.speed=Ks(t.speed,a,t.braking?5.8:t.boost?3.5:1.75,e),t.yaw+=e*t.turn*(t.air?.62:n.brake?3.1:t.boost?1.52:2.08),t.lean=Ks(t.lean,t.turn*(t.air?.29:.81),9,e);let o=e*t.speed*(t.air?1:Math.sqrt(Math.max(.52,1-t.f.y**2)));if(t.x+=Math.sin(t.yaw)*o,t.z-=Math.cos(t.yaw)*o,t.roll+=e*t.speed,t.distance+=e*t.speed,mE(t,e,i),Tc(t),Math.max(Math.abs(t.x),Math.abs(t.z))>kr-.54){s(t);return}if(!t.air&&pm(t.x,t.z,t.y)){s(t,null,w("\u649E\u4E0A\u5761\u9053\u4FA7\u58C1","Hit the ramp"));return}}var Xv=()=>{};function Bo(t){return{...t,p:t.p.clone(),f:t.f.clone(),u:t.u.clone(),r:t.r.clone(),bank:t.bank?{...t.bank}:null,parts:null,flare:null,simulation:t,shortcut:t.shortcut?{...t.shortcut}:null,climb:t.climb?{...t.climb}:null}}function Mf(t,e,n){let i=Bo(t),s=e.classic?_f:qs,r=[];function a(){let v=i.p.clone().set(i.x,i.y,i.z);n&&(v.right=i.r.clone(),v.up=i.u.clone()),r.push(v)}a();let o={...t.intent},l,c;n&&(i.squad=Object.assign([],t.squad),i.squad[i.squad.indexOf(t)]=i,l={...e,me:i,autopilot:!0,bikes:e.bikes.map(v=>v===t?i:v)},t.target?.alive&&(c=Mf(t.target,e),i.target={...t.target,p:t.target.p.clone()},l.bikes[i.target.i]=i.target),i.plan=null,i.decision=0);let u=t.task?.active&&t.task.goal,f=u&&!t.task.drive&&["shadow","overtake","squeeze","cover","backstop","wait","pincerLeft","pincerRight"].includes(t.task.phase),p=()=>{i.alive=!1},h=n&&t.huntOrder&&t.intent&&e.mode===1&&!e.replay&&!e.originalHunters,g=1/60;for(let v=0;v<120&&i.alive;v++){if(i.clock=e.time+v*g,n&&(v%12===0||h&&v===4)){if(l.time=i.clock,c){let m=c[Math.min(v/2,c.length-1)],d=l.bikes[t.target.i];d.p.copy(m),d.x=m.x,d.y=m.y,d.z=m.z,f&&(i.task={...t.task,goal:[u[0]+m.x-t.target.x,u[1]+m.z-t.target.z]})}o=h&&!v?{...t.intent,jump:!1}:{...n(i,l)}}else if(v>0&&(o.jump=!1),v%12===10&&(o.brake=!1),!n&&v>=21&&!i.bank&&(o.steer=0,u)){let m=u[0]-i.x,d=u[1]-i.z,x=m*Math.sin(i.yaw)-d*Math.cos(i.yaw);x>4&&(o.steer=$(1.94*Math.atan2(m*Math.cos(i.yaw)+d*Math.sin(i.yaw),x)-i.turn*.16,-1,1))}if(s(i,g,o,Xv,p),!e.classic&&i.alive){let m=e.grid.get(Ii(i.x,i.z));m&&pc(i,null,g,Xv,p,m.filter(d=>i.clock-d.age<=Qt))}i.alive&&v%2===1&&a()}return r}var _E=()=>{},qv=1/30,Zv=18,wf=27,Kv=(t,e)=>(t.x-e.x)**2+(t.z-e.z)**2<72**2;function Jv(t,e,n,i){let s=Bo(e),r={...n},a=[];for(let o=0;o<=i;o++){if(o>0){if(s.clock=t.time+o*qv,o>5&&(r.brake=!1),o>11&&!r.bend&&(r.steer=0),qs(s,qv,r,_E,()=>{s.alive=!1}),!s.alive)break;r.jump=!1}a.push({x:s.x,y:s.y,z:s.z,fx:s.x+1.35*s.f.x,fz:s.z+1.35*s.f.z,tx:s.x-1.62*s.f.x,tz:s.z-1.62*s.f.z,ty:s.y-1.62*s.f.y})}return a}function Yv(t,e){return t.y-e.ty>=ft||e.ty-t.y>=1.85?1/0:(t.fx-e.tx)**2+(t.fz-e.tz)**2}function jv(t,e,n){let i=0,s=n?wf:Zv;for(let r=1;r<=s&&r<t.length&&r<e.length;r++){let a=t[r],o=e[r];if(Math.abs(a.y-o.y)<1.9){let l=(a.x-o.x)**2+(a.z-o.z)**2;if(l<2.65**2)return(n?150:80)-r;n&&r>=6&&l<5**2&&(i=28)}for(let l=0;l<r;l++){let c=Math.min(Yv(a,e[l]),Yv(o,t[l]));if(c<1.52**2)return(n?190:120)-r;n&&r>=6&&c<3**2&&(i=28)}}return i}function ME(t,e,n,i){let{bike:s,input:r}=e;if(e.manual||s.air||s.bank||r.jump||s.escapeUntil>t.time||s.deck.axis||s.deck.road)return[];let a=t.bikes.filter(u=>u.alive&&u.team!==s.team&&Kv(s,u)),o=[],l=(u,f)=>{let p=n(s,t,u,a);if(p.at!==1/0||p.cost>10)return;let h=Jv(t,s,u,i);h.length<=i||o.push({input:u,path:h,cost:f+p.cost*.6+(s.task?.drive?4:0)})},c=i===wf?[-1,-.5,-.24,0,.24,.5,1]:[-1,0,1];for(let u of c){let f=6+Math.abs(u-(r.steer||0))*3;u!==r.steer&&l({gas:!0,steer:u,boost:r.boost,brake:r.brake},f),(!r.boost||i===wf)&&!r.brake&&s.speed>32&&!(s.releaseUntil>t.time)&&l({gas:!0,steer:u,brake:!0},f+3)}return s.jumpLock<=0&&s.energy>=.36&&!r.boost&&!r.brake&&l({gas:!0,steer:r.steer,jump:!0},21),o}function wE(t,e,n){let i=[],s=new Set,r=e.some(h=>h.manual)?wf:Zv,a=0,o=e.map(()=>[]);function l(h){var m;let{bike:g,input:v}=e[h];return(m=o[h])[0]??(m[0]={input:v,path:Jv(t,g,v,r),cost:0})}for(let h=1;h<e.length;h++)for(let g=0;g<h;g++){let v=e[h].manual||e[g].manual;if(v?We(e[h].bike,e[g].bike)>112:!Kv(e[h].bike,e[g].bike))continue;let m=jv(l(h).path,l(g).path,v);i.push({i:h,j:g,player:v}),m&&(s.add(h),s.add(g),a+=m)}if(!a)return;for(let h of s)o[h].push(...ME(t,e[h],n,r));let c=e.map(()=>[]);for(let{i:h,j:g,player:v}of i){let m=o[h].map(d=>o[g].map(x=>jv(d.path,x.path,v)));c[h].push({j:g,table:m})}let u=[],f;function p(h,g){if(!(g>=a)){if(h===e.length){a=g,f=u.slice();return}for(let v=0;v<Math.max(1,o[h].length);v++){u[h]=v;let m=o[h][v]?.cost||0;for(let{j:d,table:x}of c[h])m+=x[v][u[d]];p(h+1,g+m)}}}p(0,0),f?.forEach((h,g)=>{if(!h)return;let v=e[g],m=v.bike;v.input=m.plan=o[g][h].input,v.yielding=!0,m.mistake=null,m.counter=null,m.decision=m.yieldUntil=t.time+.099,m.task&&(m.task.mate=null)})}function SE(t,e){let n=[];for(let r of e){let a=r.bike;if(!(e.length<3||r.manual||a.bank||a.shortcut||a.perchAt>t.time||a.climbAfter>t.time)&&!(a.task?.active&&!a.deck.axis)){if(a.deck.axis||a.air||a.y>24){a.levelOrder&&n.push({b:a,cost:-500-a.y,m:a.rampOrder});continue}for(let o of t.layout?.mouths??Tr){if(!o.up||Math.abs(o.y-a.y)>1)continue;let l=o.x-a.x,c=o.z-a.z,u=Math.hypot(l,c),f=o.fx*a.f.x+o.fz*a.f.z,p=u+Math.hypot(o.x-a.target.x,o.z-a.target.z)*.36+(1-f)*46+Math.max(0,-l*o.fx-c*o.fz)*.8-a.y*6-(o===a.rampOrder?95:0)-(a.levelOrder===2?50:0);n.push({b:a,cost:p,m:o})}}}n.sort((r,a)=>r.cost-a.cost);let i=new Set;for(let{bike:r}of e)r.levelOrder=e.length>=3?0:null,r.rampOrder=null;let s=2;for(let{b:r,m:a}of n)if(!(r.levelOrder||a&&i.has(a))&&(r.levelOrder=Math.min(s--,t.layout?.top??2),r.rampOrder=a,a&&i.add(a),s<=4-e.length))break}function TE(t){if(t.length===1)return t[0].role==="duel"?w("\u6B8B\u5C40\u5BF9\u51B3","Duel"):t[0].role==="attack"?w("\u4E3B\u52A8\u622A\u51FB","Intercept"):w("\u5355\u8F66\u5E94\u6218","Solo");let e=t.find(i=>i.role==="relief");if(e)return e.bike.task.phase==="screen"?w("\u62C6\u89E3\u5939\u51FB","Break pincer"):w("\u63A9\u62A4\u7A81\u56F4","Cover escape");if(t.some(i=>i.role==="ambush"))return w("\u524D\u4F0F\u540E\u8FFD","Chase and ambush");if(t.some(i=>i.role==="runner"))return w("\u7ED5\u8DEF\u622A\u51FB","Flank");let n=new Map;for(let{target:i}of t)n.set(i,(n.get(i)||0)+1);return n.size===1?["","",w("\u53CC\u8F66\u5939\u51FB","Pincer"),w("\u4E09\u8F66\u5C01\u9501","Triple block"),w("\u5168\u961F\u5408\u56F4","Encircle")][t.length]:[...n.values()].sort((i,s)=>s-i).join("\uFF0B")+w(" \u5206\u9632"," split")}var Sf=class{approach(e,n){if(e.length<2)return 0;let i=e.slice().sort((r,a)=>We(r,n)-We(a,n)).slice(0,2),s=0;for(let r of i){let a=n.x-r.x,o=n.z-r.z;s+=6*(1-(r.f.x*a+r.f.z*o)/Math.max(1,Math.hypot(a,o)))}return s-(n.jumpLock>1.5?8:0)}coordinate(e,n,i,s,r){r(e,n,i,s);let a=i.map(o=>({bike:o,target:o.target,role:o.role,manual:o===e.me&&!e.autopilot}));SE(e,a),this.plan={time:e.time,focus:n.target,orders:a,tactic:TE(a),pending:!0}}drive(e,n,i,s){if(!this.plan)return;let{orders:r,pending:a}=this.plan,o=a;for(let l of r){let c=l.bike;if(c.clock=e.time,l.manual&&!a){let u=this.lastInput;o=n.steer!==u.steer||n.brake!==u.brake||n.boost!==u.boost||n.jump!==u.jump||n.gas!==u.gas}l.manual&&o&&(this.lastInput={...n}),l.input=l.manual?n:i(c,e)}o&&r.length>1&&wE(e,r,s),this.plan.pending=!1;for(let l of r)l.bike.intent=l.input}};var{abs:Tn,sign:Vo,min:xm,max:$v,hypot:ty,sin:Qv,cos:ey,atan2:AE}=Math,EE=(t,e)=>t.f.x*e.dz-t.f.z*e.dx,Js=(t,e)=>ty(t.x-e.x,t.z-e.z),Ac=(t,e)=>t.f.x*(e.x-t.x)+t.f.z*(e.z-t.z);function Tf(t){if(t.bank||t.y<-.1||t.y>6||t.deck.road)return null;let e=He(t.x,t.z);if(e<15||e>119)return null;let n=Rn(t.x,t.z),i=Tt(n),s=EE(t,i);return Tn(s)<.77?null:{s:n,d:e,p:i,dir:Vo(s)}}function Ho(t,e,n){let i=2*St+Ar*(1-n/bt),s=t.s-t.p.q*Un,r=t.p.q*i+xm(2*St,s)+$v(0,s-2*St)*(1-n/bt),a=Sr(r+e*t.dir,4*i),o=a%i,l=Math.floor(a/i)*Un+xm(o,2*St)+$v(0,o-2*St)/(1-n/bt),c=Tt(l);return{x:c.x+c.dx*n,z:c.z+c.dz*n}}var vm=(t,e,n=0,i=0)=>t.point(e===1?n:pa-n,i),ny=(t,e)=>e.dir===1?e.road.s(t.x,t.z):pa-e.road.s(t.x,t.z);function iy(t,e,n,i){let s=e.runner;if(s?.alive&&s.shortcut){let u=s.shortcut;if(ny(s,u)>=0||u.enemy.alive&&Tf(u.enemy))return;s.shortcut=null}if(e.runner=null,n.length<2||!i||!t.district)return;let r=Tf(i);if(!r||r.p.bend||r.d>95||!n.some(u=>u!==s&&Js(u,i)<110&&u.f.dot(i.f)>.68))return;let o=1/0,l=null,c;for(let u of zx)for(let f of[-1,1]){let p=vm(u,f),h=vm(u,-f),g=Ac(i,p);if(g>175||g<-208||Js(i,p)>231)continue;let v=f===1?u.sx:0,m=f===1?0:u.sz;if(v*i.f.x+m*i.f.z<.87)continue;let x=(2*(St-Dx)+Math.PI*.5*(bt-r.d)+g)/$(i.speed,38,53);for(let _ of n){if(!_.i&&!t.autopilot||_.air||_.bank||_.deck.road||t.time<_.noCutUntil)continue;let y=He(_.x,_.z),M=Ac(_,p);if(y<52||y>104||M<36||M>200||_.f.dot(i.f)<.84)continue;let A=Js(_,p);if(A>218||A-M>28)continue;let b=0;for(let S of t.bikes){if(!S.alive||S===_||Js(_,S)>52)continue;let I=He(S.x,S.z);I>y+1&&I<101&&Ac(_,S)>-7&&b++}let E=x-(A+pa+38)/$(_.speed,41,52);if(E<.45||b>1)continue;let T=b*48+(100-y)*1.6+Tn(E-2.7)*6-(_.elite?5:0);T<o&&(o=T,l=_,c={road:u,dir:f,enemy:i,issued:t.time,gain:E,exit:h,offset:$((y-84)*.45,-8,8)*f})}}l&&(e.runner=l,l.shortcut=c,l.plan=null,l.counter=null)}function xa(t,e,n=!1,i=!1){let s=e.x-t.x,r=e.z-t.z,a=AE(s*ey(t.yaw)+r*Qv(t.yaw),s*Qv(t.yaw)-r*ey(t.yaw));return{steer:$(a*1.98-t.turn*.16,-1,1),gas:!i,boost:n&&Tn(a)<.45}}function gm(t,e){t.shortcut=null,t.noCutUntil=e.time+3,t.squad.runner===t&&(t.squad.runner=null)}function bE(t,e){let n=t.shortcut;if(!n)return null;let i=ny(t,n),s=n.road.w(t.x,t.z);if(t.bank||t.y<-.01||e.time-n.issued>21||!n.arrived&&i>20&&i<pa-10&&Tn(s)>Cn+5)return gm(t,e),null;if(!n.arrived&&i<pa-1){let l=i<-46?-24:i<-19?4:i+41;return xa(t,vm(n.road,n.dir,l,n.offset),i>16&&i<pa-95&&n.gain<2&&(t.boost||t.energy>.54))}n.arrived=!0;let r=1/0,a=null,o;for(let l of e.bikes){if(!l.alive||l.team===t.team||l.bank||l.deck.road||l.y>5||t.squad.commander&&l!==t.target)continue;let c=Tf(l);if(!c)continue;let u=n.dir===1?-l.f.z*n.road.sz:-l.f.x*n.road.sx,f=Js(t,l);if(u<.43||f>350||Ac(l,t)<-25)continue;let p=t.squad.some(g=>g.alive&&g!==t&&Js(g,l)<58&&g.f.dot(l.f)>.6),h=f-(p?80:0)-(n.enemy===l?28:0)-(t.squad.target===l?22:0);h<r&&(r=h,a=l,o=c)}if(a){n.enemy=a;let l=Js(t,a);if(l<49){let u=Vo(He(t.x,t.z)-o.d)||1,f=Ho(o,$(l*.52+5,9,26),$(o.d-u*13,23,95));return gm(t,e),t.intercept=a,t.interceptPoint=f,t.interceptUntil=e.time+xm(.77,l/45),xa(t,f,!0)}let c=$(o.d+15,31,96);return xa(t,Ho(o,$(l*.52+12,14,145),c))}return gm(t,e),null}function sy(t,e){if(!e.district)return null;if(t.shortcut){let v=bE(t,e);if(v)return v}if(t.bank||t.air)return null;if(t.deck.road){let v=t.deck.road,m=Vo(t.f.x*v.dx+t.f.z*v.dz)||1,d=v.s(t.x,t.z);return xa(t,v.point(d+43*m,$(v.w(t.x,t.z),-10,10)),t.boost||t.energy>.65)}if(t.role==="duel"||t.role==="attack")return null;let n=Tf(t);if(!n)return null;if(t.interceptUntil>e.time&&t.intercept?.alive&&(!t.squad.commander||t.intercept===t.target))return xa(t,t.interceptPoint,!0);let i=null,s=1/0,r=0,a=0,o=0,{d:l,dir:c,p:u}=n;for(let v of e.bikes){if(!v.alive||t===v||v.bank||Tn(v.y-t.y)>4)continue;let m=v.x-t.x,d=v.z-t.z;if(ty(m,d)>155||v.f.dot(t.f)<.56||(o++,v.team===t.team||t.squad.commander&&v!==t.target))continue;let _=(m*u.dz-d*u.dx)*c,y=He(v.x,v.z)-l,M=Tn(_-5)*.51+Tn(y)-(v===t.target?6:0);M<s&&(s=M,i=v,r=_,a=y)}if(!i&&!(o&&t.squad.runner?.alive))return t.paceStart=null,null;if(t.distance<t.attackThrough)return null;(t.paceStart==null||t.distance-t.lastAlong>130)&&(t.paceStart=t.distance),t.lastAlong=t.distance;let f=$(195+o*173+80*t.style,210,1370);if(t.distance-t.paceStart>f&&!u.bend&&!t.squad.runner?.alive)return t.paceStart=null,t.attackThrough=t.distance+$(760-52*o,320,680),null;let p=$(l,29,84),h=!1,g=!1;if(i){let v=Tn(r)<24&&Tn(a)<26,m=t.squad.some(y=>y!==t&&y.alive&&Tn(y.y-t.y)<3&&Js(y,i)<37&&y.f.dot(t.f)>.81&&(He(y.x,y.z)-He(i.x,i.z))*a>0),d=m?3.35:5.25,x=Vo(a||t.style)*(Tn(a)-d);if(p=$(l+$(x,-3.3,3.3),29,84),h=r>13&&(Tn(a)>3||r>39),v&&Tn(a)<2.9&&(p=$(l-Vo(a||1)*4.5,26,86)),v&&i.boost&&r>0&&(h=!0),t.role==="evade"&&Tn(a)<7&&r>-12&&(h=!0),r<-6&&r>-19&&Tn(a)<11&&Tn(a)>2.7&&(m||t.elite||t.role==="cross")&&!u.bend&&!t.squad.some(M=>M!==t&&M.alive&&Js(M,t)<28&&Ac(t,M)<6&&(He(M.x,M.z)-l)*a>0&&Tn(He(M.x,M.z)-l)<Tn(a)+3)){let M=Ho(n,19,$(l+a+Vo(a)*5,22,88));return xa(t,M,!0)}r<-28&&i.speed<39&&l>36&&(g=!0)}return xa(t,Ho(n,u.bend?29:38,p),h,g)}var Ef=()=>{};function bf(t){t.alive=!1}function ry(t,e,n,i){let s=Bo(t),r=1/60;for(let a=0;a<i;a++){if(a===9&&n.brake&&(n={...n,brake:!1}),n.hook&&a===Math.ceil(n.hook*60)&&(n={steer:-n.steer,gas:!0,brake:!0}),qs(s,r,n,Ef,bf),!s.alive)return a;let o=e.grid.get(Ii(s.x,s.z));if(o&&pc(s,null,r,Ef,bf,o),!s.alive)return a}return 1/0}function $s(t,e,n,i,s,r=!1){let a=Bo(t);a.wallStart=new ie,a.previewTime=e.time-1/120;for(let o=0;o<i;o++){let l=r||o<10?2:1,c=1/(l*60);!r&&o===9&&n.brake&&(n={...n,brake:!1});for(let u=0;u<l;u++)if(a.previewTime+=c,a.wallStart.copy(a.p).addScaledVector(a.u,.85),qs(a,c,n,Ef,bf),!a.alive||(tm(a,e,c,Ef,bf),!a.alive))return o;s&&o%3===2&&s(a)}return 1/0}function ay(t,e,n,i,s){if(t.bank||t.lookAgain>e.time&&!n.jump&&!n.hook)return n;t.lookAgain=e.time+.064;let r=n.jump?t.apex?90:68:t.air?47:35,a=ry(t,e,n,r);if(a===1/0||a>31&&!n.jump)return n;let o=t.apex?Math.min(a,50):a,l=n,c=!t.air&&t.jumpLock<=0&&t.energy>=.32;for(let u of[n.steer,0,-1,1,-.53,.53]){for(let f=0;f<4;f++){if(f===2&&!c||f===3&&!on(t)||f===1&&t.brakeTime>.15)continue;let p={steer:u,gas:!0,brake:f===1,jump:f===2,boost:f===3},h=s(t,e,p,i);if(h.at<.15&&a>14)continue;let g=ry(t,e,p,p.jump?t.apex?90:64:38),v=(g===1/0?54:t.apex?Math.min(g,50):g)-Math.min(11,h.cost*.18)-Math.abs(n.steer-u)*2-(p.jump?4:0)-(p.brake?1:0);if(v>o&&(o=v,l=p),v>53)break}if(o>53)break}return l!==n&&(t.counter=null,t.escapeUntil=e.time+.098,t.escapes=(t.escapes||0)+1),l}function Cf(t,e,n,i,s,r){for(let a of zo(t,e,n))if(!(a.solid===!1||Math.max(a.h,a.end)<=i+.57||Math.min(a.h,a.end)-1.15>=i+3)&&(Af(a,e,n,i)||Af(a,e+s*1.7,n+r*1.7,i)||Af(a,e-r*1.2,n+s*1.2,i)||Af(a,e+r*1.2,n-s*1.2,i)))return!0;return!1}function Af(t,e,n,i){if(!t.contains(e,n))return!1;let s=t.height(e,n);return s>i+.57&&s-1.15<i+3}var{abs:va,sin:Qs,cos:Pr,hypot:CE,min:RE,max:oy,sign:ym,atan2:IE}=Math;function Rf(t,e,n,i,s){if(t.bank){let u=Tt(t.bank.s+(t.speed*e+s)*t.bank.dir),f=$(12+i*t.bank.dir,10,26);return[u.x+f*u.dx,u.z+f*u.dz]}let r=RE(e,.83),a=n*r*.5,o=t.speed*r*(va(a)<.001?1:Qs(a)/a),l=t.yaw+2*a,c=t.speed*(e-r)+s;return[t.x+o*Qs(t.yaw+a)+c*Qs(l)+i*Pr(l),t.z-o*Pr(t.yaw+a)-c*Pr(l)+i*Qs(l)]}function _m(t,e,n,i,s,r){let a=n.time,o=a-(t.attackSince??n.duelSince??0),l=on(t),c=Pr(e.yaw-t.yaw),u=va(s),f=e.jumpLock>1.25,p=ym(s)||(t.style>0?1:-1),h=va(t.y-e.y)<4;t.curve=.53*(t.curve||0)+.47*e.turn*ln(e.speed,e.air,e.brakeTime);let g=va(t.curve)>.32?t.curve*.84:0;if(t.push&&c>.55&&va(i)<44&&u<28&&!t.air){let T=-ym(t.x*Pr(t.yaw)+t.z*Qs(t.yaw)),S=He(t.x,t.z)<61;if(!t.gambit||t.gambit.recover<a){let I=S?T:i<0?p:-p;t.gambit={goal:Rf(e,0,g,I*54,i-12),slow:!0,until:a+.86,recover:a+1.9}}if(a<t.gambit.until)return t.gambit}if(t.slash?.until>a&&h)return t.slash;if(h&&c>.42&&i>4&&i<30&&u<19&&!t.air){let T=Rf(e,0,g,-p*18,i-4);return t.slash={goal:T,slow:i>7||u<9,until:a+.43},t.slash}if(h&&i>4.8&&i<29&&u<17&&c>-.35&&(c>.64||s*Qs(t.yaw-e.yaw)<0)&&!t.air){let T=$(u/32+.14,.22,.59),S=Rf(e,T,g,-p*13,6);return t.slash={goal:S,boost:l&&i<14,until:a+T*.88},t.slash}let v=i<3&&c>.42,m=v&&u<21,d=v?p*(f?4.8:7.3):0;v&&g&&u>8&&(d=ym(g)*5.5),c<-.6&&u<18&&(d=p*(3.4+1.25*t.style));let x=m||r>45&&c>-.35||f&&r<67,_=l&&x,y=oy(32,(_?57:45)*.76+t.speed*.24),M=(f?5:9)+t.style*2,A,b=1/0;for(let T=1;T<=16;T++){let S=T*.125,I=Rf(e,S,g,d,M),N=I[0]-t.x,D=I[1]-t.z,F=va(IE(N*Pr(t.yaw)+D*Qs(t.yaw),N*Qs(t.yaw)-D*Pr(t.yaw))),U=CE(N,D)/y+.14*F*F,k=va(U-S)+.105*S+oy(0,9-He(I[0],I[1]))*.053;k<b&&(b=k,A=I)}if(r>54){let T=at-(o>9?44:27);if(A=A.map(S=>$(S,-T,T)),o>8&&!m){let S=(Math.floor(o/4+t.style)%2?1:-1)*12;A[0]+=Pr(e.yaw)*S,A[1]+=Qs(e.yaw)*S}}let E=h&&i>3&&i<18&&u>7&&u<21&&c>.7&&t.speed>e.speed+6;return{goal:A,boost:_,slow:E}}var{abs:ve,sin:ya,cos:_a,hypot:$i,min:Zn,max:rn,sign:Ji,atan2:kE}=Math,PE=(t,e,n)=>kE((e-t.x)*_a(t.yaw)+(n-t.z)*ya(t.yaw),(e-t.x)*ya(t.yaw)-(n-t.z)*_a(t.yaw));function Mm(t){if(t.air)return null;for(let e of t.layout?.mouths??Tr){if(!e.up||ve(e.y-t.y)>1)continue;let n=e.x-t.x,i=e.z-t.z,s=n*e.fx+i*e.fz,r=ve(n*e.fz-i*e.fx);if(s>-2&&s<70&&r<12&&t.f.x*e.fx+t.f.z*e.fz>.88)return e}return null}var ly=[0,1,2,1,2,1,0,2,1,0,1,2];function cy(t,e){let n=t.deck;if(n.road||n.h<(t.layout?.base??0)+1)return null;let i=1/0,s=null;for(let[r,a]of[[n.x0-16,e.z],[n.x1+16,e.z],[e.x,n.z0-16],[e.x,n.z1+16],...(t.layout??Xn.get(1)).drops]){if(Jt(t,r,a,t.y+.1).height(r,a)>t.y-4)continue;let o=$i(r-t.x,a-t.z)+$i(r-e.x,a-e.z)*.7;o<i&&(i=o,s=[r,a])}return s}function fy(t,e){t.climb=null,t.climbAfter=e.time+Qt,t.perchAt=e.time+12}function LE(t,e,n){if(n.time<t.climbAfter)return null;let i=t.climb;if(i&&(ve(i.m.y-t.y)>1||n.time-i.seen>1.6)&&(i=t.climb=null),!i){let p=1/0,h=null;for(let m of t.layout?.mouths??Tr){if(!m.up||ve(m.y-t.y)>1)continue;let d=$i(m.x-t.x,m.z-t.z)+$i(m.x-e.x,m.z-e.z)*.6;d<p&&(p=d,h=m)}if(t.rampOrder&&ve(t.rampOrder.y-t.y)<1&&(h=t.rampOrder),!h)return null;let g=$(t.f.x*h.fx+t.f.z*h.fz,0,1),v=45+55*(1-g);i=t.climb={m:h,x:$(h.x-h.fx*v,-440,440),z:$(h.z-h.fz*v,-440,440),best:1/0,lined:!1}}i.seen=n.time;let s=i.m,r=s.x-t.x,a=s.z-t.z,o=r*s.fx+a*s.fz,l=ve(r*s.fz-a*s.fx),c=$i(i.x-t.x,i.z-t.z),u=t.speed/ln(t.speed,!1,0);!i.lined&&o>15&&(c<rn(22,u+5)||l<10&&t.f.x*s.fx+t.f.z*s.fz>.5)&&(i.lined=!0,i.best=1/0);let f=i.lined?$i(r,a):c;return f<i.best-5&&(i.best=f,i.progressAt=n.time),n.time-i.progressAt>1.8||i.lined&&o<-4?(fy(t,n),null):i.lined?[s.x+s.fx*60,s.z+s.fz*60]:[i.x,i.z]}function zE(t,e){if(!t.district||t.bank||t.air||t.deck.axis||!t.target?.alive)return!1;if(t.task?.active||We(t,t.target)<85)return t.regroupUntil=0,!1;if(e.time<t.regroupUntil)return!0;if(e.time<t.nextLoopCheck||t.trail.length<2)return!1;t.nextLoopCheck=e.time+.25;let n=t.trail.find(i=>e.time-i.age<=4.5);return!n||t.distance-n.d<145||ve(n.y-t.y)>5||$i(n.x-t.x,n.z-t.z)>(t.distance-n.d)*.24||e.bikes.some(i=>i.alive&&t.team!==i.team&&We(t,i)<55)?!1:(fy(t,e),t.regroupUntil=e.time+2.8,t.counter=t.cut=null,!0)}function dy(t){return t.district?!t.air&&(!!t.deck.axis&&t.f.y>0||!!Mm(t)):t.air?!1:t.deck.axis?t.f.y>0:t.y>2?!1:ve(t.x)>135&&ve(ve(t.z)-43)<15&&t.x*t.f.x<-85||ve(t.z)>138&&ve(t.x)<18&&t.z*t.f.z<-85}var DE={cover:"guide",guide:"ignore",ignore:"cover"};function py(t){let e=t.me,n=e.squad;if(!(t.broadcast||t.replay||t.mode!==0||!t.district||t.over||!e.alive||!n.some(i=>i!==e&&i.alive))){t.squadMode=DE[t.squadMode],n.target=n.runner=null;for(let i of n)i.decision=i.yieldUntil=0,i.mistake=i.counter=i.cut=i.shortcut=i.task=null,i.target=i.role=i.climb=null;return wm(t,n),Co[t.squadMode]}}function NE(t,e,n){let i=t.me,s,r,a;if(t.squadMode==="guide"){let o=1/0;for(let u of e){let f=u.target,p=We(i,f)+We(u,f)*.6-(f===i.target?45:0);p<o&&(o=p,s=f)}a=e.filter(u=>u.target===s);let l=a.some(u=>u.role==="left"),c=a.some(u=>u.role==="right");l&&c?r="cross":l||c?r=l?"right":"left":r=$e(s,a[0])>0?"left":"right"}else t.autopilot&&(s=n.reduce((o,l)=>We(i,o)<We(i,l)?o:l),r="hunt");(i.target!==s||i.role!==r)&&(i.decision=0,i.cut=i.counter=i.task=null),i.target=s,i.role=r,i.levelOrder=i.rampOrder=null,a&&!t.autopilot&&!t.mapPilot&&!t.broadcast&&!t.replay&&!t.archived&&(t.guide=zv(t,a,gn),i.role=t.guide.phase==="cut"?"cross":t.guide.flank<0?"left":"right")}function wm(t,e){let n=t.bikes.filter(i=>i.alive);for(let i of t.squads){if(e&&e!==i)continue;let s=i.filter(a=>a.alive),r=n.filter(a=>a.team!==i[0].team);if(t.guide&&i===t.me.squad&&(t.squadMode!=="guide"||t.autopilot||t.mapPilot||!t.me.alive||s.length<2||!r.length)&&(t.guide=null),!s.length||!r.length){i.commander&&(i.commander.plan=null);continue}if(t.district&&t.mode===0){i.commander??(i.commander=new Sf);let a=i===t.me.squad&&t.me.alive&&s.length>1&&t.squadMode!=="cover",o=a?s.filter(l=>l!==t.me):s;if(i.commander.coordinate(t,i,o,r,uy),a&&(NE(t,o,r),t.squadMode==="guide")){let l=t.me;i.commander.plan.orders.unshift({bike:l,target:l.target,role:l.role,manual:!t.autopilot})}}else uy(t,i,s,r)}}function my(t,e,n){e.commander?.drive(t,n,Go,gn);let i=t.me;e===i.squad&&i.alive&&t.squadMode==="ignore"&&e.some(s=>s!==i&&s.alive)&&(i.clock=t.time,i.intent=n??Go(i,t))}var Li=t=>t.role==="attack"||t.role==="duel";function UE(t,e,n,i){let s=i.length===1;s&&(t.duelSince??(t.duelSince=t.time));let r=s?"duel":"attack",a,o=1/0;for(let l of i){let c=We(n,l),u=c+(qe(n,l)<-8?12:0)-(l.jumpLock>1.5&&c<60?8:0)-(n.role===r&&l===n.target?14:0);u<o&&(o=u,a=l)}(n.role!==r||n.target!==a)&&(n.plan=n.gambit=n.slash=n.counter=n.cut=n.climb=n.paceRival=null,n.decision=n.yieldUntil=n.regroupUntil=n.escapeUntil=n.curve=0,n.attackSince=t.time,n.push=!1),n.task=n.shortcut=n.levelOrder=n.rampOrder=e.runner=null,n.role=r,n.target=e.target=a}function uy(t,e,n,i){if(n.length===1&&!e.some(l=>l.alive&&l!==n[0])){UE(t,e,n[0],i);return}let s=n.some(l=>l.task?.trap&&l.target===e.target);if(!e.target?.alive||!s&&t.time>=e.replan){let l=1/0;for(let c of i){let u=n.map(p=>We(p,c)).sort((p,h)=>p-h),f=u[0]+(u[1]||0)*.62+i.filter(p=>p!==c&&p.team===c.team&&We(p,c)<24).length*8;e.commander&&(f+=e.commander.approach(n,c)),c===e.target&&(f-=22),f<l&&(l=f,e.target=c)}e.replan=t.time+.85}let r=e.target;iy(t,e,n,r);let a=n.filter(l=>!l.shortcut);if(Cv(t,e,a,i,Ec)){gf(t,a,gn),e.runner&&(e.runner.role="runner",e.runner.task=null,e.runner.target=r);return}for(let l of n)(l.task||l.target!==r)&&(l.decision=0,l.task=null,l.counter=null,l.cut=null),l.target=r,l.previous=l.role,l.role=l.shortcut?"runner":"hunt";function o(l,c){let u=1/0,f;for(let p of a){let h=c(p)-(p.previous===l?23:0);h<u&&(u=h,f=p)}return f&&(f.role=l,a.splice(a.indexOf(f),1)),f}if(n.length>1){let l=o("drop",c=>c.y>r.y+6||dy(c)||c.air&&c.takeoff?.dive?We(c,r)-c.y*4:1/0);if(a.length>=2){let c,u=1/0,f=(p,h)=>ve(qe(r,p)-8)*.88+ve($e(r,p)-h*10)+rn(0,-h*$e(r,p))*.85+(p.previous===(h<0?"left":"right")?-24:0);for(let p of a)for(let h of a)if(p!==h){let g=f(p,-1)+f(h,1);g<u&&(u=g,c=[p,h])}c[0].role="left",c[1].role="right",a=a.filter(p=>!c.includes(p))}a.length&&o("cross",c=>ve(qe(r,c)-38)+ve($e(r,c)))}for(let l of n){if(l.role==="hunt"&&n.length===1&&i.length>1){let c=i.reduce((u,f)=>We(u,l)<We(f,l)?u:f);i.some(u=>u.team===c.team&&u!==c&&u.alive)&&(l.role="evade"),l.target=c}l.role!==l.previous&&(l.decision=0)}}function Ec(t,e,n,i,s){let r=t.grid.get(Ii(n,i));if(!r)return 1/0;let a=1/0;for(let o of r){if(t.time-o.age>Qt||(o.rider===e||o.rider===e.simulation)&&e.distance-o.d<4)continue;let l=n-o.x,c=i-o.z,u=$((l*o.dx+c*o.dz)*o.inv,0,1),f=s-o.y-(o.to.y-o.y)*u,p=o.normal||o.to.normal;if(p){let h=l-u*o.dx,g=c-u*o.dz,v=f+.95,m=$(h*p.x+v*p.y+g*p.z,0,ft);a=Zn(a,(h-p.x*m)**2+(g-p.z*m)**2+(v-p.y*m)**2);continue}f>ft||f<-1.84||(a=Zn(a,(l-u*o.dx)**2+(c-u*o.dz)**2))}return a}function If(t,e,n){let i=rn(24,e.speed),s=qe(e,t),r=$e(e,t),a=Ji(r)||1,o=$((ve(r)-2)/rn(26,t.speed),.1,3);for(let c=0;c<4;c++){let u=$(i*o+n-s,-70,70);o=$($i(u,r)/rn(29,t.speed),.12,3.8)}let l=i*o+n;return mn(e,l,-a*$(10-ve(r)*.35,0,9))}function FE(t,e){let n=t.target||e.me,i=We(t,n),s=qe(n,t),r=$e(n,t),a=!1,o=!1,l=!1,c=!1,u,f=t.task?.active&&t.task.phase==="dropCut";if(f)u=t.task.goal,c=!!t.task.jump&&!t.air,a=t.task.boost,l=t.task.coast,o=t.task.slow;else if(t.elite&&t.role==="evade")u=mn(t,38,0);else if(t.role==="evade"){let m=1/0,d=1/0,x=1/0;for(let _ of e.bikes)if(_.alive&&_.team!==t.team&&ve(_.y-t.y)<4){let y=qe(t,_),M=$e(t,_);if(y+rn(0,_.speed-t.speed)*.45<-4||y>25)continue;M<0?m=Zn(m,ve(M)):d=Zn(d,M),y>0&&ve(M)<4&&(x=Zn(x,y))}(m<12&&d<12||Zn(m,d)<5.2&&x<21)&&(t.runUntil=e.time+1.25),a=t.runUntil>e.time,x<8&&Zn(m,d)<3&&(a=!1),u=mn(t,38,0),He(...u)<mt+4&&(u=[0,0])}else if(t.air&&t.takeoff?.dive&&t.y>(t.layout?.base??0)+1.8){let m=Math.min(t.takeoff.y-2,n.air?Math.max(3.35,n.y):4.15),d=(t.vy+Math.sqrt(Math.max(0,t.vy**2+52*(t.y-m))))/26,x=ve(r)/Math.max(.055,d),_=ve(ya(t.yaw-n.yaw)),y=x/rn(.54,_);o=t.speed>y+2.4,l=y<36,a=y>46,u=mn(t,30,0)}else if(!t.air&&t.deck.axis&&t.f.y>0){let m=t.deck;u=m.axis==="x"?[t.f.x>0?m.x1+8:m.x0-8,(m.z0+m.z1)/2]:[(m.x0+m.x1)/2,t.f.z>0?m.z1+8:m.z0-8]}else if(t.role==="drop"&&dy(t)){let m=t.district&&Mm(t);u=t.district?m?[m.x+m.fx*90,m.z+m.fz*90]:mn(t,40,0):ve(t.x)>135?[Ji(t.x)*71,Ji(t.z)*43]:[0,Ji(t.z)*55]}else if(t.role==="drop"&&t.y>n.y+5){let m=(3.4+Math.sqrt(11.559999999999999+52*rn(0,t.y-n.y-4.4)))/26,d=If(t,n,25+t.style*3),x=qe(n,t),_=x/rn(23,n.speed),y=ya(t.yaw-n.yaw),M=ve(y)>.46,A=t.deck;if(!t.air&&_>m+1.48&&!M){if(u=mn(t,34,0),A.road){let b=A.road,E=Ji(t.f.x*b.dx+t.f.z*b.dz)||1,T=b.point(b.s(t.x,t.z)+34*E,$(b.w(t.x,t.z),-9,9));u=[T.x,T.z]}}else{u=d;let b=t.x+t.f.x*4.85,E=t.z+t.f.z*4.85;!t.air&&Jt(t,b,E,t.y+.1).height(b,E)<t.y-5&&(c=ve(r)>14&&ve(r)<64,o=ve(r)<24,a=ve(r)>38)}}else if(t.task?.active){if(t.task.drive&&t.task.expires>e.time&&!t.air)return t.aim=t.task.goal,t.dropOK=!1,{...t.task.drive};u=t.task.goal,a=t.task.boost,l=t.task.coast,o=t.task.slow,c=!!t.task.jump&&!t.air&&t.jumpLock<=0&&t.energy>=.32}else if(Li(t)){let m=_m(t,n,e,s,r,i);u=m.goal,a=m.boost||i>35&&qe(t,n)>5&&!m.slow,o=m.slow}else if(t.role==="left"||t.role==="right"){let m=t.role==="left"?-1:1,d=$(2.35+rn(0,i-6)*.18,2.4,10.5),x=$((ve(r)-d)/30+.32,.28,1.8),_=rn(23,n.speed)*x+5;s>_-2&&ve(r)>9&&(_=s+rn(3,18-ve(r)*.3)),u=mn(n,_,d*m),o=s>7&&ve(r)<13&&t.speed>n.speed+3,l=s>5&&ve(r)<14&&n.speed<40,a=s<-7&&i>15}else t.role==="cross"?(!t.cut||e.time>t.cut.until||t.cut.target!==n?(u=If(t,n,15+3*t.style),ve(r)<9&&s>4&&ve(ya(n.yaw-t.yaw))>.48&&(t.cut={goal:mn(t,33,0),until:e.time+.56,target:n})):u=t.cut.goal,a=ve(r)>48&&s<35):(u=If(t,n,5+3*t.style),a=i>44&&s<0);if(!t.district&&!t.air&&!t.deck.axis&&t.y<1&&n.y>9&&i>60&&t.role!=="evade"){let m=Ji(t.x)||1,d=Ji(t.z)||1;ve(t.x)>70?u=ve(t.x)>129&&ve(ve(t.z)-43)<16?[m*71,d*43]:[m*146,d*43]:u=ve(t.z)>129&&ve(t.x)<18?[0,d*66]:[0,d*146]}if((t.elite||t.push&&t.role==="hunt")&&!t.task?.active&&!t.air&&!t.deck.axis&&!Li(t)&&t.role!=="evade"&&ve(t.y-n.y)<3)if(i<50&&(s>3||t.role==="hunt"||t.role==="cross")){let m=_m(t,n,e,s,r,i);u=m.goal,a=m.boost,o=!!m.slow}else s<0&&i>25&&(a=!0);let p=e.mode===1&&t.team===1,h=(Li(t)||p||gy(e))&&!t.task?.active&&t.role!=="evade"&&!t.levelOrder;if(t.dropOK=!!f||h&&e.time<t.regroupUntil&&n.y<t.y-8,!f&&t.district&&!t.air&&!t.deck.axis&&!(e.time<t.regroupUntil)){let m=Math.round((t.y-(t.layout?.base??0))/16);t.perch=Zn(t.layout?.top??2,t.levelOrder??ly[t.i%ly.length]),t.tier!==void 0&&m<t.tier&&(t.perchAt=e.time+12),t.tier=m;let d=!h&&!t.task?.active&&m<t.perch&&e.time>(t.perchAt||0)&&i>45,x=t.task?.phase==="rimClimb"||!t.task?.rim&&n.y>t.y+8&&!(n.air&&n.vy<0)&&!(h&&(n.bank||n.air||n.deck.axis&&n.f.y<0));h&&!x&&(t.climb=null);let _=n.y<t.y-8&&$i(n.x-t.x,n.z-t.z)<50+(t.y-n.y)*1.5;if(x||d&&n.y<t.y+8&&!_){let y=Mm(t);y?u=[y.x+y.fx*60,y.z+y.fz*60]:u=LE(t,n,e)||u}else if(n.y<t.y-8&&t.deck.h>(t.layout?.base??0)+1){let y=$i(n.x-t.x,n.z-t.z),M=t.deck;M.cuts?(t.dropOK=!0,u=cy(t,n)||u):y<(m===t.perch?30:50)+(t.y-n.y)*1.5?(t.dropOK=!0,t.role!=="drop"&&(u=cy(t,n)||u)):h?(t.dropOK=!0,u=If(t,n,0)):Jt(t,n.x,n.z,t.y+.1).height(n.x,n.z)>t.y-1?u=[n.x,n.z]:u=[$(n.x,M.x0+14,M.x1-14),$(n.z,M.z0+14,M.z1-14)]}}if(n.bank&&!t.task?.rim&&!t.air&&t.y>=0&&t.task?.phase!=="insideLine"&&t.task?.phase!=="relay"){let m=$(i/rn(34,t.speed),.28,3.8)*n.speed+24,d=Tt(n.bank.s+m*n.bank.dir);u=[d.x+d.dx*5,d.z+d.dz*5],a=i>68,o=l=!1}t.aim=u;let g=PE(t,...u),v=$(g*1.94-t.turn*.16,-1,1);return!t.air&&ve(g)>1.24&&t.speed>38&&(o=!0),(t.brakeTime>=.165||e.time<t.releaseUntil||t.speed<30)&&(o=!1),a=a&&(t.air||ve(g)<.8),t.brakeTime&&!o&&!t.air&&(l=!1),{steer:v,gas:!l,brake:!!o,boost:a&&!o,jump:c}}var OE=Fn.filter(t=>t.axis);function hy(t,e,n){if(n>17||rn(ve(t),ve(e))<108&&n<8)return!1;for(let i of OE){if(t<i.x0-1.6||t>i.x1+1.6||e<i.z0-1.6||e>i.z1+1.6)continue;let s=i.height(t,e)-n;if(s>.46&&s<4.6)return!0}return!1}function gn(t,e,n,i,s){let r=t.x,a=t.z,o=t.yaw,l=t.speed,c=t.turn,u=t.y,f=n.jump?t.task?.phase==="dropCut"&&t.dropOK?3.4:15.8:t.vy,p=t.air||n.jump,h=.04,g=t.brakeTime,v=t.f.y,m=n.jump?34:t.elite?30:26,d=!t.elite&&lm(t,e)&&ve(e.me.turn)>.5&&!t.air&&!e.me.air&&!t.bank&&!t.deck.axis&&!t.deck.road&&We(t,e.me)<50,x=0,_=!t.district||t.dropOK||t.y<8||t.air;for(let y=1;y<=m;y++){let M=y*h,A=n.hook?M<n.hook?n.steer:M<n.hook*2+.06?-n.steer:0:y<=(n.bend?21:11)?n.steer:0;c+=(A-c)*(A*c<0?.45:.33);let b=n.hook?M>=n.hook&&M<n.hook+.13:n.brake&&g<.18&&y<=5;g=b?g+h:0,l=Gs(l,b,n.boost,n.gas,h),o+=c*ln(l,p,g)*h;let E=ya(o),T=-_a(o),S=r,I=a,N=u,D=l*h*(p?1:Math.sqrt(rn(.52,1-v*v)));r+=E*D,a+=T*D;let F=Jt(t,r,a,u+(p?.12:1.54)),U=F.height(r,a),k=U>u+.57&&!p&&F.axis&&!F.contains(S,I);p||U<u-1.82?(p=!0,f-=26*h,u+=f*h,f<0&&u<U&&(u=U,p=!1,f=0)):(u=U,v=(u-N)/(h*l),f=$((u-N)/h,-7,8));let C=He(r,a)-mt;!_&&u<t.y-4&&(_=!0,x+=10),t.elite&&(!t.district&&y>6&&hy(r+E*4,a+T*4,u)&&(x+=9),C<28&&y>8&&(x+=(28-C)*.045));let O=Zn(Ec(e,t,r+E*1.3,a+T*1.3,u),Ec(e,t,(r+S)*.5+E,(a+I)*.5+T,(u+N)*.5));if(O<.89||C<2.4||k||(t.district?Cf(t,r,a,u,E,T):!p&&(Jp(r,a,u)||hy(r,a,u))))return{cost:x+40+(m+1-y)*7,at:M,wall:O<.89};(C<7||O<4)&&(x+=.53),!t.elite&&t.role==="duel"&&C<21&&y>10&&(x+=(21-C)*.027);for(let V of i){if(s&&(y===8||y===18)&&V.team!==t.team){let re=V.x+V.f.x*V.speed*M,he=V.z+V.f.z*V.speed*M,pe=V.air?V.y+V.vy*M-13*M*M:V.y,j=$i(r-re,a-he)+Zn(4,ve(u-pe)),X=y===8?0:1;s[X]=Zn(s[X],j)}if(ve(V.y-u)>3.1||M>.28&&M<=.75&&t.task?.mate===V.i&&t.task.expires>e.time&&V.task?.mate===t.i&&n.steer===t.task.drive.steer&&!!n.gas==!!t.task.drive.gas&&!!n.boost==!!t.task.drive.boost&&!!n.brake==!!t.task.drive.brake&&!n.jump||t.role==="evade"&&t.f.dot(V.f)>.73&&ve($e(t,V))>2.05)continue;let W=(r-V.x)*V.f.x+(a-V.z)*V.f.z,Q=ve((r-V.x)*V.f.z-(a-V.z)*V.f.x);if(V.team===t.team&&M<.69&&Q<2.1&&W>V.speed*M+1.6&&W<V.speed*(M+.43)&&ve(E*V.f.z-T*V.f.x)>.46&&(x+=7),!(Q>3.1||W<-2.7)){if(Q<(t.elite?1.7:1.04)&&W<V.speed*M-1.2&&W>0&&M<(d&&V===e.me?.32:t.elite?.76:.67))return{cost:x+42+(m+1-y)*5,at:M,wall:!0};ve(W-V.speed*M)<3.2&&M<.52&&(x+=Q<1.22?11:1.25)}}}return{cost:x,at:1/0}}function BE(t,e,n,i,s){if(t.role!=="evade"&&t.role!=="attack"||!e.district||t.bank||t.deck.axis||t.deck.road||t.air||n.jump||n.brake||ve(n.steer)>.6)return n;let r=1/0,a=1/0,o=0,l=!1;for(let v of i){if(v.team===t.team||ve(v.y-t.y)>2.8||_a(v.yaw-t.yaw)<.68)continue;let m=qe(t,v),d=$e(t,v);if(m+rn(0,v.speed-t.speed)*.45<-5||m>17||ve(d)>11)continue;let x=d+ya(v.yaw-t.yaw)*v.speed*.32,_=Zn(ve(d),ve(x))+rn(0,ve(m)-7)*.4;d<0?r=Zn(r,_):a=Zn(a,_),_<4.8&&(ve(d)-ve(x)>.55||ve(d)<3.6)&&(l=!0),m>2&&m<15&&_<4.5&&(o=Ji(d))}let c=rn(r,a)<7;if(!c&&!l)return n;let u=[n],f=r>a?-1:1,p={gas:!0,boost:s};u.push({...p,steer:n.steer}),(!c||rn(r,a)>5.5)&&u.push({...p,steer:f*.33}),c&&o&&t.jumpLock<=0&&t.energy>=.32&&He(t.x,t.z)>45&&u.push({gas:!0,boost:s&&t.energy>.56,steer:o*.72,jump:!0});let h=-1/0,g=n;for(let v of u){let m=[12,16],d=gn(t,e,v,i,m);if(d.at!==1/0)continue;let x=m[0]*.4+m[1]-d.cost*.35-ve(v.steer-n.steer)*4+(v.boost?.85:0)-(v.jump?3:0);x>h&&(g=v,h=x)}return g}function VE(t,e){let n=!1,i=!1;for(let s of e.bikes){if(!s.alive||s.team===t.team||ve(s.y-t.y)>3||s.f.dot(t.f)<.65||ve(qe(t,s))>12)continue;let r=$e(t,s);ve(r)>8||(r<0?n=!0:i=!0)}return n&&i}function Go(t,e){t.role==="attack"&&!(e.time<t.escapeAfter)&&VE(t,e)&&(t.openLaneUntil=e.time+1.35,t.escapeAfter=e.time+4,t.counter=t.slash=t.gambit=t.plan=null);let n=t.role==="attack"&&e.time<t.openLaneUntil;n&&(t.role="evade");let i=GE(t,e);n&&(t.role="attack");let s=i.boost&&!i.brake&&on(t);return t.boost&&!s&&(t.boostAfter=e.time+(e.time<t.burstUntil?1.2:.6),t.boostRequest=null),!t.boost&&s&&(t.burstUntil=e.time+.3),i.boost&&!s?{...i,boost:!1}:i}var gy=t=>t.district&&t.mode===0&&t.left<=4;function HE(t,e){let n=t.target;return!Li(t)&&t.role!=="hunt"||t.task?.active||t.shortcut||!n?.alive||t.air||n.air||n.bank||t.deck.axis||n.deck.axis||t.deck.road||n.deck.road||ve(t.y-n.y)>3||We(t,n)>42?(t.paceRival=null,!1):((t.paceRival!==n.i||e.time-t.paceSeen>.3)&&(t.paceRival=n.i,t.parallelSince=e.time,t.cutUntil=0),t.paceSeen=e.time,e.time<t.cutUntil?!0:(t.f.dot(n.f)<.75&&(t.parallelSince=e.time),e.time-t.parallelSince<(Li(t)?1.35+t.style*.3:3.5+t.style)?!1:(t.cutUntil=e.time+1.4,t.parallelSince=t.cutUntil,!0)))}function GE(t,e){if(t.bank){let g=t.bank,v=t.target,m=(v?.x??0)-t.x,d=(v?.z??0)-t.z,x=m*g.dx+d*g.dz,_=m*g.tx+d*g.tz,y=g.age>1.1&&x>14&&x<114&&_>0&&ve(_-x)<39,M=Tt(g.s+g.dir*t.speed*.36),A=Ec(e,t,M.x,M.z,t.y)<1.9;return y||A||g.age>(Li(t)?2.1:5.3)||g.age>1.7&&_<-40&&!g.bend?(t.plan=null,{gas:!0,steer:g.dir,jump:(A||y&&x>34)&&t.jumpLock<=0&&t.energy>=.32}):{gas:!0,steer:0,boost:t.elite&&(t.boost||t.energy>.68)}}if(t.task?.phase!=="insideLine"&&!t.air&&t.district&&t.speed>Yp&&t.bankLock<=0&&Math.abs(t.y)<.05){let g=He(t.x,t.z);if(g<34){let v=Tt(Rn(t.x,t.z)),m=-t.f.x*v.dx-t.f.z*v.dz;if(m>.15&&m<.73&&(t.target?.bank||t.role==="evade"||g<23||t.elite)){let d=Ji(t.f.x*v.dz-t.f.z*v.dx),x=$((m-.44)*d*2,-.48,.48);if(Ec(e,t,t.x+t.f.x*9,t.z+t.f.z*9,t.y)>2)return t.plan=null,{gas:!0,steer:x}}}}if(t.plan&&e.time<t.decision)return t.plan;if(!t.squad.commander&&!t.task&&t.elite&&!Li(t)){let g=t.target,v=g?.alive?We(t,g)-10:1/0;for(let m of e.bikes)if(m.alive&&m.team!==t.team){let d=We(t,m)-(m.jumpLock>2?12:0);d<v&&d<49&&(g=m,v=d)}t.target=g}let n=(Li(t)||gy(e))&&HE(t,e);if(t.push=n||t.role==="duel"&&e.time-e.duelSince>(t.elite?3:4)||!!t.elite&&t.role==="hunt",t.counter&&e.time>=t.counter.at&&e.time<t.counter.end&&!t.air){let g={steer:t.counter.steer,brake:e.time<t.counter.at+.13,gas:!0};if(gn(t,e,g,[]).at>.28)return t.decision=e.time+.045,t.plan=g}let i=zE(t,e),s=t.task?.active||i||n?null:sy(t,e),r=e.bikes.filter(g=>g.alive&&g!==t&&ve(g.x-t.x)<72&&ve(g.z-t.z)<72),a=on(t),o=BE(t,e,s||FE(t,e),r,a);t.boost&&e.time<t.burstUntil&&o.gas&&!o.brake&&!o.jump&&!t.task?.active&&ve(o.steer)<.6&&(o.boost=!0),(!a||o.brake)&&(o.boost=!1);let l=gn(t,e,o,r),c=o,u=l.cost,f=!t.air&&t.jumpLock<=0&&t.energy>.32;if(l.wall&&l.at>.49&&f&&t.role==="evade"&&(u=0),t.role==="evade"&&l.at===1/0&&u<10&&(u=0),l.wall&&l.at<=.49&&l.at>=(t.elite?.3:.21)&&f){let g={...o,jump:!0,brake:!1};gn(t,e,g,r).at>1.12&&(c=g,u=0)}if(u>4){for(let g of[-1,-.54,0,.54,1])for(let v of[!1,!0]){if(v&&(t.brakeTime>=.19||t.speed<29||e.time<t.releaseUntil&&l.at>.36))continue;let m={steer:g,brake:v,gas:!0},d=gn(t,e,m,r).cost+ve(o.steer-g)*3+(v?3:0)+ve(t.turn-g)*.75;d<u&&(c=m,u=d)}if(u>18&&f&&t.role!=="evade")for(let g of[o.steer,-1,1]){let v={steer:g,jump:!0,gas:!0},m=gn(t,e,v,r).cost+12+ve(o.steer-g)*2;m<u&&(u=m,c=v)}}let p=t.target;if(!s&&(Li(t)||t.elite&&!t.task?.active)&&!t.air&&!p.air&&!t.deck.axis&&!p.deck.axis&&!c.jump&&ve(t.y-p.y)<2&&We(t,p)<50&&u<25){let g=Do(p),v=t.apex?r.filter(x=>x!==p&&!x.air&&!x.bank&&ve(x.y-t.y)<2&&We(t,x)<25&&qe(x,t)>1).map(x=>({paths:Do(x),weight:x.jumpLock>1?1.45:.9})):null,m=x=>{let _=No(t,x,g);if(v)for(let y of v)_+=y.weight*No(t,x,y.paths);return _*4.6-.42*ve(x.steer-t.turn)-.5*ve(x.steer-o.steer)},d=rn(.48,m(c));for(let x of t.elite?[-1,-.82,-.62,-.35,0,.35,.62,.82,1]:[-1,-.55,0,.55,1])for(let _=0;_<3;_++){if(_===1&&(!a||t.speed>55)||_===2&&(t.speed<33||t.brakeTime>=.165||e.time<t.releaseUntil))continue;let y={steer:x,gas:!0,boost:_===1,brake:_===2},M=m(y);if(M<=d+.05)continue;let A=gn(t,e,y,r);if(A.at!==1/0||A.cost>9)continue;let b=M-.36*A.cost;b>d+.05&&(c=y,d=b)}}if(!t.elite&&t.push&&!c.jump&&!t.air&&ve(t.y-p.y)<3){let g=qe(p,t),v=$e(p,t);if(g>4&&g<32&&ve(v)<22&&_a(p.yaw-t.yaw)>.2){let m={steer:-Ji(v||1),gas:!0,brake:t.speed>32&&t.brakeTime<.15,boost:!1};gn(t,e,m,r).at>.75&&(c=m)}}if(!s&&(Li(t)||t.elite&&!t.task?.active)&&!c.jump&&!t.air&&ve(t.y-p.y)<2&&!t.deck.axis&&!p.air){let g=qe(p,t),v=$e(p,t);if(g>5&&g<34&&ve(v)>2.25&&ve(v)<17&&_a(p.yaw-t.yaw)>.86&&!(e.time<t.rearm)){let m=Do(p),d=1.15;for(let x of[.27,.32,.37,.42,.47,.52]){let _={steer:-Ji(v),gas:!0,hook:x},y=No(t,_,m);y>d&&gn(t,e,_,r).at===1/0&&(c=_,d=y)}c.hook&&(t.counter={steer:-c.steer,at:e.time+c.hook,end:e.time+c.hook*2},t.rearm=t.counter.end+.35)}}if(Li(t)&&!c.jump&&!t.air&&ve(t.y-p.y)<2&&_a(p.yaw-t.yaw)>.86&&qe(p,t)<8&&qe(p,t)>-38&&ve($e(p,t))<19&&a&&!c.brake&&ve(c.steer)<.48){let g={...c,boost:!0,gas:!0};gn(t,e,g,r).at===1/0&&(c=g)}if(!s&&!t.task?.active&&t.elite&&!t.air&&!c.jump&&!c.hook&&!c.brake&&ve(o.steer)<.48&&a&&We(t,p)<65){let g={...c,gas:!0,boost:!0};gn(t,e,g,r).at===1/0&&(c=g)}let h=e.mode===1&&t.task?.active;if(t.elite&&!h&&!c.hook&&!t.deck.axis){let g=gn(t,e,c,r);if(g.at<.94||c.jump||g.cost>6||t.air&&t.vy<0){let v=d=>{let x=gn(t,e,d,r),_=ve(d.steer-t.turn)*.47+ve(d.steer-o.steer)*1.8;return(x.at===1/0?Math.min(x.cost,22):85+145*rn(0,1.42-x.at))+_+(d.jump?8:0)+(d.brake?2:0)},m=v(c);if(m>5)for(let d of[-1,-.82,-.6,-.33,0,.33,.6,.82,1])for(let x=0;x<4;x++){if(x===1&&(t.speed<30||t.brakeTime>.16)||x===2&&!f||x===3&&(t.air||Math.abs(d)<.8))continue;let _={steer:d,gas:!0,brake:x===1,jump:x===2,bend:x===3},y=v(_);y<m&&(m=y,c=_)}}}if(!t.boost&&c.boost&&!c.jump&&t.role!=="evade"){if(t.boostRequest??(t.boostRequest=e.time),e.time-t.boostRequest<.1){let g={...c,boost:!1};gn(t,e,g,r).at===1/0&&(c=g)}}else t.boostRequest=null;if(c=Nv(t,e,c,l,r,gn),t.elite||t.task?.pair){let g=ay(t,e,c,r,gn);g!==c&&(t.mistake=null),c=g}return t.braking&&!c.brake&&(t.releaseUntil=e.time+.39),t.decision=e.time+(l.wall||c.brake||Li(t)?.048:.084)+.009*t.style,t.elite&&(t.decision=e.time+(t.decision-e.time)*.7),t.escapeUntil>e.time&&(t.decision=t.escapeUntil),c.hook&&(t.decision=t.counter.at),t.mistake?.until>e.time&&(t.decision=Zn(t.decision,t.mistake.until)),t.plan=c}var Sm={ambush:[w("\u524D\u8DEF\u8BBE\u4F0F","Ambush"),90,24],attack:[w("\u4E3B\u52A8\u622A\u51FB","Intercept"),16,0],duel:[w("\u6B8B\u5C40\u5BF9\u51B3","Duel"),16,0],break:[w("\u62C9\u5F00\u7A81\u56F4","Break free"),38,14],relief:[w("\u63A9\u62A4\u622A\u51FB","Cover"),30,0],press:[w("\u8D34\u8EAB\u538B\u8FEB","Pressure"),10,4],catch:[w("\u843D\u70B9\u622A\u51FB","Intercept"),55,0],seal:[w("\u4FA7\u8DEF\u5C01\u9501","Block side"),26,-6],mark:[w("\u5206\u5934\u76EF\u9632","Mark"),18,5],reserve:[w("\u7EB5\u6DF1\u8865\u9632","Backstop"),66,12],left:[w("\u5DE6\u7FFC\u5305\u5939","Left flank"),26,-13],right:[w("\u53F3\u7FFC\u5305\u5939","Right flank"),26,13],cross:[w("\u524D\u65B9\u6A2A\u5207","Cut across"),46,0],drop:[w("\u9AD8\u5904\u98DE\u964D","Dive"),18,0],runner:[w("\u7ED5\u8DEF\u622A\u51FB","Flank"),70,0],hunt:[w("\u6B63\u9762\u8FFD\u51FB","Pursue"),14,0],evade:[w("\u62C9\u5F00\u8DDD\u79BB","Evade"),-40,0]},Lr={rimEntry:w("\u62A2\u5148\u4E0A\u5899","Wall entry"),rimSweep:w("\u722C\u5899\u5C01\u7EBF","Wall sweep"),rimReturn:w("\u79BB\u5899\u6362\u4F4D","Exit the wall"),rimRelay:w("\u5185\u5708\u63A5\u529B","Inside relay"),rimClimb:w("\u51FA\u96A7\u9053\u63A5\u5E94","Return to street"),rimLanding:w("\u622A\u51FB\u79BB\u5899","Cover wall exit"),rimVault:w("\u8D8A\u8FC7\u961F\u53CB\u5149\u5899","Vault the team trail"),rimGuard:w("\u5730\u9762\u8865\u9632","Guard the landing"),relay:w("\u5F2F\u9053\u63A5\u529B","Bend relay"),rush:w("\u9519\u901F\u62A2\u4F4D","Surge past"),escortPass:w("\u63A9\u62A4\u8D85\u8F66","Supported pass"),cut:w("\u524D\u65B9\u6A2A\u5207","Cut across"),evade:w("\u907F\u9669\u6362\u7EBF","Change line"),post:w("\u62A2\u5360\u4F0F\u51FB\u70B9","Stage ambush"),spring:w("\u6A2A\u5207\u5C01\u8DEF","Spring trap"),merge:w("\u8F6C\u5165\u8DDF\u9632","Shadow"),vault:w("\u8DC3\u5899\u6362\u4FA7","Vault"),peel:w("\u4E24\u7FFC\u8BA9\u7EBF","Peel off"),dropCut:w("\u98DE\u964D\u6A2A\u5207","Dive cut"),rescue:w("\u622A\u51FB\u89E3\u56F4","Rescue"),screen:w("\u4FA7\u7FFC\u63A9\u62A4","Screen"),insideLine:w("\u5185\u7EBF\u63A5\u5E94","Inside line"),leap:w("\u7A7A\u4E2D\u622A\u51FB","Air cut"),landing:w("\u5C01\u5835\u843D\u70B9","Trap landing"),wait:w("\u7B49\u5F85\u63A5\u5E94","Wait"),cover:w("\u9884\u5224\u8DF3\u8DC3","Cover jump"),pincerLeft:w("\u5DE6\u4FA7\u903C\u8FD1","Close left"),pincerRight:w("\u53F3\u4FA7\u903C\u8FD1","Close right"),pairCut:w("\u62A2\u5148\u6A2A\u5207","Cut ahead"),stageLanding:w("\u51C6\u5907\u622A\u843D","Cover drop"),guardJump:w("\u63A5\u5E94\u9632\u8DF3","Guard jump"),guardTurn:w("\u5C01\u5835\u8F6C\u5411","Block turn"),yield:w("\u9519\u5F00\u8BA9\u884C","Yield")};function xy(t,e=t.role){return e===t.role&&t.huntOrder&&Lr[t.huntOrder]?Lr[t.huntOrder]:e===t.role&&t.yieldUntil>t.clock?w("\u9519\u5F00\u8BA9\u884C","Yield"):e===t.role&&t.levelOrder&&!t.task?.active&&t.climb&&t.climb.seen>=t.clock-.12?t.layout?.base<0?w("\u8FD4\u56DE\u5730\u9762","To street"):t.levelOrder===2?w("\u9AD8\u4F4D\u8FC2\u56DE","High route"):w("\u4E2D\u5C42\u8FC2\u56DE","Mid route"):e===t.role&&t.task?.active&&Lr[t.task.phase]?Lr[t.task.phase]:Sm[e]?.[0]}var Tm=120,{abs:WE,hypot:XE,min:vy,max:qE,round:YE}=Math,yy=new Set(["cut","spring","pairCut","dropCut","leap","landing"]);function _y(t){if(t.mode!==1||!t.district||t.replay||t.classic||t.archived)return null;let e=t.squads[1],n=t.me,i=[],s=[],r=t.bikes.map(()=>[]),a=[],o=[],l=[],c=t.bikes.map(v=>v.energy),u=0,f;function p(v,m){let d=v.i,x=r[d],_=v.task?.active?v.task.phase:"approach",y=x.at(-1);(!y||y.role!==v.role||y.phase!==_)&&(y={id:i.length,i:d,role:v.role,phase:_,start:m,end:m,closest:1/0,allyGap:1/0,supported:0,near:0,energyIn:c[d],jumps:0,boosted:0,braking:0,orders:{},victims:[]},x.push(y),i.push(y)),y.end=m,y.energyOut=c[d]=v.energy,v.boost&&y.boosted++,v.braking&&y.braking++,v.huntOrder&&(y.orders[v.huntOrder]=1+(y.orders[v.huntOrder]||0)),v.takeoff?.time===t.time&&(y.jumps++,y.launch??(y.launch=m)),a[d]&&!v.air&&(y.landing=o[d]=m),a[d]=v.air;let M=v.p.distanceTo(n.p);y.entryGap??(y.entryGap=M),y.exitGap=M,M<y.closest&&(y.closest=M,y.nearest=m);let A=M<=35;A&&y.near++;let b=!1,E=!1;for(let F of e)F===v||!F.alive||(E=!0,y.allyGap=vy(y.allyGap,v.p.distanceTo(F.p)),A&&F.p.distanceToSquared(n.p)<=50**2&&(b=!0));b&&y.supported++,A&&E&&!b&&(y.alone=(y.alone||0)+1);let T=l[d],S=v.trail.at(-1);if(!S||S.age!==t.time||(l[d]=S,!T||M>64))return;let I=$e(n,T),N=$e(n,S),D=qe(n,S);if(!(I<0==N<0||D<1.6||D>60||WE(N-I)<.46*XE(T.x-S.x,T.z-S.z))&&(y.crossings=(y.crossings||0)+1,!y.cross)){y.cross=m;for(let F=x.length-2;F>=0&&m-x[F].end<=60;F--){let U=x[F];yy.has(U.phase)&&!U.cross&&(U.followThrough??(U.followThrough=m))}y.lead=D,y.height=S.y-n.y}}function h(v,m,d){let x=v.i,_=v.killer,y=v.strike?.age,M=y==null?m:qE(1,vy(m,YE(y*Tm))),A=_>0?r[_].findLast(T=>T.start<=M&&M<=T.end):null,b={i:x,tick:m,owner:_,emitted:M,source:A?.id,type:v.fall?"fall":v.strike?"wall":"terrain",cause:v.cause,loss:_<0?"terrain":_===x?"self":_===0?"opponent":"friendly",age:y==null?null:t.time-y,afterExit:_>0&&t.bikes[_].deadAt<t.time,air:!!v.air,sinceLanding:v.air||!o[x]?null:(m-o[x])/Tm,lock:v.jumpLock,energy:v.energy,speed:v.speed};if(!x){b.loss=null,f=b,A&&(A.block=b);return}let E=r[x].at(-1);b.row=E.id,b.task=E.phase==="approach"?E.role:E.phase,b.remaining=d,E.loss=b,s.push(b),A&&_!==x&&A.victims.push(b)}function g(){let v=t.stepN;if(v<=u)return;u=v;for(let d of e)(d.alive||d.deadAt===t.time)&&p(d,v);let m=e.reduce((d,x)=>d+Number(x.alive),0);for(let d of e)d.deadAt===t.time&&h(d,v,m);n.deadAt===t.time&&h(n,v,m)}return{rows:i,losses:s,sample:g,get finish(){return f}}}function Ma(t){return t.loss?t.loss.loss:t.victims.length?"source":t.block?null:t.alone>=Tm&&!t.supported?"alone":!t.cross&&!t.followThrough&&(yy.has(t.phase)||(t.orders.cut||0)>=30)&&t.end-t.start+1>=36&&t.closest<30?"miss":null}function zr({tape:t,tasks:e}){let n=t.map(()=>0),i=e.map(()=>0);return(s,r)=>{let a=s.i,o=e[a][i[a]];if(o?.[0]===r.stepN){i[a]++;let[,f,p,h,g,v]=o;s.target=r.bikes[f],s.role=p,s.task=h?{active:!0,phase:h,goal:g==null?null:[g,v]}:null}let l=t[a][n[a]];if(l?.[0]!==r.stepN)return s.intent;n[a]++;let[,c,u]=l;return{steer:c,gas:!!(u&1),brake:!!(u&2),boost:!!(u&4),jump:!!(u&8)}}}var Sy=120,Am=()=>{},jE=[6,12,24,36,54,78,108,144,180],Ty=[];for(let t of["turn","brake","boost","jump"])for(let e of[0,-1,1,-.5,.5])Ty.push({action:t,steer:e});function My(t,e){let n=t.restore(Am);n.stepN=e.stepN,n.time=e.time;let i=new Map;for(let r of e.bikes){let a=n.bikes[r.i];Object.assign(a,r,{squad:a.squad,p:r.p.clone(),f:r.f.clone(),u:r.u.clone(),r:r.r.clone(),wallStart:r.wallStart?.clone(),parts:null,bank:r.bank?{...r.bank}:null,flare:null,trail:[]});for(let o of r.trail){let l=o.clone();l.age=o.age,l.d=o.d,l.cap=o.cap,l.normal=o.normal,o.to&&(l.rider=a,l.dx=o.dx,l.dz=o.dz,l.inv=o.inv,i.set(o,l));let c=a.trail.at(-1);c&&(c.to=l),a.trail.push(l)}}for(let[r,a]of e.grid){let o=[];for(let l of a){let c=i.get(l);c&&o.push(c)}o.length&&n.grid.set(r,o)}let s=t.tape.map(r=>r.filter(([a])=>a>n.stepN));return n.replay=zr({tape:s,tasks:s.map(()=>[])}),n}function Ay(t,e,n){let i=t.replay,s=t.bikes[e.i],r={i:e.i,intent:s.intent},{action:a,steer:o,start:l,frames:c}=n;return t.replay=(u,f)=>u!==s?i(u,f):(r.intent=i(r,f),f.stepN>e.tick?{steer:0,gas:!0}:f.stepN<l||f.stepN>=l+c?r.intent:{gas:!0,steer:o,boost:a==="boost",brake:a==="brake",jump:a==="jump"&&f.stepN===l}),t}function Em(t,e,n){return{restore:i=>Ay(t.restore(i),e,n)}}function wy(t,e,n){return e.bikes[n.i].alive&&e.squads[1].every(i=>i.alive||i.deadAt>=(t.bikes[i.i].deadAt??1/0))}function*kf(t,e,n){for(;!t.over&&t.stepN<e&&t.bikes[n].alive;)t.step(1/Sy,null),t.stepN%48===0&&(yield)}function*Ey(t,e,n){let i=Math.min(n.tick+60,t.stepN),s=e.restore(Am),r=[];for(let o of jE.slice().reverse())o>n.tick||(yield*kf(s,n.tick-o,n.i),r.push(My(e,s)),yield);yield*kf(s,n.tick,n.i);let a=s.bikes[n.i];if(a.alive||s.stepN!==n.tick||a.killer!==n.owner)throw Error("The recorded impact could not be reproduced");for(let o of r.reverse()){let l=o.bikes[n.i];for(let c of Ty){if(c.action==="jump"&&(l.air||l.bank||l.jumpLock>1/Sy||l.energy<.32)||c.action==="boost"&&l.energy<=(l.boost?0:.14))continue;let u={start:o.stepN+1,frames:Math.min(24,n.tick-o.stepN),...c};yield;let f=Ay(My(e,o),n,u);if(yield*kf(f,i,n.i),!wy(t,f,n))continue;let p=Em(e,n,u).restore(Am);if(yield*kf(p,i,n.i),!!wy(t,p,n))return{...u,survivedThrough:p.stepN,earlyWin:p.over&&!p.me.alive}}}return null}var by=120,ZE=t=>Math.floor(t*100/by)/100,cn=t=>ZE(t).toFixed(2)+"\xA0s",ps=(t,e)=>t.bikes[e].name.replace(/^✦\s*/,""),Cy=w("\u56DB\u8F66\u590D\u76D8","Hunter review"),KE={shadow:w("\u8D34\u8EAB\u8DDF\u9632","Shadow"),overtake:w("\u8D85\u8F66\u62A2\u4F4D","Overtake"),squeeze:w("\u538B\u7F29\u4FA7\u8DEF","Squeeze"),backstop:w("\u7EB5\u6DF1\u8865\u9632","Backstop"),escape:w("\u8131\u79BB\u5305\u5939","Break away")},Rm=t=>Lr[t.phase]||KE[t.phase]||Sm[t.role]?.[0]||w("\u63A5\u8FD1\u76EE\u6807","Approach");function JE(t,e){return e.type==="terrain"?e.cause||w("\u649E\u4E0A\u8FB9\u754C","Hit the boundary"):e.type==="fall"?w("\u78B0\u649E\u6454\u8F66 \xB7 ","Fall after contact \xB7 ")+ps(t,e.owner):e.owner===e.i?w("\u649E\u4E0A\u81EA\u5DF1\u7684\u5899","Own wall"):e.owner===0?w("\u649E\u4E0A\u5BF9\u624B\u7684\u5899","Rival wall"):w("\u649E\u4E0A\u961F\u53CB ","Hit ")+ps(t,e.owner)+w(" \u7684\u5899","\u2019s wall")}function bm(t,e){let n=e.loss;return n?JE(t,n)+w(" \xB7 \u5269\u4F59 "," \xB7 ")+n.remaining+w(" \u8F86"," left"):e.block?w("\u5C01\u9501\u5BF9\u624B","Blocked the rival"):e.victims.length?e.victims[0].type==="wall"?w("\u961F\u53CB\u649E\u4E0A\u8FD9\u6BB5\u5899","Teammate hit this wall"):w("\u78B0\u649E\u5BFC\u81F4\u961F\u53CB\u6454\u8F66","Contact caused a teammate to fall"):e.followThrough?w("\u8F6C\u5165\u4E0B\u4E00\u6BB5\u6A2A\u5207","Continued into a cut"):e.cross?w("\u8F66\u5C3E\u6A2A\u8FC7\u524D\u8DEF","Crossed the rival\u2019s heading"):Ma(e)==="alone"?w("\u8FD1\u8EAB\u65F6\u7F3A\u5C11\u63A5\u5E94","No close support"):Ma(e)==="miss"?w("\u672A\u6A2A\u8FC7\u5BF9\u624B\u524D\u8DEF","No crossing ahead"):e.launch?w("\u817E\u8DC3","Jump"):e.landing?w("\u843D\u5730","Landing"):w("\u6700\u8FD1\u76F8\u8DDD ","Closest gap ")+e.closest.toFixed(1)+" m"}function $E(t,e,n){let i=n.loss,s=[];if(i){if(i.type==="wall"){let r=e.rows[i.source];s.push(w("\u7559\u5899 ","Wall laid ")+cn(i.emitted)+(r?" \xB7 "+Rm(r):"")),s.push(w("\u5899\u9F84 ","Wall age ")+i.age.toFixed(2)+" s"),i.afterExit&&s.push(w("\u7559\u5899\u8F66\u624B\u5DF2\u51FA\u5C40","Owner already out"))}i.air?s.push(w("\u7A7A\u4E2D","Airborne")):i.sinceLanding!=null&&i.sinceLanding<.6&&s.push(w("\u843D\u5730\u540E ","After landing ")+i.sinceLanding.toFixed(2)+" s"),s.push(i.lock>0?w("\u817E\u8DC3\u51B7\u5374 ","Jump cooldown ")+i.lock.toFixed(2)+" s":i.energy>=.32?w("\u80FD\u91CF\u4E0E\u51B7\u5374\u5C31\u7EEA","Charge and cooldown ready"):w("\u817E\u8DC3\u80FD\u91CF\u4E0D\u8DB3","Low jump charge")),s.push(i.speed.toFixed(1)+"\xA0m/s")}for(let r of n.victims)s.push((r.type==="wall"?cn(r.emitted)+w(" \u7559\u5899\uFF0C"," wall \xB7 "):"")+ps(t,r.i)+" "+cn(r.tick)+w(" \u51FA\u5C40"," out"));if(n.block&&s.push((n.block.type==="wall"?w("\u7559\u5899 ","Wall ")+cn(n.block.emitted)+" \u2192 ":"")+cn(n.block.tick)+w(" \u5BF9\u624B\u51FA\u5C40"," rival out")),!i){n.followThrough&&s.push(cn(n.followThrough)+w(" \u6A2A\u8FC7\u5BF9\u624B\u524D\u8DEF"," crossed ahead")),n.cross&&s.push(cn(n.cross)+w(" \u9886\u5148 "," lead ")+n.lead.toFixed(1)+w(" m\uFF0C\u5782\u76F4\u5DEE "," m \xB7 \u0394y ")+n.height.toFixed(1)+" m"),n.launch&&s.push(w("\u8D77\u8DF3 ","Launch ")+cn(n.launch)),n.landing&&s.push(w("\u843D\u5730 ","Landing ")+cn(n.landing)),Ma(n)==="alone"&&s.push(w("\u72EC\u81EA\u8D34\u8FD1 ","Alone within 35 m for ")+cn(n.alone)+w("\uFF0C\u5BF9\u624B\u5468\u56F4 50 m \u5185\u6CA1\u6709\u961F\u53CB"," \xB7 no teammate within 50 m")),Ma(n)==="miss"&&s.push(w("\u6700\u8FD1\u76F8\u8DDD ","Closest gap ")+n.closest.toFixed(1)+w(" m\uFF0C\u672A\u5728\u524D\u65B9 60 m \u5185\u5F62\u6210\u6A2A\u5207"," m \xB7 no crossing within 60 m ahead"));for(let[r,a]of Object.entries(n.orders))r!==n.phase&&Lr[r]&&s.push(Lr[r]+" "+cn(a));n.boosted&&s.push(w("\u51B2\u523A ","Boost ")+cn(n.boosted)),n.braking&&s.push(w("\u5236\u52A8 ","Brake ")+cn(n.braking)),!s.length&&n.entryGap-n.exitGap>5&&s.push(w("\u7F29\u77ED\u8DDD\u79BB ","Closed by ")+(n.entryGap-n.exitGap).toFixed(1)+" m"),s.length||s.push(w("\u80FD\u91CF ","Charge ")+Math.round(100*n.energyIn)+"% \u2192 "+Math.round(100*n.energyOut)+"%")}return s.join(" \xB7 ")}function Ry(t,e){let n=e.loss||e.block,i=n?.tick??e.victims[0]?.emitted??e.followThrough??e.cross??e.launch??e.landing??e.nearest,s=Math.max(0,Math.min(i-300,(n?.emitted??i)-96)),r=n?n.tick:Math.min(t.stepN,i+90,t.bikes[e.i].deadAt!=null?Math.round(t.bikes[e.i].deadAt*by):1/0),a=!e.loss&&e.block&&(e.block.afterExit||i-e.end>60)?0:e.i,o=[...new Set([0,e.i,n?.owner,e.victims[0]?.i].filter(u=>u>=0&&u!==a))],l=ps(t,e.i)+" \xB7 "+Rm(e),c=[[s,w("\u52A8\u4F5C\u524D","Lead-in")+" \xB7 "+l]];return n?.type==="wall"&&n.emitted<e.start&&c.push([n.emitted,w("\u5149\u5899\u751F\u6210","Wall laid")+" \xB7 "+ps(t,n.owner)]),e.start<=i&&c.push([e.start,l]),n?.type==="wall"&&n.emitted>=e.start&&n.emitted<i-20&&c.push([n.emitted,w("\u5149\u5899\u751F\u6210","Wall laid")+" \xB7 "+ps(t,n.owner)]),c.push([i,bm(t,e)]),{tactical:!0,audit:!0,seed:t.seed,tag:cn(i),source:Cy,title:l,target:a,ids:o,cues:c,first:i,start:s,end:r,detail:bm(t,e),kinds:["audit"],marks:[{kind:"audit",at:i,target:a,ids:o}]}}function Cm(t){let e=t.steer<0?w("\u5DE6\u8F6C","left"):t.steer>0?w("\u53F3\u8F6C","right"):w("\u56DE\u6B63","straight"),n=Math.abs(t.steer)===.5?w("\u534A\u5E45","half "):"";return{turn:w("\u52A0\u6CB9","Throttle"),brake:w("\u5239\u8F66","Brake"),boost:w("\u51B2\u523A","Boost"),jump:w("\u817E\u8DC3","Jump")}[t.action]+" + "+n+e+" \xB7 "+cn(t.frames)}function QE(t,e,n,i){let s=Ry(t,e);s.source=w("\u539F\u59CB\u64CD\u4F5C","Original");let r=e.loss,a={...s,title:ps(t,e.i)+" \xB7 "+w("\u6539\u7EBF\u6A21\u62DF","What if"),source:w("\u4EC5\u6539\u4E00\u8F86\u8F66","One rider changed"),detail:cn(i.start)+" \xB7 "+Cm(i),alternate:Em(n,r,i),end:i.survivedThrough,first:Math.min(r.tick,i.survivedThrough),cues:[[s.start,w("\u6539\u7EBF\u6A21\u62DF \xB7 \u5176\u4F59\u56DB\u8F66\u6CBF\u7528\u539F\u64CD\u4F5C","What if \xB7 Other four inputs unchanged")],[i.start,Cm(i)],[Math.min(r.tick,i.survivedThrough),i.survivedThrough<r.tick?w("\u6A21\u62DF\u63D0\u524D\u7ED3\u675F \xB7 \u8F66\u624B\u5B58\u6D3B","Simulation ended early \xB7 Rider alive"):w("\u539F\u51FA\u5C40\u65F6\u523B \xB7 \u8F66\u624B\u5B58\u6D3B","Original crash time \xB7 Rider alive")]],marks:[{kind:"audit",at:i.start,target:e.i,ids:s.ids},{kind:"audit",at:Math.min(r.tick,i.survivedThrough),target:e.i,ids:s.ids}]};return[s,a]}function Gt(t,e){let n=document.createElement(t);return e!=null&&(n.textContent=e),n}function Iy(){let t=Gt("dialog");t.id="hunterReview",t.setAttribute("aria-labelledby","hunterTitle"),document.body.append(t),t.onclose=()=>t.replaceChildren();let e=new WeakMap;function n(i,s,r,a){if(t.open||!s)return;let{rows:o,losses:l,finish:c}=s,u=Gt("header"),f=Gt("button","\xD7");f.setAttribute("aria-label",w("\u8FD4\u56DE\u7ED3\u7B97","Back to results")),f.onclick=()=>t.close();let p=Gt("h2",Cy);p.id="hunterTitle",u.append(p,Gt("small",(i.originalHunters?w("\u7ECF\u5178 ","Classic "):"")+"#"+i.seed),f);let h=Gt("div");h.className="lossTotals";let g=I=>l.filter(N=>N.loss===I).length,v=[[w("\u5B58\u6D3B","Survived"),4-l.length+" / 4"],[w("\u53CB\u4F24","Friendly"),g("friendly")],[w("\u81EA\u649E","Own wall"),g("self")],[w("\u5BF9\u624B\u9020\u6210","Rival"),g("opponent")],[w("\u5730\u5F62","Terrain"),g("terrain")]];for(let[I,N]of v){let D=Gt("span");D.append(Gt("b",N),Gt("small",I)),h.append(D)}let m=Gt("nav"),d=Gt("select"),x=Gt("div");x.className="orders",x.setAttribute("aria-live","polite"),d.setAttribute("aria-label",w("\u7B5B\u9009\u8F66\u624B","Filter by rider")),d.add(new Option(w("\u5168\u961F","All riders"),"0"));for(let I of i.squads[1])d.add(new Option(ps(i,I.i),String(I.i)));function _(I){return I.loss||I.block||I.victims.length||I.cross||I.launch||Ma(I)}let y=[[w("\u5173\u952E\u52A8\u4F5C","Key moves"),_],[w("\u51CF\u5458","Losses"),I=>I.loss],[w("\u5168\u90E8","All"),()=>!0]],M=o.some(_)?0:2,A;function b(I){let N=Gt("div");N.className="reroute";let D=I.loss,F=Gt("small"),U=Gt("button"),k=V=>{U.textContent=V,U.setAttribute("aria-label",ps(i,I.i)+" \xB7 "+V)};N.append(F,U),x.append(N);function C(){let V=e.get(D);V?(F.textContent=cn(V.start)+" \xB7 "+Cm(V)+" \xB7 "+(V.survivedThrough===D.tick?w("\u4EC5\u6838\u5230\u539F\u51FA\u5C40\u65F6\u523B","Checked up to the original crash"):w("\u5B58\u6D3B\u81F3 ","Alive at ")+cn(V.survivedThrough)),k(w("\u5BF9\u6BD4\u56DE\u653E","Compare")),U.onclick=()=>a(QE(i,I,r,V),1)):(F.textContent=V===null?w("\u8FD9\u7EC4\u77ED\u64CD\u4F5C\u5747\u672A\u907F\u5F00\uFF0C\u4ECD\u53EF\u80FD\u6709\u5176\u4ED6\u8D70\u6CD5","No escape found in this set of short inputs"):w("\u53EA\u6539\u8FD9\u8F86\u8F66\u6700\u591A 0.20 \u79D2\u7684\u64CD\u4F5C","Change this rider\u2019s controls for up to 0.20 s"),k(w("\u8BD5\u7B97\u907F\u8BA9","Test escape")),U.hidden=V===null,U.onclick=O)}function O(){A?.();let V=Ey(i,r,D);function W(){A=null,C()}A=W,F.textContent=w("\u6B63\u5728\u7528\u672C\u5C40\u64CD\u4F5C\u91CD\u6F14\u5E76\u6838\u5BF9\u78B0\u649E\u2026","Replaying this race and checking impacts\u2026"),k(w("\u505C\u6B62","Stop")),U.onclick=W;function Q(){if(A!==W||!t.open||!N.isConnected)return;let re=performance.now()+6;try{do{let he=V.next();if(he.done){e.set(D,he.value),W();return}}while(performance.now()<re);requestAnimationFrame(Q)}catch{W(),F.textContent=w("\u672A\u80FD\u6838\u5BF9\u539F\u78B0\u649E\uFF0C\u53EF\u91CD\u8BD5","Could not verify the impact. Try again.")}}requestAnimationFrame(Q)}C()}function E(){A?.(),T.textContent=M===1&&l.length?w("\u5176\u4F59\u56DB\u8F66\u6CBF\u7528\u539F\u64CD\u4F5C\u3002\u68C0\u67E5\u5230\u539F\u78B0\u649E\u540E 0.5 \u79D2\u6216\u8BB0\u5F55\u7ED3\u675F\uFF0C\u53EA\u9A8C\u8BC1\u8FD9\u6B21\u907F\u8BA9\u3002","Other inputs are fixed. Tests end 0.5 s after impact or at race end, whichever comes first."):S;let I=o.filter(D=>!+d.value||+d.value===D.i);for(let[D,[F,U]]of y.entries()){let k=m.children[D];k.setAttribute("aria-pressed",String(D===M)),k.textContent=F+" "+I.filter(U).length}let N=I.filter(y[M][1]);x.replaceChildren(),N.length||x.append(Gt("p",w("\u5F53\u524D\u7B5B\u9009\u4E0B\u6CA1\u6709\u8BB0\u5F55","No matching actions")));for(let D of N){let F=Gt("button"),U=Gt("span");D.loss?F.dataset.event="loss":D.block?F.dataset.event="block":Ma(D)&&(F.dataset.event="risk");let k=Gt("time",cn(D.start)+" \u2013 "+cn(D.end)),C=Gt("b",ps(i,D.i)+" \xB7 "+Rm(D)),O=Gt("strong",bm(i,D)),V=Gt("small",$E(i,s,D));U.append(k,C),F.append(U,O,V,Gt("i","\u25B6")),F.onclick=()=>a([Ry(i,D)]),x.append(F),M===1&&D.loss&&r&&b(D)}x.scrollTop=0}for(let[I]of y.entries()){let N=Gt("button");N.onclick=()=>{M=I,E()},m.append(N)}d.onchange=E,m.append(d);let T=Gt("p",w("\u70B9\u4EFB\u4E00\u52A8\u4F5C\u770B\u6162\u653E\u3002\u9EC4\u8272\u4E3A\u590D\u67E5\u7EBF\u7D22\uFF0C\u51CF\u5458\u53EA\u6309\u51FA\u5C40\u8F66\u624B\u8BA1\u3002","Select a move to replay it. Amber marks review cues. Each rider out counts once."));c&&c.owner<=0&&T.prepend(w("\u5BF9\u624B\u81EA\u884C\u51FA\u5C40\u3002","The solo rider went out unassisted. "));let S=T.textContent;t.append(u,h,m,T,x),E(),t.showModal()}return{panel:t,open:n}}var Dr={arena:2,seed:6,target:0,input(t){return{gas:!0,boost:!0,steer:t<84||t>=1062?-1:t>=914&&t<950?1:0}}};function e3(t,e,n){if(!e.air||e.h<2||e.bank)return;let i=e.x-n.x,s=e.z-n.z;for(let r of t.grid.get(Ii(e.x,e.z))||[]){if(r.rider.team===e.team||r.normal||r.to.normal||t.time-r.age>Math.min(1.6,Qt))continue;let a=i*r.dz-s*r.dx;if(Math.abs(a)<1e-6)continue;let o=r.x-n.x,l=r.z-n.z,c=(o*r.dz-l*r.dx)/a,u=(o*s-l*i)/a;if(c<0||c>1||u<0||u>1)continue;let f=r.y+(r.to.y-r.y)*u,p=h=>Math.min(h.cap??ft,ft*Yn(r.rider.distance-h.d));if(Math.abs(f-(e.y-e.h))<1.5&&e.y>f+p(r)*(1-u)+p(r.to)*u)return r.rider}}function ky(t,e){let n=t.bikes.map(o=>({x:o.x,z:o.z})),i=new Map,s=new Map;function r(o,l){if(t.classic||t.mode!==2&&o.i!==0)return;let c=n[o.i],u=o.alive&&e3(t,o,c);if(c.x=o.x,c.z=o.z,!o.alive){i.delete(o);return}if(u&&!i.has(o)){let p=t.bikes.filter(h=>h!==u&&h.alive&&h.team!==o.team&&o.p.distanceToSquared(h.p)<484);i.set(o,{at:l,kind:"vault",team:u.team,target:o.i,ids:[u.i,...p.map(h=>h.i)],score:(t.mode===1?73:44)+Math.min(30,p.length*15)})}let f=i.get(o);f&&!o.air&&l-f.at>=54&&(e(f),i.delete(o))}function a(o,l,c){if(t.mode!==2&&!(t.mode===1&&o.i===0)||!o.alive||t.classic)return;let u=s.get(o);u&&c.at-u.at<=1200&&e({kind:"chain",final:c.final,doubleAir:u.kind==="air"&&c.kind==="air",airAt:u.kind==="air"?u.at:c.kind==="air"?c.at:null,at:c.at,opening:u.at,team:o.team,target:o.i,ids:[u.target,l.i],score:132+(10-(c.at-u.at)/120)*3+(c.final?30:0)}),s.set(o,c)}return{observe:r,finish:a}}var{abs:wa,sign:t3,min:n3,max:i3,hypot:Im,cos:s3}=Math;function Py(t,e,n){let i=He(n.x,n.z),s=n.y<-1?t.layout.base:0,r=Rn(n.x,n.z),a=Tt(r),o=n.f.x*a.dz-n.f.z*a.dx,l={s:r,p:a,dir:t3(o)},c=0;for(let g of e){let v=Im(g.x-n.x,g.z-n.z);v<55&&wa(g.y-n.y)<7&&c++,v<25&&wa(qe(n,g))<14&&s3(g.yaw-n.yaw)>.75&&wa(g.y-n.y)<3&&!g.bank&&!n.bank&&!g.air&&!n.air?g.besideSince??(g.besideSince=t.time):g.besideSince=null}if(e.length<2||!c||i>127||wa(o)<.74||n.deck.axis||n.y-s>6&&!n.bank&&!n.air)return;let u=$(n.speed,43,52),f=$(i,27,86),p=[],h=[];for(let g of e){let v=Im(g.x-n.x,g.z-n.z);if(!(v<68||g.bank||g.air||g.deck.axis||wa(g.y-s)>1||g.task?.trap||qe(n,g)>-4&&v<140))for(let m=2;m<=14;m+=.5){let d=Ho(l,m*u,f),x=d.x-g.x,_=d.z-g.z,y=Im(x,_),M=y/46+(1-(x*g.f.x+_*g.f.z)/i3(1,y))*.55,A=m-M;if(A<-.5)continue;let b=wa(A-.42)+m*.12;if(h.push({b:g,q:d,t:m,slack:A,score:b}),A>.85)break}}h.sort((g,v)=>g.score-v.score);for(let{b:g,q:v,t:m,slack:d}of h){if(p.length>=n3(2,e.length-c))break;if(p.some(_=>_.b===g||wa(_.t-m)<1.55))continue;let x=[v.x,v.z];g.task?.phase!=="relay"&&(g.decision=0),g.task={role:g.role,phase:"relay",goal:x,active:!0,boost:d<.24,coast:d>1.3,slow:!1},p.push({b:g,t:m})}}var{min:Wo,max:Nr,abs:Xo,sin:zy,cos:Dy}=Math,fi=.05;function Ur(t,e,n,i,s){let r=zy(i),a=-Dy(i);return{x:t,y:e,z:n,dx:r,dz:a,v:s,fx:t+1.4*r,fz:n+1.4*a,tx:t-1.62*r,tz:n-1.62*a}}function r3(t,e,n,i,s,r){let a=e.grid.get(Ii(i.x,i.z));if(!a)return 16;let o=16,l=i.y!==n.y||t.air;for(let c of a){if(e.time-c.age>Qt||s-c.to.age>Qt+.14||c.rider===t&&t.distance+r-c.d<5.4)continue;let u=c.normal||c.to.normal;if(!(!u&&(Xo(i.x-c.x)>5.8||Xo(i.z-c.z)>5.8)))for(let f=0;f<(l?4:2);f++){let p=(f===0?(n.fx+i.fx)*.5:f===1?i.fx:f===2?i.x:i.tx)-c.x,h=(f===0?(n.fz+i.fz)*.5:f===1?i.fz:f===2?i.z:i.tz)-c.z,g=$((p*c.dx+h*c.dz)*c.inv,0,1),v=(f?i.y:(n.y+i.y)*.5)-c.y-(c.to.y-c.y)*g,m=p-c.dx*g,d=h-c.dz*g;if(u){let x=$(m*u.x+(v+.95)*u.y+d*u.z,0,ft);o=Wo(o,(m-u.x*x)**2+(d-u.z*x)**2+(v+.95-u.y*x)**2)}else v<ft+.1&&v>-1.96&&(o=Wo(o,m*m+d*d))}}return o}function Pf(t,e,n,i,s=!0){let r=t.x,a=t.y,o=t.z,l=t.yaw,c=t.turn,u=t.speed,f=t.vy,p=t.air,h=t.brakeTime,g=t.energy,v=0,m=t.f.y,d=!1;if(n.jump){let _=r+t.f.x*5,y=o+t.f.z*5;d=!t.deck.axis&&Jt(t,_,y,a+.1).height(_,y)<a-5}let x=[Ur(r,a,o,l,u)];x.clear=1/0,x.cost=0;for(let _=1;_<=i;_++){let y=x[_-1];n.jump&&_===(n.launch||1)&&!p&&(p=!0,f=d?3.4:15.8,g-=.32);let M=_<=n.delay?t.turn:_<=(n.hold??(p?16:9))&&n.steer||0,A=n.brake&&_<=4&&h<.2,b=!A&&n.boost&&g>0,E=u;g+=fi*(b?-.34:.088),h=A?h+fi:0,u=Gs(u,A,b,n.gas,fi);let T=.42*E+.58*u,S=c+(M-c)*(M*c<0?.528:.3935),I=(.36*c+.64*S)*ln(T,p,h)*fi,N=l+I*.58;l+=I,c=S;let D=T*fi*(p?1:Math.sqrt(Nr(.52,1-m*m)));v+=D,r+=zy(N)*D,o-=Dy(N)*D;let F=Jt(t,r,o,a+(p?.12:1.55)).height(r,o),U=s&&!p&&F>a+.57&&!Jt(t,r,o,a+1.55).contains(y.x,y.z);!p&&F<a-1.65&&(p=!0,f=$(f,-7,8)),p?(a+=(f-13*(fi+1/120))*fi,f-=26*fi,a<=F&&f<0&&(a=F,p=!1,f=m=0)):(f=(F-a)/fi,m=(F-a)/D,a=F);let k=Ur(r,a,o,l,u);if(x.push(k),!s)continue;let C=He(r,o),O=r3(t,e,y,k,e.time+_*fi,v);if(O<.96||C<mt+1||e.district!==3&&(U||Cf(t,r,o,a,k.dx,k.dz))){x.clear=_*fi;break}O<4.84&&(x.cost+=(4.84-O)*(_<9?.22:.08)),C<22&&(x.cost+=(22-C)*.025)}return x}function Ly(t,e,n,i,s){let r=t.fx-e.tx,a=t.fz-e.tz;if(Xo(r)>5||Xo(a)>5)return 0;let o=n.tx-e.tx,l=n.tz-e.tz,c=$((r*o+a*l)/(o*o+l*l+1e-6),0,1),u=(r-o*c)**2+(a-l*c)**2;if(u>s)return 0;let f=t.y-e.y-(n.y-e.y)*c;if(f<-1.84||f>ft*Yn((i+1-c)*n.v*fi))return 0;let p=Xo(t.dx*n.dz-t.dz*n.dx);return p<.48?0:Wo(1,(p-.43)*3.6)*(1-.46*u/s)}function bc(t,e,n=!1){let i=0,s=0,r=0,a=1/0,o=n?Nr(t.length,e.length):Wo(t.length,e.length),l=n?5.1**2:3.4**2;for(let c=1;c<o;c++){let u=t[c]||t[t.length-1],f=e[c]||e[e.length-1],p=(f.x-u.x)**2+(f.z-u.z)**2;if(p>(c*3+6)**2)continue;t[c]&&e[c]&&p<l&&Xo(u.y-f.y)<2.2&&(r=Nr(r,(1-p/l)*Nr(.16,1.35-c*.069)));let h=Wo(c,c+1-Math.floor((Math.sqrt(p)-5)/3.2),t.length-1,e.length-1);for(let g=1;g<=h;g++){let v=c-g,m=e[c]&&Ly(f,t[g-1],t[g],v,n?4.5:1.8);m&&(a=Wo(a,c*fi),i=Nr(i,m*Nr(.15,1.44-c*.057)*(v<5?1.32:1)));let d=t[c]&&Ly(u,e[g-1],e[g],v,n?4.5:2.9);d&&(s=Nr(s,d*Nr(.18,1.52-c*.077)))}}return{attack:i,risk:s,body:r,at:a}}var{abs:Zo,min:Ko,max:di,hypot:zf,atan2:Lf,cos:a3,sin:o3}=Math,Sa=(t,e)=>Sr((e-t.s)*t.dir+sn/2,sn)-sn/2,Df=t=>!t.bank&&!t.air&&!t.deck.axis&&Zo(t.y)<.1,er=(t,e)=>{let n=Tt(t);return[n.x+e*n.dx,n.z+e*n.dz]},Yo=(t,e)=>zf(e[0]-t.x,e[1]-t.z),jo=(t,e,n)=>n*(t.f.x*e.dz-t.f.z*e.dx);function l3(t,e){let n=Ko(e,t.energy/.34);return 45*e+di(0,t.speed-45)*Ko(n+.33,e)+di(0,e-n)*2.1}function c3(t,e){let n=e.bank,i=Rn(t.x,t.z),s=He(t.x,t.z),r=Tt(i),a=jo(t,r,n.dir),o=Sa(n,i);if(s<82&&o>30&&o<224&&a>.48){let c=di(.3,(s-mt)/20);return{i:t.i,s:i+n.dir*di(16,(s-mt)*1.85),t:c,score:c+o/47,ready:!0}}let l;for(let c=1.5;c<=30;c+=.5){let u=n.s+n.dir*(l3(e,c)+96),f=er(u-n.dir*58,40),p=Yo(t,f),h=(f[0]-t.x)/di(1,p),g=(f[1]-t.z)/di(1,p),v=Tt(u-n.dir*58),m=$(n.dir*(h*v.dz-g*v.dx),-1,1),d=p/46+1.46+(1-t.f.x*h-t.f.z*g)*.48+(1-m)*.44;if(d>c+.16)continue;let x=d+Zo(c-d)*.65+(1-m)*.3;if((!l||x<l.score)&&(l={i:t.i,s:u,t:c,score:x,start:f}),c>d+1)break}return l}function km(t,e,n,i,s,r){let a=n-t||1e-8,o=i-e||1e-8,l=(s.x0-r-t)/a,c=(s.x1+r-t)/a,u=(s.z0-r-e)/o,f=(s.z1+r-e)/o,p=di(0,Ko(l,c),Ko(u,f));return p<Ko(1,di(l,c),di(u,f))?p:1/0}function u3(t,e){if(!t.layout.cuts.length||!Df(t))return e;let[n,i]=e,s=1/0,r;for(let c of t.layout.cuts){let u=km(t.x,t.z,n,i,c,10);u<s&&(s=u,r=c)}if(!r)return e;let a=[r.x0-25,r.x1+25].flatMap(c=>[r.z0-25,r.z1+25].map(u=>[c,u])),o=e,l=1/0;for(let[c,u]of a){let f=zf(c-t.x,u-t.z);if(!(f<9||km(t.x,t.z,c,u,r,2)<1))for(let[p,h]of a){if(c!==p&&u!==h||km(p,h,n,i,r,4)<1)continue;let g=1-((c-t.x)*t.f.x+(u-t.z)*t.f.z)/f,v=f+zf(c-p,u-h)+zf(p-n,h-i)+g*20;v<l&&(l=v,o=[c,u])}}return o}function qo(t,e,n,i,s,r=!1){s=u3(t,s),(!t.task?.rim||t.task.phase!==i)&&(t.plan=t.counter=t.cut=t.shortcut=null,t.decision=0),t.role=n,t.target=e,t.task={role:n,phase:i,active:!0,rim:!0,goal:s,boost:r},t.aim=s}function Ny(t,e,n){let i=t.me,s=i.bank,r=e.rimPlan;if(!s||s.age<.2){if(r){e.rimPlan=null;for(let d of n)d.task?.rim&&(d.rimExitUntil=t.time+1.5,d.task=null),d.huntOrder=d.plan=d.counter=d.rimJump=null,d.decision=0}return!1}if(!r&&s.age<2.5&&n.some(d=>d.p.distanceToSquared(i.p)<67**2))return!1;if(r&&t.stepN%12!==1&&n.length===e.size&&n.every(d=>!!d.bank==!!d.ridingRim))return!0;e.crossing=null,e.runner=null;let a=n.filter(Df),o=n.filter(d=>d.bank&&d.bank.dir===s.dir&&Sa(s,d.bank.s)>6&&Sa(s,d.bank.s)<260).sort((d,x)=>x.bank.age-d.bank.age)[0],l=r?.gate;l&&(!a.some(d=>d.i===l.i)||t.time>l.until||Sa(s,l.s)<19)&&(l=null);let c=a.map(d=>c3(d,i)).filter(Boolean).sort((d,x)=>d.score-x.score),u=a.find(d=>d.i===l?.i),f=c.find(d=>d.ready&&d.i!==l?.i);if(u&&l.ready){let d=He(u.x,u.z);(l.depth==null||d<l.depth-2)&&(l.depth=d,l.progress=t.time),f&&t.time-l.progress>.85&&(l=null)}let p=f&&(!l||!l.ready&&l.until-t.time>f.t+.55);if(o)l=null;else if(p||!l){let d=p?f:c[0];d&&(l={...d,until:t.time+d.t+1.55})}e.rimPlan={gate:l};let h=l?.i??o?.i,g=c.find(d=>d.i!==h),v=a.filter(d=>d.i!==h&&d.i!==g?.i),m=er(s.s+s.dir*35,34);v.sort((d,x)=>Yo(d,m)-Yo(x,m));for(let d of n)if(d.ridingRim=!!d.bank,d.air||(d.rimJump=null),d.air&&d.rimJump)qo(d,i,"seal","rimVault",er(s.s+s.dir*65,52));else if(d.bank){let x=o===d;qo(d,i,x?"cross":"seal",x?"rimSweep":"rimReturn",er(d.bank.s+d.bank.dir*48,x?0:30))}else if(d.y<-1&&!d.air&&t.layout.base<0)qo(d,i,"runner","rimClimb",er(s.s+s.dir*180,58));else if(!Df(d))d.task?.rim&&(d.task=null);else if(d.i===l?.i){let x=l.start||er(l.s,mt);qo(d,i,"runner","rimEntry",x,Yo(d,x)>67)}else if(d.i===g?.i){let x=g.start||er(g.s,41);qo(d,i,"reserve","rimRelay",x,Yo(d,x)>80)}else{let x=v[0]===d,_=er(s.s+s.dir*(x?34:95),x?33:61);qo(d,i,x?"catch":"seal",x?"rimLanding":"rimGuard",_,Yo(d,_)>72)}return!0}function h3(t,e){let n=t.bank,i=Sa(e.bank,n.s);if(t.task.phase!=="rimSweep"||n.dir!==e.bank.dir||i<6||i>e.speed*(Qt-.5)){let a=n.dir===e.bank.dir&&i<0&&i>-28;return{gas:!0,steer:n.dir,jump:a&&t.jumpLock<=0&&t.energy>=.32}}let s=n.age<2.1||(n.age-2.1)%3.1>1.48,r=on(t)&&(i<45||s&&e.y>16.5&&n.age>1.05);return{gas:!0,steer:s?-n.dir:0,boost:r}}function Uy(t,e){if(!t.task?.rim)return null;let n=e.me,i=n.bank;if(t.bank)return h3(t,n);if(t.air&&t.rimJump)return{gas:!0,steer:t.rimJump.steer};if(!Df(t))return null;let s=He(t.x,t.z),r=Rn(t.x,t.z),a=Tt(r),o=Sa(i,r),l=t.squad.rimPlan.gate;if(!l||l.i!==t.i||o<14||o>242){if(s>74)return null;let v=jo(t,a,1)<0?-1:1,d=v!==i.dir||o<-94||o>265?110:t.task.phase==="rimLanding"?35:t.task.phase==="rimRelay"?67:52,x=$(Lf(s-d,29),-1.08,.42),_=Lf(-t.f.x*a.dx-t.f.z*a.dz,jo(t,a,v)),y=ln(t.speed,!1,t.brakeTime),M=a.bend?v*t.speed/(bt-s)/y:0,A=$(v*(_-x)*2.1-.27*t.turn+M,-1,1);return{gas:o<185||v!==i.dir,steer:A,brake:_>.72&&s<30&&t.speed>31||o>220&&o<360&&v===i.dir&&s>36&&t.speed>33}}if(!l.ready&&s<86&&o>25&&o<220&&(Zo(Sa(i,l.s)-o)<122||jo(t,a,i.dir)>.65)&&(l.ready=!0),!l.ready||s>97||t.bankLock>.1)return null;let c=Lf(-t.f.x*a.dx-t.f.z*a.dz,jo(t,a,i.dir)),u=i.dir*(c-.46),f=Lf(o3(u),a3(u)),p=ln(t.speed,!1,t.brakeTime),h=a.bend?i.dir*t.speed/di(50,bt-s)/p:0,g=$(f*2.15-t.turn*.32+h,-1,1);return t.aim=er(r+i.dir*di(9,(s-mt)*1.92),mt),{gas:!0,steer:g,boost:on(t)&&Zo(f)<.38&&(t.speed<41||o<39),brake:Zo(f)>1.05&&t.speed>34&&s>21}}function Fy(t,e,n){let i=t.intent,s=!t.bank&&t.task.phase!=="rimEntry",r=[],a=(u,f=!1)=>{let p=[Ur(t.x,t.y,t.z,t.yaw,t.speed)],h=1/0,g=!1,v=0,m=u.jump?t.bank?110:84:t.air?di(36,84-Math.floor((e.time-(t.takeoff?.time??e.time))*60)):s?47:36;if($s(t,e,u,m,_=>{p.push(Ur(_.x,_.y,_.z,_.yaw,_.speed)),s&&(_.bank&&(g=!0),h=Ko(h,He(_.x,_.z)),_.grind>0&&v++)},!0)!==1/0||g)return!1;p.clear=1/0,p.cost=0;let x=(f?0:1+Zo(u.steer-i.steer))+(u.brake?1.4:u.jump?3.5:0)+di(0,21-h)*1.3+v*2;return r.push({k:u,path:p,cost:x,merit:-x,best:0,cover:[],original:f}),x<2},o=a(i,!0);if(!s)return r.length?r:null;if(o&&!n.some(u=>u!==t&&!u.bank&&u.p.distanceToSquared(t.p)<28**2))return r;let l=Tt(Rn(t.x,t.z)),c=jo(t,l,1)>0?1:-1;for(let u of[c,.5*c,0,-.55*c])a({gas:!0,steer:u}),!t.air&&(u===c||u===0)&&a({gas:!0,steer:u,brake:!0}),!o&&!t.air&&t.jumpLock<=0&&t.energy>=.32&&a({gas:!0,steer:u,jump:!0});return r.length?r.sort((u,f)=>u.cost-f.cost).slice(0,5):null}var{max:ms,min:Pm,abs:kn,sin:Lm,cos:Ta,sign:f3,hypot:d3,atan2:p3}=Math,Fr=(t,e)=>d3(t.x-e.x,t.z-e.z),Jo=3.6,Nf=t=>!t.air&&!t.bank&&t.energy>=.32&&t.jumpLock<=0;function m3(t,e,n){let i=t.squads[1],s=i.habits??(i.habits={fits:{},samples:0}),r=t.stepN-(s.tick??-1e3);if(r>=48){if(r<=66){let o=0;for(let c of s.cases){let u=c.path[Math.round(r/6)],f=(u.x-e.x)**2+(u.z-e.z)**2+1.6*(u.y-e.y)**2;c.fit=1/(1+f*.22+3*(1-u.dx*e.f.x-u.dz*e.f.z)),o+=c.fit}let l=o/s.cases.length;for(let c of s.cases)s.fits[c.id]=(s.fits[c.id]||0)*.86+(c.fit-l)*.14;s.samples++}s.tick=t.stepN,s.cases=n}let a=$((s.samples-22)/12,0,1);if(a)for(let o of n)o.weight*=$(1+a*2.9*(s.fits[o.id]||0),.52,2.1)}function g3(t,e){let n=[];function i(s,r,a,o={}){let l=Pf(e,t,{steer:r,gas:!0,...o},23,!1);n.push({id:s,path:l,weight:a})}i("coast",e.turn,1.65,{boost:e.boost,brake:e.braking}),i("straight",0,1.25);for(let s of[-1,1]){let r=s<0?"left":"right";i(r,s,.83,{hold:15}),i(r+"Soft",.52*s,.58),e.air||(i(r+"Brake",s,.74,{brake:!0,hold:13}),i(r+"Late",s,.62,{delay:4,hold:15}))}if(e.energy>.14&&i("sprint",0,.78,{boost:!0}),!e.air){let s=ms(e.jumpLock,(.32-e.energy)/.088,0);if(s<.75){let r=1+Math.ceil(s*20);i("vault",e.turn,1.1,{jump:!0,launch:r}),i("lateVault",0,.8,{jump:!0,launch:ms(r,5)})}}return m3(t,e,n),n}function Oy(t,e){let n=e[0]-t.x,i=e[1]-t.z;return $(p3(n*t.f.z*-1+i*t.f.x,n*t.f.x+i*t.f.z)*2-t.turn*.12,-1,1)}function x3(t,e,n){let i=t.squads[1];if(!(i.habits?.samples>=80)||e.length<2||n.air||n.bank||n.deck.axis)return null;let s,r=1/0,a=i.sprint;for(let o of e){let l=a?.i===o.i&&a.until>t.time;if(!l&&i.recoverUntil>t.time||o.bank||o.air||o.deck.axis||kn(o.y-n.y)>2||Ta(o.yaw-n.yaw)<.84||o.energy<(l?.16:.34))continue;let c=qe(n,o),u=kn($e(n,o));if(c<-24||c>7||u<2.4||u>17||!e.some(h=>h!==o&&Nf(h)&&!h.deck.axis&&kn(h.y-n.y)<3&&Fr(h,n)<46))continue;let p=kn(2-c)+kn(5-u)*.7-o.energy*4;p<r&&(s=o,r=p)}return s&&!(a?.i===s.i&&a.until>t.time)&&(i.sprint={i:s.i,until:t.time+1.25},i.recoverUntil=t.time+2.25),s}function v3(t,e,n,i,s){if(e.rimDrive){let C=Fy(e,t,i);if(C)return C}let r=t.me,a=e.intent.jump&&(e.air||e.jumpLock>0||e.energy<.32)?{...e.intent,jump:!1}:e.intent,o=Fr(e,r),l=qe(r,e),c=$e(r,e),u=Ta(e.yaw-r.yaw),f=e.task?.active?e.task:null,p=f?.phase,h=p==="leap"||p==="dropCut"||p==="spring"||p==="post"||p==="peel"||p==="vault"||f?.drive,g=n&&o<57&&kn(e.y-r.y)<8&&!h&&!e.deck.axis&&!r.bank,v=s||on(e),m=f3(c)||(e.i%2?1:-1),d=u>.48&&l<10&&kn(c)<30,x=g&&d&&!e.air&&!r.air&&!r.deck.axis&&l>-45,_=e.besideSince==null?0:t.time-e.besideSince,y=x&&_>1.2,M=x&&i.length===1&&_>1.8,A=M&&!e.boost&&e.energy<.7&&r.jumpLock<.8,b=y&&(M?!A:(_-1.2)%4.2<2.45),E=b&&l>-5&&Nf(e),T=m*(b?3.2:r.jumpLock>1?6:8.5),S=f?Oy(e,f.goal):a.steer??0;if(x){let C=l+20+kn(c)*.24;S=Oy(e,[r.x+Lm(r.yaw)*C+Ta(r.yaw)*T,r.z-Ta(r.yaw)*C+Lm(r.yaw)*T])}let I=[];function N(C,O=!1){if(C.jump&&!Nf(e)&&!O)return;let V=Pf(e,t,C,C.jump?32:e.air?26:20),W=V.clear;if(W<=.64&&I.some(ce=>ce.path.clear>.75))return;let re=n&&o<67&&kn(e.y-r.y)<8,he=Pm(V.cost,8)*.7,pe=0;W!==1/0&&(pe=C.jump||e.air||W<.63?56+ms(0,1.6-W)*110:(1.05-W)*22,he+=pe);let j=kn((C.steer||0)-(a.steer||0));he+=kn((C.steer||0)-e.turn)*.35,he+=kn((C.steer||0)-S)*(x?2:1.18),O||(he+=(h?48:g?.65:5)+j*(x?.18:.68)),C.brake&&(he+=.64),C.jump&&!f?.jump&&(he+=r.air&&(i.length<=3||e.role!=="catch")?48:12),s&&x&&!C.boost?he+=4.5:A&&C.boost?he+=18:y&&!b&&C.boost&&e.energy<.72&&(he+=5),x&&v&&!C.boost&&l<7&&kn(S)<.65&&(he+=2.85),x&&!C.boost&&!C.gas&&(he+=1.4),C.boost&&(!x||l>=7)&&!a.boost&&(he+=.85);let X=[],ee=0,ae=0,_e=0;if(re&&W>.2){for(let{path:ce,weight:be}of n){let{attack:Ye,risk:L,body:Ae,at:Ee}=bc(V,ce),Re=ms(L,Ae*.92);ae=ms(ae,Re),ee+=be*Re;let Me=be*Ye*(Ee<.6?1.35:1);_e+=Me,X.push(Me)}if(he+=(ee*3.8+ae*6.5)*(e.air||e.jumpLock>0?1.2:E?.5:1),x&&l<5){let ce=Pm(9,V.length-1),be=V[ce],Ye=n[1].path[ce],L=((be.z-Ye.z)*Ye.dx-(be.x-Ye.x)*Ye.dz)*m;he+=ms(0,(b?2.9:5.4)-L)*1.15,b&&(he+=ms(0,L-3.7)*(M?3.5:E?2:.85))}}I.push({k:C,path:V,cost:he,obstruction:pe,cover:X,best:_e,original:O,merit:_e*Jo-he})}if(N(a,!0),e.bank||e.deck.axis||p==="dropCut")return I;let D=I[0]?.path.clear<.72||a.jump||e.air,F=i.some(C=>C!==e&&Fr(e,C)<50);if(!g&&!D&&!F)return I;x&&N({gas:!0,steer:S,boost:v&&l<9});for(let C of g||D?[-1,-.65,-.33,0,.33,.65,1]:[-1,0,1])N({gas:!0,steer:C}),v&&(g||D)&&N({gas:!0,boost:!0,steer:C}),e.speed>29&&e.brakeTime<.18&&(D||kn(C)>.5||C===0)&&N({gas:!0,brake:!0,steer:C});if(Nf(e)&&(a.jump||D||r.air||F||I.every(C=>C.merit<-3)))for(let C of[-1,0,1])N({gas:!0,jump:!0,steer:C});if(I.every(C=>C.path.clear<.53))for(let C of I){let O=C.k.jump?80:35,V=F?[C.path[0]]:null,W=$s(e,t,C.k,O,V?re=>V.push(Ur(re.x,re.y,re.z,re.yaw,re.speed)):null);V&&V.length>C.path.length&&(V.clear=C.path.clear,C.path=V),C.rescue=W===1/0;let Q=W===1/0?Pm(C.obstruction*.06,18):98+(1-W/O)*90;C.cost+=Q-C.obstruction,C.merit=C.best*Jo-C.cost}I.sort((C,O)=>O.merit-C.merit);let k=[I[0]];for(let C of I.slice(1)){if(k.length>=5)break;!C.original&&k.some(O=>kn(O.k.steer-C.k.steer)<.3&&!!O.k.jump==!!C.k.jump&&!!O.k.brake==!!C.k.brake)||k.push(C)}if(F&&i.some(C=>C!==e&&Fr(e,C)<33))for(let C of[O=>O.k.jump,O=>O.k.brake,O=>O.original,O=>kn(O.k.steer)<.1]){let O=I.find(V=>V.path.clear===1/0&&C(V));O&&!k.includes(O)&&k.push(O)}return k}function By(t,e,n){let i=e.map(()=>[]);for(let u=1;u<t.length;u++)for(let f=0;f<u;f++){if(Fr(t[u],t[f])>79)continue;let p=e[u].map(h=>e[f].map(g=>{let{attack:v,risk:m,body:d}=bc(h.path,g.path,!0);return 145*ms(v,m,d)}));i[u].push({j:f,penalty:p})}let s=[],r=Array.from({length:t.length+1},()=>Array(n).fill(0)),a=[0];for(let u=t.length-1;u>=0;u--)a[u]=(a[u+1]||0)+e[u][0].merit;let o=-1/0,l;function c(u,f){if(u===t.length){f>o&&(o=f,l=s.slice());return}if(!(f+a[u]<=o))for(let p=0;p<e[u].length;p++){let h=e[u][p],g=f-h.cost;for(let v of i[u])g-=v.penalty[p][s[v.j]];if(!(g+Jo*h.best+(a[u+1]||0)<=o)){for(let v=0;v<n;v++){let m=r[u][v],d=ms(m,h.cover[v]||0);r[u+1][v]=d,g+=(d-m)*Jo}s[u]=p,c(u+1,g)}}}return c(0,0),l.map((u,f)=>e[f][u])}function y3(t,e,n,i){if(e.yieldUntil>t.time)return!1;let s=e.crossing;if(s&&s.until>t.time&&s.size===n.length&&Ta(i.yaw-s.yaw)>.88)return!0;if(e.crossing=null,n.length<3||i.air||i.bank)return!1;if(!n.some(a=>a.task?.active&&a.task.phase==="dropCut")){let a=n.some(c=>c.task?.active&&c.task.phase==="shadow"&&Fr(i,c)<12&&Ta(c.yaw-i.yaw)>.8),o=n.some(c=>c.task?.active&&c.task.phase==="cover"&&qe(i,c)>12);if(!a||!o||!n.some(c=>{if(!c.task?.active||c.task.phase!=="cut")return!1;let u=Lm(c.yaw-i.yaw)*c.speed,f=-$e(i,c)/u;return kn(u)>22&&f>0&&f<.7&&qe(i,c)+Ta(c.yaw-i.yaw)*c.speed*f>(f+.07)*i.speed}))return!1}return e.crossing={until:t.time+1.6,yaw:i.yaw,size:n.length},!0}function _3(t,e){let n=[];for(let i of e){let s=Pf(i,t,i.intent,10);if(!i.bank&&s.clear<.42&&$s(i,t,i.intent,23)!==1/0)return!0;for(let r of n){let{body:a,attack:o,risk:l}=bc(s,r,!0);if(Math.max(a,o,l)>.42)return!0}n.push(s)}return!1}function M3(t,e,n,i){let s=!t.bank&&!t.air&&e.time<t.rimExitUntil&&He(t.x,t.z)<22;if(!s&&!t.bank&&n.path.clear>.68&&!t.grind||$s(t,e,n.k,s?48:32,null,!0)===1/0)return;let a=[],o=on(t),l=t.jumpLock<=0&&!t.air&&t.energy>=.32,c=i&&Fr(t,e.me)<60;for(let u of[-1,1,0]){let f=[{gas:!0,steer:u,brake:!0},{gas:!0,steer:u}];o&&f.push({gas:!0,steer:u,boost:!0}),l&&f.push({gas:!0,steer:u,jump:!0});for(let p of f){let h=[n.path[0]],g=p.jump?80:54;if($s(t,e,p,g,_=>h.push(Ur(_.x,_.y,_.z,_.yaw,_.speed)),!0)!==1/0)continue;h.clear=1/0;let m=Math.abs((n.k.steer||0)-u)+(p.brake?1:p.jump?3:p.boost?.45:0),d=0,x=[];if(c)for(let{path:_,weight:y}of i){let{attack:M,risk:A,body:b,at:E}=bc(h,_);m+=y*4*ms(A,b);let T=y*M*(E<.6?1.35:1);x.push(T),d+=T}a.push({k:p,path:h,cost:m,cover:x,best:d,merit:d*Jo-m,rescue:!0})}}if(a.length)return a.sort((u,f)=>f.merit-u.merit).slice(0,5)}function Vy(t,e,n){let i=e.filter(m=>m.alive);if(!i.length)return;let s=t.me,r=e.rimPlan,a=Ny(t,e,i);!a&&(t.stepN%12===1||e.size!==i.length)&&Py(t,i,s);let o=!a&&y3(t,e,i,s),l=t.stepN%6===1||e.size!==i.length||e.flying!==s.air||r!==e.rimPlan,c=o||e.retake||l;e.size=i.length,e.retake=o,e.flying=s.air;for(let m of i){if(m.clock=t.time,c){let d=a&&Uy(m,t);m.rimDrive=!!d,m.intent=d||n(m,t)}else m.intent.jump&&(m.intent={...m.intent,jump:!1});o&&(m.huntOrder=null)}if(!c)return;if(o){if(!l||!_3(t,i))return;e.crossing=null,e.yieldUntil=t.time+.35,e.retake=!1}let u=!s.bank&&i.some(m=>Fr(m,s)<67),f=u?g3(t,s):null,p=u?x3(t,i,s):null,h=i.map(m=>v3(t,m,f,i,m===p)),g=By(i,h,f?.length||0),v=!1;for(let m=0;m<i.length;m++){let d=i[m],x=g[m];if(d.bank||x.path.clear<.53||!d.air&&!x.k.jump&&!d.grind&&x.path.cost<.4)continue;let _=M=>M.jump?80:d.air?34:24,y=$s(d,t,x.k,_(x.k));if(y!==1/0){for(let M of h[m]){let A=_(M.k),b=M===x?y:$s(d,t,M.k,A);b!==1/0&&(M.cost+=70+(1-b/A)*72,M.merit=M.best*Jo-M.cost)}h[m].sort((M,A)=>A.merit-M.merit),v=!0}}for(let m=0;m<i.length;m++){let d=M3(i[m],t,g[m],f);d&&(h[m]=d,v=!0)}v&&(g=By(i,h,f?.length||0));for(let m=0;m<i.length;m++){let d=i[m],x=g[m];d.intent=x.k,a&&!d.air&&!d.bank&&x.k.jump&&d.task?.rim&&(d.rimJump={steer:x.k.steer??0}),x.original||(d.counter=null,d.decision=0),d.huntOrder=x.rescue&&!x.original?"evade":x.best>1.4&&!x.original?s.air?"landing":"cut":d===p&&x.k.boost?"escortPass":d.task?.rim?d.task.phase:d.besideSince!=null&&t.time-d.besideSince>1.2&&x.k.boost?"rush":null}}var w3=Math.sin,S3=Math.cos;function T3(t,e){let n=t*bi/6,i={i:t,alive:!0,x:w3(n)*64,z:S3(n)*64,yaw:-n+(t?.69:.06),vx:0,turn:0,lean:0,speed:0,trail:[],cool:0,energy:.72,pulse:0,shield:0,boost:!1,h:0,vh:0,roll:0,impact:0,steer:0,next:0,p:new ie,f:new ie,r:new ie,u:new ie(0,1,0),kills:0};return uv(i,e),i}function Or(t=!0,e=()=>{},n=0,i=0,s=1,r=!1){var f,p;if(!t)throw new RangeError("Racing has been removed");if(![0,1,2].includes(i))throw new RangeError("Unknown survival format");if(s&&!Xn.has(s))throw new RangeError("Unknown arena");let o=(s?jx(i,n,r):Bx(i,n)).map((h,g)=>T3(g,h)),l=o[0],c={bikes:o,me:l,seed:n,mode:i,archived:r,layout:Xn.get(s),mistakes:i!==1,squadMode:i===0?"cover":null,district:s,grid:new Map,stepN:0,left:o.length,squads:[],time:0,arena:t,rank:6,over:!1,crashView:!1};for(let h of o)h.district=s,h.layout=c.layout,s&&(h.deck=lf(h.x,h.z,h.y+.01,c.layout.depths)),h.style=Math.sin(n*.609+h.i*4.43),h.team=Vx(i,h.i),h.dye=i!==2?Fx[h.team]:Ci[h.i],h.name=Ox[h.i],h.squad=(f=c.squads)[p=h.team]??(f[p]=[]),h.squad.push(h);c.teams=c.squads.length;{let h=ga(n*136713+17^2781490191),g=m=>{m.elite=!0,m.name="\u2726 "+m.name},v=m=>{let d=m.filter(x=>x.i);d.length&&g(d[Math.floor(h()*d.length)])};if(i===0)for(let m of c.squads)v(m);else i===2?(v(o.slice(1,6)),v(o.slice(6))):r?v(o):c.squads[1].forEach(g);c.elites=o.filter(m=>m.elite)}c.focus=l;function u(h,g,v){h.alive&&(hv(h),h.killer=g?.i??-1,h.cause=v||null,h.deadAt=c.time,h===l&&i===0&&!c.broadcast&&!c.replay&&(!c.autopilot||c.mapPilot)&&(c.crashView=!0),h.impact=1,!h.fall&&!h.strike&&(h.spark=h.p.clone().addScaledVector(h.u,.9)),g&&g.team!==h.team&&(g.kills++,g.i||e(w("\u5C01\u9501\u6210\u529F  +1","Elimination  +1"),"pass")),e(h.fall?h.i?h.name+w("\u3000\u5931\u8861\u6454\u8F66"," crashed"):w("\u91CD\u649E ","Hit ")+g.name+w(" \xB7 \u5931\u8861\u6454\u8F66"," \xB7 Lost balance"):h.i?h.name+w("  \u51FA\u5C40"," is out"):g?g===h?w("\u649E\u4E0A\u81EA\u5DF1\u7684\u5149\u5899","You hit your own wall"):(g.team===h.team?w("\u961F\u53CB ","Teammate "):"")+g.name+w("  \u5C01\u9501\u4E86\u4F60"," blocked you"):v||w("\u649E\u4E0A\u8FB9\u754C","Hit the boundary"),"crash",h))}return c.step=(h,g)=>{if(c.over)return;c.broadcast&&(g=null),c.time+=h;let v=c.autopilot!==(g==null);v&&(l.mistake=null),c.autopilot=g==null,i===1&&!r&&!c.replay&&!c.originalPilot&&v&&(l.apex=l.elite=c.autopilot,l.plan=l.counter=l.slash=l.gambit=null,l.decision=l.lookAgain=l.openLaneUntil=l.escapeUntil=0),c.autopilot&&(c.usedPilot=!0),c.stepN++;for(let d of o)ff(d,c.time);if(!c.replay&&(c.stepN%12===1||c.plannedCount!==c.left||v&&i===0)&&(wm(c),c.plannedCount=c.left),c.stepN%120===0)for(let[d,x]of c.grid){let _=0;for(;_<x.length&&x[_].age<c.time-Qt;)_++;_===x.length?c.grid.delete(d):_&&x.splice(0,_)}if(i===0&&s&&!c.replay)for(let d of c.squads)my(c,d,g);else if(i===1&&s&&!r&&!c.replay&&!c.originalHunters)Vy(c,c.squads[1],Go),l.alive&&(l.clock=c.time,l.intent=g??Go(l,c));else for(let d of o)d.alive&&(d.clock=c.time,d.intent=c.replay?c.replay(d,c):!d.i&&g!=null?g:Go(d,c));for(let d of o)d.alive&&(c.archived||(d.wallStart??(d.wallStart=new ie),d.wallStart.copy(d.p).addScaledVector(d.u,.85)),qs(d,h,d.intent,e,u));vv(c,h,e,u),c.left=o.filter(d=>d.alive).length,c.teams=c.squads.filter(d=>d.some(x=>x.alive)).length,c.allies=l.squad.filter(d=>d.alive).length,c.rank=c.allies?1:c.teams+1,(!c.broadcast&&!c.allies||c.teams<=1)&&(c.over=!0),c.crashView&&(c.over||c.time-l.deadAt>=1.2)&&(c.crashView=!1);let m=c.focus===c.watchTarget&&(c.over||c.time-c.focus.deadAt<1.2);!c.focus.alive&&!c.crashView&&!m&&(c.focus=(c.broadcast?c.focus.squad:l.squad).find(d=>d.alive)||c.broadcast&&o.find(d=>d.alive)||c.focus)},c}var{abs:Qe,sin:gs,cos:ba,hypot:Gy,min:Aa,max:zi,sign:$o,atan2:A3}=Math;function tl(t,e){return(e.x-t.x)*gs(t.yaw)-(e.z-t.z)*ba(t.yaw)}function Ea(t,e){return(e.x-t.x)*ba(t.yaw)+(e.z-t.z)*gs(t.yaw)}function Qo(t,e){return Gy(e.x-t.x,e.z-t.z)+Qe(t.y-e.y)*2}var E3=(t,e,n)=>A3((e-t.x)*ba(t.yaw)+(n-t.z)*gs(t.yaw),(e-t.x)*gs(t.yaw)-(n-t.z)*ba(t.yaw));function el(t,e,n){return[t.x+gs(t.yaw)*e+ba(t.yaw)*n,t.z-ba(t.yaw)*e+gs(t.yaw)*n]}function Wy(t){return t.air?!1:t.deck.axis?t.f.y>0:t.y>2?!1:Qe(t.x)>135&&Qe(Qe(t.z)-43)<15&&t.x*t.f.x<-85||Qe(t.z)>138&&Qe(t.x)<18&&t.z*t.f.z<-85}function Xy(t){let e=t.bikes.filter(n=>n.alive);for(let n of t.squads){let o=function(l,c){let u=1/0,f;for(let p of a){let h=c(p)-(p.previous===l?23:0);h<u&&(u=h,f=p)}return f&&(f.role=l,a.splice(a.indexOf(f),1)),f},i=n.filter(l=>l.alive),s=e.filter(l=>l.team!==n[0].team);if(!i.length||!s.length)continue;if(!n.target?.alive||t.time>=n.replan){n.order=0;let l=1/0;for(let c of s){let u=i.map(p=>Qo(p,c)).sort((p,h)=>p-h),f=u[0]+(u[1]||0)*.62+s.filter(p=>p!==c&&p.team===c.team&&Qo(p,c)<24).length*8;c===n.target&&(f-=22),f<l&&(l=f,n.target=c)}n.replan=t.time+.85}let r=n.target,a=i.slice();for(let l of i)l.target=r,l.previous=l.role,l.role="hunt";if(i.length>1){let l=o("drop",c=>c.y>r.y+6||Wy(c)||c.air&&c.takeoff?.dive?Qo(c,r)-c.y*4:1/0);if(a.length>=2){let c,u=1/0,f=(p,h)=>Qe(tl(r,p)-8)*.88+Qe(Ea(r,p)-h*10)+zi(0,-h*Ea(r,p))*.85+(p.previous===(h<0?"left":"right")?-24:0);for(let p of a)for(let h of a)if(p!==h){let g=f(p,-1)+f(h,1);g<u&&(u=g,c=[p,h])}c[0].role="left",c[1].role="right",a=a.filter(p=>!c.includes(p))}a.length&&o("cross",c=>Qe(tl(r,c)-38)+Qe(Ea(r,c)))}for(let l of i){if(l.role==="hunt"&&i.length===1&&s.length>1){let c=s.reduce((u,f)=>Qo(u,l)<Qo(f,l)?u:f);s.some(u=>u.team===c.team&&u!==c&&u.alive)&&(l.role="evade"),l.target=c}l.role!==l.previous&&(l.decision=0)}}}function Hy(t,e,n,i,s){let r=t.grid.get(mm(n,i));if(!r)return 1/0;let a=1/0;for(let o of r){if(t.time-o.age>13||o.rider===e&&e.distance-o.d<4)continue;let l=n-o.x,c=i-o.z,u=Lt((l*o.dx+c*o.dz)*o.inv,0,1),f=s-o.y-(o.to.y-o.y)*u;f>fm||f<-1.84||(a=Aa(a,(l-u*o.dx)**2+(c-u*o.dz)**2))}return a}function zm(t,e,n){let i=zi(24,e.speed),s=tl(e,t),r=Ea(e,t),a=$o(r)||1,o=Lt((Qe(r)-2)/zi(26,t.speed),.1,3);for(let c=0;c<4;c++){let u=Lt(i*o+n-s,-70,70);o=Lt(Gy(u,r)/zi(29,t.speed),.12,3.8)}let l=i*o+n;return el(e,l,-a*Lt(10-Qe(r)*.35,0,9))}function b3(t,e){let n=t.target||e.me,i=Qo(t,n),s=tl(n,t),r=Ea(n,t),a=!1,o=!1,l=!1,c=!1,u;if(t.role==="evade"){let h=1/0,g=1/0,v=1/0;for(let m of e.bikes)if(m.alive&&m.team!==t.team&&Qe(m.y-t.y)<4){let d=tl(t,m),x=Ea(t,m);if(d<-12||d>25)continue;x<0?h=Aa(h,Qe(x)):g=Aa(g,x),d>0&&Qe(x)<4&&(v=Aa(v,d))}(h<12&&g<12||Aa(h,g)<5.2&&v<21)&&(t.runUntil=e.time+1.25),a=t.runUntil>e.time&&t.energy>.38,l=!a&&Aa(h,g)>14&&i>28,u=el(t,38,0),zi(Qe(u[0]),Qe(u[1]))>146&&(u=[0,0])}else if(t.air&&t.takeoff?.dive&&t.y>1.8){let h=Math.min(t.takeoff.y-2,n.air?Math.max(3.35,n.y):4.15),g=(t.vy+Math.sqrt(Math.max(0,t.vy**2+52*(t.y-h))))/26,v=Qe(r)/Math.max(.055,g),m=Qe(gs(t.yaw-n.yaw)),d=v/zi(.54,m);o=t.speed>d+2.4,l=d<27,a=d>36,u=el(t,30,0)}else if(!t.air&&t.deck.axis&&t.f.y>0){let h=t.deck;u=h.axis==="x"?[t.f.x>0?h.x1+8:h.x0-8,(h.z0+h.z1)/2]:[(h.x0+h.x1)/2,t.f.z>0?h.z1+8:h.z0-8]}else if(t.role==="drop"&&Wy(t))u=Qe(t.x)>135?[$o(t.x)*71,$o(t.z)*43]:[0,$o(t.z)*55];else if(t.role==="drop"&&t.y>n.y+5){let h=(3.4+Math.sqrt(11.559999999999999+52*zi(0,t.y-n.y-4.4)))/26,g=zm(t,n,25+t.style*3),v=tl(n,t),m=v/zi(23,n.speed),d=gs(t.yaw-n.yaw),x=Qe(d)>.46,_=t.deck;if(!t.air&&m>h+1.48&&!x)u=el(t,34,0),_.code==="LINK"&&(u[1]=(_.z0+_.z1)/2),_.code==="CROWN"&&(u[0]=0);else{u=g;let y=t.x+t.f.x*4.85,M=t.z+t.f.z*4.85;!t.air&&Sc(y,M,t.y+.1).height(y,M)<t.y-5&&(c=Qe(r)>14&&Qe(r)<64,o=Qe(r)<24,a=Qe(r)>38)}}else if(t.role==="left"||t.role==="right"){let h=t.role==="left"?-1:1,g=Lt(2.35+zi(0,i-6)*.18,2.4,10.5),v=Lt((Qe(r)-g)/30+.32,.28,1.8),m=zi(23,n.speed)*v+5;s>m-2&&Qe(r)>9&&(m=s+zi(3,18-Qe(r)*.3)),u=el(n,m,g*h),o=s>5&&Qe(r)<13&&n.speed<35,l=s>2&&Qe(r)<14,a=s<-13&&i>23}else t.role==="cross"?(!t.cut||e.time>t.cut.until||t.cut.target!==n?(u=zm(t,n,15+3*t.style),Qe(r)<9&&s>4&&Qe(gs(n.yaw-t.yaw))>.48&&(t.cut={goal:el(t,33,0),until:e.time+.56,target:n})):u=t.cut.goal,a=Qe(r)>48&&s<35):(u=zm(t,n,5+3*t.style),a=i>44&&s<0);if(!t.air&&!t.deck.axis&&t.y<1&&n.y>9&&i>60&&t.role!=="evade"){let h=$o(t.x)||1,g=$o(t.z)||1;Qe(t.x)>70?u=Qe(t.x)>129&&Qe(Qe(t.z)-43)<16?[h*71,g*43]:[h*146,g*43]:u=Qe(t.z)>129&&Qe(t.x)<18?[0,g*66]:[0,g*146]}let f=E3(t,...u),p=Lt(f*1.94-t.turn*.16,-1,1);return Qe(f)>1.3&&!t.air&&(o=!0),{steer:p,gas:!l,brake:!!o,boost:a&&t.energy>.18&&!o,jump:c}}function Uf(t,e,n,i){let s=t.x,r=t.z,a=t.yaw,o=t.speed,l=t.turn,c=t.y,u=n.jump?15.8:t.vy,f=t.air||n.jump,p=.056,h=1/0,g=0;for(let v=1;v<=20;v++){let m=v*p;l+=((v<9?n.steer:0)-l)*.46;let d=n.brake&&v<10;o+=((d?12:n.boost?42:n.gas?33:22)-o)*(d?.28:n.boost?.18:.095),a+=l*(f?.62:d?3.1:n.boost?1.52:2.08)*p;let x=gs(a),_=-ba(a),y=s,M=r,A=c;s+=x*o*p,r+=_*o*p;let b=Sc(s,r,c+(f?.12:1.75)),E=b.height(s,r),T=E>c+.57&&!f&&b.axis&&!b.contains(y,M);f||E<c-1.82?(f=!0,u-=26*p,c+=u*p,u<0&&c<E&&(c=E,f=!1,u=0)):(c=E,u=Lt((c-A)/p,-7,7));let S=kr-zi(Qe(s),Qe(r)),I=Aa(Hy(e,t,s+x*1.3,r+_*1.3,c),Hy(e,t,(s+y)*.5+x,(r+M)*.5+_,(c+A)*.5));if(I<.89||S<1.6||T||!f&&pm(s,r,c))return{cost:g+40+(21-v)*7,at:m,wall:I<.89};(S<5||I<4)&&(g+=.46);for(let N of i){if(Qe(N.y-c)>3.1||t.role==="evade"&&t.f.dot(N.f)>.73&&Qe(Ea(t,N))>2.05)continue;let D=(s-N.x)*N.f.x+(r-N.z)*N.f.z,F=Qe((s-N.x)*N.f.z-(r-N.z)*N.f.x);if(!(F>3.1||D<-2.7)){if(F<1.04&&D<N.speed*m-1.2&&D>0&&m<.67)return{cost:g+42+(21-v)*5,at:m,wall:!0};Qe(D-N.speed*m)<3.2&&m<.52&&(g+=F<1.22?11:1.25)}}}return{cost:g,at:h}}function qy(t,e){if(t.plan&&e.time<t.decision)return t.plan;let n=b3(t,e),i=e.bikes.filter(l=>l.alive&&l!==t&&Qe(l.x-t.x)<52&&Qe(l.z-t.z)<52),s=Uf(t,e,n,i),r=n,a=s.cost,o=!t.air&&t.jumpLock<=0&&t.energy>.32;if(s.wall&&s.at>.49&&o&&t.role==="evade"&&(a=0),t.role==="evade"&&s.at===1/0&&a<10&&(a=0),s.wall&&s.at<=.49&&s.at>=.23&&o){let l={...n,jump:!0,brake:!1};Uf(t,e,l,i).at>.7&&(r=l,a=0)}if(a>4){for(let l of[-1,-.54,0,.54,1])for(let c of[!1,!0]){let u={steer:l,brake:c,gas:!0},f=Uf(t,e,u,i).cost+Qe(n.steer-l)*3+(c?3:0)+Qe(t.turn-l)*.75;f<a&&(r=u,a=f)}if(a>18&&o&&t.role!=="evade")for(let l of[n.steer,-1,1]){let c={steer:l,jump:!0,gas:!0},u=Uf(t,e,c,i).cost+12;u<a&&(a=u,r=c)}}return t.decision=e.time+(s.wall?.052:.091)+.011*t.style,t.plan=r}function C3(t){let e=t|0;return()=>(e=Math.imul(e,1664525)+1013904223|0,(e>>>0)/4294967296)}var rL=[w("\u8F66\u961F\u6218","Team Battle"),w("\u5355\u8F66\u7A81\u56F4","Breakout"),w("\u81EA\u7531\u751F\u5B58","Free-for-All")],Yy=["#ff521e","#19eaff","#f141a9"],Ff=[w("\u4F60","YOU"),"NOVA","KITE","ONYX","FENN","YUKI","RAI","VALE","ARC","LUX","ECHO","LYNX"],jy=["#ff521e","#29f6ff","#d080ff","#eaff41","#ff428e","#538bff","#ffbf27","#25fd91","#a1b5ff","#ff8080","#4ef2c6","#fe85df"];function Zy(t,e){let n=C3(e*43367+45);if(t===1){let i=n()<.5?1:-1,s=(n()<.5?1:-1)*(74+n()*36),r=[[-146*i,s,i*Math.PI/2]],a=[];for(let o of[-145,-95,-48,0,48,95,145])for(let l of[-135,-88,-43,0,43,88,135])Math.abs(o)<20&&Math.abs(l)>122||Math.hypot(o+146*i,l-s)<57||a.push([o,l]);for(;r.length<5;){let o=Math.floor(n()*a.length),[l,c]=a.splice(o,1)[0],u=Math.atan2(-78*i-l,c-s);Math.abs(l)>136&&Math.abs(c)===43&&(u=-Math.sign(l)*Math.PI/2),r.push([l,c,u])}return r}return[[-146,90,1.571],[-146,43,1.571],[-146,2,1.571],[-146,128,1.31],[146,89,-1.571],[146,43,-1.571],[146,4,-1.571],[146,-43,-1.571],[-90,-145,Math.PI],[-44,-145,Math.PI],[0,-149,Math.PI],[68,-145,Math.PI]]}var Ky=(t,e)=>t===1?+(e>0):t===2?e:Math.floor(e/4);var Cc=Math.sin,Jy=Math.cos,Ca=Math.abs;function $y(t,e){{let n=yf(t.s);t.p=Ov(n,t.x,t.h),t.u=n.u;let i=Math.asin(Lt(t.vx/Math.max(1,t.speed),-.45,.45));t.f=n.f.clone().multiplyScalar(Jy(i)).addScaledVector(n.r,Cc(i)),t.r=t.f.clone().cross(n.u).normalize()}}function R3(t,e,n){let i=t*Fv/6,s={i:t,alive:!0,s:[0,7,10,16,19,25][t],x:e?Cc(i)*64:[0,6,-6,11,-11,2][t],z:Jy(i)*64,yaw:-i+(e?t?.69:.06:.12),vx:0,turn:0,lean:0,speed:0,trail:[],cool:0,energy:.72,pulse:0,shield:0,boost:!1,h:0,vh:0,roll:0,impact:0,steer:0,next:0,p:new hi,f:new hi,r:new hi,u:new hi(0,1,0),kills:0};return e?Vv(s,n):$y(s,e),s}function Of(t=!1,e=()=>{},n=0,i=0){var f,p;let r=(t?Zy(i,n):Array(6).fill(null)).map((h,g)=>R3(g,t,h)),a=r[0],o={bikes:r,me:a,seed:n,mode:i,grid:new Map,stepN:0,left:r.length,squads:[],time:0,arena:t,rank:6,over:!1,lap:1,splits:[],last:0};for(let h of r)h.style=Math.sin(n*.609+h.i*4.43),h.team=t?Ky(i,h.i):h.i,h.dye=t&&i!==2?Yy[h.team]:jy[h.i],h.name=Ff[h.i],h.squad=(f=o.squads)[p=h.team]??(f[p]=[]),h.squad.push(h);o.teams=o.squads.length,o.focus=a;function l(h,g,v){h.alive&&(Gv(h),h.killer=g?.i??-1,h.deadAt=o.time,g&&g.team!==h.team&&(g.kills++,g.i||e(w("\u5C01\u9501\u6210\u529F  +1","Elimination  +1"),"pass")),e(h.i?Ff[h.i]+w("  \u51FA\u5C40"," is out"):g?g===h?w("\u649E\u4E0A\u81EA\u5DF1\u7684\u5149\u5899","You hit your own wall"):(g.team===h.team?w("\u961F\u53CB ","Teammate "):"")+Ff[g.i]+w("  \u5C01\u9501\u4E86\u4F60"," blocked you"):v||w("\u649E\u4E0A\u8FB9\u754C","Hit the boundary"),"crash",h))}function c(h,g,v){let m=h.i!==0,d=v.steer,x=v.brake,_=v.gas,y=v.boost;if(h.cool=Math.max(0,h.cool-g),h.shield=Math.max(0,h.shield-g),h.pulse=Math.max(0,h.pulse-g),h.impact=Math.max(0,h.impact-2.6*g),m){let E=hm(h.s+48),T=Zs(E.s-h.s+In/2,In)-In/2,S=T<100&&T>0&&(h.i+Math.floor(E.s))%3?E.x:9*Cc(.0067*h.s+h.i*1.36);for(let I of r)I!==h&&I.s>h.s&&I.s-h.s<38&&Ca(I.x-h.x)<3.8&&(S=Lt(I.x+(h.x>I.x?5:-5),-12,12));d=Lt((S-h.x)*.175-h.vx*.028+yf(h.s+6).k*15,-1,1),x=!1,_=!0,y=Cc(h.s*.016+h.i*1.9)>.8&&h.energy>.08}h.braking=x,h.boost=!x&&y&&h.energy>(h.boost?0:.14),h.energy=Lt(h.energy+g*(h.boost?-.31:t?.11:.056),0,1),h.turn=Ks(h.turn,d,d*h.turn<0?15:10,g);let M=h.boost||h.pulse>0,A=(x?30:m?73.3-h.i*1.5+Lt((a.s-h.s)*.021,-3,3)+Cc(h.s*.015+h.i)*1.6:_?78:60)+(M&&!x?26:0);h.speed=Ks(h.speed,A,x?4.6:M?3.5:h.speed<A?1.32:1.75,g),h.roll+=g*h.speed;{let E=yf(h.s),T=-E.k*h.speed*h.speed*.079,S=h.turn*Math.min(h.speed*.42,x?19:22)+T;h.vx=Ks(h.vx,S,x?12:h.h>0?3.2:7.7,g),h.x+=h.vx*g,Ca(h.x)>Oo-.66&&(h.x=Math.sign(h.x)*(Oo-.67),h.cool<=0&&(h.speed*=.68,h.cool=.65,h.impact=1,m||e(w("\u64E6\u78B0\u62A4\u680F","Grazed the rail"),"hit",h)),h.vx=-Math.sign(h.x)*7);let I=h.s;h.s+=g*Math.sqrt(Math.max(0,h.speed*h.speed-h.vx*h.vx))/Lt(1-E.k*h.x,.88,1.14),h.lean=Ks(h.lean,Lt(h.turn*.51+E.k*h.speed*.38,-.88,.88),9,g),h.vh-=25*g,h.h=Math.max(0,h.h+h.vh*g),h.h||(h.vh<-5&&!m&&e("","land"),h.vh=0);let N=hm(h.s);Zs(I,In)<N.s&&Zs(h.s,In)>=N.s&&Ca(h.x-N.x)<3.3&&(h.energy=Math.min(1,h.energy+.38),h.pulse=1.36,N.jump&&(h.vh=14),m||e(N.jump?w("\u817E\u8DC3","AIR"):w("\u52A0\u901F\u5E26","RUSH"),"pad")),!h.finish&&h.s>=um*In&&(h.finish=o.time)}$y(h,t);let b=h.trail;if(!b.length||h.p.distanceToSquared(b[b.length-1])>(t?1:1.69)){let E=h.p.clone();E.age=o.time,E.s=h.s,E.xLane=h.x,b.push(E)}for(;b.length&&(o.time-b[0].age>(t?8:1.1)||b.length>355);)b.shift()}function u(h,g){let v=!1;if(!h.h)for(let m of r){if(h===m)continue;let d=Zs(m.s-h.s+In/2,In)-In/2;if(d<0||d>115||m.finish)continue;if(d<3.45&&Ca(m.x-h.x)<1.02&&m.h<1.6){let M=h.x>m.x?1:-1;Ca(h.x+M*.8)>Oo-.7&&(M*=-1),h.vx+=M*g*100,h.x=Lt(h.x+M*g*3,-Oo+.67,Oo-.67),!h.boost&&!h.pulse&&!h.cool&&(h.speed=Math.min(h.speed,m.speed*.95))}let x=m.trail;if(!x.length||m.s-x[0].s<d)continue;let _=x[x.length-1];for(let M=x.length-1;M>=0&&(_=x[M],!(m.s-_.s>=d));M--);let y=Ca(_.xLane-h.x);Ca(_.y-h.p.y)>2||(y<(d<3?1.18:.86)&&!h.cool&&!h.boost&&!h.pulse?(h.speed*=.77,h.impact=1,h.cool=.97,h.i||e(w("\u5149\u8F68\u5E72\u6270","Trail interference"),"hit",h)):y>=.9&&y<3.6&&(v=!0))}h.near=v}return o.step=(h,g)=>{if(!o.over){if(o.time+=h,t){if(o.stepN++,o.autopilot=g==null,!o.replay&&o.stepN%12===1&&Xy(o),o.stepN%120===0)for(let[v,m]of o.grid){let d=0;for(;d<m.length&&m[d].age<o.time-13;)d++;d===m.length?o.grid.delete(v):d&&m.splice(0,d)}for(let v of r)v.alive&&(v.clock=o.time,v.intent=o.replay?o.replay(v,o):v.i||g==null?qy(v,o):g);for(let v of r)v.alive&&_f(v,h,v.intent,e,l);Wv(o,h,e,l)}else{for(let v of r)v.alive&&c(v,h,g);for(let v of r)v.alive&&u(v,h)}if(t){let v=r.filter(m=>m.alive).length;o.left=v,o.teams=o.squads.filter(m=>m.some(d=>d.alive)).length,o.allies=a.squad.filter(m=>m.alive).length,o.rank=o.allies?1:o.teams+1,o.focus.alive||(o.focus=a.squad.find(m=>m.alive)||o.focus),(!o.allies||o.teams<=1)&&(o.over=!0)}else o.rank=1+r.filter(v=>v.s>a.s).length,a.s>=o.lap*In&&(o.splits.push(o.time-o.last),o.last=o.time,o.lap===um?o.over=!0:(o.lap++,e(w("\u6700\u540E\u4E00\u5708","Final lap"),"pass")))}},o}var ii=120,nl={coop:"\u534F\u540C\u4F5C\u6218",pinch:"\u4E24\u7FFC\u5939\u903C",air:"\u7A7A\u4E2D\u62E6\u622A",hit:"\u8FD1\u8DDD\u5C01\u9501",vault:"\u8DC3\u5899\u7A81\u56F4",chain:"\u8FDE\u7EED\u5C01\u9501",counter:"\u7A81\u56F4\u53CD\u51FB",final:"\u51B3\u80DC\u5C01\u9501",crowd:"\u6DF7\u6218\u622A\u51FB"};function Qy(t,e,n){let i=t.me;if(n||t.broadcast||i.alive||i.deadAt==null)return e;let s=Math.round(i.deadAt*ii),r=i.killer>=0&&i.killer!==i.i?[i.killer]:[],a={kind:"exit",at:s,target:i.i,ids:r};return[...e,{personal:!0,title:"\u6211\u7684\u51FA\u5C40",kinds:[a.kind],marks:[a],target:i.i,ids:r,first:s,start:Math.max(0,s-10*ii),end:s}]}function e1(t,e){let n=t.bikes.map(()=>[]),i=t.bikes.map(()=>new Uint8Array(ii)),s=new Map,r=[],a,o;function l(m){if(!e||t.autopilot||t.broadcast||t.replay||!t.me.alive)return;(m.kind==="chain"||m.kind==="vault"?m.target===t.me.i:m.ids.includes(t.me.i))&&(!a||a.score<m.score)&&(a=m)}function c(){let m=a;if(a=null,!!m){if(o){let d=p-o.tick;if(d<ii&&o.score>=m.score||o.kind===m.kind&&d<2*ii)return}o={tick:p,kind:m.kind,score:m.score},e(m.kind)}}function u(m){r.push(m),l(m)}let f=ky(t,u),p=0;function h(){if(!(t.stepN<=p)){p=t.stepN;for(let m of t.bikes)i[m.i][p%ii]=+(m.air&&m.h>.25);for(let m of t.bikes){if(!m.alive&&m.deadAt!==t.time)continue;f.observe(m,p);let d=m.intent;if(d){let x=n[m.i],_=x.at(-1),y=+!!d.gas+2*!!d.brake+4*!!d.boost+8*!!d.jump;(!_||_[1]!==d.steer||_[2]!==y)&&x.push([p,d.steer,y])}if(!m.alive){let x=t.bikes[m.killer];if(!x||x.team===m.team)continue;let _=m.strike,y=_?t.time-_.age:0;if(_?_.owner!==x.i||y<0||y>.85:!m.fall)continue;let M=_?i[x.i][Math.round(_.age*ii)%ii]:x.air&&x.h>.5,A=m.air&&m.h>1.25&&M,b=t.mode===2,E=t.mode===1&&x.i===0,T=!t.classic&&t.over&&x.alive;if(!A&&(!x.alive||y>(b||E||T?.8:.5)))continue;let S=b&&t.bikes.some(D=>D.alive&&D!==x&&m.p.distanceToSquared(D.p)<16**2),N={kind:A?"air":E?"counter":T?"final":S?"crowd":"hit",final:T,at:p,target:m.i,team:x.team,ids:[x.i],score:(A?110:E?82:T?67:S?54:14)+Math.round(10*(1-y))+(T?10:0)};u(N),f.finish(x,m,N)}}if(p%12||t.mode===2)return c();for(let m of t.bikes){if(!m.alive)continue;let d=t.bikes.filter(x=>x.alive&&x.team!==m.team&&(x.target===m||!x.i&&t.autopilot===!1)&&Math.abs(x.y-m.y)<=5.5&&x.p.distanceToSquared(m.p)<27**2);for(let x=0;x<d.length;x++)for(let _=x+1;_<d.length;_++){let y=d[x],M=d[_];if(y.team!==M.team||y.target!==m&&M.target!==m)continue;let A=$e(m,y),b=$e(m,M),E=qe(m,y),T=qe(m,M),S=Math.min(y.p.distanceTo(m.p),M.p.distanceTo(m.p));if(S>13)continue;let I=A*b<0&&Math.min(Math.abs(A),Math.abs(b))>1.5&&Math.max(Math.abs(E),Math.abs(T))<18;if(!I&&!(Math.max(E,T)>1&&Math.min(E,T)<0&&Math.abs(E-T)>7||Math.abs(A-b)>6&&y.role!==M.role&&Math.max(E,T)>-3))continue;let N=(m.i*32+y.i)*32+M.i,D=s.get(N);(!D||p-D.last>12)&&(D={start:p,streak:0},s.set(N,D)),D.last=p,D.streak=I?D.streak+1:0;let F=D.streak>=4?"pinch":"coop";if(p-D.start<48&&F==="coop")continue;let U=(F==="pinch"?60:32)+Math.min(14,(p-D.start)/24)+13-S;if((!D.event||p-D.event.at>ii*10)&&(D.event={target:m.i,team:y.team,ids:[y.i,M.i],score:0},r.push(D.event)),U>D.event.score){let k=D.event.kind!==F;Object.assign(D.event,{kind:F,at:p,score:U}),k&&l(D.event)}}}c()}}function g(){let m=[];for(let x of r.slice().sort((_,y)=>_.at-y.at)){let _=m.findLast(y=>y.target===x.target&&x.kind!=="chain"&&!y.kinds.includes("chain")&&y.team===x.team&&x.at-y.first<=ii*13&&x.ids.some(M=>y.ids.includes(M)));_||(_={first:x.opening??x.at,target:x.target,team:x.team,ids:[],marks:[]},m.push(_)),_.ids=[...new Set([..._.ids,...x.ids])],_.marks.push(x),_.start=Math.max(0,_.first-4*ii),_.end=Math.min(p,x.at+(["coop","pinch","vault"].includes(x.kind)?2*ii:ii)),_.kinds=[...new Set(_.marks.map(y=>y.kind))],_.score=Math.max(..._.marks.map(y=>y.score))+_.kinds.length*10+(_.kinds.includes("pinch")&&_.kinds.includes("air")?50:0),x.kind==="chain"&&(_.chain=!0),_.title=_.kinds.filter(y=>y!=="coop"||!_.kinds.includes("pinch")).filter(y=>y!=="hit"||_.kinds.length===1).slice(0,3).map(y=>nl[y]).join(" \xB7 "),x.kind==="chain"&&(x.doubleAir?_.title="\u7A7A\u4E2D\u53CC\u622A":x.airAt?_.title="\u7A7A\u4E2D\u62E6\u622A \xB7 \u8FDE\u7EED\u5C01\u9501":x.final&&(_.title="\u8FDE\u7EED\u5C01\u9501 \xB7 \u51B3\u80DC"))}let d=[];for(let x of m.sort((_,y)=>y.score-_.score))d.length>=6||d.length>=2&&x.kinds.length===1&&x.kinds[0]==="hit"||d.some(_=>_.chain&&_.ids.includes(x.target)&&x.ids.includes(_.target)&&x.first>=_.first&&x.first<=_.marks.at(-1).at)||d.some(_=>_.target===x.target&&Math.min(_.end,x.end)-Math.max(_.start,x.start)>ii)||d.push(x);return d}function v(m){let d=(t.classic?Of:Or)(!0,m,t.seed,t.mode,t.district,t.archived);return d.broadcast=t.broadcast,d.classic=t.classic,d.me.name=t.me.name,d.replay=zr({tape:n,tasks:n.map(()=>[])}),d}return{sample:h,clips:g,restore:v,tape:n,events:r}}function t1(t,e){let n=[],i=t.marks.filter(r=>r.kind!=="coop");t.chain&&i.push({at:t.first}),i.length||i.push(t.marks.at(-1));for(let r=t.start;r<t.end;){let a=e&&t.tactical&&i.some(l=>Math.abs(r-l.at)<78),o=e&&(a||i.some(l=>r>=l.at-132&&r<l.at+48));if(a){n.push({tick:r,quarter:a},{tick:r,quarter:a}),r++;continue}n.push({tick:r,half:o}),r+=o?1:2}let s=t.soloWin?100:t.end-t.marks.at(-1).at<48?t.tactical&&e?84:40:1;for(let r=0;r<s;r++)n.push({tick:t.end,half:!1});return n}function Dm(t,e,n,i,s,r){let a=t.canvas.width/s,o=t.canvas.height/s,l=new ie,c=[],u=[];t.save(),t.scale(s,s),t.font="bold 13px Menlo, monospace",t.textAlign="center",t.textBaseline="middle",t.lineJoin="round";for(let f of n){let p=f.air&&f.h>.1,h=r?.includes(f.i)?f.name.replace("\u2726 ",""):"";if(!f.alive||!h&&!p||(l.copy(f.p).project(e),Math.max(Math.abs(l.x),Math.abs(l.y),Math.abs(l.z))>1))continue;let g=(1+l.x)*a/2,v=(1-l.y)*o/2,m=f.team?f.dye:i,x=$(1.95*o/(2*e.position.distanceTo(f.p)*Math.tan(e.fov*Math.PI/360)),11,29)+Math.min(7,f.h),_=p?(f.vy>0?"\u2191 ":"\u2193 ")+f.h.toFixed(1)+" m":"",y=r?.[0]===f.i&&v<o*.73;c.push({x:g,y:v,ring:x,color:m,below:y,label:[h,_].filter(Boolean).join(" ")}),p&&(t.beginPath(),t.arc(g,v,x,0,Math.PI*2),t.lineWidth=4,t.strokeStyle="#041322d9",t.stroke(),t.strokeStyle=m,t.lineWidth=2,t.stroke())}for(let{x:f,y:p,ring:h,color:g,below:v,label:m}of c){t.strokeStyle=g;let d=t.measureText(m).width/2+7,x=$(f,d+3,a-d-3),_;for(let y=0;y<8&&(_=$(p+(y%2?1:-1)*(v?-1:1)*(h+18+Math.floor(y/2)*26),14,o-14),!(c.every(M=>Math.abs(M.y-_)>M.ring+12||Math.abs(M.x-x)>d+M.ring+2)&&u.every(M=>Math.abs(M.y-_)>24||Math.abs(M.x-x)>d+M.half+3)));y++);u.push({x,y:_,half:d}),t.beginPath(),t.moveTo(f,p+Math.sign(_-p)*h),t.lineTo(x,_),t.lineWidth=1.5,t.stroke(),t.beginPath(),t.roundRect(x-d,_-11,d*2,22,5),t.fillStyle="#031326ed",t.fill(),t.stroke(),t.fillStyle="#fff",t.fillText(m,x,_+.5)}t.restore()}function n1(t){let e=t.getContext("2d");return(n,i,s)=>{if(!(n?.overview&&n.bikes.some(c=>c.alive&&c.air&&c.h>.1))){t.hidden||(t.hidden=!0);return}t.hidden=!1;let a=Math.min(1.5,devicePixelRatio),o=Math.round(innerWidth*a),l=Math.round(innerHeight*a);t.width!==o||t.height!==l?(t.width=o,t.height=l):e.clearRect(0,0,o,l),Dm(e,i,n.bikes,s,a)}}function I3(t,e=t.start){return t.chain?t.ids[e>t.first?1:0]:t.target}function k3(t){return t.audit||t.soloWin||t.personal||t.chain||t.kinds.includes("vault")?t.target:t.marks.findLast(n=>!["pinch","coop"].includes(n.kind))?.ids[0]??t.ids[0]}function Bf(t,e){let n=e.bikes[t.target],i=[...t.ids,...t.extra||[]].map(y=>e.bikes[y]),s=t.marks.find(y=>y.kind==="air")?.at??t.marks[0].airAt,r=e.bikes[k3(t)],a=new ie,o=new ie,l=0,c=new ie,u=t.chain||t.kinds.includes("counter"),f=u?48:30,p=new ie,h=new ie,g=new ie,v=0;function m(y){return $((f+20-y.p.distanceTo(n.p))/20,0,1)*$(1-(e.time-(y.deadAt??e.time))*2,0,1)}function d(y=!0){y&&(e.focus=n);let M=r.x,A=r.x,b=r.z,E=r.z;for(let U of[n,...i]){let k=(t.tactical&&!t.soloWin&&!t.audit?1:$((95-U.p.distanceTo(r.p))/28,0,1))*$(1-(e.time-(U.deadAt??e.time))*1.6,0,1),C=r.x+(U.x-r.x)*k,O=r.z+(U.z-r.z)*k;M=Math.min(M,C),A=Math.max(A,C),b=Math.min(b,O),E=Math.max(E,O)}o.set((M+A)/2,r.y,(b+E)/2),a.lerp(o,l?.13:1);let T=Math.max(42,(A-M+24)*9/16,E-b+30)*(t.tactical?1.12:1);l+=(T-l)*(l?.09:1),g.copy(n.p);let S=1;for(let U of i){let k=m(U);g.addScaledVector(U.p,k),S+=k}g.divideScalar(S),g.y+=1.2,p.lerp(g,v?.17:1);let I=0;for(let U of[n,...i]){let k=U===n?1:m(U);I=Math.max(I,U.p.distanceTo(p)*k)}let N=s?$((e.stepN-s+260)/160,0,1):0,D=N*N*(3-2*N);if(h.set(-10-9*D,23-11*D,16-21*D).normalize(),e.district){c.set(-Math.sign(p.x)*Math.max(0,Math.abs(p.x)-372),0,-Math.sign(p.z)*Math.max(0,Math.abs(p.z)-372));let U=$(c.length()/65,0,1);c.normalize(),c.y=.82,h.lerp(c.normalize(),U*U*(3-2*U)).normalize()}let F=Math.max(26-6*D,Math.min(u?67:49,(I+3)*2.35));v+=(F-v)*(v?.08:1)}function x(y){y.up.set(0,1,0),y.position.copy(p).addScaledVector(h,v*Math.max(1,1/y.aspect)),y.lookAt(p),y.fov=60}function _(y){y.up.set(0,0,-1),y.position.copy(a),y.position.y+=l*1.32,y.lookAt(a),y.fov=54}return{update:d,direct:x,overhead:_,anchor:r,get hero(){return e.bikes[I3(t,e.stepN)]}}}function i1(t,e){let n=s=>e.bikes[s].name,i=t.ids.map(n).join(" + ");if(t.personal){let s=(t.end-t.start)/120;return w("\u51FA\u5C40\u524D ","Last ")+(s===10?"10":s.toFixed(2))+w(" \u79D2"," s")+(i?w("  \xB7  \u5C01\u9501\u8005 ","  \xB7  Blocked by ")+i:"")}return t.chain?n(t.target)+" \u2192 "+i:t.kinds[0]==="vault"?n(t.target)+w(" \u8D8A\u8FC7 "," clears ")+n(t.marks[0].ids[0])+w(" \u7684\u5149\u5899","\u2019s wall"):i+" \u2192 "+n(t.target)}function Nm(t,e){if(t.tactical)return t.cues.findLast(([s])=>e>=s)[1];if(t.personal)return e===t.end?w("\u51FA\u5C40","Eliminated"):w("\u8DDD\u51FA\u5C40 ","Elimination in ")+((t.end-e)/120).toFixed(1)+w(" \u79D2"," s");let n=t.marks.at(-1);if(t.chain)return e<t.first-130?w("\u8FFD\u9010","Chase"):e<t.first?n.airAt===t.first?w("\u7A7A\u4E2D\u62E6\u622A","Air intercept"):w("\u62A2\u5360\u524D\u8DEF","Taking the lead"):e<n.at?n.doubleAir?w("\u7A7A\u4E2D\u62E6\u622A \xB7 \u9996\u6B21\u547D\u4E2D","Air intercept \xB7 First hit"):w("\u9996\u6B21\u5C01\u9501 \xB7 \u518D\u6B21\u51FA\u51FB","First hit \xB7 Back in pursuit"):n.doubleAir?w("\u7A7A\u4E2D\u53CC\u622A","Double air intercept"):n.final?w("\u8FDE\u7EED\u5C01\u9501 \xB7 \u51B3\u80DC","Streak \xB7 Match point"):w("\u8FDE\u7EED\u5C01\u9501","Streak");let i=t.marks.find(s=>s.kind!=="coop"&&s.at>=e-36)??n;return e>=n.at&&["hit","air","counter","final","crowd"].includes(n.kind)?Es(nl[n.kind])+w("\u6210\u529F"," \xB7 Success"):e>=i.at-155&&e<=i.at+72?Es(nl[i.kind]):t.ids.length>1&&P3(t)?w("\u534F\u540C\u8FFD\u51FB","Team pursuit"):w("\u8FFD\u9010","Chase")}function P3(t){return t.kinds.some(e=>e==="pinch"||e==="coop")}function s1(t,e,n,i,s,r,a,o,l){let c=l==="chase"||l==="helmet"?i.focus:null,u=s.tick,f=n.marks.find(b=>b.at>=u-36&&b.kind!=="coop")??n.marks.at(-1),p=u>=f.at-155?f.ids:n.ids,h=b=>b.team?b.dye:a,g='Arial,"PingFang SC","Microsoft YaHei",sans-serif',v=(b,E,T,S,I,N="left",D=g)=>(t.font="bold "+S+"px "+D,t.fillStyle=I,t.textAlign=N,t.fillText(b,E,T),t.measureText(b).width);t.drawImage(e,0,0,1920,1080),l==="top"&&Dm(t,o,i.bikes,a,2,n.tactical?[n.target,...n.ids,...n.extra||[]]:null);let m=t.createLinearGradient(0,0,0,1080);if(m.addColorStop(0,"#020a18db"),m.addColorStop(.17,"#020a1800"),m.addColorStop(.73,"#020a1800"),m.addColorStop(1,"#020a18ef"),t.fillStyle=m,t.fillRect(0,0,1920,1080),v("RIFT",62,82,48,"#ff6638","left","Arial Black,Arial"),v(n.tactical?n.title+"   /   "+n.source:(i.classic?w("\u7ECF\u5178\u56DE\u653E","Classic replay"):ji[i.mode])+"   /   #"+i.seed,218,79,28,"#edf5ff"),v(r(u/120),1858,82,38,"#fff","right","Menlo,monospace"),c){let b=n.tactical&&!n.soloWin&&!n.audit?w("\u88AB\u5C01\u9501\u8005","Target"):w("\u4E3B\u89D2\u89C6\u89D2","Rider");if(v(b+"  /  "+c.name,1858,130,28,h(c),"right"),l==="chase"&&n.tactical){let E=c.p.clone().project(o),T=(1+E.x)*960,S=(1-E.y)*540,I=c.alive?c.name:c.name+w(" \xB7 \u51FA\u5C40"," \xB7 OUT");t.save(),t.font="bold 25px Arial,sans-serif";let N=t.measureText(I).width+30;t.strokeStyle=h(c),t.lineWidth=3,t.beginPath(),t.moveTo(T+36,S),t.lineTo(T+70,S-25),t.lineTo(T+92,S-25),t.stroke(),t.fillStyle="#041322df",t.beginPath(),t.roundRect(T+92,S-48,N,46,8),t.fill(),t.stroke(),t.textBaseline="middle",v(I,T+107,S-24,25,"#fff"),t.restore()}}let d=f.kind==="vault",x=n.audit||n.personal||n.chain||n.soloWin||d?[n.target]:p,_=n.audit||n.personal||n.soloWin?[]:n.chain?p:d?[f.ids[0]]:[n.target],y=h(i.bikes[x[0]]),M=x.map(b=>i.bikes[b].name).join("  +  "),A=92+v(M,92,938,30,y);n.soloWin?v(w("   /   \u5269\u4F59\u5BF9\u624B ","   /   Rivals left ")+(i.left-1)+w("   \xB7   \u5C01\u9501 ","   \xB7   KOs ")+i.bikes[n.target].kills,A,938,30,"#fff"):n.personal&&p.length?v(w("   /   \u5C01\u9501\u8005 ","   /   Blocked by ")+i.bikes[p[0]].name,A,938,30,h(i.bikes[p[0]])):!n.personal&&!n.audit&&(A+=v(d?"   \u2191   ":"   \u2192   ",A,938,30,"#fff"));for(let[b,E]of _.entries())b&&(A+=v("   +   ",A,938,30,"#fff")),A+=v(i.bikes[E].name,A,938,30,h(i.bikes[E]));t.fillStyle=y,t.fillRect(63,912,7,100),v(Nm(n,u),92,1009,n.tactical?45:53,"#fff"),s.quarter?v(w("0.25\xD7   \u6162\u52A8\u4F5C","0.25\xD7   Slow motion"),1858,1005,32,"#83fff2","right"):s.half&&v(w("0.5\xD7   \u6162\u52A8\u4F5C","0.5\xD7   Slow motion"),1858,1005,32,"#83fff2","right"),t.fillStyle="#73f7e3",t.fillRect(0,1075,1920*(u-n.start)/(n.end-n.start),5)}var Ym=(t,e,n)=>{if(!e.has(t))throw TypeError("Cannot "+n)},H=(t,e,n)=>(Ym(t,e,"read from private field"),n?n.call(t):e.get(t)),pt=(t,e,n)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,n)},En=(t,e,n,i)=>(Ym(t,e,"write to private field"),i?i.call(t,n):e.set(t,n),n),L3=(t,e,n,i)=>({set _(s){En(t,e,s,n)},get _(){return H(t,e,i)}}),yt=(t,e,n)=>(Ym(t,e,"access private method"),n),Mt=new Uint8Array(8),_s=new DataView(Mt.buffer),xn=t=>[(t%256+256)%256],Ct=t=>(_s.setUint16(0,t,!1),[Mt[0],Mt[1]]),z3=t=>(_s.setInt16(0,t,!1),[Mt[0],Mt[1]]),a1=t=>(_s.setUint32(0,t,!1),[Mt[1],Mt[2],Mt[3]]),ze=t=>(_s.setUint32(0,t,!1),[Mt[0],Mt[1],Mt[2],Mt[3]]),D3=t=>(_s.setInt32(0,t,!1),[Mt[0],Mt[1],Mt[2],Mt[3]]),za=t=>(_s.setUint32(0,Math.floor(t/2**32),!1),_s.setUint32(4,t,!1),[Mt[0],Mt[1],Mt[2],Mt[3],Mt[4],Mt[5],Mt[6],Mt[7]]),jm=t=>(_s.setInt16(0,2**8*t,!1),[Mt[0],Mt[1]]),vs=t=>(_s.setInt32(0,2**16*t,!1),[Mt[0],Mt[1],Mt[2],Mt[3]]),Um=t=>(_s.setInt32(0,2**30*t,!1),[Mt[0],Mt[1],Mt[2],Mt[3]]),Di=(t,e=!1)=>{let n=Array(t.length).fill(null).map((i,s)=>t.charCodeAt(s));return e&&n.push(0),n},qf=t=>t&&t[t.length-1],Zm=t=>{let e;for(let n of t)(!e||n.presentationTimestamp>e.presentationTimestamp)&&(e=n);return e},ys=(t,e,n=!0)=>{let i=t*e;return n?Math.round(i):i},o1=t=>{let e=t*(Math.PI/180),n=Math.cos(e),i=Math.sin(e);return[n,i,0,-i,n,0,0,0,1]},l1=o1(0),c1=t=>[vs(t[0]),vs(t[1]),Um(t[2]),vs(t[3]),vs(t[4]),Um(t[5]),vs(t[6]),vs(t[7]),Um(t[8])],kc=t=>!t||typeof t!="object"?t:Array.isArray(t)?t.map(kc):Object.fromEntries(Object.entries(t).map(([e,n])=>[e,kc(n)])),al=t=>t>=0&&t<2**32,un=(t,e,n)=>({type:t,contents:e&&new Uint8Array(e.flat(10)),children:n}),Wt=(t,e,n,i,s)=>un(t,[xn(e),a1(n),i??[]],s),N3=t=>{let e=512;return t.fragmented?un("ftyp",[Di("iso5"),ze(e),Di("iso5"),Di("iso6"),Di("mp41")]):un("ftyp",[Di("isom"),ze(e),Di("isom"),t.holdsAvc?Di("avc1"):[],Di("mp41")])},Fm=t=>({type:"mdat",largeSize:t}),U3=t=>({type:"free",size:t}),Vf=(t,e,n=!1)=>un("moov",null,[F3(e,t),...t.map(i=>O3(i,e)),n?gb(t):null]),F3=(t,e)=>{let n=ys(Math.max(0,...e.filter(a=>a.samples.length>0).map(a=>{let o=Zm(a.samples);return o.presentationTimestamp+o.duration})),Vm),i=Math.max(...e.map(a=>a.id))+1,s=!al(t)||!al(n),r=s?za:ze;return Wt("mvhd",+s,0,[r(t),r(t),ze(Vm),r(n),vs(1),jm(1),Array(10).fill(0),c1(l1),Array(24).fill(0),ze(i)])},O3=(t,e)=>un("trak",null,[B3(t,e),V3(t,e)]),B3=(t,e)=>{let n=Zm(t.samples),i=ys(n?n.presentationTimestamp+n.duration:0,Vm),s=!al(e)||!al(i),r=s?za:ze,a;return t.info.type==="video"?a=typeof t.info.rotation=="number"?o1(t.info.rotation):t.info.rotation:a=l1,Wt("tkhd",+s,3,[r(e),r(e),ze(t.id),ze(0),r(i),Array(8).fill(0),Ct(0),Ct(0),jm(t.info.type==="audio"?1:0),Ct(0),c1(a),vs(t.info.type==="video"?t.info.width:0),vs(t.info.type==="video"?t.info.height:0)])},V3=(t,e)=>un("mdia",null,[H3(t,e),G3(t.info.type==="video"?"vide":"soun"),W3(t)]),H3=(t,e)=>{let n=Zm(t.samples),i=ys(n?n.presentationTimestamp+n.duration:0,t.timescale),s=!al(e)||!al(i),r=s?za:ze;return Wt("mdhd",+s,0,[r(e),r(e),ze(t.timescale),r(i),Ct(21956),Ct(0)])},G3=t=>Wt("hdlr",0,0,[Di("mhlr"),Di(t),ze(0),ze(0),ze(0),Di("mp4-muxer-hdlr",!0)]),W3=t=>un("minf",null,[t.info.type==="video"?X3():q3(),Y3(),K3(t)]),X3=()=>Wt("vmhd",0,1,[Ct(0),Ct(0),Ct(0),Ct(0)]),q3=()=>Wt("smhd",0,0,[Ct(0),Ct(0)]),Y3=()=>un("dinf",null,[j3()]),j3=()=>Wt("dref",0,0,[ze(1)],[Z3()]),Z3=()=>Wt("url ",0,1),K3=t=>{let e=t.compositionTimeOffsetTable.length>1||t.compositionTimeOffsetTable.some(n=>n.sampleCompositionTimeOffset!==0);return un("stbl",null,[J3(t),ub(t),hb(t),fb(t),db(t),pb(t),e?mb(t):null])},J3=t=>Wt("stsd",0,0,[ze(1)],[t.info.type==="video"?$3(Eb[t.info.codec],t):ob(Cb[t.info.codec],t)]),$3=(t,e)=>un(t,[Array(6).fill(0),Ct(1),Ct(0),Ct(0),Array(12).fill(0),Ct(e.info.width),Ct(e.info.height),ze(4718592),ze(4718592),ze(0),Ct(1),Array(32).fill(0),Ct(24),z3(65535)],[bb[e.info.codec](e),e.info.decoderConfig.colorSpace?nb(e):null]),Q3={bt709:1,bt470bg:5,smpte170m:6},eb={bt709:1,smpte170m:6,"iec61966-2-1":13},tb={rgb:0,bt709:1,bt470bg:5,smpte170m:6},nb=t=>un("colr",[Di("nclx"),Ct(Q3[t.info.decoderConfig.colorSpace.primaries]),Ct(eb[t.info.decoderConfig.colorSpace.transfer]),Ct(tb[t.info.decoderConfig.colorSpace.matrix]),xn((t.info.decoderConfig.colorSpace.fullRange?1:0)<<7)]),ib=t=>t.info.decoderConfig&&un("avcC",[...new Uint8Array(t.info.decoderConfig.description)]),sb=t=>t.info.decoderConfig&&un("hvcC",[...new Uint8Array(t.info.decoderConfig.description)]),rb=t=>{if(!t.info.decoderConfig)return null;let e=t.info.decoderConfig;if(!e.colorSpace)throw new Error("'colorSpace' is required in the decoder config for VP9.");let n=e.codec.split("."),i=Number(n[1]),s=Number(n[2]),o=(Number(n[3])<<4)+(0<<1)+Number(e.colorSpace.fullRange);return Wt("vpcC",1,0,[xn(i),xn(s),xn(o),xn(2),xn(2),xn(2),Ct(0)])},ab=()=>{let n=(1<<7)+1;return un("av1C",[n,0,0,0])},ob=(t,e)=>un(t,[Array(6).fill(0),Ct(1),Ct(0),Ct(0),ze(0),Ct(e.info.numberOfChannels),Ct(16),Ct(0),Ct(0),vs(e.info.sampleRate)],[Rb[e.info.codec](e)]),lb=t=>{let e=new Uint8Array(t.info.decoderConfig.description);return Wt("esds",0,0,[ze(58753152),xn(32+e.byteLength),Ct(1),xn(0),ze(75530368),xn(18+e.byteLength),xn(64),xn(21),a1(0),ze(130071),ze(130071),ze(92307584),xn(e.byteLength),...e,ze(109084800),xn(1),xn(2)])},cb=t=>{let e=3840,n=0,i=t.info.decoderConfig?.description;if(i){if(i.byteLength<18)throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");let s=ArrayBuffer.isView(i)?new DataView(i.buffer,i.byteOffset,i.byteLength):new DataView(i);e=s.getUint16(10,!0),n=s.getInt16(14,!0)}return un("dOps",[xn(0),xn(t.info.numberOfChannels),Ct(e),ze(t.info.sampleRate),jm(n),xn(0)])},ub=t=>Wt("stts",0,0,[ze(t.timeToSampleTable.length),t.timeToSampleTable.map(e=>[ze(e.sampleCount),ze(e.sampleDelta)])]),hb=t=>{if(t.samples.every(n=>n.type==="key"))return null;let e=[...t.samples.entries()].filter(([,n])=>n.type==="key");return Wt("stss",0,0,[ze(e.length),e.map(([n])=>ze(n+1))])},fb=t=>Wt("stsc",0,0,[ze(t.compactlyCodedChunkTable.length),t.compactlyCodedChunkTable.map(e=>[ze(e.firstChunk),ze(e.samplesPerChunk),ze(1)])]),db=t=>Wt("stsz",0,0,[ze(0),ze(t.samples.length),t.samples.map(e=>ze(e.size))]),pb=t=>t.finalizedChunks.length>0&&qf(t.finalizedChunks).offset>=2**32?Wt("co64",0,0,[ze(t.finalizedChunks.length),t.finalizedChunks.map(e=>za(e.offset))]):Wt("stco",0,0,[ze(t.finalizedChunks.length),t.finalizedChunks.map(e=>ze(e.offset))]),mb=t=>Wt("ctts",0,0,[ze(t.compositionTimeOffsetTable.length),t.compositionTimeOffsetTable.map(e=>[ze(e.sampleCount),ze(e.sampleCompositionTimeOffset)])]),gb=t=>un("mvex",null,t.map(xb)),xb=t=>Wt("trex",0,0,[ze(t.id),ze(1),ze(0),ze(0),ze(0)]),r1=(t,e)=>un("moof",null,[vb(t),...e.map(yb)]),vb=t=>Wt("mfhd",0,0,[ze(t)]),u1=t=>{let e=0,n=0,i=0,s=0,r=t.type==="delta";return n|=+r,r?e|=1:e|=2,e<<24|n<<16|i<<8|s},yb=t=>un("traf",null,[_b(t),Mb(t),wb(t)]),_b=t=>{let e=0;e|=8,e|=16,e|=32,e|=131072;let n=t.currentChunk.samples[1]??t.currentChunk.samples[0],i={duration:n.timescaleUnitsToNextSample,size:n.size,flags:u1(n)};return Wt("tfhd",0,e,[ze(t.id),ze(i.duration),ze(i.size),ze(i.flags)])},Mb=t=>Wt("tfdt",1,0,[za(ys(t.currentChunk.startTimestamp,t.timescale))]),wb=t=>{let e=t.currentChunk.samples.map(v=>v.timescaleUnitsToNextSample),n=t.currentChunk.samples.map(v=>v.size),i=t.currentChunk.samples.map(u1),s=t.currentChunk.samples.map(v=>ys(v.presentationTimestamp-v.decodeTimestamp,t.timescale)),r=new Set(e),a=new Set(n),o=new Set(i),l=new Set(s),c=o.size===2&&i[0]!==i[1],u=r.size>1,f=a.size>1,p=!c&&o.size>1,h=l.size>1||[...l].some(v=>v!==0),g=0;return g|=1,g|=4*+c,g|=256*+u,g|=512*+f,g|=1024*+p,g|=2048*+h,Wt("trun",1,g,[ze(t.currentChunk.samples.length),ze(t.currentChunk.offset-t.currentChunk.moofOffset||0),c?ze(i[0]):[],t.currentChunk.samples.map((v,m)=>[u?ze(e[m]):[],f?ze(n[m]):[],p?ze(i[m]):[],h?D3(s[m]):[]])])},Sb=t=>un("mfra",null,[...t.map(Tb),Ab()]),Tb=(t,e)=>Wt("tfra",1,0,[ze(t.id),ze(63),ze(t.finalizedChunks.length),t.finalizedChunks.map(i=>[za(ys(i.startTimestamp,t.timescale)),za(i.moofOffset),ze(e+1),ze(1),ze(1)])]),Ab=()=>Wt("mfro",0,0,[ze(0)]),Eb={avc:"avc1",hevc:"hvc1",vp9:"vp09",av1:"av01"},bb={avc:ib,hevc:sb,vp9:rb,av1:ab},Cb={aac:"mp4a",opus:"Opus"},Rb={aac:lb,opus:cb},RL=Symbol("isTarget"),$f=class{},Km=class extends $f{constructor(){super(...arguments),this.buffer=null}},h1=class extends $f{constructor(t){if(super(),this.options=t,typeof t!="object")throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");if(t.onData){if(typeof t.onData!="function")throw new TypeError("options.onData, when provided, must be a function.");if(t.onData.length<2)throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.")}if(t.chunked!==void 0&&typeof t.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(t.chunkSize!==void 0&&(!Number.isInteger(t.chunkSize)||t.chunkSize<1024))throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.")}},Ib=class extends $f{constructor(t,e){if(super(),this.stream=t,this.options=e,!(t instanceof FileSystemWritableFileStream))throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");if(e!==void 0&&typeof e!="object")throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");if(e&&e.chunkSize!==void 0&&(!Number.isInteger(e.chunkSize)||e.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer")}},Ra,il,f1=class{constructor(){this.pos=0,pt(this,Ra,new Uint8Array(8)),pt(this,il,new DataView(H(this,Ra).buffer)),this.offsets=new WeakMap}seek(t){this.pos=t}writeU32(t){H(this,il).setUint32(0,t,!1),this.write(H(this,Ra).subarray(0,4))}writeU64(t){H(this,il).setUint32(0,Math.floor(t/2**32),!1),H(this,il).setUint32(4,t,!1),this.write(H(this,Ra).subarray(0,8))}writeAscii(t){for(let e=0;e<t.length;e++)H(this,il).setUint8(e%8,t.charCodeAt(e)),e%8===7&&this.write(H(this,Ra));t.length%8!==0&&this.write(H(this,Ra).subarray(0,t.length%8))}writeBox(t){if(this.offsets.set(t,this.pos),t.contents&&!t.children)this.writeBoxHeader(t,t.size??t.contents.byteLength+8),this.write(t.contents);else{let e=this.pos;if(this.writeBoxHeader(t,0),t.contents&&this.write(t.contents),t.children)for(let s of t.children)s&&this.writeBox(s);let n=this.pos,i=t.size??n-e;this.seek(e),this.writeBoxHeader(t,i),this.seek(n)}}writeBoxHeader(t,e){this.writeU32(t.largeSize?1:e),this.writeAscii(t.type),t.largeSize&&this.writeU64(e)}measureBoxHeader(t){return 8+(t.largeSize?8:0)}patchBox(t){let e=this.pos;this.seek(this.offsets.get(t)),this.writeBox(t),this.seek(e)}measureBox(t){if(t.contents&&!t.children)return this.measureBoxHeader(t)+t.contents.byteLength;{let e=this.measureBoxHeader(t);if(t.contents&&(e+=t.contents.byteLength),t.children)for(let n of t.children)n&&(e+=this.measureBox(n));return e}}};Ra=new WeakMap;il=new WeakMap;var Hf,La,Nc,Rc,Gf,Om,kb=class extends f1{constructor(t){super(),pt(this,Gf),pt(this,Hf,void 0),pt(this,La,new ArrayBuffer(2**16)),pt(this,Nc,new Uint8Array(H(this,La))),pt(this,Rc,0),En(this,Hf,t)}write(t){yt(this,Gf,Om).call(this,this.pos+t.byteLength),H(this,Nc).set(t,this.pos),this.pos+=t.byteLength,En(this,Rc,Math.max(H(this,Rc),this.pos))}finalize(){yt(this,Gf,Om).call(this,this.pos),H(this,Hf).buffer=H(this,La).slice(0,Math.max(H(this,Rc),this.pos))}};Hf=new WeakMap;La=new WeakMap;Nc=new WeakMap;Rc=new WeakMap;Gf=new WeakSet;Om=function(t){let e=H(this,La).byteLength;for(;e<t;)e*=2;if(e===H(this,La).byteLength)return;let n=new ArrayBuffer(e),i=new Uint8Array(n);i.set(H(this,Nc),0),En(this,La,n),En(this,Nc,i)};var Pb=2**24,Lb=2,Pc,Ia,Ic,nr,mi,Yf,Bm,Jm,d1,$m,p1,Lc,jf,Qm=class extends f1{constructor(t){super(),pt(this,Yf),pt(this,Jm),pt(this,$m),pt(this,Lc),pt(this,Pc,void 0),pt(this,Ia,[]),pt(this,Ic,void 0),pt(this,nr,void 0),pt(this,mi,[]),En(this,Pc,t),En(this,Ic,t.options?.chunked??!1),En(this,nr,t.options?.chunkSize??Pb)}write(t){H(this,Ia).push({data:t.slice(),start:this.pos}),this.pos+=t.byteLength}flush(){if(H(this,Ia).length===0)return;let t=[],e=[...H(this,Ia)].sort((n,i)=>n.start-i.start);t.push({start:e[0].start,size:e[0].data.byteLength});for(let n=1;n<e.length;n++){let i=t[t.length-1],s=e[n];s.start<=i.start+i.size?i.size=Math.max(i.size,s.start+s.data.byteLength-i.start):t.push({start:s.start,size:s.data.byteLength})}for(let n of t){n.data=new Uint8Array(n.size);for(let i of H(this,Ia))n.start<=i.start&&i.start<n.start+n.size&&n.data.set(i.data,i.start-n.start);H(this,Ic)?(yt(this,Yf,Bm).call(this,n.data,n.start),yt(this,Lc,jf).call(this)):H(this,Pc).options.onData?.(n.data,n.start)}H(this,Ia).length=0}finalize(){H(this,Ic)&&yt(this,Lc,jf).call(this,!0)}};Pc=new WeakMap;Ia=new WeakMap;Ic=new WeakMap;nr=new WeakMap;mi=new WeakMap;Yf=new WeakSet;Bm=function(t,e){let n=H(this,mi).findIndex(o=>o.start<=e&&e<o.start+H(this,nr));n===-1&&(n=yt(this,$m,p1).call(this,e));let i=H(this,mi)[n],s=e-i.start,r=t.subarray(0,Math.min(H(this,nr)-s,t.byteLength));i.data.set(r,s);let a={start:s,end:s+r.byteLength};if(yt(this,Jm,d1).call(this,i,a),i.written[0].start===0&&i.written[0].end===H(this,nr)&&(i.shouldFlush=!0),H(this,mi).length>Lb){for(let o=0;o<H(this,mi).length-1;o++)H(this,mi)[o].shouldFlush=!0;yt(this,Lc,jf).call(this)}r.byteLength<t.byteLength&&yt(this,Yf,Bm).call(this,t.subarray(r.byteLength),e+r.byteLength)};Jm=new WeakSet;d1=function(t,e){let n=0,i=t.written.length-1,s=-1;for(;n<=i;){let r=Math.floor(n+(i-n+1)/2);t.written[r].start<=e.start?(n=r+1,s=r):i=r-1}for(t.written.splice(s+1,0,e),(s===-1||t.written[s].end<e.start)&&s++;s<t.written.length-1&&t.written[s].end>=t.written[s+1].start;)t.written[s].end=Math.max(t.written[s].end,t.written[s+1].end),t.written.splice(s+1,1)};$m=new WeakSet;p1=function(t){let n={start:Math.floor(t/H(this,nr))*H(this,nr),data:new Uint8Array(H(this,nr)),written:[],shouldFlush:!1};return H(this,mi).push(n),H(this,mi).sort((i,s)=>i.start-s.start),H(this,mi).indexOf(n)};Lc=new WeakSet;jf=function(t=!1){for(let e=0;e<H(this,mi).length;e++){let n=H(this,mi)[e];if(!(!n.shouldFlush&&!t)){for(let i of n.written)H(this,Pc).options.onData?.(n.data.subarray(i.start,i.end),n.start+i.start);H(this,mi).splice(e--,1)}}};var zb=class extends Qm{constructor(t){super(new h1({onData:(e,n)=>t.stream.write({type:"write",data:e,position:n}),chunked:!0,chunkSize:t.options?.chunkSize}))}},Vm=1e3,Db=["avc","hevc","vp9","av1"],Nb=["aac","opus"],Ub=2082844800,Fb=["strict","offset","cross-track-offset"],Xe,nt,Zf,pi,Pn,An,sl,rl,e0,ka,Pa,zc,Hm,m1,Gm,g1,t0,x1,Wm,v1,n0,y1,Wf,Xm,xs,tr,i0,_1,Dc,Kf,Jf,s0,ol,Uc,Xf,qm,M1=class{constructor(t){if(pt(this,Hm),pt(this,Gm),pt(this,t0),pt(this,Wm),pt(this,n0),pt(this,Wf),pt(this,xs),pt(this,i0),pt(this,Dc),pt(this,Jf),pt(this,ol),pt(this,Xf),pt(this,Xe,void 0),pt(this,nt,void 0),pt(this,Zf,void 0),pt(this,pi,void 0),pt(this,Pn,null),pt(this,An,null),pt(this,sl,Math.floor(Date.now()/1e3)+Ub),pt(this,rl,[]),pt(this,e0,1),pt(this,ka,[]),pt(this,Pa,[]),pt(this,zc,!1),yt(this,Hm,m1).call(this,t),t.video=kc(t.video),t.audio=kc(t.audio),t.fastStart=kc(t.fastStart),this.target=t.target,En(this,Xe,{firstTimestampBehavior:"strict",...t}),t.target instanceof Km)En(this,nt,new kb(t.target));else if(t.target instanceof h1)En(this,nt,new Qm(t.target));else if(t.target instanceof Ib)En(this,nt,new zb(t.target));else throw new Error(`Invalid target: ${t.target}`);yt(this,Wm,v1).call(this),yt(this,Gm,g1).call(this)}addVideoChunk(t,e,n,i){if(!(t instanceof EncodedVideoChunk))throw new TypeError("addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.");if(e&&typeof e!="object")throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");if(n!==void 0&&(!Number.isFinite(n)||n<0))throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");if(i!==void 0&&!Number.isFinite(i))throw new TypeError("addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number.");let s=new Uint8Array(t.byteLength);t.copyTo(s),this.addVideoChunkRaw(s,t.type,n??t.timestamp,t.duration,e,i)}addVideoChunkRaw(t,e,n,i,s,r){if(!(t instanceof Uint8Array))throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(n)||n<0)throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.");if(s&&typeof s!="object")throw new TypeError("addVideoChunkRaw's fifth argument (meta), when provided, must be an object.");if(r!==void 0&&!Number.isFinite(r))throw new TypeError("addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number.");if(yt(this,Xf,qm).call(this),!H(this,Xe).video)throw new Error("No video track declared.");if(typeof H(this,Xe).fastStart=="object"&&H(this,Pn).samples.length===H(this,Xe).fastStart.expectedVideoChunks)throw new Error(`Cannot add more video chunks than specified in 'fastStart' (${H(this,Xe).fastStart.expectedVideoChunks}).`);let a=yt(this,Wf,Xm).call(this,H(this,Pn),t,e,n,i,s,r);if(H(this,Xe).fastStart==="fragmented"&&H(this,An)){for(;H(this,Pa).length>0&&H(this,Pa)[0].decodeTimestamp<=a.decodeTimestamp;){let o=H(this,Pa).shift();yt(this,xs,tr).call(this,H(this,An),o)}a.decodeTimestamp<=H(this,An).lastDecodeTimestamp?yt(this,xs,tr).call(this,H(this,Pn),a):H(this,ka).push(a)}else yt(this,xs,tr).call(this,H(this,Pn),a)}addAudioChunk(t,e,n){if(!(t instanceof EncodedAudioChunk))throw new TypeError("addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.");if(e&&typeof e!="object")throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");if(n!==void 0&&(!Number.isFinite(n)||n<0))throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");let i=new Uint8Array(t.byteLength);t.copyTo(i),this.addAudioChunkRaw(i,t.type,n??t.timestamp,t.duration,e)}addAudioChunkRaw(t,e,n,i,s){if(!(t instanceof Uint8Array))throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(n)||n<0)throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.");if(s&&typeof s!="object")throw new TypeError("addAudioChunkRaw's fifth argument (meta), when provided, must be an object.");if(yt(this,Xf,qm).call(this),!H(this,Xe).audio)throw new Error("No audio track declared.");if(typeof H(this,Xe).fastStart=="object"&&H(this,An).samples.length===H(this,Xe).fastStart.expectedAudioChunks)throw new Error(`Cannot add more audio chunks than specified in 'fastStart' (${H(this,Xe).fastStart.expectedAudioChunks}).`);let r=yt(this,Wf,Xm).call(this,H(this,An),t,e,n,i,s);if(H(this,Xe).fastStart==="fragmented"&&H(this,Pn)){for(;H(this,ka).length>0&&H(this,ka)[0].decodeTimestamp<=r.decodeTimestamp;){let a=H(this,ka).shift();yt(this,xs,tr).call(this,H(this,Pn),a)}r.decodeTimestamp<=H(this,Pn).lastDecodeTimestamp?yt(this,xs,tr).call(this,H(this,An),r):H(this,Pa).push(r)}else yt(this,xs,tr).call(this,H(this,An),r)}finalize(){if(H(this,zc))throw new Error("Cannot finalize a muxer more than once.");if(H(this,Xe).fastStart==="fragmented"){for(let e of H(this,ka))yt(this,xs,tr).call(this,H(this,Pn),e);for(let e of H(this,Pa))yt(this,xs,tr).call(this,H(this,An),e);yt(this,Jf,s0).call(this,!1)}else H(this,Pn)&&yt(this,Dc,Kf).call(this,H(this,Pn)),H(this,An)&&yt(this,Dc,Kf).call(this,H(this,An));let t=[H(this,Pn),H(this,An)].filter(Boolean);if(H(this,Xe).fastStart==="in-memory"){let e;for(let i=0;i<2;i++){let s=Vf(t,H(this,sl)),r=H(this,nt).measureBox(s);e=H(this,nt).measureBox(H(this,pi));let a=H(this,nt).pos+r+e;for(let o of H(this,rl)){o.offset=a;for(let{data:l}of o.samples)a+=l.byteLength,e+=l.byteLength}if(a<2**32)break;e>=2**32&&(H(this,pi).largeSize=!0)}let n=Vf(t,H(this,sl));H(this,nt).writeBox(n),H(this,pi).size=e,H(this,nt).writeBox(H(this,pi));for(let i of H(this,rl))for(let s of i.samples)H(this,nt).write(s.data),s.data=null}else if(H(this,Xe).fastStart==="fragmented"){let e=H(this,nt).pos,n=Sb(t);H(this,nt).writeBox(n);let i=H(this,nt).pos-e;H(this,nt).seek(H(this,nt).pos-4),H(this,nt).writeU32(i)}else{let e=H(this,nt).offsets.get(H(this,pi)),n=H(this,nt).pos-e;H(this,pi).size=n,H(this,pi).largeSize=n>=2**32,H(this,nt).patchBox(H(this,pi));let i=Vf(t,H(this,sl));if(typeof H(this,Xe).fastStart=="object"){H(this,nt).seek(H(this,Zf)),H(this,nt).writeBox(i);let s=e-H(this,nt).pos;H(this,nt).writeBox(U3(s))}else H(this,nt).writeBox(i)}yt(this,ol,Uc).call(this),H(this,nt).finalize(),En(this,zc,!0)}};Xe=new WeakMap;nt=new WeakMap;Zf=new WeakMap;pi=new WeakMap;Pn=new WeakMap;An=new WeakMap;sl=new WeakMap;rl=new WeakMap;e0=new WeakMap;ka=new WeakMap;Pa=new WeakMap;zc=new WeakMap;Hm=new WeakSet;m1=function(t){if(typeof t!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(t.target instanceof $f))throw new TypeError("The target must be provided and an instance of Target.");if(t.video){if(!Db.includes(t.video.codec))throw new TypeError(`Unsupported video codec: ${t.video.codec}`);if(!Number.isInteger(t.video.width)||t.video.width<=0)throw new TypeError(`Invalid video width: ${t.video.width}. Must be a positive integer.`);if(!Number.isInteger(t.video.height)||t.video.height<=0)throw new TypeError(`Invalid video height: ${t.video.height}. Must be a positive integer.`);let e=t.video.rotation;if(typeof e=="number"&&![0,90,180,270].includes(e))throw new TypeError(`Invalid video rotation: ${e}. Has to be 0, 90, 180 or 270.`);if(Array.isArray(e)&&(e.length!==9||e.some(n=>typeof n!="number")))throw new TypeError(`Invalid video transformation matrix: ${e.join()}`);if(t.video.frameRate!==void 0&&(!Number.isInteger(t.video.frameRate)||t.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${t.video.frameRate}. Must be a positive integer.`)}if(t.audio){if(!Nb.includes(t.audio.codec))throw new TypeError(`Unsupported audio codec: ${t.audio.codec}`);if(!Number.isInteger(t.audio.numberOfChannels)||t.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${t.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(t.audio.sampleRate)||t.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${t.audio.sampleRate}. Must be a positive integer.`)}if(t.firstTimestampBehavior&&!Fb.includes(t.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${t.firstTimestampBehavior}`);if(typeof t.fastStart=="object"){if(t.video){if(t.fastStart.expectedVideoChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedVideoChunks'.");if(!Number.isInteger(t.fastStart.expectedVideoChunks)||t.fastStart.expectedVideoChunks<0)throw new TypeError("'expectedVideoChunks' must be a non-negative integer.")}if(t.audio){if(t.fastStart.expectedAudioChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedAudioChunks'.");if(!Number.isInteger(t.fastStart.expectedAudioChunks)||t.fastStart.expectedAudioChunks<0)throw new TypeError("'expectedAudioChunks' must be a non-negative integer.")}}else if(![!1,"in-memory","fragmented"].includes(t.fastStart))throw new TypeError("'fastStart' option must be false, 'in-memory', 'fragmented' or an object.");if(t.minFragmentDuration!==void 0&&(!Number.isFinite(t.minFragmentDuration)||t.minFragmentDuration<0))throw new TypeError("'minFragmentDuration' must be a non-negative number.")};Gm=new WeakSet;g1=function(){if(H(this,nt).writeBox(N3({holdsAvc:H(this,Xe).video?.codec==="avc",fragmented:H(this,Xe).fastStart==="fragmented"})),En(this,Zf,H(this,nt).pos),H(this,Xe).fastStart==="in-memory")En(this,pi,Fm(!1));else if(H(this,Xe).fastStart!=="fragmented"){if(typeof H(this,Xe).fastStart=="object"){let t=yt(this,t0,x1).call(this);H(this,nt).seek(H(this,nt).pos+t)}En(this,pi,Fm(!0)),H(this,nt).writeBox(H(this,pi))}yt(this,ol,Uc).call(this)};t0=new WeakSet;x1=function(){if(typeof H(this,Xe).fastStart!="object")return;let t=0,e=[H(this,Xe).fastStart.expectedVideoChunks,H(this,Xe).fastStart.expectedAudioChunks];for(let n of e)n&&(t+=8*Math.ceil(2/3*n),t+=4*n,t+=12*Math.ceil(2/3*n),t+=4*n,t+=8*n);return t+=4096,t};Wm=new WeakSet;v1=function(){if(H(this,Xe).video&&En(this,Pn,{id:1,info:{type:"video",codec:H(this,Xe).video.codec,width:H(this,Xe).video.width,height:H(this,Xe).video.height,rotation:H(this,Xe).video.rotation??0,decoderConfig:null},timescale:H(this,Xe).video.frameRate??57600,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),H(this,Xe).audio&&(En(this,An,{id:H(this,Xe).video?2:1,info:{type:"audio",codec:H(this,Xe).audio.codec,numberOfChannels:H(this,Xe).audio.numberOfChannels,sampleRate:H(this,Xe).audio.sampleRate,decoderConfig:null},timescale:H(this,Xe).audio.sampleRate,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),H(this,Xe).audio.codec==="aac")){let t=yt(this,n0,y1).call(this,2,H(this,Xe).audio.sampleRate,H(this,Xe).audio.numberOfChannels);H(this,An).info.decoderConfig={codec:H(this,Xe).audio.codec,description:t,numberOfChannels:H(this,Xe).audio.numberOfChannels,sampleRate:H(this,Xe).audio.sampleRate}}};n0=new WeakSet;y1=function(t,e,n){let s=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350].indexOf(e),r=n,a="";a+=t.toString(2).padStart(5,"0"),a+=s.toString(2).padStart(4,"0"),s===15&&(a+=e.toString(2).padStart(24,"0")),a+=r.toString(2).padStart(4,"0");let o=Math.ceil(a.length/8)*8;a=a.padEnd(o,"0");let l=new Uint8Array(a.length/8);for(let c=0;c<a.length;c+=8)l[c/8]=parseInt(a.slice(c,c+8),2);return l};Wf=new WeakSet;Xm=function(t,e,n,i,s,r,a){let o=i/1e6,l=(i-(a??0))/1e6,c=s/1e6,u=yt(this,i0,_1).call(this,o,l,t);return o=u.presentationTimestamp,l=u.decodeTimestamp,r?.decoderConfig&&(t.info.decoderConfig===null?t.info.decoderConfig=r.decoderConfig:Object.assign(t.info.decoderConfig,r.decoderConfig)),{presentationTimestamp:o,decodeTimestamp:l,duration:c,data:e,size:e.byteLength,type:n,timescaleUnitsToNextSample:ys(c,t.timescale)}};xs=new WeakSet;tr=function(t,e){H(this,Xe).fastStart!=="fragmented"&&t.samples.push(e);let n=ys(e.presentationTimestamp-e.decodeTimestamp,t.timescale);if(t.lastTimescaleUnits!==null){let s=ys(e.decodeTimestamp,t.timescale,!1),r=Math.round(s-t.lastTimescaleUnits);if(t.lastTimescaleUnits+=r,t.lastSample.timescaleUnitsToNextSample=r,H(this,Xe).fastStart!=="fragmented"){let a=qf(t.timeToSampleTable);a.sampleCount===1?(a.sampleDelta=r,a.sampleCount++):a.sampleDelta===r?a.sampleCount++:(a.sampleCount--,t.timeToSampleTable.push({sampleCount:2,sampleDelta:r}));let o=qf(t.compositionTimeOffsetTable);o.sampleCompositionTimeOffset===n?o.sampleCount++:t.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:n})}}else t.lastTimescaleUnits=0,H(this,Xe).fastStart!=="fragmented"&&(t.timeToSampleTable.push({sampleCount:1,sampleDelta:ys(e.duration,t.timescale)}),t.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:n}));t.lastSample=e;let i=!1;if(!t.currentChunk)i=!0;else{let s=e.presentationTimestamp-t.currentChunk.startTimestamp;if(H(this,Xe).fastStart==="fragmented"){let r=H(this,Pn)??H(this,An),a=H(this,Xe).minFragmentDuration??1;t===r&&e.type==="key"&&s>=a&&(i=!0,yt(this,Jf,s0).call(this))}else i=s>=.5}i&&(t.currentChunk&&yt(this,Dc,Kf).call(this,t),t.currentChunk={startTimestamp:e.presentationTimestamp,samples:[]}),t.currentChunk.samples.push(e)};i0=new WeakSet;_1=function(t,e,n){let i=H(this,Xe).firstTimestampBehavior==="strict",s=n.lastDecodeTimestamp===-1;if(i&&s&&e!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received DTS=${e}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`);if(H(this,Xe).firstTimestampBehavior==="offset"||H(this,Xe).firstTimestampBehavior==="cross-track-offset"){n.firstDecodeTimestamp===void 0&&(n.firstDecodeTimestamp=e);let a;H(this,Xe).firstTimestampBehavior==="offset"?a=n.firstDecodeTimestamp:a=Math.min(H(this,Pn)?.firstDecodeTimestamp??1/0,H(this,An)?.firstDecodeTimestamp??1/0),e-=a,t-=a}if(e<n.lastDecodeTimestamp)throw new Error(`Timestamps must be monotonically increasing (DTS went from ${n.lastDecodeTimestamp*1e6} to ${e*1e6}).`);return n.lastDecodeTimestamp=e,{presentationTimestamp:t,decodeTimestamp:e}};Dc=new WeakSet;Kf=function(t){if(H(this,Xe).fastStart==="fragmented")throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");if(t.currentChunk){if(t.finalizedChunks.push(t.currentChunk),H(this,rl).push(t.currentChunk),(t.compactlyCodedChunkTable.length===0||qf(t.compactlyCodedChunkTable).samplesPerChunk!==t.currentChunk.samples.length)&&t.compactlyCodedChunkTable.push({firstChunk:t.finalizedChunks.length,samplesPerChunk:t.currentChunk.samples.length}),H(this,Xe).fastStart==="in-memory"){t.currentChunk.offset=0;return}t.currentChunk.offset=H(this,nt).pos;for(let e of t.currentChunk.samples)H(this,nt).write(e.data),e.data=null;yt(this,ol,Uc).call(this)}};Jf=new WeakSet;s0=function(t=!0){if(H(this,Xe).fastStart!=="fragmented")throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");let e=[H(this,Pn),H(this,An)].filter(o=>o&&o.currentChunk);if(e.length===0)return;let n=L3(this,e0)._++;if(n===1){let o=Vf(e,H(this,sl),!0);H(this,nt).writeBox(o)}let i=H(this,nt).pos,s=r1(n,e);H(this,nt).writeBox(s);{let o=Fm(!1),l=0;for(let u of e)for(let f of u.currentChunk.samples)l+=f.size;let c=H(this,nt).measureBox(o)+l;c>=2**32&&(o.largeSize=!0,c=H(this,nt).measureBox(o)+l),o.size=c,H(this,nt).writeBox(o)}for(let o of e){o.currentChunk.offset=H(this,nt).pos,o.currentChunk.moofOffset=i;for(let l of o.currentChunk.samples)H(this,nt).write(l.data),l.data=null}let r=H(this,nt).pos;H(this,nt).seek(H(this,nt).offsets.get(s));let a=r1(n,e);H(this,nt).writeBox(a),H(this,nt).seek(r);for(let o of e)o.finalizedChunks.push(o.currentChunk),H(this,rl).push(o.currentChunk),o.currentChunk=null;t&&yt(this,ol,Uc).call(this)};ol=new WeakSet;Uc=function(){H(this,nt)instanceof Qm&&H(this,nt).flush()};Xf=new WeakSet;qm=function(){if(H(this,zc))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")};var Fc={};$_(Fc,{createMixer:()=>Qf,init:()=>r0,mix:()=>ir,mute:()=>ed,sound:()=>Ms});function Qf(t){let e=0,n=()=>t?e:i.currentTime,i,s,r,a,o,l,c,u=0,f=0,p=!1;function h(){if(i){i.resume();return}try{i=t||new AudioContext,s=i.createGain();let x=i.createDynamicsCompressor();s.connect(x),x.connect(i.destination),s.gain.value=.52,r=i.createGain(),r.gain.value=0,r.connect(s),a=[1,1.008,2.01,3.98].map((M,A)=>{let b=i.createOscillator(),E=i.createGain();return E.gain.value=[.21,.1,.047,.02][A],b.type=A?"sine":"triangle",b.connect(E),E.connect(r),b.start(),b});let _=i.createBuffer(1,i.sampleRate*2,i.sampleRate),y=_.getChannelData(0);for(let M=0;M<y.length;M++)y[M]=Math.random()*2-1;l=i.createBufferSource(),l.buffer=_,l.loop=!0,c=i.createBiquadFilter(),o=i.createGain(),l.connect(c),c.connect(o),o.connect(s),o.gain.value=0,l.start()}catch{i=null}}function g(x,_,y,M,A="sine",b=n()){let E=A==="noise"?i.createBufferSource():i.createOscillator(),T=i.createGain();A==="noise"?E.buffer=l.buffer:(E.type=A,E.frequency.setValueAtTime(x,b),E.frequency.exponentialRampToValueAtTime(_,b+y)),T.gain.setValueAtTime(1e-4,b),T.gain.exponentialRampToValueAtTime(M,b+.009),T.gain.exponentialRampToValueAtTime(1e-4,b+y),E.connect(T),T.connect(s),E.start(b),E.stop(b+y+.01)}function v(x){if(i){if(x==="bump"||x==="ceiling"){g(196,37,.28,.46,"triangle"),g(0,0,.19,.28,"noise"),g(690,91,.125,.11,"sawtooth");return}if(x==="graze"){g(0,0,.17,.12,"noise"),g(1020,174,.22,.076,"triangle");return}if(x==="hit"||x==="crash"||x==="land")g(124,29,.46,.39,"triangle"),g(0,0,x==="crash"?.73:.24,.23,"noise");else if(x==="moment")g(660,740,.11,.095,"triangle"),g(988,1175,.22,.11,"sine",n()+.075);else if(x==="pad"||x==="pass")g(330,1320,.39,.17),g(660,1980,.52,.064);else if(x==="go"||x==="win")for(let _=0;_<3;_++)g([440,660,880][_],880,.52,.2,"sine",n()+.072*_);else g(x==="tick"?440:770,x==="tick"?440:500,.19,.16)}}function m(x){i&&s.gain.setTargetAtTime(x?0:.52,n(),.025)}function d(x,_=!1){if(!i)return;let y=n(),M=x?.focus||x?.me,A=M?M.speed/(x.arena?x.classic?42:57:100):0,b=M?.alive&&!_&&!x.broadcast;if(r.gain.setTargetAtTime(b?.29+.52*A:0,y,.07),o.gain.setTargetAtTime(b?.24*A*A:0,y,.09),c.frequency.setTargetAtTime(420+A*1260,y,.11),a.forEach((E,T)=>E.frequency.setTargetAtTime((57+A*147+(M?.boost?28:0)+Math.sin(y*6)*1.34)*[1,1.008,2.01,3.98][T],y,.04)),!M){p=!1;return}for(p||(u=0,f=y,p=!0),f<y&&(f=y);f<y+.12;){let E=u%16,T=[55,55,43.654,48.999][(u>>4)%4];if(E%4===0&&g(133,34,.34,.47,"sine",f),E%8===4&&g(0,0,.2,.11,"noise",f),E%2===0&&g(0,0,.052,.045,"noise",f),(E%4===2||E===7||E===13)&&g(T,T,.31,.29,"triangle",f),u>=32&&E%2===1){let S=T*[4,6,8,12,8,6,8,6][E>>1];g(S,S,.33,.045,"triangle",f)}f+=60/132/4,u++}}return{init:h,sound:v,mix:d,mute:m,at(x){e=x}}}var{init:r0,sound:Ms,mix:ir,mute:ed}=Qf();var w1=()=>new Promise(t=>setTimeout(t,0)),Oc=48e3,a0=1;async function Ob(){if(!(!globalThis.AudioEncoder||!globalThis.OfflineAudioContext))for(let t of["mp4a.40.2","opus"]){let e={codec:t,sampleRate:Oc,numberOfChannels:a0,bitrate:128e3};if((await AudioEncoder.isConfigSupported(e).catch(()=>null))?.supported)return e}}async function Bb(t,e,n,i){let s=(await t.startRendering()).getChannelData(0),r=e.codec==="opus"?960:1024,a,o=new AudioEncoder({output:(l,c)=>{try{n.addAudioChunk(l,c)}catch(u){a=u}},error:l=>a=l});try{o.configure(e);for(let l=0;l<s.length;l+=r){i.throwIfAborted();let c=s.subarray(l,l+r),u=new AudioData({format:"f32",numberOfFrames:c.length,numberOfChannels:a0,sampleRate:Oc,data:c,timestamp:Math.round(l*1e6/Oc)});try{o.encode(u)}finally{u.close()}for(;o.encodeQueueSize>=48;)await w1(),i.throwIfAborted();if(a)throw a}if(await o.flush(),a)throw a}finally{o.state!=="closed"&&o.close()}}async function S1(t,e,n,i,s,r){let a=t.width,o=t.height,l={codec:"avc1.64002a",width:a,height:o,bitrate:22e6,framerate:60,latencyMode:"realtime",avc:{format:"avc"}};if(!globalThis.VideoEncoder||!(await VideoEncoder.isConfigSupported(l)).supported)throw new Error(w("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u7F16\u7801 H.264\uFF0C\u8BF7\u7528\u652F\u6301\u786C\u4EF6\u52A0\u901F\u7684 Edge \u6216 Chrome \u6253\u5F00\u6E38\u620F\u3002","H.264 encoding unavailable. Try Edge or Chrome with hardware acceleration."));let c=r?null:await Ob(),u=c&&new OfflineAudioContext(1,e*800,Oc),f=u&&Qf(u);f?.init();let p=new Km,h=new M1({target:p,video:{codec:"avc",width:a,height:o,frameRate:60},audio:c?{codec:c.codec==="opus"?"opus":"aac",sampleRate:Oc,numberOfChannels:a0}:void 0,fastStart:"in-memory",firstTimestampBehavior:"offset"}),g,v=0,m=new VideoEncoder({output:(d,x)=>{try{h.addVideoChunk(d,x),v++}catch(_){g=_}},error:d=>g=d});try{m.configure(l);for(let d=0;d<e;d++){s.throwIfAborted(),f?.at(d/60),n(d,f);let x=new VideoFrame(t,{timestamp:Math.round(d*1e6/60),duration:Math.round(1e6/60)});try{m.encode(x,{keyFrame:d%60===0})}finally{x.close()}if((m.encodeQueueSize>=6||d%60===59)&&await m.flush(),d%8===0&&(i(Math.floor(d*98/e)),await w1()),g)throw g}if(await m.flush(),g)throw g;if(v!==e)throw new Error(w("\u89C6\u9891\u7F16\u7801\u65F6\u4E22\u5E27\uFF0C\u8BF7\u5173\u95ED\u5176\u4ED6\u89C6\u9891\u5E94\u7528\u540E\u91CD\u8BD5\u3002","Dropped video frames. Close other video apps and retry."))}finally{m.state!=="closed"&&m.close()}return i(99),c&&await Bb(u,c,h,s),s.throwIfAborted(),h.finalize(),{blob:new Blob([p.buffer],{type:"video/mp4"}),sound:!!c}}var tn=t=>document.getElementById(t),Vb=()=>new Promise(t=>setTimeout(t,0));function T1(t,e,n){let i=tn("cinema"),s=tn("footage"),r=tn("moments"),a=tn("saveMovie"),o=tn("playClip"),l=tn("clipSpeed"),c=tn("exportClip"),u=tn("clipInfo"),f=s.getContext("2d",{alpha:!1}),p=[...tn("clipViews").children],h="director",g;function v(k){if(!M&&k.dataset.view!==h){h=k.dataset.view;for(let C of p)C.setAttribute("aria-pressed",String(C===k));if(T(),m&&b)return D();g?.()}}for(let k of p)k.onclick=()=>v(k);i.addEventListener("keydown",k=>{k.code!=="KeyC"||k.repeat||k.ctrlKey||k.metaKey||k.altKey||(k.preventDefault(),v(p[(p.findIndex(C=>C.dataset.view===h)+1)%p.length]))});let m,d,x,_,y=!0,M=!1,A=!1,b=!1,E=0;function T(){_&&URL.revokeObjectURL(_),_=null,a.hidden=!0,a.removeAttribute("href")}function S(){g=null,M=!1,x?.abort(),cancelAnimationFrame(E),ir(null),T()}function I(){if(b)return D();A=!A,o.textContent=A?w("\u7EE7\u7EED","Resume"):w("\u6682\u505C","Pause"),A&&ir(null)}function N(k){tn("watchFull").disabled=M,o.disabled=k||M,l.disabled=tn("restartClip").disabled=M,c.textContent=M?w("\u53D6\u6D88\u5BFC\u51FA","Cancel export"):w("\u5BFC\u51FA MP4","Export MP4");for(let C of r.children)C.disabled=M;for(let C of p)C.disabled=M}async function D(k=!1){S(),x=new AbortController;let{signal:C}=x,{reel:O,dye:V}=m;A=b=!1,M=k,N(!0),o.textContent=w("\u6682\u505C","Pause"),l.textContent=y?w("\u91CD\u70B9\u6162\u653E","Slow highlights"):w("\u5168\u7A0B\u539F\u901F","Real time"),u.textContent=w("\u6B63\u5728\u5B9A\u4F4D\u7247\u6BB5\u2026","Seeking\u2026");let W=d,Q=t1(W,y),re=[...W.ids,W.target],he=null,pe=(ce,be,Ye)=>{j.stepN<W.start||!Ye||(["crash","bump","graze","hit","ceiling"].includes(be)&&t.explode(Ye,be==="crash"?140:be==="graze"?21:43),re.includes(Ye.i)&&he?.sound(be))},j=O.restore(pe,W),X=Bf(W,j),ee="1080p  /  60 FPS\u3000\xB7\u3000"+(Q.length/60).toFixed(1)+w(" \u79D2"," s"),ae=ce=>{C.aborted||(ir(null),M=!1,b=!0,o.textContent=w("\u91CD\u64AD","Replay"),u.textContent=ce,N(!1))},_e=ce=>ae(w("\u672A\u5B8C\u6210\u3000","Failed \xB7 ")+ce.message);try{let ce=function(){W.tactical||h==="chase"||h==="helmet"?j.focus=X.hero:j.focus=h==="top"?X.anchor:j.bikes[W.target]},Ye=function(we,Ie){ce();let ut=h==="director"?X.direct:h==="top"?X.overhead:null,Ve=t.render(j,Ie,h==="helmet"?3:2,j.time,ut);s1(f,tn("world"),W,j,we,e,V,Ve,h)},Ae=function(we,Ie){let ut=Q[we];for(he=Ie;j.stepN<ut.tick;){if(j.over)throw new Error(w("\u56DE\u653E\u4E0E\u539F\u5C40\u4E0D\u4E00\u81F4","Replay mismatch"));j.step(1/120,null),X.update(!1),ce(),t.track(j)}Ie?.mix(j,!0),Ye(ut,Math.max(1,j.stepN-be)/120),be=j.stepN,L=ut},ot=function(we){if(!C.aborted){if(!A&&!document.hidden){Ee+=Re===null?0:Math.min(100,we-Re);let Ie=Math.min(Q.length-1,Math.floor(Ee*.06));if(Ie!==Me){try{Ae(Ie,Fc)}catch(ut){_e(ut);return}Me=Ie}if(Ie===Q.length-1){ae(ee);return}}Re=we,E=requestAnimationFrame(ot)}};for(t.film(!0,k),t.reset(),f.fillStyle="#06101b",f.fillRect(0,0,s.width,s.height);j.stepN<W.start;){let we=performance.now()+15;for(;j.stepN<W.start&&performance.now()<we;){if(j.over)throw new Error(w("\u56DE\u653E\u63D0\u524D\u7ED3\u675F","Replay ended early"));j.step(1/120,null)}u.textContent=w("\u6B63\u5728\u5B9A\u4F4D\u7247\u6BB5\u3000","Seeking ")+Math.round(100*j.stepN/W.start)+"%",await Vb(),C.throwIfAborted()}X.update(!1),ce();let be=j.stepN,L;if(k||(g=()=>{L&&Ye(L,0)}),k){let we=ut=>u.textContent=w("\u6B63\u5728\u5BFC\u51FA MP4\u3000","Exporting MP4 ")+ut+"%",Ie=await S1(s,Q.length,Ae,we,C,n());C.throwIfAborted(),a.href=_=URL.createObjectURL(Ie.blob),a.download="RIFT-"+j.seed+"-"+Es(W.title).replaceAll(" \xB7 ","-")+"-"+Math.floor(W.start/120)+"s-"+h+"-"+(y?w("\u6162\u653E","slow"):w("\u539F\u901F","real-time"))+".mp4",a.hidden=!1,ae(w("\u5DF2\u751F\u6210 ","Saved ")+(Ie.blob.size/1048576).toFixed(1)+" MB"+(Ie.sound?"":w(" \xB7 \u65E0\u58F0"," \xB7 Silent"))),a.click();return}Ae(0,Fc),N(!1),u.textContent=ee;let Ee=0,Re=null,Me=0;E=requestAnimationFrame(ot)}catch(ce){_e(ce)}}function F(k,C,O,V,W,Q=0){if(i.open||!O.length)return;let re=O[Q].tactical;re&&(y=!0);let he=O[Q].soloWin?"chase":re?"top":"director";v(p.find(j=>j.dataset.view===he)),m={reel:C,dye:V,fullMatch:W},tn("filmTitle").textContent=O[Q].audit?w("\u56DB\u8F66\u590D\u76D8","Hunter review"):re?w("\u7ECF\u5178\u6218\u672F","Classic tactics"):W?ji[k.mode]+w(" \xB7 \u7CBE\u5F69\u56DE\u653E"," \xB7 Highlights"):w("\u7CBE\u5F69\u56DE\u653E","Highlights"),tn("watchFull").hidden=!W,tn("watchFull").textContent=re?w("\u4ECE\u53D1\u8F66\u89C2\u6218","Watch from start"):w("\u89C2\u770B\u5168\u5C40","Full match"),tn("exitCinema").textContent=O[Q].audit?w("\u8FD4\u56DE\u590D\u76D8","Back to review"):re?w("\u8FD4\u56DE\u56DE\u653E","Replays"):W?w("\u8FD4\u56DE\u8F66\u5E93","Garage"):w("\u8FD4\u56DE\u7ED3\u7B97","Results"),r.replaceChildren(),tn("matchNo").textContent=(re?"":"#"+k.seed+"\u3000/\u3000")+su(O.length);for(let j of O){let X=document.createElement("button"),ee=document.createElement("time"),ae=document.createElement("strong"),_e=document.createElement("span");ee.textContent=j.tactical?j.tag+"   /   "+j.source:j.personal?e(j.start/120)+" \u2013 "+e(j.end/120):e(j.start/120).slice(0,5)+" \u2013 "+e(Math.ceil(j.end/120)).slice(0,5),ae.textContent=Es(j.title),_e.textContent=j.detail??i1(j,k),X.append(ee,ae,_e),X.onclick=()=>{for(let ce of r.children)ce.setAttribute("aria-pressed",String(ce===X));d=j,j.tactical&&(tn("matchNo").textContent="#"+j.seed+" \xB7 "+e(j.start/120)+" \u2013 "+e(j.end/120)),D()},r.append(X)}i.showModal();let pe=r.children[Q];pe.click(),pe.scrollIntoView({block:"nearest",inline:"nearest"})}o.onclick=I,c.onclick=()=>D(!M),l.onclick=()=>{y=!y,D()},tn("restartClip").onclick=()=>D();function U(k=!0){S(),i.close(),t.film(!1),t.reset(),r.replaceChildren();let C=d?.tactical&&!d.audit;m=d=null,C&&k&&tn("replays").click()}return i.oncancel=k=>{k.preventDefault(),U()},tn("watchFull").onclick=()=>{let k=m.fullMatch,C=d;U(!1),k(C)},tn("exitCinema").onclick=()=>U(),{open:F,visible:()=>i.open}}var A1=[{seed:23,mode:1,arena:3,ids:[1,2,3,4],target:0,start:0,soloWin:!0},{seed:4269,mode:1,arena:3,ids:[1,3,2,4],target:0,start:336},{seed:378,mode:1,originalPilot:!0,arena:1,ids:[2,3],target:0,start:252},{seed:416,mode:1,originalPilot:!0,arena:1,ids:[4,3,1],target:0,start:1020},{seed:44,mode:0,arena:1,ids:[8,10],target:2,start:1500,tail:90},{seed:525,mode:1,originalPilot:!0,arena:1,ids:[3,1,2],target:0,start:852}];function E1(t,e){let n=Or(!0,e,t.seed,t.mode,t.arena);return n.originalPilot=t.originalPilot,n.originalHunters=t.mode===1,n.broadcast=!0,n.me.name="APEX",n}var td=globalThis.riftData["reel-tapes"];var Hb={23:{title:w("APEX \u4EE5\u4E00\u654C\u56DB","APEX vs four"),tag:"1 v 4",detail:w("\u6781\u591C\u5E73\u539F\u5168\u573A \xB7 \u8FDE\u5C01\u4E24\u8F66\uFF0C\u72EC\u81EA\u53D6\u80DC","Full match on Polar Night \xB7 Two quick cuts and a solo win"),cues:[[0,w("\u56DB\u9762\u6765\u8F66\uFF0CAPEX \u5148\u8FCE\u5411 FENN","Four hunters converge. APEX heads toward FENN")],[480,w("FENN \u8D34\u8EAB\u8FFD\u51FB\uFF0CONYX \u4ECE\u53E6\u4E00\u4FA7\u9760\u8FD1","FENN shadows APEX as ONYX closes from the side")],[793,w("FENN \u649E\u4E0A\u961F\u53CB ONYX \u65E9\u5148\u7559\u4E0B\u7684\u5149\u5899","FENN hits teammate ONYX\u2019s earlier wall")],[960,w("KITE \u6A2A\u5207\uFF0CAPEX \u52A0\u901F\u62A2\u5230\u524D\u65B9","KITE cuts across, APEX accelerates ahead")],[1056,w("KITE \u5C1A\u5728\u7A7A\u4E2D\uFF0CAPEX \u5F00\u59CB\u8F6C\u5411","APEX turns while KITE is still in the air")],[1129,w("KITE \u843D\u5730\uFF0C\u649E\u4E0A APEX \u521A\u62C9\u51FA\u7684\u5149\u5899","KITE lands on APEX\u2019s fresh wall")],[1189,w("ONYX \u4ECE\u540E\u65B9\u8DC3\u8D77\uFF0CAPEX \u5411\u5DE6\u56DE\u5207","ONYX jumps from behind. APEX cuts back left")],[1287,w("ONYX \u843D\u5730\u540E\u88AB\u5C01\uFF0C\u53EA\u5269 NOVA","ONYX is caught after landing. Only NOVA remains")],[1560,w("NOVA \u8FCE\u4E0A\u6765\uFF0C\u53CC\u65B9\u8F6C\u5165\u8FD1\u8EAB\u7F20\u6597","NOVA closes in for the final duel")],[2400,w("APEX \u52A0\u901F\uFF0CNOVA \u7D27\u8D34\u4FA7\u7FFC","APEX boosts with NOVA close on the flank")],[3480,w("\u63A5\u8FD1\u5916\u5899\uFF0C\u4E24\u8F66\u5E76\u6392\u6025\u8F6C","Both riders turn sharply near the perimeter")],[3747,w("APEX \u8D77\u8DF3\uFF0CNOVA \u8D34\u5730\u62A2\u5230\u524D\u65B9","APEX jumps. NOVA stays low and takes the lead")],[3891,w("APEX \u843D\u5730\uFF0C\u4E24\u8F66\u6298\u8FD4\u5230\u5148\u524D\u7684\u8DEF\u7EBF","APEX lands as both riders double back")],[3970,w("NOVA \u649E\u4E0A APEX \u7684\u65E7\u5149\u5899\uFF0CAPEX \u72EC\u81EA\u83B7\u80DC","NOVA hits APEX\u2019s earlier wall. APEX wins")]]},4269:{title:w("\u56DB\u8F66\u63A5\u529B\u5C01\u7A7A","Four-rider air trap"),tag:"4 v 1",detail:w("KITE \u548C FENN \u8FDE\u7EED\u903C\u8F6C\uFF0CONYX \u5C01\u5730\uFF0CNOVA \u5C01\u7A7A","KITE and FENN force two turns. ONYX cuts low, NOVA high."),cues:[[336,w("KITE \u4ECE\u53F3\u4FA7\u5207\u5165\uFF0CAPEX \u5411\u5DE6\u907F\u8BA9","KITE cuts in from the right. APEX veers left")],[516,w("FENN \u63A5\u4E0A\uFF0C\u62A2\u5230 APEX \u524D\u65B9","FENN takes over and pulls ahead of APEX")],[654,w("FENN \u8D77\u8DF3\u8D34\u8FD1\uFF0CNOVA \u5728\u524D\u65B9\u8BBE\u4F0F","FENN jumps alongside. NOVA waits up ahead")],[780,w("NOVA \u4ECE\u5DE6\u4FA7\u5207\u5165\uFF0CONYX \u7ED5\u5230\u524D\u65B9","NOVA cuts in from the left. ONYX moves ahead")],[910,w("APEX \u8D77\u8DF3\uFF0CNOVA \u4EC5\u9694 0.025 \u79D2\u8DDF\u8DF3","APEX jumps. NOVA follows 0.025 s later")],[960,w("ONYX \u8D34\u5730\u6A2A\u5207\uFF0CNOVA \u5728\u7A7A\u4E2D\u5C01\u8DEF","ONYX cuts low as NOVA seals the air route")],[1024,w("APEX \u5728\u7A7A\u4E2D\u649E\u4E0A NOVA \u7684\u5149\u5899","APEX hits NOVA\u2019s wall in midair")]]},378:{title:w("\u53CC\u8F66\u7ACB\u4F53\u4EA4\u53C9","Split-level pincer"),tag:"2 v 1",detail:w("ONYX \u6A2A\u5207\u5730\u9762\uFF0CKITE \u4ECE\u5BF9\u4FA7\u8D77\u8DF3\u5C01\u7A7A","ONYX cuts low as KITE jumps in from the other side."),cues:[[252,w("ONYX \u4ECE\u4FA7\u7FFC\u5207\u5165\uFF0CKITE \u8FCE\u9762\u63A5\u8FD1","ONYX flanks as KITE closes head-on")],[426,w("APEX \u8D77\u8DF3\uFF0CONYX \u7EE7\u7EED\u8D34\u5730\u6A2A\u5207","APEX jumps as ONYX cuts across the road")],[492,w("APEX \u8D8A\u8FC7 ONYX \u7684\u5730\u9762\u5149\u5899","APEX clears the ground wall")],[507,w("KITE \u53CD\u5411\u8DC3\u8D77\uFF0C\u5C01\u4F4F\u7A7A\u4E2D\u8DEF\u7EBF","KITE jumps across from the opposite side")],[537,w("APEX \u5728\u7A7A\u4E2D\u649E\u4E0A KITE \u7684\u5149\u5899","APEX hits KITE\u2019s wall in midair")]]},416:{title:w("\u4E09\u8F66\u5C01\u843D\u70B9","Landing trap"),tag:"3 v 1",detail:w("ONYX \u8DDF\u8FFD\uFF0CNOVA \u8865\u4F4D\uFF0CFENN \u5C01\u843D\u70B9","ONYX tails, NOVA covers and FENN cuts off the landing."),cues:[[1020,w("ONYX \u8D34\u8EAB\u8FFD\u51FB\uFF0CNOVA \u4ECE\u4FA7\u9762\u9760\u8FD1","ONYX tails APEX as NOVA closes from the side")],[1255,w("APEX \u8D77\u8DF3\uFF0CNOVA \u8FFD\u5411\u843D\u70B9","APEX takes off, NOVA tracks the landing")],[1333,w("FENN \u62A2\u5148\u6A2A\u5207\uFF0C\u5728\u524D\u65B9\u7559\u4E0B\u5149\u5899","FENN lays a wall across the exit")],[1399,w("APEX \u843D\u5730\u8F6C\u5411\uFF0C\u51FA\u53E3\u5DF2\u88AB\u5C01\u4F4F","APEX turns on landing into the blocked exit")]]},44:{title:w("\u6362\u4F4D\u89E3\u56F4","Rescue cut"),tag:w("\u89E3\u56F4","Rescue"),detail:w("ARC \u63A5\u5E94 ECHO\uFF0C\u5C01\u4F4F\u8FFD\u5175\u843D\u70B9","ARC covers ECHO and catches the pursuer on landing."),cues:[[1500,w("KITE \u5207\u5165\uFF0CECHO \u4E0E ARC \u5E76\u884C\u9760\u62E2","KITE moves in as ECHO and ARC converge")],[1657,w("ECHO \u906D\u5230\u7D27\u903C\uFF0CARC \u8F6C\u5165\u63A9\u62A4","ARC moves to protect ECHO from KITE")],[1787,w("KITE \u8D77\u8DF3\uFF0CARC \u63D0\u524D\u8F6C\u5411\u843D\u70B9","KITE jumps, ARC lines up the landing")],[1875,w("KITE \u8D8A\u8FC7 ECHO \u7684\u5149\u5899\uFF0CARC \u6A2A\u5C01\u524D\u8DEF","KITE clears ECHO\u2019s wall, ARC seals the exit")],[1932,w("KITE \u843D\u5730\u649E\u5899\uFF0CECHO \u4E0E ARC \u8131\u8EAB","KITE hits the wall on landing, both teammates escape")]]},525:{title:w("\u524D\u54E8\u8BBE\u4F0F","Ambush ahead"),tag:"3 v 1",detail:w("ONYX \u524D\u65B9\u8BBE\u4F0F\uFF0C\u4E24\u540D\u961F\u53CB\u903C\u8FD1\u5F2F\u9053","ONYX sets up ahead while two teammates close in."),cues:[[852,w("NOVA \u548C KITE \u903C\u8FD1\uFF0CONYX \u7ED5\u5230\u524D\u65B9","NOVA and KITE pursue as ONYX moves ahead")],[937,w("ONYX \u5C31\u4F4D\uFF0C\u7B49\u5F85\u5BF9\u624B\u9760\u8FD1","ONYX takes position ahead of APEX")],[1045,w("ONYX \u51FA\u51FB\uFF0C\u53E6\u5916\u4E24\u8F66\u8BA9\u51FA\u5207\u5165\u8DEF\u7EBF","ONYX springs the trap as the pair makes room")],[1153,w("NOVA \u8D34\u8EAB\u6324\u538B\uFF0CONYX \u56DE\u5207\u5C01\u8DEF","NOVA squeezes as ONYX cuts back across the exit")]]}},o0=A1.map(t=>{let{at:e,end:n,counters:i}=td[t.seed],s=Hb[t.seed];return{...t,...s,tactical:!0,end:n,first:e,source:(t.mode===1?w("\u7A81\u56F4","Breakout"):w("\u8F66\u961F\u6218","Teams"))+" #"+t.seed,kinds:["tactic"],marks:t.soloWin?i.map(r=>({...r,kind:"tactic",ids:[t.target]})):[{at:e,kind:"tactic",ids:t.ids,target:t.target}]}});function b1(t,e){let n=E1(e,t),{tape:i}=td[e.seed];return n.replay=zr({tape:i,tasks:i.map(()=>[])}),n}function Gb(t){let e=document.createElement("canvas");e.width=216,e.height=144,e.setAttribute("aria-hidden","true");let n=e.getContext("2d"),i=td[t.seed].marks,s=i.flat(),r=g=>[Math.min(...s.map(v=>v[g])),Math.max(...s.map(v=>v[g]))],[a,o]=r(0),[l,c]=r(1),u=c-l>o-a,f=u?c-l:o-a,p=u?o-a:c-l,h=Math.min(186/f,112/p);return n.translate(108,72),u&&n.rotate(Math.PI/2),n.scale(h,h),n.translate(-(a+o)/2,-(l+c)/2),n.lineWidth=4/h,n.lineCap=n.lineJoin="round",i.forEach((g,v)=>{let m=v>=t.ids.length;n.strokeStyle=n.fillStyle=m?"#ff7850":v===0?"#84ffec":"#42b9ef",n.beginPath();let d=!1;for(let[y,M,A]of g)n.lineTo(y,M),!!A!==d&&(n.stroke(),n.beginPath(),n.moveTo(y,M),d=!!A,n.setLineDash(d?[6/h,7/h]:[]));n.stroke(),n.setLineDash([]);let[x,_]=g.at(-1);n.beginPath(),n.arc(x,_,6/h,0,Math.PI*2),n.fill()}),e}function C1(t,e){for(let[n,i]of o0.entries()){let s=document.createElement("button"),r=document.createElement("span"),a=document.createElement("small"),o=document.createElement("strong");i.soloWin&&(s.className="soloWin"),a.textContent=i.tag+"   /   "+i.source,o.textContent=i.title,r.append(a,o),s.append(Gb(i),r),s.onclick=()=>e(n),t.append(s)}}var Bc=[[0,w("\u65B0\u661F","Rookie"),"#e1edff"],[10,w("\u9010\u5149\u8005","Chaser"),"#75ffdf"],[30,w("\u7834\u9635\u8005","Breaker"),"#75cdff"],[60,w("\u591C\u884C\u8005","Phantom"),"#ddb0ff"],[120,w("\u6781\u5149\u4E4B\u5DC5","Aurora"),"#ffcf68"]];function Vc(t,e){let n=(t.deadAt??e)+t.kills*10,i=0;for(;i+1<Bc.length&&n+1e-6>=Bc[i+1][0];)i++;let[,s,r]=Bc[i],a=Bc[i+1]?.[0],o=Bc[i][0],l=a?Math.max(0,(n-o)/(a-o)):1;return{tier:i,name:s,color:r,progress:l}}function Wb(t){return t.mode===1&&t.district&&t.bikes.length===5&&t.over&&!t.assisted&&!t.broadcast&&!t.replay&&!t.classic&&!t.archived&&!t.usedPilot&&t.stepN>0}var R1=(t,e)=>e.ticks-t.ticks||e.kills-t.kills,Xb=t=>Number.isSafeInteger(t?.ticks)&&t.ticks>0&&Number.isSafeInteger(t.seed)&&Number.isInteger(t.kills)&&t.kills>=0&&t.kills<=4;function I1(t=()=>localStorage){let e=new Map,n=r=>r===2?"rift.breakout.v2.2":"rift.breakout.v1."+r;function i(r){if(e.has(r))return{rows:e.get(r),temporary:!0};let a;try{a=t().getItem(n(r))}catch{return{rows:[],temporary:!0}}let o=[];try{let l=JSON.parse(a);Array.isArray(l)&&(o=l.filter(Xb).sort(R1).slice(0,10))}catch{}return{rows:o,temporary:!1}}function s(r){if(!Wb(r))return null;let a=r.district,o={ticks:r.stepN,kills:r.me.kills,seed:r.seed},{rows:l}=i(a),c=!l.length||o.ticks>l[0].ticks,u=[...l,o].sort(R1).slice(0,10);try{t().setItem(n(a),JSON.stringify(u)),e.delete(a)}catch{e.set(a,u)}return{best:c,rank:u.indexOf(o)+1,record:u[0],temporary:e.has(a)}}return{read:i,submit:s}}var ws=t=>document.getElementById(t),k1=I1();function qb(t){let e=document.createElement("canvas");e.width=e.height=160,e.setAttribute("aria-hidden","true");let n=e.getContext("2d");if(n.translate(80,80),n.scale(76/at,76/at),n.beginPath(),n.roundRect(-at,-at,at*2,at*2,bt),n.fillStyle="#09111f",n.fill(),n.lineWidth=11,n.strokeStyle="#66bddd",n.stroke(),!t.top){n.strokeStyle="#425b95";for(let i=80;i<at;i+=80)n.beginPath(),n.arc(0,0,i,0,Math.PI*2),n.stroke()}for(let i of t.depths){if(i.cuts){for(let s of i.cuts)n.fillStyle=s.shaft?"#ff6684":"#ffad42",n.fillRect(s.x0,s.z0,s.x1-s.x0,s.z1-s.z0);continue}i.code!=="BASE"&&(n.fillStyle=i.road?"#c1ff63":i.code==="CROWN"?"#c5a1ff":"#59c8b3",n.fillRect(i.x0,i.z0,i.x1-i.x0,i.z1-i.z0))}return e}function P1(t){let e=ws("challenges"),n=ws("challengeContent"),i=1;function s(a){i=a;let o=Xn.get(a).name;ws("arenaName").textContent=o,ws("track").textContent=w(["\u5355\u5C42","\u53CC\u5C42","\u4E09\u5C42"][Xn.get(a).top],["1 level","2 levels","3 levels"][Xn.get(a).top])+" / "+at*2+" M"}function r(a){ws("challengeTitle").textContent=ws(a).textContent.trim(),n.replaceChildren();let o=(c,u,f="")=>{let p=document.createElement(c);return p.className=f,p.textContent=u,n.append(p),p},l=(c,u,f)=>{let p=o("button",c,"choice"),h=document.createElement("span");return h.textContent=u,p.append(h),p.onclick=()=>{e.close(),f()},p};if(a==="arenaChoice"){ws("challengeTitle").textContent=w("\u9009\u62E9\u5730\u56FE","Choose arena");for(let[c,u]of Xn){let f=l(u.name,u.description,()=>s(c));f.prepend(qb(u)),f.setAttribute("aria-pressed",c===i)}}else{let p=function(h){for(let x of c.children)x.setAttribute("aria-pressed",Number(x.value)===h);let{rows:g,temporary:v}=k1.read(h);u.replaceChildren();let m=u.createTHead().insertRow();for(let x of w(["\u540D\u6B21","\u5B58\u6D3B","\u5C01\u9501","\u5BF9\u5C40"],["Rank","Time","KOs","Match"])){let _=document.createElement("th");_.textContent=x,m.append(_)}let d=u.createTBody();if(g.forEach(({ticks:x,kills:_,seed:y},M)=>{let A=d.insertRow();for(let b of[M+1,t(x/120),_,"#"+y])A.insertCell().textContent=b}),!g.length){let x=d.insertRow().insertCell();x.colSpan=4,x.textContent=w("\u6682\u65E0\u6210\u7EE9\uFF0C\u5B8C\u6210\u4E00\u5C40\u5355\u8F66\u7A81\u56F4\u5373\u53EF\u4E0A\u699C\u3002","No scores yet. Finish a Breakout run.")}f.textContent=(v?w("\u672C\u6B21\u6253\u5F00\u671F\u95F4\u6709\u6548\u3002","Session only. "):"")+w("\u4EC5\u8BB0\u5F55\u5168\u7A0B\u624B\u52A8\u7684 1 \u5BF9 4\u3002\u6309\u5B58\u6D3B\u65F6\u95F4\u6392\u540D\uFF0C\u540C\u5206\u65F6\u5C01\u9501\u66F4\u591A\u8005\u4F18\u5148\u3002","Manual 1 vs 4 runs only. Longest survival wins, then most KOs.")};ws("challengeTitle").textContent=w("\u5355\u8F66\u7A81\u56F4 \xB7 \u672C\u673A\u699C","Breakout \xB7 Local Top 10");let c=o("div","","rankTabs"),u=o("table",""),f=o("p","");for(let[h,g]of Xn){let v=document.createElement("button");v.value=h,v.textContent=g.name,v.onclick=()=>p(h),c.append(v)}p(i)}e.showModal(),e.scrollTop=0}for(let a of["arenaChoice","leaderboard"])ws(a).onclick=()=>r(a);return ws("closeChallenges").onclick=()=>e.close(),s(1),{select:s,show:r,panel:e,book:k1,get district(){return i}}}var L1=120,Da=1024,nd=64;function Yb(t,e,{trail:n,air:i}){var o;if(!n.length)return;let s=t[o=Math.floor(e/Da)]??(t[o]=new Int16Array(Da*4)),r=e%Da*4,a=n.at(-1);s[r]=Math.round(a.x*nd),s[r+1]=Math.round(a.z*nd),s[r+2]=n.length>1?e-Math.round(n.at(-2).age*L1):0,s[r+3]=i?-n.length:n.length}function z1(t,e,n){let i=Math.floor(e*L1+1e-6),s=t[Math.floor(i/Da)],r=i%Da*4,a=Math.abs(s?.[r+3]??0);if(a<2)return!1;for(let o=0;o<a;o++)n(s[r]/nd,s[r+1]/nd,s[r+3]<0),i-=s[r+2],s=t[Math.floor(i/Da)],r=i%Da*4;return!0}function D1(t,e){let n=e1(t,e),i=_y(t),s=t.bikes.map(()=>[]),r=t.bikes.map(()=>[]),a=12e3,o=1/30,l=0,c=0;function u(){n.sample(),i?.sample();let f=!1;for(let h of t.bikes){Yb(r[h.i],t.stepN,h);let g=s[h.i].at(-1);g&&!g.out&&g.air!==!!h.air&&(f=!0)}let p=t.time+1e-6>=l;if(!(!p&&!f&&!t.over&&c===t.left)){p&&(l=t.time+o),c=t.left;for(let h of t.bikes){let g=s[h.i],v=g.at(-1),m=!!h.air;v?.out||!p&&!t.over&&h.alive&&v?.air===m||g.push({t:t.time,x:h.x,z:h.z,y:h.y,out:!h.alive,air:m,h:m?h.h:0,rising:m&&h.vy>0})}if(s.some(h=>h.length>=a)){o*=2;for(let h=0;h<s.length;h++)s[h]=s[h].filter((g,v,m)=>!(v%2)||v===m.length-1||g.air!==m[v-1].air||g.air!==m[v+1].air);a=Math.max(12e3,...s.map(h=>h.length+1e3))}}}return u(),{sample:u,tracks:s,walls:r,reel:n,audit:i}}function id(t,e){let n=0,i=t.length;for(;n<i;){let s=n+i>>1;t[s].t<=e+1e-6?n=s+1:i=s}return n}function Hc(t){return t.alive?xy(t)||w("\u5F85\u547D","Stand by"):w("\u5DF2\u51FA\u5C40","Out")}function N1(t){for(let e=1;e<=t.bikes.length;e++){let n=t.bikes[(t.focus.i+e)%t.bikes.length];if(n.alive){t.focus=n;return}}}function U1(t,e,n){return t.bikes.filter(i=>i.team!==e.team&&i.killer===e.i&&i.deadAt<=n+1e-6).length}function F1(t,e,n){let i=t.me,s=!!((t.overview||n)&&!e&&!t.broadcast&&!t.replay&&!t.over&&i.alive);s!==!!t.mapPilot&&(t.mapPilot=s,s&&(t.usedPilot=!0),!(!i.alive||t.over)&&(t.focus=i,i.mistake=i.plan=i.counter=i.boostRequest=null,i.decision=i.escapeUntil=0,t.plannedCount=null,!s&&i.squad.runner===i&&(i.shortcut=null,i.squad.runner=null)))}function Gc(t){if(!t.mapPilot||!t.me.alive)return"";let e=t.me;return(t.squadMode!=="ignore"&&e.squad.some(i=>i!==e&&i.alive)?w("\u961F\u53CB\u6307\u6325","Squad"):w("\u81EA\u52A8\u9A7E\u9A76","Autopilot"))+" \xB7 "+Hc(e)+(e.target?.alive?" \u2192 "+e.target.name:"")}function O1(t,e,n){return e||t.mapPilot?null:n}var gt=t=>document.getElementById(t),sd=t=>String(t.i+1).padStart(2,"0"),l0=t=>t.name.replace("\u2726 ",""),gi=(t,e)=>{t.textContent!==e&&(t.textContent=e)},B1=(t,e)=>{let n=document.createElement("button");return n.textContent=t,n.onclick=()=>{e(),n.blur()},n};function V1(t,e,n){let i=gt("board"),s=gt("plot"),r=s.getContext("2d"),a,o,l,c,u,f,p,h,g,v,m,d,x,_,y=()=>!i.hidden;function M(U){d=d===U?-1:U,x=-1,l&&!a.mapPilot&&d>=0&&a.bikes[d].alive&&(a.directed=!1,a.focus=a.bikes[d]),D()}s.onclick=U=>{let k=s.getBoundingClientRect(),C=Math.min(k.width,k.height),O=(U.clientX-k.left-k.width/2)*1e3/C+500,V=(U.clientY-k.top-k.height/2)*1e3/C+500,W,Q=Math.max(24,16e3/C);for(let re of m){let he=Math.hypot(re.x-O,re.z-V);he<=Q&&(Q=he,W=re)}W&&M(W.i)};let A=()=>a.mapPilot&&a.squadMode==="guide";function b(U){c=U,gi(gt("boardTitle"),l?w("\u5B9E\u65F6\u6218\u672F","Live tactics"):w("\u8DEF\u7EBF\u56DE\u653E","Route replay")),gt("entire").setAttribute("aria-pressed",String(c)),gt("wallRoute").setAttribute("aria-pressed",String(!c));let k=a.classic?dm:Qt,C=(V,W)=>"<span><b>"+V+"</b>"+W+"</span>",O=C("\u2191\u2505\u2193",w("\u817E\u7A7A","Airborne"));gt("legend").innerHTML=l?C("\u2501",w("\u8FD1 3 \u79D2","Last 3 s"))+(A()?"":C("\u2504\u27A4",w("\u9884\u8BA1 2 \u79D2","Next 2 s")))+O+C("\u25CE",w("\u9009\u4E2D\u76EE\u6807","Target"))+(!A()&&(a.mode===0||a.broadcast&&a.mode===1)&&!a.replay&&!a.classic?C("\u25C7",w("\u4F0F\u51FB\u70B9","Ambush")):""):(c?C("\u25CB",w("\u8D77\u70B9","Start")):C("\u2501",k+w(" \u79D2\u5149\u5899"," s walls")))+O+C("\xD7",w("\u51FA\u5C40","Out"))+C("\u25CF",w("\u5F53\u524D\u4F4D\u7F6E","Position"))}function E(){u=!u,!l&&u&&f>=a.time&&(f=0),D()}gt("boardPause").onclick=E,gt("exitBoard").onclick=S,gt("boardOrder").onclick=()=>{!l||!u||!a.mapPilot||a.mode!==0||a.allies<2||(n(),b(!1),D())};for(let U of["entire","wallRoute"])gt(U).onclick=()=>{b(U==="entire"),D()};gt("timeline").oninput=U=>{f=+U.target.value,u=!1,D()};function T(U,k,C,O){a=U,o=k,l=C,_=document.activeElement,i.hidden=!1;let V=Math.min(1600,Math.max(800,Math.round(Math.min(innerWidth,innerHeight)*2)));s.width!==V&&(s.width=s.height=V),gt("hud").inert=gt("layer").inert=!0,gt("exitBoard").focus(),u=l,d=x=-1,f=a.time,p=-1,v=Q=>Q.team===0?O:Q.dye,b(!l),gi(gt("boardMode"),ji[a.mode]+"\u3000/\u3000#"+a.seed),gi(gt("jobTitle"),l?w("\u5F53\u524D\u5206\u5DE5","Role"):w("\u5B58\u6D3B\u65F6\u95F4","Survival")),gi(gt("targetTitle"),l?w("\u9501\u5B9A\u76EE\u6807","Target"):w("\u5C01\u9501\u6570","KOs")),gt("scrub").hidden=l,gt("timeline").max=a.time,gt("timeline").step="any",gt("boardMeta").hidden=!l;let W=[[-1,w("\u5168\u573A","All")]];!l&&!a.broadcast&&W.push([-2,w("\u4E2A\u4EBA","Me")]),a.mode!==2&&a.squads.forEach((Q,re)=>W.push([re,a.mode===1?[w("\u72EC\u884C","Solo"),w("\u8FFD\u51FB\u961F","Hunters")][re]:[w("A \u961F","Team A"),w("B \u961F","Team B"),w("C \u961F","Team C"),w("D \u961F","Team D")][re]])),g=W.map(([Q,re])=>{let he=B1(re,()=>{d=Q===-2?0:-1,x=Q<0?-1:Q,D()});if(Q>=0){let pe=document.createElement("i");pe.style.color=v(a.squads[Q][0]),he.prepend(pe)}return{id:Q,el:he}}),gt("teams").replaceChildren(...g.map(Q=>Q.el)),h=a.bikes.map(Q=>{let re=B1("",()=>M(Q.i));re.className="rider",re.style.setProperty("--ink",v(Q)),re.innerHTML="<b></b><strong></strong><span></span><em></em>";let[he,pe,j,X]=re.children;return he.textContent=sd(Q),pe.textContent=Q.name,{el:re,role:j,target:X}}),gt("roster").replaceChildren(...h.map(Q=>Q.el)),gt("roster").scrollTop=0,D()}function S(){y()&&(i.hidden=!0,l&&e(),gt("hud").inert=gt("layer").inert=!1,_?.isConnected&&_.focus(),a=o=_=v=null)}function I(U){y()&&(l?f=a.time:u&&(f=Math.min(a.time,f+U*2),f>=a.time&&(u=!1)),(Math.abs(f-p)>=.08||f!==p&&(!u||a.over))&&D())}function N(U){if(!y())return!1;if(U.code==="Tab"){let k=[...i.querySelectorAll("button,input")].filter(O=>!O.disabled&&!O.closest("[hidden]")),C=k.indexOf(document.activeElement);k[(C+(U.shiftKey?-1:1)+k.length)%k.length].focus()}else{if(U.code==="Enter"&&document.activeElement?.tagName==="BUTTON")return!0;if(U.target===gt("timeline")&&(U.code.startsWith("Arrow")||["Home","End","PageUp","PageDown"].includes(U.code)))return!0;U.repeat||(["Escape","KeyZ","KeyL"].includes(U.code)&&S(),U.code==="KeyQ"&&gt("boardOrder").click(),["Space","KeyP"].includes(U.code)&&E())}return U.preventDefault(),!0}function D(){p=f,gi(gt("boardTime"),t(f)),gi(gt("boardPause"),l?u?w("\u6682\u505C","Pause"):w("\u7EE7\u7EED","Resume"):u?w("\u6682\u505C","Pause"):w("\u56DE\u653E \xD72","Play \xD72")),l||(gt("timeline").value=f),gi(gt("boardMeta"),(u?w("\u5B9E\u65F6","LIVE"):w("\u6682\u505C\u4E2D","HOLD"))+"\u3000/\u3000"+a.left+w(" \u8F86\u5B58\u6D3B"," left"));let U=l&&a.mapPilot&&a.me.alive;gt("boardDrive").hidden=!U,gi(gt("exitBoard"),U?w("\u63A5\u7BA1\u9A7E\u9A76","Take over"):w("\u5173\u95ED","Close")),U&&(gi(gt("boardPilot"),Gc(a)),gt("boardOrder").hidden=a.mode!==0||a.allies<2||!a.district,gt("boardOrder").disabled=!u,gi(gt("boardOrder"),Co[a.squadMode]||""));for(let{id:pe,el:j}of g)j.setAttribute("aria-pressed",String(pe===-2?d===0:d<0&&x===pe));d>=0&&l&&!a.bikes[d].alive&&(d=-1);let k=a.bikes[d],C=l&&k?.alive&&k.target?.alive?k.target:U&&hs(a),O=pe=>k&&C&&pe.alive&&pe.team===k.team&&pe.target===C&&!(a.squadMode==="ignore"&&(pe===a.me||k===a.me)&&pe!==k),V=pe=>d>=0?pe===k||O(pe):x<0||pe.team===x;for(let pe of a.bikes){let{el:j,role:X,target:ee}=h[pe.i],ae=l&&pe.alive&&pe.target?.alive?pe.target:null;j.hidden=x>=0&&pe.team!==x,j.disabled=l&&!pe.alive,j.classList.toggle("linked",!!O(pe)),j.classList.toggle("out",!pe.alive&&(l||f>=pe.deadAt)),j.setAttribute("aria-pressed",String(pe===k)),gi(X,l?Hc(pe):t(Math.min(f,pe.deadAt??f))),gi(ee,l?ae?"\u2192 "+l0(ae):"\u2014":String(U1(a,pe,f))),j.style.setProperty("--to",ae?v(ae):"#b2c4d5")}let W=k&&o.tracks[k.i],Q=k?.squad??(x>=0?a.squads[x]:(U?a.me:a.focus)?.squad),re=l&&!(k===a.me&&a.squadMode==="ignore")&&Q?.commander?.plan,he=re&&w("","Team ")+"ABCD"[Q[0].team]+w(" \u961F \xB7 "," \xB7 ")+re.tactic;gi(gt("boardHint"),k?sd(k)+" "+k.name+"\u3000"+(l?k.alive?(re?re.tactic+" \xB7 ":"")+Hc(k)+(k.task?.protect!=null?w(" \xB7 \u63A5\u5E94 "," \xB7 Assist ")+l0(a.bikes[k.task.protect]):"")+"\u3000"+Math.round(k.y)+" m"+(C?"\u3000\u2192 "+sd(C)+" "+l0(C)+"\u3000\xB7\u3000"+a.bikes.filter(O).length+w(" \u4EBA\u534F\u540C"," on target"):""):w("\u5DF2\u51FA\u5C40","Out"):(k.deadAt<=f?w("\u5DF2\u51FA\u5C40","Out"):w("\u5B58\u6D3B","Alive"))+w("\u3000\xB7\u3000\u9AD8\u5EA6 "," \xB7 Height ")+W[id(W,f)-1].y.toFixed(1)+w(" m\u3000\xB7\u3000\u518D\u6B21\u70B9\u51FB\u663E\u793A\u5168\u573A"," m \xB7 Select again to show all")):l?re?he+(U?w("\u3000\xB7\u3000\u63A5\u7BA1\u540E\u6062\u590D\u624B\u52A8"," \xB7 Take over to ride"):w("\u3000\xB7\u3000\u70B9\u9009\u8F66\u624B\u67E5\u770B\u914D\u5408"," \xB7 Select a rider for details")):U?w("\u70B9\u9009\u67E5\u770B\u914D\u5408\u4E0E\u76EE\u6807\uFF0C\u63A5\u7BA1\u540E\u56DE\u5230\u81EA\u5DF1\u7684\u8F66","Select a rider to see targets. Take over to ride."):w("\u70B9\u9009\u8F66\u624B\u8DDF\u968F\uFF0C\u7A81\u51FA\u663E\u793A\u5171\u540C\u56F4\u5835\u7684\u961F\u53CB\u4E0E\u76EE\u6807","Select a rider to follow their team and target."):c?w("\u70B9\u9009\u8F66\u624B\u67E5\u770B\u4E2A\u4EBA\u8DEF\u7EBF\u3002\u865A\u7EBF\u8868\u793A\u817E\u7A7A\uFF0C\u7BAD\u5934\u6807\u51FA\u8D77\u8DF3\u548C\u843D\u5730\u3002","Select a rider to isolate a track. Arrows mark takeoff and landing on dashed air paths."):w("\u62D6\u52A8\u65F6\u95F4\u8F74\u67E5\u770B\u5F53\u65F6\u7684\u5149\u5899\uFF0C\u8F66\u624B\u51FA\u5C40\u540E\u5899\u6BB5\u4ECD\u4F1A\u9010\u6BB5\u6D88\u5931","Scrub to view walls. They fade even after a rider is out.")),F(V,C)}function F(U,k){let C=r,O=444/(a.district?at:156),V=j=>500+j*O;C.setTransform(s.width/1e3,0,0,s.height/1e3,0,0),C.clearRect(0,0,1e3,1e3),C.lineJoin=C.lineCap="round",C.beginPath(),C.roundRect(56,56,888,888,a.district?bt*O:0),C.fillStyle="#081727",C.fill(),C.strokeStyle="#6999b4",C.lineWidth=2,C.stroke(),C.save(),C.clip(),C.lineWidth=1,C.strokeStyle="#213449";for(let j=1;j<16;j++){let X=56+j*55.5;C.beginPath(),C.moveTo(X,56),C.lineTo(X,944),C.moveTo(56,X),C.lineTo(944,X),C.stroke()}for(let j of a.district?a.layout.depths:Fn){if(j.cuts){for(let ae of j.cuts)C.fillStyle=ae.shaft?"#ff648b99":"#ffb54d50",C.fillRect(V(ae.x0),V(ae.z0),(ae.x1-ae.x0)*O,(ae.z1-ae.z0)*O);continue}if(j.code==="BASE")continue;let X=j.axis||j.road?"#c5ed76":Math.max(j.h,j.end)>20?"#b497ff":"#55eaca";C.fillStyle=X+"12",C.strokeStyle=X+"42";let ee=[V(j.x0),V(j.z0),(j.x1-j.x0)*O,(j.z1-j.z0)*O];C.fillRect(...ee),C.strokeRect(...ee)}C.restore();function W(j,X,ee,ae,_e,ce=[]){if(!(ee-X<2)){C.setLineDash(ce),C.strokeStyle=ae,C.lineWidth=_e,C.beginPath();for(let be=X;be<ee;be++){let Ye=j[be];C.lineTo(V(Ye.x),V(Ye.z))}C.stroke(),C.setLineDash([])}}function Q(j,X,ee,ae,_e){C.strokeStyle=ae,C.lineWidth=_e,C.beginPath(),C.arc(j,X,ee,0,Math.PI*2),C.stroke()}function re(j,X,ee,ae,_e){let ce=!l&&!c,be=new Path2D,Ye=new Path2D,L=[],Ae,Ee,Re,Me,ot=!1;function we(Ie,ut,Ve){let P=V(Ie),R=V(ut);if(Ae!=null){let K=ce?Ve:Re,se=K?Ye:be;K&&(ot=!0),Ve!==Re&&L.push(ce?[Ae,Ee,Re]:[P,R,Ve]),Me!==se&&se.moveTo(Ae,Ee),se.lineTo(P,R),Me=se}Ae=P,Ee=R,Re=Ve}if(ce){if(!z1(o.walls[j.i],f,we))return!1}else for(let Ie=l?id(X,f-3):0;Ie<ee;Ie++){let ut=X[Ie];we(ut.x,ut.z,ut.air)}if(C.save(),C.strokeStyle=ae,ce&&(C.globalAlpha=.2,C.lineWidth=_e?10:7,C.stroke(be),C.globalAlpha=_e?1:.9),C.lineWidth=_e?5:3.4,C.stroke(be),ot){C.strokeStyle="#041120",C.lineWidth=_e?9:6,C.stroke(Ye),C.strokeStyle=ae,C.lineWidth=_e?5:3.8,C.setLineDash([5,6]),C.stroke(Ye),C.setLineDash([]);let Ie=_e||d>=0||ce||l?L:L.slice(-2);for(let[ut,Ve,P]of Ie){let R=P?-1:1;C.beginPath(),C.moveTo(ut-5,Ve-R*3),C.lineTo(ut,Ve+R*3),C.lineTo(ut+5,Ve-R*3),C.strokeStyle="#051423",C.lineWidth=6,C.stroke(),C.strokeStyle=_e?"#fff":ae,C.lineWidth=3,C.stroke()}}return C.restore(),!0}let he=[];for(let j of a.bikes){let X=o.tracks[j.i],ee=id(X,f);if(!ee)continue;let ae=U(j),_e=v(j),ce=l?j:X[ee-1];if(!ae&&!l||l&&!j.alive)continue;let be=d===j.i||(!l||a.mapPilot)&&!a.broadcast&&d<0&&j.i===0;if((l||c)&&(C.globalAlpha=ae?be?1:l?.6:.72:.11,c&&Q(V(X[0].x),V(X[0].z),7,_e,3)),!re(j,X,ee,_e,be)&&ce.out&&d!==j.i&&f-ce.t>1)continue;let Ye=j.task?.trap?.gate;if(l&&!a.replay&&ae&&Ye&&(a.broadcast||j.team===a.me.team)&&!A()){let L=V(Ye.x),Ae=V(Ye.z);C.save(),C.globalAlpha=be?1:.88,C.translate(L,Ae),C.rotate(Math.PI/4),C.fillStyle="#061620",C.fillRect(-8,-8,16,16),C.strokeStyle=_e,C.lineWidth=3,C.strokeRect(-8,-8,16,16),C.fillStyle=_e,C.fillRect(-3,-3,6,6),C.restore()}if(l&&(ae||j===k)&&!A()){let L=Mf(j,a);if(C.globalAlpha=ae?1:.65,W(L,0,L.length,_e,be?5:3.7,[9,8]),L.length>1){let Ae=L.at(-1),Ee=L.at(-2);C.save(),C.translate(V(Ae.x),V(Ae.z)),C.rotate(Math.atan2(Ae.z-Ee.z,Ae.x-Ee.x)),C.fillStyle=_e,C.beginPath(),C.moveTo(4,0),C.lineTo(-11,-7),C.lineTo(-9,0),C.lineTo(-11,7),C.fill(),C.restore()}}C.globalAlpha=1,he.push({i:j.i,x:V(ce.x),z:V(ce.z),color:_e,active:ae||j===k,out:!l&&ce.out,air:ce.air&&!ce.out,rising:l?ce.vy>0:ce.rising,h:ce.h})}if(k){let j=k===hs(a);Q(V(k.x),V(k.z),j?22:17,j?"#52fff2":"#ffe990",j?5:3)}m=[...he];let pe=[];for(let j of he){let{x:X,z:ee,color:ae,i:_e}=j;if(C.globalAlpha=j.active?1:.27,C.fillStyle=ae,C.strokeStyle="#08121c",C.lineWidth=2.5,C.beginPath(),j.out?(C.moveTo(X-7,ee-7),C.lineTo(X+7,ee+7),C.moveTo(X-7,ee+7),C.lineTo(X+7,ee-7),C.strokeStyle=ae,C.lineWidth=4):(C.arc(X,ee,7,0,Math.PI*2),C.fill()),C.stroke(),!j.active)continue;if(j.air){Q(X,ee,12+Math.min(7,j.h||0),ae,2.7),C.font="bold 18px Arial",C.textAlign="center",C.textBaseline="middle",C.strokeStyle="#04111f",C.lineWidth=5,C.fillStyle="#fff";let Ae=j.rising?"\u2191":"\u2193";C.strokeText(Ae,X,ee),C.fillText(Ae,X,ee)}let ce=sd(a.bikes[_e])+(j.air?(j.rising?" \u2191":" \u2193")+(j.h||0).toFixed(1)+"m":"");C.font="bold 21px Menlo,monospace";let be=j.air?Math.ceil(C.measureText(ce).width/2)+8:20,Ye,L;for(let Ae=0;Ae<48;Ae++){let Ee=Ae*2.4-.8,Re=be+12+Math.floor(Ae/8)*28;if(Ye=$(X+Math.cos(Ee)*Re,be+4,996-be),L=$(ee+Math.sin(Ee)*Re,20,980),pe.every(Me=>Math.abs(Me.x-Ye)>be+Me.half+6||Math.abs(Me.z-L)>33)&&he.every(Me=>Math.abs(Me.x-Ye)>be+(Me.air?18:8)||Math.abs(Me.z-L)>(Me.air?33:22)))break}pe.push({x:Ye,z:L,i:_e,half:be}),C.strokeStyle=ae,C.lineWidth=1.5,C.beginPath(),C.moveTo(X,ee),C.lineTo(Ye,L),C.stroke(),C.fillStyle=d===_e?ae:"#051221",C.beginPath(),C.roundRect(Ye-be,L-14,be*2,28,5),C.fill(),C.stroke(),C.fillStyle=d===_e?"#051221":ae,C.font="bold 21px Menlo,monospace",C.textAlign="center",C.textBaseline="middle",C.fillText(ce,Ye,L+1)}m.push(...pe),C.globalAlpha=1}return{open:T,close:S,visible:y,tick:I,key:N,paused:()=>y()&&l&&!u}}var H1=globalThis.riftData["best-team"];var G1=globalThis.riftData["best-hunt"];var W1=globalThis.riftData["best-solo"];var rd=globalThis.riftData["team-3"];var c0=[[0,0,2],[19,0,1],[31,1,2],[39,1,1],[43.6,6,1],[48,3,2],[54,3,1,w("ONYX \u7D27\u8FFD YUKI","ONYX closes on YUKI")],[55.6,0,1,w("APEX \u4ECE\u4FA7\u9762\u5207\u5165","APEX cuts in from the side")],[57.5,0,.5,w("\u4E24\u7FFC\u5939\u51FB\u3000\xB7\u3000APEX \u8D34\u9632\uFF0CONYX \u6A2A\u5207","Pincer \xB7 APEX shadows, ONYX cuts across")],[60.5,0,1],[66.4,0,1,w("ONYX \u62A2\u5230\u524D\u65B9","ONYX pulls ahead")],[68.85,0,.5,w("YUKI \u8D77\u8DF3\u7A81\u56F4","YUKI jumps clear")],[69.5,0,.25,w("ONYX \u8D77\u8DF3\u622A\u51FB","ONYX jumps to intercept")],[70.4,3,1],[72,3,4],[89,10,4],[108,10,1],[114,4,2],[121,4,1],[124.65,8,4],[151,1,2],[158,1,4],[180,10,4],[201,10,1],[207.5,8,4],[232,8,1,w("\u4E8C\u5BF9\u4E00\u3000\xB7\u3000ARC \u4E0E ECHO \u8FFD\u51FB RAI","Two on one \xB7 ARC and ECHO chase RAI")],[239.5,8,.5,w("ARC \u6A2A\u5207\u5C01\u8DEF","ARC cuts off the escape")]];function X1(t){let e=c0.length-1;for(;e&&t<c0[e][0];)e--;return c0[e]}function q1(t,e){let n=t.time,i=n>=56.75&&n<61,s=n>=66.4&&n<70.4;if(!i&&!s)return;let[r,,,a,,o]=t.bikes,l=new ie().copy(r.p).add(a.p).add(o.p).multiplyScalar(1/3);l.y+=1.15;let c=$((n-67.7)/1.1,0,1),u=c*c*(3-2*c),f=i?new ie(-10,23,16):new ie(-27+u*10,18-u*7,-6);e.up.set(0,1,0),e.position.copy(l).add(f),e.lookAt(l);let p=e.quaternion.clone().invert(),h=Math.tan(Math.PI/6),g=0;for(let v of[r,a,o]){let m=v.p.clone().sub(e.position).applyQuaternion(p),d=Math.max((Math.abs(m.x)+2.5)/e.aspect,Math.abs(m.y)+2.5);g=Math.max(g,m.z+d/(.8*h))}e.position.addScaledVector(f.normalize(),g),e.fov=60}var ll=[H1,G1,W1],ad=["team","hunt","solo"],u0=rd;function h0(t,e){let n=t===rd||ll.includes(t),i=Or(!0,e,t.seed,t.mode??0,1,n);return i.broadcast=!0,i.me.name="APEX",i.replay=zr(t),i}function Y1(t,e){if(e===rd)return{jump:6480,at:()=>X1(t.time),lens:f=>q1(t,f),update:()=>{}};let n=e.clips,i=e.results.map(([f,p],h)=>({attacker:f,tick:p,victim:h})).filter(f=>f.tick>0).sort((f,p)=>f.tick-p.tick),s=e.results.findIndex(([,f])=>f===0),r,a,o=-1;function l(){return n.find(f=>t.stepN>=f.start&&t.stepN<=f.end)}function c(){let f=l();if(f){let x=f.marks.some(y=>y.at-t.stepN<=132&&y.at-t.stepN>=-48)||f.chain&&Math.abs(t.stepN-f.first)<125,_=[f.target,...f.ids].find(y=>t.bikes[y].alive)??t.focus.i;return[f.start/120,_,x?.5:1,Nm(f,t.stepN)]}let p=i.find(x=>x.tick>=t.stepN),h=p?p.tick-t.stepN:1/0,g=p&&h<600,v=t.mode===1?0:s,m=g?p.victim:v,d=h<100?.5:g?1:h<1440?2:4;return[t.time,t.bikes[m]?.alive?m:t.focus.i,d]}function u(){let f=l();(f!==r||t.stepN-o>1)&&(r=f,a=f?Bf(f,t):null),o=t.stepN,a?.update(!1)}return{cutaway:!0,jump:n[0].start,at:c,update:u,get lens(){return a?.direct}}}var j1=globalThis.riftData.road;var Z1=globalThis.riftData.mid;var K1=globalThis.riftData.far;var J1=globalThis.riftData.distant;var $1=globalThis.riftData.strix;var si=t=>new tt(t).convertLinearToSRGB(),f0={value:0},d0={value:-2e3},p0={value:2e3},m0={value:0},jb={value:new ie(.93,.158,-.52).normalize()},od={value:new ie},sr={value:si(Ci[0])},ld={value:0},hl=t=>t.team===0?sr.value:t.rgb??(t.rgb=si(t.dye)),Q1=`
varying vec3 wp,vn;varying vec2 st;
uniform vec3 sun,player,paint;
uniform float time,night,cutY,filmY;
float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
vec3 mist(vec3 c){
 vec3 d=wp-cameraPosition;float l=length(d);float h=pow(max(0.,dot(normalize(d),sun)),5.);
 vec3 fog=mix(vec3(.33,.51,.64),vec3(1.,.61,.39),h);
 // Cool, low-lying haze behind the stands. Keep the upper skyline in shadow.
 float altitude=smoothstep(20.,215.,wp.y);
 vec3 air=mix(vec3(.118,.207,.256),vec3(.036,.073,.102),altitude);
 air+=vec3(.12,.17,.19)*h*(1.-altitude);
 air*=1.-.53*smoothstep(0.,12.,-wp.y);
 fog=mix(fog,air,night);
 float extinction=.00195-.00118*night*smoothstep(52.,260.,cameraPosition.y);
 return mix(c,fog,1.-exp(-extinction*max(0.,l-26.)-.017*max(0.,-wp.y-6.))); }
`;function Ln(t,e={},n={},i="",s=""){return new Mn({uniforms:{time:m0,night:f0,cutY:d0,filmY:p0,sun:jb,player:od,paint:sr,...n},vertexShader:Q1+s+"void main(){wp=(modelMatrix*vec4(position,1)).xyz;vn=mat3(modelMatrix)*normal;st=uv;"+i+"gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}",fragmentShader:Q1+s.replace(/attribute [^;]+;/g,"")+t.replace(/void main\(\)\s*\{/,"void main(){if(wp.y<cutY)discard;"),...e})}function hn(t,e,n){let i=new nn(e,n);return t.add(i),i}function n_(t){let e=hn(t,new Ql(1600,48,32),Ln(`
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
 `,{side:bn,depthWrite:!1}));return e.renderOrder=10,e}var e_=2,Kn=()=>(e_=Math.imul(e_,1664525)+1013904223>>>0)/4294967296,Ot=class{constructor(){wl(this,"p",[]);wl(this,"c",[]);wl(this,"uv",[]);wl(this,"idx",[])}quad(e,n,i,s,r,a=1,o=1,l=0,c=0){let u=this.p.length/3,f=typeof r=="string"?si(r):r;for(let p of[e,n,i,s])this.p.push(p.x,p.y,p.z),this.c.push(f.r,f.g,f.b);this.uv.push(l,c,l+a,c,l+a,c+o,l,c+o),this.idx.push(u,u+1,u+2,u,u+2,u+3)}box(e,n,i,s,r,a){let o=n.clone().sub(e).normalize(),l=a?a.clone():o.clone().cross(Math.abs(o.y)>.999?new ie(0,0,1):new ie(0,1,0)).normalize(),c=l.clone().cross(o).normalize(),u=[e,n].flatMap(f=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([p,h])=>f.clone().addScaledVector(l,p*i*.5).addScaledVector(c,h*s*.5)));for(let f=0;f<4;f++){let p=(f+1)%4;this.quad(u[f],u[p],u[p+4],u[f+4],r)}this.quad(u[0],u[1],u[2],u[3],r),this.quad(u[7],u[6],u[5],u[4],r)}geometry(){let e=new Yt;for(let[n,i,s]of[["position",this.p,3],["uv",this.uv,2],["aCol",this.c,3]])e.setAttribute(n,new Pt(i,s));return e.setIndex(this.idx),e.computeVertexNormals(),e}build(e,n="gl_FragColor=vec4(mist(vCol),1.);"){return hn(e,this.geometry(),Ln("void main(){"+n+"}",{side:Ft},{},"vCol=aCol;","attribute vec3 aCol;varying vec3 vCol;"))}},Na="#58e9ff",cl="#ff5629",i_="#ddffff",Ua="#101928",g0="#233347";function s_(t){let e=new Ot,n=new Ot;function i(s,r,a,o,l,c){let u=l+120,f=si(["#091629","#172439","#1c3249","#0d1928","#121a2d"][c]),p=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([h,g])=>new ie(s+h*a*.5,l,r+g*o*.5));for(let h=0;h<4;h++){let g=p[h],v=p[(h+1)%4],m=d=>new ie(d.x,-120,d.z);e.quad(m(g),m(v),v,g,f.clone().multiplyScalar(h%2?.76:1.13),h%2?o:a,u)}if(n.quad(...p,g0),a>12&&l>5){let h=Kn()<.56?cl:Na,g=(d,x)=>p[d].clone().add(new ie(0,x,0));if(Kn()<.68)for(let d of[0,2])n.box(g(d,-u*.5),g(d,-3),.54,.48,h);n.box(g(2,-1),g(3,-1),.26,.5,i_);let v=new ie(s,l,r),m=v.clone();m.y+=Kn()*35+6,n.box(v,m,.72,.72,Ua),n.box(m,m.clone().add(new ie(0,1.6,0)),1,1,cl)}}for(let s=0;s<1e3;s++){let r=Kn()*2160-1080,a=Kn()*2160-1080,o=Kn()*38+13,l=Kn()*35+13;if(Math.abs(r)<at+46&&Math.abs(a)<at+46)continue;let c=8+Math.pow(Kn(),3)*223;r>0&&a<0&&Math.abs(a/r+.55)<.235&&(c=Math.min(48,c*.22));let u=Math.floor(Kn()*5);i(r,a,o,l,c,u),c>60&&i(r+.09*o,a,o*.67,l*.82,c+Kn()*39,u)}for(let s=0;s<650;s++)i(1500*Kn()-750,1500*Kn()-750,17+Kn()*30,22+Kn()*24,-28-Kn()*64,0);e.build(t,`
  vec2 p=st*vec2(.57,.84);vec2 id=floor(p);float n=hash(id);vec2 f=fract(p);
  float col=hash(vec2(id.x,13.));float panel=hash(floor(p/vec2(3.,16.)));
  float win=step(.24,f.y)*step(.26,f.x)*step(.67,n)*step(.46,panel);
  vec3 c=vCol*(.65+.5*col+step(.84,f.y)*.25+panel*.4)+vec3(.018,.04,.055)*step(.94,f.x);
  c+=mix(vec3(.21,.66,.9),vec3(1.,.55,.29),step(.74,panel))*win*col;
  c+=vec3(.27,.53,.74)*step(.985,col)*step(.49,panel);
  c+=.34*vec3(1.,.41,.2)*pow(max(0.,dot(normalize(wp-cameraPosition),sun)),14.)*col;
  gl_FragColor=vec4(mist(c),1.);`);for(let s=0;s<5;s++){let r=727+s*51;for(let a=0;a<128;a++){let o=(l,c,u)=>new ie((r+c)*Math.cos(bi*l/128),92+s*14+Math.sin(l*bi/128+s)*68+u,(r+c)*Math.sin(bi*l/128));n.box(o(a,0,0),o(a+1,0,0),11,3.8,Ua),n.box(o(a,-5.7,1),o(a+1,-5.7,1),.6,.9,s%2?Na:cl),a%8||n.box(o(a,0,-200),o(a,0,-2),5,7,Ua)}}n.build(t)}var Zb=`
float stripe(float x,float w){float f=max(fwidth(x)*.68,.0002);return 1.-smoothstep(w-f,w+f,abs(x));}
float grid(float x,float scale,float width){return stripe((fract(x/scale+.5)-.5)*scale,width);}
`;function Kb(t,e){let n=e===0,i=n?54:at*2,s=new ci(i,i).rotateX(-Math.PI/2),r={value:null},a={value:new Je},o=Ln(Zb+`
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
 `,{side:Ft},{reflection:r,size:a});return{obj:hn(t,s,o),rt:r,res:a}}var Jb={Groove:["#04070b",.025],Ceramic:["#f5f2e9",.44],Livery:["#f42",.38],Carbon:["#161e2d",.29],Rubber:["#141622",.08],Titanium:["#53606c",.66],Alloy:["#bdc9cd",.65],Leather:["#333746",.13],Glass:["#0e2036",.81],Visor:["#fa4516",.97],Arc:["#ff5016",-1],Beam:["#cfffff",-1],Core:["#fff0ae",-1],Tail:["#ff2411",-1]},ul={};function $b(t){if(t instanceof Int16Array)return t;if(Uint8Array.fromBase64)return new Int16Array(Uint8Array.fromBase64(t).buffer);let e=atob(t),n=new Uint8Array(e.length);for(let i=0;i<e.length;i++)n[i]=e.charCodeAt(i);return new Int16Array(n.buffer)}function Qb(t,e,n,i,s){let r=2**Math.ceil(Math.log2(t.length/3+1)),a=r-1,o=new Uint32Array(r),l=i;for(let c=0;c<t.length;c+=6){let u=t[c],f=t[c+1],p=t[c+2],h=(Math.imul(u,73856093)^Math.imul(f,19349663)^Math.imul(p,83492791)^Math.imul(t[c+3],2654435761))&a;for(;o[h];){let g=e[o[h]-1];if(u===t[g]&&f===t[g+1]&&p===t[g+2]&&t[c+3]===t[g+3]&&t[c+4]===t[g+4]&&t[c+5]===t[g+5])break;h=h+1&a}o[h]||(e[l]=c,o[h]=++l),n[s++]=o[h]-1}return l}function t_(t){if(ul[t])return ul[t];let e=[K1,Z1,j1,$1,J1][t],n=new Yt,i=0,s=Object.entries(e).map(([h,g])=>{let[v,m]=h.split("_"),[d,x]=Jb[v],_=si(d),y=$b(g);return i+=y.length/6,[y,[_.r,_.g,_.b,x,+(v==="Livery"||v==="Arc"||v==="Visor"),+(v==="Tail"),m==="front"?1:m==="rear"?-1:0]]}),r=new Uint32Array(i),a=new Uint32Array(i),o=0,l=0;for(let h of s){let g=h[0];o=Qb(g,r,a,o,l),h.push(o),l+=g.length/6}let c=new Float32Array(o*13),u=0,f=0;for(let[h,g,v]of s)for(;u<v;u++){let m=r[u];for(let d=0;d<6;d++)c[f++]=h[m+d]/12e3;for(let d=0;d<7;d++)c[f++]=g[d]}n.setIndex(new Xt(o<65535?new Uint16Array(a):a,1));let p=new mo(c,13);for(let[h,g]of["position","normal","aCol","props","wheel"].entries())n.setAttribute(g,new na(p,h===4?1:3,h*3));return n.boundingSphere=new Ti(new ie(0,1,0),2.52),ul[t]=n,n}function x0(t,e){let n=new fn;t.add(n);let i=e?{value:si(Ci[e])}:sr,s=Ln(`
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
 `,{},{livery:i,spill:{value:new tt(0)},source:{value:new ie},brake:e?{value:0}:ld,distanceRolled:{value:0}},`
 vec3 pos=position,n=normal;
 loc=pos;vCol=aCol;fp=props;
 if(abs(wheel)>.5){
   vec2 axle=wheel>0.?vec2(.586,-1.24):vec2(.655,1.22);
   float a=-distanceRolled/axle.x;
   mat2 rot=mat2(cos(a),sin(a),-sin(a),cos(a));
   pos.yz=rot*(pos.yz-axle)+axle;n.yz=rot*n.yz;
 }
 wp=(modelMatrix*vec4(pos,1)).xyz;vn=mat3(modelMatrix)*n;
 `,"uniform float distanceRolled;attribute float wheel;attribute vec3 aCol;attribute vec3 props;varying vec3 vCol,fp,loc;"),r=hn(n,t_(e?0:3),s);r.userData.lod=l=>{r.geometry=t_(l)};let a=hn(n,new ci(3.2,5.3).rotateX(-Math.PI/2),Ln("void main(){float a=length((st-.5)*2.);gl_FragColor=vec4(.001,.003,.012,.94*(1.-smoothstep(.31,1.,a)));}",{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}));a.position.y=.036;let o=[];if(!ul.glow){let l=document.createElement("canvas");l.width=l.height=128;let c=l.getContext("2d"),u=c.createRadialGradient(64,64,0,64,64,64);for(let[f,p]of[[0,1],[.06,.68],[.18,.27],[.5,.064],[1,0]])u.addColorStop(f,"rgba(255,255,255,"+p+")");c.fillStyle=u,c.fillRect(0,0,128,128),ul.glow=new qi(l)}for(let l of[-1,1]){let c=new vr(new Us({map:ul.glow,color:16721928,depthWrite:!1,transparent:!0,blending:Wn}));c.position.set(l*.265,1.495,1.85),c.scale.set(1.52,.68,1),r.add(c),o.push(c)}return{group:n,body:r,shadow:a,lights:o}}function Br(t,e,n,i,s,r,a="#ff5524"){let o=document.createElement("canvas");o.width=1024,o.height=128;let l=o.getContext("2d");l.fillStyle="#080e1a",l.fillRect(0,0,1024,128),l.font="italic 1000 88px Arial",l.textAlign="center",l.fillStyle="#f9ffff",l.fillText(n,512,96,675);for(let p of[-1,1])for(let h=0;h<4;h++)l.fillStyle=h===3?"white":a,l.setTransform(1,0,-.35,1,51,0),l.fillRect(p<0?h*32:856+h*32,0,18,128);let c=new qi(o);c.colorSpace=yn,c.anisotropy=4;let u=hn(t,new ci(i,s),new Ns({map:c,side:Wi}));u.position.copy(ef(e,0,r)),u.quaternion.setFromRotationMatrix(new Nt().makeBasis(e.r,e.u,e.f.clone().negate()));let f=u.clone();f.rotateY(Math.PI),t.add(f)}function r_(t){let e=new Ot,n=new Ot,i=new Ot;for(let s=0;s<4;s++){let r=s*bi/4,a=new ie(Math.sin(r),0,-Math.cos(r)),o=new ie(Math.cos(r),0,Math.sin(r)),l=new ie(0,1,0),c={p:a.clone().multiplyScalar(156),f:a,r:o,u:l},u=(f,p,h=0)=>ef(c,f,p,h);for(let f=0;f<3;f++){let p=8+14*f,h=1+7*f;n.quad(u(-156-p,h,p),u(156+p,h,p),u(168+p,h+6,p+12),u(-168-p,h+6,p+12),"#20315a",130+f*24,9),e.box(u(-156-p,h,p),u(156+p,h,p),1,1.3,Ua),e.box(u(-156-p,h+.68,p),u(156+p,h+.68,p),.7,.32,f%2?"#8766ff":Na)}for(let f=-8;f<=8;f++){let p=f*15,h=33+10*Math.cos(f*.76),g=f%4?"#9b69f5":i_;e.box(u(p,16,45),u(p*.93,h,38),3.7,2.4,Ua),e.box(u(p,16,43),u(p*.93,h,36),1.2,.7,g),f%2===0&&e.box(u(p*.93,h,38),u(p*.156,h+2,29),3.4,.74,Na)}i.quad(u(-156,.08),u(156,.08),u(156,5.6),u(-156,5.6),Na,312,5.6)}n.build(t,`
  vec2 q=st*vec2(2.,2.);
  float n=hash(floor(q));
  float point=1.-smoothstep(.07,.38,length(fract(q)-.5));
  vec3 c=mix(vec3(.39,.75,.98),vec3(1.,.51,.34),step(.74,n));
  gl_FragColor=vec4(mist(vCol*.41+c*step(.38,n)*point*(.75+.3*sin(time*4.+n*20.))),1.);`),i.build(t,`
  float k=fract((st.x-st.y*.5)*.24+time*.4);
  vec3 c=mix(vec3(.07,.14,.27),vec3(.21,.5,.75),step(.94,k)*.62+exp(-st.y));
  gl_FragColor=vec4(mist(c),1.);`);for(let s=0;s<4;s++){let r=s*bi/4,a=new ie(Math.sin(r),0,-Math.cos(r)),o=new ie(Math.cos(r),0,Math.sin(r)),l=new ie(0,1,0),c={p:a.clone().multiplyScalar(156),f:a,r:o,u:l},u=(f,p,h=0)=>ef(c,f,p,h);for(let f of[0,2.8,5.6])e.box(u(-156,f),u(156,f),.3,.14,f===0?cl:Na);for(let f=-156;f<=156;f+=8)e.box(u(f,0,.7),u(f,6,.7),.74,1,Ua),e.box(u(f,.1),u(f,5.6),.23,.23,cl),f%32===0&&e.box(u(f,0,2.1),u(f,18,4),2,3,g0);Br(t,c,w("\u5206\u533A    /    0","ZONE    /    0")+(s+1),32,4,10)}e.build(t)}function a_(t){let e=Kb(t,0),n=new Ot;for(let i of[-1,1])n.box(new ie(12,.25,i*16),new ie(12,.25,-i*16),.32,.3,Ua),n.box(new ie(11.9,.45,i*16),new ie(11.9,.45,-i*16),.18,.06,Na);for(let i=-24;i<=24;i+=3)n.box(new ie(12,0,i),new ie(12,.62,i),.38,.21,g0),n.box(new ie(12,.58,i),new ie(12,.69,i),.38,.21,cl);return n.build(t),e}function eC(){let t=document.createElement("canvas");t.width=t.height=1024;let e=t.getContext("2d"),n=new Path2D("M0 0H107L123 14V47L108 63H91L121 100H76L45 61H37V100H0V44H82L87 39V29L82 25H0ZM135 0H172V100H135ZM185 0H289V25H185ZM185 35H277V60H222V100H185ZM299 0H394V26H365V100H328V26H299Z");for(let s=0;s<4;s++)e.save(),e.translate(0,s*256),e.fillStyle="#061320",e.fillRect(0,0,1024,256),e.fillStyle="#426580",e.fillRect(10,12,1004,3),e.fillRect(10,241,1004,3),e.fillStyle="#aeedff",e.save(),e.transform(1.43,0,-.35,1.43,114,56),e.fill(n),e.fillStyle="#ff7528",e.fillRect(0,0,37,25),e.restore(),e.transform(1,0,-.24,1,32,0),e.fillStyle="#ff923e",e.fillRect(713,44,9,168),e.font="900 176px Arial",e.fillStyle="#ebfbff",e.fillText("0"+(s+1),760,190),e.restore();let i=new qi(t);return i.anisotropy=4,i}var o_=`
 uniform float eventAge;
 uniform vec2 origin;
 float surge() {
   float sweep=dot(normalize(wp.xz),origin);
   return exp(-abs(sweep-cos(min(3.14,eventAge*2.9)))*8.)*(1.-smoothstep(.74,1.2,eventAge));
 }`,tC=o_+`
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
   float small=smoothstep(.57,1.52,length(fwidth(tile)));
   lit=mix(lit,.16+.15*n+.09*glint,small);
   vec3 tint=mix(vCol,vec3(1.,.52,.16),step(.89,block));
   float cheer=.046*cos(st.x*.03-time*1.6)+surge()*.55;
   vec3 c=vec3(.012,.024,.036)+tint*(lit*mix(row,.89,small)*(.92+block*.54)+cheer)*aisle;
   c+=vec3(.22,.38,.48)*(1.-aisle)*.36;
   gl_FragColor=vec4(mix(c,mist(c),.66),1.);
 }`;function l_(t,e,n,i,s){let r=new Ot,a=new Ot,o=new Ot,l=new Ot,c=new Ot,u=new Ot,f="#07141f",p="#233748",h="#92ddff",g="#d8f6ff",v=384,m=sn/v,d=(T,S,I=0)=>{let N=e(T,S,24),D=Math.hypot(N.x,N.z),F=1+I*(754/D-1);return N.x*=F,N.z*=F,N},x=T=>144+26*Math.pow(.5+.5*Math.cos(Math.PI*8*(T+Ar/2)/sn),3);for(let T=0;T<v;T++){let S=T*m+s,I=S+m,N=(F,U,k,C,O,V=n)=>V.box(d(S,F,U),d(I,F,U),k,C,O);for(let F=0;F<3;F++){let U=32+F*31,k=F*.29;r.quad(d(S,U,k),d(I,U,k),d(I,U+22,k+.27),d(S,U+22,k+.27),F===1?"#73caff":"#aedfff",m,22,T*m,U),u.quad(d(S,U+22,k+.27),d(I,U+22,k+.27),d(I,U+31,k+.29),d(S,U+31,k+.29),f,1,1,T,F),N(U+23,k+.25,4,3,p),N(U+24,k+.23,1,1.1,F===0&&T%32<7?"#ff8b38":h,i),N(U+29,k+.26,1,1.4,T%8===7?f:g,i),T%4===0&&(n.box(d(S,U,k),d(S,U+23,k+.27),2.1,2.1,f),i.box(d(S,U+1,k),d(S,U+23,k+.27),.55,.56,"#72b0ce"))}a.quad(d(S,125,.87),d(I,125,.87),d(I,x(I)+2,1),d(S,x(S)+2,1),p,m,25);let D=(F,U,k)=>d(F,x(F)+U,k);if(a.quad(D(S,0,1),D(I,0,1),D(I,7,-.02),D(S,7,-.02),f,m,110),a.quad(D(S,7,-.02),D(I,7,-.02),D(I,17,.03),D(S,17,.03),p,m,10),n.box(D(S,7,-.02),D(I,7,-.02),3,3,f),i.box(D(S,6,-.03),D(I,6,-.03),1.2,1.4,h),i.box(D(S,16,.014),D(I,16,.014),1,.8,g),T%16===8){for(let U of[-1,1]){let k=S+21*U;n.box(d(S,39,.045),D(k,4,.65),10,9,f),i.box(d(S,40,-.035),D(k,4,.51),1.5,1.5,h),n.box(D(k,1,.73),D(S,6,-.01),6,5,p)}n.box(D(S-25,3,0),D(S+25,3,0),8,5,f);for(let U=-5;U<=5;U++){let k=S+U*4.4;i.box(D(k-1.82,2,-.035),D(k+1.82,2,-.035),2.2,3.8,g)}let F=(U,k)=>e(S+U,x(S)+k,1);o.quad(F(-72,-60),F(72,-60),F(72,64),F(-72,64),g),c.quad(F(-69,-118),F(69,-118),F(69,3),F(-69,3),g)}if(T%96===0){let F=(k,C)=>d(S+k,C,.17),U=T/96;l.quad(F(-57,55),F(57,55),F(57,94),F(-57,94),g,1,1,0,3-U);for(let k of[-58,58])n.box(F(k,59),F(k,95),4,3,f),i.box(F(k,63),F(k,91),1.6,1.6,"#ff8a40");for(let k of[54,95])n.box(F(-59,k),F(59,k),4,2,f)}}let _={value:2},y={value:new Je(1,0)},M={value:Ci.map(()=>new tt)},A={value:0};hn(t,r.geometry(),Ln(tC,{side:Ft},{eventAge:_,origin:y},"vCol=aCol;","attribute vec3 aCol;varying vec3 vCol;")),hn(t,u.geometry(),Ln(o_+`
    void main(){
      float y=fract(st.y), tier=floor(st.y);
      float pulse=fract(st.x/32.-time*.081+.33*tier);
      float packet=smoothstep(.64,1.,pulse)*step(.12,fract(st.x*2.));
      float line=1.-smoothstep(.11,.29,abs(y-.5));
      vec3 color=mix(vec3(.11,.42,.71),vec3(.59,.91,1.),packet);
      vec3 c=vec3(.015,.03,.046)+color*line*(.36+.65*packet+surge());
      gl_FragColor=vec4(mix(c,mist(c),.66),1.);
    }`,{side:Ft},{eventAge:_,origin:y})),hn(t,l.geometry(),Ln(`
    uniform sampler2D atlas;
    uniform vec3 riders[${Ci.length}];
    uniform float total;
    void main(){
      float y=fract(st.y);
      float row=(floor(st.y)+clamp((y-.14)/.86,.006,.994))*.25;
      vec3 c=texture2D(atlas,vec2(st.x,row)).rgb;
      float scan=.91+.09*sin(st.y*700.-time*2.);
      vec3 col=mix(c*scan,mist(c*scan),.74);
      if(y<.14){
        float slot=clamp(st.x*total,0.,total-.001);
        float on=step(.055,fract(slot))*step(fract(slot),.945)*step(abs(y-.067),.042);
        col=vec3(.012,.035,.052)+on*riders[int(slot)];
      }
      gl_FragColor=vec4(col,1.);
    }`,{side:Ft},{atlas:{value:eC()},riders:M,total:A})),a.build(t,`
    float panel=step(.93,fract(st.x*.43));
    float rib=step(.85,fract(st.y*.25));
    float strip=exp(-abs(st.y-29.)*1.6)+.37*exp(-abs(st.y-7.)*1.2);
    vec3 c=vCol*(.62+.23*rib-.24*panel)+vec3(.23,.52,.7)*strip;
    gl_FragColor=vec4(mist(c),1.);`);let b=c.build(t,`
    float v=st.y,x=abs(st.x-.5)*2.;
    float width=1.-.7*v;
    float beam=1.-smoothstep(width*.18,width,x);
    float fan=.65+.35*pow(abs(cos(x/width*11.)),2.);
    float alpha=.22*v*v*beam*fan*exp(-distance(wp,cameraPosition)*.00084);
    gl_FragColor=vec4(vec3(.48,.79,1.),alpha);`),E=o.build(t,`
    vec2 d=abs(st-.5)*2.;
    float a=exp(-length(d)*4.3)+.63*exp(-d.y*20.-d.x*3.1);
    a*=1.-smoothstep(.72,1.,max(d.x,d.y));
    gl_FragColor=vec4(vec3(.56,.82,1.),a*.9*exp(-distance(wp,cameraPosition)*.00072));`);for(let T of[b,E])Object.assign(T.material,{transparent:!0,depthWrite:!1,blending:Wn,forceSinglePass:!0});return T=>{A.value=T.bikes.length,_.value=2;for(let S of T.bikes){let I=M.value[S.i];S.alive?I.copy(hl(S)):I.setRGB(.05,.074,.09),!(S.deadAt==null||T.time-S.deadAt>=_.value)&&(_.value=T.time-S.deadAt,y.value.set(S.x,S.z).normalize())}}}var nC=`
float band(float x,float r){
  float aa=max(fwidth(x)*.55,.002);
  return (1.-smoothstep(max(0.,r-aa),r+aa,abs(x)))*min(1.,r/aa);
}
float repeatBand(float x,float span,float r){
  return band((fract(x/span+.5)-.5)*span,r);
}
void main(){
  float s=st.x*(3520./${sn.toFixed(5)}),h=st.y;
  vec3 eye=normalize(cameraPosition-wp);
  float facing=abs(dot(eye,normalize(vn)));
  float sheen=pow(max(0.,1.-facing),3.);
  vec3 ice=vec3(.43,.81,1.);
  vec3 amber=vec3(1.,.43,.1);
  // One continuous colour wave round the loop: steel blue at the middle of
  // each bend, ice blue on the straights, with no hard boundary.
  float bend=pow(.5+.5*cos(6.2831853*(s-772.5)/880.),3.);
  vec3 accent=mix(ice,vec3(.35,.61,1.),bend);
  float grit=noise(st*vec2(.4,16.))*.66+noise(st*vec2(1.7,1.))*.34;
  float seam=repeatBand(s+.25*h,8.,.028)+repeatBand(h,2.,.018);
  float plate=hash(floor(vec2((s+.25*h)/8.,h*.5)));
  vec3 r=reflect(-eye,normalize(vn));
  float spec=exp(-abs(r.y-.13)*12.)*(.46+.33*cos(12.*r.x+7.*r.z)+.21*plate);
  vec3 col=vec3(.018,.034,.052)+vec3(.042,.065,.08)*(.34*grit+plate*.37+sheen);
  col+=accent*(.105*seam+.04*exp(-abs(h-10.))+.086*sheen+.32*spec);
  float track=abs(h-14.2);
  float lane=abs(track-4.1);
  float flash=.44+.56*smoothstep(.57,.98,cos(6.28318*s/40.));
  col+=accent*(.23*exp(-.86*lane)+.78*band(lane,.117)+.49*band(lane-.36,.037));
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
  col+=ice*(.5*band(h-22.8,.08)+.15*exp(-abs(h-22.8)));
  col+=vec3(.76,.97,1.)*band(h-23.9,.13)*(.53+.45*step(.35,fract(s*.125)));
  col+=paint*(.71*exp(-.81*distance(player,wp)));
  gl_FragColor=vec4(mist(col),1.);
}`,iC=t=>{let e=t*3520/sn,n=(.5+.5*Math.cos(2*Math.PI*(e-772.5)/880))**3;return"#"+new tt("#79dfff").lerp(new tt("#679eff"),n).getHexString()};function c_(t){let e=[],n=[],i=[],s=[];for(let y=0;y<4;y++){for(let M=0;M<118;M++)s.push(y*Un+M*2*St/118);for(let M=0;M<144;M++)s.push(y*Un+2*St+M*Ar/144)}s.push(sn);let r=Array.from({length:17},(y,M)=>M*ma/16);r.push(ma+tf-mt);let a=r.length;for(let y=0;y<s.length;y++)for(let M=0;M<a;M++){let A=Nx(s[y],r[M]);e.push(A.x,A.y,A.z),n.push(s[y],r[M]);let b=y*a+M;y&&M&&i.push(b-a-1,b-a,b-1,b-1,b-a,b)}let o=new Yt;o.setAttribute("position",new Pt(e,3)),o.setAttribute("uv",new Pt(n,2)),o.setIndex(i),o.computeVertexNormals();let l=o.getAttribute("normal"),c=(s.length-1)*a;for(let y=0;y<a;y++){let M=new ie().fromBufferAttribute(l,y).add(new ie().fromBufferAttribute(l,c+y));M.normalize(),l.setXYZ(y,M.x,M.y,M.z),l.setXYZ(c+y,M.x,M.y,M.z)}hn(t,o,Ln(nC,{side:Ft}));let u=new Ot,f=new Ot,p=new Ot,h=(y,M,A=0)=>{let b=Tt(y);return new ie(b.x-b.dx*A,M,b.z-b.dz*A)},g="#0b192c",v="#4ff1ff",m="#ff6630",d="#bffaff";for(let y=0;y<384;y++){let M=y*sn/384,A=(y+1)*sn/384,b=iC((M+A)/2);u.box(h(M,20.36,1),h(A,20.36,1),2.1,.79,g),f.box(h(M,20.13),h(A,20.13),.18,.19,b);for(let E=0;E<2;E++){let T=3+E*11,S=20.1+E*6;p.quad(h(M,S,T),h(A,S,T),h(A,S+5,T+10),h(M,S+5,T+10),b,7,5),u.quad(h(M,S+5,T+10),h(A,S+5,T+10),h(A,S+6,T+10),h(M,S+6,T+10),g),f.box(h(M,S+5.25,T+10),h(A,S+5.25,T+10),.3,.23,y%8===0?d:b)}if(y%4===0&&(u.box(h(M,20,2),h(M,32.4,24),1.2,.53,g),f.box(h(M,20.5,2),h(M,32.9,24),.2,.14,y%16?b:m)),y%16===0){u.box(h(M,29,25),h(M,39,14),1.9,1.3,g),u.box(h(M-11,39,14),h(M+11,39,14),2.6,.89,g);for(let E=-2;E<3;E++)f.box(h(M-1.7+E*4,38.52,13),h(M+1.7+E*4,38.52,13),.53,.39,d)}}let x=2*St+Ar*.5;for(let y=0;y<4;y++){let M=y*Un+x,A=Tt(M);Br(t,{p:h(M,0,8),u:new ie(0,1,0),r:new ie(A.dz,0,-A.dx),f:new ie(-A.dx,0,-A.dz)},w("\u5F2F\u9053   /   0","ARC   /   0")+(y+1),32,4,26.8,y%2?m:v)}let _=l_(t,h,u,f,x);return u.build(t,`
    vec3 n=normalize(vn),eye=normalize(cameraPosition-wp);
    float rim=pow(1.-abs(dot(eye,n)),3.);
    float spec=exp(-abs(reflect(-eye,n).y-.18)*15.);
    gl_FragColor=vec4(mist(vCol*.67+vec3(.11,.2,.26)*(.42*rim+.58*spec)),1.);`),f.build(t,"gl_FragColor=vec4(mist(vCol*1.4),1.);"),p.build(t,`
   vec2 tile=st*vec2(1.7,1.5);
   float n=hash(floor(tile)+floor(wp.xz*.08));
   float dots=step(.49,n)*(1.-smoothstep(.26,.42,length(fract(tile)-.5)));
   vec3 tint=mix(vCol,vec3(1.,.63,.32),step(.94,n));
   dots=mix(dots,.142,smoothstep(.55,1.3,length(fwidth(tile))));
   gl_FragColor=vec4(mist(vec3(.016,.04,.058)+tint*dots*(.71+.18*sin(time*2.+n*28.))),1.);
 `),_}var Vr=156;var sC="#1b3555",u_="#82faff";var rC="#ff9f3c";function h_(t){let e=new Ot,n=new Ot;for(let i=0;i<4;i++){let s=i*Math.PI/2,r=Math.cos(s),a=Math.sin(s),o=(l,c,u=0)=>new ie(r*(Vr+u)+a*l,c,a*(Vr+u)-r*l);e.quad(o(-Vr,0,-.1),o(Vr,0,-.1),o(Vr,13,-.1),o(-Vr,13,-.1),sC,312,13);for(let l of[.1,1.15,8.5,12.85])n.box(o(-Vr,l,-.14),o(Vr,l,-.14),.12,.14,l===8.5?u_:rC);for(let l=-144;l<=144;l+=12)n.box(o(l,11.86,-.15),o(l+5.9,11.86,-.15),.13,.14,u_)}e.build(t,`
   vec2 f=abs(fract(st*vec2(.16667,.5))-.5);
   vec3 c=vec3(.017,.041,.087)+vCol*(.12+step(.48,max(f.x,f.y))*.55);
   float y=abs(st.y-5.);float stripes=step(.73,fract((st.x-y*.86)/6.0))*step(y,2.4);
   float energy=exp(-abs(fract(st.x*.024-time*.6)-.5)*7.);
   c+=vec3(.16,.88,.97)*stripes*(.28+energy*.68);
   c+=vec3(1.,.32,.04)*step(.84,fract(st.x*.62+st.y*.62))*step(9.2,st.y)*step(st.y,10.);
   c+=vec3(.16,.74,.92)*.26*exp(-abs(st.y-1.6));
   gl_FragColor=vec4(mist(c),1.);`),n.build(t,"gl_FragColor=vec4(mist(vCol*1.35),1.);")}function f_(t){let e=[],n=new ie(0,0,1),i=0,s=new ci(2,2);for(let r=0;r<14;r++){let a=new Mn({transparent:!0,blending:Wn,side:Ft,depthWrite:!1,uniforms:{phase:{value:0},ink:{value:new tt}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform vec3 ink;uniform float phase;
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
    }`}),o=new nn(s,a);o.renderOrder=10,o.visible=!1,o.frustumCulled=!1,t.add(o),e.push(o)}return{fire(r,a,o){if(!r.spark)return;let l=e[i++%e.length],c=r.impactDir||r.r;l.position.copy(r.spark).addScaledVector(c,.075),l.quaternion.setFromUnitVectors(n,c),l.scale.setScalar(a>80?6.2:a>=30?3.7:1.55),l.duration=a>80?.57:a>=30?.37:.25,l.visible=!0,l.material.uniforms.phase.value=.001,l.material.uniforms.ink.value.copy(o)},update(r){for(let a of e)if(a.visible){let o=a.material.uniforms.phase;o.value+=r/a.duration,o.value>=1&&(a.visible=!1)}},reset(){for(let r of e)r.visible=!1}}}function d_(t){let e=document.createElement("canvas");e.width=128,e.height=64;let n=e.getContext("2d");n.shadowColor="#ff9633",n.shadowBlur=6,n.fillStyle="#ffdc78";for(let a of[0,1])n.beginPath(),n.moveTo(29,9+16*a),n.lineTo(64,21+16*a),n.lineTo(99,9+16*a),n.lineTo(99,20+16*a),n.lineTo(64,34+16*a),n.lineTo(29,20+16*a),n.fill();let i=new qi(e);i.colorSpace=yn;let s=Array.from({length:3},()=>{let a=new vr(new Us({map:i,depthWrite:!1,transparent:!0}));return a.visible=!1,t.add(a),a.renderOrder=6,a}),r=["#ffffff","#c4ff63","#52fff2"].map(a=>{let o=document.createElement("canvas");o.width=o.height=96;let l=o.getContext("2d");l.lineWidth=7,l.lineJoin="round",l.strokeStyle="#071529",l.fillStyle=a,l.beginPath(),l.moveTo(11,14),l.lineTo(85,14),l.lineTo(48,77),l.closePath(),l.stroke(),l.fill();let c=new qi(o);c.colorSpace=yn;let u=new vr(new Us({map:c,transparent:!0,depthWrite:!1,depthTest:!1}));return u.renderOrder=18,t.add(u),u});return a=>{let o=hs(a),l=r[2];if(l.visible=!!o,o){let u=a.overview?c(a.eyeHeight||86):Math.max(1.3,o.p.distanceTo(a.me.p)*.038);l.scale.setScalar(u),l.position.copy(o.p),a.overview?l.position.z-=u:l.position.y+=2.8+u*.65}for(let u=0;u<2;u++){let f=r[u],p=u?a.focus.squad?.runner:a.focus;if(f.visible=!!(a.overview&&p?.alive&&(!u||p!==a.focus&&p.shortcut)),!f.visible)continue;let h=c(a.eyeHeight||86);f.scale.setScalar(h),f.position.copy(p.p),f.position.y+=1,f.position.z-=h*.94}function c(u){return Math.max(2.4,Math.min(18,u*.036))}for(let u=0;u<s.length;u++){let f=s[u],p=a.elites?.[u];if(f.visible=!!(!a.overview&&p?.alive&&p!==a.focus&&p!==o),!f.visible)continue;let h=p.p.distanceTo(a.focus.p),g=Math.min(8,1.65+h*.065);f.position.copy(p.p).addScaledVector(p.u,2.78+g*.16),f.scale.set(g,.5*g,1),f.material.opacity=Math.max(.15,Math.min(1,1.8-h/132))}}}function p_(t){let e=f_(t),n=920,i=new Wl(new $l(1),new Ns({transparent:!0,blending:Wn,depthWrite:!1}),n);i.frustumCulled=!1,i.count=0,i.renderOrder=8,t.add(i);let s=new Gn,r=new tt,a=new ie(0,0,1),o=new ie,l=[];function c(f,p){let h=p>80,g=f.team?si(f.dye):sr.value;e.fire(f,p,g);for(let v=0;v<p*(h?2:1);v++){let m=Math.random()>.4,d=f.spark?f.spark.clone():f.p.clone().addScaledVector(f.u,.9);h&&!f.spark&&d.addScaledVector(f.f,(Math.random()-.5)*2.85).addScaledVector(f.u,Math.random()-.55);let x=new ie(Math.random()-.5,Math.random()-(h?.38:.05),Math.random()-.5);x.multiplyScalar((h?38:14)*(.25+.75*Math.random())).addScaledVector(f.f,Math.min(4,f.speed*.13)),f.impactDir&&x.addScaledVector(f.impactDir,Math.random()*(h?20:8)),p<26&&x.addScaledVector(f.f,-f.speed*(.22+.48*Math.random()));let _=(.6+Math.random())*(h?1:.4),y=(h?.32:.12)+Math.random()*(h?.68:.22);l.push({p:d,v:x,life:y,time:y,paint:Math.random()>.68?new tt(1,.72,.28):g.clone(),size:_,line:m,j:v})}}function u(f){e.update(f),l=l.filter(p=>p.life>0).slice(-n),i.count=l.length;for(let p=0;p<l.length;p++){let h=l[p],g=$(h.life*3,0,1),v=h.time-h.life;h.p.addScaledVector(h.v,f),h.v.y-=f*18,h.v.multiplyScalar(Math.exp(-f*1.25)),h.life-=f,s.position.copy(h.p),h.line?(s.quaternion.setFromUnitVectors(a,o.copy(h.v).normalize()),s.scale.set(.023,.018,.025*h.v.length()+.045)):(s.rotation.set(h.j+v*9,.74*h.j+v*17,h.j),s.scale.set(.086,.048,.155)),s.scale.multiplyScalar(h.size*g),s.updateMatrix(),i.setMatrixAt(p,s.matrix),r.copy(h.paint).lerp(new tt(1,.85,.58),Math.exp(-v*17)).multiplyScalar(g),i.setColorAt(p,r)}l.length&&(i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0)}return{draw:u,burst:c,reset(){e.reset(),l=[],i.count=0}}}var aC=ft*Yn(0),oC=ft*(Yn(1)-Yn(0));function m_(t){if(t>=5)return ft;let e=aC+oC*t+.087*(1-Math.exp(-t*1.38)),n=.52,i=Math.max(0,n-Math.abs(e-ft));return Math.min(e,ft)-i*i/(4*n)}var lC=`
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
 }`;function g_(t,e,n){let i={neon:e?{value:si(Ci[e])}:sr,focusPos:{value:new ie},heading:{value:new ie},headD:{value:0},impactPoint:{value:new ie},ripple:{value:0},force:{value:1},tailD:{value:0},owner:{value:e?0:1}},s=new Si,r=new Ti,a=[],o=4,l=new ie,c=new ie,u=new ie,f=new ie(0,1,0),p=8,h=(o-1)*p,g=1008+h,v=[],m=0,d=new Xt(new Float32Array(4*g),1).setUsage(wr),x=new Xt(new Float32Array(4*g*3),3).setUsage(wr),_=new WeakMap;function y(E,T){let S=_.get(T);if(S===void 0){let I=Jt(E,T.x,T.z,T.y+.12),N=Math.abs(T.y-I.height(T.x,T.z)),D=T.normal?Math.min(N,Math.abs(He(T.x,T.z)-Ro(T.y))):N;S=(T.normal?1.65:3.6)*Math.max(0,1-D*2),_.set(T,S)}return S}let M=new ie;for(let E of[0,1,2]){let T=E===0?4:E===1?6:3,S=new Yt,I=new Xt(new Float32Array(T*g*3),3),N=new Xt(new Float32Array(T*g*2),2),D=[];for(let k=0;k<g-1;k++)for(let C=0;C<T-1;C++){if(E===0&&C===1||E===1&&C===2)continue;let O=k*T+C,V=O+T;D.push(O,O+1,V,V,O+1,V+1)}S.setIndex(D),S.setAttribute("position",I),S.setAttribute("uv",N),E||(S.setAttribute("limit",d),S.setAttribute("normal",x));let F=Ln(lC,{defines:{PASS:E},side:Ft,transparent:!0,depthWrite:E===0,polygonOffset:E===0,polygonOffsetFactor:1,polygonOffsetUnits:1,forceSinglePass:!0,blending:E?Wn:Ls},E?i:{...i,...n},E?"rise=1.;":"rise=limit; st.y*=rise;",(E?"":"attribute float limit;")+"varying float rise;"),U=hn(t,S,F);U.layers.set(E?3:2),S.boundingSphere=r,I.setUsage(wr),N.setUsage(wr),U.renderOrder=E===0?4:5,a.push({g:S,pts:I,uv:N,o:U,columns:T,stride:D.length/(g-1),k:0})}function A(E,T,S,I,N,D){let F=a[0].k;function U(k,C,O,V){let W=a[k],Q=W.k++;W.pts.setXYZ(Q,E.x+I.x*C+N.x*V,E.y+I.y*C+N.y*V,E.z+I.z*C+N.z*V),W.uv.setXY(Q,T,O)}U(0,.002,0,0),U(0,S,1,0),U(0,S,2,-.036),U(0,S,2,.036),d.array.fill(S,F,F+4);for(let k=F;k<F+4;k++)x.setXYZ(k,N.x,N.y,N.z);for(let k of[0,S])U(1,k-.78,-1,0),U(1,k,0,0),U(1,k+.78,1,0);for(let k=-1;k<=1;k++)U(2,.025,k,k*D)}function b(E,T,S,I,N){E.updateRanges.length&&(S=m),E.clearUpdateRanges(),N&&S>m&&E.addUpdateRange(m*T,T),E.addUpdateRange(S*T,(I-S)*T),E.needsUpdate=!0}return(E,T,S)=>{i.owner.value=+(T===E),e&&S&&i.neon.value.copy(S);let I=E.trail,N=I.length;for(let Q of a)Q.o.visible=N>1,Q.k=0;if(N<2){v.length=m=0;return}i.focusPos.value.copy(E.p),i.heading.value.copy(E.f);let D=I[N-1];i.ripple.value=E.flare?E.flare.remaining:0,i.force.value=E.flare?.power||1,E.flare&&i.impactPoint.value.copy(E.flare.at),i.headD.value=D.d,i.tailD.value=I[0].d;let F=v.indexOf(I[0],m),U=F>=0&&F+N+h<=g,k=U&&F!==m;m=U?F:0;let C=U?Math.min(v.length-m,Math.max(0,N-p-1)):0;v.length=m+C,s.setFromPoints(I);let O=k&&C>0;function V(Q,re){for(let pe of a)pe.k=(m+Q)*pe.columns;let he=0;for(let pe=Q;pe<re;pe++){let j=I[pe],X=I[Math.max(0,pe-1)],ee=I[Math.min(N-1,pe+1)],ae=j.normal||f;M.subVectors(ee,X).cross(ae).normalize();let _e=y(E,j),ce=D.d-j.d;pe<N-p-1&&ce>=5&&(v[m+pe]=j);let be=j.normal||(j.cap??ft)<ft;if(pe>0&&pe>=N-p&&ce<5&&!be&&!X.normal&&(X.cap??ft)>=ft)for(let L=1;L<o;L++){let Ae=L/o,Ee=X.d+(j.d-X.d)*Ae;l.lerpVectors(X,j,Ae),c.lerpVectors(u,M,Ae).normalize(),A(l,Ee,m_(D.d-Ee),f,c,he+(_e-he)*Ae)}let Ye=be?Math.min(j.cap??ft,ft*Yn(ce)):m_(ce);A(j,j.d,Ye,ae,M,_e),u.copy(M),he=_e}}O&&V(0,1),V(C,N);let W=a[0].k/4;s.getBoundingSphere(r),r.radius+=ft+1,b(d,4,m+C,W,O),b(x,12,m+C,W,O);for(let Q of a)Q.g.setDrawRange(m*Q.stride,(W-m-1)*Q.stride),b(Q.pts,Q.columns*3,m+C,W,O),b(Q.uv,Q.columns*2,m+C,W,O)}}function x_(t,e,n,i,s,r){function a({x0:h,x1:g,z0:v,z1:m}){return[[h,v],[g,v],[g,m],[h,m]].map(([d,x])=>new Je(d,x))}let o=a(e),l=e.cuts.map(a),c=new Yt,u=Jl.triangulateShape(o,l),f=[...o,...l.flat()];c.setAttribute("position",new Pt(f.flatMap(h=>[h.x,0,h.y]),3)),c.setAttribute("uv",new Pt(f.flatMap(h=>[h.x,h.y]),2)),c.setAttribute("surface",new Pt(new Float32Array(f.length*3),3)),c.setIndex(u.flat()),c.computeVertexNormals();let p=hn(t,c,n);for(let[h,g]of l.entries()){let v=e.cuts[h].shaft?"#ff647c":"#ffaf39";for(let m=0;m<4;m++){let d=g[m],x=g[(m+1)%4],_=(y,M)=>new ie(y.x,M,y.y);if(i.quad(_(d,0),_(x,0),_(x,-1.15),_(d,-1.15),"#12233d"),s.box(_(d,-.88),_(x,-.88),.17,.16,"#55f9ff"),d.distanceTo(x)>35){s.box(_(d,.03),_(x,.03),.36,.06,v);let y=Math.floor(d.distanceTo(x)/5);for(let M=0;M<y;M++)s.box(_(d.clone().lerp(x,M/y),-.29),_(d.clone().lerp(x,(M+.62)/y),-.29),.25,.25,v)}}}for(let h=0;h<4;h++){let g=(m,d,x)=>{let[_,y]=ti(h,m,d);return new ie(_,x,y)},v={p:g(-42,-168,0),f:g(0,-1,0),r:g(1,0,0),u:new ie(0,1,0)};Br(t,v,w("\u98DE\u964D  /  ","DIVE  /  ")+"0"+(h+1),24,3,11,"#ff5773");for(let m of[-1,1])for(let d=0;d<4;d++){let x=-42+m*(31+d*6);for(let _ of[-1,1]){let y=-168+_*21;s.box(g(x,y,.055),g(x+m*3,y+_*4,.055),.48,.06,"#ff688a")}}for(let m of[120,392]){let d=m===120?"#ff8b38":"#4ee6ff",x=(y,M,A=0)=>g(y,-m+A,M),_=Math.round(m/12);for(let y=0;y<_;y++){let M=-m+2*m*y/_,A=M+2*m/_;i.box(x(M,-1.2),x(A,-1.2),6.6,1.9,"#122440"),i.box(x(M,-2.36),x(A,-2.36),4.8,.52,"#28435e");for(let b of[-1,1])s.box(x(M,-1.78,b*3.34),x(A,-1.78,b*3.34),.22,.21,d),s.box(x(M+1,-2.68,b*1.8),x(A-1,-2.68,b*1.8),.34,.1,d);for(let b=0;b<3;b++)s.box(x(M+b*1.2,-2.68,-1),x(M+b*1.2+.65,-2.68,1),.45,.1,"#d7faff")}}}for(let h=0;h<320;h++){let g=(v,m)=>{let d=Tt(sn*v/320);return new ie(d.x+d.dx*mt,m,d.z+d.dz*mt)};i.quad(g(h,r),g(h+1,r),g(h+1,0),g(h,0),"#0a142f");for(let v of[r+1.6,-2])s.box(g(h,v),g(h+1,v),.24,.2,"#ff9348");s.box(g(h,r+3),g(h,-4),.25,.42,h%4?"#225789":"#64fff3")}return p}var cC="#32eeff",fl="#e1ffff",uC="#ff814b",dl="#080f21",Wc="#2b4965",v0="if(wp.y>filmY)discard;",hC=`
 uniform sampler2D reflection;uniform vec2 size;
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
   float H=${St.toFixed(1)},C=${bt.toFixed(1)},S=${Un.toFixed(4)},s;
   if(abs(p.x)>H&&abs(p.y)>H){
     float a=atan(p.x-sign(p.x)*H,sign(p.y)*H-p.y);
     if(a<0.)a+=6.2831853;
     float q=floor(a/1.5707963);
     s=q*S+2.*H+(a-q*1.5707963)*C;
   }else if(abs(p.x)>abs(p.y))s=p.x>0.?S+H+p.y:3.*S+H-p.y;
   else s=p.y>0.?2.*S+H-p.x:H+p.x;
   return mod(s,${sn.toFixed(4)})*(3520./${sn.toFixed(4)});
 }
 void main(){
   ${v0}
   vec2 p=wp.xz;float dist=distance(wp,cameraPosition);
   vec3 view=normalize(cameraPosition-wp);
   float grain=noise(p*vec2(1.7,7.))-.5;
   float polish=noise(p*.51)-.5;
   float tile=hash(floor(p/12.))-.5;
   float fres=pow(max(0.,1.-abs(dot(view,normalize(vn)))),3.);
   vec3 col=vec3(.027,.045,.063)+vec3(.088,.143,.175)*(.53*fres+.065*grain+.08*polish+.065*tile);
   float tier=local.x;
   vec3 tone=mix(vec3(.39,.76,1.),vec3(.26,.9,.89),step(.5,tier));
   tone=mix(tone,vec3(.66,.65,1.),step(1.5,tier));
   if(tier>2.5)tone=tier<3.5?vec3(.75,1.,.42):vec3(1.,.52,.14);
   bool mirrored=abs(activeY-wp.y)<.06&&cutY< -500.;
   if(mirrored){
    vec2 uv=gl_FragCoord.xy/size;
    uv.y=1.-uv.y;
    uv+=vec2(polish,grain+polish)*(.0025+.001*fres);
    vec2 spread=vec2(.00037,.0018+.0016*fres)*(1.+fast*.41);
    vec3 env=texture2D(reflection,uv).rgb*.58+
       (texture2D(reflection,uv+spread).rgb+texture2D(reflection,uv-spread).rgb)*.21;
    col+=env*(.31+.29*fres+.04*tile+.05*grain);
   }
   if(!mirrored||fast>.5){
     // Broad reflected stadium light on ramps and on the fast renderer.
     col+=vec3(.085,.15,.19)*fres*(.48+.38*noise(p*.024));
     vec3 r=reflect(-view,normalize(vn));
     float lighting=exp(-abs(r.y-.27)*14.)*(.54+.46*cos(24.*atan(r.x,r.z)));
     col+=vec3(.048,.099,.14)*lighting;
   }
   // A narrow light below the join between black glass tiles. The second
   // image separates at oblique angles, like a line under a glass cover.
   vec2 underGlass=p-view.xz*.096;
   vec3 ice=mix(vec3(.55,.82,1.),tone,.23);
   float line=lattice(p,12.,.026), major=lattice(p,48.,.044);
   float recess=lattice(underGlass,12.,.031);
   float seam=lattice(p,6.,.011);
   col*=1.-.33*seam;
   col+=ice*(.5*line+.17*major+.095*recess+.07*lattice(p,12.,.13));
   col+=ice*.35*max(grid(p.x,24.,.042)*grid(p.y,24.,.29),grid(p.y,24.,.042)*grid(p.x,24.,.29));
   // Keep the large grid and deck outlines readable on the opening fly-in.
   float aerial=smoothstep(52.,160.,cameraPosition.y);
   if(aerial>0.)col+=ice*aerial*(.19*lattice(p,48.,.49)+.078*lattice(p,12.,.19));
   float u=st.x,z=st.y;
   float x=abs(u),edge=local.y-x;
   if(tier>.1){
    col+=tone*aerial*(.72*stroke(edge-1.,.94)+.045);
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
      vec3 mint=vec3(.34,.76,.9);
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
          col+=amber*(.51*stroke(route-9.,.12)+.13*exp(-route*.13));
          col+=cyan*.38*stroke(route,.23)*step(.48,fract((ax+az)/12.));
          col+=amber*.58*stroke(radius-62.,.52)*step(.33,fract(atan(p.y,p.x)*7.64));
        }
      }
      if(floors>1.5){
      float under=step(box,${Hs.toFixed(1)});
      col*=1.-.32*under;
      col+=violet*(.55*stroke(box-${Hs.toFixed(1)},.1)+.16*exp(-abs(box-${Hs.toFixed(1)})*.5));
      }
      if(floors>.5){
      float deck=step(${us.inner.toFixed(1)},box)*step(box,${us.outer.toFixed(1)});
      col*=1.-.26*deck;
      col+=mint*(.42*stroke(box-${us.outer.toFixed(1)},.1)+.42*stroke(box-${us.inner.toFixed(1)},.1));
      // Landing zones under the drop shafts, so riders below see where
      // attackers can fall through.
      if(floors>1.5){
      float zone=0.;
      for(int k=0;k<4;k++){
        vec2 l=k==0?p:k==1?vec2(p.y,-p.x):k==2?-p:vec2(-p.y,p.x);
        vec2 c=vec2(${((wn.x0+wn.x1)/2).toFixed(1)},${(-(wn.near+wn.far)/2).toFixed(1)});
        vec2 hs=vec2(${((wn.x1-wn.x0)/2).toFixed(1)},${((wn.far-wn.near)/2).toFixed(1)});
        vec2 d=abs(l-c)-hs;
        zone=max(zone,1.-smoothstep(0.,1.,length(max(d,0.))+min(max(d.x,d.y),0.)+.5));
        col+=lime*(.6*stroke(max(d.x,d.y),.12)+.2*stroke(max(d.x,d.y)+3.,.06));
      }
      float core=box-${da.toFixed(1)};
      zone=max(zone,step(core,0.));
      col+=lime*(.6*stroke(core,.12)+.2*stroke(core+3.,.06));
      col+=lime*zone*(.05+.08*grid(box+lo-time*4.,8.,.6));
      }else{
        float laneMark=abs(box-243.);
        col+=vec3(.98,.48,.06)*(.33*stroke(laneMark-32.,.14)+.15*grid(laneMark,16.,.08));
      }
      // Diagonal guides through the corners under the ring, towards the court.
      float diag=abs(ax-az)*.70710678;
      col+=lime*deck*step(${us.inner.toFixed(1)},lo)*(.45*grid((ax+az)*.70710678-time*6.,14.,.5)*step(diag,14.)+.35*stroke(diag-15.,.07));
      }else if(floors>-.5){
        // Polar Night has no overhead geometry. Use radial distance
        // markers and eight spokes in place of landing outlines.
        float spoke=min(min(ax,az),abs(ax-az)*.7071);
        col+=ice*(.43*grid(radius,80.,.075)+.23*stroke(spoke-3.,.06));
        col+=mint*.34*stroke(spoke-5.,.16)*step(.4,fract(radius/12.));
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
 }`;function y0(t,e=0){let n=Xn.get(e),i={value:null},s={value:new Je},r={value:0},a={value:0},o=Ln(hC,{side:Ft},{floors:{value:n?.base<0?-1:n?.top??0},reflection:i,size:s,activeY:a,fast:r,rim:{value:new ie(St,bt,e?mt:0)}},"local=surface;","attribute vec3 surface;varying vec3 local;"),l=o.clone();l.uniforms={...o.uniforms,veil:{value:1}},o.uniforms.veil={value:0},Object.assign(l,{transparent:!0,depthWrite:!1,forceSinglePass:!0});let c=new Ot,u=new Ot,f=new fn;t.add(f);let p;for(let m of e?n.depths:Fn){let M=function(D,F,U=0){if(m.road)return m.point(D,F,U);let k=m.x0+(d?F:D+x),C=m.z0+(d?D+x:F);return new ie(k,m.height(k,C)+U,C)};if(m.cuts){p=x_(t,m,o,c,u,n.base);continue}let d=m.axis==="x"||!m.axis&&(m.code==="LINK"||m.code==="CROWN"),x=(d?m.z1-m.z0:m.x1-m.x0)/2,_=d?m.x1-m.x0:m.z1-m.z0;m.road&&(x=Cn,_=m.b-m.a);let y=m.road?Math.ceil(_/(m.axis?2:6)):m.axis?Math.ceil(_):Math.ceil(_/6),A=m.road?3:m.code==="SUB"||m.code==="SINK"?4:Math.max(m.h,m.end)/(e?ei:13),b=A===3?"#bdff62":A===4?"#ff8b38":A===2?"#c298ff":"#25f6d8",E=[],T=[],S=[],I=[];for(let D=0;D<=y;D++){let F=_*D/y;for(let V of[-1,1])E.push(...M(x*V,F).toArray()),T.push(x*V,F),S.push(A,x,Math.sign(m.end-m.h));if(!D)continue;let U=D*2;if(I.push(U-2,U-1,U,U,U-1,U+1),A<=0&&!m.solid)continue;let k=_*(D-1)/y,C=e&&!m.road&&A>0,O=V=>A>0&&A<=3&&m.height(M(0,V).x,M(0,V).z)<(n?.base??0)+3.47?-3.5:-.72;for(let V of[-1,1]){let W=(Q,re,he=0)=>M((x+he)*V,Q,re);c.quad(W(k,0),W(F,0),W(F,O(F)),W(k,O(k)),dl),c.quad(W(k,-.69),W(F,-.69),W(F,-1.03,-1),W(k,-1.03,-1),Wc),u.quad(W(k,-.055,.02),W(F,-.055,.02),W(F,-.21,.02),W(k,-.21,.02),b),u.quad(W(k,-.56,.02),W(F,-.56,.02),W(F,-.62,.02),W(k,-.62,.02),fl),D%2===0&&c.box(W(k,-.34,.04),W((k+F)*.5,-.34,.04),.19,.13,Wc),m.axis&&O(F)<-2&&u.box(W(k,-1,.056),W(F,-1,.056),.18,.18,uC)}if(!C){c.quad(M(-x,k,-.75),M(x,k,-.75),M(x,F,-.75),M(-x,F,-.75),dl);for(let V of[-.72,.72]){let W=x*V;c.box(M(W,k,-.81),M(W,F,-.81),.84,.39,Wc),u.box(M(W,k,-1.025),M(W,F,-1.025),.24,.048,b)}D%(m.axis?6:1)===0&&c.box(M(1-x,F,-1.04),M(x-1,F,-1.04),.43,.2,dl)}}if(!m.road&&!m.axis&&A>0)for(let D of[0,_]){let F=D?1:-1,U=(k,C,O=0)=>M(k,D+F*O,C);c.quad(U(-x,0),U(x,0),U(x,-.72),U(-x,-.72),dl),c.quad(U(-x,-.69),U(x,-.69),U(x,-1.03,-1),U(-x,-1.03,-1),Wc),u.quad(U(-x,-.055,.02),U(x,-.055,.02),U(x,-.21,.02),U(-x,-.21,.02),b),u.quad(U(-x,-.56,.02),U(x,-.56,.02),U(x,-.62,.02),U(-x,-.62,.02),fl)}let N=new Yt;for(let[D,F,U]of[["position",E,3],["uv",T,2],["surface",S,3]])N.setAttribute(D,new Pt(F,U));N.setIndex(I),N.computeVertexNormals(),hn(f,N,e&&!m.road&&A>0?l:o)}if(e)for(let m of n.skyways){let d=m.heightAt(0)<m.heightAt(m.span)?1:-1;for(let x of[-1,1]){let _=x===1?0:m.span,y=m.heightAt(_),M=(E,T,S)=>m.point(_+x*E,T,y+S),A=new ie(m.dx*x,0,m.dz*x),b=new ie(-A.z,0,A.x);for(let E of[-1,1])u.box(M(-2,E*17.4,0),M(-2,E*17.4,6),.3,.3,"#baff43"),u.box(M(-2,E*17.4,6),M(-2,E*11,6),.26,.26,fl);if(x!==d){n.base<0&&Br(t,{p:M(-3,0,0),f:A,r:b,u:new ie(0,1,0)},w("\u5730\u4E0B  /  ","DOWN  /  ")+String(m.id).padStart(2,"0"),26,3.15,9,"#ffb545");continue}Br(t,{p:M(-3,0,0),f:A,r:b,u:new ie(0,1,0)},m.sign,26,3.15,10.8,"#bcff58");for(let E of[-1,1])for(let T=0;T<6;T++){let S=-6-T*5;u.box(M(S,E*16,.04),M(S-2,E*16,.04),.26,.04,"#baff43")}for(let E=0;E<5;E++){let T=-6-E*7;for(let S of[-1,1])u.box(M(T,0,.045),M(T-2,S*3,.045),.52,.045,"#c1ff63")}}}let h=new fn,g=new Ot,v=new Ot;t.add(h);for(let m=0;m<4;m++){let d=m*bi/4,x=(_,y,M)=>new ie(_*Math.cos(d)-M*Math.sin(d),y,_*Math.sin(d)+M*Math.cos(d));for(let _ of[-1,1]){let y=(M,A,b)=>x(M*_,A,b+(e?at-156:0));for(let M=0;M<4;M++){let A=54+M*26,b=45+24*Math.sin(M*1.1);c.box(y(A,-4,184),y(A-15,b,167),4.8,6,dl),u.box(y(A,.1,180),y(A-15,b,163),.66,.44,m%2?cC:"#b386ff");for(let E=0;E<3;E++)u.box(y(A-16,b-E*1.23,163),y(A-14,b-E*1.23,163),.3,.52,fl)}}for(let _=0;_<90;_++){let A=function(S,I,N){return new ie(I*Math.cos(S),N,I*Math.sin(S))},y=_*bi/90,M=y+bi/90,b=86+m*12,E=76+7*m,T=e===2?"#ff9c4a":e===1?"#75edeb":"#74bfff";g.box(A(y,b,E),A(M,b,E),5.4,2.4,dl),v.box(A(y,b,E-1.27),A(M,b,E-1.27),1.4,.38,m%2?T:fl),_%5!==0&&v.box(A(y,b+2.76,E),A(M,b+2.76,E),.25,1.1,T),_%5===0&&m<3&&(g.box(A(y,b,E),A(y,b+12,E+7),3.2,1.1,Wc),v.box(A(y,b,E-.72),A(y,b+12,E+6.28),.66,.32,fl))}}return g.build(h),v.build(h,`
    float spin=atan(wp.x,wp.z)*6.+time*.91;
    float pulse=smoothstep(.35,1.,cos(spin));
    gl_FragColor=vec4(mist(vCol*(.72+.65*pulse)),1.);`),c.build(t,v0+"gl_FragColor=vec4(mist(vCol),1.);"),u.build(t,v0+"gl_FragColor=vec4(mist(vCol*1.23),1.);"),{rt:i,res:s,active:a,fast:r,roof:p,crown:h,cutY:d0,arena:!0,height:0}}function v_(){let t=new ie,e=new ie,n,i,s,r;function a(o){let l=o.focus||o.me,c=o.time-i,u=n!==l||c<0||c>.25;r=u?l.speed:Vs(r,l.speed,9,c);let f=$(o.classic?(r-33)/9:(r-45)/12,0,1),p=f*f*(3-2*f);if(u)t.copy(l.f),e.copy(l.u),s=p;else if(c>0){let h=$((l.speed-36)/21,0,1),g=$((1-t.dot(l.f))*14,0,1);t.lerp(l.f,1-Math.exp(-c*(12+6*h+12*g))).normalize();let v=t.dot(l.f);v<Math.cos(.28)&&(t.addScaledVector(l.f,-v).setLength(Math.sin(.28)),t.addScaledVector(l.f,Math.cos(.28)).normalize()),e.lerp(l.u,1-Math.exp(-c*(7+4*h))).normalize(),s=Vs(s,p,6,c)}return n=l,i=o.time,s}return{forward:t,up:e,track:a,get speed(){return r}}}function y_(t,e){let n=(N=!0)=>new wi(1,1,{depthBuffer:N}),i=new ta,s=new xo(-1,1,1,-1,0,1),r=n(),a=n(),o=n(!1),l=n(!1),c=n(!1),u=n(!1),f=n();r.depthTexture=new ia(1,1,ls);let p={background:{value:null},zMap:{value:null},pixel:{value:new Je},refractGlass:{value:0},fineRays:{value:!1},projection:{value:new qt}},h=new nn(new ci(2,2));h.frustumCulled=!1,i.add(h);let g=N=>new Mn({vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",depthTest:!1,depthWrite:!1,uniforms:{src:{value:r.texture},glow:{value:o.texture},halo:{value:u.texture},arena:{value:0},delta:{value:new Je},boost:{value:0},hit:{value:0}},fragmentShader:"varying vec2 v;uniform sampler2D src,glow,halo;uniform vec2 delta;uniform float boost,hit,arena; void main(){"+N+"}"}),v=new Mn({uniforms:p,depthFunc:vo,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
      varying vec2 v;
      uniform sampler2D background;
      uniform highp sampler2D zMap;
      void main(){
        gl_FragColor=texture2D(background,v);
        gl_FragDepth=texture2D(zMap,v).x;
      }`}),m=new nn(h.geometry,v);m.layers.set(4),m.renderOrder=-100,m.frustumCulled=!1,e.add(m);let d=g(`
 vec3 c=vec3(0.);
 for(int i=0;i<4;i++){vec2 p=v+(vec2(float(i/2),float(i%2))-.5)*delta*1.6;
 vec3 k=texture2D(src,p).rgb;c+=k*smoothstep(.72-.22*arena,1.,max(max(k.x,k.y),k.z))*.25;}
 gl_FragColor=vec4(c,1.);`),x=g(`
 vec3 c=texture2D(src,v).rgb*.2;
 for(int i=1;i<=4;i++){float d=float(i)*1.6; c+=(texture2D(src,v+delta*d).rgb+texture2D(src,v-delta*d).rgb)*(.2-.04*float(i));}
 gl_FragColor=vec4(c,1.);`),_=g(`
 vec2 p=v-.5;float r=dot(p,p);vec2 d=p*r*(.007-.004*arena+.009*boost);
 vec3 c=texture2D(src,v).rgb;
 c.r=texture2D(src,v+d).r;c.b=texture2D(src,v-d).b;
 // Auto resolves high-contrast edges along their local tangent.
 if(delta.x>0.){
   vec3 luma=vec3(.25,.625,.125);
   vec2 inv=delta*.81;
   float x=dot(c,luma);
   float a=dot(texture2D(src,v-inv).rgb,luma);
   float b=dot(texture2D(src,v+vec2(inv.x,-inv.y)).rgb,luma);
   float e=dot(texture2D(src,v+vec2(-inv.x,inv.y)).rgb,luma);
   float f=dot(texture2D(src,v+inv).rgb,luma);
   float hi=max(x,max(max(a,b),max(e,f)));
   float lo=min(x,min(min(a,b),min(e,f)));
   if(hi-lo>max(.058,.132*hi)){
     vec2 dir=vec2(e+f-a-b,a+e-b-f);
     float cutoff=max((a+b+e+f)*.03125,.0078);
     dir=delta*clamp(dir/(min(abs(dir.x),abs(dir.y))+cutoff),vec2(-5.),vec2(5.));
     vec3 inner=.5*(texture2D(src,v-dir*.167).rgb+texture2D(src,v+dir*.167).rgb);
     vec3 broad=.5*inner+.25*(texture2D(src,v-dir*.5).rgb+texture2D(src,v+dir*.5).rgb);
     float l=dot(broad,luma);
     // Keep the small, bright filaments of wheels and distant lights intact.
     float isolated=smoothstep(.22,.62,abs(x-(a+b+e+f)*.25)/(hi-lo));
     c=mix(c,(l<lo||l>hi)?inner:broad,.94-.49*isolated);
   }
 }
 if(boost>.02){
 vec3 b=vec3(0.);
 for(int i=0;i<5;i++)b+=texture2D(src,v-p*r*.019*float(i)).rgb;
 c=mix(c,b*.2,boost*smoothstep(.035,.22,r));
 // A soft peripheral lift preserves the unbroken surface of a nearby wall.
 c+=vec3(.038,.072,.098)*smoothstep(.18,.48,r)*boost;
 }
 vec3 glowC=texture2D(glow,v).rgb;
 vec3 haloC=texture2D(halo,v).rgb;
 c+=mix(glowC*.54*(1.-c*.44),(glowC*.57+haloC*.62)*(1.-c*.84),arena);
 c=(c-.4)*1.07+.395;
 c*=1.-r*.67;
 c+=vec3(1.,.092,.014)*r*hit*2.3;
 c+=(.026-.011*arena)*(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5);
 gl_FragColor=vec4(c,1.);`);function y(N,D,F,U,k){h.material=N,N.uniforms.src.value=F.texture,N.uniforms.delta.value.set(U,k),t.setRenderTarget(D),t.render(i,s)}let M=!1;function A(N,D,F,U){t.setSize(N,D,!1),M=U,p.fineRays.value=F>0;let k=Math.min(2,F);r.samples!==F&&r.dispose(),a.samples!==k&&a.dispose(),r.samples=F,a.samples=k,r.setSize(N,D),a.setSize(N,D),p.pixel.value.set(1/N,1/D);let C=F>=4?.67:M?.5:.36;f.setSize(Math.ceil(N*C),Math.ceil(D*C)),o.setSize(Math.ceil(N/3),Math.ceil(D/3)),l.setSize(o.width,o.height),c.setSize(Math.ceil(N/9),Math.ceil(D/9)),u.setSize(c.width,c.height)}let b=new _n,E=new q,T=new q;function S(N,D){let{width:F,height:U}=f;b.updateMatrixWorld();let k=b.matrixWorld.elements,C=b.projectionMatrix.elements,O=0;if(N.arena&&D.position.y>N.height+1&&!b.view?.enabled&&k[5]>.2){let V=.5+.5*(k[9]-Math.abs(k[1]/C[0]))*C[5]/k[5];O=Math.max(0,Math.floor((Math.min(1,V)-.019)*U)-2)}f.scissorTest=O>0,f.scissor.set(0,O,F,U-O)}function I(N,D,F,U,k,C){D&&(b.copy(N),b.layers.set(2),D.fast?.value||(b.layers.enable(0),b.layers.enable(3)),b.view&&(b.view.offsetY*=-1),b.updateProjectionMatrix(),b.position.y=(D.height||0)*2-b.position.y,b.up.set(-N.up.x,N.up.y,-N.up.z),N.getWorldDirection(E),E.y*=-1,b.lookAt(T.copy(b.position).add(E)),S(D,N),D.rt.value=null,D.arena?D.cutY.value=D.height+.015:D.obj.visible=!1,t.setRenderTarget(f),t.render(e,b),D.arena?D.cutY.value=-2e3:D.obj.visible=!0,D.rt.value=f.texture,D.res.value.set(r.width,r.height)),t.setRenderTarget(r);let O=N.layers.mask,V=C&&M&&N.position.y<120;V&&N.layers.set(0);try{if(t.render(e,N),V){p.background.value=r.texture,p.zMap.value=r.depthTexture,t.setRenderTarget(a);let re=N.projectionMatrix.elements;p.projection.value.set(re[0],re[5],re[10],re[14]),p.refractGlass.value=1,N.layers.mask=O,N.layers.disable(0),N.layers.enable(4),t.render(e,N)}}finally{N.layers.mask=O,p.refractGlass.value=0,p.background.value=p.zMap.value=null}let W=V?a:r;d.uniforms.arena.value=_.uniforms.arena.value=+k,y(d,o,W,1/r.width,1/r.height),y(x,l,o,1/o.width,0),y(x,o,l,0,1/o.height),k&&(y(x,c,o,1.65/c.width,0),y(x,u,c,0,.84/c.height)),_.uniforms.boost.value=F,_.uniforms.hit.value=U;let Q=M&&!r.samples;y(_,null,W,Q?1/r.width:0,Q?1/r.height:0)}return{resize:A,draw:I,optics:p}}function fC(t){let e=new Yt,n=new Xt(new Float32Array(144),3),i=[],s=[];for(let l=0;l<24;l++){i.push(l/23,0,l/23,1);let c=l*2;l&&s.push(c-2,c-1,c,c,c-1,c+1)}e.setAttribute("position",n.setUsage(wr)),e.setAttribute("uv",new Pt(i,2)),e.setIndex(s);let r=Ln(`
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
    }`,{side:Ft,transparent:!0,depthWrite:!1,blending:Wn,forceSinglePass:!0},{intensity:{value:0},streak:{value:0},accent:{value:si("#ffffff")},ink:{value:new tt}}),a=hn(t,e,r);a.frustumCulled=!1;let o=new ie;return(l,c,u)=>{if(a.visible=l.speed>6&&l.alive,!a.visible)return;r.uniforms.intensity.value=c,r.uniforms.streak.value=u?.tier??0,u&&r.uniforms.accent.value.set(u.color).convertLinearToSRGB(),r.uniforms.ink.value.copy(hl(l));let f=Math.cos(l.lean),p=Math.sin(l.lean);for(let h=0;h<24;h++){let g=h/23,v=g*(4.75+c*2.35);for(let m=0;m<2;m++){let d=(m*2-1)*(.49+.19*g+c*.19);o.copy(l.p).addScaledVector(l.r,d*f+1.49*p-l.turn*v*v*.016).addScaledVector(l.u,1.49*f-d*p-.11*v).addScaledVector(l.f,-1.84-v),n.setXYZ(h*2+m,o.x,o.y,o.z)}}n.needsUpdate=!0}}function __(t){let e=new $h({canvas:t,antialias:!1,powerPreference:"high-performance",alpha:!1}),n=new ta,i=new _n(54,1,.082,2300),s=y_(e,n);n.matrixWorldAutoUpdate=!1;function r(){let L=new fn;return n.add(L),L}let a=r(),o=r(),l=r(),c=n_(n),u=a_(a),f=x0(a,0);s_(a);let p=new fn;l.add(p);let h=d_(p);p.traverse(L=>L.layers.set(1)),i.layers.enable(1),i.layers.enable(2),i.layers.enable(3);let g=new fn,v=new fn;o.add(g,v),r_(g),h_(g);let m=c_(v),d=y0(g),x=new Map;function _(L){if(!x.has(L)){let Ae=new fn;v.add(Ae),x.set(L,{group:Ae,levels:y0(Ae,L)})}for(let[Ae,Ee]of x)Ee.group.visible=Ae===L;return x.get(L).levels}let y=fC(l),M=Ci.map((L,Ae)=>({...x0(l,Ae),trail:g_(l,Ae,s.optics)})),A=[4,0,1,2,4];n.onBeforeRender=(L,Ae,Ee)=>{if(!(!l.visible||!Ee.layers.isEnabled(0))){for(let{group:Re,body:Me}of M)if(Re.visible){let ot=Me.userData.detail;Me.userData.lod(Ee===i?ot:A[ot])}}};let b=new fn;l.add(b);let E=p_(b);b.traverse(L=>L.layers.set(3));let T=E.burst,S=new ie,I=0,N,D=v_(),{forward:F,up:U,track:k}=D,C=new Nt,O=new ie,V=0,W=0,Q=0,re=1,he=0,pe=matchMedia("(pointer: coarse)"),j=!1,X=!1,ee=-1/0,ae=new tt,_e=0,ce=1;function be(){ee=-1/0;let L=pe.matches,Ae=L&&j&&!X&&he!==2,Ee=L?[76e4,43e4,25e5]:[15e5,87e4,25e5],Re=j?Ae?1024:1920:Math.max(1,innerWidth),Me=j?Ae?576:1080:Math.max(1,innerHeight),ot=j?1:Math.min(1.5,devicePixelRatio,Math.sqrt(Ee[he]/(Re*Me)))*(he===0?re:1),we=j?Ae?0:2:he===2?4:0,Ie=we>0||!L&&he===0&&re>=.85;s.resize(Math.max(1,Math.floor(Re*ot)),Math.max(1,Math.floor(Me*ot)),we,Ie),i.aspect=Re/Me,i.updateProjectionMatrix()}be(),addEventListener("resize",be);function Ye(L,Ae,Ee,Re,Me){if(!L&&!j){let Ve=f.body.material.uniforms.livery.value;if(Re>=ee&&Re-ee<1/30-.001&&ae.equals(Ve))return i;ae.copy(Ve),ee=Re}else ee=-1/0;let ot=!L,we=!ot,Ie=L?.district?_(L.district):d,ut=j&&!!Me||!!(Me&&L?.program?.cutaway);if(p0.value=ut&&L?L.focus.y+6.5:2e3,Ie.roof&&(Ie.roof.visible=!((L.overview||ut)&&L.focus.y<-2)),Ie.crown.visible=!ut&&!L?.overview,g.visible=!L?.district,v.visible=!!L?.district,a.visible=ot,o.visible=!ot&&we,l.visible=!ot,m0.value=Re,f0.value=we?1:0,ot){let Ve=Q+Math.sin(Re*.23)*.091;f.group.rotation.y=Ve;let P=i.aspect<=7/6;i.fov=P?44:32;let R=Math.max(.18,ce-_e),K=P?Math.max(6,5.24/i.aspect,3.2/R):Math.max(5.85,11.27/i.aspect,4.55/R);i.position.set(-.83*K,1.83+.146*Math.sin(Re*.36),.558*K),i.up.set(0,1,0),i.lookAt(0,1.07,0),i.setViewOffset(innerWidth,innerHeight,P?innerWidth*.033:-innerWidth*.146,innerHeight*(.5-(_e+ce)/2+(P?0:.022)),innerWidth,innerHeight),od.value.set(0,0,0),V=0,ld.value=0}else{i.clearViewOffset();let Ve=!L.overview&&Ee===3,P=L.focus||L.me;od.value.copy(P.p),ld.value=+P.braking,V=k(L),y(P,V,P===L.me&&!L.archived&&!L.classic?Vc(P,L.time):null),h(L),P.alive||(P.impact=Math.max(0,P.impact-Ae*1.6)),W=Math.max(W-Ae*3,P.impact*.63,0),M.forEach(({group:J,body:Se,shadow:de,trail:De,lights:Fe},me)=>{let oe=L.bikes[me];if(!oe){J.visible=!1,De({trail:[]});return}let Ge=hl(oe);me&&Se.material.uniforms.livery.value.copy(Ge),oe.fall&&(oe.fall.elapsed=(oe.fall.elapsed||0)+Ae);let Ue=!!oe.fall&&oe.fall.elapsed<.68;if(J.visible=(oe.alive||Ue)&&!(Ve&&P===oe&&!L.intro)&&oe.p.distanceToSquared(P.p)<(L.district?805:380)**2,J.visible){J.position.copy(oe.p);let Ce=oe.p.distanceToSquared(P.p),lt=he===1||he===0&&re<.85,G=Ce<1?he===2?3:lt&&!j?1:2:Ce<484?1:Ce>90**2&&!j&&he!==2?4:0;Se.userData.detail=G,J.quaternion.setFromRotationMatrix(C.makeBasis(oe.r,oe.u,O.copy(oe.f).negate())),Se.material.uniforms.distanceRolled.value=oe.roll;let{spill:xe,source:Te}=Se.material.uniforms;if(oe.shine?.owner){let ke=oe.shine.owner.i;Te.value.copy(oe.shine.at),xe.value.copy(hl(L.bikes[ke])).multiplyScalar(1.13-oe.shine.d*.25)}else xe.value.setRGB(0,0,0);if(Se.position.y=.095*(1-Math.cos(oe.lean))-(oe.landing||0)*.05,Se.rotation.z=-oe.lean-(oe.sway||0),Se.rotation.y=0,me&&(Se.material.uniforms.brake.value=+!!oe.braking),Se.rotation.x=$(oe.vh*.016,-.19,.22),de.position.y=.045-oe.h,de.visible=!oe.air&&!oe.bank,Ue){let ke=oe.fall.elapsed,ge=$(ke/.28,0,1),le=ge*1.52+.21*Math.sin(19*ke)*Math.exp(-ke*3);J.position.addScaledVector(oe.f,Math.min(oe.speed,37)*(1-Math.exp(-4.2*ke))*.16),Se.position.y=.48*ge+Math.abs(Math.sin(ke*18))*.17,Se.rotation.z=-oe.fall.side*le,Se.rotation.y=oe.fall.side*ke*1.48,Se.rotation.x=.1*Math.sin(ke*13)}for(let ke of Fe)ke.scale.set(oe.braking?3:1.6,oe.boost?1.35:.69,1)}De(oe,P,Ge)}),v.visible&&m(L),E.draw(Ae);let R=$(D.speed/(L.classic?35:53),0,1),K=Ve?-.68:Ee===2?11.2:Ee?5.15:7.32+R*.54,se=Ve?1.68:Ee===2?9.5:Ee?2.08:4.25,fe=P.f;if(i.position.copy(P.p).addScaledVector(F,-K).addScaledVector(U,se),we){L.district||(i.position.x=$(i.position.x,-155.7,155.7),i.position.z=$(i.position.z,-155.7,155.7));let J=P.air?Jt(P,P.x,P.z,P.y+.02):P.deck;Ie.height=J.height(P.x,P.z),Ie.fast.value=+(he===1||he===0&&re<.85),Ie.active.value=J.axis||P.bank||L.intro>.01||he===0&&re<.63?-100:Ie.height;for(let Se of L.district?L.layout.depths:Fn){if(!Se.contains(i.position.x,i.position.z))continue;let de=Se.height(i.position.x,i.position.z);de>P.y+2.6&&de<i.position.y+1.6&&Se!==P.deck&&(i.position.y=Math.max(P.y+1.5,de-1.6))}i.position.y-=.32*P.landing;for(let Se=1;Se<=16;Se++){let de=Se/16,De=P.x+(i.position.x-P.x)*de,Fe=P.z+(i.position.z-P.z)*de,me=!1;for(let oe of L.district?L.layout.depths:Fn){if(oe===P.deck&&!P.air||!oe.contains(De,Fe))continue;let Ge=oe.height(De,Fe);if(!(Ge<=P.y+1.6)&&Ge<P.y+1.4+(i.position.y-P.y-1.4)*de+1.05){let Ue=Math.max(.12,(Se-1)/16);i.position.x=P.x+Ue*(i.position.x-P.x),i.position.z=P.z+Ue*(i.position.z-P.z),i.position.y=Math.max(P.y+1.55,Math.min(i.position.y,Ge-1.24)),me=!0;break}}if(me)break}}if(P.bank||P.air&&P.releaseTilt){let J=new ie(P.u.x,0,P.u.z);i.position.addScaledVector(J,Ve?.25:Ee===2?0:Ee?-.1:-.55),i.position.y+=J.length()*(Ve?.18:Ee?1.38:1.75)}if(i.position.y+=(Math.random()-.5)*.1*W,we&&L.district){let J=L.layout?.base??0;P.y>=J&&(i.position.y=Math.max(J+.85,i.position.y)),Ux(i.position,Ro(i.position.y)+.65)}if(i.up.copy(U).lerp(new ie(0,1,0),P.bank?.54:.55).addScaledVector(P.r,P.lean*(Ve?.14:.073)+(P.sway||0)*.24).normalize(),O.copy(P.p).addScaledVector(F,2).addScaledVector(fe,4).addScaledVector(U,.36),Ee===2&&O.addScaledVector(F,3.8*$(i.aspect,.55,1)*U.y*U.y),Ve&&O.copy(i.position).addScaledVector(fe,25).addScaledVector(P.r,P.turn*2.7).addScaledVector(U,-1.34),P.bank){let J=P.bank,Se=Ve?25:12,de=Tt(J.s+J.dir*Se),De=(1-J.dx*de.dx-J.dz*de.dz)*bt;O.addScaledVector(new ie(J.dx,0,J.dz),De)}if(i.lookAt(O),we&&L.intro>0){let J=L.intro*L.intro*(3-2*L.intro);i.position.lerp(L.district?new ie(330,300,420):new ie(116,102,171),J),i.up.lerp(new ie(0,1,0),J),O.lerp(new ie(0,12,0),J),i.lookAt(O)}i.fov=(Ve?73:Ee===2?63:Ee?61:56)+R*9+V*7+(i.aspect<1?9:0)}if(L?.overview){let Ve=L.focus,P=Ve.x,R=Ve.x,K=Ve.z,se=Ve.z;for(let de of L.bikes)!de.alive||de.p.distanceToSquared(Ve.p)>400*400||(P=Math.min(P,de.x),R=Math.max(R,de.x),K=Math.min(K,de.z),se=Math.max(se,de.z));let fe=new ie((P+R)/2,Math.max(0,Ve.y*.4),(K+se)/2),J=$(Math.max((R-P+46)/i.aspect,se-K+44)*.98,59,Math.min(1540,620/Math.min(1,i.aspect))),Se=I&&N===Ve?1-Math.exp(-Ae*4.8):1;N=Ve,S.lerp(fe,Se),I+=(J-I)*Se,L.eyeHeight=I,i.position.copy(S),i.position.y+=I,i.position.z+=I*.41,i.up.set(0,1,0),i.lookAt(S),i.fov=65,Ie.active.value=-100}else I=0;return Me&&Me(i),i.updateProjectionMatrix(),c.position.copy(i.position),n.updateMatrixWorld(),s.draw(i,ot?u:Ie.active.value>-90?Ie:null,V,L?.focus.impact||0,we,we&&L.bikes.some(Ve=>Ve.trail.length>1)),i}return{render:Ye,frameGarage(L,Ae){(_e!==L||ce!==Ae)&&(ee=-1/0),_e=L,ce=Ae},film(L,Ae=!1){j=L,X=Ae,be()},track:k,explode:T,reset(){I=0,N=null,E.reset(),W=V=0},orbit(L){ee=-1/0,Q+=L},grade(L){he=L,re=1,be()},quality(L){he||(re=L,be())}}}var ue=t=>document.getElementById(t),it=(t,e)=>{ue(t).textContent!==String(e)&&(ue(t).textContent=e)};ue("bootStatus")||N0();var Fi;try{Fi=__(ue("world"))}catch(t){throw it("loading",w("\u8BF7\u4F7F\u7528\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\u5E76\u5F00\u542F\u786C\u4EF6\u52A0\u901F","Enable hardware acceleration in a WebGL 2 browser.")),t}var st="home",B=null,Ha=2,Hr=!1,Fa=0,gl=0,Oi=0,Xc=0,T_="",hd="",Kc="",Jc=0,Va=[],dC=ue("map").getContext("2d"),ts=["#ff521e","#70ffbc","#ffca32","#efeaff"],pC=w("\u5149\u5899\u6301\u7EED 7 \u79D2\uFF0C\u53CB\u519B\u4E5F\u4F1A\u53D7\u4F24\u3002\u9EC4\u7EFF\u8272\u5761\u9053\u8FDE\u901A\u4E09\u5C42\uFF0C\u5728\u8FB9\u6CBF\u6216\u6D1E\u53E3\u817E\u8DC3\u53EF\u98DE\u964D\u622A\u51FB\u3002\u6253\u5F00\u5730\u56FE\uFF08Z\uFF09\u6216\u4FEF\u89C6\uFF08X\uFF09\u81EA\u52A8\u9A7E\u9A76\uFF0C\u5173\u95ED\u5373\u63A5\u7BA1\u3002","Light walls last 7 seconds and can hit teammates. Use green ramps to change levels or jump near an edge to dive. Map (Z) and overhead view (X) engage autopilot until you close them."),A_=matchMedia("(pointer: coarse) and (hover: none)"),E_=matchMedia("(any-pointer: fine)"),qc=()=>document.documentElement.dataset.input==="touch";function fd(t){let e=document.documentElement,n=t?"touch":"keyboard";e.dataset.input!==n&&(e.dataset.input&&Qc(),e.dataset.input=n)}function b_(){fd(A_.matches&&!E_.matches)}b_();var mC=new ResizeObserver(()=>{if(ue("home").hidden)return;let{top:t,bottom:e}=ue("garage").getBoundingClientRect();Fi.frameGarage(t/innerHeight,e/innerHeight)});for(let t of["home","garage"])mC.observe(ue(t));!document.documentElement.requestFullscreen&&!document.documentElement.webkitRequestFullscreen&&(ue("full").hidden=!0);function Wr(t){let e=Math.floor(t*100+1e-7),n=i=>String(i).padStart(2,"0");return n(Math.floor(e/6e3))+":"+n(Math.floor(e/100)%60)+"."+n(e%100)}function Qi(){r0(),ed(Hr)}var gC=n1(ue("airHUD")),ar=V1(Wr,()=>_l(!1),A0),yl=T1(Fi,Wr,()=>Hr),C_=Iy();function xC(){if(st!=="result"||!xi?.audit)return;let{audit:t,reel:e}=xi,n={restore:(i,s)=>(s.alternate??e).restore(i)};C_.open(B,t,e,(i,s)=>yl.open(B,n,i,ts[Oi],null,s))}var rr=[];function R_(){if(st!=="home")return;Qi();let t=ll[Rt],e=n=>h0(t,n);yl.open(e(),{restore:e},t.clips,ts[Oi],()=>es(t,!0))}function I_(){st==="result"&&rr.length&&(Qi(),yl.open(B,xi.reel,rr,ts[Oi]))}var xi,Jn=!1;function S0(){Ts||st!=="ride"||B.crashView||ar.visible()||(!At&&B.me.alive&&(B.overview=!1),_l(!0),ar.open(B,xi,!0,ts[Oi]))}var $c=U0(document.querySelectorAll("[data-key]"),()=>["start","ride"].includes(st)&&!At&&B.me.alive&&!B.mapPilot,()=>st==="ride"&&!B.classic,ue("steer")),Qc=$c.clear;function _l(t){Qc(),F1(B,At,t),ue("hud").classList.toggle("piloting",!!B.mapPilot),ue("pilot").hidden=!B.mapPilot,it("pilot",Gc(B)),it("scope",B.overview?B.mapPilot?w("\u63A5\u7BA1\u9A7E\u9A76","Take over"):w("\u8FD4\u56DE\u9A91\u884C","Ride view"):w("\u6218\u672F\u4FEF\u89C6","Overhead")),ue("scope").setAttribute("aria-pressed",String(!!B.overview))}function k_(){st==="result"&&ar.open(B,xi,!1,ts[Oi])}function P_(){st!=="ride"||B.crashView||!At&&B.me.alive||(B.directed=!1,N1(B))}var xl=1,Ts=!1;function L_(){return xl||B.program.at()[2]}function z_(){if(st!=="ride"||B.crashView||!At&&B.me.alive)return;let t=B.replay?[0,1,2,4,.5,.25]:[1,2,4,.5];xl=t[(t.indexOf(xl)+1)%t.length]}function dd(){if(!B.directed)return;let t=B.bikes[B.program.at()[1]];t.alive&&(B.focus=t),B.program.update()}function D_(){!B?.replay||st!=="ride"||(B.overview&&xd(),B.directed=!B.directed,B.directed&&(Ha=2),dd())}function N_(){Ts||!B?.replay||st!=="ride"||(vl(Ss.seed,!0),Xr("ride"),B.intro=0,Oa=0,it("count",w("\u5B9A\u4F4D\u4E2D","Seeking")))}var Rt=0,Yc=0,At=!1,Ss=!1,cd=-1,eu=P1(Wr);function Ni(t){Rt=t,O_()}function U_(){Yc=(Yc+1)%3,Ba=1,ud=0,pl=jc=0,Fi.grade(Yc),ue("gradeValue").textContent=[w("\u81EA\u52A8","Auto"),w("\u6D41\u7545","Fast"),w("\u7CBE\u7EC6","High")][Yc]}function es(t=!1,e=!1,n,i){Jn=e,t===!0&&Ni(1),Ss=t,At=!0,vl(n,!1,i)}function vC(t){Ni(t.mode),es(!1,!0,t.seed,t)}function A0(){if(At||st!=="ride")return;let t=py(B);t&&(Kc=t+" \xB7 "+{cover:w("\u9644\u8FD1\u961F\u53CB\u62E9\u673A\u63A9\u62A4","Nearby riders can assist"),guide:w("\u9752\u6807\u662F\u76EE\u6807","Cyan marks the rival"),ignore:w("\u961F\u53CB\u72EC\u7ACB\u884C\u52A8","Squad riding independently")}[B.squadMode],Jc=B.time+1.5,Ms("pass"))}function F_(){Jn||!["ride","start","pause"].includes(st)||!At||!B||!B.me.alive||(At=!1,xl=1,B.focus=B.me,B.overview=!1,_l(!1),ue("hud").classList.remove("observing"),ue("broadcastBar").hidden=!0,B.me.squad.runner===B.me&&(B.me.shortcut=null,B.me.squad.runner=null),Ss=!1,B.assisted=!0,ue("watching").hidden=!0,ue("order").hidden=Rt!==0||B.allies<2||st!=="ride")}function O_(){it("watchMode",ji[Rt]),it("reelTitle",ji[Rt]+" \xB7 "+Es(ll[Rt].clips[0].title)),it("reelSeed","#"+ll[Rt].seed);for(let[t,e]of[...ue("formats").children].entries())e.setAttribute("aria-pressed",String(t===Rt));it("info",[w("\u4E0E\u4F60\u7684\u961F\u53CB\u901A\u8FC7\u6218\u672F\u914D\u5408\u6218\u80DC\u6240\u6709\u654C\u4EBA","Use team tactics to defeat every rival"),w("\u5728\u6700\u9876\u5C16\u7684\u8F66\u961F\u56F4\u653B\u4E0B\u5B58\u6D3B","Survive the best squad\u2019s onslaught"),w("12 \u4EBA\u6DF7\u6218\u3000\xB7\u3000\u6D3B\u5230\u6700\u540E","12 riders  \xB7  Last rider standing")][Rt])}ts.forEach((t,e)=>{let n=document.createElement("button");n.className="swatch",n.style.setProperty("--ink",t),n.title=[w("\u7194\u6A59","Molten orange"),w("\u8584\u8377","Mint"),w("\u7425\u73C0","Amber"),w("\u51B0\u767D","Ice white")][e],n.setAttribute("aria-label",n.title),n.setAttribute("aria-pressed",String(e===Oi)),n.onclick=()=>{Oi=e,sr.value.copy(si(t)),document.querySelectorAll(".swatch").forEach((i,s)=>i.setAttribute("aria-pressed",String(s===e))),Ms("ui")},ue("paints").append(n)});function Xr(t){ar.close(),Qc(),st=t,ue("layer").dataset.screen=t,ue("layer").firstElementChild.scrollTop=0,ue("copy").scrollTop=0,ue("home").hidden=!["home","guide"].includes(t),ue("home").inert=t==="guide",ue("tools").hidden=t!=="home",ue("hud").hidden=!["start","ride","end"].includes(t),ue("layer").hidden=!["guide","pause","result"].includes(t),t!=="ride"&&ir(null)}function _0(t,e,n){Ts||(Jn&&(e==="crash"?t=n.name+w("\u3000\u51FA\u5C40"," is out"):n||(t="")),(!n||!n.i||e==="crash")&&Ms(e),n&&["crash","bump","graze","hit","ceiling"].includes(e)&&Fi.explode(n,e==="crash"?140:e==="graze"?21:43),e==="crash"?n.i===0?(hd=t,Va.push({text:t,at:B.time})):Va.push({text:t,at:B.time}):t&&(Kc=t,Jc=B.time+.82))}function yC(t){if(At||B.mapPilot||st!=="ride")return;let e=ue("moment");it("momentText",Es(nl[t])),e.dataset.kind=t,e.hidden=!1,e.getAnimations().forEach(i=>i.cancel());let n=matchMedia("(prefers-reduced-motion: reduce)").matches;e.animate([{opacity:0,translate:n?"none":"0 9px"},{opacity:1,translate:"none",offset:.11},{opacity:1,offset:.77},{opacity:0}],{duration:1550,easing:"ease-out"}),Ms("moment")}function E0(){return B.wallExample?w("\u8D34\u5899\u6F14\u793A","Wall run"):B.replay?w("\u7CBE\u9009\u56DE\u653E","Replay"):B.originalHunters?w("\u65E7\u7248\u8FFD\u51FB","Original hunters"):w("\u7EAF\u89C2\u6218","Spectator")}function vl(t,e=!1,n){Jn&&!n&&B?.wallExample&&(n=Dr),n===Dr&&(t=Dr.seed),Ts=e,Qi();let i=Ss===!0,s=!!Ss&&!i;xl=s?0:1,B=i?Of(!0,_0,598945,1):s?h0(Ss,_0):Or(!0,_0,t??1+Math.floor(Math.random()*9999999),Rt,n?.arena??eu.district),B.classic=i,B.wallExample=n===Dr,B.broadcast=Jn&&!B.wallExample,s&&(B.program=Y1(B,Ss),B.directed=!0,dd(),it("jumpClip",Ss===u0?w("\u770B\u5939\u51FB","Jump to pincer"):w("\u8DF3\u5230\u7CBE\u5F69\u65F6\u523B","Skip to highlight"))),ue("autoCam").hidden=ue("jumpClip").hidden=!s,Jn&&(B.me.name=B.wallExample?"RIDER":"APEX"),n&&(B.originalPilot=n.originalPilot,B.originalHunters=n.mode===1,B.watchTarget=B.bikes[n.target],B.focus=B.watchTarget),rr=[],ue("moment").hidden=!0,xi=D1(B,yC),ue("hud").classList.toggle("observing",At),ue("watching").disabled=Jn,ue("broadcastBar").hidden=!0,ue("sign").hidden=!0,ue("sign").label=null,ue("scope").hidden=!B.district,_l(!1),B.assisted=At,cd=-1,ue("watching").hidden=!At,ue("order").hidden=Rt!==0||At,it("watching",Jn?E0()+"\u3000/\u3000"+B.focus.name:(i?w("\u7ECF\u5178\u56DE\u653E 3.0\u3000#","Classic 3.0 #"):w("AI \u89C2\u6218\u3000#","AI match #"))+B.seed+w("\u3000/\u3000T \u63A5\u7BA1"," / T to ride")),it("total","/ "+B.left),Ss&&(Ha=2),Fi.reset(),B.intro=1,ue("jumpKey").hidden=ue("jumpTouch").hidden=!1,ue("tier").hidden=ue("ready").hidden=!1,Xr("start"),Fa=2.95,gl=performance.now(),Xc=0,hd="",Kc="",Jc=0,Va.length=0,it("posLabel",w("\u5B58\u6D3B","Alive")),it("note",""),it("count","3"),Ts||Ms("tick"),W_()}function pd(t,e,n,i){it("tag",t),it("title",e),ue("copy").innerHTML=n,ue("resume").firstElementChild.textContent=i,ue("resultScores").hidden=!0,ue("again").hidden=st!=="pause",ue("highlights").hidden=st!=="result",ue("review").hidden=st!=="result",ue("reviewHunt").hidden=st!=="result"||!xi?.audit,ue("back").hidden=st==="guide",ue("back").querySelector("small").textContent=st==="pause"?"B":"ESC"}function B_(){Xr("guide"),pd(w("\u8F66\u624B\u624B\u518C\u3000/\u30005.0","RIDER MANUAL\u3000/\u30005.0"),w("\u9A7E\u9A76\u6307\u5357","Rider Guide"),or?`
 <article class="keyboardGuide"><b>\u952E\u76D8\u9A7E\u9A76</b>\u3000A / D \u8F6C\u5411\uFF0CW \u52A0\u901F\uFF0CS \u5239\u8F66\u3002\u6309 Shift \u51B2\u523A\uFF0C\u7A7A\u683C\u817E\u8DC3\uFF0CC \u5207\u6362\u89C6\u89D2\u3002\u677E\u5F00\u6CB9\u95E8\u540E\u81EA\u52A8\u5DE1\u822A\u3002</article>
 <article class="touchGuide"><b>\u624B\u673A\u9A7E\u9A76</b>\u3000\u7528\u4E00\u6839\u62C7\u6307\u5728\u5DE6\u4E0B\u65B9\u6ED1\u6746\u4E0A\u5DE6\u53F3\u6ED1\u52A8\u3002\u8F7B\u63A8\u5FAE\u8C03\uFF0C\u63A8\u5230\u4E24\u7AEF\u6025\u8F6C\uFF0C\u6ED1\u8FC7\u4E2D\u70B9\u5C31\u80FD\u6362\u5411\uFF0C\u677E\u5F00\u56DE\u6B63\u3002\u8D5B\u8F66\u4F1A\u81EA\u52A8\u5DE1\u822A\u3002\u53F3\u624B\u53EF\u540C\u65F6\u52A0\u901F\u3001\u5239\u8F66\u3001\u817E\u8DC3\u6216\u51B2\u523A\u3002\u70B9\u76F8\u673A\u5207\u6362\u89C6\u89D2\u3002</article>
 <article><b>\u8F66\u961F\u6218 \xB7 Q</b>\u3000\u6309 Q \u6216\u70B9\u5F53\u524D\u6A21\u5F0F\u5FAA\u73AF\u5207\u6362\uFF0C\u672C\u5C40\u6301\u7EED\u751F\u6548\u3002\u9ED8\u8BA4\u300C\u63A9\u62A4\u6211\u300D\uFF0C\u961F\u53CB\u9884\u5224\u4F60\u7684\u8DEF\u7EBF\u5E76\u8BA9\u884C\uFF0C\u53D7\u8FFD\u51FB\u65F6\u7531\u4E00\u540D\u5408\u9002\u7684\u961F\u53CB\u5C1D\u8BD5\u89E3\u56F4\u3002\u300C\u6307\u6325\u6211\u300D\u7528\u9752\u8272\u4E09\u89D2\u548C\u96F7\u8FBE\u5149\u5708\u6807\u51FA\u5BF9\u624B\u3002\u7BAD\u5934\u53EA\u6307\u5927\u81F4\u65B9\u5411\u3002\u4FA7\u7FFC\u8DDF\u8FDB\u65F6\u8D34\u8FD1\u5BF9\u624B\uFF0C\u5B88\u4F4F\u4FA7\u8DEF\u65F6\u7ED9\u961F\u53CB\u7559\u51FA\u6A2A\u5207\u7A7A\u95F4\u3002\u770B\u5230\u300C\u6A2A\u5207\u5C01\u8DEF\u300D\uFF0C\u81EA\u5DF1\u5224\u65AD\u4F55\u65F6\u5207\u5230\u5BF9\u624B\u524D\u9762\u3002\u9047\u9669\u5148\u907F\u969C\u3002\u300C\u5FFD\u7565\u6211\u300D\u8BA9\u5176\u4F59\u4E09\u4EBA\u72EC\u7ACB\u7EC4\u961F\u3002\u5DF2\u7ECF\u7559\u4E0B\u7684\u53CB\u519B\u5149\u5899\u4ECD\u6709\u4F24\u5BB3\u3002</article>
 <article><b>\u6218\u672F\u6258\u7BA1</b>\u3000\u70B9\u5C0F\u5730\u56FE\uFF08Z\uFF09\u6216\u6218\u672F\u4FEF\u89C6\uFF08X\uFF09\u81EA\u52A8\u9A7E\u9A76\u3002\u5730\u56FE\u4E2D\u53EF\u70B9\u8F66\u624B\u67E5\u770B\u914D\u5408\uFF0C\u4E5F\u80FD\u5207\u6362\u8F66\u961F\u6A21\u5F0F\u3002\u65E0\u961F\u53CB\u6216\u9009\u62E9\u300C\u5FFD\u7565\u6211\u300D\u65F6\u72EC\u7ACB\u9A7E\u9A76\u3002\u70B9\u300C\u63A5\u7BA1\u9A7E\u9A76\u300D\u6216\u518D\u6309\u539F\u952E\u8FD4\u56DE\u3002\u5F00\u56FE\u671F\u95F4\u4ECD\u4F1A\u51FA\u5C40\u3002</article>
 <article><b>\u5149\u5899\u751F\u5B58</b>\u3000\u540C\u8272\u4E3A\u961F\u53CB\uFF0C\u53CB\u519B\u5149\u5899\u540C\u6837\u81F4\u547D\u3002\u6BCF\u6BB5\u5899\u4FDD\u7559 ${Qt} \u79D2\uFF0C\u51FA\u5C40\u540E\u4ECD\u7136\u6709\u6548\u3002\u6D45\u89D2\u53EF\u6ED1\u5F00\uFF0C\u6B63\u649E\u5916\u5899\u6216\u9AD8\u901F\u649E\u5165\u5149\u5899\u4F1A\u51FA\u5C40\u3002\u6309\u7A7A\u683C\u8DC3\u5347\uFF0C\u9760\u8FD1\u9AD8\u53F0\u8FB9\u6CBF\u6309\u7A7A\u683C\u98DE\u964D\u3002\u6D88\u8017 32% \u80FD\u91CF\uFF0C\u51B7\u5374 6 \u79D2\u3002</article>
 <article><b>\u63A7\u901F</b>\u3000\u751F\u5B58\u6A21\u5F0F\u4E0B\uFF0C\u677E\u6CB9\u95E8\u4EE5 130 km/h \u5DE1\u822A\u3002\u6309\u4F4F W \u63D0\u5230 162\uFF0C\u51B2\u523A\u6700\u9AD8 205\u3002\u5165\u5F2F\u70B9\u5239 S \u6536\u7D27\u8F6C\u5F2F\uFF0C\u6309\u4F4F\u964D\u81F3 90\u3002\u5239\u8F66\u4F18\u5148\u4E8E\u51B2\u523A\u3002</article>
 <article><b>\u6DF1\u7A7A\u67A2\u7EBD</b>\u3000${2*at} \xD7 ${2*at} \u7C73\u7684\u4E09\u5C42\u7ACB\u4F53\u7ADE\u6280\u573A\uFF1A\u5730\u9762\u300116 \u7C73\u4E2D\u5C42\u300132 \u7C73\u9876\u5C42\u3002\u6240\u6709\u8F66\u961F\u548C\u8F66\u624B\u90FD\u4ECE\u5730\u9762\u51FA\u53D1\uFF0C\u5404\u81EA\u7AD9\u5728\u573A\u5730\u56DB\u5468\u4E0D\u540C\u7684\u4F4D\u7F6E\u3002\u4E2D\u5C42\u662F\u4E00\u5708\u5BBD 114 \u7C73\u7684\u73AF\u5F62\u5E73\u53F0\uFF0C\u9876\u5C42\u738B\u5EA7\u60AC\u5728\u4E2D\u592E\u5185\u5EAD\u4E0A\u7A7A\uFF0C\u4E24\u5C42\u90FD\u662F\u534A\u900F\u660E\u7684\u7F51\u683C\u73BB\u7483\uFF0C\u4E0A\u4E0B\u5C42\u7684\u8F66\u548C\u5149\u5899\u4E92\u76F8\u770B\u5F97\u89C1\u3002\u9EC4\u7EFF\u8272\u5761\u9053\u8FDE\u901A\u5404\u5C42\uFF1A\u5916\u5708\u5730\u9762\u767B\u4E0A\u4E2D\u5C42\uFF0C\u4E2D\u5C42\u5F15\u6865\u767B\u4E0A\u738B\u5EA7\uFF0C\u5185\u5EAD\u5761\u5728\u4E2D\u5C42\u4E0E\u5185\u5EAD\u5730\u9762\u4E4B\u95F4\u5F80\u8FD4\u3002\u4E2D\u5C42\u6BCF\u8FB9\u548C\u738B\u5EA7\u4E2D\u592E\u5404\u6709\u4E00\u4E2A\u6D1E\u53E3\uFF0C\u5730\u9762\u4E0A\u7684\u9EC4\u7EFF\u8272\u65B9\u6846\u6807\u51FA\u843D\u70B9\uFF1B\u4EFB\u4F55\u8FB9\u6CBF\u548C\u6D1E\u53E3\u90FD\u80FD\u76F4\u63A5\u843D\u4E0B\uFF0C\u9760\u8FD1\u65F6\u6309\u7A7A\u683C\u98DE\u964D\uFF0C\u4ECE\u9AD8\u5904\u622A\u51FB\u4E0B\u65B9\u7684\u5BF9\u624B\u3002\u5916\u5708\u5F27\u5F62\u5899\u53EF\u4EE5\u8D34\u58C1\uFF1A\u65F6\u901F\u8FBE\u5230 144 km/h \u540E\u659C\u5207\u5916\u6CBF\uFF0C\u5411\u573A\u5185\u8F6C\u5411\u79BB\u5899\uFF0C\u6216\u6309\u7A7A\u683C\u8E6C\u79BB\u3002\u6309 X \u5207\u6362\u6218\u672F\u4FEF\u89C6\u3002</article>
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
 <article><b>Light walls</b> Matching colors are teammates. All walls are lethal, even your own. They last ${Qt} seconds, even after a crash. Glancing hits can slide off. Press Space to jump or dive near an edge. Each jump costs 32% energy and takes 6 seconds to recharge.</article>
 <article><b>Speed</b> Cruise at 130 km/h. Hold W for 162 or boost up to 205. Tap S to tighten a turn or hold it to slow to 90. Braking overrides boost.</article>
 <article><b>Deep Space Nexus</b> The arena spans ${2*at} \xD7 ${2*at} m. Everyone starts at ground level. Green ramps connect the outer floor to the 114 m wide terrace at 16 m, the terrace to the central crown at 32 m, and the terrace to the inner court. Both decks are transparent. Green frames mark the shafts below. Drop through an opening or dive off an edge to intercept riders below. Approach the curved outer wall at an angle at 144 km/h or faster to ride it. Steer inward or jump to detach.</article>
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
 <div class="row">Pause / Restart / Sound<strong>Esc / R / M</strong></div>`,w("\u8FD4\u56DE\u8F66\u5E93","Garage"))}function gd(){["ride","start"].includes(st)&&(T_=st,Xr("pause"),pd(w("\u6682\u505C\u83DC\u5355","SESSION PAUSED"),w("\u6BD4\u8D5B\u6682\u505C","Paused"),`<article>${(B.district?B.layout.name:w("\u7ECF\u5178\u56DE\u653E","Classic replay"))+w("\u3000 /\u3000\u5269\u4F59 "," / ")+B.left+w(" \u8F86"," left")}\u3000 \xB7\u3000${Wr(B.time)}</article>
 <article>${At?(B.wallExample?w("\u72EC\u884C\u8F66\u6309\u5F55\u5236\u7684\u64CD\u4F5C\u6301\u7EED\u8D34\u5899\uFF0C\u56DB\u540D\u8FFD\u5175\u5B9E\u65F6\u9A7E\u9A76\u3002","The solo rider follows recorded inputs. The four hunters drive live. "):Jn?w("\u7EAF\u89C2\u6218\uFF0C\u5168\u573A\u7531 AI \u9A7E\u9A76\u3002","All riders are AI-controlled. "):w("AI \u89C2\u6218\uFF0C\u6309 T \u63A5\u7BA1\u539F\u8F66\u624B\u3002","Press T to take over your bike. "))+w("\u6309 Z \u663E\u793A\u5B9E\u65F6\u6218\u672F\uFF0CN \u5207\u6362\u8F66\u624B\uFF0CC \u5207\u6362\u89C6\u89D2\u3002","Z opens tactics, N switches riders and C changes the camera."):B.classic?w("\u7ECF\u5178 3.0 \u56DE\u653E\u4FDD\u7559\u539F\u59CB\u573A\u5730\u4E0E 13 \u79D2\u5149\u5899\u3002","Classic 3.0 retains the original arena and 13-second walls."):B.layout.top===2?pC:B.layout.description}</article>
 <div class="row">${w("\u58F0\u97F3","Sound")} <button id="sMute">${Hr?w("\u5173\u95ED","Off"):w("\u5F00\u542F","On")}\u3000 [ M ]</button></div><div class="row">${w("\u89C6\u89D2","Camera")} <button id="sCam">${V_()}\u3000 [ C ]</button></div>`,w("\u7EE7\u7EED\u6BD4\u8D5B","Resume")),ue("sMute").onclick=b0,ue("sCam").onclick=C0)}function b0(){Hr=!Hr,Qi(),ed(Hr),ue("wave").setAttribute("d",Hr?"M16 9l6 6m0-6-6 6":"M15 8q4 4 0 8m3-11q7 7 0 14"),ue("sMute")&&it("sMute",(Hr?w("\u5173\u95ED","Off"):w("\u5F00\u542F","On"))+"\u3000 [ M ]")}function V_(){return Ha===2?w("\u9AD8\u4F4D\u8DDF\u8F66","High chase"):w("\u7B2C\u4E00\u4EBA\u79F0","First person")}function C0(){B&&(B.directed=!1),B?.overview&&xd(),Ha=Ha===2?3:2,ue("sCam")&&it("sCam",V_()+"\u3000 [ C ]")}function _C(){if(Xr("result"),rr=Qy(B,xi.reel.clips(),At),ue("highlights").disabled=!rr.length,ue("highlights").firstElementChild.textContent=rr.length?w("\u7CBE\u5F69\u56DE\u653E\u3000\xB7\u3000","Highlights \xB7 ")+su(rr.length):w("\u672C\u5C40\u6682\u65E0\u7CBE\u5F69\u7247\u6BB5","No highlights this match"),ue("highlights").lastElementChild.hidden=!rr.length,xi.audit){let a=4-xi.audit.losses.length;ue("reviewHunt").firstElementChild.textContent=w("\u56DB\u8F66\u590D\u76D8 \xB7 \u5B58\u6D3B ","Hunter review \xB7 Survived ")+a+" / 4"}let t=!Jn&&B.rank===1&&B.allies>0;t&&Ms("win");let e=(a,o)=>'<div class="row">'+a+"<strong>"+o+"</strong></div>",n=0,i=!1;try{let a="rift.1.wins."+Rt;n=+localStorage.getItem(a),!B.assisted&&t&&(n=n+1,localStorage.setItem(a,String(n)),i=!0)}catch{n=0}if(Jn){let a=B.bikes.find(l=>l.alive),o=a?Rt===0?[w("A \u961F","Team A"),w("B \u961F","Team B"),w("C \u961F","Team C"),w("D \u961F","Team D")][a.team]:Rt===1?a.team?w("\u8FFD\u51FB\u961F","Hunters"):w("\u72EC\u884C\u8F66\u624B","Solo rider"):a.name:"";pd(ji[Rt]+"   /   "+E0(),a?o+w("\u83B7\u80DC",Rt===1&&a.team?" win":" wins"):w("\u5168\u5458\u51FA\u5C40","No survivors"),e(w("\u6BD4\u8D5B\u65F6\u957F","Duration"),Wr(B.time))+e(w("\u5B58\u6D3B\u8F66\u624B","Riders left"),B.left+" / "+B.bikes.length)+e(w("\u5BF9\u5C40\u7F16\u53F7","Match"),"#"+B.seed),B.replay||B.wallExample?w("\u91CD\u770B\u672C\u5C40","Replay match"):w("\u518D\u770B\u4E00\u5C40","Watch another"));return}let s=eu.book.submit(B),r=e(w("\u4E2A\u4EBA\u5B58\u6D3B","Survival time"),Wr(B.me.deadAt??B.time))+e(Rt===0?w("\u5168\u961F\u5C01\u9501","Team eliminations"):w("\u5C01\u9501\u5BF9\u624B","Eliminations"),B.me.squad.reduce((a,o)=>a+o.kills,0))+e(w("\u5BF9\u5C40\u7F16\u53F7","Match"),"#"+B.seed)+(!At&&!B.classic?e(w("\u672C\u5C40\u79F0\u53F7","Title"),Vc(B.me,B.time).name):"")+(n?e(w("\u7D2F\u8BA1\u80DC\u573A","Total wins"),n):"");Rt===1&&!B.classic&&!At&&(r+=s?e(s.best?w("\u5237\u65B0\u7EAA\u5F55","New record"):w("\u672C\u673A\u6700\u4F73","Local best"),Wr(s.record.ticks/120)):"<article>"+w("\u63A5\u7BA1\u6216\u6258\u7BA1\u7684\u5BF9\u5C40\u4E0D\u8BA1\u5165\u751F\u5B58\u699C\u3002","Takeovers and autopilot runs are unranked.")+"</article>"),pd((B.classic?w("\u7ECF\u5178 3.0","Classic 3.0"):ji[Rt])+"   /   "+(At?w("AI \u89C2\u6218","AI match"):w("\u751F\u5B58\u8D5B","SURVIVAL")),t?Rt===0?w("\u8F66\u961F\u80DC\u5229","Team victory"):w("\u6700\u540E\u751F\u8FD8","Last rider"):B.left?Rt===1?w("\u7A81\u56F4\u5931\u8D25","Caught"):(Rt===0?w("\u8F66\u961F","Team "):"")+w("\u7B2C "+B.rank+" \u540D","Rank #"+B.rank):w("\u5168\u5458\u51FA\u5C40","No survivors"),(hd?"<article>"+hd+"</article>":"")+r,At?w("\u518D\u6B21\u89C2\u6218","Watch again"):w("\u518D\u6765\u4E00\u5C40","Play again")),Rt===1&&!B.classic&&!At&&(ue("resultScores").hidden=!1,it("resultScores",B.layout.name+w(" \xB7 \u751F\u5B58\u699C"," \xB7 Scores")+(s?.rank?"  #"+s.rank:"")+(s?.temporary?w(" \xB7 \u4E34\u65F6"," \xB7 Session"):"")+"  \u2197"))}function md(){Ts=!1,Jn=At=Ss=!1,rr=[],xi=null,ue("watching").hidden=!0,Ha=2,Xr("home"),B=null,Fi.reset()}function T0(){st==="pause"?(Xr(T_),gl=performance.now(),Qi()):st==="guide"?md():["home","result"].includes(st)&&vl()}function H_(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?document.documentElement.requestFullscreen().catch(()=>ue("full").hidden=!0):document.documentElement.webkitRequestFullscreen?.()}var Ui=ue("broadcast");function M_(t){it("broadcastTitle",t?w("\u56DE\u653E","Replays"):w("\u89C2\u6218","Spectate"));for(let e of["observe","watch","watchMode"])ue(e).hidden=t;for(let e of["library","spotlight","featured"])ue(e).hidden=!t;Ui.classList.toggle("replays",t),t&&!ue("tacticGrid").childElementCount&&C1(ue("tacticGrid"),e=>{Ui.close(),Qi(),yl.open(null,{restore:b1},o0,ts[Oi],vC,e)}),Ui.showModal(),Ui.scrollTop=0}Ui.onclick=t=>{if(t.target!==Ui)return;let{left:e,right:n,top:i,bottom:s}=Ui.getBoundingClientRect();(t.clientX<e||t.clientX>n||t.clientY<i||t.clientY>s)&&Ui.close()};for(let[t,e]of Object.entries({start:vl,hold:gd,order:A0,spectate:()=>M_(!1),replays:()=>M_(!0),dismiss:()=>Ui.close(),observe:()=>es(!1,!0),intel:S0,switchCam:P_,rate:z_,autoCam:D_,jumpClip:N_,highlights:I_,reviewHunt:xC,review:k_,scope:xd,liveMap:S0,angle:C0,grade:U_,watch:()=>es(),featured:()=>es(!0),spotlight:R_,watching:F_,squad:()=>Ni(0),hunt:()=>Ni(1),solo:()=>Ni(2),resultScores:()=>eu.show("leaderboard"),resume:T0,help:B_,again:vl,back:md,audio:b0,full:H_}))ue(t).onclick=()=>{Ui.open&&t!=="dismiss"&&Ui.close(),e(),ue(t).blur()};var Zc=null;ue("garage").onpointerdown=t=>{Zc=t.clientX,t.currentTarget.setPointerCapture(t.pointerId)};ue("garage").onpointermove=t=>{Zc!==null&&(Fi.orbit((t.clientX-Zc)*.009),Zc=t.clientX)};ue("garage").onlostpointercapture=()=>Zc=null;ue("touch").oncontextmenu=t=>t.preventDefault();function G_(){qc()&&Qc()}addEventListener("orientationchange",G_);matchMedia("(orientation: portrait)").addEventListener("change",G_);for(let t of[A_,E_])t.addEventListener("change",b_);addEventListener("pointerdown",t=>{t.pointerType==="touch"?fd(!0):t.pointerType==="mouse"&&fd(!1)},!0);addEventListener("keydown",t=>{let e=t.code;if(!(t.metaKey||t.altKey||t.ctrlKey)&&(/^(Key[WASDQ]|Arrow.*|Space|Enter|ShiftLeft|ShiftRight)$/.test(e)&&fd(!1),!(eu.panel.open||C_.panel.open))){if(Ui.open){!ue("observe").hidden&&!t.repeat&&(e==="KeyO"||e==="KeyV")&&ue(e==="KeyO"?"observe":"watch").click();return}if(!(yl.visible()||ar.key(t))){if(e==="KeyH"&&st==="result"){I_();return}(e==="Enter"||e==="Space"&&st==="home")&&document.activeElement?.tagName==="BUTTON"&&document.activeElement.matches(":focus-visible")&&!document.activeElement.closest("[hidden]")||((e.startsWith("Arrow")||["Space","Enter","Escape"].includes(e))&&t.preventDefault(),!t.repeat&&($c.down(e),e==="KeyZ"&&S0(),e==="KeyL"&&k_(),e==="KeyN"&&P_(),e==="KeyY"&&z_(),e==="KeyD"&&D_(),e==="KeyJ"&&N_(),e==="KeyO"&&st==="home"&&es(!1,!0),e==="KeyT"&&F_(),e==="KeyQ"&&A0(),e==="KeyX"&&xd(),e==="KeyV"&&st==="home"&&es(),e==="KeyG"&&U_(),e==="KeyM"&&b0(),e==="KeyF"&&H_(),e==="KeyC"&&C0(),e==="Enter"&&T0(),e==="KeyR"&&["pause","ride","result","end","start"].includes(st)&&vl(),e==="KeyB"&&st==="pause"&&md(),(e==="Escape"||e==="KeyP")&&(st==="pause"?T0():["guide","result"].includes(st)?md():gd()),st==="home"&&(["KeyA","ArrowLeft"].includes(e)&&Ni((Rt+2)%3),["KeyD","ArrowRight"].includes(e)&&Ni((Rt+1)%3),e==="KeyH"&&B_())))}}});addEventListener("keyup",t=>$c.up(t.code));addEventListener("blur",()=>{Qc(),gd()});document.addEventListener("visibilitychange",()=>{document.hidden&&gd(),gl=performance.now()});function MC(){let t=dC,e=176/(B.district?at:156);if(t.clearRect(0,0,430,430),t.lineJoin="round",t.lineCap="round",t.fillStyle="#06132291",t.beginPath(),t.roundRect(39,39,352,352,B.district?bt*e:0),t.fill(),t.strokeStyle="#ffcb9c",t.lineWidth=3,t.stroke(),B.district){t.strokeStyle="#42ebff99";let i=mt*e;t.beginPath(),t.roundRect(39+i,39+i,352-2*i,352-2*i,bt*e-i),t.lineWidth=2,t.stroke()}for(let i of B.district?B.layout.depths:Fn.slice(1)){if(i.cuts){for(let a of i.cuts)t.fillStyle=a.shaft?"#ff648bbb":"#ffb45c5e",t.fillRect(215+a.x0*e,215+a.z0*e,(a.x1-a.x0)*e,(a.z1-a.z0)*e);continue}if(i.code==="BASE"||i.road)continue;let s=Math.abs(i.height(B.focus.x,B.focus.z)-B.focus.y)<4;t.fillStyle=B.district?i.h>20?"#b18fff66":"#28e9c94a":i.axis?"#ffb9797a":Math.max(i.h,i.end)>15?"#b18fff51":"#28cfe942",t.strokeStyle=s?"#e7fcffcc":B.district?"#7dffe066":"#79e5ff55",t.lineWidth=1.5;let r=[215+i.x0*e,215+i.z0*e,(i.x1-i.x0)*e,(i.z1-i.z0)*e];t.fillRect(...r),t.strokeRect(...r)}if(B.district){t.lineWidth=1.6,t.strokeStyle="#7dbcde88",t.beginPath();let i=60*e;t.roundRect(39+i,39+i,352-2*i,352-2*i,(bt-60)*e),t.stroke();for(let s of B.layout.skyways){t.beginPath();for(let[a,o]of[[0,-Cn],[s.span,-Cn],[s.span,Cn],[0,Cn]]){let l=s.point(a,o);t.lineTo(215+l.x*e,215+l.z*e)}t.closePath();let r=s===B.focus.deck.road||s===B.focus.squad.runner?.shortcut?.road;t.fillStyle=r?"#c3ff586e":"#c3ff5825",t.strokeStyle=r?"#d7ff71":"#cdff7788",t.fill(),t.stroke()}}let n=At||!B.me.alive?B.focus.target:hs(B);for(let i=B.bikes.length-1;i>=0;i--){let s=B.bikes[i],r=s.team?s.dye:ts[Oi],a=215+s.x*e,o=215+s.z*e;{t.globalAlpha=Math.abs(s.y-B.focus.y)>5?.4:1,t.strokeStyle=r;for(let l of[!1,!0]){t.globalAlpha=l?.98:.19,t.lineWidth=l?4:2,t.beginPath();let c=!1;for(let u of s.trail)Math.abs(u.y-B.focus.y)<4===l?(t[c?"lineTo":"moveTo"](215+u.x*e,215+u.z*e),c=!0):c=!1;t.stroke()}t.globalAlpha=Math.abs(s.y-B.focus.y)>5?.52:1}if(!s.alive){t.globalAlpha=1;continue}s.elite&&(t.strokeStyle="#ffdc6b",t.lineWidth=3.6,t.beginPath(),t.moveTo(a,o-16),t.lineTo(a+15,o),t.lineTo(a,o+16),t.lineTo(a-15,o),t.closePath(),t.stroke()),t.save(),t.translate(a,o),t.rotate(Math.atan2(s.f.x,-s.f.z)),t.beginPath(),i!==B.focus.i?t.arc(0,0,8,0,Math.PI*2):(t.moveTo(0,-18),t.lineTo(13,14),t.lineTo(0,9),t.lineTo(-13,14),t.closePath()),t.lineWidth=i?3:4,t.fillStyle=r,t.strokeStyle=i?"#0c1327":"white",t.fill(),t.stroke(),t.restore(),t.globalAlpha=1}Rt===0&&n?.alive&&(t.beginPath(),t.arc(215+n.x*e,215+n.z*e,20+3*Math.sin(B.time*7),0,Math.PI*2),t.strokeStyle="#061222",t.lineWidth=9,t.stroke(),t.strokeStyle=At||!B.me.alive?"#fff4c6":"#52fff2",t.lineWidth=5,t.stroke())}function xd(){!B?.district||B.crashView||!["start","ride","pause"].includes(st)||(B.directed=!1,B.overview=!B.overview,_l(!1))}function wC(t){let e=ue("sign"),n="",i=hs(B);if(i)n=Dv(B);else if(!t.bank&&t.alive){if(t.deck.road&&!t.air){let r=t.deck.road,a=r.s(t.x,t.z),o=t.f.x*r.dx+t.f.z*r.dz>0?r.span-a:a;n=r.label+w("\u3000 /\u3000 \u51FA\u53E3 "," / Exit ")+Math.max(0,Math.round(o))+" M"}else if(!t.air&&t.y>=B.layout.base-.01){let r=165;for(let a of B.layout.mouths){if(Math.abs(a.y-t.y)>1)continue;let o=a.x-t.x,l=a.z-t.z,c=o*t.f.x+l*t.f.z,u=o*t.r.x+l*t.r.z;c>24&&c<r&&Math.abs(u)<85&&c>Math.abs(u)*.65&&t.f.x*a.fx+t.f.z*a.fz>.38&&(r=c,n=(u<-9?w("\u2196\u3000\u5DE6\u5207","\u2196 Bear left"):u>9?w("\u53F3\u5207\u3000\u2197","Bear right \u2197"):w("\u2191\u3000\u76F4\u884C","\u2191 Straight"))+"\u3000 /\u3000 "+(a.road.kind==="tunnel"?a.up?w("\u4E0A\u884C ","Up "):w("\u4E0B\u884C ","Down "):"")+a.road.label+"\u3000 "+Math.round(Math.hypot(o,l))+" M")}if(!n&&t.y<-8){let a=1/0;for(let o of B.layout.mouths){if(!o.up||Math.abs(o.y-t.y)>1)continue;let l={x:o.x-o.fx*32,z:o.z-o.fz*32,y:o.y},{direction:c,metres:u}=uc(t,l);u>=a||(a=u,n=c+w(" \xB7 \u4E0A\u884C\u901A\u9053 "," \xB7 Exit ")+String(o.road.id).padStart(2,"0")+" \xB7 "+Math.round(Math.hypot(o.x-t.x,o.z-t.z))+" M")}}}}let s=t.squad.runner;if(!n&&s?.alive&&s.shortcut&&s!==t&&Rt!==2){let r=s.shortcut;n=s.name+(r.arrived?w("\u3000\u524D\u65B9\u62E6\u622A\u3000"," intercepting "):w("\u3000\u659C\u6865\u8FC2\u56DE\u3000"," flanking "))+r.enemy.name}if(e.hidden===!!n&&(e.hidden=!n),n){let r=i?"mark":"chord";e.dataset.kind!==r&&(e.dataset.kind=r,e.label=null,e.replaceChildren(document.createElement("b"))),e.firstChild.textContent!==n&&(e.firstChild.textContent=n)}}function W_(){B.crashView&&B.mapPilot&&(B.overview=!1,ar.close()),ue("destroyed").hidden=!B.crashView,ue("scope").disabled=!!B.crashView,B.mapPilot&&(!B.me.alive||B.over)&&_l(!1),B.mapPilot&&it("pilot",Gc(B)),ue("liveMap").disabled=st!=="ride"||Ts||!!B.crashView;let t=B.focus,e=B.elites?.filter(o=>o.alive).map(o=>o.name).join("\u3000");it("elite",e?w("\u7CBE\u82F1\u3000","Elite  ")+e:"");let n=t.alive&&(t.stress>.28||Math.abs(t.sway||0)>.19);ue("recovery").classList.toggle("onRail",!!t.bank&&!n),ue("recovery").hidden=!n&&!t.bank,(n||t.bank)&&it("recovery",n?w("\u5E73\u8861\u3000","Balance  ")+Math.round(Math.max(0,1-t.stress)*100)+"%":(t.bank.bend?w("\u8D34\u58C1\u8FC7\u5F2F","Banked turn"):w("\u8D34\u58C1\u884C\u9A76","Wall ride"))+(qc()?w("\u3000/\u3000\u817E\u8DC3\u8E6C\u79BB"," / Jump off"):w("\u3000/\u3000\u7A7A\u683C \u8E6C\u79BB"," / Space to jump off")));let i=B.left===2&&B.teams===2&&t.alive&&!B.classic;if(i){let o=B.bikes.find(l=>l.alive&&l!==t);it("status",w("\u6700\u7EC8\u5BF9\u51B3\u3000/\u3000","Duel / ")+o.name+"\u3000"+Math.round(t.p.distanceTo(o.p))+" M")}else if(Rt===0){let o=B.squads.map((l,c)=>'<span style="color:'+(c?l[0].dye:ts[Oi])+'">'+(Jn?[w("A \u961F","Team A"),w("B \u961F","Team B"),w("C \u961F","Team C"),w("D \u961F","Team D")]:[w("\u6211\u65B9","Us"),w("\u9752\u961F","Cyan"),w("\u73AB\u961F","Rose"),w("\u7D2B\u961F","Violet")])[c]+" "+l.filter(u=>u.alive).length+"</span>").join("");(ue("status").standings!==o||!ue("status").firstElementChild)&&(ue("status").standings=o,ue("status").innerHTML=o)}else it("status",B.classic?w("\u7ECF\u5178 3.0\u3000/\u3000#598945","Classic 3.0 / #598945"):"");ue("broadcastBar").hidden=Ts||B.crashView||!(st==="ride"&&(At||!B.me.alive)),ue("broadcastBar").hidden||(it("rate",(xl?"":w("\u81EA\u52A8 ","Auto "))+L_()+"\xD7"),B.replay&&it("autoCam",B.directed?w("\u5BFC\u64AD\u4E2D","Directed"):w("\u6062\u590D\u5BFC\u64AD","Auto cam"))),ue("hud").classList.toggle("observing",At||!B.me.alive),Jn?it("watching",E0()+"\u3000/\u3000"+t.name+"\u3000#"+B.seed):At&&B.me.alive&&!B.classic?it("watching",w("\u89C2\u6218\u3000/\u3000","Watching / ")+t.name+(qc()?w("\u3000\xB7\u3000\u70B9\u51FB\u63A5\u7BA1"," \xB7 Tap to ride"):w("\u3000\xB7\u3000T \u63A5\u7BA1"," \xB7 T to ride"))):!B.me.alive&&t.alive&&(ue("watching").hidden=!1,it("watching",w("\u5DF2\u51FA\u5C40\u3000/\u3000\u8DDF\u968F ","Out / Following ")+t.name)),it("tier",(t.bank?w("\u8D34\u58C1","Wall"):t.air?w("\u817E\u7A7A","Air"):t.deck.road?t.deck.road.label:t.deck.axis?w("\u5761\u9053","Ramp"):B.layout?.base<0&&t.y<-6?w("\u5730\u4E0B","Underground"):[w("\u5730\u9762","Ground"),w("\u4E2D\u5C42","Terrace"),w("\u9876\u5C42","Crown")][cv(t.y)])+"  /  "+Math.round(t.y)+" M"),B.directed||B.overview?ue("sign").hidden=!0:B.district&&wC(t),it("rank",B.left),it("elapsed",Wr(B.time)),it("speed",String(Math.round((t.alive?t.speed:0)*3.6)).padStart(3,"0")),Rt===0&&it("order",(Co[B.squadMode]||"")+(qc()?"  \u21BB":"  [Q]")),ue("order").hidden=Rt!==0||!B.me.alive||i||At||!B.district||B.allies<2||st!=="ride";let s=!At&&!B.classic&&B.me.alive?Vc(B.me,B.time):null,r=w("\u5C01\u9501 ","KOs ")+t.kills;it("lap",s?s.name+" \xB7 "+r:r),ue("lap").style.color=s?.color??"",ue("titleProgress").hidden=!s,ue("titleProgress").hidden||(ue("titleProgress").style.color=s.color,ue("titleProgress").style.setProperty("--earned",s.progress.toFixed(3))),s&&s.tier>(B.lastTier??0)&&(Kc="\u2726 "+s.name,Jc=B.time+1.5,B.lastTier=s.tier),ue("power").style.width=t.energy*100+"%",ue("power").style.background=t.team===0?ts[Oi]:t.dye,it("burn",t.braking?w("\u5236\u52A8","BRAKE"):t.boost?w("\u51B2\u523A\u4E2D","BOOSTING"):t.grind>0?w("\u4FA7\u64E6\u6ED1\u884C","Glancing hit"):t.energy<=.14?w("\u6062\u590D\u4E2D","Charging"):w("\u51B2\u523A","BOOST"));let a=t.braking?"brake":t.boost?"boost":"drive";if(ue("dash").dataset.gear!==a&&(ue("dash").dataset.gear=a),it("percent",Math.round(t.energy*100)+"%"),it("ready",t.alive?t.jumpLock>0?w("\u8DC3\u5347\u51B7\u5374 ","Jump in ")+t.jumpLock.toFixed(1)+"s":t.energy<.32?w("\u8DC3\u5347 \xB7 \u80FD\u91CF\u4E0D\u8DB3","Jump \xB7 Low energy"):qc()?w("\u817E\u8DC3\u5C31\u7EEA","Jump ready"):w("\u7A7A\u683C   /   \u8DC3\u5347\u5C31\u7EEA","Space / Jump ready"):""),ue("ready").style.color=t.energy>=.32&&t.jumpLock<=0?"#99fffa":"#ffb581",st==="ride"){let o=B.time<1.65&&!At?[w("\u540C\u8272\u961F\u53CB\u3000\xB7\u3000\u53CB\u4F24\u5F00\u542F","Same color \xB7 Friendly fire on"),w("\u51B2\u51FA\u5305\u56F4\uFF0C\u6D3B\u5230\u6700\u540E","Break through and survive"),w("\u5404\u81EA\u4E3A\u6218","Every rider for themselves")][Rt]:"",l=!At&&B.me.alive&&B.bikes[B.me.task?.helper],c=l?.alive&&l.task?.protect===B.me.i?l.name+(l.task.phase==="screen"?w("\u3000\u4FA7\u7FFC\u63A9\u62A4"," covering your flank"):w("\u3000\u6B63\u5728\u89E3\u56F4"," intercepting")):"";for(it("note",B.crashView?"":B.directed&&B.program.at()[3]||(B.time<Jc?Kc:c||o));Va.length&&Va[0].at+2<B.time;)Va.shift();ue("ticker").innerHTML=Va.map(u=>u.text).join("<br>")}else it("ticker","");(cd<0||B.time-cd>.045||B.over)&&(MC(),cd=B.time)}var Oa=0,w_=0,pl=0,jc=0,Ba=1,ud=0;function SC(t){if(Yc||t<=0||!Number.isFinite(t)||(pl+=Math.min(t,.1),ud++,pl<.45))return;let e=pl/ud;jc=e<.0178?jc+pl:0;let n=Ba;e>.0215?n=Math.max(.56,Ba-(e>.034?.28:.16)):jc>=4&&(n=Math.min(1,Ba+.12)),Ba!==n&&(Ba=n,jc=0,Fi.quality(Ba)),ud=pl=0}function ml(t){let e=(t-gl)/1e3,n=$(e,0,.1);if(gl=t,document.hidden){requestAnimationFrame(ml);return}if(yl.visible()){requestAnimationFrame(ml);return}if(ar.paused()){ir(null),requestAnimationFrame(ml);return}if(st==="ride"&&Ts){let s=performance.now()+16;for(;B.stepN<B.program.jump&&!B.over&&performance.now()<s;)B.step(1/120,null),xi.sample();if(B.stepN<B.program.jump&&!B.over){requestAnimationFrame(ml);return}Ts=!1,dd(),n=0}let i=B?.time;if(w_+=n,st==="start"){let s=Math.ceil(Fa);Fa-=n,B.intro=$((Fa-.5)/2.45,0,1),Fa<=0?(st="ride",Oa=0,Ms("go"),it("count",w("\u51FA\u53D1","GO"))):Math.ceil(Fa)!==s&&(it("count",Math.ceil(Fa)),Ms("tick"))}else if(st==="ride"){Oa=Math.min(.15,Oa+n*L_());let s=$c.read(),r=performance.now()+9;for(;Oa>=1/120&&!B.over&&(B.step(1/120,B.wallExample?Dr.input(B.stepN):O1(B,At,s)),dd(),Fi.track(B),xi.sample(),$c.advance(s,1/120,B.me.jumpLock),Oa-=1/120,!(Oa>=1/120&&performance.now()>=r)););(B.time>.67||B.crashView)&&it("count",""),W_(),ir(B,At||B.mapPilot||!B.me.alive),B.over&&(Xc=.84,Xr("end"),it("note",""),it("count",""),ue("watching").hidden=!0)}else st==="end"&&(Xc-=n,Xc<.55&&it("count",Jn?w("\u7ED3\u675F","FINISH"):B.allies?w("\u83B7\u80DC","WIN"):w("\u51FA\u5C40","OUT")),Xc<0&&_C());if(ar.tick(n),!ar.visible()&&st!=="pause"&&st!=="result"){let s=B&&B.time>i?B.time-i:n,r=Fi.render(B,s,B?.crashView?0:Ha,w_,B?.directed&&!B.intro?B.program.lens:null);gC(B,r,ts[Oi]),SC(e)}requestAnimationFrame(ml)}O_();Fi.render(null,0,0,0);ue("loading").hidden=!0;var Gr=new URLSearchParams(location.hash.slice(1)),M0=ad.indexOf(Gr.get("watch")),S_=ad.indexOf(Gr.get("highlights")),w0=ad.indexOf(Gr.get("replay"));if(Gr.get("replay")==="team-3")Ni(0),es(u0,!0),addEventListener("pointerdown",Qi,{once:!0});else if(S_>=0)Ni(S_),R_(),addEventListener("pointerdown",Qi,{once:!0});else if(w0>=0)Ni(w0),es(ll[w0],!0),addEventListener("pointerdown",Qi,{once:!0});else if(Gr.get("watch")==="wall")Ni(1),es(!1,!0,Dr.seed,Dr),addEventListener("pointerdown",Qi,{once:!0});else if(M0>=0){Ni(M0);let t=Number(Gr.get("arena"));Xn.has(t)&&eu.select(t);let e=Number(Gr.get("seed")),n=Number.isInteger(e)&&e>0&&e<=9999999,i=M0===1&&n&&Gr.get("hunters")==="original";es(!1,!0,n?e:void 0,i?{mode:1,target:0}:void 0),addEventListener("pointerdown",Qi,{once:!0})}gl=performance.now();requestAnimationFrame(ml);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
