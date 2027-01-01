var Dt=["kestrel.json","swarm.json","forest.json","scans.json","foliage.webp","barkA.webp","barkA_n.webp","barkB.webp","barkB_n.webp","gLitter.webp","gLitter_n.webp","gMoss.webp","gMoss_n.webp","gMud.webp","gMud_n.webp","s_fern_02_map.webp","s_dead_tree_trunk_map.webp","s_dead_tree_trunk_nor.webp","s_rock_moss_set_02_map.webp","s_rock_moss_set_02_nor.webp","s_tree_stump_01_map.webp","s_tree_stump_01_nor.webp"];var Lt=["racer.json","rivals.json","bear.json","arena.json","drocks.json","dSand.webp","dSand_n.webp","dDune.webp","dDune_n.webp","dCliffT.webp","dCliffT_n.webp","dRock.webp","dRock_n.webp","s_drone_rock_02_map.webp","s_drone_rock_02_nor.webp","s_quiver_tree_02_map.webp","s_quiver_tree_02_nor.webp","s_boulder_02_map.webp","s_boulder_02_nor.webp","s_boulder_03_map.webp","s_boulder_03_nor.webp"];var Ft={"kestrel.json":682204,"swarm.json":1114112,"forest.json":419172,"scans.json":152485,"foliage.webp":223142,"barkA.webp":45632,"barkA_n.webp":61758,"barkB.webp":29926,"barkB_n.webp":31640,"gLitter.webp":56608,"gLitter_n.webp":87474,"gMoss.webp":74122,"gMoss_n.webp":85812,"gMud.webp":31048,"gMud_n.webp":81880,"s_fern_02_map.webp":30094,"s_dead_tree_trunk_map.webp":19470,"s_dead_tree_trunk_nor.webp":48808,"s_rock_moss_set_02_map.webp":19798,"s_rock_moss_set_02_nor.webp":35572,"s_tree_stump_01_map.webp":36686,"s_tree_stump_01_nor.webp":76616,"racer.json":871440,"rivals.json":725860,"bear.json":623036,"arena.json":536384,"drocks.json":231684,"dSand.webp":16698,"dSand_n.webp":27816,"dDune.webp":30932,"dDune_n.webp":38440,"dCliffT.webp":25648,"dCliffT_n.webp":46182,"dRock.webp":48452,"dRock_n.webp":53764,"s_drone_rock_02_map.webp":25242,"s_drone_rock_02_nor.webp":37686,"s_quiver_tree_02_map.webp":26144,"s_quiver_tree_02_nor.webp":36760,"s_boulder_02_map.webp":44882,"s_boulder_02_nor.webp":41190,"s_boulder_03_map.webp":32122,"s_boulder_03_nor.webp":31868};var Zu=0,ml=1,$u=2;var os=1,Qu=2,$s=3,en=0,Zt=1,Tt=2,cs=0,Qs=1,gl=2,bl=3,xl=4,bo=5;var ls=100,ef=101,tf=102,nf=103,sf=104,rf=200,xo=201,af=202,of=203,vl=204,Kr=205,cf=206,lf=207,hf=208,uf=209,ff=210,df=211,pf=212,mf=213,gf=214,ja=0,Ka=1,Ja=2,Ls=3,Ya=4,Za=5,$a=6,Qa=7,_l=0,bf=1,xf=2,Fi=0,yl=1,Ml=2,Sl=3,wl=4,Tl=5,El=6,Al=7,nl="attached",vf="detached",Rl=300,hs=301,er=302,tr=303,vo=304,mi=1e3,Di=1001,Fs=1002,At=1003,_o=1004;var us=1005;var Mt=1006,ir=1007;var Ni=1008;var vi=1009,Cl=1010,Pl=1011,nr=1012,yo=1013,Ti=1014,hi=1015,ui=1016,Mo=1017,So=1018,fs=1020,Il=35902,Dl=35899,Ll=1021,Fl=1022,_i=1023,mn=1026,wn=1027,wo=1028,To=1029,zn=1030,Eo=1031;var Ao=1033,Jr=33776,Yr=33777,Zr=33778,$r=33779,Ro=35840,Co=35841,Po=35842,Io=35843,Do=36196,Lo=37492,Fo=37496,No=37488,Uo=37489,Qr=37490,Oo=37491,ko=37808,Bo=37809,zo=37810,Ho=37811,Go=37812,Vo=37813,Wo=37814,qo=37815,Xo=37816,jo=37817,Ko=37818,Jo=37819,Yo=37820,Zo=37821,$o=36492,Qo=36494,ec=36495,tc=36283,ic=36284,ea=36285,nc=36286;var es=2300,ts=2301,qa=2302,sl=2303,rl=2400,al=2401,ol=2402,_f=2500;var Nl=0,ta=1,sr=2,yf=3200,Ul=3201;var sc=0,Mf=1,Xi="",pt="srgb",Yt="srgb-linear",Tr="linear",nt="srgb";var Xa=7680;var Sf=519,wf=512,Tf=513,Ef=514,Ol=515,Af=516,Rf=517,kl=518,Bl=519,zl=35044,Hl=35048;var Gl="300 es",Li=2e3,Ns=2001;function rp(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function ap(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Us(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Cf(){let r=Us("canvas");return r.style.display="block",r}var uu={},Os=null;function Er(...r){let e="THREE."+r.shift();Os?Os("log",e,...r):console.log(e,...r)}function Pf(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Ae(...r){r=Pf(r);let e="THREE."+r.shift();if(Os)Os("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function Oe(...r){r=Pf(r);let e="THREE."+r.shift();if(Os)Os("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function Qn(...r){let e=r.join(" ");e in uu||(uu[e]=!0,Ae(...r))}function If(r,e,t){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Df={[ja]:ja,[Ja]:$a,[Ya]:Ya,[Ls]:Za,[Ka]:Ka,[$a]:Ja,[Qa]:Qa,[Za]:Ls},Zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let s=n.indexOf(t);s!==-1&&n.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,e);e.target=null}}},ii=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fu=1234567,Sr=Math.PI/180,is=180/Math.PI;function tn(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ii[r&255]+ii[r>>8&255]+ii[r>>16&255]+ii[r>>24&255]+"-"+ii[e&255]+ii[e>>8&255]+"-"+ii[e>>16&15|64]+ii[e>>24&255]+"-"+ii[t&63|128]+ii[t>>8&255]+"-"+ii[t>>16&255]+ii[t>>24&255]+ii[i&255]+ii[i>>8&255]+ii[i>>16&255]+ii[i>>24&255]).toLowerCase()}function je(r,e,t){return Math.max(e,Math.min(t,r))}function Vl(r,e){return(r%e+e)%e}function op(r,e,t,i,n){return i+(r-e)*(n-i)/(t-e)}function cp(r,e,t){return r!==e?(t-r)/(e-r):0}function wr(r,e,t){return(1-t)*r+t*e}function lp(r,e,t,i){return wr(r,e,1-Math.exp(-t*i))}function hp(r,e=1){return e-Math.abs(Vl(r,e*2)-e)}function up(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function fp(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function dp(r,e){return r+Math.floor(Math.random()*(e-r+1))}function pp(r,e){return r+Math.random()*(e-r)}function mp(r){return r*(.5-Math.random())}function gp(r){r!==void 0&&(fu=r);let e=fu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function bp(r){return r*Sr}function xp(r){return r*is}function vp(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function _p(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Wl(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function yp(r,e,t,i,n){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+i)/2),u=a((e+i)/2),h=s((e-i)/2),f=a((e-i)/2),d=s((i-e)/2),g=a((i-e)/2);switch(n){case"XYX":r.set(o*u,l*h,l*f,o*c);break;case"YZY":r.set(l*f,o*u,l*h,o*c);break;case"ZXZ":r.set(l*h,l*f,o*u,o*c);break;case"XZX":r.set(o*u,l*g,l*d,o*c);break;case"YXY":r.set(l*d,o*u,l*g,o*c);break;case"ZYZ":r.set(l*g,l*d,o*u,o*c);break;default:Ae("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function rc(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ql(r,e){if(e.constructor===Float32Array)return r;let t=rc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function Xl(r,e){if(e.constructor===Float32Array)return r;let t=rc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}var ac={DEG2RAD:Sr,RAD2DEG:is,generateUUID:tn,clamp:je,euclideanModulo:Vl,mapLinear:op,inverseLerp:cp,lerp:wr,damp:lp,pingpong:hp,smoothstep:up,smootherstep:fp,randInt:dp,randFloat:pp,randFloatSpread:mp,seededRandom:gp,degToRad:bp,radToDeg:xp,isPowerOfTwo:vp,ceilPowerOfTwo:_p,floorPowerOfTwo:Wl,setQuaternionFromProperEuler:yp,normalize:Xl,denormalize:ql},Re=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*n+e.x,this.y=s*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ot=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,a,o){let l=i[n+0],c=i[n+1],u=i[n+2],h=i[n+3],f=s[a+0],d=s[a+1],g=s[a+2],b=s[a+3];if(h!==b||l!==f||c!==d||u!==g){let p=l*f+c*d+u*g+h*b;p<0&&(f=-f,d=-d,g=-g,b=-b,p=-p);let m=1-o;if(p<.9995){let v=Math.acos(p),y=Math.sin(v);m=Math.sin(m*v)/y,o=Math.sin(o*v)/y,l=l*m+f*o,c=c*m+d*o,u=u*m+g*o,h=h*m+b*o}else{l=l*m+f*o,c=c*m+d*o,u=u*m+g*o,h=h*m+b*o;let v=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=v,c*=v,u*=v,h*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,n,s,a){let o=i[n],l=i[n+1],c=i[n+2],u=i[n+3],h=s[a],f=s[a+1],d=s[a+2],g=s[a+3];return e[t]=o*g+u*h+l*d-c*f,e[t+1]=l*g+u*f+c*h-o*d,e[t+2]=c*g+u*d+o*f-l*h,e[t+3]=u*g-o*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(n/2),h=o(s/2),f=l(i/2),d=l(n/2),g=l(s/2);switch(a){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:Ae("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(a-n)*d}else if(i>o&&i>h){let d=2*Math.sqrt(1+i-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(n+a)/d,this._z=(s+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-i-h);this._w=(s-c)/d,this._x=(n+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-i-o);this._w=(a-n)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+n*c-s*l,this._y=n*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-n*o,this._w=a*u-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,n=-n,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(du.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(du.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*n-o*i),u=2*(o*t-s*n),h=2*(s*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-s*h,this.z=n+l*h+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Lc.copy(this).projectOnVector(e),this.sub(Lc)}reflect(e){return this.sub(Lc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Lc=new N,du=new Ot,ke=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,n,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c)}set(e,t,i,n,s,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=n,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],g=i[8],b=n[0],p=n[3],m=n[6],v=n[1],y=n[4],_=n[7],M=n[2],S=n[5],x=n[8];return s[0]=a*b+o*v+l*M,s[3]=a*p+o*y+l*S,s[6]=a*m+o*_+l*x,s[1]=c*b+u*v+h*M,s[4]=c*p+u*y+h*S,s[7]=c*m+u*_+h*x,s[2]=f*b+d*v+g*M,s[5]=f*p+d*y+g*S,s[8]=f*m+d*_+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*s*u+i*o*l+n*s*c-n*a*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*s,d=c*s-a*l,g=t*h+i*f+n*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=h*b,e[1]=(n*c-u*i)*b,e[2]=(o*i-n*a)*b,e[3]=f*b,e[4]=(u*t-n*l)*b,e[5]=(n*s-o*t)*b,e[6]=d*b,e[7]=(i*l-c*t)*b,e[8]=(a*t-i*s)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-n*c,n*l,-n*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fc.makeScale(e,t)),this}rotate(e){return Qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fc.makeRotation(-e)),this}translate(e,t){return Qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Fc=new ke,pu=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mu=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mp(){let r={enabled:!0,workingColorSpace:Yt,spaces:{},convert:function(n,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===nt&&(n.r=pn(n.r),n.g=pn(n.g),n.b=pn(n.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===nt&&(n.r=Ds(n.r),n.g=Ds(n.g),n.b=Ds(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Xi?Tr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[Yt]:{primaries:e,whitePoint:i,transfer:Tr,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:e,whitePoint:i,transfer:nt,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}}),r}var qe=Mp();function pn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ds(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var xs,eo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{xs===void 0&&(xs=Us("canvas")),xs.width=e.width,xs.height=e.height;let n=xs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=xs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Us("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=pn(s[a]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(pn(t[i]/255)*255):t[i]=pn(t[i]);return{data:t,width:e.width,height:e.height}}else return Ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Sp=0,ks=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=tn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(Nc(n[a].image)):s.push(Nc(n[a]))}else s=Nc(n);i.url=s}return t||(e.images[this.uuid]=i),i}};function Nc(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?eo.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Ae("Texture: Unable to serialize Texture."),{})}var wp=0,Uc=new N,St=class r extends Zi{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=Di,n=Di,s=Mt,a=Ni,o=_i,l=vi,c=r.DEFAULT_ANISOTROPY,u=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=tn(),this.name="",this.source=new ks(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uc).x}get height(){return this.source.getSize(Uc).y}get depth(){return this.source.getSize(Uc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ae(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){Ae(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mi:e.x=e.x-Math.floor(e.x);break;case Di:e.x=e.x<0?0:1;break;case Fs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case mi:e.y=e.y-Math.floor(e.y);break;case Di:e.y=e.y<0?0:1;break;case Fs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};St.DEFAULT_IMAGE=null;St.DEFAULT_MAPPING=Rl;St.DEFAULT_ANISOTROPY=1;var Ze=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],b=l[2],p=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-b)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+b)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,_=(d+1)/2,M=(m+1)/2,S=(u+f)/4,x=(h+b)/4,w=(g+p)/4;return y>_&&y>M?y<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(y),n=S/i,s=x/i):_>M?_<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(_),i=S/n,s=w/n):M<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(M),i=x/s,n=w/s),this.set(i,n,s,t),this}let v=Math.sqrt((p-g)*(p-g)+(h-b)*(h-b)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(h-b)/v,this.z=(f-u)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},to=class extends Zi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ze(0,0,e,t),this.scissorTest=!1,this.viewport=new Ze(0,0,e,t),this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=new St({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Mt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ks(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rt=class extends to{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ar=class extends St{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=At,this.minFilter=At,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var io=class extends St{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=At,this.minFilter=At,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ce=class r{static{this.prototype.isMatrix4=!0}constructor(e,t,i,n,s,a,o,l,c,u,h,f,d,g,b,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c,u,h,f,d,g,b,p)}set(e,t,i,n,s,a,o,l,c,u,h,f,d,g,b,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=n,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=g,m[11]=b,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,n=1/vs.setFromMatrixColumn(e,0).length(),s=1/vs.setFromMatrixColumn(e,1).length(),a=1/vs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=a*u,d=a*h,g=o*u,b=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+g*c,t[5]=f-b*c,t[9]=-o*l,t[2]=b-f*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,g=c*u,b=c*h;t[0]=f+b*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=d*o-g,t[6]=b+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,g=c*u,b=c*h;t[0]=f-b*o,t[4]=-a*h,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*u,t[9]=b-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*u,d=a*h,g=o*u,b=o*h;t[0]=l*u,t[4]=g*c-d,t[8]=f*c+b,t[1]=l*h,t[5]=b*c+f,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,g=o*l,b=o*c;t[0]=l*u,t[4]=b-f*h,t[8]=g*h+d,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*h+g,t[10]=f-b*h}else if(e.order==="XZY"){let f=a*l,d=a*c,g=o*l,b=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+b,t[5]=a*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=o*u,t[10]=b*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Tp,e,Ep)}lookAt(e,t,i){let n=this.elements;return yi.subVectors(e,t),yi.lengthSq()===0&&(yi.z=1),yi.normalize(),Pn.crossVectors(i,yi),Pn.lengthSq()===0&&(Math.abs(i.z)===1?yi.x+=1e-4:yi.z+=1e-4,yi.normalize(),Pn.crossVectors(i,yi)),Pn.normalize(),_a.crossVectors(yi,Pn),n[0]=Pn.x,n[4]=_a.x,n[8]=yi.x,n[1]=Pn.y,n[5]=_a.y,n[9]=yi.y,n[2]=Pn.z,n[6]=_a.z,n[10]=yi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],g=i[2],b=i[6],p=i[10],m=i[14],v=i[3],y=i[7],_=i[11],M=i[15],S=n[0],x=n[4],w=n[8],P=n[12],C=n[1],D=n[5],U=n[9],L=n[13],R=n[2],k=n[6],G=n[10],B=n[14],Z=n[3],W=n[7],Q=n[11],te=n[15];return s[0]=a*S+o*C+l*R+c*Z,s[4]=a*x+o*D+l*k+c*W,s[8]=a*w+o*U+l*G+c*Q,s[12]=a*P+o*L+l*B+c*te,s[1]=u*S+h*C+f*R+d*Z,s[5]=u*x+h*D+f*k+d*W,s[9]=u*w+h*U+f*G+d*Q,s[13]=u*P+h*L+f*B+d*te,s[2]=g*S+b*C+p*R+m*Z,s[6]=g*x+b*D+p*k+m*W,s[10]=g*w+b*U+p*G+m*Q,s[14]=g*P+b*L+p*B+m*te,s[3]=v*S+y*C+_*R+M*Z,s[7]=v*x+y*D+_*k+M*W,s[11]=v*w+y*U+_*G+M*Q,s[15]=v*P+y*L+_*B+M*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],b=e[7],p=e[11],m=e[15],v=l*d-c*f,y=o*d-c*h,_=o*f-l*h,M=a*d-c*u,S=a*f-l*u,x=a*h-o*u;return t*(b*v-p*y+m*_)-i*(g*v-p*M+m*S)+n*(g*y-b*M+m*x)-s*(g*_-b*S+p*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(s*u-o*l)+n*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],b=e[13],p=e[14],m=e[15],v=t*o-i*a,y=t*l-n*a,_=t*c-s*a,M=i*l-n*o,S=i*c-s*o,x=n*c-s*l,w=u*b-h*g,P=u*p-f*g,C=u*m-d*g,D=h*p-f*b,U=h*m-d*b,L=f*m-d*p,R=v*L-y*U+_*D+M*C-S*P+x*w;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/R;return e[0]=(o*L-l*U+c*D)*k,e[1]=(n*U-i*L-s*D)*k,e[2]=(b*x-p*S+m*M)*k,e[3]=(f*S-h*x-d*M)*k,e[4]=(l*C-a*L-c*P)*k,e[5]=(t*L-n*C+s*P)*k,e[6]=(p*_-g*x-m*y)*k,e[7]=(u*x-f*_+d*y)*k,e[8]=(a*U-o*C+c*w)*k,e[9]=(i*C-t*U-s*w)*k,e[10]=(g*S-b*_+m*v)*k,e[11]=(h*_-u*S-d*v)*k,e[12]=(o*P-a*D-l*w)*k,e[13]=(t*D-i*P+n*w)*k,e[14]=(b*y-g*M-p*v)*k,e[15]=(u*M-h*y+f*v)*k,this}scale(e){let t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,u*o+i,u*l-n*a,0,c*l-n*o,u*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,a){return this.set(1,i,s,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,h=o+o,f=s*c,d=s*u,g=s*h,b=a*u,p=a*h,m=o*h,v=l*c,y=l*u,_=l*h,M=i.x,S=i.y,x=i.z;return n[0]=(1-(b+m))*M,n[1]=(d+_)*M,n[2]=(g-y)*M,n[3]=0,n[4]=(d-_)*S,n[5]=(1-(f+m))*S,n[6]=(p+v)*S,n[7]=0,n[8]=(g+y)*x,n[9]=(p-v)*x,n[10]=(1-(f+b))*x,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=vs.set(n[0],n[1],n[2]).length(),o=vs.set(n[4],n[5],n[6]).length(),l=vs.set(n[8],n[9],n[10]).length();s<0&&(a=-a),zi.copy(this);let c=1/a,u=1/o,h=1/l;return zi.elements[0]*=c,zi.elements[1]*=c,zi.elements[2]*=c,zi.elements[4]*=u,zi.elements[5]*=u,zi.elements[6]*=u,zi.elements[8]*=h,zi.elements[9]*=h,zi.elements[10]*=h,t.setFromRotationMatrix(zi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,n,s,a,o=Li,l=!1){let c=this.elements,u=2*s/(t-e),h=2*s/(i-n),f=(t+e)/(t-e),d=(i+n)/(i-n),g,b;if(l)g=s/(a-s),b=a*s/(a-s);else if(o===Li)g=-(a+s)/(a-s),b=-2*a*s/(a-s);else if(o===Ns)g=-a/(a-s),b=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,n,s,a,o=Li,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-n),f=-(t+e)/(t-e),d=-(i+n)/(i-n),g,b;if(l)g=1/(a-s),b=a/(a-s);else if(o===Li)g=-2/(a-s),b=-(a+s)/(a-s);else if(o===Ns)g=-1/(a-s),b=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},vs=new N,zi=new Ce,Tp=new N(0,0,0),Ep=new N(1,1,1),Pn=new N,_a=new N,yi=new N,gu=new Ce,bu=new Ot,ci=class r{constructor(e=0,t=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,s=n[0],a=n[4],o=n[8],l=n[1],c=n[5],u=n[9],h=n[2],f=n[6],d=n[10];switch(t){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ae("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return gu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bu.setFromEuler(this),this.setFromQuaternion(bu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ci.DEFAULT_ORDER="XYZ";var Rr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ap=0,xu=new N,_s=new Ot,cn=new Ce,ya=new N,pr=new N,Rp=new N,Cp=new Ot,vu=new N(1,0,0),_u=new N(0,1,0),yu=new N(0,0,1),Mu={type:"added"},Pp={type:"removed"},ys={type:"childadded",child:null},Oc={type:"childremoved",child:null},_t=class r extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=tn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new N,t=new ci,i=new Ot,n=new N(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ce},normalMatrix:{value:new ke}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.multiply(_s),this}rotateOnWorldAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.premultiply(_s),this}rotateX(e){return this.rotateOnAxis(vu,e)}rotateY(e){return this.rotateOnAxis(_u,e)}rotateZ(e){return this.rotateOnAxis(yu,e)}translateOnAxis(e,t){return xu.copy(e).applyQuaternion(this.quaternion),this.position.add(xu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vu,e)}translateY(e){return this.translateOnAxis(_u,e)}translateZ(e){return this.translateOnAxis(yu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(cn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ya.copy(e):ya.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cn.lookAt(pr,ya,this.up):cn.lookAt(ya,pr,this.up),this.quaternion.setFromRotationMatrix(cn),n&&(cn.extractRotation(n.matrixWorld),_s.setFromRotationMatrix(cn),this.quaternion.premultiply(_s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Oe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mu),ys.child=e,this.dispatchEvent(ys),ys.child=null):Oe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pp),Oc.child=e,this.dispatchEvent(Oc),Oc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),cn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),cn.multiply(e.parent.matrixWorld)),e.applyMatrix4(cn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mu),ys.child=e,this.dispatchEvent(ys),ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,e,Rp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,Cp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,n=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*n,s[13]+=i-s[1]*t-s[5]*i-s[9]*n,s[14]+=n-s[2]*t-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));n.material=o}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};_t.DEFAULT_UP=new N(0,1,0);_t.DEFAULT_MATRIX_AUTO_UPDATE=!0;_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var it=class extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ip={type:"move"},Bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new it,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new it,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new it,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let p=t.getJointPose(b,i),m=this._getHandJoint(c,b);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ip)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new it;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},In={h:0,s:0,l:0},Ma={h:0,s:0,l:0};function kc(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var ve=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,qe.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=qe.workingColorSpace){if(e=Vl(e,1),t=je(t,0,1),i=je(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=kc(a,s,e+1/3),this.g=kc(a,s,e),this.b=kc(a,s,e-1/3)}return qe.colorSpaceToWorking(this,n),this}setStyle(e,t=pt){function i(s){s!==void 0&&parseFloat(s)<1&&Ae("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ae("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Ae("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){let i=Lf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ae("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pn(e.r),this.g=pn(e.g),this.b=pn(e.b),this}copyLinearToSRGB(e){return this.r=Ds(e.r),this.g=Ds(e.g),this.b=Ds(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return qe.workingToColorSpace(ni.copy(this),e),Math.round(je(ni.r*255,0,255))*65536+Math.round(je(ni.g*255,0,255))*256+Math.round(je(ni.b*255,0,255))}getHexString(e=pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.workingToColorSpace(ni.copy(this),t);let i=ni.r,n=ni.g,s=ni.b,a=Math.max(i,n,s),o=Math.min(i,n,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(n-s)/h+(n<s?6:0);break;case n:l=(s-i)/h+2;break;case s:l=(i-n)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=qe.workingColorSpace){return qe.workingToColorSpace(ni.copy(this),t),e.r=ni.r,e.g=ni.g,e.b=ni.b,e}getStyle(e=pt){qe.workingToColorSpace(ni.copy(this),e);let t=ni.r,i=ni.g,n=ni.b;return e!==pt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(In),this.setHSL(In.h+e,In.s+t,In.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(In),e.getHSL(Ma);let i=wr(In.h,Ma.h,t),n=wr(In.s,Ma.s,t),s=wr(In.l,Ma.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ni=new ve;ve.NAMES=Lf;var ns=class extends _t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Hi=new N,ln=new N,Bc=new N,hn=new N,Ms=new N,Ss=new N,Su=new N,zc=new N,Hc=new N,Gc=new N,Vc=new Ze,Wc=new Ze,qc=new Ze,Un=class r{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),Hi.subVectors(e,t),n.cross(Hi);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){Hi.subVectors(n,t),ln.subVectors(i,t),Bc.subVectors(e,t);let a=Hi.dot(Hi),o=Hi.dot(ln),l=Hi.dot(Bc),c=ln.dot(ln),u=ln.dot(Bc),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;let f=1/h,d=(c*l-o*u)*f,g=(a*u-o*l)*f;return s.set(1-d-g,g,d)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,hn)===null?!1:hn.x>=0&&hn.y>=0&&hn.x+hn.y<=1}static getInterpolation(e,t,i,n,s,a,o,l){return this.getBarycoord(e,t,i,n,hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,hn.x),l.addScaledVector(a,hn.y),l.addScaledVector(o,hn.z),l)}static getInterpolatedAttribute(e,t,i,n,s,a){return Vc.setScalar(0),Wc.setScalar(0),qc.setScalar(0),Vc.fromBufferAttribute(e,t),Wc.fromBufferAttribute(e,i),qc.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(Vc,s.x),a.addScaledVector(Wc,s.y),a.addScaledVector(qc,s.z),a}static isFrontFacing(e,t,i,n){return Hi.subVectors(i,t),ln.subVectors(e,t),Hi.cross(ln).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hi.subVectors(this.c,this.b),ln.subVectors(this.a,this.b),Hi.cross(ln).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,s){return r.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,s=this.c,a,o;Ms.subVectors(n,i),Ss.subVectors(s,i),zc.subVectors(e,i);let l=Ms.dot(zc),c=Ss.dot(zc);if(l<=0&&c<=0)return t.copy(i);Hc.subVectors(e,n);let u=Ms.dot(Hc),h=Ss.dot(Hc);if(u>=0&&h<=u)return t.copy(n);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(Ms,a);Gc.subVectors(e,s);let d=Ms.dot(Gc),g=Ss.dot(Gc);if(g>=0&&d<=g)return t.copy(s);let b=d*c-l*g;if(b<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Ss,o);let p=u*g-d*h;if(p<=0&&h-u>=0&&d-g>=0)return Su.subVectors(s,n),o=(h-u)/(h-u+(d-g)),t.copy(n).addScaledVector(Su,o);let m=1/(p+b+f);return a=b*m,o=f*m,t.copy(i).addScaledVector(Ms,a).addScaledVector(Ss,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Si=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Gi):Gi.fromBufferAttribute(s,a),Gi.applyMatrix4(e.matrixWorld),this.expandByPoint(Gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Sa.copy(i.boundingBox)),Sa.applyMatrix4(e.matrixWorld),this.union(Sa)}let n=e.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gi),Gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(mr),wa.subVectors(this.max,mr),ws.subVectors(e.a,mr),Ts.subVectors(e.b,mr),Es.subVectors(e.c,mr),Dn.subVectors(Ts,ws),Ln.subVectors(Es,Ts),Jn.subVectors(ws,Es);let t=[0,-Dn.z,Dn.y,0,-Ln.z,Ln.y,0,-Jn.z,Jn.y,Dn.z,0,-Dn.x,Ln.z,0,-Ln.x,Jn.z,0,-Jn.x,-Dn.y,Dn.x,0,-Ln.y,Ln.x,0,-Jn.y,Jn.x,0];return!Xc(t,ws,Ts,Es,wa)||(t=[1,0,0,0,1,0,0,0,1],!Xc(t,ws,Ts,Es,wa))?!1:(Ta.crossVectors(Dn,Ln),t=[Ta.x,Ta.y,Ta.z],Xc(t,ws,Ts,Es,wa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(un),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},un=[new N,new N,new N,new N,new N,new N,new N,new N],Gi=new N,Sa=new Si,ws=new N,Ts=new N,Es=new N,Dn=new N,Ln=new N,Jn=new N,mr=new N,wa=new N,Ta=new N,Yn=new N;function Xc(r,e,t,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){Yn.fromArray(r,s);let o=n.x*Math.abs(Yn.x)+n.y*Math.abs(Yn.y)+n.z*Math.abs(Yn.z),l=e.dot(Yn),c=t.dot(Yn),u=i.dot(Yn);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Nt=new N,Ea=new Re,Dp=0,ot=class extends Zi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=zl,this.updateRanges=[],this.gpuType=hi,this.version=0,this._normalizationScale=e!==void 0?rc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXY(t,Ea.x,Ea.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ql(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Xl(e,this.array)}};var Cr=class extends ot{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Pr=class extends ot{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Et=class extends ot{constructor(e,t,i){super(new Float32Array(e),t,i)}},Lp=new Si,gr=new N,jc=new N,gi=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Lp.setFromPoints(e).getCenter(i);let n=0;for(let s=0,a=e.length;s<a;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gr.subVectors(e,this.center);let t=gr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(gr,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gr.copy(e.center).add(jc)),this.expandByPoint(gr.copy(e.center).sub(jc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Fp=0,Ii=new Ce,Kc=new _t,As=new N,Mi=new Si,br=new Si,qt=new N,Ct=class r extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=tn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rp(e)?Pr:Cr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ke().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ii.makeRotationFromQuaternion(e),this.applyMatrix4(Ii),this}rotateX(e){return Ii.makeRotationX(e),this.applyMatrix4(Ii),this}rotateY(e){return Ii.makeRotationY(e),this.applyMatrix4(Ii),this}rotateZ(e){return Ii.makeRotationZ(e),this.applyMatrix4(Ii),this}translate(e,t,i){return Ii.makeTranslation(e,t,i),this.applyMatrix4(Ii),this}scale(e,t,i){return Ii.makeScale(e,t,i),this.applyMatrix4(Ii),this}lookAt(e){return Kc.lookAt(e),Kc.updateMatrix(),this.applyMatrix4(Kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(As).negate(),this.translate(As.x,As.y,As.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,s=e.length;n<s;n++){let a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Et(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&Ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let s=t[i];Mi.setFromBufferAttribute(s),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,Mi.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,Mi.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(Mi.min),this.boundingBox.expandByPoint(Mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let i=this.boundingSphere.center;if(Mi.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];br.setFromBufferAttribute(o),this.morphTargetsRelative?(qt.addVectors(Mi.min,br.min),Mi.expandByPoint(qt),qt.addVectors(Mi.max,br.max),Mi.expandByPoint(qt)):(Mi.expandByPoint(br.min),Mi.expandByPoint(br.max))}Mi.getCenter(i);let n=0;for(let s=0,a=e.count;s<a;s++)qt.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(qt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)qt.fromBufferAttribute(o,c),l&&(As.fromBufferAttribute(e,c),qt.add(As)),n=Math.max(n,i.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,n=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ot(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new N,l[P]=new N;let u=new N,h=new N,f=new N,d=new Re,g=new Re,b=new Re,p=new N,m=new N;function v(P,C,D){c[P]=c[C]=c[D]=1,u.fromBufferAttribute(i,P),h.fromBufferAttribute(i,C),f.fromBufferAttribute(i,D),d.fromBufferAttribute(s,P),g.fromBufferAttribute(s,C),b.fromBufferAttribute(s,D),h.sub(u),f.sub(u),g.sub(d),b.sub(d);let U=1/(g.x*b.y-b.x*g.y);isFinite(U)&&(p.copy(h).multiplyScalar(b.y).addScaledVector(f,-g.y).multiplyScalar(U),m.copy(f).multiplyScalar(g.x).addScaledVector(h,-b.x).multiplyScalar(U),o[P].add(p),o[C].add(p),o[D].add(p),l[P].add(m),l[C].add(m),l[D].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let P=0,C=y.length;P<C;++P){let D=y[P],U=D.start,L=D.count;for(let R=U,k=U+L;R<k;R+=3)v(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let _=new N,M=new N,S=new N,x=new N;function w(P){S.fromBufferAttribute(n,P),x.copy(S);let C=o[P];_.copy(C),_.sub(S.multiplyScalar(S.dot(C))).normalize(),M.crossVectors(x,C);let U=M.dot(l[P])<0?-1:1;a.setXYZW(P,_.x,_.y,_.z,U)}for(let P=0,C=i.count;P<C;++P)c[P]&&w(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new ot(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let n=new N,s=new N,a=new N,o=new N,l=new N,c=new N,u=new N,h=new N;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),b=e.getX(f+1),p=e.getX(f+2);n.fromBufferAttribute(t,g),s.fromBufferAttribute(t,b),a.fromBufferAttribute(t,p),u.subVectors(a,s),h.subVectors(n,s),u.cross(h),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,p),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)n.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,s),h.subVectors(n,s),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),d=0,g=0;for(let b=0,p=l.length;b<p;b++){o.isInterleavedBufferAttribute?d=l[b]*o.data.stride+o.offset:d=l[b]*u;for(let m=0;m<u;m++)f[g++]=c[d++]}return new ot(f,u,h)}if(this.index===null)return Ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=e(l,i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(n[l]=u,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let n=e.attributes;for(let c in n){let u=n[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},zs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=zl,this.updateRanges=[],this.version=0,this.uuid=tn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,s=this.stride;n<s;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=wu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=wu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function wu(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=tn()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}var oi=new N,Hs=class r{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n,this._normalizationScale=e!==void 0?rc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)oi.fromBufferAttribute(this,t),oi.applyMatrix4(e),this.setXYZ(t,oi.x,oi.y,oi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)oi.fromBufferAttribute(this,t),oi.applyNormalMatrix(e),this.setXYZ(t,oi.x,oi.y,oi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)oi.fromBufferAttribute(this,t),oi.transformDirection(e),this.setXYZ(t,oi.x,oi.y,oi.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Er("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return new ot(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Er("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ql(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Xl(e,this.data.array)}},Jc=new N,Np=new N,Up=new ke,Vi=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=Jc.subVectors(i,t).cross(Np.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let n=e.delta(Jc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Up.getNormalMatrix(e),n=this.coplanarPoint(Jc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Op=0,bi=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=tn(),this.name="",this.type="Material",this.blending=Qs,this.side=en,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vl,this.blendDst=Kr,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ve(0,0,0),this.blendAlpha=0,this.depthFunc=Ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xa,this.stencilZFail=Xa,this.stencilZPass=Xa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ae(`Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){Ae(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=n(e.textures),a=n(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Vi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Re().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var fn=new N,Yc=new N,Aa=new N,Ra=new N,ss=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fn.copy(this.origin).addScaledVector(this.direction,t),fn.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Yc.copy(e).add(t).multiplyScalar(.5),Aa.copy(t).sub(e).normalize(),Ra.copy(this.origin).sub(Yc);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Aa),o=Ra.dot(this.direction),l=-Ra.dot(Aa),c=Ra.lengthSq(),u=Math.abs(1-a*a),h,f,d,g;if(u>0)if(h=a*l-o,f=a*o-l,g=s*u,h>=0)if(f>=-g)if(f<=g){let b=1/u;h*=b,f*=b,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-a*s+o)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(a*s+o)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=a>0?-s:s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),n&&n.copy(Yc).addScaledVector(Aa,f),d}intersectSphere(e,t){if(e.radius<0)return null;fn.subVectors(e.center,this.origin);let i=fn.dot(this.direction),n=fn.dot(fn)-i*i,s=e.radius*e.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,n=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,n=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||s>n||((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,fn)!==null}intersectTriangle(e,t,i,n,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,f=e.y-a.y,d=e.z-a.z,g=t.x-a.x,b=t.y-a.y,p=t.z-a.z,m=i.x-a.x,v=i.y-a.y,y=i.z-a.z,_=Math.abs(l),M=Math.abs(c),S=Math.abs(u),x,w,P,C,D,U,L,R,k,G,B,Z;if(_>=M&&_>=S?(P=l,U=h,k=g,Z=m,l>=0?(x=c,w=u,C=f,D=d,L=b,R=p,G=v,B=y):(x=u,w=c,C=d,D=f,L=p,R=b,G=y,B=v)):M>=S?(P=c,U=f,k=b,Z=v,c>=0?(x=u,w=l,C=d,D=h,L=p,R=g,G=y,B=m):(x=l,w=u,C=h,D=d,L=g,R=p,G=m,B=y)):(P=u,U=d,k=p,Z=y,u>=0?(x=l,w=c,C=h,D=f,L=g,R=b,G=m,B=v):(x=c,w=l,C=f,D=h,L=b,R=g,G=v,B=m)),P===0)return null;let W=x/P,Q=w/P,te=1/P,_e=C-W*U,Ue=D-Q*U,J=L-W*k,ne=R-Q*k,pe=G-W*Z,Te=B-Q*Z,me=pe*ne-Te*J,He=_e*Te-Ue*pe,Pt=J*Ue-ne*_e;if(n){if(me<0||He<0||Pt<0)return null}else if((me<0||He<0||Pt<0)&&(me>0||He>0||Pt>0))return null;let Ne=me+He+Pt;if(Ne===0)return null;let rt=te*(me*U+He*k+Pt*Z);return(Ne>0?rt<0:rt>0)?null:this.at(rt/Ne,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wt=class extends bi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=_l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Tu=new Ce,Zn=new ss,Ca=new gi,Eu=new N,Pa=new N,Ia=new N,Da=new N,Zc=new N,La=new N,Au=new N,Fa=new N,st=class extends _t{constructor(e=new Ct,t=new wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(s&&o){La.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=o[l],h=s[l];u!==0&&(Zc.fromBufferAttribute(h,e),a?La.addScaledVector(Zc,u):La.addScaledVector(Zc.sub(t),u))}t.add(La)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ca.copy(i.boundingSphere),Ca.applyMatrix4(s),Zn.copy(e.ray).recast(e.near),!(Ca.containsPoint(Zn.origin)===!1&&(Zn.intersectSphere(Ca,Eu)===null||Zn.origin.distanceToSquared(Eu)>(e.far-e.near)**2))&&(Tu.copy(s).invert(),Zn.copy(e.ray).applyMatrix4(Tu),!(i.boundingBox!==null&&Zn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Zn)))}_computeIntersections(e,t,i){let n,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=f.length;g<b;g++){let p=f[g],m=a[p.materialIndex],v=Math.max(p.start,d.start),y=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let _=v,M=y;_<M;_+=3){let S=o.getX(_),x=o.getX(_+1),w=o.getX(_+2);n=Na(this,m,e,i,c,u,h,S,x,w),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=p.materialIndex,t.push(n))}}else{let g=Math.max(0,d.start),b=Math.min(o.count,d.start+d.count);for(let p=g,m=b;p<m;p+=3){let v=o.getX(p),y=o.getX(p+1),_=o.getX(p+2);n=Na(this,a,e,i,c,u,h,v,y,_),n&&(n.faceIndex=Math.floor(p/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,b=f.length;g<b;g++){let p=f[g],m=a[p.materialIndex],v=Math.max(p.start,d.start),y=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let _=v,M=y;_<M;_+=3){let S=_,x=_+1,w=_+2;n=Na(this,m,e,i,c,u,h,S,x,w),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=p.materialIndex,t.push(n))}}else{let g=Math.max(0,d.start),b=Math.min(l.count,d.start+d.count);for(let p=g,m=b;p<m;p+=3){let v=p,y=p+1,_=p+2;n=Na(this,a,e,i,c,u,h,v,y,_),n&&(n.faceIndex=Math.floor(p/3),t.push(n))}}}};function kp(r,e,t,i,n,s,a,o){let l;if(e.side===Zt?l=i.intersectTriangle(a,s,n,!0,o):l=i.intersectTriangle(n,s,a,e.side===en,o),l===null)return null;Fa.copy(o),Fa.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(Fa);return c<t.near||c>t.far?null:{distance:c,point:Fa.clone(),object:r}}function Na(r,e,t,i,n,s,a,o,l,c){r.getVertexPosition(o,Pa),r.getVertexPosition(l,Ia),r.getVertexPosition(c,Da);let u=kp(r,e,t,i,Pa,Ia,Da,Au);if(u){let h=new N;Un.getBarycoord(Au,Pa,Ia,Da,h),n&&(u.uv=Un.getInterpolatedAttribute(n,o,l,c,h,new Re)),s&&(u.uv1=Un.getInterpolatedAttribute(s,o,l,c,h,new Re)),a&&(u.normal=Un.getInterpolatedAttribute(a,o,l,c,h,new N),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new N,materialIndex:0};Un.getNormal(Pa,Ia,Da,f.normal),u.face=f,u.barycoord=h}return u}var xr=new Ze,Ru=new Ze,Cu=new Ze,Bp=new Ze,Pu=new Ce,Ua=new N,$c=new gi,Iu=new Ce,Qc=new ss,Ir=class extends st{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=nl,this.bindMatrix=new Ce,this.bindMatrixInverse=new Ce,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Si),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ua),this.boundingBox.expandByPoint(Ua)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new gi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ua),this.boundingSphere.expandByPoint(Ua)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$c.copy(this.boundingSphere),$c.applyMatrix4(n),e.ray.intersectsSphere($c)!==!1&&(Iu.copy(n).invert(),Qc.copy(e.ray).applyMatrix4(Iu),!(this.boundingBox!==null&&Qc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Qc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ze,t=this.geometry.attributes.skinWeight;for(let i=0,n=t.count;i<n;i++){e.fromBufferAttribute(t,i);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===nl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===vf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ae("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,n=this.geometry;Ru.fromBufferAttribute(n.attributes.skinIndex,e),Cu.fromBufferAttribute(n.attributes.skinWeight,e),t.isVector4?(xr.copy(t),t.set(0,0,0,0)):(xr.set(t.x,t.y,t.z,1),t.set(0,0,0)),xr.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=Cu.getComponent(s);if(a!==0){let o=Ru.getComponent(s);Pu.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(Bp.copy(xr).applyMatrix4(Pu),a)}}return t.isVector4&&(t.w=xr.w),t.applyMatrix4(this.bindMatrixInverse)}},Gs=class extends _t{constructor(){super(),this.isBone=!0,this.type="Bone"}},On=class extends St{constructor(e=null,t=1,i=1,n,s,a,o,l,c=At,u=At,h,f){super(null,a,o,l,c,u,n,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Du=new Ce,zp=new Ce,Dr=class r{constructor(e=[],t=[]){this.uuid=tn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ae("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new Ce)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ce;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:zp;Du.multiplyMatrices(o,t[s]),Du.toArray(i,s*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new On(t,e,e,_i,hi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,n=e.bones.length;i<n;i++){let s=e.bones[i],a=t[s];a===void 0&&(Ae("Skeleton: No bone found with UUID:",s),a=new Gs),this.bones.push(a),this.boneInverses.push(new Ce().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let n=0,s=t.length;n<s;n++){let a=t[n];e.bones.push(a.uuid);let o=i[n];e.boneInverses.push(o.toArray())}return e}},wi=class extends ot{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Rs=new Ce,Lu=new Ce,Oa=[],Fu=new Si,Hp=new Ce,vr=new st,_r=new gi,li=class extends st{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new wi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Hp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Rs),Fu.copy(e.boundingBox).applyMatrix4(Rs),this.boundingBox.union(Fu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new gi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Rs),_r.copy(e.boundingSphere).applyMatrix4(Rs),this.boundingSphere.union(_r)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(vr.geometry=this.geometry,vr.material=this.material,vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_r.copy(this.boundingSphere),_r.applyMatrix4(i),e.ray.intersectsSphere(_r)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Rs),Lu.multiplyMatrices(i,Rs),vr.matrixWorld=Lu,vr.raycast(e,Oa);for(let a=0,o=Oa.length;a<o;a++){let l=Oa[a];l.instanceId=s,l.object=this,t.push(l)}Oa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new wi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new On(new Float32Array(n*this.count),n,this.count,wo,hi));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*e;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},$n=new gi,Gp=new Re(.5,.5),ka=new N,kn=class{constructor(e=new Vi,t=new Vi,i=new Vi,n=new Vi,s=new Vi,a=new Vi){this.planes=[e,t,i,n,s,a]}set(e,t,i,n,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Li,i=!1){let n=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],h=s[5],f=s[6],d=s[7],g=s[8],b=s[9],p=s[10],m=s[11],v=s[12],y=s[13],_=s[14],M=s[15];if(n[0].setComponents(c-a,d-u,m-g,M-v).normalize(),n[1].setComponents(c+a,d+u,m+g,M+v).normalize(),n[2].setComponents(c+o,d+h,m+b,M+y).normalize(),n[3].setComponents(c-o,d-h,m-b,M-y).normalize(),i)n[4].setComponents(l,f,p,_).normalize(),n[5].setComponents(c-l,d-f,m-p,M-_).normalize();else if(n[4].setComponents(c-l,d-f,m-p,M-_).normalize(),t===Li)n[5].setComponents(c+l,d+f,m+p,M+_).normalize();else if(t===Ns)n[5].setComponents(l,f,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$n.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$n.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($n)}intersectsSprite(e){$n.center.set(0,0,0);let t=Gp.distanceTo(e.center);return $n.radius=.7071067811865476+t,$n.applyMatrix4(e.matrixWorld),this.intersectsSphere($n)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(ka.x=n.normal.x>0?e.max.x:e.min.x,ka.y=n.normal.y>0?e.max.y:e.min.y,ka.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(ka)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nu=new Ce,no=class r{constructor(){this.coordinateSystem=Li,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let n=0;n<t.length;n++){let s=t[n];Nu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[n]===void 0&&(i[n]=new kn),i[n].setFromProjectionMatrix(Nu,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let n=0;n<e._count;n++)t[n]===void 0&&(t[n]=new kn),t[n].copy(i[n]);return this._count=e._count,this}clone(){return new r().copy(this)}};var Vs=class extends bi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},so=new N,ro=new N,Uu=new Ce,yr=new ss,Ba=new gi,el=new N,Ou=new N,rs=class extends _t{constructor(e=new Ct,t=new Vs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let n=1,s=t.count;n<s;n++)so.fromBufferAttribute(t,n-1),ro.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=so.distanceTo(ro);e.setAttribute("lineDistance",new Et(i,1))}else Ae("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ba.copy(i.boundingSphere),Ba.applyMatrix4(n),Ba.radius+=s,e.ray.intersectsSphere(Ba)===!1)return;Uu.copy(n).invert(),yr.copy(e.ray).applyMatrix4(Uu);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let d=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let b=d,p=g-1;b<p;b+=c){let m=u.getX(b),v=u.getX(b+1),y=za(this,e,yr,l,m,v,b);y&&t.push(y)}if(this.isLineLoop){let b=u.getX(g-1),p=u.getX(d),m=za(this,e,yr,l,b,p,g-1);m&&t.push(m)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let b=d,p=g-1;b<p;b+=c){let m=za(this,e,yr,l,b,b+1,b);m&&t.push(m)}if(this.isLineLoop){let b=za(this,e,yr,l,g-1,d,g-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function za(r,e,t,i,n,s,a){let o=r.geometry.attributes.position;if(so.fromBufferAttribute(o,n),ro.fromBufferAttribute(o,s),t.distanceSqToSegment(so,ro,el,Ou)>i)return;el.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(el);if(!(c<e.near||c>e.far))return{distance:c,point:Ou.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}var ku=new N,Bu=new N,Lr=class extends rs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let n=0,s=t.count;n<s;n+=2)ku.fromBufferAttribute(t,n),Bu.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+ku.distanceTo(Bu);e.setAttribute("lineDistance",new Et(i,1))}else Ae("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Fr=class extends rs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ws=class extends bi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zu=new Ce,cl=new ss,Ha=new gi,Ga=new N,Nr=class extends _t{constructor(e=new Ct,t=new Ws){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ha.copy(i.boundingSphere),Ha.applyMatrix4(n),Ha.radius+=s,e.ray.intersectsSphere(Ha)===!1)return;zu.copy(n).invert(),cl.copy(e.ray).applyMatrix4(zu);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,b=d;g<b;g++){let p=c.getX(g);Ga.fromBufferAttribute(h,p),Hu(Ga,p,l,n,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let g=f,b=d;g<b;g++)Ga.fromBufferAttribute(h,g),Hu(Ga,g,l,n,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Hu(r,e,t,i,n,s,a){let o=cl.distanceSqToPoint(r);if(o<t){let l=new N;cl.closestPointToPoint(r,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ur=class extends St{constructor(e=[],t=hs,i,n,s,a,o,l,c,u){super(e,t,i,n,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},gn=class extends St{constructor(e,t,i,n,s,a,o,l,c){super(e,t,i,n,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Wi=class extends St{constructor(e,t,i=Ti,n,s,a,o=At,l=At,c,u=mn,h=1){if(u!==mn&&u!==wn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,n,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ks(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Or=class extends Wi{constructor(e,t=Ti,i=hs,n,s,a=At,o=At,l,c=mn){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,n,s,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},kr=class extends St{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},qs=class r extends Ct{constructor(e=1,t=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,n,a,2),g("x","z","y",1,-1,e,i,-t,n,a,3),g("x","y","z",1,-1,e,t,i,n,s,4),g("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(u,3)),this.setAttribute("uv",new Et(h,2));function g(b,p,m,v,y,_,M,S,x,w,P){let C=_/x,D=M/w,U=_/2,L=M/2,R=S/2,k=x+1,G=w+1,B=0,Z=0,W=new N;for(let Q=0;Q<G;Q++){let te=Q*D-L;for(let _e=0;_e<k;_e++){let Ue=_e*C-U;W[b]=Ue*v,W[p]=te*y,W[m]=R,c.push(W.x,W.y,W.z),W[b]=0,W[p]=0,W[m]=S>0?1:-1,u.push(W.x,W.y,W.z),h.push(_e/x),h.push(1-Q/w),B+=1}}for(let Q=0;Q<w;Q++)for(let te=0;te<x;te++){let _e=f+te+k*Q,Ue=f+te+k*(Q+1),J=f+(te+1)+k*(Q+1),ne=f+(te+1)+k*Q;l.push(_e,Ue,ne),l.push(Ue,J,ne),Z+=6}o.addGroup(d,Z,P),d+=Z,f+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Xs=class r extends Ct{constructor(e=1,t=1,i=1,n=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),s=Math.floor(s);let u=[],h=[],f=[],d=[],g=0,b=[],p=i/2,m=0;v(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Et(h,3)),this.setAttribute("normal",new Et(f,3)),this.setAttribute("uv",new Et(d,2));function v(){let _=new N,M=new N,S=0,x=(t-e)/i;for(let w=0;w<=s;w++){let P=[],C=w/s,D=C*(t-e)+e;for(let U=0;U<=n;U++){let L=U/n,R=L*l+o,k=Math.sin(R),G=Math.cos(R);M.x=D*k,M.y=-C*i+p,M.z=D*G,h.push(M.x,M.y,M.z),_.set(k,x,G).normalize(),f.push(_.x,_.y,_.z),d.push(L,1-C),P.push(g++)}b.push(P)}for(let w=0;w<n;w++)for(let P=0;P<s;P++){let C=b[P][w],D=b[P+1][w],U=b[P+1][w+1],L=b[P][w+1];(e>0||P!==0)&&(u.push(C,D,L),S+=3),(t>0||P!==s-1)&&(u.push(D,U,L),S+=3)}c.addGroup(m,S,0),m+=S}function y(_){let M=g,S=new Re,x=new N,w=0,P=_===!0?e:t,C=_===!0?1:-1;for(let U=1;U<=n;U++)h.push(0,p*C,0),f.push(0,C,0),d.push(.5,.5),g++;let D=g;for(let U=0;U<=n;U++){let R=U/n*l+o,k=Math.cos(R),G=Math.sin(R);x.x=P*G,x.y=p*C,x.z=P*k,h.push(x.x,x.y,x.z),f.push(0,C,0),S.x=k*.5+.5,S.y=G*.5*C+.5,d.push(S.x,S.y),g++}for(let U=0;U<n;U++){let L=M+U,R=D+U;_===!0?u.push(R,R+1,L):u.push(R+1,R,L),w+=3}c.addGroup(m,w,_===!0?1:2),m+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var bn=class r extends Ct{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,u=l+1,h=e/o,f=t/l,d=[],g=[],b=[],p=[];for(let m=0;m<u;m++){let v=m*f-a;for(let y=0;y<c;y++){let _=y*h-s;g.push(_,-v,0),b.push(0,0,1),p.push(y/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let y=v+c*m,_=v+c*(m+1),M=v+1+c*(m+1),S=v+1+c*m;d.push(y,_,S),d.push(_,M,S)}this.setIndex(d),this.setAttribute("position",new Et(g,3)),this.setAttribute("normal",new Et(b,3)),this.setAttribute("uv",new Et(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}};var Br=class r extends Ct{constructor(e=1,t=32,i=16,n=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new N,f=new N,d=[],g=[],b=[],p=[];for(let m=0;m<=i;m++){let v=[],y=m/i,_=a+y*o,M=e*Math.cos(_),S=Math.sqrt(e*e-M*M),x=0;m===0&&a===0?x=.5/t:m===i&&l===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let P=w/t,C=n+P*s;h.x=-S*Math.cos(C),h.y=M,h.z=S*Math.sin(C),g.push(h.x,h.y,h.z),f.copy(h).normalize(),b.push(f.x,f.y,f.z),p.push(P+x,1-y),v.push(c++)}u.push(v)}for(let m=0;m<i;m++)for(let v=0;v<t;v++){let y=u[m][v+1],_=u[m][v],M=u[m+1][v],S=u[m+1][v+1];(m!==0||a>0)&&d.push(y,_,S),(m!==i-1||l<Math.PI)&&d.push(_,M,S)}this.setIndex(d),this.setAttribute("position",new Et(g,3)),this.setAttribute("normal",new Et(b,3)),this.setAttribute("uv",new Et(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function ds(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let n=r[t][i];if(Gu(n))n.isRenderTargetTexture?(Ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(Gu(n[0])){let s=[];for(let a=0,o=n.length;a<o;a++)s[a]=n[a].clone();e[t][i]=s}else e[t][i]=n.slice();else e[t][i]=n}}return e}function ri(r){let e={};for(let t=0;t<r.length;t++){let i=ds(r[t]);for(let n in i)e[n]=i[n]}return e}function Gu(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Vp(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function jl(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}var Ff={clone:ds,merge:ri},Wp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,si=class extends bi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wp,this.fragmentShader=qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ds(e.uniforms),this.uniformsGroups=Vp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new ve().setHex(n.value);break;case"v2":this.uniforms[i].value=new Re().fromArray(n.value);break;case"v3":this.uniforms[i].value=new N().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Ze().fromArray(n.value);break;case"m3":this.uniforms[i].value=new ke().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Ce().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ao=class extends si{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},qi=class extends bi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sc,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Xt=class extends qi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Re(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Qn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Qn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var js=class extends bi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},oo=class extends bi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Nn(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Mr(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}function Xp(r){function e(n,s){return r[n]-r[s]}let t=r.length,i=new Array(t);for(let n=0;n!==t;++n)i[n]=n;return i.sort(e),i}function Vu(r,e,t){let i=r.length,n=new r.constructor(i);for(let s=0,a=0;a!==i;++s){let o=t[s]*e;for(let l=0;l!==e;++l)n[a++]=r[o+l]}return n}function jp(r,e,t,i){let n=1,s=r[0];for(;s!==void 0&&s[i]===void 0;)s=r[n++];if(s===void 0)return;let a=s[i];if(a!==void 0)if(Array.isArray(a))do a=s[i],a!==void 0&&(e.push(s.time),t.push(...a)),s=r[n++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[i],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[n++];while(s!==void 0);else do a=s[i],a!==void 0&&(e.push(s.time),t.push(a)),s=r[n++];while(s!==void 0)}var $i=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],s=t[i-1];i:{e:{let a;t:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=t[++i],e<n)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break i}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n;for(let a=0;a!==n;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},co=class extends $i{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rl,endingEnd:rl}}intervalChanged_(e,t,i){let n=this.parameterPositions,s=e-2,a=e+1,o=n[s],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case al:s=e,o=2*t-i;break;case ol:s=n.length-2,o=t+n[s]-n[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case al:a=e,l=2*i-t;break;case ol:a=1,l=i+n[1]-n[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-t)/(n-t),b=g*g,p=b*g,m=-f*p+2*f*b-f*g,v=(1+f)*p+(-1.5-2*f)*b+(-.5+f)*g+1,y=(-1-d)*p+(1.5+d)*b+.5*g,_=d*p-d*b;for(let M=0;M!==o;++M)s[M]=m*a[u+M]+v*a[c+M]+y*a[l+M]+_*a[h+M];return s}},lo=class extends $i{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(n-t),h=1-u;for(let f=0;f!==o;++f)s[f]=a[c+f]*h+a[l+f]*u;return s}},ho=class extends $i{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},uo=class extends $i{interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let g=(i-t)/(n-t),b=1-g;for(let p=0;p!==o;++p)s[p]=a[c+p]*b+a[l+p]*g;return s}let f=o*2,d=e-1;for(let g=0;g!==o;++g){let b=a[c+g],p=a[l+g],m=d*f+g*2,v=h[m],y=h[m+1],_=e*f+g*2,M=u[_],S=u[_+1],x=Jp(i,t,v,M,n);s[g]=Nf(x,b,y,S,p)}return s}};function Nf(r,e,t,i,n){let s=1-r;return s*s*s*e+3*s*s*r*t+3*s*r*r*i+r*r*r*n}function Kp(r,e,t,i,n){let s=1-r;return 3*s*s*(t-e)+6*s*r*(i-t)+3*r*r*(n-i)}function Jp(r,e,t,i,n){let s=(r-e)/(n-e);for(let a=0;a<8;a++){let o=Nf(s,e,t,i,n)-r;if(Math.abs(o)<1e-10)break;let l=Kp(s,e,t,i,n);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var xi=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Nn(t,this.TimeBufferType),this.values=Nn(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Nn(e.times,Array),values:Nn(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n),Mr(e.settings)&&(i.settings={inTangents:Nn(e.settings.inTangents,Array),outTangents:Nn(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new co(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new uo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case es:t=this.InterpolantFactoryMethodDiscrete;break;case ts:t=this.InterpolantFactoryMethodLinear;break;case qa:t=this.InterpolantFactoryMethodSmooth;break;case sl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ae("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return es;case this.InterpolantFactoryMethodLinear:return ts;case this.InterpolantFactoryMethodSmooth:return qa;case this.InterpolantFactoryMethodBezier:return sl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e;Mr(this.settings)&&(Wu(this.settings.inTangents,e),Wu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e;Mr(this.settings)&&(qu(this.settings.inTangents,e),qu(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Oe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,s=i.length;s===0&&(Oe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Oe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Oe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(n!==void 0&&ap(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Oe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===qa,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(n)l=!0;else{let h=o*i,f=h-i,d=h+i;for(let g=0;g!==i;++g){let b=t[h+g];if(b!==t[f+g]||b!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,f=a*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,Mr(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Wu(r,e){for(let t=0,i=r.length;t!==i;t+=2)r[t]+=e}function qu(r,e){for(let t=0,i=r.length;t!==i;t+=2)r[t]*=e}xi.prototype.ValueTypeName="";xi.prototype.TimeBufferType=Float32Array;xi.prototype.ValueBufferType=Float32Array;xi.prototype.DefaultInterpolation=ts;var xn=class extends xi{constructor(e,t,i){super(e,t,i)}};xn.prototype.ValueTypeName="bool";xn.prototype.ValueBufferType=Array;xn.prototype.DefaultInterpolation=es;xn.prototype.InterpolantFactoryMethodLinear=void 0;xn.prototype.InterpolantFactoryMethodSmooth=void 0;var zr=class extends xi{constructor(e,t,i,n){super(e,t,i,n)}};zr.prototype.ValueTypeName="color";var vn=class extends xi{constructor(e,t,i,n){super(e,t,i,n)}};vn.prototype.ValueTypeName="number";var fo=class extends $i{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(n-t),c=e*o;for(let u=c+o;c!==u;c+=4)Ot.slerpFlat(s,0,a,c-o,a,c,l);return s}},_n=class extends xi{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new fo(this.times,this.values,this.getValueSize(),e)}};_n.prototype.ValueTypeName="quaternion";_n.prototype.InterpolantFactoryMethodSmooth=void 0;var yn=class extends xi{constructor(e,t,i){super(e,t,i)}};yn.prototype.ValueTypeName="string";yn.prototype.ValueBufferType=Array;yn.prototype.DefaultInterpolation=es;yn.prototype.InterpolantFactoryMethodLinear=void 0;yn.prototype.InterpolantFactoryMethodSmooth=void 0;var Bn=class extends xi{constructor(e,t,i,n){super(e,t,i,n)}};Bn.prototype.ValueTypeName="vector";var Hr=class{constructor(e="",t=-1,i=[],n=_f){this.name=e,this.tracks=i,this.duration=t,this.blendMode=n,this.uuid=tn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,n=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(Zp(i[a]).scale(n));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],i=e.tracks,n={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=i.length;s!==a;++s)t.push(xi.toJSON(i[s]));return n}static CreateFromMorphTargetSequence(e,t,i,n){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let u=Xp(l);l=Vu(l,1,u),c=Vu(c,1,u),!n&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new vn(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let n=e;i=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<i.length;n++)if(i[n].name===t)return i[n];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let n={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(s);if(u&&u.length>1){let h=u[1],f=n[h];f||(n[h]=f=[]),f.push(c)}}let a=[];for(let o in n)a.push(this.CreateFromMorphTargetSequence(o,n[o],t,i));return a}resetDuration(){let e=this.tracks,t=0;for(let i=0,n=e.length;i!==n;++i){let s=this.tracks[i];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Yp(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return vn;case"vector":case"vector2":case"vector3":case"vector4":return Bn;case"color":return zr;case"quaternion":return _n;case"bool":case"boolean":return xn;case"string":return yn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Zp(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Yp(r.type);if(r.times===void 0){let i=[],n=[];jp(r.keys,i,n,"value"),r.times=i,r.values=n}let t;return e.parse!==void 0?t=e.parse(r):t=new e(r.name,r.times,r.values,r.interpolation),Mr(r.settings)&&(t.settings={inTangents:Nn(r.settings.inTangents,Float32Array),outTangents:Nn(r.settings.outTangents,Float32Array)}),t}var Yi={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(Xu(r)||(this.files[r]=e))},get:function(r){if(this.enabled!==!1&&!Xu(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function Xu(r){try{let e=r.slice(r.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var po=class{constructor(e,t,i){let n=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,s===!1&&n.onStart!==void 0&&n.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,n.onProgress!==void 0&&n.onProgress(u,a,o),a===o&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(u){n.onError!==void 0&&n.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Uf=new po,Qi=class{constructor(e){this.manager=e!==void 0?e:Uf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,s){i.load(e,n,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Qi.DEFAULT_MATERIAL_NAME="__DEFAULT";var dn={},ll=class extends Error{constructor(e,t){super(e),this.response=t}},Ks=class extends Qi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Yi.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(dn[e]!==void 0){dn[e].push({onLoad:t,onProgress:i,onError:n});return}dn[e]=[],dn[e].push({onLoad:t,onProgress:i,onError:n});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ae("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=dn[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,b=0,p=new ReadableStream({start(m){v();function v(){h.read().then(({done:y,value:_})=>{if(y)m.close();else{b+=_.byteLength;let M=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:d});for(let S=0,x=u.length;S<x;S++){let w=u[S];w.onProgress&&w.onProgress(M)}m.enqueue(_),v()}},y=>{m.error(y)})}}});return new Response(p)}else throw new ll(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{Yi.add(`file:${e}`,c);let u=dn[e];delete dn[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=dn[e];if(u===void 0)throw this.manager.itemError(e),c;delete dn[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Cs=new WeakMap,mo=class extends Qi{constructor(e){super(e)}load(e,t,i,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Yi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let h=Cs.get(a);h===void 0&&(h=[],Cs.set(a,h)),h.push({onLoad:t,onError:n})}return a}let o=Us("img");function l(){u(),t&&t(this);let h=Cs.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}Cs.delete(this),s.manager.itemEnd(e)}function c(h){u(),n&&n(h),Yi.remove(`image:${e}`);let f=Cs.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(h)}Cs.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Yi.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Gr=class extends Qi{constructor(e){super(e)}load(e,t,i,n){let s=new St,a=new mo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},i,n),s}},Js=class extends _t{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var tl=new Ce,ju=new N,Ku=new N,Ys=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.mapType=vi,this.map=null,this.mapPass=null,this.matrix=new Ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kn,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ju.setFromMatrixPosition(e.matrixWorld),t.position.copy(ju),Ku.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ku),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,n){tl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(tl,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=n?n.z/s.x:1,o=n?n.w/s.y:1,l=n?n.x/s.x:0,c=n?n.y/s.y:0;e.coordinateSystem===Ns||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(tl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Va=new N,Wa=new Ot,Ji=new N,Vr=class extends _t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=Li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Va,Wa,Ji),Ji.x===1&&Ji.y===1&&Ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Va,Wa,Ji.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Va,Wa,Ji),Ji.x===1&&Ji.y===1&&Ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Va,Wa,Ji.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Fn=new N,Ju=new Re,Yu=new Re,Ut=class extends Vr{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=is*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return is*2*Math.atan(Math.tan(Sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Fn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fn.x,Fn.y).multiplyScalar(-e/Fn.z),Fn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fn.x,Fn.y).multiplyScalar(-e/Fn.z)}getViewSize(e,t){return this.getViewBounds(e,Ju,Yu),t.subVectors(Yu,Ju)}setViewOffset(e,t,i,n,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sr*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/l,t-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hl=class extends Ys{constructor(){super(new Ut(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=is*2*e.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||n!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=n,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Wr=class extends Js{constructor(e,t,i=0,n=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.distance=i,this.angle=n,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new hl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ul=class extends Ys{constructor(){super(new Ut(90,1,.5,500)),this.isPointLightShadow=!0}},qr=class extends Js{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new ul}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Mn=class extends Vr{constructor(e=-1,t=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},fl=class extends Ys{constructor(){super(new Mn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},as=class extends Js{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.shadow=new fl}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Sn=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Xr=class extends Ct{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var il=new WeakMap,jr=class extends Qi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ae("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ae("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Yi.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(c=>{il.has(a)===!0?(n&&n(il.get(a)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(c),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Yi.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){n&&n(c),il.set(l,c),Yi.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Yi.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ps=-90,Is=1,Zs=class extends _t{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ut(Ps,Is,e,t);n.layers=this.layers,this.add(n);let s=new Ut(Ps,Is,e,t);s.layers=this.layers,this.add(s);let a=new Ut(Ps,Is,e,t);a.layers=this.layers,this.add(a);let o=new Ut(Ps,Is,e,t);o.layers=this.layers,this.add(o);let l=new Ut(Ps,Is,e,t);l.layers=this.layers,this.add(l);let c=new Ut(Ps,Is,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Li)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ns)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=b,e.setRenderTarget(i,5,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},go=class extends Ut{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Kl="\\[\\]\\.:\\/",$p=new RegExp("["+Kl+"]","g"),Jl="[^"+Kl+"]",Qp="[^"+Kl.replace("\\.","")+"]",em=/((?:WC+[\/:])*)/.source.replace("WC",Jl),tm=/(WCOD+)?/.source.replace("WCOD",Qp),im=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jl),nm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jl),sm=new RegExp("^"+em+tm+im+nm+"$"),rm=["material","materials","bones","map"],dl=class{constructor(e,t,i){let n=i||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ft=class r{constructor(e,t,i){this.path=t,this.parsedPath=i||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,i):new r(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($p,"")}static parseTrackName(e){let t=sm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);rm.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ae("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[n];if(a===void 0){let c=t.nodeName;Oe("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ft.Composite=dl;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Pv=new Float32Array(1);var pl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=n,this}};function Yl(r,e,t,i){let n=am(i);switch(t){case Ll:return r*e;case wo:return r*e/n.components*n.byteLength;case To:return r*e/n.components*n.byteLength;case zn:return r*e*2/n.components*n.byteLength;case Eo:return r*e*2/n.components*n.byteLength;case Fl:return r*e*3/n.components*n.byteLength;case _i:return r*e*4/n.components*n.byteLength;case Ao:return r*e*4/n.components*n.byteLength;case Jr:case Yr:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Zr:case $r:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Co:case Io:return Math.max(r,16)*Math.max(e,8)/4;case Ro:case Po:return Math.max(r,8)*Math.max(e,8)/2;case Do:case Lo:case No:case Uo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Fo:case Qr:case Oo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ko:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Bo:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case zo:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Ho:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Go:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Vo:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Wo:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case qo:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Xo:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case jo:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Ko:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Jo:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Yo:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Zo:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case $o:case Qo:case ec:return Math.ceil(r/4)*Math.ceil(e/4)*16;case tc:case ic:return Math.ceil(r/4)*Math.ceil(e/4)*8;case ea:case nc:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function am(r){switch(r){case vi:case Cl:return{byteLength:1,components:1};case nr:case Pl:case ui:return{byteLength:2,components:1};case Mo:case So:return{byteLength:2,components:4};case Ti:case yo:case hi:return{byteLength:4,components:1};case Il:case Dl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ae("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function sd(){let r=null,e=!1,t=null,i=null;function n(s,a){i=r.requestAnimationFrame(n),t(s,a)}return{start:function(){e!==!0&&t!==null&&r!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function cm(r){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=r.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){let u=l.array,h=l.updateRanges;if(r.bindBuffer(c,o),h.length===0)r.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],b=h[d];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++f,h[f]=b)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let b=h[d];r.bufferSubData(c,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(r.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:s,update:a}}var lm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hm=`#ifdef USE_ALPHAHASH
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
#endif`,um=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mm=`#ifdef USE_AOMAP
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
#endif`,gm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bm=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,xm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_m=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ym=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mm=`#ifdef USE_IRIDESCENCE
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
#endif`,Sm=`#ifdef USE_BUMPMAP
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
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Dm=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Lm=`vec3 transformedNormal = objectNormal;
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
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Um=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Om=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,km="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Hm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Gm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,qm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Km=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jm=`#ifdef USE_GRADIENTMAP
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
}`,Ym=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qm=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,eg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,tg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ng=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,ag=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,og=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,cg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xg=`#if defined( USE_POINTS_UV )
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
#endif`,vg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_g=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wg=`#ifdef USE_MORPHTARGETS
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
#endif`,Tg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Eg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ag=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ig=`#ifdef USE_NORMALMAP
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
#endif`,Dg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ng=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ug=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Og=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,kg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,qg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,Xg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,jg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Kg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jg=`#ifdef USE_SKINNING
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
#endif`,Yg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zg=`#ifdef USE_SKINNING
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
#endif`,$g=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,i0=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,n0=`#ifdef USE_TRANSMISSION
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
#endif`,s0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,r0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,a0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,o0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,c0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l0=`uniform sampler2D t2D;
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
}`,h0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p0=`#include <common>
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
}`,m0=`#if DEPTH_PACKING == 3200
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
}`,g0=`#define DISTANCE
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
}`,b0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,v0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_0=`uniform float scale;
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
}`,y0=`uniform vec3 diffuse;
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
}`,M0=`#include <common>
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
}`,S0=`uniform vec3 diffuse;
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
}`,w0=`#define LAMBERT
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
}`,T0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,E0=`#define MATCAP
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
}`,A0=`#define MATCAP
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
}`,R0=`#define NORMAL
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
}`,C0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,P0=`#define PHONG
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
}`,I0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,D0=`#define STANDARD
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
}`,L0=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,F0=`#define TOON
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
}`,N0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,U0=`uniform float size;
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
}`,O0=`uniform vec3 diffuse;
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
}`,k0=`#include <common>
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
}`,B0=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,z0=`uniform float rotation;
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
}`,H0=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:lm,alphahash_pars_fragment:hm,alphamap_fragment:um,alphamap_pars_fragment:fm,alphatest_fragment:dm,alphatest_pars_fragment:pm,aomap_fragment:mm,aomap_pars_fragment:gm,batching_pars_vertex:bm,batching_vertex:xm,begin_vertex:vm,beginnormal_vertex:_m,bsdfs:ym,iridescence_fragment:Mm,bumpmap_pars_fragment:Sm,clipping_planes_fragment:wm,clipping_planes_pars_fragment:Tm,clipping_planes_pars_vertex:Em,clipping_planes_vertex:Am,color_fragment:Rm,color_pars_fragment:Cm,color_pars_vertex:Pm,color_vertex:Im,common:Dm,defaultnormal_vertex:Lm,displacementmap_pars_vertex:Fm,displacementmap_vertex:Nm,emissivemap_fragment:Um,emissivemap_pars_fragment:Om,colorspace_fragment:km,colorspace_pars_fragment:Bm,envmap_fragment:zm,envmap_common_pars_fragment:Hm,envmap_pars_fragment:Gm,envmap_pars_vertex:Vm,envmap_physical_pars_fragment:eg,envmap_vertex:Wm,fog_vertex:qm,fog_pars_vertex:Xm,fog_fragment:jm,fog_pars_fragment:Km,gradientmap_pars_fragment:Jm,lightmap_pars_fragment:Ym,lights_lambert_fragment:Zm,lights_lambert_pars_fragment:$m,lights_pars_begin:Qm,lights_toon_fragment:tg,lights_toon_pars_fragment:ig,lights_phong_fragment:ng,lights_phong_pars_fragment:sg,lights_physical_fragment:rg,lights_physical_pars_fragment:ag,lights_fragment_begin:og,lights_fragment_maps:cg,lights_fragment_end:lg,lightprobes_pars_fragment:hg,logdepthbuf_fragment:ug,logdepthbuf_pars_fragment:fg,logdepthbuf_pars_vertex:dg,logdepthbuf_vertex:pg,map_fragment:mg,map_pars_fragment:gg,map_particle_fragment:bg,map_particle_pars_fragment:xg,metalnessmap_fragment:vg,metalnessmap_pars_fragment:_g,morphinstance_vertex:yg,morphcolor_vertex:Mg,morphnormal_vertex:Sg,morphtarget_pars_vertex:wg,morphtarget_vertex:Tg,normal_fragment_begin:Eg,normal_fragment_maps:Ag,normal_pars_fragment:Rg,normal_pars_vertex:Cg,normal_vertex:Pg,normalmap_pars_fragment:Ig,clearcoat_normal_fragment_begin:Dg,clearcoat_normal_fragment_maps:Lg,clearcoat_pars_fragment:Fg,iridescence_pars_fragment:Ng,opaque_fragment:Ug,packing:Og,premultiplied_alpha_fragment:kg,project_vertex:Bg,dithering_fragment:zg,dithering_pars_fragment:Hg,roughnessmap_fragment:Gg,roughnessmap_pars_fragment:Vg,shadowmap_pars_fragment:Wg,shadowmap_pars_vertex:qg,shadowmap_vertex:Xg,shadowmask_pars_fragment:jg,skinbase_vertex:Kg,skinning_pars_vertex:Jg,skinning_vertex:Yg,skinnormal_vertex:Zg,specularmap_fragment:$g,specularmap_pars_fragment:Qg,tonemapping_fragment:e0,tonemapping_pars_fragment:t0,transmission_fragment:i0,transmission_pars_fragment:n0,uv_pars_fragment:s0,uv_pars_vertex:r0,uv_vertex:a0,worldpos_vertex:o0,background_vert:c0,background_frag:l0,backgroundCube_vert:h0,backgroundCube_frag:u0,cube_vert:f0,cube_frag:d0,depth_vert:p0,depth_frag:m0,distance_vert:g0,distance_frag:b0,equirect_vert:x0,equirect_frag:v0,linedashed_vert:_0,linedashed_frag:y0,meshbasic_vert:M0,meshbasic_frag:S0,meshlambert_vert:w0,meshlambert_frag:T0,meshmatcap_vert:E0,meshmatcap_frag:A0,meshnormal_vert:R0,meshnormal_frag:C0,meshphong_vert:P0,meshphong_frag:I0,meshphysical_vert:D0,meshphysical_frag:L0,meshtoon_vert:F0,meshtoon_frag:N0,points_vert:U0,points_frag:O0,shadow_vert:k0,shadow_frag:B0,sprite_vert:z0,sprite_frag:H0},be={common:{diffuse:{value:new ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new ve(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},sn={basic:{uniforms:ri([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:ri([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new ve(0)},envMapIntensity:{value:1}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:ri([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new ve(0)},specular:{value:new ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:ri([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:ri([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new ve(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:ri([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:ri([be.points,be.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:ri([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:ri([be.common,be.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:ri([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:ri([be.sprite,be.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distance:{uniforms:ri([be.common,be.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distance_vert,fragmentShader:Ge.distance_frag},shadow:{uniforms:ri([be.lights,be.fog,{color:{value:new ve(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};sn.physical={uniforms:ri([sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new ve(0)},specularColor:{value:new ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};var oc={r:0,b:0,g:0},G0=new Ce,rd=new ke;rd.set(-1,0,0,0,1,0,0,0,1);function V0(r,e,t,i,n,s){let a=new ve(0),o=n===!0?0:1,l,c,u=null,h=0,f=null;function d(v){let y=v.isScene===!0?v.background:null;if(y&&y.isTexture){let _=v.backgroundBlurriness>0;y=e.get(y,_)}return y}function g(v){let y=!1,_=d(v);_===null?p(a,o):_&&_.isColor&&(p(_,1),y=!0);let M=r.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function b(v,y){let _=d(y);_&&_.isCubeTexture?(c===void 0&&(c=new st(new qs(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:ds(sn.backgroundCube.uniforms),vertexShader:sn.backgroundCube.vertexShader,fragmentShader:sn.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,S,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(G0.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(rd),c.material.toneMapped=qe.getTransfer(_.colorSpace)!==nt,(u!==_||h!==_.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=_,h=_.version,f=r.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new st(new bn(2,2),new si({name:"BackgroundMaterial",uniforms:ds(sn.background.uniforms),vertexShader:sn.background.vertexShader,fragmentShader:sn.background.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=qe.getTransfer(_.colorSpace)!==nt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||h!==_.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,u=_,h=_.version,f=r.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,y){v.getRGB(oc,jl(r)),t.buffers.color.setClear(oc.r,oc.g,oc.b,y,s)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),o=y,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,p(a,o)},render:g,addToRenderList:b,dispose:m}}function W0(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=f(null),s=n,a=!1;function o(D,U,L,R,k){let G=!1,B=h(D,R,L,U);s!==B&&(s=B,c(s.object)),G=d(D,R,L,k),G&&g(D,R,L,k),k!==null&&e.update(k,r.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,_(D,U,L,R),k!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return r.createVertexArray()}function c(D){return r.bindVertexArray(D)}function u(D){return r.deleteVertexArray(D)}function h(D,U,L,R){let k=R.wireframe===!0,G=i[U.id];G===void 0&&(G={},i[U.id]=G);let B=D.isInstancedMesh===!0?D.id:0,Z=G[B];Z===void 0&&(Z={},G[B]=Z);let W=Z[L.id];W===void 0&&(W={},Z[L.id]=W);let Q=W[k];return Q===void 0&&(Q=f(l()),W[k]=Q),Q}function f(D){let U=[],L=[],R=[];for(let k=0;k<t;k++)U[k]=0,L[k]=0,R[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:L,attributeDivisors:R,object:D,attributes:{},index:null}}function d(D,U,L,R){let k=s.attributes,G=U.attributes,B=0,Z=L.getAttributes();for(let W in Z)if(Z[W].location>=0){let te=k[W],_e=G[W];if(_e===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(_e=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(_e=D.instanceColor)),te===void 0||te.attribute!==_e||_e&&te.data!==_e.data)return!0;B++}return s.attributesNum!==B||s.index!==R}function g(D,U,L,R){let k={},G=U.attributes,B=0,Z=L.getAttributes();for(let W in Z)if(Z[W].location>=0){let te=G[W];te===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(te=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(te=D.instanceColor));let _e={};_e.attribute=te,te&&te.data&&(_e.data=te.data),k[W]=_e,B++}s.attributes=k,s.attributesNum=B,s.index=R}function b(){let D=s.newAttributes;for(let U=0,L=D.length;U<L;U++)D[U]=0}function p(D){m(D,0)}function m(D,U){let L=s.newAttributes,R=s.enabledAttributes,k=s.attributeDivisors;L[D]=1,R[D]===0&&(r.enableVertexAttribArray(D),R[D]=1),k[D]!==U&&(r.vertexAttribDivisor(D,U),k[D]=U)}function v(){let D=s.newAttributes,U=s.enabledAttributes;for(let L=0,R=U.length;L<R;L++)U[L]!==D[L]&&(r.disableVertexAttribArray(L),U[L]=0)}function y(D,U,L,R,k,G,B){B===!0?r.vertexAttribIPointer(D,U,L,k,G):r.vertexAttribPointer(D,U,L,R,k,G)}function _(D,U,L,R){b();let k=R.attributes,G=L.getAttributes(),B=U.defaultAttributeValues;for(let Z in G){let W=G[Z];if(W.location>=0){let Q=k[Z];if(Q===void 0&&(Z==="instanceMatrix"&&D.instanceMatrix&&(Q=D.instanceMatrix),Z==="instanceColor"&&D.instanceColor&&(Q=D.instanceColor)),Q!==void 0){let te=Q.normalized,_e=Q.itemSize,Ue=e.get(Q);if(Ue===void 0)continue;let J=Ue.buffer,ne=Ue.type,pe=Ue.bytesPerElement,Te=ne===r.INT||ne===r.UNSIGNED_INT||Q.gpuType===yo;if(Q.isInterleavedBufferAttribute){let me=Q.data,He=me.isInterleavedBuffer===!0?me.stride:me.itemSize,Pt=Q.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let Ne=0;Ne<W.locationSize;Ne++)m(W.location+Ne,me.meshPerAttribute);D.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Ne=0;Ne<W.locationSize;Ne++)p(W.location+Ne);r.bindBuffer(r.ARRAY_BUFFER,J);for(let Ne=0;Ne<W.locationSize;Ne++)y(W.location+Ne,_e/W.locationSize,ne,te,He*pe,(Pt+_e/W.locationSize*Ne)*pe,Te)}else{if(Q.isInstancedBufferAttribute){for(let me=0;me<W.locationSize;me++)m(W.location+me,Q.meshPerAttribute);D.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let me=0;me<W.locationSize;me++)p(W.location+me);r.bindBuffer(r.ARRAY_BUFFER,J);for(let me=0;me<W.locationSize;me++)y(W.location+me,_e/W.locationSize,ne,te,_e*pe,_e/W.locationSize*me*pe,Te)}}else if(B!==void 0){let te=B[Z];if(te!==void 0)switch(te.length){case 2:r.vertexAttrib2fv(W.location,te);break;case 3:r.vertexAttrib3fv(W.location,te);break;case 4:r.vertexAttrib4fv(W.location,te);break;default:r.vertexAttrib1fv(W.location,te)}}}}v()}function M(){P();for(let D in i){let U=i[D];for(let L in U){let R=U[L];for(let k in R){let G=R[k];for(let B in G)u(G[B].object),delete G[B];delete R[k]}}delete i[D]}}function S(D){if(i[D.id]===void 0)return;let U=i[D.id];for(let L in U){let R=U[L];for(let k in R){let G=R[k];for(let B in G)u(G[B].object),delete G[B];delete R[k]}}delete i[D.id]}function x(D){for(let U in i){let L=i[U];for(let R in L){let k=L[R];if(k[D.id]===void 0)continue;let G=k[D.id];for(let B in G)u(G[B].object),delete G[B];delete k[D.id]}}}function w(D){for(let U in i){let L=i[U],R=D.isInstancedMesh===!0?D.id:0,k=L[R];if(k!==void 0){for(let G in k){let B=k[G];for(let Z in B)u(B[Z].object),delete B[Z];delete k[G]}delete L[R],Object.keys(L).length===0&&delete i[U]}}}function P(){C(),a=!0,s!==n&&(s=n,c(s.object))}function C(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:P,resetDefaultState:C,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:b,enableAttribute:p,disableUnusedAttributes:v}}function q0(r,e,t){let i;function n(l){i=l}function s(l,c){r.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(r.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,i,1)}this.setMode=n,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function X0(r,e,t,i){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(x){return!(x!==_i&&i.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===ui&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==vi&&x!==hi&&!w&&i.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ae("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ae("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ae("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),M=r.getParameter(r.MAX_SAMPLES),S=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,maxSamples:M,samples:S}}function j0(r){let e=this,t=null,i=0,n=!1,s=!1,a=new Vi,o=new ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||n;return n=f,i=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,b=h.clipIntersection,p=h.clipShadows,m=r.get(h);if(!n||g===null||g.length===0||s&&!p)s?u(null):c();else{let v=s?0:i,y=v*4,_=m.clippingState||null;l.value=_,_=u(g,f,y,d);for(let M=0;M!==y;++M)_[M]=t[M];m.clippingState=_,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,g){let b=h!==null?h.length:0,p=null;if(b!==0){if(p=l.value,g!==!0||p===null){let m=d+b*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,_=d;y!==b;++y,_+=4)a.copy(h[y]).applyMatrix4(v,o),a.normal.toArray(p,_),p[_+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,p}}var sa=class extends Rt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new Ur(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new qs(5,5,5),s=new si({name:"CubemapFromEquirect",uniforms:ds(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zt,blending:cs});s.uniforms.tEquirect.value=t;let a=new st(n,s),o=t.minFilter;return t.minFilter===Ni&&(t.minFilter=Mt),new Zs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(s)}},Of=256,K0=3,J0=20,ad=256,od=16,Y0=3,Z0=new N,$0=new ve,ar=class r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Zs(1,10,null),this._boxMesh=new st(new qs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,n=100,s={}){let{size:a=256,position:o=Z0}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor($0));let p=new Zs(i,n,u);return p.position.copy(o),p.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=g,e.background=b,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Of,Wl(e))}_fromTexture(e,t){e.mapping===hs||e.mapping===er?this._setSize(e.image.length===0?Of:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=kf(e,!1,!1),i=Math.log2(e)-K0;for(let n=0;n<=i;n++)t.texture.mipmaps.push({width:e>>n,height:e>>n});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=kf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let n=this._boxMesh,s=this._cubeCamera;n.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,n),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===hs||e.mapping===er?(this._cubemapMaterial===null&&(this._cubemapMaterial=zf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Q0(),this._integrationMaterial=eb());let t=this._cubeSize,i=e.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/od);for(let a=0;a<=i;a++){let o=r.lodToRoughness(a,i);if(a>i-Y0)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(ad*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=tb());let i=this._blurMaterial,n=i.uniforms,s=this._sourceTarget;n.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,n.envMap.value=s.texture,this._renderCube(e,0,i),n.envMap.value=e.texture,this._renderCube(s,0,i)}};function kf(r,e,t){return new sa(r,{minFilter:Ni,generateMipmaps:e,type:ui,colorSpace:Yt,depthBuffer:t})}function ra(r,e,t){return new si({name:r,uniforms:e,vertexShader:Ge.cube_vert,fragmentShader:t,side:Zt,blending:cs,depthTest:!1,depthWrite:!1})}function Q0(){return ra("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ad}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function eb(){return ra("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:od}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function tb(){return ra("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${J0}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Bf(){return ra("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function zf(){return ra("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ib(r){let e=new WeakMap,t=new WeakMap,i=null;function n(f,d=!1){return f==null?null:d?a(f):s(f)}function s(f){if(f&&f.isTexture){let d=f.mapping;if(d===tr||d===vo)if(e.has(f)){let g=e.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let b=new sa(g.height);return b.fromEquirectangularTexture(r,f),e.set(f,b),f.addEventListener("dispose",c),o(b.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===tr||d===vo,b=d===hs||d===er;if(g||b){let p=t.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new ar(r)),p=g?i.fromEquirectangular(f,p):i.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let v=f.image;return g&&v&&v.height>0||b&&v&&l(v)?(i===null&&(i=new ar(r)),p=g?i.fromEquirectangular(f):i.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",u),p.texture):null}}}return f}function o(f,d){return d===tr?f.mapping=hs:d===vo&&(f.mapping=er),f}function l(f){let d=0,g=6;for(let b=0;b<g;b++)f[b]!==void 0&&d++;return d===g}function c(f){let d=f.target;d.removeEventListener("dispose",c);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:h}}function nb(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let n=r.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&Qn("WebGLRenderer: "+i+" extension not supported."),n}}}function sb(r,e,t,i){let n={},s=new WeakMap,a=new FinalizationRegistry(g=>delete n[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete n[g.id],a.unregister(g);let b=s.get(g);b&&(e.remove(b),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,b){return n[b.id]!==void 0||(b.addEventListener("dispose",o),n[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function u(g){let b=g.attributes;for(let p in b)e.update(b[p],r.ARRAY_BUFFER)}function h(g){let b=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let v=b!==null?b.array.length:p.array.length/3-1,y=p.count>=65535?Pr:Cr,_=new y(Math.ceil(v/3)*6,1),M=_.array;if(b!==null){let x=b.array;m=b.version;for(let w=0,P=0;w<v;w+=3){let C=x[w+0],D=x[w+1],U=x[w+2];M[P++]=C,M[P++]=D,M[P++]=D,M[P++]=U,M[P++]=U,M[P++]=C}}else{m=p.version;for(let x=0,w=0;x<v;x+=3){let P=x+0,C=x+1,D=x+2;M[w++]=P,M[w++]=C,M[w++]=C,M[w++]=D,M[w++]=D,M[w++]=P}}_.version=m;let S=s.get(g);S&&e.remove(S),s.set(g,_)}function f(g){let b=s.get(g);if(b){let p=g.index;p!==null&&b.version<p.version&&h(g)}else h(g);return s.get(g)}function d(){for(let g in n){let b=n[g].deref();b!==void 0&&l(b)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function rb(r,e,t){let i;function n(h){i=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function l(h,f){r.drawElements(i,f,s,h*a),t.update(f,i,1)}function c(h,f,d){d!==0&&(r.drawElementsInstanced(i,f,s,h*a,d),t.update(f,i,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,h,0,d);let b=0;for(let p=0;p<d;p++)b+=f[p];t.update(b,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function ab(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:Oe("WebGLInfo: Unknown draw mode:",a);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function ob(r,e,t){let i=new WeakMap,n=new Ze;function s(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==h){let P=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),b===!0&&(y=3);let _=o.attributes.position.count*y,M=1;_>e.maxTextureSize&&(M=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*M*4*h),x=new Ar(S,_,M,h);x.type=hi,x.needsUpdate=!0;let w=y*4;for(let C=0;C<h;C++){let D=p[C],U=m[C],L=v[C],R=_*M*4*C;for(let k=0;k<D.count;k++){let G=k*w;d===!0&&(n.fromBufferAttribute(D,k),S[R+G+0]=n.x,S[R+G+1]=n.y,S[R+G+2]=n.z,S[R+G+3]=0),g===!0&&(n.fromBufferAttribute(U,k),S[R+G+4]=n.x,S[R+G+5]=n.y,S[R+G+6]=n.z,S[R+G+7]=0),b===!0&&(n.fromBufferAttribute(L,k),S[R+G+8]=n.x,S[R+G+9]=n.y,S[R+G+10]=n.z,S[R+G+11]=L.itemSize===4?n.w:1)}}f={count:h,texture:x,size:new Re(_,M)},i.set(o,f),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let d=0;for(let b=0;b<c.length;b++)d+=c[b];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function cb(r,e,t,i,n){let s=new WeakMap;function a(c){let u=n.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return f}function o(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var lb={[yl]:"LINEAR_TONE_MAPPING",[Ml]:"REINHARD_TONE_MAPPING",[Sl]:"CINEON_TONE_MAPPING",[wl]:"ACES_FILMIC_TONE_MAPPING",[El]:"AGX_TONE_MAPPING",[Al]:"NEUTRAL_TONE_MAPPING",[Tl]:"CUSTOM_TONE_MAPPING"};function hb(r,e,t,i,n,s){let a=new Rt(e,t,{type:r,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Ct;u.setAttribute("position",new Et([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Et([0,2,0,0,2,0],2));let h=new ao({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new st(u,h),d=new Mn(-1,1,1,-1,0,1),g=null,b=null,p=!1,m,v=null,y=[],_=!1;this.setSize=function(M,S){a.setSize(M,S),o!==null&&o.setSize(M,S),l!==null&&l.setSize(M,S);for(let x=0;x<y.length;x++){let w=y[x];w.setSize&&w.setSize(M,S)}},this.setEffects=function(M){y=M,_=y.length>0&&y[0].isRenderPass===!0;let S=a.width,x=a.height;y.length>0&&o===null&&(o=new Rt(S,x,{type:ui,depthBuffer:!1,stencilBuffer:!1}),l=new Rt(S,x,{type:ui,depthBuffer:!1,stencilBuffer:!1}));let w=n===!0&&y.some(P=>P.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new Wi(S,x),s===!0&&(c.format=wn,c.type=fs)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let P=0;P<y.length;P++){let C=y[P];C.setSize&&C.setSize(S,x),w&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(M,S){if(p||M.toneMapping===Fi&&y.length===0)return!1;if(v=S,S!==null){let x=S.width,w=S.height;(a.width!==x||a.height!==w)&&this.setSize(x,w)}return _===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=Fi,!0},this.hasRenderPass=function(){return _},this.end=function(M,S){M.toneMapping=m,p=!0;let x=a,w=o;for(let P=0;P<y.length;P++){let C=y[P];C.enabled!==!1&&(C.render(M,w,x,S),C.needsSwap!==!1&&(x=w,w=w===o?l:o))}if(g!==M.outputColorSpace||b!==M.toneMapping){g=M.outputColorSpace,b=M.toneMapping,h.defines={},qe.getTransfer(g)===nt&&(h.defines.SRGB_TRANSFER="");let P=lb[b];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,M.setRenderTarget(v),M.render(f,d),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var cd=new St,ld=new Wi(1,1),hd=new Or(1),ud=new Ar,fd=new io,dd=new Ur,Hf=[],Gf=[],Vf=new Float32Array(16),Wf=new Float32Array(9),qf=new Float32Array(4);function or(r,e,t){let i=r[0];if(i<=0||i>0)return r;let n=e*t,s=Hf[n];if(s===void 0&&(s=new Float32Array(n),Hf[n]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function zt(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function Ht(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function hc(r,e){let t=Gf[e];t===void 0&&(t=new Int32Array(e),Gf[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function ub(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function fb(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;r.uniform2fv(this.addr,e),Ht(t,e)}}function db(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;r.uniform3fv(this.addr,e),Ht(t,e)}}function pb(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;r.uniform4fv(this.addr,e),Ht(t,e)}}function mb(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(zt(t,i))return;qf.set(i),r.uniformMatrix2fv(this.addr,!1,qf),Ht(t,i)}}function gb(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(zt(t,i))return;Wf.set(i),r.uniformMatrix3fv(this.addr,!1,Wf),Ht(t,i)}}function bb(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(zt(t,i))return;Vf.set(i),r.uniformMatrix4fv(this.addr,!1,Vf),Ht(t,i)}}function xb(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function vb(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;r.uniform2iv(this.addr,e),Ht(t,e)}}function _b(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;r.uniform3iv(this.addr,e),Ht(t,e)}}function yb(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;r.uniform4iv(this.addr,e),Ht(t,e)}}function Mb(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Sb(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;r.uniform2uiv(this.addr,e),Ht(t,e)}}function wb(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;r.uniform3uiv(this.addr,e),Ht(t,e)}}function Tb(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;r.uniform4uiv(this.addr,e),Ht(t,e)}}function uc(r){return r.version===0&&(r.compareFunction=Bl,r.needsUpdate=!0),r}function Eb(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?s=uc(ld):s=cd,t.setTexture2D(e||s,n)}function Ab(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||fd,n)}function Rb(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=uc(hd):s=dd,t.setTextureCube(e||s,n)}function Cb(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||ud,n)}function Pb(r){switch(r){case 5126:return ub;case 35664:return fb;case 35665:return db;case 35666:return pb;case 35674:return mb;case 35675:return gb;case 35676:return bb;case 5124:case 35670:return xb;case 35667:case 35671:return vb;case 35668:case 35672:return _b;case 35669:case 35673:return yb;case 5125:return Mb;case 36294:return Sb;case 36295:return wb;case 36296:return Tb;case 35678:case 36198:case 36298:case 36306:case 35682:return Eb;case 35679:case 36299:case 36307:return Ab;case 35680:case 36300:case 36308:case 36293:return Rb;case 36289:case 36303:case 36311:case 36292:return Cb}}function Ib(r,e){r.uniform1fv(this.addr,e)}function Db(r,e){let t=or(e,this.size,2);r.uniform2fv(this.addr,t)}function Lb(r,e){let t=or(e,this.size,3);r.uniform3fv(this.addr,t)}function Fb(r,e){let t=or(e,this.size,4);r.uniform4fv(this.addr,t)}function Nb(r,e){let t=or(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Ub(r,e){let t=or(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Ob(r,e){let t=or(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function kb(r,e){r.uniform1iv(this.addr,e)}function Bb(r,e){r.uniform2iv(this.addr,e)}function zb(r,e){r.uniform3iv(this.addr,e)}function Hb(r,e){r.uniform4iv(this.addr,e)}function Gb(r,e){r.uniform1uiv(this.addr,e)}function Vb(r,e){r.uniform2uiv(this.addr,e)}function Wb(r,e){r.uniform3uiv(this.addr,e)}function qb(r,e){r.uniform4uiv(this.addr,e)}function Xb(r,e,t){let i=this.cache,n=e.length,s=hc(t,n);zt(i,s)||(r.uniform1iv(this.addr,s),Ht(i,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=uc(ld):a=cd;for(let o=0;o!==n;++o)t.setTexture2D(e[o]||a,s[o])}function jb(r,e,t){let i=this.cache,n=e.length,s=hc(t,n);zt(i,s)||(r.uniform1iv(this.addr,s),Ht(i,s));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||fd,s[a])}function Kb(r,e,t){let i=this.cache,n=e.length,s=hc(t,n);zt(i,s)||(r.uniform1iv(this.addr,s),Ht(i,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=uc(hd):a=dd;for(let o=0;o!==n;++o)t.setTextureCube(e[o]||a,s[o])}function Jb(r,e,t){let i=this.cache,n=e.length,s=hc(t,n);zt(i,s)||(r.uniform1iv(this.addr,s),Ht(i,s));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||ud,s[a])}function Yb(r){switch(r){case 5126:return Ib;case 35664:return Db;case 35665:return Lb;case 35666:return Fb;case 35674:return Nb;case 35675:return Ub;case 35676:return Ob;case 5124:case 35670:return kb;case 35667:case 35671:return Bb;case 35668:case 35672:return zb;case 35669:case 35673:return Hb;case 5125:return Gb;case 36294:return Vb;case 36295:return Wb;case 36296:return qb;case 35678:case 36198:case 36298:case 36306:case 35682:return Xb;case 35679:case 36299:case 36307:return jb;case 35680:case 36300:case 36308:case 36293:return Kb;case 36289:case 36303:case 36311:case 36292:return Jb}}var Ql=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Pb(t.type)}},eh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yb(t.type)}},th=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(e,t[o.id],i)}}},Zl=/(\w+)(\])?(\[|\.)?/g;function Xf(r,e){r.seq.push(e),r.map[e.id]=e}function Zb(r,e,t){let i=r.name,n=i.length;for(Zl.lastIndex=0;;){let s=Zl.exec(i),a=Zl.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Xf(t,c===void 0?new Ql(o,r,e):new eh(o,r,e));break}else{let h=t.map[o];h===void 0&&(h=new th(o),Xf(t,h)),t=h}}}var rr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Zb(o,l,this)}let n=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(a):s.push(a);n.length>0&&(this.seq=n.concat(s))}setValue(e,t,i,n){let s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,s=e.length;n!==s;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function jf(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var $b=37297,Qb=0;function ex(r,e){let t=r.split(`
`),i=[],n=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=n;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Kf=new ke;function tx(r){qe._getMatrix(Kf,qe.workingColorSpace,r);let e=`mat3( ${Kf.elements.map(t=>t.toFixed(4))} )`;switch(qe.getTransfer(r)){case Tr:return[e,"LinearTransferOETF"];case nt:return[e,"sRGBTransferOETF"];default:return Ae("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Jf(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+ex(r.getShaderSource(e),o)}else return s}function ix(r,e){let t=tx(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var nx={[yl]:"Linear",[Ml]:"Reinhard",[Sl]:"Cineon",[wl]:"ACESFilmic",[El]:"AgX",[Al]:"Neutral",[Tl]:"Custom"};function sx(r,e){let t=nx[e];return t===void 0?(Ae("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var cc=new N;function rx(){qe.getLuminanceCoefficients(cc);let r=cc.x.toFixed(4),e=cc.y.toFixed(4),t=cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ax(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(na).join(`
`)}function ox(r){let e=[];for(let t in r){let i=r[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function cx(r,e){let t={},i=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(e,n),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function na(r){return r!==""}function Yf(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Zf(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var lx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ih(r){return r.replace(lx,hx)}function hx(r,e){let t=Ge[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ih(t)}var ux=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $f(r){return r.replace(ux,fx)}function fx(r,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Qf(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var dx={[os]:"SHADOWMAP_TYPE_PCF",[$s]:"SHADOWMAP_TYPE_VSM"};function px(r){return dx[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var mx={[er]:"ENVMAP_MODE_REFRACTION"};function gx(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":mx[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var bx={[_l]:"ENVMAP_BLENDING_MULTIPLY",[bf]:"ENVMAP_BLENDING_MIX",[xf]:"ENVMAP_BLENDING_ADD"};function xx(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":bx[r.combine]||"ENVMAP_BLENDING_NONE"}function vx(r,e,t,i){let n=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=px(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=gx(t),h=xx(t),f=ax(t),d=ox(s),g=n.createProgram(),b,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(na).join(`
`),b.length>0&&(b+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(na).join(`
`),p.length>0&&(p+=`
`)):(b=[Qf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(na).join(`
`),p=[Qf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fi?"#define TONE_MAPPING":"",t.toneMapping!==Fi?Ge.tonemapping_pars_fragment:"",t.toneMapping!==Fi?sx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,ix("linearToOutputTexel",t.outputColorSpace),rx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(na).join(`
`)),a=ih(a),a=Yf(a,t),a=Zf(a,t),o=ih(o),o=Yf(o,t),o=Zf(o,t),a=$f(a),o=$f(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,b=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,p=["#define varying in",t.glslVersion===Gl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+b+a,y=m+p+o,_=jf(n,n.VERTEX_SHADER,v),M=jf(n,n.FRAGMENT_SHADER,y);n.attachShader(g,_),n.attachShader(g,M),t.index0AttributeName!==void 0?n.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function S(C){if(r.debug.checkShaderErrors){let D=n.getProgramInfoLog(g)||"",U=n.getShaderInfoLog(_)||"",L=n.getShaderInfoLog(M)||"",R=D.trim(),k=U.trim(),G=L.trim(),B=!0,Z=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(B=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,g,_,M);else{let W=Jf(n,_,"vertex"),Q=Jf(n,M,"fragment");Oe("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+R+`
`+W+`
`+Q)}else R!==""?Ae("WebGLProgram: Program Info Log:",R):(k===""||G==="")&&(Z=!1);Z&&(C.diagnostics={runnable:B,programLog:R,vertexShader:{log:k,prefix:b},fragmentShader:{log:G,prefix:p}})}n.deleteShader(_),n.deleteShader(M),x=new rr(n,g),w=cx(n,g)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=n.getProgramParameter(g,$b)),P},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Qb++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=M,this}var _x=0,nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new sh(e),t.set(e,i)),i}},sh=class{constructor(e){this.id=_x++,this.code=e,this.usedTimes=0}};function yx(r){return r===zn||r===Qr||r===ea}function Mx(r,e,t,i,n,s){let a=new Rr,o=new nh,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,w,P,C,D,U){let L=C.fog,R=D.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=e.get(x.envMap||k,G),Z=f[x.type],W=i.precision;x.precision!==null&&(W=i.getMaxPrecision(x.precision),W!==x.precision&&Ae("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let Q=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,te=Q!==void 0?Q.length:0,_e=0;R.morphAttributes.position!==void 0&&(_e=1),R.morphAttributes.normal!==void 0&&(_e=2),R.morphAttributes.color!==void 0&&(_e=3);let Ue,J,ne,pe;if(Z){let ge=sn[Z];Ue=ge.vertexShader,J=ge.fragmentShader}else{Ue=x.vertexShader,J=x.fragmentShader;let ge=o.getVertexShaderStage(x),at=o.getFragmentShaderStage(x);o.update(x,ge,at),ne=ge.id,pe=at.id}let Te=r.getRenderTarget(),me=r.state.buffers.depth.getReversed(),He=D.isInstancedMesh===!0,Pt=D.isBatchedMesh===!0,Ne=!!x.map,rt=!!x.matcap,ht=!!B,Ke=ht&&B.isPMREMTexture===!0,Kt=!!x.aoMap,kt=!!x.lightMap,pi=!!x.bumpMap&&x.wireframe===!1,xt=!!x.normalMap,Ki=!!x.displacementMap,Gt=!!x.emissiveMap,Ai=!!x.metalnessMap,Ri=!!x.roughnessMap,Ci=x.anisotropy>0,O=x.clearcoat>0,Pi=x.diffuseRoughness>0,gt=x.dispersion>0,bt=x.retroreflectivity>0,de=x.iridescence>0,Bt=x.sheen>0,Le=x.transmission>0,Be=Ci&&!!x.anisotropyMap,A=O&&!!x.clearcoatMap,T=O&&!!x.clearcoatNormalMap,H=O&&!!x.clearcoatRoughnessMap,ie=Pi&&!!x.diffuseRoughnessMap,ee=de&&!!x.iridescenceMap,ae=de&&!!x.iridescenceThicknessMap,ue=Bt&&!!x.sheenColorMap,K=Bt&&!!x.sheenRoughnessMap,Y=!!x.specularMap,ce=!!x.specularColorMap,I=!!x.specularIntensityMap,$=Le&&!!x.transmissionMap,j=Le&&!!x.thicknessMap,le=!!x.gradientMap,re=!!x.alphaMap,oe=x.alphaTest>0,Pe=!!x.alphaHash,We=!!x.extensions,se=Fi;x.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(se=r.toneMapping);let Ie=Ke?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ve={shaderID:Z,shaderType:x.type,shaderName:x.name,vertexShader:Ue,fragmentShader:J,defines:x.defines,customVertexShaderID:ne,customFragmentShaderID:pe,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:Pt,batchingColor:Pt&&D._colorsTexture!==null,instancing:He,instancingColor:He&&D.instanceColor!==null,instancingMorph:He&&D.morphTexture!==null,outputColorSpace:Te===null?r.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:qe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ne,matcap:rt,envMap:ht,envMapMode:ht&&B.mapping,envMapPMREM:Ke,envMapMaxLod:Ke?Ie.length-1:null,envMapSize:Ke?Ie[0].width:null,aoMap:Kt,lightMap:kt,bumpMap:pi,normalMap:xt,displacementMap:Ki,emissiveMap:Gt,normalMapObjectSpace:xt&&x.normalMapType===Mf,normalMapTangentSpace:xt&&x.normalMapType===sc,packedNormalMap:xt&&x.normalMapType===sc&&yx(x.normalMap.format),metalnessMap:Ai,roughnessMap:Ri,anisotropy:Ci,anisotropyMap:Be,clearcoat:O,clearcoatMap:A,clearcoatNormalMap:T,clearcoatRoughnessMap:H,diffuseRoughness:Pi,diffuseRoughnessMap:ie,dispersion:gt,retroreflection:bt,iridescence:de,iridescenceMap:ee,iridescenceThicknessMap:ae,sheen:Bt,sheenColorMap:ue,sheenRoughnessMap:K,specularMap:Y,specularColorMap:ce,specularIntensityMap:I,transmission:Le,transmissionMap:$,thicknessMap:j,gradientMap:le,opaque:x.transparent===!1&&x.blending===Qs&&x.alphaToCoverage===!1,alphaMap:re,alphaTest:oe,alphaHash:Pe,combine:x.combine,mapUv:Ne&&d(x.map.channel),aoMapUv:Kt&&d(x.aoMap.channel),lightMapUv:kt&&d(x.lightMap.channel),bumpMapUv:pi&&d(x.bumpMap.channel),normalMapUv:xt&&d(x.normalMap.channel),displacementMapUv:Ki&&d(x.displacementMap.channel),emissiveMapUv:Gt&&d(x.emissiveMap.channel),metalnessMapUv:Ai&&d(x.metalnessMap.channel),roughnessMapUv:Ri&&d(x.roughnessMap.channel),anisotropyMapUv:Be&&d(x.anisotropyMap.channel),clearcoatMapUv:A&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(x.sheenRoughnessMap.channel),specularMapUv:Y&&d(x.specularMap.channel),specularColorMapUv:ce&&d(x.specularColorMap.channel),specularIntensityMapUv:I&&d(x.specularIntensityMap.channel),transmissionMapUv:$&&d(x.transmissionMap.channel),thicknessMapUv:j&&d(x.thicknessMap.channel),alphaMapUv:re&&d(x.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(xt||Ci),vertexNormals:!!R.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!R.attributes.uv&&(Ne||re),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||R.attributes.normal===void 0&&xt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:me,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:_e,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:U.filter(ge=>ge.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:se,decodeVideoTexture:Ne&&x.map.isVideoTexture===!0&&qe.getTransfer(x.map.colorSpace)===nt,decodeVideoTextureEmissive:Gt&&x.emissiveMap.isVideoTexture===!0&&qe.getTransfer(x.emissiveMap.colorSpace)===nt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Tt,flipSided:x.side===Zt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:We&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&x.extensions.multiDraw===!0||Pt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ve.vertexUv1s=l.has(1),Ve.vertexUv2s=l.has(2),Ve.vertexUv3s=l.has(3),l.clear(),Ve}function b(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)w.push(P),w.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(p(w,x),m(w,x),w.push(r.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function p(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function m(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let w=f[x.type],P;if(w){let C=sn[w];P=Ff.clone(C.uniforms)}else P=x.uniforms;return P}function y(x,w){let P=u.get(w);return P!==void 0?++P.usedTimes:(P=new vx(r,w,x,n),c.push(P),u.set(w,P)),P}function _(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function M(x){o.remove(x)}function S(){o.dispose()}return{getParameters:g,getProgramCacheKey:b,getUniforms:v,acquireProgram:y,releaseProgram:_,releaseShaderCache:M,programs:c,dispose:S}}function Sx(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function i(a){r.delete(a)}function n(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:s}}function wx(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function ed(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function td(){let r=[],e=0,t=[],i=[],n=[];function s(){e=0,t.length=0,i.length=0,n.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,g,b,p,m){let v=r[e];return v===void 0?(v={id:f.id,object:f,geometry:d,material:g,materialVariant:a(f),groupOrder:b,renderOrder:f.renderOrder,z:p,group:m},r[e]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=g,v.materialVariant=a(f),v.groupOrder=b,v.renderOrder=f.renderOrder,v.z=p,v.group=m),e++,v}function l(f,d,g,b,p,m,v){v.reversedDepth===!0&&(p=-p);let y=o(f,d,g,b,p,m);g.transmission>0?i.push(y):g.transparent===!0?n.push(y):t.push(y)}function c(f,d,g,b,p,m){let v=o(f,d,g,b,p,m);g.transmission>0?i.unshift(v):g.transparent===!0?n.unshift(v):t.unshift(v)}function u(f,d){t.length>1&&t.sort(f||wx),i.length>1&&i.sort(d||ed),n.length>1&&n.sort(d||ed)}function h(){for(let f=e,d=r.length;f<d;f++){let g=r[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:n,init:s,push:l,unshift:c,finish:h,sort:u}}function Tx(){let r=new WeakMap;function e(i,n){let s=r.get(i),a;return s===void 0?(a=new td,r.set(i,[a])):n>=s.length?(a=new td,s.push(a)):a=s[n],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function Ex(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new ve};break;case"SpotLight":t={position:new N,direction:new N,color:new ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new ve,groundColor:new ve};break;case"RectAreaLight":t={color:new ve,position:new N,halfWidth:new N,halfHeight:new N};break}return r[e.id]=t,t}}}function Ax(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var Rx=0;function Cx(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Px(r){let e=new Ex,t=Ax(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);let n=new N,s=new Ce,a=new Ce;function o(c){let u=0,h=0,f=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let d=0,g=0,b=0,p=0,m=0,v=0,y=0,_=0,M=0,S=0,x=0,w=0,P=0,C=0;c.sort(Cx);for(let U=0,L=c.length;U<L;U++){let R=c[U],k=R.color,G=R.intensity,B=R.distance,Z=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===zn?Z=R.shadow.map.texture:Z=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=k.r*G,h+=k.g*G,f+=k.b*G;else if(R.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(R.sh.coefficients[W],G);C++}else if(R.isSunLight){let W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Q=R.shadow,te=t.get(R);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),i.sunShadow[g]=te,i.sunShadowMap[g]=Z;let _e=Q.getViewportCount();for(let Ue=0;Ue<_e;Ue++)i.sunShadowMatrix[b+Ue]=Q.getMatrix(Ue),i.sunShadowCascade[b+Ue]=Q._cascadeData[Ue];b+=_e,g++}i.sun[d]=W,d++}else if(R.isDirectionalLight){let W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Q=R.shadow,te=t.get(R);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,i.directionalShadow[p]=te,i.directionalShadowMap[p]=Z,i.directionalShadowMatrix[p]=R.shadow.matrix,M++}i.directional[p]=W,p++}else if(R.isSpotLight){let W=e.get(R);W.position.setFromMatrixPosition(R.matrixWorld),W.color.copy(k).multiplyScalar(G),W.distance=B,W.coneCos=Math.cos(R.angle),W.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),W.decay=R.decay,i.spot[v]=W;let Q=R.shadow;if(R.map&&(i.spotLightMap[w]=R.map,w++,Q.updateMatrices(R),R.castShadow&&P++),i.spotLightMatrix[v]=Q.matrix,R.castShadow){let te=t.get(R);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,i.spotShadow[v]=te,i.spotShadowMap[v]=Z,x++}v++}else if(R.isRectAreaLight){let W=e.get(R);W.color.copy(k).multiplyScalar(G),W.halfWidth.set(R.width*.5,0,0),W.halfHeight.set(0,R.height*.5,0),i.rectArea[y]=W,y++}else if(R.isPointLight){let W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),W.distance=R.distance,W.decay=R.decay,R.castShadow){let Q=R.shadow,te=t.get(R);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,te.shadowCameraNear=Q.camera.near,te.shadowCameraFar=Q.camera.far,i.pointShadow[m]=te,i.pointShadowMap[m]=Z,i.pointShadowMatrix[m]=R.shadow.matrix,S++}i.point[m]=W,m++}else if(R.isHemisphereLight){let W=e.get(R);W.skyColor.copy(R.color).multiplyScalar(G),W.groundColor.copy(R.groundColor).multiplyScalar(G),i.hemi[_]=W,_++}}y>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let D=i.hash;(D.sunLength!==d||D.directionalLength!==p||D.pointLength!==m||D.spotLength!==v||D.rectAreaLength!==y||D.hemiLength!==_||D.numSunShadows!==g||D.numDirectionalShadows!==M||D.numPointShadows!==S||D.numSpotShadows!==x||D.numSpotMaps!==w||D.numLightProbes!==C)&&(i.sun.length=d,i.directional.length=p,i.spot.length=v,i.rectArea.length=y,i.point.length=m,i.hemi.length=_,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+w-P,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=C,D.sunLength=d,D.directionalLength=p,D.pointLength=m,D.spotLength=v,D.rectAreaLength=y,D.hemiLength=_,D.numSunShadows=g,D.numDirectionalShadows=M,D.numPointShadows=S,D.numSpotShadows=x,D.numSpotMaps=w,D.numLightProbes=C,i.version=Rx++)}function l(c,u){let h=0,f=0,d=0,g=0,b=0,p=0,m=u.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){let _=c[v];if(_.isSunLight){let M=i.sun[h];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(m),h++}else if(_.isDirectionalLight){let M=i.directional[f];M.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(m),f++}else if(_.isSpotLight){let M=i.spot[g];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(m),g++}else if(_.isRectAreaLight){let M=i.rectArea[b];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),a.identity(),s.copy(_.matrixWorld),s.premultiply(m),a.extractRotation(s),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),b++}else if(_.isPointLight){let M=i.point[d];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let M=i.hemi[p];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:i}}function id(r){let e=new Px(r),t=[],i=[],n=[];function s(h){u.camera=h,t.length=0,i.length=0,n.length=0}function a(h){h.isLightProbeGrid?n.push(h):t.push(h)}function o(h){i.push(h)}function l(){e.setup(t),n.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ix(r){let e=new WeakMap;function t(n,s=0){let a=e.get(n),o;return a===void 0?(o=new id(r),e.set(n,[o])):s>=a.length?(o=new id(r),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Dx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Fx=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],Nx=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],nd=new Ce,ia=new N,$l=new N;function Ux(r,e,t){let i=new kn,n=new Re,s=new Re,a=new Ze,o=new js,l=new oo,c={},u=t.maxTextureSize,h={[en]:Zt,[Zt]:en,[Tt]:Tt},f=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:Dx,fragmentShader:Lx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ct;g.setAttribute("position",new ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new st(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=os;let m=this.type;this.render=function(S,x,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Qu&&(Ae("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=os);let P=r.getRenderTarget(),C=r.getActiveCubeFace(),D=r.getActiveMipmapLevel(),U=r.state;U.setBlending(cs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let L=m!==this.type;L&&x.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(k=>k.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,k=S.length;R<k;R++){let G=S[R],B=G.shadow;if(B===void 0){Ae("WebGLShadowMap:",G,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;n.copy(B.mapSize);let Z=B.getFrameExtents();n.multiply(Z),s.copy(B.mapSize),(n.x>u||n.y>u)&&(n.x>u&&(s.x=Math.floor(u/Z.x),n.x=s.x*Z.x,B.mapSize.x=s.x),n.y>u&&(s.y=Math.floor(u/Z.y),n.y=s.y*Z.y,B.mapSize.y=s.y));let W=r.state.buffers.depth.getReversed();if(B.camera._reversedDepth=W,B.map===null||L===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===$s){if(G.isPointLight){Ae("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Rt(n.x,n.y,{format:zn,type:ui,minFilter:Mt,magFilter:Mt,generateMipmaps:!1}),B.map.texture.name=G.name+".shadowMap",B.map.depthTexture=new Wi(n.x,n.y,hi),B.map.depthTexture.name=G.name+".shadowMapDepth",B.map.depthTexture.format=mn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=At,B.map.depthTexture.magFilter=At}else G.isPointLight?(B.map=new sa(n.x),B.map.depthTexture=new Or(n.x,Ti)):(B.map=new Rt(n.x,n.y),B.map.depthTexture=new Wi(n.x,n.y,Ti)),B.map.depthTexture.name=G.name+".shadowMap",B.map.depthTexture.format=mn,this.type===os?(B.map.depthTexture.compareFunction=W?kl:Ol,B.map.depthTexture.minFilter=Mt,B.map.depthTexture.magFilter=Mt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=At,B.map.depthTexture.magFilter=At);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==n.x||B.map.height!==n.y)&&B.map.setSize(n.x,n.y);let Q=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();G.isPointLight!==!0&&B.updateMatrices(G,w);let te=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:w.layers;for(let _e=0;_e<Q;_e++){let Ue=B.getCamera(_e);if(G.isPointLight){let J=B.camera,ne=B.matrix,pe=G.distance||J.far;pe!==J.far&&(J.far=pe,J.updateProjectionMatrix()),ia.setFromMatrixPosition(G.matrixWorld),J.position.copy(ia),$l.copy(J.position),$l.add(Fx[_e]),J.up.copy(Nx[_e]),J.lookAt($l),J.updateMatrixWorld(),ne.makeTranslation(-ia.x,-ia.y,-ia.z),nd.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),B._frustum.setFromProjectionMatrix(nd,J.coordinateSystem,J.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)r.setRenderTarget(B.map,_e),r.clear();else{_e===0&&(r.setRenderTarget(B.map),r.clear());let J=B.getViewport(_e);a.set(s.x*J.x,s.y*J.y,s.x*J.z,s.y*J.w),U.viewport(a)}i=B.getFrustum(_e),_(x,w,Ue,G,te,this.type)}B.isPointLightShadow!==!0&&this.type===$s&&v(B,w),B.needsUpdate=!1}m=this.type,p.needsUpdate=!1,r.setRenderTarget(P,C,D)};function v(S,x){let w=e.update(b);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Rt(n.x,n.y,{format:zn,type:ui}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(x,null,w,f,b,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(x,null,w,d,b,null)}function y(S,x,w,P){let C=null,D=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)C=D;else if(C=w.isPointLight===!0?l:o,r.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=C.uuid,L=x.uuid,R=c[U];R===void 0&&(R={},c[U]=R);let k=R[L];k===void 0&&(k=C.clone(),R[L]=k,x.addEventListener("dispose",M)),C=k}if(C.visible=x.visible,C.wireframe=x.wireframe,P===$s?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:h[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=r.properties.get(C);U.light=w}return C}function _(S,x,w,P,C,D){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===$s)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let R=e.update(S),k=S.material;if(Array.isArray(k)){let G=R.groups;for(let B=0,Z=G.length;B<Z;B++){let W=G[B],Q=k[W.materialIndex];if(Q&&Q.visible){let te=y(S,Q,P,D);S.onBeforeShadow(r,S,x,w,R,te,W),r.renderBufferDirect(w,null,R,te,S,W),S.onAfterShadow(r,S,x,w,R,te,W)}}}else if(k.visible){let G=y(S,k,P,D);S.onBeforeShadow(r,S,x,w,R,G,null),r.renderBufferDirect(w,null,R,G,S,null),S.onAfterShadow(r,S,x,w,R,G,null)}}let L=S.children;for(let R=0,k=L.length;R<k;R++)_(L[R],x,w,P,C,D)}function M(S){S.target.removeEventListener("dispose",M);for(let w in c){let P=c[w],C=S.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function Ox(r,e){function t(){let I=!1,$=new Ze,j=null,le=new Ze(0,0,0,0);return{setMask:function(re){j!==re&&!I&&(r.colorMask(re,re,re,re),j=re)},setLocked:function(re){I=re},setClear:function(re,oe,Pe,We,se){se===!0&&(re*=We,oe*=We,Pe*=We),$.set(re,oe,Pe,We),le.equals($)===!1&&(r.clearColor(re,oe,Pe,We),le.copy($))},reset:function(){I=!1,j=null,le.set(-1,0,0,0)}}}function i(){let I=!1,$=!1,j=null,le=null,re=null;return{setReversed:function(oe){if($!==oe){let Pe=e.get("EXT_clip_control");oe?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),$=oe;let We=re;re=null,this.setClear(We)}},getReversed:function(){return $},setTest:function(oe){oe?me(r.DEPTH_TEST):He(r.DEPTH_TEST)},setMask:function(oe){j!==oe&&!I&&(r.depthMask(oe),j=oe)},setFunc:function(oe){if($&&(oe=Df[oe]),le!==oe){switch(oe){case ja:r.depthFunc(r.NEVER);break;case Ka:r.depthFunc(r.ALWAYS);break;case Ja:r.depthFunc(r.LESS);break;case Ls:r.depthFunc(r.LEQUAL);break;case Ya:r.depthFunc(r.EQUAL);break;case Za:r.depthFunc(r.GEQUAL);break;case $a:r.depthFunc(r.GREATER);break;case Qa:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}le=oe}},setLocked:function(oe){I=oe},setClear:function(oe){re!==oe&&(re=oe,$&&(oe=1-oe),r.clearDepth(oe))},reset:function(){I=!1,j=null,le=null,re=null,$=!1}}}function n(){let I=!1,$=null,j=null,le=null,re=null,oe=null,Pe=null,We=null,se=null;return{setTest:function(Ie){I||(Ie?me(r.STENCIL_TEST):He(r.STENCIL_TEST))},setMask:function(Ie){$!==Ie&&!I&&(r.stencilMask(Ie),$=Ie)},setFunc:function(Ie,Ve,ge){(j!==Ie||le!==Ve||re!==ge)&&(r.stencilFunc(Ie,Ve,ge),j=Ie,le=Ve,re=ge)},setOp:function(Ie,Ve,ge){(oe!==Ie||Pe!==Ve||We!==ge)&&(r.stencilOp(Ie,Ve,ge),oe=Ie,Pe=Ve,We=ge)},setLocked:function(Ie){I=Ie},setClear:function(Ie){se!==Ie&&(r.clearStencil(Ie),se=Ie)},reset:function(){I=!1,$=null,j=null,le=null,re=null,oe=null,Pe=null,We=null,se=null}}}let s=new t,a=new i,o=new n,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,g=[],b=null,p=!1,m=null,v=null,y=null,_=null,M=null,S=null,x=null,w=new ve(0,0,0),P=0,C=!1,D=null,U=null,L=null,R=null,k=null,G=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Z=0,W=r.getParameter(r.VERSION);W.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=Z>=1):W.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=Z>=2);let Q=null,te={},_e=r.getParameter(r.SCISSOR_BOX),Ue=r.getParameter(r.VIEWPORT),J=new Ze().fromArray(_e),ne=new Ze().fromArray(Ue);function pe(I,$,j,le){let re=new Uint8Array(4),oe=r.createTexture();r.bindTexture(I,oe),r.texParameteri(I,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(I,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Pe=0;Pe<j;Pe++)I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY?r.texImage3D($,0,r.RGBA,1,1,le,0,r.RGBA,r.UNSIGNED_BYTE,re):r.texImage2D($+Pe,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,re);return oe}let Te={};Te[r.TEXTURE_2D]=pe(r.TEXTURE_2D,r.TEXTURE_2D,1),Te[r.TEXTURE_CUBE_MAP]=pe(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[r.TEXTURE_2D_ARRAY]=pe(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Te[r.TEXTURE_3D]=pe(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),me(r.DEPTH_TEST),a.setFunc(Ls),pi(!1),xt(ml),me(r.CULL_FACE),Kt(cs);function me(I){u[I]!==!0&&(r.enable(I),u[I]=!0)}function He(I){u[I]!==!1&&(r.disable(I),u[I]=!1)}function Pt(I,$){return f[I]!==$?(r.bindFramebuffer(I,$),f[I]=$,I===r.DRAW_FRAMEBUFFER&&(f[r.FRAMEBUFFER]=$),I===r.FRAMEBUFFER&&(f[r.DRAW_FRAMEBUFFER]=$),!0):!1}function Ne(I,$){let j=g,le=!1;if(I){j=d.get($),j===void 0&&(j=[],d.set($,j));let re=I.textures;if(j.length!==re.length||j[0]!==r.COLOR_ATTACHMENT0){for(let oe=0,Pe=re.length;oe<Pe;oe++)j[oe]=r.COLOR_ATTACHMENT0+oe;j.length=re.length,le=!0}}else j[0]!==r.BACK&&(j[0]=r.BACK,le=!0);le&&r.drawBuffers(j)}function rt(I){return b!==I?(r.useProgram(I),b=I,!0):!1}let ht={[ls]:r.FUNC_ADD,[ef]:r.FUNC_SUBTRACT,[tf]:r.FUNC_REVERSE_SUBTRACT};ht[nf]=r.MIN,ht[sf]=r.MAX;let Ke={[rf]:r.ZERO,[xo]:r.ONE,[af]:r.SRC_COLOR,[vl]:r.SRC_ALPHA,[ff]:r.SRC_ALPHA_SATURATE,[hf]:r.DST_COLOR,[cf]:r.DST_ALPHA,[of]:r.ONE_MINUS_SRC_COLOR,[Kr]:r.ONE_MINUS_SRC_ALPHA,[uf]:r.ONE_MINUS_DST_COLOR,[lf]:r.ONE_MINUS_DST_ALPHA,[df]:r.CONSTANT_COLOR,[pf]:r.ONE_MINUS_CONSTANT_COLOR,[mf]:r.CONSTANT_ALPHA,[gf]:r.ONE_MINUS_CONSTANT_ALPHA};function Kt(I,$,j,le,re,oe,Pe,We,se,Ie){if(I===cs){p===!0&&(He(r.BLEND),p=!1);return}if(p===!1&&(me(r.BLEND),p=!0),I!==bo){if(I!==m||Ie!==C){if((v!==ls||M!==ls)&&(r.blendEquation(r.FUNC_ADD),v=ls,M=ls),Ie)switch(I){case Qs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case gl:r.blendFunc(r.ONE,r.ONE);break;case bl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case xl:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Oe("WebGLState: Invalid blending: ",I);break}else switch(I){case Qs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case gl:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case bl:Oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xl:Oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Oe("WebGLState: Invalid blending: ",I);break}y=null,_=null,S=null,x=null,w.set(0,0,0),P=0,m=I,C=Ie}return}re=re||$,oe=oe||j,Pe=Pe||le,($!==v||re!==M)&&(r.blendEquationSeparate(ht[$],ht[re]),v=$,M=re),(j!==y||le!==_||oe!==S||Pe!==x)&&(r.blendFuncSeparate(Ke[j],Ke[le],Ke[oe],Ke[Pe]),y=j,_=le,S=oe,x=Pe),(We.equals(w)===!1||se!==P)&&(r.blendColor(We.r,We.g,We.b,se),w.copy(We),P=se),m=I,C=!1}function kt(I,$){I.side===Tt?He(r.CULL_FACE):me(r.CULL_FACE);let j=I.side===Zt;$&&(j=!j),pi(j),I.blending===Qs&&I.transparent===!1?Kt(cs):Kt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),s.setMask(I.colorWrite);let le=I.stencilWrite;o.setTest(le),le&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Gt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?me(r.SAMPLE_ALPHA_TO_COVERAGE):He(r.SAMPLE_ALPHA_TO_COVERAGE)}function pi(I){D!==I&&(I?r.frontFace(r.CW):r.frontFace(r.CCW),D=I)}function xt(I){I!==Zu?(me(r.CULL_FACE),I!==U&&(I===ml?r.cullFace(r.BACK):I===$u?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):He(r.CULL_FACE),U=I}function Ki(I){I!==L&&(B&&r.lineWidth(I),L=I)}function Gt(I,$,j){I?(me(r.POLYGON_OFFSET_FILL),(R!==$||k!==j)&&(R=$,k=j,a.getReversed()&&($=-$,j=-j),r.polygonOffset($,j))):He(r.POLYGON_OFFSET_FILL)}function Ai(I){I?me(r.SCISSOR_TEST):He(r.SCISSOR_TEST)}function Ri(I){I===void 0&&(I=r.TEXTURE0+G-1),Q!==I&&(r.activeTexture(I),Q=I)}function Ci(I,$,j){j===void 0&&(Q===null?j=r.TEXTURE0+G-1:j=Q);let le=te[j];le===void 0&&(le={type:void 0,texture:void 0},te[j]=le),(le.type!==I||le.texture!==$)&&(Q!==j&&(r.activeTexture(j),Q=j),r.bindTexture(I,$||Te[I]),le.type=I,le.texture=$)}function O(){let I=te[Q];I!==void 0&&I.type!==void 0&&(r.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Pi(){try{r.compressedTexImage2D(...arguments)}catch(I){Oe("WebGLState:",I)}}function gt(){try{r.compressedTexImage3D(...arguments)}catch(I){Oe("WebGLState:",I)}}function bt(){try{r.texSubImage2D(...arguments)}catch(I){Oe("WebGLState:",I)}}function de(){try{r.texSubImage3D(...arguments)}catch(I){Oe("WebGLState:",I)}}function Bt(){try{r.compressedTexSubImage2D(...arguments)}catch(I){Oe("WebGLState:",I)}}function Le(){try{r.compressedTexSubImage3D(...arguments)}catch(I){Oe("WebGLState:",I)}}function Be(){try{r.texStorage2D(...arguments)}catch(I){Oe("WebGLState:",I)}}function A(){try{r.texStorage3D(...arguments)}catch(I){Oe("WebGLState:",I)}}function T(){try{r.texImage2D(...arguments)}catch(I){Oe("WebGLState:",I)}}function H(){try{r.texImage3D(...arguments)}catch(I){Oe("WebGLState:",I)}}function ie(I){return h[I]!==void 0?h[I]:r.getParameter(I)}function ee(I,$){h[I]!==$&&(r.pixelStorei(I,$),h[I]=$)}function ae(I){J.equals(I)===!1&&(r.scissor(I.x,I.y,I.z,I.w),J.copy(I))}function ue(I){ne.equals(I)===!1&&(r.viewport(I.x,I.y,I.z,I.w),ne.copy(I))}function K(I,$){let j=c.get($);j===void 0&&(j=new WeakMap,c.set($,j));let le=j.get(I);le===void 0&&(le=r.getUniformBlockIndex($,I.name),r.uniformBlockBinding($,le,le),j.set(I,le))}function Y(I,$,j){let re=c.get($).get(I);l[re]!==j&&(r.bindBufferBase(r.UNIFORM_BUFFER,re,j),l[re]=j)}function ce(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),u={},h={},Q=null,te={},f={},l={},d=new WeakMap,g=[],b=null,p=!1,m=null,v=null,y=null,_=null,M=null,S=null,x=null,w=new ve(0,0,0),P=0,C=!1,D=null,U=null,L=null,R=null,k=null,J.set(0,0,r.canvas.width,r.canvas.height),ne.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:me,disable:He,bindFramebuffer:Pt,drawBuffers:Ne,useProgram:rt,setBlending:Kt,setMaterial:kt,setFlipSided:pi,setCullFace:xt,setLineWidth:Ki,setPolygonOffset:Gt,setScissorTest:Ai,activeTexture:Ri,bindTexture:Ci,unbindTexture:O,compressedTexImage2D:Pi,compressedTexImage3D:gt,texImage2D:T,texImage3D:H,pixelStorei:ee,getParameter:ie,updateUBOMapping:K,uniformBlockBinding:Y,texStorage2D:Be,texStorage3D:A,texSubImage2D:bt,texSubImage3D:de,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Le,scissor:ae,viewport:ue,reset:ce}}function kx(r,e,t,i,n,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Re,u=new WeakMap,h=new Set,f,d=new WeakMap,g=new Set,b=new FinalizationRegistry(A=>g.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,T){return p?new OffscreenCanvas(A,T):Us("canvas")}function v(A,T,H){let ie=1,ee=Be(A);if((ee.width>H||ee.height>H)&&(ie=H/Math.max(ee.width,ee.height)),ie<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ae=Math.floor(ie*ee.width),ue=Math.floor(ie*ee.height);f===void 0&&(f=m(ae,ue));let K=T?m(ae,ue):f;return K.width=ae,K.height=ue,K.getContext("2d").drawImage(A,0,0,ae,ue),Ae("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+ae+"x"+ue+")."),K}else return"data"in A&&Ae("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),A;return A}function y(A){return A.generateMipmaps}function _(A){r.generateMipmap(A)}function M(A){return A.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?r.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function S(A,T,H,ie,ee,ae=!1){if(A!==null){if(r[A]!==void 0)return r[A];Ae("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ue;ie&&(ue=e.get("EXT_texture_norm16"),ue||Ae("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=T;if(T===r.RED&&(H===r.FLOAT&&(K=r.R32F),H===r.HALF_FLOAT&&(K=r.R16F),H===r.UNSIGNED_BYTE&&(K=r.R8),H===r.UNSIGNED_SHORT&&ue&&(K=ue.R16_EXT),H===r.SHORT&&ue&&(K=ue.R16_SNORM_EXT)),T===r.RED_INTEGER&&(H===r.UNSIGNED_BYTE&&(K=r.R8UI),H===r.UNSIGNED_SHORT&&(K=r.R16UI),H===r.UNSIGNED_INT&&(K=r.R32UI),H===r.BYTE&&(K=r.R8I),H===r.SHORT&&(K=r.R16I),H===r.INT&&(K=r.R32I)),T===r.RG&&(H===r.FLOAT&&(K=r.RG32F),H===r.HALF_FLOAT&&(K=r.RG16F),H===r.UNSIGNED_BYTE&&(K=r.RG8),H===r.UNSIGNED_SHORT&&ue&&(K=ue.RG16_EXT),H===r.SHORT&&ue&&(K=ue.RG16_SNORM_EXT)),T===r.RG_INTEGER&&(H===r.UNSIGNED_BYTE&&(K=r.RG8UI),H===r.UNSIGNED_SHORT&&(K=r.RG16UI),H===r.UNSIGNED_INT&&(K=r.RG32UI),H===r.BYTE&&(K=r.RG8I),H===r.SHORT&&(K=r.RG16I),H===r.INT&&(K=r.RG32I)),T===r.RGB_INTEGER&&(H===r.UNSIGNED_BYTE&&(K=r.RGB8UI),H===r.UNSIGNED_SHORT&&(K=r.RGB16UI),H===r.UNSIGNED_INT&&(K=r.RGB32UI),H===r.BYTE&&(K=r.RGB8I),H===r.SHORT&&(K=r.RGB16I),H===r.INT&&(K=r.RGB32I)),T===r.RGBA_INTEGER&&(H===r.UNSIGNED_BYTE&&(K=r.RGBA8UI),H===r.UNSIGNED_SHORT&&(K=r.RGBA16UI),H===r.UNSIGNED_INT&&(K=r.RGBA32UI),H===r.BYTE&&(K=r.RGBA8I),H===r.SHORT&&(K=r.RGBA16I),H===r.INT&&(K=r.RGBA32I)),T===r.RGB&&(H===r.UNSIGNED_SHORT&&ue&&(K=ue.RGB16_EXT),H===r.SHORT&&ue&&(K=ue.RGB16_SNORM_EXT),H===r.UNSIGNED_INT_5_9_9_9_REV&&(K=r.RGB9_E5),H===r.UNSIGNED_INT_10F_11F_11F_REV&&(K=r.R11F_G11F_B10F)),T===r.RGBA){let Y=ae?Tr:qe.getTransfer(ee);H===r.FLOAT&&(K=r.RGBA32F),H===r.HALF_FLOAT&&(K=r.RGBA16F),H===r.UNSIGNED_BYTE&&(K=Y===nt?r.SRGB8_ALPHA8:r.RGBA8),H===r.UNSIGNED_SHORT&&ue&&(K=ue.RGBA16_EXT),H===r.SHORT&&ue&&(K=ue.RGBA16_SNORM_EXT),H===r.UNSIGNED_SHORT_4_4_4_4&&(K=r.RGBA4),H===r.UNSIGNED_SHORT_5_5_5_1&&(K=r.RGB5_A1)}return(K===r.R16F||K===r.R32F||K===r.RG16F||K===r.RG32F||K===r.RGBA16F||K===r.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function x(A,T){let H;return A?T===null||T===Ti||T===fs?H=r.DEPTH24_STENCIL8:T===hi?H=r.DEPTH32F_STENCIL8:T===nr&&(H=r.DEPTH24_STENCIL8,Ae("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ti||T===fs?H=r.DEPTH_COMPONENT24:T===hi?H=r.DEPTH_COMPONENT32F:T===nr&&(H=r.DEPTH_COMPONENT16),H}function w(A,T){return y(A)===!0||A.isFramebufferTexture&&A.minFilter!==At&&A.minFilter!==Mt?Math.log2(Math.max(T.width,T.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?T.mipmaps.length:1}function P(A){let T=new WeakRef(A);i.get(A).__ref=T,g.add(T),b.register(A,T,T)}function C(A){let T=i.get(A).__ref;T!==void 0&&(g.delete(T),b.unregister(T))}function D(A){L(A.target)}function U(A){R(A.target)}function L(A){A.removeEventListener("dispose",D),C(A),G(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&h.delete(A)}function R(A){A.removeEventListener("dispose",U),C(A),Z(A)}function k(){for(let A of g){let T=A.deref();T!==void 0&&(T.isRenderTarget===!0?R(T):L(T))}g.clear(),h.clear()}function G(A){let T=i.get(A);if(T.__webglInit===void 0)return;let H=A.source,ie=d.get(H);if(ie){let ee=ie[T.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&B(A),Object.keys(ie).length===0&&d.delete(H)}i.remove(A)}function B(A){let T=i.get(A);r.deleteTexture(T.__webglTexture);let H=A.source,ie=d.get(H);delete ie[T.__cacheKey],a.memory.textures--}function Z(A){let T=i.get(A);T.__depthDisposeCallback&&T.__depthDisposeCallback();let H=A.depthTexture;if(H&&H.renderTarget===A&&L(H),A.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(T.__webglFramebuffer[ee]))for(let ae=0;ae<T.__webglFramebuffer[ee].length;ae++)r.deleteFramebuffer(T.__webglFramebuffer[ee][ae]);else r.deleteFramebuffer(T.__webglFramebuffer[ee]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[ee])}else{if(Array.isArray(T.__webglFramebuffer))for(let ee=0;ee<T.__webglFramebuffer.length;ee++)r.deleteFramebuffer(T.__webglFramebuffer[ee]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ee=0;ee<T.__webglColorRenderbuffer.length;ee++)T.__webglColorRenderbuffer[ee]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[ee]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ie=A.textures;for(let ee=0,ae=ie.length;ee<ae;ee++){let ue=i.get(ie[ee]);ue.__webglTexture&&(r.deleteTexture(ue.__webglTexture),a.memory.textures--),i.remove(ie[ee])}i.remove(A)}let W=0;function Q(){W=0}function te(){return W}function _e(A){W=A}function Ue(){let A=W;return A>=n.maxTextures&&Ae("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+n.maxTextures),W+=1,A}function J(A){let T=[];return T.push(A.wrapS),T.push(A.wrapT),T.push(A.wrapR||0),T.push(A.magFilter),T.push(A.minFilter),T.push(A.anisotropy),T.push(A.internalFormat),T.push(A.format),T.push(A.type),T.push(A.generateMipmaps),T.push(A.mipmapsAutoUpdate),T.push(A.premultiplyAlpha),T.push(A.flipY),T.push(A.unpackAlignment),T.push(A.colorSpace),T.join()}function ne(A,T){let H=i.get(A);if(A.isVideoTexture&&Bt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&H.__version!==A.version){let ie=A.image;if(ie===null)Ae("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Ae("WebGLRenderer: Texture marked for update but image is incomplete");else{kt(H,A,T);return}}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,H.__webglTexture,r.TEXTURE0+T)}function pe(A,T){let H=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){kt(H,A,T);return}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,H.__webglTexture,r.TEXTURE0+T)}function Te(A,T){let H=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){kt(H,A,T);return}t.bindTexture(r.TEXTURE_3D,H.__webglTexture,r.TEXTURE0+T)}function me(A,T){let H=i.get(A);if(A.version>0&&H.__version!==A.version){pi(H,A,T);return}t.bindTexture(r.TEXTURE_CUBE_MAP,H.__webglTexture,r.TEXTURE0+T)}let He={[mi]:r.REPEAT,[Di]:r.CLAMP_TO_EDGE,[Fs]:r.MIRRORED_REPEAT},Pt={[At]:r.NEAREST,[_o]:r.NEAREST_MIPMAP_NEAREST,[us]:r.NEAREST_MIPMAP_LINEAR,[Mt]:r.LINEAR,[ir]:r.LINEAR_MIPMAP_NEAREST,[Ni]:r.LINEAR_MIPMAP_LINEAR},Ne={[wf]:r.NEVER,[Bl]:r.ALWAYS,[Tf]:r.LESS,[Ol]:r.LEQUAL,[Ef]:r.EQUAL,[kl]:r.GEQUAL,[Af]:r.GREATER,[Rf]:r.NOTEQUAL};function rt(A,T){if(T.type===hi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Mt||T.magFilter===ir||T.magFilter===us||T.magFilter===Ni||T.minFilter===Mt||T.minFilter===ir||T.minFilter===us||T.minFilter===Ni)&&Ae("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(A,r.TEXTURE_WRAP_S,He[T.wrapS]),r.texParameteri(A,r.TEXTURE_WRAP_T,He[T.wrapT]),(A===r.TEXTURE_3D||A===r.TEXTURE_2D_ARRAY)&&r.texParameteri(A,r.TEXTURE_WRAP_R,He[T.wrapR]),r.texParameteri(A,r.TEXTURE_MAG_FILTER,Pt[T.magFilter]),r.texParameteri(A,r.TEXTURE_MIN_FILTER,Pt[T.minFilter]),T.compareFunction&&(r.texParameteri(A,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(A,r.TEXTURE_COMPARE_FUNC,Ne[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===At||T.minFilter!==us&&T.minFilter!==Ni||T.type===hi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");r.texParameterf(A,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ht(A,T){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,T.addEventListener("dispose",D),P(T));let ie=T.source,ee=d.get(ie);ee===void 0&&(ee={},d.set(ie,ee));let ae=J(T);if(ae!==A.__cacheKey){ee[ae]===void 0&&(ee[ae]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,H=!0),ee[ae].usedTimes++;let ue=ee[A.__cacheKey];ue!==void 0&&(ee[A.__cacheKey].usedTimes--,ue.usedTimes===0&&B(T)),A.__cacheKey=ae,A.__webglTexture=ee[ae].texture}return H}function Ke(A,T,H){return Math.floor(Math.floor(A/H)/T)}function Kt(A,T,H,ie){let ae=A.updateRanges;if(ae.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,H,ie,T.data);else{ae.sort((I,$)=>I.start-$.start);let ue=0;for(let I=1;I<ae.length;I++){let $=ae[ue],j=ae[I],le=$.start+$.count,re=Ke(j.start,T.width,4),oe=Ke($.start,T.width,4);j.start<=le+1&&re===oe&&Ke(j.start+j.count-1,T.width,4)===re?$.count=Math.max($.count,j.start+j.count-$.start):(++ue,ae[ue]=j)}ae.length=ue+1;let K=t.getParameter(r.UNPACK_ROW_LENGTH),Y=t.getParameter(r.UNPACK_SKIP_PIXELS),ce=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,T.width);for(let I=0,$=ae.length;I<$;I++){let j=ae[I],le=Math.floor(j.start/4),re=Math.ceil(j.count/4),oe=le%T.width,Pe=Math.floor(le/T.width),We=re,se=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(r.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(r.TEXTURE_2D,0,oe,Pe,We,se,H,ie,T.data)}A.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,K),t.pixelStorei(r.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(r.UNPACK_SKIP_ROWS,ce)}}function kt(A,T,H){let ie=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ie=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ie=r.TEXTURE_3D);let ee=ht(A,T),ae=T.source;t.bindTexture(ie,A.__webglTexture,r.TEXTURE0+H);let ue=i.get(ae);if(ae.version!==ue.__version||ee===!0){if(t.activeTexture(r.TEXTURE0+H),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let se=qe.getPrimaries(qe.workingColorSpace),Ie=T.colorSpace===Xi?null:qe.getPrimaries(T.colorSpace),Ve=T.colorSpace===Xi||se===Ie?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment);let Y=v(T.image,!1,n.maxTextureSize);Y=Le(T,Y);let ce=s.convert(T.format,T.colorSpace),I=s.convert(T.type),$=S(T.internalFormat,ce,I,T.normalized,T.colorSpace,T.isVideoTexture);rt(ie,T);let j,le=T.mipmaps,re=T.isVideoTexture!==!0,oe=ue.__version===void 0||ee===!0,Pe=ae.dataReady,We=w(T,Y);if(T.isDepthTexture)$=x(T.format===wn,T.type),oe&&(re?t.texStorage2D(r.TEXTURE_2D,1,$,Y.width,Y.height):t.texImage2D(r.TEXTURE_2D,0,$,Y.width,Y.height,0,ce,I,null));else if(T.isDataTexture)if(le.length>0){re&&oe&&t.texStorage2D(r.TEXTURE_2D,We,$,le[0].width,le[0].height);for(let se=0,Ie=le.length;se<Ie;se++)j=le[se],re?Pe&&t.texSubImage2D(r.TEXTURE_2D,se,0,0,j.width,j.height,ce,I,j.data):t.texImage2D(r.TEXTURE_2D,se,$,j.width,j.height,0,ce,I,j.data);T.generateMipmaps=!1}else re?(oe&&t.texStorage2D(r.TEXTURE_2D,We,$,Y.width,Y.height),Pe&&Kt(T,Y,ce,I)):t.texImage2D(r.TEXTURE_2D,0,$,Y.width,Y.height,0,ce,I,Y.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){re&&oe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,We,$,le[0].width,le[0].height,Y.depth);for(let se=0,Ie=le.length;se<Ie;se++)if(j=le[se],T.format!==_i)if(ce!==null)if(re){if(Pe)if(T.layerUpdates.size>0){let Ve=Yl(j.width,j.height,T.format,T.type);for(let ge of T.layerUpdates){let at=j.data.subarray(ge*Ve/j.data.BYTES_PER_ELEMENT,(ge+1)*Ve/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,se,0,0,ge,j.width,j.height,1,ce,at)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,se,0,0,0,j.width,j.height,Y.depth,ce,j.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,se,$,j.width,j.height,Y.depth,0,j.data,0,0);else Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?Pe&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,se,0,0,0,j.width,j.height,Y.depth,ce,I,j.data):t.texImage3D(r.TEXTURE_2D_ARRAY,se,$,j.width,j.height,Y.depth,0,ce,I,j.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{re&&oe&&t.texStorage2D(r.TEXTURE_2D,We,$,le[0].width,le[0].height);for(let se=0,Ie=le.length;se<Ie;se++)j=le[se],T.format!==_i?ce!==null?re?Pe&&t.compressedTexSubImage2D(r.TEXTURE_2D,se,0,0,j.width,j.height,ce,j.data):t.compressedTexImage2D(r.TEXTURE_2D,se,$,j.width,j.height,0,j.data):Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?Pe&&t.texSubImage2D(r.TEXTURE_2D,se,0,0,j.width,j.height,ce,I,j.data):t.texImage2D(r.TEXTURE_2D,se,$,j.width,j.height,0,ce,I,j.data)}else if(T.isDataArrayTexture)if(re){if(oe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,We,$,Y.width,Y.height,Y.depth),Pe)if(T.layerUpdates.size>0){let se=Yl(Y.width,Y.height,T.format,T.type);for(let Ie of T.layerUpdates){let Ve=Y.data.subarray(Ie*se/Y.data.BYTES_PER_ELEMENT,(Ie+1)*se/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Ie,Y.width,Y.height,1,ce,I,Ve)}T.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,ce,I,Y.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,$,Y.width,Y.height,Y.depth,0,ce,I,Y.data);else if(T.isData3DTexture)re?(oe&&t.texStorage3D(r.TEXTURE_3D,We,$,Y.width,Y.height,Y.depth),Pe&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,ce,I,Y.data)):t.texImage3D(r.TEXTURE_3D,0,$,Y.width,Y.height,Y.depth,0,ce,I,Y.data);else if(T.isFramebufferTexture){if(oe)if(re)t.texStorage2D(r.TEXTURE_2D,We,$,Y.width,Y.height);else{let se=Y.width,Ie=Y.height;for(let Ve=0;Ve<We;Ve++)t.texImage2D(r.TEXTURE_2D,Ve,$,se,Ie,0,ce,I,null),se>>=1,Ie>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in r){let se=r.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),Y.parentNode!==se){se.appendChild(Y),h.add(T),se.onpaint=Ie=>{let Ve=Ie.changedElements;for(let ge of h)Ve.includes(ge.image)&&(ge.needsUpdate=!0)},se.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,Y);else{let Ve=r.RGBA,ge=r.RGBA,at=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,Ve,ge,at,Y)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(le.length>0){if(re&&oe){let se=Be(le[0]);t.texStorage2D(r.TEXTURE_2D,We,$,se.width,se.height)}for(let se=0,Ie=le.length;se<Ie;se++)j=le[se],re?Pe&&t.texSubImage2D(r.TEXTURE_2D,se,0,0,ce,I,j):t.texImage2D(r.TEXTURE_2D,se,$,ce,I,j);T.generateMipmaps=!1}else if(re){if(oe){let se=Be(Y);t.texStorage2D(r.TEXTURE_2D,We,$,se.width,se.height)}Pe&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ce,I,Y)}else t.texImage2D(r.TEXTURE_2D,0,$,ce,I,Y);y(T)&&T.mipmapsAutoUpdate===!0&&_(ie),ue.__version=ae.version,T.onUpdate&&T.onUpdate(T)}A.__version=T.version}function pi(A,T,H){if(T.image.length!==6)return;let ie=ht(A,T),ee=T.source;t.bindTexture(r.TEXTURE_CUBE_MAP,A.__webglTexture,r.TEXTURE0+H);let ae=i.get(ee);if(ee.version!==ae.__version||ie===!0){t.activeTexture(r.TEXTURE0+H);let ue=qe.getPrimaries(qe.workingColorSpace),K=T.colorSpace===Xi?null:qe.getPrimaries(T.colorSpace),Y=T.colorSpace===Xi||ue===K?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let ce=T.isCompressedTexture||T.image[0].isCompressedTexture,I=T.image[0]&&T.image[0].isDataTexture,$=[];for(let ge=0;ge<6;ge++)!ce&&!I?$[ge]=v(T.image[ge],!0,n.maxCubemapSize):$[ge]=I?T.image[ge].image:T.image[ge],$[ge]=Le(T,$[ge]);let j=$[0],le=s.convert(T.format,T.colorSpace),re=s.convert(T.type),oe=S(T.internalFormat,le,re,T.normalized,T.colorSpace),Pe=T.isVideoTexture!==!0,We=ae.__version===void 0||ie===!0,se=ee.dataReady,Ie=w(T,j);rt(r.TEXTURE_CUBE_MAP,T);let Ve;if(T.isDepthTexture){if(oe=x(T.format===wn,T.type),We)if(Pe)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,oe,j.width,j.height);else for(let ge=0;ge<6;ge++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,oe,j.width,j.height,0,le,re,null)}else if(ce){Pe&&We&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Ie,oe,j.width,j.height);for(let ge=0;ge<6;ge++){Ve=$[ge].mipmaps;for(let at=0;at<Ve.length;at++){let Vt=Ve[at];T.format!==_i?le!==null?Pe?se&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,at,0,0,Vt.width,Vt.height,le,Vt.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,at,oe,Vt.width,Vt.height,0,Vt.data):Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,at,0,0,Vt.width,Vt.height,le,re,Vt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,at,oe,Vt.width,Vt.height,0,le,re,Vt.data)}}}else{if(Ve=T.mipmaps,Pe&&We){Ve.length>0&&Ie++;let ge=Be($[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Ie,oe,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(I){Pe?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,$[ge].width,$[ge].height,le,re,$[ge].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,oe,$[ge].width,$[ge].height,0,le,re,$[ge].data);for(let at=0;at<Ve.length;at++){let Rn=Ve[at].image[ge].image;Pe?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,at+1,0,0,Rn.width,Rn.height,le,re,Rn.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,at+1,oe,Rn.width,Rn.height,0,le,re,Rn.data)}}else{Pe?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,le,re,$[ge]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,oe,le,re,$[ge]);for(let at=0;at<Ve.length;at++){let Vt=Ve[at];Pe?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,at+1,0,0,le,re,Vt.image[ge]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,at+1,oe,le,re,Vt.image[ge])}}}y(T)&&T.mipmapsAutoUpdate===!0&&_(r.TEXTURE_CUBE_MAP),ae.__version=ee.version,T.onUpdate&&T.onUpdate(T)}A.__version=T.version}function xt(A,T,H,ie,ee,ae){let ue=s.convert(H.format,H.colorSpace),K=s.convert(H.type),Y=S(H.internalFormat,ue,K,H.normalized,H.colorSpace),ce=i.get(T),I=i.get(H);if(I.__renderTarget=T,!ce.__hasExternalTextures){let $=Math.max(1,T.width>>ae),j=Math.max(1,T.height>>ae);ee===r.TEXTURE_3D||ee===r.TEXTURE_2D_ARRAY?t.texImage3D(ee,ae,Y,$,j,T.depth,0,ue,K,null):t.texImage2D(ee,ae,Y,$,j,0,ue,K,null)}t.bindFramebuffer(r.FRAMEBUFFER,A),de(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ie,ee,I.__webglTexture,0,bt(T)):(ee===r.TEXTURE_2D||ee>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ie,ee,I.__webglTexture,ae),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ki(A,T,H){if(r.bindRenderbuffer(r.RENDERBUFFER,A),T.depthBuffer){let ie=T.depthTexture,ee=ie&&ie.isDepthTexture?ie.type:null,ae=x(T.stencilBuffer,ee),ue=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;de(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,bt(T),ae,T.width,T.height):H?r.renderbufferStorageMultisample(r.RENDERBUFFER,bt(T),ae,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,ae,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,ue,r.RENDERBUFFER,A)}else{let ie=T.textures;for(let ee=0;ee<ie.length;ee++){let ae=ie[ee],ue=s.convert(ae.format,ae.colorSpace),K=s.convert(ae.type),Y=S(ae.internalFormat,ue,K,ae.normalized,ae.colorSpace);de(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,bt(T),Y,T.width,T.height):H?r.renderbufferStorageMultisample(r.RENDERBUFFER,bt(T),Y,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,Y,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Gt(A,T,H){let ie=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,A),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(T.depthTexture);ee.__renderTarget=T;let ae=ie?T.depthTexture.image[0]:T.depthTexture.image;(!ee.__webglTexture||ae.width!==T.width||ae.height!==T.height)&&(ae.width=T.width,ae.height=T.height,T.depthTexture.needsUpdate=!0),ie?me(T.depthTexture,0):ne(T.depthTexture,0);let ue=ee.__webglTexture,K=bt(T),Y=ie?r.TEXTURE_CUBE_MAP_POSITIVE_X+H:r.TEXTURE_2D,ce=T.depthTexture.format===wn?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(T.depthTexture.format===mn)de(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ce,Y,ue,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,ce,Y,ue,0);else if(T.depthTexture.format===wn)de(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ce,Y,ue,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,ce,Y,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ai(A){let T=i.get(A),H=A.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==A.depthTexture){let ie=A.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ie){let ee=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ie.removeEventListener("dispose",ee)};ie.addEventListener("dispose",ee),T.__depthDisposeCallback=ee}T.__boundDepthTexture=ie}if(A.depthTexture&&!T.__autoAllocateDepthBuffer)if(H)for(let ie=0;ie<6;ie++)Gt(T.__webglFramebuffer[ie],A,ie);else A.texture.mipmaps.length>0?Gt(T.__webglFramebuffer[0],A,0):Gt(T.__webglFramebuffer,A,0);else if(H){T.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[ie]),T.__webglDepthbuffer[ie]===void 0)T.__webglDepthbuffer[ie]=r.createRenderbuffer(),Ki(T.__webglDepthbuffer[ie],A,!1);else{let ee=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ae=T.__webglDepthbuffer[ie];r.bindRenderbuffer(r.RENDERBUFFER,ae),r.framebufferRenderbuffer(r.FRAMEBUFFER,ee,r.RENDERBUFFER,ae)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),Ki(T.__webglDepthbuffer,A,!1);else{let ee=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ae=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ae),r.framebufferRenderbuffer(r.FRAMEBUFFER,ee,r.RENDERBUFFER,ae)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ri(A,T,H){let ie=i.get(A);T!==void 0&&xt(ie.__webglFramebuffer,A,A.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),H!==void 0&&Ai(A)}function Ci(A){let T=A.texture,H=i.get(A),ie=i.get(T);A.addEventListener("dispose",U),P(A);let ee=A.textures,ae=A.isWebGLCubeRenderTarget===!0,ue=ee.length>1;if(ue||(ie.__webglTexture===void 0&&(ie.__webglTexture=r.createTexture()),ie.__version=T.version,a.memory.textures++),ae){H.__webglFramebuffer=[];for(let K=0;K<6;K++)if(T.mipmaps.length>0){H.__webglFramebuffer[K]=[];for(let Y=0;Y<T.mipmaps.length;Y++)H.__webglFramebuffer[K][Y]=r.createFramebuffer()}else H.__webglFramebuffer[K]=r.createFramebuffer()}else{if(T.mipmaps.length>0){H.__webglFramebuffer=[];for(let K=0;K<T.mipmaps.length;K++)H.__webglFramebuffer[K]=r.createFramebuffer()}else H.__webglFramebuffer=r.createFramebuffer();if(ue)for(let K=0,Y=ee.length;K<Y;K++){let ce=i.get(ee[K]);ce.__webglTexture===void 0&&(ce.__webglTexture=r.createTexture(),a.memory.textures++)}if(A.samples>0&&de(A)===!1){H.__webglMultisampledFramebuffer=r.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let K=0;K<ee.length;K++){let Y=ee[K];H.__webglColorRenderbuffer[K]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,H.__webglColorRenderbuffer[K]);let ce=s.convert(Y.format,Y.colorSpace),I=s.convert(Y.type),$=S(Y.internalFormat,ce,I,Y.normalized,Y.colorSpace,A.isXRRenderTarget===!0),j=bt(A);r.renderbufferStorageMultisample(r.RENDERBUFFER,j,$,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+K,r.RENDERBUFFER,H.__webglColorRenderbuffer[K])}r.bindRenderbuffer(r.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=r.createRenderbuffer(),Ki(H.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ae){t.bindTexture(r.TEXTURE_CUBE_MAP,ie.__webglTexture),rt(r.TEXTURE_CUBE_MAP,T);for(let K=0;K<6;K++)if(T.mipmaps.length>0)for(let Y=0;Y<T.mipmaps.length;Y++)xt(H.__webglFramebuffer[K][Y],A,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+K,Y);else xt(H.__webglFramebuffer[K],A,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);y(T)?_(r.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let K=0,Y=ee.length;K<Y;K++){let ce=ee[K],I=i.get(ce),$=r.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&($=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture($,I.__webglTexture),rt($,ce),xt(H.__webglFramebuffer,A,ce,r.COLOR_ATTACHMENT0+K,$,0),y(ce)&&_($)}t.unbindTexture()}else{let K=r.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(K=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(K,ie.__webglTexture),rt(K,T),T.mipmaps.length>0)for(let Y=0;Y<T.mipmaps.length;Y++)xt(H.__webglFramebuffer[Y],A,T,r.COLOR_ATTACHMENT0,K,Y);else xt(H.__webglFramebuffer,A,T,r.COLOR_ATTACHMENT0,K,0);y(T)?_(K):T.mipmaps.length>0&&r.texParameteri(K,r.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&Ai(A)}function O(A){let T=A.textures;for(let H=0,ie=T.length;H<ie;H++){let ee=T[H];if(y(ee)&&ee.mipmapsAutoUpdate===!0){let ae=M(A),ue=i.get(ee).__webglTexture;t.bindTexture(ae,ue),_(ae),t.unbindTexture()}}}let Pi=[];function gt(A){if(A.samples>0){if(de(A)===!1){let T=A.textures,H=A.width,ie=A.height,ee=r.COLOR_BUFFER_BIT,ae=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ue=i.get(A),K=T.length>1;if(K)for(let ce=0;ce<T.length;ce++)t.bindFramebuffer(r.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ce,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,ue.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ce,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let ce=0;ce<T.length;ce++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ee|=r.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ee|=r.STENCIL_BUFFER_BIT)),K){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ue.__webglColorRenderbuffer[ce]);let I=i.get(T[ce]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,I,0)}r.blitFramebuffer(0,0,H,ie,0,0,H,ie,ee,r.NEAREST),l===!0&&(Pi.length=0,Pi.push(r.COLOR_ATTACHMENT0+ce),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Pi.push(ae),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Pi))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),K)for(let ce=0;ce<T.length;ce++){t.bindFramebuffer(r.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ce,r.RENDERBUFFER,ue.__webglColorRenderbuffer[ce]);let I=i.get(T[ce]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,ue.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ce,r.TEXTURE_2D,I,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let T=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function bt(A){return Math.min(n.maxSamples,A.samples)}function de(A){let T=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Bt(A){let T=a.render.frame;u.get(A)!==T&&(u.set(A,T),A.update())}function Le(A,T){let H=A.colorSpace,ie=A.format,ee=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==Yt&&H!==Xi&&(qe.getTransfer(H)===nt?(ie!==_i||ee!==vi)&&Ae("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Oe("WebGLTextures: Unsupported texture color space:",H)),T}function Be(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Ue,this.resetTextureUnits=Q,this.getTextureUnits=te,this.setTextureUnits=_e,this.setTexture2D=ne,this.setTexture2DArray=pe,this.setTexture3D=Te,this.setTextureCube=me,this.rebindTextures=Ri,this.setupRenderTarget=Ci,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=Ai,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=de,this.dispose=k}function Bx(r,e){function t(i,n=Xi){let s,a=qe.getTransfer(n);if(i===vi)return r.UNSIGNED_BYTE;if(i===Mo)return r.UNSIGNED_SHORT_4_4_4_4;if(i===So)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Il)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Dl)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===Cl)return r.BYTE;if(i===Pl)return r.SHORT;if(i===nr)return r.UNSIGNED_SHORT;if(i===yo)return r.INT;if(i===Ti)return r.UNSIGNED_INT;if(i===hi)return r.FLOAT;if(i===ui)return r.HALF_FLOAT;if(i===Ll)return r.ALPHA;if(i===Fl)return r.RGB;if(i===_i)return r.RGBA;if(i===mn)return r.DEPTH_COMPONENT;if(i===wn)return r.DEPTH_STENCIL;if(i===wo)return r.RED;if(i===To)return r.RED_INTEGER;if(i===zn)return r.RG;if(i===Eo)return r.RG_INTEGER;if(i===Ao)return r.RGBA_INTEGER;if(i===Jr||i===Yr||i===Zr||i===$r)if(a===nt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Jr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Yr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Zr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$r)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Jr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Yr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Zr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$r)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ro||i===Co||i===Po||i===Io)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ro)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Co)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Po)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Io)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Do||i===Lo||i===Fo||i===No||i===Uo||i===Qr||i===Oo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Do||i===Lo)return a===nt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Fo)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===No)return s.COMPRESSED_R11_EAC;if(i===Uo)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Qr)return s.COMPRESSED_RG11_EAC;if(i===Oo)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ko||i===Bo||i===zo||i===Ho||i===Go||i===Vo||i===Wo||i===qo||i===Xo||i===jo||i===Ko||i===Jo||i===Yo||i===Zo)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ko)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Bo)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===zo)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ho)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Go)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Vo)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Wo)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===qo)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xo)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jo)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ko)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Jo)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Yo)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Zo)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$o||i===Qo||i===ec)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===$o)return a===nt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Qo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ec)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===tc||i===ic||i===ea||i===nc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===tc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ic)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ea)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===nc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fs?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:t}}var zx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hx=`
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

}`,rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new kr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new si({vertexShader:zx,fragmentShader:Hx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new bn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ah=class extends Zi{constructor(e,t){super();let i=this,n=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null,b=typeof XRWebGLBinding<"u",p=new rh,m={},v=t.getContextAttributes(),y=null,_=null,M=[],S=[],x=new Re,w=null,P=null,C=new Ut;C.viewport=new Ze;let D=new Ut;D.viewport=new Ze;let U=[C,D],L=new go,R=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ne=M[J];return ne===void 0&&(ne=new Bs,M[J]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(J){let ne=M[J];return ne===void 0&&(ne=new Bs,M[J]=ne),ne.getGripSpace()},this.getHand=function(J){let ne=M[J];return ne===void 0&&(ne=new Bs,M[J]=ne),ne.getHandSpace()};function G(J){let ne=S.indexOf(J.inputSource);if(ne===-1)return;let pe=M[ne];pe!==void 0&&(pe.update(J.inputSource,J.frame,c||a),pe.dispatchEvent({type:J.type,data:J.inputSource}))}function B(){n.removeEventListener("select",G),n.removeEventListener("selectstart",G),n.removeEventListener("selectend",G),n.removeEventListener("squeeze",G),n.removeEventListener("squeezestart",G),n.removeEventListener("squeezeend",G),n.removeEventListener("end",B),n.removeEventListener("inputsourceschange",Z);for(let J=0;J<M.length;J++){let ne=S[J];ne!==null&&(S[J]=null,M[J].disconnect(ne))}R=null,k=null,p.reset();for(let J in m)delete m[J];if(e.setRenderTarget(y),d=null,f=null,h=null,n=null,_=null,Ue.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),P!==null){let J=P.camera;J.fov=P.fov,J.zoom=P.zoom,J.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&Ae("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&Ae("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&b&&(h=new XRWebGLBinding(n,t)),h},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(J){if(n=J,n!==null){if(y=e.getRenderTarget(),n.addEventListener("select",G),n.addEventListener("selectstart",G),n.addEventListener("selectend",G),n.addEventListener("squeeze",G),n.addEventListener("squeezestart",G),n.addEventListener("squeezeend",G),n.addEventListener("end",B),n.addEventListener("inputsourceschange",Z),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,Te=null,me=null;v.depth&&(me=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=v.stencil?wn:mn,Te=v.stencil?fs:Ti);let He={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(He),n.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Rt(f.textureWidth,f.textureHeight,{format:_i,type:vi,depthTexture:new Wi(f.textureWidth,f.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let pe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(n,t,pe),n.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Rt(d.framebufferWidth,d.framebufferHeight,{format:_i,type:vi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Ue.setContext(n),Ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Z(J){for(let ne=0;ne<J.removed.length;ne++){let pe=J.removed[ne],Te=S.indexOf(pe);Te>=0&&(S[Te]=null,M[Te].disconnect(pe))}for(let ne=0;ne<J.added.length;ne++){let pe=J.added[ne],Te=S.indexOf(pe);if(Te===-1){for(let He=0;He<M.length;He++)if(He>=S.length){S.push(pe),Te=He;break}else if(S[He]===null){S[He]=pe,Te=He;break}if(Te===-1)break}let me=M[Te];me&&me.connect(pe)}}function W(J,ne){ne===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ne.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(n===null)return;let ne=J.near,pe=J.far;p.texture!==null&&(p.depthNear>0&&(ne=p.depthNear),p.depthFar>0&&(pe=p.depthFar)),L.near=D.near=C.near=ne,L.far=D.far=C.far=pe,(R!==L.near||k!==L.far)&&(n.updateRenderState({depthNear:L.near,depthFar:L.far}),R=L.near,k=L.far),L.layers.mask=J.layers.mask|6,C.layers.mask=L.layers.mask&-5,D.layers.mask=L.layers.mask&-3;let Te=J.parent,me=L.cameras;W(L,Te);for(let He=0;He<me.length;He++)W(me[He],Te);L.projectionMatrix.copy(C.projectionMatrix),L.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&J.isPerspectiveCamera&&(P={camera:J,fov:J.fov,zoom:J.zoom}),Q(J,L,Te)};function Q(J,ne,pe){pe===null?J.matrix.copy(ne.matrixWorld):(J.matrix.copy(pe.matrixWorld),J.matrix.invert(),J.matrix.multiply(ne.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ne.projectionMatrix),J.projectionMatrixInverse.copy(ne.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=is*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(J){return m[J]};let te=null;function _e(J,ne){if(u=ne.getViewerPose(c||a),g=ne,u!==null){let pe=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let Te=!1;pe.length!==L.cameras.length&&(L.cameras.length=0,Te=!0);for(let Ne=0;Ne<pe.length;Ne++){let rt=pe[Ne],ht=null;if(d!==null)ht=d.getViewport(rt);else{let Kt=h.getViewSubImage(f,rt);ht=Kt.viewport,Ne===0&&(e.setRenderTargetTextures(_,Kt.colorTexture,Kt.depthStencilTexture),e.setRenderTarget(_))}let Ke=U[Ne];Ke===void 0&&(Ke=new Ut,Ke.layers.enable(Ne),Ke.viewport=new Ze,U[Ne]=Ke),Ke.matrix.fromArray(rt.transform.matrix),Ke.matrix.decompose(Ke.position,Ke.quaternion,Ke.scale),Ke.projectionMatrix.fromArray(rt.projectionMatrix),Ke.projectionMatrixInverse.copy(Ke.projectionMatrix).invert(),Ke.viewport.set(ht.x,ht.y,ht.width,ht.height),Ne===0&&(L.matrix.copy(Ke.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Te===!0&&L.cameras.push(Ke)}let me=n.enabledFeatures;if(me&&me.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&b){h=i.getBinding();let Ne=h.getDepthInformation(pe[0]);Ne&&Ne.isValid&&Ne.texture&&p.init(Ne,n.renderState)}if(me&&me.includes("camera-access")&&b){e.state.unbindTexture(),h=i.getBinding();for(let Ne=0;Ne<pe.length;Ne++){let rt=pe[Ne].camera;if(rt){let ht=m[rt];ht||(ht=new kr,m[rt]=ht);let Ke=h.getCameraImage(rt);ht.sourceTexture=Ke}}}}for(let pe=0;pe<M.length;pe++){let Te=S[pe],me=M[pe];Te!==null&&me!==void 0&&me.update(Te,ne,c||a)}te&&te(J,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),g=null}let Ue=new sd;Ue.setAnimationLoop(_e),this.setAnimationLoop=function(J){te=J},this.dispose=function(){}}},Gx=new Ce,pd=new ke;pd.set(-1,0,0,0,1,0,0,0,1);function Vx(r,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,jl(r)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function n(p,m,v,y,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(p,m):m.isMeshLambertMaterial?(s(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(p,m),h(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,_)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),b(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,y):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Zt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Zt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=e.get(m),y=v.envMap,_=v.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(Gx.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(pd),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=y*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Zt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function b(p,m){let v=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Wx(r,e,t,i){let n={},s={};function a(v,y){let _=y.program;i.uniformBlockBinding(v,_,n[v.id])}function o(v,y){let _=n[v.id];_===void 0&&(g(v),_=l(v),n[v.id]=_,v.addEventListener("dispose",p));let M=y.program;i.updateUBOMapping(v,M);let S=e.render.frame;s[v.id]!==S&&(c(v),s[v.id]=S)}function l(v){let y=r.createBuffer(),_=v.__size,M=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,_,M),r.bindBuffer(r.UNIFORM_BUFFER,null),y}function c(v){let y=n[v.id],_=v.uniforms,M=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let S=0,x=_.length;S<x;S++){let w=_[S];if(Array.isArray(w))for(let P=0,C=w.length;P<C;P++)u(w[P],S,P,M);else u(w,S,0,M)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function u(v,y,_,M){if(f(v,y,_,M)===!0){let S=v.__offset,x=v.value;if(Array.isArray(x)){let w=0;for(let P=0;P<x.length;P++){let C=x[P],D=b(C,!0);h(C,v.__data,w),w+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,v.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,S,v.__data)}}function h(v,y,_){typeof v=="number"||typeof v=="boolean"?y[_]=v:v.isMatrix3?(y[_]=v.elements[0],y[_+1]=v.elements[1],y[_+2]=v.elements[2],y[_+3]=0,y[_+4]=v.elements[3],y[_+5]=v.elements[4],y[_+6]=v.elements[5],y[_+7]=0,y[_+8]=v.elements[6],y[_+9]=v.elements[7],y[_+10]=v.elements[8],y[_+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-_),_):v.toArray(y,_)}function f(v,y,_,M){let S=v.value,x=y+"_"+_;if(Array.isArray(S)){M[x]===void 0&&(M[x]=[]);let w=M[x],P=!1;for(let C=0;C<S.length;C++)d(S[C],w,C)===!0&&(P=!0);return P}return d(S,M,x)}function d(v,y,_){if(y[_]===void 0)return typeof v=="number"||typeof v=="boolean"?y[_]=v:ArrayBuffer.isView(v)?y[_]=v.slice():y[_]=v.clone(),!0;{let M=y[_];if(typeof v=="number"||typeof v=="boolean"){if(M!==v)return y[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(M.equals(v)===!1)return M.copy(v),!0}}return!1}function g(v){let y=v.uniforms,_=0,M=16;for(let x=0,w=y.length;x<w;x++){let P=Array.isArray(y[x])?y[x]:[y[x]];for(let C=0,D=P.length;C<D;C++){let U=P[C],L=Array.isArray(U.value)?U.value:[U.value],R=Array.isArray(y[x])||Array.isArray(U.value),k=_;for(let B=0,Z=L.length;B<Z;B++){let W=L[B],Q=b(W,R),te=_%M,_e=te%Q.boundary,Ue=te+_e;_+=_e,Ue!==0&&M-Ue<Q.storage&&(_+=M-Ue),B===0&&(k=_),_+=Q.storage}let G=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new G((_-k)/Float32Array.BYTES_PER_ELEMENT),U.__offset=k}}let S=_%M;return S>0&&(_+=M-S),v.__size=_,v.__cache={},this}function b(v,y){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?Ae("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):Ae("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(v){let y=v.target;y.removeEventListener("dispose",p),r.deleteBuffer(n[y.id]),delete n[y.id],delete s[y.id]}function m(){for(let v in n)r.deleteBuffer(n[v]);n={},s={}}return{bind:a,update:o,dispose:m}}var qx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),nn=null;function Xx(){return nn===null&&(nn=new On(qx,16,16,zn,ui),nn.name="DFG_LUT",nn.minFilter=Mt,nn.magFilter=Mt,nn.wrapS=Di,nn.wrapT=Di,nn.generateMipmaps=!1,nn.needsUpdate=!0),nn}var lc=class{constructor(e={}){let{canvas:t=Cf(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=vi}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let b=d,p=new Set([Ao,Eo,To]),m=new Set([vi,Ti,nr,fs,Mo,So]),v=new Uint32Array(4),y=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},M=null,S=null,x=[],w=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,U=null,L=null,R=null,k=null;this._outputColorSpace=pt;let G=0,B=0,Z=null,W=-1,Q=null,te=new Ze,_e=new Ze,Ue=null,J=new ve(0),ne=0,pe=t.width,Te=t.height,me=1,He=null,Pt=null,Ne=new Ze(0,0,pe,Te),rt=new Ze(0,0,pe,Te),ht=!1,Ke=new kn,Kt=new no,kt=!1,pi=!1,xt=new Ce,Ki=new N,Gt=new Ze,Ai={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ri=!1;function Ci(){return Z===null?me:1}let O=i;function Pi(E,F){return t.getContext(E,F)}let gt,bt,de,Bt,Le,Be,A,T,H,ie,ee,ae,ue,K,Y,ce,I,$,j,le,re,oe,Pe;try{let E={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ie,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",ge,!1),O===null){let F="webgl2";if(O=Pi(F,E),O===null)throw Pi(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}We()}catch(E){throw t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Oe("WebGLRenderer: "+E.message),E}function We(){gt=new nb(O),gt.init(),re=new Bx(O,gt),bt=new X0(O,gt,e,re),de=new Ox(O,gt),bt.reversedDepthBuffer&&f&&de.buffers.depth.setReversed(!0),L=O.createFramebuffer(),R=O.createFramebuffer(),k=O.createFramebuffer(),Bt=new ab(O),Le=new Sx,Be=new kx(O,gt,de,Le,bt,re,Bt),A=new ib(C),T=new cm(O),oe=new W0(O,T),H=new sb(O,T,Bt,oe),ie=new cb(O,H,T,oe,Bt),$=new ob(O,bt,Be),Y=new j0(Le),ee=new Mx(C,A,gt,bt,oe,Y),ae=new Vx(C,Le),ue=new Tx,K=new Ix(gt),I=new V0(C,A,de,ie,g,l),ce=new Ux(C,ie,bt),Pe=new Wx(O,Bt,bt,de),j=new q0(O,gt,Bt),le=new rb(O,gt,Bt),Bt.programs=ee.programs,C.capabilities=bt,C.extensions=gt,C.properties=Le,C.renderLists=ue,C.shadowMap=ce,C.state=de,C.info=Bt}b!==vi&&(P=new hb(b,t.width,t.height,o,n,s));let se=new ah(C,O);this.xr=se,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let E=gt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=gt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(E){E!==void 0&&(me=E,this.setSize(pe,Te,!1))},this.getSize=function(E){return E.set(pe,Te)},this.setSize=function(E,F,q=!0){if(se.isPresenting){Ae("WebGLRenderer: Can't change size while VR device is presenting.");return}pe=E,Te=F,t.width=Math.floor(E*me),t.height=Math.floor(F*me),q===!0&&(t.style.width=E+"px",t.style.height=F+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(pe*me,Te*me).floor()},this.setDrawingBufferSize=function(E,F,q){pe=E,Te=F,me=q,t.width=Math.floor(E*q),t.height=Math.floor(F*q),this.setViewport(0,0,E,F)},this.setEffects=function(E){if(b===vi){Oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let F=0;F<E.length;F++)if(E[F].isOutputPass===!0){Ae("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(te)},this.getViewport=function(E){return E.copy(Ne)},this.setViewport=function(E,F,q,z){E.isVector4?Ne.set(E.x,E.y,E.z,E.w):Ne.set(E,F,q,z),de.viewport(te.copy(Ne).multiplyScalar(Ci()).round())},this.getScissor=function(E){return E.copy(rt)},this.setScissor=function(E,F,q,z){E.isVector4?rt.set(E.x,E.y,E.z,E.w):rt.set(E,F,q,z),de.scissor(_e.copy(rt).multiplyScalar(Ci()).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(E){de.setScissorTest(ht=E)},this.setOpaqueSort=function(E){He=E},this.setTransparentSort=function(E){Pt=E},this.getClearColor=function(E){return E.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,q=!0){let z=0;if(E){let V=!1;if(Z!==null){let fe=Z.texture.format;V=p.has(fe)}if(V){let fe=Z.texture.type,ye=m.has(fe),he=I.getClearColor(),xe=I.getClearAlpha(),Ee=he.r,ze=he.g,Je=he.b;ye?(v[0]=Ee,v[1]=ze,v[2]=Je,v[3]=xe,O.clearBufferuiv(O.COLOR,0,v)):(y[0]=Ee,y[1]=ze,y[2]=Je,y[3]=xe,O.clearBufferiv(O.COLOR,0,y))}else z|=O.COLOR_BUFFER_BIT}F&&(z|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(z|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&O.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),U=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),I.dispose(),ue.dispose(),K.dispose(),Be.dispose(),Le.dispose(),A.dispose(),ie.dispose(),H.dispose(),oe.dispose(),Pe.dispose(),ee.dispose(),se.dispose(),se.removeEventListener("sessionstart",tu),se.removeEventListener("sessionend",iu),Xn.stop()};function Ie(E){E.preventDefault(),Er("WebGLRenderer: Context Lost."),D=!0}function Ve(){Er("WebGLRenderer: Context Restored."),D=!1;let E=Bt.autoReset,F=ce.enabled,q=ce.autoUpdate,z=ce.needsUpdate,V=ce.type;We(),Bt.autoReset=E,ce.enabled=F,ce.autoUpdate=q,ce.needsUpdate=z,ce.type=V}function ge(E){Oe("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function at(E){let F=E.target;F.removeEventListener("dispose",at),Vt(F)}function Vt(E){Rn(E),Le.remove(E)}function Rn(E){let F=Le.get(E).programs;F!==void 0&&(F.forEach(function(q){ee.releaseProgram(q)}),E.isShaderMaterial&&ee.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,q,z,V,fe){F===null&&(F=Ai);let ye=V.isMesh&&V.matrixWorld.determinantAffine()<0,he=Qd(E,F,q,z,V);de.setMaterial(z,ye);let xe=q.index,Ee=1;if(z.wireframe===!0){if(xe=H.getWireframeAttribute(q),xe===void 0)return;Ee=2}let ze=q.drawRange,Je=q.attributes.position,Me=ze.start*Ee,Ye=(ze.start+ze.count)*Ee;fe!==null&&(Me=Math.max(Me,fe.start*Ee),Ye=Math.min(Ye,(fe.start+fe.count)*Ee)),xe!==null?(Me=Math.max(Me,0),Ye=Math.min(Ye,xe.count)):Je!=null&&(Me=Math.max(Me,0),Ye=Math.min(Ye,Je.count));let It=Ye-Me;if(It<0||It===1/0)return;oe.setup(V,z,he,q,xe);let dt,ut=j;if(xe!==null&&(dt=T.get(xe),ut=le,ut.setIndex(dt)),V.isMesh)z.wireframe===!0?(de.setLineWidth(z.wireframeLinewidth*Ci()),ut.setMode(O.LINES)):ut.setMode(O.TRIANGLES);else if(V.isLine){let ei=z.linewidth;ei===void 0&&(ei=1),de.setLineWidth(ei*Ci()),V.isLineSegments?ut.setMode(O.LINES):V.isLineLoop?ut.setMode(O.LINE_LOOP):ut.setMode(O.LINE_STRIP)}else V.isPoints?ut.setMode(O.POINTS):V.isSprite&&ut.setMode(O.TRIANGLES);if(V.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))ut.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let ei=V._multiDrawStarts,Se=V._multiDrawCounts,ai=V._multiDrawCount,tt=xe?T.get(xe).bytesPerElement:1,jn=Le.get(z).currentProgram.getUniforms();for(let ti=0;ti<ai;ti++)jn.setValue(O,"_gl_DrawID",ti),ut.render(ei[ti]/tt,Se[ti])}else if(V.isInstancedMesh)ut.renderInstances(Me,It,V.count);else if(q.isInstancedBufferGeometry){let ei=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Se=Math.min(q.instanceCount,ei);ut.renderInstances(Me,It,Se)}else ut.render(Me,It)};function eu(E,F,q,z){U!==null&&E.isNodeMaterial&&U.setObject(z,E),kt===!0&&Y.setState(E,q,!1),E.transparent===!0&&E.side===Tt&&E.forceSinglePass===!1?(E.side=Zt,E.needsUpdate=!0,dr(E,F,z),E.side=en,E.needsUpdate=!0,dr(E,F,z),E.side=Tt):dr(E,F,z)}this.compile=function(E,F,q=null){q===null&&(q=E),U!==null&&U.renderStart(E,F,q),S=K.get(q),S.init(F),w.push(S),q.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),E!==q&&E.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),S.setupLights(),U!==null&&U.updateLights(S.state.lightsArray),pi=this.localClippingEnabled,kt=Y.init(this.clippingPlanes,pi),kt===!0&&Y.setGlobalState(this.clippingPlanes,F),U!==null&&ce.render(S.state.shadowsArray,q,F);let z=new Set;return E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let fe=V.material;if(fe)if(Array.isArray(fe))for(let ye=0;ye<fe.length;ye++){let he=fe[ye];eu(he,q,F,V),z.add(he)}else eu(fe,q,F,V),z.add(fe)}),S=w.pop(),U!==null&&U.renderEnd(),z},this.compileAsync=function(E,F,q=null){let z=this.compile(E,F,q);return new Promise(V=>{function fe(){if(z.forEach(function(ye){let xe=Le.get(ye).currentProgram;(xe===void 0||xe.isReady())&&z.delete(ye)}),z.size===0){V(E);return}setTimeout(fe,10)}gt.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let Ic=null;function Zd(E){Ic&&Ic(E)}function tu(){Xn.stop()}function iu(){Xn.start()}let Xn=new sd;Xn.setAnimationLoop(Zd),typeof self<"u"&&Xn.setContext(self),this.setAnimationLoop=function(E){Ic=E,se.setAnimationLoop(E),E===null?Xn.stop():Xn.start()},se.addEventListener("sessionstart",tu),se.addEventListener("sessionend",iu),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){Oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;U!==null&&U.renderStart(E,F);let q=se.enabled===!0&&se.isPresenting===!0,z=P!==null&&(Z===null||q)&&P.begin(C,Z);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(F),F=se.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,F,Z),S=K.get(E,w.length),S.init(F),S.state.textureUnits=Be.getTextureUnits(),w.push(S),xt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Kt.setFromArrayCamera(F):Ke.setFromProjectionMatrix(xt,Li,F.reversedDepth),pi=this.localClippingEnabled,kt=Y.init(this.clippingPlanes,pi),M=ue.get(E,x.length),M.init(),x.push(M),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let ye=C.xr.getDepthSensingMesh();ye!==null&&Dc(ye,F,-1/0,C.sortObjects)}Dc(E,F,0,C.sortObjects),M.finish(),U!==null&&U.updateLights(S.state.lightsArray),C.sortObjects===!0&&M.sort(He,Pt),Ri=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Ri&&I.addToRenderList(M,E),this.info.autoReset===!0&&this.info.reset(),kt===!0&&Y.beginShadows();let V=S.state.shadowsArray;if(ce.render(V,E,F),kt===!0&&Y.endShadows(),(z&&P.hasRenderPass())===!1){let ye=M.opaque,he=M.transmissive;if(S.setupLights(),F.isArrayCamera){let xe=F.cameras;if(he.length>0)for(let Ee=0,ze=xe.length;Ee<ze;Ee++){let Je=xe[Ee];su(ye,he,E,Je)}Ri&&I.render(E);for(let Ee=0,ze=xe.length;Ee<ze;Ee++){let Je=xe[Ee];nu(M,E,Je,Je.viewport)}}else he.length>0&&su(ye,he,E,F),Ri&&I.render(E),nu(M,E,F)}Z!==null&&B===0&&(Be.updateMultisampleRenderTarget(Z),Be.updateRenderTargetMipmap(Z)),z&&P.end(C),E.isScene===!0&&E.onAfterRender(C,E,F),oe.resetDefaultState(),W=-1,Q=null,w.pop(),w.length>0?(S=w[w.length-1],Be.setTextureUnits(S.state.textureUnits),kt===!0&&Y.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?M=x[x.length-1]:M=null,U!==null&&U.renderEnd()};function Dc(E,F,q,z){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let ye=F.isArrayCamera?Kt:Ke;if(!E.frustumCulled||E.intersectsFrustum(ye)){z&&Gt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(xt);let he=ie.update(E),xe=E.material;xe.visible&&M.push(E,he,xe,q,Gt.z,null,F)}}else if(E.isMesh||E.isLine||E.isPoints){let ye=F.isArrayCamera?Kt:Ke;if(!E.frustumCulled||E.intersectsFrustum(ye)){let he=ie.update(E),xe=E.material;if(z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Gt.copy(E.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Gt.copy(he.boundingSphere.center)),Gt.applyMatrix4(E.matrixWorld).applyMatrix4(xt)),Array.isArray(xe)){let Ee=he.groups;for(let ze=0,Je=Ee.length;ze<Je;ze++){let Me=Ee[ze],Ye=xe[Me.materialIndex];Ye&&Ye.visible&&M.push(E,he,Ye,q,Gt.z,Me,F)}}else xe.visible&&M.push(E,he,xe,q,Gt.z,null,F)}}}let fe=E.children;for(let ye=0,he=fe.length;ye<he;ye++)Dc(fe[ye],F,q,z)}function nu(E,F,q,z){let{opaque:V,transmissive:fe,transparent:ye}=E;S.setupLightsView(q),kt===!0&&Y.setGlobalState(C.clippingPlanes,q),z&&de.viewport(te.copy(z)),V.length>0&&xa(V,F,q),fe.length>0&&xa(fe,F,q),ye.length>0&&xa(ye,F,q),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function su(E,F,q,z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[z.id]===void 0){let Me=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[z.id]=new Rt(1,1,{generateMipmaps:!0,type:Me?ui:vi,minFilter:Ni,samples:Math.max(4,bt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:qe.workingColorSpace})}let fe=S.state.transmissionRenderTarget[z.id],ye=z.viewport||te;fe.setSize(ye.z*C.transmissionResolutionScale,ye.w*C.transmissionResolutionScale);let he=C.getRenderTarget(),xe=C.getActiveCubeFace(),Ee=C.getActiveMipmapLevel();C.setRenderTarget(fe),C.getClearColor(J),ne=C.getClearAlpha(),ne<1&&C.setClearColor(16777215,.5),C.clear(),Ri&&I.render(q);let ze=C.toneMapping;C.toneMapping=Fi;let Je=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),S.setupLightsView(z),kt===!0&&Y.setGlobalState(C.clippingPlanes,z),xa(E,q,z),Be.updateMultisampleRenderTarget(fe),Be.updateRenderTargetMipmap(fe),gt.has("WEBGL_multisampled_render_to_texture")===!1){let Me=!1;for(let Ye=0,It=F.length;Ye<It;Ye++){let dt=F[Ye],{object:ut,geometry:ei,material:Se,group:ai}=dt;if(Se.side===Tt&&ut.layers.test(z.layers)){let tt=Se.side;Se.side=Zt,Se.needsUpdate=!0,ru(ut,q,z,ei,Se,ai),Se.side=tt,Se.needsUpdate=!0,Me=!0}}Me===!0&&(Be.updateMultisampleRenderTarget(fe),Be.updateRenderTargetMipmap(fe))}C.setRenderTarget(he,xe,Ee),C.setClearColor(J,ne),Je!==void 0&&(z.viewport=Je),C.toneMapping=ze}function xa(E,F,q){let z=F.isScene===!0?F.overrideMaterial:null;for(let V=0,fe=E.length;V<fe;V++){let ye=E[V],{object:he,geometry:xe,group:Ee}=ye,ze=ye.material;ze.allowOverride===!0&&z!==null&&(ze=z),he.layers.test(q.layers)&&ru(he,F,q,xe,ze,Ee)}}function ru(E,F,q,z,V,fe){U!==null&&V.isNodeMaterial&&U.setObject(E,V),E.onBeforeRender(C,F,q,z,V,fe),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(C,F,q,z,E,fe),V.transparent===!0&&V.side===Tt&&V.forceSinglePass===!1?(V.side=Zt,V.needsUpdate=!0,C.renderBufferDirect(q,F,z,V,E,fe),V.side=en,V.needsUpdate=!0,C.renderBufferDirect(q,F,z,V,E,fe),V.side=Tt):C.renderBufferDirect(q,F,z,V,E,fe),E.onAfterRender(C,F,q,z,V,fe)}function au(E){let F=0;for(let q of E)q.texture!==null&&F++;return F}function dr(E,F,q){F.isScene!==!0&&(F=Ai);let z=Le.get(E),V=S.state.lights,fe=S.state.shadowsArray,ye=V.state.version,he=ee.getParameters(E,V.state,fe,F,q,S.state.lightProbeGridArray),xe=ee.getProgramCacheKey(he),Ee=z.programs;z.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?F.environment:null,z.fog=F.fog;let ze=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;z.envMap=A.get(E.envMap||z.environment,ze),z.envMapRotation=z.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Ee===void 0&&(E.addEventListener("dispose",at),Ee=new Map,z.programs=Ee,z.programVariants=new Map);let Je=Ee.get(xe);if(Je!==void 0){if(z.currentProgram===Je&&z.lightsStateVersion===ye)return cu(E,he),Je}else he.uniforms=ee.getUniforms(E),U!==null&&E.isNodeMaterial&&U.build(E,q,he),E.onBeforeCompile(he,C),Je=ee.acquireProgram(he,xe),Ee.set(xe,Je),z.uniforms=he.uniforms;let Me=z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Me.clippingPlanes=Y.uniform),cu(E,he),z.needsLights=tp(E),z.lightsStateVersion=ye,z.needsLights&&(Me.ambientLightColor.value=V.state.ambient,Me.lightProbe.value=V.state.probe,Me.sunLights.value=V.state.sun,Me.sunLightShadows.value=V.state.sunShadow,Me.directionalLights.value=V.state.directional,Me.directionalLightShadows.value=V.state.directionalShadow,Me.spotLights.value=V.state.spot,Me.spotLightShadows.value=V.state.spotShadow,Me.rectAreaLights.value=V.state.rectArea,Me.ltc_1.value=V.state.rectAreaLTC1,Me.ltc_2.value=V.state.rectAreaLTC2,Me.pointLights.value=V.state.point,Me.pointLightShadows.value=V.state.pointShadow,Me.hemisphereLights.value=V.state.hemi,Me.sunShadowMatrix.value=V.state.sunShadowMatrix,Me.sunShadowCascade.value=V.state.sunShadowCascade,Me.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Me.spotLightMatrix.value=V.state.spotLightMatrix,Me.spotLightMap.value=V.state.spotLightMap,Me.pointShadowMatrix.value=V.state.pointShadowMatrix),z.numLightProbeGrids=au(S.state.lightProbeGridArray),z.currentProgram=Je,z.uniformsList=null,Je}function $d(E,F,q,z,V){let fe=Le.get(E),ye=fe.currentProgram.id+","+z+","+V,he=fe.programVariants.get(ye);return he===void 0?(he=dr(E,F,q),fe.programVariants.set(ye,he)):(fe.currentProgram=he,fe.uniformsList=null,fe.outputColorSpace=z,fe.toneMapping=V),he}function ou(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=rr.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function cu(E,F){let q=Le.get(E);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function Qd(E,F,q,z,V){F.isScene!==!0&&(F=Ai),Be.resetTextureUnits();let fe=F.fog,ye=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?F.environment:null,he=Z===null?C.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:qe.workingColorSpace,xe=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ee=A.get(z.envMap||ye,xe),ze=z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Je=!!q.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Me=!!q.morphAttributes.position,Ye=!!q.morphAttributes.normal,It=!!q.morphAttributes.color,dt=Fi;z.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(dt=C.toneMapping);let ut=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ei=ut!==void 0?ut.length:0,Se=Le.get(z),ai=S.state.lights;if(kt===!0&&(pi===!0||E!==Q)){let vt=E===Q&&z.id===W;Y.setState(z,E,vt)}let tt=!1,jn=!1;z.version===Se.__version?Se.needsLights&&Se.lightsStateVersion!==ai.state.version||V.isBatchedMesh&&Se.batching===!1||!V.isBatchedMesh&&Se.batching===!0||V.isBatchedMesh&&Se.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Se.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Se.instancing===!1||!V.isInstancedMesh&&Se.instancing===!0||V.isSkinnedMesh&&Se.skinning===!1||!V.isSkinnedMesh&&Se.skinning===!0||V.isInstancedMesh&&Se.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Se.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Se.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Se.instancingMorph===!1&&V.morphTexture!==null||Se.envMap!==Ee||z.fog===!0&&Se.fog!==fe||Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==Y.numPlanes||Se.numIntersection!==Y.numIntersection)||Se.vertexAlphas!==ze||Se.vertexTangents!==Je||Se.morphTargets!==Me||Se.morphNormals!==Ye||Se.morphColors!==It||Se.morphTargetsCount!==ei||Se.numLightProbeGrids!==au(S.state.lightProbeGridArray)?tt=!0:(Se.outputColorSpace!==he||Se.toneMapping!==dt)&&(jn=!0):(tt=!0,Se.__version=z.version);let ti=Se.currentProgram;(tt===!0||jn===!0)&&(ti=jn===!0?$d(z,F,V,he,dt):dr(z,F,V),U&&z.isNodeMaterial&&U.onUpdateProgram(z,ti,Se));let va=!1,Cn=!1,Kn=!1,et=ti.getUniforms(),Jt=Se.uniforms;if(de.useProgram(ti.program)&&(va=!0,Cn=!0,Kn=!0),z.id!==W&&(W=z.id,Cn=!0),va||Q!==E){de.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),et.setValue(O,"projectionMatrix",E.projectionMatrix),et.setValue(O,"viewMatrix",E.matrixWorldInverse);let Wt=et.map.cameraPosition;Wt!==void 0&&Wt.setValue(O,Ki.setFromMatrixPosition(E.matrixWorld)),bt.logarithmicDepthBuffer&&et.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&et.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),Q!==E&&(Q=E,Cn=!0,Kn=!0)}if(Se.needsLights&&(ai.state.sunShadowMap.length>0&&et.setValue(O,"sunShadowMap",ai.state.sunShadowMap,Be),ai.state.directionalShadowMap.length>0&&et.setValue(O,"directionalShadowMap",ai.state.directionalShadowMap,Be),ai.state.spotShadowMap.length>0&&et.setValue(O,"spotShadowMap",ai.state.spotShadowMap,Be),ai.state.pointShadowMap.length>0&&et.setValue(O,"pointShadowMap",ai.state.pointShadowMap,Be)),V.isSkinnedMesh){et.setOptional(O,V,"bindMatrix"),et.setOptional(O,V,"bindMatrixInverse");let vt=V.skeleton;vt&&(vt.boneTexture===null&&vt.computeBoneTexture(),et.setValue(O,"boneTexture",vt.boneTexture,Be))}V.isBatchedMesh&&(et.setOptional(O,V,"batchingTexture"),et.setValue(O,"batchingTexture",V._matricesTexture,Be),et.setOptional(O,V,"batchingIdTexture"),et.setValue(O,"batchingIdTexture",V._indirectTexture,Be),et.setOptional(O,V,"batchingColorTexture"),V._colorsTexture!==null&&et.setValue(O,"batchingColorTexture",V._colorsTexture,Be));let Bi=q.morphAttributes;if((Bi.position!==void 0||Bi.normal!==void 0||Bi.color!==void 0)&&$.update(V,q,ti),(Cn||Se.receiveShadow!==V.receiveShadow)&&(Se.receiveShadow=V.receiveShadow,et.setValue(O,"receiveShadow",V.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&F.environment!==null&&(Jt.envMapIntensity.value=F.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=Xx()),Cn){if(et.setValue(O,"toneMappingExposure",C.toneMappingExposure),Se.needsLights&&ep(Jt,Kn),fe&&z.fog===!0&&ae.refreshFogUniforms(Jt,fe),ae.refreshMaterialUniforms(Jt,z,me,Te,S.state.transmissionRenderTarget[E.id]),Se.needsLights&&Se.numLightProbeGrids>0){let vt=_,Wt=0;for(let on of S.state.lightProbeGridArray)on.texture!==null&&(vt.textures[Wt]=on.texture,vt.min[Wt]=on.boundingBox.min,vt.max[Wt]=on.boundingBox.max,vt.resolution[Wt]=on.resolution,Wt++);for(let on in vt)vt[on].length=Wt;Jt.probesSH.value=vt.textures,Jt.probesMin.value=vt.min,Jt.probesMax.value=vt.max,Jt.probesResolution.value=vt.resolution}rr.upload(O,ou(Se),Jt,Be)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(rr.upload(O,ou(Se),Jt,Be),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&et.setValue(O,"center",V.center),et.setValue(O,"modelViewMatrix",V.modelViewMatrix),et.setValue(O,"normalMatrix",V.normalMatrix),et.setValue(O,"modelMatrix",V.matrixWorld),z.uniformsGroups!==void 0){let vt=z.uniformsGroups;for(let Wt=0,on=vt.length;Wt<on;Wt++){let hu=vt[Wt];Pe.update(hu,ti),Pe.bind(hu,ti)}}return ti}function ep(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.sunLights.needsUpdate=F,E.sunLightShadows.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function tp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(E,F,q){let z=Le.get(E);z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Le.get(E.texture).__webglTexture=F,Le.get(E.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:q,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){let q=Le.get(E);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,q=0){Z=E,G=F,B=q;let z=null,V=!1,fe=!1;if(E){let he=Le.get(E);if(he.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(O.FRAMEBUFFER,he.__webglFramebuffer),te.copy(E.viewport),_e.copy(E.scissor),Ue=E.scissorTest,de.viewport(te),de.scissor(_e),de.setScissorTest(Ue),W=-1;return}else if(he.__webglFramebuffer===void 0)Be.setupRenderTarget(E);else if(he.__hasExternalTextures)Be.rebindTextures(E,Le.get(E.texture).__webglTexture,Le.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ze=E.depthTexture;if(he.__boundDepthTexture!==ze){if(ze!==null&&Le.has(ze)&&(E.width!==ze.image.width||E.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(E)}}let xe=E.texture;(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)&&(fe=!0);let Ee=Le.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ee[F])?z=Ee[F][q]:z=Ee[F],V=!0):E.samples>0&&Be.useMultisampledRTT(E)===!1?z=Le.get(E).__webglMultisampledFramebuffer:Array.isArray(Ee)?z=Ee[q]:z=Ee,te.copy(E.viewport),_e.copy(E.scissor),Ue=E.scissorTest}else te.copy(Ne).multiplyScalar(me).floor(),_e.copy(rt).multiplyScalar(me).floor(),Ue=ht;if(q!==0&&(z=L),de.bindFramebuffer(O.FRAMEBUFFER,z)&&de.drawBuffers(E,z),de.viewport(te),de.scissor(_e),de.setScissorTest(Ue),V){let he=Le.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,he.__webglTexture,q)}else if(fe){let he=F;for(let xe=0;xe<E.textures.length;xe++){let Ee=Le.get(E.textures[xe]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+xe,Ee.__webglTexture,q,he)}}else if(E!==null&&q!==0){let he=Le.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,he.__webglTexture,q)}W=-1};function lu(E){let F=Le.get(E);return(F.__readFormat!==E.format||F.__readType!==E.type)&&(F.__readFormat=E.format,F.__readType=E.type,F.__formatReadable=bt.textureFormatReadable(E.format),F.__typeReadable=bt.textureTypeReadable(E.type)),F}this.readRenderTargetPixels=function(E,F,q,z,V,fe,ye,he=0){if(!(E&&E.isWebGLRenderTarget)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=Le.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ye!==void 0&&(xe=xe[ye],Array.isArray(xe)&&(xe=xe[0])),xe){de.bindFramebuffer(O.FRAMEBUFFER,xe);try{let Ee=E.textures[he],ze=Ee.format,Je=Ee.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+he);let Me=lu(Ee);if(Me.__formatReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Me.__typeReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-z&&q>=0&&q<=E.height-V&&O.readPixels(F,q,z,V,re.convert(ze),re.convert(Je),fe)}finally{let Ee=Z!==null?Le.get(Z).__webglFramebuffer:null;de.bindFramebuffer(O.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(E,F,q,z,V,fe,ye,he=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=Le.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ye!==void 0&&(xe=xe[ye],Array.isArray(xe)&&(xe=xe[0])),xe)if(F>=0&&F<=E.width-z&&q>=0&&q<=E.height-V){de.bindFramebuffer(O.FRAMEBUFFER,xe);let Ee=E.textures[he],ze=Ee.format,Je=Ee.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+he);let Me=lu(Ee);if(Me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ye),O.bufferData(O.PIXEL_PACK_BUFFER,fe.byteLength,O.STREAM_READ),O.readPixels(F,q,z,V,re.convert(ze),re.convert(Je),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let It=Z!==null?Le.get(Z).__webglFramebuffer:null;de.bindFramebuffer(O.FRAMEBUFFER,It);let dt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await If(O,dt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ye),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,fe),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Ye),O.deleteSync(dt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,q=0){let z=Math.pow(2,-q),V=Math.floor(E.image.width*z),fe=Math.floor(E.image.height*z),ye=F!==null?F.x:0,he=F!==null?F.y:0;Be.setTexture2D(E,0),O.copyTexSubImage2D(O.TEXTURE_2D,q,0,0,ye,he,V,fe),de.unbindTexture()},this.copyTextureToTexture=function(E,F,q=null,z=null,V=0,fe=0){let ye,he,xe,Ee,ze,Je,Me,Ye,It,dt=E.isCompressedTexture?E.mipmaps[fe]:E.image;if(q!==null)ye=q.max.x-q.min.x,he=q.max.y-q.min.y,xe=q.isBox3?q.max.z-q.min.z:1,Ee=q.min.x,ze=q.min.y,Je=q.isBox3?q.min.z:0;else{let et=Math.pow(2,-V);ye=Math.floor(dt.width*et),he=Math.floor(dt.height*et),E.isDataArrayTexture?xe=dt.depth:E.isData3DTexture?xe=Math.floor(dt.depth*et):xe=1,Ee=0,ze=0,Je=0}z!==null?(Me=z.x,Ye=z.y,It=z.z):(Me=0,Ye=0,It=0);let ut=re.convert(F.format),ei=re.convert(F.type),Se;F.isData3DTexture?(Be.setTexture3D(F,0),Se=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Be.setTexture2DArray(F,0),Se=O.TEXTURE_2D_ARRAY):(Be.setTexture2D(F,0),Se=O.TEXTURE_2D),de.activeTexture(O.TEXTURE0),de.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),de.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),de.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let ai=de.getParameter(O.UNPACK_ROW_LENGTH),tt=de.getParameter(O.UNPACK_IMAGE_HEIGHT),jn=de.getParameter(O.UNPACK_SKIP_PIXELS),ti=de.getParameter(O.UNPACK_SKIP_ROWS),va=de.getParameter(O.UNPACK_SKIP_IMAGES);de.pixelStorei(O.UNPACK_ROW_LENGTH,dt.width),de.pixelStorei(O.UNPACK_IMAGE_HEIGHT,dt.height),de.pixelStorei(O.UNPACK_SKIP_PIXELS,Ee),de.pixelStorei(O.UNPACK_SKIP_ROWS,ze),de.pixelStorei(O.UNPACK_SKIP_IMAGES,Je);let Cn=E.isDataArrayTexture||E.isData3DTexture,Kn=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){let et=Le.get(E),Jt=Le.get(F),Bi=Le.get(et.__renderTarget),vt=Le.get(Jt.__renderTarget);de.bindFramebuffer(O.READ_FRAMEBUFFER,Bi.__webglFramebuffer),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Wt=0;Wt<xe;Wt++)Cn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Le.get(E).__webglTexture,V,Je+Wt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Le.get(F).__webglTexture,fe,It+Wt)),O.blitFramebuffer(Ee,ze,Ee+ye,ze+he,Me,Ye,Me+ye,Ye+he,O.DEPTH_BUFFER_BIT,O.NEAREST);de.bindFramebuffer(O.READ_FRAMEBUFFER,null),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(V!==0||E.isRenderTargetTexture||Le.has(E)){let et=Le.get(E),Jt=Le.get(F);de.bindFramebuffer(O.READ_FRAMEBUFFER,R),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,k);for(let Bi=0;Bi<xe;Bi++)Cn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,et.__webglTexture,V,Je+Bi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,et.__webglTexture,V),Kn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Jt.__webglTexture,fe,It+Bi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Jt.__webglTexture,fe),V!==0?O.blitFramebuffer(Ee,ze,Ee+ye,ze+he,Me,Ye,Me+ye,Ye+he,O.COLOR_BUFFER_BIT,O.NEAREST):Kn?O.copyTexSubImage3D(Se,fe,Me,Ye,It+Bi,Ee,ze,ye,he):O.copyTexSubImage2D(Se,fe,Me,Ye,Ee,ze,ye,he);de.bindFramebuffer(O.READ_FRAMEBUFFER,null),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Kn?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(Se,fe,Me,Ye,It,ye,he,xe,ut,ei,dt.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(Se,fe,Me,Ye,It,ye,he,xe,ut,dt.data):O.texSubImage3D(Se,fe,Me,Ye,It,ye,he,xe,ut,ei,dt):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,fe,Me,Ye,ye,he,ut,ei,dt.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,fe,Me,Ye,dt.width,dt.height,ut,dt.data):O.texSubImage2D(O.TEXTURE_2D,fe,Me,Ye,ye,he,ut,ei,dt);de.pixelStorei(O.UNPACK_ROW_LENGTH,ai),de.pixelStorei(O.UNPACK_IMAGE_HEIGHT,tt),de.pixelStorei(O.UNPACK_SKIP_PIXELS,jn),de.pixelStorei(O.UNPACK_SKIP_ROWS,ti),de.pixelStorei(O.UNPACK_SKIP_IMAGES,va),fe===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&O.generateMipmap(Se),de.unbindTexture()},this.initRenderTarget=function(E){Le.get(E).__webglFramebuffer===void 0&&Be.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Be.setTextureCube(E,0):E.isData3DTexture?Be.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Be.setTexture2DArray(E,0):Be.setTexture2D(E,0),de.unbindTexture()},this.resetState=function(){G=0,B=0,Z=null,de.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}};function oh(r,e){if(e===Nl)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===sr||e===ta){let t=r.getIndex();if(t===null){let s=[],a=r.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)s.push(o);r.setIndex(s),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let i=t.count-2,n=[];if(e===sr)for(let s=1;s<=i;s++)n.push(t.getX(0)),n.push(t.getX(s)),n.push(t.getX(s+1));else for(let s=0;s<i;s++)s%2===0?(n.push(t.getX(s)),n.push(t.getX(s+1)),n.push(t.getX(s+2))):(n.push(t.getX(s+2)),n.push(t.getX(s+1)),n.push(t.getX(s)));return n.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),r.setIndex(n),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}function md(r){let e=new Map,t=new Map,i=r.clone();return gd(r,i,function(n,s){e.set(s,n),t.set(n,s)}),i.traverse(function(n){if(!n.isSkinnedMesh)return;let s=n,a=e.get(n),o=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=o.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),i}function gd(r,e,t){t(r,e);for(let i=0;i<r.children.length;i++)gd(r.children[i],e.children[i],t)}var fc=class extends Qi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ph(t)}),this.register(function(t){return new mh(t)}),this.register(function(t){return new gh(t)}),this.register(function(t){return new Th(t)}),this.register(function(t){return new Eh(t)}),this.register(function(t){return new Ah(t)}),this.register(function(t){return new xh(t)}),this.register(function(t){return new vh(t)}),this.register(function(t){return new _h(t)}),this.register(function(t){return new yh(t)}),this.register(function(t){return new dh(t)}),this.register(function(t){return new Mh(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new wh(t)}),this.register(function(t){return new Sh(t)}),this.register(function(t){return new uh(t)}),this.register(function(t){return new dc(t,Xe.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new dc(t,Xe.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Rh(t)})}load(e,t,i,n){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Sn.extractUrlBase(e);a=Sn.resolveURL(c,this.path)}else a=Sn.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){n?n(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Ks(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(u){t(u),s.manager.itemEnd(e)},o)}catch(u){o(u)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,n){let s,a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===yd){try{a[Xe.KHR_BINARY_GLTF]=new Ch(e)}catch(h){n&&n(h);return}s=JSON.parse(a[Xe.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){n&&n(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Uh(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let h=s.extensionsUsed[u],f=s.extensionsRequired||[];switch(h){case Xe.KHR_MATERIALS_UNLIT:a[h]=new fh;break;case Xe.KHR_DRACO_MESH_COMPRESSION:a[h]=new Ph(s,this.dracoLoader);break;case Xe.KHR_TEXTURE_TRANSFORM:a[h]=new Ih;break;case Xe.KHR_MESH_QUANTIZATION:a[h]=new Dh;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(i,n)}parseAsync(e,t){let i=this;return new Promise(function(n,s){i.parse(e,t,n,s)})}};function jx(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}function yt(r,e,t){let i=r.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var Xe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},uh=class{constructor(e){this.parser=e,this.name=Xe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,n=t.length;i<n;i++){let s=t[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,n=t.cache.get(i);if(n)return n;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,u=new ve(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Yt);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new as(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new qr(u),c.distance=h;break;case"spot":c=new Wr(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),rn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),n=Promise.resolve(c),t.cache.add(i,n),n}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,s=i.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}},fh=class{constructor(){this.name=Xe.KHR_MATERIALS_UNLIT}getMaterialType(){return wt}extendParams(e,t,i){let n=[];e.color=new ve(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Yt),e.opacity=a[3]}s.baseColorTexture!==void 0&&n.push(i.assignTexture(e,"map",s.baseColorTexture,pt))}return Promise.all(n)}},dh=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=yt(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},ph=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return yt(this.parser,e,this.name)!==null?Xt:null}extendMaterialParams(e,t){let i=yt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&n.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&n.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(n.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let s=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Re(s,s)}return Promise.all(n)}},mh=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return yt(this.parser,e,this.name)!==null?Xt:null}extendMaterialParams(e,t){let i=yt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&n.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(n)}},gh=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_DISPERSION}getMaterialType(e){return yt(this.parser,e,this.name)!==null?Xt:null}extendMaterialParams(e,t){let i=yt(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},bh=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return yt(this.parser,e,this.name)!==null?Xt:null}extendMaterialParams(e,t){let i=yt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&n.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&n.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(n)}},xh=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_SHEEN}getMaterialType(e){return yt(this.parser,e,this.name)!==null?Xt:null}extendMaterialParams(e,t){let i=yt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];if(t.sheenColor=new ve(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let s=i.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],Yt)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&n.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,pt)),i.sheenRoughnessTexture!==void 0&&n.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(n)}},vh=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return yt(this.parser,e,this.name)!==null?Xt:null}extendMaterialParams(e,t){let i=yt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&n.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(n)}},_h=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_VOLUME}getMaterialType(e){return yt(this.parser,e,this.name)!==null?Xt:null}extendMaterialParams(e,t){let i=yt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&n.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let s=i.attenuationColor||[1,1,1];return t.attenuationColor=new ve().setRGB(s[0],s[1],s[2],Yt),Promise.all(n)}},yh=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_IOR}getMaterialType(e){return yt(this.parser,e,this.name)!==null?Xt:null}extendMaterialParams(e,t){let i=yt(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Mh=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_SPECULAR}getMaterialType(e){return yt(this.parser,e,this.name)!==null?Xt:null}extendMaterialParams(e,t){let i=yt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&n.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let s=i.specularColorFactor||[1,1,1];return t.specularColor=new ve().setRGB(s[0],s[1],s[2],Yt),i.specularColorTexture!==void 0&&n.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,pt)),Promise.all(n)}},Sh=class{constructor(e){this.parser=e,this.name=Xe.EXT_MATERIALS_BUMP}getMaterialType(e){return yt(this.parser,e,this.name)!==null?Xt:null}extendMaterialParams(e,t){let i=yt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&n.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(n)}},wh=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return yt(this.parser,e,this.name)!==null?Xt:null}extendMaterialParams(e,t){let i=yt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&n.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(n)}},Th=class{constructor(e){this.parser=e,this.name=Xe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,n=i.textures[e];if(!n.extensions||!n.extensions[this.name])return null;let s=n.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},Eh=class{constructor(e){this.parser=e,this.name=Xe.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,n=i.json,s=n.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=n.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}},Ah=class{constructor(e){this.parser=e,this.name=Xe.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,n=i.json,s=n.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=n.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}},dc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let n=i.extensions[this.name],s=this.parser.getDependency("buffer",n.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let l=n.byteOffset||0,c=n.byteLength||0,u=n.count,h=n.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,f,n.mode,n.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(d),u,h,f,n.mode,n.filter),d})})}else return null}},Rh=class{constructor(e){this.name=Xe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let n=t.meshes[i.mesh];for(let c of n.primitives)if(c.mode!==Ui.TRIANGLES&&c.mode!==Ui.TRIANGLE_STRIP&&c.mode!==Ui.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=i.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let g of h){let b=new Ce,p=new N,m=new Ot,v=new N(1,1,1),y=new li(g.geometry,g.material,f);for(let M=0;M<f;M++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,M),l.SCALE&&v.fromBufferAttribute(l.SCALE,M),y.setMatrixAt(M,b.compose(p,m,v));let _=null;for(let M in l)if(M==="_COLOR_0"){let S=l[M];y.instanceColor=new wi(S.array,S.itemSize,S.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(_===null){let x=y.geometry;_=new Ct,_.name=x.name;for(let w in x.attributes)_.setAttribute(w,x.attributes[w]);for(let w in x.morphAttributes)_.morphAttributes[w]=x.morphAttributes[w];x.index!==null&&_.setIndex(x.index),_.morphTargetsRelative=x.morphTargetsRelative;for(let w of x.groups)_.addGroup(w.start,w.count,w.materialIndex);x.boundingBox!==null&&(_.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(_.boundingSphere=x.boundingSphere.clone()),_.drawRange.start=x.drawRange.start,_.drawRange.count=x.drawRange.count,_.userData=Object.assign({},x.userData),y.geometry=_}let S=l[M];_.setAttribute(M,new wi(S.array,S.itemSize,S.normalized))}_t.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),d.push(y)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},yd="glTF",aa=12,bd={JSON:1313821514,BIN:5130562},Ch=class{constructor(e){this.name=Xe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,aa),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==yd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let n=this.header.length-aa,s=new DataView(e,aa),a=0;for(;a<n;){let o=s.getUint32(a,!0);a+=4;let l=s.getUint32(a,!0);if(a+=4,l===bd.JSON){let c=new Uint8Array(e,aa+a,o);this.content=i.decode(c)}else if(l===bd.BIN){let c=aa+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ph=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Xe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,n=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let h=Fh[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=Fh[u]||u.toLowerCase();if(a[u]!==void 0){let f=i.accessors[e.attributes[u]],d=cr[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(h,f){n.decodeDracoFile(u,function(d){for(let g in d.attributes){let b=d.attributes[g],p=l[g];p!==void 0&&(b.normalized=p)}h(d)},o,c,Yt,f)})})}},Ih=class{constructor(){this.name=Xe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Dh=class{constructor(){this.name=Xe.KHR_MESH_QUANTIZATION}},pc=class extends $i{constructor(e,t,i,n){super(e,t,i,n)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n*3+n;for(let a=0;a!==n;a++)t[a]=i[s+a];return t}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=n-t,h=(i-t)/u,f=h*h,d=f*h,g=e*c,b=g-c,p=-2*d+3*f,m=d-f,v=1-p,y=m-f+h;for(let _=0;_!==o;_++){let M=a[b+_+o],S=a[b+_+l]*u,x=a[g+_+o],w=a[g+_]*u;s[_]=v*M+y*S+p*x+m*w}return s}},Kx=new Ot,Lh=class extends pc{interpolate_(e,t,i,n){let s=super.interpolate_(e,t,i,n);return Kx.fromArray(s).normalize().toArray(s),s}},Ui={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},cr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},xd={9728:At,9729:Mt,9984:_o,9985:ir,9986:us,9987:Ni},vd={33071:Di,33648:Fs,10497:mi},ch={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Fh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Hn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Jx={CUBICSPLINE:void 0,LINEAR:ts,STEP:es},lh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Yx(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new qi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:en})),r.DefaultMaterial}function ps(r,e,t){for(let i in t.extensions)r[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function rn(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Zx(r,e,t){let i=!1,n=!1,s=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(n=!0),h.COLOR_0!==void 0&&(s=!0),i&&n&&s)break}if(!i&&!n&&!s)return Promise.resolve(r);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(i){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):r.attributes.position;a.push(f)}if(n){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):r.attributes.normal;o.push(f)}if(s){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):r.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return i&&(r.morphAttributes.position=u),n&&(r.morphAttributes.normal=h),s&&(r.morphAttributes.color=f),r.morphTargetsRelative=!0,r})}function $x(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let i=0,n=t.length;i<n;i++)r.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Qx(r){let e,t=r.extensions&&r.extensions[Xe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+hh(t.attributes):e=r.indices+":"+hh(r.attributes)+":"+r.mode,r.targets!==void 0)for(let i=0,n=r.targets.length;i<n;i++)e+=":"+hh(r.targets[i]);return e}function hh(r){let e="",t=Object.keys(r).sort();for(let i=0,n=t.length;i<n;i++)e+=t[i]+":"+r[t[i]]+";";return e}function Nh(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function ev(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var tv=new Ce,Uh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new jx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,n=-1,s=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);n=i&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&n<17||s&&a<98?(this.textureLoader=new Gr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new jr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ks(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,n=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let o={scene:a[0][n.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:n.asset,parser:i,userData:{}};return ps(s,o,n),rn(o,n),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let n=0,s=t.length;n<s;n++){let a=t[n].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let n=0,s=e.length;n<s;n++){let a=e[n];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let n=i.clone(),s=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())s(u,o.children[c])};return s(i,n),n.name+="_instance_"+e.uses[t]++,n}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let n=e(t[i]);if(n)return n}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let n=0;n<t.length;n++){let s=e(t[n]);s&&i.push(s)}return i}getDependency(e,t){let i=e+":"+t,n=this.cache.get(i);if(!n){switch(e){case"scene":n=this.loadScene(t);break;case"node":n=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":n=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":n=this.loadAccessor(t);break;case"bufferView":n=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":n=this.loadBuffer(t);break;case"material":n=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":n=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":n=this.loadSkin(t);break;case"animation":n=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":n=this.loadCamera(t);break;default:if(n=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!n)throw new Error("Unknown type: "+e);break}this.cache.add(i,n)}return n}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,n=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(n.map(function(s,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Xe.KHR_BINARY_GLTF].body);let n=this.options;return new Promise(function(s,a){i.load(Sn.resolveURL(t.uri,n.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let n=t.byteLength||0,s=t.byteOffset||0;return i.slice(s,s+n)})}loadAccessor(e){let t=this,i=this.json,n=this.json.accessors[e];if(n.bufferView===void 0&&n.sparse===void 0){let a=ch[n.type],o=cr[n.componentType],l=n.normalized===!0,c=new o(n.count*a);return Promise.resolve(new ot(c,a,l))}let s=[];return n.bufferView!==void 0?s.push(this.getDependency("bufferView",n.bufferView)):s.push(null),n.sparse!==void 0&&(s.push(this.getDependency("bufferView",n.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",n.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],l=ch[n.type],c=cr[n.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=n.byteOffset||0,d=n.bufferView!==void 0?i.bufferViews[n.bufferView].byteStride:void 0,g=n.normalized===!0,b,p;if(d&&d!==h){let m=Math.floor(f/d),v="InterleavedBuffer:"+n.bufferView+":"+n.componentType+":"+m+":"+n.count,y=t.cache.get(v);y||(b=new c(o,m*d,n.count*d/u),y=new zs(b,d/u),t.cache.add(v,y)),p=new Hs(y,l,f%d/u,g)}else o===null?b=new c(n.count*l):b=new c(o,f,n.count*l),p=new ot(b,l,g);if(n.sparse!==void 0){let m=ch.SCALAR,v=cr[n.sparse.indices.componentType],y=n.sparse.indices.byteOffset||0,_=n.sparse.values.byteOffset||0,M=new v(a[1],y,n.sparse.count*m),S=new c(a[2],_,n.sparse.count*l);o!==null&&(p=new ot(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let x=0,w=M.length;x<w;x++){let P=M[x];if(p.setX(P,S[x*l]),l>=2&&p.setY(P,S[x*l+1]),l>=3&&p.setZ(P,S[x*l+2]),l>=4&&p.setW(P,S[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){let t=this.json,i=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let l=i.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,i){let n=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let f=(s.samplers||{})[a.sampler]||{};return u.magFilter=xd[f.magFilter]||Mt,u.minFilter=xd[f.minFilter]||Ni,u.wrapS=vd[f.wrapS]||mi,u.wrapT=vd[f.wrapT]||mi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==At&&u.minFilter!==Mt,n.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,n=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=n.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=i.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(d,g){t.parse(f,d,g)})});else{if(a.bufferView!==void 0)l=i.getDependency("bufferView",a.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(f){return new Promise(function(d,g){let b=d;t.isImageBitmapLoader===!0&&(b=function(p){let m=new St(p);m.needsUpdate=!0,d(m)}),t.load(Sn.resolveURL(f,s.path),b,void 0,g)})})}let h=u.then(function(f){return c===!0&&o.revokeObjectURL(l),rn(f,a),f.userData.mimeType=a.mimeType||ev(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=h,h}assignTexture(e,t,i,n){let s=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),s.extensions[Xe.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[Xe.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=s.associations.get(a);a=s.extensions[Xe.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return n!==void 0&&(a.colorSpace=n),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,i=e.material,n=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new Ws,bi.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new Vs,bi.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(n||s||a){let o="ClonedMaterial:"+i.uuid+":";n&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),n&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return qi}loadMaterial(e){let t=this,i=this.json,n=this.extensions,s=i.materials[e],a,o={},l=s.extensions||{},c=[];if(l[Xe.KHR_MATERIALS_UNLIT]){let h=n[Xe.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,s,t))}else{let h=s.pbrMetallicRoughness||{};if(o.color=new ve(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Yt),o.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,pt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Tt);let u=s.alphaMode||lh.OPAQUE;if(u===lh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===lh.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==wt&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new Re(1,1),s.normalTexture.scale!==void 0)){let h=s.normalTexture.scale;o.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&a!==wt&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==wt){let h=s.emissiveFactor;o.emissive=new ve().setRGB(h[0],h[1],h[2],Yt)}return s.emissiveTexture!==void 0&&a!==wt&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,pt)),Promise.all(c).then(function(){let h=new a(o);return s.name&&(h.name=s.name),rn(h,s),t.associations.set(h,{materials:e}),s.extensions&&ps(n,h,s),h})}createUniqueName(e){let t=ft.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,n=this.primitiveCache;function s(o){return i[Xe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return _d(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=Qx(c),h=n[u];if(h)a.push(h.promise);else{let f;c.extensions&&c.extensions[Xe.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=_d(new Ct,c,t),c.mode===Ui.TRIANGLE_STRIP?f=f.then(d=>oh(d,ta)):c.mode===Ui.TRIANGLE_FAN&&(f=f.then(d=>oh(d,sr))),n[u]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,i=this.json,n=this.extensions,s=i.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?Yx(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,g=u.length;d<g;d++){let b=u[d],p=a[d],m,v=c[d];if(p.mode===Ui.TRIANGLES||p.mode===Ui.TRIANGLE_STRIP||p.mode===Ui.TRIANGLE_FAN||p.mode===void 0){let y=s.isSkinnedMesh===!0,_=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");y&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=y&&_?new Ir(b,v):new st(b,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(p.mode===Ui.LINES)m=new Lr(b,v);else if(p.mode===Ui.LINE_STRIP)m=new rs(b,v);else if(p.mode===Ui.LINE_LOOP)m=new Fr(b,v);else if(p.mode===Ui.POINTS)m=new Nr(b,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&$x(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),rn(m,s),p.extensions&&ps(n,m,p),t.assignFinalMaterial(m),h.push(m)}for(let d=0,g=h.length;d<g;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return s.extensions&&ps(n,h[0],s),h[0];let f=new it;s.extensions&&ps(n,f,s),t.associations.set(f,{meshes:e});for(let d=0,g=h.length;d<g;d++)f.add(h[d]);return f})}loadCamera(e){let t,i=this.json.cameras[e],n=i[i.type];if(!n){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Ut(ac.radToDeg(n.yfov),n.aspectRatio||1,n.znear||1,n.zfar||2e6):i.type==="orthographic"&&(t=new Mn(-n.xmag,n.xmag,n.ymag,-n.ymag,n.znear,n.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),rn(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let n=0,s=t.joints.length;n<s;n++)i.push(this._loadNodeShallow(t.joints[n]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(n){let s=n.pop(),a=n,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h){o.push(h);let f=new Ce;s!==null&&f.fromArray(s.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Dr(o,l)})}loadAnimation(e){let t=this.json,i=this,n=t.animations[e],s=n.name?n.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,f=n.channels.length;h<f;h++){let d=n.channels[h],g=n.samplers[d.sampler],b=d.target,p=b.node,m=n.parameters!==void 0?n.parameters[g.input]:g.input,v=n.parameters!==void 0?n.parameters[g.output]:g.output;b.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",v)),c.push(g),u.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],g=h[2],b=h[3],p=h[4],m=[];for(let y=0,_=f.length;y<_;y++){let M=f[y],S=d[y],x=g[y],w=b[y],P=p[y];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let C=i._createAnimationTracks(M,S,x,w,P);if(C)for(let D=0;D<C.length;D++)m.push(C[D])}let v=new Hr(s,void 0,m);return rn(v,n),v})}createNodeMesh(e){let t=this.json,i=this,n=t.nodes[e];return n.mesh===void 0?null:i.getDependency("mesh",n.mesh).then(function(s){let a=i._getNodeRef(i.meshCache,n.mesh,s);return n.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=n.weights.length;l<c;l++)o.morphTargetInfluences[l]=n.weights[l]}),a})}loadNode(e){let t=this.json,i=this,n=t.nodes[e],s=i._loadNodeShallow(e),a=[],o=n.children||[];for(let c=0,u=o.length;c<u;c++)a.push(i.getDependency("node",o[c]));let l=n.skin===void 0?Promise.resolve(null):i.getDependency("skin",n.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,tv)});for(let d=0,g=h.length;d<g;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){let d=u.userData.pivot,g=h[0];u.pivot=new N().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,n=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?n.createUniqueName(s.name):"",o=[],l=n._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(n.getDependency("camera",s.camera).then(function(c){return n._getNodeRef(n.cameraCache,s.camera,c)})),n._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(s.isBone===!0?u=new Gs:c.length>1?u=new it:c.length===1?u=c[0]:u=new _t,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(s.name&&(u.userData.name=s.name,u.name=a),rn(u,s),s.extensions&&ps(i,u,s),s.matrix!==void 0){let h=new Ce;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!n.associations.has(u))n.associations.set(u,{});else if(s.mesh!==void 0&&n.meshCache.refs[s.mesh]>1){let h=n.associations.get(u);n.associations.set(u,{...h})}return n.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],n=this,s=new it;i.name&&(s.name=n.createUniqueName(i.name)),rn(s,i),i.extensions&&ps(t,s,i);let a=i.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(n.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){let f=l[u];f.parent!==null?s.add(md(f)):s.add(f)}let c=u=>{let h=new Map;for(let[f,d]of n.associations)(f instanceof bi||f instanceof St)&&h.set(f,d);return u.traverse(f=>{let d=n.associations.get(f);d!=null&&h.set(f,d)}),h};return n.associations=c(s),s})}_createAnimationTracks(e,t,i,n,s){let a=[],o=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Hn[s.path]===Hn.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(Hn[s.path]){case Hn.weights:u=vn;break;case Hn.rotation:u=_n;break;case Hn.translation:case Hn.scale:u=Bn;break;default:i.itemSize===1?u=vn:u=Bn;break}let h=n.interpolation!==void 0?Jx[n.interpolation]:ts,f=this._getArrayFromAccessor(i);for(let d=0,g=l.length;d<g;d++){let b=new u(l[d]+"."+Hn[s.path],t.array,f,h);n.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),a.push(b)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Nh(t.constructor),n=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)n[s]=t[s]*i;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let n=this instanceof _n?Lh:pc;return new n(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function iv(r,e,t){let i=e.attributes,n=new Si;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(n.set(new N(l[0],l[1],l[2]),new N(c[0],c[1],c[2])),o.normalized){let u=Nh(cr[o.componentType]);n.min.multiplyScalar(u),n.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new N,l=new N;for(let c=0,u=s.length;c<u;c++){let h=s[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let b=Nh(cr[f.componentType]);l.multiplyScalar(b)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}n.expandByVector(o)}r.boundingBox=n;let a=new gi;n.getCenter(a.center),a.radius=n.min.distanceTo(n.max)/2,r.boundingSphere=a}function _d(r,e,t){let i=e.attributes,n=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){r.setAttribute(o,l)})}for(let a in i){let o=Fh[a]||a.toLowerCase();o in r.attributes||n.push(s(i[a],o))}if(e.indices!==void 0&&!r.index){let a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});n.push(a)}return qe.workingColorSpace!==Yt&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${qe.workingColorSpace}" not supported.`),rn(r,e),iv(r,e,t),Promise.all(n).then(function(){return e.targets!==void 0?Zx(r,e.targets,t):r})}var Md=(function(){var r="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var n=WebAssembly.validate(t)?o(e):o(r),s,a=WebAssembly.instantiate(n,{}).then(function(m){s=m.instance,s.exports.__wasm_call_ctors()});function o(m){for(var v=new Uint8Array(m.length),y=0;y<m.length;++y){var _=m.charCodeAt(y);v[y]=_>96?_-97:_>64?_-39:_+4}for(var M=0,y=0;y<m.length;++y)v[M++]=v[y]<60?i[v[y]]:(v[y]-60)*64+v[++y];return v.buffer.slice(0,M)}function l(m,v,y,_,M,S,x){var w=m.exports.sbrk,P=_+3&-4,C=w(P*M),D=w(S.length),U=new Uint8Array(m.exports.memory.buffer);U.set(S,D);var L=v(C,_,M,D,S.length);if(L==0&&x&&x(C,P,M),y.set(U.subarray(C,C+_*M)),w(C-w(0)),L!=0)throw new Error("Malformed buffer data: "+L)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],f=0;function d(m){var v={object:new Worker(m),pending:0,requests:{}};return v.object.onmessage=function(y){var _=y.data;v.pending-=_.count,v.requests[_.id][_.action](_.value),delete v.requests[_.id]},v}function g(m){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(n)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+p.name+";"+l.toString()+p.toString(),y=new Blob([v],{type:"text/javascript"}),_=URL.createObjectURL(y),M=h.length;M<m;++M)h[M]=d(_);for(var M=m;M<h.length;++M)h[M].object.postMessage({});h.length=m,URL.revokeObjectURL(_)}function b(m,v,y,_,M){for(var S=h[0],x=1;x<h.length;++x)h[x].pending<S.pending&&(S=h[x]);return new Promise(function(w,P){var C=new Uint8Array(y),D=++f;S.pending+=m,S.requests[D]={resolve:w,reject:P},S.object.postMessage({id:D,count:m,size:v,source:C,mode:_,filter:M},[C.buffer])})}function p(m){var v=m.data;self.ready.then(function(y){if(!v.id)return self.close();try{var _=new Uint8Array(v.count*v.size);l(y,y.exports[v.mode],_,v.count,v.size,v.source,y.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:_},[_.buffer])}catch(M){self.postMessage({id:v.id,count:v.count,action:"reject",value:M})}})}return{ready:a,supported:!0,useWorkers:function(m){g(m)},decodeVertexBuffer:function(m,v,y,_,M){l(s,s.exports.meshopt_decodeVertexBuffer,m,v,y,_,s.exports[c[M]])},decodeIndexBuffer:function(m,v,y,_){l(s,s.exports.meshopt_decodeIndexBuffer,m,v,y,_)},decodeIndexSequence:function(m,v,y,_){l(s,s.exports.meshopt_decodeIndexSequence,m,v,y,_)},decodeGltfBuffer:function(m,v,y,_,M,S){l(s,s.exports[u[M]],m,v,y,_,s.exports[c[S]])},decodeGltfBufferAsync:function(m,v,y,_,M){return h.length>0?b(m,v,y,u[_],c[M]):a.then(function(){var S=new Uint8Array(m*v);return l(s,s.exports[u[_]],S,m,v,y,s.exports[c[M]]),S})}}})();var lt={uT:{value:0},uSun:{value:new N(0,1,0)},uFog:{value:new ve},uFogS:{value:new ve},uDen:{value:.004},uLow:{value:.4},uGround:{value:0},uWet:{value:0},uTint:{value:new ve(1,1,1)},uMoss:{value:null},uFire:{value:0},uLP:{value:[new Ze,new Ze,new Ze]},uLC:{value:[new N,new N,new N]}},oa=`uniform vec3 uSun,uFog,uFogS;uniform float uDen,uLow,uGround;
vec3 tFog(vec3 c,vec3 wp){vec3 d=wp-cameraPosition;float L=length(d);vec3 v=d/max(L,.001);
 float lo=exp(-max(wp.y-uGround,0.)*.11)*uLow;float f=1.-exp(-pow(L*uDen*(1.+lo),1.45));
 float s=pow(max(dot(v,uSun),0.),7.);vec3 fc=mix(uFog,uFogS,s*.85+.10*max(dot(v,uSun),0.));return mix(c,fc,clamp(f,0.,1.));}
`;function ca(r,e={}){r.fog=!1;let t=JSON.stringify(e);return r.customProgramCacheKey=()=>"tw"+t,r.onBeforeCompile=i=>{Object.assign(i.uniforms,lt),i.vertexShader=`varying vec3 vWP;uniform float uT;
`+(e.terrain?`attribute float trail;varying float vTrail;varying vec3 vWN;
`:"")+(e.terrain===2?`attribute float shade;varying float vSh;
`:"")+(e.tri?`varying vec3 vLP,vLN,vT1,vT2,vT3;
`:"")+(e.fur?`varying float vH;varying vec3 vLP;
`:"")+(e.bark?`varying float vH;varying vec3 vON;
`:"")+i.vertexShader,i.vertexShader=i.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
      vec4 twp=vec4(transformed,1.);
      #ifdef USE_INSTANCING
      twp=instanceMatrix*twp;
      #endif
      vWP=(modelMatrix*twp).xyz;`),e.wind&&(i.vertexShader=i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_INSTANCING
      float ph=instanceMatrix[3].x*.31+instanceMatrix[3].z*.17;
      #else
      float ph=0.;
      #endif
      float wa=${e.wind.toFixed(3)}*smoothstep(0.,${(e.windH||3).toFixed(1)},length(position.xz)+position.y*.15);
      transformed.x+=wa*(sin(uT*1.7+ph+position.y*.4)+.5*sin(uT*4.3+ph*2.+position.x*1.3));transformed.z+=wa*(cos(uT*1.3+ph+position.x*.5)*.8);transformed.y+=wa*.4*sin(uT*3.1+ph+position.z*1.1);`)),e.leaf&&(i.vertexShader=i.vertexShader.replace("#include <beginnormal_vertex>",`vec3 objectNormal=normalize(vec3(position.x,${(e.up||4).toFixed(1)},position.z)+normal*.6);`)),e.bark&&(i.vertexShader=i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vH=position.y;vON=normal;`)),e.terrain&&(i.vertexShader=i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vTrail=trail;vWN=normal;`+(e.terrain===2?"vSh=shade;":""))),e.tri&&(i.vertexShader=i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      mat3 tm=mat3(modelViewMatrix);float ts=1.;
      #ifdef USE_INSTANCING
      tm=tm*mat3(instanceMatrix);ts=length(instanceMatrix[0].xyz);
      #endif
      vLP=position*ts;vLN=normal;vT1=normalize(tm[0]);vT2=normalize(tm[1]);vT3=normalize(tm[2]);`)),e.fur&&(i.vertexShader=i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vH=float(gl_InstanceID)/${e.fur.toFixed(1)};vLP=position;float fl=color.a*.030;transformed+=(normal+vec3(0.,-.55,.0)*vH+.10*vec3(sin(uT*3.+position.y*20.),0.,cos(uT*2.3+position.x*20.))*vH)*vH*fl;`)),e.crowd&&(i.vertexShader=i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_INSTANCING
      float cp=fract(sin(dot(instanceMatrix[3].xz,vec2(12.98,78.23)))*43758.5),cw=max(0.,sin(uT*2.2+instanceMatrix[3].z*.055));transformed.y+=(.10*abs(sin(uT*(5.+3.*cp)+cp*40.))+.35*pow(cw,8.));transformed.x+=.06*sin(uT*4.+cp*50.)*position.y;transformed.y*=1.+.22*pow(cw,6.)*step(1.38,position.y);
      #endif`)),e.flap&&(i.vertexShader=i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      transformed.y+=.42*sin(uT*2.1+position.x*.35+position.z*.28)+.16*sin(uT*4.7+position.z*.9);`));let n=i.fragmentShader;n=`varying vec3 vWP;uniform float uT,uWet,uFire;uniform vec3 uTint;uniform vec4 uLP[3];uniform vec3 uLC[3];
`+oa+(e.bark?`varying float vH;varying vec3 vON;uniform sampler2D uMoss;
`:"")+n,e.leaf&&(n=n.replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;float faceDirection=1.;"),n=n.replace("#include <map_fragment>",`#include <map_fragment>
        ${e.key?"if(max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))<.012)discard;":""}
        diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.6,.1))),diffuseColor.rgb,1.45)*vec3(.62,.92,.36)*uTint*${(e.gain||1).toFixed(2)};`),n=n.replace("#include <lights_physical_pars_fragment>",Ge.lights_physical_pars_fragment.replace("float dotNL = saturate( dot( geometryNormal, directLight.direction ) );","float dotNL = saturate(dot(geometryNormal,directLight.direction))*.55+.38*pow(saturate(dot(-geometryViewDir,directLight.direction)),2.)+.10;").replace(/reflectedLight\.directSpecular \+= irradiance/g,"reflectedLight.directSpecular += .0 * irradiance"))),e.bark&&(n=n.replace("#include <map_fragment>",`#include <map_fragment>
        diffuseColor.rgb*=${(e.gain||1).toFixed(2)};
        {float mn=sin(vWP.x*.9+vWP.y*.35)*.5+sin(vWP.z*1.1-vWP.y*.22)*.5;vec3 ms=texture2D(uMoss,vMapUv*vec2(1.6,1.6)).rgb;
        float mk=smoothstep(.1,.85,(1.-smoothstep(0.,16.,vH))*1.05+mn*.32+vON.y*.9-.38+ (dot(diffuseColor.rgb,vec3(.33))-.12)*.9);
        diffuseColor.rgb=mix(diffuseColor.rgb,ms*vec3(.62,.86,.36),mk*.86*uTint);}`));let s=`float vn(vec2 p){vec2 i=floor(p),q=fract(p);q=q*q*(3.-2.*q);vec4 h=fract(sin(vec4(dot(i,vec2(127.1,311.7)),dot(i+vec2(1,0),vec2(127.1,311.7)),dot(i+vec2(0,1),vec2(127.1,311.7)),dot(i+1.,vec2(127.1,311.7))))*43758.5);return mix(mix(h.x,h.y,q.x),mix(h.z,h.w,q.x),q.y);}
`,a=`vec3 strata(vec3 p){float y=p.y+1.6*sin(p.x*.031+p.z*.013)+1.1*sin(p.z*.043);float a=vn(vec2(y*.42,3.)),b=vn(vec2(y*1.5,9.)),c=vn(vec2(y*4.6,5.));vec3 k=mix(vec3(.50,.235,.125),vec3(.36,.145,.082),a);k*=.74+.38*b+.16*c;return mix(k,vec3(.60,.44,.30),smoothstep(.70,.80,b)*.55);}
`;if(e.tri){let o=e.tri===1;n=`varying vec3 vLP,vLN,vT1,vT2,vT3;uniform sampler2D tM,tN;vec3 gT,gP;
`+s+a+n,Object.assign(i.uniforms,o?mc:gc),n=n.replace("#include <map_fragment>",`gT=pow(abs(normalize(vLN)),vec3(4.));gT/=gT.x+gT.y+gT.z;gP=vLP*${o?".17":".26"};vec3 tc=texture2D(tM,gP.zy).rgb*gT.x+texture2D(tM,gP.xz).rgb*gT.y+texture2D(tM,gP.xy).rgb*gT.z;float tl=dot(tc,vec3(.3,.55,.15));tc=mix(vec3(tl),tc,.4)/${o?".115":".25"};diffuseColor.rgb*=tc*${o?"strata(vWP)":"vec3(.56,.40,.26)*(.8+.35*vn(vWP.xz*.3+vWP.y))"};`),n=n.replace("#include <normal_fragment_maps>",`{vec3 a=texture2D(tN,gP.zy).xyz*2.-1.,b=texture2D(tN,gP.xz).xyz*2.-1.,c=texture2D(tN,gP.xy).xyz*2.-1.;vec3 l=vec3(0.,a.y,a.x)*gT.x+vec3(b.x,0.,b.y)*gT.y+vec3(c.x,c.y,0.)*gT.z;normal=normalize(normal+(l.x*vT1+l.y*vT2+l.z*vT3)*${o?"1.3":".7"});}`)}e.fur&&(n=`varying float vH;varying vec3 vLP;
`+n,n=n.replace("#include <color_fragment>",`#include <color_fragment>
      {vec3 g=vLP*330.,i=floor(g),q=fract(g)-.5;float h1=fract(sin(dot(i,vec3(127.1,311.7,74.7)))*43758.5),h2=fract(h1*57.3),h3=fract(h1*91.7);vec3 j=(vec3(h2,h3,fract(h1*13.7))-.5)*.5;float len=.45+.55*h1;if(vH>0.&&(vH>len||length(q-j)>.62*(1.-vH/len)+.10))discard;
      diffuseColor.rgb*=mix(.30,1.35,vH)*(.75+.5*h2);}`),n=n.replace("#include <roughnessmap_fragment>","float roughnessFactor=.92;")),e.terrain===2&&(Object.assign(i.uniforms,Gn),n=`varying float vTrail,vSh;varying vec3 vWN;uniform sampler2D tA,tB,tC,nA,nB,nC;float gR;vec2 gB;
`+s+a+n,n=n.replace("#include <map_fragment>",`vec2 g=vWP.xz,g1=g*.34,g2=vec2(g.x*.8-g.y*.6,g.x*.6+g.y*.8)*.071;float n1=vn(g*.05),n2=vn(g*.33),n3=vn(g*.012);
        gR=smoothstep(.20,.36,1.-vWN.y+(n2-.5)*.16);vec3 sa=mix(texture2D(tA,g1).rgb,texture2D(tA,g2).rgb,.45);sa=mix(vec3(dot(sa,vec3(.3,.55,.15))),sa,.55)/.20;float du=dot(texture2D(tB,g2*.55).rgb,vec3(.33))/.045;
        vec3 sand=mix(vec3(.47,.292,.165),vec3(.56,.385,.235),n1)*mix(1.,.70,n3)*sa*mix(1.,du,.30);
        float tr=vTrail*(.55+.45*n2)*smoothstep(.25,.75,vn(vec2(g.x*1.1,g.y*.045))+.25);sand*=1.-.24*tr;
        vec2 wx=vec2(vWP.z,vWP.y)*.085,wz=vec2(vWP.x,vWP.y)*.085;float k=smoothstep(.35,.65,abs(vWN.x)/(abs(vWN.x)+abs(vWN.z)+.001));gB=vec2(k,1.-k);
        vec3 rk=mix(texture2D(tC,wz).rgb,texture2D(tC,wx).rgb,k),rk2=mix(texture2D(tC,wz*3.7).rgb,texture2D(tC,wx*3.7).rgb,k);float rl=dot(rk*.6+rk2*.4,vec3(.3,.55,.15))/.115;vec3 rock=strata(vWP)*mix(vec3(rl),(rk*.6+rk2*.4)/.115*.75,.3);
        vec3 col=mix(sand,rock,gR);col=mix(col,sand*.9,gR*smoothstep(.72,.90,vWN.y));diffuseColor.rgb*=col;`),n=n.replace("#include <roughnessmap_fragment>","float roughnessFactor=.97;"),n=n.replace("#include <normal_fragment_maps>",`{vec3 a=texture2D(nA,g1).xyz*2.-1.,b=texture2D(nB,g2*.55).xyz*2.-1.;vec2 rx=(texture2D(nC,wx).xy*2.-1.)*.7+(texture2D(nC,wx*3.7).xy*2.-1.)*.8,rz=(texture2D(nC,wz).xy*2.-1.)*.7+(texture2D(nC,wz*3.7).xy*2.-1.)*.8;
        vec3 wn=normalize(vWN);vec3 sn=vec3(a.x*.8+b.x*.7,0.,-a.y*.8-b.y*.7),rn=vec3(rz.x*gB.y,rx.y*gB.x+rz.y*gB.y,rx.x*gB.x);wn=normalize(wn+mix(sn*.8,rn*1.25,gR));normal=normalize((viewMatrix*vec4(wn,0.)).xyz);}`),n=n.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directDiffuse*=vSh;reflectedLight.directSpecular*=vSh;`)),e.terrain===1&&(n=`varying float vTrail;varying vec3 vWN;uniform sampler2D tA,tB,tC,nA,nB,nC;vec3 gW;
      float vn(vec2 p){vec2 i=floor(p),q=fract(p);q=q*q*(3.-2.*q);vec4 h=fract(sin(vec4(dot(i,vec2(127.1,311.7)),dot(i+vec2(1,0),vec2(127.1,311.7)),dot(i+vec2(0,1),vec2(127.1,311.7)),dot(i+1.,vec2(127.1,311.7))))*43758.5);return mix(mix(h.x,h.y,q.x),mix(h.z,h.w,q.x),q.y);}
      `+n,n=n.replace("#include <map_fragment>",`vec2 g=vWP.xz;vec2 g1=g*.30,g2=vec2(g.x*.8-g.y*.6,g.x*.6+g.y*.8)*.083;
        vec3 a=mix(texture2D(tA,g1).rgb,texture2D(tA,g2).rgb,.42),b=mix(texture2D(tB,g1*.8).rgb,texture2D(tB,g2).rgb,.42),c=mix(texture2D(tC,g1).rgb,texture2D(tC,g2).rgb,.35);
        float n1=vn(g*.09),n2=vn(g*.41),n3=vn(g*1.7);
        float mud=smoothstep(.45,.75,vTrail+(n2-.5)*.7+(n3-.5)*.3),mos=smoothstep(.42,.68,n1*.7+n2*.25+n3*.15+(1.-vTrail)*.10);
        gW=vec3((1.-mud)*(1.-mos),(1.-mud)*mos,mud);
        vec3 col=a*gW.x*1.05+b*gW.y*vec3(.72,.92,.50)+c*gW.z*1.15;col*=.72+.5*vn(g*.023);
        float wetm=uWet*smoothstep(.50,.75,vTrail*.45+n1*.55);col*=1.-.45*wetm;
        diffuseColor.rgb*=col*uTint;`),n=n.replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.96,.16,wetm*smoothstep(.35,.6,n2))-.14*gW.z*uWet;"),n=n.replace("#include <normal_fragment_maps>",`{vec3 na=(texture2D(nA,g1).xyz*gW.x+texture2D(nB,g1*.8).xyz*gW.y+texture2D(nC,g1).xyz*gW.z)*2.-1.;vec3 nb=texture2D(nA,g2).xyz*2.-1.;
        na.xy=(na.xy*1.25+nb.xy*.5)*(1.-.75*wetm);vec3 wn=normalize(vWN);wn=normalize(wn+vec3(na.x,0.,-na.y)*.95);normal=normalize((viewMatrix*vec4(wn,0.)).xyz);}`),Object.assign(i.uniforms,Vn)),e.hot&&(n=n.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance*=${e.hot.toFixed(1)};`)),e.wetMat&&(n=n.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor*=1.-.4*uWet;diffuseColor.rgb*=(1.-.25*uWet);`)),n=n.replace("#include <opaque_fragment>",`for(int i=0;i<3;i++){if(uLC[i].x>0.){vec3 ld=uLP[i].xyz-vWP;float l2=dot(ld,ld),at=max(0.,1.-l2/(uLP[i].w*uLP[i].w));if(at>0.){at*=at/(1.+l2*.012);vec3 nW=normalize((vec4(normal,0.)*viewMatrix).xyz),L=ld*inversesqrt(l2),H=normalize(L+normalize(cameraPosition-vWP));
        float nl=max(dot(nW,L),0.)*.85+.15,sp=pow(max(dot(nW,H),0.),mix(190.,5.,roughnessFactor))*max(0.,1.15-roughnessFactor)*3.;outgoingLight+=uLC[i]*at*(diffuseColor.rgb*(1.-metalnessFactor*.9)*nl+mix(vec3(.04),diffuseColor.rgb,metalnessFactor)*sp);}}}
      #include <opaque_fragment>
gl_FragColor.rgb=tFog(gl_FragColor.rgb,vWP);`),i.fragmentShader=n},r}var Gn={tA:{value:null},tB:{value:null},tC:{value:null},nA:{value:null},nB:{value:null},nC:{value:null}},mc={tM:{value:null},tN:{value:null}},gc={tM:{value:null},tN:{value:null}},Vn={tA:{value:null},tB:{value:null},tC:{value:null},nA:{value:null},nB:{value:null},nC:{value:null}};var la={premultiplyAlpha:"none",colorSpaceConversion:"none"},X={geo:{},mat:{},tex:{},model:{},env:{},all:[]},Oh=new URL("assets/",document.baseURI).href,Sd=Ft,nv=/^(?!env_|m_)/,bc=globalThis.__tw?.pre||{},xc=[],wd=r=>Oh+(nv.test(r)?"v2/":"")+r;async function Td(r,e){let t=matchMedia("(pointer:coarse)").matches;for(;xc.length;){let[i,n]=xc.shift();try{let s=await fetch(Oh+n,{priority:"low"});if(!s.ok)throw Error(s.status);let a=n.startsWith("sky"),o=await createImageBitmap(await s.blob(),t&&!a&&!/foliage|fern/.test(n)?{...la,resizeWidth:1024,resizeHeight:1024,resizeQuality:"high"}:a?{...la,imageOrientation:"flipY"}:la);for(;e();)await new Promise(c=>setTimeout(c,200));let l=i.image;i.dispose(),i.image=o,i.needsUpdate=!0,r.initTexture(i),l.close?.()}catch{console.warn("Kept the light version of",n)}await new Promise(s=>setTimeout(s,140))}}var sv=Dt,rv=Lt;async function Ed(r,e){let t=matchMedia("(pointer:coarse)").matches,i=sv.reduce((L,R)=>L+Sd[R],0)/1e6,n={},s=(L,R)=>{n[L]=R/1e6,e(Math.min(1,Object.values(n).reduce((k,G)=>k+G,0)/i))},a=async L=>{for(let R=0;;R++)try{let k=await(R===0&&bc[L]||fetch(wd(L)));if(delete bc[L],!k.ok)throw Error(L+" "+k.status);let G=k.body.getReader(),B=[],Z=0;for(;;){let{done:W,value:Q}=await G.read();if(W)break;B.push(Q),Z+=Q.length,s(L,Z)}return new Blob(B)}catch(k){if(R>2)throw k;await new Promise(G=>setTimeout(G,500*(R+1)))}},o=Math.min(16,r.capabilities.getMaxAnisotropy()),l=async(L,R,k=!1)=>{let G=await a(L),B=await createImageBitmap(G,la),Z=new St(B);return xc.push([Z,L]),Z.flipY=k,Z.wrapS=Z.wrapT=mi,Z.colorSpace=R?pt:Xi,Z.anisotropy=o,Z.needsUpdate=!0,X.all.push(Z),Z},c=new fc().setMeshoptDecoder(Md),u=async L=>{let R=JSON.parse(await(await a(L)).text()),k=Uint8Array.from(atob(R.glb),B=>B.charCodeAt(0)),G=await c.parseAsync(k.buffer,"");return G.maps={},await Promise.all(Object.entries(R.maps||{}).map(async([B,Z])=>{G.maps[B]={map:Z.map&&await l(Z.map,!0),nor:Z.nor&&await l(Z.nor,!1)}})),G},h=["barkA","barkB","gLitter","gMoss","gMud"],[f,d,g,b,p,...m]=await Promise.all([u("kestrel.json"),u("swarm.json"),u("forest.json"),u("scans.json"),l("foliage.webp",!0),...h.flatMap(L=>[l(L+".webp",!0),l(L+"_n.webp",!1)])]);h.forEach((L,R)=>{X.tex[L]=m[R*2],X.tex[L+"_n"]=m[R*2+1]}),lt.uMoss.value=X.tex.gMoss,Vn.tA.value=X.tex.gLitter,Vn.nA.value=X.tex.gLitter_n,Vn.tB.value=X.tex.gMoss,Vn.nB.value=X.tex.gMoss_n,Vn.tC.value=X.tex.gMud,Vn.nC.value=X.tex.gMud_n;let v=av(),y=X.mat,_=(L,R)=>ca(new qi(L),R),M=(L,R)=>ca(new Xt(L),R),S={roughnessMap:v.r,normalMap:v.n,normalScale:new Re(.35,.35),vertexColors:!0};y.paintA=M({color:13651984,metalness:.35,roughness:.62,clearcoat:.75,clearcoatRoughness:.16,...S},{wetMat:1}),y.paintB=M({color:14208176,metalness:.2,roughness:.7,clearcoat:.6,clearcoatRoughness:.2,...S},{wetMat:1}),y.dark=_({color:1382170,metalness:.75,roughness:.72,...S},{wetMat:1}),y.steel=_({color:10132118,metalness:1,roughness:.52,...S},{wetMat:1}),y.brass=_({color:12089908,metalness:1,roughness:.5,...S},{wetMat:1}),y.rubber=_({color:657930,roughness:.9,vertexColors:!0},{}),y.leather=_({color:3808784,...S,roughnessMap:null,roughness:.82,normalScale:new Re(.9,.9)},{}),y.cloth=_({color:2896944,...S,roughnessMap:null,roughness:.98,normalScale:new Re(1.3,1.3)},{}),y.glowP=_({color:4112,emissive:2287359,emissiveIntensity:1},{hot:4}),y.glowE=_({color:1048580,emissive:16715824,emissiveIntensity:1},{hot:6}),y.glowA=_({color:1313280,emissive:16747028,emissiveIntensity:1},{hot:3.4}),y.chitin=M({color:1182480,metalness:.5,roughness:.55,clearcoat:.8,clearcoatRoughness:.25,...S},{wetMat:1}),y.chitin2=_({color:4203050,metalness:.55,roughness:.7,...S},{wetMat:1}),y.bone=_({color:822e4,roughness:.8,...S},{wetMat:1}),y.glyph=_({color:135182,emissive:3866568,emissiveIntensity:1},{hot:1.6}),y.glass=new Xt({color:13625582,roughness:.04,metalness:0,transparent:!0,opacity:.13,side:Tt,envMapIntensity:1.6,depthWrite:!1}),y.screen=new wt({color:16777215}),y.visor=_({color:395273,metalness:1,roughness:.12},{}),y.stone=_({color:9276288,roughness:.95,map:null,vertexColors:!0,normalMap:X.tex.gMud_n,normalScale:new Re(1,1)},{wetMat:1}),y.cap=M({color:2775152,roughness:.5,clearcoat:.4,emissive:678512,emissiveIntensity:1,vertexColors:!0},{hot:1.4}),y.stem=_({color:11050116,roughness:.85,emissive:270892,emissiveIntensity:1,vertexColors:!0},{hot:1.5}),y.barkA=_({map:X.tex.barkA,normalMap:X.tex.barkA_n,normalScale:new Re(1.7,1.7),roughness:.94,vertexColors:!0},{bark:1,gain:1,wetMat:1}),y.barkB=_({map:X.tex.barkB,normalMap:X.tex.barkB_n,normalScale:new Re(1.7,1.7),roughness:.94,vertexColors:!0},{bark:1,gain:1.15,wetMat:1});let x=(L,R={})=>_({map:p,alphaTest:.42,side:Tt,roughness:.95,vertexColors:!0,envMapIntensity:.75,...R},{leaf:1,...L});y.crown=x({wind:.16,windH:9,up:9,gain:1.05}),y.brush=x({wind:.07,windH:1.6,up:1.6,gain:1}),y.shadowLeaf=new js({depthPacking:Ul,map:p,alphaTest:.42,side:Tt}),X.leafTex=p,y.terrain=_({color:16777215,roughness:1},{terrain:1});let w=(L,R)=>L.scene.traverse(k=>{k.isMesh&&(R[k.parent.isGroup&&k.parent!==L.scene?k.parent.name:k.name]??=[]).push(k)}),P={};w(g,P);for(let L in P)X.geo[L]=P[L].map(R=>({g:R.geometry,m:R.material.name}));let C={};w(b,C);for(let L in C)X.geo[L]=C[L].map(R=>{let k=R.material,G=L.startsWith("fern"),B=y["scan_"+k.name]??=_({map:b.maps[k.name].map,normalMap:b.maps[k.name].nor||null,roughness:.92,...G?{side:Tt,alphaTest:.45,envMapIntensity:.7}:{}},G?{leaf:1,wind:.05,windH:1,up:1.1,gain:.8}:{wetMat:1});return{g:R.geometry,m:"scan_"+k.name}});let D=L=>(L.attributes.color||L.setAttribute("color",new ot(new Float32Array(L.attributes.position.count*3).fill(1),3)),L),U=L=>{let R={};for(let k of[...L.scene.children])k.traverse(G=>{if(G.isMesh){D(G.geometry);let B=G.material.name;G.material=y[B]||G.material,G.castShadow=B!=="glass"&&B!=="screen",G.receiveShadow=!0,B==="glass"&&(G.renderOrder=5)}}),R[k.name]=k;return R};return X.model.kestrel=U(f),Object.assign(X.model,U(d)),y.gem=M({color:16751135,metalness:0,roughness:.06,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:2.2,emissive:16742920,emissiveIntensity:.6,flatShading:!0},{}),X.model.amber.traverse(L=>{L.isMesh&&(L.material=y.gem)}),X.loadDesert=()=>X._d??=(async()=>{let L={},R=rv.reduce((ne,pe)=>ne+Sd[pe],0)/1e6;s=(ne,pe)=>{L[ne]=pe/1e6,X.dProg=Math.min(1,Object.values(L).reduce((Te,me)=>Te+me,0)/R)},X.dNew=X.all.length;let k=["dSand","dDune","dCliffT","dRock"],[G,B,Z,W,Q,...te]=await Promise.all([u("racer.json"),u("rivals.json"),u("bear.json"),u("arena.json"),u("drocks.json"),...k.flatMap(ne=>[l(ne+".webp",!0),l(ne+"_n.webp",!1)])]);Gn.tA.value=te[0],Gn.nA.value=te[1],Gn.tB.value=te[2],Gn.nB.value=te[3],Gn.tC.value=mc.tM.value=te[4],Gn.nC.value=mc.tN.value=te[5],gc.tM.value=te[6],gc.tN.value=te[7],y.desert=_({color:16777215,roughness:1},{terrain:2}),y.cliff=_({color:16777215,roughness:.95,vertexColors:!0},{tri:1}),y.sandstone=_({color:16777215,roughness:.95,vertexColors:!0},{tri:2}),y.hot=_({color:1311744,metalness:.6,roughness:.6,emissive:16730636,emissiveIntensity:1,vertexColors:!0},{hot:2.2}),y.denim=_({color:1782608,...S,roughnessMap:null,roughness:.95,normalScale:new Re(1.2,1.2)},{}),y.knitN=_({color:1252664,...S,roughnessMap:null,roughness:1,normalScale:new Re(1.6,1.6)},{}),y.knitR=_({color:10491426,...S,roughnessMap:null,roughness:1,normalScale:new Re(1.6,1.6)},{}),y.eye=M({color:1181187,roughness:.12,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.6},{}),y.tooth=M({color:16050898,roughness:.3,clearcoat:.6},{}),y.nose=M({color:394501,roughness:.35,clearcoat:.8,clearcoatRoughness:.2},{}),y.tongue=M({color:9183782,roughness:.4,clearcoat:.5},{}),y.sailA=_({color:10234896,roughness:.95,side:Tt},{flap:1}),y.sailB=_({color:13215846,roughness:.95,side:Tt},{flap:1}),y.crowd=_({color:16777215,roughness:.95},{crowd:1}),y.skin=y.crowd,y.board=new wt,y.lamps=[0,1,2,3,4].map(()=>_({color:655874,emissive:16715808,emissiveIntensity:.02},{hot:9})),y.fur=_({color:16777215,vertexColors:!0,envMapIntensity:.8},{fur:20}),y.furBase=_({color:5592405,roughness:1,vertexColors:!0},{}),y.rPaint=y.paintA,y.rPaint2=y.paintB,X.paint=(ne,pe=.35)=>M({color:new ve(...ne),metalness:pe,roughness:.62,clearcoat:.75,clearcoatRoughness:.16,...S},{wetMat:1});let _e={};w(Q,_e);for(let ne in _e)X.geo[ne]=_e[ne].map(pe=>{let Te=pe.material;return y["scan_"+Te.name]??=_({map:Q.maps[Te.name].map,normalMap:Q.maps[Te.name].nor||null,roughness:.93,side:Tt,color:/drone/.test(Te.name)?16757900:/boulder/.test(Te.name)?16763040:16777215},{}),{g:pe.geometry,m:"scan_"+Te.name}});y.mesa=y.scan_drone_rock_02;let Ue={};w(W,Ue);for(let ne of["fan","marker","rockArch","spire0_0","spire0_1","spire1_0","spire1_1","spire2_0","spire2_1"])X.geo[ne]=Ue[ne].map(pe=>({g:D(pe.geometry),m:pe.material.name}));X.model.racer=U(G),Object.assign(X.model,U(B),U(Z));let J=U(W);for(let ne of["stand","sailA","sailB","gantry","board","lamp0","lamp1","lamp2","lamp3","lamp4"])X.model[ne]=J[ne];return X.dReady=!0,X})(),X}function av(){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d");t.fillStyle="#a8a8a8",t.fillRect(0,0,512,512);for(let c=0;c<260;c++){let u=20+Math.random()*90,h=Math.random()*512,f=Math.random()*512;for(let[d,g]of[[0,0],[512,0],[-512,0],[0,512],[0,-512]]){let b=t.createRadialGradient(h+d,f+g,0,h+d,f+g,u),p=Math.random()<.5?255:60;b.addColorStop(0,`rgba(${p},${p},${p},.10)`),b.addColorStop(1,`rgba(${p},${p},${p},0)`),t.fillStyle=b,t.fillRect(0,0,512,512)}}let i=document.createElement("canvas");i.width=i.height=512;let n=i.getContext("2d");n.fillStyle="#808080",n.fillRect(0,0,512,512);for(let c=0;c<420;c++){let u=Math.random()*512,h=Math.random()*512,f=Math.random()*6.28,d=Math.random()**2*90+4,g=Math.random()*.35;for(let b of[t,n])b.strokeStyle=b===t?`rgba(255,255,255,${g})`:`rgba(0,0,0,${g})`,b.lineWidth=.6+Math.random(),b.beginPath(),b.moveTo(u,h),b.lineTo(u+Math.cos(f)*d,h+Math.sin(f)*d),b.stroke()}for(let c=0;c<1600;c++)n.fillStyle=`rgba(${Math.random()<.5?0:255},0,0,.12)`.replace(",0,0",Math.random()<.5?",0,0":",255,255"),n.fillRect(Math.random()*512,Math.random()*512,1.5,1.5);let s=n.getImageData(0,0,512,512).data,a=n.createImageData(512,512),o=(c,u)=>s[((u+512)%512*512+(c+512)%512)*4]/255;for(let c=0;c<512;c++)for(let u=0;u<512;u++){let h=(c*512+u)*4;a.data[h]=128+(o(u-1,c)-o(u+1,c))*220,a.data[h+1]=128+(o(u,c-1)-o(u,c+1))*220,a.data[h+2]=255,a.data[h+3]=255}n.putImageData(a,0,0);let l=c=>{let u=new gn(c);return u.wrapS=u.wrapT=mi,u.repeat.set(1.4,1.4),u.anisotropy=4,u};return{r:l(e),n:l(i)}}async function Ad(r,e){if(X.env[r])return X.env[r];let t=await(await(bc[`env_${r}.json`]||fetch(Oh+`env_${r}.json`))).json(),i=Uint8Array.from(atob(t.data),f=>f.charCodeAt(0)),{w:n,h:s}=t,a=new Float32Array(n*s*4),o=Math.round((t.u-e)*n);for(let f=0;f<s;f++)for(let d=0;d<n;d++){let g=(f*n+(d+o+2*n)%n)*4,b=2**(i[g+3]-128)/255,p=((s-1-f)*n+d)*4;a[p]=Math.min(9,i[g]*b),a[p+1]=Math.min(9,i[g+1]*b),a[p+2]=Math.min(9,i[g+2]*b),a[p+3]=1}let l=new On(a,n,s,_i,hi);l.mapping=tr,l.minFilter=l.magFilter=Mt,l.needsUpdate=!0;let c=`sky_${r}.webp`,u=await createImageBitmap(await(await(bc[c]||fetch(wd(c)))).blob(),{...la,imageOrientation:"flipY"}),h=new St(u);return h.flipY=!1,xc.unshift([h,c]),h.colorSpace=pt,h.wrapS=mi,h.minFilter=Mt,h.generateMipmaps=!1,h.needsUpdate=!0,X.env[r]={bg:h,eq:l,roll:t.u-e}}var we=(r,e,t)=>r<e?e:r>t?t:r,mt=(r,e,t)=>r+(e-r)*t,$t=Math.PI*2,Qe=(r,e,t,i)=>mt(r,e,1-Math.exp(-t*i)),jt=(r,e,t)=>{let i=we((t-r)/(e-r),0,1);return i*i*(3-2*i)};function ms(r){let e=r>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var vc=(r,e)=>{let t=Math.imul(r,374761393)+Math.imul(e,668265263)|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296};function En(r,e){let t=Math.floor(r),i=Math.floor(e),n=r-t,s=e-i;return n=n*n*(3-2*n),s=s*s*(3-2*s),(vc(t,i)*(1-n)+vc(t+1,i)*n)*(1-s)+(vc(t,i+1)*(1-n)+vc(t+1,i+1)*n)*s}var kh=(r,e)=>e[Math.floor(r()*e.length)];var Rd=r=>`${Math.floor(r/60)}:${(r%60).toFixed(2).padStart(5,"0")}`;var An={dawn:{sky:"forest_slope",name:"First Light",sun:[1,.7,.42],sunI:9,az:.62,el:.46,env:1,fog:[.5,.5,.4],fogSun:[1.55,1.02,.52],dens:.004,low:.35,exp:1,density:.72,shroom:0,ruin:.1,tint:[1,1,1],wet:.25,embers:0,rain:0,lift:[1,.99,.95],sat:1.06},mire:{sky:"misty_pines",name:"Fogmire",sun:[.86,.92,1],sunI:2.6,az:-.5,el:.8,env:.95,fog:[.6,.68,.68],fogSun:[.86,.9,.86],dens:.0085,low:1.1,exp:.92,density:.66,shroom:0,ruin:.16,tint:[.86,1,.92],wet:1,embers:0,rain:0,lift:[.94,1,1],sat:.92},ember:{sky:"sunset_forest",name:"Ember Reach",sun:[1,.42,.16],sunI:9,az:-.42,el:.26,env:.72,fog:[.46,.2,.1],fogSun:[2.3,.8,.22],dens:.0058,low:.55,exp:.98,density:.74,shroom:0,ruin:.05,tint:[1,.8,.62],wet:.1,embers:1,rain:0,lift:[1.05,.96,.88],sat:1.05},glow:{sky:"dark_autumn_forest",name:"Glowdeep",sun:[.42,.62,1],sunI:2.4,az:.5,el:.72,env:.17,fog:[.018,.05,.075],fogSun:[.08,.16,.24],dens:.006,low:.8,exp:1.25,density:.62,shroom:1,ruin:.14,tint:[.75,.92,1],wet:.8,embers:.35,rain:0,lift:[.92,1,1.06],sat:1.1},storm:{sky:"schachen_forest",name:"The Maw",sun:[.72,.82,1],sunI:2.6,az:.35,el:.6,env:.46,fog:[.2,.25,.29],fogSun:[.38,.44,.48],dens:.0062,low:.5,exp:1.05,density:.62,shroom:0,ruin:.08,tint:[.85,.95,1],wet:1,embers:0,rain:1,lift:[.95,1,1.04],sat:.88},desert:{sky:"goegap",name:"The Dune Cup",sun:[1,.83,.62],sunI:7.2,az:.95,el:.72,env:.62,fog:[.74,.6,.47],fogSun:[1.55,1.18,.78],dens:62e-5,low:.5,exp:.92,density:0,shroom:0,ruin:0,tint:[1,1,1],wet:0,embers:0,rain:0,lift:[1.02,1,.97],sat:1.08}},ha=[{id:"m1",biome:"dawn",name:"First Light",type:"hunt",len:5600,target:6,brief:"A Swarm patrol has the dawn road. Break it before it reaches the relay.",goal:"Destroy 6 raiders and reach the relay",waves:[[860,"skiver",1,1],[1450,"skiver",2,1],[2150,"skiver",2,0],[2950,"ripper",1,0],[3500,"skiver",2,1],[4100,"skiver",3,0],[4700,"ripper",1,0],[5e3,"skiver",2,1]],width:17,logs:.3,falls:0,ramp:.55,thin:.45,crate:520,radio:[[60,"MARA","Kestrel, you are clear of the pad. Steer with A and D. Keep the nose between the trees."],[380,"MARA","Fallen trunk ahead. Space to hop it."],[850,"MARA","Contact ahead. It has not seen you yet. Take the shot."],[2160,"MARA","Pursuers behind you. Let the forest fall on them."],[2960,"MARA","That one is a Ripper. It rams. Slam it into a tree before it does it to you."],[3640,"MARA","Fly close to the trunks to build Flow."]],stars:[["time","Finish in under 1:25",85],["threads","Thread 20 trunks",20],["hull","Finish with 60% hull",60]]},{id:"m2",biome:"mire",name:"Ghost in the Mire",type:"chase",len:6800,brief:"A Sower has stolen the relay core. Run it down through the fog before it reaches the nest.",goal:"Destroy the thief before it escapes",ramp:.5,thin:.45,crate:560,waves:[[1100,"skiver",2,1],[1900,"ripper",1],[2700,"skiver",3],[3700,"ripper",2],[4700,"skiver",3]],width:17,logs:.26,falls:.1,radio:[[60,"MARA","The thief is ahead of you. It seeds mines when it panics. Watch the red."],[800,"MARA","Escorts closing from behind."],[2600,"MARA","Grenades arc over the mines. G or right click."],[5200,"MARA","It is almost home. End this."]],stars:[["time","Kill the thief in under 1:10",70],["mines","Hit no mines",0],["kills","Destroy 9 escorts",9]]},{id:"m3",biome:"ember",name:"Outrun the Fire",type:"fire",len:6900,brief:"The Reach is burning and the front is moving faster than most craft can fly. Not yours.",goal:"Stay ahead of the firefront",ramp:.5,thin:.42,crate:560,waves:[[1100,"skiver",2,1],[2e3,"skiver",2],[2900,"ripper",2],[3900,"skiver",3],[5e3,"ripper",2]],width:17,logs:.26,falls:.7,radio:[[60,"MARA","It is right behind you. Hold W, use Shift to boost, and do not lift."],[900,"MARA","Trees are coming down. Go over them or under them."],[3200,"MARA","Halfway. The front is accelerating."],[6e3,"MARA","I can see your lights. Come on."]],stars:[["time","Finish in under 1:22",82],["gap","Never let the fire within 40 m",40],["threads","Thread 35 trunks",35]]},{id:"m4",biome:"glow",name:"Glowdeep",type:"siphon",len:7600,target:5,brief:"Swarm siphons are drinking the light out of the oldest part of the forest. Crack them open.",goal:"Destroy 5 of 9 siphons",ramp:.55,thin:.42,crate:560,waves:[[700,"skiver",2,1],[1700,"sower",1],[2500,"skiver",3],[3400,"warden",1],[4700,"ripper",3],[5700,"warden",1],[6500,"skiver",3]],width:17,logs:.28,falls:.15,radio:[[60,"MARA","Siphons stand beside the road. Grenades crack them fastest."],[3300,"MARA","Warden gunship. Its shell shrugs off cannon fire. Use explosives."],[6300,"MARA","Last stretch, Kestrel."]],stars:[["siphons","Destroy 7 siphons",7],["hull","Finish with 50% hull",50],["kills","Destroy 12 raiders",12]]},{id:"m5",biome:"storm",name:"The Harvester",type:"boss",len:1e9,brief:"The machine that is eating the forest. Three cores. One of you.",goal:"Destroy the Harvester",waves:[],width:18,logs:.15,falls:0,ramp:.55,thin:.4,radio:[[60,"MARA","There it is. It is cutting trees onto the road to stop you."],[500,"MARA","The cores open one at a time. Hit them while they glow."]],stars:[["time","Win in under 2:30",150],["hull","Finish with 40% hull",40],["kills","Destroy 8 escorts",8]]},{id:"endless",biome:"dawn",name:"The Long Run",type:"endless",len:1e9,brief:"No relay, no end. The forest changes every three kilometres and the Swarm never stops coming.",goal:"Survive as far as you can",waves:[],width:17,logs:.38,falls:.3,thin:.6,radio:[[60,"MARA","No finish line on this one. See how deep you can go."]],stars:[["dist","Fly 6 km",6e3],["dist","Fly 12 km",12e3],["dist","Fly 20 km",2e4]]},{id:"m6",biome:"desert",name:"The Dune Cup",type:"race",len:1e9,brief:"Three laps through canyons and stone spires at three hundred miles an hour. Seven rivals, weapons on, and a mechanic who thinks you are late.",goal:"Finish in the top three",waves:[],radio:[],width:20,logs:0,falls:0,crate:430,stars:[["pos","Win the race",1],["lap","Lap in under 0:40",40],["downs","Wreck 3 rivals",3]]}],Bh={cadet:{name:"Cadet",note:"relaxed",dmg:.42,gap:1.8,hp:.75,assist:1,aim:.22,score:.75,auto:1},pilot:{name:"Pilot",note:"recommended",dmg:.78,gap:1.25,hp:.9,assist:.9,aim:.15,score:1},ace:{name:"Ace",note:"no assists",dmg:1.25,gap:.95,hp:1.1,assist:0,aim:.085,score:1.4}},Cd=[[70,"A D","Steer between the trees","steer",0],[372,"Space","Hop the fallen trunk","hop",1],[1010,"Mouse","Aim at the raider and hold left click","fire",0],[2290,"B","Raiders behind you. Drop a felling bomb","bomb",1],[3010,"G","Throw a grenade at the heavy one","gren",0],[3650,"F","Press for Flow and slow the world","flow",0],[4380,"Shift","Hold to boost","boost",0]];var zh=[{id:"ochre",name:"Ochre",a:[.8,.2,.03],b:[.82,.76,.62],cost:0},{id:"fern",name:"Fern",a:[.05,.2,.09],b:[.8,.62,.2],cost:600},{id:"heron",name:"Heron",a:[.1,.2,.34],b:[.86,.88,.88],cost:900},{id:"bone",name:"Bone",a:[.72,.68,.58],b:[.5,.05,.04],cost:1400},{id:"night",name:"Nightjar",a:[.018,.02,.026],b:[.72,.42,.1],cost:2400}],Pd=r=>({top:80+r.engine*4.5,cruise:62+r.engine*2.2,boost:1.34+r.engine*.035,boostT:2.6+r.engine*.35,turn:1+r.gyro*.075,hop:13+r.gyro*.35,hull:100+r.hull*22,soft:1-r.hull*.08,shield:40+r.shield*16,regen:7+r.shield*2.4,dmg:10+r.cannon*2.8,rate:.105-r.cannon*.006,heat:.052-r.cannon*.0052,gren:4+r.grenade,grenR:12+r.grenade*1.6,grenD:90+r.grenade*18,bomb:3+Math.ceil(r.bomb*.6),bombR:24+r.bomb*3,flowT:2.6+r.flow*.5,flowG:1+r.flow*.14}),Id={skiver:{hp:42,r:1.7,score:150,amber:14,fire:1.7,dmg:9,skill:.72,mass:.7},ripper:{hp:95,r:2,score:300,amber:26,fire:0,dmg:0,skill:.86,mass:1.3},sower:{hp:150,r:2.1,score:400,amber:34,fire:0,dmg:0,skill:.97,mass:1.4},thief:{hp:1e3,r:2.3,score:2e3,amber:160,fire:0,dmg:0,skill:1,mass:9},warden:{hp:420,r:3.4,score:900,amber:80,fire:1.05,dmg:12,skill:1,mass:9,armour:.4}};var ct=4200,ua=ct/60,Gh=[545,790,1985,2170,2480,2600,3660,3820],Hh=[1010,1290,1560,1880,2850,3130,3400],lr=$t/ct,gs=ct+2,fa=new Float32Array(gs),Nd=new Float32Array(gs),Wh=new Float32Array(gs),qh=new Float32Array(gs),Xh=new Float32Array(gs),jh=new Float32Array(gs),ov=r=>80*(Math.cos(lr*r)-1)+14*(Math.cos(3*lr*r)-1)-4*(Math.cos(7*lr*r)-1)+30*(Math.sin(2*lr*r)/2-Math.sin(5*lr*r)/5),Dd=(r,e,t,i)=>jt(e-i,e+i,r)*(1-jt(t-i,t+i,r));for(let r=0;r<gs;r++){let e=r%ct,t=lr*e,i=Dd(e,960,1700,70)+Dd(e,2780,3480,70),n=1-jt(190,330,Math.min(e,ct-e));fa[r]=ov(r),Wh[r]=i,jh[r]=n;let s=3*Math.sin(3*t+1)+2*Math.sin(8*t)+1*Math.sin(21*t),a=3*Math.sin(1);s=mt(s,a,n);for(let c of Gh){let u=e-c;u>-34&&u<0?s+=3.3*jt(-34,0,u):u>=0&&u<8&&(s+=3.3*(1-jt(0,8,u)))}Nd[r]=s;let o=3*Math.sin(37*t)+2*Math.sin(61*t+2),l=2.4*Math.sin(41*t+1)+2*Math.sin(53*t);qh[r]=mt(mt(46,17+o,i),24,n),Xh[r]=mt(mt(46,17+l,i),24,n)}var ur=(r,e)=>{let t=e%ct;t<0&&(t+=ct);let i=t|0;return r[i]+(r[i+1]-r[i])*(t-i)},fi=r=>ur(fa,r),Kh=r=>ur(fa,r+1)-ur(fa,r),Mc=r=>ur(Wh,r),Sc=r=>ur(jh,r),an=(r,e)=>ur(e<0?qh:Xh,r);function da(r,e){let t=e%ct;t<0&&(t+=ct);let i=t|0,n=t-i,s=f=>f[i]+(f[i+1]-f[i])*n,a=r-s(fa),o=Math.abs(a),l=s(Wh),c=s(jh),u=Math.max(0,o-s(a<0?qh:Xh)),h=s(Nd);if(c<1&&(h+=(1-c)*(En(r*.055+7,t*.055)-.5)*(.9+Math.min(3.5,u*.12)),l<1&&(h+=(1-c)*(1-l)*Math.min(18,Math.max(0,o-26)*.15)*(.3+1.15*En(r*.018+3,t*.018))),l>0&&u>0)){let f=En(r*.05,t*.05)*1.5*jt(0,7,u),d=u*.3+f,g=Math.floor(d),b=Math.min(6.1,g+jt(.22,.8,d-g));h+=l*b*9.2*(.8+.4*En(r*.02+40,t*.02))}if(o>84){let f=jt(84,117,o);h=h*(1-f)-14*f}return h}var _c={ready:!1,c:[]},Ei=105,hr=25;async function Ud(r,e,t){if(!_c.ready){for(let i=0;i<ua;i++){let n=i*60,s=Math.round(fi(n+30)/2.5)*2.5,a=new Float32Array((Ei+2)*(hr+2)),o=Ei*hr,l=new Float32Array(o*3),c=new Float32Array(o*3),u=new Float32Array(o),h=new Float32Array(o);for(let f=-1;f<=hr;f++)for(let d=-1;d<=Ei;d++)a[(f+1)*(Ei+2)+d+1]=da(s+(d-52)*2.5,n+f*2.5);for(let f=0;f<hr;f++)for(let d=0;d<Ei;d++){let g=f*Ei+d,b=s+(d-52)*2.5,p=n+f*2.5,m=(x,w)=>a[(f+1+x)*(Ei+2)+d+1+w],v=m(0,0);l[g*3]=b,l[g*3+1]=v,l[g*3+2]=-f*2.5;let y=(m(0,1)-m(0,-1))/5,_=-(m(1,0)-m(-1,0))/5,M=1/Math.hypot(y,1,_);c[g*3]=-y*M,c[g*3+1]=M,c[g*3+2]=-_*M,u[g]=1-jt(5,15,Math.abs(b-fi(p)));let S=1;for(let x=3;x<95&&S>0;x*=1.38){let w=da(b+r.x*x,p-r.z*x)-(v+.3+r.y*x);w>-.06*x-.4&&(S=Math.min(S,we(.5-w/(.12*x+.8),0,1)))}h[g]=S}_c.c.push({cx:s,P:l,N:c,T:u,S:h}),i%4===3&&(t?.(i/ua),await e())}_c.ready=!0}}var Ld=new ci,cv=new Ot,Od=new Ce,lv=new N,hv=new N,kd=new ve,Vh=(r,e,t,i,n,s=0,a=0,o=n)=>(Ld.set(s,i,a,"YXZ"),Od.compose(lv.set(r,e,t),cv.setFromEuler(Ld),hv.set(n,o,n))),Fd={P0:9,P1:9,P2:9,dRockA:26,dRockB:90,dCliff:7,dQuiver:5,rockArch:1,marker:4};function uv(r){let e=new it,t={root:e,kind:"desert",im:{},trees:[],blocks:[],arches:[],soft:[]},i=Ei*hr,n=new Ct;for(let[o,l]of[["position",3],["normal",3],["trail",1],["shade",1]])n.setAttribute(o,new ot(new Float32Array(i*l),l));let s=[];for(let o=0;o<hr-1;o++)for(let l=0;l<Ei-1;l++){let c=o*Ei+l;s.push(c,c+1,c+Ei,c+1,c+Ei+1,c+Ei)}n.setIndex(s),t.ter=new st(n,X.mat.desert),t.ter.receiveShadow=t.ter.castShadow=!0,t.ter.frustumCulled=!1,e.add(t.ter);let a=(o,l,c,u,h=!0)=>{let f=new li(l,c,u);f.count=0,f.castShadow=h,f.receiveShadow=!0,f.visible=!1,e.add(f),(t.im[o]??=[]).push(f)};for(let o=0;o<3;o++)a("tP"+o,X.geo[`spire${o}_0`][0].g,X.mat.cliff,Fd["P"+o]);for(let o of["dRockA","dRockB","dCliff","dQuiver"])a(o,X.geo[o][0].g,X.mat[X.geo[o][0].m],Fd[o]);a("pebble",X.geo.dRockB[0].g,X.mat[X.geo.dRockB[0].m],80,!1);for(let o of X.geo.rockArch)a("rockArch",o.g,X.mat[o.m],1);for(let o of X.geo.marker)a("marker",o.g,X.mat[o.m],4,!1);return r.scene.add(e),t}function Bd(r,e){let t=r.pools.desert.pop()||uv(r),i=(e%ua+ua)%ua,n=ms(r.seed*7919+i*104729+3),s=e*60,a=_c.c[i];Object.assign(t,{i:e,s0:s,trees:[],blocks:[],arches:[],soft:[],biome:"desert"}),t.root.visible=!0,t.root.position.set(0,0,-s);for(let p in t.im)for(let m of t.im[p])m.count=0;let o=t.ter.geometry.attributes;o.position.array.set(a.P),o.normal.array.set(a.N),o.trail.array.set(a.T),o.shade.array.set(a.S);for(let p in o)o[p].needsUpdate=!0;let l=(p,m,v,y,_,M,S=0,x=0,w=M,P=1)=>{Vh(m,v,-(y-s),_,M,S,x,w);let C=-1;for(let D of t.im[p]){if(D.count>=D.instanceMatrix.count)return-1;C=D.count++,D.setMatrixAt(C,Od),p!=="marker"&&D.setColorAt(C,kd.setRGB(P,P,P))}return C},c=da,u=i*60,h=Mc(s+30),f=Sc(s+30),d=(p,m)=>{let v=(p%ct+ct)%ct;return m.every(y=>Math.abs(y-v)>24)};for(let p=0;p<3;p++)for(let m=-5;m<=5;m++){let v=s+(p+.15+.7*n())*20,y=fi(v)+(m+(n()-.5)*.8)*15,_=Math.abs(y-fi(v)),M=n(),S="P"+Math.floor(n()*3),x=.62+n()*.62,w=n()*$t,P=.85+n()*.3,C=x*(.8+n()*.5);if(f>.02||!d(v,Hh)||!d(v,Gh))continue;let D=h>.5?_<8?0:_<13?.1:0:_<7?.03:_<20?.13:.19;if(M>D)continue;let U=c(y,v)-.4,L=l("t"+S,y,U,v,w,x*(h>.5?.7:1),0,0,C,P);if(L<0)continue;let R=x*(h>.5?.7:1);t.trees.push({x:y,s:v,y:U,r:[2,2.35,1.75][+S[1]]*R*1.05,ty:S,k:R,ry:w,idx:L,ti:P,alive:!0,near:!1,c:t})}let g=(p,m,v)=>t.trees.every(y=>Math.hypot(y.x-p,y.s-m)>y.r+v),b=(p,m,v)=>Math.min(c(p,m),c(p+v,m),c(p-v,m),c(p,m+v),c(p,m-v));for(let p of Hh)if(p>=u&&p<u+60){let m=s+p-u,v=fi(m);l("rockArch",v,c(v,m)-.5,m,-Math.atan(Kh(m)),1.06),t.arches.push({x:v-16.2,s:m,r:3.1},{x:v+16.2,s:m,r:3.1})}if(f<.02)for(let p of[-1,1]){for(let _=0;_<(h>.5?3:1);_++){let M=s+10+_*20+n()*12;if(h<=.5&&n()<.45)continue;let S=h>.5?.75+n()*.6:.9+n()*1.1,x=h>.5?an(M,p)+4.4*S:38+n()*40,w=fi(M)+p*x;l("dCliff",w,c(fi(M)+p*(h>.5?an(M,p)-1:x-4),M)-1,M,-p*(Math.PI/2-(h>.5?0:.5))+(n()-.5)*.5,S,0,0,S*(.8+n()*.5),.9+n()*.3)}for(let _=0;_<12;_++){let M=s+n()*60,S=an(M,p),x=h>.5?S-1.6+n()*3:Math.min(9+n()*n()*60,80),w=fi(M)+p*x,P=h>.5?.35+n()*.9:.4+n()*1.5;x<14&&h<=.5&&P>.8||l("dRockA",w,b(w,M,P)-.1*P,M,n()*$t,P,(n()-.5)*.3,0,P,.8+n()*.4)}for(let _=0;_<34;_++){let M=s+n()*60,S=2.5+n()*n()*(h>.5?an(M,p):55),x=fi(M)+p*S,w=.05+n()*n()*(S<10?.16:.55);l(w<.2?"pebble":"dRockB",x,c(x,M)-.12*w,M,n()*$t,w,0,0,w,.8+n()*.5)}if(h<.5&&n()<.6){let _=s+n()*60,M=fi(_)+p*(19+n()*40);g(M,_,3)&&l("dQuiver",M,c(M,_)-.1,_,n()*$t,.9+n()*.8,0,0,void 0,.9+n()*.3)}let m=s+30,v=Math.min(an(m,p)-1.4,21),y=fi(m)+p*v;g(y,m,.6)&&l("marker",y,c(y,m),m,0,1)}if(f<.02&&d(s+34,Hh)&&d(s+34,Gh)&&n()<.26){let p=s+34,m=fi(p)+(n()-.5)*14,v=c(m,p);for(let y=-2;y<=2;y++)l("dRockA",m+y*2.9,v-.15,p+(n()-.5)*.8,n()*$t,1.25+n()*.3);t.blocks.push({x:m,s:p,ry:0,hl:7.4,r:1.15,top:v+1.35});for(let y of t.trees)Math.abs(y.s-p)<9&&Math.abs(y.x-m)<12&&r.hide(y)}for(let p in t.im)for(let m of t.im[p])m.visible=m.count>0,m.instanceMatrix.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0),m.count&&m.computeBoundingSphere();return t.lod=-1,t.dist=null,t}var yc=class{constructor(e){let t=this.g=new it;e.add(t),this.arena=new it,t.add(this.arena);let i=X.model,n=X.mat;for(let f of[1,-1]){let d=new it;d.rotation.y=f>0?0:Math.PI,d.position.x=f*20;for(let g of["stand","sailA","sailB"])d.add(i[g].clone());this.arena.add(d)}let s=this.tower=new it;for(let f of["gantry","board"])s.add(i[f].clone());this.lamps=[0,1,2,3,4].map(f=>{let d=i["lamp"+f].clone();return d.traverse(g=>{g.isMesh&&(g.material=n.lamps[f])}),s.add(d),n.lamps[f]}),this.arena.add(s);let a=this.cv=document.createElement("canvas");a.width=1408,a.height=256,this.cx=a.getContext("2d"),this.tex=new gn(a),this.tex.colorSpace=pt,this.tex.flipY=!1,this.tex.anisotropy=8,s.traverse(f=>{(f.isMesh&&f.parent.name==="board"||f.isMesh&&f.name==="board")&&(f.material=new wt({map:this.tex}),f.castShadow=!1)});let o=ms(4),l=[[.75,.68,.55],[.55,.16,.07],[.1,.22,.3],[.62,.42,.12],[.22,.2,.18],[.8,.76,.7],[.28,.1,.12],[.16,.26,.14]],c=[];for(let f of[1,-1])for(let d=0;d<10;d++)for(let g=-81;g<81;g+=1.15)o()<.8&&c.push([f*(25+3.4*d+1.2+o()*1.6),3.2+1.9*d-1,g+o()*.6,f,o()]);this.fans=X.geo.fan.map(f=>{let d=new li(f.g,f.m==="leather"?n.skin:n.crowd,c.length);return c.forEach(([g,b,p,m,v],y)=>{d.setMatrixAt(y,Vh(g,b,p,-m*Math.PI/2+(v-.5)*.8,.88+v*.26));let _=l[Math.floor(v*97)%8],M=f.m==="leather"?[.45+.4*v,.32+.3*v,.24+.22*v]:_;d.setColorAt(y,kd.setRGB(...M))}),d.castShadow=!1,d.receiveShadow=!0,d.frustumCulled=!1,this.arena.add(d),d}),this.plain=new st(new bn(9e3,9e3).rotateX(-Math.PI/2),n.desert);let u=this.plain.geometry.attributes.position.count;this.plain.geometry.setAttribute("trail",new ot(new Float32Array(u),1)),this.plain.geometry.setAttribute("shade",new ot(new Float32Array(u).fill(1),1)),this.plain.position.y=-12,this.plain.renderOrder=50,this.plain.frustumCulled=!1,t.add(this.plain);let h=X.geo.dCliff[0];this.ms=[];for(let f=0;f<46;f++){let d=f%2?1:-1,g=f%3===0;this.ms.push([d*(g?190+o()*160:420+o()*1300),f/46*ct+o()*60,-d*(Math.PI/4)+(o()-.5)*.7,(g?5:11)+o()*(g?5:16),.8+o()*.8])}this.mesa=new li(h.g,X.mat.mesa,this.ms.length),this.mesa.frustumCulled=!1,this.mesa.castShadow=!1,t.add(this.mesa),this.last=1e9}update(e,t){let i=Math.round(e/ct),n=i*ct,s=Math.abs(e-n)<1e3;this.arena.visible=s,s&&this.arena.position.set(0,3*Math.sin(1),-n);let a=Math.round(e/500)*500;this.plain.position.set(0,-12,-a),(t||Math.abs(e-this.last)>120)&&(this.last=e,this.ms.forEach((o,l)=>{let c=((o[1]-e)%ct+ct)%ct;c>ct*.72&&(c-=ct);let u=e+c;this.mesa.setMatrixAt(l,Vh(fi(u)+o[0],-14-o[3]*.3,-u,o[2],o[3],0,0,o[3]*o[4]))}),this.mesa.instanceMatrix.needsUpdate=!0)}lights(e,t){this.lamps.forEach((i,n)=>{i.emissive.setRGB(t?.1:1,t?1:.06,t?.35:.1),i.emissiveIntensity=t||n<e?1:.015})}board(e,t,i){let n=this.cx;n.fillStyle="#07090a",n.fillRect(0,0,1408,256),n.fillStyle="#f58a2b",n.fillRect(0,0,1408,58),n.fillStyle="#1b0d02",n.font='900 50px "Big Shoulders Display","Barlow Condensed",sans-serif',n.textAlign="left",n.fillText(t,24,46),n.textAlign="right",n.fillText(i,1384,46),e.slice(0,8).forEach((s,a)=>{let o=24+(a>>2)*700,l=100+a%4*47;n.textAlign="left",n.font='700 42px "Barlow Condensed",sans-serif',n.fillStyle=s.me?"#ffb65e":"#f1e8d6",n.fillText(`${a+1}  ${s.name}`,o,l),n.textAlign="right",n.fillStyle="#9fb9bd",n.fillText(s.gap,o+650,l)}),this.tex.needsUpdate=!0}};var Oi=60,fv=7,zd=2,ji=!1;var Fe=r=>ji?fi(r):38*Math.sin(r*.0021)+22*Math.sin(r*.0053+1.3)+9*Math.sin(r*.0117+.5)-22*Math.sin(1.3)-9*Math.sin(.5),bs=r=>ji?Kh(r):38*.0021*Math.cos(r*.0021)+22*.0053*Math.cos(r*.0053+1.3)+9*.0117*Math.cos(r*.0117+.5);function De(r,e){if(ji)return da(r,e);let t=Math.abs(r-Fe(e)),i=Math.max(0,t-13);return 3*Math.sin(e*.011+r*.01)+1.6*Math.sin(e*.027+2)+Math.min(11,i*.13)*(.75+.5*En(r*.02+9,e*.02))+(En(r*.07,e*.07)-.5)*(1+Math.min(2.6,i*.1))+(En(r*.31+40,e*.31)-.5)*.3}var Wn={A:{r:2.5,h:64,b:"barkA"},B:{r:1.75,h:58,b:"barkB"},C:{r:3.5,h:70,b:"barkA"}},dv=r=>r[0]==="P"?[[`spire${r[1]}_0`,"cliff"]]:[[`trunk${r}_0`,Wn[r].b],["crown"+r,"crown"],[`crown${r}_limbs`,Wn[r].b]];Wn.P0={r:2,h:25,mid:14};Wn.P1={r:2.3,h:20,mid:11};Wn.P2={r:1.7,h:29,mid:16};var Hd="ABC",Gd=new Ce,Vd=new Ot,Wd=new ci,pv=new N,mv=new N,gv=new N(0,1,0),bv=new Ce().makeScale(0,0,0),xv=new ve,di={trunk:46,brush:70,grass:230,fern:64,rock:16,stump:4,log:4,arch:1,shroom:26,ruin:1},wc=class{constructor(e,t){this.scene=e,this.r=t,this.chunks=new Map,this.pools={forest:[],desert:[]},this.kind="forest",this.rg=62,this.falling=[],this.seed=1,this.q=1,this.biome=An.dawn,this.opt={width:16,logs:.4},this.sun=new as(16777215,5),this.sun.castShadow=!0;let i=this.sun.shadow.camera;i.left=-62,i.right=62,i.top=62,i.bottom=-62,i.near=1,i.far=260,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.06,this.sun.shadow.mapSize.set(2048,2048),e.add(this.sun,this.sun.target),this.dome=new st(new Br(850,48,32),new si({side:Zt,depthWrite:!1,uniforms:{...lt,tex:{value:null},roll:{value:0},ex:{value:1}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:oa+`varying vec3 d;uniform sampler2D tex;uniform float roll,ex;void main(){vec3 n=normalize(d);vec2 uv=vec2(atan(n.z,n.x)/6.2831853+.5+roll,asin(clamp(n.y,-1.,1.))/3.14159265+.5);
        vec3 c=textureLod(tex,uv,0.).rgb;c=c*c*1.15+c*.55;c*=ex;float s=max(dot(n,uSun),0.);vec3 fc=mix(uFog,uFogS,pow(s,7.)*.85+.1*s);float f=1.-smoothstep(.03,.42,n.y);c=mix(c,fc,f*.97);c+=uFogS*(pow(s,900.)*14.+pow(s,60.)*.6);gl_FragColor=vec4(c,1.);}`})),this.dome.frustumCulled=!1,this.dome.renderOrder=60,e.add(this.dome),this.pm=new ar(t),this.envs={},this.dyn=new it,e.add(this.dyn),this.onFell=()=>{},this.onLand=()=>{}}dir(e){return new N(Math.sin(e.az)*Math.cos(e.el),Math.sin(e.el),-Math.cos(e.az)*Math.cos(e.el))}async prepare(e){let t=An[e],i=this.dir(t),n=await Ad(t.sky,Math.atan2(i.z,i.x)/$t+.5);return this.envs[e]||(this.envs[e]=this.pm.fromEquirectangular(n.eq).texture,this.r.initTexture(n.bg)),n}async setBiome(e){this.want=e;let t=await this.prepare(e);this.want===e&&(this.tr=null,this.apply(e,t))}apply(e,t){let i=An[e],n=this.dir(i);this.biome=i,this.biomeId=e,this.sunDir=n,this.scene.environment=this.envs[e],this.scene.environmentIntensity=i.env,this.dome.material.uniforms.tex.value=t.bg,this.dome.material.uniforms.roll.value=t.roll,this.dome.material.uniforms.ex.value=e==="desert"?1:e==="glow"?.035:e==="ember"?.8:e==="storm"?.42:e==="dawn"?.62:.85,lt.uSun.value.copy(n),lt.uFog.value.setRGB(...i.fog),lt.uFogS.value.setRGB(...i.fogSun),lt.uDen.value=i.dens,lt.uLow.value=i.low,lt.uWet.value=i.wet,lt.uTint.value.setRGB(...i.tint),this.sun.color.setRGB(...i.sun),this.sun.intensity=i.sunI;let s=e==="desert"?112:62;if(s!==this.rg){this.rg=s;let a=this.sun.shadow.camera;a.left=a.bottom=-s,a.right=a.top=s,a.far=e==="desert"?420:260,a.updateProjectionMatrix(),this.sun.shadow.normalBias=e==="desert"?.12:.06}}async cross(e){this.want=e;let t=await this.prepare(e);this.want===e&&(this.tr={t:0,id:e,k:t,from:this.biome,den:lt.uDen.value})}blend(e){let t=this.tr;if(!t)return;t.t+=e;let i=An[t.id],n=.0165;if(t.t<1.1){let s=jt(0,1.1,t.t),a=t.from;lt.uDen.value=mt(t.den,n,s),lt.uFog.value.setRGB(...a.fog.map((o,l)=>mt(o,i.fog[l],s))),lt.uFogS.value.setRGB(...a.fogSun.map((o,l)=>mt(o,i.fogSun[l],s)))}else{t.done||(t.done=!0,this.apply(t.id,t.k));let s=jt(1.1,3.2,t.t);lt.uDen.value=mt(n,i.dens,s),s>=1&&(this.tr=null)}}reset(e,t){this.seed=e;let i=t.desert?"desert":"forest";this.opt=t;for(let n of this.chunks.values())this.free(n);this.chunks.clear();for(let n of this.falling)this.dyn.remove(n.obj);this.falling=[],this.kind=i,ji=i==="desert",this.circuit&&(this.circuit.g.visible=ji)}free(e){e.root.visible=!1,this.pools[e.kind].push(e)}make(){let e=new it,t={root:e,kind:"forest",im:{},trees:[],blocks:[],arches:[],soft:[]},i=105,n=25,s=new Ct,a=i*n;s.setAttribute("position",new ot(new Float32Array(a*3),3)),s.setAttribute("normal",new ot(new Float32Array(a*3),3)),s.setAttribute("trail",new ot(new Float32Array(a),1));let o=[];for(let c=0;c<n-1;c++)for(let u=0;u<i-1;u++){let h=c*i+u;o.push(h,h+1,h+i,h+1,h+i+1,h+i)}s.setIndex(o),t.ter=new st(s,X.mat.terrain),t.ter.receiveShadow=!0,t.ter.frustumCulled=!1,e.add(t.ter);let l=(c,u,h,f,d=!0,g=!0)=>{let b=new li(u,h,f);return b.count=0,b.castShadow=d,b.receiveShadow=g,b.visible=!1,(h===X.mat.crown||h===X.mat.brush)&&(b.customDepthMaterial=X.mat.shadowLeaf),e.add(b),(t.im[c]??=[]).push(b),b};for(let c of Hd){let u=X.mat[Wn[c].b],h=l("t"+c,X.geo[`trunk${c}_0`][0].g,u,di.trunk),f=l("t"+c,X.geo[`trunk${c}_1`][0].g,X.mat.ghost??=new wt({colorWrite:!1,depthWrite:!1}),di.trunk,!0,!1);f.instanceMatrix=h.instanceMatrix,f.ghost=!0,l("c"+c,X.geo["crown"+c][0].g,X.mat.crown,di.trunk),l("l"+c,X.geo[`crown${c}_limbs`][0].g,u,di.trunk,!1)}for(let c of X.geo.sapling)l("sap",c.g,c.m==="foliage"?X.mat.brush:X.mat.barkB,di.brush);l("bush",X.geo.bush[0].g,X.mat.brush,di.brush),l("grass",X.geo.grass[0].g,X.mat.brush,di.grass,!1);for(let c of["fernA","fernB"])l(c,X.geo[c][0].g,X.mat[X.geo[c][0].m],di.fern,!1);for(let c of["rockA","rockB","rockC"])l(c,X.geo[c][0].g,X.mat[X.geo[c][0].m],di.rock);l("stump",X.geo.stump[0].g,X.mat[X.geo.stump[0].m],di.stump),l("log",X.geo.log[0].g,X.mat[X.geo.log[0].m],di.log),l("arch",X.geo.rootArch[0].g,X.mat.barkA,1);for(let c of X.geo.shroom)l("shroom",c.g,c.m==="glowP"?X.mat.gill??=ca(new qi({color:268316,emissive:1758463,side:Tt,vertexColors:!0}),{hot:1.5}):X.mat[c.m],di.shroom);for(let c of X.geo.ruin)l("ruin",c.g,c.m==="glowP"?X.mat.glyph:X.mat[c.m],1);return this.scene.add(e),t}put(e,t,i,n,s,a,o,l=o,c=0,u=0,h){Wd.set(c,a,u,"YXZ"),Vd.setFromEuler(Wd),Gd.compose(pv.set(i,n,-(s-e.s0)),Vd,mv.set(o,l,o));let f=-1;for(let d of e.im[t]){if(d.count>=d.instanceMatrix.count)return-1;f=d.count++,d.setMatrixAt(f,Gd),h!==void 0&&!d.ghost&&d.setColorAt(f,xv.setRGB(h*(1+.1*Math.sin(i*3)),h,h*(1-.08*Math.sin(i*5))))}return f}gen(e){if(ji)return Bd(this,e);let t=this.pools.forest.pop()||this.make(),i=ms(this.seed*7919+e*104729),n=e*Oi,s=this.biome;t.i=e,t.s0=n,t.biome=this.biomeId,t.trees=[],t.blocks=[],t.arches=[],t.soft=[],t.root.visible=!0,t.root.position.set(0,0,-n);for(let M in t.im)for(let S of t.im[M])S.count=0;let a=Math.round(Fe(n+Oi/2)/2.5)*2.5;t.cx=a;let o=t.ter.geometry.attributes.position,l=t.ter.geometry.attributes.normal,c=t.ter.geometry.attributes.trail,u=105,h=25,f=new Float32Array((u+2)*(h+2));for(let M=-1;M<=h;M++)for(let S=-1;S<=u;S++)f[(M+1)*(u+2)+S+1]=De(a+(S-52)*2.5,n+M*2.5);for(let M=0;M<h;M++)for(let S=0;S<u;S++){let x=M*u+S,w=a+(S-52)*2.5,P=n+M*2.5,C=(R,k)=>f[(M+1+R)*(u+2)+S+1+k];o.setXYZ(x,w,C(0,0),-M*2.5);let D=(C(0,1)-C(0,-1))/5,U=-(C(1,0)-C(-1,0))/5,L=1/Math.hypot(D,1,U);l.setXYZ(x,-D*L,L,-U*L),c.setX(x,1-jt(2,9.5,Math.abs(w-Fe(P))))}o.needsUpdate=l.needsUpdate=c.needsUpdate=!0;let d=this.opt.width,g=this.opt.thin??1,b=n<160||n>this.opt.safe-90&&n<this.opt.safe+130,p=14.5,m=this.opt.clear||0;for(let M=0;M<4;M++)for(let S=-8;S<=8;S++){let x=n+(M+.15+.7*i())*Oi/4,w=Fe(x)+(S+(i()-.5)*.85)*p,P=Math.abs(w-Fe(x)),C=i(),D=kh(i,"AABBBC"),U=.72+i()*.5,L=i()*$t,R=.75+i()*.45,k=P<d*.62?b?0:.085*g:P<d?b?0:.24*g:s.density;if(P<9&&b)continue;let G=this.opt.gate;if(G&&x>G-120&&x<G+60&&P<(Math.abs(x-G)<14?21:13)||C>k)continue;let B=P<d&&D==="C"?"B":D,Z=De(w,x)-.3,W=this.put(t,"t"+B,w,Z,x,L,U,U*(.9+i()*.25),0,0,R);W<0||(this.put(t,"c"+B,w,Z,x,L,U,U,0,0,.8+i()*.4),this.put(t,"l"+B,w,Z,x,L,U,U,0,0,R),t.trees.push({x:w,s:x,y:Z,r:Wn[B].r*U*1.12,ty:B,k:U,ry:L,idx:W,ti:R,alive:!0,near:!1,c:t}))}let v=(M,S,x)=>{for(let w=0;w<M;w++){let P=n+i()*Oi,C=i()<.5?-1:1,D=S[0]+(S[1]-S[0])*i()**1.5,U=Fe(P)+C*D;x(U,De(U,P),P,D)}},y=this.q>1?1:this.q>0?.8:.45;v(di.grass*y|0,[2.5,40],(M,S,x,w)=>this.put(t,"grass",M,S-.04,x,i()*$t,.7+i()*.9+(w<9?0:.4),void 0,0,0,.6+i()*.6)),v(di.fern*2*y|0,[5,44],(M,S,x,w)=>this.put(t,i()<.5?"fernA":"fernB",M,S-.05,x,i()*$t,.9+i()*1.1,void 0,(i()-.5)*.2,0,.65+i()*.5)),v(di.brush*y|0,[8,60],(M,S,x)=>this.put(t,"bush",M,S-.1,x,i()*$t,.8+i()*1.3,void 0,0,0,.55+i()*.6)),v(26*y|0,[7,62],(M,S,x)=>{let w=.7+i()*1;this.put(t,"sap",M,S,x,i()*$t,w,void 0,0,0,.6+i()*.5),Math.abs(M-Fe(x))<24&&t.soft.push({x:M,s:x,k:w})}),v(20,[5,46],(M,S,x,w)=>{let P=(w<11?.45:.9)+i()*(w<11?.35:1.7);this.put(t,kh(i,["rockA","rockB","rockC"]),M,Math.min(S,De(M+P,x),De(M-P,x),De(M,x+P),De(M,x-P))-.12*P,x,i()*$t,P,void 0,0,0,.7+i()*.4)}),v(3,[8,40],(M,S,x)=>this.put(t,"stump",M,S-.1,x,i()*$t,.8+i()*.9,void 0,0,0,.8+i()*.3));let _=this.opt.gate&&Math.abs(n+30-this.opt.gate)<100;if(e===7||!b&&!_&&i()<this.opt.logs*.75){let M=n+(e===7?20:12+i()*36),S=Fe(M)+(e===7?0:(i()-.5)*16),x=(i()-.5)*.5,w=.95+i()*.2;this.put(t,"log",S,De(S,M)-.05,M,x,w,w,0,0,1),t.blocks.push({x:S,s:M,ry:x,hl:8.1*w,r:.75*w,top:De(S,M)+1.42*w})}if(!b&&!_&&e%3===0&&i()<.34){let M=n+30,S=Fe(M)+(i()-.5)*6,x=(i()-.5)*.4,w=1.02+i()*.15;this.put(t,"arch",S,De(S,M)-.8,M,x,w,w,0,0,.9),t.arches.push({x:S-11*w,s:M,r:1.6*w},{x:S+11*w,s:M,r:1.6*w})}else if(!b&&!_&&i()<s.ruin){let M=n+26,S=Fe(M)+(i()-.5)*5;this.put(t,"ruin",S,De(S,M)-.6,M,(i()-.5)*.3,1.12),t.arches.push({x:S-8.4,s:M,r:1.5},{x:S+8.4,s:M,r:1.5})}s.shroom&&v(22,[8,52],(M,S,x,w)=>{let P=(.35+i()*1)*(w<14?.6:1);this.put(t,"shroom",M,S,x,i()*$t,P,P*(.8+i()*.5),(i()-.5)*.2,(i()-.5)*.2)});for(let M of t.arches.concat(t.blocks.map(S=>({x:S.x,s:S.s,r:4}))))for(let S of t.trees)Math.abs(S.s-M.s)<9&&Math.abs(S.x-t.arches.reduce((x,w)=>w===M?M.x:x,M.x))<M.r+S.r+3&&this.hide(S);for(let M in t.im)for(let S of t.im[M])S.visible=S.count>0,S.instanceMatrix.needsUpdate=!0,S.instanceColor&&(S.instanceColor.needsUpdate=!0),S.count&&S.computeBoundingSphere();return t.lod=-1,t.dist=null,t}hide(e){e.alive=!1;for(let t of["t","c","l"])for(let i of e.c.im[t+e.ty]||[])i.setMatrixAt(e.idx,bv),i.instanceMatrix.needsUpdate=!0}update(e,t,i){let n=Math.floor(e/Oi),s=ji?13:fv;this.blend(t),ji&&this.circuit&&!this.headless&&this.circuit.update(e,i);for(let[o,l]of this.chunks)(o<n-zd||o>n+s+1)&&(this.free(l),this.chunks.delete(o));let a=0;for(let o=Math.max(-2,n-zd);o<=n+s;o++)if(!this.chunks.has(o)){if(a&&!i&&o>n+3)break;this.chunks.set(o,this.gen(o)),a++}if(!this.headless&&ji)for(let[o,l]of this.chunks){let c=o-n;if(c===l.dist)continue;l.dist=c;for(let h in l.im)for(let f of l.im[h])f.renderOrder=Math.max(0,c)*2;l.ter.renderOrder=Math.max(0,c)*2+1,l.ter.castShadow=c<4;let u=c<=(this.q>1?3:2)&&c>=-1?0:1;if(u!==l.lod){l.lod=u;for(let h=0;h<3;h++)l.im["tP"+h][0].geometry=X.geo[`spire${h}_${u}`][0].g}for(let h in l.im)for(let f of l.im[h])f.castShadow=h!=="pebble"&&h!=="marker"&&c<4;l.im.pebble[0].visible=c<2&&c>=-1&&l.im.pebble[0].count>0,l.im.dRockB[0].visible=c<5&&l.im.dRockB[0].count>0}else if(!this.headless)for(let[o,l]of this.chunks){let c=o-n,u=c<=(this.q>1?2:1)&&c>=-1?0:c<=3?1:2;if(c!==l.dist){l.dist=c;for(let h in l.im)for(let f of l.im[h])f.renderOrder=Math.max(0,c)*2+(h[0]==="c"||h==="grass"||h==="bush"?1:0);l.ter.renderOrder=Math.max(0,c)*2+1}if(u!==l.lod){l.lod=u;for(let f of Hd){let d=l.im["t"+f];d[0].castShadow=u>0,d[1].visible=u===0&&d[1].count>0,l.im["t"+f][0].geometry=X.geo[`trunk${f}_${u?1:0}`][0].g,l.im["l"+f][0].visible=(u<1||u<2&&this.q>1)&&l.im["l"+f][0].count>0}let h=u<1||u===1&&c<3&&c>0&&this.q>0;for(let f of["fernA","fernB"])l.im[f][0].visible=h&&l.im[f][0].count>0;l.im.grass[0].visible=u<2&&l.im.grass[0].count>0}}for(let o=this.falling.length-1;o>=0;o--){let l=this.falling[o];if(l.s<e-170){this.dyn.remove(l.obj),this.falling.splice(o,1);continue}l.down||(l.w+=(1.05*Math.sin(l.a+.03)+.1)*t*l.g,l.a+=l.w*t,l.a>=l.end&&(l.a=l.end,l.w>.35?(l.w*=-.16,l.hit||(l.hit=!0,this.onLand(l))):l.down=!0),l.obj.quaternion.setFromAxisAngle(l.ax,l.a).multiply(l.q0))}}fell(e,t,i,n=1){if(!e.alive)return null;this.hide(e);let s=Math.hypot(t,i)||1;t/=s,i/=s;let a=Wn[e.ty],o=new it;for(let[f,d]of dv(e.ty)){let g=X.mat[d],b=new st(X.geo[f][0].g,g);b.castShadow=b.receiveShadow=!0,g===X.mat.crown&&(b.customDepthMaterial=X.mat.shadowLeaf),b.frustumCulled=!1,o.add(b)}o.scale.setScalar(e.k),o.position.set(e.x,e.y,-e.s);let l={t:e,x:e.x,s:e.s,y:e.y,r:a.r*e.k*.9,len:a.h*e.k,dx:t,ds:i,a:.02,w:.16*n,g:2.4*n,ax:new N(-i,0,-t).normalize(),q0:new Ot().setFromAxisAngle(gv,e.ry),obj:o,end:0};l.ax.set(0,1,0).cross(new N(t,0,-i)).normalize();let c=e.k*(a.mid||26),u=e.x+t*c,h=e.s+i*c;if(l.end=Math.PI/2-Math.atan2(De(u,h)+l.r*.55-e.y,c)*1,l.end=we(l.end,1.2,1.75),this.dyn.add(o),this.falling.length>13){let f=this.falling.shift();this.dyn.remove(f.obj)}return this.falling.push(l),this.onFell(l),l}fallHit(e,t,i,n,s){let a=i-e.y,o=e.dx*Math.sin(e.a),l=e.ds*Math.sin(e.a),c=Math.cos(e.a),u=t-e.x,h=n-e.s,f=u*o+h*l+a*c;if(f<0||f>e.len*.9)return 0;let d=e.r*(1-.62*f/e.len)*.86,g=Math.hypot(u-o*f,h-l*f,a-c*f);return d+s-g}near(e,t,i=1){let n=Math.floor(e/Oi);for(let s=n-i;s<=n+i;s++){let a=this.chunks.get(s);a&&t(a)}}light(e,t,i){let n=this.sunDir,s=this._r??=new N,a=this._u??=new N,o=this._t??=new N,l=this.rg,c=l*2/this.sun.shadow.mapSize.x;s.set(0,1,0).cross(n).normalize(),a.copy(n).cross(s),o.set(e,t,-(i+(ji?78:36)));let u=Math.round(o.dot(s)/c)*c,h=Math.round(o.dot(a)/c)*c,f=o.dot(n);o.set(0,0,0).addScaledVector(s,u).addScaledVector(a,h).addScaledVector(n,f),this.sun.target.position.copy(o),this.sun.position.copy(o).addScaledVector(n,ji?230:130)}};var Tc=3200,Ec=class{constructor(e){this.scene=e;let t=new Xr;t.setAttribute("position",new ot(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),t.setIndex([0,1,2,0,2,3]),this.a=new wi(new Float32Array(Tc*4),4),this.b=new wi(new Float32Array(Tc*4),4),this.c=new wi(new Float32Array(Tc*4),4),this.a.usage=this.b.usage=this.c.usage=Hl,t.setAttribute("ia",this.a),t.setAttribute("ib",this.b),t.setAttribute("ic",this.c),t.instanceCount=0,this.g=t,this.mat=new si({transparent:!0,depthWrite:!1,blending:bo,blendSrc:xo,blendDst:Kr,uniforms:{...lt,uAmb:{value:new ve(1,1,1)}},vertexShader:`attribute vec4 ia,ib,ic;varying vec2 q;varying vec4 vC;varying vec3 vP;varying vec3 vWP;
      void main(){q=position.xy;vC=ib;vP=ic.xyz;vec4 mv=viewMatrix*vec4(ia.xyz,1.);float c=cos(ic.w),s=sin(ic.w);vec2 p=position.xy;
       if(ic.x>2.5&&ic.x<3.5){vec2 d=vec2(cos(ic.w),sin(ic.w));p=d*p.x*ic.y+vec2(-d.y,d.x)*p.y;}else p=mat2(c,s,-s,c)*p;if(ic.x>1.5&&ic.x<2.5)p.y*=.25+.75*abs(sin(ic.y*9.+ic.w*3.));
       float nf=smoothstep(1.5,9.,-mv.z);if(ic.x<2.5||ic.x>3.5)vC.a*=mix(nf,1.,step(ia.w,.35));mv.xy+=p*ia.w;vWP=ia.xyz;gl_Position=projectionMatrix*mv;}`,fragmentShader:oa+`uniform float uT;uniform vec3 uAmb;varying vec2 q;varying vec4 vC;varying vec3 vP;varying vec3 vWP;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
      float fb(vec2 p){return n(p)*.5+n(p*2.1+3.)*.27+n(p*4.3+7.)*.15+n(p*8.7)*.08;}
      void main(){float r=length(q);if(r>1.)discard;vec4 o;float a=vC.a,age=vP.z;
       if(vP.x<.5){float g=pow(1.-r,2.2);o=vec4(vC.rgb*g*a,0.);}
       else if(vP.x<1.5){float d=fb(q*1.6+vP.y*17.)+.25-r*.78;float k=smoothstep(.12,.55,d)*a;vec3 nn=normalize(vec3(q*.9+vec2(fb(q*3.+vP.y)-.5)*1.6,1.-r*.7));float l=.55+.55*max(0.,dot(nn,normalize(vec3(.3,.8,.4))));vec3 c=vC.rgb*l*uAmb;c=tFog(c,vWP);o=vec4(c*k,k);}
       else if(vP.x<2.5){float k=step(abs(q.y)*1.6,(1.-q.x*q.x)*.8);if(k<.5)discard;vec3 c=tFog(vC.rgb*uAmb*(.7+.5*q.y),vWP);o=vec4(c*a,a);}
       else if(vP.x<3.5){float g=(1.-abs(q.y))*(1.-abs(q.x));o=vec4(vC.rgb*g*a*2.,0.);}
       else if(vP.x<4.5){float d=fb(q*2.1+vec2(vP.y*13.,vP.y*7.-uT*.6))*1.25+.30-r*.95-age*.62;float k=smoothstep(.05,.32,d);float t=clamp(d*1.9+.25-age*.55,0.,1.);vec3 c=mix(vec3(.10,.012,.002),mix(vec3(1.7,.30,.03),vec3(3.6,1.55,.42),smoothstep(.45,.95,t)),smoothstep(.10,.6,t));c=tFog(c*vC.rgb,vWP);o=vec4(c*k*a,k*a*.85);}
       else{float w=smoothstep(.55,.95,r)*smoothstep(1.,.95,r);o=vec4(vC.rgb*w*a,w*a*.2);}
       gl_FragColor=o;}`}),this.mesh=new st(t,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=10,e.add(this.mesh),this.p=[],this.lights=[0,1,2].map(()=>({position:new N,color:new ve,distance:60,intensity:0,userData:{t:0,d:1,i:0}})),this.li=0;let i=new Xs(.055,.055,1,6,1);i.rotateX(Math.PI/2),this.boltP=this.bolt(i,new ve(1.2,9,10)),this.boltE=this.bolt(new Xs(.09,.09,1,6,1).rotateX(Math.PI/2),new ve(16,1,2.4))}bolt(e,t){let i=new li(e,new wt({color:t,toneMapped:!1}),90);return i.material.fog=!1,i.frustumCulled=!1,i.count=0,this.scene.add(i),i}add(e,t,i,n,s,a,o,l,c,u,h,f,d=1,g={}){this.p.length>=Tc&&this.p.shift(),this.p.push({t:e,x:t,y:i,z:n,vx:s,vy:a,vz:o,s0:l,s1:g.s1??l,life:c,age:0,r:u,g:h,b:f,a:d,rot:g.rot??Math.random()*6.28,vr:g.vr??(Math.random()-.5)*2,gr:g.gr??0,dr:g.dr??0,seed:Math.random(),len:g.len??6,fl:g.fl??0})}flash(e,t,i,n,s,a,o,l=.35,c=60){let u=this.lights[this.li=(this.li+1)%3];u.position.set(e,t,i),u.color.setRGB(n,s,a),u.distance=c,u.userData={t:0,d:l,i:o}}explode(e,t,i,n=8,s=0,a=!1){let o=n/8,l=Math.random;this.flash(e,t+1,i,1,.55,.2,420*o,.45+.2*o,n*6),this.add(0,e,t,i,0,0,s,n*1.25,.12,4,2,.7,1);for(let c=0;c<14+8*o;c++){let u=l()*6.28,h=l(),f=n*(.5+l()*1.3);this.add(4,e+Math.cos(u)*n*.12,t+l()*n*.15,i+Math.sin(u)*n*.12,Math.cos(u)*f*.7,f*h*.8+2,Math.sin(u)*f*.7+s*.5,n*(.22+l()*.2),.55+l()*.55,1,1,1,1,{s1:n*(.5+l()*.35),dr:2.6})}for(let c=0;c<9+5*o;c++){let u=l()*6.28;this.add(1,e,t+1,i,Math.cos(u)*n*.55,2+l()*n*.5,Math.sin(u)*n*.55+s*.3,n*.35,1.6+l()*1.6,.1,.09,.085,.75,{s1:n*(.9+l()*.6),dr:1.4})}for(let c=0;c<26*o;c++){let u=l()*6.28,h=l()*1.2,f=n*(1.5+l()*4);this.add(3,e,t,i,Math.cos(u)*f,f*h,Math.sin(u)*f+s,.05+l()*.05,.4+l()*.7,14,6,1.6,1,{gr:22,dr:.8,len:9})}if(a)for(let c=0;c<30;c++){let u=c/30*6.28;this.add(1,e+Math.cos(u)*3,t-.5,i+Math.sin(u)*3,Math.cos(u)*n*2.1,1+l()*2,Math.sin(u)*n*2.1+s*.3,2,1.8+l(),.3,.26,.21,.5,{s1:7,dr:2.2})}}splinter(e,t,i,n,s=0){let a=Math.random;for(let o=0;o<n;o++)this.add(2,e,t,i,(a()-.5)*14,a()*9,(a()-.5)*14+s,.05+a()*.13,.7+a()*.8,.26,.16,.09,1,{gr:16,dr:.6,vr:14*(a()-.5)});for(let o=0;o<n*.3;o++)this.add(1,e,t,i,(a()-.5)*5,a()*3,(a()-.5)*5+s,.4,.8+a()*.6,.24,.19,.14,.5,{s1:2.2,dr:2})}leaves(e,t,i,n,s=5,a=0,o=[.13,.2,.05]){let l=Math.random;for(let c=0;c<n;c++)this.add(2,e+(l()-.5)*s,t+(l()-.5)*s,i+(l()-.5)*s,(l()-.5)*s*2,l()*s,(l()-.5)*s*2+a,.06+l()*.09,1.4+l()*2.2,o[0]*(.7+l()*.8),o[1]*(.7+l()*.6),o[2],1,{gr:3.2,dr:1.6,vr:9*(l()-.5)})}dust(e,t,i,n,s,a=0){let o=Math.random;for(let l=0;l<n;l++){let c=o()*6.28;this.add(1,e+(o()-.5)*s,t+.3,i+(o()-.5)*s,Math.cos(c)*s*.9,1+o()*3,Math.sin(c)*s*.9+a,1.2,1.4+o()*1.4,.34,.29,.22,.45,{s1:4+o()*3,dr:2})}}sparks(e,t,i,n,s=0,a=[14,7,2]){let o=Math.random;for(let l=0;l<n;l++)this.add(3,e,t,i,(o()-.5)*22,(o()-.2)*14,(o()-.5)*22+s,.03+o()*.03,.25+o()*.4,...a,1,{gr:18,len:8})}update(e,t){let i=this.p,n=this.a.array,s=this.b.array,a=this.c.array,o=0,l=0,c=t.matrixWorldInverse.elements;for(let u=0;u<i.length;u++){let h=i[u];if(h.age+=e,h.age>=h.life)continue;i[l++]=h;let f=Math.exp(-h.dr*e);if(h.vx*=f,h.vy=h.vy*f-h.gr*e,h.vz*=f,h.x+=h.vx*e,h.y+=h.vy*e,h.z+=h.vz*e,h.rot+=h.vr*e,h.z>t.position.z+190||h.z<t.position.z-420)continue;let d=h.age/h.life,g=o*4,b=h.a;if(h.t===0||h.t===3||h.t===5?b*=1-d:h.t===1?b*=Math.min(1,d*8)*(1-d):h.t===4?b*=1-d*d*d:b*=Math.min(1,(1-d)*4),h.fl&&(b*=.6+.4*Math.sin(h.age*h.fl+h.seed*9)),n[g]=h.x,n[g+1]=h.y,n[g+2]=h.z,n[g+3]=mt(h.s0,h.s1,1-(1-d)*(1-d)),s[g]=h.r,s[g+1]=h.g,s[g+2]=h.b,s[g+3]=b,a[g]=h.t,h.t===3){let p=h.vz-(t.userData.vz||0)*(h.gr>17?0:1)*0,m=c[0]*h.vx+c[4]*h.vy+c[8]*p,v=c[1]*h.vx+c[5]*h.vy+c[9]*p;a[g+1]=h.len,a[g+3]=Math.atan2(v,m)}else a[g+1]=h.t===2?h.age:h.seed,a[g+3]=h.rot;a[g+2]=d,o++}i.length=l,this.g.instanceCount=o;for(let u of[this.a,this.b,this.c])u.clearUpdateRanges(),u.addUpdateRange(0,o*4),u.needsUpdate=!0;this.lights.forEach((u,h)=>{let f=u.userData;f.t+=e,u.intensity=f.t<f.d?f.i*(1-f.t/f.d)**2:0;let d=u.intensity*.018;lt.uLP.value[h].set(u.position.x,u.position.y,u.position.z,u.distance),lt.uLC.value[h].set(u.color.r*d,u.color.g*d,u.color.b*d)})}};var vv="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",Ac=class{constructor(e){this.r=e,this.cam=new Mn(-1,1,1,-1,0,1),this.q=new st(new bn(2,2)),this.q.frustumCulled=!1,this.sc=new ns,this.sc.add(this.q);let t=(i,n)=>new si({vertexShader:vv,fragmentShader:i,uniforms:n,depthTest:!1,depthWrite:!1,toneMapped:!1});this.down=t("varying vec2 v;uniform sampler2D t;uniform vec2 px;uniform float th;void main(){vec3 s=vec3(0.);float W=0.;for(int i=0;i<4;i++){vec2 o=vec2(i==0||i==2?-1.:1.,i<2?-1.:1.);vec3 c=min(texture2D(t,v+o*px).rgb,vec3(60.));if(th>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(th,th*2.6,l);}float w=1./(1.+max(c.r,max(c.g,c.b))*(th>0.?.35:0.));s+=c*w;W+=w;}gl_FragColor=vec4(s/W,1.);}",{t:{value:null},px:{value:new Re},th:{value:0}}),this.up=t("varying vec2 v;uniform sampler2D t,b;uniform vec2 px;uniform float k;void main(){vec3 s=texture2D(t,v).rgb*4.;s+=(texture2D(t,v+vec2(px.x,0.)).rgb+texture2D(t,v-vec2(px.x,0.)).rgb+texture2D(t,v+vec2(0.,px.y)).rgb+texture2D(t,v-vec2(0.,px.y)).rgb)*2.;s+=texture2D(t,v+px).rgb+texture2D(t,v-px).rgb+texture2D(t,v+vec2(px.x,-px.y)).rgb+texture2D(t,v+vec2(-px.x,px.y)).rgb;gl_FragColor=vec4(texture2D(b,v).rgb+s/16.*k,1.);}",{t:{value:null},b:{value:null},px:{value:new Re},k:{value:.8}}),this.ray=t(`varying vec2 v;uniform sampler2D t,dp;uniform vec2 sun;uniform float on;uniform vec3 tint;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      void main(){vec3 c=vec3(0.);if(on>0.){vec2 d=(sun-v)*.92/28.;vec2 p=v+d*h(gl_FragCoord.xy);float w=1.;for(int i=0;i<28;i++){float z=texture2D(dp,p).r;vec3 q=min(texture2D(t,p).rgb,vec3(5.));float far=smoothstep(.9985,.99995,z);c+=q*far*w;w*=.955;p+=d;}c*=on/28.*tint;}gl_FragColor=vec4(c,1.);}`,{t:{value:null},dp:{value:null},sun:{value:new Re},on:{value:0},tint:{value:new ve}}),this.ao=t(`varying vec2 v;uniform sampler2D dp;uniform mat4 pi;uniform vec2 px;uniform float asp;float h(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
      vec3 P(vec2 u){vec4 p=pi*vec4(u*2.-1.,texture2D(dp,u).r*2.-1.,1.);return p.xyz/p.w;}
      void main(){vec3 p=P(v);if(-p.z>120.){gl_FragColor=vec4(1.);return;}vec3 n=normalize(cross(dFdx(p),dFdy(p)));float o=0.,a=h(gl_FragCoord.xy)*6.283,R=mix(.16,1.5,smoothstep(1.5,8.,-p.z));
       for(int i=0;i<10;i++){float r=(float(i)+.5)/10.;float an=a+float(i)*2.39996;vec2 u=v+vec2(cos(an),sin(an)*asp)*r*min(.16,R*.55/-p.z);vec3 d=P(u)-p;float l=length(d);o+=max(0.,dot(n,d/max(l,1e-4))-.12)*smoothstep(R*1.6,R*.3,l);}
       gl_FragColor=vec4(vec3(1.-clamp(o/10.*2.1,0.,.85)),1.);}`,{dp:{value:null},pi:{value:new Ce},px:{value:new Re},asp:{value:1}}),this.fin=t(`uniform vec2 dof;uniform float haze;varying vec2 v;uniform sampler2D t,dp,bl,ry,ao,rear;uniform mat4 ivp,pvp;uniform float mb,time,dmg,flow,exposure,ca,sat,cut,aoOn,shp,rainA,boost;uniform vec2 px;uniform vec3 lift;uniform vec4 pip;uniform vec3 camP;
      float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      vec3 aces(vec3 x){x=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*x;vec3 a=x*(x+.0245786)-.000090537,b=x*(.983729*x+.4329510)+.238081;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.);}
      void main(){vec2 uv=v;
       if(rainA>0.){vec2 g=vec2(v.x*22./px.y*px.x*0.+v.x*26.,v.y*15.);vec2 id=floor(g);float r=h(id+floor(time*1.4+h(id)*7.));vec2 c=fract(g)-.5-vec2(h(id*3.1),h(id*1.7))*.5+.25;float d=length(c);if(r>.93)uv+=c*smoothstep(.17,.02,d)*.10*rainA;}
       if(haze>0.){float z0=texture2D(dp,uv).r;float k=smoothstep(.9997,.99997,z0)*haze*.5;uv.x+=k*.0011*sin(uv.y*420.+time*9.+sin(uv.x*60.+time*3.)*2.);uv.y+=k*.0009*sin(uv.x*230.+time*7.3+uv.y*310.);}
       float z=texture2D(dp,uv).r;vec4 w=ivp*vec4(uv*2.-1.,z*2.-1.,1.);w/=w.w;vec4 q=pvp*w;vec2 vel=(uv-(q.xy/q.w*.5+.5))*mb;float D=length(w.xyz-camP);float near=smoothstep(3.2,5.,D);vel*=near;float L=length(vel);if(L>.045)vel*=.045/L;
       vec3 c=texture2D(t,uv).rgb;
       if(shp>0.){vec3 s=texture2D(t,uv+vec2(px.x,0.)).rgb+texture2D(t,uv-vec2(px.x,0.)).rgb+texture2D(t,uv+vec2(0.,px.y)).rgb+texture2D(t,uv-vec2(0.,px.y)).rgb;vec3 e=c*4.-s;c=max(vec3(0.),c+clamp(e*shp,-c*.35,c*.35));}
       if(L>.0006){float j=fract(52.9829189*fract(dot(gl_FragCoord.xy+vec2(fract(time)*61.,fract(time*1.7)*47.),vec2(.06711056,.00583715))))-.5,W=1.;for(int i=0;i<11;i++){float k=(float(i)+j)/10.-.5;vec2 p=uv+vel*k;float zz=texture2D(dp,p).r;float ok=step(.965,zz);c+=min(texture2D(t,p).rgb,vec3(30.))*ok;W+=ok;}c/=W;}
       if(dof.y>0.){float cc=clamp(abs(D-dof.x)/max(D,.1)*1.5-.05,0.,1.)*dof.y*.013;if(cc>.0004){float an=6.283*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),W=1.;vec3 q=c;for(int i=0;i<30;i++){float r=sqrt((float(i)+.5)/30.);an+=2.39996;vec2 p=uv+vec2(cos(an),sin(an)*px.y/px.x)*r*cc;vec4 pw=ivp*vec4(p*2.-1.,texture2D(dp,p).r*2.-1.,1.);float d=length(pw.xyz/pw.w-camP),ok=d<D-.25?clamp(abs(d-dof.x)/max(d,.1)*3.,0.,1.):1.;q+=min(texture2D(t,p).rgb,vec3(40.))*ok;W+=ok;}c=q/W;}}
       if(aoOn>0.){float a=0.;for(int i=0;i<4;i++)a+=texture2D(ao,uv+px*vec2(i==0||i==2?-1.6:1.6,i<2?-1.6:1.6)).r;c*=mix(1.,a*.25,aoOn*(1.-smoothstep(30.,110.,D)));}
       vec2 cc=uv-.5;float r2=dot(cc,cc);
       if(ca>.012){vec2 o=cc*r2*ca;vec3 m=texture2D(t,uv).rgb;c.r=max(0.,c.r+(texture2D(t,uv+o).r-m.r)*.6*near);c.b=max(0.,c.b+(texture2D(t,uv-o).b-m.b)*.6*near);}
       c+=texture2D(bl,uv).rgb*.085+texture2D(ry,uv).rgb;c*=exposure*(1.-r2*.75);
       c=aces(c*1.35);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat);c*=mix(vec3(1.),lift,1.-l);c=mix(c,c*c*(3.-2.*c),.16);
       if(flow>0.){float l2=dot(c,vec3(.3,.6,.1));c=mix(c,mix(vec3(l2),c,.45)*vec3(.80,1.02,1.12),flow);c+=vec3(.02,.10,.12)*flow*smoothstep(.12,.5,r2);}
       c=mix(c,vec3(.55,.02,.02),clamp(dmg,0.,1.)*smoothstep(.10,.52,r2)*.85);
       if(pip.z>0.){vec2 p=(v-pip.xy)/pip.zw;if(all(greaterThan(p,vec2(0.)))&&all(lessThan(p,vec2(1.)))){vec3 m=texture2D(rear,vec2(1.-p.x,p.y)).rgb;m=aces(m*exposure*1.35);c=mix(c,m,cut);}}
       c=pow(max(c,0.),vec3(1./2.2));c+=(h(gl_FragCoord.xy*.7+fract(time)*91.)-.5)*.022;gl_FragColor=vec4(c,1.);}`,{t:{value:null},dp:{value:null},bl:{value:null},ry:{value:null},ao:{value:null},rear:{value:null},ivp:{value:new Ce},pvp:{value:new Ce},mb:{value:0},time:{value:0},dmg:{value:0},flow:{value:0},exposure:{value:1},ca:{value:.06},sat:{value:1},cut:{value:0},aoOn:{value:0},shp:{value:.1},rainA:{value:0},boost:{value:0},dof:{value:new Re},haze:{value:0},px:{value:new Re},lift:{value:new N(1,1,1)},pip:{value:new Ze},camP:{value:new N}}),this.sr=t(`varying vec2 v;uniform sampler2D t;uniform vec2 res;uniform float k;
      void main(){vec2 sp=v*res,t1=floor(sp-.5)+.5,f=sp-t1,w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w12=w1+w2,p0=(t1-1.)/res,p3=(t1+2.)/res,p1=(t1+w2/w12)/res;
       vec3 a=texture2D(t,vec2(p1.x,p0.y)).rgb,b=texture2D(t,vec2(p0.x,p1.y)).rgb,c=texture2D(t,p1).rgb,d=texture2D(t,vec2(p3.x,p1.y)).rgb,e=texture2D(t,vec2(p1.x,p3.y)).rgb;float A=w12.x*w0.y,B=w0.x*w12.y,C=w12.x*w12.y,D=w3.x*w12.y,E=w12.x*w3.y;
       vec3 r=(a*A+b*B+c*C+d*D+e*E)/(A+B+C+D+E);vec2 q=1./res;vec3 n=texture2D(t,v+vec2(0.,q.y)).rgb,s=texture2D(t,v-vec2(0.,q.y)).rgb,l=texture2D(t,v-vec2(q.x,0.)).rgb,g=texture2D(t,v+vec2(q.x,0.)).rgb;
       vec3 mn=min(min(min(n,s),min(l,g)),c),mx=max(max(max(n,s),max(l,g)),c);r+=(r*4.-n-s-l-g)*k;gl_FragColor=vec4(clamp(r,mn,mx),1.);}`,{t:{value:null},res:{value:new Re},k:{value:.22}}),this.pv=new Ce,this.has=!1,this.msaa=4,this.aoOn=!0,this.rear=new Rt(640,300,{type:ui,samples:0}),this.rear.texture.wrapS=mi}mats(){return[this.down,this.up,this.ray,this.ao,this.fin,this.sr]}size(e,t){if(this.w===e&&this.h===t&&this.ms===this.msaa)return;this.w=e,this.h=t,this.ms=this.msaa;for(let a of["main","rt","aot","ldr"])this[a]?.dispose();this.mips?.forEach(a=>a.dispose());let i={type:ui,depthBuffer:!1};this.main=new Rt(e,t,{type:ui,samples:this.msaa}),this.main.depthTexture=new Wi(e,t,Ti),this.mips=[];let n=e,s=t;for(let a=0;a<6;a++)n=Math.max(2,n>>1),s=Math.max(2,s>>1),this.mips.push(new Rt(n,s,i)),this["u"+a]?.dispose(),this["u"+a]=new Rt(n,s,i);this.rt=new Rt(e>>2,t>>2,i),this.aot=new Rt(e>>1,t>>1,{depthBuffer:!1}),this.ldr=new Rt(e,t,{depthBuffer:!1}),this.has=!1}pass(e,t){this.q.material=e,this.r.setRenderTarget(t),this.r.render(this.sc,this.cam)}render(e,t,i){let n=this.r;n.setRenderTarget(this.main),n.render(e,t);let s=this.main.texture,a=this.main.depthTexture,o=s,l=this.w,c=this.h;this.mips.forEach((p,m)=>{let v=this.down.uniforms;v.t.value=o,v.px.value.set(1/l,1/c),v.th.value=m?0:2.2,this.pass(this.down,p),o=p.texture,l=p.width,c=p.height});let u=this.mips[5].texture;for(let p=4;p>=0;p--){let m=this.up.uniforms;m.t.value=u,m.b.value=this.mips[p].texture,m.px.value.set(1/this.mips[p+1].width,1/this.mips[p+1].height),m.k.value=.95,this.pass(this.up,this["u"+p]),u=this["u"+p].texture}let h=lt.uSun.value.clone().multiplyScalar(500).add(t.position).project(t),f=t.getWorldDirection(new N).dot(lt.uSun.value),d=this.ray.uniforms;if(d.t.value=s,d.dp.value=a,d.sun.value.set(h.x*.5+.5,h.y*.5+.5),d.on.value=f>0?Math.min(1,f*1.6)*(i.rays??.5):0,d.tint.value.copy(lt.uFogS.value).multiplyScalar(.75),this.pass(this.ray,this.rt),this.aoOn){let p=this.ao.uniforms;p.dp.value=a,p.pi.value.copy(t.projectionMatrixInverse),p.asp.value=t.aspect,this.pass(this.ao,this.aot)}let g=this.fin.uniforms;g.t.value=s,g.dp.value=a,g.bl.value=u,g.ry.value=this.rt.texture,g.ao.value=this.aot.texture,g.aoOn.value=this.aoOn?.9:0,g.rear.value=this.rear.texture,g.px.value.set(1/this.w,1/this.h),g.camP.value.copy(t.position);let b=new Ce().multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);g.ivp.value.copy(b).invert(),g.pvp.value.copy(this.has?this.pv:b),this.pv.copy(b),this.has=!0;for(let p in i)g[p]&&(g[p].value?.set&&Array.isArray(i[p])?g[p].value.set(...i[p]):g[p].value=i[p]);this.outW>this.w*1.03?(this.pass(this.fin,this.ldr),this.sr.uniforms.t.value=this.ldr.texture,this.sr.uniforms.res.value.set(this.w,this.h),this.pass(this.sr,null)):this.pass(this.fin,null)}};var pa=3,_v=[{name:"Ossa Vane",b:"A",a:[.02,.16,.3],c:[.72,.7,.62],pace:107},{name:"Brill",b:"B",a:[.55,.4,.05],c:[.1,.1,.11],pace:105},{name:"Tekka Moor",b:"A",a:[.1,.24,.12],c:[.66,.4,.1],pace:103},{name:"Juno Sand",b:"B",a:[.45,.05,.16],c:[.7,.66,.58],pace:101},{name:"Pike",b:"A",a:[.03,.03,.04],c:[.55,.1,.04],pace:99},{name:"Old Halloran",b:"B",a:[.26,.3,.32],c:[.5,.16,.05],pace:97},{name:"Scarrow",b:"A",a:[.3,.1,.34],c:[.6,.58,.52],pace:95}],fr={hp:110,r:1.9,score:500,amber:30,fire:3.4,dmg:7,skill:.985,mass:1.5},yv={lap2:["Two! TWO laps left! No, wait. One down, two to go! GO!"],lap3:["LAST LAP! Everything! Give it EVERYTHING!"],pass:["Ha! Eat sand!","Next one! Next one!","YES! Keep going!"],lost:["No no no! Behind! They got past!","Hey! HEY! Take that place back!"],wreck:["My paint! MY PAINT!","I just FIXED that!"],kill:["Boom! Beautiful!","Out of the way!"],canyon:["Canyon! Middle! Stay in the MIDDLE!"],lead:["First! You are FIRST! Do not look back!"]},Mv=r=>(r%ct+ct)%ct,qd={rivalSet(){return this._riv??=_v.map(r=>{let e=X.model["rival"+r.b].clone(),t=X.paint(r.a),i=X.paint(r.c,.2);return e.traverse(n=>{n.isMesh&&(n.material===X.mat.paintA?n.material=t:n.material===X.mat.paintB&&(n.material=i))}),e.visible=!1,this.scene.add(e),{...r,obj:e}})},raceStart(){let r=this.p,e=n=>[ct-20-13*(n>>1),n%2?6.5:-6.5],t=e(7);r.s=t[0],r.x=Fe(r.s)+t[1],r.y=De(r.x,r.s)+.92,r.v=0,r.flow=40,this.amberS=ct+260,this.crateS=ct+520,Object.assign(this,{lap:1,lapT:0,laps:[],pos:8,pos0:8,wrecks:0,downs:0,grace:7,fins:[],bearT:0,grid:0,bestLap:0,raceT:0,canyonSaid:0});let i=(this.D.auto?1.01:this.D.assist?1.085:1.17)*(1+.72*(this.st.top/100.8-1)+.35*(this.st.boost/1.34-1));this.rivalSet().forEach((n,s)=>{let[a,o]=e(s);n.obj.visible=!0,this.foes.push({k:"rival",keep:!0,name:n.name,d:fr,hp:fr.hp*(this.D.hp||1),mx:fr.hp*(this.D.hp||1),r:fr.r,x:Fe(a)+o,s:a,y:De(Fe(a)+o,a)+.95,vx:0,vy:0,vs:0,pace:n.pace*i,dx:o,t:this.R()*6,ft:9+this.R()*6,st:0,stag:0,stun:0,seed:this.R(),obj:n.obj,roll:0,wreck:0,safe:0,i:s})}),this.world.circuit?.lights(0),this.headless||this.drawBoard()},drawBoard(){if(!this.world.circuit)return;let r=this.order(),e=r[0];this.world.circuit.board(r.map((t,i)=>({name:t.n,me:t.me,gap:i?`+${((e.s-t.s)/Math.max(60,t.v)).toFixed(1)}`:"Leader"})),"DUNE CUP",`LAP ${this.lap} / ${pa}`)},moko(r,e){if(this.headless||!e&&this.bearT>this.t)return;this.bearT=this.t+7;let t=yv[r];this.ev("bear",{t:t[Math.floor(Math.random()*t.length)]})},hold(r){let e=this.p;e.v=0,e.vx=0,e.y=De(e.x,e.s)+.92+.05*Math.sin(this.t*2.3);for(let t of this.foes)t.y=De(t.x,t.s)+.95+.06*Math.sin(this.t*2+t.i*1.7);if(this.state==="grid"){let t=this.grid;this.grid+=r;let i=Math.floor(this.grid/.72);i!==Math.floor(t/.72)&&i>=1&&i<=5&&(this.world.circuit?.lights(i),this.snd.play("lamp"),this.ev("count",{n:i})),this.grid>4.35&&(this.state="play",this.world.circuit?.lights(5,!0),this.snd.play("go"),this.ev("count",{n:0}),(this.input.thr||this.input.boost)&&(e.v=26,e.boost=1))}},rival(r,e){let t=this.p,i=this.R,n=this.state==="play";if(r.wreck>0){r.wreck-=e,r.wreck<=0&&(r.wreck=0,r.hp=r.mx,r.vs=48,r.vx=0,r.x=Fe(r.s),r.y=De(r.x,r.s)+2,r.safe=2.5,r.obj.visible=!0);return}r.t+=e,r.stag=Math.max(0,r.stag-e),r.stun=Math.max(0,r.stun-e),r.slamT=Math.max(0,(r.slamT||0)-e),r.safe=Math.max(0,r.safe-e);let s=r.s-t.s,a=Mc(r.s),o=r.pace*(1+.022*Math.sin(r.t*.31+r.seed*9))*(s>0?1-we((s-60)/900,0,.13):1+we((-s-20)/420,0,.16))*(1-.05*a);r.stag>0&&(o*=.4),r.vs=Qe(r.vs,o,r.stag>0?3:1.12,e),(r.lt=(r.lt||0)-e)<=0&&(r.lt=1.5+i()*3,r.dx=(i()-.5)*mt(26,13,a));let l=Math.min(an(r.s,-1),an(r.s,1))-3,c=Fe(r.s+13)+we(r.dx,-l,l);if((r.pt=(r.pt||0)-e)<=0){r.pt=.06;let f=Math.max(40,r.vs*1),d=[];for(let m=0;m<3;m++)this.world.near(r.s+m*Oi,v=>{for(let y of v.trees)y.alive&&y.s>r.s-1&&y.s<r.s+f&&Math.abs(y.x-r.x)<26&&d.push(y);for(let y of v.arches)y.s>r.s&&y.s<r.s+f&&d.push(y)},0);let g=m=>{let v=0;for(let y of d){let _=(y.s-r.s)/Math.max(30,r.vs),M=r.x+we(m-r.x,-_*30,_*30),S=Math.abs(M-y.x)-y.r-1.7;S<1&&(v+=(S<0?50:10*(1-S))*(1.3-_))}return v},b=c,p=g(c);if(p>.5)for(let m=-8;m<=8;m++){let v=r.x+m*2.2;if(Math.abs(v-Fe(r.s+13))>l)continue;let y=g(v)+Math.abs(v-c)*.1;y<p&&(p=y,b=v)}r.ax=b,r.av=b!==c}r.av&&(c=r.ax);for(let f of this.foes)f!==r&&f.hp>0&&Math.abs(f.s-r.s)<8&&Math.abs(f.x-r.x)<4&&(c+=(r.x>f.x?1:-1)*4);let u=bs(r.s)*r.vs;r.stun||(r.vx=Qe(r.vx,u+we((c-r.x)*(r.av?5:1.9),-32,32),r.av?9:4.5,e)),r.x+=r.vx*e,r.s+=r.vs*e;for(let f of[-1,1]){let d=an(r.s,f)-1.4;(r.x-Fe(r.s))*f>d&&(a>.3||Sc(r.s)>.3)&&(r.x=Fe(r.s)+f*d,r.vx=u-f*6,r.slamT>0?(r.slamT=0,this.dmgFoe(r,62,"slam")):(r.vs*=1-.8*e,!this.headless&&Math.abs(s)<140&&this.fx.sparks(r.x+f,r.y,-r.s,3,-r.vs*.6)))}let h=Math.max(De(r.x,r.s),De(r.x,r.s+r.vs*.1)*.7+De(r.x,r.s)*.3)+.95;if(r.y>h+.5||r.fly?(r.fly=!0,r.vy-=30*e,r.y+=r.vy*e,r.y<=h&&(r.y=h,r.fly=!1,r.vy=0)):(r.vy=(h-r.y)/Math.max(e,.001)*.35,r.y=Qe(r.y,h,22,e),r.vy=we(r.vy,-10,9)),!(r.hp<=0)){if(r.safe||this.world.near(r.s,f=>{if(r.hp>0){for(let d of f.trees)if(d.alive&&Math.hypot(d.x-r.x,d.s-r.s)<d.r*.9+.9){let g=r.slamT>0?"slam":r.stag>0?"bomb":"self";g==="self"?(r.x+=(r.x>d.x?1:-1)*(d.r+1.4-Math.abs(r.x-d.x)),r.vs*=.72,r.hp-=8,r.hp<=0&&(r.hp=.1,this.dmgFoe(r,1,g))):this.dmgFoe(r,1e4,g);break}}},0),r.hp>0)for(let f of this.world.falling)f.own&&!r["f"+f.t.idx]&&Math.abs(f.s-r.s)<45&&this.world.fallHit(f,r.x,r.y,r.s,1.4)>0&&(r["f"+f.t.idx]=1,this.dmgFoe(r,1e4,"timber"));if(!(r.hp<=0||!n||t.wreck>0)){if(Math.abs(s)<5.2&&Math.abs(r.y-t.y)<2.2){let f=r.x-t.x,d=3;if(Math.abs(f)<d){let g=Math.sign(f)||1,b=(t.vx-r.vx)*g;r.x=t.x+g*d,r.vx+=g*(7+Math.max(0,b)*.7),t.vx-=g*(4+Math.max(0,-b)*.4),r.stun=.4,b>4&&(r.slamT=1.6),this.shake=Math.max(this.shake,.45),this.snd.play("scrape",g*.7,.7),r.slamC>this.t||(r.slamC=this.t+.6,b>4?(this.pts(80,"SHUNT","lo"),this.slams++,this.dmgFoe(r,16+this.st.dmg,"slam")):this.hurt(4,"bump")),this.headless||this.fx.sparks(t.x+g*1.4,t.y+.4,-t.s,16,-t.v*.7)}}if(!this.headless&&r.pg!==void 0&&Math.sign(r.pg)!==Math.sign(s)&&Math.abs(r.x-t.x)<16&&this.snd.play("pass",we((r.x-t.x)/10,-1,1),1-Math.abs(r.x-t.x)/20),r.pg=s,this.raceT>this.grace&&(r.ft-=e)<0&&Math.abs(s)<85&&Math.abs(s)>9&&!r.stag&&a<.95){r.ft=fr.fire*(.8+i()*1.2)*this.D.gap*1.5;for(let f=0;f<2;f++){let g=r.x+(f-.5)*.8,b=Math.abs(s)/115,p=t.x+t.vx*b*.7+(i()-.5)*3.6;this.bolts.push({x:g,y:r.y+.2,s:r.s,vx:(p-g)/b,vy:(t.y+.6-r.y)/b,vs:t.v-Math.sign(s)*115,life:1.4,own:0,dmg:fr.dmg*(s<0?.7:1)})}this.snd.play("efire",we((r.x-t.x)/20,-1,1),.8)}}}},wreckFoe(r){r.wreck=3.3,r.obj.visible=!1,this.downs++,this.moko("kill")},walls(r){let e=this.p,t=Fe(e.s),i=Math.sign(e.x-t)||1,n=(e.x-t)*i,s=Mc(e.s)>.3||Sc(e.s)>.3,a=an(e.s,i)-1.2;if(s&&n>a){let o=Math.max(0,(e.vx-bs(e.s)*e.v)*i);this.camOff.x+=e.x-(t+i*a),e.x=t+i*a,e.vx=bs(e.s)*e.v-i*(5+o*.45),e.v*=1-r*1.4,o>7&&e.inv<=0?(e.v*=1-Math.min(.22,o*.007),e.inv=.45,this.hurt(3+o*.42,"wall"),this.shake=Math.max(this.shake,.4+o*.015),this.snd.play("scrape",i*.7)):this.shake=Math.max(this.shake,.18),this.headless||(this.fx.sparks(e.x+i*1.2,e.y+.3,-e.s-1,5,-e.v*.7),Math.random()<.4&&this.fx.dust(e.x+i*1.6,e.y,-e.s,1,1.5,-e.v*.3))}else!s&&n>40&&(e.v*=1-r*.35*(n-40)/10,e.vx-=i*(n-40)*5*r)},wreckMe(){let r=this.p;r.wreck=2.2,r.hull=0,r.flowOn=!1,this.wrecks++,this.snd.play("bigboom"),this.headless||this.fx.explode(r.x,r.y+.6,-r.s-2,10,-r.v*.4,!0),this.shake=1.4,this.mult=1,this.craft.visible=!1,this.camP.set(r.x,r.y+3.4,-r.s+9),this.say("WRECKED","bad"),this.moko("wreck",1)},respawn(){let r=this.p;r.wreck=0,r.hull=this.st.hull,r.sh=this.st.shield,r.x=Fe(r.s),r.y=De(r.x,r.s)+2.4,r.v=58,r.vx=0,r.vy=0,r.inv=2.4,r.over=0,r.heat=0,r.bomb=Math.max(r.bomb,1),this.craft.visible=!0,this.world.near(r.s+40,e=>{for(let t of e.trees)t.alive&&t.s>r.s-6&&t.s<r.s+70&&Math.abs(t.x-Fe(t.s))<7&&this.world.hide(t)})},order(){let r=this.p,e=this.foes.map(t=>({n:t.name,s:t.s,v:t.vs,e:t}));return e.push({n:this.me||"You",s:r.s,v:r.v,me:!0}),e.sort((t,i)=>i.s-t.s)},raceStep(r){let e=this.p;if(this.state!=="play")return;this.raceT+=r,this.lapT+=r;for(let s of this.foes)s.s>=ct*(pa+1)&&!s.fin&&(s.fin=this.raceT,this.fins.push(s.name));let t=1;for(let s of this.foes)s.s>e.s&&t++;t!==this.pos?(this.posT=(this.posT||0)+r)>.35&&(this.raceT>5&&(t<this.pos?(this.say(`${Sv[t]} PLACE`,"hi"),this.moko(t===1?"lead":"pass"),this.addFlow(8),this.pts(150)):this.moko("lost")),this.pos=t,this.posT=0):this.posT=0;let i=Math.floor(e.s/ct);if(i>this.lap&&(this.laps.push(this.lapT),this.bestLap=Math.min(this.bestLap||1e9,this.lapT),i<=pa&&(this.say(`LAP ${this.lap}   ${Rd(this.lapT)}`,"hi"),this.moko("lap"+i,1)),this.lap=i,this.lapT=0,this.snd.play("crate"),e.boost=1,i>pa)){this.pos=t,this.lap=pa,this.placed=t,this.state="won",this.endT=0,e.flowOn=!1,this.snd.play(t<=3?"win":"lose"),this.ev("end",{win:t<=3});return}let n=Mv(e.s);!this.canyonSaid&&n>860&&n<900&&(this.canyonSaid=1,this.moko("canyon")),!this.headless&&this.world.circuit&&(this.bdT=(this.bdT||0)-r)<=0&&(this.bdT=.5,this.drawBoard())}},Sv=["","FIRST","SECOND","THIRD","FOURTH","FIFTH","SIXTH","SEVENTH","EIGHTH"];var ga=()=>new N,Qt=ga(),ki=ga(),ma=ga(),Jh=new ci(0,0,0,"YXZ"),Rc=new Ot,Cc=new Ce,wv=new N(0,1,0),Tv=new N(0,0,-1),ba=class{constructor(e,t,i,n,s){Object.assign(this,{scene:e,world:t,fx:i,snd:n,cam:s}),this.ev=()=>{},this.state="menu",this.t=0,this.shake=0,this.foes=[],this.bolts=[],this.bombs=[],this.mines=[],this.picks=[],this.siph=[],this.saws=[],this.pools={},this.rigs={},this.useCraft("kestrel"),this.gate=X.model.gate.clone(),this.gate.visible=!1,this.gate.scale.setScalar(1.25),e.add(this.gate),this.view="cockpit",this.camP=ga(),this.camOff=ga(),this.camK=0,this.look=0,this.fov=80,this.input={steer:0,thr:0,brake:0,boost:0,hop:0,fire:0,gren:0,bomb:0,flow:0,ax:0,ay:0,mouse:!1,back:0},this.prev={},t.onFell=a=>{if(this.headless)return;let o=we((a.x-this.p.x)/30,-1,1),l=Math.abs(a.s-this.p.s),c=we(1.2-l/170,0,1);c>.05&&this.snd.play("crack",o,c),this.fx.splinter(a.x,a.y+1.5,-a.s,16),this.fx.dust(a.x,a.y,-a.s,4,4)},t.onLand=a=>{if(this.headless)return;let o=Math.abs(a.s-this.p.s);this.snd.play("timber",we((a.x-this.p.x)/30,-1,1),we(1.25-o/150,0,1)),this.shake=Math.max(this.shake,we(.8-o/110,0,.8));for(let l=1;l<6;l++){let c=a.len*l/6,u=a.x+a.dx*c,h=a.s+a.ds*c;this.fx.dust(u,De(u,h),-h,3,6),l>2&&!this.race&&this.fx.leaves(u,De(u,h)+3,-h,10,7)}}}useCraft(e){if(this.craftId===e)return;let t=this.rigs[e]??=(()=>{let i=new it,n=X.model[e],s={craft:i,m:n};for(let a in n)i.add(n[a]);this.scene.add(i),n.gloves.parent.remove(n.gloves),s.yoke=n.yoke,n.yoke.add(n.gloves),n.gloves.position.set(0,0,0),s.yokeQ=n.yoke.quaternion.clone(),n.dashScreen.traverse(a=>{a.isMesh&&(s.dash=a)});for(let a of["mirrorL","mirrorR"])n[a].traverse(o=>{o.isMesh&&(s[a]=o)});return this.onRig?.(s),s})();this.craft&&(this.craft.visible=!1),Object.assign(this,t),this.craft.visible=!0,this.craftId=e}start(e,t,i={}){let n=this.M=e,s=this.st=Pd(t),a=i.cp,o=this.race=n.type==="race";o&&(s.top*=1.26,s.cruise*=1.26,s.boostT*=1.15),this.useCraft(o?"racer":"kestrel"),this.craft.visible=!0,this.upg=t,this.D=Bh[this.diff]||Bh.pilot,this.seed=i.seed??(n.id==="endless"?Date.now()%99991:o?77:n.id.charCodeAt(1)*31),this.R=ms(this.seed+5);for(let l of[this.foes,this.mines,this.picks,this.siph,this.saws,this.bombs])for(let c of l)this.drop(c);if(this.foes=[],this.bolts=[],this.bombs=[],this.mines=[],this.picks=[],this.siph=[],this.saws=[],this.fx.p.length=0,this.boss&&(this.boss.obj.visible=!1,this.boss=null),this.world.reset(this.seed,{width:n.width,logs:n.logs,gate:n.len<1e8?n.len:0,thin:n.thin??1,desert:o,safe:a?a.s:-1e9}),this.p={x:Fe(0),y:De(Fe(0),0)+.9,s:0,vx:0,vy:0,v:i.menu?40:46,roll:0,yaw:0,pitch:0,hull:s.hull,sh:s.shield,shT:0,heat:0,over:0,fireT:0,side:1,gren:s.gren,bomb:s.bomb,flow:35,flowOn:!1,boost:1,boostOn:!1,inv:0,air:!1,hops:0,saved:!1,grenT:0,bombT:0,wreck:0},Object.assign(this,{t:0,score:0,mult:1,multT:0,kills:0,threads:0,amber:0,minesHit:0,minGap:999,siphK:0,siphM:0,slams:0,timbers:0,state:i.menu?"attract":"play",wave:0,radioI:0,amberS:200,crateS:760,fallS:300,ts:1,endT:0,shake:0,dmgF:0,lock:null,thief:null,rearT:0,streak:0,maxMult:1,fireF:n.type==="fire"?-120:null,endWave:500,endN:0,obst:0,preN:void 0,bioN:void 0,as:0,asT:0,cp:null,cpS:1300,tipI:i.tips?0:99,tip:null,shots:0,drops:0,lobs:0,flows:0}),this.camOff.set(0,0,0),this.gate.visible=!1,n.len<1e8){this.gate.visible=!0;let l=n.len;this.gate.position.set(Fe(l),De(Fe(l),l)+1.5,-l),this.gate.rotation.y=-Math.atan(bs(l))}if(n.type==="chase"&&(this.thief=this.spawn("thief",{ds:170,dx:0,at:175})),n.type==="siphon")for(let l=0;l<9;l++)this.siph.push({s:640+l*760,i:l,hp:62+24*t.cannon,mx:62+24*t.cannon,made:!1});n.type==="boss"&&this.mkBoss(),o&&this.raceStart(),a&&this.restore(a),this.world.update(this.p.s,0,!0),this.place(1/60,!0)}snap(){let e=this.p,t={s:e.s,gren:e.gren,bomb:e.bomb,siph:this.siph.map(i=>[i.hp,i.miss?1:0]),thief:this.thief?.hp,cores:this.boss?.cores.map(i=>i.hp),act:this.boss?.act};for(let i of["t","score","kills","threads","timbers","slams","minesHit","wave","radioI","siphK","siphM","minGap","maxMult"])t[i]=this[i];return t}restore(e){let t=this.p,i=this.st;for(let n of["t","score","kills","threads","timbers","slams","minesHit","wave","radioI","siphK","siphM","minGap","maxMult"])this[n]=e[n];this.cp=e,this.cpS=e.s+1300,this.tipI=99,t.s=e.s,t.x=Fe(e.s),t.y=De(t.x,t.s)+.9,t.v=60,t.gren=Math.max(e.gren,Math.min(3,i.gren)),t.bomb=Math.max(e.bomb,Math.min(2,i.bomb)),this.amberS=e.s+150,this.crateS=e.s+260,this.fallS=e.s+260,this.fireF!==null&&(this.fireF=e.s-130),this.thief&&(this.thief.hp=e.thief,this.thief.s=e.s+150,this.thief.x=Fe(this.thief.s)),this.siph.forEach((n,s)=>{n.hp=e.siph[s][0],n.miss=e.siph[s][1],(n.s<e.s-10||n.hp<=0)&&(n.made=!0,n.obj=null)}),this.boss&&(this.boss.s=e.s+200,this.boss.x=Fe(this.boss.s),this.boss.act=e.act,this.boss.cores.forEach((n,s)=>{n.hp=e.cores[s],this.boss.obj.core[s].visible=n.hp>0}))}get(e){let i=(this.pools[e]??=[]).pop();return i||(i=X.model[e].clone(),this.scene.add(i)),i.visible=!0,i.rotation.set(0,0,0),i.scale.setScalar(1),i.userData.n=e,i}drop(e){if(e.keep){e.obj.visible=!1;return}e.obj&&(e.obj.visible=!1,(this.pools[e.obj.userData.n]??=[]).push(e.obj),e.obj=null)}say(e,t){this.ev("call",{t:e,cls:t})}pts(e,t,i){let n=Math.round(e*this.mult);this.score+=n,t&&this.say(`${t}  +${n}`,i)}bumpMult(e){this.mult=Math.min(8,this.mult+e),this.multT=5.5,this.maxMult=Math.max(this.maxMult,this.mult)}addFlow(e){this.p.flow=Math.min(100,this.p.flow+e*this.st.flowG)}update(e){if(this.state==="menu"||this.state==="paused")return;let t=this.p,i=this.input;if(this.state==="park"){this.t+=e,this.ts=1,t.v=0,t.vx=0,this.place(e);return}if(this.state==="intro"||this.state==="grid"){this.t+=e,this.ts=1,this.dtR=e,this.hold(e),this.world.update(t.s,e),this.place(e),this.prev={...i};return}let n=this.state==="dead"?.25:this.state==="won"?.45:t.flowOn?.36:this.tip&&this.tip.slow&&this.tip.rt<3.4?.3:1;this.ts=Qe(this.ts,n,8,e);let s=e*this.ts;this.dtR=e,this.t+=s,this.state==="attract"||this.auto?this.bot(s):this.pilot?.(s);let a=Math.max(1,Math.ceil(s/.0085));for(let o=0;o<a;o++)this.step(s/a,e/a);this.world.update(t.s,s),this.mission(s),this.race&&this.raceStep(s),this.place(e),this.prev={...i},this.state!=="play"&&this.state!=="attract"&&(this.endT+=e)}step(e,t){let i=this.p,n=this.input,s=this.st;if(i.wreck>0){i.wreck-=e,i.v=Qe(i.v,0,2.2,e),i.s+=i.v*e,i.x=Qe(i.x,Fe(i.s),3,e),i.y=Qe(i.y,De(i.x,i.s)+.9,6,e),i.vx=0,i.wreck<=0&&this.respawn(),this.foeStep(e),this.boltStep(e),this.bombStep(e),this.objStep(e);return}let a=this.state==="play"||this.state==="attract",o=a?n:{steer:0,thr:0,brake:1,boost:0,hop:0};o.boost&&i.boost>.02&&(i.boostOn||i.boost>.18)?(i.boostOn||this.snd.play("boost"),i.boostOn=!0,i.boost=Math.max(0,i.boost-e/s.boostT)):(i.boostOn=!1,i.boost=Math.min(1,i.boost+e*.115));let l=o.brake?36:o.thr?s.top:s.cruise;this.state==="attract"&&(l=52),this.state==="dead"&&(l=0),this.state==="won"&&(l=70),i.boostOn&&(l=s.top*s.boost),i.v=Qe(i.v,l,i.v<l?i.boostOn?2.6:1.15:o.brake?2.2:.7,e);let c=this.state==="play"&&i.flowOn?mt(e,t,.62):e,u=(25+i.v*.2)*s.turn;a&&this.state==="play"&&this.assist(e),i.vx=Qe(i.vx,o.steer*u+(this.state==="play"?this.as:0),o.steer&&Math.sign(o.steer)!==Math.sign(i.vx)?8.5*s.turn:5.6*s.turn,c);let h=Fe(i.s),f=i.x-h;this.race?a&&this.walls(e):Math.abs(f)>46&&(i.vx-=Math.sign(f)*(Math.abs(f)-46)*9*e),i.x+=i.vx*c,i.s+=i.v*e;let d=De(i.x,i.s),g=De(i.x+i.vx*.12,i.s+i.v*.12),b=Math.max(d,g*.6+d*.4)+.92;if(o.hop&&!this.hopH&&(!i.air||this.upg.gyro>=5&&i.hops<2)&&(i.vy=s.hop,i.air=!0,i.hops++,this.snd.play("hop"),!this.headless))for(let p=0;p<8;p++)this.fx.add(1,i.x+(Math.random()-.5)*2,d+.3,-i.s,(Math.random()-.5)*9,1,-i.v*.6+(Math.random()-.5)*9,.6,.8,.4,.36,.3,.35,{s1:2.6,dr:2});if(this.hopH=o.hop,i.air)i.vy-=(o.hop&&i.vy<0?17:27)*c,i.y+=i.vy*c,i.y<=b&&i.vy<0&&(i.air=!1,i.hops=0,i.vy*=.25,this.shake=Math.max(this.shake,.12));else{i.vy+=((b-i.y)*120-i.vy*17)*e;let p=i.vy;i.y+=i.vy*e,i.y<d+.45&&(i.y=d+.45,i.vy=Math.max(i.vy,0)),this.race&&i.y>b+.3&&i.v>60&&(i.air=!0,i.vy=we(p+3.5,5,12))}i.inv=Math.max(0,i.inv-e),i.shT=Math.max(0,i.shT-e),!i.shT&&i.hull>0&&(i.sh=Math.min(s.shield,i.sh+s.regen*e)),a&&(this.collide(e),this.weapons(e)),i.flowOn&&(i.flow-=t*100/s.flowT,i.flow<=0&&(i.flow=0,i.flowOn=!1,this.snd.play("flowout"))),(this.multT-=e)<=0&&this.mult>1&&(this.mult=Math.max(1,this.mult-e*2.5)),this.foeStep(e),this.boltStep(e),this.bombStep(e),this.objStep(e)}assist(e){let t=this.auto?0:this.D.assist,i=this.p;if(!t){this.as=0;return}if((this.asT-=e)<=0){this.asT=.025;let n=.8,s=this.input.steer,a=0,o=0,l=(c,u,h)=>{let f=u-i.s;if(f<.5)return;let d=f/i.v;if(d>n)return;let g=i.x+i.vx*d*.85,b=g-c,p=Math.abs(b)-h-1.25;if(p>0)return;let m=(1-d/n)*Math.min(1,.35-p*.5);if(m<=o)return;o=m,a=(s&&Math.abs(b)<(h+1.25)*.7?Math.sign(s):Math.sign(b)||(i.x>Fe(u)?-1:1))*we((.5-p)/Math.max(d,.12),4,26)};for(let c=0;c<2;c++)this.world.near(i.s+c*Oi,u=>{for(let h of u.trees)h.alive&&l(h.x,h.s,h.r);for(let h of u.arches)l(h.x,h.s,h.r)},0);for(let c of this.mines)l(c.x,c.s,1);this.asG=a*t}this.as=Qe(this.as,this.asG||0,16,e)}collide(e){let t=this.p,i=this.world,n=this.state==="attract";i.near(t.s,s=>{for(let a of s.trees){if(!a.alive)continue;let o=t.s-a.s;if(Math.abs(o)<a.r+1.3){let l=t.x-a.x,c=Math.hypot(l,o),u=a.r+.95;c<u&&!n&&(a.near=!0,this.strike(a,l,o,c,u))}if(!a.near&&o>0&&(a.near=!0,o<14)){let l=Math.abs(t.x-a.x)-a.r-.95;l<2.1?this.thread(a,l):l<6&&!this.headless&&this.snd.play("whoosh",we((a.x-t.x)/8,-1,1),.8*(1-l/7))}}for(let a of s.blocks){if(a.hit||n)continue;let o=t.x-a.x,l=t.s-a.s,c=Math.cos(a.ry),u=Math.sin(a.ry),h=o*c+l*u,f=-o*u+l*c;Math.abs(h)<a.hl&&Math.abs(f)<a.r+.9&&(t.y+.12<a.top?(a.hit=!0,t.v*=.62,t.vy=11,t.air=!0,this.hurt(15,"log"),this.snd.play("scrape"),this.shake=1,this.headless||this.fx.splinter(t.x,t.y+.3,-t.s-2,26,-t.v*.5)):a.over||(a.over=!0,t.y<a.top+2.4&&(this.pts(60,"CLEARED","lo"),this.addFlow(5),this.bumpMult(.25))))}for(let a of s.arches){let o=t.s-a.s;if(Math.abs(o)<a.r+1.3&&!n){let l=t.x-a.x,c=Math.hypot(l,o);c<a.r+.95&&this.strike(a,l,o,c,a.r+.95)}}if(!this.headless)for(let a of s.soft)!a.hit&&Math.abs(t.s-a.s)<1.5&&Math.abs(t.x-a.x)<1.6*a.k&&(a.hit=!0,this.fx.leaves(a.x,t.y+1,-t.s-1.5,14,2,-t.v*.75),this.snd.play("whoosh",we((a.x-t.x)/2,-1,1),.5))});for(let s of i.falling){if(s.pHit||Math.abs(s.s-t.s)>70)continue;i.fallHit(s,t.x,t.y+.7,t.s,.75)>0&&!n?(s.pHit=!0,this.hurt(20,"tree"),t.v*=.5,t.vy=s.a>1?10:-2,t.air=!0,this.shake=1,this.snd.play("scrape"),this.headless||this.fx.splinter(t.x,t.y+1,-t.s-2,30,-t.v*.5)):!s.over&&s.a>.55&&t.s>s.s+s.ds/Math.hypot(s.dx,s.ds)*Math.abs(t.x-s.x)*0+3&&Math.abs(t.x-s.x)<s.len*.8&&t.s-s.s<12&&Math.sign(t.x-s.x)===Math.sign(s.dx)&&(s.over=!0,!s.down&&s.a<1.45&&(this.pts(250,"UNDER THE FALL","hi"),this.addFlow(14),this.bumpMult(.5)))}}strike(e,t,i,n,s){let a=this.p,o=we(Math.abs(i)/Math.max(n,.01),0,1)*(1-jt(.35,1,Math.abs(t)/s)),l=Math.sign(t)||1,c=e.x+l*Math.sqrt(Math.max(0,s*s-i*i))+l*.08;if(this.camOff.x+=a.x-c,a.x=c,a.inv>0){a.vx=l*Math.max(8,Math.abs(a.vx)*.5);return}a.vx=l*(13+24*o);let u=(this.race?.8:1)*(8+38*o)*this.st.soft*we(a.v/72,.5,1.35);a.v*=1-.58*o-.08,a.inv=.85,this.hurt(u,"tree"),this.shake=Math.min(1.3,.45+o),this.snd.play("scrape",-l*.6),this.mult=1,this.streak=0,this.headless||(this.fx.sparks(a.x-l*1.2,a.y+.5,-a.s-1.4,24,-a.v*.7),this.fx.splinter(a.x-l*1.2,a.y+.8,-a.s-1.6,20+30*o,-a.v*.5)),this.ev("hit",{head:o})}thread(e,t){this.threads++,this.streak++;let i=t<.7;this.addFlow(i?9:5.5),this.bumpMult(i?.4:.22),this.pts(i?120:60,i?"RAZOR THREAD":"THREAD",i?"hi":"lo"),this.snd.play("thread",we((e.x-this.p.x)/4,-1,1))}hurt(e,t){let i=this.p;if(!(this.state!=="play"||this.god||i.wreck>0)){if(e*=this.D.dmg*(this.M.type==="endless"?Math.min(1,.45+i.s/16e3):this.M.ramp??1),i.shT=3,this.dmgF=Math.min(1,this.dmgF+.25+e/60),i.sh>0){let n=Math.min(i.sh,e);i.sh-=n,e-=n,this.snd.play("shield"),i.sh<=0&&(this.say("SHIELD DOWN","bad"),this.upg.shield>=5&&this.blast(i.x,i.y,i.s,20,60,{own:1,safe:1}))}if(i.hull-=e,this.lastHurt=t,(this.dlog??=[]).push([t,Math.round(e),Math.round(i.s)]),i.hull<=0){if(this.race){this.wreckMe();return}if(this.upg.hull>=5&&!i.saved){i.saved=!0,i.hull=30,i.inv=1.5,this.say("LAST STAND","hi");return}i.hull=0,this.die()}}}die(){this.state="dead",this.endT=0,this.p.flowOn=!1;let e=this.p;this.snd.play("bigboom"),this.snd.play("lose"),this.headless||this.fx.explode(e.x,e.y+.6,-e.s-4,11,-e.v*.4,!0),this.shake=1.5,this.ev("end",{win:!1})}win(){this.state==="play"&&(this.state="won",this.endT=0,this.p.flowOn=!1,this.snd.play("win"),this.ev("end",{win:!0}))}aimRay(e,t){let i=this.input,n=this.cam;e.copy(n.position),t.set(i.ax,i.ay,.5).unproject(n).sub(e).normalize()}weapons(e){let t=this.p,i=this.input,n=this.st,s=this.prev;t.heat=Math.max(0,t.heat-e*(t.over?.62:.36)),t.over&&t.heat<=.02&&(t.over=0),this.aimRay(Qt,ki);let a=null,o=i.mouse?this.D.aim:.3,l=(c,u,h,f,d,g=0)=>{ma.set(u,h,-f).sub(Qt);let b=ma.length();if(b>250||f<t.s+4)return;let p=ma.angleTo(ki)-d/b-(i.mouse?g*this.D.assist:0);p<o&&(o=p,a={o:c,x:u,y:h,s:f,L:b})};for(let c of this.foes)c.hp>0&&l(c,c.x,c.y+.1,c.s,c.r);for(let c of this.mines)l(c,c.x,c.y,c.s,.7);for(let c of this.siph)c.made&&c.hp>0&&l(c,c.x,c.y+8*c.k,c.s,2,.13);this.boss&&this.boss.targets((c,u,h,f,d)=>l(c,u,h,f,d,.1));for(let c of this.saws)l(c,c.x,c.y,c.s,1.6);if(this.lock=a,t.fireT-=e,i.fire&&!t.over&&t.fireT<=0&&this.state==="play"){t.fireT=n.rate,t.heat+=n.heat*(t.flowOn?.5:1),this.shots++,t.heat>=1&&(t.over=1,t.heat=1,this.snd.play("empty"),this.say("OVERHEAT","bad")),t.side*=-1;let c=t.x+t.side*.32,u=t.y+.2,h=t.s+2.6,f,d,g;if(a){let m=a.o,v=a.L/430;f=a.x+(m.vx||0)*v-c,d=a.y-u,g=a.s+((m.vs??0)-t.v)*v-h}else f=Qt.x+ki.x*170-c,d=Qt.y+ki.y*170-u,g=-(Qt.z+ki.z*170)-h;let b=Math.hypot(f,d,g)||1,p=430;this.bolts.push({x:c,y:u,s:h,vx:f/b*p,vy:d/b*p,vs:g/b*p+t.v,life:.62,own:1,dmg:n.dmg*(t.flowOn&&this.upg.flow>=5?2:1),pierce:this.upg.cannon>=5?2:0}),this.snd.play("fire",t.side*.25,.55),this.recoil=1}if(t.grenT-=e,t.bombT-=e,i.gren&&!s.gren&&t.grenT<=0&&this.state==="play")if(t.gren>0){t.gren--,this.lobs++,t.grenT=.32,this.snd.play("throw");let c=a?we(a.L/95,.35,1.5):.95,u,h,f,d=t.x+.6,g=t.y+.7;if(a){let b=a.o;u=(a.x+(b.vx||0)*c*.5-d)/c,f=(a.s-t.s)/c+(b.vs??0),h=(a.y-g)/c+.5*19*c}else u=ki.x*80+t.vx*.4,f=t.v+72,h=9+ki.y*30;this.bombs.push({k:"gren",x:d,y:g,s:t.s+1.5,vx:u,vy:h,vs:f,t:0,fuse:1.7,obj:this.get("grenade"),b:0})}else this.snd.play("empty");i.bomb&&!s.bomb&&t.bombT<=0&&this.state==="play"&&(t.bomb>0?(t.bomb--,this.drops++,t.bombT=.55,this.snd.play("drop"),this.bombs.push({k:"bomb",x:t.x,y:t.y+.2,s:t.s-2.5,vx:t.vx*.2,vy:5,vs:t.v*.55,t:0,fuse:.95,obj:this.get("bomb"),b:0,beep:0}),this.rearT=Math.max(this.rearT,2.6)):this.snd.play("empty")),i.flow&&!s.flow&&this.state==="play"&&(t.flowOn?(t.flowOn=!1,this.snd.play("flowout")):t.flow>=20?(t.flowOn=!0,this.flows++,this.snd.play("flowin"),this.say("FLOW","hi")):this.snd.play("empty")),this.prev={...i}}boltStep(e){let t=this.bolts,i=this.p;for(let n=t.length-1;n>=0;n--){let s=t[n];s.life-=e;let a=s.s,o=s.x;s.x+=s.vx*e,s.y+=s.vy*e,s.s+=s.vs*e;let l=s.life<=0;if(!l){let c=(u,h,f,d)=>{let g=s.s-a,b=Math.abs(g)>.001?we((f-a)/g,0,1):0,p=mt(o,s.x,b),m=a+g*b;return Math.hypot(p-u,s.y-h,m-f)<d};if(s.own){for(let u of this.foes)if(u.hp>0&&u!==s.last&&c(u.x,u.y,u.s,u.r+.45)){if(this.dmgFoe(u,s.dmg*(u.d.armour||1),"gun"),s.last=u,s.pierce-- >0)continue;l=1;break}if(!l){for(let u of this.mines)if(!u.dead&&c(u.x,u.y,u.s,1)){u.dead=1,this.pts(40),this.blast(u.x,u.y,u.s,7,40,{own:1}),l=1;break}}if(!l){for(let u of this.siph)if(u.made&&u.hp>0&&Math.abs(u.s-s.s)<14&&c(u.x,s.y,u.s,1.9*u.k+.6)){this.hitSiph(u,s.dmg*.95),l=1;break}}if(!l&&this.boss&&this.boss.bolt(s,c)&&(l=1),!l){for(let u of this.saws)if(c(u.x,u.y,u.s,2.4)){u.hp-=s.dmg,this.spark(s),l=1;break}}}else this.state==="play"&&c(i.x,i.y+.6,i.s,1)&&(this.hurt(s.dmg,"fire"),this.shake=Math.max(this.shake,.35),this.snd.play("hit",we((o-i.x)/5,-1,1)),l=1,this.headless||this.fx.sparks(i.x+(Math.random()-.5),i.y+.7,-i.s-1.3,12,-i.v*.6,[14,1,3]));l||this.world.near(s.s,u=>{if(!l){for(let h of u.trees)if(h.alive&&Math.abs(h.s-(s.s+a)/2)<Math.abs(s.s-a)/2+h.r&&c(h.x,s.y,h.s,h.r*.95)){l=1,!this.headless&&Math.abs(s.s-i.s)<160&&(this.fx.splinter(h.x+Math.sign(o-h.x||1)*h.r*.4,s.y,-h.s+h.r,5),this.fx.sparks(h.x,s.y,-h.s+h.r,4));break}}},0),!l&&s.y<De(s.x,s.s)&&(l=1,this.headless||this.fx.dust(s.x,s.y,-s.s,1,1))}l&&t.splice(n,1)}}spark(e){this.headless||this.fx.sparks(e.x,e.y,-e.s,7,-this.p.v*.7,[3,11,14])}bombStep(e){let t=this.bombs;for(let i=t.length-1;i>=0;i--){let n=t[i];n.t+=e,n.vy-=19*e,n.x+=n.vx*e,n.y+=n.vy*e,n.s+=n.vs*e;let s=De(n.x,n.s)+.25,a=n.t>=n.fuse;if(n.y<s&&(n.y=s,n.k==="gren"?(n.b++>0&&(a=!0),n.vy=Math.abs(n.vy)*.45):(n.vy=Math.abs(n.vy)*.3,n.vs*=.6)),n.k==="gren"){for(let o of this.foes)o.hp>0&&Math.hypot(o.x-n.x,o.y-n.y,o.s-n.s)<o.r+2.6&&(a=!0);for(let o of this.siph)o.made&&o.hp>0&&Math.hypot(o.x-n.x,o.s-n.s)<3.4&&n.y<o.y+18&&(a=!0);this.boss&&Math.hypot(this.boss.x-n.x,this.boss.s-9-n.s)<7&&Math.abs(n.y-this.boss.y-2)<6&&(a=!0),this.world.near(n.s,o=>{for(let l of o.trees)l.alive&&Math.hypot(l.x-n.x,l.s-n.s)<l.r+.3&&(a=!0)},0)}else n.beep-=e,n.beep<0&&(n.beep=.16,this.snd.play("beep"));if(!this.headless&&n.k==="gren"&&this.fx.add(1,n.x,n.y,-n.s,0,.5,-n.vs*.4,.18,.5,.5,.45,.4,.5,{s1:.7}),n.obj.position.set(n.x,n.y,-n.s),n.obj.rotation.x+=e*9,n.obj.rotation.z+=e*4,a){let o=this.upg;if(t.splice(i,1),this.drop(n),n.k==="gren"){if(this.blast(n.x,n.y,n.s,this.st.grenR*(n.mini?.6:1),this.st.grenD*(n.mini?.45:1),{own:1,fell:n.mini?0:8}),o.grenade>=3&&!n.mini)for(let l=0;l<3+(o.grenade>4?2:0);l++){let c=l*2.1+this.R();t.push({k:"gren",mini:1,x:n.x,y:n.y+1,s:n.s,vx:Math.cos(c)*15,vy:8,vs:this.p.v*.8+Math.sin(c)*15,t:0,fuse:.5+l*.09,obj:this.get("grenade"),b:0})}}else this.blast(n.x,n.y,n.s,this.st.bombR,240,{own:1,fell:this.st.bombR,timber:1,big:1})}}}blast(e,t,i,n,s,a={}){let o=this.p,l=we((e-o.x)/25,-1,1),c=Math.hypot(e-o.x,i-o.s),u=we(1.25-c/190,.15,1);if(this.snd.play(a.big?"bigboom":"boom",l,u),this.shake=Math.max(this.shake,we(1.1-c/55,0,1)),this.headless||this.fx.explode(e,t,-i,n*.62,-o.v*.12,a.big),a.own){for(let h of this.foes)if(h.hp>0){let f=Math.hypot(h.x-e,h.y-t,h.s-i)-h.r,d=a.timber?n*.42:n;f<d&&this.dmgFoe(h,s*(1-.6*Math.max(0,f)/d),a.timber?"bomb":"gren"),a.timber&&h.hp>0&&f<58&&!h.d.armour&&(h.stag=1.3,h.vs-=14)}}if(a.own)for(let h of this.mines)!h.dead&&Math.hypot(h.x-e,h.s-i)<n&&(h.dead=1,this.pts(40),this.headless||this.fx.explode(h.x,h.y,-h.s,4,-o.v*.1));if(a.own){for(let h of this.siph)if(h.made&&h.hp>0){let f=Math.hypot(h.x-e,h.s-i);f<n&&this.hitSiph(h,s*1.25*(1-.5*f/n))}}a.own&&this.boss&&this.boss.blast(e,t,i,n,s);for(let h of this.saws)Math.hypot(h.x-e,h.s-i)<n&&(h.hp-=s);if(a.fell){let h=0,f=[];this.world.near(i+(a.timber?14:0),b=>{for(let p of b.trees)if(p.alive){let m=p.s-i,v=p.x-e,y=a.timber?Math.hypot(v,(m-12)*.62):Math.hypot(v,m);y<a.fell+p.r&&f.push([y,p])}},2),f.sort((b,p)=>b[0]-p[0]);let d=a.timber?6+this.upg.bomb:2,g=a.timber?this.foes.filter(b=>b.hp>0&&b.s<o.s-3&&b.s>o.s-80):[];for(let[,b]of f){if(h>=d)break;if(b.s>o.s-5&&a.timber)continue;let p=Fe(b.s),m,v;if(a.timber){if(m=p-b.x||1,v=(this.R()-.35)*Math.abs(m)*.7,g.length){let _=g[h%g.length],M=.62,S=_.x+_.vx*M*.4-b.x,x=_.s+Math.min(_.vs,o.v*.62)*M-b.s,w=Math.hypot(S,x);w<b.k*44&&w>3&&(m=S,v=x)}}else m=b.x-e||1,v=(this.R()-.2)*6;let y=this.world.fell(b,m,v,a.timber?6.5+this.R()*2:3);y&&(y.own=1,h++,this.upg.bomb>=3&&a.timber&&(y.chain=1))}h>1&&a.timber&&this.say(`${h} ${this.race?"SPIRES":"GIANTS"} FELLED`,"hi")}}spawn(e,t={}){let i=Id[e],n=this.p,s=t.at===void 0?e!=="sower"&&e!=="warden":!1,a=t.at??(s?n.s-95:n.s+190),o=Fe(a);t.front&&(t.at=n.s+165+(t.n||0)*16);let l={k:e,d:i,front:t.front,hp:i.hp*(this.D?.hp||1)*(1+(t.lv||0)*.16)*(e==="thief"?1+.3*this.upg.cannon:1),r:i.r,x:o+(this.R()-.5)*18,s:a,y:0,vx:0,vs:n.v+(s?25:-10),ds:t.ds??(s?-28:55),dx:t.dx??(this.R()-.5)*16,t:this.R()*6,ft:1.5+this.R()*2,st:0,stag:0,stun:0,skill:i.skill>.99?1:i.skill>.9?.996:i.skill>.8?.992:.986,seed:this.R(),obj:this.get(e==="thief"?"sower":e),roll:0,phase:t.front?1:0};return t.front&&(l.ft=4+this.R()*2,l.vs=n.v-16),l.mx=l.hp,l.y=De(l.x,a)+2,this.foes.push(l),l}foeStep(e){let t=this.p,i=this.foes;for(let n=i.length-1;n>=0;n--){let s=i[n];if(s.k==="rival"){this.rival(s,e);continue}if(s.hp<=0||s.s<t.s-190){this.drop(s),i.splice(n,1);continue}s.t+=e,s.st+=e,s.stag=Math.max(0,s.stag-e),s.stun=Math.max(0,s.stun-e),s.slamT=Math.max(0,(s.slamT||0)-e);let a=Fe(s.s+12)+s.dx,o=s.ds,l=1.9,c=1;if(s.k==="skiver")s.phase===0?(o=-24-8*Math.sin(s.seed*9),s.st>4.2+s.seed*3&&(s.phase=1,s.st=0,s.dx=(this.R()-.5)*20)):s.phase===1&&(o=(s.front?30:36)+s.seed*24,s.st>13+s.seed*6&&!s.front&&(s.phase=0,s.st=0)),a+=Math.sin(s.t*1.4+s.seed*6)*5,l=1.8+1.3*Math.sin(s.t*1.1+s.seed*9)**2,s.phase===1&&Math.abs(s.s-t.s)<9&&(a=t.x+(s.x>t.x?7:-7));else if(s.k==="ripper"){let b=s.x>t.x?1:-1;s.phase===0?(o=1,a=t.x+b*7.5,Math.abs(s.s-t.s)<4&&Math.abs(s.x-t.x)<10&&(s.phase=1,s.st=0,this.headless||this.snd.play("warn"))):s.phase===1?(o=1,a=t.x+b*8.5,s.st>.62&&(s.phase=2,s.st=0,s.dash=-b)):s.phase===2?(o=1,a=s.x+s.dash*20,c=2.4,s.st>.55&&(s.phase=3,s.st=0)):(o=s.seed>.5?16:-14,a+=s.dash*-6,s.st>2.1&&(s.phase=0,s.st=0))}else s.k==="sower"||s.k==="thief"?(o=s.k==="thief"?Math.max(54,175-t.s*.075)+18*Math.sin(s.t*.5):60,a+=Math.sin(s.t*.8)*8,l=2.6,s.ft-=e,s.ft<0&&s.s-t.s<190&&s.s>t.s+15&&(s.ft=s.k==="thief"?1.15:.95,this.mine(s.x+(this.R()-.5)*5,s.s-3))):s.k==="warden"&&(o=48,a+=Math.sin(s.t*.5)*9,l=6.5);let u=we(t.v+(t.s+o-s.s)*1.1,t.v-42,Math.max(46,t.v)+(s.k==="thief"?26:44));s.vs=Qe(s.vs,s.stag>0?t.v*.35:u,s.stag>0?5:2.4,e);let h=0;if(!s.stun&&!s.stag&&s.k!=="warden"){if((s.pt=(s.pt||0)-e)<=0){s.pt=.07;let b=s.vs*.95,p=this._ob??=[];p.length=0;for(let _=0;_<2;_++)this.world.near(s.s+_*Oi,M=>{for(let S of M.trees)S.alive&&S.s>s.s-2&&S.s<s.s+b&&Math.abs(S.x-s.x)<28&&((S.x*12.9+S.s*7.3+s.seed*91)%1+1)%1<=s.skill&&p.push(S);for(let S of M.arches)S.s>s.s&&S.s<s.s+b&&p.push(S)},0);let m=_=>{let M=0;for(let S of p){let x=(S.s-s.s)/s.vs,w=s.x+we(_-s.x,-x*24,x*24),P=Math.abs(w-S.x)-S.r-s.r*.75;P<1&&(M+=(P<0?50:10*(1-P))*(1.3-x))}return M},v=a,y=m(a);if(y>.5)for(let _=-7;_<=7;_++){let M=s.x+_*2.4,S=m(M)+Math.abs(M-a)*.12+Math.abs(_)*.15;S<y&&(y=S,v=M)}s.ax=v,s.av=v!==a}s.av&&(h=1,a=s.ax)}let f=s.phase===2&&s.k==="ripper"?38:27,d=h?we((a-s.x)*5,-32,32):we((a-s.x)*2.4*c,-f,f);s.stun||(s.vx=Qe(s.vx,d,h?9:5*c,e)),s.x+=s.vx*e,s.s+=s.vs*e;let g=Math.max(De(s.x,s.s),De(s.x,s.s+8))+l;if(s.y=Qe(s.y,g,5,e),s.k!=="warden"&&s.k!=="thief"&&this.world.near(s.s,b=>{if(s.hp>0){for(let p of b.trees)if(p.alive&&Math.hypot(p.x-s.x,p.s-s.s)<p.r*.92+s.r*.42){let m=s.slamT>0?"slam":s.stag>0?"bomb":"self";this.dmgFoe(s,1e4,m);break}}},0),s.hp>0){for(let b of this.world.falling)if(Math.abs(b.s-s.s)<75&&!(b.down&&s.y>b.y+b.r*2)&&this.world.fallHit(b,s.x,s.y,s.s,s.r*.7)>0){b.own?s.d.armour||s.k==="thief"?s["f"+b.t.idx]||(s["f"+b.t.idx]=1,this.dmgFoe(s,190,"timber")):this.dmgFoe(s,1e4,"timber"):s.k==="skiver"&&!b.down&&s.seed>.6&&this.dmgFoe(s,1e4,"self");break}}if(!(s.hp<=0)){if(this.state==="play"&&Math.abs(s.s-t.s)<3.4&&Math.abs(s.y-t.y)<2.6){let b=s.x-t.x,p=s.r+1.15;if(Math.abs(b)<p){let m=Math.sign(b)||1,v=(t.vx-s.vx)*m,y=t.vx*m,_=Math.max(8,v);s.x=t.x+m*p,s.vx=m*(10+_*.75)/s.d.mass,t.vx=-m*(4+Math.max(0,-s.vx*0)+(s.phase===2&&s.k==="ripper"?18:4)),s.stun=.55,s.slamT=1.9,this.shake=Math.max(this.shake,.55),this.snd.play("scrape",m*.7),s.slamC>this.t||(s.slamC=this.t+.6,s.phase===2&&s.k==="ripper"?(this.hurt(15,"ram"),s.phase=3,s.st=0):y>5?(this.pts(80,"SLAM","lo"),this.slams++,this.dmgFoe(s,14+this.st.dmg,"slam")):this.hurt(5,"ram")),this.headless||this.fx.sparks(t.x+m*1.2,t.y+.6,-t.s,18,-t.v*.7)}}if(s.d.fire&&this.state==="play"){s.ft-=e;let b=s.s-t.s;if(s.ft<0&&Math.abs(b)<95&&Math.abs(b)>10&&!s.stag){let p=s.k==="warden";s.ft=s.d.fire*(.8+this.R()*.6)*(b<0?1.6:1)*this.D.gap;for(let m=0;m<(p?3:2);m++){let y=s.x+(m-(p?1:.5))*(p?1.5:.7),_=Math.abs(b)/105,M=.55+.3*this.R(),S=t.x+t.vx*_*M+(this.R()-.5)*2.6+(p?(m-1)*2.2:0),x=t.y+.6;this.bolts.push({x:y,y:s.y-.2,s:s.s,vx:(S-y)/_,vy:(x-s.y)/_,vs:t.v-Math.sign(b)*105,life:1.6,own:0,dmg:s.d.dmg*(b<0?.6:1)})}this.snd.play("efire",we((s.x-t.x)/20,-1,1),we(1.2-Math.abs(b)/90,.2,1))}}}}}dmgFoe(e,t,i){if(e.hp<=0||(e.hp-=t,e.flash=1,i==="gun"&&(this.ev("hitmark"),this.headless||(this.snd.play("hit",we((e.x-this.p.x)/20,-1,1),.8),this.fx.sparks(e.x,e.y,-e.s+1,7,-e.vs*.9,[3,11,14]))),e.hp>0))return;e.hp=0;let n=this.p,s=e.s>n.s-120;if(!this.headless&&s){this.fx.explode(e.x,e.y,-e.s,e.k==="warden"||e.k==="thief"?13:6.5,-e.vs*.75,e.d.armour);for(let c=0;c<8;c++)this.fx.add(1,e.x,e.y,-e.s,(Math.random()-.5)*12,Math.random()*8,-e.vs*(.4+Math.random()*.5),.5,1.4,.05,.045,.045,.8,{s1:2.8,gr:3})}this.snd.play(e.d.armour?"bigboom":"boom",we((e.x-n.x)/25,-1,1),we(1.15-Math.abs(e.s-n.s)/170,.2,1)),this.shake=Math.max(this.shake,we(.7-Math.abs(e.s-n.s)/60,0,.6)),this.kills++,(this.by??={})[i]=(this.by[i]||0)+1;let a={gun:this.race?"RIVAL DOWN":"RAIDER DOWN",slam:this.race?"ROCK SLAM":"TREE SLAM",timber:this.race?"ROCKFALL":"TIMBER",bomb:"BOMBED",gren:"GRENADED",self:"WRECKED"}[i]||"DOWN",o={slam:2.5,timber:3,bomb:1.6,gren:1.5,self:.4}[i]||1;(i==="timber"||i==="bomb")&&(this.rearT=Math.max(this.rearT,1.8)),i==="timber"&&this.timbers++,i==="slam"&&this.slams++,this.bumpMult(i==="self"?.1:.5),this.pts(e.d.score*o,a,o>1.5?"hi":""),this.addFlow(9);let l=Math.round(e.d.amber*(o>1?1.5:1));this.amber+=l,this.upg.engine>=5&&(n.boost=1),e.k==="rival"&&this.wreckFoe(e),e===this.thief&&this.win()}mine(e,t){this.mines.push({x:e,s:t,y:De(e,t)+1.5,obj:this.get("mine"),t:this.R()*6,vs:0})}objStep(e){let t=this.p,i=this.state==="play";for(let n=this.mines.length-1;n>=0;n--){let s=this.mines[n];if(s.t+=e,!s.dead&&i&&Math.hypot(s.x-t.x,(s.y-t.y-.6)*.8,s.s-t.s)<2.5&&(s.dead=1,this.minesHit++,this.blast(s.x,s.y,s.s,7,0),this.hurt(17,"mine"),t.vx+=Math.sign(t.x-s.x||1)*13),s.dead||s.s<t.s-60){this.drop(s),this.mines.splice(n,1);continue}s.obj.position.set(s.x,s.y+.18*Math.sin(s.t*3),-s.s),s.obj.rotation.y=s.t*2}for(let n=this.picks.length-1;n>=0;n--){let s=this.picks[n];s.t+=e;let a=t.x-s.x,o=t.s-s.s,l=t.y+.7-s.y,c=Math.hypot(a,o,l);if(c<9&&i){let u=1-Math.exp(-e*9*(1-c/11));s.x+=a*u,s.y+=l*u,s.s+=o*u}if(c<2.4&&i){s.k==="amber"?(this.amber+=2,this.addFlow(.8),this.score+=10,this.snd.play("amber",we(-a/3,-1,1)),this.headless||this.fx.add(0,s.x,s.y,-s.s,0,1,-t.v,1.4,.25,3,1.6,.3)):(this.p.gren=Math.min(this.st.gren+2,t.gren+2),t.bomb=Math.min(this.st.bomb+1,t.bomb+1),t.hull=Math.min(this.st.hull,t.hull+28),this.snd.play("crate"),this.say("RESUPPLY","hi")),this.drop(s),this.picks.splice(n,1);continue}if(s.s<t.s-20){this.drop(s),this.picks.splice(n,1);continue}s.obj.position.set(s.x,s.y+.15*Math.sin(s.t*2.4+s.s),-s.s),s.obj.rotation.y=s.t*1.8,s.k==="amber"&&(s.obj.rotation.z=.25)}for(let n=this.saws.length-1;n>=0;n--){let s=this.saws[n];s.t+=e,s.vx=Qe(s.vx,we((t.x-s.x)*1.1,-9,9)*(s.s-t.s>32?1:0),2,e),s.x+=s.vx*e,s.s+=s.vs*e,s.y=De(s.x,s.s)+2,s.obj.position.set(s.x,s.y,-s.s),s.obj.rotation.set(s.t*11,0,Math.PI/2,"ZYX"),s.obj.scale.setScalar(.62),!this.headless&&Math.random()<.5&&this.fx.sparks(s.x,s.y-2,-s.s,2,-t.v*.4),i&&Math.abs(s.s-t.s)<2.7&&Math.abs(s.x-t.x)<1.55&&t.y<s.y+2.2&&(this.hurt(26,"saw"),t.vx+=Math.sign(t.x-s.x||1)*16,s.hp=0,this.shake=1),s.hp<=0&&(this.pts(150,"SAW BROKEN","lo"),this.headless||this.fx.explode(s.x,s.y,-s.s,6,-t.v*.3)),(s.hp<=0||s.s<t.s-20)&&(this.drop(s),this.saws.splice(n,1))}this.boss&&this.boss.step(e)}hitSiph(e,t){if(e.hp-=t,e.fl=1,this.ev("hitmark"),e.hp<=0){if(this.siphK++,this.pts(700,"SIPHON SHATTERED","hi"),this.amber+=40,this.addFlow(20),this.bumpMult(1),this.blast(e.x,e.y+7,e.s,15,60,{own:1,fell:9}),!this.headless)for(let i=0;i<40;i++)this.fx.add(0,e.x,e.y+8,-e.s,(Math.random()-.5)*30,Math.random()*22,(Math.random()-.5)*30-this.p.v*.3,.4,1.6,.4,3,4,1,{dr:1});e.fall=.01}}mission(e){let t=this.p,i=this.M,n=this.state==="play",s=this.R;for(;this.amberS<t.s+330;){let c=this.amberS,u=s()*6,h=2+s()*6,f=(s()-.5)*8,d=5+Math.floor(s()*5);for(let g=0;g<d;g++){let b=c+g*7,p=Fe(b)+f+Math.sin(u+g*.55)*h,m=1;this.world.near(b,v=>{for(let y of v.trees)Math.hypot(y.x-p,y.s-b)<y.r+1.3&&(m=0);for(let y of v.arches)Math.hypot(y.x-p,y.s-b)<y.r+1&&(m=0)}),m&&this.picks.push({k:"amber",x:p,s:b,y:De(p,b)+1.6+(g===Math.floor(d/2)?.8:0),obj:this.get("amber"),t:0})}this.amberS+=110+s()*90}if(this.crateS<t.s+320){let c=this.crateS,u=Fe(c)+(s()-.5)*12;this.picks.push({k:"crate",x:u,s:c,y:De(u,c)+1.7,obj:this.get("crate"),t:0}),this.crateS+=(i.type==="boss"?560:i.crate||760)+s()*240}let a=i.radio[this.radioI];if(a&&t.s>a[0]&&n&&(this.radioI++,this.ev("radio",{who:a[1],t:a[2]}),this.snd.play("radio")),!n)return;let o=Cd[this.tipI];if(this.tip){let c=this.tip;c.rt+=this.dtR;let u=this.input;c.k==="steer"&&(c.n+=u.steer?this.dtR:0);let h={steer:c.n>.9,hop:t.air,fire:this.shots>3,bomb:this.drops>0,gren:this.lobs>0,flow:this.flows>0,boost:t.boostOn}[c.k];(h||c.rt>7.5)&&(this.tip=null,this.ev("tip",{ok:h}),h&&this.snd.play("crate"))}else o&&t.s>o[0]&&(this.tipI++,{bomb:this.drops,gren:this.lobs,flow:this.flows,fire:this.shots>3}[o[3]]||(o[3]==="flow"&&(t.flow=Math.max(t.flow,60)),this.tip={k:o[3],slow:o[4],rt:0,n:0},this.ev("tip",{keys:o[1],t:o[2]})));i.type!=="endless"&&i.type!=="boss"&&!this.race&&t.s>this.cpS&&t.s<i.len-300&&(this.cpS+=1300,this.cp=this.snap(),this.say("CHECKPOINT","lo"));let l=i.waves[this.wave];if(l&&t.s>l[0]){this.wave++;for(let c=0;c<l[2];c++)this.spawn(l[1],{front:l[3],n:c});this.ev("wave")}if(i.falls&&t.s>this.fallS&&(this.fallS=t.s+(150+s()*190)/i.falls,this.dropTree(95+s()*50)),i.type==="hunt"){let c=i.target-this.kills;c>0&&!this.foes.length&&this.wave>=i.waves.length&&t.s<i.len-500&&this.spawn("skiver"),t.s>=i.len&&(c<=0?this.win():(this.fail="Raiders escaped to the relay",this.die()))}else if(i.type==="chase")t.s>=i.len&&(this.fail="The thief reached the nest",this.die());else if(i.type==="fire"){let c=t.s-this.fireF,u=t.s/i.len;this.fireF+=(mt(57,71,u)*(this.D.auto?.9:1)+(c>150?14:0)-(c<16?6:0))*e,this.gap=t.s-this.fireF,this.minGap=Math.min(this.minGap,this.gap),this.gap<9&&(t.shT=1,this.burn=(this.burn||0)+e,this.burn>.35&&(this.burn=0,this.hurt(13,"fire front"))),t.s>=i.len&&this.win()}else if(i.type==="siphon"){for(let c of this.siph){if(!c.made&&c.s<t.s+400){c.made=!0;let u=c.i%2?1:-1;c.k=.95,c.x=Fe(c.s)+u*12.5,c.y=De(c.x,c.s)-.4,c.obj=this.get("siphon"),c.obj.position.set(c.x,c.y,-c.s),c.obj.scale.setScalar(c.k)}if(c.made&&c.obj&&(c.fall?(c.fall+=e*1.6,c.obj.rotation.z=(c.i%2?-1:1)*Math.min(1.5,c.fall*c.fall),c.obj.position.y=c.y-c.fall):!c.clr&&c.s<t.s+300&&(c.clr=1,this.world.near(c.s,u=>{for(let h of u.trees)h.alive&&Math.hypot(h.x-c.x,h.s-c.s)<h.r+6&&this.world.hide(h)})),c.s<t.s-12)){if(c.hp>0&&!c.miss){if(c.miss=1,this.siphM++,9-this.siphM<i.target){this.fail="Too many siphons survived",this.die();return}this.say("SIPHON MISSED","bad")}c.s<t.s-90&&this.drop(c)}}(t.s>=i.len||this.siphK>=5&&this.siph.every(c=>c.hp<=0||c.miss))&&this.siphK>=i.target&&this.win()}else if(i.type==="endless"){let c=t.s/1500;if(t.s>this.endWave){this.endN++,this.endWave=t.s+520-Math.min(260,c*22);let d=this.endN;if(d%6===0)this.spawn("warden",{lv:c}),this.ev("wave");else if(d%4===0)this.spawn("sower",{lv:c}),this.spawn("skiver",{lv:c});else if(d%3===0)for(let g=0;g<1+Math.min(3,c/3);g++)this.spawn("ripper",{lv:c});else for(let g=0;g<1+Math.min(4,c/2);g++)this.spawn("skiver",{lv:c})}let u=["dawn","mire","ember","glow","storm"],h=Math.floor(t.s/3e3),f=u[h%5];t.s%3e3>2200&&this.preN!==h&&(this.preN=h,this.ev("ready",{b:u[(h+1)%5]})),h!==this.bioN&&(this.bioN!==void 0&&h>0&&(this.ev("biome",{b:f}),this.say(An[f].name.toUpperCase(),"hi")),this.bioN=h)}}dropTree(e,t=1){let i=this.p,n=i.s+i.v*0+e,s=null,a=1e9;if(this.world.near(n,l=>{for(let c of l.trees)if(c.alive&&Math.abs(c.s-n)<28){let u=Math.abs(Math.abs(c.x-Fe(c.s))-17);u<a&&u<14&&(a=u,s=c)}}),!s)return null;let o=this.world.fell(s,Fe(s.s)-s.x,(this.R()-.7)*8,1.5);return o&&(o.burn=this.M.biome==="ember",this.say(s.x<i.x?"TREE FALLING LEFT":"TREE FALLING RIGHT","bad")),o}mkBoss(){let e=this,t=this.bossObj??=(()=>{let n=new it,s=X.model.harvester.clone();n.add(s),n.saw=[];for(let[a,o]of[[12.2,-5],[-12.2,-5],[13,2.8],[-13,2.8]]){let l=X.model.saw.clone();l.position.set(a,1.2,o),n.add(l),n.saw.push(l)}return n.core=[[0,3.4],[3.4,1.8],[-3.4,1.8]].map(([a,o])=>{let l=X.model.core.clone();return l.position.set(a,o,9.3),n.add(l),l}),this.scene.add(n),n})();t.visible=!0;let i=this.boss={obj:t,x:0,y:14,s:230,cores:[0,1,2].map(n=>({i:n,hp:190*(1+.3*e.upg.cannon),mx:190*(1+.3*e.upg.cannon)})),act:0,open:0,t:0,atk:3,sum:0,vx:0,vs:0,targets(n){if(i.open>0&&i.act<3){let s=t.core[i.act];n(i.cores[i.act],i.x+s.position.x,i.y+s.position.y,i.s-9.3,1.4)}},hit(n){let s=i.cores[i.act];if(!(!s||i.open<=0)&&(s.hp-=n,s.fl=1,e.ev("hitmark"),s.hp<=0)){i.act++,i.open=-3.2,e.pts(2500,"CORE DESTROYED","hi"),e.amber+=90,e.bumpMult(1);let a=t.core[s.i];e.headless||e.fx.explode(i.x+a.position.x,i.y+a.position.y,-i.s+10,15,-e.p.v*.8,!0),e.snd.play("bigboom"),e.shake=1,a.visible=!1,i.act>=3?i.dead=.01:(e.cp=e.snap(),e.spawn("skiver"),e.spawn("skiver"),i.act>1&&e.spawn("ripper"),e.ev("radio",{who:"MARA",t:i.act===1?"One down. It is rerouting power, watch for the saws.":"Last core. Give it everything."}))}},bolt(n,s){if(i.dead)return!1;if(i.open>0&&i.act<3){let a=t.core[i.act];if(s(i.x+a.position.x,i.y+a.position.y,i.s-9.3,1.9))return i.hit(n.dmg),e.spark(n),!0}return n.s>i.s-9&&Math.abs(n.x-i.x)<6&&Math.abs(n.y-i.y-1.6)<3.6?(e.spark(n),!0):!1},blast(n,s,a,o,l){i.open>0&&Math.hypot(n-i.x,(s-i.y-2)*.6,a-(i.s-9))<o+3&&i.hit(l*.95)},step(n){i.t+=n;let s=e.p,a=i.dead?64:50-6*Math.sin(i.t*.4),o=s.v+(s.s+a-i.s)*1;i.vs=we(o,20,150),i.s+=i.vs*n;let l=Fe(i.s)+7*Math.sin(i.t*.45);i.vx=Qe(i.vx,(l-i.x)*1.8,3,n),i.x+=i.vx*n,i.y=Qe(i.y,De(i.x,i.s)+(i.dead?0:9.5+Math.sin(i.t*.9)),2.2,n),t.position.set(i.x,i.y,-i.s),t.rotation.set(i.dead?.15:0,-i.vx*.012,-i.vx*.018+(i.dead?Math.sin(i.t*9)*.06:0));for(let c of t.saw)c.rotation.y+=n*14;for(let c of i.cores){let u=t.core[c.i];if(c.hp>0){u.visible=!0,c.fl=Math.max(0,(c.fl||0)-n*7);let h=i.open>0&&c.i===i.act;u.scale.setScalar(Qe(u.scale.x,h?1.35+.12*Math.sin(i.t*12)+c.fl*.2:.42,8,n))}}if(e.world.near(i.s,c=>{for(let u of c.trees)if(u.alive&&Math.abs(u.s-i.s-4)<9&&Math.abs(u.x-i.x)<13+u.r){let h=Math.abs(u.x-Fe(u.s))<15;e.R()<(h?.85:.5)?e.world.fell(u,Math.sign(u.x-i.x||1),.55,h?4:2.2):e.world.hide(u),e.headless||e.fx.splinter(u.x,i.y,-u.s,12)}}),i.dead){i.dead+=n,!e.headless&&Math.random()<.22&&e.fx.explode(i.x+(Math.random()-.5)*12,i.y+(Math.random()-.3)*6,-i.s+Math.random()*9,4+Math.random()*6,-s.v*.8),i.dead>1.5&&e.state==="play"&&(e.headless||e.fx.explode(i.x,i.y,-i.s,30,-s.v*.8,!0),e.snd.play("bigboom"),e.shake=1.4,e.kills++,e.pts(8e3,"HARVESTER DESTROYED","hi"),e.amber+=300,t.visible=!1,e.win());return}if(e.state==="play"){if(i.open+=n,i.open>11&&(i.open=-2.2),(i.atk-=n)<0&&e.t>4){let c=e.R(),u=i.act;if(i.atk=(2.35-u*.35)*(.8+e.R()*.4),c<.34)e.dropTree(s.v*(1.75+e.R()*.4)*.9)&&e.ev("warnfall");else if(c<.62&&u>0||c<.45){for(let h=0;h<1+(u>1);h++)e.saws.push({x:i.x+(h?1:-1)*(3+e.R()*7),s:i.s-10,y:0,vx:0,vs:s.v-38,t:0,hp:60,obj:e.get("saw")});e.snd.play("warn")}else if(c<.82)for(let h=-1;h<=1;h++)e.mine(i.x+h*6+(e.R()-.5)*3,i.s-12-e.R()*8);else for(let h=0;h<5;h++){let d=s.x+s.vx*.62*.6+(h-2)*2.4;e.bolts.push({x:i.x,y:i.y+1,s:i.s-9,vx:(d-i.x)/.62,vy:(s.y+.6-i.y-1)/.62,vs:s.v-(i.s-9-s.s)/.62,life:1.4,own:0,dmg:9}),h||e.snd.play("efire",0,1)}}(i.sum+=n)>19&&(i.sum=0,e.foes.length<3&&(e.spawn("skiver"),e.spawn("skiver")))}}};t.core.forEach(n=>n.visible=!0),i.x=Fe(230)}bot(e){let t=this.p,i=this.input;if(i.mouse=!1,this.bt=(this.bt||0)-e,this.bt<=0){this.bt=.05;let l=t.v*1.5,c=1e9,u=0,h=[];for(let f=0;f<3;f++){let d=this.world.chunks.get(Math.floor(t.s/Oi)+f);if(d){for(let g of d.trees)g.alive&&g.s>t.s-2&&g.s<t.s+l&&h.push([g.x,g.s,g.r]);for(let g of d.arches)g.s>t.s&&g.s<t.s+l&&h.push([g.x,g.s,g.r])}}for(let f of this.mines)f.s>t.s&&f.s<t.s+l&&h.push([f.x,f.s,1.9]);for(let f of this.saws)f.s>t.s&&f.s<t.s+l&&h.push([f.x,f.s,1.6]);for(let f=-10;f<=10;f++){let d=t.x+f*2.2,g=Math.abs(f)*.35+Math.abs(d-Fe(t.s+45))*.32;for(let[b,p,m]of h){let v=(p-t.s)/t.v,y=we(d-t.x,-v*24,v*24),_=t.x+y,M=Math.abs(_-b)-m-1.15;M<1.1&&(g+=(M<0?60:12*(1.1-M))*(1.7-v))}for(let b of this.picks)b.s>t.s+15&&b.s<t.s+70&&(g+=Math.min(3,Math.abs(d-b.x))*.12*(this.state==="play"));g<c&&(c=g,u=d)}this.tx=u}let n=this.tx-t.x;i.steer=we(n*.42-t.vx*.018,-1,1),i.thr=1;let s=0;this.world.near(t.s+12,l=>{for(let c of l.blocks)c.s-t.s>0&&c.s-t.s<t.v*.24&&Math.abs(c.x-t.x)<c.hl+1.5&&(s=1)});for(let l of this.world.falling)l.a>.95&&l.s-t.s>0&&l.s-t.s<t.v*.24&&(s=1);if(i.hop=s&&!this.hopH?1:s,this.state!=="play"){i.fire=i.gren=i.bomb=i.flow=i.boost=0;return}let a=this.botSkill??.6;i.ax=0,i.ay=.08,i.fire=this.lock&&!t.over&&t.heat<.85&&this.lock.o.hp!==void 0&&this.R()<a+.3?1:0;let o=this.foes.filter(l=>l.s<t.s-8&&l.s>t.s-45).length;i.bomb=o>=1&&t.bombT<=0&&this.R()<e*a*1.2?1:0,i.gren=this.lock&&(this.lock.o.d?.armour||this.lock.o.made||this.boss||this.lock.o.k==="thief")&&this.lock.L<120&&this.R()<e*2.5*a?1:0,i.flow=t.flow>85&&this.foes.length>1&&!t.flowOn&&this.R()<e*2?1:0,i.boost=this.M.type==="fire"&&this.gap<60||this.race&&(t.boost>.95||t.boostOn)?1:0}place(e,t){let i=this.p,n=this.craft,s=this.cam,a=this.input,o=this.state==="play"||this.state==="attract"?a.steer:0,l=-Math.atan2(i.vx,Math.max(30,i.v))*.92,c=Math.atan((De(i.x,i.s+7)-De(i.x,i.s-3))/10);i.yaw=t?l:Qe(i.yaw,l,10,e),i.roll=Qe(i.roll,-i.vx*.0135-o*.1,7,e),i.pitch=Qe(i.pitch,c*.8+we(i.vy*.014,-.16,.2)+(i.boostOn?.03:0)-(a.brake?.05:0),7,e),this.recoil=Math.max(0,(this.recoil||0)-e*9);let u=this.t,h=we(i.v/90,0,1.3);n.position.set(i.x,i.y+.02*Math.sin(u*7)*h,-i.s),n.rotation.set(i.pitch,i.yaw,i.roll+.006*Math.sin(u*5.3),"YXZ"),this.yoke.quaternion.copy(this.yokeQ).multiply(Rc.setFromEuler(Jh.set(.02*this.recoil-(a.brake?.05:0)+(a.thr?-.03:0),0,-(this.ys=Qe(this.ys||0,o*.36+i.vx*.004,9,e))))),this.m.fanL.rotation.z-=e*this.ts*(20+i.v*.35),this.m.fanR.rotation.z+=e*this.ts*(20+i.v*.35),this.shake=Math.max(0,this.shake-e*2.1),this.dmgF=Math.max(0,this.dmgF-e*1.7),this.rearT=Math.max(0,this.rearT-e),this.camOff.multiplyScalar(Math.exp(-e*8));let f=this.shake**2*.28+.0025*h*h+(i.boostOn?.006:0),d=(p,m)=>Math.sin(u*p*1.7+m)*.6+Math.sin(u*p*2.9+m*2)*.4,g=a.back?1:0;if(n.updateMatrixWorld(),this.m.pilot.visible=this.view==="chase"||this.state==="dead"||this.state==="intro"||i.wreck>0,this.menuCam){this.menuCam(s,e),s.updateMatrixWorld(),s.updateProjectionMatrix();return}if(this.view==="cockpit"&&this.state!=="dead"&&!(i.wreck>0))Qt.set(0+i.vx*.0016,1.34-.02*we(i.vy*.1,-1,1),.44+(i.boostOn?.05:0)*1),Qt.x+=d(31,1)*f*.4,Qt.y+=d(37,2)*f*.4,n.localToWorld(Qt),s.position.copy(Qt).add(this.camOff),Jh.set(i.pitch*.72-.035+d(29,3)*f*.12+a.ay*.045,i.yaw*1.05-a.ax*.075+d(23,4)*f*.12+(g?Math.PI:0),i.roll*.62*(g?-1:1)+d(19,5)*f*.16),s.quaternion.setFromEuler(Jh);else{let p=this.state==="dead"||i.wreck>0?9:this.race?8.6:7.4+(i.boostOn?1:0);Qt.set(i.x-i.vx*.085,i.y+2.75+(this.state==="dead"?2:0),-i.s+p*(g?-1:1)),t&&this.camP.copy(Qt),this.camP.z=Qt.z,this.camP.x=Qe(this.camP.x,Qt.x,11,e),this.camP.y=Qe(this.camP.y,Qt.y,8,e),s.position.copy(this.camP);let m=De(s.position.x,-s.position.z)+.8;s.position.y<m&&(s.position.y=m),s.position.x+=d(31,1)*f,s.position.y+=d(37,2)*f,ki.set(i.x+i.vx*.12+a.ax*3,i.y+1.5+a.ay*2,-i.s-14*(g?-1:1)),Cc.lookAt(s.position,ki,wv),s.quaternion.setFromRotationMatrix(Cc),s.quaternion.multiply(Rc.setFromAxisAngle(Tv,-i.roll*.35))}let b=(this.view==="cockpit"?76:68)+h*7+(i.boostOn?11:0)-(i.flowOn?7:0);this.fov=t?b:Qe(this.fov,b,5,e),s.fov=s.aspect<1?Math.min(100,this.fov*1.16):this.fov,s.updateProjectionMatrix(),s.updateMatrixWorld(),s.userData.vz=-i.v,this.visual(e)}visual(e){if(this.headless)return;let t=this.p,i=this.ts,n=this.fx,s=Math.random,a=this.cam;for(let h of this.foes)if(h.obj){if(h.roll=Qe(h.roll,-h.vx*.028,7,e),h.k==="rival"){if(h.pit=Qe(h.pit||0,Math.atan((De(h.x,h.s+5)-De(h.x,h.s-3))/8)*.8+we(h.vy*.012,-.15,.15),7,e),h.roll=Qe(h.roll,-(h.vx-bs(h.s)*h.vs)*.02,6,e),h.obj.position.set(h.x,h.y,-h.s),h.obj.rotation.set(h.pit,-Math.atan2(h.vx,Math.max(30,h.vs))*.9,h.roll,"YXZ"),h.hp<=0)continue;let f=Math.min(1,h.vs/50);h.s>t.s-60&&h.s<t.s+320&&(s()<e*42*f&&n.add(1,h.x+(s()-.5)*2.4,h.y-.7,-h.s+3,(s()-.5)*7,1.6,-h.vs*.25,.9,1.5+s(),.62,.45,.3,.42,{s1:4.2+s()*2,dr:1.3}),s()<e*50&&n.add(0,h.x,h.y+.5,-h.s+3.5,0,0,-h.vs*.9,.55,.09,6,2.4,.7,.9),h.hp<h.mx*.5&&s()<e*26&&n.add(1,h.x,h.y+.9,-h.s,(s()-.5)*2,2,-h.vs*.55,.4,1.2,.05,.045,.045,.7,{s1:2}));continue}h.obj.position.set(h.x,h.y,-h.s),h.obj.rotation.set(.04*Math.sin(h.t*5)+(h.stag?.3:0),-Math.atan2(h.vx,h.vs)*.9,h.roll+(h.phase===1&&h.k==="ripper"?Math.sin(h.t*40)*.07:0),"YXZ"),h.k==="thief"&&h.obj.scale.setScalar(1.15),h.hp<h.mx*.5&&s()<e*26&&n.add(1,h.x,h.y+.4,-h.s,(s()-.5)*2,2,-h.vs*.55,.4,1,.05,.045,.045,.7,{s1:1.8}),s()<e*40*i&&n.add(0,h.x+(s()-.5)*.5,h.y,-h.s+1.8,0,0,-h.vs*.75,.35,.16,5,.3,.8,.8)}let o=(h,f)=>{let d=0;for(let g of this.bolts)if(g.own==f&&d<90){Qt.set(g.x,g.y,-g.s);let b=g.vs-(f?0:t.v*.8);ki.set(g.vx,g.vy,-b);let p=ki.length()||1;Rc.setFromUnitVectors(ma.set(0,0,1),ki.divideScalar(p)),Cc.compose(Qt,Rc,ma.set(1,1,f?6.5:4.2)),h.setMatrixAt(d++,Cc)}h.count=d,h.instanceMatrix.needsUpdate=!0};o(n.boltP,1),o(n.boltE,0);let l=this.world.biome,c=a.position.z,u=i*e;if(this.em=(this.em||0)+u,l.rain)for(let h=0;h<e*900*Math.min(1,this.q??1);h++)n.add(3,a.position.x+(s()-.5)*44,a.position.y+8+s()*9,c-4-s()*58,1.5,-30,0,.012,.55,.55,.65,.75,.5,{len:42,dr:0,gr:0});if(l.embers)for(let h=0;h<e*70*l.embers;h++){let f=this.world.biomeId==="glow";n.add(0,a.position.x+(s()-.5)*50,a.position.y-2+s()*11,c-12-s()*90,(s()-.5)*3,f?.3:1.5+s()*2,(s()-.5)*3,.05+s()*.06,2.4,...f?[.3,3.2,3]:[7,2.2,.4],1,{fl:5})}else for(let h=0;h<e*24;h++)n.add(0,a.position.x+(s()-.5)*30,a.position.y-1+s()*7,c-6-s()*50,s()-.5,-.2,s()-.5,.018+s()*.03,2,...l.fogSun.map(f=>f*1.6),.9,{fl:3});if(this.race)for(let h=0;h<e*46;h++)n.add(1,a.position.x+(s()-.5)*70,t.y-.6+s()*1.2,c-20-s()*120,7+s()*5,.2,(s()-.5)*2,1.6,2.2,.72,.54,.37,.1,{s1:5.5,dr:.1});else s()<e*9&&n.leaves(a.position.x+(s()-.5)*36,a.position.y+7+s()*7,c-30-s()*50,1,1,0);if(this.race)this.view==="chase"&&!(t.wreck>0)&&t.v>5&&s()<e*60&&n.add(0,t.x,t.y+.42,-t.s+3.6,0,0,-t.v*.97,t.boostOn?.75:.42,.08,7,2.6,.7,.8);else if(s()<e*(t.boostOn?70:26)&&this.view==="chase")for(let h of[-.33,.33])n.add(0,t.x+h,t.y+.4,-t.s+2.5,0,0,-t.v*.97,t.boostOn?.42:.22,.1,.5,4,5,.7);if(this.race&&!t.air&&t.v>8&&s()<e*(this.view==="chase"?55:34)&&n.add(1,t.x+(s()-.5)*3,t.y-.7,-t.s+3.8,(s()-.5)*8,1.8,-t.v*.3,.8,1.4+s(),.62,.45,.3,.4,{s1:4.5,dr:1.2}),!this.race&&!t.air&&s()<e*30&&(n.add(1,t.x+(s()-.5)*3,t.y-.6,-t.s+3.5,(s()-.5)*7,1.4,-t.v*.35,.5,.9,.3,.26,.2,.28,{s1:2.6}),s()<.4&&n.leaves(t.x,t.y-.5,-t.s+3,1,2.5,-t.v*.3,[.24,.14,.05])),t.hull<this.st.hull*.35&&this.state==="play"&&s()<e*14&&(n.add(1,t.x+(s()<.5?-1.2:1.2),t.y+.7,-t.s-1.2,0,1.8,-t.v*.86,.12,.5,.06,.05,.05,.55,{s1:.7}),s()<.3&&n.sparks(t.x+(s()<.5?-1.2:1.2),t.y+.5,-t.s-1.4,3,-t.v*.9)),this.fireF!==null&&this.fireF!==void 0){let h=t.s-this.fireF,f=d=>d;for(let d=0;d<e*150;d++){let g=Fe(this.fireF)+(s()-.5)*90,b=this.fireF-4+s()*16,p=De(g,b);n.add(4,g,p+1+s()*s()*18,-b,(s()-.5)*5,7+s()*13,-60*i,4+s()*4,.7+s()*.6,.42,.36,.3,1,{s1:8+s()*5})}for(let d=0;d<e*14;d++){let g=Fe(this.fireF)+(s()-.5)*80;n.add(1,g,De(g,this.fireF)+16+s()*16,-this.fireF,0,9,-54,8,1.9,.05,.04,.035,.7,{s1:20})}h<130&&(n.lights[0].userData={t:0,d:.4,i:500*(1-h/150)*(.8+s()*.4)},n.lights[0].position.set(t.x,t.y+6,-t.s+9),n.lights[0].color.setRGB(1,.42,.1),n.lights[0].distance=70)}for(let h of this.world.falling)if(h.burn&&s()<e*50){let f=s()*.7*h.len,d=h.dx*Math.sin(h.a),g=h.ds*Math.sin(h.a);n.add(4,h.x+d*f,h.y+Math.cos(h.a)*f+1,-(h.s+g*f),0,5,0,2,.8,.6,.55,.5,1,{s1:4})}for(let h of this.siph)if(h.made&&h.hp>0&&h.obj&&h.s<t.s+260&&s()<e*30){let f=s()*6.28,d=9;n.add(0,h.x+Math.cos(f)*d,h.y+s()*4,-h.s+Math.sin(f)*d,-Math.cos(f)*d*.9,5,-Math.sin(f)*d*.9,.16,1,.6,.1,.3,1)}}};Object.assign(ba.prototype,qd);var Ev=r=>String(r||"").replace(/[^\p{L}\p{N} .'-]/gu,"").replace(/\s+/g," ").trim().slice(0,14),Xd="thornwake.v1",Yh=globalThis.__tw??={},$e=Yh.save??=Object.assign({amber:0,upg:{engine:0,gyro:0,hull:0,shield:0,cannon:0,grenade:0,bomb:0,flow:0},stars:{},best:{},paint:"ochre",paints:["ochre"],set:{}},(()=>{try{return JSON.parse(localStorage.getItem(Xd))||{}}catch{return{}}})());Yh.ok||(Yh.ok=1,$e.set=Object.assign({q:"auto",view:"cockpit",music:.6,sfx:.9,shake:1,blur:1,fps:0,diff:"pilot",keys:1},$e.set),$e.name=Ev($e.name));var Zh=()=>{try{localStorage.setItem(Xd,JSON.stringify($e))}catch{}};var jd=20,$h=class{constructor(e){let t=this.g=new it,i=X.model;e.add(t);let n=new Ce,s=u=>{let h=i[u],f=new it;f.position.copy(h.position);let d;h.traverse(p=>{p.isMesh&&(d=p)});let g=new li(d.geometry,X.mat.fur,jd);for(let p=0;p<jd;p++)g.setMatrixAt(p,n);g.receiveShadow=!0,g.frustumCulled=!1;let b=new st(d.geometry,X.mat.furBase);return b.castShadow=b.receiveShadow=!0,f.add(b,g),f};this.body=new it,t.add(this.body);let a=(u,h)=>(u.position.sub(h.userData.o||new N),h.add(u),u),o=u=>i[u],l=u=>{let h=s(u);return h.userData.o=o(u).position.clone(),h};this.torso=l("bear_body"),this.body.add(this.torso),this.body.add(o("bear_kit")),this.head=l("bear_head"),this.body.add(this.head),this.jaw=l("bear_jaw"),a(this.jaw,this.head),a(o("bear_face"),this.head);let c=o("bear_tongue");c.position.sub(this.jaw.userData.o),this.jaw.add(c),this.armL=l("bear_armL"),this.armR=l("bear_armR"),this.body.add(this.armL,this.armR),a(o("bear_wrench"),this.armR),this.head.traverse(u=>{u.isMesh&&(u.frustumCulled=!1)}),this.t=0,this.m=0,t.visible=!1}pose(e,t){this.t+=e;let i=this.t,n=this.body,s=t.e??1;this.m=Qe(this.m,t.mouth||0,30,e),n.position.y=Math.abs(Math.sin(i*(t.run?11:7.2)))*(t.run?.085:.035)*s,n.rotation.set(-(t.run?.2:.05)+.03*Math.sin(i*9)*s,.07*Math.sin(i*3.1)*s,.05*Math.sin(i*(t.run?11:6.1))*s),n.scale.set(1,1+.018*Math.sin(i*14.4)*s,1),this.head.rotation.set(.02+(t.up||0)+.07*Math.sin(i*8.3)*s+this.m*.08,(t.look||0)+.13*Math.sin(i*2.7)*s,.1*Math.sin(i*4.4)*s),this.jaw.rotation.x=-.12-this.m*.27;let a=t.wave??1;this.armR.rotation.set(.4+1.3*a+.5*Math.sin(i*13)*a,0,.25+.25*Math.sin(i*9)*a),this.armL.rotation.set(t.run?.9*Math.sin(i*11):t.pt?1.6:.35+.5*Math.max(0,Math.sin(i*6.3)),0,-(t.pt?.35+.05*Math.sin(i*20):.25+.12*Math.sin(i*7)))}},Kd=[{t:r=>`${r}! ${r}! There you are! No time! No time, no time, no TIME!`},{t:()=>"Three laps! Seven of them! And every ONE of them wants you in the sand!"},{t:()=>"Shift is boost! Space, you JUMP! G, grenade! B, drop the big rocks on their heads!"},{t:()=>"And the canyon! Do NOT touch the walls! I only JUST fixed this thing!"},{t:()=>"Lights! LIGHTS! Go go GO! Why are you still looking at ME?!"}],Pc=class{constructor(e){this.app=e,this.b=new $h(e.sc),this.v=new N,this.on=!1}start(e,t){this.name=e||"Driver",this.done=t,this.on=!0,this.i=-1,this.T=0,this.b.g.visible=!0;let i=this.app.game.p;this.bx=i.x-2.15,this.bs=i.s+1,this.next(),this.app.game.menuCam=(n,s)=>this.cam(n,s)}next(){if(this.i++,this.lt=0,this.i>=Kd.length)return this.stop();let e=Kd[this.i].t(this.name),t=this.app.snd.babble(e,{urgent:1});this.sy=t.list,this.dur=Math.max(2.7,t.dur+.45),this.app.ui.event("sub",{who:"Moko",t:e})}stop(){this.on&&(this.on=!1,this.b.g.visible=!1,this.app.snd.hush(),this.app.ui.event("sub",{}),this.app.game.menuCam=null,this.app.dof=null,this.done?.())}cam(e,t){let i=this.app.game,n=i.p,s=this.b,a=this.i,o=we(this.lt/this.dur,0,1),l=this.T;this.T+=t,this.lt+=t;let c=.03*Math.sin(l*1.7)+.02*Math.sin(l*3.9),u=.02*Math.sin(l*2.3+1)+.012*Math.sin(l*5.1),h=0;for(let W of this.sy)this.lt>=W.t&&this.lt<W.t+W.d&&(h=Math.sin((this.lt-W.t)/W.d*Math.PI)*W.a);let f=this.bx,d=this.bs,g=!1,b,p=1,m=0,v=0,y=0,_=60,M=null,S=(W,Q)=>De(W,Q),x=this.v;if(a===0){g=o<.62;let W=jt(0,.62,o);f=mt(this.bx-15,this.bx,W),d=mt(this.bs+13,this.bs,W),p=1}a===4&&o>.72&&(g=!0,f=mt(this.bx,this.bx-9,(o-.72)/.28));let w=S(f,d),P,C,D,U,L,R;if(a===0&&o<.36){let W=o/.36;P=Fe(n.s)-19+W*6,D=-(n.s-34+W*9),C=S(Fe(n.s),n.s)+10.5-W*4.5,U=Fe(n.s)+3,L=C-3.2+W*1.5,R=-(n.s+60),_=58,M=[60,0]}else a===0?(P=n.x-5.6,D=-(n.s+4.2),C=S(P,n.s)+.95,U=f+.5,L=w+.78,R=-d,_=50):a===1?(P=f-.42+c,D=-d-1.62+o*.2,C=w+.9+u,U=f+.03,L=w+.92,R=-d,_=44):a===2?(P=f-1.05-o*.25,D=-d-1.75,C=w+.62+u,U=f+.42,L=w+.8,R=-d+.2,_=50):a===3?(P=f-.75+c,D=-d+1.5,C=w+1.32+u,U=f+1.2,L=w+1.15,R=-d-9,_=54,m=1,p=.2):(P=f*0+this.bx+.18+c*1.4,D=-d-1.42+o*.06,C=w+1+u,U=this.bx+(o>.72?-.4*(o-.72)*4:0),L=w+.97,R=-this.bs,_=42);e.position.set(P,C,D),e.lookAt(U,L,R),e.rotation.z+=c*.25,e.fov=e.aspect<1?_*1.35:_,b=g?Math.atan2(a===4?-1:1,a===4?.05:.86)*1:a===3?Math.PI:Math.atan2(P-f,D+d),g&&a===0&&(b=Math.atan2(15,13)),g&&a===4&&(b=-Math.PI/2),s.g.position.set(f,w,-d);let k=s.g.rotation.y,G=Math.atan2(Math.sin(b+Math.PI-k),Math.cos(b+Math.PI-k));s.g.rotation.y=this.T<.1?b+Math.PI:k+G*(1-Math.exp(-14*t)),s.g.scale.setScalar(1.12),s.pose(t,{mouth:h,run:g,wave:p,pt:m,look:v,up:a===3?0:.05,e:a===4?1.35:1}),x.set(f,w+.85,-d);let B=x.distanceTo(e.position);this.app.dof=M||[a===3?B+.2:B-.12,a===3?.35:1];let Z=this.app.fx.lights[0];Z.position.set(mt(e.position.x,f,.15)-.7,w+1.7,e.position.z+(a===3?0:-.1)),Z.color.setRGB(1,.86,.68),Z.distance=9,Z.userData={t:0,d:1,i:a===0&&o<.36?0:34},this.lt>=this.dur&&this.next()}};var qn=r=>document.querySelector(r),Jd=qn("#view"),Yd={perf:{h:720,ms:2,sh:1024,ao:!1,mir:3,q:0},high:{h:1440,ms:4,sh:2048,ao:!0,mir:2,q:1},ultra:{h:2160,ms:4,sh:4096,ao:!0,mir:1,q:2},auto:{h:2160,ms:4,sh:4096,ao:!0,mir:2,q:1}},Qh=class{constructor({ui:e,snd:t,prog:i,fail:n}){this.ui=e,this.snd=t,this.prog=i,this.fail=n;let s;try{s=new lc({canvas:Jd,antialias:!1,powerPreference:"high-performance",stencil:!1,depth:!1})}catch{this.fail("This game needs WebGL 2. Please open it in a current desktop version of Chrome, Edge, Safari or Firefox with graphics acceleration on.");return}this.r=s,s.shadowMap.enabled=!0,s.shadowMap.type=os,s.toneMapping=Fi,s.outputColorSpace=Yt,s.info.autoReset=!1,this.scale=1,this.pip=0,this.boot()}async boot(){try{let e=performance.now(),t=this.prog;await Ed(this.r,c=>t(c*.5));let i=performance.now();this.sc=new ns,this.cam=new Ut(78,1,.05,1e3),this.rearCam=new Ut(50,2.1,.3,600),this.world=new wc(this.sc,this.r),this.fx=new Ec(this.sc),this.post=new Ac(this.r),this.game=new ba(this.sc,this.world,this.fx,this.snd,this.cam),this.game.input=Object.assign(this.ui.g.input,this.game.input),this.game.ev=(c,u)=>this.ui.event(c,u||{}),this.ui.g=this.game,this.dashTex=new gn(this.ui.cv),this.dashTex.colorSpace=pt,this.dashTex.flipY=!1,this.dashTex.anisotropy=8;let n=new wt({map:this.dashTex,color:12566463});n.color.multiplyScalar(1.15);let s=new wt({map:this.post.rear.texture});(this.game.onRig=c=>{c.dash.material=n,c.dash.castShadow=!1;for(let[u,h,f]of[["mirrorL",.42,.98],["mirrorR",.02,.58]]){let d=c[u],g=d.geometry.attributes.uv;d.material=s,d.castShadow=!1;for(let b=0;b<g.count;b++)g.setX(b,h+(f-h)*(1-g.getX(b))),g.setY(b,.06+.88*(1-g.getY(b)));g.needsUpdate=!0}c.craft.traverse(u=>{u.isMesh&&u.material!==X.mat.glass&&(u.renderOrder=-2)})})(this.game.rigs.kestrel),this.applyPaint(),this.applySettings(),await this.world.setBiome("dawn"),this.game.start({...ha[0],type:"menu",waves:[],radio:[],falls:0},$e.upg,{menu:!0,seed:9}),t(.55),await new Promise(c=>setTimeout(c,0)),this.resize(),await this.warm(c=>t(.55+c*.45)),console.info("THREE ready: files",Math.round(i-e),"ms, build",Math.round(performance.now()-i),"ms, since page open",Math.round(performance.now()),"ms"),this.last=performance.now(),addEventListener("resize",()=>this.resize()),Jd.addEventListener("webglcontextlost",c=>{c.preventDefault(),this.r.setAnimationLoop(null),this.fail("The graphics driver reset. Reload the page to keep flying. Your progress is saved.")});let o=this.ui;o.app=this,await this.scene(o.scr==="hangar"?"hangar":"title",null,!0),this.MISSIONS=ha,window.TW=this,(async()=>(await new Promise(c=>setTimeout(c,600)),await this.desert().catch(c=>console.warn(c)),await Td(this.r,()=>this.busy||this.game.state==="intro"||this.game.state==="grid")))(),this.r.setAnimationLoop(()=>this.frame()),this.frame(),document.body.classList.add("ready"),setTimeout(()=>qn("#poster")?.remove(),1200),o.scr==="wait"&&this.play(o.want)}catch(e){console.error(e),this.fail("Could not load the game files. Check your connection and reload the page.")}}desert(){return this._ds??=(async()=>{try{await X.loadDesert();let e=()=>new Promise(t=>setTimeout(t,0));for(let t of X.all.slice(X.dNew))this.r.initTexture(t),await e();await this.world.prepare("desert"),await Ud(this.world.dir(An.desert),e),this.world.circuit=new yc(this.sc),this.world.circuit.g.visible=!1,this.intro=new Pc(this),this.dOk=!0}catch(e){throw this._ds=null,X._d=null,e}})()}async warmDesert(){if(this.dWarm)return;this.dWarm=!0;let e=this.r,t=e.getContext(),i=this.intro.b.g;i.visible=!0,i.position.set(this.game.p.x-2,this.game.p.y,-this.game.p.s-2);let n=[];this.world.chunks.forEach(o=>{for(let l in o.im)for(let c of o.im[l])c.visible||(c.visible=!0,n.push(c))});let s=!1;try{e.compileAsync(this.sc,this.cam).then(()=>s=!0,()=>s=!0)}catch{s=!0}let a=performance.now();for(;!s&&performance.now()-a<9e3;)t.flush(),await new Promise(o=>setTimeout(o,40));this.tick(.016),await new Promise(o=>setTimeout(o,0)),n.forEach(o=>o.visible=o.count>0),i.visible=!1}async warm(e){let t=()=>new Promise(u=>setTimeout(u,0)),i=this.r,n=this.game,s=new it,a=0;for(let u of X.all)i.initTexture(u),e(.4*++a/X.all.length),await t();for(let u in X.model)if(u!=="kestrel"){let h=X.model[u].clone();h.position.set(n.p.x,2,-n.p.s-14),h.scale.setScalar(.2),s.add(h)}for(let u of"ABC")for(let[h,f]of[[`trunk${u}_0`,u==="B"?"barkB":"barkA"],["crown"+u,"crown"],[`crown${u}_limbs`,u==="B"?"barkB":"barkA"]]){let d=new st(X.geo[h][0].g,X.mat[f]);d.castShadow=d.receiveShadow=!0,d.position.set(n.p.x+30,-90,-n.p.s-40),s.add(d)}this.sc.add(s),this.world.chunks.forEach(u=>{for(let h of["shroom","ruin","arch"])for(let f of u.im[h])f.visible=!0});let o=i.getContext(),l=performance.now(),c=async(u,h)=>{let f=!1;u.then(()=>f=!0,()=>f=!0);let d=performance.now();for(;!f&&performance.now()-d<h;)o.flush(),e(.4+.48*(1-Math.exp(-(performance.now()-l)/3500))),await new Promise(g=>setTimeout(g,40))};try{await c(i.compileAsync(this.sc,this.cam),9e3);let u=this.post;await c(Promise.all(u.mats().map(h=>(u.q.material=h,i.compileAsync(u.sc,u.cam)))),2500)}catch(u){console.warn("Shader warm-up skipped",u)}console.info("THREE warm-up",Math.round(performance.now()-l),"ms"),e(.9),await t(),this.tick(.016),e(.96),await t(),this.fx.explode(n.p.x,2,-n.p.s-12,3),this.tick(.016),this.sc.remove(s),this.fx.p.length=0,this.fx.lights.forEach(u=>{u.userData.i=0,u.intensity=0}),e(1),await t()}applySettings(){let e=$e.set,t=e.q==="auto"?matchMedia("(pointer:coarse)").matches?"perf":"auto":e.q;this.qk=t;let i=this.q=Yd[t]||Yd.high;this.world.q=i.q,this.post.msaa=i.ms,this.post.aoOn=i.ao;let n=this.world.sun.shadow;n.mapSize.x!==i.sh&&(n.mapSize.set(i.sh,i.sh),n.map?.dispose(),n.map=null),this.scale=e.q==="auto"?Math.min(this.scale,1):1,this.snd.vol.music=e.music,this.snd.vol.sfx=e.sfx,this.snd.setVol(),this.game.view=e.view,this.game.q=i.q,this.lite=!1,this.game.diff=$e.set.diff,this.resize()}applyPaint(){let e=zh.find(t=>t.id===$e.paint)||zh[0];X.mat.paintA.color.setRGB(...e.a),X.mat.paintB.color.setRGB(...e.b)}resize(){let e=Math.max(1,innerWidth),t=Math.max(1,innerHeight),i=e/t,n=this.q,s=Math.min(devicePixelRatio||1,3),o=$e.set.q==="ultra"||$e.set.q==="perf"||$e.set.q==="auto"&&!matchMedia("(pointer:coarse)").matches?n.h:Math.min(n.h,t*s);(this.scale===void 0||this.scale0!==!0)&&(this.scale0=!0,this.scale=we(t*s/o,.5,1)),i<1&&(o=Math.min(o*1.2,t*2));let l=o*i,c=Math.min(1,Math.sqrt(3840*2160/(l*o)),5120/l);l=Math.round(l*c),o=Math.round(o*c),this.W=l,this.H=o;let u=$e.set.q==="auto"?this.scale:1;this.w=Math.round(l*u),this.h=Math.round(o*u),$e.set.q==="auto"&&(this.post.msaa=this.lite||s>=1.5&&u>.8?2:4),this.r.setSize(l,o,!1),this.post.outW=l,this.post.size(this.w,this.h),this.cam.aspect=i,this.cam.updateProjectionMatrix(),document.documentElement.style.setProperty("--z",we(t/860,.9,1.7).toFixed(2))}resText(){return this.w<this.W?`Drawing at ${this.w} \xD7 ${this.h} and sharpening to ${this.W} \xD7 ${this.H}, tuned live to your graphics card.`:`Drawing at ${this.W} \xD7 ${this.H}.`}toggleView(){this.game.view=this.game.view==="cockpit"?"chase":"cockpit",$e.set.view=this.game.view,Zh()}mute(){this.muted=!this.muted,this.snd.muted=this.muted,this.snd.ok&&(this.snd.out.gain.value=this.muted?0:.85),this.playing()&&this.ui.event("call",{t:this.muted?"SOUND OFF":"SOUND ON",cls:"lo"})}playing(){return(this.game.state==="play"||this.game.state==="grid")&&this.ui.scr===""}async biome(e){await this.world.cross(e)}async scene(e,t,i){let n=this.game;if(e==="title"||e==="name"||e==="hangar"&&this.ui.back!=="pause"||e==="missions"){let s=e==="hangar";if(this.intro?.stop(),this.snd.crowd(0),this.mode===(s?"park":"fly")&&n.state!=="play"||(this.mode=s?"park":"fly",this.snd.on=!1,await this.world.setBiome("dawn"),this.ui.scr!==e&&!i))return;n.start({...ha[0],type:"menu",waves:[],radio:[],falls:0},$e.upg,{menu:!0,seed:9}),s&&(n.state="park"),n.input.steer=0,n.menuCam=s?(a,o)=>{let l=this.time*.16+.6,c=n.p;a.position.set(c.x+Math.sin(l)*4.6,c.y+1.35+.4*Math.sin(l*.7),-c.s-Math.cos(l)*4.6),a.lookAt(c.x+(innerWidth>900?Math.cos(l)*1.25:0),c.y+(innerWidth>900?.45:-.9),-c.s+(innerWidth>900?Math.sin(l)*1.25:0)),a.fov=52}:(a,o)=>{let l=this.time*.11,c=n.p,u=.55+.5*Math.sin(l),h=innerWidth>900?1:0;a.position.set(c.x+Math.sin(u)*5,c.y+1.25+.5*Math.sin(l*1.7),-c.s+Math.cos(u)*5.4),a.lookAt(c.x-3.9*h,c.y+.95+(h?0:-.8),-c.s-3.2),a.fov=62},this.post.has=!1}}async play(e,t){if(!this.busy){this.busy=!0;try{await this.play_(e,t)}catch(i){console.error(i),qn("#fade").classList.remove("on"),qn("#wait").hidden=!0,this.ui.show("title")}finally{this.busy=!1}}}async play_(e,t){let i=ha.find(o=>o.id===e),n=t&&this.game.cp;this.ui.event("tip",{}),this.mode="game",this.ui.show(""),qn("#fade").classList.add("on"),await new Promise(o=>setTimeout(o,320));let s=i.type==="race";if(s&&!this.dOk){let o=qn("#wait");o.hidden=!1;let l=setInterval(()=>o.textContent=X.dReady?"Raking the track":`Loading the desert, ${Math.round((X.dProg||0)*100)}%`,120);try{await this.desert()}finally{clearInterval(l),o.hidden=!0}}if(this.intro?.stop(),this.game.menuCam=null,await this.world.setBiome(i.biome),this.cam.far=s?5200:1e3,this.game.me=$e.name||"Driver",this.game.input.steer=0,this.ui.E.calls.innerHTML="",this.ui.E.radio.classList.remove("on"),this.game.view=$e.set.view,this.snd.on=!0,this.snd.tgt=.3,this.game.start(i,$e.upg,{cp:n,tips:i.id==="m1"&&!$e.stars.m1}),this.done=!1,s&&(this.game.state="intro",await this.warmDesert(),this.game.rearT=0),this.post.has=!1,this.last=performance.now(),s){this.intro.start(this.game.me,()=>{this.game.state==="intro"&&(this.game.state="grid",this.game.grid=0,this.game.place(1/60,!0),this.post.has=!1)}),qn("#fade").classList.remove("on");return}qn("#fade").classList.remove("on");let a=this.ui.E.brief;a.innerHTML="<b></b><span></span>",a.firstChild.textContent=i.name,a.lastChild.textContent=i.goal,a.classList.remove("go"),a.offsetWidth,a.classList.add("go")}pause(){this.playing()&&(this.was=this.game.state,this.game.state="paused",this.snd.crowd(0),this.snd.engine(0,0,0,1),this.ui.show("pause"))}resume(){this.ui.show(""),this.game.state=this.was||"play",this.last=performance.now()}ended(e){let t=this.game;this.done||(this.done=!0,setTimeout(()=>{if(this.mode!=="game")return;let i=t.M,n=t.p,s=p=>({time:e&&t.t<=p[2],threads:t.threads>=p[2],hull:e&&n.hull/t.st.hull*100>=p[2],mines:e&&t.minesHit===0,kills:t.kills>=p[2],gap:e&&t.minGap>=p[2],siphons:t.siphK>=p[2],dist:n.s>=p[2],pos:t.placed===p[2],lap:t.bestLap>0&&t.bestLap<p[2],downs:t.downs>=p[2]})[p[0]],a=i.type==="race",o=i.type==="endless",l=e||o||a,c=i.stars.map(p=>({on:l&&!!s(p),t:p[1]})),u=new Set($e.stars[i.id]||[]),h=e&&!$e.stars[i.id];c.forEach((p,m)=>p.on&&u.add(m)),(e||(o||a)&&u.size)&&($e.stars[i.id]=[...u]),e&&!u.size&&($e.stars[i.id]=[-1]);let f=a?[0,700,450,300,150,110,80,60,40][t.placed]+c.filter(p=>p.on).length*80:e?150+t.st.hull*0+c.filter(p=>p.on).length*80+(h?200:0):0,d=t.amber+f+(a?0:Math.round(n.s/100));$e.amber+=d,t.score=Math.round(t.score*t.D.score);let g=t.score>($e.best[i.id]||0)&&l;if(g&&($e.best[i.id]=Math.round(t.score)),Zh(),this.snd.on=!1,this.snd.engine(0,0,0,1),this.snd.crowd(0),a){let p=t.order(),m=p[0];this.ui.show("result",{race:!0,win:e,title:["","You won","Second","Third","Fourth","Fifth","Sixth","Seventh","Last"][t.placed],sub:t.placed===1?`${t.me} takes the Dune Cup.`:t.placed<=3?`${t.me} is on the podium.`:`${t.me} finished outside the top three.`,table:p.map((v,y)=>({n:v.n,me:v.me,g:y?`+${((m.s-v.s)/Math.max(70,v.v)).toFixed(1)} s`:"Winner"})),stars:c,laps:t.laps,kills:t.downs,amber:d,easy:t.placed>3&&$e.set.diff!=="cadet"}),t.input.steer=0;return}let b={tree:"You found a trunk.",log:"You clipped a fallen log.",mine:"A mine took you.",fire:"Cannon fire brought you down.",ram:"A Ripper got you.","fire front":"The fire caught you.",saw:"A saw took you."}[t.lastHurt]||"";this.ui.show("result",{id:i.id,win:e,title:e?"Mission complete":o?"Run over":"Kestrel down",sub:e?i.id==="m5"?"The Maw is quiet. The forest is standing. Now see how far it goes: The Long Run.":"The road is yours.":t.fail?t.fail+".":b,score:t.score,rec:g,stars:c,kills:t.kills,timbers:t.timbers,threads:t.threads,dist:n.s,mult:t.maxMult,amber:d,cp:!e&&t.cp?(t.cp.s/1609).toFixed(1):"",easy:!l&&$e.set.diff!=="cadet"}),t.fail=null,t.input.steer=0},this.game.race?3e3:e?2100:2300))}frame(){let e=performance.now(),t=Math.min(.05,(e-this.last)/1e3);this.raw=e-this.last,this.last=e,this.raw<400&&(this.fps=(this.fps||60)*.92+.08*1e3/Math.max(1,this.raw)),this.tick(t),document.hidden||this.adapt(this.raw)}adapt(e){if($e.set.q!=="auto"||e>250||!["","title"].includes(this.ui.scr)||this.game.state==="paused")return;let t=performance.now();if(this.av=(this.av??16)*.94+e*.06,!(t<(this.adT||0)))if(this.av>19.5&&this.scale>.36){if(this.bad=this.scale,this.badT=t,this.scale=Math.max(.36,this.scale*we(Math.sqrt(15.5/this.av),.62,.93)),this.h*this.scale/.9<560&&!this.lite){this.lite=!0,this.post.aoOn=!1,this.q={...this.q,mir:4},this.world.q=0;let i=this.world.sun.shadow;i.mapSize.x>2048&&(i.mapSize.set(2048,2048),i.map?.dispose(),i.map=null)}this.resize(),this.av=16,this.adT=t+900}else if(this.av<17.4&&this.scale<1){let i=t-(this.badT||0)>25e3?1:(this.bad||1)*.94,n=Math.min(1,i,this.scale*(this.av<11?1.14:1.06));n>this.scale+.01&&(this.scale=n,this.resize()),this.adT=t+(this.av<11?1300:3500)}else this.adT=t+250}tick(e,t){let i=this.game;this.time=(this.time||0)+e,this.ui.poll(),i.shakeK=$e.set.shake,i.shake*=$e.set.shake<1?$e.set.shake?.96:0:1,i.update(e),lt.uT.value+=e*(i.ts||1);let n=i.p;if(this.mode==="game"&&i.state!=="paused"){let s=i.foes.length+(i.boss?4:0)+(i.M.type==="fire"?2:0);this.snd.tgt=we(.28+s*.13+(i.mult-1)*.05,.2,1);let a=i.M.type==="fire"?we(1-(i.gap||100)/170,0,.9):0;if(this.snd.engine(i.state==="dead"?0:n.v,n.boostOn,i.input.thr,.55+.45*i.ts,a),i.race){let o=(n.s%4200+4200)%4200,l=Math.min(o,4200-o);this.snd.crowd(we(1-l/420,0,1))}(i.state==="intro"||i.state==="grid")&&this.snd.engine(i.state==="grid"?16+(i.input.thr?26:0)+6*Math.sin(this.time*9):9,0,0,1,0),this.ui.tick(e)}else i.state!=="paused"&&this.snd.engine(0,0,0,1);t||this.render(e)}render(e){let t=this.game,i=t.p,n=this.r,s=this.world,a=s.biome;n.info.reset(),s.light(i.x,i.y,i.s),lt.uGround.value=De(i.x,i.s),s.dome.position.copy(this.cam.position),t.state!=="paused"&&this.fx.update(e*(t.ts||1),this.cam),this.fr=(this.fr||0)+1;let o=t.rearT>0&&t.state==="play"?1:0;this.pip=Qe(this.pip,o,9,e);let l=this.pip>.02,c=t.view==="cockpit"&&this.mode==="game"&&t.state!=="dead"&&t.state!=="intro"&&!(i.wreck>0);if(n.shadowMap.autoUpdate=!0,(l||c)&&this.fr%(l?1:this.q.mir)===0){let b=this.rearCam;b.position.set(i.x,i.y+2.1,-i.s+2.4),b.rotation.set(-.05,Math.PI+i.yaw*.5,0,"YXZ"),b.updateMatrixWorld(),t.craft.visible=!1;let p=s.dome.position.clone();s.dome.position.copy(b.position),n.shadowMap.autoUpdate=!1,n.setRenderTarget(this.post.rear),n.render(this.sc,b),t.craft.visible=!(i.wreck>0),s.dome.position.copy(p),n.shadowMap.autoUpdate=!0}let u=this.cam.aspect,h=u>1?Math.min(.27,.47/u):.62,f=h*u/2.133,d=innerWidth<700;this.post.render(this.sc,this.cam,{mb:$e.set.blur&&t.state!=="paused"?.42*we(.0166/Math.max(e,.004),.3,1.6):0,time:this.time,dmg:t.dmgF+(i.hull<t.st.hull*.3&&t.state==="play"?.22+.12*Math.sin(this.time*7):0),flow:this.fl=Qe(this.fl||0,i.flowOn?1:0,8,e),exposure:a.exp,sat:a.sat,lift:a.lift,ca:.01+(i.boostOn?.02:0)+t.shake*.04,shp:this.h>1500?.1:.15,dof:this.dof||[0,0],haze:t.race?1:0,rainA:a.rain&&this.mode==="game"?1:0,cut:this.pip,pip:l?[.5-h/2,d?.66:.7,h,f]:[0,0,0,0],rays:.42});let g=this.ui.E.pipf;l&&(g.style.cssText=`left:${50-h*50}%;bottom:${d?66:70}%;width:${h*100}%;height:${f*100}%;opacity:${this.pip}`)}},jS=r=>new Qh(r);export{jS as start};
