(()=>{var Ng=Object.defineProperty;var Vw=(t,e,n)=>e in t?Ng(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var Hw=(t,e)=>{for(var n in e)Ng(t,n,{get:e[n],enumerable:!0})};var Yn=(t,e,n)=>Vw(t,typeof e!="symbol"?e+"":e,n);function Gw(t){return/^zh(?:$|[-_])/i.test(t)?"zh-CN":"en"}var np=typeof document>"u"?"zh-CN":Gw(navigator.language||navigator.languages?.[0]||"en"),bs=np==="zh-CN",w=(t,e)=>bs?t:e;var Du={\u62D6\u52A8\u65CB\u8F6C\u8F66\u8EAB:"Drag to rotate the bike",\u5149\u5899\u751F\u5B58:"Light Wall Survival",\u89C2\u6218:"Spectate",\u56DE\u653E:"Replays",\u7ECF\u5178\u6218\u672F:"Classic tactics","\u5168\u90E8\u9009\u81EA\u6B63\u5E38\u53D1\u8F66\u7684 AI \u5BF9\u5C40\u3002\u6253\u5F00\u7247\u6BB5\u53EF\u4ECE\u53D1\u8F66\u5F00\u59CB\u89C2\u6218\u3002":"All clips come from standard AI matches. Open a clip to watch from the start.",\u5173\u95ED:"Close","\u5168\u573A\u7531 AI \u9A7E\u9A76":"All riders are AI-controlled",\u968F\u65F6\u63A5\u624B\u81EA\u5DF1\u7684\u8D5B\u8F66:"Take over while your rider is in play",\u5F00\u5C40\u89C2\u6218:"Spectate",\u751F\u5B58\u699C:"Scores",\u8F66\u961F\u6218:"Team Battle",\u5355\u8F66\u7A81\u56F4:"Breakout",\u81EA\u7531\u751F\u5B58:"Free-for-All",\u8FDB\u5165\u7ADE\u6280\u573A:"Enter Arena",\u56DE\u8F66:"ENTER",\u7CBE\u5F69\u56DE\u653E:"Highlights",\u7ECF\u5178\u56DE\u653E:"Classic replay",\u7A7A\u4E2D\u622A\u51FB:"Air intercept",\u53EF\u63A5\u7BA1\u89C2\u6218:"Watch & Take Over",\u9A7E\u9A76\u6307\u5357:"Rider Guide",\u5207\u6362\u8D5B\u5236:"Change mode",\u96BE\u5EA6:"Difficulty",\u8F66\u8EAB\u6D82\u88C5:"Paint",\u62D6\u52A8\u65CB\u8F6C:"DRAG TO ROTATE","\u753B\u8D28 G":"Quality G",\u753B\u8D28:"Quality",\u81EA\u52A8:"Auto",\u58F0\u97F3:"Sound","\u58F0\u97F3 M":"Sound M",\u5168\u5C4F:"Fullscreen","\u5168\u5C4F F":"Fullscreen F",\u6218\u672F\u663E\u793A:"Tactics",\u5207\u6362\u8F66\u624B:"Next rider","\u5207\u6362\u64AD\u653E\u901F\u5EA6 [Y]":"Playback speed [Y]",\u770B\u5939\u51FB:"Jump to pincer","\u6682\u505C Esc":"Pause Esc",\u5207\u6362\u89C6\u89D2:"Switch camera","\u5207\u6362\u89C6\u89D2 C":"Switch camera C","\u6218\u672F\u5730\u56FE Z":"Tactical map Z",\u6218\u672F\u5730\u56FE:"Map","\u6218\u672F\u4FEF\u89C6 X":"Overhead view X",\u6218\u672F\u4FEF\u89C6:"Overhead",\u51B2\u523A:"Boost",\u8F6C\u5411:"Steer",\u52A0\u901F:"Gas",\u5239\u8F66:"Brake",\u7A7A\u683C:"Space",\u817E\u8DC3:"Jump",\u89C6\u89D2:"Camera",\u5B8C\u5168\u51FB\u6BC1:"Destroyed","\u5DE6\u53F3\u6ED1\u52A8\u8F6C\u5411\uFF0C\u677E\u5F00\u56DE\u6B63":"Slide left or right to steer. Release to center.",\u8DEF\u7EBF\u56DE\u653E:"Route replay","\u56DE\u8F66 \u21B5":"ENTER \u21B5",\u91CD\u65B0\u5F00\u59CB:"Restart",\u8FD4\u56DE\u8F66\u5E93:"Garage",\u6218\u672F\u4E0E\u8DEF\u7EBF\u56DE\u653E:"Tactics and route replay","\u5173\u95ED\u3000ESC":"Close ESC",\u5168\u573A\u8F66\u624B\u4E0E\u8F68\u8FF9:"Riders and tracks","\u5207\u6362\u8F66\u961F\u6A21\u5F0F Q":"Cycle squad mode Q",\u8F66\u624B:"Rider",\u67E5\u770B\u65F6\u95F4:"Replay time",\u8DEF\u7EBF\u7C7B\u578B:"Route type",\u884C\u9A76\u8DEF\u7EBF:"Tracks",\u5149\u5899\u8DEF\u7EBF:"Light walls",\u56DE\u653E\u89C6\u89D2:"Replay camera",\u5BFC\u64AD:"Director",\u4E3B\u89D2\u8DDF\u8F66:"Follow rider",\u7B2C\u4E00\u4EBA\u79F0:"First person",\u4FEF\u89C6:"Overhead",\u89C2\u770B\u5168\u5C40:"Full match","\u8FD4\u56DE\u7ED3\u7B97\u3000ESC":"Results ESC",\u7CBE\u5F69\u7247\u6BB5:"Highlight clip",\u6682\u505C:"Pause",\u4ECE\u5934\u770B:"Restart",\u91CD\u70B9\u6162\u653E:"Slow highlights",\u518D\u6B21\u4FDD\u5B58:"Save again","\u5BFC\u51FA MP4":"Export MP4","RIFT\u3000 //\u3000 \u6B63\u5728\u88C5\u914D\u8D5B\u8F66":"RIFT  //  Assembling bikes",\u590D\u5236\u94FE\u63A5:"Copy link",\u6B63\u5728\u52A0\u8F7D\u7ADE\u6280\u573A:"Loading arena",\u91CD\u65B0\u52A0\u8F7D:"Retry","\u8BF7\u5F00\u542F JavaScript \u540E\u5237\u65B0\u9875\u9762\u3002":"Enable JavaScript and reload."};function Ug(){if(document.documentElement.lang=np,bs)return;document.title=document.title.replace("\u5149\u5899\u751F\u5B58","Light Wall Survival");for(let n of document.querySelectorAll('meta[name=description],meta[property="og:description"]'))n.content="Ride across three levels, jump light walls and coordinate with your squad. Play, spectate or watch highlights.";let t=document.querySelector('meta[property="og:title"]');t&&(t.content=document.title);let e=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);for(;e.nextNode();){let n=e.currentNode;if(n.parentElement.tagName==="SCRIPT")continue;let i=n.data.trim();Object.hasOwn(Du,i)&&(n.data=n.data.replace(i,Du[i]))}for(let n of document.querySelectorAll("[title],[aria-label]"))for(let i of["title","aria-label"]){let r=n.getAttribute(i);Object.hasOwn(Du,r)&&n.setAttribute(i,Du[r])}}var Ww={\u534F\u540C\u4F5C\u6218:"Team play",\u4E24\u7FFC\u5939\u903C:"Pincer",\u7A7A\u4E2D\u62E6\u622A:"Air intercept",\u8FD1\u8DDD\u5C01\u9501:"Close block",\u8DC3\u5899\u7A81\u56F4:"Wall vault",\u8FDE\u7EED\u5C01\u9501:"Streak",\u7A81\u56F4\u53CD\u51FB:"Counter",\u51B3\u80DC\u5C01\u9501:"Winning block",\u6DF7\u6218\u622A\u51FB:"Melee intercept",\u7A7A\u4E2D\u53CC\u622A:"Double air intercept",\u6211\u7684\u51FA\u5C40:"My elimination",\u51B3\u80DC:"Match point"};function Xr(t){return bs?t:t.split(" \xB7 ").map(e=>Ww[e]??e).join(" \xB7 ")}function Nu(t){return t+(bs?" \u6BB5":t===1?" clip":" clips")}function Fg(t,e,n,i){let r=new Set,s=new Map,o=0,a=0,l=null,c=0;function u(y){if(l?.id!==y.pointerId)return;let _=(y.clientX-l.center)/l.travel,v=Math.min(1,Math.max(0,(Math.abs(_)-.14)/.86)),M=v?Math.sign(_)*v*(.65+.35*v):0;c!==M&&(c=M,i.style.setProperty("--turn",c),i.setAttribute("aria-valuenow",Math.round(c*100)))}function h(){l&&(l=null,c=0,i.classList.remove("down"),i.style.removeProperty("--turn"),i.setAttribute("aria-valuenow","0"))}i&&(i.onpointerdown=y=>{if(y.preventDefault(),l||!e()||y.button!==0)return;let{left:_,width:v}=i.getBoundingClientRect();i.setPointerCapture(y.pointerId),l={id:y.pointerId,center:_+v/2,travel:v*.33},i.classList.add("down"),u(y)},i.onpointermove=u,i.onpointerup=i.onpointercancel=i.onlostpointercapture=y=>{l?.id===y.pointerId&&h()});function d(y){(y==="KeyS"||y==="ArrowDown")&&n()&&(a=.067),(y==="Space"||y==="KeyE")&&(o=.17)}function f(y){e()&&(r.add(y),d(y))}function m(y,_){if(r.has(y)||r.has(_))return!0;for(let{dataset:v}of s.values())if(v.key===y||v.key===_)return!0;return!1}for(let y of t){y.onpointerdown=v=>{v.preventDefault(),e()&&(y.setPointerCapture(v.pointerId),s.set(v.pointerId,y),d(y.dataset.key),y.classList.add("down"))};let _=v=>{s.get(v.pointerId)===y&&(s.delete(v.pointerId),[...s.values()].includes(y)||y.classList.remove("down"))};y.onpointerup=y.onpointercancel=y.onlostpointercapture=_}function x(){h(),a=o=0,r.clear();for(let y of s.values())y.classList.remove("down");s.clear()}function g(){return{steer:c||+m("ArrowRight","KeyD")-m("ArrowLeft","KeyA"),gas:m("ArrowUp","KeyW"),brake:m("ArrowDown","KeyS")||a>0,jump:o>0,boost:m("ShiftLeft","ShiftRight")}}function p(y,_,v){a>0&&(a=Math.max(0,a-_),a||(y.brake=m("KeyS","ArrowDown"))),y.jump&&(o=v>5.96?0:Math.max(0,o-_),y.jump=o>0)}return{down:f,up:y=>r.delete(y),clear:x,read:g,advance:p}}var fx=0,Op=1,hx=2;var Bp=1,dx=2,Sr=3,tr=0,Pn=1,Ut=2,ss=0,$r=1,zn=2,Vp=3,Hp=4,px=5,Ns=100,mx=101,gx=102,xx=103,vx=104,yx=200,_x=201,Mx=202,wx=203,hf=204,df=205,Sx=206,Tx=207,Ax=208,Ex=209,bx=210,Cx=211,Rx=212,Ix=213,kx=214,Of=0,Wa=1,Bf=2,_o=3,Vf=4,Hf=5,Gf=6,Wf=7,Gp=0,Px=1,zx=2,os=0,Lx=1,Dx=2,Nx=3,Ux=4,Fx=5,Ox=6,Bx=7;var Wp=300,Io=301,ko=302,Xf=303,qf=304,Sc=306,Na=1e3,Ls=1001,pf=1002,fi=1003,Vx=1004;var Tc=1005;var nr=1006,Yf=1007;var Vs=1008;var Tr=1009,Xp=1010,qp=1011,Xa=1012,jf=1013,Ar=1014,ir=1015,qa=1016,Zf=1017,Kf=1018,Ya=1020,Yp=35902,jp=35899,Zp=1021,Kp=1022,Bi=1023,Ua=1026,ja=1027,Jf=1028,$f=1029,Jp=1030,Qf=1031;var eh=1033,Ac=33776,Ec=33777,bc=33778,Cc=33779,th=35840,nh=35841,ih=35842,rh=35843,sh=36196,oh=37492,ah=37496,lh=37808,ch=37809,uh=37810,fh=37811,hh=37812,dh=37813,ph=37814,mh=37815,gh=37816,xh=37817,vh=37818,yh=37819,_h=37820,Mh=37821,wh=36492,Sh=36494,Th=36495,Ah=36283,Eh=36284,bh=36285,Ch=36286;var ic=2300,mf=2301,ff=2302,Ip=2400,kp=2401,Pp=2402;var Hx=3200,Gx=3201;var Wx=0,Xx=1,as="",An="srgb",Mo="srgb-linear",rc="linear",Dt="srgb";var yo=7680;var zp=519,qx=512,Yx=513,jx=514,$p=515,Zx=516,Kx=517,Jx=518,$x=519,gf=35044,Po=35048;var Qp="300 es",er=2e3,sc=2001;var Qr=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let n=this._listeners;if(n===void 0)return;let i=n[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ip=Math.PI/180,xf=180/Math.PI;function Ds(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(On[t&255]+On[t>>8&255]+On[t>>16&255]+On[t>>24&255]+"-"+On[e&255]+On[e>>8&255]+"-"+On[e>>16&15|64]+On[e>>24&255]+"-"+On[n&63|128]+On[n>>8&255]+"-"+On[n>>16&255]+On[n>>24&255]+On[i&255]+On[i>>8&255]+On[i>>16&255]+On[i>>24&255]).toLowerCase()}function yt(t,e,n){return Math.max(e,Math.min(n,t))}function Xw(t,e){return(t%e+e)%e}function rp(t,e,n){return(1-n)*t+n*e}function Mr(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Vt(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var Ke=class t{constructor(e=0,n=0){t.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=yt(this.x,e.x,n.x),this.y=yt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=yt(this.x,e,n),this.y=yt(this.y,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(yt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},es=class{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3],d=s[o+0],f=s[o+1],m=s[o+2],x=s[o+3];if(a===0){e[n+0]=l,e[n+1]=c,e[n+2]=u,e[n+3]=h;return}if(a===1){e[n+0]=d,e[n+1]=f,e[n+2]=m,e[n+3]=x;return}if(h!==x||l!==d||c!==f||u!==m){let g=1-a,p=l*d+c*f+u*m+h*x,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let M=Math.sqrt(_),T=Math.atan2(M,p*y);g=Math.sin(g*T)/M,a=Math.sin(a*T)/M}let v=a*y;if(l=l*g+d*v,c=c*g+f*v,u=u*g+m*v,h=h*g+x*v,g===1-a){let M=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=M,c*=M,u*=M,h*=M}}e[n]=l,e[n+1]=c,e[n+2]=u,e[n+3]=h}static multiplyQuaternionsFlat(e,n,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[o],d=s[o+1],f=s[o+2],m=s[o+3];return e[n]=a*m+u*h+l*f-c*d,e[n+1]=l*m+u*d+c*h-a*f,e[n+2]=c*m+u*f+a*d-l*h,e[n+3]=u*m-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),h=a(s/2),d=l(i/2),f=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"YZX":this._x=d*u*h+c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h-d*f*m;break;case"XZY":this._x=d*u*h-c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],c=n[2],u=n[6],h=n[10],d=i+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(i>a&&i>h){let f=2*Math.sqrt(1+i-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-i-h);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-i-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,l=n._y,c=n._z,u=n._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-n;return this._w=f*o+n*this._w,this._x=f*i+n*this._x,this._y=f*r+n*this._y,this._z=f*s+n*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-n)*u)/c,d=Math.sin(n*u)/c;return this._w=o*h+this._w*d,this._x=i*h+this._x*d,this._y=r*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class t{constructor(e=0,n=0,i=0){t.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Og.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Og.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*n-s*r),h=2*(s*i-o*n);return this.x=n+l*c+o*h-a*u,this.y=i+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=yt(this.x,e.x,n.x),this.y=yt(this.y,e.y,n.y),this.z=yt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=yt(this.x,e,n),this.y=yt(this.y,e,n),this.z=yt(this.z,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(yt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return sp.copy(this).projectOnVector(e),this.sub(sp)}reflect(e){return this.sub(sp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sp=new Y,Og=new es,ft=class t{constructor(e,n,i,r,s,o,a,l,c){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c)}set(e,n,i,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=n,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],f=i[5],m=i[8],x=r[0],g=r[3],p=r[6],y=r[1],_=r[4],v=r[7],M=r[2],T=r[5],E=r[8];return s[0]=o*x+a*y+l*M,s[3]=o*g+a*_+l*T,s[6]=o*p+a*v+l*E,s[1]=c*x+u*y+h*M,s[4]=c*g+u*_+h*T,s[7]=c*p+u*v+h*E,s[2]=d*x+f*y+m*M,s[5]=d*g+f*_+m*T,s[8]=d*p+f*v+m*E,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return n*o*u-n*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*s,f=c*s-o*l,m=n*h+i*d+r*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=h*x,e[1]=(r*c-u*i)*x,e[2]=(a*i-r*o)*x,e[3]=d*x,e[4]=(u*n-r*l)*x,e[5]=(r*s-a*n)*x,e[6]=f*x,e[7]=(i*l-c*n)*x,e[8]=(o*n-i*s)*x,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+n,0,0,1),this}scale(e,n){return this.premultiply(op.makeScale(e,n)),this}rotate(e){return this.premultiply(op.makeRotation(-e)),this}translate(e,n){return this.premultiply(op.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},op=new ft;function em(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function oc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Qx(){let t=oc("canvas");return t.style.display="block",t}var Bg={};function Fa(t){t in Bg||(Bg[t]=!0,console.warn(t))}function ev(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}var Vg=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hg=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qw(){let t={enabled:!0,workingColorSpace:Mo,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Dt&&(r.r=Jr(r.r),r.g=Jr(r.g),r.b=Jr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Dt&&(r.r=Da(r.r),r.g=Da(r.g),r.b=Da(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===as?rc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Fa("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Fa("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Mo]:{primaries:e,whitePoint:i,transfer:rc,toXYZ:Vg,fromXYZ:Hg,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:e,whitePoint:i,transfer:Dt,toXYZ:Vg,fromXYZ:Hg,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:An}}}),t}var bt=qw();function Jr(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Da(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var va,vf=class{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{va===void 0&&(va=oc("canvas")),va.width=e.width,va.height=e.height;let r=va.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=va}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=oc("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Jr(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Jr(n[i]/255)*255):n[i]=Jr(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Yw=0,Oa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yw++}),this.uuid=Ds(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?e.set(n.displayHeight,n.displayWidth,0):n!==null?e.set(n.width,n.height,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(ap(r[o].image)):s.push(ap(r[o]))}else s=ap(r);i.url=s}return n||(e.images[this.uuid]=i),i}};function ap(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?vf.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var jw=0,lp=new Y,Zn=class t extends Qr{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=Ls,r=Ls,s=nr,o=Vs,a=Bi,l=Tr,c=t.DEFAULT_ANISOTROPY,u=as){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jw++}),this.uuid=Ds(),this.name="",this.source=new Oa(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(lp).x}get height(){return this.source.getSize(lp).y}get depth(){return this.source.getSize(lp).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let n in e){let i=e[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Na:e.x=e.x-Math.floor(e.x);break;case Ls:e.x=e.x<0?0:1;break;case pf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Na:e.y=e.y-Math.floor(e.y);break;case Ls:e.y=e.y<0?0:1;break;case pf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zn.DEFAULT_IMAGE=null;Zn.DEFAULT_MAPPING=Wp;Zn.DEFAULT_ANISOTROPY=1;var Zt=class t{constructor(e=0,n=0,i=0,r=1){t.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let _=(c+1)/2,v=(f+1)/2,M=(p+1)/2,T=(u+d)/4,E=(h+x)/4,b=(m+g)/4;return _>v&&_>M?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=T/i,s=E/i):v>M?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=T/r,s=b/r):M<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),i=E/s,r=b/s),this.set(i,r,s,n),this}let y=Math.sqrt((g-m)*(g-m)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(h-x)/y,this.z=(d-u)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=yt(this.x,e.x,n.x),this.y=yt(this.y,e.y,n.y),this.z=yt(this.z,e.z,n.z),this.w=yt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=yt(this.x,e,n),this.y=yt(this.y,e,n),this.z=yt(this.z,e,n),this.w=yt(this.w,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(yt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yf=class extends Qr{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nr,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Zt(0,0,e,n),this.scissorTest=!1,this.viewport=new Zt(0,0,e,n);let r={width:e,height:n,depth:i.depth},s=new Zn(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let n={minFilter:nr,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let r=Object.assign({},e.textures[n].image);this.textures[n].source=new Oa(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fi=class extends yf{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},ac=class extends Zn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=fi,this.minFilter=fi,this.wrapR=Ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var _f=class extends Zn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=fi,this.minFilter=fi,this.wrapR=Ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Oi=class{constructor(e=new Y(1/0,1/0,1/0),n=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Ji.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Ji.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=Ji.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ji):Ji.fromBufferAttribute(s,o),Ji.applyMatrix4(e.matrixWorld),this.expandByPoint(Ji);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Uu.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Uu.copy(i.boundingBox)),Uu.applyMatrix4(e.matrixWorld),this.union(Uu)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ji),Ji.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Yl),Fu.subVectors(this.max,Yl),ya.subVectors(e.a,Yl),_a.subVectors(e.b,Yl),Ma.subVectors(e.c,Yl),Cs.subVectors(_a,ya),Rs.subVectors(Ma,_a),mo.subVectors(ya,Ma);let n=[0,-Cs.z,Cs.y,0,-Rs.z,Rs.y,0,-mo.z,mo.y,Cs.z,0,-Cs.x,Rs.z,0,-Rs.x,mo.z,0,-mo.x,-Cs.y,Cs.x,0,-Rs.y,Rs.x,0,-mo.y,mo.x,0];return!cp(n,ya,_a,Ma,Fu)||(n=[1,0,0,0,1,0,0,0,1],!cp(n,ya,_a,Ma,Fu))?!1:(Ou.crossVectors(Cs,Rs),n=[Ou.x,Ou.y,Ou.z],cp(n,ya,_a,Ma,Fu))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ji).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ji).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qr=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Ji=new Y,Uu=new Oi,ya=new Y,_a=new Y,Ma=new Y,Cs=new Y,Rs=new Y,mo=new Y,Yl=new Y,Fu=new Y,Ou=new Y,go=new Y;function cp(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){go.fromArray(t,s);let a=r.x*Math.abs(go.x)+r.y*Math.abs(go.y)+r.z*Math.abs(go.z),l=e.dot(go),c=n.dot(go),u=i.dot(go);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Zw=new Oi,jl=new Y,up=new Y,Kn=class{constructor(e=new Y,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):Zw.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;jl.subVectors(e,this.center);let n=jl.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(jl,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(up.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(jl.copy(e.center).add(up)),this.expandByPoint(jl.copy(e.center).sub(up))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Yr=new Y,fp=new Y,Bu=new Y,Is=new Y,hp=new Y,Vu=new Y,dp=new Y,wo=class{constructor(e=new Y,n=new Y(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yr)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=Yr.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Yr.copy(this.origin).addScaledVector(this.direction,n),Yr.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){fp.copy(e).add(n).multiplyScalar(.5),Bu.copy(n).sub(e).normalize(),Is.copy(this.origin).sub(fp);let s=e.distanceTo(n)*.5,o=-this.direction.dot(Bu),a=Is.dot(this.direction),l=-Is.dot(Bu),c=Is.lengthSq(),u=Math.abs(1-o*o),h,d,f,m;if(u>0)if(h=o*l-a,d=o*a-l,m=s*u,h>=0)if(d>=-m)if(d<=m){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-m?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c):d<=m?(h=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(fp).addScaledVector(Bu,d),f}intersectSphere(e,n){Yr.subVectors(e.center,this.origin);let i=Yr.dot(this.direction),r=Yr.dot(Yr)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Yr)!==null}intersectTriangle(e,n,i,r,s){hp.subVectors(n,e),Vu.subVectors(i,e),dp.crossVectors(hp,Vu);let o=this.direction.dot(dp),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Is.subVectors(this.origin,e);let l=a*this.direction.dot(Vu.crossVectors(Is,Vu));if(l<0)return null;let c=a*this.direction.dot(hp.cross(Is));if(c<0||l+c>o)return null;let u=-a*Is.dot(dp);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pt=class t{constructor(e,n,i,r,s,o,a,l,c,u,h,d,f,m,x,g){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c,u,h,d,f,m,x,g)}set(e,n,i,r,s,o,a,l,c,u,h,d,f,m,x,g){let p=this.elements;return p[0]=e,p[4]=n,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){let n=this.elements,i=e.elements,r=1/wa.setFromMatrixColumn(e,0).length(),s=1/wa.setFromMatrixColumn(e,1).length(),o=1/wa.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=o*u,f=o*h,m=a*u,x=a*h;n[0]=l*u,n[4]=-l*h,n[8]=c,n[1]=f+m*c,n[5]=d-x*c,n[9]=-a*l,n[2]=x-d*c,n[6]=m+f*c,n[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,m=c*u,x=c*h;n[0]=d+x*a,n[4]=m*a-f,n[8]=o*c,n[1]=o*h,n[5]=o*u,n[9]=-a,n[2]=f*a-m,n[6]=x+d*a,n[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,m=c*u,x=c*h;n[0]=d-x*a,n[4]=-o*h,n[8]=m+f*a,n[1]=f+m*a,n[5]=o*u,n[9]=x-d*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,m=a*u,x=a*h;n[0]=l*u,n[4]=m*c-f,n[8]=d*c+x,n[1]=l*h,n[5]=x*c+d,n[9]=f*c-m,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,m=a*l,x=a*c;n[0]=l*u,n[4]=x-d*h,n[8]=m*h+f,n[1]=h,n[5]=o*u,n[9]=-a*u,n[2]=-c*u,n[6]=f*h+m,n[10]=d-x*h}else if(e.order==="XZY"){let d=o*l,f=o*c,m=a*l,x=a*c;n[0]=l*u,n[4]=-h,n[8]=c*u,n[1]=d*h+x,n[5]=o*u,n[9]=f*h-m,n[2]=m*h-f,n[6]=a*u,n[10]=x*h+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kw,e,Jw)}lookAt(e,n,i){let r=this.elements;return Mi.subVectors(e,n),Mi.lengthSq()===0&&(Mi.z=1),Mi.normalize(),ks.crossVectors(i,Mi),ks.lengthSq()===0&&(Math.abs(i.z)===1?Mi.x+=1e-4:Mi.z+=1e-4,Mi.normalize(),ks.crossVectors(i,Mi)),ks.normalize(),Hu.crossVectors(Mi,ks),r[0]=ks.x,r[4]=Hu.x,r[8]=Mi.x,r[1]=ks.y,r[5]=Hu.y,r[9]=Mi.y,r[2]=ks.z,r[6]=Hu.z,r[10]=Mi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],f=i[13],m=i[2],x=i[6],g=i[10],p=i[14],y=i[3],_=i[7],v=i[11],M=i[15],T=r[0],E=r[4],b=r[8],A=r[12],S=r[1],C=r[5],P=r[9],D=r[13],O=r[2],G=r[6],L=r[10],I=r[14],R=r[3],V=r[7],B=r[11],J=r[15];return s[0]=o*T+a*S+l*O+c*R,s[4]=o*E+a*C+l*G+c*V,s[8]=o*b+a*P+l*L+c*B,s[12]=o*A+a*D+l*I+c*J,s[1]=u*T+h*S+d*O+f*R,s[5]=u*E+h*C+d*G+f*V,s[9]=u*b+h*P+d*L+f*B,s[13]=u*A+h*D+d*I+f*J,s[2]=m*T+x*S+g*O+p*R,s[6]=m*E+x*C+g*G+p*V,s[10]=m*b+x*P+g*L+p*B,s[14]=m*A+x*D+g*I+p*J,s[3]=y*T+_*S+v*O+M*R,s[7]=y*E+_*C+v*G+M*V,s[11]=y*b+_*P+v*L+M*B,s[15]=y*A+_*D+v*I+M*J,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+s*l*h-r*c*h-s*a*d+i*c*d+r*a*f-i*l*f)+x*(+n*l*f-n*c*d+s*o*d-r*o*f+r*c*u-s*l*u)+g*(+n*c*h-n*a*f-s*o*h+i*o*f+s*a*u-i*c*u)+p*(-r*a*u-n*l*h+n*a*d+r*o*h-i*o*d+i*l*u)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],y=h*g*c-x*d*c+x*l*f-a*g*f-h*l*p+a*d*p,_=m*d*c-u*g*c-m*l*f+o*g*f+u*l*p-o*d*p,v=u*x*c-m*h*c+m*a*f-o*x*f-u*a*p+o*h*p,M=m*h*l-u*x*l-m*a*d+o*x*d+u*a*g-o*h*g,T=n*y+i*_+r*v+s*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/T;return e[0]=y*E,e[1]=(x*d*s-h*g*s-x*r*f+i*g*f+h*r*p-i*d*p)*E,e[2]=(a*g*s-x*l*s+x*r*c-i*g*c-a*r*p+i*l*p)*E,e[3]=(h*l*s-a*d*s-h*r*c+i*d*c+a*r*f-i*l*f)*E,e[4]=_*E,e[5]=(u*g*s-m*d*s+m*r*f-n*g*f-u*r*p+n*d*p)*E,e[6]=(m*l*s-o*g*s-m*r*c+n*g*c+o*r*p-n*l*p)*E,e[7]=(o*d*s-u*l*s+u*r*c-n*d*c-o*r*f+n*l*f)*E,e[8]=v*E,e[9]=(m*h*s-u*x*s-m*i*f+n*x*f+u*i*p-n*h*p)*E,e[10]=(o*x*s-m*a*s+m*i*c-n*x*c-o*i*p+n*a*p)*E,e[11]=(u*a*s-o*h*s-u*i*c+n*h*c+o*i*f-n*a*f)*E,e[12]=M*E,e[13]=(u*x*r-m*h*r+m*i*d-n*x*d-u*i*g+n*h*g)*E,e[14]=(m*a*r-o*x*r-m*i*l+n*x*l+o*i*g-n*a*g)*E,e[15]=(o*h*r-u*a*r+u*i*l-n*h*l-o*i*d+n*a*d)*E,this}scale(e){let n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){let r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,c=s+s,u=o+o,h=a+a,d=s*c,f=s*u,m=s*h,x=o*u,g=o*h,p=a*h,y=l*c,_=l*u,v=l*h,M=i.x,T=i.y,E=i.z;return r[0]=(1-(x+p))*M,r[1]=(f+v)*M,r[2]=(m-_)*M,r[3]=0,r[4]=(f-v)*T,r[5]=(1-(d+p))*T,r[6]=(g+y)*T,r[7]=0,r[8]=(m+_)*E,r[9]=(g-y)*E,r[10]=(1-(d+x))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){let r=this.elements,s=wa.set(r[0],r[1],r[2]).length(),o=wa.set(r[4],r[5],r[6]).length(),a=wa.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],$i.copy(this);let c=1/s,u=1/o,h=1/a;return $i.elements[0]*=c,$i.elements[1]*=c,$i.elements[2]*=c,$i.elements[4]*=u,$i.elements[5]*=u,$i.elements[6]*=u,$i.elements[8]*=h,$i.elements[9]*=h,$i.elements[10]*=h,n.setFromRotationMatrix($i),i.x=s,i.y=o,i.z=a,this}makePerspective(e,n,i,r,s,o,a=er,l=!1){let c=this.elements,u=2*s/(n-e),h=2*s/(i-r),d=(n+e)/(n-e),f=(i+r)/(i-r),m,x;if(l)m=s/(o-s),x=o*s/(o-s);else if(a===er)m=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===sc)m=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=er,l=!1){let c=this.elements,u=2/(n-e),h=2/(i-r),d=-(n+e)/(n-e),f=-(i+r)/(i-r),m,x;if(l)m=1/(o-s),x=o/(o-s);else if(a===er)m=-2/(o-s),x=-(o+s)/(o-s);else if(a===sc)m=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},wa=new Y,$i=new Pt,Kw=new Y(0,0,0),Jw=new Y(1,1,1),ks=new Y,Hu=new Y,Mi=new Y,Gg=new Pt,Wg=new es,wr=class t{constructor(e=0,n=0,i=0,r=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],d=r[6],f=r[10];switch(n){case"XYZ":this._y=Math.asin(yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-yt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Gg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gg,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Wg.setFromEuler(this),this.setFromQuaternion(Wg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wr.DEFAULT_ORDER="XYZ";var lc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},$w=0,Xg=new Y,Sa=new es,jr=new Pt,Gu=new Y,Zl=new Y,Qw=new Y,e2=new es,qg=new Y(1,0,0),Yg=new Y(0,1,0),jg=new Y(0,0,1),Zg={type:"added"},t2={type:"removed"},Ta={type:"childadded",child:null},pp={type:"childremoved",child:null},Vn=class t extends Qr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$w++}),this.uuid=Ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new Y,n=new wr,i=new es,r=new Y(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Pt},normalMatrix:{value:new ft}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Sa.setFromAxisAngle(e,n),this.quaternion.multiply(Sa),this}rotateOnWorldAxis(e,n){return Sa.setFromAxisAngle(e,n),this.quaternion.premultiply(Sa),this}rotateX(e){return this.rotateOnAxis(qg,e)}rotateY(e){return this.rotateOnAxis(Yg,e)}rotateZ(e){return this.rotateOnAxis(jg,e)}translateOnAxis(e,n){return Xg.copy(e).applyQuaternion(this.quaternion),this.position.add(Xg.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(qg,e)}translateY(e){return this.translateOnAxis(Yg,e)}translateZ(e){return this.translateOnAxis(jg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(jr.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Gu.copy(e):Gu.set(e,n,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Zl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jr.lookAt(Zl,Gu,this.up):jr.lookAt(Gu,Zl,this.up),this.quaternion.setFromRotationMatrix(jr),r&&(jr.extractRotation(r.matrixWorld),Sa.setFromRotationMatrix(jr),this.quaternion.premultiply(Sa.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zg),Ta.child=e,this.dispatchEvent(Ta),Ta.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(t2),pp.child=e,this.dispatchEvent(pp),pp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),jr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),jr.multiply(e.parent.matrixWorld)),e.applyMatrix4(jr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zg),Ta.child=e,this.dispatchEvent(Ta),Ta.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zl,e,Qw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zl,e2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(n){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Vn.DEFAULT_UP=new Y(0,1,0);Vn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qi=new Y,Zr=new Y,mp=new Y,Kr=new Y,Aa=new Y,Ea=new Y,Kg=new Y,gp=new Y,xp=new Y,vp=new Y,yp=new Zt,_p=new Zt,Mp=new Zt,Ui=class t{constructor(e=new Y,n=new Y,i=new Y){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),Qi.subVectors(e,n),r.cross(Qi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){Qi.subVectors(r,n),Zr.subVectors(i,n),mp.subVectors(e,n);let o=Qi.dot(Qi),a=Qi.dot(Zr),l=Qi.dot(mp),c=Zr.dot(Zr),u=Zr.dot(mp),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,m=(o*u-a*l)*d;return s.set(1-f-m,m,f)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Kr)===null?!1:Kr.x>=0&&Kr.y>=0&&Kr.x+Kr.y<=1}static getInterpolation(e,n,i,r,s,o,a,l){return this.getBarycoord(e,n,i,r,Kr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Kr.x),l.addScaledVector(o,Kr.y),l.addScaledVector(a,Kr.z),l)}static getInterpolatedAttribute(e,n,i,r,s,o){return yp.setScalar(0),_p.setScalar(0),Mp.setScalar(0),yp.fromBufferAttribute(e,n),_p.fromBufferAttribute(e,i),Mp.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(yp,s.x),o.addScaledVector(_p,s.y),o.addScaledVector(Mp,s.z),o}static isFrontFacing(e,n,i,r){return Qi.subVectors(i,n),Zr.subVectors(e,n),Qi.cross(Zr).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qi.subVectors(this.c,this.b),Zr.subVectors(this.a,this.b),Qi.cross(Zr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return t.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,r=this.b,s=this.c,o,a;Aa.subVectors(r,i),Ea.subVectors(s,i),gp.subVectors(e,i);let l=Aa.dot(gp),c=Ea.dot(gp);if(l<=0&&c<=0)return n.copy(i);xp.subVectors(e,r);let u=Aa.dot(xp),h=Ea.dot(xp);if(u>=0&&h<=u)return n.copy(r);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),n.copy(i).addScaledVector(Aa,o);vp.subVectors(e,s);let f=Aa.dot(vp),m=Ea.dot(vp);if(m>=0&&f<=m)return n.copy(s);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),n.copy(i).addScaledVector(Ea,a);let g=u*m-f*h;if(g<=0&&h-u>=0&&f-m>=0)return Kg.subVectors(s,r),a=(h-u)/(h-u+(f-m)),n.copy(r).addScaledVector(Kg,a);let p=1/(g+x+d);return o=x*p,a=d*p,n.copy(i).addScaledVector(Aa,o).addScaledVector(Ea,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},tv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ps={h:0,s:0,l:0},Wu={h:0,s:0,l:0};function wp(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var Ze=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=An){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=bt.workingColorSpace){return this.r=e,this.g=n,this.b=i,bt.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=bt.workingColorSpace){if(e=Xw(e,1),n=yt(n,0,1),i=yt(i,0,1),n===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=wp(o,s,e+1/3),this.g=wp(o,s,e),this.b=wp(o,s,e-1/3)}return bt.colorSpaceToWorking(this,r),this}setStyle(e,n=An){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=An){let i=tv[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Jr(e.r),this.g=Jr(e.g),this.b=Jr(e.b),this}copyLinearToSRGB(e){return this.r=Da(e.r),this.g=Da(e.g),this.b=Da(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=An){return bt.workingToColorSpace(Bn.copy(this),e),Math.round(yt(Bn.r*255,0,255))*65536+Math.round(yt(Bn.g*255,0,255))*256+Math.round(yt(Bn.b*255,0,255))}getHexString(e=An){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=bt.workingColorSpace){bt.workingToColorSpace(Bn.copy(this),n);let i=Bn.r,r=Bn.g,s=Bn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,n=bt.workingColorSpace){return bt.workingToColorSpace(Bn.copy(this),n),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=An){bt.workingToColorSpace(Bn.copy(this),e);let n=Bn.r,i=Bn.g,r=Bn.b;return e!==An?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(Ps),this.setHSL(Ps.h+e,Ps.s+n,Ps.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Ps),e.getHSL(Wu);let i=rp(Ps.h,Wu.h,n),r=rp(Ps.s,Wu.s,n),s=rp(Ps.l,Wu.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bn=new Ze;Ze.NAMES=tv;var n2=0,ts=class extends Qr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:n2++}),this.uuid=Ds(),this.name="",this.type="Material",this.blending=$r,this.side=tr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hf,this.blendDst=df,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=_o,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yo,this.stencilZFail=yo,this.stencilZPass=yo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==$r&&(i.blending=this.blending),this.side!==tr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==hf&&(i.blendSrc=this.blendSrc),this.blendDst!==df&&(i.blendDst=this.blendDst),this.blendEquation!==Ns&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==_o&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zp&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==yo&&(i.stencilFail=this.stencilFail),this.stencilZFail!==yo&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==yo&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(n){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ns=class extends ts{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wr,this.combine=Gp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var pn=new Y,Xu=new Ke,i2=0,an=class{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:i2++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=gf,this.updateRanges=[],this.gpuType=ir,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Xu.fromBufferAttribute(this,n),Xu.applyMatrix3(e),this.setXY(n,Xu.x,Xu.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)pn.fromBufferAttribute(this,n),pn.applyMatrix3(e),this.setXYZ(n,pn.x,pn.y,pn.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)pn.fromBufferAttribute(this,n),pn.applyMatrix4(e),this.setXYZ(n,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)pn.fromBufferAttribute(this,n),pn.applyNormalMatrix(e),this.setXYZ(n,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)pn.fromBufferAttribute(this,n),pn.transformDirection(e),this.setXYZ(n,pn.x,pn.y,pn.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=Mr(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=Vt(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Mr(n,this.array)),n}setX(e,n){return this.normalized&&(n=Vt(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Mr(n,this.array)),n}setY(e,n){return this.normalized&&(n=Vt(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Mr(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Vt(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Mr(n,this.array)),n}setW(e,n){return this.normalized&&(n=Vt(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=Vt(n,this.array),i=Vt(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=Vt(n,this.array),i=Vt(i,this.array),r=Vt(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=Vt(n,this.array),i=Vt(i,this.array),r=Vt(r,this.array),s=Vt(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==gf&&(e.usage=this.usage),e}};var So=class extends an{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var cc=class extends an{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var Tt=class extends an{constructor(e,n,i){super(new Float32Array(e),n,i)}},r2=0,Ni=new Pt,Sp=new Vn,ba=new Y,wi=new Oi,Kl=new Oi,Tn=new Y,Nt=class t extends Qr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:r2++}),this.uuid=Ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(em(e)?cc:So)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ft().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ni.makeRotationFromQuaternion(e),this.applyMatrix4(Ni),this}rotateX(e){return Ni.makeRotationX(e),this.applyMatrix4(Ni),this}rotateY(e){return Ni.makeRotationY(e),this.applyMatrix4(Ni),this}rotateZ(e){return Ni.makeRotationZ(e),this.applyMatrix4(Ni),this}translate(e,n,i){return Ni.makeTranslation(e,n,i),this.applyMatrix4(Ni),this}scale(e,n,i){return Ni.makeScale(e,n,i),this.applyMatrix4(Ni),this}lookAt(e){return Sp.lookAt(e),Sp.updateMatrix(),this.applyMatrix4(Sp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ba).negate(),this.translate(ba.x,ba.y,ba.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Tt(i,3))}else{let i=Math.min(e.length,n.count);for(let r=0;r<i;r++){let s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){let s=n[i];wi.setFromBufferAttribute(s),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,wi.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,wi.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(wi.min),this.boundingBox.expandByPoint(wi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){let i=this.boundingSphere.center;if(wi.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){let a=n[s];Kl.setFromBufferAttribute(a),this.morphTargetsRelative?(Tn.addVectors(wi.min,Kl.min),wi.expandByPoint(Tn),Tn.addVectors(wi.max,Kl.max),wi.expandByPoint(Tn)):(wi.expandByPoint(Kl.min),wi.expandByPoint(Kl.max))}wi.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Tn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Tn));if(n)for(let s=0,o=n.length;s<o;s++){let a=n[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Tn.fromBufferAttribute(a,c),l&&(ba.fromBufferAttribute(e,c),Tn.add(ba)),r=Math.max(r,i.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,r=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new an(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let b=0;b<i.count;b++)a[b]=new Y,l[b]=new Y;let c=new Y,u=new Y,h=new Y,d=new Ke,f=new Ke,m=new Ke,x=new Y,g=new Y;function p(b,A,S){c.fromBufferAttribute(i,b),u.fromBufferAttribute(i,A),h.fromBufferAttribute(i,S),d.fromBufferAttribute(s,b),f.fromBufferAttribute(s,A),m.fromBufferAttribute(s,S),u.sub(c),h.sub(c),f.sub(d),m.sub(d);let C=1/(f.x*m.y-m.x*f.y);isFinite(C)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(C),g.copy(h).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(C),a[b].add(x),a[A].add(x),a[S].add(x),l[b].add(g),l[A].add(g),l[S].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let b=0,A=y.length;b<A;++b){let S=y[b],C=S.start,P=S.count;for(let D=C,O=C+P;D<O;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let _=new Y,v=new Y,M=new Y,T=new Y;function E(b){M.fromBufferAttribute(r,b),T.copy(M);let A=a[b];_.copy(A),_.sub(M.multiplyScalar(M.dot(A))).normalize(),v.crossVectors(T,A);let C=v.dot(l[b])<0?-1:1;o.setXYZW(b,_.x,_.y,_.z,C)}for(let b=0,A=y.length;b<A;++b){let S=y[b],C=S.start,P=S.count;for(let D=C,O=C+P;D<O;D+=3)E(e.getX(D+0)),E(e.getX(D+1)),E(e.getX(D+2))}}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new an(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let r=new Y,s=new Y,o=new Y,a=new Y,l=new Y,c=new Y,u=new Y,h=new Y;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);r.fromBufferAttribute(n,m),s.fromBufferAttribute(n,x),o.fromBufferAttribute(n,g),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=n.count;d<f;d+=3)r.fromBufferAttribute(n,d+0),s.fromBufferAttribute(n,d+1),o.fromBufferAttribute(n,d+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Tn.fromBufferAttribute(e,n),Tn.normalize(),e.setXYZ(n,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let p=0;p<u;p++)d[m++]=c[f++]}return new an(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);n.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,i);l.push(f)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(n))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(n));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jg=new Pt,xo=new wo,qu=new Kn,$g=new Y,Yu=new Y,ju=new Y,Zu=new Y,Tp=new Y,Ku=new Y,Qg=new Y,Ju=new Y,ln=class extends Vn{constructor(e=new Nt,n=new ns){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Ku.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],h=s[l];u!==0&&(Tp.fromBufferAttribute(h,e),o?Ku.addScaledVector(Tp,u):Ku.addScaledVector(Tp.sub(n),u))}n.add(Ku)}return n}raycast(e,n){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),qu.copy(i.boundingSphere),qu.applyMatrix4(s),xo.copy(e.ray).recast(e.near),!(qu.containsPoint(xo.origin)===!1&&(xo.intersectSphere(qu,$g)===null||xo.origin.distanceToSquared($g)>(e.far-e.near)**2))&&(Jg.copy(s).invert(),xo.copy(e.ray).applyMatrix4(Jg),!(i.boundingBox!==null&&xo.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,xo)))}_computeIntersections(e,n,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),_=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,M=_;v<M;v+=3){let T=a.getX(v),E=a.getX(v+1),b=a.getX(v+2);r=$u(this,p,e,i,c,u,h,T,E,b),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let y=a.getX(g),_=a.getX(g+1),v=a.getX(g+2);r=$u(this,o,e,i,c,u,h,y,_,v),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),_=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,M=_;v<M;v+=3){let T=v,E=v+1,b=v+2;r=$u(this,p,e,i,c,u,h,T,E,b),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let y=g,_=g+1,v=g+2;r=$u(this,o,e,i,c,u,h,y,_,v),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}}};function s2(t,e,n,i,r,s,o,a){let l;if(e.side===Pn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===tr,a),l===null)return null;Ju.copy(a),Ju.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(Ju);return c<n.near||c>n.far?null:{distance:c,point:Ju.clone(),object:t}}function $u(t,e,n,i,r,s,o,a,l,c){t.getVertexPosition(a,Yu),t.getVertexPosition(l,ju),t.getVertexPosition(c,Zu);let u=s2(t,e,n,i,Yu,ju,Zu,Qg);if(u){let h=new Y;Ui.getBarycoord(Qg,Yu,ju,Zu,h),r&&(u.uv=Ui.getInterpolatedAttribute(r,a,l,c,h,new Ke)),s&&(u.uv1=Ui.getInterpolatedAttribute(s,a,l,c,h,new Ke)),o&&(u.normal=Ui.getInterpolatedAttribute(o,a,l,c,h,new Y),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new Y,materialIndex:0};Ui.getNormal(Yu,ju,Zu,d.normal),u.face=d,u.barycoord=h}return u}var Ba=class t extends Nt{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;m("z","y","x",-1,-1,i,n,e,o,s,0),m("z","y","x",1,-1,i,n,-e,o,s,1),m("x","z","y",1,1,e,i,n,r,o,2),m("x","z","y",1,-1,e,i,-n,r,o,3),m("x","y","z",1,-1,e,n,i,r,s,4),m("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Tt(c,3)),this.setAttribute("normal",new Tt(u,3)),this.setAttribute("uv",new Tt(h,2));function m(x,g,p,y,_,v,M,T,E,b,A){let S=v/E,C=M/b,P=v/2,D=M/2,O=T/2,G=E+1,L=b+1,I=0,R=0,V=new Y;for(let B=0;B<L;B++){let J=B*C-D;for(let te=0;te<G;te++){let se=te*S-P;V[x]=se*y,V[g]=J*_,V[p]=O,c.push(V.x,V.y,V.z),V[x]=0,V[g]=0,V[p]=T>0?1:-1,u.push(V.x,V.y,V.z),h.push(te/E),h.push(1-B/b),I+=1}}for(let B=0;B<b;B++)for(let J=0;J<E;J++){let te=d+J+G*B,se=d+J+G*(B+1),Te=d+(J+1)+G*(B+1),pe=d+(J+1)+G*B;l.push(te,se,pe),l.push(se,Te,pe),R+=6}a.addGroup(f,R,A),f+=R,d+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function zo(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function Hn(t){let e={};for(let n=0;n<t.length;n++){let i=zo(t[n]);for(let r in i)e[r]=i[r]}return e}function o2(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function tm(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}var nv={clone:zo,merge:Hn},a2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,l2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vn=class extends ts{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=a2,this.fragmentShader=l2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zo(e.uniforms),this.uniformsGroups=o2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},uc=class extends Vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=er,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zs=new Y,ex=new Ke,tx=new Ke,En=class extends uc{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=xf*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ip*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xf*2*Math.atan(Math.tan(ip*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){zs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zs.x,zs.y).multiplyScalar(-e/zs.z),zs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zs.x,zs.y).multiplyScalar(-e/zs.z)}getViewSize(e,n){return this.getViewBounds(e,ex,tx),n.subVectors(tx,ex)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(ip*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},Ca=-90,Ra=1,Mf=class extends Vn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new En(Ca,Ra,e,n);r.layers=this.layers,this.add(r);let s=new En(Ca,Ra,e,n);s.layers=this.layers,this.add(s);let o=new En(Ca,Ra,e,n);o.layers=this.layers,this.add(o);let a=new En(Ca,Ra,e,n);a.layers=this.layers,this.add(a);let l=new En(Ca,Ra,e,n);l.layers=this.layers,this.add(l);let c=new En(Ca,Ra,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(let c of n)this.remove(c);if(e===er)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===sc)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,s),e.setRenderTarget(i,1,r),e.render(n,o),e.setRenderTarget(i,2,r),e.render(n,a),e.setRenderTarget(i,3,r),e.render(n,l),e.setRenderTarget(i,4,r),e.render(n,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(n,u),e.setRenderTarget(h,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},fc=class extends Zn{constructor(e=[],n=Io,i,r,s,o,a,l,c,u){super(e,n,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wf=class extends Fi{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new fc(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ba(5,5,5),s=new vn({name:"CubemapFromEquirect",uniforms:zo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pn,blending:ss});s.uniforms.tEquirect.value=n;let o=new ln(r,s),a=n.minFilter;return n.minFilter===Vs&&(n.minFilter=nr),new Mf(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}},xn=class extends Vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},c2={type:"move"},Va=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=n.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(c2)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new xn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}};var To=class extends Vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wr,this.environmentIntensity=1,this.environmentRotation=new wr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}},Us=class{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=gf,this.updateRanges=[],this.version=0,this.uuid=Ds()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=n.array[i+r];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ds()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ds()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},jn=new Y,is=class t{constructor(e,n,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)jn.fromBufferAttribute(this,n),jn.applyMatrix4(e),this.setXYZ(n,jn.x,jn.y,jn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)jn.fromBufferAttribute(this,n),jn.applyNormalMatrix(e),this.setXYZ(n,jn.x,jn.y,jn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)jn.fromBufferAttribute(this,n),jn.transformDirection(e),this.setXYZ(n,jn.x,jn.y,jn.z);return this}getComponent(e,n){let i=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(i=Mr(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=Vt(i,this.array)),this.data.array[e*this.data.stride+this.offset+n]=i,this}setX(e,n){return this.normalized&&(n=Vt(n,this.array)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=Vt(n,this.array)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=Vt(n,this.array)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=Vt(n,this.array)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=Mr(n,this.array)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=Mr(n,this.array)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=Mr(n,this.array)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=Mr(n,this.array)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=Vt(n,this.array),i=Vt(i,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=Vt(n,this.array),i=Vt(i,this.array),r=Vt(r,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=Vt(n,this.array),i=Vt(i,this.array),r=Vt(r,this.array),s=Vt(s,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return new an(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new t(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},rs=class extends ts{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ia,Jl=new Y,ka=new Y,Pa=new Y,za=new Ke,$l=new Ke,iv=new Pt,Qu=new Y,Ql=new Y,ef=new Y,nx=new Ke,Ap=new Ke,ix=new Ke,Fs=class extends Vn{constructor(e=new rs){if(super(),this.isSprite=!0,this.type="Sprite",Ia===void 0){Ia=new Nt;let n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Us(n,5);Ia.setIndex([0,1,2,0,2,3]),Ia.setAttribute("position",new is(i,3,0,!1)),Ia.setAttribute("uv",new is(i,2,3,!1))}this.geometry=Ia,this.material=e,this.center=new Ke(.5,.5),this.count=1}raycast(e,n){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ka.setFromMatrixScale(this.matrixWorld),iv.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Pa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ka.multiplyScalar(-Pa.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;tf(Qu.set(-.5,-.5,0),Pa,o,ka,r,s),tf(Ql.set(.5,-.5,0),Pa,o,ka,r,s),tf(ef.set(.5,.5,0),Pa,o,ka,r,s),nx.set(0,0),Ap.set(1,0),ix.set(1,1);let a=e.ray.intersectTriangle(Qu,Ql,ef,!1,Jl);if(a===null&&(tf(Ql.set(-.5,.5,0),Pa,o,ka,r,s),Ap.set(0,1),a=e.ray.intersectTriangle(Qu,ef,Ql,!1,Jl),a===null))return;let l=e.ray.origin.distanceTo(Jl);l<e.near||l>e.far||n.push({distance:l,point:Jl.clone(),uv:Ui.getInterpolation(Jl,Qu,Ql,ef,nx,Ap,ix,new Ke),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function tf(t,e,n,i,r,s){za.subVectors(t,n).addScalar(.5).multiply(i),r!==void 0?($l.x=s*za.x-r*za.y,$l.y=r*za.x+s*za.y):$l.copy(za),t.copy(e),t.x+=$l.x,t.y+=$l.y,t.applyMatrix4(iv)}var Sf=class extends Zn{constructor(e=null,n=1,i=1,r,s,o,a,l,c=fi,u=fi,h,d){super(null,o,a,l,c,u,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hc=class extends an{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},La=new Pt,rx=new Pt,nf=[],sx=new Oi,u2=new Pt,ec=new ln,tc=new Kn,dc=class extends ln{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new hc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,u2)}computeBoundingBox(){let e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,La),sx.copy(e.boundingBox).applyMatrix4(La),this.boundingBox.union(sx)}computeBoundingSphere(){let e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,La),tc.copy(e.boundingSphere).applyMatrix4(La),this.boundingSphere.union(tc)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,n){n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){let i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,n){let i=this.matrixWorld,r=this.count;if(ec.geometry=this.geometry,ec.material=this.material,ec.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tc.copy(this.boundingSphere),tc.applyMatrix4(i),e.ray.intersectsSphere(tc)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,La),rx.multiplyMatrices(i,La),ec.matrixWorld=rx,ec.raycast(e,nf);for(let o=0,a=nf.length;o<a;o++){let l=nf[o];l.instanceId=s,l.object=this,n.push(l)}nf.length=0}}setColorAt(e,n){this.instanceColor===null&&(this.instanceColor=new hc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,n){n.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,n){let i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Sf(new Float32Array(r*this.count),r,this.count,Jf,ir));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ep=new Y,f2=new Y,h2=new ft,_r=class{constructor(e=new Y(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let r=Ep.subVectors(i,n).cross(f2.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){let i=e.delta(Ep),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||h2.getNormalMatrix(e),r=this.coplanarPoint(Ep).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},vo=new Kn,d2=new Ke(.5,.5),rf=new Y,Ao=class{constructor(e=new _r,n=new _r,i=new _r,r=new _r,s=new _r,o=new _r){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=er,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],d=s[6],f=s[7],m=s[8],x=s[9],g=s[10],p=s[11],y=s[12],_=s[13],v=s[14],M=s[15];if(r[0].setComponents(c-o,f-u,p-m,M-y).normalize(),r[1].setComponents(c+o,f+u,p+m,M+y).normalize(),r[2].setComponents(c+a,f+h,p+x,M+_).normalize(),r[3].setComponents(c-a,f-h,p-x,M-_).normalize(),i)r[4].setComponents(l,d,g,v).normalize(),r[5].setComponents(c-l,f-d,p-g,M-v).normalize();else if(r[4].setComponents(c-l,f-d,p-g,M-v).normalize(),n===er)r[5].setComponents(c+l,f+d,p+g,M+v).normalize();else if(n===sc)r[5].setComponents(l,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vo)}intersectsSprite(e){vo.center.set(0,0,0);let n=d2.distanceTo(e.center);return vo.radius=.7071067811865476+n,vo.applyMatrix4(e.matrixWorld),this.intersectsSphere(vo)}intersectsSphere(e){let n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let r=n[i];if(rf.x=r.normal.x>0?e.max.x:e.min.x,rf.y=r.normal.y>0?e.max.y:e.min.y,rf.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(rf)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Tf=class extends ts{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ox=new Pt,Lp=new wo,sf=new Kn,of=new Y,pc=class extends Vn{constructor(e=new Nt,n=new Tf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),sf.copy(i.boundingSphere),sf.applyMatrix4(r),sf.radius+=s,e.ray.intersectsSphere(sf)===!1)return;ox.copy(r).invert(),Lp.copy(e.ray).applyMatrix4(ox);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,x=f;m<x;m++){let g=c.getX(m);of.fromBufferAttribute(h,g),ax(of,g,l,r,e,n,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let m=d,x=f;m<x;m++)of.fromBufferAttribute(h,m),ax(of,m,l,r,e,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function ax(t,e,n,i,r,s,o){let a=Lp.distanceSqToPoint(t);if(a<n){let l=new Y;Lp.closestPointToPoint(t,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Jn=class extends Zn{constructor(e,n,i,r,s,o,a,l,c){super(e,n,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Eo=class extends Zn{constructor(e,n,i=Ar,r,s,o,a=fi,l=fi,c,u=Ua,h=1){if(u!==Ua&&u!==ja)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:n,depth:h};super(d,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Oa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},mc=class extends Zn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Af=class t extends Nt{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};let s=[],o=[];a(r),c(i),u(),this.setAttribute("position",new Tt(s,3)),this.setAttribute("normal",new Tt(s.slice(),3)),this.setAttribute("uv",new Tt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new Y,v=new Y,M=new Y;for(let T=0;T<n.length;T+=3)f(n[T+0],_),f(n[T+1],v),f(n[T+2],M),l(_,v,M,y)}function l(y,_,v,M){let T=M+1,E=[];for(let b=0;b<=T;b++){E[b]=[];let A=y.clone().lerp(v,b/T),S=_.clone().lerp(v,b/T),C=T-b;for(let P=0;P<=C;P++)P===0&&b===T?E[b][P]=A:E[b][P]=A.clone().lerp(S,P/C)}for(let b=0;b<T;b++)for(let A=0;A<2*(T-b)-1;A++){let S=Math.floor(A/2);A%2===0?(d(E[b][S+1]),d(E[b+1][S]),d(E[b][S])):(d(E[b][S+1]),d(E[b+1][S+1]),d(E[b+1][S]))}}function c(y){let _=new Y;for(let v=0;v<s.length;v+=3)_.x=s[v+0],_.y=s[v+1],_.z=s[v+2],_.normalize().multiplyScalar(y),s[v+0]=_.x,s[v+1]=_.y,s[v+2]=_.z}function u(){let y=new Y;for(let _=0;_<s.length;_+=3){y.x=s[_+0],y.y=s[_+1],y.z=s[_+2];let v=g(y)/2/Math.PI+.5,M=p(y)/Math.PI+.5;o.push(v,1-M)}m(),h()}function h(){for(let y=0;y<o.length;y+=6){let _=o[y+0],v=o[y+2],M=o[y+4],T=Math.max(_,v,M),E=Math.min(_,v,M);T>.9&&E<.1&&(_<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),M<.2&&(o[y+4]+=1))}}function d(y){s.push(y.x,y.y,y.z)}function f(y,_){let v=y*3;_.x=e[v+0],_.y=e[v+1],_.z=e[v+2]}function m(){let y=new Y,_=new Y,v=new Y,M=new Y,T=new Ke,E=new Ke,b=new Ke;for(let A=0,S=0;A<s.length;A+=9,S+=6){y.set(s[A+0],s[A+1],s[A+2]),_.set(s[A+3],s[A+4],s[A+5]),v.set(s[A+6],s[A+7],s[A+8]),T.set(o[S+0],o[S+1]),E.set(o[S+2],o[S+3]),b.set(o[S+4],o[S+5]),M.copy(y).add(_).add(v).divideScalar(3);let C=g(M);x(T,S+0,y,C),x(E,S+2,_,C),x(b,S+4,v,C)}}function x(y,_,v,M){M<0&&y.x===1&&(o[_]=y.x-1),v.x===0&&v.z===0&&(o[_]=M/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.vertices,e.indices,e.radius,e.details)}};var Ef=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,n){let i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,r=this.getPoint(0),s=0;n.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){let i=this.getLengths(),r=0,s=i.length,o;n?o=n:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let u=i[r],d=i[r+1]-u,f=(o-u)/d;return(r+f)/(s-1)}getTangent(e,n){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=n||(o.isVector2?new Ke:new Y);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,n){let i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){let i=new Y,r=[],s=[],o=[],a=new Y,l=new Pt;for(let f=0;f<=e;f++){let m=f/e;r[f]=this.getTangentAt(m,new Y)}s[0]=new Y,o[0]=new Y;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(yt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(r[f],s[f])}if(n===!0){let f=Math.acos(yt(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],f*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function nm(){let t=0,e=0,n=0,i=0;function r(s,o,a,l){t=s,e=a,n=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let d=(o-s)/c-(a-s)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,r(o,a,d,f)},calc:function(s){let o=s*s,a=o*s;return t+e*s+n*o+i*a}}}var af=new Y,bp=new nm,Cp=new nm,Rp=new nm,gc=class extends Ef{constructor(e=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=r}getPoint(e,n=new Y){let i=n,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(af.subVectors(r[0],r[1]).add(r[0]),c=af);let h=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(af.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=af),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),bp.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,m,x,g),Cp.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,m,x,g),Rp.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,m,x,g)}else this.curveType==="catmullrom"&&(bp.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Cp.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Rp.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return i.set(bp.calc(l),Cp.calc(l),Rp.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let r=this.points[n];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(new Y().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function p2(t,e,n=2){let i=e&&e.length,r=i?e[0]*n:t.length,s=rv(t,0,r,n,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=y2(t,e,s,n)),t.length>80*n){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let d=n;d<r;d+=n){let f=t[d],m=t[d+1];f<a&&(a=f),m<l&&(l=m),f>u&&(u=f),m>h&&(h=m)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return xc(s,o,n,a,l,c,0),o}function rv(t,e,n,i,r){let s;if(r===I2(t,e,n,i)>0)for(let o=e;o<n;o+=i)s=lx(o/i|0,t[o],t[o+1],s);else for(let o=n-i;o>=e;o-=i)s=lx(o/i|0,t[o],t[o+1],s);return s&&Ha(s,s.next)&&(yc(s),s=s.next),s}function bo(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(Ha(n,n.next)||en(n.prev,n,n.next)===0)){if(yc(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function xc(t,e,n,i,r,s,o){if(!t)return;!o&&s&&T2(t,i,r,s);let a=t;for(;t.prev!==t.next;){let l=t.prev,c=t.next;if(s?g2(t,i,r,s):m2(t)){e.push(l.i,t.i,c.i),yc(t),t=c.next,a=c.next;continue}if(t=c,t===a){o?o===1?(t=x2(bo(t),e),xc(t,e,n,i,r,s,2)):o===2&&v2(t,e,n,i,r,s):xc(bo(t),e,n,i,r,s,1);break}}}function m2(t){let e=t.prev,n=t,i=t.next;if(en(e,n,i)>=0)return!1;let r=e.x,s=n.x,o=i.x,a=e.y,l=n.y,c=i.y,u=Math.min(r,s,o),h=Math.min(a,l,c),d=Math.max(r,s,o),f=Math.max(a,l,c),m=i.next;for(;m!==e;){if(m.x>=u&&m.x<=d&&m.y>=h&&m.y<=f&&nc(r,a,s,l,o,c,m.x,m.y)&&en(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function g2(t,e,n,i){let r=t.prev,s=t,o=t.next;if(en(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,u=r.y,h=s.y,d=o.y,f=Math.min(a,l,c),m=Math.min(u,h,d),x=Math.max(a,l,c),g=Math.max(u,h,d),p=Dp(f,m,e,n,i),y=Dp(x,g,e,n,i),_=t.prevZ,v=t.nextZ;for(;_&&_.z>=p&&v&&v.z<=y;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==r&&_!==o&&nc(a,u,l,h,c,d,_.x,_.y)&&en(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==r&&v!==o&&nc(a,u,l,h,c,d,v.x,v.y)&&en(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==r&&_!==o&&nc(a,u,l,h,c,d,_.x,_.y)&&en(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==r&&v!==o&&nc(a,u,l,h,c,d,v.x,v.y)&&en(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function x2(t,e){let n=t;do{let i=n.prev,r=n.next.next;!Ha(i,r)&&ov(i,n,n.next,r)&&vc(i,r)&&vc(r,i)&&(e.push(i.i,n.i,r.i),yc(n),yc(n.next),n=t=r),n=n.next}while(n!==t);return bo(n)}function v2(t,e,n,i,r,s){let o=t;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&b2(o,a)){let l=av(o,a);o=bo(o,o.next),l=bo(l,l.next),xc(o,e,n,i,r,s,0),xc(l,e,n,i,r,s,0);return}a=a.next}o=o.next}while(o!==t)}function y2(t,e,n,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,l=s<o-1?e[s+1]*i:t.length,c=rv(t,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(E2(c))}r.sort(_2);for(let s=0;s<r.length;s++)n=M2(r[s],n);return n}function _2(t,e){let n=t.x-e.x;if(n===0&&(n=t.y-e.y,n===0)){let i=(t.next.y-t.y)/(t.next.x-t.x),r=(e.next.y-e.y)/(e.next.x-e.x);n=i-r}return n}function M2(t,e){let n=w2(t,e);if(!n)return e;let i=av(n,t);return bo(i,i.next),bo(n,n.next)}function w2(t,e){let n=e,i=t.x,r=t.y,s=-1/0,o;if(Ha(t,n))return n;do{if(Ha(t,n.next))return n.next;if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){let h=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(h<=i&&h>s&&(s=h,o=n.x<n.next.x?n:n.next,h===i))return o}n=n.next}while(n!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;n=o;do{if(i>=n.x&&n.x>=l&&i!==n.x&&sv(r<c?i:s,r,l,c,r<c?s:i,r,n.x,n.y)){let h=Math.abs(r-n.y)/(i-n.x);vc(n,t)&&(h<u||h===u&&(n.x>o.x||n.x===o.x&&S2(o,n)))&&(o=n,u=h)}n=n.next}while(n!==a);return o}function S2(t,e){return en(t.prev,t,e.prev)<0&&en(e.next,t,t.next)<0}function T2(t,e,n,i){let r=t;do r.z===0&&(r.z=Dp(r.x,r.y,e,n,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==t);r.prevZ.nextZ=null,r.prevZ=null,A2(r)}function A2(t){let e,n=1;do{let i=t,r;t=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<n&&(a++,o=o.nextZ,!!o);c++);let l=n;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:t=r,r.prevZ=s,s=r;i=o}s.nextZ=null,n*=2}while(e>1);return t}function Dp(t,e,n,i,r){return t=(t-n)*r|0,e=(e-i)*r|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function E2(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function sv(t,e,n,i,r,s,o,a){return(r-o)*(e-a)>=(t-o)*(s-a)&&(t-o)*(i-a)>=(n-o)*(e-a)&&(n-o)*(s-a)>=(r-o)*(i-a)}function nc(t,e,n,i,r,s,o,a){return!(t===o&&e===a)&&sv(t,e,n,i,r,s,o,a)}function b2(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!C2(t,e)&&(vc(t,e)&&vc(e,t)&&R2(t,e)&&(en(t.prev,t,e.prev)||en(t,e.prev,e))||Ha(t,e)&&en(t.prev,t,t.next)>0&&en(e.prev,e,e.next)>0)}function en(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function Ha(t,e){return t.x===e.x&&t.y===e.y}function ov(t,e,n,i){let r=cf(en(t,e,n)),s=cf(en(t,e,i)),o=cf(en(n,i,t)),a=cf(en(n,i,e));return!!(r!==s&&o!==a||r===0&&lf(t,n,e)||s===0&&lf(t,i,e)||o===0&&lf(n,t,i)||a===0&&lf(n,e,i))}function lf(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function cf(t){return t>0?1:t<0?-1:0}function C2(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&ov(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function vc(t,e){return en(t.prev,t,t.next)<0?en(t,e,t.next)>=0&&en(t,t.prev,e)>=0:en(t,e,t.prev)<0||en(t,t.next,e)<0}function R2(t,e){let n=t,i=!1,r=(t.x+e.x)/2,s=(t.y+e.y)/2;do n.y>s!=n.next.y>s&&n.next.y!==n.y&&r<(n.next.x-n.x)*(s-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function av(t,e){let n=Np(t.i,t.x,t.y),i=Np(e.i,e.x,e.y),r=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function lx(t,e,n,i){let r=Np(t,e,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function yc(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function Np(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function I2(t,e,n,i){let r=0;for(let s=e,o=n-i;s<n;s+=i)r+=(t[o]-t[s])*(t[s+1]+t[o+1]),o=s;return r}var Up=class{static triangulate(e,n,i=2){return p2(e,n,i)}},Co=class t{static area(e){let n=e.length,i=0;for(let r=n-1,s=0;s<n;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return t.area(e)<0}static triangulateShape(e,n){let i=[],r=[],s=[];cx(e),ux(i,e);let o=e.length;n.forEach(cx);for(let l=0;l<n.length;l++)r.push(o),o+=n[l].length,ux(i,n[l]);let a=Up.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function cx(t){let e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function ux(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}var _c=class t extends Af{constructor(e=1,n=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,n),this.type="OctahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new t(e.radius,e.detail)}},Si=class t extends Nt{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};let s=e/2,o=n/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,h=e/a,d=n/l,f=[],m=[],x=[],g=[];for(let p=0;p<u;p++){let y=p*d-o;for(let _=0;_<c;_++){let v=_*h-s;m.push(v,-y,0),x.push(0,0,1),g.push(_/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let _=y+c*p,v=y+c*(p+1),M=y+1+c*(p+1),T=y+1+c*p;f.push(_,v,T),f.push(v,M,T)}this.setIndex(f),this.setAttribute("position",new Tt(m,3)),this.setAttribute("normal",new Tt(x,3)),this.setAttribute("uv",new Tt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}};var Mc=class t extends Nt{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new Y,d=new Y,f=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let y=[],_=p/i,v=0;p===0&&o===0?v=.5/n:p===i&&l===Math.PI&&(v=-.5/n);for(let M=0;M<=n;M++){let T=M/n;h.x=-e*Math.cos(r+T*s)*Math.sin(o+_*a),h.y=e*Math.cos(o+_*a),h.z=e*Math.sin(r+T*s)*Math.sin(o+_*a),m.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),g.push(T+v,1-_),y.push(c++)}u.push(y)}for(let p=0;p<i;p++)for(let y=0;y<n;y++){let _=u[p][y+1],v=u[p][y],M=u[p+1][y],T=u[p+1][y+1];(p!==0||o>0)&&f.push(_,v,T),(p!==i-1||l<Math.PI)&&f.push(v,M,T)}this.setIndex(f),this.setAttribute("position",new Tt(m,3)),this.setAttribute("normal",new Tt(x,3)),this.setAttribute("uv",new Tt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var bf=class extends ts{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Cf=class extends ts{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function uf(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function k2(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var Ro=class{constructor(e,n,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,r=n[i],s=n[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=n[++i],e<r)break e}o=n.length;break t}if(!(e>=s)){let a=n[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=n[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<n[a]?o=a:i=a+1}if(r=n[i],s=n[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)n[o]=i[s+o];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Rf=class extends Ro{constructor(e,n,i,r){super(e,n,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ip,endingEnd:Ip}}intervalChanged_(e,n,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case kp:s=e,a=2*n-i;break;case Pp:s=r.length-2,a=n+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case kp:o=e,l=2*i-n;break;case Pp:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=n}let c=(i-n)*.5,u=this.valueSize;this._weightPrev=c/(n-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,n,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-n)/(r-n),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,y=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,_=(-1-f)*g+(1.5+f)*x+.5*m,v=f*g-f*x;for(let M=0;M!==a;++M)s[M]=p*o[u+M]+y*o[c+M]+_*o[l+M]+v*o[h+M];return s}},If=class extends Ro{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-n)/(r-n),h=1-u;for(let d=0;d!==a;++d)s[d]=o[c+d]*h+o[l+d]*u;return s}},kf=class extends Ro{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ti=class{constructor(e,n,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=uf(n,this.TimeBufferType),this.values=uf(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:uf(e.times,Array),values:uf(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new kf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new If(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rf(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let n;switch(e){case ic:n=this.InterpolantFactoryMethodDiscrete;break;case mf:n=this.InterpolantFactoryMethodLinear;break;case ff:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ic;case this.InterpolantFactoryMethodLinear:return mf;case this.InterpolantFactoryMethodSmooth:return ff}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]+=e}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]*=e}return this}trim(e,n){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>n;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&k2(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===ff,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let h=a*i,d=h-i,f=h+i;for(let m=0;m!==i;++m){let x=n[h+m];if(x!==n[d+m]||x!==n[f+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,d=o*i;for(let f=0;f!==i;++f)n[d+f]=n[h+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)n[l+c]=n[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=n.slice(0,o*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,r=new i(this.name,e,n);return r.createInterpolant=this.createInterpolant,r}};Ti.prototype.ValueTypeName="";Ti.prototype.TimeBufferType=Float32Array;Ti.prototype.ValueBufferType=Float32Array;Ti.prototype.DefaultInterpolation=mf;var Os=class extends Ti{constructor(e,n,i){super(e,n,i)}};Os.prototype.ValueTypeName="bool";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=ic;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var Pf=class extends Ti{constructor(e,n,i,r){super(e,n,i,r)}};Pf.prototype.ValueTypeName="color";var zf=class extends Ti{constructor(e,n,i,r){super(e,n,i,r)}};zf.prototype.ValueTypeName="number";var Lf=class extends Ro{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-n)/(r-n),c=e*a;for(let u=c+a;c!==u;c+=4)es.slerpFlat(s,0,o,c-a,o,c,l);return s}},wc=class extends Ti{constructor(e,n,i,r){super(e,n,i,r)}InterpolantFactoryMethodLinear(e){return new Lf(this.times,this.values,this.getValueSize(),e)}};wc.prototype.ValueTypeName="quaternion";wc.prototype.InterpolantFactoryMethodSmooth=void 0;var Bs=class extends Ti{constructor(e,n,i){super(e,n,i)}};Bs.prototype.ValueTypeName="string";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=ic;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Df=class extends Ti{constructor(e,n,i,r){super(e,n,i,r)}};Df.prototype.ValueTypeName="vector";var Nf=class{constructor(e,n,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],m=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},lv=new Nf,Uf=class{constructor(e){this.manager=e!==void 0?e:lv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){let i=this;return new Promise(function(r,s){i.load(e,r,n,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Uf.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ga=class extends uc{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}};var Ff=class extends En{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var im="\\[\\]\\.:\\/",P2=new RegExp("["+im+"]","g"),rm="[^"+im+"]",z2="[^"+im.replace("\\.","")+"]",L2=/((?:WC+[\/:])*)/.source.replace("WC",rm),D2=/(WCOD+)?/.source.replace("WCOD",z2),N2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rm),U2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rm),F2=new RegExp("^"+L2+D2+N2+U2+"$"),O2=["material","materials","bones","map"],Fp=class{constructor(e,n,i){let r=i||Xt.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,r)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},Xt=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(P2,"")}static parseTrackName(e){let n=F2.exec(e);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);O2.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===n||a.uuid===n)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[n++]=i[r]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,r=n.propertyName,s=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xt.Composite=Fp;Xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xt.prototype.GetterByBindingType=[Xt.prototype._getValue_direct,Xt.prototype._getValue_array,Xt.prototype._getValue_arrayElement,Xt.prototype._getValue_toArray];Xt.prototype.SetterByBindingTypeAndVersioning=[[Xt.prototype._setValue_direct,Xt.prototype._setValue_direct_setNeedsUpdate,Xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_array,Xt.prototype._setValue_array_setNeedsUpdate,Xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_arrayElement,Xt.prototype._setValue_arrayElement_setNeedsUpdate,Xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_fromArray,Xt.prototype._setValue_fromArray_setNeedsUpdate,Xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var FI=new Float32Array(1);function sm(t,e,n,i){let r=B2(i);switch(n){case Zp:return t*e;case Jf:return t*e/r.components*r.byteLength;case $f:return t*e/r.components*r.byteLength;case Jp:return t*e*2/r.components*r.byteLength;case Qf:return t*e*2/r.components*r.byteLength;case Kp:return t*e*3/r.components*r.byteLength;case Bi:return t*e*4/r.components*r.byteLength;case eh:return t*e*4/r.components*r.byteLength;case Ac:case Ec:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case bc:case Cc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case nh:case rh:return Math.max(t,16)*Math.max(e,8)/4;case th:case ih:return Math.max(t,8)*Math.max(e,8)/2;case sh:case oh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case ah:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case lh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case ch:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case uh:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case fh:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case hh:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case dh:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case ph:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case mh:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case gh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case xh:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case vh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case yh:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case _h:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Mh:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case wh:case Sh:case Th:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Ah:case Eh:return Math.ceil(t/4)*Math.ceil(e/4)*8;case bh:case Ch:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function B2(t){switch(t){case Tr:case Xp:return{byteLength:1,components:1};case Xa:case qp:case qa:return{byteLength:2,components:1};case Zf:case Kf:return{byteLength:2,components:4};case Ar:case jf:case ir:return{byteLength:4,components:1};case Yp:case jp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Pv(){let t=null,e=!1,n=null,i=null;function r(s,o){n(s,o),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function H2(t){let e=new WeakMap;function n(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=t.createBuffer();t.bindBuffer(l,d),t.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=t.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=t.HALF_FLOAT:f=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=t.SHORT;else if(c instanceof Uint32Array)f=t.UNSIGNED_INT;else if(c instanceof Int32Array)f=t.INT;else if(c instanceof Int8Array)f=t.BYTE;else if(c instanceof Uint8Array)f=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(t.bindBuffer(c,a),h.length===0)t.bufferSubData(c,0,u);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){let m=h[d],x=h[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){let x=h[f];t.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var G2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,W2=`#ifdef USE_ALPHAHASH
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
#endif`,X2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,q2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Y2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,j2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Z2=`#ifdef USE_AOMAP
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
#endif`,K2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,J2=`#ifdef USE_BATCHING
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
#endif`,$2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Q2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,eS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nS=`#ifdef USE_IRIDESCENCE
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
#endif`,iS=`#ifdef USE_BUMPMAP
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
#endif`,rS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,oS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,aS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lS=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,cS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,uS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fS=`#if defined( USE_COLOR_ALPHA )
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
#endif`,hS=`#define PI 3.141592653589793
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
} // validated`,dS=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,pS=`vec3 transformedNormal = objectNormal;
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
#endif`,mS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yS="gl_FragColor = linearToOutputTexel( gl_FragColor );",_S=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,MS=`#ifdef USE_ENVMAP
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
#endif`,wS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,SS=`#ifdef USE_ENVMAP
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
#endif`,TS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,AS=`#ifdef USE_ENVMAP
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
#endif`,ES=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,CS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,RS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,IS=`#ifdef USE_GRADIENTMAP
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
}`,kS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,PS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,LS=`uniform bool receiveShadow;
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
#endif`,DS=`#ifdef USE_ENVMAP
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
#endif`,NS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,US=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,FS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,OS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,BS=`PhysicalMaterial material;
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
#endif`,VS=`struct PhysicalMaterial {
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
}`,HS=`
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
#endif`,GS=`#if defined( RE_IndirectDiffuse )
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
#endif`,WS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,XS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,YS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ZS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,KS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,JS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$S=`#if defined( USE_POINTS_UV )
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
#endif`,QS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,eT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nT=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,iT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rT=`#ifdef USE_MORPHTARGETS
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
#endif`,sT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,aT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fT=`#ifdef USE_NORMALMAP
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
#endif`,hT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_T=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,MT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ST=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,TT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,AT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ET=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bT=`float getShadowMask() {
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
}`,CT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,RT=`#ifdef USE_SKINNING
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
#endif`,IT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kT=`#ifdef USE_SKINNING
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
#endif`,PT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,LT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,DT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,NT=`#ifdef USE_TRANSMISSION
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
#endif`,UT=`#ifdef USE_TRANSMISSION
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
#endif`,FT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,OT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,BT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,VT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,HT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,GT=`uniform sampler2D t2D;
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
}`,WT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,XT=`#ifdef ENVMAP_TYPE_CUBE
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
}`,qT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,YT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jT=`#include <common>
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
}`,ZT=`#if DEPTH_PACKING == 3200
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
}`,KT=`#define DISTANCE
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
}`,JT=`#define DISTANCE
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
}`,$T=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,QT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eA=`uniform float scale;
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
}`,tA=`uniform vec3 diffuse;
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
}`,nA=`#include <common>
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
}`,iA=`uniform vec3 diffuse;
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
}`,rA=`#define LAMBERT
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
}`,sA=`#define LAMBERT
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
}`,oA=`#define MATCAP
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
}`,aA=`#define MATCAP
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
}`,lA=`#define NORMAL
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
}`,cA=`#define NORMAL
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
}`,uA=`#define PHONG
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
}`,fA=`#define PHONG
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
}`,hA=`#define STANDARD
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
}`,dA=`#define STANDARD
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
}`,pA=`#define TOON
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
}`,mA=`#define TOON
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
}`,gA=`uniform float size;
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
}`,xA=`uniform vec3 diffuse;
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
}`,vA=`#include <common>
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
}`,yA=`uniform vec3 color;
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
}`,_A=`uniform float rotation;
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
}`,MA=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:G2,alphahash_pars_fragment:W2,alphamap_fragment:X2,alphamap_pars_fragment:q2,alphatest_fragment:Y2,alphatest_pars_fragment:j2,aomap_fragment:Z2,aomap_pars_fragment:K2,batching_pars_vertex:J2,batching_vertex:$2,begin_vertex:Q2,beginnormal_vertex:eS,bsdfs:tS,iridescence_fragment:nS,bumpmap_pars_fragment:iS,clipping_planes_fragment:rS,clipping_planes_pars_fragment:sS,clipping_planes_pars_vertex:oS,clipping_planes_vertex:aS,color_fragment:lS,color_pars_fragment:cS,color_pars_vertex:uS,color_vertex:fS,common:hS,cube_uv_reflection_fragment:dS,defaultnormal_vertex:pS,displacementmap_pars_vertex:mS,displacementmap_vertex:gS,emissivemap_fragment:xS,emissivemap_pars_fragment:vS,colorspace_fragment:yS,colorspace_pars_fragment:_S,envmap_fragment:MS,envmap_common_pars_fragment:wS,envmap_pars_fragment:SS,envmap_pars_vertex:TS,envmap_physical_pars_fragment:DS,envmap_vertex:AS,fog_vertex:ES,fog_pars_vertex:bS,fog_fragment:CS,fog_pars_fragment:RS,gradientmap_pars_fragment:IS,lightmap_pars_fragment:kS,lights_lambert_fragment:PS,lights_lambert_pars_fragment:zS,lights_pars_begin:LS,lights_toon_fragment:NS,lights_toon_pars_fragment:US,lights_phong_fragment:FS,lights_phong_pars_fragment:OS,lights_physical_fragment:BS,lights_physical_pars_fragment:VS,lights_fragment_begin:HS,lights_fragment_maps:GS,lights_fragment_end:WS,logdepthbuf_fragment:XS,logdepthbuf_pars_fragment:qS,logdepthbuf_pars_vertex:YS,logdepthbuf_vertex:jS,map_fragment:ZS,map_pars_fragment:KS,map_particle_fragment:JS,map_particle_pars_fragment:$S,metalnessmap_fragment:QS,metalnessmap_pars_fragment:eT,morphinstance_vertex:tT,morphcolor_vertex:nT,morphnormal_vertex:iT,morphtarget_pars_vertex:rT,morphtarget_vertex:sT,normal_fragment_begin:oT,normal_fragment_maps:aT,normal_pars_fragment:lT,normal_pars_vertex:cT,normal_vertex:uT,normalmap_pars_fragment:fT,clearcoat_normal_fragment_begin:hT,clearcoat_normal_fragment_maps:dT,clearcoat_pars_fragment:pT,iridescence_pars_fragment:mT,opaque_fragment:gT,packing:xT,premultiplied_alpha_fragment:vT,project_vertex:yT,dithering_fragment:_T,dithering_pars_fragment:MT,roughnessmap_fragment:wT,roughnessmap_pars_fragment:ST,shadowmap_pars_fragment:TT,shadowmap_pars_vertex:AT,shadowmap_vertex:ET,shadowmask_pars_fragment:bT,skinbase_vertex:CT,skinning_pars_vertex:RT,skinning_vertex:IT,skinnormal_vertex:kT,specularmap_fragment:PT,specularmap_pars_fragment:zT,tonemapping_fragment:LT,tonemapping_pars_fragment:DT,transmission_fragment:NT,transmission_pars_fragment:UT,uv_pars_fragment:FT,uv_pars_vertex:OT,uv_vertex:BT,worldpos_vertex:VT,background_vert:HT,background_frag:GT,backgroundCube_vert:WT,backgroundCube_frag:XT,cube_vert:qT,cube_frag:YT,depth_vert:jT,depth_frag:ZT,distanceRGBA_vert:KT,distanceRGBA_frag:JT,equirect_vert:$T,equirect_frag:QT,linedashed_vert:eA,linedashed_frag:tA,meshbasic_vert:nA,meshbasic_frag:iA,meshlambert_vert:rA,meshlambert_frag:sA,meshmatcap_vert:oA,meshmatcap_frag:aA,meshnormal_vert:lA,meshnormal_frag:cA,meshphong_vert:uA,meshphong_frag:fA,meshphysical_vert:hA,meshphysical_frag:dA,meshtoon_vert:pA,meshtoon_frag:mA,points_vert:gA,points_frag:xA,shadow_vert:vA,shadow_frag:yA,sprite_vert:_A,sprite_frag:MA},Ie={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},Er={basic:{uniforms:Hn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:Hn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Ze(0)}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:Hn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:Hn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:Hn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new Ze(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:Hn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:Hn([Ie.points,Ie.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:Hn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:Hn([Ie.common,Ie.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:Hn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:Hn([Ie.sprite,Ie.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distanceRGBA:{uniforms:Hn([Ie.common,Ie.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distanceRGBA_vert,fragmentShader:mt.distanceRGBA_frag},shadow:{uniforms:Hn([Ie.lights,Ie.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};Er.physical={uniforms:Hn([Er.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var Rh={r:0,b:0,g:0},Lo=new wr,wA=new Pt;function SA(t,e,n,i,r,s,o){let a=new Ze(0),l=s===!0?0:1,c,u,h=null,d=0,f=null;function m(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?n:e).get(v)),v}function x(_){let v=!1,M=m(_);M===null?p(a,l):M&&M.isColor&&(p(M,1),v=!0);let T=t.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(t.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function g(_,v){let M=m(v);M&&(M.isCubeTexture||M.mapping===Sc)?(u===void 0&&(u=new ln(new Ba(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:zo(Er.backgroundCube.uniforms),vertexShader:Er.backgroundCube.vertexShader,fragmentShader:Er.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,E,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Lo.copy(v.backgroundRotation),Lo.x*=-1,Lo.y*=-1,Lo.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Lo.y*=-1,Lo.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(wA.makeRotationFromEuler(Lo)),u.material.toneMapped=bt.getTransfer(M.colorSpace)!==Dt,(h!==M||d!==M.version||f!==t.toneMapping)&&(u.material.needsUpdate=!0,h=M,d=M.version,f=t.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new ln(new Si(2,2),new vn({name:"BackgroundMaterial",uniforms:zo(Er.background.uniforms),vertexShader:Er.background.vertexShader,fragmentShader:Er.background.fragmentShader,side:tr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=bt.getTransfer(M.colorSpace)!==Dt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||f!==t.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,f=t.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,v){_.getRGB(Rh,tm(t)),i.buffers.color.setClear(Rh.r,Rh.g,Rh.b,v,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:x,addToRenderList:g,dispose:y}}function TA(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(S,C,P,D,O){let G=!1,L=h(D,P,C);s!==L&&(s=L,c(s.object)),G=f(S,D,P,O),G&&m(S,D,P,O),O!==null&&e.update(O,t.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,v(S,C,P,D),O!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return t.createVertexArray()}function c(S){return t.bindVertexArray(S)}function u(S){return t.deleteVertexArray(S)}function h(S,C,P){let D=P.wireframe===!0,O=i[S.id];O===void 0&&(O={},i[S.id]=O);let G=O[C.id];G===void 0&&(G={},O[C.id]=G);let L=G[D];return L===void 0&&(L=d(l()),G[D]=L),L}function d(S){let C=[],P=[],D=[];for(let O=0;O<n;O++)C[O]=0,P[O]=0,D[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:P,attributeDivisors:D,object:S,attributes:{},index:null}}function f(S,C,P,D){let O=s.attributes,G=C.attributes,L=0,I=P.getAttributes();for(let R in I)if(I[R].location>=0){let B=O[R],J=G[R];if(J===void 0&&(R==="instanceMatrix"&&S.instanceMatrix&&(J=S.instanceMatrix),R==="instanceColor"&&S.instanceColor&&(J=S.instanceColor)),B===void 0||B.attribute!==J||J&&B.data!==J.data)return!0;L++}return s.attributesNum!==L||s.index!==D}function m(S,C,P,D){let O={},G=C.attributes,L=0,I=P.getAttributes();for(let R in I)if(I[R].location>=0){let B=G[R];B===void 0&&(R==="instanceMatrix"&&S.instanceMatrix&&(B=S.instanceMatrix),R==="instanceColor"&&S.instanceColor&&(B=S.instanceColor));let J={};J.attribute=B,B&&B.data&&(J.data=B.data),O[R]=J,L++}s.attributes=O,s.attributesNum=L,s.index=D}function x(){let S=s.newAttributes;for(let C=0,P=S.length;C<P;C++)S[C]=0}function g(S){p(S,0)}function p(S,C){let P=s.newAttributes,D=s.enabledAttributes,O=s.attributeDivisors;P[S]=1,D[S]===0&&(t.enableVertexAttribArray(S),D[S]=1),O[S]!==C&&(t.vertexAttribDivisor(S,C),O[S]=C)}function y(){let S=s.newAttributes,C=s.enabledAttributes;for(let P=0,D=C.length;P<D;P++)C[P]!==S[P]&&(t.disableVertexAttribArray(P),C[P]=0)}function _(S,C,P,D,O,G,L){L===!0?t.vertexAttribIPointer(S,C,P,O,G):t.vertexAttribPointer(S,C,P,D,O,G)}function v(S,C,P,D){x();let O=D.attributes,G=P.getAttributes(),L=C.defaultAttributeValues;for(let I in G){let R=G[I];if(R.location>=0){let V=O[I];if(V===void 0&&(I==="instanceMatrix"&&S.instanceMatrix&&(V=S.instanceMatrix),I==="instanceColor"&&S.instanceColor&&(V=S.instanceColor)),V!==void 0){let B=V.normalized,J=V.itemSize,te=e.get(V);if(te===void 0)continue;let se=te.buffer,Te=te.type,pe=te.bytesPerElement,ee=Te===t.INT||Te===t.UNSIGNED_INT||V.gpuType===jf;if(V.isInterleavedBufferAttribute){let q=V.data,de=q.stride,re=V.offset;if(q.isInstancedInterleavedBuffer){for(let ue=0;ue<R.locationSize;ue++)p(R.location+ue,q.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ue=0;ue<R.locationSize;ue++)g(R.location+ue);t.bindBuffer(t.ARRAY_BUFFER,se);for(let ue=0;ue<R.locationSize;ue++)_(R.location+ue,J/R.locationSize,Te,B,de*pe,(re+J/R.locationSize*ue)*pe,ee)}else{if(V.isInstancedBufferAttribute){for(let q=0;q<R.locationSize;q++)p(R.location+q,V.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let q=0;q<R.locationSize;q++)g(R.location+q);t.bindBuffer(t.ARRAY_BUFFER,se);for(let q=0;q<R.locationSize;q++)_(R.location+q,J/R.locationSize,Te,B,J*pe,J/R.locationSize*q*pe,ee)}}else if(L!==void 0){let B=L[I];if(B!==void 0)switch(B.length){case 2:t.vertexAttrib2fv(R.location,B);break;case 3:t.vertexAttrib3fv(R.location,B);break;case 4:t.vertexAttrib4fv(R.location,B);break;default:t.vertexAttrib1fv(R.location,B)}}}}y()}function M(){b();for(let S in i){let C=i[S];for(let P in C){let D=C[P];for(let O in D)u(D[O].object),delete D[O];delete C[P]}delete i[S]}}function T(S){if(i[S.id]===void 0)return;let C=i[S.id];for(let P in C){let D=C[P];for(let O in D)u(D[O].object),delete D[O];delete C[P]}delete i[S.id]}function E(S){for(let C in i){let P=i[C];if(P[S.id]===void 0)continue;let D=P[S.id];for(let O in D)u(D[O].object),delete D[O];delete P[S.id]}}function b(){A(),o=!0,s!==r&&(s=r,c(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:b,resetDefaultState:A,dispose:M,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function AA(t,e,n){let i;function r(c){i=c}function s(c,u){t.drawArrays(i,c,u),n.update(u,i,1)}function o(c,u,h){h!==0&&(t.drawArraysInstanced(i,c,u,h),n.update(u,i,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let f=0;for(let m=0;m<h;m++)f+=u[m];n.update(f,i,1)}function l(c,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],u[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,h);let m=0;for(let x=0;x<h;x++)m+=u[x]*d[x];n.update(m,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function EA(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(E){return!(E!==Bi&&i.convert(E)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let b=E===qa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Tr&&i.convert(E)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==ir&&!b)}function l(E){if(E==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=n.logarithmicDepthBuffer===!0,d=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),m=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),p=t.getParameter(t.MAX_VERTEX_ATTRIBS),y=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),_=t.getParameter(t.MAX_VARYING_VECTORS),v=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),M=m>0,T=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:M,maxSamples:T}}function bA(t){let e=this,n=null,i=0,r=!1,s=!1,o=new _r,a=new ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||r;return r=d,i=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){n=u(h,d,0)},this.setState=function(h,d,f){let m=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,p=t.get(h);if(!r||m===null||m.length===0||s&&!g)s?u(null):c();else{let y=s?0:i,_=y*4,v=p.clippingState||null;l.value=v,v=u(m,d,_,f);for(let M=0;M!==_;++M)v[M]=n[M];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,m){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,v=f;_!==x;++_,v+=4)o.copy(h[_]).applyMatrix4(y,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function CA(t){let e=new WeakMap;function n(o,a){return a===Xf?o.mapping=Io:a===qf&&(o.mapping=ko),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Xf||a===qf)if(e.has(o)){let l=e.get(o).texture;return n(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new wf(l.height);return c.fromEquirectangularTexture(t,o),e.set(o,c),o.addEventListener("dispose",r),n(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var Ka=4,cv=[.125,.215,.35,.446,.526,.582],Uo=20,om=new Ga,uv=new Ze,am=null,lm=0,cm=0,um=!1,No=(1+Math.sqrt(5))/2,Za=1/No,fv=[new Y(-No,Za,0),new Y(No,Za,0),new Y(-Za,0,No),new Y(Za,0,No),new Y(0,No,-Za),new Y(0,No,Za),new Y(-1,1,-1),new Y(1,1,-1),new Y(-1,1,1),new Y(1,1,1)],RA=new Y,Ph=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,r=100,s={}){let{size:o=256,position:a=RA}=s;am=this._renderer.getRenderTarget(),lm=this._renderer.getActiveCubeFace(),cm=this._renderer.getActiveMipmapLevel(),um=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(am,lm,cm),this._renderer.xr.enabled=um,e.scissorTest=!1,Ih(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Io||e.mapping===ko?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),am=this._renderer.getRenderTarget(),lm=this._renderer.getActiveCubeFace(),cm=this._renderer.getActiveMipmapLevel(),um=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:nr,minFilter:nr,generateMipmaps:!1,type:qa,format:Bi,colorSpace:Mo,depthBuffer:!1},r=hv(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hv(e,n,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=IA(s)),this._blurMaterial=kA(s,e,n)}return r}_compileMaterial(e){let n=new ln(this._lodPlanes[0],e);this._renderer.compile(n,om)}_sceneToCubeUV(e,n,i,r,s){let l=new En(90,1,n,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(uv),h.toneMapping=os,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));let x=new ns({name:"PMREM.Background",side:Pn,depthWrite:!1,depthTest:!1}),g=new ln(new Ba,x),p=!1,y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,p=!0):(x.color.copy(uv),p=!0);for(let _=0;_<6;_++){let v=_%3;v===0?(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[_],s.y,s.z)):v===1?(l.up.set(0,0,c[_]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[_],s.z)):(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[_]));let M=this._cubeSize;Ih(r,v*M,_>2?M:0,M,M),h.setRenderTarget(r),p&&h.render(g,l),h.render(e,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=y}_textureToCubeUV(e,n){let i=this._renderer,r=e.mapping===Io||e.mapping===ko;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=pv()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=dv());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new ln(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Ih(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(o,om)}_applyPMREM(e){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=fv[(r-s-1)%fv.length];this._blur(e,s-1,s,o,a)}n.autoClear=i}_blur(e,n,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,n,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,n,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new ln(this._lodPlanes[r],c),d=c.uniforms,f=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Uo-1),x=s/m,g=isFinite(s)?1+Math.floor(u*x):Uo;g>Uo&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Uo}`);let p=[],y=0;for(let E=0;E<Uo;++E){let b=E/x,A=Math.exp(-b*b/2);p.push(A),E===0?y+=A:E<g&&(y+=2*A)}for(let E=0;E<p.length;E++)p[E]=p[E]/y;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=m,d.mipInt.value=_-i;let v=this._sizeLods[r],M=3*v*(r>_-Ka?r-_+Ka:0),T=4*(this._cubeSize-v);Ih(n,M,T,3*v,2*v),l.setRenderTarget(n),l.render(h,om)}};function IA(t){let e=[],n=[],i=[],r=t,s=t-Ka+1+cv.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);n.push(a);let l=1/a;o>t-Ka?l=cv[o-t+Ka-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,m=6,x=3,g=2,p=1,y=new Float32Array(x*m*f),_=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let T=0;T<f;T++){let E=T%3*2/3-1,b=T>2?0:-1,A=[E,b,0,E+2/3,b,0,E+2/3,b+1,0,E,b,0,E+2/3,b+1,0,E,b+1,0];y.set(A,x*m*T),_.set(d,g*m*T);let S=[T,T,T,T,T,T];v.set(S,p*m*T)}let M=new Nt;M.setAttribute("position",new an(y,x)),M.setAttribute("uv",new an(_,g)),M.setAttribute("faceIndex",new an(v,p)),e.push(M),r>Ka&&r--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function hv(t,e,n){let i=new Fi(t,e,n);return i.texture.mapping=Sc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ih(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function kA(t,e,n){let i=new Float32Array(Uo),r=new Y(0,1,0);return new vn({name:"SphericalGaussianBlur",defines:{n:Uo,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:_m(),fragmentShader:`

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
		`,blending:ss,depthTest:!1,depthWrite:!1})}function dv(){return new vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_m(),fragmentShader:`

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
		`,blending:ss,depthTest:!1,depthWrite:!1})}function pv(){return new vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_m(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ss,depthTest:!1,depthWrite:!1})}function _m(){return`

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
	`}function PA(t){let e=new WeakMap,n=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Xf||l===qf,u=l===Io||l===ko;if(c||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return n===null&&(n=new Ph(t)),h=c?n.fromEquirectangular(a,h):n.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&r(f)?(n===null&&(n=new Ph(t)),h=c?n.fromEquirectangular(a):n.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function zA(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=t.getExtension(i)}return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let r=n(i);return r===null&&Fa("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function LA(t,e,n,i){let r={},s=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete r[d.id];let f=s.get(d);f&&(e.remove(f),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function a(h,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,n.memory.geometries++),d}function l(h){let d=h.attributes;for(let f in d)e.update(d[f],t.ARRAY_BUFFER)}function c(h){let d=[],f=h.index,m=h.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let _=0,v=y.length;_<v;_+=3){let M=y[_+0],T=y[_+1],E=y[_+2];d.push(M,T,T,E,E,M)}}else if(m!==void 0){let y=m.array;x=m.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let M=_+0,T=_+1,E=_+2;d.push(M,T,T,E,E,M)}}else return;let g=new(em(d)?cc:So)(d,1);g.version=x;let p=s.get(h);p&&e.remove(p),s.set(h,g)}function u(h){let d=s.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function DA(t,e,n){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){t.drawElements(i,f,s,d*o),n.update(f,i,1)}function c(d,f,m){m!==0&&(t.drawElementsInstanced(i,f,s,d*o,m),n.update(f,i,m))}function u(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];n.update(g,i,1)}function h(d,f,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,s,d,0,x,0,m);let p=0;for(let y=0;y<m;y++)p+=f[y]*x[y];n.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function NA(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function UA(t,e,n){let i=new WeakMap,r=new Zt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let A=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;f===!0&&(_=1),m===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,M=1;v>e.maxTextureSize&&(M=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let T=new Float32Array(v*M*4*h),E=new ac(T,v,M,h);E.type=ir,E.needsUpdate=!0;let b=_*4;for(let S=0;S<h;S++){let C=g[S],P=p[S],D=y[S],O=v*M*4*S;for(let G=0;G<C.count;G++){let L=G*b;f===!0&&(r.fromBufferAttribute(C,G),T[O+L+0]=r.x,T[O+L+1]=r.y,T[O+L+2]=r.z,T[O+L+3]=0),m===!0&&(r.fromBufferAttribute(P,G),T[O+L+4]=r.x,T[O+L+5]=r.y,T[O+L+6]=r.z,T[O+L+7]=0),x===!0&&(r.fromBufferAttribute(D,G),T[O+L+8]=r.x,T[O+L+9]=r.y,T[O+L+10]=r.z,T[O+L+11]=D.itemSize===4?r.w:1)}}d={count:h,texture:E,size:new Ke(v,M)},i.set(a,d),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(t,"morphTargetBaseInfluence",m),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:s}}function FA(t,e,n,i){let r=new WeakMap;function s(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return h}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:s,dispose:o}}var zv=new Zn,mv=new Eo(1,1),Lv=new ac,Dv=new _f,Nv=new fc,gv=[],xv=[],vv=new Float32Array(16),yv=new Float32Array(9),_v=new Float32Array(4);function $a(t,e,n){let i=t[0];if(i<=0||i>0)return t;let r=e*n,s=gv[r];if(s===void 0&&(s=new Float32Array(r),gv[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function yn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function _n(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Lh(t,e){let n=xv[e];n===void 0&&(n=new Int32Array(e),xv[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function OA(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function BA(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(yn(n,e))return;t.uniform2fv(this.addr,e),_n(n,e)}}function VA(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(yn(n,e))return;t.uniform3fv(this.addr,e),_n(n,e)}}function HA(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(yn(n,e))return;t.uniform4fv(this.addr,e),_n(n,e)}}function GA(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(yn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),_n(n,e)}else{if(yn(n,i))return;_v.set(i),t.uniformMatrix2fv(this.addr,!1,_v),_n(n,i)}}function WA(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(yn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),_n(n,e)}else{if(yn(n,i))return;yv.set(i),t.uniformMatrix3fv(this.addr,!1,yv),_n(n,i)}}function XA(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(yn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),_n(n,e)}else{if(yn(n,i))return;vv.set(i),t.uniformMatrix4fv(this.addr,!1,vv),_n(n,i)}}function qA(t,e){let n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function YA(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(yn(n,e))return;t.uniform2iv(this.addr,e),_n(n,e)}}function jA(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(yn(n,e))return;t.uniform3iv(this.addr,e),_n(n,e)}}function ZA(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(yn(n,e))return;t.uniform4iv(this.addr,e),_n(n,e)}}function KA(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function JA(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(yn(n,e))return;t.uniform2uiv(this.addr,e),_n(n,e)}}function $A(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(yn(n,e))return;t.uniform3uiv(this.addr,e),_n(n,e)}}function QA(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(yn(n,e))return;t.uniform4uiv(this.addr,e),_n(n,e)}}function eE(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?(mv.compareFunction=$p,s=mv):s=zv,n.setTexture2D(e||s,r)}function tE(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||Dv,r)}function nE(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||Nv,r)}function iE(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||Lv,r)}function rE(t){switch(t){case 5126:return OA;case 35664:return BA;case 35665:return VA;case 35666:return HA;case 35674:return GA;case 35675:return WA;case 35676:return XA;case 5124:case 35670:return qA;case 35667:case 35671:return YA;case 35668:case 35672:return jA;case 35669:case 35673:return ZA;case 5125:return KA;case 36294:return JA;case 36295:return $A;case 36296:return QA;case 35678:case 36198:case 36298:case 36306:case 35682:return eE;case 35679:case 36299:case 36307:return tE;case 35680:case 36300:case 36308:case 36293:return nE;case 36289:case 36303:case 36311:case 36292:return iE}}function sE(t,e){t.uniform1fv(this.addr,e)}function oE(t,e){let n=$a(e,this.size,2);t.uniform2fv(this.addr,n)}function aE(t,e){let n=$a(e,this.size,3);t.uniform3fv(this.addr,n)}function lE(t,e){let n=$a(e,this.size,4);t.uniform4fv(this.addr,n)}function cE(t,e){let n=$a(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function uE(t,e){let n=$a(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function fE(t,e){let n=$a(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function hE(t,e){t.uniform1iv(this.addr,e)}function dE(t,e){t.uniform2iv(this.addr,e)}function pE(t,e){t.uniform3iv(this.addr,e)}function mE(t,e){t.uniform4iv(this.addr,e)}function gE(t,e){t.uniform1uiv(this.addr,e)}function xE(t,e){t.uniform2uiv(this.addr,e)}function vE(t,e){t.uniform3uiv(this.addr,e)}function yE(t,e){t.uniform4uiv(this.addr,e)}function _E(t,e,n){let i=this.cache,r=e.length,s=Lh(n,r);yn(i,s)||(t.uniform1iv(this.addr,s),_n(i,s));for(let o=0;o!==r;++o)n.setTexture2D(e[o]||zv,s[o])}function ME(t,e,n){let i=this.cache,r=e.length,s=Lh(n,r);yn(i,s)||(t.uniform1iv(this.addr,s),_n(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||Dv,s[o])}function wE(t,e,n){let i=this.cache,r=e.length,s=Lh(n,r);yn(i,s)||(t.uniform1iv(this.addr,s),_n(i,s));for(let o=0;o!==r;++o)n.setTextureCube(e[o]||Nv,s[o])}function SE(t,e,n){let i=this.cache,r=e.length,s=Lh(n,r);yn(i,s)||(t.uniform1iv(this.addr,s),_n(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||Lv,s[o])}function TE(t){switch(t){case 5126:return sE;case 35664:return oE;case 35665:return aE;case 35666:return lE;case 35674:return cE;case 35675:return uE;case 35676:return fE;case 5124:case 35670:return hE;case 35667:case 35671:return dE;case 35668:case 35672:return pE;case 35669:case 35673:return mE;case 5125:return gE;case 36294:return xE;case 36295:return vE;case 36296:return yE;case 35678:case 36198:case 36298:case 36306:case 35682:return _E;case 35679:case 36299:case 36307:return ME;case 35680:case 36300:case 36308:case 36293:return wE;case 36289:case 36303:case 36311:case 36292:return SE}}var hm=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=rE(n.type)}},dm=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=TE(n.type)}},pm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,n[a.id],i)}}},fm=/(\w+)(\])?(\[|\.)?/g;function Mv(t,e){t.seq.push(e),t.map[e.id]=e}function AE(t,e,n){let i=t.name,r=i.length;for(fm.lastIndex=0;;){let s=fm.exec(i),o=fm.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Mv(n,c===void 0?new hm(a,t,e):new dm(a,t,e));break}else{let h=n.map[a];h===void 0&&(h=new pm(a),Mv(n,h)),n=h}}}var Ja=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(n,r),o=e.getUniformLocation(n,s.name);AE(s,o,this)}}setValue(e,n,i,r){let s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){let r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){let a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in n&&i.push(o)}return i}};function wv(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var EE=37297,bE=0;function CE(t,e){let n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var Sv=new ft;function RE(t){bt._getMatrix(Sv,bt.workingColorSpace,t);let e=`mat3( ${Sv.elements.map(n=>n.toFixed(4))} )`;switch(bt.getTransfer(t)){case rc:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Tv(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return n.toUpperCase()+`

`+s+`

`+CE(t.getShaderSource(e),a)}else return s}function IE(t,e){let n=RE(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function kE(t,e){let n;switch(e){case Lx:n="Linear";break;case Dx:n="Reinhard";break;case Nx:n="Cineon";break;case Ux:n="ACESFilmic";break;case Ox:n="AgX";break;case Bx:n="Neutral";break;case Fx:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var kh=new Y;function PE(){bt.getLuminanceCoefficients(kh);let t=kh.x.toFixed(4),e=kh.y.toFixed(4),n=kh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zE(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rc).join(`
`)}function LE(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function DE(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=t.getActiveAttrib(e,r),o=s.name,a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function Rc(t){return t!==""}function Av(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ev(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var NE=/^[ \t]*#include +<([\w\d./]+)>/gm;function mm(t){return t.replace(NE,FE)}var UE=new Map;function FE(t,e){let n=mt[e];if(n===void 0){let i=UE.get(e);if(i!==void 0)n=mt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return mm(n)}var OE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bv(t){return t.replace(OE,BE)}function BE(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Cv(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}function VE(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===Bp?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===dx?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===Sr&&(e="SHADOWMAP_TYPE_VSM"),e}function HE(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case Io:case ko:e="ENVMAP_TYPE_CUBE";break;case Sc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function GE(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case ko:e="ENVMAP_MODE_REFRACTION";break}return e}function WE(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case Gp:e="ENVMAP_BLENDING_MULTIPLY";break;case Px:e="ENVMAP_BLENDING_MIX";break;case zx:e="ENVMAP_BLENDING_ADD";break}return e}function XE(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function qE(t,e,n,i){let r=t.getContext(),s=n.defines,o=n.vertexShader,a=n.fragmentShader,l=VE(n),c=HE(n),u=GE(n),h=WE(n),d=XE(n),f=zE(n),m=LE(s),x=r.createProgram(),g,p,y=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Rc).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Rc).join(`
`),p.length>0&&(p+=`
`)):(g=[Cv(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rc).join(`
`),p=[Cv(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==os?"#define TONE_MAPPING":"",n.toneMapping!==os?mt.tonemapping_pars_fragment:"",n.toneMapping!==os?kE("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,IE("linearToOutputTexel",n.outputColorSpace),PE(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Rc).join(`
`)),o=mm(o),o=Av(o,n),o=Ev(o,n),a=mm(a),a=Av(a,n),a=Ev(a,n),o=bv(o),a=bv(a),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",n.glslVersion===Qp?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Qp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=y+g+o,v=y+p+a,M=wv(r,r.VERTEX_SHADER,_),T=wv(r,r.FRAGMENT_SHADER,v);r.attachShader(x,M),r.attachShader(x,T),n.index0AttributeName!==void 0?r.bindAttribLocation(x,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function E(C){if(t.debug.checkShaderErrors){let P=r.getProgramInfoLog(x)||"",D=r.getShaderInfoLog(M)||"",O=r.getShaderInfoLog(T)||"",G=P.trim(),L=D.trim(),I=O.trim(),R=!0,V=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(R=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,x,M,T);else{let B=Tv(r,M,"vertex"),J=Tv(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+G+`
`+B+`
`+J)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(L===""||I==="")&&(V=!1);V&&(C.diagnostics={runnable:R,programLog:G,vertexShader:{log:L,prefix:g},fragmentShader:{log:I,prefix:p}})}r.deleteShader(M),r.deleteShader(T),b=new Ja(r,x),A=DE(r,x)}let b;this.getUniforms=function(){return b===void 0&&E(this),b};let A;this.getAttributes=function(){return A===void 0&&E(this),A};let S=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(x,EE)),S},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=bE++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=T,this}var YE=0,gm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new xm(e),n.set(e,i)),i}},xm=class{constructor(e){this.id=YE++,this.code=e,this.usedTimes=0}};function jE(t,e,n,i,r,s,o){let a=new lc,l=new gm,c=new Set,u=[],h=r.logarithmicDepthBuffer,d=r.vertexTextures,f=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(A){return c.add(A),A===0?"uv":`uv${A}`}function g(A,S,C,P,D){let O=P.fog,G=D.geometry,L=A.isMeshStandardMaterial?P.environment:null,I=(A.isMeshStandardMaterial?n:e).get(A.envMap||L),R=I&&I.mapping===Sc?I.image.height:null,V=m[A.type];A.precision!==null&&(f=r.getMaxPrecision(A.precision),f!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",f,"instead."));let B=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,J=B!==void 0?B.length:0,te=0;G.morphAttributes.position!==void 0&&(te=1),G.morphAttributes.normal!==void 0&&(te=2),G.morphAttributes.color!==void 0&&(te=3);let se,Te,pe,ee;if(V){let ut=Er[V];se=ut.vertexShader,Te=ut.fragmentShader}else se=A.vertexShader,Te=A.fragmentShader,l.update(A),pe=l.getVertexShaderID(A),ee=l.getFragmentShaderID(A);let q=t.getRenderTarget(),de=t.state.buffers.depth.getReversed(),re=D.isInstancedMesh===!0,ue=D.isBatchedMesh===!0,_e=!!A.map,De=!!A.matcap,N=!!I,Oe=!!A.aoMap,Ue=!!A.lightMap,ke=!!A.bumpMap,Ae=!!A.normalMap,at=!!A.displacementMap,X=!!A.emissiveMap,Ee=!!A.metalnessMap,Ge=!!A.roughnessMap,pt=A.anisotropy>0,U=A.clearcoat>0,k=A.dispersion>0,j=A.iridescence>0,oe=A.sheen>0,ce=A.transmission>0,ie=pt&&!!A.anisotropyMap,we=U&&!!A.clearcoatMap,ne=U&&!!A.clearcoatNormalMap,Re=U&&!!A.clearcoatRoughnessMap,Pe=j&&!!A.iridescenceMap,me=j&&!!A.iridescenceThicknessMap,Ce=oe&&!!A.sheenColorMap,Ye=oe&&!!A.sheenRoughnessMap,Be=!!A.specularMap,be=!!A.specularColorMap,lt=!!A.specularIntensityMap,H=ce&&!!A.transmissionMap,fe=ce&&!!A.thicknessMap,ye=!!A.gradientMap,ze=!!A.alphaMap,xe=A.alphaTest>0,he=!!A.alphaHash,ve=!!A.extensions,tt=os;A.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(tt=t.toneMapping);let Ct={shaderID:V,shaderType:A.type,shaderName:A.name,vertexShader:se,fragmentShader:Te,defines:A.defines,customVertexShaderID:pe,customFragmentShaderID:ee,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:f,batching:ue,batchingColor:ue&&D._colorsTexture!==null,instancing:re,instancingColor:re&&D.instanceColor!==null,instancingMorph:re&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:q===null?t.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Mo,alphaToCoverage:!!A.alphaToCoverage,map:_e,matcap:De,envMap:N,envMapMode:N&&I.mapping,envMapCubeUVHeight:R,aoMap:Oe,lightMap:Ue,bumpMap:ke,normalMap:Ae,displacementMap:d&&at,emissiveMap:X,normalMapObjectSpace:Ae&&A.normalMapType===Xx,normalMapTangentSpace:Ae&&A.normalMapType===Wx,metalnessMap:Ee,roughnessMap:Ge,anisotropy:pt,anisotropyMap:ie,clearcoat:U,clearcoatMap:we,clearcoatNormalMap:ne,clearcoatRoughnessMap:Re,dispersion:k,iridescence:j,iridescenceMap:Pe,iridescenceThicknessMap:me,sheen:oe,sheenColorMap:Ce,sheenRoughnessMap:Ye,specularMap:Be,specularColorMap:be,specularIntensityMap:lt,transmission:ce,transmissionMap:H,thicknessMap:fe,gradientMap:ye,opaque:A.transparent===!1&&A.blending===$r&&A.alphaToCoverage===!1,alphaMap:ze,alphaTest:xe,alphaHash:he,combine:A.combine,mapUv:_e&&x(A.map.channel),aoMapUv:Oe&&x(A.aoMap.channel),lightMapUv:Ue&&x(A.lightMap.channel),bumpMapUv:ke&&x(A.bumpMap.channel),normalMapUv:Ae&&x(A.normalMap.channel),displacementMapUv:at&&x(A.displacementMap.channel),emissiveMapUv:X&&x(A.emissiveMap.channel),metalnessMapUv:Ee&&x(A.metalnessMap.channel),roughnessMapUv:Ge&&x(A.roughnessMap.channel),anisotropyMapUv:ie&&x(A.anisotropyMap.channel),clearcoatMapUv:we&&x(A.clearcoatMap.channel),clearcoatNormalMapUv:ne&&x(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&x(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&x(A.iridescenceMap.channel),iridescenceThicknessMapUv:me&&x(A.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&x(A.sheenColorMap.channel),sheenRoughnessMapUv:Ye&&x(A.sheenRoughnessMap.channel),specularMapUv:Be&&x(A.specularMap.channel),specularColorMapUv:be&&x(A.specularColorMap.channel),specularIntensityMapUv:lt&&x(A.specularIntensityMap.channel),transmissionMapUv:H&&x(A.transmissionMap.channel),thicknessMapUv:fe&&x(A.thicknessMap.channel),alphaMapUv:ze&&x(A.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Ae||pt),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!G.attributes.uv&&(_e||ze),fog:!!O,useFog:A.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:A.flatShading===!0&&A.wireframe===!1,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:de,skinning:D.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:te,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:t.shadowMap.enabled&&C.length>0,shadowMapType:t.shadowMap.type,toneMapping:tt,decodeVideoTexture:_e&&A.map.isVideoTexture===!0&&bt.getTransfer(A.map.colorSpace)===Dt,decodeVideoTextureEmissive:X&&A.emissiveMap.isVideoTexture===!0&&bt.getTransfer(A.emissiveMap.colorSpace)===Dt,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Ut,flipSided:A.side===Pn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:ve&&A.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ve&&A.extensions.multiDraw===!0||ue)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Ct.vertexUv1s=c.has(1),Ct.vertexUv2s=c.has(2),Ct.vertexUv3s=c.has(3),c.clear(),Ct}function p(A){let S=[];if(A.shaderID?S.push(A.shaderID):(S.push(A.customVertexShaderID),S.push(A.customFragmentShaderID)),A.defines!==void 0)for(let C in A.defines)S.push(C),S.push(A.defines[C]);return A.isRawShaderMaterial===!1&&(y(S,A),_(S,A),S.push(t.outputColorSpace)),S.push(A.customProgramCacheKey),S.join()}function y(A,S){A.push(S.precision),A.push(S.outputColorSpace),A.push(S.envMapMode),A.push(S.envMapCubeUVHeight),A.push(S.mapUv),A.push(S.alphaMapUv),A.push(S.lightMapUv),A.push(S.aoMapUv),A.push(S.bumpMapUv),A.push(S.normalMapUv),A.push(S.displacementMapUv),A.push(S.emissiveMapUv),A.push(S.metalnessMapUv),A.push(S.roughnessMapUv),A.push(S.anisotropyMapUv),A.push(S.clearcoatMapUv),A.push(S.clearcoatNormalMapUv),A.push(S.clearcoatRoughnessMapUv),A.push(S.iridescenceMapUv),A.push(S.iridescenceThicknessMapUv),A.push(S.sheenColorMapUv),A.push(S.sheenRoughnessMapUv),A.push(S.specularMapUv),A.push(S.specularColorMapUv),A.push(S.specularIntensityMapUv),A.push(S.transmissionMapUv),A.push(S.thicknessMapUv),A.push(S.combine),A.push(S.fogExp2),A.push(S.sizeAttenuation),A.push(S.morphTargetsCount),A.push(S.morphAttributeCount),A.push(S.numDirLights),A.push(S.numPointLights),A.push(S.numSpotLights),A.push(S.numSpotLightMaps),A.push(S.numHemiLights),A.push(S.numRectAreaLights),A.push(S.numDirLightShadows),A.push(S.numPointLightShadows),A.push(S.numSpotLightShadows),A.push(S.numSpotLightShadowsWithMaps),A.push(S.numLightProbes),A.push(S.shadowMapType),A.push(S.toneMapping),A.push(S.numClippingPlanes),A.push(S.numClipIntersection),A.push(S.depthPacking)}function _(A,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),A.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),A.push(a.mask)}function v(A){let S=m[A.type],C;if(S){let P=Er[S];C=nv.clone(P.uniforms)}else C=A.uniforms;return C}function M(A,S){let C;for(let P=0,D=u.length;P<D;P++){let O=u[P];if(O.cacheKey===S){C=O,++C.usedTimes;break}}return C===void 0&&(C=new qE(t,S,A,s),u.push(C)),C}function T(A){if(--A.usedTimes===0){let S=u.indexOf(A);u[S]=u[u.length-1],u.pop(),A.destroy()}}function E(A){l.remove(A)}function b(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:M,releaseProgram:T,releaseShaderCache:E,programs:u,dispose:b}}function ZE(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function r(o,a,l){t.get(o)[a]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function KE(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function Rv(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Iv(){let t=[],e=0,n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(h,d,f,m,x,g){let p=t[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:m,renderOrder:h.renderOrder,z:x,group:g},t[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=x,p.group=g),e++,p}function a(h,d,f,m,x,g){let p=o(h,d,f,m,x,g);f.transmission>0?i.push(p):f.transparent===!0?r.push(p):n.push(p)}function l(h,d,f,m,x,g){let p=o(h,d,f,m,x,g);f.transmission>0?i.unshift(p):f.transparent===!0?r.unshift(p):n.unshift(p)}function c(h,d){n.length>1&&n.sort(h||KE),i.length>1&&i.sort(d||Rv),r.length>1&&r.sort(d||Rv)}function u(){for(let h=e,d=t.length;h<d;h++){let f=t[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function JE(){let t=new WeakMap;function e(i,r){let s=t.get(i),o;return s===void 0?(o=new Iv,t.set(i,[o])):r>=s.length?(o=new Iv,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function $E(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new Y,color:new Ze};break;case"SpotLight":n={position:new Y,direction:new Y,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new Y,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":n={direction:new Y,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":n={color:new Ze,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return t[e.id]=n,n}}}function QE(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var e3=0;function t3(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function n3(t){let e=new $E,n=QE(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Y);let r=new Y,s=new Pt,o=new Pt;function a(c){let u=0,h=0,d=0;for(let A=0;A<9;A++)i.probe[A].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,y=0,_=0,v=0,M=0,T=0,E=0;c.sort(t3);for(let A=0,S=c.length;A<S;A++){let C=c[A],P=C.color,D=C.intensity,O=C.distance,G=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=P.r*D,h+=P.g*D,d+=P.b*D;else if(C.isLightProbe){for(let L=0;L<9;L++)i.probe[L].addScaledVector(C.sh.coefficients[L],D);E++}else if(C.isDirectionalLight){let L=e.get(C);if(L.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let I=C.shadow,R=n.get(C);R.shadowIntensity=I.intensity,R.shadowBias=I.bias,R.shadowNormalBias=I.normalBias,R.shadowRadius=I.radius,R.shadowMapSize=I.mapSize,i.directionalShadow[f]=R,i.directionalShadowMap[f]=G,i.directionalShadowMatrix[f]=C.shadow.matrix,y++}i.directional[f]=L,f++}else if(C.isSpotLight){let L=e.get(C);L.position.setFromMatrixPosition(C.matrixWorld),L.color.copy(P).multiplyScalar(D),L.distance=O,L.coneCos=Math.cos(C.angle),L.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),L.decay=C.decay,i.spot[x]=L;let I=C.shadow;if(C.map&&(i.spotLightMap[M]=C.map,M++,I.updateMatrices(C),C.castShadow&&T++),i.spotLightMatrix[x]=I.matrix,C.castShadow){let R=n.get(C);R.shadowIntensity=I.intensity,R.shadowBias=I.bias,R.shadowNormalBias=I.normalBias,R.shadowRadius=I.radius,R.shadowMapSize=I.mapSize,i.spotShadow[x]=R,i.spotShadowMap[x]=G,v++}x++}else if(C.isRectAreaLight){let L=e.get(C);L.color.copy(P).multiplyScalar(D),L.halfWidth.set(C.width*.5,0,0),L.halfHeight.set(0,C.height*.5,0),i.rectArea[g]=L,g++}else if(C.isPointLight){let L=e.get(C);if(L.color.copy(C.color).multiplyScalar(C.intensity),L.distance=C.distance,L.decay=C.decay,C.castShadow){let I=C.shadow,R=n.get(C);R.shadowIntensity=I.intensity,R.shadowBias=I.bias,R.shadowNormalBias=I.normalBias,R.shadowRadius=I.radius,R.shadowMapSize=I.mapSize,R.shadowCameraNear=I.camera.near,R.shadowCameraFar=I.camera.far,i.pointShadow[m]=R,i.pointShadowMap[m]=G,i.pointShadowMatrix[m]=C.shadow.matrix,_++}i.point[m]=L,m++}else if(C.isHemisphereLight){let L=e.get(C);L.skyColor.copy(C.color).multiplyScalar(D),L.groundColor.copy(C.groundColor).multiplyScalar(D),i.hemi[p]=L,p++}}g>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ie.LTC_FLOAT_1,i.rectAreaLTC2=Ie.LTC_FLOAT_2):(i.rectAreaLTC1=Ie.LTC_HALF_1,i.rectAreaLTC2=Ie.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let b=i.hash;(b.directionalLength!==f||b.pointLength!==m||b.spotLength!==x||b.rectAreaLength!==g||b.hemiLength!==p||b.numDirectionalShadows!==y||b.numPointShadows!==_||b.numSpotShadows!==v||b.numSpotMaps!==M||b.numLightProbes!==E)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=v+M-T,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=E,b.directionalLength=f,b.pointLength=m,b.spotLength=x,b.rectAreaLength=g,b.hemiLength=p,b.numDirectionalShadows=y,b.numPointShadows=_,b.numSpotShadows=v,b.numSpotMaps=M,b.numLightProbes=E,i.version=e3++)}function l(c,u){let h=0,d=0,f=0,m=0,x=0,g=u.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let _=c[p];if(_.isDirectionalLight){let v=i.directional[h];v.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(g),h++}else if(_.isSpotLight){let v=i.spot[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(g),f++}else if(_.isRectAreaLight){let v=i.rectArea[m];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),o.identity(),s.copy(_.matrixWorld),s.premultiply(g),o.extractRotation(s),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(_.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function kv(t){let e=new n3(t),n=[],i=[];function r(u){c.camera=u,n.length=0,i.length=0}function s(u){n.push(u)}function o(u){i.push(u)}function a(){e.setup(n)}function l(u){e.setupView(n,u)}let c={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function i3(t){let e=new WeakMap;function n(r,s=0){let o=e.get(r),a;return o===void 0?(a=new kv(t),e.set(r,[a])):s>=o.length?(a=new kv(t),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:n,dispose:i}}var r3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,s3=`uniform sampler2D shadow_pass;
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
}`;function o3(t,e,n){let i=new Ao,r=new Ke,s=new Ke,o=new Zt,a=new bf({depthPacking:Gx}),l=new Cf,c={},u=n.maxTextureSize,h={[tr]:Pn,[Pn]:tr,[Ut]:Ut},d=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:r3,fragmentShader:s3}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Nt;m.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ln(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bp;let p=this.type;this.render=function(T,E,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let A=t.getRenderTarget(),S=t.getActiveCubeFace(),C=t.getActiveMipmapLevel(),P=t.state;P.setBlending(ss),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let D=p!==Sr&&this.type===Sr,O=p===Sr&&this.type!==Sr;for(let G=0,L=T.length;G<L;G++){let I=T[G],R=I.shadow;if(R===void 0){console.warn("THREE.WebGLShadowMap:",I,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;r.copy(R.mapSize);let V=R.getFrameExtents();if(r.multiply(V),s.copy(R.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/V.x),r.x=s.x*V.x,R.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/V.y),r.y=s.y*V.y,R.mapSize.y=s.y)),R.map===null||D===!0||O===!0){let J=this.type!==Sr?{minFilter:fi,magFilter:fi}:{};R.map!==null&&R.map.dispose(),R.map=new Fi(r.x,r.y,J),R.map.texture.name=I.name+".shadowMap",R.camera.updateProjectionMatrix()}t.setRenderTarget(R.map),t.clear();let B=R.getViewportCount();for(let J=0;J<B;J++){let te=R.getViewport(J);o.set(s.x*te.x,s.y*te.y,s.x*te.z,s.y*te.w),P.viewport(o),R.updateMatrices(I,J),i=R.getFrustum(),v(E,b,R.camera,I,this.type)}R.isPointLightShadow!==!0&&this.type===Sr&&y(R,b),R.needsUpdate=!1}p=this.type,g.needsUpdate=!1,t.setRenderTarget(A,S,C)};function y(T,E){let b=e.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Fi(r.x,r.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,t.setRenderTarget(T.mapPass),t.clear(),t.renderBufferDirect(E,null,b,d,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,t.setRenderTarget(T.map),t.clear(),t.renderBufferDirect(E,null,b,f,x,null)}function _(T,E,b,A){let S=null,C=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)S=C;else if(S=b.isPointLight===!0?l:a,t.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let P=S.uuid,D=E.uuid,O=c[P];O===void 0&&(O={},c[P]=O);let G=O[D];G===void 0&&(G=S.clone(),O[D]=G,E.addEventListener("dispose",M)),S=G}if(S.visible=E.visible,S.wireframe=E.wireframe,A===Sr?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:h[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,b.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let P=t.properties.get(S);P.light=b}return S}function v(T,E,b,A,S){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===Sr)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let D=e.update(T),O=T.material;if(Array.isArray(O)){let G=D.groups;for(let L=0,I=G.length;L<I;L++){let R=G[L],V=O[R.materialIndex];if(V&&V.visible){let B=_(T,V,A,S);T.onBeforeShadow(t,T,E,b,D,B,R),t.renderBufferDirect(b,null,D,B,T,R),T.onAfterShadow(t,T,E,b,D,B,R)}}}else if(O.visible){let G=_(T,O,A,S);T.onBeforeShadow(t,T,E,b,D,G,null),t.renderBufferDirect(b,null,D,G,T,null),T.onAfterShadow(t,T,E,b,D,G,null)}}let P=T.children;for(let D=0,O=P.length;D<O;D++)v(P[D],E,b,A,S)}function M(T){T.target.removeEventListener("dispose",M);for(let b in c){let A=c[b],S=T.target.uuid;S in A&&(A[S].dispose(),delete A[S])}}}var a3={[Of]:Wa,[Bf]:Gf,[Vf]:Wf,[_o]:Hf,[Wa]:Of,[Gf]:Bf,[Wf]:Vf,[Hf]:_o};function l3(t,e){function n(){let H=!1,fe=new Zt,ye=null,ze=new Zt(0,0,0,0);return{setMask:function(xe){ye!==xe&&!H&&(t.colorMask(xe,xe,xe,xe),ye=xe)},setLocked:function(xe){H=xe},setClear:function(xe,he,ve,tt,Ct){Ct===!0&&(xe*=tt,he*=tt,ve*=tt),fe.set(xe,he,ve,tt),ze.equals(fe)===!1&&(t.clearColor(xe,he,ve,tt),ze.copy(fe))},reset:function(){H=!1,ye=null,ze.set(-1,0,0,0)}}}function i(){let H=!1,fe=!1,ye=null,ze=null,xe=null;return{setReversed:function(he){if(fe!==he){let ve=e.get("EXT_clip_control");he?ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.ZERO_TO_ONE_EXT):ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.NEGATIVE_ONE_TO_ONE_EXT),fe=he;let tt=xe;xe=null,this.setClear(tt)}},getReversed:function(){return fe},setTest:function(he){he?q(t.DEPTH_TEST):de(t.DEPTH_TEST)},setMask:function(he){ye!==he&&!H&&(t.depthMask(he),ye=he)},setFunc:function(he){if(fe&&(he=a3[he]),ze!==he){switch(he){case Of:t.depthFunc(t.NEVER);break;case Wa:t.depthFunc(t.ALWAYS);break;case Bf:t.depthFunc(t.LESS);break;case _o:t.depthFunc(t.LEQUAL);break;case Vf:t.depthFunc(t.EQUAL);break;case Hf:t.depthFunc(t.GEQUAL);break;case Gf:t.depthFunc(t.GREATER);break;case Wf:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ze=he}},setLocked:function(he){H=he},setClear:function(he){xe!==he&&(fe&&(he=1-he),t.clearDepth(he),xe=he)},reset:function(){H=!1,ye=null,ze=null,xe=null,fe=!1}}}function r(){let H=!1,fe=null,ye=null,ze=null,xe=null,he=null,ve=null,tt=null,Ct=null;return{setTest:function(ut){H||(ut?q(t.STENCIL_TEST):de(t.STENCIL_TEST))},setMask:function(ut){fe!==ut&&!H&&(t.stencilMask(ut),fe=ut)},setFunc:function(ut,Pi,zi){(ye!==ut||ze!==Pi||xe!==zi)&&(t.stencilFunc(ut,Pi,zi),ye=ut,ze=Pi,xe=zi)},setOp:function(ut,Pi,zi){(he!==ut||ve!==Pi||tt!==zi)&&(t.stencilOp(ut,Pi,zi),he=ut,ve=Pi,tt=zi)},setLocked:function(ut){H=ut},setClear:function(ut){Ct!==ut&&(t.clearStencil(ut),Ct=ut)},reset:function(){H=!1,fe=null,ye=null,ze=null,xe=null,he=null,ve=null,tt=null,Ct=null}}}let s=new n,o=new i,a=new r,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,y=null,_=null,v=null,M=null,T=null,E=new Ze(0,0,0),b=0,A=!1,S=null,C=null,P=null,D=null,O=null,G=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,I=0,R=t.getParameter(t.VERSION);R.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(R)[1]),L=I>=1):R.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),L=I>=2);let V=null,B={},J=t.getParameter(t.SCISSOR_BOX),te=t.getParameter(t.VIEWPORT),se=new Zt().fromArray(J),Te=new Zt().fromArray(te);function pe(H,fe,ye,ze){let xe=new Uint8Array(4),he=t.createTexture();t.bindTexture(H,he),t.texParameteri(H,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(H,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let ve=0;ve<ye;ve++)H===t.TEXTURE_3D||H===t.TEXTURE_2D_ARRAY?t.texImage3D(fe,0,t.RGBA,1,1,ze,0,t.RGBA,t.UNSIGNED_BYTE,xe):t.texImage2D(fe+ve,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,xe);return he}let ee={};ee[t.TEXTURE_2D]=pe(t.TEXTURE_2D,t.TEXTURE_2D,1),ee[t.TEXTURE_CUBE_MAP]=pe(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[t.TEXTURE_2D_ARRAY]=pe(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ee[t.TEXTURE_3D]=pe(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(t.DEPTH_TEST),o.setFunc(_o),ke(!1),Ae(Op),q(t.CULL_FACE),Oe(ss);function q(H){u[H]!==!0&&(t.enable(H),u[H]=!0)}function de(H){u[H]!==!1&&(t.disable(H),u[H]=!1)}function re(H,fe){return h[H]!==fe?(t.bindFramebuffer(H,fe),h[H]=fe,H===t.DRAW_FRAMEBUFFER&&(h[t.FRAMEBUFFER]=fe),H===t.FRAMEBUFFER&&(h[t.DRAW_FRAMEBUFFER]=fe),!0):!1}function ue(H,fe){let ye=f,ze=!1;if(H){ye=d.get(fe),ye===void 0&&(ye=[],d.set(fe,ye));let xe=H.textures;if(ye.length!==xe.length||ye[0]!==t.COLOR_ATTACHMENT0){for(let he=0,ve=xe.length;he<ve;he++)ye[he]=t.COLOR_ATTACHMENT0+he;ye.length=xe.length,ze=!0}}else ye[0]!==t.BACK&&(ye[0]=t.BACK,ze=!0);ze&&t.drawBuffers(ye)}function _e(H){return m!==H?(t.useProgram(H),m=H,!0):!1}let De={[Ns]:t.FUNC_ADD,[mx]:t.FUNC_SUBTRACT,[gx]:t.FUNC_REVERSE_SUBTRACT};De[xx]=t.MIN,De[vx]=t.MAX;let N={[yx]:t.ZERO,[_x]:t.ONE,[Mx]:t.SRC_COLOR,[hf]:t.SRC_ALPHA,[bx]:t.SRC_ALPHA_SATURATE,[Ax]:t.DST_COLOR,[Sx]:t.DST_ALPHA,[wx]:t.ONE_MINUS_SRC_COLOR,[df]:t.ONE_MINUS_SRC_ALPHA,[Ex]:t.ONE_MINUS_DST_COLOR,[Tx]:t.ONE_MINUS_DST_ALPHA,[Cx]:t.CONSTANT_COLOR,[Rx]:t.ONE_MINUS_CONSTANT_COLOR,[Ix]:t.CONSTANT_ALPHA,[kx]:t.ONE_MINUS_CONSTANT_ALPHA};function Oe(H,fe,ye,ze,xe,he,ve,tt,Ct,ut){if(H===ss){x===!0&&(de(t.BLEND),x=!1);return}if(x===!1&&(q(t.BLEND),x=!0),H!==px){if(H!==g||ut!==A){if((p!==Ns||v!==Ns)&&(t.blendEquation(t.FUNC_ADD),p=Ns,v=Ns),ut)switch(H){case $r:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case zn:t.blendFunc(t.ONE,t.ONE);break;case Vp:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Hp:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case $r:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case zn:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Vp:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hp:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}y=null,_=null,M=null,T=null,E.set(0,0,0),b=0,g=H,A=ut}return}xe=xe||fe,he=he||ye,ve=ve||ze,(fe!==p||xe!==v)&&(t.blendEquationSeparate(De[fe],De[xe]),p=fe,v=xe),(ye!==y||ze!==_||he!==M||ve!==T)&&(t.blendFuncSeparate(N[ye],N[ze],N[he],N[ve]),y=ye,_=ze,M=he,T=ve),(tt.equals(E)===!1||Ct!==b)&&(t.blendColor(tt.r,tt.g,tt.b,Ct),E.copy(tt),b=Ct),g=H,A=!1}function Ue(H,fe){H.side===Ut?de(t.CULL_FACE):q(t.CULL_FACE);let ye=H.side===Pn;fe&&(ye=!ye),ke(ye),H.blending===$r&&H.transparent===!1?Oe(ss):Oe(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),s.setMask(H.colorWrite);let ze=H.stencilWrite;a.setTest(ze),ze&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),X(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?q(t.SAMPLE_ALPHA_TO_COVERAGE):de(t.SAMPLE_ALPHA_TO_COVERAGE)}function ke(H){S!==H&&(H?t.frontFace(t.CW):t.frontFace(t.CCW),S=H)}function Ae(H){H!==fx?(q(t.CULL_FACE),H!==C&&(H===Op?t.cullFace(t.BACK):H===hx?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):de(t.CULL_FACE),C=H}function at(H){H!==P&&(L&&t.lineWidth(H),P=H)}function X(H,fe,ye){H?(q(t.POLYGON_OFFSET_FILL),(D!==fe||O!==ye)&&(t.polygonOffset(fe,ye),D=fe,O=ye)):de(t.POLYGON_OFFSET_FILL)}function Ee(H){H?q(t.SCISSOR_TEST):de(t.SCISSOR_TEST)}function Ge(H){H===void 0&&(H=t.TEXTURE0+G-1),V!==H&&(t.activeTexture(H),V=H)}function pt(H,fe,ye){ye===void 0&&(V===null?ye=t.TEXTURE0+G-1:ye=V);let ze=B[ye];ze===void 0&&(ze={type:void 0,texture:void 0},B[ye]=ze),(ze.type!==H||ze.texture!==fe)&&(V!==ye&&(t.activeTexture(ye),V=ye),t.bindTexture(H,fe||ee[H]),ze.type=H,ze.texture=fe)}function U(){let H=B[V];H!==void 0&&H.type!==void 0&&(t.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function k(){try{t.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function j(){try{t.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function oe(){try{t.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ce(){try{t.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ie(){try{t.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function we(){try{t.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ne(){try{t.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Re(){try{t.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Pe(){try{t.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function me(){try{t.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ce(H){se.equals(H)===!1&&(t.scissor(H.x,H.y,H.z,H.w),se.copy(H))}function Ye(H){Te.equals(H)===!1&&(t.viewport(H.x,H.y,H.z,H.w),Te.copy(H))}function Be(H,fe){let ye=c.get(fe);ye===void 0&&(ye=new WeakMap,c.set(fe,ye));let ze=ye.get(H);ze===void 0&&(ze=t.getUniformBlockIndex(fe,H.name),ye.set(H,ze))}function be(H,fe){let ze=c.get(fe).get(H);l.get(fe)!==ze&&(t.uniformBlockBinding(fe,ze,H.__bindingPointIndex),l.set(fe,ze))}function lt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),u={},V=null,B={},h={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,y=null,_=null,v=null,M=null,T=null,E=new Ze(0,0,0),b=0,A=!1,S=null,C=null,P=null,D=null,O=null,se.set(0,0,t.canvas.width,t.canvas.height),Te.set(0,0,t.canvas.width,t.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:q,disable:de,bindFramebuffer:re,drawBuffers:ue,useProgram:_e,setBlending:Oe,setMaterial:Ue,setFlipSided:ke,setCullFace:Ae,setLineWidth:at,setPolygonOffset:X,setScissorTest:Ee,activeTexture:Ge,bindTexture:pt,unbindTexture:U,compressedTexImage2D:k,compressedTexImage3D:j,texImage2D:Pe,texImage3D:me,updateUBOMapping:Be,uniformBlockBinding:be,texStorage2D:ne,texStorage3D:Re,texSubImage2D:oe,texSubImage3D:ce,compressedTexSubImage2D:ie,compressedTexSubImage3D:we,scissor:Ce,viewport:Ye,reset:lt}}function c3(t,e,n,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ke,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(U,k){return f?new OffscreenCanvas(U,k):oc("canvas")}function x(U,k,j){let oe=1,ce=pt(U);if((ce.width>j||ce.height>j)&&(oe=j/Math.max(ce.width,ce.height)),oe<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let ie=Math.floor(oe*ce.width),we=Math.floor(oe*ce.height);h===void 0&&(h=m(ie,we));let ne=k?m(ie,we):h;return ne.width=ie,ne.height=we,ne.getContext("2d").drawImage(U,0,0,ie,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+ie+"x"+we+")."),ne}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),U;return U}function g(U){return U.generateMipmaps}function p(U){t.generateMipmap(U)}function y(U){return U.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?t.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function _(U,k,j,oe,ce=!1){if(U!==null){if(t[U]!==void 0)return t[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let ie=k;if(k===t.RED&&(j===t.FLOAT&&(ie=t.R32F),j===t.HALF_FLOAT&&(ie=t.R16F),j===t.UNSIGNED_BYTE&&(ie=t.R8)),k===t.RED_INTEGER&&(j===t.UNSIGNED_BYTE&&(ie=t.R8UI),j===t.UNSIGNED_SHORT&&(ie=t.R16UI),j===t.UNSIGNED_INT&&(ie=t.R32UI),j===t.BYTE&&(ie=t.R8I),j===t.SHORT&&(ie=t.R16I),j===t.INT&&(ie=t.R32I)),k===t.RG&&(j===t.FLOAT&&(ie=t.RG32F),j===t.HALF_FLOAT&&(ie=t.RG16F),j===t.UNSIGNED_BYTE&&(ie=t.RG8)),k===t.RG_INTEGER&&(j===t.UNSIGNED_BYTE&&(ie=t.RG8UI),j===t.UNSIGNED_SHORT&&(ie=t.RG16UI),j===t.UNSIGNED_INT&&(ie=t.RG32UI),j===t.BYTE&&(ie=t.RG8I),j===t.SHORT&&(ie=t.RG16I),j===t.INT&&(ie=t.RG32I)),k===t.RGB_INTEGER&&(j===t.UNSIGNED_BYTE&&(ie=t.RGB8UI),j===t.UNSIGNED_SHORT&&(ie=t.RGB16UI),j===t.UNSIGNED_INT&&(ie=t.RGB32UI),j===t.BYTE&&(ie=t.RGB8I),j===t.SHORT&&(ie=t.RGB16I),j===t.INT&&(ie=t.RGB32I)),k===t.RGBA_INTEGER&&(j===t.UNSIGNED_BYTE&&(ie=t.RGBA8UI),j===t.UNSIGNED_SHORT&&(ie=t.RGBA16UI),j===t.UNSIGNED_INT&&(ie=t.RGBA32UI),j===t.BYTE&&(ie=t.RGBA8I),j===t.SHORT&&(ie=t.RGBA16I),j===t.INT&&(ie=t.RGBA32I)),k===t.RGB&&(j===t.UNSIGNED_INT_5_9_9_9_REV&&(ie=t.RGB9_E5),j===t.UNSIGNED_INT_10F_11F_11F_REV&&(ie=t.R11F_G11F_B10F)),k===t.RGBA){let we=ce?rc:bt.getTransfer(oe);j===t.FLOAT&&(ie=t.RGBA32F),j===t.HALF_FLOAT&&(ie=t.RGBA16F),j===t.UNSIGNED_BYTE&&(ie=we===Dt?t.SRGB8_ALPHA8:t.RGBA8),j===t.UNSIGNED_SHORT_4_4_4_4&&(ie=t.RGBA4),j===t.UNSIGNED_SHORT_5_5_5_1&&(ie=t.RGB5_A1)}return(ie===t.R16F||ie===t.R32F||ie===t.RG16F||ie===t.RG32F||ie===t.RGBA16F||ie===t.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function v(U,k){let j;return U?k===null||k===Ar||k===Ya?j=t.DEPTH24_STENCIL8:k===ir?j=t.DEPTH32F_STENCIL8:k===Xa&&(j=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):k===null||k===Ar||k===Ya?j=t.DEPTH_COMPONENT24:k===ir?j=t.DEPTH_COMPONENT32F:k===Xa&&(j=t.DEPTH_COMPONENT16),j}function M(U,k){return g(U)===!0||U.isFramebufferTexture&&U.minFilter!==fi&&U.minFilter!==nr?Math.log2(Math.max(k.width,k.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?k.mipmaps.length:1}function T(U){let k=U.target;k.removeEventListener("dispose",T),b(k),k.isVideoTexture&&u.delete(k)}function E(U){let k=U.target;k.removeEventListener("dispose",E),S(k)}function b(U){let k=i.get(U);if(k.__webglInit===void 0)return;let j=U.source,oe=d.get(j);if(oe){let ce=oe[k.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&A(U),Object.keys(oe).length===0&&d.delete(j)}i.remove(U)}function A(U){let k=i.get(U);t.deleteTexture(k.__webglTexture);let j=U.source,oe=d.get(j);delete oe[k.__cacheKey],o.memory.textures--}function S(U){let k=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(k.__webglFramebuffer[oe]))for(let ce=0;ce<k.__webglFramebuffer[oe].length;ce++)t.deleteFramebuffer(k.__webglFramebuffer[oe][ce]);else t.deleteFramebuffer(k.__webglFramebuffer[oe]);k.__webglDepthbuffer&&t.deleteRenderbuffer(k.__webglDepthbuffer[oe])}else{if(Array.isArray(k.__webglFramebuffer))for(let oe=0;oe<k.__webglFramebuffer.length;oe++)t.deleteFramebuffer(k.__webglFramebuffer[oe]);else t.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer&&t.deleteRenderbuffer(k.__webglDepthbuffer),k.__webglMultisampledFramebuffer&&t.deleteFramebuffer(k.__webglMultisampledFramebuffer),k.__webglColorRenderbuffer)for(let oe=0;oe<k.__webglColorRenderbuffer.length;oe++)k.__webglColorRenderbuffer[oe]&&t.deleteRenderbuffer(k.__webglColorRenderbuffer[oe]);k.__webglDepthRenderbuffer&&t.deleteRenderbuffer(k.__webglDepthRenderbuffer)}let j=U.textures;for(let oe=0,ce=j.length;oe<ce;oe++){let ie=i.get(j[oe]);ie.__webglTexture&&(t.deleteTexture(ie.__webglTexture),o.memory.textures--),i.remove(j[oe])}i.remove(U)}let C=0;function P(){C=0}function D(){let U=C;return U>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+r.maxTextures),C+=1,U}function O(U){let k=[];return k.push(U.wrapS),k.push(U.wrapT),k.push(U.wrapR||0),k.push(U.magFilter),k.push(U.minFilter),k.push(U.anisotropy),k.push(U.internalFormat),k.push(U.format),k.push(U.type),k.push(U.generateMipmaps),k.push(U.premultiplyAlpha),k.push(U.flipY),k.push(U.unpackAlignment),k.push(U.colorSpace),k.join()}function G(U,k){let j=i.get(U);if(U.isVideoTexture&&Ee(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&j.__version!==U.version){let oe=U.image;if(oe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(j,U,k);return}}else U.isExternalTexture&&(j.__webglTexture=U.sourceTexture?U.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,j.__webglTexture,t.TEXTURE0+k)}function L(U,k){let j=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&j.__version!==U.version){ee(j,U,k);return}n.bindTexture(t.TEXTURE_2D_ARRAY,j.__webglTexture,t.TEXTURE0+k)}function I(U,k){let j=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&j.__version!==U.version){ee(j,U,k);return}n.bindTexture(t.TEXTURE_3D,j.__webglTexture,t.TEXTURE0+k)}function R(U,k){let j=i.get(U);if(U.version>0&&j.__version!==U.version){q(j,U,k);return}n.bindTexture(t.TEXTURE_CUBE_MAP,j.__webglTexture,t.TEXTURE0+k)}let V={[Na]:t.REPEAT,[Ls]:t.CLAMP_TO_EDGE,[pf]:t.MIRRORED_REPEAT},B={[fi]:t.NEAREST,[Vx]:t.NEAREST_MIPMAP_NEAREST,[Tc]:t.NEAREST_MIPMAP_LINEAR,[nr]:t.LINEAR,[Yf]:t.LINEAR_MIPMAP_NEAREST,[Vs]:t.LINEAR_MIPMAP_LINEAR},J={[qx]:t.NEVER,[$x]:t.ALWAYS,[Yx]:t.LESS,[$p]:t.LEQUAL,[jx]:t.EQUAL,[Jx]:t.GEQUAL,[Zx]:t.GREATER,[Kx]:t.NOTEQUAL};function te(U,k){if(k.type===ir&&e.has("OES_texture_float_linear")===!1&&(k.magFilter===nr||k.magFilter===Yf||k.magFilter===Tc||k.magFilter===Vs||k.minFilter===nr||k.minFilter===Yf||k.minFilter===Tc||k.minFilter===Vs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(U,t.TEXTURE_WRAP_S,V[k.wrapS]),t.texParameteri(U,t.TEXTURE_WRAP_T,V[k.wrapT]),(U===t.TEXTURE_3D||U===t.TEXTURE_2D_ARRAY)&&t.texParameteri(U,t.TEXTURE_WRAP_R,V[k.wrapR]),t.texParameteri(U,t.TEXTURE_MAG_FILTER,B[k.magFilter]),t.texParameteri(U,t.TEXTURE_MIN_FILTER,B[k.minFilter]),k.compareFunction&&(t.texParameteri(U,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(U,t.TEXTURE_COMPARE_FUNC,J[k.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(k.magFilter===fi||k.minFilter!==Tc&&k.minFilter!==Vs||k.type===ir&&e.has("OES_texture_float_linear")===!1)return;if(k.anisotropy>1||i.get(k).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");t.texParameterf(U,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(k.anisotropy,r.getMaxAnisotropy())),i.get(k).__currentAnisotropy=k.anisotropy}}}function se(U,k){let j=!1;U.__webglInit===void 0&&(U.__webglInit=!0,k.addEventListener("dispose",T));let oe=k.source,ce=d.get(oe);ce===void 0&&(ce={},d.set(oe,ce));let ie=O(k);if(ie!==U.__cacheKey){ce[ie]===void 0&&(ce[ie]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,j=!0),ce[ie].usedTimes++;let we=ce[U.__cacheKey];we!==void 0&&(ce[U.__cacheKey].usedTimes--,we.usedTimes===0&&A(k)),U.__cacheKey=ie,U.__webglTexture=ce[ie].texture}return j}function Te(U,k,j){return Math.floor(Math.floor(U/j)/k)}function pe(U,k,j,oe){let ie=U.updateRanges;if(ie.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,k.width,k.height,j,oe,k.data);else{ie.sort((me,Ce)=>me.start-Ce.start);let we=0;for(let me=1;me<ie.length;me++){let Ce=ie[we],Ye=ie[me],Be=Ce.start+Ce.count,be=Te(Ye.start,k.width,4),lt=Te(Ce.start,k.width,4);Ye.start<=Be+1&&be===lt&&Te(Ye.start+Ye.count-1,k.width,4)===be?Ce.count=Math.max(Ce.count,Ye.start+Ye.count-Ce.start):(++we,ie[we]=Ye)}ie.length=we+1;let ne=t.getParameter(t.UNPACK_ROW_LENGTH),Re=t.getParameter(t.UNPACK_SKIP_PIXELS),Pe=t.getParameter(t.UNPACK_SKIP_ROWS);t.pixelStorei(t.UNPACK_ROW_LENGTH,k.width);for(let me=0,Ce=ie.length;me<Ce;me++){let Ye=ie[me],Be=Math.floor(Ye.start/4),be=Math.ceil(Ye.count/4),lt=Be%k.width,H=Math.floor(Be/k.width),fe=be,ye=1;t.pixelStorei(t.UNPACK_SKIP_PIXELS,lt),t.pixelStorei(t.UNPACK_SKIP_ROWS,H),n.texSubImage2D(t.TEXTURE_2D,0,lt,H,fe,ye,j,oe,k.data)}U.clearUpdateRanges(),t.pixelStorei(t.UNPACK_ROW_LENGTH,ne),t.pixelStorei(t.UNPACK_SKIP_PIXELS,Re),t.pixelStorei(t.UNPACK_SKIP_ROWS,Pe)}}function ee(U,k,j){let oe=t.TEXTURE_2D;(k.isDataArrayTexture||k.isCompressedArrayTexture)&&(oe=t.TEXTURE_2D_ARRAY),k.isData3DTexture&&(oe=t.TEXTURE_3D);let ce=se(U,k),ie=k.source;n.bindTexture(oe,U.__webglTexture,t.TEXTURE0+j);let we=i.get(ie);if(ie.version!==we.__version||ce===!0){n.activeTexture(t.TEXTURE0+j);let ne=bt.getPrimaries(bt.workingColorSpace),Re=k.colorSpace===as?null:bt.getPrimaries(k.colorSpace),Pe=k.colorSpace===as||ne===Re?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,k.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,k.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let me=x(k.image,!1,r.maxTextureSize);me=Ge(k,me);let Ce=s.convert(k.format,k.colorSpace),Ye=s.convert(k.type),Be=_(k.internalFormat,Ce,Ye,k.colorSpace,k.isVideoTexture);te(oe,k);let be,lt=k.mipmaps,H=k.isVideoTexture!==!0,fe=we.__version===void 0||ce===!0,ye=ie.dataReady,ze=M(k,me);if(k.isDepthTexture)Be=v(k.format===ja,k.type),fe&&(H?n.texStorage2D(t.TEXTURE_2D,1,Be,me.width,me.height):n.texImage2D(t.TEXTURE_2D,0,Be,me.width,me.height,0,Ce,Ye,null));else if(k.isDataTexture)if(lt.length>0){H&&fe&&n.texStorage2D(t.TEXTURE_2D,ze,Be,lt[0].width,lt[0].height);for(let xe=0,he=lt.length;xe<he;xe++)be=lt[xe],H?ye&&n.texSubImage2D(t.TEXTURE_2D,xe,0,0,be.width,be.height,Ce,Ye,be.data):n.texImage2D(t.TEXTURE_2D,xe,Be,be.width,be.height,0,Ce,Ye,be.data);k.generateMipmaps=!1}else H?(fe&&n.texStorage2D(t.TEXTURE_2D,ze,Be,me.width,me.height),ye&&pe(k,me,Ce,Ye)):n.texImage2D(t.TEXTURE_2D,0,Be,me.width,me.height,0,Ce,Ye,me.data);else if(k.isCompressedTexture)if(k.isCompressedArrayTexture){H&&fe&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ze,Be,lt[0].width,lt[0].height,me.depth);for(let xe=0,he=lt.length;xe<he;xe++)if(be=lt[xe],k.format!==Bi)if(Ce!==null)if(H){if(ye)if(k.layerUpdates.size>0){let ve=sm(be.width,be.height,k.format,k.type);for(let tt of k.layerUpdates){let Ct=be.data.subarray(tt*ve/be.data.BYTES_PER_ELEMENT,(tt+1)*ve/be.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,xe,0,0,tt,be.width,be.height,1,Ce,Ct)}k.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,xe,0,0,0,be.width,be.height,me.depth,Ce,be.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,xe,Be,be.width,be.height,me.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?ye&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,xe,0,0,0,be.width,be.height,me.depth,Ce,Ye,be.data):n.texImage3D(t.TEXTURE_2D_ARRAY,xe,Be,be.width,be.height,me.depth,0,Ce,Ye,be.data)}else{H&&fe&&n.texStorage2D(t.TEXTURE_2D,ze,Be,lt[0].width,lt[0].height);for(let xe=0,he=lt.length;xe<he;xe++)be=lt[xe],k.format!==Bi?Ce!==null?H?ye&&n.compressedTexSubImage2D(t.TEXTURE_2D,xe,0,0,be.width,be.height,Ce,be.data):n.compressedTexImage2D(t.TEXTURE_2D,xe,Be,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?ye&&n.texSubImage2D(t.TEXTURE_2D,xe,0,0,be.width,be.height,Ce,Ye,be.data):n.texImage2D(t.TEXTURE_2D,xe,Be,be.width,be.height,0,Ce,Ye,be.data)}else if(k.isDataArrayTexture)if(H){if(fe&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ze,Be,me.width,me.height,me.depth),ye)if(k.layerUpdates.size>0){let xe=sm(me.width,me.height,k.format,k.type);for(let he of k.layerUpdates){let ve=me.data.subarray(he*xe/me.data.BYTES_PER_ELEMENT,(he+1)*xe/me.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,he,me.width,me.height,1,Ce,Ye,ve)}k.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Ce,Ye,me.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,Be,me.width,me.height,me.depth,0,Ce,Ye,me.data);else if(k.isData3DTexture)H?(fe&&n.texStorage3D(t.TEXTURE_3D,ze,Be,me.width,me.height,me.depth),ye&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Ce,Ye,me.data)):n.texImage3D(t.TEXTURE_3D,0,Be,me.width,me.height,me.depth,0,Ce,Ye,me.data);else if(k.isFramebufferTexture){if(fe)if(H)n.texStorage2D(t.TEXTURE_2D,ze,Be,me.width,me.height);else{let xe=me.width,he=me.height;for(let ve=0;ve<ze;ve++)n.texImage2D(t.TEXTURE_2D,ve,Be,xe,he,0,Ce,Ye,null),xe>>=1,he>>=1}}else if(lt.length>0){if(H&&fe){let xe=pt(lt[0]);n.texStorage2D(t.TEXTURE_2D,ze,Be,xe.width,xe.height)}for(let xe=0,he=lt.length;xe<he;xe++)be=lt[xe],H?ye&&n.texSubImage2D(t.TEXTURE_2D,xe,0,0,Ce,Ye,be):n.texImage2D(t.TEXTURE_2D,xe,Be,Ce,Ye,be);k.generateMipmaps=!1}else if(H){if(fe){let xe=pt(me);n.texStorage2D(t.TEXTURE_2D,ze,Be,xe.width,xe.height)}ye&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,Ce,Ye,me)}else n.texImage2D(t.TEXTURE_2D,0,Be,Ce,Ye,me);g(k)&&p(oe),we.__version=ie.version,k.onUpdate&&k.onUpdate(k)}U.__version=k.version}function q(U,k,j){if(k.image.length!==6)return;let oe=se(U,k),ce=k.source;n.bindTexture(t.TEXTURE_CUBE_MAP,U.__webglTexture,t.TEXTURE0+j);let ie=i.get(ce);if(ce.version!==ie.__version||oe===!0){n.activeTexture(t.TEXTURE0+j);let we=bt.getPrimaries(bt.workingColorSpace),ne=k.colorSpace===as?null:bt.getPrimaries(k.colorSpace),Re=k.colorSpace===as||we===ne?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,k.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,k.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let Pe=k.isCompressedTexture||k.image[0].isCompressedTexture,me=k.image[0]&&k.image[0].isDataTexture,Ce=[];for(let he=0;he<6;he++)!Pe&&!me?Ce[he]=x(k.image[he],!0,r.maxCubemapSize):Ce[he]=me?k.image[he].image:k.image[he],Ce[he]=Ge(k,Ce[he]);let Ye=Ce[0],Be=s.convert(k.format,k.colorSpace),be=s.convert(k.type),lt=_(k.internalFormat,Be,be,k.colorSpace),H=k.isVideoTexture!==!0,fe=ie.__version===void 0||oe===!0,ye=ce.dataReady,ze=M(k,Ye);te(t.TEXTURE_CUBE_MAP,k);let xe;if(Pe){H&&fe&&n.texStorage2D(t.TEXTURE_CUBE_MAP,ze,lt,Ye.width,Ye.height);for(let he=0;he<6;he++){xe=Ce[he].mipmaps;for(let ve=0;ve<xe.length;ve++){let tt=xe[ve];k.format!==Bi?Be!==null?H?ye&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+he,ve,0,0,tt.width,tt.height,Be,tt.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+he,ve,lt,tt.width,tt.height,0,tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?ye&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+he,ve,0,0,tt.width,tt.height,Be,be,tt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+he,ve,lt,tt.width,tt.height,0,Be,be,tt.data)}}}else{if(xe=k.mipmaps,H&&fe){xe.length>0&&ze++;let he=pt(Ce[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,ze,lt,he.width,he.height)}for(let he=0;he<6;he++)if(me){H?ye&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Ce[he].width,Ce[he].height,Be,be,Ce[he].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,lt,Ce[he].width,Ce[he].height,0,Be,be,Ce[he].data);for(let ve=0;ve<xe.length;ve++){let Ct=xe[ve].image[he].image;H?ye&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+he,ve+1,0,0,Ct.width,Ct.height,Be,be,Ct.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+he,ve+1,lt,Ct.width,Ct.height,0,Be,be,Ct.data)}}else{H?ye&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Be,be,Ce[he]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,lt,Be,be,Ce[he]);for(let ve=0;ve<xe.length;ve++){let tt=xe[ve];H?ye&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+he,ve+1,0,0,Be,be,tt.image[he]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+he,ve+1,lt,Be,be,tt.image[he])}}}g(k)&&p(t.TEXTURE_CUBE_MAP),ie.__version=ce.version,k.onUpdate&&k.onUpdate(k)}U.__version=k.version}function de(U,k,j,oe,ce,ie){let we=s.convert(j.format,j.colorSpace),ne=s.convert(j.type),Re=_(j.internalFormat,we,ne,j.colorSpace),Pe=i.get(k),me=i.get(j);if(me.__renderTarget=k,!Pe.__hasExternalTextures){let Ce=Math.max(1,k.width>>ie),Ye=Math.max(1,k.height>>ie);ce===t.TEXTURE_3D||ce===t.TEXTURE_2D_ARRAY?n.texImage3D(ce,ie,Re,Ce,Ye,k.depth,0,we,ne,null):n.texImage2D(ce,ie,Re,Ce,Ye,0,we,ne,null)}n.bindFramebuffer(t.FRAMEBUFFER,U),X(k)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,oe,ce,me.__webglTexture,0,at(k)):(ce===t.TEXTURE_2D||ce>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,oe,ce,me.__webglTexture,ie),n.bindFramebuffer(t.FRAMEBUFFER,null)}function re(U,k,j){if(t.bindRenderbuffer(t.RENDERBUFFER,U),k.depthBuffer){let oe=k.depthTexture,ce=oe&&oe.isDepthTexture?oe.type:null,ie=v(k.stencilBuffer,ce),we=k.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ne=at(k);X(k)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ne,ie,k.width,k.height):j?t.renderbufferStorageMultisample(t.RENDERBUFFER,ne,ie,k.width,k.height):t.renderbufferStorage(t.RENDERBUFFER,ie,k.width,k.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,we,t.RENDERBUFFER,U)}else{let oe=k.textures;for(let ce=0;ce<oe.length;ce++){let ie=oe[ce],we=s.convert(ie.format,ie.colorSpace),ne=s.convert(ie.type),Re=_(ie.internalFormat,we,ne,ie.colorSpace),Pe=at(k);j&&X(k)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Pe,Re,k.width,k.height):X(k)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Pe,Re,k.width,k.height):t.renderbufferStorage(t.RENDERBUFFER,Re,k.width,k.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ue(U,k){if(k&&k.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,U),!(k.depthTexture&&k.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let oe=i.get(k.depthTexture);oe.__renderTarget=k,(!oe.__webglTexture||k.depthTexture.image.width!==k.width||k.depthTexture.image.height!==k.height)&&(k.depthTexture.image.width=k.width,k.depthTexture.image.height=k.height,k.depthTexture.needsUpdate=!0),G(k.depthTexture,0);let ce=oe.__webglTexture,ie=at(k);if(k.depthTexture.format===Ua)X(k)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ce,0,ie):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ce,0);else if(k.depthTexture.format===ja)X(k)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ce,0,ie):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function _e(U){let k=i.get(U),j=U.isWebGLCubeRenderTarget===!0;if(k.__boundDepthTexture!==U.depthTexture){let oe=U.depthTexture;if(k.__depthDisposeCallback&&k.__depthDisposeCallback(),oe){let ce=()=>{delete k.__boundDepthTexture,delete k.__depthDisposeCallback,oe.removeEventListener("dispose",ce)};oe.addEventListener("dispose",ce),k.__depthDisposeCallback=ce}k.__boundDepthTexture=oe}if(U.depthTexture&&!k.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");let oe=U.texture.mipmaps;oe&&oe.length>0?ue(k.__webglFramebuffer[0],U):ue(k.__webglFramebuffer,U)}else if(j){k.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(n.bindFramebuffer(t.FRAMEBUFFER,k.__webglFramebuffer[oe]),k.__webglDepthbuffer[oe]===void 0)k.__webglDepthbuffer[oe]=t.createRenderbuffer(),re(k.__webglDepthbuffer[oe],U,!1);else{let ce=U.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ie=k.__webglDepthbuffer[oe];t.bindRenderbuffer(t.RENDERBUFFER,ie),t.framebufferRenderbuffer(t.FRAMEBUFFER,ce,t.RENDERBUFFER,ie)}}else{let oe=U.texture.mipmaps;if(oe&&oe.length>0?n.bindFramebuffer(t.FRAMEBUFFER,k.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,k.__webglFramebuffer),k.__webglDepthbuffer===void 0)k.__webglDepthbuffer=t.createRenderbuffer(),re(k.__webglDepthbuffer,U,!1);else{let ce=U.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ie=k.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ie),t.framebufferRenderbuffer(t.FRAMEBUFFER,ce,t.RENDERBUFFER,ie)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function De(U,k,j){let oe=i.get(U);k!==void 0&&de(oe.__webglFramebuffer,U,U.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),j!==void 0&&_e(U)}function N(U){let k=U.texture,j=i.get(U),oe=i.get(k);U.addEventListener("dispose",E);let ce=U.textures,ie=U.isWebGLCubeRenderTarget===!0,we=ce.length>1;if(we||(oe.__webglTexture===void 0&&(oe.__webglTexture=t.createTexture()),oe.__version=k.version,o.memory.textures++),ie){j.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(k.mipmaps&&k.mipmaps.length>0){j.__webglFramebuffer[ne]=[];for(let Re=0;Re<k.mipmaps.length;Re++)j.__webglFramebuffer[ne][Re]=t.createFramebuffer()}else j.__webglFramebuffer[ne]=t.createFramebuffer()}else{if(k.mipmaps&&k.mipmaps.length>0){j.__webglFramebuffer=[];for(let ne=0;ne<k.mipmaps.length;ne++)j.__webglFramebuffer[ne]=t.createFramebuffer()}else j.__webglFramebuffer=t.createFramebuffer();if(we)for(let ne=0,Re=ce.length;ne<Re;ne++){let Pe=i.get(ce[ne]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=t.createTexture(),o.memory.textures++)}if(U.samples>0&&X(U)===!1){j.__webglMultisampledFramebuffer=t.createFramebuffer(),j.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let ne=0;ne<ce.length;ne++){let Re=ce[ne];j.__webglColorRenderbuffer[ne]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,j.__webglColorRenderbuffer[ne]);let Pe=s.convert(Re.format,Re.colorSpace),me=s.convert(Re.type),Ce=_(Re.internalFormat,Pe,me,Re.colorSpace,U.isXRRenderTarget===!0),Ye=at(U);t.renderbufferStorageMultisample(t.RENDERBUFFER,Ye,Ce,U.width,U.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ne,t.RENDERBUFFER,j.__webglColorRenderbuffer[ne])}t.bindRenderbuffer(t.RENDERBUFFER,null),U.depthBuffer&&(j.__webglDepthRenderbuffer=t.createRenderbuffer(),re(j.__webglDepthRenderbuffer,U,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ie){n.bindTexture(t.TEXTURE_CUBE_MAP,oe.__webglTexture),te(t.TEXTURE_CUBE_MAP,k);for(let ne=0;ne<6;ne++)if(k.mipmaps&&k.mipmaps.length>0)for(let Re=0;Re<k.mipmaps.length;Re++)de(j.__webglFramebuffer[ne][Re],U,k,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Re);else de(j.__webglFramebuffer[ne],U,k,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);g(k)&&p(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(we){for(let ne=0,Re=ce.length;ne<Re;ne++){let Pe=ce[ne],me=i.get(Pe),Ce=t.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Ce=U.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(Ce,me.__webglTexture),te(Ce,Pe),de(j.__webglFramebuffer,U,Pe,t.COLOR_ATTACHMENT0+ne,Ce,0),g(Pe)&&p(Ce)}n.unbindTexture()}else{let ne=t.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ne=U.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ne,oe.__webglTexture),te(ne,k),k.mipmaps&&k.mipmaps.length>0)for(let Re=0;Re<k.mipmaps.length;Re++)de(j.__webglFramebuffer[Re],U,k,t.COLOR_ATTACHMENT0,ne,Re);else de(j.__webglFramebuffer,U,k,t.COLOR_ATTACHMENT0,ne,0);g(k)&&p(ne),n.unbindTexture()}U.depthBuffer&&_e(U)}function Oe(U){let k=U.textures;for(let j=0,oe=k.length;j<oe;j++){let ce=k[j];if(g(ce)){let ie=y(U),we=i.get(ce).__webglTexture;n.bindTexture(ie,we),p(ie),n.unbindTexture()}}}let Ue=[],ke=[];function Ae(U){if(U.samples>0){if(X(U)===!1){let k=U.textures,j=U.width,oe=U.height,ce=t.COLOR_BUFFER_BIT,ie=U.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,we=i.get(U),ne=k.length>1;if(ne)for(let Pe=0;Pe<k.length;Pe++)n.bindFramebuffer(t.FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Pe,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,we.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Pe,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer);let Re=U.texture.mipmaps;Re&&Re.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Pe=0;Pe<k.length;Pe++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ce|=t.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ce|=t.STENCIL_BUFFER_BIT)),ne){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,we.__webglColorRenderbuffer[Pe]);let me=i.get(k[Pe]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,me,0)}t.blitFramebuffer(0,0,j,oe,0,0,j,oe,ce,t.NEAREST),l===!0&&(Ue.length=0,ke.length=0,Ue.push(t.COLOR_ATTACHMENT0+Pe),U.depthBuffer&&U.resolveDepthBuffer===!1&&(Ue.push(ie),ke.push(ie),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,ke)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Ue))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ne)for(let Pe=0;Pe<k.length;Pe++){n.bindFramebuffer(t.FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Pe,t.RENDERBUFFER,we.__webglColorRenderbuffer[Pe]);let me=i.get(k[Pe]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,we.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Pe,t.TEXTURE_2D,me,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){let k=U.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[k])}}}function at(U){return Math.min(r.maxSamples,U.samples)}function X(U){let k=i.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&k.__useRenderToTexture!==!1}function Ee(U){let k=o.render.frame;u.get(U)!==k&&(u.set(U,k),U.update())}function Ge(U,k){let j=U.colorSpace,oe=U.format,ce=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||j!==Mo&&j!==as&&(bt.getTransfer(j)===Dt?(oe!==Bi||ce!==Tr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),k}function pt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=P,this.setTexture2D=G,this.setTexture2DArray=L,this.setTexture3D=I,this.setTextureCube=R,this.rebindTextures=De,this.setupRenderTarget=N,this.updateRenderTargetMipmap=Oe,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=de,this.useMultisampledRTT=X}function u3(t,e){function n(i,r=as){let s,o=bt.getTransfer(r);if(i===Tr)return t.UNSIGNED_BYTE;if(i===Zf)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Kf)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Yp)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===jp)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Xp)return t.BYTE;if(i===qp)return t.SHORT;if(i===Xa)return t.UNSIGNED_SHORT;if(i===jf)return t.INT;if(i===Ar)return t.UNSIGNED_INT;if(i===ir)return t.FLOAT;if(i===qa)return t.HALF_FLOAT;if(i===Zp)return t.ALPHA;if(i===Kp)return t.RGB;if(i===Bi)return t.RGBA;if(i===Ua)return t.DEPTH_COMPONENT;if(i===ja)return t.DEPTH_STENCIL;if(i===Jf)return t.RED;if(i===$f)return t.RED_INTEGER;if(i===Jp)return t.RG;if(i===Qf)return t.RG_INTEGER;if(i===eh)return t.RGBA_INTEGER;if(i===Ac||i===Ec||i===bc||i===Cc)if(o===Dt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ac)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ec)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===bc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Cc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ac)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ec)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===bc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Cc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===th||i===nh||i===ih||i===rh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===th)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===nh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ih)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===rh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===sh||i===oh||i===ah)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===sh||i===oh)return o===Dt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ah)return o===Dt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===lh||i===ch||i===uh||i===fh||i===hh||i===dh||i===ph||i===mh||i===gh||i===xh||i===vh||i===yh||i===_h||i===Mh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===lh)return o===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ch)return o===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===uh)return o===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===fh)return o===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===hh)return o===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===dh)return o===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ph)return o===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===mh)return o===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===gh)return o===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xh)return o===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vh)return o===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yh)return o===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_h)return o===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Mh)return o===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wh||i===Sh||i===Th)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===wh)return o===Dt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Sh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Th)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ah||i===Eh||i===bh||i===Ch)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ah)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Eh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===bh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ch)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ya?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}var f3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h3=`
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

}`,vm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){let i=new mc(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,i=new vn({vertexShader:f3,fragmentShader:h3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new ln(new Si(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ym=class extends Qr{constructor(e,n){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new vm,p={},y=n.getContextAttributes(),_=null,v=null,M=[],T=[],E=new Ke,b=null,A=new En;A.viewport=new Zt;let S=new En;S.viewport=new Zt;let C=[A,S],P=new Ff,D=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let q=M[ee];return q===void 0&&(q=new Va,M[ee]=q),q.getTargetRaySpace()},this.getControllerGrip=function(ee){let q=M[ee];return q===void 0&&(q=new Va,M[ee]=q),q.getGripSpace()},this.getHand=function(ee){let q=M[ee];return q===void 0&&(q=new Va,M[ee]=q),q.getHandSpace()};function G(ee){let q=T.indexOf(ee.inputSource);if(q===-1)return;let de=M[q];de!==void 0&&(de.update(ee.inputSource,ee.frame,c||o),de.dispatchEvent({type:ee.type,data:ee.inputSource}))}function L(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",L),r.removeEventListener("inputsourceschange",I);for(let ee=0;ee<M.length;ee++){let q=T[ee];q!==null&&(T[ee]=null,M[ee].disconnect(q))}D=null,O=null,g.reset();for(let ee in p)delete p[ee];e.setRenderTarget(_),f=null,d=null,h=null,r=null,v=null,pe.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){s=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,n)),h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(ee){if(r=ee,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",L),r.addEventListener("inputsourceschange",I),y.xrCompatible!==!0&&await n.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,re=null,ue=null;y.depth&&(ue=y.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,de=y.stencil?ja:Ua,re=y.stencil?Ya:Ar);let _e={colorFormat:n.RGBA8,depthFormat:ue,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(_e),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Fi(d.textureWidth,d.textureHeight,{format:Bi,type:Tr,depthTexture:new Eo(d.textureWidth,d.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let de={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,n,de),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Fi(f.framebufferWidth,f.framebufferHeight,{format:Bi,type:Tr,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),pe.setContext(r),pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function I(ee){for(let q=0;q<ee.removed.length;q++){let de=ee.removed[q],re=T.indexOf(de);re>=0&&(T[re]=null,M[re].disconnect(de))}for(let q=0;q<ee.added.length;q++){let de=ee.added[q],re=T.indexOf(de);if(re===-1){for(let _e=0;_e<M.length;_e++)if(_e>=T.length){T.push(de),re=_e;break}else if(T[_e]===null){T[_e]=de,re=_e;break}if(re===-1)break}let ue=M[re];ue&&ue.connect(de)}}let R=new Y,V=new Y;function B(ee,q,de){R.setFromMatrixPosition(q.matrixWorld),V.setFromMatrixPosition(de.matrixWorld);let re=R.distanceTo(V),ue=q.projectionMatrix.elements,_e=de.projectionMatrix.elements,De=ue[14]/(ue[10]-1),N=ue[14]/(ue[10]+1),Oe=(ue[9]+1)/ue[5],Ue=(ue[9]-1)/ue[5],ke=(ue[8]-1)/ue[0],Ae=(_e[8]+1)/_e[0],at=De*ke,X=De*Ae,Ee=re/(-ke+Ae),Ge=Ee*-ke;if(q.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(Ge),ee.translateZ(Ee),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),ue[10]===-1)ee.projectionMatrix.copy(q.projectionMatrix),ee.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let pt=De+Ee,U=N+Ee,k=at-Ge,j=X+(re-Ge),oe=Oe*N/U*pt,ce=Ue*N/U*pt;ee.projectionMatrix.makePerspective(k,j,oe,ce,pt,U),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function J(ee,q){q===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(q.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(r===null)return;let q=ee.near,de=ee.far;g.texture!==null&&(g.depthNear>0&&(q=g.depthNear),g.depthFar>0&&(de=g.depthFar)),P.near=S.near=A.near=q,P.far=S.far=A.far=de,(D!==P.near||O!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),D=P.near,O=P.far),P.layers.mask=ee.layers.mask|6,A.layers.mask=P.layers.mask&3,S.layers.mask=P.layers.mask&5;let re=ee.parent,ue=P.cameras;J(P,re);for(let _e=0;_e<ue.length;_e++)J(ue[_e],re);ue.length===2?B(P,A,S):P.projectionMatrix.copy(A.projectionMatrix),te(ee,P,re)};function te(ee,q,de){de===null?ee.matrix.copy(q.matrixWorld):(ee.matrix.copy(de.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(q.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(q.projectionMatrix),ee.projectionMatrixInverse.copy(q.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=xf*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(ee){l=ee,d!==null&&(d.fixedFoveation=ee),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ee)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(ee){return p[ee]};let se=null;function Te(ee,q){if(u=q.getViewerPose(c||o),m=q,u!==null){let de=u.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let re=!1;de.length!==P.cameras.length&&(P.cameras.length=0,re=!0);for(let N=0;N<de.length;N++){let Oe=de[N],Ue=null;if(f!==null)Ue=f.getViewport(Oe);else{let Ae=h.getViewSubImage(d,Oe);Ue=Ae.viewport,N===0&&(e.setRenderTargetTextures(v,Ae.colorTexture,Ae.depthStencilTexture),e.setRenderTarget(v))}let ke=C[N];ke===void 0&&(ke=new En,ke.layers.enable(N),ke.viewport=new Zt,C[N]=ke),ke.matrix.fromArray(Oe.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(Oe.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),N===0&&(P.matrix.copy(ke.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),re===!0&&P.cameras.push(ke)}let ue=r.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let N=h.getDepthInformation(de[0]);N&&N.isValid&&N.texture&&g.init(N,r.renderState)}if(ue&&ue.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let N=0;N<de.length;N++){let Oe=de[N].camera;if(Oe){let Ue=p[Oe];Ue||(Ue=new mc,p[Oe]=Ue);let ke=h.getCameraImage(Oe);Ue.sourceTexture=ke}}}}for(let de=0;de<M.length;de++){let re=T[de],ue=M[de];re!==null&&ue!==void 0&&ue.update(re,q,c||o)}se&&se(ee,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),m=null}let pe=new Pv;pe.setAnimationLoop(Te),this.setAnimationLoop=function(ee){se=ee},this.dispose=function(){}}},Do=new wr,d3=new Pt;function p3(t,e){function n(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,tm(t)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,y,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),h(g,p)):p.isMeshPhongMaterial?(s(g,p),u(g,p)):p.isMeshStandardMaterial?(s(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),x(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,y,_):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,n(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,n(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Pn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,n(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Pn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,n(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,n(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=e.get(p),_=y.envMap,v=y.envMapRotation;_&&(g.envMap.value=_,Do.copy(v),Do.x*=-1,Do.y*=-1,Do.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Do.y*=-1,Do.z*=-1),g.envMapRotation.value.setFromMatrix4(d3.makeRotationFromEuler(Do)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,n(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=_*.5,p.map&&(g.map.value=p.map,n(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,n(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Pn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function m3(t,e,n,i){let r={},s={},o=[],a=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){let v=_.program;i.uniformBlockBinding(y,v)}function c(y,_){let v=r[y.id];v===void 0&&(m(y),v=u(y),r[y.id]=v,y.addEventListener("dispose",g));let M=_.program;i.updateUBOMapping(y,M);let T=e.render.frame;s[y.id]!==T&&(d(y),s[y.id]=T)}function u(y){let _=h();y.__bindingPointIndex=_;let v=t.createBuffer(),M=y.__size,T=y.usage;return t.bindBuffer(t.UNIFORM_BUFFER,v),t.bufferData(t.UNIFORM_BUFFER,M,T),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,_,v),v}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let _=r[y.id],v=y.uniforms,M=y.__cache;t.bindBuffer(t.UNIFORM_BUFFER,_);for(let T=0,E=v.length;T<E;T++){let b=Array.isArray(v[T])?v[T]:[v[T]];for(let A=0,S=b.length;A<S;A++){let C=b[A];if(f(C,T,A,M)===!0){let P=C.__offset,D=Array.isArray(C.value)?C.value:[C.value],O=0;for(let G=0;G<D.length;G++){let L=D[G],I=x(L);typeof L=="number"||typeof L=="boolean"?(C.__data[0]=L,t.bufferSubData(t.UNIFORM_BUFFER,P+O,C.__data)):L.isMatrix3?(C.__data[0]=L.elements[0],C.__data[1]=L.elements[1],C.__data[2]=L.elements[2],C.__data[3]=0,C.__data[4]=L.elements[3],C.__data[5]=L.elements[4],C.__data[6]=L.elements[5],C.__data[7]=0,C.__data[8]=L.elements[6],C.__data[9]=L.elements[7],C.__data[10]=L.elements[8],C.__data[11]=0):(L.toArray(C.__data,O),O+=I.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,P,C.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function f(y,_,v,M){let T=y.value,E=_+"_"+v;if(M[E]===void 0)return typeof T=="number"||typeof T=="boolean"?M[E]=T:M[E]=T.clone(),!0;{let b=M[E];if(typeof T=="number"||typeof T=="boolean"){if(b!==T)return M[E]=T,!0}else if(b.equals(T)===!1)return b.copy(T),!0}return!1}function m(y){let _=y.uniforms,v=0,M=16;for(let E=0,b=_.length;E<b;E++){let A=Array.isArray(_[E])?_[E]:[_[E]];for(let S=0,C=A.length;S<C;S++){let P=A[S],D=Array.isArray(P.value)?P.value:[P.value];for(let O=0,G=D.length;O<G;O++){let L=D[O],I=x(L),R=v%M,V=R%I.boundary,B=R+V;v+=V,B!==0&&M-B<I.storage&&(v+=M-B),P.__data=new Float32Array(I.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=v,v+=I.storage}}}let T=v%M;return T>0&&(v+=M-T),y.__size=v,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function g(y){let _=y.target;_.removeEventListener("dispose",g);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),t.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function p(){for(let y in r)t.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}var zh=class{constructor(e={}){let{canvas:n=Qx(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,y=[],_=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=os,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,M=!1;this._outputColorSpace=An;let T=0,E=0,b=null,A=-1,S=null,C=new Zt,P=new Zt,D=null,O=new Ze(0),G=0,L=n.width,I=n.height,R=1,V=null,B=null,J=new Zt(0,0,L,I),te=new Zt(0,0,L,I),se=!1,Te=new Ao,pe=!1,ee=!1,q=new Pt,de=new Y,re=new Zt,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function De(){return b===null?R:1}let N=i;function Oe(z,Z){return n.getContext(z,Z)}try{let z={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"180"}`),n.addEventListener("webglcontextlost",ye,!1),n.addEventListener("webglcontextrestored",ze,!1),n.addEventListener("webglcontextcreationerror",xe,!1),N===null){let Z="webgl2";if(N=Oe(Z,z),N===null)throw Oe(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(z){throw console.error("THREE.WebGLRenderer: "+z.message),z}let Ue,ke,Ae,at,X,Ee,Ge,pt,U,k,j,oe,ce,ie,we,ne,Re,Pe,me,Ce,Ye,Be,be,lt;function H(){Ue=new zA(N),Ue.init(),Be=new u3(N,Ue),ke=new EA(N,Ue,e,Be),Ae=new l3(N,Ue),ke.reversedDepthBuffer&&d&&Ae.buffers.depth.setReversed(!0),at=new NA(N),X=new ZE,Ee=new c3(N,Ue,Ae,X,ke,Be,at),Ge=new CA(v),pt=new PA(v),U=new H2(N),be=new TA(N,U),k=new LA(N,U,at,be),j=new FA(N,k,U,at),me=new UA(N,ke,Ee),ne=new bA(X),oe=new jE(v,Ge,pt,Ue,ke,be,ne),ce=new p3(v,X),ie=new JE,we=new i3(Ue),Pe=new SA(v,Ge,pt,Ae,j,f,l),Re=new o3(v,j,ke),lt=new m3(N,at,ke,Ae),Ce=new AA(N,Ue,at),Ye=new DA(N,Ue,at),at.programs=oe.programs,v.capabilities=ke,v.extensions=Ue,v.properties=X,v.renderLists=ie,v.shadowMap=Re,v.state=Ae,v.info=at}H();let fe=new ym(v,N);this.xr=fe,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let z=Ue.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=Ue.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(z){z!==void 0&&(R=z,this.setSize(L,I,!1))},this.getSize=function(z){return z.set(L,I)},this.setSize=function(z,Z,ae=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=z,I=Z,n.width=Math.floor(z*R),n.height=Math.floor(Z*R),ae===!0&&(n.style.width=z+"px",n.style.height=Z+"px"),this.setViewport(0,0,z,Z)},this.getDrawingBufferSize=function(z){return z.set(L*R,I*R).floor()},this.setDrawingBufferSize=function(z,Z,ae){L=z,I=Z,R=ae,n.width=Math.floor(z*ae),n.height=Math.floor(Z*ae),this.setViewport(0,0,z,Z)},this.getCurrentViewport=function(z){return z.copy(C)},this.getViewport=function(z){return z.copy(J)},this.setViewport=function(z,Z,ae,le){z.isVector4?J.set(z.x,z.y,z.z,z.w):J.set(z,Z,ae,le),Ae.viewport(C.copy(J).multiplyScalar(R).round())},this.getScissor=function(z){return z.copy(te)},this.setScissor=function(z,Z,ae,le){z.isVector4?te.set(z.x,z.y,z.z,z.w):te.set(z,Z,ae,le),Ae.scissor(P.copy(te).multiplyScalar(R).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(z){Ae.setScissorTest(se=z)},this.setOpaqueSort=function(z){V=z},this.setTransparentSort=function(z){B=z},this.getClearColor=function(z){return z.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(z=!0,Z=!0,ae=!0){let le=0;if(z){let K=!1;if(b!==null){let Se=b.texture.format;K=Se===eh||Se===Qf||Se===$f}if(K){let Se=b.texture.type,Le=Se===Tr||Se===Ar||Se===Xa||Se===Ya||Se===Zf||Se===Kf,Ve=Pe.getClearColor(),Fe=Pe.getClearAlpha(),it=Ve.r,ot=Ve.g,je=Ve.b;Le?(m[0]=it,m[1]=ot,m[2]=je,m[3]=Fe,N.clearBufferuiv(N.COLOR,0,m)):(x[0]=it,x[1]=ot,x[2]=je,x[3]=Fe,N.clearBufferiv(N.COLOR,0,x))}else le|=N.COLOR_BUFFER_BIT}Z&&(le|=N.DEPTH_BUFFER_BIT),ae&&(le|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ye,!1),n.removeEventListener("webglcontextrestored",ze,!1),n.removeEventListener("webglcontextcreationerror",xe,!1),Pe.dispose(),ie.dispose(),we.dispose(),X.dispose(),Ge.dispose(),pt.dispose(),j.dispose(),be.dispose(),lt.dispose(),oe.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",zi),fe.removeEventListener("sessionend",ci),yr.stop()};function ye(z){z.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function ze(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let z=at.autoReset,Z=Re.enabled,ae=Re.autoUpdate,le=Re.needsUpdate,K=Re.type;H(),at.autoReset=z,Re.enabled=Z,Re.autoUpdate=ae,Re.needsUpdate=le,Re.type=K}function xe(z){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function he(z){let Z=z.target;Z.removeEventListener("dispose",he),ve(Z)}function ve(z){tt(z),X.remove(z)}function tt(z){let Z=X.get(z).programs;Z!==void 0&&(Z.forEach(function(ae){oe.releaseProgram(ae)}),z.isShaderMaterial&&oe.releaseShaderCache(z))}this.renderBufferDirect=function(z,Z,ae,le,K,Se){Z===null&&(Z=ue);let Le=K.isMesh&&K.matrixWorld.determinant()<0,Ve=Dw(z,Z,ae,le,K);Ae.setMaterial(le,Le);let Fe=ae.index,it=1;if(le.wireframe===!0){if(Fe=k.getWireframeAttribute(ae),Fe===void 0)return;it=2}let ot=ae.drawRange,je=ae.attributes.position,_t=ot.start*it,Bt=(ot.start+ot.count)*it;Se!==null&&(_t=Math.max(_t,Se.start*it),Bt=Math.min(Bt,(Se.start+Se.count)*it)),Fe!==null?(_t=Math.max(_t,0),Bt=Math.min(Bt,Fe.count)):je!=null&&(_t=Math.max(_t,0),Bt=Math.min(Bt,je.count));let rn=Bt-_t;if(rn<0||rn===1/0)return;be.setup(K,le,Ve,ae,Fe);let Wt,Ht=Ce;if(Fe!==null&&(Wt=U.get(Fe),Ht=Ye,Ht.setIndex(Wt)),K.isMesh)le.wireframe===!0?(Ae.setLineWidth(le.wireframeLinewidth*De()),Ht.setMode(N.LINES)):Ht.setMode(N.TRIANGLES);else if(K.isLine){let Qe=le.linewidth;Qe===void 0&&(Qe=1),Ae.setLineWidth(Qe*De()),K.isLineSegments?Ht.setMode(N.LINES):K.isLineLoop?Ht.setMode(N.LINE_LOOP):Ht.setMode(N.LINE_STRIP)}else K.isPoints?Ht.setMode(N.POINTS):K.isSprite&&Ht.setMode(N.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Fa("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ht.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(Ue.get("WEBGL_multi_draw"))Ht.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Qe=K._multiDrawStarts,$t=K._multiDrawCounts,Rt=K._multiDrawCount,yi=Fe?U.get(Fe).bytesPerElement:1,xa=X.get(le).currentProgram.getUniforms();for(let _i=0;_i<Rt;_i++)xa.setValue(N,"_gl_DrawID",_i),Ht.render(Qe[_i]/yi,$t[_i])}else if(K.isInstancedMesh)Ht.renderInstances(_t,rn,K.count);else if(ae.isInstancedBufferGeometry){let Qe=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,$t=Math.min(ae.instanceCount,Qe);Ht.renderInstances(_t,rn,$t)}else Ht.render(_t,rn)};function Ct(z,Z,ae){z.transparent===!0&&z.side===Ut&&z.forceSinglePass===!1?(z.side=Pn,z.needsUpdate=!0,Lu(z,Z,ae),z.side=tr,z.needsUpdate=!0,Lu(z,Z,ae),z.side=Ut):Lu(z,Z,ae)}this.compile=function(z,Z,ae=null){ae===null&&(ae=z),p=we.get(ae),p.init(Z),_.push(p),ae.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),z!==ae&&z.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),p.setupLights();let le=new Set;return z.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Se=K.material;if(Se)if(Array.isArray(Se))for(let Le=0;Le<Se.length;Le++){let Ve=Se[Le];Ct(Ve,ae,K),le.add(Ve)}else Ct(Se,ae,K),le.add(Se)}),p=_.pop(),le},this.compileAsync=function(z,Z,ae=null){let le=this.compile(z,Z,ae);return new Promise(K=>{function Se(){if(le.forEach(function(Le){X.get(Le).currentProgram.isReady()&&le.delete(Le)}),le.size===0){K(z);return}setTimeout(Se,10)}Ue.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let ut=null;function Pi(z){ut&&ut(z)}function zi(){yr.stop()}function ci(){yr.start()}let yr=new Pv;yr.setAnimationLoop(Pi),typeof self<"u"&&yr.setContext(self),this.setAnimationLoop=function(z){ut=z,fe.setAnimationLoop(z),z===null?yr.stop():yr.start()},fe.addEventListener("sessionstart",zi),fe.addEventListener("sessionend",ci),this.render=function(z,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(Z),Z=fe.getCamera()),z.isScene===!0&&z.onBeforeRender(v,z,Z,b),p=we.get(z,_.length),p.init(Z),_.push(p),q.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Te.setFromProjectionMatrix(q,er,Z.reversedDepth),ee=this.localClippingEnabled,pe=ne.init(this.clippingPlanes,ee),g=ie.get(z,y.length),g.init(),y.push(g),fe.enabled===!0&&fe.isPresenting===!0){let Se=v.xr.getDepthSensingMesh();Se!==null&&Xl(Se,Z,-1/0,v.sortObjects)}Xl(z,Z,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(V,B),_e=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,_e&&Pe.addToRenderList(g,z),this.info.render.frame++,pe===!0&&ne.beginShadows();let ae=p.state.shadowsArray;Re.render(ae,z,Z),pe===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();let le=g.opaque,K=g.transmissive;if(p.setupLights(),Z.isArrayCamera){let Se=Z.cameras;if(K.length>0)for(let Le=0,Ve=Se.length;Le<Ve;Le++){let Fe=Se[Le];Pg(le,K,z,Fe)}_e&&Pe.render(z);for(let Le=0,Ve=Se.length;Le<Ve;Le++){let Fe=Se[Le];kg(g,z,Fe,Fe.viewport)}}else K.length>0&&Pg(le,K,z,Z),_e&&Pe.render(z),kg(g,z,Z);b!==null&&E===0&&(Ee.updateMultisampleRenderTarget(b),Ee.updateRenderTargetMipmap(b)),z.isScene===!0&&z.onAfterRender(v,z,Z),be.resetDefaultState(),A=-1,S=null,_.pop(),_.length>0?(p=_[_.length-1],pe===!0&&ne.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Xl(z,Z,ae,le){if(z.visible===!1)return;if(z.layers.test(Z.layers)){if(z.isGroup)ae=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(Z);else if(z.isLight)p.pushLight(z),z.castShadow&&p.pushShadow(z);else if(z.isSprite){if(!z.frustumCulled||Te.intersectsSprite(z)){le&&re.setFromMatrixPosition(z.matrixWorld).applyMatrix4(q);let Le=j.update(z),Ve=z.material;Ve.visible&&g.push(z,Le,Ve,ae,re.z,null)}}else if((z.isMesh||z.isLine||z.isPoints)&&(!z.frustumCulled||Te.intersectsObject(z))){let Le=j.update(z),Ve=z.material;if(le&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),re.copy(z.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),re.copy(Le.boundingSphere.center)),re.applyMatrix4(z.matrixWorld).applyMatrix4(q)),Array.isArray(Ve)){let Fe=Le.groups;for(let it=0,ot=Fe.length;it<ot;it++){let je=Fe[it],_t=Ve[je.materialIndex];_t&&_t.visible&&g.push(z,Le,_t,ae,re.z,je)}}else Ve.visible&&g.push(z,Le,Ve,ae,re.z,null)}}let Se=z.children;for(let Le=0,Ve=Se.length;Le<Ve;Le++)Xl(Se[Le],Z,ae,le)}function kg(z,Z,ae,le){let K=z.opaque,Se=z.transmissive,Le=z.transparent;p.setupLightsView(ae),pe===!0&&ne.setGlobalState(v.clippingPlanes,ae),le&&Ae.viewport(C.copy(le)),K.length>0&&zu(K,Z,ae),Se.length>0&&zu(Se,Z,ae),Le.length>0&&zu(Le,Z,ae),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function Pg(z,Z,ae,le){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[le.id]===void 0&&(p.state.transmissionRenderTarget[le.id]=new Fi(1,1,{generateMipmaps:!0,type:Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float")?qa:Tr,minFilter:Vs,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:bt.workingColorSpace}));let Se=p.state.transmissionRenderTarget[le.id],Le=le.viewport||C;Se.setSize(Le.z*v.transmissionResolutionScale,Le.w*v.transmissionResolutionScale);let Ve=v.getRenderTarget(),Fe=v.getActiveCubeFace(),it=v.getActiveMipmapLevel();v.setRenderTarget(Se),v.getClearColor(O),G=v.getClearAlpha(),G<1&&v.setClearColor(16777215,.5),v.clear(),_e&&Pe.render(ae);let ot=v.toneMapping;v.toneMapping=os;let je=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),p.setupLightsView(le),pe===!0&&ne.setGlobalState(v.clippingPlanes,le),zu(z,ae,le),Ee.updateMultisampleRenderTarget(Se),Ee.updateRenderTargetMipmap(Se),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let _t=!1;for(let Bt=0,rn=Z.length;Bt<rn;Bt++){let Wt=Z[Bt],Ht=Wt.object,Qe=Wt.geometry,$t=Wt.material,Rt=Wt.group;if($t.side===Ut&&Ht.layers.test(le.layers)){let yi=$t.side;$t.side=Pn,$t.needsUpdate=!0,zg(Ht,ae,le,Qe,$t,Rt),$t.side=yi,$t.needsUpdate=!0,_t=!0}}_t===!0&&(Ee.updateMultisampleRenderTarget(Se),Ee.updateRenderTargetMipmap(Se))}v.setRenderTarget(Ve,Fe,it),v.setClearColor(O,G),je!==void 0&&(le.viewport=je),v.toneMapping=ot}function zu(z,Z,ae){let le=Z.isScene===!0?Z.overrideMaterial:null;for(let K=0,Se=z.length;K<Se;K++){let Le=z[K],Ve=Le.object,Fe=Le.geometry,it=Le.group,ot=Le.material;ot.allowOverride===!0&&le!==null&&(ot=le),Ve.layers.test(ae.layers)&&zg(Ve,Z,ae,Fe,ot,it)}}function zg(z,Z,ae,le,K,Se){z.onBeforeRender(v,Z,ae,le,K,Se),z.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),K.onBeforeRender(v,Z,ae,le,z,Se),K.transparent===!0&&K.side===Ut&&K.forceSinglePass===!1?(K.side=Pn,K.needsUpdate=!0,v.renderBufferDirect(ae,Z,le,K,z,Se),K.side=tr,K.needsUpdate=!0,v.renderBufferDirect(ae,Z,le,K,z,Se),K.side=Ut):v.renderBufferDirect(ae,Z,le,K,z,Se),z.onAfterRender(v,Z,ae,le,K,Se)}function Lu(z,Z,ae){Z.isScene!==!0&&(Z=ue);let le=X.get(z),K=p.state.lights,Se=p.state.shadowsArray,Le=K.state.version,Ve=oe.getParameters(z,K.state,Se,Z,ae),Fe=oe.getProgramCacheKey(Ve),it=le.programs;le.environment=z.isMeshStandardMaterial?Z.environment:null,le.fog=Z.fog,le.envMap=(z.isMeshStandardMaterial?pt:Ge).get(z.envMap||le.environment),le.envMapRotation=le.environment!==null&&z.envMap===null?Z.environmentRotation:z.envMapRotation,it===void 0&&(z.addEventListener("dispose",he),it=new Map,le.programs=it);let ot=it.get(Fe);if(ot!==void 0){if(le.currentProgram===ot&&le.lightsStateVersion===Le)return Dg(z,Ve),ot}else Ve.uniforms=oe.getUniforms(z),z.onBeforeCompile(Ve,v),ot=oe.acquireProgram(Ve,Fe),it.set(Fe,ot),le.uniforms=Ve.uniforms;let je=le.uniforms;return(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)&&(je.clippingPlanes=ne.uniform),Dg(z,Ve),le.needsLights=Uw(z),le.lightsStateVersion=Le,le.needsLights&&(je.ambientLightColor.value=K.state.ambient,je.lightProbe.value=K.state.probe,je.directionalLights.value=K.state.directional,je.directionalLightShadows.value=K.state.directionalShadow,je.spotLights.value=K.state.spot,je.spotLightShadows.value=K.state.spotShadow,je.rectAreaLights.value=K.state.rectArea,je.ltc_1.value=K.state.rectAreaLTC1,je.ltc_2.value=K.state.rectAreaLTC2,je.pointLights.value=K.state.point,je.pointLightShadows.value=K.state.pointShadow,je.hemisphereLights.value=K.state.hemi,je.directionalShadowMap.value=K.state.directionalShadowMap,je.directionalShadowMatrix.value=K.state.directionalShadowMatrix,je.spotShadowMap.value=K.state.spotShadowMap,je.spotLightMatrix.value=K.state.spotLightMatrix,je.spotLightMap.value=K.state.spotLightMap,je.pointShadowMap.value=K.state.pointShadowMap,je.pointShadowMatrix.value=K.state.pointShadowMatrix),le.currentProgram=ot,le.uniformsList=null,ot}function Lg(z){if(z.uniformsList===null){let Z=z.currentProgram.getUniforms();z.uniformsList=Ja.seqWithValue(Z.seq,z.uniforms)}return z.uniformsList}function Dg(z,Z){let ae=X.get(z);ae.outputColorSpace=Z.outputColorSpace,ae.batching=Z.batching,ae.batchingColor=Z.batchingColor,ae.instancing=Z.instancing,ae.instancingColor=Z.instancingColor,ae.instancingMorph=Z.instancingMorph,ae.skinning=Z.skinning,ae.morphTargets=Z.morphTargets,ae.morphNormals=Z.morphNormals,ae.morphColors=Z.morphColors,ae.morphTargetsCount=Z.morphTargetsCount,ae.numClippingPlanes=Z.numClippingPlanes,ae.numIntersection=Z.numClipIntersection,ae.vertexAlphas=Z.vertexAlphas,ae.vertexTangents=Z.vertexTangents,ae.toneMapping=Z.toneMapping}function Dw(z,Z,ae,le,K){Z.isScene!==!0&&(Z=ue),Ee.resetTextureUnits();let Se=Z.fog,Le=le.isMeshStandardMaterial?Z.environment:null,Ve=b===null?v.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:Mo,Fe=(le.isMeshStandardMaterial?pt:Ge).get(le.envMap||Le),it=le.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,ot=!!ae.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),je=!!ae.morphAttributes.position,_t=!!ae.morphAttributes.normal,Bt=!!ae.morphAttributes.color,rn=os;le.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(rn=v.toneMapping);let Wt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,Ht=Wt!==void 0?Wt.length:0,Qe=X.get(le),$t=p.state.lights;if(pe===!0&&(ee===!0||z!==S)){let qn=z===S&&le.id===A;ne.setState(le,z,qn)}let Rt=!1;le.version===Qe.__version?(Qe.needsLights&&Qe.lightsStateVersion!==$t.state.version||Qe.outputColorSpace!==Ve||K.isBatchedMesh&&Qe.batching===!1||!K.isBatchedMesh&&Qe.batching===!0||K.isBatchedMesh&&Qe.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Qe.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Qe.instancing===!1||!K.isInstancedMesh&&Qe.instancing===!0||K.isSkinnedMesh&&Qe.skinning===!1||!K.isSkinnedMesh&&Qe.skinning===!0||K.isInstancedMesh&&Qe.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Qe.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Qe.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Qe.instancingMorph===!1&&K.morphTexture!==null||Qe.envMap!==Fe||le.fog===!0&&Qe.fog!==Se||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==ne.numPlanes||Qe.numIntersection!==ne.numIntersection)||Qe.vertexAlphas!==it||Qe.vertexTangents!==ot||Qe.morphTargets!==je||Qe.morphNormals!==_t||Qe.morphColors!==Bt||Qe.toneMapping!==rn||Qe.morphTargetsCount!==Ht)&&(Rt=!0):(Rt=!0,Qe.__version=le.version);let yi=Qe.currentProgram;Rt===!0&&(yi=Lu(le,Z,K));let xa=!1,_i=!1,ql=!1,Qt=yi.getUniforms(),Li=Qe.uniforms;if(Ae.useProgram(yi.program)&&(xa=!0,_i=!0,ql=!0),le.id!==A&&(A=le.id,_i=!0),xa||S!==z){Ae.buffers.depth.getReversed()&&z.reversedDepth!==!0&&(z._reversedDepth=!0,z.updateProjectionMatrix()),Qt.setValue(N,"projectionMatrix",z.projectionMatrix),Qt.setValue(N,"viewMatrix",z.matrixWorldInverse);let ui=Qt.map.cameraPosition;ui!==void 0&&ui.setValue(N,de.setFromMatrixPosition(z.matrixWorld)),ke.logarithmicDepthBuffer&&Qt.setValue(N,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&Qt.setValue(N,"isOrthographic",z.isOrthographicCamera===!0),S!==z&&(S=z,_i=!0,ql=!0)}if(K.isSkinnedMesh){Qt.setOptional(N,K,"bindMatrix"),Qt.setOptional(N,K,"bindMatrixInverse");let qn=K.skeleton;qn&&(qn.boneTexture===null&&qn.computeBoneTexture(),Qt.setValue(N,"boneTexture",qn.boneTexture,Ee))}K.isBatchedMesh&&(Qt.setOptional(N,K,"batchingTexture"),Qt.setValue(N,"batchingTexture",K._matricesTexture,Ee),Qt.setOptional(N,K,"batchingIdTexture"),Qt.setValue(N,"batchingIdTexture",K._indirectTexture,Ee),Qt.setOptional(N,K,"batchingColorTexture"),K._colorsTexture!==null&&Qt.setValue(N,"batchingColorTexture",K._colorsTexture,Ee));let Di=ae.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&me.update(K,ae,yi),(_i||Qe.receiveShadow!==K.receiveShadow)&&(Qe.receiveShadow=K.receiveShadow,Qt.setValue(N,"receiveShadow",K.receiveShadow)),le.isMeshGouraudMaterial&&le.envMap!==null&&(Li.envMap.value=Fe,Li.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),le.isMeshStandardMaterial&&le.envMap===null&&Z.environment!==null&&(Li.envMapIntensity.value=Z.environmentIntensity),_i&&(Qt.setValue(N,"toneMappingExposure",v.toneMappingExposure),Qe.needsLights&&Nw(Li,ql),Se&&le.fog===!0&&ce.refreshFogUniforms(Li,Se),ce.refreshMaterialUniforms(Li,le,R,I,p.state.transmissionRenderTarget[z.id]),Ja.upload(N,Lg(Qe),Li,Ee)),le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(Ja.upload(N,Lg(Qe),Li,Ee),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&Qt.setValue(N,"center",K.center),Qt.setValue(N,"modelViewMatrix",K.modelViewMatrix),Qt.setValue(N,"normalMatrix",K.normalMatrix),Qt.setValue(N,"modelMatrix",K.matrixWorld),le.isShaderMaterial||le.isRawShaderMaterial){let qn=le.uniformsGroups;for(let ui=0,tp=qn.length;ui<tp;ui++){let po=qn[ui];lt.update(po,yi),lt.bind(po,yi)}}return yi}function Nw(z,Z){z.ambientLightColor.needsUpdate=Z,z.lightProbe.needsUpdate=Z,z.directionalLights.needsUpdate=Z,z.directionalLightShadows.needsUpdate=Z,z.pointLights.needsUpdate=Z,z.pointLightShadows.needsUpdate=Z,z.spotLights.needsUpdate=Z,z.spotLightShadows.needsUpdate=Z,z.rectAreaLights.needsUpdate=Z,z.hemisphereLights.needsUpdate=Z}function Uw(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(z,Z,ae){let le=X.get(z);le.__autoAllocateDepthBuffer=z.resolveDepthBuffer===!1,le.__autoAllocateDepthBuffer===!1&&(le.__useRenderToTexture=!1),X.get(z.texture).__webglTexture=Z,X.get(z.depthTexture).__webglTexture=le.__autoAllocateDepthBuffer?void 0:ae,le.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(z,Z){let ae=X.get(z);ae.__webglFramebuffer=Z,ae.__useDefaultFramebuffer=Z===void 0};let Fw=N.createFramebuffer();this.setRenderTarget=function(z,Z=0,ae=0){b=z,T=Z,E=ae;let le=!0,K=null,Se=!1,Le=!1;if(z){let Fe=X.get(z);if(Fe.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(N.FRAMEBUFFER,null),le=!1;else if(Fe.__webglFramebuffer===void 0)Ee.setupRenderTarget(z);else if(Fe.__hasExternalTextures)Ee.rebindTextures(z,X.get(z.texture).__webglTexture,X.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let je=z.depthTexture;if(Fe.__boundDepthTexture!==je){if(je!==null&&X.has(je)&&(z.width!==je.image.width||z.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ee.setupDepthRenderbuffer(z)}}let it=z.texture;(it.isData3DTexture||it.isDataArrayTexture||it.isCompressedArrayTexture)&&(Le=!0);let ot=X.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(Array.isArray(ot[Z])?K=ot[Z][ae]:K=ot[Z],Se=!0):z.samples>0&&Ee.useMultisampledRTT(z)===!1?K=X.get(z).__webglMultisampledFramebuffer:Array.isArray(ot)?K=ot[ae]:K=ot,C.copy(z.viewport),P.copy(z.scissor),D=z.scissorTest}else C.copy(J).multiplyScalar(R).floor(),P.copy(te).multiplyScalar(R).floor(),D=se;if(ae!==0&&(K=Fw),Ae.bindFramebuffer(N.FRAMEBUFFER,K)&&le&&Ae.drawBuffers(z,K),Ae.viewport(C),Ae.scissor(P),Ae.setScissorTest(D),Se){let Fe=X.get(z.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Fe.__webglTexture,ae)}else if(Le){let Fe=Z;for(let it=0;it<z.textures.length;it++){let ot=X.get(z.textures[it]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+it,ot.__webglTexture,ae,Fe)}}else if(z!==null&&ae!==0){let Fe=X.get(z.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Fe.__webglTexture,ae)}A=-1},this.readRenderTargetPixels=function(z,Z,ae,le,K,Se,Le,Ve=0){if(!(z&&z.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=X.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Le!==void 0&&(Fe=Fe[Le]),Fe){Ae.bindFramebuffer(N.FRAMEBUFFER,Fe);try{let it=z.textures[Ve],ot=it.format,je=it.type;if(!ke.textureFormatReadable(ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ke.textureTypeReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=z.width-le&&ae>=0&&ae<=z.height-K&&(z.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ve),N.readPixels(Z,ae,le,K,Be.convert(ot),Be.convert(je),Se))}finally{let it=b!==null?X.get(b).__webglFramebuffer:null;Ae.bindFramebuffer(N.FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(z,Z,ae,le,K,Se,Le,Ve=0){if(!(z&&z.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=X.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Le!==void 0&&(Fe=Fe[Le]),Fe)if(Z>=0&&Z<=z.width-le&&ae>=0&&ae<=z.height-K){Ae.bindFramebuffer(N.FRAMEBUFFER,Fe);let it=z.textures[Ve],ot=it.format,je=it.type;if(!ke.textureFormatReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ke.textureTypeReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _t=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,_t),N.bufferData(N.PIXEL_PACK_BUFFER,Se.byteLength,N.STREAM_READ),z.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ve),N.readPixels(Z,ae,le,K,Be.convert(ot),Be.convert(je),0);let Bt=b!==null?X.get(b).__webglFramebuffer:null;Ae.bindFramebuffer(N.FRAMEBUFFER,Bt);let rn=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await ev(N,rn,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,_t),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Se),N.deleteBuffer(_t),N.deleteSync(rn),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(z,Z=null,ae=0){let le=Math.pow(2,-ae),K=Math.floor(z.image.width*le),Se=Math.floor(z.image.height*le),Le=Z!==null?Z.x:0,Ve=Z!==null?Z.y:0;Ee.setTexture2D(z,0),N.copyTexSubImage2D(N.TEXTURE_2D,ae,0,0,Le,Ve,K,Se),Ae.unbindTexture()};let Ow=N.createFramebuffer(),Bw=N.createFramebuffer();this.copyTextureToTexture=function(z,Z,ae=null,le=null,K=0,Se=null){Se===null&&(K!==0?(Fa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Se=K,K=0):Se=0);let Le,Ve,Fe,it,ot,je,_t,Bt,rn,Wt=z.isCompressedTexture?z.mipmaps[Se]:z.image;if(ae!==null)Le=ae.max.x-ae.min.x,Ve=ae.max.y-ae.min.y,Fe=ae.isBox3?ae.max.z-ae.min.z:1,it=ae.min.x,ot=ae.min.y,je=ae.isBox3?ae.min.z:0;else{let Di=Math.pow(2,-K);Le=Math.floor(Wt.width*Di),Ve=Math.floor(Wt.height*Di),z.isDataArrayTexture?Fe=Wt.depth:z.isData3DTexture?Fe=Math.floor(Wt.depth*Di):Fe=1,it=0,ot=0,je=0}le!==null?(_t=le.x,Bt=le.y,rn=le.z):(_t=0,Bt=0,rn=0);let Ht=Be.convert(Z.format),Qe=Be.convert(Z.type),$t;Z.isData3DTexture?(Ee.setTexture3D(Z,0),$t=N.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(Ee.setTexture2DArray(Z,0),$t=N.TEXTURE_2D_ARRAY):(Ee.setTexture2D(Z,0),$t=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,Z.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,Z.unpackAlignment);let Rt=N.getParameter(N.UNPACK_ROW_LENGTH),yi=N.getParameter(N.UNPACK_IMAGE_HEIGHT),xa=N.getParameter(N.UNPACK_SKIP_PIXELS),_i=N.getParameter(N.UNPACK_SKIP_ROWS),ql=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Wt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Wt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,it),N.pixelStorei(N.UNPACK_SKIP_ROWS,ot),N.pixelStorei(N.UNPACK_SKIP_IMAGES,je);let Qt=z.isDataArrayTexture||z.isData3DTexture,Li=Z.isDataArrayTexture||Z.isData3DTexture;if(z.isDepthTexture){let Di=X.get(z),qn=X.get(Z),ui=X.get(Di.__renderTarget),tp=X.get(qn.__renderTarget);Ae.bindFramebuffer(N.READ_FRAMEBUFFER,ui.__webglFramebuffer),Ae.bindFramebuffer(N.DRAW_FRAMEBUFFER,tp.__webglFramebuffer);for(let po=0;po<Fe;po++)Qt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,X.get(z).__webglTexture,K,je+po),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,X.get(Z).__webglTexture,Se,rn+po)),N.blitFramebuffer(it,ot,Le,Ve,_t,Bt,Le,Ve,N.DEPTH_BUFFER_BIT,N.NEAREST);Ae.bindFramebuffer(N.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(K!==0||z.isRenderTargetTexture||X.has(z)){let Di=X.get(z),qn=X.get(Z);Ae.bindFramebuffer(N.READ_FRAMEBUFFER,Ow),Ae.bindFramebuffer(N.DRAW_FRAMEBUFFER,Bw);for(let ui=0;ui<Fe;ui++)Qt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Di.__webglTexture,K,je+ui):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Di.__webglTexture,K),Li?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,qn.__webglTexture,Se,rn+ui):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,qn.__webglTexture,Se),K!==0?N.blitFramebuffer(it,ot,Le,Ve,_t,Bt,Le,Ve,N.COLOR_BUFFER_BIT,N.NEAREST):Li?N.copyTexSubImage3D($t,Se,_t,Bt,rn+ui,it,ot,Le,Ve):N.copyTexSubImage2D($t,Se,_t,Bt,it,ot,Le,Ve);Ae.bindFramebuffer(N.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Li?z.isDataTexture||z.isData3DTexture?N.texSubImage3D($t,Se,_t,Bt,rn,Le,Ve,Fe,Ht,Qe,Wt.data):Z.isCompressedArrayTexture?N.compressedTexSubImage3D($t,Se,_t,Bt,rn,Le,Ve,Fe,Ht,Wt.data):N.texSubImage3D($t,Se,_t,Bt,rn,Le,Ve,Fe,Ht,Qe,Wt):z.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Se,_t,Bt,Le,Ve,Ht,Qe,Wt.data):z.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Se,_t,Bt,Wt.width,Wt.height,Ht,Wt.data):N.texSubImage2D(N.TEXTURE_2D,Se,_t,Bt,Le,Ve,Ht,Qe,Wt);N.pixelStorei(N.UNPACK_ROW_LENGTH,Rt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,yi),N.pixelStorei(N.UNPACK_SKIP_PIXELS,xa),N.pixelStorei(N.UNPACK_SKIP_ROWS,_i),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ql),Se===0&&Z.generateMipmaps&&N.generateMipmap($t),Ae.unbindTexture()},this.initRenderTarget=function(z){X.get(z).__webglFramebuffer===void 0&&Ee.setupRenderTarget(z)},this.initTexture=function(z){z.isCubeTexture?Ee.setTextureCube(z,0):z.isData3DTexture?Ee.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?Ee.setTexture2DArray(z,0):Ee.setTexture2D(z,0),Ae.unbindTexture()},this.resetState=function(){T=0,E=0,b=null,Ae.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return er}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),n.unpackColorSpace=bt._getUnpackColorSpace()}};var Q=Y,$=(t,e,n)=>Math.max(e,Math.min(t,n)),br=(t,e)=>(t%e+e)%e,rr=(t,e,n,i)=>t+(e-t)*(1-Math.exp(-n*i)),Ft=Math.PI*2,xt=480,Qa=(t,e=0,n=0,i=0)=>t.p.clone().addScaledVector(t.r,e).addScaledVector(t.u,n).addScaledVector(t.f,i);var Qn=17,ei=16,kc=74,oP=[0,ei,2*ei],bn={inner:186,outer:300},hi=bn.inner-kc,Gt={x0:-84,x1:-30,near:212,far:274},Cr=24,Uv=[],Fo=0,Fv=0;var Ic=[],Mm=[],tn=(t,e,n)=>{for(let i=0;i<t;i++)[e,n]=[-n,e];return[e,n]};function wm(t,e,n,i,r,s,o,a){let l=-r,c=i,u=kc,h={id:t,dx:i,dz:r,nx:l,nz:c,span:u,low:Math.min(s,o),high:Math.max(s,o),...a,s:(p,y)=>(p-e)*i+(y-n)*r,w:(p,y)=>(p-e)*l+(y-n)*c,point:(p,y=0,_=0)=>new Q(e+i*p+l*y,_,n+r*p+c*y),heightAt:p=>{let y=$(p/u,0,1);return s+(o-s)*y*y*(3-2*y)}},d=h.point(0),f=h.point(u),m=Math.abs(l)*Qn,x=Math.abs(c)*Qn,g={road:h,code:"RAMP",h:s,end:o,axis:"d",a:0,b:u,solid:!0,x0:Math.min(d.x,f.x)-m,x1:Math.max(d.x,f.x)+m,z0:Math.min(d.z,f.z)-x,z1:Math.max(d.z,f.z)+x,contains(p,y){if(p<this.x0-1e-4||p>this.x1+1e-4||y<this.z0-1e-4||y>this.z1+1e-4)return!1;let _=h.s(p,y);return _>=-1e-5&&_<=u+1e-5&&Math.abs(h.w(p,y))<=Qn+1e-5},height:(p,y)=>h.heightAt(h.s(p,y)),up(p,y){let _=$(h.s(p,y)/u,0,1),v=(s-o)*6*_*(1-_)/u;return new Q(i*v,1,r*v).normalize()},separation(p,y,_){let v=h.w(p,y),M=Math.sign(v);return Math.abs(v)>Qn?[l*M,c*M,Qn-M*h.w(_.x,_.z)]:[0,0,0]},point(p,y,_=0){let v=h.point(y,p);return v.y=h.heightAt(y)+_,v}};return h.parts=[g],h}var el=w(["\u5317","\u4E1C","\u5357","\u897F"],["N","E","S","W"]);for(let t=0;t<4;t++){let e=(r,s,o,a,l)=>{let[c,u]=tn(t,r,s),[h,d]=tn(t,0,1),f=wm(Ic.length+1,c,u,h,d,o,a,{side:t,...l});Mm.push(...f.parts),Ic.push(f)},{inner:n,outer:i}=bn;for(let r of[-110,110])e(r,-i-kc,0,ei,{kind:"climb",label:w("\u767B\u53F0\u5761 ","Lift ")+el[t],sign:w("\u767B\u53F0\u5761   /   ","LIFT   /   ")+el[t]+(r<0?"1":"2")});e(0,-n,ei,2*ei,{kind:"bridge",label:w("\u738B\u5EA7\u5F15\u6865 ","Crown ")+el[t],sign:w("\u738B\u5EA7   /   ","CROWN   /   ")+el[t]}),e(60,-n,ei,0,{kind:"drop",label:w("\u5185\u5EAD\u5761 ","Court ")+el[t],sign:w("\u5185\u5EAD   /   ","COURT   /   ")+el[t]})}function Sm(t){return t.flatMap(e=>[1,-1].map(n=>{let i=n===1?0:e.span,r=e.point(i),s=e.heightAt(i);return{road:e,dir:n,x:r.x,z:r.z,y:s,fx:n*e.dx,fz:n*e.dz,up:s===e.low}}))}var Hs=Sm(Ic);var tl={cover:w("\u63A9\u62A4\u6211","Cover Me"),guide:w("\u6307\u6325\u6211","Guide Me"),ignore:w("\u5FFD\u7565\u6211","Ignore Me")};function sr(t){let e=t.me,n=e.target;return t.squadMode!=="guide"||!e.alive||!n?.alive||t.over?null:e.squad.some(i=>i!==e&&i.alive&&i.target===n)?n:null}function Pc(t,e){let n=u=>Math.hypot(u.x-t.x,u.z-t.z),i=e.y-t.y,r=e,s="";if(Math.abs(i)>8&&!e.air&&!t.air)if(s=i>0?w("\u4E0A\u5761","Ramp up"):w("\u4E0B\u5C42","Ramp down"),t.deck.road){let u=t.deck.road,h=(t.layout?.mouths??Hs).find(d=>d.road===u&&d.up===i<0);r={x:h.x-h.fx*16,z:h.z-h.fz*16}}else{let u=1/0;for(let h of t.layout?.mouths??Hs){if(h.up!==i>0||Math.abs(h.y-t.y)>1)continue;let d=n(h)+Math.hypot(h.x-e.x,h.z-e.z)*.6;d<u&&(r=h,u=d)}r===e?s=w("\u98DE\u964D","Dive"):n(r)<14&&(r={x:r.x+r.fx*30,z:r.z+r.fz*30})}let o=r.x-t.x,a=r.z-t.z,l=Math.atan2(o*Math.cos(t.yaw)+a*Math.sin(t.yaw),o*Math.sin(t.yaw)-a*Math.cos(t.yaw));return{direction:Math.abs(l)<.22?w("\u2191 \u76F4\u884C","\u2191 Straight"):Math.abs(l)>2.45?l<0?w("\u21B6 \u5DE6\u6389\u5934","\u21B6 U-turn left"):w("\u21B7 \u53F3\u6389\u5934","\u21B7 U-turn right"):l<0?w("\u2196 \u5DE6\u8F6C","\u2196 Turn left"):w("\u2197 \u53F3\u8F6C","\u2197 Turn right"),angle:l,cue:s,steer:Math.abs(l)<.22?0:Math.sign(l),metres:Math.round(n(e))}}var qt=140,It=xt-qt,ct=8,Dh=20,Gs=Math.PI*qt/2,Gn=2*It+Gs,cn=4*Gn,Ws=Math.PI*ct/2;function He(t,e){let n=Math.abs(t)-It,i=Math.abs(e)-It;return qt-(n<=0||i<=0?Math.max(n,i):Math.sqrt(n*n+i*i))}function un(t,e){if(Math.abs(t)>It&&Math.abs(e)>It){let n=Math.atan2(t-Math.sign(t)*It,Math.sign(e)*It-e),i=n<0?n+Math.PI*2:n,r=Math.floor(i*2/Math.PI)%4;return r*Gn+2*It+(i-r*Math.PI/2)*qt}return Math.abs(t)>Math.abs(e)?t>0?Gn+It+e:3*Gn+It-e:e>0?2*Gn+It-t:It+t}function vt(t){let e=br(t,cn),n=Math.floor(e/Gn),i=e-n*Gn,r=i>=2*It,s=Math.PI/2*n,o=Math.sin(s),a=Math.cos(s),l=s+(r?(i-2*It)/qt:0),c=-Math.sin(l),u=Math.cos(l),h=r?It:i-It;return{x:h*a+It*o-c*qt,z:h*o-It*a-u*qt,dx:c,dz:u,bend:r,q:n}}function Tm(t){let e=$(t/ct,0,Math.PI/2),n=Math.sin(e),i=Math.cos(e);return{inset:ct*(1-n),y:ct*(1-i)+Math.max(t-Ws,0),s:n,c:i}}function Ov(t,e,n=0){let i=vt(t),r=Tm(e);return new Q(i.x+(r.inset+n*r.s)*i.dx,r.y+n*r.c,i.z+(r.inset+n*r.s)*i.dz)}function nl(t){let e=$(ct-t,0,ct);return ct-Math.sqrt(Math.max(0,ct*ct-e*e))}function Nh(t,e){let n=He(t.x,t.z);if(n>=e)return;let i=vt(un(t.x,t.z));t.x+=i.dx*(e-n),t.z+=i.dz*(e-n)}var hP=[xt-ct-15,70-It,.34];function Oo(t){let e=t|0;return()=>(e=Math.imul(e,1664525)+1013904223|0,(e>>>0)/4294967296)}var or=[w("\u8F66\u961F\u6218","Team Battle"),w("\u5355\u8F66\u7A81\u56F4","Breakout"),w("\u81EA\u7531\u751F\u5B58","Free-for-All")],Bv=["#ff521e","#19eaff","#f141a9","#a77bff"],Vv=[w("\u4F60","YOU"),"NOVA","KITE","ONYX","FENN","YUKI","RAI","VALE","ARC","LUX","ECHO","LYNX","SOL","IVY","RUNE","ZEN"],di=["#ff521e","#29f6ff","#d080ff","#eaff41","#ff428e","#538bff","#ffbf27","#25fd91","#a1b5ff","#ff8080","#4ef2c6","#fe85df","#ffe07a","#7dffb0","#b88cff","#ff9b5c"];function Hv(t,e){let n=Oo(e*43367+45);if(t===1){let i=n()<.5?1:-1,r=(n()<.5?1:-1)*(74+n()*36),s=[[-146*i,r,i*Math.PI/2]],o=[];for(let a of[-145,-95,-48,0,48,95,145])for(let l of[-135,-88,-43,0,43,88,135])Math.abs(a)<20&&Math.abs(l)>122||Math.hypot(a+146*i,l-r)<57||o.push([a,l]);for(;s.length<5;){let a=Math.floor(n()*o.length),[l,c]=o.splice(a,1)[0],u=Math.atan2(-78*i-l,c-r);Math.abs(l)>136&&Math.abs(c)===43&&(u=-Math.sign(l)*Math.PI/2),s.push([l,c,u])}return s}return[[-146,90,1.571],[-146,43,1.571],[-146,2,1.571],[-146,128,1.31],[146,89,-1.571],[146,43,-1.571],[146,4,-1.571],[146,-43,-1.571],[-90,-145,Math.PI],[-44,-145,Math.PI],[0,-149,Math.PI],[68,-145,Math.PI]]}var Gv=(t,e)=>t===1?+(e>0):t>=2?e:Math.floor(e/4);var il=[];function Bh(t,e,n,i,r,s,o=!0,a=il){let l={code:t,x0:e,x1:n,z0:i,z1:r,h:s,end:s,axis:"",solid:o,contains(c,u){return c>=e-1e-5&&c<=n+1e-5&&u>=i-1e-5&&u<=r+1e-5},height:()=>s,up:()=>new Q(0,1,0)};return a.push(l),l}var qv=Bh("BASE",-xt,xt,-xt,xt,0,!1);function Uh(t,e,n,i,r,s,o){let a=tn(e,n,r),l=tn(e,i,s),c=Bh(t,Math.min(a[0],l[0]),Math.max(a[0],l[0]),Math.min(a[1],l[1]),Math.max(a[1],l[1]),o);return c.side=e,c}function Yv(t,e,[n,i,r,s],[o,a,l,c],u){return[Uh(t,e,n,o,r,s,u),Uh(t,e,a,i,r,s,u),Uh(t,e,o,a,r,l,u),Uh(t,e,o,a,c,s,u)]}var g3=[];for(let t=0;t<4;t++){let{inner:e,outer:n}=bn,i=t%2===0?n:e;g3.push(...Yv("TERRACE",t,[-i,i,-n,-e],[Gt.x0,Gt.x1,-Gt.far,-Gt.near],ei))}var _P=Yv("CROWN",0,[-hi,hi,-hi,hi],[-Cr,Cr,-Cr,Cr],2*ei);il.push(...Mm);var Vh=[],Hh=[],Em=[],bm=[];Bh("BASE",-xt,xt,-xt,xt,-ei,!1,Vh);var Cm=Bh("STREET",-xt,xt,-xt,xt,0,!0,Vh);Cm.cuts=Hh;Cm.contains=(t,e)=>Math.abs(t)<=xt&&Math.abs(e)<=xt&&!Hh.some(n=>t>n.x0&&t<n.x1&&e>n.z0&&e<n.z1);Cm.separation=(t,e,n)=>{let i=Hh.find(r=>t>r.x0&&t<r.x1&&e>r.z0&&e<r.z1);return i?n.x<=i.x0?[1,0,i.x0-n.x]:n.x>=i.x1?[-1,0,n.x-i.x1]:n.z<=i.z0?[0,1,i.z0-n.z]:n.z>=i.z1?[0,-1,n.z-i.z1]:[0,0,0]:[0,0,0]};for(let t=0;t<4;t++){let e=(n,i,r,s,o=!1)=>{let[a,l]=tn(t,n,i),[c,u]=t%2?[s,r]:[r,s];Hh.push({x0:a-c,x1:a+c,z0:l-u,z1:l+u,shaft:o}),bm.push([a,l])};e(-42,-168,26,28,!0);for(let[n,i,r]of[[94,-257,0],[-240,-250,1]]){e(n,i,r?115:Qn,r?Qn:115);for(let o of[-1,1]){let[a,l]=tn(t,n,i),[c,u]=tn(t,r?o:0,r?0:o),h=Em.length+1,d=String(h).padStart(2,"0"),f=wm(h,a+c*115,l+u*115,-c,-u,0,-ei,{side:t,kind:"tunnel",label:w("\u901A\u9053 ","Link ")+d,sign:w("\u5730\u9762  /  ","OUT  /  ")+d});Em.push(f),Vh.push(...f.parts);let m=f.point(kc+10);bm.push([m.x,m.z])}}}var x3=[[0,0],...[0,1,2,3].map(t=>tn(t,(Gt.x0+Gt.x1)/2,-(Gt.near+Gt.far)/2))];function v3(t){let n=Math.ceil(2*xt/32),i=s=>Math.floor((s+xt)/32),r=Array.from({length:n*n},()=>[]);for(let s of t){let o=Math.max(0,i(s.x0-2.001)),a=Math.min(n-1,i(s.x1+2.001)),l=Math.max(0,i(s.z0-2.001)),c=Math.min(n-1,i(s.z1+2.001));for(let u=o;u<=a;u++)for(let h=l;h<=c;h++)r[u+n*h].push(s)}return(s,o)=>{let a=i(s),l=i(o);return a>=0&&a<n&&l>=0&&l<n?r[a+n*l]:t}}function Am(t,e,n,i,r=[],s=Ic.filter(o=>i.includes(o.parts[0]))){let o=i[0].h;return[t,{id:t,name:e,description:n,depths:i,nearby:v3(i),skyways:s,mouths:Sm(s),cuts:i.find(a=>a.cuts)?.cuts??[],base:o,drops:r,top:(Math.max(...i.map(a=>Math.max(a.h,a.end)))-o)/ei}]}var ti=new Map([Am(1,w("\u6DF1\u7A7A\u67A2\u7EBD","Deep Space Nexus"),w("\u4E09\u5C42 \xB7 16 \u6761\u5761\u9053\uFF0C\u7A7F\u8FC7\u5929\u4E95\u98DE\u964D\u622A\u51FB","3 levels \xB7 16 ramps and five drop shafts"),il,x3),Am(2,w("\u6C89\u57CE\u96A7\u9053","Sunken City"),w("\u5730\u9762\u4E0E\u5730\u4E0B \xB7 16 \u6761\u53CC\u5411\u5761\u9053\uFF0C4 \u5904\u7AD6\u4E95\u53EF\u98DE\u964D\u622A\u51FB","Street and below \xB7 16 two-way ramps and four drop shafts"),Vh,bm,Em),Am(3,w("\u6781\u591C\u5E73\u539F","Polar Night"),w("\u5355\u5C42 \xB7 \u6CA1\u6709\u5761\u9053\uFF0C\u9760\u5149\u5899\u548C\u5916\u5708\u8D34\u58C1\u7A81\u56F4","Flat arena \xB7 Dodge trails and ride the rim"),[qv])]);function rl(t,e,n,i=il){let r=null,s=-1/0;for(let o of i){if(t<o.x0-1e-4||t>o.x1+1e-4||e<o.z0-1e-4||e>o.z1+1e-4||!o.contains(t,e))continue;let a=o.height(t,e);a<=n+1e-5&&a>s&&(r=o,s=a)}return r||i[0]||qv}var jv=Math.PI/2,Fh=(t,e,n)=>{let[i,r]=tn(t,e,n);return[i,r,jv+t*Math.PI/2,0]},Oh=[0,1,2,3].flatMap(t=>[Fh(t,-220,-418),Fh(t,170,-418),Fh(t,-100,-60)]);function Wv(t){return[0,1,2,3].map(e=>{let[n,i]=tn(t,-e*3,-418+(e-1.5)*12);return[n,i,jv+t*Math.PI/2,0]})}function Xv(t,e){for(let n=t.length-1;n>0;n--){let i=Math.floor(e()*(n+1));[t[n],t[i]]=[t[i],t[n]]}return t}function Zv(t,e,n=!1){let i=Oo(e*43367+45),r=Xv([0,1,2,3],i);if(t===0)return r.flatMap(Wv);if(t===1&&!n){let o=Fh(Math.floor(i()*4),-100,-60),a=r.map(l=>{let[c,u]=tn(l,-70+Math.floor(i()*101),-230-Math.floor(i()*66));return[c,u,Math.atan2(o[0]-c,u-o[1]),0]});return[o,...a]}let s=Xv(Oh.map(o=>[...o]),i);if(t===1){let o=r[0],a=Oh.filter((l,c)=>Math.floor(c/3)!==o);return[[...a[Math.floor(i()*a.length)]],...Wv(o)]}return s}var{sign:y3,sin:Gh,cos:Wh,atan2:Rm,max:Xh,sqrt:Kv}=Math,Im=40;function Jv(t){let e=t.bank,n=vt(e.s),i=Tm(e.l);e.dx=n.dx,e.dz=n.dz,e.tx=n.dz*e.dir,e.tz=-n.dx*e.dir,e.bend=n.bend,e.roll=i.s,e.up=i.c,e.inset=i.inset;let r=Kv(Xh(0,t.speed*t.speed-e.climb*e.climb));e.vx=r*e.tx-n.dx*i.c*e.climb,e.vz=r*e.tz-n.dz*i.c*e.climb,t.x=n.x+n.dx*i.inset,t.z=n.z+n.dz*i.inset,t.y=i.y,t.yaw=Rm(e.vx,-e.vz),t.vy=i.s*e.climb,t.vh=0,t.h=t.y,t.top=Xh(t.top,t.y)}function $v(t,e){if(t.air||t.y>.5||t.y<-.01||t.bankLock>0||t.deck.axis||t.speed<Im)return!1;let n=He(t.x,t.z);if(n>ct||n<-.01)return!1;let i=un(t.x,t.z),r=vt(i),s=Gh(t.yaw),o=-Wh(t.yaw),a=-(r.dx*s+r.dz*o);if(a<.012||a>.82)return!1;let l=y3(s*r.dz-o*r.dx)||1;return t.bank={s:i,l:ct*Math.asin($((ct-n)/ct,0,1)),dir:l,age:0,climb:$(t.speed*a,5.5,26),travel:0},t.turn=0,t.lean*=.5,Jv(t),t.i||e(w("\u8D34\u58C1\u75BE\u884C","Wall ride"),"pass"),!0}function Qv(t){let e=t.bank;return new Q(e.dx*e.roll,e.up,e.dz*e.roll)}function km(t,e,n){if(t.bank)return;let i=He(t.x,t.z);if(i>ct)return;let r=nl(t.y)+.24;if(i>r)return;let s=vt(un(t.x,t.z)),o=Gh(t.yaw),a=-Wh(t.yaw),l=-(s.dx*o+s.dz*a);if(i<-.01||l>.82){n(t,null,w("\u6B63\u649E\u5916\u5899","Hit the outer wall"));return}let c=r-i+.05;t.x+=s.dx*c,t.z+=s.dz*c,l>0&&(t.yaw=Rm(o+s.dx*(l+.17),-a-s.dz*(l+.17)),t.turn*=.16,t.cool<=0&&(t.impact=.22,t.cool=.2,t.spark=new Q(t.x,t.y+.24,t.z),t.impactDir=new Q(s.dx,0,s.dz),e(t.i?"":w("\u6CBF\u5899\u6ED1\u5F00","Glanced off the wall"),"graze",t)))}function e1(t,e,n,i){let r=t.bank,s=-(n.steer||0)*r.dir,o=n.jump&&t.energy>=.32&&t.jumpLock<=0,a=r.age>.19&&s<-.55;if(o||a||t.speed<34){o&&(t.energy-=.32,t.jumpLock=6,t.takeoff={time:t.clock,x:t.x,y:t.y,z:t.z,dive:!0});let d=o?.7:a?.59:.41;return t.yaw=Rm(r.tx*Wh(d)+r.dx*Gh(d),-r.tz*Wh(d)-r.dz*Gh(d)),t.x+=r.dx*.34,t.z+=r.dz*.34,t.vy=o?10:$(t.vy,-7,4),t.releaseTilt=r.dir*Math.asin(r.roll),t.releaseTime=0,t.air=!0,t.bank=null,t.bankLock=.6,t.turn=0,t.i||i(o?w("\u8E6C\u58C1\u8DC3\u51FA","Wall jump"):w("\u8131\u79BB\u5899\u9762","Off the wall"),o?"pad":"land"),!1}r.age+=e;let l=$((t.speed-36)/9,0,1),c=Ws+1.6+7.6*Xh(0,s)+$((t.speed-45)*.13,0,1.55),u=$((c-r.l)*2.5,-11,15.3);r.climb=rr(r.climb,l*u-(1-l)*8,5,e),r.l=$(r.l+r.climb*e,0,Ws+Dh-ct-2.3);let h=e*Kv(Xh(0,t.speed*t.speed-r.climb*r.climb));return r.s=br(r.s+h*r.dir*(r.bend?qt/(qt-r.inset):1),cn),r.travel+=h,Jv(t),r.l<=0&&r.climb<0&&(t.bank=null,t.bankLock=.36,t.turn=0,t.vy=0),!0}var{abs:sl,min:r1,max:ol,sin:t1,cos:n1,sqrt:zc}=Math,i1=[[1.24,.586,.56,.214,.58],[-1.22,.655,.635,.248,.647],[.89,1.08,.56,.391,.32],[-1.31,1.34,.57,.34,.19],[-.55,.76,.58,.5,.5],[.23,.86,.54,.52,.57],[-.36,1.44,.55,.36,.33],[.4,1.76,.36,.285,.299]];function al(t){let e=t.parts??(t.parts=i1.map(()=>({}))),n=$(t.vh*.016,-.19,.22),i=t.lean+(t.sway||0),r=n1(i),s=t1(i),o=n1(n),a=t1(n);for(let l=0;l<e.length;l++){let c=i1[l],u=e[l],h=c[1]*r,d=c[0]*o-h*a,f=o*h+c[0]*a+.095*(1-r)-(t.landing||0)*.05,m=c[1]*s;if(u.x=t.x+d*t.f.x+f*t.u.x+m*t.r.x,u.y=t.y+d*t.f.y+f*t.u.y+m*t.r.y,u.z=t.z+d*t.f.z+f*t.u.z+m*t.r.z,u.f=c[2],u.r=c[3],u.h=c[4],t.bank||t.air&&t.releaseTilt){let x=1-t.u.y**2;u.h=zc(c[4]**2*(1-x)+c[3]**2*x),u.r=zc(c[3]**2*(1-x)+c[4]**2*x)}}return e}function Lc(t,e,n,i,r,s){let o=ol(r-t.y,t.y-s,0),a=e.air?.065:.012;if(o>=t.h-a)return 0;let l=sl(e.f.x*n+e.f.z*i),c=zc(ol(0,t.r*t.r+(t.f*t.f-t.r*t.r)*l*l));return ol(0,(c+.03)*zc(1-(o/t.h)**2)-a)}function Pm(t,e,n){t.rollRate=$((t.rollRate||0)+e*n*10,-13,13),t.stress=$((t.stress||0)+n,0,1.5),t.impact=ol(t.impact,r1(1,n*.94))}function s1(t,e){t.stress=ol(0,(t.stress||0)-e*.63),t.sway=t.sway||0,t.rollRate=((t.rollRate||0)-e*t.sway*132)*Math.exp(-e*5.9),t.sway=$(t.sway+e*t.rollRate,-.85,.85)}function o1(t,e,n,i,r,s){if(sl(t.y-e.y)>2.38||sl(t.x-e.x)>4.4||sl(t.z-e.z)>4.4)return;let o=al(t),a=al(e),l=0,c=0,u=0,h=0,d=0,f=0;for(let p of o)for(let y of a){let _=p.x-y.x,v=p.z-y.z,M=sl(p.y-y.y),T=p.h+y.h-.06;if(M>=T||_*_+v*v>1.75)continue;let E=Math.hypot(_,v),b=E?_/E:1,A=E?v/E:0,S=(Lc(p,t,b,A,p.y,p.y)+Lc(y,e,b,A,y.y,y.y))*zc(1-(M/T)**2)-E;S>l&&(l=S,c=b,u=A,h=(p.x+y.x)*.5,d=(p.y+y.y)*.5,f=(p.z+y.z)*.5)}if(!l)return;let m=ol(0,(e.f.x*e.speed-t.f.x*t.speed)*c+(e.f.z*e.speed-t.f.z*t.speed)*u),x=new Q(h,d,f),g=m*.58;for(let[p,y,_]of[[t,1,e],[e,-1,t]]){let v=c*p.r.x+u*p.r.z;p.bank||(p.x+=y*c*(l+.018)*.5,p.z+=y*u*(l+.018)*.5);let M=p.f.x*p.speed+c*y*g,T=p.f.z*p.speed+u*y*g,E=Math.atan2(M*p.r.x+T*p.r.z,M*p.f.x+T*p.f.z);if(p.bank||(p.yaw+=$(E,-.38,.38)),p.speed=$(Math.hypot(M,T),r,r1(s,p.speed+3)),m<2.5||p.bodyLock>0)continue;p.bodyLock=.2;let b=m*(.0125+.012*sl(v))*(p.air?1.12:1);Pm(p,Math.sign(y*v)||y,b),p.spark=x.clone(),p.impactDir=new Q(c*y,0,u*y),p.stress>=1?(p.fall={side:Math.sign(v*y)||y,point:x.clone()},i(p,_,w("\u8F66\u8EAB\u91CD\u649E \xB7 \u5931\u8861\u6454\u8F66","Heavy hit \xB7 Lost balance"))):n(p.i?"":b>.53?w("\u5931\u8861\u3000\xB7\u3000\u7A33\u4F4F\u65B9\u5411","Unsteady \xB7 Ease off steering"):w("\u8F66\u8EAB\u78B0\u649E","Collision"),"bump",p)}}function fn(t){let e=Math.max(.14,.34-t.jumpLock*.088);return t.boost?t.energy>e:!(t.clock<t.boostAfter)&&t.energy>=e+.17}function ar(t,e,n,i,r){let s=e?25:n?57:i?45:36,o=e?11.5:n?4.7:i?3.2:2.4;return Math.max(25,s+(Math.max(25,t)-s)*Math.exp(-o*r))}function Kt(t,e,n){if(e)return .69;let i=n>0?.43*Math.max(0,1-n/.32):0;return Math.max(1.72,2.42+(45-t)*.048)+i}var pi=[],ht=3.25,_3=6,kt=7;function lr(t,e,n,i,r,s,o="",a=s){let l=n-e,c=r-i,u=(f,m)=>o==="x"?(f-e)/l:o==="z"?(m-i)/c:0;function h(f,m){let x=$(u(f,m),0,1);return s+(a-s)*x*x*(3-2*x)}let d={code:t,x0:e,x1:n,z0:i,z1:r,h:s,end:a,axis:o,height:h,sample:u,contains:(f,m)=>f>=e-1e-5&&f<=n+1e-5&&m>=i-1e-5&&m<=r+1e-5,up(f,m){let x=$(u(f,m),0,1),g=6*x*(1-x)*(s-a);return new Q(o==="x"?g/l:0,1,o==="z"?g/c:0).normalize()}};return pi.push(d),d}var Dc=lr("BASE",-156,156,-156,156,0);for(let t of[-43,43])lr("LINK",-90,90,t-16,t+16,13),lr("R1",-135,-90,t-16,t+16,0,"x",13),lr("R1",90,135,t-16,t+16,13,"x",0);lr("WEST",-90,-58,-27,27,13);lr("EAST",58,90,-27,27,13);lr("R2",-58,-20,-14,14,13,"x",26);lr("R2",20,58,-14,14,26,"x",13);lr("CROWN",-20,20,-76,76,26);lr("R3",-20,20,76,138,26,"z",0);lr("R3",-20,20,-138,-76,0,"z",26);function M3(t,e,n){let i=Dc,r=0;for(let s=1;s<pi.length;s++){let o=pi[s];if(!o.contains(t,e))continue;let a=o.height(t,e);a>r&&a<=n&&(i=o,r=a)}return i}var c1=t=>t<6.5?0:t<19.5?1:2;function Lm(t,e,n){for(let i of pi){if(!i.axis||!i.contains(t,e))continue;let r=i.height(t,e)-n;if(r>.6&&r<3.36)return i}return null}function u1(t,e=[0,150,0,0]){let[n,i,r,s=0]=e;Object.assign(t,{x:n,z:i,yaw:r,y:s,deck:Dc,air:!1,vy:0,slide:0,landing:0,distance:0,grind:0,jumpLock:0,stun:0,brakeTime:0,stress:0,sway:0,rollRate:0,bank:null,bankLock:0,releaseTilt:0,releaseTime:0,bodyLock:0,decision:0,top:0,plan:null,climbs:0}),ls(t)}function ls(t){let e=t.bank?Qv(t):t.air?new Q(0,1,0):t.deck.up(t.x,t.z);t.p.set(t.x,t.y,t.z),t.u.copy(e);let n=Math.sin(t.yaw),i=-Math.cos(t.yaw);if(t.bank?t.f.set(t.bank.vx,t.vy,t.bank.vz).normalize():t.f.set(n,-(e.x*n+e.z*i)/e.y,i).normalize(),t.air&&t.releaseTilt){let r=$(t.releaseTime/.34,0,1);t.u.applyAxisAngle(t.f,t.releaseTilt*(1-r*r*(3-2*r)))}t.r.crossVectors(t.f,t.u).normalize()}function nn(t,e,n,i){return t.district?rl(e,n,i,ll(t,e,n)):M3(e,n,i)}function w3(t){return t.district?t.layout?.depths??il:pi}function ll(t,e,n){return t.district&&t.layout?.nearby?t.layout.nearby(e,n):w3(t)}function Dm(t,e,n,i){let r=1/0;for(let s of ll(t,e,n)){if(s.solid===!1||s===Dc||Math.max(s.end,s.h)<=i+.57||!s.contains(e,n))continue;let o=s.height(e,n);o>i+.57&&(r=Math.min(r,o-1.15))}return r}function S3(t,e,n,i){let r=t.deck,s=t.y,o=nn(t,t.x,t.z,s+(t.air?.015:.56)),a=o.height(t.x,t.z);!t.air&&a<s-.58&&(t.air=!0,t.vy=$(t.vy,-7,8)),t.air&&(t.vy-=26*e,t.y+=t.vy*e);for(let l of ll(t,t.x,t.z)){if(l===Dc||!l.contains(t.x,t.z))continue;let c=l.height(t.x,t.z),u=l.contains(t.p.x,t.p.z),h=u?l.height(t.p.x,t.p.z):c;if((u&&s>=h-.005||!u&&t.vy<=0&&s>=c-.18)&&c>=t.y&&c>=a&&t.air&&(o=l,a=c,t.vy=Math.min(t.vy,0)),l.solid===!1||l===o&&!t.air)continue;let d=c-3.36;if(s<=h-3.36+.005&&t.y>d&&c>a+.57&&t.air)t.y=Math.max(a,d),t.vy=-Math.abs(t.vy)*.21,t.impact=.34,t.spark=new Q(t.x,c-1.15,t.z),t.cool<=0&&(t.cool=.2,n(t.i?"":w("\u89E6\u78B0\u6865\u5E95","Hit the underside"),"ceiling",t));else if(c>t.y+(t.air?.015:.56)&&t.y>d+.002&&c>a+.56){if(u&&t.air&&s>=h-.005)continue;if(t.air&&t.vy<=0&&!u){t.x=t.p.x,t.z=t.p.z,t.speed*=.97,t.impact=.34,t.spark=new Q(t.x,t.y,t.z),t.cool<=0&&(t.cool=.2,n(t.i?"":w("\u64E6\u8FC7\u5E73\u53F0\u8FB9\u6CBF","Grazed the deck"),"ceiling",t));continue}if(i){i(t,null,w("\u649E\u4E0A\u6865\u6881\u4FA7\u58C1","Hit the bridge"));return}}}t.air&&t.y<=a+.001&&t.vy<=0&&(t.landing=$(-t.vy/26,0,1),t.air=!1,t.vy=0,t.i||n("","land")),t.air||(t.y=a,t.vy=(a-s)/e,t.deck=o,r!==t.deck&&t.deck.axis&&t.climbs++),t.top=Math.max(t.top,t.y),t.h=t.air?Math.max(0,t.y-a):0,t.vh=t.air?t.vy:0}var mi=(t,e)=>Math.floor(t/7)+256*Math.floor(e/7);function cl(t,e){let n=t.trail;for(;n.length&&(e-n[0].age>kt||n.length>870);)n.shift();!t.alive&&t.flare&&e-t.deadAt>.43&&(t.flare=null)}function T3(t,e,n){let i=t.trail,r=t.p.clone();r.addScaledVector(t.f,-1.62),r.cap=$(Dm(t,r.x,r.z,r.y)-r.y-.04,0,ht),(t.bank||t.air&&t.releaseTilt)&&(r.normal=t.u.clone()),r.age=e,r.d=t.distance;let s=i.length<2||i[i.length-2].distanceToSquared(r)>1.21;if(s?i.push(r):i[i.length-1]=r,cl(t,e),i.length<2||!n)return;let o=i[i.length-2];Nm(o,r,t),s&&Um(n,o)}function Nm(t,e,n){t.rider=n,t.to=e,t.dx=e.x-t.x,t.dz=e.z-t.z,t.inv=1/(t.dx*t.dx+t.dz*t.dz+1e-6)}function Um(t,e){let n=e.normal||e.to.normal?8:5.8;for(let i=Math.floor((e.x-n)/7);i<=Math.floor((e.x+n)/7);i++)for(let r=Math.floor((e.z-n)/7);r<=Math.floor((e.z+n)/7);r++){let s=i+256*r,o=t.get(s);o||(o=[],t.set(s,o)),o.push(e)}}var ii=t=>$(.43+t*.16,.43,1);function f1(t){t.alive=!1,t.shine=null,t.near=!1,t.grind=0}var a1=new Q(0,1,0),h1=new Q,Fm=new Q,Om=new Q,d1=new Q,Vi=new Q,ni=new Q,zm=new Ui(h1,Om,Fm),p1=new Ui(Fm,Om,d1);function m1(t,e,n,i){let r=t.normal||a1,s=e.normal||a1;h1.copy(t).addScaledVector(r,.034),Fm.copy(e).addScaledVector(s,.034),Om.copy(t).addScaledVector(r,n),d1.copy(e).addScaledVector(s,i)}function A3(t,e,n,i,r,s,o,a){if(Math.abs(t.y-n.y)>6)return null;m1(n,i,r,s);let l=null;for(let c of o)for(let u of[zm,p1]){u.closestPointToPoint(c,Vi);let h=ni.subVectors(c,Vi).length();if(h<3.1&&e!==t&&(t.near=!0),h<4.5&&(!t.shine||h<t.shine.d)&&(t.shine={d:h,owner:e,at:Vi.clone()}),h>.8)continue;h>1e-5?ni.multiplyScalar(1/h):(u.getNormal(ni),ni.dot(t.f)>0&&ni.negate());let{x:d,y:f,z:m}=ni,x=Math.hypot(d,m),g=x>1e-5?Lc(c,t,d/x,m/x,c.y,c.y):0,p=Math.hypot(g*x,f*(c.h-(t.air?.065:.012)))-h;if(p<=a)continue;let y=-ni.dot(t.f)-(t.air?f*t.vy/Math.max(1,t.speed):0);a=p,l={owner:e,y:n.y,impactY:Vi.y,age:n.age,nx:d,ny:f,nz:m,into:y,x:Vi.x,z:Vi.z,depth:a}}return l}function Nc(t,e,n,i,r,s,o=!1){if(!t.alive)return;let a=al(t),l=Math.sin(t.yaw),c=-Math.cos(t.yaw),u=1/0,h=1/0,d=-1/0,f=-1/0;if(o){for(let A of a)u=Math.min(u,A.x),d=Math.max(d,A.x),h=Math.min(h,A.z),f=Math.max(f,A.z);u-=.81,d+=.81,h-=.81,f+=.81}let m=e?.trail,x=null,g=0;for(let A=s?s.length:m.length-1;A>0;A--){let S=s?s[A-1]:m[A-1],C=s?S.to:m[A];if(s&&(e=S.rider,m=e.trail,!m.length||S.age<m[0].age||t.previewTime&&t.previewTime-S.age>kt)||(e===t||e===t.simulation)&&t.distance-S.d<5.4||Math.abs(t.x-S.x)>(S.normal||C.normal?7.9:5.6)||Math.abs(t.z-S.z)>(S.normal||C.normal?7.9:5.6)||o&&!S.normal&&!C.normal&&(S.x<u&&C.x<u||S.x>d&&C.x>d||S.z<h&&C.z<h||S.z>f&&C.z>f))continue;let P=C.x-S.x,D=C.z-S.z,O=P*P+D*D;if(O<1e-7)continue;let G=Math.sqrt(O),L=m[m.length-1].d,I=Math.min(S.cap??ht,ht*ii(L-S.d)),R=Math.min(C.cap??ht,ht*ii(L-C.d));if(S.normal||C.normal){let V=A3(t,e,S,C,I,R,a,g);V&&(g=V.depth,x=V);continue}for(let V of a){let B=V.x-S.x,J=V.z-S.z,te=$((B*P+J*D)/O,0,1),se=B-te*P,Te=J-te*D,pe=S.y+(C.y-S.y)*te+.034,ee=S.y+(C.y-S.y)*te+I+(R-I)*te;if(V.y-V.h>=ee||V.y+V.h<=pe||ee<pe+.04)continue;let q=Math.sqrt(se*se+Te*Te);if(o||(q<3.1&&e!==t&&(t.near=!0),q<4.5&&(!t.shine||q<t.shine.d)&&(t.shine={d:q,owner:e,at:new Q(S.x+P*te,(ee+pe)*.5,S.z+D*te)})),q>.8)continue;let de=-D/G,re=P/G;de*se+re*Te<0&&(de=-de,re=-re),(te===0&&S===m[0]||te===1&&C===m[m.length-1])&&q>.001&&Math.abs(l*de+c*re)>.535&&(de=se/q,re=Te/q);let _e=Lc(V,t,de,re,pe,ee)-q;if(_e<=g)continue;let De=-(l*de+c*re);g=_e,x={owner:e,y:pe-.034,impactY:$(V.y,pe,ee),age:S.age+(C.age-S.age)*te,nx:de,nz:re,into:De,x:S.x+P*te,z:S.z+D*te}}}if(!x)return;e=x.owner;let{nx:p,nz:y,into:_,x:v,z:M,impactY:T}=x;if(_>.535&&_*t.speed>7.5)return g1(t,x,r);t.spark=new Q(v,T,M),t.impactDir=new Q(p,x.ny||0,y),t.simulation||(e.flare={at:t.spark.clone(),remaining:.44,power:.9});let b=Math.max(0,_)*1.09;b>0&&(t.bank||(t.yaw=Math.atan2(l+p*b,-c-y*b)),t.turn*=.24,t.speed=Math.max(25,t.speed*Math.sqrt(Math.max(0,1-_*_))*.996)),t.bank||(t.x+=p*(g+.032),t.z+=y*(g+.032)),t.grind=.22,t.near=!0,t.cool<=0&&(t.cool=.093,_>.09&&Pm(t,Math.sign(p*t.r.x+y*t.r.z)||1,Math.min(.18,_*.36)),i(t.i?"":w("\u4FA7\u64E6  \xB7  \u6ED1\u79BB","Glanced off"),"graze",t)),ls(t)}function g1(t,e,n){let{owner:i,x:r,impactY:s,z:o,nx:a,ny:l,nz:c}=e;t.spark=new Q(r,s,o),t.impactDir=new Q(a,l||0,c),t.simulation||(i.flare={at:t.spark.clone(),remaining:.44,power:2.45}),t.strike={...e,owner:i.i},t.impact=1,n(t,i)}var Xs=new wo,l1=new Q;function E3(t,e){let n=t.wallStart;if(!n||!e)return null;l1.copy(t.p).addScaledVector(t.u,.85),Xs.origin.copy(n),Xs.direction.subVectors(l1,n);let i=Xs.direction.length();if(!i)return null;Xs.direction.multiplyScalar(1/i);let r=i,s=null;for(let o of e){let a=o.rider,l=a.trail,c=o.to;if(!l.length||o.age<l[0].age||t.previewTime&&t.previewTime-o.age>kt||(a===t||a===t.simulation)&&t.distance-o.d<5.4)continue;let u=i+(o.normal||c.normal?ht:0);if(Math.abs(o.x-n.x)>u+Math.abs(o.dx)||Math.abs(o.z-n.z)>u+Math.abs(o.dz)||Math.abs(o.y-n.y)>i+ht+Math.abs(c.y-o.y))continue;let h=l.at(-1).d,d=Math.min(o.cap??ht,ht*ii(h-o.d)),f=Math.min(c.cap??ht,ht*ii(h-c.d));if(!(Math.max(d,f)<.074)){m1(o,c,d,f);for(let m of[zm,p1]){if(!Xs.intersectTriangle(m.a,m.b,m.c,!1,Vi))continue;let x=n.distanceTo(Vi);if(x>r)continue;let g=m.getBarycoord(Vi,ni);if(!g)continue;let p=m===zm?g.z:1-g.y;d+(f-d)*p<.074||(m.getNormal(ni),ni.dot(Xs.direction)>0&&ni.negate(),r=x,s={owner:a,x:Vi.x,z:Vi.z,impactY:Vi.y,y:o.y+(c.y-o.y)*p,age:o.age+(c.age-o.age)*p,nx:ni.x,ny:ni.y,nz:ni.z,into:-ni.dot(Xs.direction)})}}}return s}function x1(t,e,n=0){if(t.bank)return;let i,r=!1;for(let s of ll(t,t.x,t.z))if(!(s===Dc||s.solid===!1||!t.air&&(t.deck===s||s.road&&t.deck.road===s.road))&&!(Math.max(s.end,s.h)<t.y+.57||Math.min(s.end,s.h)>t.y+3.89)&&!(t.x<s.x0-2||t.x>s.x1+2||t.z<s.z0-2||t.z>s.z1+2)){i??(i=al(t));for(let o of i){if(!s.contains(o.x,o.z))continue;let a=s.height(o.x,o.z),l=o.y+o.h-(a-1.15);if(a<=t.y+.57||l<.001)continue;let c=0,u=0,h=0;if(s.separation?[c,u,h]=s.separation(t.x,t.z,o):t.x<s.x0?(c=-1,h=o.x-s.x0):t.x>s.x1?(c=1,h=s.x1-o.x):t.z<s.z0?(u=-1,h=o.z-s.z0):t.z>s.z1&&(u=1,h=s.z1-o.z),!c&&!u)if(t.air&&l<t.h&&l<.58)t.y-=l+.008,t.vy=Math.min(t.vy,-.4),t.h=Math.max(0,t.h-l-.008);else{let f=s.up(o.x,o.z),m=Math.hypot(f.x,f.z);if(m<.01)continue;c=-f.x/m,u=-f.z/m,h=Math.min(.55,l*f.y/m)}t.cool<=0&&(t.cool=.16,t.spark=new Q(o.x,a-1.15,o.z),t.impactDir=new Q(c,c||u?0:-1,u),t.impact=.22,e(t.i?"":w("\u6865\u6CBF\u64E6\u78B0","Grazed the bridge"),"ceiling",t));let d=t.f.x*c+t.f.z*u;if(d<0){let f=Math.atan2(t.f.x-d*c*1.04,-t.f.z+d*u*1.04);t.yaw+=$(Math.atan2(Math.sin(f-t.yaw),Math.cos(f-t.yaw)),-.34,.34),t.turn*=.45}t.x+=c*(h+.074),t.z+=u*(h+.074),ls(t),al(t),r=!0}}r&&n<3&&x1(t,e,n+1)}function Uc(t,e,n,i,r){ls(t);let s=e.grid.get(mi(t.x,t.z));if(s&&Nc(t,null,n,i,r,s,!!t.simulation),!t.alive)return;if(ls(t),x1(t,i),t.district&&!t.bank&&He(t.x,t.z)<=ct){if(km(t,i,r),!t.alive)return;ls(t)}let o=E3(t,e.grid.get(mi(t.x,t.z)));o&&(t.p.set(o.x,o.impactY,o.z).addScaledVector(t.u,-.85),t.p.addScaledVector(Xs.direction,-.001),t.x=t.p.x,t.y=t.p.y,t.z=t.p.z,g1(t,o,r))}function v1(t,e,n,i){for(let r of t.bikes){if(!r.alive){cl(r,t.time);continue}r.near=!1,r.shine=null;for(let s of t.bikes)r.alive&&s.alive&&r.i<s.i&&o1(r,s,n,i,25,57);r.alive&&(Uc(r,t,e,n,i),r.alive&&T3(r,t.time,t.grid))}}function cr(t,e,n,i,r){if(t.cool=Math.max(0,t.cool-e),t.bodyLock=Math.max(0,t.bodyLock-e),t.bankLock=Math.max(0,t.bankLock-e),t.releaseTilt&&(!t.air||(t.releaseTime+=e)>=.34)&&(t.releaseTilt=0),s1(t,e),t.flare&&(t.flare.remaining-=e)<=0&&(t.flare=null),t.grind=Math.max(0,t.grind-e),t.landing=Math.max(0,t.landing-e*3),t.impact=Math.max(0,t.impact-2.8*e),t.jumpLock=Math.max(0,t.jumpLock-e),t.braking=!!n.brake,n.jump&&!t.bank&&!t.air&&t.jumpLock===0&&t.energy>=.32){t.jumpLock=_3,t.energy-=.32;let l=t.y>=(t.layout?.base??0)+7&&!t.deck.axis&&nn(t,t.x+t.f.x*5,t.z+t.f.z*5,t.y+.1).height(t.x+t.f.x*5,t.z+t.f.z*5)<t.y-5;t.vy=l?3.4:15.8,t.takeoff={time:t.clock,x:t.x,y:t.y,z:t.z,dive:l},t.air=!0,t.i||i(l?w("\u98DE\u964D","Dive"):w("\u8DC3\u5347","Jump"),"pad")}t.boost=!t.braking&&n.boost&&t.energy>(t.boost?0:.14),t.energy=$(t.energy+e*(t.boost?-.34:.088),0,1);let s=n.steer||0;if(t.turn=rr(t.turn,s,t.turn*s<0?15:10,e),t.brakeTime=t.braking?t.brakeTime+e:0,t.speed=ar(t.speed,t.braking,t.boost,n.gas,e),t.bank&&e1(t,e,n,i)){t.roll+=e*t.speed,t.distance+=e*t.speed,t.lean=rr(t.lean,0,12,e),ls(t);return}let o=Kt(t.speed,t.air,t.brakeTime);t.yaw+=e*(t.turn*o+t.sway*1.16),t.lean=rr(t.lean,t.turn*(t.air?.29:.81),9,e);let a=e*t.speed*(t.air?1:Math.sqrt(Math.max(.52,1-t.f.y**2)));if(t.x+=Math.sin(t.yaw)*a,t.z-=Math.cos(t.yaw)*a,t.roll+=e*t.speed,t.distance+=e*t.speed,$v(t,i)){ls(t);return}if(S3(t,e,i,r),!!t.alive&&(km(t,i,r),!!t.alive&&(ls(t),!t.district&&!t.air&&Lm(t.x,t.z,t.y)))){r(t,null,w("\u649E\u4E0A\u5761\u9053\u4FA7\u58C1","Hit the ramp"));return}}var{abs:qs,sin:Oc,cos:Ys,hypot:b3,max:Bc,min:C3}=Math,y1=t=>!t.bank&&!t.air&&!t.deck.axis&&!t.deck.road,Rr=(t,e)=>b3(t.x-e.x,t.z-e.z),Vc=(t,e)=>(e.x-t.x)*Oc(t.yaw)-(e.z-t.z)*Ys(t.yaw),_1=(t,e)=>(e.x-t.x)*Ys(t.yaw)+(e.z-t.z)*Oc(t.yaw);function Fc(t,e,n,i,r=e){let s=Math.ceil(Rr(r,n)/5);for(let o=1;o<=s;o++){let a=r.x+(n.x-r.x)*o/s,l=r.z+(n.z-r.z)*o/s,c=nn(e,a,l,e.y+.6);if(c.axis||qs(c.height(a,l)-e.y)>.6||Dm(e,a,l,e.y)<e.y+3||i(t,e,a,l,e.y)<7)return!1}return!0}function M1(t,e,n){return(t.autopilot||e!==t.me)&&y1(e)&&qs(e.y-n.y)<1&&!e.shortcut&&!(e.climb?.lined&&t.time-e.climb.seen<.25)&&!(e.escapeUntil>t.time)&&!(e.yieldUntil>t.time)}function w1(t,e,n,i,r=!1){let s=!1,o=0;for(let a of e){if(a===n||qs(a.y-i.y)>=7||a.bank||a.deck.axis)continue;let l=Rr(a,i);l>=145||(o++,(r||l<45||l<95&&Vc(a,i)>0&&Ys(a.yaw-i.yaw)>.35)&&(s=!0))}return s&&(t.mode!==1||o>=2)}function R3(t,e,n,i){if(qs(n.turn)>.38||n.braking)return;let r=n.yaw+n.turn*Kt(n.speed,!1,0)*.2,s=Oc(r),o=-Ys(r),a=$(n.speed,36,57),l=e.filter(h=>!M1(t,h,n)||!w1(t,e,h,n)?!1:Rr(h,n)>=38||n.speed<41&&fn(h)&&Ys(n.yaw-h.yaw)>.84&&qs(_1(n,h))>7);if(!l.length)return;let c=1/0,u;for(let h of[1.15,1.65,2.15,2.75,3.35]){let d={x:n.x+a*h*s,z:n.z+a*h*o,y:n.y};if(He(d.x,d.z)<34||!Fc(t,n,d,i))break;for(let f of l){let m=(f.x-d.x)*-o+(f.z-d.z)*s,x=Math.sign(m)||(f.i%2?1:-1),g={x:d.x-x*o*24-s*9,z:d.z+x*s*24-o*9},p=Rr(f,g);if(p<9||He(g.x,g.z)<20)continue;let y=Vc(f,g)/p;if(y<-.55)continue;let _=p+26,v=.36*(1-y),M=fn(f)?C3(55,45+Bc(0,f.energy-.34)*30/h):45,T=_/M+v,E=h-T;if(E<.24||_/30+v<h-.85)continue;let b=qs(E-.55)+.3*v+h*.1+Bc(0,20-qs(m))*.012;b>=c||!Fc(t,f,g,i)||!Fc(t,f,d,i,g)||(c=b,u={bike:f,trap:{gate:d,entry:g,heading:r,side:x,until:t.time+h+.8}})}}return u}function I3(t,e,n,i,r){if(!M1(t,e,n)||e.target!==n||t.time>i.until)return!1;if(i.exit)return t.time<i.finish;let{gate:s,heading:o}=i,a=Vc(n,s);return a>5&&Ys(n.yaw-o)>.84&&qs(_1(n,s))<12+a*.16&&Rr(e,s)/57<a/Bc(25,n.speed)+.12&&Fc(t,n,s,r)&&Fc(t,e,i.cross?s:i.entry,r)}function S1(t,e,n,i){if(e.length<3||!y1(n))return;let r=e.find(x=>x.role==="ambush"&&x.task?.trap),s=r?.task.trap;if(!s||!s.cross&&!w1(t,e,r,n,!0)||!I3(t,r,n,s,i)){if(e.filter(g=>Rr(g,n)<38).length>=2&&e.some(g=>Vc(n,g)>5&&Rr(g,n)<40)||e.some(g=>g.task?.phase==="dropCut"||g.task?.phase==="leap"))return;let x=R3(t,e,n,i);if(!x)return;r=x.bike,s=x.trap}let{gate:o,entry:a,side:l,heading:c}=s,u=Rr(r,o),h=Vc(n,o)/Bc(25,n.speed);!s.cross&&(Rr(r,a)<16||u<30||h<.96)&&(s.cross=!0),s.cross&&!s.exit&&(l*((r.x-o.x)*Ys(c)+(r.z-o.z)*Oc(c))<3&&u<15||u<5)&&(s.exit=[r.x+32*Oc(r.yaw),r.z-32*Ys(r.yaw)],s.finish=t.time+.35);let d=s.cross?"spring":"post",f=s.exit||(s.cross?[o.x,o.z]:[a.x,a.z]),m=(s.cross?u:Rr(r,a)+26)/Bc(.1,h-.44);return(r.task?.trap!==s||r.task.phase!==d||s.exit&&r.task.goal!==f)&&(r.decision=0,r.cut=r.counter=r.climb=r.mistake=null),r.target=n,r.role="ambush",r.task={role:r.role,phase:d,goal:f,trap:s,active:!0,boost:m>46,coast:!s.cross&&m<42,slow:!s.cross&&m<32&&r.speed>34},r}var{abs:Je,sin:xi,cos:ri,hypot:us,min:js,max:Gi,sign:Ir}=Math,qe=(t,e)=>(e.x-t.x)*xi(t.yaw)-(e.z-t.z)*ri(t.yaw),et=(t,e)=>(e.x-t.x)*ri(t.yaw)+(e.z-t.z)*xi(t.yaw),We=(t,e)=>us(e.x-t.x,e.z-t.z)+Je(t.y-e.y)*2,Mn=(t,e,n)=>[t.x+xi(t.yaw)*e+ri(t.yaw)*n,t.z-ri(t.yaw)*e+xi(t.yaw)*n],wt=t=>$(t.speed,25,57),Cn=t=>!t.air&&!t.bank&&t.energy>=.32&&t.jumpLock<=0,Zs=26,A1=15.8,E1=2*A1/Zs;function Hi(t,e,n=0){let i=t.turn*Kt(wt(t),t.air,t.brakeTime)*js(e*.5,.22),r=wt(t)*e;return Mn(t,ri(i)*r,xi(i)*r+n)}function k3(t){let e=E1;for(let n=0;n<3;n++){let[i,r]=Hi(t,e),s=nn(t,i,r,t.y+.1).height(i,r);e=(t.vy+Math.sqrt(Gi(0,t.vy**2+2*Zs*(t.y-s))))/Zs}return $(e,0,2.4)}function P3(t,e,n,i){let r=e.target,s=d=>js(...n.map(f=>We(f,d))),o=s(r),l=i.filter(d=>d!==r).map(d=>{let f=s(d),m=n.some(x=>x.task&&x.target===d);return{o:d,distance:f,cost:f+(d.team===r.team?0:12)-(m?25:0)}}).sort((d,f)=>d.cost-f.cost).filter(d=>d.cost<155||i.length===2&&o>100),c=l[0],u=n.length;return c?o<60&&c.distance>105&&We(r,c.o)>110?[[r,u]]:u===2?[[r,1],[c.o,1]]:u===3?[[r,2],[c.o,1]]:l[1]?.cost<105?[[r,2],[c.o,1],[l[1].o,1]]:c.cost>85||!Cn(r)&&!r.air&&Cn(c.o)?[[r,3],[c.o,1]]:[[r,2],[c.o,2]]:[[r,u]]}function z3(t,e,n,i,r){if(e===1)return["mark"];if(e===2)return i?["press","drop"]:t.air?["press","catch"]:n.every(o=>qe(t,o)<-8)?["left","right"]:["press","cross"];if(e===4&&r)return["press","seal","drop",t.air||Cn(t)?"catch":"reserve"];let s=["press","cross",t.air||Cn(t)?"catch":"seal"];return i&&(e===4||t.air||Cn(t))&&(s[2]="drop"),e===4&&s.push(i&&(Cn(t)||t.air)?"catch":s[2]==="seal"?"reserve":"seal"),s}function L3(t,{role:e,o:n,laneSign:i,preferred:r}){let s=qe(n,t),o=et(n,t),a={mark:15,press:-3,cross:27,catch:55,seal:18,reserve:62,drop:35,left:10,right:10}[e],l=e==="left"?-6:e==="right"?6:0,c=us(s-a,o-l)+Je(n.y-t.y)*2;if(i){let u=ri(n.yaw-t.yaw),h=s+.5*(wt(t)*u-wt(n));c=us(h,o-i*4)+Je(n.y-t.y)*3+24*(1-u)+(o*i<-1.5?46:0),r===t&&(c-=120)}else e==="press"&&(c+=18*(1-ri(n.yaw-t.yaw))+Je(o)*.45);return(e==="cross"||e==="catch")&&(c+=Gi(0,6-s)*.72+Je(Je(o)-14)*.3,c+=Gi(0,-qe(t,n)-a)*.2,e==="catch"&&!Cn(t)&&!t.air&&(c+=10),e==="cross"&&t.air&&(c+=35)),e==="drop"&&(c+=r===t?-170:t.y>n.y+7||t.air&&t.takeoff?.dive?-100:85),(t.bank||t.deck.axis)&&(c+=e==="press"||e==="cross"?24:0),t.target===n&&(c-=12,t.role===e&&(c-=t.task?.until>t.clock?75:i?5:15)),c}function D3(t,e){if(t.bank||t.deck.axis)return;let n=[];for(let s of e){if(s.bank||s.deck.axis||Je(s.y-t.y)>5.5)continue;let o=qe(t,s),a=et(t,s),l=s.target===t&&s.task?.laneSign;if(o<-47||o>(l?15:9)||Je(a)>31||ri(s.yaw-t.yaw)<(l?.5:.73))continue;let c=l&&s.air&&s.task.phase==="vault",u=c||Je(a)<.8?l:Ir(a);if(!u)continue;let h=us(o,a)-(s.role==="press"&&s.target===t?9:0);n.push({b:s,lane:u,u:o,w:a,rank:h,switching:c})}n.sort((s,o)=>s.rank-o.rank);let i=n.find(s=>!s.switching&&s.u>-24&&Je(s.w)<19);if(!i)return;let r=n.find(s=>s.lane!==i.lane);if(!r&&!t.air&&Je(t.turn)<.16&&Je(i.w)<8&&He(t.x,t.z)>66&&(r=n.find(({b:s,u:o,w:a})=>s!==i.b&&Cn(s)&&s.energy>.62&&Je(s.y-t.y)<1&&o<js(i.u-8,-7)&&o>-21&&Je(a)>4&&Je(a)<10&&Je(xi(s.yaw-t.yaw))<.22&&a*xi(s.yaw-t.yaw)<.35)),r)return{a:i,partner:r}}function N3(t,e,n){if(!n||n.bank)return;for(let c=n.trail.length-1;c>0;c--){let u=n.trail[c],h=n.trail[c-1];if(t.time-u.age>.72)break;let d=et(e,u),f=et(e,h);if(d*f>0||Je(d-f)<.46*us(u.x-h.x,u.z-h.z)||d===f)continue;let m=d/(d-f),x=qe(e,u)*(1-m)+qe(e,h)*m,g=u.y*(1-m)+h.y*m;if(x>2&&x<35&&Je(e.y-g)<2.6)return x/wt(e)}let i=n.yaw-e.yaw,r=xi(i)*wt(n);if(Je(r)<wt(n)*.46)return;let s=-et(e,n)/r;if(s<-.16||s>1.05)return;let a=(qe(e,n)+ri(i)*wt(n)*s)/wt(e);if(a<.09||a>1.5||s>a-.065)return;let l=n.air?n.y+n.vy*s-.5*Zs*s*s:n.y;if(!(l-e.y>2.6||l-e.y<-ht))return a}function U3(t,e){if(t.bank||t.air||e.bank||e.deck.axis||e.y-t.y<1||Je(t.turn)>.55)return;let[n,i]=Mn(e,4.85,0);if(!e.air&&nn(e,n,i,e.y+.1).height(n,i)>e.y-5)return;let r=e.air?e.vy:Cn(e)?3.4:0,s=(r+Math.sqrt(r*r+2*Zs*(e.y-t.y)))/Zs,o=et(t,e);if(s<.09||s>1.85||Je(o)<4)return;let a=1/0,l;for(let c of[.28,.43,.58]){let[u,h]=Hi(t,s+c);if(He(u,h)<18||Je(nn(e,u,h,e.y+.1).height(u,h)-t.y)>1.5)continue;let d=u-e.x,f=h-e.z,m=us(d,f),x=(m+1.62)/s;if(x<27||x>57||Je(o)<m*.55)continue;let g=(e.f.x*d+e.f.z*f)/m;if(g<ri(js(.45,s*.32)))continue;let p=Je(x-wt(e))+(1-g)*80;p<a&&(a=p,l={goal:[u+d*12/m,h+f*12/m],v:x,jump:!e.air&&Cn(e)})}return l}function F3(t,e){if(t.bank||e.bank||t.air||e.air||e.deck.axis||Je(e.y-t.y)>2)return;let n=qe(t,e),i=et(t,e),r=e.yaw-t.yaw;if(n<-12||n>78||Je(i)<9||Je(i)>52||xi(r)*Ir(i)>-.16)return;let s=Math.acos(ri(r));if(s<.65)return;let o=Kt(wt(e),!1,e.brakeTime),a=wt(e)/o,l=a*(1-ri(r))+wt(e)*.075*Je(xi(r)),c=n+a*Je(xi(r))-wt(t)*(s/o+.075);if(!(c<-15||c>12||Je(Je(i)-l-5)>8))return Hi(t,(n+a*Je(xi(r))+18)/wt(t),Ir(i)*5)}function O3(t,e,n,i,r){let s=qe(e,t),o=et(e,t),a=s+.3*(wt(t)*ri(e.yaw-t.yaw)-wt(e)),l=$(12+Je(o)*.38,13,22),c=r?12:$(4.1+Je(e.turn)*1.6+Gi(0,-s-6)*.18,4.1,8);if(n.laneSign=i,o*i<-1.5&&!r){n.phase="vault",n.goal=Mn(e,s+26,i*6),n.jump=Cn(t),n.boost=t.air&&s<-8;return}n.phase=r?"peel":i<0?"pincerLeft":"pincerRight",n.goal=Hi(e,$((s+l)/wt(e),.12,.8),c*i);let u=(r?-8:n.role==="press"?-1.6:2.4)-a;n.boost=!r&&(u>3.5||e.boost&&u>-.5),n.coast=u<-.8,n.slow=u<-5&&t.speed>e.speed-3}function B3(t,e){let n=e.map(a=>t.map(l=>L3(l,a))),i=1/0,r,s=[];function o(a,l,c){if(a===e.length){c<i&&(i=c,r=s.slice());return}for(let u=0;u<t.length;u++)l&1<<u||(s[a]=t[u],o(a+1,l|1<<u,c+n[a][u]))}return o(0,0,0),r}function Vm(t,e,n,i,r,s){let o=e.target===n&&e.role===i.role&&e.task;if(o?.until>t.time&&o.phase===s&&ri(o.heading-n.yaw)>.8){Object.assign(i,{goal:o.goal,until:o.until,heading:o.heading,phase:s,meet:o.meet});return}let a=et(n,e),[l,c]=Hi(n,r),u=us(l-e.x,c-e.z),h=$(14/Gi(u,1),.2,2);i.goal=[l+(l-e.x)*h,c+(c-e.z)*h],i.phase=s,i.meet=t.time+r,i.boost=u>wt(e)*(r-.18),u<26&&Je(a)>3&&r>.15&&(i.until=t.time+$(u/wt(e)+.13,.24,.65),i.heading=n.yaw)}function T1(t,e,n,i){let r=k3(n);if(Cn(e)&&!e.deck.axis&&Je(e.y-n.y)<6&&r>.48)for(let s=.36;s<js(r,.96);s+=.05){let[o,a]=Hi(n,s),l=o-e.x,c=a-e.z,u=us(l,c),h=u/wt(e);if(h<.16||h>s-.09||h>.78||He(o,a)<24||(l*e.f.x+c*e.f.z)/u<.965||Je(xi(e.yaw-n.yaw))<.43)continue;let f=n.y+n.vy*s-.5*Zs*s*s,m=e.y+A1*h-.5*Zs*h*h;if(!(f<e.y+ht||m>f+.9||m+ht<f+.35)){Vm(t,e,n,i,s,"leap"),i.jump=!0,i.boost=!1;return}}if(e.air&&e.task?.phase==="leap"&&e.target===n&&e.task.meet>t.time){i.phase="leap",i.goal=e.task.goal,i.meet=e.task.meet;return}Vm(t,e,n,i,Gi(.18,r),"landing")}function Bm(t,e,n,i){if(n.length>=2&&e.air){let m=n.find(x=>x.role==="catch");if(m){let x=g=>{let p={role:"catch"};return T1(t,g,e,p),!g.bank&&p.phase==="leap"&&We(g,e)<145&&He(...p.goal)>12};if(!x(m.b)){let g=n.find(p=>(p.role==="press"||p.role==="seal")&&x(p.b));g&&([m.b,g.b]=[g.b,m.b])}}}let r=m=>n.find(x=>x.role===m)?.b,s=r("catch")||r("drop"),o=r("press"),l=(o&&o.role==="press"&&o.target===e&&Je(et(e,o))<1.6?o.task?.wing:Ir(o&&et(e,o)))||1,c=r("cross")||r("drop"),u=(i||n.length>=3)&&!e.air?N3(t,e,i||c):void 0,h=n.length>=3&&n.some(({b:m})=>We(e,m)<20&&ri(e.yaw-m.yaw)>.8),d=s&&We(s,e)<110&&qe(e,s)>10,f=.7;if(c){let m=qe(e,c),x=et(e,c);f=$(Gi(m/wt(e),Je(x)/wt(c)+.28),.25,1.65),c.target===e&&c.task?.phase==="cut"&&c.task.until>t.time&&(f=Gi(.08,c.task.meet-t.time))}for(let{b:m,role:x,rescue:g,laneSign:p,preferred:y,lowCut:_}of n){let v=m.target===e&&m.role===x&&m.task,M=qe(e,m),T=et(e,m),E=We(m,e),b={role:x,phase:"approach",wing:l,boost:!1,coast:!1,slow:!1},A=h&&(x==="press"||x==="seal")&&F3(e,m);if(x==="break")b.phase="escape",b.helper=g.helper.i,b.goal=g.exit,b.boost=!0;else if(x==="relief")b.phase=g.phase,b.protect=g.rider.i,b.goal=g.goal,b.boost=M<10&&g.distance>14;else if(_&&m===y)b.phase="dropCut",b.goal=_.goal,b.jump=_.jump,b.boost=_.v>47,b.coast=_.v<39,b.slow=m.speed>_.v+4;else if(p&&m===y)O3(m,e,b,p,u<.68);else if(A)b.phase="merge",b.goal=A;else if(x==="press")b.phase="shadow",b.goal=Hi(e,$((M+14)/wt(e),.2,.68),l*3.8),b.boost=M<-7||e.boost&&M<0,b.coast=M>-2||m.speed>e.speed+4&&M>-6,b.slow=M>1&&m.speed>e.speed-2;else if(x==="cross"||x==="mark"){let S=x==="cross"&&s&&!d&&Cn(e);b.since=v?.since??t.time;let C=S&&t.time-b.since<.55&&M<24,P=Ir(T)||-l;if(!C&&(v?.phase==="cut"&&v.until>t.time||M>5&&Je(T)<65&&M>Je(T)*.45&&E<95)){let D=x==="cross"?f:$(Gi(M/wt(e),Je(T)/wt(m)+.23),.25,1.5);Vm(t,m,e,b,D,"cut")}else b.phase=C?"wait":"overtake",b.goal=Hi(e,$((M+40)/wt(e),.6,2),P*(x==="mark"?5:10)),b.boost=M<12,b.coast=C&&M>14}else if(x==="catch")if(e.air)T1(t,m,e,b);else if(u&&n.length===4&&Cn(e)&&Cn(m)&&M>4&&Je(T)>5){let S=u+.32;b.phase="cover",b.crossing=u,b.goal=Hi(e,S,Ir(T)*$((Je(T)-wt(m)*Gi(0,u-.32))*.45,3,14)),b.boost=M<wt(e)*S-16,b.coast=M>wt(e)*S}else{let S=f+E1-.4;b.phase="cover",b.goal=Hi(e,S,(Ir(T)||-l)*$(10+M-wt(e)*S,8,24)),b.boost=M<wt(e)*S-28,b.coast=M>wt(e)*S-10}else if(x==="seal"||x==="reserve"){let S=x==="reserve";b.phase=S?"backstop":"squeeze",b.goal=Hi(e,S?1.55:.65,S?l*12:-l*6),b.boost=M<(S?32:4),b.coast=!S&&M>12}b.active=!!b.goal&&E<145&&!e.bank&&!m.bank&&!m.deck.axis&&(Je(m.y-e.y)<7||b.phase==="dropCut")&&He(...b.goal)>12,(m.target!==e||m.role!==x||m.task?.phase!==b.phase||m.task?.active!==b.active)&&(m.decision=0,m.counter=null,m.cut=null),m.target=e,m.role=x,m.task=b}}function V3(t,e,n,i){if(t.mode!==0)return;let r=a=>!a.bank&&!a.air&&!a.deck.axis&&!a.deck.road,s=1/0,o;for(let a of n){if(!r(a))continue;let l=a===t.me&&(!t.autopilot||t.mapPilot),c=[],u=[];for(let f of i){if(!r(f)||Je(f.y-a.y)>2||We(a,f)>38)continue;let m=et(a,f),x=qe(a,f);x<-4&&qe(f,a)>4&&Je(et(f,a))<14&&a.f.dot(f.f)>.7&&c.push(f),Je(x)<15&&Je(m)>3&&Je(m)<26&&xi(f.yaw-a.yaw)*Ir(m)<-.15&&a.f.dot(f.f)>0&&u.push(f)}let h=u.some(f=>et(a,f)*et(a,u[0])<0),d=!Cn(a)||a.stress>.28;if(!(!h&&c.length<2&&!(c.length&&(l||d)&&We(a,c[0])<(l?38:25)))){for(let f of n)if(!(f===a||f===t.me&&!t.autopilot||!r(f)||Je(f.y-a.y)>2||We(f,a)>75||f.escapeUntil>t.time))for(let m of h?u:c){let x=et(a,m),g=Ir(et(a,f))||Ir(x)||1;if(h&&g*x<0)continue;let p=$(We(f,m)/wt(f),.38,.85),[y,_]=Hi(m,p+.16),v=Gi(4.5,g*et(a,{x:y,z:_})-5),M=js(qe(a,{x:y,z:_}),wt(a)*p-(h?0:7)),T=Mn(a,M,g*v),E=Mn(a,38,-g*(h?4:13));if(He(...T)<14||He(...E)<14)continue;let b=us(T[0]-f.x,T[1]-f.z),A=qe(f,{x:T[0],z:T[1]})/Gi(b,1);if(b>68||A<-.45)continue;let S=b+(1-A)*18+We(a,m)*.5+(x*g<0?24:0)-(l?120:0)-(d?12:0)-(h||c.length>1?18:0)-(f.task?.protect===a.i&&f.target===m?20:0);S>=s||(s=S,o={rider:a,helper:f,o:m,goal:T,exit:E,distance:b,phase:h?"screen":"rescue"})}}}return o}function b1(t,e,n,i,r){if(!t.district||n.length<2)return!1;let s=V3(t,e,n,i);if(s){let{rider:d,helper:f,o:m}=s;if(Bm(t,m,[{role:"break",b:d,rescue:s},{role:"relief",b:f,rescue:s}]),n=n.filter(x=>x!==d&&x!==f),!n.length)return!0;if(d===t.me&&(!t.autopilot||t.mapPilot)&&i.length>1&&(i=i.filter(x=>x!==m),e.target===m&&(e.target=i.reduce((x,g)=>{let p=y=>js(...n.map(_=>We(_,y)));return p(x)<=p(g)?x:g}))),n.length===1)return Bm(t,e.target,[{role:"mark",b:n[0]}]),!0}let o=js(...n.map(d=>We(d,e.target)));if(!s&&o>(n.some(d=>d.task)?185:155)&&i.length>2)return!1;let a=!s&&!e.runner&&S1(t,n,e.target,r);a&&(n=n.filter(d=>d!==a));let l=P3(t,e,n,i),c=new Set(n),u=l.flatMap(([d,f])=>{let m=f>1&&n.find(y=>c.has(y)&&(y.y-d.y>7||y.air&&y.task?.phase==="dropCut"&&y.target===d)&&We(y,d)<115&&!y.bank),x;if(f===4){for(let y of n)if(!(y.y-d.y<7&&!(y.air&&y.task?.phase==="dropCut"&&y.target===d))&&!(We(d,y)>=145)&&(x=U3(d,y),x)){m=y;break}}let g=f>=3&&f===n.length&&D3(d,n),p=a&&d===e.target&&f===2&&n.every(y=>Je(y.y-d.y)<1)?["press",m?"drop":Cn(d)?"catch":"seal"]:a&&d===e.target&&f===3?["press","seal",m?"drop":Cn(d)?"catch":"reserve"]:z3(d,f,n,m,x);return f===3&&g?.partner&&!d.air&&!m&&!a&&p.includes("catch")&&!n.some(y=>qe(d,y)>10&&We(d,y)<85)&&(p[2]="seal"),p.includes("drop")&&c.delete(m),p.map(y=>x&&y==="drop"?{role:y,o:d,preferred:m,lowCut:x}:g&&p.includes("seal")&&y==="press"?{role:y,o:d,laneSign:g.a.lane,preferred:g.a.b}:g?.partner&&y==="seal"?{role:y,o:d,laneSign:-g.a.lane,preferred:g.partner.b}:{role:y,o:d})}),h=B3(n,u);u.forEach((d,f)=>d.b=h[f]);for(let[d]of l)Bm(t,d,u.filter(f=>f.o===d),d===e.target?a:null);return!0}var{abs:qh,cos:Gm,sin:Wm,max:C1,min:Hm}=Math,sn=.05,R1=21;function ul(t,e=!1){let n=[],i=[t.turn,0,-1,1,-.65,.65].map((r,s)=>({steer:r,primary:s<2}));if(e){i.push({steer:-.4},{steer:.4}),t.air||i.push({steer:-1,delay:5},{steer:1,delay:5}),t.energy>.14&&i.push({steer:0,sprint:!0,primary:!0});let r=C1(t.jumpLock,(.32-t.energy)/.088,0);!t.air&&r<.86&&i.push({steer:0,launch:r})}for(let{steer:r,sprint:s,launch:o,primary:a,delay:l}of i){let c=t.x,u=t.z,h=t.yaw,d=t.speed,f=t.turn,m=[];m.primary=a,m.jump=o!=null;let x=t.y,g=t.vy,p=t.air;for(let y=1;y<=R1;y++){o!=null&&!p&&y*sn>o&&(g=15.8,p=!0);let _=!p&&qh(r)===.65&&y<=4;d=ar(d,_,s?y*sn*.34<t.energy:o==null&&t.boost&&y<10,!0,sn);let v=y<=l?t.turn:r;f+=(v-f)*(f*v<0?.53:.39),h+=f*Kt(d,p,_?y*sn:0)*sn;let M=Wm(h),T=-Gm(h);if(c+=M*sn*d,u+=T*sn*d,p){let E=nn(t,c,u,x+.02).height(c,u);x+=g*sn-13*sn*sn,g-=26*sn,x<=E&&g<0&&(x=E,p=!1)}m.push({x:c+M*1.25,z:u+T*1.25,dx:M,dz:T,height:x})}n.push(m)}return n}function fl(t,e,n,i){let r=t.x,s=t.z,o=t.yaw,a=t.turn,l=t.speed,c=r-1.62*Wm(o),u=s+1.62*Gm(o),h=0,d=0;for(let f=0;f<15;f++){let m=e.hook?(f+1)*sn>=e.hook&&(f+1)*sn<e.hook+.13:e.brake&&f<4;l=ar(l,m,e.boost,e.gas,sn);let x=e.hook?(f+1)*sn<e.hook?e.steer:(f+1)*sn<2*e.hook+.06?-e.steer:0:f<9?e.steer:0;a+=(x-a)*(a*x<0?.53:.39),o+=a*Kt(l,!1,m?(f+1)*sn:0)*sn;let g=Wm(o),p=-Gm(o);r+=g*sn*l,s+=p*sn*l;let y=r-1.62*g,_=s-1.62*p;i&&i.line.push({x:r,z:s,ex:y,ez:_,fx:r+1.25*g,fz:s+1.25*p});let v=y-c,M=_-u,T=1/(v*v+M*M);for(let E=0;E<n.length;E++){if(d>>E&1)continue;let b=n[E];for(let A=f+1;A<R1;A++){let S=b[A],C=S.x-c,P=S.z-u;if(qh(C)>4.4||qh(P)>4.4)continue;let D=C1(0,Hm(1,(C*v+P*M)*T));if((C-D*v)**2+(P-D*M)**2>1.82)continue;let O=qh(g*S.dz-p*S.dx);if(O<(i?.56:.48)||i&&(S.height>t.y+ht*ii((A-f)*l*sn)-.1||S.height<t.y-1.6))continue;let G=(1.31-A*.04)*(E===0?1.7:1)*Hm(1,O*1.28)*(A-f<6?1.3:1);h+=G,i&&(i.cover[E]=G*(A-f<=4?1.65:1),(E===0||E===1)&&(i.first=Hm(i.first,(A+1)*sn))),d|=1<<E;break}}c=y,u=_}return h}var{abs:Wn,cos:jh,sin:I1,atan2:H3,min:Gc,max:hl,sign:Xm}=Math;function G3(t,[e,n]){let i=e-t.x,r=n-t.z;return H3(i*jh(t.yaw)+r*I1(t.yaw),i*I1(t.yaw)-r*jh(t.yaw))}function W3(t,e,n){let i=et(n,t),r=et(n,e),s=Xm(i)||-Xm(r)||(t.i<e.i?-1:1),o=i*r>0&&(Wn(i)>Wn(r)||Wn(i)===Wn(r)&&t.i>e.i);return s*(o?10:5.6)}function X3(t,e,n){let i=t.task,r=qe(n,t),s=et(n,t),o=W3(t,e,n);if(r>15||Wn(s)>50||jh(n.yaw-t.yaw)<.42||t.air||t.deck.axis)return;let a=r+$(15+Wn(s)*.55,17,40),l=Mn(n,a,o+n.turn*$(a*.27,0,9));He(...l)<15||(i.goal=l,i.active=!0,i.boost=r<10&&(r<2||jh(t.yaw-n.yaw)>.86),i.coast=i.slow=!1,i.phase=n.air&&t.role==="catch"?"stageLanding":o<0?"pincerLeft":"pincerRight",i.until=0)}function k1(t,e){for(let n=0;n<t.length;n++){let i=t[n],r=e[n];if((i.x-r.x)**2+(i.z-r.z)**2<3.2**2)return!0;for(let s=0;s<n;s++)if((i.fx-e[s].ex)**2+(i.fz-e[s].ez)**2<2.1**2||(r.fx-t[s].ex)**2+(r.fz-t[s].ez)**2<2.1**2)return!0}return!1}function P1(t,e,n,i,r,s){let o=!t.i&&!i.autopilot,a=t.task,l=G3(t,a.goal),c=o?{steer:t.turn,boost:t.boost,brake:t.braking,gas:!0}:{steer:$(l*1.94-t.turn*.16,-1,1),gas:!a.coast,brake:!!a.slow,boost:a.boost&&Wn(l)<.8&&fn(t)},u=i.bikes.filter(f=>f.alive&&f!==t&&f!==e&&Wn(f.x-t.x)<72&&Wn(f.z-t.z)<72),h=[];function d(f,m=!1){let x=o?{cost:0,at:1/0}:s(t,i,f,u,null,11);if(!x||x.at!==1/0||x.cost>10)return;let g={k:f,line:[],cover:Array(r.length).fill(0),first:1/0,defaultLine:m};fl(t,f,r,g),g.cost=x.cost*.38+Wn(f.steer-c.steer)*.74+Wn(f.steer-t.turn)*.2+(f.brake?.28:0),h.push(g)}if(d(c,!0),o)return h;for(let f of[-1,-.72,-.4,0,.4,.72,1])d({steer:f,gas:!0,boost:c.boost}),Wn(f)>.5&&t.speed>33&&t.brakeTime<.14&&!(t.releaseUntil>i.time)&&d({steer:f,gas:!0,brake:!0});return h}function Yh(t,e,n,i){if(!t.i&&!e.autopilot)return;let r=t.task;r.phase=i,r.until=0,r.drive=n.k,r.expires=e.time+.105,r.goal=[n.line[8].x,n.line[8].z],t.decision=0,t.counter=null}function q3(t,e,n,i){let r=He(i.x,i.z);if(r>46||i.deck.axis||Math.max(We(e,i),We(n,i))>185)return!1;let s=vt(un(i.x,i.z)),o=i.f.x*s.dz-i.f.z*s.dx;if(!i.bank&&Wn(o)<.55)return!1;let a=x=>qe(i,x)-.5*He(x.x,x.z)+(x.bank?120:0)-(x.innerUntil>t.time?65:0),l=a(e)<a(n)?e:n;if(l.air||l.bank||l.deck.axis||l.y>1||l.task.jump||!l.i&&!t.autopilot||He(l.x,l.z)>110)return!1;let u=Xm(o),h=$(28+We(l,i)*.38,34,81),d=vt(un(l.x,l.z)+u*h),f=$(r+20,26,54),m=l.task;return l.innerUntil=t.time+.85,m.goal=[d.x+d.dx*f,d.z+d.dz*f],m.active=!0,m.phase="insideLine",m.coast=m.slow=!1,m.boost=qe(i,l)<5,!0}function Y3(t,e,n,i,r){if(e.task.pair=n.task.pair=!0,q3(t,e,n,i)||i.bank||i.deck.axis||e.bank||n.bank||e.deck.axis||n.deck.axis||e.deck.road||n.deck.road||e.role==="drop"||n.role==="drop")return;let s=We(e,i),o=We(n,i);if(Gc(s,o)>145||Wn(e.y-n.y)>4||!i.air&&hl(Wn(e.y-i.y),Wn(n.y-i.y))>2)return;for(let[v,M]of[[e,n],[n,e]])v.task.phase!=="leap"&&We(v,i)<120&&X3(v,M,i);if(e.air||n.air||!e.task.active||!n.task.active||e.task.jump||n.task.jump||Gc(s,o)>46||hl(s,o)>89)return;let a=We(e,n)<35;if(!a&&hl(qe(i,e),qe(i,n))<3)return;let l=ul(i,!0),c=P1(e,n,i,t,l,r),u=P1(n,e,i,t,l,r),h=l.some(v=>v.jump);if(!c.length||!u.length)return;let d=a&&(!c[0].defaultLine||!u[0].defaultLine||k1(c[0].line,u[0].line)),f=d?-1/0:1.75,m;for(let v of c)for(let M of u){let T=-v.cost-M.cost,E=1/0;for(let A=0;A<l.length;A++){let S=hl(v.cover[A],M.cover[A]);E=Gc(E,S),T+=S*(l[A].primary?1.6:l[A].jump?2:.53)}E>0&&(T+=5+E*4);let b=Gc(v.first,M.first);b<1/0&&(T+=h?hl(0,.59-b)*7:1),h&&hl(v.first,M.first)<1/0&&(T-=5),!(b===1/0&&!d)&&(T<=f||k1(v.line,M.line)||(f=T,m=[v,M]))}if(!m)return;let[x,g]=m;if((e.i&&n.i||t.autopilot)&&(e.task.mate=n.i,n.task.mate=e.i),Gc(x.first,g.first)===1/0){d&&(Yh(e,t,x,x.defaultLine?e.task.phase:"yield"),Yh(n,t,g,g.defaultLine?n.task.phase:"yield"));return}let p=x.first<=g.first,y=h?"guardJump":"guardTurn",_=i.air?"landing":"pairCut";Yh(e,t,x,p?_:y),Yh(n,t,g,p?y:_)}function Zh(t,e,n){e=e.filter(i=>i.task&&i.role!=="break"&&i.role!=="relief"&&i.role!=="ambush");for(let i of e){let r=e.filter(s=>s.target===i.target);r.length===2&&r[0]===i&&Y3(t,i,r[1],i.target,n)}}var{abs:Wc,sign:Kh,max:j3}=Math,Z3=new Set(["cut","spring","dropCut","pairCut","leap","landing"]);function z1(t,e,n){let i=t.me,r=i.target,s=t.guide?.target===r?t.guide:null,o=V=>We(V,r)+(V.role==="break"?100:0)-(V===s?.mate?28:0),a=e.reduce((V,B)=>o(V)<=o(B)?V:B),l=qe(r,i),c=et(r,i),u=We(i,r),d=u<60&&Wc(c)>3&&l<6?Kh(c):s?.mate===a&&s.flank||-Kh(et(r,a))||Kh(c)||1,f=Pc(i,r),m=!f.cue&&Wc(r.y-i.y)<7&&!r.bank&&!i.bank&&!i.deck.axis&&!r.deck.axis,x=m&&u<95&&We(a,r)<95&&Wc(a.y-i.y)<6;x&&e.length===1&&!a.shortcut&&["mark","hunt","left","right"].includes(a.role)&&(i.task={active:!0,goal:Mn(r,18,d*7)},a.task??(a.task={role:a.role,phase:"approach"}),Zh(t,[i,a],n),i.task=null);let g=!e.some(V=>V.task?.active&&Z3.has(V.task.phase)),p=Wc(c)<17&&l>9+Wc(c)*.55&&l<38&&Math.cos(i.yaw-r.yaw)>.62&&We(a,r)<55,y=s?.mate===a&&s.until>t.time,_=x&&!i.air&&!r.air&&g&&(y||p&&!(s?.reset>t.time)),v=_?y?s.until:t.time+.48:0,M=_?y?s.lane:-(Kh(c)||d)*13:d*8,T=_?l+12:j3(l+18,$(u*.55,20,60)),[E,b]=Mn(r,T,M),A=m&&u<145&&He(E,b)>12,S=A?Pc(i,{x:E,z:b,y:i.y}):f,C=_&&A?v+.75:s?.reset,P=!A||!x?"join":_?"cut":!g||C>t.time||l>30?"hold":"flank",D=S.angle-i.turn*(i.air?.17:.58),O=Math.abs(D)<.23?0:Math.sign(D),G=!O&&!f.cue&&(P==="flank"?l<13:P==="join"&&u>50)&&fn(i),L={steer:O,gas:P!=="hold"||l<0,boost:G},I={mate:a,target:r,flank:d,lane:M,until:A?v:0,reset:C,phase:P,key:L,cue:f.cue,reverse:Math.abs(S.angle)>2.45};if(!i.air&&!i.bank&&!i.deck.axis){let V=t.bikes.filter(J=>J.alive&&J!==i&&We(J,i)<72),B=n(i,t,L,V);if(B.at<=.64){let J=[0,-1,1].map(se=>({steer:se,gas:!1}));if(B.wall&&i.jumpLock<=0&&i.energy>=.32&&B.at>=.22){let se={steer:O,gas:!0,jump:!0};P==="join"?J.push(se):J.unshift(se)}let te=J.find(se=>n(i,t,se,V).at===1/0);I.phase=te?"avoid":"danger",I.key=te,I.until=0}}let R=V=>["join","hold","flank"].includes(V);return s?.mate===a&&s.keep>t.time&&R(s.phase)&&R(I.phase)&&!I.cue&&!s.cue&&s.key.steer===I.key.steer?(I.message=s.message,I.keep=s.keep):(I.message=K3(I),I.keep=t.time+.38),I}function K3(t){if(t.message)return t.message;let{phase:e,key:n,cue:i,reverse:r}=t;if(!n)return w("\u5148\u907F\u9669","Find an exit");let s=n.steer<0?"\u2196":n.steer>0?"\u2197":"\u2191";if(e==="avoid")return s+" "+(n.jump?w("\u8DC3\u5899","Vault"):w("\u907F\u8BA9","Dodge"));if(r)return(n.steer<0?"\u21B6 ":"\u21B7 ")+w("\u6389\u5934","Turn back");let o=i||{join:w("\u9760\u8FD1\u76EE\u6807","Close in"),flank:w("\u4FA7\u7FFC\u8DDF\u8FDB","Flank"),hold:w("\u5B88\u4F4F\u4FA7\u8DEF","Hold flank"),cut:w("\u6A2A\u5207\u5C01\u8DEF","Cut across")}[e];return s+" "+o}function L1(t){let e=t.guide;return e&&!t.mapPilot&&e.target===sr(t)&&e.mate.alive&&e.mate.target===e.target?e.message:""}var J3={regular:.18,elite:.06},$3={regular:.26,elite:.13};function qm(t,e){return e.mode===0&&e.district&&!e.archived&&!e.broadcast&&!e.replay&&e.autopilot===!1&&!e.mapPilot&&!t.simulation&&e.mistakes!==!1&&t.target===e.me&&e.me.alive&&t.team!==e.me.team}function Q3(t,e){let n=e.mistakeTrials=(e.mistakeTrials??0)+1;return Oo(Math.imul(t.seed,2654435761)^Math.imul(e.i+1,2246822507)^Math.imul(n,3266489909))}function eb(t,e,n){return e==="turn"?{...t,steer:n*.85+t.steer*.15}:{...t,gas:!1,boost:!1}}function D1(t,e,n,i,r,s){if(t.skill==="ace"||!e.district||e.replay||t.simulation||e.mistakes===!1||!t.i&&!e.autopilot)return n;let o=e.time,a=t.target,l=t.mistake?.until>o?t.mistake:null,c=!l&&(o<.8||o<t.nextTrial||o<t.squad.recoverUntil),u=a?.alive&&qm(t,e);if(c&&(!u||t.elite))return n;if(!a?.alive||t.air||t.bank||t.deck.axis||t.deck.road||t.speed<32||n.jump||n.brake||n.hook||n.bend||t.escapeUntil>o||t.regroupUntil>o||t.yieldUntil>o||i.at!==1/0||i.cost>4||He(t.x,t.z)<38||(a.x-t.x)**2+(a.z-t.z)**2>50**2||Math.abs(t.y-a.y)>7||l&&(a.i!==l.target||l.manual&&!u))return l&&(t.mistake=null),n;let h=n.steer-t.turn,d=n;if(u&&!t.elite&&!l&&Math.abs(h)>.25){let p={...n,steer:t.turn+h*.48},y=s(t,e,p,r);y.at===1/0&&y.cost<=4&&(d=p)}if(c)return d;let f=l?.kind??(Math.abs(h)>.43?"turn":"coast"),m=l?.turn??t.turn;if(f==="coast"&&(t.boost||!l&&!n.gas))return d;let x=eb(n,f,m),g=s(t,e,x,r);if(g.at!==1/0||g.cost>4)return l?t.mistake=null:t.nextTrial=o+.2,d;if(!l){let p=Q3(e,t),y=u?$3:J3,_=t.elite?y.elite:y.regular;if(t.nextTrial=o+1.6,p()>=_)return d;let v=(f==="turn"?.26:.4)+.12*p();t.mistake={manual:u,kind:f,turn:m,since:o,until:o+v*(t.elite?.72:1),target:a.i},t.nextTrial=o+6,t.squad.recoverUntil=o+1.2}return x}var Ai=Y,Ot=(t,e,n)=>Math.max(e,Math.min(t,n)),fs=(t,e)=>(t%e+e)%e,hs=(t,e,n,i)=>t+(e-t)*(1-Math.exp(-n*i)),U1=Math.PI*2,pl=15,Ks=156,jm=2,tb=new Ai(0,1,0),nb=[[0,0,180],[0,0,73],[0,0,-80],[25,3,-170],[117,15,-237],[234,26,-234],[319,34,-164],[336,32,-60],[267,34,8],[143,38,12],[0,34,0],[-132,24,16],[-238,15,104],[-246,6,210],[-174,1,279],[-92,-3,255],[-83,-5,166],[-139,-5,63],[-205,3,-62],[-200,16,-172],[-287,31,-218],[-393,42,-153],[-410,49,-6],[-349,54,149],[-360,59,277],[-305,62,381],[-173,58,427],[-32,44,378],[2,21,293]],Jh=new gc(nb.map(t=>new Ai(...t)),!0);Jh.arcLengthDivisions=6e3;Jh.updateArcLengths();var Ln=Jh.getLength(),dl=Math.round(Ln/2),Ym=Ln/dl,Xc=t=>Jh.getPointAt(fs(t,dl)/dl),N1=Array.from({length:dl},(t,e)=>{let n=Xc(e),i=Xc(e+1).sub(Xc(e-1)).normalize(),r=i.clone().cross(tb).normalize(),s=Xc(e+5).add(Xc(e-5)).addScaledVector(n,-2).dot(r)/(25*Ym*Ym),o=Ot(s*17,-.26,.26);return r.applyAxisAngle(i,o),{p:n,f:i,r,u:r.clone().cross(i).normalize(),k:s}});function $h(t){let e=fs(t,Ln)/Ym,n=Math.floor(e)%dl,i=N1[n],r=N1[(n+1)%dl];return e%=1,{p:i.p.clone().lerp(r.p,e),f:i.f.clone().lerp(r.f,e).normalize(),r:i.r.clone().lerp(r.r,e).normalize(),u:i.u.clone().lerp(r.u,e).normalize(),k:i.k+(r.k-i.k)*e}}var F1=(t,e=0,n=0,i=0)=>t.p.clone().addScaledVector(t.r,e).addScaledVector(t.u,n).addScaledVector(t.f,i),ib=Array.from({length:15},(t,e)=>({s:64+Ln*e/15,x:[0,7,-6,-8,5,8,0,-7,7,-5,0,6,-6,5,-4][e],jump:e==3||e==10}));function Zm(t){return ib[fs(Math.round((fs(t,Ln)-64)*15/Ln),15)]}var qc=[],Km=3.25,rb=6,Jm=13;function ur(t,e,n,i,r,s,o="",a=s){let l=n-e,c=r-i,u=(f,m)=>o==="x"?(f-e)/l:o==="z"?(m-i)/c:0;function h(f,m){let x=Ot(u(f,m),0,1);return s+(a-s)*x*x*(3-2*x)}let d={code:t,x0:e,x1:n,z0:i,z1:r,h:s,end:a,axis:o,height:h,sample:u,contains:(f,m)=>f>=e-1e-5&&f<=n+1e-5&&m>=i-1e-5&&m<=r+1e-5,up(f,m){let x=Ot(u(f,m),0,1),g=6*x*(1-x)*(s-a);return new Ai(o==="x"?g/l:0,1,o==="z"?g/c:0).normalize()}};return qc.push(d),d}var O1=ur("BASE",-Ks,Ks,-Ks,Ks,0);for(let t of[-43,43])ur("LINK",-90,90,t-16,t+16,13),ur("R1",-135,-90,t-16,t+16,0,"x",13),ur("R1",90,135,t-16,t+16,13,"x",0);ur("WEST",-90,-58,-27,27,13);ur("EAST",58,90,-27,27,13);ur("R2",-58,-20,-14,14,13,"x",26);ur("R2",20,58,-14,14,26,"x",13);ur("CROWN",-20,20,-76,76,26);ur("R3",-20,20,76,138,26,"z",0);ur("R3",-20,20,-138,-76,0,"z",26);function Yc(t,e,n){let i=O1,r=0;for(let s=1;s<qc.length;s++){let o=qc[s];if(!o.contains(t,e))continue;let a=o.height(t,e);a>r&&a<=n&&(i=o,r=a)}return i}function $m(t,e,n){for(let i of qc){if(!i.axis||!i.contains(t,e))continue;let r=i.height(t,e)-n;if(r>.6&&r<3.36)return i}return null}function B1(t,e=[0,150,0,0]){let[n,i,r,s=0]=e;Object.assign(t,{x:n,z:i,yaw:r,y:s,deck:O1,air:!1,vy:0,slide:0,landing:0,distance:0,grind:0,jumpLock:0,stun:0,decision:0,top:0,plan:null,climbs:0}),jc(t)}function jc(t){let e=t.air?new Ai(0,1,0):t.deck.up(t.x,t.z);t.p.set(t.x,t.y,t.z),t.u.copy(e);let n=Math.sin(t.yaw),i=-Math.cos(t.yaw);t.f.set(n,-(e.x*n+e.z*i)/e.y,i).normalize(),t.r.crossVectors(t.f,t.u).normalize()}function sb(t,e,n){let i=t.deck,r=t.y,s=Yc(t.x,t.z,r+(t.air?.015:.56)),o=s.height(t.x,t.z);if(!t.air&&o<r-.58&&(t.air=!0,t.vy=Ot(t.vy,-7,8)),t.air){t.vy-=26*e,t.y+=e*t.vy;for(let a of qc){if(!a.axis||!a.contains(t.x,t.z))continue;let l=a.height(t.x,t.z),c=a.height(t.p.x,t.p.z);l>=t.y&&l>=o&&r>=c-.001&&a.contains(t.p.x,t.p.z)?(s=a,o=l,t.vy=Math.min(t.vy,0)):r<=c-3.36&&l-t.y<3.36&&a.contains(t.p.x,t.p.z)&&(t.y=Math.max(o,l-3.36),t.vy=-Math.abs(t.vy)*.28,t.impact=.18)}t.y<=o+.001&&t.vy<=0&&(t.landing=Ot(-t.vy/26,0,1),t.air=!1,t.vy=0,t.i||n("","land"))}t.air||(t.y=o,t.vy=(o-r)/e,t.deck=s,i!==t.deck&&t.deck.axis&&t.climbs++),t.top=Math.max(t.y,t.top),t.h=t.air?t.y-o:0,t.vh=t.air?t.vy:0}var Qm=(t,e)=>Math.floor(t/7)+64*Math.floor(e/7);function V1(t,e){let n=t.trail;for(;n.length&&(e-n[0].age>Jm||n.length>870);)n.shift();!t.alive&&t.flare&&e-t.deadAt>.43&&(t.flare=null)}function ob(t,e,n){let i=t.trail,r=t.p.clone();r.addScaledVector(t.f,-1.62),r.age=e,r.d=t.distance;let s=i.length<2||i[i.length-2].distanceToSquared(r)>1.21;if(s?i.push(r):i[i.length-1]=r,V1(t,e),i.length<2||!n)return;let o=i[i.length-2];if(s){o.rider=t;for(let a=Math.floor((o.x-5.8)/7);a<=Math.floor((o.x+5.8)/7);a++)for(let l=Math.floor((o.z-5.8)/7);l<=Math.floor((o.z+5.8)/7);l++){let c=a+64*l,u=n.get(c);u||(u=[],n.set(c,u)),u.push(o)}}o.to=r,o.dx=r.x-o.x,o.dz=r.z-o.z,o.inv=1/(o.dx*o.dx+o.dz*o.dz+1e-6)}var ab=t=>Ot(.43+t*.16,.43,1);function H1(t){t.alive=!1,t.shine=null,t.near=!1,t.grind=0}function lb(t,e,n,i,r,s){if(!t.alive)return;let o=e?.trail,a=Math.sin(t.yaw),l=-Math.cos(t.yaw),c=null,u=0;for(let p=s?s.length:o.length-1;p>0;p--){let y=s?s[p-1]:o[p-1],_=s?y.to:o[p];if(s&&(e=y.rider,o=e.trail,!o.length||y.age<o[0].age)||e===t&&t.distance-y.d<5.4||Math.abs(t.x-y.x)>6||Math.abs(t.z-y.z)>6)continue;let v=_.x-y.x,M=_.z-y.z,T=v*v+M*M;if(T<1e-7)continue;let E=Math.sqrt(T);for(let b of[1.32,.66,0,-.66,-1.32]){let A=t.x+b*a-y.x,S=t.z+b*l-y.z,C=Ot((A*v+S*M)/T,0,1),P=A-C*v,D=S-C*M,O=y.y+(_.y-y.y)*C,G=t.y+b*t.f.y,L=o[o.length-1].d-y.d-(_.d-y.d)*C;if(G>O+Km*ab(L)-.06||G+1.86<O+.08)continue;let I=Math.hypot(P,D);I<3.1&&e!==t&&(t.near=!0),I<4.5&&(!t.shine||I<t.shine.d)&&(t.shine={d:I,owner:e,at:new Ai(y.x+v*C,O+1.35,y.z+M*C)});let R=.535-I;if(R<=u)continue;let V=-M/E,B=v/E;V*P+B*D<0&&(V=-V,B=-B),(C===0&&y===o[0]||C===1&&_===o[o.length-1])&&I>.001&&Math.abs(a*V+l*B)>.535&&(V=P/I,B=D/I);let te=-(a*V+l*B);u=R,c={owner:e,y:O,age:y.age+(_.age-y.age)*C,nx:V,nz:B,into:te,x:y.x+v*C,z:y.z+M*C}}}if(!c)return;e=c.owner;let{nx:h,nz:d,into:f,x:m,z:x}=c;if(e.flare={at:new Ai(m,t.y+.68,x),remaining:.44},f>.535&&f*t.speed>7.5){t.strike={...c,owner:e.i},r(t,e);return}let g=Math.max(0,f)*1.09;g>0&&(t.yaw=Math.atan2(a+h*g,-l-d*g),t.turn*=.24,t.speed*=Math.max(.63,Math.sqrt(Math.max(0,1-f*f))*.996)),t.x+=h*(u+.032),t.z+=d*(u+.032),t.grind=.22,t.near=!0,t.spark=new Ai(m,t.y+.68,x),t.cool<=0&&(t.cool=.18,i(t.i?"":w("\u4FA7\u64E6  \xB7  \u6ED1\u79BB","Glanced off"),"graze",t)),jc(t)}function cb(t,e,n){let i=t.x-e.x,r=t.z-e.z;if(Math.abs(t.y-e.y)>1.78||Math.hypot(i,r)>4)return;let s=1.07,o,a;for(let c of[-1.17,0,1.17])for(let u of[-1.17,0,1.17]){let h=i+c*t.f.x-u*e.f.x,d=r+c*t.f.z-u*e.f.z,f=Math.hypot(h,d);f<s&&(s=f,o=f?h/f:1,a=f?d/f:0)}if(s>=1.07)return;let l=Math.max(0,((e.f.x*e.speed-t.f.x*t.speed)*o+(e.f.z*e.speed-t.f.z*t.speed)*a)*.56);for(let[c,u]of[[t,1],[e,-1]]){c.x+=u*o*(1.08-s)*.5,c.z+=u*a*(1.08-s)*.5;let h=c.f.x*c.speed+o*u*l,d=c.f.z*c.speed+a*u*l,f=Math.atan2(h*c.r.x+d*c.r.z,h*c.f.x+d*c.f.z);c.yaw+=Ot(f,-.21,.21),c.speed=Math.max(5,Math.min(c.speed+2,Math.hypot(h,d))),c.cool<=0&&l>2&&(n(c.i?"":w("\u8F66\u8EAB\u78B0\u649E","Collision"),"hit",c),c.cool=.37,c.impact=.22),jc(c)}}function G1(t,e,n,i){for(let r of t.bikes){if(!r.alive){V1(r,t.time);continue}r.near=!1,r.shine=null;for(let o of t.bikes)o.alive&&r.i<o.i&&cb(r,o,n);let s=t.grid.get(Qm(r.x,r.z));s&&lb(r,null,e,n,i,s),r.alive&&(jc(r),ob(r,t.time,t.grid))}}function Qh(t,e,n,i,r){if(t.cool=Math.max(0,t.cool-e),t.flare&&(t.flare.remaining-=e)<=0&&(t.flare=null),t.grind=Math.max(0,t.grind-e),t.landing=Math.max(0,t.landing-e*3),t.impact=Math.max(0,t.impact-2.8*e),t.jumpLock=Math.max(0,t.jumpLock-e),t.braking=!!n.brake,n.jump&&!t.air&&t.jumpLock===0&&t.energy>=.32){t.jumpLock=rb,t.energy-=.32;let l=t.y>=7&&!t.deck.axis&&Yc(t.x+t.f.x*5,t.z+t.f.z*5,t.y+.1).height(t.x+t.f.x*5,t.z+t.f.z*5)<t.y-5;t.vy=l?3.4:15.8,t.takeoff={time:t.clock,x:t.x,y:t.y,z:t.z,dive:l},t.air=!0,t.i||i(l?w("\u98DE\u964D","Dive"):w("\u8DC3\u5347","Jump"),"pad")}t.boost=!t.braking&&n.boost&&t.energy>(t.boost?0:.14),t.energy=Ot(t.energy+e*(t.boost?-.34:.088),0,1);let s=n.steer||0;t.turn=hs(t.turn,s,t.turn*s<0?15:10,e);let o=n.brake?12:t.boost?42:n.gas?33:22;t.speed=hs(t.speed,o,t.braking?5.8:t.boost?3.5:1.75,e),t.yaw+=e*t.turn*(t.air?.62:n.brake?3.1:t.boost?1.52:2.08),t.lean=hs(t.lean,t.turn*(t.air?.29:.81),9,e);let a=e*t.speed*(t.air?1:Math.sqrt(Math.max(.52,1-t.f.y**2)));if(t.x+=Math.sin(t.yaw)*a,t.z-=Math.cos(t.yaw)*a,t.roll+=e*t.speed,t.distance+=e*t.speed,sb(t,e,i),jc(t),Math.max(Math.abs(t.x),Math.abs(t.z))>Ks-.54){r(t);return}if(!t.air&&$m(t.x,t.z,t.y)){r(t,null,w("\u649E\u4E0A\u5761\u9053\u4FA7\u58C1","Hit the ramp"));return}}var W1=()=>{};function Js(t){return{...t,p:t.p.clone(),f:t.f.clone(),u:t.u.clone(),r:t.r.clone(),bank:t.bank?{...t.bank}:null,parts:null,flare:null,simulation:t,shortcut:t.shortcut?{...t.shortcut}:null,climb:t.climb?{...t.climb}:null}}function ed(t,e,n){let i=Js(t),r=e.classic?Qh:cr,s=[];function o(){let x=i.p.clone().set(i.x,i.y,i.z);n&&(x.right=i.r.clone(),x.up=i.u.clone()),s.push(x)}o();let a={...t.intent},l,c;n&&(i.squad=Object.assign([],t.squad),i.squad[i.squad.indexOf(t)]=i,l={...e,me:i,autopilot:!0,bikes:e.bikes.map(x=>x===t?i:x)},t.target?.alive&&(c=ed(t.target,e),i.target={...t.target,p:t.target.p.clone()},l.bikes[i.target.i]=i.target),i.plan=null,i.decision=0);let u=t.task?.active&&t.task.goal,h=u&&!t.task.drive&&["shadow","overtake","squeeze","cover","backstop","wait","pincerLeft","pincerRight"].includes(t.task.phase),d=()=>{i.alive=!1},f=n&&t.huntOrder&&t.intent&&e.mode===1&&!e.replay&&!e.originalHunters,m=1/60;for(let x=0;x<120&&i.alive;x++){if(i.clock=e.time+x*m,n&&(x%12===0||f&&x===4)){if(l.time=i.clock,c){let g=c[Math.min(x/2,c.length-1)],p=l.bikes[t.target.i];p.p.copy(g),p.x=g.x,p.y=g.y,p.z=g.z,h&&(i.task={...t.task,goal:[u[0]+g.x-t.target.x,u[1]+g.z-t.target.z]})}a=f&&!x?{...t.intent,jump:!1}:{...n(i,l)}}else if(x>0&&(a.jump=!1),x%12===10&&(a.brake=!1),!n&&x>=21&&!i.bank&&(a.steer=0,u)){let g=u[0]-i.x,p=u[1]-i.z,y=g*Math.sin(i.yaw)-p*Math.cos(i.yaw);y>4&&(a.steer=$(1.94*Math.atan2(g*Math.cos(i.yaw)+p*Math.sin(i.yaw),y)-i.turn*.16,-1,1))}if(r(i,m,a,W1,d),!e.classic&&i.alive){let g=e.grid.get(mi(i.x,i.z));g&&Nc(i,null,m,W1,d,g.filter(p=>i.clock-p.age<=kt))}i.alive&&x%2===1&&o()}return s}var ub=()=>{},X1=1/30,j1=18,td=27,Z1=(t,e)=>(t.x-e.x)**2+(t.z-e.z)**2<72**2;function K1(t,e,n,i){let r=Js(e),s={...n},o=[];for(let a=0;a<=i;a++){if(a>0){if(r.clock=t.time+a*X1,a>5&&(s.brake=!1),a>11&&!s.bend&&(s.steer=0),cr(r,X1,s,ub,()=>{r.alive=!1}),!r.alive)break;s.jump=!1}o.push({x:r.x,y:r.y,z:r.z,fx:r.x+1.35*r.f.x,fz:r.z+1.35*r.f.z,tx:r.x-1.62*r.f.x,tz:r.z-1.62*r.f.z,ty:r.y-1.62*r.f.y})}return o}function q1(t,e){return t.y-e.ty>=ht||e.ty-t.y>=1.85?1/0:(t.fx-e.tx)**2+(t.fz-e.tz)**2}function Y1(t,e,n){let i=0,r=n?td:j1;for(let s=1;s<=r&&s<t.length&&s<e.length;s++){let o=t[s],a=e[s];if(Math.abs(o.y-a.y)<1.9){let l=(o.x-a.x)**2+(o.z-a.z)**2;if(l<2.65**2)return(n?150:80)-s;n&&s>=6&&l<5**2&&(i=28)}for(let l=0;l<s;l++){let c=Math.min(q1(o,e[l]),q1(a,t[l]));if(c<1.52**2)return(n?190:120)-s;n&&s>=6&&c<3**2&&(i=28)}}return i}function fb(t,e,n,i){let{bike:r,input:s}=e;if(e.manual||r.air||r.bank||s.jump||r.escapeUntil>t.time||r.deck.axis||r.deck.road)return[];let o=t.bikes.filter(u=>u.alive&&u.team!==r.team&&Z1(r,u)),a=[],l=(u,h)=>{let d=n(r,t,u,o,null,11);if(!d||d.at!==1/0||d.cost>10)return;let f=K1(t,r,u,i);f.length<=i||a.push({input:u,path:f,cost:h+d.cost*.6+(r.task?.drive?4:0)})},c=i===td?[-1,-.5,-.24,0,.24,.5,1]:[-1,0,1];for(let u of c){let h=6+Math.abs(u-(s.steer||0))*3;u!==s.steer&&l({gas:!0,steer:u,boost:s.boost,brake:s.brake},h),(!s.boost||i===td)&&!s.brake&&r.speed>32&&!(r.releaseUntil>t.time)&&l({gas:!0,steer:u,brake:!0},h+3)}return r.jumpLock<=0&&r.energy>=.36&&!s.boost&&!s.brake&&l({gas:!0,steer:s.steer,jump:!0},21),a}function hb(t,e,n){let i=[],r=new Set,s=e.some(f=>f.manual)?td:j1,o=0,a=e.map(()=>[]);function l(f){var g;let{bike:m,input:x}=e[f];return(g=a[f])[0]??(g[0]={input:x,path:K1(t,m,x,s),cost:0})}for(let f=1;f<e.length;f++)for(let m=0;m<f;m++){let x=e[f].manual||e[m].manual;if(x?We(e[f].bike,e[m].bike)>112:!Z1(e[f].bike,e[m].bike))continue;let g=Y1(l(f).path,l(m).path,x);i.push({i:f,j:m,player:x}),g&&(r.add(f),r.add(m),o+=g)}if(!o)return;for(let f of r)a[f].push(...fb(t,e[f],n,s));let c=e.map(()=>[]);for(let{i:f,j:m,player:x}of i){let g=a[f].map(p=>a[m].map(y=>Y1(p.path,y.path,x)));c[f].push({j:m,table:g})}let u=[],h;function d(f,m){if(!(m>=o)){if(f===e.length){o=m,h=u.slice();return}for(let x=0;x<Math.max(1,a[f].length);x++){u[f]=x;let g=a[f][x]?.cost||0;for(let{j:p,table:y}of c[f])g+=y[x][u[p]];d(f+1,m+g)}}}d(0,0),h?.forEach((f,m)=>{if(!f)return;let x=e[m],g=x.bike;x.input=g.plan=a[m][f].input,x.yielding=!0,g.mistake=null,g.counter=null,g.decision=g.yieldUntil=t.time+.099,g.task&&(g.task.mate=null)})}function db(t,e){let n=[];for(let s of e){let o=s.bike;if(!(e.length<3||s.manual||o.bank||o.shortcut||o.perchAt>t.time||o.climbAfter>t.time)&&!(o.task?.active&&!o.deck.axis)){if(o.deck.axis||o.air||o.y>24){o.levelOrder&&n.push({b:o,cost:-500-o.y,m:o.rampOrder});continue}for(let a of t.layout?.mouths??Hs){if(!a.up||Math.abs(a.y-o.y)>1)continue;let l=a.x-o.x,c=a.z-o.z,u=Math.hypot(l,c),h=a.fx*o.f.x+a.fz*o.f.z,d=u+Math.hypot(a.x-o.target.x,a.z-o.target.z)*.36+(1-h)*46+Math.max(0,-l*a.fx-c*a.fz)*.8-o.y*6-(a===o.rampOrder?95:0)-(o.levelOrder===2?50:0);n.push({b:o,cost:d,m:a})}}}n.sort((s,o)=>s.cost-o.cost);let i=new Set;for(let{bike:s}of e)s.levelOrder=e.length>=3?0:null,s.rampOrder=null;let r=2;for(let{b:s,m:o}of n)if(!(s.levelOrder||o&&i.has(o))&&(s.levelOrder=Math.min(r--,t.layout?.top??2),s.rampOrder=o,o&&i.add(o),r<=4-e.length))break}function pb(t){if(t.length===1)return t[0].role==="duel"?w("\u6B8B\u5C40\u5BF9\u51B3","Duel"):t[0].role==="attack"?w("\u4E3B\u52A8\u622A\u51FB","Intercept"):w("\u5355\u8F66\u5E94\u6218","Solo");let e=t.find(i=>i.role==="relief");if(e)return e.bike.task.phase==="screen"?w("\u62C6\u89E3\u5939\u51FB","Break pincer"):w("\u63A9\u62A4\u7A81\u56F4","Cover escape");if(t.some(i=>i.role==="ambush"))return w("\u524D\u4F0F\u540E\u8FFD","Chase and ambush");if(t.some(i=>i.role==="runner"))return w("\u7ED5\u8DEF\u622A\u51FB","Flank");let n=new Map;for(let{target:i}of t)n.set(i,(n.get(i)||0)+1);return n.size===1?["","",w("\u53CC\u8F66\u5939\u51FB","Pincer"),w("\u4E09\u8F66\u5C01\u9501","Triple block"),w("\u5168\u961F\u5408\u56F4","Encircle")][t.length]:[...n.values()].sort((i,r)=>r-i).join("\uFF0B")+w(" \u5206\u9632"," split")}var nd=class{approach(e,n){if(e.length<2)return 0;let i=e.slice().sort((s,o)=>We(s,n)-We(o,n)).slice(0,2),r=0;for(let s of i){let o=n.x-s.x,a=n.z-s.z;r+=6*(1-(s.f.x*o+s.f.z*a)/Math.max(1,Math.hypot(o,a)))}return r-(n.jumpLock>1.5?8:0)}coordinate(e,n,i,r,s){s(e,n,i,r);let o=i.map(a=>({bike:a,target:a.target,role:a.role,manual:a===e.me&&!e.autopilot}));db(e,o),this.plan={time:e.time,focus:n.target,orders:o,tactic:pb(o),pending:!0}}drive(e,n,i,r){if(!this.plan)return;let{orders:s,pending:o}=this.plan,a=o;for(let l of s){let c=l.bike;if(c.clock=e.time,l.manual&&!o){let u=this.lastInput;a=n.steer!==u.steer||n.brake!==u.brake||n.boost!==u.boost||n.jump!==u.jump||n.gas!==u.gas}l.manual&&a&&(this.lastInput={...n}),l.input=l.manual?n:i(c,e)}a&&s.length>1&&hb(e,s,r),this.plan.pending=!1;for(let l of s)l.bike.intent=l.input}};var{abs:Rn,sign:ml,min:t0,max:J1,hypot:ey,sin:$1,cos:Q1,atan2:mb}=Math,gb=(t,e)=>t.f.x*e.dz-t.f.z*e.dx,ds=(t,e)=>ey(t.x-e.x,t.z-e.z),Zc=(t,e)=>t.f.x*(e.x-t.x)+t.f.z*(e.z-t.z);function id(t){if(t.bank||t.y<-.1||t.y>6||t.deck.road)return null;let e=He(t.x,t.z);if(e<15||e>119)return null;let n=un(t.x,t.z),i=vt(n),r=gb(t,i);return Rn(r)<.77?null:{s:n,d:e,p:i,dir:ml(r)}}function gl(t,e,n){let i=2*It+Gs*(1-n/qt),r=t.s-t.p.q*Gn,s=t.p.q*i+t0(2*It,r)+J1(0,r-2*It)*(1-n/qt),o=br(s+e*t.dir,4*i),a=o%i,l=Math.floor(o/i)*Gn+t0(a,2*It)+J1(0,a-2*It)/(1-n/qt),c=vt(l);return{x:c.x+c.dx*n,z:c.z+c.dz*n}}var n0=(t,e,n=0,i=0)=>t.point(e===1?n:Fo-n,i),ty=(t,e)=>e.dir===1?e.road.s(t.x,t.z):Fo-e.road.s(t.x,t.z);function ny(t,e,n,i){let r=e.runner;if(r?.alive&&r.shortcut){let u=r.shortcut;if(ty(r,u)>=0||u.enemy.alive&&id(u.enemy))return;r.shortcut=null}if(e.runner=null,n.length<2||!i||!t.district)return;let s=id(i);if(!s||s.p.bend||s.d>95||!n.some(u=>u!==r&&ds(u,i)<110&&u.f.dot(i.f)>.68))return;let a=1/0,l=null,c;for(let u of Uv)for(let h of[-1,1]){let d=n0(u,h),f=n0(u,-h),m=Zc(i,d);if(m>175||m<-208||ds(i,d)>231)continue;let x=h===1?u.sx:0,g=h===1?0:u.sz;if(x*i.f.x+g*i.f.z<.87)continue;let y=(2*(It-Fv)+Math.PI*.5*(qt-s.d)+m)/$(i.speed,38,53);for(let _ of n){if(!_.i&&!t.autopilot||_.air||_.bank||_.deck.road||t.time<_.noCutUntil)continue;let v=He(_.x,_.z),M=Zc(_,d);if(v<52||v>104||M<36||M>200||_.f.dot(i.f)<.84)continue;let T=ds(_,d);if(T>218||T-M>28)continue;let E=0;for(let S of t.bikes){if(!S.alive||S===_||ds(_,S)>52)continue;let C=He(S.x,S.z);C>v+1&&C<101&&Zc(_,S)>-7&&E++}let b=y-(T+Fo+38)/$(_.speed,41,52);if(b<.45||E>1)continue;let A=E*48+(100-v)*1.6+Rn(b-2.7)*6-(_.elite?5:0);A<a&&(a=A,l=_,c={road:u,dir:h,enemy:i,issued:t.time,gain:b,exit:f,offset:$((v-84)*.45,-8,8)*h})}}l&&(e.runner=l,l.shortcut=c,l.plan=null,l.counter=null)}function Vo(t,e,n=!1,i=!1){let r=e.x-t.x,s=e.z-t.z,o=mb(r*Q1(t.yaw)+s*$1(t.yaw),r*$1(t.yaw)-s*Q1(t.yaw));return{steer:$(o*1.98-t.turn*.16,-1,1),gas:!i,boost:n&&Rn(o)<.45}}function e0(t,e){t.shortcut=null,t.noCutUntil=e.time+3,t.squad.runner===t&&(t.squad.runner=null)}function xb(t,e){let n=t.shortcut;if(!n)return null;let i=ty(t,n),r=n.road.w(t.x,t.z);if(t.bank||t.y<-.01||e.time-n.issued>21||!n.arrived&&i>20&&i<Fo-10&&Rn(r)>Qn+5)return e0(t,e),null;if(!n.arrived&&i<Fo-1){let l=i<-46?-24:i<-19?4:i+41;return Vo(t,n0(n.road,n.dir,l,n.offset),i>16&&i<Fo-95&&n.gain<2&&(t.boost||t.energy>.54))}n.arrived=!0;let s=1/0,o=null,a;for(let l of e.bikes){if(!l.alive||l.team===t.team||l.bank||l.deck.road||l.y>5||t.squad.commander&&l!==t.target)continue;let c=id(l);if(!c)continue;let u=n.dir===1?-l.f.z*n.road.sz:-l.f.x*n.road.sx,h=ds(t,l);if(u<.43||h>350||Zc(l,t)<-25)continue;let d=t.squad.some(m=>m.alive&&m!==t&&ds(m,l)<58&&m.f.dot(l.f)>.6),f=h-(d?80:0)-(n.enemy===l?28:0)-(t.squad.target===l?22:0);f<s&&(s=f,o=l,a=c)}if(o){n.enemy=o;let l=ds(t,o);if(l<49){let u=ml(He(t.x,t.z)-a.d)||1,h=gl(a,$(l*.52+5,9,26),$(a.d-u*13,23,95));return e0(t,e),t.intercept=o,t.interceptPoint=h,t.interceptUntil=e.time+t0(.77,l/45),Vo(t,h,!0)}let c=$(a.d+15,31,96);return Vo(t,gl(a,$(l*.52+12,14,145),c))}return e0(t,e),null}function iy(t,e){if(!e.district)return null;if(t.shortcut){let x=xb(t,e);if(x)return x}if(t.bank||t.air)return null;if(t.deck.road){let x=t.deck.road,g=ml(t.f.x*x.dx+t.f.z*x.dz)||1,p=x.s(t.x,t.z);return Vo(t,x.point(p+43*g,$(x.w(t.x,t.z),-10,10)),t.boost||t.energy>.65)}if(t.role==="duel"||t.role==="attack")return null;let n=id(t);if(!n)return null;if(t.interceptUntil>e.time&&t.intercept?.alive&&(!t.squad.commander||t.intercept===t.target))return Vo(t,t.interceptPoint,!0);let i=null,r=1/0,s=0,o=0,a=0,{d:l,dir:c,p:u}=n;for(let x of e.bikes){if(!x.alive||t===x||x.bank||Rn(x.y-t.y)>4)continue;let g=x.x-t.x,p=x.z-t.z;if(ey(g,p)>155||x.f.dot(t.f)<.56||(a++,x.team===t.team||t.squad.commander&&x!==t.target))continue;let _=(g*u.dz-p*u.dx)*c,v=He(x.x,x.z)-l,M=Rn(_-5)*.51+Rn(v)-(x===t.target?6:0);M<r&&(r=M,i=x,s=_,o=v)}if(!i&&!(a&&t.squad.runner?.alive))return t.paceStart=null,null;if(t.distance<t.attackThrough)return null;(t.paceStart==null||t.distance-t.lastAlong>130)&&(t.paceStart=t.distance),t.lastAlong=t.distance;let h=$(195+a*173+80*t.style,210,1370);if(t.distance-t.paceStart>h&&!u.bend&&!t.squad.runner?.alive)return t.paceStart=null,t.attackThrough=t.distance+$(760-52*a,320,680),null;let d=$(l,29,84),f=!1,m=!1;if(i){let x=Rn(s)<24&&Rn(o)<26,g=t.squad.some(v=>v!==t&&v.alive&&Rn(v.y-t.y)<3&&ds(v,i)<37&&v.f.dot(t.f)>.81&&(He(v.x,v.z)-He(i.x,i.z))*o>0),p=g?3.35:5.25,y=ml(o||t.style)*(Rn(o)-p);if(d=$(l+$(y,-3.3,3.3),29,84),f=s>13&&(Rn(o)>3||s>39),x&&Rn(o)<2.9&&(d=$(l-ml(o||1)*4.5,26,86)),x&&i.boost&&s>0&&(f=!0),t.role==="evade"&&Rn(o)<7&&s>-12&&(f=!0),s<-6&&s>-19&&Rn(o)<11&&Rn(o)>2.7&&(g||t.elite||t.role==="cross")&&!u.bend&&!t.squad.some(M=>M!==t&&M.alive&&ds(M,t)<28&&Zc(t,M)<6&&(He(M.x,M.z)-l)*o>0&&Rn(He(M.x,M.z)-l)<Rn(o)+3)){let M=gl(n,19,$(l+o+ml(o)*5,22,88));return Vo(t,M,!0)}s<-28&&i.speed<39&&l>36&&(m=!0)}return Vo(t,gl(n,u.bend?29:38,d),f,m)}var sd=()=>{};function od(t){t.alive=!1}function ry(t,e,n,i){let r=Js(t),s=1/60;for(let o=0;o<i;o++){if(o===9&&n.brake&&(n={...n,brake:!1}),n.hook&&o===Math.ceil(n.hook*60)&&(n={steer:-n.steer,gas:!0,brake:!0}),cr(r,s,n,sd,od),!r.alive)return o;let a=e.grid.get(mi(r.x,r.z));if(a&&Nc(r,null,s,sd,od,a,!0),!r.alive)return o}return 1/0}function si(t,e,n,i,r,s=!1){let o=Js(t);o.wallStart=new Q,o.previewTime=e.time-1/120;for(let a=0;a<i;a++){let l=s||a<10?2:1,c=1/(l*60);!s&&a===9&&n.brake&&(n={...n,brake:!1});for(let u=0;u<l;u++)if(o.previewTime+=c,o.wallStart.copy(o.p).addScaledVector(o.u,.85),cr(o,c,n,sd,od),!o.alive||(Uc(o,e,c,sd,od),!o.alive))return a;r&&a%3===2&&r(o)}return 1/0}function sy(t,e,n,i,r){if(t.bank||t.lookAgain>e.time&&!n.jump&&!n.hook)return n;t.lookAgain=e.time+.064;let s=n.jump?t.apex?90:68:t.air?47:35,o=ry(t,e,n,s);if(o===1/0||o>31&&!n.jump)return n;let a=t.apex?Math.min(o,50):o,l=n,c=!t.air&&t.jumpLock<=0&&t.energy>=.32,u=[n.steer,0,-1,1,-.53,.53];for(let h=0;h<u.length;h++){let d=u[h];if(!(h&&Object.is(d,n.steer))){for(let f=0;f<4;f++){if(f===2&&!c||f===3&&!fn(t)||f===1&&t.brakeTime>.15)continue;let m={steer:d,gas:!0,brake:f===1,jump:f===2,boost:f===3},x=r(t,e,m,i);if(x.at<.15&&o>14)continue;let g=m.jump?t.apex?90:64:38,p=v=>v-Math.min(11,x.cost*.18)-Math.abs(n.steer-d)*2-(m.jump?4:0)-(m.brake?1:0);if(a<=53&&p(t.apex?54:Math.max(54,g-1))<=a)continue;let y=ry(t,e,m,g),_=p(y===1/0?54:t.apex?Math.min(y,50):y);if(_>a&&(a=_,l=m),_>53)break}if(a>53)break}}return l!==n&&(t.counter=null,t.escapeUntil=e.time+.098,t.escapes=(t.escapes||0)+1),l}function ad(t,e,n,i,r,s){for(let o of ll(t,e,n))if(!(o.solid===!1||Math.max(o.h,o.end)<=i+.57||Math.min(o.h,o.end)-1.15>=i+3)&&(rd(o,e,n,i)||rd(o,e+r*1.7,n+s*1.7,i)||rd(o,e-s*1.2,n+r*1.2,i)||rd(o,e+s*1.2,n-r*1.2,i)))return!0;return!1}function rd(t,e,n,i){if(!t.contains(e,n))return!1;let r=t.height(e,n);return r>i+.57&&r-1.15<i+3}var{abs:Ho,sin:ps,cos:$s,hypot:vb,min:yb,max:oy,sign:i0,atan2:_b}=Math;function ld(t,e,n,i,r){if(t.bank){let u=vt(t.bank.s+(t.speed*e+r)*t.bank.dir),h=$(12+i*t.bank.dir,10,26);return[u.x+h*u.dx,u.z+h*u.dz]}let s=yb(e,.83),o=n*s*.5,a=t.speed*s*(Ho(o)<.001?1:ps(o)/o),l=t.yaw+2*o,c=t.speed*(e-s)+r;return[t.x+a*ps(t.yaw+o)+c*ps(l)+i*$s(l),t.z-a*$s(t.yaw+o)-c*$s(l)+i*ps(l)]}function r0(t,e,n,i,r,s){let o=n.time,a=o-(t.attackSince??n.duelSince??0),l=fn(t),c=$s(e.yaw-t.yaw),u=Ho(r),h=e.jumpLock>1.25,d=i0(r)||(t.style>0?1:-1),f=Ho(t.y-e.y)<4;t.curve=.53*(t.curve||0)+.47*e.turn*Kt(e.speed,e.air,e.brakeTime);let m=Ho(t.curve)>.32?t.curve*.84:0;if(t.push&&c>.55&&Ho(i)<44&&u<28&&!t.air){let A=-i0(t.x*$s(t.yaw)+t.z*ps(t.yaw)),S=He(t.x,t.z)<61;if(!t.gambit||t.gambit.recover<o){let C=S?A:i<0?d:-d;t.gambit={goal:ld(e,0,m,C*54,i-12),slow:!0,until:o+.86,recover:o+1.9}}if(o<t.gambit.until)return t.gambit}if(t.slash?.until>o&&f)return t.slash;if(f&&c>.42&&i>4&&i<30&&u<19&&!t.air){let A=ld(e,0,m,-d*18,i-4);return t.slash={goal:A,slow:i>7||u<9,until:o+.43},t.slash}if(f&&i>4.8&&i<29&&u<17&&c>-.35&&(c>.64||r*ps(t.yaw-e.yaw)<0)&&!t.air){let A=$(u/32+.14,.22,.59),S=ld(e,A,m,-d*13,6);return t.slash={goal:S,boost:l&&i<14,until:o+A*.88},t.slash}let x=i<3&&c>.42,g=x&&u<21,p=x?d*(h?4.8:7.3):0;x&&m&&u>8&&(p=i0(m)*5.5),c<-.6&&u<18&&(p=d*(3.4+1.25*t.style));let y=g||s>45&&c>-.35||h&&s<67,_=l&&y,v=oy(32,(_?57:45)*.76+t.speed*.24),M=(h?5:9)+t.style*2,T,E=1/0;for(let A=1;A<=16;A++){let S=A*.125,C=ld(e,S,m,p,M),P=C[0]-t.x,D=C[1]-t.z,O=Ho(_b(P*$s(t.yaw)+D*ps(t.yaw),P*ps(t.yaw)-D*$s(t.yaw))),G=vb(P,D)/v+.14*O*O,L=Ho(G-S)+.105*S+oy(0,9-He(C[0],C[1]))*.053;L<E&&(E=L,T=C)}if(s>54){let A=xt-(a>9?44:27);if(T=T.map(S=>$(S,-A,A)),a>8&&!g){let S=(Math.floor(a/4+t.style)%2?1:-1)*12;T[0]+=$s(e.yaw)*S,T[1]+=ps(e.yaw)*S}}let b=f&&i>3&&i<18&&u>7&&u<21&&c>.7&&t.speed>e.speed+6;return{goal:T,boost:_,slow:b}}var{abs:Me,sin:Go,cos:Wo,hypot:hr,min:oi,max:hn,sign:fr,atan2:Mb}=Math,wb=(t,e,n)=>Mb((e-t.x)*Wo(t.yaw)+(n-t.z)*Go(t.yaw),(e-t.x)*Go(t.yaw)-(n-t.z)*Wo(t.yaw));function s0(t){if(t.air)return null;for(let e of t.layout?.mouths??Hs){if(!e.up||Me(e.y-t.y)>1)continue;let n=e.x-t.x,i=e.z-t.z,r=n*e.fx+i*e.fz,s=Me(n*e.fz-i*e.fx);if(r>-2&&r<70&&s<12&&t.f.x*e.fx+t.f.z*e.fz>.88)return e}return null}var ay=[0,1,2,1,2,1,0,2,1,0,1,2];function ly(t,e){let n=t.deck;if(n.road||n.h<(t.layout?.base??0)+1)return null;let i=1/0,r=null;for(let[s,o]of[[n.x0-16,e.z],[n.x1+16,e.z],[e.x,n.z0-16],[e.x,n.z1+16],...(t.layout??ti.get(1)).drops]){if(nn(t,s,o,t.y+.1).height(s,o)>t.y-4)continue;let a=hr(s-t.x,o-t.z)+hr(s-e.x,o-e.z)*.7;a<i&&(i=a,r=[s,o])}return r}function fy(t,e){t.climb=null,t.climbAfter=e.time+kt,t.perchAt=e.time+12}function Sb(t,e,n){if(n.time<t.climbAfter)return null;let i=t.climb;if(i&&(Me(i.m.y-t.y)>1||n.time-i.seen>1.6)&&(i=t.climb=null),!i){let d=1/0,f=null;for(let g of t.layout?.mouths??Hs){if(!g.up||Me(g.y-t.y)>1)continue;let p=hr(g.x-t.x,g.z-t.z)+hr(g.x-e.x,g.z-e.z)*.6;p<d&&(d=p,f=g)}if(t.rampOrder&&Me(t.rampOrder.y-t.y)<1&&(f=t.rampOrder),!f)return null;let m=$(t.f.x*f.fx+t.f.z*f.fz,0,1),x=45+55*(1-m);i=t.climb={m:f,x:$(f.x-f.fx*x,-440,440),z:$(f.z-f.fz*x,-440,440),best:1/0,lined:!1}}i.seen=n.time;let r=i.m,s=r.x-t.x,o=r.z-t.z,a=s*r.fx+o*r.fz,l=Me(s*r.fz-o*r.fx),c=hr(i.x-t.x,i.z-t.z),u=t.speed/Kt(t.speed,!1,0);!i.lined&&a>15&&(c<hn(22,u+5)||l<10&&t.f.x*r.fx+t.f.z*r.fz>.5)&&(i.lined=!0,i.best=1/0);let h=i.lined?hr(s,o):c;return h<i.best-5&&(i.best=h,i.progressAt=n.time),n.time-i.progressAt>1.8||i.lined&&a<-4?(fy(t,n),null):i.lined?[r.x+r.fx*60,r.z+r.fz*60]:[i.x,i.z]}function Tb(t,e){if(!t.district||t.bank||t.air||t.deck.axis||!t.target?.alive)return!1;if(t.task?.active||We(t,t.target)<85)return t.regroupUntil=0,!1;if(e.time<t.regroupUntil)return!0;if(e.time<t.nextLoopCheck||t.trail.length<2)return!1;t.nextLoopCheck=e.time+.25;let n=t.trail.find(i=>e.time-i.age<=4.5);return!n||t.distance-n.d<145||Me(n.y-t.y)>5||hr(n.x-t.x,n.z-t.z)>(t.distance-n.d)*.24||e.bikes.some(i=>i.alive&&t.team!==i.team&&We(t,i)<55)?!1:(fy(t,e),t.regroupUntil=e.time+2.8,t.counter=t.cut=null,!0)}function hy(t){return t.district?!t.air&&(!!t.deck.axis&&t.f.y>0||!!s0(t)):t.air?!1:t.deck.axis?t.f.y>0:t.y>2?!1:Me(t.x)>135&&Me(Me(t.z)-43)<15&&t.x*t.f.x<-85||Me(t.z)>138&&Me(t.x)<18&&t.z*t.f.z<-85}var Ab={cover:"guide",guide:"ignore",ignore:"cover"};function dy(t){let e=t.me,n=e.squad;if(!(t.broadcast||t.replay||t.mode!==0||!t.district||t.over||!e.alive||!n.some(i=>i!==e&&i.alive))){t.squadMode=Ab[t.squadMode],n.target=n.runner=null;for(let i of n)i.decision=i.yieldUntil=0,i.mistake=i.counter=i.cut=i.shortcut=i.task=null,i.target=i.role=i.climb=null;return o0(t,n),tl[t.squadMode]}}function Eb(t,e,n){let i=t.me,r,s,o;if(t.squadMode==="guide"){let a=1/0;for(let u of e){let h=u.target,d=We(i,h)+We(u,h)*.6-(h===i.target?45:0);d<a&&(a=d,r=h)}o=e.filter(u=>u.target===r);let l=o.some(u=>u.role==="left"),c=o.some(u=>u.role==="right");l&&c?s="cross":l||c?s=l?"right":"left":s=et(r,o[0])>0?"left":"right"}else t.autopilot&&(r=n.reduce((a,l)=>We(i,a)<We(i,l)?a:l),s="hunt");(i.target!==r||i.role!==s)&&(i.decision=0,i.cut=i.counter=i.task=null),i.target=r,i.role=s,i.levelOrder=i.rampOrder=null,o&&!t.autopilot&&!t.mapPilot&&!t.broadcast&&!t.replay&&!t.archived&&(t.guide=z1(t,o,wn),i.role=t.guide.phase==="cut"?"cross":t.guide.flank<0?"left":"right")}function o0(t,e){let n=t.bikes.filter(i=>i.alive);for(let i of t.squads){if(e&&e!==i)continue;let r=i.filter(o=>o.alive),s=n.filter(o=>o.team!==i[0].team);if(t.guide&&i===t.me.squad&&(t.squadMode!=="guide"||t.autopilot||t.mapPilot||!t.me.alive||r.length<2||!s.length)&&(t.guide=null),!r.length||!s.length){i.commander&&(i.commander.plan=null);continue}if(t.district&&t.mode===0){i.commander??(i.commander=new nd);let o=i===t.me.squad&&t.me.alive&&r.length>1&&t.squadMode!=="cover",a=o?r.filter(l=>l!==t.me):r;if(i.commander.coordinate(t,i,a,s,cy),o&&(Eb(t,a,s),t.squadMode==="guide")){let l=t.me;i.commander.plan.orders.unshift({bike:l,target:l.target,role:l.role,manual:!t.autopilot})}}else cy(t,i,r,s)}}function py(t,e,n){e.commander?.drive(t,n,xl,wn);let i=t.me;e===i.squad&&i.alive&&t.squadMode==="ignore"&&e.some(r=>r!==i&&r.alive)&&(i.clock=t.time,i.intent=n??xl(i,t))}var Wi=t=>t.role==="attack"||t.role==="duel";function bb(t,e,n,i){let r=i.length===1;r&&(t.duelSince??(t.duelSince=t.time));let s=r?"duel":"attack",o,a=1/0;for(let l of i){let c=We(n,l),u=c+(qe(n,l)<-8?12:0)-(l.jumpLock>1.5&&c<60?8:0)-(n.role===s&&l===n.target?14:0);u<a&&(a=u,o=l)}(n.role!==s||n.target!==o)&&(n.plan=n.gambit=n.slash=n.counter=n.cut=n.climb=n.paceRival=null,n.decision=n.yieldUntil=n.regroupUntil=n.escapeUntil=n.curve=0,n.attackSince=t.time,n.push=!1),n.task=n.shortcut=n.levelOrder=n.rampOrder=e.runner=null,n.role=s,n.target=e.target=o}function cy(t,e,n,i){if(n.length===1&&!e.some(l=>l.alive&&l!==n[0])){bb(t,e,n[0],i);return}let r=n.some(l=>l.task?.trap&&l.target===e.target);if(!e.target?.alive||!r&&t.time>=e.replan){let l=1/0;for(let c of i){let u=n.map(d=>We(d,c)).sort((d,f)=>d-f),h=u[0]+(u[1]||0)*.62+i.filter(d=>d!==c&&d.team===c.team&&We(d,c)<24).length*8;e.commander&&(h+=e.commander.approach(n,c)),c===e.target&&(h-=22),h<l&&(l=h,e.target=c)}e.replan=t.time+.85}let s=e.target;ny(t,e,n,s);let o=n.filter(l=>!l.shortcut);if(b1(t,e,o,i,Kc)){Zh(t,o,wn),e.runner&&(e.runner.role="runner",e.runner.task=null,e.runner.target=s);return}for(let l of n)(l.task||l.target!==s)&&(l.decision=0,l.task=null,l.counter=null,l.cut=null),l.target=s,l.previous=l.role,l.role=l.shortcut?"runner":"hunt";function a(l,c){let u=1/0,h;for(let d of o){let f=c(d)-(d.previous===l?23:0);f<u&&(u=f,h=d)}return h&&(h.role=l,o.splice(o.indexOf(h),1)),h}if(n.length>1){let l=a("drop",c=>c.y>s.y+6||hy(c)||c.air&&c.takeoff?.dive?We(c,s)-c.y*4:1/0);if(o.length>=2){let c,u=1/0,h=(d,f)=>Me(qe(s,d)-8)*.88+Me(et(s,d)-f*10)+hn(0,-f*et(s,d))*.85+(d.previous===(f<0?"left":"right")?-24:0);for(let d of o)for(let f of o)if(d!==f){let m=h(d,-1)+h(f,1);m<u&&(u=m,c=[d,f])}c[0].role="left",c[1].role="right",o=o.filter(d=>!c.includes(d))}o.length&&a("cross",c=>Me(qe(s,c)-38)+Me(et(s,c)))}for(let l of n){if(l.role==="hunt"&&n.length===1&&i.length>1){let c=i.reduce((u,h)=>We(u,l)<We(h,l)?u:h);i.some(u=>u.team===c.team&&u!==c&&u.alive)&&(l.role="evade"),l.target=c}l.role!==l.previous&&(l.decision=0)}}function Kc(t,e,n,i,r){let s=t.grid.get(mi(n,i));if(!s)return 1/0;let o=1/0;for(let a=0;a<s.length;a++){let l=s[a];if(t.time-l.age>kt||(l.rider===e||l.rider===e.simulation)&&e.distance-l.d<4)continue;let c=n-l.x,u=i-l.z,h=$((c*l.dx+u*l.dz)*l.inv,0,1),d=r-l.y-(l.to.y-l.y)*h,f=l.normal||l.to.normal;if(f){let m=c-h*l.dx,x=u-h*l.dz,g=d+.95,p=$(m*f.x+g*f.y+x*f.z,0,ht);o=oi(o,(m-f.x*p)**2+(x-f.z*p)**2+(g-f.y*p)**2);continue}d>ht||d<-1.84||(o=oi(o,(c-h*l.dx)**2+(u-h*l.dz)**2))}return o}function cd(t,e,n){let i=hn(24,e.speed),r=qe(e,t),s=et(e,t),o=fr(s)||1,a=$((Me(s)-2)/hn(26,t.speed),.1,3);for(let c=0;c<4;c++){let u=$(i*a+n-r,-70,70);a=$(hr(u,s)/hn(29,t.speed),.12,3.8)}let l=i*a+n;return Mn(e,l,-o*$(10-Me(s)*.35,0,9))}function Cb(t,e){let n=t.target||e.me,i=We(t,n),r=qe(n,t),s=et(n,t),o=!1,a=!1,l=!1,c=!1,u,h=t.task?.active&&t.task.phase==="dropCut";if(h)u=t.task.goal,c=!!t.task.jump&&!t.air,o=t.task.boost,l=t.task.coast,a=t.task.slow;else if(t.elite&&t.role==="evade")u=Mn(t,38,0);else if(t.role==="evade"){let g=1/0,p=1/0,y=1/0;for(let _ of e.bikes)if(_.alive&&_.team!==t.team&&Me(_.y-t.y)<4){let v=qe(t,_),M=et(t,_);if(v+hn(0,_.speed-t.speed)*.45<-4||v>25)continue;M<0?g=oi(g,Me(M)):p=oi(p,M),v>0&&Me(M)<4&&(y=oi(y,v))}(g<12&&p<12||oi(g,p)<5.2&&y<21)&&(t.runUntil=e.time+1.25),o=t.runUntil>e.time,y<8&&oi(g,p)<3&&(o=!1),u=Mn(t,38,0),He(...u)<ct+4&&(u=[0,0])}else if(t.air&&t.takeoff?.dive&&t.y>(t.layout?.base??0)+1.8){let g=Math.min(t.takeoff.y-2,n.air?Math.max(3.35,n.y):4.15),p=(t.vy+Math.sqrt(Math.max(0,t.vy**2+52*(t.y-g))))/26,y=Me(s)/Math.max(.055,p),_=Me(Go(t.yaw-n.yaw)),v=y/hn(.54,_);a=t.speed>v+2.4,l=v<36,o=v>46,u=Mn(t,30,0)}else if(!t.air&&t.deck.axis&&t.f.y>0){let g=t.deck;u=g.axis==="x"?[t.f.x>0?g.x1+8:g.x0-8,(g.z0+g.z1)/2]:[(g.x0+g.x1)/2,t.f.z>0?g.z1+8:g.z0-8]}else if(t.role==="drop"&&hy(t)){let g=t.district&&s0(t);u=t.district?g?[g.x+g.fx*90,g.z+g.fz*90]:Mn(t,40,0):Me(t.x)>135?[fr(t.x)*71,fr(t.z)*43]:[0,fr(t.z)*55]}else if(t.role==="drop"&&t.y>n.y+5){let g=(3.4+Math.sqrt(11.559999999999999+52*hn(0,t.y-n.y-4.4)))/26,p=cd(t,n,25+t.style*3),y=qe(n,t),_=y/hn(23,n.speed),v=Go(t.yaw-n.yaw),M=Me(v)>.46,T=t.deck;if(!t.air&&_>g+1.48&&!M){if(u=Mn(t,34,0),T.road){let E=T.road,b=fr(t.f.x*E.dx+t.f.z*E.dz)||1,A=E.point(E.s(t.x,t.z)+34*b,$(E.w(t.x,t.z),-9,9));u=[A.x,A.z]}}else{u=p;let E=t.x+t.f.x*4.85,b=t.z+t.f.z*4.85;!t.air&&nn(t,E,b,t.y+.1).height(E,b)<t.y-5&&(c=Me(s)>14&&Me(s)<64,a=Me(s)<24,o=Me(s)>38)}}else if(t.task?.active){if(t.task.drive&&t.task.expires>e.time&&!t.air)return t.aim=t.task.goal,t.dropOK=!1,{...t.task.drive};u=t.task.goal,o=t.task.boost,l=t.task.coast,a=t.task.slow,c=!!t.task.jump&&!t.air&&t.jumpLock<=0&&t.energy>=.32}else if(Wi(t)){let g=r0(t,n,e,r,s,i);u=g.goal,o=g.boost||i>35&&qe(t,n)>5&&!g.slow,a=g.slow}else if(t.role==="left"||t.role==="right"){let g=t.role==="left"?-1:1,p=$(2.35+hn(0,i-6)*.18,2.4,10.5),y=$((Me(s)-p)/30+.32,.28,1.8),_=hn(23,n.speed)*y+5;r>_-2&&Me(s)>9&&(_=r+hn(3,18-Me(s)*.3)),u=Mn(n,_,p*g),a=r>7&&Me(s)<13&&t.speed>n.speed+3,l=r>5&&Me(s)<14&&n.speed<40,o=r<-7&&i>15}else t.role==="cross"?(!t.cut||e.time>t.cut.until||t.cut.target!==n?(u=cd(t,n,15+3*t.style),Me(s)<9&&r>4&&Me(Go(n.yaw-t.yaw))>.48&&(t.cut={goal:Mn(t,33,0),until:e.time+.56,target:n})):u=t.cut.goal,o=Me(s)>48&&r<35):(u=cd(t,n,5+3*t.style),o=i>44&&r<0);if(!t.district&&!t.air&&!t.deck.axis&&t.y<1&&n.y>9&&i>60&&t.role!=="evade"){let g=fr(t.x)||1,p=fr(t.z)||1;Me(t.x)>70?u=Me(t.x)>129&&Me(Me(t.z)-43)<16?[g*71,p*43]:[g*146,p*43]:u=Me(t.z)>129&&Me(t.x)<18?[0,p*66]:[0,p*146]}if((t.elite||t.push&&t.role==="hunt")&&!t.task?.active&&!t.air&&!t.deck.axis&&!Wi(t)&&t.role!=="evade"&&Me(t.y-n.y)<3)if(i<50&&(r>3||t.role==="hunt"||t.role==="cross")){let g=r0(t,n,e,r,s,i);u=g.goal,o=g.boost,a=!!g.slow}else r<0&&i>25&&(o=!0);let d=e.mode===1&&t.team===1,f=(Wi(t)||d||my(e))&&!t.task?.active&&t.role!=="evade"&&!t.levelOrder;if(t.dropOK=!!h||f&&e.time<t.regroupUntil&&n.y<t.y-8,!h&&t.district&&!t.air&&!t.deck.axis&&!(e.time<t.regroupUntil)){let g=Math.round((t.y-(t.layout?.base??0))/16);t.perch=oi(t.layout?.top??2,t.levelOrder??ay[t.i%ay.length]),t.tier!==void 0&&g<t.tier&&(t.perchAt=e.time+12),t.tier=g;let p=!f&&!t.task?.active&&g<t.perch&&e.time>(t.perchAt||0)&&i>45,y=t.task?.phase==="rimClimb"||!t.task?.rim&&n.y>t.y+8&&!(n.air&&n.vy<0)&&!(f&&(n.bank||n.air||n.deck.axis&&n.f.y<0));f&&!y&&(t.climb=null);let _=n.y<t.y-8&&hr(n.x-t.x,n.z-t.z)<50+(t.y-n.y)*1.5;if(y||p&&n.y<t.y+8&&!_){let v=s0(t);v?u=[v.x+v.fx*60,v.z+v.fz*60]:u=Sb(t,n,e)||u}else if(n.y<t.y-8&&t.deck.h>(t.layout?.base??0)+1){let v=hr(n.x-t.x,n.z-t.z),M=t.deck;M.cuts?(t.dropOK=!0,u=ly(t,n)||u):v<(g===t.perch?30:50)+(t.y-n.y)*1.5?(t.dropOK=!0,t.role!=="drop"&&(u=ly(t,n)||u)):f?(t.dropOK=!0,u=cd(t,n,0)):nn(t,n.x,n.z,t.y+.1).height(n.x,n.z)>t.y-1?u=[n.x,n.z]:u=[$(n.x,M.x0+14,M.x1-14),$(n.z,M.z0+14,M.z1-14)]}}if(n.bank&&!t.task?.rim&&!t.air&&t.y>=0&&t.task?.phase!=="insideLine"&&t.task?.phase!=="relay"){let g=$(i/hn(34,t.speed),.28,3.8)*n.speed+24,p=vt(n.bank.s+g*n.bank.dir);u=[p.x+p.dx*5,p.z+p.dz*5],o=i>68,a=l=!1}t.aim=u;let m=wb(t,...u),x=$(m*1.94-t.turn*.16,-1,1);return!t.air&&Me(m)>1.24&&t.speed>38&&(a=!0),(t.brakeTime>=.165||e.time<t.releaseUntil||t.speed<30)&&(a=!1),o=o&&(t.air||Me(m)<.8),t.brakeTime&&!a&&!t.air&&(l=!1),{steer:x,gas:!l,brake:!!a,boost:o&&!a,jump:c}}var Rb=pi.filter(t=>t.axis);function uy(t,e,n){if(n>17||hn(Me(t),Me(e))<108&&n<8)return!1;for(let i of Rb){if(t<i.x0-1.6||t>i.x1+1.6||e<i.z0-1.6||e>i.z1+1.6)continue;let r=i.height(t,e)-n;if(r>.46&&r<4.6)return!0}return!1}function wn(t,e,n,i,r,s=1/0){let o=t.x,a=t.z,l=t.yaw,c=t.speed,u=t.turn,h=t.y,d=n.jump?t.task?.phase==="dropCut"&&t.dropOK?3.4:15.8:t.vy,f=t.air||n.jump,m=.04,x=t.brakeTime,g=t.f.y,p=n.jump||t.skill==="ace"&&e.mode!==1?34:t.elite?30:26,y=!t.elite&&qm(t,e)&&Me(e.me.turn)>.5&&!t.air&&!e.me.air&&!t.bank&&!t.deck.axis&&!t.deck.road&&We(t,e.me)<50,_=0,v=!t.district||t.dropOK||t.y<8||t.air;for(let M=1;M<=p;M++){if(_>=s)return null;let T=M*m,E=n.hook?T<n.hook?n.steer:T<n.hook*2+.06?-n.steer:0:M<=(n.bend?21:11)?n.steer:0;u+=(E-u)*(E*u<0?.45:.33);let b=n.hook?T>=n.hook&&T<n.hook+.13:n.brake&&x<.18&&M<=5;x=b?x+m:0,c=ar(c,b,n.boost,n.gas,m),l+=u*Kt(c,f,x)*m;let A=Go(l),S=-Wo(l),C=o,P=a,D=h,O=c*m*(f?1:Math.sqrt(hn(.52,1-g*g)));o+=A*O,a+=S*O;let G=nn(t,o,a,h+(f?.12:1.54)),L=G.height(o,a),I=L>h+.57&&!f&&G.axis&&!G.contains(C,P);f||L<h-1.82?(f=!0,d-=26*m,h+=d*m,d<0&&h<L&&(h=L,f=!1,d=0)):(h=L,g=(h-D)/(m*c),d=$((h-D)/m,-7,8));let R=He(o,a)-ct;!v&&h<t.y-4&&(v=!0,_+=10),t.elite&&(!t.district&&M>6&&uy(o+A*4,a+S*4,h)&&(_+=9),R<28&&M>8&&(_+=(28-R)*.045));let V=oi(Kc(e,t,o+A*1.3,a+S*1.3,h),Kc(e,t,(o+C)*.5+A,(a+P)*.5+S,(h+D)*.5));if(V<.89||R<2.4||I||(t.district?ad(t,o,a,h,A,S):!f&&(Lm(o,a,h)||uy(o,a,h))))return{cost:_+40+(p+1-M)*7,at:T,wall:V<.89};if((R<7||V<4)&&(_+=.53),!t.elite&&t.role==="duel"&&R<21&&M>10&&(_+=(21-R)*.027),!(T>=.76))for(let B of i){if(r&&(M===8||M===18)&&B.team!==t.team){let se=B.x+B.f.x*B.speed*T,Te=B.z+B.f.z*B.speed*T,pe=B.air?B.y+B.vy*T-13*T*T:B.y,ee=hr(o-se,a-Te)+oi(4,Me(h-pe)),q=M===8?0:1;r[q]=oi(r[q],ee)}if(Me(B.y-h)>3.1||T>.28&&T<=.75&&t.task?.mate===B.i&&t.task.expires>e.time&&B.task?.mate===t.i&&n.steer===t.task.drive.steer&&!!n.gas==!!t.task.drive.gas&&!!n.boost==!!t.task.drive.boost&&!!n.brake==!!t.task.drive.brake&&!n.jump||t.role==="evade"&&t.f.dot(B.f)>.73&&Me(et(t,B))>2.05)continue;let J=(o-B.x)*B.f.x+(a-B.z)*B.f.z,te=Me((o-B.x)*B.f.z-(a-B.z)*B.f.x);if(B.team===t.team&&T<.69&&te<2.1&&J>B.speed*T+1.6&&J<B.speed*(T+.43)&&Me(A*B.f.z-S*B.f.x)>.46&&(_+=7),!(te>3.1||J<-2.7)){if(te<(t.elite?1.7:1.04)&&J<B.speed*T-1.2&&J>0&&T<(y&&B===e.me?.32:t.elite?.76:.67))return{cost:_+42+(p+1-M)*5,at:T,wall:!0};Me(J-B.speed*T)<3.2&&T<.52&&(_+=te<1.22?11:1.25)}}}return{cost:_,at:1/0}}function Ib(t,e,n,i,r){if(t.role!=="evade"&&t.role!=="attack"||!e.district||t.bank||t.deck.axis||t.deck.road||t.air||n.jump||n.brake||Me(n.steer)>.6)return n;let s=1/0,o=1/0,a=0,l=!1;for(let x of i){if(x.team===t.team||Me(x.y-t.y)>2.8||Wo(x.yaw-t.yaw)<.68)continue;let g=qe(t,x),p=et(t,x);if(g+hn(0,x.speed-t.speed)*.45<-5||g>17||Me(p)>11)continue;let y=p+Go(x.yaw-t.yaw)*x.speed*.32,_=oi(Me(p),Me(y))+hn(0,Me(g)-7)*.4;p<0?s=oi(s,_):o=oi(o,_),_<4.8&&(Me(p)-Me(y)>.55||Me(p)<3.6)&&(l=!0),g>2&&g<15&&_<4.5&&(a=fr(p))}let c=hn(s,o)<7;if(!c&&!l)return n;let u=[n],h=s>o?-1:1,d={gas:!0,boost:r};u.push({...d,steer:n.steer}),(!c||hn(s,o)>5.5)&&u.push({...d,steer:h*.33}),c&&a&&t.jumpLock<=0&&t.energy>=.32&&He(t.x,t.z)>45&&u.push({gas:!0,boost:r&&t.energy>.56,steer:a*.72,jump:!0});let f=-1/0,m=n;for(let x of u){let g=[12,16],p=wn(t,e,x,i,g);if(p.at!==1/0)continue;let y=g[0]*.4+g[1]-p.cost*.35-Me(x.steer-n.steer)*4+(x.boost?.85:0)-(x.jump?3:0);y>f&&(m=x,f=y)}return m}function kb(t,e){let n=!1,i=!1;for(let r of e.bikes){if(!r.alive||r.team===t.team||Me(r.y-t.y)>3||r.f.dot(t.f)<.65||Me(qe(t,r))>12)continue;let s=et(t,r);Me(s)>8||(s<0?n=!0:i=!0)}return n&&i}function xl(t,e){if(t.reply)return t.reply.key;t.role==="attack"&&!(e.time<t.escapeAfter)&&kb(t,e)&&(t.openLaneUntil=e.time+1.35,t.escapeAfter=e.time+4,t.counter=t.slash=t.gambit=t.plan=null);let n=t.role==="attack"&&e.time<t.openLaneUntil;n&&(t.role="evade");let i=zb(t,e);n&&(t.role="attack");let r=i.boost&&!i.brake&&fn(t);return t.boost&&!r&&(t.boostAfter=e.time+(e.time<t.burstUntil?1.2:.6),t.boostRequest=null),!t.boost&&r&&(t.burstUntil=e.time+.3),i.boost&&!r?{...i,boost:!1}:i}var my=t=>t.district&&t.mode===0&&t.left<=4;function Pb(t,e){let n=t.target;return!Wi(t)&&t.role!=="hunt"||t.task?.active||t.shortcut||!n?.alive||t.air||n.air||n.bank||t.deck.axis||n.deck.axis||t.deck.road||n.deck.road||Me(t.y-n.y)>3||We(t,n)>42?(t.paceRival=null,!1):((t.paceRival!==n.i||e.time-t.paceSeen>.3)&&(t.paceRival=n.i,t.parallelSince=e.time,t.cutUntil=0),t.paceSeen=e.time,e.time<t.cutUntil?!0:(t.f.dot(n.f)<.75&&(t.parallelSince=e.time),e.time-t.parallelSince<(Wi(t)?1.35+t.style*.3:3.5+t.style)?!1:(t.cutUntil=e.time+1.4,t.parallelSince=t.cutUntil,!0)))}function zb(t,e){if(t.bank){let m=t.bank,x=t.target,g=(x?.x??0)-t.x,p=(x?.z??0)-t.z,y=g*m.dx+p*m.dz,_=g*m.tx+p*m.tz,v=m.age>1.1&&y>14&&y<114&&_>0&&Me(_-y)<39,M=vt(m.s+m.dir*t.speed*.36),T=Kc(e,t,M.x,M.z,t.y)<1.9;return v||T||m.age>(Wi(t)?2.1:5.3)||m.age>1.7&&_<-40&&!m.bend?(t.plan=null,{gas:!0,steer:m.dir,jump:(T||v&&y>34)&&t.jumpLock<=0&&t.energy>=.32}):{gas:!0,steer:0,boost:t.elite&&(t.boost||t.energy>.68)}}if(t.task?.phase!=="insideLine"&&!t.air&&t.district&&t.speed>Im&&t.bankLock<=0&&Math.abs(t.y)<.05){let m=He(t.x,t.z);if(m<34){let x=vt(un(t.x,t.z)),g=-t.f.x*x.dx-t.f.z*x.dz;if(g>.15&&g<.73&&(t.target?.bank||t.role==="evade"||m<23||t.elite)){let p=fr(t.f.x*x.dz-t.f.z*x.dx),y=$((g-.44)*p*2,-.48,.48);if(Kc(e,t,t.x+t.f.x*9,t.z+t.f.z*9,t.y)>2)return t.plan=null,{gas:!0,steer:y}}}}if(t.plan&&e.time<t.decision)return t.plan;if(!t.squad.commander&&!t.task&&t.elite&&!Wi(t)){let m=t.target,x=m?.alive?We(t,m)-10:1/0;for(let g of e.bikes)if(g.alive&&g.team!==t.team){let p=We(t,g)-(g.jumpLock>2?12:0);p<x&&p<49&&(m=g,x=p)}t.target=m}let n=(Wi(t)||my(e))&&Pb(t,e);if(t.push=n||t.role==="duel"&&e.time-e.duelSince>(t.elite?3:4)||!!t.elite&&t.role==="hunt",t.counter&&e.time>=t.counter.at&&e.time<t.counter.end&&!t.air){let m={steer:t.counter.steer,brake:e.time<t.counter.at+.13,gas:!0};if(wn(t,e,m,[]).at>.28)return t.decision=e.time+.045,t.plan=m}let i=Tb(t,e),r=t.task?.active||i||n?null:iy(t,e),s=e.bikes.filter(m=>m.alive&&m!==t&&Me(m.x-t.x)<72&&Me(m.z-t.z)<72),o=fn(t),a=Ib(t,e,r||Cb(t,e),s,o);t.boost&&e.time<t.burstUntil&&a.gas&&!a.brake&&!a.jump&&!t.task?.active&&Me(a.steer)<.6&&(a.boost=!0),(!o||a.brake)&&(a.boost=!1);let l=wn(t,e,a,s),c=a,u=l.cost,h=!t.air&&t.jumpLock<=0&&t.energy>.32;if(l.wall&&l.at>.49&&h&&t.role==="evade"&&(u=0),t.role==="evade"&&l.at===1/0&&u<10&&(u=0),l.wall&&l.at<=.49&&l.at>=(t.elite?.3:.21)&&h){let m={...a,jump:!0,brake:!1};wn(t,e,m,s).at>1.12&&(c=m,u=0)}if(u>4){for(let m of[-1,-.54,0,.54,1])for(let x of[!1,!0]){if(x&&(t.brakeTime>=.19||t.speed<29||e.time<t.releaseUntil&&l.at>.36))continue;let g=Me(a.steer-m)*3,p=Me(t.turn-m)*.75;if(g+(x?3:0)+p>=u)continue;let y={steer:m,brake:x,gas:!0},_=wn(t,e,y,s,null,u);if(!_)continue;let v=_.cost+g+(x?3:0)+p;v<u&&(c=y,u=v)}if(u>18&&h&&t.role!=="evade")for(let m of[a.steer,-1,1]){let x={steer:m,jump:!0,gas:!0},g=wn(t,e,x,s,null,u);if(!g)continue;let p=g.cost+12+Me(a.steer-m)*2;p<u&&(u=p,c=x)}}let d=t.target;if(!r&&(Wi(t)||t.elite&&!t.task?.active)&&!t.air&&!d.air&&!t.deck.axis&&!d.deck.axis&&!c.jump&&Me(t.y-d.y)<2&&We(t,d)<50&&u<25){let m=ul(d),x=t.apex||t.skill==="ace"&&e.mode!==1?s.filter(y=>y!==d&&!y.air&&!y.bank&&Me(y.y-t.y)<2&&We(t,y)<25&&qe(y,t)>1).map(y=>({paths:ul(y),weight:y.jumpLock>1?1.45:.9})):null,g=y=>{let _=fl(t,y,m);if(x)for(let v of x)_+=v.weight*fl(t,y,v.paths);return _*4.6-.42*Me(y.steer-t.turn)-.5*Me(y.steer-a.steer)},p=hn(.48,g(c));for(let y of t.elite?[-1,-.82,-.62,-.35,0,.35,.62,.82,1]:[-1,-.55,0,.55,1])for(let _=0;_<3;_++){if(_===1&&(!o||t.speed>55)||_===2&&(t.speed<33||t.brakeTime>=.165||e.time<t.releaseUntil))continue;let v={steer:y,gas:!0,boost:_===1,brake:_===2},M=g(v);if(M<=p+.05)continue;let T=wn(t,e,v,s);if(T.at!==1/0||T.cost>9)continue;let E=M-.36*T.cost;E>p+.05&&(c=v,p=E)}}if(!t.elite&&t.push&&!c.jump&&!t.air&&Me(t.y-d.y)<3){let m=qe(d,t),x=et(d,t);if(m>4&&m<32&&Me(x)<22&&Wo(d.yaw-t.yaw)>.2){let g={steer:-fr(x||1),gas:!0,brake:t.speed>32&&t.brakeTime<.15,boost:!1};wn(t,e,g,s).at>.75&&(c=g)}}if(!r&&(Wi(t)||t.elite&&!t.task?.active)&&!c.jump&&!t.air&&Me(t.y-d.y)<2&&!t.deck.axis&&!d.air){let m=qe(d,t),x=et(d,t);if(m>5&&m<34&&Me(x)>2.25&&Me(x)<17&&Wo(d.yaw-t.yaw)>.86&&!(e.time<t.rearm)){let g=ul(d),p=1.15;for(let y of[.27,.32,.37,.42,.47,.52]){let _={steer:-fr(x),gas:!0,hook:y},v=fl(t,_,g);v>p&&wn(t,e,_,s).at===1/0&&(c=_,p=v)}c.hook&&(t.counter={steer:-c.steer,at:e.time+c.hook,end:e.time+c.hook*2},t.rearm=t.counter.end+.35)}}if(Wi(t)&&!c.jump&&!t.air&&Me(t.y-d.y)<2&&Wo(d.yaw-t.yaw)>.86&&qe(d,t)<8&&qe(d,t)>-38&&Me(et(d,t))<19&&o&&!c.brake&&Me(c.steer)<.48){let m={...c,boost:!0,gas:!0};wn(t,e,m,s).at===1/0&&(c=m)}if(!r&&!t.task?.active&&t.elite&&!t.air&&!c.jump&&!c.hook&&!c.brake&&Me(a.steer)<.48&&o&&We(t,d)<65){let m={...c,gas:!0,boost:!0};wn(t,e,m,s).at===1/0&&(c=m)}let f=e.mode===1&&t.task?.active;if(t.elite&&!f&&!c.hook&&!t.deck.axis){let m=wn(t,e,c,s);if(m.at<.94||c.jump||m.cost>6||t.air&&t.vy<0){let x=(p,y,_)=>{let v=Me(p.steer-t.turn)*.47+Me(p.steer-a.steer)*1.8;if(v+(p.jump?8:0)+(p.brake?2:0)>=y)return y;let M=_||wn(t,e,p,s,null,y<=22?y:1/0);return M?(M.at===1/0?Math.min(M.cost,22):85+145*hn(0,1.42-M.at))+v+(p.jump?8:0)+(p.brake?2:0):y},g=x(c,1/0,m);if(g>5)for(let p of[-1,-.82,-.6,-.33,0,.33,.6,.82,1])for(let y=0;y<4;y++){if(y===1&&(t.speed<30||t.brakeTime>.16)||y===2&&!h||y===3&&(t.air||Math.abs(p)<.8))continue;let _={steer:p,gas:!0,brake:y===1,jump:y===2,bend:y===3},v=x(_,g);v<g&&(g=v,c=_)}}}if(!t.boost&&c.boost&&!c.jump&&t.role!=="evade"){if(t.boostRequest??(t.boostRequest=e.time),e.time-t.boostRequest<.1){let m={...c,boost:!1};wn(t,e,m,s).at===1/0&&(c=m)}}else t.boostRequest=null;if(c=D1(t,e,c,l,s,wn),t.elite||t.task?.pair){let m=sy(t,e,c,s,wn);m!==c&&(t.mistake=null),c=m}if(t.braking&&!c.brake&&(t.releaseUntil=e.time+.39),t.decision=e.time+(l.wall||c.brake||Wi(t)?.048:.084)+.009*t.style,t.elite){let m=t.skill==="ace"&&e.mode!==1?.52:.7;t.decision=e.time+(t.decision-e.time)*m}return t.escapeUntil>e.time&&(t.decision=t.escapeUntil),c.hook&&(t.decision=t.counter.at),t.mistake?.until>e.time&&(t.decision=oi(t.decision,t.mistake.until)),t.plan=c}var a0={ambush:[w("\u524D\u8DEF\u8BBE\u4F0F","Ambush"),90,24],attack:[w("\u4E3B\u52A8\u622A\u51FB","Intercept"),16,0],duel:[w("\u6B8B\u5C40\u5BF9\u51B3","Duel"),16,0],break:[w("\u62C9\u5F00\u7A81\u56F4","Break free"),38,14],relief:[w("\u63A9\u62A4\u622A\u51FB","Cover"),30,0],press:[w("\u8D34\u8EAB\u538B\u8FEB","Pressure"),10,4],catch:[w("\u843D\u70B9\u622A\u51FB","Intercept"),55,0],seal:[w("\u4FA7\u8DEF\u5C01\u9501","Block side"),26,-6],mark:[w("\u5206\u5934\u76EF\u9632","Mark"),18,5],reserve:[w("\u7EB5\u6DF1\u8865\u9632","Backstop"),66,12],left:[w("\u5DE6\u7FFC\u5305\u5939","Left flank"),26,-13],right:[w("\u53F3\u7FFC\u5305\u5939","Right flank"),26,13],cross:[w("\u524D\u65B9\u6A2A\u5207","Cut across"),46,0],drop:[w("\u9AD8\u5904\u98DE\u964D","Dive"),18,0],runner:[w("\u7ED5\u8DEF\u622A\u51FB","Flank"),70,0],hunt:[w("\u6B63\u9762\u8FFD\u51FB","Pursue"),14,0],evade:[w("\u62C9\u5F00\u8DDD\u79BB","Evade"),-40,0]},ms={orbitEntry:w("\u7ED5\u5708\u9884\u5224","Line up on orbit"),orbitCut:w("\u8DC3\u5165\u5185\u5708","Cut inside the loop"),orbitGap:w("\u62A2\u5360\u7F3A\u53E3","Cut across the gap"),orbitGuard:w("\u5C01\u5835\u51FA\u5708","Cover the exit"),rimEntry:w("\u62A2\u5148\u4E0A\u5899","Wall entry"),rimSweep:w("\u722C\u5899\u5C01\u7EBF","Wall sweep"),rimReturn:w("\u79BB\u5899\u6362\u4F4D","Exit the wall"),rimRelay:w("\u5185\u5708\u63A5\u529B","Inside relay"),rimClimb:w("\u51FA\u96A7\u9053\u63A5\u5E94","Return to street"),rimLanding:w("\u622A\u51FB\u79BB\u5899","Cover wall exit"),rimVault:w("\u8D8A\u8FC7\u961F\u53CB\u5149\u5899","Vault the team trail"),rimGuard:w("\u5730\u9762\u8865\u9632","Guard the landing"),relay:w("\u5F2F\u9053\u63A5\u529B","Bend relay"),rush:w("\u9519\u901F\u62A2\u4F4D","Surge past"),escortPass:w("\u63A9\u62A4\u8D85\u8F66","Supported pass"),cut:w("\u524D\u65B9\u6A2A\u5207","Cut across"),evade:w("\u907F\u9669\u6362\u7EBF","Change line"),post:w("\u62A2\u5360\u4F0F\u51FB\u70B9","Stage ambush"),spring:w("\u6A2A\u5207\u5C01\u8DEF","Spring trap"),merge:w("\u8F6C\u5165\u8DDF\u9632","Shadow"),vault:w("\u8DC3\u5899\u6362\u4FA7","Vault"),peel:w("\u4E24\u7FFC\u8BA9\u7EBF","Peel off"),dropCut:w("\u98DE\u964D\u6A2A\u5207","Dive cut"),rescue:w("\u622A\u51FB\u89E3\u56F4","Rescue"),screen:w("\u4FA7\u7FFC\u63A9\u62A4","Screen"),insideLine:w("\u5185\u7EBF\u63A5\u5E94","Inside line"),leap:w("\u7A7A\u4E2D\u622A\u51FB","Air cut"),landing:w("\u5C01\u5835\u843D\u70B9","Trap landing"),wait:w("\u7B49\u5F85\u63A5\u5E94","Wait"),cover:w("\u9884\u5224\u8DF3\u8DC3","Cover jump"),pincerLeft:w("\u5DE6\u4FA7\u903C\u8FD1","Close left"),pincerRight:w("\u53F3\u4FA7\u903C\u8FD1","Close right"),pairCut:w("\u62A2\u5148\u6A2A\u5207","Cut ahead"),stageLanding:w("\u51C6\u5907\u622A\u843D","Cover drop"),guardJump:w("\u63A5\u5E94\u9632\u8DF3","Guard jump"),guardTurn:w("\u5C01\u5835\u8F6C\u5411","Block turn"),yield:w("\u9519\u5F00\u8BA9\u884C","Yield")};function gy(t,e=t.role){return e===t.role&&t.reply?ms[t.reply.phase]:e===t.role&&t.huntOrder&&ms[t.huntOrder]?ms[t.huntOrder]:e===t.role&&t.yieldUntil>t.clock?w("\u9519\u5F00\u8BA9\u884C","Yield"):e===t.role&&t.levelOrder&&!t.task?.active&&t.climb&&t.climb.seen>=t.clock-.12?t.layout?.base<0?w("\u8FD4\u56DE\u5730\u9762","To street"):t.levelOrder===2?w("\u9AD8\u4F4D\u8FC2\u56DE","High route"):w("\u4E2D\u5C42\u8FC2\u56DE","Mid route"):e===t.role&&t.task?.active&&ms[t.task.phase]?ms[t.task.phase]:a0[e]?.[0]}var l0=120,{abs:Lb,hypot:Db,min:xy,max:Nb,round:Ub}=Math,vy=new Set(["cut","spring","pairCut","dropCut","leap","landing","orbitGap"]);function yy(t){if(t.mode!==1||!t.district||t.replay||t.classic||t.archived)return null;let e=t.squads[1],n=t.me,i=[],r=[],s=t.bikes.map(()=>[]),o=[],a=[],l=[],c=t.bikes.map(x=>x.energy),u=0,h;function d(x,g){let p=x.i,y=s[p],_=x.reply?.phase??(x.task?.active?x.task.phase:"approach"),v=x.reply?"cross":x.role,M=y.at(-1);(!M||M.role!==v||M.phase!==_)&&(M={id:i.length,i:p,role:v,phase:_,start:g,end:g,closest:1/0,allyGap:1/0,supported:0,near:0,energyIn:c[p],jumps:0,boosted:0,braking:0,orders:{},victims:[]},y.push(M),i.push(M)),M.end=g,M.energyOut=c[p]=x.energy,x.boost&&M.boosted++,x.braking&&M.braking++,x.huntOrder&&(M.orders[x.huntOrder]=1+(M.orders[x.huntOrder]||0)),x.takeoff?.time===t.time&&(M.jumps++,M.launch??(M.launch=g)),o[p]&&!x.air&&(M.landing=a[p]=g),o[p]=x.air;let T=x.p.distanceTo(n.p);M.entryGap??(M.entryGap=T),M.exitGap=T,T<M.closest&&(M.closest=T,M.nearest=g);let E=T<=35;E&&M.near++;let b=!1,A=!1;for(let G of e)G===x||!G.alive||(A=!0,M.allyGap=xy(M.allyGap,x.p.distanceTo(G.p)),E&&G.p.distanceToSquared(n.p)<=50**2&&(b=!0));b&&M.supported++,E&&A&&!b&&(M.alone=(M.alone||0)+1);let S=l[p],C=x.trail.at(-1);if(!C||C.age!==t.time||(l[p]=C,!S||T>64))return;let P=et(n,S),D=et(n,C),O=qe(n,C);if(!(P<0==D<0||O<1.6||O>60||Lb(D-P)<.46*Db(S.x-C.x,S.z-C.z))&&(M.crossings=(M.crossings||0)+1,!M.cross)){M.cross=g;for(let G=y.length-2;G>=0&&g-y[G].end<=60;G--){let L=y[G];vy.has(L.phase)&&!L.cross&&(L.followThrough??(L.followThrough=g))}M.lead=O,M.height=C.y-n.y}}function f(x,g,p){let y=x.i,_=x.killer,v=x.strike?.age,M=v==null?g:Nb(1,xy(g,Ub(v*l0))),T=_>0?s[_].findLast(A=>A.start<=M&&M<=A.end):null,E={i:y,tick:g,owner:_,emitted:M,source:T?.id,type:x.fall?"fall":x.strike?"wall":"terrain",cause:x.cause,loss:_<0?"terrain":_===y?"self":_===0?"opponent":"friendly",age:v==null?null:t.time-v,afterExit:_>0&&t.bikes[_].deadAt<t.time,air:!!x.air,sinceLanding:x.air||!a[y]?null:(g-a[y])/l0,lock:x.jumpLock,energy:x.energy,speed:x.speed};if(!y){E.loss=null,h=E,T&&(T.block=E);return}let b=s[y].at(-1);E.row=b.id,E.task=b.phase==="approach"?b.role:b.phase,E.remaining=p,b.loss=E,r.push(E),T&&_!==y&&T.victims.push(E)}function m(){let x=t.stepN;if(x<=u)return;u=x;for(let p of e)(p.alive||p.deadAt===t.time)&&d(p,x);let g=e.reduce((p,y)=>p+Number(y.alive),0);for(let p of e)p.deadAt===t.time&&f(p,x,g);n.deadAt===t.time&&f(n,x,g)}return{rows:i,losses:r,sample:m,get finish(){return h}}}function Xo(t){return t.loss?t.loss.loss:t.victims.length?"source":t.block?null:t.alone>=l0&&!t.supported?"alone":!t.cross&&!t.followThrough&&(vy.has(t.phase)||(t.orders.cut||0)>=30)&&t.end-t.start+1>=36&&t.closest<30?"miss":null}function Qs({tape:t,tasks:e}){let n=t.map(()=>0),i=e.map(()=>0);return(r,s)=>{let o=r.i,a=e[o][i[o]];if(a?.[0]===s.stepN){i[o]++;let[,h,d,f,m,x]=a;r.target=s.bikes[h],r.role=d,r.task=f?{active:!0,phase:f,goal:m==null?null:[m,x]}:null}let l=t[o][n[o]];if(l?.[0]!==s.stepN)return r.intent;n[o]++;let[,c,u]=l;return{steer:c,gas:!!(u&1),brake:!!(u&2),boost:!!(u&4),jump:!!(u&8)}}}var wy=120,c0=()=>{},Fb=[6,12,24,36,54,78,108,144,180],Sy=[];for(let t of["turn","brake","boost","jump"])for(let e of[0,-1,1,-.5,.5])Sy.push({action:t,steer:e});function _y(t,e){let n=t.restore(c0);n.stepN=e.stepN,n.time=e.time;let i=new Map;for(let s of e.bikes){let o=n.bikes[s.i];Object.assign(o,s,{squad:o.squad,p:s.p.clone(),f:s.f.clone(),u:s.u.clone(),r:s.r.clone(),wallStart:s.wallStart?.clone(),parts:null,bank:s.bank?{...s.bank}:null,flare:null,trail:[]});for(let a of s.trail){let l=a.clone();l.age=a.age,l.d=a.d,l.cap=a.cap,l.normal=a.normal,a.to&&(l.rider=o,l.dx=a.dx,l.dz=a.dz,l.inv=a.inv,i.set(a,l));let c=o.trail.at(-1);c&&(c.to=l),o.trail.push(l)}}for(let[s,o]of e.grid){let a=[];for(let l of o){let c=i.get(l);c&&a.push(c)}a.length&&n.grid.set(s,a)}let r=t.tape.map(s=>s.filter(([o])=>o>n.stepN));return n.replay=Qs({tape:r,tasks:r.map(()=>[])}),n}function Ty(t,e,n){let i=t.replay,r=t.bikes[e.i],s={i:e.i,intent:r.intent},{action:o,steer:a,start:l,frames:c}=n;return t.replay=(u,h)=>u!==r?i(u,h):(s.intent=i(s,h),h.stepN>e.tick?{steer:0,gas:!0}:h.stepN<l||h.stepN>=l+c?s.intent:{gas:!0,steer:a,boost:o==="boost",brake:o==="brake",jump:o==="jump"&&h.stepN===l}),t}function u0(t,e,n){return{restore:i=>Ty(t.restore(i),e,n)}}function My(t,e,n){return e.bikes[n.i].alive&&e.squads[1].every(i=>i.alive||i.deadAt>=(t.bikes[i.i].deadAt??1/0))}function*ud(t,e,n){for(;!t.over&&t.stepN<e&&t.bikes[n].alive;)t.step(1/wy,null),t.stepN%48===0&&(yield)}function*Ay(t,e,n){let i=Math.min(n.tick+60,t.stepN),r=e.restore(c0),s=[];for(let a of Fb.slice().reverse())a>n.tick||(yield*ud(r,n.tick-a,n.i),s.push(_y(e,r)),yield);yield*ud(r,n.tick,n.i);let o=r.bikes[n.i];if(o.alive||r.stepN!==n.tick||o.killer!==n.owner)throw Error("The recorded impact could not be reproduced");for(let a of s.reverse()){let l=a.bikes[n.i];for(let c of Sy){if(c.action==="jump"&&(l.air||l.bank||l.jumpLock>1/wy||l.energy<.32)||c.action==="boost"&&l.energy<=(l.boost?0:.14))continue;let u={start:a.stepN+1,frames:Math.min(24,n.tick-a.stepN),...c};yield;let h=Ty(_y(e,a),n,u);if(yield*ud(h,i,n.i),!My(t,h,n))continue;let d=u0(e,n,u).restore(c0);if(yield*ud(d,i,n.i),!!My(t,d,n))return{...u,survivedThrough:d.stepN,earlyWin:d.over&&!d.me.alive}}}return null}var f0=120,Ob=t=>Math.floor(t*100/f0)/100,mn=t=>Ob(t).toFixed(2)+"\xA0s",kr=(t,e)=>t.bikes[e].name.replace(/^✦\s*/,""),Ey=w("\u56DB\u8F66\u590D\u76D8","Hunter review"),Bb={shadow:w("\u8D34\u8EAB\u8DDF\u9632","Shadow"),overtake:w("\u8D85\u8F66\u62A2\u4F4D","Overtake"),squeeze:w("\u538B\u7F29\u4FA7\u8DEF","Squeeze"),backstop:w("\u7EB5\u6DF1\u8865\u9632","Backstop"),escape:w("\u8131\u79BB\u5305\u5939","Break away")},p0=t=>ms[t.phase]||Bb[t.phase]||a0[t.role]?.[0]||w("\u63A5\u8FD1\u76EE\u6807","Approach");function Vb(t,e){return e.type==="terrain"?e.cause||w("\u649E\u4E0A\u8FB9\u754C","Hit the boundary"):e.type==="fall"?w("\u78B0\u649E\u6454\u8F66 \xB7 ","Fall after contact \xB7 ")+kr(t,e.owner):e.owner===e.i?w("\u649E\u4E0A\u81EA\u5DF1\u7684\u5899","Own wall"):e.owner===0?w("\u649E\u4E0A\u5BF9\u624B\u7684\u5899","Rival wall"):w("\u649E\u4E0A\u961F\u53CB ","Hit ")+kr(t,e.owner)+w(" \u7684\u5899","\u2019s wall")}function h0(t,e){let n=e.loss;return n?Vb(t,n)+w(" \xB7 \u5269\u4F59 "," \xB7 ")+n.remaining+w(" \u8F86"," left"):e.block?w("\u5C01\u9501\u5BF9\u624B","Blocked the rival"):e.victims.length?e.victims[0].type==="wall"?w("\u961F\u53CB\u649E\u4E0A\u8FD9\u6BB5\u5899","Teammate hit this wall"):w("\u78B0\u649E\u5BFC\u81F4\u961F\u53CB\u6454\u8F66","Contact caused a teammate to fall"):e.followThrough?w("\u8F6C\u5165\u4E0B\u4E00\u6BB5\u6A2A\u5207","Continued into a cut"):e.cross?w("\u8F66\u5C3E\u6A2A\u8FC7\u524D\u8DEF","Crossed the rival\u2019s heading"):Xo(e)==="alone"?w("\u8FD1\u8EAB\u65F6\u7F3A\u5C11\u63A5\u5E94","No close support"):Xo(e)==="miss"?w("\u672A\u6A2A\u8FC7\u5BF9\u624B\u524D\u8DEF","No crossing ahead"):e.launch?w("\u817E\u8DC3","Jump"):e.landing?w("\u843D\u5730","Landing"):w("\u6700\u8FD1\u76F8\u8DDD ","Closest gap ")+e.closest.toFixed(1)+" m"}function Hb(t,e,n){let i=n.loss,r=[];if(i){if(i.type==="wall"){let s=e.rows[i.source];r.push(w("\u7559\u5899 ","Wall laid ")+mn(i.emitted)+(s?" \xB7 "+p0(s):"")),r.push(w("\u5899\u9F84 ","Wall age ")+i.age.toFixed(2)+" s"),i.afterExit&&r.push(w("\u7559\u5899\u8F66\u624B\u5DF2\u51FA\u5C40","Owner already out"))}i.air?r.push(w("\u7A7A\u4E2D","Airborne")):i.sinceLanding!=null&&i.sinceLanding<.6&&r.push(w("\u843D\u5730\u540E ","After landing ")+i.sinceLanding.toFixed(2)+" s"),r.push(i.lock>0?w("\u817E\u8DC3\u51B7\u5374 ","Jump cooldown ")+i.lock.toFixed(2)+" s":i.energy>=.32?w("\u80FD\u91CF\u4E0E\u51B7\u5374\u5C31\u7EEA","Charge and cooldown ready"):w("\u817E\u8DC3\u80FD\u91CF\u4E0D\u8DB3","Low jump charge")),r.push(i.speed.toFixed(1)+"\xA0m/s")}for(let s of n.victims)r.push((s.type==="wall"?mn(s.emitted)+w(" \u7559\u5899\uFF0C"," wall \xB7 "):"")+kr(t,s.i)+" "+mn(s.tick)+w(" \u51FA\u5C40"," out"));if(n.block&&r.push((n.block.type==="wall"?w("\u7559\u5899 ","Wall ")+mn(n.block.emitted)+" \u2192 ":"")+mn(n.block.tick)+w(" \u5BF9\u624B\u51FA\u5C40"," rival out")),!i){n.followThrough&&r.push(mn(n.followThrough)+w(" \u6A2A\u8FC7\u5BF9\u624B\u524D\u8DEF"," crossed ahead")),n.cross&&r.push(mn(n.cross)+w(" \u9886\u5148 "," lead ")+n.lead.toFixed(1)+w(" m\uFF0C\u5782\u76F4\u5DEE "," m \xB7 \u0394y ")+n.height.toFixed(1)+" m"),n.launch&&r.push(w("\u8D77\u8DF3 ","Launch ")+mn(n.launch)),n.landing&&r.push(w("\u843D\u5730 ","Landing ")+mn(n.landing)),Xo(n)==="alone"&&r.push(w("\u72EC\u81EA\u8D34\u8FD1 ","Alone within 35 m for ")+mn(n.alone)+w("\uFF0C\u5BF9\u624B\u5468\u56F4 50 m \u5185\u6CA1\u6709\u961F\u53CB"," \xB7 no teammate within 50 m")),Xo(n)==="miss"&&r.push(w("\u6700\u8FD1\u76F8\u8DDD ","Closest gap ")+n.closest.toFixed(1)+w(" m\uFF0C\u672A\u5728\u524D\u65B9 60 m \u5185\u5F62\u6210\u6A2A\u5207"," m \xB7 no crossing within 60 m ahead"));for(let[s,o]of Object.entries(n.orders))s!==n.phase&&ms[s]&&r.push(ms[s]+" "+mn(o));n.boosted&&r.push(w("\u51B2\u523A ","Boost ")+mn(n.boosted)),n.braking&&r.push(w("\u5236\u52A8 ","Brake ")+mn(n.braking)),!r.length&&n.entryGap-n.exitGap>5&&r.push(w("\u7F29\u77ED\u8DDD\u79BB ","Closed by ")+(n.entryGap-n.exitGap).toFixed(1)+" m"),r.length||r.push(w("\u80FD\u91CF ","Charge ")+Math.round(100*n.energyIn)+"% \u2192 "+Math.round(100*n.energyOut)+"%")}return r.join(" \xB7 ")}function by(t,e){let n=e.loss||e.block,i=n?.tick??e.victims[0]?.emitted??e.followThrough??e.cross??e.launch??e.landing??e.nearest,r=Math.max(0,Math.min(i-300,(n?.emitted??i)-96)),s=n?n.tick:Math.min(t.stepN,i+90,t.bikes[e.i].deadAt!=null?Math.round(t.bikes[e.i].deadAt*f0):1/0),o=e.block?.type==="wall"&&i-e.block.emitted>f0,a=!e.loss&&e.block&&(o||e.block.afterExit||i-e.end>60)?0:e.i,l=[...new Set([0,e.i,n?.owner,e.victims[0]?.i].filter(h=>h>=0&&h!==a))],c=kr(t,e.i)+" \xB7 "+p0(e),u=[[r,w("\u52A8\u4F5C\u524D","Lead-in")+" \xB7 "+c]];return n?.type==="wall"&&n.emitted<e.start&&u.push([n.emitted,w("\u5149\u5899\u751F\u6210","Wall laid")+" \xB7 "+kr(t,n.owner)]),e.start<=i&&u.push([e.start,c]),n?.type==="wall"&&n.emitted>=e.start&&n.emitted<i-20&&u.push([n.emitted,w("\u5149\u5899\u751F\u6210","Wall laid")+" \xB7 "+kr(t,n.owner)]),u.push([i,h0(t,e)]),{tactical:!0,audit:!0,seed:t.seed,tag:mn(i),source:Ey,title:c,target:a,ids:l,cues:u,first:i,start:r,end:s,detail:h0(t,e),kinds:["audit"],marks:[{kind:"audit",at:i,target:a,ids:l}]}}function d0(t){let e=t.steer<0?w("\u5DE6\u8F6C","left"):t.steer>0?w("\u53F3\u8F6C","right"):w("\u56DE\u6B63","straight"),n=Math.abs(t.steer)===.5?w("\u534A\u5E45","half "):"";return{turn:w("\u52A0\u6CB9","Throttle"),brake:w("\u5239\u8F66","Brake"),boost:w("\u51B2\u523A","Boost"),jump:w("\u817E\u8DC3","Jump")}[t.action]+" + "+n+e+" \xB7 "+mn(t.frames)}function Gb(t,e,n,i){let r=by(t,e);r.source=w("\u539F\u59CB\u64CD\u4F5C","Original");let s=e.loss,o={...r,title:kr(t,e.i)+" \xB7 "+w("\u6539\u7EBF\u6A21\u62DF","What if"),source:w("\u4EC5\u6539\u4E00\u8F86\u8F66","One rider changed"),detail:mn(i.start)+" \xB7 "+d0(i),alternate:u0(n,s,i),end:i.survivedThrough,first:Math.min(s.tick,i.survivedThrough),cues:[[r.start,w("\u6539\u7EBF\u6A21\u62DF \xB7 \u5176\u4F59\u56DB\u8F66\u6CBF\u7528\u539F\u64CD\u4F5C","What if \xB7 Other four inputs unchanged")],[i.start,d0(i)],[Math.min(s.tick,i.survivedThrough),i.survivedThrough<s.tick?w("\u6A21\u62DF\u63D0\u524D\u7ED3\u675F \xB7 \u8F66\u624B\u5B58\u6D3B","Simulation ended early \xB7 Rider alive"):w("\u539F\u51FA\u5C40\u65F6\u523B \xB7 \u8F66\u624B\u5B58\u6D3B","Original crash time \xB7 Rider alive")]],marks:[{kind:"audit",at:i.start,target:e.i,ids:r.ids},{kind:"audit",at:Math.min(s.tick,i.survivedThrough),target:e.i,ids:r.ids}]};return[r,o]}function Yt(t,e){let n=document.createElement(t);return e!=null&&(n.textContent=e),n}function Cy(){let t=Yt("dialog");t.id="hunterReview",t.setAttribute("aria-labelledby","hunterTitle"),document.body.append(t),t.onclose=()=>t.replaceChildren();let e=new WeakMap;function n(i,r,s,o){if(t.open||!r)return;let{rows:a,losses:l,finish:c}=r,u=Yt("header"),h=Yt("button","\xD7");h.setAttribute("aria-label",w("\u8FD4\u56DE\u7ED3\u7B97","Back to results")),h.onclick=()=>t.close();let d=Yt("h2",Ey);d.id="hunterTitle",u.append(d,Yt("small",(i.originalHunters?w("\u7ECF\u5178 ","Classic "):"")+"#"+i.seed),h);let f=Yt("div");f.className="lossTotals";let m=C=>l.filter(P=>P.loss===C).length,x=[[w("\u5B58\u6D3B","Survived"),4-l.length+" / 4"],[w("\u53CB\u4F24","Friendly"),m("friendly")],[w("\u81EA\u649E","Own wall"),m("self")],[w("\u5BF9\u624B\u9020\u6210","Rival"),m("opponent")],[w("\u5730\u5F62","Terrain"),m("terrain")]];for(let[C,P]of x){let D=Yt("span");D.append(Yt("b",P),Yt("small",C)),f.append(D)}let g=Yt("nav"),p=Yt("select"),y=Yt("div");y.className="orders",y.setAttribute("aria-live","polite"),p.setAttribute("aria-label",w("\u7B5B\u9009\u8F66\u624B","Filter by rider")),p.add(new Option(w("\u5168\u961F","All riders"),"0"));for(let C of i.squads[1])p.add(new Option(kr(i,C.i),String(C.i)));function _(C){return C.loss||C.block||C.victims.length||C.cross||C.launch||Xo(C)}let v=[[w("\u5173\u952E\u52A8\u4F5C","Key moves"),_],[w("\u51CF\u5458","Losses"),C=>C.loss],[w("\u5168\u90E8","All"),()=>!0]],M=a.some(_)?0:2,T;function E(C){let P=Yt("div");P.className="reroute";let D=C.loss,O=Yt("small"),G=Yt("button"),L=V=>{G.textContent=V,G.setAttribute("aria-label",kr(i,C.i)+" \xB7 "+V)};P.append(O,G),y.append(P);function I(){let V=e.get(D);V?(O.textContent=mn(V.start)+" \xB7 "+d0(V)+" \xB7 "+(V.survivedThrough===D.tick?w("\u4EC5\u6838\u5230\u539F\u51FA\u5C40\u65F6\u523B","Checked up to the original crash"):w("\u5B58\u6D3B\u81F3 ","Alive at ")+mn(V.survivedThrough)),L(w("\u5BF9\u6BD4\u56DE\u653E","Compare")),G.onclick=()=>o(Gb(i,C,s,V),1)):(O.textContent=V===null?w("\u8FD9\u7EC4\u77ED\u64CD\u4F5C\u5747\u672A\u907F\u5F00\uFF0C\u4ECD\u53EF\u80FD\u6709\u5176\u4ED6\u8D70\u6CD5","No escape found in this set of short inputs"):w("\u53EA\u6539\u8FD9\u8F86\u8F66\u6700\u591A 0.20 \u79D2\u7684\u64CD\u4F5C","Change this rider\u2019s controls for up to 0.20 s"),L(w("\u8BD5\u7B97\u907F\u8BA9","Test escape")),G.hidden=V===null,G.onclick=R)}function R(){T?.();let V=Ay(i,s,D);function B(){T=null,I()}T=B,O.textContent=w("\u6B63\u5728\u7528\u672C\u5C40\u64CD\u4F5C\u91CD\u6F14\u5E76\u6838\u5BF9\u78B0\u649E\u2026","Replaying this race and checking impacts\u2026"),L(w("\u505C\u6B62","Stop")),G.onclick=B;function J(){if(T!==B||!t.open||!P.isConnected)return;let te=performance.now()+6;try{do{let se=V.next();if(se.done){e.set(D,se.value),B();return}}while(performance.now()<te);requestAnimationFrame(J)}catch{B(),O.textContent=w("\u672A\u80FD\u6838\u5BF9\u539F\u78B0\u649E\uFF0C\u53EF\u91CD\u8BD5","Could not verify the impact. Try again.")}}requestAnimationFrame(J)}I()}function b(){T?.(),A.textContent=M===1&&l.length?w("\u5176\u4F59\u56DB\u8F66\u6CBF\u7528\u539F\u64CD\u4F5C\u3002\u68C0\u67E5\u5230\u539F\u78B0\u649E\u540E 0.5 \u79D2\u6216\u8BB0\u5F55\u7ED3\u675F\uFF0C\u53EA\u9A8C\u8BC1\u8FD9\u6B21\u907F\u8BA9\u3002","Other inputs are fixed. Tests end 0.5 s after impact or at race end, whichever comes first."):S;let C=a.filter(D=>!+p.value||+p.value===D.i);for(let[D,[O,G]]of v.entries()){let L=g.children[D];L.setAttribute("aria-pressed",String(D===M)),L.textContent=O+" "+C.filter(G).length}let P=C.filter(v[M][1]);y.replaceChildren(),P.length||y.append(Yt("p",w("\u5F53\u524D\u7B5B\u9009\u4E0B\u6CA1\u6709\u8BB0\u5F55","No matching actions")));for(let D of P){let O=Yt("button"),G=Yt("span");D.loss?O.dataset.event="loss":D.block?O.dataset.event="block":Xo(D)&&(O.dataset.event="risk");let L=Yt("time",mn(D.start)+" \u2013 "+mn(D.end)),I=Yt("b",kr(i,D.i)+" \xB7 "+p0(D)),R=Yt("strong",h0(i,D)),V=Yt("small",Hb(i,r,D));G.append(L,I),O.append(G,R,V,Yt("i","\u25B6")),O.onclick=()=>o([by(i,D)]),y.append(O),M===1&&D.loss&&s&&E(D)}y.scrollTop=0}for(let[C]of v.entries()){let P=Yt("button");P.onclick=()=>{M=C,b()},g.append(P)}p.onchange=b,g.append(p);let A=Yt("p",w("\u70B9\u4EFB\u4E00\u52A8\u4F5C\u770B\u6162\u653E\u3002\u9EC4\u8272\u4E3A\u590D\u67E5\u7EBF\u7D22\uFF0C\u51CF\u5458\u53EA\u6309\u51FA\u5C40\u8F66\u624B\u8BA1\u3002","Select a move to replay it. Amber marks review cues. Each rider out counts once."));c&&c.owner<=0&&A.prepend(w("\u5BF9\u624B\u81EA\u884C\u51FA\u5C40\u3002","The solo rider went out unassisted. "));let S=A.textContent;t.append(u,f,g,A,y),b(),t.showModal()}return{panel:t,open:n}}var fd={label:w("\u8D34\u5899\u6F14\u793A","Wall run"),arena:2,seed:6,target:0,input(t){return{gas:!0,boost:!0,steer:t<84||t>=1062?-1:t>=914&&t<950?1:0}}},Wb={label:w("\u4F4E\u901F\u7ED5\u5708","Slow circles"),arena:3,seed:6,target:0,difficulty:"ace",input:()=>({brake:!0,steer:1})},Xb={label:w("\u53CD\u590D\u4E0A\u4E0B\u5899","Repeated wall rides"),arena:fd.arena,seed:fd.seed,target:0,difficulty:"ace",input(t){if(t<1062)return fd.input(t);let e=t<1287?t-1110:(t-1287)%148,n=t<1287?119:83;return{gas:!0,brake:e>=0&&e<9,steer:e>=9&&e<n?-1:0}}},Ry=new Map([["wall",fd],["orbit",Wb],["switch",Xb]]);function qb(t,e,n){if(!e.air||e.h<2||e.bank)return;let i=e.x-n.x,r=e.z-n.z;for(let s of t.grid.get(mi(e.x,e.z))||[]){if(s.rider.team===e.team||s.normal||s.to.normal||t.time-s.age>Math.min(1.6,kt))continue;let o=i*s.dz-r*s.dx;if(Math.abs(o)<1e-6)continue;let a=s.x-n.x,l=s.z-n.z,c=(a*s.dz-l*s.dx)/o,u=(a*r-l*i)/o;if(c<0||c>1||u<0||u>1)continue;let h=s.y+(s.to.y-s.y)*u,d=f=>Math.min(f.cap??ht,ht*ii(s.rider.distance-f.d));if(Math.abs(h-(e.y-e.h))<1.5&&e.y>h+d(s)*(1-u)+d(s.to)*u)return s.rider}}function Iy(t,e){let n=t.bikes.map(a=>({x:a.x,z:a.z})),i=new Map,r=new Map;function s(a,l){if(t.classic||t.mode!==2&&a.i!==0)return;let c=n[a.i],u=a.alive&&qb(t,a,c);if(c.x=a.x,c.z=a.z,!a.alive){i.delete(a),r.delete(a);return}if(u&&!i.has(a)){let d=t.bikes.filter(f=>f!==u&&f.alive&&f.team!==a.team&&a.p.distanceToSquared(f.p)<484);i.set(a,{at:l,kind:"vault",team:u.team,target:a.i,ids:[u.i,...d.map(f=>f.i)],score:(t.mode===1?73:44)+Math.min(30,d.length*15)})}let h=i.get(a);h&&!a.air&&l-h.at>=54&&(e(h),i.delete(a))}function o(a,l,c){if(t.mode!==2&&!(t.mode===1&&a.i===0)||!a.alive||t.classic)return;let u=r.get(a);u&&c.at-u.at<=1200&&e({kind:"chain",final:c.final,doubleAir:u.kind==="air"&&c.kind==="air",airAt:u.kind==="air"?u.at:c.kind==="air"?c.at:null,at:c.at,opening:u.at,team:a.team,target:a.i,ids:[u.target,l.i],score:132+(10-(c.at-u.at)/120)*3+(c.final?30:0)}),r.set(a,c)}return{observe:s,finish:o}}var gs=60,zy=120,Yb=15*zy;function ky(t){let e={};for(let[r,s]of Object.entries(t))(s==null||typeof s!="object")&&(e[r]=s);for(let r of["p","f","u","r","impactDir","spark"])t[r]&&(e[r]=t[r].clone());for(let r of["intent","bank","fall","strike","takeoff"])t[r]&&(e[r]={...t[r]});let n=new Float64Array(t.trail.length*9),i=0;for(let r of t.trail)n[i++]=r.x,n[i++]=r.y,n[i++]=r.z,n[i++]=r.d,n[i++]=r.age,n[i++]=r.cap,n[i++]=r.normal?.x??0,n[i++]=r.normal?.y??0,n[i++]=r.normal?.z??0;return{data:e,points:n,deck:t.deck,layout:t.layout}}function Py(t,{data:e,points:n,deck:i,layout:r},s){Object.assign(t,e,{deck:i,layout:r,trail:[]});for(let o of["p","f","u","r"])e[o]&&(t[o]=e[o].clone());for(let o of["bank","fall"])e[o]&&(t[o]={...e[o]});for(let o=0;o<n.length;o+=9){let a=new Q(n[o],n[o+1],n[o+2]);a.d=n[o+3],a.age=n[o+4],a.cap=n[o+5],(n[o+6]||n[o+7]||n[o+8])&&(a.normal=new Q(n[o+6],n[o+7],n[o+8]));let l=t.trail.at(-1);l&&(Nm(l,a,t),s.push(l)),t.trail.push(a)}return t}function Ly(t,e,n){let i=[];function r(){if(t.stepN%Yb)return;let{stepN:o,time:a,left:l,teams:c,allies:u}=t;i.push({stepN:o,time:a,left:l,teams:c,allies:u,riders:t.bikes.map(ky),walls:t.remnants.map(ky)});let h=o-gs*zy;if(!(h<=0)){for(;i[0].stepN<h;)i.shift();for(let d of e){let f=0;for(;f+1<d.length&&d[f+1][0]<=h;)f++;f&&d.splice(0,f)}for(let d=n.length-1;d>=0;d--)n[d].at<h&&n.splice(d,1)}}function s(o,a){let l=i.findLast(x=>x.stepN<=a);if(!l)return e;let{stepN:c,time:u,left:h,teams:d,allies:f}=l;Object.assign(o,{stepN:c,time:u,left:h,teams:d,allies:f});let m=[];for(let x of o.bikes)Py(x,l.riders[x.i],m);o.remnants=l.walls.map(x=>Py({},x,m)),m.sort((x,g)=>x.age-g.age||x.rider.i-g.rider.i);for(let x of m)Um(o.grid,x);return e.map(x=>x.filter(([g])=>g>c))}return{sample:r,seek:s}}var xs=["normal","elite","ace"],vl={normal:w("\u666E\u901A","Normal"),elite:w("\u7CBE\u82F1","Elite"),ace:w("\u738B\u724C","Ace")},Dy="normal",jb=[{normal:[0,0],elite:[2,0],ace:[2,1]},{normal:[0,0],elite:[2,0],ace:[0,3]},{normal:[0,0],elite:[5,0],ace:[5,5]}];function m0(t,e){let[n,i]=jb[t][e];return{normal:(t===2?11:4)-n-i,elite:n,ace:i}}function Ny(t){let{bikes:e,mode:n,squads:i,seed:r,difficulty:s}=t,o=Oo(r*136713+17^2781490191);function a(l,c=1,u=0){let h=l.filter(d=>d.i);for(let d=0;d<c+u&&h.length>1;d++){let[f]=h.splice(Math.floor(o()*h.length),1);f.skill=d<u?"ace":"elite"}}for(let l of e)l.skill="normal";if(n===0&&a(i[0]),s){let{elite:l,ace:c}=m0(n,s),u=n===0?i.slice(1):[e.slice(1)];for(let h of u)a(h,l,c)}else if(n===0)for(let l of i.slice(1))a(l);else if(n===2)a(e.slice(1,6)),a(e.slice(6));else if(t.archived)a(e);else for(let l of i[1])l.skill="elite";for(let l of e)l.elite=l.skill!=="normal",l.elite&&(l.name=(l.skill==="ace"?"\u2605 ":"\u2726 ")+l.name);t.elites=e.filter(l=>l.elite)}var{abs:qo,sign:Zb,min:Kb,max:Jb,hypot:g0,cos:$b}=Math;function Uy(t,e,n){let i=He(n.x,n.z),r=n.y<-1?t.layout.base:0,s=un(n.x,n.z),o=vt(s),a=n.f.x*o.dz-n.f.z*o.dx,l={s,p:o,dir:Zb(a)},c=0;for(let m of e){let x=g0(m.x-n.x,m.z-n.z);x<55&&qo(m.y-n.y)<7&&c++,x<25&&qo(qe(n,m))<14&&$b(m.yaw-n.yaw)>.75&&qo(m.y-n.y)<3&&!m.bank&&!n.bank&&!m.air&&!n.air?m.besideSince??(m.besideSince=t.time):m.besideSince=null}if(e.length<2||!c||i>127||qo(a)<.74||n.deck.axis||n.y-r>6&&!n.bank&&!n.air)return;let u=$(n.speed,43,52),h=$(i,27,86),d=[],f=[];for(let m of e){let x=g0(m.x-n.x,m.z-n.z);if(!(x<68||m.bank||m.air||m.deck.axis||qo(m.y-r)>1||m.task?.trap||qe(n,m)>-4&&x<140))for(let g=2;g<=14;g+=.5){let p=gl(l,g*u,h),y=p.x-m.x,_=p.z-m.z,v=g0(y,_),M=v/46+(1-(y*m.f.x+_*m.f.z)/Jb(1,v))*.55,T=g-M;if(T<-.5)continue;let E=qo(T-.42)+g*.12;if(f.push({b:m,q:p,t:g,slack:T,score:E}),T>.85)break}}f.sort((m,x)=>m.score-x.score);for(let{b:m,q:x,t:g,slack:p}of f){if(d.length>=Kb(2,e.length-c))break;if(d.some(_=>_.b===m||qo(_.t-g)<1.55))continue;let y=[x.x,x.z];m.task?.phase!=="relay"&&(m.decision=0),m.task={role:m.role,phase:"relay",goal:y,active:!0,boost:p<.24,coast:p>1.3,slow:!1},d.push({b:m,t:g})}}var{min:yl,max:eo,abs:_l,sin:Oy,cos:By}=Math,Ei=.05;function hd(t,e,n){return!e.alive||e.team===n.team||e.reply||e===t.me&&!t.autopilot?!1:t.mode===1||e.target===n||!e.target?.alive?!0:e.p.distanceToSquared(n.p)<=(45*kt)**2&&e.p.distanceToSquared(e.target.p)>=60**2}function to(t,e,n,i,r){let s=Oy(i),o=-By(i);return{x:t,y:e,z:n,dx:s,dz:o,v:r,fx:t+1.4*s,fz:n+1.4*o,tx:t-1.62*s,tz:n-1.62*o}}function Qb(t,e,n,i,r,s){let o=e.grid.get(mi(i.x,i.z));if(!o)return 16;let a=16,l=i.y!==n.y||t.air;for(let c of o){if(e.time-c.age>kt||r-c.to.age>kt+.14||c.rider===t&&t.distance+s-c.d<5.4)continue;let u=c.normal||c.to.normal;if(!(!u&&(_l(i.x-c.x)>5.8||_l(i.z-c.z)>5.8)))for(let h=0;h<(l?4:2);h++){let d=(h===0?(n.fx+i.fx)*.5:h===1?i.fx:h===2?i.x:i.tx)-c.x,f=(h===0?(n.fz+i.fz)*.5:h===1?i.fz:h===2?i.z:i.tz)-c.z,m=$((d*c.dx+f*c.dz)*c.inv,0,1),x=(h?i.y:(n.y+i.y)*.5)-c.y-(c.to.y-c.y)*m,g=d-c.dx*m,p=f-c.dz*m;if(u){let y=$(g*u.x+(x+.95)*u.y+p*u.z,0,ht);a=yl(a,(g-u.x*y)**2+(p-u.z*y)**2+(x+.95-u.y*y)**2)}else x<ht+.1&&x>-1.96&&(a=yl(a,g*g+p*p))}}return a}function Jc(t,e,n,i,r=!0,s=!1){let o=t.x,a=t.y,l=t.z,c=t.yaw,u=t.turn,h=t.speed,d=t.vy,f=t.air,m=t.brakeTime,x=t.energy,g=0,p=t.f.y,y=!1;if(n.jump){let v=o+t.f.x*5,M=l+t.f.z*5;y=!t.deck.axis&&nn(t,v,M,a+.1).height(v,M)<a-5}let _=[to(o,a,l,c,h)];_.clear=1/0,_.cost=0;for(let v=1;v<=i;v++){let M=_[v-1];n.jump&&v===(n.launch||1)&&!f&&(f=!0,d=y?3.4:15.8,x-=.32);let T=s?i:n.hold??(f?16:9),E=v<=n.delay?t.turn:v<=T&&n.steer||0,b=n.brake&&(s||v<=4&&m<.2),A=!b&&n.boost&&x>0,S=h;x+=Ei*(A?-.34:.088),m=b?m+Ei:0,h=ar(h,b,A,n.gas,Ei);let C=.42*S+.58*h,P=u+(E-u)*(E*u<0?.528:.3935),D=(.36*u+.64*P)*Kt(C,f,m)*Ei,O=c+D*.58;c+=D,u=P;let G=C*Ei*(f?1:Math.sqrt(eo(.52,1-p*p)));g+=G,o+=Oy(O)*G,l-=By(O)*G;let L=nn(t,o,l,a+(f?.12:1.55)).height(o,l),I=r&&!f&&L>a+.57&&!nn(t,o,l,a+1.55).contains(M.x,M.z);!f&&L<a-1.65&&(f=!0,d=$(d,-7,8)),f?(a+=(d-13*(Ei+1/120))*Ei,d-=26*Ei,a<=L&&d<0&&(a=L,f=!1,d=p=0)):(d=(L-a)/Ei,p=(L-a)/G,a=L);let R=to(o,a,l,c,h);if(_.push(R),!r)continue;let V=He(o,l),B=Qb(t,e,M,R,e.time+v*Ei,g);if(B<.96||V<ct+1||e.district!==3&&(I||ad(t,o,l,a,R.dx,R.dz))){_.clear=v*Ei;break}B<4.84&&(_.cost+=(4.84-B)*(v<9?.22:.08)),V<22&&(_.cost+=(22-V)*.025)}return _}function Fy(t,e,n,i,r){let s=t.fx-e.tx,o=t.fz-e.tz;if(_l(s)>5||_l(o)>5)return 0;let a=n.tx-e.tx,l=n.tz-e.tz,c=$((s*a+o*l)/(a*a+l*l+1e-6),0,1),u=(s-a*c)**2+(o-l*c)**2;if(u>r)return 0;let h=t.y-e.y-(n.y-e.y)*c;if(h<-1.84||h>ht*ii((i+1-c)*n.v*Ei))return 0;let d=_l(t.dx*n.dz-t.dz*n.dx);return d<.48?0:yl(1,(d-.43)*3.6)*(1-.46*u/r)}function $c(t,e,n=!1){let i=0,r=0,s=0,o=1/0,a=n?eo(t.length,e.length):yl(t.length,e.length),l=n?5.1**2:3.4**2;for(let c=1;c<a;c++){let u=t[c]||t[t.length-1],h=e[c]||e[e.length-1],d=(h.x-u.x)**2+(h.z-u.z)**2;if(d>(c*3+6)**2)continue;t[c]&&e[c]&&d<l&&_l(u.y-h.y)<2.2&&(s=eo(s,(1-d/l)*eo(.16,1.35-c*.069)));let f=yl(c,c+1-Math.floor((Math.sqrt(d)-5)/3.2),t.length-1,e.length-1);for(let m=1;m<=f;m++){let x=c-m,g=e[c]&&Fy(h,t[m-1],t[m],x,n?4.5:1.8);g&&(o=yl(o,c*Ei),i=eo(i,g*eo(.15,1.44-c*.057)*(x<5?1.32:1)));let p=t[c]&&Fy(u,e[m-1],e[m],x,n?4.5:2.9);p&&(r=eo(r,p*eo(.18,1.52-c*.077)))}}return{attack:i,risk:r,body:s,at:o}}var{abs:pr,min:Sl,max:bi,hypot:Qc,atan2:eu,cos:eC,sin:tC}=Math,mr=(t,e)=>br((e-t.s)*t.dir+cn/2,cn)-cn/2,Tl=t=>!t.bank&&!t.air&&!t.deck.axis&&pr(t.y)<.1,dr=(t,e)=>{let n=vt(t);return[n.x+e*n.dx,n.z+e*n.dz]},wl=(t,e)=>Qc(e[0]-t.x,e[1]-t.z),Yo=(t,e,n)=>n*(t.f.x*e.dz-t.f.z*e.dx);function Vy(t,e){let n=He(t.x,t.z),i=t.rimTrace;if(n>36||t.y<-.5||t.deck.axis||n>24&&!i){i&&(t.rimTrace=t.rimRun=null);return}let r=t.bank?.s??un(t.x,t.z),s=vt(r),o=Yo(t,s,1),a=t.bank?.dir??Math.sign(o);if(!t.bank&&(pr(o)<.63||n>24&&pr(o)<.9)){t.rimTrace=t.rimRun=null;return}let l=i?mr(i,r):0;!i||i.dir!==a||l<0||l>10?(l=0,i=t.rimTrace={s:r,dir:a,start:e.time,entries:0,progress:0,street:0}):i.progress+=l,t.bank&&!i.up&&i.entries++,i.up=!!t.bank,i.s=r,i.age=e.time-i.start,i.street=!t.bank&&!t.air&&n<=24&&pr(o)>.93?i.street+l:0;let c=i.entries>=2&&i.progress>48,u=i.street>138,h=e.mode!==1&&t.bank?.age>2.5;t.rimRun=c||u||h?i:null}var tu=t=>t.rimRun||t.bank;function nC(t,e){let n=Sl(e,t.energy/.34);return 45*e+bi(0,t.speed-45)*Sl(n+.33,e)+bi(0,e-n)*2.1}function Hy(t,e){let n=tu(e),i=un(t.x,t.z),r=He(t.x,t.z),s=vt(i),o=Yo(t,s,n.dir),a=mr(n,i);if(r<82&&a>30&&a<224&&o>.48){let c=bi(.3,(r-ct)/20);return{i:t.i,s:i+n.dir*bi(16,(r-ct)*1.85),t:c,score:c+a/47,ready:!0}}let l;for(let c=1.5;c<=30;c+=.5){let u=n.s+n.dir*(nC(e,c)+96),h=dr(u-n.dir*58,40),d=wl(t,h),f=(h[0]-t.x)/bi(1,d),m=(h[1]-t.z)/bi(1,d),x=vt(u-n.dir*58),g=$(n.dir*(f*x.dz-m*x.dx),-1,1),p=d/46+1.46+(1-t.f.x*f-t.f.z*m)*.48+(1-g)*.44;if(p>c+.16)continue;let y=p+pr(c-p)*.65+(1-g)*.3;if((!l||y<l.score)&&(l={i:t.i,s:u,t:c,score:y,start:h}),c>p+1)break}return l}function x0(t,e,n,i,r,s){let o=n-t||1e-8,a=i-e||1e-8,l=(r.x0-s-t)/o,c=(r.x1+s-t)/o,u=(r.z0-s-e)/a,h=(r.z1+s-e)/a,d=bi(0,Sl(l,c),Sl(u,h));return d<Sl(1,bi(l,c),bi(u,h))?d:1/0}function nu(t,e){if(!t.layout.cuts.length||!Tl(t))return e;let[n,i]=e,r=1/0,s;for(let c of t.layout.cuts){let u=x0(t.x,t.z,n,i,c,10);u<r&&(r=u,s=c)}if(!s)return e;let o=[s.x0-25,s.x1+25].flatMap(c=>[s.z0-25,s.z1+25].map(u=>[c,u])),a=e,l=1/0;for(let[c,u]of o){let h=Qc(c-t.x,u-t.z);if(!(h<9||x0(t.x,t.z,c,u,s,2)<1))for(let[d,f]of o){if(c!==d&&u!==f||x0(d,f,n,i,s,4)<1)continue;let m=1-((c-t.x)*t.f.x+(u-t.z)*t.f.z)/h,x=h+Qc(c-d,u-f)+Qc(d-n,f-i)+m*20;x<l&&(l=x,a=[c,u])}}return a}function Ml(t,e,n,i,r,s=!1){r=nu(t,r),(!t.task?.rim||t.task.phase!==i)&&(t.plan=t.counter=t.cut=t.shortcut=null,t.decision=0),t.role=n,t.target=e,t.task={role:n,phase:i,active:!0,rim:!0,goal:r,boost:s},t.aim=r}function Gy(t,e,n){let i=t.me,r=tu(i),s=e.rimPlan;if(!r||r.age<.2){if(s){e.rimPlan=null;for(let p of n)p.task?.rim&&(p.rimExitUntil=t.time+1.5,p.task=null),p.huntOrder=p.plan=p.counter=p.rimJump=null,p.decision=0}return!1}if(!s&&!i.rimRun&&r.age<2.5&&n.some(p=>p.p.distanceToSquared(i.p)<67**2))return!1;if(s&&t.stepN%12!==1&&n.length===e.size&&n.every(p=>!!p.bank==!!p.ridingRim))return!0;e.crossing=null,e.runner=null;let o=n.filter(Tl),a=n.filter(p=>p.bank&&p.bank.dir===r.dir&&mr(r,p.bank.s)>6&&mr(r,p.bank.s)<260&&(!i.rimRun||p.bank.age<5.2)).sort((p,y)=>y.bank.age-p.bank.age)[0],l=s?.gate;l&&(!o.some(p=>p.i===l.i)||t.time>l.until||mr(r,l.s)<19)&&(l=null);let c=o.map(p=>Hy(p,i)).filter(Boolean).sort((p,y)=>p.score-y.score),u=o.find(p=>p.i===l?.i),h=c.find(p=>p.ready&&p.i!==l?.i);if(u&&l.ready){let p=He(u.x,u.z);(l.depth==null||p<l.depth-2)&&(l.depth=p,l.progress=t.time),h&&t.time-l.progress>.85&&(l=null)}let d=h&&(!l||!l.ready&&l.until-t.time>h.t+.55);if(a)l=null;else if(d||!l){let p=d?h:c[0];p&&(l={...p,until:t.time+p.t+1.55})}e.rimPlan={gate:l};let f=l?.i??a?.i,m=c.find(p=>p.i!==f),x=o.filter(p=>p.i!==f&&p.i!==m?.i),g=dr(r.s+r.dir*35,34);x.sort((p,y)=>wl(p,g)-wl(y,g));for(let p of n)if(p.ridingRim=!!p.bank,p.air||(p.rimJump=null),p.air&&p.rimJump)Ml(p,i,"seal","rimVault",dr(r.s+r.dir*65,52));else if(p.bank){let y=a===p;Ml(p,i,y?"cross":"seal",y?"rimSweep":"rimReturn",dr(p.bank.s+p.bank.dir*48,y?0:30))}else if(p.y<-1&&!p.air&&t.layout.base<0)Ml(p,i,"runner","rimClimb",dr(r.s+r.dir*180,58));else if(!Tl(p))p.task?.rim&&(p.task=null);else if(p.i===l?.i){let y=l.start||dr(l.s,ct);Ml(p,i,"runner","rimEntry",y,wl(p,y)>67)}else if(p.i===m?.i){let y=m.start||dr(m.s,41);Ml(p,i,"reserve","rimRelay",y,wl(p,y)>80)}else{let y=x[0]===p,_=dr(r.s+r.dir*(y?34:95),y?33:61);Ml(p,i,y?"catch":"seal",y?"rimLanding":"rimGuard",_,wl(p,_)>72)}return!0}function Wy(t,e,n=t.task.phase==="rimSweep"){let i=t.bank,r=tu(e),s=mr(r,i.s);if(!n||i.dir!==r.dir||s<6||s>e.speed*(kt-.5)){let l=i.dir===r.dir&&s<0&&s>-28;return{gas:!0,steer:i.dir,jump:l&&t.jumpLock<=0&&t.energy>=.32}}let o=i.age<2.1||(i.age-2.1)%3.1>1.48,a=fn(t)&&(s<45||o&&e.y>16.5&&i.age>1.05);return{gas:!0,steer:o?-i.dir:0,boost:a}}function Xy(t,e){if(!t.task?.rim)return null;let n=e.me,i=tu(n);if(t.bank)return Wy(t,n);if(t.air&&t.rimJump)return{gas:!0,steer:t.rimJump.steer};if(!Tl(t))return null;let r=He(t.x,t.z),s=un(t.x,t.z),o=vt(s),a=mr(i,s),l=t.squad.rimPlan.gate;if(!l||l.i!==t.i||a<14||a>242){if(r>74)return null;let c=Yo(t,o,1)<0?-1:1,h=c!==i.dir||a<-94||a>265?110:t.task.phase==="rimLanding"?35:t.task.phase==="rimRelay"?67:52,d=$(eu(r-h,29),-1.08,.42),f=eu(-t.f.x*o.dx-t.f.z*o.dz,Yo(t,o,c)),m=Kt(t.speed,!1,t.brakeTime),x=o.bend?c*t.speed/(qt-r)/m:0,g=$(c*(f-d)*2.1-.27*t.turn+x,-1,1);return{gas:a<185||c!==i.dir,steer:g,brake:f>.72&&r<30&&t.speed>31||a>220&&a<360&&c===i.dir&&r>36&&t.speed>33}}return qy(t,n,l,r,s,o,a)}function qy(t,e,n,i,r,s,o){let a=tu(e);if(!n.ready&&i<86&&o>25&&o<220&&(pr(mr(a,n.s)-o)<122||Yo(t,s,a.dir)>.65)&&(n.ready=!0),!n.ready||i>97||t.bankLock>.1)return null;let l=eu(-t.f.x*s.dx-t.f.z*s.dz,Yo(t,s,a.dir)),c=a.dir*(l-(e.rimRun&&!e.bank?.73:.46)),u=eu(tC(c),eC(c)),h=Kt(t.speed,!1,t.brakeTime),d=s.bend?a.dir*t.speed/bi(50,qt-i)/h:0,f=$(u*2.15-t.turn*.32+d,-1,1);return t.aim=dr(r+a.dir*bi(9,(i-ct)*1.92),ct),{gas:!0,steer:f,boost:fn(t)&&pr(u)<.38&&(t.speed<41||o<39),brake:pr(u)>1.05&&t.speed>34&&i>21}}function Yy(t,e){let n=e.rimRun;if(!n||t.mode===1)return;let i=n.plan;if(i&&(!i.b.alive||i.b===t.me&&!t.autopilot)&&(i=n.plan=null),t.stepN%6!==1)return i?.order;let r=()=>{i.b.retryRim=t.time+.9,n.plan=null};if(!i){let u=1/0;for(let h of t.bikes){if(!hd(t,h,e)||!Tl(h)||h.retryRim>t.time)continue;let d=Hy(h,e);if(!d)continue;let f=d.score+(h.target===e?0:2);f<u&&(u=f,i={b:h,bid:d,until:t.time+d.t+2.5})}if(!i)return;n.plan=i}let{b:s,bid:o}=i,a,l,c;if(s.bank){let u=mr(n,s.bank.s);if(s.bank.dir!==n.dir||u<6||u>270||s.bank.age>3.2)return r();l=dr(s.bank.s+48*n.dir,0),c="rimSweep",a=Wy(s,e,!0)}else{if(!Tl(s)||t.time>i.until||mr(n,o.s)<16)return r();let u=He(s.x,s.z),h=un(s.x,s.z),d=mr(n,h);if(d>14&&d<242&&(a=qy(s,e,o,u,h,vt(h),d)),l=a?s.aim:nu(s,o.start||dr(o.s,ct)),c="rimEntry",!a){let f=l[0]-s.x,m=l[1]-s.z,x=eu(f*s.r.x+m*s.r.z,f*s.f.x+m*s.f.z);a={steer:$(x*2-.2*s.turn,-1,1),gas:!0,brake:pr(x)>1,boost:pr(x)<.6&&fn(s)&&Qc(f,m)>65}}}return si(s,t,a,31,null,!0)!==1/0?r():i.order={b:s,key:a,phase:c,goal:l}}function jy(t,e,n){let i=t.intent,r=!t.bank&&t.task.phase!=="rimEntry",s=[],o=(u,h=!1)=>{let d=[to(t.x,t.y,t.z,t.yaw,t.speed)],f=1/0,m=!1,x=0,g=u.jump?t.bank?110:84:t.air?bi(36,84-Math.floor((e.time-(t.takeoff?.time??e.time))*60)):r?47:36;if(si(t,e,u,g,_=>{d.push(to(_.x,_.y,_.z,_.yaw,_.speed)),r&&(_.bank&&(m=!0),f=Sl(f,He(_.x,_.z)),_.grind>0&&x++)},!0)!==1/0||m)return!1;d.clear=1/0,d.cost=0;let y=(h?0:1+pr(u.steer-i.steer))+(u.brake?1.4:u.jump?3.5:0)+bi(0,21-f)*1.3+x*2;return s.push({k:u,path:d,cost:y,merit:-y,best:0,cover:[],original:h}),y<2},a=o(i,!0);if(!r)return s.length?s:null;if(a&&!n.some(u=>u!==t&&!u.bank&&u.p.distanceToSquared(t.p)<28**2))return s;let l=vt(un(t.x,t.z)),c=Yo(t,l,1)>0?1:-1;for(let u of[c,.5*c,0,-.55*c])o({gas:!0,steer:u}),!t.air&&(u===c||u===0)&&o({gas:!0,steer:u,brake:!0}),!a&&!t.air&&t.jumpLock<=0&&t.energy>=.32&&o({gas:!0,steer:u,jump:!0});return s.length?s.sort((u,h)=>u.cost-h.cost).slice(0,5):null}var{abs:Pr,sin:jo,cos:io,atan2:vs,hypot:Zo,sign:iC}=Math,no=1/120,y0=50/Kt(25,!1,0),Zy=()=>{},Ky=t=>{t.alive=!1},iu=t=>!t.air&&!t.bank&&!t.deck.axis;function rC(t){let e=t.points,n=0,i=0;for(let d of e)n+=d.x,i+=d.z;n/=e.length,i/=e.length;let r=0,s=0,o=0,a=0,l=0;for(let d of e){let f=d.x-n,m=d.z-i,x=(f*f+m*m)/2;r+=f*f,o+=m*m,s+=f*m,a+=f*x,l+=m*x}let c=r*o-s*s;if(c<1)return!1;n+=(a*o-l*s)/c,i+=(l*r-a*s)/c;let u=1/0,h=0;for(let d of e){let f=Zo(d.x-n,d.z-i);u=Math.min(u,f),h=Math.max(h,f)}return h-u>Math.max(1,h*.075)||h>48||u<5?!1:(t.x=n,t.z=i,t.r=(u+h)*.5,!0)}function Jy(t){if(!iu(t)||t.speed>32||Pr(t.turn)<.08&&!(t.grind&&t.circle)){t.circle&&(t.circle=t.orbit=null);return}let e=iC(t.turn)||t.circle.dir,n=t.circle;(!n||n.dir!==e||Pr(n.y-t.y)>.1)&&(n=t.circle={dir:e,y:t.y,yaw:t.yaw,arc:0,points:[]}),n.arc+=e*vs(jo(t.yaw-n.yaw),io(t.yaw-n.yaw)),n.yaw=t.yaw;let i=n.points;for(i.push({x:t.x,z:t.z,arc:n.arc});i.length>125||i.length>1&&n.arc-i[1].arc>=Ft;)i.shift();t.orbit=n.arc-i[0].arc>=Ft&&rC(n)?n:null,t.orbit||(n.bike=n.jump=n.line=n.crossing=null)}function $y(t,e,n){let i=e.x-t.x,r=e.z-t.z,s=t.speed,o=t.yaw,a=t.turn;for(let l=0;l<113;l++)a=rr(a,n,a*n<0?15:10,no),s=ar(s,!0,!1,!1,no),o+=a*Kt(s,!0,0)*no,i-=jo(o)*s*no,r+=io(o)*s*no;return{forward:i*jo(o)-r*io(o),side:i*io(o)+r*jo(o),yaw:o}}var v0=$y({x:0,z:0,speed:25,turn:0,yaw:0},{x:0,z:0},-.91);function sC(t,e,n,i){let r=Js(t);r.wallStart=new Q;let s={steer:n.dir,brake:!0},o=!1;for(let a=0;a<325;a++){if(r.previewTime=e.time+a*no,r.wallStart.copy(r.p).addScaledVector(r.u,.85),cr(r,no,!a||r.air?i:s,Zy,Ky),!r.alive||(Uc(r,e,no,Zy,Ky),!r.alive||r.bank||Pr(r.y-n.y)>6))return!1;if(!r.air&&!o){if(a<136||Zo(r.x-n.x,r.z-n.z)>=n.r)return!1;o=!0}}return o}function oC(t,e,n){let i=-.91*n.dir,r=(n.r-1.1)*n.dir;for(let s=0;s<3;s++){let o=$y(t,n,i),a=o.side-r;if(Pr(a)<.065&&o.forward>-.42&&o.forward<1.05){let l={steer:i,brake:!0,jump:!0};return sC(t,e,n,l)?l:void 0}if(i=$(i+a/6.7,-1,1),i*n.dir>-.53)return}}function aC(t,e,n,i){let r=e.speed/n.r,s=$((Ft/r-kt)*.52,.112,.47),o=vs(e.z-n.z,e.x-n.x),a=0,l=3.5,c,u;for(let d=0;d<9;d++){let f=(a+l)*.5,m=o+n.dir*r*(f+s);u=[n.x+n.r*io(m),n.z+n.r*jo(m)];let x=u[0]-t.x,g=u[1]-t.z;c=vs(x*t.r.x+g*t.r.z,x*t.f.x+g*t.f.z),45*f+(t.speed-45)*(1-Math.exp(-3.2*f))/3.2<Zo(x,g)+(1-io(c))*12?a=f:l=f}let h={steer:$(c*2.7-t.turn*.16,-1,1),gas:!0,brake:Pr(c)>1.05};if(!(si(t,i,h,20,null,!0)!==1/0&&(h.brake||(h.brake=!0,si(t,i,h,20,null,!0)!==1/0))))return{b:t,key:h,goal:u,phase:"orbitGap"}}function lC(t,e,n,i){if(!hd(e,t,n)||!iu(t)||Pr(t.y-i.y)>.2||t.retryOrbit>e.time)return 1/0;let r=i.x-t.x,s=i.z-t.z,o=Zo(r,s);if(i.r>y0&&o<i.r-2)return o-i.r;if(t.jumpLock>0||t.energy<.32||o<Math.max(25,i.r+8)||o>(i.arc<2*Ft?155:760))return 1/0;let a=(r*t.f.x+s*t.f.z)/o;return o<48&&a<.88?1/0:o+(1-a)*39+(t.target===n?0:35)}function Qy(t,e){let n=e.orbit;if(!n||e.bank||e.air||e.speed>32||e.turn*n.dir<.08&&!e.grind)return;if(!n.bike&&t.stepN%6===1){let g=1/0;for(let p of t.bikes){let y=lC(p,t,e,n);y<g&&(g=y,n.bike=p)}}let i=n.bike;if(!i)return;function r(){i.retryOrbit=t.time+.75,n.bike=n.jump=n.line=n.crossing=null}if(!i.alive||i===t.me&&!t.autopilot)return r();let s=[n.x,n.z],o=n.r>y0;if(o&&iu(i)&&Zo(n.x-i.x,n.z-i.z)<n.r)return n.jump=null,(n.crossing?.b!==i||t.stepN%6===1)&&(n.crossing=aC(i,e,n,t)),n.crossing??r();if(n.jump){if(t.time-n.jump.at>3.35||o&&!i.air)return r();let g=i.air?n.jump.air:n.jump.turn;return{b:i,key:g,phase:"orbitCut",goal:s}}if(!iu(i)||Pr(i.y-n.y)>.2||i.energy<.32||i.jumpLock>0)return r();let a=n.x-i.x,l=n.z-i.z,c=Zo(a,l),u=vs(a*i.r.x+l*i.r.z,a*i.f.x+l*i.f.z),h=.26-v0.forward,d=n.r-1.1-v0.side,f=(i.speed-25)*.083,m=o?0:n.dir*(v0.yaw+vs(d,h)),x=c-f*io(m)-(o?n.r+17:Zo(h,d));if(x<-.9||x<8&&Pr(u-m)>.37)return r();if(x<1.1){let g;if(o){let p={steer:0,brake:!0,jump:!0};si(i,t,p,85,null,!0)===1/0&&(g=p)}else g=oC(i,t,n);if(g)return n.jump={at:t.time,air:{steer:g.steer,brake:!0},turn:{steer:n.dir,brake:!0}},{b:i,key:g,phase:"orbitCut",goal:s}}if(t.stepN%6===1||!n.line){if(c>68){s=nu(i,s);let E=s[0]-i.x,b=s[1]-i.z;u=vs(E*i.r.x+b*i.r.z,E*i.f.x+b*i.f.z)}let g=i.speed*jo(m)/c/Kt(i.speed,!1,i.brakeTime),p=$((u-m)*2.4+.98*g-.2*i.turn,-1,1),y=n.dir*(vs(e.z-n.z,e.x-n.x)-vs(-l,-a)),_=br(y+x/36*e.speed/n.r,Ft),v=!o&&x>3&&x<75,M=v&&(_<1.55||_>5.65),T={steer:p,brake:Pr(u)>.87||M,gas:c>105||v&&_>3.78&&!M};if(si(i,t,T,Math.max(14,Math.min(31,x*1.35+15)),null,!0)!==1/0)return r();n.line=T}return{b:i,key:n.line,phase:"orbitEntry",goal:s}}function e_(t,e,n){let i=n.orbit;if(!i)return!1;if(t.stepN%12!==1&&t.squads[1].size===e.length)return!0;for(let r of e){if(r.reply||!iu(r)||Pr(r.y-i.y)>.2)continue;let s=vs(r.z-i.z,r.x-i.x)+.74*i.dir,o=48+7*r.i+(i.r>y0?i.r:0),a={x:i.x+o*io(s),z:i.z+o*jo(s)};Nh(a,22),r.task?.phase!=="orbitGuard"&&(r.plan=r.cut=r.counter=null,r.decision=0),r.role="seal",r.target=n,r.task={active:!0,phase:"orbitGuard",goal:nu(r,[a.x,a.z]),coast:!0}}return!0}var{max:zr,min:_0,abs:Dn,sin:M0,cos:Ko,sign:cC,hypot:uC,atan2:fC}=Math,ro=(t,e)=>uC(t.x-e.x,t.z-e.z),Al=3.6,ru=t=>!t.air&&!t.bank&&t.energy>=.32&&t.jumpLock<=0;function hC(t,e,n){let i=t.squads[1],r=i.habits??(i.habits={fits:{},samples:0}),s=t.stepN-(r.tick??-1e3);if(s>=48){if(s<=66){let a=0;for(let c of r.cases){let u=c.path[Math.round(s/6)],h=(u.x-e.x)**2+(u.z-e.z)**2+1.6*(u.y-e.y)**2;c.fit=1/(1+h*.22+3*(1-u.dx*e.f.x-u.dz*e.f.z)),a+=c.fit}let l=a/r.cases.length;for(let c of r.cases)r.fits[c.id]=(r.fits[c.id]||0)*.86+(c.fit-l)*.14;r.samples++}r.tick=t.stepN,r.cases=n}let o=$((r.samples-22)/12,0,1);if(o)for(let a of n)a.weight*=$(1+o*2.9*(r.fits[a.id]||0),.52,2.1)}function dC(t,e){let n=[];function i(r,s,o,a={}){let l=Jc(e,t,{steer:s,gas:!0,...a},23,!1);n.push({id:r,path:l,weight:o})}if(i("coast",e.turn,1.65,{boost:e.boost,brake:e.braking}),i("straight",0,1.25),t.difficulty==="elite")return i("left",-1,.83,{hold:15}),i("right",1,.83,{hold:15}),ru(e)&&i("vault",e.turn,1.1,{jump:!0,launch:1}),n;for(let r of[-1,1]){let s=r<0?"left":"right";i(s,r,.83,{hold:15}),i(s+"Soft",.52*r,.58),e.air||(i(s+"Brake",r,.74,{brake:!0,hold:13}),i(s+"Late",r,.62,{delay:4,hold:15}))}if(e.energy>.14&&i("sprint",0,.78,{boost:!0}),!e.air){let r=zr(e.jumpLock,(.32-e.energy)/.088,0);if(r<.75){let s=1+Math.ceil(r*20);i("vault",e.turn,1.1,{jump:!0,launch:s}),i("lateVault",0,.8,{jump:!0,launch:zr(s,5)})}}return hC(t,e,n),n}function t_(t,e){let n=e[0]-t.x,i=e[1]-t.z;return $(fC(n*t.f.z*-1+i*t.f.x,n*t.f.x+i*t.f.z)*2-t.turn*.12,-1,1)}function pC(t,e,n){let i=t.squads[1];if(!(i.habits?.samples>=80)||e.length<2||n.air||n.bank||n.deck.axis)return null;let r,s=1/0,o=i.sprint;for(let a of e){if(a.skill==="normal")continue;let l=o?.i===a.i&&o.until>t.time;if(!l&&i.recoverUntil>t.time||a.bank||a.air||a.deck.axis||Dn(a.y-n.y)>2||Ko(a.yaw-n.yaw)<.84||a.energy<(l?.16:.34))continue;let c=qe(n,a),u=Dn(et(n,a));if(c<-24||c>7||u<2.4||u>17||!e.some(f=>f!==a&&ru(f)&&!f.deck.axis&&Dn(f.y-n.y)<3&&ro(f,n)<46))continue;let d=Dn(2-c)+Dn(5-u)*.7-a.energy*4;d<s&&(r=a,s=d)}return r&&!(o?.i===r.i&&o.until>t.time)&&(i.sprint={i:r.i,until:t.time+1.25},i.recoverUntil=t.time+2.25),r}function mC(t,e,n,i,r){if(e.reply){let I=e.reply.key,R=Jc(e,t,I,24,!1,!0);return[{k:I,path:R,cost:0,merit:0,best:0,cover:[],original:!0}]}if(e.rimDrive){let I=jy(e,t,i);if(I)return I}let s=t.me,o=e.intent.jump&&(e.air||e.jumpLock>0||e.energy<.32)?{...e.intent,jump:!1}:e.intent,a=ro(e,s),l=qe(s,e),c=et(s,e),u=Ko(e.yaw-s.yaw),h=e.task?.active?e.task:null,d=h?.phase,f=d==="leap"||d==="dropCut"||d==="spring"||d==="post"||d==="peel"||d==="vault"||h?.drive,m=n&&a<57&&Dn(e.y-s.y)<8&&!f&&!e.deck.axis&&!s.bank,x=r||fn(e),g=cC(c)||(e.i%2?1:-1),p=u>.48&&l<10&&Dn(c)<30,y=m&&p&&!e.air&&!s.air&&!s.deck.axis&&l>-45,_=e.besideSince==null?0:t.time-e.besideSince,v=y&&_>1.2,M=y&&i.length===1&&_>1.8,T=M&&!e.boost&&e.energy<.7&&s.jumpLock<.8,E=v&&(M?!T:(_-1.2)%4.2<2.45),b=E&&l>-5&&ru(e),A=g*(E?3.2:s.jumpLock>1?6:8.5),S=h?t_(e,h.goal):o.steer??0;if(y){let I=l+20+Dn(c)*.24;S=t_(e,[s.x+M0(s.yaw)*I+Ko(s.yaw)*A,s.z-Ko(s.yaw)*I+M0(s.yaw)*A])}let C=[];function P(I,R=!1){if(I.jump&&!ru(e)&&!R)return;let V=Jc(e,t,I,I.jump?32:e.air?26:20),B=V.clear;if(B<=.64&&C.some(ue=>ue.path.clear>.75))return;let te=n&&a<67&&Dn(e.y-s.y)<8,se=_0(V.cost,8)*.7,Te=0;B!==1/0&&(Te=I.jump||e.air||B<.63?56+zr(0,1.6-B)*110:(1.05-B)*22,se+=Te);let pe=Dn((I.steer||0)-(o.steer||0));se+=Dn((I.steer||0)-e.turn)*.35,se+=Dn((I.steer||0)-S)*(y?2:1.18),R||(se+=(f?48:m?.65:5)+pe*(y?.18:.68)),I.brake&&(se+=.64),I.jump&&!h?.jump&&(se+=s.air&&(i.length<=3||e.role!=="catch")?48:12),r&&y&&!I.boost?se+=4.5:T&&I.boost?se+=18:v&&!E&&I.boost&&e.energy<.72&&(se+=5),y&&x&&!I.boost&&l<7&&Dn(S)<.65&&(se+=2.85),y&&!I.boost&&!I.gas&&(se+=1.4),I.boost&&(!y||l>=7)&&!o.boost&&(se+=.85);let ee=[],q=0,de=0,re=0;if(te&&B>.2){for(let{path:ue,weight:_e}of n){let{attack:De,risk:N,body:Oe,at:Ue}=$c(V,ue),ke=zr(N,Oe*.92);de=zr(de,ke),q+=_e*ke;let Ae=_e*De*(Ue<.6?1.35:1);re+=Ae,ee.push(Ae)}if(se+=(q*3.8+de*6.5)*(e.air||e.jumpLock>0?1.2:b?.5:1),y&&l<5){let ue=_0(9,V.length-1),_e=V[ue],De=n[1].path[ue],N=((_e.z-De.z)*De.dx-(_e.x-De.x)*De.dz)*g;se+=zr(0,(E?2.9:5.4)-N)*1.15,E&&(se+=zr(0,N-3.7)*(M?3.5:b?2:.85))}}C.push({k:I,path:V,cost:se,obstruction:Te,cover:ee,best:re,original:R,merit:re*Al-se})}if(P(o,!0),e.bank||e.deck.axis||d==="dropCut")return C;let D=C[0]?.path.clear<.72||o.jump||e.air,O=i.some(I=>I!==e&&ro(e,I)<50);if(!m&&!D&&!O)return C;y&&P({gas:!0,steer:S,boost:x&&l<9});for(let I of m||D?[-1,-.65,-.33,0,.33,.65,1]:[-1,0,1])P({gas:!0,steer:I}),x&&(m||D)&&P({gas:!0,boost:!0,steer:I}),e.speed>29&&e.brakeTime<.18&&(D||Dn(I)>.5||I===0)&&P({gas:!0,brake:!0,steer:I});if(ru(e)&&(o.jump||D||s.air||O||C.every(I=>I.merit<-3)))for(let I of[-1,0,1])P({gas:!0,jump:!0,steer:I});if(C.every(I=>I.path.clear<.53))for(let I of C){let R=I.k.jump?80:35,V=O?[I.path[0]]:null,B=si(e,t,I.k,R,V?te=>V.push(to(te.x,te.y,te.z,te.yaw,te.speed)):null);V&&V.length>I.path.length&&(V.clear=I.path.clear,I.path=V),I.rescue=B===1/0;let J=B===1/0?_0(I.obstruction*.06,18):98+(1-B/R)*90;I.cost+=J-I.obstruction,I.merit=I.best*Al-I.cost}C.sort((I,R)=>R.merit-I.merit);let L=[C[0]];for(let I of C.slice(1)){if(L.length>=5)break;!I.original&&L.some(R=>Dn(R.k.steer-I.k.steer)<.3&&!!R.k.jump==!!I.k.jump&&!!R.k.brake==!!I.k.brake)||L.push(I)}if(O&&i.some(I=>I!==e&&ro(e,I)<33))for(let I of[R=>R.k.jump,R=>R.k.brake,R=>R.original,R=>Dn(R.k.steer)<.1]){let R=C.find(V=>V.path.clear===1/0&&I(V));R&&!L.includes(R)&&L.push(R)}return L}function n_(t,e,n){let i=e.map(()=>[]);for(let u=1;u<t.length;u++)for(let h=0;h<u;h++){if(ro(t[u],t[h])>79)continue;let d=e[u].map(f=>e[h].map(m=>{let{attack:x,risk:g,body:p}=$c(f.path,m.path,!0);return 145*zr(x,g,p)}));i[u].push({j:h,penalty:d})}let r=[],s=Array.from({length:t.length+1},()=>Array(n).fill(0)),o=[0];for(let u=t.length-1;u>=0;u--)o[u]=(o[u+1]||0)+e[u][0].merit;let a=-1/0,l;function c(u,h){if(u===t.length){h>a&&(a=h,l=r.slice());return}if(!(h+o[u]<=a))for(let d=0;d<e[u].length;d++){let f=e[u][d],m=h-f.cost;for(let x of i[u])m-=x.penalty[d][r[x.j]];if(!(m+Al*f.best+(o[u+1]||0)<=a)){for(let x=0;x<n;x++){let g=s[u][x],p=zr(g,f.cover[x]||0);s[u+1][x]=p,m+=(p-g)*Al}r[u]=d,c(u+1,m)}}}return c(0,0),l.map((u,h)=>e[h][u])}function gC(t,e,n,i){if(e.yieldUntil>t.time)return!1;let r=e.crossing;if(r&&r.until>t.time&&r.size===n.length&&Ko(i.yaw-r.yaw)>.88)return!0;if(e.crossing=null,n.length<3||i.air||i.bank)return!1;if(!n.some(o=>o.task?.active&&o.task.phase==="dropCut")){let o=n.some(c=>c.task?.active&&c.task.phase==="shadow"&&ro(i,c)<12&&Ko(c.yaw-i.yaw)>.8),a=n.some(c=>c.task?.active&&c.task.phase==="cover"&&qe(i,c)>12);if(!o||!a||!n.some(c=>{if(!c.task?.active||c.task.phase!=="cut")return!1;let u=M0(c.yaw-i.yaw)*c.speed,h=-et(i,c)/u;return Dn(u)>22&&h>0&&h<.7&&qe(i,c)+Ko(c.yaw-i.yaw)*c.speed*h>(h+.07)*i.speed}))return!1}return e.crossing={until:t.time+1.6,yaw:i.yaw,size:n.length},!0}function xC(t,e){let n=[];for(let i of e){let r=Jc(i,t,i.intent,10);if(!i.bank&&r.clear<.42&&si(i,t,i.intent,23)!==1/0)return!0;for(let s of n){let{body:o,attack:a,risk:l}=$c(r,s,!0);if(Math.max(o,a,l)>.42)return!0}n.push(r)}return!1}function vC(t,e,n,i){let r=!t.bank&&!t.air&&e.time<t.rimExitUntil&&He(t.x,t.z)<22;if(!r&&!t.bank&&n.path.clear>.68&&!t.grind||si(t,e,n.k,r?48:32,null,!0)===1/0)return;let o=[],a=fn(t),l=t.jumpLock<=0&&!t.air&&t.energy>=.32,c=i&&ro(t,e.me)<60;for(let u of[-1,1,0]){let h=[{gas:!0,steer:u,brake:!0},{gas:!0,steer:u}];a&&h.push({gas:!0,steer:u,boost:!0}),l&&h.push({gas:!0,steer:u,jump:!0});for(let d of h){let f=[n.path[0]],m=d.jump?80:54;if(si(t,e,d,m,_=>f.push(to(_.x,_.y,_.z,_.yaw,_.speed)),!0)!==1/0)continue;f.clear=1/0;let g=Math.abs((n.k.steer||0)-u)+(d.brake?1:d.jump?3:d.boost?.45:0),p=0,y=[];if(c)for(let{path:_,weight:v}of i){let{attack:M,risk:T,body:E,at:b}=$c(f,_);g+=v*4*zr(T,E);let A=v*M*(b<.6?1.35:1);y.push(A),p+=A}o.push({k:d,path:f,cost:g,cover:y,best:p,merit:p*Al-g,rescue:!0})}}if(o.length)return o.sort((u,h)=>h.merit-u.merit).slice(0,5)}function i_(t,e,n){let i=e.filter(v=>v.alive);if(!i.length)return;let r=t.me,s=e.rimPlan,o=Gy(t,e,i),a=!o&&e_(t,i,r);!o&&!a&&(t.stepN%12===1||e.size!==i.length)&&Uy(t,i,r);let l=!o&&!r.orbit&&gC(t,e,i,r),c=i.some(v=>v.skill!=="normal"),u=c?t.difficulty==="elite"?8:6:12,h=t.stepN%u===1||e.size!==i.length||e.flying!==r.air||s!==e.rimPlan||i.some(v=>v.reply?.key.jump||v.reply?.phase!==v.replyPhase),d=l||e.retake||h;e.size=i.length,e.retake=l,e.flying=r.air;for(let v of i){if(v.clock=t.time,d){v.replyPhase=v.reply?.phase;let M=!v.reply&&o&&Xy(v,t);v.rimDrive=!!M,v.intent=M||n(v,t)}else v.reply?v.intent=v.reply.key:v.intent.jump&&(v.intent={...v.intent,jump:!1});l&&(v.huntOrder=null)}if(!d)return;if(l){if(!h||!xC(t,i))return;e.crossing=null,e.yieldUntil=t.time+.35,e.retake=!1}let f=!r.bank&&!r.rimRun&&!a&&i.some(v=>ro(v,r)<67),m=f&&c?dC(t,r):null,x=v=>v.skill==="normal"?null:m,g=f?pC(t,i,r):null,p=i.map(v=>mC(t,v,x(v),i,v===g)),y=n_(i,p,m?.length||0),_=!1;for(let v=0;v<i.length;v++){let M=i[v],T=y[v];if(M.bank||M.reply||T.path.clear<.53||!M.air&&!T.k.jump&&!M.grind&&T.path.cost<.4)continue;let E=A=>A.jump?80:M.air?34:24,b=si(M,t,T.k,E(T.k));if(b!==1/0){for(let A of p[v]){let S=E(A.k),C=A===T?b:si(M,t,A.k,S);C!==1/0&&(A.cost+=70+(1-C/S)*72,A.merit=A.best*Al-A.cost)}p[v].sort((A,S)=>S.merit-A.merit),_=!0}}for(let v=0;v<i.length;v++){if(i[v].reply)continue;let M=vC(i[v],t,y[v],x(i[v]));M&&(p[v]=M,_=!0)}_&&(y=n_(i,p,m?.length||0));for(let v=0;v<i.length;v++){let M=i[v],T=y[v];if(M.intent=T.k,M.reply){M.huntOrder=M.reply.phase;continue}o&&!M.air&&!M.bank&&T.k.jump&&M.task?.rim&&(M.rimJump={steer:T.k.steer??0}),T.original||(M.counter=null,M.decision=0),M.huntOrder=T.rescue&&!T.original?"evade":T.best>1.4&&!T.original?r.air?"landing":"cut":M===g&&T.k.boost?"escortPass":M.task?.rim?M.task.phase:M.besideSince!=null&&t.time-M.besideSince>1.2&&T.k.boost?"rush":null}}function r_(t){if(t.stepN%12===1){let n=t.patterns??(t.patterns=[]);n.length=0;for(let i of t.bikes)!i.alive||t.mode===1&&i!==t.me||(Jy(i),Vy(i,t),(i.orbit||i.rimRun&&t.mode!==1)&&n.push(i))}if(!t.patterns?.length&&!t.responses?.length)return;let e=t.responses??(t.responses=[]);for(let n of t.patterns){if(!n.alive)continue;let i=n.orbit?Qy(t,n):Yy(t,n);if(!i)continue;let{b:r}=i;r.reply?.step!==t.stepN&&(r.reply||e.push(r),i.target=n,i.step=t.stepN,r.reply=i,r.aim=i.goal)}for(let n=e.length-1;n>=0;n--){let i=e[n];i.reply?.step!==t.stepN&&(e.splice(n,1),i.aim===i.reply?.goal&&(i.aim=null),i.reply=i.plan=i.counter=null,i.decision=0)}}var w0=3,so=w0*120,su=(t,e)=>Math.ceil((e.respawnAt-t.stepN)/120),yC=[0,1,2,3].flatMap(t=>[-300,-110,30,230].map(e=>[...tn(t,e,-390),(t+1)*Math.PI/2,0]));function _C(t,e){let[n,i,r]=e,s=Math.sin(r),o=-Math.cos(r),a=80;for(let l of t.bikes){if(!l.alive)continue;let c=l.x-n,u=l.z-i,h=l.f.x*l.speed-36*s,d=l.f.z*l.speed-36*o,f=Math.min(1,Math.max(0,-(c*h+u*d)/(h*h+d*d+1e-6)));a=Math.min(a,Math.hypot(c+h*f,u+d*f))}for(let l=-4;l<=a;l+=4){let c=t.grid.get(mi(n+s*l,i+o*l));if(c){for(let u of c)if(Math.abs(u.y)<7&&t.time-u.age<=kt)return l}}return a}function MC(t,e){let n=-1/0,i;for(let r of[Oh,yC]){let s=(Math.abs(t.seed|0)+e.i*7+e.deaths*5)%r.length;for(let o=0;o<r.length;o++){let a=r[(s+o)%r.length],l=_C(t,a);if(l>=80)return a;l>n&&(n=l,i=a)}}return i}function wC(t,e){if(e.trail.length<2)return;let{i:n,team:i,dye:r,district:s,layout:o,trail:a,p:l,f:c,distance:u,deadAt:h}=e,d={i:n,team:i,dye:r,district:s,layout:o,trail:a,p:l,f:c,distance:u,deadAt:h};for(let f=0;f<a.length-1;f++)a[f].rider=d;t.remnants.push(d)}function s_(t,e){for(let n=t.remnants.length-1;n>=0;n--){let i=t.remnants[n];cl(i,t.time),i.trail.length<2&&t.remnants.splice(n,1)}if(t.left!==t.bikes.length)for(let n of t.bikes){if(n.alive||n.respawnAt!==t.stepN)continue;wC(t,n);let i=e(n.i,MC(t,n)),{district:r,layout:s,name:o,team:a,squad:l,dye:c,style:u,elite:h,skill:d,kills:f,deaths:m,mistakeTrials:x}=n;for(let g of Object.keys(n))n[g]=void 0;Object.assign(n,i,{district:r,layout:s,name:o,team:a,squad:l,dye:c,style:u,elite:h,skill:d,kills:f,deaths:m,mistakeTrials:x,deck:rl(i.x,i.z,.01,s.depths),bornAt:t.stepN}),t.left++,t.lastReturn=t.stepN,t.plannedCount=null,t.duelSince=null,n===t.me&&t.crashView&&(t.focus=n,t.crashView=!1)}}var SC=Math.sin,TC=Math.cos;function o_(t,e){let n=t*Ft/6,i={i:t,alive:!0,x:SC(n)*64,z:TC(n)*64,yaw:-n+(t?.69:.06),vx:0,turn:0,lean:0,speed:0,trail:[],cool:0,energy:.72,pulse:0,shield:0,boost:!1,h:0,vh:0,roll:0,impact:0,steer:0,next:0,p:new Q,f:new Q,r:new Q,u:new Q(0,1,0),kills:0};return u1(i,e),i}function ys(t=!0,e=()=>{},n=0,i=0,r=1,s=!1,o=null){var d,f;if(!t)throw new RangeError("Racing has been removed");if(![0,1,2].includes(i))throw new RangeError("Unknown survival format");if(r&&!ti.has(r))throw new RangeError("Unknown arena");if(o!==null&&!xs.includes(o))throw new RangeError("Unknown difficulty");s&&(o=null);let l=(r?Zv(i,n,s):Hv(i,n)).map((m,x)=>o_(x,m)),c=l[0],u={bikes:l,me:c,seed:n,mode:i,archived:s,difficulty:o,layout:ti.get(r),mistakes:i!==1,squadMode:i===0?"cover":null,district:r,grid:new Map,stepN:0,left:l.length,squads:[],time:0,arena:t,rank:6,over:!1,continuous:i===2&&!!r&&!s,remnants:[],crashView:!1};for(let m of l)m.district=r,m.layout=u.layout,r&&(m.deck=rl(m.x,m.z,m.y+.01,u.layout.depths)),m.style=Math.sin(n*.609+m.i*4.43),m.team=Gv(i,m.i),m.dye=i!==2?Bv[m.team]:di[m.i],m.name=Vv[m.i],u.continuous&&(m.deaths=0),m.squad=(d=u.squads)[f=m.team]??(d[f]=[]),m.squad.push(m);u.teams=u.squads.length,Ny(u),u.focus=c;function h(m,x,g){m.alive&&(f1(m),u.continuous&&(m.deaths++,m.respawnAt=u.stepN+so,x&&(x=l[x.i])),m.killer=x?.i??-1,m.cause=g||null,m.deadAt=u.time,u.continuous&&m===c&&(u.lastExit={at:u.stepN,killer:m.killer,bornAt:m.bornAt??0}),m===c&&(i===0||u.continuous)&&!u.broadcast&&!u.replay&&(!u.autopilot||u.mapPilot)&&(u.crashView=!0),m.impact=1,!m.fall&&!m.strike&&(m.spark=m.p.clone().addScaledVector(m.u,.9)),x&&x.team!==m.team&&(x.kills++,x.i||e(w("\u5C01\u9501\u6210\u529F  +1","Elimination  +1"),"pass")),e(m.fall?m.i?m.name+w("\u3000\u5931\u8861\u6454\u8F66"," crashed"):w("\u91CD\u649E ","Hit ")+x.name+w(" \xB7 \u5931\u8861\u6454\u8F66"," \xB7 Lost balance"):m.i?m.name+w("  \u51FA\u5C40"," is out"):x?x===m?w("\u649E\u4E0A\u81EA\u5DF1\u7684\u5149\u5899","You hit your own wall"):(x.team===m.team?w("\u961F\u53CB ","Teammate "):"")+x.name+w("  \u5C01\u9501\u4E86\u4F60"," blocked you"):g||w("\u649E\u4E0A\u8FB9\u754C","Hit the boundary"),"crash",m))}return u.step=(m,x)=>{if(u.over)return;u.broadcast&&(x=null),u.time+=m;let g=u.autopilot!==(x==null);g&&(c.mistake=null),u.autopilot=x==null,i===1&&!s&&!u.replay&&!u.originalPilot&&g&&(c.apex=c.elite=u.autopilot,c.skill=u.autopilot?"ace":"normal",c.plan=c.counter=c.slash=c.gambit=null,c.decision=c.lookAgain=c.openLaneUntil=c.escapeUntil=0),u.autopilot&&(u.usedPilot=!0),u.stepN++;for(let y of l)cl(y,u.time);if(u.continuous&&s_(u,o_),!u.replay&&(u.stepN%12===1||u.plannedCount!==u.left||g&&i===0)&&(o0(u),u.plannedCount=u.left),u.stepN%120===0)for(let[y,_]of u.grid){let v=0;for(;v<_.length&&_[v].age<u.time-kt;)v++;v===_.length?u.grid.delete(y):v&&_.splice(0,v)}if(r&&!s&&!u.replay&&!u.originalHunters&&r_(u),i===0&&r&&!u.replay)for(let y of u.squads)py(u,y,x);else if(i===1&&r&&!s&&!u.replay&&!u.originalHunters)i_(u,u.squads[1],xl),c.alive&&(c.clock=u.time,c.intent=x??xl(c,u));else for(let y of l)y.alive&&(y.clock=u.time,y.intent=u.replay?u.replay(y,u):!y.i&&x!=null?x:xl(y,u));for(let y of l)y.alive&&(u.archived||(y.wallStart??(y.wallStart=new Q),y.wallStart.copy(y.p).addScaledVector(y.u,.85)),cr(y,m,y.intent,e,h));v1(u,m,e,h),u.left=l.filter(y=>y.alive).length,u.teams=u.squads.filter(y=>y.some(_=>_.alive)).length,u.allies=c.squad.filter(y=>y.alive).length,u.rank=u.allies?1:u.teams+1,u.continuous||((!u.broadcast&&!u.allies||u.teams<=1)&&(u.over=!0),u.crashView&&(u.over||u.time-c.deadAt>=1.2)&&(u.crashView=!1));let p=u.focus===u.watchTarget&&(u.over||u.time-u.focus.deadAt<1.2);!u.focus.alive&&!u.crashView&&!p&&(u.focus=(u.broadcast?u.focus.squad:c.squad).find(y=>y.alive)||(u.broadcast||u.continuous)&&l.find(y=>y.alive)||u.focus)},u}var{abs:nt,sin:Lr,cos:Qo,hypot:l_,min:Jo,max:Xi,sign:El,atan2:AC}=Math;function Rl(t,e){return(e.x-t.x)*Lr(t.yaw)-(e.z-t.z)*Qo(t.yaw)}function $o(t,e){return(e.x-t.x)*Qo(t.yaw)+(e.z-t.z)*Lr(t.yaw)}function bl(t,e){return l_(e.x-t.x,e.z-t.z)+nt(t.y-e.y)*2}var EC=(t,e,n)=>AC((e-t.x)*Qo(t.yaw)+(n-t.z)*Lr(t.yaw),(e-t.x)*Lr(t.yaw)-(n-t.z)*Qo(t.yaw));function Cl(t,e,n){return[t.x+Lr(t.yaw)*e+Qo(t.yaw)*n,t.z-Qo(t.yaw)*e+Lr(t.yaw)*n]}function c_(t){return t.air?!1:t.deck.axis?t.f.y>0:t.y>2?!1:nt(t.x)>135&&nt(nt(t.z)-43)<15&&t.x*t.f.x<-85||nt(t.z)>138&&nt(t.x)<18&&t.z*t.f.z<-85}function u_(t){let e=t.bikes.filter(n=>n.alive);for(let n of t.squads){let a=function(l,c){let u=1/0,h;for(let d of o){let f=c(d)-(d.previous===l?23:0);f<u&&(u=f,h=d)}return h&&(h.role=l,o.splice(o.indexOf(h),1)),h},i=n.filter(l=>l.alive),r=e.filter(l=>l.team!==n[0].team);if(!i.length||!r.length)continue;if(!n.target?.alive||t.time>=n.replan){n.order=0;let l=1/0;for(let c of r){let u=i.map(d=>bl(d,c)).sort((d,f)=>d-f),h=u[0]+(u[1]||0)*.62+r.filter(d=>d!==c&&d.team===c.team&&bl(d,c)<24).length*8;c===n.target&&(h-=22),h<l&&(l=h,n.target=c)}n.replan=t.time+.85}let s=n.target,o=i.slice();for(let l of i)l.target=s,l.previous=l.role,l.role="hunt";if(i.length>1){let l=a("drop",c=>c.y>s.y+6||c_(c)||c.air&&c.takeoff?.dive?bl(c,s)-c.y*4:1/0);if(o.length>=2){let c,u=1/0,h=(d,f)=>nt(Rl(s,d)-8)*.88+nt($o(s,d)-f*10)+Xi(0,-f*$o(s,d))*.85+(d.previous===(f<0?"left":"right")?-24:0);for(let d of o)for(let f of o)if(d!==f){let m=h(d,-1)+h(f,1);m<u&&(u=m,c=[d,f])}c[0].role="left",c[1].role="right",o=o.filter(d=>!c.includes(d))}o.length&&a("cross",c=>nt(Rl(s,c)-38)+nt($o(s,c)))}for(let l of i){if(l.role==="hunt"&&i.length===1&&r.length>1){let c=r.reduce((u,h)=>bl(u,l)<bl(h,l)?u:h);r.some(u=>u.team===c.team&&u!==c&&u.alive)&&(l.role="evade"),l.target=c}l.role!==l.previous&&(l.decision=0)}}}function a_(t,e,n,i,r){let s=t.grid.get(Qm(n,i));if(!s)return 1/0;let o=1/0;for(let a of s){if(t.time-a.age>13||a.rider===e&&e.distance-a.d<4)continue;let l=n-a.x,c=i-a.z,u=Ot((l*a.dx+c*a.dz)*a.inv,0,1),h=r-a.y-(a.to.y-a.y)*u;h>Km||h<-1.84||(o=Jo(o,(l-u*a.dx)**2+(c-u*a.dz)**2))}return o}function S0(t,e,n){let i=Xi(24,e.speed),r=Rl(e,t),s=$o(e,t),o=El(s)||1,a=Ot((nt(s)-2)/Xi(26,t.speed),.1,3);for(let c=0;c<4;c++){let u=Ot(i*a+n-r,-70,70);a=Ot(l_(u,s)/Xi(29,t.speed),.12,3.8)}let l=i*a+n;return Cl(e,l,-o*Ot(10-nt(s)*.35,0,9))}function bC(t,e){let n=t.target||e.me,i=bl(t,n),r=Rl(n,t),s=$o(n,t),o=!1,a=!1,l=!1,c=!1,u;if(t.role==="evade"){let f=1/0,m=1/0,x=1/0;for(let g of e.bikes)if(g.alive&&g.team!==t.team&&nt(g.y-t.y)<4){let p=Rl(t,g),y=$o(t,g);if(p<-12||p>25)continue;y<0?f=Jo(f,nt(y)):m=Jo(m,y),p>0&&nt(y)<4&&(x=Jo(x,p))}(f<12&&m<12||Jo(f,m)<5.2&&x<21)&&(t.runUntil=e.time+1.25),o=t.runUntil>e.time&&t.energy>.38,l=!o&&Jo(f,m)>14&&i>28,u=Cl(t,38,0),Xi(nt(u[0]),nt(u[1]))>146&&(u=[0,0])}else if(t.air&&t.takeoff?.dive&&t.y>1.8){let f=Math.min(t.takeoff.y-2,n.air?Math.max(3.35,n.y):4.15),m=(t.vy+Math.sqrt(Math.max(0,t.vy**2+52*(t.y-f))))/26,x=nt(s)/Math.max(.055,m),g=nt(Lr(t.yaw-n.yaw)),p=x/Xi(.54,g);a=t.speed>p+2.4,l=p<27,o=p>36,u=Cl(t,30,0)}else if(!t.air&&t.deck.axis&&t.f.y>0){let f=t.deck;u=f.axis==="x"?[t.f.x>0?f.x1+8:f.x0-8,(f.z0+f.z1)/2]:[(f.x0+f.x1)/2,t.f.z>0?f.z1+8:f.z0-8]}else if(t.role==="drop"&&c_(t))u=nt(t.x)>135?[El(t.x)*71,El(t.z)*43]:[0,El(t.z)*55];else if(t.role==="drop"&&t.y>n.y+5){let f=(3.4+Math.sqrt(11.559999999999999+52*Xi(0,t.y-n.y-4.4)))/26,m=S0(t,n,25+t.style*3),x=Rl(n,t),g=x/Xi(23,n.speed),p=Lr(t.yaw-n.yaw),y=nt(p)>.46,_=t.deck;if(!t.air&&g>f+1.48&&!y)u=Cl(t,34,0),_.code==="LINK"&&(u[1]=(_.z0+_.z1)/2),_.code==="CROWN"&&(u[0]=0);else{u=m;let v=t.x+t.f.x*4.85,M=t.z+t.f.z*4.85;!t.air&&Yc(v,M,t.y+.1).height(v,M)<t.y-5&&(c=nt(s)>14&&nt(s)<64,a=nt(s)<24,o=nt(s)>38)}}else if(t.role==="left"||t.role==="right"){let f=t.role==="left"?-1:1,m=Ot(2.35+Xi(0,i-6)*.18,2.4,10.5),x=Ot((nt(s)-m)/30+.32,.28,1.8),g=Xi(23,n.speed)*x+5;r>g-2&&nt(s)>9&&(g=r+Xi(3,18-nt(s)*.3)),u=Cl(n,g,m*f),a=r>5&&nt(s)<13&&n.speed<35,l=r>2&&nt(s)<14,o=r<-13&&i>23}else t.role==="cross"?(!t.cut||e.time>t.cut.until||t.cut.target!==n?(u=S0(t,n,15+3*t.style),nt(s)<9&&r>4&&nt(Lr(n.yaw-t.yaw))>.48&&(t.cut={goal:Cl(t,33,0),until:e.time+.56,target:n})):u=t.cut.goal,o=nt(s)>48&&r<35):(u=S0(t,n,5+3*t.style),o=i>44&&r<0);if(!t.air&&!t.deck.axis&&t.y<1&&n.y>9&&i>60&&t.role!=="evade"){let f=El(t.x)||1,m=El(t.z)||1;nt(t.x)>70?u=nt(t.x)>129&&nt(nt(t.z)-43)<16?[f*71,m*43]:[f*146,m*43]:u=nt(t.z)>129&&nt(t.x)<18?[0,m*66]:[0,m*146]}let h=EC(t,...u),d=Ot(h*1.94-t.turn*.16,-1,1);return nt(h)>1.3&&!t.air&&(a=!0),{steer:d,gas:!l,brake:!!a,boost:o&&t.energy>.18&&!a,jump:c}}function dd(t,e,n,i){let r=t.x,s=t.z,o=t.yaw,a=t.speed,l=t.turn,c=t.y,u=n.jump?15.8:t.vy,h=t.air||n.jump,d=.056,f=1/0,m=0;for(let x=1;x<=20;x++){let g=x*d;l+=((x<9?n.steer:0)-l)*.46;let p=n.brake&&x<10;a+=((p?12:n.boost?42:n.gas?33:22)-a)*(p?.28:n.boost?.18:.095),o+=l*(h?.62:p?3.1:n.boost?1.52:2.08)*d;let y=Lr(o),_=-Qo(o),v=r,M=s,T=c;r+=y*a*d,s+=_*a*d;let E=Yc(r,s,c+(h?.12:1.75)),b=E.height(r,s),A=b>c+.57&&!h&&E.axis&&!E.contains(v,M);h||b<c-1.82?(h=!0,u-=26*d,c+=u*d,u<0&&c<b&&(c=b,h=!1,u=0)):(c=b,u=Ot((c-T)/d,-7,7));let S=Ks-Xi(nt(r),nt(s)),C=Jo(a_(e,t,r+y*1.3,s+_*1.3,c),a_(e,t,(r+v)*.5+y,(s+M)*.5+_,(c+T)*.5));if(C<.89||S<1.6||A||!h&&$m(r,s,c))return{cost:m+40+(21-x)*7,at:g,wall:C<.89};(S<5||C<4)&&(m+=.46);for(let P of i){if(nt(P.y-c)>3.1||t.role==="evade"&&t.f.dot(P.f)>.73&&nt($o(t,P))>2.05)continue;let D=(r-P.x)*P.f.x+(s-P.z)*P.f.z,O=nt((r-P.x)*P.f.z-(s-P.z)*P.f.x);if(!(O>3.1||D<-2.7)){if(O<1.04&&D<P.speed*g-1.2&&D>0&&g<.67)return{cost:m+42+(21-x)*5,at:g,wall:!0};nt(D-P.speed*g)<3.2&&g<.52&&(m+=O<1.22?11:1.25)}}}return{cost:m,at:f}}function f_(t,e){if(t.plan&&e.time<t.decision)return t.plan;let n=bC(t,e),i=e.bikes.filter(l=>l.alive&&l!==t&&nt(l.x-t.x)<52&&nt(l.z-t.z)<52),r=dd(t,e,n,i),s=n,o=r.cost,a=!t.air&&t.jumpLock<=0&&t.energy>.32;if(r.wall&&r.at>.49&&a&&t.role==="evade"&&(o=0),t.role==="evade"&&r.at===1/0&&o<10&&(o=0),r.wall&&r.at<=.49&&r.at>=.23&&a){let l={...n,jump:!0,brake:!1};dd(t,e,l,i).at>.7&&(s=l,o=0)}if(o>4){for(let l of[-1,-.54,0,.54,1])for(let c of[!1,!0]){let u={steer:l,brake:c,gas:!0},h=dd(t,e,u,i).cost+nt(n.steer-l)*3+(c?3:0)+nt(t.turn-l)*.75;h<o&&(s=u,o=h)}if(o>18&&a&&t.role!=="evade")for(let l of[n.steer,-1,1]){let c={steer:l,jump:!0,gas:!0},u=dd(t,e,c,i).cost+12;u<o&&(o=u,s=c)}}return t.decision=e.time+(r.wall?.052:.091)+.011*t.style,t.plan=s}function CC(t){let e=t|0;return()=>(e=Math.imul(e,1664525)+1013904223|0,(e>>>0)/4294967296)}var UD=[w("\u8F66\u961F\u6218","Team Battle"),w("\u5355\u8F66\u7A81\u56F4","Breakout"),w("\u81EA\u7531\u751F\u5B58","Free-for-All")],h_=["#ff521e","#19eaff","#f141a9"],pd=[w("\u4F60","YOU"),"NOVA","KITE","ONYX","FENN","YUKI","RAI","VALE","ARC","LUX","ECHO","LYNX"],d_=["#ff521e","#29f6ff","#d080ff","#eaff41","#ff428e","#538bff","#ffbf27","#25fd91","#a1b5ff","#ff8080","#4ef2c6","#fe85df"];function p_(t,e){let n=CC(e*43367+45);if(t===1){let i=n()<.5?1:-1,r=(n()<.5?1:-1)*(74+n()*36),s=[[-146*i,r,i*Math.PI/2]],o=[];for(let a of[-145,-95,-48,0,48,95,145])for(let l of[-135,-88,-43,0,43,88,135])Math.abs(a)<20&&Math.abs(l)>122||Math.hypot(a+146*i,l-r)<57||o.push([a,l]);for(;s.length<5;){let a=Math.floor(n()*o.length),[l,c]=o.splice(a,1)[0],u=Math.atan2(-78*i-l,c-r);Math.abs(l)>136&&Math.abs(c)===43&&(u=-Math.sign(l)*Math.PI/2),s.push([l,c,u])}return s}return[[-146,90,1.571],[-146,43,1.571],[-146,2,1.571],[-146,128,1.31],[146,89,-1.571],[146,43,-1.571],[146,4,-1.571],[146,-43,-1.571],[-90,-145,Math.PI],[-44,-145,Math.PI],[0,-149,Math.PI],[68,-145,Math.PI]]}var m_=(t,e)=>t===1?+(e>0):t===2?e:Math.floor(e/4);var ou=Math.sin,g_=Math.cos,ea=Math.abs;function x_(t,e){{let n=$h(t.s);t.p=F1(n,t.x,t.h),t.u=n.u;let i=Math.asin(Ot(t.vx/Math.max(1,t.speed),-.45,.45));t.f=n.f.clone().multiplyScalar(g_(i)).addScaledVector(n.r,ou(i)),t.r=t.f.clone().cross(n.u).normalize()}}function RC(t,e,n){let i=t*U1/6,r={i:t,alive:!0,s:[0,7,10,16,19,25][t],x:e?ou(i)*64:[0,6,-6,11,-11,2][t],z:g_(i)*64,yaw:-i+(e?t?.69:.06:.12),vx:0,turn:0,lean:0,speed:0,trail:[],cool:0,energy:.72,pulse:0,shield:0,boost:!1,h:0,vh:0,roll:0,impact:0,steer:0,next:0,p:new Ai,f:new Ai,r:new Ai,u:new Ai(0,1,0),kills:0};return e?B1(r,n):x_(r,e),r}function md(t=!1,e=()=>{},n=0,i=0){var h,d;let s=(t?p_(i,n):Array(6).fill(null)).map((f,m)=>RC(m,t,f)),o=s[0],a={bikes:s,me:o,seed:n,mode:i,grid:new Map,stepN:0,left:s.length,squads:[],time:0,arena:t,rank:6,over:!1,lap:1,splits:[],last:0};for(let f of s)f.style=Math.sin(n*.609+f.i*4.43),f.team=t?m_(i,f.i):f.i,f.dye=t&&i!==2?h_[f.team]:d_[f.i],f.name=pd[f.i],f.squad=(h=a.squads)[d=f.team]??(h[d]=[]),f.squad.push(f);a.teams=a.squads.length,a.focus=o;function l(f,m,x){f.alive&&(H1(f),f.killer=m?.i??-1,f.deadAt=a.time,m&&m.team!==f.team&&(m.kills++,m.i||e(w("\u5C01\u9501\u6210\u529F  +1","Elimination  +1"),"pass")),e(f.i?pd[f.i]+w("  \u51FA\u5C40"," is out"):m?m===f?w("\u649E\u4E0A\u81EA\u5DF1\u7684\u5149\u5899","You hit your own wall"):(m.team===f.team?w("\u961F\u53CB ","Teammate "):"")+pd[m.i]+w("  \u5C01\u9501\u4E86\u4F60"," blocked you"):x||w("\u649E\u4E0A\u8FB9\u754C","Hit the boundary"),"crash",f))}function c(f,m,x){let g=f.i!==0,p=x.steer,y=x.brake,_=x.gas,v=x.boost;if(f.cool=Math.max(0,f.cool-m),f.shield=Math.max(0,f.shield-m),f.pulse=Math.max(0,f.pulse-m),f.impact=Math.max(0,f.impact-2.6*m),g){let b=Zm(f.s+48),A=fs(b.s-f.s+Ln/2,Ln)-Ln/2,S=A<100&&A>0&&(f.i+Math.floor(b.s))%3?b.x:9*ou(.0067*f.s+f.i*1.36);for(let C of s)C!==f&&C.s>f.s&&C.s-f.s<38&&ea(C.x-f.x)<3.8&&(S=Ot(C.x+(f.x>C.x?5:-5),-12,12));p=Ot((S-f.x)*.175-f.vx*.028+$h(f.s+6).k*15,-1,1),y=!1,_=!0,v=ou(f.s*.016+f.i*1.9)>.8&&f.energy>.08}f.braking=y,f.boost=!y&&v&&f.energy>(f.boost?0:.14),f.energy=Ot(f.energy+m*(f.boost?-.31:t?.11:.056),0,1),f.turn=hs(f.turn,p,p*f.turn<0?15:10,m);let M=f.boost||f.pulse>0,T=(y?30:g?73.3-f.i*1.5+Ot((o.s-f.s)*.021,-3,3)+ou(f.s*.015+f.i)*1.6:_?78:60)+(M&&!y?26:0);f.speed=hs(f.speed,T,y?4.6:M?3.5:f.speed<T?1.32:1.75,m),f.roll+=m*f.speed;{let b=$h(f.s),A=-b.k*f.speed*f.speed*.079,S=f.turn*Math.min(f.speed*.42,y?19:22)+A;f.vx=hs(f.vx,S,y?12:f.h>0?3.2:7.7,m),f.x+=f.vx*m,ea(f.x)>pl-.66&&(f.x=Math.sign(f.x)*(pl-.67),f.cool<=0&&(f.speed*=.68,f.cool=.65,f.impact=1,g||e(w("\u64E6\u78B0\u62A4\u680F","Grazed the rail"),"hit",f)),f.vx=-Math.sign(f.x)*7);let C=f.s;f.s+=m*Math.sqrt(Math.max(0,f.speed*f.speed-f.vx*f.vx))/Ot(1-b.k*f.x,.88,1.14),f.lean=hs(f.lean,Ot(f.turn*.51+b.k*f.speed*.38,-.88,.88),9,m),f.vh-=25*m,f.h=Math.max(0,f.h+f.vh*m),f.h||(f.vh<-5&&!g&&e("","land"),f.vh=0);let P=Zm(f.s);fs(C,Ln)<P.s&&fs(f.s,Ln)>=P.s&&ea(f.x-P.x)<3.3&&(f.energy=Math.min(1,f.energy+.38),f.pulse=1.36,P.jump&&(f.vh=14),g||e(P.jump?w("\u817E\u8DC3","AIR"):w("\u52A0\u901F\u5E26","RUSH"),"pad")),!f.finish&&f.s>=jm*Ln&&(f.finish=a.time)}x_(f,t);let E=f.trail;if(!E.length||f.p.distanceToSquared(E[E.length-1])>(t?1:1.69)){let b=f.p.clone();b.age=a.time,b.s=f.s,b.xLane=f.x,E.push(b)}for(;E.length&&(a.time-E[0].age>(t?8:1.1)||E.length>355);)E.shift()}function u(f,m){let x=!1;if(!f.h)for(let g of s){if(f===g)continue;let p=fs(g.s-f.s+Ln/2,Ln)-Ln/2;if(p<0||p>115||g.finish)continue;if(p<3.45&&ea(g.x-f.x)<1.02&&g.h<1.6){let M=f.x>g.x?1:-1;ea(f.x+M*.8)>pl-.7&&(M*=-1),f.vx+=M*m*100,f.x=Ot(f.x+M*m*3,-pl+.67,pl-.67),!f.boost&&!f.pulse&&!f.cool&&(f.speed=Math.min(f.speed,g.speed*.95))}let y=g.trail;if(!y.length||g.s-y[0].s<p)continue;let _=y[y.length-1];for(let M=y.length-1;M>=0&&(_=y[M],!(g.s-_.s>=p));M--);let v=ea(_.xLane-f.x);ea(_.y-f.p.y)>2||(v<(p<3?1.18:.86)&&!f.cool&&!f.boost&&!f.pulse?(f.speed*=.77,f.impact=1,f.cool=.97,f.i||e(w("\u5149\u8F68\u5E72\u6270","Trail interference"),"hit",f)):v>=.9&&v<3.6&&(x=!0))}f.near=x}return a.step=(f,m)=>{if(!a.over){if(a.time+=f,t){if(a.stepN++,a.autopilot=m==null,!a.replay&&a.stepN%12===1&&u_(a),a.stepN%120===0)for(let[x,g]of a.grid){let p=0;for(;p<g.length&&g[p].age<a.time-13;)p++;p===g.length?a.grid.delete(x):p&&g.splice(0,p)}for(let x of s)x.alive&&(x.clock=a.time,x.intent=a.replay?a.replay(x,a):x.i||m==null?f_(x,a):m);for(let x of s)x.alive&&Qh(x,f,x.intent,e,l);G1(a,f,e,l)}else{for(let x of s)x.alive&&c(x,f,m);for(let x of s)x.alive&&u(x,f)}if(t){let x=s.filter(g=>g.alive).length;a.left=x,a.teams=a.squads.filter(g=>g.some(p=>p.alive)).length,a.allies=o.squad.filter(g=>g.alive).length,a.rank=a.allies?1:a.teams+1,a.focus.alive||(a.focus=o.squad.find(g=>g.alive)||a.focus),(!a.allies||a.teams<=1)&&(a.over=!0)}else a.rank=1+s.filter(x=>x.s>o.s).length,o.s>=a.lap*Ln&&(a.splits.push(a.time-a.last),a.last=a.time,a.lap===jm?a.over=!0:(a.lap++,e(w("\u6700\u540E\u4E00\u5708","Final lap"),"pass")))}},a}var Nn=120,Il={coop:"\u534F\u540C\u4F5C\u6218",pinch:"\u4E24\u7FFC\u5939\u903C",air:"\u7A7A\u4E2D\u62E6\u622A",hit:"\u8FD1\u8DDD\u5C01\u9501",vault:"\u8DC3\u5899\u7A81\u56F4",chain:"\u8FDE\u7EED\u5C01\u9501",counter:"\u7A81\u56F4\u53CD\u51FB",final:"\u51B3\u80DC\u5C01\u9501",crowd:"\u6DF7\u6218\u622A\u51FB"};function v_(t,e,n){let i=t.me;if(n||t.broadcast)return e;let r=t.continuous&&t.lastExit;if(!r&&(i.alive||i.deadAt==null))return e;let{at:s,killer:o,bornAt:a}=r||{at:Math.round(i.deadAt*Nn),killer:i.killer,bornAt:0},l=t.continuous?Math.max(a,t.stepN-gs*Nn):0;if(s<=l)return e;let c=o>=0&&o!==i.i?[o]:[],u={kind:"exit",at:s,target:i.i,ids:c};return[...e,{personal:!0,title:"\u6211\u7684\u51FA\u5C40",kinds:[u.kind],marks:[u],target:i.i,ids:c,first:s,start:Math.max(l,s-10*Nn),end:s}]}function y_(t,e){let n=t.bikes.map(()=>[]),i=t.bikes.map(()=>new Uint8Array(Nn)),r=new Map,s=[],o=t.continuous?Ly(t,n,s):null,a,l;function c(p){if(!e||t.autopilot||t.broadcast||t.replay||!t.me.alive)return;(p.kind==="chain"||p.kind==="vault"?p.target===t.me.i:p.ids.includes(t.me.i))&&(!a||a.score<p.score)&&(a=p)}function u(){let p=a;if(a=null,!!p){if(l){let y=f-l.tick;if(y<Nn&&l.score>=p.score||l.kind===p.kind&&y<2*Nn)return}l={tick:f,kind:p.kind,score:p.score},e(p.kind)}}function h(p){o&&(p.bornAt=t.bikes[p.target].bornAt??0),s.push(p),c(p)}let d=Iy(t,h),f=0;function m(){if(!(t.stepN<=f)){f=t.stepN;for(let p of t.bikes)i[p.i][f%Nn]=+(p.air&&p.h>.25);for(let p of t.bikes){if(!p.alive&&p.deadAt!==t.time)continue;d.observe(p,f);let y=p.intent;if(y){let _=n[p.i],v=_.at(-1),M=+!!y.gas+2*!!y.brake+4*!!y.boost+8*!!y.jump;(!v||p.bornAt===f||v[1]!==y.steer||v[2]!==M)&&_.push([f,y.steer,M])}if(!p.alive){let _=t.bikes[p.killer];if(!_||_.team===p.team)continue;let v=p.strike,M=v?t.time-v.age:0;if(v?v.owner!==_.i||M<0||M>.85:!p.fall)continue;let T=v?i[_.i][Math.round(v.age*Nn)%Nn]:_.air&&_.h>.5,E=p.air&&p.h>1.25&&T,b=t.mode===2,A=t.mode===1&&_.i===0,S=!t.classic&&t.over&&_.alive;if(!E&&(!_.alive||M>(b||A||S?.8:.5)))continue;let C=b&&t.bikes.some(O=>O.alive&&O!==_&&p.p.distanceToSquared(O.p)<16**2),D={kind:E?"air":A?"counter":S?"final":C?"crowd":"hit",final:S,at:f,target:p.i,team:_.team,ids:[_.i],score:(E?110:A?82:S?67:C?54:14)+Math.round(10*(1-M))+(S?10:0)};h(D),d.finish(_,p,D)}}if(o?.sample(),f%12||t.mode===2)return u();for(let p of t.bikes){if(!p.alive)continue;let y=t.bikes.filter(_=>_.alive&&_.team!==p.team&&(_.target===p||!_.i&&t.autopilot===!1)&&Math.abs(_.y-p.y)<=5.5&&_.p.distanceToSquared(p.p)<27**2);for(let _=0;_<y.length;_++)for(let v=_+1;v<y.length;v++){let M=y[_],T=y[v];if(M.team!==T.team||M.target!==p&&T.target!==p)continue;let E=et(p,M),b=et(p,T),A=qe(p,M),S=qe(p,T),C=Math.min(M.p.distanceTo(p.p),T.p.distanceTo(p.p));if(C>13)continue;let P=E*b<0&&Math.min(Math.abs(E),Math.abs(b))>1.5&&Math.max(Math.abs(A),Math.abs(S))<18;if(!P&&!(Math.max(A,S)>1&&Math.min(A,S)<0&&Math.abs(A-S)>7||Math.abs(E-b)>6&&M.role!==T.role&&Math.max(A,S)>-3))continue;let D=(p.i*32+M.i)*32+T.i,O=r.get(D);(!O||f-O.last>12)&&(O={start:f,streak:0},r.set(D,O)),O.last=f,O.streak=P?O.streak+1:0;let G=O.streak>=4?"pinch":"coop";if(f-O.start<48&&G==="coop")continue;let L=(G==="pinch"?60:32)+Math.min(14,(f-O.start)/24)+13-C;if((!O.event||f-O.event.at>Nn*10)&&(O.event={target:p.i,team:M.team,ids:[M.i,T.i],score:0},s.push(O.event)),L>O.event.score){let I=O.event.kind!==G;Object.assign(O.event,{kind:G,at:f,score:L}),I&&c(O.event)}}}u()}}function x(){let p=[],y=o?Math.max(0,f-gs*Nn):0;for(let v of s.slice().sort((M,T)=>M.at-T.at)){if(v.at<y||v.opening!=null&&v.opening<y)continue;let M=p.findLast(T=>T.target===v.target&&T.bornAt===v.bornAt&&v.kind!=="chain"&&!T.kinds.includes("chain")&&T.team===v.team&&v.at-T.first<=Nn*13&&v.ids.some(E=>T.ids.includes(E)));M||(M={first:v.opening??v.at,target:v.target,team:v.team,ids:[],marks:[]},o&&(M.bornAt=v.bornAt),p.push(M)),M.ids=[...new Set([...M.ids,...v.ids])],M.marks.push(v),M.start=Math.max(y,M.bornAt??0,M.first-4*Nn),M.end=Math.min(f,v.at+(["coop","pinch","vault"].includes(v.kind)?2*Nn:Nn)),M.kinds=[...new Set(M.marks.map(T=>T.kind))],M.score=Math.max(...M.marks.map(T=>T.score))+M.kinds.length*10+(M.kinds.includes("pinch")&&M.kinds.includes("air")?50:0),v.kind==="chain"&&(M.chain=!0),M.title=M.kinds.filter(T=>T!=="coop"||!M.kinds.includes("pinch")).filter(T=>T!=="hit"||M.kinds.length===1).slice(0,3).map(T=>Il[T]).join(" \xB7 "),v.kind==="chain"&&(v.doubleAir?M.title="\u7A7A\u4E2D\u53CC\u622A":v.airAt?M.title="\u7A7A\u4E2D\u62E6\u622A \xB7 \u8FDE\u7EED\u5C01\u9501":v.final&&(M.title="\u8FDE\u7EED\u5C01\u9501 \xB7 \u51B3\u80DC"))}let _=[];for(let v of p.sort((M,T)=>T.score-M.score))_.length>=6||_.length>=2&&v.kinds.length===1&&v.kinds[0]==="hit"||_.some(M=>M.chain&&M.ids.includes(v.target)&&v.ids.includes(M.target)&&v.first>=M.first&&v.first<=M.marks.at(-1).at)||_.some(M=>M.target===v.target&&Math.min(M.end,v.end)-Math.max(M.start,v.start)>Nn)||_.push(v);return _}function g(p,y){let _=(t.classic?md:ys)(!0,p,t.seed,t.mode,t.district,t.archived,t.difficulty);_.broadcast=t.broadcast,_.continuous=t.continuous,_.classic=t.classic,_.me.name=t.me.name;let v=o?.seek(_,y?.start??f-gs*Nn)??n;return _.replay=Qs({tape:v,tasks:n.map(()=>[])}),_}return{sample:m,clips:x,restore:g,tape:n,events:s}}function __(t,e){let n=[],i=t.marks.filter(s=>s.kind!=="coop");t.chain&&i.push({at:t.first}),i.length||i.push(t.marks.at(-1));for(let s=t.start;s<t.end;){let o=e&&t.tactical&&i.some(l=>Math.abs(s-l.at)<78),a=e&&(o||i.some(l=>s>=l.at-132&&s<l.at+48));if(o){n.push({tick:s,quarter:o},{tick:s,quarter:o}),s++;continue}n.push({tick:s,half:a}),s+=a?1:2}let r=t.soloWin?100:t.end-t.marks.at(-1).at<48?t.tactical&&e?84:40:1;for(let s=0;s<r;s++)n.push({tick:t.end,half:!1});return n}function T0(t,e,n,i,r,s){let o=t.canvas.width/r,a=t.canvas.height/r,l=new Q,c=[],u=[];t.save(),t.scale(r,r),t.font="bold 13px Menlo, monospace",t.textAlign="center",t.textBaseline="middle",t.lineJoin="round";for(let h of n){let d=h.air&&h.h>.1,f=s?.includes(h.i)?h.name.replace("\u2726 ",""):"";if(!h.alive||!f&&!d||(l.copy(h.p).project(e),Math.max(Math.abs(l.x),Math.abs(l.y),Math.abs(l.z))>1))continue;let m=(1+l.x)*o/2,x=(1-l.y)*a/2,g=h.team?h.dye:i,y=$(1.95*a/(2*e.position.distanceTo(h.p)*Math.tan(e.fov*Math.PI/360)),11,29)+Math.min(7,h.h),_=d?(h.vy>0?"\u2191 ":"\u2193 ")+h.h.toFixed(1)+" m":"",v=s?.[0]===h.i&&x<a*.73;c.push({x:m,y:x,ring:y,color:g,below:v,label:[f,_].filter(Boolean).join(" ")}),d&&(t.beginPath(),t.arc(m,x,y,0,Math.PI*2),t.lineWidth=4,t.strokeStyle="#041322d9",t.stroke(),t.strokeStyle=g,t.lineWidth=2,t.stroke())}for(let{x:h,y:d,ring:f,color:m,below:x,label:g}of c){t.strokeStyle=m;let p=t.measureText(g).width/2+7,y=$(h,p+3,o-p-3),_;for(let v=0;v<8&&(_=$(d+(v%2?1:-1)*(x?-1:1)*(f+18+Math.floor(v/2)*26),14,a-14),!(c.every(M=>Math.abs(M.y-_)>M.ring+12||Math.abs(M.x-y)>p+M.ring+2)&&u.every(M=>Math.abs(M.y-_)>24||Math.abs(M.x-y)>p+M.half+3)));v++);u.push({x:y,y:_,half:p}),t.beginPath(),t.moveTo(h,d+Math.sign(_-d)*f),t.lineTo(y,_),t.lineWidth=1.5,t.stroke(),t.beginPath(),t.roundRect(y-p,_-11,p*2,22,5),t.fillStyle="#031326ed",t.fill(),t.stroke(),t.fillStyle="#fff",t.fillText(g,y,_+.5)}t.restore()}function M_(t){let e=t.getContext("2d");return(n,i,r)=>{if(!(n?.overview&&n.bikes.some(c=>c.alive&&c.air&&c.h>.1))){t.hidden||(t.hidden=!0);return}t.hidden&&(t.hidden=!1);let o=Math.min(1.5,devicePixelRatio),a=Math.round(innerWidth*o),l=Math.round(innerHeight*o);t.width!==a||t.height!==l?(t.width=a,t.height=l):e.clearRect(0,0,a,l),T0(e,i,n.bikes,r,o)}}function IC(t,e=t.start){return t.chain?t.ids[e>t.first?1:0]:t.target}function kC(t){return t.audit||t.soloWin||t.personal||t.chain||t.kinds.includes("vault")?t.target:t.marks.findLast(n=>!["pinch","coop"].includes(n.kind))?.ids[0]??t.ids[0]}function PC(t){let e=t.marks.filter(r=>r.kind!=="coop").map(r=>r.at);t.chain&&e.push(t.first);for(let r of t.marks)r.kind==="coop"&&e.every(s=>Math.abs(s-r.at)>240)&&e.push(r.at);let n=[],i=t.tactical?130:300;for(let r of e.sort((s,o)=>o-s)){let s=r-(t.tactical?54:86),o=t.end-r<=(t.tactical?72:120)?t.end:r+(t.tactical?40:62),a=n.at(-1);a&&a.start-o<84?a.start=Math.max(s,a.end-i):n.push({start:s,end:o})}return n}function gd(t,e){let n=e.bikes[t.target],i=[...t.ids,...t.extra||[]].map(E=>e.bikes[E]),r=t.marks.find(E=>E.kind==="air")?.at??t.marks[0].airAt,s=e.bikes[kC(t)],o=new Q,a=new Q,l=0,c=PC(t),u=t.chain||t.kinds.includes("counter"),h=u?48:30,d=t.audit&&t.target===0?168:95,f=[n,...i],m=new Q,x=new Q,g=new Q,p=0,y;function _(E){return $((h+20-E.p.distanceTo(n.p))/20,0,1)*$(1-(e.time-(E.deadAt??e.time))*2,0,1)}function v(E=!0){E&&(e.focus=n);let b=s.x,A=s.x,S=s.z,C=s.z;for(let te of f){let se=(t.tactical&&!t.soloWin&&!t.audit?1:$((d-te.p.distanceTo(s.p))/28,0,1))*$(1-(e.time-(te.deadAt??e.time))*1.6,0,1),Te=s.x+(te.x-s.x)*se,pe=s.z+(te.z-s.z)*se;b=Math.min(b,Te),A=Math.max(A,Te),S=Math.min(S,pe),C=Math.max(C,pe)}a.set((b+A)/2,s.y,(S+C)/2),o.lerp(a,l?.13:1);let P=Math.max(42,(A-b+24)*9/16,C-S+30)*(t.tactical?1.12:1);l+=(P-l)*(l?.09:1),g.copy(n.p);let D=1;for(let te of i){let se=_(te);g.addScaledVector(te.p,se),D+=se}g.divideScalar(D),g.y+=1.2,m.lerp(g,p?.17:1);let O=0;for(let te of f){let se=te===n?1:_(te);O=Math.max(O,te.p.distanceTo(m)*se)}let G=r?$((e.stepN-r+260)/160,0,1):0,L=G*G*(3-2*G),I=Math.atan2(-10-9*L,16-21*L),R=e.district?He(m.x,m.z):1/0,V=I;if(R<155){let te=vt(un(m.x,m.z)),se=Math.atan2(te.dx,te.dz)-I,Te=$((155-R)/110,0,1);V+=Math.atan2(Math.sin(se),Math.cos(se))*Te*Te*(3-2*Te)}y??(y=V);let B=V-y;y+=$(Math.atan2(Math.sin(B),Math.cos(B)),-.018,.018),x.set(Math.sin(y),.62-.22*L,Math.cos(y)).normalize();let J=Math.max(26-6*L,Math.min(u?67:49,(O+3)*2.35));p+=(J-p)*(p?.08:1)}function M(E){E.up.set(0,1,0),E.position.copy(m).addScaledVector(x,p*Math.max(1,1/E.aspect)),E.lookAt(m),E.fov=60}function T(E){E.up.set(0,0,-1),E.position.copy(o),E.position.y+=l*1.32,E.lookAt(o),E.fov=54}return{update:v,direct:M,overhead:T,get lens(){return c.some(E=>e.stepN>=E.start&&e.stepN<=E.end)?M:null},anchor:s,get hero(){return e.bikes[IC(t,e.stepN)]}}}function w_(t,e){let n=r=>e.bikes[r].name,i=t.ids.map(n).join(" + ");if(t.personal){let r=(t.end-t.start)/120;return w("\u51FA\u5C40\u524D ","Last ")+(r===10?"10":r.toFixed(2))+w(" \u79D2"," s")+(i?w("  \xB7  \u5C01\u9501\u8005 ","  \xB7  Blocked by ")+i:"")}return t.chain?n(t.target)+" \u2192 "+i:t.kinds[0]==="vault"?n(t.target)+w(" \u8D8A\u8FC7 "," clears ")+n(t.marks[0].ids[0])+w(" \u7684\u5149\u5899","\u2019s wall"):i+" \u2192 "+n(t.target)}function A0(t,e){if(t.tactical)return t.cues.findLast(([r])=>e>=r)[1];if(t.personal)return e===t.end?w("\u51FA\u5C40","Eliminated"):w("\u8DDD\u51FA\u5C40 ","Elimination in ")+((t.end-e)/120).toFixed(1)+w(" \u79D2"," s");let n=t.marks.at(-1);if(t.chain)return e<t.first-130?w("\u8FFD\u9010","Chase"):e<t.first?n.airAt===t.first?w("\u7A7A\u4E2D\u62E6\u622A","Air intercept"):w("\u62A2\u5360\u524D\u8DEF","Taking the lead"):e<n.at?n.doubleAir?w("\u7A7A\u4E2D\u62E6\u622A \xB7 \u9996\u6B21\u547D\u4E2D","Air intercept \xB7 First hit"):w("\u9996\u6B21\u5C01\u9501 \xB7 \u518D\u6B21\u51FA\u51FB","First hit \xB7 Back in pursuit"):n.doubleAir?w("\u7A7A\u4E2D\u53CC\u622A","Double air intercept"):n.final?w("\u8FDE\u7EED\u5C01\u9501 \xB7 \u51B3\u80DC","Streak \xB7 Match point"):w("\u8FDE\u7EED\u5C01\u9501","Streak");let i=t.marks.find(r=>r.kind!=="coop"&&r.at>=e-36)??n;return e>=n.at&&["hit","air","counter","final","crowd"].includes(n.kind)?Xr(Il[n.kind])+w("\u6210\u529F"," \xB7 Success"):e>=i.at-155&&e<=i.at+72?Xr(Il[i.kind]):t.ids.length>1&&zC(t)?w("\u534F\u540C\u8FFD\u51FB","Team pursuit"):w("\u8FFD\u9010","Chase")}function zC(t){return t.kinds.some(e=>e==="pinch"||e==="coop")}function S_(t,e,n,i,r,s,o,a,l){let c=l==="chase"||l==="helmet"?i.focus:null,u=r.tick,h=n.marks.find(E=>E.at>=u-36&&E.kind!=="coop")??n.marks.at(-1),d=u>=h.at-155?h.ids:n.ids,f=E=>E.team?E.dye:o,m='Arial,"PingFang SC","Microsoft YaHei",sans-serif',x=(E,b,A,S,C,P="left",D=m)=>(t.font="bold "+S+"px "+D,t.fillStyle=C,t.textAlign=P,t.fillText(E,b,A),t.measureText(E).width);t.drawImage(e,0,0,1920,1080),l==="top"&&T0(t,a,i.bikes,o,2,n.tactical?[n.target,...n.ids,...n.extra||[]]:null);let g=t.createLinearGradient(0,0,0,1080);if(g.addColorStop(0,"#020a18db"),g.addColorStop(.17,"#020a1800"),g.addColorStop(.73,"#020a1800"),g.addColorStop(1,"#020a18ef"),t.fillStyle=g,t.fillRect(0,0,1920,1080),x("RIFT",62,82,48,"#ff6638","left","Arial Black,Arial"),x(n.tactical?n.title+"   /   "+n.source:(i.classic?w("\u7ECF\u5178\u56DE\u653E","Classic replay"):or[i.mode])+"   /   #"+i.seed,218,79,28,"#edf5ff"),x(s(u/120),1858,82,38,"#fff","right","Menlo,monospace"),c){let E=n.tactical&&!n.soloWin&&!n.audit?w("\u88AB\u5C01\u9501\u8005","Target"):w("\u4E3B\u89D2\u89C6\u89D2","Rider");if(x(E+"  /  "+c.name,1858,130,28,f(c),"right"),l==="chase"&&n.tactical){let b=c.p.clone().project(a),A=(1+b.x)*960,S=(1-b.y)*540,C=c.alive?c.name:c.name+w(" \xB7 \u51FA\u5C40"," \xB7 OUT");t.save(),t.font="bold 25px Arial,sans-serif";let P=t.measureText(C).width+30;t.strokeStyle=f(c),t.lineWidth=3,t.beginPath(),t.moveTo(A+36,S),t.lineTo(A+70,S-25),t.lineTo(A+92,S-25),t.stroke(),t.fillStyle="#041322df",t.beginPath(),t.roundRect(A+92,S-48,P,46,8),t.fill(),t.stroke(),t.textBaseline="middle",x(C,A+107,S-24,25,"#fff"),t.restore()}}let p=h.kind==="vault",y=n.audit||n.personal||n.chain||n.soloWin||p?[n.target]:d,_=n.audit||n.personal||n.soloWin?[]:n.chain?d:p?[h.ids[0]]:[n.target],v=f(i.bikes[y[0]]),M=y.map(E=>i.bikes[E].name).join("  +  "),T=92+x(M,92,938,30,v);n.soloWin?x(w("   /   \u5269\u4F59\u5BF9\u624B ","   /   Rivals left ")+(i.left-1)+w("   \xB7   \u5C01\u9501 ","   \xB7   KOs ")+i.bikes[n.target].kills,T,938,30,"#fff"):n.personal&&d.length?x(w("   /   \u5C01\u9501\u8005 ","   /   Blocked by ")+i.bikes[d[0]].name,T,938,30,f(i.bikes[d[0]])):!n.personal&&!n.audit&&(T+=x(p?"   \u2191   ":"   \u2192   ",T,938,30,"#fff"));for(let[E,b]of _.entries())E&&(T+=x("   +   ",T,938,30,"#fff")),T+=x(i.bikes[b].name,T,938,30,f(i.bikes[b]));t.fillStyle=v,t.fillRect(63,912,7,100),x(A0(n,u),92,1009,n.tactical?45:53,"#fff"),r.quarter?x(w("0.25\xD7   \u6162\u52A8\u4F5C","0.25\xD7   Slow motion"),1858,1005,32,"#83fff2","right"):r.half&&x(w("0.5\xD7   \u6162\u52A8\u4F5C","0.5\xD7   Slow motion"),1858,1005,32,"#83fff2","right"),t.fillStyle="#73f7e3",t.fillRect(0,1075,1920*(u-n.start)/(n.end-n.start),5)}var N0=(t,e,n)=>{if(!e.has(t))throw TypeError("Cannot "+n)},W=(t,e,n)=>(N0(t,e,"read from private field"),n?n.call(t):e.get(t)),gt=(t,e,n)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,n)},kn=(t,e,n,i)=>(N0(t,e,"write to private field"),i?i.call(t,n):e.set(t,n),n),LC=(t,e,n,i)=>({set _(r){kn(t,e,r,n)},get _(){return W(t,e,i)}}),Mt=(t,e,n)=>(N0(t,e,"access private method"),n),At=new Uint8Array(8),Fr=new DataView(At.buffer),Sn=t=>[(t%256+256)%256],zt=t=>(Fr.setUint16(0,t,!1),[At[0],At[1]]),DC=t=>(Fr.setInt16(0,t,!1),[At[0],At[1]]),A_=t=>(Fr.setUint32(0,t,!1),[At[1],At[2],At[3]]),Ne=t=>(Fr.setUint32(0,t,!1),[At[0],At[1],At[2],At[3]]),NC=t=>(Fr.setInt32(0,t,!1),[At[0],At[1],At[2],At[3]]),oa=t=>(Fr.setUint32(0,Math.floor(t/2**32),!1),Fr.setUint32(4,t,!1),[At[0],At[1],At[2],At[3],At[4],At[5],At[6],At[7]]),U0=t=>(Fr.setInt16(0,2**8*t,!1),[At[0],At[1]]),Nr=t=>(Fr.setInt32(0,2**16*t,!1),[At[0],At[1],At[2],At[3]]),E0=t=>(Fr.setInt32(0,2**30*t,!1),[At[0],At[1],At[2],At[3]]),qi=(t,e=!1)=>{let n=Array(t.length).fill(null).map((i,r)=>t.charCodeAt(r));return e&&n.push(0),n},wd=t=>t&&t[t.length-1],F0=t=>{let e;for(let n of t)(!e||n.presentationTimestamp>e.presentationTimestamp)&&(e=n);return e},Ur=(t,e,n=!0)=>{let i=t*e;return n?Math.round(i):i},E_=t=>{let e=t*(Math.PI/180),n=Math.cos(e),i=Math.sin(e);return[n,i,0,-i,n,0,0,0,1]},b_=E_(0),C_=t=>[Nr(t[0]),Nr(t[1]),E0(t[2]),Nr(t[3]),Nr(t[4]),E0(t[5]),Nr(t[6]),Nr(t[7]),E0(t[8])],cu=t=>!t||typeof t!="object"?t:Array.isArray(t)?t.map(cu):Object.fromEntries(Object.entries(t).map(([e,n])=>[e,cu(n)])),Ll=t=>t>=0&&t<2**32,gn=(t,e,n)=>({type:t,contents:e&&new Uint8Array(e.flat(10)),children:n}),jt=(t,e,n,i,r)=>gn(t,[Sn(e),A_(n),i??[]],r),UC=t=>{let e=512;return t.fragmented?gn("ftyp",[qi("iso5"),Ne(e),qi("iso5"),qi("iso6"),qi("mp41")]):gn("ftyp",[qi("isom"),Ne(e),qi("isom"),t.holdsAvc?qi("avc1"):[],qi("mp41")])},b0=t=>({type:"mdat",largeSize:t}),FC=t=>({type:"free",size:t}),xd=(t,e,n=!1)=>gn("moov",null,[OC(e,t),...t.map(i=>BC(i,e)),n?xR(t):null]),OC=(t,e)=>{let n=Ur(Math.max(0,...e.filter(o=>o.samples.length>0).map(o=>{let a=F0(o.samples);return a.presentationTimestamp+a.duration})),I0),i=Math.max(...e.map(o=>o.id))+1,r=!Ll(t)||!Ll(n),s=r?oa:Ne;return jt("mvhd",+r,0,[s(t),s(t),Ne(I0),s(n),Nr(1),U0(1),Array(10).fill(0),C_(b_),Array(24).fill(0),Ne(i)])},BC=(t,e)=>gn("trak",null,[VC(t,e),HC(t,e)]),VC=(t,e)=>{let n=F0(t.samples),i=Ur(n?n.presentationTimestamp+n.duration:0,I0),r=!Ll(e)||!Ll(i),s=r?oa:Ne,o;return t.info.type==="video"?o=typeof t.info.rotation=="number"?E_(t.info.rotation):t.info.rotation:o=b_,jt("tkhd",+r,3,[s(e),s(e),Ne(t.id),Ne(0),s(i),Array(8).fill(0),zt(0),zt(0),U0(t.info.type==="audio"?1:0),zt(0),C_(o),Nr(t.info.type==="video"?t.info.width:0),Nr(t.info.type==="video"?t.info.height:0)])},HC=(t,e)=>gn("mdia",null,[GC(t,e),WC(t.info.type==="video"?"vide":"soun"),XC(t)]),GC=(t,e)=>{let n=F0(t.samples),i=Ur(n?n.presentationTimestamp+n.duration:0,t.timescale),r=!Ll(e)||!Ll(i),s=r?oa:Ne;return jt("mdhd",+r,0,[s(e),s(e),Ne(t.timescale),s(i),zt(21956),zt(0)])},WC=t=>jt("hdlr",0,0,[qi("mhlr"),qi(t),Ne(0),Ne(0),Ne(0),qi("mp4-muxer-hdlr",!0)]),XC=t=>gn("minf",null,[t.info.type==="video"?qC():YC(),jC(),JC(t)]),qC=()=>jt("vmhd",0,1,[zt(0),zt(0),zt(0),zt(0)]),YC=()=>jt("smhd",0,0,[zt(0),zt(0)]),jC=()=>gn("dinf",null,[ZC()]),ZC=()=>jt("dref",0,0,[Ne(1)],[KC()]),KC=()=>jt("url ",0,1),JC=t=>{let e=t.compositionTimeOffsetTable.length>1||t.compositionTimeOffsetTable.some(n=>n.sampleCompositionTimeOffset!==0);return gn("stbl",null,[$C(t),fR(t),hR(t),dR(t),pR(t),mR(t),e?gR(t):null])},$C=t=>jt("stsd",0,0,[Ne(1)],[t.info.type==="video"?QC(bR[t.info.codec],t):lR(RR[t.info.codec],t)]),QC=(t,e)=>gn(t,[Array(6).fill(0),zt(1),zt(0),zt(0),Array(12).fill(0),zt(e.info.width),zt(e.info.height),Ne(4718592),Ne(4718592),Ne(0),zt(1),Array(32).fill(0),zt(24),DC(65535)],[CR[e.info.codec](e),e.info.decoderConfig.colorSpace?iR(e):null]),eR={bt709:1,bt470bg:5,smpte170m:6},tR={bt709:1,smpte170m:6,"iec61966-2-1":13},nR={rgb:0,bt709:1,bt470bg:5,smpte170m:6},iR=t=>gn("colr",[qi("nclx"),zt(eR[t.info.decoderConfig.colorSpace.primaries]),zt(tR[t.info.decoderConfig.colorSpace.transfer]),zt(nR[t.info.decoderConfig.colorSpace.matrix]),Sn((t.info.decoderConfig.colorSpace.fullRange?1:0)<<7)]),rR=t=>t.info.decoderConfig&&gn("avcC",[...new Uint8Array(t.info.decoderConfig.description)]),sR=t=>t.info.decoderConfig&&gn("hvcC",[...new Uint8Array(t.info.decoderConfig.description)]),oR=t=>{if(!t.info.decoderConfig)return null;let e=t.info.decoderConfig;if(!e.colorSpace)throw new Error("'colorSpace' is required in the decoder config for VP9.");let n=e.codec.split("."),i=Number(n[1]),r=Number(n[2]),a=(Number(n[3])<<4)+(0<<1)+Number(e.colorSpace.fullRange);return jt("vpcC",1,0,[Sn(i),Sn(r),Sn(a),Sn(2),Sn(2),Sn(2),zt(0)])},aR=()=>{let n=(1<<7)+1;return gn("av1C",[n,0,0,0])},lR=(t,e)=>gn(t,[Array(6).fill(0),zt(1),zt(0),zt(0),Ne(0),zt(e.info.numberOfChannels),zt(16),zt(0),zt(0),Nr(e.info.sampleRate)],[IR[e.info.codec](e)]),cR=t=>{let e=new Uint8Array(t.info.decoderConfig.description);return jt("esds",0,0,[Ne(58753152),Sn(32+e.byteLength),zt(1),Sn(0),Ne(75530368),Sn(18+e.byteLength),Sn(64),Sn(21),A_(0),Ne(130071),Ne(130071),Ne(92307584),Sn(e.byteLength),...e,Ne(109084800),Sn(1),Sn(2)])},uR=t=>{let e=3840,n=0,i=t.info.decoderConfig?.description;if(i){if(i.byteLength<18)throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");let r=ArrayBuffer.isView(i)?new DataView(i.buffer,i.byteOffset,i.byteLength):new DataView(i);e=r.getUint16(10,!0),n=r.getInt16(14,!0)}return gn("dOps",[Sn(0),Sn(t.info.numberOfChannels),zt(e),Ne(t.info.sampleRate),U0(n),Sn(0)])},fR=t=>jt("stts",0,0,[Ne(t.timeToSampleTable.length),t.timeToSampleTable.map(e=>[Ne(e.sampleCount),Ne(e.sampleDelta)])]),hR=t=>{if(t.samples.every(n=>n.type==="key"))return null;let e=[...t.samples.entries()].filter(([,n])=>n.type==="key");return jt("stss",0,0,[Ne(e.length),e.map(([n])=>Ne(n+1))])},dR=t=>jt("stsc",0,0,[Ne(t.compactlyCodedChunkTable.length),t.compactlyCodedChunkTable.map(e=>[Ne(e.firstChunk),Ne(e.samplesPerChunk),Ne(1)])]),pR=t=>jt("stsz",0,0,[Ne(0),Ne(t.samples.length),t.samples.map(e=>Ne(e.size))]),mR=t=>t.finalizedChunks.length>0&&wd(t.finalizedChunks).offset>=2**32?jt("co64",0,0,[Ne(t.finalizedChunks.length),t.finalizedChunks.map(e=>oa(e.offset))]):jt("stco",0,0,[Ne(t.finalizedChunks.length),t.finalizedChunks.map(e=>Ne(e.offset))]),gR=t=>jt("ctts",0,0,[Ne(t.compositionTimeOffsetTable.length),t.compositionTimeOffsetTable.map(e=>[Ne(e.sampleCount),Ne(e.sampleCompositionTimeOffset)])]),xR=t=>gn("mvex",null,t.map(vR)),vR=t=>jt("trex",0,0,[Ne(t.id),Ne(1),Ne(0),Ne(0),Ne(0)]),T_=(t,e)=>gn("moof",null,[yR(t),...e.map(_R)]),yR=t=>jt("mfhd",0,0,[Ne(t)]),R_=t=>{let e=0,n=0,i=0,r=0,s=t.type==="delta";return n|=+s,s?e|=1:e|=2,e<<24|n<<16|i<<8|r},_R=t=>gn("traf",null,[MR(t),wR(t),SR(t)]),MR=t=>{let e=0;e|=8,e|=16,e|=32,e|=131072;let n=t.currentChunk.samples[1]??t.currentChunk.samples[0],i={duration:n.timescaleUnitsToNextSample,size:n.size,flags:R_(n)};return jt("tfhd",0,e,[Ne(t.id),Ne(i.duration),Ne(i.size),Ne(i.flags)])},wR=t=>jt("tfdt",1,0,[oa(Ur(t.currentChunk.startTimestamp,t.timescale))]),SR=t=>{let e=t.currentChunk.samples.map(x=>x.timescaleUnitsToNextSample),n=t.currentChunk.samples.map(x=>x.size),i=t.currentChunk.samples.map(R_),r=t.currentChunk.samples.map(x=>Ur(x.presentationTimestamp-x.decodeTimestamp,t.timescale)),s=new Set(e),o=new Set(n),a=new Set(i),l=new Set(r),c=a.size===2&&i[0]!==i[1],u=s.size>1,h=o.size>1,d=!c&&a.size>1,f=l.size>1||[...l].some(x=>x!==0),m=0;return m|=1,m|=4*+c,m|=256*+u,m|=512*+h,m|=1024*+d,m|=2048*+f,jt("trun",1,m,[Ne(t.currentChunk.samples.length),Ne(t.currentChunk.offset-t.currentChunk.moofOffset||0),c?Ne(i[0]):[],t.currentChunk.samples.map((x,g)=>[u?Ne(e[g]):[],h?Ne(n[g]):[],d?Ne(i[g]):[],f?NC(r[g]):[]])])},TR=t=>gn("mfra",null,[...t.map(AR),ER()]),AR=(t,e)=>jt("tfra",1,0,[Ne(t.id),Ne(63),Ne(t.finalizedChunks.length),t.finalizedChunks.map(i=>[oa(Ur(i.startTimestamp,t.timescale)),oa(i.moofOffset),Ne(e+1),Ne(1),Ne(1)])]),ER=()=>jt("mfro",0,0,[Ne(0)]),bR={avc:"avc1",hevc:"hvc1",vp9:"vp09",av1:"av01"},CR={avc:rR,hevc:sR,vp9:oR,av1:aR},RR={aac:"mp4a",opus:"Opus"},IR={aac:cR,opus:uR},cN=Symbol("isTarget"),Cd=class{},O0=class extends Cd{constructor(){super(...arguments),this.buffer=null}},I_=class extends Cd{constructor(t){if(super(),this.options=t,typeof t!="object")throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");if(t.onData){if(typeof t.onData!="function")throw new TypeError("options.onData, when provided, must be a function.");if(t.onData.length<2)throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.")}if(t.chunked!==void 0&&typeof t.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(t.chunkSize!==void 0&&(!Number.isInteger(t.chunkSize)||t.chunkSize<1024))throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.")}},kR=class extends Cd{constructor(t,e){if(super(),this.stream=t,this.options=e,!(t instanceof FileSystemWritableFileStream))throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");if(e!==void 0&&typeof e!="object")throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");if(e&&e.chunkSize!==void 0&&(!Number.isInteger(e.chunkSize)||e.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer")}},ta,kl,k_=class{constructor(){this.pos=0,gt(this,ta,new Uint8Array(8)),gt(this,kl,new DataView(W(this,ta).buffer)),this.offsets=new WeakMap}seek(t){this.pos=t}writeU32(t){W(this,kl).setUint32(0,t,!1),this.write(W(this,ta).subarray(0,4))}writeU64(t){W(this,kl).setUint32(0,Math.floor(t/2**32),!1),W(this,kl).setUint32(4,t,!1),this.write(W(this,ta).subarray(0,8))}writeAscii(t){for(let e=0;e<t.length;e++)W(this,kl).setUint8(e%8,t.charCodeAt(e)),e%8===7&&this.write(W(this,ta));t.length%8!==0&&this.write(W(this,ta).subarray(0,t.length%8))}writeBox(t){if(this.offsets.set(t,this.pos),t.contents&&!t.children)this.writeBoxHeader(t,t.size??t.contents.byteLength+8),this.write(t.contents);else{let e=this.pos;if(this.writeBoxHeader(t,0),t.contents&&this.write(t.contents),t.children)for(let r of t.children)r&&this.writeBox(r);let n=this.pos,i=t.size??n-e;this.seek(e),this.writeBoxHeader(t,i),this.seek(n)}}writeBoxHeader(t,e){this.writeU32(t.largeSize?1:e),this.writeAscii(t.type),t.largeSize&&this.writeU64(e)}measureBoxHeader(t){return 8+(t.largeSize?8:0)}patchBox(t){let e=this.pos;this.seek(this.offsets.get(t)),this.writeBox(t),this.seek(e)}measureBox(t){if(t.contents&&!t.children)return this.measureBoxHeader(t)+t.contents.byteLength;{let e=this.measureBoxHeader(t);if(t.contents&&(e+=t.contents.byteLength),t.children)for(let n of t.children)n&&(e+=this.measureBox(n));return e}}};ta=new WeakMap;kl=new WeakMap;var vd,sa,pu,au,yd,C0,PR=class extends k_{constructor(t){super(),gt(this,yd),gt(this,vd,void 0),gt(this,sa,new ArrayBuffer(2**16)),gt(this,pu,new Uint8Array(W(this,sa))),gt(this,au,0),kn(this,vd,t)}write(t){Mt(this,yd,C0).call(this,this.pos+t.byteLength),W(this,pu).set(t,this.pos),this.pos+=t.byteLength,kn(this,au,Math.max(W(this,au),this.pos))}finalize(){Mt(this,yd,C0).call(this,this.pos),W(this,vd).buffer=W(this,sa).slice(0,Math.max(W(this,au),this.pos))}};vd=new WeakMap;sa=new WeakMap;pu=new WeakMap;au=new WeakMap;yd=new WeakSet;C0=function(t){let e=W(this,sa).byteLength;for(;e<t;)e*=2;if(e===W(this,sa).byteLength)return;let n=new ArrayBuffer(e),i=new Uint8Array(n);i.set(W(this,pu),0),kn(this,sa,n),kn(this,pu,i)};var zR=2**24,LR=2,uu,na,lu,Ms,Ri,Sd,R0,B0,P_,V0,z_,fu,Td,H0=class extends k_{constructor(t){super(),gt(this,Sd),gt(this,B0),gt(this,V0),gt(this,fu),gt(this,uu,void 0),gt(this,na,[]),gt(this,lu,void 0),gt(this,Ms,void 0),gt(this,Ri,[]),kn(this,uu,t),kn(this,lu,t.options?.chunked??!1),kn(this,Ms,t.options?.chunkSize??zR)}write(t){W(this,na).push({data:t.slice(),start:this.pos}),this.pos+=t.byteLength}flush(){if(W(this,na).length===0)return;let t=[],e=[...W(this,na)].sort((n,i)=>n.start-i.start);t.push({start:e[0].start,size:e[0].data.byteLength});for(let n=1;n<e.length;n++){let i=t[t.length-1],r=e[n];r.start<=i.start+i.size?i.size=Math.max(i.size,r.start+r.data.byteLength-i.start):t.push({start:r.start,size:r.data.byteLength})}for(let n of t){n.data=new Uint8Array(n.size);for(let i of W(this,na))n.start<=i.start&&i.start<n.start+n.size&&n.data.set(i.data,i.start-n.start);W(this,lu)?(Mt(this,Sd,R0).call(this,n.data,n.start),Mt(this,fu,Td).call(this)):W(this,uu).options.onData?.(n.data,n.start)}W(this,na).length=0}finalize(){W(this,lu)&&Mt(this,fu,Td).call(this,!0)}};uu=new WeakMap;na=new WeakMap;lu=new WeakMap;Ms=new WeakMap;Ri=new WeakMap;Sd=new WeakSet;R0=function(t,e){let n=W(this,Ri).findIndex(a=>a.start<=e&&e<a.start+W(this,Ms));n===-1&&(n=Mt(this,V0,z_).call(this,e));let i=W(this,Ri)[n],r=e-i.start,s=t.subarray(0,Math.min(W(this,Ms)-r,t.byteLength));i.data.set(s,r);let o={start:r,end:r+s.byteLength};if(Mt(this,B0,P_).call(this,i,o),i.written[0].start===0&&i.written[0].end===W(this,Ms)&&(i.shouldFlush=!0),W(this,Ri).length>LR){for(let a=0;a<W(this,Ri).length-1;a++)W(this,Ri)[a].shouldFlush=!0;Mt(this,fu,Td).call(this)}s.byteLength<t.byteLength&&Mt(this,Sd,R0).call(this,t.subarray(s.byteLength),e+s.byteLength)};B0=new WeakSet;P_=function(t,e){let n=0,i=t.written.length-1,r=-1;for(;n<=i;){let s=Math.floor(n+(i-n+1)/2);t.written[s].start<=e.start?(n=s+1,r=s):i=s-1}for(t.written.splice(r+1,0,e),(r===-1||t.written[r].end<e.start)&&r++;r<t.written.length-1&&t.written[r].end>=t.written[r+1].start;)t.written[r].end=Math.max(t.written[r].end,t.written[r+1].end),t.written.splice(r+1,1)};V0=new WeakSet;z_=function(t){let n={start:Math.floor(t/W(this,Ms))*W(this,Ms),data:new Uint8Array(W(this,Ms)),written:[],shouldFlush:!1};return W(this,Ri).push(n),W(this,Ri).sort((i,r)=>i.start-r.start),W(this,Ri).indexOf(n)};fu=new WeakSet;Td=function(t=!1){for(let e=0;e<W(this,Ri).length;e++){let n=W(this,Ri)[e];if(!(!n.shouldFlush&&!t)){for(let i of n.written)W(this,uu).options.onData?.(n.data.subarray(i.start,i.end),n.start+i.start);W(this,Ri).splice(e--,1)}}};var DR=class extends H0{constructor(t){super(new I_({onData:(e,n)=>t.stream.write({type:"write",data:e,position:n}),chunked:!0,chunkSize:t.options?.chunkSize}))}},I0=1e3,NR=["avc","hevc","vp9","av1"],UR=["aac","opus"],FR=2082844800,OR=["strict","offset","cross-track-offset"],Xe,st,Ad,Ci,Un,In,Pl,zl,G0,ia,ra,hu,k0,L_,P0,D_,W0,N_,z0,U_,X0,F_,_d,L0,Dr,_s,q0,O_,du,Ed,bd,Y0,Dl,mu,Md,D0,B_=class{constructor(t){if(gt(this,k0),gt(this,P0),gt(this,W0),gt(this,z0),gt(this,X0),gt(this,_d),gt(this,Dr),gt(this,q0),gt(this,du),gt(this,bd),gt(this,Dl),gt(this,Md),gt(this,Xe,void 0),gt(this,st,void 0),gt(this,Ad,void 0),gt(this,Ci,void 0),gt(this,Un,null),gt(this,In,null),gt(this,Pl,Math.floor(Date.now()/1e3)+FR),gt(this,zl,[]),gt(this,G0,1),gt(this,ia,[]),gt(this,ra,[]),gt(this,hu,!1),Mt(this,k0,L_).call(this,t),t.video=cu(t.video),t.audio=cu(t.audio),t.fastStart=cu(t.fastStart),this.target=t.target,kn(this,Xe,{firstTimestampBehavior:"strict",...t}),t.target instanceof O0)kn(this,st,new PR(t.target));else if(t.target instanceof I_)kn(this,st,new H0(t.target));else if(t.target instanceof kR)kn(this,st,new DR(t.target));else throw new Error(`Invalid target: ${t.target}`);Mt(this,z0,U_).call(this),Mt(this,P0,D_).call(this)}addVideoChunk(t,e,n,i){if(!(t instanceof EncodedVideoChunk))throw new TypeError("addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.");if(e&&typeof e!="object")throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");if(n!==void 0&&(!Number.isFinite(n)||n<0))throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");if(i!==void 0&&!Number.isFinite(i))throw new TypeError("addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number.");let r=new Uint8Array(t.byteLength);t.copyTo(r),this.addVideoChunkRaw(r,t.type,n??t.timestamp,t.duration,e,i)}addVideoChunkRaw(t,e,n,i,r,s){if(!(t instanceof Uint8Array))throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(n)||n<0)throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.");if(r&&typeof r!="object")throw new TypeError("addVideoChunkRaw's fifth argument (meta), when provided, must be an object.");if(s!==void 0&&!Number.isFinite(s))throw new TypeError("addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number.");if(Mt(this,Md,D0).call(this),!W(this,Xe).video)throw new Error("No video track declared.");if(typeof W(this,Xe).fastStart=="object"&&W(this,Un).samples.length===W(this,Xe).fastStart.expectedVideoChunks)throw new Error(`Cannot add more video chunks than specified in 'fastStart' (${W(this,Xe).fastStart.expectedVideoChunks}).`);let o=Mt(this,_d,L0).call(this,W(this,Un),t,e,n,i,r,s);if(W(this,Xe).fastStart==="fragmented"&&W(this,In)){for(;W(this,ra).length>0&&W(this,ra)[0].decodeTimestamp<=o.decodeTimestamp;){let a=W(this,ra).shift();Mt(this,Dr,_s).call(this,W(this,In),a)}o.decodeTimestamp<=W(this,In).lastDecodeTimestamp?Mt(this,Dr,_s).call(this,W(this,Un),o):W(this,ia).push(o)}else Mt(this,Dr,_s).call(this,W(this,Un),o)}addAudioChunk(t,e,n){if(!(t instanceof EncodedAudioChunk))throw new TypeError("addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.");if(e&&typeof e!="object")throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");if(n!==void 0&&(!Number.isFinite(n)||n<0))throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");let i=new Uint8Array(t.byteLength);t.copyTo(i),this.addAudioChunkRaw(i,t.type,n??t.timestamp,t.duration,e)}addAudioChunkRaw(t,e,n,i,r){if(!(t instanceof Uint8Array))throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(n)||n<0)throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.");if(r&&typeof r!="object")throw new TypeError("addAudioChunkRaw's fifth argument (meta), when provided, must be an object.");if(Mt(this,Md,D0).call(this),!W(this,Xe).audio)throw new Error("No audio track declared.");if(typeof W(this,Xe).fastStart=="object"&&W(this,In).samples.length===W(this,Xe).fastStart.expectedAudioChunks)throw new Error(`Cannot add more audio chunks than specified in 'fastStart' (${W(this,Xe).fastStart.expectedAudioChunks}).`);let s=Mt(this,_d,L0).call(this,W(this,In),t,e,n,i,r);if(W(this,Xe).fastStart==="fragmented"&&W(this,Un)){for(;W(this,ia).length>0&&W(this,ia)[0].decodeTimestamp<=s.decodeTimestamp;){let o=W(this,ia).shift();Mt(this,Dr,_s).call(this,W(this,Un),o)}s.decodeTimestamp<=W(this,Un).lastDecodeTimestamp?Mt(this,Dr,_s).call(this,W(this,In),s):W(this,ra).push(s)}else Mt(this,Dr,_s).call(this,W(this,In),s)}finalize(){if(W(this,hu))throw new Error("Cannot finalize a muxer more than once.");if(W(this,Xe).fastStart==="fragmented"){for(let e of W(this,ia))Mt(this,Dr,_s).call(this,W(this,Un),e);for(let e of W(this,ra))Mt(this,Dr,_s).call(this,W(this,In),e);Mt(this,bd,Y0).call(this,!1)}else W(this,Un)&&Mt(this,du,Ed).call(this,W(this,Un)),W(this,In)&&Mt(this,du,Ed).call(this,W(this,In));let t=[W(this,Un),W(this,In)].filter(Boolean);if(W(this,Xe).fastStart==="in-memory"){let e;for(let i=0;i<2;i++){let r=xd(t,W(this,Pl)),s=W(this,st).measureBox(r);e=W(this,st).measureBox(W(this,Ci));let o=W(this,st).pos+s+e;for(let a of W(this,zl)){a.offset=o;for(let{data:l}of a.samples)o+=l.byteLength,e+=l.byteLength}if(o<2**32)break;e>=2**32&&(W(this,Ci).largeSize=!0)}let n=xd(t,W(this,Pl));W(this,st).writeBox(n),W(this,Ci).size=e,W(this,st).writeBox(W(this,Ci));for(let i of W(this,zl))for(let r of i.samples)W(this,st).write(r.data),r.data=null}else if(W(this,Xe).fastStart==="fragmented"){let e=W(this,st).pos,n=TR(t);W(this,st).writeBox(n);let i=W(this,st).pos-e;W(this,st).seek(W(this,st).pos-4),W(this,st).writeU32(i)}else{let e=W(this,st).offsets.get(W(this,Ci)),n=W(this,st).pos-e;W(this,Ci).size=n,W(this,Ci).largeSize=n>=2**32,W(this,st).patchBox(W(this,Ci));let i=xd(t,W(this,Pl));if(typeof W(this,Xe).fastStart=="object"){W(this,st).seek(W(this,Ad)),W(this,st).writeBox(i);let r=e-W(this,st).pos;W(this,st).writeBox(FC(r))}else W(this,st).writeBox(i)}Mt(this,Dl,mu).call(this),W(this,st).finalize(),kn(this,hu,!0)}};Xe=new WeakMap;st=new WeakMap;Ad=new WeakMap;Ci=new WeakMap;Un=new WeakMap;In=new WeakMap;Pl=new WeakMap;zl=new WeakMap;G0=new WeakMap;ia=new WeakMap;ra=new WeakMap;hu=new WeakMap;k0=new WeakSet;L_=function(t){if(typeof t!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(t.target instanceof Cd))throw new TypeError("The target must be provided and an instance of Target.");if(t.video){if(!NR.includes(t.video.codec))throw new TypeError(`Unsupported video codec: ${t.video.codec}`);if(!Number.isInteger(t.video.width)||t.video.width<=0)throw new TypeError(`Invalid video width: ${t.video.width}. Must be a positive integer.`);if(!Number.isInteger(t.video.height)||t.video.height<=0)throw new TypeError(`Invalid video height: ${t.video.height}. Must be a positive integer.`);let e=t.video.rotation;if(typeof e=="number"&&![0,90,180,270].includes(e))throw new TypeError(`Invalid video rotation: ${e}. Has to be 0, 90, 180 or 270.`);if(Array.isArray(e)&&(e.length!==9||e.some(n=>typeof n!="number")))throw new TypeError(`Invalid video transformation matrix: ${e.join()}`);if(t.video.frameRate!==void 0&&(!Number.isInteger(t.video.frameRate)||t.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${t.video.frameRate}. Must be a positive integer.`)}if(t.audio){if(!UR.includes(t.audio.codec))throw new TypeError(`Unsupported audio codec: ${t.audio.codec}`);if(!Number.isInteger(t.audio.numberOfChannels)||t.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${t.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(t.audio.sampleRate)||t.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${t.audio.sampleRate}. Must be a positive integer.`)}if(t.firstTimestampBehavior&&!OR.includes(t.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${t.firstTimestampBehavior}`);if(typeof t.fastStart=="object"){if(t.video){if(t.fastStart.expectedVideoChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedVideoChunks'.");if(!Number.isInteger(t.fastStart.expectedVideoChunks)||t.fastStart.expectedVideoChunks<0)throw new TypeError("'expectedVideoChunks' must be a non-negative integer.")}if(t.audio){if(t.fastStart.expectedAudioChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedAudioChunks'.");if(!Number.isInteger(t.fastStart.expectedAudioChunks)||t.fastStart.expectedAudioChunks<0)throw new TypeError("'expectedAudioChunks' must be a non-negative integer.")}}else if(![!1,"in-memory","fragmented"].includes(t.fastStart))throw new TypeError("'fastStart' option must be false, 'in-memory', 'fragmented' or an object.");if(t.minFragmentDuration!==void 0&&(!Number.isFinite(t.minFragmentDuration)||t.minFragmentDuration<0))throw new TypeError("'minFragmentDuration' must be a non-negative number.")};P0=new WeakSet;D_=function(){if(W(this,st).writeBox(UC({holdsAvc:W(this,Xe).video?.codec==="avc",fragmented:W(this,Xe).fastStart==="fragmented"})),kn(this,Ad,W(this,st).pos),W(this,Xe).fastStart==="in-memory")kn(this,Ci,b0(!1));else if(W(this,Xe).fastStart!=="fragmented"){if(typeof W(this,Xe).fastStart=="object"){let t=Mt(this,W0,N_).call(this);W(this,st).seek(W(this,st).pos+t)}kn(this,Ci,b0(!0)),W(this,st).writeBox(W(this,Ci))}Mt(this,Dl,mu).call(this)};W0=new WeakSet;N_=function(){if(typeof W(this,Xe).fastStart!="object")return;let t=0,e=[W(this,Xe).fastStart.expectedVideoChunks,W(this,Xe).fastStart.expectedAudioChunks];for(let n of e)n&&(t+=8*Math.ceil(2/3*n),t+=4*n,t+=12*Math.ceil(2/3*n),t+=4*n,t+=8*n);return t+=4096,t};z0=new WeakSet;U_=function(){if(W(this,Xe).video&&kn(this,Un,{id:1,info:{type:"video",codec:W(this,Xe).video.codec,width:W(this,Xe).video.width,height:W(this,Xe).video.height,rotation:W(this,Xe).video.rotation??0,decoderConfig:null},timescale:W(this,Xe).video.frameRate??57600,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),W(this,Xe).audio&&(kn(this,In,{id:W(this,Xe).video?2:1,info:{type:"audio",codec:W(this,Xe).audio.codec,numberOfChannels:W(this,Xe).audio.numberOfChannels,sampleRate:W(this,Xe).audio.sampleRate,decoderConfig:null},timescale:W(this,Xe).audio.sampleRate,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),W(this,Xe).audio.codec==="aac")){let t=Mt(this,X0,F_).call(this,2,W(this,Xe).audio.sampleRate,W(this,Xe).audio.numberOfChannels);W(this,In).info.decoderConfig={codec:W(this,Xe).audio.codec,description:t,numberOfChannels:W(this,Xe).audio.numberOfChannels,sampleRate:W(this,Xe).audio.sampleRate}}};X0=new WeakSet;F_=function(t,e,n){let r=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350].indexOf(e),s=n,o="";o+=t.toString(2).padStart(5,"0"),o+=r.toString(2).padStart(4,"0"),r===15&&(o+=e.toString(2).padStart(24,"0")),o+=s.toString(2).padStart(4,"0");let a=Math.ceil(o.length/8)*8;o=o.padEnd(a,"0");let l=new Uint8Array(o.length/8);for(let c=0;c<o.length;c+=8)l[c/8]=parseInt(o.slice(c,c+8),2);return l};_d=new WeakSet;L0=function(t,e,n,i,r,s,o){let a=i/1e6,l=(i-(o??0))/1e6,c=r/1e6,u=Mt(this,q0,O_).call(this,a,l,t);return a=u.presentationTimestamp,l=u.decodeTimestamp,s?.decoderConfig&&(t.info.decoderConfig===null?t.info.decoderConfig=s.decoderConfig:Object.assign(t.info.decoderConfig,s.decoderConfig)),{presentationTimestamp:a,decodeTimestamp:l,duration:c,data:e,size:e.byteLength,type:n,timescaleUnitsToNextSample:Ur(c,t.timescale)}};Dr=new WeakSet;_s=function(t,e){W(this,Xe).fastStart!=="fragmented"&&t.samples.push(e);let n=Ur(e.presentationTimestamp-e.decodeTimestamp,t.timescale);if(t.lastTimescaleUnits!==null){let r=Ur(e.decodeTimestamp,t.timescale,!1),s=Math.round(r-t.lastTimescaleUnits);if(t.lastTimescaleUnits+=s,t.lastSample.timescaleUnitsToNextSample=s,W(this,Xe).fastStart!=="fragmented"){let o=wd(t.timeToSampleTable);o.sampleCount===1?(o.sampleDelta=s,o.sampleCount++):o.sampleDelta===s?o.sampleCount++:(o.sampleCount--,t.timeToSampleTable.push({sampleCount:2,sampleDelta:s}));let a=wd(t.compositionTimeOffsetTable);a.sampleCompositionTimeOffset===n?a.sampleCount++:t.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:n})}}else t.lastTimescaleUnits=0,W(this,Xe).fastStart!=="fragmented"&&(t.timeToSampleTable.push({sampleCount:1,sampleDelta:Ur(e.duration,t.timescale)}),t.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:n}));t.lastSample=e;let i=!1;if(!t.currentChunk)i=!0;else{let r=e.presentationTimestamp-t.currentChunk.startTimestamp;if(W(this,Xe).fastStart==="fragmented"){let s=W(this,Un)??W(this,In),o=W(this,Xe).minFragmentDuration??1;t===s&&e.type==="key"&&r>=o&&(i=!0,Mt(this,bd,Y0).call(this))}else i=r>=.5}i&&(t.currentChunk&&Mt(this,du,Ed).call(this,t),t.currentChunk={startTimestamp:e.presentationTimestamp,samples:[]}),t.currentChunk.samples.push(e)};q0=new WeakSet;O_=function(t,e,n){let i=W(this,Xe).firstTimestampBehavior==="strict",r=n.lastDecodeTimestamp===-1;if(i&&r&&e!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received DTS=${e}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`);if(W(this,Xe).firstTimestampBehavior==="offset"||W(this,Xe).firstTimestampBehavior==="cross-track-offset"){n.firstDecodeTimestamp===void 0&&(n.firstDecodeTimestamp=e);let o;W(this,Xe).firstTimestampBehavior==="offset"?o=n.firstDecodeTimestamp:o=Math.min(W(this,Un)?.firstDecodeTimestamp??1/0,W(this,In)?.firstDecodeTimestamp??1/0),e-=o,t-=o}if(e<n.lastDecodeTimestamp)throw new Error(`Timestamps must be monotonically increasing (DTS went from ${n.lastDecodeTimestamp*1e6} to ${e*1e6}).`);return n.lastDecodeTimestamp=e,{presentationTimestamp:t,decodeTimestamp:e}};du=new WeakSet;Ed=function(t){if(W(this,Xe).fastStart==="fragmented")throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");if(t.currentChunk){if(t.finalizedChunks.push(t.currentChunk),W(this,zl).push(t.currentChunk),(t.compactlyCodedChunkTable.length===0||wd(t.compactlyCodedChunkTable).samplesPerChunk!==t.currentChunk.samples.length)&&t.compactlyCodedChunkTable.push({firstChunk:t.finalizedChunks.length,samplesPerChunk:t.currentChunk.samples.length}),W(this,Xe).fastStart==="in-memory"){t.currentChunk.offset=0;return}t.currentChunk.offset=W(this,st).pos;for(let e of t.currentChunk.samples)W(this,st).write(e.data),e.data=null;Mt(this,Dl,mu).call(this)}};bd=new WeakSet;Y0=function(t=!0){if(W(this,Xe).fastStart!=="fragmented")throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");let e=[W(this,Un),W(this,In)].filter(a=>a&&a.currentChunk);if(e.length===0)return;let n=LC(this,G0)._++;if(n===1){let a=xd(e,W(this,Pl),!0);W(this,st).writeBox(a)}let i=W(this,st).pos,r=T_(n,e);W(this,st).writeBox(r);{let a=b0(!1),l=0;for(let u of e)for(let h of u.currentChunk.samples)l+=h.size;let c=W(this,st).measureBox(a)+l;c>=2**32&&(a.largeSize=!0,c=W(this,st).measureBox(a)+l),a.size=c,W(this,st).writeBox(a)}for(let a of e){a.currentChunk.offset=W(this,st).pos,a.currentChunk.moofOffset=i;for(let l of a.currentChunk.samples)W(this,st).write(l.data),l.data=null}let s=W(this,st).pos;W(this,st).seek(W(this,st).offsets.get(r));let o=T_(n,e);W(this,st).writeBox(o),W(this,st).seek(s);for(let a of e)a.finalizedChunks.push(a.currentChunk),W(this,zl).push(a.currentChunk),a.currentChunk=null;t&&Mt(this,Dl,mu).call(this)};Dl=new WeakSet;mu=function(){W(this,st)instanceof H0&&W(this,st).flush()};Md=new WeakSet;D0=function(){if(W(this,hu))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")};var gu={};Hw(gu,{createMixer:()=>Rd,init:()=>j0,mix:()=>ws,mute:()=>Id,sound:()=>Or});var V_=[1,1.008,2.01,3.98];function Rd(t){let e=0,n=()=>t?e:i.currentTime,i,r,s,o,a,l,c,u,h=!1,d=0,f=0,m=!1;function x(){try{if(i&&!t&&i.state!=="running"&&i.resume(),r)return;if(i??(i=t||new AudioContext),!t&&i.state==="suspended"&&!navigator.userActivation?.hasBeenActive){i.onstatechange=()=>{i?.state==="running"&&x()};return}t||(i.onstatechange=null),r=i.createGain();let v=i.createDynamicsCompressor();r.connect(v),v.connect(i.destination),r.gain.value=h?0:.52,s=i.createGain(),s.gain.value=0,s.connect(r),o=V_.map((E,b)=>{let A=i.createOscillator(),S=i.createGain();return S.gain.value=[.21,.1,.047,.02][b],A.type=b?"sine":"triangle",A.connect(S),S.connect(s),A.start(),A});let M=i.createBuffer(1,i.sampleRate*2,i.sampleRate),T=M.getChannelData(0);for(let E=0;E<T.length;E++)T[E]=Math.random()*2-1;l=i.createBufferSource(),l.buffer=M,l.loop=!0,c=i.createBiquadFilter(),a=i.createGain(),l.connect(c),c.connect(a),a.connect(r),a.gain.value=0,l.start()}catch{i=r=null}}function g(v,M,T,E,b="sine",A=n()){let S=b==="noise"?i.createBufferSource():i.createOscillator(),C=i.createGain();b==="noise"?S.buffer=l.buffer:(S.type=b,S.frequency.setValueAtTime(v,A),S.frequency.exponentialRampToValueAtTime(M,A+T)),C.gain.setValueAtTime(1e-4,A),C.gain.exponentialRampToValueAtTime(E,A+.009),C.gain.exponentialRampToValueAtTime(1e-4,A+T),S.connect(C),C.connect(r),S.start(A),S.stop(A+T+.01)}function p(v){if(r){if(v==="bump"||v==="ceiling"){g(196,37,.28,.46,"triangle"),g(0,0,.19,.28,"noise"),g(690,91,.125,.11,"sawtooth");return}if(v==="graze"){g(0,0,.17,.12,"noise"),g(1020,174,.22,.076,"triangle");return}if(v==="hit"||v==="crash"||v==="land")g(124,29,.46,.39,"triangle"),g(0,0,v==="crash"?.73:.24,.23,"noise");else if(v==="moment")g(660,740,.11,.095,"triangle"),g(988,1175,.22,.11,"sine",n()+.075);else if(v==="pad"||v==="pass")g(330,1320,.39,.17),g(660,1980,.52,.064);else if(v==="go"||v==="win")for(let M=0;M<3;M++)g([440,660,880][M],880,.52,.2,"sine",n()+.072*M);else g(v==="tick"?440:770,v==="tick"?440:500,.19,.16)}}function y(v){h=v,r&&r.gain.setTargetAtTime(v?0:.52,n(),.025)}function _(v,M=!1){if(!r)return;let T=n(),E=v?.focus||v?.me,b=E?E.speed/(v.arena?v.classic?42:57:100):0,A=E?.alive&&!M&&!v.broadcast,S=A?b:-1;if(S!==u&&(s.gain.setTargetAtTime(A?.4*(.29+.52*b):0,T,.07),a.gain.setTargetAtTime(A?.24*b*b:0,T,.09),c.frequency.setTargetAtTime(420+b*1260,T,.11)),A||u!==-1){let C=57+b*147+(E?.boost?28:0)+Math.sin(T*6)*1.34;for(let P=0;P<o.length;P++)o[P].frequency.setTargetAtTime(C*V_[P],T,.04)}if(u=S,!E){m=!1;return}for(m||(d=0,f=T,m=!0),f<T&&(f=T);f<T+.12;){let C=d%16,P=[55,55,43.654,48.999][(d>>4)%4];if(C%4===0&&g(133,34,.34,.47,"sine",f),C%8===4&&g(0,0,.2,.11,"noise",f),C%2===0&&g(0,0,.052,.045,"noise",f),(C%4===2||C===7||C===13)&&g(P,P,.31,.29,"triangle",f),d>=32&&C%2===1){let D=P*[4,6,8,12,8,6,8,6][C>>1];g(D,D,.33,.045,"triangle",f)}f+=60/132/4,d++}}return{init:x,sound:p,mix:_,mute:y,at(v){e=v}}}var{init:j0,sound:Or,mix:ws,mute:Id}=Rd();var H_=()=>new Promise(t=>setTimeout(t,0)),xu=48e3,Z0=1;async function BR(){if(!(!globalThis.AudioEncoder||!globalThis.OfflineAudioContext))for(let t of["mp4a.40.2","opus"]){let e={codec:t,sampleRate:xu,numberOfChannels:Z0,bitrate:128e3};if((await AudioEncoder.isConfigSupported(e).catch(()=>null))?.supported)return e}}async function VR(t,e,n,i){let r=(await t.startRendering()).getChannelData(0),s=e.codec==="opus"?960:1024,o,a=new AudioEncoder({output:(l,c)=>{try{n.addAudioChunk(l,c)}catch(u){o=u}},error:l=>o=l});try{a.configure(e);for(let l=0;l<r.length;l+=s){i.throwIfAborted();let c=r.subarray(l,l+s),u=new AudioData({format:"f32",numberOfFrames:c.length,numberOfChannels:Z0,sampleRate:xu,data:c,timestamp:Math.round(l*1e6/xu)});try{a.encode(u)}finally{u.close()}for(;a.encodeQueueSize>=48;)await H_(),i.throwIfAborted();if(o)throw o}if(await a.flush(),o)throw o}finally{a.state!=="closed"&&a.close()}}async function G_(t,e,n,i,r,s){let o=t.width,a=t.height,l={codec:"avc1.64002a",width:o,height:a,bitrate:22e6,framerate:60,latencyMode:"realtime",avc:{format:"avc"}};if(!globalThis.VideoEncoder||!(await VideoEncoder.isConfigSupported(l)).supported)throw new Error(w("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u7F16\u7801 H.264\uFF0C\u8BF7\u7528\u652F\u6301\u786C\u4EF6\u52A0\u901F\u7684 Edge \u6216 Chrome \u6253\u5F00\u6E38\u620F\u3002","H.264 encoding unavailable. Try Edge or Chrome with hardware acceleration."));let c=s?null:await BR(),u=c&&new OfflineAudioContext(1,e*800,xu),h=u&&Rd(u);h?.init();let d=new O0,f=new B_({target:d,video:{codec:"avc",width:o,height:a,frameRate:60},audio:c?{codec:c.codec==="opus"?"opus":"aac",sampleRate:xu,numberOfChannels:Z0}:void 0,fastStart:"in-memory",firstTimestampBehavior:"offset"}),m,x=0,g=new VideoEncoder({output:(p,y)=>{try{f.addVideoChunk(p,y),x++}catch(_){m=_}},error:p=>m=p});try{g.configure(l);for(let p=0;p<e;p++){r.throwIfAborted(),h?.at(p/60),n(p,h);let y=new VideoFrame(t,{timestamp:Math.round(p*1e6/60),duration:Math.round(1e6/60)});try{g.encode(y,{keyFrame:p%60===0})}finally{y.close()}if((g.encodeQueueSize>=6||p%60===59)&&await g.flush(),p%8===0&&(i(Math.floor(p*98/e)),await H_()),m)throw m}if(await g.flush(),m)throw m;if(x!==e)throw new Error(w("\u89C6\u9891\u7F16\u7801\u65F6\u4E22\u5E27\uFF0C\u8BF7\u5173\u95ED\u5176\u4ED6\u89C6\u9891\u5E94\u7528\u540E\u91CD\u8BD5\u3002","Dropped video frames. Close other video apps and retry."))}finally{g.state!=="closed"&&g.close()}return i(99),c&&await VR(u,c,f,r),r.throwIfAborted(),f.finalize(),{blob:new Blob([d.buffer],{type:"video/mp4"}),sound:!!c}}var on=t=>document.getElementById(t),HR=()=>new Promise(t=>setTimeout(t,0));function W_(t,e,n){let i=on("cinema"),r=on("footage"),s=on("moments"),o=on("saveMovie"),a=on("playClip"),l=on("clipSpeed"),c=on("exportClip"),u=on("clipInfo"),h=r.getContext("2d",{alpha:!1}),d=[...on("clipViews").children],f="director",m;function x(L){if(!M&&L.dataset.view!==f){f=L.dataset.view;for(let I of d)I.setAttribute("aria-pressed",String(I===L));if(A(),g&&E)return D();m?.()}}for(let L of d)L.onclick=()=>x(L);i.addEventListener("keydown",L=>{L.code!=="KeyC"||L.repeat||L.ctrlKey||L.metaKey||L.altKey||(L.preventDefault(),x(d[(d.findIndex(I=>I.dataset.view===f)+1)%d.length]))});let g,p,y,_,v=!0,M=!1,T=!1,E=!1,b=0;function A(){_&&URL.revokeObjectURL(_),_=null,o.hidden=!0,o.removeAttribute("href")}function S(){m=null,M=!1,y?.abort(),cancelAnimationFrame(b),ws(null),A()}function C(){if(E)return D();T=!T,a.textContent=T?w("\u7EE7\u7EED","Resume"):w("\u6682\u505C","Pause"),T&&ws(null)}function P(L){on("watchFull").disabled=M,a.disabled=L||M,l.disabled=on("restartClip").disabled=M,c.textContent=M?w("\u53D6\u6D88\u5BFC\u51FA","Cancel export"):w("\u5BFC\u51FA MP4","Export MP4");for(let I of s.children)I.disabled=M;for(let I of d)I.disabled=M}async function D(L=!1){S(),y=new AbortController;let{signal:I}=y,{reel:R,dye:V}=g;T=E=!1,M=L,P(!0),a.textContent=w("\u6682\u505C","Pause"),l.textContent=v?w("\u91CD\u70B9\u6162\u653E","Slow highlights"):w("\u5168\u7A0B\u539F\u901F","Real time"),u.textContent=w("\u6B63\u5728\u5B9A\u4F4D\u7247\u6BB5\u2026","Seeking\u2026");let B=p,J=__(B,v),te=[...B.ids,B.target],se=null,Te=(ue,_e,De)=>{pe.stepN<B.start||!De||(["crash","bump","graze","hit","ceiling"].includes(_e)&&t.explode(De,_e==="crash"?140:_e==="graze"?21:43),te.includes(De.i)&&se?.sound(_e))},pe=R.restore(Te,B),ee=gd(B,pe),q="1080p  /  60 FPS\u3000\xB7\u3000"+(J.length/60).toFixed(1)+w(" \u79D2"," s"),de=ue=>{I.aborted||(ws(null),M=!1,E=!0,a.textContent=w("\u91CD\u64AD","Replay"),u.textContent=ue,P(!1))},re=ue=>de(w("\u672A\u5B8C\u6210\u3000","Failed \xB7 ")+ue.message);try{let ue=function(){B.tactical||f==="chase"||f==="helmet"?pe.focus=ee.hero:pe.focus=f==="top"?ee.anchor:pe.bikes[B.target]},De=function(X,Ee){ue();let Ge=f==="director"?ee.lens:f==="top"?ee.overhead:null,pt=t.render(pe,Ee,f==="helmet"?3:2,pe.time,Ge);S_(h,on("world"),B,pe,X,e,V,pt,f)},Oe=function(X,Ee){let Ge=J[X];for(se=Ee;pe.stepN<Ge.tick;){if(pe.over)throw new Error(w("\u56DE\u653E\u4E0E\u539F\u5C40\u4E0D\u4E00\u81F4","Replay mismatch"));pe.step(1/120,null),ee.update(!1),ue(),t.track(pe)}Ee?.mix(pe,!0),De(Ge,Math.max(1,pe.stepN-_e)/120),_e=pe.stepN,N=Ge},at=function(X){if(!I.aborted){if(!T&&!document.hidden){Ue+=ke===null?0:Math.min(100,X-ke);let Ee=Math.min(J.length-1,Math.floor(Ue*.06));if(Ee!==Ae){try{Oe(Ee,gu)}catch(Ge){re(Ge);return}Ae=Ee}if(Ee===J.length-1){de(q);return}}ke=X,b=requestAnimationFrame(at)}};for(t.film(!0,L),t.reset(),h.fillStyle="#06101b",h.fillRect(0,0,r.width,r.height);pe.stepN<B.start;){let X=performance.now()+15;for(;pe.stepN<B.start&&performance.now()<X;){if(pe.over)throw new Error(w("\u56DE\u653E\u63D0\u524D\u7ED3\u675F","Replay ended early"));pe.step(1/120,null)}u.textContent=w("\u6B63\u5728\u5B9A\u4F4D\u7247\u6BB5\u3000","Seeking ")+Math.round(100*pe.stepN/B.start)+"%",await HR(),I.throwIfAborted()}ee.update(!1),ue();let _e=pe.stepN,N;if(L||(m=()=>{N&&De(N,0)}),L){let X=Ge=>u.textContent=w("\u6B63\u5728\u5BFC\u51FA MP4\u3000","Exporting MP4 ")+Ge+"%",Ee=await G_(r,J.length,Oe,X,I,n());I.throwIfAborted(),o.href=_=URL.createObjectURL(Ee.blob),o.download="RIFT-"+pe.seed+"-"+Xr(B.title).replaceAll(" \xB7 ","-")+"-"+Math.floor(B.start/120)+"s-"+f+"-"+(v?w("\u6162\u653E","slow"):w("\u539F\u901F","real-time"))+".mp4",o.hidden=!1,de(w("\u5DF2\u751F\u6210 ","Saved ")+(Ee.blob.size/1048576).toFixed(1)+" MB"+(Ee.sound?"":w(" \xB7 \u65E0\u58F0"," \xB7 Silent"))),o.click();return}Oe(0,gu),P(!1),u.textContent=q;let Ue=0,ke=null,Ae=0;b=requestAnimationFrame(at)}catch(ue){re(ue)}}function O(L,I,R,V,B,J=0){if(i.open||!R.length)return;let te=R[J].tactical;te&&(v=!0);let se=R[J].soloWin?"chase":te?"top":"director";x(d.find(pe=>pe.dataset.view===se)),g={reel:I,dye:V,fullMatch:B},on("filmTitle").textContent=R[J].audit?w("\u56DB\u8F66\u590D\u76D8","Hunter review"):te?w("\u7ECF\u5178\u6218\u672F","Classic tactics"):B?or[L.mode]+w(" \xB7 \u7CBE\u5F69\u56DE\u653E"," \xB7 Highlights"):w("\u7CBE\u5F69\u56DE\u653E","Highlights"),on("watchFull").hidden=!B,on("watchFull").textContent=te?w("\u4ECE\u53D1\u8F66\u89C2\u6218","Watch from start"):w("\u89C2\u770B\u5168\u5C40","Full match"),on("exitCinema").textContent=R[J].audit?w("\u8FD4\u56DE\u590D\u76D8","Back to review"):te?w("\u8FD4\u56DE\u56DE\u653E","Replays"):B?w("\u8FD4\u56DE\u8F66\u5E93","Garage"):L.continuous?w("\u8FD4\u56DE\u6682\u505C\u83DC\u5355","Back to pause"):w("\u8FD4\u56DE\u7ED3\u7B97","Results"),s.replaceChildren(),on("matchNo").textContent=(te?"":"#"+L.seed+"\u3000/\u3000")+Nu(R.length);for(let pe of R){let ee=document.createElement("button"),q=document.createElement("time"),de=document.createElement("strong"),re=document.createElement("span");q.textContent=pe.tactical?pe.tag+"   /   "+pe.source:pe.personal?e(pe.start/120)+" \u2013 "+e(pe.end/120):e(pe.start/120).slice(0,5)+" \u2013 "+e(Math.ceil(pe.end/120)).slice(0,5),de.textContent=Xr(pe.title),re.textContent=pe.detail??w_(pe,L),ee.append(q,de,re),ee.onclick=()=>{for(let ue of s.children)ue.setAttribute("aria-pressed",String(ue===ee));p=pe,pe.tactical&&(on("matchNo").textContent="#"+pe.seed+" \xB7 "+e(pe.start/120)+" \u2013 "+e(pe.end/120)),D()},s.append(ee)}i.showModal();let Te=s.children[J];Te.click(),Te.scrollIntoView({block:"nearest",inline:"nearest"})}a.onclick=C,c.onclick=()=>D(!M),l.onclick=()=>{v=!v,D()},on("restartClip").onclick=()=>D();function G(L=!0){S(),i.close(),t.film(!1),t.reset(),s.replaceChildren();let I=p?.tactical&&!p.audit;g=p=null,I&&L&&on("replays").click()}return i.oncancel=L=>{L.preventDefault(),G()},on("watchFull").onclick=()=>{let L=g.fullMatch,I=p;G(!1),L(I)},on("exitCinema").onclick=()=>G(),{open:O,visible:()=>i.open}}var X_=[{seed:23,mode:1,arena:3,ids:[1,2,3,4],target:0,start:0,soloWin:!0},{seed:4269,mode:1,arena:3,ids:[1,3,2,4],target:0,start:336},{seed:378,mode:1,originalPilot:!0,arena:1,ids:[2,3],target:0,start:252},{seed:416,mode:1,originalPilot:!0,arena:1,ids:[4,3,1],target:0,start:1020},{seed:44,mode:0,arena:1,ids:[8,10],target:2,start:1500,tail:90},{seed:525,mode:1,originalPilot:!0,arena:1,ids:[3,1,2],target:0,start:852}];function q_(t,e){let n=ys(!0,e,t.seed,t.mode,t.arena);return n.originalPilot=t.originalPilot,n.originalHunters=t.mode===1,n.broadcast=!0,n.me.name="APEX",n}var kd=globalThis.riftData["reel-tapes"];var GR={23:{title:w("APEX \u4EE5\u4E00\u654C\u56DB","APEX vs four"),tag:"1 v 4",detail:w("\u6781\u591C\u5E73\u539F\u5168\u573A \xB7 \u8FDE\u5C01\u4E24\u8F66\uFF0C\u72EC\u81EA\u53D6\u80DC","Full match on Polar Night \xB7 Two quick cuts and a solo win"),cues:[[0,w("\u56DB\u9762\u6765\u8F66\uFF0CAPEX \u5148\u8FCE\u5411 FENN","Four hunters converge. APEX heads toward FENN")],[480,w("FENN \u8D34\u8EAB\u8FFD\u51FB\uFF0CONYX \u4ECE\u53E6\u4E00\u4FA7\u9760\u8FD1","FENN shadows APEX as ONYX closes from the side")],[793,w("FENN \u649E\u4E0A\u961F\u53CB ONYX \u65E9\u5148\u7559\u4E0B\u7684\u5149\u5899","FENN hits teammate ONYX\u2019s earlier wall")],[960,w("KITE \u6A2A\u5207\uFF0CAPEX \u52A0\u901F\u62A2\u5230\u524D\u65B9","KITE cuts across, APEX accelerates ahead")],[1056,w("KITE \u5C1A\u5728\u7A7A\u4E2D\uFF0CAPEX \u5F00\u59CB\u8F6C\u5411","APEX turns while KITE is still in the air")],[1129,w("KITE \u843D\u5730\uFF0C\u649E\u4E0A APEX \u521A\u62C9\u51FA\u7684\u5149\u5899","KITE lands on APEX\u2019s fresh wall")],[1189,w("ONYX \u4ECE\u540E\u65B9\u8DC3\u8D77\uFF0CAPEX \u5411\u5DE6\u56DE\u5207","ONYX jumps from behind. APEX cuts back left")],[1287,w("ONYX \u843D\u5730\u540E\u88AB\u5C01\uFF0C\u53EA\u5269 NOVA","ONYX is caught after landing. Only NOVA remains")],[1560,w("NOVA \u8FCE\u4E0A\u6765\uFF0C\u53CC\u65B9\u8F6C\u5165\u8FD1\u8EAB\u7F20\u6597","NOVA closes in for the final duel")],[2400,w("APEX \u52A0\u901F\uFF0CNOVA \u7D27\u8D34\u4FA7\u7FFC","APEX boosts with NOVA close on the flank")],[3480,w("\u63A5\u8FD1\u5916\u5899\uFF0C\u4E24\u8F66\u5E76\u6392\u6025\u8F6C","Both riders turn sharply near the perimeter")],[3747,w("APEX \u8D77\u8DF3\uFF0CNOVA \u8D34\u5730\u62A2\u5230\u524D\u65B9","APEX jumps. NOVA stays low and takes the lead")],[3891,w("APEX \u843D\u5730\uFF0C\u4E24\u8F66\u6298\u8FD4\u5230\u5148\u524D\u7684\u8DEF\u7EBF","APEX lands as both riders double back")],[3970,w("NOVA \u649E\u4E0A APEX \u7684\u65E7\u5149\u5899\uFF0CAPEX \u72EC\u81EA\u83B7\u80DC","NOVA hits APEX\u2019s earlier wall. APEX wins")]]},4269:{title:w("\u56DB\u8F66\u63A5\u529B\u5C01\u7A7A","Four-rider air trap"),tag:"4 v 1",detail:w("KITE \u548C FENN \u8FDE\u7EED\u903C\u8F6C\uFF0CONYX \u5C01\u5730\uFF0CNOVA \u5C01\u7A7A","KITE and FENN force two turns. ONYX cuts low, NOVA high."),cues:[[336,w("KITE \u4ECE\u53F3\u4FA7\u5207\u5165\uFF0CAPEX \u5411\u5DE6\u907F\u8BA9","KITE cuts in from the right. APEX veers left")],[516,w("FENN \u63A5\u4E0A\uFF0C\u62A2\u5230 APEX \u524D\u65B9","FENN takes over and pulls ahead of APEX")],[654,w("FENN \u8D77\u8DF3\u8D34\u8FD1\uFF0CNOVA \u5728\u524D\u65B9\u8BBE\u4F0F","FENN jumps alongside. NOVA waits up ahead")],[780,w("NOVA \u4ECE\u5DE6\u4FA7\u5207\u5165\uFF0CONYX \u7ED5\u5230\u524D\u65B9","NOVA cuts in from the left. ONYX moves ahead")],[910,w("APEX \u8D77\u8DF3\uFF0CNOVA \u4EC5\u9694 0.025 \u79D2\u8DDF\u8DF3","APEX jumps. NOVA follows 0.025 s later")],[960,w("ONYX \u8D34\u5730\u6A2A\u5207\uFF0CNOVA \u5728\u7A7A\u4E2D\u5C01\u8DEF","ONYX cuts low as NOVA seals the air route")],[1024,w("APEX \u5728\u7A7A\u4E2D\u649E\u4E0A NOVA \u7684\u5149\u5899","APEX hits NOVA\u2019s wall in midair")]]},378:{title:w("\u53CC\u8F66\u7ACB\u4F53\u4EA4\u53C9","Split-level pincer"),tag:"2 v 1",detail:w("ONYX \u6A2A\u5207\u5730\u9762\uFF0CKITE \u4ECE\u5BF9\u4FA7\u8D77\u8DF3\u5C01\u7A7A","ONYX cuts low as KITE jumps in from the other side."),cues:[[252,w("ONYX \u4ECE\u4FA7\u7FFC\u5207\u5165\uFF0CKITE \u8FCE\u9762\u63A5\u8FD1","ONYX flanks as KITE closes head-on")],[426,w("APEX \u8D77\u8DF3\uFF0CONYX \u7EE7\u7EED\u8D34\u5730\u6A2A\u5207","APEX jumps as ONYX cuts across the road")],[492,w("APEX \u8D8A\u8FC7 ONYX \u7684\u5730\u9762\u5149\u5899","APEX clears the ground wall")],[507,w("KITE \u53CD\u5411\u8DC3\u8D77\uFF0C\u5C01\u4F4F\u7A7A\u4E2D\u8DEF\u7EBF","KITE jumps across from the opposite side")],[537,w("APEX \u5728\u7A7A\u4E2D\u649E\u4E0A KITE \u7684\u5149\u5899","APEX hits KITE\u2019s wall in midair")]]},416:{title:w("\u4E09\u8F66\u5C01\u843D\u70B9","Landing trap"),tag:"3 v 1",detail:w("ONYX \u8DDF\u8FFD\uFF0CNOVA \u8865\u4F4D\uFF0CFENN \u5C01\u843D\u70B9","ONYX tails, NOVA covers and FENN cuts off the landing."),cues:[[1020,w("ONYX \u8D34\u8EAB\u8FFD\u51FB\uFF0CNOVA \u4ECE\u4FA7\u9762\u9760\u8FD1","ONYX tails APEX as NOVA closes from the side")],[1255,w("APEX \u8D77\u8DF3\uFF0CNOVA \u8FFD\u5411\u843D\u70B9","APEX takes off, NOVA tracks the landing")],[1333,w("FENN \u62A2\u5148\u6A2A\u5207\uFF0C\u5728\u524D\u65B9\u7559\u4E0B\u5149\u5899","FENN lays a wall across the exit")],[1399,w("APEX \u843D\u5730\u8F6C\u5411\uFF0C\u51FA\u53E3\u5DF2\u88AB\u5C01\u4F4F","APEX turns on landing into the blocked exit")]]},44:{title:w("\u6362\u4F4D\u89E3\u56F4","Rescue cut"),tag:w("\u89E3\u56F4","Rescue"),detail:w("ARC \u63A5\u5E94 ECHO\uFF0C\u5C01\u4F4F\u8FFD\u5175\u843D\u70B9","ARC covers ECHO and catches the pursuer on landing."),cues:[[1500,w("KITE \u5207\u5165\uFF0CECHO \u4E0E ARC \u5E76\u884C\u9760\u62E2","KITE moves in as ECHO and ARC converge")],[1657,w("ECHO \u906D\u5230\u7D27\u903C\uFF0CARC \u8F6C\u5165\u63A9\u62A4","ARC moves to protect ECHO from KITE")],[1787,w("KITE \u8D77\u8DF3\uFF0CARC \u63D0\u524D\u8F6C\u5411\u843D\u70B9","KITE jumps, ARC lines up the landing")],[1875,w("KITE \u8D8A\u8FC7 ECHO \u7684\u5149\u5899\uFF0CARC \u6A2A\u5C01\u524D\u8DEF","KITE clears ECHO\u2019s wall, ARC seals the exit")],[1932,w("KITE \u843D\u5730\u649E\u5899\uFF0CECHO \u4E0E ARC \u8131\u8EAB","KITE hits the wall on landing, both teammates escape")]]},525:{title:w("\u524D\u54E8\u8BBE\u4F0F","Ambush ahead"),tag:"3 v 1",detail:w("ONYX \u524D\u65B9\u8BBE\u4F0F\uFF0C\u4E24\u540D\u961F\u53CB\u903C\u8FD1\u5F2F\u9053","ONYX sets up ahead while two teammates close in."),cues:[[852,w("NOVA \u548C KITE \u903C\u8FD1\uFF0CONYX \u7ED5\u5230\u524D\u65B9","NOVA and KITE pursue as ONYX moves ahead")],[937,w("ONYX \u5C31\u4F4D\uFF0C\u7B49\u5F85\u5BF9\u624B\u9760\u8FD1","ONYX takes position ahead of APEX")],[1045,w("ONYX \u51FA\u51FB\uFF0C\u53E6\u5916\u4E24\u8F66\u8BA9\u51FA\u5207\u5165\u8DEF\u7EBF","ONYX springs the trap as the pair makes room")],[1153,w("NOVA \u8D34\u8EAB\u6324\u538B\uFF0CONYX \u56DE\u5207\u5C01\u8DEF","NOVA squeezes as ONYX cuts back across the exit")]]}},K0=X_.map(t=>{let{at:e,end:n,counters:i}=kd[t.seed],r=GR[t.seed];return{...t,...r,tactical:!0,end:n,first:e,source:(t.mode===1?w("\u7A81\u56F4","Breakout"):w("\u8F66\u961F\u6218","Teams"))+" #"+t.seed,kinds:["tactic"],marks:t.soloWin?i.map(s=>({...s,kind:"tactic",ids:[t.target]})):[{at:e,kind:"tactic",ids:t.ids,target:t.target}]}});function Y_(t,e){let n=q_(e,t),{tape:i}=kd[e.seed];return n.replay=Qs({tape:i,tasks:i.map(()=>[])}),n}function WR(t){let e=document.createElement("canvas");e.width=216,e.height=144,e.setAttribute("aria-hidden","true");let n=e.getContext("2d"),i=kd[t.seed].marks,r=i.flat(),s=m=>[Math.min(...r.map(x=>x[m])),Math.max(...r.map(x=>x[m]))],[o,a]=s(0),[l,c]=s(1),u=c-l>a-o,h=u?c-l:a-o,d=u?a-o:c-l,f=Math.min(186/h,112/d);return n.translate(108,72),u&&n.rotate(Math.PI/2),n.scale(f,f),n.translate(-(o+a)/2,-(l+c)/2),n.lineWidth=4/f,n.lineCap=n.lineJoin="round",i.forEach((m,x)=>{let g=x>=t.ids.length;n.strokeStyle=n.fillStyle=g?"#ff7850":x===0?"#84ffec":"#42b9ef",n.beginPath();let p=!1;for(let[v,M,T]of m)n.lineTo(v,M),!!T!==p&&(n.stroke(),n.beginPath(),n.moveTo(v,M),p=!!T,n.setLineDash(p?[6/f,7/f]:[]));n.stroke(),n.setLineDash([]);let[y,_]=m.at(-1);n.beginPath(),n.arc(y,_,6/f,0,Math.PI*2),n.fill()}),e}function j_(t,e){for(let[n,i]of K0.entries()){let r=document.createElement("button"),s=document.createElement("span"),o=document.createElement("small"),a=document.createElement("strong");i.soloWin&&(r.className="soloWin"),o.textContent=i.tag+"   /   "+i.source,a.textContent=i.title,s.append(o,a),r.append(WR(i),s),r.onclick=()=>e(n),t.append(r)}}var Z_=[1,.9,.78,.68,.58],XR=[182e4,182e4,145e4,118e4,94e4],qR=[76e4,76e4,59e4,455e3,34e4];function K_({width:t,height:e,dpr:n,mobile:i,grade:r,quality:s,film:o,exporting:a}){if(o){let f=i&&!a&&r!==2;return{w:f?1024:1920,h:f?576:1080,samples:f?0:2,optics:!f,mirror:f?.36:.62,fast:f,reflect:!0}}let l=r||s>=.95?0:s>=.84?1:s>=.74?2:s>=.63?3:4,c=r===1||l>=1,u=r===2,h=u?i?25e5:32e5:r===1?i?43e4:102e4:(i?qR:XR)[l],d=Math.min(i?1.5:2,Math.max(n,.5),Math.sqrt(h/(t*e)));return{w:Math.max(1,Math.floor(t*d)),h:Math.max(1,Math.floor(e*d)),samples:u?4:0,optics:u||!i&&!r&&l<2,mirror:u?.62:c?.32:i?.36:.45,fast:c,reflect:l<3}}function J_(t){let e=0,n=0,i=0,r=0,s=0,o=0,a=0,l=6,c=0,u=0,h=0;function d(){n=i=r=s=c=u=0}function f(){e=o=a=h=0,l=6,d()}function m(){o=h=0,d()}function x(g,p){if(!(g>0)||g>.18||!Number.isFinite(p))return;if(a>0){a-=g;return}if(n+=g,i++,g>.0215&&r++,g<.0125?c++:g>=.014&&g<=.019&&u++,Math.abs(g-1/30)<.0016&&p<.016&&s++,n<.82)return;let y=n/i,_=r/i,M=!(s>=i*.92)&&(y>.0245||y>.0185&&_>.15),T=c>=i*.28&&u>=i*.22;h=T?h+1:0,o=!T&&y<.0178&&_<.035?o+n:0;let b=e;M?b=Math.min(Z_.length-1,e+(y>.039?2:1)):e===0&&h>=2?b=1:o>=l&&e>0&&b--,b!==e&&(b<e&&(l=Math.min(24,l*1.65)),e=b,t(Z_[e]),o=0,a=.55),d()}return{frame:x,reset:f,suspend:m}}function Pd(t){return[[-t,-t],[t,-t],[t,t],[-t,t]]}var zd=[Pd(bn.outer),Pd(bn.inner),...[0,1,2,3].map(t=>[tn(t,Gt.x0,-Gt.far),tn(t,Gt.x1,-Gt.far),tn(t,Gt.x1,-Gt.near),tn(t,Gt.x0,-Gt.near)])],Ld=[Pd(hi),Pd(Cr)];function Dd(t,e,n){let i=e?430:1e3,r=e?180:444,s=document.createElement("canvas"),o=t.getContext("2d");s.className="terrain",s.setAttribute("aria-hidden","true"),t.before(s);let a,l,c,u,h=f=>{let m=u!==f;if(u=f,!u)return;c=devicePixelRatio;let x=$(Math.ceil(u*Math.max(c,1.25)),e?320:720,e?840:2304);if(a===x){m&&n?.();return}a=x,s.width=s.height=t.width=t.height=x,l=void 0,n?.()};new ResizeObserver(([f])=>{let{width:m,height:x}=f.contentRect;h(Math.min(m,x))}).observe(t),addEventListener("resize",()=>{u&&c!==devicePixelRatio&&h(u)});function d(f){if(!u)return 0;let m=f.district?f.layout:null,x=r/(m?xt:156),g=t.width/i;return l!==m&&a&&(l=m,Q_(s.getContext("2d"),i,g,x,l,e)),o.setTransform(g,0,0,g,0,0),o.clearRect(0,0,i,i),o.lineJoin=o.lineCap="round",x}return{ctx:o,begin:d,get size(){return u}}}function $_(t){let e=document.createElement("canvas");return e.width=e.height=256,e.setAttribute("aria-hidden","true"),Q_(e.getContext("2d"),256,1,118/xt,t,!0),e}function Q_(t,e,n,i,r,s){let o=r?xt:156,a=r?qt:0,l=e/2,c=(s?1.85:1)/i;t.save(),t.setTransform(n,0,0,n,0,0),t.clearRect(0,0,e,e),t.translate(l,l),t.scale(i,i),t.lineJoin="round";function u(_){let v=new Path2D;return v.roundRect(_-o,_-o,2*(o-_),2*(o-_),Math.max(0,a-_)),v}function h(_,v,M=1){t.strokeStyle=v,t.lineWidth=M*c,t.stroke(_)}function d(_,v){t.fillStyle=v,t.fill(_,"evenodd")}function f(){t.save();for(let E=0;E<4;E++){let b=new Path2D;for(let S=-10;S<=10;S++){let C=S*o/15;b.moveTo(C,-o+2*c),b.lineTo(C,-o+(S%5===0?8:4)*c)}h(b,"#9ed3ea8c",1.15);let A=new Path2D;A.moveTo(-5*c,-o-4*c),A.lineTo(0,-o+c),A.lineTo(5*c,-o-4*c),d(A,E===0?"#91fff3":"#7698b1"),t.rotate(Math.PI/2)}if(t.restore(),s)return;t.textAlign="center",t.textBaseline="middle",t.font="bold "+20*c+"px Menlo,monospace";for(let[E,b]of["N","E","S","W"].entries()){t.fillStyle=E?"#93afc6":"#91fff3";let[A,S]=tn(E,0,-o-27*c);t.fillText(b,A,S)}let _=new Path2D,v=o>200?100:50,M=o+27*c,T=-o*.79;_.moveTo(T,M-7*c),_.lineTo(T,M),_.lineTo(T+v,M),_.lineTo(T+v,M-7*c),h(_,"#74a3bd",2),t.fillStyle="#aac2d6",t.textAlign="left",t.font="bold "+16*c+"px Menlo,monospace",t.fillText(v+" m",T+v+11*c,M-2*c)}let m=u(0),x=t.createRadialGradient(0,0,0,0,0,1.4*o);x.addColorStop(0,"#11283b"),x.addColorStop(.7,"#071827"),x.addColorStop(1,"#07101e"),h(m,"#020912d9",7),d(m,x),t.save(),t.clip(m);let g=new Path2D,p=new Path2D,y=r?48:13;for(let _=-Math.floor(o/y);_<=o/y;_++){let v=_%5===0?p:g;v.moveTo(-o,_*y),v.lineTo(o,_*y),v.moveTo(_*y,-o),v.lineTo(_*y,o)}if(h(g,s?"#6092b320":"#6092b32b",.85),h(p,s?"#83bbe332":"#83bbe344",1.05),r){if(r.id===3){for(let v of[80,160,240,320,400]){let M=new Path2D;M.moveTo(v,0),M.arc(0,0,v,0,Ft),h(M,v%160?"#aa9fff80":"#5ae2ee8a",1.35)}let _=new Path2D;for(let v=0;v<32;v++){let M=v*Ft/32,T=Math.cos(M),E=Math.sin(M),b=v%4?389:64;_.moveTo(T*400,E*400),_.lineTo(T*b,E*b)}h(_,"#9cc9e15a",1.1)}else if(r.id===2){let _=new Path2D;for(let M of[128,386])_.rect(-M,-M,2*M,2*M);h(_,"#e1a67365",1.45);let v=new Path2D;v.arc(0,0,62,0,Ft),h(v,"#f5b57285",1.4)}if(h(u(60),"#64bfff5e",1.2),h(u(ct/2),"#f9be7640",ct/c),h(u(ct),"#78b6d485",1.2),r.id===1){let _=function(M,T,E){let b=new Path2D;for(let[A,,S]of M)b.rect(A[0],A[1],S[0]-A[0],S[1]-A[1]);h(b,"#010914",5),d(b,T),h(b,E,1.65)};_(zd,"#228d9166","#5bc3be"),_(Ld,"#7664ca77","#b099ed");let v=new Path2D;for(let M of[bn.inner+9,bn.outer-9,hi-9])v.rect(-M,-M,M*2,M*2);h(v,"#c9fdff3a",1)}for(let _ of r.cuts){let v=new Path2D;if(v.rect(_.x0,_.z0,_.x1-_.x0,_.z1-_.z0),d(v,_.shaft?"#42243b":"#162f41"),h(v,_.shaft?"#fd829d":"#e3b176",1.7),_.shaft){let M=(_.x0+_.x1)/2,T=(_.z0+_.z1)/2,E=new Path2D;E.moveTo(M,T-11),E.lineTo(M+11,T),E.lineTo(M,T+11),E.lineTo(M-11,T),E.closePath(),h(E,"#ed8fa7",1.4)}}for(let _ of r.skyways){let v=_.kind==="tunnel",M=_.span,T=_.point(0),E=_.heightAt(M)>_.heightAt(0),b=v?"#ffc482":"#c8ed89";t.save(),t.translate(T.x,T.z),t.rotate(Math.atan2(_.dz,_.dx));let A=new Path2D;A.rect(0,-Qn,M,Qn*2),d(A,v?"#60452c":"#344c3a"),h(A,b+"b0",1.2),E||(t.translate(M,0),t.scale(-1,1));let S=new Path2D;for(let C of s?[.5]:[.32,.66]){let P=C*M;S.moveTo(P-5,-9),S.lineTo(P+4,0),S.lineTo(P-5,9)}h(S,b,2.2),t.restore()}}else for(let _ of pi){if(_.code==="BASE")continue;let v=new Path2D;v.rect(_.x0,_.z0,_.x1-_.x0,_.z1-_.z0);let M=_.axis?"#ffc582":_.h>15?"#b497ff":"#55eaca";d(v,M+"40"),h(v,M+"aa",1.25)}t.restore(),h(m,"#92c5de",1.9),f(),t.restore()}function eM(t,e){let{ctx:n,begin:i}=Dd(t,!0,e);function r(a,l,c,u){let h=a.trail;if(h.length<2)return;let d=new Path2D,f=new Path2D,m,x,g,p=!1,y=!1;for(let _=0;_<h.length;_++){let v=h[_],M=v.x*l,T=v.z*l,E=Math.abs(v.y-u.y)<4?d:f;if(g!==E)g&&g.lineTo(M,T),E.moveTo(M,T),g=E;else{if(_!==h.length-1&&(M-m)**2+(T-x)**2<2.25)continue;E.lineTo(M,T)}E===d?p=!0:y=!0,m=M,x=T}n.strokeStyle=c,y&&(n.globalAlpha=.34,n.lineWidth=2.7,n.stroke(f)),p&&(n.globalAlpha=a===u?1:.9,n.lineWidth=a===u?4.8:3.75,n.stroke(d))}function s(a,l,c,u){if(!a.alive)return;let h=a===u;n.save(),n.globalAlpha=Math.abs(a.y-u.y)>5?.55:1,n.translate(a.x*l,a.z*l),a.elite&&(n.beginPath(),n.moveTo(0,-13),n.lineTo(13,0),n.lineTo(0,13),n.lineTo(-13,0),n.closePath(),n.strokeStyle="#081320",n.lineWidth=5,n.stroke(),n.strokeStyle=a.skill==="ace"?"#e298ff":"#ffdb71",n.lineWidth=2.9,n.stroke()),n.rotate(Math.atan2(a.f.x,-a.f.z)),n.beginPath(),h?(n.moveTo(0,-19),n.lineTo(13,13),n.lineTo(0,8),n.lineTo(-13,13),n.closePath()):n.arc(0,0,6.8,0,Ft),n.strokeStyle="#030c19",n.lineWidth=h?9:3,n.fillStyle=c,n.fill(),n.stroke(),h&&(n.fill(),n.strokeStyle="#fff",n.lineWidth=3.8,n.stroke()),n.restore()}function o(a,l,c){let u=a.focus,h=i(a);if(!h)return;let d=l?u.target:sr(a);if(n.save(),n.translate(215,215),a.district)for(let f of[u.deck.road,u.squad.runner?.shortcut?.road]){if(!f)continue;let m=f.parts[0];n.strokeStyle="#ecffab",n.lineWidth=2.5,n.strokeRect(m.x0*h,m.z0*h,(m.x1-m.x0)*h,(m.z1-m.z0)*h)}if(a.remnants)for(let f of a.remnants)r(f,h,f.team?f.dye:c,u);for(let f of a.bikes)f!==u&&r(f,h,f.team?f.dye:c,u);r(u,h,u.team?u.dye:c,u),n.globalAlpha=1;for(let f of a.bikes)f!==u&&s(f,h,f.team?f.dye:c,u);a.mode===0&&d?.alive&&(n.beginPath(),n.arc(d.x*h,d.z*h,17+1.5*Math.sin(a.time*7),0,Ft),n.strokeStyle="#031021",n.lineWidth=8,n.stroke(),n.strokeStyle=l?"#fff1be":"#52fff2",n.lineWidth=3.6,n.stroke()),s(u,h,u.team?u.dye:c,u),n.restore()}return o}var vu=[[0,w("\u65B0\u661F","Rookie"),"#e1edff"],[10,w("\u9010\u5149\u8005","Chaser"),"#75ffdf"],[30,w("\u7834\u9635\u8005","Breaker"),"#75cdff"],[60,w("\u591C\u884C\u8005","Phantom"),"#ddb0ff"],[120,w("\u6781\u5149\u4E4B\u5DC5","Aurora"),"#ffcf68"]];function yu(t,e){let n=(t.deadAt??e)+t.kills*10,i=0;for(;i+1<vu.length&&n+1e-6>=vu[i+1][0];)i++;let[,r,s]=vu[i],o=vu[i+1]?.[0],a=vu[i][0],l=o?Math.max(0,(n-a)/(o-a)):1;return{tier:i,name:r,color:s,progress:l}}function YR(t){return t.mode===1&&t.district&&t.bikes.length===5&&t.over&&!t.assisted&&!t.broadcast&&!t.replay&&!t.classic&&!t.archived&&!t.usedPilot&&t.stepN>0}var tM=(t,e)=>e.ticks-t.ticks||e.kills-t.kills,jR=t=>Number.isSafeInteger(t?.ticks)&&t.ticks>0&&Number.isSafeInteger(t.seed)&&Number.isInteger(t.kills)&&t.kills>=0&&t.kills<=4;function nM(t=()=>localStorage){let e=new Map,n=(s,o)=>{let a=s===2?"rift.breakout.v2.2":"rift.breakout.v1."+s;return!o||o==="ace"?a:a+"."+o};function i(s,o){let a=n(s,o);if(e.has(a))return{rows:e.get(a),temporary:!0};let l;try{l=t().getItem(a)}catch{return{rows:[],temporary:!0}}let c=[];try{let u=JSON.parse(l);Array.isArray(u)&&(c=u.filter(jR).sort(tM).slice(0,10))}catch{}return{rows:c,temporary:!1}}function r(s){if(!YR(s))return null;let o=n(s.district,s.difficulty),a={ticks:s.stepN,kills:s.me.kills,seed:s.seed},{rows:l}=i(s.district,s.difficulty),c=!l.length||a.ticks>l[0].ticks,u=[...l,a].sort(tM).slice(0,10);try{t().setItem(o,JSON.stringify(u)),e.delete(o)}catch{e.set(o,u)}return{best:c,rank:u.indexOf(a)+1,record:u[0],temporary:e.has(o)}}return{read:i,submit:r}}var Yi=t=>document.getElementById(t),iM=nM();function rM(t,e){let n=Yi("challenges"),i=Yi("challengeContent"),r=1,s=0,o=["rift.difficulty.team","rift.difficulty.hunt","rift.difficulty.solo"],a=o.map(m=>{try{let x=localStorage.getItem(m)??localStorage.getItem("rift.difficulty");if(xs.includes(x))return x}catch{}return Dy});function l(m,x){for(let g of xs){let p=document.createElement("button");p.textContent=vl[g],p.value=g,p.onclick=()=>x(g),m.append(p)}return g=>{for(let p of m.querySelectorAll("button"))p.setAttribute("aria-pressed",p.value===g)}}let c=l(Yi("difficulty"),m=>{u(m);try{localStorage.setItem(o[s],m)}catch{}});function u(m){if(!xs.includes(m))return;a[s]=m,c(m);let x=m0(s,m),g=w(["\u6BCF\u652F\u654C\u961F","\u8FFD\u51FB\u961F","\u5BF9\u624B"],["Per team","Hunters","Rivals"])[s];Yi("opposition").textContent=g+"\u3000"+xs.filter(p=>x[p]).map(p=>vl[p]+" "+x[p]).join(" \xB7 ")}function h(m){s=m,u(a[s])}function d(m){r=m,e?.(m);let x=ti.get(m).name;Yi("arenaName").textContent=x,Yi("track").textContent=w(["\u5355\u5C42","\u53CC\u5C42","\u4E09\u5C42"][ti.get(m).top],["1 level","2 levels","3 levels"][ti.get(m).top])+" / "+xt*2+" M"}function f(m){Yi("challengeTitle").textContent=Yi(m).textContent.trim(),i.replaceChildren();let x=(p,y,_="")=>{let v=document.createElement(p);return v.className=_,v.textContent=y,i.append(v),v},g=(p,y,_)=>{let v=x("button",p,"choice"),M=document.createElement("span");return M.textContent=y,v.append(M),v.onclick=()=>{n.close(),_()},v};if(m==="arenaChoice"){Yi("challengeTitle").textContent=w("\u9009\u62E9\u5730\u56FE","Choose arena");for(let[p,y]of ti){let _=g(y.name,y.description,()=>d(p));_.prepend($_(y)),_.setAttribute("aria-pressed",p===r)}}else{let b=function(A){_=A,M(v);for(let O of p.children)O.setAttribute("aria-pressed",Number(O.value)===A);let{rows:S,temporary:C}=iM.read(A,v);T.replaceChildren();let P=T.createTHead().insertRow();for(let O of w(["\u540D\u6B21","\u5B58\u6D3B","\u5C01\u9501","\u5BF9\u5C40"],["Rank","Time","KOs","Match"])){let G=document.createElement("th");G.textContent=O,P.append(G)}let D=T.createTBody();if(S.forEach(({ticks:O,kills:G,seed:L},I)=>{let R=D.insertRow();for(let V of[I+1,t(O/120),G,"#"+L])R.insertCell().textContent=V}),!S.length){let O=D.insertRow().insertCell();O.colSpan=4,O.textContent=w("\u6682\u65E0\u6210\u7EE9\uFF0C\u5B8C\u6210\u4E00\u5C40\u5355\u8F66\u7A81\u56F4\u5373\u53EF\u4E0A\u699C\u3002","No scores yet. Finish a Breakout run.")}E.textContent=(C?w("\u672C\u6B21\u6253\u5F00\u671F\u95F4\u6709\u6548\u3002","Session only. "):"")+w("\u4EC5\u8BB0\u5F55\u5168\u7A0B\u624B\u52A8\u7684 1 \u5BF9 4\u3002\u6309\u5B58\u6D3B\u65F6\u95F4\u6392\u540D\uFF0C\u540C\u5206\u65F6\u5C01\u9501\u66F4\u591A\u8005\u4F18\u5148\u3002","Manual 1 vs 4 runs only. Longest survival wins, then most KOs.")};Yi("challengeTitle").textContent=w("\u5355\u8F66\u7A81\u56F4 \xB7 \u672C\u673A\u699C","Breakout \xB7 Local Top 10");let p=x("div","","rankTabs"),y=x("div","","scoreLevels"),_=r,v=a[1],M=l(y,A=>{v=A,b(_)}),T=x("table",""),E=x("p","");for(let[A,S]of ti){let C=document.createElement("button");C.value=A,C.textContent=S.name,C.onclick=()=>b(A),p.append(C)}b(r)}n.showModal(),n.scrollTop=0}for(let m of["arenaChoice","leaderboard"])Yi(m).onclick=()=>f(m);return Yi("closeChallenges").onclick=()=>n.close(),d(1),{select:d,selectMode:h,setDifficulty:u,get difficulty(){return a[s]},show:f,panel:n,book:iM,get district(){return r}}}var Ss=120,Nl=1024,Nd=64,ZR=Math.ceil((gs+kt)*Ss/Nl)+1;function J0(t,e){let n=Math.floor(e/Nl);return t.rolling?n%ZR:n}function KR(t,e,{trail:n,air:i}){let r=J0(t,e),s=e%Nl*4;if(!n.length){t.rolling&&t[r]&&(t[r][s+3]=0);return}let o=t[r]??(t[r]=new Int16Array(Nl*4)),a=n.at(-1);o[s]=Math.round(a.x*Nd),o[s+1]=Math.round(a.z*Nd),o[s+2]=n.length>1?e-Math.round(n.at(-2).age*Ss):0,o[s+3]=i?-n.length:n.length}function sM(t,e,n,i=1/0){let r=Math.floor(e*Ss+1e-6),s=t[J0(t,r)],o=r%Nl*4,a=Math.min(i,Math.abs(s?.[o+3]??0));if(a<2)return!1;for(let l=0;l<a;l++)n(s[o]/Nd,s[o+1]/Nd,s[o+3]<0),r-=s[o+2],s=t[J0(t,r)],o=r%Nl*4;return!0}function oM(t,e,n,i,r){let s=t.walls[e],o=sM(s,n,i);if(!s.rolling)return o;let a=t.tracks[e],l=Math.floor(n*Ss+1e-6);for(let c=Ts(a,n-w0)-1;c>=0;c--){let u=a[c];if(u.t<n-kt)break;let h=u.tail?.[l-Math.round(u.t*Ss)-so];h&&(r(),sM(s,u.t,i,h)&&(o=!0))}return o}function aM(t,e){let n=y_(t,e),i=yy(t),r=t.bikes.map(()=>[]),s=t.bikes.map(()=>[]);if(t.continuous)for(let h of s)h.rolling=!0;let o=12e3,a=1/30,l=0,c=0;function u(){if(n.sample(),i?.sample(),t.continuous)for(let f of t.remnants){let m=r[f.i],x=m[Ts(m,f.deadAt)-1];if(!x?.out)continue;let g=x.tail??(x.tail=new Uint16Array(kt*Ss-so+1));g[t.stepN-Math.round(f.deadAt*Ss)-so]=f.trail.length}let h=!1;for(let f of t.bikes){KR(s[f.i],t.stepN,f);let m=r[f.i].at(-1);m&&(!m.out&&m.air!==!!f.air||t.continuous&&(m.out===f.alive||m.kills!==f.kills))&&(h=!0)}let d=t.time+1e-6>=l;if(!(!d&&!h&&!t.over&&c===t.left)){d&&(l=t.time+a),c=t.left;for(let f of t.bikes){let m=r[f.i],x=m.at(-1),g=!!f.air;if(!(t.continuous&&x&&(x.out===f.alive||x.kills!==f.kills))&&(x?.out||!d&&!t.over&&f.alive&&x?.air===g))continue;let y={t:t.time,x:f.x,z:f.z,y:f.y,out:!f.alive,air:g,h:g?f.h:0,rising:g&&f.vy>0};t.continuous&&(y.born=(f.bornAt??0)/Ss,y.deadAt=f.deadAt,y.kills=f.kills),m.push(y)}if(t.continuous){if(t.stepN%Ss===0)for(let f of r){let m=Ts(f,t.time-gs-kt);m>1&&f.splice(0,m-1)}return}if(r.some(f=>f.length>=o)){a*=2;for(let f=0;f<r.length;f++)r[f]=r[f].filter((m,x,g)=>!(x%2)||x===g.length-1||m.air!==g[x-1].air||m.air!==g[x+1].air);o=Math.max(12e3,...r.map(f=>f.length+1e3))}}}return u(),{sample:u,tracks:r,walls:s,reel:n,audit:i,get start(){return t.continuous?Math.max(0,t.time-gs):0}}}function Ts(t,e){let n=0,i=t.length;for(;n<i;){let r=n+i>>1;t[r].t<=e+1e-6?n=r+1:i=r}return n}function _u(t){return t.alive?gy(t)||w("\u5F85\u547D","Stand by"):w("\u5DF2\u51FA\u5C40","Out")}function lM(t){for(let e=1;e<=t.bikes.length;e++){let n=t.bikes[(t.focus.i+e)%t.bikes.length];if(n.alive){t.focus=n;return}}}function cM(t,e,n){return t.bikes.filter(i=>i.team!==e.team&&i.killer===e.i&&i.deadAt<=n+1e-6).length}var $0=[];for(let t=0;t<9;t++){let e=8+4*t;for(let n=0;n<e;n++){let i=-Math.PI/4+2*Math.PI*n/e;$0.push([Math.cos(i),Math.sin(i),t*32])}}function uM(t,e,n){let i=[];for(let r of t){if(!r.active)continue;let{i:s,half:o}=r,a=e[s],l;for(let c=-1;c<$0.length;c++){if(c===-1&&a==null)continue;let u=c<0?a:c,[h,d,f]=$0[u],m=$(r.x+h*(o+20+f),o+4,996-o),x=$(r.z+d*(n+27+f),n+4,996-n),g=c<0?2:5,p=0;for(let y of i)Math.abs(y.x-m)<y.half+o+g&&Math.abs(y.z-x)<2*n+g&&(p+=3);for(let y of t){let _=(y.air||y.focus?17:8)+g;Math.abs(y.x-m)<o+_&&Math.abs(y.z-x)<n+_&&p++}if((!l||p<l.overlaps)&&(l={x:m,z:x,i:s,half:o,height:n,index:u,overlaps:p,anchor:r}),!p)break}e[s]=l.index,i.push(l)}return i}function fM(t,e,n){let i=t.me,r=!!((t.overview||n)&&!e&&!t.broadcast&&!t.replay&&!t.over&&i.alive);r!==!!t.mapPilot&&(t.mapPilot=r,r&&(t.usedPilot=!0),!(!i.alive||t.over)&&(t.focus=i,i.mistake=i.plan=i.counter=i.boostRequest=null,i.decision=i.escapeUntil=0,t.plannedCount=null,!r&&i.squad.runner===i&&(i.shortcut=null,i.squad.runner=null)))}function Mu(t){if(!t.mapPilot||!t.me.alive)return"";let e=t.me;return(t.squadMode!=="ignore"&&e.squad.some(i=>i!==e&&i.alive)?w("\u961F\u53CB\u6307\u6325","Squad"):w("\u81EA\u52A8\u9A7E\u9A76","Autopilot"))+" \xB7 "+_u(e)+(e.target?.alive?" \u2192 "+e.target.name:"")}function hM(t,e,n){return e||t.mapPilot?null:n}var dt=t=>document.getElementById(t),Ud=t=>String(t.i+1).padStart(2,"0"),Q0=t=>t.name.replace(/^[✦★] /,""),Ii=(t,e)=>{t.textContent!==e&&(t.textContent=e)},dM=(t,e)=>{let n=document.createElement("button");return n.textContent=t,n.onclick=()=>{e(),n.blur()},n};function pM(t,e,n){let i=dt("board"),r=dt("plot"),s=Dd(r,!1,()=>{v()&&O()}),o,a,l,c,u,h,d,f,m,x,g,p,y,_,v=()=>!i.hidden,M=[];function T(L){p=p===L?-1:L,y=-1,l&&!o.mapPilot&&p>=0&&o.bikes[p].alive&&(o.directed=!1,o.focus=o.bikes[p]),O()}r.onclick=L=>{let I=r.getBoundingClientRect(),R=Math.min(I.width,I.height),V=(L.clientX-I.left-I.width/2)*1e3/R+500,B=(L.clientY-I.top-I.height/2)*1e3/R+500,J,te=Math.max(24,16e3/R);for(let se of g){if(se.half&&Math.abs(se.x-V)<=se.half&&Math.abs(se.z-B)<=se.height)return T(se.i);let Te=Math.hypot(se.x-V,se.z-B);Te<=te&&(te=Te,J=se)}J&&T(J.i)};let E=()=>o.mapPilot&&o.squadMode==="guide";function b(L){c=L,Ii(dt("boardTitle"),l?w("\u5B9E\u65F6\u6218\u672F","Live tactics"):w("\u8DEF\u7EBF\u56DE\u653E","Route replay")),dt("entire").setAttribute("aria-pressed",String(c)),dt("wallRoute").setAttribute("aria-pressed",String(!c));let I=o.classic?Jm:kt,R=(B,J)=>"<span><b>"+B+"</b>"+J+"</span>",V=R("\u2191\u2505\u2193",w("\u817E\u7A7A","Airborne"));dt("legend").innerHTML=l?R("\u2501",w("\u8FD1 3 \u79D2","Last 3 s"))+(E()?"":R("\u2504\u27A4",w("\u9884\u8BA1 2 \u79D2","Next 2 s")))+V+R("\u25CE",w("\u9009\u4E2D\u76EE\u6807","Target"))+(!E()&&(o.mode===0||o.broadcast&&o.mode===1)&&!o.replay&&!o.classic?R("\u25C7",w("\u4F0F\u51FB\u70B9","Ambush")):""):(c?R("\u25CB",w("\u8D77\u70B9","Start")):R("\u2501",I+w(" \u79D2\u5149\u5899"," s walls")))+V+R("\xD7",w("\u51FA\u5C40","Out"))+R("\u25CF",w("\u5F53\u524D\u4F4D\u7F6E","Position"))}function A(){u=!u,!l&&u&&h>=o.time&&(h=a.start),O()}dt("boardPause").onclick=A,dt("exitBoard").onclick=C,dt("boardOrder").onclick=()=>{!l||!u||!o.mapPilot||o.mode!==0||o.allies<2||(n(),b(!1),O())};for(let L of["entire","wallRoute"])dt(L).onclick=()=>{b(L==="entire"),O()};dt("timeline").oninput=L=>{h=+L.target.value,u=!1,O()};function S(L,I,R,V){M.length=0,g=[],o=L,a=I,l=R,_=document.activeElement,i.hidden=!1,dt("hud").inert=dt("layer").inert=!0,dt("exitBoard").focus(),u=l,p=y=-1,h=o.time,d=-1,x=J=>J.team===0?V:J.dye,b(!l),Ii(dt("boardMode"),or[o.mode]+"\u3000/\u3000#"+o.seed),Ii(dt("jobTitle"),l?w("\u5F53\u524D\u5206\u5DE5","Role"):w("\u5B58\u6D3B\u65F6\u95F4","Survival")),Ii(dt("targetTitle"),l?w("\u9501\u5B9A\u76EE\u6807","Target"):w("\u5C01\u9501\u6570","KOs")),dt("scrub").hidden=l,dt("timeline").min=a.start,dt("timeline").max=o.time,dt("timeline").step="any",dt("boardMeta").hidden=!l;let B=[[-1,w("\u5168\u573A","All")]];!l&&!o.broadcast&&B.push([-2,w("\u4E2A\u4EBA","Me")]),o.mode!==2&&o.squads.forEach((J,te)=>B.push([te,o.mode===1?[w("\u72EC\u884C","Solo"),w("\u8FFD\u51FB\u961F","Hunters")][te]:[w("A \u961F","Team A"),w("B \u961F","Team B"),w("C \u961F","Team C"),w("D \u961F","Team D")][te]])),m=B.map(([J,te])=>{let se=dM(te,()=>{p=J===-2?0:-1,y=J<0?-1:J,O()});if(J>=0){let Te=document.createElement("i");Te.style.color=x(o.squads[J][0]),se.prepend(Te)}return{id:J,el:se}}),dt("teams").replaceChildren(...m.map(J=>J.el)),f=o.bikes.map(J=>{let te=dM("",()=>T(J.i));te.className="rider",te.style.setProperty("--ink",x(J)),te.innerHTML="<b></b><strong></strong><span></span><em></em>";let[se,Te,pe,ee]=te.children;return se.textContent=Ud(J),Te.textContent=J.name,{el:te,role:pe,target:ee}}),dt("roster").replaceChildren(...f.map(J=>J.el)),dt("roster").scrollTop=0,O()}function C(){v()&&(i.hidden=!0,l&&e(),dt("hud").inert=dt("layer").inert=!1,_?.isConnected&&_.focus(),dt("roster").replaceChildren(),dt("teams").replaceChildren(),f=m=g=null,o=a=_=x=null)}function P(L){v()&&(l?h=o.time:u&&(h=Math.min(o.time,h+L*2),h>=o.time&&(u=!1)),(Math.abs(h-d)>=.08||h!==d&&(!u||o.over))&&O())}function D(L){if(!v())return!1;if(L.code==="Tab"){let I=[...i.querySelectorAll("button,input")].filter(V=>!V.disabled&&!V.closest("[hidden]")),R=I.indexOf(document.activeElement);I[(R+(L.shiftKey?-1:1)+I.length)%I.length].focus()}else{if(L.code==="Enter"&&document.activeElement?.tagName==="BUTTON")return!0;if(L.target===dt("timeline")&&(L.code.startsWith("Arrow")||["Home","End","PageUp","PageDown"].includes(L.code)))return!0;L.repeat||(["Escape","KeyZ","KeyL"].includes(L.code)&&C(),L.code==="KeyQ"&&dt("boardOrder").click(),["Space","KeyP"].includes(L.code)&&A())}return L.preventDefault(),!0}function O(){d=h,Ii(dt("boardTime"),t(h)),Ii(dt("boardPause"),l?u?w("\u6682\u505C","Pause"):w("\u7EE7\u7EED","Resume"):u?w("\u6682\u505C","Pause"):w("\u56DE\u653E \xD72","Play \xD72")),l||(dt("timeline").value=h),Ii(dt("boardMeta"),(u?w("\u5B9E\u65F6","LIVE"):w("\u6682\u505C\u4E2D","HOLD"))+"\u3000/\u3000"+o.left+w(" \u8F86\u5B58\u6D3B"," left"));let L=l&&o.mapPilot&&o.me.alive;dt("boardDrive").hidden=!L,Ii(dt("exitBoard"),L?w("\u63A5\u7BA1\u9A7E\u9A76","Take over"):w("\u5173\u95ED","Close")),L&&(Ii(dt("boardPilot"),Mu(o)),dt("boardOrder").hidden=o.mode!==0||o.allies<2||!o.district,dt("boardOrder").disabled=!u,Ii(dt("boardOrder"),tl[o.squadMode]||""));for(let{id:q,el:de}of m)de.setAttribute("aria-pressed",String(q===-2?p===0:p<0&&y===q));p>=0&&l&&!o.bikes[p].alive&&(p=-1);let I=o.bikes[p],R=q=>{if(!l||!q?.alive)return null;let de=q.reply?.target??q.target;return de?.alive?de:null},V=R(I)||L&&sr(o),B=q=>I&&V&&q.alive&&q.team===I.team&&R(q)===V&&!(o.squadMode==="ignore"&&(q===o.me||I===o.me)&&q!==I),J=q=>p>=0?q===I||B(q):y<0||q.team===y,te=q=>{let de=a.tracks[q.i];return de[Ts(de,h)-1]};for(let q of o.bikes){let{el:de,role:re,target:ue}=f[q.i],_e=R(q),De=!l&&o.continuous?te(q):null;de.hidden=y>=0&&q.team!==y,de.disabled=l&&!q.alive,de.classList.toggle("linked",!!B(q)),de.classList.toggle("out",De?De.out:!q.alive&&(l||h>=q.deadAt)),de.setAttribute("aria-pressed",String(q===I));let N=l&&o.continuous&&!q.alive,Oe=De?Math.max(0,(De.deadAt??h)-De.born):Math.min(h,q.deadAt??h);Ii(re,N?w("\u590D\u6D3B ","Respawn ")+su(o,q)+"s":l?_u(q):t(Oe)),Ii(ue,l?_e?"\u2192 "+Q0(_e):"\u2014":String(De?.kills??cM(o,q,h))),de.style.setProperty("--to",_e?x(_e):"#b2c4d5")}let se=I&&!l&&te(I),Te=I?.squad??(y>=0?o.squads[y]:(L?o.me:o.focus)?.squad),pe=l&&!(I===o.me&&o.squadMode==="ignore")&&Te?.commander?.plan,ee=pe&&w("","Team ")+"ABCD"[Te[0].team]+w(" \u961F \xB7 "," \xB7 ")+pe.tactic;Ii(dt("boardHint"),I?Ud(I)+" "+I.name+"\u3000"+(l?I.alive?(pe?pe.tactic+" \xB7 ":"")+_u(I)+(I.task?.protect!=null?w(" \xB7 \u63A5\u5E94 "," \xB7 Assist ")+Q0(o.bikes[I.task.protect]):"")+"\u3000"+Math.round(I.y)+" m"+(V?"\u3000\u2192 "+Ud(V)+" "+Q0(V)+"\u3000\xB7\u3000"+o.bikes.filter(B).length+w(" \u4EBA\u534F\u540C"," on target"):""):w("\u5DF2\u51FA\u5C40","Out"):(se.out?w("\u5DF2\u51FA\u5C40","Out"):w("\u5B58\u6D3B","Alive"))+w("\u3000\xB7\u3000\u9AD8\u5EA6 "," \xB7 Height ")+se.y.toFixed(1)+w(" m\u3000\xB7\u3000\u518D\u6B21\u70B9\u51FB\u663E\u793A\u5168\u573A"," m \xB7 Select again to show all")):l?pe?ee+(L?w("\u3000\xB7\u3000\u63A5\u7BA1\u540E\u6062\u590D\u624B\u52A8"," \xB7 Take over to ride"):w("\u3000\xB7\u3000\u70B9\u9009\u8F66\u624B\u67E5\u770B\u914D\u5408"," \xB7 Select a rider for details")):L?w("\u70B9\u9009\u67E5\u770B\u914D\u5408\u4E0E\u76EE\u6807\uFF0C\u63A5\u7BA1\u540E\u56DE\u5230\u81EA\u5DF1\u7684\u8F66","Select a rider to see targets. Take over to ride."):w("\u70B9\u9009\u8F66\u624B\u8DDF\u968F\uFF0C\u7A81\u51FA\u663E\u793A\u5171\u540C\u56F4\u5835\u7684\u961F\u53CB\u4E0E\u76EE\u6807","Select a rider to follow their team and target."):c?w("\u70B9\u9009\u8F66\u624B\u67E5\u770B\u4E2A\u4EBA\u8DEF\u7EBF\u3002\u865A\u7EBF\u8868\u793A\u817E\u7A7A\uFF0C\u7BAD\u5934\u6807\u51FA\u8D77\u8DF3\u548C\u843D\u5730\u3002","Select a rider to isolate a track. Arrows mark takeoff and landing on dashed air paths."):w("\u62D6\u52A8\u65F6\u95F4\u8F74\u67E5\u770B\u5F53\u65F6\u7684\u5149\u5899\uFF0C\u8F66\u624B\u51FA\u5C40\u540E\u5899\u6BB5\u4ECD\u4F1A\u9010\u6BB5\u6D88\u5931","Scrub to view walls. They fade even after a rider is out.")),G(J,V)}function G(L,I){let R=s.ctx,V=s.begin(o),B=re=>500+re*V;if(!V)return;function J(re,ue,_e,De,N,Oe=[]){if(!(_e-ue<2)){R.setLineDash(Oe),R.strokeStyle=De,R.lineWidth=N,R.beginPath();for(let Ue=ue;Ue<_e;Ue++){let ke=re[Ue];R.lineTo(B(ke.x),B(ke.z))}R.stroke(),R.setLineDash([])}}function te(re,ue,_e,De,N){R.strokeStyle=De,R.lineWidth=N,R.beginPath(),R.arc(re,ue,_e,0,Math.PI*2),R.stroke()}function se(re,ue,_e,De,N){let Oe=!l&&!c,Ue=new Path2D,ke=new Path2D,Ae=[],at,X,Ee,Ge,pt=!1;function U(j,oe,ce){let ie=B(j),we=B(oe);if(at!=null){let ne=Oe?ce:Ee,Re=ne?ke:Ue;ne&&(pt=!0),ce!==Ee&&Ae.push(Oe?[at,X,Ee]:[ie,we,ce]),Ge!==Re&&Re.moveTo(at,X),Re.lineTo(ie,we),Ge=Re}at=ie,X=we,Ee=ce}function k(){at=X=Ge=void 0}if(Oe){if(!oM(a,re.i,h,U,k))return!1}else{let j=l?Ts(ue,h-3):Math.max(0,Ts(ue,a.start)-1);for(let oe=j;oe<_e;oe++){let ce=ue[oe];oe&&ue[oe-1].out&&k(),U(ce.x,ce.z,ce.air)}}if(R.save(),R.strokeStyle=De,Oe&&(R.globalAlpha=.2,R.lineWidth=N?10:7,R.stroke(Ue),R.globalAlpha=N?1:.9),R.lineWidth=N?5.5:l?4.3:3.4,R.stroke(Ue),pt){R.strokeStyle="#041120",R.lineWidth=N?9:6,R.stroke(ke),R.strokeStyle=De,R.lineWidth=N?5:3.8,R.setLineDash([5,6]),R.stroke(ke),R.setLineDash([]);let j=N||p>=0||Oe||l?Ae:Ae.slice(-2);for(let[oe,ce,ie]of j){let we=ie?-1:1;R.beginPath(),R.moveTo(oe-5,ce-we*3),R.lineTo(oe,ce+we*3),R.lineTo(oe+5,ce-we*3),R.strokeStyle="#051423",R.lineWidth=6,R.stroke(),R.strokeStyle=N?"#fff":De,R.lineWidth=3,R.stroke()}}return R.restore(),!0}let Te=[];for(let re of o.bikes){let ue=a.tracks[re.i],_e=Ts(ue,h);if(!_e)continue;let De=L(re),N=x(re),Oe=l?re:ue[_e-1];if(!De&&!l||l&&!re.alive)continue;let Ue=p===re.i||(!l||o.mapPilot)&&!o.broadcast&&p<0&&re.i===0;if((l||c)&&(R.globalAlpha=De?Ue?1:l?.92:.8:.18,c)){let Ae=ue[Math.max(0,Ts(ue,a.start)-1)];te(B(Ae.x),B(Ae.z),7,N,3)}if(!se(re,ue,_e,N,Ue)&&Oe.out&&p!==re.i&&h-Oe.t>1)continue;let ke=re.task?.trap?.gate;if(l&&!o.replay&&De&&ke&&(o.broadcast||re.team===o.me.team)&&!E()){let Ae=B(ke.x),at=B(ke.z);R.save(),R.globalAlpha=Ue?1:.88,R.translate(Ae,at),R.rotate(Math.PI/4),R.fillStyle="#061620",R.fillRect(-8,-8,16,16),R.strokeStyle=N,R.lineWidth=3,R.strokeRect(-8,-8,16,16),R.fillStyle=N,R.fillRect(-3,-3,6,6),R.restore()}if(l&&(De||re===I)&&!E()){let Ae=ed(re,o);if(R.globalAlpha=Ue?1:De?.86:.65,J(Ae,0,Ae.length,N,Ue?4.5:3.3,[8,9]),Ae.length>1){let at=Ae.at(-1),X=Ae.at(-2);R.save(),R.translate(B(at.x),B(at.z)),R.rotate(Math.atan2(at.z-X.z,at.x-X.x)),R.fillStyle=N,R.beginPath(),R.moveTo(4,0),R.lineTo(-11,-7),R.lineTo(-9,0),R.lineTo(-11,7),R.fill(),R.restore()}}R.globalAlpha=1,Te.push({i:re.i,x:B(Oe.x),z:B(Oe.z),color:N,active:De||re===I,focus:l&&re===o.focus&&!o.directed&&De,yaw:l&&Math.atan2(re.f.x,-re.f.z),out:!l&&Oe.out,air:Oe.air&&!Oe.out,rising:l?Oe.vy>0:Oe.rising,h:Oe.h})}if(I){let re=I===sr(o);te(B(I.x),B(I.z),re?22:17,re?"#52fff2":"#ffe990",re?5:3)}let pe=s.size<470?17:14,ee="bold "+(pe===17?26:21)+"px Menlo,monospace";R.font=ee;for(let re of Te)re.active&&(re.label=Ud(o.bikes[re.i])+(re.air?(re.rising?" \u2191":" \u2193")+(re.h||0).toFixed(1)+"m":""),re.half=re.air?Math.ceil(R.measureText(re.label).width/2)+8:pe+6);let q=re=>re.focus?2:re.i===p?1:0;Te.sort((re,ue)=>q(ue)-q(re));let de=uM(Te,M,pe);R.globalAlpha=1;for(let{x:re,z:ue,anchor:_e}of de)R.strokeStyle=_e.color,R.lineWidth=1.8,R.beginPath(),R.moveTo(_e.x,_e.z),R.lineTo(re,ue),R.stroke();g=[...Te.reverse()];for(let re of Te){let{x:ue,z:_e,color:De}=re;if(R.globalAlpha=re.active?1:.27,R.fillStyle=De,R.strokeStyle="#08121c",R.lineWidth=2.5,R.beginPath(),re.out?(R.moveTo(ue-7,_e-7),R.lineTo(ue+7,_e+7),R.moveTo(ue-7,_e+7),R.lineTo(ue+7,_e-7),R.strokeStyle=De,R.lineWidth=4):(re.focus?(R.save(),R.translate(ue,_e),R.rotate(re.yaw),R.moveTo(0,-17),R.lineTo(11,12),R.lineTo(0,7),R.lineTo(-11,12),R.closePath(),R.restore(),R.strokeStyle="#fff",R.lineWidth=3.3):R.arc(ue,_e,7.5,0,Math.PI*2),R.fill()),R.stroke(),!!re.active&&re.air){te(ue,_e,12+Math.min(7,re.h||0),De,2.7),R.font="bold 18px Arial",R.textAlign="center",R.textBaseline="middle",R.strokeStyle="#04111f",R.lineWidth=5,R.fillStyle="#fff";let N=re.rising?"\u2191":"\u2193";R.strokeText(N,ue,_e),R.fillText(N,ue,_e)}}R.globalAlpha=1,R.font=ee,R.textAlign="center",R.textBaseline="middle",R.lineWidth=1.9;for(let{x:re,z:ue,i:_e,half:De,anchor:N}of de){let Oe=p===_e||N.focus;R.strokeStyle=N.color,R.fillStyle=Oe?N.color:"#020d19",R.beginPath(),R.roundRect(re-De,ue-pe,De*2,pe*2,5),R.fill(),R.stroke(),R.fillStyle=Oe?"#051221":N.color,R.fillText(N.label,re,ue+1)}g.push(...de),R.globalAlpha=1}return{open:S,close:C,visible:v,tick:P,key:D,paused:()=>v()&&l&&!u}}var mM=globalThis.riftData["best-team"];var gM=globalThis.riftData["best-hunt"];var xM=globalThis.riftData["best-solo"];var Fd=globalThis.riftData["team-3"];var eg=[[0,0,2],[19,0,1],[31,1,2],[39,1,1],[43.6,6,1],[48,3,2],[54,3,1,w("ONYX \u7D27\u8FFD YUKI","ONYX closes on YUKI")],[55.6,0,1,w("APEX \u4ECE\u4FA7\u9762\u5207\u5165","APEX cuts in from the side")],[57.5,0,.5,w("\u4E24\u7FFC\u5939\u51FB\u3000\xB7\u3000APEX \u8D34\u9632\uFF0CONYX \u6A2A\u5207","Pincer \xB7 APEX shadows, ONYX cuts across")],[60.5,0,1],[66.4,0,1,w("ONYX \u62A2\u5230\u524D\u65B9","ONYX pulls ahead")],[68.85,0,.5,w("YUKI \u8D77\u8DF3\u7A81\u56F4","YUKI jumps clear")],[69.5,0,.25,w("ONYX \u8D77\u8DF3\u622A\u51FB","ONYX jumps to intercept")],[70.4,3,1],[72,3,4],[89,10,4],[108,10,1],[114,4,2],[121,4,1],[124.65,8,4],[151,1,2],[158,1,4],[180,10,4],[201,10,1],[207.5,8,4],[232,8,1,w("\u4E8C\u5BF9\u4E00\u3000\xB7\u3000ARC \u4E0E ECHO \u8FFD\u51FB RAI","Two on one \xB7 ARC and ECHO chase RAI")],[239.5,8,.5,w("ARC \u6A2A\u5207\u5C01\u8DEF","ARC cuts off the escape")]];function vM(t){let e=eg.length-1;for(;e&&t<eg[e][0];)e--;return eg[e]}function yM(t,e){let n=t.time,i=n>=56.75&&n<61,r=n>=66.4&&n<70.4;if(!i&&!r)return;let[s,,,o,,a]=t.bikes,l=new Q().copy(s.p).add(o.p).add(a.p).multiplyScalar(1/3);l.y+=1.15;let c=$((n-67.7)/1.1,0,1),u=c*c*(3-2*c),h=i?new Q(-14,14,20):new Q(-27+u*10,15-u*7,-6);e.up.set(0,1,0),e.position.copy(l).add(h),e.lookAt(l);let d=e.quaternion.clone().invert(),f=Math.tan(Math.PI/6),m=0;for(let x of[s,o,a]){let g=x.p.clone().sub(e.position).applyQuaternion(d),p=Math.max((Math.abs(g.x)+2.5)/e.aspect,Math.abs(g.y)+2.5);m=Math.max(m,g.z+p/(.8*f))}e.position.addScaledVector(h.normalize(),m),e.fov=60}var Ul=[mM,gM,xM],Od=["team","hunt","solo"],tg=Fd;function ng(t,e){let n=t===Fd||Ul.includes(t),i=ys(!0,e,t.seed,t.mode??0,1,n);return i.continuous=!1,i.broadcast=!0,i.me.name="APEX",i.replay=Qs(t),i}function _M(t,e){if(e===Fd)return{jump:6480,at:()=>vM(t.time),lens:h=>yM(t,h),update:()=>{}};let n=e.clips,i=e.results.map(([h,d],f)=>({attacker:h,tick:d,victim:f})).filter(h=>h.tick>0).sort((h,d)=>h.tick-d.tick),r=e.results.findIndex(([,h])=>h===0),s,o,a=-1;function l(){return n.find(h=>t.stepN>=h.start&&t.stepN<=h.end)}function c(){let h=l();if(h){let y=h.marks.some(v=>v.at-t.stepN<=132&&v.at-t.stepN>=-48)||h.chain&&Math.abs(t.stepN-h.first)<125,_=[h.target,...h.ids].find(v=>t.bikes[v].alive)??t.focus.i;return[h.start/120,_,y?.5:1,A0(h,t.stepN)]}let d=i.find(y=>y.tick>=t.stepN),f=d?d.tick-t.stepN:1/0,m=d&&f<600,x=t.mode===1?0:r,g=m?d.victim:x,p=f<100?.5:m?1:f<1440?2:4;return[t.time,t.bikes[g]?.alive?g:t.focus.i,p]}function u(){let h=l();(h!==s||t.stepN-a>1)&&(s=h,o=h?gd(h,t):null),a=t.stepN,o?.update(!1)}return{cutaway:!0,jump:n[0].start,at:c,update:u,get lens(){return o?.lens}}}var aa;function Bd(){if(aa)return aa;let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d"),n=5381,i=()=>(n=Math.imul(n,1664525)+1013904223>>>0)>>>24;function r(o,a,l){let c=document.createElement("canvas");c.width=o,c.height=a;let u=c.getContext("2d"),h=u.createImageData(o,a);for(let d=0;d<h.data.length;d+=4)h.data[d]=i(),h.data[d+1]=i(),h.data[d+2]=128,h.data[d+3]=255;u.putImageData(h,0,0),e.globalAlpha=l,e.drawImage(c,0,0,512,512)}r(7,7,1),r(18,96,.49),r(54,512,.33),e.globalAlpha=1,e.lineJoin="round";let s=(o,a)=>{e.strokeStyle=o,e.lineWidth=a,e.stroke()};for(let o=0;o<4;o++){e.beginPath(),e.moveTo(6,23),e.lineTo(23,6),e.lineTo(489,6),s("#808022",3.3),s("#8080b9",1.25),e.beginPath(),e.moveTo(11,36),e.lineTo(36,11),e.lineTo(65,11),s("#8080ce",1.8),e.fillStyle="#8080ee",e.fillRect(12,12,4,4);for(let a of[73,410])e.fillStyle="#808032",e.fillRect(a,10,29,4),e.fillStyle="#8080dc",e.fillRect(a+4,11,11,1.8);e.fillStyle="#808055",e.fillRect(231,9,50,5),e.fillStyle="#8080ed";for(let a=0;a<6;a++)e.fillRect(234+a*8,10,4,3);e.translate(512,0),e.rotate(Math.PI/2)}return aa=new Jn(t),aa.wrapS=aa.wrapT=Na,aa.anisotropy=2,aa}var MM={indexed:globalThis.riftData.road};var wM={indexed:globalThis.riftData.mid};var SM={indexed:globalThis.riftData.far};var TM={indexed:globalThis.riftData.distant};var AM={indexed:globalThis.riftData.strix};function EM(t){if(t.length%18!==0)throw new Error("Incomplete bike triangle");let e=t.length/6,n=2**Math.ceil(Math.log2(2*e+1)),i=n-1,r=new Uint32Array(n),s=new Int16Array(e),o=new Int16Array(t.length),a=0,l=0;for(let u=0;u<t.length;u+=6){let h=t[u],d=t[u+1],f=t[u+2],m=(Math.imul(h,73856093)^Math.imul(d,19349663)^Math.imul(f,83492791)^Math.imul(t[u+3],2654435761))&i;for(;r[m];){let g=(r[m]-1)*6;if(h===o[g]&&d===o[g+1]&&f===o[g+2]&&t[u+3]===o[g+3]&&t[u+4]===o[g+4]&&t[u+5]===o[g+5])break;m=m+1&i}if(!r[m]){for(let g=0;g<6;g++)o[a*6+g]=t[u+g];r[m]=++a}let x=r[m]-1;s[u/6]=x-l,l=x}if(a>65535)throw new Error("Bike part exceeds 16-bit index range");let c=new Int16Array(1+a*6+e);return c[0]=a,c.set(o.subarray(0,a*6),1),c.set(s,1+a*6),c}function bM(t){let e=t[0]&65535,n=1+e*6;return{count:e,vertices:t.subarray(1,n),deltas:t.subarray(n)}}function CM(t,e,n,i){let r=0;for(let s=0;s<t.length;s++)r=r+t[s]&65535,e[n+s]=i+r}var Xn=t=>new Ze(t).convertLinearToSRGB(),Bl=5,rg={value:0},sg={value:0},og={value:-2e3},ag={value:2e3},lg={value:0},JR={value:new Q(.93,.158,-.52).normalize()},Vd={value:new Q},As={value:Xn(di[0])},Hd={value:0},Br=t=>t.team===0?As.value:t.rgb??(t.rgb=Xn(t.dye)),RM=`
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
`;function dn(t,e={},n={},i="",r=""){return new vn({uniforms:{time:lg,night:rg,venue:sg,cutY:og,filmY:ag,sun:JR,player:Vd,paint:As,...n},vertexShader:RM+r+"void main(){wp=(modelMatrix*vec4(position,1)).xyz;vn=mat3(modelMatrix)*normal;st=uv;"+i+"gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}",fragmentShader:RM+r.replace(/attribute [^;]+;/g,"")+t.replace(/void main\(\)\s*\{/,"void main(){if(wp.y<cutY)discard;"),...e})}function Jt(t,e,n){let i=new ln(e,n);return t.add(i),i}function zM(t){let e=Jt(t,new Mc(1600,48,32),dn(`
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
 `,{side:Pn,depthWrite:!1}));return e.renderOrder=10,e}var IM=2,ai=()=>(IM=Math.imul(IM,1664525)+1013904223>>>0)/4294967296,ig=new Map,$R=new Q(0,1,0),QR=new Q(0,0,1);function kM(t){return typeof t!="string"?t:(ig.has(t)||ig.set(t,Xn(t)),ig.get(t))}var Lt=class{constructor(){Yn(this,"p",[]);Yn(this,"c",[]);Yn(this,"uv",[]);Yn(this,"idx",[]);Yn(this,"corners",Array.from({length:8},()=>new Q));Yn(this,"forward",new Q);Yn(this,"right",new Q);Yn(this,"up",new Q)}quad(e,n,i,r,s,o=1,a=1,l=0,c=0){let u=this.p.length/3,h=kM(s);for(let d of[e,n,i,r])this.p.push(d.x,d.y,d.z),this.c.push(h.r,h.g,h.b);this.uv.push(l,c,l+o,c,l+o,c+a,l,c+a),this.idx.push(u,u+1,u+2,u,u+2,u+3)}box(e,n,i,r,s,o){let a=this.forward.subVectors(n,e).normalize(),l=o||this.right.crossVectors(a,Math.abs(a.y)>.999?QR:$R).normalize(),c=this.up.crossVectors(l,a).normalize(),u=this.corners;for(let h=0;h<8;h++){let d=h&3;u[h].copy(h<4?e:n).addScaledVector(l,(d===0||d===3?-.5:.5)*i).addScaledVector(c,(d<2?-.5:.5)*r)}s=kM(s);for(let h=0;h<4;h++){let d=(h+1)%4;this.quad(u[h],u[d],u[d+4],u[h+4],s)}this.quad(u[0],u[1],u[2],u[3],s),this.quad(u[7],u[6],u[5],u[4],s)}geometry(e=!0){let n=new Nt;for(let[i,r,s]of[["position",this.p,3],["uv",this.uv,2],["aCol",this.c,3]])n.setAttribute(i,new Tt(r,s));return n.setIndex(this.idx),e&&n.computeVertexNormals(),n}build(e,n="gl_FragColor=vec4(mist(vCol),1.);"){return Jt(e,this.geometry(n.includes("vn")),dn("void main(){"+n+"}",{side:Ut},{},"vCol=aCol;","attribute vec3 aCol;varying vec3 vCol;"))}},la="#58e9ff",Fl="#ff5629",LM="#ddffff",ca="#101928",cg="#233347";function DM(t){let e=new Lt,n=new Lt;function i(r,s,o,a,l,c){let u=l+120,h=Xn(["#091629","#172439","#1c3249","#0d1928","#121a2d"][c]),d=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([f,m])=>new Q(r+f*o*.5,l,s+m*a*.5));for(let f=0;f<4;f++){let m=d[f],x=d[(f+1)%4],g=p=>new Q(p.x,-120,p.z);e.quad(g(m),g(x),x,m,h.clone().multiplyScalar(f%2?.76:1.13),f%2?a:o,u)}if(n.quad(...d,cg),o>12&&l>5){let f=ai()<.56?Fl:la,m=(p,y)=>d[p].clone().add(new Q(0,y,0));if(ai()<.68)for(let p of[0,2])n.box(m(p,-u*.5),m(p,-3),.54,.48,f);n.box(m(2,-1),m(3,-1),.26,.5,LM);let x=new Q(r,l,s),g=x.clone();g.y+=ai()*35+6,n.box(x,g,.72,.72,ca),n.box(g,g.clone().add(new Q(0,1.6,0)),1,1,Fl)}}for(let r=0;r<1e3;r++){let s=ai()*2160-1080,o=ai()*2160-1080,a=ai()*38+13,l=ai()*35+13;if(Math.abs(s)<xt+46&&Math.abs(o)<xt+46)continue;let c=8+Math.pow(ai(),3)*223;s>0&&o<0&&Math.abs(o/s+.55)<.235&&(c=Math.min(48,c*.22));let u=Math.floor(ai()*5);i(s,o,a,l,c,u),c>60&&i(s+.09*a,o,a*.67,l*.82,c+ai()*39,u)}for(let r=0;r<650;r++)i(1500*ai()-750,1500*ai()-750,17+ai()*30,22+ai()*24,-28-ai()*64,0);e.build(t,`
  vec2 p=st*vec2(.57,.84);vec2 id=floor(p);float n=hash(id);vec2 f=fract(p);
  float col=hash(vec2(id.x,13.));float panel=hash(floor(p/vec2(3.,16.)));
  float win=step(.24,f.y)*step(.26,f.x)*step(.67,n)*step(.46,panel);
  vec3 c=vCol*(.65+.5*col+step(.84,f.y)*.25+panel*.4)+vec3(.018,.04,.055)*step(.94,f.x);
  c+=mix(vec3(.21,.66,.9),vec3(1.,.55,.29),step(.74,panel))*win*col;
  c+=vec3(.27,.53,.74)*step(.985,col)*step(.49,panel);
  c+=.34*vec3(1.,.41,.2)*pow(max(0.,dot(normalize(wp-cameraPosition),sun)),14.)*col;
  gl_FragColor=vec4(mist(c),1.);`);for(let r=0;r<5;r++){let s=727+r*51;for(let o=0;o<128;o++){let a=(l,c,u)=>new Q((s+c)*Math.cos(Ft*l/128),92+r*14+Math.sin(l*Ft/128+r)*68+u,(s+c)*Math.sin(Ft*l/128));n.box(a(o,0,0),a(o+1,0,0),11,3.8,ca),n.box(a(o,-5.7,1),a(o+1,-5.7,1),.6,.9,r%2?la:Fl),o%8||n.box(a(o,0,-200),a(o,0,-2),5,7,ca)}}n.build(t)}var eI=`
float stripe(float x,float w){float f=max(fwidth(x)*.68,.0002);return 1.-smoothstep(w-f,w+f,abs(x));}
float grid(float x,float scale,float width){return stripe((fract(x/scale+.5)-.5)*scale,width);}
`;function tI(t,e){let n=e===0,i=n?54:xt*2,r=new Si(i,i).rotateX(-Math.PI/2),s={value:null},o={value:new Ke},a=dn(eI+`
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
 `,{side:Ut},{reflection:s,size:o});return{obj:Jt(t,r,a),rt:s,res:o}}var nI={Groove:["#04070b",.025],Ceramic:["#f5f2e9",.44],Livery:["#f42",.38],Carbon:["#161e2d",.29],Rubber:["#141622",.08],Titanium:["#53606c",.66],Alloy:["#bdc9cd",.65],Leather:["#333746",.13],Glass:["#0e2036",.81],Visor:["#fa4516",.97],Arc:["#ff5016",-1],Beam:["#cfffff",-1],Core:["#fff0ae",-1],Tail:["#ff2411",-1]},Ol={};function iI(t){if(t instanceof Int16Array)return t;if(Uint8Array.fromBase64)return new Int16Array(Uint8Array.fromBase64(t).buffer);let e=atob(t),n=new Uint8Array(e.length);for(let i=0;i<e.length;i++)n[i]=e.charCodeAt(i);return new Int16Array(n.buffer)}function PM(t){if(Ol[t])return Ol[t];let e=[SM,wM,MM,AM,TM][t],n=new Nt,i=0,r=0,s=Object.entries(e.indexed||e).map(([h,d])=>{let[f,m]=h.split("_"),[x,g]=nI[f],p=Xn(x),y=iI(d),{count:_,vertices:v,deltas:M}=bM(e.indexed?y:EM(y));return i+=M.length,r+=_,{vertices:v,deltas:M,props:[p.r,p.g,p.b,g,+(f==="Livery"||f==="Arc"||f==="Visor"),+(f==="Tail"),m==="front"?1:m==="rear"?-1:0]}}),o=new Float32Array(r*13),a=r<65535?new Uint16Array(i):new Uint32Array(i),l=0,c=0;for(let{vertices:h,deltas:d,props:f}of s){CM(d,a,c,l/13),c+=d.length;for(let m=0;m<h.length;m+=6){for(let x=0;x<6;x++)o[l++]=h[m+x]/12e3;for(let x=0;x<7;x++)o[l++]=f[x]}}n.setIndex(new an(a,1));let u=new Us(o,13);for(let[h,d]of["position","normal","aCol","props","wheel"].entries())n.setAttribute(d,new is(u,h===4?1:3,h*3));return n.boundingSphere=new Kn(new Q(0,1,0),2.52),Ol[t]=n,n}function ug(t,e,n=e?0:3){let i=new xn;t.add(i);let r=e?{value:Xn(di[e])}:As,s=dn(`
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
 `,{},{livery:r,spill:{value:new Ze(0)},source:{value:new Q},brake:e?{value:0}:Hd,distanceRolled:{value:0}},`
 vec3 pos=position,n=normal;
 loc=pos;vCol=aCol;fp=props;
 if(abs(wheel)>.5){
   vec2 axle=wheel>0.?vec2(.586,-1.24):vec2(.655,1.22);
   float a=-distanceRolled/axle.x;
   mat2 rot=mat2(cos(a),sin(a),-sin(a),cos(a));
   pos.yz=rot*(pos.yz-axle)+axle;n.yz=rot*n.yz;
 }
 wp=(modelMatrix*vec4(pos,1)).xyz;vn=mat3(modelMatrix)*n;
 `,"uniform float distanceRolled;attribute float wheel;attribute vec3 aCol;attribute vec3 props;varying vec3 vCol,fp,loc;"),o=Jt(i,PM(n),s);o.userData.lod=c=>{o.geometry=PM(c)};let a=Jt(i,new Si(3.2,5.3).rotateX(-Math.PI/2),dn("void main(){float a=length((st-.5)*2.);gl_FragColor=vec4(.001,.003,.012,.94*(1.-smoothstep(.31,1.,a)));}",{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}));a.position.y=.036;let l=[];if(!Ol.glow){let c=document.createElement("canvas");c.width=c.height=128;let u=c.getContext("2d"),h=u.createRadialGradient(64,64,0,64,64,64);for(let[d,f]of[[0,1],[.06,.68],[.18,.27],[.5,.064],[1,0]])h.addColorStop(d,"rgba(255,255,255,"+f+")");u.fillStyle=h,u.fillRect(0,0,128,128),Ol.glow=new Jn(c)}for(let c of[-1,1]){let u=new Fs(new rs({map:Ol.glow,color:16721928,depthWrite:!1,transparent:!0,blending:zn}));u.position.set(c*.265,1.495,1.85),u.scale.set(1.52,.68,1),o.add(u),l.push(u)}return{group:i,body:o,shadow:a,lights:l}}function rI(t,e,n,i,r,s,o="#ff5524"){let a=document.createElement("canvas");a.width=1024,a.height=128;let l=a.getContext("2d");l.fillStyle="#080e1a",l.fillRect(0,0,1024,128),l.font="italic 1000 88px Arial",l.textAlign="center",l.fillStyle="#f9ffff",l.fillText(n,512,96,675);for(let d of[-1,1])for(let f=0;f<4;f++)l.fillStyle=f===3?"white":o,l.setTransform(1,0,-.35,1,51,0),l.fillRect(d<0?f*32:856+f*32,0,18,128);let c=new Jn(a);c.colorSpace=An,c.anisotropy=4;let u=Jt(t,new Si(i,r),new ns({map:c,side:tr}));u.position.copy(Qa(e,0,s)),u.quaternion.setFromRotationMatrix(new Pt().makeBasis(e.r,e.u,e.f.clone().negate()));let h=u.clone();h.rotateY(Math.PI),t.add(h)}function NM(t){let e=new Lt,n=new Lt,i=new Lt;for(let r=0;r<4;r++){let s=r*Ft/4,o=new Q(Math.sin(s),0,-Math.cos(s)),a=new Q(Math.cos(s),0,Math.sin(s)),l=new Q(0,1,0),c={p:o.clone().multiplyScalar(156),f:o,r:a,u:l},u=(h,d,f=0)=>Qa(c,h,d,f);for(let h=0;h<3;h++){let d=8+14*h,f=1+7*h;n.quad(u(-156-d,f,d),u(156+d,f,d),u(168+d,f+6,d+12),u(-168-d,f+6,d+12),"#20315a",130+h*24,9),e.box(u(-156-d,f,d),u(156+d,f,d),1,1.3,ca),e.box(u(-156-d,f+.68,d),u(156+d,f+.68,d),.7,.32,h%2?"#8766ff":la)}for(let h=-8;h<=8;h++){let d=h*15,f=33+10*Math.cos(h*.76),m=h%4?"#9b69f5":LM;e.box(u(d,16,45),u(d*.93,f,38),3.7,2.4,ca),e.box(u(d,16,43),u(d*.93,f,36),1.2,.7,m),h%2===0&&e.box(u(d*.93,f,38),u(d*.156,f+2,29),3.4,.74,la)}i.quad(u(-156,.08),u(156,.08),u(156,5.6),u(-156,5.6),la,312,5.6)}n.build(t,`
  vec2 q=st*vec2(2.,2.);
  float n=hash(floor(q));
  float point=1.-smoothstep(.07,.38,length(fract(q)-.5));
  vec3 c=mix(vec3(.39,.75,.98),vec3(1.,.51,.34),step(.74,n));
  gl_FragColor=vec4(mist(vCol*.41+c*step(.38,n)*point*(.75+.3*sin(time*4.+n*20.))),1.);`),i.build(t,`
  float k=fract((st.x-st.y*.5)*.24+time*.4);
  vec3 c=mix(vec3(.07,.14,.27),vec3(.21,.5,.75),step(.94,k)*.62+exp(-st.y));
  gl_FragColor=vec4(mist(c),1.);`);for(let r=0;r<4;r++){let s=r*Ft/4,o=new Q(Math.sin(s),0,-Math.cos(s)),a=new Q(Math.cos(s),0,Math.sin(s)),l=new Q(0,1,0),c={p:o.clone().multiplyScalar(156),f:o,r:a,u:l},u=(h,d,f=0)=>Qa(c,h,d,f);for(let h of[0,2.8,5.6])e.box(u(-156,h),u(156,h),.3,.14,h===0?Fl:la);for(let h=-156;h<=156;h+=8)e.box(u(h,0,.7),u(h,6,.7),.74,1,ca),e.box(u(h,.1),u(h,5.6),.23,.23,Fl),h%32===0&&e.box(u(h,0,2.1),u(h,18,4),2,3,cg);rI(t,c,w("\u5206\u533A    /    0","ZONE    /    0")+(r+1),32,4,10)}e.build(t)}function UM(t){let e=tI(t,0),n=new Lt;for(let i of[-1,1])n.box(new Q(12,.25,i*16),new Q(12,.25,-i*16),.32,.3,ca),n.box(new Q(11.9,.45,i*16),new Q(11.9,.45,-i*16),.18,.06,la);for(let i=-24;i<=24;i+=3)n.box(new Q(12,0,i),new Q(12,.62,i),.38,.21,cg),n.box(new Q(12,.58,i),new Q(12,.69,i),.38,.21,Fl);return n.build(t),e}function sI(){let t=document.createElement("canvas");t.width=t.height=1024;let e=t.getContext("2d"),n=new Path2D("M0 0H107L123 14V47L108 63H91L121 100H76L45 61H37V100H0V44H82L87 39V29L82 25H0ZM135 0H172V100H135ZM185 0H289V25H185ZM185 35H277V60H222V100H185ZM299 0H394V26H365V100H328V26H299Z");for(let r=0;r<4;r++)e.save(),e.translate(0,r*256),e.fillStyle="#061320",e.fillRect(0,0,1024,256),e.fillStyle="#426580",e.fillRect(10,12,1004,3),e.fillRect(10,241,1004,3),e.fillStyle="#aeedff",e.save(),e.transform(1.43,0,-.35,1.43,114,56),e.fill(n),e.fillStyle="#ff7528",e.fillRect(0,0,37,25),e.restore(),e.transform(1,0,-.24,1,32,0),e.fillStyle="#ff923e",e.fillRect(713,44,9,168),e.font="900 176px Arial",e.fillStyle="#ebfbff",e.fillText("0"+(r+1),760,190),e.restore();let i=new Jn(t);return i.anisotropy=4,i}var FM=`
 uniform float eventAge;
 uniform vec2 origin;
 float surge() {
   float sweep=dot(normalize(wp.xz),origin);
   return exp(-abs(sweep-cos(min(3.14,eventAge*2.9)))*8.)*(1.-smoothstep(.74,1.2,eventAge));
 }`,oI=FM+`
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
 }`;function OM(t,e,n,i,r){let s=new Lt,o=new Lt,a=new Lt,l=new Lt,c=new Lt,u=new Lt,h="#07141f",d="#233748",f="#92ddff",m="#d8f6ff",x=384,g=cn/x,p=(C,P,D=0)=>{let O=e(C,P,24),G=Math.hypot(O.x,O.z),L=1+D*(754/G-1);return O.x*=L,O.z*=L,O},y=C=>144+26*Math.pow(.5+.5*Math.cos(Math.PI*8*(C+Gs/2)/cn),3);for(let C=0;C<x;C++){let P=C*g+r,D=P+g,O=(L,I,R,V,B,J=n)=>J.box(p(P,L,I),p(D,L,I),R,V,B);for(let L=0;L<3;L++){let I=32+L*31,R=L*.29;s.quad(p(P,I,R),p(D,I,R),p(D,I+22,R+.27),p(P,I+22,R+.27),L===1?"#73caff":"#aedfff",g,22,C*g,I),u.quad(p(P,I+22,R+.27),p(D,I+22,R+.27),p(D,I+31,R+.29),p(P,I+31,R+.29),h,1,1,C,L),O(I+23,R+.25,4,3,d),O(I+24,R+.23,1,1.1,L===0&&C%32<7?"#ff8b38":f,i),O(I+29,R+.26,1,1.4,C%8===7?h:m,i),C%4===0&&(n.box(p(P,I,R),p(P,I+23,R+.27),2.1,2.1,h),i.box(p(P,I+1,R),p(P,I+23,R+.27),.55,.56,"#72b0ce"))}o.quad(p(P,125,.87),p(D,125,.87),p(D,y(D)+2,1),p(P,y(P)+2,1),d,g,25);let G=(L,I,R)=>p(L,y(L)+I,R);if(o.quad(G(P,0,1),G(D,0,1),G(D,7,-.02),G(P,7,-.02),h,g,110),o.quad(G(P,7,-.02),G(D,7,-.02),G(D,17,.03),G(P,17,.03),d,g,10),n.box(G(P,7,-.02),G(D,7,-.02),3,3,h),i.box(G(P,6,-.03),G(D,6,-.03),1.2,1.4,f),i.box(G(P,16,.014),G(D,16,.014),1,.8,m),C%16===8){for(let I of[-1,1]){let R=P+21*I;n.box(p(P,39,.045),G(R,4,.65),10,9,h),i.box(p(P,40,-.035),G(R,4,.51),1.5,1.5,f),n.box(G(R,1,.73),G(P,6,-.01),6,5,d)}n.box(G(P-25,3,0),G(P+25,3,0),8,5,h);for(let I=-5;I<=5;I++){let R=P+I*4.4;i.box(G(R-1.82,2,-.035),G(R+1.82,2,-.035),2.2,3.8,m)}let L=(I,R)=>e(P+I,y(P)+R,1);a.quad(L(-72,-60),L(72,-60),L(72,64),L(-72,64),m),c.quad(L(-69,-118),L(69,-118),L(69,3),L(-69,3),m)}if(C%96===0){let L=(R,V)=>p(P+R,V,.17),I=C/96;l.quad(L(-57,55),L(57,55),L(57,94),L(-57,94),m,1,1,0,3-I);for(let R of[-58,58])n.box(L(R,59),L(R,95),4,3,h),i.box(L(R,63),L(R,91),1.6,1.6,"#ff8a40");for(let R of[54,95])n.box(L(-59,R),L(59,R),4,2,h)}}let _={value:2},v={value:new Ke(1,0)},M={value:di.map(()=>new Ze)},T={value:0};Jt(t,s.geometry(!1),dn(oI,{side:Ut},{eventAge:_,origin:v},"vCol=aCol;","attribute vec3 aCol;varying vec3 vCol;"));let E=Jt(t,u.geometry(!1),dn(FM+`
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
    }`,{side:Ut},{eventAge:_,origin:v})),b=Jt(t,l.geometry(!1),dn(`
    uniform sampler2D atlas;
    uniform vec3 riders[${di.length}];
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
    }`,{side:Ut},{atlas:{value:sI()},riders:M,total:T}));o.build(t,`
    float panel=step(.93,fract(st.x*.43))*(1.-smoothstep(.48,1.24,fwidth(st.x)*.43));
    float rib=step(.85,fract(st.y*.25))*(1.-smoothstep(.5,1.2,fwidth(st.y)*.25));
    float strip=exp(-abs(st.y-29.)*1.6)+.37*exp(-abs(st.y-7.)*1.2);
    vec3 c=vCol*(.62+.23*rib-.24*panel)+vec3(.23,.52,.7)*strip;
    gl_FragColor=vec4(mist(c),1.);`);let A=c.build(t,`
    float v=st.y,x=abs(st.x-.5)*2.;
    float width=1.-.7*v;
    float beam=1.-smoothstep(width*.18,width,x);
    float fan=.65+.35*pow(abs(cos(x/width*11.)),2.);
    float alpha=.34*v*v*beam*fan*exp(-distance(wp,cameraPosition)*.00078);
    gl_FragColor=vec4(mix(vec3(.54,.79,1.),arenaLight(),.35),alpha);`),S=a.build(t,`
    vec2 d=abs(st-.5)*2.;
    float a=exp(-length(d)*4.3)+.63*exp(-d.y*20.-d.x*3.1);
    a*=1.-smoothstep(.72,1.,max(d.x,d.y));
    gl_FragColor=vec4(mix(vec3(.64,.86,1.),arenaLight(),.3),a*1.24*exp(-distance(wp,cameraPosition)*.00068));`);for(let C of[E,b,S])C.layers.enable(Bl);for(let C of[A,S])Object.assign(C.material,{transparent:!0,depthWrite:!1,blending:zn,forceSinglePass:!0});return C=>{T.value=C.bikes.length,_.value=2;for(let P of C.bikes){let D=M.value[P.i];P.alive?D.copy(Br(P)):D.setRGB(.05,.074,.09),!(P.deadAt==null||C.time-P.deadAt>=_.value)&&(_.value=C.time-P.deadAt,v.value.set(P.x,P.z).normalize())}}}var ua=class{constructor(){Yn(this,"positions",[]);Yn(this,"directions",[]);Yn(this,"sizes",[]);Yn(this,"colors",[]);Yn(this,"indices",[])}box(e,n,i,r,s){let o=new Q().subVectors(n,e).normalize(),a=Xn(s),l=this.positions.length/3;for(let c of[e,n])for(let u of[-1,1])this.positions.push(c.x,c.y,c.z),this.directions.push(o.x,o.y,o.z),this.sizes.push(u*i*.5,r*.5),this.colors.push(a.r,a.g,a.b);this.indices.push(l,l+1,l+2,l+2,l+1,l+3)}quad(e,n,i,r,s){this.box(e.clone().lerp(r,.5),n.clone().lerp(i,.5),.025,e.distanceTo(r),s)}build(e,n){let i=new Nt;for(let[a,l,c]of[["position",this.positions,3],["normal",this.directions,3],["aCol",this.colors,3],["uv",this.sizes,2]])i.setAttribute(a,new Tt(l,c));i.setIndex(this.indices);let r={value:1},s=dn(`void main(){
        ${n}
        float edge=abs(coverage.x);
        float radius=coverage.y;
        float alpha=clamp(radius+.55-edge,0.,1.)-clamp(.55-radius-edge,0.,1.);
        gl_FragColor.a=alpha;
      }`,{transparent:!0,side:Ut,depthWrite:!1,forceSinglePass:!0},{rasterHeight:r},`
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
      `,"attribute vec3 aCol;varying vec3 vCol; varying vec2 coverage; uniform float rasterHeight;"),o=Jt(e,i,s);return o.renderOrder=-2,o.onBeforeRender=a=>{r.value=a.getRenderTarget()?.height||a.domElement.height},o}};function Gd(){let t=[];function e(i,r,s,o,a,l){t.push({frame:i,text:r,w:s,h:o,y:a,color:l})}function n(i){if(!t.length)return;let r=4,s=Math.ceil(t.length/r),o=document.createElement("canvas"),a=new Lt;o.width=r*512,o.height=s*88;let l=o.getContext("2d");l.fillStyle="#081527",l.fillRect(0,0,o.width,o.height);for(let[h,{frame:d,text:f,w:m,h:x,y:g,color:p}]of t.entries()){let y=h%r*512,_=Math.floor(h/r)*88;l.save(),l.translate(y+256,_+44);let v=l.createLinearGradient(0,-32,0,32);v.addColorStop(0,"#1c3548"),v.addColorStop(.52,"#081524"),v.addColorStop(1,"#0e2032"),l.fillStyle=v,l.fillRect(-240,-32,480,64),l.fillStyle=p,l.fillRect(-240,28,480,4),l.fillRect(-240,-32,480,2);for(let M of[-1,1]){l.save(),l.scale(M,1),l.transform(1,0,-.36,1,0,0);for(let T=0;T<3;T++)l.fillStyle=T===0?"#defff8":p,l.fillRect(181+T*17,-28,T===0?6:11,55);l.restore()}l.font='italic 900 43px Arial, "PingFang SC", sans-serif',l.textAlign="center",l.fillStyle="#f2fcff",l.fillText(f,0,14,330),l.restore();for(let M of[-1,1]){let T=(E,b)=>Qa(d,M*E*m,g+b*x);a.quad(T(-.5,-.5),T(.5,-.5),T(.5,.5),T(-.5,.5),p,480/o.width,64/o.height,(y+16)/o.width,1-(_+76)/o.height)}}let c=new Jn(o);c.anisotropy=4;let u=Jt(i,a.geometry(!1),dn(`
      uniform sampler2D signs;
      void main(){
        if(wp.y>filmY)discard;
        float visibility=smoothstep(14.,31.,1./gl_FragCoord.w);
        if(visibility<=0.)discard;
        vec3 col=texture2D(signs,st).rgb;
        gl_FragColor=vec4(mix(col,mist(col),.52),visibility);
      }`,{transparent:!0,depthWrite:!1},{signs:{value:c}}));u.renderOrder=-1}return{add:e,build:n}}var aI=`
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
  float s=st.x*(3520./${cn.toFixed(5)}),h=st.y;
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
}`,lI=t=>{let e=t*3520/cn,n=(.5+.5*Math.cos(2*Math.PI*(e-772.5)/880))**3;return"#"+new Ze("#79dfff").lerp(new Ze("#679eff"),n).getHexString()};function BM(t){let e=[],n=[],i=[],r=[],s=[];for(let v=0;v<4;v++){s.push(v*Gn);for(let M=0;M<100;M++)s.push(v*Gn+2*It+M*Gs/100)}s.push(cn);let o=Array.from({length:17},(v,M)=>M*Ws/16);o.push(Ws+Dh-ct);let a=o.length;for(let v=0;v<s.length;v++){let M=vt(s[v]);for(let T=0;T<a;T++){let E=Ov(s[v],o[T]),b=Math.min(o[T],Ws)/ct;n.push(M.dx*Math.sin(b),Math.cos(b),M.dz*Math.sin(b)),e.push(E.x,E.y,E.z),i.push(s[v],o[T]);let A=v*a+T;v&&T&&r.push(A-a-1,A-a,A-1,A-1,A-a,A)}}let l=new Nt;l.setAttribute("position",new Tt(e,3)),l.setAttribute("uv",new Tt(i,2)),l.setAttribute("normal",new Tt(n,3)),l.setIndex(r),Jt(t,l,dn(aI,{side:Ut},{finish:{value:Bd()}}));let c=new Lt,u=new ua,h=new Lt,d=(v,M,T=0)=>{let E=vt(v);return new Q(E.x-E.dx*T,M,E.z-E.dz*T)},f="#0b192c",m="#4ff1ff",x="#ff6630",g="#bffaff";for(let v=0;v<384;v++){let M=v*cn/384,T=(v+1)*cn/384,E=lI((M+T)/2);c.box(d(M,20.36,1),d(T,20.36,1),2.1,.79,f),u.box(d(M,20.13),d(T,20.13),.18,.19,E);for(let b=0;b<2;b++){let A=3+b*11,S=20.1+b*6;h.quad(d(M,S,A),d(T,S,A),d(T,S+5,A+10),d(M,S+5,A+10),E,7,5),c.quad(d(M,S+5,A+10),d(T,S+5,A+10),d(T,S+6,A+10),d(M,S+6,A+10),f),u.box(d(M,S+5.25,A+10),d(T,S+5.25,A+10),.3,.23,v%8===0?g:E)}if(v%4===0&&(c.box(d(M,20,2),d(M,32.4,24),1.2,.53,f),u.box(d(M,20.5,2),d(M,32.9,24),.2,.14,v%16?E:x)),v%16===0){c.box(d(M,29,25),d(M,39,14),1.9,1.3,f),c.box(d(M-11,39,14),d(M+11,39,14),2.6,.89,f);for(let b=-2;b<3;b++)u.box(d(M-1.7+b*4,38.52,13),d(M+1.7+b*4,38.52,13),.53,.39,g)}}let p=Gd(),y=2*It+Gs*.5;for(let v=0;v<4;v++){let M=v*Gn+y,T=vt(M);p.add({p:d(M,0,8),u:new Q(0,1,0),r:new Q(T.dz,0,-T.dx),f:new Q(-T.dx,0,-T.dz)},w("\u5F2F\u9053   /   0","ARC   /   0")+(v+1),32,4,26.8,v%2?x:m)}p.build(t);let _=OM(t,d,c,u,y);return c.build(t,`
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
 `),_}var oo=156;var cI="#1b3555",VM="#82faff";var uI="#ff9f3c";function HM(t){let e=new Lt,n=new Lt;for(let i=0;i<4;i++){let r=i*Math.PI/2,s=Math.cos(r),o=Math.sin(r),a=(l,c,u=0)=>new Q(s*(oo+u)+o*l,c,o*(oo+u)-s*l);e.quad(a(-oo,0,-.1),a(oo,0,-.1),a(oo,13,-.1),a(-oo,13,-.1),cI,312,13);for(let l of[.1,1.15,8.5,12.85])n.box(a(-oo,l,-.14),a(oo,l,-.14),.12,.14,l===8.5?VM:uI);for(let l=-144;l<=144;l+=12)n.box(a(l,11.86,-.15),a(l+5.9,11.86,-.15),.13,.14,VM)}e.build(t,`
   vec2 f=abs(fract(st*vec2(.16667,.5))-.5);
   vec3 c=vec3(.017,.041,.087)+vCol*(.12+step(.48,max(f.x,f.y))*.55);
   float y=abs(st.y-5.);float stripes=step(.73,fract((st.x-y*.86)/6.0))*step(y,2.4);
   float energy=exp(-abs(fract(st.x*.024-time*.6)-.5)*7.);
   c+=vec3(.16,.88,.97)*stripes*(.28+energy*.68);
   c+=vec3(1.,.32,.04)*step(.84,fract(st.x*.62+st.y*.62))*step(9.2,st.y)*step(st.y,10.);
   c+=vec3(.16,.74,.92)*.26*exp(-abs(st.y-1.6));
   gl_FragColor=vec4(mist(c),1.);`),n.build(t,"gl_FragColor=vec4(mist(vCol*1.35),1.);")}function GM(t){let e=[],n=new Q(0,0,1),i=0,r=new Si(2,2);for(let s=0;s<14;s++){let o=new vn({transparent:!0,blending:zn,side:Ut,depthWrite:!1,uniforms:{phase:{value:0},ink:{value:new Ze}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform vec3 ink;uniform float phase;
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
    }`}),a=new ln(r,o);a.renderOrder=10,a.visible=!1,a.frustumCulled=!1,t.add(a),e.push(a)}return{fire(s,o,a){if(!s.spark)return;let l=e[i++%e.length],c=s.impactDir||s.r;l.position.copy(s.spark).addScaledVector(c,.075),l.quaternion.setFromUnitVectors(n,c),l.scale.setScalar(o>80?6.2:o>=30?3.7:1.55),l.duration=o>80?.57:o>=30?.37:.25,l.visible=!0,l.material.uniforms.phase.value=.001,l.material.uniforms.ink.value.copy(a)},update(s){for(let o of e)if(o.visible){let a=o.material.uniforms.phase;a.value+=s/o.duration,a.value>=1&&(o.visible=!1)}},reset(){for(let s of e)s.visible=!1}}}function fI(t){let e=new Nt;function n(c,u){let h=new an(new Float32Array(di.length*u),u).setUsage(Po);return e.setAttribute(c,h),h}let i=n("position",3),r=n("heading",3),s=n("dye",4),o={value:24},a=new vn({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{size:o},vertexShader:`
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
      }`}),l=new pc(e,a);return l.frustumCulled=!1,l.renderOrder=17,l.visible=!1,t.add(l),(c,u)=>{if(l.visible=!!c.overview,!l.visible)return;o.value=Math.min(36,Math.max(17,u*.026));let h=0;function d(f){if(!f.alive)return;let m=Br(f);i.setXYZ(h,f.p.x,f.p.y+1,f.p.z),r.setXYZ(h,f.f.x,f.f.y,f.f.z),s.setXYZW(h,m.r,m.g,m.b,+(f===c.focus)),h++}for(let f of c.bikes)f!==c.focus&&d(f);d(c.focus),e.setDrawRange(0,h),i.needsUpdate=r.needsUpdate=s.needsUpdate=!0}}function WM(t){let e=fI(t);function n(l){let c=document.createElement("canvas");c.width=128,c.height=64;let u=c.getContext("2d");u.shadowColor=l?"#b432ff":"#ff9633",u.shadowBlur=6,u.fillStyle=l?"#edb4ff":"#ffdc78",l&&u.scale(1,.87);for(let d of l?[0,1,2]:[0,1])u.beginPath(),u.moveTo(29,9+16*d),u.lineTo(64,21+16*d),u.lineTo(99,9+16*d),u.lineTo(99,20+16*d),u.lineTo(64,34+16*d),u.lineTo(29,20+16*d),u.fill();let h=new Jn(c);return h.colorSpace=An,h}let i=n(!1),r=n(!0),s=Array.from({length:16},()=>{let l=new Fs(new rs({map:i,depthWrite:!1,transparent:!0}));return l.visible=!1,t.add(l),l.renderOrder=6,l}),[o,a]=["#c4ff63","#52fff2"].map(l=>{let c=document.createElement("canvas");c.width=c.height=96;let u=c.getContext("2d");u.lineWidth=7,u.lineJoin="round",u.strokeStyle="#071529",u.fillStyle=l,u.beginPath(),u.moveTo(11,14),u.lineTo(85,14),u.lineTo(48,77),u.closePath(),u.stroke(),u.fill();let h=new Jn(c);h.colorSpace=An;let d=new Fs(new rs({map:h,transparent:!0,depthWrite:!1,depthTest:!1}));return d.renderOrder=18,t.add(d),d});return(l,c=900)=>{e(l,c);let u=sr(l);if(a.visible=!!u,u){let f=l.overview?d(l.eyeHeight||86):Math.max(1.3,u.p.distanceTo(l.me.p)*.038);a.scale.setScalar(f),a.position.copy(u.p),l.overview?a.position.z-=f:a.position.y+=2.8+f*.65}let h=l.focus.squad?.runner;if(o.visible=!!(l.overview&&h?.alive&&h!==l.focus&&h.shortcut),o.visible){let f=d(l.eyeHeight||86);o.scale.setScalar(f),o.position.copy(h.p),o.position.y+=1,o.position.z-=f*1.15}function d(f){return Math.max(2.4,Math.min(18,f*.036))}for(let f=0;f<s.length;f++){let m=s[f],x=l.elites?.[f];if(m.visible=!!(!l.overview&&x?.alive&&x!==l.focus&&x!==u),!m.visible)continue;m.material.map=x.skill==="ace"?r:i;let g=x.p.distanceTo(l.focus.p),p=Math.min(8,1.65+g*.065);m.position.copy(x.p).addScaledVector(x.u,2.78+p*.16),m.scale.set(p,.5*p,1),m.material.opacity=Math.max(.15,Math.min(1,1.8-g/132))}}}function XM(t){let e=GM(t),n=920,i=new dc(new _c(1),new ns({transparent:!0,blending:zn,depthWrite:!1}),n);i.frustumCulled=!1,i.count=0,i.renderOrder=8,t.add(i);let r=new Vn,s=new Ze,o=new Q(0,0,1),a=new Q,l=[];function c(h,d){let f=d>80,m=h.team?Xn(h.dye):As.value;e.fire(h,d,m);for(let x=0;x<d*(f?2:1);x++){let g=Math.random()>.4,p=h.spark?h.spark.clone():h.p.clone().addScaledVector(h.u,.9);f&&!h.spark&&p.addScaledVector(h.f,(Math.random()-.5)*2.85).addScaledVector(h.u,Math.random()-.55);let y=new Q(Math.random()-.5,Math.random()-(f?.38:.05),Math.random()-.5);y.multiplyScalar((f?38:14)*(.25+.75*Math.random())).addScaledVector(h.f,Math.min(4,h.speed*.13)),h.impactDir&&y.addScaledVector(h.impactDir,Math.random()*(f?20:8)),d<26&&y.addScaledVector(h.f,-h.speed*(.22+.48*Math.random()));let _=(.6+Math.random())*(f?1:.4),v=(f?.32:.12)+Math.random()*(f?.68:.22);l.push({p,v:y,life:v,time:v,paint:Math.random()>.68?new Ze(1,.72,.28):m.clone(),size:_,line:g,j:x})}}function u(h){e.update(h),l=l.filter(d=>d.life>0).slice(-n),i.count=l.length;for(let d=0;d<l.length;d++){let f=l[d],m=$(f.life*3,0,1),x=f.time-f.life;f.p.addScaledVector(f.v,h),f.v.y-=h*18,f.v.multiplyScalar(Math.exp(-h*1.25)),f.life-=h,r.position.copy(f.p),f.line?(r.quaternion.setFromUnitVectors(o,a.copy(f.v).normalize()),r.scale.set(.023,.018,.025*f.v.length()+.045)):(r.rotation.set(f.j+x*9,.74*f.j+x*17,f.j),r.scale.set(.086,.048,.155)),r.scale.multiplyScalar(f.size*m),r.updateMatrix(),i.setMatrixAt(d,r.matrix),s.copy(f.paint).lerp(new Ze(1,.85,.58),Math.exp(-x*17)).multiplyScalar(m),i.setColorAt(d,s)}l.length&&(i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0)}return{draw:u,burst:c,reset(){e.reset(),l=[],i.count=0}}}var hI=ht*ii(0),dI=ht*(ii(1)-ii(0));function qM(t){if(t>=5)return ht;let e=hI+dI*t+.087*(1-Math.exp(-t*1.38)),n=.52,i=Math.max(0,n-Math.abs(e-ht));return Math.min(e,ht)-i*i/(4*n)}var pI=`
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
 }`,mI=`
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
`,hg=4,Wd=8,YM=(hg-1)*Wd,Xd=1008+YM,dg=12,fg=dg*4;function jM(t){let e=[];for(let n=0;n<Xd-1;n++)for(let i=0;i<t;i++){let r=n*4+i*2;e.push(r,r+1,r+4,r+4,r+1,r+5)}return new So(e,1)}var gI=jM(2),xI=jM(1);function pg(t,e,n){let i={neon:e?{value:Xn(di[e])}:As,focusPos:{value:new Q},heading:{value:new Q},headD:{value:0},impactPoint:{value:new Q},ripple:{value:0},force:{value:1},tailD:{value:0},owner:{value:e?0:1},mapScale:{value:0}},r=new Oi,s=new Kn,o=[],a=new Q,l=new Q,c=new Q,u=new Q(0,1,0),h=[],d=0,f=0,m=0,x,g,p=new Float32Array(fg*Xd),y=new Us(p,dg).setUsage(Po),_=(S,C)=>new is(y,S,C),v={position:_(3,0),limit:_(1,3),normal:_(3,4),lift:_(3,7),uv:_(2,10)},M=new WeakMap;function T(S,C){let P=M.get(C);if(P===void 0){let D=nn(S,C.x,C.z,C.y+.12),O=Math.abs(C.y-D.height(C.x,C.z)),G=C.normal?Math.min(O,Math.abs(He(C.x,C.z)-nl(C.y))):O;P=(C.normal?1.65:3.6)*Math.max(0,1-G*2),M.set(C,P)}return P}let E=new Q;for(let S of[0,1,2]){let C=new Nt,P=S===2?xI:gI;C.setIndex(P);for(let[G,L]of Object.entries(v))C.setAttribute(G,L);let D=dn(pI,{defines:{PASS:S},side:Ut,transparent:!0,depthWrite:S===0,polygonOffset:S===0,polygonOffsetFactor:1,polygonOffsetUnits:1,forceSinglePass:!0,blending:S?zn:$r},S?i:{...i,...n},mI,"uniform float mapScale;attribute float limit;attribute vec3 lift;varying float rise;"),O=Jt(t,C,D);O.layers.set(S?3:2),C.boundingSphere=s,O.renderOrder=S===0?4:5,o.push({g:C,o:O,indices:P.count/(Xd-1)})}function b(S,C,P,D,O,G){for(let L=0,I=f++*fg;L<4;L++,I+=dg)p[I]=S.x,p[I+1]=S.y,p[I+2]=S.z,p[I+3]=P,p[I+4]=O.x,p[I+5]=O.y,p[I+6]=O.z,p[I+7]=D.x,p[I+8]=D.y,p[I+9]=D.z,p[I+10]=C,p[I+11]=G}function A(S,C,P,D,O){S.updateRanges.length&&(P=d),S.clearUpdateRanges(),O&&P>d&&S.addUpdateRange(d*C,C),S.addUpdateRange(P*C,(D-P)*C),S.needsUpdate=!0}return(S,C,P,D=!1)=>{i.owner.value=+(C===S),e&&P&&i.neon.value.copy(P);let O=S.trail,G=O.length;if(i.mapScale.value=D?n.pixel.value.y*1.72:0,o[0].o.visible=G>1,o[1].o.visible=o[2].o.visible=G>1&&!D,G<2){x=g=null,h.length=d=0;return}i.focusPos.value.copy(S.p),i.heading.value.copy(S.f);let L=O[G-1];if(i.ripple.value=S.flare?S.flare.remaining:0,i.force.value=S.flare?.power||1,S.flare&&i.impactPoint.value.copy(S.flare.at),i.headD.value=L.d,i.tailD.value=O[0].d,x===O[0]&&g===L)return;x=O[0],g=L;let I=h.indexOf(O[0],d),R=I>=0&&I+G+YM<=Xd,V=R&&I!==d;d=R?I:0;let B=R?Math.min(h.length-d,Math.max(0,G-Wd-1)):0;if(h.length=d+B,!R||m++>=24)r.setFromPoints(O),m=0;else for(let Te=B;Te<G;Te++)r.expandByPoint(O[Te]);let J=V&&B>0;function te(Te,pe){f=d+Te;let ee=0;for(let q=Te;q<pe;q++){let de=O[q],re=O[Math.max(0,q-1)],ue=O[Math.min(G-1,q+1)],_e=de.normal||u;E.subVectors(ue,re).cross(_e).normalize();let De=T(S,de),N=L.d-de.d;q<G-Wd-1&&N>=5&&(h[d+q]=de);let Oe=de.normal||(de.cap??ht)<ht;if(q>0&&q>=G-Wd&&N<5&&!Oe&&!re.normal&&(re.cap??ht)>=ht)for(let ke=1;ke<hg;ke++){let Ae=ke/hg,at=re.d+(de.d-re.d)*Ae;a.lerpVectors(re,de,Ae),l.lerpVectors(c,E,Ae).normalize(),b(a,at,qM(L.d-at),u,l,ee+(De-ee)*Ae)}let Ue=Oe?Math.min(de.cap??ht,ht*ii(N)):qM(N);b(de,de.d,Ue,_e,E,De),c.copy(E),ee=De}}J&&te(0,1),te(B,G);let se=f;r.getBoundingSphere(s),s.radius+=ht+1,A(y,fg,d+B,se,J);for(let Te of o)Te.g.setDrawRange(d*Te.indices,(se-d-1)*Te.indices)}}function ZM(t,e,n,i,r,s,o){function a({x0:g,x1:p,z0:y,z1:_}){return[[g,y],[p,y],[p,_],[g,_]].map(([v,M])=>new Ke(v,M))}let l=a(e),c=e.cuts.map(a),u=new Nt,h=Co.triangulateShape(l,c),d=[...l,...c.flat()];u.setAttribute("position",new Tt(d.flatMap(g=>[g.x,0,g.y]),3)),u.setAttribute("uv",new Tt(d.flatMap(g=>[g.x,g.y]),2)),u.setAttribute("surface",new Tt(new Float32Array(d.length*3),3)),u.setIndex(h.flat()),u.computeVertexNormals();let f=Jt(t,u,n),m=new Lt;for(let[g,p]of c.entries()){let y=e.cuts[g].shaft?"#ff647c":"#ffaf39";for(let _=0;_<4;_++){let v=p[_],M=p[(_+1)%4],T=(C,P)=>new Q(C.x,P,C.y),E=v.distanceTo(M),b=new Q(M.y-v.y,0,v.x-M.x).multiplyScalar(5.5/E),A=T(v,.015),S=T(M,.015);if(m.quad(A,S,S.clone().add(b),A.clone().add(b),y,E,5.5),i.quad(T(v,0),T(M,0),T(M,-1.15),T(v,-1.15),"#12233d"),r.box(T(v,-.88),T(M,-.88),.17,.16,"#55f9ff"),v.distanceTo(M)>35){r.box(T(v,.03),T(M,.03),.36,.06,y);let C=Math.floor(v.distanceTo(M)/5);for(let P=0;P<C;P++)r.box(T(v.clone().lerp(M,P/C),-.29),T(v.clone().lerp(M,(P+.62)/C),-.29),.25,.25,y)}}}let x=m.build(f,`
    if(cameraPosition.y<0.)discard;
    float aerial=smoothstep(42.,155.,cameraPosition.y);
    float t=st.y;
    float stripe=1.-smoothstep(.15+aerial*1.27,.28+aerial*1.68,t);
    float hatch=abs(fract((st.x-t*.62)/6.)-.5);
    float chevrons=(1.-smoothstep(.14,.21,hatch))*smoothstep(1.85,2.4,t)*(1.-smoothstep(4.,4.57,t));
    float guide=1.-smoothstep(.054,.194,abs(t-5.));
    float intensity=.83*stripe+.36*exp(-t*.55)+chevrons*(.56+.31*aerial)+.46*guide;
    gl_FragColor=vec4(vCol,intensity*exp(-.00092*distance(wp,cameraPosition))); `);Object.assign(x.material,{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,forceSinglePass:!0,blending:zn});for(let g=0;g<4;g++){let p=(_,v,M)=>{let[T,E]=tn(g,_,v);return new Q(T,M,E)},y={p:p(-42,-168,0),f:p(0,-1,0),r:p(1,0,0),u:new Q(0,1,0)};o.add(y,w("\u98DE\u964D  /  ","DIVE  /  ")+"0"+(g+1),27,3.8,11,"#ff5773");for(let _ of[-1,1])for(let v=0;v<4;v++){let M=-42+_*(31+v*6);for(let T of[-1,1]){let E=-168+T*21;r.box(p(M,E,.055),p(M+_*3,E+T*4,.055),.48,.06,"#ff688a")}}for(let _ of[120,392]){let v=_===120?"#ff8b38":"#4ee6ff",M=(E,b,A=0)=>p(E,-_+A,b),T=Math.round(_/12);for(let E=0;E<T;E++){let b=-_+2*_*E/T,A=b+2*_/T;i.box(M(b,-1.2),M(A,-1.2),6.6,1.9,"#122440"),i.box(M(b,-2.36),M(A,-2.36),4.8,.52,"#28435e");for(let S of[-1,1])r.box(M(b,-1.78,S*3.34),M(A,-1.78,S*3.34),.22,.21,v),r.box(M(b+1,-2.68,S*1.8),M(A-1,-2.68,S*1.8),.34,.1,v);for(let S=0;S<3;S++)r.box(M(b+S*1.2,-2.68,-1),M(b+S*1.2+.65,-2.68,1),.45,.1,"#d7faff")}}}for(let g=0;g<320;g++){let p=(y,_)=>{let v=vt(cn*y/320);return new Q(v.x+v.dx*ct,_,v.z+v.dz*ct)};i.quad(p(g,s),p(g+1,s),p(g+1,0),p(g,0),"#0a142f");for(let y of[s+1.6,-2])r.box(p(g,y),p(g+1,y),.24,.2,"#ff9348");r.box(p(g,s+3),p(g,-4),.25,.42,g%4?"#225789":"#64fff3")}return f}function KM(t,e){let n=new Lt,i=8923+e,r=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,s=(a,l,c)=>new Q(Math.cos(a)*l,c,Math.sin(a)*l);if(e===3){for(let a=0;a<2;a++){let l=a?140:110,c=[];for(let u=0;u<l;u++){let h=Ft*u/l,f=140+((.5+.5*Math.sin(6*h+a))*58+(.5+.5*Math.cos(h*17))*41)+r()*53+(a?0:55),m=(a?840:986)+r()*36;c.push([s(h,m,25),s(h,m,f),s(h,m+65,f-28-r()*54)])}for(let u=0;u<l;u++){let[h,d,f]=c[u],[m,x,g]=c[(u+1)%l];n.quad(h,m,x,d,a?"#0c1932":"#192944"),n.quad(d,x,g,f,a?"#375875":"#526886")}}n.build(t,`
      vec3 n=normalize(vn);
      float rim=pow(abs(dot(n,vec3(.69,.66,.29))),3.);
      vec3 c=vCol*(.55+rim*.88);
      c+=vec3(.038,.055,.094)*smoothstep(185.,302.,wp.y);
      gl_FragColor=vec4(mix(c,mist(c),.52),1.);`);return}let o=(a,l,c,u,h,d,f)=>{let m=(y,_,v)=>s(a,l+_,v).addScaledVector(new Q(-Math.sin(a),0,Math.cos(a)),y),x=[[-c,-u],[c,-u],[c,u],[-c,u]],g=x.map(([y,_])=>m(y,_,28)),p=x.map(([y,_])=>m(y*.83,_*.9,h+y*d));for(let y=0;y<4;y++){let _=(y+1)%4;n.quad(g[y],g[_],p[_],p[y],new Ze(y%2?.54:1,f,r()),1,1)}n.quad(...p,new Ze(.3,0,.4))};if(e===2)for(let a=0;a<2;a++){let l=a?56:82;for(let c=0;c<l;c++){let u=Ft*(c+.22*r())/l,h=13+r()*19,d=a?811:933,f=135+r()**1.4*194+(a?0:85)+32*Math.sin(u*8);o(u,d,h,16+r()*34,f,(r()-.5)*.49,r()),c%6===0&&o(u,d,7,9,f+73,.42,.86)}}else for(let a=0;a<12;a++){let l=Ft*a/12,c=a%3===0?398:311;for(let u of[-1,1])o(l+.038*u,846,17,31,c,.92*u,.97),o(l+.093*u,867,9,24,c-72,.89*u,.7)}n.build(t,`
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
    gl_FragColor=vec4(mix(c,mist(c),.54),1.);`)}var vI="#32eeff",fa="#e1ffff",yI="#ff814b",ha="#080f21",wu="#2b4965",mg="if(wp.y>filmY)discard;",_I=`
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
   float H=${It.toFixed(1)},C=${qt.toFixed(1)},S=${Gn.toFixed(4)},s;
   if(abs(p.x)>H&&abs(p.y)>H){
     float a=atan(p.x-sign(p.x)*H,sign(p.y)*H-p.y);
     if(a<0.)a+=6.2831853;
     float q=floor(a/1.5707963);
     s=q*S+2.*H+(a-q*1.5707963)*C;
   }else if(abs(p.x)>abs(p.y))s=p.x>0.?S+H+p.y:3.*S+H-p.y;
   else s=p.y>0.?2.*S+H-p.x:H+p.x;
   return mod(s,${cn.toFixed(4)})*(3520./${cn.toFixed(4)});
 }
 // All four drop shafts fit entirely inside their own side quadrant.
 // Rotate only the closest quadrant into the north-side coordinate frame.
 float shaftEdge(vec2 p){
   vec2 l=abs(p.x)>abs(p.y)?vec2(p.y,-p.x)*sign(p.x):-p*sign(p.y);
   vec2 delta=abs(l-vec2(${((Gt.x0+Gt.x1)/2).toFixed(1)},${(-(Gt.near+Gt.far)/2).toFixed(1)}));
   vec2 d=delta-vec2(${((Gt.x1-Gt.x0)/2).toFixed(1)},${((Gt.far-Gt.near)/2).toFixed(1)});
   return max(d.x,d.y);
 }
 void main(){
   ${mg}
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
      float inner=crown?box-${Cr.toFixed(1)}:box-${bn.inner.toFixed(1)};
      float outer=crown?${hi.toFixed(1)}-box:${bn.outer.toFixed(1)}-box;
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
      float under=step(box,${hi.toFixed(1)});
      col*=1.-.32*under;
      col+=violet*(.55*stroke(box-${hi.toFixed(1)},.1)+.16*exp(-abs(box-${hi.toFixed(1)})*.5));
      }
      if(floors>.5){
      float deck=step(${bn.inner.toFixed(1)},box)*step(box,${bn.outer.toFixed(1)});
      col*=1.-.26*deck;
      col+=mint*(.42*stroke(box-${bn.outer.toFixed(1)},.1)+.42*stroke(box-${bn.inner.toFixed(1)},.1));
      // Landing zones under the drop shafts, so riders below see where
      // attackers can fall through.
      if(floors>1.5){
      float core=box-${Cr.toFixed(1)};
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
      col+=lime*deck*step(${bn.inner.toFixed(1)},lo)*(.45*grid((ax+az)*.70710678-time*6.,14.,.5)*step(diag,14.)+.35*stroke(diag-15.,.07));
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
 }`;function gg(t,e,{pos:n,uv:i,attr:r,ix:s}){let o=new Nt;return o.setAttribute("position",new Tt(n,3)),o.setAttribute("uv",new Tt(i,2)),o.setAttribute("surface",new Tt(r,3)),o.setIndex(s),o.computeVertexNormals(),Jt(t,o,e)}function JM(t,e,n,i,r,s){let o=n.map(d=>d.map(([f,m])=>new Ke(f,m))),a=Co.triangulateShape(o[0],o.slice(1)).flat(),l=[],c=[],u=[],h=i*ei;for(let d of o.flat())l.push(d.x,h,d.y),c.push(d.x,d.y),u.push(i,n[0][1][0],0);gg(t,e,{pos:l,uv:c,attr:u,ix:a});for(let[d,f]of o.entries()){let m=d>1||d===1&&i===2?"#c1ff69":i===1?"#64ffee":"#bdadff";for(let x=0;x<f.length;x++){let g=f[x],p=f[(x+1)%f.length],y=(v,M)=>new Q(v.x,h+M,v.y);r.quad(y(g,0),y(p,0),y(p,-1.05),y(g,-1.05),ha),s.box(y(g,-.2),y(p,-.2),.2,.36,m),s.box(y(g,-.86),y(p,-.86),.18,.09,fa);let _=Math.ceil(g.distanceTo(p)/24);for(let v=0;v<_;v++){let M=T=>y(g,-1.11).lerp(y(p,-1.11),(v+T)/_);s.box(M(.34),M(.66),.48,.13,m)}}}}function xg(t,e=0){let n=ti.get(e);e&&KM(t,e);let i={value:null},r={value:new Ke},s={value:0},o={value:0},a=dn(_I,{side:Ut},{floors:{value:n?.base<0?-1:n?.top??0},reflection:i,panel:{value:Bd()},size:r,activeY:o,fast:s,rim:{value:new Q(It,qt,e?ct:0)}},"local=surface;","attribute vec3 surface;varying vec3 local;"),l=a.clone();l.uniforms={...a.uniforms,veil:{value:1}},a.uniforms.veil={value:0},Object.assign(l,{transparent:!0,depthWrite:!1,forceSinglePass:!0});let c=Gd(),u=new Lt,h=new ua,d=new xn;t.add(d);let f,m={pos:[],uv:[],attr:[],ix:[]};e===1&&(JM(d,l,zd,1,u,h),JM(d,l,Ld,2,u,h));for(let _ of e?n.depths:pi){let b=function(I,R,V=0){if(_.road)return _.point(I,R,V);let B=_.x0+(v?R:I+M),J=_.z0+(v?I+M:R);return new Q(B,_.height(B,J)+V,J)};if(_.cuts){f=ZM(t,_,a,u,h,n.base,c);continue}if(e===1&&!_.road&&_.h>0)continue;let v=_.axis==="x"||!_.axis&&(_.code==="LINK"||_.code==="CROWN"),M=(v?_.z1-_.z0:_.x1-_.x0)/2,T=v?_.x1-_.x0:_.z1-_.z0;_.road&&(M=Qn,T=_.b-_.a);let E=_.road?Math.ceil(T/(_.axis?2:6)):_.axis?Math.ceil(T):e&&!_.solid?1:Math.ceil(T/(e?28:6)),A=_.road?3:_.code==="SUB"||_.code==="SINK"?4:Math.max(_.h,_.end)/(e?ei:13),S=A===3?n?.base<0?"#ffad45":"#bdff62":A===4?"#ff8b38":A===2?"#c298ff":"#25f6d8",C=_.road?m:{pos:[],uv:[],attr:[],ix:[]},{pos:P,uv:D,attr:O,ix:G}=C,L=P.length/3;for(let I=0;I<=E;I++){let R=T*I/E;for(let te of[-1,1])P.push(...b(M*te,R).toArray()),D.push(M*te,R),O.push(A,M,Math.sign(_.end-_.h));if(!I)continue;let V=L+I*2;if(G.push(V-2,V-1,V,V,V-1,V+1),A<=0&&!_.solid)continue;let B=T*(I-1)/E,J=te=>A>0&&A<=3&&_.height(b(0,te).x,b(0,te).z)<(n?.base??0)+3.47?-3.5:-.72;for(let te of[-1,1]){let se=(Te,pe,ee=0)=>b((M+ee)*te,Te,pe);u.quad(se(B,0),se(R,0),se(R,J(R)),se(B,J(B)),ha),u.quad(se(B,-.69),se(R,-.69),se(R,-1.03,-1),se(B,-1.03,-1),wu),h.quad(se(B,-.055,.02),se(R,-.055,.02),se(R,-.21,.02),se(B,-.21,.02),S),h.quad(se(B,-.56,.02),se(R,-.56,.02),se(R,-.62,.02),se(B,-.62,.02),fa),I%2===0&&u.box(se(B,-.34,.04),se((B+R)*.5,-.34,.04),.19,.13,wu),_.axis&&J(R)<-2&&h.box(se(B,-1,.056),se(R,-1,.056),.18,.18,yI)}u.quad(b(-M,B,-.75),b(M,B,-.75),b(M,R,-.75),b(-M,R,-.75),ha);for(let te of[-.72,.72]){let se=M*te;u.box(b(se,B,-.81),b(se,R,-.81),.84,.39,wu),h.box(b(se,B,-1.025),b(se,R,-1.025),.24,.048,S)}I%(_.axis?6:1)===0&&u.box(b(1-M,R,-1.04),b(M-1,R,-1.04),.43,.2,ha)}if(!_.road&&!_.axis&&A>0)for(let I of[0,T]){let R=I?1:-1,V=(B,J,te=0)=>b(B,I+R*te,J);u.quad(V(-M,0),V(M,0),V(M,-.72),V(-M,-.72),ha),u.quad(V(-M,-.69),V(M,-.69),V(M,-1.03,-1),V(-M,-1.03,-1),wu),h.quad(V(-M,-.055,.02),V(M,-.055,.02),V(M,-.21,.02),V(-M,-.21,.02),S),h.quad(V(-M,-.56,.02),V(M,-.56,.02),V(M,-.62,.02),V(-M,-.62,.02),fa)}_.road||gg(d,a,C)}if(m.pos.length&&gg(d,a,m),e)for(let _ of n.skyways){let v=_.heightAt(0)<_.heightAt(_.span)?1:-1;for(let M of[-1,1]){let T=M===1?0:_.span,E=_.heightAt(T),b=(C,P,D)=>_.point(T+M*C,P,E+D),A=new Q(_.dx*M,0,_.dz*M),S=new Q(-A.z,0,A.x);for(let C of[-1,1]){let P=n.base<0&&M!==v?"#ffb545":"#baff43";h.box(b(-2,C*17.4,0),b(-2,C*17.4,6),.3,.3,P),h.box(b(-2,C*17.4,6),b(-2,C*11,6),.26,.26,fa)}if(M!==v){n.base<0&&c.add({p:b(-3,0,0),f:A,r:S,u:new Q(0,1,0)},w("\u5730\u4E0B  /  ","DOWN  /  ")+String(_.id).padStart(2,"0"),29,4,9,"#ffb545");continue}c.add({p:b(-3,0,0),f:A,r:S,u:new Q(0,1,0)},_.sign,29,4,10.8,"#bcff58");for(let C of[-1,1])for(let P=0;P<6;P++){let D=-6-P*5;h.box(b(D,C*16,.04),b(D-2,C*16,.04),.26,.04,"#baff43")}for(let C=0;C<5;C++){let P=-6-C*7;for(let D of[-1,1])h.box(b(P,0,.045),b(P-2,D*3,.045),.52,.045,"#c1ff63")}}}c.build(t);let x=new xn,g=new Lt,p=new ua;t.add(x);for(let _=0;_<4;_++){let v=_*Ft/4,M=(T,E,b)=>new Q(T*Math.cos(v)-b*Math.sin(v),E,T*Math.sin(v)+b*Math.cos(v));for(let T of[-1,1]){let E=(b,A,S)=>M(b*T,A,S+(e?xt-156:0));for(let b=0;b<4;b++){let A=54+b*26,S=45+24*Math.sin(b*1.1);u.box(E(A,-4,184),E(A-15,S,167),4.8,6,ha),h.box(E(A,.1,180),E(A-15,S,163),.66,.44,_%2?vI:"#b386ff");for(let C=0;C<3;C++)h.box(E(A-16,S-C*1.23,163),E(A-14,S-C*1.23,163),.3,.52,fa)}}for(let T=0;T<90;T++){let A=function(D,O,G){return new Q(O*Math.cos(D),G,O*Math.sin(D))},E=T*Ft/90,b=E+Ft/90,S=86+_*12,C=76+7*_,P=e===2?"#ff9c4a":e===1?"#75edeb":"#74bfff";g.box(A(E,S,C),A(b,S,C),5.4,2.4,ha),p.box(A(E,S,C-1.27),A(b,S,C-1.27),1.85,.52,_%2?P:fa),T%5!==0&&p.box(A(E,S+2.76,C),A(b,S+2.76,C),.25,1.1,P),T%5===0&&_<3&&(g.box(A(E,S,C),A(E,S+12,C+7),3.2,1.1,wu),p.box(A(E,S,C-.72),A(E,S+12,C+6.28),.66,.32,fa))}}return g.build(x,`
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
    gl_FragColor=vec4(mist(vCol*(1.02+.46*pulse)),1.);`).layers.enable(Bl),u.build(t,mg+"gl_FragColor=vec4(mist(vCol),1.);"),h.build(t,mg+"gl_FragColor=vec4(mist(vCol*1.23),1.);"),{rt:i,res:r,active:o,fast:s,roof:f,crown:x,cutY:og,arena:!0,height:0}}function $M(){let t=new Q,e=new Q,n,i,r,s;function o(a){let l=a.focus||a.me,c=a.time-i,u=n!==l||c<0||c>.25||l.bornAt===a.stepN&&c>0;s=u?l.speed:rr(s,l.speed,9,c);let h=$(a.classic?(s-33)/9:(s-45)/12,0,1),d=h*h*(3-2*h);if(u)t.copy(l.f),e.copy(l.u),r=d;else if(c>0){let f=$((l.speed-36)/21,0,1),m=$((1-t.dot(l.f))*14,0,1);t.lerp(l.f,1-Math.exp(-c*(12+6*f+12*m))).normalize();let x=t.dot(l.f);x<Math.cos(.28)&&(t.addScaledVector(l.f,-x).setLength(Math.sin(.28)),t.addScaledVector(l.f,Math.cos(.28)).normalize()),e.lerp(l.u,1-Math.exp(-c*(7+4*f))).normalize(),r=rr(r,d,6,c)}return n=l,i=a.time,r}return{forward:t,up:e,track:o,get speed(){return s}}}function QM(t,e){let n=(I=!0)=>new Fi(1,1,{depthBuffer:I}),i=new To,r=new Ga(-1,1,1,-1,0,1),s=n(),o=n(),a=n(!1),l=n(!1),c=n(!1),u=n(!1),h=n();s.depthTexture=new Eo(1,1,Ar);let d={background:{value:null},zMap:{value:null},pixel:{value:new Ke},refractGlass:{value:0},fineRays:{value:!1},projection:{value:new Zt}},f=new ln(new Si(2,2));f.frustumCulled=!1,i.add(f);let m=I=>new vn({vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",depthTest:!1,depthWrite:!1,uniforms:{src:{value:s.texture},glow:{value:a.texture},halo:{value:u.texture},arena:{value:0},delta:{value:new Ke},boost:{value:0},hit:{value:0}},fragmentShader:"varying vec2 v;uniform sampler2D src,glow,halo;uniform vec2 delta;uniform float boost,hit,arena; void main(){"+I+"}"}),x=new vn({uniforms:d,depthFunc:Wa,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
      varying vec2 v;
      uniform sampler2D background;
      uniform highp sampler2D zMap;
      void main(){
        gl_FragColor=texture2D(background,v);
        gl_FragDepth=texture2D(zMap,v).x;
      }`}),g=new ln(f.geometry,x);g.layers.set(4),g.renderOrder=-100,g.frustumCulled=!1,e.add(g);let p=m(`
 vec3 c=vec3(0.);
 for(int i=0;i<4;i++){vec2 p=v+(vec2(float(i/2),float(i%2))-.5)*delta*1.6;
 vec3 k=texture2D(src,p).rgb;c+=k*smoothstep(.72-.22*arena,1.,max(max(k.x,k.y),k.z))*.25;}
 gl_FragColor=vec4(c,1.);`),y=m(`
 vec2 a=delta*1.42857,b=delta*3.33333;
 vec3 c=texture2D(src,v).rgb*.2;
 c+=(texture2D(src,v+a).rgb+texture2D(src,v-a).rgb)*.28;
 c+=(texture2D(src,v+b).rgb+texture2D(src,v-b).rgb)*.12;
 gl_FragColor=vec4(c,1.);`),_=m(`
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
 gl_FragColor=vec4(c,1.);`);function v(I,R,V,B,J){f.material=I,I.uniforms.src.value=V.texture,I.uniforms.delta.value.set(B,J),t.setRenderTarget(R),t.render(i,r)}let M=!1;function T(I,R,V,B,J){(t.domElement.width!==I||t.domElement.height!==R)&&t.setSize(I,R,!1),M=B,d.fineRays.value=V>0;let te=Math.min(2,V);s.samples!==V&&s.dispose(),o.samples!==te&&o.dispose(),s.samples=V,o.samples=te,s.setSize(I,R),o.setSize(I,R),d.pixel.value.set(1/I,1/R),h.setSize(Math.ceil(I*J),Math.ceil(R*J)),a.setSize(Math.ceil(I/3),Math.ceil(R/3)),l.setSize(a.width,a.height),c.setSize(Math.ceil(I/9),Math.ceil(R/9)),u.setSize(c.width,c.height)}let E=new En,b=new Y,A=new Y;function S(I,R){let{width:V,height:B}=h;E.updateMatrixWorld();let J=E.matrixWorld.elements,te=E.projectionMatrix.elements,se=0;if(I.arena&&R.position.y>I.height+1&&!E.view?.enabled&&J[5]>.2){let Te=.5+.5*(J[9]-Math.abs(J[1]/te[0]))*te[5]/J[5];se=Math.max(0,Math.floor((Math.min(1,Te)-.019)*B)-2)}h.scissorTest=se>0,h.scissor.set(0,se,V,B-se)}let C=new Ao,P=new Pt,D=new Kn;function O(I,R){I.updateMatrixWorld(),C.setFromProjectionMatrix(P.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse));for(let{trail:V}of R)for(let B=V.length-1;B>0;B-=6){let J=V[B],te=V[Math.max(0,B-6)],se=Math.max(0,J.d-te.d)+4.5;if(!(I.position.distanceToSquared(J)>(58+se)**2)&&(D.set(J,se),C.intersectsSphere(D)))return!0}return!1}function G(I,R,V,B,J,te){R&&(E.copy(I),E.layers.set(2),R.fast?.value?R.height>=0&&E.layers.enable(Bl):(E.layers.enable(0),E.layers.enable(3)),E.view&&(E.view.offsetY*=-1),E.updateProjectionMatrix(),E.position.y=(R.height||0)*2-E.position.y,E.up.set(-I.up.x,I.up.y,-I.up.z),I.getWorldDirection(b),b.y*=-1,E.lookAt(A.copy(E.position).add(b)),S(R,I),R.rt.value=null,R.arena?R.cutY.value=R.height+.015:R.obj.visible=!1,t.setRenderTarget(h),t.render(e,E),R.arena?R.cutY.value=-2e3:R.obj.visible=!0,R.rt.value=h.texture,R.res.value.set(s.width,s.height)),t.setRenderTarget(s);let se=I.layers.mask,Te=M&&J&&te&&I.position.y<120&&O(I,te);Te&&I.layers.set(0);try{if(t.render(e,I),Te){d.background.value=s.texture,d.zMap.value=s.depthTexture,t.setRenderTarget(o);let q=I.projectionMatrix.elements;d.projection.value.set(q[0],q[5],q[10],q[14]),d.refractGlass.value=1,I.layers.mask=se,I.layers.disable(0),I.layers.enable(4),t.render(e,I)}}finally{I.layers.mask=se,d.refractGlass.value=0,d.background.value=d.zMap.value=null}let pe=Te?o:s;p.uniforms.arena.value=_.uniforms.arena.value=+J,v(p,a,pe,1/s.width,1/s.height),v(y,l,a,1.48/a.width,0),v(y,a,l,0,1.48/a.height),J&&(v(y,c,a,2.3/c.width,0),v(y,u,c,0,1.25/c.height)),_.uniforms.boost.value=V,_.uniforms.hit.value=B;let ee=!s.samples;v(_,null,pe,ee?1/s.width:0,ee?1/s.height:0)}function L(I){let R=t.getRenderTarget();try{t.setRenderTarget(s),t.compile(e,I),M&&t.initRenderTarget(o)}finally{t.setRenderTarget(R)}}return{resize:T,draw:G,optics:d,prepare:L}}function tw(t,e,n){return n!==1||e>=3/120?9:Math.min(12,Math.max(9,t*1e3-5))}function ew(){return{p:new Q,f:new Q,u:new Q,r:new Q}}function nw(){let t=[],e=new Q,n=new Q,i=new Q,r=new Q,s,o,a,l=1;function c(m,x){var g;s=m,o=m.stepN,a=m.focus,e.copy(x.forward),n.copy(x.up);for(let p of m.bikes){if(!p.alive)continue;let y=t[g=p.i]??(t[g]={...ew(),display:ew()});y.bike=p,y.bornAt=p.bornAt,y.p.copy(p.p),y.f.copy(p.f),y.u.copy(p.u),y.lean=p.lean,y.roll=p.roll,y.turn=p.turn}}function u(m,x,g){let p=s===m&&o+1===m.stepN&&a===m.focus&&m.focus.alive&&m.focus.bornAt!==m.stepN&&!m.over&&g>=0&&g<1;return l=p?g:1,p?(i.lerpVectors(e,x.forward,g).normalize(),r.lerpVectors(n,x.up,g).normalize(),d):x}function h(m){if(l===1||!m.alive)return m;let x=t[m.i];if(x?.bike!==m||x.bornAt!==m.bornAt||x.p.distanceToSquared(m.p)>4)return m;let g=x.display;return g.p.lerpVectors(x.p,m.p,l),g.f.lerpVectors(x.f,m.f,l).normalize(),g.u.lerpVectors(x.u,m.u,l).normalize(),g.r.crossVectors(g.f,g.u).normalize(),g.lean=x.lean+(m.lean-x.lean)*l,g.roll=x.roll+(m.roll-x.roll)*l,g.turn=x.turn+(m.turn-x.turn)*l,g}let d={forward:i,up:r};function f(){s=a=null,l=1,t.length=0}return{beforeStep:c,frame:u,sample:h,reset:f}}function MI(t){let e=new Nt,n=new an(new Float32Array(144),3),i=[],r=[];for(let l=0;l<24;l++){i.push(l/23,0,l/23,1);let c=l*2;l&&r.push(c-2,c-1,c,c,c-1,c+1)}e.setAttribute("position",n.setUsage(Po)),e.setAttribute("uv",new Tt(i,2)),e.setIndex(r);let s=dn(`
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
    }`,{side:Ut,transparent:!0,depthWrite:!1,blending:zn,forceSinglePass:!0},{intensity:{value:0},streak:{value:0},accent:{value:Xn("#ffffff")},ink:{value:new Ze}}),o=Jt(t,e,s);o.frustumCulled=!1;let a=new Q;return(l,c,u,h)=>{if(o.visible=l.speed>6&&l.alive,!o.visible)return;s.uniforms.intensity.value=c,s.uniforms.streak.value=u?.tier??0,u&&s.uniforms.accent.value.set(u.color).convertLinearToSRGB(),s.uniforms.ink.value.copy(Br(l));let d=Math.cos(h.lean),f=Math.sin(h.lean);for(let m=0;m<24;m++){let x=m/23,g=x*(4.75+c*2.35);for(let p=0;p<2;p++){let y=(p*2-1)*(.49+.19*x+c*.19);a.copy(h.p).addScaledVector(h.r,y*d+1.49*f-h.turn*g*g*.016).addScaledVector(h.u,1.49*d-y*f-.11*g).addScaledVector(h.f,-1.84-g),n.setXYZ(m*2+p,a.x,a.y,a.z)}}n.needsUpdate=!0}}function iw(t){let e=new zh({canvas:t,antialias:!1,powerPreference:"high-performance",alpha:!1}),n=new To,i=new En(54,1,.082,2300),r=QM(e,n);n.matrixWorldAutoUpdate=!1;function s(){let X=new xn;return n.add(X),X}let o=s(),a=s(),l=s(),c=zM(n),u,h,d;function f(){h||(u=UM(o),h=ug(o,0),DM(o),o.updateMatrixWorld(!0))}let m=new xn;l.add(m);let x=WM(m);m.traverse(X=>X.layers.set(1)),i.layers.enable(1),i.layers.enable(2),i.layers.enable(3);let g=new xn,p=new xn;a.add(g,p);function y(){d||(d=BM(p),p.updateMatrixWorld(!0))}let _,v=new Map;function M(X){if(!X)return _||(NM(g),HM(g),_=xg(g),g.updateMatrixWorld(!0)),_;if(y(),!v.has(X)){let Ee=new xn;p.add(Ee),v.set(X,{group:Ee,levels:xg(Ee,X)}),Ee.updateMatrixWorld(!0)}for(let[Ee,Ge]of v)Ge.group.visible=Ee===X;return v.get(X).levels}let T=MI(l),E=di.map((X,Ee)=>({...ug(l,Ee,4),trail:pg(l,Ee,r.optics)})),b=[],A={trail:[]};n.onBeforeRender=(X,Ee,Ge)=>{if(!l.visible||!Ge.layers.isEnabled(0))return;let U=e.getRenderTarget().height*Ge.projectionMatrix.elements[5],k=Ge!==i,j=q||pe===2;for(let{group:oe,body:ce}of E)if(oe.visible){let ie=U/Math.max(1,Ge.position.distanceTo(oe.position)),we=k?ie>260?1:ie>90?0:4:j?ie>215?3:ie>147?2:ie>80?1:ie>30?0:4:ie>245?2:ie>126?1:ie>56?0:4;ce.userData.lod(we)}};let S=new xn;l.add(S);let C=XM(S);S.traverse(X=>X.layers.set(3));let P=C.burst;n.updateMatrixWorld(!0);let D=new Q,O=0,G,L=$M(),I=nw(),{track:R}=L,V=new Pt,B=new Q,J=0,te=0,se=0,Te=1,pe=0,ee=matchMedia("(pointer: coarse)"),q=!1,de=!1,re=-1/0,ue=new Ze,_e=0,De=1,N;function Oe(){re=-1/0;let X=Math.max(1,innerWidth),Ee=Math.max(1,innerHeight);N=K_({width:X,height:Ee,dpr:devicePixelRatio,mobile:ee.matches,grade:pe,quality:Te,film:q,exporting:de});let{w:Ge,h:pt,samples:U,optics:k,mirror:j}=N;r.resize(Ge,pt,U,k,j),i.aspect=q?Ge/pt:X/Ee,i.updateProjectionMatrix()}Oe(),addEventListener("resize",Oe);function Ue(X,Ee,Ge,pt,U,k=1){if(X||f(),!X&&!q){let we=h.body.material.uniforms.livery.value;if(pt>=re&&pt-re<1/30-.001&&ue.equals(we))return i;ue.copy(we),re=pt}else re=-1/0;let j=!X,oe=!j,ce=X&&M(X.district),ie=q&&!!U||!!(U&&X?.program?.cutaway);if(ag.value=ie&&X?X.focus.y+6.5:2e3,ce?.roof&&(ce.roof.visible=!((X.overview||ie)&&X.focus.y<-2)),ce&&(ce.crown.visible=!ie&&!X.overview),g.visible=!X?.district,p.visible=!!X?.district,o.visible=j,a.visible=!j&&oe,l.visible=!j,lg.value=pt,rg.value=oe?1:0,sg.value=X?.district||0,j){let we=se+Math.sin(pt*.23)*.091;h.group.rotation.y=we;let ne=i.aspect<=7/6;i.fov=ne?44:32;let Re=Math.max(.18,De-_e),Pe=ne?Math.max(6,5.24/i.aspect,3.2/Re):Math.max(5.85,11.27/i.aspect,4.55/Re);i.position.set(-.83*Pe,1.83+.146*Math.sin(pt*.36),.558*Pe),i.up.set(0,1,0),i.lookAt(0,1.07,0),i.setViewOffset(innerWidth,innerHeight,ne?innerWidth*.033:-innerWidth*.146,innerHeight*(.5-(_e+De)/2+(ne?0:.022)),innerWidth,innerHeight),Vd.value.set(0,0,0),J=0,Hd.value=0}else{i.clearViewOffset();let we=!X.overview&&Ge===3,ne=X.focus||X.me;Hd.value=+ne.braking,J=R(X);let{forward:Re,up:Pe}=I.frame(X,L,k),me=I.sample(ne);Vd.value.copy(me.p),T(ne,J,ne===X.me&&!X.archived&&!X.classic?yu(ne,X.time):null,me),ne.alive||(ne.impact=Math.max(0,ne.impact-Ee*1.6)),te=Math.max(te-Ee*3,ne.impact*.63,0),E.forEach(({group:H,body:fe,shadow:ye,trail:ze,lights:xe},he)=>{let ve=X.bikes[he];if(!ve){H.visible=!1;let ut=X.remnants?.[he-X.bikes.length];ze(ut??A,ne,ut&&Br(ut),X.overview);return}let tt=Br(ve);he&&fe.material.uniforms.livery.value.copy(tt),ve.fall&&(ve.fall.elapsed=(ve.fall.elapsed||0)+Ee);let Ct=!!ve.fall&&ve.fall.elapsed<.68;if(H.visible=(ve.alive||Ct)&&!(we&&ne===ve&&!X.intro)&&ve.p.distanceToSquared(ne.p)<(X.district?805:380)**2,H.visible){let ut=ve===ne?me:I.sample(ve);H.position.copy(ut.p),H.quaternion.setFromRotationMatrix(V.makeBasis(ut.r,ut.u,B.copy(ut.f).negate())),fe.material.uniforms.distanceRolled.value=ut.roll;let{spill:Pi,source:zi}=fe.material.uniforms;if(ve.shine?.owner){let ci=ve.shine.owner.i;zi.value.copy(ve.shine.at),Pi.value.copy(Br(X.bikes[ci])).multiplyScalar(1.13-ve.shine.d*.25)}else Pi.value.setRGB(0,0,0);if(fe.position.y=.095*(1-Math.cos(ut.lean))-(ve.landing||0)*.05,fe.rotation.z=-ut.lean-(ve.sway||0),fe.rotation.y=0,he&&(fe.material.uniforms.brake.value=+!!ve.braking),fe.rotation.x=$(ve.vh*.016,-.19,.22),ye.position.y=.045-ve.h,ye.visible=!ve.air&&!ve.bank,Ct){let ci=ve.fall.elapsed,yr=$(ci/.28,0,1),Xl=yr*1.52+.21*Math.sin(19*ci)*Math.exp(-ci*3);H.position.addScaledVector(ve.f,Math.min(ve.speed,37)*(1-Math.exp(-4.2*ci))*.16),fe.position.y=.48*yr+Math.abs(Math.sin(ci*18))*.17,fe.rotation.z=-ve.fall.side*Xl,fe.rotation.y=ve.fall.side*ci*1.48,fe.rotation.x=.1*Math.sin(ci*13)}for(let ci of xe)ci.scale.set(ve.braking?3:1.6,ve.boost?1.35:.69,1)}ze(ve,ne,tt,X.overview)});let Ce=E.length-X.bikes.length;for(let H=0;H<Math.max(b.length,(X.remnants?.length??0)-Ce);H++){let fe=X.remnants?.[Ce+H];(b[H]??(b[H]=pg(l,1,r.optics)))(fe??A,ne,fe&&Br(fe),X.overview)}p.visible&&d(X),C.draw(Ee);let Ye=$(L.speed/(X.classic?35:53),0,1),Be=we?-.68:Ge===2?11.2:Ge?5.15:7.32+Ye*.54,be=we?1.68:Ge===2?9.5:Ge?2.08:4.25,lt=me.f;if(i.position.copy(me.p).addScaledVector(Re,-Be).addScaledVector(Pe,be),oe){X.district||(i.position.x=$(i.position.x,-155.7,155.7),i.position.z=$(i.position.z,-155.7,155.7));let H=ne.air?nn(ne,ne.x,ne.z,ne.y+.02):ne.deck;ce.height=H.height(ne.x,ne.z),ce.fast.value=+N.fast,ce.active.value=H.axis||ne.bank||X.intro>.01||!N.reflect?-100:ce.height;for(let fe of X.district?X.layout.nearby(i.position.x,i.position.z):pi){if(!fe.contains(i.position.x,i.position.z))continue;let ye=fe.height(i.position.x,i.position.z);ye>ne.y+2.6&&ye<i.position.y+1.6&&fe!==ne.deck&&(i.position.y=Math.max(ne.y+1.5,ye-1.6))}i.position.y-=.32*ne.landing;for(let fe=1;fe<=16;fe++){let ye=fe/16,ze=ne.x+(i.position.x-ne.x)*ye,xe=ne.z+(i.position.z-ne.z)*ye,he=!1;for(let ve of X.district?X.layout.nearby(ze,xe):pi){if(ve===ne.deck&&!ne.air||!ve.contains(ze,xe))continue;let tt=ve.height(ze,xe);if(!(tt<=ne.y+1.6)&&tt<ne.y+1.4+(i.position.y-ne.y-1.4)*ye+1.05){let Ct=Math.max(.12,(fe-1)/16);i.position.x=ne.x+Ct*(i.position.x-ne.x),i.position.z=ne.z+Ct*(i.position.z-ne.z),i.position.y=Math.max(ne.y+1.55,Math.min(i.position.y,tt-1.24)),he=!0;break}}if(he)break}}if(ne.bank||ne.air&&ne.releaseTilt){let H=new Q(me.u.x,0,me.u.z);i.position.addScaledVector(H,we?.25:Ge===2?0:Ge?-.1:-.55),i.position.y+=H.length()*(we?.18:Ge?1.38:1.75)}if(i.position.y+=(Math.random()-.5)*.1*te,oe&&X.district){let H=X.layout?.base??0;ne.y>=H&&(i.position.y=Math.max(H+.85,i.position.y)),Nh(i.position,nl(i.position.y)+.65)}if(i.up.copy(Pe).lerp(new Q(0,1,0),ne.bank?.54:.55).addScaledVector(me.r,me.lean*(we?.14:.073)+(ne.sway||0)*.24).normalize(),B.copy(me.p).addScaledVector(Re,2).addScaledVector(lt,4).addScaledVector(Pe,.36),Ge===2&&B.addScaledVector(Re,3.8*$(i.aspect,.55,1)*Pe.y*Pe.y),we&&B.copy(i.position).addScaledVector(lt,25).addScaledVector(me.r,me.turn*2.7).addScaledVector(Pe,-1.34),ne.bank){let H=ne.bank,fe=we?25:12,ye=vt(H.s+H.dir*fe),ze=(1-H.dx*ye.dx-H.dz*ye.dz)*qt;B.addScaledVector(new Q(H.dx,0,H.dz),ze)}if(i.lookAt(B),oe&&X.intro>0){let H=X.intro*X.intro*(3-2*X.intro);i.position.lerp(X.district?new Q(330,300,420):new Q(116,102,171),H),i.up.lerp(new Q(0,1,0),H),B.lerp(new Q(0,12,0),H),i.lookAt(B)}i.fov=(we?73:Ge===2?63:Ge?61:56)+Ye*9+J*7+(i.aspect<1?9:0)}if(X?.overview){let we=X.focus,ne=we.x,Re=we.x,Pe=we.z,me=we.z;for(let be of X.bikes)!be.alive||be.p.distanceToSquared(we.p)>400*400||(ne=Math.min(ne,be.x),Re=Math.max(Re,be.x),Pe=Math.min(Pe,be.z),me=Math.max(me,be.z));let Ce=new Q((ne+Re)/2,Math.max(0,we.y*.4),(Pe+me)/2),Ye=$(Math.max((Re-ne+46)/i.aspect,me-Pe+44)*.98,59,Math.min(1540,620/Math.min(1,i.aspect))),Be=O&&G===we?1-Math.exp(-Ee*4.8):1;G=we,D.lerp(Ce,Be),O+=(Ye-O)*Be,X.eyeHeight=O,i.position.copy(D),i.position.y+=O,i.position.z+=O*.41,i.up.set(0,1,0),i.lookAt(D),i.fov=65,ce.active.value=-100}else O=0;return X&&x(X,N.h),U&&U(i),i.updateProjectionMatrix(),c.position.copy(i.position),c.updateMatrixWorld(),j?h.group.updateMatrixWorld():l.updateMatrixWorld(),r.draw(i,j?u:ce.active.value>-90?ce:null,X?.overview?0:J,X?.focus.impact||0,oe,X?.overview?null:X?.remnants?.length?X.bikes.concat(X.remnants):X?.bikes),i}let ke=new Set,Ae=!1;function*at(X){if(!X||ke.has(X))return;if(d||(y(),yield),M(X),yield,!Ae){r.prepare(i),yield;for(let Ge of[0,1,2])E[0].body.userData.lod(Ge),yield;Ae=!0}v.get(X).group.traverse(Ge=>{let pt=Ge.material?.uniforms?.signs?.value;pt&&e.initTexture(pt)}),ke.add(X)}return{render:Ue,prepare:at,beforeStep(X){I.beforeStep(X,L)},frameGarage(X,Ee){(_e!==X||De!==Ee)&&(re=-1/0),_e=X,De=Ee},film(X,Ee=!1){q=X,de=Ee,Oe()},track:R,explode:P,reset(){O=0,G=null,I.reset(),C.reset(),te=J=0},orbit(X){re=-1/0,se+=X},grade(X){pe=X,Te=1,Oe()},quality(X){pe||Te===X||(Te=X,Oe())}}}var ge=t=>document.getElementById(t),$e=(t,e)=>{let n=ge(t);n.textContent!==String(e)&&(n.textContent=e)},ao=(t,e)=>{let n=ge(t);n.hidden!==e&&(n.hidden=e)},rw=(t,e)=>{let n=ge(t);n.disabled!==e&&(n.disabled=e)};ge("bootStatus")||Ug();var vi;try{vi=iw(ge("world"))}catch(t){throw $e("loading",w("\u8BF7\u4F7F\u7528\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\u5E76\u5F00\u542F\u786C\u4EF6\u52A0\u901F","Enable hardware acceleration in a WebGL 2 browser.")),t}var rt="home",F=null,ma=2,co=!1,lo=0,pa=0,li=0,Su=0,dw="",bu="",Cu="",Ru=0,da=[],pw=eM(ge("map"),()=>{F&&!vr.visible()&&pw(F,Et||!F.me.alive,Ki[li])}),Ki=["#ff521e","#70ffbc","#ffca32","#efeaff"],wI=w("\u5149\u5899\u6301\u7EED 7 \u79D2\uFF0C\u53CB\u519B\u4E5F\u4F1A\u53D7\u4F24\u3002\u9EC4\u7EFF\u8272\u5761\u9053\u8FDE\u901A\u4E09\u5C42\uFF0C\u5728\u8FB9\u6CBF\u6216\u6D1E\u53E3\u817E\u8DC3\u53EF\u98DE\u964D\u622A\u51FB\u3002\u6253\u5F00\u5730\u56FE\uFF08Z\uFF09\u6216\u4FEF\u89C6\uFF08X\uFF09\u81EA\u52A8\u9A7E\u9A76\uFF0C\u5173\u95ED\u5373\u63A5\u7BA1\u3002","Light walls last 7 seconds and can hit teammates. Use green ramps to change levels or jump near an edge to dive. Map (Z) and overhead view (X) engage autopilot until you close them."),mw=matchMedia("(pointer: coarse) and (hover: none)"),gw=matchMedia("(any-pointer: fine)"),Tu=()=>document.documentElement.dataset.input==="touch";function jd(t){let e=document.documentElement,n=t?"touch":"keyboard";e.dataset.input!==n&&(e.dataset.input&&ku(),e.dataset.input=n)}function xw(){jd(mw.matches&&!gw.matches)}xw();var SI=new ResizeObserver(()=>{if(ge("home").hidden)return;let{top:t,bottom:e}=ge("garage").getBoundingClientRect();vi.frameGarage(t/innerHeight,e/innerHeight)});for(let t of["home","garage"])SI.observe(ge(t));!document.documentElement.requestFullscreen&&!document.documentElement.webkitRequestFullscreen&&(ge("full").hidden=!0);function uo(t){let e=Math.floor(t*100+1e-7),n=i=>String(i).padStart(2,"0");return n(Math.floor(e/6e3))+":"+n(Math.floor(e/100)%60)+"."+n(e%100)}function fo(){j0(),Id(co)}var TI=M_(ge("airHUD")),vr=pM(uo,()=>Wl(!1),bg),ga=W_(vi,uo,()=>co),vw=Cy();function AI(){if(rt!=="result"||!ki?.audit)return;let{audit:t,reel:e}=ki,n={restore:(i,r)=>(r.alternate??e).restore(i)};vw.open(F,t,e,(i,r)=>ga.open(F,n,i,Ki[li],null,r))}var Es=[];function yw(){if(rt!=="home")return;fo();let t=Ul[St],e=n=>ng(t,n);ga.open(e(),{restore:e},t.clips,Ki[li],()=>xr(t,!0))}function _w(){Pu()&&Es.length&&(fo(),ga.open(F,ki.reel,Es,Ki[li]))}var ki,Fn=!1;function Mg(){Gr||rt!=="ride"||F.crashView||vr.visible()||(!Et&&F.me.alive&&(F.overview=!1),Wl(!0),$d.suspend(),vr.open(F,ki,!0,Ki[li]))}var Iu=Fg(document.querySelectorAll("[data-key]"),()=>["start","ride"].includes(rt)&&!Et&&(F.me.alive||F.continuous)&&!F.mapPilot,()=>rt==="ride"&&!F.classic,ge("steer")),ku=Iu.clear;function Wl(t){ku(),fM(F,Et,t),ge("hud").classList.toggle("piloting",!!F.mapPilot),ge("pilot").hidden=!F.mapPilot,$e("pilot",Mu(F)),$e("scope",F.overview?F.mapPilot?w("\u63A5\u7BA1\u9A7E\u9A76","Take over"):w("\u8FD4\u56DE\u9A91\u884C","Ride view"):w("\u6218\u672F\u4FEF\u89C6","Overhead")),ge("scope").setAttribute("aria-pressed",String(!!F.overview))}function Pu(){return rt==="result"||rt==="pause"&&F.continuous&&F.stepN>0}function Mw(){Pu()&&vr.open(F,ki,!1,Ki[li])}function ww(){rt!=="ride"||F.crashView||!Et&&F.me.alive||(F.directed=!1,lM(F))}var Hl=1,Gr=!1;function wg(){return Hl||F.program.at()[2]}function Sw(){if(rt!=="ride"||F.crashView||!Et&&F.me.alive)return;let t=F.replay?[0,1,2,4,.5,.25]:[1,2,4,.5];Hl=t[(t.indexOf(Hl)+1)%t.length]}function Zd(){if(!F.directed)return;let t=F.bikes[F.program.at()[1]];t.alive&&(F.focus=t),F.program.update()}function Tw(){!F?.replay||rt!=="ride"||(F.overview&&ep(),F.directed=!F.directed,F.directed&&(ma=2),Zd())}function Aw(){Gr||!F?.replay||rt!=="ride"||(Gl(Hr.seed,!0),ho("ride"),F.intro=0,Vr=0,$e("count",w("\u5B9A\u4F4D\u4E2D","Seeking")))}var St=0,Au=0,Et=!1,Hr=!1,qd=-1,sw=new Set,ow=0;function Eg(t){let e=++ow,n=vi.prepare?.(t),i=()=>{window.requestIdleCallback?requestIdleCallback(r,{timeout:160}):setTimeout(r,55)};function r(){if(e!==ow||document.hidden||!t||rt!=="home"&&!(rt==="start"&&F.district===t&&lo>.65))return;if(n&&!n.next().done)return i();if(sw.has(St)||F?.replay)return;sw.add(St);let s=ys(!0,void 0,1,St,t);s.step(1/120,null),s.step(1/120,null)}i()}var Wr=rM(uo,Eg);function ji(t){St=t,Cw()}function Ew(){Au=(Au+1)%3,$d.reset(),vi.grade(Au),ge("gradeValue").textContent=[w("\u81EA\u52A8","Auto"),w("\u6D41\u7545","Fast"),w("\u7CBE\u7EC6","High")][Au]}function xr(t=!1,e=!1,n,i){Fn=e,t===!0&&ji(1),Hr=t,Et=!0,Gl(n,!1,i)}function EI(t){ji(t.mode),xr(!1,!0,t.seed,t)}function bg(){if(Et||rt!=="ride")return;let t=dy(F);t&&(Cu=t+" \xB7 "+{cover:w("\u9644\u8FD1\u961F\u53CB\u62E9\u673A\u63A9\u62A4","Nearby riders can assist"),guide:w("\u9752\u6807\u662F\u76EE\u6807","Cyan marks the rival"),ignore:w("\u961F\u53CB\u72EC\u7ACB\u884C\u52A8","Squad riding independently")}[F.squadMode],Ru=F.time+1.5,Or("pass"))}function bw(){Fn||!["ride","start","pause"].includes(rt)||!Et||!F||!F.me.alive||(Et=!1,Hl=1,F.focus=F.me,F.overview=!1,Wl(!1),ge("hud").classList.remove("observing"),ge("broadcastBar").hidden=!0,F.me.squad.runner===F.me&&(F.me.shortcut=null,F.me.squad.runner=null),Hr=!1,F.assisted=!0,ge("watching").hidden=!0,ge("order").hidden=St!==0||F.allies<2||rt!=="ride")}function Cw(){Wr.selectMode(St),$e("watchMode",or[St]),$e("reelTitle",or[St]+" \xB7 "+Xr(Ul[St].clips[0].title)),$e("reelSeed","#"+Ul[St].seed);for(let[t,e]of[...ge("formats").children].entries())e.setAttribute("aria-pressed",String(t===St));$e("info",[w("\u4E0E\u4F60\u7684\u961F\u53CB\u901A\u8FC7\u6218\u672F\u914D\u5408\u6218\u80DC\u6240\u6709\u654C\u4EBA","Use team tactics to defeat every rival"),w("\u4E00\u5BF9\u56DB\u3000\xB7\u3000\u51B2\u51FA\u56DB\u9762\u5408\u56F4","1 vs 4  \xB7  Escape the encirclement"),w("12 \u4EBA\u6DF7\u6218\u3000\xB7\u30003 \u79D2\u81EA\u52A8\u590D\u6D3B","12 riders  \xB7  Respawn in 3s")][St])}Ki.forEach((t,e)=>{let n=document.createElement("button");n.className="swatch",n.style.setProperty("--ink",t),n.title=[w("\u7194\u6A59","Molten orange"),w("\u8584\u8377","Mint"),w("\u7425\u73C0","Amber"),w("\u51B0\u767D","Ice white")][e],n.setAttribute("aria-label",n.title),n.setAttribute("aria-pressed",String(e===li)),n.onclick=()=>{li=e,As.value.copy(Xn(t)),document.querySelectorAll(".swatch").forEach((i,r)=>i.setAttribute("aria-pressed",String(r===e))),Or("ui")},ge("paints").append(n)});function ho(t){vr.close(),ku(),rt=t,ge("layer").dataset.screen=t,ge("layer").firstElementChild.scrollTop=0,ge("copy").scrollTop=0,ge("home").hidden=!["home","guide"].includes(t),ge("home").inert=t==="guide",ge("tools").hidden=t!=="home",ge("hud").hidden=!["start","ride","end"].includes(t),ge("layer").hidden=!["guide","pause","result"].includes(t),t!=="ride"&&ws(null)}function vg(t,e,n){Gr||(Fn&&(e==="crash"?t=n.name+w("\u3000\u51FA\u5C40"," is out"):n||(t="")),(!n||!n.i||e==="crash")&&Or(e),n&&["crash","bump","graze","hit","ceiling"].includes(e)&&vi.explode(n,e==="crash"?140:e==="graze"?21:43),e==="crash"?n.i===0?(bu=t,da.push({text:t,at:F.time})):da.push({text:t,at:F.time}):t&&(Cu=t,Ru=F.time+.82))}function bI(t){if(Et||F.mapPilot||rt!=="ride")return;let e=ge("moment");$e("momentText",Xr(Il[t])),e.dataset.kind=t,e.hidden=!1,e.getAnimations().forEach(i=>i.cancel());let n=matchMedia("(prefers-reduced-motion: reduce)").matches;e.animate([{opacity:0,translate:n?"none":"0 9px"},{opacity:1,translate:"none",offset:.11},{opacity:1,offset:.77},{opacity:0}],{duration:1550,easing:"ease-out"}),Or("moment")}function Cg(){return F.example?F.example.label:F.replay?w("\u7CBE\u9009\u56DE\u653E","Replay"):F.originalHunters?w("\u65E7\u7248\u8FFD\u51FB","Original hunters"):w("\u7EAF\u89C2\u6218","Spectator")}function Gl(t,e=!1,n){Fn&&!n&&F?.example&&(n=F.example),n?.input&&(t=n.seed),Gr=e,fo();let i=Hr===!0,r=!!Hr&&!i;Hl=r?0:1,F=i?md(!0,vg,598945,1):r?ng(Hr,vg):ys(!0,vg,t??1+Math.floor(Math.random()*9999999),St,n?.arena??Wr.district,!1,n?n.difficulty??null:Wr.difficulty),F.classic=i,F.example=n?.input?n:null,F.broadcast=Fn&&!F.example,r&&(F.program=_M(F,Hr),F.directed=!0,Zd(),$e("jumpClip",Hr===tg?w("\u770B\u5939\u51FB","Jump to pincer"):w("\u8DF3\u5230\u7CBE\u5F69\u65F6\u523B","Skip to highlight"))),ge("autoCam").hidden=ge("jumpClip").hidden=!r,Fn&&(F.me.name=F.example?"RIDER":"APEX"),n?.target!=null&&(F.originalPilot=n.originalPilot,F.originalHunters=n.mode===1,F.watchTarget=F.bikes[n.target],F.focus=F.watchTarget),Es=[],ge("moment").hidden=!0,ki=aM(F,bI),ge("hud").classList.toggle("observing",Et),ge("watching").disabled=Fn,ge("broadcastBar").hidden=!0,ge("sign").hidden=!0,ge("sign").label=null,ge("scope").hidden=!F.district,Wl(!1),F.assisted=Et,qd=-1,Ag=-1,ge("watching").hidden=!Et,ge("order").hidden=St!==0||Et,$e("watching",Fn?Cg()+"\u3000/\u3000"+F.focus.name:(i?w("\u7ECF\u5178\u56DE\u653E 3.0\u3000#","Classic 3.0 #"):w("AI \u89C2\u6218\u3000#","AI match #"))+F.seed+w("\u3000/\u3000T \u63A5\u7BA1"," / T to ride")),$e("total","/ "+F.left),Hr&&(ma=2),vi.reset(),F.intro=1,ge("jumpKey").hidden=ge("jumpTouch").hidden=!1,ge("tier").hidden=ge("ready").hidden=!1,ho("start"),lo=2.95,Eg(F.district),pa=performance.now(),Su=0,bu="",Cu="",Ru=0,da.length=0,$e("posLabel",F.continuous?w("\u5728\u573A","Riding"):w("\u5B58\u6D3B","Alive")),$e("note",""),$e("count","3"),Gr||Or("tick"),Lw()}function Kd(t,e,n,i){$e("tag",t),$e("title",e),ge("copy").innerHTML=n,ge("resume").firstElementChild.textContent=i,ge("resultScores").hidden=!0,ge("again").hidden=rt!=="pause",ge("highlights").hidden=ge("review").hidden=!Pu(),ge("reviewHunt").hidden=rt!=="result"||!ki?.audit,ge("back").hidden=rt==="guide",ge("back").querySelector("small").textContent=rt==="pause"?"B":"ESC"}function Rw(){ho("guide"),Kd(w("\u8F66\u624B\u624B\u518C\u3000/\u30005.0","RIDER MANUAL\u3000/\u30005.0"),w("\u9A7E\u9A76\u6307\u5357","Rider Guide"),bs?`
 <article class="keyboardGuide"><b>\u952E\u76D8\u9A7E\u9A76</b>\u3000A / D \u8F6C\u5411\uFF0CW \u52A0\u901F\uFF0CS \u5239\u8F66\u3002\u6309 Shift \u51B2\u523A\uFF0C\u7A7A\u683C\u817E\u8DC3\uFF0CC \u5207\u6362\u89C6\u89D2\u3002\u677E\u5F00\u6CB9\u95E8\u540E\u81EA\u52A8\u5DE1\u822A\u3002</article>
 <article class="touchGuide"><b>\u624B\u673A\u9A7E\u9A76</b>\u3000\u7528\u4E00\u6839\u62C7\u6307\u5728\u5DE6\u4E0B\u65B9\u6ED1\u6746\u4E0A\u5DE6\u53F3\u6ED1\u52A8\u3002\u8F7B\u63A8\u5FAE\u8C03\uFF0C\u63A8\u5230\u4E24\u7AEF\u6025\u8F6C\uFF0C\u6ED1\u8FC7\u4E2D\u70B9\u5C31\u80FD\u6362\u5411\uFF0C\u677E\u5F00\u56DE\u6B63\u3002\u8D5B\u8F66\u4F1A\u81EA\u52A8\u5DE1\u822A\u3002\u53F3\u624B\u53EF\u540C\u65F6\u52A0\u901F\u3001\u5239\u8F66\u3001\u817E\u8DC3\u6216\u51B2\u523A\u3002\u70B9\u76F8\u673A\u5207\u6362\u89C6\u89D2\u3002</article>
 <article><b>\u8F66\u961F\u6218 \xB7 Q</b>\u3000\u6309 Q \u6216\u70B9\u5F53\u524D\u6A21\u5F0F\u5FAA\u73AF\u5207\u6362\uFF0C\u672C\u5C40\u6301\u7EED\u751F\u6548\u3002\u9ED8\u8BA4\u300C\u63A9\u62A4\u6211\u300D\uFF0C\u961F\u53CB\u9884\u5224\u4F60\u7684\u8DEF\u7EBF\u5E76\u8BA9\u884C\uFF0C\u53D7\u8FFD\u51FB\u65F6\u7531\u4E00\u540D\u5408\u9002\u7684\u961F\u53CB\u5C1D\u8BD5\u89E3\u56F4\u3002\u300C\u6307\u6325\u6211\u300D\u7528\u9752\u8272\u4E09\u89D2\u548C\u96F7\u8FBE\u5149\u5708\u6807\u51FA\u5BF9\u624B\u3002\u7BAD\u5934\u53EA\u6307\u5927\u81F4\u65B9\u5411\u3002\u4FA7\u7FFC\u8DDF\u8FDB\u65F6\u8D34\u8FD1\u5BF9\u624B\uFF0C\u5B88\u4F4F\u4FA7\u8DEF\u65F6\u7ED9\u961F\u53CB\u7559\u51FA\u6A2A\u5207\u7A7A\u95F4\u3002\u770B\u5230\u300C\u6A2A\u5207\u5C01\u8DEF\u300D\uFF0C\u81EA\u5DF1\u5224\u65AD\u4F55\u65F6\u5207\u5230\u5BF9\u624B\u524D\u9762\u3002\u9047\u9669\u5148\u907F\u969C\u3002\u300C\u5FFD\u7565\u6211\u300D\u8BA9\u5176\u4F59\u4E09\u4EBA\u72EC\u7ACB\u7EC4\u961F\u3002\u5DF2\u7ECF\u7559\u4E0B\u7684\u53CB\u519B\u5149\u5899\u4ECD\u6709\u4F24\u5BB3\u3002</article>
 <article><b>\u6218\u672F\u6258\u7BA1</b>\u3000\u70B9\u5C0F\u5730\u56FE\uFF08Z\uFF09\u6216\u6218\u672F\u4FEF\u89C6\uFF08X\uFF09\u81EA\u52A8\u9A7E\u9A76\u3002\u5730\u56FE\u4E2D\u53EF\u70B9\u8F66\u624B\u67E5\u770B\u914D\u5408\uFF0C\u4E5F\u80FD\u5207\u6362\u8F66\u961F\u6A21\u5F0F\u3002\u65E0\u961F\u53CB\u6216\u9009\u62E9\u300C\u5FFD\u7565\u6211\u300D\u65F6\u72EC\u7ACB\u9A7E\u9A76\u3002\u70B9\u300C\u63A5\u7BA1\u9A7E\u9A76\u300D\u6216\u518D\u6309\u539F\u952E\u8FD4\u56DE\u3002\u5F00\u56FE\u671F\u95F4\u4ECD\u4F1A\u51FA\u5C40\u3002</article>
 <article><b>\u5149\u5899\u751F\u5B58</b>\u3000\u540C\u8272\u4E3A\u961F\u53CB\uFF0C\u53CB\u519B\u5149\u5899\u540C\u6837\u81F4\u547D\u3002\u6BCF\u6BB5\u5899\u4FDD\u7559 ${kt} \u79D2\uFF0C\u51FA\u5C40\u540E\u4ECD\u7136\u6709\u6548\u3002\u6D45\u89D2\u53EF\u6ED1\u5F00\uFF0C\u6B63\u649E\u5916\u5899\u6216\u9AD8\u901F\u649E\u5165\u5149\u5899\u4F1A\u51FA\u5C40\u3002\u6309\u7A7A\u683C\u8DC3\u5347\uFF0C\u9760\u8FD1\u9AD8\u53F0\u8FB9\u6CBF\u6309\u7A7A\u683C\u98DE\u964D\u3002\u6D88\u8017 32% \u80FD\u91CF\uFF0C\u51B7\u5374 6 \u79D2\u3002</article>
 <article><b>\u63A7\u901F</b>\u3000\u751F\u5B58\u6A21\u5F0F\u4E0B\uFF0C\u677E\u6CB9\u95E8\u4EE5 130 km/h \u5DE1\u822A\u3002\u6309\u4F4F W \u63D0\u5230 162\uFF0C\u51B2\u523A\u6700\u9AD8 205\u3002\u5165\u5F2F\u70B9\u5239 S \u6536\u7D27\u8F6C\u5F2F\uFF0C\u6309\u4F4F\u964D\u81F3 90\u3002\u5239\u8F66\u4F18\u5148\u4E8E\u51B2\u523A\u3002</article>
 <article><b>\u6DF1\u7A7A\u67A2\u7EBD</b>\u3000${2*xt} \xD7 ${2*xt} \u7C73\u7684\u4E09\u5C42\u7ACB\u4F53\u7ADE\u6280\u573A\uFF1A\u5730\u9762\u300116 \u7C73\u4E2D\u5C42\u300132 \u7C73\u9876\u5C42\u3002\u6240\u6709\u8F66\u961F\u548C\u8F66\u624B\u90FD\u4ECE\u5730\u9762\u51FA\u53D1\uFF0C\u5404\u81EA\u7AD9\u5728\u573A\u5730\u56DB\u5468\u4E0D\u540C\u7684\u4F4D\u7F6E\u3002\u4E2D\u5C42\u662F\u4E00\u5708\u5BBD 114 \u7C73\u7684\u73AF\u5F62\u5E73\u53F0\uFF0C\u9876\u5C42\u738B\u5EA7\u60AC\u5728\u4E2D\u592E\u5185\u5EAD\u4E0A\u7A7A\uFF0C\u4E24\u5C42\u90FD\u662F\u534A\u900F\u660E\u7684\u7F51\u683C\u73BB\u7483\uFF0C\u4E0A\u4E0B\u5C42\u7684\u8F66\u548C\u5149\u5899\u4E92\u76F8\u770B\u5F97\u89C1\u3002\u9EC4\u7EFF\u8272\u5761\u9053\u8FDE\u901A\u5404\u5C42\uFF1A\u5916\u5708\u5730\u9762\u767B\u4E0A\u4E2D\u5C42\uFF0C\u4E2D\u5C42\u5F15\u6865\u767B\u4E0A\u738B\u5EA7\uFF0C\u5185\u5EAD\u5761\u5728\u4E2D\u5C42\u4E0E\u5185\u5EAD\u5730\u9762\u4E4B\u95F4\u5F80\u8FD4\u3002\u4E2D\u5C42\u6BCF\u8FB9\u548C\u738B\u5EA7\u4E2D\u592E\u5404\u6709\u4E00\u4E2A\u6D1E\u53E3\uFF0C\u5730\u9762\u4E0A\u7684\u9EC4\u7EFF\u8272\u65B9\u6846\u6807\u51FA\u843D\u70B9\uFF1B\u4EFB\u4F55\u8FB9\u6CBF\u548C\u6D1E\u53E3\u90FD\u80FD\u76F4\u63A5\u843D\u4E0B\uFF0C\u9760\u8FD1\u65F6\u6309\u7A7A\u683C\u98DE\u964D\uFF0C\u4ECE\u9AD8\u5904\u622A\u51FB\u4E0B\u65B9\u7684\u5BF9\u624B\u3002\u5916\u5708\u5F27\u5F62\u5899\u53EF\u4EE5\u8D34\u58C1\uFF1A\u65F6\u901F\u8FBE\u5230 144 km/h \u540E\u659C\u5207\u5916\u6CBF\uFF0C\u5411\u573A\u5185\u8F6C\u5411\u79BB\u5899\uFF0C\u6216\u6309\u7A7A\u683C\u8E6C\u79BB\u3002\u6309 X \u5207\u6362\u6218\u672F\u4FEF\u89C6\u3002</article>
 <article><b>\u81EA\u7531\u751F\u5B58</b>\u300012 \u4EBA\u6301\u7EED\u6DF7\u6218\u3002\u6240\u6709\u8F66\u624B\u51FA\u5C40\u540E 3 \u79D2\u81EA\u52A8\u590D\u6D3B\uFF0C\u5C01\u9501\u6570\u6301\u7EED\u7D2F\u8BA1\u3002\u5012\u8BA1\u65F6\u4E2D\u53EF\u4EE5\u63D0\u524D\u8F6C\u5411\u6216\u52A0\u901F\u3002\u6309 Esc \u6682\u505C\uFF0C\u9009\u62E9\u300C\u8FD4\u56DE\u8F66\u5E93\u300D\u79BB\u573A\u3002</article>
 <article><b>\u751F\u5B58\u699C</b>\u3000\u5355\u8F66\u7A81\u56F4\u6309\u5730\u56FE\u548C\u96BE\u5EA6\u5206\u522B\u8BB0\u5F55\u672C\u673A\u524D\u5341\uFF0C\u5168\u7A0B\u624B\u52A8\u624D\u4E0A\u699C\uFF0C\u6309 Z \u6216 X \u542F\u7528\u6258\u7BA1\u540E\u672C\u5C40\u4E0D\u8BA1\u6392\u540D\u3002</article>
 <article><b>\u5C40\u5185\u79F0\u53F7</b>\u3000\u6BCF\u5C01\u9501\u4E00\u540D\u5BF9\u624B\uFF0C\u79F0\u53F7\u8FDB\u5EA6\u989D\u5916\u589E\u52A0 10 \u79D2\u3002\u7D2F\u8BA1\u8FBE\u5230 10\u300130\u300160\u3001120 \u79D2\u65F6\u5347\u7EA7\u79F0\u53F7\u548C\u8F66\u5C3E\u5149\u6548\u3002\u6BCF\u5C40\u91CD\u65B0\u5F00\u59CB\uFF0C\u8D5B\u8F66\u6027\u80FD\u548C\u751F\u5B58\u6210\u7EE9\u4E0D\u53D8\u3002</article>
 <article><b>\u5730\u56FE</b>\u3000\u6C89\u57CE\u96A7\u9053\u7528 16 \u6761\u53CC\u5411\u5761\u9053\u8FDE\u63A5\u5730\u9762\u4E0E\u5730\u4E0B 16 \u7C73\u7684\u8DEF\u7F51\uFF0C\u7EA2\u8272\u7AD6\u4E95\u53EF\u76F4\u63A5\u98DE\u964D\u3002\u6781\u591C\u5E73\u539F\u6CA1\u6709\u5761\u9053\uFF0C\u5229\u7528\u5916\u5899\u8D34\u58C1\u6539\u53D8\u8FFD\u51FB\u8DEF\u7EBF\u3002\u4E09\u5F20\u5730\u56FE\u5747\u53EF\u7528\u4E8E\u4E09\u79CD\u8D5B\u5236\u3002</article>
 <article><b>\u96BE\u5EA6</b>\u3000\u4E09\u79CD\u8D5B\u5236\u5206\u522B\u8BB0\u4F4F\u96BE\u5EA6\u3002\u6BCF\u5C40\u81F3\u5C11\u6709\u4E00\u540D\u666E\u901A\u5BF9\u624B\uFF0C\u8F66\u961F\u6218\u6BCF\u652F\u654C\u961F\u81F3\u5C11\u4E00\u540D\u3002\u8F66\u5E93\u4F1A\u663E\u793A\u5F53\u524D\u9635\u5BB9\u3002\u738B\u724C\u53CD\u5E94\u66F4\u5FEB\uFF0C\u4F1A\u540C\u65F6\u9884\u5224\u591A\u8F86\u8F66\u7684\u8DEF\u7EBF\uFF0C\u6CA1\u6709\u968F\u673A\u5931\u8BEF\u3002\u4F60\u7684\u961F\u53CB\u3001\u8F66\u901F\u548C\u80FD\u91CF\u89C4\u5219\u4FDD\u6301\u4E0D\u53D8\u3002</article>
 <article><b>\u5355\u8F66\u7A81\u56F4</b>\u3000\u4F60\u4ECE\u5185\u5EAD\u51FA\u53D1\uFF0C\u56DB\u540D\u8FFD\u5175\u4ECE\u4E1C\u5357\u897F\u5317\u540C\u65F6\u903C\u8FD1\u3002\u666E\u901A\u8FFD\u5175\u8DDF\u968F\u9635\u578B\uFF0C\u7CBE\u82F1\u4F1A\u9884\u5224\u8F6C\u5411\u548C\u817E\u8DC3\uFF0C\u738B\u724C\u8FD8\u4F1A\u6839\u636E\u4F60\u7684\u8D70\u4F4D\u8C03\u6574\u5C01\u9501\u8DEF\u7EBF\u3002\u72EC\u884C\u8F66\u7531 AI \u9A7E\u9A76\u65F6\u4F7F\u7528\u6700\u9AD8\u96BE\u5EA6\uFF0C\u53CC\u65B9\u90FD\u6CA1\u6709\u968F\u673A\u5931\u8BEF\u3002\u8D81\u4E24\u7FFC\u8FD8\u6CA1\u5408\u62E2\uFF0C\u5148\u627E\u51FA\u4E00\u6761\u9000\u8DEF\u3002</article>
 <article><b>\u78B0\u649E</b>\u3000\u91D1\u8272 \u2726 \u4EE3\u8868\u7CBE\u82F1\uFF0C\u7D2B\u8272 \u2605 \u4EE3\u8868\u738B\u724C\u3002\u4FA7\u649E\u4F1A\u6270\u52A8\u91CD\u5FC3\uFF0C\u677E\u5F00\u65B9\u5411\u952E\u8BA9\u8F66\u8EAB\u56DE\u7A33\u3002\u731B\u70C8\u6216\u8FDE\u7EED\u649E\u8F66\u80FD\u4F7F\u53CC\u65B9\u6454\u5012\u51FA\u5C40\u3002</article>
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
 <article><b>Light walls</b> Matching colors are teammates. All walls are lethal, even your own. They last ${kt} seconds, even after a crash. Glancing hits can slide off. Press Space to jump or dive near an edge. Each jump costs 32% energy and takes 6 seconds to recharge.</article>
 <article><b>Speed</b> Cruise at 130 km/h. Hold W for 162 or boost up to 205. Tap S to tighten a turn or hold it to slow to 90. Braking overrides boost.</article>
 <article><b>Deep Space Nexus</b> The arena spans ${2*xt} \xD7 ${2*xt} m. Everyone starts at ground level. Green ramps connect the outer floor to the 114 m wide terrace at 16 m, the terrace to the central crown at 32 m, and the terrace to the inner court. Both decks are transparent. Green frames mark the shafts below. Drop through an opening or dive off an edge to intercept riders below. Approach the curved outer wall at an angle at 144 km/h or faster to ride it. Steer inward or jump to detach.</article>
 <article><b>Free-for-All</b> All 12 riders automatically respawn after 3 seconds. KOs carry over. Hold steering or throttle during the countdown to drive straight away. Pause and choose Garage to leave.</article>
 <article><b>Scores</b> The local top 10 tracks manual 1 vs 4 runs by arena and difficulty. Using autopilot (Z or X) makes a run unranked.</article>
 <article><b>Titles</b> Each KO adds 10 seconds toward your title. Reach 10, 30, 60 and 120 seconds to upgrade your title and exhaust glow. These reset each match and never change performance or survival time.</article>
 <article><b>Arenas</b> Sunken City has 16 two-way ramps to a lower road network 16 m underground. Drop through the red shafts. Polar Night has no ramps. Ride the outer wall to change direction. All arenas support all three modes.</article>
 <article><b>Difficulty</b> Each mode remembers its own difficulty. Check the garage for the lineup. At least one Normal rival starts every match, and every opposing team has one or more. Aces react faster, anticipate multiple rivals and make no random mistakes. Your teammates, speed and energy rules stay the same.</article>
 <article><b>Breakout</b> You start in the inner court. Four hunters close in. Normal riders follow their formation. Elite riders predict turns and jumps. Aces adapt to your moves. The solo AI uses the highest difficulty. Neither side makes random mistakes. Find an exit before the flanks close.</article>
 <article><b>Collisions</b> Gold \u2726 marks Elite riders and violet \u2605 marks Aces. Release steering to recover after a side hit. Heavy or repeated impacts can take both riders out. Energy regenerates over time. Grazing a wall gives no energy.</article>
 <article><b>Squads and replays</b> Riders can split up or surround a target. One shadows, another cuts across, and a third covers the landing or closes a side lane. Press O to spectate, or V to watch with the option to take over with T. Z opens tactics and N switches riders. C switches between high chase and first person. After a match, L opens route replay with light walls or full tracks. H opens highlights and MP4 export, including your last 10 seconds if eliminated. In the garage, choose a mode, then open Replays. In Classic tactics, choose Watch from start to see the AI match unfold. Select Highlights for featured clips. Choose Full match for directed playback and J to skip ahead. Replays use the original rules.</article>
 <div class="row">Change mode / Start<strong>\u2190 \u2192 / Enter</strong></div>
 <div class="row">Steer / Gas / Brake<strong>A D / W / S</strong></div>
 <div class="row">Jump / Boost / Camera<strong>Space / Shift / C</strong></div>
 <div class="row">Cover Me / Guide Me / Ignore Me<strong>Q</strong></div>
 <div class="row">Pause / Restart / Sound<strong>Esc / R / M</strong></div>`,w("\u8FD4\u56DE\u8F66\u5E93","Garage"))}function Sg(){return F.difficulty?" \xB7 "+vl[F.difficulty]:""}function Qd(){if(!["ride","start"].includes(rt))return;dw=rt,ho("pause");let t=F.continuous?w("\u5728\u573A ","Riding ")+F.left+" / "+F.bikes.length:w("\u5269\u4F59 ","")+F.left+w(" \u8F86"," left"),e=F.continuous?w("\u51FA\u5C40\u540E 3 \u79D2\u81EA\u52A8\u590D\u6D3B\u3002\u56DE\u653E\u4FDD\u7559\u6700\u8FD1 60 \u79D2\u3002","Auto-respawn in 3s. Replays cover the last 60s."):F.classic?w("\u7ECF\u5178 3.0 \u56DE\u653E\u4FDD\u7559\u539F\u59CB\u573A\u5730\u4E0E 13 \u79D2\u5149\u5899\u3002","Classic 3.0 retains the original arena and 13-second walls."):F.layout.top===2?wI:F.layout.description;Kd(w("\u6682\u505C\u83DC\u5355","SESSION PAUSED")+Sg(),w("\u6BD4\u8D5B\u6682\u505C","Paused"),`<article>${F.district?F.layout.name:w("\u7ECF\u5178\u56DE\u653E","Classic replay")}\u3000\xB7\u3000${t}\u3000\xB7\u3000${uo(F.time)}</article>
 <article>${Et?(F.example?w("\u72EC\u884C\u8F66\u6309\u56FA\u5B9A\u6309\u952E\u884C\u9A76\uFF0C\u56DB\u540D\u8FFD\u5175\u5B9E\u65F6\u9A7E\u9A76\u3002","The solo rider follows recorded inputs. The four hunters drive live. "):Fn?w("\u7EAF\u89C2\u6218\uFF0C\u5168\u573A\u7531 AI \u9A7E\u9A76\u3002","All riders are AI-controlled. "):w("AI \u89C2\u6218\uFF0C\u6309 T \u63A5\u7BA1\u539F\u8F66\u624B\u3002","Press T to take over your bike. "))+w("\u6309 Z \u663E\u793A\u5B9E\u65F6\u6218\u672F\uFF0CN \u5207\u6362\u8F66\u624B\uFF0CC \u5207\u6362\u89C6\u89D2\u3002","Z opens tactics, N switches riders and C changes the camera."):e}</article>
 <div class="row">${w("\u58F0\u97F3","Sound")} <button id="sMute">${co?w("\u5173\u95ED","Off"):w("\u5F00\u542F","On")}\u3000 [ M ]</button></div><div class="row">${w("\u89C6\u89D2","Camera")} <button id="sCam">${Iw()}\u3000 [ C ]</button></div>`,w("\u7EE7\u7EED\u6BD4\u8D5B","Resume")),ge("sMute").onclick=Rg,ge("sCam").onclick=Ig,Pu()&&kw()}function Rg(){co=!co,fo(),Id(co),ge("wave").setAttribute("d",co?"M16 9l6 6m0-6-6 6":"M15 8q4 4 0 8m3-11q7 7 0 14"),ge("sMute")&&$e("sMute",(co?w("\u5173\u95ED","Off"):w("\u5F00\u542F","On"))+"\u3000 [ M ]")}function Iw(){return ma===2?w("\u9AD8\u4F4D\u8DDF\u8F66","High chase"):w("\u7B2C\u4E00\u4EBA\u79F0","First person")}function Ig(){F&&(F.directed=!1),F?.overview&&ep(),ma=ma===2?3:2,ge("sCam")&&$e("sCam",Iw()+"\u3000 [ C ]")}function kw(){Es=v_(F,ki.reel.clips(),Et),ge("highlights").disabled=!Es.length,ge("highlights").firstElementChild.textContent=Es.length?w("\u7CBE\u5F69\u56DE\u653E\u3000\xB7\u3000","Highlights \xB7 ")+Nu(Es.length):w("\u6682\u65E0\u7CBE\u5F69\u7247\u6BB5","No highlights yet"),ge("highlights").lastElementChild.hidden=!Es.length}function CI(){if(ho("result"),kw(),ki.audit){let o=4-ki.audit.losses.length;ge("reviewHunt").firstElementChild.textContent=w("\u56DB\u8F66\u590D\u76D8 \xB7 \u5B58\u6D3B ","Hunter review \xB7 Survived ")+o+" / 4"}let t=!Fn&&F.rank===1&&F.allies>0;t&&Or("win");let e=(o,a)=>'<div class="row">'+o+"<strong>"+a+"</strong></div>",n=0,i=!1;try{let o="rift.1.wins."+St;n=+localStorage.getItem(o),!F.assisted&&t&&(n=n+1,localStorage.setItem(o,String(n)),i=!0)}catch{n=0}if(Fn){let o=F.bikes.find(l=>l.alive),a=o?St===0?[w("A \u961F","Team A"),w("B \u961F","Team B"),w("C \u961F","Team C"),w("D \u961F","Team D")][o.team]:St===1?o.team?w("\u8FFD\u51FB\u961F","Hunters"):w("\u72EC\u884C\u8F66\u624B","Solo rider"):o.name:"";Kd(or[St]+"   /   "+Cg()+Sg(),o?a+w("\u83B7\u80DC",St===1&&o.team?" win":" wins"):w("\u5168\u5458\u51FA\u5C40","No survivors"),e(w("\u6BD4\u8D5B\u65F6\u957F","Duration"),uo(F.time))+e(w("\u5B58\u6D3B\u8F66\u624B","Riders left"),F.left+" / "+F.bikes.length)+e(w("\u5BF9\u5C40\u7F16\u53F7","Match"),"#"+F.seed),F.replay||F.example?w("\u91CD\u770B\u672C\u5C40","Replay match"):w("\u518D\u770B\u4E00\u5C40","Watch another"));return}let r=Wr.book.submit(F),s=e(w("\u4E2A\u4EBA\u5B58\u6D3B","Survival time"),uo(F.me.deadAt??F.time))+e(St===0?w("\u5168\u961F\u5C01\u9501","Team eliminations"):w("\u5C01\u9501\u5BF9\u624B","Eliminations"),F.me.squad.reduce((o,a)=>o+a.kills,0))+e(w("\u5BF9\u5C40\u7F16\u53F7","Match"),"#"+F.seed)+(!Et&&!F.classic?e(w("\u672C\u5C40\u79F0\u53F7","Title"),yu(F.me,F.time).name):"")+(n?e(w("\u7D2F\u8BA1\u80DC\u573A","Total wins"),n):"");St===1&&!F.classic&&!Et&&(s+=r?e(r.best?w("\u5237\u65B0\u7EAA\u5F55","New record"):w("\u672C\u673A\u6700\u4F73","Local best"),uo(r.record.ticks/120)):"<article>"+w("\u63A5\u7BA1\u6216\u6258\u7BA1\u7684\u5BF9\u5C40\u4E0D\u8BA1\u5165\u751F\u5B58\u699C\u3002","Takeovers and autopilot runs are unranked.")+"</article>"),Kd((F.classic?w("\u7ECF\u5178 3.0","Classic 3.0"):or[St])+"   /   "+(Et?w("AI \u89C2\u6218","AI match"):w("\u751F\u5B58\u8D5B","SURVIVAL"))+Sg(),t?St===0?w("\u8F66\u961F\u80DC\u5229","Team victory"):w("\u6700\u540E\u751F\u8FD8","Last rider"):F.left?St===1?w("\u7A81\u56F4\u5931\u8D25","Caught"):(St===0?w("\u8F66\u961F","Team "):"")+w("\u7B2C "+F.rank+" \u540D","Rank #"+F.rank):w("\u5168\u5458\u51FA\u5C40","No survivors"),(bu?"<article>"+bu+"</article>":"")+s,Et?w("\u518D\u6B21\u89C2\u6218","Watch again"):w("\u518D\u6765\u4E00\u5C40","Play again")),St===1&&!F.classic&&!Et&&(ge("resultScores").hidden=!1,$e("resultScores",F.layout.name+w(" \xB7 \u751F\u5B58\u699C"," \xB7 Scores")+(r?.rank?"  #"+r.rank:"")+(r?.temporary?w(" \xB7 \u4E34\u65F6"," \xB7 Session"):"")+"  \u2197"))}function Jd(){Gr=!1,Fn=Et=Hr=!1,Es=[],ki=null,ge("watching").hidden=!0,ma=2,ho("home"),F=null,vi.reset(),Eg(Wr.district)}function Tg(){rt==="pause"?(ho(dw),pa=performance.now(),fo()):rt==="guide"?Jd():["home","result"].includes(rt)&&Gl()}function Pw(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?document.documentElement.requestFullscreen().catch(()=>ge("full").hidden=!0):document.documentElement.webkitRequestFullscreen?.()}var Zi=ge("broadcast");function aw(t){$e("broadcastTitle",t?w("\u56DE\u653E","Replays"):w("\u89C2\u6218","Spectate"));for(let e of["observe","watch","watchMode"])ge(e).hidden=t;for(let e of["library","spotlight","featured"])ge(e).hidden=!t;Zi.classList.toggle("replays",t),t&&!ge("tacticGrid").childElementCount&&j_(ge("tacticGrid"),e=>{Zi.close(),fo(),ga.open(null,{restore:Y_},K0,Ki[li],EI,e)}),Zi.showModal(),Zi.scrollTop=0}Zi.onclick=t=>{if(t.target!==Zi)return;let{left:e,right:n,top:i,bottom:r}=Zi.getBoundingClientRect();(t.clientX<e||t.clientX>n||t.clientY<i||t.clientY>r)&&Zi.close()};for(let[t,e]of Object.entries({start:Gl,hold:Qd,order:bg,spectate:()=>aw(!1),replays:()=>aw(!0),dismiss:()=>Zi.close(),observe:()=>xr(!1,!0),intel:Mg,switchCam:ww,rate:Sw,autoCam:Tw,jumpClip:Aw,highlights:_w,reviewHunt:AI,review:Mw,scope:ep,liveMap:Mg,angle:Ig,grade:Ew,watch:()=>xr(),featured:()=>xr(!0),spotlight:yw,watching:bw,squad:()=>ji(0),hunt:()=>ji(1),solo:()=>ji(2),resultScores:()=>Wr.show("leaderboard"),resume:Tg,help:Rw,again:Gl,back:Jd,audio:Rg,full:Pw}))ge(t).onclick=()=>{Zi.open&&t!=="dismiss"&&Zi.close(),e(),ge(t).blur()};var Eu=null;ge("garage").onpointerdown=t=>{Eu=t.clientX,t.currentTarget.setPointerCapture(t.pointerId)};ge("garage").onpointermove=t=>{Eu!==null&&(vi.orbit((t.clientX-Eu)*.009),Eu=t.clientX)};ge("garage").onlostpointercapture=()=>Eu=null;ge("touch").oncontextmenu=t=>t.preventDefault();function zw(){Tu()&&ku()}addEventListener("orientationchange",zw);matchMedia("(orientation: portrait)").addEventListener("change",zw);for(let t of[mw,gw])t.addEventListener("change",xw);addEventListener("pointerdown",t=>{t.pointerType==="touch"?jd(!0):t.pointerType==="mouse"&&jd(!1)},!0);addEventListener("keydown",t=>{let e=t.code;if(!(t.metaKey||t.altKey||t.ctrlKey)&&(/^(Key[WASDQ]|Arrow.*|Space|Enter|ShiftLeft|ShiftRight)$/.test(e)&&jd(!1),!(Wr.panel.open||vw.panel.open))){if(Zi.open){!ge("observe").hidden&&!t.repeat&&(e==="KeyO"||e==="KeyV")&&ge(e==="KeyO"?"observe":"watch").click();return}if(!(ga.visible()||vr.key(t))){if(e==="KeyH"&&Pu()){_w();return}(e==="Enter"||e==="Space"&&rt==="home")&&document.activeElement?.tagName==="BUTTON"&&document.activeElement.matches(":focus-visible")&&!document.activeElement.closest("[hidden]")||((e.startsWith("Arrow")||["Space","Enter","Escape"].includes(e))&&t.preventDefault(),!t.repeat&&(Iu.down(e),e==="KeyZ"&&Mg(),e==="KeyL"&&Mw(),e==="KeyN"&&ww(),e==="KeyY"&&Sw(),e==="KeyD"&&Tw(),e==="KeyJ"&&Aw(),e==="KeyO"&&rt==="home"&&xr(!1,!0),e==="KeyT"&&bw(),e==="KeyQ"&&bg(),e==="KeyX"&&ep(),e==="KeyV"&&rt==="home"&&xr(),e==="KeyG"&&Ew(),e==="KeyM"&&Rg(),e==="KeyF"&&Pw(),e==="KeyC"&&Ig(),e==="Enter"&&Tg(),e==="KeyR"&&["pause","ride","result","end","start"].includes(rt)&&Gl(),e==="KeyB"&&rt==="pause"&&Jd(),(e==="Escape"||e==="KeyP")&&(rt==="pause"?Tg():["guide","result"].includes(rt)?Jd():Qd()),rt==="home"&&(["KeyA","ArrowLeft"].includes(e)&&ji((St+2)%3),["KeyD","ArrowRight"].includes(e)&&ji((St+1)%3),e==="KeyH"&&Rw())))}}});addEventListener("keyup",t=>Iu.up(t.code));addEventListener("blur",()=>{ku(),Qd()});document.addEventListener("visibilitychange",()=>{document.hidden&&Qd(),pa=performance.now()});function ep(){!F?.district||F.crashView||!["start","ride","pause"].includes(rt)||(F.directed=!1,F.overview=!F.overview,Wl(!1))}function RI(t){let e=ge("sign"),n="",i=sr(F);if(i)n=L1(F);else if(!t.bank&&t.alive){if(t.deck.road&&!t.air){let s=t.deck.road,o=s.s(t.x,t.z),a=t.f.x*s.dx+t.f.z*s.dz>0?s.span-o:o;n=s.label+w("\u3000 /\u3000 \u51FA\u53E3 "," / Exit ")+Math.max(0,Math.round(a))+" M"}else if(!t.air&&t.y>=F.layout.base-.01){let s=165;for(let o of F.layout.mouths){if(Math.abs(o.y-t.y)>1)continue;let a=o.x-t.x,l=o.z-t.z,c=a*t.f.x+l*t.f.z,u=a*t.r.x+l*t.r.z;c>24&&c<s&&Math.abs(u)<85&&c>Math.abs(u)*.65&&t.f.x*o.fx+t.f.z*o.fz>.38&&(s=c,n=(u<-9?w("\u2196\u3000\u5DE6\u5207","\u2196 Bear left"):u>9?w("\u53F3\u5207\u3000\u2197","Bear right \u2197"):w("\u2191\u3000\u76F4\u884C","\u2191 Straight"))+"\u3000 /\u3000 "+(o.road.kind==="tunnel"?o.up?w("\u4E0A\u884C ","Up "):w("\u4E0B\u884C ","Down "):"")+o.road.label+"\u3000 "+Math.round(Math.hypot(a,l))+" M")}if(!n&&t.y<-8){let o=1/0;for(let a of F.layout.mouths){if(!a.up||Math.abs(a.y-t.y)>1)continue;let l={x:a.x-a.fx*32,z:a.z-a.fz*32,y:a.y},{direction:c,metres:u}=Pc(t,l);u>=o||(o=u,n=c+w(" \xB7 \u4E0A\u884C\u901A\u9053 "," \xB7 Exit ")+String(a.road.id).padStart(2,"0")+" \xB7 "+Math.round(Math.hypot(a.x-t.x,a.z-t.z))+" M")}}}}let r=t.squad.runner;if(!n&&r?.alive&&r.shortcut&&r!==t&&St!==2){let s=r.shortcut;n=r.name+(s.arrived?w("\u3000\u524D\u65B9\u62E6\u622A\u3000"," intercepting "):w("\u3000\u659C\u6865\u8FC2\u56DE\u3000"," flanking "))+s.enemy.name}if(e.hidden===!!n&&(e.hidden=!n),n){let s=i?"mark":"chord";e.dataset.kind!==s&&(e.dataset.kind=s,e.label=null,e.replaceChildren(document.createElement("b"))),e.firstChild.textContent!==n&&(e.firstChild.textContent=n)}}var Ag=-1,lw,cw,uw;function II(){let t=F.elites?.filter(r=>r.alive)??[],e=r=>r.map(s=>s.name).join("\u3000");if(!F.difficulty){$e("elite",t.length?w("\u7CBE\u82F1\u3000","Elite  ")+e(t):"");return}let n=document.createElement("span");n.textContent=vl[F.difficulty],n.style.color="#e6f4ff";let i=ge("elite");i.replaceChildren(n);for(let r of["elite","ace"]){let s=t.filter(a=>a.skill===r);if(!s.length)continue;let o=document.createElement("span");r==="ace"&&(o.style.color="#edb4ff"),o.textContent=t.length<=4?e(s):(r==="ace"?"\u2605 \xD7 ":"\u2726 \xD7 ")+s.length,i.append("\u3000",o)}}function Lw(){F.crashView&&F.mapPilot&&(F.overview=!1,vr.close());let t=!!(F.crashView&&F.continuous);if(ao("destroyed",!F.crashView||t),ao("respawn",!t),ge("hud").classList.toggle("returning",t),t){let l=su(F,F.me);$e("respawnReason",bu),$e("respawnText",w(l+" \u79D2\u540E\u81EA\u52A8\u590D\u6D3B","Respawning in "+l+"s"));let c=1-(F.me.respawnAt-F.stepN)/so;ge("respawnProgress").style.transform="scaleX("+c.toFixed(4)+")"}rw("scope",!!F.crashView),F.mapPilot&&(!F.me.alive||F.over)&&Wl(!1),F.mapPilot&&$e("pilot",Mu(F)),rw("liveMap",rt!=="ride"||Gr||!!F.crashView);let e=F.focus,n=Ag!==F.left||lw!==F.lastReturn||cw!==li||uw!==Fn;n&&(lw=F.lastReturn,Ag=F.left,cw=li,uw=Fn,II());let i=e.alive&&(e.stress>.28||Math.abs(e.sway||0)>.19);ge("recovery").classList.toggle("onRail",!!e.bank&&!i),ao("recovery",!i&&!e.bank),(i||e.bank)&&$e("recovery",i?w("\u5E73\u8861\u3000","Balance  ")+Math.round(Math.max(0,1-e.stress)*100)+"%":(e.bank.bend?w("\u8D34\u58C1\u8FC7\u5F2F","Banked turn"):w("\u8D34\u58C1\u884C\u9A76","Wall ride"))+(Tu()?w("\u3000/\u3000\u817E\u8DC3\u8E6C\u79BB"," / Jump off"):w("\u3000/\u3000\u7A7A\u683C \u8E6C\u79BB"," / Space to jump off")));let r=F.left===2&&F.teams===2&&e.alive&&!F.classic&&!F.continuous;if(r){let l=F.bikes.find(c=>c.alive&&c!==e);$e("status",w("\u6700\u7EC8\u5BF9\u51B3\u3000/\u3000","Duel / ")+l.name+"\u3000"+Math.round(e.p.distanceTo(l.p))+" M")}else if(St===0&&(n||!ge("status").firstElementChild)){let l=F.squads.map((c,u)=>'<span style="color:'+(u?c[0].dye:Ki[li])+'">'+(Fn?[w("A \u961F","Team A"),w("B \u961F","Team B"),w("C \u961F","Team C"),w("D \u961F","Team D")]:[w("\u6211\u65B9","Us"),w("\u9752\u961F","Cyan"),w("\u73AB\u961F","Rose"),w("\u7D2B\u961F","Violet")])[u]+" "+c.filter(h=>h.alive).length+"</span>").join("");ge("status").innerHTML=l}else F.continuous?$e("status",w("\u51FA\u5C40 ","Deaths ")+e.deaths):St!==0&&$e("status",F.classic?w("\u7ECF\u5178 3.0\u3000/\u3000#598945","Classic 3.0 / #598945"):"");if(ao("broadcastBar",Gr||!!F.crashView||!(rt==="ride"&&(Et||!F.me.alive))),ge("broadcastBar").hidden||($e("rate",(Hl?"":w("\u81EA\u52A8 ","Auto "))+wg()+"\xD7"),F.replay&&$e("autoCam",F.directed?w("\u5BFC\u64AD\u4E2D","Directed"):w("\u6062\u590D\u5BFC\u64AD","Auto cam"))),ge("hud").classList.toggle("observing",Et||!F.me.alive&&!t),Fn)$e("watching",Cg()+"\u3000/\u3000"+e.name+"\u3000#"+F.seed);else if(Et&&F.continuous&&!F.me.alive){let l=su(F,F.me);$e("watching",w("\u89C2\u6218\u3000/\u3000","Watching / ")+e.name+w("\u3000\xB7\u3000"," \xB7 ")+w(l+" \u79D2\u540E\u53EF\u63A5\u7BA1","Ride in "+l+"s"))}else Et&&F.me.alive&&!F.classic?$e("watching",w("\u89C2\u6218\u3000/\u3000","Watching / ")+e.name+(Tu()?w("\u3000\xB7\u3000\u70B9\u51FB\u63A5\u7BA1"," \xB7 Tap to ride"):w("\u3000\xB7\u3000T \u63A5\u7BA1"," \xB7 T to ride"))):!F.me.alive&&e.alive&&(ao("watching",!1),$e("watching",w("\u5DF2\u51FA\u5C40\u3000/\u3000\u8DDF\u968F ","Out / Following ")+e.name));$e("tier",(e.bank?w("\u8D34\u58C1","Wall"):e.air?w("\u817E\u7A7A","Air"):e.deck.road?e.deck.road.label:e.deck.axis?w("\u5761\u9053","Ramp"):F.layout?.base<0&&e.y<-6?w("\u5730\u4E0B","Underground"):[w("\u5730\u9762","Ground"),w("\u4E2D\u5C42","Terrace"),w("\u9876\u5C42","Crown")][c1(e.y)])+"  /  "+Math.round(e.y)+" M"),F.directed||F.overview||t?ao("sign",!0):F.district&&RI(e),$e("rank",F.left),$e("elapsed",uo(F.time)),$e("speed",String(Math.round((e.alive?e.speed:0)*3.6)).padStart(3,"0")),St===0&&$e("order",(tl[F.squadMode]||"")+(Tu()?"  \u21BB":"  [Q]")),ao("order",St!==0||!F.me.alive||r||Et||!F.district||F.allies<2||rt!=="ride");let s=!Et&&!F.classic&&F.me.alive?yu(F.me,F.time):null,o=w("\u5C01\u9501 ","KOs ")+e.kills;$e("lap",s?s.name+" \xB7 "+o:o),ge("lap").style.color=s?.color??"",ao("titleProgress",!s),s&&(ge("titleProgress").style.color=s.color,ge("titleProgress").style.setProperty("--earned",s.progress.toFixed(3))),s&&s.tier>(F.lastTier??0)&&(Cu="\u2726 "+s.name,Ru=F.time+1.5,F.lastTier=s.tier),ge("power").style.transform="scaleX("+e.energy.toFixed(3)+")",ge("power").style.background=e.team===0?Ki[li]:e.dye,$e("burn",e.braking?w("\u5236\u52A8","BRAKE"):e.boost?w("\u51B2\u523A\u4E2D","BOOSTING"):e.grind>0?w("\u4FA7\u64E6\u6ED1\u884C","Glancing hit"):e.energy<=.14?w("\u6062\u590D\u4E2D","Charging"):w("\u51B2\u523A","BOOST"));let a=e.braking?"brake":e.boost?"boost":"drive";if(ge("dash").dataset.gear!==a&&(ge("dash").dataset.gear=a),$e("percent",Math.round(e.energy*100)+"%"),$e("ready",e.alive?e.jumpLock>0?w("\u8DC3\u5347\u51B7\u5374 ","Jump in ")+e.jumpLock.toFixed(1)+"s":e.energy<.32?w("\u8DC3\u5347 \xB7 \u80FD\u91CF\u4E0D\u8DB3","Jump \xB7 Low energy"):Tu()?w("\u817E\u8DC3\u5C31\u7EEA","Jump ready"):w("\u7A7A\u683C   /   \u8DC3\u5347\u5C31\u7EEA","Space / Jump ready"):""),ge("ready").style.color=e.energy>=.32&&e.jumpLock<=0?"#99fffa":"#ffb581",rt==="ride"){let l=F.time<1.65&&!Et?[w("\u540C\u8272\u961F\u53CB\u3000\xB7\u3000\u53CB\u4F24\u5F00\u542F","Same color \xB7 Friendly fire on"),w("\u51B2\u51FA\u5305\u56F4\uFF0C\u6D3B\u5230\u6700\u540E","Break through and survive"),F.continuous?w("\u51FA\u5C40\u540E 3 \u79D2\u81EA\u52A8\u590D\u6D3B","Auto-respawn in 3s"):w("\u5404\u81EA\u4E3A\u6218","Every rider for themselves")][St]:"",c=!Et&&F.me.alive&&F.bikes[F.me.task?.helper],u=c?.alive&&c.task?.protect===F.me.i?c.name+(c.task.phase==="screen"?w("\u3000\u4FA7\u7FFC\u63A9\u62A4"," covering your flank"):w("\u3000\u6B63\u5728\u89E3\u56F4"," intercepting")):"";for($e("note",F.crashView?"":F.directed&&F.program.at()[3]||(F.time<Ru?Cu:u||l));da.length&&da[0].at+2<F.time;)da.shift();let h=da.map(d=>d.text).join("<br>");ge("ticker").innerHTML!==h&&(ge("ticker").innerHTML=h)}else $e("ticker","");!vr.visible()&&(qd<0||F.time-qd>.045||F.over)&&(pw(F,Et||!F.me.alive,Ki[li]),qd=F.time)}var Vr=0,fw=0,$d=J_(t=>vi.quality(t));function Vl(t){let e=performance.now(),n=(t-pa)/1e3,i=$(n,0,.1);if(pa=Math.max(t,pa),document.hidden){requestAnimationFrame(Vl);return}if(ga.visible()){requestAnimationFrame(Vl);return}if(vr.paused()){ws(null),requestAnimationFrame(Vl);return}if(rt==="ride"&&Gr){let s=performance.now()+16;for(;F.stepN<F.program.jump&&!F.over&&performance.now()<s;)F.step(1/120,null),ki.sample();if(F.stepN<F.program.jump&&!F.over){requestAnimationFrame(Vl);return}Gr=!1,Zd(),i=0}let r=F?.time;if(fw+=i,rt==="start"){let s=Math.ceil(lo);lo-=i,F.intro=$((lo-.5)/2.45,0,1),lo<=0?(rt="ride",Vr=0,Or("go"),$e("count",w("\u51FA\u53D1","GO"))):Math.ceil(lo)!==s&&($e("count",Math.ceil(lo)),Or("tick"))}else if(rt==="ride"){let s=wg();Vr=Math.min(.15,Vr+i*s);let o=Iu.read(),a=performance.now()+tw(i,Vr,s);for(;Vr>=1/120&&!F.over&&(Vr<2/120&&!F.directed&&!F.classic&&vi.beforeStep?.(F),F.step(1/120,F.example?F.example.input(F.stepN):hM(F,Et,o)),Zd(),vi.track(F),ki.sample(),Iu.advance(o,1/120,F.me.jumpLock),Vr-=1/120,!(Vr>=1/120&&performance.now()>=a)););(F.time>.67||F.crashView)&&$e("count",""),Lw(),ws(F,Et||F.mapPilot||!F.me.alive),F.over&&(Su=.84,ho("end"),$e("note",""),$e("count",""),ge("watching").hidden=!0)}else rt==="end"&&(Su-=i,Su<.55&&$e("count",Fn?w("\u7ED3\u675F","FINISH"):F.allies?w("\u83B7\u80DC","WIN"):w("\u51FA\u5C40","OUT")),Su<0&&CI());if(vr.tick(i),!vr.visible()&&rt!=="pause"&&rt!=="result"){let s=F&&F.time>r?F.time-r:i,o=vi.render(F,s,F?.crashView?0:ma,fw,F?.directed&&!F.intro?F.program.lens:null,rt==="ride"&&!F.directed&&!F.classic?Vr*120:1);TI(F,o,Ki[li]),!Au&&rt==="ride"&&F.time>.7&&!F.overview&&wg()===1?$d.frame(n,(performance.now()-e)/1e3):$d.suspend()}requestAnimationFrame(Vl)}Cw();var gr=new URLSearchParams(location.hash.slice(1)),yg=Ry.get(gr.get("watch")),Yd=Od.indexOf(gr.get("watch"));Yd<0&&Wr.setDifficulty(gr.get("difficulty"));var hw=Od.indexOf(gr.get("highlights")),_g=Od.indexOf(gr.get("replay"));if(gr.get("replay")==="team-3")ji(0),xr(tg,!0);else if(hw>=0)ji(hw),yw();else if(_g>=0)ji(_g),xr(Ul[_g],!0);else if(yg)ji(1),xr(!1,!0,yg.seed,yg);else if(Yd>=0){ji(Yd),Wr.setDifficulty(gr.get("difficulty"));let t=Number(gr.get("arena"));ti.has(t)&&Wr.select(t);let e=Number(gr.get("seed")),n=Number.isInteger(e)&&e>0&&e<=9999999,r=Yd===1&&n&&gr.get("hunters")==="original"?{mode:1,target:0}:n&&!xs.includes(gr.get("difficulty"))?{legacy:!0}:void 0;xr(!1,!0,n?e:void 0,r)}else vi.render(null,0,0,0);(F||ga.visible())&&(addEventListener("pointerdown",fo,{once:!0}),addEventListener("keydown",fo,{once:!0}));ge("loading").hidden=!0;pa=performance.now();requestAnimationFrame(Vl);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
