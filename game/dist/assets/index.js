(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const nc="170",tu=0,Tc=1,eu=2,$l=1,jl=2,Jn=3,xi=0,qe=1,Ce=2,hi=0,ds=1,Ac=2,Cc=3,Rc=4,nu=5,Ii=100,iu=101,su=102,ou=103,ru=104,au=200,cu=201,lu=202,hu=203,sa=204,oa=205,uu=206,du=207,fu=208,pu=209,mu=210,gu=211,xu=212,_u=213,vu=214,ra=0,aa=1,ca=2,vs=3,la=4,ha=5,ua=6,da=7,Ql=0,Mu=1,wu=2,ui=0,yu=1,Su=2,Eu=3,bu=4,Tu=5,Au=6,Cu=7,th=300,Ms=301,ws=302,fa=303,pa=304,or=306,nn=1e3,Di=1001,ma=1002,mn=1003,Ru=1004,fo=1005,On=1006,gr=1007,zi=1008,ti=1009,eh=1010,nh=1011,eo=1012,ic=1013,Ni=1014,Fn=1015,ao=1016,sc=1017,oc=1018,ys=1020,ih=35902,sh=1021,oh=1022,Ln=1023,rh=1024,ah=1025,fs=1026,Ss=1027,rc=1028,ac=1029,ch=1030,cc=1031,lc=1033,Xo=33776,Yo=33777,qo=33778,Zo=33779,ga=35840,xa=35841,_a=35842,va=35843,Ma=36196,wa=37492,ya=37496,Sa=37808,Ea=37809,ba=37810,Ta=37811,Aa=37812,Ca=37813,Ra=37814,Pa=37815,Ia=37816,La=37817,Da=37818,za=37819,Ua=37820,Na=37821,Jo=36492,Oa=36494,Fa=36495,lh=36283,Ba=36284,Ha=36285,ka=36286,Pu=3200,Iu=3201,hh=0,Lu=1,ci="",Pe="srgb",As="srgb-linear",rr="linear",De="srgb",Vi=7680,Pc=519,Du=512,zu=513,Uu=514,uh=515,Nu=516,Ou=517,Fu=518,Bu=519,Ga=35044,Ic="300 es",Kn=2e3,jo=2001;class Cs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xr=Math.PI/180,Va=180/Math.PI;function jn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function je(i,t,e){return Math.max(t,Math.min(e,i))}function Hu(i,t){return(i%t+t)%t}function _r(i,t,e){return(1-e)*i+e*t}function Un(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ze(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class pt{constructor(t=0,e=0){pt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(je(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class _e{constructor(t,e,n,s,o,r,a,c,l){_e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l)}set(t,e,n,s,o,r,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=o,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=s[0],p=s[3],m=s[6],w=s[1],M=s[4],_=s[7],P=s[2],A=s[5],C=s[8];return o[0]=r*x+a*w+c*P,o[3]=r*p+a*M+c*A,o[6]=r*m+a*_+c*C,o[1]=l*x+h*w+u*P,o[4]=l*p+h*M+u*A,o[7]=l*m+h*_+u*C,o[2]=d*x+f*w+g*P,o[5]=d*p+f*M+g*A,o[8]=d*m+f*_+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*a*l-n*o*h+n*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*r-a*l,d=a*c-h*o,f=l*o-r*c,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*r)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*o-a*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(r*e-n*o)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(vr.makeScale(t,e)),this}rotate(t){return this.premultiply(vr.makeRotation(-t)),this}translate(t,e){return this.premultiply(vr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const vr=new _e;function dh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Qo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ku(){const i=Qo("canvas");return i.style.display="block",i}const Lc={};function Xs(i){i in Lc||(Lc[i]=!0,console.warn(i))}function Gu(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function Vu(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Wu(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Te={enabled:!0,workingColorSpace:As,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===De&&(i.r=Qn(i.r),i.g=Qn(i.g),i.b=Qn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===De&&(i.r=ps(i.r),i.g=ps(i.g),i.b=ps(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ci?rr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Dc=[.64,.33,.3,.6,.15,.06],zc=[.2126,.7152,.0722],Uc=[.3127,.329],Nc=new _e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Oc=new _e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Te.define({[As]:{primaries:Dc,whitePoint:Uc,transfer:rr,toXYZ:Nc,fromXYZ:Oc,luminanceCoefficients:zc,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:Dc,whitePoint:Uc,transfer:De,toXYZ:Nc,fromXYZ:Oc,luminanceCoefficients:zc,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}});let Wi;class Xu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Wi===void 0&&(Wi=Qo("canvas")),Wi.width=t.width,Wi.height=t.height;const n=Wi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Wi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Qo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Qn(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Qn(e[n]/255)*255):e[n]=Qn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Yu=0;class fh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=jn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Mr(s[r].image)):o.push(Mr(s[r]))}else o=Mr(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function Mr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let qu=0;class sn extends Cs{constructor(t=sn.DEFAULT_IMAGE,e=sn.DEFAULT_MAPPING,n=Di,s=Di,o=On,r=zi,a=Ln,c=ti,l=sn.DEFAULT_ANISOTROPY,h=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=jn(),this.name="",this.source=new fh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==th)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case nn:t.x=t.x-Math.floor(t.x);break;case Di:t.x=t.x<0?0:1;break;case ma:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case nn:t.y=t.y-Math.floor(t.y);break;case Di:t.y=t.y<0?0:1;break;case ma:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=th;sn.DEFAULT_ANISOTROPY=1;class Ue{constructor(t=0,e=0,n=0,s=1){Ue.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],x=c[2],p=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,_=(f+1)/2,P=(m+1)/2,A=(h+d)/4,C=(u+x)/4,R=(g+p)/4;return M>_&&M>P?M<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(M),s=A/n,o=C/n):_>P?_<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(_),n=A/s,o=R/s):P<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(P),n=C/o,s=R/o),this.set(n,s,o,e),this}let w=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(p-g)/w,this.y=(u-x)/w,this.z=(d-h)/w,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Zu extends Cs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new sn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new fh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Oi extends Zu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class ph extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ju extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class co{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const d=o[r+0],f=o[r+1],g=o[r+2],x=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==d||l!==f||h!==g){let p=1-a;const m=c*d+l*f+h*g+u*x,w=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){const P=Math.sqrt(M),A=Math.atan2(P,m*w);p=Math.sin(p*A)/P,a=Math.sin(a*A)/P}const _=a*w;if(c=c*p+d*_,l=l*p+f*_,h=h*p+g*_,u=u*p+x*_,p===1-a){const P=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=P,l*=P,h*=P,u*=P}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=o[r],d=o[r+1],f=o[r+2],g=o[r+3];return t[e]=a*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-a*f,t[e+2]=l*g+h*f+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(o/2),d=c(n/2),f=c(s/2),g=c(o/2);switch(r){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(o-l)*f,this._z=(r-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(o-l)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(r-s)/f,this._x=(o+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(je(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+r*a+s*l-o*c,this._y=s*h+r*c+o*a-n*l,this._z=o*h+r*l+n*c-s*a,this._w=r*h-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=o*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(t=0,e=0,n=0){k.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*n),h=2*(a*e-o*s),u=2*(o*n-r*e);return this.x=e+c*l+r*u-a*h,this.y=n+c*h+a*l-o*u,this.z=s+c*u+o*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wr.copy(this).projectOnVector(t),this.sub(wr)}reflect(t){return this.sub(wr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(je(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const wr=new k,Fc=new co;class ki{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(An.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(An.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=An.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,An):An.fromBufferAttribute(o,r),An.applyMatrix4(t.matrixWorld),this.expandByPoint(An);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),po.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),po.copy(n.boundingBox)),po.applyMatrix4(t.matrixWorld),this.union(po)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,An),An.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zs),mo.subVectors(this.max,zs),Xi.subVectors(t.a,zs),Yi.subVectors(t.b,zs),qi.subVectors(t.c,zs),ni.subVectors(Yi,Xi),ii.subVectors(qi,Yi),yi.subVectors(Xi,qi);let e=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-yi.z,yi.y,ni.z,0,-ni.x,ii.z,0,-ii.x,yi.z,0,-yi.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-yi.y,yi.x,0];return!yr(e,Xi,Yi,qi,mo)||(e=[1,0,0,0,1,0,0,0,1],!yr(e,Xi,Yi,qi,mo))?!1:(go.crossVectors(ni,ii),e=[go.x,go.y,go.z],yr(e,Xi,Yi,qi,mo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,An).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(An).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Wn=[new k,new k,new k,new k,new k,new k,new k,new k],An=new k,po=new ki,Xi=new k,Yi=new k,qi=new k,ni=new k,ii=new k,yi=new k,zs=new k,mo=new k,go=new k,Si=new k;function yr(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){Si.fromArray(i,o);const a=s.x*Math.abs(Si.x)+s.y*Math.abs(Si.y)+s.z*Math.abs(Si.z),c=t.dot(Si),l=e.dot(Si),h=n.dot(Si);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Ku=new ki,Us=new k,Sr=new k;class lo{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Ku.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Us.subVectors(t,this.center);const e=Us.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Us,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Us.copy(t.center).add(Sr)),this.expandByPoint(Us.copy(t.center).sub(Sr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Xn=new k,Er=new k,xo=new k,si=new k,br=new k,_o=new k,Tr=new k;class mh{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Xn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xn.copy(this.origin).addScaledVector(this.direction,e),Xn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Er.copy(t).add(e).multiplyScalar(.5),xo.copy(e).sub(t).normalize(),si.copy(this.origin).sub(Er);const o=t.distanceTo(e)*.5,r=-this.direction.dot(xo),a=si.dot(this.direction),c=-si.dot(xo),l=si.lengthSq(),h=Math.abs(1-r*r);let u,d,f,g;if(h>0)if(u=r*c-a,d=r*a-c,g=o*h,u>=0)if(d>=-g)if(d<=g){const x=1/h;u*=x,d*=x,f=u*(u+r*d+2*a)+d*(r*u+d+2*c)+l}else d=o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*c)+l;else d=-o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-r*o+a)),d=u>0?-o:Math.min(Math.max(-o,-c),o),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-o,-c),o),f=d*(d+2*c)+l):(u=Math.max(0,-(r*o+a)),d=u>0?o:Math.min(Math.max(-o,-c),o),f=-u*u+d*(d+2*c)+l);else d=r>0?-o:o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Er).addScaledVector(xo,d),f}intersectSphere(t,e){Xn.subVectors(t.center,this.origin);const n=Xn.dot(this.direction),s=Xn.dot(Xn)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(o=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(o=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Xn)!==null}intersectTriangle(t,e,n,s,o){br.subVectors(e,t),_o.subVectors(n,t),Tr.crossVectors(br,_o);let r=this.direction.dot(Tr),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;si.subVectors(this.origin,t);const c=a*this.direction.dot(_o.crossVectors(si,_o));if(c<0)return null;const l=a*this.direction.dot(br.cross(si));if(l<0||c+l>r)return null;const h=-a*si.dot(Tr);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ie{constructor(t,e,n,s,o,r,a,c,l,h,u,d,f,g,x,p){Ie.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l,h,u,d,f,g,x,p)}set(t,e,n,s,o,r,a,c,l,h,u,d,f,g,x,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=o,m[5]=r,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ie().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Zi.setFromMatrixColumn(t,0).length(),o=1/Zi.setFromMatrixColumn(t,1).length(),r=1/Zi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const d=r*h,f=r*u,g=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=g+f*l,e[10]=r*c}else if(t.order==="YXZ"){const d=c*h,f=c*u,g=l*h,x=l*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=r*l,e[1]=r*u,e[5]=r*h,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=r*c}else if(t.order==="ZXY"){const d=c*h,f=c*u,g=l*h,x=l*u;e[0]=d-x*a,e[4]=-r*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*h,e[9]=x-d*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const d=r*h,f=r*u,g=a*h,x=a*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const d=r*c,f=r*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=r*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){const d=r*c,f=r*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=r*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($u,t,ju)}lookAt(t,e,n){const s=this.elements;return un.subVectors(t,e),un.lengthSq()===0&&(un.z=1),un.normalize(),oi.crossVectors(n,un),oi.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),oi.crossVectors(n,un)),oi.normalize(),vo.crossVectors(un,oi),s[0]=oi.x,s[4]=vo.x,s[8]=un.x,s[1]=oi.y,s[5]=vo.y,s[9]=un.y,s[2]=oi.z,s[6]=vo.z,s[10]=un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],p=n[10],m=n[14],w=n[3],M=n[7],_=n[11],P=n[15],A=s[0],C=s[4],R=s[8],y=s[12],v=s[1],b=s[5],D=s[9],L=s[13],N=s[2],F=s[6],U=s[10],J=s[14],V=s[3],xt=s[7],vt=s[11],Rt=s[15];return o[0]=r*A+a*v+c*N+l*V,o[4]=r*C+a*b+c*F+l*xt,o[8]=r*R+a*D+c*U+l*vt,o[12]=r*y+a*L+c*J+l*Rt,o[1]=h*A+u*v+d*N+f*V,o[5]=h*C+u*b+d*F+f*xt,o[9]=h*R+u*D+d*U+f*vt,o[13]=h*y+u*L+d*J+f*Rt,o[2]=g*A+x*v+p*N+m*V,o[6]=g*C+x*b+p*F+m*xt,o[10]=g*R+x*D+p*U+m*vt,o[14]=g*y+x*L+p*J+m*Rt,o[3]=w*A+M*v+_*N+P*V,o[7]=w*C+M*b+_*F+P*xt,o[11]=w*R+M*D+_*U+P*vt,o[15]=w*y+M*L+_*J+P*Rt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],p=t[11],m=t[15];return g*(+o*c*u-s*l*u-o*a*d+n*l*d+s*a*f-n*c*f)+x*(+e*c*f-e*l*d+o*r*d-s*r*f+s*l*h-o*c*h)+p*(+e*l*u-e*a*f-o*r*u+n*r*f+o*a*h-n*l*h)+m*(-s*a*h-e*c*u+e*a*d+s*r*u-n*r*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],p=t[14],m=t[15],w=u*p*l-x*d*l+x*c*f-a*p*f-u*c*m+a*d*m,M=g*d*l-h*p*l-g*c*f+r*p*f+h*c*m-r*d*m,_=h*x*l-g*u*l+g*a*f-r*x*f-h*a*m+r*u*m,P=g*u*c-h*x*c-g*a*d+r*x*d+h*a*p-r*u*p,A=e*w+n*M+s*_+o*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/A;return t[0]=w*C,t[1]=(x*d*o-u*p*o-x*s*f+n*p*f+u*s*m-n*d*m)*C,t[2]=(a*p*o-x*c*o+x*s*l-n*p*l-a*s*m+n*c*m)*C,t[3]=(u*c*o-a*d*o-u*s*l+n*d*l+a*s*f-n*c*f)*C,t[4]=M*C,t[5]=(h*p*o-g*d*o+g*s*f-e*p*f-h*s*m+e*d*m)*C,t[6]=(g*c*o-r*p*o-g*s*l+e*p*l+r*s*m-e*c*m)*C,t[7]=(r*d*o-h*c*o+h*s*l-e*d*l-r*s*f+e*c*f)*C,t[8]=_*C,t[9]=(g*u*o-h*x*o-g*n*f+e*x*f+h*n*m-e*u*m)*C,t[10]=(r*x*o-g*a*o+g*n*l-e*x*l-r*n*m+e*a*m)*C,t[11]=(h*a*o-r*u*o-h*n*l+e*u*l+r*n*f-e*a*f)*C,t[12]=P*C,t[13]=(h*x*s-g*u*s+g*n*d-e*x*d-h*n*p+e*u*p)*C,t[14]=(g*a*s-r*x*s-g*n*c+e*x*c+r*n*p-e*a*p)*C,t[15]=(r*u*s-h*a*s+h*n*c-e*u*c-r*n*d+e*a*d)*C,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,h=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*r,0,l*c-s*a,h*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,h=r+r,u=a+a,d=o*l,f=o*h,g=o*u,x=r*h,p=r*u,m=a*u,w=c*l,M=c*h,_=c*u,P=n.x,A=n.y,C=n.z;return s[0]=(1-(x+m))*P,s[1]=(f+_)*P,s[2]=(g-M)*P,s[3]=0,s[4]=(f-_)*A,s[5]=(1-(d+m))*A,s[6]=(p+w)*A,s[7]=0,s[8]=(g+M)*C,s[9]=(p-w)*C,s[10]=(1-(d+x))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=Zi.set(s[0],s[1],s[2]).length();const r=Zi.set(s[4],s[5],s[6]).length(),a=Zi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Cn.copy(this);const l=1/o,h=1/r,u=1/a;return Cn.elements[0]*=l,Cn.elements[1]*=l,Cn.elements[2]*=l,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=u,Cn.elements[9]*=u,Cn.elements[10]*=u,e.setFromRotationMatrix(Cn),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=Kn){const c=this.elements,l=2*o/(e-t),h=2*o/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let f,g;if(a===Kn)f=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===jo)f=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=Kn){const c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(r-o),d=(e+t)*l,f=(n+s)*h;let g,x;if(a===Kn)g=(r+o)*u,x=-2*u;else if(a===jo)g=o*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Zi=new k,Cn=new Ie,$u=new k(0,0,0),ju=new k(1,1,1),oi=new k,vo=new k,un=new k,Bc=new Ie,Hc=new co;class Hn{constructor(t=0,e=0,n=0,s=Hn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-je(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hc.setFromEuler(this),this.setFromQuaternion(Hc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Hn.DEFAULT_ORDER="XYZ";class hc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Qu=0;const kc=new k,Ji=new co,Yn=new Ie,Mo=new k,Ns=new k,td=new k,ed=new co,Gc=new k(1,0,0),Vc=new k(0,1,0),Wc=new k(0,0,1),Xc={type:"added"},nd={type:"removed"},Ki={type:"childadded",child:null},Ar={type:"childremoved",child:null};class Be extends Cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Be.DEFAULT_UP.clone();const t=new k,e=new Hn,n=new co,s=new k(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ie},normalMatrix:{value:new _e}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=Be.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.multiply(Ji),this}rotateOnWorldAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.premultiply(Ji),this}rotateX(t){return this.rotateOnAxis(Gc,t)}rotateY(t){return this.rotateOnAxis(Vc,t)}rotateZ(t){return this.rotateOnAxis(Wc,t)}translateOnAxis(t,e){return kc.copy(t).applyQuaternion(this.quaternion),this.position.add(kc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gc,t)}translateY(t){return this.translateOnAxis(Vc,t)}translateZ(t){return this.translateOnAxis(Wc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Mo.copy(t):Mo.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(Ns,Mo,this.up):Yn.lookAt(Mo,Ns,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),Ji.setFromRotationMatrix(Yn),this.quaternion.premultiply(Ji.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xc),Ki.child=t,this.dispatchEvent(Ki),Ki.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(nd),Ar.child=t,this.dispatchEvent(Ar),Ar.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xc),Ki.child=t,this.dispatchEvent(Ki),Ki.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,t,td),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,ed,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];o(t.shapes,u)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),u=r(t.shapes),d=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Be.DEFAULT_UP=new k(0,1,0);Be.DEFAULT_MATRIX_AUTO_UPDATE=!0;Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Rn=new k,qn=new k,Cr=new k,Zn=new k,$i=new k,ji=new k,Yc=new k,Rr=new k,Pr=new k,Ir=new k,Lr=new Ue,Dr=new Ue,zr=new Ue;class yn{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Rn.subVectors(t,e),s.cross(Rn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){Rn.subVectors(s,e),qn.subVectors(n,e),Cr.subVectors(t,e);const r=Rn.dot(Rn),a=Rn.dot(qn),c=Rn.dot(Cr),l=qn.dot(qn),h=qn.dot(Cr),u=r*l-a*a;if(u===0)return o.set(0,0,0),null;const d=1/u,f=(l*c-a*h)*d,g=(r*h-a*c)*d;return o.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(t,e,n,s,o,r,a,c){return this.getBarycoord(t,e,n,s,Zn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,Zn.x),c.addScaledVector(r,Zn.y),c.addScaledVector(a,Zn.z),c)}static getInterpolatedAttribute(t,e,n,s,o,r){return Lr.setScalar(0),Dr.setScalar(0),zr.setScalar(0),Lr.fromBufferAttribute(t,e),Dr.fromBufferAttribute(t,n),zr.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Lr,o.x),r.addScaledVector(Dr,o.y),r.addScaledVector(zr,o.z),r}static isFrontFacing(t,e,n,s){return Rn.subVectors(n,e),qn.subVectors(t,e),Rn.cross(qn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rn.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),Rn.cross(qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return yn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return yn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return yn.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return yn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return yn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;$i.subVectors(s,n),ji.subVectors(o,n),Rr.subVectors(t,n);const c=$i.dot(Rr),l=ji.dot(Rr);if(c<=0&&l<=0)return e.copy(n);Pr.subVectors(t,s);const h=$i.dot(Pr),u=ji.dot(Pr);if(h>=0&&u<=h)return e.copy(s);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return r=c/(c-h),e.copy(n).addScaledVector($i,r);Ir.subVectors(t,o);const f=$i.dot(Ir),g=ji.dot(Ir);if(g>=0&&f<=g)return e.copy(o);const x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(ji,a);const p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return Yc.subVectors(o,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Yc,a);const m=1/(p+x+d);return r=x*m,a=d*m,e.copy(n).addScaledVector($i,r).addScaledVector(ji,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const gh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},wo={h:0,s:0,l:0};function Ur(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class pe{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Te.workingColorSpace){return this.r=t,this.g=e,this.b=n,Te.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Te.workingColorSpace){if(t=Hu(t,1),e=je(e,0,1),n=je(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=Ur(r,o,t+1/3),this.g=Ur(r,o,t),this.b=Ur(r,o,t-1/3)}return Te.toWorkingColorSpace(this,s),this}setStyle(t,e=Pe){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){const n=gh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qn(t.r),this.g=Qn(t.g),this.b=Qn(t.b),this}copyLinearToSRGB(t){return this.r=ps(t.r),this.g=ps(t.g),this.b=ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return Te.fromWorkingColorSpace(en.copy(this),t),Math.round(je(en.r*255,0,255))*65536+Math.round(je(en.g*255,0,255))*256+Math.round(je(en.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Te.workingColorSpace){Te.fromWorkingColorSpace(en.copy(this),e);const n=en.r,s=en.g,o=en.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let c,l;const h=(a+r)/2;if(a===r)c=0,l=0;else{const u=r-a;switch(l=h<=.5?u/(r+a):u/(2-r-a),r){case n:c=(s-o)/u+(s<o?6:0);break;case s:c=(o-n)/u+2;break;case o:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Te.workingColorSpace){return Te.fromWorkingColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=Pe){Te.fromWorkingColorSpace(en.copy(this),t);const e=en.r,n=en.g,s=en.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ri),this.setHSL(ri.h+t,ri.s+e,ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ri),t.getHSL(wo);const n=_r(ri.h,wo.h,e),s=_r(ri.s,wo.s,e),o=_r(ri.l,wo.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const en=new pe;pe.NAMES=gh;let id=0;class Rs extends Cs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=jn(),this.name="",this.blending=ds,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sa,this.blendDst=oa,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vi,this.stencilZFail=Vi,this.stencilZPass=Vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ds&&(n.blending=this.blending),this.side!==xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==sa&&(n.blendSrc=this.blendSrc),this.blendDst!==oa&&(n.blendDst=this.blendDst),this.blendEquation!==Ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==vs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Vi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Vi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ps extends Rs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ve=new k,yo=new pt;class Ze{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ga,this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)yo.fromBufferAttribute(this,e),yo.applyMatrix3(t),this.setXY(e,yo.x,yo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Un(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ze(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Un(e,this.array)),e}setX(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Un(e,this.array)),e}setY(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Un(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Un(e,this.array)),e}setW(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array),o=ze(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ga&&(t.usage=this.usage),t}}class xh extends Ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class _h extends Ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class he extends Ze{constructor(t,e,n){super(new Float32Array(t),e,n)}}let sd=0;const vn=new Ie,Nr=new Be,Qi=new k,dn=new ki,Os=new ki,Ye=new k;class Le extends Cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(dh(t)?_h:xh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new _e().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,n){return vn.makeTranslation(t,e,n),this.applyMatrix4(vn),this}scale(t,e,n){return vn.makeScale(t,e,n),this.applyMatrix4(vn),this}lookAt(t){return Nr.lookAt(t),Nr.updateMatrix(),this.applyMatrix4(Nr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qi).negate(),this.translate(Qi.x,Qi.y,Qi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new he(n,3))}else{for(let n=0,s=e.count;n<s;n++){const o=t[n];e.setXYZ(n,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ki);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];dn.setFromBufferAttribute(o),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){const n=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Os.setFromBufferAttribute(a),this.morphTargetsRelative?(Ye.addVectors(dn.min,Os.min),dn.expandByPoint(Ye),Ye.addVectors(dn.max,Os.max),dn.expandByPoint(Ye)):(dn.expandByPoint(Os.min),dn.expandByPoint(Os.max))}dn.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)Ye.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(Ye));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ye.fromBufferAttribute(a,l),c&&(Qi.fromBufferAttribute(t,l),Ye.add(Qi)),s=Math.max(s,n.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ze(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new k,c[R]=new k;const l=new k,h=new k,u=new k,d=new pt,f=new pt,g=new pt,x=new k,p=new k;function m(R,y,v){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,v),d.fromBufferAttribute(o,R),f.fromBufferAttribute(o,y),g.fromBufferAttribute(o,v),h.sub(l),u.sub(l),f.sub(d),g.sub(d);const b=1/(f.x*g.y-g.x*f.y);isFinite(b)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(b),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(b),a[R].add(x),a[y].add(x),a[v].add(x),c[R].add(p),c[y].add(p),c[v].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let R=0,y=w.length;R<y;++R){const v=w[R],b=v.start,D=v.count;for(let L=b,N=b+D;L<N;L+=3)m(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const M=new k,_=new k,P=new k,A=new k;function C(R){P.fromBufferAttribute(s,R),A.copy(P);const y=a[R];M.copy(y),M.sub(P.multiplyScalar(P.dot(y))).normalize(),_.crossVectors(A,y);const b=_.dot(c[R])<0?-1:1;r.setXYZW(R,M.x,M.y,M.z,b)}for(let R=0,y=w.length;R<y;++R){const v=w[R],b=v.start,D=v.count;for(let L=b,N=b+D;L<N;L+=3)C(t.getX(L+0)),C(t.getX(L+1)),C(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new k,o=new k,r=new k,a=new k,c=new k,l=new k,h=new k,u=new k;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),x=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,x),r.fromBufferAttribute(e,p),h.subVectors(r,o),u.subVectors(s,o),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),o.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,o),u.subVectors(s,o),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ye.fromBufferAttribute(t,e),Ye.normalize(),t.setXYZ(e,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let f=0,g=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let m=0;m<h;m++)d[g++]=l[f++]}return new Ze(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Le,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const o=t.morphAttributes;for(const l in o){const h=[],u=o[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const qc=new Ie,Ei=new mh,So=new lo,Zc=new k,Eo=new k,bo=new k,To=new k,Or=new k,Ao=new k,Jc=new k,Co=new k;class E extends Be{constructor(t=new Le,e=new Ps){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Ao.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const h=a[c],u=o[c];h!==0&&(Or.fromBufferAttribute(u,t),r?Ao.addScaledVector(Or,h):Ao.addScaledVector(Or.sub(e),h))}e.add(Ao)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(o),Ei.copy(t.ray).recast(t.near),!(So.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(So,Zc)===null||Ei.origin.distanceToSquared(Zc)>(t.far-t.near)**2))&&(qc.copy(o).invert(),Ei.copy(t.ray).applyMatrix4(qc),!(n.boundingBox!==null&&Ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ei)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,d=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,x=d.length;g<x;g++){const p=d[g],m=r[p.materialIndex],w=Math.max(p.start,f.start),M=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let _=w,P=M;_<P;_+=3){const A=a.getX(_),C=a.getX(_+1),R=a.getX(_+2);s=Ro(this,m,t,n,l,h,u,A,C,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){const w=a.getX(p),M=a.getX(p+1),_=a.getX(p+2);s=Ro(this,r,t,n,l,h,u,w,M,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,x=d.length;g<x;g++){const p=d[g],m=r[p.materialIndex],w=Math.max(p.start,f.start),M=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let _=w,P=M;_<P;_+=3){const A=_,C=_+1,R=_+2;s=Ro(this,m,t,n,l,h,u,A,C,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){const w=p,M=p+1,_=p+2;s=Ro(this,r,t,n,l,h,u,w,M,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function od(i,t,e,n,s,o,r,a){let c;if(t.side===qe?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,t.side===xi,a),c===null)return null;Co.copy(a),Co.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Co);return l<e.near||l>e.far?null:{distance:l,point:Co.clone(),object:i}}function Ro(i,t,e,n,s,o,r,a,c,l){i.getVertexPosition(a,Eo),i.getVertexPosition(c,bo),i.getVertexPosition(l,To);const h=od(i,t,e,n,Eo,bo,To,Jc);if(h){const u=new k;yn.getBarycoord(Jc,Eo,bo,To,u),s&&(h.uv=yn.getInterpolatedAttribute(s,a,c,l,u,new pt)),o&&(h.uv1=yn.getInterpolatedAttribute(o,a,c,l,u,new pt)),r&&(h.normal=yn.getInterpolatedAttribute(r,a,c,l,u,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new k,materialIndex:0};yn.getNormal(Eo,bo,To,d.normal),h.face=d,h.barycoord=u}return h}class B extends Le{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,s,r,2),g("x","z","y",1,-1,t,n,-e,s,r,3),g("x","y","z",1,-1,t,e,n,s,o,4),g("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new he(l,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(u,2));function g(x,p,m,w,M,_,P,A,C,R,y){const v=_/C,b=P/R,D=_/2,L=P/2,N=A/2,F=C+1,U=R+1;let J=0,V=0;const xt=new k;for(let vt=0;vt<U;vt++){const Rt=vt*b-L;for(let Pt=0;Pt<F;Pt++){const qt=Pt*v-D;xt[x]=qt*w,xt[p]=Rt*M,xt[m]=N,l.push(xt.x,xt.y,xt.z),xt[x]=0,xt[p]=0,xt[m]=A>0?1:-1,h.push(xt.x,xt.y,xt.z),u.push(Pt/C),u.push(1-vt/R),J+=1}}for(let vt=0;vt<R;vt++)for(let Rt=0;Rt<C;Rt++){const Pt=d+Rt+F*vt,qt=d+Rt+F*(vt+1),it=d+(Rt+1)+F*(vt+1),at=d+(Rt+1)+F*vt;c.push(Pt,qt,at),c.push(qt,it,at),V+=6}a.addGroup(f,V,y),f+=V,d+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new B(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Es(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function an(i){const t={};for(let e=0;e<i.length;e++){const n=Es(i[e]);for(const s in n)t[s]=n[s]}return t}function rd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function vh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Te.workingColorSpace}const ad={clone:Es,merge:an};var cd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ld=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _i extends Rs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cd,this.fragmentShader=ld,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Es(t.uniforms),this.uniformsGroups=rd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Mh extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=Kn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ai=new k,Kc=new pt,$c=new pt;class fn extends Mh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Va*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(xr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Va*2*Math.atan(Math.tan(xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ai.x,ai.y).multiplyScalar(-t/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ai.x,ai.y).multiplyScalar(-t/ai.z)}getViewSize(t,e){return this.getViewBounds(t,Kc,$c),e.subVectors($c,Kc)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(xr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ts=-90,es=1;class hd extends Be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new fn(ts,es,t,e);s.layers=this.layers,this.add(s);const o=new fn(ts,es,t,e);o.layers=this.layers,this.add(o);const r=new fn(ts,es,t,e);r.layers=this.layers,this.add(r);const a=new fn(ts,es,t,e);a.layers=this.layers,this.add(a);const c=new fn(ts,es,t,e);c.layers=this.layers,this.add(c);const l=new fn(ts,es,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===jo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class wh extends sn{constructor(t,e,n,s,o,r,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ms,super(t,e,n,s,o,r,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ud extends Oi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new wh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:On}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new B(5,5,5),o=new _i({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:hi});o.uniforms.tEquirect.value=e;const r=new E(s,o),a=e.minFilter;return e.minFilter===zi&&(e.minFilter=On),new hd(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}const Fr=new k,dd=new k,fd=new _e;class Ci{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Fr.subVectors(n,e).cross(dd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Fr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||fd.getNormalMatrix(t),s=this.coplanarPoint(Fr).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const bi=new lo,Po=new k;class uc{constructor(t=new Ci,e=new Ci,n=new Ci,s=new Ci,o=new Ci,r=new Ci){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Kn){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],x=s[10],p=s[11],m=s[12],w=s[13],M=s[14],_=s[15];if(n[0].setComponents(c-o,d-l,p-f,_-m).normalize(),n[1].setComponents(c+o,d+l,p+f,_+m).normalize(),n[2].setComponents(c+r,d+h,p+g,_+w).normalize(),n[3].setComponents(c-r,d-h,p-g,_-w).normalize(),n[4].setComponents(c-a,d-u,p-x,_-M).normalize(),e===Kn)n[5].setComponents(c+a,d+u,p+x,_+M).normalize();else if(e===jo)n[5].setComponents(a,u,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bi)}intersectsSprite(t){return bi.center.set(0,0,0),bi.radius=.7071067811865476,bi.applyMatrix4(t.matrixWorld),this.intersectsSphere(bi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Po.x=s.normal.x>0?t.max.x:t.min.x,Po.y=s.normal.y>0?t.max.y:t.min.y,Po.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Po)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function yh(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function pd(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const x=u[f];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}class kn extends Le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],g=[],x=[],p=[];for(let m=0;m<h;m++){const w=m*d-r;for(let M=0;M<l;M++){const _=M*u-o;g.push(_,-w,0),x.push(0,0,1),p.push(M/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let w=0;w<a;w++){const M=w+l*m,_=w+l*(m+1),P=w+1+l*(m+1),A=w+1+l*m;f.push(M,_,A),f.push(_,P,A)}this.setIndex(f),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(x,3)),this.setAttribute("uv",new he(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kn(t.width,t.height,t.widthSegments,t.heightSegments)}}var md=`#ifdef USE_ALPHAHASH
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
}`,Me={alphahash_fragment:md,alphahash_pars_fragment:gd,alphamap_fragment:xd,alphamap_pars_fragment:_d,alphatest_fragment:vd,alphatest_pars_fragment:Md,aomap_fragment:wd,aomap_pars_fragment:yd,batching_pars_vertex:Sd,batching_vertex:Ed,begin_vertex:bd,beginnormal_vertex:Td,bsdfs:Ad,iridescence_fragment:Cd,bumpmap_pars_fragment:Rd,clipping_planes_fragment:Pd,clipping_planes_pars_fragment:Id,clipping_planes_pars_vertex:Ld,clipping_planes_vertex:Dd,color_fragment:zd,color_pars_fragment:Ud,color_pars_vertex:Nd,color_vertex:Od,common:Fd,cube_uv_reflection_fragment:Bd,defaultnormal_vertex:Hd,displacementmap_pars_vertex:kd,displacementmap_vertex:Gd,emissivemap_fragment:Vd,emissivemap_pars_fragment:Wd,colorspace_fragment:Xd,colorspace_pars_fragment:Yd,envmap_fragment:qd,envmap_common_pars_fragment:Zd,envmap_pars_fragment:Jd,envmap_pars_vertex:Kd,envmap_physical_pars_fragment:cf,envmap_vertex:$d,fog_vertex:jd,fog_pars_vertex:Qd,fog_fragment:tf,fog_pars_fragment:ef,gradientmap_pars_fragment:nf,lightmap_pars_fragment:sf,lights_lambert_fragment:of,lights_lambert_pars_fragment:rf,lights_pars_begin:af,lights_toon_fragment:lf,lights_toon_pars_fragment:hf,lights_phong_fragment:uf,lights_phong_pars_fragment:df,lights_physical_fragment:ff,lights_physical_pars_fragment:pf,lights_fragment_begin:mf,lights_fragment_maps:gf,lights_fragment_end:xf,logdepthbuf_fragment:_f,logdepthbuf_pars_fragment:vf,logdepthbuf_pars_vertex:Mf,logdepthbuf_vertex:wf,map_fragment:yf,map_pars_fragment:Sf,map_particle_fragment:Ef,map_particle_pars_fragment:bf,metalnessmap_fragment:Tf,metalnessmap_pars_fragment:Af,morphinstance_vertex:Cf,morphcolor_vertex:Rf,morphnormal_vertex:Pf,morphtarget_pars_vertex:If,morphtarget_vertex:Lf,normal_fragment_begin:Df,normal_fragment_maps:zf,normal_pars_fragment:Uf,normal_pars_vertex:Nf,normal_vertex:Of,normalmap_pars_fragment:Ff,clearcoat_normal_fragment_begin:Bf,clearcoat_normal_fragment_maps:Hf,clearcoat_pars_fragment:kf,iridescence_pars_fragment:Gf,opaque_fragment:Vf,packing:Wf,premultiplied_alpha_fragment:Xf,project_vertex:Yf,dithering_fragment:qf,dithering_pars_fragment:Zf,roughnessmap_fragment:Jf,roughnessmap_pars_fragment:Kf,shadowmap_pars_fragment:$f,shadowmap_pars_vertex:jf,shadowmap_vertex:Qf,shadowmask_pars_fragment:tp,skinbase_vertex:ep,skinning_pars_vertex:np,skinning_vertex:ip,skinnormal_vertex:sp,specularmap_fragment:op,specularmap_pars_fragment:rp,tonemapping_fragment:ap,tonemapping_pars_fragment:cp,transmission_fragment:lp,transmission_pars_fragment:hp,uv_pars_fragment:up,uv_pars_vertex:dp,uv_vertex:fp,worldpos_vertex:pp,background_vert:mp,background_frag:gp,backgroundCube_vert:xp,backgroundCube_frag:_p,cube_vert:vp,cube_frag:Mp,depth_vert:wp,depth_frag:yp,distanceRGBA_vert:Sp,distanceRGBA_frag:Ep,equirect_vert:bp,equirect_frag:Tp,linedashed_vert:Ap,linedashed_frag:Cp,meshbasic_vert:Rp,meshbasic_frag:Pp,meshlambert_vert:Ip,meshlambert_frag:Lp,meshmatcap_vert:Dp,meshmatcap_frag:zp,meshnormal_vert:Up,meshnormal_frag:Np,meshphong_vert:Op,meshphong_frag:Fp,meshphysical_vert:Bp,meshphysical_frag:Hp,meshtoon_vert:kp,meshtoon_frag:Gp,points_vert:Vp,points_frag:Wp,shadow_vert:Xp,shadow_frag:Yp,sprite_vert:qp,sprite_frag:Zp},Ht={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},envMapRotation:{value:new _e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},zn={basic:{uniforms:an([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:an([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new pe(0)}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:an([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:an([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:an([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new pe(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:an([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:an([Ht.points,Ht.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:an([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:an([Ht.common,Ht.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:an([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:an([Ht.sprite,Ht.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _e}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distanceRGBA:{uniforms:an([Ht.common,Ht.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distanceRGBA_vert,fragmentShader:Me.distanceRGBA_frag},shadow:{uniforms:an([Ht.lights,Ht.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};zn.physical={uniforms:an([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};const Io={r:0,b:0,g:0},Ti=new Hn,Jp=new Ie;function Kp(i,t,e,n,s,o,r){const a=new pe(0);let c=o===!0?0:1,l,h,u=null,d=0,f=null;function g(w){let M=w.isScene===!0?w.background:null;return M&&M.isTexture&&(M=(w.backgroundBlurriness>0?e:t).get(M)),M}function x(w){let M=!1;const _=g(w);_===null?m(a,c):_&&_.isColor&&(m(_,1),M=!0);const P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(w,M){const _=g(M);_&&(_.isCubeTexture||_.mapping===or)?(h===void 0&&(h=new E(new B(1,1,1),new _i({name:"BackgroundCubeMaterial",uniforms:Es(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ti.copy(M.backgroundRotation),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Jp.makeRotationFromEuler(Ti)),h.material.toneMapped=Te.getTransfer(_.colorSpace)!==De,(u!==_||d!==_.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new E(new kn(2,2),new _i({name:"BackgroundMaterial",uniforms:Es(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Te.getTransfer(_.colorSpace)!==De,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function m(w,M){w.getRGB(Io,vh(i)),n.buffers.color.setClear(Io.r,Io.g,Io.b,M,r)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),c=M,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,m(a,c)},render:x,addToRenderList:p}}function $p(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let o=s,r=!1;function a(v,b,D,L,N){let F=!1;const U=u(L,D,b);o!==U&&(o=U,l(o.object)),F=f(v,L,D,N),F&&g(v,L,D,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(F||r)&&(r=!1,_(v,b,D,L),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,b,D){const L=D.wireframe===!0;let N=n[v.id];N===void 0&&(N={},n[v.id]=N);let F=N[b.id];F===void 0&&(F={},N[b.id]=F);let U=F[L];return U===void 0&&(U=d(c()),F[L]=U),U}function d(v){const b=[],D=[],L=[];for(let N=0;N<e;N++)b[N]=0,D[N]=0,L[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:D,attributeDivisors:L,object:v,attributes:{},index:null}}function f(v,b,D,L){const N=o.attributes,F=b.attributes;let U=0;const J=D.getAttributes();for(const V in J)if(J[V].location>=0){const vt=N[V];let Rt=F[V];if(Rt===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(Rt=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(Rt=v.instanceColor)),vt===void 0||vt.attribute!==Rt||Rt&&vt.data!==Rt.data)return!0;U++}return o.attributesNum!==U||o.index!==L}function g(v,b,D,L){const N={},F=b.attributes;let U=0;const J=D.getAttributes();for(const V in J)if(J[V].location>=0){let vt=F[V];vt===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(vt=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(vt=v.instanceColor));const Rt={};Rt.attribute=vt,vt&&vt.data&&(Rt.data=vt.data),N[V]=Rt,U++}o.attributes=N,o.attributesNum=U,o.index=L}function x(){const v=o.newAttributes;for(let b=0,D=v.length;b<D;b++)v[b]=0}function p(v){m(v,0)}function m(v,b){const D=o.newAttributes,L=o.enabledAttributes,N=o.attributeDivisors;D[v]=1,L[v]===0&&(i.enableVertexAttribArray(v),L[v]=1),N[v]!==b&&(i.vertexAttribDivisor(v,b),N[v]=b)}function w(){const v=o.newAttributes,b=o.enabledAttributes;for(let D=0,L=b.length;D<L;D++)b[D]!==v[D]&&(i.disableVertexAttribArray(D),b[D]=0)}function M(v,b,D,L,N,F,U){U===!0?i.vertexAttribIPointer(v,b,D,N,F):i.vertexAttribPointer(v,b,D,L,N,F)}function _(v,b,D,L){x();const N=L.attributes,F=D.getAttributes(),U=b.defaultAttributeValues;for(const J in F){const V=F[J];if(V.location>=0){let xt=N[J];if(xt===void 0&&(J==="instanceMatrix"&&v.instanceMatrix&&(xt=v.instanceMatrix),J==="instanceColor"&&v.instanceColor&&(xt=v.instanceColor)),xt!==void 0){const vt=xt.normalized,Rt=xt.itemSize,Pt=t.get(xt);if(Pt===void 0)continue;const qt=Pt.buffer,it=Pt.type,at=Pt.bytesPerElement,gt=it===i.INT||it===i.UNSIGNED_INT||xt.gpuType===ic;if(xt.isInterleavedBufferAttribute){const ut=xt.data,ct=ut.stride,dt=xt.offset;if(ut.isInstancedInterleavedBuffer){for(let Mt=0;Mt<V.locationSize;Mt++)m(V.location+Mt,ut.meshPerAttribute);v.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Mt=0;Mt<V.locationSize;Mt++)p(V.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,qt);for(let Mt=0;Mt<V.locationSize;Mt++)M(V.location+Mt,Rt/V.locationSize,it,vt,ct*at,(dt+Rt/V.locationSize*Mt)*at,gt)}else{if(xt.isInstancedBufferAttribute){for(let ut=0;ut<V.locationSize;ut++)m(V.location+ut,xt.meshPerAttribute);v.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let ut=0;ut<V.locationSize;ut++)p(V.location+ut);i.bindBuffer(i.ARRAY_BUFFER,qt);for(let ut=0;ut<V.locationSize;ut++)M(V.location+ut,Rt/V.locationSize,it,vt,Rt*at,Rt/V.locationSize*ut*at,gt)}}else if(U!==void 0){const vt=U[J];if(vt!==void 0)switch(vt.length){case 2:i.vertexAttrib2fv(V.location,vt);break;case 3:i.vertexAttrib3fv(V.location,vt);break;case 4:i.vertexAttrib4fv(V.location,vt);break;default:i.vertexAttrib1fv(V.location,vt)}}}}w()}function P(){R();for(const v in n){const b=n[v];for(const D in b){const L=b[D];for(const N in L)h(L[N].object),delete L[N];delete b[D]}delete n[v]}}function A(v){if(n[v.id]===void 0)return;const b=n[v.id];for(const D in b){const L=b[D];for(const N in L)h(L[N].object),delete L[N];delete b[D]}delete n[v.id]}function C(v){for(const b in n){const D=n[b];if(D[v.id]===void 0)continue;const L=D[v.id];for(const N in L)h(L[N].object),delete L[N];delete D[v.id]}}function R(){y(),r=!0,o!==s&&(o=s,l(o.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:y,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:p,disableUnusedAttributes:w}}function jp(i,t,e){let n;function s(l){n=l}function o(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function r(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)r(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Qp(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(C){return!(C!==Ln&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const R=C===ao&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==ti&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Fn&&!R)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:w,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:P,maxSamples:A}}function t0(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new Ci,a=new _e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||o&&!p)o?h(null):l();else{const w=o?0:n,M=w*4;let _=m.clippingState||null;c.value=_,_=h(g,d,M,f);for(let P=0;P!==M;++P)_[P]=e[P];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const x=u!==null?u.length:0;let p=null;if(x!==0){if(p=c.value,g!==!0||p===null){const m=f+x*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,_=f;M!==x;++M,_+=4)r.copy(u[M]).applyMatrix4(w,a),r.normal.toArray(p,_),p[_+3]=r.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function e0(i){let t=new WeakMap;function e(r,a){return a===fa?r.mapping=Ms:a===pa&&(r.mapping=ws),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===fa||a===pa)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new ud(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}class Sh extends Mh{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ls=4,jc=[.125,.215,.35,.446,.526,.582],Li=20,Br=new Sh,Qc=new pe;let Hr=null,kr=0,Gr=0,Vr=!1;const Ri=(1+Math.sqrt(5))/2,ns=1/Ri,tl=[new k(-Ri,ns,0),new k(Ri,ns,0),new k(-ns,0,Ri),new k(ns,0,Ri),new k(0,Ri,-ns),new k(0,Ri,ns),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)];class el{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Hr=this._renderer.getRenderTarget(),kr=this._renderer.getActiveCubeFace(),Gr=this._renderer.getActiveMipmapLevel(),Vr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=il(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Hr,kr,Gr),this._renderer.xr.enabled=Vr,t.scissorTest=!1,Lo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ms||t.mapping===ws?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Hr=this._renderer.getRenderTarget(),kr=this._renderer.getActiveCubeFace(),Gr=this._renderer.getActiveMipmapLevel(),Vr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:On,minFilter:On,generateMipmaps:!1,type:ao,format:Ln,colorSpace:As,depthBuffer:!1},s=nl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nl(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=n0(o)),this._blurMaterial=i0(o,t,e)}return s}_compileMaterial(t){const e=new E(this._lodPlanes[0],t);this._renderer.compile(e,Br)}_sceneToCubeUV(t,e,n,s){const a=new fn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Qc),h.toneMapping=ui,h.autoClear=!1;const f=new Ps({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),g=new E(new B,f);let x=!1;const p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,x=!0):(f.color.copy(Qc),x=!0);for(let m=0;m<6;m++){const w=m%3;w===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):w===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));const M=this._cubeSize;Lo(s,w*M,m>2?M:0,M,M),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ms||t.mapping===ws;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=sl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=il());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new E(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;Lo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,Br)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=tl[(s-o-1)%tl.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new E(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*Li-1),x=o/g,p=isFinite(o)?1+Math.floor(h*x):Li;p>Li&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Li}`);const m=[];let w=0;for(let C=0;C<Li;++C){const R=C/x,y=Math.exp(-R*R/2);m.push(y),C===0?w+=y:C<p&&(w+=2*y)}for(let C=0;C<m.length;C++)m[C]=m[C]/w;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;const _=this._sizeLods[s],P=3*_*(s>M-ls?s-M+ls:0),A=4*(this._cubeSize-_);Lo(e,P,A,3*_,2*_),c.setRenderTarget(e),c.render(u,Br)}}function n0(i){const t=[],e=[],n=[];let s=i;const o=i-ls+1+jc.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>i-ls?c=jc[r-i+ls-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,p=2,m=1,w=new Float32Array(x*g*f),M=new Float32Array(p*g*f),_=new Float32Array(m*g*f);for(let A=0;A<f;A++){const C=A%3*2/3-1,R=A>2?0:-1,y=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];w.set(y,x*g*A),M.set(d,p*g*A);const v=[A,A,A,A,A,A];_.set(v,m*g*A)}const P=new Le;P.setAttribute("position",new Ze(w,x)),P.setAttribute("uv",new Ze(M,p)),P.setAttribute("faceIndex",new Ze(_,m)),t.push(P),s>ls&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function nl(i,t,e){const n=new Oi(i,t,e);return n.texture.mapping=or,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Lo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function i0(i,t,e){const n=new Float32Array(Li),s=new k(0,1,0);return new _i({name:"SphericalGaussianBlur",defines:{n:Li,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:dc(),fragmentShader:`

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
	`}function s0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===fa||c===pa,h=c===Ms||c===ws;if(l||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new el(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new el(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function o0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Xs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function r0(i,t,e,n){const s={},o=new WeakMap;function r(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const x=d.morphAttributes[g];for(let p=0,m=x.length;p<m;p++)t.remove(x[p])}d.removeEventListener("dispose",r),delete s[d.id];const f=o.get(d);f&&(t.remove(f),o.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const g in d)t.update(d[g],i.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const x=f[g];for(let p=0,m=x.length;p<m;p++)t.update(x[p],i.ARRAY_BUFFER)}}function l(u){const d=[],f=u.index,g=u.attributes.position;let x=0;if(f!==null){const w=f.array;x=f.version;for(let M=0,_=w.length;M<_;M+=3){const P=w[M+0],A=w[M+1],C=w[M+2];d.push(P,A,A,C,C,P)}}else if(g!==void 0){const w=g.array;x=g.version;for(let M=0,_=w.length/3-1;M<_;M+=3){const P=M+0,A=M+1,C=M+2;d.push(P,A,A,C,C,P)}}else return;const p=new(dh(d)?_h:xh)(d,1);p.version=x;const m=o.get(u);m&&t.remove(m),o.set(u,p)}function h(u){const d=o.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return o.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function a0(i,t,e){let n;function s(d){n=d}let o,r;function a(d){o=d.type,r=d.bytesPerElement}function c(d,f){i.drawElements(n,f,o,d*r),e.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,o,d*r,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];e.update(p,n,1)}function u(d,f,g,x){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)l(d[m]/r,f[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,o,d,0,x,0,g);let m=0;for(let w=0;w<g;w++)m+=f[w]*x[w];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function c0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function l0(i,t,e){const n=new WeakMap,s=new Ue;function o(r,a,c){const l=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let v=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",v)};var f=v;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],w=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),p===!0&&(_=3);let P=a.attributes.position.count*_,A=1;P>t.maxTextureSize&&(A=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const C=new Float32Array(P*A*4*u),R=new ph(C,P,A,u);R.type=Fn,R.needsUpdate=!0;const y=_*4;for(let b=0;b<u;b++){const D=m[b],L=w[b],N=M[b],F=P*A*4*b;for(let U=0;U<D.count;U++){const J=U*y;g===!0&&(s.fromBufferAttribute(D,U),C[F+J+0]=s.x,C[F+J+1]=s.y,C[F+J+2]=s.z,C[F+J+3]=0),x===!0&&(s.fromBufferAttribute(L,U),C[F+J+4]=s.x,C[F+J+5]=s.y,C[F+J+6]=s.z,C[F+J+7]=0),p===!0&&(s.fromBufferAttribute(N,U),C[F+J+8]=s.x,C[F+J+9]=s.y,C[F+J+10]=s.z,C[F+J+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new pt(P,A)},n.set(a,d),a.addEventListener("dispose",v)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let g=0;for(let p=0;p<l.length;p++)g+=l[p];const x=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:o}}function h0(i,t,e,n){let s=new WeakMap;function o(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}class Eh extends sn{constructor(t,e,n,s,o,r,a,c,l,h=fs){if(h!==fs&&h!==Ss)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===fs&&(n=Ni),n===void 0&&h===Ss&&(n=ys),super(null,s,o,r,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:mn,this.minFilter=c!==void 0?c:mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const bh=new sn,ol=new Eh(1,1),Th=new ph,Ah=new Ju,Ch=new wh,rl=[],al=[],cl=new Float32Array(16),ll=new Float32Array(9),hl=new Float32Array(4);function Is(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=rl[s];if(o===void 0&&(o=new Float32Array(s),rl[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function We(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Xe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ar(i,t){let e=al[t];e===void 0&&(e=new Int32Array(t),al[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function u0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function d0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2fv(this.addr,t),Xe(e,t)}}function f0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;i.uniform3fv(this.addr,t),Xe(e,t)}}function p0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4fv(this.addr,t),Xe(e,t)}}function m0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;hl.set(n),i.uniformMatrix2fv(this.addr,!1,hl),Xe(e,n)}}function g0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;ll.set(n),i.uniformMatrix3fv(this.addr,!1,ll),Xe(e,n)}}function x0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;cl.set(n),i.uniformMatrix4fv(this.addr,!1,cl),Xe(e,n)}}function _0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function v0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2iv(this.addr,t),Xe(e,t)}}function M0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3iv(this.addr,t),Xe(e,t)}}function w0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4iv(this.addr,t),Xe(e,t)}}function y0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function S0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2uiv(this.addr,t),Xe(e,t)}}function E0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3uiv(this.addr,t),Xe(e,t)}}function b0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4uiv(this.addr,t),Xe(e,t)}}function T0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(ol.compareFunction=uh,o=ol):o=bh,e.setTexture2D(t||o,s)}function A0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ah,s)}function C0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ch,s)}function R0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Th,s)}function P0(i){switch(i){case 5126:return u0;case 35664:return d0;case 35665:return f0;case 35666:return p0;case 35674:return m0;case 35675:return g0;case 35676:return x0;case 5124:case 35670:return _0;case 35667:case 35671:return v0;case 35668:case 35672:return M0;case 35669:case 35673:return w0;case 5125:return y0;case 36294:return S0;case 36295:return E0;case 36296:return b0;case 35678:case 36198:case 36298:case 36306:case 35682:return T0;case 35679:case 36299:case 36307:return A0;case 35680:case 36300:case 36308:case 36293:return C0;case 36289:case 36303:case 36311:case 36292:return R0}}function I0(i,t){i.uniform1fv(this.addr,t)}function L0(i,t){const e=Is(t,this.size,2);i.uniform2fv(this.addr,e)}function D0(i,t){const e=Is(t,this.size,3);i.uniform3fv(this.addr,e)}function z0(i,t){const e=Is(t,this.size,4);i.uniform4fv(this.addr,e)}function U0(i,t){const e=Is(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function N0(i,t){const e=Is(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function O0(i,t){const e=Is(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function F0(i,t){i.uniform1iv(this.addr,t)}function B0(i,t){i.uniform2iv(this.addr,t)}function H0(i,t){i.uniform3iv(this.addr,t)}function k0(i,t){i.uniform4iv(this.addr,t)}function G0(i,t){i.uniform1uiv(this.addr,t)}function V0(i,t){i.uniform2uiv(this.addr,t)}function W0(i,t){i.uniform3uiv(this.addr,t)}function X0(i,t){i.uniform4uiv(this.addr,t)}function Y0(i,t,e){const n=this.cache,s=t.length,o=ar(e,s);We(n,o)||(i.uniform1iv(this.addr,o),Xe(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||bh,o[r])}function q0(i,t,e){const n=this.cache,s=t.length,o=ar(e,s);We(n,o)||(i.uniform1iv(this.addr,o),Xe(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||Ah,o[r])}function Z0(i,t,e){const n=this.cache,s=t.length,o=ar(e,s);We(n,o)||(i.uniform1iv(this.addr,o),Xe(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||Ch,o[r])}function J0(i,t,e){const n=this.cache,s=t.length,o=ar(e,s);We(n,o)||(i.uniform1iv(this.addr,o),Xe(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Th,o[r])}function K0(i){switch(i){case 5126:return I0;case 35664:return L0;case 35665:return D0;case 35666:return z0;case 35674:return U0;case 35675:return N0;case 35676:return O0;case 5124:case 35670:return F0;case 35667:case 35671:return B0;case 35668:case 35672:return H0;case 35669:case 35673:return k0;case 5125:return G0;case 36294:return V0;case 36295:return W0;case 36296:return X0;case 35678:case 36198:case 36298:case 36306:case 35682:return Y0;case 35679:case 36299:case 36307:return q0;case 35680:case 36300:case 36308:case 36293:return Z0;case 36289:case 36303:case 36311:case 36292:return J0}}class $0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=P0(e.type)}}class j0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=K0(e.type)}}class Q0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const Wr=/(\w+)(\])?(\[|\.)?/g;function ul(i,t){i.seq.push(t),i.map[t.id]=t}function tm(i,t,e){const n=i.name,s=n.length;for(Wr.lastIndex=0;;){const o=Wr.exec(n),r=Wr.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){ul(e,l===void 0?new $0(a,i,t):new j0(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Q0(a),ul(e,u)),e=u}}}class Ko{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);tm(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function dl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const em=37297;let nm=0;function im(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const fl=new _e;function sm(i){Te._getMatrix(fl,Te.workingColorSpace,i);const t=`mat3( ${fl.elements.map(e=>e.toFixed(4))} )`;switch(Te.getTransfer(i)){case rr:return[t,"LinearTransferOETF"];case De:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function pl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+im(i.getShaderSource(t),r)}else return s}function om(i,t){const e=sm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function rm(i,t){let e;switch(t){case yu:e="Linear";break;case Su:e="Reinhard";break;case Eu:e="Cineon";break;case bu:e="ACESFilmic";break;case Au:e="AgX";break;case Cu:e="Neutral";break;case Tu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Do=new k;function am(){Te.getLuminanceCoefficients(Do);const i=Do.x.toFixed(4),t=Do.y.toFixed(4),e=Do.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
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
#define LOW_PRECISION`),t}function gm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===$l?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===jl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Jn&&(t="SHADOWMAP_TYPE_VSM"),t}function xm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ms:case ws:t="ENVMAP_TYPE_CUBE";break;case or:t="ENVMAP_TYPE_CUBE_UV";break}return t}function _m(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ws:t="ENVMAP_MODE_REFRACTION";break}return t}function vm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ql:t="ENVMAP_BLENDING_MULTIPLY";break;case Mu:t="ENVMAP_BLENDING_MIX";break;case wu:t="ENVMAP_BLENDING_ADD";break}return t}function Mm(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function wm(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=gm(e),l=xm(e),h=_m(e),u=vm(e),d=Mm(e),f=cm(e),g=lm(o),x=s.createProgram();let p,m,w=e.glslVersion?"#version "+e.glslVersion+`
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
`+m);const M=w+p+r,_=w+m+a,P=dl(s,s.VERTEX_SHADER,M),A=dl(s,s.FRAGMENT_SHADER,_);s.attachShader(x,P),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(b){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(x).trim(),L=s.getShaderInfoLog(P).trim(),N=s.getShaderInfoLog(A).trim();let F=!0,U=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,P,A);else{const J=pl(s,P,"vertex"),V=pl(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+D+`
`+J+`
`+V)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(L===""||N==="")&&(U=!1);U&&(b.diagnostics={runnable:F,programLog:D,vertexShader:{log:L,prefix:p},fragmentShader:{log:N,prefix:m}})}s.deleteShader(P),s.deleteShader(A),R=new Ko(s,x),y=hm(s,x)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let y;this.getAttributes=function(){return y===void 0&&C(this),y};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,em)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=nm++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=A,this}let ym=0;class Sm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Em(t),e.set(t,n)),n}}class Em{constructor(t){this.id=ym++,this.code=t,this.usedTimes=0}}function bm(i,t,e,n,s,o,r){const a=new hc,c=new Sm,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,v,b,D,L){const N=D.fog,F=L.geometry,U=y.isMeshStandardMaterial?D.environment:null,J=(y.isMeshStandardMaterial?e:t).get(y.envMap||U),V=J&&J.mapping===or?J.image.height:null,xt=g[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const vt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Rt=vt!==void 0?vt.length:0;let Pt=0;F.morphAttributes.position!==void 0&&(Pt=1),F.morphAttributes.normal!==void 0&&(Pt=2),F.morphAttributes.color!==void 0&&(Pt=3);let qt,it,at,gt;if(xt){const st=zn[xt];qt=st.vertexShader,it=st.fragmentShader}else qt=y.vertexShader,it=y.fragmentShader,c.update(y),at=c.getVertexShaderID(y),gt=c.getFragmentShaderID(y);const ut=i.getRenderTarget(),ct=i.state.buffers.depth.getReversed(),dt=L.isInstancedMesh===!0,Mt=L.isBatchedMesh===!0,It=!!y.map,H=!!y.matcap,q=!!J,z=!!y.aoMap,yt=!!y.lightMap,rt=!!y.bumpMap,Et=!!y.normalMap,ht=!!y.displacementMap,Lt=!!y.emissiveMap,At=!!y.metalnessMap,I=!!y.roughnessMap,S=y.anisotropy>0,W=y.clearcoat>0,et=y.dispersion>0,mt=y.iridescence>0,nt=y.sheen>0,zt=y.transmission>0,Ct=S&&!!y.anisotropyMap,Ut=W&&!!y.clearcoatMap,me=W&&!!y.clearcoatNormalMap,bt=W&&!!y.clearcoatRoughnessMap,Zt=mt&&!!y.iridescenceMap,oe=mt&&!!y.iridescenceThicknessMap,ce=nt&&!!y.sheenColorMap,kt=nt&&!!y.sheenRoughnessMap,ge=!!y.specularMap,le=!!y.specularColorMap,Se=!!y.specularIntensityMap,Z=zt&&!!y.transmissionMap,Ot=zt&&!!y.thicknessMap,lt=!!y.gradientMap,wt=!!y.alphaMap,Ft=y.alphaTest>0,O=!!y.alphaHash,Q=!!y.extensions;let tt=ui;y.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(tt=i.toneMapping);const ot={shaderID:xt,shaderType:y.type,shaderName:y.name,vertexShader:qt,fragmentShader:it,defines:y.defines,customVertexShaderID:at,customFragmentShaderID:gt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:Mt,batchingColor:Mt&&L._colorsTexture!==null,instancing:dt,instancingColor:dt&&L.instanceColor!==null,instancingMorph:dt&&L.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ut===null?i.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:As,alphaToCoverage:!!y.alphaToCoverage,map:It,matcap:H,envMap:q,envMapMode:q&&J.mapping,envMapCubeUVHeight:V,aoMap:z,lightMap:yt,bumpMap:rt,normalMap:Et,displacementMap:d&&ht,emissiveMap:Lt,normalMapObjectSpace:Et&&y.normalMapType===Lu,normalMapTangentSpace:Et&&y.normalMapType===hh,metalnessMap:At,roughnessMap:I,anisotropy:S,anisotropyMap:Ct,clearcoat:W,clearcoatMap:Ut,clearcoatNormalMap:me,clearcoatRoughnessMap:bt,dispersion:et,iridescence:mt,iridescenceMap:Zt,iridescenceThicknessMap:oe,sheen:nt,sheenColorMap:ce,sheenRoughnessMap:kt,specularMap:ge,specularColorMap:le,specularIntensityMap:Se,transmission:zt,transmissionMap:Z,thicknessMap:Ot,gradientMap:lt,opaque:y.transparent===!1&&y.blending===ds&&y.alphaToCoverage===!1,alphaMap:wt,alphaTest:Ft,alphaHash:O,combine:y.combine,mapUv:It&&x(y.map.channel),aoMapUv:z&&x(y.aoMap.channel),lightMapUv:yt&&x(y.lightMap.channel),bumpMapUv:rt&&x(y.bumpMap.channel),normalMapUv:Et&&x(y.normalMap.channel),displacementMapUv:ht&&x(y.displacementMap.channel),emissiveMapUv:Lt&&x(y.emissiveMap.channel),metalnessMapUv:At&&x(y.metalnessMap.channel),roughnessMapUv:I&&x(y.roughnessMap.channel),anisotropyMapUv:Ct&&x(y.anisotropyMap.channel),clearcoatMapUv:Ut&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:me&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Zt&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:kt&&x(y.sheenRoughnessMap.channel),specularMapUv:ge&&x(y.specularMap.channel),specularColorMapUv:le&&x(y.specularColorMap.channel),specularIntensityMapUv:Se&&x(y.specularIntensityMap.channel),transmissionMapUv:Z&&x(y.transmissionMap.channel),thicknessMapUv:Ot&&x(y.thicknessMap.channel),alphaMapUv:wt&&x(y.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Et||S),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!F.attributes.uv&&(It||wt),fog:!!N,useFog:y.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ct,skinning:L.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Rt,morphTextureStride:Pt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&b.length>0,shadowMapType:i.shadowMap.type,toneMapping:tt,decodeVideoTexture:It&&y.map.isVideoTexture===!0&&Te.getTransfer(y.map.colorSpace)===De,decodeVideoTextureEmissive:Lt&&y.emissiveMap.isVideoTexture===!0&&Te.getTransfer(y.emissiveMap.colorSpace)===De,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ce,flipSided:y.side===qe,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Q&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Q&&y.extensions.multiDraw===!0||Mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ot.vertexUv1s=l.has(1),ot.vertexUv2s=l.has(2),ot.vertexUv3s=l.has(3),l.clear(),ot}function m(y){const v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(const b in y.defines)v.push(b),v.push(y.defines[b]);return y.isRawShaderMaterial===!1&&(w(v,y),M(v,y),v.push(i.outputColorSpace)),v.push(y.customProgramCacheKey),v.join()}function w(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function M(y,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),y.push(a.mask)}function _(y){const v=g[y.type];let b;if(v){const D=zn[v];b=ad.clone(D.uniforms)}else b=y.uniforms;return b}function P(y,v){let b;for(let D=0,L=h.length;D<L;D++){const N=h[D];if(N.cacheKey===v){b=N,++b.usedTimes;break}}return b===void 0&&(b=new wm(i,v,y,o),h.push(b)),b}function A(y){if(--y.usedTimes===0){const v=h.indexOf(y);h[v]=h[h.length-1],h.pop(),y.destroy()}}function C(y){c.remove(y)}function R(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:_,acquireProgram:P,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:R}}function Tm(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function Am(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function vl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ml(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(u,d,f,g,x,p){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},i[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=x,m.group=p),t++,m}function a(u,d,f,g,x,p){const m=r(u,d,f,g,x,p);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function c(u,d,f,g,x,p){const m=r(u,d,f,g,x,p);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function l(u,d){e.length>1&&e.sort(u||Am),n.length>1&&n.sort(d||vl),s.length>1&&s.sort(d||vl)}function h(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:h,sort:l}}function Cm(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new Ml,i.set(n,[r])):s>=o.length?(r=new Ml,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function Rm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new pe};break;case"SpotLight":e={position:new k,direction:new k,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new pe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":e={color:new pe,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function Pm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Im=0;function Lm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Dm(i){const t=new Rm,e=Pm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);const s=new k,o=new Ie,r=new Ie;function a(l){let h=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,g=0,x=0,p=0,m=0,w=0,M=0,_=0,P=0,A=0,C=0;l.sort(Lm);for(let y=0,v=l.length;y<v;y++){const b=l[y],D=b.color,L=b.intensity,N=b.distance,F=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)h+=D.r*L,u+=D.g*L,d+=D.b*L;else if(b.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(b.sh.coefficients[U],L);C++}else if(b.isDirectionalLight){const U=t.get(b);if(U.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const J=b.shadow,V=e.get(b);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=F,n.directionalShadowMatrix[f]=b.shadow.matrix,w++}n.directional[f]=U,f++}else if(b.isSpotLight){const U=t.get(b);U.position.setFromMatrixPosition(b.matrixWorld),U.color.copy(D).multiplyScalar(L),U.distance=N,U.coneCos=Math.cos(b.angle),U.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),U.decay=b.decay,n.spot[x]=U;const J=b.shadow;if(b.map&&(n.spotLightMap[P]=b.map,P++,J.updateMatrices(b),b.castShadow&&A++),n.spotLightMatrix[x]=J.matrix,b.castShadow){const V=e.get(b);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=F,_++}x++}else if(b.isRectAreaLight){const U=t.get(b);U.color.copy(D).multiplyScalar(L),U.halfWidth.set(b.width*.5,0,0),U.halfHeight.set(0,b.height*.5,0),n.rectArea[p]=U,p++}else if(b.isPointLight){const U=t.get(b);if(U.color.copy(b.color).multiplyScalar(b.intensity),U.distance=b.distance,U.decay=b.decay,b.castShadow){const J=b.shadow,V=e.get(b);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,V.shadowCameraNear=J.camera.near,V.shadowCameraFar=J.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=b.shadow.matrix,M++}n.point[g]=U,g++}else if(b.isHemisphereLight){const U=t.get(b);U.skyColor.copy(b.color).multiplyScalar(L),U.groundColor.copy(b.groundColor).multiplyScalar(L),n.hemi[m]=U,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ht.LTC_FLOAT_1,n.rectAreaLTC2=Ht.LTC_FLOAT_2):(n.rectAreaLTC1=Ht.LTC_HALF_1,n.rectAreaLTC2=Ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==p||R.hemiLength!==m||R.numDirectionalShadows!==w||R.numPointShadows!==M||R.numSpotShadows!==_||R.numSpotMaps!==P||R.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+P-A,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,R.directionalLength=f,R.pointLength=g,R.spotLength=x,R.rectAreaLength=p,R.hemiLength=m,R.numDirectionalShadows=w,R.numPointShadows=M,R.numSpotShadows=_,R.numSpotMaps=P,R.numLightProbes=C,n.version=Im++)}function c(l,h){let u=0,d=0,f=0,g=0,x=0;const p=h.matrixWorldInverse;for(let m=0,w=l.length;m<w;m++){const M=l[m];if(M.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),u++}else if(M.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),f++}else if(M.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),r.identity(),o.copy(M.matrixWorld),o.premultiply(p),r.extractRotation(o),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(p),x++}}}return{setup:a,setupView:c,state:n}}function wl(i){const t=new Dm(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function zm(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new wl(i),t.set(s,[a])):o>=r.length?(a=new wl(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class Um extends Rs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Pu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Nm extends Rs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Om=`void main() {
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
}`;function Bm(i,t,e){let n=new uc;const s=new pt,o=new pt,r=new Ue,a=new Um({depthPacking:Iu}),c=new Nm,l={},h=e.maxTextureSize,u={[xi]:qe,[qe]:xi,[Ce]:Ce},d=new _i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:Om,fragmentShader:Fm}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Le;g.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new E(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$l;let m=this.type;this.render=function(A,C,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;const y=i.getRenderTarget(),v=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),D=i.state;D.setBlending(hi),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const L=m!==Jn&&this.type===Jn,N=m===Jn&&this.type!==Jn;for(let F=0,U=A.length;F<U;F++){const J=A[F],V=J.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const xt=V.getFrameExtents();if(s.multiply(xt),o.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/xt.x),s.x=o.x*xt.x,V.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/xt.y),s.y=o.y*xt.y,V.mapSize.y=o.y)),V.map===null||L===!0||N===!0){const Rt=this.type!==Jn?{minFilter:mn,magFilter:mn}:{};V.map!==null&&V.map.dispose(),V.map=new Oi(s.x,s.y,Rt),V.map.texture.name=J.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const vt=V.getViewportCount();for(let Rt=0;Rt<vt;Rt++){const Pt=V.getViewport(Rt);r.set(o.x*Pt.x,o.y*Pt.y,o.x*Pt.z,o.y*Pt.w),D.viewport(r),V.updateMatrices(J,Rt),n=V.getFrustum(),_(C,R,V.camera,J,this.type)}V.isPointLightShadow!==!0&&this.type===Jn&&w(V,R),V.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(y,v,b)};function w(A,C){const R=t.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Oi(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(C,null,R,d,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(C,null,R,f,x,null)}function M(A,C,R,y){let v=null;const b=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(b!==void 0)v=b;else if(v=R.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const D=v.uuid,L=C.uuid;let N=l[D];N===void 0&&(N={},l[D]=N);let F=N[L];F===void 0&&(F=v.clone(),N[L]=F,C.addEventListener("dispose",P)),v=F}if(v.visible=C.visible,v.wireframe=C.wireframe,y===Jn?v.side=C.shadowSide!==null?C.shadowSide:C.side:v.side=C.shadowSide!==null?C.shadowSide:u[C.side],v.alphaMap=C.alphaMap,v.alphaTest=C.alphaTest,v.map=C.map,v.clipShadows=C.clipShadows,v.clippingPlanes=C.clippingPlanes,v.clipIntersection=C.clipIntersection,v.displacementMap=C.displacementMap,v.displacementScale=C.displacementScale,v.displacementBias=C.displacementBias,v.wireframeLinewidth=C.wireframeLinewidth,v.linewidth=C.linewidth,R.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const D=i.properties.get(v);D.light=R}return v}function _(A,C,R,y,v){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===Jn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);const L=t.update(A),N=A.material;if(Array.isArray(N)){const F=L.groups;for(let U=0,J=F.length;U<J;U++){const V=F[U],xt=N[V.materialIndex];if(xt&&xt.visible){const vt=M(A,xt,y,v);A.onBeforeShadow(i,A,C,R,L,vt,V),i.renderBufferDirect(R,null,L,vt,A,V),A.onAfterShadow(i,A,C,R,L,vt,V)}}}else if(N.visible){const F=M(A,N,y,v);A.onBeforeShadow(i,A,C,R,L,F,null),i.renderBufferDirect(R,null,L,F,A,null),A.onAfterShadow(i,A,C,R,L,F,null)}}const D=A.children;for(let L=0,N=D.length;L<N;L++)_(D[L],C,R,y,v)}function P(A){A.target.removeEventListener("dispose",P);for(const R in l){const y=l[R],v=A.target.uuid;v in y&&(y[v].dispose(),delete y[v])}}}const Hm={[ra]:aa,[ca]:ua,[la]:da,[vs]:ha,[aa]:ra,[ua]:ca,[da]:la,[ha]:vs};function km(i,t){function e(){let Z=!1;const Ot=new Ue;let lt=null;const wt=new Ue(0,0,0,0);return{setMask:function(Ft){lt!==Ft&&!Z&&(i.colorMask(Ft,Ft,Ft,Ft),lt=Ft)},setLocked:function(Ft){Z=Ft},setClear:function(Ft,O,Q,tt,ot){ot===!0&&(Ft*=tt,O*=tt,Q*=tt),Ot.set(Ft,O,Q,tt),wt.equals(Ot)===!1&&(i.clearColor(Ft,O,Q,tt),wt.copy(Ot))},reset:function(){Z=!1,lt=null,wt.set(-1,0,0,0)}}}function n(){let Z=!1,Ot=!1,lt=null,wt=null,Ft=null;return{setReversed:function(O){if(Ot!==O){const Q=t.get("EXT_clip_control");Ot?Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.ZERO_TO_ONE_EXT):Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.NEGATIVE_ONE_TO_ONE_EXT);const tt=Ft;Ft=null,this.setClear(tt)}Ot=O},getReversed:function(){return Ot},setTest:function(O){O?ut(i.DEPTH_TEST):ct(i.DEPTH_TEST)},setMask:function(O){lt!==O&&!Z&&(i.depthMask(O),lt=O)},setFunc:function(O){if(Ot&&(O=Hm[O]),wt!==O){switch(O){case ra:i.depthFunc(i.NEVER);break;case aa:i.depthFunc(i.ALWAYS);break;case ca:i.depthFunc(i.LESS);break;case vs:i.depthFunc(i.LEQUAL);break;case la:i.depthFunc(i.EQUAL);break;case ha:i.depthFunc(i.GEQUAL);break;case ua:i.depthFunc(i.GREATER);break;case da:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}wt=O}},setLocked:function(O){Z=O},setClear:function(O){Ft!==O&&(Ot&&(O=1-O),i.clearDepth(O),Ft=O)},reset:function(){Z=!1,lt=null,wt=null,Ft=null,Ot=!1}}}function s(){let Z=!1,Ot=null,lt=null,wt=null,Ft=null,O=null,Q=null,tt=null,ot=null;return{setTest:function(st){Z||(st?ut(i.STENCIL_TEST):ct(i.STENCIL_TEST))},setMask:function(st){Ot!==st&&!Z&&(i.stencilMask(st),Ot=st)},setFunc:function(st,St,te){(lt!==st||wt!==St||Ft!==te)&&(i.stencilFunc(st,St,te),lt=st,wt=St,Ft=te)},setOp:function(st,St,te){(O!==st||Q!==St||tt!==te)&&(i.stencilOp(st,St,te),O=st,Q=St,tt=te)},setLocked:function(st){Z=st},setClear:function(st){ot!==st&&(i.clearStencil(st),ot=st)},reset:function(){Z=!1,Ot=null,lt=null,wt=null,Ft=null,O=null,Q=null,tt=null,ot=null}}}const o=new e,r=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,x=!1,p=null,m=null,w=null,M=null,_=null,P=null,A=null,C=new pe(0,0,0),R=0,y=!1,v=null,b=null,D=null,L=null,N=null;const F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,J=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(V)[1]),U=J>=1):V.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),U=J>=2);let xt=null,vt={};const Rt=i.getParameter(i.SCISSOR_BOX),Pt=i.getParameter(i.VIEWPORT),qt=new Ue().fromArray(Rt),it=new Ue().fromArray(Pt);function at(Z,Ot,lt,wt){const Ft=new Uint8Array(4),O=i.createTexture();i.bindTexture(Z,O),i.texParameteri(Z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Q=0;Q<lt;Q++)Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?i.texImage3D(Ot,0,i.RGBA,1,1,wt,0,i.RGBA,i.UNSIGNED_BYTE,Ft):i.texImage2D(Ot+Q,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ft);return O}const gt={};gt[i.TEXTURE_2D]=at(i.TEXTURE_2D,i.TEXTURE_2D,1),gt[i.TEXTURE_CUBE_MAP]=at(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[i.TEXTURE_2D_ARRAY]=at(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),gt[i.TEXTURE_3D]=at(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),ut(i.DEPTH_TEST),r.setFunc(vs),rt(!1),Et(Tc),ut(i.CULL_FACE),z(hi);function ut(Z){h[Z]!==!0&&(i.enable(Z),h[Z]=!0)}function ct(Z){h[Z]!==!1&&(i.disable(Z),h[Z]=!1)}function dt(Z,Ot){return u[Z]!==Ot?(i.bindFramebuffer(Z,Ot),u[Z]=Ot,Z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Ot),Z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Ot),!0):!1}function Mt(Z,Ot){let lt=f,wt=!1;if(Z){lt=d.get(Ot),lt===void 0&&(lt=[],d.set(Ot,lt));const Ft=Z.textures;if(lt.length!==Ft.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let O=0,Q=Ft.length;O<Q;O++)lt[O]=i.COLOR_ATTACHMENT0+O;lt.length=Ft.length,wt=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,wt=!0);wt&&i.drawBuffers(lt)}function It(Z){return g!==Z?(i.useProgram(Z),g=Z,!0):!1}const H={[Ii]:i.FUNC_ADD,[iu]:i.FUNC_SUBTRACT,[su]:i.FUNC_REVERSE_SUBTRACT};H[ou]=i.MIN,H[ru]=i.MAX;const q={[au]:i.ZERO,[cu]:i.ONE,[lu]:i.SRC_COLOR,[sa]:i.SRC_ALPHA,[mu]:i.SRC_ALPHA_SATURATE,[fu]:i.DST_COLOR,[uu]:i.DST_ALPHA,[hu]:i.ONE_MINUS_SRC_COLOR,[oa]:i.ONE_MINUS_SRC_ALPHA,[pu]:i.ONE_MINUS_DST_COLOR,[du]:i.ONE_MINUS_DST_ALPHA,[gu]:i.CONSTANT_COLOR,[xu]:i.ONE_MINUS_CONSTANT_COLOR,[_u]:i.CONSTANT_ALPHA,[vu]:i.ONE_MINUS_CONSTANT_ALPHA};function z(Z,Ot,lt,wt,Ft,O,Q,tt,ot,st){if(Z===hi){x===!0&&(ct(i.BLEND),x=!1);return}if(x===!1&&(ut(i.BLEND),x=!0),Z!==nu){if(Z!==p||st!==y){if((m!==Ii||_!==Ii)&&(i.blendEquation(i.FUNC_ADD),m=Ii,_=Ii),st)switch(Z){case ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ac:i.blendFunc(i.ONE,i.ONE);break;case Cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}else switch(Z){case ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ac:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}w=null,M=null,P=null,A=null,C.set(0,0,0),R=0,p=Z,y=st}return}Ft=Ft||Ot,O=O||lt,Q=Q||wt,(Ot!==m||Ft!==_)&&(i.blendEquationSeparate(H[Ot],H[Ft]),m=Ot,_=Ft),(lt!==w||wt!==M||O!==P||Q!==A)&&(i.blendFuncSeparate(q[lt],q[wt],q[O],q[Q]),w=lt,M=wt,P=O,A=Q),(tt.equals(C)===!1||ot!==R)&&(i.blendColor(tt.r,tt.g,tt.b,ot),C.copy(tt),R=ot),p=Z,y=!1}function yt(Z,Ot){Z.side===Ce?ct(i.CULL_FACE):ut(i.CULL_FACE);let lt=Z.side===qe;Ot&&(lt=!lt),rt(lt),Z.blending===ds&&Z.transparent===!1?z(hi):z(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),r.setFunc(Z.depthFunc),r.setTest(Z.depthTest),r.setMask(Z.depthWrite),o.setMask(Z.colorWrite);const wt=Z.stencilWrite;a.setTest(wt),wt&&(a.setMask(Z.stencilWriteMask),a.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),a.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),Lt(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(Z){v!==Z&&(Z?i.frontFace(i.CW):i.frontFace(i.CCW),v=Z)}function Et(Z){Z!==tu?(ut(i.CULL_FACE),Z!==b&&(Z===Tc?i.cullFace(i.BACK):Z===eu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ct(i.CULL_FACE),b=Z}function ht(Z){Z!==D&&(U&&i.lineWidth(Z),D=Z)}function Lt(Z,Ot,lt){Z?(ut(i.POLYGON_OFFSET_FILL),(L!==Ot||N!==lt)&&(i.polygonOffset(Ot,lt),L=Ot,N=lt)):ct(i.POLYGON_OFFSET_FILL)}function At(Z){Z?ut(i.SCISSOR_TEST):ct(i.SCISSOR_TEST)}function I(Z){Z===void 0&&(Z=i.TEXTURE0+F-1),xt!==Z&&(i.activeTexture(Z),xt=Z)}function S(Z,Ot,lt){lt===void 0&&(xt===null?lt=i.TEXTURE0+F-1:lt=xt);let wt=vt[lt];wt===void 0&&(wt={type:void 0,texture:void 0},vt[lt]=wt),(wt.type!==Z||wt.texture!==Ot)&&(xt!==lt&&(i.activeTexture(lt),xt=lt),i.bindTexture(Z,Ot||gt[Z]),wt.type=Z,wt.texture=Ot)}function W(){const Z=vt[xt];Z!==void 0&&Z.type!==void 0&&(i.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function et(){try{i.compressedTexImage2D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function mt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function nt(){try{i.texSubImage2D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function zt(){try{i.texSubImage3D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Ct(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Ut(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function me(){try{i.texStorage2D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function bt(){try{i.texStorage3D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Zt(){try{i.texImage2D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function oe(){try{i.texImage3D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ce(Z){qt.equals(Z)===!1&&(i.scissor(Z.x,Z.y,Z.z,Z.w),qt.copy(Z))}function kt(Z){it.equals(Z)===!1&&(i.viewport(Z.x,Z.y,Z.z,Z.w),it.copy(Z))}function ge(Z,Ot){let lt=l.get(Ot);lt===void 0&&(lt=new WeakMap,l.set(Ot,lt));let wt=lt.get(Z);wt===void 0&&(wt=i.getUniformBlockIndex(Ot,Z.name),lt.set(Z,wt))}function le(Z,Ot){const wt=l.get(Ot).get(Z);c.get(Ot)!==wt&&(i.uniformBlockBinding(Ot,wt,Z.__bindingPointIndex),c.set(Ot,wt))}function Se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},xt=null,vt={},u={},d=new WeakMap,f=[],g=null,x=!1,p=null,m=null,w=null,M=null,_=null,P=null,A=null,C=new pe(0,0,0),R=0,y=!1,v=null,b=null,D=null,L=null,N=null,qt.set(0,0,i.canvas.width,i.canvas.height),it.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:ut,disable:ct,bindFramebuffer:dt,drawBuffers:Mt,useProgram:It,setBlending:z,setMaterial:yt,setFlipSided:rt,setCullFace:Et,setLineWidth:ht,setPolygonOffset:Lt,setScissorTest:At,activeTexture:I,bindTexture:S,unbindTexture:W,compressedTexImage2D:et,compressedTexImage3D:mt,texImage2D:Zt,texImage3D:oe,updateUBOMapping:ge,uniformBlockBinding:le,texStorage2D:me,texStorage3D:bt,texSubImage2D:nt,texSubImage3D:zt,compressedTexSubImage2D:Ct,compressedTexSubImage3D:Ut,scissor:ce,viewport:kt,reset:Se}}function yl(i,t,e,n){const s=Gm(n);switch(e){case sh:return i*t;case rh:return i*t;case ah:return i*t*2;case rc:return i*t/s.components*s.byteLength;case ac:return i*t/s.components*s.byteLength;case ch:return i*t*2/s.components*s.byteLength;case cc:return i*t*2/s.components*s.byteLength;case oh:return i*t*3/s.components*s.byteLength;case Ln:return i*t*4/s.components*s.byteLength;case lc:return i*t*4/s.components*s.byteLength;case Xo:case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qo:case Zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xa:case va:return Math.max(i,16)*Math.max(t,8)/4;case ga:case _a:return Math.max(i,8)*Math.max(t,8)/2;case Ma:case wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ea:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ba:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ta:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Aa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ca:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ra:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Pa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ia:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case La:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Da:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case za:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ua:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Na:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Jo:case Oa:case Fa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case lh:case Ba:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ha:case ka:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Gm(i){switch(i){case ti:case eh:return{byteLength:1,components:1};case eo:case nh:case ao:return{byteLength:2,components:1};case sc:case oc:return{byteLength:2,components:4};case Ni:case ic:case Fn:return{byteLength:4,components:1};case ih:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Vm(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,S){return f?new OffscreenCanvas(I,S):Qo("canvas")}function x(I,S,W){let et=1;const mt=At(I);if((mt.width>W||mt.height>W)&&(et=W/Math.max(mt.width,mt.height)),et<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const nt=Math.floor(et*mt.width),zt=Math.floor(et*mt.height);u===void 0&&(u=g(nt,zt));const Ct=S?g(nt,zt):u;return Ct.width=nt,Ct.height=zt,Ct.getContext("2d").drawImage(I,0,0,nt,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+nt+"x"+zt+")."),Ct}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),I;return I}function p(I){return I.generateMipmaps}function m(I){i.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(I,S,W,et,mt=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let nt=S;if(S===i.RED&&(W===i.FLOAT&&(nt=i.R32F),W===i.HALF_FLOAT&&(nt=i.R16F),W===i.UNSIGNED_BYTE&&(nt=i.R8)),S===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(nt=i.R8UI),W===i.UNSIGNED_SHORT&&(nt=i.R16UI),W===i.UNSIGNED_INT&&(nt=i.R32UI),W===i.BYTE&&(nt=i.R8I),W===i.SHORT&&(nt=i.R16I),W===i.INT&&(nt=i.R32I)),S===i.RG&&(W===i.FLOAT&&(nt=i.RG32F),W===i.HALF_FLOAT&&(nt=i.RG16F),W===i.UNSIGNED_BYTE&&(nt=i.RG8)),S===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(nt=i.RG8UI),W===i.UNSIGNED_SHORT&&(nt=i.RG16UI),W===i.UNSIGNED_INT&&(nt=i.RG32UI),W===i.BYTE&&(nt=i.RG8I),W===i.SHORT&&(nt=i.RG16I),W===i.INT&&(nt=i.RG32I)),S===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),W===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),W===i.UNSIGNED_INT&&(nt=i.RGB32UI),W===i.BYTE&&(nt=i.RGB8I),W===i.SHORT&&(nt=i.RGB16I),W===i.INT&&(nt=i.RGB32I)),S===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),W===i.UNSIGNED_INT&&(nt=i.RGBA32UI),W===i.BYTE&&(nt=i.RGBA8I),W===i.SHORT&&(nt=i.RGBA16I),W===i.INT&&(nt=i.RGBA32I)),S===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),S===i.RGBA){const zt=mt?rr:Te.getTransfer(et);W===i.FLOAT&&(nt=i.RGBA32F),W===i.HALF_FLOAT&&(nt=i.RGBA16F),W===i.UNSIGNED_BYTE&&(nt=zt===De?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function _(I,S){let W;return I?S===null||S===Ni||S===ys?W=i.DEPTH24_STENCIL8:S===Fn?W=i.DEPTH32F_STENCIL8:S===eo&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ni||S===ys?W=i.DEPTH_COMPONENT24:S===Fn?W=i.DEPTH_COMPONENT32F:S===eo&&(W=i.DEPTH_COMPONENT16),W}function P(I,S){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==mn&&I.minFilter!==On?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function A(I){const S=I.target;S.removeEventListener("dispose",A),R(S),S.isVideoTexture&&h.delete(S)}function C(I){const S=I.target;S.removeEventListener("dispose",C),v(S)}function R(I){const S=n.get(I);if(S.__webglInit===void 0)return;const W=I.source,et=d.get(W);if(et){const mt=et[S.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&y(I),Object.keys(et).length===0&&d.delete(W)}n.remove(I)}function y(I){const S=n.get(I);i.deleteTexture(S.__webglTexture);const W=I.source,et=d.get(W);delete et[S.__cacheKey],r.memory.textures--}function v(I){const S=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(S.__webglFramebuffer[et]))for(let mt=0;mt<S.__webglFramebuffer[et].length;mt++)i.deleteFramebuffer(S.__webglFramebuffer[et][mt]);else i.deleteFramebuffer(S.__webglFramebuffer[et]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[et])}else{if(Array.isArray(S.__webglFramebuffer))for(let et=0;et<S.__webglFramebuffer.length;et++)i.deleteFramebuffer(S.__webglFramebuffer[et]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let et=0;et<S.__webglColorRenderbuffer.length;et++)S.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[et]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const W=I.textures;for(let et=0,mt=W.length;et<mt;et++){const nt=n.get(W[et]);nt.__webglTexture&&(i.deleteTexture(nt.__webglTexture),r.memory.textures--),n.remove(W[et])}n.remove(I)}let b=0;function D(){b=0}function L(){const I=b;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),b+=1,I}function N(I){const S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function F(I,S){const W=n.get(I);if(I.isVideoTexture&&ht(I),I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){const et=I.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{it(W,I,S);return}}e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+S)}function U(I,S){const W=n.get(I);if(I.version>0&&W.__version!==I.version){it(W,I,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+S)}function J(I,S){const W=n.get(I);if(I.version>0&&W.__version!==I.version){it(W,I,S);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+S)}function V(I,S){const W=n.get(I);if(I.version>0&&W.__version!==I.version){at(W,I,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+S)}const xt={[nn]:i.REPEAT,[Di]:i.CLAMP_TO_EDGE,[ma]:i.MIRRORED_REPEAT},vt={[mn]:i.NEAREST,[Ru]:i.NEAREST_MIPMAP_NEAREST,[fo]:i.NEAREST_MIPMAP_LINEAR,[On]:i.LINEAR,[gr]:i.LINEAR_MIPMAP_NEAREST,[zi]:i.LINEAR_MIPMAP_LINEAR},Rt={[Du]:i.NEVER,[Bu]:i.ALWAYS,[zu]:i.LESS,[uh]:i.LEQUAL,[Uu]:i.EQUAL,[Fu]:i.GEQUAL,[Nu]:i.GREATER,[Ou]:i.NOTEQUAL};function Pt(I,S){if(S.type===Fn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===On||S.magFilter===gr||S.magFilter===fo||S.magFilter===zi||S.minFilter===On||S.minFilter===gr||S.minFilter===fo||S.minFilter===zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,xt[S.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,xt[S.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,xt[S.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,vt[S.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,vt[S.minFilter]),S.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Rt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===mn||S.minFilter!==fo&&S.minFilter!==zi||S.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function qt(I,S){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",A));const et=S.source;let mt=d.get(et);mt===void 0&&(mt={},d.set(et,mt));const nt=N(S);if(nt!==I.__cacheKey){mt[nt]===void 0&&(mt[nt]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,W=!0),mt[nt].usedTimes++;const zt=mt[I.__cacheKey];zt!==void 0&&(mt[I.__cacheKey].usedTimes--,zt.usedTimes===0&&y(S)),I.__cacheKey=nt,I.__webglTexture=mt[nt].texture}return W}function it(I,S,W){let et=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(et=i.TEXTURE_3D);const mt=qt(I,S),nt=S.source;e.bindTexture(et,I.__webglTexture,i.TEXTURE0+W);const zt=n.get(nt);if(nt.version!==zt.__version||mt===!0){e.activeTexture(i.TEXTURE0+W);const Ct=Te.getPrimaries(Te.workingColorSpace),Ut=S.colorSpace===ci?null:Te.getPrimaries(S.colorSpace),me=S.colorSpace===ci||Ct===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let bt=x(S.image,!1,s.maxTextureSize);bt=Lt(S,bt);const Zt=o.convert(S.format,S.colorSpace),oe=o.convert(S.type);let ce=M(S.internalFormat,Zt,oe,S.colorSpace,S.isVideoTexture);Pt(et,S);let kt;const ge=S.mipmaps,le=S.isVideoTexture!==!0,Se=zt.__version===void 0||mt===!0,Z=nt.dataReady,Ot=P(S,bt);if(S.isDepthTexture)ce=_(S.format===Ss,S.type),Se&&(le?e.texStorage2D(i.TEXTURE_2D,1,ce,bt.width,bt.height):e.texImage2D(i.TEXTURE_2D,0,ce,bt.width,bt.height,0,Zt,oe,null));else if(S.isDataTexture)if(ge.length>0){le&&Se&&e.texStorage2D(i.TEXTURE_2D,Ot,ce,ge[0].width,ge[0].height);for(let lt=0,wt=ge.length;lt<wt;lt++)kt=ge[lt],le?Z&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,kt.width,kt.height,Zt,oe,kt.data):e.texImage2D(i.TEXTURE_2D,lt,ce,kt.width,kt.height,0,Zt,oe,kt.data);S.generateMipmaps=!1}else le?(Se&&e.texStorage2D(i.TEXTURE_2D,Ot,ce,bt.width,bt.height),Z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt.width,bt.height,Zt,oe,bt.data)):e.texImage2D(i.TEXTURE_2D,0,ce,bt.width,bt.height,0,Zt,oe,bt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){le&&Se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,ce,ge[0].width,ge[0].height,bt.depth);for(let lt=0,wt=ge.length;lt<wt;lt++)if(kt=ge[lt],S.format!==Ln)if(Zt!==null)if(le){if(Z)if(S.layerUpdates.size>0){const Ft=yl(kt.width,kt.height,S.format,S.type);for(const O of S.layerUpdates){const Q=kt.data.subarray(O*Ft/kt.data.BYTES_PER_ELEMENT,(O+1)*Ft/kt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,O,kt.width,kt.height,1,Zt,Q)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,kt.width,kt.height,bt.depth,Zt,kt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,ce,kt.width,kt.height,bt.depth,0,kt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,kt.width,kt.height,bt.depth,Zt,oe,kt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,ce,kt.width,kt.height,bt.depth,0,Zt,oe,kt.data)}else{le&&Se&&e.texStorage2D(i.TEXTURE_2D,Ot,ce,ge[0].width,ge[0].height);for(let lt=0,wt=ge.length;lt<wt;lt++)kt=ge[lt],S.format!==Ln?Zt!==null?le?Z&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,kt.width,kt.height,Zt,kt.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,ce,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Z&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,kt.width,kt.height,Zt,oe,kt.data):e.texImage2D(i.TEXTURE_2D,lt,ce,kt.width,kt.height,0,Zt,oe,kt.data)}else if(S.isDataArrayTexture)if(le){if(Se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,ce,bt.width,bt.height,bt.depth),Z)if(S.layerUpdates.size>0){const lt=yl(bt.width,bt.height,S.format,S.type);for(const wt of S.layerUpdates){const Ft=bt.data.subarray(wt*lt/bt.data.BYTES_PER_ELEMENT,(wt+1)*lt/bt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,wt,bt.width,bt.height,1,Zt,oe,Ft)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,Zt,oe,bt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ce,bt.width,bt.height,bt.depth,0,Zt,oe,bt.data);else if(S.isData3DTexture)le?(Se&&e.texStorage3D(i.TEXTURE_3D,Ot,ce,bt.width,bt.height,bt.depth),Z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,Zt,oe,bt.data)):e.texImage3D(i.TEXTURE_3D,0,ce,bt.width,bt.height,bt.depth,0,Zt,oe,bt.data);else if(S.isFramebufferTexture){if(Se)if(le)e.texStorage2D(i.TEXTURE_2D,Ot,ce,bt.width,bt.height);else{let lt=bt.width,wt=bt.height;for(let Ft=0;Ft<Ot;Ft++)e.texImage2D(i.TEXTURE_2D,Ft,ce,lt,wt,0,Zt,oe,null),lt>>=1,wt>>=1}}else if(ge.length>0){if(le&&Se){const lt=At(ge[0]);e.texStorage2D(i.TEXTURE_2D,Ot,ce,lt.width,lt.height)}for(let lt=0,wt=ge.length;lt<wt;lt++)kt=ge[lt],le?Z&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,Zt,oe,kt):e.texImage2D(i.TEXTURE_2D,lt,ce,Zt,oe,kt);S.generateMipmaps=!1}else if(le){if(Se){const lt=At(bt);e.texStorage2D(i.TEXTURE_2D,Ot,ce,lt.width,lt.height)}Z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Zt,oe,bt)}else e.texImage2D(i.TEXTURE_2D,0,ce,Zt,oe,bt);p(S)&&m(et),zt.__version=nt.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function at(I,S,W){if(S.image.length!==6)return;const et=qt(I,S),mt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+W);const nt=n.get(mt);if(mt.version!==nt.__version||et===!0){e.activeTexture(i.TEXTURE0+W);const zt=Te.getPrimaries(Te.workingColorSpace),Ct=S.colorSpace===ci?null:Te.getPrimaries(S.colorSpace),Ut=S.colorSpace===ci||zt===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);const me=S.isCompressedTexture||S.image[0].isCompressedTexture,bt=S.image[0]&&S.image[0].isDataTexture,Zt=[];for(let wt=0;wt<6;wt++)!me&&!bt?Zt[wt]=x(S.image[wt],!0,s.maxCubemapSize):Zt[wt]=bt?S.image[wt].image:S.image[wt],Zt[wt]=Lt(S,Zt[wt]);const oe=Zt[0],ce=o.convert(S.format,S.colorSpace),kt=o.convert(S.type),ge=M(S.internalFormat,ce,kt,S.colorSpace),le=S.isVideoTexture!==!0,Se=nt.__version===void 0||et===!0,Z=mt.dataReady;let Ot=P(S,oe);Pt(i.TEXTURE_CUBE_MAP,S);let lt;if(me){le&&Se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,ge,oe.width,oe.height);for(let wt=0;wt<6;wt++){lt=Zt[wt].mipmaps;for(let Ft=0;Ft<lt.length;Ft++){const O=lt[Ft];S.format!==Ln?ce!==null?le?Z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ft,0,0,O.width,O.height,ce,O.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ft,ge,O.width,O.height,0,O.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):le?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ft,0,0,O.width,O.height,ce,kt,O.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ft,ge,O.width,O.height,0,ce,kt,O.data)}}}else{if(lt=S.mipmaps,le&&Se){lt.length>0&&Ot++;const wt=At(Zt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,ge,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(bt){le?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,Zt[wt].width,Zt[wt].height,ce,kt,Zt[wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,ge,Zt[wt].width,Zt[wt].height,0,ce,kt,Zt[wt].data);for(let Ft=0;Ft<lt.length;Ft++){const Q=lt[Ft].image[wt].image;le?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ft+1,0,0,Q.width,Q.height,ce,kt,Q.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ft+1,ge,Q.width,Q.height,0,ce,kt,Q.data)}}else{le?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,ce,kt,Zt[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,ge,ce,kt,Zt[wt]);for(let Ft=0;Ft<lt.length;Ft++){const O=lt[Ft];le?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ft+1,0,0,ce,kt,O.image[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ft+1,ge,ce,kt,O.image[wt])}}}p(S)&&m(i.TEXTURE_CUBE_MAP),nt.__version=mt.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function gt(I,S,W,et,mt,nt){const zt=o.convert(W.format,W.colorSpace),Ct=o.convert(W.type),Ut=M(W.internalFormat,zt,Ct,W.colorSpace),me=n.get(S),bt=n.get(W);if(bt.__renderTarget=S,!me.__hasExternalTextures){const Zt=Math.max(1,S.width>>nt),oe=Math.max(1,S.height>>nt);mt===i.TEXTURE_3D||mt===i.TEXTURE_2D_ARRAY?e.texImage3D(mt,nt,Ut,Zt,oe,S.depth,0,zt,Ct,null):e.texImage2D(mt,nt,Ut,Zt,oe,0,zt,Ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Et(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,mt,bt.__webglTexture,0,rt(S)):(mt===i.TEXTURE_2D||mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,mt,bt.__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(I,S,W){if(i.bindRenderbuffer(i.RENDERBUFFER,I),S.depthBuffer){const et=S.depthTexture,mt=et&&et.isDepthTexture?et.type:null,nt=_(S.stencilBuffer,mt),zt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=rt(S);Et(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct,nt,S.width,S.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,nt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,nt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,zt,i.RENDERBUFFER,I)}else{const et=S.textures;for(let mt=0;mt<et.length;mt++){const nt=et[mt],zt=o.convert(nt.format,nt.colorSpace),Ct=o.convert(nt.type),Ut=M(nt.internalFormat,zt,Ct,nt.colorSpace),me=rt(S);W&&Et(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,me,Ut,S.width,S.height):Et(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,Ut,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ut,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ct(I,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const et=n.get(S.depthTexture);et.__renderTarget=S,(!et.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),F(S.depthTexture,0);const mt=et.__webglTexture,nt=rt(S);if(S.depthTexture.format===fs)Et(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0);else if(S.depthTexture.format===Ss)Et(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0);else throw new Error("Unknown depthTexture format")}function dt(I){const S=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){const et=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),et){const mt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,et.removeEventListener("dispose",mt)};et.addEventListener("dispose",mt),S.__depthDisposeCallback=mt}S.__boundDepthTexture=et}if(I.depthTexture&&!S.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");ct(S.__webglFramebuffer,I)}else if(W){S.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[et]),S.__webglDepthbuffer[et]===void 0)S.__webglDepthbuffer[et]=i.createRenderbuffer(),ut(S.__webglDepthbuffer[et],I,!1);else{const mt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=S.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,nt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ut(S.__webglDepthbuffer,I,!1);else{const et=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(I,S,W){const et=n.get(I);S!==void 0&&gt(et.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&dt(I)}function It(I){const S=I.texture,W=n.get(I),et=n.get(S);I.addEventListener("dispose",C);const mt=I.textures,nt=I.isWebGLCubeRenderTarget===!0,zt=mt.length>1;if(zt||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=S.version,r.memory.textures++),nt){W.__webglFramebuffer=[];for(let Ct=0;Ct<6;Ct++)if(S.mipmaps&&S.mipmaps.length>0){W.__webglFramebuffer[Ct]=[];for(let Ut=0;Ut<S.mipmaps.length;Ut++)W.__webglFramebuffer[Ct][Ut]=i.createFramebuffer()}else W.__webglFramebuffer[Ct]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){W.__webglFramebuffer=[];for(let Ct=0;Ct<S.mipmaps.length;Ct++)W.__webglFramebuffer[Ct]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(zt)for(let Ct=0,Ut=mt.length;Ct<Ut;Ct++){const me=n.get(mt[Ct]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),r.memory.textures++)}if(I.samples>0&&Et(I)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Ct=0;Ct<mt.length;Ct++){const Ut=mt[Ct];W.__webglColorRenderbuffer[Ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[Ct]);const me=o.convert(Ut.format,Ut.colorSpace),bt=o.convert(Ut.type),Zt=M(Ut.internalFormat,me,bt,Ut.colorSpace,I.isXRRenderTarget===!0),oe=rt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,Zt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,W.__webglColorRenderbuffer[Ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),ut(W.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(nt){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),Pt(i.TEXTURE_CUBE_MAP,S);for(let Ct=0;Ct<6;Ct++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ut=0;Ut<S.mipmaps.length;Ut++)gt(W.__webglFramebuffer[Ct][Ut],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ut);else gt(W.__webglFramebuffer[Ct],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0);p(S)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let Ct=0,Ut=mt.length;Ct<Ut;Ct++){const me=mt[Ct],bt=n.get(me);e.bindTexture(i.TEXTURE_2D,bt.__webglTexture),Pt(i.TEXTURE_2D,me),gt(W.__webglFramebuffer,I,me,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,0),p(me)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let Ct=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Ct=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ct,et.__webglTexture),Pt(Ct,S),S.mipmaps&&S.mipmaps.length>0)for(let Ut=0;Ut<S.mipmaps.length;Ut++)gt(W.__webglFramebuffer[Ut],I,S,i.COLOR_ATTACHMENT0,Ct,Ut);else gt(W.__webglFramebuffer,I,S,i.COLOR_ATTACHMENT0,Ct,0);p(S)&&m(Ct),e.unbindTexture()}I.depthBuffer&&dt(I)}function H(I){const S=I.textures;for(let W=0,et=S.length;W<et;W++){const mt=S[W];if(p(mt)){const nt=w(I),zt=n.get(mt).__webglTexture;e.bindTexture(nt,zt),m(nt),e.unbindTexture()}}}const q=[],z=[];function yt(I){if(I.samples>0){if(Et(I)===!1){const S=I.textures,W=I.width,et=I.height;let mt=i.COLOR_BUFFER_BIT;const nt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=n.get(I),Ct=S.length>1;if(Ct)for(let Ut=0;Ut<S.length;Ut++)e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Ut=0;Ut<S.length;Ut++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(mt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(mt|=i.STENCIL_BUFFER_BIT)),Ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,zt.__webglColorRenderbuffer[Ut]);const me=n.get(S[Ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,me,0)}i.blitFramebuffer(0,0,W,et,0,0,W,et,mt,i.NEAREST),c===!0&&(q.length=0,z.length=0,q.push(i.COLOR_ATTACHMENT0+Ut),I.depthBuffer&&I.resolveDepthBuffer===!1&&(q.push(nt),z.push(nt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,z)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,q))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ct)for(let Ut=0;Ut<S.length;Ut++){e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,zt.__webglColorRenderbuffer[Ut]);const me=n.get(S[Ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,me,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){const S=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function rt(I){return Math.min(s.maxSamples,I.samples)}function Et(I){const S=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ht(I){const S=r.render.frame;h.get(I)!==S&&(h.set(I,S),I.update())}function Lt(I,S){const W=I.colorSpace,et=I.format,mt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==As&&W!==ci&&(Te.getTransfer(W)===De?(et!==Ln||mt!==ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),S}function At(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=D,this.setTexture2D=F,this.setTexture2DArray=U,this.setTexture3D=J,this.setTextureCube=V,this.rebindTextures=Mt,this.setupRenderTarget=It,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=Et}function Wm(i,t){function e(n,s=ci){let o;const r=Te.getTransfer(s);if(n===ti)return i.UNSIGNED_BYTE;if(n===sc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===oc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ih)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===eh)return i.BYTE;if(n===nh)return i.SHORT;if(n===eo)return i.UNSIGNED_SHORT;if(n===ic)return i.INT;if(n===Ni)return i.UNSIGNED_INT;if(n===Fn)return i.FLOAT;if(n===ao)return i.HALF_FLOAT;if(n===sh)return i.ALPHA;if(n===oh)return i.RGB;if(n===Ln)return i.RGBA;if(n===rh)return i.LUMINANCE;if(n===ah)return i.LUMINANCE_ALPHA;if(n===fs)return i.DEPTH_COMPONENT;if(n===Ss)return i.DEPTH_STENCIL;if(n===rc)return i.RED;if(n===ac)return i.RED_INTEGER;if(n===ch)return i.RG;if(n===cc)return i.RG_INTEGER;if(n===lc)return i.RGBA_INTEGER;if(n===Xo||n===Yo||n===qo||n===Zo)if(r===De)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Xo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Yo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Xo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Yo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ga||n===xa||n===_a||n===va)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===ga)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xa)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_a)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===va)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ma||n===wa||n===ya)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Ma||n===wa)return r===De?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===ya)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Sa||n===Ea||n===ba||n===Ta||n===Aa||n===Ca||n===Ra||n===Pa||n===Ia||n===La||n===Da||n===za||n===Ua||n===Na)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Sa)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ea)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ba)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ta)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Aa)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ca)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ra)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pa)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ia)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===La)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Da)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===za)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ua)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Na)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jo||n===Oa||n===Fa)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===Jo)return r===De?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oa)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fa)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lh||n===Ba||n===Ha||n===ka)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Jo)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Ba)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ha)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ka)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Xm extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class fe extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ym={type:"move"};class Xr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const x of t.hand.values()){const p=e.getJointPose(x,n),m=this._getHandJoint(l,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ym)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new fe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const qm=`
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

}`;class Jm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new sn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new _i({vertexShader:qm,fragmentShader:Zm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new E(new kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Km extends Cs{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null;const x=new Jm,p=e.getContextAttributes();let m=null,w=null;const M=[],_=[],P=new pt;let A=null;const C=new fn;C.viewport=new Ue;const R=new fn;R.viewport=new Ue;const y=[C,R],v=new Xm;let b=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let at=M[it];return at===void 0&&(at=new Xr,M[it]=at),at.getTargetRaySpace()},this.getControllerGrip=function(it){let at=M[it];return at===void 0&&(at=new Xr,M[it]=at),at.getGripSpace()},this.getHand=function(it){let at=M[it];return at===void 0&&(at=new Xr,M[it]=at),at.getHandSpace()};function L(it){const at=_.indexOf(it.inputSource);if(at===-1)return;const gt=M[at];gt!==void 0&&(gt.update(it.inputSource,it.frame,l||r),gt.dispatchEvent({type:it.type,data:it.inputSource}))}function N(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",F);for(let it=0;it<M.length;it++){const at=_[it];at!==null&&(_[it]=null,M[it].disconnect(at))}b=null,D=null,x.reset(),t.setRenderTarget(m),f=null,d=null,u=null,s=null,w=null,qt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){o=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){a=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(it){l=it},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(it){if(s=it,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",N),s.addEventListener("inputsourceschange",F),p.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){const at={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new Oi(f.framebufferWidth,f.framebufferHeight,{format:Ln,type:ti,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let at=null,gt=null,ut=null;p.depth&&(ut=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=p.stencil?Ss:fs,gt=p.stencil?ys:Ni);const ct={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:o};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(ct),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new Oi(d.textureWidth,d.textureHeight,{format:Ln,type:ti,depthTexture:new Eh(d.textureWidth,d.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),qt.setContext(s),qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function F(it){for(let at=0;at<it.removed.length;at++){const gt=it.removed[at],ut=_.indexOf(gt);ut>=0&&(_[ut]=null,M[ut].disconnect(gt))}for(let at=0;at<it.added.length;at++){const gt=it.added[at];let ut=_.indexOf(gt);if(ut===-1){for(let dt=0;dt<M.length;dt++)if(dt>=_.length){_.push(gt),ut=dt;break}else if(_[dt]===null){_[dt]=gt,ut=dt;break}if(ut===-1)break}const ct=M[ut];ct&&ct.connect(gt)}}const U=new k,J=new k;function V(it,at,gt){U.setFromMatrixPosition(at.matrixWorld),J.setFromMatrixPosition(gt.matrixWorld);const ut=U.distanceTo(J),ct=at.projectionMatrix.elements,dt=gt.projectionMatrix.elements,Mt=ct[14]/(ct[10]-1),It=ct[14]/(ct[10]+1),H=(ct[9]+1)/ct[5],q=(ct[9]-1)/ct[5],z=(ct[8]-1)/ct[0],yt=(dt[8]+1)/dt[0],rt=Mt*z,Et=Mt*yt,ht=ut/(-z+yt),Lt=ht*-z;if(at.matrixWorld.decompose(it.position,it.quaternion,it.scale),it.translateX(Lt),it.translateZ(ht),it.matrixWorld.compose(it.position,it.quaternion,it.scale),it.matrixWorldInverse.copy(it.matrixWorld).invert(),ct[10]===-1)it.projectionMatrix.copy(at.projectionMatrix),it.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{const At=Mt+ht,I=It+ht,S=rt-Lt,W=Et+(ut-Lt),et=H*It/I*At,mt=q*It/I*At;it.projectionMatrix.makePerspective(S,W,et,mt,At,I),it.projectionMatrixInverse.copy(it.projectionMatrix).invert()}}function xt(it,at){at===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(at.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(s===null)return;let at=it.near,gt=it.far;x.texture!==null&&(x.depthNear>0&&(at=x.depthNear),x.depthFar>0&&(gt=x.depthFar)),v.near=R.near=C.near=at,v.far=R.far=C.far=gt,(b!==v.near||D!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),b=v.near,D=v.far),C.layers.mask=it.layers.mask|2,R.layers.mask=it.layers.mask|4,v.layers.mask=C.layers.mask|R.layers.mask;const ut=it.parent,ct=v.cameras;xt(v,ut);for(let dt=0;dt<ct.length;dt++)xt(ct[dt],ut);ct.length===2?V(v,C,R):v.projectionMatrix.copy(C.projectionMatrix),vt(it,v,ut)};function vt(it,at,gt){gt===null?it.matrix.copy(at.matrixWorld):(it.matrix.copy(gt.matrixWorld),it.matrix.invert(),it.matrix.multiply(at.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(at.projectionMatrix),it.projectionMatrixInverse.copy(at.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=Va*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(it){c=it,d!==null&&(d.fixedFoveation=it),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=it)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let Rt=null;function Pt(it,at){if(h=at.getViewerPose(l||r),g=at,h!==null){const gt=h.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let ut=!1;gt.length!==v.cameras.length&&(v.cameras.length=0,ut=!0);for(let dt=0;dt<gt.length;dt++){const Mt=gt[dt];let It=null;if(f!==null)It=f.getViewport(Mt);else{const q=u.getViewSubImage(d,Mt);It=q.viewport,dt===0&&(t.setRenderTargetTextures(w,q.colorTexture,d.ignoreDepthValues?void 0:q.depthStencilTexture),t.setRenderTarget(w))}let H=y[dt];H===void 0&&(H=new fn,H.layers.enable(dt),H.viewport=new Ue,y[dt]=H),H.matrix.fromArray(Mt.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(Mt.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(It.x,It.y,It.width,It.height),dt===0&&(v.matrix.copy(H.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ut===!0&&v.cameras.push(H)}const ct=s.enabledFeatures;if(ct&&ct.includes("depth-sensing")){const dt=u.getDepthInformation(gt[0]);dt&&dt.isValid&&dt.texture&&x.init(t,dt,s.renderState)}}for(let gt=0;gt<M.length;gt++){const ut=_[gt],ct=M[gt];ut!==null&&ct!==void 0&&ct.update(ut,at,l||r)}Rt&&Rt(it,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),g=null}const qt=new yh;qt.setAnimationLoop(Pt),this.setAnimationLoop=function(it){Rt=it},this.dispose=function(){}}}const Ai=new Hn,$m=new Ie;function jm(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,vh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,w,M,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(p,m):m.isMeshToonMaterial?(o(p,m),u(p,m)):m.isMeshPhongMaterial?(o(p,m),h(p,m)):m.isMeshStandardMaterial?(o(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,_)):m.isMeshMatcapMaterial?(o(p,m),g(p,m)):m.isMeshDepthMaterial?o(p,m):m.isMeshDistanceMaterial?(o(p,m),x(p,m)):m.isMeshNormalMaterial?o(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,w,M):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===qe&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===qe&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const w=t.get(m),M=w.envMap,_=w.envMapRotation;M&&(p.envMap.value=M,Ai.copy(_),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ai.y*=-1,Ai.z*=-1),p.envMapRotation.value.setFromMatrix4($m.makeRotationFromEuler(Ai)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,w,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*w,p.scale.value=M*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,w){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===qe&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){const w=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Qm(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,M){const _=M.program;n.uniformBlockBinding(w,_)}function l(w,M){let _=s[w.id];_===void 0&&(g(w),_=h(w),s[w.id]=_,w.addEventListener("dispose",p));const P=M.program;n.updateUBOMapping(w,P);const A=t.render.frame;o[w.id]!==A&&(d(w),o[w.id]=A)}function h(w){const M=u();w.__bindingPointIndex=M;const _=i.createBuffer(),P=w.__size,A=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,P,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function u(){for(let w=0;w<a;w++)if(r.indexOf(w)===-1)return r.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){const M=s[w.id],_=w.uniforms,P=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let A=0,C=_.length;A<C;A++){const R=Array.isArray(_[A])?_[A]:[_[A]];for(let y=0,v=R.length;y<v;y++){const b=R[y];if(f(b,A,y,P)===!0){const D=b.__offset,L=Array.isArray(b.value)?b.value:[b.value];let N=0;for(let F=0;F<L.length;F++){const U=L[F],J=x(U);typeof U=="number"||typeof U=="boolean"?(b.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,D+N,b.__data)):U.isMatrix3?(b.__data[0]=U.elements[0],b.__data[1]=U.elements[1],b.__data[2]=U.elements[2],b.__data[3]=0,b.__data[4]=U.elements[3],b.__data[5]=U.elements[4],b.__data[6]=U.elements[5],b.__data[7]=0,b.__data[8]=U.elements[6],b.__data[9]=U.elements[7],b.__data[10]=U.elements[8],b.__data[11]=0):(U.toArray(b.__data,N),N+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,b.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(w,M,_,P){const A=w.value,C=M+"_"+_;if(P[C]===void 0)return typeof A=="number"||typeof A=="boolean"?P[C]=A:P[C]=A.clone(),!0;{const R=P[C];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return P[C]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function g(w){const M=w.uniforms;let _=0;const P=16;for(let C=0,R=M.length;C<R;C++){const y=Array.isArray(M[C])?M[C]:[M[C]];for(let v=0,b=y.length;v<b;v++){const D=y[v],L=Array.isArray(D.value)?D.value:[D.value];for(let N=0,F=L.length;N<F;N++){const U=L[N],J=x(U),V=_%P,xt=V%J.boundary,vt=V+xt;_+=xt,vt!==0&&P-vt<J.storage&&(_+=P-vt),D.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=J.storage}}}const A=_%P;return A>0&&(_+=P-A),w.__size=_,w.__cache={},this}function x(w){const M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=48,M.storage=48):w.isMatrix4?(M.boundary=64,M.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),M}function p(w){const M=w.target;M.removeEventListener("dispose",p);const _=r.indexOf(M.__bindingPointIndex);r.splice(_,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete o[M.id]}function m(){for(const w in s)i.deleteBuffer(s[w]);r=[],s={},o={}}return{bind:c,update:l,dispose:m}}class tg{constructor(t={}){const{canvas:e=ku(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),x=new Int32Array(4);let p=null,m=null;const w=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pe,this.toneMapping=ui,this.toneMappingExposure=1;const _=this;let P=!1,A=0,C=0,R=null,y=-1,v=null;const b=new Ue,D=new Ue;let L=null;const N=new pe(0);let F=0,U=e.width,J=e.height,V=1,xt=null,vt=null;const Rt=new Ue(0,0,U,J),Pt=new Ue(0,0,U,J);let qt=!1;const it=new uc;let at=!1,gt=!1;const ut=new Ie,ct=new Ie,dt=new k,Mt=new Ue,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let H=!1;function q(){return R===null?V:1}let z=n;function yt(T,G){return e.getContext(T,G)}try{const T={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${nc}`),e.addEventListener("webglcontextlost",wt,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",O,!1),z===null){const G="webgl2";if(z=yt(G,T),z===null)throw yt(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let rt,Et,ht,Lt,At,I,S,W,et,mt,nt,zt,Ct,Ut,me,bt,Zt,oe,ce,kt,ge,le,Se,Z;function Ot(){rt=new o0(z),rt.init(),le=new Wm(z,rt),Et=new Qp(z,rt,t,le),ht=new km(z,rt),Et.reverseDepthBuffer&&d&&ht.buffers.depth.setReversed(!0),Lt=new c0(z),At=new Tm,I=new Vm(z,rt,ht,At,Et,le,Lt),S=new e0(_),W=new s0(_),et=new pd(z),Se=new $p(z,et),mt=new r0(z,et,Lt,Se),nt=new h0(z,mt,et,Lt),ce=new l0(z,Et,I),bt=new t0(At),zt=new bm(_,S,W,rt,Et,Se,bt),Ct=new jm(_,At),Ut=new Cm,me=new zm(rt),oe=new Kp(_,S,W,ht,nt,f,c),Zt=new Bm(_,nt,Et),Z=new Qm(z,Lt,Et,ht),kt=new jp(z,rt,Lt),ge=new a0(z,rt,Lt),Lt.programs=zt.programs,_.capabilities=Et,_.extensions=rt,_.properties=At,_.renderLists=Ut,_.shadowMap=Zt,_.state=ht,_.info=Lt}Ot();const lt=new Km(_,z);this.xr=lt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const T=rt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=rt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(T){T!==void 0&&(V=T,this.setSize(U,J,!1))},this.getSize=function(T){return T.set(U,J)},this.setSize=function(T,G,j=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=T,J=G,e.width=Math.floor(T*V),e.height=Math.floor(G*V),j===!0&&(e.style.width=T+"px",e.style.height=G+"px"),this.setViewport(0,0,T,G)},this.getDrawingBufferSize=function(T){return T.set(U*V,J*V).floor()},this.setDrawingBufferSize=function(T,G,j){U=T,J=G,V=j,e.width=Math.floor(T*j),e.height=Math.floor(G*j),this.setViewport(0,0,T,G)},this.getCurrentViewport=function(T){return T.copy(b)},this.getViewport=function(T){return T.copy(Rt)},this.setViewport=function(T,G,j,$){T.isVector4?Rt.set(T.x,T.y,T.z,T.w):Rt.set(T,G,j,$),ht.viewport(b.copy(Rt).multiplyScalar(V).round())},this.getScissor=function(T){return T.copy(Pt)},this.setScissor=function(T,G,j,$){T.isVector4?Pt.set(T.x,T.y,T.z,T.w):Pt.set(T,G,j,$),ht.scissor(D.copy(Pt).multiplyScalar(V).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(T){ht.setScissorTest(qt=T)},this.setOpaqueSort=function(T){xt=T},this.setTransparentSort=function(T){vt=T},this.getClearColor=function(T){return T.copy(oe.getClearColor())},this.setClearColor=function(){oe.setClearColor.apply(oe,arguments)},this.getClearAlpha=function(){return oe.getClearAlpha()},this.setClearAlpha=function(){oe.setClearAlpha.apply(oe,arguments)},this.clear=function(T=!0,G=!0,j=!0){let $=0;if(T){let Y=!1;if(R!==null){const Tt=R.texture.format;Y=Tt===lc||Tt===cc||Tt===ac}if(Y){const Tt=R.texture.type,Dt=Tt===ti||Tt===Ni||Tt===eo||Tt===ys||Tt===sc||Tt===oc,$t=oe.getClearColor(),Bt=oe.getClearAlpha(),Qt=$t.r,ae=$t.g,Vt=$t.b;Dt?(g[0]=Qt,g[1]=ae,g[2]=Vt,g[3]=Bt,z.clearBufferuiv(z.COLOR,0,g)):(x[0]=Qt,x[1]=ae,x[2]=Vt,x[3]=Bt,z.clearBufferiv(z.COLOR,0,x))}else $|=z.COLOR_BUFFER_BIT}G&&($|=z.DEPTH_BUFFER_BIT),j&&($|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",O,!1),Ut.dispose(),me.dispose(),At.dispose(),S.dispose(),W.dispose(),nt.dispose(),Se.dispose(),Z.dispose(),zt.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",ue),lt.removeEventListener("sessionend",Kt),Jt.stop()};function wt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Ft(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const T=Lt.autoReset,G=Zt.enabled,j=Zt.autoUpdate,$=Zt.needsUpdate,Y=Zt.type;Ot(),Lt.autoReset=T,Zt.enabled=G,Zt.autoUpdate=j,Zt.needsUpdate=$,Zt.type=Y}function O(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Q(T){const G=T.target;G.removeEventListener("dispose",Q),tt(G)}function tt(T){ot(T),At.remove(T)}function ot(T){const G=At.get(T).programs;G!==void 0&&(G.forEach(function(j){zt.releaseProgram(j)}),T.isShaderMaterial&&zt.releaseShaderCache(T))}this.renderBufferDirect=function(T,G,j,$,Y,Tt){G===null&&(G=It);const Dt=Y.isMesh&&Y.matrixWorld.determinant()<0,$t=Yt(T,G,j,$,Y);ht.setMaterial($,Dt);let Bt=j.index,Qt=1;if($.wireframe===!0){if(Bt=mt.getWireframeAttribute(j),Bt===void 0)return;Qt=2}const ae=j.drawRange,Vt=j.attributes.position;let de=ae.start*Qt,ve=(ae.start+ae.count)*Qt;Tt!==null&&(de=Math.max(de,Tt.start*Qt),ve=Math.min(ve,(Tt.start+Tt.count)*Qt)),Bt!==null?(de=Math.max(de,0),ve=Math.min(ve,Bt.count)):Vt!=null&&(de=Math.max(de,0),ve=Math.min(ve,Vt.count));const we=ve-de;if(we<0||we===1/0)return;Se.setup(Y,$,$t,j,Bt);let Re,xe=kt;if(Bt!==null&&(Re=et.get(Bt),xe=ge,xe.setIndex(Re)),Y.isMesh)$.wireframe===!0?(ht.setLineWidth($.wireframeLinewidth*q()),xe.setMode(z.LINES)):xe.setMode(z.TRIANGLES);else if(Y.isLine){let ie=$.linewidth;ie===void 0&&(ie=1),ht.setLineWidth(ie*q()),Y.isLineSegments?xe.setMode(z.LINES):Y.isLineLoop?xe.setMode(z.LINE_LOOP):xe.setMode(z.LINE_STRIP)}else Y.isPoints?xe.setMode(z.POINTS):Y.isSprite&&xe.setMode(z.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)xe.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))xe.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const ie=Y._multiDrawStarts,_n=Y._multiDrawCounts,Ee=Y._multiDrawCount,Oe=Bt?et.get(Bt).bytesPerElement:1,on=At.get($).currentProgram.getUniforms();for(let be=0;be<Ee;be++)on.setValue(z,"_gl_DrawID",be),xe.render(ie[be]/Oe,_n[be])}else if(Y.isInstancedMesh)xe.renderInstances(de,we,Y.count);else if(j.isInstancedBufferGeometry){const ie=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,_n=Math.min(j.instanceCount,ie);xe.renderInstances(de,we,_n)}else xe.render(de,we)};function st(T,G,j){T.transparent===!0&&T.side===Ce&&T.forceSinglePass===!1?(T.side=qe,T.needsUpdate=!0,Gt(T,G,j),T.side=xi,T.needsUpdate=!0,Gt(T,G,j),T.side=Ce):Gt(T,G,j)}this.compile=function(T,G,j=null){j===null&&(j=T),m=me.get(j),m.init(G),M.push(m),j.traverseVisible(function(Y){Y.isLight&&Y.layers.test(G.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),T!==j&&T.traverseVisible(function(Y){Y.isLight&&Y.layers.test(G.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),m.setupLights();const $=new Set;return T.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const Tt=Y.material;if(Tt)if(Array.isArray(Tt))for(let Dt=0;Dt<Tt.length;Dt++){const $t=Tt[Dt];st($t,j,Y),$.add($t)}else st(Tt,j,Y),$.add(Tt)}),M.pop(),m=null,$},this.compileAsync=function(T,G,j=null){const $=this.compile(T,G,j);return new Promise(Y=>{function Tt(){if($.forEach(function(Dt){At.get(Dt).currentProgram.isReady()&&$.delete(Dt)}),$.size===0){Y(T);return}setTimeout(Tt,10)}rt.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let St=null;function te(T){St&&St(T)}function ue(){Jt.stop()}function Kt(){Jt.start()}const Jt=new yh;Jt.setAnimationLoop(te),typeof self<"u"&&Jt.setContext(self),this.setAnimationLoop=function(T){St=T,lt.setAnimationLoop(T),T===null?Jt.stop():Jt.start()},lt.addEventListener("sessionstart",ue),lt.addEventListener("sessionend",Kt),this.render=function(T,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(G),G=lt.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,G,R),m=me.get(T,M.length),m.init(G),M.push(m),ct.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),it.setFromProjectionMatrix(ct),gt=this.localClippingEnabled,at=bt.init(this.clippingPlanes,gt),p=Ut.get(T,w.length),p.init(),w.push(p),lt.enabled===!0&&lt.isPresenting===!0){const Tt=_.xr.getDepthSensingMesh();Tt!==null&&jt(Tt,G,-1/0,_.sortObjects)}jt(T,G,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(xt,vt),H=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,H&&oe.addToRenderList(p,T),this.info.render.frame++,at===!0&&bt.beginShadows();const j=m.state.shadowsArray;Zt.render(j,T,G),at===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=p.opaque,Y=p.transmissive;if(m.setupLights(),G.isArrayCamera){const Tt=G.cameras;if(Y.length>0)for(let Dt=0,$t=Tt.length;Dt<$t;Dt++){const Bt=Tt[Dt];K($,Y,T,Bt)}H&&oe.render(T);for(let Dt=0,$t=Tt.length;Dt<$t;Dt++){const Bt=Tt[Dt];ft(p,T,Bt,Bt.viewport)}}else Y.length>0&&K($,Y,T,G),H&&oe.render(T),ft(p,T,G);R!==null&&(I.updateMultisampleRenderTarget(R),I.updateRenderTargetMipmap(R)),T.isScene===!0&&T.onAfterRender(_,T,G),Se.resetDefaultState(),y=-1,v=null,M.pop(),M.length>0?(m=M[M.length-1],at===!0&&bt.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,w.pop(),w.length>0?p=w[w.length-1]:p=null};function jt(T,G,j,$){if(T.visible===!1)return;if(T.layers.test(G.layers)){if(T.isGroup)j=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(G);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||it.intersectsSprite(T)){$&&Mt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ct);const Dt=nt.update(T),$t=T.material;$t.visible&&p.push(T,Dt,$t,j,Mt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||it.intersectsObject(T))){const Dt=nt.update(T),$t=T.material;if($&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Mt.copy(T.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),Mt.copy(Dt.boundingSphere.center)),Mt.applyMatrix4(T.matrixWorld).applyMatrix4(ct)),Array.isArray($t)){const Bt=Dt.groups;for(let Qt=0,ae=Bt.length;Qt<ae;Qt++){const Vt=Bt[Qt],de=$t[Vt.materialIndex];de&&de.visible&&p.push(T,Dt,de,j,Mt.z,Vt)}}else $t.visible&&p.push(T,Dt,$t,j,Mt.z,null)}}const Tt=T.children;for(let Dt=0,$t=Tt.length;Dt<$t;Dt++)jt(Tt[Dt],G,j,$)}function ft(T,G,j,$){const Y=T.opaque,Tt=T.transmissive,Dt=T.transparent;m.setupLightsView(j),at===!0&&bt.setGlobalState(_.clippingPlanes,j),$&&ht.viewport(b.copy($)),Y.length>0&&_t(Y,G,j),Tt.length>0&&_t(Tt,G,j),Dt.length>0&&_t(Dt,G,j),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function K(T,G,j,$){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[$.id]===void 0&&(m.state.transmissionRenderTarget[$.id]=new Oi(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?ao:ti,minFilter:zi,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Te.workingColorSpace}));const Tt=m.state.transmissionRenderTarget[$.id],Dt=$.viewport||b;Tt.setSize(Dt.z,Dt.w);const $t=_.getRenderTarget();_.setRenderTarget(Tt),_.getClearColor(N),F=_.getClearAlpha(),F<1&&_.setClearColor(16777215,.5),_.clear(),H&&oe.render(j);const Bt=_.toneMapping;_.toneMapping=ui;const Qt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),m.setupLightsView($),at===!0&&bt.setGlobalState(_.clippingPlanes,$),_t(T,j,$),I.updateMultisampleRenderTarget(Tt),I.updateRenderTargetMipmap(Tt),rt.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let Vt=0,de=G.length;Vt<de;Vt++){const ve=G[Vt],we=ve.object,Re=ve.geometry,xe=ve.material,ie=ve.group;if(xe.side===Ce&&we.layers.test($.layers)){const _n=xe.side;xe.side=qe,xe.needsUpdate=!0,Nt(we,j,$,Re,xe,ie),xe.side=_n,xe.needsUpdate=!0,ae=!0}}ae===!0&&(I.updateMultisampleRenderTarget(Tt),I.updateRenderTargetMipmap(Tt))}_.setRenderTarget($t),_.setClearColor(N,F),Qt!==void 0&&($.viewport=Qt),_.toneMapping=Bt}function _t(T,G,j){const $=G.isScene===!0?G.overrideMaterial:null;for(let Y=0,Tt=T.length;Y<Tt;Y++){const Dt=T[Y],$t=Dt.object,Bt=Dt.geometry,Qt=$===null?Dt.material:$,ae=Dt.group;$t.layers.test(j.layers)&&Nt($t,G,j,Bt,Qt,ae)}}function Nt(T,G,j,$,Y,Tt){T.onBeforeRender(_,G,j,$,Y,Tt),T.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Y.onBeforeRender(_,G,j,$,T,Tt),Y.transparent===!0&&Y.side===Ce&&Y.forceSinglePass===!1?(Y.side=qe,Y.needsUpdate=!0,_.renderBufferDirect(j,G,$,Y,T,Tt),Y.side=xi,Y.needsUpdate=!0,_.renderBufferDirect(j,G,$,Y,T,Tt),Y.side=Ce):_.renderBufferDirect(j,G,$,Y,T,Tt),T.onAfterRender(_,G,j,$,Y,Tt)}function Gt(T,G,j){G.isScene!==!0&&(G=It);const $=At.get(T),Y=m.state.lights,Tt=m.state.shadowsArray,Dt=Y.state.version,$t=zt.getParameters(T,Y.state,Tt,G,j),Bt=zt.getProgramCacheKey($t);let Qt=$.programs;$.environment=T.isMeshStandardMaterial?G.environment:null,$.fog=G.fog,$.envMap=(T.isMeshStandardMaterial?W:S).get(T.envMap||$.environment),$.envMapRotation=$.environment!==null&&T.envMap===null?G.environmentRotation:T.envMapRotation,Qt===void 0&&(T.addEventListener("dispose",Q),Qt=new Map,$.programs=Qt);let ae=Qt.get(Bt);if(ae!==void 0){if($.currentProgram===ae&&$.lightsStateVersion===Dt)return se(T,$t),ae}else $t.uniforms=zt.getUniforms(T),T.onBeforeCompile($t,_),ae=zt.acquireProgram($t,Bt),Qt.set(Bt,ae),$.uniforms=$t.uniforms;const Vt=$.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Vt.clippingPlanes=bt.uniform),se(T,$t),$.needsLights=re(T),$.lightsStateVersion=Dt,$.needsLights&&(Vt.ambientLightColor.value=Y.state.ambient,Vt.lightProbe.value=Y.state.probe,Vt.directionalLights.value=Y.state.directional,Vt.directionalLightShadows.value=Y.state.directionalShadow,Vt.spotLights.value=Y.state.spot,Vt.spotLightShadows.value=Y.state.spotShadow,Vt.rectAreaLights.value=Y.state.rectArea,Vt.ltc_1.value=Y.state.rectAreaLTC1,Vt.ltc_2.value=Y.state.rectAreaLTC2,Vt.pointLights.value=Y.state.point,Vt.pointLightShadows.value=Y.state.pointShadow,Vt.hemisphereLights.value=Y.state.hemi,Vt.directionalShadowMap.value=Y.state.directionalShadowMap,Vt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Vt.spotShadowMap.value=Y.state.spotShadowMap,Vt.spotLightMatrix.value=Y.state.spotLightMatrix,Vt.spotLightMap.value=Y.state.spotLightMap,Vt.pointShadowMap.value=Y.state.pointShadowMap,Vt.pointShadowMatrix.value=Y.state.pointShadowMatrix),$.currentProgram=ae,$.uniformsList=null,ae}function Xt(T){if(T.uniformsList===null){const G=T.currentProgram.getUniforms();T.uniformsList=Ko.seqWithValue(G.seq,T.uniforms)}return T.uniformsList}function se(T,G){const j=At.get(T);j.outputColorSpace=G.outputColorSpace,j.batching=G.batching,j.batchingColor=G.batchingColor,j.instancing=G.instancing,j.instancingColor=G.instancingColor,j.instancingMorph=G.instancingMorph,j.skinning=G.skinning,j.morphTargets=G.morphTargets,j.morphNormals=G.morphNormals,j.morphColors=G.morphColors,j.morphTargetsCount=G.morphTargetsCount,j.numClippingPlanes=G.numClippingPlanes,j.numIntersection=G.numClipIntersection,j.vertexAlphas=G.vertexAlphas,j.vertexTangents=G.vertexTangents,j.toneMapping=G.toneMapping}function Yt(T,G,j,$,Y){G.isScene!==!0&&(G=It),I.resetTextureUnits();const Tt=G.fog,Dt=$.isMeshStandardMaterial?G.environment:null,$t=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:As,Bt=($.isMeshStandardMaterial?W:S).get($.envMap||Dt),Qt=$.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ae=!!j.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Vt=!!j.morphAttributes.position,de=!!j.morphAttributes.normal,ve=!!j.morphAttributes.color;let we=ui;$.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(we=_.toneMapping);const Re=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,xe=Re!==void 0?Re.length:0,ie=At.get($),_n=m.state.lights;if(at===!0&&(gt===!0||T!==v)){const Ne=T===v&&$.id===y;bt.setState($,T,Ne)}let Ee=!1;$.version===ie.__version?(ie.needsLights&&ie.lightsStateVersion!==_n.state.version||ie.outputColorSpace!==$t||Y.isBatchedMesh&&ie.batching===!1||!Y.isBatchedMesh&&ie.batching===!0||Y.isBatchedMesh&&ie.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&ie.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&ie.instancing===!1||!Y.isInstancedMesh&&ie.instancing===!0||Y.isSkinnedMesh&&ie.skinning===!1||!Y.isSkinnedMesh&&ie.skinning===!0||Y.isInstancedMesh&&ie.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&ie.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&ie.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&ie.instancingMorph===!1&&Y.morphTexture!==null||ie.envMap!==Bt||$.fog===!0&&ie.fog!==Tt||ie.numClippingPlanes!==void 0&&(ie.numClippingPlanes!==bt.numPlanes||ie.numIntersection!==bt.numIntersection)||ie.vertexAlphas!==Qt||ie.vertexTangents!==ae||ie.morphTargets!==Vt||ie.morphNormals!==de||ie.morphColors!==ve||ie.toneMapping!==we||ie.morphTargetsCount!==xe)&&(Ee=!0):(Ee=!0,ie.__version=$.version);let Oe=ie.currentProgram;Ee===!0&&(Oe=Gt($,G,Y));let on=!1,be=!1,Qe=!1;const Ae=Oe.getUniforms(),Je=ie.uniforms;if(ht.useProgram(Oe.program)&&(on=!0,be=!0,Qe=!0),$.id!==y&&(y=$.id,be=!0),on||v!==T){ht.buffers.depth.getReversed()?(ut.copy(T.projectionMatrix),Vu(ut),Wu(ut),Ae.setValue(z,"projectionMatrix",ut)):Ae.setValue(z,"projectionMatrix",T.projectionMatrix),Ae.setValue(z,"viewMatrix",T.matrixWorldInverse);const Dn=Ae.map.cameraPosition;Dn!==void 0&&Dn.setValue(z,dt.setFromMatrixPosition(T.matrixWorld)),Et.logarithmicDepthBuffer&&Ae.setValue(z,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Ae.setValue(z,"isOrthographic",T.isOrthographicCamera===!0),v!==T&&(v=T,be=!0,Qe=!0)}if(Y.isSkinnedMesh){Ae.setOptional(z,Y,"bindMatrix"),Ae.setOptional(z,Y,"bindMatrixInverse");const Ne=Y.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),Ae.setValue(z,"boneTexture",Ne.boneTexture,I))}Y.isBatchedMesh&&(Ae.setOptional(z,Y,"batchingTexture"),Ae.setValue(z,"batchingTexture",Y._matricesTexture,I),Ae.setOptional(z,Y,"batchingIdTexture"),Ae.setValue(z,"batchingIdTexture",Y._indirectTexture,I),Ae.setOptional(z,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Ae.setValue(z,"batchingColorTexture",Y._colorsTexture,I));const bn=j.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&ce.update(Y,j,Oe),(be||ie.receiveShadow!==Y.receiveShadow)&&(ie.receiveShadow=Y.receiveShadow,Ae.setValue(z,"receiveShadow",Y.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Je.envMap.value=Bt,Je.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&G.environment!==null&&(Je.envMapIntensity.value=G.environmentIntensity),be&&(Ae.setValue(z,"toneMappingExposure",_.toneMappingExposure),ie.needsLights&&ne(Je,Qe),Tt&&$.fog===!0&&Ct.refreshFogUniforms(Je,Tt),Ct.refreshMaterialUniforms(Je,$,V,J,m.state.transmissionRenderTarget[T.id]),Ko.upload(z,Xt(ie),Je,I)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Ko.upload(z,Xt(ie),Je,I),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Ae.setValue(z,"center",Y.center),Ae.setValue(z,"modelViewMatrix",Y.modelViewMatrix),Ae.setValue(z,"normalMatrix",Y.normalMatrix),Ae.setValue(z,"modelMatrix",Y.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Ne=$.uniformsGroups;for(let Dn=0,Tn=Ne.length;Dn<Tn;Dn++){const Ds=Ne[Dn];Z.update(Ds,Oe),Z.bind(Ds,Oe)}}return Oe}function ne(T,G){T.ambientLightColor.needsUpdate=G,T.lightProbe.needsUpdate=G,T.directionalLights.needsUpdate=G,T.directionalLightShadows.needsUpdate=G,T.pointLights.needsUpdate=G,T.pointLightShadows.needsUpdate=G,T.spotLights.needsUpdate=G,T.spotLightShadows.needsUpdate=G,T.rectAreaLights.needsUpdate=G,T.hemisphereLights.needsUpdate=G}function re(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,G,j){At.get(T.texture).__webglTexture=G,At.get(T.depthTexture).__webglTexture=j;const $=At.get(T);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=j===void 0,$.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,G){const j=At.get(T);j.__webglFramebuffer=G,j.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(T,G=0,j=0){R=T,A=G,C=j;let $=!0,Y=null,Tt=!1,Dt=!1;if(T){const Bt=At.get(T);if(Bt.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(z.FRAMEBUFFER,null),$=!1;else if(Bt.__webglFramebuffer===void 0)I.setupRenderTarget(T);else if(Bt.__hasExternalTextures)I.rebindTextures(T,At.get(T.texture).__webglTexture,At.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Vt=T.depthTexture;if(Bt.__boundDepthTexture!==Vt){if(Vt!==null&&At.has(Vt)&&(T.width!==Vt.image.width||T.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(T)}}const Qt=T.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Dt=!0);const ae=At.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ae[G])?Y=ae[G][j]:Y=ae[G],Tt=!0):T.samples>0&&I.useMultisampledRTT(T)===!1?Y=At.get(T).__webglMultisampledFramebuffer:Array.isArray(ae)?Y=ae[j]:Y=ae,b.copy(T.viewport),D.copy(T.scissor),L=T.scissorTest}else b.copy(Rt).multiplyScalar(V).floor(),D.copy(Pt).multiplyScalar(V).floor(),L=qt;if(ht.bindFramebuffer(z.FRAMEBUFFER,Y)&&$&&ht.drawBuffers(T,Y),ht.viewport(b),ht.scissor(D),ht.setScissorTest(L),Tt){const Bt=At.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+G,Bt.__webglTexture,j)}else if(Dt){const Bt=At.get(T.texture),Qt=G||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Bt.__webglTexture,j||0,Qt)}y=-1},this.readRenderTargetPixels=function(T,G,j,$,Y,Tt,Dt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $t=At.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Dt!==void 0&&($t=$t[Dt]),$t){ht.bindFramebuffer(z.FRAMEBUFFER,$t);try{const Bt=T.texture,Qt=Bt.format,ae=Bt.type;if(!Et.textureFormatReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Et.textureTypeReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=T.width-$&&j>=0&&j<=T.height-Y&&z.readPixels(G,j,$,Y,le.convert(Qt),le.convert(ae),Tt)}finally{const Bt=R!==null?At.get(R).__webglFramebuffer:null;ht.bindFramebuffer(z.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(T,G,j,$,Y,Tt,Dt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $t=At.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Dt!==void 0&&($t=$t[Dt]),$t){const Bt=T.texture,Qt=Bt.format,ae=Bt.type;if(!Et.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Et.textureTypeReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=T.width-$&&j>=0&&j<=T.height-Y){ht.bindFramebuffer(z.FRAMEBUFFER,$t);const Vt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Vt),z.bufferData(z.PIXEL_PACK_BUFFER,Tt.byteLength,z.STREAM_READ),z.readPixels(G,j,$,Y,le.convert(Qt),le.convert(ae),0);const de=R!==null?At.get(R).__webglFramebuffer:null;ht.bindFramebuffer(z.FRAMEBUFFER,de);const ve=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Gu(z,ve,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Vt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Tt),z.deleteBuffer(Vt),z.deleteSync(ve),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,G=null,j=0){T.isTexture!==!0&&(Xs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,T=arguments[1]);const $=Math.pow(2,-j),Y=Math.floor(T.image.width*$),Tt=Math.floor(T.image.height*$),Dt=G!==null?G.x:0,$t=G!==null?G.y:0;I.setTexture2D(T,0),z.copyTexSubImage2D(z.TEXTURE_2D,j,0,0,Dt,$t,Y,Tt),ht.unbindTexture()},this.copyTextureToTexture=function(T,G,j=null,$=null,Y=0){T.isTexture!==!0&&(Xs("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,T=arguments[1],G=arguments[2],Y=arguments[3]||0,j=null);let Tt,Dt,$t,Bt,Qt,ae,Vt,de,ve;const we=T.isCompressedTexture?T.mipmaps[Y]:T.image;j!==null?(Tt=j.max.x-j.min.x,Dt=j.max.y-j.min.y,$t=j.isBox3?j.max.z-j.min.z:1,Bt=j.min.x,Qt=j.min.y,ae=j.isBox3?j.min.z:0):(Tt=we.width,Dt=we.height,$t=we.depth||1,Bt=0,Qt=0,ae=0),$!==null?(Vt=$.x,de=$.y,ve=$.z):(Vt=0,de=0,ve=0);const Re=le.convert(G.format),xe=le.convert(G.type);let ie;G.isData3DTexture?(I.setTexture3D(G,0),ie=z.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(I.setTexture2DArray(G,0),ie=z.TEXTURE_2D_ARRAY):(I.setTexture2D(G,0),ie=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,G.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,G.unpackAlignment);const _n=z.getParameter(z.UNPACK_ROW_LENGTH),Ee=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Oe=z.getParameter(z.UNPACK_SKIP_PIXELS),on=z.getParameter(z.UNPACK_SKIP_ROWS),be=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,we.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,we.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Bt),z.pixelStorei(z.UNPACK_SKIP_ROWS,Qt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,ae);const Qe=T.isDataArrayTexture||T.isData3DTexture,Ae=G.isDataArrayTexture||G.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const Je=At.get(T),bn=At.get(G),Ne=At.get(Je.__renderTarget),Dn=At.get(bn.__renderTarget);ht.bindFramebuffer(z.READ_FRAMEBUFFER,Ne.__webglFramebuffer),ht.bindFramebuffer(z.DRAW_FRAMEBUFFER,Dn.__webglFramebuffer);for(let Tn=0;Tn<$t;Tn++)Qe&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,At.get(T).__webglTexture,Y,ae+Tn),T.isDepthTexture?(Ae&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,At.get(G).__webglTexture,Y,ve+Tn),z.blitFramebuffer(Bt,Qt,Tt,Dt,Vt,de,Tt,Dt,z.DEPTH_BUFFER_BIT,z.NEAREST)):Ae?z.copyTexSubImage3D(ie,Y,Vt,de,ve+Tn,Bt,Qt,Tt,Dt):z.copyTexSubImage2D(ie,Y,Vt,de,ve+Tn,Bt,Qt,Tt,Dt);ht.bindFramebuffer(z.READ_FRAMEBUFFER,null),ht.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ae?T.isDataTexture||T.isData3DTexture?z.texSubImage3D(ie,Y,Vt,de,ve,Tt,Dt,$t,Re,xe,we.data):G.isCompressedArrayTexture?z.compressedTexSubImage3D(ie,Y,Vt,de,ve,Tt,Dt,$t,Re,we.data):z.texSubImage3D(ie,Y,Vt,de,ve,Tt,Dt,$t,Re,xe,we):T.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Y,Vt,de,Tt,Dt,Re,xe,we.data):T.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Y,Vt,de,we.width,we.height,Re,we.data):z.texSubImage2D(z.TEXTURE_2D,Y,Vt,de,Tt,Dt,Re,xe,we);z.pixelStorei(z.UNPACK_ROW_LENGTH,_n),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ee),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Oe),z.pixelStorei(z.UNPACK_SKIP_ROWS,on),z.pixelStorei(z.UNPACK_SKIP_IMAGES,be),Y===0&&G.generateMipmaps&&z.generateMipmap(ie),ht.unbindTexture()},this.copyTextureToTexture3D=function(T,G,j=null,$=null,Y=0){return T.isTexture!==!0&&(Xs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,$=arguments[1]||null,T=arguments[2],G=arguments[3],Y=arguments[4]||0),Xs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,G,j,$,Y)},this.initRenderTarget=function(T){At.get(T).__webglFramebuffer===void 0&&I.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?I.setTextureCube(T,0):T.isData3DTexture?I.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?I.setTexture2DArray(T,0):I.setTexture2D(T,0),ht.unbindTexture()},this.resetState=function(){A=0,C=0,R=null,ht.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Te._getDrawingBufferColorSpace(t),e.unpackColorSpace=Te._getUnpackColorSpace()}}class cr{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new pe(t),this.density=e}clone(){return new cr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Rh extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class eg{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ga,this.updateRanges=[],this.version=0,this.uuid=jn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const rn=new k;class tr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Un(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ze(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Un(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Un(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Un(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Un(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array),o=ze(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new Ze(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new tr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ph extends Rs{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let is;const Fs=new k,ss=new k,os=new k,rs=new pt,Bs=new pt,Ih=new Ie,zo=new k,Hs=new k,Uo=new k,Sl=new pt,Yr=new pt,El=new pt;class ng extends Be{constructor(t=new Ph){if(super(),this.isSprite=!0,this.type="Sprite",is===void 0){is=new Le;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new eg(e,5);is.setIndex([0,1,2,0,2,3]),is.setAttribute("position",new tr(n,3,0,!1)),is.setAttribute("uv",new tr(n,2,3,!1))}this.geometry=is,this.material=t,this.center=new pt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ss.setFromMatrixScale(this.matrixWorld),Ih.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),os.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ss.multiplyScalar(-os.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;No(zo.set(-.5,-.5,0),os,r,ss,s,o),No(Hs.set(.5,-.5,0),os,r,ss,s,o),No(Uo.set(.5,.5,0),os,r,ss,s,o),Sl.set(0,0),Yr.set(1,0),El.set(1,1);let a=t.ray.intersectTriangle(zo,Hs,Uo,!1,Fs);if(a===null&&(No(Hs.set(-.5,.5,0),os,r,ss,s,o),Yr.set(0,1),a=t.ray.intersectTriangle(zo,Uo,Hs,!1,Fs),a===null))return;const c=t.ray.origin.distanceTo(Fs);c<t.near||c>t.far||e.push({distance:c,point:Fs.clone(),uv:yn.getInterpolation(Fs,zo,Hs,Uo,Sl,Yr,El,new pt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function No(i,t,e,n,s,o){rs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Bs.x=o*rs.x-s*rs.y,Bs.y=s*rs.x+o*rs.y):Bs.copy(rs),i.copy(t),i.x+=Bs.x,i.y+=Bs.y,i.applyMatrix4(Ih)}class ig extends sn{constructor(t=null,e=1,n=1,s,o,r,a,c,l=mn,h=mn,u,d){super(null,r,a,c,l,h,s,o,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class bl extends Ze{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const as=new Ie,Tl=new Ie,Oo=[],Al=new ki,sg=new Ie,ks=new E,Gs=new lo;class Pi extends E{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new bl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,sg)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ki),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,as),Al.copy(t.boundingBox).applyMatrix4(as),this.boundingBox.union(Al)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new lo),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,as),Gs.copy(t.boundingSphere).applyMatrix4(as),this.boundingSphere.union(Gs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(ks.geometry=this.geometry,ks.material=this.material,ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gs.copy(this.boundingSphere),Gs.applyMatrix4(n),t.ray.intersectsSphere(Gs)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,as),Tl.multiplyMatrices(n,as),ks.matrixWorld=Tl,ks.raycast(t,Oo);for(let r=0,a=Oo.length;r<a;r++){const c=Oo[r];c.instanceId=o,c.object=this,e.push(c)}Oo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new bl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ig(new Float32Array(s*this.count),s,this.count,rc,Fn));const o=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=s*t;o[c]=a,o.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class $e extends sn{constructor(t,e,n,s,o,r,a,c,l){super(t,e,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Vn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);const h=n[s],d=n[s+1]-h,f=(r-h)/d;return(s+f)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new pt:new k);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new k,s=[],o=[],r=[],a=new k,c=new Ie;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new k)}o[0]=new k,r[0]=new k;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(je(s[f-1].dot(s[f]),-1,1));o[f].applyMatrix4(c.makeRotationAxis(a,g))}r[f].crossVectors(s[f],o[f])}if(e===!0){let f=Math.acos(je(o[0].dot(o[t]),-1,1));f/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let g=1;g<=t;g++)o[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class fc extends Vn{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new pt){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class og extends fc{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function pc(){let i=0,t=0,e=0,n=0;function s(o,r,a,c){i=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,h,u){let d=(r-o)/l-(a-o)/(l+h)+(a-r)/h,f=(a-r)/h-(c-r)/(h+u)+(c-a)/u;d*=h,f*=h,s(r,a,d,f)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const Fo=new k,qr=new pc,Zr=new pc,Jr=new pc;class rg extends Vn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%o]:(Fo.subVectors(s[0],s[1]).add(s[0]),l=Fo);const u=s[a%o],d=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(Fo.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=Fo),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),qr.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,x,p),Zr.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,x,p),Jr.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(qr.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Zr.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Jr.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(qr.calc(c),Zr.calc(c),Jr.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Cl(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*i+e}function ag(i,t){const e=1-i;return e*e*t}function cg(i,t){return 2*(1-i)*i*t}function lg(i,t){return i*i*t}function Zs(i,t,e,n){return ag(i,t)+cg(i,e)+lg(i,n)}function hg(i,t){const e=1-i;return e*e*e*t}function ug(i,t){const e=1-i;return 3*e*e*i*t}function dg(i,t){return 3*(1-i)*i*i*t}function fg(i,t){return i*i*i*t}function Js(i,t,e,n,s){return hg(i,t)+ug(i,e)+dg(i,n)+fg(i,s)}class Lh extends Vn{constructor(t=new pt,e=new pt,n=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new pt){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Js(t,s.x,o.x,r.x,a.x),Js(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class pg extends Vn{constructor(t=new k,e=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new k){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Js(t,s.x,o.x,r.x,a.x),Js(t,s.y,o.y,r.y,a.y),Js(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Dh extends Vn{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class mg extends Vn{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zh extends Vn{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(Zs(t,s.x,o.x,r.x),Zs(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gg extends Vn{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(Zs(t,s.x,o.x,r.x),Zs(t,s.y,o.y,r.y),Zs(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Uh extends Vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],h=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return n.set(Cl(a,c.x,l.x,h.x,u.x),Cl(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new pt().fromArray(s))}return this}}var Xa=Object.freeze({__proto__:null,ArcCurve:og,CatmullRomCurve3:rg,CubicBezierCurve:Lh,CubicBezierCurve3:pg,EllipseCurve:fc,LineCurve:Dh,LineCurve3:mg,QuadraticBezierCurve:zh,QuadraticBezierCurve3:gg,SplineCurve:Uh});class xg extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xa[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Xa[s.type]().fromJSON(s))}return this}}class Ya extends xg{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Dh(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new zh(this.currentPoint.clone(),new pt(t,e),new pt(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new Lh(this.currentPoint.clone(),new pt(t,e),new pt(n,s),new pt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Uh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,o,r,a,c),this}absellipse(t,e,n,s,o,r,a,c){const l=new fc(t,e,n,s,o,r,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class di extends Le{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=je(s,0,Math.PI*2);const o=[],r=[],a=[],c=[],l=[],h=1/e,u=new k,d=new pt,f=new k,g=new k,x=new k;let p=0,m=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:p=t[w+1].x-t[w].x,m=t[w+1].y-t[w].y,f.x=m*1,f.y=-p,f.z=m*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:p=t[w+1].x-t[w].x,m=t[w+1].y-t[w].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(g)}for(let w=0;w<=e;w++){const M=n+w*h*s,_=Math.sin(M),P=Math.cos(M);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*_,u.y=t[A].y,u.z=t[A].x*P,r.push(u.x,u.y,u.z),d.x=w/e,d.y=A/(t.length-1),a.push(d.x,d.y);const C=c[3*A+0]*_,R=c[3*A+1],y=c[3*A+0]*P;l.push(C,R,y)}}for(let w=0;w<e;w++)for(let M=0;M<t.length-1;M++){const _=M+w*t.length,P=_,A=_+t.length,C=_+t.length+1,R=_+1;o.push(P,A,R),o.push(C,R,A)}this.setIndex(o),this.setAttribute("position",new he(r,3)),this.setAttribute("uv",new he(a,2)),this.setAttribute("normal",new he(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new di(t.points,t.segments,t.phiStart,t.phiLength)}}class cn extends di{constructor(t=1,e=1,n=4,s=8){const o=new Ya;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new cn(t.radius,t.length,t.capSegments,t.radialSegments)}}class lr extends Le{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new k,h=new pt;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),r.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(r[d]/t+1)/2,h.y=(r[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new he(r,3)),this.setAttribute("normal",new he(a,3)),this.setAttribute("uv",new he(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Wt extends Le{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const h=[],u=[],d=[],f=[];let g=0;const x=[],p=n/2;let m=0;w(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new he(u,3)),this.setAttribute("normal",new he(d,3)),this.setAttribute("uv",new he(f,2));function w(){const _=new k,P=new k;let A=0;const C=(e-t)/n;for(let R=0;R<=o;R++){const y=[],v=R/o,b=v*(e-t)+t;for(let D=0;D<=s;D++){const L=D/s,N=L*c+a,F=Math.sin(N),U=Math.cos(N);P.x=b*F,P.y=-v*n+p,P.z=b*U,u.push(P.x,P.y,P.z),_.set(F,C,U).normalize(),d.push(_.x,_.y,_.z),f.push(L,1-v),y.push(g++)}x.push(y)}for(let R=0;R<s;R++)for(let y=0;y<o;y++){const v=x[y][R],b=x[y+1][R],D=x[y+1][R+1],L=x[y][R+1];(t>0||y!==0)&&(h.push(v,b,L),A+=3),(e>0||y!==o-1)&&(h.push(b,D,L),A+=3)}l.addGroup(m,A,0),m+=A}function M(_){const P=g,A=new pt,C=new k;let R=0;const y=_===!0?t:e,v=_===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,p*v,0),d.push(0,v,0),f.push(.5,.5),g++;const b=g;for(let D=0;D<=s;D++){const N=D/s*c+a,F=Math.cos(N),U=Math.sin(N);C.x=y*U,C.y=p*v,C.z=y*F,u.push(C.x,C.y,C.z),d.push(0,v,0),A.x=F*.5+.5,A.y=U*.5*v+.5,f.push(A.x,A.y),g++}for(let D=0;D<s;D++){const L=P+D,N=b+D;_===!0?h.push(N,N+1,L):h.push(N+1,N,L),R+=3}l.addGroup(m,R,_===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ei extends Wt{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new ei(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class hr extends Le{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),l(n),h(),this.setAttribute("position",new he(o,3)),this.setAttribute("normal",new he(o.slice(),3)),this.setAttribute("uv",new he(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){const M=new k,_=new k,P=new k;for(let A=0;A<e.length;A+=3)f(e[A+0],M),f(e[A+1],_),f(e[A+2],P),c(M,_,P,w)}function c(w,M,_,P){const A=P+1,C=[];for(let R=0;R<=A;R++){C[R]=[];const y=w.clone().lerp(_,R/A),v=M.clone().lerp(_,R/A),b=A-R;for(let D=0;D<=b;D++)D===0&&R===A?C[R][D]=y:C[R][D]=y.clone().lerp(v,D/b)}for(let R=0;R<A;R++)for(let y=0;y<2*(A-R)-1;y++){const v=Math.floor(y/2);y%2===0?(d(C[R][v+1]),d(C[R+1][v]),d(C[R][v])):(d(C[R][v+1]),d(C[R+1][v+1]),d(C[R+1][v]))}}function l(w){const M=new k;for(let _=0;_<o.length;_+=3)M.x=o[_+0],M.y=o[_+1],M.z=o[_+2],M.normalize().multiplyScalar(w),o[_+0]=M.x,o[_+1]=M.y,o[_+2]=M.z}function h(){const w=new k;for(let M=0;M<o.length;M+=3){w.x=o[M+0],w.y=o[M+1],w.z=o[M+2];const _=p(w)/2/Math.PI+.5,P=m(w)/Math.PI+.5;r.push(_,1-P)}g(),u()}function u(){for(let w=0;w<r.length;w+=6){const M=r[w+0],_=r[w+2],P=r[w+4],A=Math.max(M,_,P),C=Math.min(M,_,P);A>.9&&C<.1&&(M<.2&&(r[w+0]+=1),_<.2&&(r[w+2]+=1),P<.2&&(r[w+4]+=1))}}function d(w){o.push(w.x,w.y,w.z)}function f(w,M){const _=w*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function g(){const w=new k,M=new k,_=new k,P=new k,A=new pt,C=new pt,R=new pt;for(let y=0,v=0;y<o.length;y+=9,v+=6){w.set(o[y+0],o[y+1],o[y+2]),M.set(o[y+3],o[y+4],o[y+5]),_.set(o[y+6],o[y+7],o[y+8]),A.set(r[v+0],r[v+1]),C.set(r[v+2],r[v+3]),R.set(r[v+4],r[v+5]),P.copy(w).add(M).add(_).divideScalar(3);const b=p(P);x(A,v+0,w,b),x(C,v+2,M,b),x(R,v+4,_,b)}}function x(w,M,_,P){P<0&&w.x===1&&(r[M]=w.x-1),_.x===0&&_.z===0&&(r[M]=P/2/Math.PI+.5)}function p(w){return Math.atan2(w.z,-w.x)}function m(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hr(t.vertices,t.indices,t.radius,t.details)}}class Fi extends hr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Fi(t.radius,t.detail)}}class Gn extends Ya{constructor(t){super(t),this.uuid=jn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Ya().fromJSON(s))}return this}}const _g={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let o=Nh(i,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,c,l,h,u,d,f;if(n&&(o=Sg(i,t,o,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)u=i[g],d=i[g+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);f=Math.max(l-a,h-c),f=f!==0?32767/f:0}return no(o,r,e,a,c,f,0),r}};function Nh(i,t,e,n,s){let o,r;if(s===zg(i,t,e,n)>0)for(o=t;o<e;o+=n)r=Rl(o,i[o],i[o+1],r);else for(o=e-n;o>=t;o-=n)r=Rl(o,i[o],i[o+1],r);return r&&ur(r,r.next)&&(so(r),r=r.next),r}function Bi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ur(e,e.next)||Fe(e.prev,e,e.next)===0)){if(so(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function no(i,t,e,n,s,o,r){if(!i)return;!r&&o&&Cg(i,n,s,o);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,o?Mg(i,n,s,o):vg(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),so(i),i=l.next,a=l.next;continue}if(i=l,i===a){r?r===1?(i=wg(Bi(i),t,e),no(i,t,e,n,s,o,2)):r===2&&yg(i,t,e,n,s,o):no(Bi(i),t,e,n,s,o,1);break}}}function vg(i){const t=i.prev,e=i,n=i.next;if(Fe(t,e,n)>=0)return!1;const s=t.x,o=e.x,r=n.x,a=t.y,c=e.y,l=n.y,h=s<o?s<r?s:r:o<r?o:r,u=a<c?a<l?a:l:c<l?c:l,d=s>o?s>r?s:r:o>r?o:r,f=a>c?a>l?a:l:c>l?c:l;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&hs(s,a,o,c,r,l,g.x,g.y)&&Fe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Mg(i,t,e,n){const s=i.prev,o=i,r=i.next;if(Fe(s,o,r)>=0)return!1;const a=s.x,c=o.x,l=r.x,h=s.y,u=o.y,d=r.y,f=a<c?a<l?a:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,x=a>c?a>l?a:l:c>l?c:l,p=h>u?h>d?h:d:u>d?u:d,m=qa(f,g,t,e,n),w=qa(x,p,t,e,n);let M=i.prevZ,_=i.nextZ;for(;M&&M.z>=m&&_&&_.z<=w;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=p&&M!==s&&M!==r&&hs(a,h,c,u,l,d,M.x,M.y)&&Fe(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=f&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==r&&hs(a,h,c,u,l,d,_.x,_.y)&&Fe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=m;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=p&&M!==s&&M!==r&&hs(a,h,c,u,l,d,M.x,M.y)&&Fe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=w;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==r&&hs(a,h,c,u,l,d,_.x,_.y)&&Fe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function wg(i,t,e){let n=i;do{const s=n.prev,o=n.next.next;!ur(s,o)&&Oh(s,n,n.next,o)&&io(s,o)&&io(o,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(o.i/e|0),so(n),so(n.next),n=i=o),n=n.next}while(n!==i);return Bi(n)}function yg(i,t,e,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Ig(r,a)){let c=Fh(r,a);r=Bi(r,r.next),c=Bi(c,c.next),no(r,t,e,n,s,o,0),no(c,t,e,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function Sg(i,t,e,n){const s=[];let o,r,a,c,l;for(o=0,r=t.length;o<r;o++)a=t[o]*n,c=o<r-1?t[o+1]*n:i.length,l=Nh(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Pg(l));for(s.sort(Eg),o=0;o<s.length;o++)e=bg(s[o],e);return e}function Eg(i,t){return i.x-t.x}function bg(i,t){const e=Tg(i,t);if(!e)return t;const n=Fh(e,i);return Bi(n,n.next),Bi(e,e.next)}function Tg(i,t){let e=t,n=-1/0,s;const o=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const d=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=o&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===o))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0,u;e=s;do o>=e.x&&e.x>=c&&o!==e.x&&hs(r<l?o:n,r,c,l,r<l?n:o,r,e.x,e.y)&&(u=Math.abs(r-e.y)/(o-e.x),io(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Ag(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function Ag(i,t){return Fe(i.prev,i,t.prev)<0&&Fe(t.next,i,i.next)<0}function Cg(i,t,e,n){let s=i;do s.z===0&&(s.z=qa(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Rg(s)}function Rg(i){let t,e,n,s,o,r,a,c,l=1;do{for(e=i,i=null,o=null,r=0;e;){for(r++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;e=n}o.nextZ=null,l*=2}while(r>1);return i}function qa(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Pg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function hs(i,t,e,n,s,o,r,a){return(s-r)*(t-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(n-a)}function Ig(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Lg(i,t)&&(io(i,t)&&io(t,i)&&Dg(i,t)&&(Fe(i.prev,i,t.prev)||Fe(i,t.prev,t))||ur(i,t)&&Fe(i.prev,i,i.next)>0&&Fe(t.prev,t,t.next)>0)}function Fe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ur(i,t){return i.x===t.x&&i.y===t.y}function Oh(i,t,e,n){const s=Ho(Fe(i,t,e)),o=Ho(Fe(i,t,n)),r=Ho(Fe(e,n,i)),a=Ho(Fe(e,n,t));return!!(s!==o&&r!==a||s===0&&Bo(i,e,t)||o===0&&Bo(i,n,t)||r===0&&Bo(e,i,n)||a===0&&Bo(e,t,n))}function Bo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ho(i){return i>0?1:i<0?-1:0}function Lg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Oh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function io(i,t){return Fe(i.prev,i,i.next)<0?Fe(i,t,i.next)>=0&&Fe(i,i.prev,t)>=0:Fe(i,t,i.prev)<0||Fe(i,i.next,t)<0}function Dg(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Fh(i,t){const e=new Za(i.i,i.x,i.y),n=new Za(t.i,t.x,t.y),s=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function Rl(i,t,e,n){const s=new Za(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function so(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Za(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function zg(i,t,e,n){let s=0;for(let o=t,r=e-n;o<e;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}class fi{static area(t){const e=t.length;let n=0;for(let s=e-1,o=0;o<e;s=o++)n+=t[s].x*t[o].y-t[o].x*t[s].y;return n*.5}static isClockWise(t){return fi.area(t)<0}static triangulateShape(t,e){const n=[],s=[],o=[];Pl(t),Il(n,t);let r=t.length;e.forEach(Pl);for(let c=0;c<e.length;c++)s.push(r),r+=e[c].length,Il(n,e[c]);const a=_g.triangulate(n,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function Pl(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Il(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class bs extends Le{constructor(t=new Gn([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new he(s,3)),this.setAttribute("uv",new he(o,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:Ug;let M,_=!1,P,A,C,R;m&&(M=m.getSpacedPoints(h),_=!0,d=!1,P=m.computeFrenetFrames(h,!1),A=new k,C=new k,R=new k),d||(p=0,f=0,g=0,x=0);const y=a.extractPoints(l);let v=y.shape;const b=y.holes;if(!fi.isClockWise(v)){v=v.reverse();for(let H=0,q=b.length;H<q;H++){const z=b[H];fi.isClockWise(z)&&(b[H]=z.reverse())}}const L=fi.triangulateShape(v,b),N=v;for(let H=0,q=b.length;H<q;H++){const z=b[H];v=v.concat(z)}function F(H,q,z){return q||console.error("THREE.ExtrudeGeometry: vec does not exist"),H.clone().addScaledVector(q,z)}const U=v.length,J=L.length;function V(H,q,z){let yt,rt,Et;const ht=H.x-q.x,Lt=H.y-q.y,At=z.x-H.x,I=z.y-H.y,S=ht*ht+Lt*Lt,W=ht*I-Lt*At;if(Math.abs(W)>Number.EPSILON){const et=Math.sqrt(S),mt=Math.sqrt(At*At+I*I),nt=q.x-Lt/et,zt=q.y+ht/et,Ct=z.x-I/mt,Ut=z.y+At/mt,me=((Ct-nt)*I-(Ut-zt)*At)/(ht*I-Lt*At);yt=nt+ht*me-H.x,rt=zt+Lt*me-H.y;const bt=yt*yt+rt*rt;if(bt<=2)return new pt(yt,rt);Et=Math.sqrt(bt/2)}else{let et=!1;ht>Number.EPSILON?At>Number.EPSILON&&(et=!0):ht<-Number.EPSILON?At<-Number.EPSILON&&(et=!0):Math.sign(Lt)===Math.sign(I)&&(et=!0),et?(yt=-Lt,rt=ht,Et=Math.sqrt(S)):(yt=ht,rt=Lt,Et=Math.sqrt(S/2))}return new pt(yt/Et,rt/Et)}const xt=[];for(let H=0,q=N.length,z=q-1,yt=H+1;H<q;H++,z++,yt++)z===q&&(z=0),yt===q&&(yt=0),xt[H]=V(N[H],N[z],N[yt]);const vt=[];let Rt,Pt=xt.concat();for(let H=0,q=b.length;H<q;H++){const z=b[H];Rt=[];for(let yt=0,rt=z.length,Et=rt-1,ht=yt+1;yt<rt;yt++,Et++,ht++)Et===rt&&(Et=0),ht===rt&&(ht=0),Rt[yt]=V(z[yt],z[Et],z[ht]);vt.push(Rt),Pt=Pt.concat(Rt)}for(let H=0;H<p;H++){const q=H/p,z=f*Math.cos(q*Math.PI/2),yt=g*Math.sin(q*Math.PI/2)+x;for(let rt=0,Et=N.length;rt<Et;rt++){const ht=F(N[rt],xt[rt],yt);ut(ht.x,ht.y,-z)}for(let rt=0,Et=b.length;rt<Et;rt++){const ht=b[rt];Rt=vt[rt];for(let Lt=0,At=ht.length;Lt<At;Lt++){const I=F(ht[Lt],Rt[Lt],yt);ut(I.x,I.y,-z)}}}const qt=g+x;for(let H=0;H<U;H++){const q=d?F(v[H],Pt[H],qt):v[H];_?(C.copy(P.normals[0]).multiplyScalar(q.x),A.copy(P.binormals[0]).multiplyScalar(q.y),R.copy(M[0]).add(C).add(A),ut(R.x,R.y,R.z)):ut(q.x,q.y,0)}for(let H=1;H<=h;H++)for(let q=0;q<U;q++){const z=d?F(v[q],Pt[q],qt):v[q];_?(C.copy(P.normals[H]).multiplyScalar(z.x),A.copy(P.binormals[H]).multiplyScalar(z.y),R.copy(M[H]).add(C).add(A),ut(R.x,R.y,R.z)):ut(z.x,z.y,u/h*H)}for(let H=p-1;H>=0;H--){const q=H/p,z=f*Math.cos(q*Math.PI/2),yt=g*Math.sin(q*Math.PI/2)+x;for(let rt=0,Et=N.length;rt<Et;rt++){const ht=F(N[rt],xt[rt],yt);ut(ht.x,ht.y,u+z)}for(let rt=0,Et=b.length;rt<Et;rt++){const ht=b[rt];Rt=vt[rt];for(let Lt=0,At=ht.length;Lt<At;Lt++){const I=F(ht[Lt],Rt[Lt],yt);_?ut(I.x,I.y+M[h-1].y,M[h-1].x+z):ut(I.x,I.y,u+z)}}}it(),at();function it(){const H=s.length/3;if(d){let q=0,z=U*q;for(let yt=0;yt<J;yt++){const rt=L[yt];ct(rt[2]+z,rt[1]+z,rt[0]+z)}q=h+p*2,z=U*q;for(let yt=0;yt<J;yt++){const rt=L[yt];ct(rt[0]+z,rt[1]+z,rt[2]+z)}}else{for(let q=0;q<J;q++){const z=L[q];ct(z[2],z[1],z[0])}for(let q=0;q<J;q++){const z=L[q];ct(z[0]+U*h,z[1]+U*h,z[2]+U*h)}}n.addGroup(H,s.length/3-H,0)}function at(){const H=s.length/3;let q=0;gt(N,q),q+=N.length;for(let z=0,yt=b.length;z<yt;z++){const rt=b[z];gt(rt,q),q+=rt.length}n.addGroup(H,s.length/3-H,1)}function gt(H,q){let z=H.length;for(;--z>=0;){const yt=z;let rt=z-1;rt<0&&(rt=H.length-1);for(let Et=0,ht=h+p*2;Et<ht;Et++){const Lt=U*Et,At=U*(Et+1),I=q+yt+Lt,S=q+rt+Lt,W=q+rt+At,et=q+yt+At;dt(I,S,W,et)}}}function ut(H,q,z){c.push(H),c.push(q),c.push(z)}function ct(H,q,z){Mt(H),Mt(q),Mt(z);const yt=s.length/3,rt=w.generateTopUV(n,s,yt-3,yt-2,yt-1);It(rt[0]),It(rt[1]),It(rt[2])}function dt(H,q,z,yt){Mt(H),Mt(q),Mt(yt),Mt(q),Mt(z),Mt(yt);const rt=s.length/3,Et=w.generateSideWallUV(n,s,rt-6,rt-3,rt-2,rt-1);It(Et[0]),It(Et[1]),It(Et[3]),It(Et[1]),It(Et[2]),It(Et[3])}function Mt(H){s.push(c[H*3+0]),s.push(c[H*3+1]),s.push(c[H*3+2])}function It(H){o.push(H.x),o.push(H.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Ng(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Xa[s.type]().fromJSON(s)),new bs(n,t.options)}}const Ug={generateTopUV:function(i,t,e,n,s){const o=t[e*3],r=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new pt(o,r),new pt(a,c),new pt(l,h)]},generateSideWallUV:function(i,t,e,n,s,o){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],x=t[o*3],p=t[o*3+1],m=t[o*3+2];return Math.abs(a-h)<Math.abs(r-l)?[new pt(r,1-c),new pt(l,1-u),new pt(d,1-g),new pt(x,1-m)]:[new pt(a,1-c),new pt(h,1-u),new pt(f,1-g),new pt(p,1-m)]}};function Ng(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const o=i[n];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class mc extends hr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new mc(t.radius,t.detail)}}class gc extends Le{constructor(t=.5,e=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let u=t;const d=(e-t)/s,f=new k,g=new pt;for(let x=0;x<=s;x++){for(let p=0;p<=n;p++){const m=o+p/n*r;f.x=u*Math.cos(m),f.y=u*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<s;x++){const p=x*(n+1);for(let m=0;m<n;m++){const w=m+p,M=w,_=w+n+1,P=w+n+2,A=w+1;a.push(M,_,A),a.push(_,P,A)}}this.setIndex(a),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(l,3)),this.setAttribute("uv",new he(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gc(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Gi extends Le{constructor(t=new Gn([new pt(0,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],o=[],r=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new he(s,3)),this.setAttribute("normal",new he(o,3)),this.setAttribute("uv",new he(r,2));function l(h){const u=s.length/3,d=h.extractPoints(e);let f=d.shape;const g=d.holes;fi.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){const w=g[p];fi.isClockWise(w)===!0&&(g[p]=w.reverse())}const x=fi.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){const w=g[p];f=f.concat(w)}for(let p=0,m=f.length;p<m;p++){const w=f[p];s.push(w.x,w.y,0),o.push(0,0,1),r.push(w.x,w.y)}for(let p=0,m=x.length;p<m;p++){const w=x[p],M=w[0]+u,_=w[1]+u,P=w[2]+u;n.push(M,_,P),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Og(e,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const r=e[t.shapes[s]];n.push(r)}return new Gi(n,t.curveSegments)}}function Og(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class ke extends Le{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const h=[],u=new k,d=new k,f=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){const w=[],M=m/n;let _=0;m===0&&r===0?_=.5/e:m===n&&c===Math.PI&&(_=-.5/e);for(let P=0;P<=e;P++){const A=P/e;u.x=-t*Math.cos(s+A*o)*Math.sin(r+M*a),u.y=t*Math.cos(r+M*a),u.z=t*Math.sin(s+A*o)*Math.sin(r+M*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),p.push(A+_,1-M),w.push(l++)}h.push(w)}for(let m=0;m<n;m++)for(let w=0;w<e;w++){const M=h[m][w+1],_=h[m][w],P=h[m+1][w],A=h[m+1][w+1];(m!==0||r>0)&&f.push(M,_,A),(m!==n-1||c<Math.PI)&&f.push(_,P,A)}this.setIndex(f),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(x,3)),this.setAttribute("uv",new he(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ke(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class In extends Le{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],c=[],l=[],h=new k,u=new k,d=new k;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const x=g/s*o,p=f/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(x),u.y=(t+e*Math.cos(p))*Math.sin(x),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const x=(s+1)*f+g-1,p=(s+1)*(f-1)+g-1,m=(s+1)*(f-1)+g,w=(s+1)*f+g;r.push(x,p,w),r.push(p,m,w)}this.setIndex(r),this.setAttribute("position",new he(a,3)),this.setAttribute("normal",new he(c,3)),this.setAttribute("uv",new he(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new In(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class X extends Rs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hh,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class xc extends Be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pe(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Bh extends xc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Kr=new Ie,Ll=new k,Dl=new k;class Hh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new uc,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ll.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ll),Dl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Dl),e.updateMatrixWorld(),Kr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Kr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const zl=new Ie,Vs=new k,$r=new k;class Fg extends Hh{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pt(4,2),this._viewportCount=6,this._viewports=[new Ue(2,1,1,1),new Ue(0,1,1,1),new Ue(3,1,1,1),new Ue(1,1,1,1),new Ue(3,0,1,1),new Ue(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Vs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Vs),$r.copy(n.position),$r.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt($r),n.updateMatrixWorld(),s.makeTranslation(-Vs.x,-Vs.y,-Vs.z),zl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zl)}}class er extends xc{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Fg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Bg extends Hh{constructor(){super(new Sh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class kh extends xc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.shadow=new Bg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Hg{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ul(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Ul();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Ul(){return performance.now()}const Nl=new Ie;class Gh{constructor(t,e,n=0,s=1/0){this.ray=new mh(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new hc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Nl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Nl),this}intersectObject(t,e=!0,n=[]){return Ja(t,this,n,e),n.sort(Ol),n}intersectObjects(t,e=!0,n=[]){for(let s=0,o=t.length;s<o;s++)Ja(t[s],this,n,e);return n.sort(Ol),n}}function Ol(i,t){return i.distance-t.distance}function Ja(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const o=i.children;for(let r=0,a=o.length;r<a;r++)Ja(o[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:nc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=nc);const Vh=15.8905,_c=49.0945,nr=6378137,oo=Math.PI/180,Wh=Math.cos(_c*oo);function He(i,t){const e=(i-Vh)*oo*nr*Wh,n=-(t-_c)*oo*nr;return{x:e,z:n}}function Xh(i,t){const e=Vh+i/(oo*nr*Wh),n=_c-t/(oo*nr);return{lon:e,lat:n}}function ko(i){let t=1/0,e=-1/0,n=1/0,s=-1/0,o=0,r=0;for(const c of i)c.x<t&&(t=c.x),c.x>e&&(e=c.x),c.z<n&&(n=c.z),c.z>s&&(s=c.z),o+=c.x,r+=c.z;const a=i.length||1;return{minX:t,maxX:e,minZ:n,maxZ:s,width:e-t,depth:s-n,centerX:o/a,centerZ:r/a}}function kg(i){if(!i||i.length<3)return{centerX:0,centerZ:0,length:10,thickness:10,angle:0};let t=1/0,e=null;for(let n=0;n<i.length;n++){const s=i[n],o=i[(n+1)%i.length],r=o.x-s.x,a=o.z-s.z,c=Math.hypot(r,a);if(c<.2)continue;const l=r/c,h=a/c,u=-h,d=l;let f=1/0,g=-1/0,x=1/0,p=-1/0;for(const _ of i){const P=_.x*l+_.z*h,A=_.x*u+_.z*d;P<f&&(f=P),P>g&&(g=P),A<x&&(x=A),A>p&&(p=A)}const m=g-f,w=p-x,M=m*w;if(M<t){t=M;const _=(f+g)/2,P=(x+p)/2,A=_*l+P*u,C=_*h+P*d,R=m>=w,y=R?m:w,v=R?w:m,b=R?l:u,L=Math.atan2(-(R?h:d),b);e={centerX:A,centerZ:C,length:y,thickness:v,angle:L}}}return e||{centerX:0,centerZ:0,length:10,thickness:10,angle:0}}const Fl=He(15.88279,49.10027);class Gg{constructor(){this.enabled=!0,this.grid=null,this.mesh=null,this.meshSize=0,this.meshSegments=0,this.meshHeights=null,this.bridges=[],this.waterways=[]}setWaterways(t){this.waterways=t||[],this.updateGeometry()}getWaterwayCarve(t,e){if(!this.waterways.length)return{depth:0,bankT:0};let n=0,s=0;for(let o=0;o<this.waterways.length;o++){const r=this.waterways[o];if(t<r.minX||t>r.maxX||e<r.minZ||e>r.maxZ)continue;let a=1/0;for(let l=0;l<r.segs.length;l++){const h=r.segs[l],u=t-h.ax,d=e-h.az,f=Math.max(0,Math.min(1,(u*h.dx+d*h.dz)/h.lenSq)),g=h.ax+f*h.dx,x=h.az+f*h.dz,p=(t-g)*(t-g)+(e-x)*(e-x);p<a&&(a=p)}const c=r.halfWidth+r.bankWidth;if(a<c*c){const l=Math.sqrt(a);let h=0;if(l<=r.halfWidth)h=1;else{const d=(l-r.halfWidth)/r.bankWidth;h=1-d*d*(3-2*d)}const u=h*r.depth;u>n&&(n=u),h>s&&(s=h)}}return{depth:n,bankT:s}}addBridgeSurface({ax:t,az:e,bx:n,bz:s,halfWidth:o,getHeightAtT:r}){const a=n-t,c=s-e,l=a*a+c*c;l<1e-4||this.bridges.push({ax:t,az:e,bx:n,bz:s,dx:a,dz:c,lenSq:l,len:Math.sqrt(l),halfWidth:o,getHeightAtT:r})}async loadOptionalDem(t="terrain.json"){const e=[t,"/"+t.replace(/^\/+/,""),"game/dist/"+t.replace(/^\/+/,""),"/game/dist/"+t.replace(/^\/+/,"")];for(const n of e)try{const s=await fetch(n);if(!s.ok)continue;const o=await s.json();if(!o||!Array.isArray(o.heights)||!o.cols||!o.rows)continue;const r=o.baseElevation??0,a=new Float32Array(o.heights.length);for(let c=0;c<o.heights.length;c++)a[c]=o.heights[c]-r;return this.grid={minX:o.minX,maxX:o.maxX,minZ:o.minZ,maxZ:o.maxZ,cols:o.cols,rows:o.rows,heights:a},!0}catch{}return!1}getHeight(t,e){if(!this.enabled)return 0;let n;if(this.grid)n=this.sampleGrid(t,e);else{const s=Math.abs((t-100)*.65+(e-40)*.76),o=Math.min(26,Math.pow(s/260,1.45)*9.5),r=Math.sin(t*.0032)*Math.cos(e*.0028)*3.8+Math.sin((t+e)*.0065)*1.4,a=Math.hypot(t,e),c=Math.min(1,Math.max(.15,(a-120)/350)),l=(t-Fl.x)**2+(e-Fl.z)**2,h=11*Math.exp(-l/200);n=(o+r)*c+h}return this.waterways.length&&(n-=this.getWaterwayCarve(t,e).depth),n}sampleGrid(t,e){const n=this.grid,s=Math.max(0,Math.min(1,(t-n.minX)/(n.maxX-n.minX))),o=Math.max(0,Math.min(1,(e-n.minZ)/(n.maxZ-n.minZ))),r=s*(n.cols-1),a=o*(n.rows-1),c=Math.floor(r),l=Math.floor(a),h=Math.min(n.cols-1,c+1),u=Math.min(n.rows-1,l+1),d=r-c,f=a-l,g=n.heights[l*n.cols+c],x=n.heights[l*n.cols+h],p=n.heights[u*n.cols+c],m=n.heights[u*n.cols+h],w=g*(1-d)+x*d,M=p*(1-d)+m*d;return w*(1-f)+M*f}_mapAxis(t,e){const n=Math.abs(t);return Math.sign(t)*(.18*n+.82*n*n)*e}_unmapAxis(t,e){const n=Math.min(1,Math.abs(t)/e),s=(-.18+Math.sqrt(.18*.18+4*.82*n))/(2*.82);return Math.sign(t)*s}createMesh(t=3600,e=128){const n=new kn(t,t,e,e);n.rotateX(-Math.PI/2);const s=t*.5,o=n.attributes.position,r=e+1;for(let c=0;c<=e;c++){const l=c/e*2-1,h=this._mapAxis(l,s);for(let u=0;u<=e;u++){const d=u/e*2-1,f=this._mapAxis(d,s),g=c*r+u;o.setX(g,f),o.setZ(g,h)}}this.geometry=n,this.meshSize=t,this.meshSegments=e,this.meshHeights=new Float32Array((e+1)*(e+1)),this.updateGeometry();const a=new X({vertexColors:!0,roughness:.92,metalness:.02});return this.mesh=new E(n,a),this.mesh.receiveShadow=!0,this.mesh}getSurfaceHeight(t,e){if(!this.enabled)return 0;let n;if(!this.meshHeights||!this.meshSegments||!this.meshSize)n=this.getHeight(t,e);else{const s=this.meshSize*.5,o=this.meshSegments;if(Math.abs(t)>=s||Math.abs(e)>=s)n=this.getHeight(t,e);else{const r=(this._unmapAxis(t,s)+1)*.5*o,a=(this._unmapAxis(e,s)+1)*.5*o,c=Math.min(o-1,Math.max(0,Math.floor(r))),l=Math.min(o-1,Math.max(0,Math.floor(a))),h=r-c,u=a-l,d=o+1,f=this.meshHeights[l*d+c],g=this.meshHeights[l*d+(c+1)],x=this.meshHeights[(l+1)*d+c],p=this.meshHeights[(l+1)*d+(c+1)];h+u<=1?n=f+h*(g-f)+u*(x-f):n=p+(1-h)*(x-p)+(1-u)*(g-p)}}for(let s=0;s<this.bridges.length;s++){const o=this.bridges[s],r=t-o.ax,a=e-o.az,c=(r*o.dx+a*o.dz)/o.lenSq;if(c>=-.02&&c<=1.02&&Math.abs(r*-o.dz+a*o.dx)/o.len<=o.halfWidth){const h=o.getHeightAtT(Math.max(0,Math.min(1,c)));h>n&&(n=h)}}return n}updateGeometry(){if(!this.geometry)return;const t=this.geometry.attributes.position,e=new Float32Array(t.count*3),n=new pe;for(let s=0;s<t.count;s++){const o=t.getX(s),r=t.getZ(s),a=this.getHeight(o,r);t.setY(s,a),this.meshHeights&&(this.meshHeights[s]=a);const c=Math.max(0,Math.min(1,a/75));let l=.32+c*.14,h=.48+c*.1,u=.26+c*.08;if(this.waterways.length){const d=this.getWaterwayCarve(o,r).bankT;d>.05&&(l=l*(1-d)+.36*d,h=h*(1-d)+.33*d,u=u*(1-d)+.28*d)}n.setRGB(l,h,u),e[s*3]=n.r,e[s*3+1]=n.g,e[s*3+2]=n.b}this.geometry.setAttribute("color",new Ze(e,3)),t.needsUpdate=!0,this.geometry.computeVertexNormals()}}function cs(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,c=new Le;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0;const u=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(const h in o){const u=Bl(o[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in r){const u=r[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let x=0;x<r[h].length;++x)f.push(r[h][x][d]);const g=Bl(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Bl(i){let t,e,n,s=-1,o=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*e}const r=new t(o),a=new Ze(r,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){const x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else r.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const ms=new Map;function Vg(i="house"){const t=`facade:${i}`;if(ms.has(t))return ms.get(t);const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d"),s={house:{wall:"#f8f6f0",trim:"#ffffff",window:"#334155",glass:"#64748b",plinth:"#a8a29e"},historic:{wall:"#faf5e8",trim:"#ffffff",window:"#451a03",glass:"#475569",plinth:"#78716c"},commercial:{wall:"#f5f5f4",trim:"#ffffff",window:"#0f172a",glass:"#38bdf8",plinth:"#475569"},apartments:{wall:"#f1f5f9",trim:"#ffffff",window:"#1e293b",glass:"#475569",plinth:"#64748b"},industrial:{wall:"#cbd5e1",trim:"#e2e8f0",window:"#1e293b",glass:"#334155",plinth:"#475569"},garage:{wall:"#e7e5e4",trim:"#f5f5f4",window:"#292524",glass:"#57534e",plinth:"#78716c"},hotel_opera:{wall:"#d5cebc",trim:"#f8fafc",window:"#1e293b",glass:"#4b6178",plinth:"#bfb7a3"},radnice:{wall:"#d6d0c4",trim:"#efe9da",window:"#1e293b",glass:"#3b4e63",plinth:"#a8a29e"}},o=s[i]||s.house;n.fillStyle=o.wall,n.fillRect(0,0,256,256);for(let a=0;a<900;a++){const c=a*73%256,l=a*137%256;n.fillStyle=a%2===0?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.04)",n.fillRect(c,l,3,3)}if(i==="industrial"){n.fillStyle="rgba(0,0,0,0.08)";for(let a=0;a<256;a+=16)n.fillRect(a,0,2,256);n.fillStyle=o.glass,n.fillRect(16,40,224,48),n.strokeStyle=o.trim,n.lineWidth=4,n.strokeRect(16,40,224,48)}else if(i==="garage"){n.fillStyle="#64748b",n.fillRect(42,70,172,168),n.strokeStyle=o.trim,n.lineWidth=5,n.strokeRect(42,70,172,168),n.fillStyle="rgba(0,0,0,0.18)";for(let a=90;a<230;a+=18)n.fillRect(46,a,164,3)}else if(i==="hotel_opera"){n.fillStyle="rgba(0,0,0,0.08)";for(let h=0;h<256;h+=64)n.fillRect(h,0,2,256);n.fillStyle=o.plinth,n.fillRect(0,232,256,24),n.fillStyle="rgba(0,0,0,0.1)",n.fillRect(0,230,256,3);const a=58,c=114;n.fillStyle=o.trim,n.fillRect(0,a-6,256,c+12);const l=n.createLinearGradient(0,a,0,a+c);l.addColorStop(0,o.glass),l.addColorStop(1,o.window),n.fillStyle=l,n.fillRect(0,a,256,c),n.fillStyle=o.trim;for(let h=0;h<256;h+=64)n.fillRect(h-3,a,6,c),n.fillRect(h+30,a,3,c);n.fillStyle="#9ca3af",n.fillRect(0,a+c+6,256,6)}else if(i==="radnice"){n.fillStyle=o.plinth,n.fillRect(0,224,256,32),n.fillStyle="rgba(0,0,0,0.08)",n.fillRect(0,222,256,3);for(const a of[26,98,170]){n.fillStyle=o.trim,n.fillRect(a-5,42,66,132),n.fillStyle="#8b5e34",n.fillRect(a-2,45,60,126);const c=n.createLinearGradient(a,48,a+54,168);c.addColorStop(0,o.glass),c.addColorStop(1,o.window),n.fillStyle=c,n.fillRect(a+2,48,52,120),n.fillStyle=o.trim,n.fillRect(a+26,48,4,120),n.fillRect(a+2,102,52,4)}n.fillStyle="#1d4ed8",n.fillRect(96,188,64,26),n.strokeStyle="#f8fafc",n.lineWidth=2,n.strokeRect(96,188,64,26)}else{n.fillStyle=o.plinth,n.fillRect(0,238,256,18);const a=i==="apartments"?68:54,c=i==="historic"?112:96,l=i==="historic"?58:68;for(const h of[34,152]){n.fillStyle=o.trim,n.fillRect(h-6,l-6,a+12,c+12);const u=n.createLinearGradient(h,l,h+a,l+c);u.addColorStop(0,o.glass),u.addColorStop(1,o.window),n.fillStyle=u,n.fillRect(h,l,a,c),n.fillStyle=o.trim,n.fillRect(h+a/2-2,l,4,c),n.fillRect(h,l+c*.45,a,4),n.fillStyle=o.plinth,n.fillRect(h-8,l+c+4,a+16,7)}}const r=new $e(e);return r.wrapS=nn,r.wrapT=nn,r.colorSpace=Pe,r.repeat.set(1/6,1/3.2),ms.set(t,r),r}function wi(i="tile"){const t=`roof:${i}`;if(ms.has(t))return ms.get(t);const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d");if(i==="flat"){n.fillStyle="#64748b",n.fillRect(0,0,256,256);for(let o=0;o<1200;o++)n.fillStyle=o%2===0?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.07)",n.fillRect(o*59%256,o*97%256,3,3)}else{n.fillStyle="#9a3412",n.fillRect(0,0,256,256);for(let o=0;o<256;o+=24){n.fillStyle="rgba(0,0,0,0.22)",n.fillRect(0,o,256,3);for(let r=o%48===0?0:12;r<256;r+=24)n.fillStyle="rgba(255,255,255,0.07)",n.fillRect(r,o+3,18,18),n.fillStyle="rgba(0,0,0,0.12)",n.fillRect(r+20,o+3,4,21)}}const s=new $e(e);return s.wrapS=nn,s.wrapT=nn,s.colorSpace=Pe,s.repeat.set(1/4,1/4),ms.set(t,s),s}function Ka(i,t,e,n){const s=document.createElement("canvas");s.width=512,s.height=96;const o=s.getContext("2d");o.font="bold 34px system-ui, -apple-system, sans-serif";const r=o.measureText(i),c=Math.min(490,Math.max(140,r.width+28*2)),l=(512-c)/2;o.fillStyle="rgba(15, 23, 42, 0.82)",Hl(o,l,14,c,64,16),o.fill(),o.strokeStyle="rgba(253, 230, 138, 0.75)",o.lineWidth=3,Hl(o,l,14,c,64,16),o.stroke(),o.fillStyle="#f8fafc",o.textAlign="center",o.textBaseline="middle",o.fillText(i,256,47,460);const h=new $e(s);h.colorSpace=Pe;const u=new Ph({map:h,transparent:!0,depthWrite:!1}),d=new ng(u);return d.position.set(t,e,n),d.scale.set(18,3.4,1),d}function Hl(i,t,e,n,s,o){i.beginPath(),i.moveTo(t+o,e),i.lineTo(t+n-o,e),i.quadraticCurveTo(t+n,e,t+n,e+o),i.lineTo(t+n,e+s-o),i.quadraticCurveTo(t+n,e+s,t+n-o,e+s),i.lineTo(t+o,e+s),i.quadraticCurveTo(t,e+s,t,e+s-o),i.lineTo(t,e+o),i.quadraticCurveTo(t,e,t+o,e),i.closePath()}const Hi={namesti:{label:"Náměstí Míru",lon:15.8929,lat:49.09445},zamek:{label:"Zámek Jaroměřice nad Rokytnou",lon:15.8919,lat:49.0938},kostel:{label:"Kostel sv. Markéty",lon:15.891,lat:49.0939},radnice:{label:"Radnice",lon:15.8932,lat:49.094},nadrazi:{label:"Nádraží",lon:15.8825,lat:49.0985},ebott:{label:"Hora Ebott",lon:15.88279,lat:49.10027},bonov:{label:"Boňov",lon:15.9186,lat:49.1178},ohrazenice:{label:"Ohrazenice",lon:15.8911,lat:49.0557},popovice:{label:"Popovice",lon:15.8603,lat:49.0978},prilozany:{label:"Příložany",lon:15.9295,lat:49.102},ratiborice:{label:"Ratibořice",lon:15.9079,lat:49.1326},vacenovice:{label:"Vacenovice",lon:15.8682,lat:49.1225},blatnice:{label:"Blatnice",lon:15.87025,lat:49.06941},bohusice:{label:"Bohušice",lon:15.85232,lat:49.08532},lesunky:{label:"Lesůňky",lon:15.84157,lat:49.10775},lukov:{label:"Lukov",lon:15.832,lat:49.073},pristpo:{label:"Příštpo",lon:15.938,lat:49.072}};function Wg(i,t,e){const n=((t==null?void 0:t.name)||"").toLowerCase();if(i==="way/92440227"||(t==null?void 0:t.historic)==="castle"||n.includes("zámek"))return"zamek";if(i==="way/92440224"||(t==null?void 0:t.building)==="church"||n.includes("markét"))return"kostel";if(i==="way/322209817"||(t==null?void 0:t.building)==="chapel"&&n.includes("vít"))return"kaple_ohrazenice";if(i==="way/358380911"||(t==null?void 0:t.building)==="school"&&n.includes("březin"))return"zs_breziny";if(i==="way/113942423")return"hotel_opera";if(i==="way/358381165")return"od_rokyta";if(i==="way/358383368")return"k_raji_405";if(i==="way/127708726"||n.includes("radnice"))return"radnice";if(i==="way/358381087"||(t==null?void 0:t.building)==="chapel"&&n.includes("kateřin"))return"kaple_katerina";if(i==="way/380109231"||(t==null?void 0:t.building)==="chapel"&&n.includes("antonín"))return"kaple_popovice";if(i==="way/380110467")return"kaple_prilozany";if(i==="way/358380946")return"kaple_josef";if(i==="way/358382939")return"stara_zbrojnice";if(i==="way/831217442"||(t==null?void 0:t.amenity)==="fire_station"||n.includes("hasiči"))return"nova_zbrojnice";if(i==="way/379154516"||(t==null?void 0:t.amenity)==="bus_station"||n.includes("autobusové nádraží"))return"autobusove_nadrazi";const s=He(Hi.nadrazi.lon,Hi.nadrazi.lat);return(t==null?void 0:t.railway)==="station"||n.includes("nádraží")||Math.hypot(e.x-s.x,e.z-s.z)<35?"nadrazi":null}function Xg(i,t,e,n=null){const s=new fe,o=i==="zamek"?125.87:n&&["nova_zbrojnice","stara_zbrojnice","autobusove_nadrazi","hotel_opera","od_rokyta","k_raji_405","radnice"].includes(i)?n.centerX:t.centerX,r=i==="zamek"?85.97:n&&["nova_zbrojnice","stara_zbrojnice","autobusove_nadrazi","hotel_opera","od_rokyta","k_raji_405","radnice"].includes(i)?n.centerZ:t.centerZ;return s.position.set(o,e,r),i==="zamek"?Yg(s,t):i==="kostel"?qg(s,t):i==="radnice"||(i==="stara_zbrojnice"?ex(s,t,n):i==="nova_zbrojnice"?nx(s,t,n):i==="nadrazi"?Zg(s,t):i==="autobusove_nadrazi"?tx(s,t,n):i==="kaple_ohrazenice"?Jg(s,t):i==="zs_breziny"?Kg(s,t):i==="kaple_katerina"?$g(s,t):i==="kaple_popovice"?jg(s,t):i==="kaple_prilozany"?Qg(s,t):i==="kaple_josef"?rx(s,t):i==="hotel_opera"?ix(s,t,n):i==="od_rokyta"?sx(s,t,n):i==="zdravotni_stredisko"?ox(s,t):i==="k_raji_405"&&ax(s,t,n)),s.traverse(a=>{a.isMesh&&(a.castShadow=!0,a.receiveShadow=!0)}),s}function Yg(i,t){i.rotation.y=-.2888;const e=Math.max(66,Math.min(92,t.width*.94)),n=Math.max(46,Math.min(72,t.depth*.92)),s=new X({color:16043883,roughness:.76}),o=new X({color:14264120,roughness:.78}),r=new X({color:16710119,roughness:.68}),a=new X({map:wi("tile"),color:12730636,roughness:.65}),c=new X({color:1976635,roughness:.3,metalness:.2}),l=new X({color:4531993,roughness:.75}),h={wallMat:s,ochreDarkMat:o,trimMat:r,roofMat:a,winMat:c,shutterMat:l},u=15.2,d=12.5;Go(i,0,0,e,d,u,4.6,!0,h,{longBays:11,endBays:3});const g=16.5,x=d+3.2,p=u+2.4,m=new E(new B(g,p,x),s);m.position.set(0,p/2,0),i.add(m);for(const D of[1.6,5.2,10,14.5,p]){const L=new E(new B(g+.5,.5,x+.5),r);L.position.set(0,D,0),i.add(L)}for(const D of[-1,1]){const L=D*(x/2+.06);for(let N=0;N<4;N++){const F=-g/2+.8+N*((g-1.6)/3),U=new E(new B(.95,p,.35),o);U.position.set(F,p/2,L),i.add(U)}for(let N=-1;N<=1;N++){const F=N*4.6;if(N===0){const J=new E(new B(2.4,3.8,.35),c);J.position.set(F,1.9,L),i.add(J)}else gs(i,F,3,L,0,h,!1);gs(i,F,7.6,L,0,h,!0),gs(i,F,12.2,L,0,h,!1);const U=new E(new B(1.7,2.2,.3),c);U.position.set(F,16,L),i.add(U)}}const w=En(g+.6,x+.6,4,!1,a);w.position.set(0,p,0),i.add(w);for(const D of[-1,1]){const L=pi(g-.4,3.7,r);L.position.set(0,p,D*(x/2+.14)),D<0&&(L.rotation.y=Math.PI),i.add(L)}const M=n*.44,_=e*.36,P=d/2+M/2-1;for(const D of[-1,1]){const L=D*_;Go(i,L,P,d,M,u-.6,3.8,!1,h,{longBays:7,endBays:3,addFrontPortal:!0,addAtticPanels:!0});const N=pi(d-.4,3.5,r);N.position.set(L,u+2.4,P+M/2+.12),i.add(N)}const A=n*.38,C=-(d/2+A/2-1);for(const D of[-1,1]){const L=D*_;Go(i,L,C,d,A,u-1.2,3.8,!1,h,{longBays:6,endBays:3,addAtticPanels:!0});const N=pi(d-.4,3.5,r);N.position.set(L,u+1.8,C-A/2-.12),N.rotation.y=Math.PI,i.add(N)}const R=C-A/2+1.5;for(const D of[-1,1]){const L=new E(new B(1.4,4.2,1.4),r);L.position.set(D*4.5,2.1,R),i.add(L)}const y=new E(new B(_-d/2-5,1.6,.7),r);y.position.set(-(_-d/2+4.5)/2,.8,R),i.add(y);const v=y.clone();v.position.x=-y.position.x,i.add(v);const b=16;Go(i,-e/2-b/2+2,-2,b,10.5,12.2,3.4,!0,h,{longBays:3,endBays:2})}function gs(i,t,e,n,s,o,r=!1){const a=new fe;a.position.set(t,e,n),a.rotation.y=s;const c=new E(new B(1.9,2.7,.18),o.trimMat);a.add(c);const l=new E(new B(1.35,2.25,.24),r?o.shutterMat:o.winMat);if(a.add(l),r){const h=new E(new B(2.2,.3,.34),o.trimMat);h.position.y=1.5,a.add(h)}i.add(a)}function Go(i,t,e,n,s,o,r,a,c,l={}){const{wallMat:h,ochreDarkMat:u,trimMat:d,roofMat:f}=c,g=l.addAtticPanels?o+3:o,x=new E(new B(n,g,s),h);x.position.set(t,g/2,e),i.add(x);const p=new E(new B(n+.4,2.2,s+.4),u);p.position.set(t,1.1,e),i.add(p);for(const A of[2.3,6.4,10.6,o-.15,g-.15]){if(A>g)continue;const C=new E(new B(n+.5,.38,s+.5),d);C.position.set(t,A,e),i.add(C)}const m=En(n+.8,s+.8,r,a,f);m.position.set(t,g,e),i.add(m);const w=new E(new B(1.2,r+1.4,1.2),d);w.position.set(t+(a?n*.22:0),g+(r+1.4)/2,e+(a?0:s*.2)),i.add(w);const M=[4.3,8.5,12.6],_=l.longBays||7;if(a){const A=(n-3.6)/_;for(let C=0;C<_;C++){const R=t-(_-1)*A/2+C*A;for(const y of[-1,1]){const v=e+y*(s/2+.05);M.forEach((b,D)=>gs(i,R,b,v,0,c,D===1))}}}else{const A=(s-3.6)/_;for(let C=0;C<_;C++){const R=e-(_-1)*A/2+C*A;for(const y of[-1,1]){const v=t+y*(n/2+.05);M.forEach((b,D)=>gs(i,v,b,R,Math.PI/2,c,D===1))}}}const P=l.endBays||3;if(!a){const A=(n-2.6)/P;for(const C of[-1,1]){const R=e+C*(s/2+.05);for(let y=0;y<=P;y++){const v=t-n/2+.65+y*((n-1.3)/P),b=new E(new B(.75,g-2.3,.26),u);b.position.set(v,2.3+(g-2.3)/2,R),i.add(b)}for(let y=0;y<P;y++){const v=t-(P-1)*A/2+y*A;if(M.forEach((b,D)=>gs(i,v,b,R,0,c,D===1)),l.addAtticPanels){const b=new E(new B(2.2,2.1,.2),d);b.position.set(v,o+1.45,R),i.add(b)}}if(l.addFrontPortal&&C>0){const y=new E(new B(2.1,2.1,.28),c.winMat);y.position.set(t,1.05,R),i.add(y)}}}}function En(i,t,e,n,s){const o=i/2,r=t/2,a=new Gn;if(n){a.moveTo(-r,0),a.lineTo(r,0),a.lineTo(0,e),a.closePath();const l=new bs(a,{depth:i,bevelEnabled:!1});return l.rotateY(Math.PI/2),l.translate(-o,0,0),new E(l,s)}a.moveTo(-o,0),a.lineTo(o,0),a.lineTo(0,e),a.closePath();const c=new bs(a,{depth:t,bevelEnabled:!1});return c.translate(0,0,-r),new E(c,s)}function pi(i,t,e){const n=i/2,s=new Gn;s.moveTo(-n,0),s.lineTo(n,0),s.lineTo(0,t),s.closePath();const o=new Gi(s);return new E(o,e)}function qg(i,t){const e=Math.max(22,Math.min(34,t.width*.88)),n=Math.max(30,Math.min(46,t.depth*.88)),s=e*.48,o=Math.max(s*.94,n*.46),r=new X({color:16446432,roughness:.78}),a=new X({color:14854203,roughness:.74}),c=new X({color:3883596,roughness:.48,metalness:.25}),l=new X({color:5397352,roughness:.45,metalness:.3}),h=new X({color:1976635,roughness:.35,metalness:.2}),u=new X({color:16436245,roughness:.25,metalness:.8});new X({color:16317180,roughness:.3});const d=.24,f=-Math.PI/2+d,g=Math.PI*2-d*2,x=new E(new Wt(s+.5,s+.7,2.4,24,1,!0,f,g),a);x.scale.set(1,1,o/s),x.position.set(0,1.2,-n*.04),i.add(x);const p=14.5,m=new E(new Wt(s,s,p,24,1,!0,f,g),r);m.scale.set(1,1,o/s),m.position.set(0,2.4+p/2,-n*.04),i.add(m);const w=document.createElement("canvas");w.width=512,w.height=256;const M=w.getContext("2d");M.fillStyle="#e7d8c5",M.fillRect(0,0,512,256);const _=M.createLinearGradient(0,0,0,72);_.addColorStop(0,"#c29b70"),_.addColorStop(.5,"#9f7b65"),_.addColorStop(1,"#d8c3a5"),M.fillStyle=_,M.fillRect(0,0,512,72);for(let ft=0;ft<4;ft++){const K=ft*128;M.fillStyle="#b98374",M.fillRect(K+6,72,24,184),M.fillStyle="#d4af37",M.fillRect(K+4,72,28,12),M.fillStyle="#5c4033",M.fillRect(K+48,110,54,95)}const P=new $e(w);P.wrapS=nn,P.colorSpace=Pe,P.repeat.set(3,1);const A=new X({map:P,roughness:.72,side:qe}),C=new E(new Wt(s-.55,s-.55,p+2.4,24,1,!0,f,g),A);C.scale.set(1,1,o/s),C.position.set(0,(p+2.4)/2,-n*.04),i.add(C);const R=12;for(let ft=0;ft<R;ft++){const K=ft/R*Math.PI*2;if(ft!==6){const se=Math.cos(K)*s,Yt=-n*.04+Math.sin(K)*o,ne=new E(new B(1.15,p,.7),a);ne.position.set(se,2.4+p/2,Yt),ne.rotation.y=-K+Math.PI/2,i.add(ne)}const _t=K+Math.PI/R,Nt=Math.cos(_t)*(s-.05),Gt=-n*.04+Math.sin(_t)*(o-.05),Xt=new E(new B(1.7,4.4,.4),h);Xt.position.set(Nt,10.5,Gt),Xt.rotation.y=-_t+Math.PI/2,i.add(Xt)}const y=new E(new Wt(s+.8,s+.4,1.2,24),a);y.scale.set(1,1,o/s),y.position.set(0,17.3,-n*.04),i.add(y);const v=s*.82,b=o*.82,D=new X({color:16446432,roughness:.75,side:Ce}),L=new E(new Wt(v,v,5.2,24,1,!0),D);L.scale.set(1,1,b/v),L.position.set(0,20.5,-n*.04),i.add(L);for(let ft=0;ft<10;ft++){const K=ft/10*Math.PI*2,_t=Math.cos(K)*v,Nt=-n*.04+Math.sin(K)*b,Gt=new E(new B(1.5,3,.4),h);Gt.position.set(_t,20.5,Nt),Gt.rotation.y=-K+Math.PI/2,i.add(Gt)}const N=new E(new Wt(v+.6,v+.2,.9,24),a);N.scale.set(1,1,b/v),N.position.set(0,23.3,-n*.04),i.add(N);const F=new fe;F.position.set(0,23.6,-n*.04),F.scale.set(1,1.05,b/v);const U=new E(new ke(v*.98,24,14,0,Math.PI*2,0,Math.PI*.5),c);F.add(U);const J=document.createElement("canvas");J.width=512,J.height=512;const V=J.getContext("2d"),xt=V.createRadialGradient(256,256,24,256,256,256);xt.addColorStop(0,"#fef3c7"),xt.addColorStop(.35,"#e6b87d"),xt.addColorStop(.7,"#9c6b4e"),xt.addColorStop(1,"#6b4c3b"),V.fillStyle=xt,V.fillRect(0,0,512,512),V.strokeStyle="rgba(250, 204, 21, 0.45)",V.lineWidth=6;for(let ft=80;ft<=230;ft+=50)V.beginPath(),V.arc(256,256,ft,0,Math.PI*2),V.stroke();const vt=new $e(J);vt.colorSpace=Pe;const Rt=new X({map:vt,roughness:.7,side:qe}),Pt=new E(new ke(v*.94,24,14,0,Math.PI*2,0,Math.PI*.5),Rt);F.add(Pt);for(let ft=0;ft<12;ft++){const K=ft/12*Math.PI*2,_t=new E(new In(v*.985,.22,6,16,Math.PI*.5),l);_t.rotation.y=K,F.add(_t)}i.add(F);const qt=23.6+v*1.05,it=new E(new Wt(2.7,2.9,1,12),a);it.position.set(0,qt-.3,-n*.04),i.add(it);const at=new E(new Wt(2.3,2.4,4.4,12),r);at.position.set(0,qt+2.2,-n*.04),i.add(at);for(let ft=0;ft<6;ft++){const K=ft/6*Math.PI*2,_t=new E(new B(.9,2.4,.3),h);_t.position.set(Math.cos(K)*2.25,qt+2.2,-n*.04+Math.sin(K)*2.25),_t.rotation.y=-K+Math.PI/2,i.add(_t)}const gt=new E(new Wt(2.65,2.4,.55,12),a);gt.position.set(0,qt+4.4,-n*.04),i.add(gt);const ut=dr(2.8,4.2,c);ut.position.set(0,qt+4.3,-n*.04),i.add(ut);const ct=Sn(2.2,u);ct.position.set(0,qt+8.5,-n*.04),i.add(ct);const dt=7.8,Mt=32.5,It=-s*.96,H=o*.92,q=-n*.04,z=()=>{const ft=document.createElement("canvas");ft.width=256,ft.height=256;const K=ft.getContext("2d");K.fillStyle="#e2a83b",K.fillRect(0,0,256,256),K.fillStyle="rgba(120, 72, 10, 0.28)";for(let Nt=16;Nt<256;Nt+=32)K.fillRect(0,Nt,256,3);K.fillStyle="rgba(255, 240, 195, 0.22)";for(let Nt=19;Nt<256;Nt+=32)K.fillRect(0,Nt,256,2);const _t=new $e(ft);return _t.wrapS=nn,_t.wrapT=nn,_t.repeat.set(1,2),_t.colorSpace=Pe,_t},yt=()=>{const ft=document.createElement("canvas");ft.width=128,ft.height=192;const K=ft.getContext("2d");K.fillStyle="#2b2420",K.fillRect(0,0,128,192);const _t=K.createLinearGradient(0,0,128,192);_t.addColorStop(0,"#3e4756"),_t.addColorStop(.5,"#272c35"),_t.addColorStop(1,"#1e2229"),K.fillStyle=_t,K.fillRect(8,8,112,176),K.fillStyle="#5c432d";for(let Gt=36;Gt<112;Gt+=28)K.fillRect(Gt,8,4,176);for(let Gt=38;Gt<176;Gt+=34)K.fillRect(8,Gt,112,4);const Nt=new $e(ft);return Nt.colorSpace=Pe,Nt},rt=()=>{const ft=document.createElement("canvas");ft.width=128,ft.height=256;const K=ft.getContext("2d");K.fillStyle="#52341e",K.fillRect(0,0,128,256),K.fillStyle="#3b2313";for(let Nt=16;Nt<128;Nt+=16)K.fillRect(Nt,0,2,256);K.fillRect(62,0,4,256),K.strokeStyle="rgba(30, 16, 8, 0.45)",K.lineWidth=4,K.beginPath(),K.moveTo(8,240),K.lineTo(60,140),K.moveTo(120,240),K.lineTo(68,140),K.stroke();const _t=new $e(ft);return _t.colorSpace=Pe,_t},Et=()=>{const ft=document.createElement("canvas");ft.width=512,ft.height=512;const K=ft.getContext("2d"),_t=256,Nt=256,Gt=K.createRadialGradient(_t,Nt,30,_t,Nt,248);Gt.addColorStop(0,"#eef4f8"),Gt.addColorStop(.75,"#d5e1eb"),Gt.addColorStop(1,"#bccbd8"),K.fillStyle=Gt,K.beginPath(),K.arc(_t,Nt,248,0,Math.PI*2),K.fill(),K.strokeStyle="#1e293b",K.lineWidth=6,K.beginPath(),K.arc(_t,Nt,238,0,Math.PI*2),K.stroke(),K.lineWidth=3,K.beginPath(),K.arc(_t,Nt,214,0,Math.PI*2),K.stroke(),K.strokeStyle="#b48224",K.lineWidth=3,K.beginPath(),K.arc(_t,Nt,138,0,Math.PI*2),K.stroke();for(let Yt=0;Yt<60;Yt++){const ne=Yt/60*Math.PI*2,re=Yt%5===0;K.save(),K.translate(_t,Nt),K.rotate(ne),K.fillStyle="#0f172a",re?K.fillRect(-4,-236,8,22):K.fillRect(-1.5,-234,3,14),K.restore()}const Xt=["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"];K.fillStyle="#0f172a",K.font="bold 36px Georgia, serif",K.textAlign="center",K.textBaseline="middle";for(let Yt=0;Yt<12;Yt++){const ne=Yt/12*Math.PI*2;K.save(),K.translate(_t,Nt),K.rotate(ne),K.fillText(Xt[Yt],0,-172),K.restore()}const se=new $e(ft);return se.colorSpace=Pe,se},ht=new X({map:z(),roughness:.78}),Lt=new X({map:yt(),roughness:.42,metalness:.15}),At=new X({map:rt(),roughness:.78}),I=new X({map:Et(),roughness:.35}),S=(ft,K,_t,Nt,Gt,Xt,se=!1,Yt=!0)=>{const ne=Nt/2,re=Math.max(.4,Gt-ne),T=.22;for(const $ of[-1,1]){const Y=new E(new B(.16,re,T),a);Y.position.set(ft-.06,K+re/2,_t+$*(Nt/2+T/2-.02)),i.add(Y)}const G=new E(new B(.12,re,Nt),Xt);G.position.set(ft-.04,K+re/2,_t),i.add(G);const j=new E(new Wt(ne,ne,.12,14,1,!1,0,Math.PI),Xt);if(j.rotation.z=Math.PI/2,j.position.set(ft-.04,K+re,_t),i.add(j),Yt){const $=new E(new In(ne+.16,.14,6,14,Math.PI),a);$.rotation.y=Math.PI/2,$.position.set(ft-.08,K+re,_t),i.add($);const Y=new E(new B(.2,.42,.3),a);Y.position.set(ft-.1,K+re+ne+.16,_t),i.add(Y)}if(se){const $=new E(new B(.26,.24,Nt+.65),a);$.position.set(ft-.1,K-.12,_t),i.add($)}};for(const ft of[-1,1]){const K=It,_t=q+ft*H,Nt=K-dt/2,Gt=11.2,Xt=new E(new B(dt+.12,Gt,dt+.12),ht);Xt.position.set(K,Gt/2,_t),i.add(Xt);const se=new E(new B(dt+.45,.9,dt+.45),a);se.position.set(K,.45,_t),i.add(se);const Yt=new E(new B(.14,2.5,1.55),At);Yt.position.set(Nt-.08,1.25,_t),i.add(Yt);const ne=new E(new B(.12,2.7,1.85),a);ne.position.set(Nt-.05,1.35,_t),i.add(ne);const re=new E(new B(.14,.85,.9),Lt);re.position.set(Nt-.08,3.65,_t),i.add(re);const T=new E(new B(.12,1.1,1.15),a);T.position.set(Nt-.05,3.65,_t),i.add(T);const G=Mt-Gt,j=new E(new B(dt,G,dt),r);j.position.set(K,Gt+G/2,_t),i.add(j);for(const Oe of[-1,1])for(const on of[-1,1]){const be=new E(new B(1.05,G,1.05),a);be.position.set(K+Oe*(dt/2-.36),Gt+G/2,_t+on*(dt/2-.36)),i.add(be)}for(const Oe of[Gt,18.8,21.2,Mt]){const on=new E(new B(dt+.6,.75,dt+.6),a);on.position.set(K,Oe,_t),i.add(on)}S(Nt,12.9,_t,1.9,3.4,Lt,!0,!0);const $=25,Y=29.55,Tt=new X({color:988970,roughness:.35,metalness:.3});for(let Oe=0;Oe<4;Oe++){const on=Oe*Math.PI/2,be=new fe;be.position.set(K,0,_t),be.rotation.y=on;const Qe=dt/2+.05,Ae=new E(new B(2.3,3.8,.3),Lt);Ae.position.set(0,$,Qe),be.add(Ae);const Je=new E(new Wt(1.15,1.15,.3,16,1,!1,0,Math.PI),Lt);Je.rotation.x=Math.PI/2,Je.position.set(0,$+1.9,Qe),be.add(Je);const bn=new E(new In(1.25,.15,8,16,Math.PI),a);bn.position.set(0,$+1.9,Qe+.04),be.add(bn);const Ne=new fe;Ne.position.set(0,Y,Qe+.06);const Dn=new E(new In(1.26,.13,10,32),a);Ne.add(Dn);const Tn=new E(new In(1.14,.045,8,32),u);Tn.position.z=.03,Ne.add(Tn);const Ds=new E(new lr(1.14,32),I);Ds.position.z=.02,Ne.add(Ds);const ho=new fe;ho.position.z=.05,ho.rotation.z=.85;const wc=new E(new B(.085,.62,.03),Tt);wc.position.y=.25,ho.add(wc),Ne.add(ho);const uo=new fe;uo.position.z=.065,uo.rotation.z=-.95;const yc=new E(new B(.06,.88,.03),Tt);yc.position.y=.36,uo.add(yc),Ne.add(uo);const mr=new E(new Wt(.08,.08,.06,12),u);mr.rotation.x=Math.PI/2,mr.position.z=.06,Ne.add(mr);for(const Sc of[-1,1]){const Ec=new E(new B(1.35,.55,.28),a);Ec.position.set(Sc*2.55,Y-.05,Qe+.04),be.add(Ec);const bc=new E(new B(1.6,.24,.36),a);bc.position.set(Sc*2.55,Y+.3,Qe+.06),be.add(bc)}be.add(Ne),i.add(be)}const Dt=new E(new B(dt+.95,.65,dt+.95),a);Dt.position.set(K,Mt+.22,_t),i.add(Dt);const $t=new E(new B(dt+1.1,.2,dt+1.1),c);$t.position.set(K,Mt+.62,_t),i.add($t);const Bt=dt*.66,Qt=2.2,ae=Mt+.72+Qt/2,Vt=new E(new B(Bt,Qt,Bt),r);Vt.position.set(K,ae,_t),i.add(Vt);for(let Oe=0;Oe<4;Oe++){const on=Oe*Math.PI/2,be=new fe;be.position.set(K,ae,_t),be.rotation.y=on;const Qe=Bt/2+.04,Ae=new E(new Wt(.72,.72,.14,14,1,!1,0,Math.PI),Lt);Ae.rotation.x=Math.PI/2,Ae.position.set(0,-.35,Qe),be.add(Ae);const Je=new E(new In(.78,.11,6,14,Math.PI),a);Je.position.set(0,-.35,Qe+.03),be.add(Je);for(const bn of[-1,1]){const Ne=new E(new B(.55,1.7,.28),a);Ne.position.set(bn*(Bt/2+.12),-.15,Qe-.12),Ne.rotation.z=bn*.22,be.add(Ne)}i.add(be)}const de=new E(new B(Bt+.65,.42,Bt+.65),a);de.position.set(K,Mt+.72+Qt+.18,_t),i.add(de);const ve=Mt+.72+Qt+.39,we=new E(new B(Bt+.78,.14,Bt+.78),c);we.position.set(K,ve,_t),i.add(we);const Re=(Bt+.68)*.71,xe=[new pt(Re,0),new pt(Re*.94,.16),new pt(Re*.84,.52),new pt(Re*.68,1.02),new pt(Re*.44,1.48),new pt(Re*.2,1.88),new pt(.05,2.35)],ie=new E(new di(xe,4),c);ie.rotation.y=Math.PI/4,ie.position.set(K,ve+.04,_t),i.add(ie);const _n=new E(new ke(.24,10,10),u);_n.position.set(K,ve+2.45,_t),i.add(_n);const Ee=Sn(1.65,u);Ee.position.set(K,ve+2.65,_t),i.add(Ee)}const W=H*2-dt,et=3.2,mt=4.6,nt=17,zt=It+.2-5.6/2;if(W>et+1){const ft=(W-et)/2;for(const Yt of[-1,1]){const ne=q+Yt*(et/2+ft/2),re=new E(new B(5.6,nt,ft),r);re.position.set(It+.2,nt/2,ne),i.add(re);const T=new E(new B(5.85,1,ft+.1),a);T.position.set(It+.2,.5,ne),i.add(T)}const K=new E(new B(5.6,nt-mt,et),r);K.position.set(It+.2,mt+(nt-mt)/2,q),i.add(K);const _t=new E(new B(5.9,.45,W+.2),a);_t.position.set(It+.2,nt-1,q),i.add(_t);const Nt=new E(new B(6.15,.85,W+.5),a);Nt.position.set(It+.2,nt+.25,q),i.add(Nt);const Gt=W/5;for(let Yt=0;Yt<=5;Yt++){const ne=q-W/2+Yt*Gt,re=Yt===0||Yt===5?.55:.72,T=Yt===0?.28:Yt===5?-.28:0,G=new E(new B(.32,nt-.8,re),a);G.position.set(zt-.14,(nt-.8)/2,ne+T),i.add(G);const j=new E(new B(.42,.55,re+.22),a);j.position.set(zt-.16,nt-1.45,ne+T),i.add(j)}const Xt=new E(new B(.5,.6,et+.8),a);Xt.position.set(zt-.15,mt+.2,q),i.add(Xt);for(const Yt of[-1,1]){const ne=new E(new B(.5,mt,.42),a);ne.position.set(zt-.15,mt/2,q+Yt*(et/2+.18)),i.add(ne)}const se=new E(new In(et/2+.25,.18,6,16,Math.PI),a);se.rotation.y=Math.PI/2,se.position.set(zt-.18,mt+.35,q),i.add(se);for(let Yt=0;Yt<5;Yt++){const ne=q-W/2+(Yt+.5)*Gt;if(Yt===0||Yt===4?S(zt,0,ne,2.35,5.2,At,!1,!0):(Yt===1||Yt===3)&&S(zt,2.1,ne,1.9,3.6,Lt,!0,!0),S(zt,10.6,ne,1.85,3.5,Lt,!0,!0),Yt>=1&&Yt<=3){const re=new E(new B(.1,2.35,2.3),a);re.position.set(zt-.04,8.75,ne),i.add(re);const T=new E(new B(.12,1.95,1.9),r);T.position.set(zt-.06,8.75,ne),i.add(T)}}}const Ct=s*.75,Ut=14.5,me=o*.72,bt=s*.95,Zt=new X({color:12157812,roughness:.45}),oe=new X({color:8917815,roughness:.9}),ce=new X({color:3875604,roughness:.75}),kt=new X({color:16317180,roughness:.55}),ge=new X({color:2696484,roughness:.6}),le=new E(new B(.6,Ut,me),new X({color:16446432,roughness:.78}));le.position.set(bt+Ct/2,Ut/2,q),i.add(le);for(const ft of[-1,1]){const K=new E(new B(Ct,Ut,.6),r);K.position.set(bt,Ut/2,q+ft*(me/2)),i.add(K)}const Se=new E(new ei(o*.58,4.8,4),c);Se.rotation.y=Math.PI/4,Se.position.set(bt,16.9,q),i.add(Se);const Z=document.createElement("canvas");Z.width=256,Z.height=256;const Ot=Z.getContext("2d");for(let ft=0;ft<4;ft++)for(let K=0;K<4;K++)Ot.fillStyle=(K+ft)%2===0?"#f5ebe0":"#8c4a32",Ot.fillRect(K*64,ft*64,64,64);const lt=new $e(Z);lt.wrapS=nn,lt.wrapT=nn,lt.colorSpace=Pe,lt.repeat.set(14,14);const wt=new X({map:lt,roughness:.45}),Ft=new E(new Wt(s-.3,s-.3,.2,24),wt);Ft.scale.set(1,1,o/s),Ft.position.set(0,.1,q),Ft.receiveShadow=!0,i.add(Ft);const O=new E(new B(6.4,.2,et+1.2),wt);O.position.set(It+.3,.1,q),i.add(O);const Q=new E(new B(Ct,.2,me),wt);Q.position.set(bt,.1,q),i.add(Q);const tt=new E(new B(s*2.1,.04,2.2),oe);tt.position.set(s*.18,.22,q),i.add(tt);for(let ft=0;ft<10;ft++){const K=ft/10*Math.PI*2;if(Math.abs(Math.sin(K))<.25)continue;const _t=Math.cos(K)*(s-1),Nt=q+Math.sin(K)*(o-1),Gt=new E(new B(1.1,p,.9),Zt);Gt.position.set(_t,p/2,Nt),Gt.rotation.y=-K+Math.PI/2,i.add(Gt);const Xt=new E(new B(1.35,.85,1.1),u);Xt.position.set(_t,p-.5,Nt),Xt.rotation.y=-K+Math.PI/2,i.add(Xt)}for(const ft of[-1,1])for(let K=0;K<7;K++){const _t=-s*.52+K*2.2,Nt=q+ft*3.4,Gt=new E(new B(.65,.55,3.8),ce);Gt.position.set(_t,.45,Nt),i.add(Gt);const Xt=new E(new B(.14,1.05,3.8),ce);Xt.position.set(_t-.28,.72,Nt),i.add(Xt)}const ot=new E(new Wt(1,.65,2.1,8),u);ot.position.set(s*.35,3.8,q-o*.42),i.add(ot);const st=new E(new B(6.2,.45,me*.72),oe);st.position.set(bt+Ct*.15,.32,q),i.add(st);const St=new E(new B(1.4,1.25,3.6),kt);St.position.set(bt+Ct*.25,1.15,q),i.add(St);const te=new E(new B(.9,1.8,1.1),u);te.position.set(bt+Ct*.32,2.3,q),i.add(te);const ue=new E(new B(.5,9.2,4.8),u);ue.position.set(bt+Ct*.43,6.2,q),i.add(ue);const Kt=new E(new B(.55,8.2,4),ge);Kt.position.set(bt+Ct*.42,6.2,q),i.add(Kt);for(const ft of[-1,1]){const K=new E(new Wt(.35,.45,2.6,8),kt);K.position.set(bt+Ct*.36,3.2,q+ft*3),i.add(K)}const Jt=new er(16770229,2.2,42,1.2);Jt.position.set(0,12,q),i.add(Jt);const jt=new er(16772565,2.4,28,1.2);jt.position.set(bt,7.5,q),i.add(jt)}function dr(i,t,e){const n=[new pt(i,0),new pt(i*.95,t*.22),new pt(i*.52,t*.5),new pt(i*.62,t*.68),new pt(i*.18,t*.92),new pt(.02,t)],s=new di(n,12);return new E(s,e)}function Sn(i,t){const e=new fe,n=new E(new B(.16,i,.16),t);n.position.y=i/2,e.add(n);const s=new E(new B(i*.55,.16,.16),t);return s.position.y=i*.72,e.add(s),e}function Zg(i,t){const e=Math.max(22,Math.min(38,t.width)),n=Math.max(11,Math.min(16,t.depth)),s=new X({color:16707722,roughness:.8}),o=new X({color:8138002,roughness:.72}),r=new X({color:4674921,roughness:.5,metalness:.4}),a=new E(new B(e,8.5,n),s);a.position.set(0,4.25,0),i.add(a);const c=new E(new B(e+1.5,2.8,n+1.5),o);c.position.set(0,9.9,0),i.add(c);const l=new E(new B(e*.36,11,n+1),s);l.position.set(0,5.5,0),i.add(l);const h=new E(new B(e+8,.35,5),r);h.position.set(0,3.6,n/2+2.5),i.add(h)}function Jg(i,t){i.rotation.y=Math.PI/2;const e=Math.max(5.2,Math.min(7.2,t.width)),n=Math.max(6.8,Math.min(9.5,t.depth)),s=3.8,o=2.6,r=new X({color:15982491,roughness:.78}),a=new X({color:16317180,roughness:.7}),c=new X({color:8138002,roughness:.85}),l=new X({color:3883596,roughness:.55,metalness:.2}),h=new X({color:3875604,roughness:.75}),u=new X({color:1976635,roughness:.3,metalness:.25}),d=new X({color:6583435,roughness:.85}),f=new E(new B(e+.16,.45,n+.16),c);f.position.set(0,.225,0),i.add(f);const g=new E(new B(e,s,n),r);g.position.set(0,s/2,0),i.add(g);for(const U of[-1,1])for(const J of[-1,1]){const V=new E(new B(.45,s,.45),a);V.position.set(U*(e/2-.18),s/2,J*(n/2-.18)),i.add(V)}const x=new E(new B(e+.3,.28,n+.3),a);x.position.set(0,s,0),i.add(x);const p=En(e+.45,n+.4,o,!1,l);p.position.set(0,s+.1,0),i.add(p);for(const U of[-1,1]){const J=pi(e-.15,o-.15,r);J.position.set(0,s+.1,U*(n/2+.04)),U<0&&(J.rotation.y=Math.PI),i.add(J)}const m=n/2+.05,w=new E(new B(2.2,2.9,.16),a);w.position.set(0,1.45,m),i.add(w);const M=new E(new B(1.65,2.5,.22),h);M.position.set(0,1.25,m+.02),i.add(M);const _=new E(new Wt(.55,.55,.14,16),a);_.rotation.x=Math.PI/2,_.position.set(0,s+1.05,m+.02),i.add(_);const P=new E(new Wt(.42,.42,.18,16),u);P.rotation.x=Math.PI/2,P.position.set(0,s+1.05,m+.03),i.add(P);for(const U of[-1,1]){const J=new E(new B(.16,.9,.75),a);J.position.set(U*(e/2+.03),2.1,0),i.add(J);const V=new E(new B(.2,.7,.55),u);V.position.set(U*(e/2+.04),2.1,0),i.add(V)}const A=n*.18,C=s+o-.3,R=new E(new B(1.35,.7,1.35),h);R.position.set(0,C,A),i.add(R);for(const U of[-.5,.5])for(const J of[-.5,.5]){const V=new E(new B(.18,1.5,.18),h);V.position.set(U,C+1.1,A+J),i.add(V)}const y=new E(new ei(.28,.42,10),d);y.position.set(0,C+1.2,A),i.add(y);const v=dr(.88,1.8,l);v.position.set(0,C+1.85,A),i.add(v);const b=Sn(.85,h);b.position.set(0,C+3.65,A),i.add(b);const D=e*.32,L=n/2+.95,N=new E(new B(.75,1.4,.75),d);N.position.set(D,.7,L),i.add(N);const F=Sn(1.35,h);F.position.set(D,1.4,L),i.add(F)}function Ls(i,t,e){const n=Math.sin(i),s=Math.cos(i);return n*t+s*e<0?i+Math.PI:i}function Kg(i,t){const e=He(15.8894901,49.0947286),n=He(15.8901323,49.0946135),s=n.x-e.x,o=n.z-e.z,r=Math.hypot(s,o),a=14.5,c=14.4,l=3.8,h=(e.x+n.x)/2,u=(e.z+n.z)/2,d=-o/r,f=s/r,g=h+d*(a/2-.4),x=u+f*(a/2-.4),p=new fe;p.position.set(g-t.centerX,0,x-t.centerZ),p.rotation.y=Math.atan2(-o,s);const m=new X({color:15985616,roughness:.78}),w=new X({color:16710888,roughness:.7}),M=new X({map:wi("tile"),color:12131356,roughness:.58}),_=new X({color:3359061,roughness:.45,metalness:.4}),P=new X({color:1976635,roughness:.3,metalness:.25}),A=new X({color:10105874,roughness:.7}),C=new E(new B(r,c,a),m);C.position.set(0,c/2,0),p.add(C);for(const at of[.8,4.1,4.7,9.5,c]){const gt=new E(new B(r+.5,.32,a+.5),w);gt.position.set(0,at,0),p.add(gt)}const R=En(r-8,a+.6,l,!0,M);R.position.set(0,c,0),p.add(R);const y=11.5,v=22.5;for(const at of[-1,1]){const gt=at*(r/2-y/2),ut=a/2+v/2-1,ct=new E(new B(y,c-.4,v),m);ct.position.set(gt,(c-.4)/2,ut),p.add(ct);const dt=En(y+.6,v+.6,l-.4,!1,M);dt.position.set(gt,c-.4,ut),p.add(dt);for(let Mt=-1;Mt<=1;Mt++)for(const It of[2.4,7.1,11.8])for(const H of[-1,1]){const q=new E(new B(.2,2.2,1.1),P);q.position.set(gt+H*(y/2+.05),It,ut+Mt*4.2),p.add(q)}}const b=10.5,D=a+1.8,L=c+.8;for(const at of[-1,1]){const gt=at*(r/2-b/2),ut=new E(new B(b,L,D),m);ut.position.set(gt,L/2,0),p.add(ut);const ct=new E(new B(b+.5,.5,D+.5),w);ct.position.set(gt,L,0),p.add(ct);const dt=new E(new ke(b*.48,16,12,0,Math.PI*2,0,Math.PI*.5),M);dt.scale.set(1,.95,D/b),dt.position.set(gt,L+.1,0),p.add(dt);for(const It of[-1,1]){const H=new E(new B(b*.58,2.4,.5),w);H.position.set(gt,L+1.2,It*(D/2-.1)),p.add(H);const q=pi(b*.62,1.5,w);q.position.set(gt,L+2.4,It*(D/2+.16)),It<0&&(q.rotation.y=Math.PI),p.add(q);const z=new E(new Wt(.55,.55,.6,14),P);z.rotation.x=Math.PI/2,z.position.set(gt,L+1.35,It*(D/2-.05)),p.add(z)}const Mt=new E(new B(2.6,2.2,2.6),_);Mt.position.set(gt,L+b*.48+.8,0),p.add(Mt)}const N=8.4,F=a+1.4,U=new E(new B(N,c+.4,F),m);U.position.set(0,(c+.4)/2,0),p.add(U);for(const at of[-1,1]){const gt=at*(F/2+.05),ut=at===-1;for(const It of[-1.6,1.6]){if(ut){const H=new E(new B(1.7,3.3,.28),A);H.position.set(It,1.65,gt),p.add(H)}else{const H=new E(new B(1.4,2.3,.24),P);H.position.set(It,2.4,gt),p.add(H)}for(const H of[7.1,11.8]){const q=new E(new B(1.4,2.5,.24),P);q.position.set(It,H,gt),p.add(q)}}const ct=new E(new B(4.8,2.4,.5),w);ct.position.set(0,c+1.4,at*(F/2-.1)),p.add(ct);const dt=new E(new Wt(1.8,1.8,.5,16,1,!1,0,Math.PI),M);dt.rotation.z=Math.PI/2,dt.rotation.y=Math.PI/2,dt.position.set(0,c+2.6,at*(F/2-.1)),p.add(dt);const Mt=new E(new Wt(.65,.65,.6,14),P);Mt.rotation.x=Math.PI/2,Mt.position.set(0,c+1.6,at*(F/2-.05)),p.add(Mt)}const J=[2.4,7.1,11.8],V=[];V.push(-r/2+b*.28,-r/2+b*.72);const xt=N/2+1.2,Rt=(r/2-b-1.2-xt)/4;for(let at=0;at<5;at++)V.push(-(xt+at*Rt)),V.push(xt+at*Rt);V.push(r/2-b*.72,r/2-b*.28);for(const at of V){const ut=(Math.abs(at)>r/2-b?D:a)/2+.05;for(const ct of[-1,1])for(let dt=0;dt<J.length;dt++){const Mt=J[dt],It=new E(new B(1.45,2.75,.16),w);It.position.set(at,Mt,ct*ut),p.add(It);const H=new E(new B(1.05,2.3,.22),P);if(H.position.set(at,Mt,ct*(ut+.02)),p.add(H),dt===1){const q=pi(1.65,.55,w);q.position.set(at,Mt+1.45,ct*(ut+.1)),ct<0&&(q.rotation.y=Math.PI),p.add(q)}}}const Pt=new X({color:6045747,roughness:.9}),qt=new X({color:2255658,roughness:.88}),it=new X({color:12131356,roughness:.65});for(const at of[-3.5,4.5]){const gt=r/2+6.5,ut=new E(new Wt(.32,.45,5.5,8),Pt);ut.position.set(gt,2.75,at),p.add(ut);const ct=new E(new Fi(4.2,1),qt);ct.position.set(gt,8.2,at),p.add(ct)}for(const at of[r/2+12,r/2+16]){const gt=new E(new B(2.1,.55,.7),it);gt.position.set(at,.45,-a/2-1.5),p.add(gt)}i.add(p)}function $g(i,t){const e=Math.max(6.5,Math.min(9,t.width)),n=Math.max(9,Math.min(13,t.depth)),s=4.8,o=3.2,r=new X({color:16048285,roughness:.78}),a=new X({color:16317180,roughness:.7}),c=new X({map:wi("tile"),color:12730636,roughness:.65}),l=new X({color:4531993,roughness:.75}),h=new X({color:1976635,roughness:.3}),u=new E(new B(e,s,n),r);u.position.set(0,s/2,0),i.add(u);for(const w of[-1,1])for(const M of[-1,1]){const _=new E(new B(.6,s,.6),a);_.position.set(w*(e/2-.2),s/2,M*(n/2-.2)),i.add(_)}const d=new E(new B(e+.4,.35,n+.4),a);d.position.set(0,s,0),i.add(d);const f=En(e+.5,n+.4,o,!1,c);f.position.set(0,s+.1,0),i.add(f);for(const w of[-1,1]){const M=pi(e-.1,o-.1,r);M.position.set(0,s+.1,w*(n/2+.05)),w<0&&(M.rotation.y=Math.PI),i.add(M)}const g=n/2+.08,x=new E(new B(1.7,2.9,.2),l);x.position.set(0,1.45,g),i.add(x);const p=new E(new Wt(.45,.45,.2,14),h);p.rotation.x=Math.PI/2,p.position.set(0,s+1.2,g),i.add(p);const m=Sn(.9,a);m.position.set(0,s+o+.1,g-.1),i.add(m)}function jg(i,t){const e=Math.max(4.8,Math.min(6.4,t.width)),n=Math.max(5.8,Math.min(7.8,t.depth)),s=3.6,o=2.2,r=new X({color:15850908,roughness:.78}),a=new X({color:16317180,roughness:.7}),c=new X({map:wi("tile"),color:12131356,roughness:.65}),l=new X({color:3875604,roughness:.75}),h=new X({color:1976635,roughness:.3}),u=new X({color:6583435,roughness:.85}),d=new E(new B(e,s,n),r);d.position.set(0,s/2,0),i.add(d);const f=new E(new B(e+.35,.28,n+.35),a);f.position.set(0,s,0),i.add(f);const g=En(e+.4,n+.4,o,!1,c);g.position.set(0,s+.1,0),i.add(g);const x=2.1,p=2.8,m=n/2-x/2-.2,w=new E(new B(x,p,x),r);w.position.set(0,s+p/2+.4,m),i.add(w);const M=new E(new ei(x*.78,1.8,4),c);M.rotation.y=Math.PI/4,M.position.set(0,s+p+1.3,m),i.add(M);const _=Sn(.85,l);_.position.set(0,s+p+2.2,m),i.add(_);const P=new E(new B(.65,1,.2),h);P.position.set(0,s+p*.65+.4,m+x/2+.02),i.add(P);const A=new E(new B(1.4,2.3,.2),l);A.position.set(0,1.15,n/2+.05),i.add(A);const C=new E(new B(.7,1.3,.7),u);C.position.set(e*.35,.65,n/2+1.1),i.add(C);const R=Sn(1.4,u);R.position.set(e*.35,1.3,n/2+1.1),i.add(R)}function Qg(i,t){const e=Math.max(2.6,Math.min(3.8,Math.max(t.width,t.depth)*.48)),n=3.4,s=new X({color:15983273,roughness:.78}),o=new X({map:wi("tile"),color:12730636,roughness:.62}),r=new X({color:3883596,roughness:.5,metalness:.25}),a=new X({color:3875604,roughness:.75}),c=new E(new Wt(e,e,n,6),s);c.position.set(0,n/2,0),i.add(c);const l=new E(new ei(e+.35,2.8,6),o);l.position.set(0,n+1.4,0),i.add(l);const h=new E(new Wt(.65,.7,1.8,6),r);h.position.set(0,n+3.1,0),i.add(h);const u=dr(.8,1.5,r);u.position.set(0,n+4,0),i.add(u);const d=Sn(.8,a);d.position.set(0,n+5.5,0),i.add(d)}function tx(i,t,e){const n=e?e.length*.96:Math.max(18,Math.min(26,Math.max(t.width,t.depth)*.95)),s=e?e.thickness*.92:Math.max(6.5,Math.min(9.5,Math.min(t.width,t.depth))),o=3.8,r=new fe;r.rotation.y=e?Ls(e.angle,-1,0):-Math.PI/2;const a=new X({color:10139864,roughness:.72}),c=new X({color:4674921,roughness:.45,metalness:.35}),l=new X({color:1981066,roughness:.5}),h=new X({color:13358561,roughness:.4,metalness:.5}),u=new X({color:3718648,roughness:.15,metalness:.2,transparent:!0,opacity:.55}),d=new X({color:1976635,roughness:.5,metalness:.4}),f=new X({color:14862986,roughness:.9}),g=new X({color:4145994,roughness:.92}),x=new X({color:15680580,emissive:15680580,emissiveIntensity:.8}),p=new E(new B(n,o,s),a);p.position.set(0,o/2,0),r.add(p);const m=new E(new B(n+1.4,.35,s+2.2),c);m.position.set(0,o+.55,.4),m.rotation.x=.09,r.add(m);const w=new E(new B(n*.65,.65,.25),l);w.position.set(-n*.12,o-.15,s/2+.85),r.add(w);for(let b=-2;b<=2;b++){const D=b*(n*.18),L=new E(new B(3,2.5,.16),h);L.position.set(D,1.45,s/2+.05),r.add(L);const N=new E(new B(2.65,2.2,.2),u);N.position.set(D,1.45,s/2+.06),r.add(N)}const M=new E(new B(n+12,.12,6.5),f);M.position.set(0,.06,s/2+3.25),r.add(M);const _=new E(new B(n+16,.08,8.5),g);_.position.set(0,.04,s/2+10.75),r.add(_);const P=new E(new B(n+10,.12,4.2),f);P.position.set(0,.06,s/2+17.1),r.add(P);const A=(b,D,L=0)=>{const N=new fe;N.position.set(b,0,D),N.rotation.y=L;const F=new E(new B(6.8,.14,2.1),d);F.position.set(0,2.55,0),F.rotation.x=.08,N.add(F);const U=new E(new B(6.5,2.35,.08),u);U.position.set(0,1.25,-.85),N.add(U);for(const J of[-3.1,0,3.1]){const V=new E(new B(.12,2.55,.12),d);V.position.set(J,1.27,-.85),N.add(V)}r.add(N)};A(-2,s/2+3.2,0),A(-1.5,s/2+16.5,Math.PI);const C=n/2+2.8,R=s/2+2.2;for(const b of[-.6,.6]){const D=new E(new B(.12,3.1,.12),d);D.position.set(C+b,1.55,R),r.add(D)}const y=new E(new B(1.7,.45,.18),d);y.position.set(C,2.85,R),r.add(y);const v=new E(new B(1.45,.28,.2),x);v.position.set(C,2.85,R),r.add(v);for(let b=0;b<3;b++){const D=new E(new Wt(.85,.85,2.1,12),h);D.rotation.z=Math.PI/2,D.position.set(n/2+4.8+b*2.2,.85,.5),r.add(D)}i.add(r)}function ex(i,t,e){const n=e?e.thickness*.94:Math.max(12,Math.min(18,t.width*.92)),s=e?e.length*.94:Math.max(9.5,Math.min(13,t.depth*.92));e&&(i.rotation.y=Ls(e.angle,0,1)+Math.PI/2);const o=new X({color:14604232,roughness:.82}),r=new X({color:7893356,roughness:.9}),a=new X({color:3875604,roughness:.8}),c=3.2,l=14.5,h=-n/2+c/2,u=new E(new B(c,l,c),o);u.position.set(h,l/2,-s/2+c/2),i.add(u);const d=new E(new B(c+.5,.35,c+.5),r);d.position.set(h,l+.17,-s/2+c/2),i.add(d);const f=new E(new Wt(.45,.3,.5,10),r);f.position.set(h,l+.6,-s/2+c/2),i.add(f);for(const g of[3.5,6.5,9.5,12.2]){const x=new E(new B(1.7,1.8,.16),a);x.position.set(h,g,-s/2-.05),i.add(x)}}function nx(i,t,e){const n=e?e.length*.96:Math.max(24,Math.min(34,Math.max(t.width,t.depth)*.92)),s=e?e.thickness*.92:Math.max(10,Math.min(14,Math.min(t.width,t.depth)));e&&(i.rotation.y=Ls(e.angle,-.5,.86));const o=new X({color:14870768,roughness:.78}),r=new X({color:4674921,roughness:.45,metalness:.35}),a=new X({color:14427686,roughness:.55}),c=new X({color:1976635,roughness:.4,metalness:.25}),l=new X({color:16317180,roughness:.5}),h=new X({color:988970,roughness:.2,metalness:.3}),u=n*.56,d=6.2,f=n*.22,g=new E(new B(u,d,s),o);g.position.set(f,d/2,0),i.add(g);const x=En(u+.8,s+1,2.8,!0,r);x.position.set(f,d,0),i.add(x);const p=s/2+.08,m=new E(new B(u-.6,.55,.45),a);m.position.set(f,4.65,p+.1),i.add(m);const w=(u-2.2)/3;for(let D=0;D<3;D++){const L=f-w+D*w,N=new E(new B(w-.85,4.35,.2),c);N.position.set(L,2.18,p),i.add(N);const F=new E(new B(w-.85,.52,.24),l);F.position.set(L,1.05,p),i.add(F);const U=new E(new B(w-.85,.22,.24),a);U.position.set(L,.11,p),i.add(U)}const M=n*.44,_=4.9,P=-n*.28,A=new E(new B(M,_,s*.9),o);A.position.set(P,_/2,0),i.add(A);const C=En(M+.8,s*.9+1.2,2,!0,r);C.position.set(P,_,0),i.add(C);const R=s*.9/2+.06,y=new E(new B(M*.78,.75,.18),h);y.position.set(P,2.1,R),i.add(y);const v=new E(new B(M*.72,.7,.18),h);v.position.set(P,4.3,R),i.add(v);for(const D of[-M*.42,-M*.05]){const L=new E(new Wt(.1,.1,3.6,8),a);L.position.set(P+D,1.8,R+.45),i.add(L)}const b=new E(new B(2.6,3.2,s*.65),a);b.position.set(f+u/2+1.2,1.6,0),i.add(b)}function ix(i,t,e){const n=e?e.length*.96:Math.max(24,Math.min(36,t.width*.92)),s=e?Math.min(20,e.thickness*.92):16;e&&(i.rotation.y=Ls(e.angle,0,1));const o=new X({color:6043690,roughness:.78}),r=new X({color:4531993,roughness:.85}),a=new X({color:12761766,roughness:.88}),c=new X({color:1976635,roughness:.25,metalness:.35}),l=new X({color:3878703,roughness:.5,metalness:.2}),h=new X({color:16317180,roughness:.55}),u=n*.92,d=11.2,f=-n*.04,g=s/2+.12,x=u*.58,p=new E(new B(x,3.25,.22),o);p.position.set(f-u*.14,1.625,g),i.add(p);const m=u*.44,w=f-u*.2,M=new E(new B(m,.75,2.2),a);M.position.set(w,.375,g+1.15),i.add(M);const _=new E(new B(m+.2,.14,2.35),r);_.position.set(w,2.85,g+1.15),i.add(_);for(const N of[-m*.45,-m*.15,m*.15,m*.45]){const F=new E(new B(.12,2.1,.12),r);F.position.set(w+N,1.8,g+2.15),i.add(F)}const P=f+u*.28,A=u*.28,C=new E(new B(A,3,.18),c);C.position.set(P,1.5,g),i.add(C);for(const N of[-A*.48,-A*.16,A*.16,A*.48]){const F=new E(new B(.09,3.05,.24),l);F.position.set(P+N,1.52,g+.02),i.add(F)}for(let N=0;N<3;N++){const F=new E(new B(A*.9,.18,.45),a);F.position.set(P,.09+N*.16,g+1.2-N*.38),i.add(F)}const R=document.createElement("canvas");R.width=512,R.height=128;const y=R.getContext("2d");y.fillStyle="#f8fafc",y.fillRect(0,0,512,128),y.strokeStyle="#cbd5e1",y.lineWidth=6,y.strokeRect(4,4,504,120),y.fillStyle="#1e293b",y.font="bold 54px sans-serif",y.textAlign="center",y.textBaseline="middle",y.fillText("HOTEL OPERA",256,68);const v=new $e(R);v.colorSpace=Pe;const b=new X({map:v,roughness:.45}),D=new E(new B(A*1.06,.95,.3),[h,h,h,h,b,h]);D.position.set(P,3.55,g+.25),i.add(D);const L=9;for(let N=0;N<L;N++){const F=f-u*.44+N/(L-1)*(u*.88),U=new E(new B(.18,.55,.22),a);U.position.set(F,d-.35,g+.06),i.add(U)}}function sx(i,t,e){const n=e?e.thickness*.92:Math.max(20,Math.min(34,t.width*.92)),s=e?e.length:Math.max(24,Math.min(40,t.depth)),o=8.6;e&&(i.rotation.y=Ls(e.angle,0,1)+Math.PI/2);const r=new fe;r.position.set(0,0,s/2+.35),i.add(r);const a=new X({color:14860397,roughness:.75}),c=new X({color:6044206,roughness:.85}),l=new X({color:15047237,roughness:.72}),h=new X({color:15357964,roughness:.5}),u=new X({color:14870768,roughness:.8}),d=new X({color:1976635,roughness:.25,metalness:.3}),f=new E(new B(n*.92,2.5,.25),d);f.position.set(0,1.75,-.25),r.add(f);const g=new E(new B(n,1,.45),u);g.position.set(0,.5,1.2),r.add(g);const x=new E(new B(n,o-3.6,.4),c);x.position.set(0,3.6+(o-3.6)/2,.05),r.add(x);const p=6,m=n/p;for(let w=0;w<p;w++){const M=-n/2+m*(w+.5),_=new E(new B(m*.72,o-3.7,.38),a);_.position.set(M-m*.1,3.6+(o-3.7)/2,.35),r.add(_);const P=new E(new B(m*.2,3.2,.25),d);P.position.set(M+m*.36,6.4,.25),r.add(P);const A=new E(new B(.55,3.6,.55),l);A.position.set(M-m*.38,1.8,.25),r.add(A);const C=new E(new B(1.1,.65,.18),h);C.position.set(M,3.2,.28),r.add(C)}}function ox(i,t){const e=Math.max(16,Math.min(24,t.width*.92)),n=Math.max(12,Math.min(18,t.depth*.92)),s=9.2,o=new X({color:15448405,roughness:.76}),r=new X({color:16710119,roughness:.7}),a=new X({map:wi("tile"),color:12076328,roughness:.65}),c=new X({color:1976635,roughness:.3}),l=new E(new B(e,s,n),o);l.position.set(0,s/2,0),i.add(l);const h=new E(new B(e+.5,.45,n+.5),r);h.position.set(0,s,0),i.add(h);const u=En(e+.6,n+.6,3.2,!0,a);u.position.set(0,s,0),i.add(u);const d=new E(new ke(3.2,14,10,0,Math.PI*2,0,Math.PI*.5),a);d.position.set(0,s+1.8,0),i.add(d);for(let f=-2;f<=2;f++)for(const g of[2.6,6.4])for(const x of[-1,1]){const p=new E(new B(1.4,2.2,.2),c);p.position.set(f*(e*.17),g,x*(n/2+.05)),i.add(p)}}function rx(i,t){const e=Math.max(5.8,Math.min(8.2,t.width)),n=Math.max(6.8,Math.min(9.5,t.depth)),s=4.6,o=2.8,r=new X({color:16117468,roughness:.78}),a=new X({color:16317180,roughness:.72}),c=new X({map:wi("tile"),color:12076328,roughness:.65}),l=new X({color:3883596,roughness:.48,metalness:.3}),h=new X({color:3875604,roughness:.78}),u=new X({color:9741240,roughness:.85}),d=n*.65,f=new E(new B(e,s,d),r);f.position.set(0,s/2,-n*.15),i.add(f);const g=new E(new B(e+.35,.25,d+.35),c);g.position.set(0,s,-n*.15),i.add(g);const x=En(e+.4,d+.4,o,!1,c);x.position.set(0,s+.1,-n*.15),i.add(x);const p=-n*.15+d/2,m=pi(e-.1,o+.4,r);m.position.set(0,s+.1,p+.05),i.add(m);const w=Sn(.9,u);w.position.set(0,s+o+.45,p),i.add(w);const M=e*.34,_=3.5,P=p+M*.72,A=new E(new Wt(M,M,_,18),a);A.position.set(0,_/2,P),i.add(A);const C=new E(new ei(M+.3,1.8,18),c);C.position.set(0,_+.9,P),i.add(C);const R=new E(new B(1.7,2.35,.25),u);R.position.set(0,1.18,P+M-.02),i.add(R);const y=new E(new B(1.35,2.1,.28),h);y.position.set(0,1.05,P+M),i.add(y);const v=_+1.3,b=new E(new Wt(.62,.68,1,6),l);b.position.set(0,v+.5,P),i.add(b);const D=new E(new Wt(.58,.62,1.1,6),l);D.position.set(0,v+1.55,P),i.add(D);const L=dr(.7,1.4,l);L.position.set(0,v+2.1,P),i.add(L);const N=Sn(.75,l);N.position.set(0,v+3.5,P),i.add(N);for(let J=0;J<4;J++){const V=new E(new B(2.6,.16,.42),u);V.position.set(0,.08+(3-J)*.14,P+M+.4+J*.4),i.add(V)}const F=new E(new B(.55,1.1,.55),u);F.position.set(-M-.7,.55,P+.3),i.add(F);const U=Sn(1.25,h);U.position.set(-M-.7,1.1,P+.3),i.add(U)}function ax(i,t,e){const n=e?e.thickness*.98:Math.max(10,Math.min(14,t.width*.94)),s=e?e.length:Math.max(8,Math.min(12,t.depth*.94)),o=Math.min(10.5,s*.95),r=6.2,a=2.8;e&&(i.rotation.y=Ls(e.angle+Math.PI/2,0,-1));const c=(s-o)/2+.35,l=new fe;l.position.set(0,0,c),i.add(l);const h=new X({color:11896139,roughness:.8}),u=new X({color:15857145,roughness:.65}),d=new X({color:4531993,roughness:.68}),f=new X({color:3875604,roughness:.7}),g=new X({color:1976635,roughness:.25,metalness:.25}),x=new X({color:3359061,roughness:.2,metalness:.35}),p=new E(new B(n,r,o),h);p.position.set(0,r/2,0),l.add(p);const m=En(n+.4,o+.5,a,!0,d);m.position.set(0,r,0),l.add(m);for(let C=0;C<4;C++){const R=-n*.32+C*(n*.21),y=new E(new B(.95,.18,1.15),x);y.position.set(R,r+a*.52,o*.24),y.rotation.x=.52,l.add(y)}const w=o/2+.04,M=new E(new B(n*.48,2.75,.16),u);M.position.set(-n*.16,1.38,w),l.add(M);const _=new E(new B(n*.26,2.1,.2),f);_.position.set(-n*.24,1.05,w+.02),l.add(_);const P=new E(new B(n*.12,2.3,.2),g);P.position.set(-n*.02,1.15,w+.02),l.add(P);const A=(C,R,y,v)=>{const b=new E(new B(y+.35,v+.35,.14),u);b.position.set(C,R,w),l.add(b);const D=new E(new B(y,v,.18),g);D.position.set(C,R,w+.02),l.add(D)};A(n*.26,1.55,n*.22,1.45),A(-n*.26,4.35,n*.24,1.5),A(-n*.02,4.35,n*.09,1.45),A(n*.26,4.35,n*.22,1.45)}function cx(i,t){const n=[[15.883091,49.100311],[15.883006,49.100219],[15.882948,49.100165],[15.88289,49.100099],[15.882838,49.100033],[15.882809,49.100011],[15.882767,49.099994],[15.882718,49.100006],[15.882683,49.100044],[15.882663,49.100125],[15.882644,49.100203],[15.882611,49.100303],[15.882587,49.100389],[15.882577,49.100451],[15.882573,49.10048],[15.882581,49.100505],[15.882617,49.100518],[15.882693,49.100521],[15.882746,49.100508],[15.88284,49.100464],[15.882914,49.100415],[15.882985,49.100354],[15.883027,49.100327]].map(([P,A])=>He(P,A)),s=He(Hi.ebott.lon,Hi.ebott.lat),o=t.getSurfaceHeight(s.x,s.z),r=new fe;r.position.set(s.x,o,s.z);const a=n.map(P=>({x:P.x-s.x,z:P.z-s.z})),c=5.8,l=[{scale:.88,h:.12},{scale:.72,h:c*.28},{scale:.54,h:c*.58},{scale:.34,h:c*.84},{scale:.15,h:c}],h=[],u=[],d=a.length,f=[];for(let P=0;P<l.length;P++){const A=l[P],C=P/(l.length-1),R=[];for(const y of a){const v=y.x*A.scale,b=y.z*A.scale,L=(t.getSurfaceHeight(s.x+v,s.z+b)-o)*(1-C)+A.h;h.push(v,L,b),R.push(L)}f.push(R)}for(let P=0;P<l.length-1;P++){const A=P*d,C=(P+1)*d;for(let R=0;R<d;R++){const y=(R+1)%d;u.push(A+R,A+y,C+R),u.push(A+y,C+y,C+R)}}const g=new Le;g.setAttribute("position",new he(h,3)),g.setIndex(u),g.computeVertexNormals();const x=new X({color:3046706,roughness:.92,side:Ce,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),p=new E(g,x);p.castShadow=!0,p.receiveShadow=!0,r.add(p);const m=new X({color:988970,roughness:.95}),w=new E(new Wt(2.3,1.6,.45,16),m);w.position.set(0,c-.12,0),r.add(w);const M=new X({color:6045747,roughness:.9}),_=new X({color:1793568,roughness:.88});for(let P=0;P<8;P++){const A=Math.floor(P/8*d),C=a[A],R=C.x*.56,y=C.z*.56,v=f[2][A],b=new E(new Wt(.18,.25,2.2,7),M);b.position.set(R,v+1,y),r.add(b);const D=new E(new Fi(1.75,1),_);D.position.set(R,v+2.8,y),r.add(D)}return i.add(r),{pos:s,baseY:o,peakH:c}}function lx(i,t,e=null){const n=new fe,s=new X({color:14078929,roughness:.92,side:Ce,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),o=new X({color:9741240,roughness:.78}),r=new X({color:959977,roughness:.15,metalness:.35}),a=new X({color:16043883,roughness:.76}),c=new X({color:16710119,roughness:.7}),l=new X({color:7887944,roughness:.65}),h=new X({color:15381256,roughness:.3,metalness:.75}),u=new X({color:6045747,roughness:.9}),d=new X({color:3046706,roughness:.88}),f=new X({color:10105874,roughness:.75}),x=[[15.89222,49.09433],[15.89333,49.09468],[15.89335,49.09424],[15.893,49.09419]].map(([ct,dt])=>He(ct,dt)),p=[],m=8;for(let ct=0;ct<x.length;ct++){const dt=x[ct],Mt=x[(ct+1)%x.length];for(let It=0;It<m;It++){const H=It/m;p.push({x:dt.x+(Mt.x-dt.x)*H,z:dt.z+(Mt.z-dt.z)*H})}}const w=new Gn;p.forEach((ct,dt)=>{dt===0?w.moveTo(ct.x,-ct.z):w.lineTo(ct.x,-ct.z)}),w.closePath();const M=new Gi(w);M.rotateX(-Math.PI/2);const _=M.attributes.position;for(let ct=0;ct<_.count;ct++){const dt=_.getX(ct),Mt=_.getZ(ct);_.setY(ct,t.getSurfaceHeight(dt,Mt)+.08)}M.computeVertexNormals();const P=new E(M,s);P.receiveShadow=!0,P.renderOrder=1,n.add(P);const A=14.5,C=40,R=201.5,y=7.5,v=new X({color:4674921,roughness:.9,side:Ce,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),b=new Ps({color:16317180,side:Ce,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),D=new kn(A,C,6,14);D.rotateX(-Math.PI/2);const L=D.attributes.position;for(let ct=0;ct<L.count;ct++){const dt=R+L.getX(ct),Mt=y+L.getZ(ct);L.setY(ct,t.getSurfaceHeight(dt,Mt)+.15)}D.computeVertexNormals();const N=new E(D,v);N.position.set(R,0,y),N.receiveShadow=!0,N.renderOrder=2,n.add(N);for(let ct=-11.75;ct<=26.8;ct+=5.5)for(const dt of[197,206]){const Mt=new kn(4.4,.14);Mt.rotateX(-Math.PI/2);const It=new E(Mt,b);It.position.set(dt,t.getSurfaceHeight(dt,ct)+.17,ct),It.renderOrder=3,n.add(It)}const F=He(15.892989,49.094367),U=t.getSurfaceHeight(F.x,F.z),J=new E(new Wt(3.2,3.4,.85,8),o);J.position.set(F.x,U+.425,F.z),J.castShadow=!0,J.receiveShadow=!0,n.add(J);const V=new E(new Wt(2.75,2.75,.88,8),r);V.position.set(F.x,U+.45,F.z),n.add(V);const xt=new E(new Wt(.45,.55,1.9,8),o);if(xt.position.set(F.x,U+.95,F.z),n.add(xt),e){const ct=[];for(let dt=0;dt<8;dt++){const Mt=dt/8*Math.PI*2;ct.push({x:F.x+Math.cos(Mt)*3.4,z:F.z+Math.sin(Mt)*3.4})}e.addBuilding({minX:F.x-3.4,maxX:F.x+3.4,minZ:F.z-3.4,maxZ:F.z+3.4,points:ct})}for(const[ct,dt]of[[-5.2,-5.2],[5.2,-5.2],[-5.2,5.2],[5.2,5.2]]){const Mt=F.x+ct,It=F.z+dt,H=t.getSurfaceHeight(Mt,It),q=new E(new Wt(.18,.25,2.8,7),u);q.position.set(Mt,H+1.4,It),n.add(q);const z=new E(new Fi(2.1,1),d);z.position.set(Mt,H+3.8,It),z.castShadow=!0,n.add(z),e&&e.addBuilding({minX:Mt-.35,maxX:Mt+.35,minZ:It-.35,maxZ:It+.35})}for(const[ct,dt,Mt]of[[-7.5,0,Math.PI/2],[7.5,0,Math.PI/2],[0,-7.5,0],[0,7.5,0]]){const It=new E(new B(2,.5,.65),f);if(It.position.set(F.x+ct,U+.35,F.z+dt),It.rotation.y=Mt,n.add(It),e){const H=Mt===0?1:.33,q=Mt===0?.33:1,z=F.x+ct,yt=F.z+dt;e.addBuilding({minX:z-H,maxX:z+H,minZ:yt-q,maxZ:yt+q})}}const vt=He(15.89242,49.09434),Rt=t.getSurfaceHeight(vt.x,vt.z);e&&e.addBuilding({minX:vt.x-2.3,maxX:vt.x+2.3,minZ:vt.z-1.7,maxZ:vt.z+1.7});const Pt=new fe;Pt.position.set(vt.x,Rt,vt.z);const qt=new E(new B(4.4,2.4,3.2),a);qt.position.set(0,1.2,0),Pt.add(qt);const it=new E(new B(3.8,1.7,3.28),c);it.position.set(0,1.2,0),Pt.add(it);const at=new E(new B(2.2,2.4,1.8),a);at.position.set(0,3.6,0),Pt.add(at);for(const ct of[-1.6,1.6]){const dt=new E(new B(.95,1.1,.95),c);dt.position.set(ct,2.95,0),Pt.add(dt);const Mt=new E(new Wt(.28,.35,1.6,8),c);Mt.position.set(ct,4.3,0),Pt.add(Mt)}for(const ct of[-.52,.52]){const dt=new E(new Wt(.26,.32,6.2,12),l);dt.position.set(ct,7.9,0),Pt.add(dt);const Mt=new E(new Wt(.42,.28,.65,10),h);Mt.position.set(ct,11.2,0),Pt.add(Mt)}const gt=new E(new Fi(.95,1),c);gt.position.set(0,12.1,0),gt.scale.set(1.3,.85,.9),Pt.add(gt);const ut=Sn(1.4,h);ut.position.set(0,12.6,0),Pt.add(ut),Pt.traverse(ct=>{ct.isMesh&&(ct.castShadow=!0,ct.receiveShadow=!0)}),n.add(Pt),i.add(n)}function hx(){const i=new Rh;i.background=new pe(2300438),i.fog=new cr(2826267,.008);const t=new Bh(16776171,7886138,1.5);i.add(t);const e=new kh(16775149,.85);e.position.set(-8,24,6),i.add(e);const n=16,s=14,o=15,r=5.5,a=new X({color:16116694,roughness:.72,side:Ce}),c=new X({color:14262339,roughness:.65}),l=new X({color:12157812,roughness:.42}),h=new X({color:16436245,roughness:.25,metalness:.8}),u=new X({color:8917815,roughness:.88}),d=new X({color:3875604,roughness:.75}),f=new X({color:16317180,roughness:.5}),g=new X({color:2696484,roughness:.55}),x=new Ps({color:16708551}),p=document.createElement("canvas");p.width=256,p.height=256;const m=p.getContext("2d");for(let S=0;S<4;S++)for(let W=0;W<4;W++)m.fillStyle=(W+S)%2===0?"#f5ebe0":"#8c4a32",m.fillRect(W*64,S*64,64,64);const w=new $e(p);w.wrapS=nn,w.wrapT=nn,w.colorSpace=Pe,w.repeat.set(14,14);const M=new X({map:w,roughness:.42}),_=new E(new Wt(n+.5,n+.5,.2,32),M);_.scale.set(1,1,s/n),_.position.set(0,-.1,0),i.add(_);const P=12,A=12,C=n+P*.42,R=new E(new B(P,.2,A),M);R.position.set(C,-.1,0),i.add(R);const y=document.createElement("canvas");y.width=512,y.height=256;const v=y.getContext("2d");v.fillStyle="#eadcc8",v.fillRect(0,0,512,256);const b=v.createLinearGradient(0,0,0,74);b.addColorStop(0,"#c29b70"),b.addColorStop(.5,"#9f7b65"),b.addColorStop(1,"#dec9ab"),v.fillStyle=b,v.fillRect(0,0,512,74);for(let S=0;S<4;S++){const W=S*128;v.fillStyle="#b98374",v.fillRect(W+6,74,24,182),v.fillStyle="#d4af37",v.fillRect(W+4,74,28,12),v.fillStyle="#6b4f3b",v.fillRect(W+48,114,54,92)}const D=new $e(y);D.wrapS=nn,D.colorSpace=Pe,D.repeat.set(3,1);const L=new X({map:D,roughness:.7,side:qe}),N=.42,F=new E(new Wt(n,n,o,32,1,!0,Math.PI/2+N,Math.PI*2-N*2),L);F.scale.set(1,1,s/n),F.position.set(0,o/2,0),i.add(F);const U=new E(new Wt(n*.85,n,.9,32,1,!0),c);U.material=new X({color:14262339,roughness:.6,side:Ce}),U.scale.set(1,1,s/n),U.position.set(0,o,0),i.add(U);const J=n*.84,V=s*.84,xt=new E(new Wt(J,J,r,32,1,!0),a);xt.scale.set(1,1,V/J),xt.position.set(0,o+r/2,0),i.add(xt);for(let S=0;S<10;S++){const W=S/10*Math.PI*2,et=new E(new B(1.8,3.2,.25),x);et.position.set(Math.cos(W)*(J-.15),o+r/2,Math.sin(W)*(V-.15)),et.rotation.y=-W+Math.PI/2,i.add(et)}const vt=document.createElement("canvas");vt.width=512,vt.height=512;const Rt=vt.getContext("2d"),Pt=Rt.createRadialGradient(256,256,28,256,256,256);Pt.addColorStop(0,"#fef3c7"),Pt.addColorStop(.35,"#e6b87d"),Pt.addColorStop(.7,"#9c6b4e"),Pt.addColorStop(1,"#6b4c3b"),Rt.fillStyle=Pt,Rt.fillRect(0,0,512,512),Rt.strokeStyle="rgba(250, 204, 21, 0.5)",Rt.lineWidth=6;for(let S=80;S<=230;S+=50)Rt.beginPath(),Rt.arc(256,256,S,0,Math.PI*2),Rt.stroke();const qt=new $e(vt);qt.colorSpace=Pe;const it=new X({map:qt,roughness:.65,side:qe}),at=new E(new ke(J,32,16,0,Math.PI*2,0,Math.PI*.5),it);at.scale.set(1,.85,V/J),at.position.set(0,o+r,0),i.add(at);for(let S=0;S<10;S++){const W=S/10*Math.PI*2;if(Math.abs(Math.sin(W))<.25)continue;const et=Math.cos(W)*(n-.7),mt=Math.sin(W)*(s-.7),nt=new E(new B(1.1,o,.9),l);nt.position.set(et,o/2,mt),nt.rotation.y=-W+Math.PI/2,i.add(nt);const zt=new E(new B(1.35,.9,1.15),h);zt.position.set(et,o-.5,mt),zt.rotation.y=-W+Math.PI/2,i.add(zt)}const gt=new E(new B(n*2.15,.04,2.3),u);gt.position.set(2.5,.02,0),i.add(gt);for(const S of[-1,1])for(let W=0;W<7;W++){const et=-n*.55+W*2.2,mt=S*3.5,nt=new E(new B(.65,.55,4),d);nt.position.set(et,.28,mt),i.add(nt);const zt=new E(new B(.14,1.05,4),d);zt.position.set(et-.28,.55,mt),i.add(zt)}const ut=n*.72,ct=-s*.48,dt=new E(new Wt(.28,.35,3,8),l);dt.position.set(ut,1.5,ct),i.add(dt);const Mt=new E(new Wt(1,.65,2.1,8),h);Mt.position.set(ut,3.8,ct),i.add(Mt);const It=new E(new ei(1.25,1.1,8),h);It.position.set(ut,6.4,ct),i.add(It);const H=new E(new B(.6,o,A),a);H.position.set(C+P/2,o/2,0),i.add(H);for(const S of[-1,1]){const W=new E(new B(P,o,.6),a);W.position.set(C,o/2,S*(A/2)),i.add(W)}const q=new E(new B(P,.4,A),a);q.position.set(C,o,0),i.add(q);const z=new E(new B(6.8,.45,A*.78),u);z.position.set(C+1.4,.225,0),i.add(z);const yt=new E(new B(1.5,1.25,3.8),f);yt.position.set(C+2.6,1.05,0),i.add(yt);const rt=new E(new B(.95,1.9,1.2),h);rt.position.set(C+3.4,2.3,0),i.add(rt);const Et=new E(new B(.5,9.8,5.2),h);Et.position.set(C+P/2-.55,6.4,0),i.add(Et);const ht=new E(new B(.55,8.8,4.3),g);ht.position.set(C+P/2-.6,6.4,0),i.add(ht);for(const S of[-1,1]){const W=new E(new Wt(.35,.48,2.8,8),f);W.position.set(C+4,3.2,S*3.2),i.add(W)}const Lt=new E(new B(.4,4.4,3),d);Lt.position.set(-n+.25,2.2,0),i.add(Lt);const At=new er(16770229,2.8,50,1);At.position.set(0,13,0),i.add(At);const I=new er(16772565,3,36,1);return I.position.set(C,8,0),i.add(I),{scene:i,spawnPos:new k(-11.5,0,0),rx:n,rz:s}}function ux(i,t,e=null){const n=new fe,s=-351,o=8.5,r=104.97,a=59.22,c=.625875,l=Math.cos(c),h=Math.sin(c),u=(H,q)=>({x:s+H*l-q*h,z:o+H*h+q*l}),d=r/2,f=a/2+1.2,g=f+6.8,x=document.createElement("canvas");x.width=512,x.height=128;const p=x.getContext("2d");p.fillStyle="#a63a2b",p.fillRect(0,0,512,128),p.fillStyle="rgba(255,255,255,0.82)";for(let H=0;H<=6;H++){const q=Math.round(H/6*124)+1;p.fillRect(0,q,512,H===0||H===6?3:2)}const m=new $e(x);m.wrapS=nn,m.repeat.set(16,1),m.colorSpace=Pe;const w=new X({map:m,roughness:.88,side:Ce,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),M=[],_=12,P=24;for(let H=0;H<_;H++){const q=-d+H/_*r;M.push({cx:q,cz:0,nx:0,nz:1,u:H/_})}for(let H=0;H<P;H++){const q=Math.PI/2-H/P*Math.PI;M.push({cx:d,cz:0,nx:Math.cos(q),nz:Math.sin(q),u:1+H/P})}for(let H=0;H<_;H++){const q=d-H/_*r;M.push({cx:q,cz:0,nx:0,nz:-1,u:2+H/_})}for(let H=0;H<P;H++){const q=-Math.PI/2-H/P*Math.PI;M.push({cx:-d,cz:0,nx:Math.cos(q),nz:Math.sin(q),u:3+H/P})}const A=M.length,C=[],R=[],y=[];for(let H=0;H<=A;H++){const q=M[H%A],z=H===A?4:q.u,yt=u(q.cx+q.nx*f,q.cz+q.nz*f),rt=u(q.cx+q.nx*g,q.cz+q.nz*g);C.push(yt.x,t.getSurfaceHeight(yt.x,yt.z)+.08,yt.z),C.push(rt.x,t.getSurfaceHeight(rt.x,rt.z)+.08,rt.z),R.push(z,0,z,1)}for(let H=0;H<A;H++){const q=H*2,z=q+1,yt=q+2,rt=q+3;y.push(q,z,yt,z,rt,yt)}const v=new Le;v.setAttribute("position",new he(C,3)),v.setAttribute("uv",new he(R,2)),v.setIndex(y),v.computeVertexNormals();const b=new E(v,w);b.receiveShadow=!0,b.renderOrder=2,n.add(b);const D=new X({color:6583435,roughness:.9,side:Ce,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});for(const H of[-1,1]){const q=[],z=[],yt=u(H*d,0);q.push(yt.x,t.getSurfaceHeight(yt.x,yt.z)+.095,yt.z);for(let ht=0;ht<=P;ht++){const Lt=H===1?-Math.PI/2+ht/P*Math.PI:Math.PI/2+ht/P*Math.PI,At=u(H*d+Math.cos(Lt)*f,Math.sin(Lt)*f);q.push(At.x,t.getSurfaceHeight(At.x,At.z)+.095,At.z)}for(let ht=1;ht<=P;ht++)z.push(0,ht,ht+1);const rt=new Le;rt.setAttribute("position",new he(q,3)),rt.setIndex(z),rt.computeVertexNormals();const Et=new E(rt,D);Et.receiveShadow=!0,Et.renderOrder=3,n.add(Et)}const L=document.createElement("canvas");L.width=1024,L.height=512;const N=L.getContext("2d");for(let H=0;H<16;H++)N.fillStyle=H%2===0?"#3f7d3a":"#4a8b44",N.fillRect(H*64,0,64,512);N.strokeStyle="rgba(255,255,255,0.92)",N.lineWidth=5;const F=18;N.strokeRect(F,F,1024-F*2,512-F*2),N.beginPath(),N.moveTo(512,F),N.lineTo(512,512-F),N.stroke(),N.beginPath(),N.arc(512,256,72,0,Math.PI*2),N.stroke(),N.fillStyle="#ffffff",N.beginPath(),N.arc(512,256,6,0,Math.PI*2),N.fill();for(const H of[-1,1]){const q=H===-1?F:1024-F;N.strokeRect(H===-1?q:q-145,116,145,280),N.strokeRect(H===-1?q:q-52,188,52,136),N.beginPath(),N.arc(q-H*98,256,56,H===-1?-.65:Math.PI-.65,H===-1?.65:Math.PI+.65),N.stroke()}const U=new $e(L);U.colorSpace=Pe;const J=new X({map:U,roughness:.9,side:Ce,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),V=new kn(r,a,16,10);V.rotateX(-Math.PI/2);const xt=V.attributes.position;for(let H=0;H<xt.count;H++){const q=xt.getX(H),z=xt.getZ(H),yt=u(q,z);xt.setXYZ(H,yt.x,t.getSurfaceHeight(yt.x,yt.z)+.11,yt.z)}V.computeVertexNormals();const vt=new E(V,J);vt.receiveShadow=!0,vt.renderOrder=4,n.add(vt);const Rt=new X({color:16317180,roughness:.35}),Pt=new X({color:14870768,roughness:.8,transparent:!0,opacity:.45,side:Ce});for(const H of[-1,1]){const rt=u(H*(d-.6),0),Et=t.getSurfaceHeight(rt.x,rt.z)+.11,ht=new fe;ht.position.set(rt.x,Et,rt.z),ht.rotation.y=-c+(H===1?0:Math.PI);for(const I of[-1,1]){const S=new E(new Wt(.08,.08,2.44,8),Rt);S.position.set(0,2.44/2,I*(7.32/2)),ht.add(S)}const Lt=new E(new Wt(.08,.08,7.32+.16,8),Rt);Lt.rotation.x=Math.PI/2,Lt.position.set(0,2.44,0),ht.add(Lt);const At=new E(new kn(7.32,2.44),Pt);At.rotation.y=Math.PI/2,At.position.set(1.6,2.44/2,0),ht.add(At),n.add(ht)}const qt=new X({color:14075817,roughness:.92,side:Ce,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),it=new X({color:15195331,roughness:.9,side:Ce,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),at=[[-108,-10],[-91,-18],[-94,14]],gt=new Gn;at.forEach(([H,q],z)=>{const yt=u(H,q);z===0?gt.moveTo(yt.x,-yt.z):gt.lineTo(yt.x,-yt.z)}),gt.closePath();const ut=new Gi(gt);ut.rotateX(-Math.PI/2);const ct=ut.attributes.position;for(let H=0;H<ct.count;H++)ct.setY(H,t.getSurfaceHeight(ct.getX(H),ct.getZ(H))+.06);ut.computeVertexNormals();const dt=new E(ut,qt);dt.receiveShadow=!0,n.add(dt);for(const[H,q,z]of[[-98,-6,3.6],[-96,3,4.4]]){const yt=u(H,q),rt=new lr(z,20);rt.rotateX(-Math.PI/2);const Et=new E(rt,it);Et.position.set(yt.x,t.getSurfaceHeight(yt.x,yt.z)+.08,yt.z),n.add(Et)}const Mt=new X({color:9741240,roughness:.75}),It=new X({color:3359061,roughness:.6});for(const[H,q,z,yt,rt]of[[0,g+3.2,34,3.6,2.2],[-18,-40.01,6,1.8,2.1],[18,-40.01,6,1.8,2.1]]){const Et=u(H,q),ht=t.getSurfaceHeight(Et.x,Et.z),Lt=new E(new B(z,rt,yt),Mt);Lt.position.set(Et.x,ht+rt/2,Et.z),Lt.rotation.y=-c,Lt.castShadow=!0,Lt.receiveShadow=!0,n.add(Lt);const At=new E(new B(z+.4,.25,yt+.5),It);if(At.position.set(Et.x,ht+rt+.15,Et.z),At.rotation.y=-c,n.add(At),e){const I=z/2,S=yt/2,W=[u(H-I,q-S),u(H+I,q-S),u(H+I,q+S),u(H-I,q+S)];let et=1/0,mt=-1/0,nt=1/0,zt=-1/0;for(const Ct of W)Ct.x<et&&(et=Ct.x),Ct.x>mt&&(mt=Ct.x),Ct.z<nt&&(nt=Ct.z),Ct.z>zt&&(zt=Ct.z);e.addBuilding({minX:et,maxX:mt,minZ:nt,maxZ:zt,minY:ht-.5,maxY:ht+rt+.5,points:W})}}return i.add(n),n}const Mn={minLat:49.08,maxLat:49.108,minLon:15.87,maxLon:15.915},dx="https://ags.cuzk.gov.cz/arcgis1/services/ORTOFOTO_WM/MapServer/WMSServer";function Yh(i,t){const{lon:e,lat:n}=Xh(i,t),s=(e-Mn.minLon)/(Mn.maxLon-Mn.minLon),o=(n-Mn.minLat)/(Mn.maxLat-Mn.minLat),r=s>=0&&s<=1&&o>=0&&o<=1;return{u:Math.max(0,Math.min(1,s)),v:Math.max(0,Math.min(1,o)),inside:r}}async function fx(){const e=document.createElement("canvas");e.width=1024*4,e.height=1024*4;const n=e.getContext("2d"),s=(Mn.maxLat-Mn.minLat)/4,o=(Mn.maxLon-Mn.minLon)/4,r=[];for(let a=0;a<4;a++)for(let c=0;c<4;c++){const l=Mn.maxLat-a*s,h=l-s,u=Mn.minLon+c*o,d=u+o,f=`${dx}?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=0&STYLES=&CRS=EPSG:4326&BBOX=${h.toFixed(6)},${u.toFixed(6)},${l.toFixed(6)},${d.toFixed(6)}&WIDTH=1024&HEIGHT=1024&FORMAT=image/jpeg`;r.push(px(f).then(g=>{n.drawImage(g,c*1024,a*1024,1024,1024)}))}try{await Promise.all(r);const a=new $e(e);return a.colorSpace=Pe,a.anisotropy=4,a.needsUpdate=!0,a}catch{return null}}function px(i){return new Promise((t,e)=>{const n=new Image;n.crossOrigin="anonymous",n.onload=()=>t(n),n.onerror=()=>e(new Error("WMS image load failed")),n.src=i})}const kl={primary:{width:9,color:3359061,yOffset:.28},secondary:{width:7.5,color:4148059,yOffset:.26},tertiary:{width:6.5,color:4674921,yOffset:.24},residential:{width:5.2,color:6583435,yOffset:.22},unclassified:{width:4.8,color:6583435,yOffset:.21},service:{width:3.6,color:7893356,yOffset:.19},track:{width:3,color:9584654,yOffset:.18},footway:{width:1.8,color:11051678,yOffset:.16},path:{width:1.6,color:11051678,yOffset:.16},cycleway:{width:2.2,color:10105874,yOffset:.18}},mx={ochre:"#e2a83b",terracotta:"#b84528",cream:"#f5ebd6",beige:"#e6d7b9",grey:"#94a3b8",gray:"#94a3b8",brown:"#7c4a2d",red:"#b91c1c",yellow:"#f4cf6b",orange:"#ea580c",white:"#f8fafc",black:"#1e293b",green:"#15803d",blue:"#1d4ed8"};async function gx(i,t,e){var A,C,R;let n=null,s="map.geojson";for(const y of["map.geojson","/map.geojson","game/dist/map.geojson","/game/dist/map.geojson","game/public/map.geojson","/game/public/map.geojson","export.geojson","/export.geojson"])try{const v=await fetch(y);if(v.ok){const b=await v.json();if((A=b==null?void 0:b.features)!=null&&A.length){n=b,s=y;break}}}catch{}if(!n)throw new Error("Nepodařilo se načíst map.geojson ani export.geojson");const o=[];for(const y of n.features){const v=y.properties||{},b=y.geometry;if((b==null?void 0:b.type)==="LineString"&&v.waterway&&((C=b.coordinates)==null?void 0:C.length)>=2){const D=v.waterway==="river",L=D?5.5:2.1,N=D?3.2:2.2,F=D?1.45:.95,U=b.coordinates.map(([Pt,qt])=>He(Pt,qt)),J=[];let V=1/0,xt=-1/0,vt=1/0,Rt=-1/0;for(let Pt=0;Pt<U.length;Pt++){const qt=U[Pt];if(qt.x<V&&(V=qt.x),qt.x>xt&&(xt=qt.x),qt.z<vt&&(vt=qt.z),qt.z>Rt&&(Rt=qt.z),Pt<U.length-1){const it=U[Pt+1],at=it.x-qt.x,gt=it.z-qt.z,ut=at*at+gt*gt;ut>1e-4&&J.push({ax:qt.x,az:qt.z,dx:at,dz:gt,lenSq:ut})}}if(J.length>0){const Pt=L+N+2;o.push({minX:V-Pt,maxX:xt+Pt,minZ:vt-Pt,maxZ:Rt+Pt,halfWidth:L,bankWidth:N,depth:F,segs:J})}}}t.setWaterways(o);const r=new Map,a=new Map,c=[],l=new Map,h=[],u=[],d=[],f=new fe,g=new fe;let x=0,p=0,m=0,w=0;for(const y of n.features){const v=y.properties||{},b=y.geometry;if(!(!b||!b.coordinates)){if(b.type==="Polygon"&&v.building){const D=b.coordinates[0];if(!D||D.length<4)continue;const L=D.slice(0,-1).map(([Et,ht])=>He(Et,ht)),N=ko(L),F=t.getHeight(N.centerX,N.centerZ),U=Wg(y.id,v,{x:N.centerX,z:N.centerZ});let J=null;if(U==="od_rokyta"){const At=-15.110000000000007,I=Math.hypot(-14.11,At),S=-At/I,W=-14.11/I,et=5.74*S+-50.87*W,mt=vx(L,S,W,et+1.8);mt&&mt.length>=3&&(J=mt)}const V=wx(L),xt=Math.hypot(N.centerX,N.centerZ),vt=Math.abs(Math.sin(N.centerX*12.9898+N.centerZ*78.233)*43758.5453)%1,Rt=U==="hotel_opera"?"hotel_opera":U==="radnice"?"radnice":Sx(v,V,xt),Pt=U==="zs_breziny"?12.8:U==="k_raji_405"?5.8:U==="radnice"?8.8:U==="stara_zbrojnice"?6.8:U==="od_rokyta"?8.6:U==="hotel_opera"?11.2:yx(v,Rt,V),qt=J||L,it=J?ko(qt):N,at=U==="kostel"?34:U==="zamek"?19.5:U==="nadrazi"?11.5:Pt+3.2,gt=U&&U!=="zs_breziny"&&U!=="k_raji_405"&&U!=="radnice"&&U!=="stara_zbrojnice"&&U!=="od_rokyta"&&U!=="hotel_opera";if(e.addBuilding({minX:it.minX,maxX:it.maxX,minZ:it.minZ,maxZ:it.maxZ,points:qt,roofY:F+(U?at:Pt),skipRoofBox:!!gt}),U){const Et=kg(L);if(f.add(Xg(U,N,F,Et)),v.name){const ht=v.name.replace(/\s*\(ve výstavbě\)/i,"");g.add(Ka(ht,Et.centerX,F+34,Et.centerZ))}if(w++,U!=="zs_breziny"&&U!=="k_raji_405"&&U!=="radnice"&&U!=="stara_zbrojnice"&&U!=="od_rokyta"&&U!=="hotel_opera")continue}const ut=U==="zs_breziny"?Mx(L,He(15.8898,49.09434).z):L;if(!ut||ut.length<3)continue;const ct=U==="hotel_opera"||U==="radnice"?new pe(16777215):Gl(v["building:colour"],Ex(Rt,vt)),dt=Et=>{if(!Et)return;jr(Et,ct);let ht=r.get(Rt);ht||(ht=[],r.set(Rt,ht)),ht.push(Et)};if(J){dt(Qr(J,F-.5,3.9)),dt(Qr(L,F+3.4,Pt+.5-3.4));const Et=Math.hypot(-8.37-5.74,-65.98- -50.87),ht=new fe,Lt=new X({color:13358561,roughness:.9,side:Ce}),At=new Ps({color:16707722}),I=new E(new B(5.2,.25,Et+1.2),Lt);I.position.set((-8.37+5.74)/2-1.1,F+3.4,(-65.98+-50.87)/2+1),I.rotation.y=Math.atan2(-8.37-5.74,-65.98- -50.87),ht.add(I);for(const S of[-.32,0,.32]){const W=new E(new B(1.1,.08,.35),At);W.position.set(0,-.15,S*Et),I.add(W)}i.add(ht)}else dt(Qr(ut,F-.5,Pt+.5));const Mt=bx(v,Rt),It=V/Math.max(1,N.width*N.depth),H=L.length>8||It<.62,q=Math.min(3.6,Math.max(1.5,Math.min(N.width,N.depth)*.22)),z=Mt==="flat"?9741240:12076328,yt=Gl(v["roof:colour"],z);let rt=null;if(Mt==="flat"||H?rt=((R=Wl(ut,F+Pt))==null?void 0:R.toNonIndexed())||null:Mt==="gabled"?rt=Tx(ut,N,F+Pt,q):rt=Ax(ut,N,F+Pt,q),rt){if(Yh(N.centerX,N.centerZ).inside){const At=rt.clone();xx(At),jr(At,new pe(16777215)),c.push(At)}jr(rt,yt);const ht=Mt==="flat"?"flat":"tile";let Lt=a.get(ht);Lt||(Lt=[],a.set(ht,Lt)),Lt.push(rt)}v.name&&!U&&g.add(Ka(v.name,N.centerX,F+Pt+6.5,N.centerZ)),x++}else if(b.type==="LineString"&&v.highway){const D=kl[v.highway]||kl.residential,L=b.coordinates.map(([U,J])=>He(U,J)),N=v.bridge==="yes"?.42:0,F=Vl(L,D.width,D.yOffset+N,t);if(F){let U=l.get(D.color);U||(U=[],l.set(D.color,U)),U.push(F),p++}if(["primary","secondary","tertiary","residential","unclassified"].includes(v.highway)){let U=0;for(let J=1;J<L.length;J++)U+=Math.hypot(L[J].x-L[J-1].x,L[J].z-L[J-1].z);U>=45&&h.push(L)}}else if(b.type==="LineString"&&v.waterway){const D=v.waterway==="river",L=D?11:4.2,N=D?.55:.42,F=b.coordinates.map(([J,V])=>He(J,V)),U=Vl(F,L,N,t);U&&(u.push(U),m++)}else if(b.type==="Polygon"&&v.natural==="water"){const D=b.coordinates[0];if(D&&D.length>=4){const L=D.slice(0,-1).map(([J,V])=>He(J,V)),N=ko(L),F=t.getSurfaceHeight(N.centerX,N.centerZ)+.22,U=Wl(L,F);U&&(u.push(U),m++)}}else if(b.type==="Polygon"&&v.leisure==="park"){const D=b.coordinates[0];if(D&&D.length>=4){const L=D.slice(0,-1).map(([U,J])=>He(U,J)),N=ko(L),F=_x(L,N,.08,t);F&&d.push(F)}}}}for(const[y,v]of r.entries()){const b=cs(v,!1);if(!b)continue;const D=new X({map:Vg(y),vertexColors:!0,roughness:.85,metalness:.04,side:Ce}),L=new E(b,D);L.castShadow=!0,L.receiveShadow=!0,i.add(L)}const M=new fe;for(const[y,v]of a.entries()){const b=cs(v,!1);if(!b)continue;const D=new X({map:wi(y),vertexColors:!0,roughness:.78,metalness:.05,side:Ce}),L=new E(b,D);L.castShadow=!0,L.receiveShadow=!0,M.add(L)}i.add(M);const _=new fe;if(_.visible=!1,c.length>0){const y=cs(c,!1);if(y){const v=new X({color:16777215,roughness:.82,metalness:.04,side:Ce}),b=new E(y,v);b.position.y=.03,b.castShadow=!0,b.receiveShadow=!0,_.add(b),i.add(_),fx().then(D=>{D&&(v.map=D,v.needsUpdate=!0,_.visible=!0)})}}const P=[];for(const[y,v]of l.entries()){const b=cs(v,!1);if(!b)continue;const D=new X({color:y,roughness:.92,side:Ce,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),L=new E(b,D);L.receiveShadow=!0,L.renderOrder=3,i.add(L),P.push(L)}if(u.length>0){const y=cs(u,!1);if(y){const v=new X({color:165063,roughness:.2,metalness:.35,side:Ce,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),b=new E(y,v);b.receiveShadow=!0,b.renderOrder=3,i.add(b)}}if(d.length>0){const y=cs(d,!1);if(y){const v=new X({color:1409085,roughness:.95,side:Ce,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),b=new E(y,v);b.receiveShadow=!0,b.renderOrder=1,i.add(b)}}return i.add(f),i.add(g),{sourceName:s,buildingCount:x,roadCount:p,waterCount:m,landmarkCount:w,roadPaths:h,roadMeshes:P,landmarkGroup:f,toggleOrtofotoRoofs:()=>_.children.length===0?!1:(_.visible=!_.visible,_.visible)}}function Gl(i,t){if(!i||typeof i!="string")return new pe(t);const e=i.trim().toLowerCase(),n=mx[e]||e;try{return new pe(n)}catch{return new pe(t)}}function jr(i,t){const e=i.attributes.position.count,n=new Float32Array(e*3);for(let s=0;s<e;s++)n[s*3]=t.r,n[s*3+1]=t.g,n[s*3+2]=t.b;i.setAttribute("color",new Ze(n,3))}function xx(i){const t=i.attributes.position,e=new Float32Array(t.count*2);for(let n=0;n<t.count;n++){const{u:s,v:o}=Yh(t.getX(n),t.getZ(n));e[n*2]=s,e[n*2+1]=o}i.setAttribute("uv",new Ze(e,2))}function _x(i,t,e,n){if(i.length<3)return null;const s=new Gn;i.forEach((f,g)=>{g===0?s.moveTo(f.x,-f.z):s.lineTo(f.x,-f.z)}),s.closePath();const o=new Gi(s);o.rotateX(-Math.PI/2);const a=o.toNonIndexed().attributes.position;let c=[];for(let f=0;f<a.count;f+=3)c.push([{x:a.getX(f),z:a.getZ(f)},{x:a.getX(f+1),z:a.getZ(f+1)},{x:a.getX(f+2),z:a.getZ(f+2)}]);const l=4.5*4.5;for(let f=0;f<9;f++){const g=[];let x=!1;for(const[p,m,w]of c){const M=(m.x-p.x)**2+(m.z-p.z)**2,_=(w.x-m.x)**2+(w.z-m.z)**2,P=(p.x-w.x)**2+(p.z-w.z)**2;if(Math.max(M,_,P)<=l){g.push([p,m,w]);continue}if(x=!0,M>=_&&M>=P){const C={x:(p.x+m.x)*.5,z:(p.z+m.z)*.5};g.push([p,C,w],[C,m,w])}else if(_>=M&&_>=P){const C={x:(m.x+w.x)*.5,z:(m.z+w.z)*.5};g.push([p,m,C],[p,C,w])}else{const C={x:(w.x+p.x)*.5,z:(w.z+p.z)*.5};g.push([p,m,C],[C,m,w])}}if(c=g,!x)break}const h=new Float32Array(c.length*9),u=new Float32Array(c.length*6);for(let f=0;f<c.length;f++){const[g,x,p]=c[f],m=n.getSurfaceHeight(g.x,g.z)+e,w=n.getSurfaceHeight(x.x,x.z)+e,M=n.getSurfaceHeight(p.x,p.z)+e,_=f*9;h[_]=g.x,h[_+1]=m,h[_+2]=g.z,h[_+3]=x.x,h[_+4]=w,h[_+5]=x.z,h[_+6]=p.x,h[_+7]=M,h[_+8]=p.z}const d=new Le;return d.setAttribute("position",new Ze(h,3)),d.setAttribute("uv",new Ze(u,2)),d.computeVertexNormals(),d}function vx(i,t,e,n){const s=[];for(let o=0;o<i.length;o++){const r=i[o],a=i[(o+1)%i.length],c=r.x*t+r.z*e,l=a.x*t+a.z*e,h=c>=n,u=l>=n;if(h&&u)s.push(a);else if(h&&!u){const d=(n-c)/(l-c||1e-9);s.push({x:r.x+d*(a.x-r.x),z:r.z+d*(a.z-r.z)})}else if(!h&&u){const d=(n-c)/(l-c||1e-9);s.push({x:r.x+d*(a.x-r.x),z:r.z+d*(a.z-r.z)}),s.push(a)}}return s}function Mx(i,t){const e=[];for(let n=0;n<i.length;n++){const s=i[n],o=i[(n+1)%i.length],r=s.z>=t,a=o.z>=t;if(r&&a)e.push(o);else if(r&&!a){const c=(t-s.z)/(o.z-s.z);e.push({x:s.x+c*(o.x-s.x),z:t})}else if(!r&&a){const c=(t-s.z)/(o.z-s.z);e.push({x:s.x+c*(o.x-s.x),z:t}),e.push(o)}}return e}function wx(i){let t=0;for(let e=0;e<i.length;e++){const n=i[e],s=i[(e+1)%i.length];t+=n.x*s.z-s.x*n.z}return Math.abs(t)*.5}function yx(i,t,e){if(i.height){const n=parseFloat(String(i.height).replace(",","."));if(!Number.isNaN(n)&&n>1)return n}if(i["building:levels"]){const n=parseFloat(i["building:levels"]);if(!Number.isNaN(n)&&n>0)return n*3.2}switch(t){case"apartments":return 12.8;case"industrial":return e>900?8.2:6.8;case"garage":return 2.8;case"historic":return 8.8;case"commercial":return 7.2;default:return e>160?6.6:5.4}}function Sx(i,t,e){switch(i.building){case"apartments":return"apartments";case"industrial":case"warehouse":return"industrial";case"garage":case"garages":case"shed":return"garage";case"commercial":case"retail":return"commercial";case"school":case"public":case"civic":return"historic"}return t<55?"garage":t>450&&e>340?"industrial":e<320&&t>=80?"historic":"house"}function Ex(i,t=.5){const e=n=>n[Math.floor(t*n.length)%n.length];switch(i){case"historic":return e([16177292,15984072,14870768,16108455,16377759]);case"apartments":return e([14410732,15067115,16639626,13761253]);case"industrial":return e([9741240,7893356,11051678]);case"garage":return e([14078929,13358561,15197668]);case"commercial":return e([16708551,16639626,14742270]);default:return e([16116694,16710119,16638664,14871785,15394025,15979957])}}function bx(i,t){const e=(i["roof:shape"]||"").toLowerCase();if(e==="flat")return"flat";if(e==="gabled"||e==="half-hipped")return"gabled";if(e==="hipped"||e==="pyramidal")return"hipped";switch(t){case"apartments":case"industrial":case"garage":return"flat";case"historic":case"commercial":return"hipped";default:return"gabled"}}function Qr(i,t,e){if(i.length<3)return null;const n=[],s=[],o=[];let r=0;for(let c=0;c<i.length;c++){const l=i[c],h=i[(c+1)%i.length],u=Math.hypot(h.x-l.x,h.z-l.z);if(u<.05)continue;const d=n.length/3;n.push(l.x,t,l.z,h.x,t,h.z,h.x,t+e,h.z,l.x,t+e,l.z),s.push(0,0,u,0,u,e,0,e),o.push(d,d+1,d+2),o.push(d,d+2,d+3),r+=4}if(r===0)return null;const a=new Le;return a.setAttribute("position",new he(n,3)),a.setAttribute("uv",new he(s,2)),a.setIndex(o),a.computeVertexNormals(),a}function Tx(i,t,e,n){if(i.length<3)return null;const s=e+n,o=t.centerX,r=t.centerZ,a=t.width>=t.depth,c=a?{x:t.minX+.3,z:r}:{x:o,z:t.minZ+.3},l=a?{x:t.maxX-.3,z:r}:{x:o,z:t.maxZ-.3},h=g=>{const x=(g.x-c.x)**2+(g.z-c.z)**2,p=(g.x-l.x)**2+(g.z-l.z)**2;return x<=p?c:l},u=[],d=[];for(let g=0;g<i.length;g++){const x=i[g],p=i[(g+1)%i.length],m=h(x),w=h(p),M=Math.hypot(p.x-x.x,p.z-x.z);m===w?(u.push(x.x,e,x.z,p.x,e,p.z,m.x,s,m.z),d.push(0,0,M,0,M*.5,n*1.4)):(u.push(x.x,e,x.z,p.x,e,p.z,w.x,s,w.z,x.x,e,x.z,w.x,s,w.z,m.x,s,m.z),d.push(0,0,M,0,M,n*1.4,0,0,M,n*1.4,0,n*1.4))}const f=new Le;return f.setAttribute("position",new he(u,3)),f.setAttribute("uv",new he(d,2)),f.computeVertexNormals(),f}function Ax(i,t,e,n){if(i.length<3)return null;const s=e+n,o=t.centerX,r=t.centerZ,a=t.width>=t.depth,c=a?t.width/Math.max(1,t.depth):t.depth/Math.max(1,t.width),l=[],h=[];if(c>1.35){const d=(a?t.width-t.depth*.65:t.depth-t.width*.65)*.35,f=a?{x:o-d,z:r}:{x:o,z:r-d},g=a?{x:o+d,z:r}:{x:o,z:r+d},x=p=>{const m=(p.x-f.x)**2+(p.z-f.z)**2,w=(p.x-g.x)**2+(p.z-g.z)**2;return m<=w?f:g};for(let p=0;p<i.length;p++){const m=i[p],w=i[(p+1)%i.length],M=x(m),_=x(w),P=Math.hypot(w.x-m.x,w.z-m.z);M===_?(l.push(m.x,e,m.z,w.x,e,w.z,M.x,s,M.z),h.push(0,0,P,0,P*.5,n*1.4)):(l.push(m.x,e,m.z,w.x,e,w.z,_.x,s,_.z,m.x,e,m.z,_.x,s,_.z,M.x,s,M.z),h.push(0,0,P,0,P,n*1.4,0,0,P,n*1.4,0,n*1.4))}}else for(let d=0;d<i.length;d++){const f=i[d],g=i[(d+1)%i.length],x=Math.hypot(g.x-f.x,g.z-f.z);l.push(f.x,e,f.z,g.x,e,g.z,o,s,r),h.push(0,0,x,0,x*.5,n*1.4)}const u=new Le;return u.setAttribute("position",new he(l,3)),u.setAttribute("uv",new he(h,2)),u.computeVertexNormals(),u}function Cx(i,t=8){if(i.length<2)return i;const e=[i[0]];for(let n=1;n<i.length;n++){const s=i[n-1],o=i[n],r=o.x-s.x,a=o.z-s.z,c=Math.hypot(r,a);if(c>t){const l=Math.ceil(c/t);for(let h=1;h<l;h++){const u=h/l;e.push({x:s.x+r*u,z:s.z+a*u})}}e.push(o)}return e}function Vl(i,t,e,n){if(i.length<2)return null;const s=Cx(i,3.5),o=t/2,r=[],a=[],c=[],l=(x,p)=>{const m=p.x-x.x,w=p.z-x.z,M=Math.hypot(m,w)||1;return{tx:m/M,tz:w/M,nx:-w/M,nz:m/M}};let h=0;for(let x=0;x<s.length;x++){const p=s[x];x>0&&(h+=Math.hypot(p.x-s[x-1].x,p.z-s[x-1].z));let m,w,M=1;if(x===0){const D=l(p,s[1]);m=D.nx,w=D.nz}else if(x===s.length-1){const D=l(s[x-1],p);m=D.nx,w=D.nz}else{const D=l(s[x-1],p),L=l(p,s[x+1]);let N=D.nx+L.nx,F=D.nz+L.nz;const U=Math.hypot(N,F);if(U<1e-4)m=D.nx,w=D.nz;else{N/=U,F/=U;const J=Math.max(.55,N*D.nx+F*D.nz);m=N,w=F,M=1/J}}const _=o*M,P=p.x+m*_,A=p.z+w*_,C=p.x-m*_,R=p.z-w*_,y=n.getSurfaceHeight(p.x,p.z),v=Math.max(n.getSurfaceHeight(P,A),y)+e,b=Math.max(n.getSurfaceHeight(C,R),y)+e;if(r.push(P,v,A,C,b,R),a.push(0,h,1,h),x<s.length-1){const D=x*2;c.push(D,D+1,D+2),c.push(D+1,D+3,D+2)}}const u=(x,p,m)=>{const w=r.length/3,M=n.getSurfaceHeight(x.x,x.z)+e;r.push(x.x,M,x.z),a.push(.5,0);const _=Math.atan2(m,p),P=8;for(let A=0;A<=P;A++){const C=_-Math.PI/2+A/P*Math.PI,R=x.x+Math.cos(C)*o,y=x.z+Math.sin(C)*o,v=Math.max(n.getSurfaceHeight(R,y),n.getSurfaceHeight(x.x,x.z))+e;r.push(R,v,y),a.push(A/P,0),A>0&&c.push(w,w+A,w+A+1)}},d=l(s[0],s[1]);u(s[0],-d.tx,-d.tz);const f=l(s[s.length-2],s[s.length-1]);u(s[s.length-1],f.tx,f.tz);const g=new Le;return g.setAttribute("position",new he(r,3)),g.setAttribute("uv",new he(a,2)),g.setIndex(c),g.computeVertexNormals(),g}function Wl(i,t){if(i.length<3)return null;const e=new Gn;i.forEach((s,o)=>{o===0?e.moveTo(s.x,-s.z):e.lineTo(s.x,-s.z)}),e.closePath();const n=new Gi(e);return n.rotateX(-Math.PI/2),n.translate(0,t,0),n}function Rx(i,t,e=null){const n=new fe,s=new X({color:1793568,roughness:.9}),o=new X({color:3046706,roughness:.85}),r=new X({color:14668723,roughness:.95,side:Ce,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),a=new X({color:13358561,roughness:.75}),c=new X({color:959977,roughness:.15,metalness:.3}),l=new X({color:6045747,roughness:.9}),h=new X({color:2255658,roughness:.88}),u=[],d=[],f=(O,Q,tt,ot,st=0,St=.9)=>{const te=t.getSurfaceHeight(O,Q);u.push({x:O,y:te,z:Q,w:tt,h:St,d:ot,rotY:st})},g=(O,Q,tt,ot,st=0)=>{const St=Math.cos(-st),te=Math.sin(-st),ue=-te,Kt=St,Jt=tt*.5,jt=ot*.5,ft=Math.max(1,Math.ceil(tt/8)),K=[],_t=[];for(let Xt=0;Xt<=ft;Xt++){const se=-Jt+tt*Xt/ft,Yt=O+St*se,ne=Q+te*se,re=Yt+ue*jt,T=ne+Kt*jt,G=Yt-ue*jt,j=ne-Kt*jt,$=t.getSurfaceHeight(Yt,ne),Y=Math.max(t.getSurfaceHeight(re,T),$)+.19,Tt=Math.max(t.getSurfaceHeight(G,j),$)+.19;if(K.push(re,Y,T,G,Tt,j),Xt<ft){const Dt=Xt*2;_t.push(Dt,Dt+1,Dt+2),_t.push(Dt+1,Dt+3,Dt+2)}}const Nt=new Le;Nt.setAttribute("position",new he(K,3)),Nt.setIndex(_t),Nt.computeVertexNormals();const Gt=new E(Nt,r);Gt.receiveShadow=!0,Gt.renderOrder=4,n.add(Gt)},x=new X({color:1409085,roughness:.95,side:Ce,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),p=new kn(90,56,24,16);p.rotateX(-Math.PI/2);const m=p.attributes.position,w={x:125.87,z:85.97},M=-.2888,_=Math.cos(M),P=Math.sin(M);for(let O=0;O<m.count;O++){const Q=m.getX(O),tt=m.getZ(O)+24,ot=w.x+Q*_+tt*P,st=w.z-Q*P+tt*_;m.setXYZ(O,ot,t.getSurfaceHeight(ot,st)+.11,st)}p.computeVertexNormals();const A=new E(p,x);A.receiveShadow=!0,A.renderOrder=1,n.add(A);const C=(O,Q={},tt=1.5,ot=1.6,st=4.6)=>{const St=O.reduce((Jt,jt)=>Jt+jt.x,0)/O.length,te=O.reduce((Jt,jt)=>Jt+jt.z,0)/O.length,ue=Jt=>{const jt=St-Jt.x,ft=te-Jt.z,K=Math.hypot(jt,ft)||1;return{x:Jt.x+jt/K*tt,z:Jt.z+ft/K*tt}},Kt=O.map(ue);for(let Jt=0;Jt<Kt.length;Jt++){const jt=Kt[Jt],ft=Kt[(Jt+1)%Kt.length],K=ft.x-jt.x,_t=ft.z-jt.z,Nt=Math.hypot(K,_t),Gt=-Math.atan2(_t,K),Xt=Q[Jt];if(Xt){const se=K/(Nt||1),Yt=_t/(Nt||1),ne=1.75,re=Math.max(ne+.5,Math.min(Nt-ne-.5,(Xt.x-jt.x)*se+(Xt.z-jt.z)*Yt)),T=re-ne,G=jt.x+se*(T*.5),j=jt.z+Yt*(T*.5);f(G,j,T+ot*.25,ot,Gt,st);const $=Nt-(re+ne),Y=ft.x-se*($*.5),Tt=ft.z-Yt*($*.5);f(Y,Tt,$+ot*.25,ot,Gt,st)}else{const se=(jt.x+ft.x)*.5,Yt=(jt.z+ft.z)*.5;f(se,Yt,Nt+ot*.6,ot,Gt,st)}}};C([{x:36.92,z:119.4},{x:73.69,z:129.62},{x:64.09,z:163.91},{x:27.36,z:153.54}],{1:{x:68.46,z:148.43},3:{x:31.69,z:138.21}}),C([{x:153.56,z:152.95},{x:180.4,z:160.6},{x:171.34,z:195.14},{x:144.74,z:187.66}],{1:{x:175.4,z:179.64},3:{x:148.75,z:171.91}});const R=He(15.8919804,49.0930655),y=t.getSurfaceHeight(R.x,R.z),v=new E(new Wt(5.3,5.6,.75,28),a);v.position.set(R.x,y+.375,R.z),v.castShadow=!0,v.receiveShadow=!0,n.add(v);const b=new E(new Wt(4.7,4.7,.78,28),c);b.position.set(R.x,y+.39,R.z),n.add(b);const D=new E(new Wt(.45,.6,1.8,12),a);if(D.position.set(R.x,y+.9,R.z),D.castShadow=!0,n.add(D),e){const O=[];for(let Q=0;Q<12;Q++){const tt=Q/12*Math.PI*2;O.push({x:R.x+Math.cos(tt)*5.6,z:R.z+Math.sin(tt)*5.6})}e.addBuilding({minX:R.x-5.6,maxX:R.x+5.6,minZ:R.z-5.6,maxZ:R.z+5.6,points:O})}const L=.27,N=Math.cos(L),F=Math.sin(L),U=(O,Q,tt,ot)=>({x:O+tt*N-ot*F,z:Q+tt*F+ot*N}),J=8.45,V=(O,Q,tt,ot,st,St,te=.4)=>{const ue=Math.hypot(st-tt,St-ot),Kt=Math.max(1,Math.ceil(ue/1.2));for(let Jt=0;Jt<Kt;Jt++){const jt=(Jt+.5)/Kt,ft=tt+(st-tt)*jt,K=ot+(St-ot)*jt,_t=U(O,Q,ft,K);if(Math.hypot(_t.x-R.x,_t.z-R.z)<J)continue;const Nt=Math.atan2(St-ot,st-tt);f(_t.x,_t.z,ue/Kt+.08,te,-L-Nt,.54)}},xt=(O,Q,tt,ot,st,St,te=.42,ue=!0)=>{const Jt=Math.abs(st-ot)*tt/St+.08;for(let jt=0;jt<St;jt++){const ft=ot+(st-ot)*(jt+.5)/St,K=O+Math.cos(ft)*tt,_t=Q+Math.sin(ft)*tt;ue&&Math.hypot(K-R.x,_t-R.z)<J||f(K,_t,Jt,te,Math.PI/2-ft,.54)}},vt=.28,Rt=[{cx:100.5,cz:144.2,w:15,d:17,arcStart:L+Math.PI+vt,arcEnd:L+Math.PI*1.5-vt},{cx:122.2,cz:150.4,w:15,d:17,arcStart:L+Math.PI*1.5+vt,arcEnd:L+Math.PI*2-vt},{cx:115.6,cz:173.8,w:15,d:17,arcStart:L+vt,arcEnd:L+Math.PI*.5-vt},{cx:93.8,cz:167.4,w:15,d:17,arcStart:L+Math.PI*.5+vt,arcEnd:L+Math.PI-vt}];for(const O of Rt)xt(R.x,R.z,8.6,O.arcStart,O.arcEnd,10,.44,!1);for(const O of Rt){const Q=O.w*.5,tt=O.d*.5;V(O.cx,O.cz,-Q,-tt,Q,-tt,.44),V(O.cx,O.cz,-Q,tt,Q,tt,.44),V(O.cx,O.cz,-Q,-tt,-Q,tt,.44),V(O.cx,O.cz,Q,-tt,Q,tt,.44);const ot=Q*.68,st=tt*.68;V(O.cx,O.cz,-ot,-st,-1.3,-st,.36),V(O.cx,O.cz,1.3,-st,ot,-st,.36),V(O.cx,O.cz,-ot,st,-1.3,st,.36),V(O.cx,O.cz,1.3,st,ot,st,.36),V(O.cx,O.cz,-ot,-st,-ot,-1.4,.36),V(O.cx,O.cz,-ot,1.4,-ot,st,.36),V(O.cx,O.cz,ot,-st,ot,-1.4,.36),V(O.cx,O.cz,ot,1.4,ot,st,.36);const St=U(O.cx,O.cz,0,0);xt(St.x,St.z,2.2,0,Math.PI*2,14,.36,!0),xt(St.x,St.z,.85,0,Math.PI*2,8,.34,!0);for(const[te,ue]of[[-Q*.42,-tt*.42],[Q*.42,-tt*.42],[-Q*.42,tt*.42],[Q*.42,tt*.42]]){const Kt=U(O.cx,O.cz,te,ue);xt(Kt.x,Kt.z,1.55,0,Math.PI*1.55,8,.34,!0)}V(O.cx,O.cz,-Q*.88,0,-2.3,0,.36),V(O.cx,O.cz,2.3,0,Q*.88,0,.36),V(O.cx,O.cz,0,-tt*.88,0,-2.3,.36),V(O.cx,O.cz,0,2.3,0,tt*.88,.36)}const Pt=new ke(.68,10,8),qt=[[85.2,132.5],[83.6,138.8],[82,145.2],[80.4,151.5],[79.2,157.5],[77.6,163.8],[76,170.2],[88.8,133.5],[87.2,139.8],[85.6,146.2],[82.8,158.5],[81.2,164.8],[79.6,171.2],[136.5,146.5],[134.9,152.8],[133.3,159.2],[131.8,169.5],[130.2,175.8],[128.6,182.2],[140.2,147.5],[138.6,153.8],[137,160.2],[135.4,170.5],[133.8,176.8],[132.2,183.2]],it=new Pi(Pt,o,qt.length);it.castShadow=!0,it.receiveShadow=!0;const at=new Be;qt.forEach(([O,Q],tt)=>{const ot=t.getSurfaceHeight(O,Q);at.position.set(O,ot+.36,Q),at.scale.set(1,.62,1),at.updateMatrix(),it.setMatrixAt(tt,at.matrix)}),it.instanceMatrix.needsUpdate=!0,n.add(it);const gt=He(15.8890079,49.0917934);t.getSurfaceHeight(gt.x,gt.z);const ut=new gc(6.4,13.5,48,2);ut.rotateX(-Math.PI/2);const ct=ut.attributes.position;for(let O=0;O<ct.count;O++){const Q=gt.x+ct.getX(O),tt=gt.z+ct.getZ(O);ct.setY(O,t.getSurfaceHeight(Q,tt)+.2)}ut.computeVertexNormals();const dt=new E(ut,r);dt.position.set(gt.x,0,gt.z),dt.receiveShadow=!0,dt.renderOrder=4,n.add(dt);const Mt=6.5,It=24,H=2*Math.PI*Mt/It+.25;for(let O=0;O<It;O++){const Q=O/It*Math.PI*2,tt=gt.x+Math.cos(Q)*Mt,ot=gt.z+Math.sin(Q)*Mt;f(tt,ot,H,1.2,Math.PI/2-Q,1.35)}const q=[{angle:-2.731,len:167},{angle:-2.133,len:123},{angle:-1.39,len:142},{angle:-.49,len:135},{angle:2.684,len:109}];for(const O of q){const Q=Math.cos(O.angle),tt=Math.sin(O.angle),ot=13,st=(ot+O.len)/2,St=O.len-ot,te=gt.x+Q*st,ue=gt.z+tt*st;g(te,ue,St,3.4,-O.angle);const Kt=-tt,Jt=Q;for(const jt of[-1,1])for(let ft=ot+8;ft<O.len-13;ft+=11){const K=gt.x+Q*ft+Kt*jt*4.5,_t=gt.z+tt*ft+Jt*jt*4.5;d.push({x:K,y:t.getSurfaceHeight(K,_t),z:_t,scale:.85+Math.abs(Math.sin(ft+O.angle))*.45})}}const z=[[-4.3,186.9],[-6.2,208.1],[-5.3,217.4],[6.2,240.2],[12.6,253.7],[18.3,280.2],[21.7,301.9],[22.9,323.7],[20,335.3],[16.9,343],[7.2,358.9],[-.5,370],[-11.4,379.8],[-31.5,396.1],[-47.1,407.8],[-63.9,418.3],[-79.4,427.9],[-92.2,434.2],[-113.4,443.7],[-122.1,445.3],[-135.4,442.4],[-160.1,436.5],[-163.9,432],[-181,400.8],[-206.4,349.3],[-261.7,234.7],[-174.5,197.1],[-130.4,178.1],[-83.3,161.7],[-4.3,186.9]];for(let O=0;O<z.length-1;O++){const[Q,tt]=z[O],[ot,st]=z[O+1],St=ot-Q,te=st-tt,ue=Math.hypot(St,te),Kt=Math.max(1,Math.floor(ue/14));for(let Jt=0;Jt<Kt;Jt++){const jt=(Jt+.5)/Kt,ft=Q+St*jt,K=tt+te*jt,_t=gt.x-ft,Nt=gt.z-K,Gt=Math.hypot(_t,Nt)||1,Xt=ft+_t/Gt*3.6,se=K+Nt/Gt*3.6;d.push({x:Xt,y:t.getSurfaceHeight(Xt,se),z:se,scale:.9+Math.abs(Math.sin(Xt*.1+se*.1))*.35})}}if(u.length>0){const O=new B(1,1,1),Q=new Pi(O,s,u.length);Q.castShadow=!0,Q.receiveShadow=!0;const tt=new Be;if(u.forEach((ot,st)=>{tt.position.set(ot.x,ot.y+ot.h/2,ot.z),tt.rotation.set(0,ot.rotY,0),tt.scale.set(ot.w,ot.h,ot.d),tt.updateMatrix(),Q.setMatrixAt(st,tt.matrix)}),Q.instanceMatrix.needsUpdate=!0,n.add(Q),e)for(const ot of u){const st=ot.w*.5,St=ot.d*.5,te=Math.cos(ot.rotY),ue=Math.sin(ot.rotY),Kt=[[-st,-St],[st,-St],[st,St],[-st,St]].map(([ft,K])=>({x:ot.x+ft*te+K*ue,z:ot.z-ft*ue+K*te})),Jt=Kt.map(ft=>ft.x),jt=Kt.map(ft=>ft.z);e.addBuilding({minX:Math.min(...Jt),maxX:Math.max(...Jt),minZ:Math.min(...jt),maxZ:Math.max(...jt),points:Kt})}}if(d.length>0){const O=new Wt(.22,.32,3,7),Q=new Fi(2.3,1),tt=new Pi(O,l,d.length),ot=new Pi(Q,h,d.length);tt.castShadow=!0,ot.castShadow=!0,ot.receiveShadow=!0;const st=new Be;if(d.forEach((St,te)=>{st.position.set(St.x,St.y+1.5*St.scale,St.z),st.rotation.set(0,te*.7,0),st.scale.setScalar(St.scale),st.updateMatrix(),tt.setMatrixAt(te,st.matrix),st.position.set(St.x,St.y+4*St.scale,St.z),st.scale.set(St.scale,St.scale*1.15,St.scale),st.updateMatrix(),ot.setMatrixAt(te,st.matrix)}),tt.instanceMatrix.needsUpdate=!0,ot.instanceMatrix.needsUpdate=!0,n.add(tt),n.add(ot),e)for(const St of d){const te=.35*St.scale;e.addBuilding({minX:St.x-te,maxX:St.x+te,minZ:St.z-te,maxZ:St.z+te})}}const yt=new X({color:12366755,roughness:.9}),rt=new X({color:7893356,roughness:.85}),Et=[[{x:-271.3,z:233.4},{x:-166.3,z:442},{x:-151.2,z:472.1},{x:-135.7,z:479.2},{x:-1.6,z:389.8},{x:33.3,z:365.4},{x:39,z:365.7},{x:44.6,z:372.9},{x:133.86,z:303.74}],[{x:136.51,z:301.62},{x:180.1,z:265.8},{x:184.9,z:240.3},{x:187.2,z:236.2}],[{x:190.9,z:226.6},{x:190.6,z:217},{x:185.3,z:210.3},{x:189.5,z:158.3}],[{x:189.6,z:153},{x:189.7,z:128.4},{x:189.6,z:121.1},{x:187.9,z:98.7},{x:185.1,z:81.1},{x:181.3,z:64.1},{x:179,z:54.9},{x:176.5,z:50.3},{x:174.9,z:49.1},{x:147.8,z:36},{x:145.2,z:33.2},{x:139.04,z:57.43}],[{x:130.42,z:54.87},{x:138.5,z:31.2},{x:131.5,z:31.8},{x:125.6,z:32},{x:103.8,z:34.7},{x:94.6,z:25},{x:91,z:27.5},{x:87.8,z:29.5},{x:55.5,z:48},{x:49.5,z:51.5},{x:64.5,z:62.5}]],ht=[],Lt=4,At=.7;for(const O of Et)for(let Q=0;Q<O.length-1;Q++){const tt=O[Q],ot=O[Q+1],st=ot.x-tt.x,St=ot.z-tt.z,te=Math.hypot(st,St),ue=Math.max(1,Math.ceil(te/12)),Kt=-Math.atan2(St,st);for(let Jt=0;Jt<ue;Jt++){const jt=Jt/ue,ft=(Jt+1)/ue,K=tt.x+st*jt,_t=tt.z+St*jt,Nt=tt.x+st*ft,Gt=tt.z+St*ft,Xt=(K+Nt)*.5,se=(_t+Gt)*.5,Yt=Math.hypot(Nt-K,Gt-_t)+.15,ne=t.getSurfaceHeight(Xt,se);if(ht.push({x:Xt,y:ne,z:se,len:Yt,rotY:Kt}),e){const re=At*.5,T=-Math.sin(-Kt)*re,G=Math.cos(-Kt)*re,j=[{x:K+T,z:_t+G},{x:Nt+T,z:Gt+G},{x:Nt-T,z:Gt-G},{x:K-T,z:_t-G}];e.addBuilding({minX:Math.min(K,Nt)-re,maxX:Math.max(K,Nt)+re,minZ:Math.min(_t,Gt)-re,maxZ:Math.max(_t,Gt)+re,points:j})}}}if(ht.length>0){const O=new B(1,1,1),Q=new Pi(O,yt,ht.length),tt=new Pi(O,rt,ht.length);Q.castShadow=!0,Q.receiveShadow=!0,tt.castShadow=!0,tt.receiveShadow=!0;const ot=new Be;ht.forEach((st,St)=>{ot.position.set(st.x,st.y+Lt*.5-.1,st.z),ot.rotation.set(0,st.rotY,0),ot.scale.set(st.len,Lt,At),ot.updateMatrix(),Q.setMatrixAt(St,ot.matrix),ot.position.set(st.x,st.y+Lt-.04,st.z),ot.scale.set(st.len+.04,.18,At+.16),ot.updateMatrix(),tt.setMatrixAt(St,ot.matrix)}),Q.instanceMatrix.needsUpdate=!0,tt.instanceMatrix.needsUpdate=!0,n.add(Q),n.add(tt)}const I=new X({color:8145453,roughness:.85}),S=new X({color:4860952,roughness:.9}),W=new X({color:16317180,roughness:.72}),et=new X({color:14870768,roughness:.65}),mt=new X({color:1976635,roughness:.5,metalness:.65}),nt=({start:O,end:Q,width:tt=3.2,archH:ot=1.4,plankCount:st=30,postStep:St=3,deckMat:te,railMat:ue})=>{const Kt=Q.x-O.x,Jt=Q.z-O.z,jt=Math.hypot(Kt,Jt),ft=Math.atan2(Jt,Kt),K=(t.getSurfaceHeight(O.x,O.z)+t.getSurfaceHeight(Q.x,Q.z))*.5+.14,_t=-Math.sin(ft),Nt=Math.cos(ft),Gt=new fe;for(let Xt=0;Xt<st;Xt++){const se=(Xt+.5)/st,Yt=Math.sin(se*Math.PI)*ot,ne=Math.atan2(Math.cos(se*Math.PI)*Math.PI*ot,jt),re=O.x+Kt*se,T=O.z+Jt*se,G=K+Yt,j=new E(new B(jt/st+.03,.12,tt),te);if(j.position.set(re,G,T),j.rotation.y=-ft,j.rotation.z=ne,j.castShadow=!0,j.receiveShadow=!0,Gt.add(j),Xt%St===0||Xt===st-1)for(const $ of[-1,1]){const Y=new E(new B(.11,1.05,.11),ue);Y.position.set(re+_t*$*(tt*.46),G+.52,T+Nt*$*(tt*.46)),Y.castShadow=!0,Gt.add(Y)}}for(let Xt=0;Xt<st-1;Xt++){const se=(Xt+.5)/st,Yt=(Xt+1.5)/st,ne=K+Math.sin(se*Math.PI)*ot+1.02,re=K+Math.sin(Yt*Math.PI)*ot+1.02,T=Kt*(Yt-se),G=Jt*(Yt-se),j=re-ne,$=Math.hypot(T,G,j);for(const Y of[-1,1]){const Tt=O.x+Kt*((se+Yt)*.5)+_t*Y*(tt*.46),Dt=O.z+Jt*((se+Yt)*.5)+Nt*Y*(tt*.46),$t=(ne+re)*.5,Bt=new E(new B($+.04,.09,.1),ue);Bt.position.set(Tt,$t,Dt),Bt.rotation.y=-ft,Bt.rotation.z=Math.atan2(j,Math.hypot(T,G)),Bt.castShadow=!0,Gt.add(Bt)}}n.add(Gt),t.addBridgeSurface({ax:O.x,az:O.z,bx:Q.x,bz:Q.z,halfWidth:tt*.5,getHeightAtT:Xt=>K+Math.sin(Xt*Math.PI)*ot+.06})};nt({start:{x:119.5,z:292.1},end:{x:133.2,z:301.2},width:3.2,archH:1.35,plankCount:26,postStep:3,deckMat:I,railMat:S}),nt({start:{x:100.8,z:186.5},end:{x:94.2,z:212},width:3.2,archH:1.65,plankCount:36,postStep:4,deckMat:W,railMat:et}),nt({start:{x:-2.7,z:181.6},end:{x:3.7,z:159.7},width:3.2,archH:1.45,plankCount:30,postStep:3,deckMat:I,railMat:S}),nt({start:{x:10.68,z:237.6},end:{x:24.24,z:231.12},width:3.2,archH:1.25,plankCount:24,postStep:3,deckMat:I,railMat:S});const zt=[{x:133.86,z:303.74,openDir:-1},{x:136.51,z:301.62,openDir:1}],Ct=-Math.atan2(301.62-303.74,136.51-133.86);for(const O of zt){const Q=t.getSurfaceHeight(O.x,O.z),tt=new E(new B(.95,4.35,.95),yt);tt.position.set(O.x,Q+2.1,O.z),tt.rotation.y=Ct,tt.castShadow=!0,tt.receiveShadow=!0,n.add(tt);const ot=new E(new B(1.12,.22,1.12),rt);ot.position.set(O.x,Q+4.35,O.z),ot.rotation.y=Ct,ot.castShadow=!0,n.add(ot);const st=new fe;st.position.set(O.x,Q,O.z),st.rotation.y=Ct+O.openDir*1.15;const St=new E(new B(1.45,2.2,.08),mt);St.position.set(-O.openDir*.72,1.25,0),St.castShadow=!0,st.add(St),n.add(st)}const Ut=new X({color:988970,roughness:.4,metalness:.75}),me=[{x:189.5,z:158.3,openDir:1},{x:189.6,z:153,openDir:-1}],bt=Math.PI/2;for(const O of me){const Q=t.getSurfaceHeight(O.x,O.z),tt=new E(new B(1.05,4.45,1.05),yt);tt.position.set(O.x,Q+2.15,O.z),tt.castShadow=!0,tt.receiveShadow=!0,n.add(tt);const ot=new E(new B(1.22,.24,1.22),rt);ot.position.set(O.x,Q+4.45,O.z),ot.castShadow=!0,n.add(ot);const st=new fe;st.position.set(O.x,Q,O.z),st.rotation.y=bt+O.openDir*1.3;const St=2.4,te=new E(new B(St,.1,.08),Ut);te.position.set(O.openDir*(St*.5),3.15,0),st.add(te);const ue=new E(new B(St,.12,.08),Ut);ue.position.set(O.openDir*(St*.5),.35,0),st.add(ue);for(let Kt=0;Kt<=7;Kt++){const Jt=O.openDir*(.15+Kt/7*(St-.25)),jt=new E(new Wt(.035,.035,2.95,6),Ut);jt.position.set(Jt,1.75,0),jt.castShadow=!0,st.add(jt)}n.add(st)}const Zt=189.7,oe=128.4,ce=t.getSurfaceHeight(Zt,oe),kt=new fe;kt.position.set(Zt,ce,oe),kt.rotation.y=Math.PI/2;const ge=2.6,le=2.5;for(const O of[-.36,.36]){const Q=new E(new B(ge,.1,.06),Ut);Q.position.set(0,le,O),kt.add(Q);const tt=new E(new B(ge,.1,.06),Ut);tt.position.set(0,.2,O),kt.add(tt);for(const ot of[-ge*.5,ge*.5]){const st=new E(new B(.09,le,.08),Ut);st.position.set(ot,le*.5+.05,O),kt.add(st)}for(let ot=1;ot<9;ot++){const st=-ge*.5+ot/9*ge,St=new E(new Wt(.028,.028,le-.1,6),Ut);St.position.set(st,le*.5+.1,O),kt.add(St)}}n.add(kt);const Se=({start:O,end:Q,roadW:tt=7.6,roadColor:ot=4148059,archLift:st=.24})=>{const St=Q.x-O.x,te=Q.z-O.z,ue=Math.hypot(St,te),Kt=Math.atan2(te,St),Jt=-Math.sin(Kt),jt=Math.cos(Kt),ft=t.getSurfaceHeight(O.x,O.z)+.26,K=t.getSurfaceHeight(Q.x,Q.z)+.26,_t=Qt=>(1-Qt)*ft+Qt*K+Math.sin(Qt*Math.PI)*st,Nt=new X({color:ot,roughness:.9,side:Ce,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),Gt=12,Xt=tt*.5,se=Xt+.5,Yt=[],ne=[],re=[],T=[];for(let Qt=0;Qt<=Gt;Qt++){const ae=Qt/Gt,Vt=O.x+St*ae,de=O.z+te*ae,ve=_t(ae);if(Yt.push(Vt+Jt*Xt,ve,de+jt*Xt),Yt.push(Vt-Jt*Xt,ve,de-jt*Xt),re.push(Vt+Jt*se,ve-.04,de+jt*se),re.push(Vt-Jt*se,ve-.04,de-jt*se),re.push(Vt+Jt*se,ve-.52,de+jt*se),re.push(Vt-Jt*se,ve-.52,de-jt*se),Qt<Gt){const we=Qt*2;ne.push(we,we+1,we+2,we+1,we+3,we+2);const Re=Qt*4,xe=(Qt+1)*4;T.push(Re,Re+1,xe,Re+1,xe+1,xe),T.push(Re,xe,Re+2,Re+2,xe,xe+2),T.push(Re+1,Re+3,xe+1,Re+3,xe+3,xe+1)}}const G=new Le;G.setAttribute("position",new he(Yt,3)),G.setIndex(ne),G.computeVertexNormals();const j=new E(G,Nt);j.receiveShadow=!0,j.renderOrder=5,n.add(j);const $=new Le;$.setAttribute("position",new he(re,3)),$.setIndex(T),$.computeVertexNormals();const Y=new E($,yt);Y.castShadow=!0,Y.receiveShadow=!0,n.add(Y);const Tt=new fe,Dt=Math.atan2(K-ft,ue),$t=(O.x+Q.x)*.5,Bt=(O.z+Q.z)*.5;Tt.position.set($t,(ft+K)*.5+st*.5,Bt),Tt.rotation.order="YXZ",Tt.rotation.y=-Kt,Tt.rotation.z=Dt;for(const Qt of[-1,1]){const ae=Qt*(Xt+.25),Vt=new E(new B(ue,.92,.44),yt);Vt.position.set(0,.42,ae),Vt.castShadow=!0,Vt.receiveShadow=!0,Tt.add(Vt);const de=new E(new B(ue+.1,.14,.56),rt);de.position.set(0,.92,ae),de.castShadow=!0,Tt.add(de);for(const ve of[-ue*.5+.35,0,ue*.5-.35]){const we=new E(new B(.7,1.15,.68),rt);we.position.set(ve,.5,ae),we.castShadow=!0,Tt.add(we)}}n.add(Tt),t.addBridgeSurface({ax:O.x,az:O.z,bx:Q.x,bz:Q.z,halfWidth:Xt+.3,getHeightAtT:_t})};Se({start:{x:196.17,z:214.96},end:{x:193.39,z:244.91},roadW:7.6,roadColor:4148059,archLift:.28}),Se({start:{x:-274.95,z:235.65},end:{x:-285.01,z:215.68},roadW:6.6,roadColor:4674921,archLift:.18}),Se({start:{x:332.69,z:61.54},end:{x:320.4,z:61.54},roadW:7.6,roadColor:4148059,archLift:.22}),Se({start:{x:141.85,z:32.19},end:{x:134.73,z:56.15},roadW:6.4,roadColor:6583435,archLift:.32});const Z=t.getSurfaceHeight(134.73,56.15);for(const O of[{x:131.05,z:55.05,dir:1},{x:138.4,z:57.25,dir:-1}]){const Q=new fe;Q.position.set(O.x,Z,O.z),Q.rotation.y=-.2888+O.dir*1.15;const tt=3.5,ot=new E(new B(tt,.12,.09),Ut);ot.position.set(O.dir*(tt*.5),3.1,0),Q.add(ot);const st=new E(new B(tt,.09,.08),Ut);st.position.set(O.dir*(tt*.5),1.65,0),Q.add(st);const St=new E(new B(tt,.14,.09),Ut);St.position.set(O.dir*(tt*.5),.3,0),Q.add(St);for(let te=0;te<=10;te++){const ue=O.dir*(.15+te/10*(tt-.3)),Kt=new E(new Wt(.038,.038,3.05,6),Ut);Kt.position.set(ue,1.72,0),Kt.castShadow=!0,Q.add(Kt)}n.add(Q)}const Ot=new X({color:2386729,roughness:.88}),lt=new X({color:1461798,roughness:.9}),wt=(O,Q)=>{const tt=Q.x-O.x,ot=Q.z-O.z,st=Math.hypot(tt,ot),St=Math.atan2(ot,tt),te=-Math.sin(St),ue=Math.cos(St),Kt=.08,Jt=.92,jt=st*(Jt-Kt),ft=Math.max(4,Math.floor(jt/4.6));for(const K of[-1,1]){const _t=te*K*3.1,Nt=ue*K*3.1,Gt=6;for(let Xt=0;Xt<Gt;Xt++){const se=Kt+(Jt-Kt)*Xt/Gt,Yt=Kt+(Jt-Kt)*(Xt+1)/Gt,ne=(se+Yt)*.5,re=O.x+tt*ne+_t,T=O.z+ot*ne+Nt,G=t.getSurfaceHeight(re,T),j=jt/Gt+.08,$=new E(new B(j,3.6,2.2),Ot);$.position.set(re,G+2.2+1.8,T),$.rotation.y=-St,$.castShadow=!0,$.receiveShadow=!0,n.add($)}for(let Xt=0;Xt<=ft;Xt++){const se=Kt+(Jt-Kt)*Xt/ft,Yt=O.x+tt*se+_t,ne=O.z+ot*se+Nt,re=t.getSurfaceHeight(Yt,ne),T=new E(new Wt(.18,.24,2.4,7),l);T.position.set(Yt,re+1.2,ne),T.castShadow=!0,n.add(T),e&&e.addBuilding({minX:Yt-.3,maxX:Yt+.3,minZ:ne-.3,maxZ:ne+.3})}}};wt({x:73.99,z:211.38},{x:57.96,z:276.64}),wt({x:114.86,z:223.16},{x:98.76,z:287.29});const Ft=[[118.5,232,1.15],[125,234.5,1],[132,236,1.25],[139.5,238.5,.95],[146.5,241,1.1],[152.5,243.5,.9],[116.5,240,1.3],[123.5,242.5,1.05],[130.5,245,1.2],[138,246.5,1.35],[145,248.5,1],[114.5,249,1.1],[121.5,251.5,1.25],[129,253,.95],[136.5,254.5,1.15],[143,255,.9],[112,257.5,1.2],[119.5,259.5,1.05],[127,260.5,1.3],[133.5,262,1],[109.5,266,1.15],[117,267.5,1.25],[124,269,.95],[107,274.5,1.05],[114,275.5,1.2],[105,281.5,.95]];for(const[O,Q,tt]of Ft){const ot=t.getSurfaceHeight(O,Q),st=new E(new Wt(.16*tt,.26*tt,2.8*tt,7),l);st.position.set(O,ot+1.4*tt,Q),st.castShadow=!0,n.add(st);for(const[St,te,ue]of[[2.8,1.85,3],[4.5,1.45,2.7],[6,1,2.3]]){const Kt=new E(new ei(te*tt,ue*tt,9),lt);Kt.position.set(O,ot+St*tt,Q),Kt.castShadow=!0,Kt.receiveShadow=!0,n.add(Kt)}if(e){const St=.32*tt;e.addBuilding({minX:O-St,maxX:O+St,minZ:Q-St,maxZ:Q+St})}}return i.add(n),{hedgeCount:u.length,treeCount:d.length}}const Px="https://graph.mapillary.com/images";async function Ix(i,t){var o;const e="MLY|28507356652272733|53de1ab65ffa71f35c46d742e8bbba63",n=new fe;i.add(n);const s=[];try{const r=`${Px}?access_token=${encodeURIComponent(e)}&fields=id,thumb_1024_url,geometry,compass_angle&bbox=15.855,49.055,15.935,49.135&limit=500`,a=await fetch(r);if(!a.ok)return null;const c=await a.json(),l=(c==null?void 0:c.data)||[];for(const h of l){const u=(o=h==null?void 0:h.geometry)==null?void 0:o.coordinates;if(!u||!h.thumb_1024_url)continue;const{x:d,z:f}=He(u[0],u[1]),g=t.getHeight(d,f);s.push({id:h.id,x:d,y:g,z:f,url:h.thumb_1024_url,angle:h.compass_angle||0})}if(s.length>0){const h=new mc(.85,0),u=new X({color:379747,emissive:379747,emissiveIntensity:.45,roughness:.3}),d=new Pi(h,u,s.length),f=new Be;s.forEach((g,x)=>{f.position.set(g.x,g.y+2.4,g.z),f.rotation.set(0,g.angle*Math.PI/180,0),f.updateMatrix(),d.setMatrixAt(x,f.matrix)}),d.instanceMatrix.needsUpdate=!0,n.add(d)}}catch{}return{count:s.length,get visible(){return n.visible},setVisible(r){n.visible=r},findNearest(r,a,c=250){let l=null,h=1/0;for(const u of s){const d=Math.hypot(u.x-r,u.z-a);d<h&&d<=c&&(h=d,l={...u,dist:d})}return l}}}class Lx{constructor(t=25){this.cellSize=t,this.cells=new Map,this.colliders=[]}clear(){this.cells.clear(),this.colliders=[]}addBuilding(t){const e=this.colliders.length;this.colliders.push(t);const n=Math.floor(t.minX/this.cellSize),s=Math.floor(t.maxX/this.cellSize),o=Math.floor(t.minZ/this.cellSize),r=Math.floor(t.maxZ/this.cellSize);for(let a=n;a<=s;a++)for(let c=o;c<=r;c++){const l=`${a},${c}`;let h=this.cells.get(l);h||(h=[],this.cells.set(l,h)),h.push(e)}}queryCircle(t,e,n){const s=Math.floor((t-n)/this.cellSize),o=Math.floor((t+n)/this.cellSize),r=Math.floor((e-n)/this.cellSize),a=Math.floor((e+n)/this.cellSize),c=new Set,l=[];for(let h=s;h<=o;h++)for(let u=r;u<=a;u++){const d=this.cells.get(`${h},${u}`);if(d)for(const f of d)c.has(f)||(c.add(f),l.push(this.colliders[f]))}return l}getRoofHeightAt(t,e){let n=-1/0;const s=this.queryCircle(t,e,.5);for(const o of s)o.roofY===void 0||o.skipRoofBox||t<o.minX||t>o.maxX||e<o.minZ||e>o.maxZ||(o.points&&o.points.length>=3?$a(t,e,o.points)&&o.roofY>n&&(n=o.roofY):o.roofY>n&&(n=o.roofY));return n}resolveCircle(t,e,n,s=null){let o=t,r=e,a=!1,c=0,l=0;for(let h=0;h<3;h++){let u=!1;const d=this.queryCircle(o,r,n+1.5);for(const f of d)if(!(s!==null&&f.roofY!==void 0&&s>=f.roofY-.6)&&!(o+n<f.minX||o-n>f.maxX||r+n<f.minZ||r-n>f.maxZ))if(f.points&&f.points.length>=3){const g=Dx(o,r,n,f.points);g&&(o+=g.dx,r+=g.dz,a=!0,u=!0,c=g.nx,l=g.nz)}else{const g=Math.max(f.minX,Math.min(o,f.maxX)),x=Math.max(f.minZ,Math.min(r,f.maxZ)),p=o-g,m=r-x,w=p*p+m*m;if(w<n*n){const M=Math.sqrt(w)||1e-4,_=n-M,P=p/M,A=m/M;o+=P*_,r+=A*_,a=!0,u=!0,c=P,l=A}}if(!u)break}return{x:o,z:r,collided:a,normalX:c,normalZ:l}}}function $a(i,t,e){let n=!1;for(let s=0,o=e.length-1;s<e.length;o=s++){const r=e[s].x,a=e[s].z,c=e[o].x,l=e[o].z;a>t!=l>t&&i<(c-r)*(t-a)/(l-a+1e-9)+r&&(n=!n)}return n}function Dx(i,t,e,n){let s=1/0,o=i,r=t,a=0,c=0,l=1,h=0;for(let p=0;p<n.length;p++){const m=n[p],w=n[(p+1)%n.length],M=w.x-m.x,_=w.z-m.z,P=M*M+_*_;if(P<1e-8)continue;const A=Math.max(0,Math.min(1,((i-m.x)*M+(t-m.z)*_)/P)),C=m.x+A*M,R=m.z+A*_,y=i-C,v=t-R,b=y*y+v*v;b<s&&(s=b,o=C,r=R,a=m.x,c=m.z,l=w.x,h=w.z)}const u=$a(i,t,n);if(!u&&s>=e*e)return null;const d=Math.sqrt(s);let f,g;if(d>1e-5)f=(i-o)/d,g=(t-r)/d,u&&(f=-f,g=-g);else{const p=l-a,m=h-c,w=Math.hypot(p,m)||1;f=-m/w,g=p/w,$a(i+f*.05,t+g*.05,n)&&(f=-f,g=-g)}if(u){const p=e+d;return{dx:f*p,dz:g*p,nx:f,nz:g}}const x=e-d;return{dx:f*x,dz:g*x,nx:f,nz:g}}class zx{constructor(t,e,n){this.terrain=e,this.collisionWorld=n,this.position=new k(201.5,0,13),this.velocityY=0,this.onGround=!0,this.yaw=0,this.radius=.45,this.active=!0,this.flying=!1,this.indoorMode=!1,this.flyBoost=1,this.walkPhase=0,this.touchMoveX=0,this.touchMoveY=0,this.landmarkGroup=null,this.groundMeshes=null,this.cars=null,this.raycaster=new Gh,this.downDir=new k(0,-1,0),this.rayOrigin=new k,this.mesh=this.createCharacterMesh(),t.add(this.mesh),this.snapToTerrain()}setLandmarkGroup(t){this.landmarkGroup=t}setGroundMeshes(t){this.groundMeshes=t}getRoadSurfaceHeight(t,e,n){var o;if(!((o=this.groundMeshes)!=null&&o.length)||this.indoorMode)return-1/0;this.rayOrigin.set(t,n+1.4,e),this.raycaster.set(this.rayOrigin,this.downDir),this.raycaster.far=4;const s=this.raycaster.intersectObjects(this.groundMeshes,!1);return s.length>0?s[0].point.y:-1/0}setCars(t){this.cars=t}resolveCarCollisions(){if(!this.cars||this.indoorMode)return-1/0;let t=-1/0;for(let e=0;e<this.cars.length;e++){const n=this.cars[e],s=this.position.x-n.position.x,o=this.position.z-n.position.z;if(s*s+o*o>12)continue;const r=Math.cos(n.heading),a=Math.sin(n.heading),c=s*r-o*a,l=s*a+o*r,h=.88+this.radius,u=(n.modelType==="roomster"?2.12:1.78)+this.radius,d=n.position.y+(n.modelType==="roomster"?1.52:1.4);if(Math.abs(c)<h&&Math.abs(l)<u)if(this.position.y>=d-.35)d>t&&(t=d);else{const f=h-Math.abs(c),g=u-Math.abs(l);let x=0,p=0;f<g?x=c>=0?f:-f:p=l>=0?g:-g,this.position.x+=x*r+p*a,this.position.z+=-x*a+p*r}}return t}getCustomLandmarkHeight(t,e,n){if(!this.landmarkGroup||this.indoorMode)return-1/0;this.rayOrigin.set(t,n+1.4,e),this.raycaster.set(this.rayOrigin,this.downDir),this.raycaster.far=80;const s=this.raycaster.intersectObjects(this.landmarkGroup.children,!0);return s.length>0?s[0].point.y:-1/0}createCharacterMesh(){const t=new fe,e=new X({color:16040595,roughness:.62}),n=new X({color:3876378,roughness:.78}),s=new X({color:16317180,roughness:.25}),o=new X({color:1976635,roughness:.25}),r=new X({color:223649,roughness:.58}),a=new X({color:481669,roughness:.65}),c=new X({color:14742270,roughness:.68}),l=new X({color:1976635,roughness:.76}),h=new X({color:1120295,roughness:.55}),u=new X({color:14870768,roughness:.7}),d=[new pt(.01,0),new pt(.19,.02),new pt(.205,.14),new pt(.195,.28),new pt(.225,.46),new pt(.215,.6),new pt(.135,.66),new pt(.08,.68)],f=new di(d,20),g=new E(f,r);g.scale.set(1.08,1,.72),g.position.y=.82,t.add(g);const x=new E(new Wt(.2,.205,.06,20),a);x.scale.set(1.07,1,.73),x.position.y=.84,t.add(x);const p=new E(new ke(.185,16,12),l);p.scale.set(1.08,.78,.74),p.position.y=.79,t.add(p);const m=new E(new In(.105,.028,8,18),c);m.rotation.x=Math.PI/2,m.position.y=1.49,t.add(m);const w=new E(new Wt(.068,.082,.13,14),e);w.position.y=1.54,t.add(w);const M=new fe;M.position.y=1.72;const _=new E(new ke(.175,22,16),e);_.scale.set(.94,1.06,.98),M.add(_);for(const F of[-1,1]){const U=new E(new ke(.036,10,8),e);U.scale.set(.55,1,.75),U.position.set(F*.162,-.01,-.01),M.add(U)}const P=new E(new ke(.181,20,14,0,Math.PI*2,0,Math.PI*.48),n);P.scale.set(.97,1.02,1.01),P.rotation.x=-.28,P.position.set(0,.02,-.015),M.add(P);const A=new E(new ke(.168,16,12),n);A.scale.set(.94,.85,.72),A.position.set(0,-.02,-.065),M.add(A);for(const F of[-.058,.058]){const U=new E(new ke(.019,10,8),s);U.scale.set(1,1.08,.5),U.position.set(F,.01,.158),M.add(U);const J=new E(new ke(.012,8,8),o);J.scale.set(1,1,.6),J.position.set(F,.01,.164),M.add(J);const V=new E(new cn(.005,.032,4,6),n);V.rotation.z=Math.PI/2,V.position.set(F,.044,.158),M.add(V)}const C=new E(new ke(.016,8,8),e);C.scale.set(.85,1,1.1),C.position.set(0,-.018,.172),M.add(C);const R=new E(new In(.024,.0045,6,10,Math.PI*.75),n);R.rotation.z=Math.PI*1.125,R.position.set(0,-.052,.156),M.add(R),t.add(M);const y=[new pt(.005,0),new pt(.072,.02),new pt(.07,.14),new pt(.062,.28),new pt(.052,.42),new pt(.038,.44)],v=new di(y,14);v.rotateX(Math.PI);const b=F=>{const U=new fe;U.position.set(F*.235,1.4,0);const J=new E(new ke(.074,12,10),r);U.add(J);const V=new E(v,r);U.add(V);const xt=new E(new Wt(.053,.05,.04,12),a);xt.position.y=-.43,U.add(xt);const vt=new E(new ke(.052,12,10),e);return vt.scale.set(.85,1.15,.92),vt.position.y=-.48,U.add(vt),U};this.leftArm=b(-1),this.rightArm=b(1),t.add(this.leftArm),t.add(this.rightArm);const D=[new pt(.005,0),new pt(.095,.02),new pt(.092,.18),new pt(.08,.36),new pt(.072,.54),new pt(.064,.68),new pt(.045,.7)],L=new di(D,14);L.rotateX(Math.PI);const N=F=>{const U=new fe;U.position.set(F*.11,.79,0);const J=new E(new ke(.094,12,10),l);U.add(J);const V=new E(L,l);U.add(V);const xt=new E(new cn(.066,.11,6,12),h);xt.rotation.x=Math.PI/2,xt.scale.set(1,1,.78),xt.position.set(0,-.73,.045),U.add(xt);const vt=new E(new cn(.068,.112,6,12),u);return vt.rotation.x=Math.PI/2,vt.scale.set(1.03,1.03,.28),vt.position.set(0,-.768,.045),U.add(vt),U};return this.leftLeg=N(-1),this.rightLeg=N(1),t.add(this.leftLeg),t.add(this.rightLeg),t.traverse(F=>{F.isMesh&&(F.castShadow=!0,F.receiveShadow=!0)}),t}snapToTerrain(){this.position.y=this.terrain.getSurfaceHeight(this.position.x,this.position.z),this.mesh.position.copy(this.position)}setActive(t){this.active=t,this.mesh.visible=t,t||(this.flying=!1)}toggleFly(){return this.active?(this.flying=!this.flying,this.flyBoost=1,this.velocityY=0,this.flying&&this.onGround&&(this.position.y+=.6,this.onGround=!1),this.flying):!1}update(t,e,n){if(!this.active)return 0;let s=this.touchMoveY,o=this.touchMoveX;(e.has("KeyW")||e.has("ArrowUp"))&&(s+=1),(e.has("KeyS")||e.has("ArrowDown"))&&(s-=1),(e.has("KeyD")||e.has("ArrowRight"))&&(o+=1),(e.has("KeyA")||e.has("ArrowLeft"))&&(o-=1);const r=Math.abs(s)>.05||Math.abs(o)>.05,a=e.has("ShiftLeft")||e.has("ShiftRight");this.flying&&a?this.flyBoost=Math.min(8,this.flyBoost+t*2.8):this.flyBoost=Math.max(1,this.flyBoost-t*6);const c=this.flying?22*this.flyBoost:a?11.5:6.2;let l=0;if(r){const p=Math.sin(n),m=Math.cos(n);let w=-p*s+m*o,M=-m*s-p*o;const _=Math.hypot(w,M)||1;w/=_,M/=_;let P=this.position.x+w*c*t,A=this.position.z+M*c*t;if(this.indoorMode)this.position.x=P,this.position.z=A;else{if(this.landmarkGroup){const R=new k(w,0,M);for(const y of[.6,1.35]){this.rayOrigin.set(this.position.x,this.position.y+y,this.position.z),this.raycaster.set(this.rayOrigin,R),this.raycaster.far=this.radius+c*t+.15;const v=this.raycaster.intersectObjects(this.landmarkGroup.children,!0);if(v.length>0&&v[0].face){const b=v[0].face.normal.clone().transformDirection(v[0].object.matrixWorld);if(b.y=0,b.lengthSq()>1e-4){b.normalize();const D=(P-this.position.x)*b.x+(A-this.position.z)*b.z;D<0&&(P-=b.x*D,A-=b.z*D)}}}}const C=this.collisionWorld.resolveCircle(P,A,this.radius,this.position.y);this.position.x=C.x,this.position.z=C.z}this.yaw=Math.atan2(w,M),this.walkPhase+=t*(a?14:9),l=c}else if(this.walkPhase=0,!this.indoorMode){const p=this.collisionWorld.resolveCircle(this.position.x,this.position.z,this.radius,this.position.y);this.position.x=p.x,this.position.z=p.z}const h=this.resolveCarCollisions(),u=this.indoorMode?0:this.terrain.getSurfaceHeight(this.position.x,this.position.z),d=this.getRoadSurfaceHeight(this.position.x,this.position.z,this.position.y),f=this.getCustomLandmarkHeight(this.position.x,this.position.z,this.position.y),g=this.indoorMode?-1/0:this.collisionWorld.getRoofHeightAt(this.position.x,this.position.z),x=Math.max(u,d,g,f,h);if(this.flying){const p=14*Math.min(4.2,this.flyBoost);let m=0;e.has("Space")&&(m+=1),(e.has("KeyC")||e.has("ControlLeft"))&&(m-=1),this.position.y+=m*p*t,this.position.y<=x&&(this.position.y=x,this.flying=!1,this.onGround=!0),this.leftLeg.rotation.x=.15,this.rightLeg.rotation.x=-.15,this.leftArm.rotation.x=-.25,this.rightArm.rotation.x=-.25}else{e.has("Space")&&this.onGround&&(this.velocityY=7.2,this.onGround=!1),this.velocityY-=20*t,this.position.y+=this.velocityY*t,this.position.y<=x&&(this.position.y=x,this.velocityY=0,this.onGround=!0);const p=Math.sin(this.walkPhase)*.48;this.leftLeg.rotation.x=p,this.rightLeg.rotation.x=-p,this.leftArm.rotation.x=-p*.85,this.rightArm.rotation.x=p*.85}return this.mesh.position.copy(this.position),this.mesh.rotation.y=this.yaw,l}}class fr{constructor(t,e,n,s={}){this.scene=t,this.terrain=e,this.collisionWorld=n,this.modelType=s.model||"up",this.bodyColor=s.color??16317180,this.baseColor=new pe(this.bodyColor),this.position=new k(s.x??-28,0,s.z??-45),this.heading=s.heading??0,this.speed=0,this.trafficSpeed=0,this.steerAngle=0,this.touchSteer=0,this.touchThrottle=0,this.radius=1.55,this.occupied=!1,this.impactVx=0,this.impactVz=0,this.angularVel=0,this.stunTimer=0,this.health=100,this.damageLevel=0,this.smokeTimer=0,this.smokeParticles=[],this.wheels=[],this.bodyMesh=null,this.bodyMat=null,this.lightMat=null,this.tailMat=null,this.mesh=this.modelType==="roomster"?this.createRoomsterMesh(this.bodyColor):this.createCarMesh(this.bodyColor),t.add(this.mesh),this.snapToTerrain()}createRoomsterMesh(t=16317180){const e=new fe,n=new X({color:t,roughness:.25,metalness:.18}),s=new X({color:1451062,roughness:.08,metalness:.78}),o=new X({color:1120295,roughness:.65}),r=new X({color:14870768,roughness:.2,metalness:.85}),a=new X({color:13358561,roughness:.3,metalness:.75}),c=new X({color:988970,roughness:.85}),l=new X({color:16707722,emissive:16707722,emissiveIntensity:.85}),h=new X({color:16096779,emissive:14251782,emissiveIntensity:.4}),u=new X({color:15680580,emissive:12131356,emissiveIntensity:.65}),d=new X({color:16777215,roughness:.4}),f=new Gn;f.moveTo(-1.98,.28),f.quadraticCurveTo(-2.08,.42,-2.06,.66),f.quadraticCurveTo(-2.04,.84,-1.78,.9),f.lineTo(-1.12,1.02),f.quadraticCurveTo(-.88,1.38,-.52,1.5),f.lineTo(1.52,1.52),f.quadraticCurveTo(1.82,1.5,1.94,1.18),f.lineTo(2.04,.62),f.quadraticCurveTo(2.08,.36,1.95,.28),f.closePath();const g=1.44,x=new bs(f,{depth:g,bevelEnabled:!0,bevelThickness:.14,bevelSize:.1,bevelSegments:4,curveSegments:12});x.translate(0,0,-g/2),x.rotateY(-Math.PI/2);const p=new E(x,n);this.bodyMesh=p,this.bodyMat=n,this.lightMat=l,this.tailMat=u,e.add(p);const m=new E(new B(1.38,.56,.08),s);m.position.set(0,1.29,-.9),m.rotation.x=.66,e.add(m);for(const v of[-.85,.85]){const b=Math.sign(v),D=new E(new cn(.045,.1,4,8),n);D.rotation.z=Math.PI/2,D.position.set(b*.94,.98,-.68),e.add(D);const L=new E(new cn(.025,2.7,4,8),o);L.rotation.x=Math.PI/2,L.position.set(b*.88,.48,.05),e.add(L);const N=new E(new B(.05,.46,2.38),o);N.position.set(v,1.25,.52),e.add(N);const F=new E(new B(.06,.39,.86),s);F.position.set(v+b*.015,1.24,-.2),e.add(F);const U=new E(new B(.06,.42,1.32),s);U.position.set(v+b*.015,1.26,.98),e.add(U)}const w=new E(new B(1.28,.44,.08),s);w.position.set(0,1.3,2.02),w.rotation.x=-.18,e.add(w);const M=new E(new cn(.14,.48,4,10),r);M.rotation.z=Math.PI/2,M.position.set(0,.68,-2.18),e.add(M);const _=new E(new cn(.11,.44,4,10),o);_.rotation.z=Math.PI/2,_.position.set(0,.68,-2.2),e.add(_);const P=new E(new B(.5,.13,.05),d);P.position.set(0,.44,-2.19),e.add(P);for(const v of[-.54,.54]){const b=new E(new cn(.035,2,4,8),o);b.rotation.x=Math.PI/2,b.position.set(v,1.66,.48),e.add(b)}const A=new E(new Wt(.012,.02,.25,8),o);A.position.set(0,1.74,-.45),A.rotation.x=-.35,e.add(A);for(const v of[-.62,.62]){const b=Math.sign(v),D=new E(new B(.32,.18,.1),o);D.position.set(v,.7,-2.14),e.add(D);const L=new E(new B(.22,.13,.08),l);L.position.set(v-b*.03,.7,-2.17),e.add(L);const N=new E(new B(.08,.13,.08),h);N.position.set(v+b*.11,.7,-2.16),e.add(N);const F=new E(new cn(.08,.34,4,8),u);F.position.set(v*1.15,.88,2.09),e.add(F)}const C=new Wt(.34,.34,.22,20);C.rotateZ(Math.PI/2);const R=new Wt(.21,.21,.24,16);R.rotateZ(Math.PI/2);const y=new Wt(.07,.07,.26,12);y.rotateZ(Math.PI/2);for(const[v,b,D]of[[-.84,.34,-1.32],[.84,.34,-1.32],[-.84,.34,1.32],[.84,.34,1.32]]){const L=new fe;L.position.set(v,b,D),L.add(new E(C,c)),L.add(new E(R,a)),L.add(new E(y,o)),e.add(L),this.wheels.push(L)}return e.traverse(v=>{v.isMesh&&(v.castShadow=!0,v.receiveShadow=!0)}),e}createCarMesh(t=16317180){const e=new fe,n=new X({color:t,roughness:.26,metalness:.18}),s=new X({color:1451062,roughness:.08,metalness:.78}),o=new X({color:1120295,roughness:.7}),r=new X({color:13358561,roughness:.3,metalness:.75}),a=new X({color:988970,roughness:.85}),c=new X({color:16707722,emissive:16707722,emissiveIntensity:.85}),l=new X({color:16096779,emissive:14251782,emissiveIntensity:.4}),h=new X({color:15680580,emissive:12131356,emissiveIntensity:.65}),u=new Gn;u.moveTo(-1.66,.26),u.quadraticCurveTo(-1.76,.4,-1.73,.64),u.quadraticCurveTo(-1.68,.82,-1.42,.88),u.lineTo(-.98,.96),u.quadraticCurveTo(-.74,1.32,-.36,1.4),u.lineTo(1.24,1.4),u.quadraticCurveTo(1.48,1.38,1.56,1.02),u.lineTo(1.66,.56),u.quadraticCurveTo(1.7,.34,1.58,.26),u.closePath();const d=1.42,f=new bs(u,{depth:d,bevelEnabled:!0,bevelThickness:.14,bevelSize:.1,bevelSegments:4,curveSegments:12});f.translate(0,0,-d/2),f.rotateY(-Math.PI/2);const g=new E(f,n);this.bodyMesh=g,this.bodyMat=n,this.lightMat=c,this.tailMat=h,e.add(g);const x=new E(new B(1.34,.54,.08),s);x.position.set(0,1.22,-.78),x.rotation.x=.62,e.add(x);for(const R of[-.84,.84]){const y=Math.sign(R),v=new E(new cn(.04,.09,4,8),n);v.rotation.z=Math.PI/2,v.position.set(y*.93,.92,-.58),e.add(v);const b=new E(new B(.05,.42,1.66),o);b.position.set(R,1.18,.36),e.add(b);const D=new E(new B(.06,.36,.82),s);D.position.set(R+y*.015,1.18,-.05),e.add(D);const L=new E(new B(.06,.34,.64),s);L.position.set(R+y*.015,1.18,.82),e.add(L)}const p=new E(new B(1.28,.44,.08),s);p.position.set(0,1.16,1.65),p.rotation.x=-.22,e.add(p);for(const R of[-.66,.66]){const y=new E(new cn(.08,.24,4,8),h);y.position.set(R,.78,1.72),e.add(y)}const m=new E(new cn(.09,1.1,4,8),o);m.rotation.z=Math.PI/2,m.position.set(0,.38,-1.82),e.add(m);const w=new E(new Wt(.11,.11,.06,16),r);w.rotation.x=Math.PI/2,w.position.set(0,.7,-1.84),e.add(w);for(const R of[-.58,.58]){const y=Math.sign(R),v=new E(new B(.3,.17,.1),o);v.position.set(R,.68,-1.8),e.add(v);const b=new E(new B(.2,.12,.08),c);b.position.set(R-y*.03,.68,-1.83),e.add(b);const D=new E(new B(.08,.12,.08),l);D.position.set(R+y*.1,.68,-1.82),e.add(D)}const M=new E(new Wt(.012,.02,.26,8),o);M.position.set(0,1.52,1.05),M.rotation.x=.25,e.add(M);const _=new Wt(.32,.32,.22,20);_.rotateZ(Math.PI/2);const P=new Wt(.2,.2,.24,16);P.rotateZ(Math.PI/2);const A=new Wt(.065,.065,.26,12);A.rotateZ(Math.PI/2);const C=[[-.81,.32,-1.12],[.81,.32,-1.12],[-.81,.32,1.12],[.81,.32,1.12]];for(const[R,y,v]of C){const b=new fe;b.position.set(R,y,v),b.add(new E(_,a)),b.add(new E(P,r)),b.add(new E(A,o)),e.add(b),this.wheels.push(b)}return e.traverse(R=>{R.isMesh&&(R.castShadow=!0,R.receiveShadow=!0)}),e}snapToTerrain(){this.position.y=this.terrain.getSurfaceHeight(this.position.x,this.position.z)+.24,this.mesh.position.copy(this.position)}applyDamage(t){if(t<3.5)return;const e=Math.min(45,(t-3)*4.2);if(this.health=Math.max(0,this.health-e),this.damageLevel=1-this.health/100,this.mesh){const n=this.damageLevel;this.mesh.scale.set(1+n*.03,1-n*.04,1-n*.05)}if(this.bodyMat){const n=this.damageLevel,s=new pe(3359061);this.bodyMat.color.copy(this.baseColor).lerp(s,n*.45),this.bodyMat.roughness=.26+n*.55}this.health<65&&this.lightMat&&(this.lightMat.emissiveIntensity=.05,this.lightMat.color.setHex(4674921)),this.health<40&&this.tailMat&&(this.tailMat.emissiveIntensity=.05)}repair(){this.health=100,this.damageLevel=0,this.stunTimer=0,this.mesh&&this.mesh.scale.set(1,1,1),this.bodyMat&&(this.bodyMat.color.copy(this.baseColor),this.bodyMat.roughness=.26),this.lightMat&&(this.lightMat.emissiveIntensity=.65,this.lightMat.color.setHex(16707722)),this.tailMat&&(this.tailMat.emissiveIntensity=.45)}updateSmoke(t){for(let e=this.smokeParticles.length-1;e>=0;e--){const n=this.smokeParticles[e];n.life-=t,n.life<=0?(this.scene.remove(n.mesh),this.smokeParticles.splice(e,1)):(n.mesh.position.y+=t*2.4,n.mesh.position.x+=n.vx*t,n.mesh.position.z+=n.vz*t,n.mesh.scale.addScalar(t*1.1),n.mesh.material.opacity=Math.max(0,n.life/n.maxLife*.55))}if(!(this.health>=60)&&(this.smokeTimer-=t,this.smokeTimer<=0)){this.smokeTimer=this.health<25?.12:.25;const e=-Math.sin(this.heading),n=-Math.cos(this.heading),s=new Ps({color:this.health<25?1976635:6583435,transparent:!0,opacity:.55}),o=new E(new ke(.24,7,6),s);o.position.set(this.position.x+e*1.35+(Math.random()-.5)*.3,this.position.y+1.05,this.position.z+n*1.35+(Math.random()-.5)*.3),this.scene.add(o),this.smokeParticles.push({mesh:o,life:1.1,maxLife:1.1,vx:(Math.random()-.5)*.8,vz:(Math.random()-.5)*.8})}}update(t,e){this.updateSmoke(t),this.stunTimer>0&&(this.stunTimer=Math.max(0,this.stunTimer-t));const n=this.health<=0?.45:1-this.damageLevel*.25,s=(e.has("ShiftLeft")||e.has("ShiftRight")?32:24)*n,o=-10,r=18*n,a=28,c=4.2;if(this.occupied){e.has("KeyR")&&this.repair();const p=this.touchThrottle+(e.has("KeyW")||e.has("ArrowUp")?1:0)-(e.has("KeyS")||e.has("ArrowDown")?1:0);if(p>.1)this.speed+=r*Math.min(1,p)*t;else if(p<-.1)this.speed-=(this.speed>0?a:r*.7)*Math.min(1,-p)*t;else{const M=Math.sign(this.speed),_=Math.max(0,Math.abs(this.speed)-c*t);this.speed=M*_}if(e.has("Space")){const M=Math.sign(this.speed),_=Math.max(0,Math.abs(this.speed)-a*1.4*t);this.speed=M*_}this.speed=Math.max(o,Math.min(s,this.speed));const m=this.touchSteer+(e.has("KeyA")||e.has("ArrowLeft")?1:0)-(e.has("KeyD")||e.has("ArrowRight")?1:0),w=Math.max(-1,Math.min(1,m))*.55;if(this.steerAngle+=(w-this.steerAngle)*Math.min(1,t*10),Math.abs(this.speed)>.25){const M=this.speed/12*(1/(1+Math.abs(this.speed)*.03));this.heading+=this.steerAngle*M*t*3.2}}else{const p=Math.sign(this.speed),m=Math.max(0,Math.abs(this.speed)-c*2*t);this.speed=p*m}this.heading+=this.angularVel*t,this.angularVel*=Math.max(0,1-t*5.5);const l=-Math.sin(this.heading),h=-Math.cos(this.heading),u=this.position.x+(l*this.speed+this.impactVx)*t,d=this.position.z+(h*this.speed+this.impactVz)*t;this.impactVx*=Math.max(0,1-t*4.5),this.impactVz*=Math.max(0,1-t*4.5);const f=this.collisionWorld.resolveCircle(u,d,this.radius);if(this.position.x=f.x,this.position.z=f.z,f.collided){const p=Math.hypot(l*this.speed+this.impactVx,h*this.speed+this.impactVz);p>4&&this.applyDamage(p),this.speed=-this.speed*.25,this.impactVx*=-.25,this.impactVz*=-.25}const g=this.terrain.getSurfaceHeight(this.position.x,this.position.z)+.24,x=this.terrain.getSurfaceHeight(this.position.x+l*1.5,this.position.z+h*1.5)+.24;return this.position.y=g,(this.occupied||this.takenByPlayer||this.stunTimer>0||Math.abs(this.impactVx)>.2||Math.abs(this.impactVz)>.2||Math.abs(this.speed)>.1||this.trafficSpeed===0)&&(this.mesh.position.copy(this.position),this.mesh.rotation.order="YXZ",this.mesh.rotation.y=this.heading,this.mesh.rotation.x=Math.atan2(x-g,1.5)),this.wheels[0].rotation.y=this.steerAngle,this.wheels[1].rotation.y=this.steerAngle,Math.abs(this.speed)}}function Ux(i){for(let n=0;n<i.length;n++){const s=i[n];for(let o=n+1;o<i.length;o++){const r=i[o],a=r.position.x-s.position.x,c=r.position.z-s.position.z,l=a*a+c*c;if(l>=7.5625||l<1e-6)continue;const h=Math.sqrt(l),u=a/h,d=c/h,f=(2.75-h)*.5;s.position.x-=u*f,s.position.z-=d*f,r.position.x+=u*f,r.position.z+=d*f;const g=s.occupied?s.speed:s.trafficSpeed,x=r.occupied?r.speed:r.trafficSpeed,p=-Math.sin(s.heading)*g+s.impactVx,m=-Math.cos(s.heading)*g+s.impactVz,w=-Math.sin(r.heading)*x+r.impactVx,M=-Math.cos(r.heading)*x+r.impactVz,_=(p-w)*u+(m-M)*d;if(_>.4){const P=_*.72;s.impactVx-=u*P,s.impactVz-=d*P,r.impactVx+=u*P,r.impactVz+=d*P,s.speed*=.4,r.speed*=.4,s.angularVel+=(Math.random()-.5)*.6*Math.min(3,_*.25),r.angularVel+=(Math.random()-.5)*.9*Math.min(4,_*.35),s.occupied||(s.stunTimer=Math.max(s.stunTimer,2.5)),r.occupied||(r.stunTimer=Math.max(r.stunTimer,2.5)),s.applyDamage(_),r.applyDamage(_)}}}}const Xl=[14427686,2450411,15381256,1483594,13358561,4674921,16347926,16317180];class Nx{constructor(t,e,n,s,o=null,r=48){if(this.terrain=e,this.agents=[],!(!s||s.length===0))for(let a=0;a<r;a++){const c=s[Math.floor((a*7+3)%s.length)],l=a%2===0?"up":"roomster",h=Xl[a%Xl.length],u=new fr(t,e,n,{model:l,color:h});o&&o.push(u);const d=a%3===0?-1:1,f=d>0?0:c.length-1;this.agents.push({entity:u,path:c,segIdx:f,t:a*.17%1,dir:d,speed:8.5+a%5*1.4})}}update(t){for(const e of this.agents){if(e.entity.occupied||e.entity.takenByPlayer||e.entity.stunTimer>0)continue;const n=e.path,s=e.segIdx+e.dir;if(s<0||s>=n.length){e.dir*=-1,e.t=0;continue}const o=n[e.segIdx],r=n[s],a=r.x-o.x,c=r.z-o.z,l=Math.hypot(a,c)||1;if(e.t+=e.speed*t/l,e.t>=1){e.segIdx=s,e.t-=1;continue}const h=a/l,u=c/l,d=-u*1.5,f=h*1.5,g=o.x+a*e.t+d,x=o.z+c*e.t+f,p=this.terrain.getSurfaceHeight(g,x)+.24,m=this.terrain.getSurfaceHeight(g+h*1.5,x+u*1.5)+.24,w=Math.atan2(-h,-u);e.entity.position.set(g,p,x),e.entity.heading=w,e.entity.trafficSpeed=e.speed,e.entity.mesh.position.set(g,p,x),e.entity.mesh.rotation.order="YXZ",e.entity.mesh.rotation.y=w,e.entity.mesh.rotation.x=Math.atan2(m-p,1.5);for(const M of e.entity.wheels)M.rotation.x-=e.speed*t*3.1}}}const Ox=document.getElementById("app"),Yl=document.getElementById("status-text"),li=document.getElementById("mode-badge"),Fx=document.getElementById("speed-text"),Bx=document.getElementById("coords-text"),Ui=document.getElementById("mapillary-panel"),ta=document.getElementById("mapillary-img"),Hx=document.getElementById("mapillary-meta"),ea=document.getElementById("mapillary-close"),Pn=document.getElementById("interior-btn"),Ge=new Rh;Ge.background=new pe(8900331);Ge.fog=new cr(10212335,75e-5);const Ks=new fn(60,window.innerWidth/window.innerHeight,.25,3500),gn=new tg({antialias:!0});gn.setSize(window.innerWidth,window.innerHeight);gn.setPixelRatio(Math.min(window.devicePixelRatio,2));gn.shadowMap.enabled=!0;gn.shadowMap.type=jl;Ox.appendChild(gn.domElement);const kx=new Bh(14742270,4153874,.85);Ge.add(kx);const xn=new kh(16776171,1.35);xn.position.set(180,260,140);xn.castShadow=!0;xn.shadow.mapSize.set(2048,2048);xn.shadow.camera.near=20;xn.shadow.camera.far=900;const pr=260;xn.shadow.camera.left=-pr;xn.shadow.camera.right=pr;xn.shadow.camera.top=pr;xn.shadow.camera.bottom=-pr;Ge.add(xn);Ge.add(xn.target);const Ke=new Gg,Nn=new Lx(25),ee=new zx(Ge,Ke,Nn),$o=new fr(Ge,Ke,Nn,{model:"up",x:205.8,z:13,heading:Math.PI/2}),ql=He(15.89738,49.09417),Gx=new fr(Ge,Ke,Nn,{model:"roomster",x:ql.x,z:ql.z,heading:Math.PI/2}),vi=[$o,Gx];ee.setCars(vi);const Zl=[14427686,2450411,4674921,13358561,1483594,15381256,16317180,16347926],Vx=[{x:197.2,z:-9,h:-Math.PI/2},{x:197.2,z:-3.5,h:-Math.PI/2},{x:197.2,z:2,h:-Math.PI/2},{x:197.2,z:7.5,h:-Math.PI/2},{x:197.2,z:13,h:-Math.PI/2},{x:197.2,z:18.5,h:-Math.PI/2},{x:197.2,z:24,h:-Math.PI/2},{x:205.8,z:-9,h:Math.PI/2},{x:205.8,z:-3.5,h:Math.PI/2},{x:205.8,z:2,h:Math.PI/2},{x:205.8,z:7.5,h:Math.PI/2},{x:205.8,z:18.5,h:Math.PI/2},{x:205.8,z:24,h:Math.PI/2}];Vx.forEach((i,t)=>{const e=t%3===1,n=Zl[t%Zl.length],s=new fr(Ge,Ke,Nn,{model:e?"roomster":"up",color:n,x:i.x,z:i.z,heading:i.h+(t%2===0?.03:-.02)});vi.push(s)});let ye=null;const Mi=new Set;let mi=.2,gi=.35,Bn=11;const Ts=He(Hi.kostel.lon,Hi.kostel.lat),ir=hx();let ln=!1,ja=null,qh=.2,Zh=11;function vc(){ln||ye||(ja=ee.position.clone(),qh=mi,Zh=Bn,ln=!0,ee.indoorMode=!0,ee.flying=!1,ee.velocityY=0,ee.onGround=!0,Ge.remove(ee.mesh),ir.scene.add(ee.mesh),ee.position.copy(ir.spawnPos),ee.mesh.position.copy(ee.position),mi=-Math.PI/2,gi=.22,Bn=7.5)}function Mc(){ln&&(ln=!1,ee.indoorMode=!1,ir.scene.remove(ee.mesh),Ge.add(ee.mesh),ja&&ee.position.copy(ja),ee.snapToTerrain(),mi=qh,Bn=Zh)}Pn==null||Pn.addEventListener("click",()=>{ln?Mc():vc()});let $n=null,Qa=null,$s=null,js=!1,na=0;ea==null||ea.addEventListener("click",()=>{js=!1,Ui==null||Ui.classList.add("hidden")});window.addEventListener("keydown",i=>{if(i.code==="Space"&&!i.repeat&&ee.active){const t=performance.now();if(t-na<320){const e=ee.toggleFly();li.textContent=e?"Létání":"Chůze",na=0}else na=t}Mi.add(i.code),i.code==="KeyE"&&(ln?Mc():!Jh()&&!ye&&Math.hypot(ee.position.x-Ts.x,ee.position.z-Ts.z)<26&&vc()),i.code==="KeyT"&&(Ke.enabled=!Ke.enabled,Ke.updateGeometry(),ee.snapToTerrain(),vi.forEach(t=>t.snapToTerrain())),i.code==="KeyO"&&($n!=null&&$n.toggleOrtofotoRoofs)&&$n.toggleOrtofotoRoofs(),i.code==="KeyM"&&(js=!js,js||Ui==null||Ui.classList.add("hidden"))});window.addEventListener("keyup",i=>Mi.delete(i.code));gn.domElement.addEventListener("click",()=>{var i,t;(t=(i=gn.domElement).requestPointerLock)==null||t.call(i)});window.addEventListener("mousemove",i=>{document.pointerLockElement===gn.domElement&&(mi-=i.movementX*.0028,gi=Math.max(.08,Math.min(1.35,gi+i.movementY*.0025)))});window.addEventListener("wheel",i=>{Bn=Math.max(4,Math.min(45,Bn+i.deltaY*.01))},{passive:!0});window.addEventListener("resize",()=>{Ks.aspect=window.innerWidth/window.innerHeight,Ks.updateProjectionMatrix(),gn.setSize(window.innerWidth,window.innerHeight)});function Jh(){if(ye)return ye.occupied=!1,ee.position.set(ye.position.x+2.4,ye.position.y,ye.position.z),ee.setActive(!0),ye=null,li.textContent=ee.flying?"Létání":"Chůze",li.classList.remove("driving"),!0;{let i=null,t=5.5;for(const e of vi){const n=ee.position.distanceTo(e.position);n<t&&(t=n,i=e)}if(i)return i.occupied=!0,i.takenByPlayer=!0,ye=i,ee.setActive(!1),li.textContent=i.modelType==="roomster"?"Roomster":"VW up!",li.classList.add("driving"),!0}return!1}const us=document.getElementById("teleport-toggle"),xs=document.getElementById("teleport-panel");us==null||us.addEventListener("click",()=>{const i=xs==null?void 0:xs.classList.toggle("is-open");us.textContent=i?"Přesun ▴":"Přesun ▾"});document.querySelectorAll(".teleport-buttons button").forEach(i=>{i.addEventListener("click",()=>{xs==null||xs.classList.remove("is-open"),us&&(us.textContent="Přesun ▾");const t=i.dataset.target;if(t==="auto"){if(ye)return;ee.position.set($o.position.x+2.5,$o.position.y,$o.position.z+2.5),ee.snapToTerrain();return}const e=Hi[t];if(!e)return;const{x:n,z:s}=He(e.lon,e.lat);ye?(ye.position.set(n,0,s+18),ye.speed=0,ye.snapToTerrain()):(ee.position.set(n,0,s+18),ee.snapToTerrain())})});const hn=document.getElementById("touch-joystick"),sr=document.getElementById("touch-knob"),pn=document.getElementById("btn-touch-fly"),Vo=document.getElementById("btn-touch-sprint"),wn=document.getElementById("btn-touch-down"),Ws=document.getElementById("btn-touch-action"),Qs=document.getElementById("btn-touch-repair"),qs=document.getElementById("btn-touch-jump");let ro=null;const Kh=(i,t)=>{if(!hn||!sr)return;const e=hn.getBoundingClientRect(),n=e.left+e.width*.5,s=e.top+e.height*.5,o=e.width*.38;let r=i-n,a=t-s;const c=Math.hypot(r,a);c>o&&(r=r/c*o,a=a/c*o),sr.style.transform=`translate(${r}px, ${a}px)`;const l=r/o,h=-a/o;ee.touchMoveX=l,ee.touchMoveY=h,ye&&(ye.touchSteer=-l,ye.touchThrottle=h)},$h=()=>{ro=null,sr&&(sr.style.transform="translate(0px, 0px)"),ee.touchMoveX=0,ee.touchMoveY=0,ye&&(ye.touchSteer=0,ye.touchThrottle=0)};hn==null||hn.addEventListener("touchstart",i=>{if(i.preventDefault(),ro===null&&i.changedTouches.length>0){const t=i.changedTouches[0];ro=t.identifier,Kh(t.clientX,t.clientY)}},{passive:!1});hn==null||hn.addEventListener("touchmove",i=>{i.preventDefault();for(const t of i.changedTouches)if(t.identifier===ro){Kh(t.clientX,t.clientY);break}},{passive:!1});hn==null||hn.addEventListener("touchend",i=>{for(const t of i.changedTouches)t.identifier===ro&&$h()});hn==null||hn.addEventListener("touchcancel",$h);let _s=null,tc=0,ec=0,to=0;gn.domElement.addEventListener("touchstart",i=>{if(i.touches.length===1&&_s===null){const t=i.touches[0];_s=t.identifier,tc=t.clientX,ec=t.clientY}else i.touches.length===2&&(_s=null,to=Math.hypot(i.touches[0].clientX-i.touches[1].clientX,i.touches[0].clientY-i.touches[1].clientY))},{passive:!0});gn.domElement.addEventListener("touchmove",i=>{if(i.touches.length===1&&_s!==null){const t=i.touches[0];t.identifier===_s&&(mi-=(t.clientX-tc)*.0055,gi=Math.max(.08,Math.min(1.35,gi+(t.clientY-ec)*.0045)),tc=t.clientX,ec=t.clientY)}else if(i.touches.length===2){const t=Math.hypot(i.touches[0].clientX-i.touches[1].clientX,i.touches[0].clientY-i.touches[1].clientY);to>0&&(Bn=Math.max(4,Math.min(45,Bn-(t-to)*.08))),to=t}},{passive:!0});gn.domElement.addEventListener("touchend",i=>{i.touches.length===0&&(_s=null,to=0)});const jh=(i,t)=>{if(!i)return;i.addEventListener("pointerdown",n=>{n.preventDefault(),Mi.add(t),i.classList.add("is-active")});const e=()=>{Mi.delete(t),i.classList.remove("is-active")};i.addEventListener("pointerup",e),i.addEventListener("pointercancel",e),i.addEventListener("pointerleave",e)};jh(qs,"Space");jh(wn,"KeyC");let Wo=!1;Vo==null||Vo.addEventListener("click",()=>{Wo=!Wo,Wo?Mi.add("ShiftLeft"):Mi.delete("ShiftLeft"),Vo.classList.toggle("is-active",Wo)});pn==null||pn.addEventListener("click",()=>{if(!ee.active)return;const i=ee.toggleFly();li.textContent=i?"Létání":"Chůze",pn.classList.toggle("is-active",i),wn==null||wn.classList.toggle("hidden",!i)});Ws==null||Ws.addEventListener("click",()=>{ln?Mc():!Jh()&&!ye&&Math.hypot(ee.position.x-Ts.x,ee.position.z-Ts.z)<26&&vc(),ye?(Ws.textContent="Vystoupit",pn==null||pn.classList.add("hidden"),wn==null||wn.classList.add("hidden"),qs&&(qs.textContent="Brzda")):(Ws.textContent="Auto [E]",pn==null||pn.classList.remove("hidden"),wn==null||wn.classList.toggle("hidden",!ee.flying),qs&&(qs.textContent="Skok"))});Qs==null||Qs.addEventListener("click",()=>{ye==null||ye.repair()});async function Wx(){const i=await Ke.loadOptionalDem("/terrain.json"),t=Ke.createMesh(12e3,480);Ge.add(t);try{const e=await gx(Ge,Ke,Nn);$n=e,ee.setLandmarkGroup(e.landmarkGroup),ee.setGroundMeshes(e.roadMeshes),Qa=new Nx(Ge,Ke,Nn,e.roadPaths,vi,48),Rx(Ge,Ke,Nn),lx(Ge,Ke,Nn),ux(Ge,Ke,Nn);const n=cx(Ge,Ke);Ge.add(Ka("Hora Ebott",n.pos.x,n.baseY+n.peakH+5,n.pos.z)),$s=await Ix(Ge,Ke);const s=i?"ČÚZK DEM":"údolí Rokytné",o=$s?`, ${$s.count} Mapillary snímků`:"";Yl.textContent=`Načteno (${e.sourceName}): ${e.buildingCount} budov, ${e.roadCount} cest, ${e.landmarkCount} dominant (${s}${o})`}catch(e){Yl.textContent=`Chyba načtení mapy: ${e.message}`}ee.snapToTerrain(),vi.forEach(e=>e.snapToTerrain())}Wx();const Xx=new Hg,ia=new Gh,Jl=new k,Kl=new k;function Qh(){requestAnimationFrame(Qh);const i=Math.min(.05,Xx.getDelta()),t=ee.update(i,Mi,mi);ln&&(ee.flying=!1,ee.position.y=0,ee.position.x=Math.max(-13.5,Math.min(20,ee.position.x)),ee.position.z=Math.max(-11.5,Math.min(11.5,ee.position.z)),ee.mesh.position.copy(ee.position),Bn=Math.min(Bn,13.5)),Qa&&!ln&&Qa.update(i),ln||Ux(vi);let e=0;for(const g of vi){const x=g.update(i,Mi);g===ye&&(e=x)}const n=ye?ye.position:ee.position,s=ye?e:t,o=n.y+(ye?1.6:1.7),r=Math.sin(mi)*Math.cos(gi),a=Math.sin(gi),c=Math.cos(mi)*Math.cos(gi);let l=Bn;if(!ln){if($n!=null&&$n.landmarkGroup){Kl.set(r,a,c);for(const g of[0,-.35]){Jl.set(n.x,o+g,n.z),ia.set(Jl,Kl),ia.far=l;const x=ia.intersectObjects($n.landmarkGroup.children,!0);x.length>0&&(l=Math.min(l,Math.max(.25,x[0].distance-.38)))}}for(let g=.25;g<=l;g+=.25){const x=n.x+r*g,p=o+a*g,m=n.z+c*g;if(Nn.resolveCircle(x,m,.42,p).collided){l=Math.min(l,Math.max(.25,g-.35));break}}}!ye&&(ee!=null&&ee.mesh)&&(ee.mesh.visible=l>=.55);const h=n.x+r*l;let u=o+a*l;const d=n.z+c*l;if(!ln){const g=Ke.getSurfaceHeight(h,d)+.45;u<g&&(u=g)}if(Ks.position.set(h,u,d),Ks.lookAt(n.x,o,n.z),xn.position.set(n.x+140,n.y+220,n.z+110),xn.target.position.copy(n),ln)li.textContent="Kostel sv. Markéty",Pn==null||Pn.classList.remove("hidden"),Pn&&(Pn.textContent="Odejít z kostela [E]");else{ye||(li.textContent=ee.flying?"Létání":"Chůze");const g=!ye&&Math.hypot(ee.position.x-Ts.x,ee.position.z-Ts.z)<26;Pn&&(Pn.classList.toggle("hidden",!g),g&&(Pn.textContent="Vstoupit do kostela [E]"))}Fx.textContent=`${Math.round(s*3.6)} km/h`,Qs&&Qs.classList.toggle("hidden",!(ye&&ye.health<99)),wn&&!ye&&(wn.classList.toggle("hidden",!ee.flying),pn==null||pn.classList.toggle("is-active",ee.flying));const f=Xh(n.x,n.z);if(Bx.textContent=`${f.lat.toFixed(5)}° N, ${f.lon.toFixed(5)}° E`,js&&$s){const g=$s.findNearest(n.x,n.z,1500);g&&(Ui.classList.remove("hidden"),ta.dataset.spotId!==String(g.id)&&(ta.dataset.spotId=String(g.id),ta.src=g.url),Hx.textContent=`Vzdálenost: ${Math.round(g.dist)} m | Azimut: ${Math.round(g.angle)}°`)}gn.render(ln?ir.scene:Ge,Ks)}Qh();
