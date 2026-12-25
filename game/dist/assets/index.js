(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const nc="170",tu=0,Tc=1,eu=2,$l=1,jl=2,Kn=3,xi=0,qe=1,Ce=2,hi=0,ds=1,Ac=2,Cc=3,Rc=4,nu=5,Ii=100,iu=101,su=102,ou=103,ru=104,au=200,cu=201,lu=202,hu=203,sa=204,oa=205,uu=206,du=207,fu=208,pu=209,mu=210,gu=211,xu=212,_u=213,vu=214,ra=0,aa=1,ca=2,vs=3,la=4,ha=5,ua=6,da=7,Ql=0,Mu=1,wu=2,ui=0,yu=1,Su=2,Eu=3,bu=4,Tu=5,Au=6,Cu=7,th=300,Ms=301,ws=302,fa=303,pa=304,or=306,nn=1e3,Di=1001,ma=1002,pn=1003,Ru=1004,fo=1005,On=1006,gr=1007,zi=1008,ei=1009,eh=1010,nh=1011,eo=1012,ic=1013,Ni=1014,Fn=1015,ao=1016,sc=1017,oc=1018,ys=1020,ih=35902,sh=1021,oh=1022,In=1023,rh=1024,ah=1025,fs=1026,Ss=1027,rc=1028,ac=1029,ch=1030,cc=1031,lc=1033,Xo=33776,Yo=33777,qo=33778,Zo=33779,ga=35840,xa=35841,_a=35842,va=35843,Ma=36196,wa=37492,ya=37496,Sa=37808,Ea=37809,ba=37810,Ta=37811,Aa=37812,Ca=37813,Ra=37814,Pa=37815,Ia=37816,La=37817,Da=37818,za=37819,Ua=37820,Na=37821,Jo=36492,Oa=36494,Fa=36495,lh=36283,Ba=36284,Ha=36285,ka=36286,Pu=3200,Iu=3201,hh=0,Lu=1,ci="",Pe="srgb",As="srgb-linear",rr="linear",De="srgb",Vi=7680,Pc=519,Du=512,zu=513,Uu=514,uh=515,Nu=516,Ou=517,Fu=518,Bu=519,Ga=35044,Ic="300 es",$n=2e3,jo=2001;class Cs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xr=Math.PI/180,Va=180/Math.PI;function Qn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function je(i,t,e){return Math.max(t,Math.min(e,i))}function Hu(i,t){return(i%t+t)%t}function _r(i,t,e){return(1-e)*i+e*t}function Un(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ze(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class ft{constructor(t=0,e=0){ft.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(je(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class _e{constructor(t,e,n,s,o,r,a,c,l){_e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l)}set(t,e,n,s,o,r,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=o,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=s[0],p=s[3],m=s[6],w=s[1],M=s[4],v=s[7],P=s[2],C=s[5],R=s[8];return o[0]=r*x+a*w+c*P,o[3]=r*p+a*M+c*C,o[6]=r*m+a*v+c*R,o[1]=l*x+h*w+u*P,o[4]=l*p+h*M+u*C,o[7]=l*m+h*v+u*R,o[2]=d*x+f*w+g*P,o[5]=d*p+f*M+g*C,o[8]=d*m+f*v+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*a*l-n*o*h+n*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*r-a*l,d=a*c-h*o,f=l*o-r*c,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*r)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*o-a*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(r*e-n*o)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(vr.makeScale(t,e)),this}rotate(t){return this.premultiply(vr.makeRotation(-t)),this}translate(t,e){return this.premultiply(vr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const vr=new _e;function dh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Qo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ku(){const i=Qo("canvas");return i.style.display="block",i}const Lc={};function Xs(i){i in Lc||(Lc[i]=!0,console.warn(i))}function Gu(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function Vu(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Wu(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Te={enabled:!0,workingColorSpace:As,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===De&&(i.r=ti(i.r),i.g=ti(i.g),i.b=ti(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===De&&(i.r=ps(i.r),i.g=ps(i.g),i.b=ps(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ci?rr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Dc=[.64,.33,.3,.6,.15,.06],zc=[.2126,.7152,.0722],Uc=[.3127,.329],Nc=new _e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Oc=new _e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Te.define({[As]:{primaries:Dc,whitePoint:Uc,transfer:rr,toXYZ:Nc,fromXYZ:Oc,luminanceCoefficients:zc,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:Dc,whitePoint:Uc,transfer:De,toXYZ:Nc,fromXYZ:Oc,luminanceCoefficients:zc,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}});let Wi;class Xu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Wi===void 0&&(Wi=Qo("canvas")),Wi.width=t.width,Wi.height=t.height;const n=Wi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Wi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Qo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=ti(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ti(e[n]/255)*255):e[n]=ti(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Yu=0;class fh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=Qn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Mr(s[r].image)):o.push(Mr(s[r]))}else o=Mr(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function Mr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let qu=0;class sn extends Cs{constructor(t=sn.DEFAULT_IMAGE,e=sn.DEFAULT_MAPPING,n=Di,s=Di,o=On,r=zi,a=In,c=ei,l=sn.DEFAULT_ANISOTROPY,h=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=Qn(),this.name="",this.source=new fh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==th)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case nn:t.x=t.x-Math.floor(t.x);break;case Di:t.x=t.x<0?0:1;break;case ma:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case nn:t.y=t.y-Math.floor(t.y);break;case Di:t.y=t.y<0?0:1;break;case ma:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=th;sn.DEFAULT_ANISOTROPY=1;class Ue{constructor(t=0,e=0,n=0,s=1){Ue.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],x=c[2],p=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,v=(f+1)/2,P=(m+1)/2,C=(h+d)/4,R=(u+x)/4,A=(g+p)/4;return M>v&&M>P?M<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(M),s=C/n,o=R/n):v>P?v<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(v),n=C/s,o=A/s):P<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(P),n=R/o,s=A/o),this.set(n,s,o,e),this}let w=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(p-g)/w,this.y=(u-x)/w,this.z=(d-h)/w,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Zu extends Cs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new sn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new fh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Oi extends Zu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class ph extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ju extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class co{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const d=o[r+0],f=o[r+1],g=o[r+2],x=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==d||l!==f||h!==g){let p=1-a;const m=c*d+l*f+h*g+u*x,w=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){const P=Math.sqrt(M),C=Math.atan2(P,m*w);p=Math.sin(p*C)/P,a=Math.sin(a*C)/P}const v=a*w;if(c=c*p+d*v,l=l*p+f*v,h=h*p+g*v,u=u*p+x*v,p===1-a){const P=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=P,l*=P,h*=P,u*=P}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=o[r],d=o[r+1],f=o[r+2],g=o[r+3];return t[e]=a*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-a*f,t[e+2]=l*g+h*f+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(o/2),d=c(n/2),f=c(s/2),g=c(o/2);switch(r){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(o-l)*f,this._z=(r-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(o-l)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(r-s)/f,this._x=(o+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(je(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+r*a+s*l-o*c,this._y=s*h+r*c+o*a-n*l,this._z=o*h+r*l+n*c-s*a,this._w=r*h-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=o*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{constructor(t=0,e=0,n=0){H.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*n),h=2*(a*e-o*s),u=2*(o*n-r*e);return this.x=e+c*l+r*u-a*h,this.y=n+c*h+a*l-o*u,this.z=s+c*u+o*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wr.copy(this).projectOnVector(t),this.sub(wr)}reflect(t){return this.sub(wr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(je(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const wr=new H,Fc=new co;class ki{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(An.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(An.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=An.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,An):An.fromBufferAttribute(o,r),An.applyMatrix4(t.matrixWorld),this.expandByPoint(An);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),po.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),po.copy(n.boundingBox)),po.applyMatrix4(t.matrixWorld),this.union(po)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,An),An.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zs),mo.subVectors(this.max,zs),Xi.subVectors(t.a,zs),Yi.subVectors(t.b,zs),qi.subVectors(t.c,zs),ni.subVectors(Yi,Xi),ii.subVectors(qi,Yi),yi.subVectors(Xi,qi);let e=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-yi.z,yi.y,ni.z,0,-ni.x,ii.z,0,-ii.x,yi.z,0,-yi.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-yi.y,yi.x,0];return!yr(e,Xi,Yi,qi,mo)||(e=[1,0,0,0,1,0,0,0,1],!yr(e,Xi,Yi,qi,mo))?!1:(go.crossVectors(ni,ii),e=[go.x,go.y,go.z],yr(e,Xi,Yi,qi,mo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,An).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(An).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Xn=[new H,new H,new H,new H,new H,new H,new H,new H],An=new H,po=new ki,Xi=new H,Yi=new H,qi=new H,ni=new H,ii=new H,yi=new H,zs=new H,mo=new H,go=new H,Si=new H;function yr(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){Si.fromArray(i,o);const a=s.x*Math.abs(Si.x)+s.y*Math.abs(Si.y)+s.z*Math.abs(Si.z),c=t.dot(Si),l=e.dot(Si),h=n.dot(Si);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Ku=new ki,Us=new H,Sr=new H;class lo{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Ku.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Us.subVectors(t,this.center);const e=Us.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Us,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Us.copy(t.center).add(Sr)),this.expandByPoint(Us.copy(t.center).sub(Sr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Yn=new H,Er=new H,xo=new H,si=new H,br=new H,_o=new H,Tr=new H;class mh{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yn.copy(this.origin).addScaledVector(this.direction,e),Yn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Er.copy(t).add(e).multiplyScalar(.5),xo.copy(e).sub(t).normalize(),si.copy(this.origin).sub(Er);const o=t.distanceTo(e)*.5,r=-this.direction.dot(xo),a=si.dot(this.direction),c=-si.dot(xo),l=si.lengthSq(),h=Math.abs(1-r*r);let u,d,f,g;if(h>0)if(u=r*c-a,d=r*a-c,g=o*h,u>=0)if(d>=-g)if(d<=g){const x=1/h;u*=x,d*=x,f=u*(u+r*d+2*a)+d*(r*u+d+2*c)+l}else d=o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*c)+l;else d=-o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-r*o+a)),d=u>0?-o:Math.min(Math.max(-o,-c),o),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-o,-c),o),f=d*(d+2*c)+l):(u=Math.max(0,-(r*o+a)),d=u>0?o:Math.min(Math.max(-o,-c),o),f=-u*u+d*(d+2*c)+l);else d=r>0?-o:o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Er).addScaledVector(xo,d),f}intersectSphere(t,e){Yn.subVectors(t.center,this.origin);const n=Yn.dot(this.direction),s=Yn.dot(Yn)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(o=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(o=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Yn)!==null}intersectTriangle(t,e,n,s,o){br.subVectors(e,t),_o.subVectors(n,t),Tr.crossVectors(br,_o);let r=this.direction.dot(Tr),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;si.subVectors(this.origin,t);const c=a*this.direction.dot(_o.crossVectors(si,_o));if(c<0)return null;const l=a*this.direction.dot(br.cross(si));if(l<0||c+l>r)return null;const h=-a*si.dot(Tr);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ie{constructor(t,e,n,s,o,r,a,c,l,h,u,d,f,g,x,p){Ie.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l,h,u,d,f,g,x,p)}set(t,e,n,s,o,r,a,c,l,h,u,d,f,g,x,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=o,m[5]=r,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ie().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Zi.setFromMatrixColumn(t,0).length(),o=1/Zi.setFromMatrixColumn(t,1).length(),r=1/Zi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const d=r*h,f=r*u,g=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=g+f*l,e[10]=r*c}else if(t.order==="YXZ"){const d=c*h,f=c*u,g=l*h,x=l*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=r*l,e[1]=r*u,e[5]=r*h,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=r*c}else if(t.order==="ZXY"){const d=c*h,f=c*u,g=l*h,x=l*u;e[0]=d-x*a,e[4]=-r*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*h,e[9]=x-d*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const d=r*h,f=r*u,g=a*h,x=a*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const d=r*c,f=r*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=r*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){const d=r*c,f=r*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=r*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($u,t,ju)}lookAt(t,e,n){const s=this.elements;return hn.subVectors(t,e),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),oi.crossVectors(n,hn),oi.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),oi.crossVectors(n,hn)),oi.normalize(),vo.crossVectors(hn,oi),s[0]=oi.x,s[4]=vo.x,s[8]=hn.x,s[1]=oi.y,s[5]=vo.y,s[9]=hn.y,s[2]=oi.z,s[6]=vo.z,s[10]=hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],p=n[10],m=n[14],w=n[3],M=n[7],v=n[11],P=n[15],C=s[0],R=s[4],A=s[8],y=s[12],_=s[1],b=s[5],L=s[9],D=s[13],N=s[2],z=s[6],k=s[10],j=s[14],W=s[3],xt=s[7],yt=s[11],St=s[15];return o[0]=r*C+a*_+c*N+l*W,o[4]=r*R+a*b+c*z+l*xt,o[8]=r*A+a*L+c*k+l*yt,o[12]=r*y+a*D+c*j+l*St,o[1]=h*C+u*_+d*N+f*W,o[5]=h*R+u*b+d*z+f*xt,o[9]=h*A+u*L+d*k+f*yt,o[13]=h*y+u*D+d*j+f*St,o[2]=g*C+x*_+p*N+m*W,o[6]=g*R+x*b+p*z+m*xt,o[10]=g*A+x*L+p*k+m*yt,o[14]=g*y+x*D+p*j+m*St,o[3]=w*C+M*_+v*N+P*W,o[7]=w*R+M*b+v*z+P*xt,o[11]=w*A+M*L+v*k+P*yt,o[15]=w*y+M*D+v*j+P*St,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],p=t[11],m=t[15];return g*(+o*c*u-s*l*u-o*a*d+n*l*d+s*a*f-n*c*f)+x*(+e*c*f-e*l*d+o*r*d-s*r*f+s*l*h-o*c*h)+p*(+e*l*u-e*a*f-o*r*u+n*r*f+o*a*h-n*l*h)+m*(-s*a*h-e*c*u+e*a*d+s*r*u-n*r*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],p=t[14],m=t[15],w=u*p*l-x*d*l+x*c*f-a*p*f-u*c*m+a*d*m,M=g*d*l-h*p*l-g*c*f+r*p*f+h*c*m-r*d*m,v=h*x*l-g*u*l+g*a*f-r*x*f-h*a*m+r*u*m,P=g*u*c-h*x*c-g*a*d+r*x*d+h*a*p-r*u*p,C=e*w+n*M+s*v+o*P;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/C;return t[0]=w*R,t[1]=(x*d*o-u*p*o-x*s*f+n*p*f+u*s*m-n*d*m)*R,t[2]=(a*p*o-x*c*o+x*s*l-n*p*l-a*s*m+n*c*m)*R,t[3]=(u*c*o-a*d*o-u*s*l+n*d*l+a*s*f-n*c*f)*R,t[4]=M*R,t[5]=(h*p*o-g*d*o+g*s*f-e*p*f-h*s*m+e*d*m)*R,t[6]=(g*c*o-r*p*o-g*s*l+e*p*l+r*s*m-e*c*m)*R,t[7]=(r*d*o-h*c*o+h*s*l-e*d*l-r*s*f+e*c*f)*R,t[8]=v*R,t[9]=(g*u*o-h*x*o-g*n*f+e*x*f+h*n*m-e*u*m)*R,t[10]=(r*x*o-g*a*o+g*n*l-e*x*l-r*n*m+e*a*m)*R,t[11]=(h*a*o-r*u*o-h*n*l+e*u*l+r*n*f-e*a*f)*R,t[12]=P*R,t[13]=(h*x*s-g*u*s+g*n*d-e*x*d-h*n*p+e*u*p)*R,t[14]=(g*a*s-r*x*s-g*n*c+e*x*c+r*n*p-e*a*p)*R,t[15]=(r*u*s-h*a*s+h*n*c-e*u*c-r*n*d+e*a*d)*R,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,h=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*r,0,l*c-s*a,h*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,h=r+r,u=a+a,d=o*l,f=o*h,g=o*u,x=r*h,p=r*u,m=a*u,w=c*l,M=c*h,v=c*u,P=n.x,C=n.y,R=n.z;return s[0]=(1-(x+m))*P,s[1]=(f+v)*P,s[2]=(g-M)*P,s[3]=0,s[4]=(f-v)*C,s[5]=(1-(d+m))*C,s[6]=(p+w)*C,s[7]=0,s[8]=(g+M)*R,s[9]=(p-w)*R,s[10]=(1-(d+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=Zi.set(s[0],s[1],s[2]).length();const r=Zi.set(s[4],s[5],s[6]).length(),a=Zi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Cn.copy(this);const l=1/o,h=1/r,u=1/a;return Cn.elements[0]*=l,Cn.elements[1]*=l,Cn.elements[2]*=l,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=u,Cn.elements[9]*=u,Cn.elements[10]*=u,e.setFromRotationMatrix(Cn),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=$n){const c=this.elements,l=2*o/(e-t),h=2*o/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let f,g;if(a===$n)f=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===jo)f=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=$n){const c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(r-o),d=(e+t)*l,f=(n+s)*h;let g,x;if(a===$n)g=(r+o)*u,x=-2*u;else if(a===jo)g=o*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Zi=new H,Cn=new Ie,$u=new H(0,0,0),ju=new H(1,1,1),oi=new H,vo=new H,hn=new H,Bc=new Ie,Hc=new co;class Hn{constructor(t=0,e=0,n=0,s=Hn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-je(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hc.setFromEuler(this),this.setFromQuaternion(Hc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Hn.DEFAULT_ORDER="XYZ";class hc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Qu=0;const kc=new H,Ji=new co,qn=new Ie,Mo=new H,Ns=new H,td=new H,ed=new co,Gc=new H(1,0,0),Vc=new H(0,1,0),Wc=new H(0,0,1),Xc={type:"added"},nd={type:"removed"},Ki={type:"childadded",child:null},Ar={type:"childremoved",child:null};class Be extends Cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=Qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Be.DEFAULT_UP.clone();const t=new H,e=new Hn,n=new co,s=new H(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ie},normalMatrix:{value:new _e}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=Be.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.multiply(Ji),this}rotateOnWorldAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.premultiply(Ji),this}rotateX(t){return this.rotateOnAxis(Gc,t)}rotateY(t){return this.rotateOnAxis(Vc,t)}rotateZ(t){return this.rotateOnAxis(Wc,t)}translateOnAxis(t,e){return kc.copy(t).applyQuaternion(this.quaternion),this.position.add(kc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gc,t)}translateY(t){return this.translateOnAxis(Vc,t)}translateZ(t){return this.translateOnAxis(Wc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Mo.copy(t):Mo.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(Ns,Mo,this.up):qn.lookAt(Mo,Ns,this.up),this.quaternion.setFromRotationMatrix(qn),s&&(qn.extractRotation(s.matrixWorld),Ji.setFromRotationMatrix(qn),this.quaternion.premultiply(Ji.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xc),Ki.child=t,this.dispatchEvent(Ki),Ki.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(nd),Ar.child=t,this.dispatchEvent(Ar),Ar.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xc),Ki.child=t,this.dispatchEvent(Ki),Ki.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,t,td),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,ed,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];o(t.shapes,u)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),u=r(t.shapes),d=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Be.DEFAULT_UP=new H(0,1,0);Be.DEFAULT_MATRIX_AUTO_UPDATE=!0;Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Rn=new H,Zn=new H,Cr=new H,Jn=new H,$i=new H,ji=new H,Yc=new H,Rr=new H,Pr=new H,Ir=new H,Lr=new Ue,Dr=new Ue,zr=new Ue;class yn{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Rn.subVectors(t,e),s.cross(Rn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){Rn.subVectors(s,e),Zn.subVectors(n,e),Cr.subVectors(t,e);const r=Rn.dot(Rn),a=Rn.dot(Zn),c=Rn.dot(Cr),l=Zn.dot(Zn),h=Zn.dot(Cr),u=r*l-a*a;if(u===0)return o.set(0,0,0),null;const d=1/u,f=(l*c-a*h)*d,g=(r*h-a*c)*d;return o.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(t,e,n,s,o,r,a,c){return this.getBarycoord(t,e,n,s,Jn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,Jn.x),c.addScaledVector(r,Jn.y),c.addScaledVector(a,Jn.z),c)}static getInterpolatedAttribute(t,e,n,s,o,r){return Lr.setScalar(0),Dr.setScalar(0),zr.setScalar(0),Lr.fromBufferAttribute(t,e),Dr.fromBufferAttribute(t,n),zr.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Lr,o.x),r.addScaledVector(Dr,o.y),r.addScaledVector(zr,o.z),r}static isFrontFacing(t,e,n,s){return Rn.subVectors(n,e),Zn.subVectors(t,e),Rn.cross(Zn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),Rn.cross(Zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return yn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return yn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return yn.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return yn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return yn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;$i.subVectors(s,n),ji.subVectors(o,n),Rr.subVectors(t,n);const c=$i.dot(Rr),l=ji.dot(Rr);if(c<=0&&l<=0)return e.copy(n);Pr.subVectors(t,s);const h=$i.dot(Pr),u=ji.dot(Pr);if(h>=0&&u<=h)return e.copy(s);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return r=c/(c-h),e.copy(n).addScaledVector($i,r);Ir.subVectors(t,o);const f=$i.dot(Ir),g=ji.dot(Ir);if(g>=0&&f<=g)return e.copy(o);const x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(ji,a);const p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return Yc.subVectors(o,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Yc,a);const m=1/(p+x+d);return r=x*m,a=d*m,e.copy(n).addScaledVector($i,r).addScaledVector(ji,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const gh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},wo={h:0,s:0,l:0};function Ur(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class pe{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Te.workingColorSpace){return this.r=t,this.g=e,this.b=n,Te.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Te.workingColorSpace){if(t=Hu(t,1),e=je(e,0,1),n=je(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=Ur(r,o,t+1/3),this.g=Ur(r,o,t),this.b=Ur(r,o,t-1/3)}return Te.toWorkingColorSpace(this,s),this}setStyle(t,e=Pe){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){const n=gh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ti(t.r),this.g=ti(t.g),this.b=ti(t.b),this}copyLinearToSRGB(t){return this.r=ps(t.r),this.g=ps(t.g),this.b=ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return Te.fromWorkingColorSpace(en.copy(this),t),Math.round(je(en.r*255,0,255))*65536+Math.round(je(en.g*255,0,255))*256+Math.round(je(en.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Te.workingColorSpace){Te.fromWorkingColorSpace(en.copy(this),e);const n=en.r,s=en.g,o=en.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let c,l;const h=(a+r)/2;if(a===r)c=0,l=0;else{const u=r-a;switch(l=h<=.5?u/(r+a):u/(2-r-a),r){case n:c=(s-o)/u+(s<o?6:0);break;case s:c=(o-n)/u+2;break;case o:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Te.workingColorSpace){return Te.fromWorkingColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=Pe){Te.fromWorkingColorSpace(en.copy(this),t);const e=en.r,n=en.g,s=en.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ri),this.setHSL(ri.h+t,ri.s+e,ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ri),t.getHSL(wo);const n=_r(ri.h,wo.h,e),s=_r(ri.s,wo.s,e),o=_r(ri.l,wo.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const en=new pe;pe.NAMES=gh;let id=0;class Rs extends Cs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=Qn(),this.name="",this.blending=ds,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sa,this.blendDst=oa,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vi,this.stencilZFail=Vi,this.stencilZPass=Vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ds&&(n.blending=this.blending),this.side!==xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==sa&&(n.blendSrc=this.blendSrc),this.blendDst!==oa&&(n.blendDst=this.blendDst),this.blendEquation!==Ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==vs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Vi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Vi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ps extends Rs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ge=new H,yo=new ft;class Ze{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ga,this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)yo.fromBufferAttribute(this,e),yo.applyMatrix3(t),this.setXY(e,yo.x,yo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Un(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ze(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Un(e,this.array)),e}setX(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Un(e,this.array)),e}setY(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Un(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Un(e,this.array)),e}setW(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array),o=ze(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ga&&(t.usage=this.usage),t}}class xh extends Ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class _h extends Ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class he extends Ze{constructor(t,e,n){super(new Float32Array(t),e,n)}}let sd=0;const _n=new Ie,Nr=new Be,Qi=new H,un=new ki,Os=new ki,Ye=new H;class Le extends Cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=Qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(dh(t)?_h:xh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new _e().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return _n.makeRotationFromQuaternion(t),this.applyMatrix4(_n),this}rotateX(t){return _n.makeRotationX(t),this.applyMatrix4(_n),this}rotateY(t){return _n.makeRotationY(t),this.applyMatrix4(_n),this}rotateZ(t){return _n.makeRotationZ(t),this.applyMatrix4(_n),this}translate(t,e,n){return _n.makeTranslation(t,e,n),this.applyMatrix4(_n),this}scale(t,e,n){return _n.makeScale(t,e,n),this.applyMatrix4(_n),this}lookAt(t){return Nr.lookAt(t),Nr.updateMatrix(),this.applyMatrix4(Nr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qi).negate(),this.translate(Qi.x,Qi.y,Qi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new he(n,3))}else{for(let n=0,s=e.count;n<s;n++){const o=t[n];e.setXYZ(n,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ki);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];un.setFromBufferAttribute(o),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){const n=this.boundingSphere.center;if(un.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Os.setFromBufferAttribute(a),this.morphTargetsRelative?(Ye.addVectors(un.min,Os.min),un.expandByPoint(Ye),Ye.addVectors(un.max,Os.max),un.expandByPoint(Ye)):(un.expandByPoint(Os.min),un.expandByPoint(Os.max))}un.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)Ye.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(Ye));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ye.fromBufferAttribute(a,l),c&&(Qi.fromBufferAttribute(t,l),Ye.add(Qi)),s=Math.max(s,n.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ze(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new H,c[A]=new H;const l=new H,h=new H,u=new H,d=new ft,f=new ft,g=new ft,x=new H,p=new H;function m(A,y,_){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,_),d.fromBufferAttribute(o,A),f.fromBufferAttribute(o,y),g.fromBufferAttribute(o,_),h.sub(l),u.sub(l),f.sub(d),g.sub(d);const b=1/(f.x*g.y-g.x*f.y);isFinite(b)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(b),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(b),a[A].add(x),a[y].add(x),a[_].add(x),c[A].add(p),c[y].add(p),c[_].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let A=0,y=w.length;A<y;++A){const _=w[A],b=_.start,L=_.count;for(let D=b,N=b+L;D<N;D+=3)m(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const M=new H,v=new H,P=new H,C=new H;function R(A){P.fromBufferAttribute(s,A),C.copy(P);const y=a[A];M.copy(y),M.sub(P.multiplyScalar(P.dot(y))).normalize(),v.crossVectors(C,y);const b=v.dot(c[A])<0?-1:1;r.setXYZW(A,M.x,M.y,M.z,b)}for(let A=0,y=w.length;A<y;++A){const _=w[A],b=_.start,L=_.count;for(let D=b,N=b+L;D<N;D+=3)R(t.getX(D+0)),R(t.getX(D+1)),R(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new H,o=new H,r=new H,a=new H,c=new H,l=new H,h=new H,u=new H;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),x=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,x),r.fromBufferAttribute(e,p),h.subVectors(r,o),u.subVectors(s,o),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),o.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,o),u.subVectors(s,o),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ye.fromBufferAttribute(t,e),Ye.normalize(),t.setXYZ(e,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let f=0,g=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let m=0;m<h;m++)d[g++]=l[f++]}return new Ze(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Le,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const o=t.morphAttributes;for(const l in o){const h=[],u=o[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const qc=new Ie,Ei=new mh,So=new lo,Zc=new H,Eo=new H,bo=new H,To=new H,Or=new H,Ao=new H,Jc=new H,Co=new H;class E extends Be{constructor(t=new Le,e=new Ps){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Ao.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const h=a[c],u=o[c];h!==0&&(Or.fromBufferAttribute(u,t),r?Ao.addScaledVector(Or,h):Ao.addScaledVector(Or.sub(e),h))}e.add(Ao)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(o),Ei.copy(t.ray).recast(t.near),!(So.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(So,Zc)===null||Ei.origin.distanceToSquared(Zc)>(t.far-t.near)**2))&&(qc.copy(o).invert(),Ei.copy(t.ray).applyMatrix4(qc),!(n.boundingBox!==null&&Ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ei)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,d=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,x=d.length;g<x;g++){const p=d[g],m=r[p.materialIndex],w=Math.max(p.start,f.start),M=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let v=w,P=M;v<P;v+=3){const C=a.getX(v),R=a.getX(v+1),A=a.getX(v+2);s=Ro(this,m,t,n,l,h,u,C,R,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){const w=a.getX(p),M=a.getX(p+1),v=a.getX(p+2);s=Ro(this,r,t,n,l,h,u,w,M,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,x=d.length;g<x;g++){const p=d[g],m=r[p.materialIndex],w=Math.max(p.start,f.start),M=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let v=w,P=M;v<P;v+=3){const C=v,R=v+1,A=v+2;s=Ro(this,m,t,n,l,h,u,C,R,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){const w=p,M=p+1,v=p+2;s=Ro(this,r,t,n,l,h,u,w,M,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function od(i,t,e,n,s,o,r,a){let c;if(t.side===qe?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,t.side===xi,a),c===null)return null;Co.copy(a),Co.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Co);return l<e.near||l>e.far?null:{distance:l,point:Co.clone(),object:i}}function Ro(i,t,e,n,s,o,r,a,c,l){i.getVertexPosition(a,Eo),i.getVertexPosition(c,bo),i.getVertexPosition(l,To);const h=od(i,t,e,n,Eo,bo,To,Jc);if(h){const u=new H;yn.getBarycoord(Jc,Eo,bo,To,u),s&&(h.uv=yn.getInterpolatedAttribute(s,a,c,l,u,new ft)),o&&(h.uv1=yn.getInterpolatedAttribute(o,a,c,l,u,new ft)),r&&(h.normal=yn.getInterpolatedAttribute(r,a,c,l,u,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new H,materialIndex:0};yn.getNormal(Eo,bo,To,d.normal),h.face=d,h.barycoord=u}return h}class F extends Le{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,s,r,2),g("x","z","y",1,-1,t,n,-e,s,r,3),g("x","y","z",1,-1,t,e,n,s,o,4),g("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new he(l,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(u,2));function g(x,p,m,w,M,v,P,C,R,A,y){const _=v/R,b=P/A,L=v/2,D=P/2,N=C/2,z=R+1,k=A+1;let j=0,W=0;const xt=new H;for(let yt=0;yt<k;yt++){const St=yt*b-D;for(let Pt=0;Pt<z;Pt++){const ie=Pt*_-L;xt[x]=ie*w,xt[p]=St*M,xt[m]=N,l.push(xt.x,xt.y,xt.z),xt[x]=0,xt[p]=0,xt[m]=C>0?1:-1,h.push(xt.x,xt.y,xt.z),u.push(Pt/R),u.push(1-yt/A),j+=1}}for(let yt=0;yt<A;yt++)for(let St=0;St<R;St++){const Pt=d+St+z*yt,ie=d+St+z*(yt+1),ot=d+(St+1)+z*(yt+1),ct=d+(St+1)+z*yt;c.push(Pt,ie,ct),c.push(ie,ot,ct),W+=6}a.addGroup(f,W,y),f+=W,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new F(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Es(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function an(i){const t={};for(let e=0;e<i.length;e++){const n=Es(i[e]);for(const s in n)t[s]=n[s]}return t}function rd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function vh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Te.workingColorSpace}const ad={clone:Es,merge:an};var cd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ld=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _i extends Rs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cd,this.fragmentShader=ld,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Es(t.uniforms),this.uniformsGroups=rd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Mh extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=$n}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ai=new H,Kc=new ft,$c=new ft;class dn extends Mh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Va*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(xr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Va*2*Math.atan(Math.tan(xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ai.x,ai.y).multiplyScalar(-t/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ai.x,ai.y).multiplyScalar(-t/ai.z)}getViewSize(t,e){return this.getViewBounds(t,Kc,$c),e.subVectors($c,Kc)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(xr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ts=-90,es=1;class hd extends Be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new dn(ts,es,t,e);s.layers=this.layers,this.add(s);const o=new dn(ts,es,t,e);o.layers=this.layers,this.add(o);const r=new dn(ts,es,t,e);r.layers=this.layers,this.add(r);const a=new dn(ts,es,t,e);a.layers=this.layers,this.add(a);const c=new dn(ts,es,t,e);c.layers=this.layers,this.add(c);const l=new dn(ts,es,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===$n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===jo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class wh extends sn{constructor(t,e,n,s,o,r,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ms,super(t,e,n,s,o,r,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ud extends Oi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new wh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:On}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new F(5,5,5),o=new _i({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:hi});o.uniforms.tEquirect.value=e;const r=new E(s,o),a=e.minFilter;return e.minFilter===zi&&(e.minFilter=On),new hd(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}const Fr=new H,dd=new H,fd=new _e;class Ci{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Fr.subVectors(n,e).cross(dd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Fr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||fd.getNormalMatrix(t),s=this.coplanarPoint(Fr).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const bi=new lo,Po=new H;class uc{constructor(t=new Ci,e=new Ci,n=new Ci,s=new Ci,o=new Ci,r=new Ci){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=$n){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],x=s[10],p=s[11],m=s[12],w=s[13],M=s[14],v=s[15];if(n[0].setComponents(c-o,d-l,p-f,v-m).normalize(),n[1].setComponents(c+o,d+l,p+f,v+m).normalize(),n[2].setComponents(c+r,d+h,p+g,v+w).normalize(),n[3].setComponents(c-r,d-h,p-g,v-w).normalize(),n[4].setComponents(c-a,d-u,p-x,v-M).normalize(),e===$n)n[5].setComponents(c+a,d+u,p+x,v+M).normalize();else if(e===jo)n[5].setComponents(a,u,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bi)}intersectsSprite(t){return bi.center.set(0,0,0),bi.radius=.7071067811865476,bi.applyMatrix4(t.matrixWorld),this.intersectsSphere(bi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Po.x=s.normal.x>0?t.max.x:t.min.x,Po.y=s.normal.y>0?t.max.y:t.min.y,Po.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Po)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function yh(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function pd(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const x=u[f];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}class kn extends Le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],g=[],x=[],p=[];for(let m=0;m<h;m++){const w=m*d-r;for(let M=0;M<l;M++){const v=M*u-o;g.push(v,-w,0),x.push(0,0,1),p.push(M/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let w=0;w<a;w++){const M=w+l*m,v=w+l*(m+1),P=w+1+l*(m+1),C=w+1+l*m;f.push(M,v,C),f.push(v,P,C)}this.setIndex(f),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(x,3)),this.setAttribute("uv",new he(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kn(t.width,t.height,t.widthSegments,t.heightSegments)}}var md=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gd=`#ifdef USE_ALPHAHASH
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
#endif`,xd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_d=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Md=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wd=`#ifdef USE_AOMAP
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
#endif`,yd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sd=`#ifdef USE_BATCHING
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
#endif`,Ed=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Td=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ad=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cd=`#ifdef USE_IRIDESCENCE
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
#endif`,Rd=`#ifdef USE_BUMPMAP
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
#endif`,Pd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Id=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ld=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ud=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Nd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Od=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Fd=`#define PI 3.141592653589793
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
} // validated`,Bd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hd=`vec3 transformedNormal = objectNormal;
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
#endif`,kd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qd=`#ifdef USE_ENVMAP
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
#endif`,Zd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jd=`#ifdef USE_ENVMAP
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
#endif`,Kd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$d=`#ifdef USE_ENVMAP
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
#endif`,jd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ef=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nf=`#ifdef USE_GRADIENTMAP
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
}`,sf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,of=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,af=`uniform bool receiveShadow;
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
#endif`,cf=`#ifdef USE_ENVMAP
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
#endif`,lf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,uf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,df=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ff=`PhysicalMaterial material;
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
#endif`,pf=`struct PhysicalMaterial {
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
}`,mf=`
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
#endif`,gf=`#if defined( RE_IndirectDiffuse )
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
#endif`,xf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_f=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ef=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bf=`#if defined( USE_POINTS_UV )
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
#endif`,Tf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Af=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,If=`#ifdef USE_MORPHTARGETS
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
#endif`,Lf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Df=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Uf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Of=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ff=`#ifdef USE_NORMALMAP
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
#endif`,Bf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$f=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,jf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tp=`float getShadowMask() {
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
}`,ep=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,np=`#ifdef USE_SKINNING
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
#endif`,ip=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sp=`#ifdef USE_SKINNING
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
#endif`,op=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ap=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lp=`#ifdef USE_TRANSMISSION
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
#endif`,hp=`#ifdef USE_TRANSMISSION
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
#endif`,up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const mp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gp=`uniform sampler2D t2D;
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
}`,xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_p=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wp=`#include <common>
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
}`,yp=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Sp=`#define DISTANCE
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
}`,Ep=`#define DISTANCE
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
}`,bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ap=`uniform float scale;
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
}`,Cp=`uniform vec3 diffuse;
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
}`,Rp=`#include <common>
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
}`,Pp=`uniform vec3 diffuse;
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
}`,Ip=`#define LAMBERT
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
}`,Lp=`#define LAMBERT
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
}`,Dp=`#define MATCAP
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
}`,zp=`#define MATCAP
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
}`,Up=`#define NORMAL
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
}`,Np=`#define NORMAL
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
}`,Op=`#define PHONG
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
}`,Fp=`#define PHONG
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
}`,Bp=`#define STANDARD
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
}`,Hp=`#define STANDARD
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
}`,kp=`#define TOON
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
}`,Gp=`#define TOON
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
}`,Vp=`uniform float size;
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
}`,Wp=`uniform vec3 diffuse;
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
}`,Xp=`#include <common>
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
}`,Yp=`uniform vec3 color;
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
}`,qp=`uniform float rotation;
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
}`,Zp=`uniform vec3 diffuse;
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
}`,Me={alphahash_fragment:md,alphahash_pars_fragment:gd,alphamap_fragment:xd,alphamap_pars_fragment:_d,alphatest_fragment:vd,alphatest_pars_fragment:Md,aomap_fragment:wd,aomap_pars_fragment:yd,batching_pars_vertex:Sd,batching_vertex:Ed,begin_vertex:bd,beginnormal_vertex:Td,bsdfs:Ad,iridescence_fragment:Cd,bumpmap_pars_fragment:Rd,clipping_planes_fragment:Pd,clipping_planes_pars_fragment:Id,clipping_planes_pars_vertex:Ld,clipping_planes_vertex:Dd,color_fragment:zd,color_pars_fragment:Ud,color_pars_vertex:Nd,color_vertex:Od,common:Fd,cube_uv_reflection_fragment:Bd,defaultnormal_vertex:Hd,displacementmap_pars_vertex:kd,displacementmap_vertex:Gd,emissivemap_fragment:Vd,emissivemap_pars_fragment:Wd,colorspace_fragment:Xd,colorspace_pars_fragment:Yd,envmap_fragment:qd,envmap_common_pars_fragment:Zd,envmap_pars_fragment:Jd,envmap_pars_vertex:Kd,envmap_physical_pars_fragment:cf,envmap_vertex:$d,fog_vertex:jd,fog_pars_vertex:Qd,fog_fragment:tf,fog_pars_fragment:ef,gradientmap_pars_fragment:nf,lightmap_pars_fragment:sf,lights_lambert_fragment:of,lights_lambert_pars_fragment:rf,lights_pars_begin:af,lights_toon_fragment:lf,lights_toon_pars_fragment:hf,lights_phong_fragment:uf,lights_phong_pars_fragment:df,lights_physical_fragment:ff,lights_physical_pars_fragment:pf,lights_fragment_begin:mf,lights_fragment_maps:gf,lights_fragment_end:xf,logdepthbuf_fragment:_f,logdepthbuf_pars_fragment:vf,logdepthbuf_pars_vertex:Mf,logdepthbuf_vertex:wf,map_fragment:yf,map_pars_fragment:Sf,map_particle_fragment:Ef,map_particle_pars_fragment:bf,metalnessmap_fragment:Tf,metalnessmap_pars_fragment:Af,morphinstance_vertex:Cf,morphcolor_vertex:Rf,morphnormal_vertex:Pf,morphtarget_pars_vertex:If,morphtarget_vertex:Lf,normal_fragment_begin:Df,normal_fragment_maps:zf,normal_pars_fragment:Uf,normal_pars_vertex:Nf,normal_vertex:Of,normalmap_pars_fragment:Ff,clearcoat_normal_fragment_begin:Bf,clearcoat_normal_fragment_maps:Hf,clearcoat_pars_fragment:kf,iridescence_pars_fragment:Gf,opaque_fragment:Vf,packing:Wf,premultiplied_alpha_fragment:Xf,project_vertex:Yf,dithering_fragment:qf,dithering_pars_fragment:Zf,roughnessmap_fragment:Jf,roughnessmap_pars_fragment:Kf,shadowmap_pars_fragment:$f,shadowmap_pars_vertex:jf,shadowmap_vertex:Qf,shadowmask_pars_fragment:tp,skinbase_vertex:ep,skinning_pars_vertex:np,skinning_vertex:ip,skinnormal_vertex:sp,specularmap_fragment:op,specularmap_pars_fragment:rp,tonemapping_fragment:ap,tonemapping_pars_fragment:cp,transmission_fragment:lp,transmission_pars_fragment:hp,uv_pars_fragment:up,uv_pars_vertex:dp,uv_vertex:fp,worldpos_vertex:pp,background_vert:mp,background_frag:gp,backgroundCube_vert:xp,backgroundCube_frag:_p,cube_vert:vp,cube_frag:Mp,depth_vert:wp,depth_frag:yp,distanceRGBA_vert:Sp,distanceRGBA_frag:Ep,equirect_vert:bp,equirect_frag:Tp,linedashed_vert:Ap,linedashed_frag:Cp,meshbasic_vert:Rp,meshbasic_frag:Pp,meshlambert_vert:Ip,meshlambert_frag:Lp,meshmatcap_vert:Dp,meshmatcap_frag:zp,meshnormal_vert:Up,meshnormal_frag:Np,meshphong_vert:Op,meshphong_frag:Fp,meshphysical_vert:Bp,meshphysical_frag:Hp,meshtoon_vert:kp,meshtoon_frag:Gp,points_vert:Vp,points_frag:Wp,shadow_vert:Xp,shadow_frag:Yp,sprite_vert:qp,sprite_frag:Zp},Ht={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},envMapRotation:{value:new _e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},zn={basic:{uniforms:an([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:an([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new pe(0)}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:an([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:an([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:an([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new pe(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:an([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:an([Ht.points,Ht.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:an([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:an([Ht.common,Ht.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:an([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:an([Ht.sprite,Ht.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _e}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distanceRGBA:{uniforms:an([Ht.common,Ht.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distanceRGBA_vert,fragmentShader:Me.distanceRGBA_frag},shadow:{uniforms:an([Ht.lights,Ht.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};zn.physical={uniforms:an([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};const Io={r:0,b:0,g:0},Ti=new Hn,Jp=new Ie;function Kp(i,t,e,n,s,o,r){const a=new pe(0);let c=o===!0?0:1,l,h,u=null,d=0,f=null;function g(w){let M=w.isScene===!0?w.background:null;return M&&M.isTexture&&(M=(w.backgroundBlurriness>0?e:t).get(M)),M}function x(w){let M=!1;const v=g(w);v===null?m(a,c):v&&v.isColor&&(m(v,1),M=!0);const P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(w,M){const v=g(M);v&&(v.isCubeTexture||v.mapping===or)?(h===void 0&&(h=new E(new F(1,1,1),new _i({name:"BackgroundCubeMaterial",uniforms:Es(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ti.copy(M.backgroundRotation),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Jp.makeRotationFromEuler(Ti)),h.material.toneMapped=Te.getTransfer(v.colorSpace)!==De,(u!==v||d!==v.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new E(new kn(2,2),new _i({name:"BackgroundMaterial",uniforms:Es(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Te.getTransfer(v.colorSpace)!==De,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,f=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function m(w,M){w.getRGB(Io,vh(i)),n.buffers.color.setClear(Io.r,Io.g,Io.b,M,r)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),c=M,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,m(a,c)},render:x,addToRenderList:p}}function $p(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let o=s,r=!1;function a(_,b,L,D,N){let z=!1;const k=u(D,L,b);o!==k&&(o=k,l(o.object)),z=f(_,D,L,N),z&&g(_,D,L,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(z||r)&&(r=!1,v(_,b,L,D),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function u(_,b,L){const D=L.wireframe===!0;let N=n[_.id];N===void 0&&(N={},n[_.id]=N);let z=N[b.id];z===void 0&&(z={},N[b.id]=z);let k=z[D];return k===void 0&&(k=d(c()),z[D]=k),k}function d(_){const b=[],L=[],D=[];for(let N=0;N<e;N++)b[N]=0,L[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:L,attributeDivisors:D,object:_,attributes:{},index:null}}function f(_,b,L,D){const N=o.attributes,z=b.attributes;let k=0;const j=L.getAttributes();for(const W in j)if(j[W].location>=0){const yt=N[W];let St=z[W];if(St===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&(St=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&(St=_.instanceColor)),yt===void 0||yt.attribute!==St||St&&yt.data!==St.data)return!0;k++}return o.attributesNum!==k||o.index!==D}function g(_,b,L,D){const N={},z=b.attributes;let k=0;const j=L.getAttributes();for(const W in j)if(j[W].location>=0){let yt=z[W];yt===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&(yt=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&(yt=_.instanceColor));const St={};St.attribute=yt,yt&&yt.data&&(St.data=yt.data),N[W]=St,k++}o.attributes=N,o.attributesNum=k,o.index=D}function x(){const _=o.newAttributes;for(let b=0,L=_.length;b<L;b++)_[b]=0}function p(_){m(_,0)}function m(_,b){const L=o.newAttributes,D=o.enabledAttributes,N=o.attributeDivisors;L[_]=1,D[_]===0&&(i.enableVertexAttribArray(_),D[_]=1),N[_]!==b&&(i.vertexAttribDivisor(_,b),N[_]=b)}function w(){const _=o.newAttributes,b=o.enabledAttributes;for(let L=0,D=b.length;L<D;L++)b[L]!==_[L]&&(i.disableVertexAttribArray(L),b[L]=0)}function M(_,b,L,D,N,z,k){k===!0?i.vertexAttribIPointer(_,b,L,N,z):i.vertexAttribPointer(_,b,L,D,N,z)}function v(_,b,L,D){x();const N=D.attributes,z=L.getAttributes(),k=b.defaultAttributeValues;for(const j in z){const W=z[j];if(W.location>=0){let xt=N[j];if(xt===void 0&&(j==="instanceMatrix"&&_.instanceMatrix&&(xt=_.instanceMatrix),j==="instanceColor"&&_.instanceColor&&(xt=_.instanceColor)),xt!==void 0){const yt=xt.normalized,St=xt.itemSize,Pt=t.get(xt);if(Pt===void 0)continue;const ie=Pt.buffer,ot=Pt.type,ct=Pt.bytesPerElement,ut=ot===i.INT||ot===i.UNSIGNED_INT||xt.gpuType===ic;if(xt.isInterleavedBufferAttribute){const gt=xt.data,rt=gt.stride,ht=xt.offset;if(gt.isInstancedInterleavedBuffer){for(let wt=0;wt<W.locationSize;wt++)m(W.location+wt,gt.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let wt=0;wt<W.locationSize;wt++)p(W.location+wt);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let wt=0;wt<W.locationSize;wt++)M(W.location+wt,St/W.locationSize,ot,yt,rt*ct,(ht+St/W.locationSize*wt)*ct,ut)}else{if(xt.isInstancedBufferAttribute){for(let gt=0;gt<W.locationSize;gt++)m(W.location+gt,xt.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let gt=0;gt<W.locationSize;gt++)p(W.location+gt);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let gt=0;gt<W.locationSize;gt++)M(W.location+gt,St/W.locationSize,ot,yt,St*ct,St/W.locationSize*gt*ct,ut)}}else if(k!==void 0){const yt=k[j];if(yt!==void 0)switch(yt.length){case 2:i.vertexAttrib2fv(W.location,yt);break;case 3:i.vertexAttrib3fv(W.location,yt);break;case 4:i.vertexAttrib4fv(W.location,yt);break;default:i.vertexAttrib1fv(W.location,yt)}}}}w()}function P(){A();for(const _ in n){const b=n[_];for(const L in b){const D=b[L];for(const N in D)h(D[N].object),delete D[N];delete b[L]}delete n[_]}}function C(_){if(n[_.id]===void 0)return;const b=n[_.id];for(const L in b){const D=b[L];for(const N in D)h(D[N].object),delete D[N];delete b[L]}delete n[_.id]}function R(_){for(const b in n){const L=n[b];if(L[_.id]===void 0)continue;const D=L[_.id];for(const N in D)h(D[N].object),delete D[N];delete L[_.id]}}function A(){y(),r=!0,o!==s&&(o=s,l(o.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:y,dispose:P,releaseStatesOfGeometry:C,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:p,disableUnusedAttributes:w}}function jp(i,t,e){let n;function s(l){n=l}function o(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function r(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)r(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Qp(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(R){return!(R!==In&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const A=R===ao&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==ei&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Fn&&!A)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:w,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:P,maxSamples:C}}function t0(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new Ci,a=new _e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||o&&!p)o?h(null):l();else{const w=o?0:n,M=w*4;let v=m.clippingState||null;c.value=v,v=h(g,d,M,f);for(let P=0;P!==M;++P)v[P]=e[P];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const x=u!==null?u.length:0;let p=null;if(x!==0){if(p=c.value,g!==!0||p===null){const m=f+x*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,v=f;M!==x;++M,v+=4)r.copy(u[M]).applyMatrix4(w,a),r.normal.toArray(p,v),p[v+3]=r.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function e0(i){let t=new WeakMap;function e(r,a){return a===fa?r.mapping=Ms:a===pa&&(r.mapping=ws),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===fa||a===pa)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new ud(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}class Sh extends Mh{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ls=4,jc=[.125,.215,.35,.446,.526,.582],Li=20,Br=new Sh,Qc=new pe;let Hr=null,kr=0,Gr=0,Vr=!1;const Ri=(1+Math.sqrt(5))/2,ns=1/Ri,tl=[new H(-Ri,ns,0),new H(Ri,ns,0),new H(-ns,0,Ri),new H(ns,0,Ri),new H(0,Ri,-ns),new H(0,Ri,ns),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)];class el{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Hr=this._renderer.getRenderTarget(),kr=this._renderer.getActiveCubeFace(),Gr=this._renderer.getActiveMipmapLevel(),Vr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=il(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Hr,kr,Gr),this._renderer.xr.enabled=Vr,t.scissorTest=!1,Lo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ms||t.mapping===ws?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Hr=this._renderer.getRenderTarget(),kr=this._renderer.getActiveCubeFace(),Gr=this._renderer.getActiveMipmapLevel(),Vr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:On,minFilter:On,generateMipmaps:!1,type:ao,format:In,colorSpace:As,depthBuffer:!1},s=nl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nl(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=n0(o)),this._blurMaterial=i0(o,t,e)}return s}_compileMaterial(t){const e=new E(this._lodPlanes[0],t);this._renderer.compile(e,Br)}_sceneToCubeUV(t,e,n,s){const a=new dn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Qc),h.toneMapping=ui,h.autoClear=!1;const f=new Ps({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),g=new E(new F,f);let x=!1;const p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,x=!0):(f.color.copy(Qc),x=!0);for(let m=0;m<6;m++){const w=m%3;w===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):w===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));const M=this._cubeSize;Lo(s,w*M,m>2?M:0,M,M),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ms||t.mapping===ws;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=sl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=il());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new E(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;Lo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,Br)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=tl[(s-o-1)%tl.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new E(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*Li-1),x=o/g,p=isFinite(o)?1+Math.floor(h*x):Li;p>Li&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Li}`);const m=[];let w=0;for(let R=0;R<Li;++R){const A=R/x,y=Math.exp(-A*A/2);m.push(y),R===0?w+=y:R<p&&(w+=2*y)}for(let R=0;R<m.length;R++)m[R]=m[R]/w;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;const v=this._sizeLods[s],P=3*v*(s>M-ls?s-M+ls:0),C=4*(this._cubeSize-v);Lo(e,P,C,3*v,2*v),c.setRenderTarget(e),c.render(u,Br)}}function n0(i){const t=[],e=[],n=[];let s=i;const o=i-ls+1+jc.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>i-ls?c=jc[r-i+ls-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,p=2,m=1,w=new Float32Array(x*g*f),M=new Float32Array(p*g*f),v=new Float32Array(m*g*f);for(let C=0;C<f;C++){const R=C%3*2/3-1,A=C>2?0:-1,y=[R,A,0,R+2/3,A,0,R+2/3,A+1,0,R,A,0,R+2/3,A+1,0,R,A+1,0];w.set(y,x*g*C),M.set(d,p*g*C);const _=[C,C,C,C,C,C];v.set(_,m*g*C)}const P=new Le;P.setAttribute("position",new Ze(w,x)),P.setAttribute("uv",new Ze(M,p)),P.setAttribute("faceIndex",new Ze(v,m)),t.push(P),s>ls&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function nl(i,t,e){const n=new Oi(i,t,e);return n.texture.mapping=or,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Lo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function i0(i,t,e){const n=new Float32Array(Li),s=new H(0,1,0);return new _i({name:"SphericalGaussianBlur",defines:{n:Li,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:dc(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function il(){return new _i({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dc(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function sl(){return new _i({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function dc(){return`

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
	`}function s0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===fa||c===pa,h=c===Ms||c===ws;if(l||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new el(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new el(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function o0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Xs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function r0(i,t,e,n){const s={},o=new WeakMap;function r(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const x=d.morphAttributes[g];for(let p=0,m=x.length;p<m;p++)t.remove(x[p])}d.removeEventListener("dispose",r),delete s[d.id];const f=o.get(d);f&&(t.remove(f),o.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const g in d)t.update(d[g],i.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const x=f[g];for(let p=0,m=x.length;p<m;p++)t.update(x[p],i.ARRAY_BUFFER)}}function l(u){const d=[],f=u.index,g=u.attributes.position;let x=0;if(f!==null){const w=f.array;x=f.version;for(let M=0,v=w.length;M<v;M+=3){const P=w[M+0],C=w[M+1],R=w[M+2];d.push(P,C,C,R,R,P)}}else if(g!==void 0){const w=g.array;x=g.version;for(let M=0,v=w.length/3-1;M<v;M+=3){const P=M+0,C=M+1,R=M+2;d.push(P,C,C,R,R,P)}}else return;const p=new(dh(d)?_h:xh)(d,1);p.version=x;const m=o.get(u);m&&t.remove(m),o.set(u,p)}function h(u){const d=o.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return o.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function a0(i,t,e){let n;function s(d){n=d}let o,r;function a(d){o=d.type,r=d.bytesPerElement}function c(d,f){i.drawElements(n,f,o,d*r),e.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,o,d*r,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];e.update(p,n,1)}function u(d,f,g,x){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)l(d[m]/r,f[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,o,d,0,x,0,g);let m=0;for(let w=0;w<g;w++)m+=f[w]*x[w];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function c0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function l0(i,t,e){const n=new WeakMap,s=new Ue;function o(r,a,c){const l=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let _=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",_)};var f=_;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],w=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),x===!0&&(v=2),p===!0&&(v=3);let P=a.attributes.position.count*v,C=1;P>t.maxTextureSize&&(C=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const R=new Float32Array(P*C*4*u),A=new ph(R,P,C,u);A.type=Fn,A.needsUpdate=!0;const y=v*4;for(let b=0;b<u;b++){const L=m[b],D=w[b],N=M[b],z=P*C*4*b;for(let k=0;k<L.count;k++){const j=k*y;g===!0&&(s.fromBufferAttribute(L,k),R[z+j+0]=s.x,R[z+j+1]=s.y,R[z+j+2]=s.z,R[z+j+3]=0),x===!0&&(s.fromBufferAttribute(D,k),R[z+j+4]=s.x,R[z+j+5]=s.y,R[z+j+6]=s.z,R[z+j+7]=0),p===!0&&(s.fromBufferAttribute(N,k),R[z+j+8]=s.x,R[z+j+9]=s.y,R[z+j+10]=s.z,R[z+j+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:A,size:new ft(P,C)},n.set(a,d),a.addEventListener("dispose",_)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let g=0;for(let p=0;p<l.length;p++)g+=l[p];const x=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:o}}function h0(i,t,e,n){let s=new WeakMap;function o(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}class Eh extends sn{constructor(t,e,n,s,o,r,a,c,l,h=fs){if(h!==fs&&h!==Ss)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===fs&&(n=Ni),n===void 0&&h===Ss&&(n=ys),super(null,s,o,r,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:pn,this.minFilter=c!==void 0?c:pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const bh=new sn,ol=new Eh(1,1),Th=new ph,Ah=new Ju,Ch=new wh,rl=[],al=[],cl=new Float32Array(16),ll=new Float32Array(9),hl=new Float32Array(4);function Is(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=rl[s];if(o===void 0&&(o=new Float32Array(s),rl[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function We(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Xe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ar(i,t){let e=al[t];e===void 0&&(e=new Int32Array(t),al[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function u0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function d0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2fv(this.addr,t),Xe(e,t)}}function f0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;i.uniform3fv(this.addr,t),Xe(e,t)}}function p0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4fv(this.addr,t),Xe(e,t)}}function m0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;hl.set(n),i.uniformMatrix2fv(this.addr,!1,hl),Xe(e,n)}}function g0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;ll.set(n),i.uniformMatrix3fv(this.addr,!1,ll),Xe(e,n)}}function x0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;cl.set(n),i.uniformMatrix4fv(this.addr,!1,cl),Xe(e,n)}}function _0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function v0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2iv(this.addr,t),Xe(e,t)}}function M0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3iv(this.addr,t),Xe(e,t)}}function w0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4iv(this.addr,t),Xe(e,t)}}function y0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function S0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2uiv(this.addr,t),Xe(e,t)}}function E0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3uiv(this.addr,t),Xe(e,t)}}function b0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4uiv(this.addr,t),Xe(e,t)}}function T0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(ol.compareFunction=uh,o=ol):o=bh,e.setTexture2D(t||o,s)}function A0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ah,s)}function C0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ch,s)}function R0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Th,s)}function P0(i){switch(i){case 5126:return u0;case 35664:return d0;case 35665:return f0;case 35666:return p0;case 35674:return m0;case 35675:return g0;case 35676:return x0;case 5124:case 35670:return _0;case 35667:case 35671:return v0;case 35668:case 35672:return M0;case 35669:case 35673:return w0;case 5125:return y0;case 36294:return S0;case 36295:return E0;case 36296:return b0;case 35678:case 36198:case 36298:case 36306:case 35682:return T0;case 35679:case 36299:case 36307:return A0;case 35680:case 36300:case 36308:case 36293:return C0;case 36289:case 36303:case 36311:case 36292:return R0}}function I0(i,t){i.uniform1fv(this.addr,t)}function L0(i,t){const e=Is(t,this.size,2);i.uniform2fv(this.addr,e)}function D0(i,t){const e=Is(t,this.size,3);i.uniform3fv(this.addr,e)}function z0(i,t){const e=Is(t,this.size,4);i.uniform4fv(this.addr,e)}function U0(i,t){const e=Is(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function N0(i,t){const e=Is(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function O0(i,t){const e=Is(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function F0(i,t){i.uniform1iv(this.addr,t)}function B0(i,t){i.uniform2iv(this.addr,t)}function H0(i,t){i.uniform3iv(this.addr,t)}function k0(i,t){i.uniform4iv(this.addr,t)}function G0(i,t){i.uniform1uiv(this.addr,t)}function V0(i,t){i.uniform2uiv(this.addr,t)}function W0(i,t){i.uniform3uiv(this.addr,t)}function X0(i,t){i.uniform4uiv(this.addr,t)}function Y0(i,t,e){const n=this.cache,s=t.length,o=ar(e,s);We(n,o)||(i.uniform1iv(this.addr,o),Xe(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||bh,o[r])}function q0(i,t,e){const n=this.cache,s=t.length,o=ar(e,s);We(n,o)||(i.uniform1iv(this.addr,o),Xe(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||Ah,o[r])}function Z0(i,t,e){const n=this.cache,s=t.length,o=ar(e,s);We(n,o)||(i.uniform1iv(this.addr,o),Xe(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||Ch,o[r])}function J0(i,t,e){const n=this.cache,s=t.length,o=ar(e,s);We(n,o)||(i.uniform1iv(this.addr,o),Xe(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Th,o[r])}function K0(i){switch(i){case 5126:return I0;case 35664:return L0;case 35665:return D0;case 35666:return z0;case 35674:return U0;case 35675:return N0;case 35676:return O0;case 5124:case 35670:return F0;case 35667:case 35671:return B0;case 35668:case 35672:return H0;case 35669:case 35673:return k0;case 5125:return G0;case 36294:return V0;case 36295:return W0;case 36296:return X0;case 35678:case 36198:case 36298:case 36306:case 35682:return Y0;case 35679:case 36299:case 36307:return q0;case 35680:case 36300:case 36308:case 36293:return Z0;case 36289:case 36303:case 36311:case 36292:return J0}}class $0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=P0(e.type)}}class j0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=K0(e.type)}}class Q0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const Wr=/(\w+)(\])?(\[|\.)?/g;function ul(i,t){i.seq.push(t),i.map[t.id]=t}function tm(i,t,e){const n=i.name,s=n.length;for(Wr.lastIndex=0;;){const o=Wr.exec(n),r=Wr.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){ul(e,l===void 0?new $0(a,i,t):new j0(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Q0(a),ul(e,u)),e=u}}}class Ko{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);tm(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function dl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const em=37297;let nm=0;function im(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const fl=new _e;function sm(i){Te._getMatrix(fl,Te.workingColorSpace,i);const t=`mat3( ${fl.elements.map(e=>e.toFixed(4))} )`;switch(Te.getTransfer(i)){case rr:return[t,"LinearTransferOETF"];case De:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function pl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+im(i.getShaderSource(t),r)}else return s}function om(i,t){const e=sm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function rm(i,t){let e;switch(t){case yu:e="Linear";break;case Su:e="Reinhard";break;case Eu:e="Cineon";break;case bu:e="ACESFilmic";break;case Au:e="AgX";break;case Cu:e="Neutral";break;case Tu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Do=new H;function am(){Te.getLuminanceCoefficients(Do);const i=Do.x.toFixed(4),t=Do.y.toFixed(4),e=Do.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ys).join(`
`)}function lm(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function hm(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function Ys(i){return i!==""}function ml(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function gl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const um=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wa(i){return i.replace(um,fm)}const dm=new Map;function fm(i,t){let e=Me[t];if(e===void 0){const n=dm.get(t);if(n!==void 0)e=Me[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Wa(e)}const pm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xl(i){return i.replace(pm,mm)}function mm(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function _l(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function gm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===$l?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===jl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Kn&&(t="SHADOWMAP_TYPE_VSM"),t}function xm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ms:case ws:t="ENVMAP_TYPE_CUBE";break;case or:t="ENVMAP_TYPE_CUBE_UV";break}return t}function _m(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ws:t="ENVMAP_MODE_REFRACTION";break}return t}function vm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ql:t="ENVMAP_BLENDING_MULTIPLY";break;case Mu:t="ENVMAP_BLENDING_MIX";break;case wu:t="ENVMAP_BLENDING_ADD";break}return t}function Mm(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function wm(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=gm(e),l=xm(e),h=_m(e),u=vm(e),d=Mm(e),f=cm(e),g=lm(o),x=s.createProgram();let p,m,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ys).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ys).join(`
`),m.length>0&&(m+=`
`)):(p=[_l(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ys).join(`
`),m=[_l(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ui?"#define TONE_MAPPING":"",e.toneMapping!==ui?Me.tonemapping_pars_fragment:"",e.toneMapping!==ui?rm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Me.colorspace_pars_fragment,om("linearToOutputTexel",e.outputColorSpace),am(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ys).join(`
`)),r=Wa(r),r=ml(r,e),r=gl(r,e),a=Wa(a),a=ml(a,e),a=gl(a,e),r=xl(r),a=xl(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=w+p+r,v=w+m+a,P=dl(s,s.VERTEX_SHADER,M),C=dl(s,s.FRAGMENT_SHADER,v);s.attachShader(x,P),s.attachShader(x,C),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(b){if(i.debug.checkShaderErrors){const L=s.getProgramInfoLog(x).trim(),D=s.getShaderInfoLog(P).trim(),N=s.getShaderInfoLog(C).trim();let z=!0,k=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,P,C);else{const j=pl(s,P,"vertex"),W=pl(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+L+`
`+j+`
`+W)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(D===""||N==="")&&(k=!1);k&&(b.diagnostics={runnable:z,programLog:L,vertexShader:{log:D,prefix:p},fragmentShader:{log:N,prefix:m}})}s.deleteShader(P),s.deleteShader(C),A=new Ko(s,x),y=hm(s,x)}let A;this.getUniforms=function(){return A===void 0&&R(this),A};let y;this.getAttributes=function(){return y===void 0&&R(this),y};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(x,em)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=nm++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=C,this}let ym=0;class Sm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Em(t),e.set(t,n)),n}}class Em{constructor(t){this.id=ym++,this.code=t,this.usedTimes=0}}function bm(i,t,e,n,s,o,r){const a=new hc,c=new Sm,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,_,b,L,D){const N=L.fog,z=D.geometry,k=y.isMeshStandardMaterial?L.environment:null,j=(y.isMeshStandardMaterial?e:t).get(y.envMap||k),W=j&&j.mapping===or?j.image.height:null,xt=g[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const yt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,St=yt!==void 0?yt.length:0;let Pt=0;z.morphAttributes.position!==void 0&&(Pt=1),z.morphAttributes.normal!==void 0&&(Pt=2),z.morphAttributes.color!==void 0&&(Pt=3);let ie,ot,ct,ut;if(xt){const st=zn[xt];ie=st.vertexShader,ot=st.fragmentShader}else ie=y.vertexShader,ot=y.fragmentShader,c.update(y),ct=c.getVertexShaderID(y),ut=c.getFragmentShaderID(y);const gt=i.getRenderTarget(),rt=i.state.buffers.depth.getReversed(),ht=D.isInstancedMesh===!0,wt=D.isBatchedMesh===!0,It=!!y.map,B=!!y.matcap,q=!!j,U=!!y.aoMap,vt=!!y.lightMap,nt=!!y.bumpMap,Et=!!y.normalMap,mt=!!y.displacementMap,Lt=!!y.emissiveMap,Ct=!!y.metalnessMap,I=!!y.roughnessMap,S=y.anisotropy>0,Y=y.clearcoat>0,et=y.dispersion>0,pt=y.iridescence>0,it=y.sheen>0,zt=y.transmission>0,Rt=S&&!!y.anisotropyMap,Ut=Y&&!!y.clearcoatMap,me=Y&&!!y.clearcoatNormalMap,Tt=Y&&!!y.clearcoatRoughnessMap,qt=pt&&!!y.iridescenceMap,oe=pt&&!!y.iridescenceThicknessMap,ce=it&&!!y.sheenColorMap,kt=it&&!!y.sheenRoughnessMap,ge=!!y.specularMap,le=!!y.specularColorMap,Se=!!y.specularIntensityMap,Z=zt&&!!y.transmissionMap,Ot=zt&&!!y.thicknessMap,lt=!!y.gradientMap,Mt=!!y.alphaMap,Ft=y.alphaTest>0,O=!!y.alphaHash,Q=!!y.extensions;let tt=ui;y.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(tt=i.toneMapping);const at={shaderID:xt,shaderType:y.type,shaderName:y.name,vertexShader:ie,fragmentShader:ot,defines:y.defines,customVertexShaderID:ct,customFragmentShaderID:ut,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:wt,batchingColor:wt&&D._colorsTexture!==null,instancing:ht,instancingColor:ht&&D.instanceColor!==null,instancingMorph:ht&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:gt===null?i.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:As,alphaToCoverage:!!y.alphaToCoverage,map:It,matcap:B,envMap:q,envMapMode:q&&j.mapping,envMapCubeUVHeight:W,aoMap:U,lightMap:vt,bumpMap:nt,normalMap:Et,displacementMap:d&&mt,emissiveMap:Lt,normalMapObjectSpace:Et&&y.normalMapType===Lu,normalMapTangentSpace:Et&&y.normalMapType===hh,metalnessMap:Ct,roughnessMap:I,anisotropy:S,anisotropyMap:Rt,clearcoat:Y,clearcoatMap:Ut,clearcoatNormalMap:me,clearcoatRoughnessMap:Tt,dispersion:et,iridescence:pt,iridescenceMap:qt,iridescenceThicknessMap:oe,sheen:it,sheenColorMap:ce,sheenRoughnessMap:kt,specularMap:ge,specularColorMap:le,specularIntensityMap:Se,transmission:zt,transmissionMap:Z,thicknessMap:Ot,gradientMap:lt,opaque:y.transparent===!1&&y.blending===ds&&y.alphaToCoverage===!1,alphaMap:Mt,alphaTest:Ft,alphaHash:O,combine:y.combine,mapUv:It&&x(y.map.channel),aoMapUv:U&&x(y.aoMap.channel),lightMapUv:vt&&x(y.lightMap.channel),bumpMapUv:nt&&x(y.bumpMap.channel),normalMapUv:Et&&x(y.normalMap.channel),displacementMapUv:mt&&x(y.displacementMap.channel),emissiveMapUv:Lt&&x(y.emissiveMap.channel),metalnessMapUv:Ct&&x(y.metalnessMap.channel),roughnessMapUv:I&&x(y.roughnessMap.channel),anisotropyMapUv:Rt&&x(y.anisotropyMap.channel),clearcoatMapUv:Ut&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:me&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:qt&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:kt&&x(y.sheenRoughnessMap.channel),specularMapUv:ge&&x(y.specularMap.channel),specularColorMapUv:le&&x(y.specularColorMap.channel),specularIntensityMapUv:Se&&x(y.specularIntensityMap.channel),transmissionMapUv:Z&&x(y.transmissionMap.channel),thicknessMapUv:Ot&&x(y.thicknessMap.channel),alphaMapUv:Mt&&x(y.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Et||S),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!z.attributes.uv&&(It||Mt),fog:!!N,useFog:y.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:rt,skinning:D.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:Pt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&b.length>0,shadowMapType:i.shadowMap.type,toneMapping:tt,decodeVideoTexture:It&&y.map.isVideoTexture===!0&&Te.getTransfer(y.map.colorSpace)===De,decodeVideoTextureEmissive:Lt&&y.emissiveMap.isVideoTexture===!0&&Te.getTransfer(y.emissiveMap.colorSpace)===De,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ce,flipSided:y.side===qe,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Q&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Q&&y.extensions.multiDraw===!0||wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return at.vertexUv1s=l.has(1),at.vertexUv2s=l.has(2),at.vertexUv3s=l.has(3),l.clear(),at}function m(y){const _=[];if(y.shaderID?_.push(y.shaderID):(_.push(y.customVertexShaderID),_.push(y.customFragmentShaderID)),y.defines!==void 0)for(const b in y.defines)_.push(b),_.push(y.defines[b]);return y.isRawShaderMaterial===!1&&(w(_,y),M(_,y),_.push(i.outputColorSpace)),_.push(y.customProgramCacheKey),_.join()}function w(y,_){y.push(_.precision),y.push(_.outputColorSpace),y.push(_.envMapMode),y.push(_.envMapCubeUVHeight),y.push(_.mapUv),y.push(_.alphaMapUv),y.push(_.lightMapUv),y.push(_.aoMapUv),y.push(_.bumpMapUv),y.push(_.normalMapUv),y.push(_.displacementMapUv),y.push(_.emissiveMapUv),y.push(_.metalnessMapUv),y.push(_.roughnessMapUv),y.push(_.anisotropyMapUv),y.push(_.clearcoatMapUv),y.push(_.clearcoatNormalMapUv),y.push(_.clearcoatRoughnessMapUv),y.push(_.iridescenceMapUv),y.push(_.iridescenceThicknessMapUv),y.push(_.sheenColorMapUv),y.push(_.sheenRoughnessMapUv),y.push(_.specularMapUv),y.push(_.specularColorMapUv),y.push(_.specularIntensityMapUv),y.push(_.transmissionMapUv),y.push(_.thicknessMapUv),y.push(_.combine),y.push(_.fogExp2),y.push(_.sizeAttenuation),y.push(_.morphTargetsCount),y.push(_.morphAttributeCount),y.push(_.numDirLights),y.push(_.numPointLights),y.push(_.numSpotLights),y.push(_.numSpotLightMaps),y.push(_.numHemiLights),y.push(_.numRectAreaLights),y.push(_.numDirLightShadows),y.push(_.numPointLightShadows),y.push(_.numSpotLightShadows),y.push(_.numSpotLightShadowsWithMaps),y.push(_.numLightProbes),y.push(_.shadowMapType),y.push(_.toneMapping),y.push(_.numClippingPlanes),y.push(_.numClipIntersection),y.push(_.depthPacking)}function M(y,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){const _=g[y.type];let b;if(_){const L=zn[_];b=ad.clone(L.uniforms)}else b=y.uniforms;return b}function P(y,_){let b;for(let L=0,D=h.length;L<D;L++){const N=h[L];if(N.cacheKey===_){b=N,++b.usedTimes;break}}return b===void 0&&(b=new wm(i,_,y,o),h.push(b)),b}function C(y){if(--y.usedTimes===0){const _=h.indexOf(y);h[_]=h[h.length-1],h.pop(),y.destroy()}}function R(y){c.remove(y)}function A(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:v,acquireProgram:P,releaseProgram:C,releaseShaderCache:R,programs:h,dispose:A}}function Tm(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function Am(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function vl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ml(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(u,d,f,g,x,p){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},i[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=x,m.group=p),t++,m}function a(u,d,f,g,x,p){const m=r(u,d,f,g,x,p);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function c(u,d,f,g,x,p){const m=r(u,d,f,g,x,p);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function l(u,d){e.length>1&&e.sort(u||Am),n.length>1&&n.sort(d||vl),s.length>1&&s.sort(d||vl)}function h(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:h,sort:l}}function Cm(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new Ml,i.set(n,[r])):s>=o.length?(r=new Ml,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function Rm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new pe};break;case"SpotLight":e={position:new H,direction:new H,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new pe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":e={color:new pe,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function Pm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Im=0;function Lm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Dm(i){const t=new Rm,e=Pm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new H);const s=new H,o=new Ie,r=new Ie;function a(l){let h=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,g=0,x=0,p=0,m=0,w=0,M=0,v=0,P=0,C=0,R=0;l.sort(Lm);for(let y=0,_=l.length;y<_;y++){const b=l[y],L=b.color,D=b.intensity,N=b.distance,z=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)h+=L.r*D,u+=L.g*D,d+=L.b*D;else if(b.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(b.sh.coefficients[k],D);R++}else if(b.isDirectionalLight){const k=t.get(b);if(k.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const j=b.shadow,W=e.get(b);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=z,n.directionalShadowMatrix[f]=b.shadow.matrix,w++}n.directional[f]=k,f++}else if(b.isSpotLight){const k=t.get(b);k.position.setFromMatrixPosition(b.matrixWorld),k.color.copy(L).multiplyScalar(D),k.distance=N,k.coneCos=Math.cos(b.angle),k.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),k.decay=b.decay,n.spot[x]=k;const j=b.shadow;if(b.map&&(n.spotLightMap[P]=b.map,P++,j.updateMatrices(b),b.castShadow&&C++),n.spotLightMatrix[x]=j.matrix,b.castShadow){const W=e.get(b);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=z,v++}x++}else if(b.isRectAreaLight){const k=t.get(b);k.color.copy(L).multiplyScalar(D),k.halfWidth.set(b.width*.5,0,0),k.halfHeight.set(0,b.height*.5,0),n.rectArea[p]=k,p++}else if(b.isPointLight){const k=t.get(b);if(k.color.copy(b.color).multiplyScalar(b.intensity),k.distance=b.distance,k.decay=b.decay,b.castShadow){const j=b.shadow,W=e.get(b);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,W.shadowCameraNear=j.camera.near,W.shadowCameraFar=j.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=b.shadow.matrix,M++}n.point[g]=k,g++}else if(b.isHemisphereLight){const k=t.get(b);k.skyColor.copy(b.color).multiplyScalar(D),k.groundColor.copy(b.groundColor).multiplyScalar(D),n.hemi[m]=k,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ht.LTC_FLOAT_1,n.rectAreaLTC2=Ht.LTC_FLOAT_2):(n.rectAreaLTC1=Ht.LTC_HALF_1,n.rectAreaLTC2=Ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const A=n.hash;(A.directionalLength!==f||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==p||A.hemiLength!==m||A.numDirectionalShadows!==w||A.numPointShadows!==M||A.numSpotShadows!==v||A.numSpotMaps!==P||A.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+P-C,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,A.directionalLength=f,A.pointLength=g,A.spotLength=x,A.rectAreaLength=p,A.hemiLength=m,A.numDirectionalShadows=w,A.numPointShadows=M,A.numSpotShadows=v,A.numSpotMaps=P,A.numLightProbes=R,n.version=Im++)}function c(l,h){let u=0,d=0,f=0,g=0,x=0;const p=h.matrixWorldInverse;for(let m=0,w=l.length;m<w;m++){const M=l[m];if(M.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),u++}else if(M.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),f++}else if(M.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),r.identity(),o.copy(M.matrixWorld),o.premultiply(p),r.extractRotation(o),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(r),v.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){const v=n.hemi[x];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(p),x++}}}return{setup:a,setupView:c,state:n}}function wl(i){const t=new Dm(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function zm(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new wl(i),t.set(s,[a])):o>=r.length?(a=new wl(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class Um extends Rs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Pu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Nm extends Rs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Om=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fm=`uniform sampler2D shadow_pass;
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
}`;function Bm(i,t,e){let n=new uc;const s=new ft,o=new ft,r=new Ue,a=new Um({depthPacking:Iu}),c=new Nm,l={},h=e.maxTextureSize,u={[xi]:qe,[qe]:xi,[Ce]:Ce},d=new _i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:Om,fragmentShader:Fm}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Le;g.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new E(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$l;let m=this.type;this.render=function(C,R,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||C.length===0)return;const y=i.getRenderTarget(),_=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),L=i.state;L.setBlending(hi),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const D=m!==Kn&&this.type===Kn,N=m===Kn&&this.type!==Kn;for(let z=0,k=C.length;z<k;z++){const j=C[z],W=j.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const xt=W.getFrameExtents();if(s.multiply(xt),o.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/xt.x),s.x=o.x*xt.x,W.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/xt.y),s.y=o.y*xt.y,W.mapSize.y=o.y)),W.map===null||D===!0||N===!0){const St=this.type!==Kn?{minFilter:pn,magFilter:pn}:{};W.map!==null&&W.map.dispose(),W.map=new Oi(s.x,s.y,St),W.map.texture.name=j.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();const yt=W.getViewportCount();for(let St=0;St<yt;St++){const Pt=W.getViewport(St);r.set(o.x*Pt.x,o.y*Pt.y,o.x*Pt.z,o.y*Pt.w),L.viewport(r),W.updateMatrices(j,St),n=W.getFrustum(),v(R,A,W.camera,j,this.type)}W.isPointLightShadow!==!0&&this.type===Kn&&w(W,A),W.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(y,_,b)};function w(C,R){const A=t.update(x);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Oi(s.x,s.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(R,null,A,d,x,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(R,null,A,f,x,null)}function M(C,R,A,y){let _=null;const b=A.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(b!==void 0)_=b;else if(_=A.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const L=_.uuid,D=R.uuid;let N=l[L];N===void 0&&(N={},l[L]=N);let z=N[D];z===void 0&&(z=_.clone(),N[D]=z,R.addEventListener("dispose",P)),_=z}if(_.visible=R.visible,_.wireframe=R.wireframe,y===Kn?_.side=R.shadowSide!==null?R.shadowSide:R.side:_.side=R.shadowSide!==null?R.shadowSide:u[R.side],_.alphaMap=R.alphaMap,_.alphaTest=R.alphaTest,_.map=R.map,_.clipShadows=R.clipShadows,_.clippingPlanes=R.clippingPlanes,_.clipIntersection=R.clipIntersection,_.displacementMap=R.displacementMap,_.displacementScale=R.displacementScale,_.displacementBias=R.displacementBias,_.wireframeLinewidth=R.wireframeLinewidth,_.linewidth=R.linewidth,A.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const L=i.properties.get(_);L.light=A}return _}function v(C,R,A,y,_){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&_===Kn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,C.matrixWorld);const D=t.update(C),N=C.material;if(Array.isArray(N)){const z=D.groups;for(let k=0,j=z.length;k<j;k++){const W=z[k],xt=N[W.materialIndex];if(xt&&xt.visible){const yt=M(C,xt,y,_);C.onBeforeShadow(i,C,R,A,D,yt,W),i.renderBufferDirect(A,null,D,yt,C,W),C.onAfterShadow(i,C,R,A,D,yt,W)}}}else if(N.visible){const z=M(C,N,y,_);C.onBeforeShadow(i,C,R,A,D,z,null),i.renderBufferDirect(A,null,D,z,C,null),C.onAfterShadow(i,C,R,A,D,z,null)}}const L=C.children;for(let D=0,N=L.length;D<N;D++)v(L[D],R,A,y,_)}function P(C){C.target.removeEventListener("dispose",P);for(const A in l){const y=l[A],_=C.target.uuid;_ in y&&(y[_].dispose(),delete y[_])}}}const Hm={[ra]:aa,[ca]:ua,[la]:da,[vs]:ha,[aa]:ra,[ua]:ca,[da]:la,[ha]:vs};function km(i,t){function e(){let Z=!1;const Ot=new Ue;let lt=null;const Mt=new Ue(0,0,0,0);return{setMask:function(Ft){lt!==Ft&&!Z&&(i.colorMask(Ft,Ft,Ft,Ft),lt=Ft)},setLocked:function(Ft){Z=Ft},setClear:function(Ft,O,Q,tt,at){at===!0&&(Ft*=tt,O*=tt,Q*=tt),Ot.set(Ft,O,Q,tt),Mt.equals(Ot)===!1&&(i.clearColor(Ft,O,Q,tt),Mt.copy(Ot))},reset:function(){Z=!1,lt=null,Mt.set(-1,0,0,0)}}}function n(){let Z=!1,Ot=!1,lt=null,Mt=null,Ft=null;return{setReversed:function(O){if(Ot!==O){const Q=t.get("EXT_clip_control");Ot?Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.ZERO_TO_ONE_EXT):Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.NEGATIVE_ONE_TO_ONE_EXT);const tt=Ft;Ft=null,this.setClear(tt)}Ot=O},getReversed:function(){return Ot},setTest:function(O){O?gt(i.DEPTH_TEST):rt(i.DEPTH_TEST)},setMask:function(O){lt!==O&&!Z&&(i.depthMask(O),lt=O)},setFunc:function(O){if(Ot&&(O=Hm[O]),Mt!==O){switch(O){case ra:i.depthFunc(i.NEVER);break;case aa:i.depthFunc(i.ALWAYS);break;case ca:i.depthFunc(i.LESS);break;case vs:i.depthFunc(i.LEQUAL);break;case la:i.depthFunc(i.EQUAL);break;case ha:i.depthFunc(i.GEQUAL);break;case ua:i.depthFunc(i.GREATER);break;case da:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=O}},setLocked:function(O){Z=O},setClear:function(O){Ft!==O&&(Ot&&(O=1-O),i.clearDepth(O),Ft=O)},reset:function(){Z=!1,lt=null,Mt=null,Ft=null,Ot=!1}}}function s(){let Z=!1,Ot=null,lt=null,Mt=null,Ft=null,O=null,Q=null,tt=null,at=null;return{setTest:function(st){Z||(st?gt(i.STENCIL_TEST):rt(i.STENCIL_TEST))},setMask:function(st){Ot!==st&&!Z&&(i.stencilMask(st),Ot=st)},setFunc:function(st,bt,Qt){(lt!==st||Mt!==bt||Ft!==Qt)&&(i.stencilFunc(st,bt,Qt),lt=st,Mt=bt,Ft=Qt)},setOp:function(st,bt,Qt){(O!==st||Q!==bt||tt!==Qt)&&(i.stencilOp(st,bt,Qt),O=st,Q=bt,tt=Qt)},setLocked:function(st){Z=st},setClear:function(st){at!==st&&(i.clearStencil(st),at=st)},reset:function(){Z=!1,Ot=null,lt=null,Mt=null,Ft=null,O=null,Q=null,tt=null,at=null}}}const o=new e,r=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,x=!1,p=null,m=null,w=null,M=null,v=null,P=null,C=null,R=new pe(0,0,0),A=0,y=!1,_=null,b=null,L=null,D=null,N=null;const z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,j=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=j>=2);let xt=null,yt={};const St=i.getParameter(i.SCISSOR_BOX),Pt=i.getParameter(i.VIEWPORT),ie=new Ue().fromArray(St),ot=new Ue().fromArray(Pt);function ct(Z,Ot,lt,Mt){const Ft=new Uint8Array(4),O=i.createTexture();i.bindTexture(Z,O),i.texParameteri(Z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Q=0;Q<lt;Q++)Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?i.texImage3D(Ot,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,Ft):i.texImage2D(Ot+Q,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ft);return O}const ut={};ut[i.TEXTURE_2D]=ct(i.TEXTURE_2D,i.TEXTURE_2D,1),ut[i.TEXTURE_CUBE_MAP]=ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[i.TEXTURE_2D_ARRAY]=ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ut[i.TEXTURE_3D]=ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),gt(i.DEPTH_TEST),r.setFunc(vs),nt(!1),Et(Tc),gt(i.CULL_FACE),U(hi);function gt(Z){h[Z]!==!0&&(i.enable(Z),h[Z]=!0)}function rt(Z){h[Z]!==!1&&(i.disable(Z),h[Z]=!1)}function ht(Z,Ot){return u[Z]!==Ot?(i.bindFramebuffer(Z,Ot),u[Z]=Ot,Z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Ot),Z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Ot),!0):!1}function wt(Z,Ot){let lt=f,Mt=!1;if(Z){lt=d.get(Ot),lt===void 0&&(lt=[],d.set(Ot,lt));const Ft=Z.textures;if(lt.length!==Ft.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let O=0,Q=Ft.length;O<Q;O++)lt[O]=i.COLOR_ATTACHMENT0+O;lt.length=Ft.length,Mt=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(lt)}function It(Z){return g!==Z?(i.useProgram(Z),g=Z,!0):!1}const B={[Ii]:i.FUNC_ADD,[iu]:i.FUNC_SUBTRACT,[su]:i.FUNC_REVERSE_SUBTRACT};B[ou]=i.MIN,B[ru]=i.MAX;const q={[au]:i.ZERO,[cu]:i.ONE,[lu]:i.SRC_COLOR,[sa]:i.SRC_ALPHA,[mu]:i.SRC_ALPHA_SATURATE,[fu]:i.DST_COLOR,[uu]:i.DST_ALPHA,[hu]:i.ONE_MINUS_SRC_COLOR,[oa]:i.ONE_MINUS_SRC_ALPHA,[pu]:i.ONE_MINUS_DST_COLOR,[du]:i.ONE_MINUS_DST_ALPHA,[gu]:i.CONSTANT_COLOR,[xu]:i.ONE_MINUS_CONSTANT_COLOR,[_u]:i.CONSTANT_ALPHA,[vu]:i.ONE_MINUS_CONSTANT_ALPHA};function U(Z,Ot,lt,Mt,Ft,O,Q,tt,at,st){if(Z===hi){x===!0&&(rt(i.BLEND),x=!1);return}if(x===!1&&(gt(i.BLEND),x=!0),Z!==nu){if(Z!==p||st!==y){if((m!==Ii||v!==Ii)&&(i.blendEquation(i.FUNC_ADD),m=Ii,v=Ii),st)switch(Z){case ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ac:i.blendFunc(i.ONE,i.ONE);break;case Cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}else switch(Z){case ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ac:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}w=null,M=null,P=null,C=null,R.set(0,0,0),A=0,p=Z,y=st}return}Ft=Ft||Ot,O=O||lt,Q=Q||Mt,(Ot!==m||Ft!==v)&&(i.blendEquationSeparate(B[Ot],B[Ft]),m=Ot,v=Ft),(lt!==w||Mt!==M||O!==P||Q!==C)&&(i.blendFuncSeparate(q[lt],q[Mt],q[O],q[Q]),w=lt,M=Mt,P=O,C=Q),(tt.equals(R)===!1||at!==A)&&(i.blendColor(tt.r,tt.g,tt.b,at),R.copy(tt),A=at),p=Z,y=!1}function vt(Z,Ot){Z.side===Ce?rt(i.CULL_FACE):gt(i.CULL_FACE);let lt=Z.side===qe;Ot&&(lt=!lt),nt(lt),Z.blending===ds&&Z.transparent===!1?U(hi):U(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),r.setFunc(Z.depthFunc),r.setTest(Z.depthTest),r.setMask(Z.depthWrite),o.setMask(Z.colorWrite);const Mt=Z.stencilWrite;a.setTest(Mt),Mt&&(a.setMask(Z.stencilWriteMask),a.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),a.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),Lt(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?gt(i.SAMPLE_ALPHA_TO_COVERAGE):rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function nt(Z){_!==Z&&(Z?i.frontFace(i.CW):i.frontFace(i.CCW),_=Z)}function Et(Z){Z!==tu?(gt(i.CULL_FACE),Z!==b&&(Z===Tc?i.cullFace(i.BACK):Z===eu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):rt(i.CULL_FACE),b=Z}function mt(Z){Z!==L&&(k&&i.lineWidth(Z),L=Z)}function Lt(Z,Ot,lt){Z?(gt(i.POLYGON_OFFSET_FILL),(D!==Ot||N!==lt)&&(i.polygonOffset(Ot,lt),D=Ot,N=lt)):rt(i.POLYGON_OFFSET_FILL)}function Ct(Z){Z?gt(i.SCISSOR_TEST):rt(i.SCISSOR_TEST)}function I(Z){Z===void 0&&(Z=i.TEXTURE0+z-1),xt!==Z&&(i.activeTexture(Z),xt=Z)}function S(Z,Ot,lt){lt===void 0&&(xt===null?lt=i.TEXTURE0+z-1:lt=xt);let Mt=yt[lt];Mt===void 0&&(Mt={type:void 0,texture:void 0},yt[lt]=Mt),(Mt.type!==Z||Mt.texture!==Ot)&&(xt!==lt&&(i.activeTexture(lt),xt=lt),i.bindTexture(Z,Ot||ut[Z]),Mt.type=Z,Mt.texture=Ot)}function Y(){const Z=yt[xt];Z!==void 0&&Z.type!==void 0&&(i.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function et(){try{i.compressedTexImage2D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function pt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function it(){try{i.texSubImage2D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function zt(){try{i.texSubImage3D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Rt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Ut(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function me(){try{i.texStorage2D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Tt(){try{i.texStorage3D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function qt(){try{i.texImage2D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function oe(){try{i.texImage3D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ce(Z){ie.equals(Z)===!1&&(i.scissor(Z.x,Z.y,Z.z,Z.w),ie.copy(Z))}function kt(Z){ot.equals(Z)===!1&&(i.viewport(Z.x,Z.y,Z.z,Z.w),ot.copy(Z))}function ge(Z,Ot){let lt=l.get(Ot);lt===void 0&&(lt=new WeakMap,l.set(Ot,lt));let Mt=lt.get(Z);Mt===void 0&&(Mt=i.getUniformBlockIndex(Ot,Z.name),lt.set(Z,Mt))}function le(Z,Ot){const Mt=l.get(Ot).get(Z);c.get(Ot)!==Mt&&(i.uniformBlockBinding(Ot,Mt,Z.__bindingPointIndex),c.set(Ot,Mt))}function Se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},xt=null,yt={},u={},d=new WeakMap,f=[],g=null,x=!1,p=null,m=null,w=null,M=null,v=null,P=null,C=null,R=new pe(0,0,0),A=0,y=!1,_=null,b=null,L=null,D=null,N=null,ie.set(0,0,i.canvas.width,i.canvas.height),ot.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:gt,disable:rt,bindFramebuffer:ht,drawBuffers:wt,useProgram:It,setBlending:U,setMaterial:vt,setFlipSided:nt,setCullFace:Et,setLineWidth:mt,setPolygonOffset:Lt,setScissorTest:Ct,activeTexture:I,bindTexture:S,unbindTexture:Y,compressedTexImage2D:et,compressedTexImage3D:pt,texImage2D:qt,texImage3D:oe,updateUBOMapping:ge,uniformBlockBinding:le,texStorage2D:me,texStorage3D:Tt,texSubImage2D:it,texSubImage3D:zt,compressedTexSubImage2D:Rt,compressedTexSubImage3D:Ut,scissor:ce,viewport:kt,reset:Se}}function yl(i,t,e,n){const s=Gm(n);switch(e){case sh:return i*t;case rh:return i*t;case ah:return i*t*2;case rc:return i*t/s.components*s.byteLength;case ac:return i*t/s.components*s.byteLength;case ch:return i*t*2/s.components*s.byteLength;case cc:return i*t*2/s.components*s.byteLength;case oh:return i*t*3/s.components*s.byteLength;case In:return i*t*4/s.components*s.byteLength;case lc:return i*t*4/s.components*s.byteLength;case Xo:case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qo:case Zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xa:case va:return Math.max(i,16)*Math.max(t,8)/4;case ga:case _a:return Math.max(i,8)*Math.max(t,8)/2;case Ma:case wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ea:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ba:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ta:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Aa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ca:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ra:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Pa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ia:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case La:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Da:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case za:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ua:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Na:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Jo:case Oa:case Fa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case lh:case Ba:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ha:case ka:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Gm(i){switch(i){case ei:case eh:return{byteLength:1,components:1};case eo:case nh:case ao:return{byteLength:2,components:1};case sc:case oc:return{byteLength:2,components:4};case Ni:case ic:case Fn:return{byteLength:4,components:1};case ih:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Vm(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ft,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,S){return f?new OffscreenCanvas(I,S):Qo("canvas")}function x(I,S,Y){let et=1;const pt=Ct(I);if((pt.width>Y||pt.height>Y)&&(et=Y/Math.max(pt.width,pt.height)),et<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const it=Math.floor(et*pt.width),zt=Math.floor(et*pt.height);u===void 0&&(u=g(it,zt));const Rt=S?g(it,zt):u;return Rt.width=it,Rt.height=zt,Rt.getContext("2d").drawImage(I,0,0,it,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+it+"x"+zt+")."),Rt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),I;return I}function p(I){return I.generateMipmaps}function m(I){i.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(I,S,Y,et,pt=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let it=S;if(S===i.RED&&(Y===i.FLOAT&&(it=i.R32F),Y===i.HALF_FLOAT&&(it=i.R16F),Y===i.UNSIGNED_BYTE&&(it=i.R8)),S===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(it=i.R8UI),Y===i.UNSIGNED_SHORT&&(it=i.R16UI),Y===i.UNSIGNED_INT&&(it=i.R32UI),Y===i.BYTE&&(it=i.R8I),Y===i.SHORT&&(it=i.R16I),Y===i.INT&&(it=i.R32I)),S===i.RG&&(Y===i.FLOAT&&(it=i.RG32F),Y===i.HALF_FLOAT&&(it=i.RG16F),Y===i.UNSIGNED_BYTE&&(it=i.RG8)),S===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(it=i.RG8UI),Y===i.UNSIGNED_SHORT&&(it=i.RG16UI),Y===i.UNSIGNED_INT&&(it=i.RG32UI),Y===i.BYTE&&(it=i.RG8I),Y===i.SHORT&&(it=i.RG16I),Y===i.INT&&(it=i.RG32I)),S===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(it=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(it=i.RGB16UI),Y===i.UNSIGNED_INT&&(it=i.RGB32UI),Y===i.BYTE&&(it=i.RGB8I),Y===i.SHORT&&(it=i.RGB16I),Y===i.INT&&(it=i.RGB32I)),S===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),Y===i.UNSIGNED_INT&&(it=i.RGBA32UI),Y===i.BYTE&&(it=i.RGBA8I),Y===i.SHORT&&(it=i.RGBA16I),Y===i.INT&&(it=i.RGBA32I)),S===i.RGB&&Y===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),S===i.RGBA){const zt=pt?rr:Te.getTransfer(et);Y===i.FLOAT&&(it=i.RGBA32F),Y===i.HALF_FLOAT&&(it=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(it=zt===De?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function v(I,S){let Y;return I?S===null||S===Ni||S===ys?Y=i.DEPTH24_STENCIL8:S===Fn?Y=i.DEPTH32F_STENCIL8:S===eo&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ni||S===ys?Y=i.DEPTH_COMPONENT24:S===Fn?Y=i.DEPTH_COMPONENT32F:S===eo&&(Y=i.DEPTH_COMPONENT16),Y}function P(I,S){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==pn&&I.minFilter!==On?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function C(I){const S=I.target;S.removeEventListener("dispose",C),A(S),S.isVideoTexture&&h.delete(S)}function R(I){const S=I.target;S.removeEventListener("dispose",R),_(S)}function A(I){const S=n.get(I);if(S.__webglInit===void 0)return;const Y=I.source,et=d.get(Y);if(et){const pt=et[S.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&y(I),Object.keys(et).length===0&&d.delete(Y)}n.remove(I)}function y(I){const S=n.get(I);i.deleteTexture(S.__webglTexture);const Y=I.source,et=d.get(Y);delete et[S.__cacheKey],r.memory.textures--}function _(I){const S=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(S.__webglFramebuffer[et]))for(let pt=0;pt<S.__webglFramebuffer[et].length;pt++)i.deleteFramebuffer(S.__webglFramebuffer[et][pt]);else i.deleteFramebuffer(S.__webglFramebuffer[et]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[et])}else{if(Array.isArray(S.__webglFramebuffer))for(let et=0;et<S.__webglFramebuffer.length;et++)i.deleteFramebuffer(S.__webglFramebuffer[et]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let et=0;et<S.__webglColorRenderbuffer.length;et++)S.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[et]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const Y=I.textures;for(let et=0,pt=Y.length;et<pt;et++){const it=n.get(Y[et]);it.__webglTexture&&(i.deleteTexture(it.__webglTexture),r.memory.textures--),n.remove(Y[et])}n.remove(I)}let b=0;function L(){b=0}function D(){const I=b;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),b+=1,I}function N(I){const S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function z(I,S){const Y=n.get(I);if(I.isVideoTexture&&mt(I),I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){const et=I.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ot(Y,I,S);return}}e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+S)}function k(I,S){const Y=n.get(I);if(I.version>0&&Y.__version!==I.version){ot(Y,I,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+S)}function j(I,S){const Y=n.get(I);if(I.version>0&&Y.__version!==I.version){ot(Y,I,S);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+S)}function W(I,S){const Y=n.get(I);if(I.version>0&&Y.__version!==I.version){ct(Y,I,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+S)}const xt={[nn]:i.REPEAT,[Di]:i.CLAMP_TO_EDGE,[ma]:i.MIRRORED_REPEAT},yt={[pn]:i.NEAREST,[Ru]:i.NEAREST_MIPMAP_NEAREST,[fo]:i.NEAREST_MIPMAP_LINEAR,[On]:i.LINEAR,[gr]:i.LINEAR_MIPMAP_NEAREST,[zi]:i.LINEAR_MIPMAP_LINEAR},St={[Du]:i.NEVER,[Bu]:i.ALWAYS,[zu]:i.LESS,[uh]:i.LEQUAL,[Uu]:i.EQUAL,[Fu]:i.GEQUAL,[Nu]:i.GREATER,[Ou]:i.NOTEQUAL};function Pt(I,S){if(S.type===Fn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===On||S.magFilter===gr||S.magFilter===fo||S.magFilter===zi||S.minFilter===On||S.minFilter===gr||S.minFilter===fo||S.minFilter===zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,xt[S.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,xt[S.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,xt[S.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,yt[S.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,yt[S.minFilter]),S.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,St[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===pn||S.minFilter!==fo&&S.minFilter!==zi||S.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ie(I,S){let Y=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",C));const et=S.source;let pt=d.get(et);pt===void 0&&(pt={},d.set(et,pt));const it=N(S);if(it!==I.__cacheKey){pt[it]===void 0&&(pt[it]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,Y=!0),pt[it].usedTimes++;const zt=pt[I.__cacheKey];zt!==void 0&&(pt[I.__cacheKey].usedTimes--,zt.usedTimes===0&&y(S)),I.__cacheKey=it,I.__webglTexture=pt[it].texture}return Y}function ot(I,S,Y){let et=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(et=i.TEXTURE_3D);const pt=ie(I,S),it=S.source;e.bindTexture(et,I.__webglTexture,i.TEXTURE0+Y);const zt=n.get(it);if(it.version!==zt.__version||pt===!0){e.activeTexture(i.TEXTURE0+Y);const Rt=Te.getPrimaries(Te.workingColorSpace),Ut=S.colorSpace===ci?null:Te.getPrimaries(S.colorSpace),me=S.colorSpace===ci||Rt===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let Tt=x(S.image,!1,s.maxTextureSize);Tt=Lt(S,Tt);const qt=o.convert(S.format,S.colorSpace),oe=o.convert(S.type);let ce=M(S.internalFormat,qt,oe,S.colorSpace,S.isVideoTexture);Pt(et,S);let kt;const ge=S.mipmaps,le=S.isVideoTexture!==!0,Se=zt.__version===void 0||pt===!0,Z=it.dataReady,Ot=P(S,Tt);if(S.isDepthTexture)ce=v(S.format===Ss,S.type),Se&&(le?e.texStorage2D(i.TEXTURE_2D,1,ce,Tt.width,Tt.height):e.texImage2D(i.TEXTURE_2D,0,ce,Tt.width,Tt.height,0,qt,oe,null));else if(S.isDataTexture)if(ge.length>0){le&&Se&&e.texStorage2D(i.TEXTURE_2D,Ot,ce,ge[0].width,ge[0].height);for(let lt=0,Mt=ge.length;lt<Mt;lt++)kt=ge[lt],le?Z&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,kt.width,kt.height,qt,oe,kt.data):e.texImage2D(i.TEXTURE_2D,lt,ce,kt.width,kt.height,0,qt,oe,kt.data);S.generateMipmaps=!1}else le?(Se&&e.texStorage2D(i.TEXTURE_2D,Ot,ce,Tt.width,Tt.height),Z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt.width,Tt.height,qt,oe,Tt.data)):e.texImage2D(i.TEXTURE_2D,0,ce,Tt.width,Tt.height,0,qt,oe,Tt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){le&&Se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,ce,ge[0].width,ge[0].height,Tt.depth);for(let lt=0,Mt=ge.length;lt<Mt;lt++)if(kt=ge[lt],S.format!==In)if(qt!==null)if(le){if(Z)if(S.layerUpdates.size>0){const Ft=yl(kt.width,kt.height,S.format,S.type);for(const O of S.layerUpdates){const Q=kt.data.subarray(O*Ft/kt.data.BYTES_PER_ELEMENT,(O+1)*Ft/kt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,O,kt.width,kt.height,1,qt,Q)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,kt.width,kt.height,Tt.depth,qt,kt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,ce,kt.width,kt.height,Tt.depth,0,kt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,kt.width,kt.height,Tt.depth,qt,oe,kt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,ce,kt.width,kt.height,Tt.depth,0,qt,oe,kt.data)}else{le&&Se&&e.texStorage2D(i.TEXTURE_2D,Ot,ce,ge[0].width,ge[0].height);for(let lt=0,Mt=ge.length;lt<Mt;lt++)kt=ge[lt],S.format!==In?qt!==null?le?Z&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,kt.width,kt.height,qt,kt.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,ce,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Z&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,kt.width,kt.height,qt,oe,kt.data):e.texImage2D(i.TEXTURE_2D,lt,ce,kt.width,kt.height,0,qt,oe,kt.data)}else if(S.isDataArrayTexture)if(le){if(Se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,ce,Tt.width,Tt.height,Tt.depth),Z)if(S.layerUpdates.size>0){const lt=yl(Tt.width,Tt.height,S.format,S.type);for(const Mt of S.layerUpdates){const Ft=Tt.data.subarray(Mt*lt/Tt.data.BYTES_PER_ELEMENT,(Mt+1)*lt/Tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Mt,Tt.width,Tt.height,1,qt,oe,Ft)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Tt.width,Tt.height,Tt.depth,qt,oe,Tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ce,Tt.width,Tt.height,Tt.depth,0,qt,oe,Tt.data);else if(S.isData3DTexture)le?(Se&&e.texStorage3D(i.TEXTURE_3D,Ot,ce,Tt.width,Tt.height,Tt.depth),Z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Tt.width,Tt.height,Tt.depth,qt,oe,Tt.data)):e.texImage3D(i.TEXTURE_3D,0,ce,Tt.width,Tt.height,Tt.depth,0,qt,oe,Tt.data);else if(S.isFramebufferTexture){if(Se)if(le)e.texStorage2D(i.TEXTURE_2D,Ot,ce,Tt.width,Tt.height);else{let lt=Tt.width,Mt=Tt.height;for(let Ft=0;Ft<Ot;Ft++)e.texImage2D(i.TEXTURE_2D,Ft,ce,lt,Mt,0,qt,oe,null),lt>>=1,Mt>>=1}}else if(ge.length>0){if(le&&Se){const lt=Ct(ge[0]);e.texStorage2D(i.TEXTURE_2D,Ot,ce,lt.width,lt.height)}for(let lt=0,Mt=ge.length;lt<Mt;lt++)kt=ge[lt],le?Z&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,qt,oe,kt):e.texImage2D(i.TEXTURE_2D,lt,ce,qt,oe,kt);S.generateMipmaps=!1}else if(le){if(Se){const lt=Ct(Tt);e.texStorage2D(i.TEXTURE_2D,Ot,ce,lt.width,lt.height)}Z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,qt,oe,Tt)}else e.texImage2D(i.TEXTURE_2D,0,ce,qt,oe,Tt);p(S)&&m(et),zt.__version=it.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function ct(I,S,Y){if(S.image.length!==6)return;const et=ie(I,S),pt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+Y);const it=n.get(pt);if(pt.version!==it.__version||et===!0){e.activeTexture(i.TEXTURE0+Y);const zt=Te.getPrimaries(Te.workingColorSpace),Rt=S.colorSpace===ci?null:Te.getPrimaries(S.colorSpace),Ut=S.colorSpace===ci||zt===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);const me=S.isCompressedTexture||S.image[0].isCompressedTexture,Tt=S.image[0]&&S.image[0].isDataTexture,qt=[];for(let Mt=0;Mt<6;Mt++)!me&&!Tt?qt[Mt]=x(S.image[Mt],!0,s.maxCubemapSize):qt[Mt]=Tt?S.image[Mt].image:S.image[Mt],qt[Mt]=Lt(S,qt[Mt]);const oe=qt[0],ce=o.convert(S.format,S.colorSpace),kt=o.convert(S.type),ge=M(S.internalFormat,ce,kt,S.colorSpace),le=S.isVideoTexture!==!0,Se=it.__version===void 0||et===!0,Z=pt.dataReady;let Ot=P(S,oe);Pt(i.TEXTURE_CUBE_MAP,S);let lt;if(me){le&&Se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,ge,oe.width,oe.height);for(let Mt=0;Mt<6;Mt++){lt=qt[Mt].mipmaps;for(let Ft=0;Ft<lt.length;Ft++){const O=lt[Ft];S.format!==In?ce!==null?le?Z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ft,0,0,O.width,O.height,ce,O.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ft,ge,O.width,O.height,0,O.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):le?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ft,0,0,O.width,O.height,ce,kt,O.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ft,ge,O.width,O.height,0,ce,kt,O.data)}}}else{if(lt=S.mipmaps,le&&Se){lt.length>0&&Ot++;const Mt=Ct(qt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,ge,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(Tt){le?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,qt[Mt].width,qt[Mt].height,ce,kt,qt[Mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,ge,qt[Mt].width,qt[Mt].height,0,ce,kt,qt[Mt].data);for(let Ft=0;Ft<lt.length;Ft++){const Q=lt[Ft].image[Mt].image;le?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ft+1,0,0,Q.width,Q.height,ce,kt,Q.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ft+1,ge,Q.width,Q.height,0,ce,kt,Q.data)}}else{le?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,ce,kt,qt[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,ge,ce,kt,qt[Mt]);for(let Ft=0;Ft<lt.length;Ft++){const O=lt[Ft];le?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ft+1,0,0,ce,kt,O.image[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ft+1,ge,ce,kt,O.image[Mt])}}}p(S)&&m(i.TEXTURE_CUBE_MAP),it.__version=pt.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function ut(I,S,Y,et,pt,it){const zt=o.convert(Y.format,Y.colorSpace),Rt=o.convert(Y.type),Ut=M(Y.internalFormat,zt,Rt,Y.colorSpace),me=n.get(S),Tt=n.get(Y);if(Tt.__renderTarget=S,!me.__hasExternalTextures){const qt=Math.max(1,S.width>>it),oe=Math.max(1,S.height>>it);pt===i.TEXTURE_3D||pt===i.TEXTURE_2D_ARRAY?e.texImage3D(pt,it,Ut,qt,oe,S.depth,0,zt,Rt,null):e.texImage2D(pt,it,Ut,qt,oe,0,zt,Rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Et(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,pt,Tt.__webglTexture,0,nt(S)):(pt===i.TEXTURE_2D||pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,pt,Tt.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(I,S,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,I),S.depthBuffer){const et=S.depthTexture,pt=et&&et.isDepthTexture?et.type:null,it=v(S.stencilBuffer,pt),zt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=nt(S);Et(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt,it,S.width,S.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,it,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,it,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,zt,i.RENDERBUFFER,I)}else{const et=S.textures;for(let pt=0;pt<et.length;pt++){const it=et[pt],zt=o.convert(it.format,it.colorSpace),Rt=o.convert(it.type),Ut=M(it.internalFormat,zt,Rt,it.colorSpace),me=nt(S);Y&&Et(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,me,Ut,S.width,S.height):Et(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,Ut,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ut,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function rt(I,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const et=n.get(S.depthTexture);et.__renderTarget=S,(!et.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),z(S.depthTexture,0);const pt=et.__webglTexture,it=nt(S);if(S.depthTexture.format===fs)Et(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pt,0);else if(S.depthTexture.format===Ss)Et(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pt,0);else throw new Error("Unknown depthTexture format")}function ht(I){const S=n.get(I),Y=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){const et=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),et){const pt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,et.removeEventListener("dispose",pt)};et.addEventListener("dispose",pt),S.__depthDisposeCallback=pt}S.__boundDepthTexture=et}if(I.depthTexture&&!S.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");rt(S.__webglFramebuffer,I)}else if(Y){S.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[et]),S.__webglDepthbuffer[et]===void 0)S.__webglDepthbuffer[et]=i.createRenderbuffer(),gt(S.__webglDepthbuffer[et],I,!1);else{const pt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=S.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,it)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),gt(S.__webglDepthbuffer,I,!1);else{const et=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(I,S,Y){const et=n.get(I);S!==void 0&&ut(et.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&ht(I)}function It(I){const S=I.texture,Y=n.get(I),et=n.get(S);I.addEventListener("dispose",R);const pt=I.textures,it=I.isWebGLCubeRenderTarget===!0,zt=pt.length>1;if(zt||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=S.version,r.memory.textures++),it){Y.__webglFramebuffer=[];for(let Rt=0;Rt<6;Rt++)if(S.mipmaps&&S.mipmaps.length>0){Y.__webglFramebuffer[Rt]=[];for(let Ut=0;Ut<S.mipmaps.length;Ut++)Y.__webglFramebuffer[Rt][Ut]=i.createFramebuffer()}else Y.__webglFramebuffer[Rt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Rt=0;Rt<S.mipmaps.length;Rt++)Y.__webglFramebuffer[Rt]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(zt)for(let Rt=0,Ut=pt.length;Rt<Ut;Rt++){const me=n.get(pt[Rt]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),r.memory.textures++)}if(I.samples>0&&Et(I)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Rt=0;Rt<pt.length;Rt++){const Ut=pt[Rt];Y.__webglColorRenderbuffer[Rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[Rt]);const me=o.convert(Ut.format,Ut.colorSpace),Tt=o.convert(Ut.type),qt=M(Ut.internalFormat,me,Tt,Ut.colorSpace,I.isXRRenderTarget===!0),oe=nt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,qt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,Y.__webglColorRenderbuffer[Rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),gt(Y.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),Pt(i.TEXTURE_CUBE_MAP,S);for(let Rt=0;Rt<6;Rt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ut=0;Ut<S.mipmaps.length;Ut++)ut(Y.__webglFramebuffer[Rt][Ut],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ut);else ut(Y.__webglFramebuffer[Rt],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0);p(S)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let Rt=0,Ut=pt.length;Rt<Ut;Rt++){const me=pt[Rt],Tt=n.get(me);e.bindTexture(i.TEXTURE_2D,Tt.__webglTexture),Pt(i.TEXTURE_2D,me),ut(Y.__webglFramebuffer,I,me,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,0),p(me)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let Rt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Rt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Rt,et.__webglTexture),Pt(Rt,S),S.mipmaps&&S.mipmaps.length>0)for(let Ut=0;Ut<S.mipmaps.length;Ut++)ut(Y.__webglFramebuffer[Ut],I,S,i.COLOR_ATTACHMENT0,Rt,Ut);else ut(Y.__webglFramebuffer,I,S,i.COLOR_ATTACHMENT0,Rt,0);p(S)&&m(Rt),e.unbindTexture()}I.depthBuffer&&ht(I)}function B(I){const S=I.textures;for(let Y=0,et=S.length;Y<et;Y++){const pt=S[Y];if(p(pt)){const it=w(I),zt=n.get(pt).__webglTexture;e.bindTexture(it,zt),m(it),e.unbindTexture()}}}const q=[],U=[];function vt(I){if(I.samples>0){if(Et(I)===!1){const S=I.textures,Y=I.width,et=I.height;let pt=i.COLOR_BUFFER_BIT;const it=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=n.get(I),Rt=S.length>1;if(Rt)for(let Ut=0;Ut<S.length;Ut++)e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Ut=0;Ut<S.length;Ut++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(pt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(pt|=i.STENCIL_BUFFER_BIT)),Rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,zt.__webglColorRenderbuffer[Ut]);const me=n.get(S[Ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,me,0)}i.blitFramebuffer(0,0,Y,et,0,0,Y,et,pt,i.NEAREST),c===!0&&(q.length=0,U.length=0,q.push(i.COLOR_ATTACHMENT0+Ut),I.depthBuffer&&I.resolveDepthBuffer===!1&&(q.push(it),U.push(it),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,q))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Rt)for(let Ut=0;Ut<S.length;Ut++){e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,zt.__webglColorRenderbuffer[Ut]);const me=n.get(S[Ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,me,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){const S=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function nt(I){return Math.min(s.maxSamples,I.samples)}function Et(I){const S=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function mt(I){const S=r.render.frame;h.get(I)!==S&&(h.set(I,S),I.update())}function Lt(I,S){const Y=I.colorSpace,et=I.format,pt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Y!==As&&Y!==ci&&(Te.getTransfer(Y)===De?(et!==In||pt!==ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),S}function Ct(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=L,this.setTexture2D=z,this.setTexture2DArray=k,this.setTexture3D=j,this.setTextureCube=W,this.rebindTextures=wt,this.setupRenderTarget=It,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=Et}function Wm(i,t){function e(n,s=ci){let o;const r=Te.getTransfer(s);if(n===ei)return i.UNSIGNED_BYTE;if(n===sc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===oc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ih)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===eh)return i.BYTE;if(n===nh)return i.SHORT;if(n===eo)return i.UNSIGNED_SHORT;if(n===ic)return i.INT;if(n===Ni)return i.UNSIGNED_INT;if(n===Fn)return i.FLOAT;if(n===ao)return i.HALF_FLOAT;if(n===sh)return i.ALPHA;if(n===oh)return i.RGB;if(n===In)return i.RGBA;if(n===rh)return i.LUMINANCE;if(n===ah)return i.LUMINANCE_ALPHA;if(n===fs)return i.DEPTH_COMPONENT;if(n===Ss)return i.DEPTH_STENCIL;if(n===rc)return i.RED;if(n===ac)return i.RED_INTEGER;if(n===ch)return i.RG;if(n===cc)return i.RG_INTEGER;if(n===lc)return i.RGBA_INTEGER;if(n===Xo||n===Yo||n===qo||n===Zo)if(r===De)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Xo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Yo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Xo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Yo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ga||n===xa||n===_a||n===va)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===ga)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xa)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_a)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===va)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ma||n===wa||n===ya)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Ma||n===wa)return r===De?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===ya)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Sa||n===Ea||n===ba||n===Ta||n===Aa||n===Ca||n===Ra||n===Pa||n===Ia||n===La||n===Da||n===za||n===Ua||n===Na)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Sa)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ea)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ba)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ta)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Aa)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ca)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ra)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pa)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ia)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===La)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Da)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===za)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ua)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Na)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jo||n===Oa||n===Fa)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===Jo)return r===De?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oa)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fa)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lh||n===Ba||n===Ha||n===ka)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Jo)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Ba)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ha)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ka)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Xm extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class fe extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ym={type:"move"};class Xr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const x of t.hand.values()){const p=e.getJointPose(x,n),m=this._getHandJoint(l,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ym)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new fe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const qm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zm=`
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

}`;class Jm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new sn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new _i({vertexShader:qm,fragmentShader:Zm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new E(new kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Km extends Cs{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null;const x=new Jm,p=e.getContextAttributes();let m=null,w=null;const M=[],v=[],P=new ft;let C=null;const R=new dn;R.viewport=new Ue;const A=new dn;A.viewport=new Ue;const y=[R,A],_=new Xm;let b=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ot){let ct=M[ot];return ct===void 0&&(ct=new Xr,M[ot]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(ot){let ct=M[ot];return ct===void 0&&(ct=new Xr,M[ot]=ct),ct.getGripSpace()},this.getHand=function(ot){let ct=M[ot];return ct===void 0&&(ct=new Xr,M[ot]=ct),ct.getHandSpace()};function D(ot){const ct=v.indexOf(ot.inputSource);if(ct===-1)return;const ut=M[ct];ut!==void 0&&(ut.update(ot.inputSource,ot.frame,l||r),ut.dispatchEvent({type:ot.type,data:ot.inputSource}))}function N(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",z);for(let ot=0;ot<M.length;ot++){const ct=v[ot];ct!==null&&(v[ot]=null,M[ot].disconnect(ct))}b=null,L=null,x.reset(),t.setRenderTarget(m),f=null,d=null,u=null,s=null,w=null,ie.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ot){o=ot,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ot){a=ot,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(ot){l=ot},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ot){if(s=ot,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",N),s.addEventListener("inputsourceschange",z),p.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){const ct={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new Oi(f.framebufferWidth,f.framebufferHeight,{format:In,type:ei,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let ct=null,ut=null,gt=null;p.depth&&(gt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=p.stencil?Ss:fs,ut=p.stencil?ys:Ni);const rt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:o};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(rt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new Oi(d.textureWidth,d.textureHeight,{format:In,type:ei,depthTexture:new Eh(d.textureWidth,d.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),ie.setContext(s),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function z(ot){for(let ct=0;ct<ot.removed.length;ct++){const ut=ot.removed[ct],gt=v.indexOf(ut);gt>=0&&(v[gt]=null,M[gt].disconnect(ut))}for(let ct=0;ct<ot.added.length;ct++){const ut=ot.added[ct];let gt=v.indexOf(ut);if(gt===-1){for(let ht=0;ht<M.length;ht++)if(ht>=v.length){v.push(ut),gt=ht;break}else if(v[ht]===null){v[ht]=ut,gt=ht;break}if(gt===-1)break}const rt=M[gt];rt&&rt.connect(ut)}}const k=new H,j=new H;function W(ot,ct,ut){k.setFromMatrixPosition(ct.matrixWorld),j.setFromMatrixPosition(ut.matrixWorld);const gt=k.distanceTo(j),rt=ct.projectionMatrix.elements,ht=ut.projectionMatrix.elements,wt=rt[14]/(rt[10]-1),It=rt[14]/(rt[10]+1),B=(rt[9]+1)/rt[5],q=(rt[9]-1)/rt[5],U=(rt[8]-1)/rt[0],vt=(ht[8]+1)/ht[0],nt=wt*U,Et=wt*vt,mt=gt/(-U+vt),Lt=mt*-U;if(ct.matrixWorld.decompose(ot.position,ot.quaternion,ot.scale),ot.translateX(Lt),ot.translateZ(mt),ot.matrixWorld.compose(ot.position,ot.quaternion,ot.scale),ot.matrixWorldInverse.copy(ot.matrixWorld).invert(),rt[10]===-1)ot.projectionMatrix.copy(ct.projectionMatrix),ot.projectionMatrixInverse.copy(ct.projectionMatrixInverse);else{const Ct=wt+mt,I=It+mt,S=nt-Lt,Y=Et+(gt-Lt),et=B*It/I*Ct,pt=q*It/I*Ct;ot.projectionMatrix.makePerspective(S,Y,et,pt,Ct,I),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert()}}function xt(ot,ct){ct===null?ot.matrixWorld.copy(ot.matrix):ot.matrixWorld.multiplyMatrices(ct.matrixWorld,ot.matrix),ot.matrixWorldInverse.copy(ot.matrixWorld).invert()}this.updateCamera=function(ot){if(s===null)return;let ct=ot.near,ut=ot.far;x.texture!==null&&(x.depthNear>0&&(ct=x.depthNear),x.depthFar>0&&(ut=x.depthFar)),_.near=A.near=R.near=ct,_.far=A.far=R.far=ut,(b!==_.near||L!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),b=_.near,L=_.far),R.layers.mask=ot.layers.mask|2,A.layers.mask=ot.layers.mask|4,_.layers.mask=R.layers.mask|A.layers.mask;const gt=ot.parent,rt=_.cameras;xt(_,gt);for(let ht=0;ht<rt.length;ht++)xt(rt[ht],gt);rt.length===2?W(_,R,A):_.projectionMatrix.copy(R.projectionMatrix),yt(ot,_,gt)};function yt(ot,ct,ut){ut===null?ot.matrix.copy(ct.matrixWorld):(ot.matrix.copy(ut.matrixWorld),ot.matrix.invert(),ot.matrix.multiply(ct.matrixWorld)),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.updateMatrixWorld(!0),ot.projectionMatrix.copy(ct.projectionMatrix),ot.projectionMatrixInverse.copy(ct.projectionMatrixInverse),ot.isPerspectiveCamera&&(ot.fov=Va*2*Math.atan(1/ot.projectionMatrix.elements[5]),ot.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(ot){c=ot,d!==null&&(d.fixedFoveation=ot),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ot)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let St=null;function Pt(ot,ct){if(h=ct.getViewerPose(l||r),g=ct,h!==null){const ut=h.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let gt=!1;ut.length!==_.cameras.length&&(_.cameras.length=0,gt=!0);for(let ht=0;ht<ut.length;ht++){const wt=ut[ht];let It=null;if(f!==null)It=f.getViewport(wt);else{const q=u.getViewSubImage(d,wt);It=q.viewport,ht===0&&(t.setRenderTargetTextures(w,q.colorTexture,d.ignoreDepthValues?void 0:q.depthStencilTexture),t.setRenderTarget(w))}let B=y[ht];B===void 0&&(B=new dn,B.layers.enable(ht),B.viewport=new Ue,y[ht]=B),B.matrix.fromArray(wt.transform.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale),B.projectionMatrix.fromArray(wt.projectionMatrix),B.projectionMatrixInverse.copy(B.projectionMatrix).invert(),B.viewport.set(It.x,It.y,It.width,It.height),ht===0&&(_.matrix.copy(B.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),gt===!0&&_.cameras.push(B)}const rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")){const ht=u.getDepthInformation(ut[0]);ht&&ht.isValid&&ht.texture&&x.init(t,ht,s.renderState)}}for(let ut=0;ut<M.length;ut++){const gt=v[ut],rt=M[ut];gt!==null&&rt!==void 0&&rt.update(gt,ct,l||r)}St&&St(ot,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),g=null}const ie=new yh;ie.setAnimationLoop(Pt),this.setAnimationLoop=function(ot){St=ot},this.dispose=function(){}}}const Ai=new Hn,$m=new Ie;function jm(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,vh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,w,M,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(p,m):m.isMeshToonMaterial?(o(p,m),u(p,m)):m.isMeshPhongMaterial?(o(p,m),h(p,m)):m.isMeshStandardMaterial?(o(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,v)):m.isMeshMatcapMaterial?(o(p,m),g(p,m)):m.isMeshDepthMaterial?o(p,m):m.isMeshDistanceMaterial?(o(p,m),x(p,m)):m.isMeshNormalMaterial?o(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,w,M):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===qe&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===qe&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const w=t.get(m),M=w.envMap,v=w.envMapRotation;M&&(p.envMap.value=M,Ai.copy(v),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ai.y*=-1,Ai.z*=-1),p.envMapRotation.value.setFromMatrix4($m.makeRotationFromEuler(Ai)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,w,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*w,p.scale.value=M*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,w){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===qe&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){const w=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Qm(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,M){const v=M.program;n.uniformBlockBinding(w,v)}function l(w,M){let v=s[w.id];v===void 0&&(g(w),v=h(w),s[w.id]=v,w.addEventListener("dispose",p));const P=M.program;n.updateUBOMapping(w,P);const C=t.render.frame;o[w.id]!==C&&(d(w),o[w.id]=C)}function h(w){const M=u();w.__bindingPointIndex=M;const v=i.createBuffer(),P=w.__size,C=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,P,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function u(){for(let w=0;w<a;w++)if(r.indexOf(w)===-1)return r.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){const M=s[w.id],v=w.uniforms,P=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let C=0,R=v.length;C<R;C++){const A=Array.isArray(v[C])?v[C]:[v[C]];for(let y=0,_=A.length;y<_;y++){const b=A[y];if(f(b,C,y,P)===!0){const L=b.__offset,D=Array.isArray(b.value)?b.value:[b.value];let N=0;for(let z=0;z<D.length;z++){const k=D[z],j=x(k);typeof k=="number"||typeof k=="boolean"?(b.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,L+N,b.__data)):k.isMatrix3?(b.__data[0]=k.elements[0],b.__data[1]=k.elements[1],b.__data[2]=k.elements[2],b.__data[3]=0,b.__data[4]=k.elements[3],b.__data[5]=k.elements[4],b.__data[6]=k.elements[5],b.__data[7]=0,b.__data[8]=k.elements[6],b.__data[9]=k.elements[7],b.__data[10]=k.elements[8],b.__data[11]=0):(k.toArray(b.__data,N),N+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,b.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(w,M,v,P){const C=w.value,R=M+"_"+v;if(P[R]===void 0)return typeof C=="number"||typeof C=="boolean"?P[R]=C:P[R]=C.clone(),!0;{const A=P[R];if(typeof C=="number"||typeof C=="boolean"){if(A!==C)return P[R]=C,!0}else if(A.equals(C)===!1)return A.copy(C),!0}return!1}function g(w){const M=w.uniforms;let v=0;const P=16;for(let R=0,A=M.length;R<A;R++){const y=Array.isArray(M[R])?M[R]:[M[R]];for(let _=0,b=y.length;_<b;_++){const L=y[_],D=Array.isArray(L.value)?L.value:[L.value];for(let N=0,z=D.length;N<z;N++){const k=D[N],j=x(k),W=v%P,xt=W%j.boundary,yt=W+xt;v+=xt,yt!==0&&P-yt<j.storage&&(v+=P-yt),L.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=j.storage}}}const C=v%P;return C>0&&(v+=P-C),w.__size=v,w.__cache={},this}function x(w){const M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=48,M.storage=48):w.isMatrix4?(M.boundary=64,M.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),M}function p(w){const M=w.target;M.removeEventListener("dispose",p);const v=r.indexOf(M.__bindingPointIndex);r.splice(v,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete o[M.id]}function m(){for(const w in s)i.deleteBuffer(s[w]);r=[],s={},o={}}return{bind:c,update:l,dispose:m}}class tg{constructor(t={}){const{canvas:e=ku(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),x=new Int32Array(4);let p=null,m=null;const w=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pe,this.toneMapping=ui,this.toneMappingExposure=1;const v=this;let P=!1,C=0,R=0,A=null,y=-1,_=null;const b=new Ue,L=new Ue;let D=null;const N=new pe(0);let z=0,k=e.width,j=e.height,W=1,xt=null,yt=null;const St=new Ue(0,0,k,j),Pt=new Ue(0,0,k,j);let ie=!1;const ot=new uc;let ct=!1,ut=!1;const gt=new Ie,rt=new Ie,ht=new H,wt=new Ue,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let B=!1;function q(){return A===null?W:1}let U=n;function vt(T,G){return e.getContext(T,G)}try{const T={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${nc}`),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",O,!1),U===null){const G="webgl2";if(U=vt(G,T),U===null)throw vt(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let nt,Et,mt,Lt,Ct,I,S,Y,et,pt,it,zt,Rt,Ut,me,Tt,qt,oe,ce,kt,ge,le,Se,Z;function Ot(){nt=new o0(U),nt.init(),le=new Wm(U,nt),Et=new Qp(U,nt,t,le),mt=new km(U,nt),Et.reverseDepthBuffer&&d&&mt.buffers.depth.setReversed(!0),Lt=new c0(U),Ct=new Tm,I=new Vm(U,nt,mt,Ct,Et,le,Lt),S=new e0(v),Y=new s0(v),et=new pd(U),Se=new $p(U,et),pt=new r0(U,et,Lt,Se),it=new h0(U,pt,et,Lt),ce=new l0(U,Et,I),Tt=new t0(Ct),zt=new bm(v,S,Y,nt,Et,Se,Tt),Rt=new jm(v,Ct),Ut=new Cm,me=new zm(nt),oe=new Kp(v,S,Y,mt,it,f,c),qt=new Bm(v,it,Et),Z=new Qm(U,Lt,Et,mt),kt=new jp(U,nt,Lt),ge=new a0(U,nt,Lt),Lt.programs=zt.programs,v.capabilities=Et,v.extensions=nt,v.properties=Ct,v.renderLists=Ut,v.shadowMap=qt,v.state=mt,v.info=Lt}Ot();const lt=new Km(v,U);this.xr=lt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const T=nt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=nt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(T){T!==void 0&&(W=T,this.setSize(k,j,!1))},this.getSize=function(T){return T.set(k,j)},this.setSize=function(T,G,$=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=T,j=G,e.width=Math.floor(T*W),e.height=Math.floor(G*W),$===!0&&(e.style.width=T+"px",e.style.height=G+"px"),this.setViewport(0,0,T,G)},this.getDrawingBufferSize=function(T){return T.set(k*W,j*W).floor()},this.setDrawingBufferSize=function(T,G,$){k=T,j=G,W=$,e.width=Math.floor(T*$),e.height=Math.floor(G*$),this.setViewport(0,0,T,G)},this.getCurrentViewport=function(T){return T.copy(b)},this.getViewport=function(T){return T.copy(St)},this.setViewport=function(T,G,$,K){T.isVector4?St.set(T.x,T.y,T.z,T.w):St.set(T,G,$,K),mt.viewport(b.copy(St).multiplyScalar(W).round())},this.getScissor=function(T){return T.copy(Pt)},this.setScissor=function(T,G,$,K){T.isVector4?Pt.set(T.x,T.y,T.z,T.w):Pt.set(T,G,$,K),mt.scissor(L.copy(Pt).multiplyScalar(W).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(T){mt.setScissorTest(ie=T)},this.setOpaqueSort=function(T){xt=T},this.setTransparentSort=function(T){yt=T},this.getClearColor=function(T){return T.copy(oe.getClearColor())},this.setClearColor=function(){oe.setClearColor.apply(oe,arguments)},this.getClearAlpha=function(){return oe.getClearAlpha()},this.setClearAlpha=function(){oe.setClearAlpha.apply(oe,arguments)},this.clear=function(T=!0,G=!0,$=!0){let K=0;if(T){let X=!1;if(A!==null){const At=A.texture.format;X=At===lc||At===cc||At===ac}if(X){const At=A.texture.type,Dt=At===ei||At===Ni||At===eo||At===ys||At===sc||At===oc,Kt=oe.getClearColor(),Bt=oe.getClearAlpha(),jt=Kt.r,ae=Kt.g,Vt=Kt.b;Dt?(g[0]=jt,g[1]=ae,g[2]=Vt,g[3]=Bt,U.clearBufferuiv(U.COLOR,0,g)):(x[0]=jt,x[1]=ae,x[2]=Vt,x[3]=Bt,U.clearBufferiv(U.COLOR,0,x))}else K|=U.COLOR_BUFFER_BIT}G&&(K|=U.DEPTH_BUFFER_BIT),$&&(K|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",O,!1),Ut.dispose(),me.dispose(),Ct.dispose(),S.dispose(),Y.dispose(),it.dispose(),Se.dispose(),Z.dispose(),zt.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",ue),lt.removeEventListener("sessionend",Jt),Zt.stop()};function Mt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Ft(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const T=Lt.autoReset,G=qt.enabled,$=qt.autoUpdate,K=qt.needsUpdate,X=qt.type;Ot(),Lt.autoReset=T,qt.enabled=G,qt.autoUpdate=$,qt.needsUpdate=K,qt.type=X}function O(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Q(T){const G=T.target;G.removeEventListener("dispose",Q),tt(G)}function tt(T){at(T),Ct.remove(T)}function at(T){const G=Ct.get(T).programs;G!==void 0&&(G.forEach(function($){zt.releaseProgram($)}),T.isShaderMaterial&&zt.releaseShaderCache(T))}this.renderBufferDirect=function(T,G,$,K,X,At){G===null&&(G=It);const Dt=X.isMesh&&X.matrixWorld.determinant()<0,Kt=Yt(T,G,$,K,X);mt.setMaterial(K,Dt);let Bt=$.index,jt=1;if(K.wireframe===!0){if(Bt=pt.getWireframeAttribute($),Bt===void 0)return;jt=2}const ae=$.drawRange,Vt=$.attributes.position;let de=ae.start*jt,ve=(ae.start+ae.count)*jt;At!==null&&(de=Math.max(de,At.start*jt),ve=Math.min(ve,(At.start+At.count)*jt)),Bt!==null?(de=Math.max(de,0),ve=Math.min(ve,Bt.count)):Vt!=null&&(de=Math.max(de,0),ve=Math.min(ve,Vt.count));const we=ve-de;if(we<0||we===1/0)return;Se.setup(X,K,Kt,$,Bt);let Re,xe=kt;if(Bt!==null&&(Re=et.get(Bt),xe=ge,xe.setIndex(Re)),X.isMesh)K.wireframe===!0?(mt.setLineWidth(K.wireframeLinewidth*q()),xe.setMode(U.LINES)):xe.setMode(U.TRIANGLES);else if(X.isLine){let ee=K.linewidth;ee===void 0&&(ee=1),mt.setLineWidth(ee*q()),X.isLineSegments?xe.setMode(U.LINES):X.isLineLoop?xe.setMode(U.LINE_LOOP):xe.setMode(U.LINE_STRIP)}else X.isPoints?xe.setMode(U.POINTS):X.isSprite&&xe.setMode(U.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)xe.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(nt.get("WEBGL_multi_draw"))xe.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const ee=X._multiDrawStarts,xn=X._multiDrawCounts,Ee=X._multiDrawCount,Oe=Bt?et.get(Bt).bytesPerElement:1,on=Ct.get(K).currentProgram.getUniforms();for(let be=0;be<Ee;be++)on.setValue(U,"_gl_DrawID",be),xe.render(ee[be]/Oe,xn[be])}else if(X.isInstancedMesh)xe.renderInstances(de,we,X.count);else if($.isInstancedBufferGeometry){const ee=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,xn=Math.min($.instanceCount,ee);xe.renderInstances(de,we,xn)}else xe.render(de,we)};function st(T,G,$){T.transparent===!0&&T.side===Ce&&T.forceSinglePass===!1?(T.side=qe,T.needsUpdate=!0,Gt(T,G,$),T.side=xi,T.needsUpdate=!0,Gt(T,G,$),T.side=Ce):Gt(T,G,$)}this.compile=function(T,G,$=null){$===null&&($=T),m=me.get($),m.init(G),M.push(m),$.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),T!==$&&T.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),m.setupLights();const K=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const At=X.material;if(At)if(Array.isArray(At))for(let Dt=0;Dt<At.length;Dt++){const Kt=At[Dt];st(Kt,$,X),K.add(Kt)}else st(At,$,X),K.add(At)}),M.pop(),m=null,K},this.compileAsync=function(T,G,$=null){const K=this.compile(T,G,$);return new Promise(X=>{function At(){if(K.forEach(function(Dt){Ct.get(Dt).currentProgram.isReady()&&K.delete(Dt)}),K.size===0){X(T);return}setTimeout(At,10)}nt.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let bt=null;function Qt(T){bt&&bt(T)}function ue(){Zt.stop()}function Jt(){Zt.start()}const Zt=new yh;Zt.setAnimationLoop(Qt),typeof self<"u"&&Zt.setContext(self),this.setAnimationLoop=function(T){bt=T,lt.setAnimationLoop(T),T===null?Zt.stop():Zt.start()},lt.addEventListener("sessionstart",ue),lt.addEventListener("sessionend",Jt),this.render=function(T,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(G),G=lt.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,G,A),m=me.get(T,M.length),m.init(G),M.push(m),rt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),ot.setFromProjectionMatrix(rt),ut=this.localClippingEnabled,ct=Tt.init(this.clippingPlanes,ut),p=Ut.get(T,w.length),p.init(),w.push(p),lt.enabled===!0&&lt.isPresenting===!0){const At=v.xr.getDepthSensingMesh();At!==null&&$t(At,G,-1/0,v.sortObjects)}$t(T,G,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(xt,yt),B=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,B&&oe.addToRenderList(p,T),this.info.render.frame++,ct===!0&&Tt.beginShadows();const $=m.state.shadowsArray;qt.render($,T,G),ct===!0&&Tt.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=p.opaque,X=p.transmissive;if(m.setupLights(),G.isArrayCamera){const At=G.cameras;if(X.length>0)for(let Dt=0,Kt=At.length;Dt<Kt;Dt++){const Bt=At[Dt];J(K,X,T,Bt)}B&&oe.render(T);for(let Dt=0,Kt=At.length;Dt<Kt;Dt++){const Bt=At[Dt];dt(p,T,Bt,Bt.viewport)}}else X.length>0&&J(K,X,T,G),B&&oe.render(T),dt(p,T,G);A!==null&&(I.updateMultisampleRenderTarget(A),I.updateRenderTargetMipmap(A)),T.isScene===!0&&T.onAfterRender(v,T,G),Se.resetDefaultState(),y=-1,_=null,M.pop(),M.length>0?(m=M[M.length-1],ct===!0&&Tt.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,w.pop(),w.length>0?p=w[w.length-1]:p=null};function $t(T,G,$,K){if(T.visible===!1)return;if(T.layers.test(G.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(G);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||ot.intersectsSprite(T)){K&&wt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(rt);const Dt=it.update(T),Kt=T.material;Kt.visible&&p.push(T,Dt,Kt,$,wt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||ot.intersectsObject(T))){const Dt=it.update(T),Kt=T.material;if(K&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),wt.copy(T.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),wt.copy(Dt.boundingSphere.center)),wt.applyMatrix4(T.matrixWorld).applyMatrix4(rt)),Array.isArray(Kt)){const Bt=Dt.groups;for(let jt=0,ae=Bt.length;jt<ae;jt++){const Vt=Bt[jt],de=Kt[Vt.materialIndex];de&&de.visible&&p.push(T,Dt,de,$,wt.z,Vt)}}else Kt.visible&&p.push(T,Dt,Kt,$,wt.z,null)}}const At=T.children;for(let Dt=0,Kt=At.length;Dt<Kt;Dt++)$t(At[Dt],G,$,K)}function dt(T,G,$,K){const X=T.opaque,At=T.transmissive,Dt=T.transparent;m.setupLightsView($),ct===!0&&Tt.setGlobalState(v.clippingPlanes,$),K&&mt.viewport(b.copy(K)),X.length>0&&_t(X,G,$),At.length>0&&_t(At,G,$),Dt.length>0&&_t(Dt,G,$),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function J(T,G,$,K){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[K.id]===void 0&&(m.state.transmissionRenderTarget[K.id]=new Oi(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float")?ao:ei,minFilter:zi,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Te.workingColorSpace}));const At=m.state.transmissionRenderTarget[K.id],Dt=K.viewport||b;At.setSize(Dt.z,Dt.w);const Kt=v.getRenderTarget();v.setRenderTarget(At),v.getClearColor(N),z=v.getClearAlpha(),z<1&&v.setClearColor(16777215,.5),v.clear(),B&&oe.render($);const Bt=v.toneMapping;v.toneMapping=ui;const jt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),m.setupLightsView(K),ct===!0&&Tt.setGlobalState(v.clippingPlanes,K),_t(T,$,K),I.updateMultisampleRenderTarget(At),I.updateRenderTargetMipmap(At),nt.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let Vt=0,de=G.length;Vt<de;Vt++){const ve=G[Vt],we=ve.object,Re=ve.geometry,xe=ve.material,ee=ve.group;if(xe.side===Ce&&we.layers.test(K.layers)){const xn=xe.side;xe.side=qe,xe.needsUpdate=!0,Nt(we,$,K,Re,xe,ee),xe.side=xn,xe.needsUpdate=!0,ae=!0}}ae===!0&&(I.updateMultisampleRenderTarget(At),I.updateRenderTargetMipmap(At))}v.setRenderTarget(Kt),v.setClearColor(N,z),jt!==void 0&&(K.viewport=jt),v.toneMapping=Bt}function _t(T,G,$){const K=G.isScene===!0?G.overrideMaterial:null;for(let X=0,At=T.length;X<At;X++){const Dt=T[X],Kt=Dt.object,Bt=Dt.geometry,jt=K===null?Dt.material:K,ae=Dt.group;Kt.layers.test($.layers)&&Nt(Kt,G,$,Bt,jt,ae)}}function Nt(T,G,$,K,X,At){T.onBeforeRender(v,G,$,K,X,At),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(v,G,$,K,T,At),X.transparent===!0&&X.side===Ce&&X.forceSinglePass===!1?(X.side=qe,X.needsUpdate=!0,v.renderBufferDirect($,G,K,X,T,At),X.side=xi,X.needsUpdate=!0,v.renderBufferDirect($,G,K,X,T,At),X.side=Ce):v.renderBufferDirect($,G,K,X,T,At),T.onAfterRender(v,G,$,K,X,At)}function Gt(T,G,$){G.isScene!==!0&&(G=It);const K=Ct.get(T),X=m.state.lights,At=m.state.shadowsArray,Dt=X.state.version,Kt=zt.getParameters(T,X.state,At,G,$),Bt=zt.getProgramCacheKey(Kt);let jt=K.programs;K.environment=T.isMeshStandardMaterial?G.environment:null,K.fog=G.fog,K.envMap=(T.isMeshStandardMaterial?Y:S).get(T.envMap||K.environment),K.envMapRotation=K.environment!==null&&T.envMap===null?G.environmentRotation:T.envMapRotation,jt===void 0&&(T.addEventListener("dispose",Q),jt=new Map,K.programs=jt);let ae=jt.get(Bt);if(ae!==void 0){if(K.currentProgram===ae&&K.lightsStateVersion===Dt)return se(T,Kt),ae}else Kt.uniforms=zt.getUniforms(T),T.onBeforeCompile(Kt,v),ae=zt.acquireProgram(Kt,Bt),jt.set(Bt,ae),K.uniforms=Kt.uniforms;const Vt=K.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Vt.clippingPlanes=Tt.uniform),se(T,Kt),K.needsLights=re(T),K.lightsStateVersion=Dt,K.needsLights&&(Vt.ambientLightColor.value=X.state.ambient,Vt.lightProbe.value=X.state.probe,Vt.directionalLights.value=X.state.directional,Vt.directionalLightShadows.value=X.state.directionalShadow,Vt.spotLights.value=X.state.spot,Vt.spotLightShadows.value=X.state.spotShadow,Vt.rectAreaLights.value=X.state.rectArea,Vt.ltc_1.value=X.state.rectAreaLTC1,Vt.ltc_2.value=X.state.rectAreaLTC2,Vt.pointLights.value=X.state.point,Vt.pointLightShadows.value=X.state.pointShadow,Vt.hemisphereLights.value=X.state.hemi,Vt.directionalShadowMap.value=X.state.directionalShadowMap,Vt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Vt.spotShadowMap.value=X.state.spotShadowMap,Vt.spotLightMatrix.value=X.state.spotLightMatrix,Vt.spotLightMap.value=X.state.spotLightMap,Vt.pointShadowMap.value=X.state.pointShadowMap,Vt.pointShadowMatrix.value=X.state.pointShadowMatrix),K.currentProgram=ae,K.uniformsList=null,ae}function Xt(T){if(T.uniformsList===null){const G=T.currentProgram.getUniforms();T.uniformsList=Ko.seqWithValue(G.seq,T.uniforms)}return T.uniformsList}function se(T,G){const $=Ct.get(T);$.outputColorSpace=G.outputColorSpace,$.batching=G.batching,$.batchingColor=G.batchingColor,$.instancing=G.instancing,$.instancingColor=G.instancingColor,$.instancingMorph=G.instancingMorph,$.skinning=G.skinning,$.morphTargets=G.morphTargets,$.morphNormals=G.morphNormals,$.morphColors=G.morphColors,$.morphTargetsCount=G.morphTargetsCount,$.numClippingPlanes=G.numClippingPlanes,$.numIntersection=G.numClipIntersection,$.vertexAlphas=G.vertexAlphas,$.vertexTangents=G.vertexTangents,$.toneMapping=G.toneMapping}function Yt(T,G,$,K,X){G.isScene!==!0&&(G=It),I.resetTextureUnits();const At=G.fog,Dt=K.isMeshStandardMaterial?G.environment:null,Kt=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:As,Bt=(K.isMeshStandardMaterial?Y:S).get(K.envMap||Dt),jt=K.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ae=!!$.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Vt=!!$.morphAttributes.position,de=!!$.morphAttributes.normal,ve=!!$.morphAttributes.color;let we=ui;K.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(we=v.toneMapping);const Re=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,xe=Re!==void 0?Re.length:0,ee=Ct.get(K),xn=m.state.lights;if(ct===!0&&(ut===!0||T!==_)){const Ne=T===_&&K.id===y;Tt.setState(K,T,Ne)}let Ee=!1;K.version===ee.__version?(ee.needsLights&&ee.lightsStateVersion!==xn.state.version||ee.outputColorSpace!==Kt||X.isBatchedMesh&&ee.batching===!1||!X.isBatchedMesh&&ee.batching===!0||X.isBatchedMesh&&ee.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&ee.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&ee.instancing===!1||!X.isInstancedMesh&&ee.instancing===!0||X.isSkinnedMesh&&ee.skinning===!1||!X.isSkinnedMesh&&ee.skinning===!0||X.isInstancedMesh&&ee.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&ee.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&ee.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&ee.instancingMorph===!1&&X.morphTexture!==null||ee.envMap!==Bt||K.fog===!0&&ee.fog!==At||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==Tt.numPlanes||ee.numIntersection!==Tt.numIntersection)||ee.vertexAlphas!==jt||ee.vertexTangents!==ae||ee.morphTargets!==Vt||ee.morphNormals!==de||ee.morphColors!==ve||ee.toneMapping!==we||ee.morphTargetsCount!==xe)&&(Ee=!0):(Ee=!0,ee.__version=K.version);let Oe=ee.currentProgram;Ee===!0&&(Oe=Gt(K,G,X));let on=!1,be=!1,Qe=!1;const Ae=Oe.getUniforms(),Je=ee.uniforms;if(mt.useProgram(Oe.program)&&(on=!0,be=!0,Qe=!0),K.id!==y&&(y=K.id,be=!0),on||_!==T){mt.buffers.depth.getReversed()?(gt.copy(T.projectionMatrix),Vu(gt),Wu(gt),Ae.setValue(U,"projectionMatrix",gt)):Ae.setValue(U,"projectionMatrix",T.projectionMatrix),Ae.setValue(U,"viewMatrix",T.matrixWorldInverse);const Ln=Ae.map.cameraPosition;Ln!==void 0&&Ln.setValue(U,ht.setFromMatrixPosition(T.matrixWorld)),Et.logarithmicDepthBuffer&&Ae.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Ae.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),_!==T&&(_=T,be=!0,Qe=!0)}if(X.isSkinnedMesh){Ae.setOptional(U,X,"bindMatrix"),Ae.setOptional(U,X,"bindMatrixInverse");const Ne=X.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),Ae.setValue(U,"boneTexture",Ne.boneTexture,I))}X.isBatchedMesh&&(Ae.setOptional(U,X,"batchingTexture"),Ae.setValue(U,"batchingTexture",X._matricesTexture,I),Ae.setOptional(U,X,"batchingIdTexture"),Ae.setValue(U,"batchingIdTexture",X._indirectTexture,I),Ae.setOptional(U,X,"batchingColorTexture"),X._colorsTexture!==null&&Ae.setValue(U,"batchingColorTexture",X._colorsTexture,I));const bn=$.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&ce.update(X,$,Oe),(be||ee.receiveShadow!==X.receiveShadow)&&(ee.receiveShadow=X.receiveShadow,Ae.setValue(U,"receiveShadow",X.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Je.envMap.value=Bt,Je.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&G.environment!==null&&(Je.envMapIntensity.value=G.environmentIntensity),be&&(Ae.setValue(U,"toneMappingExposure",v.toneMappingExposure),ee.needsLights&&te(Je,Qe),At&&K.fog===!0&&Rt.refreshFogUniforms(Je,At),Rt.refreshMaterialUniforms(Je,K,W,j,m.state.transmissionRenderTarget[T.id]),Ko.upload(U,Xt(ee),Je,I)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Ko.upload(U,Xt(ee),Je,I),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Ae.setValue(U,"center",X.center),Ae.setValue(U,"modelViewMatrix",X.modelViewMatrix),Ae.setValue(U,"normalMatrix",X.normalMatrix),Ae.setValue(U,"modelMatrix",X.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const Ne=K.uniformsGroups;for(let Ln=0,Tn=Ne.length;Ln<Tn;Ln++){const Ds=Ne[Ln];Z.update(Ds,Oe),Z.bind(Ds,Oe)}}return Oe}function te(T,G){T.ambientLightColor.needsUpdate=G,T.lightProbe.needsUpdate=G,T.directionalLights.needsUpdate=G,T.directionalLightShadows.needsUpdate=G,T.pointLights.needsUpdate=G,T.pointLightShadows.needsUpdate=G,T.spotLights.needsUpdate=G,T.spotLightShadows.needsUpdate=G,T.rectAreaLights.needsUpdate=G,T.hemisphereLights.needsUpdate=G}function re(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(T,G,$){Ct.get(T.texture).__webglTexture=G,Ct.get(T.depthTexture).__webglTexture=$;const K=Ct.get(T);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=$===void 0,K.__autoAllocateDepthBuffer||nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,G){const $=Ct.get(T);$.__webglFramebuffer=G,$.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(T,G=0,$=0){A=T,C=G,R=$;let K=!0,X=null,At=!1,Dt=!1;if(T){const Bt=Ct.get(T);if(Bt.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(U.FRAMEBUFFER,null),K=!1;else if(Bt.__webglFramebuffer===void 0)I.setupRenderTarget(T);else if(Bt.__hasExternalTextures)I.rebindTextures(T,Ct.get(T.texture).__webglTexture,Ct.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Vt=T.depthTexture;if(Bt.__boundDepthTexture!==Vt){if(Vt!==null&&Ct.has(Vt)&&(T.width!==Vt.image.width||T.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(T)}}const jt=T.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(Dt=!0);const ae=Ct.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ae[G])?X=ae[G][$]:X=ae[G],At=!0):T.samples>0&&I.useMultisampledRTT(T)===!1?X=Ct.get(T).__webglMultisampledFramebuffer:Array.isArray(ae)?X=ae[$]:X=ae,b.copy(T.viewport),L.copy(T.scissor),D=T.scissorTest}else b.copy(St).multiplyScalar(W).floor(),L.copy(Pt).multiplyScalar(W).floor(),D=ie;if(mt.bindFramebuffer(U.FRAMEBUFFER,X)&&K&&mt.drawBuffers(T,X),mt.viewport(b),mt.scissor(L),mt.setScissorTest(D),At){const Bt=Ct.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+G,Bt.__webglTexture,$)}else if(Dt){const Bt=Ct.get(T.texture),jt=G||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Bt.__webglTexture,$||0,jt)}y=-1},this.readRenderTargetPixels=function(T,G,$,K,X,At,Dt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Kt=Ct.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Dt!==void 0&&(Kt=Kt[Dt]),Kt){mt.bindFramebuffer(U.FRAMEBUFFER,Kt);try{const Bt=T.texture,jt=Bt.format,ae=Bt.type;if(!Et.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Et.textureTypeReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=T.width-K&&$>=0&&$<=T.height-X&&U.readPixels(G,$,K,X,le.convert(jt),le.convert(ae),At)}finally{const Bt=A!==null?Ct.get(A).__webglFramebuffer:null;mt.bindFramebuffer(U.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(T,G,$,K,X,At,Dt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Kt=Ct.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Dt!==void 0&&(Kt=Kt[Dt]),Kt){const Bt=T.texture,jt=Bt.format,ae=Bt.type;if(!Et.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Et.textureTypeReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=T.width-K&&$>=0&&$<=T.height-X){mt.bindFramebuffer(U.FRAMEBUFFER,Kt);const Vt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Vt),U.bufferData(U.PIXEL_PACK_BUFFER,At.byteLength,U.STREAM_READ),U.readPixels(G,$,K,X,le.convert(jt),le.convert(ae),0);const de=A!==null?Ct.get(A).__webglFramebuffer:null;mt.bindFramebuffer(U.FRAMEBUFFER,de);const ve=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Gu(U,ve,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Vt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,At),U.deleteBuffer(Vt),U.deleteSync(ve),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,G=null,$=0){T.isTexture!==!0&&(Xs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,T=arguments[1]);const K=Math.pow(2,-$),X=Math.floor(T.image.width*K),At=Math.floor(T.image.height*K),Dt=G!==null?G.x:0,Kt=G!==null?G.y:0;I.setTexture2D(T,0),U.copyTexSubImage2D(U.TEXTURE_2D,$,0,0,Dt,Kt,X,At),mt.unbindTexture()},this.copyTextureToTexture=function(T,G,$=null,K=null,X=0){T.isTexture!==!0&&(Xs("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,T=arguments[1],G=arguments[2],X=arguments[3]||0,$=null);let At,Dt,Kt,Bt,jt,ae,Vt,de,ve;const we=T.isCompressedTexture?T.mipmaps[X]:T.image;$!==null?(At=$.max.x-$.min.x,Dt=$.max.y-$.min.y,Kt=$.isBox3?$.max.z-$.min.z:1,Bt=$.min.x,jt=$.min.y,ae=$.isBox3?$.min.z:0):(At=we.width,Dt=we.height,Kt=we.depth||1,Bt=0,jt=0,ae=0),K!==null?(Vt=K.x,de=K.y,ve=K.z):(Vt=0,de=0,ve=0);const Re=le.convert(G.format),xe=le.convert(G.type);let ee;G.isData3DTexture?(I.setTexture3D(G,0),ee=U.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(I.setTexture2DArray(G,0),ee=U.TEXTURE_2D_ARRAY):(I.setTexture2D(G,0),ee=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,G.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,G.unpackAlignment);const xn=U.getParameter(U.UNPACK_ROW_LENGTH),Ee=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Oe=U.getParameter(U.UNPACK_SKIP_PIXELS),on=U.getParameter(U.UNPACK_SKIP_ROWS),be=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,we.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,we.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Bt),U.pixelStorei(U.UNPACK_SKIP_ROWS,jt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ae);const Qe=T.isDataArrayTexture||T.isData3DTexture,Ae=G.isDataArrayTexture||G.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const Je=Ct.get(T),bn=Ct.get(G),Ne=Ct.get(Je.__renderTarget),Ln=Ct.get(bn.__renderTarget);mt.bindFramebuffer(U.READ_FRAMEBUFFER,Ne.__webglFramebuffer),mt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ln.__webglFramebuffer);for(let Tn=0;Tn<Kt;Tn++)Qe&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ct.get(T).__webglTexture,X,ae+Tn),T.isDepthTexture?(Ae&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ct.get(G).__webglTexture,X,ve+Tn),U.blitFramebuffer(Bt,jt,At,Dt,Vt,de,At,Dt,U.DEPTH_BUFFER_BIT,U.NEAREST)):Ae?U.copyTexSubImage3D(ee,X,Vt,de,ve+Tn,Bt,jt,At,Dt):U.copyTexSubImage2D(ee,X,Vt,de,ve+Tn,Bt,jt,At,Dt);mt.bindFramebuffer(U.READ_FRAMEBUFFER,null),mt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ae?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(ee,X,Vt,de,ve,At,Dt,Kt,Re,xe,we.data):G.isCompressedArrayTexture?U.compressedTexSubImage3D(ee,X,Vt,de,ve,At,Dt,Kt,Re,we.data):U.texSubImage3D(ee,X,Vt,de,ve,At,Dt,Kt,Re,xe,we):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,X,Vt,de,At,Dt,Re,xe,we.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,X,Vt,de,we.width,we.height,Re,we.data):U.texSubImage2D(U.TEXTURE_2D,X,Vt,de,At,Dt,Re,xe,we);U.pixelStorei(U.UNPACK_ROW_LENGTH,xn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ee),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Oe),U.pixelStorei(U.UNPACK_SKIP_ROWS,on),U.pixelStorei(U.UNPACK_SKIP_IMAGES,be),X===0&&G.generateMipmaps&&U.generateMipmap(ee),mt.unbindTexture()},this.copyTextureToTexture3D=function(T,G,$=null,K=null,X=0){return T.isTexture!==!0&&(Xs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,K=arguments[1]||null,T=arguments[2],G=arguments[3],X=arguments[4]||0),Xs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,G,$,K,X)},this.initRenderTarget=function(T){Ct.get(T).__webglFramebuffer===void 0&&I.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?I.setTextureCube(T,0):T.isData3DTexture?I.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?I.setTexture2DArray(T,0):I.setTexture2D(T,0),mt.unbindTexture()},this.resetState=function(){C=0,R=0,A=null,mt.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Te._getDrawingBufferColorSpace(t),e.unpackColorSpace=Te._getUnpackColorSpace()}}class cr{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new pe(t),this.density=e}clone(){return new cr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Rh extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class eg{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ga,this.updateRanges=[],this.version=0,this.uuid=Qn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const rn=new H;class tr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Un(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ze(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Un(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Un(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Un(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Un(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array),o=ze(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new Ze(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new tr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ph extends Rs{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let is;const Fs=new H,ss=new H,os=new H,rs=new ft,Bs=new ft,Ih=new Ie,zo=new H,Hs=new H,Uo=new H,Sl=new ft,Yr=new ft,El=new ft;class ng extends Be{constructor(t=new Ph){if(super(),this.isSprite=!0,this.type="Sprite",is===void 0){is=new Le;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new eg(e,5);is.setIndex([0,1,2,0,2,3]),is.setAttribute("position",new tr(n,3,0,!1)),is.setAttribute("uv",new tr(n,2,3,!1))}this.geometry=is,this.material=t,this.center=new ft(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ss.setFromMatrixScale(this.matrixWorld),Ih.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),os.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ss.multiplyScalar(-os.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;No(zo.set(-.5,-.5,0),os,r,ss,s,o),No(Hs.set(.5,-.5,0),os,r,ss,s,o),No(Uo.set(.5,.5,0),os,r,ss,s,o),Sl.set(0,0),Yr.set(1,0),El.set(1,1);let a=t.ray.intersectTriangle(zo,Hs,Uo,!1,Fs);if(a===null&&(No(Hs.set(-.5,.5,0),os,r,ss,s,o),Yr.set(0,1),a=t.ray.intersectTriangle(zo,Uo,Hs,!1,Fs),a===null))return;const c=t.ray.origin.distanceTo(Fs);c<t.near||c>t.far||e.push({distance:c,point:Fs.clone(),uv:yn.getInterpolation(Fs,zo,Hs,Uo,Sl,Yr,El,new ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function No(i,t,e,n,s,o){rs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Bs.x=o*rs.x-s*rs.y,Bs.y=s*rs.x+o*rs.y):Bs.copy(rs),i.copy(t),i.x+=Bs.x,i.y+=Bs.y,i.applyMatrix4(Ih)}class ig extends sn{constructor(t=null,e=1,n=1,s,o,r,a,c,l=pn,h=pn,u,d){super(null,r,a,c,l,h,s,o,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class bl extends Ze{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const as=new Ie,Tl=new Ie,Oo=[],Al=new ki,sg=new Ie,ks=new E,Gs=new lo;class Pi extends E{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new bl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,sg)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ki),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,as),Al.copy(t.boundingBox).applyMatrix4(as),this.boundingBox.union(Al)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new lo),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,as),Gs.copy(t.boundingSphere).applyMatrix4(as),this.boundingSphere.union(Gs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(ks.geometry=this.geometry,ks.material=this.material,ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gs.copy(this.boundingSphere),Gs.applyMatrix4(n),t.ray.intersectsSphere(Gs)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,as),Tl.multiplyMatrices(n,as),ks.matrixWorld=Tl,ks.raycast(t,Oo);for(let r=0,a=Oo.length;r<a;r++){const c=Oo[r];c.instanceId=o,c.object=this,e.push(c)}Oo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new bl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ig(new Float32Array(s*this.count),s,this.count,rc,Fn));const o=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=s*t;o[c]=a,o.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class $e extends sn{constructor(t,e,n,s,o,r,a,c,l){super(t,e,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Vn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);const h=n[s],d=n[s+1]-h,f=(r-h)/d;return(s+f)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new ft:new H);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new H,s=[],o=[],r=[],a=new H,c=new Ie;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new H)}o[0]=new H,r[0]=new H;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(je(s[f-1].dot(s[f]),-1,1));o[f].applyMatrix4(c.makeRotationAxis(a,g))}r[f].crossVectors(s[f],o[f])}if(e===!0){let f=Math.acos(je(o[0].dot(o[t]),-1,1));f/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let g=1;g<=t;g++)o[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class fc extends Vn{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ft){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class og extends fc{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function pc(){let i=0,t=0,e=0,n=0;function s(o,r,a,c){i=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,h,u){let d=(r-o)/l-(a-o)/(l+h)+(a-r)/h,f=(a-r)/h-(c-r)/(h+u)+(c-a)/u;d*=h,f*=h,s(r,a,d,f)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const Fo=new H,qr=new pc,Zr=new pc,Jr=new pc;class rg extends Vn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%o]:(Fo.subVectors(s[0],s[1]).add(s[0]),l=Fo);const u=s[a%o],d=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(Fo.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=Fo),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),qr.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,x,p),Zr.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,x,p),Jr.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(qr.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Zr.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Jr.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(qr.calc(c),Zr.calc(c),Jr.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Cl(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*i+e}function ag(i,t){const e=1-i;return e*e*t}function cg(i,t){return 2*(1-i)*i*t}function lg(i,t){return i*i*t}function Zs(i,t,e,n){return ag(i,t)+cg(i,e)+lg(i,n)}function hg(i,t){const e=1-i;return e*e*e*t}function ug(i,t){const e=1-i;return 3*e*e*i*t}function dg(i,t){return 3*(1-i)*i*i*t}function fg(i,t){return i*i*i*t}function Js(i,t,e,n,s){return hg(i,t)+ug(i,e)+dg(i,n)+fg(i,s)}class Lh extends Vn{constructor(t=new ft,e=new ft,n=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ft){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Js(t,s.x,o.x,r.x,a.x),Js(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class pg extends Vn{constructor(t=new H,e=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new H){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Js(t,s.x,o.x,r.x,a.x),Js(t,s.y,o.y,r.y,a.y),Js(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Dh extends Vn{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class mg extends Vn{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zh extends Vn{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(Zs(t,s.x,o.x,r.x),Zs(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gg extends Vn{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(Zs(t,s.x,o.x,r.x),Zs(t,s.y,o.y,r.y),Zs(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Uh extends Vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],h=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return n.set(Cl(a,c.x,l.x,h.x,u.x),Cl(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ft().fromArray(s))}return this}}var Xa=Object.freeze({__proto__:null,ArcCurve:og,CatmullRomCurve3:rg,CubicBezierCurve:Lh,CubicBezierCurve3:pg,EllipseCurve:fc,LineCurve:Dh,LineCurve3:mg,QuadraticBezierCurve:zh,QuadraticBezierCurve3:gg,SplineCurve:Uh});class xg extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xa[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Xa[s.type]().fromJSON(s))}return this}}class Ya extends xg{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Dh(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new zh(this.currentPoint.clone(),new ft(t,e),new ft(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new Lh(this.currentPoint.clone(),new ft(t,e),new ft(n,s),new ft(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Uh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,o,r,a,c),this}absellipse(t,e,n,s,o,r,a,c){const l=new fc(t,e,n,s,o,r,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class di extends Le{constructor(t=[new ft(0,-.5),new ft(.5,0),new ft(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=je(s,0,Math.PI*2);const o=[],r=[],a=[],c=[],l=[],h=1/e,u=new H,d=new ft,f=new H,g=new H,x=new H;let p=0,m=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:p=t[w+1].x-t[w].x,m=t[w+1].y-t[w].y,f.x=m*1,f.y=-p,f.z=m*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:p=t[w+1].x-t[w].x,m=t[w+1].y-t[w].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(g)}for(let w=0;w<=e;w++){const M=n+w*h*s,v=Math.sin(M),P=Math.cos(M);for(let C=0;C<=t.length-1;C++){u.x=t[C].x*v,u.y=t[C].y,u.z=t[C].x*P,r.push(u.x,u.y,u.z),d.x=w/e,d.y=C/(t.length-1),a.push(d.x,d.y);const R=c[3*C+0]*v,A=c[3*C+1],y=c[3*C+0]*P;l.push(R,A,y)}}for(let w=0;w<e;w++)for(let M=0;M<t.length-1;M++){const v=M+w*t.length,P=v,C=v+t.length,R=v+t.length+1,A=v+1;o.push(P,C,A),o.push(R,A,C)}this.setIndex(o),this.setAttribute("position",new he(r,3)),this.setAttribute("uv",new he(a,2)),this.setAttribute("normal",new he(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new di(t.points,t.segments,t.phiStart,t.phiLength)}}class vn extends di{constructor(t=1,e=1,n=4,s=8){const o=new Ya;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new vn(t.radius,t.length,t.capSegments,t.radialSegments)}}class lr extends Le{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new H,h=new ft;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),r.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(r[d]/t+1)/2,h.y=(r[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new he(r,3)),this.setAttribute("normal",new he(a,3)),this.setAttribute("uv",new he(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Wt extends Le{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const h=[],u=[],d=[],f=[];let g=0;const x=[],p=n/2;let m=0;w(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new he(u,3)),this.setAttribute("normal",new he(d,3)),this.setAttribute("uv",new he(f,2));function w(){const v=new H,P=new H;let C=0;const R=(e-t)/n;for(let A=0;A<=o;A++){const y=[],_=A/o,b=_*(e-t)+t;for(let L=0;L<=s;L++){const D=L/s,N=D*c+a,z=Math.sin(N),k=Math.cos(N);P.x=b*z,P.y=-_*n+p,P.z=b*k,u.push(P.x,P.y,P.z),v.set(z,R,k).normalize(),d.push(v.x,v.y,v.z),f.push(D,1-_),y.push(g++)}x.push(y)}for(let A=0;A<s;A++)for(let y=0;y<o;y++){const _=x[y][A],b=x[y+1][A],L=x[y+1][A+1],D=x[y][A+1];(t>0||y!==0)&&(h.push(_,b,D),C+=3),(e>0||y!==o-1)&&(h.push(b,L,D),C+=3)}l.addGroup(m,C,0),m+=C}function M(v){const P=g,C=new ft,R=new H;let A=0;const y=v===!0?t:e,_=v===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,p*_,0),d.push(0,_,0),f.push(.5,.5),g++;const b=g;for(let L=0;L<=s;L++){const N=L/s*c+a,z=Math.cos(N),k=Math.sin(N);R.x=y*k,R.y=p*_,R.z=y*z,u.push(R.x,R.y,R.z),d.push(0,_,0),C.x=z*.5+.5,C.y=k*.5*_+.5,f.push(C.x,C.y),g++}for(let L=0;L<s;L++){const D=P+L,N=b+L;v===!0?h.push(N,N+1,D):h.push(N+1,N,D),A+=3}l.addGroup(m,A,v===!0?1:2),m+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Wn extends Wt{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Wn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class hr extends Le{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),l(n),h(),this.setAttribute("position",new he(o,3)),this.setAttribute("normal",new he(o.slice(),3)),this.setAttribute("uv",new he(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){const M=new H,v=new H,P=new H;for(let C=0;C<e.length;C+=3)f(e[C+0],M),f(e[C+1],v),f(e[C+2],P),c(M,v,P,w)}function c(w,M,v,P){const C=P+1,R=[];for(let A=0;A<=C;A++){R[A]=[];const y=w.clone().lerp(v,A/C),_=M.clone().lerp(v,A/C),b=C-A;for(let L=0;L<=b;L++)L===0&&A===C?R[A][L]=y:R[A][L]=y.clone().lerp(_,L/b)}for(let A=0;A<C;A++)for(let y=0;y<2*(C-A)-1;y++){const _=Math.floor(y/2);y%2===0?(d(R[A][_+1]),d(R[A+1][_]),d(R[A][_])):(d(R[A][_+1]),d(R[A+1][_+1]),d(R[A+1][_]))}}function l(w){const M=new H;for(let v=0;v<o.length;v+=3)M.x=o[v+0],M.y=o[v+1],M.z=o[v+2],M.normalize().multiplyScalar(w),o[v+0]=M.x,o[v+1]=M.y,o[v+2]=M.z}function h(){const w=new H;for(let M=0;M<o.length;M+=3){w.x=o[M+0],w.y=o[M+1],w.z=o[M+2];const v=p(w)/2/Math.PI+.5,P=m(w)/Math.PI+.5;r.push(v,1-P)}g(),u()}function u(){for(let w=0;w<r.length;w+=6){const M=r[w+0],v=r[w+2],P=r[w+4],C=Math.max(M,v,P),R=Math.min(M,v,P);C>.9&&R<.1&&(M<.2&&(r[w+0]+=1),v<.2&&(r[w+2]+=1),P<.2&&(r[w+4]+=1))}}function d(w){o.push(w.x,w.y,w.z)}function f(w,M){const v=w*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function g(){const w=new H,M=new H,v=new H,P=new H,C=new ft,R=new ft,A=new ft;for(let y=0,_=0;y<o.length;y+=9,_+=6){w.set(o[y+0],o[y+1],o[y+2]),M.set(o[y+3],o[y+4],o[y+5]),v.set(o[y+6],o[y+7],o[y+8]),C.set(r[_+0],r[_+1]),R.set(r[_+2],r[_+3]),A.set(r[_+4],r[_+5]),P.copy(w).add(M).add(v).divideScalar(3);const b=p(P);x(C,_+0,w,b),x(R,_+2,M,b),x(A,_+4,v,b)}}function x(w,M,v,P){P<0&&w.x===1&&(r[M]=w.x-1),v.x===0&&v.z===0&&(r[M]=P/2/Math.PI+.5)}function p(w){return Math.atan2(w.z,-w.x)}function m(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hr(t.vertices,t.indices,t.radius,t.details)}}class Fi extends hr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Fi(t.radius,t.detail)}}class Gn extends Ya{constructor(t){super(t),this.uuid=Qn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Ya().fromJSON(s))}return this}}const _g={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let o=Nh(i,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,c,l,h,u,d,f;if(n&&(o=Sg(i,t,o,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)u=i[g],d=i[g+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);f=Math.max(l-a,h-c),f=f!==0?32767/f:0}return no(o,r,e,a,c,f,0),r}};function Nh(i,t,e,n,s){let o,r;if(s===zg(i,t,e,n)>0)for(o=t;o<e;o+=n)r=Rl(o,i[o],i[o+1],r);else for(o=e-n;o>=t;o-=n)r=Rl(o,i[o],i[o+1],r);return r&&ur(r,r.next)&&(so(r),r=r.next),r}function Bi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ur(e,e.next)||Fe(e.prev,e,e.next)===0)){if(so(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function no(i,t,e,n,s,o,r){if(!i)return;!r&&o&&Cg(i,n,s,o);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,o?Mg(i,n,s,o):vg(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),so(i),i=l.next,a=l.next;continue}if(i=l,i===a){r?r===1?(i=wg(Bi(i),t,e),no(i,t,e,n,s,o,2)):r===2&&yg(i,t,e,n,s,o):no(Bi(i),t,e,n,s,o,1);break}}}function vg(i){const t=i.prev,e=i,n=i.next;if(Fe(t,e,n)>=0)return!1;const s=t.x,o=e.x,r=n.x,a=t.y,c=e.y,l=n.y,h=s<o?s<r?s:r:o<r?o:r,u=a<c?a<l?a:l:c<l?c:l,d=s>o?s>r?s:r:o>r?o:r,f=a>c?a>l?a:l:c>l?c:l;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&hs(s,a,o,c,r,l,g.x,g.y)&&Fe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Mg(i,t,e,n){const s=i.prev,o=i,r=i.next;if(Fe(s,o,r)>=0)return!1;const a=s.x,c=o.x,l=r.x,h=s.y,u=o.y,d=r.y,f=a<c?a<l?a:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,x=a>c?a>l?a:l:c>l?c:l,p=h>u?h>d?h:d:u>d?u:d,m=qa(f,g,t,e,n),w=qa(x,p,t,e,n);let M=i.prevZ,v=i.nextZ;for(;M&&M.z>=m&&v&&v.z<=w;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=p&&M!==s&&M!==r&&hs(a,h,c,u,l,d,M.x,M.y)&&Fe(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=f&&v.x<=x&&v.y>=g&&v.y<=p&&v!==s&&v!==r&&hs(a,h,c,u,l,d,v.x,v.y)&&Fe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=m;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=p&&M!==s&&M!==r&&hs(a,h,c,u,l,d,M.x,M.y)&&Fe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=w;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=p&&v!==s&&v!==r&&hs(a,h,c,u,l,d,v.x,v.y)&&Fe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function wg(i,t,e){let n=i;do{const s=n.prev,o=n.next.next;!ur(s,o)&&Oh(s,n,n.next,o)&&io(s,o)&&io(o,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(o.i/e|0),so(n),so(n.next),n=i=o),n=n.next}while(n!==i);return Bi(n)}function yg(i,t,e,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Ig(r,a)){let c=Fh(r,a);r=Bi(r,r.next),c=Bi(c,c.next),no(r,t,e,n,s,o,0),no(c,t,e,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function Sg(i,t,e,n){const s=[];let o,r,a,c,l;for(o=0,r=t.length;o<r;o++)a=t[o]*n,c=o<r-1?t[o+1]*n:i.length,l=Nh(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Pg(l));for(s.sort(Eg),o=0;o<s.length;o++)e=bg(s[o],e);return e}function Eg(i,t){return i.x-t.x}function bg(i,t){const e=Tg(i,t);if(!e)return t;const n=Fh(e,i);return Bi(n,n.next),Bi(e,e.next)}function Tg(i,t){let e=t,n=-1/0,s;const o=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const d=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=o&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===o))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0,u;e=s;do o>=e.x&&e.x>=c&&o!==e.x&&hs(r<l?o:n,r,c,l,r<l?n:o,r,e.x,e.y)&&(u=Math.abs(r-e.y)/(o-e.x),io(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Ag(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function Ag(i,t){return Fe(i.prev,i,t.prev)<0&&Fe(t.next,i,i.next)<0}function Cg(i,t,e,n){let s=i;do s.z===0&&(s.z=qa(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Rg(s)}function Rg(i){let t,e,n,s,o,r,a,c,l=1;do{for(e=i,i=null,o=null,r=0;e;){for(r++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;e=n}o.nextZ=null,l*=2}while(r>1);return i}function qa(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Pg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function hs(i,t,e,n,s,o,r,a){return(s-r)*(t-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(n-a)}function Ig(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Lg(i,t)&&(io(i,t)&&io(t,i)&&Dg(i,t)&&(Fe(i.prev,i,t.prev)||Fe(i,t.prev,t))||ur(i,t)&&Fe(i.prev,i,i.next)>0&&Fe(t.prev,t,t.next)>0)}function Fe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ur(i,t){return i.x===t.x&&i.y===t.y}function Oh(i,t,e,n){const s=Ho(Fe(i,t,e)),o=Ho(Fe(i,t,n)),r=Ho(Fe(e,n,i)),a=Ho(Fe(e,n,t));return!!(s!==o&&r!==a||s===0&&Bo(i,e,t)||o===0&&Bo(i,n,t)||r===0&&Bo(e,i,n)||a===0&&Bo(e,t,n))}function Bo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ho(i){return i>0?1:i<0?-1:0}function Lg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Oh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function io(i,t){return Fe(i.prev,i,i.next)<0?Fe(i,t,i.next)>=0&&Fe(i,i.prev,t)>=0:Fe(i,t,i.prev)<0||Fe(i,i.next,t)<0}function Dg(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Fh(i,t){const e=new Za(i.i,i.x,i.y),n=new Za(t.i,t.x,t.y),s=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function Rl(i,t,e,n){const s=new Za(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function so(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Za(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function zg(i,t,e,n){let s=0;for(let o=t,r=e-n;o<e;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}class fi{static area(t){const e=t.length;let n=0;for(let s=e-1,o=0;o<e;s=o++)n+=t[s].x*t[o].y-t[o].x*t[s].y;return n*.5}static isClockWise(t){return fi.area(t)<0}static triangulateShape(t,e){const n=[],s=[],o=[];Pl(t),Il(n,t);let r=t.length;e.forEach(Pl);for(let c=0;c<e.length;c++)s.push(r),r+=e[c].length,Il(n,e[c]);const a=_g.triangulate(n,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function Pl(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Il(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class bs extends Le{constructor(t=new Gn([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new he(s,3)),this.setAttribute("uv",new he(o,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:Ug;let M,v=!1,P,C,R,A;m&&(M=m.getSpacedPoints(h),v=!0,d=!1,P=m.computeFrenetFrames(h,!1),C=new H,R=new H,A=new H),d||(p=0,f=0,g=0,x=0);const y=a.extractPoints(l);let _=y.shape;const b=y.holes;if(!fi.isClockWise(_)){_=_.reverse();for(let B=0,q=b.length;B<q;B++){const U=b[B];fi.isClockWise(U)&&(b[B]=U.reverse())}}const D=fi.triangulateShape(_,b),N=_;for(let B=0,q=b.length;B<q;B++){const U=b[B];_=_.concat(U)}function z(B,q,U){return q||console.error("THREE.ExtrudeGeometry: vec does not exist"),B.clone().addScaledVector(q,U)}const k=_.length,j=D.length;function W(B,q,U){let vt,nt,Et;const mt=B.x-q.x,Lt=B.y-q.y,Ct=U.x-B.x,I=U.y-B.y,S=mt*mt+Lt*Lt,Y=mt*I-Lt*Ct;if(Math.abs(Y)>Number.EPSILON){const et=Math.sqrt(S),pt=Math.sqrt(Ct*Ct+I*I),it=q.x-Lt/et,zt=q.y+mt/et,Rt=U.x-I/pt,Ut=U.y+Ct/pt,me=((Rt-it)*I-(Ut-zt)*Ct)/(mt*I-Lt*Ct);vt=it+mt*me-B.x,nt=zt+Lt*me-B.y;const Tt=vt*vt+nt*nt;if(Tt<=2)return new ft(vt,nt);Et=Math.sqrt(Tt/2)}else{let et=!1;mt>Number.EPSILON?Ct>Number.EPSILON&&(et=!0):mt<-Number.EPSILON?Ct<-Number.EPSILON&&(et=!0):Math.sign(Lt)===Math.sign(I)&&(et=!0),et?(vt=-Lt,nt=mt,Et=Math.sqrt(S)):(vt=mt,nt=Lt,Et=Math.sqrt(S/2))}return new ft(vt/Et,nt/Et)}const xt=[];for(let B=0,q=N.length,U=q-1,vt=B+1;B<q;B++,U++,vt++)U===q&&(U=0),vt===q&&(vt=0),xt[B]=W(N[B],N[U],N[vt]);const yt=[];let St,Pt=xt.concat();for(let B=0,q=b.length;B<q;B++){const U=b[B];St=[];for(let vt=0,nt=U.length,Et=nt-1,mt=vt+1;vt<nt;vt++,Et++,mt++)Et===nt&&(Et=0),mt===nt&&(mt=0),St[vt]=W(U[vt],U[Et],U[mt]);yt.push(St),Pt=Pt.concat(St)}for(let B=0;B<p;B++){const q=B/p,U=f*Math.cos(q*Math.PI/2),vt=g*Math.sin(q*Math.PI/2)+x;for(let nt=0,Et=N.length;nt<Et;nt++){const mt=z(N[nt],xt[nt],vt);gt(mt.x,mt.y,-U)}for(let nt=0,Et=b.length;nt<Et;nt++){const mt=b[nt];St=yt[nt];for(let Lt=0,Ct=mt.length;Lt<Ct;Lt++){const I=z(mt[Lt],St[Lt],vt);gt(I.x,I.y,-U)}}}const ie=g+x;for(let B=0;B<k;B++){const q=d?z(_[B],Pt[B],ie):_[B];v?(R.copy(P.normals[0]).multiplyScalar(q.x),C.copy(P.binormals[0]).multiplyScalar(q.y),A.copy(M[0]).add(R).add(C),gt(A.x,A.y,A.z)):gt(q.x,q.y,0)}for(let B=1;B<=h;B++)for(let q=0;q<k;q++){const U=d?z(_[q],Pt[q],ie):_[q];v?(R.copy(P.normals[B]).multiplyScalar(U.x),C.copy(P.binormals[B]).multiplyScalar(U.y),A.copy(M[B]).add(R).add(C),gt(A.x,A.y,A.z)):gt(U.x,U.y,u/h*B)}for(let B=p-1;B>=0;B--){const q=B/p,U=f*Math.cos(q*Math.PI/2),vt=g*Math.sin(q*Math.PI/2)+x;for(let nt=0,Et=N.length;nt<Et;nt++){const mt=z(N[nt],xt[nt],vt);gt(mt.x,mt.y,u+U)}for(let nt=0,Et=b.length;nt<Et;nt++){const mt=b[nt];St=yt[nt];for(let Lt=0,Ct=mt.length;Lt<Ct;Lt++){const I=z(mt[Lt],St[Lt],vt);v?gt(I.x,I.y+M[h-1].y,M[h-1].x+U):gt(I.x,I.y,u+U)}}}ot(),ct();function ot(){const B=s.length/3;if(d){let q=0,U=k*q;for(let vt=0;vt<j;vt++){const nt=D[vt];rt(nt[2]+U,nt[1]+U,nt[0]+U)}q=h+p*2,U=k*q;for(let vt=0;vt<j;vt++){const nt=D[vt];rt(nt[0]+U,nt[1]+U,nt[2]+U)}}else{for(let q=0;q<j;q++){const U=D[q];rt(U[2],U[1],U[0])}for(let q=0;q<j;q++){const U=D[q];rt(U[0]+k*h,U[1]+k*h,U[2]+k*h)}}n.addGroup(B,s.length/3-B,0)}function ct(){const B=s.length/3;let q=0;ut(N,q),q+=N.length;for(let U=0,vt=b.length;U<vt;U++){const nt=b[U];ut(nt,q),q+=nt.length}n.addGroup(B,s.length/3-B,1)}function ut(B,q){let U=B.length;for(;--U>=0;){const vt=U;let nt=U-1;nt<0&&(nt=B.length-1);for(let Et=0,mt=h+p*2;Et<mt;Et++){const Lt=k*Et,Ct=k*(Et+1),I=q+vt+Lt,S=q+nt+Lt,Y=q+nt+Ct,et=q+vt+Ct;ht(I,S,Y,et)}}}function gt(B,q,U){c.push(B),c.push(q),c.push(U)}function rt(B,q,U){wt(B),wt(q),wt(U);const vt=s.length/3,nt=w.generateTopUV(n,s,vt-3,vt-2,vt-1);It(nt[0]),It(nt[1]),It(nt[2])}function ht(B,q,U,vt){wt(B),wt(q),wt(vt),wt(q),wt(U),wt(vt);const nt=s.length/3,Et=w.generateSideWallUV(n,s,nt-6,nt-3,nt-2,nt-1);It(Et[0]),It(Et[1]),It(Et[3]),It(Et[1]),It(Et[2]),It(Et[3])}function wt(B){s.push(c[B*3+0]),s.push(c[B*3+1]),s.push(c[B*3+2])}function It(B){o.push(B.x),o.push(B.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Ng(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Xa[s.type]().fromJSON(s)),new bs(n,t.options)}}const Ug={generateTopUV:function(i,t,e,n,s){const o=t[e*3],r=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new ft(o,r),new ft(a,c),new ft(l,h)]},generateSideWallUV:function(i,t,e,n,s,o){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],x=t[o*3],p=t[o*3+1],m=t[o*3+2];return Math.abs(a-h)<Math.abs(r-l)?[new ft(r,1-c),new ft(l,1-u),new ft(d,1-g),new ft(x,1-m)]:[new ft(a,1-c),new ft(h,1-u),new ft(f,1-g),new ft(p,1-m)]}};function Ng(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const o=i[n];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class mc extends hr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new mc(t.radius,t.detail)}}class gc extends Le{constructor(t=.5,e=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let u=t;const d=(e-t)/s,f=new H,g=new ft;for(let x=0;x<=s;x++){for(let p=0;p<=n;p++){const m=o+p/n*r;f.x=u*Math.cos(m),f.y=u*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<s;x++){const p=x*(n+1);for(let m=0;m<n;m++){const w=m+p,M=w,v=w+n+1,P=w+n+2,C=w+1;a.push(M,v,C),a.push(v,P,C)}}this.setIndex(a),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(l,3)),this.setAttribute("uv",new he(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gc(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Gi extends Le{constructor(t=new Gn([new ft(0,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],o=[],r=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new he(s,3)),this.setAttribute("normal",new he(o,3)),this.setAttribute("uv",new he(r,2));function l(h){const u=s.length/3,d=h.extractPoints(e);let f=d.shape;const g=d.holes;fi.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){const w=g[p];fi.isClockWise(w)===!0&&(g[p]=w.reverse())}const x=fi.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){const w=g[p];f=f.concat(w)}for(let p=0,m=f.length;p<m;p++){const w=f[p];s.push(w.x,w.y,0),o.push(0,0,1),r.push(w.x,w.y)}for(let p=0,m=x.length;p<m;p++){const w=x[p],M=w[0]+u,v=w[1]+u,P=w[2]+u;n.push(M,v,P),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Og(e,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const r=e[t.shapes[s]];n.push(r)}return new Gi(n,t.curveSegments)}}function Og(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Ve extends Le{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const h=[],u=new H,d=new H,f=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){const w=[],M=m/n;let v=0;m===0&&r===0?v=.5/e:m===n&&c===Math.PI&&(v=-.5/e);for(let P=0;P<=e;P++){const C=P/e;u.x=-t*Math.cos(s+C*o)*Math.sin(r+M*a),u.y=t*Math.cos(r+M*a),u.z=t*Math.sin(s+C*o)*Math.sin(r+M*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),p.push(C+v,1-M),w.push(l++)}h.push(w)}for(let m=0;m<n;m++)for(let w=0;w<e;w++){const M=h[m][w+1],v=h[m][w],P=h[m+1][w],C=h[m+1][w+1];(m!==0||r>0)&&f.push(M,v,C),(m!==n-1||c<Math.PI)&&f.push(v,P,C)}this.setIndex(f),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(x,3)),this.setAttribute("uv",new he(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ve(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Dn extends Le{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],c=[],l=[],h=new H,u=new H,d=new H;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const x=g/s*o,p=f/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(x),u.y=(t+e*Math.cos(p))*Math.sin(x),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const x=(s+1)*f+g-1,p=(s+1)*(f-1)+g-1,m=(s+1)*(f-1)+g,w=(s+1)*f+g;r.push(x,p,w),r.push(p,m,w)}this.setIndex(r),this.setAttribute("position",new he(a,3)),this.setAttribute("normal",new he(c,3)),this.setAttribute("uv",new he(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class V extends Rs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hh,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class xc extends Be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pe(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Bh extends xc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Kr=new Ie,Ll=new H,Dl=new H;class Hh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new uc,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ll.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ll),Dl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Dl),e.updateMatrixWorld(),Kr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Kr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const zl=new Ie,Vs=new H,$r=new H;class Fg extends Hh{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ft(4,2),this._viewportCount=6,this._viewports=[new Ue(2,1,1,1),new Ue(0,1,1,1),new Ue(3,1,1,1),new Ue(1,1,1,1),new Ue(3,0,1,1),new Ue(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Vs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Vs),$r.copy(n.position),$r.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt($r),n.updateMatrixWorld(),s.makeTranslation(-Vs.x,-Vs.y,-Vs.z),zl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zl)}}class er extends xc{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Fg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Bg extends Hh{constructor(){super(new Sh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class kh extends xc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.shadow=new Bg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Hg{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ul(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Ul();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Ul(){return performance.now()}const Nl=new Ie;class Gh{constructor(t,e,n=0,s=1/0){this.ray=new mh(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new hc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Nl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Nl),this}intersectObject(t,e=!0,n=[]){return Ja(t,this,n,e),n.sort(Ol),n}intersectObjects(t,e=!0,n=[]){for(let s=0,o=t.length;s<o;s++)Ja(t[s],this,n,e);return n.sort(Ol),n}}function Ol(i,t){return i.distance-t.distance}function Ja(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const o=i.children;for(let r=0,a=o.length;r<a;r++)Ja(o[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:nc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=nc);const Vh=15.8905,_c=49.0945,nr=6378137,oo=Math.PI/180,Wh=Math.cos(_c*oo);function He(i,t){const e=(i-Vh)*oo*nr*Wh,n=-(t-_c)*oo*nr;return{x:e,z:n}}function Xh(i,t){const e=Vh+i/(oo*nr*Wh),n=_c-t/(oo*nr);return{lon:e,lat:n}}function ko(i){let t=1/0,e=-1/0,n=1/0,s=-1/0,o=0,r=0;for(const c of i)c.x<t&&(t=c.x),c.x>e&&(e=c.x),c.z<n&&(n=c.z),c.z>s&&(s=c.z),o+=c.x,r+=c.z;const a=i.length||1;return{minX:t,maxX:e,minZ:n,maxZ:s,width:e-t,depth:s-n,centerX:o/a,centerZ:r/a}}function kg(i){if(!i||i.length<3)return{centerX:0,centerZ:0,length:10,thickness:10,angle:0};let t=1/0,e=null;for(let n=0;n<i.length;n++){const s=i[n],o=i[(n+1)%i.length],r=o.x-s.x,a=o.z-s.z,c=Math.hypot(r,a);if(c<.2)continue;const l=r/c,h=a/c,u=-h,d=l;let f=1/0,g=-1/0,x=1/0,p=-1/0;for(const v of i){const P=v.x*l+v.z*h,C=v.x*u+v.z*d;P<f&&(f=P),P>g&&(g=P),C<x&&(x=C),C>p&&(p=C)}const m=g-f,w=p-x,M=m*w;if(M<t){t=M;const v=(f+g)/2,P=(x+p)/2,C=v*l+P*u,R=v*h+P*d,A=m>=w,y=A?m:w,_=A?w:m,b=A?l:u,D=Math.atan2(-(A?h:d),b);e={centerX:C,centerZ:R,length:y,thickness:_,angle:D}}}return e||{centerX:0,centerZ:0,length:10,thickness:10,angle:0}}const Fl=He(15.88279,49.10027);class Gg{constructor(){this.enabled=!0,this.grid=null,this.mesh=null,this.meshSize=0,this.meshSegments=0,this.meshHeights=null,this.bridges=[],this.waterways=[]}setWaterways(t){this.waterways=t||[],this.updateGeometry()}getWaterwayCarve(t,e){if(!this.waterways.length)return{depth:0,bankT:0};let n=0,s=0;for(let o=0;o<this.waterways.length;o++){const r=this.waterways[o];if(t<r.minX||t>r.maxX||e<r.minZ||e>r.maxZ)continue;let a=1/0;for(let l=0;l<r.segs.length;l++){const h=r.segs[l],u=t-h.ax,d=e-h.az,f=Math.max(0,Math.min(1,(u*h.dx+d*h.dz)/h.lenSq)),g=h.ax+f*h.dx,x=h.az+f*h.dz,p=(t-g)*(t-g)+(e-x)*(e-x);p<a&&(a=p)}const c=r.halfWidth+r.bankWidth;if(a<c*c){const l=Math.sqrt(a);let h=0;if(l<=r.halfWidth)h=1;else{const d=(l-r.halfWidth)/r.bankWidth;h=1-d*d*(3-2*d)}const u=h*r.depth;u>n&&(n=u),h>s&&(s=h)}}return{depth:n,bankT:s}}addBridgeSurface({ax:t,az:e,bx:n,bz:s,halfWidth:o,getHeightAtT:r}){const a=n-t,c=s-e,l=a*a+c*c;l<1e-4||this.bridges.push({ax:t,az:e,bx:n,bz:s,dx:a,dz:c,lenSq:l,len:Math.sqrt(l),halfWidth:o,getHeightAtT:r})}async loadOptionalDem(t="terrain.json"){const e=[t,"/"+t.replace(/^\/+/,""),"game/dist/"+t.replace(/^\/+/,""),"/game/dist/"+t.replace(/^\/+/,"")];for(const n of e)try{const s=await fetch(n);if(!s.ok)continue;const o=await s.json();if(!o||!Array.isArray(o.heights)||!o.cols||!o.rows)continue;const r=o.baseElevation??0,a=new Float32Array(o.heights.length);for(let c=0;c<o.heights.length;c++)a[c]=o.heights[c]-r;return this.grid={minX:o.minX,maxX:o.maxX,minZ:o.minZ,maxZ:o.maxZ,cols:o.cols,rows:o.rows,heights:a},!0}catch{}return!1}getHeight(t,e){if(!this.enabled)return 0;let n;if(this.grid)n=this.sampleGrid(t,e);else{const s=Math.abs((t-100)*.65+(e-40)*.76),o=Math.min(26,Math.pow(s/260,1.45)*9.5),r=Math.sin(t*.0032)*Math.cos(e*.0028)*3.8+Math.sin((t+e)*.0065)*1.4,a=Math.hypot(t,e),c=Math.min(1,Math.max(.15,(a-120)/350)),l=(t-Fl.x)**2+(e-Fl.z)**2,h=11*Math.exp(-l/200);n=(o+r)*c+h}return this.waterways.length&&(n-=this.getWaterwayCarve(t,e).depth),n}sampleGrid(t,e){const n=this.grid,s=Math.max(0,Math.min(1,(t-n.minX)/(n.maxX-n.minX))),o=Math.max(0,Math.min(1,(e-n.minZ)/(n.maxZ-n.minZ))),r=s*(n.cols-1),a=o*(n.rows-1),c=Math.floor(r),l=Math.floor(a),h=Math.min(n.cols-1,c+1),u=Math.min(n.rows-1,l+1),d=r-c,f=a-l,g=n.heights[l*n.cols+c],x=n.heights[l*n.cols+h],p=n.heights[u*n.cols+c],m=n.heights[u*n.cols+h],w=g*(1-d)+x*d,M=p*(1-d)+m*d;return w*(1-f)+M*f}_mapAxis(t,e){const n=Math.abs(t);return Math.sign(t)*(.18*n+.82*n*n)*e}_unmapAxis(t,e){const n=Math.min(1,Math.abs(t)/e),s=(-.18+Math.sqrt(.18*.18+4*.82*n))/(2*.82);return Math.sign(t)*s}createMesh(t=3600,e=128){const n=new kn(t,t,e,e);n.rotateX(-Math.PI/2);const s=t*.5,o=n.attributes.position,r=e+1;for(let c=0;c<=e;c++){const l=c/e*2-1,h=this._mapAxis(l,s);for(let u=0;u<=e;u++){const d=u/e*2-1,f=this._mapAxis(d,s),g=c*r+u;o.setX(g,f),o.setZ(g,h)}}this.geometry=n,this.meshSize=t,this.meshSegments=e,this.meshHeights=new Float32Array((e+1)*(e+1)),this.updateGeometry();const a=new V({vertexColors:!0,roughness:.92,metalness:.02});return this.mesh=new E(n,a),this.mesh.receiveShadow=!0,this.mesh}getSurfaceHeight(t,e){if(!this.enabled)return 0;let n;if(!this.meshHeights||!this.meshSegments||!this.meshSize)n=this.getHeight(t,e);else{const s=this.meshSize*.5,o=this.meshSegments;if(Math.abs(t)>=s||Math.abs(e)>=s)n=this.getHeight(t,e);else{const r=(this._unmapAxis(t,s)+1)*.5*o,a=(this._unmapAxis(e,s)+1)*.5*o,c=Math.min(o-1,Math.max(0,Math.floor(r))),l=Math.min(o-1,Math.max(0,Math.floor(a))),h=r-c,u=a-l,d=o+1,f=this.meshHeights[l*d+c],g=this.meshHeights[l*d+(c+1)],x=this.meshHeights[(l+1)*d+c],p=this.meshHeights[(l+1)*d+(c+1)];h+u<=1?n=f+h*(g-f)+u*(x-f):n=p+(1-h)*(x-p)+(1-u)*(g-p)}}for(let s=0;s<this.bridges.length;s++){const o=this.bridges[s],r=t-o.ax,a=e-o.az,c=(r*o.dx+a*o.dz)/o.lenSq;if(c>=-.02&&c<=1.02&&Math.abs(r*-o.dz+a*o.dx)/o.len<=o.halfWidth){const h=o.getHeightAtT(Math.max(0,Math.min(1,c)));h>n&&(n=h)}}return n}updateGeometry(){if(!this.geometry)return;const t=this.geometry.attributes.position,e=new Float32Array(t.count*3),n=new pe;for(let s=0;s<t.count;s++){const o=t.getX(s),r=t.getZ(s),a=this.getHeight(o,r);t.setY(s,a),this.meshHeights&&(this.meshHeights[s]=a);const c=Math.max(0,Math.min(1,a/75));let l=.32+c*.14,h=.48+c*.1,u=.26+c*.08;if(this.waterways.length){const d=this.getWaterwayCarve(o,r).bankT;d>.05&&(l=l*(1-d)+.36*d,h=h*(1-d)+.33*d,u=u*(1-d)+.28*d)}n.setRGB(l,h,u),e[s*3]=n.r,e[s*3+1]=n.g,e[s*3+2]=n.b}this.geometry.setAttribute("color",new Ze(e,3)),t.needsUpdate=!0,this.geometry.computeVertexNormals()}}function cs(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,c=new Le;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0;const u=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(const h in o){const u=Bl(o[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in r){const u=r[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let x=0;x<r[h].length;++x)f.push(r[h][x][d]);const g=Bl(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Bl(i){let t,e,n,s=-1,o=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*e}const r=new t(o),a=new Ze(r,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){const x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else r.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const ms=new Map;function Vg(i="house"){const t=`facade:${i}`;if(ms.has(t))return ms.get(t);const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d"),s={house:{wall:"#f8f6f0",trim:"#ffffff",window:"#334155",glass:"#64748b",plinth:"#a8a29e"},historic:{wall:"#faf5e8",trim:"#ffffff",window:"#451a03",glass:"#475569",plinth:"#78716c"},commercial:{wall:"#f5f5f4",trim:"#ffffff",window:"#0f172a",glass:"#38bdf8",plinth:"#475569"},apartments:{wall:"#f1f5f9",trim:"#ffffff",window:"#1e293b",glass:"#475569",plinth:"#64748b"},industrial:{wall:"#cbd5e1",trim:"#e2e8f0",window:"#1e293b",glass:"#334155",plinth:"#475569"},garage:{wall:"#e7e5e4",trim:"#f5f5f4",window:"#292524",glass:"#57534e",plinth:"#78716c"},hotel_opera:{wall:"#d5cebc",trim:"#f8fafc",window:"#1e293b",glass:"#4b6178",plinth:"#bfb7a3"},radnice:{wall:"#d6d0c4",trim:"#efe9da",window:"#1e293b",glass:"#3b4e63",plinth:"#a8a29e"}},o=s[i]||s.house;n.fillStyle=o.wall,n.fillRect(0,0,256,256);for(let a=0;a<900;a++){const c=a*73%256,l=a*137%256;n.fillStyle=a%2===0?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.04)",n.fillRect(c,l,3,3)}if(i==="industrial"){n.fillStyle="rgba(0,0,0,0.08)";for(let a=0;a<256;a+=16)n.fillRect(a,0,2,256);n.fillStyle=o.glass,n.fillRect(16,40,224,48),n.strokeStyle=o.trim,n.lineWidth=4,n.strokeRect(16,40,224,48)}else if(i==="garage"){n.fillStyle="#64748b",n.fillRect(42,70,172,168),n.strokeStyle=o.trim,n.lineWidth=5,n.strokeRect(42,70,172,168),n.fillStyle="rgba(0,0,0,0.18)";for(let a=90;a<230;a+=18)n.fillRect(46,a,164,3)}else if(i==="hotel_opera"){n.fillStyle="rgba(0,0,0,0.08)";for(let h=0;h<256;h+=64)n.fillRect(h,0,2,256);n.fillStyle=o.plinth,n.fillRect(0,232,256,24),n.fillStyle="rgba(0,0,0,0.1)",n.fillRect(0,230,256,3);const a=58,c=114;n.fillStyle=o.trim,n.fillRect(0,a-6,256,c+12);const l=n.createLinearGradient(0,a,0,a+c);l.addColorStop(0,o.glass),l.addColorStop(1,o.window),n.fillStyle=l,n.fillRect(0,a,256,c),n.fillStyle=o.trim;for(let h=0;h<256;h+=64)n.fillRect(h-3,a,6,c),n.fillRect(h+30,a,3,c);n.fillStyle="#9ca3af",n.fillRect(0,a+c+6,256,6)}else if(i==="radnice"){n.fillStyle=o.plinth,n.fillRect(0,224,256,32),n.fillStyle="rgba(0,0,0,0.08)",n.fillRect(0,222,256,3);for(const a of[26,98,170]){n.fillStyle=o.trim,n.fillRect(a-5,42,66,132),n.fillStyle="#8b5e34",n.fillRect(a-2,45,60,126);const c=n.createLinearGradient(a,48,a+54,168);c.addColorStop(0,o.glass),c.addColorStop(1,o.window),n.fillStyle=c,n.fillRect(a+2,48,52,120),n.fillStyle=o.trim,n.fillRect(a+26,48,4,120),n.fillRect(a+2,102,52,4)}n.fillStyle="#1d4ed8",n.fillRect(96,188,64,26),n.strokeStyle="#f8fafc",n.lineWidth=2,n.strokeRect(96,188,64,26)}else{n.fillStyle=o.plinth,n.fillRect(0,238,256,18);const a=i==="apartments"?68:54,c=i==="historic"?112:96,l=i==="historic"?58:68;for(const h of[34,152]){n.fillStyle=o.trim,n.fillRect(h-6,l-6,a+12,c+12);const u=n.createLinearGradient(h,l,h+a,l+c);u.addColorStop(0,o.glass),u.addColorStop(1,o.window),n.fillStyle=u,n.fillRect(h,l,a,c),n.fillStyle=o.trim,n.fillRect(h+a/2-2,l,4,c),n.fillRect(h,l+c*.45,a,4),n.fillStyle=o.plinth,n.fillRect(h-8,l+c+4,a+16,7)}}const r=new $e(e);return r.wrapS=nn,r.wrapT=nn,r.colorSpace=Pe,r.repeat.set(1/6,1/3.2),ms.set(t,r),r}function wi(i="tile"){const t=`roof:${i}`;if(ms.has(t))return ms.get(t);const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d");if(i==="flat"){n.fillStyle="#64748b",n.fillRect(0,0,256,256);for(let o=0;o<1200;o++)n.fillStyle=o%2===0?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.07)",n.fillRect(o*59%256,o*97%256,3,3)}else{n.fillStyle="#9a3412",n.fillRect(0,0,256,256);for(let o=0;o<256;o+=24){n.fillStyle="rgba(0,0,0,0.22)",n.fillRect(0,o,256,3);for(let r=o%48===0?0:12;r<256;r+=24)n.fillStyle="rgba(255,255,255,0.07)",n.fillRect(r,o+3,18,18),n.fillStyle="rgba(0,0,0,0.12)",n.fillRect(r+20,o+3,4,21)}}const s=new $e(e);return s.wrapS=nn,s.wrapT=nn,s.colorSpace=Pe,s.repeat.set(1/4,1/4),ms.set(t,s),s}function Ka(i,t,e,n){const s=document.createElement("canvas");s.width=512,s.height=96;const o=s.getContext("2d");o.font="bold 34px system-ui, -apple-system, sans-serif";const r=o.measureText(i),c=Math.min(490,Math.max(140,r.width+28*2)),l=(512-c)/2;o.fillStyle="rgba(15, 23, 42, 0.82)",Hl(o,l,14,c,64,16),o.fill(),o.strokeStyle="rgba(253, 230, 138, 0.75)",o.lineWidth=3,Hl(o,l,14,c,64,16),o.stroke(),o.fillStyle="#f8fafc",o.textAlign="center",o.textBaseline="middle",o.fillText(i,256,47,460);const h=new $e(s);h.colorSpace=Pe;const u=new Ph({map:h,transparent:!0,depthWrite:!1}),d=new ng(u);return d.position.set(t,e,n),d.scale.set(18,3.4,1),d}function Hl(i,t,e,n,s,o){i.beginPath(),i.moveTo(t+o,e),i.lineTo(t+n-o,e),i.quadraticCurveTo(t+n,e,t+n,e+o),i.lineTo(t+n,e+s-o),i.quadraticCurveTo(t+n,e+s,t+n-o,e+s),i.lineTo(t+o,e+s),i.quadraticCurveTo(t,e+s,t,e+s-o),i.lineTo(t,e+o),i.quadraticCurveTo(t,e,t+o,e),i.closePath()}const Hi={namesti:{label:"Náměstí Míru",lon:15.8929,lat:49.09445},zamek:{label:"Zámek Jaroměřice nad Rokytnou",lon:15.8919,lat:49.0938},kostel:{label:"Kostel sv. Markéty",lon:15.891,lat:49.0939},radnice:{label:"Radnice",lon:15.8932,lat:49.094},nadrazi:{label:"Nádraží",lon:15.8825,lat:49.0985},ebott:{label:"Hora Ebott",lon:15.88279,lat:49.10027},bonov:{label:"Boňov",lon:15.9186,lat:49.1178},ohrazenice:{label:"Ohrazenice",lon:15.8911,lat:49.0557},popovice:{label:"Popovice",lon:15.8603,lat:49.0978},prilozany:{label:"Příložany",lon:15.9295,lat:49.102},ratiborice:{label:"Ratibořice",lon:15.9079,lat:49.1326},vacenovice:{label:"Vacenovice",lon:15.8682,lat:49.1225},blatnice:{label:"Blatnice",lon:15.87025,lat:49.06941},bohusice:{label:"Bohušice",lon:15.85232,lat:49.08532},lesunky:{label:"Lesůňky",lon:15.84157,lat:49.10775},lukov:{label:"Lukov",lon:15.832,lat:49.073},pristpo:{label:"Příštpo",lon:15.938,lat:49.072}};function Wg(i,t,e){const n=((t==null?void 0:t.name)||"").toLowerCase();if(i==="way/92440227"||(t==null?void 0:t.historic)==="castle"||n.includes("zámek"))return"zamek";if(i==="way/92440224"||(t==null?void 0:t.building)==="church"||n.includes("markét"))return"kostel";if(i==="way/322209817"||(t==null?void 0:t.building)==="chapel"&&n.includes("vít"))return"kaple_ohrazenice";if(i==="way/358380911"||(t==null?void 0:t.building)==="school"&&n.includes("březin"))return"zs_breziny";if(i==="way/113942423")return"hotel_opera";if(i==="way/358381165")return"od_rokyta";if(i==="way/358383368")return"k_raji_405";if(i==="way/127708726"||n.includes("radnice"))return"radnice";if(i==="way/358381087"||(t==null?void 0:t.building)==="chapel"&&n.includes("kateřin"))return"kaple_katerina";if(i==="way/380109231"||(t==null?void 0:t.building)==="chapel"&&n.includes("antonín"))return"kaple_popovice";if(i==="way/380110467")return"kaple_prilozany";if(i==="way/358380946")return"kaple_josef";if(i==="way/358382939")return"stara_zbrojnice";if(i==="way/831217442"||(t==null?void 0:t.amenity)==="fire_station"||n.includes("hasiči"))return"nova_zbrojnice";if(i==="way/379154516"||(t==null?void 0:t.amenity)==="bus_station"||n.includes("autobusové nádraží"))return"autobusove_nadrazi";const s=He(Hi.nadrazi.lon,Hi.nadrazi.lat);return(t==null?void 0:t.railway)==="station"||n.includes("nádraží")||Math.hypot(e.x-s.x,e.z-s.z)<35?"nadrazi":null}function Xg(i,t,e,n=null){const s=new fe,o=i==="zamek"?125.87:n&&["nova_zbrojnice","stara_zbrojnice","autobusove_nadrazi","hotel_opera","od_rokyta","k_raji_405","radnice"].includes(i)?n.centerX:t.centerX,r=i==="zamek"?85.97:n&&["nova_zbrojnice","stara_zbrojnice","autobusove_nadrazi","hotel_opera","od_rokyta","k_raji_405","radnice"].includes(i)?n.centerZ:t.centerZ;return s.position.set(o,e,r),i==="zamek"?Yg(s,t):i==="kostel"?qg(s,t):i==="radnice"||(i==="stara_zbrojnice"?ex(s,t,n):i==="nova_zbrojnice"?nx(s,t,n):i==="nadrazi"?Zg(s,t):i==="autobusove_nadrazi"?tx(s,t,n):i==="kaple_ohrazenice"?Jg(s,t):i==="zs_breziny"?Kg(s,t):i==="kaple_katerina"?$g(s,t):i==="kaple_popovice"?jg(s,t):i==="kaple_prilozany"?Qg(s,t):i==="kaple_josef"?rx(s,t):i==="hotel_opera"?ix(s,t,n):i==="od_rokyta"?sx(s,t,n):i==="zdravotni_stredisko"?ox(s,t):i==="k_raji_405"&&ax(s,t,n)),s.traverse(a=>{a.isMesh&&(a.castShadow=!0,a.receiveShadow=!0)}),s}function Yg(i,t){i.rotation.y=-.2888;const e=Math.max(66,Math.min(92,t.width*.94)),n=Math.max(46,Math.min(72,t.depth*.92)),s=new V({color:16043883,roughness:.76}),o=new V({color:14264120,roughness:.78}),r=new V({color:16710119,roughness:.68}),a=new V({map:wi("tile"),color:12730636,roughness:.65}),c=new V({color:1976635,roughness:.3,metalness:.2}),l=new V({color:4531993,roughness:.75}),h={wallMat:s,ochreDarkMat:o,trimMat:r,roofMat:a,winMat:c,shutterMat:l},u=15.2,d=12.5;Go(i,0,0,e,d,u,4.6,!0,h,{longBays:11,endBays:3});const g=16.5,x=d+3.2,p=u+2.4,m=new E(new F(g,p,x),s);m.position.set(0,p/2,0),i.add(m);for(const L of[1.6,5.2,10,14.5,p]){const D=new E(new F(g+.5,.5,x+.5),r);D.position.set(0,L,0),i.add(D)}for(const L of[-1,1]){const D=L*(x/2+.06);for(let N=0;N<4;N++){const z=-g/2+.8+N*((g-1.6)/3),k=new E(new F(.95,p,.35),o);k.position.set(z,p/2,D),i.add(k)}for(let N=-1;N<=1;N++){const z=N*4.6;if(N===0){const j=new E(new F(2.4,3.8,.35),c);j.position.set(z,1.9,D),i.add(j)}else gs(i,z,3,D,0,h,!1);gs(i,z,7.6,D,0,h,!0),gs(i,z,12.2,D,0,h,!1);const k=new E(new F(1.7,2.2,.3),c);k.position.set(z,16,D),i.add(k)}}const w=En(g+.6,x+.6,4,!1,a);w.position.set(0,p,0),i.add(w);for(const L of[-1,1]){const D=pi(g-.4,3.7,r);D.position.set(0,p,L*(x/2+.14)),L<0&&(D.rotation.y=Math.PI),i.add(D)}const M=n*.44,v=e*.36,P=d/2+M/2-1;for(const L of[-1,1]){const D=L*v;Go(i,D,P,d,M,u-.6,3.8,!1,h,{longBays:7,endBays:3,addFrontPortal:!0,addAtticPanels:!0});const N=pi(d-.4,3.5,r);N.position.set(D,u+2.4,P+M/2+.12),i.add(N)}const C=n*.38,R=-(d/2+C/2-1);for(const L of[-1,1]){const D=L*v;Go(i,D,R,d,C,u-1.2,3.8,!1,h,{longBays:6,endBays:3,addAtticPanels:!0});const N=pi(d-.4,3.5,r);N.position.set(D,u+1.8,R-C/2-.12),N.rotation.y=Math.PI,i.add(N)}const A=R-C/2+1.5;for(const L of[-1,1]){const D=new E(new F(1.4,4.2,1.4),r);D.position.set(L*4.5,2.1,A),i.add(D)}const y=new E(new F(v-d/2-5,1.6,.7),r);y.position.set(-(v-d/2+4.5)/2,.8,A),i.add(y);const _=y.clone();_.position.x=-y.position.x,i.add(_);const b=16;Go(i,-e/2-b/2+2,-2,b,10.5,12.2,3.4,!0,h,{longBays:3,endBays:2})}function gs(i,t,e,n,s,o,r=!1){const a=new fe;a.position.set(t,e,n),a.rotation.y=s;const c=new E(new F(1.9,2.7,.18),o.trimMat);a.add(c);const l=new E(new F(1.35,2.25,.24),r?o.shutterMat:o.winMat);if(a.add(l),r){const h=new E(new F(2.2,.3,.34),o.trimMat);h.position.y=1.5,a.add(h)}i.add(a)}function Go(i,t,e,n,s,o,r,a,c,l={}){const{wallMat:h,ochreDarkMat:u,trimMat:d,roofMat:f}=c,g=l.addAtticPanels?o+3:o,x=new E(new F(n,g,s),h);x.position.set(t,g/2,e),i.add(x);const p=new E(new F(n+.4,2.2,s+.4),u);p.position.set(t,1.1,e),i.add(p);for(const C of[2.3,6.4,10.6,o-.15,g-.15]){if(C>g)continue;const R=new E(new F(n+.5,.38,s+.5),d);R.position.set(t,C,e),i.add(R)}const m=En(n+.8,s+.8,r,a,f);m.position.set(t,g,e),i.add(m);const w=new E(new F(1.2,r+1.4,1.2),d);w.position.set(t+(a?n*.22:0),g+(r+1.4)/2,e+(a?0:s*.2)),i.add(w);const M=[4.3,8.5,12.6],v=l.longBays||7;if(a){const C=(n-3.6)/v;for(let R=0;R<v;R++){const A=t-(v-1)*C/2+R*C;for(const y of[-1,1]){const _=e+y*(s/2+.05);M.forEach((b,L)=>gs(i,A,b,_,0,c,L===1))}}}else{const C=(s-3.6)/v;for(let R=0;R<v;R++){const A=e-(v-1)*C/2+R*C;for(const y of[-1,1]){const _=t+y*(n/2+.05);M.forEach((b,L)=>gs(i,_,b,A,Math.PI/2,c,L===1))}}}const P=l.endBays||3;if(!a){const C=(n-2.6)/P;for(const R of[-1,1]){const A=e+R*(s/2+.05);for(let y=0;y<=P;y++){const _=t-n/2+.65+y*((n-1.3)/P),b=new E(new F(.75,g-2.3,.26),u);b.position.set(_,2.3+(g-2.3)/2,A),i.add(b)}for(let y=0;y<P;y++){const _=t-(P-1)*C/2+y*C;if(M.forEach((b,L)=>gs(i,_,b,A,0,c,L===1)),l.addAtticPanels){const b=new E(new F(2.2,2.1,.2),d);b.position.set(_,o+1.45,A),i.add(b)}}if(l.addFrontPortal&&R>0){const y=new E(new F(2.1,2.1,.28),c.winMat);y.position.set(t,1.05,A),i.add(y)}}}}function En(i,t,e,n,s){const o=i/2,r=t/2,a=new Gn;if(n){a.moveTo(-r,0),a.lineTo(r,0),a.lineTo(0,e),a.closePath();const l=new bs(a,{depth:i,bevelEnabled:!1});return l.rotateY(Math.PI/2),l.translate(-o,0,0),new E(l,s)}a.moveTo(-o,0),a.lineTo(o,0),a.lineTo(0,e),a.closePath();const c=new bs(a,{depth:t,bevelEnabled:!1});return c.translate(0,0,-r),new E(c,s)}function pi(i,t,e){const n=i/2,s=new Gn;s.moveTo(-n,0),s.lineTo(n,0),s.lineTo(0,t),s.closePath();const o=new Gi(s);return new E(o,e)}function qg(i,t){const e=Math.max(22,Math.min(34,t.width*.88)),n=Math.max(30,Math.min(46,t.depth*.88)),s=e*.48,o=Math.max(s*.94,n*.46),r=new V({color:16446432,roughness:.78}),a=new V({color:14854203,roughness:.74}),c=new V({color:3883596,roughness:.48,metalness:.25}),l=new V({color:5397352,roughness:.45,metalness:.3}),h=new V({color:1976635,roughness:.35,metalness:.2}),u=new V({color:16436245,roughness:.25,metalness:.8});new V({color:16317180,roughness:.3});const d=.24,f=-Math.PI/2+d,g=Math.PI*2-d*2,x=new E(new Wt(s+.5,s+.7,2.4,24,1,!0,f,g),a);x.scale.set(1,1,o/s),x.position.set(0,1.2,-n*.04),i.add(x);const p=14.5,m=new E(new Wt(s,s,p,24,1,!0,f,g),r);m.scale.set(1,1,o/s),m.position.set(0,2.4+p/2,-n*.04),i.add(m);const w=document.createElement("canvas");w.width=512,w.height=256;const M=w.getContext("2d");M.fillStyle="#e7d8c5",M.fillRect(0,0,512,256);const v=M.createLinearGradient(0,0,0,72);v.addColorStop(0,"#c29b70"),v.addColorStop(.5,"#9f7b65"),v.addColorStop(1,"#d8c3a5"),M.fillStyle=v,M.fillRect(0,0,512,72);for(let dt=0;dt<4;dt++){const J=dt*128;M.fillStyle="#b98374",M.fillRect(J+6,72,24,184),M.fillStyle="#d4af37",M.fillRect(J+4,72,28,12),M.fillStyle="#5c4033",M.fillRect(J+48,110,54,95)}const P=new $e(w);P.wrapS=nn,P.colorSpace=Pe,P.repeat.set(3,1);const C=new V({map:P,roughness:.72,side:qe}),R=new E(new Wt(s-.55,s-.55,p+2.4,24,1,!0,f,g),C);R.scale.set(1,1,o/s),R.position.set(0,(p+2.4)/2,-n*.04),i.add(R);const A=12;for(let dt=0;dt<A;dt++){const J=dt/A*Math.PI*2;if(dt!==6){const se=Math.cos(J)*s,Yt=-n*.04+Math.sin(J)*o,te=new E(new F(1.15,p,.7),a);te.position.set(se,2.4+p/2,Yt),te.rotation.y=-J+Math.PI/2,i.add(te)}const _t=J+Math.PI/A,Nt=Math.cos(_t)*(s-.05),Gt=-n*.04+Math.sin(_t)*(o-.05),Xt=new E(new F(1.7,4.4,.4),h);Xt.position.set(Nt,10.5,Gt),Xt.rotation.y=-_t+Math.PI/2,i.add(Xt)}const y=new E(new Wt(s+.8,s+.4,1.2,24),a);y.scale.set(1,1,o/s),y.position.set(0,17.3,-n*.04),i.add(y);const _=s*.82,b=o*.82,L=new V({color:16446432,roughness:.75,side:Ce}),D=new E(new Wt(_,_,5.2,24,1,!0),L);D.scale.set(1,1,b/_),D.position.set(0,20.5,-n*.04),i.add(D);for(let dt=0;dt<10;dt++){const J=dt/10*Math.PI*2,_t=Math.cos(J)*_,Nt=-n*.04+Math.sin(J)*b,Gt=new E(new F(1.5,3,.4),h);Gt.position.set(_t,20.5,Nt),Gt.rotation.y=-J+Math.PI/2,i.add(Gt)}const N=new E(new Wt(_+.6,_+.2,.9,24),a);N.scale.set(1,1,b/_),N.position.set(0,23.3,-n*.04),i.add(N);const z=new fe;z.position.set(0,23.6,-n*.04),z.scale.set(1,1.05,b/_);const k=new E(new Ve(_*.98,24,14,0,Math.PI*2,0,Math.PI*.5),c);z.add(k);const j=document.createElement("canvas");j.width=512,j.height=512;const W=j.getContext("2d"),xt=W.createRadialGradient(256,256,24,256,256,256);xt.addColorStop(0,"#fef3c7"),xt.addColorStop(.35,"#e6b87d"),xt.addColorStop(.7,"#9c6b4e"),xt.addColorStop(1,"#6b4c3b"),W.fillStyle=xt,W.fillRect(0,0,512,512),W.strokeStyle="rgba(250, 204, 21, 0.45)",W.lineWidth=6;for(let dt=80;dt<=230;dt+=50)W.beginPath(),W.arc(256,256,dt,0,Math.PI*2),W.stroke();const yt=new $e(j);yt.colorSpace=Pe;const St=new V({map:yt,roughness:.7,side:qe}),Pt=new E(new Ve(_*.94,24,14,0,Math.PI*2,0,Math.PI*.5),St);z.add(Pt);for(let dt=0;dt<12;dt++){const J=dt/12*Math.PI*2,_t=new E(new Dn(_*.985,.22,6,16,Math.PI*.5),l);_t.rotation.y=J,z.add(_t)}i.add(z);const ie=23.6+_*1.05,ot=new E(new Wt(2.7,2.9,1,12),a);ot.position.set(0,ie-.3,-n*.04),i.add(ot);const ct=new E(new Wt(2.3,2.4,4.4,12),r);ct.position.set(0,ie+2.2,-n*.04),i.add(ct);for(let dt=0;dt<6;dt++){const J=dt/6*Math.PI*2,_t=new E(new F(.9,2.4,.3),h);_t.position.set(Math.cos(J)*2.25,ie+2.2,-n*.04+Math.sin(J)*2.25),_t.rotation.y=-J+Math.PI/2,i.add(_t)}const ut=new E(new Wt(2.65,2.4,.55,12),a);ut.position.set(0,ie+4.4,-n*.04),i.add(ut);const gt=dr(2.8,4.2,c);gt.position.set(0,ie+4.3,-n*.04),i.add(gt);const rt=Sn(2.2,u);rt.position.set(0,ie+8.5,-n*.04),i.add(rt);const ht=7.8,wt=32.5,It=-s*.96,B=o*.92,q=-n*.04,U=()=>{const dt=document.createElement("canvas");dt.width=256,dt.height=256;const J=dt.getContext("2d");J.fillStyle="#e2a83b",J.fillRect(0,0,256,256),J.fillStyle="rgba(120, 72, 10, 0.28)";for(let Nt=16;Nt<256;Nt+=32)J.fillRect(0,Nt,256,3);J.fillStyle="rgba(255, 240, 195, 0.22)";for(let Nt=19;Nt<256;Nt+=32)J.fillRect(0,Nt,256,2);const _t=new $e(dt);return _t.wrapS=nn,_t.wrapT=nn,_t.repeat.set(1,2),_t.colorSpace=Pe,_t},vt=()=>{const dt=document.createElement("canvas");dt.width=128,dt.height=192;const J=dt.getContext("2d");J.fillStyle="#2b2420",J.fillRect(0,0,128,192);const _t=J.createLinearGradient(0,0,128,192);_t.addColorStop(0,"#3e4756"),_t.addColorStop(.5,"#272c35"),_t.addColorStop(1,"#1e2229"),J.fillStyle=_t,J.fillRect(8,8,112,176),J.fillStyle="#5c432d";for(let Gt=36;Gt<112;Gt+=28)J.fillRect(Gt,8,4,176);for(let Gt=38;Gt<176;Gt+=34)J.fillRect(8,Gt,112,4);const Nt=new $e(dt);return Nt.colorSpace=Pe,Nt},nt=()=>{const dt=document.createElement("canvas");dt.width=128,dt.height=256;const J=dt.getContext("2d");J.fillStyle="#52341e",J.fillRect(0,0,128,256),J.fillStyle="#3b2313";for(let Nt=16;Nt<128;Nt+=16)J.fillRect(Nt,0,2,256);J.fillRect(62,0,4,256),J.strokeStyle="rgba(30, 16, 8, 0.45)",J.lineWidth=4,J.beginPath(),J.moveTo(8,240),J.lineTo(60,140),J.moveTo(120,240),J.lineTo(68,140),J.stroke();const _t=new $e(dt);return _t.colorSpace=Pe,_t},Et=()=>{const dt=document.createElement("canvas");dt.width=512,dt.height=512;const J=dt.getContext("2d"),_t=256,Nt=256,Gt=J.createRadialGradient(_t,Nt,30,_t,Nt,248);Gt.addColorStop(0,"#eef4f8"),Gt.addColorStop(.75,"#d5e1eb"),Gt.addColorStop(1,"#bccbd8"),J.fillStyle=Gt,J.beginPath(),J.arc(_t,Nt,248,0,Math.PI*2),J.fill(),J.strokeStyle="#1e293b",J.lineWidth=6,J.beginPath(),J.arc(_t,Nt,238,0,Math.PI*2),J.stroke(),J.lineWidth=3,J.beginPath(),J.arc(_t,Nt,214,0,Math.PI*2),J.stroke(),J.strokeStyle="#b48224",J.lineWidth=3,J.beginPath(),J.arc(_t,Nt,138,0,Math.PI*2),J.stroke();for(let Yt=0;Yt<60;Yt++){const te=Yt/60*Math.PI*2,re=Yt%5===0;J.save(),J.translate(_t,Nt),J.rotate(te),J.fillStyle="#0f172a",re?J.fillRect(-4,-236,8,22):J.fillRect(-1.5,-234,3,14),J.restore()}const Xt=["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"];J.fillStyle="#0f172a",J.font="bold 36px Georgia, serif",J.textAlign="center",J.textBaseline="middle";for(let Yt=0;Yt<12;Yt++){const te=Yt/12*Math.PI*2;J.save(),J.translate(_t,Nt),J.rotate(te),J.fillText(Xt[Yt],0,-172),J.restore()}const se=new $e(dt);return se.colorSpace=Pe,se},mt=new V({map:U(),roughness:.78}),Lt=new V({map:vt(),roughness:.42,metalness:.15}),Ct=new V({map:nt(),roughness:.78}),I=new V({map:Et(),roughness:.35}),S=(dt,J,_t,Nt,Gt,Xt,se=!1,Yt=!0)=>{const te=Nt/2,re=Math.max(.4,Gt-te),T=.22;for(const K of[-1,1]){const X=new E(new F(.16,re,T),a);X.position.set(dt-.06,J+re/2,_t+K*(Nt/2+T/2-.02)),i.add(X)}const G=new E(new F(.12,re,Nt),Xt);G.position.set(dt-.04,J+re/2,_t),i.add(G);const $=new E(new Wt(te,te,.12,14,1,!1,0,Math.PI),Xt);if($.rotation.z=Math.PI/2,$.position.set(dt-.04,J+re,_t),i.add($),Yt){const K=new E(new Dn(te+.16,.14,6,14,Math.PI),a);K.rotation.y=Math.PI/2,K.position.set(dt-.08,J+re,_t),i.add(K);const X=new E(new F(.2,.42,.3),a);X.position.set(dt-.1,J+re+te+.16,_t),i.add(X)}if(se){const K=new E(new F(.26,.24,Nt+.65),a);K.position.set(dt-.1,J-.12,_t),i.add(K)}};for(const dt of[-1,1]){const J=It,_t=q+dt*B,Nt=J-ht/2,Gt=11.2,Xt=new E(new F(ht+.12,Gt,ht+.12),mt);Xt.position.set(J,Gt/2,_t),i.add(Xt);const se=new E(new F(ht+.45,.9,ht+.45),a);se.position.set(J,.45,_t),i.add(se);const Yt=new E(new F(.14,2.5,1.55),Ct);Yt.position.set(Nt-.08,1.25,_t),i.add(Yt);const te=new E(new F(.12,2.7,1.85),a);te.position.set(Nt-.05,1.35,_t),i.add(te);const re=new E(new F(.14,.85,.9),Lt);re.position.set(Nt-.08,3.65,_t),i.add(re);const T=new E(new F(.12,1.1,1.15),a);T.position.set(Nt-.05,3.65,_t),i.add(T);const G=wt-Gt,$=new E(new F(ht,G,ht),r);$.position.set(J,Gt+G/2,_t),i.add($);for(const Oe of[-1,1])for(const on of[-1,1]){const be=new E(new F(1.05,G,1.05),a);be.position.set(J+Oe*(ht/2-.36),Gt+G/2,_t+on*(ht/2-.36)),i.add(be)}for(const Oe of[Gt,18.8,21.2,wt]){const on=new E(new F(ht+.6,.75,ht+.6),a);on.position.set(J,Oe,_t),i.add(on)}S(Nt,12.9,_t,1.9,3.4,Lt,!0,!0);const K=25,X=29.55,At=new V({color:988970,roughness:.35,metalness:.3});for(let Oe=0;Oe<4;Oe++){const on=Oe*Math.PI/2,be=new fe;be.position.set(J,0,_t),be.rotation.y=on;const Qe=ht/2+.05,Ae=new E(new F(2.3,3.8,.3),Lt);Ae.position.set(0,K,Qe),be.add(Ae);const Je=new E(new Wt(1.15,1.15,.3,16,1,!1,0,Math.PI),Lt);Je.rotation.x=Math.PI/2,Je.position.set(0,K+1.9,Qe),be.add(Je);const bn=new E(new Dn(1.25,.15,8,16,Math.PI),a);bn.position.set(0,K+1.9,Qe+.04),be.add(bn);const Ne=new fe;Ne.position.set(0,X,Qe+.06);const Ln=new E(new Dn(1.26,.13,10,32),a);Ne.add(Ln);const Tn=new E(new Dn(1.14,.045,8,32),u);Tn.position.z=.03,Ne.add(Tn);const Ds=new E(new lr(1.14,32),I);Ds.position.z=.02,Ne.add(Ds);const ho=new fe;ho.position.z=.05,ho.rotation.z=.85;const wc=new E(new F(.085,.62,.03),At);wc.position.y=.25,ho.add(wc),Ne.add(ho);const uo=new fe;uo.position.z=.065,uo.rotation.z=-.95;const yc=new E(new F(.06,.88,.03),At);yc.position.y=.36,uo.add(yc),Ne.add(uo);const mr=new E(new Wt(.08,.08,.06,12),u);mr.rotation.x=Math.PI/2,mr.position.z=.06,Ne.add(mr);for(const Sc of[-1,1]){const Ec=new E(new F(1.35,.55,.28),a);Ec.position.set(Sc*2.55,X-.05,Qe+.04),be.add(Ec);const bc=new E(new F(1.6,.24,.36),a);bc.position.set(Sc*2.55,X+.3,Qe+.06),be.add(bc)}be.add(Ne),i.add(be)}const Dt=new E(new F(ht+.95,.65,ht+.95),a);Dt.position.set(J,wt+.22,_t),i.add(Dt);const Kt=new E(new F(ht+1.1,.2,ht+1.1),c);Kt.position.set(J,wt+.62,_t),i.add(Kt);const Bt=ht*.66,jt=2.2,ae=wt+.72+jt/2,Vt=new E(new F(Bt,jt,Bt),r);Vt.position.set(J,ae,_t),i.add(Vt);for(let Oe=0;Oe<4;Oe++){const on=Oe*Math.PI/2,be=new fe;be.position.set(J,ae,_t),be.rotation.y=on;const Qe=Bt/2+.04,Ae=new E(new Wt(.72,.72,.14,14,1,!1,0,Math.PI),Lt);Ae.rotation.x=Math.PI/2,Ae.position.set(0,-.35,Qe),be.add(Ae);const Je=new E(new Dn(.78,.11,6,14,Math.PI),a);Je.position.set(0,-.35,Qe+.03),be.add(Je);for(const bn of[-1,1]){const Ne=new E(new F(.55,1.7,.28),a);Ne.position.set(bn*(Bt/2+.12),-.15,Qe-.12),Ne.rotation.z=bn*.22,be.add(Ne)}i.add(be)}const de=new E(new F(Bt+.65,.42,Bt+.65),a);de.position.set(J,wt+.72+jt+.18,_t),i.add(de);const ve=wt+.72+jt+.39,we=new E(new F(Bt+.78,.14,Bt+.78),c);we.position.set(J,ve,_t),i.add(we);const Re=(Bt+.68)*.71,xe=[new ft(Re,0),new ft(Re*.94,.16),new ft(Re*.84,.52),new ft(Re*.68,1.02),new ft(Re*.44,1.48),new ft(Re*.2,1.88),new ft(.05,2.35)],ee=new E(new di(xe,4),c);ee.rotation.y=Math.PI/4,ee.position.set(J,ve+.04,_t),i.add(ee);const xn=new E(new Ve(.24,10,10),u);xn.position.set(J,ve+2.45,_t),i.add(xn);const Ee=Sn(1.65,u);Ee.position.set(J,ve+2.65,_t),i.add(Ee)}const Y=B*2-ht,et=3.2,pt=4.6,it=17,zt=It+.2-5.6/2;if(Y>et+1){const dt=(Y-et)/2;for(const Yt of[-1,1]){const te=q+Yt*(et/2+dt/2),re=new E(new F(5.6,it,dt),r);re.position.set(It+.2,it/2,te),i.add(re);const T=new E(new F(5.85,1,dt+.1),a);T.position.set(It+.2,.5,te),i.add(T)}const J=new E(new F(5.6,it-pt,et),r);J.position.set(It+.2,pt+(it-pt)/2,q),i.add(J);const _t=new E(new F(5.9,.45,Y+.2),a);_t.position.set(It+.2,it-1,q),i.add(_t);const Nt=new E(new F(6.15,.85,Y+.5),a);Nt.position.set(It+.2,it+.25,q),i.add(Nt);const Gt=Y/5;for(let Yt=0;Yt<=5;Yt++){const te=q-Y/2+Yt*Gt,re=Yt===0||Yt===5?.55:.72,T=Yt===0?.28:Yt===5?-.28:0,G=new E(new F(.32,it-.8,re),a);G.position.set(zt-.14,(it-.8)/2,te+T),i.add(G);const $=new E(new F(.42,.55,re+.22),a);$.position.set(zt-.16,it-1.45,te+T),i.add($)}const Xt=new E(new F(.5,.6,et+.8),a);Xt.position.set(zt-.15,pt+.2,q),i.add(Xt);for(const Yt of[-1,1]){const te=new E(new F(.5,pt,.42),a);te.position.set(zt-.15,pt/2,q+Yt*(et/2+.18)),i.add(te)}const se=new E(new Dn(et/2+.25,.18,6,16,Math.PI),a);se.rotation.y=Math.PI/2,se.position.set(zt-.18,pt+.35,q),i.add(se);for(let Yt=0;Yt<5;Yt++){const te=q-Y/2+(Yt+.5)*Gt;if(Yt===0||Yt===4?S(zt,0,te,2.35,5.2,Ct,!1,!0):(Yt===1||Yt===3)&&S(zt,2.1,te,1.9,3.6,Lt,!0,!0),S(zt,10.6,te,1.85,3.5,Lt,!0,!0),Yt>=1&&Yt<=3){const re=new E(new F(.1,2.35,2.3),a);re.position.set(zt-.04,8.75,te),i.add(re);const T=new E(new F(.12,1.95,1.9),r);T.position.set(zt-.06,8.75,te),i.add(T)}}}const Rt=s*.75,Ut=14.5,me=o*.72,Tt=s*.95,qt=new V({color:12157812,roughness:.45}),oe=new V({color:8917815,roughness:.9}),ce=new V({color:3875604,roughness:.75}),kt=new V({color:16317180,roughness:.55}),ge=new V({color:2696484,roughness:.6}),le=new E(new F(.6,Ut,me),new V({color:16446432,roughness:.78}));le.position.set(Tt+Rt/2,Ut/2,q),i.add(le);for(const dt of[-1,1]){const J=new E(new F(Rt,Ut,.6),r);J.position.set(Tt,Ut/2,q+dt*(me/2)),i.add(J)}const Se=new E(new Wn(o*.58,4.8,4),c);Se.rotation.y=Math.PI/4,Se.position.set(Tt,16.9,q),i.add(Se);const Z=document.createElement("canvas");Z.width=256,Z.height=256;const Ot=Z.getContext("2d");for(let dt=0;dt<4;dt++)for(let J=0;J<4;J++)Ot.fillStyle=(J+dt)%2===0?"#f5ebe0":"#8c4a32",Ot.fillRect(J*64,dt*64,64,64);const lt=new $e(Z);lt.wrapS=nn,lt.wrapT=nn,lt.colorSpace=Pe,lt.repeat.set(14,14);const Mt=new V({map:lt,roughness:.45}),Ft=new E(new Wt(s-.3,s-.3,.2,24),Mt);Ft.scale.set(1,1,o/s),Ft.position.set(0,.1,q),Ft.receiveShadow=!0,i.add(Ft);const O=new E(new F(6.4,.2,et+1.2),Mt);O.position.set(It+.3,.1,q),i.add(O);const Q=new E(new F(Rt,.2,me),Mt);Q.position.set(Tt,.1,q),i.add(Q);const tt=new E(new F(s*2.1,.04,2.2),oe);tt.position.set(s*.18,.22,q),i.add(tt);for(let dt=0;dt<10;dt++){const J=dt/10*Math.PI*2;if(Math.abs(Math.sin(J))<.25)continue;const _t=Math.cos(J)*(s-1),Nt=q+Math.sin(J)*(o-1),Gt=new E(new F(1.1,p,.9),qt);Gt.position.set(_t,p/2,Nt),Gt.rotation.y=-J+Math.PI/2,i.add(Gt);const Xt=new E(new F(1.35,.85,1.1),u);Xt.position.set(_t,p-.5,Nt),Xt.rotation.y=-J+Math.PI/2,i.add(Xt)}for(const dt of[-1,1])for(let J=0;J<7;J++){const _t=-s*.52+J*2.2,Nt=q+dt*3.4,Gt=new E(new F(.65,.55,3.8),ce);Gt.position.set(_t,.45,Nt),i.add(Gt);const Xt=new E(new F(.14,1.05,3.8),ce);Xt.position.set(_t-.28,.72,Nt),i.add(Xt)}const at=new E(new Wt(1,.65,2.1,8),u);at.position.set(s*.35,3.8,q-o*.42),i.add(at);const st=new E(new F(6.2,.45,me*.72),oe);st.position.set(Tt+Rt*.15,.32,q),i.add(st);const bt=new E(new F(1.4,1.25,3.6),kt);bt.position.set(Tt+Rt*.25,1.15,q),i.add(bt);const Qt=new E(new F(.9,1.8,1.1),u);Qt.position.set(Tt+Rt*.32,2.3,q),i.add(Qt);const ue=new E(new F(.5,9.2,4.8),u);ue.position.set(Tt+Rt*.43,6.2,q),i.add(ue);const Jt=new E(new F(.55,8.2,4),ge);Jt.position.set(Tt+Rt*.42,6.2,q),i.add(Jt);for(const dt of[-1,1]){const J=new E(new Wt(.35,.45,2.6,8),kt);J.position.set(Tt+Rt*.36,3.2,q+dt*3),i.add(J)}const Zt=new er(16770229,2.2,42,1.2);Zt.position.set(0,12,q),i.add(Zt);const $t=new er(16772565,2.4,28,1.2);$t.position.set(Tt,7.5,q),i.add($t)}function dr(i,t,e){const n=[new ft(i,0),new ft(i*.95,t*.22),new ft(i*.52,t*.5),new ft(i*.62,t*.68),new ft(i*.18,t*.92),new ft(.02,t)],s=new di(n,12);return new E(s,e)}function Sn(i,t){const e=new fe,n=new E(new F(.16,i,.16),t);n.position.y=i/2,e.add(n);const s=new E(new F(i*.55,.16,.16),t);return s.position.y=i*.72,e.add(s),e}function Zg(i,t){const e=Math.max(22,Math.min(38,t.width)),n=Math.max(11,Math.min(16,t.depth)),s=new V({color:16707722,roughness:.8}),o=new V({color:8138002,roughness:.72}),r=new V({color:4674921,roughness:.5,metalness:.4}),a=new E(new F(e,8.5,n),s);a.position.set(0,4.25,0),i.add(a);const c=new E(new F(e+1.5,2.8,n+1.5),o);c.position.set(0,9.9,0),i.add(c);const l=new E(new F(e*.36,11,n+1),s);l.position.set(0,5.5,0),i.add(l);const h=new E(new F(e+8,.35,5),r);h.position.set(0,3.6,n/2+2.5),i.add(h)}function Jg(i,t){i.rotation.y=Math.PI/2;const e=Math.max(5.2,Math.min(7.2,t.width)),n=Math.max(6.8,Math.min(9.5,t.depth)),s=3.8,o=2.6,r=new V({color:15982491,roughness:.78}),a=new V({color:16317180,roughness:.7}),c=new V({color:8138002,roughness:.85}),l=new V({color:3883596,roughness:.55,metalness:.2}),h=new V({color:3875604,roughness:.75}),u=new V({color:1976635,roughness:.3,metalness:.25}),d=new V({color:6583435,roughness:.85}),f=new E(new F(e+.16,.45,n+.16),c);f.position.set(0,.225,0),i.add(f);const g=new E(new F(e,s,n),r);g.position.set(0,s/2,0),i.add(g);for(const k of[-1,1])for(const j of[-1,1]){const W=new E(new F(.45,s,.45),a);W.position.set(k*(e/2-.18),s/2,j*(n/2-.18)),i.add(W)}const x=new E(new F(e+.3,.28,n+.3),a);x.position.set(0,s,0),i.add(x);const p=En(e+.45,n+.4,o,!1,l);p.position.set(0,s+.1,0),i.add(p);for(const k of[-1,1]){const j=pi(e-.15,o-.15,r);j.position.set(0,s+.1,k*(n/2+.04)),k<0&&(j.rotation.y=Math.PI),i.add(j)}const m=n/2+.05,w=new E(new F(2.2,2.9,.16),a);w.position.set(0,1.45,m),i.add(w);const M=new E(new F(1.65,2.5,.22),h);M.position.set(0,1.25,m+.02),i.add(M);const v=new E(new Wt(.55,.55,.14,16),a);v.rotation.x=Math.PI/2,v.position.set(0,s+1.05,m+.02),i.add(v);const P=new E(new Wt(.42,.42,.18,16),u);P.rotation.x=Math.PI/2,P.position.set(0,s+1.05,m+.03),i.add(P);for(const k of[-1,1]){const j=new E(new F(.16,.9,.75),a);j.position.set(k*(e/2+.03),2.1,0),i.add(j);const W=new E(new F(.2,.7,.55),u);W.position.set(k*(e/2+.04),2.1,0),i.add(W)}const C=n*.18,R=s+o-.3,A=new E(new F(1.35,.7,1.35),h);A.position.set(0,R,C),i.add(A);for(const k of[-.5,.5])for(const j of[-.5,.5]){const W=new E(new F(.18,1.5,.18),h);W.position.set(k,R+1.1,C+j),i.add(W)}const y=new E(new Wn(.28,.42,10),d);y.position.set(0,R+1.2,C),i.add(y);const _=dr(.88,1.8,l);_.position.set(0,R+1.85,C),i.add(_);const b=Sn(.85,h);b.position.set(0,R+3.65,C),i.add(b);const L=e*.32,D=n/2+.95,N=new E(new F(.75,1.4,.75),d);N.position.set(L,.7,D),i.add(N);const z=Sn(1.35,h);z.position.set(L,1.4,D),i.add(z)}function Ls(i,t,e){const n=Math.sin(i),s=Math.cos(i);return n*t+s*e<0?i+Math.PI:i}function Kg(i,t){const e=He(15.8894901,49.0947286),n=He(15.8901323,49.0946135),s=n.x-e.x,o=n.z-e.z,r=Math.hypot(s,o),a=14.5,c=14.4,l=3.8,h=(e.x+n.x)/2,u=(e.z+n.z)/2,d=-o/r,f=s/r,g=h+d*(a/2-.4),x=u+f*(a/2-.4),p=new fe;p.position.set(g-t.centerX,0,x-t.centerZ),p.rotation.y=Math.atan2(-o,s);const m=new V({color:15985616,roughness:.78}),w=new V({color:16710888,roughness:.7}),M=new V({map:wi("tile"),color:12131356,roughness:.58}),v=new V({color:3359061,roughness:.45,metalness:.4}),P=new V({color:1976635,roughness:.3,metalness:.25}),C=new V({color:10105874,roughness:.7}),R=new E(new F(r,c,a),m);R.position.set(0,c/2,0),p.add(R);for(const ct of[.8,4.1,4.7,9.5,c]){const ut=new E(new F(r+.5,.32,a+.5),w);ut.position.set(0,ct,0),p.add(ut)}const A=En(r-8,a+.6,l,!0,M);A.position.set(0,c,0),p.add(A);const y=11.5,_=22.5;for(const ct of[-1,1]){const ut=ct*(r/2-y/2),gt=a/2+_/2-1,rt=new E(new F(y,c-.4,_),m);rt.position.set(ut,(c-.4)/2,gt),p.add(rt);const ht=En(y+.6,_+.6,l-.4,!1,M);ht.position.set(ut,c-.4,gt),p.add(ht);for(let wt=-1;wt<=1;wt++)for(const It of[2.4,7.1,11.8])for(const B of[-1,1]){const q=new E(new F(.2,2.2,1.1),P);q.position.set(ut+B*(y/2+.05),It,gt+wt*4.2),p.add(q)}}const b=10.5,L=a+1.8,D=c+.8;for(const ct of[-1,1]){const ut=ct*(r/2-b/2),gt=new E(new F(b,D,L),m);gt.position.set(ut,D/2,0),p.add(gt);const rt=new E(new F(b+.5,.5,L+.5),w);rt.position.set(ut,D,0),p.add(rt);const ht=new E(new Ve(b*.48,16,12,0,Math.PI*2,0,Math.PI*.5),M);ht.scale.set(1,.95,L/b),ht.position.set(ut,D+.1,0),p.add(ht);for(const It of[-1,1]){const B=new E(new F(b*.58,2.4,.5),w);B.position.set(ut,D+1.2,It*(L/2-.1)),p.add(B);const q=pi(b*.62,1.5,w);q.position.set(ut,D+2.4,It*(L/2+.16)),It<0&&(q.rotation.y=Math.PI),p.add(q);const U=new E(new Wt(.55,.55,.6,14),P);U.rotation.x=Math.PI/2,U.position.set(ut,D+1.35,It*(L/2-.05)),p.add(U)}const wt=new E(new F(2.6,2.2,2.6),v);wt.position.set(ut,D+b*.48+.8,0),p.add(wt)}const N=8.4,z=a+1.4,k=new E(new F(N,c+.4,z),m);k.position.set(0,(c+.4)/2,0),p.add(k);for(const ct of[-1,1]){const ut=ct*(z/2+.05),gt=ct===-1;for(const It of[-1.6,1.6]){if(gt){const B=new E(new F(1.7,3.3,.28),C);B.position.set(It,1.65,ut),p.add(B)}else{const B=new E(new F(1.4,2.3,.24),P);B.position.set(It,2.4,ut),p.add(B)}for(const B of[7.1,11.8]){const q=new E(new F(1.4,2.5,.24),P);q.position.set(It,B,ut),p.add(q)}}const rt=new E(new F(4.8,2.4,.5),w);rt.position.set(0,c+1.4,ct*(z/2-.1)),p.add(rt);const ht=new E(new Wt(1.8,1.8,.5,16,1,!1,0,Math.PI),M);ht.rotation.z=Math.PI/2,ht.rotation.y=Math.PI/2,ht.position.set(0,c+2.6,ct*(z/2-.1)),p.add(ht);const wt=new E(new Wt(.65,.65,.6,14),P);wt.rotation.x=Math.PI/2,wt.position.set(0,c+1.6,ct*(z/2-.05)),p.add(wt)}const j=[2.4,7.1,11.8],W=[];W.push(-r/2+b*.28,-r/2+b*.72);const xt=N/2+1.2,St=(r/2-b-1.2-xt)/4;for(let ct=0;ct<5;ct++)W.push(-(xt+ct*St)),W.push(xt+ct*St);W.push(r/2-b*.72,r/2-b*.28);for(const ct of W){const gt=(Math.abs(ct)>r/2-b?L:a)/2+.05;for(const rt of[-1,1])for(let ht=0;ht<j.length;ht++){const wt=j[ht],It=new E(new F(1.45,2.75,.16),w);It.position.set(ct,wt,rt*gt),p.add(It);const B=new E(new F(1.05,2.3,.22),P);if(B.position.set(ct,wt,rt*(gt+.02)),p.add(B),ht===1){const q=pi(1.65,.55,w);q.position.set(ct,wt+1.45,rt*(gt+.1)),rt<0&&(q.rotation.y=Math.PI),p.add(q)}}}const Pt=new V({color:6045747,roughness:.9}),ie=new V({color:2255658,roughness:.88}),ot=new V({color:12131356,roughness:.65});for(const ct of[-3.5,4.5]){const ut=r/2+6.5,gt=new E(new Wt(.32,.45,5.5,8),Pt);gt.position.set(ut,2.75,ct),p.add(gt);const rt=new E(new Fi(4.2,1),ie);rt.position.set(ut,8.2,ct),p.add(rt)}for(const ct of[r/2+12,r/2+16]){const ut=new E(new F(2.1,.55,.7),ot);ut.position.set(ct,.45,-a/2-1.5),p.add(ut)}i.add(p)}function $g(i,t){const e=Math.max(6.5,Math.min(9,t.width)),n=Math.max(9,Math.min(13,t.depth)),s=4.8,o=3.2,r=new V({color:16048285,roughness:.78}),a=new V({color:16317180,roughness:.7}),c=new V({map:wi("tile"),color:12730636,roughness:.65}),l=new V({color:4531993,roughness:.75}),h=new V({color:1976635,roughness:.3}),u=new E(new F(e,s,n),r);u.position.set(0,s/2,0),i.add(u);for(const w of[-1,1])for(const M of[-1,1]){const v=new E(new F(.6,s,.6),a);v.position.set(w*(e/2-.2),s/2,M*(n/2-.2)),i.add(v)}const d=new E(new F(e+.4,.35,n+.4),a);d.position.set(0,s,0),i.add(d);const f=En(e+.5,n+.4,o,!1,c);f.position.set(0,s+.1,0),i.add(f);for(const w of[-1,1]){const M=pi(e-.1,o-.1,r);M.position.set(0,s+.1,w*(n/2+.05)),w<0&&(M.rotation.y=Math.PI),i.add(M)}const g=n/2+.08,x=new E(new F(1.7,2.9,.2),l);x.position.set(0,1.45,g),i.add(x);const p=new E(new Wt(.45,.45,.2,14),h);p.rotation.x=Math.PI/2,p.position.set(0,s+1.2,g),i.add(p);const m=Sn(.9,a);m.position.set(0,s+o+.1,g-.1),i.add(m)}function jg(i,t){const e=Math.max(4.8,Math.min(6.4,t.width)),n=Math.max(5.8,Math.min(7.8,t.depth)),s=3.6,o=2.2,r=new V({color:15850908,roughness:.78}),a=new V({color:16317180,roughness:.7}),c=new V({map:wi("tile"),color:12131356,roughness:.65}),l=new V({color:3875604,roughness:.75}),h=new V({color:1976635,roughness:.3}),u=new V({color:6583435,roughness:.85}),d=new E(new F(e,s,n),r);d.position.set(0,s/2,0),i.add(d);const f=new E(new F(e+.35,.28,n+.35),a);f.position.set(0,s,0),i.add(f);const g=En(e+.4,n+.4,o,!1,c);g.position.set(0,s+.1,0),i.add(g);const x=2.1,p=2.8,m=n/2-x/2-.2,w=new E(new F(x,p,x),r);w.position.set(0,s+p/2+.4,m),i.add(w);const M=new E(new Wn(x*.78,1.8,4),c);M.rotation.y=Math.PI/4,M.position.set(0,s+p+1.3,m),i.add(M);const v=Sn(.85,l);v.position.set(0,s+p+2.2,m),i.add(v);const P=new E(new F(.65,1,.2),h);P.position.set(0,s+p*.65+.4,m+x/2+.02),i.add(P);const C=new E(new F(1.4,2.3,.2),l);C.position.set(0,1.15,n/2+.05),i.add(C);const R=new E(new F(.7,1.3,.7),u);R.position.set(e*.35,.65,n/2+1.1),i.add(R);const A=Sn(1.4,u);A.position.set(e*.35,1.3,n/2+1.1),i.add(A)}function Qg(i,t){const e=Math.max(2.6,Math.min(3.8,Math.max(t.width,t.depth)*.48)),n=3.4,s=new V({color:15983273,roughness:.78}),o=new V({map:wi("tile"),color:12730636,roughness:.62}),r=new V({color:3883596,roughness:.5,metalness:.25}),a=new V({color:3875604,roughness:.75}),c=new E(new Wt(e,e,n,6),s);c.position.set(0,n/2,0),i.add(c);const l=new E(new Wn(e+.35,2.8,6),o);l.position.set(0,n+1.4,0),i.add(l);const h=new E(new Wt(.65,.7,1.8,6),r);h.position.set(0,n+3.1,0),i.add(h);const u=dr(.8,1.5,r);u.position.set(0,n+4,0),i.add(u);const d=Sn(.8,a);d.position.set(0,n+5.5,0),i.add(d)}function tx(i,t,e){const n=e?e.length*.96:Math.max(18,Math.min(26,Math.max(t.width,t.depth)*.95)),s=e?e.thickness*.92:Math.max(6.5,Math.min(9.5,Math.min(t.width,t.depth))),o=3.8,r=new fe;r.rotation.y=e?Ls(e.angle,-1,0):-Math.PI/2;const a=new V({color:10139864,roughness:.72}),c=new V({color:4674921,roughness:.45,metalness:.35}),l=new V({color:1981066,roughness:.5}),h=new V({color:13358561,roughness:.4,metalness:.5}),u=new V({color:3718648,roughness:.15,metalness:.2,transparent:!0,opacity:.55}),d=new V({color:1976635,roughness:.5,metalness:.4}),f=new V({color:14862986,roughness:.9}),g=new V({color:4145994,roughness:.92}),x=new V({color:15680580,emissive:15680580,emissiveIntensity:.8}),p=new E(new F(n,o,s),a);p.position.set(0,o/2,0),r.add(p);const m=new E(new F(n+1.4,.35,s+2.2),c);m.position.set(0,o+.55,.4),m.rotation.x=.09,r.add(m);const w=new E(new F(n*.65,.65,.25),l);w.position.set(-n*.12,o-.15,s/2+.85),r.add(w);for(let b=-2;b<=2;b++){const L=b*(n*.18),D=new E(new F(3,2.5,.16),h);D.position.set(L,1.45,s/2+.05),r.add(D);const N=new E(new F(2.65,2.2,.2),u);N.position.set(L,1.45,s/2+.06),r.add(N)}const M=new E(new F(n+12,.12,6.5),f);M.position.set(0,.06,s/2+3.25),r.add(M);const v=new E(new F(n+16,.08,8.5),g);v.position.set(0,.04,s/2+10.75),r.add(v);const P=new E(new F(n+10,.12,4.2),f);P.position.set(0,.06,s/2+17.1),r.add(P);const C=(b,L,D=0)=>{const N=new fe;N.position.set(b,0,L),N.rotation.y=D;const z=new E(new F(6.8,.14,2.1),d);z.position.set(0,2.55,0),z.rotation.x=.08,N.add(z);const k=new E(new F(6.5,2.35,.08),u);k.position.set(0,1.25,-.85),N.add(k);for(const j of[-3.1,0,3.1]){const W=new E(new F(.12,2.55,.12),d);W.position.set(j,1.27,-.85),N.add(W)}r.add(N)};C(-2,s/2+3.2,0),C(-1.5,s/2+16.5,Math.PI);const R=n/2+2.8,A=s/2+2.2;for(const b of[-.6,.6]){const L=new E(new F(.12,3.1,.12),d);L.position.set(R+b,1.55,A),r.add(L)}const y=new E(new F(1.7,.45,.18),d);y.position.set(R,2.85,A),r.add(y);const _=new E(new F(1.45,.28,.2),x);_.position.set(R,2.85,A),r.add(_);for(let b=0;b<3;b++){const L=new E(new Wt(.85,.85,2.1,12),h);L.rotation.z=Math.PI/2,L.position.set(n/2+4.8+b*2.2,.85,.5),r.add(L)}i.add(r)}function ex(i,t,e){const n=e?e.thickness*.94:Math.max(12,Math.min(18,t.width*.92)),s=e?e.length*.94:Math.max(9.5,Math.min(13,t.depth*.92));e&&(i.rotation.y=Ls(e.angle,0,1)+Math.PI/2);const o=new V({color:14604232,roughness:.82}),r=new V({color:7893356,roughness:.9}),a=new V({color:3875604,roughness:.8}),c=3.2,l=14.5,h=-n/2+c/2,u=new E(new F(c,l,c),o);u.position.set(h,l/2,-s/2+c/2),i.add(u);const d=new E(new F(c+.5,.35,c+.5),r);d.position.set(h,l+.17,-s/2+c/2),i.add(d);const f=new E(new Wt(.45,.3,.5,10),r);f.position.set(h,l+.6,-s/2+c/2),i.add(f);for(const g of[3.5,6.5,9.5,12.2]){const x=new E(new F(1.7,1.8,.16),a);x.position.set(h,g,-s/2-.05),i.add(x)}}function nx(i,t,e){const n=e?e.length*.96:Math.max(24,Math.min(34,Math.max(t.width,t.depth)*.92)),s=e?e.thickness*.92:Math.max(10,Math.min(14,Math.min(t.width,t.depth)));e&&(i.rotation.y=Ls(e.angle,-.5,.86));const o=new V({color:14870768,roughness:.78}),r=new V({color:4674921,roughness:.45,metalness:.35}),a=new V({color:14427686,roughness:.55}),c=new V({color:1976635,roughness:.4,metalness:.25}),l=new V({color:16317180,roughness:.5}),h=new V({color:988970,roughness:.2,metalness:.3}),u=n*.56,d=6.2,f=n*.22,g=new E(new F(u,d,s),o);g.position.set(f,d/2,0),i.add(g);const x=En(u+.8,s+1,2.8,!0,r);x.position.set(f,d,0),i.add(x);const p=s/2+.08,m=new E(new F(u-.6,.55,.45),a);m.position.set(f,4.65,p+.1),i.add(m);const w=(u-2.2)/3;for(let L=0;L<3;L++){const D=f-w+L*w,N=new E(new F(w-.85,4.35,.2),c);N.position.set(D,2.18,p),i.add(N);const z=new E(new F(w-.85,.52,.24),l);z.position.set(D,1.05,p),i.add(z);const k=new E(new F(w-.85,.22,.24),a);k.position.set(D,.11,p),i.add(k)}const M=n*.44,v=4.9,P=-n*.28,C=new E(new F(M,v,s*.9),o);C.position.set(P,v/2,0),i.add(C);const R=En(M+.8,s*.9+1.2,2,!0,r);R.position.set(P,v,0),i.add(R);const A=s*.9/2+.06,y=new E(new F(M*.78,.75,.18),h);y.position.set(P,2.1,A),i.add(y);const _=new E(new F(M*.72,.7,.18),h);_.position.set(P,4.3,A),i.add(_);for(const L of[-M*.42,-M*.05]){const D=new E(new Wt(.1,.1,3.6,8),a);D.position.set(P+L,1.8,A+.45),i.add(D)}const b=new E(new F(2.6,3.2,s*.65),a);b.position.set(f+u/2+1.2,1.6,0),i.add(b)}function ix(i,t,e){const n=e?e.length*.96:Math.max(24,Math.min(36,t.width*.92)),s=e?Math.min(20,e.thickness*.92):16;e&&(i.rotation.y=Ls(e.angle,0,1));const o=new V({color:6043690,roughness:.78}),r=new V({color:4531993,roughness:.85}),a=new V({color:12761766,roughness:.88}),c=new V({color:1976635,roughness:.25,metalness:.35}),l=new V({color:3878703,roughness:.5,metalness:.2}),h=new V({color:16317180,roughness:.55}),u=n*.92,d=11.2,f=-n*.04,g=s/2+.12,x=u*.58,p=new E(new F(x,3.25,.22),o);p.position.set(f-u*.14,1.625,g),i.add(p);const m=u*.44,w=f-u*.2,M=new E(new F(m,.75,2.2),a);M.position.set(w,.375,g+1.15),i.add(M);const v=new E(new F(m+.2,.14,2.35),r);v.position.set(w,2.85,g+1.15),i.add(v);for(const N of[-m*.45,-m*.15,m*.15,m*.45]){const z=new E(new F(.12,2.1,.12),r);z.position.set(w+N,1.8,g+2.15),i.add(z)}const P=f+u*.28,C=u*.28,R=new E(new F(C,3,.18),c);R.position.set(P,1.5,g),i.add(R);for(const N of[-C*.48,-C*.16,C*.16,C*.48]){const z=new E(new F(.09,3.05,.24),l);z.position.set(P+N,1.52,g+.02),i.add(z)}for(let N=0;N<3;N++){const z=new E(new F(C*.9,.18,.45),a);z.position.set(P,.09+N*.16,g+1.2-N*.38),i.add(z)}const A=document.createElement("canvas");A.width=512,A.height=128;const y=A.getContext("2d");y.fillStyle="#f8fafc",y.fillRect(0,0,512,128),y.strokeStyle="#cbd5e1",y.lineWidth=6,y.strokeRect(4,4,504,120),y.fillStyle="#1e293b",y.font="bold 54px sans-serif",y.textAlign="center",y.textBaseline="middle",y.fillText("HOTEL OPERA",256,68);const _=new $e(A);_.colorSpace=Pe;const b=new V({map:_,roughness:.45}),L=new E(new F(C*1.06,.95,.3),[h,h,h,h,b,h]);L.position.set(P,3.55,g+.25),i.add(L);const D=9;for(let N=0;N<D;N++){const z=f-u*.44+N/(D-1)*(u*.88),k=new E(new F(.18,.55,.22),a);k.position.set(z,d-.35,g+.06),i.add(k)}}function sx(i,t,e){const n=e?e.thickness*.92:Math.max(20,Math.min(34,t.width*.92)),s=e?e.length:Math.max(24,Math.min(40,t.depth)),o=8.6;e&&(i.rotation.y=Ls(e.angle,0,1)+Math.PI/2);const r=new fe;r.position.set(0,0,s/2+.35),i.add(r);const a=new V({color:14860397,roughness:.75}),c=new V({color:6044206,roughness:.85}),l=new V({color:15047237,roughness:.72}),h=new V({color:15357964,roughness:.5}),u=new V({color:14870768,roughness:.8}),d=new V({color:1976635,roughness:.25,metalness:.3}),f=new E(new F(n*.92,2.5,.25),d);f.position.set(0,1.75,-.25),r.add(f);const g=new E(new F(n,1,.45),u);g.position.set(0,.5,1.2),r.add(g);const x=new E(new F(n,o-3.6,.4),c);x.position.set(0,3.6+(o-3.6)/2,.05),r.add(x);const p=6,m=n/p;for(let w=0;w<p;w++){const M=-n/2+m*(w+.5),v=new E(new F(m*.72,o-3.7,.38),a);v.position.set(M-m*.1,3.6+(o-3.7)/2,.35),r.add(v);const P=new E(new F(m*.2,3.2,.25),d);P.position.set(M+m*.36,6.4,.25),r.add(P);const C=new E(new F(.55,3.6,.55),l);C.position.set(M-m*.38,1.8,.25),r.add(C);const R=new E(new F(1.1,.65,.18),h);R.position.set(M,3.2,.28),r.add(R)}}function ox(i,t){const e=Math.max(16,Math.min(24,t.width*.92)),n=Math.max(12,Math.min(18,t.depth*.92)),s=9.2,o=new V({color:15448405,roughness:.76}),r=new V({color:16710119,roughness:.7}),a=new V({map:wi("tile"),color:12076328,roughness:.65}),c=new V({color:1976635,roughness:.3}),l=new E(new F(e,s,n),o);l.position.set(0,s/2,0),i.add(l);const h=new E(new F(e+.5,.45,n+.5),r);h.position.set(0,s,0),i.add(h);const u=En(e+.6,n+.6,3.2,!0,a);u.position.set(0,s,0),i.add(u);const d=new E(new Ve(3.2,14,10,0,Math.PI*2,0,Math.PI*.5),a);d.position.set(0,s+1.8,0),i.add(d);for(let f=-2;f<=2;f++)for(const g of[2.6,6.4])for(const x of[-1,1]){const p=new E(new F(1.4,2.2,.2),c);p.position.set(f*(e*.17),g,x*(n/2+.05)),i.add(p)}}function rx(i,t){const e=Math.max(5.8,Math.min(8.2,t.width)),n=Math.max(6.8,Math.min(9.5,t.depth)),s=4.6,o=2.8,r=new V({color:16117468,roughness:.78}),a=new V({color:16317180,roughness:.72}),c=new V({map:wi("tile"),color:12076328,roughness:.65}),l=new V({color:3883596,roughness:.48,metalness:.3}),h=new V({color:3875604,roughness:.78}),u=new V({color:9741240,roughness:.85}),d=n*.65,f=new E(new F(e,s,d),r);f.position.set(0,s/2,-n*.15),i.add(f);const g=new E(new F(e+.35,.25,d+.35),c);g.position.set(0,s,-n*.15),i.add(g);const x=En(e+.4,d+.4,o,!1,c);x.position.set(0,s+.1,-n*.15),i.add(x);const p=-n*.15+d/2,m=pi(e-.1,o+.4,r);m.position.set(0,s+.1,p+.05),i.add(m);const w=Sn(.9,u);w.position.set(0,s+o+.45,p),i.add(w);const M=e*.34,v=3.5,P=p+M*.72,C=new E(new Wt(M,M,v,18),a);C.position.set(0,v/2,P),i.add(C);const R=new E(new Wn(M+.3,1.8,18),c);R.position.set(0,v+.9,P),i.add(R);const A=new E(new F(1.7,2.35,.25),u);A.position.set(0,1.18,P+M-.02),i.add(A);const y=new E(new F(1.35,2.1,.28),h);y.position.set(0,1.05,P+M),i.add(y);const _=v+1.3,b=new E(new Wt(.62,.68,1,6),l);b.position.set(0,_+.5,P),i.add(b);const L=new E(new Wt(.58,.62,1.1,6),l);L.position.set(0,_+1.55,P),i.add(L);const D=dr(.7,1.4,l);D.position.set(0,_+2.1,P),i.add(D);const N=Sn(.75,l);N.position.set(0,_+3.5,P),i.add(N);for(let j=0;j<4;j++){const W=new E(new F(2.6,.16,.42),u);W.position.set(0,.08+(3-j)*.14,P+M+.4+j*.4),i.add(W)}const z=new E(new F(.55,1.1,.55),u);z.position.set(-M-.7,.55,P+.3),i.add(z);const k=Sn(1.25,h);k.position.set(-M-.7,1.1,P+.3),i.add(k)}function ax(i,t,e){const n=e?e.thickness*.98:Math.max(10,Math.min(14,t.width*.94)),s=e?e.length:Math.max(8,Math.min(12,t.depth*.94)),o=Math.min(10.5,s*.95),r=6.2,a=2.8;e&&(i.rotation.y=Ls(e.angle+Math.PI/2,0,-1));const c=(s-o)/2+.35,l=new fe;l.position.set(0,0,c),i.add(l);const h=new V({color:11896139,roughness:.8}),u=new V({color:15857145,roughness:.65}),d=new V({color:4531993,roughness:.68}),f=new V({color:3875604,roughness:.7}),g=new V({color:1976635,roughness:.25,metalness:.25}),x=new V({color:3359061,roughness:.2,metalness:.35}),p=new E(new F(n,r,o),h);p.position.set(0,r/2,0),l.add(p);const m=En(n+.4,o+.5,a,!0,d);m.position.set(0,r,0),l.add(m);for(let R=0;R<4;R++){const A=-n*.32+R*(n*.21),y=new E(new F(.95,.18,1.15),x);y.position.set(A,r+a*.52,o*.24),y.rotation.x=.52,l.add(y)}const w=o/2+.04,M=new E(new F(n*.48,2.75,.16),u);M.position.set(-n*.16,1.38,w),l.add(M);const v=new E(new F(n*.26,2.1,.2),f);v.position.set(-n*.24,1.05,w+.02),l.add(v);const P=new E(new F(n*.12,2.3,.2),g);P.position.set(-n*.02,1.15,w+.02),l.add(P);const C=(R,A,y,_)=>{const b=new E(new F(y+.35,_+.35,.14),u);b.position.set(R,A,w),l.add(b);const L=new E(new F(y,_,.18),g);L.position.set(R,A,w+.02),l.add(L)};C(n*.26,1.55,n*.22,1.45),C(-n*.26,4.35,n*.24,1.5),C(-n*.02,4.35,n*.09,1.45),C(n*.26,4.35,n*.22,1.45)}function cx(i,t){const n=[[15.883091,49.100311],[15.883006,49.100219],[15.882948,49.100165],[15.88289,49.100099],[15.882838,49.100033],[15.882809,49.100011],[15.882767,49.099994],[15.882718,49.100006],[15.882683,49.100044],[15.882663,49.100125],[15.882644,49.100203],[15.882611,49.100303],[15.882587,49.100389],[15.882577,49.100451],[15.882573,49.10048],[15.882581,49.100505],[15.882617,49.100518],[15.882693,49.100521],[15.882746,49.100508],[15.88284,49.100464],[15.882914,49.100415],[15.882985,49.100354],[15.883027,49.100327]].map(([P,C])=>He(P,C)),s=He(Hi.ebott.lon,Hi.ebott.lat),o=t.getSurfaceHeight(s.x,s.z),r=new fe;r.position.set(s.x,o,s.z);const a=n.map(P=>({x:P.x-s.x,z:P.z-s.z})),c=5.8,l=[{scale:.88,h:.12},{scale:.72,h:c*.28},{scale:.54,h:c*.58},{scale:.34,h:c*.84},{scale:.15,h:c}],h=[],u=[],d=a.length,f=[];for(let P=0;P<l.length;P++){const C=l[P],R=P/(l.length-1),A=[];for(const y of a){const _=y.x*C.scale,b=y.z*C.scale,D=(t.getSurfaceHeight(s.x+_,s.z+b)-o)*(1-R)+C.h;h.push(_,D,b),A.push(D)}f.push(A)}for(let P=0;P<l.length-1;P++){const C=P*d,R=(P+1)*d;for(let A=0;A<d;A++){const y=(A+1)%d;u.push(C+A,C+y,R+A),u.push(C+y,R+y,R+A)}}const g=new Le;g.setAttribute("position",new he(h,3)),g.setIndex(u),g.computeVertexNormals();const x=new V({color:3046706,roughness:.92,side:Ce,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),p=new E(g,x);p.castShadow=!0,p.receiveShadow=!0,r.add(p);const m=new V({color:988970,roughness:.95}),w=new E(new Wt(2.3,1.6,.45,16),m);w.position.set(0,c-.12,0),r.add(w);const M=new V({color:6045747,roughness:.9}),v=new V({color:1793568,roughness:.88});for(let P=0;P<8;P++){const C=Math.floor(P/8*d),R=a[C],A=R.x*.56,y=R.z*.56,_=f[2][C],b=new E(new Wt(.18,.25,2.2,7),M);b.position.set(A,_+1,y),r.add(b);const L=new E(new Fi(1.75,1),v);L.position.set(A,_+2.8,y),r.add(L)}return i.add(r),{pos:s,baseY:o,peakH:c}}function lx(i,t,e=null){const n=new fe,s=new V({color:14078929,roughness:.92,side:Ce,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),o=new V({color:9741240,roughness:.78}),r=new V({color:959977,roughness:.15,metalness:.35}),a=new V({color:16043883,roughness:.76}),c=new V({color:16710119,roughness:.7}),l=new V({color:7887944,roughness:.65}),h=new V({color:15381256,roughness:.3,metalness:.75}),u=new V({color:6045747,roughness:.9}),d=new V({color:3046706,roughness:.88}),f=new V({color:10105874,roughness:.75}),x=[[15.89222,49.09433],[15.89333,49.09468],[15.89335,49.09424],[15.893,49.09419]].map(([rt,ht])=>He(rt,ht)),p=[],m=8;for(let rt=0;rt<x.length;rt++){const ht=x[rt],wt=x[(rt+1)%x.length];for(let It=0;It<m;It++){const B=It/m;p.push({x:ht.x+(wt.x-ht.x)*B,z:ht.z+(wt.z-ht.z)*B})}}const w=new Gn;p.forEach((rt,ht)=>{ht===0?w.moveTo(rt.x,-rt.z):w.lineTo(rt.x,-rt.z)}),w.closePath();const M=new Gi(w);M.rotateX(-Math.PI/2);const v=M.attributes.position;for(let rt=0;rt<v.count;rt++){const ht=v.getX(rt),wt=v.getZ(rt);v.setY(rt,t.getSurfaceHeight(ht,wt)+.08)}M.computeVertexNormals();const P=new E(M,s);P.receiveShadow=!0,P.renderOrder=1,n.add(P);const C=14.5,R=40,A=201.5,y=7.5,_=new V({color:4674921,roughness:.9,side:Ce,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),b=new Ps({color:16317180,side:Ce,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),L=new kn(C,R,6,14);L.rotateX(-Math.PI/2);const D=L.attributes.position;for(let rt=0;rt<D.count;rt++){const ht=A+D.getX(rt),wt=y+D.getZ(rt);D.setY(rt,t.getSurfaceHeight(ht,wt)+.15)}L.computeVertexNormals();const N=new E(L,_);N.position.set(A,0,y),N.receiveShadow=!0,N.renderOrder=2,n.add(N);for(let rt=-11.75;rt<=26.8;rt+=5.5)for(const ht of[197,206]){const wt=new kn(4.4,.14);wt.rotateX(-Math.PI/2);const It=new E(wt,b);It.position.set(ht,t.getSurfaceHeight(ht,rt)+.17,rt),It.renderOrder=3,n.add(It)}const z=He(15.892989,49.094367),k=t.getSurfaceHeight(z.x,z.z),j=new E(new Wt(3.2,3.4,.85,8),o);j.position.set(z.x,k+.425,z.z),j.castShadow=!0,j.receiveShadow=!0,n.add(j);const W=new E(new Wt(2.75,2.75,.88,8),r);W.position.set(z.x,k+.45,z.z),n.add(W);const xt=new E(new Wt(.45,.55,1.9,8),o);if(xt.position.set(z.x,k+.95,z.z),n.add(xt),e){const rt=[];for(let ht=0;ht<8;ht++){const wt=ht/8*Math.PI*2;rt.push({x:z.x+Math.cos(wt)*3.4,z:z.z+Math.sin(wt)*3.4})}e.addBuilding({minX:z.x-3.4,maxX:z.x+3.4,minZ:z.z-3.4,maxZ:z.z+3.4,points:rt})}for(const[rt,ht]of[[-5.2,-5.2],[5.2,-5.2],[-5.2,5.2],[5.2,5.2]]){const wt=z.x+rt,It=z.z+ht,B=t.getSurfaceHeight(wt,It),q=new E(new Wt(.18,.25,2.8,7),u);q.position.set(wt,B+1.4,It),n.add(q);const U=new E(new Fi(2.1,1),d);U.position.set(wt,B+3.8,It),U.castShadow=!0,n.add(U),e&&e.addBuilding({minX:wt-.35,maxX:wt+.35,minZ:It-.35,maxZ:It+.35})}for(const[rt,ht,wt]of[[-7.5,0,Math.PI/2],[7.5,0,Math.PI/2],[0,-7.5,0],[0,7.5,0]]){const It=new E(new F(2,.5,.65),f);if(It.position.set(z.x+rt,k+.35,z.z+ht),It.rotation.y=wt,n.add(It),e){const B=wt===0?1:.33,q=wt===0?.33:1,U=z.x+rt,vt=z.z+ht;e.addBuilding({minX:U-B,maxX:U+B,minZ:vt-q,maxZ:vt+q})}}const yt=He(15.89242,49.09434),St=t.getSurfaceHeight(yt.x,yt.z);e&&e.addBuilding({minX:yt.x-2.3,maxX:yt.x+2.3,minZ:yt.z-1.7,maxZ:yt.z+1.7});const Pt=new fe;Pt.position.set(yt.x,St,yt.z);const ie=new E(new F(4.4,2.4,3.2),a);ie.position.set(0,1.2,0),Pt.add(ie);const ot=new E(new F(3.8,1.7,3.28),c);ot.position.set(0,1.2,0),Pt.add(ot);const ct=new E(new F(2.2,2.4,1.8),a);ct.position.set(0,3.6,0),Pt.add(ct);for(const rt of[-1.6,1.6]){const ht=new E(new F(.95,1.1,.95),c);ht.position.set(rt,2.95,0),Pt.add(ht);const wt=new E(new Wt(.28,.35,1.6,8),c);wt.position.set(rt,4.3,0),Pt.add(wt)}for(const rt of[-.52,.52]){const ht=new E(new Wt(.26,.32,6.2,12),l);ht.position.set(rt,7.9,0),Pt.add(ht);const wt=new E(new Wt(.42,.28,.65,10),h);wt.position.set(rt,11.2,0),Pt.add(wt)}const ut=new E(new Fi(.95,1),c);ut.position.set(0,12.1,0),ut.scale.set(1.3,.85,.9),Pt.add(ut);const gt=Sn(1.4,h);gt.position.set(0,12.6,0),Pt.add(gt),Pt.traverse(rt=>{rt.isMesh&&(rt.castShadow=!0,rt.receiveShadow=!0)}),n.add(Pt),i.add(n)}function hx(){const i=new Rh;i.background=new pe(2300438),i.fog=new cr(2826267,.008);const t=new Bh(16776171,7886138,1.5);i.add(t);const e=new kh(16775149,.85);e.position.set(-8,24,6),i.add(e);const n=16,s=14,o=15,r=5.5,a=new V({color:16116694,roughness:.72,side:Ce}),c=new V({color:14262339,roughness:.65}),l=new V({color:12157812,roughness:.42}),h=new V({color:16436245,roughness:.25,metalness:.8}),u=new V({color:8917815,roughness:.88}),d=new V({color:3875604,roughness:.75}),f=new V({color:16317180,roughness:.5}),g=new V({color:2696484,roughness:.55}),x=new Ps({color:16708551}),p=document.createElement("canvas");p.width=256,p.height=256;const m=p.getContext("2d");for(let S=0;S<4;S++)for(let Y=0;Y<4;Y++)m.fillStyle=(Y+S)%2===0?"#f5ebe0":"#8c4a32",m.fillRect(Y*64,S*64,64,64);const w=new $e(p);w.wrapS=nn,w.wrapT=nn,w.colorSpace=Pe,w.repeat.set(14,14);const M=new V({map:w,roughness:.42}),v=new E(new Wt(n+.5,n+.5,.2,32),M);v.scale.set(1,1,s/n),v.position.set(0,-.1,0),i.add(v);const P=12,C=12,R=n+P*.42,A=new E(new F(P,.2,C),M);A.position.set(R,-.1,0),i.add(A);const y=document.createElement("canvas");y.width=512,y.height=256;const _=y.getContext("2d");_.fillStyle="#eadcc8",_.fillRect(0,0,512,256);const b=_.createLinearGradient(0,0,0,74);b.addColorStop(0,"#c29b70"),b.addColorStop(.5,"#9f7b65"),b.addColorStop(1,"#dec9ab"),_.fillStyle=b,_.fillRect(0,0,512,74);for(let S=0;S<4;S++){const Y=S*128;_.fillStyle="#b98374",_.fillRect(Y+6,74,24,182),_.fillStyle="#d4af37",_.fillRect(Y+4,74,28,12),_.fillStyle="#6b4f3b",_.fillRect(Y+48,114,54,92)}const L=new $e(y);L.wrapS=nn,L.colorSpace=Pe,L.repeat.set(3,1);const D=new V({map:L,roughness:.7,side:qe}),N=.42,z=new E(new Wt(n,n,o,32,1,!0,Math.PI/2+N,Math.PI*2-N*2),D);z.scale.set(1,1,s/n),z.position.set(0,o/2,0),i.add(z);const k=new E(new Wt(n*.85,n,.9,32,1,!0),c);k.material=new V({color:14262339,roughness:.6,side:Ce}),k.scale.set(1,1,s/n),k.position.set(0,o,0),i.add(k);const j=n*.84,W=s*.84,xt=new E(new Wt(j,j,r,32,1,!0),a);xt.scale.set(1,1,W/j),xt.position.set(0,o+r/2,0),i.add(xt);for(let S=0;S<10;S++){const Y=S/10*Math.PI*2,et=new E(new F(1.8,3.2,.25),x);et.position.set(Math.cos(Y)*(j-.15),o+r/2,Math.sin(Y)*(W-.15)),et.rotation.y=-Y+Math.PI/2,i.add(et)}const yt=document.createElement("canvas");yt.width=512,yt.height=512;const St=yt.getContext("2d"),Pt=St.createRadialGradient(256,256,28,256,256,256);Pt.addColorStop(0,"#fef3c7"),Pt.addColorStop(.35,"#e6b87d"),Pt.addColorStop(.7,"#9c6b4e"),Pt.addColorStop(1,"#6b4c3b"),St.fillStyle=Pt,St.fillRect(0,0,512,512),St.strokeStyle="rgba(250, 204, 21, 0.5)",St.lineWidth=6;for(let S=80;S<=230;S+=50)St.beginPath(),St.arc(256,256,S,0,Math.PI*2),St.stroke();const ie=new $e(yt);ie.colorSpace=Pe;const ot=new V({map:ie,roughness:.65,side:qe}),ct=new E(new Ve(j,32,16,0,Math.PI*2,0,Math.PI*.5),ot);ct.scale.set(1,.85,W/j),ct.position.set(0,o+r,0),i.add(ct);for(let S=0;S<10;S++){const Y=S/10*Math.PI*2;if(Math.abs(Math.sin(Y))<.25)continue;const et=Math.cos(Y)*(n-.7),pt=Math.sin(Y)*(s-.7),it=new E(new F(1.1,o,.9),l);it.position.set(et,o/2,pt),it.rotation.y=-Y+Math.PI/2,i.add(it);const zt=new E(new F(1.35,.9,1.15),h);zt.position.set(et,o-.5,pt),zt.rotation.y=-Y+Math.PI/2,i.add(zt)}const ut=new E(new F(n*2.15,.04,2.3),u);ut.position.set(2.5,.02,0),i.add(ut);for(const S of[-1,1])for(let Y=0;Y<7;Y++){const et=-n*.55+Y*2.2,pt=S*3.5,it=new E(new F(.65,.55,4),d);it.position.set(et,.28,pt),i.add(it);const zt=new E(new F(.14,1.05,4),d);zt.position.set(et-.28,.55,pt),i.add(zt)}const gt=n*.72,rt=-s*.48,ht=new E(new Wt(.28,.35,3,8),l);ht.position.set(gt,1.5,rt),i.add(ht);const wt=new E(new Wt(1,.65,2.1,8),h);wt.position.set(gt,3.8,rt),i.add(wt);const It=new E(new Wn(1.25,1.1,8),h);It.position.set(gt,6.4,rt),i.add(It);const B=new E(new F(.6,o,C),a);B.position.set(R+P/2,o/2,0),i.add(B);for(const S of[-1,1]){const Y=new E(new F(P,o,.6),a);Y.position.set(R,o/2,S*(C/2)),i.add(Y)}const q=new E(new F(P,.4,C),a);q.position.set(R,o,0),i.add(q);const U=new E(new F(6.8,.45,C*.78),u);U.position.set(R+1.4,.225,0),i.add(U);const vt=new E(new F(1.5,1.25,3.8),f);vt.position.set(R+2.6,1.05,0),i.add(vt);const nt=new E(new F(.95,1.9,1.2),h);nt.position.set(R+3.4,2.3,0),i.add(nt);const Et=new E(new F(.5,9.8,5.2),h);Et.position.set(R+P/2-.55,6.4,0),i.add(Et);const mt=new E(new F(.55,8.8,4.3),g);mt.position.set(R+P/2-.6,6.4,0),i.add(mt);for(const S of[-1,1]){const Y=new E(new Wt(.35,.48,2.8,8),f);Y.position.set(R+4,3.2,S*3.2),i.add(Y)}const Lt=new E(new F(.4,4.4,3),d);Lt.position.set(-n+.25,2.2,0),i.add(Lt);const Ct=new er(16770229,2.8,50,1);Ct.position.set(0,13,0),i.add(Ct);const I=new er(16772565,3,36,1);return I.position.set(R,8,0),i.add(I),{scene:i,spawnPos:new H(-11.5,0,0),rx:n,rz:s}}function ux(i,t,e=null){const n=new fe,s=-351,o=8.5,r=104.97,a=59.22,c=.625875,l=Math.cos(c),h=Math.sin(c),u=(B,q)=>({x:s+B*l-q*h,z:o+B*h+q*l}),d=r/2,f=a/2+1.2,g=f+6.8,x=document.createElement("canvas");x.width=512,x.height=128;const p=x.getContext("2d");p.fillStyle="#a63a2b",p.fillRect(0,0,512,128),p.fillStyle="rgba(255,255,255,0.82)";for(let B=0;B<=6;B++){const q=Math.round(B/6*124)+1;p.fillRect(0,q,512,B===0||B===6?3:2)}const m=new $e(x);m.wrapS=nn,m.repeat.set(16,1),m.colorSpace=Pe;const w=new V({map:m,roughness:.88,side:Ce,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),M=[],v=12,P=24;for(let B=0;B<v;B++){const q=-d+B/v*r;M.push({cx:q,cz:0,nx:0,nz:1,u:B/v})}for(let B=0;B<P;B++){const q=Math.PI/2-B/P*Math.PI;M.push({cx:d,cz:0,nx:Math.cos(q),nz:Math.sin(q),u:1+B/P})}for(let B=0;B<v;B++){const q=d-B/v*r;M.push({cx:q,cz:0,nx:0,nz:-1,u:2+B/v})}for(let B=0;B<P;B++){const q=-Math.PI/2-B/P*Math.PI;M.push({cx:-d,cz:0,nx:Math.cos(q),nz:Math.sin(q),u:3+B/P})}const C=M.length,R=[],A=[],y=[];for(let B=0;B<=C;B++){const q=M[B%C],U=B===C?4:q.u,vt=u(q.cx+q.nx*f,q.cz+q.nz*f),nt=u(q.cx+q.nx*g,q.cz+q.nz*g);R.push(vt.x,t.getSurfaceHeight(vt.x,vt.z)+.08,vt.z),R.push(nt.x,t.getSurfaceHeight(nt.x,nt.z)+.08,nt.z),A.push(U,0,U,1)}for(let B=0;B<C;B++){const q=B*2,U=q+1,vt=q+2,nt=q+3;y.push(q,U,vt,U,nt,vt)}const _=new Le;_.setAttribute("position",new he(R,3)),_.setAttribute("uv",new he(A,2)),_.setIndex(y),_.computeVertexNormals();const b=new E(_,w);b.receiveShadow=!0,b.renderOrder=2,n.add(b);const L=new V({color:6583435,roughness:.9,side:Ce,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});for(const B of[-1,1]){const q=[],U=[],vt=u(B*d,0);q.push(vt.x,t.getSurfaceHeight(vt.x,vt.z)+.095,vt.z);for(let mt=0;mt<=P;mt++){const Lt=B===1?-Math.PI/2+mt/P*Math.PI:Math.PI/2+mt/P*Math.PI,Ct=u(B*d+Math.cos(Lt)*f,Math.sin(Lt)*f);q.push(Ct.x,t.getSurfaceHeight(Ct.x,Ct.z)+.095,Ct.z)}for(let mt=1;mt<=P;mt++)U.push(0,mt,mt+1);const nt=new Le;nt.setAttribute("position",new he(q,3)),nt.setIndex(U),nt.computeVertexNormals();const Et=new E(nt,L);Et.receiveShadow=!0,Et.renderOrder=3,n.add(Et)}const D=document.createElement("canvas");D.width=1024,D.height=512;const N=D.getContext("2d");for(let B=0;B<16;B++)N.fillStyle=B%2===0?"#3f7d3a":"#4a8b44",N.fillRect(B*64,0,64,512);N.strokeStyle="rgba(255,255,255,0.92)",N.lineWidth=5;const z=18;N.strokeRect(z,z,1024-z*2,512-z*2),N.beginPath(),N.moveTo(512,z),N.lineTo(512,512-z),N.stroke(),N.beginPath(),N.arc(512,256,72,0,Math.PI*2),N.stroke(),N.fillStyle="#ffffff",N.beginPath(),N.arc(512,256,6,0,Math.PI*2),N.fill();for(const B of[-1,1]){const q=B===-1?z:1024-z;N.strokeRect(B===-1?q:q-145,116,145,280),N.strokeRect(B===-1?q:q-52,188,52,136),N.beginPath(),N.arc(q-B*98,256,56,B===-1?-.65:Math.PI-.65,B===-1?.65:Math.PI+.65),N.stroke()}const k=new $e(D);k.colorSpace=Pe;const j=new V({map:k,roughness:.9,side:Ce,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),W=new kn(r,a,16,10);W.rotateX(-Math.PI/2);const xt=W.attributes.position;for(let B=0;B<xt.count;B++){const q=xt.getX(B),U=xt.getZ(B),vt=u(q,U);xt.setXYZ(B,vt.x,t.getSurfaceHeight(vt.x,vt.z)+.11,vt.z)}W.computeVertexNormals();const yt=new E(W,j);yt.receiveShadow=!0,yt.renderOrder=4,n.add(yt);const St=new V({color:16317180,roughness:.35}),Pt=new V({color:14870768,roughness:.8,transparent:!0,opacity:.45,side:Ce});for(const B of[-1,1]){const nt=u(B*(d-.6),0),Et=t.getSurfaceHeight(nt.x,nt.z)+.11,mt=new fe;mt.position.set(nt.x,Et,nt.z),mt.rotation.y=-c+(B===1?0:Math.PI);for(const I of[-1,1]){const S=new E(new Wt(.08,.08,2.44,8),St);S.position.set(0,2.44/2,I*(7.32/2)),mt.add(S)}const Lt=new E(new Wt(.08,.08,7.32+.16,8),St);Lt.rotation.x=Math.PI/2,Lt.position.set(0,2.44,0),mt.add(Lt);const Ct=new E(new kn(7.32,2.44),Pt);Ct.rotation.y=Math.PI/2,Ct.position.set(1.6,2.44/2,0),mt.add(Ct),n.add(mt)}const ie=new V({color:14075817,roughness:.92,side:Ce,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),ot=new V({color:15195331,roughness:.9,side:Ce,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),ct=[[-108,-10],[-91,-18],[-94,14]],ut=new Gn;ct.forEach(([B,q],U)=>{const vt=u(B,q);U===0?ut.moveTo(vt.x,-vt.z):ut.lineTo(vt.x,-vt.z)}),ut.closePath();const gt=new Gi(ut);gt.rotateX(-Math.PI/2);const rt=gt.attributes.position;for(let B=0;B<rt.count;B++)rt.setY(B,t.getSurfaceHeight(rt.getX(B),rt.getZ(B))+.06);gt.computeVertexNormals();const ht=new E(gt,ie);ht.receiveShadow=!0,n.add(ht);for(const[B,q,U]of[[-98,-6,3.6],[-96,3,4.4]]){const vt=u(B,q),nt=new lr(U,20);nt.rotateX(-Math.PI/2);const Et=new E(nt,ot);Et.position.set(vt.x,t.getSurfaceHeight(vt.x,vt.z)+.08,vt.z),n.add(Et)}const wt=new V({color:9741240,roughness:.75}),It=new V({color:3359061,roughness:.6});for(const[B,q,U,vt,nt]of[[0,g+3.2,34,3.6,2.2],[-18,-40.01,6,1.8,2.1],[18,-40.01,6,1.8,2.1]]){const Et=u(B,q),mt=t.getSurfaceHeight(Et.x,Et.z),Lt=new E(new F(U,nt,vt),wt);Lt.position.set(Et.x,mt+nt/2,Et.z),Lt.rotation.y=-c,Lt.castShadow=!0,Lt.receiveShadow=!0,n.add(Lt);const Ct=new E(new F(U+.4,.25,vt+.5),It);if(Ct.position.set(Et.x,mt+nt+.15,Et.z),Ct.rotation.y=-c,n.add(Ct),e){const I=U/2,S=vt/2,Y=[u(B-I,q-S),u(B+I,q-S),u(B+I,q+S),u(B-I,q+S)];let et=1/0,pt=-1/0,it=1/0,zt=-1/0;for(const Rt of Y)Rt.x<et&&(et=Rt.x),Rt.x>pt&&(pt=Rt.x),Rt.z<it&&(it=Rt.z),Rt.z>zt&&(zt=Rt.z);e.addBuilding({minX:et,maxX:pt,minZ:it,maxZ:zt,minY:mt-.5,maxY:mt+nt+.5,points:Y})}}return i.add(n),n}const Mn={minLat:49.08,maxLat:49.108,minLon:15.87,maxLon:15.915},dx="https://ags.cuzk.gov.cz/arcgis1/services/ORTOFOTO_WM/MapServer/WMSServer";function Yh(i,t){const{lon:e,lat:n}=Xh(i,t),s=(e-Mn.minLon)/(Mn.maxLon-Mn.minLon),o=(n-Mn.minLat)/(Mn.maxLat-Mn.minLat),r=s>=0&&s<=1&&o>=0&&o<=1;return{u:Math.max(0,Math.min(1,s)),v:Math.max(0,Math.min(1,o)),inside:r}}async function fx(){const e=document.createElement("canvas");e.width=1024*4,e.height=1024*4;const n=e.getContext("2d"),s=(Mn.maxLat-Mn.minLat)/4,o=(Mn.maxLon-Mn.minLon)/4,r=[];for(let a=0;a<4;a++)for(let c=0;c<4;c++){const l=Mn.maxLat-a*s,h=l-s,u=Mn.minLon+c*o,d=u+o,f=`${dx}?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=0&STYLES=&CRS=EPSG:4326&BBOX=${h.toFixed(6)},${u.toFixed(6)},${l.toFixed(6)},${d.toFixed(6)}&WIDTH=1024&HEIGHT=1024&FORMAT=image/jpeg`;r.push(px(f).then(g=>{n.drawImage(g,c*1024,a*1024,1024,1024)}))}try{await Promise.all(r);const a=new $e(e);return a.colorSpace=Pe,a.anisotropy=4,a.needsUpdate=!0,a}catch{return null}}function px(i){return new Promise((t,e)=>{const n=new Image;n.crossOrigin="anonymous",n.onload=()=>t(n),n.onerror=()=>e(new Error("WMS image load failed")),n.src=i})}const kl={primary:{width:9,color:3359061,yOffset:.28},secondary:{width:7.5,color:4148059,yOffset:.26},tertiary:{width:6.5,color:4674921,yOffset:.24},residential:{width:5.2,color:6583435,yOffset:.22},unclassified:{width:4.8,color:6583435,yOffset:.21},service:{width:3.6,color:7893356,yOffset:.19},track:{width:3,color:9584654,yOffset:.18},footway:{width:1.8,color:11051678,yOffset:.16},path:{width:1.6,color:11051678,yOffset:.16},cycleway:{width:2.2,color:10105874,yOffset:.18}},mx={ochre:"#e2a83b",terracotta:"#b84528",cream:"#f5ebd6",beige:"#e6d7b9",grey:"#94a3b8",gray:"#94a3b8",brown:"#7c4a2d",red:"#b91c1c",yellow:"#f4cf6b",orange:"#ea580c",white:"#f8fafc",black:"#1e293b",green:"#15803d",blue:"#1d4ed8"};async function gx(i,t,e){var P,C,R;let n=null,s="map.geojson";for(const A of["map.geojson","/map.geojson","game/dist/map.geojson","/game/dist/map.geojson","game/public/map.geojson","/game/public/map.geojson","export.geojson","/export.geojson"])try{const y=await fetch(A);if(y.ok){const _=await y.json();if((P=_==null?void 0:_.features)!=null&&P.length){n=_,s=A;break}}}catch{}if(!n)throw new Error("Nepodařilo se načíst map.geojson ani export.geojson");const o=[];for(const A of n.features){const y=A.properties||{},_=A.geometry;if((_==null?void 0:_.type)==="LineString"&&y.waterway&&((C=_.coordinates)==null?void 0:C.length)>=2){const b=y.waterway==="river",L=b?5.5:2.1,D=b?3.2:2.2,N=b?1.45:.95,z=_.coordinates.map(([St,Pt])=>He(St,Pt)),k=[];let j=1/0,W=-1/0,xt=1/0,yt=-1/0;for(let St=0;St<z.length;St++){const Pt=z[St];if(Pt.x<j&&(j=Pt.x),Pt.x>W&&(W=Pt.x),Pt.z<xt&&(xt=Pt.z),Pt.z>yt&&(yt=Pt.z),St<z.length-1){const ie=z[St+1],ot=ie.x-Pt.x,ct=ie.z-Pt.z,ut=ot*ot+ct*ct;ut>1e-4&&k.push({ax:Pt.x,az:Pt.z,dx:ot,dz:ct,lenSq:ut})}}if(k.length>0){const St=L+D+2;o.push({minX:j-St,maxX:W+St,minZ:xt-St,maxZ:yt+St,halfWidth:L,bankWidth:D,depth:N,segs:k})}}}t.setWaterways(o);const r=new Map,a=new Map,c=[],l=new Map,h=[],u=[],d=[],f=new fe,g=new fe;let x=0,p=0,m=0,w=0;for(const A of n.features){const y=A.properties||{},_=A.geometry;if(!(!_||!_.coordinates)){if(_.type==="Polygon"&&y.building){const b=_.coordinates[0];if(!b||b.length<4)continue;const L=b.slice(0,-1).map(([nt,Et])=>He(nt,Et)),D=ko(L),N=t.getHeight(D.centerX,D.centerZ),z=Wg(A.id,y,{x:D.centerX,z:D.centerZ});let k=null;if(z==="od_rokyta"){const Lt=-15.110000000000007,Ct=Math.hypot(-14.11,Lt),I=-Lt/Ct,S=-14.11/Ct,Y=5.74*I+-50.87*S,et=vx(L,I,S,Y+1.8);et&&et.length>=3&&(k=et)}const j=wx(L),W=Math.hypot(D.centerX,D.centerZ),xt=Math.abs(Math.sin(D.centerX*12.9898+D.centerZ*78.233)*43758.5453)%1,yt=z==="hotel_opera"?"hotel_opera":z==="radnice"?"radnice":Sx(y,j,W),St=z==="zs_breziny"?12.8:z==="k_raji_405"?5.8:z==="radnice"?8.8:z==="stara_zbrojnice"?6.8:z==="od_rokyta"?8.6:z==="hotel_opera"?11.2:yx(y,yt,j),Pt=k||L,ie=k?ko(Pt):D,ot=z==="kostel"?34:z==="zamek"?19.5:z==="nadrazi"?11.5:St+3.2,ct=z&&z!=="zs_breziny"&&z!=="k_raji_405"&&z!=="radnice"&&z!=="stara_zbrojnice"&&z!=="od_rokyta"&&z!=="hotel_opera";if(e.addBuilding({minX:ie.minX,maxX:ie.maxX,minZ:ie.minZ,maxZ:ie.maxZ,points:Pt,roofY:N+(z?ot:St),skipRoofBox:!!ct}),z){const nt=kg(L);if(f.add(Xg(z,D,N,nt)),y.name){const Et=y.name.replace(/\s*\(ve výstavbě\)/i,"");g.add(Ka(Et,nt.centerX,N+34,nt.centerZ))}if(w++,z!=="zs_breziny"&&z!=="k_raji_405"&&z!=="radnice"&&z!=="stara_zbrojnice"&&z!=="od_rokyta"&&z!=="hotel_opera")continue}const ut=z==="zs_breziny"?Mx(L,He(15.8898,49.09434).z):L;if(!ut||ut.length<3)continue;const gt=z==="hotel_opera"||z==="radnice"?new pe(16777215):Gl(y["building:colour"],Ex(yt,xt)),rt=nt=>{if(!nt)return;jr(nt,gt);let Et=r.get(yt);Et||(Et=[],r.set(yt,Et)),Et.push(nt)};if(k){rt(Qr(k,N-.5,3.9)),rt(Qr(L,N+3.4,St+.5-3.4));const nt=Math.hypot(-8.37-5.74,-65.98- -50.87),Et=new fe,mt=new V({color:13358561,roughness:.9,side:Ce}),Lt=new Ps({color:16707722}),Ct=new E(new F(5.2,.25,nt+1.2),mt);Ct.position.set((-8.37+5.74)/2-1.1,N+3.4,(-65.98+-50.87)/2+1),Ct.rotation.y=Math.atan2(-8.37-5.74,-65.98- -50.87),Et.add(Ct);for(const I of[-.32,0,.32]){const S=new E(new F(1.1,.08,.35),Lt);S.position.set(0,-.15,I*nt),Ct.add(S)}i.add(Et)}else rt(Qr(ut,N-.5,St+.5));const ht=bx(y,yt),wt=j/Math.max(1,D.width*D.depth),It=L.length>8||wt<.62,B=Math.min(3.6,Math.max(1.5,Math.min(D.width,D.depth)*.22)),q=ht==="flat"?9741240:12076328,U=Gl(y["roof:colour"],q);let vt=null;if(ht==="flat"||It?vt=((R=Wl(ut,N+St))==null?void 0:R.toNonIndexed())||null:ht==="gabled"?vt=Tx(ut,D,N+St,B):vt=Ax(ut,D,N+St,B),vt){if(Yh(D.centerX,D.centerZ).inside){const Lt=vt.clone();xx(Lt),jr(Lt,new pe(16777215)),c.push(Lt)}jr(vt,U);const Et=ht==="flat"?"flat":"tile";let mt=a.get(Et);mt||(mt=[],a.set(Et,mt)),mt.push(vt)}y.name&&!z&&g.add(Ka(y.name,D.centerX,N+St+6.5,D.centerZ)),x++}else if(_.type==="LineString"&&y.highway){const b=kl[y.highway]||kl.residential,L=_.coordinates.map(([z,k])=>He(z,k)),D=y.bridge==="yes"?.42:0,N=Vl(L,b.width,b.yOffset+D,t);if(N){let z=l.get(b.color);z||(z=[],l.set(b.color,z)),z.push(N),p++}if(["primary","secondary","tertiary","residential","unclassified"].includes(y.highway)){let z=0;for(let k=1;k<L.length;k++)z+=Math.hypot(L[k].x-L[k-1].x,L[k].z-L[k-1].z);z>=45&&h.push(L)}}else if(_.type==="LineString"&&y.waterway){const b=y.waterway==="river",L=b?11:4.2,D=b?.55:.42,N=_.coordinates.map(([k,j])=>He(k,j)),z=Vl(N,L,D,t);z&&(u.push(z),m++)}else if(_.type==="Polygon"&&y.natural==="water"){const b=_.coordinates[0];if(b&&b.length>=4){const L=b.slice(0,-1).map(([k,j])=>He(k,j)),D=ko(L),N=t.getSurfaceHeight(D.centerX,D.centerZ)+.22,z=Wl(L,N);z&&(u.push(z),m++)}}else if(_.type==="Polygon"&&y.leisure==="park"){const b=_.coordinates[0];if(b&&b.length>=4){const L=b.slice(0,-1).map(([z,k])=>He(z,k)),D=ko(L),N=_x(L,D,.08,t);N&&d.push(N)}}}}for(const[A,y]of r.entries()){const _=cs(y,!1);if(!_)continue;const b=new V({map:Vg(A),vertexColors:!0,roughness:.85,metalness:.04,side:Ce}),L=new E(_,b);L.castShadow=!0,L.receiveShadow=!0,i.add(L)}const M=new fe;for(const[A,y]of a.entries()){const _=cs(y,!1);if(!_)continue;const b=new V({map:wi(A),vertexColors:!0,roughness:.78,metalness:.05,side:Ce}),L=new E(_,b);L.castShadow=!0,L.receiveShadow=!0,M.add(L)}i.add(M);const v=new fe;if(v.visible=!1,c.length>0){const A=cs(c,!1);if(A){const y=new V({color:16777215,roughness:.82,metalness:.04,side:Ce}),_=new E(A,y);_.position.y=.03,_.castShadow=!0,_.receiveShadow=!0,v.add(_),i.add(v),fx().then(b=>{b&&(y.map=b,y.needsUpdate=!0,v.visible=!0)})}}for(const[A,y]of l.entries()){const _=cs(y,!1);if(!_)continue;const b=new V({color:A,roughness:.92,side:Ce,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),L=new E(_,b);L.receiveShadow=!0,L.renderOrder=3,i.add(L)}if(u.length>0){const A=cs(u,!1);if(A){const y=new V({color:165063,roughness:.2,metalness:.35,side:Ce,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),_=new E(A,y);_.receiveShadow=!0,_.renderOrder=2,i.add(_)}}if(d.length>0){const A=cs(d,!1);if(A){const y=new V({color:1409085,roughness:.95,side:Ce,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),_=new E(A,y);_.receiveShadow=!0,_.renderOrder=1,i.add(_)}}return i.add(f),i.add(g),{sourceName:s,buildingCount:x,roadCount:p,waterCount:m,landmarkCount:w,roadPaths:h,landmarkGroup:f,toggleOrtofotoRoofs:()=>v.children.length===0?!1:(v.visible=!v.visible,v.visible)}}function Gl(i,t){if(!i||typeof i!="string")return new pe(t);const e=i.trim().toLowerCase(),n=mx[e]||e;try{return new pe(n)}catch{return new pe(t)}}function jr(i,t){const e=i.attributes.position.count,n=new Float32Array(e*3);for(let s=0;s<e;s++)n[s*3]=t.r,n[s*3+1]=t.g,n[s*3+2]=t.b;i.setAttribute("color",new Ze(n,3))}function xx(i){const t=i.attributes.position,e=new Float32Array(t.count*2);for(let n=0;n<t.count;n++){const{u:s,v:o}=Yh(t.getX(n),t.getZ(n));e[n*2]=s,e[n*2+1]=o}i.setAttribute("uv",new Ze(e,2))}function _x(i,t,e,n){if(i.length<3)return null;const s=new Gn;i.forEach((f,g)=>{g===0?s.moveTo(f.x,-f.z):s.lineTo(f.x,-f.z)}),s.closePath();const o=new Gi(s);o.rotateX(-Math.PI/2);const a=o.toNonIndexed().attributes.position;let c=[];for(let f=0;f<a.count;f+=3)c.push([{x:a.getX(f),z:a.getZ(f)},{x:a.getX(f+1),z:a.getZ(f+1)},{x:a.getX(f+2),z:a.getZ(f+2)}]);const l=256;for(let f=0;f<7;f++){const g=[];let x=!1;for(const[p,m,w]of c){const M=(m.x-p.x)**2+(m.z-p.z)**2,v=(w.x-m.x)**2+(w.z-m.z)**2,P=(p.x-w.x)**2+(p.z-w.z)**2;if(Math.max(M,v,P)<=l){g.push([p,m,w]);continue}if(x=!0,M>=v&&M>=P){const R={x:(p.x+m.x)*.5,z:(p.z+m.z)*.5};g.push([p,R,w],[R,m,w])}else if(v>=M&&v>=P){const R={x:(m.x+w.x)*.5,z:(m.z+w.z)*.5};g.push([p,m,R],[p,R,w])}else{const R={x:(w.x+p.x)*.5,z:(w.z+p.z)*.5};g.push([p,m,R],[R,m,w])}}if(c=g,!x)break}const h=new Float32Array(c.length*9),u=new Float32Array(c.length*6);for(let f=0;f<c.length;f++){const[g,x,p]=c[f],m=n.getSurfaceHeight(g.x,g.z)+e,w=n.getSurfaceHeight(x.x,x.z)+e,M=n.getSurfaceHeight(p.x,p.z)+e,v=f*9;h[v]=g.x,h[v+1]=m,h[v+2]=g.z,h[v+3]=x.x,h[v+4]=w,h[v+5]=x.z,h[v+6]=p.x,h[v+7]=M,h[v+8]=p.z}const d=new Le;return d.setAttribute("position",new Ze(h,3)),d.setAttribute("uv",new Ze(u,2)),d.computeVertexNormals(),d}function vx(i,t,e,n){const s=[];for(let o=0;o<i.length;o++){const r=i[o],a=i[(o+1)%i.length],c=r.x*t+r.z*e,l=a.x*t+a.z*e,h=c>=n,u=l>=n;if(h&&u)s.push(a);else if(h&&!u){const d=(n-c)/(l-c||1e-9);s.push({x:r.x+d*(a.x-r.x),z:r.z+d*(a.z-r.z)})}else if(!h&&u){const d=(n-c)/(l-c||1e-9);s.push({x:r.x+d*(a.x-r.x),z:r.z+d*(a.z-r.z)}),s.push(a)}}return s}function Mx(i,t){const e=[];for(let n=0;n<i.length;n++){const s=i[n],o=i[(n+1)%i.length],r=s.z>=t,a=o.z>=t;if(r&&a)e.push(o);else if(r&&!a){const c=(t-s.z)/(o.z-s.z);e.push({x:s.x+c*(o.x-s.x),z:t})}else if(!r&&a){const c=(t-s.z)/(o.z-s.z);e.push({x:s.x+c*(o.x-s.x),z:t}),e.push(o)}}return e}function wx(i){let t=0;for(let e=0;e<i.length;e++){const n=i[e],s=i[(e+1)%i.length];t+=n.x*s.z-s.x*n.z}return Math.abs(t)*.5}function yx(i,t,e){if(i.height){const n=parseFloat(String(i.height).replace(",","."));if(!Number.isNaN(n)&&n>1)return n}if(i["building:levels"]){const n=parseFloat(i["building:levels"]);if(!Number.isNaN(n)&&n>0)return n*3.2}switch(t){case"apartments":return 12.8;case"industrial":return e>900?8.2:6.8;case"garage":return 2.8;case"historic":return 8.8;case"commercial":return 7.2;default:return e>160?6.6:5.4}}function Sx(i,t,e){switch(i.building){case"apartments":return"apartments";case"industrial":case"warehouse":return"industrial";case"garage":case"garages":case"shed":return"garage";case"commercial":case"retail":return"commercial";case"school":case"public":case"civic":return"historic"}return t<55?"garage":t>450&&e>340?"industrial":e<320&&t>=80?"historic":"house"}function Ex(i,t=.5){const e=n=>n[Math.floor(t*n.length)%n.length];switch(i){case"historic":return e([16177292,15984072,14870768,16108455,16377759]);case"apartments":return e([14410732,15067115,16639626,13761253]);case"industrial":return e([9741240,7893356,11051678]);case"garage":return e([14078929,13358561,15197668]);case"commercial":return e([16708551,16639626,14742270]);default:return e([16116694,16710119,16638664,14871785,15394025,15979957])}}function bx(i,t){const e=(i["roof:shape"]||"").toLowerCase();if(e==="flat")return"flat";if(e==="gabled"||e==="half-hipped")return"gabled";if(e==="hipped"||e==="pyramidal")return"hipped";switch(t){case"apartments":case"industrial":case"garage":return"flat";case"historic":case"commercial":return"hipped";default:return"gabled"}}function Qr(i,t,e){if(i.length<3)return null;const n=[],s=[],o=[];let r=0;for(let c=0;c<i.length;c++){const l=i[c],h=i[(c+1)%i.length],u=Math.hypot(h.x-l.x,h.z-l.z);if(u<.05)continue;const d=n.length/3;n.push(l.x,t,l.z,h.x,t,h.z,h.x,t+e,h.z,l.x,t+e,l.z),s.push(0,0,u,0,u,e,0,e),o.push(d,d+1,d+2),o.push(d,d+2,d+3),r+=4}if(r===0)return null;const a=new Le;return a.setAttribute("position",new he(n,3)),a.setAttribute("uv",new he(s,2)),a.setIndex(o),a.computeVertexNormals(),a}function Tx(i,t,e,n){if(i.length<3)return null;const s=e+n,o=t.centerX,r=t.centerZ,a=t.width>=t.depth,c=a?{x:t.minX+.3,z:r}:{x:o,z:t.minZ+.3},l=a?{x:t.maxX-.3,z:r}:{x:o,z:t.maxZ-.3},h=g=>{const x=(g.x-c.x)**2+(g.z-c.z)**2,p=(g.x-l.x)**2+(g.z-l.z)**2;return x<=p?c:l},u=[],d=[];for(let g=0;g<i.length;g++){const x=i[g],p=i[(g+1)%i.length],m=h(x),w=h(p),M=Math.hypot(p.x-x.x,p.z-x.z);m===w?(u.push(x.x,e,x.z,p.x,e,p.z,m.x,s,m.z),d.push(0,0,M,0,M*.5,n*1.4)):(u.push(x.x,e,x.z,p.x,e,p.z,w.x,s,w.z,x.x,e,x.z,w.x,s,w.z,m.x,s,m.z),d.push(0,0,M,0,M,n*1.4,0,0,M,n*1.4,0,n*1.4))}const f=new Le;return f.setAttribute("position",new he(u,3)),f.setAttribute("uv",new he(d,2)),f.computeVertexNormals(),f}function Ax(i,t,e,n){if(i.length<3)return null;const s=e+n,o=t.centerX,r=t.centerZ,a=t.width>=t.depth,c=a?t.width/Math.max(1,t.depth):t.depth/Math.max(1,t.width),l=[],h=[];if(c>1.35){const d=(a?t.width-t.depth*.65:t.depth-t.width*.65)*.35,f=a?{x:o-d,z:r}:{x:o,z:r-d},g=a?{x:o+d,z:r}:{x:o,z:r+d},x=p=>{const m=(p.x-f.x)**2+(p.z-f.z)**2,w=(p.x-g.x)**2+(p.z-g.z)**2;return m<=w?f:g};for(let p=0;p<i.length;p++){const m=i[p],w=i[(p+1)%i.length],M=x(m),v=x(w),P=Math.hypot(w.x-m.x,w.z-m.z);M===v?(l.push(m.x,e,m.z,w.x,e,w.z,M.x,s,M.z),h.push(0,0,P,0,P*.5,n*1.4)):(l.push(m.x,e,m.z,w.x,e,w.z,v.x,s,v.z,m.x,e,m.z,v.x,s,v.z,M.x,s,M.z),h.push(0,0,P,0,P,n*1.4,0,0,P,n*1.4,0,n*1.4))}}else for(let d=0;d<i.length;d++){const f=i[d],g=i[(d+1)%i.length],x=Math.hypot(g.x-f.x,g.z-f.z);l.push(f.x,e,f.z,g.x,e,g.z,o,s,r),h.push(0,0,x,0,x*.5,n*1.4)}const u=new Le;return u.setAttribute("position",new he(l,3)),u.setAttribute("uv",new he(h,2)),u.computeVertexNormals(),u}function Cx(i,t=8){if(i.length<2)return i;const e=[i[0]];for(let n=1;n<i.length;n++){const s=i[n-1],o=i[n],r=o.x-s.x,a=o.z-s.z,c=Math.hypot(r,a);if(c>t){const l=Math.ceil(c/t);for(let h=1;h<l;h++){const u=h/l;e.push({x:s.x+r*u,z:s.z+a*u})}}e.push(o)}return e}function Vl(i,t,e,n){if(i.length<2)return null;const s=Cx(i,8),o=t/2,r=[],a=[],c=[],l=(x,p)=>{const m=p.x-x.x,w=p.z-x.z,M=Math.hypot(m,w)||1;return{tx:m/M,tz:w/M,nx:-w/M,nz:m/M}};let h=0;for(let x=0;x<s.length;x++){const p=s[x];x>0&&(h+=Math.hypot(p.x-s[x-1].x,p.z-s[x-1].z));let m,w,M=1;if(x===0){const L=l(p,s[1]);m=L.nx,w=L.nz}else if(x===s.length-1){const L=l(s[x-1],p);m=L.nx,w=L.nz}else{const L=l(s[x-1],p),D=l(p,s[x+1]);let N=L.nx+D.nx,z=L.nz+D.nz;const k=Math.hypot(N,z);if(k<1e-4)m=L.nx,w=L.nz;else{N/=k,z/=k;const j=Math.max(.55,N*L.nx+z*L.nz);m=N,w=z,M=1/j}}const v=o*M,P=p.x+m*v,C=p.z+w*v,R=p.x-m*v,A=p.z-w*v,y=n.getSurfaceHeight(p.x,p.z),_=Math.max(n.getSurfaceHeight(P,C),y)+e,b=Math.max(n.getSurfaceHeight(R,A),y)+e;if(r.push(P,_,C,R,b,A),a.push(0,h,1,h),x<s.length-1){const L=x*2;c.push(L,L+1,L+2),c.push(L+1,L+3,L+2)}}const u=(x,p,m)=>{const w=r.length/3,M=n.getSurfaceHeight(x.x,x.z)+e;r.push(x.x,M,x.z),a.push(.5,0);const v=Math.atan2(m,p),P=8;for(let C=0;C<=P;C++){const R=v-Math.PI/2+C/P*Math.PI,A=x.x+Math.cos(R)*o,y=x.z+Math.sin(R)*o,_=Math.max(n.getSurfaceHeight(A,y),n.getSurfaceHeight(x.x,x.z))+e;r.push(A,_,y),a.push(C/P,0),C>0&&c.push(w,w+C,w+C+1)}},d=l(s[0],s[1]);u(s[0],-d.tx,-d.tz);const f=l(s[s.length-2],s[s.length-1]);u(s[s.length-1],f.tx,f.tz);const g=new Le;return g.setAttribute("position",new he(r,3)),g.setAttribute("uv",new he(a,2)),g.setIndex(c),g.computeVertexNormals(),g}function Wl(i,t){if(i.length<3)return null;const e=new Gn;i.forEach((s,o)=>{o===0?e.moveTo(s.x,-s.z):e.lineTo(s.x,-s.z)}),e.closePath();const n=new Gi(e);return n.rotateX(-Math.PI/2),n.translate(0,t,0),n}function Rx(i,t,e=null){const n=new fe,s=new V({color:1793568,roughness:.9}),o=new V({color:3046706,roughness:.85}),r=new V({color:14668723,roughness:.95,side:Ce,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),a=new V({color:13358561,roughness:.75}),c=new V({color:959977,roughness:.15,metalness:.3}),l=new V({color:6045747,roughness:.9}),h=new V({color:2255658,roughness:.88}),u=[],d=[],f=(O,Q,tt,at,st=0,bt=.9)=>{const Qt=t.getSurfaceHeight(O,Q);u.push({x:O,y:Qt,z:Q,w:tt,h:bt,d:at,rotY:st})},g=(O,Q,tt,at,st=0)=>{const bt=Math.cos(-st),Qt=Math.sin(-st),ue=-Qt,Jt=bt,Zt=tt*.5,$t=at*.5,dt=Math.max(1,Math.ceil(tt/8)),J=[],_t=[];for(let Xt=0;Xt<=dt;Xt++){const se=-Zt+tt*Xt/dt,Yt=O+bt*se,te=Q+Qt*se,re=Yt+ue*$t,T=te+Jt*$t,G=Yt-ue*$t,$=te-Jt*$t,K=t.getSurfaceHeight(Yt,te),X=Math.max(t.getSurfaceHeight(re,T),K)+.19,At=Math.max(t.getSurfaceHeight(G,$),K)+.19;if(J.push(re,X,T,G,At,$),Xt<dt){const Dt=Xt*2;_t.push(Dt,Dt+1,Dt+2),_t.push(Dt+1,Dt+3,Dt+2)}}const Nt=new Le;Nt.setAttribute("position",new he(J,3)),Nt.setIndex(_t),Nt.computeVertexNormals();const Gt=new E(Nt,r);Gt.receiveShadow=!0,Gt.renderOrder=4,n.add(Gt)},x=new V({color:1409085,roughness:.95,side:Ce,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),p=new kn(90,56,14,10);p.rotateX(-Math.PI/2);const m=p.attributes.position,w={x:125.87,z:85.97},M=-.2888,v=Math.cos(M),P=Math.sin(M);for(let O=0;O<m.count;O++){const Q=m.getX(O),tt=m.getZ(O)+24,at=w.x+Q*v+tt*P,st=w.z-Q*P+tt*v;m.setXYZ(O,at,t.getSurfaceHeight(at,st)+.08,st)}p.computeVertexNormals();const C=new E(p,x);C.receiveShadow=!0,C.renderOrder=1,n.add(C);const R=(O,Q={},tt=1.5,at=1.6,st=4.6)=>{const bt=O.reduce((Zt,$t)=>Zt+$t.x,0)/O.length,Qt=O.reduce((Zt,$t)=>Zt+$t.z,0)/O.length,ue=Zt=>{const $t=bt-Zt.x,dt=Qt-Zt.z,J=Math.hypot($t,dt)||1;return{x:Zt.x+$t/J*tt,z:Zt.z+dt/J*tt}},Jt=O.map(ue);for(let Zt=0;Zt<Jt.length;Zt++){const $t=Jt[Zt],dt=Jt[(Zt+1)%Jt.length],J=dt.x-$t.x,_t=dt.z-$t.z,Nt=Math.hypot(J,_t),Gt=-Math.atan2(_t,J),Xt=Q[Zt];if(Xt){const se=J/(Nt||1),Yt=_t/(Nt||1),te=1.75,re=Math.max(te+.5,Math.min(Nt-te-.5,(Xt.x-$t.x)*se+(Xt.z-$t.z)*Yt)),T=re-te,G=$t.x+se*(T*.5),$=$t.z+Yt*(T*.5);f(G,$,T+at*.25,at,Gt,st);const K=Nt-(re+te),X=dt.x-se*(K*.5),At=dt.z-Yt*(K*.5);f(X,At,K+at*.25,at,Gt,st)}else{const se=($t.x+dt.x)*.5,Yt=($t.z+dt.z)*.5;f(se,Yt,Nt+at*.6,at,Gt,st)}}};R([{x:36.92,z:119.4},{x:73.69,z:129.62},{x:64.09,z:163.91},{x:27.36,z:153.54}],{1:{x:68.46,z:148.43},3:{x:31.69,z:138.21}}),R([{x:153.56,z:152.95},{x:180.4,z:160.6},{x:171.34,z:195.14},{x:144.74,z:187.66}],{1:{x:175.4,z:179.64},3:{x:148.75,z:171.91}});const A=He(15.8919804,49.0930655),y=t.getSurfaceHeight(A.x,A.z),_=new E(new Wt(5.3,5.6,.75,28),a);_.position.set(A.x,y+.375,A.z),_.castShadow=!0,_.receiveShadow=!0,n.add(_);const b=new E(new Wt(4.7,4.7,.78,28),c);b.position.set(A.x,y+.39,A.z),n.add(b);const L=new E(new Wt(.45,.6,1.8,12),a);if(L.position.set(A.x,y+.9,A.z),L.castShadow=!0,n.add(L),e){const O=[];for(let Q=0;Q<12;Q++){const tt=Q/12*Math.PI*2;O.push({x:A.x+Math.cos(tt)*5.6,z:A.z+Math.sin(tt)*5.6})}e.addBuilding({minX:A.x-5.6,maxX:A.x+5.6,minZ:A.z-5.6,maxZ:A.z+5.6,points:O})}const D=.27,N=Math.cos(D),z=Math.sin(D),k=(O,Q,tt,at)=>({x:O+tt*N-at*z,z:Q+tt*z+at*N}),j=8.45,W=(O,Q,tt,at,st,bt,Qt=.4)=>{const ue=Math.hypot(st-tt,bt-at),Jt=Math.max(1,Math.ceil(ue/1.2));for(let Zt=0;Zt<Jt;Zt++){const $t=(Zt+.5)/Jt,dt=tt+(st-tt)*$t,J=at+(bt-at)*$t,_t=k(O,Q,dt,J);if(Math.hypot(_t.x-A.x,_t.z-A.z)<j)continue;const Nt=Math.atan2(bt-at,st-tt);f(_t.x,_t.z,ue/Jt+.08,Qt,-D-Nt,.54)}},xt=(O,Q,tt,at,st,bt,Qt=.42,ue=!0)=>{const Zt=Math.abs(st-at)*tt/bt+.08;for(let $t=0;$t<bt;$t++){const dt=at+(st-at)*($t+.5)/bt,J=O+Math.cos(dt)*tt,_t=Q+Math.sin(dt)*tt;ue&&Math.hypot(J-A.x,_t-A.z)<j||f(J,_t,Zt,Qt,Math.PI/2-dt,.54)}},yt=.28,St=[{cx:100.5,cz:144.2,w:15,d:17,arcStart:D+Math.PI+yt,arcEnd:D+Math.PI*1.5-yt},{cx:122.2,cz:150.4,w:15,d:17,arcStart:D+Math.PI*1.5+yt,arcEnd:D+Math.PI*2-yt},{cx:115.6,cz:173.8,w:15,d:17,arcStart:D+yt,arcEnd:D+Math.PI*.5-yt},{cx:93.8,cz:167.4,w:15,d:17,arcStart:D+Math.PI*.5+yt,arcEnd:D+Math.PI-yt}];for(const O of St)xt(A.x,A.z,8.6,O.arcStart,O.arcEnd,10,.44,!1);for(const O of St){const Q=O.w*.5,tt=O.d*.5;W(O.cx,O.cz,-Q,-tt,Q,-tt,.44),W(O.cx,O.cz,-Q,tt,Q,tt,.44),W(O.cx,O.cz,-Q,-tt,-Q,tt,.44),W(O.cx,O.cz,Q,-tt,Q,tt,.44);const at=Q*.68,st=tt*.68;W(O.cx,O.cz,-at,-st,-1.3,-st,.36),W(O.cx,O.cz,1.3,-st,at,-st,.36),W(O.cx,O.cz,-at,st,-1.3,st,.36),W(O.cx,O.cz,1.3,st,at,st,.36),W(O.cx,O.cz,-at,-st,-at,-1.4,.36),W(O.cx,O.cz,-at,1.4,-at,st,.36),W(O.cx,O.cz,at,-st,at,-1.4,.36),W(O.cx,O.cz,at,1.4,at,st,.36);const bt=k(O.cx,O.cz,0,0);xt(bt.x,bt.z,2.2,0,Math.PI*2,14,.36,!0),xt(bt.x,bt.z,.85,0,Math.PI*2,8,.34,!0);for(const[Qt,ue]of[[-Q*.42,-tt*.42],[Q*.42,-tt*.42],[-Q*.42,tt*.42],[Q*.42,tt*.42]]){const Jt=k(O.cx,O.cz,Qt,ue);xt(Jt.x,Jt.z,1.55,0,Math.PI*1.55,8,.34,!0)}W(O.cx,O.cz,-Q*.88,0,-2.3,0,.36),W(O.cx,O.cz,2.3,0,Q*.88,0,.36),W(O.cx,O.cz,0,-tt*.88,0,-2.3,.36),W(O.cx,O.cz,0,2.3,0,tt*.88,.36)}const Pt=new Ve(.68,10,8),ie=[[85.2,132.5],[83.6,138.8],[82,145.2],[80.4,151.5],[79.2,157.5],[77.6,163.8],[76,170.2],[88.8,133.5],[87.2,139.8],[85.6,146.2],[82.8,158.5],[81.2,164.8],[79.6,171.2],[136.5,146.5],[134.9,152.8],[133.3,159.2],[131.8,169.5],[130.2,175.8],[128.6,182.2],[140.2,147.5],[138.6,153.8],[137,160.2],[135.4,170.5],[133.8,176.8],[132.2,183.2]],ot=new Pi(Pt,o,ie.length);ot.castShadow=!0,ot.receiveShadow=!0;const ct=new Be;ie.forEach(([O,Q],tt)=>{const at=t.getSurfaceHeight(O,Q);ct.position.set(O,at+.36,Q),ct.scale.set(1,.62,1),ct.updateMatrix(),ot.setMatrixAt(tt,ct.matrix)}),ot.instanceMatrix.needsUpdate=!0,n.add(ot);const ut=He(15.8890079,49.0917934);t.getSurfaceHeight(ut.x,ut.z);const gt=new gc(6.4,13.5,48,2);gt.rotateX(-Math.PI/2);const rt=gt.attributes.position;for(let O=0;O<rt.count;O++){const Q=ut.x+rt.getX(O),tt=ut.z+rt.getZ(O);rt.setY(O,t.getSurfaceHeight(Q,tt)+.2)}gt.computeVertexNormals();const ht=new E(gt,r);ht.position.set(ut.x,0,ut.z),ht.receiveShadow=!0,ht.renderOrder=4,n.add(ht);const wt=6.5,It=24,B=2*Math.PI*wt/It+.25;for(let O=0;O<It;O++){const Q=O/It*Math.PI*2,tt=ut.x+Math.cos(Q)*wt,at=ut.z+Math.sin(Q)*wt;f(tt,at,B,1.2,Math.PI/2-Q,1.35)}const q=[{angle:-2.731,len:167},{angle:-2.133,len:123},{angle:-1.39,len:142},{angle:-.49,len:135},{angle:2.684,len:109}];for(const O of q){const Q=Math.cos(O.angle),tt=Math.sin(O.angle),at=13,st=(at+O.len)/2,bt=O.len-at,Qt=ut.x+Q*st,ue=ut.z+tt*st;g(Qt,ue,bt,3.4,-O.angle);const Jt=-tt,Zt=Q;for(const $t of[-1,1])for(let dt=at+8;dt<O.len-13;dt+=11){const J=ut.x+Q*dt+Jt*$t*4.5,_t=ut.z+tt*dt+Zt*$t*4.5;d.push({x:J,y:t.getSurfaceHeight(J,_t),z:_t,scale:.85+Math.abs(Math.sin(dt+O.angle))*.45})}}const U=[[-4.3,186.9],[-6.2,208.1],[-5.3,217.4],[6.2,240.2],[12.6,253.7],[18.3,280.2],[21.7,301.9],[22.9,323.7],[20,335.3],[16.9,343],[7.2,358.9],[-.5,370],[-11.4,379.8],[-31.5,396.1],[-47.1,407.8],[-63.9,418.3],[-79.4,427.9],[-92.2,434.2],[-113.4,443.7],[-122.1,445.3],[-135.4,442.4],[-160.1,436.5],[-163.9,432],[-181,400.8],[-206.4,349.3],[-261.7,234.7],[-174.5,197.1],[-130.4,178.1],[-83.3,161.7],[-4.3,186.9]];for(let O=0;O<U.length-1;O++){const[Q,tt]=U[O],[at,st]=U[O+1],bt=at-Q,Qt=st-tt,ue=Math.hypot(bt,Qt),Jt=Math.max(1,Math.floor(ue/14));for(let Zt=0;Zt<Jt;Zt++){const $t=(Zt+.5)/Jt,dt=Q+bt*$t,J=tt+Qt*$t,_t=ut.x-dt,Nt=ut.z-J,Gt=Math.hypot(_t,Nt)||1,Xt=dt+_t/Gt*3.6,se=J+Nt/Gt*3.6;d.push({x:Xt,y:t.getSurfaceHeight(Xt,se),z:se,scale:.9+Math.abs(Math.sin(Xt*.1+se*.1))*.35})}}if(u.length>0){const O=new F(1,1,1),Q=new Pi(O,s,u.length);Q.castShadow=!0,Q.receiveShadow=!0;const tt=new Be;if(u.forEach((at,st)=>{tt.position.set(at.x,at.y+at.h/2,at.z),tt.rotation.set(0,at.rotY,0),tt.scale.set(at.w,at.h,at.d),tt.updateMatrix(),Q.setMatrixAt(st,tt.matrix)}),Q.instanceMatrix.needsUpdate=!0,n.add(Q),e)for(const at of u){const st=at.w*.5,bt=at.d*.5,Qt=Math.cos(at.rotY),ue=Math.sin(at.rotY),Jt=[[-st,-bt],[st,-bt],[st,bt],[-st,bt]].map(([dt,J])=>({x:at.x+dt*Qt+J*ue,z:at.z-dt*ue+J*Qt})),Zt=Jt.map(dt=>dt.x),$t=Jt.map(dt=>dt.z);e.addBuilding({minX:Math.min(...Zt),maxX:Math.max(...Zt),minZ:Math.min(...$t),maxZ:Math.max(...$t),points:Jt})}}if(d.length>0){const O=new Wt(.22,.32,3,7),Q=new Fi(2.3,1),tt=new Pi(O,l,d.length),at=new Pi(Q,h,d.length);tt.castShadow=!0,at.castShadow=!0,at.receiveShadow=!0;const st=new Be;if(d.forEach((bt,Qt)=>{st.position.set(bt.x,bt.y+1.5*bt.scale,bt.z),st.rotation.set(0,Qt*.7,0),st.scale.setScalar(bt.scale),st.updateMatrix(),tt.setMatrixAt(Qt,st.matrix),st.position.set(bt.x,bt.y+4*bt.scale,bt.z),st.scale.set(bt.scale,bt.scale*1.15,bt.scale),st.updateMatrix(),at.setMatrixAt(Qt,st.matrix)}),tt.instanceMatrix.needsUpdate=!0,at.instanceMatrix.needsUpdate=!0,n.add(tt),n.add(at),e)for(const bt of d){const Qt=.35*bt.scale;e.addBuilding({minX:bt.x-Qt,maxX:bt.x+Qt,minZ:bt.z-Qt,maxZ:bt.z+Qt})}}const vt=new V({color:12366755,roughness:.9}),nt=new V({color:7893356,roughness:.85}),Et=[[{x:-271.3,z:233.4},{x:-166.3,z:442},{x:-151.2,z:472.1},{x:-135.7,z:479.2},{x:-1.6,z:389.8},{x:33.3,z:365.4},{x:39,z:365.7},{x:44.6,z:372.9},{x:133.86,z:303.74}],[{x:136.51,z:301.62},{x:180.1,z:265.8},{x:184.9,z:240.3},{x:187.2,z:236.2}],[{x:190.9,z:226.6},{x:190.6,z:217},{x:185.3,z:210.3},{x:189.5,z:158.3}],[{x:189.6,z:153},{x:189.7,z:128.4},{x:189.6,z:121.1},{x:187.9,z:98.7},{x:185.1,z:81.1},{x:181.3,z:64.1},{x:179,z:54.9},{x:176.5,z:50.3},{x:174.9,z:49.1},{x:147.8,z:36},{x:145.2,z:33.2},{x:139.04,z:57.43}],[{x:130.42,z:54.87},{x:138.5,z:31.2},{x:131.5,z:31.8},{x:125.6,z:32},{x:103.8,z:34.7},{x:94.6,z:25},{x:91,z:27.5},{x:87.8,z:29.5},{x:55.5,z:48},{x:49.5,z:51.5},{x:64.5,z:62.5}]],mt=[],Lt=4,Ct=.7;for(const O of Et)for(let Q=0;Q<O.length-1;Q++){const tt=O[Q],at=O[Q+1],st=at.x-tt.x,bt=at.z-tt.z,Qt=Math.hypot(st,bt),ue=Math.max(1,Math.ceil(Qt/12)),Jt=-Math.atan2(bt,st);for(let Zt=0;Zt<ue;Zt++){const $t=Zt/ue,dt=(Zt+1)/ue,J=tt.x+st*$t,_t=tt.z+bt*$t,Nt=tt.x+st*dt,Gt=tt.z+bt*dt,Xt=(J+Nt)*.5,se=(_t+Gt)*.5,Yt=Math.hypot(Nt-J,Gt-_t)+.15,te=t.getSurfaceHeight(Xt,se);if(mt.push({x:Xt,y:te,z:se,len:Yt,rotY:Jt}),e){const re=Ct*.5,T=-Math.sin(-Jt)*re,G=Math.cos(-Jt)*re,$=[{x:J+T,z:_t+G},{x:Nt+T,z:Gt+G},{x:Nt-T,z:Gt-G},{x:J-T,z:_t-G}];e.addBuilding({minX:Math.min(J,Nt)-re,maxX:Math.max(J,Nt)+re,minZ:Math.min(_t,Gt)-re,maxZ:Math.max(_t,Gt)+re,points:$})}}}if(mt.length>0){const O=new F(1,1,1),Q=new Pi(O,vt,mt.length),tt=new Pi(O,nt,mt.length);Q.castShadow=!0,Q.receiveShadow=!0,tt.castShadow=!0,tt.receiveShadow=!0;const at=new Be;mt.forEach((st,bt)=>{at.position.set(st.x,st.y+Lt*.5-.1,st.z),at.rotation.set(0,st.rotY,0),at.scale.set(st.len,Lt,Ct),at.updateMatrix(),Q.setMatrixAt(bt,at.matrix),at.position.set(st.x,st.y+Lt-.04,st.z),at.scale.set(st.len+.04,.18,Ct+.16),at.updateMatrix(),tt.setMatrixAt(bt,at.matrix)}),Q.instanceMatrix.needsUpdate=!0,tt.instanceMatrix.needsUpdate=!0,n.add(Q),n.add(tt)}const I=new V({color:8145453,roughness:.85}),S=new V({color:4860952,roughness:.9}),Y=new V({color:16317180,roughness:.72}),et=new V({color:14870768,roughness:.65}),pt=new V({color:1976635,roughness:.5,metalness:.65}),it=({start:O,end:Q,width:tt=3.2,archH:at=1.4,plankCount:st=30,postStep:bt=3,deckMat:Qt,railMat:ue})=>{const Jt=Q.x-O.x,Zt=Q.z-O.z,$t=Math.hypot(Jt,Zt),dt=Math.atan2(Zt,Jt),J=(t.getSurfaceHeight(O.x,O.z)+t.getSurfaceHeight(Q.x,Q.z))*.5+.14,_t=-Math.sin(dt),Nt=Math.cos(dt),Gt=new fe;for(let Xt=0;Xt<st;Xt++){const se=(Xt+.5)/st,Yt=Math.sin(se*Math.PI)*at,te=Math.atan2(Math.cos(se*Math.PI)*Math.PI*at,$t),re=O.x+Jt*se,T=O.z+Zt*se,G=J+Yt,$=new E(new F($t/st+.03,.12,tt),Qt);if($.position.set(re,G,T),$.rotation.y=-dt,$.rotation.z=te,$.castShadow=!0,$.receiveShadow=!0,Gt.add($),Xt%bt===0||Xt===st-1)for(const K of[-1,1]){const X=new E(new F(.11,1.05,.11),ue);X.position.set(re+_t*K*(tt*.46),G+.52,T+Nt*K*(tt*.46)),X.castShadow=!0,Gt.add(X)}}for(let Xt=0;Xt<st-1;Xt++){const se=(Xt+.5)/st,Yt=(Xt+1.5)/st,te=J+Math.sin(se*Math.PI)*at+1.02,re=J+Math.sin(Yt*Math.PI)*at+1.02,T=Jt*(Yt-se),G=Zt*(Yt-se),$=re-te,K=Math.hypot(T,G,$);for(const X of[-1,1]){const At=O.x+Jt*((se+Yt)*.5)+_t*X*(tt*.46),Dt=O.z+Zt*((se+Yt)*.5)+Nt*X*(tt*.46),Kt=(te+re)*.5,Bt=new E(new F(K+.04,.09,.1),ue);Bt.position.set(At,Kt,Dt),Bt.rotation.y=-dt,Bt.rotation.z=Math.atan2($,Math.hypot(T,G)),Bt.castShadow=!0,Gt.add(Bt)}}n.add(Gt),t.addBridgeSurface({ax:O.x,az:O.z,bx:Q.x,bz:Q.z,halfWidth:tt*.5,getHeightAtT:Xt=>J+Math.sin(Xt*Math.PI)*at+.06})};it({start:{x:119.5,z:292.1},end:{x:133.2,z:301.2},width:3.2,archH:1.35,plankCount:26,postStep:3,deckMat:I,railMat:S}),it({start:{x:100.8,z:186.5},end:{x:94.2,z:212},width:3.2,archH:1.65,plankCount:36,postStep:4,deckMat:Y,railMat:et}),it({start:{x:-2.7,z:181.6},end:{x:3.7,z:159.7},width:3.2,archH:1.45,plankCount:30,postStep:3,deckMat:I,railMat:S}),it({start:{x:10.68,z:237.6},end:{x:24.24,z:231.12},width:3.2,archH:1.25,plankCount:24,postStep:3,deckMat:I,railMat:S});const zt=[{x:133.86,z:303.74,openDir:-1},{x:136.51,z:301.62,openDir:1}],Rt=-Math.atan2(301.62-303.74,136.51-133.86);for(const O of zt){const Q=t.getSurfaceHeight(O.x,O.z),tt=new E(new F(.95,4.35,.95),vt);tt.position.set(O.x,Q+2.1,O.z),tt.rotation.y=Rt,tt.castShadow=!0,tt.receiveShadow=!0,n.add(tt);const at=new E(new F(1.12,.22,1.12),nt);at.position.set(O.x,Q+4.35,O.z),at.rotation.y=Rt,at.castShadow=!0,n.add(at);const st=new fe;st.position.set(O.x,Q,O.z),st.rotation.y=Rt+O.openDir*1.15;const bt=new E(new F(1.45,2.2,.08),pt);bt.position.set(-O.openDir*.72,1.25,0),bt.castShadow=!0,st.add(bt),n.add(st)}const Ut=new V({color:988970,roughness:.4,metalness:.75}),me=[{x:189.5,z:158.3,openDir:1},{x:189.6,z:153,openDir:-1}],Tt=Math.PI/2;for(const O of me){const Q=t.getSurfaceHeight(O.x,O.z),tt=new E(new F(1.05,4.45,1.05),vt);tt.position.set(O.x,Q+2.15,O.z),tt.castShadow=!0,tt.receiveShadow=!0,n.add(tt);const at=new E(new F(1.22,.24,1.22),nt);at.position.set(O.x,Q+4.45,O.z),at.castShadow=!0,n.add(at);const st=new fe;st.position.set(O.x,Q,O.z),st.rotation.y=Tt+O.openDir*1.3;const bt=2.4,Qt=new E(new F(bt,.1,.08),Ut);Qt.position.set(O.openDir*(bt*.5),3.15,0),st.add(Qt);const ue=new E(new F(bt,.12,.08),Ut);ue.position.set(O.openDir*(bt*.5),.35,0),st.add(ue);for(let Jt=0;Jt<=7;Jt++){const Zt=O.openDir*(.15+Jt/7*(bt-.25)),$t=new E(new Wt(.035,.035,2.95,6),Ut);$t.position.set(Zt,1.75,0),$t.castShadow=!0,st.add($t)}n.add(st)}const qt=189.7,oe=128.4,ce=t.getSurfaceHeight(qt,oe),kt=new fe;kt.position.set(qt,ce,oe),kt.rotation.y=Math.PI/2;const ge=2.6,le=2.5;for(const O of[-.36,.36]){const Q=new E(new F(ge,.1,.06),Ut);Q.position.set(0,le,O),kt.add(Q);const tt=new E(new F(ge,.1,.06),Ut);tt.position.set(0,.2,O),kt.add(tt);for(const at of[-ge*.5,ge*.5]){const st=new E(new F(.09,le,.08),Ut);st.position.set(at,le*.5+.05,O),kt.add(st)}for(let at=1;at<9;at++){const st=-ge*.5+at/9*ge,bt=new E(new Wt(.028,.028,le-.1,6),Ut);bt.position.set(st,le*.5+.1,O),kt.add(bt)}}n.add(kt);const Se=({start:O,end:Q,roadW:tt=7.6,roadColor:at=4148059,archLift:st=.24})=>{const bt=Q.x-O.x,Qt=Q.z-O.z,ue=Math.hypot(bt,Qt),Jt=Math.atan2(Qt,bt),Zt=-Math.sin(Jt),$t=Math.cos(Jt),dt=t.getSurfaceHeight(O.x,O.z)+.26,J=t.getSurfaceHeight(Q.x,Q.z)+.26,_t=jt=>(1-jt)*dt+jt*J+Math.sin(jt*Math.PI)*st,Nt=new V({color:at,roughness:.9,side:Ce,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),Gt=12,Xt=tt*.5,se=Xt+.5,Yt=[],te=[],re=[],T=[];for(let jt=0;jt<=Gt;jt++){const ae=jt/Gt,Vt=O.x+bt*ae,de=O.z+Qt*ae,ve=_t(ae);if(Yt.push(Vt+Zt*Xt,ve,de+$t*Xt),Yt.push(Vt-Zt*Xt,ve,de-$t*Xt),re.push(Vt+Zt*se,ve-.04,de+$t*se),re.push(Vt-Zt*se,ve-.04,de-$t*se),re.push(Vt+Zt*se,ve-.52,de+$t*se),re.push(Vt-Zt*se,ve-.52,de-$t*se),jt<Gt){const we=jt*2;te.push(we,we+1,we+2,we+1,we+3,we+2);const Re=jt*4,xe=(jt+1)*4;T.push(Re,Re+1,xe,Re+1,xe+1,xe),T.push(Re,xe,Re+2,Re+2,xe,xe+2),T.push(Re+1,Re+3,xe+1,Re+3,xe+3,xe+1)}}const G=new Le;G.setAttribute("position",new he(Yt,3)),G.setIndex(te),G.computeVertexNormals();const $=new E(G,Nt);$.receiveShadow=!0,$.renderOrder=5,n.add($);const K=new Le;K.setAttribute("position",new he(re,3)),K.setIndex(T),K.computeVertexNormals();const X=new E(K,vt);X.castShadow=!0,X.receiveShadow=!0,n.add(X);const At=new fe,Dt=Math.atan2(J-dt,ue),Kt=(O.x+Q.x)*.5,Bt=(O.z+Q.z)*.5;At.position.set(Kt,(dt+J)*.5+st*.5,Bt),At.rotation.order="YXZ",At.rotation.y=-Jt,At.rotation.z=Dt;for(const jt of[-1,1]){const ae=jt*(Xt+.25),Vt=new E(new F(ue,.92,.44),vt);Vt.position.set(0,.42,ae),Vt.castShadow=!0,Vt.receiveShadow=!0,At.add(Vt);const de=new E(new F(ue+.1,.14,.56),nt);de.position.set(0,.92,ae),de.castShadow=!0,At.add(de);for(const ve of[-ue*.5+.35,0,ue*.5-.35]){const we=new E(new F(.7,1.15,.68),nt);we.position.set(ve,.5,ae),we.castShadow=!0,At.add(we)}}n.add(At),t.addBridgeSurface({ax:O.x,az:O.z,bx:Q.x,bz:Q.z,halfWidth:Xt+.3,getHeightAtT:_t})};Se({start:{x:196.17,z:214.96},end:{x:193.39,z:244.91},roadW:7.6,roadColor:4148059,archLift:.28}),Se({start:{x:-274.95,z:235.65},end:{x:-285.01,z:215.68},roadW:6.6,roadColor:4674921,archLift:.18}),Se({start:{x:332.69,z:61.54},end:{x:320.4,z:61.54},roadW:7.6,roadColor:4148059,archLift:.22}),Se({start:{x:141.85,z:32.19},end:{x:134.73,z:56.15},roadW:6.4,roadColor:6583435,archLift:.32});const Z=t.getSurfaceHeight(134.73,56.15);for(const O of[{x:131.05,z:55.05,dir:1},{x:138.4,z:57.25,dir:-1}]){const Q=new fe;Q.position.set(O.x,Z,O.z),Q.rotation.y=-.2888+O.dir*1.15;const tt=3.5,at=new E(new F(tt,.12,.09),Ut);at.position.set(O.dir*(tt*.5),3.1,0),Q.add(at);const st=new E(new F(tt,.09,.08),Ut);st.position.set(O.dir*(tt*.5),1.65,0),Q.add(st);const bt=new E(new F(tt,.14,.09),Ut);bt.position.set(O.dir*(tt*.5),.3,0),Q.add(bt);for(let Qt=0;Qt<=10;Qt++){const ue=O.dir*(.15+Qt/10*(tt-.3)),Jt=new E(new Wt(.038,.038,3.05,6),Ut);Jt.position.set(ue,1.72,0),Jt.castShadow=!0,Q.add(Jt)}n.add(Q)}const Ot=new V({color:2386729,roughness:.88}),lt=new V({color:1461798,roughness:.9}),Mt=(O,Q)=>{const tt=Q.x-O.x,at=Q.z-O.z,st=Math.hypot(tt,at),bt=Math.atan2(at,tt),Qt=-Math.sin(bt),ue=Math.cos(bt),Jt=.08,Zt=.92,$t=st*(Zt-Jt),dt=Math.max(4,Math.floor($t/4.6));for(const J of[-1,1]){const _t=Qt*J*3.1,Nt=ue*J*3.1,Gt=6;for(let Xt=0;Xt<Gt;Xt++){const se=Jt+(Zt-Jt)*Xt/Gt,Yt=Jt+(Zt-Jt)*(Xt+1)/Gt,te=(se+Yt)*.5,re=O.x+tt*te+_t,T=O.z+at*te+Nt,G=t.getSurfaceHeight(re,T),$=$t/Gt+.08,K=new E(new F($,3.6,2.2),Ot);K.position.set(re,G+2.2+1.8,T),K.rotation.y=-bt,K.castShadow=!0,K.receiveShadow=!0,n.add(K)}for(let Xt=0;Xt<=dt;Xt++){const se=Jt+(Zt-Jt)*Xt/dt,Yt=O.x+tt*se+_t,te=O.z+at*se+Nt,re=t.getSurfaceHeight(Yt,te),T=new E(new Wt(.18,.24,2.4,7),l);T.position.set(Yt,re+1.2,te),T.castShadow=!0,n.add(T),e&&e.addBuilding({minX:Yt-.3,maxX:Yt+.3,minZ:te-.3,maxZ:te+.3})}}};Mt({x:73.99,z:211.38},{x:57.96,z:276.64}),Mt({x:114.86,z:223.16},{x:98.76,z:287.29});const Ft=[[118.5,232,1.15],[125,234.5,1],[132,236,1.25],[139.5,238.5,.95],[146.5,241,1.1],[152.5,243.5,.9],[116.5,240,1.3],[123.5,242.5,1.05],[130.5,245,1.2],[138,246.5,1.35],[145,248.5,1],[114.5,249,1.1],[121.5,251.5,1.25],[129,253,.95],[136.5,254.5,1.15],[143,255,.9],[112,257.5,1.2],[119.5,259.5,1.05],[127,260.5,1.3],[133.5,262,1],[109.5,266,1.15],[117,267.5,1.25],[124,269,.95],[107,274.5,1.05],[114,275.5,1.2],[105,281.5,.95]];for(const[O,Q,tt]of Ft){const at=t.getSurfaceHeight(O,Q),st=new E(new Wt(.16*tt,.26*tt,2.8*tt,7),l);st.position.set(O,at+1.4*tt,Q),st.castShadow=!0,n.add(st);for(const[bt,Qt,ue]of[[2.8,1.85,3],[4.5,1.45,2.7],[6,1,2.3]]){const Jt=new E(new Wn(Qt*tt,ue*tt,9),lt);Jt.position.set(O,at+bt*tt,Q),Jt.castShadow=!0,Jt.receiveShadow=!0,n.add(Jt)}if(e){const bt=.32*tt;e.addBuilding({minX:O-bt,maxX:O+bt,minZ:Q-bt,maxZ:Q+bt})}}return i.add(n),{hedgeCount:u.length,treeCount:d.length}}const Px="https://graph.mapillary.com/images";async function Ix(i,t){var o;const e="MLY|28507356652272733|53de1ab65ffa71f35c46d742e8bbba63",n=new fe;i.add(n);const s=[];try{const r=`${Px}?access_token=${encodeURIComponent(e)}&fields=id,thumb_1024_url,geometry,compass_angle&bbox=15.855,49.055,15.935,49.135&limit=500`,a=await fetch(r);if(!a.ok)return null;const c=await a.json(),l=(c==null?void 0:c.data)||[];for(const h of l){const u=(o=h==null?void 0:h.geometry)==null?void 0:o.coordinates;if(!u||!h.thumb_1024_url)continue;const{x:d,z:f}=He(u[0],u[1]),g=t.getHeight(d,f);s.push({id:h.id,x:d,y:g,z:f,url:h.thumb_1024_url,angle:h.compass_angle||0})}if(s.length>0){const h=new mc(.85,0),u=new V({color:379747,emissive:379747,emissiveIntensity:.45,roughness:.3}),d=new Pi(h,u,s.length),f=new Be;s.forEach((g,x)=>{f.position.set(g.x,g.y+2.4,g.z),f.rotation.set(0,g.angle*Math.PI/180,0),f.updateMatrix(),d.setMatrixAt(x,f.matrix)}),d.instanceMatrix.needsUpdate=!0,n.add(d)}}catch{}return{count:s.length,get visible(){return n.visible},setVisible(r){n.visible=r},findNearest(r,a,c=250){let l=null,h=1/0;for(const u of s){const d=Math.hypot(u.x-r,u.z-a);d<h&&d<=c&&(h=d,l={...u,dist:d})}return l}}}class Lx{constructor(t=25){this.cellSize=t,this.cells=new Map,this.colliders=[]}clear(){this.cells.clear(),this.colliders=[]}addBuilding(t){const e=this.colliders.length;this.colliders.push(t);const n=Math.floor(t.minX/this.cellSize),s=Math.floor(t.maxX/this.cellSize),o=Math.floor(t.minZ/this.cellSize),r=Math.floor(t.maxZ/this.cellSize);for(let a=n;a<=s;a++)for(let c=o;c<=r;c++){const l=`${a},${c}`;let h=this.cells.get(l);h||(h=[],this.cells.set(l,h)),h.push(e)}}queryCircle(t,e,n){const s=Math.floor((t-n)/this.cellSize),o=Math.floor((t+n)/this.cellSize),r=Math.floor((e-n)/this.cellSize),a=Math.floor((e+n)/this.cellSize),c=new Set,l=[];for(let h=s;h<=o;h++)for(let u=r;u<=a;u++){const d=this.cells.get(`${h},${u}`);if(d)for(const f of d)c.has(f)||(c.add(f),l.push(this.colliders[f]))}return l}getRoofHeightAt(t,e){let n=-1/0;const s=this.queryCircle(t,e,.5);for(const o of s)o.roofY===void 0||o.skipRoofBox||t<o.minX||t>o.maxX||e<o.minZ||e>o.maxZ||(o.points&&o.points.length>=3?$a(t,e,o.points)&&o.roofY>n&&(n=o.roofY):o.roofY>n&&(n=o.roofY));return n}resolveCircle(t,e,n,s=null){let o=t,r=e,a=!1,c=0,l=0;for(let h=0;h<3;h++){let u=!1;const d=this.queryCircle(o,r,n+1.5);for(const f of d)if(!(s!==null&&f.roofY!==void 0&&s>=f.roofY-.6)&&!(o+n<f.minX||o-n>f.maxX||r+n<f.minZ||r-n>f.maxZ))if(f.points&&f.points.length>=3){const g=Dx(o,r,n,f.points);g&&(o+=g.dx,r+=g.dz,a=!0,u=!0,c=g.nx,l=g.nz)}else{const g=Math.max(f.minX,Math.min(o,f.maxX)),x=Math.max(f.minZ,Math.min(r,f.maxZ)),p=o-g,m=r-x,w=p*p+m*m;if(w<n*n){const M=Math.sqrt(w)||1e-4,v=n-M,P=p/M,C=m/M;o+=P*v,r+=C*v,a=!0,u=!0,c=P,l=C}}if(!u)break}return{x:o,z:r,collided:a,normalX:c,normalZ:l}}}function $a(i,t,e){let n=!1;for(let s=0,o=e.length-1;s<e.length;o=s++){const r=e[s].x,a=e[s].z,c=e[o].x,l=e[o].z;a>t!=l>t&&i<(c-r)*(t-a)/(l-a+1e-9)+r&&(n=!n)}return n}function Dx(i,t,e,n){let s=1/0,o=i,r=t,a=0,c=0,l=1,h=0;for(let p=0;p<n.length;p++){const m=n[p],w=n[(p+1)%n.length],M=w.x-m.x,v=w.z-m.z,P=M*M+v*v;if(P<1e-8)continue;const C=Math.max(0,Math.min(1,((i-m.x)*M+(t-m.z)*v)/P)),R=m.x+C*M,A=m.z+C*v,y=i-R,_=t-A,b=y*y+_*_;b<s&&(s=b,o=R,r=A,a=m.x,c=m.z,l=w.x,h=w.z)}const u=$a(i,t,n);if(!u&&s>=e*e)return null;const d=Math.sqrt(s);let f,g;if(d>1e-5)f=(i-o)/d,g=(t-r)/d,u&&(f=-f,g=-g);else{const p=l-a,m=h-c,w=Math.hypot(p,m)||1;f=-m/w,g=p/w,$a(i+f*.05,t+g*.05,n)&&(f=-f,g=-g)}if(u){const p=e+d;return{dx:f*p,dz:g*p,nx:f,nz:g}}const x=e-d;return{dx:f*x,dz:g*x,nx:f,nz:g}}class zx{constructor(t,e,n){this.terrain=e,this.collisionWorld=n,this.position=new H(201.5,0,13),this.velocityY=0,this.onGround=!0,this.yaw=0,this.radius=.45,this.active=!0,this.flying=!1,this.indoorMode=!1,this.flyBoost=1,this.walkPhase=0,this.touchMoveX=0,this.touchMoveY=0,this.landmarkGroup=null,this.cars=null,this.raycaster=new Gh,this.downDir=new H(0,-1,0),this.rayOrigin=new H,this.mesh=this.createCharacterMesh(),t.add(this.mesh),this.snapToTerrain()}setLandmarkGroup(t){this.landmarkGroup=t}setCars(t){this.cars=t}resolveCarCollisions(){if(!this.cars||this.indoorMode)return-1/0;let t=-1/0;for(let e=0;e<this.cars.length;e++){const n=this.cars[e],s=this.position.x-n.position.x,o=this.position.z-n.position.z;if(s*s+o*o>12)continue;const r=Math.cos(n.heading),a=Math.sin(n.heading),c=s*r-o*a,l=s*a+o*r,h=.88+this.radius,u=(n.modelType==="roomster"?2.12:1.78)+this.radius,d=n.position.y+(n.modelType==="roomster"?1.52:1.4);if(Math.abs(c)<h&&Math.abs(l)<u)if(this.position.y>=d-.35)d>t&&(t=d);else{const f=h-Math.abs(c),g=u-Math.abs(l);let x=0,p=0;f<g?x=c>=0?f:-f:p=l>=0?g:-g,this.position.x+=x*r+p*a,this.position.z+=-x*a+p*r}}return t}getCustomLandmarkHeight(t,e,n){if(!this.landmarkGroup||this.indoorMode)return-1/0;this.rayOrigin.set(t,n+1.4,e),this.raycaster.set(this.rayOrigin,this.downDir),this.raycaster.far=80;const s=this.raycaster.intersectObjects(this.landmarkGroup.children,!0);return s.length>0?s[0].point.y:-1/0}createCharacterMesh(){const t=new fe,e=new V({color:16040595,roughness:.62}),n=new V({color:3876378,roughness:.78}),s=new V({color:16317180,roughness:.25}),o=new V({color:1976635,roughness:.25}),r=new V({color:223649,roughness:.58}),a=new V({color:481669,roughness:.65}),c=new V({color:14742270,roughness:.68}),l=new V({color:1976635,roughness:.76}),h=new V({color:1120295,roughness:.55}),u=new V({color:14870768,roughness:.7}),d=[new ft(.01,0),new ft(.19,.02),new ft(.205,.14),new ft(.195,.28),new ft(.225,.46),new ft(.215,.6),new ft(.135,.66),new ft(.08,.68)],f=new di(d,20),g=new E(f,r);g.scale.set(1.08,1,.72),g.position.y=.82,t.add(g);const x=new E(new Wt(.2,.205,.06,20),a);x.scale.set(1.07,1,.73),x.position.y=.84,t.add(x);const p=new E(new Ve(.185,16,12),l);p.scale.set(1.08,.78,.74),p.position.y=.79,t.add(p);const m=new E(new Dn(.105,.028,8,18),c);m.rotation.x=Math.PI/2,m.position.y=1.49,t.add(m);const w=new E(new Wt(.068,.082,.13,14),e);w.position.y=1.54,t.add(w);const M=new fe;M.position.y=1.72;const v=new E(new Ve(.175,22,16),e);v.scale.set(.94,1.06,.98),M.add(v);for(const N of[-1,1]){const z=new E(new Ve(.036,10,8),e);z.scale.set(.55,1,.75),z.position.set(N*.162,-.01,-.01),M.add(z)}const P=new E(new Ve(.182,20,14,0,Math.PI*2,0,Math.PI*.56),n);P.scale.set(.97,1.04,1.01),P.rotation.x=-.22,M.add(P);const C=new E(new Ve(.168,16,12),n);C.scale.set(.94,.85,.72),C.position.set(0,-.03,-.065),M.add(C);for(const N of[-.062,.062]){const z=new E(new Ve(.025,10,8),s);z.scale.set(1,1.15,.6),z.position.set(N,.015,.156),M.add(z);const k=new E(new Ve(.015,8,8),o);k.position.set(N,.015,.166),M.add(k);const j=new E(new F(.045,.012,.015),n);j.position.set(N,.055,.162),M.add(j)}const R=new E(new Wn(.018,.042,8),e);R.rotation.x=Math.PI/2,R.position.set(0,-.015,.175),M.add(R),t.add(M);const A=[new ft(.005,0),new ft(.072,.02),new ft(.07,.14),new ft(.062,.28),new ft(.052,.42),new ft(.038,.44)],y=new di(A,14);y.rotateX(Math.PI);const _=N=>{const z=new fe;z.position.set(N*.235,1.4,0);const k=new E(new Ve(.074,12,10),r);z.add(k);const j=new E(y,r);z.add(j);const W=new E(new Wt(.053,.05,.04,12),a);W.position.y=-.43,z.add(W);const xt=new E(new Ve(.052,12,10),e);return xt.scale.set(.85,1.15,.92),xt.position.y=-.48,z.add(xt),z};this.leftArm=_(-1),this.rightArm=_(1),t.add(this.leftArm),t.add(this.rightArm);const b=[new ft(.005,0),new ft(.095,.02),new ft(.092,.18),new ft(.08,.36),new ft(.072,.54),new ft(.064,.68),new ft(.045,.7)],L=new di(b,14);L.rotateX(Math.PI);const D=N=>{const z=new fe;z.position.set(N*.11,.79,0);const k=new E(new Ve(.094,12,10),l);z.add(k);const j=new E(L,l);z.add(j);const W=new E(new vn(.066,.11,6,12),h);W.rotation.x=Math.PI/2,W.scale.set(1,1,.78),W.position.set(0,-.73,.045),z.add(W);const xt=new E(new F(.132,.03,.23),u);return xt.position.set(0,-.775,.045),z.add(xt),z};return this.leftLeg=D(-1),this.rightLeg=D(1),t.add(this.leftLeg),t.add(this.rightLeg),t.traverse(N=>{N.isMesh&&(N.castShadow=!0,N.receiveShadow=!0)}),t}snapToTerrain(){this.position.y=this.terrain.getSurfaceHeight(this.position.x,this.position.z),this.mesh.position.copy(this.position)}setActive(t){this.active=t,this.mesh.visible=t,t||(this.flying=!1)}toggleFly(){return this.active?(this.flying=!this.flying,this.flyBoost=1,this.velocityY=0,this.flying&&this.onGround&&(this.position.y+=.6,this.onGround=!1),this.flying):!1}update(t,e,n){if(!this.active)return 0;let s=this.touchMoveY,o=this.touchMoveX;(e.has("KeyW")||e.has("ArrowUp"))&&(s+=1),(e.has("KeyS")||e.has("ArrowDown"))&&(s-=1),(e.has("KeyD")||e.has("ArrowRight"))&&(o+=1),(e.has("KeyA")||e.has("ArrowLeft"))&&(o-=1);const r=Math.abs(s)>.05||Math.abs(o)>.05,a=e.has("ShiftLeft")||e.has("ShiftRight");this.flying&&a?this.flyBoost=Math.min(8,this.flyBoost+t*2.8):this.flyBoost=Math.max(1,this.flyBoost-t*6);const c=this.flying?22*this.flyBoost:a?11.5:6.2;let l=0;if(r){const x=Math.sin(n),p=Math.cos(n);let m=-x*s+p*o,w=-p*s-x*o;const M=Math.hypot(m,w)||1;m/=M,w/=M;let v=this.position.x+m*c*t,P=this.position.z+w*c*t;if(this.indoorMode)this.position.x=v,this.position.z=P;else{if(this.landmarkGroup){const R=new H(m,0,w);for(const A of[.6,1.35]){this.rayOrigin.set(this.position.x,this.position.y+A,this.position.z),this.raycaster.set(this.rayOrigin,R),this.raycaster.far=this.radius+c*t+.15;const y=this.raycaster.intersectObjects(this.landmarkGroup.children,!0);if(y.length>0&&y[0].face){const _=y[0].face.normal.clone().transformDirection(y[0].object.matrixWorld);if(_.y=0,_.lengthSq()>1e-4){_.normalize();const b=(v-this.position.x)*_.x+(P-this.position.z)*_.z;b<0&&(v-=_.x*b,P-=_.z*b)}}}}const C=this.collisionWorld.resolveCircle(v,P,this.radius,this.position.y);this.position.x=C.x,this.position.z=C.z}this.yaw=Math.atan2(m,w),this.walkPhase+=t*(a?14:9),l=c}else if(this.walkPhase=0,!this.indoorMode){const x=this.collisionWorld.resolveCircle(this.position.x,this.position.z,this.radius,this.position.y);this.position.x=x.x,this.position.z=x.z}const h=this.resolveCarCollisions(),u=this.indoorMode?0:this.terrain.getSurfaceHeight(this.position.x,this.position.z),d=this.getCustomLandmarkHeight(this.position.x,this.position.z,this.position.y),f=this.indoorMode?-1/0:this.collisionWorld.getRoofHeightAt(this.position.x,this.position.z),g=Math.max(u,f,d,h);if(this.flying){const x=14*Math.min(4.2,this.flyBoost);let p=0;e.has("Space")&&(p+=1),(e.has("KeyC")||e.has("ControlLeft"))&&(p-=1),this.position.y+=p*x*t,this.position.y<=g&&(this.position.y=g,this.flying=!1,this.onGround=!0),this.leftLeg.rotation.x=.15,this.rightLeg.rotation.x=-.15,this.leftArm.rotation.x=-.25,this.rightArm.rotation.x=-.25}else{e.has("Space")&&this.onGround&&(this.velocityY=7.2,this.onGround=!1),this.velocityY-=20*t,this.position.y+=this.velocityY*t,this.position.y<=g&&(this.position.y=g,this.velocityY=0,this.onGround=!0);const x=Math.sin(this.walkPhase)*.48;this.leftLeg.rotation.x=x,this.rightLeg.rotation.x=-x,this.leftArm.rotation.x=-x*.85,this.rightArm.rotation.x=x*.85}return this.mesh.position.copy(this.position),this.mesh.rotation.y=this.yaw,l}}class fr{constructor(t,e,n,s={}){this.scene=t,this.terrain=e,this.collisionWorld=n,this.modelType=s.model||"up",this.bodyColor=s.color??16317180,this.baseColor=new pe(this.bodyColor),this.position=new H(s.x??-28,0,s.z??-45),this.heading=s.heading??0,this.speed=0,this.trafficSpeed=0,this.steerAngle=0,this.touchSteer=0,this.touchThrottle=0,this.radius=1.55,this.occupied=!1,this.impactVx=0,this.impactVz=0,this.angularVel=0,this.stunTimer=0,this.health=100,this.damageLevel=0,this.smokeTimer=0,this.smokeParticles=[],this.wheels=[],this.bodyMesh=null,this.bodyMat=null,this.lightMat=null,this.tailMat=null,this.mesh=this.modelType==="roomster"?this.createRoomsterMesh(this.bodyColor):this.createCarMesh(this.bodyColor),t.add(this.mesh),this.snapToTerrain()}createRoomsterMesh(t=16317180){const e=new fe,n=new V({color:t,roughness:.25,metalness:.18}),s=new V({color:1451062,roughness:.08,metalness:.78}),o=new V({color:1120295,roughness:.65}),r=new V({color:14870768,roughness:.2,metalness:.85}),a=new V({color:13358561,roughness:.3,metalness:.75}),c=new V({color:988970,roughness:.85}),l=new V({color:16707722,emissive:16707722,emissiveIntensity:.85}),h=new V({color:16096779,emissive:14251782,emissiveIntensity:.4}),u=new V({color:15680580,emissive:12131356,emissiveIntensity:.65}),d=new V({color:16777215,roughness:.4}),f=new Gn;f.moveTo(-1.98,.28),f.quadraticCurveTo(-2.08,.42,-2.06,.66),f.quadraticCurveTo(-2.04,.84,-1.78,.9),f.lineTo(-1.12,1.02),f.quadraticCurveTo(-.88,1.38,-.52,1.5),f.lineTo(1.52,1.52),f.quadraticCurveTo(1.82,1.5,1.94,1.18),f.lineTo(2.04,.62),f.quadraticCurveTo(2.08,.36,1.95,.28),f.closePath();const g=1.44,x=new bs(f,{depth:g,bevelEnabled:!0,bevelThickness:.14,bevelSize:.1,bevelSegments:4,curveSegments:12});x.translate(0,0,-g/2),x.rotateY(-Math.PI/2);const p=new E(x,n);this.bodyMesh=p,this.bodyMat=n,this.lightMat=l,this.tailMat=u,e.add(p);const m=new E(new F(1.38,.56,.08),s);m.position.set(0,1.29,-.9),m.rotation.x=.66,e.add(m);for(const _ of[-.85,.85]){const b=Math.sign(_),L=new E(new vn(.045,.1,4,8),n);L.rotation.z=Math.PI/2,L.position.set(b*.94,.98,-.68),e.add(L);const D=new E(new vn(.025,2.7,4,8),o);D.rotation.x=Math.PI/2,D.position.set(b*.88,.48,.05),e.add(D);const N=new E(new F(.05,.46,2.38),o);N.position.set(_,1.25,.52),e.add(N);const z=new E(new F(.06,.39,.86),s);z.position.set(_+b*.015,1.24,-.2),e.add(z);const k=new E(new F(.06,.42,1.32),s);k.position.set(_+b*.015,1.26,.98),e.add(k)}const w=new E(new F(1.28,.44,.08),s);w.position.set(0,1.3,2.02),w.rotation.x=-.18,e.add(w);const M=new E(new vn(.14,.48,4,10),r);M.rotation.z=Math.PI/2,M.position.set(0,.68,-2.18),e.add(M);const v=new E(new vn(.11,.44,4,10),o);v.rotation.z=Math.PI/2,v.position.set(0,.68,-2.2),e.add(v);const P=new E(new F(.5,.13,.05),d);P.position.set(0,.44,-2.19),e.add(P);for(const _ of[-.54,.54]){const b=new E(new vn(.035,2,4,8),o);b.rotation.x=Math.PI/2,b.position.set(_,1.66,.48),e.add(b)}const C=new E(new Wt(.012,.02,.25,8),o);C.position.set(0,1.74,-.45),C.rotation.x=-.35,e.add(C);for(const _ of[-.62,.62]){const b=Math.sign(_),L=new E(new F(.32,.18,.1),o);L.position.set(_,.7,-2.14),e.add(L);const D=new E(new F(.22,.13,.08),l);D.position.set(_-b*.03,.7,-2.17),e.add(D);const N=new E(new F(.08,.13,.08),h);N.position.set(_+b*.11,.7,-2.16),e.add(N);const z=new E(new vn(.08,.34,4,8),u);z.position.set(_*1.15,.88,2.09),e.add(z)}const R=new Wt(.34,.34,.22,20);R.rotateZ(Math.PI/2);const A=new Wt(.21,.21,.24,16);A.rotateZ(Math.PI/2);const y=new Wt(.07,.07,.26,12);y.rotateZ(Math.PI/2);for(const[_,b,L]of[[-.84,.34,-1.32],[.84,.34,-1.32],[-.84,.34,1.32],[.84,.34,1.32]]){const D=new fe;D.position.set(_,b,L),D.add(new E(R,c)),D.add(new E(A,a)),D.add(new E(y,o)),e.add(D),this.wheels.push(D)}return e.traverse(_=>{_.isMesh&&(_.castShadow=!0,_.receiveShadow=!0)}),e}createCarMesh(t=16317180){const e=new fe,n=new V({color:t,roughness:.26,metalness:.18}),s=new V({color:1451062,roughness:.08,metalness:.78}),o=new V({color:1120295,roughness:.7}),r=new V({color:13358561,roughness:.3,metalness:.75}),a=new V({color:988970,roughness:.85}),c=new V({color:16707722,emissive:16707722,emissiveIntensity:.85}),l=new V({color:16096779,emissive:14251782,emissiveIntensity:.4}),h=new V({color:15680580,emissive:12131356,emissiveIntensity:.65}),u=new Gn;u.moveTo(-1.66,.26),u.quadraticCurveTo(-1.76,.4,-1.73,.64),u.quadraticCurveTo(-1.68,.82,-1.42,.88),u.lineTo(-.98,.96),u.quadraticCurveTo(-.74,1.32,-.36,1.4),u.lineTo(1.24,1.4),u.quadraticCurveTo(1.48,1.38,1.56,1.02),u.lineTo(1.66,.56),u.quadraticCurveTo(1.7,.34,1.58,.26),u.closePath();const d=1.42,f=new bs(u,{depth:d,bevelEnabled:!0,bevelThickness:.14,bevelSize:.1,bevelSegments:4,curveSegments:12});f.translate(0,0,-d/2),f.rotateY(-Math.PI/2);const g=new E(f,n);this.bodyMesh=g,this.bodyMat=n,this.lightMat=c,this.tailMat=h,e.add(g);const x=new E(new F(1.34,.54,.08),s);x.position.set(0,1.22,-.78),x.rotation.x=.62,e.add(x);for(const A of[-.84,.84]){const y=Math.sign(A),_=new E(new vn(.04,.09,4,8),n);_.rotation.z=Math.PI/2,_.position.set(y*.93,.92,-.58),e.add(_);const b=new E(new F(.05,.42,1.66),o);b.position.set(A,1.18,.36),e.add(b);const L=new E(new F(.06,.36,.82),s);L.position.set(A+y*.015,1.18,-.05),e.add(L);const D=new E(new F(.06,.34,.64),s);D.position.set(A+y*.015,1.18,.82),e.add(D)}const p=new E(new F(1.28,.44,.08),s);p.position.set(0,1.16,1.65),p.rotation.x=-.22,e.add(p);for(const A of[-.66,.66]){const y=new E(new vn(.08,.24,4,8),h);y.position.set(A,.78,1.72),e.add(y)}const m=new E(new vn(.09,1.1,4,8),o);m.rotation.z=Math.PI/2,m.position.set(0,.38,-1.82),e.add(m);const w=new E(new Wt(.11,.11,.06,16),r);w.rotation.x=Math.PI/2,w.position.set(0,.7,-1.84),e.add(w);for(const A of[-.58,.58]){const y=Math.sign(A),_=new E(new F(.3,.17,.1),o);_.position.set(A,.68,-1.8),e.add(_);const b=new E(new F(.2,.12,.08),c);b.position.set(A-y*.03,.68,-1.83),e.add(b);const L=new E(new F(.08,.12,.08),l);L.position.set(A+y*.1,.68,-1.82),e.add(L)}const M=new E(new Wt(.012,.02,.26,8),o);M.position.set(0,1.52,1.05),M.rotation.x=.25,e.add(M);const v=new Wt(.32,.32,.22,20);v.rotateZ(Math.PI/2);const P=new Wt(.2,.2,.24,16);P.rotateZ(Math.PI/2);const C=new Wt(.065,.065,.26,12);C.rotateZ(Math.PI/2);const R=[[-.81,.32,-1.12],[.81,.32,-1.12],[-.81,.32,1.12],[.81,.32,1.12]];for(const[A,y,_]of R){const b=new fe;b.position.set(A,y,_),b.add(new E(v,a)),b.add(new E(P,r)),b.add(new E(C,o)),e.add(b),this.wheels.push(b)}return e.traverse(A=>{A.isMesh&&(A.castShadow=!0,A.receiveShadow=!0)}),e}snapToTerrain(){this.position.y=this.terrain.getSurfaceHeight(this.position.x,this.position.z)+.24,this.mesh.position.copy(this.position)}applyDamage(t){if(t<3.5)return;const e=Math.min(45,(t-3)*4.2);if(this.health=Math.max(0,this.health-e),this.damageLevel=1-this.health/100,this.mesh){const n=this.damageLevel;this.mesh.scale.set(1+n*.03,1-n*.04,1-n*.05)}if(this.bodyMat){const n=this.damageLevel,s=new pe(3359061);this.bodyMat.color.copy(this.baseColor).lerp(s,n*.45),this.bodyMat.roughness=.26+n*.55}this.health<65&&this.lightMat&&(this.lightMat.emissiveIntensity=.05,this.lightMat.color.setHex(4674921)),this.health<40&&this.tailMat&&(this.tailMat.emissiveIntensity=.05)}repair(){this.health=100,this.damageLevel=0,this.stunTimer=0,this.mesh&&this.mesh.scale.set(1,1,1),this.bodyMat&&(this.bodyMat.color.copy(this.baseColor),this.bodyMat.roughness=.26),this.lightMat&&(this.lightMat.emissiveIntensity=.65,this.lightMat.color.setHex(16707722)),this.tailMat&&(this.tailMat.emissiveIntensity=.45)}updateSmoke(t){for(let e=this.smokeParticles.length-1;e>=0;e--){const n=this.smokeParticles[e];n.life-=t,n.life<=0?(this.scene.remove(n.mesh),this.smokeParticles.splice(e,1)):(n.mesh.position.y+=t*2.4,n.mesh.position.x+=n.vx*t,n.mesh.position.z+=n.vz*t,n.mesh.scale.addScalar(t*1.1),n.mesh.material.opacity=Math.max(0,n.life/n.maxLife*.55))}if(!(this.health>=60)&&(this.smokeTimer-=t,this.smokeTimer<=0)){this.smokeTimer=this.health<25?.12:.25;const e=-Math.sin(this.heading),n=-Math.cos(this.heading),s=new Ps({color:this.health<25?1976635:6583435,transparent:!0,opacity:.55}),o=new E(new Ve(.24,7,6),s);o.position.set(this.position.x+e*1.35+(Math.random()-.5)*.3,this.position.y+1.05,this.position.z+n*1.35+(Math.random()-.5)*.3),this.scene.add(o),this.smokeParticles.push({mesh:o,life:1.1,maxLife:1.1,vx:(Math.random()-.5)*.8,vz:(Math.random()-.5)*.8})}}update(t,e){this.updateSmoke(t),this.stunTimer>0&&(this.stunTimer=Math.max(0,this.stunTimer-t));const n=this.health<=0?.45:1-this.damageLevel*.25,s=(e.has("ShiftLeft")||e.has("ShiftRight")?32:24)*n,o=-10,r=18*n,a=28,c=4.2;if(this.occupied){e.has("KeyR")&&this.repair();const p=this.touchThrottle+(e.has("KeyW")||e.has("ArrowUp")?1:0)-(e.has("KeyS")||e.has("ArrowDown")?1:0);if(p>.1)this.speed+=r*Math.min(1,p)*t;else if(p<-.1)this.speed-=(this.speed>0?a:r*.7)*Math.min(1,-p)*t;else{const M=Math.sign(this.speed),v=Math.max(0,Math.abs(this.speed)-c*t);this.speed=M*v}if(e.has("Space")){const M=Math.sign(this.speed),v=Math.max(0,Math.abs(this.speed)-a*1.4*t);this.speed=M*v}this.speed=Math.max(o,Math.min(s,this.speed));const m=this.touchSteer+(e.has("KeyA")||e.has("ArrowLeft")?1:0)-(e.has("KeyD")||e.has("ArrowRight")?1:0),w=Math.max(-1,Math.min(1,m))*.55;if(this.steerAngle+=(w-this.steerAngle)*Math.min(1,t*10),Math.abs(this.speed)>.25){const M=this.speed/12*(1/(1+Math.abs(this.speed)*.03));this.heading+=this.steerAngle*M*t*3.2}}else{const p=Math.sign(this.speed),m=Math.max(0,Math.abs(this.speed)-c*2*t);this.speed=p*m}this.heading+=this.angularVel*t,this.angularVel*=Math.max(0,1-t*5.5);const l=-Math.sin(this.heading),h=-Math.cos(this.heading),u=this.position.x+(l*this.speed+this.impactVx)*t,d=this.position.z+(h*this.speed+this.impactVz)*t;this.impactVx*=Math.max(0,1-t*4.5),this.impactVz*=Math.max(0,1-t*4.5);const f=this.collisionWorld.resolveCircle(u,d,this.radius);if(this.position.x=f.x,this.position.z=f.z,f.collided){const p=Math.hypot(l*this.speed+this.impactVx,h*this.speed+this.impactVz);p>4&&this.applyDamage(p),this.speed=-this.speed*.25,this.impactVx*=-.25,this.impactVz*=-.25}const g=this.terrain.getSurfaceHeight(this.position.x,this.position.z)+.24,x=this.terrain.getSurfaceHeight(this.position.x+l*1.5,this.position.z+h*1.5)+.24;return this.position.y=g,(this.occupied||this.takenByPlayer||this.stunTimer>0||Math.abs(this.impactVx)>.2||Math.abs(this.impactVz)>.2||Math.abs(this.speed)>.1||this.trafficSpeed===0)&&(this.mesh.position.copy(this.position),this.mesh.rotation.order="YXZ",this.mesh.rotation.y=this.heading,this.mesh.rotation.x=Math.atan2(x-g,1.5)),this.wheels[0].rotation.y=this.steerAngle,this.wheels[1].rotation.y=this.steerAngle,Math.abs(this.speed)}}function Ux(i){for(let n=0;n<i.length;n++){const s=i[n];for(let o=n+1;o<i.length;o++){const r=i[o],a=r.position.x-s.position.x,c=r.position.z-s.position.z,l=a*a+c*c;if(l>=7.5625||l<1e-6)continue;const h=Math.sqrt(l),u=a/h,d=c/h,f=(2.75-h)*.5;s.position.x-=u*f,s.position.z-=d*f,r.position.x+=u*f,r.position.z+=d*f;const g=s.occupied?s.speed:s.trafficSpeed,x=r.occupied?r.speed:r.trafficSpeed,p=-Math.sin(s.heading)*g+s.impactVx,m=-Math.cos(s.heading)*g+s.impactVz,w=-Math.sin(r.heading)*x+r.impactVx,M=-Math.cos(r.heading)*x+r.impactVz,v=(p-w)*u+(m-M)*d;if(v>.4){const P=v*.72;s.impactVx-=u*P,s.impactVz-=d*P,r.impactVx+=u*P,r.impactVz+=d*P,s.speed*=.4,r.speed*=.4,s.angularVel+=(Math.random()-.5)*.6*Math.min(3,v*.25),r.angularVel+=(Math.random()-.5)*.9*Math.min(4,v*.35),s.occupied||(s.stunTimer=Math.max(s.stunTimer,2.5)),r.occupied||(r.stunTimer=Math.max(r.stunTimer,2.5)),s.applyDamage(v),r.applyDamage(v)}}}}const Xl=[14427686,2450411,15381256,1483594,13358561,4674921,16347926,16317180];class Nx{constructor(t,e,n,s,o=null,r=48){if(this.terrain=e,this.agents=[],!(!s||s.length===0))for(let a=0;a<r;a++){const c=s[Math.floor((a*7+3)%s.length)],l=a%2===0?"up":"roomster",h=Xl[a%Xl.length],u=new fr(t,e,n,{model:l,color:h});o&&o.push(u);const d=a%3===0?-1:1,f=d>0?0:c.length-1;this.agents.push({entity:u,path:c,segIdx:f,t:a*.17%1,dir:d,speed:8.5+a%5*1.4})}}update(t){for(const e of this.agents){if(e.entity.occupied||e.entity.takenByPlayer||e.entity.stunTimer>0)continue;const n=e.path,s=e.segIdx+e.dir;if(s<0||s>=n.length){e.dir*=-1,e.t=0;continue}const o=n[e.segIdx],r=n[s],a=r.x-o.x,c=r.z-o.z,l=Math.hypot(a,c)||1;if(e.t+=e.speed*t/l,e.t>=1){e.segIdx=s,e.t-=1;continue}const h=a/l,u=c/l,d=-u*1.5,f=h*1.5,g=o.x+a*e.t+d,x=o.z+c*e.t+f,p=this.terrain.getSurfaceHeight(g,x)+.24,m=this.terrain.getSurfaceHeight(g+h*1.5,x+u*1.5)+.24,w=Math.atan2(-h,-u);e.entity.position.set(g,p,x),e.entity.heading=w,e.entity.trafficSpeed=e.speed,e.entity.mesh.position.set(g,p,x),e.entity.mesh.rotation.order="YXZ",e.entity.mesh.rotation.y=w,e.entity.mesh.rotation.x=Math.atan2(m-p,1.5);for(const M of e.entity.wheels)M.rotation.x-=e.speed*t*3.1}}}const Ox=document.getElementById("app"),Yl=document.getElementById("status-text"),li=document.getElementById("mode-badge"),Fx=document.getElementById("speed-text"),Bx=document.getElementById("coords-text"),Ui=document.getElementById("mapillary-panel"),ta=document.getElementById("mapillary-img"),Hx=document.getElementById("mapillary-meta"),ea=document.getElementById("mapillary-close"),Pn=document.getElementById("interior-btn"),ke=new Rh;ke.background=new pe(8900331);ke.fog=new cr(10212335,75e-5);const Ks=new dn(60,window.innerWidth/window.innerHeight,.25,3500),mn=new tg({antialias:!0});mn.setSize(window.innerWidth,window.innerHeight);mn.setPixelRatio(Math.min(window.devicePixelRatio,2));mn.shadowMap.enabled=!0;mn.shadowMap.type=jl;Ox.appendChild(mn.domElement);const kx=new Bh(14742270,4153874,.85);ke.add(kx);const gn=new kh(16776171,1.35);gn.position.set(180,260,140);gn.castShadow=!0;gn.shadow.mapSize.set(2048,2048);gn.shadow.camera.near=20;gn.shadow.camera.far=900;const pr=260;gn.shadow.camera.left=-pr;gn.shadow.camera.right=pr;gn.shadow.camera.top=pr;gn.shadow.camera.bottom=-pr;ke.add(gn);ke.add(gn.target);const Ke=new Gg,Nn=new Lx(25),ne=new zx(ke,Ke,Nn),$o=new fr(ke,Ke,Nn,{model:"up",x:205.8,z:13,heading:Math.PI/2}),ql=He(15.89738,49.09417),Gx=new fr(ke,Ke,Nn,{model:"roomster",x:ql.x,z:ql.z,heading:Math.PI/2}),vi=[$o,Gx];ne.setCars(vi);const Zl=[14427686,2450411,4674921,13358561,1483594,15381256,16317180,16347926],Vx=[{x:197.2,z:-9,h:-Math.PI/2},{x:197.2,z:-3.5,h:-Math.PI/2},{x:197.2,z:2,h:-Math.PI/2},{x:197.2,z:7.5,h:-Math.PI/2},{x:197.2,z:13,h:-Math.PI/2},{x:197.2,z:18.5,h:-Math.PI/2},{x:197.2,z:24,h:-Math.PI/2},{x:205.8,z:-9,h:Math.PI/2},{x:205.8,z:-3.5,h:Math.PI/2},{x:205.8,z:2,h:Math.PI/2},{x:205.8,z:7.5,h:Math.PI/2},{x:205.8,z:18.5,h:Math.PI/2},{x:205.8,z:24,h:Math.PI/2}];Vx.forEach((i,t)=>{const e=t%3===1,n=Zl[t%Zl.length],s=new fr(ke,Ke,Nn,{model:e?"roomster":"up",color:n,x:i.x,z:i.z,heading:i.h+(t%2===0?.03:-.02)});vi.push(s)});let ye=null;const Mi=new Set;let mi=.2,gi=.35,Bn=11;const Ts=He(Hi.kostel.lon,Hi.kostel.lat),ir=hx();let cn=!1,ja=null,qh=.2,Zh=11;function vc(){cn||ye||(ja=ne.position.clone(),qh=mi,Zh=Bn,cn=!0,ne.indoorMode=!0,ne.flying=!1,ne.velocityY=0,ne.onGround=!0,ke.remove(ne.mesh),ir.scene.add(ne.mesh),ne.position.copy(ir.spawnPos),ne.mesh.position.copy(ne.position),mi=-Math.PI/2,gi=.22,Bn=7.5)}function Mc(){cn&&(cn=!1,ne.indoorMode=!1,ir.scene.remove(ne.mesh),ke.add(ne.mesh),ja&&ne.position.copy(ja),ne.snapToTerrain(),mi=qh,Bn=Zh)}Pn==null||Pn.addEventListener("click",()=>{cn?Mc():vc()});let jn=null,Qa=null,$s=null,js=!1,na=0;ea==null||ea.addEventListener("click",()=>{js=!1,Ui==null||Ui.classList.add("hidden")});window.addEventListener("keydown",i=>{if(i.code==="Space"&&!i.repeat&&ne.active){const t=performance.now();if(t-na<320){const e=ne.toggleFly();li.textContent=e?"Létání":"Chůze",na=0}else na=t}Mi.add(i.code),i.code==="KeyE"&&(cn?Mc():!Jh()&&!ye&&Math.hypot(ne.position.x-Ts.x,ne.position.z-Ts.z)<26&&vc()),i.code==="KeyT"&&(Ke.enabled=!Ke.enabled,Ke.updateGeometry(),ne.snapToTerrain(),vi.forEach(t=>t.snapToTerrain())),i.code==="KeyO"&&(jn!=null&&jn.toggleOrtofotoRoofs)&&jn.toggleOrtofotoRoofs(),i.code==="KeyM"&&(js=!js,js||Ui==null||Ui.classList.add("hidden"))});window.addEventListener("keyup",i=>Mi.delete(i.code));mn.domElement.addEventListener("click",()=>{var i,t;(t=(i=mn.domElement).requestPointerLock)==null||t.call(i)});window.addEventListener("mousemove",i=>{document.pointerLockElement===mn.domElement&&(mi-=i.movementX*.0028,gi=Math.max(.08,Math.min(1.35,gi+i.movementY*.0025)))});window.addEventListener("wheel",i=>{Bn=Math.max(4,Math.min(45,Bn+i.deltaY*.01))},{passive:!0});window.addEventListener("resize",()=>{Ks.aspect=window.innerWidth/window.innerHeight,Ks.updateProjectionMatrix(),mn.setSize(window.innerWidth,window.innerHeight)});function Jh(){if(ye)return ye.occupied=!1,ne.position.set(ye.position.x+2.4,ye.position.y,ye.position.z),ne.setActive(!0),ye=null,li.textContent=ne.flying?"Létání":"Chůze",li.classList.remove("driving"),!0;{let i=null,t=5.5;for(const e of vi){const n=ne.position.distanceTo(e.position);n<t&&(t=n,i=e)}if(i)return i.occupied=!0,i.takenByPlayer=!0,ye=i,ne.setActive(!1),li.textContent=i.modelType==="roomster"?"Roomster":"VW up!",li.classList.add("driving"),!0}return!1}const us=document.getElementById("teleport-toggle"),xs=document.getElementById("teleport-panel");us==null||us.addEventListener("click",()=>{const i=xs==null?void 0:xs.classList.toggle("is-open");us.textContent=i?"Přesun ▴":"Přesun ▾"});document.querySelectorAll(".teleport-buttons button").forEach(i=>{i.addEventListener("click",()=>{xs==null||xs.classList.remove("is-open"),us&&(us.textContent="Přesun ▾");const t=i.dataset.target;if(t==="auto"){if(ye)return;ne.position.set($o.position.x+2.5,$o.position.y,$o.position.z+2.5),ne.snapToTerrain();return}const e=Hi[t];if(!e)return;const{x:n,z:s}=He(e.lon,e.lat);ye?(ye.position.set(n,0,s+18),ye.speed=0,ye.snapToTerrain()):(ne.position.set(n,0,s+18),ne.snapToTerrain())})});const ln=document.getElementById("touch-joystick"),sr=document.getElementById("touch-knob"),fn=document.getElementById("btn-touch-fly"),Vo=document.getElementById("btn-touch-sprint"),wn=document.getElementById("btn-touch-down"),Ws=document.getElementById("btn-touch-action"),Qs=document.getElementById("btn-touch-repair"),qs=document.getElementById("btn-touch-jump");let ro=null;const Kh=(i,t)=>{if(!ln||!sr)return;const e=ln.getBoundingClientRect(),n=e.left+e.width*.5,s=e.top+e.height*.5,o=e.width*.38;let r=i-n,a=t-s;const c=Math.hypot(r,a);c>o&&(r=r/c*o,a=a/c*o),sr.style.transform=`translate(${r}px, ${a}px)`;const l=r/o,h=-a/o;ne.touchMoveX=l,ne.touchMoveY=h,ye&&(ye.touchSteer=-l,ye.touchThrottle=h)},$h=()=>{ro=null,sr&&(sr.style.transform="translate(0px, 0px)"),ne.touchMoveX=0,ne.touchMoveY=0,ye&&(ye.touchSteer=0,ye.touchThrottle=0)};ln==null||ln.addEventListener("touchstart",i=>{if(i.preventDefault(),ro===null&&i.changedTouches.length>0){const t=i.changedTouches[0];ro=t.identifier,Kh(t.clientX,t.clientY)}},{passive:!1});ln==null||ln.addEventListener("touchmove",i=>{i.preventDefault();for(const t of i.changedTouches)if(t.identifier===ro){Kh(t.clientX,t.clientY);break}},{passive:!1});ln==null||ln.addEventListener("touchend",i=>{for(const t of i.changedTouches)t.identifier===ro&&$h()});ln==null||ln.addEventListener("touchcancel",$h);let _s=null,tc=0,ec=0,to=0;mn.domElement.addEventListener("touchstart",i=>{if(i.touches.length===1&&_s===null){const t=i.touches[0];_s=t.identifier,tc=t.clientX,ec=t.clientY}else i.touches.length===2&&(_s=null,to=Math.hypot(i.touches[0].clientX-i.touches[1].clientX,i.touches[0].clientY-i.touches[1].clientY))},{passive:!0});mn.domElement.addEventListener("touchmove",i=>{if(i.touches.length===1&&_s!==null){const t=i.touches[0];t.identifier===_s&&(mi-=(t.clientX-tc)*.0055,gi=Math.max(.08,Math.min(1.35,gi+(t.clientY-ec)*.0045)),tc=t.clientX,ec=t.clientY)}else if(i.touches.length===2){const t=Math.hypot(i.touches[0].clientX-i.touches[1].clientX,i.touches[0].clientY-i.touches[1].clientY);to>0&&(Bn=Math.max(4,Math.min(45,Bn-(t-to)*.08))),to=t}},{passive:!0});mn.domElement.addEventListener("touchend",i=>{i.touches.length===0&&(_s=null,to=0)});const jh=(i,t)=>{if(!i)return;i.addEventListener("pointerdown",n=>{n.preventDefault(),Mi.add(t),i.classList.add("is-active")});const e=()=>{Mi.delete(t),i.classList.remove("is-active")};i.addEventListener("pointerup",e),i.addEventListener("pointercancel",e),i.addEventListener("pointerleave",e)};jh(qs,"Space");jh(wn,"KeyC");let Wo=!1;Vo==null||Vo.addEventListener("click",()=>{Wo=!Wo,Wo?Mi.add("ShiftLeft"):Mi.delete("ShiftLeft"),Vo.classList.toggle("is-active",Wo)});fn==null||fn.addEventListener("click",()=>{if(!ne.active)return;const i=ne.toggleFly();li.textContent=i?"Létání":"Chůze",fn.classList.toggle("is-active",i),wn==null||wn.classList.toggle("hidden",!i)});Ws==null||Ws.addEventListener("click",()=>{cn?Mc():!Jh()&&!ye&&Math.hypot(ne.position.x-Ts.x,ne.position.z-Ts.z)<26&&vc(),ye?(Ws.textContent="Vystoupit",fn==null||fn.classList.add("hidden"),wn==null||wn.classList.add("hidden"),qs&&(qs.textContent="Brzda")):(Ws.textContent="Auto [E]",fn==null||fn.classList.remove("hidden"),wn==null||wn.classList.toggle("hidden",!ne.flying),qs&&(qs.textContent="Skok"))});Qs==null||Qs.addEventListener("click",()=>{ye==null||ye.repair()});async function Wx(){const i=await Ke.loadOptionalDem("/terrain.json"),t=Ke.createMesh(12e3,480);ke.add(t);try{const e=await gx(ke,Ke,Nn);jn=e,ne.setLandmarkGroup(e.landmarkGroup),Qa=new Nx(ke,Ke,Nn,e.roadPaths,vi,48),Rx(ke,Ke,Nn),lx(ke,Ke,Nn),ux(ke,Ke,Nn);const n=cx(ke,Ke);ke.add(Ka("Hora Ebott",n.pos.x,n.baseY+n.peakH+5,n.pos.z)),$s=await Ix(ke,Ke);const s=i?"ČÚZK DEM":"údolí Rokytné",o=$s?`, ${$s.count} Mapillary snímků`:"";Yl.textContent=`Načteno (${e.sourceName}): ${e.buildingCount} budov, ${e.roadCount} cest, ${e.landmarkCount} dominant (${s}${o})`}catch(e){Yl.textContent=`Chyba načtení mapy: ${e.message}`}ne.snapToTerrain(),vi.forEach(e=>e.snapToTerrain())}Wx();const Xx=new Hg,ia=new Gh,Jl=new H,Kl=new H;function Qh(){requestAnimationFrame(Qh);const i=Math.min(.05,Xx.getDelta()),t=ne.update(i,Mi,mi);cn&&(ne.flying=!1,ne.position.y=0,ne.position.x=Math.max(-13.5,Math.min(20,ne.position.x)),ne.position.z=Math.max(-11.5,Math.min(11.5,ne.position.z)),ne.mesh.position.copy(ne.position),Bn=Math.min(Bn,13.5)),Qa&&!cn&&Qa.update(i),cn||Ux(vi);let e=0;for(const g of vi){const x=g.update(i,Mi);g===ye&&(e=x)}const n=ye?ye.position:ne.position,s=ye?e:t,o=n.y+(ye?1.6:1.7),r=Math.sin(mi)*Math.cos(gi),a=Math.sin(gi),c=Math.cos(mi)*Math.cos(gi);let l=Bn;if(!cn){if(jn!=null&&jn.landmarkGroup){Kl.set(r,a,c);for(const g of[0,-.35]){Jl.set(n.x,o+g,n.z),ia.set(Jl,Kl),ia.far=l;const x=ia.intersectObjects(jn.landmarkGroup.children,!0);x.length>0&&(l=Math.min(l,Math.max(.25,x[0].distance-.38)))}}for(let g=.25;g<=l;g+=.25){const x=n.x+r*g,p=o+a*g,m=n.z+c*g;if(Nn.resolveCircle(x,m,.42,p).collided){l=Math.min(l,Math.max(.25,g-.35));break}}}!ye&&(ne!=null&&ne.mesh)&&(ne.mesh.visible=l>=.55);const h=n.x+r*l;let u=o+a*l;const d=n.z+c*l;if(!cn){const g=Ke.getSurfaceHeight(h,d)+.45;u<g&&(u=g)}if(Ks.position.set(h,u,d),Ks.lookAt(n.x,o,n.z),gn.position.set(n.x+140,n.y+220,n.z+110),gn.target.position.copy(n),cn)li.textContent="Kostel sv. Markéty",Pn==null||Pn.classList.remove("hidden"),Pn&&(Pn.textContent="Odejít z kostela [E]");else{ye||(li.textContent=ne.flying?"Létání":"Chůze");const g=!ye&&Math.hypot(ne.position.x-Ts.x,ne.position.z-Ts.z)<26;Pn&&(Pn.classList.toggle("hidden",!g),g&&(Pn.textContent="Vstoupit do kostela [E]"))}Fx.textContent=`${Math.round(s*3.6)} km/h`,Qs&&Qs.classList.toggle("hidden",!(ye&&ye.health<99)),wn&&!ye&&(wn.classList.toggle("hidden",!ne.flying),fn==null||fn.classList.toggle("is-active",ne.flying));const f=Xh(n.x,n.z);if(Bx.textContent=`${f.lat.toFixed(5)}° N, ${f.lon.toFixed(5)}° E`,js&&$s){const g=$s.findNearest(n.x,n.z,1500);g&&(Ui.classList.remove("hidden"),ta.dataset.spotId!==String(g.id)&&(ta.dataset.spotId=String(g.id),ta.src=g.url),Hx.textContent=`Vzdálenost: ${Math.round(g.dist)} m | Azimut: ${Math.round(g.angle)}°`)}mn.render(cn?ir.scene:ke,Ks)}Qh();
