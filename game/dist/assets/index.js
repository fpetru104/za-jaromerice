(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const yc="170",zd=0,$c=1,Dd=2,Eh=1,Th=2,oi=3,Li=0,Qe=1,Se=2,Ei=0,Cs=1,Kc=2,jc=3,Jc=4,Ud=5,Yi=100,Nd=101,Od=102,Fd=103,Bd=104,kd=200,Hd=201,Gd=202,Vd=203,Sa=204,ba=205,Wd=206,Xd=207,Yd=208,Zd=209,qd=210,$d=211,Kd=212,jd=213,Jd=214,Ea=0,Ta=1,Aa=2,Ds=3,Ca=4,Ra=5,Pa=6,Ia=7,Ah=0,Qd=1,tu=2,Ti=0,eu=1,nu=2,iu=3,Ch=4,su=5,ou=6,ru=7,Rh=300,Us=301,Ns=302,La=303,za=304,yr=306,Ke=1e3,yi=1001,Da=1002,Tn=1003,au=1004,Po=1005,Yn=1006,Lr=1007,qi=1008,di=1009,Ph=1010,Ih=1011,po=1012,Sc=1013,ji=1014,Zn=1015,bo=1016,bc=1017,Ec=1018,Os=1020,Lh=35902,zh=1021,Dh=1022,Hn=1023,Uh=1024,Nh=1025,Rs=1026,Fs=1027,Tc=1028,Ac=1029,Oh=1030,Cc=1031,Rc=1033,hr=33776,dr=33777,ur=33778,fr=33779,Ua=35840,Na=35841,Oa=35842,Fa=35843,Ba=36196,ka=37492,Ha=37496,Ga=37808,Va=37809,Wa=37810,Xa=37811,Ya=37812,Za=37813,qa=37814,$a=37815,Ka=37816,ja=37817,Ja=37818,Qa=37819,tc=37820,ec=37821,pr=36492,nc=36494,ic=36495,Fh=36283,sc=36284,oc=36285,rc=36286,cu=3200,lu=3201,Bh=0,hu=1,wi="",ve="srgb",Gs="srgb-linear",Sr="linear",Le="srgb",is=7680,Qc=519,du=512,uu=513,fu=514,kh=515,pu=516,mu=517,gu=518,xu=519,ac=35044,tl="300 es",ci=2e3,gr=2001;class Vs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zr=Math.PI/180,cc=180/Math.PI;function li(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function ln(i,t,e){return Math.max(t,Math.min(e,i))}function _u(i,t){return(i%t+t)%t}function Dr(i,t,e){return(1-e)*i+e*t}function Xn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ze(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class pt{constructor(t=0,e=0){pt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ln(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class fe{constructor(t,e,n,s,o,r,a,c,l){fe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l)}set(t,e,n,s,o,r,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=o,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],p=n[2],u=n[5],g=n[8],x=s[0],m=s[3],f=s[6],v=s[1],M=s[4],_=s[7],T=s[2],b=s[5],C=s[8];return o[0]=r*x+a*v+c*T,o[3]=r*m+a*M+c*b,o[6]=r*f+a*_+c*C,o[1]=l*x+h*v+d*T,o[4]=l*m+h*M+d*b,o[7]=l*f+h*_+d*C,o[2]=p*x+u*v+g*T,o[5]=p*m+u*M+g*b,o[8]=p*f+u*_+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*a*l-n*o*h+n*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*r-a*l,p=a*c-h*o,u=l*o-r*c,g=e*d+n*p+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=d*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*r)*x,t[3]=p*x,t[4]=(h*e-s*c)*x,t[5]=(s*o-a*e)*x,t[6]=u*x,t[7]=(n*c-l*e)*x,t[8]=(r*e-n*o)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ur.makeScale(t,e)),this}rotate(t){return this.premultiply(Ur.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ur.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ur=new fe;function Hh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function mo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vu(){const i=mo("canvas");return i.style.display="block",i}const el={};function oo(i){i in el||(el[i]=!0,console.warn(i))}function Mu(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function wu(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function yu(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ee={enabled:!0,workingColorSpace:Gs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Le&&(i.r=hi(i.r),i.g=hi(i.g),i.b=hi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Le&&(i.r=Ps(i.r),i.g=Ps(i.g),i.b=Ps(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===wi?Sr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const nl=[.64,.33,.3,.6,.15,.06],il=[.2126,.7152,.0722],sl=[.3127,.329],ol=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rl=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ee.define({[Gs]:{primaries:nl,whitePoint:sl,transfer:Sr,toXYZ:ol,fromXYZ:rl,luminanceCoefficients:il,workingColorSpaceConfig:{unpackColorSpace:ve},outputColorSpaceConfig:{drawingBufferColorSpace:ve}},[ve]:{primaries:nl,whitePoint:sl,transfer:Le,toXYZ:ol,fromXYZ:rl,luminanceCoefficients:il,outputColorSpaceConfig:{drawingBufferColorSpace:ve}}});let ss;class Su{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ss===void 0&&(ss=mo("canvas")),ss.width=t.width,ss.height=t.height;const n=ss.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ss}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=mo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=hi(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(hi(e[n]/255)*255):e[n]=hi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let bu=0;class Gh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=li(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Nr(s[r].image)):o.push(Nr(s[r]))}else o=Nr(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function Nr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Su.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Eu=0;class hn extends Vs{constructor(t=hn.DEFAULT_IMAGE,e=hn.DEFAULT_MAPPING,n=yi,s=yi,o=Yn,r=qi,a=Hn,c=di,l=hn.DEFAULT_ANISOTROPY,h=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=li(),this.name="",this.source=new Gh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ke:t.x=t.x-Math.floor(t.x);break;case yi:t.x=t.x<0?0:1;break;case Da:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ke:t.y=t.y-Math.floor(t.y);break;case yi:t.y=t.y<0?0:1;break;case Da:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Rh;hn.DEFAULT_ANISOTROPY=1;class Ue{constructor(t=0,e=0,n=0,s=1){Ue.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const c=t.elements,l=c[0],h=c[4],d=c[8],p=c[1],u=c[5],g=c[9],x=c[2],m=c[6],f=c[10];if(Math.abs(h-p)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+u+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,_=(u+1)/2,T=(f+1)/2,b=(h+p)/4,C=(d+x)/4,R=(g+m)/4;return M>_&&M>T?M<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(M),s=b/n,o=C/n):_>T?_<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(_),n=b/s,o=R/s):T<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(T),n=C/o,s=R/o),this.set(n,s,o,e),this}let v=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(p-h)*(p-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(d-x)/v,this.z=(p-h)/v,this.w=Math.acos((l+u+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Tu extends Vs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new hn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Gh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ji extends Tu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Vh extends hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Au extends hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Eo{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3];const p=o[r+0],u=o[r+1],g=o[r+2],x=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=p,t[e+1]=u,t[e+2]=g,t[e+3]=x;return}if(d!==x||c!==p||l!==u||h!==g){let m=1-a;const f=c*p+l*u+h*g+d*x,v=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){const T=Math.sqrt(M),b=Math.atan2(T,f*v);m=Math.sin(m*b)/T,a=Math.sin(a*b)/T}const _=a*v;if(c=c*m+p*_,l=l*m+u*_,h=h*m+g*_,d=d*m+x*_,m===1-a){const T=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=T,l*=T,h*=T,d*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=o[r],p=o[r+1],u=o[r+2],g=o[r+3];return t[e]=a*g+h*d+c*u-l*p,t[e+1]=c*g+h*p+l*d-a*u,t[e+2]=l*g+h*u+a*p-c*d,t[e+3]=h*g-a*d-c*p-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),d=a(o/2),p=c(n/2),u=c(s/2),g=c(o/2);switch(r){case"XYZ":this._x=p*h*d+l*u*g,this._y=l*u*d-p*h*g,this._z=l*h*g+p*u*d,this._w=l*h*d-p*u*g;break;case"YXZ":this._x=p*h*d+l*u*g,this._y=l*u*d-p*h*g,this._z=l*h*g-p*u*d,this._w=l*h*d+p*u*g;break;case"ZXY":this._x=p*h*d-l*u*g,this._y=l*u*d+p*h*g,this._z=l*h*g+p*u*d,this._w=l*h*d-p*u*g;break;case"ZYX":this._x=p*h*d-l*u*g,this._y=l*u*d+p*h*g,this._z=l*h*g-p*u*d,this._w=l*h*d+p*u*g;break;case"YZX":this._x=p*h*d+l*u*g,this._y=l*u*d+p*h*g,this._z=l*h*g-p*u*d,this._w=l*h*d-p*u*g;break;case"XZY":this._x=p*h*d-l*u*g,this._y=l*u*d-p*h*g,this._z=l*h*g+p*u*d,this._w=l*h*d+p*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],p=n+a+d;if(p>0){const u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-c)*u,this._y=(o-l)*u,this._z=(r-s)*u}else if(n>a&&n>d){const u=2*Math.sqrt(1+n-a-d);this._w=(h-c)/u,this._x=.25*u,this._y=(s+r)/u,this._z=(o+l)/u}else if(a>d){const u=2*Math.sqrt(1+a-n-d);this._w=(o-l)/u,this._x=(s+r)/u,this._y=.25*u,this._z=(c+h)/u}else{const u=2*Math.sqrt(1+d-n-a);this._w=(r-s)/u,this._x=(o+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ln(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+r*a+s*l-o*c,this._y=s*h+r*c+o*a-n*l,this._z=o*h+r*l+n*c-s*a,this._w=r*h-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const u=1-e;return this._w=u*r+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,p=Math.sin(e*h)/l;return this._w=r*d+this._w*p,this._x=n*d+this._x*p,this._y=s*d+this._y*p,this._z=o*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Y{constructor(t=0,e=0,n=0){Y.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(al.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(al.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*n),h=2*(a*e-o*s),d=2*(o*n-r*e);return this.x=e+c*l+r*d-a*h,this.y=n+c*h+a*l-o*d,this.z=s+c*d+o*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Or.copy(this).projectOnVector(t),this.sub(Or)}reflect(t){return this.sub(Or.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ln(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Or=new Y,al=new Eo;class es{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,On):On.fromBufferAttribute(o,r),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Io.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Io.copy(n.boundingBox)),Io.applyMatrix4(t.matrixWorld),this.union(Io)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qs),Lo.subVectors(this.max,qs),os.subVectors(t.a,qs),rs.subVectors(t.b,qs),as.subVectors(t.c,qs),mi.subVectors(rs,os),gi.subVectors(as,rs),Fi.subVectors(os,as);let e=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-Fi.z,Fi.y,mi.z,0,-mi.x,gi.z,0,-gi.x,Fi.z,0,-Fi.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-Fi.y,Fi.x,0];return!Fr(e,os,rs,as,Lo)||(e=[1,0,0,0,1,0,0,0,1],!Fr(e,os,rs,as,Lo))?!1:(zo.crossVectors(mi,gi),e=[zo.x,zo.y,zo.z],Fr(e,os,rs,as,Lo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ti=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],On=new Y,Io=new es,os=new Y,rs=new Y,as=new Y,mi=new Y,gi=new Y,Fi=new Y,qs=new Y,Lo=new Y,zo=new Y,Bi=new Y;function Fr(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){Bi.fromArray(i,o);const a=s.x*Math.abs(Bi.x)+s.y*Math.abs(Bi.y)+s.z*Math.abs(Bi.z),c=t.dot(Bi),l=e.dot(Bi),h=n.dot(Bi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Cu=new es,$s=new Y,Br=new Y;class To{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Cu.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$s.subVectors(t,this.center);const e=$s.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector($s,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Br.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($s.copy(t.center).add(Br)),this.expandByPoint($s.copy(t.center).sub(Br))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ei=new Y,kr=new Y,Do=new Y,xi=new Y,Hr=new Y,Uo=new Y,Gr=new Y;class Wh{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ei.copy(this.origin).addScaledVector(this.direction,e),ei.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){kr.copy(t).add(e).multiplyScalar(.5),Do.copy(e).sub(t).normalize(),xi.copy(this.origin).sub(kr);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Do),a=xi.dot(this.direction),c=-xi.dot(Do),l=xi.lengthSq(),h=Math.abs(1-r*r);let d,p,u,g;if(h>0)if(d=r*c-a,p=r*a-c,g=o*h,d>=0)if(p>=-g)if(p<=g){const x=1/h;d*=x,p*=x,u=d*(d+r*p+2*a)+p*(r*d+p+2*c)+l}else p=o,d=Math.max(0,-(r*p+a)),u=-d*d+p*(p+2*c)+l;else p=-o,d=Math.max(0,-(r*p+a)),u=-d*d+p*(p+2*c)+l;else p<=-g?(d=Math.max(0,-(-r*o+a)),p=d>0?-o:Math.min(Math.max(-o,-c),o),u=-d*d+p*(p+2*c)+l):p<=g?(d=0,p=Math.min(Math.max(-o,-c),o),u=p*(p+2*c)+l):(d=Math.max(0,-(r*o+a)),p=d>0?o:Math.min(Math.max(-o,-c),o),u=-d*d+p*(p+2*c)+l);else p=r>0?-o:o,d=Math.max(0,-(r*p+a)),u=-d*d+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(kr).addScaledVector(Do,p),u}intersectSphere(t,e){ei.subVectors(t.center,this.origin);const n=ei.dot(this.direction),s=ei.dot(ei)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),h>=0?(o=(t.min.y-p.y)*h,r=(t.max.y-p.y)*h):(o=(t.max.y-p.y)*h,r=(t.min.y-p.y)*h),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),d>=0?(a=(t.min.z-p.z)*d,c=(t.max.z-p.z)*d):(a=(t.max.z-p.z)*d,c=(t.min.z-p.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ei)!==null}intersectTriangle(t,e,n,s,o){Hr.subVectors(e,t),Uo.subVectors(n,t),Gr.crossVectors(Hr,Uo);let r=this.direction.dot(Gr),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;xi.subVectors(this.origin,t);const c=a*this.direction.dot(Uo.crossVectors(xi,Uo));if(c<0)return null;const l=a*this.direction.dot(Hr.cross(xi));if(l<0||c+l>r)return null;const h=-a*xi.dot(Gr);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Pe{constructor(t,e,n,s,o,r,a,c,l,h,d,p,u,g,x,m){Pe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l,h,d,p,u,g,x,m)}set(t,e,n,s,o,r,a,c,l,h,d,p,u,g,x,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=o,f[5]=r,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=d,f[14]=p,f[3]=u,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/cs.setFromMatrixColumn(t,0).length(),o=1/cs.setFromMatrixColumn(t,1).length(),r=1/cs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(o),d=Math.sin(o);if(t.order==="XYZ"){const p=r*h,u=r*d,g=a*h,x=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=u+g*l,e[5]=p-x*l,e[9]=-a*c,e[2]=x-p*l,e[6]=g+u*l,e[10]=r*c}else if(t.order==="YXZ"){const p=c*h,u=c*d,g=l*h,x=l*d;e[0]=p+x*a,e[4]=g*a-u,e[8]=r*l,e[1]=r*d,e[5]=r*h,e[9]=-a,e[2]=u*a-g,e[6]=x+p*a,e[10]=r*c}else if(t.order==="ZXY"){const p=c*h,u=c*d,g=l*h,x=l*d;e[0]=p-x*a,e[4]=-r*d,e[8]=g+u*a,e[1]=u+g*a,e[5]=r*h,e[9]=x-p*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const p=r*h,u=r*d,g=a*h,x=a*d;e[0]=c*h,e[4]=g*l-u,e[8]=p*l+x,e[1]=c*d,e[5]=x*l+p,e[9]=u*l-g,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const p=r*c,u=r*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-p*d,e[8]=g*d+u,e[1]=d,e[5]=r*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*d+g,e[10]=p-x*d}else if(t.order==="XZY"){const p=r*c,u=r*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=p*d+x,e[5]=r*h,e[9]=u*d-g,e[2]=g*d-u,e[6]=a*h,e[10]=x*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ru,t,Pu)}lookAt(t,e,n){const s=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),_i.crossVectors(n,wn),_i.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),_i.crossVectors(n,wn)),_i.normalize(),No.crossVectors(wn,_i),s[0]=_i.x,s[4]=No.x,s[8]=wn.x,s[1]=_i.y,s[5]=No.y,s[9]=wn.y,s[2]=_i.z,s[6]=No.z,s[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],p=n[9],u=n[13],g=n[2],x=n[6],m=n[10],f=n[14],v=n[3],M=n[7],_=n[11],T=n[15],b=s[0],C=s[4],R=s[8],y=s[12],w=s[1],E=s[5],z=s[9],D=s[13],F=s[2],B=s[6],k=s[10],q=s[14],W=s[3],ct=s[7],it=s[11],Mt=s[15];return o[0]=r*b+a*w+c*F+l*W,o[4]=r*C+a*E+c*B+l*ct,o[8]=r*R+a*z+c*k+l*it,o[12]=r*y+a*D+c*q+l*Mt,o[1]=h*b+d*w+p*F+u*W,o[5]=h*C+d*E+p*B+u*ct,o[9]=h*R+d*z+p*k+u*it,o[13]=h*y+d*D+p*q+u*Mt,o[2]=g*b+x*w+m*F+f*W,o[6]=g*C+x*E+m*B+f*ct,o[10]=g*R+x*z+m*k+f*it,o[14]=g*y+x*D+m*q+f*Mt,o[3]=v*b+M*w+_*F+T*W,o[7]=v*C+M*E+_*B+T*ct,o[11]=v*R+M*z+_*k+T*it,o[15]=v*y+M*D+_*q+T*Mt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],p=t[10],u=t[14],g=t[3],x=t[7],m=t[11],f=t[15];return g*(+o*c*d-s*l*d-o*a*p+n*l*p+s*a*u-n*c*u)+x*(+e*c*u-e*l*p+o*r*p-s*r*u+s*l*h-o*c*h)+m*(+e*l*d-e*a*u-o*r*d+n*r*u+o*a*h-n*l*h)+f*(-s*a*h-e*c*d+e*a*p+s*r*d-n*r*p+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],p=t[10],u=t[11],g=t[12],x=t[13],m=t[14],f=t[15],v=d*m*l-x*p*l+x*c*u-a*m*u-d*c*f+a*p*f,M=g*p*l-h*m*l-g*c*u+r*m*u+h*c*f-r*p*f,_=h*x*l-g*d*l+g*a*u-r*x*u-h*a*f+r*d*f,T=g*d*c-h*x*c-g*a*p+r*x*p+h*a*m-r*d*m,b=e*v+n*M+s*_+o*T;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/b;return t[0]=v*C,t[1]=(x*p*o-d*m*o-x*s*u+n*m*u+d*s*f-n*p*f)*C,t[2]=(a*m*o-x*c*o+x*s*l-n*m*l-a*s*f+n*c*f)*C,t[3]=(d*c*o-a*p*o-d*s*l+n*p*l+a*s*u-n*c*u)*C,t[4]=M*C,t[5]=(h*m*o-g*p*o+g*s*u-e*m*u-h*s*f+e*p*f)*C,t[6]=(g*c*o-r*m*o-g*s*l+e*m*l+r*s*f-e*c*f)*C,t[7]=(r*p*o-h*c*o+h*s*l-e*p*l-r*s*u+e*c*u)*C,t[8]=_*C,t[9]=(g*d*o-h*x*o-g*n*u+e*x*u+h*n*f-e*d*f)*C,t[10]=(r*x*o-g*a*o+g*n*l-e*x*l-r*n*f+e*a*f)*C,t[11]=(h*a*o-r*d*o-h*n*l+e*d*l+r*n*u-e*a*u)*C,t[12]=T*C,t[13]=(h*x*s-g*d*s+g*n*p-e*x*p-h*n*m+e*d*m)*C,t[14]=(g*a*s-r*x*s-g*n*c+e*x*c+r*n*m-e*a*m)*C,t[15]=(r*d*s-h*a*s+h*n*c-e*d*c-r*n*p+e*a*p)*C,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,h=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*r,0,l*c-s*a,h*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,h=r+r,d=a+a,p=o*l,u=o*h,g=o*d,x=r*h,m=r*d,f=a*d,v=c*l,M=c*h,_=c*d,T=n.x,b=n.y,C=n.z;return s[0]=(1-(x+f))*T,s[1]=(u+_)*T,s[2]=(g-M)*T,s[3]=0,s[4]=(u-_)*b,s[5]=(1-(p+f))*b,s[6]=(m+v)*b,s[7]=0,s[8]=(g+M)*C,s[9]=(m-v)*C,s[10]=(1-(p+x))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=cs.set(s[0],s[1],s[2]).length();const r=cs.set(s[4],s[5],s[6]).length(),a=cs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Fn.copy(this);const l=1/o,h=1/r,d=1/a;return Fn.elements[0]*=l,Fn.elements[1]*=l,Fn.elements[2]*=l,Fn.elements[4]*=h,Fn.elements[5]*=h,Fn.elements[6]*=h,Fn.elements[8]*=d,Fn.elements[9]*=d,Fn.elements[10]*=d,e.setFromRotationMatrix(Fn),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=ci){const c=this.elements,l=2*o/(e-t),h=2*o/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s);let u,g;if(a===ci)u=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===gr)u=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=ci){const c=this.elements,l=1/(e-t),h=1/(n-s),d=1/(r-o),p=(e+t)*l,u=(n+s)*h;let g,x;if(a===ci)g=(r+o)*d,x=-2*d;else if(a===gr)g=o*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const cs=new Y,Fn=new Pe,Ru=new Y(0,0,0),Pu=new Y(1,1,1),_i=new Y,No=new Y,wn=new Y,cl=new Pe,ll=new Eo;class jn{constructor(t=0,e=0,n=0,s=jn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],p=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ln(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ln(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(ln(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-ln(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(ln(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ln(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return cl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ll.setFromEuler(this),this.setFromQuaternion(ll,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}jn.DEFAULT_ORDER="XYZ";class Pc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Iu=0;const hl=new Y,ls=new Eo,ni=new Pe,Oo=new Y,Ks=new Y,Lu=new Y,zu=new Eo,dl=new Y(1,0,0),ul=new Y(0,1,0),fl=new Y(0,0,1),pl={type:"added"},Du={type:"removed"},hs={type:"childadded",child:null},Vr={type:"childremoved",child:null};class $e extends Vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=$e.DEFAULT_UP.clone();const t=new Y,e=new jn,n=new Eo,s=new Y(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pe},normalMatrix:{value:new fe}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=$e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.multiply(ls),this}rotateOnWorldAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.premultiply(ls),this}rotateX(t){return this.rotateOnAxis(dl,t)}rotateY(t){return this.rotateOnAxis(ul,t)}rotateZ(t){return this.rotateOnAxis(fl,t)}translateOnAxis(t,e){return hl.copy(t).applyQuaternion(this.quaternion),this.position.add(hl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(dl,t)}translateY(t){return this.translateOnAxis(ul,t)}translateZ(t){return this.translateOnAxis(fl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Oo.copy(t):Oo.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(Ks,Oo,this.up):ni.lookAt(Oo,Ks,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),ls.setFromRotationMatrix(ni),this.quaternion.premultiply(ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pl),hs.child=t,this.dispatchEvent(hs),hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Du),Vr.child=t,this.dispatchEvent(Vr),Vr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pl),hs.child=t,this.dispatchEvent(hs),hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,t,Lu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,zu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];o(t.shapes,d)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),d=r(t.shapes),p=r(t.skeletons),u=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}$e.DEFAULT_UP=new Y(0,1,0);$e.DEFAULT_MATRIX_AUTO_UPDATE=!0;$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Bn=new Y,ii=new Y,Wr=new Y,si=new Y,ds=new Y,us=new Y,ml=new Y,Xr=new Y,Yr=new Y,Zr=new Y,qr=new Ue,$r=new Ue,Kr=new Ue;class Ln{constructor(t=new Y,e=new Y,n=new Y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Bn.subVectors(t,e),s.cross(Bn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){Bn.subVectors(s,e),ii.subVectors(n,e),Wr.subVectors(t,e);const r=Bn.dot(Bn),a=Bn.dot(ii),c=Bn.dot(Wr),l=ii.dot(ii),h=ii.dot(Wr),d=r*l-a*a;if(d===0)return o.set(0,0,0),null;const p=1/d,u=(l*c-a*h)*p,g=(r*h-a*c)*p;return o.set(1-u-g,g,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(t,e,n,s,o,r,a,c){return this.getBarycoord(t,e,n,s,si)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,si.x),c.addScaledVector(r,si.y),c.addScaledVector(a,si.z),c)}static getInterpolatedAttribute(t,e,n,s,o,r){return qr.setScalar(0),$r.setScalar(0),Kr.setScalar(0),qr.fromBufferAttribute(t,e),$r.fromBufferAttribute(t,n),Kr.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(qr,o.x),r.addScaledVector($r,o.y),r.addScaledVector(Kr,o.z),r}static isFrontFacing(t,e,n,s){return Bn.subVectors(n,e),ii.subVectors(t,e),Bn.cross(ii).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Bn.cross(ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ln.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ln.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return Ln.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return Ln.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ln.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;ds.subVectors(s,n),us.subVectors(o,n),Xr.subVectors(t,n);const c=ds.dot(Xr),l=us.dot(Xr);if(c<=0&&l<=0)return e.copy(n);Yr.subVectors(t,s);const h=ds.dot(Yr),d=us.dot(Yr);if(h>=0&&d<=h)return e.copy(s);const p=c*d-h*l;if(p<=0&&c>=0&&h<=0)return r=c/(c-h),e.copy(n).addScaledVector(ds,r);Zr.subVectors(t,o);const u=ds.dot(Zr),g=us.dot(Zr);if(g>=0&&u<=g)return e.copy(o);const x=u*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(us,a);const m=h*g-u*d;if(m<=0&&d-h>=0&&u-g>=0)return ml.subVectors(o,s),a=(d-h)/(d-h+(u-g)),e.copy(s).addScaledVector(ml,a);const f=1/(m+x+p);return r=x*f,a=p*f,e.copy(n).addScaledVector(ds,r).addScaledVector(us,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Xh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},Fo={h:0,s:0,l:0};function jr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class he{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ee.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ee.workingColorSpace){if(t=_u(t,1),e=ln(e,0,1),n=ln(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=jr(r,o,t+1/3),this.g=jr(r,o,t),this.b=jr(r,o,t-1/3)}return Ee.toWorkingColorSpace(this,s),this}setStyle(t,e=ve){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ve){const n=Xh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hi(t.r),this.g=hi(t.g),this.b=hi(t.b),this}copyLinearToSRGB(t){return this.r=Ps(t.r),this.g=Ps(t.g),this.b=Ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ve){return Ee.fromWorkingColorSpace(un.copy(this),t),Math.round(ln(un.r*255,0,255))*65536+Math.round(ln(un.g*255,0,255))*256+Math.round(ln(un.b*255,0,255))}getHexString(t=ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.fromWorkingColorSpace(un.copy(this),e);const n=un.r,s=un.g,o=un.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let c,l;const h=(a+r)/2;if(a===r)c=0,l=0;else{const d=r-a;switch(l=h<=.5?d/(r+a):d/(2-r-a),r){case n:c=(s-o)/d+(s<o?6:0);break;case s:c=(o-n)/d+2;break;case o:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Ee.workingColorSpace){return Ee.fromWorkingColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=ve){Ee.fromWorkingColorSpace(un.copy(this),t);const e=un.r,n=un.g,s=un.b;return t!==ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(vi),this.setHSL(vi.h+t,vi.s+e,vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vi),t.getHSL(Fo);const n=Dr(vi.h,Fo.h,e),s=Dr(vi.s,Fo.s,e),o=Dr(vi.l,Fo.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const un=new he;he.NAMES=Xh;let Uu=0;class Ws extends Vs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=li(),this.name="",this.blending=Cs,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sa,this.blendDst=ba,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=is,this.stencilZFail=is,this.stencilZPass=is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Cs&&(n.blending=this.blending),this.side!==Li&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Sa&&(n.blendSrc=this.blendSrc),this.blendDst!==ba&&(n.blendDst=this.blendDst),this.blendEquation!==Yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ds&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==is&&(n.stencilFail=this.stencilFail),this.stencilZFail!==is&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==is&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class gn extends Ws{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const je=new Y,Bo=new pt;class rn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ac,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Bo.fromBufferAttribute(this,e),Bo.applyMatrix3(t),this.setXY(e,Bo.x,Bo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Xn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ze(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Xn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Xn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Xn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Xn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array),o=ze(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ac&&(t.usage=this.usage),t}}class Yh extends rn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Zh extends rn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ae extends rn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Nu=0;const Cn=new Pe,Jr=new $e,fs=new Y,yn=new es,js=new es,on=new Y;class Ce extends Vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hh(t)?Zh:Yh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new fe().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,n){return Cn.makeTranslation(t,e,n),this.applyMatrix4(Cn),this}scale(t,e,n){return Cn.makeScale(t,e,n),this.applyMatrix4(Cn),this}lookAt(t){return Jr.lookAt(t),Jr.updateMatrix(),this.applyMatrix4(Jr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ae(n,3))}else{for(let n=0,s=e.count;n<s;n++){const o=t[n];e.setXYZ(n,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new es);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];yn.setFromBufferAttribute(o),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new To);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){const n=this.boundingSphere.center;if(yn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];js.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(yn.min,js.min),yn.expandByPoint(on),on.addVectors(yn.max,js.max),yn.expandByPoint(on)):(yn.expandByPoint(js.min),yn.expandByPoint(js.max))}yn.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)on.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(on));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)on.fromBufferAttribute(a,l),c&&(fs.fromBufferAttribute(t,l),on.add(fs)),s=Math.max(s,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rn(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new Y,c[R]=new Y;const l=new Y,h=new Y,d=new Y,p=new pt,u=new pt,g=new pt,x=new Y,m=new Y;function f(R,y,w){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,y),d.fromBufferAttribute(n,w),p.fromBufferAttribute(o,R),u.fromBufferAttribute(o,y),g.fromBufferAttribute(o,w),h.sub(l),d.sub(l),u.sub(p),g.sub(p);const E=1/(u.x*g.y-g.x*u.y);isFinite(E)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-u.y).multiplyScalar(E),m.copy(d).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(E),a[R].add(x),a[y].add(x),a[w].add(x),c[R].add(m),c[y].add(m),c[w].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,y=v.length;R<y;++R){const w=v[R],E=w.start,z=w.count;for(let D=E,F=E+z;D<F;D+=3)f(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const M=new Y,_=new Y,T=new Y,b=new Y;function C(R){T.fromBufferAttribute(s,R),b.copy(T);const y=a[R];M.copy(y),M.sub(T.multiplyScalar(T.dot(y))).normalize(),_.crossVectors(b,y);const E=_.dot(c[R])<0?-1:1;r.setXYZW(R,M.x,M.y,M.z,E)}for(let R=0,y=v.length;R<y;++R){const w=v[R],E=w.start,z=w.count;for(let D=E,F=E+z;D<F;D+=3)C(t.getX(D+0)),C(t.getX(D+1)),C(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new rn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,u=n.count;p<u;p++)n.setXYZ(p,0,0,0);const s=new Y,o=new Y,r=new Y,a=new Y,c=new Y,l=new Y,h=new Y,d=new Y;if(t)for(let p=0,u=t.count;p<u;p+=3){const g=t.getX(p+0),x=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,x),r.fromBufferAttribute(e,m),h.subVectors(r,o),d.subVectors(s,o),h.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,u=e.count;p<u;p+=3)s.fromBufferAttribute(e,p+0),o.fromBufferAttribute(e,p+1),r.fromBufferAttribute(e,p+2),h.subVectors(r,o),d.subVectors(s,o),h.cross(d),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)on.fromBufferAttribute(t,e),on.normalize(),t.setXYZ(e,on.x,on.y,on.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,d=a.normalized,p=new l.constructor(c.length*h);let u=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?u=c[x]*a.data.stride+a.offset:u=c[x]*h;for(let f=0;f<h;f++)p[g++]=l[u++]}return new rn(p,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ce,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let h=0,d=l.length;h<d;h++){const p=l[h],u=t(p,n);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,p=l.length;d<p;d++){const u=l[d];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const o=t.morphAttributes;for(const l in o){const h=[],d=o[l];for(let p=0,u=d.length;p<u;p++)h.push(d[p].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const d=r[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const gl=new Pe,ki=new Wh,ko=new To,xl=new Y,Ho=new Y,Go=new Y,Vo=new Y,Qr=new Y,Wo=new Y,_l=new Y,Xo=new Y;class S extends $e{constructor(t=new Ce,e=new gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Wo.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const h=a[c],d=o[c];h!==0&&(Qr.fromBufferAttribute(d,t),r?Wo.addScaledVector(Qr,h):Wo.addScaledVector(Qr.sub(e),h))}e.add(Wo)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ko.copy(n.boundingSphere),ko.applyMatrix4(o),ki.copy(t.ray).recast(t.near),!(ko.containsPoint(ki.origin)===!1&&(ki.intersectSphere(ko,xl)===null||ki.origin.distanceToSquared(xl)>(t.far-t.near)**2))&&(gl.copy(o).invert(),ki.copy(t.ray).applyMatrix4(gl),!(n.boundingBox!==null&&ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ki)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,h=o.attributes.uv1,d=o.attributes.normal,p=o.groups,u=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,x=p.length;g<x;g++){const m=p[g],f=r[m.materialIndex],v=Math.max(m.start,u.start),M=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let _=v,T=M;_<T;_+=3){const b=a.getX(_),C=a.getX(_+1),R=a.getX(_+2);s=Yo(this,f,t,n,l,h,d,b,C,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let m=g,f=x;m<f;m+=3){const v=a.getX(m),M=a.getX(m+1),_=a.getX(m+2);s=Yo(this,r,t,n,l,h,d,v,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,x=p.length;g<x;g++){const m=p[g],f=r[m.materialIndex],v=Math.max(m.start,u.start),M=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));for(let _=v,T=M;_<T;_+=3){const b=_,C=_+1,R=_+2;s=Yo(this,f,t,n,l,h,d,b,C,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,u.start),x=Math.min(c.count,u.start+u.count);for(let m=g,f=x;m<f;m+=3){const v=m,M=m+1,_=m+2;s=Yo(this,r,t,n,l,h,d,v,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Ou(i,t,e,n,s,o,r,a){let c;if(t.side===Qe?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,t.side===Li,a),c===null)return null;Xo.copy(a),Xo.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Xo);return l<e.near||l>e.far?null:{distance:l,point:Xo.clone(),object:i}}function Yo(i,t,e,n,s,o,r,a,c,l){i.getVertexPosition(a,Ho),i.getVertexPosition(c,Go),i.getVertexPosition(l,Vo);const h=Ou(i,t,e,n,Ho,Go,Vo,_l);if(h){const d=new Y;Ln.getBarycoord(_l,Ho,Go,Vo,d),s&&(h.uv=Ln.getInterpolatedAttribute(s,a,c,l,d,new pt)),o&&(h.uv1=Ln.getInterpolatedAttribute(o,a,c,l,d,new pt)),r&&(h.normal=Ln.getInterpolatedAttribute(r,a,c,l,d,new Y),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const p={a,b:c,c:l,normal:new Y,materialIndex:0};Ln.getNormal(Ho,Go,Vo,p.normal),h.face=p,h.barycoord=d}return h}class U extends Ce{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],h=[],d=[];let p=0,u=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,s,r,2),g("x","z","y",1,-1,t,n,-e,s,r,3),g("x","y","z",1,-1,t,e,n,s,o,4),g("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(d,2));function g(x,m,f,v,M,_,T,b,C,R,y){const w=_/C,E=T/R,z=_/2,D=T/2,F=b/2,B=C+1,k=R+1;let q=0,W=0;const ct=new Y;for(let it=0;it<k;it++){const Mt=it*E-D;for(let St=0;St<B;St++){const xt=St*w-z;ct[x]=xt*v,ct[m]=Mt*M,ct[f]=F,l.push(ct.x,ct.y,ct.z),ct[x]=0,ct[m]=0,ct[f]=b>0?1:-1,h.push(ct.x,ct.y,ct.z),d.push(St/C),d.push(1-it/R),q+=1}}for(let it=0;it<R;it++)for(let Mt=0;Mt<C;Mt++){const St=p+Mt+B*it,xt=p+Mt+B*(it+1),$=p+(Mt+1)+B*(it+1),et=p+(Mt+1)+B*it;c.push(St,xt,et),c.push(xt,$,et),W+=6}a.addGroup(u,W,y),u+=W,p+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new U(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Bs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function pn(i){const t={};for(let e=0;e<i.length;e++){const n=Bs(i[e]);for(const s in n)t[s]=n[s]}return t}function Fu(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function qh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}const Bu={clone:Bs,merge:pn};var ku=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ui extends Ws{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ku,this.fragmentShader=Hu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bs(t.uniforms),this.uniformsGroups=Fu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class $h extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=ci}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Mi=new Y,vl=new pt,Ml=new pt;class Sn extends $h{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=cc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(zr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return cc*2*Math.atan(Math.tan(zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z)}getViewSize(t,e){return this.getViewBounds(t,vl,Ml),e.subVectors(Ml,vl)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(zr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ps=-90,ms=1;class Gu extends $e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Sn(ps,ms,t,e);s.layers=this.layers,this.add(s);const o=new Sn(ps,ms,t,e);o.layers=this.layers,this.add(o);const r=new Sn(ps,ms,t,e);r.layers=this.layers,this.add(r);const a=new Sn(ps,ms,t,e);a.layers=this.layers,this.add(a);const c=new Sn(ps,ms,t,e);c.layers=this.layers,this.add(c);const l=new Sn(ps,ms,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,h]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,p,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Kh extends hn{constructor(t,e,n,s,o,r,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Us,super(t,e,n,s,o,r,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Vu extends Ji{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Kh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Yn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new U(5,5,5),o=new ui({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qe,blending:Ei});o.uniforms.tEquirect.value=e;const r=new S(s,o),a=e.minFilter;return e.minFilter===qi&&(e.minFilter=Yn),new Gu(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}const ta=new Y,Wu=new Y,Xu=new fe;class Wi{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ta.subVectors(n,e).cross(Wu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ta),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Xu.getNormalMatrix(t),s=this.coplanarPoint(ta).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Hi=new To,Zo=new Y;class Ic{constructor(t=new Wi,e=new Wi,n=new Wi,s=new Wi,o=new Wi,r=new Wi){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ci){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],h=s[5],d=s[6],p=s[7],u=s[8],g=s[9],x=s[10],m=s[11],f=s[12],v=s[13],M=s[14],_=s[15];if(n[0].setComponents(c-o,p-l,m-u,_-f).normalize(),n[1].setComponents(c+o,p+l,m+u,_+f).normalize(),n[2].setComponents(c+r,p+h,m+g,_+v).normalize(),n[3].setComponents(c-r,p-h,m-g,_-v).normalize(),n[4].setComponents(c-a,p-d,m-x,_-M).normalize(),e===ci)n[5].setComponents(c+a,p+d,m+x,_+M).normalize();else if(e===gr)n[5].setComponents(a,d,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(t){return Hi.center.set(0,0,0),Hi.radius=.7071067811865476,Hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Zo.x=s.normal.x>0?t.max.x:t.min.x,Zo.y=s.normal.y>0?t.max.y:t.min.y,Zo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Zo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function jh(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function Yu(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,d=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){const h=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,h);else{d.sort((u,g)=>u.start-g.start);let p=0;for(let u=1;u<d.length;u++){const g=d[p],x=d[u];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++p,d[p]=x)}d.length=p+1;for(let u=0,g=d.length;u<g;u++){const x=d[u];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}class an extends Ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,d=t/a,p=e/c,u=[],g=[],x=[],m=[];for(let f=0;f<h;f++){const v=f*p-r;for(let M=0;M<l;M++){const _=M*d-o;g.push(_,-v,0),x.push(0,0,1),m.push(M/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let v=0;v<a;v++){const M=v+l*f,_=v+l*(f+1),T=v+1+l*(f+1),b=v+1+l*f;u.push(M,_,b),u.push(_,T,b)}this.setIndex(u),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(x,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new an(t.width,t.height,t.widthSegments,t.heightSegments)}}var Zu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qu=`#ifdef USE_ALPHAHASH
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
#endif`,$u=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ku=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ju=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ju=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qu=`#ifdef USE_AOMAP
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
#endif`,tf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ef=`#ifdef USE_BATCHING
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
#endif`,nf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,of=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,af=`#ifdef USE_IRIDESCENCE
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
#endif`,cf=`#ifdef USE_BUMPMAP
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
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ff=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,mf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,xf=`#define PI 3.141592653589793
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
} // validated`,_f=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,vf=`vec3 transformedNormal = objectNormal;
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
#endif`,Mf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ef=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tf=`#ifdef USE_ENVMAP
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
#endif`,Af=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cf=`#ifdef USE_ENVMAP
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
#endif`,Rf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pf=`#ifdef USE_ENVMAP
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
#endif`,If=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Df=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Uf=`#ifdef USE_GRADIENTMAP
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
}`,Nf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Of=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bf=`uniform bool receiveShadow;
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
#endif`,kf=`#ifdef USE_ENVMAP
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
#endif`,Hf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xf=`PhysicalMaterial material;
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
#endif`,Yf=`struct PhysicalMaterial {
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
}`,Zf=`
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
#endif`,qf=`#if defined( RE_IndirectDiffuse )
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
#endif`,$f=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ep=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,np=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ip=`#if defined( USE_POINTS_UV )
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
#endif`,sp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,op=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ap=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lp=`#ifdef USE_MORPHTARGETS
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
#endif`,hp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,up=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gp=`#ifdef USE_NORMALMAP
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
#endif`,xp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_p=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ep=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ap=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ip=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lp=`float getShadowMask() {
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
}`,zp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dp=`#ifdef USE_SKINNING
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
#endif`,Up=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Np=`#ifdef USE_SKINNING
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
#endif`,Op=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hp=`#ifdef USE_TRANSMISSION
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
#endif`,Gp=`#ifdef USE_TRANSMISSION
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
#endif`,Vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Zp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qp=`uniform sampler2D t2D;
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
}`,$p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qp=`#include <common>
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
}`,t0=`#if DEPTH_PACKING == 3200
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
}`,e0=`#define DISTANCE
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
}`,n0=`#define DISTANCE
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
}`,i0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,s0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o0=`uniform float scale;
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
}`,r0=`uniform vec3 diffuse;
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
}`,a0=`#include <common>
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
}`,c0=`uniform vec3 diffuse;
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
}`,l0=`#define LAMBERT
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
}`,h0=`#define LAMBERT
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
}`,d0=`#define MATCAP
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
}`,u0=`#define MATCAP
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
}`,f0=`#define NORMAL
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
}`,p0=`#define NORMAL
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
}`,m0=`#define PHONG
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
}`,g0=`#define PHONG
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
}`,x0=`#define STANDARD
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
}`,_0=`#define STANDARD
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
}`,v0=`#define TOON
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
}`,M0=`#define TOON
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
}`,w0=`uniform float size;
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
}`,y0=`uniform vec3 diffuse;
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
}`,S0=`#include <common>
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
}`,b0=`uniform vec3 color;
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
}`,E0=`uniform float rotation;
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
}`,T0=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:Zu,alphahash_pars_fragment:qu,alphamap_fragment:$u,alphamap_pars_fragment:Ku,alphatest_fragment:ju,alphatest_pars_fragment:Ju,aomap_fragment:Qu,aomap_pars_fragment:tf,batching_pars_vertex:ef,batching_vertex:nf,begin_vertex:sf,beginnormal_vertex:of,bsdfs:rf,iridescence_fragment:af,bumpmap_pars_fragment:cf,clipping_planes_fragment:lf,clipping_planes_pars_fragment:hf,clipping_planes_pars_vertex:df,clipping_planes_vertex:uf,color_fragment:ff,color_pars_fragment:pf,color_pars_vertex:mf,color_vertex:gf,common:xf,cube_uv_reflection_fragment:_f,defaultnormal_vertex:vf,displacementmap_pars_vertex:Mf,displacementmap_vertex:wf,emissivemap_fragment:yf,emissivemap_pars_fragment:Sf,colorspace_fragment:bf,colorspace_pars_fragment:Ef,envmap_fragment:Tf,envmap_common_pars_fragment:Af,envmap_pars_fragment:Cf,envmap_pars_vertex:Rf,envmap_physical_pars_fragment:kf,envmap_vertex:Pf,fog_vertex:If,fog_pars_vertex:Lf,fog_fragment:zf,fog_pars_fragment:Df,gradientmap_pars_fragment:Uf,lightmap_pars_fragment:Nf,lights_lambert_fragment:Of,lights_lambert_pars_fragment:Ff,lights_pars_begin:Bf,lights_toon_fragment:Hf,lights_toon_pars_fragment:Gf,lights_phong_fragment:Vf,lights_phong_pars_fragment:Wf,lights_physical_fragment:Xf,lights_physical_pars_fragment:Yf,lights_fragment_begin:Zf,lights_fragment_maps:qf,lights_fragment_end:$f,logdepthbuf_fragment:Kf,logdepthbuf_pars_fragment:jf,logdepthbuf_pars_vertex:Jf,logdepthbuf_vertex:Qf,map_fragment:tp,map_pars_fragment:ep,map_particle_fragment:np,map_particle_pars_fragment:ip,metalnessmap_fragment:sp,metalnessmap_pars_fragment:op,morphinstance_vertex:rp,morphcolor_vertex:ap,morphnormal_vertex:cp,morphtarget_pars_vertex:lp,morphtarget_vertex:hp,normal_fragment_begin:dp,normal_fragment_maps:up,normal_pars_fragment:fp,normal_pars_vertex:pp,normal_vertex:mp,normalmap_pars_fragment:gp,clearcoat_normal_fragment_begin:xp,clearcoat_normal_fragment_maps:_p,clearcoat_pars_fragment:vp,iridescence_pars_fragment:Mp,opaque_fragment:wp,packing:yp,premultiplied_alpha_fragment:Sp,project_vertex:bp,dithering_fragment:Ep,dithering_pars_fragment:Tp,roughnessmap_fragment:Ap,roughnessmap_pars_fragment:Cp,shadowmap_pars_fragment:Rp,shadowmap_pars_vertex:Pp,shadowmap_vertex:Ip,shadowmask_pars_fragment:Lp,skinbase_vertex:zp,skinning_pars_vertex:Dp,skinning_vertex:Up,skinnormal_vertex:Np,specularmap_fragment:Op,specularmap_pars_fragment:Fp,tonemapping_fragment:Bp,tonemapping_pars_fragment:kp,transmission_fragment:Hp,transmission_pars_fragment:Gp,uv_pars_fragment:Vp,uv_pars_vertex:Wp,uv_vertex:Xp,worldpos_vertex:Yp,background_vert:Zp,background_frag:qp,backgroundCube_vert:$p,backgroundCube_frag:Kp,cube_vert:jp,cube_frag:Jp,depth_vert:Qp,depth_frag:t0,distanceRGBA_vert:e0,distanceRGBA_frag:n0,equirect_vert:i0,equirect_frag:s0,linedashed_vert:o0,linedashed_frag:r0,meshbasic_vert:a0,meshbasic_frag:c0,meshlambert_vert:l0,meshlambert_frag:h0,meshmatcap_vert:d0,meshmatcap_frag:u0,meshnormal_vert:f0,meshnormal_frag:p0,meshphong_vert:m0,meshphong_frag:g0,meshphysical_vert:x0,meshphysical_frag:_0,meshtoon_vert:v0,meshtoon_frag:M0,points_vert:w0,points_frag:y0,shadow_vert:S0,shadow_frag:b0,sprite_vert:E0,sprite_frag:T0},$t={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},Vn={basic:{uniforms:pn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:pn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new he(0)}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:pn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:pn([$t.common,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.roughnessmap,$t.metalnessmap,$t.fog,$t.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:pn([$t.common,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.gradientmap,$t.fog,$t.lights,{emissive:{value:new he(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:pn([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:pn([$t.points,$t.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:pn([$t.common,$t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:pn([$t.common,$t.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:pn([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:pn([$t.sprite,$t.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distanceRGBA:{uniforms:pn([$t.common,$t.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distanceRGBA_vert,fragmentShader:me.distanceRGBA_frag},shadow:{uniforms:pn([$t.lights,$t.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};Vn.physical={uniforms:pn([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};const qo={r:0,b:0,g:0},Gi=new jn,A0=new Pe;function C0(i,t,e,n,s,o,r){const a=new he(0);let c=o===!0?0:1,l,h,d=null,p=0,u=null;function g(v){let M=v.isScene===!0?v.background:null;return M&&M.isTexture&&(M=(v.backgroundBlurriness>0?e:t).get(M)),M}function x(v){let M=!1;const _=g(v);_===null?f(a,c):_&&_.isColor&&(f(_,1),M=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,M){const _=g(M);_&&(_.isCubeTexture||_.mapping===yr)?(h===void 0&&(h=new S(new U(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:Bs(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,b,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Gi.copy(M.backgroundRotation),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(A0.makeRotationFromEuler(Gi)),h.material.toneMapped=Ee.getTransfer(_.colorSpace)!==Le,(d!==_||p!==_.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,d=_,p=_.version,u=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new S(new an(2,2),new ui({name:"BackgroundMaterial",uniforms:Bs(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Ee.getTransfer(_.colorSpace)!==Le,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||p!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=_,p=_.version,u=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function f(v,M){v.getRGB(qo,qh(i)),n.buffers.color.setClear(qo.r,qo.g,qo.b,M,r)}return{getClearColor:function(){return a},setClearColor:function(v,M=1){a.set(v),c=M,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,f(a,c)},render:x,addToRenderList:m}}function R0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null);let o=s,r=!1;function a(w,E,z,D,F){let B=!1;const k=d(D,z,E);o!==k&&(o=k,l(o.object)),B=u(w,D,z,F),B&&g(w,D,z,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(B||r)&&(r=!1,_(w,E,z,D),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function d(w,E,z){const D=z.wireframe===!0;let F=n[w.id];F===void 0&&(F={},n[w.id]=F);let B=F[E.id];B===void 0&&(B={},F[E.id]=B);let k=B[D];return k===void 0&&(k=p(c()),B[D]=k),k}function p(w){const E=[],z=[],D=[];for(let F=0;F<e;F++)E[F]=0,z[F]=0,D[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:z,attributeDivisors:D,object:w,attributes:{},index:null}}function u(w,E,z,D){const F=o.attributes,B=E.attributes;let k=0;const q=z.getAttributes();for(const W in q)if(q[W].location>=0){const it=F[W];let Mt=B[W];if(Mt===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(Mt=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(Mt=w.instanceColor)),it===void 0||it.attribute!==Mt||Mt&&it.data!==Mt.data)return!0;k++}return o.attributesNum!==k||o.index!==D}function g(w,E,z,D){const F={},B=E.attributes;let k=0;const q=z.getAttributes();for(const W in q)if(q[W].location>=0){let it=B[W];it===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(it=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(it=w.instanceColor));const Mt={};Mt.attribute=it,it&&it.data&&(Mt.data=it.data),F[W]=Mt,k++}o.attributes=F,o.attributesNum=k,o.index=D}function x(){const w=o.newAttributes;for(let E=0,z=w.length;E<z;E++)w[E]=0}function m(w){f(w,0)}function f(w,E){const z=o.newAttributes,D=o.enabledAttributes,F=o.attributeDivisors;z[w]=1,D[w]===0&&(i.enableVertexAttribArray(w),D[w]=1),F[w]!==E&&(i.vertexAttribDivisor(w,E),F[w]=E)}function v(){const w=o.newAttributes,E=o.enabledAttributes;for(let z=0,D=E.length;z<D;z++)E[z]!==w[z]&&(i.disableVertexAttribArray(z),E[z]=0)}function M(w,E,z,D,F,B,k){k===!0?i.vertexAttribIPointer(w,E,z,F,B):i.vertexAttribPointer(w,E,z,D,F,B)}function _(w,E,z,D){x();const F=D.attributes,B=z.getAttributes(),k=E.defaultAttributeValues;for(const q in B){const W=B[q];if(W.location>=0){let ct=F[q];if(ct===void 0&&(q==="instanceMatrix"&&w.instanceMatrix&&(ct=w.instanceMatrix),q==="instanceColor"&&w.instanceColor&&(ct=w.instanceColor)),ct!==void 0){const it=ct.normalized,Mt=ct.itemSize,St=t.get(ct);if(St===void 0)continue;const xt=St.buffer,$=St.type,et=St.bytesPerElement,ot=$===i.INT||$===i.UNSIGNED_INT||ct.gpuType===Sc;if(ct.isInterleavedBufferAttribute){const rt=ct.data,_t=rt.stride,wt=ct.offset;if(rt.isInstancedInterleavedBuffer){for(let mt=0;mt<W.locationSize;mt++)f(W.location+mt,rt.meshPerAttribute);w.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let mt=0;mt<W.locationSize;mt++)m(W.location+mt);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let mt=0;mt<W.locationSize;mt++)M(W.location+mt,Mt/W.locationSize,$,it,_t*et,(wt+Mt/W.locationSize*mt)*et,ot)}else{if(ct.isInstancedBufferAttribute){for(let rt=0;rt<W.locationSize;rt++)f(W.location+rt,ct.meshPerAttribute);w.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let rt=0;rt<W.locationSize;rt++)m(W.location+rt);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let rt=0;rt<W.locationSize;rt++)M(W.location+rt,Mt/W.locationSize,$,it,Mt*et,Mt/W.locationSize*rt*et,ot)}}else if(k!==void 0){const it=k[q];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(W.location,it);break;case 3:i.vertexAttrib3fv(W.location,it);break;case 4:i.vertexAttrib4fv(W.location,it);break;default:i.vertexAttrib1fv(W.location,it)}}}}v()}function T(){R();for(const w in n){const E=n[w];for(const z in E){const D=E[z];for(const F in D)h(D[F].object),delete D[F];delete E[z]}delete n[w]}}function b(w){if(n[w.id]===void 0)return;const E=n[w.id];for(const z in E){const D=E[z];for(const F in D)h(D[F].object),delete D[F];delete E[z]}delete n[w.id]}function C(w){for(const E in n){const z=n[E];if(z[w.id]===void 0)continue;const D=z[w.id];for(const F in D)h(D[F].object),delete D[F];delete z[w.id]}}function R(){y(),r=!0,o!==s&&(o=s,l(o.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:y,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function P0(i,t,e){let n;function s(l){n=l}function o(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function r(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let u=0;for(let g=0;g<d;g++)u+=h[g];e.update(u,n,1)}function c(l,h,d,p){if(d===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<l.length;g++)r(l[g],h[g],p[g]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,h,0,p,0,d);let g=0;for(let x=0;x<d;x++)g+=h[x]*p[x];e.update(g,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function I0(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(C){return!(C!==Hn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const R=C===bo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==di&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Zn&&!R)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:p,maxTextures:u,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:T,maxSamples:b}}function L0(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new Wi,a=new fe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){const u=d.length!==0||p||n!==0||s;return s=p,n=d.length,u},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,p){e=h(d,p,0)},this.setState=function(d,p,u){const g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,f=i.get(d);if(!s||g===null||g.length===0||o&&!m)o?h(null):l();else{const v=o?0:n,M=v*4;let _=f.clippingState||null;c.value=_,_=h(g,p,M,u);for(let T=0;T!==M;++T)_[T]=e[T];f.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,p,u,g){const x=d!==null?d.length:0;let m=null;if(x!==0){if(m=c.value,g!==!0||m===null){const f=u+x*4,v=p.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<f)&&(m=new Float32Array(f));for(let M=0,_=u;M!==x;++M,_+=4)r.copy(d[M]).applyMatrix4(v,a),r.normal.toArray(m,_),m[_+3]=r.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function z0(i){let t=new WeakMap;function e(r,a){return a===La?r.mapping=Us:a===za&&(r.mapping=Ns),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===La||a===za)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new Vu(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}class Jh extends $h{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ts=4,wl=[.125,.215,.35,.446,.526,.582],Zi=20,ea=new Jh,yl=new he;let na=null,ia=0,sa=0,oa=!1;const Xi=(1+Math.sqrt(5))/2,gs=1/Xi,Sl=[new Y(-Xi,gs,0),new Y(Xi,gs,0),new Y(-gs,0,Xi),new Y(gs,0,Xi),new Y(0,Xi,-gs),new Y(0,Xi,gs),new Y(-1,1,-1),new Y(1,1,-1),new Y(-1,1,1),new Y(1,1,1)];class bl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){na=this._renderer.getRenderTarget(),ia=this._renderer.getActiveCubeFace(),sa=this._renderer.getActiveMipmapLevel(),oa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Al(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(na,ia,sa),this._renderer.xr.enabled=oa,t.scissorTest=!1,$o(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Us||t.mapping===Ns?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),na=this._renderer.getRenderTarget(),ia=this._renderer.getActiveCubeFace(),sa=this._renderer.getActiveMipmapLevel(),oa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Yn,minFilter:Yn,generateMipmaps:!1,type:bo,format:Hn,colorSpace:Gs,depthBuffer:!1},s=El(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=El(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=D0(o)),this._blurMaterial=U0(o,t,e)}return s}_compileMaterial(t){const e=new S(this._lodPlanes[0],t);this._renderer.compile(e,ea)}_sceneToCubeUV(t,e,n,s){const a=new Sn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(yl),h.toneMapping=Ti,h.autoClear=!1;const u=new gn({name:"PMREM.Background",side:Qe,depthWrite:!1,depthTest:!1}),g=new S(new U,u);let x=!1;const m=t.background;m?m.isColor&&(u.color.copy(m),t.background=null,x=!0):(u.color.copy(yl),x=!0);for(let f=0;f<6;f++){const v=f%3;v===0?(a.up.set(0,c[f],0),a.lookAt(l[f],0,0)):v===1?(a.up.set(0,0,c[f]),a.lookAt(0,l[f],0)):(a.up.set(0,c[f],0),a.lookAt(0,0,l[f]));const M=this._cubeSize;$o(s,v*M,f>2?M:0,M,M),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=p,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Us||t.mapping===Ns;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Al()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Tl());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new S(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;$o(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,ea)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Sl[(s-o-1)%Sl.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new S(this._lodPlanes[s],l),p=l.uniforms,u=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*u):2*Math.PI/(2*Zi-1),x=o/g,m=isFinite(o)?1+Math.floor(h*x):Zi;m>Zi&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Zi}`);const f=[];let v=0;for(let C=0;C<Zi;++C){const R=C/x,y=Math.exp(-R*R/2);f.push(y),C===0?v+=y:C<m&&(v+=2*y)}for(let C=0;C<f.length;C++)f[C]=f[C]/v;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=f,p.latitudinal.value=r==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:M}=this;p.dTheta.value=g,p.mipInt.value=M-n;const _=this._sizeLods[s],T=3*_*(s>M-Ts?s-M+Ts:0),b=4*(this._cubeSize-_);$o(e,T,b,3*_,2*_),c.setRenderTarget(e),c.render(d,ea)}}function D0(i){const t=[],e=[],n=[];let s=i;const o=i-Ts+1+wl.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>i-Ts?c=wl[r-i+Ts-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,d=1+l,p=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,g=6,x=3,m=2,f=1,v=new Float32Array(x*g*u),M=new Float32Array(m*g*u),_=new Float32Array(f*g*u);for(let b=0;b<u;b++){const C=b%3*2/3-1,R=b>2?0:-1,y=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];v.set(y,x*g*b),M.set(p,m*g*b);const w=[b,b,b,b,b,b];_.set(w,f*g*b)}const T=new Ce;T.setAttribute("position",new rn(v,x)),T.setAttribute("uv",new rn(M,m)),T.setAttribute("faceIndex",new rn(_,f)),t.push(T),s>Ts&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function El(i,t,e){const n=new Ji(i,t,e);return n.texture.mapping=yr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $o(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function U0(i,t,e){const n=new Float32Array(Zi),s=new Y(0,1,0);return new ui({name:"SphericalGaussianBlur",defines:{n:Zi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Lc(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Tl(){return new ui({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lc(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Al(){return new ui({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Lc(){return`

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
	`}function N0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===La||c===za,h=c===Us||c===Ns;if(l||h){let d=t.get(a);const p=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new bl(i)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const u=a.image;return l&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new bl(i)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",o),d.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function O0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&oo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function F0(i,t,e,n){const s={},o=new WeakMap;function r(d){const p=d.target;p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);for(const g in p.morphAttributes){const x=p.morphAttributes[g];for(let m=0,f=x.length;m<f;m++)t.remove(x[m])}p.removeEventListener("dispose",r),delete s[p.id];const u=o.get(p);u&&(t.remove(u),o.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(d,p){return s[p.id]===!0||(p.addEventListener("dispose",r),s[p.id]=!0,e.memory.geometries++),p}function c(d){const p=d.attributes;for(const g in p)t.update(p[g],i.ARRAY_BUFFER);const u=d.morphAttributes;for(const g in u){const x=u[g];for(let m=0,f=x.length;m<f;m++)t.update(x[m],i.ARRAY_BUFFER)}}function l(d){const p=[],u=d.index,g=d.attributes.position;let x=0;if(u!==null){const v=u.array;x=u.version;for(let M=0,_=v.length;M<_;M+=3){const T=v[M+0],b=v[M+1],C=v[M+2];p.push(T,b,b,C,C,T)}}else if(g!==void 0){const v=g.array;x=g.version;for(let M=0,_=v.length/3-1;M<_;M+=3){const T=M+0,b=M+1,C=M+2;p.push(T,b,b,C,C,T)}}else return;const m=new(Hh(p)?Zh:Yh)(p,1);m.version=x;const f=o.get(d);f&&t.remove(f),o.set(d,m)}function h(d){const p=o.get(d);if(p){const u=d.index;u!==null&&p.version<u.version&&l(d)}else l(d);return o.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function B0(i,t,e){let n;function s(p){n=p}let o,r;function a(p){o=p.type,r=p.bytesPerElement}function c(p,u){i.drawElements(n,u,o,p*r),e.update(u,n,1)}function l(p,u,g){g!==0&&(i.drawElementsInstanced(n,u,o,p*r,g),e.update(u,n,g))}function h(p,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,o,p,0,g);let m=0;for(let f=0;f<g;f++)m+=u[f];e.update(m,n,1)}function d(p,u,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<p.length;f++)l(p[f]/r,u[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(n,u,0,o,p,0,x,0,g);let f=0;for(let v=0;v<g;v++)f+=u[v]*x[v];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function k0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function H0(i,t,e){const n=new WeakMap,s=new Ue;function o(r,a,c){const l=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let p=n.get(a);if(p===void 0||p.count!==d){let w=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",w)};var u=w;p!==void 0&&p.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),m===!0&&(_=3);let T=a.attributes.position.count*_,b=1;T>t.maxTextureSize&&(b=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const C=new Float32Array(T*b*4*d),R=new Vh(C,T,b,d);R.type=Zn,R.needsUpdate=!0;const y=_*4;for(let E=0;E<d;E++){const z=f[E],D=v[E],F=M[E],B=T*b*4*E;for(let k=0;k<z.count;k++){const q=k*y;g===!0&&(s.fromBufferAttribute(z,k),C[B+q+0]=s.x,C[B+q+1]=s.y,C[B+q+2]=s.z,C[B+q+3]=0),x===!0&&(s.fromBufferAttribute(D,k),C[B+q+4]=s.x,C[B+q+5]=s.y,C[B+q+6]=s.z,C[B+q+7]=0),m===!0&&(s.fromBufferAttribute(F,k),C[B+q+8]=s.x,C[B+q+9]=s.y,C[B+q+10]=s.z,C[B+q+11]=F.itemSize===4?s.w:1)}}p={count:d,texture:R,size:new pt(T,b)},n.set(a,p),a.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const x=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:o}}function G0(i,t,e,n){let s=new WeakMap;function o(c){const l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return d}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}class Qh extends hn{constructor(t,e,n,s,o,r,a,c,l,h=Rs){if(h!==Rs&&h!==Fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Rs&&(n=ji),n===void 0&&h===Fs&&(n=Os),super(null,s,o,r,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Tn,this.minFilter=c!==void 0?c:Tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const td=new hn,Cl=new Qh(1,1),ed=new Vh,nd=new Au,id=new Kh,Rl=[],Pl=[],Il=new Float32Array(16),Ll=new Float32Array(9),zl=new Float32Array(4);function Xs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=Rl[s];if(o===void 0&&(o=new Float32Array(s),Rl[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function en(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function nn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function br(i,t){let e=Pl[t];e===void 0&&(e=new Int32Array(t),Pl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function V0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function W0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2fv(this.addr,t),nn(e,t)}}function X0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;i.uniform3fv(this.addr,t),nn(e,t)}}function Y0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4fv(this.addr,t),nn(e,t)}}function Z0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;zl.set(n),i.uniformMatrix2fv(this.addr,!1,zl),nn(e,n)}}function q0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;Ll.set(n),i.uniformMatrix3fv(this.addr,!1,Ll),nn(e,n)}}function $0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;Il.set(n),i.uniformMatrix4fv(this.addr,!1,Il),nn(e,n)}}function K0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function j0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2iv(this.addr,t),nn(e,t)}}function J0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3iv(this.addr,t),nn(e,t)}}function Q0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4iv(this.addr,t),nn(e,t)}}function tm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function em(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2uiv(this.addr,t),nn(e,t)}}function nm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3uiv(this.addr,t),nn(e,t)}}function im(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4uiv(this.addr,t),nn(e,t)}}function sm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(Cl.compareFunction=kh,o=Cl):o=td,e.setTexture2D(t||o,s)}function om(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||nd,s)}function rm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||id,s)}function am(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ed,s)}function cm(i){switch(i){case 5126:return V0;case 35664:return W0;case 35665:return X0;case 35666:return Y0;case 35674:return Z0;case 35675:return q0;case 35676:return $0;case 5124:case 35670:return K0;case 35667:case 35671:return j0;case 35668:case 35672:return J0;case 35669:case 35673:return Q0;case 5125:return tm;case 36294:return em;case 36295:return nm;case 36296:return im;case 35678:case 36198:case 36298:case 36306:case 35682:return sm;case 35679:case 36299:case 36307:return om;case 35680:case 36300:case 36308:case 36293:return rm;case 36289:case 36303:case 36311:case 36292:return am}}function lm(i,t){i.uniform1fv(this.addr,t)}function hm(i,t){const e=Xs(t,this.size,2);i.uniform2fv(this.addr,e)}function dm(i,t){const e=Xs(t,this.size,3);i.uniform3fv(this.addr,e)}function um(i,t){const e=Xs(t,this.size,4);i.uniform4fv(this.addr,e)}function fm(i,t){const e=Xs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function pm(i,t){const e=Xs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function mm(i,t){const e=Xs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function gm(i,t){i.uniform1iv(this.addr,t)}function xm(i,t){i.uniform2iv(this.addr,t)}function _m(i,t){i.uniform3iv(this.addr,t)}function vm(i,t){i.uniform4iv(this.addr,t)}function Mm(i,t){i.uniform1uiv(this.addr,t)}function wm(i,t){i.uniform2uiv(this.addr,t)}function ym(i,t){i.uniform3uiv(this.addr,t)}function Sm(i,t){i.uniform4uiv(this.addr,t)}function bm(i,t,e){const n=this.cache,s=t.length,o=br(e,s);en(n,o)||(i.uniform1iv(this.addr,o),nn(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||td,o[r])}function Em(i,t,e){const n=this.cache,s=t.length,o=br(e,s);en(n,o)||(i.uniform1iv(this.addr,o),nn(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||nd,o[r])}function Tm(i,t,e){const n=this.cache,s=t.length,o=br(e,s);en(n,o)||(i.uniform1iv(this.addr,o),nn(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||id,o[r])}function Am(i,t,e){const n=this.cache,s=t.length,o=br(e,s);en(n,o)||(i.uniform1iv(this.addr,o),nn(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||ed,o[r])}function Cm(i){switch(i){case 5126:return lm;case 35664:return hm;case 35665:return dm;case 35666:return um;case 35674:return fm;case 35675:return pm;case 35676:return mm;case 5124:case 35670:return gm;case 35667:case 35671:return xm;case 35668:case 35672:return _m;case 35669:case 35673:return vm;case 5125:return Mm;case 36294:return wm;case 36295:return ym;case 36296:return Sm;case 35678:case 36198:case 36298:case 36306:case 35682:return bm;case 35679:case 36299:case 36307:return Em;case 35680:case 36300:case 36308:case 36293:return Tm;case 36289:case 36303:case 36311:case 36292:return Am}}class Rm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=cm(e.type)}}class Pm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Cm(e.type)}}class Im{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const ra=/(\w+)(\])?(\[|\.)?/g;function Dl(i,t){i.seq.push(t),i.map[t.id]=t}function Lm(i,t,e){const n=i.name,s=n.length;for(ra.lastIndex=0;;){const o=ra.exec(n),r=ra.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){Dl(e,l===void 0?new Rm(a,i,t):new Pm(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Im(a),Dl(e,d)),e=d}}}class mr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);Lm(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Ul(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const zm=37297;let Dm=0;function Um(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const Nl=new fe;function Nm(i){Ee._getMatrix(Nl,Ee.workingColorSpace,i);const t=`mat3( ${Nl.elements.map(e=>e.toFixed(4))} )`;switch(Ee.getTransfer(i)){case Sr:return[t,"LinearTransferOETF"];case Le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ol(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Um(i.getShaderSource(t),r)}else return s}function Om(i,t){const e=Nm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Fm(i,t){let e;switch(t){case eu:e="Linear";break;case nu:e="Reinhard";break;case iu:e="Cineon";break;case Ch:e="ACESFilmic";break;case ou:e="AgX";break;case ru:e="Neutral";break;case su:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ko=new Y;function Bm(){Ee.getLuminanceCoefficients(Ko);const i=Ko.x.toFixed(4),t=Ko.y.toFixed(4),e=Ko.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function km(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function Hm(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Gm(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function ro(i){return i!==""}function Fl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Bl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Vm=/^[ \t]*#include +<([\w\d./]+)>/gm;function lc(i){return i.replace(Vm,Xm)}const Wm=new Map;function Xm(i,t){let e=me[t];if(e===void 0){const n=Wm.get(t);if(n!==void 0)e=me[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return lc(e)}const Ym=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kl(i){return i.replace(Ym,Zm)}function Zm(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Hl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function qm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Eh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Th?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===oi&&(t="SHADOWMAP_TYPE_VSM"),t}function $m(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Us:case Ns:t="ENVMAP_TYPE_CUBE";break;case yr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Km(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ns:t="ENVMAP_MODE_REFRACTION";break}return t}function jm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ah:t="ENVMAP_BLENDING_MULTIPLY";break;case Qd:t="ENVMAP_BLENDING_MIX";break;case tu:t="ENVMAP_BLENDING_ADD";break}return t}function Jm(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Qm(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=qm(e),l=$m(e),h=Km(e),d=jm(e),p=Jm(e),u=km(e),g=Hm(o),x=s.createProgram();let m,f,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ro).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ro).join(`
`),f.length>0&&(f+=`
`)):(m=[Hl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),f=[Hl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ti?"#define TONE_MAPPING":"",e.toneMapping!==Ti?me.tonemapping_pars_fragment:"",e.toneMapping!==Ti?Fm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,Om("linearToOutputTexel",e.outputColorSpace),Bm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ro).join(`
`)),r=lc(r),r=Fl(r,e),r=Bl(r,e),a=lc(a),a=Fl(a,e),a=Bl(a,e),r=kl(r),a=kl(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===tl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===tl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const M=v+m+r,_=v+f+a,T=Ul(s,s.VERTEX_SHADER,M),b=Ul(s,s.FRAGMENT_SHADER,_);s.attachShader(x,T),s.attachShader(x,b),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(E){if(i.debug.checkShaderErrors){const z=s.getProgramInfoLog(x).trim(),D=s.getShaderInfoLog(T).trim(),F=s.getShaderInfoLog(b).trim();let B=!0,k=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,b);else{const q=Ol(s,T,"vertex"),W=Ol(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+z+`
`+q+`
`+W)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(D===""||F==="")&&(k=!1);k&&(E.diagnostics={runnable:B,programLog:z,vertexShader:{log:D,prefix:m},fragmentShader:{log:F,prefix:f}})}s.deleteShader(T),s.deleteShader(b),R=new mr(s,x),y=Gm(s,x)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let y;this.getAttributes=function(){return y===void 0&&C(this),y};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,zm)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Dm++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=b,this}let tg=0;class eg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new ng(t),e.set(t,n)),n}}class ng{constructor(t){this.id=tg++,this.code=t,this.usedTimes=0}}function ig(i,t,e,n,s,o,r){const a=new Pc,c=new eg,l=new Set,h=[],d=s.logarithmicDepthBuffer,p=s.vertexTextures;let u=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,w,E,z,D){const F=z.fog,B=D.geometry,k=y.isMeshStandardMaterial?z.environment:null,q=(y.isMeshStandardMaterial?e:t).get(y.envMap||k),W=q&&q.mapping===yr?q.image.height:null,ct=g[y.type];y.precision!==null&&(u=s.getMaxPrecision(y.precision),u!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));const it=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Mt=it!==void 0?it.length:0;let St=0;B.morphAttributes.position!==void 0&&(St=1),B.morphAttributes.normal!==void 0&&(St=2),B.morphAttributes.color!==void 0&&(St=3);let xt,$,et,ot;if(ct){const Me=Vn[ct];xt=Me.vertexShader,$=Me.fragmentShader}else xt=y.vertexShader,$=y.fragmentShader,c.update(y),et=c.getVertexShaderID(y),ot=c.getFragmentShaderID(y);const rt=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),wt=D.isInstancedMesh===!0,mt=D.isBatchedMesh===!0,Ft=!!y.map,Z=!!y.matcap,nt=!!q,I=!!y.aoMap,Tt=!!y.lightMap,ft=!!y.bumpMap,It=!!y.normalMap,bt=!!y.displacementMap,Gt=!!y.emissiveMap,Pt=!!y.metalnessMap,L=!!y.roughnessMap,P=y.anisotropy>0,j=y.clearcoat>0,st=y.dispersion>0,ht=y.iridescence>0,at=y.sheen>0,Dt=y.transmission>0,yt=P&&!!y.anisotropyMap,Bt=j&&!!y.clearcoatMap,oe=j&&!!y.clearcoatNormalMap,Ct=j&&!!y.clearcoatRoughnessMap,Vt=ht&&!!y.iridescenceMap,Qt=ht&&!!y.iridescenceThicknessMap,re=at&&!!y.sheenColorMap,Kt=at&&!!y.sheenRoughnessMap,ge=!!y.specularMap,le=!!y.specularColorMap,de=!!y.specularIntensityMap,Q=Dt&&!!y.transmissionMap,Wt=Dt&&!!y.thicknessMap,ut=!!y.gradientMap,vt=!!y.alphaMap,Zt=y.alphaTest>0,kt=!!y.alphaHash,ee=!!y.extensions;let be=Ti;y.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(be=i.toneMapping);const We={shaderID:ct,shaderType:y.type,shaderName:y.name,vertexShader:xt,fragmentShader:$,defines:y.defines,customVertexShaderID:et,customFragmentShaderID:ot,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:mt,batchingColor:mt&&D._colorsTexture!==null,instancing:wt,instancingColor:wt&&D.instanceColor!==null,instancingMorph:wt&&D.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:rt===null?i.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Gs,alphaToCoverage:!!y.alphaToCoverage,map:Ft,matcap:Z,envMap:nt,envMapMode:nt&&q.mapping,envMapCubeUVHeight:W,aoMap:I,lightMap:Tt,bumpMap:ft,normalMap:It,displacementMap:p&&bt,emissiveMap:Gt,normalMapObjectSpace:It&&y.normalMapType===hu,normalMapTangentSpace:It&&y.normalMapType===Bh,metalnessMap:Pt,roughnessMap:L,anisotropy:P,anisotropyMap:yt,clearcoat:j,clearcoatMap:Bt,clearcoatNormalMap:oe,clearcoatRoughnessMap:Ct,dispersion:st,iridescence:ht,iridescenceMap:Vt,iridescenceThicknessMap:Qt,sheen:at,sheenColorMap:re,sheenRoughnessMap:Kt,specularMap:ge,specularColorMap:le,specularIntensityMap:de,transmission:Dt,transmissionMap:Q,thicknessMap:Wt,gradientMap:ut,opaque:y.transparent===!1&&y.blending===Cs&&y.alphaToCoverage===!1,alphaMap:vt,alphaTest:Zt,alphaHash:kt,combine:y.combine,mapUv:Ft&&x(y.map.channel),aoMapUv:I&&x(y.aoMap.channel),lightMapUv:Tt&&x(y.lightMap.channel),bumpMapUv:ft&&x(y.bumpMap.channel),normalMapUv:It&&x(y.normalMap.channel),displacementMapUv:bt&&x(y.displacementMap.channel),emissiveMapUv:Gt&&x(y.emissiveMap.channel),metalnessMapUv:Pt&&x(y.metalnessMap.channel),roughnessMapUv:L&&x(y.roughnessMap.channel),anisotropyMapUv:yt&&x(y.anisotropyMap.channel),clearcoatMapUv:Bt&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:oe&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ct&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Vt&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:Qt&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:re&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:Kt&&x(y.sheenRoughnessMap.channel),specularMapUv:ge&&x(y.specularMap.channel),specularColorMapUv:le&&x(y.specularColorMap.channel),specularIntensityMapUv:de&&x(y.specularIntensityMap.channel),transmissionMapUv:Q&&x(y.transmissionMap.channel),thicknessMapUv:Wt&&x(y.thicknessMap.channel),alphaMapUv:vt&&x(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(It||P),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!B.attributes.uv&&(Ft||vt),fog:!!F,useFog:y.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:_t,skinning:D.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:St,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:be,decodeVideoTexture:Ft&&y.map.isVideoTexture===!0&&Ee.getTransfer(y.map.colorSpace)===Le,decodeVideoTextureEmissive:Gt&&y.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(y.emissiveMap.colorSpace)===Le,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Se,flipSided:y.side===Qe,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ee&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&y.extensions.multiDraw===!0||mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return We.vertexUv1s=l.has(1),We.vertexUv2s=l.has(2),We.vertexUv3s=l.has(3),l.clear(),We}function f(y){const w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(const E in y.defines)w.push(E),w.push(y.defines[E]);return y.isRawShaderMaterial===!1&&(v(w,y),M(w,y),w.push(i.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function v(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapCubeUVHeight),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.morphAttributeCount),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function M(y,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),y.push(a.mask)}function _(y){const w=g[y.type];let E;if(w){const z=Vn[w];E=Bu.clone(z.uniforms)}else E=y.uniforms;return E}function T(y,w){let E;for(let z=0,D=h.length;z<D;z++){const F=h[z];if(F.cacheKey===w){E=F,++E.usedTimes;break}}return E===void 0&&(E=new Qm(i,w,y,o),h.push(E)),E}function b(y){if(--y.usedTimes===0){const w=h.indexOf(y);h[w]=h[h.length-1],h.pop(),y.destroy()}}function C(y){c.remove(y)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:_,acquireProgram:T,releaseProgram:b,releaseShaderCache:C,programs:h,dispose:R}}function sg(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function og(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Gl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Vl(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(d,p,u,g,x,m){let f=i[t];return f===void 0?(f={id:d.id,object:d,geometry:p,material:u,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},i[t]=f):(f.id=d.id,f.object=d,f.geometry=p,f.material=u,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=x,f.group=m),t++,f}function a(d,p,u,g,x,m){const f=r(d,p,u,g,x,m);u.transmission>0?n.push(f):u.transparent===!0?s.push(f):e.push(f)}function c(d,p,u,g,x,m){const f=r(d,p,u,g,x,m);u.transmission>0?n.unshift(f):u.transparent===!0?s.unshift(f):e.unshift(f)}function l(d,p){e.length>1&&e.sort(d||og),n.length>1&&n.sort(p||Gl),s.length>1&&s.sort(p||Gl)}function h(){for(let d=t,p=i.length;d<p;d++){const u=i[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:h,sort:l}}function rg(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new Vl,i.set(n,[r])):s>=o.length?(r=new Vl,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function ag(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Y,color:new he};break;case"SpotLight":e={position:new Y,direction:new Y,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new he,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new he,groundColor:new he};break;case"RectAreaLight":e={color:new he,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[t.id]=e,e}}}function cg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let lg=0;function hg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function dg(i){const t=new ag,e=cg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new Y);const s=new Y,o=new Pe,r=new Pe;function a(l){let h=0,d=0,p=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let u=0,g=0,x=0,m=0,f=0,v=0,M=0,_=0,T=0,b=0,C=0;l.sort(hg);for(let y=0,w=l.length;y<w;y++){const E=l[y],z=E.color,D=E.intensity,F=E.distance,B=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=z.r*D,d+=z.g*D,p+=z.b*D;else if(E.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(E.sh.coefficients[k],D);C++}else if(E.isDirectionalLight){const k=t.get(E);if(k.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const q=E.shadow,W=e.get(E);W.shadowIntensity=q.intensity,W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,n.directionalShadow[u]=W,n.directionalShadowMap[u]=B,n.directionalShadowMatrix[u]=E.shadow.matrix,v++}n.directional[u]=k,u++}else if(E.isSpotLight){const k=t.get(E);k.position.setFromMatrixPosition(E.matrixWorld),k.color.copy(z).multiplyScalar(D),k.distance=F,k.coneCos=Math.cos(E.angle),k.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),k.decay=E.decay,n.spot[x]=k;const q=E.shadow;if(E.map&&(n.spotLightMap[T]=E.map,T++,q.updateMatrices(E),E.castShadow&&b++),n.spotLightMatrix[x]=q.matrix,E.castShadow){const W=e.get(E);W.shadowIntensity=q.intensity,W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=B,_++}x++}else if(E.isRectAreaLight){const k=t.get(E);k.color.copy(z).multiplyScalar(D),k.halfWidth.set(E.width*.5,0,0),k.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=k,m++}else if(E.isPointLight){const k=t.get(E);if(k.color.copy(E.color).multiplyScalar(E.intensity),k.distance=E.distance,k.decay=E.decay,E.castShadow){const q=E.shadow,W=e.get(E);W.shadowIntensity=q.intensity,W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,W.shadowCameraNear=q.camera.near,W.shadowCameraFar=q.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=E.shadow.matrix,M++}n.point[g]=k,g++}else if(E.isHemisphereLight){const k=t.get(E);k.skyColor.copy(E.color).multiplyScalar(D),k.groundColor.copy(E.groundColor).multiplyScalar(D),n.hemi[f]=k,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=$t.LTC_FLOAT_1,n.rectAreaLTC2=$t.LTC_FLOAT_2):(n.rectAreaLTC1=$t.LTC_HALF_1,n.rectAreaLTC2=$t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=p;const R=n.hash;(R.directionalLength!==u||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==f||R.numDirectionalShadows!==v||R.numPointShadows!==M||R.numSpotShadows!==_||R.numSpotMaps!==T||R.numLightProbes!==C)&&(n.directional.length=u,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+T-b,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=C,R.directionalLength=u,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=f,R.numDirectionalShadows=v,R.numPointShadows=M,R.numSpotShadows=_,R.numSpotMaps=T,R.numLightProbes=C,n.version=lg++)}function c(l,h){let d=0,p=0,u=0,g=0,x=0;const m=h.matrixWorldInverse;for(let f=0,v=l.length;f<v;f++){const M=l[f];if(M.isDirectionalLight){const _=n.directional[d];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(M.isSpotLight){const _=n.spot[u];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(M.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),r.identity(),o.copy(M.matrixWorld),o.premultiply(m),r.extractRotation(o),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){const _=n.point[p];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function Wl(i){const t=new dg(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function ug(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new Wl(i),t.set(s,[a])):o>=r.length?(a=new Wl(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class fg extends Ws{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=cu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class pg extends Ws{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const mg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gg=`uniform sampler2D shadow_pass;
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
}`;function xg(i,t,e){let n=new Ic;const s=new pt,o=new pt,r=new Ue,a=new fg({depthPacking:lu}),c=new pg,l={},h=e.maxTextureSize,d={[Li]:Qe,[Qe]:Li,[Se]:Se},p=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:mg,fragmentShader:gg}),u=p.clone();u.defines.HORIZONTAL_PASS=1;const g=new Ce;g.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new S(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Eh;let f=this.type;this.render=function(b,C,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const y=i.getRenderTarget(),w=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Ei),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const D=f!==oi&&this.type===oi,F=f===oi&&this.type!==oi;for(let B=0,k=b.length;B<k;B++){const q=b[B],W=q.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const ct=W.getFrameExtents();if(s.multiply(ct),o.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/ct.x),s.x=o.x*ct.x,W.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/ct.y),s.y=o.y*ct.y,W.mapSize.y=o.y)),W.map===null||D===!0||F===!0){const Mt=this.type!==oi?{minFilter:Tn,magFilter:Tn}:{};W.map!==null&&W.map.dispose(),W.map=new Ji(s.x,s.y,Mt),W.map.texture.name=q.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();const it=W.getViewportCount();for(let Mt=0;Mt<it;Mt++){const St=W.getViewport(Mt);r.set(o.x*St.x,o.y*St.y,o.x*St.z,o.y*St.w),z.viewport(r),W.updateMatrices(q,Mt),n=W.getFrustum(),_(C,R,W.camera,q,this.type)}W.isPointLightShadow!==!0&&this.type===oi&&v(W,R),W.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(y,w,E)};function v(b,C){const R=t.update(x);p.defines.VSM_SAMPLES!==b.blurSamples&&(p.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Ji(s.x,s.y)),p.uniforms.shadow_pass.value=b.map.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(C,null,R,p,x,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(C,null,R,u,x,null)}function M(b,C,R,y){let w=null;const E=R.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(E!==void 0)w=E;else if(w=R.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const z=w.uuid,D=C.uuid;let F=l[z];F===void 0&&(F={},l[z]=F);let B=F[D];B===void 0&&(B=w.clone(),F[D]=B,C.addEventListener("dispose",T)),w=B}if(w.visible=C.visible,w.wireframe=C.wireframe,y===oi?w.side=C.shadowSide!==null?C.shadowSide:C.side:w.side=C.shadowSide!==null?C.shadowSide:d[C.side],w.alphaMap=C.alphaMap,w.alphaTest=C.alphaTest,w.map=C.map,w.clipShadows=C.clipShadows,w.clippingPlanes=C.clippingPlanes,w.clipIntersection=C.clipIntersection,w.displacementMap=C.displacementMap,w.displacementScale=C.displacementScale,w.displacementBias=C.displacementBias,w.wireframeLinewidth=C.wireframeLinewidth,w.linewidth=C.linewidth,R.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const z=i.properties.get(w);z.light=R}return w}function _(b,C,R,y,w){if(b.visible===!1)return;if(b.layers.test(C.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&w===oi)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,b.matrixWorld);const D=t.update(b),F=b.material;if(Array.isArray(F)){const B=D.groups;for(let k=0,q=B.length;k<q;k++){const W=B[k],ct=F[W.materialIndex];if(ct&&ct.visible){const it=M(b,ct,y,w);b.onBeforeShadow(i,b,C,R,D,it,W),i.renderBufferDirect(R,null,D,it,b,W),b.onAfterShadow(i,b,C,R,D,it,W)}}}else if(F.visible){const B=M(b,F,y,w);b.onBeforeShadow(i,b,C,R,D,B,null),i.renderBufferDirect(R,null,D,B,b,null),b.onAfterShadow(i,b,C,R,D,B,null)}}const z=b.children;for(let D=0,F=z.length;D<F;D++)_(z[D],C,R,y,w)}function T(b){b.target.removeEventListener("dispose",T);for(const R in l){const y=l[R],w=b.target.uuid;w in y&&(y[w].dispose(),delete y[w])}}}const _g={[Ea]:Ta,[Aa]:Pa,[Ca]:Ia,[Ds]:Ra,[Ta]:Ea,[Pa]:Aa,[Ia]:Ca,[Ra]:Ds};function vg(i,t){function e(){let Q=!1;const Wt=new Ue;let ut=null;const vt=new Ue(0,0,0,0);return{setMask:function(Zt){ut!==Zt&&!Q&&(i.colorMask(Zt,Zt,Zt,Zt),ut=Zt)},setLocked:function(Zt){Q=Zt},setClear:function(Zt,kt,ee,be,We){We===!0&&(Zt*=be,kt*=be,ee*=be),Wt.set(Zt,kt,ee,be),vt.equals(Wt)===!1&&(i.clearColor(Zt,kt,ee,be),vt.copy(Wt))},reset:function(){Q=!1,ut=null,vt.set(-1,0,0,0)}}}function n(){let Q=!1,Wt=!1,ut=null,vt=null,Zt=null;return{setReversed:function(kt){if(Wt!==kt){const ee=t.get("EXT_clip_control");Wt?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT);const be=Zt;Zt=null,this.setClear(be)}Wt=kt},getReversed:function(){return Wt},setTest:function(kt){kt?rt(i.DEPTH_TEST):_t(i.DEPTH_TEST)},setMask:function(kt){ut!==kt&&!Q&&(i.depthMask(kt),ut=kt)},setFunc:function(kt){if(Wt&&(kt=_g[kt]),vt!==kt){switch(kt){case Ea:i.depthFunc(i.NEVER);break;case Ta:i.depthFunc(i.ALWAYS);break;case Aa:i.depthFunc(i.LESS);break;case Ds:i.depthFunc(i.LEQUAL);break;case Ca:i.depthFunc(i.EQUAL);break;case Ra:i.depthFunc(i.GEQUAL);break;case Pa:i.depthFunc(i.GREATER);break;case Ia:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=kt}},setLocked:function(kt){Q=kt},setClear:function(kt){Zt!==kt&&(Wt&&(kt=1-kt),i.clearDepth(kt),Zt=kt)},reset:function(){Q=!1,ut=null,vt=null,Zt=null,Wt=!1}}}function s(){let Q=!1,Wt=null,ut=null,vt=null,Zt=null,kt=null,ee=null,be=null,We=null;return{setTest:function(Me){Q||(Me?rt(i.STENCIL_TEST):_t(i.STENCIL_TEST))},setMask:function(Me){Wt!==Me&&!Q&&(i.stencilMask(Me),Wt=Me)},setFunc:function(Me,sn,cn){(ut!==Me||vt!==sn||Zt!==cn)&&(i.stencilFunc(Me,sn,cn),ut=Me,vt=sn,Zt=cn)},setOp:function(Me,sn,cn){(kt!==Me||ee!==sn||be!==cn)&&(i.stencilOp(Me,sn,cn),kt=Me,ee=sn,be=cn)},setLocked:function(Me){Q=Me},setClear:function(Me){We!==Me&&(i.clearStencil(Me),We=Me)},reset:function(){Q=!1,Wt=null,ut=null,vt=null,Zt=null,kt=null,ee=null,be=null,We=null}}}const o=new e,r=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},d={},p=new WeakMap,u=[],g=null,x=!1,m=null,f=null,v=null,M=null,_=null,T=null,b=null,C=new he(0,0,0),R=0,y=!1,w=null,E=null,z=null,D=null,F=null;const B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,q=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=q>=1):W.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=q>=2);let ct=null,it={};const Mt=i.getParameter(i.SCISSOR_BOX),St=i.getParameter(i.VIEWPORT),xt=new Ue().fromArray(Mt),$=new Ue().fromArray(St);function et(Q,Wt,ut,vt){const Zt=new Uint8Array(4),kt=i.createTexture();i.bindTexture(Q,kt),i.texParameteri(Q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ee=0;ee<ut;ee++)Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?i.texImage3D(Wt,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,Zt):i.texImage2D(Wt+ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Zt);return kt}const ot={};ot[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),ot[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ot[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),rt(i.DEPTH_TEST),r.setFunc(Ds),ft(!1),It($c),rt(i.CULL_FACE),I(Ei);function rt(Q){h[Q]!==!0&&(i.enable(Q),h[Q]=!0)}function _t(Q){h[Q]!==!1&&(i.disable(Q),h[Q]=!1)}function wt(Q,Wt){return d[Q]!==Wt?(i.bindFramebuffer(Q,Wt),d[Q]=Wt,Q===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Wt),Q===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Wt),!0):!1}function mt(Q,Wt){let ut=u,vt=!1;if(Q){ut=p.get(Wt),ut===void 0&&(ut=[],p.set(Wt,ut));const Zt=Q.textures;if(ut.length!==Zt.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let kt=0,ee=Zt.length;kt<ee;kt++)ut[kt]=i.COLOR_ATTACHMENT0+kt;ut.length=Zt.length,vt=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,vt=!0);vt&&i.drawBuffers(ut)}function Ft(Q){return g!==Q?(i.useProgram(Q),g=Q,!0):!1}const Z={[Yi]:i.FUNC_ADD,[Nd]:i.FUNC_SUBTRACT,[Od]:i.FUNC_REVERSE_SUBTRACT};Z[Fd]=i.MIN,Z[Bd]=i.MAX;const nt={[kd]:i.ZERO,[Hd]:i.ONE,[Gd]:i.SRC_COLOR,[Sa]:i.SRC_ALPHA,[qd]:i.SRC_ALPHA_SATURATE,[Yd]:i.DST_COLOR,[Wd]:i.DST_ALPHA,[Vd]:i.ONE_MINUS_SRC_COLOR,[ba]:i.ONE_MINUS_SRC_ALPHA,[Zd]:i.ONE_MINUS_DST_COLOR,[Xd]:i.ONE_MINUS_DST_ALPHA,[$d]:i.CONSTANT_COLOR,[Kd]:i.ONE_MINUS_CONSTANT_COLOR,[jd]:i.CONSTANT_ALPHA,[Jd]:i.ONE_MINUS_CONSTANT_ALPHA};function I(Q,Wt,ut,vt,Zt,kt,ee,be,We,Me){if(Q===Ei){x===!0&&(_t(i.BLEND),x=!1);return}if(x===!1&&(rt(i.BLEND),x=!0),Q!==Ud){if(Q!==m||Me!==y){if((f!==Yi||_!==Yi)&&(i.blendEquation(i.FUNC_ADD),f=Yi,_=Yi),Me)switch(Q){case Cs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kc:i.blendFunc(i.ONE,i.ONE);break;case jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}else switch(Q){case Cs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}v=null,M=null,T=null,b=null,C.set(0,0,0),R=0,m=Q,y=Me}return}Zt=Zt||Wt,kt=kt||ut,ee=ee||vt,(Wt!==f||Zt!==_)&&(i.blendEquationSeparate(Z[Wt],Z[Zt]),f=Wt,_=Zt),(ut!==v||vt!==M||kt!==T||ee!==b)&&(i.blendFuncSeparate(nt[ut],nt[vt],nt[kt],nt[ee]),v=ut,M=vt,T=kt,b=ee),(be.equals(C)===!1||We!==R)&&(i.blendColor(be.r,be.g,be.b,We),C.copy(be),R=We),m=Q,y=!1}function Tt(Q,Wt){Q.side===Se?_t(i.CULL_FACE):rt(i.CULL_FACE);let ut=Q.side===Qe;Wt&&(ut=!ut),ft(ut),Q.blending===Cs&&Q.transparent===!1?I(Ei):I(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),r.setFunc(Q.depthFunc),r.setTest(Q.depthTest),r.setMask(Q.depthWrite),o.setMask(Q.colorWrite);const vt=Q.stencilWrite;a.setTest(vt),vt&&(a.setMask(Q.stencilWriteMask),a.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),a.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),Gt(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):_t(i.SAMPLE_ALPHA_TO_COVERAGE)}function ft(Q){w!==Q&&(Q?i.frontFace(i.CW):i.frontFace(i.CCW),w=Q)}function It(Q){Q!==zd?(rt(i.CULL_FACE),Q!==E&&(Q===$c?i.cullFace(i.BACK):Q===Dd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_t(i.CULL_FACE),E=Q}function bt(Q){Q!==z&&(k&&i.lineWidth(Q),z=Q)}function Gt(Q,Wt,ut){Q?(rt(i.POLYGON_OFFSET_FILL),(D!==Wt||F!==ut)&&(i.polygonOffset(Wt,ut),D=Wt,F=ut)):_t(i.POLYGON_OFFSET_FILL)}function Pt(Q){Q?rt(i.SCISSOR_TEST):_t(i.SCISSOR_TEST)}function L(Q){Q===void 0&&(Q=i.TEXTURE0+B-1),ct!==Q&&(i.activeTexture(Q),ct=Q)}function P(Q,Wt,ut){ut===void 0&&(ct===null?ut=i.TEXTURE0+B-1:ut=ct);let vt=it[ut];vt===void 0&&(vt={type:void 0,texture:void 0},it[ut]=vt),(vt.type!==Q||vt.texture!==Wt)&&(ct!==ut&&(i.activeTexture(ut),ct=ut),i.bindTexture(Q,Wt||ot[Q]),vt.type=Q,vt.texture=Wt)}function j(){const Q=it[ct];Q!==void 0&&Q.type!==void 0&&(i.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function st(){try{i.compressedTexImage2D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ht(){try{i.compressedTexImage3D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function at(){try{i.texSubImage2D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Dt(){try{i.texSubImage3D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function yt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Bt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function oe(){try{i.texStorage2D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Ct(){try{i.texStorage3D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Vt(){try{i.texImage2D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Qt(){try{i.texImage3D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function re(Q){xt.equals(Q)===!1&&(i.scissor(Q.x,Q.y,Q.z,Q.w),xt.copy(Q))}function Kt(Q){$.equals(Q)===!1&&(i.viewport(Q.x,Q.y,Q.z,Q.w),$.copy(Q))}function ge(Q,Wt){let ut=l.get(Wt);ut===void 0&&(ut=new WeakMap,l.set(Wt,ut));let vt=ut.get(Q);vt===void 0&&(vt=i.getUniformBlockIndex(Wt,Q.name),ut.set(Q,vt))}function le(Q,Wt){const vt=l.get(Wt).get(Q);c.get(Wt)!==vt&&(i.uniformBlockBinding(Wt,vt,Q.__bindingPointIndex),c.set(Wt,vt))}function de(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ct=null,it={},d={},p=new WeakMap,u=[],g=null,x=!1,m=null,f=null,v=null,M=null,_=null,T=null,b=null,C=new he(0,0,0),R=0,y=!1,w=null,E=null,z=null,D=null,F=null,xt.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:rt,disable:_t,bindFramebuffer:wt,drawBuffers:mt,useProgram:Ft,setBlending:I,setMaterial:Tt,setFlipSided:ft,setCullFace:It,setLineWidth:bt,setPolygonOffset:Gt,setScissorTest:Pt,activeTexture:L,bindTexture:P,unbindTexture:j,compressedTexImage2D:st,compressedTexImage3D:ht,texImage2D:Vt,texImage3D:Qt,updateUBOMapping:ge,uniformBlockBinding:le,texStorage2D:oe,texStorage3D:Ct,texSubImage2D:at,texSubImage3D:Dt,compressedTexSubImage2D:yt,compressedTexSubImage3D:Bt,scissor:re,viewport:Kt,reset:de}}function Xl(i,t,e,n){const s=Mg(n);switch(e){case zh:return i*t;case Uh:return i*t;case Nh:return i*t*2;case Tc:return i*t/s.components*s.byteLength;case Ac:return i*t/s.components*s.byteLength;case Oh:return i*t*2/s.components*s.byteLength;case Cc:return i*t*2/s.components*s.byteLength;case Dh:return i*t*3/s.components*s.byteLength;case Hn:return i*t*4/s.components*s.byteLength;case Rc:return i*t*4/s.components*s.byteLength;case hr:case dr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ur:case fr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Na:case Fa:return Math.max(i,16)*Math.max(t,8)/4;case Ua:case Oa:return Math.max(i,8)*Math.max(t,8)/2;case Ba:case ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Va:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Wa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Xa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ya:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Za:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case qa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case $a:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ja:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Qa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case tc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ec:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case pr:case nc:case ic:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Fh:case sc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case oc:case rc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Mg(i){switch(i){case di:case Ph:return{byteLength:1,components:1};case po:case Ih:case bo:return{byteLength:2,components:1};case bc:case Ec:return{byteLength:2,components:4};case ji:case Sc:case Zn:return{byteLength:4,components:1};case Lh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function wg(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pt,h=new WeakMap;let d;const p=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,P){return u?new OffscreenCanvas(L,P):mo("canvas")}function x(L,P,j){let st=1;const ht=Pt(L);if((ht.width>j||ht.height>j)&&(st=j/Math.max(ht.width,ht.height)),st<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const at=Math.floor(st*ht.width),Dt=Math.floor(st*ht.height);d===void 0&&(d=g(at,Dt));const yt=P?g(at,Dt):d;return yt.width=at,yt.height=Dt,yt.getContext("2d").drawImage(L,0,0,at,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+at+"x"+Dt+")."),yt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),L;return L}function m(L){return L.generateMipmaps}function f(L){i.generateMipmap(L)}function v(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(L,P,j,st,ht=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let at=P;if(P===i.RED&&(j===i.FLOAT&&(at=i.R32F),j===i.HALF_FLOAT&&(at=i.R16F),j===i.UNSIGNED_BYTE&&(at=i.R8)),P===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(at=i.R8UI),j===i.UNSIGNED_SHORT&&(at=i.R16UI),j===i.UNSIGNED_INT&&(at=i.R32UI),j===i.BYTE&&(at=i.R8I),j===i.SHORT&&(at=i.R16I),j===i.INT&&(at=i.R32I)),P===i.RG&&(j===i.FLOAT&&(at=i.RG32F),j===i.HALF_FLOAT&&(at=i.RG16F),j===i.UNSIGNED_BYTE&&(at=i.RG8)),P===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(at=i.RG8UI),j===i.UNSIGNED_SHORT&&(at=i.RG16UI),j===i.UNSIGNED_INT&&(at=i.RG32UI),j===i.BYTE&&(at=i.RG8I),j===i.SHORT&&(at=i.RG16I),j===i.INT&&(at=i.RG32I)),P===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(at=i.RGB8UI),j===i.UNSIGNED_SHORT&&(at=i.RGB16UI),j===i.UNSIGNED_INT&&(at=i.RGB32UI),j===i.BYTE&&(at=i.RGB8I),j===i.SHORT&&(at=i.RGB16I),j===i.INT&&(at=i.RGB32I)),P===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),j===i.UNSIGNED_INT&&(at=i.RGBA32UI),j===i.BYTE&&(at=i.RGBA8I),j===i.SHORT&&(at=i.RGBA16I),j===i.INT&&(at=i.RGBA32I)),P===i.RGB&&j===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),P===i.RGBA){const Dt=ht?Sr:Ee.getTransfer(st);j===i.FLOAT&&(at=i.RGBA32F),j===i.HALF_FLOAT&&(at=i.RGBA16F),j===i.UNSIGNED_BYTE&&(at=Dt===Le?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function _(L,P){let j;return L?P===null||P===ji||P===Os?j=i.DEPTH24_STENCIL8:P===Zn?j=i.DEPTH32F_STENCIL8:P===po&&(j=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===ji||P===Os?j=i.DEPTH_COMPONENT24:P===Zn?j=i.DEPTH_COMPONENT32F:P===po&&(j=i.DEPTH_COMPONENT16),j}function T(L,P){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Tn&&L.minFilter!==Yn?Math.log2(Math.max(P.width,P.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?P.mipmaps.length:1}function b(L){const P=L.target;P.removeEventListener("dispose",b),R(P),P.isVideoTexture&&h.delete(P)}function C(L){const P=L.target;P.removeEventListener("dispose",C),w(P)}function R(L){const P=n.get(L);if(P.__webglInit===void 0)return;const j=L.source,st=p.get(j);if(st){const ht=st[P.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&y(L),Object.keys(st).length===0&&p.delete(j)}n.remove(L)}function y(L){const P=n.get(L);i.deleteTexture(P.__webglTexture);const j=L.source,st=p.get(j);delete st[P.__cacheKey],r.memory.textures--}function w(L){const P=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(P.__webglFramebuffer[st]))for(let ht=0;ht<P.__webglFramebuffer[st].length;ht++)i.deleteFramebuffer(P.__webglFramebuffer[st][ht]);else i.deleteFramebuffer(P.__webglFramebuffer[st]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[st])}else{if(Array.isArray(P.__webglFramebuffer))for(let st=0;st<P.__webglFramebuffer.length;st++)i.deleteFramebuffer(P.__webglFramebuffer[st]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let st=0;st<P.__webglColorRenderbuffer.length;st++)P.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[st]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}const j=L.textures;for(let st=0,ht=j.length;st<ht;st++){const at=n.get(j[st]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),r.memory.textures--),n.remove(j[st])}n.remove(L)}let E=0;function z(){E=0}function D(){const L=E;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),E+=1,L}function F(L){const P=[];return P.push(L.wrapS),P.push(L.wrapT),P.push(L.wrapR||0),P.push(L.magFilter),P.push(L.minFilter),P.push(L.anisotropy),P.push(L.internalFormat),P.push(L.format),P.push(L.type),P.push(L.generateMipmaps),P.push(L.premultiplyAlpha),P.push(L.flipY),P.push(L.unpackAlignment),P.push(L.colorSpace),P.join()}function B(L,P){const j=n.get(L);if(L.isVideoTexture&&bt(L),L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){const st=L.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(j,L,P);return}}e.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+P)}function k(L,P){const j=n.get(L);if(L.version>0&&j.__version!==L.version){$(j,L,P);return}e.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+P)}function q(L,P){const j=n.get(L);if(L.version>0&&j.__version!==L.version){$(j,L,P);return}e.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+P)}function W(L,P){const j=n.get(L);if(L.version>0&&j.__version!==L.version){et(j,L,P);return}e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+P)}const ct={[Ke]:i.REPEAT,[yi]:i.CLAMP_TO_EDGE,[Da]:i.MIRRORED_REPEAT},it={[Tn]:i.NEAREST,[au]:i.NEAREST_MIPMAP_NEAREST,[Po]:i.NEAREST_MIPMAP_LINEAR,[Yn]:i.LINEAR,[Lr]:i.LINEAR_MIPMAP_NEAREST,[qi]:i.LINEAR_MIPMAP_LINEAR},Mt={[du]:i.NEVER,[xu]:i.ALWAYS,[uu]:i.LESS,[kh]:i.LEQUAL,[fu]:i.EQUAL,[gu]:i.GEQUAL,[pu]:i.GREATER,[mu]:i.NOTEQUAL};function St(L,P){if(P.type===Zn&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===Yn||P.magFilter===Lr||P.magFilter===Po||P.magFilter===qi||P.minFilter===Yn||P.minFilter===Lr||P.minFilter===Po||P.minFilter===qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,ct[P.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,ct[P.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,ct[P.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,it[P.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,it[P.minFilter]),P.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Mt[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Tn||P.minFilter!==Po&&P.minFilter!==qi||P.type===Zn&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){const j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function xt(L,P){let j=!1;L.__webglInit===void 0&&(L.__webglInit=!0,P.addEventListener("dispose",b));const st=P.source;let ht=p.get(st);ht===void 0&&(ht={},p.set(st,ht));const at=F(P);if(at!==L.__cacheKey){ht[at]===void 0&&(ht[at]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,j=!0),ht[at].usedTimes++;const Dt=ht[L.__cacheKey];Dt!==void 0&&(ht[L.__cacheKey].usedTimes--,Dt.usedTimes===0&&y(P)),L.__cacheKey=at,L.__webglTexture=ht[at].texture}return j}function $(L,P,j){let st=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(st=i.TEXTURE_3D);const ht=xt(L,P),at=P.source;e.bindTexture(st,L.__webglTexture,i.TEXTURE0+j);const Dt=n.get(at);if(at.version!==Dt.__version||ht===!0){e.activeTexture(i.TEXTURE0+j);const yt=Ee.getPrimaries(Ee.workingColorSpace),Bt=P.colorSpace===wi?null:Ee.getPrimaries(P.colorSpace),oe=P.colorSpace===wi||yt===Bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let Ct=x(P.image,!1,s.maxTextureSize);Ct=Gt(P,Ct);const Vt=o.convert(P.format,P.colorSpace),Qt=o.convert(P.type);let re=M(P.internalFormat,Vt,Qt,P.colorSpace,P.isVideoTexture);St(st,P);let Kt;const ge=P.mipmaps,le=P.isVideoTexture!==!0,de=Dt.__version===void 0||ht===!0,Q=at.dataReady,Wt=T(P,Ct);if(P.isDepthTexture)re=_(P.format===Fs,P.type),de&&(le?e.texStorage2D(i.TEXTURE_2D,1,re,Ct.width,Ct.height):e.texImage2D(i.TEXTURE_2D,0,re,Ct.width,Ct.height,0,Vt,Qt,null));else if(P.isDataTexture)if(ge.length>0){le&&de&&e.texStorage2D(i.TEXTURE_2D,Wt,re,ge[0].width,ge[0].height);for(let ut=0,vt=ge.length;ut<vt;ut++)Kt=ge[ut],le?Q&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Kt.width,Kt.height,Vt,Qt,Kt.data):e.texImage2D(i.TEXTURE_2D,ut,re,Kt.width,Kt.height,0,Vt,Qt,Kt.data);P.generateMipmaps=!1}else le?(de&&e.texStorage2D(i.TEXTURE_2D,Wt,re,Ct.width,Ct.height),Q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct.width,Ct.height,Vt,Qt,Ct.data)):e.texImage2D(i.TEXTURE_2D,0,re,Ct.width,Ct.height,0,Vt,Qt,Ct.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){le&&de&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,re,ge[0].width,ge[0].height,Ct.depth);for(let ut=0,vt=ge.length;ut<vt;ut++)if(Kt=ge[ut],P.format!==Hn)if(Vt!==null)if(le){if(Q)if(P.layerUpdates.size>0){const Zt=Xl(Kt.width,Kt.height,P.format,P.type);for(const kt of P.layerUpdates){const ee=Kt.data.subarray(kt*Zt/Kt.data.BYTES_PER_ELEMENT,(kt+1)*Zt/Kt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,kt,Kt.width,Kt.height,1,Vt,ee)}P.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,Kt.width,Kt.height,Ct.depth,Vt,Kt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,re,Kt.width,Kt.height,Ct.depth,0,Kt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Q&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,Kt.width,Kt.height,Ct.depth,Vt,Qt,Kt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,re,Kt.width,Kt.height,Ct.depth,0,Vt,Qt,Kt.data)}else{le&&de&&e.texStorage2D(i.TEXTURE_2D,Wt,re,ge[0].width,ge[0].height);for(let ut=0,vt=ge.length;ut<vt;ut++)Kt=ge[ut],P.format!==Hn?Vt!==null?le?Q&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,Kt.width,Kt.height,Vt,Kt.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,re,Kt.width,Kt.height,0,Kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Q&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Kt.width,Kt.height,Vt,Qt,Kt.data):e.texImage2D(i.TEXTURE_2D,ut,re,Kt.width,Kt.height,0,Vt,Qt,Kt.data)}else if(P.isDataArrayTexture)if(le){if(de&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,re,Ct.width,Ct.height,Ct.depth),Q)if(P.layerUpdates.size>0){const ut=Xl(Ct.width,Ct.height,P.format,P.type);for(const vt of P.layerUpdates){const Zt=Ct.data.subarray(vt*ut/Ct.data.BYTES_PER_ELEMENT,(vt+1)*ut/Ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,vt,Ct.width,Ct.height,1,Vt,Qt,Zt)}P.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ct.width,Ct.height,Ct.depth,Vt,Qt,Ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,re,Ct.width,Ct.height,Ct.depth,0,Vt,Qt,Ct.data);else if(P.isData3DTexture)le?(de&&e.texStorage3D(i.TEXTURE_3D,Wt,re,Ct.width,Ct.height,Ct.depth),Q&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ct.width,Ct.height,Ct.depth,Vt,Qt,Ct.data)):e.texImage3D(i.TEXTURE_3D,0,re,Ct.width,Ct.height,Ct.depth,0,Vt,Qt,Ct.data);else if(P.isFramebufferTexture){if(de)if(le)e.texStorage2D(i.TEXTURE_2D,Wt,re,Ct.width,Ct.height);else{let ut=Ct.width,vt=Ct.height;for(let Zt=0;Zt<Wt;Zt++)e.texImage2D(i.TEXTURE_2D,Zt,re,ut,vt,0,Vt,Qt,null),ut>>=1,vt>>=1}}else if(ge.length>0){if(le&&de){const ut=Pt(ge[0]);e.texStorage2D(i.TEXTURE_2D,Wt,re,ut.width,ut.height)}for(let ut=0,vt=ge.length;ut<vt;ut++)Kt=ge[ut],le?Q&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Vt,Qt,Kt):e.texImage2D(i.TEXTURE_2D,ut,re,Vt,Qt,Kt);P.generateMipmaps=!1}else if(le){if(de){const ut=Pt(Ct);e.texStorage2D(i.TEXTURE_2D,Wt,re,ut.width,ut.height)}Q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Vt,Qt,Ct)}else e.texImage2D(i.TEXTURE_2D,0,re,Vt,Qt,Ct);m(P)&&f(st),Dt.__version=at.version,P.onUpdate&&P.onUpdate(P)}L.__version=P.version}function et(L,P,j){if(P.image.length!==6)return;const st=xt(L,P),ht=P.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+j);const at=n.get(ht);if(ht.version!==at.__version||st===!0){e.activeTexture(i.TEXTURE0+j);const Dt=Ee.getPrimaries(Ee.workingColorSpace),yt=P.colorSpace===wi?null:Ee.getPrimaries(P.colorSpace),Bt=P.colorSpace===wi||Dt===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);const oe=P.isCompressedTexture||P.image[0].isCompressedTexture,Ct=P.image[0]&&P.image[0].isDataTexture,Vt=[];for(let vt=0;vt<6;vt++)!oe&&!Ct?Vt[vt]=x(P.image[vt],!0,s.maxCubemapSize):Vt[vt]=Ct?P.image[vt].image:P.image[vt],Vt[vt]=Gt(P,Vt[vt]);const Qt=Vt[0],re=o.convert(P.format,P.colorSpace),Kt=o.convert(P.type),ge=M(P.internalFormat,re,Kt,P.colorSpace),le=P.isVideoTexture!==!0,de=at.__version===void 0||st===!0,Q=ht.dataReady;let Wt=T(P,Qt);St(i.TEXTURE_CUBE_MAP,P);let ut;if(oe){le&&de&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,ge,Qt.width,Qt.height);for(let vt=0;vt<6;vt++){ut=Vt[vt].mipmaps;for(let Zt=0;Zt<ut.length;Zt++){const kt=ut[Zt];P.format!==Hn?re!==null?le?Q&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Zt,0,0,kt.width,kt.height,re,kt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Zt,ge,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):le?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Zt,0,0,kt.width,kt.height,re,Kt,kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Zt,ge,kt.width,kt.height,0,re,Kt,kt.data)}}}else{if(ut=P.mipmaps,le&&de){ut.length>0&&Wt++;const vt=Pt(Vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,ge,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(Ct){le?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Vt[vt].width,Vt[vt].height,re,Kt,Vt[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ge,Vt[vt].width,Vt[vt].height,0,re,Kt,Vt[vt].data);for(let Zt=0;Zt<ut.length;Zt++){const ee=ut[Zt].image[vt].image;le?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Zt+1,0,0,ee.width,ee.height,re,Kt,ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Zt+1,ge,ee.width,ee.height,0,re,Kt,ee.data)}}else{le?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,re,Kt,Vt[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ge,re,Kt,Vt[vt]);for(let Zt=0;Zt<ut.length;Zt++){const kt=ut[Zt];le?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Zt+1,0,0,re,Kt,kt.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Zt+1,ge,re,Kt,kt.image[vt])}}}m(P)&&f(i.TEXTURE_CUBE_MAP),at.__version=ht.version,P.onUpdate&&P.onUpdate(P)}L.__version=P.version}function ot(L,P,j,st,ht,at){const Dt=o.convert(j.format,j.colorSpace),yt=o.convert(j.type),Bt=M(j.internalFormat,Dt,yt,j.colorSpace),oe=n.get(P),Ct=n.get(j);if(Ct.__renderTarget=P,!oe.__hasExternalTextures){const Vt=Math.max(1,P.width>>at),Qt=Math.max(1,P.height>>at);ht===i.TEXTURE_3D||ht===i.TEXTURE_2D_ARRAY?e.texImage3D(ht,at,Bt,Vt,Qt,P.depth,0,Dt,yt,null):e.texImage2D(ht,at,Bt,Vt,Qt,0,Dt,yt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),It(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,ht,Ct.__webglTexture,0,ft(P)):(ht===i.TEXTURE_2D||ht>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,ht,Ct.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(L,P,j){if(i.bindRenderbuffer(i.RENDERBUFFER,L),P.depthBuffer){const st=P.depthTexture,ht=st&&st.isDepthTexture?st.type:null,at=_(P.stencilBuffer,ht),Dt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=ft(P);It(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,at,P.width,P.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,at,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,at,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,L)}else{const st=P.textures;for(let ht=0;ht<st.length;ht++){const at=st[ht],Dt=o.convert(at.format,at.colorSpace),yt=o.convert(at.type),Bt=M(at.internalFormat,Dt,yt,at.colorSpace),oe=ft(P);j&&It(P)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,Bt,P.width,P.height):It(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,Bt,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,Bt,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _t(L,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const st=n.get(P.depthTexture);st.__renderTarget=P,(!st.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),B(P.depthTexture,0);const ht=st.__webglTexture,at=ft(P);if(P.depthTexture.format===Rs)It(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ht,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ht,0);else if(P.depthTexture.format===Fs)It(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ht,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ht,0);else throw new Error("Unknown depthTexture format")}function wt(L){const P=n.get(L),j=L.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==L.depthTexture){const st=L.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),st){const ht=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,st.removeEventListener("dispose",ht)};st.addEventListener("dispose",ht),P.__depthDisposeCallback=ht}P.__boundDepthTexture=st}if(L.depthTexture&&!P.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");_t(P.__webglFramebuffer,L)}else if(j){P.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[st]),P.__webglDepthbuffer[st]===void 0)P.__webglDepthbuffer[st]=i.createRenderbuffer(),rt(P.__webglDepthbuffer[st],L,!1);else{const ht=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=P.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,at)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),rt(P.__webglDepthbuffer,L,!1);else{const st=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,ht)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(L,P,j){const st=n.get(L);P!==void 0&&ot(st.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&wt(L)}function Ft(L){const P=L.texture,j=n.get(L),st=n.get(P);L.addEventListener("dispose",C);const ht=L.textures,at=L.isWebGLCubeRenderTarget===!0,Dt=ht.length>1;if(Dt||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=P.version,r.memory.textures++),at){j.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(P.mipmaps&&P.mipmaps.length>0){j.__webglFramebuffer[yt]=[];for(let Bt=0;Bt<P.mipmaps.length;Bt++)j.__webglFramebuffer[yt][Bt]=i.createFramebuffer()}else j.__webglFramebuffer[yt]=i.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){j.__webglFramebuffer=[];for(let yt=0;yt<P.mipmaps.length;yt++)j.__webglFramebuffer[yt]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let yt=0,Bt=ht.length;yt<Bt;yt++){const oe=n.get(ht[yt]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),r.memory.textures++)}if(L.samples>0&&It(L)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let yt=0;yt<ht.length;yt++){const Bt=ht[yt];j.__webglColorRenderbuffer[yt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[yt]);const oe=o.convert(Bt.format,Bt.colorSpace),Ct=o.convert(Bt.type),Vt=M(Bt.internalFormat,oe,Ct,Bt.colorSpace,L.isXRRenderTarget===!0),Qt=ft(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt,Vt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,j.__webglColorRenderbuffer[yt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),rt(j.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),St(i.TEXTURE_CUBE_MAP,P);for(let yt=0;yt<6;yt++)if(P.mipmaps&&P.mipmaps.length>0)for(let Bt=0;Bt<P.mipmaps.length;Bt++)ot(j.__webglFramebuffer[yt][Bt],L,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Bt);else ot(j.__webglFramebuffer[yt],L,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);m(P)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let yt=0,Bt=ht.length;yt<Bt;yt++){const oe=ht[yt],Ct=n.get(oe);e.bindTexture(i.TEXTURE_2D,Ct.__webglTexture),St(i.TEXTURE_2D,oe),ot(j.__webglFramebuffer,L,oe,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,0),m(oe)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let yt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(yt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(yt,st.__webglTexture),St(yt,P),P.mipmaps&&P.mipmaps.length>0)for(let Bt=0;Bt<P.mipmaps.length;Bt++)ot(j.__webglFramebuffer[Bt],L,P,i.COLOR_ATTACHMENT0,yt,Bt);else ot(j.__webglFramebuffer,L,P,i.COLOR_ATTACHMENT0,yt,0);m(P)&&f(yt),e.unbindTexture()}L.depthBuffer&&wt(L)}function Z(L){const P=L.textures;for(let j=0,st=P.length;j<st;j++){const ht=P[j];if(m(ht)){const at=v(L),Dt=n.get(ht).__webglTexture;e.bindTexture(at,Dt),f(at),e.unbindTexture()}}}const nt=[],I=[];function Tt(L){if(L.samples>0){if(It(L)===!1){const P=L.textures,j=L.width,st=L.height;let ht=i.COLOR_BUFFER_BIT;const at=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(L),yt=P.length>1;if(yt)for(let Bt=0;Bt<P.length;Bt++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Bt=0;Bt<P.length;Bt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ht|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ht|=i.STENCIL_BUFFER_BIT)),yt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Bt]);const oe=n.get(P[Bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,oe,0)}i.blitFramebuffer(0,0,j,st,0,0,j,st,ht,i.NEAREST),c===!0&&(nt.length=0,I.length=0,nt.push(i.COLOR_ATTACHMENT0+Bt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(nt.push(at),I.push(at),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),yt)for(let Bt=0;Bt<P.length;Bt++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Bt]);const oe=n.get(P[Bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,oe,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const P=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function ft(L){return Math.min(s.maxSamples,L.samples)}function It(L){const P=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function bt(L){const P=r.render.frame;h.get(L)!==P&&(h.set(L,P),L.update())}function Gt(L,P){const j=L.colorSpace,st=L.format,ht=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||j!==Gs&&j!==wi&&(Ee.getTransfer(j)===Le?(st!==Hn||ht!==di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),P}function Pt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=z,this.setTexture2D=B,this.setTexture2DArray=k,this.setTexture3D=q,this.setTextureCube=W,this.rebindTextures=mt,this.setupRenderTarget=Ft,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=It}function yg(i,t){function e(n,s=wi){let o;const r=Ee.getTransfer(s);if(n===di)return i.UNSIGNED_BYTE;if(n===bc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ec)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Lh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ph)return i.BYTE;if(n===Ih)return i.SHORT;if(n===po)return i.UNSIGNED_SHORT;if(n===Sc)return i.INT;if(n===ji)return i.UNSIGNED_INT;if(n===Zn)return i.FLOAT;if(n===bo)return i.HALF_FLOAT;if(n===zh)return i.ALPHA;if(n===Dh)return i.RGB;if(n===Hn)return i.RGBA;if(n===Uh)return i.LUMINANCE;if(n===Nh)return i.LUMINANCE_ALPHA;if(n===Rs)return i.DEPTH_COMPONENT;if(n===Fs)return i.DEPTH_STENCIL;if(n===Tc)return i.RED;if(n===Ac)return i.RED_INTEGER;if(n===Oh)return i.RG;if(n===Cc)return i.RG_INTEGER;if(n===Rc)return i.RGBA_INTEGER;if(n===hr||n===dr||n===ur||n===fr)if(r===Le)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===hr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===dr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ur)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===hr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===dr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ur)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ua||n===Na||n===Oa||n===Fa)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Ua)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Na)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Oa)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fa)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ba||n===ka||n===Ha)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Ba||n===ka)return r===Le?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Ha)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ga||n===Va||n===Wa||n===Xa||n===Ya||n===Za||n===qa||n===$a||n===Ka||n===ja||n===Ja||n===Qa||n===tc||n===ec)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Ga)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Va)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wa)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xa)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ya)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Za)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qa)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$a)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ka)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ja)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ja)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qa)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===tc)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ec)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pr||n===nc||n===ic)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===pr)return r===Le?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ic)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fh||n===sc||n===oc||n===rc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===pr)return o.COMPRESSED_RED_RGTC1_EXT;if(n===sc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Sg extends Sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class te extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}}const bg={type:"move"};class aa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),f=this._getHandJoint(l,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],p=h.position.distanceTo(d.position),u=.02,g=.005;l.inputState.pinching&&p>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(bg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new te;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Eg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tg=`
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

}`;class Ag{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new hn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ui({vertexShader:Eg,fragmentShader:Tg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new S(new an(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Cg extends Vs{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,h=null,d=null,p=null,u=null,g=null;const x=new Ag,m=e.getContextAttributes();let f=null,v=null;const M=[],_=[],T=new pt;let b=null;const C=new Sn;C.viewport=new Ue;const R=new Sn;R.viewport=new Ue;const y=[C,R],w=new Sg;let E=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let et=M[$];return et===void 0&&(et=new aa,M[$]=et),et.getTargetRaySpace()},this.getControllerGrip=function($){let et=M[$];return et===void 0&&(et=new aa,M[$]=et),et.getGripSpace()},this.getHand=function($){let et=M[$];return et===void 0&&(et=new aa,M[$]=et),et.getHandSpace()};function D($){const et=_.indexOf($.inputSource);if(et===-1)return;const ot=M[et];ot!==void 0&&(ot.update($.inputSource,$.frame,l||r),ot.dispatchEvent({type:$.type,data:$.inputSource}))}function F(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",B);for(let $=0;$<M.length;$++){const et=_[$];et!==null&&(_[$]=null,M[$].disconnect(et))}E=null,z=null,x.reset(),t.setRenderTarget(f),u=null,p=null,d=null,s=null,v=null,xt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",F),s.addEventListener("inputsourceschange",B),m.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0){const et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};u=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new Ji(u.framebufferWidth,u.framebufferHeight,{format:Hn,type:di,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let et=null,ot=null,rt=null;m.depth&&(rt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=m.stencil?Fs:Rs,ot=m.stencil?Os:ji);const _t={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:o};d=new XRWebGLBinding(s,e),p=d.createProjectionLayer(_t),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),v=new Ji(p.textureWidth,p.textureHeight,{format:Hn,type:di,depthTexture:new Qh(p.textureWidth,p.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),xt.setContext(s),xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function B($){for(let et=0;et<$.removed.length;et++){const ot=$.removed[et],rt=_.indexOf(ot);rt>=0&&(_[rt]=null,M[rt].disconnect(ot))}for(let et=0;et<$.added.length;et++){const ot=$.added[et];let rt=_.indexOf(ot);if(rt===-1){for(let wt=0;wt<M.length;wt++)if(wt>=_.length){_.push(ot),rt=wt;break}else if(_[wt]===null){_[wt]=ot,rt=wt;break}if(rt===-1)break}const _t=M[rt];_t&&_t.connect(ot)}}const k=new Y,q=new Y;function W($,et,ot){k.setFromMatrixPosition(et.matrixWorld),q.setFromMatrixPosition(ot.matrixWorld);const rt=k.distanceTo(q),_t=et.projectionMatrix.elements,wt=ot.projectionMatrix.elements,mt=_t[14]/(_t[10]-1),Ft=_t[14]/(_t[10]+1),Z=(_t[9]+1)/_t[5],nt=(_t[9]-1)/_t[5],I=(_t[8]-1)/_t[0],Tt=(wt[8]+1)/wt[0],ft=mt*I,It=mt*Tt,bt=rt/(-I+Tt),Gt=bt*-I;if(et.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Gt),$.translateZ(bt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),_t[10]===-1)$.projectionMatrix.copy(et.projectionMatrix),$.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const Pt=mt+bt,L=Ft+bt,P=ft-Gt,j=It+(rt-Gt),st=Z*Ft/L*Pt,ht=nt*Ft/L*Pt;$.projectionMatrix.makePerspective(P,j,st,ht,Pt,L),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ct($,et){et===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(et.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let et=$.near,ot=$.far;x.texture!==null&&(x.depthNear>0&&(et=x.depthNear),x.depthFar>0&&(ot=x.depthFar)),w.near=R.near=C.near=et,w.far=R.far=C.far=ot,(E!==w.near||z!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),E=w.near,z=w.far),C.layers.mask=$.layers.mask|2,R.layers.mask=$.layers.mask|4,w.layers.mask=C.layers.mask|R.layers.mask;const rt=$.parent,_t=w.cameras;ct(w,rt);for(let wt=0;wt<_t.length;wt++)ct(_t[wt],rt);_t.length===2?W(w,C,R):w.projectionMatrix.copy(C.projectionMatrix),it($,w,rt)};function it($,et,ot){ot===null?$.matrix.copy(et.matrixWorld):($.matrix.copy(ot.matrixWorld),$.matrix.invert(),$.matrix.multiply(et.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(et.projectionMatrix),$.projectionMatrixInverse.copy(et.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=cc*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(p===null&&u===null))return c},this.setFoveation=function($){c=$,p!==null&&(p.fixedFoveation=$),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=$)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(w)};let Mt=null;function St($,et){if(h=et.getViewerPose(l||r),g=et,h!==null){const ot=h.views;u!==null&&(t.setRenderTargetFramebuffer(v,u.framebuffer),t.setRenderTarget(v));let rt=!1;ot.length!==w.cameras.length&&(w.cameras.length=0,rt=!0);for(let wt=0;wt<ot.length;wt++){const mt=ot[wt];let Ft=null;if(u!==null)Ft=u.getViewport(mt);else{const nt=d.getViewSubImage(p,mt);Ft=nt.viewport,wt===0&&(t.setRenderTargetTextures(v,nt.colorTexture,p.ignoreDepthValues?void 0:nt.depthStencilTexture),t.setRenderTarget(v))}let Z=y[wt];Z===void 0&&(Z=new Sn,Z.layers.enable(wt),Z.viewport=new Ue,y[wt]=Z),Z.matrix.fromArray(mt.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(mt.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(Ft.x,Ft.y,Ft.width,Ft.height),wt===0&&(w.matrix.copy(Z.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),rt===!0&&w.cameras.push(Z)}const _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")){const wt=d.getDepthInformation(ot[0]);wt&&wt.isValid&&wt.texture&&x.init(t,wt,s.renderState)}}for(let ot=0;ot<M.length;ot++){const rt=_[ot],_t=M[ot];rt!==null&&_t!==void 0&&_t.update(rt,et,l||r)}Mt&&Mt($,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}const xt=new jh;xt.setAnimationLoop(St),this.setAnimationLoop=function($){Mt=$},this.dispose=function(){}}}const Vi=new jn,Rg=new Pe;function Pg(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,qh(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,v,M,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?o(m,f):f.isMeshToonMaterial?(o(m,f),d(m,f)):f.isMeshPhongMaterial?(o(m,f),h(m,f)):f.isMeshStandardMaterial?(o(m,f),p(m,f),f.isMeshPhysicalMaterial&&u(m,f,_)):f.isMeshMatcapMaterial?(o(m,f),g(m,f)):f.isMeshDepthMaterial?o(m,f):f.isMeshDistanceMaterial?(o(m,f),x(m,f)):f.isMeshNormalMaterial?o(m,f):f.isLineBasicMaterial?(r(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,v,M):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function o(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Qe&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Qe&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const v=t.get(f),M=v.envMap,_=v.envMapRotation;M&&(m.envMap.value=M,Vi.copy(_),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),m.envMapRotation.value.setFromMatrix4(Rg.makeRotationFromEuler(Vi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function r(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,v,M){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*v,m.scale.value=M*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function p(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function u(m,f,v){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Qe&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){const v=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ig(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,M){const _=M.program;n.uniformBlockBinding(v,_)}function l(v,M){let _=s[v.id];_===void 0&&(g(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",m));const T=M.program;n.updateUBOMapping(v,T);const b=t.render.frame;o[v.id]!==b&&(p(v),o[v.id]=b)}function h(v){const M=d();v.__bindingPointIndex=M;const _=i.createBuffer(),T=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,T,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function d(){for(let v=0;v<a;v++)if(r.indexOf(v)===-1)return r.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(v){const M=s[v.id],_=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,C=_.length;b<C;b++){const R=Array.isArray(_[b])?_[b]:[_[b]];for(let y=0,w=R.length;y<w;y++){const E=R[y];if(u(E,b,y,T)===!0){const z=E.__offset,D=Array.isArray(E.value)?E.value:[E.value];let F=0;for(let B=0;B<D.length;B++){const k=D[B],q=x(k);typeof k=="number"||typeof k=="boolean"?(E.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,z+F,E.__data)):k.isMatrix3?(E.__data[0]=k.elements[0],E.__data[1]=k.elements[1],E.__data[2]=k.elements[2],E.__data[3]=0,E.__data[4]=k.elements[3],E.__data[5]=k.elements[4],E.__data[6]=k.elements[5],E.__data[7]=0,E.__data[8]=k.elements[6],E.__data[9]=k.elements[7],E.__data[10]=k.elements[8],E.__data[11]=0):(k.toArray(E.__data,F),F+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,M,_,T){const b=v.value,C=M+"_"+_;if(T[C]===void 0)return typeof b=="number"||typeof b=="boolean"?T[C]=b:T[C]=b.clone(),!0;{const R=T[C];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return T[C]=b,!0}else if(R.equals(b)===!1)return R.copy(b),!0}return!1}function g(v){const M=v.uniforms;let _=0;const T=16;for(let C=0,R=M.length;C<R;C++){const y=Array.isArray(M[C])?M[C]:[M[C]];for(let w=0,E=y.length;w<E;w++){const z=y[w],D=Array.isArray(z.value)?z.value:[z.value];for(let F=0,B=D.length;F<B;F++){const k=D[F],q=x(k),W=_%T,ct=W%q.boundary,it=W+ct;_+=ct,it!==0&&T-it<q.storage&&(_+=T-it),z.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=_,_+=q.storage}}}const b=_%T;return b>0&&(_+=T-b),v.__size=_,v.__cache={},this}function x(v){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function m(v){const M=v.target;M.removeEventListener("dispose",m);const _=r.indexOf(M.__bindingPointIndex);r.splice(_,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete o[M.id]}function f(){for(const v in s)i.deleteBuffer(s[v]);r=[],s={},o={}}return{bind:c,update:l,dispose:f}}class Lg{constructor(t={}){const{canvas:e=vu(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=r;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,f=null;const v=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ve,this.toneMapping=Ti,this.toneMappingExposure=1;const _=this;let T=!1,b=0,C=0,R=null,y=-1,w=null;const E=new Ue,z=new Ue;let D=null;const F=new he(0);let B=0,k=e.width,q=e.height,W=1,ct=null,it=null;const Mt=new Ue(0,0,k,q),St=new Ue(0,0,k,q);let xt=!1;const $=new Ic;let et=!1,ot=!1;const rt=new Pe,_t=new Pe,wt=new Y,mt=new Ue,Ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Z=!1;function nt(){return R===null?W:1}let I=n;function Tt(A,H){return e.getContext(A,H)}try{const A={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${yc}`),e.addEventListener("webglcontextlost",vt,!1),e.addEventListener("webglcontextrestored",Zt,!1),e.addEventListener("webglcontextcreationerror",kt,!1),I===null){const H="webgl2";if(I=Tt(H,A),I===null)throw Tt(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ft,It,bt,Gt,Pt,L,P,j,st,ht,at,Dt,yt,Bt,oe,Ct,Vt,Qt,re,Kt,ge,le,de,Q;function Wt(){ft=new O0(I),ft.init(),le=new yg(I,ft),It=new I0(I,ft,t,le),bt=new vg(I,ft),It.reverseDepthBuffer&&p&&bt.buffers.depth.setReversed(!0),Gt=new k0(I),Pt=new sg,L=new wg(I,ft,bt,Pt,It,le,Gt),P=new z0(_),j=new N0(_),st=new Yu(I),de=new R0(I,st),ht=new F0(I,st,Gt,de),at=new G0(I,ht,st,Gt),re=new H0(I,It,L),Ct=new L0(Pt),Dt=new ig(_,P,j,ft,It,de,Ct),yt=new Pg(_,Pt),Bt=new rg,oe=new ug(ft),Qt=new C0(_,P,j,bt,at,u,c),Vt=new xg(_,at,It),Q=new Ig(I,Gt,It,bt),Kt=new P0(I,ft,Gt),ge=new B0(I,ft,Gt),Gt.programs=Dt.programs,_.capabilities=It,_.extensions=ft,_.properties=Pt,_.renderLists=Bt,_.shadowMap=Vt,_.state=bt,_.info=Gt}Wt();const ut=new Cg(_,I);this.xr=ut,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const A=ft.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ft.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(A){A!==void 0&&(W=A,this.setSize(k,q,!1))},this.getSize=function(A){return A.set(k,q)},this.setSize=function(A,H,K=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=A,q=H,e.width=Math.floor(A*W),e.height=Math.floor(H*W),K===!0&&(e.style.width=A+"px",e.style.height=H+"px"),this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(k*W,q*W).floor()},this.setDrawingBufferSize=function(A,H,K){k=A,q=H,W=K,e.width=Math.floor(A*K),e.height=Math.floor(H*K),this.setViewport(0,0,A,H)},this.getCurrentViewport=function(A){return A.copy(E)},this.getViewport=function(A){return A.copy(Mt)},this.setViewport=function(A,H,K,J){A.isVector4?Mt.set(A.x,A.y,A.z,A.w):Mt.set(A,H,K,J),bt.viewport(E.copy(Mt).multiplyScalar(W).round())},this.getScissor=function(A){return A.copy(St)},this.setScissor=function(A,H,K,J){A.isVector4?St.set(A.x,A.y,A.z,A.w):St.set(A,H,K,J),bt.scissor(z.copy(St).multiplyScalar(W).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(A){bt.setScissorTest(xt=A)},this.setOpaqueSort=function(A){ct=A},this.setTransparentSort=function(A){it=A},this.getClearColor=function(A){return A.copy(Qt.getClearColor())},this.setClearColor=function(){Qt.setClearColor.apply(Qt,arguments)},this.getClearAlpha=function(){return Qt.getClearAlpha()},this.setClearAlpha=function(){Qt.setClearAlpha.apply(Qt,arguments)},this.clear=function(A=!0,H=!0,K=!0){let J=0;if(A){let X=!1;if(R!==null){const gt=R.texture.format;X=gt===Rc||gt===Cc||gt===Ac}if(X){const gt=R.texture.type,Rt=gt===di||gt===ji||gt===po||gt===Os||gt===bc||gt===Ec,Et=Qt.getClearColor(),At=Qt.getClearAlpha(),Ot=Et.r,Yt=Et.g,Ut=Et.b;Rt?(g[0]=Ot,g[1]=Yt,g[2]=Ut,g[3]=At,I.clearBufferuiv(I.COLOR,0,g)):(x[0]=Ot,x[1]=Yt,x[2]=Ut,x[3]=At,I.clearBufferiv(I.COLOR,0,x))}else J|=I.COLOR_BUFFER_BIT}H&&(J|=I.DEPTH_BUFFER_BIT),K&&(J|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",vt,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",kt,!1),Bt.dispose(),oe.dispose(),Pt.dispose(),P.dispose(),j.dispose(),at.dispose(),de.dispose(),Q.dispose(),Dt.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Ui),ut.removeEventListener("sessionend",Ni),An.stop()};function vt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Zt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const A=Gt.autoReset,H=Vt.enabled,K=Vt.autoUpdate,J=Vt.needsUpdate,X=Vt.type;Wt(),Gt.autoReset=A,Vt.enabled=H,Vt.autoUpdate=K,Vt.needsUpdate=J,Vt.type=X}function kt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ee(A){const H=A.target;H.removeEventListener("dispose",ee),be(H)}function be(A){We(A),Pt.remove(A)}function We(A){const H=Pt.get(A).programs;H!==void 0&&(H.forEach(function(K){Dt.releaseProgram(K)}),A.isShaderMaterial&&Dt.releaseShaderCache(A))}this.renderBufferDirect=function(A,H,K,J,X,gt){H===null&&(H=Ft);const Rt=X.isMesh&&X.matrixWorld.determinant()<0,Et=Xt(A,H,K,J,X);bt.setMaterial(J,Rt);let At=K.index,Ot=1;if(J.wireframe===!0){if(At=ht.getWireframeAttribute(K),At===void 0)return;Ot=2}const Yt=K.drawRange,Ut=K.attributes.position;let jt=Yt.start*Ot,se=(Yt.start+Yt.count)*Ot;gt!==null&&(jt=Math.max(jt,gt.start*Ot),se=Math.min(se,(gt.start+gt.count)*Ot)),At!==null?(jt=Math.max(jt,0),se=Math.min(se,At.count)):Ut!=null&&(jt=Math.max(jt,0),se=Math.min(se,Ut.count));const ie=se-jt;if(ie<0||ie===1/0)return;de.setup(X,J,Et,K,At);let ue,ne=Kt;if(At!==null&&(ue=st.get(At),ne=ge,ne.setIndex(ue)),X.isMesh)J.wireframe===!0?(bt.setLineWidth(J.wireframeLinewidth*nt()),ne.setMode(I.LINES)):ne.setMode(I.TRIANGLES);else if(X.isLine){let qt=J.linewidth;qt===void 0&&(qt=1),bt.setLineWidth(qt*nt()),X.isLineSegments?ne.setMode(I.LINES):X.isLineLoop?ne.setMode(I.LINE_LOOP):ne.setMode(I.LINE_STRIP)}else X.isPoints?ne.setMode(I.POINTS):X.isSprite&&ne.setMode(I.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)ne.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(ft.get("WEBGL_multi_draw"))ne.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const qt=X._multiDrawStarts,ke=X._multiDrawCounts,pe=X._multiDrawCount,Re=At?st.get(At).bytesPerElement:1,_e=Pt.get(J).currentProgram.getUniforms();for(let we=0;we<pe;we++)_e.setValue(I,"_gl_DrawID",we),ne.render(qt[we]/Re,ke[we])}else if(X.isInstancedMesh)ne.renderInstances(jt,ie,X.count);else if(K.isInstancedBufferGeometry){const qt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,ke=Math.min(K.instanceCount,qt);ne.renderInstances(jt,ie,ke)}else ne.render(jt,ie)};function Me(A,H,K){A.transparent===!0&&A.side===Se&&A.forceSinglePass===!1?(A.side=Qe,A.needsUpdate=!0,tt(A,H,K),A.side=Li,A.needsUpdate=!0,tt(A,H,K),A.side=Se):tt(A,H,K)}this.compile=function(A,H,K=null){K===null&&(K=A),f=oe.get(K),f.init(H),M.push(f),K.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(f.pushLight(X),X.castShadow&&f.pushShadow(X))}),A!==K&&A.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(f.pushLight(X),X.castShadow&&f.pushShadow(X))}),f.setupLights();const J=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const gt=X.material;if(gt)if(Array.isArray(gt))for(let Rt=0;Rt<gt.length;Rt++){const Et=gt[Rt];Me(Et,K,X),J.add(Et)}else Me(gt,K,X),J.add(gt)}),M.pop(),f=null,J},this.compileAsync=function(A,H,K=null){const J=this.compile(A,H,K);return new Promise(X=>{function gt(){if(J.forEach(function(Rt){Pt.get(Rt).currentProgram.isReady()&&J.delete(Rt)}),J.size===0){X(A);return}setTimeout(gt,10)}ft.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let sn=null;function cn(A){sn&&sn(A)}function Ui(){An.stop()}function Ni(){An.start()}const An=new jh;An.setAnimationLoop(cn),typeof self<"u"&&An.setContext(self),this.setAnimationLoop=function(A){sn=A,ut.setAnimationLoop(A),A===null?An.stop():An.start()},ut.addEventListener("sessionstart",Ui),ut.addEventListener("sessionend",Ni),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(H),H=ut.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,H,R),f=oe.get(A,M.length),f.init(H),M.push(f),_t.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),$.setFromProjectionMatrix(_t),ot=this.localClippingEnabled,et=Ct.init(this.clippingPlanes,ot),m=Bt.get(A,v.length),m.init(),v.push(m),ut.enabled===!0&&ut.isPresenting===!0){const gt=_.xr.getDepthSensingMesh();gt!==null&&Qn(gt,H,-1/0,_.sortObjects)}Qn(A,H,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ct,it),Z=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Z&&Qt.addToRenderList(m,A),this.info.render.frame++,et===!0&&Ct.beginShadows();const K=f.state.shadowsArray;Vt.render(K,A,H),et===!0&&Ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=m.opaque,X=m.transmissive;if(f.setupLights(),H.isArrayCamera){const gt=H.cameras;if(X.length>0)for(let Rt=0,Et=gt.length;Rt<Et;Rt++){const At=gt[Rt];O(J,X,A,At)}Z&&Qt.render(A);for(let Rt=0,Et=gt.length;Rt<Et;Rt++){const At=gt[Rt];Oi(m,A,At,At.viewport)}}else X.length>0&&O(J,X,A,H),Z&&Qt.render(A),Oi(m,A,H);R!==null&&(L.updateMultisampleRenderTarget(R),L.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(_,A,H),de.resetDefaultState(),y=-1,w=null,M.pop(),M.length>0?(f=M[M.length-1],et===!0&&Ct.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Qn(A,H,K,J){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)f.pushLight(A),A.castShadow&&f.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||$.intersectsSprite(A)){J&&mt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(_t);const Rt=at.update(A),Et=A.material;Et.visible&&m.push(A,Rt,Et,K,mt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||$.intersectsObject(A))){const Rt=at.update(A),Et=A.material;if(J&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),mt.copy(A.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),mt.copy(Rt.boundingSphere.center)),mt.applyMatrix4(A.matrixWorld).applyMatrix4(_t)),Array.isArray(Et)){const At=Rt.groups;for(let Ot=0,Yt=At.length;Ot<Yt;Ot++){const Ut=At[Ot],jt=Et[Ut.materialIndex];jt&&jt.visible&&m.push(A,Rt,jt,K,mt.z,Ut)}}else Et.visible&&m.push(A,Rt,Et,K,mt.z,null)}}const gt=A.children;for(let Rt=0,Et=gt.length;Rt<Et;Rt++)Qn(gt[Rt],H,K,J)}function Oi(A,H,K,J){const X=A.opaque,gt=A.transmissive,Rt=A.transparent;f.setupLightsView(K),et===!0&&Ct.setGlobalState(_.clippingPlanes,K),J&&bt.viewport(E.copy(J)),X.length>0&&N(X,H,K),gt.length>0&&N(gt,H,K),Rt.length>0&&N(Rt,H,K),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function O(A,H,K,J){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[J.id]===void 0&&(f.state.transmissionRenderTarget[J.id]=new Ji(1,1,{generateMipmaps:!0,type:ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float")?bo:di,minFilter:qi,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ee.workingColorSpace}));const gt=f.state.transmissionRenderTarget[J.id],Rt=J.viewport||E;gt.setSize(Rt.z,Rt.w);const Et=_.getRenderTarget();_.setRenderTarget(gt),_.getClearColor(F),B=_.getClearAlpha(),B<1&&_.setClearColor(16777215,.5),_.clear(),Z&&Qt.render(K);const At=_.toneMapping;_.toneMapping=Ti;const Ot=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),f.setupLightsView(J),et===!0&&Ct.setGlobalState(_.clippingPlanes,J),N(A,K,J),L.updateMultisampleRenderTarget(gt),L.updateRenderTargetMipmap(gt),ft.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Ut=0,jt=H.length;Ut<jt;Ut++){const se=H[Ut],ie=se.object,ue=se.geometry,ne=se.material,qt=se.group;if(ne.side===Se&&ie.layers.test(J.layers)){const ke=ne.side;ne.side=Qe,ne.needsUpdate=!0,V(ie,K,J,ue,ne,qt),ne.side=ke,ne.needsUpdate=!0,Yt=!0}}Yt===!0&&(L.updateMultisampleRenderTarget(gt),L.updateRenderTargetMipmap(gt))}_.setRenderTarget(Et),_.setClearColor(F,B),Ot!==void 0&&(J.viewport=Ot),_.toneMapping=At}function N(A,H,K){const J=H.isScene===!0?H.overrideMaterial:null;for(let X=0,gt=A.length;X<gt;X++){const Rt=A[X],Et=Rt.object,At=Rt.geometry,Ot=J===null?Rt.material:J,Yt=Rt.group;Et.layers.test(K.layers)&&V(Et,H,K,At,Ot,Yt)}}function V(A,H,K,J,X,gt){A.onBeforeRender(_,H,K,J,X,gt),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(_,H,K,J,A,gt),X.transparent===!0&&X.side===Se&&X.forceSinglePass===!1?(X.side=Qe,X.needsUpdate=!0,_.renderBufferDirect(K,H,J,X,A,gt),X.side=Li,X.needsUpdate=!0,_.renderBufferDirect(K,H,J,X,A,gt),X.side=Se):_.renderBufferDirect(K,H,J,X,A,gt),A.onAfterRender(_,H,K,J,X,gt)}function tt(A,H,K){H.isScene!==!0&&(H=Ft);const J=Pt.get(A),X=f.state.lights,gt=f.state.shadowsArray,Rt=X.state.version,Et=Dt.getParameters(A,X.state,gt,H,K),At=Dt.getProgramCacheKey(Et);let Ot=J.programs;J.environment=A.isMeshStandardMaterial?H.environment:null,J.fog=H.fog,J.envMap=(A.isMeshStandardMaterial?j:P).get(A.envMap||J.environment),J.envMapRotation=J.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,Ot===void 0&&(A.addEventListener("dispose",ee),Ot=new Map,J.programs=Ot);let Yt=Ot.get(At);if(Yt!==void 0){if(J.currentProgram===Yt&&J.lightsStateVersion===Rt)return dt(A,Et),Yt}else Et.uniforms=Dt.getUniforms(A),A.onBeforeCompile(Et,_),Yt=Dt.acquireProgram(Et,At),Ot.set(At,Yt),J.uniforms=Et.uniforms;const Ut=J.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ut.clippingPlanes=Ct.uniform),dt(A,Et),J.needsLights=Lt(A),J.lightsStateVersion=Rt,J.needsLights&&(Ut.ambientLightColor.value=X.state.ambient,Ut.lightProbe.value=X.state.probe,Ut.directionalLights.value=X.state.directional,Ut.directionalLightShadows.value=X.state.directionalShadow,Ut.spotLights.value=X.state.spot,Ut.spotLightShadows.value=X.state.spotShadow,Ut.rectAreaLights.value=X.state.rectArea,Ut.ltc_1.value=X.state.rectAreaLTC1,Ut.ltc_2.value=X.state.rectAreaLTC2,Ut.pointLights.value=X.state.point,Ut.pointLightShadows.value=X.state.pointShadow,Ut.hemisphereLights.value=X.state.hemi,Ut.directionalShadowMap.value=X.state.directionalShadowMap,Ut.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ut.spotShadowMap.value=X.state.spotShadowMap,Ut.spotLightMatrix.value=X.state.spotLightMatrix,Ut.spotLightMap.value=X.state.spotLightMap,Ut.pointShadowMap.value=X.state.pointShadowMap,Ut.pointShadowMatrix.value=X.state.pointShadowMatrix),J.currentProgram=Yt,J.uniformsList=null,Yt}function lt(A){if(A.uniformsList===null){const H=A.currentProgram.getUniforms();A.uniformsList=mr.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function dt(A,H){const K=Pt.get(A);K.outputColorSpace=H.outputColorSpace,K.batching=H.batching,K.batchingColor=H.batchingColor,K.instancing=H.instancing,K.instancingColor=H.instancingColor,K.instancingMorph=H.instancingMorph,K.skinning=H.skinning,K.morphTargets=H.morphTargets,K.morphNormals=H.morphNormals,K.morphColors=H.morphColors,K.morphTargetsCount=H.morphTargetsCount,K.numClippingPlanes=H.numClippingPlanes,K.numIntersection=H.numClipIntersection,K.vertexAlphas=H.vertexAlphas,K.vertexTangents=H.vertexTangents,K.toneMapping=H.toneMapping}function Xt(A,H,K,J,X){H.isScene!==!0&&(H=Ft),L.resetTextureUnits();const gt=H.fog,Rt=J.isMeshStandardMaterial?H.environment:null,Et=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Gs,At=(J.isMeshStandardMaterial?j:P).get(J.envMap||Rt),Ot=J.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Yt=!!K.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ut=!!K.morphAttributes.position,jt=!!K.morphAttributes.normal,se=!!K.morphAttributes.color;let ie=Ti;J.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ie=_.toneMapping);const ue=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ne=ue!==void 0?ue.length:0,qt=Pt.get(J),ke=f.state.lights;if(et===!0&&(ot===!0||A!==w)){const Ie=A===w&&J.id===y;Ct.setState(J,A,Ie)}let pe=!1;J.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==ke.state.version||qt.outputColorSpace!==Et||X.isBatchedMesh&&qt.batching===!1||!X.isBatchedMesh&&qt.batching===!0||X.isBatchedMesh&&qt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&qt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&qt.instancing===!1||!X.isInstancedMesh&&qt.instancing===!0||X.isSkinnedMesh&&qt.skinning===!1||!X.isSkinnedMesh&&qt.skinning===!0||X.isInstancedMesh&&qt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&qt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&qt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&qt.instancingMorph===!1&&X.morphTexture!==null||qt.envMap!==At||J.fog===!0&&qt.fog!==gt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==Ct.numPlanes||qt.numIntersection!==Ct.numIntersection)||qt.vertexAlphas!==Ot||qt.vertexTangents!==Yt||qt.morphTargets!==Ut||qt.morphNormals!==jt||qt.morphColors!==se||qt.toneMapping!==ie||qt.morphTargetsCount!==ne)&&(pe=!0):(pe=!0,qt.__version=J.version);let Re=qt.currentProgram;pe===!0&&(Re=tt(J,H,X));let _e=!1,we=!1,xe=!1;const ce=Re.getUniforms(),Oe=qt.uniforms;if(bt.useProgram(Re.program)&&(_e=!0,we=!0,xe=!0),J.id!==y&&(y=J.id,we=!0),_e||w!==A){bt.buffers.depth.getReversed()?(rt.copy(A.projectionMatrix),wu(rt),yu(rt),ce.setValue(I,"projectionMatrix",rt)):ce.setValue(I,"projectionMatrix",A.projectionMatrix),ce.setValue(I,"viewMatrix",A.matrixWorldInverse);const Ae=ce.map.cameraPosition;Ae!==void 0&&Ae.setValue(I,wt.setFromMatrixPosition(A.matrixWorld)),It.logarithmicDepthBuffer&&ce.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&ce.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),w!==A&&(w=A,we=!0,xe=!0)}if(X.isSkinnedMesh){ce.setOptional(I,X,"bindMatrix"),ce.setOptional(I,X,"bindMatrixInverse");const Ie=X.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),ce.setValue(I,"boneTexture",Ie.boneTexture,L))}X.isBatchedMesh&&(ce.setOptional(I,X,"batchingTexture"),ce.setValue(I,"batchingTexture",X._matricesTexture,L),ce.setOptional(I,X,"batchingIdTexture"),ce.setValue(I,"batchingIdTexture",X._indirectTexture,L),ce.setOptional(I,X,"batchingColorTexture"),X._colorsTexture!==null&&ce.setValue(I,"batchingColorTexture",X._colorsTexture,L));const Xe=K.morphAttributes;if((Xe.position!==void 0||Xe.normal!==void 0||Xe.color!==void 0)&&re.update(X,K,Re),(we||qt.receiveShadow!==X.receiveShadow)&&(qt.receiveShadow=X.receiveShadow,ce.setValue(I,"receiveShadow",X.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Oe.envMap.value=At,Oe.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&H.environment!==null&&(Oe.envMapIntensity.value=H.environmentIntensity),we&&(ce.setValue(I,"toneMappingExposure",_.toneMappingExposure),qt.needsLights&&zt(Oe,xe),gt&&J.fog===!0&&yt.refreshFogUniforms(Oe,gt),yt.refreshMaterialUniforms(Oe,J,W,q,f.state.transmissionRenderTarget[A.id]),mr.upload(I,lt(qt),Oe,L)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(mr.upload(I,lt(qt),Oe,L),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&ce.setValue(I,"center",X.center),ce.setValue(I,"modelViewMatrix",X.modelViewMatrix),ce.setValue(I,"normalMatrix",X.normalMatrix),ce.setValue(I,"modelMatrix",X.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const Ie=J.uniformsGroups;for(let Ae=0,Gn=Ie.length;Ae<Gn;Ae++){const Zs=Ie[Ae];Q.update(Zs,Re),Q.bind(Zs,Re)}}return Re}function zt(A,H){A.ambientLightColor.needsUpdate=H,A.lightProbe.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function Lt(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,H,K){Pt.get(A.texture).__webglTexture=H,Pt.get(A.depthTexture).__webglTexture=K;const J=Pt.get(A);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=K===void 0,J.__autoAllocateDepthBuffer||ft.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,H){const K=Pt.get(A);K.__webglFramebuffer=H,K.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(A,H=0,K=0){R=A,b=H,C=K;let J=!0,X=null,gt=!1,Rt=!1;if(A){const At=Pt.get(A);if(At.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(I.FRAMEBUFFER,null),J=!1;else if(At.__webglFramebuffer===void 0)L.setupRenderTarget(A);else if(At.__hasExternalTextures)L.rebindTextures(A,Pt.get(A.texture).__webglTexture,Pt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ut=A.depthTexture;if(At.__boundDepthTexture!==Ut){if(Ut!==null&&Pt.has(Ut)&&(A.width!==Ut.image.width||A.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(A)}}const Ot=A.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(Rt=!0);const Yt=Pt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Yt[H])?X=Yt[H][K]:X=Yt[H],gt=!0):A.samples>0&&L.useMultisampledRTT(A)===!1?X=Pt.get(A).__webglMultisampledFramebuffer:Array.isArray(Yt)?X=Yt[K]:X=Yt,E.copy(A.viewport),z.copy(A.scissor),D=A.scissorTest}else E.copy(Mt).multiplyScalar(W).floor(),z.copy(St).multiplyScalar(W).floor(),D=xt;if(bt.bindFramebuffer(I.FRAMEBUFFER,X)&&J&&bt.drawBuffers(A,X),bt.viewport(E),bt.scissor(z),bt.setScissorTest(D),gt){const At=Pt.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+H,At.__webglTexture,K)}else if(Rt){const At=Pt.get(A.texture),Ot=H||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,At.__webglTexture,K||0,Ot)}y=-1},this.readRenderTargetPixels=function(A,H,K,J,X,gt,Rt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Pt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Rt!==void 0&&(Et=Et[Rt]),Et){bt.bindFramebuffer(I.FRAMEBUFFER,Et);try{const At=A.texture,Ot=At.format,Yt=At.type;if(!It.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!It.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=A.width-J&&K>=0&&K<=A.height-X&&I.readPixels(H,K,J,X,le.convert(Ot),le.convert(Yt),gt)}finally{const At=R!==null?Pt.get(R).__webglFramebuffer:null;bt.bindFramebuffer(I.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(A,H,K,J,X,gt,Rt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Pt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Rt!==void 0&&(Et=Et[Rt]),Et){const At=A.texture,Ot=At.format,Yt=At.type;if(!It.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!It.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=A.width-J&&K>=0&&K<=A.height-X){bt.bindFramebuffer(I.FRAMEBUFFER,Et);const Ut=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ut),I.bufferData(I.PIXEL_PACK_BUFFER,gt.byteLength,I.STREAM_READ),I.readPixels(H,K,J,X,le.convert(Ot),le.convert(Yt),0);const jt=R!==null?Pt.get(R).__webglFramebuffer:null;bt.bindFramebuffer(I.FRAMEBUFFER,jt);const se=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Mu(I,se,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ut),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,gt),I.deleteBuffer(Ut),I.deleteSync(se),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,H=null,K=0){A.isTexture!==!0&&(oo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,A=arguments[1]);const J=Math.pow(2,-K),X=Math.floor(A.image.width*J),gt=Math.floor(A.image.height*J),Rt=H!==null?H.x:0,Et=H!==null?H.y:0;L.setTexture2D(A,0),I.copyTexSubImage2D(I.TEXTURE_2D,K,0,0,Rt,Et,X,gt),bt.unbindTexture()},this.copyTextureToTexture=function(A,H,K=null,J=null,X=0){A.isTexture!==!0&&(oo("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,A=arguments[1],H=arguments[2],X=arguments[3]||0,K=null);let gt,Rt,Et,At,Ot,Yt,Ut,jt,se;const ie=A.isCompressedTexture?A.mipmaps[X]:A.image;K!==null?(gt=K.max.x-K.min.x,Rt=K.max.y-K.min.y,Et=K.isBox3?K.max.z-K.min.z:1,At=K.min.x,Ot=K.min.y,Yt=K.isBox3?K.min.z:0):(gt=ie.width,Rt=ie.height,Et=ie.depth||1,At=0,Ot=0,Yt=0),J!==null?(Ut=J.x,jt=J.y,se=J.z):(Ut=0,jt=0,se=0);const ue=le.convert(H.format),ne=le.convert(H.type);let qt;H.isData3DTexture?(L.setTexture3D(H,0),qt=I.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(L.setTexture2DArray(H,0),qt=I.TEXTURE_2D_ARRAY):(L.setTexture2D(H,0),qt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,H.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,H.unpackAlignment);const ke=I.getParameter(I.UNPACK_ROW_LENGTH),pe=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Re=I.getParameter(I.UNPACK_SKIP_PIXELS),_e=I.getParameter(I.UNPACK_SKIP_ROWS),we=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ie.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ie.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,At),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ot),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Yt);const xe=A.isDataArrayTexture||A.isData3DTexture,ce=H.isDataArrayTexture||H.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){const Oe=Pt.get(A),Xe=Pt.get(H),Ie=Pt.get(Oe.__renderTarget),Ae=Pt.get(Xe.__renderTarget);bt.bindFramebuffer(I.READ_FRAMEBUFFER,Ie.__webglFramebuffer),bt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Gn=0;Gn<Et;Gn++)xe&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Pt.get(A).__webglTexture,X,Yt+Gn),A.isDepthTexture?(ce&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Pt.get(H).__webglTexture,X,se+Gn),I.blitFramebuffer(At,Ot,gt,Rt,Ut,jt,gt,Rt,I.DEPTH_BUFFER_BIT,I.NEAREST)):ce?I.copyTexSubImage3D(qt,X,Ut,jt,se+Gn,At,Ot,gt,Rt):I.copyTexSubImage2D(qt,X,Ut,jt,se+Gn,At,Ot,gt,Rt);bt.bindFramebuffer(I.READ_FRAMEBUFFER,null),bt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ce?A.isDataTexture||A.isData3DTexture?I.texSubImage3D(qt,X,Ut,jt,se,gt,Rt,Et,ue,ne,ie.data):H.isCompressedArrayTexture?I.compressedTexSubImage3D(qt,X,Ut,jt,se,gt,Rt,Et,ue,ie.data):I.texSubImage3D(qt,X,Ut,jt,se,gt,Rt,Et,ue,ne,ie):A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,X,Ut,jt,gt,Rt,ue,ne,ie.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,X,Ut,jt,ie.width,ie.height,ue,ie.data):I.texSubImage2D(I.TEXTURE_2D,X,Ut,jt,gt,Rt,ue,ne,ie);I.pixelStorei(I.UNPACK_ROW_LENGTH,ke),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,pe),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Re),I.pixelStorei(I.UNPACK_SKIP_ROWS,_e),I.pixelStorei(I.UNPACK_SKIP_IMAGES,we),X===0&&H.generateMipmaps&&I.generateMipmap(qt),bt.unbindTexture()},this.copyTextureToTexture3D=function(A,H,K=null,J=null,X=0){return A.isTexture!==!0&&(oo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,J=arguments[1]||null,A=arguments[2],H=arguments[3],X=arguments[4]||0),oo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,H,K,J,X)},this.initRenderTarget=function(A){Pt.get(A).__webglFramebuffer===void 0&&L.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?L.setTextureCube(A,0):A.isData3DTexture?L.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?L.setTexture2DArray(A,0):L.setTexture2D(A,0),bt.unbindTexture()},this.resetState=function(){b=0,C=0,R=null,bt.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ee._getUnpackColorSpace()}}class Er{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new he(t),this.density=e}clone(){return new Er(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class sd extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class zg{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ac,this.updateRanges=[],this.version=0,this.uuid=li()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=li()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=li()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const fn=new Y;class xr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Xn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ze(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Xn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Xn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Xn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Xn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array),o=ze(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new rn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new xr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class od extends Ws{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new he(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let xs;const Js=new Y,_s=new Y,vs=new Y,Ms=new pt,Qs=new pt,rd=new Pe,jo=new Y,to=new Y,Jo=new Y,Yl=new pt,ca=new pt,Zl=new pt;class Dg extends $e{constructor(t=new od){if(super(),this.isSprite=!0,this.type="Sprite",xs===void 0){xs=new Ce;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new zg(e,5);xs.setIndex([0,1,2,0,2,3]),xs.setAttribute("position",new xr(n,3,0,!1)),xs.setAttribute("uv",new xr(n,2,3,!1))}this.geometry=xs,this.material=t,this.center=new pt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),_s.setFromMatrixScale(this.matrixWorld),rd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),vs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&_s.multiplyScalar(-vs.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;Qo(jo.set(-.5,-.5,0),vs,r,_s,s,o),Qo(to.set(.5,-.5,0),vs,r,_s,s,o),Qo(Jo.set(.5,.5,0),vs,r,_s,s,o),Yl.set(0,0),ca.set(1,0),Zl.set(1,1);let a=t.ray.intersectTriangle(jo,to,Jo,!1,Js);if(a===null&&(Qo(to.set(-.5,.5,0),vs,r,_s,s,o),ca.set(0,1),a=t.ray.intersectTriangle(jo,Jo,to,!1,Js),a===null))return;const c=t.ray.origin.distanceTo(Js);c<t.near||c>t.far||e.push({distance:c,point:Js.clone(),uv:Ln.getInterpolation(Js,jo,to,Jo,Yl,ca,Zl,new pt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Qo(i,t,e,n,s,o){Ms.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Qs.x=o*Ms.x-s*Ms.y,Qs.y=s*Ms.x+o*Ms.y):Qs.copy(Ms),i.copy(t),i.x+=Qs.x,i.y+=Qs.y,i.applyMatrix4(rd)}class Ug extends hn{constructor(t=null,e=1,n=1,s,o,r,a,c,l=Tn,h=Tn,d,p){super(null,r,a,c,l,h,s,o,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ql extends rn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ws=new Pe,$l=new Pe,tr=[],Kl=new es,Ng=new Pe,eo=new S,no=new To;class ys extends S{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ql(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ng)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new es),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ws),Kl.copy(t.boundingBox).applyMatrix4(ws),this.boundingBox.union(Kl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new To),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ws),no.copy(t.boundingSphere).applyMatrix4(ws),this.boundingSphere.union(no)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(eo.geometry=this.geometry,eo.material=this.material,eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),no.copy(this.boundingSphere),no.applyMatrix4(n),t.ray.intersectsSphere(no)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,ws),$l.multiplyMatrices(n,ws),eo.matrixWorld=$l,eo.raycast(t,tr);for(let r=0,a=tr.length;r<a;r++){const c=tr[r];c.instanceId=o,c.object=this,e.push(c)}tr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ql(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ug(new Float32Array(s*this.count),s,this.count,Tc,Zn));const o=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=s*t;o[c]=a,o.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Ye extends hn{constructor(t,e,n,s,o,r,a,c,l){super(t,e,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Jn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);const h=n[s],p=n[s+1]-h,u=(r-h)/p;return(s+u)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new pt:new Y);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new Y,s=[],o=[],r=[],a=new Y,c=new Pe;for(let u=0;u<=t;u++){const g=u/t;s[u]=this.getTangentAt(g,new Y)}o[0]=new Y,r[0]=new Y;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let u=1;u<=t;u++){if(o[u]=o[u-1].clone(),r[u]=r[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ln(s[u-1].dot(s[u]),-1,1));o[u].applyMatrix4(c.makeRotationAxis(a,g))}r[u].crossVectors(s[u],o[u])}if(e===!0){let u=Math.acos(ln(o[0].dot(o[t]),-1,1));u/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(u=-u);for(let g=1;g<=t;g++)o[g].applyMatrix4(c.makeRotationAxis(s[g],u*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class zc extends Jn{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new pt){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=c-this.aX,u=l-this.aY;c=p*h-u*d+this.aX,l=p*d+u*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Og extends zc{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Dc(){let i=0,t=0,e=0,n=0;function s(o,r,a,c){i=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,h,d){let p=(r-o)/l-(a-o)/(l+h)+(a-r)/h,u=(a-r)/h-(c-r)/(h+d)+(c-a)/d;p*=h,u*=h,s(r,a,p,u)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const er=new Y,la=new Dc,ha=new Dc,da=new Dc;class Fg extends Jn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new Y){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%o]:(er.subVectors(s[0],s[1]).add(s[0]),l=er);const d=s[a%o],p=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(er.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=er),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(d),u),x=Math.pow(d.distanceToSquared(p),u),m=Math.pow(p.distanceToSquared(h),u);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),la.initNonuniformCatmullRom(l.x,d.x,p.x,h.x,g,x,m),ha.initNonuniformCatmullRom(l.y,d.y,p.y,h.y,g,x,m),da.initNonuniformCatmullRom(l.z,d.z,p.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(la.initCatmullRom(l.x,d.x,p.x,h.x,this.tension),ha.initCatmullRom(l.y,d.y,p.y,h.y,this.tension),da.initCatmullRom(l.z,d.z,p.z,h.z,this.tension));return n.set(la.calc(c),ha.calc(c),da.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Y().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function jl(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*i+e}function Bg(i,t){const e=1-i;return e*e*t}function kg(i,t){return 2*(1-i)*i*t}function Hg(i,t){return i*i*t}function co(i,t,e,n){return Bg(i,t)+kg(i,e)+Hg(i,n)}function Gg(i,t){const e=1-i;return e*e*e*t}function Vg(i,t){const e=1-i;return 3*e*e*i*t}function Wg(i,t){return 3*(1-i)*i*i*t}function Xg(i,t){return i*i*i*t}function lo(i,t,e,n,s){return Gg(i,t)+Vg(i,e)+Wg(i,n)+Xg(i,s)}class ad extends Jn{constructor(t=new pt,e=new pt,n=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new pt){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(lo(t,s.x,o.x,r.x,a.x),lo(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Yg extends Jn{constructor(t=new Y,e=new Y,n=new Y,s=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Y){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(lo(t,s.x,o.x,r.x,a.x),lo(t,s.y,o.y,r.y,a.y),lo(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class cd extends Jn{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Zg extends Jn{constructor(t=new Y,e=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Y){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Y){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ld extends Jn{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(co(t,s.x,o.x,r.x),co(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qg extends Jn{constructor(t=new Y,e=new Y,n=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Y){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(co(t,s.x,o.x,r.x),co(t,s.y,o.y,r.y),co(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class hd extends Jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],h=s[r>s.length-2?s.length-1:r+1],d=s[r>s.length-3?s.length-1:r+2];return n.set(jl(a,c.x,l.x,h.x,d.x),jl(a,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new pt().fromArray(s))}return this}}var hc=Object.freeze({__proto__:null,ArcCurve:Og,CatmullRomCurve3:Fg,CubicBezierCurve:ad,CubicBezierCurve3:Yg,EllipseCurve:zc,LineCurve:cd,LineCurve3:Zg,QuadraticBezierCurve:ld,QuadraticBezierCurve3:qg,SplineCurve:hd});class $g extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new hc[s.type]().fromJSON(s))}return this}}class dc extends $g{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new cd(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new ld(this.currentPoint.clone(),new pt(t,e),new pt(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new ad(this.currentPoint.clone(),new pt(t,e),new pt(n,s),new pt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new hd(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,o,r,a,c),this}absellipse(t,e,n,s,o,r,a,c){const l=new zc(t,e,n,s,o,r,a,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ai extends Ce{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ln(s,0,Math.PI*2);const o=[],r=[],a=[],c=[],l=[],h=1/e,d=new Y,p=new pt,u=new Y,g=new Y,x=new Y;let m=0,f=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,f=t[v+1].y-t[v].y,u.x=f*1,u.y=-m,u.z=f*0,x.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,f=t[v+1].y-t[v].y,u.x=f*1,u.y=-m,u.z=f*0,g.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),c.push(u.x,u.y,u.z),x.copy(g)}for(let v=0;v<=e;v++){const M=n+v*h*s,_=Math.sin(M),T=Math.cos(M);for(let b=0;b<=t.length-1;b++){d.x=t[b].x*_,d.y=t[b].y,d.z=t[b].x*T,r.push(d.x,d.y,d.z),p.x=v/e,p.y=b/(t.length-1),a.push(p.x,p.y);const C=c[3*b+0]*_,R=c[3*b+1],y=c[3*b+0]*T;l.push(C,R,y)}}for(let v=0;v<e;v++)for(let M=0;M<t.length-1;M++){const _=M+v*t.length,T=_,b=_+t.length,C=_+t.length+1,R=_+1;o.push(T,b,R),o.push(C,R,b)}this.setIndex(o),this.setAttribute("position",new ae(r,3)),this.setAttribute("uv",new ae(a,2)),this.setAttribute("normal",new ae(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ai(t.points,t.segments,t.phiStart,t.phiLength)}}class vn extends Ai{constructor(t=1,e=1,n=4,s=8){const o=new dc;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new vn(t.radius,t.length,t.capSegments,t.radialSegments)}}class Tr extends Ce{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new Y,h=new pt;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,p=3;d<=e;d++,p+=3){const u=n+d/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),r.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(r[p]/t+1)/2,h.y=(r[p+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)o.push(d,d+1,0);this.setIndex(o),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(a,3)),this.setAttribute("uv",new ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ht extends Ce{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const h=[],d=[],p=[],u=[];let g=0;const x=[],m=n/2;let f=0;v(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ae(d,3)),this.setAttribute("normal",new ae(p,3)),this.setAttribute("uv",new ae(u,2));function v(){const _=new Y,T=new Y;let b=0;const C=(e-t)/n;for(let R=0;R<=o;R++){const y=[],w=R/o,E=w*(e-t)+t;for(let z=0;z<=s;z++){const D=z/s,F=D*c+a,B=Math.sin(F),k=Math.cos(F);T.x=E*B,T.y=-w*n+m,T.z=E*k,d.push(T.x,T.y,T.z),_.set(B,C,k).normalize(),p.push(_.x,_.y,_.z),u.push(D,1-w),y.push(g++)}x.push(y)}for(let R=0;R<s;R++)for(let y=0;y<o;y++){const w=x[y][R],E=x[y+1][R],z=x[y+1][R+1],D=x[y][R+1];(t>0||y!==0)&&(h.push(w,E,D),b+=3),(e>0||y!==o-1)&&(h.push(E,z,D),b+=3)}l.addGroup(f,b,0),f+=b}function M(_){const T=g,b=new pt,C=new Y;let R=0;const y=_===!0?t:e,w=_===!0?1:-1;for(let z=1;z<=s;z++)d.push(0,m*w,0),p.push(0,w,0),u.push(.5,.5),g++;const E=g;for(let z=0;z<=s;z++){const F=z/s*c+a,B=Math.cos(F),k=Math.sin(F);C.x=y*k,C.y=m*w,C.z=y*B,d.push(C.x,C.y,C.z),p.push(0,w,0),b.x=B*.5+.5,b.y=k*.5*w+.5,u.push(b.x,b.y),g++}for(let z=0;z<s;z++){const D=T+z,F=E+z;_===!0?h.push(F,F+1,D):h.push(F+1,F,D),R+=3}l.addGroup(f,R,_===!0?1:2),f+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ht(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class pi extends Ht{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new pi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Uc extends Ce{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),l(n),h(),this.setAttribute("position",new ae(o,3)),this.setAttribute("normal",new ae(o.slice(),3)),this.setAttribute("uv",new ae(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const M=new Y,_=new Y,T=new Y;for(let b=0;b<e.length;b+=3)u(e[b+0],M),u(e[b+1],_),u(e[b+2],T),c(M,_,T,v)}function c(v,M,_,T){const b=T+1,C=[];for(let R=0;R<=b;R++){C[R]=[];const y=v.clone().lerp(_,R/b),w=M.clone().lerp(_,R/b),E=b-R;for(let z=0;z<=E;z++)z===0&&R===b?C[R][z]=y:C[R][z]=y.clone().lerp(w,z/E)}for(let R=0;R<b;R++)for(let y=0;y<2*(b-R)-1;y++){const w=Math.floor(y/2);y%2===0?(p(C[R][w+1]),p(C[R+1][w]),p(C[R][w])):(p(C[R][w+1]),p(C[R+1][w+1]),p(C[R+1][w]))}}function l(v){const M=new Y;for(let _=0;_<o.length;_+=3)M.x=o[_+0],M.y=o[_+1],M.z=o[_+2],M.normalize().multiplyScalar(v),o[_+0]=M.x,o[_+1]=M.y,o[_+2]=M.z}function h(){const v=new Y;for(let M=0;M<o.length;M+=3){v.x=o[M+0],v.y=o[M+1],v.z=o[M+2];const _=m(v)/2/Math.PI+.5,T=f(v)/Math.PI+.5;r.push(_,1-T)}g(),d()}function d(){for(let v=0;v<r.length;v+=6){const M=r[v+0],_=r[v+2],T=r[v+4],b=Math.max(M,_,T),C=Math.min(M,_,T);b>.9&&C<.1&&(M<.2&&(r[v+0]+=1),_<.2&&(r[v+2]+=1),T<.2&&(r[v+4]+=1))}}function p(v){o.push(v.x,v.y,v.z)}function u(v,M){const _=v*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function g(){const v=new Y,M=new Y,_=new Y,T=new Y,b=new pt,C=new pt,R=new pt;for(let y=0,w=0;y<o.length;y+=9,w+=6){v.set(o[y+0],o[y+1],o[y+2]),M.set(o[y+3],o[y+4],o[y+5]),_.set(o[y+6],o[y+7],o[y+8]),b.set(r[w+0],r[w+1]),C.set(r[w+2],r[w+3]),R.set(r[w+4],r[w+5]),T.copy(v).add(M).add(_).divideScalar(3);const E=m(T);x(b,w+0,v,E),x(C,w+2,M,E),x(R,w+4,_,E)}}function x(v,M,_,T){T<0&&v.x===1&&(r[M]=v.x-1),_.x===0&&_.z===0&&(r[M]=T/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function f(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Uc(t.vertices,t.indices,t.radius,t.details)}}class qn extends Uc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new qn(t.radius,t.detail)}}class zn extends dc{constructor(t){super(t),this.uuid=li(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new dc().fromJSON(s))}return this}}const Kg={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let o=dd(i,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,c,l,h,d,p,u;if(n&&(o=ex(i,t,o,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)d=i[g],p=i[g+1],d<a&&(a=d),p<c&&(c=p),d>l&&(l=d),p>h&&(h=p);u=Math.max(l-a,h-c),u=u!==0?32767/u:0}return go(o,r,e,a,c,u,0),r}};function dd(i,t,e,n,s){let o,r;if(s===ux(i,t,e,n)>0)for(o=t;o<e;o+=n)r=Jl(o,i[o],i[o+1],r);else for(o=e-n;o>=t;o-=n)r=Jl(o,i[o],i[o+1],r);return r&&Ar(r,r.next)&&(_o(r),r=r.next),r}function Qi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ar(e,e.next)||qe(e.prev,e,e.next)===0)){if(_o(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function go(i,t,e,n,s,o,r){if(!i)return;!r&&o&&rx(i,n,s,o);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,o?Jg(i,n,s,o):jg(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),_o(i),i=l.next,a=l.next;continue}if(i=l,i===a){r?r===1?(i=Qg(Qi(i),t,e),go(i,t,e,n,s,o,2)):r===2&&tx(i,t,e,n,s,o):go(Qi(i),t,e,n,s,o,1);break}}}function jg(i){const t=i.prev,e=i,n=i.next;if(qe(t,e,n)>=0)return!1;const s=t.x,o=e.x,r=n.x,a=t.y,c=e.y,l=n.y,h=s<o?s<r?s:r:o<r?o:r,d=a<c?a<l?a:l:c<l?c:l,p=s>o?s>r?s:r:o>r?o:r,u=a>c?a>l?a:l:c>l?c:l;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=p&&g.y>=d&&g.y<=u&&As(s,a,o,c,r,l,g.x,g.y)&&qe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Jg(i,t,e,n){const s=i.prev,o=i,r=i.next;if(qe(s,o,r)>=0)return!1;const a=s.x,c=o.x,l=r.x,h=s.y,d=o.y,p=r.y,u=a<c?a<l?a:l:c<l?c:l,g=h<d?h<p?h:p:d<p?d:p,x=a>c?a>l?a:l:c>l?c:l,m=h>d?h>p?h:p:d>p?d:p,f=uc(u,g,t,e,n),v=uc(x,m,t,e,n);let M=i.prevZ,_=i.nextZ;for(;M&&M.z>=f&&_&&_.z<=v;){if(M.x>=u&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==r&&As(a,h,c,d,l,p,M.x,M.y)&&qe(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=u&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==r&&As(a,h,c,d,l,p,_.x,_.y)&&qe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=f;){if(M.x>=u&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==r&&As(a,h,c,d,l,p,M.x,M.y)&&qe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=v;){if(_.x>=u&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==r&&As(a,h,c,d,l,p,_.x,_.y)&&qe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Qg(i,t,e){let n=i;do{const s=n.prev,o=n.next.next;!Ar(s,o)&&ud(s,n,n.next,o)&&xo(s,o)&&xo(o,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(o.i/e|0),_o(n),_o(n.next),n=i=o),n=n.next}while(n!==i);return Qi(n)}function tx(i,t,e,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&lx(r,a)){let c=fd(r,a);r=Qi(r,r.next),c=Qi(c,c.next),go(r,t,e,n,s,o,0),go(c,t,e,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function ex(i,t,e,n){const s=[];let o,r,a,c,l;for(o=0,r=t.length;o<r;o++)a=t[o]*n,c=o<r-1?t[o+1]*n:i.length,l=dd(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(cx(l));for(s.sort(nx),o=0;o<s.length;o++)e=ix(s[o],e);return e}function nx(i,t){return i.x-t.x}function ix(i,t){const e=sx(i,t);if(!e)return t;const n=fd(e,i);return Qi(n,n.next),Qi(e,e.next)}function sx(i,t){let e=t,n=-1/0,s;const o=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const p=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=o&&p>n&&(n=p,s=e.x<e.next.x?e:e.next,p===o))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0,d;e=s;do o>=e.x&&e.x>=c&&o!==e.x&&As(r<l?o:n,r,c,l,r<l?n:o,r,e.x,e.y)&&(d=Math.abs(r-e.y)/(o-e.x),xo(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&ox(s,e)))&&(s=e,h=d)),e=e.next;while(e!==a);return s}function ox(i,t){return qe(i.prev,i,t.prev)<0&&qe(t.next,i,i.next)<0}function rx(i,t,e,n){let s=i;do s.z===0&&(s.z=uc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ax(s)}function ax(i){let t,e,n,s,o,r,a,c,l=1;do{for(e=i,i=null,o=null,r=0;e;){for(r++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;e=n}o.nextZ=null,l*=2}while(r>1);return i}function uc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function cx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function As(i,t,e,n,s,o,r,a){return(s-r)*(t-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(n-a)}function lx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!hx(i,t)&&(xo(i,t)&&xo(t,i)&&dx(i,t)&&(qe(i.prev,i,t.prev)||qe(i,t.prev,t))||Ar(i,t)&&qe(i.prev,i,i.next)>0&&qe(t.prev,t,t.next)>0)}function qe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ar(i,t){return i.x===t.x&&i.y===t.y}function ud(i,t,e,n){const s=ir(qe(i,t,e)),o=ir(qe(i,t,n)),r=ir(qe(e,n,i)),a=ir(qe(e,n,t));return!!(s!==o&&r!==a||s===0&&nr(i,e,t)||o===0&&nr(i,n,t)||r===0&&nr(e,i,n)||a===0&&nr(e,t,n))}function nr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ir(i){return i>0?1:i<0?-1:0}function hx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ud(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function xo(i,t){return qe(i.prev,i,i.next)<0?qe(i,t,i.next)>=0&&qe(i,i.prev,t)>=0:qe(i,t,i.prev)<0||qe(i,i.next,t)<0}function dx(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function fd(i,t){const e=new fc(i.i,i.x,i.y),n=new fc(t.i,t.x,t.y),s=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function Jl(i,t,e,n){const s=new fc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function _o(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function fc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ux(i,t,e,n){let s=0;for(let o=t,r=e-n;o<e;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}class Ci{static area(t){const e=t.length;let n=0;for(let s=e-1,o=0;o<e;s=o++)n+=t[s].x*t[o].y-t[o].x*t[s].y;return n*.5}static isClockWise(t){return Ci.area(t)<0}static triangulateShape(t,e){const n=[],s=[],o=[];Ql(t),th(n,t);let r=t.length;e.forEach(Ql);for(let c=0;c<e.length;c++)s.push(r),r+=e[c].length,th(n,e[c]);const a=Kg.triangulate(n,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function Ql(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function th(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Si extends Ce{constructor(t=new zn([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new ae(s,3)),this.setAttribute("uv",new ae(o,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:u-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const f=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:fx;let M,_=!1,T,b,C,R;f&&(M=f.getSpacedPoints(h),_=!0,p=!1,T=f.computeFrenetFrames(h,!1),b=new Y,C=new Y,R=new Y),p||(m=0,u=0,g=0,x=0);const y=a.extractPoints(l);let w=y.shape;const E=y.holes;if(!Ci.isClockWise(w)){w=w.reverse();for(let Z=0,nt=E.length;Z<nt;Z++){const I=E[Z];Ci.isClockWise(I)&&(E[Z]=I.reverse())}}const D=Ci.triangulateShape(w,E),F=w;for(let Z=0,nt=E.length;Z<nt;Z++){const I=E[Z];w=w.concat(I)}function B(Z,nt,I){return nt||console.error("THREE.ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(nt,I)}const k=w.length,q=D.length;function W(Z,nt,I){let Tt,ft,It;const bt=Z.x-nt.x,Gt=Z.y-nt.y,Pt=I.x-Z.x,L=I.y-Z.y,P=bt*bt+Gt*Gt,j=bt*L-Gt*Pt;if(Math.abs(j)>Number.EPSILON){const st=Math.sqrt(P),ht=Math.sqrt(Pt*Pt+L*L),at=nt.x-Gt/st,Dt=nt.y+bt/st,yt=I.x-L/ht,Bt=I.y+Pt/ht,oe=((yt-at)*L-(Bt-Dt)*Pt)/(bt*L-Gt*Pt);Tt=at+bt*oe-Z.x,ft=Dt+Gt*oe-Z.y;const Ct=Tt*Tt+ft*ft;if(Ct<=2)return new pt(Tt,ft);It=Math.sqrt(Ct/2)}else{let st=!1;bt>Number.EPSILON?Pt>Number.EPSILON&&(st=!0):bt<-Number.EPSILON?Pt<-Number.EPSILON&&(st=!0):Math.sign(Gt)===Math.sign(L)&&(st=!0),st?(Tt=-Gt,ft=bt,It=Math.sqrt(P)):(Tt=bt,ft=Gt,It=Math.sqrt(P/2))}return new pt(Tt/It,ft/It)}const ct=[];for(let Z=0,nt=F.length,I=nt-1,Tt=Z+1;Z<nt;Z++,I++,Tt++)I===nt&&(I=0),Tt===nt&&(Tt=0),ct[Z]=W(F[Z],F[I],F[Tt]);const it=[];let Mt,St=ct.concat();for(let Z=0,nt=E.length;Z<nt;Z++){const I=E[Z];Mt=[];for(let Tt=0,ft=I.length,It=ft-1,bt=Tt+1;Tt<ft;Tt++,It++,bt++)It===ft&&(It=0),bt===ft&&(bt=0),Mt[Tt]=W(I[Tt],I[It],I[bt]);it.push(Mt),St=St.concat(Mt)}for(let Z=0;Z<m;Z++){const nt=Z/m,I=u*Math.cos(nt*Math.PI/2),Tt=g*Math.sin(nt*Math.PI/2)+x;for(let ft=0,It=F.length;ft<It;ft++){const bt=B(F[ft],ct[ft],Tt);rt(bt.x,bt.y,-I)}for(let ft=0,It=E.length;ft<It;ft++){const bt=E[ft];Mt=it[ft];for(let Gt=0,Pt=bt.length;Gt<Pt;Gt++){const L=B(bt[Gt],Mt[Gt],Tt);rt(L.x,L.y,-I)}}}const xt=g+x;for(let Z=0;Z<k;Z++){const nt=p?B(w[Z],St[Z],xt):w[Z];_?(C.copy(T.normals[0]).multiplyScalar(nt.x),b.copy(T.binormals[0]).multiplyScalar(nt.y),R.copy(M[0]).add(C).add(b),rt(R.x,R.y,R.z)):rt(nt.x,nt.y,0)}for(let Z=1;Z<=h;Z++)for(let nt=0;nt<k;nt++){const I=p?B(w[nt],St[nt],xt):w[nt];_?(C.copy(T.normals[Z]).multiplyScalar(I.x),b.copy(T.binormals[Z]).multiplyScalar(I.y),R.copy(M[Z]).add(C).add(b),rt(R.x,R.y,R.z)):rt(I.x,I.y,d/h*Z)}for(let Z=m-1;Z>=0;Z--){const nt=Z/m,I=u*Math.cos(nt*Math.PI/2),Tt=g*Math.sin(nt*Math.PI/2)+x;for(let ft=0,It=F.length;ft<It;ft++){const bt=B(F[ft],ct[ft],Tt);rt(bt.x,bt.y,d+I)}for(let ft=0,It=E.length;ft<It;ft++){const bt=E[ft];Mt=it[ft];for(let Gt=0,Pt=bt.length;Gt<Pt;Gt++){const L=B(bt[Gt],Mt[Gt],Tt);_?rt(L.x,L.y+M[h-1].y,M[h-1].x+I):rt(L.x,L.y,d+I)}}}$(),et();function $(){const Z=s.length/3;if(p){let nt=0,I=k*nt;for(let Tt=0;Tt<q;Tt++){const ft=D[Tt];_t(ft[2]+I,ft[1]+I,ft[0]+I)}nt=h+m*2,I=k*nt;for(let Tt=0;Tt<q;Tt++){const ft=D[Tt];_t(ft[0]+I,ft[1]+I,ft[2]+I)}}else{for(let nt=0;nt<q;nt++){const I=D[nt];_t(I[2],I[1],I[0])}for(let nt=0;nt<q;nt++){const I=D[nt];_t(I[0]+k*h,I[1]+k*h,I[2]+k*h)}}n.addGroup(Z,s.length/3-Z,0)}function et(){const Z=s.length/3;let nt=0;ot(F,nt),nt+=F.length;for(let I=0,Tt=E.length;I<Tt;I++){const ft=E[I];ot(ft,nt),nt+=ft.length}n.addGroup(Z,s.length/3-Z,1)}function ot(Z,nt){let I=Z.length;for(;--I>=0;){const Tt=I;let ft=I-1;ft<0&&(ft=Z.length-1);for(let It=0,bt=h+m*2;It<bt;It++){const Gt=k*It,Pt=k*(It+1),L=nt+Tt+Gt,P=nt+ft+Gt,j=nt+ft+Pt,st=nt+Tt+Pt;wt(L,P,j,st)}}}function rt(Z,nt,I){c.push(Z),c.push(nt),c.push(I)}function _t(Z,nt,I){mt(Z),mt(nt),mt(I);const Tt=s.length/3,ft=v.generateTopUV(n,s,Tt-3,Tt-2,Tt-1);Ft(ft[0]),Ft(ft[1]),Ft(ft[2])}function wt(Z,nt,I,Tt){mt(Z),mt(nt),mt(Tt),mt(nt),mt(I),mt(Tt);const ft=s.length/3,It=v.generateSideWallUV(n,s,ft-6,ft-3,ft-2,ft-1);Ft(It[0]),Ft(It[1]),Ft(It[3]),Ft(It[1]),Ft(It[2]),Ft(It[3])}function mt(Z){s.push(c[Z*3+0]),s.push(c[Z*3+1]),s.push(c[Z*3+2])}function Ft(Z){o.push(Z.x),o.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return px(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new hc[s.type]().fromJSON(s)),new Si(n,t.options)}}const fx={generateTopUV:function(i,t,e,n,s){const o=t[e*3],r=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new pt(o,r),new pt(a,c),new pt(l,h)]},generateSideWallUV:function(i,t,e,n,s,o){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],d=t[n*3+2],p=t[s*3],u=t[s*3+1],g=t[s*3+2],x=t[o*3],m=t[o*3+1],f=t[o*3+2];return Math.abs(a-h)<Math.abs(r-l)?[new pt(r,1-c),new pt(l,1-d),new pt(p,1-g),new pt(x,1-f)]:[new pt(a,1-c),new pt(h,1-d),new pt(u,1-g),new pt(m,1-f)]}};function px(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const o=i[n];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class vo extends Ce{constructor(t=.5,e=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let d=t;const p=(e-t)/s,u=new Y,g=new pt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){const f=o+m/n*r;u.x=d*Math.cos(f),u.y=d*Math.sin(f),c.push(u.x,u.y,u.z),l.push(0,0,1),g.x=(u.x/e+1)/2,g.y=(u.y/e+1)/2,h.push(g.x,g.y)}d+=p}for(let x=0;x<s;x++){const m=x*(n+1);for(let f=0;f<n;f++){const v=f+m,M=v,_=v+n+1,T=v+n+2,b=v+1;a.push(M,_,b),a.push(_,T,b)}}this.setIndex(a),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(l,3)),this.setAttribute("uv",new ae(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vo(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ns extends Ce{constructor(t=new zn([new pt(0,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],o=[],r=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new ae(s,3)),this.setAttribute("normal",new ae(o,3)),this.setAttribute("uv",new ae(r,2));function l(h){const d=s.length/3,p=h.extractPoints(e);let u=p.shape;const g=p.holes;Ci.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,f=g.length;m<f;m++){const v=g[m];Ci.isClockWise(v)===!0&&(g[m]=v.reverse())}const x=Ci.triangulateShape(u,g);for(let m=0,f=g.length;m<f;m++){const v=g[m];u=u.concat(v)}for(let m=0,f=u.length;m<f;m++){const v=u[m];s.push(v.x,v.y,0),o.push(0,0,1),r.push(v.x,v.y)}for(let m=0,f=x.length;m<f;m++){const v=x[m],M=v[0]+d,_=v[1]+d,T=v[2]+d;n.push(M,_,T),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return mx(e,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const r=e[t.shapes[s]];n.push(r)}return new ns(n,t.curveSegments)}}function mx(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Ne extends Ce{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const h=[],d=new Y,p=new Y,u=[],g=[],x=[],m=[];for(let f=0;f<=n;f++){const v=[],M=f/n;let _=0;f===0&&r===0?_=.5/e:f===n&&c===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){const b=T/e;d.x=-t*Math.cos(s+b*o)*Math.sin(r+M*a),d.y=t*Math.cos(r+M*a),d.z=t*Math.sin(s+b*o)*Math.sin(r+M*a),g.push(d.x,d.y,d.z),p.copy(d).normalize(),x.push(p.x,p.y,p.z),m.push(b+_,1-M),v.push(l++)}h.push(v)}for(let f=0;f<n;f++)for(let v=0;v<e;v++){const M=h[f][v+1],_=h[f][v],T=h[f+1][v],b=h[f+1][v+1];(f!==0||r>0)&&u.push(M,_,b),(f!==n-1||c<Math.PI)&&u.push(_,T,b)}this.setIndex(u),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(x,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ne(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class kn extends Ce{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],c=[],l=[],h=new Y,d=new Y,p=new Y;for(let u=0;u<=n;u++)for(let g=0;g<=s;g++){const x=g/s*o,m=u/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(x),d.y=(t+e*Math.cos(m))*Math.sin(x),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),p.subVectors(d,h).normalize(),c.push(p.x,p.y,p.z),l.push(g/s),l.push(u/n)}for(let u=1;u<=n;u++)for(let g=1;g<=s;g++){const x=(s+1)*u+g-1,m=(s+1)*(u-1)+g-1,f=(s+1)*(u-1)+g,v=(s+1)*u+g;r.push(x,m,v),r.push(m,f,v)}this.setIndex(r),this.setAttribute("position",new ae(a,3)),this.setAttribute("normal",new ae(c,3)),this.setAttribute("uv",new ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class G extends Ws{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new he(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bh,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const eh={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class gx{constructor(t,e,n){const s=this;let o=!1,r=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,o===!1&&s.onStart!==void 0&&s.onStart(h,r,a),o=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){const d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=l.length;d<p;d+=2){const u=l[d],g=l[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null}}}const xx=new gx;class Nc{constructor(t){this.manager=t!==void 0?t:xx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,o){n.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Nc.DEFAULT_MATERIAL_NAME="__DEFAULT";class _x extends Nc{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=eh.get(t);if(r!==void 0)return o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0),r;const a=mo("img");function c(){h(),eh.add(t,this),e&&e(this),o.manager.itemEnd(t)}function l(d){h(),s&&s(d),o.manager.itemError(t),o.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(t),a.src=t,a}}class vx extends Nc{constructor(t){super(t)}load(t,e,n,s){const o=new hn,r=new _x(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},n,s),o}}class Oc extends $e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new he(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class pd extends Oc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new he(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ua=new Pe,nh=new Y,ih=new Y;class md{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ic,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;nh.setFromMatrixPosition(t.matrixWorld),e.position.copy(nh),ih.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ih),e.updateMatrixWorld(),ua.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ua),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ua)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const sh=new Pe,io=new Y,fa=new Y;class Mx extends md{constructor(){super(new Sn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pt(4,2),this._viewportCount=6,this._viewports=[new Ue(2,1,1,1),new Ue(0,1,1,1),new Ue(3,1,1,1),new Ue(1,1,1,1),new Ue(3,0,1,1),new Ue(1,0,1,1)],this._cubeDirections=[new Y(1,0,0),new Y(-1,0,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,1,0),new Y(0,-1,0)],this._cubeUps=[new Y(0,1,0),new Y(0,1,0),new Y(0,1,0),new Y(0,1,0),new Y(0,0,1),new Y(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),io.setFromMatrixPosition(t.matrixWorld),n.position.copy(io),fa.copy(n.position),fa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(fa),n.updateMatrixWorld(),s.makeTranslation(-io.x,-io.y,-io.z),sh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sh)}}class _r extends Oc{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Mx}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class wx extends md{constructor(){super(new Jh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class gd extends Oc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new wx}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class yx{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=oh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=oh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function oh(){return performance.now()}const rh=new Pe;class Fc{constructor(t,e,n=0,s=1/0){this.ray=new Wh(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Pc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return rh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rh),this}intersectObject(t,e=!0,n=[]){return pc(t,this,n,e),n.sort(ah),n}intersectObjects(t,e=!0,n=[]){for(let s=0,o=t.length;s<o;s++)pc(t[s],this,n,e);return n.sort(ah),n}}function ah(i,t){return i.distance-t.distance}function pc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const o=i.children;for(let r=0,a=o.length;r<a;r++)pc(o[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:yc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=yc);const xd=15.8905,Bc=49.0945,vr=6378137,Mo=Math.PI/180,_d=Math.cos(Bc*Mo);function Ve(i,t){const e=(i-xd)*Mo*vr*_d,n=-(t-Bc)*Mo*vr;return{x:e,z:n}}function vd(i,t){const e=xd+i/(Mo*vr*_d),n=Bc-t/(Mo*vr);return{lon:e,lat:n}}function sr(i){let t=1/0,e=-1/0,n=1/0,s=-1/0,o=0,r=0;for(const c of i)c.x<t&&(t=c.x),c.x>e&&(e=c.x),c.z<n&&(n=c.z),c.z>s&&(s=c.z),o+=c.x,r+=c.z;const a=i.length||1;return{minX:t,maxX:e,minZ:n,maxZ:s,width:e-t,depth:s-n,centerX:o/a,centerZ:r/a}}function ch(i){if(!i||i.length<3)return{centerX:0,centerZ:0,length:10,thickness:10,angle:0};let t=1/0,e=null;for(let n=0;n<i.length;n++){const s=i[n],o=i[(n+1)%i.length],r=o.x-s.x,a=o.z-s.z,c=Math.hypot(r,a);if(c<.2)continue;const l=r/c,h=a/c,d=-h,p=l;let u=1/0,g=-1/0,x=1/0,m=-1/0;for(const _ of i){const T=_.x*l+_.z*h,b=_.x*d+_.z*p;T<u&&(u=T),T>g&&(g=T),b<x&&(x=b),b>m&&(m=b)}const f=g-u,v=m-x,M=f*v;if(M<t){t=M;const _=(u+g)/2,T=(x+m)/2,b=_*l+T*d,C=_*h+T*p,R=f>=v,y=R?f:v,w=R?v:f,E=R?l:d,D=Math.atan2(-(R?h:p),E);e={centerX:b,centerZ:C,length:y,thickness:w,angle:D}}}return e||{centerX:0,centerZ:0,length:10,thickness:10,angle:0}}const Dn=new Map;function Sx(i="house"){const t=`facade:${i}`;if(Dn.has(t))return Dn.get(t);const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d"),s={house:{wall:"#f8f6f0",trim:"#ffffff",window:"#334155",glass:"#64748b",plinth:"#a8a29e"},historic:{wall:"#faf5e8",trim:"#ffffff",window:"#451a03",glass:"#475569",plinth:"#78716c"},commercial:{wall:"#f5f5f4",trim:"#ffffff",window:"#0f172a",glass:"#38bdf8",plinth:"#475569"},apartments:{wall:"#f1f5f9",trim:"#ffffff",window:"#1e293b",glass:"#475569",plinth:"#64748b"},industrial:{wall:"#cbd5e1",trim:"#e2e8f0",window:"#1e293b",glass:"#334155",plinth:"#475569"},garage:{wall:"#e7e5e4",trim:"#f5f5f4",window:"#292524",glass:"#57534e",plinth:"#78716c"},hotel_opera:{wall:"#d5cebc",trim:"#f8fafc",window:"#1e293b",glass:"#4b6178",plinth:"#bfb7a3"},radnice:{wall:"#d6d0c4",trim:"#efe9da",window:"#1e293b",glass:"#3b4e63",plinth:"#a8a29e"}},o=s[i]||s.house;n.fillStyle=o.wall,n.fillRect(0,0,256,256);for(let a=0;a<900;a++){const c=a*73%256,l=a*137%256;n.fillStyle=a%2===0?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.04)",n.fillRect(c,l,3,3)}if(i==="industrial"){n.fillStyle="rgba(0,0,0,0.08)";for(let a=0;a<256;a+=16)n.fillRect(a,0,2,256);n.fillStyle=o.glass,n.fillRect(16,40,224,48),n.strokeStyle=o.trim,n.lineWidth=4,n.strokeRect(16,40,224,48)}else if(i==="garage"){n.fillStyle="#64748b",n.fillRect(42,70,172,168),n.strokeStyle=o.trim,n.lineWidth=5,n.strokeRect(42,70,172,168),n.fillStyle="rgba(0,0,0,0.18)";for(let a=90;a<230;a+=18)n.fillRect(46,a,164,3)}else if(i==="hotel_opera"){n.fillStyle="rgba(0,0,0,0.08)";for(let h=0;h<256;h+=64)n.fillRect(h,0,2,256);n.fillStyle=o.plinth,n.fillRect(0,232,256,24),n.fillStyle="rgba(0,0,0,0.1)",n.fillRect(0,230,256,3);const a=58,c=114;n.fillStyle=o.trim,n.fillRect(0,a-6,256,c+12);const l=n.createLinearGradient(0,a,0,a+c);l.addColorStop(0,o.glass),l.addColorStop(1,o.window),n.fillStyle=l,n.fillRect(0,a,256,c),n.fillStyle=o.trim;for(let h=0;h<256;h+=64)n.fillRect(h-3,a,6,c),n.fillRect(h+30,a,3,c);n.fillStyle="#9ca3af",n.fillRect(0,a+c+6,256,6)}else if(i==="radnice"){n.fillStyle=o.plinth,n.fillRect(0,224,256,32),n.fillStyle="rgba(0,0,0,0.08)",n.fillRect(0,222,256,3);for(const a of[26,98,170]){n.fillStyle=o.trim,n.fillRect(a-5,42,66,132),n.fillStyle="#8b5e34",n.fillRect(a-2,45,60,126);const c=n.createLinearGradient(a,48,a+54,168);c.addColorStop(0,o.glass),c.addColorStop(1,o.window),n.fillStyle=c,n.fillRect(a+2,48,52,120),n.fillStyle=o.trim,n.fillRect(a+26,48,4,120),n.fillRect(a+2,102,52,4)}n.fillStyle="#1d4ed8",n.fillRect(96,188,64,26),n.strokeStyle="#f8fafc",n.lineWidth=2,n.strokeRect(96,188,64,26)}else{n.fillStyle=o.plinth,n.fillRect(0,238,256,18);const a=i==="apartments"?68:54,c=i==="historic"?112:96,l=i==="historic"?58:68;for(const h of[34,152]){n.fillStyle=o.trim,n.fillRect(h-6,l-6,a+12,c+12);const d=n.createLinearGradient(h,l,h+a,l+c);d.addColorStop(0,o.glass),d.addColorStop(1,o.window),n.fillStyle=d,n.fillRect(h,l,a,c),n.fillStyle=o.trim,n.fillRect(h+a/2-2,l,4,c),n.fillRect(h,l+c*.45,a,4),n.fillStyle=o.plinth,n.fillRect(h-8,l+c+4,a+16,7)}}const r=new Ye(e);return r.wrapS=Ke,r.wrapT=Ke,r.colorSpace=ve,r.repeat.set(1/6,1/3.2),Dn.set(t,r),r}function Di(i="tile"){const t=`roof:${i}`;if(Dn.has(t))return Dn.get(t);const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d");if(i==="flat"){n.fillStyle="#64748b",n.fillRect(0,0,256,256);for(let o=0;o<1200;o++)n.fillStyle=o%2===0?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.07)",n.fillRect(o*59%256,o*97%256,3,3)}else{n.fillStyle="#c86042",n.fillRect(0,0,256,256);const o=20,r=24;for(let a=0;a*o<256;a++){const c=a*o,l=a%2*(r/2);for(let h=-1;h*r<256+r;h++){const d=h*r+l,p=(a*31+h*17&7)-3;n.fillStyle=p>0?`rgba(255,245,230,${p*.025})`:`rgba(30,10,5,${-p*.03})`,n.fillRect(d,c,r-2,o-2),n.fillStyle="rgba(20,8,4,0.28)",n.fillRect(d+r-2,c,2,o)}n.fillStyle="rgba(20,8,4,0.34)",n.fillRect(0,c+o-2,256,2)}}const s=new Ye(e);return s.wrapS=Ke,s.wrapT=Ke,s.colorSpace=ve,s.anisotropy=4,s.repeat.set(1/3.2,1/3.2),Dn.set(t,s),s}function bx(i="asphalt_plain"){const t=`road:${i}`;if(Dn.has(t))return Dn.get(t);const e=document.createElement("canvas");e.width=256,e.height=512;const n=e.getContext("2d");if(i==="footway"){n.fillStyle="#a3a8ae",n.fillRect(0,0,256,512);for(let o=0;o<1600;o++)n.fillStyle=o%2===0?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.06)",n.fillRect(o*73%256,o*139%512,3,3);n.fillStyle="rgba(40,48,58,0.22)";for(let o=0;o<512;o+=32)n.fillRect(0,o,256,2);n.fillRect(0,0,8,512),n.fillRect(248,0,8,512)}else if(i==="track"){n.fillStyle="#8b5e3c",n.fillRect(0,0,256,512);for(let o=0;o<2e3;o++)n.fillStyle=o%2===0?"rgba(255,235,205,0.07)":"rgba(30,18,8,0.12)",n.fillRect(o*67%256,o*113%512,4,4)}else{n.fillStyle=i==="asphalt_marked"?"#3d444e":"#4a525e",n.fillRect(0,0,256,512);for(let o=0;o<3200;o++)n.fillStyle=o%2===0?"rgba(255,255,255,0.045)":"rgba(10,14,20,0.09)",n.fillRect(o*53%256,o*197%512,2,2);n.fillStyle="rgba(15,20,28,0.12)",n.fillRect(46,0,44,512),n.fillRect(166,0,44,512),n.fillStyle="#7b838e",n.fillRect(0,0,8,512),n.fillRect(248,0,8,512),i==="asphalt_marked"&&(n.fillStyle="rgba(241,245,249,0.75)",n.fillRect(14,0,5,512),n.fillRect(237,0,5,512),n.fillStyle="rgba(248,250,252,0.86)",n.fillRect(124,32,8,192),n.fillRect(124,288,8,192))}const s=new Ye(e);return s.wrapS=yi,s.wrapT=Ke,s.colorSpace=ve,s.anisotropy=4,s.repeat.set(1,1/12),Dn.set(t,s),s}function Ex(){const i="terrain:grass";if(Dn.has(i))return Dn.get(i);const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");e.fillStyle="#e5ead8",e.fillRect(0,0,512,512);for(let s=0;s<6500;s++){const o=s*89%512,r=s*151%512;e.fillStyle=s%3===0?"rgba(255,255,255,0.08)":"rgba(45,65,30,0.07)",e.fillRect(o,r,4,4)}const n=new Ye(t);return n.wrapS=Ke,n.wrapT=Ke,n.colorSpace=ve,n.anisotropy=4,n.repeat.set(360,360),Dn.set(i,n),n}function mc(i,t,e,n){const s=document.createElement("canvas");s.width=512,s.height=96;const o=s.getContext("2d");o.font="bold 34px system-ui, -apple-system, sans-serif";const r=o.measureText(i),c=Math.min(490,Math.max(140,r.width+28*2)),l=(512-c)/2;o.fillStyle="rgba(15, 23, 42, 0.82)",lh(o,l,14,c,64,16),o.fill(),o.strokeStyle="rgba(253, 230, 138, 0.75)",o.lineWidth=3,lh(o,l,14,c,64,16),o.stroke(),o.fillStyle="#f8fafc",o.textAlign="center",o.textBaseline="middle",o.fillText(i,256,47,460);const h=new Ye(s);h.colorSpace=ve;const d=new od({map:h,transparent:!0,depthWrite:!1}),p=new Dg(d);return p.position.set(t,e,n),p.scale.set(18,3.4,1),p}function lh(i,t,e,n,s,o){i.beginPath(),i.moveTo(t+o,e),i.lineTo(t+n-o,e),i.quadraticCurveTo(t+n,e,t+n,e+o),i.lineTo(t+n,e+s-o),i.quadraticCurveTo(t+n,e+s,t+n-o,e+s),i.lineTo(t+o,e+s),i.quadraticCurveTo(t,e+s,t,e+s-o),i.lineTo(t,e+o),i.quadraticCurveTo(t,e,t+o,e),i.closePath()}const hh=Ve(15.88279,49.10027);class Tx{constructor(){this.enabled=!0,this.grid=null,this.mesh=null,this.meshSize=0,this.meshSegments=0,this.meshHeights=null,this.bridges=[],this.waterways=[],this.moatZones=[]}setMoatZones(t){this.moatZones=t||[],this.updateGeometry()}getMoatCarve(t,e){if(!this.moatZones.length)return 0;let n=0;for(let s=0;s<this.moatZones.length;s++){const o=this.moatZones[s];if(t<o.minX||t>o.maxX||e<o.minZ||e>o.maxZ)continue;let r=!1;const a=o.pts;for(let u=0,g=a.length-1;u<a.length;g=u++){const x=a[u].x,m=a[u].z,f=a[g].x,v=a[g].z;m>e!=v>e&&t<(f-x)*(e-m)/(v-m+1e-9)+x&&(r=!r)}if(!r)continue;let c=1/0;for(let u=0;u<a.length;u++){const g=a[u],x=a[(u+1)%a.length],m=x.x-g.x,f=x.z-g.z,v=m*m+f*f,M=v>1e-6?Math.max(0,Math.min(1,((t-g.x)*m+(e-g.z)*f)/v)):0,_=g.x+M*m,T=g.z+M*f,b=(t-_)*(t-_)+(e-T)*(e-T);b<c&&(c=b)}const l=Math.sqrt(c),h=Math.min(1,l/o.rampWidth),p=h*h*(3-2*h)*o.depth;p>n&&(n=p)}return n}setWaterways(t){this.waterways=t||[],this.updateGeometry()}getWaterwayCarve(t,e){if(!this.waterways.length)return{depth:0,bankT:0};let n=0,s=0;for(let o=0;o<this.waterways.length;o++){const r=this.waterways[o];if(t<r.minX||t>r.maxX||e<r.minZ||e>r.maxZ)continue;let a=1/0;for(let l=0;l<r.segs.length;l++){const h=r.segs[l],d=t-h.ax,p=e-h.az,u=Math.max(0,Math.min(1,(d*h.dx+p*h.dz)/h.lenSq)),g=h.ax+u*h.dx,x=h.az+u*h.dz,m=(t-g)*(t-g)+(e-x)*(e-x);m<a&&(a=m)}const c=r.halfWidth+r.bankWidth;if(a<c*c){const l=Math.sqrt(a);let h=0;if(l<=r.halfWidth)h=1;else{const p=(l-r.halfWidth)/r.bankWidth;h=1-p*p*(3-2*p)}const d=h*r.depth;d>n&&(n=d),h>s&&(s=h)}}return{depth:n,bankT:s}}addBridgeSurface({ax:t,az:e,bx:n,bz:s,halfWidth:o,getHeightAtT:r}){const a=n-t,c=s-e,l=a*a+c*c;l<1e-4||this.bridges.push({ax:t,az:e,bx:n,bz:s,dx:a,dz:c,lenSq:l,len:Math.sqrt(l),halfWidth:o,getHeightAtT:r})}async loadOptionalDem(t="terrain.json"){const e=[t,"/"+t.replace(/^\/+/,""),"game/dist/"+t.replace(/^\/+/,""),"/game/dist/"+t.replace(/^\/+/,"")];for(const n of e)try{const s=await fetch(n);if(!s.ok)continue;const o=await s.json();if(!o||!Array.isArray(o.heights)||!o.cols||!o.rows)continue;const r=o.baseElevation??0,a=new Float32Array(o.heights.length);for(let c=0;c<o.heights.length;c++)a[c]=o.heights[c]-r;return this.grid={minX:o.minX,maxX:o.maxX,minZ:o.minZ,maxZ:o.maxZ,cols:o.cols,rows:o.rows,heights:a},!0}catch{}return!1}getHeight(t,e){if(!this.enabled)return 0;let n;if(this.grid)n=this.sampleGrid(t,e);else{const s=Math.abs((t-100)*.65+(e-40)*.76),o=Math.min(26,Math.pow(s/260,1.45)*9.5),r=Math.sin(t*.0032)*Math.cos(e*.0028)*3.8+Math.sin((t+e)*.0065)*1.4,a=Math.hypot(t,e),c=Math.min(1,Math.max(.15,(a-120)/350)),l=(t-hh.x)**2+(e-hh.z)**2,h=11*Math.exp(-l/200);n=(o+r)*c+h}return this.waterways.length&&(n-=this.getWaterwayCarve(t,e).depth),this.moatZones.length&&(n-=this.getMoatCarve(t,e)),n}sampleGrid(t,e){const n=this.grid,s=Math.max(0,Math.min(1,(t-n.minX)/(n.maxX-n.minX))),o=Math.max(0,Math.min(1,(e-n.minZ)/(n.maxZ-n.minZ))),r=s*(n.cols-1),a=o*(n.rows-1),c=Math.floor(r),l=Math.floor(a),h=Math.min(n.cols-1,c+1),d=Math.min(n.rows-1,l+1),p=r-c,u=a-l,g=n.heights[l*n.cols+c],x=n.heights[l*n.cols+h],m=n.heights[d*n.cols+c],f=n.heights[d*n.cols+h],v=g*(1-p)+x*p,M=m*(1-p)+f*p;return v*(1-u)+M*u}_mapAxis(t,e){const n=Math.abs(t);return Math.sign(t)*(.18*n+.82*n*n)*e}_unmapAxis(t,e){const n=Math.min(1,Math.abs(t)/e),s=(-.18+Math.sqrt(.18*.18+4*.82*n))/(2*.82);return Math.sign(t)*s}createMesh(t=3600,e=128){const n=new an(t,t,e,e);n.rotateX(-Math.PI/2);const s=t*.5,o=n.attributes.position,r=e+1;for(let c=0;c<=e;c++){const l=c/e*2-1,h=this._mapAxis(l,s);for(let d=0;d<=e;d++){const p=d/e*2-1,u=this._mapAxis(p,s),g=c*r+d;o.setX(g,u),o.setZ(g,h)}}this.geometry=n,this.meshSize=t,this.meshSegments=e,this.meshHeights=new Float32Array((e+1)*(e+1)),this.updateGeometry();const a=new G({map:Ex(),vertexColors:!0,roughness:.94,metalness:.01});return this.mesh=new S(n,a),this.mesh.receiveShadow=!0,this.mesh}getSurfaceHeight(t,e,n=null){if(!this.enabled)return 0;let s;if(!this.meshHeights||!this.meshSegments||!this.meshSize)s=this.getHeight(t,e);else{const o=this.meshSize*.5,r=this.meshSegments;if(Math.abs(t)>=o||Math.abs(e)>=o)s=this.getHeight(t,e);else{const a=(this._unmapAxis(t,o)+1)*.5*r,c=(this._unmapAxis(e,o)+1)*.5*r,l=Math.min(r-1,Math.max(0,Math.floor(a))),h=Math.min(r-1,Math.max(0,Math.floor(c))),d=a-l,p=c-h,u=r+1,g=this.meshHeights[h*u+l],x=this.meshHeights[h*u+(l+1)],m=this.meshHeights[(h+1)*u+l],f=this.meshHeights[(h+1)*u+(l+1)];d+p<=1?s=g+d*(x-g)+p*(m-g):s=f+(1-d)*(m-f)+(1-p)*(x-f)}}for(let o=0;o<this.bridges.length;o++){const r=this.bridges[o],a=t-r.ax,c=e-r.az,l=(a*r.dx+c*r.dz)/r.lenSq;if(l>=-.02&&l<=1.02&&Math.abs(a*-r.dz+c*r.dx)/r.len<=r.halfWidth){const d=r.getHeightAtT(Math.max(0,Math.min(1,l)));d>s&&(n===null||n>=d-1.4)&&(s=d)}}return s}updateGeometry(){if(!this.geometry)return;const t=this.geometry.attributes.position,e=new Float32Array(t.count*3),n=new he;for(let s=0;s<t.count;s++){const o=t.getX(s),r=t.getZ(s),a=this.getHeight(o,r);t.setY(s,a),this.meshHeights&&(this.meshHeights[s]=a);const c=Math.max(0,Math.min(1,a/75));let l=.32+c*.14,h=.48+c*.1,d=.26+c*.08;const p=o>=-285&&o<=205&&r>=50&&r<=490;if(p?n.setHex(1409085):n.setRGB(l,h,d),this.moatZones.length){const u=this.getMoatCarve(o,r);if(u>.25){const g=Math.min(1,u/3.4);n.lerp(new he(1988130),g)}}if(this.waterways.length){const u=this.getWaterwayCarve(o,r).bankT;if(u>(p?.55:.05)){const x=p?(u-.55)/.45:u;n.lerp(new he(p?1467700:6050630),x)}}e[s*3]=n.r,e[s*3+1]=n.g,e[s*3+2]=n.b}this.geometry.setAttribute("color",new rn(e,3)),t.needsUpdate=!0,this.geometry.computeVertexNormals()}}function Ss(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,c=new Ce;let l=0;for(let h=0;h<i.length;++h){const d=i[h];let p=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in d.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;o[u]===void 0&&(o[u]=[]),o[u].push(d.attributes[u]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in d.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[u]===void 0&&(r[u]=[]),r[u].push(d.morphAttributes[u])}if(t){let u;if(e)u=d.index.count;else if(d.attributes.position!==void 0)u=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,h),l+=u}}if(e){let h=0;const d=[];for(let p=0;p<i.length;++p){const u=i[p].index;for(let g=0;g<u.count;++g)d.push(u.getX(g)+h);h+=i[p].attributes.position.count}c.setIndex(d)}for(const h in o){const d=dh(o[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(const h in r){const d=r[h][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let p=0;p<d;++p){const u=[];for(let x=0;x<r[h].length;++x)u.push(r[h][x][p]);const g=dh(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function dh(i){let t,e,n,s=-1,o=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*e}const r=new t(o),a=new rn(r,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const d=c/e;for(let p=0,u=h.count;p<u;p++)for(let g=0;g<e;g++){const x=h.getComponent(p,g);a.setComponent(p+d,g,x)}}else r.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}class Md{constructor(t=25){this.cellSize=t,this.cells=new Map,this.colliders=[]}clear(){this.cells.clear(),this.colliders=[]}addBuilding(t){const e=this.colliders.length;this.colliders.push(t);const n=Math.floor(t.minX/this.cellSize),s=Math.floor(t.maxX/this.cellSize),o=Math.floor(t.minZ/this.cellSize),r=Math.floor(t.maxZ/this.cellSize);for(let a=n;a<=s;a++)for(let c=o;c<=r;c++){const l=`${a},${c}`;let h=this.cells.get(l);h||(h=[],this.cells.set(l,h)),h.push(e)}}queryCircle(t,e,n){const s=Math.floor((t-n)/this.cellSize),o=Math.floor((t+n)/this.cellSize),r=Math.floor((e-n)/this.cellSize),a=Math.floor((e+n)/this.cellSize),c=new Set,l=[];for(let h=s;h<=o;h++)for(let d=r;d<=a;d++){const p=this.cells.get(`${h},${d}`);if(p)for(const u of p)c.has(u)||(c.add(u),l.push(this.colliders[u]))}return l}getRoofHeightAt(t,e){let n=-1/0;const s=this.queryCircle(t,e,.5);for(const o of s)o.roofY===void 0||o.skipRoofBox||t<o.minX||t>o.maxX||e<o.minZ||e>o.maxZ||(o.points&&o.points.length>=3?gc(t,e,o.points)&&o.roofY>n&&(n=o.roofY):o.roofY>n&&(n=o.roofY));return n}resolveCircle(t,e,n,s=null){let o=t,r=e,a=!1,c=0,l=0;for(let h=0;h<3;h++){let d=!1;const p=this.queryCircle(o,r,n+1.5);for(const u of p)if(!(s!==null&&u.roofY!==void 0&&s>=u.roofY-.6)&&!(o+n<u.minX||o-n>u.maxX||r+n<u.minZ||r-n>u.maxZ))if(u.points&&u.points.length>=3){const g=Ax(o,r,n,u.points);g&&(o+=g.dx,r+=g.dz,a=!0,d=!0,c=g.nx,l=g.nz)}else{const g=Math.max(u.minX,Math.min(o,u.maxX)),x=Math.max(u.minZ,Math.min(r,u.maxZ)),m=o-g,f=r-x,v=m*m+f*f;if(v<n*n){const M=Math.sqrt(v)||1e-4,_=n-M,T=m/M,b=f/M;o+=T*_,r+=b*_,a=!0,d=!0,c=T,l=b}}if(!d)break}return{x:o,z:r,collided:a,normalX:c,normalZ:l}}}function gc(i,t,e){let n=!1;for(let s=0,o=e.length-1;s<e.length;o=s++){const r=e[s].x,a=e[s].z,c=e[o].x,l=e[o].z;a>t!=l>t&&i<(c-r)*(t-a)/(l-a+1e-9)+r&&(n=!n)}return n}function Ax(i,t,e,n){let s=1/0,o=i,r=t,a=0,c=0,l=1,h=0;for(let m=0;m<n.length;m++){const f=n[m],v=n[(m+1)%n.length],M=v.x-f.x,_=v.z-f.z,T=M*M+_*_;if(T<1e-8)continue;const b=Math.max(0,Math.min(1,((i-f.x)*M+(t-f.z)*_)/T)),C=f.x+b*M,R=f.z+b*_,y=i-C,w=t-R,E=y*y+w*w;E<s&&(s=E,o=C,r=R,a=f.x,c=f.z,l=v.x,h=v.z)}const d=gc(i,t,n);if(!d&&s>=e*e)return null;const p=Math.sqrt(s);let u,g;if(p>1e-5)u=(i-o)/p,g=(t-r)/p,d&&(u=-u,g=-g);else{const m=l-a,f=h-c,v=Math.hypot(m,f)||1;u=-f/v,g=m/v,gc(i+u*.05,t+g*.05,n)&&(u=-u,g=-g)}if(d){const m=e+p;return{dx:u*m,dz:g*m,nx:u,nz:g}}const x=e-p;return{dx:u*x,dz:g*x,nx:u,nz:g}}const ks={namesti:{label:"Náměstí Míru",lon:15.8929,lat:49.09445},zamek:{label:"Zámek Jaroměřice nad Rokytnou",lon:15.89195,lat:49.09338},kostel:{label:"Kostel sv. Markéty",lon:15.891,lat:49.0939},radnice:{label:"Radnice",lon:15.8932,lat:49.094},ebott:{label:"Hora Ebott",lon:15.88279,lat:49.10027},bonov:{label:"Boňov",lon:15.9186,lat:49.1178},ohrazenice:{label:"Ohrazenice",lon:15.8911,lat:49.0557},popovice:{label:"Popovice",lon:15.8603,lat:49.0978},prilozany:{label:"Příložany",lon:15.9295,lat:49.102},ratiborice:{label:"Ratibořice",lon:15.9079,lat:49.1326},vacenovice:{label:"Vacenovice",lon:15.8682,lat:49.1225},blatnice:{label:"Blatnice",lon:15.87025,lat:49.06941},bohusice:{label:"Bohušice",lon:15.85232,lat:49.08532},lesunky:{label:"Lesůňky",lon:15.84157,lat:49.10775},lukov:{label:"Lukov",lon:15.832,lat:49.073},pristpo:{label:"Příštpo",lon:15.938,lat:49.072}};function Cx(i,t,e){const n=((t==null?void 0:t.name)||"").toLowerCase();if(i==="way/92440227"||(t==null?void 0:t.historic)==="castle"||n.includes("zámek"))return"zamek";if(i==="way/92440224"||(t==null?void 0:t.building)==="church"||n.includes("markét"))return"kostel";if(i==="way/322209817"||(t==null?void 0:t.building)==="chapel"&&n.includes("vít"))return"kaple_ohrazenice";if(i==="way/358380911"||(t==null?void 0:t.building)==="school"&&n.includes("březin"))return"zs_breziny";if(i==="way/113942423")return"hotel_opera";if(i==="way/358381165")return"od_rokyta";if(i==="way/127708726"||n.includes("radnice"))return"radnice";if(i==="way/358381087"||(t==null?void 0:t.building)==="chapel"&&n.includes("kateřin"))return"kaple_katerina";if(i==="way/380109231"||(t==null?void 0:t.building)==="chapel"&&n.includes("antonín"))return"kaple_popovice";if(i==="way/380110467")return"kaple_prilozany";if(i==="way/358380946")return"kaple_josef";if(i==="way/358382939")return"stara_zbrojnice";if(i==="way/831217442"||(t==null?void 0:t.amenity)==="fire_station"||n.includes("hasiči"))return"nova_zbrojnice";if(i==="way/379154516"||(t==null?void 0:t.amenity)==="bus_station"||n.includes("autobusové nádraží"))return"autobusove_nadrazi";const s=Ve(15.8825,49.0985);return(t==null?void 0:t.railway)==="station"||n.includes("nádraží")||Math.hypot(e.x-s.x,e.z-s.z)<35?"nadrazi":null}function Rx(i,t,e,n=null,s=null){const o=new te,r=i==="zamek"?125.87:n&&["nova_zbrojnice","stara_zbrojnice","autobusove_nadrazi","hotel_opera","od_rokyta","k_raji_405","radnice"].includes(i)?n.centerX:t.centerX,a=i==="zamek"?85.97:n&&["nova_zbrojnice","stara_zbrojnice","autobusove_nadrazi","hotel_opera","od_rokyta","k_raji_405","radnice"].includes(i)?n.centerZ:t.centerZ;if(o.position.set(r,e,a),i==="zamek"?Px(o,t,r,a,e,s):i==="kostel"?Ix(o,t):i==="radnice"||(i==="stara_zbrojnice"?Bx(o,t,n):i==="nova_zbrojnice"?kx(o,t,n):i==="nadrazi"?Lx(o,t):i==="autobusove_nadrazi"?Fx(o,t,n):i==="kaple_ohrazenice"?zx(o,t):i==="zs_breziny"?Dx(o,t):i==="kaple_katerina"?Ux(o,t):i==="kaple_popovice"?Nx(o,t):i==="kaple_prilozany"?Ox(o,t):i==="kaple_josef"?Wx(o,t):i==="hotel_opera"?Hx(o,t,n):i==="od_rokyta"?Gx(o,t,n):i==="zdravotni_stredisko"?Vx(o,t):i==="k_raji_405"&&Xx(o,t,n)),i!=="zamek"&&n){const c=new G({color:9142642,roughness:.9}),l=5.4,h=new U(n.length*.92,l,n.width*.92),d=new S(h,c);d.position.set(0,-l/2+.15,0),d.rotation.y=-n.angle,o.add(d)}return o.traverse(c=>{c.isMesh&&(c.castShadow=!0,c.receiveShadow=!0)}),o}function Px(i,t,e=125.87,n=85.97,s=0,o=null){i.rotation.y=-.2888;const a=Math.max(66,Math.min(92,t.width*.94)),c=Math.max(46,Math.min(72,t.depth*.92)),l=(St,xt,$,et,ot)=>{if(!o)return;const rt=Math.cos(-.2888),_t=Math.sin(-.2888),wt=$*.5,mt=et*.5,Ft=[[-wt,-mt],[wt,-mt],[wt,mt],[-wt,mt]].map(([I,Tt])=>{const ft=St+I,It=xt+Tt;return{x:e+ft*rt+It*_t,z:n-ft*_t+It*rt}}),Z=Ft.map(I=>I.x),nt=Ft.map(I=>I.z);o.addBuilding({minX:Math.min(...Z),maxX:Math.max(...Z),minZ:Math.min(...nt),maxZ:Math.max(...nt),roofY:s+ot,points:Ft})},h=new G({color:16043883,roughness:.76}),d=new G({color:14264120,roughness:.78}),p=new G({color:16710119,roughness:.68}),u=new G({map:Di("tile"),color:12730636,roughness:.65}),g=new G({color:1976635,roughness:.3,metalness:.2}),x=new G({color:4531993,roughness:.75}),m={wallMat:h,ochreDarkMat:d,trimMat:p,roofMat:u,winMat:g,shutterMat:x,addZamekCollider:l},f=15.2,v=12.5;or(i,0,0,a,v,f,4.6,!0,m,{longBays:11,endBays:3});const _=16.5,T=v+3.2,b=f+2.4,C=new S(new U(_,b,T),h);C.position.set(0,b/2,0),i.add(C);const R=new S(new U(_+.4,7.4,T+.4),d);R.position.set(0,-1.5,0),i.add(R);for(const St of[1.6,5.2,10,14.5,b]){const xt=new S(new U(_+.5,.5,T+.5),p);xt.position.set(0,St,0),i.add(xt)}for(const St of[-1,1]){const xt=St*(T/2+.06);for(let $=0;$<4;$++){const et=-_/2+.8+$*((_-1.6)/3),ot=new S(new U(.95,b,.35),d);ot.position.set(et,b/2,xt),i.add(ot)}for(let $=-1;$<=1;$++){const et=$*4.6;if($===0){const rt=new S(new U(2.4,3.8,.35),g);rt.position.set(et,1.9,xt),i.add(rt)}else Is(i,et,3,xt,0,m,!1);Is(i,et,7.6,xt,0,m,!0),Is(i,et,12.2,xt,0,m,!1);const ot=new S(new U(1.7,2.2,.3),g);ot.position.set(et,16,xt),i.add(ot)}}const y=Nn(_+.6,T+.6,4,!1,u);y.position.set(0,b,0),i.add(y);for(const St of[-1,1]){const xt=Ri(_-.4,3.7,p);xt.position.set(0,b,St*(T/2+.14)),St<0&&(xt.rotation.y=Math.PI),i.add(xt)}const w=c*.44,E=a*.36,z=v/2+w/2-1;for(const St of[-1,1]){const xt=St*E;or(i,xt,z,v,w,f-.6,3.8,!1,m,{longBays:7,endBays:3,addFrontPortal:!0,addAtticPanels:!0});const $=Ri(v-.4,3.5,p);$.position.set(xt,f+2.4,z+w/2+.12),i.add($)}const D=c*.38,F=-(v/2+D/2-1);for(const St of[-1,1]){const xt=St*E;or(i,xt,F,v,D,f-1.2,3.8,!1,m,{longBays:6,endBays:3,addAtticPanels:!0});const $=Ri(v-.4,3.5,p);$.position.set(xt,f+1.8,F-D/2-.12),$.rotation.y=Math.PI,i.add($)}const B=F-D/2+1.5,k=8;for(const St of[-1,1]){const xt=new S(new U(1.4,4.2+k,1.4),p);xt.position.set(St*4.5,(4.2-k)*.5,B),i.add(xt),l(St*4.5,B,1.4,1.4,4.2)}const q=E-v/2-5,W=(E-v/2+4.5)/2,ct=new S(new U(q,1.6+k,.7),p);ct.position.set(-W,(1.6-k)*.5,B),i.add(ct),l(-W,B,q,.7,1.6);const it=ct.clone();it.position.x=W,i.add(it),l(W,B,q,.7,1.6);const Mt=16;or(i,-a/2-Mt/2+2,-2,Mt,10.5,12.2,3.4,!0,m,{longBays:3,endBays:2})}function Is(i,t,e,n,s,o,r=!1){const a=new te;a.position.set(t,e,n),a.rotation.y=s;const c=new S(new U(1.9,2.7,.18),o.trimMat);a.add(c);const l=new S(new U(1.35,2.25,.24),r?o.shutterMat:o.winMat);if(a.add(l),r){const h=new S(new U(2.2,.3,.34),o.trimMat);h.position.y=1.5,a.add(h)}i.add(a)}function or(i,t,e,n,s,o,r,a,c,l={}){var b;const{wallMat:h,ochreDarkMat:d,trimMat:p,roofMat:u}=c,g=l.addAtticPanels?o+3:o,x=new S(new U(n,g,s),h);x.position.set(t,g/2,e),i.add(x),(b=c.addZamekCollider)==null||b.call(c,t,e,n,s,g);const m=new S(new U(n+.4,7.4,s+.4),d);m.position.set(t,-1.5,e),i.add(m);for(const C of[2.3,6.4,10.6,o-.15,g-.15]){if(C>g)continue;const R=new S(new U(n+.5,.38,s+.5),p);R.position.set(t,C,e),i.add(R)}const f=Nn(n+.8,s+.8,r,a,u);f.position.set(t,g,e),i.add(f);const v=new S(new U(1.2,r+1.4,1.2),p);v.position.set(t+(a?n*.22:0),g+(r+1.4)/2,e+(a?0:s*.2)),i.add(v);const M=[4.3,8.5,12.6].filter(C=>C+1.5<=o),_=l.longBays||7;if(a){const C=(n-3.6)/_;for(let R=0;R<_;R++){const y=t-(_-1)*C/2+R*C;for(const w of[-1,1]){const E=e+w*(s/2+.05);M.forEach((z,D)=>Is(i,y,z,E,0,c,D===1))}}}else{const C=(s-3.6)/_;for(let R=0;R<_;R++){const y=e-(_-1)*C/2+R*C;for(const w of[-1,1]){const E=t+w*(n/2+.05);M.forEach((z,D)=>Is(i,E,z,y,Math.PI/2,c,D===1))}}}const T=l.endBays||3;if(!a){const C=(n-2.6)/T;for(const R of[-1,1]){const y=e+R*(s/2+.05);for(let w=0;w<=T;w++){const E=t-n/2+.65+w*((n-1.3)/T),z=new S(new U(.75,g-2.3,.26),d);z.position.set(E,2.3+(g-2.3)/2,y),i.add(z)}for(let w=0;w<T;w++){const E=t-(T-1)*C/2+w*C;if(M.forEach((z,D)=>Is(i,E,z,y,0,c,D===1)),l.addAtticPanels){const z=new S(new U(2.2,2.1,.2),p);z.position.set(E,o+1.45,y),i.add(z)}}if(l.addFrontPortal&&R>0){const w=new S(new U(2.1,2.1,.28),c.winMat);w.position.set(t,1.05,y),i.add(w)}}}}function Nn(i,t,e,n,s){const o=i/2,r=t/2,a=new zn;if(n){a.moveTo(-r,0),a.lineTo(r,0),a.lineTo(0,e),a.closePath();const l=new Si(a,{depth:i,bevelEnabled:!1});return l.rotateY(Math.PI/2),l.translate(-o,0,0),new S(l,s)}a.moveTo(-o,0),a.lineTo(o,0),a.lineTo(0,e),a.closePath();const c=new Si(a,{depth:t,bevelEnabled:!1});return c.translate(0,0,-r),new S(c,s)}function Ri(i,t,e){const n=i/2,s=new zn;s.moveTo(-n,0),s.lineTo(n,0),s.lineTo(0,t),s.closePath();const o=new ns(s);return new S(o,e)}function Ix(i,t){const e=Math.max(22,Math.min(34,t.width*.88)),n=Math.max(30,Math.min(46,t.depth*.88)),s=e*.48,o=Math.max(s*.94,n*.46),r=new G({color:16446432,roughness:.78}),a=new G({color:14854203,roughness:.74}),c=new G({color:3883596,roughness:.48,metalness:.25}),l=new G({color:5397352,roughness:.45,metalness:.3}),h=new G({color:1976635,roughness:.35,metalness:.2}),d=new G({color:16436245,roughness:.25,metalness:.8});new G({color:16317180,roughness:.3});const p=.24,u=-Math.PI/2+p,g=Math.PI*2-p*2,x=new S(new Ht(s+.5,s+.7,7.4,24,1,!0,u,g),a);x.scale.set(1,1,o/s),x.position.set(0,-1.3,-n*.04),i.add(x);const m=new S(new Ht(s+.52,s+.52,.35,24,1,!1,u,g),a);m.scale.set(1,1,o/s),m.position.set(0,2.25,-n*.04),i.add(m);const f=14.5,v=new S(new Ht(s,s,f,24,1,!0,u,g),r);v.scale.set(1,1,o/s),v.position.set(0,2.4+f/2,-n*.04),i.add(v);const M=document.createElement("canvas");M.width=512,M.height=256;const _=M.getContext("2d");_.fillStyle="#e7d8c5",_.fillRect(0,0,512,256);const T=_.createLinearGradient(0,0,0,72);T.addColorStop(0,"#c29b70"),T.addColorStop(.5,"#9f7b65"),T.addColorStop(1,"#d8c3a5"),_.fillStyle=T,_.fillRect(0,0,512,72);for(let O=0;O<4;O++){const N=O*128;_.fillStyle="#b98374",_.fillRect(N+6,72,24,184),_.fillStyle="#d4af37",_.fillRect(N+4,72,28,12),_.fillStyle="#5c4033",_.fillRect(N+48,110,54,95)}const b=new Ye(M);b.wrapS=Ke,b.colorSpace=ve,b.repeat.set(3,1);const C=new G({map:b,roughness:.72,side:Qe}),R=new S(new Ht(s-.55,s-.55,f+2.4,24,1,!0,u,g),C);R.scale.set(1,1,o/s),R.position.set(0,(f+2.4)/2,-n*.04),i.add(R);const y=12;for(let O=0;O<y;O++){const N=O/y*Math.PI*2;if(O!==6){const Xt=Math.cos(N)*s,zt=-n*.04+Math.sin(N)*o,Lt=new S(new U(1.15,f,.7),a);Lt.position.set(Xt,2.4+f/2,zt),Lt.rotation.y=-N+Math.PI/2,i.add(Lt)}const V=N+Math.PI/y,tt=Math.cos(V)*(s-.05),lt=-n*.04+Math.sin(V)*(o-.05),dt=new S(new U(1.7,4.4,.4),h);dt.position.set(tt,10.5,lt),dt.rotation.y=-V+Math.PI/2,i.add(dt)}const w=new S(new Ht(s+.8,s+.4,1.2,24),a);w.scale.set(1,1,o/s),w.position.set(0,17.3,-n*.04),i.add(w);const E=s*.82,z=o*.82,D=new G({color:16446432,roughness:.75,side:Se}),F=new S(new Ht(E,E,5.2,24,1,!0),D);F.scale.set(1,1,z/E),F.position.set(0,20.5,-n*.04),i.add(F);for(let O=0;O<10;O++){const N=O/10*Math.PI*2,V=Math.cos(N)*E,tt=-n*.04+Math.sin(N)*z,lt=new S(new U(1.5,3,.4),h);lt.position.set(V,20.5,tt),lt.rotation.y=-N+Math.PI/2,i.add(lt)}const B=new S(new Ht(E+.6,E+.2,.9,24),a);B.scale.set(1,1,z/E),B.position.set(0,23.3,-n*.04),i.add(B);const k=new te;k.position.set(0,23.6,-n*.04),k.scale.set(1,1.05,z/E);const q=new S(new Ne(E*.98,24,14,0,Math.PI*2,0,Math.PI*.5),c);k.add(q);const W=document.createElement("canvas");W.width=512,W.height=512;const ct=W.getContext("2d"),it=ct.createRadialGradient(256,256,24,256,256,256);it.addColorStop(0,"#fef3c7"),it.addColorStop(.35,"#e6b87d"),it.addColorStop(.7,"#9c6b4e"),it.addColorStop(1,"#6b4c3b"),ct.fillStyle=it,ct.fillRect(0,0,512,512),ct.strokeStyle="rgba(250, 204, 21, 0.45)",ct.lineWidth=6;for(let O=80;O<=230;O+=50)ct.beginPath(),ct.arc(256,256,O,0,Math.PI*2),ct.stroke();const Mt=new Ye(W);Mt.colorSpace=ve;const St=new G({map:Mt,roughness:.7,side:Qe}),xt=new S(new Ne(E*.94,24,14,0,Math.PI*2,0,Math.PI*.5),St);k.add(xt);for(let O=0;O<12;O++){const N=O/12*Math.PI*2,V=new S(new kn(E*.985,.22,6,16,Math.PI*.5),l);V.rotation.y=N,k.add(V)}i.add(k);const $=23.6+E*1.05,et=new S(new Ht(2.7,2.9,1,12),a);et.position.set(0,$-.3,-n*.04),i.add(et);const ot=new S(new Ht(2.3,2.4,4.4,12),r);ot.position.set(0,$+2.2,-n*.04),i.add(ot);for(let O=0;O<6;O++){const N=O/6*Math.PI*2,V=new S(new U(.9,2.4,.3),h);V.position.set(Math.cos(N)*2.25,$+2.2,-n*.04+Math.sin(N)*2.25),V.rotation.y=-N+Math.PI/2,i.add(V)}const rt=new S(new Ht(2.65,2.4,.55,12),a);rt.position.set(0,$+4.4,-n*.04),i.add(rt);const _t=Cr(2.8,4.2,c);_t.position.set(0,$+4.3,-n*.04),i.add(_t);const wt=Un(2.2,d);wt.position.set(0,$+8.5,-n*.04),i.add(wt);const mt=7.8,Ft=32.5,Z=-s*.96,nt=o*.92,I=-n*.04,Tt=()=>{const O=document.createElement("canvas");O.width=256,O.height=256;const N=O.getContext("2d");N.fillStyle="#e2a83b",N.fillRect(0,0,256,256),N.fillStyle="rgba(120, 72, 10, 0.28)";for(let tt=16;tt<256;tt+=32)N.fillRect(0,tt,256,3);N.fillStyle="rgba(255, 240, 195, 0.22)";for(let tt=19;tt<256;tt+=32)N.fillRect(0,tt,256,2);const V=new Ye(O);return V.wrapS=Ke,V.wrapT=Ke,V.repeat.set(1,2),V.colorSpace=ve,V},ft=()=>{const O=document.createElement("canvas");O.width=128,O.height=192;const N=O.getContext("2d");N.fillStyle="#2b2420",N.fillRect(0,0,128,192);const V=N.createLinearGradient(0,0,128,192);V.addColorStop(0,"#3e4756"),V.addColorStop(.5,"#272c35"),V.addColorStop(1,"#1e2229"),N.fillStyle=V,N.fillRect(8,8,112,176),N.fillStyle="#5c432d";for(let lt=36;lt<112;lt+=28)N.fillRect(lt,8,4,176);for(let lt=38;lt<176;lt+=34)N.fillRect(8,lt,112,4);const tt=new Ye(O);return tt.colorSpace=ve,tt},It=()=>{const O=document.createElement("canvas");O.width=128,O.height=256;const N=O.getContext("2d");N.fillStyle="#52341e",N.fillRect(0,0,128,256),N.fillStyle="#3b2313";for(let tt=16;tt<128;tt+=16)N.fillRect(tt,0,2,256);N.fillRect(62,0,4,256),N.strokeStyle="rgba(30, 16, 8, 0.45)",N.lineWidth=4,N.beginPath(),N.moveTo(8,240),N.lineTo(60,140),N.moveTo(120,240),N.lineTo(68,140),N.stroke();const V=new Ye(O);return V.colorSpace=ve,V},bt=()=>{const O=document.createElement("canvas");O.width=512,O.height=512;const N=O.getContext("2d"),V=256,tt=256,lt=N.createRadialGradient(V,tt,30,V,tt,248);lt.addColorStop(0,"#eef4f8"),lt.addColorStop(.75,"#d5e1eb"),lt.addColorStop(1,"#bccbd8"),N.fillStyle=lt,N.beginPath(),N.arc(V,tt,248,0,Math.PI*2),N.fill(),N.strokeStyle="#1e293b",N.lineWidth=6,N.beginPath(),N.arc(V,tt,238,0,Math.PI*2),N.stroke(),N.lineWidth=3,N.beginPath(),N.arc(V,tt,214,0,Math.PI*2),N.stroke(),N.strokeStyle="#b48224",N.lineWidth=3,N.beginPath(),N.arc(V,tt,138,0,Math.PI*2),N.stroke();for(let zt=0;zt<60;zt++){const Lt=zt/60*Math.PI*2,A=zt%5===0;N.save(),N.translate(V,tt),N.rotate(Lt),N.fillStyle="#0f172a",A?N.fillRect(-4,-236,8,22):N.fillRect(-1.5,-234,3,14),N.restore()}const dt=["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"];N.fillStyle="#0f172a",N.font="bold 36px Georgia, serif",N.textAlign="center",N.textBaseline="middle";for(let zt=0;zt<12;zt++){const Lt=zt/12*Math.PI*2;N.save(),N.translate(V,tt),N.rotate(Lt),N.fillText(dt[zt],0,-172),N.restore()}const Xt=new Ye(O);return Xt.colorSpace=ve,Xt},Gt=new G({map:Tt(),roughness:.78}),Pt=new G({map:ft(),roughness:.42,metalness:.15}),L=new G({map:It(),roughness:.78}),P=new G({map:bt(),roughness:.35}),j=(O,N,V,tt,lt,dt,Xt=!1,zt=!0)=>{const Lt=tt/2,A=Math.max(.4,lt-Lt),H=.22;for(const X of[-1,1]){const gt=new S(new U(.16,A,H),a);gt.position.set(O-.06,N+A/2,V+X*(tt/2+H/2-.02)),i.add(gt)}const K=new S(new U(.12,A,tt),dt);K.position.set(O-.04,N+A/2,V),i.add(K);const J=new S(new Ht(Lt,Lt,.12,14,1,!1,0,Math.PI),dt);if(J.rotation.z=Math.PI/2,J.position.set(O-.04,N+A,V),i.add(J),zt){const X=new S(new kn(Lt+.16,.14,6,14,Math.PI),a);X.rotation.y=Math.PI/2,X.position.set(O-.08,N+A,V),i.add(X);const gt=new S(new U(.2,.42,.3),a);gt.position.set(O-.1,N+A+Lt+.16,V),i.add(gt)}if(Xt){const X=new S(new U(.26,.24,tt+.65),a);X.position.set(O-.1,N-.12,V),i.add(X)}};for(const O of[-1,1]){const N=Z,V=I+O*nt,tt=N-mt/2,lt=11.2,dt=new S(new U(mt+.12,lt+5,mt+.12),Gt);dt.position.set(N,(lt-5)/2,V),i.add(dt);const Xt=new S(new U(mt+.45,5.9,mt+.45),a);Xt.position.set(N,-2.05,V),i.add(Xt);const zt=new S(new U(.14,2.5,1.55),L);zt.position.set(tt-.08,1.25,V),i.add(zt);const Lt=new S(new U(.12,2.7,1.85),a);Lt.position.set(tt-.05,1.35,V),i.add(Lt);const A=new S(new U(.14,.85,.9),Pt);A.position.set(tt-.08,3.65,V),i.add(A);const H=new S(new U(.12,1.1,1.15),a);H.position.set(tt-.05,3.65,V),i.add(H);const K=Ft-lt,J=new S(new U(mt,K,mt),r);J.position.set(N,lt+K/2,V),i.add(J);for(const _e of[-1,1])for(const we of[-1,1]){const xe=new S(new U(1.05,K,1.05),a);xe.position.set(N+_e*(mt/2-.36),lt+K/2,V+we*(mt/2-.36)),i.add(xe)}for(const _e of[lt,18.8,21.2,Ft]){const we=new S(new U(mt+.6,.75,mt+.6),a);we.position.set(N,_e,V),i.add(we)}j(tt,12.9,V,1.9,3.4,Pt,!0,!0);const X=25,gt=29.55,Rt=new G({color:988970,roughness:.35,metalness:.3});for(let _e=0;_e<4;_e++){const we=_e*Math.PI/2,xe=new te;xe.position.set(N,0,V),xe.rotation.y=we;const ce=mt/2+.05,Oe=new S(new U(2.3,3.8,.3),Pt);Oe.position.set(0,X,ce),xe.add(Oe);const Xe=new S(new Ht(1.15,1.15,.3,16,1,!1,0,Math.PI),Pt);Xe.rotation.x=Math.PI/2,Xe.position.set(0,X+1.9,ce),xe.add(Xe);const Ie=new S(new kn(1.25,.15,8,16,Math.PI),a);Ie.position.set(0,X+1.9,ce+.04),xe.add(Ie);const Ae=new te;Ae.position.set(0,gt,ce+.06);const Gn=new S(new kn(1.26,.13,10,32),a);Ae.add(Gn);const Zs=new S(new kn(1.14,.045,8,32),d);Zs.position.z=.03,Ae.add(Zs);const Vc=new S(new Tr(1.14,32),P);Vc.position.z=.02,Ae.add(Vc);const Co=new te;Co.position.z=.05,Co.rotation.z=.85;const Wc=new S(new U(.085,.62,.03),Rt);Wc.position.y=.25,Co.add(Wc),Ae.add(Co);const Ro=new te;Ro.position.z=.065,Ro.rotation.z=-.95;const Xc=new S(new U(.06,.88,.03),Rt);Xc.position.y=.36,Ro.add(Xc),Ae.add(Ro);const Ir=new S(new Ht(.08,.08,.06,12),d);Ir.rotation.x=Math.PI/2,Ir.position.z=.06,Ae.add(Ir);for(const Yc of[-1,1]){const Zc=new S(new U(1.35,.55,.28),a);Zc.position.set(Yc*2.55,gt-.05,ce+.04),xe.add(Zc);const qc=new S(new U(1.6,.24,.36),a);qc.position.set(Yc*2.55,gt+.3,ce+.06),xe.add(qc)}xe.add(Ae),i.add(xe)}const Et=new S(new U(mt+.95,.65,mt+.95),a);Et.position.set(N,Ft+.22,V),i.add(Et);const At=new S(new U(mt+1.1,.2,mt+1.1),c);At.position.set(N,Ft+.62,V),i.add(At);const Ot=mt*.66,Yt=2.2,Ut=Ft+.72+Yt/2,jt=new S(new U(Ot,Yt,Ot),r);jt.position.set(N,Ut,V),i.add(jt);for(let _e=0;_e<4;_e++){const we=_e*Math.PI/2,xe=new te;xe.position.set(N,Ut,V),xe.rotation.y=we;const ce=Ot/2+.04,Oe=new S(new Ht(.72,.72,.14,14,1,!1,0,Math.PI),Pt);Oe.rotation.x=Math.PI/2,Oe.position.set(0,-.35,ce),xe.add(Oe);const Xe=new S(new kn(.78,.11,6,14,Math.PI),a);Xe.position.set(0,-.35,ce+.03),xe.add(Xe);for(const Ie of[-1,1]){const Ae=new S(new U(.55,1.7,.28),a);Ae.position.set(Ie*(Ot/2+.12),-.15,ce-.12),Ae.rotation.z=Ie*.22,xe.add(Ae)}i.add(xe)}const se=new S(new U(Ot+.65,.42,Ot+.65),a);se.position.set(N,Ft+.72+Yt+.18,V),i.add(se);const ie=Ft+.72+Yt+.39,ue=new S(new U(Ot+.78,.14,Ot+.78),c);ue.position.set(N,ie,V),i.add(ue);const ne=(Ot+.68)*.71,qt=[new pt(ne,0),new pt(ne*.94,.16),new pt(ne*.84,.52),new pt(ne*.68,1.02),new pt(ne*.44,1.48),new pt(ne*.2,1.88),new pt(.05,2.35)],ke=new S(new Ai(qt,4),c);ke.rotation.y=Math.PI/4,ke.position.set(N,ie+.04,V),i.add(ke);const pe=new S(new Ne(.24,10,10),d);pe.position.set(N,ie+2.45,V),i.add(pe);const Re=Un(1.65,d);Re.position.set(N,ie+2.65,V),i.add(Re)}const st=nt*2-mt,ht=3.2,at=4.6,Dt=17,yt=Z+.2-5.6/2;if(st>ht+1){const O=(st-ht)/2;for(const zt of[-1,1]){const Lt=I+zt*(ht/2+O/2),A=new S(new U(5.6,Dt,O),r);A.position.set(Z+.2,Dt/2,Lt),i.add(A);const H=new S(new U(5.85,6,O+.1),a);H.position.set(Z+.2,-2,Lt),i.add(H)}const N=new S(new U(5.6,Dt-at,ht),r);N.position.set(Z+.2,at+(Dt-at)/2,I),i.add(N);const V=new S(new U(5.9,.45,st+.2),a);V.position.set(Z+.2,Dt-1,I),i.add(V);const tt=new S(new U(6.15,.85,st+.5),a);tt.position.set(Z+.2,Dt+.25,I),i.add(tt);const lt=st/5;for(let zt=0;zt<=5;zt++){const Lt=I-st/2+zt*lt,A=zt===0||zt===5?.55:.72,H=zt===0?.28:zt===5?-.28:0,K=new S(new U(.32,Dt-.8,A),a);K.position.set(yt-.14,(Dt-.8)/2,Lt+H),i.add(K);const J=new S(new U(.42,.55,A+.22),a);J.position.set(yt-.16,Dt-1.45,Lt+H),i.add(J)}const dt=new S(new U(.5,.6,ht+.8),a);dt.position.set(yt-.15,at+.2,I),i.add(dt);for(const zt of[-1,1]){const Lt=new S(new U(.5,at,.42),a);Lt.position.set(yt-.15,at/2,I+zt*(ht/2+.18)),i.add(Lt)}const Xt=new S(new kn(ht/2+.25,.18,6,16,Math.PI),a);Xt.rotation.y=Math.PI/2,Xt.position.set(yt-.18,at+.35,I),i.add(Xt);for(let zt=0;zt<5;zt++){const Lt=I-st/2+(zt+.5)*lt;if(zt===0||zt===4?j(yt,0,Lt,2.35,5.2,L,!1,!0):(zt===1||zt===3)&&j(yt,2.1,Lt,1.9,3.6,Pt,!0,!0),j(yt,10.6,Lt,1.85,3.5,Pt,!0,!0),zt>=1&&zt<=3){const A=new S(new U(.1,2.35,2.3),a);A.position.set(yt-.04,8.75,Lt),i.add(A);const H=new S(new U(.12,1.95,1.9),r);H.position.set(yt-.06,8.75,Lt),i.add(H)}}}const Bt=s*.75,oe=14.5,Ct=o*.72,Vt=s*.95,Qt=new G({color:12157812,roughness:.45}),re=new G({color:8917815,roughness:.9}),Kt=new G({color:3875604,roughness:.75}),ge=new G({color:16317180,roughness:.55}),le=new G({color:2696484,roughness:.6}),de=new S(new U(.6,oe,Ct),new G({color:16446432,roughness:.78}));de.position.set(Vt+Bt/2,oe/2,I),i.add(de);for(const O of[-1,1]){const N=new S(new U(Bt,oe,.6),r);N.position.set(Vt,oe/2,I+O*(Ct/2)),i.add(N)}const Q=new S(new pi(o*.58,4.8,4),c);Q.rotation.y=Math.PI/4,Q.position.set(Vt,16.9,I),i.add(Q);const Wt=document.createElement("canvas");Wt.width=256,Wt.height=256;const ut=Wt.getContext("2d");for(let O=0;O<4;O++)for(let N=0;N<4;N++)ut.fillStyle=(N+O)%2===0?"#f5ebe0":"#8c4a32",ut.fillRect(N*64,O*64,64,64);const vt=new Ye(Wt);vt.wrapS=Ke,vt.wrapT=Ke,vt.colorSpace=ve,vt.repeat.set(14,14);const Zt=new G({map:vt,roughness:.45}),kt=new S(new Ht(s-.65,s-.65,.2,24),Zt);kt.scale.set(1,1,o/s),kt.position.set(0,.1,I),kt.receiveShadow=!0,i.add(kt);const ee=new S(new U(6.4,.2,ht+1.2),Zt);ee.position.set(Z+.3,.1,I),i.add(ee);const be=new S(new U(Bt,.2,Ct),Zt);be.position.set(Vt,.1,I),i.add(be);const We=new S(new U(s*2.1,.04,2.2),re);We.position.set(s*.18,.22,I),i.add(We);for(let O=0;O<10;O++){const N=O/10*Math.PI*2;if(Math.abs(Math.sin(N))<.25)continue;const V=Math.cos(N)*(s-1),tt=I+Math.sin(N)*(o-1),lt=new S(new U(1.1,f,.9),Qt);lt.position.set(V,f/2,tt),lt.rotation.y=-N+Math.PI/2,i.add(lt);const dt=new S(new U(1.35,.85,1.1),d);dt.position.set(V,f-.5,tt),dt.rotation.y=-N+Math.PI/2,i.add(dt)}for(const O of[-1,1])for(let N=0;N<7;N++){const V=-s*.52+N*2.2,tt=I+O*3.4,lt=new S(new U(.65,.55,3.8),Kt);lt.position.set(V,.45,tt),i.add(lt);const dt=new S(new U(.14,1.05,3.8),Kt);dt.position.set(V-.28,.72,tt),i.add(dt)}const Me=new S(new Ht(1,.65,2.1,8),d);Me.position.set(s*.35,3.8,I-o*.42),i.add(Me);const sn=new S(new U(6.2,.45,Ct*.72),re);sn.position.set(Vt+Bt*.15,.32,I),i.add(sn);const cn=new S(new U(1.4,1.25,3.6),ge);cn.position.set(Vt+Bt*.25,1.15,I),i.add(cn);const Ui=new S(new U(.9,1.8,1.1),d);Ui.position.set(Vt+Bt*.32,2.3,I),i.add(Ui);const Ni=new S(new U(.5,9.2,4.8),d);Ni.position.set(Vt+Bt*.43,6.2,I),i.add(Ni);const An=new S(new U(.55,8.2,4),le);An.position.set(Vt+Bt*.42,6.2,I),i.add(An);for(const O of[-1,1]){const N=new S(new Ht(.35,.45,2.6,8),ge);N.position.set(Vt+Bt*.36,3.2,I+O*3),i.add(N)}const Qn=new _r(16770229,2.2,42,1.2);Qn.position.set(0,12,I),i.add(Qn);const Oi=new _r(16772565,2.4,28,1.2);Oi.position.set(Vt,7.5,I),i.add(Oi)}function Cr(i,t,e){const n=[new pt(i,0),new pt(i*.95,t*.22),new pt(i*.52,t*.5),new pt(i*.62,t*.68),new pt(i*.18,t*.92),new pt(.02,t)],s=new Ai(n,12);return new S(s,e)}function Un(i,t){const e=new te,n=new S(new U(.16,i,.16),t);n.position.y=i/2,e.add(n);const s=new S(new U(i*.55,.16,.16),t);return s.position.y=i*.72,e.add(s),e}function Lx(i,t){const e=Math.max(22,Math.min(38,t.width)),n=Math.max(11,Math.min(16,t.depth)),s=new G({color:16707722,roughness:.8}),o=new G({color:8138002,roughness:.72}),r=new G({color:4674921,roughness:.5,metalness:.4}),a=new S(new U(e,8.5,n),s);a.position.set(0,4.25,0),i.add(a);const c=new S(new U(e+1.5,2.8,n+1.5),o);c.position.set(0,9.9,0),i.add(c);const l=new S(new U(e*.36,11,n+1),s);l.position.set(0,5.5,0),i.add(l);const h=new S(new U(e+8,.35,5),r);h.position.set(0,3.6,n/2+2.5),i.add(h)}function zx(i,t){i.rotation.y=Math.PI/2;const e=Math.max(5.2,Math.min(7.2,t.width)),n=Math.max(6.8,Math.min(9.5,t.depth)),s=3.8,o=2.6,r=new G({color:15982491,roughness:.78}),a=new G({color:16317180,roughness:.7}),c=new G({color:8138002,roughness:.85}),l=new G({color:3883596,roughness:.55,metalness:.2}),h=new G({color:3875604,roughness:.75}),d=new G({color:1976635,roughness:.3,metalness:.25}),p=new G({color:6583435,roughness:.85}),u=new S(new U(e+.16,.45,n+.16),c);u.position.set(0,.225,0),i.add(u);const g=new S(new U(e,s,n),r);g.position.set(0,s/2,0),i.add(g);for(const k of[-1,1])for(const q of[-1,1]){const W=new S(new U(.45,s,.45),a);W.position.set(k*(e/2-.18),s/2,q*(n/2-.18)),i.add(W)}const x=new S(new U(e+.3,.28,n+.3),a);x.position.set(0,s,0),i.add(x);const m=Nn(e+.45,n+.4,o,!1,l);m.position.set(0,s+.1,0),i.add(m);for(const k of[-1,1]){const q=Ri(e-.15,o-.15,r);q.position.set(0,s+.1,k*(n/2+.04)),k<0&&(q.rotation.y=Math.PI),i.add(q)}const f=n/2+.05,v=new S(new U(2.2,2.9,.16),a);v.position.set(0,1.45,f),i.add(v);const M=new S(new U(1.65,2.5,.22),h);M.position.set(0,1.25,f+.02),i.add(M);const _=new S(new Ht(.55,.55,.14,16),a);_.rotation.x=Math.PI/2,_.position.set(0,s+1.05,f+.02),i.add(_);const T=new S(new Ht(.42,.42,.18,16),d);T.rotation.x=Math.PI/2,T.position.set(0,s+1.05,f+.03),i.add(T);for(const k of[-1,1]){const q=new S(new U(.16,.9,.75),a);q.position.set(k*(e/2+.03),2.1,0),i.add(q);const W=new S(new U(.2,.7,.55),d);W.position.set(k*(e/2+.04),2.1,0),i.add(W)}const b=n*.18,C=s+o-.3,R=new S(new U(1.35,.7,1.35),h);R.position.set(0,C,b),i.add(R);for(const k of[-.5,.5])for(const q of[-.5,.5]){const W=new S(new U(.18,1.5,.18),h);W.position.set(k,C+1.1,b+q),i.add(W)}const y=new S(new pi(.28,.42,10),p);y.position.set(0,C+1.2,b),i.add(y);const w=Cr(.88,1.8,l);w.position.set(0,C+1.85,b),i.add(w);const E=Un(.85,h);E.position.set(0,C+3.65,b),i.add(E);const z=e*.32,D=n/2+.95,F=new S(new U(.75,1.4,.75),p);F.position.set(z,.7,D),i.add(F);const B=Un(1.35,h);B.position.set(z,1.4,D),i.add(B)}function Ys(i,t,e){const n=Math.sin(i),s=Math.cos(i);return n*t+s*e<0?i+Math.PI:i}function Dx(i,t){const e=Ve(15.8894901,49.0947286),n=Ve(15.8901323,49.0946135),s=n.x-e.x,o=n.z-e.z,r=Math.hypot(s,o),a=14.5,c=14.4,l=3.8,h=(e.x+n.x)/2,d=(e.z+n.z)/2,p=-o/r,u=s/r,g=h+p*(a/2-.4),x=d+u*(a/2-.4),m=new te;m.position.set(g-t.centerX,0,x-t.centerZ),m.rotation.y=Math.atan2(-o,s);const f=new G({color:15985616,roughness:.78}),v=new G({color:16710888,roughness:.7}),M=new G({map:Di("tile"),color:12131356,roughness:.58}),_=new G({color:3359061,roughness:.45,metalness:.4}),T=new G({color:1976635,roughness:.3,metalness:.25}),b=new G({color:10105874,roughness:.7}),C=new S(new U(r,c,a),f);C.position.set(0,c/2,0),m.add(C);for(const et of[.8,4.1,4.7,9.5,c]){const ot=new S(new U(r+.5,.32,a+.5),v);ot.position.set(0,et,0),m.add(ot)}const R=Nn(r-8,a+.6,l,!0,M);R.position.set(0,c,0),m.add(R);const y=11.5,w=22.5;for(const et of[-1,1]){const ot=et*(r/2-y/2),rt=a/2+w/2-1,_t=new S(new U(y,c-.4,w),f);_t.position.set(ot,(c-.4)/2,rt),m.add(_t);const wt=Nn(y+.6,w+.6,l-.4,!1,M);wt.position.set(ot,c-.4,rt),m.add(wt);for(let mt=-1;mt<=1;mt++)for(const Ft of[2.4,7.1,11.8])for(const Z of[-1,1]){const nt=new S(new U(.2,2.2,1.1),T);nt.position.set(ot+Z*(y/2+.05),Ft,rt+mt*4.2),m.add(nt)}}const E=10.5,z=a+1.8,D=c+.8;for(const et of[-1,1]){const ot=et*(r/2-E/2),rt=new S(new U(E,D,z),f);rt.position.set(ot,D/2,0),m.add(rt);const _t=new S(new U(E+.5,.5,z+.5),v);_t.position.set(ot,D,0),m.add(_t);const wt=new S(new Ne(E*.48,16,12,0,Math.PI*2,0,Math.PI*.5),M);wt.scale.set(1,.95,z/E),wt.position.set(ot,D+.1,0),m.add(wt);for(const Ft of[-1,1]){const Z=new S(new U(E*.58,2.4,.5),v);Z.position.set(ot,D+1.2,Ft*(z/2-.1)),m.add(Z);const nt=Ri(E*.62,1.5,v);nt.position.set(ot,D+2.4,Ft*(z/2+.16)),Ft<0&&(nt.rotation.y=Math.PI),m.add(nt);const I=new S(new Ht(.55,.55,.6,14),T);I.rotation.x=Math.PI/2,I.position.set(ot,D+1.35,Ft*(z/2-.05)),m.add(I)}const mt=new S(new U(2.6,2.2,2.6),_);mt.position.set(ot,D+E*.48+.8,0),m.add(mt)}const F=8.4,B=a+1.4,k=new S(new U(F,c+.4,B),f);k.position.set(0,(c+.4)/2,0),m.add(k);for(const et of[-1,1]){const ot=et*(B/2+.05),rt=et===-1;for(const Ft of[-1.6,1.6]){if(rt){const Z=new S(new U(1.7,3.3,.28),b);Z.position.set(Ft,1.65,ot),m.add(Z)}else{const Z=new S(new U(1.4,2.3,.24),T);Z.position.set(Ft,2.4,ot),m.add(Z)}for(const Z of[7.1,11.8]){const nt=new S(new U(1.4,2.5,.24),T);nt.position.set(Ft,Z,ot),m.add(nt)}}const _t=new S(new U(4.8,2.4,.5),v);_t.position.set(0,c+1.4,et*(B/2-.1)),m.add(_t);const wt=new S(new Ht(1.8,1.8,.5,16,1,!1,0,Math.PI),M);wt.rotation.z=Math.PI/2,wt.rotation.y=Math.PI/2,wt.position.set(0,c+2.6,et*(B/2-.1)),m.add(wt);const mt=new S(new Ht(.65,.65,.6,14),T);mt.rotation.x=Math.PI/2,mt.position.set(0,c+1.6,et*(B/2-.05)),m.add(mt)}const q=[2.4,7.1,11.8],W=[];W.push(-r/2+E*.28,-r/2+E*.72);const ct=F/2+1.2,Mt=(r/2-E-1.2-ct)/4;for(let et=0;et<5;et++)W.push(-(ct+et*Mt)),W.push(ct+et*Mt);W.push(r/2-E*.72,r/2-E*.28);for(const et of W){const rt=(Math.abs(et)>r/2-E?z:a)/2+.05;for(const _t of[-1,1])for(let wt=0;wt<q.length;wt++){const mt=q[wt],Ft=new S(new U(1.45,2.75,.16),v);Ft.position.set(et,mt,_t*rt),m.add(Ft);const Z=new S(new U(1.05,2.3,.22),T);if(Z.position.set(et,mt,_t*(rt+.02)),m.add(Z),wt===1){const nt=Ri(1.65,.55,v);nt.position.set(et,mt+1.45,_t*(rt+.1)),_t<0&&(nt.rotation.y=Math.PI),m.add(nt)}}}const St=new G({color:6045747,roughness:.9}),xt=new G({color:2255658,roughness:.88}),$=new G({color:12131356,roughness:.65});for(const et of[-3.5,4.5]){const ot=r/2+6.5,rt=new S(new Ht(.32,.45,5.5,8),St);rt.position.set(ot,2.75,et),m.add(rt);const _t=new S(new qn(4.2,1),xt);_t.position.set(ot,8.2,et),m.add(_t)}for(const et of[r/2+12,r/2+16]){const ot=new S(new U(2.1,.55,.7),$);ot.position.set(et,.45,-a/2-1.5),m.add(ot)}i.add(m)}function Ux(i,t){const e=Math.max(6.5,Math.min(9,t.width)),n=Math.max(9,Math.min(13,t.depth)),s=4.8,o=3.2,r=new G({color:16048285,roughness:.78}),a=new G({color:16317180,roughness:.7}),c=new G({map:Di("tile"),color:12730636,roughness:.65}),l=new G({color:4531993,roughness:.75}),h=new G({color:1976635,roughness:.3}),d=new S(new U(e,s,n),r);d.position.set(0,s/2,0),i.add(d);for(const v of[-1,1])for(const M of[-1,1]){const _=new S(new U(.6,s,.6),a);_.position.set(v*(e/2-.2),s/2,M*(n/2-.2)),i.add(_)}const p=new S(new U(e+.4,.35,n+.4),a);p.position.set(0,s,0),i.add(p);const u=Nn(e+.5,n+.4,o,!1,c);u.position.set(0,s+.1,0),i.add(u);for(const v of[-1,1]){const M=Ri(e-.1,o-.1,r);M.position.set(0,s+.1,v*(n/2+.05)),v<0&&(M.rotation.y=Math.PI),i.add(M)}const g=n/2+.08,x=new S(new U(1.7,2.9,.2),l);x.position.set(0,1.45,g),i.add(x);const m=new S(new Ht(.45,.45,.2,14),h);m.rotation.x=Math.PI/2,m.position.set(0,s+1.2,g),i.add(m);const f=Un(.9,a);f.position.set(0,s+o+.1,g-.1),i.add(f)}function Nx(i,t){const e=Math.max(4.8,Math.min(6.4,t.width)),n=Math.max(5.8,Math.min(7.8,t.depth)),s=3.6,o=2.2,r=new G({color:15850908,roughness:.78}),a=new G({color:16317180,roughness:.7}),c=new G({map:Di("tile"),color:12131356,roughness:.65}),l=new G({color:3875604,roughness:.75}),h=new G({color:1976635,roughness:.3}),d=new G({color:6583435,roughness:.85}),p=new S(new U(e,s,n),r);p.position.set(0,s/2,0),i.add(p);const u=new S(new U(e+.35,.28,n+.35),a);u.position.set(0,s,0),i.add(u);const g=Nn(e+.4,n+.4,o,!1,c);g.position.set(0,s+.1,0),i.add(g);const x=2.1,m=2.8,f=n/2-x/2-.2,v=new S(new U(x,m,x),r);v.position.set(0,s+m/2+.4,f),i.add(v);const M=new S(new pi(x*.78,1.8,4),c);M.rotation.y=Math.PI/4,M.position.set(0,s+m+1.3,f),i.add(M);const _=Un(.85,l);_.position.set(0,s+m+2.2,f),i.add(_);const T=new S(new U(.65,1,.2),h);T.position.set(0,s+m*.65+.4,f+x/2+.02),i.add(T);const b=new S(new U(1.4,2.3,.2),l);b.position.set(0,1.15,n/2+.05),i.add(b);const C=new S(new U(.7,1.3,.7),d);C.position.set(e*.35,.65,n/2+1.1),i.add(C);const R=Un(1.4,d);R.position.set(e*.35,1.3,n/2+1.1),i.add(R)}function Ox(i,t){const e=Math.max(2.6,Math.min(3.8,Math.max(t.width,t.depth)*.48)),n=3.4,s=new G({color:15983273,roughness:.78}),o=new G({map:Di("tile"),color:12730636,roughness:.62}),r=new G({color:3883596,roughness:.5,metalness:.25}),a=new G({color:3875604,roughness:.75}),c=new S(new Ht(e,e,n,6),s);c.position.set(0,n/2,0),i.add(c);const l=new S(new pi(e+.35,2.8,6),o);l.position.set(0,n+1.4,0),i.add(l);const h=new S(new Ht(.65,.7,1.8,6),r);h.position.set(0,n+3.1,0),i.add(h);const d=Cr(.8,1.5,r);d.position.set(0,n+4,0),i.add(d);const p=Un(.8,a);p.position.set(0,n+5.5,0),i.add(p)}function Fx(i,t,e){const n=e?e.length*.96:Math.max(18,Math.min(26,Math.max(t.width,t.depth)*.95)),s=e?e.thickness*.92:Math.max(6.5,Math.min(9.5,Math.min(t.width,t.depth))),o=3.8,r=new te;r.rotation.y=e?Ys(e.angle,-1,0):-Math.PI/2;const a=new G({color:10139864,roughness:.72}),c=new G({color:4674921,roughness:.45,metalness:.35}),l=new G({color:1981066,roughness:.5}),h=new G({color:13358561,roughness:.4,metalness:.5}),d=new G({color:3718648,roughness:.15,metalness:.2,transparent:!0,opacity:.55}),p=new G({color:1976635,roughness:.5,metalness:.4}),u=new G({color:15680580,emissive:15680580,emissiveIntensity:.8}),g=new S(new U(n,o,s),a);g.position.set(0,o/2,0),r.add(g);const x=new S(new U(n+1.4,.35,s+2.2),c);x.position.set(0,o+.55,.4),x.rotation.x=.09,r.add(x);const m=new S(new U(n*.65,.65,.25),l);m.position.set(-n*.12,o-.15,s/2+.85),r.add(m);for(let b=-2;b<=2;b++){const C=b*(n*.18),R=new S(new U(3,2.5,.16),h);R.position.set(C,1.45,s/2+.05),r.add(R);const y=new S(new U(2.65,2.2,.2),d);y.position.set(C,1.45,s/2+.06),r.add(y)}const f=(b,C,R=0)=>{const y=new te;y.position.set(b,0,C),y.rotation.y=R;const w=new S(new U(6.8,.14,2.1),p);w.position.set(0,2.55,0),w.rotation.x=.08,y.add(w);const E=new S(new U(6.5,2.35,.08),d);E.position.set(0,1.25,-.85),y.add(E);for(const z of[-3.1,0,3.1]){const D=new S(new U(.12,2.55,.12),p);D.position.set(z,1.27,-.85),y.add(D)}r.add(y)};f(-2,s/2+3.2,0),f(-1.5,s/2+16.5,Math.PI);const v=n/2+2.8,M=s/2+2.2;for(const b of[-.6,.6]){const C=new S(new U(.12,3.1,.12),p);C.position.set(v+b,1.55,M),r.add(C)}const _=new S(new U(1.7,.45,.18),p);_.position.set(v,2.85,M),r.add(_);const T=new S(new U(1.45,.28,.2),u);T.position.set(v,2.85,M),r.add(T);for(let b=0;b<3;b++){const C=new S(new Ht(.85,.85,2.1,12),h);C.rotation.z=Math.PI/2,C.position.set(n/2+4.8+b*2.2,.85,.5),r.add(C)}i.add(r)}function Bx(i,t,e){const n=e?e.thickness*.94:Math.max(12,Math.min(18,t.width*.92)),s=e?e.length*.94:Math.max(9.5,Math.min(13,t.depth*.92));e&&(i.rotation.y=Ys(e.angle,0,1)+Math.PI/2);const o=new G({color:14604232,roughness:.82}),r=new G({color:7893356,roughness:.9}),a=new G({color:3875604,roughness:.8}),c=3.2,l=14.5,h=-n/2+c/2,d=new S(new U(c,l,c),o);d.position.set(h,l/2,-s/2+c/2),i.add(d);const p=new S(new U(c+.5,.35,c+.5),r);p.position.set(h,l+.17,-s/2+c/2),i.add(p);const u=new S(new Ht(.45,.3,.5,10),r);u.position.set(h,l+.6,-s/2+c/2),i.add(u);for(const g of[3.5,6.5,9.5,12.2]){const x=new S(new U(1.7,1.8,.16),a);x.position.set(h,g,-s/2-.05),i.add(x)}}function kx(i,t,e){const n=e?e.length*.96:Math.max(24,Math.min(34,Math.max(t.width,t.depth)*.92)),s=e?e.thickness*.92:Math.max(10,Math.min(14,Math.min(t.width,t.depth)));e&&(i.rotation.y=Ys(e.angle,-.5,.86));const o=new G({color:14870768,roughness:.78}),r=new G({color:4674921,roughness:.45,metalness:.35}),a=new G({color:14427686,roughness:.55}),c=new G({color:1976635,roughness:.4,metalness:.25}),l=new G({color:16317180,roughness:.5}),h=new G({color:988970,roughness:.2,metalness:.3}),d=n*.56,p=6.2,u=n*.22,g=new S(new U(d,p,s),o);g.position.set(u,p/2,0),i.add(g);const x=Nn(d+.8,s+1,2.8,!0,r);x.position.set(u,p,0),i.add(x);const m=s/2+.08,f=new S(new U(d-.6,.55,.45),a);f.position.set(u,4.65,m+.1),i.add(f);const v=(d-2.2)/3;for(let z=0;z<3;z++){const D=u-v+z*v,F=new S(new U(v-.85,4.35,.2),c);F.position.set(D,2.18,m),i.add(F);const B=new S(new U(v-.85,.52,.24),l);B.position.set(D,1.05,m),i.add(B);const k=new S(new U(v-.85,.22,.24),a);k.position.set(D,.11,m),i.add(k)}const M=n*.44,_=4.9,T=-n*.28,b=new S(new U(M,_,s*.9),o);b.position.set(T,_/2,0),i.add(b);const C=Nn(M+.8,s*.9+1.2,2,!0,r);C.position.set(T,_,0),i.add(C);const R=s*.9/2+.06,y=new S(new U(M*.78,.75,.18),h);y.position.set(T,2.1,R),i.add(y);const w=new S(new U(M*.72,.7,.18),h);w.position.set(T,4.3,R),i.add(w);for(const z of[-M*.42,-M*.05]){const D=new S(new Ht(.1,.1,3.6,8),a);D.position.set(T+z,1.8,R+.45),i.add(D)}const E=new S(new U(2.6,3.2,s*.65),a);E.position.set(u+d/2+1.2,1.6,0),i.add(E)}function Hx(i,t,e){const n=e?e.length*.96:Math.max(24,Math.min(36,t.width*.92)),s=e?Math.min(20,e.thickness*.92):16;e&&(i.rotation.y=Ys(e.angle,0,1));const o=new G({color:6043690,roughness:.78}),r=new G({color:4531993,roughness:.85}),a=new G({color:12761766,roughness:.88}),c=new G({color:1976635,roughness:.25,metalness:.35}),l=new G({color:3878703,roughness:.5,metalness:.2}),h=new G({color:16317180,roughness:.55}),d=n*.92,p=11.2,u=-n*.04,g=s/2+.12,x=d*.58,m=new S(new U(x,3.25,.22),o);m.position.set(u-d*.14,1.625,g),i.add(m);const f=d*.44,v=u-d*.2,M=new S(new U(f,.75,2.2),a);M.position.set(v,.375,g+1.15),i.add(M);const _=new S(new U(f+.2,.14,2.35),r);_.position.set(v,2.85,g+1.15),i.add(_);for(const F of[-f*.45,-f*.15,f*.15,f*.45]){const B=new S(new U(.12,2.1,.12),r);B.position.set(v+F,1.8,g+2.15),i.add(B)}const T=u+d*.28,b=d*.28,C=new S(new U(b,3,.18),c);C.position.set(T,1.5,g),i.add(C);for(const F of[-b*.48,-b*.16,b*.16,b*.48]){const B=new S(new U(.09,3.05,.24),l);B.position.set(T+F,1.52,g+.02),i.add(B)}for(let F=0;F<3;F++){const B=new S(new U(b*.9,.18,.45),a);B.position.set(T,.09+F*.16,g+1.2-F*.38),i.add(B)}const R=document.createElement("canvas");R.width=512,R.height=128;const y=R.getContext("2d");y.fillStyle="#f8fafc",y.fillRect(0,0,512,128),y.strokeStyle="#cbd5e1",y.lineWidth=6,y.strokeRect(4,4,504,120),y.fillStyle="#1e293b",y.font="bold 54px sans-serif",y.textAlign="center",y.textBaseline="middle",y.fillText("HOTEL OPERA",256,68);const w=new Ye(R);w.colorSpace=ve;const E=new G({map:w,roughness:.45}),z=new S(new U(b*1.06,.95,.3),[h,h,h,h,E,h]);z.position.set(T,3.55,g+.25),i.add(z);const D=9;for(let F=0;F<D;F++){const B=u-d*.44+F/(D-1)*(d*.88),k=new S(new U(.18,.55,.22),a);k.position.set(B,p-.35,g+.06),i.add(k)}}function Gx(i,t,e){const n=e?e.thickness*.92:Math.max(20,Math.min(34,t.width*.92)),s=e?e.length:Math.max(24,Math.min(40,t.depth)),o=8.6;e&&(i.rotation.y=Ys(e.angle,0,1)+Math.PI/2);const r=new te;r.position.set(0,0,s/2+.35),i.add(r);const a=new G({color:14860397,roughness:.75}),c=new G({color:6044206,roughness:.85}),l=new G({color:15047237,roughness:.72}),h=new G({color:15357964,roughness:.5}),d=new G({color:14870768,roughness:.8}),p=new G({color:1976635,roughness:.25,metalness:.3}),u=new S(new U(n*.92,2.5,.25),p);u.position.set(0,1.75,-.25),r.add(u);const g=new S(new U(n,1,.45),d);g.position.set(0,.5,1.2),r.add(g);const x=new S(new U(n,o-3.6,.4),c);x.position.set(0,3.6+(o-3.6)/2,.05),r.add(x);const m=6,f=n/m;for(let v=0;v<m;v++){const M=-n/2+f*(v+.5),_=new S(new U(f*.72,o-3.7,.38),a);_.position.set(M-f*.1,3.6+(o-3.7)/2,.35),r.add(_);const T=new S(new U(f*.2,3.2,.25),p);T.position.set(M+f*.36,6.4,.25),r.add(T);const b=new S(new U(.55,3.6,.55),l);b.position.set(M-f*.38,1.8,.25),r.add(b);const C=new S(new U(1.1,.65,.18),h);C.position.set(M,3.2,.28),r.add(C)}}function Vx(i,t){const e=Math.max(16,Math.min(24,t.width*.92)),n=Math.max(12,Math.min(18,t.depth*.92)),s=9.2,o=new G({color:15448405,roughness:.76}),r=new G({color:16710119,roughness:.7}),a=new G({map:Di("tile"),color:12076328,roughness:.65}),c=new G({color:1976635,roughness:.3}),l=new S(new U(e,s,n),o);l.position.set(0,s/2,0),i.add(l);const h=new S(new U(e+.5,.45,n+.5),r);h.position.set(0,s,0),i.add(h);const d=Nn(e+.6,n+.6,3.2,!0,a);d.position.set(0,s,0),i.add(d);const p=new S(new Ne(3.2,14,10,0,Math.PI*2,0,Math.PI*.5),a);p.position.set(0,s+1.8,0),i.add(p);for(let u=-2;u<=2;u++)for(const g of[2.6,6.4])for(const x of[-1,1]){const m=new S(new U(1.4,2.2,.2),c);m.position.set(u*(e*.17),g,x*(n/2+.05)),i.add(m)}}function Wx(i,t){const e=Math.max(5.8,Math.min(8.2,t.width)),n=Math.max(6.8,Math.min(9.5,t.depth)),s=4.6,o=2.8,r=new G({color:16117468,roughness:.78}),a=new G({color:16317180,roughness:.72}),c=new G({map:Di("tile"),color:12076328,roughness:.65}),l=new G({color:3883596,roughness:.48,metalness:.3}),h=new G({color:3875604,roughness:.78}),d=new G({color:9741240,roughness:.85}),p=n*.65,u=new S(new U(e,s,p),r);u.position.set(0,s/2,-n*.15),i.add(u);const g=new S(new U(e+.35,.25,p+.35),c);g.position.set(0,s,-n*.15),i.add(g);const x=Nn(e+.4,p+.4,o,!1,c);x.position.set(0,s+.1,-n*.15),i.add(x);const m=-n*.15+p/2,f=Ri(e-.1,o+.4,r);f.position.set(0,s+.1,m+.05),i.add(f);const v=Un(.9,d);v.position.set(0,s+o+.45,m),i.add(v);const M=e*.34,_=3.5,T=m+M*.72,b=new S(new Ht(M,M,_,18),a);b.position.set(0,_/2,T),i.add(b);const C=new S(new pi(M+.3,1.8,18),c);C.position.set(0,_+.9,T),i.add(C);const R=new S(new U(1.7,2.35,.25),d);R.position.set(0,1.18,T+M-.02),i.add(R);const y=new S(new U(1.35,2.1,.28),h);y.position.set(0,1.05,T+M),i.add(y);const w=_+1.3,E=new S(new Ht(.62,.68,1,6),l);E.position.set(0,w+.5,T),i.add(E);const z=new S(new Ht(.58,.62,1.1,6),l);z.position.set(0,w+1.55,T),i.add(z);const D=Cr(.7,1.4,l);D.position.set(0,w+2.1,T),i.add(D);const F=Un(.75,l);F.position.set(0,w+3.5,T),i.add(F);for(let q=0;q<4;q++){const W=new S(new U(2.6,.16,.42),d);W.position.set(0,.08+(3-q)*.14,T+M+.4+q*.4),i.add(W)}const B=new S(new U(.55,1.1,.55),d);B.position.set(-M-.7,.55,T+.3),i.add(B);const k=Un(1.25,h);k.position.set(-M-.7,1.1,T+.3),i.add(k)}function Xx(i,t,e){const n=e?e.thickness*.98:Math.max(10,Math.min(14,t.width*.94)),s=e?e.length:Math.max(8,Math.min(12,t.depth*.94)),o=Math.min(10.5,s*.95),r=6.2,a=2.8;e&&(i.rotation.y=Ys(e.angle+Math.PI/2,0,-1));const c=(s-o)/2+.35,l=new te;l.position.set(0,0,c),i.add(l);const h=new G({color:11896139,roughness:.8}),d=new G({color:15857145,roughness:.65}),p=new G({color:4531993,roughness:.68}),u=new G({color:3875604,roughness:.7}),g=new G({color:1976635,roughness:.25,metalness:.25}),x=new G({color:3359061,roughness:.2,metalness:.35}),m=new S(new U(n,r,o),h);m.position.set(0,r/2,0),l.add(m);const f=Nn(n+.4,o+.5,a,!0,p);f.position.set(0,r,0),l.add(f);for(let C=0;C<4;C++){const R=-n*.32+C*(n*.21),y=new S(new U(.95,.18,1.15),x);y.position.set(R,r+a*.52,o*.24),y.rotation.x=.52,l.add(y)}const v=o/2+.04,M=new S(new U(n*.48,2.75,.16),d);M.position.set(-n*.16,1.38,v),l.add(M);const _=new S(new U(n*.26,2.1,.2),u);_.position.set(-n*.24,1.05,v+.02),l.add(_);const T=new S(new U(n*.12,2.3,.2),g);T.position.set(-n*.02,1.15,v+.02),l.add(T);const b=(C,R,y,w)=>{const E=new S(new U(y+.35,w+.35,.14),d);E.position.set(C,R,v),l.add(E);const z=new S(new U(y,w,.18),g);z.position.set(C,R,v+.02),l.add(z)};b(n*.26,1.55,n*.22,1.45),b(-n*.26,4.35,n*.24,1.5),b(-n*.02,4.35,n*.09,1.45),b(n*.26,4.35,n*.22,1.45)}function Yx(i,t){const n=[[15.883091,49.100311],[15.883006,49.100219],[15.882948,49.100165],[15.88289,49.100099],[15.882838,49.100033],[15.882809,49.100011],[15.882767,49.099994],[15.882718,49.100006],[15.882683,49.100044],[15.882663,49.100125],[15.882644,49.100203],[15.882611,49.100303],[15.882587,49.100389],[15.882577,49.100451],[15.882573,49.10048],[15.882581,49.100505],[15.882617,49.100518],[15.882693,49.100521],[15.882746,49.100508],[15.88284,49.100464],[15.882914,49.100415],[15.882985,49.100354],[15.883027,49.100327]].map(([T,b])=>Ve(T,b)),s=Ve(ks.ebott.lon,ks.ebott.lat),o=t.getSurfaceHeight(s.x,s.z),r=new te;r.position.set(s.x,o,s.z);const a=n.map(T=>({x:T.x-s.x,z:T.z-s.z})),c=5.8,l=[{scale:.88,h:.12},{scale:.72,h:c*.28},{scale:.54,h:c*.58},{scale:.34,h:c*.84},{scale:.15,h:c}],h=[],d=[],p=a.length,u=[];for(let T=0;T<l.length;T++){const b=l[T],C=T/(l.length-1),R=[];for(const y of a){const w=y.x*b.scale,E=y.z*b.scale,D=(t.getSurfaceHeight(s.x+w,s.z+E)-o)*(1-C)+b.h;h.push(w,D,E),R.push(D)}u.push(R)}for(let T=0;T<l.length-1;T++){const b=T*p,C=(T+1)*p;for(let R=0;R<p;R++){const y=(R+1)%p;d.push(b+R,b+y,C+R),d.push(b+y,C+y,C+R)}}const g=new Ce;g.setAttribute("position",new ae(h,3)),g.setIndex(d),g.computeVertexNormals();const x=new G({color:3046706,roughness:.92,side:Se,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),m=new S(g,x);m.castShadow=!0,m.receiveShadow=!0,r.add(m);const f=new G({color:988970,roughness:.95}),v=new S(new Ht(2.3,1.6,.45,16),f);v.position.set(0,c-.12,0),r.add(v);const M=new G({color:6045747,roughness:.9}),_=new G({color:1793568,roughness:.88});for(let T=0;T<8;T++){const b=Math.floor(T/8*p),C=a[b],R=C.x*.56,y=C.z*.56,w=u[2][b],E=new S(new Ht(.18,.25,2.2,7),M);E.position.set(R,w+1,y),r.add(E);const z=new S(new qn(1.75,1),_);z.position.set(R,w+2.8,y),r.add(z)}return i.add(r),{pos:s,baseY:o,peakH:c}}function Zx(i,t,e=null){const n=new te,s=()=>{const xt=document.createElement("canvas");xt.width=256,xt.height=256;const $=xt.getContext("2d");$.fillStyle="#736d65",$.fillRect(0,0,256,256);const et=8,ot=8,rt=256/ot,_t=256/et,wt=["#c7c1b6","#b8b2a6","#d1cbc0","#aca69b","#bfb9ad","#c2bcb0"];for(let Ft=0;Ft<et;Ft++){const Z=Ft%2*(rt*.5);for(let nt=-1;nt<=ot;nt++){const I=nt*rt+Z+2,Tt=Ft*_t+2,ft=rt-4,It=_t-4,bt=((Ft*7+(nt+4)*13)%wt.length+wt.length)%wt.length;$.fillStyle=wt[bt],$.beginPath(),$.roundRect(I,Tt,ft,It,4),$.fill(),$.fillStyle="rgba(255,255,255,0.12)",$.fillRect(I+2,Tt+1,ft-4,3),$.fillStyle="rgba(0,0,0,0.14)",$.fillRect(I+2,Tt+It-3,ft-4,2)}}const mt=new Ye(xt);return mt.wrapS=Ke,mt.wrapT=Ke,mt.colorSpace=ve,mt},o=new G({map:s(),color:16777215,roughness:.9,side:Se,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),r=new G({color:9741240,roughness:.78}),a=new G({color:959977,roughness:.15,metalness:.35}),c=new G({color:16043883,roughness:.76}),l=new G({color:16710119,roughness:.7}),h=new G({color:7887944,roughness:.65}),d=new G({color:15381256,roughness:.3,metalness:.75}),p=new G({color:6045747,roughness:.9}),u=new G({color:3046706,roughness:.88}),g=new G({color:10105874,roughness:.75}),x={x:101,z:10.5},m={x:216,z:-38.5},f=Ve(15.89342,49.09417),v=Ve(15.89296,49.09406),M=24,_=[],T=[],b=[];for(let xt=0;xt<=M;xt++){const $=xt/M;for(let et=0;et<=M;et++){const ot=et/M,rt=(1-ot)*(1-$)*x.x+ot*(1-$)*m.x+ot*$*f.x+(1-ot)*$*v.x,_t=(1-ot)*(1-$)*x.z+ot*(1-$)*m.z+ot*$*f.z+(1-ot)*$*v.z,wt=t.getSurfaceHeight(rt,_t)+.14;_.push(rt,wt,_t),T.push(rt*.42,_t*.42)}}for(let xt=0;xt<M;xt++)for(let $=0;$<M;$++){const et=xt*(M+1)+$,ot=et+1,rt=et+(M+1),_t=rt+1;b.push(et,rt,ot,ot,rt,_t)}const C=new Ce;C.setAttribute("position",new ae(_,3)),C.setAttribute("uv",new ae(T,2)),C.setIndex(b),C.computeVertexNormals();const R=new S(C,o);R.receiveShadow=!0,R.renderOrder=1,n.add(R);const y=new gn({color:16317180,side:Se,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3});for(let xt=-11.75;xt<=26.8;xt+=5.5)for(const $ of[197,206]){const et=new an(4.4,.14);et.rotateX(-Math.PI/2);const ot=new S(et,y);ot.position.set($,t.getSurfaceHeight($,xt)+.17,xt),ot.renderOrder=3,n.add(ot)}for(const xt of[194.8,208.2]){const $=new an(.14,38.5,1,14);$.rotateX(-Math.PI/2);const et=$.attributes.position;for(let rt=0;rt<et.count;rt++){const _t=7.5+et.getZ(rt);et.setY(rt,t.getSurfaceHeight(xt,_t)+.17)}const ot=new S($,y);ot.position.set(xt,0,7.5),ot.renderOrder=3,n.add(ot)}const w=Ve(15.892989,49.094367),E=t.getSurfaceHeight(w.x,w.z),z=new S(new Ht(3.2,3.4,.85,8),r);z.position.set(w.x,E+.425,w.z),z.castShadow=!0,z.receiveShadow=!0,n.add(z);const D=new S(new Ht(2.75,2.75,.88,8),a);D.position.set(w.x,E+.45,w.z),n.add(D);const F=new S(new Ht(.45,.55,1.9,8),r);if(F.position.set(w.x,E+.95,w.z),n.add(F),e){const xt=[];for(let $=0;$<8;$++){const et=$/8*Math.PI*2;xt.push({x:w.x+Math.cos(et)*3.4,z:w.z+Math.sin(et)*3.4})}e.addBuilding({minX:w.x-3.4,maxX:w.x+3.4,minZ:w.z-3.4,maxZ:w.z+3.4,roofY:E+2.2,points:xt})}for(const[xt,$]of[[-5.2,-5.2],[5.2,-5.2],[-5.2,5.2],[5.2,5.2]]){const et=w.x+xt,ot=w.z+$,rt=t.getSurfaceHeight(et,ot),_t=new S(new Ht(.18,.25,2.8,7),p);_t.position.set(et,rt+1.4,ot),n.add(_t);const wt=new S(new qn(2.1,1),u);wt.position.set(et,rt+3.8,ot),wt.castShadow=!0,n.add(wt),e&&e.addBuilding({minX:et-.35,maxX:et+.35,minZ:ot-.35,maxZ:ot+.35,roofY:rt+5.5})}for(const[xt,$,et]of[[-7.5,0,Math.PI/2],[7.5,0,Math.PI/2],[0,-7.5,0],[0,7.5,0]]){const ot=new S(new U(2,.5,.65),g);if(ot.position.set(w.x+xt,E+.35,w.z+$),ot.rotation.y=et,n.add(ot),e){const rt=et===0?1:.33,_t=et===0?.33:1,wt=w.x+xt,mt=w.z+$;e.addBuilding({minX:wt-rt,maxX:wt+rt,minZ:mt-_t,maxZ:mt+_t,roofY:E+1.1})}}const B=Ve(15.89242,49.09434),k=t.getSurfaceHeight(B.x,B.z);e&&e.addBuilding({minX:B.x-2.3,maxX:B.x+2.3,minZ:B.z-1.7,maxZ:B.z+1.7,roofY:k+12});const q=new te;q.position.set(B.x,k,B.z);const W=new S(new U(4.4,2.4,3.2),c);W.position.set(0,1.2,0),q.add(W);const ct=new S(new U(3.8,1.7,3.28),l);ct.position.set(0,1.2,0),q.add(ct);const it=new S(new U(2.2,2.4,1.8),c);it.position.set(0,3.6,0),q.add(it);for(const xt of[-1.6,1.6]){const $=new S(new U(.95,1.1,.95),l);$.position.set(xt,2.95,0),q.add($);const et=new S(new Ht(.28,.35,1.6,8),l);et.position.set(xt,4.3,0),q.add(et)}for(const xt of[-.52,.52]){const $=new S(new Ht(.26,.32,6.2,12),h);$.position.set(xt,7.9,0),q.add($);const et=new S(new Ht(.42,.28,.65,10),d);et.position.set(xt,11.2,0),q.add(et)}const Mt=new S(new qn(.95,1),l);Mt.position.set(0,12.1,0),Mt.scale.set(1.3,.85,.9),q.add(Mt);const St=Un(1.4,d);return St.position.set(0,12.6,0),q.add(St),q.traverse(xt=>{xt.isMesh&&(xt.castShadow=!0,xt.receiveShadow=!0)}),n.add(q),i.add(n),[R]}function qx(i,t,e=null){const o=t.getSurfaceHeight(-58.5,-159.5),r=.45,a=new te;a.position.set(-58.5,o,-159.5),a.rotation.y=r;const c=new G({color:3359061,roughness:.5,metalness:.65}),l=new G({color:1976635,roughness:.55,metalness:.55}),h=6.2;for(const M of[-4.1,4.1]){const _=new S(new Ht(.22,.26,h,10),c);if(_.position.set(M,h*.5-2,0),_.castShadow=!0,_.receiveShadow=!0,a.add(_),e){const T=Math.cos(r),b=Math.sin(r),C=-58.5+M*T,R=-159.5-M*b;e.addBuilding({minX:C-.3,maxX:C+.3,minZ:R-.3,maxZ:R+.3,roofY:o+10.6})}}const d=11.2,p=6.3,u=4.2+p*.5,g=new S(new U(d+.35,p+.35,.28),l);g.position.set(0,u,0),g.castShadow=!0,g.receiveShadow=!0,a.add(g);const x=new vx().load("./billboard-hala.jpg");x.colorSpace=ve;const m=new G({map:x,emissive:16777215,emissiveMap:x,emissiveIntensity:.35,roughness:.6,metalness:.04}),f=new S(new an(d,p),m);f.position.set(0,u,.16),a.add(f);const v=new S(new an(d,p),m);return v.position.set(0,u,-.16),v.rotation.y=Math.PI,a.add(v),i.add(a),a}function $x(i,t){const e=new te,n=-121.25,s=-249,o=-33.5/45,r=-30/45,a=-r,c=o,l=15.5,h=42,d=new G({color:4674921,roughness:.9,side:Se,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),p=new gn({color:16317180,side:Se,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),u=new an(l,h,6,16);u.rotateX(-Math.PI/2);const g=u.attributes.position;for(let _=0;_<g.count;_++){const T=g.getX(_),b=g.getZ(_),C=n+a*T+o*b,R=s+c*T+r*b;g.setXYZ(_,C,t.getSurfaceHeight(C,R)+.21,R)}u.computeVertexNormals();const x=new S(u,d);x.receiveShadow=!0,x.renderOrder=3,e.add(x);const m=-Math.atan2(c,a);for(let _=-19.25;_<=19.3;_+=5.5)for(const T of[-5,5]){const b=n+a*T+o*_,C=s+c*T+r*_,R=new an(4.6,.14);R.rotateX(-Math.PI/2);const y=new S(R,p);y.position.set(b,t.getSurfaceHeight(b,C)+.23,C),y.rotation.y=m,y.renderOrder=4,e.add(y)}for(const _ of[-7.4,7.4]){const T=new an(38.5,.14,14,1);T.rotateX(-Math.PI/2);const b=T.attributes.position;for(let R=0;R<b.count;R++){const y=b.getX(R),w=n+a*_+o*y,E=s+c*_+r*y;b.setXYZ(R,w,t.getSurfaceHeight(w,E)+.23,E)}const C=new S(T,p);C.renderOrder=4,e.add(C)}const f=[],v=Math.atan2(a,c),M=Math.atan2(-a,-c);for(let _=-16.5;_<=16.6;_+=5.5)f.push({x:n+a*-5+o*_,z:s+c*-5+r*_,h:v}),f.push({x:n+a*5+o*_,z:s+c*5+r*_,h:M});return i.add(e),{groundMesh:x,slots:f}}function Kx(i,t,e=null){const n=new te,s=(d,p,u,g)=>{const x=document.createElement("canvas");x.width=512,x.height=256;const m=x.getContext("2d");m.fillStyle=p,m.fillRect(0,0,512,256),m.fillStyle=u,m.fillRect(0,0,512,46),m.fillStyle=g,m.font="bold 26px system-ui, sans-serif",m.textAlign="center",m.textBaseline="middle",m.fillText(d,256,24);const f=8,v=4,M=18,_=58,T=(512-M*2)/f,b=(244-_)/v;for(let w=0;w<v;w++)for(let E=0;E<f;E++){if(E===3&&(w===1||w===2))continue;const z=M+E*T+3,D=_+w*b+3;m.fillStyle="#e2e8f0",m.fillRect(z,D,T-6,b-6),m.strokeStyle="#475569",m.lineWidth=2,m.strokeRect(z,D,T-6,b-6)}const C=M+3*T+4,R=_+b+4;m.fillStyle="#0f172a",m.fillRect(C,R,T-8,b*2-8),m.fillStyle="#38bdf8",m.fillRect(C+6,R+8,T-20,b-6);const y=new Ye(x);return y.colorSpace=ve,y},o=-91.8,r=-222.5,a=[{x:-87,z:-230.6,rotY:Math.atan2(8.9,-11.6)+Math.PI,brand:"AlzaBox",main:"#15803d",accent:"#84cc16",text:"#0f172a",bodyColor:1467700},{x:-88.2,z:-219.2,rotY:Math.atan2(o- -88.2,r- -219.2),brand:"GLS Box",main:"#0c236e",accent:"#f59e0b",text:"#0f172a",bodyColor:662617},{x:-99.5,z:-215.2,rotY:Math.atan2(o- -99.5,r- -215.2),brand:"Z-BOX",main:"#b91c1c",accent:"#f8fafc",text:"#b91c1c",bodyColor:10033947}],c=5,l=2.25,h=.78;for(const d of a){const p=t.getSurfaceHeight(d.x,d.z),u=new te;u.position.set(d.x,p,d.z),u.rotation.y=d.rotY;const g=new G({color:d.bodyColor,roughness:.55,metalness:.15}),x=new G({map:s(d.brand,d.main,d.accent,d.text),roughness:.5,metalness:.1}),m=new S(new U(c,l+.5,h),g);m.position.set(0,l*.5-.25,0),m.castShadow=!0,m.receiveShadow=!0,u.add(m);const f=new S(new an(c-.08,l-.08),x);f.position.set(0,l*.5,h*.5+.015),u.add(f);const v=new S(new U(c+.16,.08,h+.25),g);if(v.position.set(0,l+.04,.06),v.castShadow=!0,u.add(v),n.add(u),e){const M=Math.cos(d.rotY),_=Math.sin(d.rotY),T=c*.5,b=h*.5,C=[[-T,-b],[T,-b],[T,b],[-T,b]].map(([w,E])=>({x:d.x+w*M+E*_,z:d.z-w*_+E*M})),R=C.map(w=>w.x),y=C.map(w=>w.z);e.addBuilding({minX:Math.min(...R),maxX:Math.max(...R),minZ:Math.min(...y),maxZ:Math.max(...y),roofY:p+l+.1,points:C})}}return i.add(n),n}function jx(i,t,e=null){const n=new te,s=new G({color:1976635,roughness:.5,metalness:.4}),o=new G({color:3718648,roughness:.15,metalness:.2,transparent:!0,opacity:.55}),r=new G({color:10105874,roughness:.75}),a=[{x:-63,z:-211.5,rotY:-2.17},{x:-76.8,z:-222,rotY:1.15},{x:-80.2,z:-235.5,rotY:2.35},{x:-92.5,z:-246.8,rotY:2.35}];for(const c of a){const l=t.getSurfaceHeight(c.x,c.z),h=new te;h.position.set(c.x,l,c.z),h.rotation.y=c.rotY;const d=new S(new U(6.8,.14,2.1),s);d.position.set(0,2.55,0),d.rotation.x=.08,d.castShadow=!0,h.add(d);const p=new S(new U(6.5,2.35,.08),o);p.position.set(0,1.25,-.85),h.add(p);const u=new S(new U(3.4,.1,.45),r);u.position.set(0,.48,-.45),h.add(u);for(const g of[-3.1,0,3.1]){const x=new S(new U(.12,2.75,.12),s);x.position.set(g,1.25,-.85),x.castShadow=!0,h.add(x)}if(n.add(h),e){const g=Math.cos(c.rotY),x=Math.sin(c.rotY),m=3.25,f=.25,v=[[-m,-.85-f],[m,-.85-f],[m,-.85+f],[-m,-.85+f]].map(([T,b])=>({x:c.x+T*g+b*x,z:c.z-T*x+b*g})),M=v.map(T=>T.x),_=v.map(T=>T.z);e.addBuilding({minX:Math.min(...M),maxX:Math.max(...M),minZ:Math.min(..._),maxZ:Math.max(..._),roofY:l+2.7,points:v})}}return i.add(n),n}function Jx(){const i=new sd,t=new Md(8);i.background=new he(2300438),i.fog=new Er(2826267,.008);const e=new pd(16776171,7886138,1.5);i.add(e);const n=new gd(16775149,.85);n.position.set(-8,24,6),i.add(n);const s=16,o=14,r=15,a=5.5,c=new G({color:16116694,roughness:.72,side:Se}),l=new G({color:14262339,roughness:.65}),h=new G({color:12157812,roughness:.42}),d=new G({color:16436245,roughness:.25,metalness:.8}),p=new G({color:8917815,roughness:.88}),u=new G({color:3875604,roughness:.75}),g=new G({color:16317180,roughness:.5}),x=new G({color:2696484,roughness:.55}),m=new gn({color:16708551}),f=document.createElement("canvas");f.width=256,f.height=256;const v=f.getContext("2d");for(let j=0;j<4;j++)for(let st=0;st<4;st++)v.fillStyle=(st+j)%2===0?"#f5ebe0":"#8c4a32",v.fillRect(st*64,j*64,64,64);const M=new Ye(f);M.wrapS=Ke,M.wrapT=Ke,M.colorSpace=ve,M.repeat.set(14,14);const _=new G({map:M,roughness:.42}),T=new S(new Ht(s+.5,s+.5,.2,32),_);T.scale.set(1,1,o/s),T.position.set(0,-.1,0),i.add(T);const b=12,C=12,R=s+b*.42,y=new S(new U(b,.2,C),_);y.position.set(R,-.1,0),i.add(y);const w=document.createElement("canvas");w.width=512,w.height=256;const E=w.getContext("2d");E.fillStyle="#eadcc8",E.fillRect(0,0,512,256);const z=E.createLinearGradient(0,0,0,74);z.addColorStop(0,"#c29b70"),z.addColorStop(.5,"#9f7b65"),z.addColorStop(1,"#dec9ab"),E.fillStyle=z,E.fillRect(0,0,512,74);for(let j=0;j<4;j++){const st=j*128;E.fillStyle="#b98374",E.fillRect(st+6,74,24,182),E.fillStyle="#d4af37",E.fillRect(st+4,74,28,12),E.fillStyle="#6b4f3b",E.fillRect(st+48,114,54,92)}const D=new Ye(w);D.wrapS=Ke,D.colorSpace=ve,D.repeat.set(3,1);const F=new G({map:D,roughness:.7,side:Qe}),B=.42,k=new S(new Ht(s,s,r,32,1,!0,Math.PI/2+B,Math.PI*2-B*2),F);k.scale.set(1,1,o/s),k.position.set(0,r/2,0),i.add(k);const q=new S(new Ht(s*.85,s,.9,32,1,!0),l);q.material=new G({color:14262339,roughness:.6,side:Se}),q.scale.set(1,1,o/s),q.position.set(0,r,0),i.add(q);const W=s*.84,ct=o*.84,it=new S(new Ht(W,W,a,32,1,!0),c);it.scale.set(1,1,ct/W),it.position.set(0,r+a/2,0),i.add(it);for(let j=0;j<10;j++){const st=j/10*Math.PI*2,ht=new S(new U(1.8,3.2,.25),m);ht.position.set(Math.cos(st)*(W-.15),r+a/2,Math.sin(st)*(ct-.15)),ht.rotation.y=-st+Math.PI/2,i.add(ht)}const Mt=document.createElement("canvas");Mt.width=512,Mt.height=512;const St=Mt.getContext("2d"),xt=St.createRadialGradient(256,256,28,256,256,256);xt.addColorStop(0,"#fef3c7"),xt.addColorStop(.35,"#e6b87d"),xt.addColorStop(.7,"#9c6b4e"),xt.addColorStop(1,"#6b4c3b"),St.fillStyle=xt,St.fillRect(0,0,512,512),St.strokeStyle="rgba(250, 204, 21, 0.5)",St.lineWidth=6;for(let j=80;j<=230;j+=50)St.beginPath(),St.arc(256,256,j,0,Math.PI*2),St.stroke();const $=new Ye(Mt);$.colorSpace=ve;const et=new G({map:$,roughness:.65,side:Qe}),ot=new S(new Ne(W,32,16,0,Math.PI*2,0,Math.PI*.5),et);ot.scale.set(1,.85,ct/W),ot.position.set(0,r+a,0),i.add(ot);for(let j=0;j<10;j++){const st=j/10*Math.PI*2;if(Math.abs(Math.sin(st))<.25)continue;const ht=Math.cos(st)*(s-.7),at=Math.sin(st)*(o-.7),Dt=new S(new U(1.1,r,.9),h);Dt.position.set(ht,r/2,at),Dt.rotation.y=-st+Math.PI/2,i.add(Dt);const yt=new S(new U(1.35,.9,1.15),d);yt.position.set(ht,r-.5,at),yt.rotation.y=-st+Math.PI/2,i.add(yt)}const rt=new S(new U(s*2.15,.04,2.3),p);rt.position.set(2.5,.02,0),i.add(rt);for(const j of[-1,1])for(let st=0;st<7;st++){const ht=-s*.55+st*2.2,at=j*3.5,Dt=new S(new U(.65,.55,4),u);Dt.position.set(ht,.28,at),i.add(Dt);const yt=new S(new U(.14,1.05,4),u);yt.position.set(ht-.28,.55,at),i.add(yt),t.addBuilding({minX:ht-.38,maxX:ht+.34,minZ:at-2,maxZ:at+2,roofY:.65})}const _t=s*.72,wt=-o*.48,mt=new S(new Ht(.28,.35,3,8),h);mt.position.set(_t,1.5,wt),i.add(mt),t.addBuilding({minX:_t-.45,maxX:_t+.45,minZ:wt-.45,maxZ:wt+.45,roofY:3});const Ft=new S(new Ht(1,.65,2.1,8),d);Ft.position.set(_t,3.8,wt),i.add(Ft);const Z=new S(new pi(1.25,1.1,8),d);Z.position.set(_t,6.4,wt),i.add(Z);const nt=new S(new U(.6,r,C),c);nt.position.set(R+b/2,r/2,0),i.add(nt);for(const j of[-1,1]){const st=new S(new U(b,r,.6),c);st.position.set(R,r/2,j*(C/2)),i.add(st)}const I=new S(new U(b,.4,C),c);I.position.set(R,r,0),i.add(I);const Tt=new S(new U(6.8,.45,C*.78),p);Tt.position.set(R+1.4,.225,0),i.add(Tt);const ft=new S(new U(1.5,1.25,3.8),g);ft.position.set(R+2.6,1.05,0),i.add(ft),t.addBuilding({minX:R+1.85,maxX:R+3.35,minZ:-1.9,maxZ:1.9,roofY:1.7});const It=new S(new U(.95,1.9,1.2),d);It.position.set(R+3.4,2.3,0),i.add(It);const bt=new S(new U(.5,9.8,5.2),d);bt.position.set(R+b/2-.55,6.4,0),i.add(bt);const Gt=new S(new U(.55,8.8,4.3),x);Gt.position.set(R+b/2-.6,6.4,0),i.add(Gt);for(const j of[-1,1]){const st=new S(new Ht(.35,.48,2.8,8),g);st.position.set(R+4,3.2,j*3.2),i.add(st)}const Pt=new S(new U(.4,4.4,3),u);Pt.position.set(-s+.25,2.2,0),i.add(Pt);const L=new _r(16770229,2.8,50,1);L.position.set(0,13,0),i.add(L);const P=new _r(16772565,3,36,1);return P.position.set(R,8,0),i.add(P),{scene:i,spawnPos:new Y(-11.5,0,0),collisionWorld:t,rx:s,rz:o}}function Qx(i,t,e=null){const n=new te,s=-356,o=9.5,r=104.97,a=59.22,c=.625875,l=Math.cos(c),h=Math.sin(c),d=(Z,nt)=>({x:s+Z*l-nt*h,z:o+Z*h+nt*l}),p=r/2,u=a/2+1.2,g=u+6.8,x=document.createElement("canvas");x.width=512,x.height=128;const m=x.getContext("2d");m.fillStyle="#a63a2b",m.fillRect(0,0,512,128),m.fillStyle="rgba(255,255,255,0.82)";for(let Z=0;Z<=6;Z++){const nt=Math.round(Z/6*124)+1;m.fillRect(0,nt,512,Z===0||Z===6?3:2)}const f=new Ye(x);f.wrapS=Ke,f.repeat.set(16,1),f.colorSpace=ve;const v=new G({map:f,roughness:.88,side:Se,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),M=[],_=12,T=24;for(let Z=0;Z<_;Z++){const nt=-p+Z/_*r;M.push({cx:nt,cz:0,nx:0,nz:1,u:Z/_})}for(let Z=0;Z<T;Z++){const nt=Math.PI/2-Z/T*Math.PI;M.push({cx:p,cz:0,nx:Math.cos(nt),nz:Math.sin(nt),u:1+Z/T})}for(let Z=0;Z<_;Z++){const nt=p-Z/_*r;M.push({cx:nt,cz:0,nx:0,nz:-1,u:2+Z/_})}for(let Z=0;Z<T;Z++){const nt=-Math.PI/2-Z/T*Math.PI;M.push({cx:-p,cz:0,nx:Math.cos(nt),nz:Math.sin(nt),u:3+Z/T})}const b=M.length,C=[],R=[],y=[];for(let Z=0;Z<=b;Z++){const nt=M[Z%b],I=Z===b?4:nt.u,Tt=d(nt.cx+nt.nx*u,nt.cz+nt.nz*u),ft=d(nt.cx+nt.nx*g,nt.cz+nt.nz*g);C.push(Tt.x,t.getSurfaceHeight(Tt.x,Tt.z)+.14,Tt.z),C.push(ft.x,t.getSurfaceHeight(ft.x,ft.z)+.14,ft.z),R.push(I,0,I,1)}for(let Z=0;Z<b;Z++){const nt=Z*2,I=nt+1,Tt=nt+2,ft=nt+3;y.push(nt,I,Tt,I,ft,Tt)}const w=new Ce;w.setAttribute("position",new ae(C,3)),w.setAttribute("uv",new ae(R,2)),w.setIndex(y),w.computeVertexNormals();const E=new S(w,v);E.receiveShadow=!0,E.renderOrder=2,n.add(E);const z=new G({color:6583435,roughness:.9,side:Se,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});for(const Z of[-1,1]){const nt=[],I=[];for(let Gt=0;Gt<=6;Gt++){const Pt=Gt/6*u;for(let L=0;L<=T;L++){const P=Z===1?-Math.PI/2+L/T*Math.PI:Math.PI/2+L/T*Math.PI,j=d(Z*p+Math.cos(P)*Pt,Math.sin(P)*Pt);nt.push(j.x,t.getSurfaceHeight(j.x,j.z)+.16,j.z)}}const ft=T+1;for(let Gt=0;Gt<6;Gt++)for(let Pt=0;Pt<T;Pt++){const L=Gt*ft+Pt,P=L+1,j=L+ft,st=j+1;I.push(L,P,j,P,st,j)}const It=new Ce;It.setAttribute("position",new ae(nt,3)),It.setIndex(I),It.computeVertexNormals();const bt=new S(It,z);bt.receiveShadow=!0,bt.renderOrder=3,n.add(bt)}const D=document.createElement("canvas");D.width=1024,D.height=512;const F=D.getContext("2d");for(let Z=0;Z<16;Z++)F.fillStyle=Z%2===0?"#3f7d3a":"#4a8b44",F.fillRect(Z*64,0,64,512);F.strokeStyle="rgba(255,255,255,0.92)",F.lineWidth=5;const B=18;F.strokeRect(B,B,1024-B*2,512-B*2),F.beginPath(),F.moveTo(512,B),F.lineTo(512,512-B),F.stroke(),F.beginPath(),F.arc(512,256,72,0,Math.PI*2),F.stroke(),F.fillStyle="#ffffff",F.beginPath(),F.arc(512,256,6,0,Math.PI*2),F.fill();for(const Z of[-1,1]){const nt=Z===-1?B:1024-B;F.strokeRect(Z===-1?nt:nt-145,116,145,280),F.strokeRect(Z===-1?nt:nt-52,188,52,136),F.beginPath(),F.arc(nt-Z*98,256,56,Z===-1?-.65:Math.PI-.65,Z===-1?.65:Math.PI+.65),F.stroke()}const k=new Ye(D);k.colorSpace=ve;const q=new G({map:k,roughness:.9,side:Se,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),W=new an(r,a,16,10);W.rotateX(-Math.PI/2);const ct=W.attributes.position;for(let Z=0;Z<ct.count;Z++){const nt=ct.getX(Z),I=ct.getZ(Z),Tt=d(nt,I);ct.setXYZ(Z,Tt.x,t.getSurfaceHeight(Tt.x,Tt.z)+.19,Tt.z)}W.computeVertexNormals();const it=new S(W,q);it.receiveShadow=!0,it.renderOrder=4,n.add(it);const Mt=new G({color:16317180,roughness:.35}),St=new G({color:14870768,roughness:.8,transparent:!0,opacity:.45,side:Se});for(const Z of[-1,1]){const ft=d(Z*(p-.6),0),It=t.getSurfaceHeight(ft.x,ft.z)+.19,bt=new te;bt.position.set(ft.x,It,ft.z),bt.rotation.y=-c+(Z===1?0:Math.PI);for(const L of[-1,1]){const P=new S(new Ht(.08,.08,2.44,8),Mt);P.position.set(0,2.44/2,L*(7.32/2)),bt.add(P)}const Gt=new S(new Ht(.08,.08,7.32+.16,8),Mt);Gt.rotation.x=Math.PI/2,Gt.position.set(0,2.44,0),bt.add(Gt);const Pt=new S(new an(7.32,2.44),St);Pt.rotation.y=Math.PI/2,Pt.position.set(1.6,2.44/2,0),bt.add(Pt),n.add(bt)}const xt=new G({color:14075817,roughness:.92,side:Se,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),$=new G({color:15195331,roughness:.9,side:Se,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),et=[[-108,-10],[-91,-18],[-94,14]],ot=new zn;et.forEach(([Z,nt],I)=>{const Tt=d(Z,nt);I===0?ot.moveTo(Tt.x,-Tt.z):ot.lineTo(Tt.x,-Tt.z)}),ot.closePath();const rt=new ns(ot);rt.rotateX(-Math.PI/2);const _t=rt.attributes.position;for(let Z=0;Z<_t.count;Z++)_t.setY(Z,t.getSurfaceHeight(_t.getX(Z),_t.getZ(Z))+.06);rt.computeVertexNormals();const wt=new S(rt,xt);wt.receiveShadow=!0,n.add(wt);for(const[Z,nt,I]of[[-98,-6,3.6],[-96,3,4.4]]){const Tt=d(Z,nt),ft=new Tr(I,20);ft.rotateX(-Math.PI/2);const It=new S(ft,$);It.position.set(Tt.x,t.getSurfaceHeight(Tt.x,Tt.z)+.08,Tt.z),n.add(It)}const mt=new G({color:9741240,roughness:.75}),Ft=new G({color:3359061,roughness:.6});for(const[Z,nt,I,Tt,ft]of[[0,g+3.2,34,3.6,2.2],[-18,-40.01,6,1.8,2.1],[18,-40.01,6,1.8,2.1]]){const It=d(Z,nt),bt=t.getSurfaceHeight(It.x,It.z),Gt=new S(new U(I,ft,Tt),mt);Gt.position.set(It.x,bt+ft/2,It.z),Gt.rotation.y=-c,Gt.castShadow=!0,Gt.receiveShadow=!0,n.add(Gt);const Pt=new S(new U(I+.4,.25,Tt+.5),Ft);if(Pt.position.set(It.x,bt+ft+.15,It.z),Pt.rotation.y=-c,n.add(Pt),e){const L=I/2,P=Tt/2,j=[d(Z-L,nt-P),d(Z+L,nt-P),d(Z+L,nt+P),d(Z-L,nt+P)];let st=1/0,ht=-1/0,at=1/0,Dt=-1/0;for(const yt of j)yt.x<st&&(st=yt.x),yt.x>ht&&(ht=yt.x),yt.z<at&&(at=yt.z),yt.z>Dt&&(Dt=yt.z);e.addBuilding({minX:st,maxX:ht,minZ:at,maxZ:Dt,minY:bt-.5,maxY:bt+ft+.5,roofY:bt+ft+.5,points:j})}}return i.add(n),n}const Pn={minLat:49.08,maxLat:49.108,minLon:15.87,maxLon:15.915},t1="https://ags.cuzk.gov.cz/arcgis1/services/ORTOFOTO_WM/MapServer/WMSServer";function wd(i,t){const{lon:e,lat:n}=vd(i,t),s=(e-Pn.minLon)/(Pn.maxLon-Pn.minLon),o=(n-Pn.minLat)/(Pn.maxLat-Pn.minLat),r=s>=0&&s<=1&&o>=0&&o<=1;return{u:Math.max(0,Math.min(1,s)),v:Math.max(0,Math.min(1,o)),inside:r}}async function e1(){const e=document.createElement("canvas");e.width=1024*4,e.height=1024*4;const n=e.getContext("2d"),s=(Pn.maxLat-Pn.minLat)/4,o=(Pn.maxLon-Pn.minLon)/4,r=[];for(let a=0;a<4;a++)for(let c=0;c<4;c++){const l=Pn.maxLat-a*s,h=l-s,d=Pn.minLon+c*o,p=d+o,u=`${t1}?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=0&STYLES=&CRS=EPSG:4326&BBOX=${h.toFixed(6)},${d.toFixed(6)},${l.toFixed(6)},${p.toFixed(6)}&WIDTH=1024&HEIGHT=1024&FORMAT=image/jpeg`;r.push(n1(u).then(g=>{n.drawImage(g,c*1024,a*1024,1024,1024)}))}try{await Promise.all(r);const a=new Ye(e);return a.colorSpace=ve,a.anisotropy=4,a.needsUpdate=!0,a}catch{return null}}function n1(i){return new Promise((t,e)=>{const n=new Image;n.crossOrigin="anonymous",n.onload=()=>t(n),n.onerror=()=>e(new Error("WMS image load failed")),n.src=i})}const uh={primary:{width:9,texType:"asphalt_marked",yOffset:.28},secondary:{width:7.5,texType:"asphalt_marked",yOffset:.26},tertiary:{width:6.5,texType:"asphalt_marked",yOffset:.24},residential:{width:5.2,texType:"asphalt_plain",yOffset:.22},living_street:{width:4.6,texType:"asphalt_plain",yOffset:.21},unclassified:{width:4.8,texType:"asphalt_plain",yOffset:.21},service:{width:3.6,texType:"asphalt_plain",yOffset:.19},track:{width:3,texType:"track",yOffset:.18},footway:{width:1.8,texType:"footway",yOffset:.16},path:{width:1.6,texType:"footway",yOffset:.16},cycleway:{width:2.2,texType:"track",yOffset:.18}},i1={ochre:"#e2a83b",terracotta:"#b84528",cream:"#f5ebd6",beige:"#e6d7b9",grey:"#94a3b8",gray:"#94a3b8",brown:"#7c4a2d",red:"#b91c1c",yellow:"#f4cf6b",orange:"#ea580c",white:"#f8fafc",black:"#1e293b",green:"#15803d",blue:"#1d4ed8"};async function s1(i,t,e){var w,E,z;let n=null,s="map.geojson";for(const D of["map.geojson","/map.geojson","game/dist/map.geojson","/game/dist/map.geojson","game/public/map.geojson","/game/public/map.geojson","export.geojson","/export.geojson"])try{const F=await fetch(D);if(F.ok){const B=await F.json();if((w=B==null?void 0:B.features)!=null&&w.length){n=B,s=D;break}}}catch{}if(!n)throw new Error("Nepodařilo se načíst map.geojson ani export.geojson");const o=[];for(const D of n.features){const F=D.properties||{},B=D.geometry;if((B==null?void 0:B.type)==="LineString"&&F.waterway&&((E=B.coordinates)==null?void 0:E.length)>=2){const k=F.waterway==="river",q=k?5.5:2.1,W=k?3.2:2.2,ct=k?1.45:.95,it=B.coordinates.map(([ot,rt])=>Ve(ot,rt)),Mt=[];let St=1/0,xt=-1/0,$=1/0,et=-1/0;for(let ot=0;ot<it.length;ot++){const rt=it[ot];if(rt.x<St&&(St=rt.x),rt.x>xt&&(xt=rt.x),rt.z<$&&($=rt.z),rt.z>et&&(et=rt.z),ot<it.length-1){const _t=it[ot+1],wt=_t.x-rt.x,mt=_t.z-rt.z,Ft=wt*wt+mt*mt;Ft>1e-4&&Mt.push({ax:rt.x,az:rt.z,dx:wt,dz:mt,lenSq:Ft})}}if(Mt.length>0){const ot=q+W+2;o.push({minX:St-ot,maxX:xt+ot,minZ:$-ot,maxZ:et+ot,halfWidth:q,bankWidth:W,depth:ct,segs:Mt})}}}t.setWaterways(o);const r=new Map,a=new Map,c=[],l=new Map,h=[],d=[],p=[],u=[],g=[],x=new te,m=new te;let f=0,v=0,M=0,_=0;for(const D of n.features){const F=D.properties||{},B=D.geometry;if(!(!B||!B.coordinates)){if(B.type==="Polygon"&&F.building){if(D.id==="way/1053581828"||D.id==="way/1053581829")continue;const k=B.coordinates[0];if(!k||k.length<4)continue;const q=k.slice(0,-1).map(([ht,at])=>Ve(ht,at));if(D.id==="way/358381417")for(const ht of q)ht.x-=.25,ht.z+=1.1;const W=sr(q),ct=t.getHeight(W.centerX,W.centerZ),it=Cx(D.id,F,{x:W.centerX,z:W.centerZ});let Mt=null;if(it==="od_rokyta"){const yt=-15.110000000000007,Bt=Math.hypot(-14.11,yt),oe=-yt/Bt,Ct=-14.11/Bt,Vt=5.74*oe+-50.87*Ct,Qt=a1(q,oe,Ct,Vt+1.8);Qt&&Qt.length>=3&&(Mt=Qt)}const St=l1(q),xt=Math.hypot(W.centerX,W.centerZ),$=Math.abs(Math.sin(W.centerX*12.9898+W.centerZ*78.233)*43758.5453)%1,et=it==="hotel_opera"?"hotel_opera":it==="radnice"?"radnice":d1(F,St,xt),ot=it==="zs_breziny"?12.8:it==="k_raji_405"?5.8:it==="radnice"?8.8:it==="stara_zbrojnice"?6.8:it==="od_rokyta"?8.6:it==="hotel_opera"?11.2:h1(F,et,St),rt=Mt||q,_t=Mt?sr(rt):W,wt=it==="kostel"?34:it==="zamek"?19.5:it==="nadrazi"?11.5:ot,mt=it&&it!=="zs_breziny"&&it!=="k_raji_405"&&it!=="radnice"&&it!=="stara_zbrojnice"&&it!=="od_rokyta"&&it!=="hotel_opera";if(it!=="zamek"&&e.addBuilding({minX:_t.minX,maxX:_t.maxX,minZ:_t.minZ,maxZ:_t.maxZ,points:rt,roofY:ct+(it?wt:ot),skipRoofBox:!!mt}),it){const ht=ch(q);if(x.add(Rx(it,W,ct,ht,e)),F.name){const at=F.name.replace(/\s*\(ve výstavbě\)/i,""),Dt=it==="kostel"?ct+51:ct+34;m.add(mc(at,ht.centerX,Dt,ht.centerZ))}if(_++,it!=="zs_breziny"&&it!=="k_raji_405"&&it!=="radnice"&&it!=="stara_zbrojnice"&&it!=="od_rokyta"&&it!=="hotel_opera")continue}const Ft=it==="zs_breziny"?c1(q,Ve(15.8898,49.09434).z):q;if(!Ft||Ft.length<3)continue;const Z=it==="hotel_opera"||it==="radnice"?new he(16777215):fh(F["building:colour"],u1(et,$)),nt=ht=>{if(!ht)return;pa(ht,Z);let at=r.get(et);at||(at=[],r.set(et,at)),at.push(ht)};let I=ct;for(const ht of Ft){const at=t.getSurfaceHeight(ht.x,ht.z);at<I&&(I=at)}const Tt=I-1.2;if(Mt){nt(ma(Mt,Tt,ct+3.4-Tt,3.4)),nt(ma(q,ct+3.4,ot+.5-3.4,ot-3.4));const ht=Math.hypot(-8.37-5.74,-65.98- -50.87),at=new te,Dt=new G({color:13358561,roughness:.9,side:Se}),yt=new gn({color:16707722}),Bt=new S(new U(5.2,.25,ht+1.2),Dt);Bt.position.set((-8.37+5.74)/2-1.1,ct+3.4,(-65.98+-50.87)/2+1),Bt.rotation.y=Math.atan2(-8.37-5.74,-65.98- -50.87),at.add(Bt);for(const oe of[-.32,0,.32]){const Ct=new S(new U(1.1,.08,.35),yt);Ct.position.set(0,-.15,oe*ht),Bt.add(Ct)}i.add(at)}else nt(ma(Ft,Tt,ct+ot-Tt,ot));const ft=D.id==="way/358383658"?"flat":f1(F,et),It=ch(Ft),bt=St/Math.max(1,It.length*It.thickness),Gt=Ft.length>10||bt<.78,Pt=ft==="flat"||Gt,L=Math.min(3.6,Math.max(1.5,It.thickness*.24)),P=Pt?9741240:12076328,j=fh(F["roof:colour"],P);let st=null;if(Pt?st=((z=mh(Ft,ct+ot))==null?void 0:z.toNonIndexed())||null:ft==="gabled"?st=p1(Ft,It,ct+ot,L):st=m1(Ft,It,ct+ot,L),st){if(wd(W.centerX,W.centerZ).inside){const yt=st.clone();o1(yt),pa(yt,new he(16777215)),c.push(yt)}pa(st,j);const at=Pt?"flat":"tile";let Dt=a.get(at);Dt||(Dt=[],a.set(at,Dt)),Dt.push(st)}F.name&&!it&&m.add(mc(F.name,W.centerX,ct+ot+6.5,W.centerZ)),f++}else if(B.type==="LineString"&&F.highway){if(D.id==="way/1424222923"||D.id==="way/1424222924")continue;const k=uh[F.highway]||uh.residential,q=B.coordinates.map(([it,Mt])=>Ve(it,Mt));if(F.highway==="service"&&q.some(it=>it.x>=145&&it.x<=228&&it.z>=-32&&it.z<=42))continue;const W=F.bridge==="yes"?.42:0,ct=ph(q,k.width,k.yOffset+W,t);if(ct){let it=l.get(k.texType);it||(it=[],l.set(k.texType,it)),it.push(ct),v++}if(["primary","secondary","tertiary","residential","unclassified"].includes(F.highway)){let it=0;for(let Mt=1;Mt<q.length;Mt++)it+=Math.hypot(q[Mt].x-q[Mt-1].x,q[Mt].z-q[Mt-1].z);it>=18&&h.push(q)}}else if(B.type==="LineString"&&F.waterway){const k=F.waterway==="river",q=k?11:4.2,W=k?.62:.48,ct=B.coordinates.map(([Mt,St])=>Ve(Mt,St)),it=ph(ct,q,W,t);it&&(d.push(it),p.push({pts:ct,width:q}),M++)}else if(B.type==="Polygon"&&F.natural==="water"){const k=B.coordinates[0];if(k&&k.length>=4){const q=k.slice(0,-1).map(([Mt,St])=>Ve(Mt,St)),W=sr(q),ct=t.getSurfaceHeight(W.centerX,W.centerZ)+.22,it=mh(q,ct);it&&(d.push(it),M++)}}else if(B.type==="Polygon"&&F.leisure==="park"){const k=B.coordinates[0];if(k&&k.length>=4){const q=k.slice(0,-1).map(([it,Mt])=>Ve(it,Mt)),W=sr(q),ct=r1(q,W,.15,t);ct&&(u.push(ct),g.push(q))}}}}for(const[D,F]of r.entries()){const B=Ss(F,!1);if(!B)continue;const k=new G({map:Sx(D),vertexColors:!0,roughness:.85,metalness:.04,side:Se}),q=new S(B,k);q.castShadow=!0,q.receiveShadow=!0,i.add(q)}const T=new te;for(const[D,F]of a.entries()){const B=Ss(F,!1);if(!B)continue;const k=new G({map:Di(D),vertexColors:!0,roughness:.78,metalness:.05,side:Se}),q=new S(B,k);q.castShadow=!0,q.receiveShadow=!0,T.add(q)}i.add(T);const b=new te;if(b.visible=!1,c.length>0){const D=Ss(c,!1);if(D){const F=new G({color:16777215,roughness:.82,metalness:.04,side:Se}),B=new S(D,F);B.position.y=.03,B.castShadow=!0,B.receiveShadow=!0,b.add(B),i.add(b),e1().then(k=>{k&&(F.map=k,F.needsUpdate=!0,b.visible=!0)})}}const C=[];for(const[D,F]of l.entries()){const B=Ss(F,!1);if(!B)continue;const k=D==="asphalt_marked",q=D==="asphalt_plain",W=k?-4:q?-3:-2,ct=new G({map:bx(D),roughness:.9,metalness:.03,side:Se,polygonOffset:!0,polygonOffsetFactor:W,polygonOffsetUnits:W}),it=new S(B,ct);it.receiveShadow=!0,it.renderOrder=k?4:q?3:2,i.add(it),C.push(it)}if(d.length>0){const D=Ss(d,!1);if(D){const F=new G({color:165063,roughness:.2,metalness:.35,side:Se,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),B=new S(D,F);B.receiveShadow=!0,B.renderOrder=3,i.add(B)}}if(u.length>0){const D=Ss(u,!1);if(D){const F=new G({color:1409085,roughness:.95,side:Se,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),B=new S(D,F);B.receiveShadow=!0,B.renderOrder=1,i.add(B)}}i.add(x),i.add(m);const{busRoute:R,findRoadPath:y}=x1(n);return{sourceName:s,buildingCount:f,roadCount:v,waterCount:M,landmarkCount:_,roadPaths:h,busRoute:R,findRoadPath:y,roadMeshes:C,roofMeshes:T.children,waterPaths:p,parkPolys:g,landmarkGroup:x,toggleOrtofotoRoofs:()=>b.children.length===0?!1:(b.visible=!b.visible,b.visible)}}function fh(i,t){if(!i||typeof i!="string")return new he(t);const e=i.trim().toLowerCase(),n=i1[e]||e;try{return new he(n)}catch{return new he(t)}}function pa(i,t){const e=i.attributes.position.count,n=new Float32Array(e*3);for(let s=0;s<e;s++)n[s*3]=t.r,n[s*3+1]=t.g,n[s*3+2]=t.b;i.setAttribute("color",new rn(n,3))}function o1(i){const t=i.attributes.position,e=new Float32Array(t.count*2);for(let n=0;n<t.count;n++){const{u:s,v:o}=wd(t.getX(n),t.getZ(n));e[n*2]=s,e[n*2+1]=o}i.setAttribute("uv",new rn(e,2))}function r1(i,t,e,n){if(i.length<3)return null;const s=new zn;i.forEach((u,g)=>{g===0?s.moveTo(u.x,-u.z):s.lineTo(u.x,-u.z)}),s.closePath();const o=new ns(s);o.rotateX(-Math.PI/2);const a=o.toNonIndexed().attributes.position;let c=[];for(let u=0;u<a.count;u+=3)c.push([{x:a.getX(u),z:a.getZ(u)},{x:a.getX(u+1),z:a.getZ(u+1)},{x:a.getX(u+2),z:a.getZ(u+2)}]);const l=3.5*3.5;for(let u=0;u<10;u++){const g=[];let x=!1;for(const[m,f,v]of c){const M=(f.x-m.x)**2+(f.z-m.z)**2,_=(v.x-f.x)**2+(v.z-f.z)**2,T=(m.x-v.x)**2+(m.z-v.z)**2;if(Math.max(M,_,T)<=l){g.push([m,f,v]);continue}if(x=!0,M>=_&&M>=T){const C={x:(m.x+f.x)*.5,z:(m.z+f.z)*.5};g.push([m,C,v],[C,f,v])}else if(_>=M&&_>=T){const C={x:(f.x+v.x)*.5,z:(f.z+v.z)*.5};g.push([m,f,C],[m,C,v])}else{const C={x:(v.x+m.x)*.5,z:(v.z+m.z)*.5};g.push([m,f,C],[C,f,v])}}if(c=g,!x)break}const h=new Float32Array(c.length*9),d=new Float32Array(c.length*6);for(let u=0;u<c.length;u++){const[g,x,m]=c[u],f=n.getSurfaceHeight(g.x,g.z)+e,v=n.getSurfaceHeight(x.x,x.z)+e,M=n.getSurfaceHeight(m.x,m.z)+e,_=u*9;h[_]=g.x,h[_+1]=f,h[_+2]=g.z,h[_+3]=x.x,h[_+4]=v,h[_+5]=x.z,h[_+6]=m.x,h[_+7]=M,h[_+8]=m.z}const p=new Ce;return p.setAttribute("position",new rn(h,3)),p.setAttribute("uv",new rn(d,2)),p.computeVertexNormals(),p}function a1(i,t,e,n){const s=[];for(let o=0;o<i.length;o++){const r=i[o],a=i[(o+1)%i.length],c=r.x*t+r.z*e,l=a.x*t+a.z*e,h=c>=n,d=l>=n;if(h&&d)s.push(a);else if(h&&!d){const p=(n-c)/(l-c||1e-9);s.push({x:r.x+p*(a.x-r.x),z:r.z+p*(a.z-r.z)})}else if(!h&&d){const p=(n-c)/(l-c||1e-9);s.push({x:r.x+p*(a.x-r.x),z:r.z+p*(a.z-r.z)}),s.push(a)}}return s}function c1(i,t){const e=[];for(let n=0;n<i.length;n++){const s=i[n],o=i[(n+1)%i.length],r=s.z>=t,a=o.z>=t;if(r&&a)e.push(o);else if(r&&!a){const c=(t-s.z)/(o.z-s.z);e.push({x:s.x+c*(o.x-s.x),z:t})}else if(!r&&a){const c=(t-s.z)/(o.z-s.z);e.push({x:s.x+c*(o.x-s.x),z:t}),e.push(o)}}return e}function l1(i){let t=0;for(let e=0;e<i.length;e++){const n=i[e],s=i[(e+1)%i.length];t+=n.x*s.z-s.x*n.z}return Math.abs(t)*.5}function h1(i,t,e){if(i.height){const n=parseFloat(String(i.height).replace(",","."));if(!Number.isNaN(n)&&n>1)return n}if(i["building:levels"]){const n=parseFloat(i["building:levels"]);if(!Number.isNaN(n)&&n>0)return n*3.2}switch(t){case"apartments":return 12.8;case"industrial":return e>900?8.2:6.8;case"garage":return 2.8;case"historic":return 8.8;case"commercial":return 7.2;default:return e>160?6.6:5.4}}function d1(i,t,e){switch(i.building){case"apartments":return"apartments";case"industrial":case"warehouse":return"industrial";case"garage":case"garages":case"shed":return"garage";case"commercial":case"retail":return"commercial";case"school":case"public":case"civic":return"historic"}return t<55?"garage":t>450&&e>340?"industrial":e<320&&t>=80?"historic":"house"}function u1(i,t=.5){const e=n=>n[Math.floor(t*n.length)%n.length];switch(i){case"historic":return e([16177292,15984072,14870768,16108455,16377759]);case"apartments":return e([14410732,15067115,16639626,13761253]);case"industrial":return e([9741240,7893356,11051678]);case"garage":return e([14078929,13358561,15197668]);case"commercial":return e([16708551,16639626,14742270]);default:return e([16116694,16710119,16638664,14871785,15394025,15979957])}}function f1(i,t){const e=(i["roof:shape"]||"").toLowerCase();if(e==="flat")return"flat";if(e==="gabled"||e==="half-hipped")return"gabled";if(e==="hipped"||e==="pyramidal")return"hipped";switch(t){case"industrial":case"garage":return"flat";case"historic":case"commercial":case"apartments":return"hipped";default:return"gabled"}}function ma(i,t,e,n=e){if(i.length<3)return null;const s=[],o=[],r=[],a=Math.max(3.2,Math.round(n/3.2)*3.2),c=a-e;let l=0;for(let d=0;d<i.length;d++){const p=i[d],u=i[(d+1)%i.length],g=Math.hypot(u.x-p.x,u.z-p.z);if(g<.05)continue;const x=s.length/3;s.push(p.x,t,p.z,u.x,t,u.z,u.x,t+e,u.z,p.x,t+e,p.z),o.push(0,c,g,c,g,a,0,a),r.push(x,x+1,x+2),r.push(x,x+2,x+3),l+=4}if(l===0)return null;const h=new Ce;return h.setAttribute("position",new ae(s,3)),h.setAttribute("uv",new ae(o,2)),h.setIndex(r),h.computeVertexNormals(),h}function p1(i,t,e,n){if(i.length<3)return null;const s=e+n,o=t.centerX,r=t.centerZ,a=Math.cos(t.angle),c=-Math.sin(t.angle),l=Math.max(.2,t.length*.5-.25),h={x:o-a*l,z:r-c*l},d={x:o+a*l,z:r+c*l},p=m=>{const f=(m.x-h.x)**2+(m.z-h.z)**2,v=(m.x-d.x)**2+(m.z-d.z)**2;return f<=v?h:d},u=[],g=[];for(let m=0;m<i.length;m++){const f=i[m],v=i[(m+1)%i.length],M=p(f),_=p(v),T=Math.hypot(v.x-f.x,v.z-f.z);M===_?(u.push(f.x,e,f.z,v.x,e,v.z,M.x,s,M.z),g.push(0,0,T,0,T*.5,n*1.4)):(u.push(f.x,e,f.z,v.x,e,v.z,_.x,s,_.z,f.x,e,f.z,_.x,s,_.z,M.x,s,M.z),g.push(0,0,T,0,T,n*1.4,0,0,T,n*1.4,0,n*1.4))}const x=new Ce;return x.setAttribute("position",new ae(u,3)),x.setAttribute("uv",new ae(g,2)),x.computeVertexNormals(),x}function m1(i,t,e,n){if(i.length<3)return null;const s=e+n,o=t.centerX,r=t.centerZ,a=Math.cos(t.angle),c=-Math.sin(t.angle),l=t.length/Math.max(1,t.thickness),h=[],d=[];if(l>1.35){const u=Math.max(.4,(t.length-t.thickness*.72)*.5),g={x:o-a*u,z:r-c*u},x={x:o+a*u,z:r+c*u},m=f=>{const v=(f.x-g.x)**2+(f.z-g.z)**2,M=(f.x-x.x)**2+(f.z-x.z)**2;return v<=M?g:x};for(let f=0;f<i.length;f++){const v=i[f],M=i[(f+1)%i.length],_=m(v),T=m(M),b=Math.hypot(M.x-v.x,M.z-v.z);_===T?(h.push(v.x,e,v.z,M.x,e,M.z,_.x,s,_.z),d.push(0,0,b,0,b*.5,n*1.4)):(h.push(v.x,e,v.z,M.x,e,M.z,T.x,s,T.z,v.x,e,v.z,T.x,s,T.z,_.x,s,_.z),d.push(0,0,b,0,b,n*1.4,0,0,b,n*1.4,0,n*1.4))}}else for(let u=0;u<i.length;u++){const g=i[u],x=i[(u+1)%i.length],m=Math.hypot(x.x-g.x,x.z-g.z);h.push(g.x,e,g.z,x.x,e,x.z,o,s,r),d.push(0,0,m,0,m*.5,n*1.4)}const p=new Ce;return p.setAttribute("position",new ae(h,3)),p.setAttribute("uv",new ae(d,2)),p.computeVertexNormals(),p}function g1(i,t=8){if(i.length<2)return i;const e=[i[0]];for(let n=1;n<i.length;n++){const s=i[n-1],o=i[n],r=o.x-s.x,a=o.z-s.z,c=Math.hypot(r,a);if(c>t){const l=Math.ceil(c/t);for(let h=1;h<l;h++){const d=h/l;e.push({x:s.x+r*d,z:s.z+a*d})}}e.push(o)}return e}function ph(i,t,e,n){if(i.length<2)return null;const s=g1(i,3),o=t/2,r=[],a=[],c=[],l=(x,m)=>{const f=m.x-x.x,v=m.z-x.z,M=Math.hypot(f,v)||1;return{tx:f/M,tz:v/M,nx:-v/M,nz:f/M}};let h=0;for(let x=0;x<s.length;x++){const m=s[x];x>0&&(h+=Math.hypot(m.x-s[x-1].x,m.z-s[x-1].z));let f,v,M=1;if(x===0){const z=l(m,s[1]);f=z.nx,v=z.nz}else if(x===s.length-1){const z=l(s[x-1],m);f=z.nx,v=z.nz}else{const z=l(s[x-1],m),D=l(m,s[x+1]);let F=z.nx+D.nx,B=z.nz+D.nz;const k=Math.hypot(F,B);if(k<1e-4)f=z.nx,v=z.nz;else{F/=k,B/=k;const q=Math.max(.55,F*z.nx+B*z.nz);f=F,v=B,M=1/q}}const _=o*M,T=m.x+f*_,b=m.z+v*_,C=m.x-f*_,R=m.z-v*_,y=n.getSurfaceHeight(m.x,m.z),w=Math.max(n.getSurfaceHeight(T,b),y)+e,E=Math.max(n.getSurfaceHeight(C,R),y)+e;if(r.push(T,w,b,C,E,R),a.push(0,h,1,h),x<s.length-1){const z=x*2;c.push(z,z+1,z+2),c.push(z+1,z+3,z+2)}}const d=(x,m,f)=>{const v=r.length/3,M=n.getSurfaceHeight(x.x,x.z)+e;r.push(x.x,M,x.z),a.push(.5,0);const _=Math.atan2(f,m),T=8;for(let b=0;b<=T;b++){const C=_-Math.PI/2+b/T*Math.PI,R=x.x+Math.cos(C)*o,y=x.z+Math.sin(C)*o,w=Math.max(n.getSurfaceHeight(R,y),n.getSurfaceHeight(x.x,x.z))+e;r.push(R,w,y),a.push(b/T,0),b>0&&c.push(v,v+b,v+b+1)}},p=l(s[0],s[1]);d(s[0],-p.tx,-p.tz);const u=l(s[s.length-2],s[s.length-1]);d(s[s.length-1],u.tx,u.tz);const g=new Ce;return g.setAttribute("position",new ae(r,3)),g.setAttribute("uv",new ae(a,2)),g.setIndex(c),g.computeVertexNormals(),g}function mh(i,t){if(i.length<3)return null;const e=new zn;i.forEach((s,o)=>{o===0?e.moveTo(s.x,-s.z):e.lineTo(s.x,-s.z)}),e.closePath();const n=new ns(e);return n.rotateX(-Math.PI/2),n.translate(0,t,0),n}function x1(i){var d,p;const t=new Set(["primary","secondary","tertiary","residential","unclassified","service"]),e=[],n=[],s=new Map,o=2.5,r=u=>{const g=Math.round(u.x/o),x=Math.round(u.z/o);for(let M=-1;M<=1;M++)for(let _=-1;_<=1;_++){const T=s.get(`${g+M},${x+_}`);if(T){for(const b of T)if(Math.hypot(e[b].x-u.x,e[b].z-u.z)<2)return b}}const m=e.length;e.push({x:u.x,z:u.z}),n.push([]);const f=`${g},${x}`;let v=s.get(f);return v||(v=[],s.set(f,v)),v.push(m),m};for(const u of i.features)if(((d=u.geometry)==null?void 0:d.type)==="LineString"&&t.has((p=u.properties)==null?void 0:p.highway)){const g=u.geometry.coordinates.map(([x,m])=>Ve(x,m));for(let x=0;x<g.length-1;x++){const m=r(g[x]),f=r(g[x+1]);if(m===f)continue;const v=Math.hypot(e[m].x-e[f].x,e[m].z-e[f].z);n[m].push({to:f,d:v}),n[f].push({to:m,d:v})}}const a=(u,g)=>{let x=0,m=1/0;for(let f=0;f<e.length;f++){const v=Math.hypot(e[f].x-u,e[f].z-g);v<m&&(m=v,x=f)}return x},c=(u,g)=>{const x=new Float64Array(e.length);x.fill(1/0);const m=new Int32Array(e.length);m.fill(-1),x[u]=0;const f=[{u,d:0}];for(;f.length>0;){const M=f[0],_=f.pop();if(f.length>0){f[0]=_;let b=0;const C=f.length;for(;;){let R=b;const y=b*2+1,w=b*2+2;if(y<C&&f[y].d<f[R].d&&(R=y),w<C&&f[w].d<f[R].d&&(R=w),R===b)break;const E=f[b];f[b]=f[R],f[R]=E,b=R}}const T=M.u;if(!(M.d>x[T])){if(T===g)break;for(const b of n[T]){const C=x[T]+b.d;if(C<x[b.to]){x[b.to]=C,m[b.to]=T,f.push({u:b.to,d:C});let R=f.length-1;for(;R>0;){const y=R-1>>1;if(f[y].d<=f[R].d)break;const w=f[y];f[y]=f[R],f[R]=w,R=y}}}}}if(x[g]===1/0)return[];const v=[];for(let M=g;M!==-1;M=m[M])v.push(M);return v.reverse()},l=(u,g,x,m)=>{if(e.length<2)return[];const f=a(u,g),v=a(x,m);return c(f,v).map(_=>({...e[_]}))};let h=[];if(e.length>=2){const u=a(-1917,2126),g=a(-71.1,-227.1),x=a(-1231,-1881),m=c(u,g),f=c(g,x);h=[...m,...f.slice(1)].map(v=>({...e[v]}))}return{busRoute:h,findRoadPath:l}}function _1(i,t,e=null){const n=new te,s=[{x:105,z:37.5},{x:136,z:35.5},{x:147,z:37.5},{x:175,z:51.5},{x:179,z:65},{x:175,z:82},{x:162,z:80},{x:158,z:62},{x:138,z:53},{x:130,z:52},{x:107,z:52.5}],o=s.map(O=>O.x),r=s.map(O=>O.z);t.setMoatZones([{minX:Math.min(...o)-1,maxX:Math.max(...o)+1,minZ:Math.min(...r)-1,maxZ:Math.max(...r)+1,pts:s,rampWidth:2.6,depth:3.6}]);const a=new G({color:1793568,roughness:.9}),c=new G({color:3046706,roughness:.85}),l=new G({color:14668723,roughness:.95,side:Se,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),h=new G({color:13358561,roughness:.75}),d=new G({color:959977,roughness:.15,metalness:.3}),p=new G({color:6045747,roughness:.9}),u=new G({color:2255658,roughness:.88}),g=[],x=[],m=(O,N,V,tt,lt=0,dt=.9)=>{const Xt=t.getSurfaceHeight(O,N);g.push({x:O,y:Xt,z:N,w:V,h:dt,d:tt,rotY:lt})},f=[],v=(O,N,V,tt,lt=0)=>{const dt=Math.cos(-lt),Xt=Math.sin(-lt),zt=-Xt,Lt=dt,A=V*.5,H=tt*.5,K=Math.max(1,Math.ceil(V/8)),J=[],X=[];for(let Et=0;Et<=K;Et++){const At=-A+V*Et/K,Ot=O+dt*At,Yt=N+Xt*At,Ut=Ot+zt*H,jt=Yt+Lt*H,se=Ot-zt*H,ie=Yt-Lt*H,ue=t.getSurfaceHeight(Ot,Yt),ne=Math.max(t.getSurfaceHeight(Ut,jt),ue)+.19,qt=Math.max(t.getSurfaceHeight(se,ie),ue)+.19;if(J.push(Ut,ne,jt,se,qt,ie),Et<K){const ke=Et*2;X.push(ke,ke+1,ke+2),X.push(ke+1,ke+3,ke+2)}}const gt=new Ce;gt.setAttribute("position",new ae(J,3)),gt.setIndex(X),gt.computeVertexNormals();const Rt=new S(gt,l);Rt.receiveShadow=!0,Rt.renderOrder=4,n.add(Rt),f.push(Rt)},M=new G({color:1409085,roughness:.95,side:Se,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),_=new an(90,56,24,16);_.rotateX(-Math.PI/2);const T=_.attributes.position,b={x:125.87,z:85.97},C=-.2888,R=Math.cos(C),y=Math.sin(C);for(let O=0;O<T.count;O++){const N=T.getX(O),V=T.getZ(O)+24,tt=b.x+N*R+V*y,lt=b.z-N*y+V*R;T.setXYZ(O,tt,t.getSurfaceHeight(tt,lt)+.11,lt)}_.computeVertexNormals();const w=new S(_,M);w.receiveShadow=!0,w.renderOrder=1,n.add(w);const E=(O,N={},V=1.5,tt=1.6,lt=4.6)=>{const dt=O.reduce((A,H)=>A+H.x,0)/O.length,Xt=O.reduce((A,H)=>A+H.z,0)/O.length,zt=A=>{const H=dt-A.x,K=Xt-A.z,J=Math.hypot(H,K)||1;return{x:A.x+H/J*V,z:A.z+K/J*V}},Lt=O.map(zt);for(let A=0;A<Lt.length;A++){const H=Lt[A],K=Lt[(A+1)%Lt.length],J=K.x-H.x,X=K.z-H.z,gt=Math.hypot(J,X),Rt=-Math.atan2(X,J),Et=N[A];if(Et){const At=J/(gt||1),Ot=X/(gt||1),Yt=1.75,Ut=Math.max(Yt+.5,Math.min(gt-Yt-.5,(Et.x-H.x)*At+(Et.z-H.z)*Ot)),jt=Ut-Yt,se=H.x+At*(jt*.5),ie=H.z+Ot*(jt*.5);m(se,ie,jt+tt*.25,tt,Rt,lt);const ue=gt-(Ut+Yt),ne=K.x-At*(ue*.5),qt=K.z-Ot*(ue*.5);m(ne,qt,ue+tt*.25,tt,Rt,lt)}else{const At=(H.x+K.x)*.5,Ot=(H.z+K.z)*.5;m(At,Ot,gt+tt*.6,tt,Rt,lt)}}};E([{x:36.92,z:119.4},{x:73.69,z:129.62},{x:64.09,z:163.91},{x:27.36,z:153.54}],{1:{x:68.46,z:148.43},3:{x:31.69,z:138.21}}),E([{x:153.56,z:152.95},{x:180.4,z:160.6},{x:171.34,z:195.14},{x:144.74,z:187.66}],{1:{x:175.4,z:179.64},3:{x:148.75,z:171.91}});const z=Ve(15.8919804,49.0930655),D=t.getSurfaceHeight(z.x,z.z),F=new S(new Ht(5.3,5.6,.75,28),h);F.position.set(z.x,D+.375,z.z),F.castShadow=!0,F.receiveShadow=!0,n.add(F);const B=new S(new Ht(4.7,4.7,.78,28),d);B.position.set(z.x,D+.39,z.z),n.add(B);const k=new S(new Ht(.45,.6,1.8,12),h);if(k.position.set(z.x,D+.9,z.z),k.castShadow=!0,n.add(k),e){const O=[];for(let N=0;N<12;N++){const V=N/12*Math.PI*2;O.push({x:z.x+Math.cos(V)*5.6,z:z.z+Math.sin(V)*5.6})}e.addBuilding({minX:z.x-5.6,maxX:z.x+5.6,minZ:z.z-5.6,maxZ:z.z+5.6,roofY:D+2.4,points:O})}const q=.27,W=Math.cos(q),ct=Math.sin(q),it=(O,N,V,tt)=>({x:O+V*W-tt*ct,z:N+V*ct+tt*W}),Mt=8.45,St=(O,N,V,tt,lt,dt,Xt=.4)=>{const zt=Math.hypot(lt-V,dt-tt),Lt=Math.max(1,Math.ceil(zt/1.2));for(let A=0;A<Lt;A++){const H=(A+.5)/Lt,K=V+(lt-V)*H,J=tt+(dt-tt)*H,X=it(O,N,K,J);if(Math.hypot(X.x-z.x,X.z-z.z)<Mt)continue;const gt=Math.atan2(dt-tt,lt-V);m(X.x,X.z,zt/Lt+.08,Xt,-q-gt,.54)}},xt=(O,N,V,tt,lt,dt,Xt=.42,zt=!0)=>{const A=Math.abs(lt-tt)*V/dt+.08;for(let H=0;H<dt;H++){const K=tt+(lt-tt)*(H+.5)/dt,J=O+Math.cos(K)*V,X=N+Math.sin(K)*V;zt&&Math.hypot(J-z.x,X-z.z)<Mt||m(J,X,A,Xt,Math.PI/2-K,.54)}},$=.28,et=[{cx:100.5,cz:144.2,w:15,d:17,arcStart:q+Math.PI+$,arcEnd:q+Math.PI*1.5-$},{cx:122.2,cz:150.4,w:15,d:17,arcStart:q+Math.PI*1.5+$,arcEnd:q+Math.PI*2-$},{cx:115.6,cz:173.8,w:15,d:17,arcStart:q+$,arcEnd:q+Math.PI*.5-$},{cx:93.8,cz:167.4,w:15,d:17,arcStart:q+Math.PI*.5+$,arcEnd:q+Math.PI-$}];for(const O of et)xt(z.x,z.z,8.6,O.arcStart,O.arcEnd,10,.44,!1);for(const O of et){const N=O.w*.5,V=O.d*.5;St(O.cx,O.cz,-N,-V,N,-V,.44),St(O.cx,O.cz,-N,V,N,V,.44),St(O.cx,O.cz,-N,-V,-N,V,.44),St(O.cx,O.cz,N,-V,N,V,.44);const tt=N*.68,lt=V*.68;St(O.cx,O.cz,-tt,-lt,-1.3,-lt,.36),St(O.cx,O.cz,1.3,-lt,tt,-lt,.36),St(O.cx,O.cz,-tt,lt,-1.3,lt,.36),St(O.cx,O.cz,1.3,lt,tt,lt,.36),St(O.cx,O.cz,-tt,-lt,-tt,-1.4,.36),St(O.cx,O.cz,-tt,1.4,-tt,lt,.36),St(O.cx,O.cz,tt,-lt,tt,-1.4,.36),St(O.cx,O.cz,tt,1.4,tt,lt,.36);const dt=it(O.cx,O.cz,0,0);xt(dt.x,dt.z,2.2,0,Math.PI*2,14,.36,!0),xt(dt.x,dt.z,.85,0,Math.PI*2,8,.34,!0);for(const[Xt,zt]of[[-N*.42,-V*.42],[N*.42,-V*.42],[-N*.42,V*.42],[N*.42,V*.42]]){const Lt=it(O.cx,O.cz,Xt,zt);xt(Lt.x,Lt.z,1.55,0,Math.PI*1.55,8,.34,!0)}St(O.cx,O.cz,-N*.88,0,-2.3,0,.36),St(O.cx,O.cz,2.3,0,N*.88,0,.36),St(O.cx,O.cz,0,-V*.88,0,-2.3,.36),St(O.cx,O.cz,0,2.3,0,V*.88,.36)}const ot=new Ne(.68,10,8),rt=[[85.2,132.5],[83.6,138.8],[82,145.2],[80.4,151.5],[79.2,157.5],[77.6,163.8],[76,170.2],[88.8,133.5],[87.2,139.8],[85.6,146.2],[82.8,158.5],[81.2,164.8],[79.6,171.2],[136.5,146.5],[134.9,152.8],[133.3,159.2],[131.8,169.5],[130.2,175.8],[128.6,182.2],[140.2,147.5],[138.6,153.8],[137,160.2],[135.4,170.5],[133.8,176.8],[132.2,183.2]],_t=new ys(ot,c,rt.length);_t.castShadow=!0,_t.receiveShadow=!0;const wt=new $e;rt.forEach(([O,N],V)=>{const tt=t.getSurfaceHeight(O,N);wt.position.set(O,tt+.36,N),wt.scale.set(1,.62,1),wt.updateMatrix(),_t.setMatrixAt(V,wt.matrix)}),_t.instanceMatrix.needsUpdate=!0,n.add(_t);const mt=Ve(15.8890079,49.0917934);t.getSurfaceHeight(mt.x,mt.z);const Ft=new vo(6.4,13.5,48,2);Ft.rotateX(-Math.PI/2);const Z=Ft.attributes.position;for(let O=0;O<Z.count;O++){const N=mt.x+Z.getX(O),V=mt.z+Z.getZ(O);Z.setY(O,t.getSurfaceHeight(N,V)+.2)}Ft.computeVertexNormals();const nt=new S(Ft,l);nt.position.set(mt.x,0,mt.z),nt.receiveShadow=!0,nt.renderOrder=4,n.add(nt),f.push(nt);const I=6.5,Tt=24,ft=2*Math.PI*I/Tt+.25;for(let O=0;O<Tt;O++){const N=O/Tt*Math.PI*2,V=mt.x+Math.cos(N)*I,tt=mt.z+Math.sin(N)*I;m(V,tt,ft,1.2,Math.PI/2-N,1.35)}const It=[{angle:-2.731,len:167},{angle:-2.133,len:123},{angle:-1.39,len:142},{angle:-.49,len:135},{angle:2.684,len:109}];for(const O of It){const N=Math.cos(O.angle),V=Math.sin(O.angle),tt=13,lt=(tt+O.len)/2,dt=O.len-tt,Xt=mt.x+N*lt,zt=mt.z+V*lt;v(Xt,zt,dt,3.4,-O.angle);const Lt=-V,A=N;for(const H of[-1,1])for(let K=tt+8;K<O.len-13;K+=11){const J=mt.x+N*K+Lt*H*4.5,X=mt.z+V*K+A*H*4.5;x.push({x:J,y:t.getSurfaceHeight(J,X),z:X,scale:.85+Math.abs(Math.sin(K+O.angle))*.45})}}const bt=[[-4.3,186.9],[-6.2,208.1],[-5.3,217.4],[6.2,240.2],[12.6,253.7],[18.3,280.2],[21.7,301.9],[22.9,323.7],[20,335.3],[16.9,343],[7.2,358.9],[-.5,370],[-11.4,379.8],[-31.5,396.1],[-47.1,407.8],[-63.9,418.3],[-79.4,427.9],[-92.2,434.2],[-113.4,443.7],[-122.1,445.3],[-135.4,442.4],[-160.1,436.5],[-163.9,432],[-181,400.8],[-206.4,349.3],[-261.7,234.7],[-174.5,197.1],[-130.4,178.1],[-83.3,161.7],[-4.3,186.9]];for(let O=0;O<bt.length-1;O++){const[N,V]=bt[O],[tt,lt]=bt[O+1],dt=tt-N,Xt=lt-V,zt=Math.hypot(dt,Xt),Lt=Math.max(1,Math.floor(zt/14));for(let A=0;A<Lt;A++){const H=(A+.5)/Lt,K=N+dt*H,J=V+Xt*H,X=mt.x-K,gt=mt.z-J,Rt=Math.hypot(X,gt)||1,Et=K+X/Rt*3.6,At=J+gt/Rt*3.6;x.push({x:Et,y:t.getSurfaceHeight(Et,At),z:At,scale:.9+Math.abs(Math.sin(Et*.1+At*.1))*.35})}}if(g.length>0){const O=new U(1,1,1),N=new ys(O,a,g.length);N.castShadow=!0,N.receiveShadow=!0;const V=new $e;if(g.forEach((tt,lt)=>{V.position.set(tt.x,tt.y+tt.h/2,tt.z),V.rotation.set(0,tt.rotY,0),V.scale.set(tt.w,tt.h,tt.d),V.updateMatrix(),N.setMatrixAt(lt,V.matrix)}),N.instanceMatrix.needsUpdate=!0,n.add(N),e)for(const tt of g){const lt=tt.w*.5,dt=tt.d*.5,Xt=Math.cos(tt.rotY),zt=Math.sin(tt.rotY),Lt=[[-lt,-dt],[lt,-dt],[lt,dt],[-lt,dt]].map(([K,J])=>({x:tt.x+K*Xt+J*zt,z:tt.z-K*zt+J*Xt})),A=Lt.map(K=>K.x),H=Lt.map(K=>K.z);e.addBuilding({minX:Math.min(...A),maxX:Math.max(...A),minZ:Math.min(...H),maxZ:Math.max(...H),roofY:tt.y+tt.h*.5,points:Lt})}}if(x.length>0){const O=new Ht(.22,.32,3,7),N=new qn(2.3,1),V=new ys(O,p,x.length),tt=new ys(N,u,x.length);V.castShadow=!0,tt.castShadow=!0,tt.receiveShadow=!0;const lt=new $e;if(x.forEach((dt,Xt)=>{lt.position.set(dt.x,dt.y+1.5*dt.scale,dt.z),lt.rotation.set(0,Xt*.7,0),lt.scale.setScalar(dt.scale),lt.updateMatrix(),V.setMatrixAt(Xt,lt.matrix),lt.position.set(dt.x,dt.y+4*dt.scale,dt.z),lt.scale.set(dt.scale,dt.scale*1.15,dt.scale),lt.updateMatrix(),tt.setMatrixAt(Xt,lt.matrix)}),V.instanceMatrix.needsUpdate=!0,tt.instanceMatrix.needsUpdate=!0,n.add(V),n.add(tt),e)for(const dt of x){const Xt=.35*dt.scale;e.addBuilding({minX:dt.x-Xt,maxX:dt.x+Xt,minZ:dt.z-Xt,maxZ:dt.z+Xt,roofY:dt.y+5.5*dt.scale})}}const Gt=new G({color:12366755,roughness:.9}),Pt=new G({color:7893356,roughness:.85}),L=4,P=.7,j=[{h:L,pts:[{x:-271.3,z:233.4},{x:-166.3,z:442},{x:-151.2,z:472.1},{x:-135.7,z:479.2},{x:-1.6,z:389.8},{x:33.3,z:365.4},{x:39,z:365.7},{x:44.6,z:372.9},{x:133.86,z:303.74}]},{h:L,pts:[{x:136.51,z:301.62},{x:180.1,z:265.8},{x:184.9,z:240.3},{x:187.2,z:236.2}]},{h:L,pts:[{x:190.9,z:226.6},{x:190.6,z:217},{x:185.3,z:210.3},{x:189.5,z:158.3}]},{h:L,pts:[{x:189.6,z:153},{x:189.7,z:129.7}]},{h:L,pts:[{x:189.7,z:127.1},{x:189.6,z:121.1},{x:187.9,z:98.7},{x:185.1,z:81.1},{x:181.3,z:64.1},{x:179,z:54.9},{x:176.5,z:50.3},{x:174.9,z:49.1},{x:147.8,z:36},{x:145.2,z:33.2}]},{h:2,pts:[{x:138.5,z:31.2},{x:131.5,z:31.8},{x:125.6,z:32},{x:103.8,z:34.7},{x:94.6,z:25},{x:91,z:27.5},{x:87.8,z:29.5},{x:55.5,z:48},{x:49.5,z:51.5},{x:64.5,z:62.5}]},{h:4.5,pts:[{x:74.5,z:107.5,h:4.5},{x:27.5,z:107.5,h:4.5},{x:18.5,z:107.8,h:4.5},{x:.5,z:104.2,h:4},{x:-5.5,z:102.6,h:3.6},{x:-22.2,z:97.6,h:3.4},{x:-30.5,z:95.6,h:3.2},{x:-37.2,z:92.8,h:3.2},{x:-45.2,z:90,h:3},{x:-55,z:80.5,h:3},{x:-65.5,z:73.8,h:3},{x:-83.5,z:56.5,h:2.8},{x:-91.5,z:68,h:2},{x:-101,z:82,h:1.2},{x:-110.5,z:96,h:.35}]}],st=[];if(j.forEach(({h:O,pts:N})=>{for(let V=0;V<N.length-1;V++){const tt=N[V],lt=N[V+1],dt=tt.h??O,Xt=lt.h??O,zt=lt.x-tt.x,Lt=lt.z-tt.z,A=Math.hypot(zt,Lt),H=Math.abs(dt-Xt)>.05?4:12,K=Math.max(1,Math.ceil(A/H)),J=-Math.atan2(Lt,zt);for(let X=0;X<K;X++){const gt=X/K,Rt=(X+1)/K,Et=(gt+Rt)*.5,At=tt.x+zt*gt,Ot=tt.z+Lt*gt,Yt=tt.x+zt*Rt,Ut=tt.z+Lt*Rt,jt=(At+Yt)*.5,se=(Ot+Ut)*.5,ie=Math.hypot(Yt-At,Ut-Ot)+.15,ue=t.getSurfaceHeight(jt,se),ne=t.getMoatCarve?t.getMoatCarve(jt,se):0,qt=ue,pe=dt+(Xt-dt)*Et+ne;if(st.push({x:jt,y:qt,z:se,len:ie,rotY:J,h:pe}),e){const Re=P*.5,_e=-Math.sin(-J)*Re,we=Math.cos(-J)*Re,xe=[{x:At+_e,z:Ot+we},{x:Yt+_e,z:Ut+we},{x:Yt-_e,z:Ut-we},{x:At-_e,z:Ot-we}];e.addBuilding({minX:Math.min(At,Yt)-Re,maxX:Math.max(At,Yt)+Re,minZ:Math.min(Ot,Ut)-Re,maxZ:Math.max(Ot,Ut)+Re,roofY:qt+pe,points:xe})}}}}),st.length>0){const O=new U(1,1,1),N=new ys(O,Gt,st.length),V=new ys(O,Pt,st.length);N.castShadow=!0,N.receiveShadow=!0,V.castShadow=!0,V.receiveShadow=!0;const tt=new $e,lt=8;st.forEach((dt,Xt)=>{const zt=dt.h,Lt=zt+lt;tt.position.set(dt.x,dt.y+(zt-lt)*.5-.1,dt.z),tt.rotation.set(0,dt.rotY,0),tt.scale.set(dt.len,Lt,P),tt.updateMatrix(),N.setMatrixAt(Xt,tt.matrix),tt.position.set(dt.x,dt.y+zt-.04,dt.z),tt.scale.set(dt.len+.04,.18,P+.16),tt.updateMatrix(),V.setMatrixAt(Xt,tt.matrix)}),N.instanceMatrix.needsUpdate=!0,V.instanceMatrix.needsUpdate=!0,n.add(N),n.add(V)}const ht=[[{x:103.5,z:35.5},{x:94.5,z:26.5},{x:56.5,z:48.5},{x:65.5,z:61.5},{x:84,z:62},{x:99,z:50}]];for(const O of ht){const N=new zn;O.forEach((dt,Xt)=>{Xt===0?N.moveTo(dt.x,-dt.z):N.lineTo(dt.x,-dt.z)}),N.closePath();const V=new ns(N);V.rotateX(-Math.PI/2);const tt=V.attributes.position;for(let dt=0;dt<tt.count;dt++){const Xt=tt.getX(dt),zt=tt.getZ(dt);tt.setY(dt,t.getSurfaceHeight(Xt,zt)+.12)}V.computeVertexNormals();const lt=new S(V,M);lt.receiveShadow=!0,lt.renderOrder=1,n.add(lt)}const at=[[92,33.5,1.15],[84,38,1.05],[76.5,43.5,1.2],[69,49.5,.95],[88,45,1],[79.5,52,1.1]];for(const[O,N,V]of at){const tt=t.getSurfaceHeight(O,N),lt=new S(new Ht(.2*V,.3*V,2.8*V,7),p);lt.position.set(O,tt+1.4*V,N),lt.castShadow=!0,n.add(lt);const dt=new S(new qn(2.1*V,1),u);if(dt.position.set(O,tt+3.8*V,N),dt.scale.set(1,1.12,1),dt.castShadow=!0,dt.receiveShadow=!0,n.add(dt),e){const Xt=.34*V;e.addBuilding({minX:O-Xt,maxX:O+Xt,minZ:N-Xt,maxZ:N+Xt,roofY:tt+5.5*V})}}const Dt=[[96.5,33,.9],[90,39.5,1.05],[81.5,46.5,.9],[73.5,55,1],[64,52.5,.85],[93.5,48,.85]];for(const[O,N,V]of Dt){const tt=t.getSurfaceHeight(O,N),lt=new S(new qn(.85*V,1),a);lt.position.set(O,tt+.52*V,N),lt.scale.set(1.2,.78,1.2),lt.castShadow=!0,lt.receiveShadow=!0,n.add(lt)}const yt=new G({color:3706428,roughness:.86});[[176.2,60,.9],[178,70.5,1.05],[176,81.5,1.15],[182.2,87.5,.95],[177.5,96,1.2],[184.5,104.5,1],[175,107,1.25],[166,111,1.1],[182,116.5,1.15],[171.5,119.5,.95],[159.5,117.5,1.2],[178.5,128,1.3],[166,129.5,1.05],[154,124.5,1.15],[184.5,134.5,.9],[172,138.5,1.2],[160.5,137,1],[179,143,1.05],[-4,118,1.05],[-11,115.5,.95],[-15.5,124,1.1],[3.5,117.5,1],[7.5,124,.9],[15.5,119.5,1.15],[21,126.5,.95],[-13,136.5,1.05],[-21.5,135,1.15],[1,141,.95],[12.5,145.5,1.1],[22.5,148.5,.9],[182,169.5,.95],[180,177.5,1.05],[178.5,186.5,1],[177,195.5,1.1],[181.5,204.5,.95],[183.5,213.5,1.05],[177.5,218.5,1.1],[48.5,290,1.1],[58,288.5,1.25],[69,291.5,1],[81,294,1.3],[93,295,1.15],[105,295.5,.95],[52.5,303,1.2],[64.5,304.5,1.05],[76.5,306,1.35],[89.5,307,1],[100.5,304,1.15],[57.5,317,1.1],[69.5,319.5,1.25],[81,318,.95],[62,330,1.05],[-142,370,1.25],[-132,352,1.05],[-125,388,1.35],[-116,342,1.15],[-112,368,.95],[-108,405,1.3],[-98,335,1.2],[-94,360,1.4],[-90,390,1.05],[-82,412,1.25],[-76,345,1.1],[-72,375,1.35],[-64,328,1],[-60,395,1.2],[-52,352,1.3],[-44,378,1.05],[-34,335,1.25],[-26,362,1.15],[-18.5,-21.5,1.35],[-11,-23,1.5],[-4.5,-18.5,1.25],[-12.5,-12,1.4],[-5,-6.5,1.3],[-6,12.5,1.55],[2,14,1.3],[-8.5,23,1.45],[1.5,25.5,1.6],[-5.5,34,1.35],[3.5,36.5,1.45],[-12,39.5,1.25],[-17.5,48,1.5],[-7.5,46.5,1.35],[2.5,49,1.25],[-21,58,1.4],[-11.5,59.5,1.6],[-1.5,57.5,1.3],[-23.5,70,1.55],[-13.5,72,1.35],[-4,69.5,1.45],[-18,82,1.3],[-7.5,83,1.5]].forEach(([O,N,V],tt)=>{const lt=t.getSurfaceHeight(O,N),dt=new S(new Ht(.19*V,.29*V,2.7*V,7),p);dt.position.set(O,lt+1.35*V,N),dt.castShadow=!0,n.add(dt);const Xt=tt%2===0?u:yt,zt=new S(new qn(2.05*V,1),Xt);if(zt.position.set(O,lt+3.7*V,N),zt.scale.set(1.05,1.12,.98),zt.rotation.y=tt*1.37%(Math.PI*2),zt.castShadow=!0,zt.receiveShadow=!0,n.add(zt),e){const Lt=.34*V;e.addBuilding({minX:O-Lt,maxX:O+Lt,minZ:N-Lt,maxZ:N+Lt,roofY:lt+5.4*V})}});const oe=new G({color:8145453,roughness:.85}),Ct=new G({color:4860952,roughness:.9}),Vt=new G({color:16317180,roughness:.72}),Qt=new G({color:14870768,roughness:.65}),re=new G({color:1976635,roughness:.5,metalness:.65}),Kt=({start:O,end:N,width:V=3.2,archH:tt=1.4,plankCount:lt=30,postStep:dt=3,deckMat:Xt,railMat:zt})=>{const Lt=N.x-O.x,A=N.z-O.z,H=Math.hypot(Lt,A),K=Math.atan2(A,Lt),J=(t.getSurfaceHeight(O.x,O.z)+t.getSurfaceHeight(N.x,N.z))*.5+.14,X=-Math.sin(K),gt=Math.cos(K),Rt=new te;for(let Et=0;Et<lt;Et++){const At=(Et+.5)/lt,Ot=Math.sin(At*Math.PI)*tt,Yt=Math.atan2(Math.cos(At*Math.PI)*Math.PI*tt,H),Ut=O.x+Lt*At,jt=O.z+A*At,se=J+Ot,ie=new S(new U(H/lt+.03,.12,V),Xt);if(ie.position.set(Ut,se,jt),ie.rotation.y=-K,ie.rotation.z=Yt,ie.castShadow=!0,ie.receiveShadow=!0,Rt.add(ie),Et%dt===0||Et===lt-1)for(const ue of[-1,1]){const ne=new S(new U(.11,1.05,.11),zt);ne.position.set(Ut+X*ue*(V*.46),se+.52,jt+gt*ue*(V*.46)),ne.castShadow=!0,Rt.add(ne)}}for(let Et=0;Et<lt-1;Et++){const At=(Et+.5)/lt,Ot=(Et+1.5)/lt,Yt=J+Math.sin(At*Math.PI)*tt+1.02,Ut=J+Math.sin(Ot*Math.PI)*tt+1.02,jt=Lt*(Ot-At),se=A*(Ot-At),ie=Ut-Yt,ue=Math.hypot(jt,se,ie);for(const ne of[-1,1]){const qt=O.x+Lt*((At+Ot)*.5)+X*ne*(V*.46),ke=O.z+A*((At+Ot)*.5)+gt*ne*(V*.46),pe=(Yt+Ut)*.5,Re=new S(new U(ue+.04,.09,.1),zt);Re.position.set(qt,pe,ke),Re.rotation.y=-K,Re.rotation.z=Math.atan2(ie,Math.hypot(jt,se)),Re.castShadow=!0,Rt.add(Re)}}n.add(Rt),t.addBridgeSurface({ax:O.x,az:O.z,bx:N.x,bz:N.z,halfWidth:V*.5,getHeightAtT:Et=>J+Math.sin(Et*Math.PI)*tt+.06})};Kt({start:{x:119.5,z:292.1},end:{x:133.2,z:301.2},width:3.2,archH:1.35,plankCount:26,postStep:3,deckMat:oe,railMat:Ct}),Kt({start:{x:100.8,z:186.5},end:{x:94.2,z:212},width:3.2,archH:1.65,plankCount:36,postStep:4,deckMat:Vt,railMat:Qt}),Kt({start:{x:-2.7,z:181.6},end:{x:3.7,z:159.7},width:3.2,archH:1.45,plankCount:30,postStep:3,deckMat:oe,railMat:Ct}),Kt({start:{x:10.68,z:237.6},end:{x:24.24,z:231.12},width:3.2,archH:1.25,plankCount:24,postStep:3,deckMat:oe,railMat:Ct});const ge=[{x:133.86,z:303.74,openDir:-1},{x:136.51,z:301.62,openDir:1}],le=-Math.atan2(301.62-303.74,136.51-133.86);for(const O of ge){const N=t.getSurfaceHeight(O.x,O.z),V=new S(new U(.95,4.35,.95),Gt);V.position.set(O.x,N+2.1,O.z),V.rotation.y=le,V.castShadow=!0,V.receiveShadow=!0,n.add(V);const tt=new S(new U(1.12,.22,1.12),Pt);tt.position.set(O.x,N+4.35,O.z),tt.rotation.y=le,tt.castShadow=!0,n.add(tt);const lt=new te;lt.position.set(O.x,N,O.z),lt.rotation.y=le+O.openDir*1.15;const dt=new S(new U(1.45,2.2,.08),re);dt.position.set(-O.openDir*.72,1.25,0),dt.castShadow=!0,lt.add(dt),n.add(lt)}const de=new G({color:988970,roughness:.4,metalness:.75}),Q=[{x:189.5,z:158.3,openDir:1},{x:189.6,z:153,openDir:-1}],Wt=Math.PI/2;for(const O of Q){const N=t.getSurfaceHeight(O.x,O.z),V=new S(new U(1.05,4.45,1.05),Gt);V.position.set(O.x,N+2.15,O.z),V.castShadow=!0,V.receiveShadow=!0,n.add(V);const tt=new S(new U(1.22,.24,1.22),Pt);tt.position.set(O.x,N+4.45,O.z),tt.castShadow=!0,n.add(tt);const lt=new te;lt.position.set(O.x,N,O.z),lt.rotation.y=Wt+O.openDir*1.3;const dt=2.4,Xt=new S(new U(dt,.1,.08),de);Xt.position.set(O.openDir*(dt*.5),3.15,0),lt.add(Xt);const zt=new S(new U(dt,.12,.08),de);zt.position.set(O.openDir*(dt*.5),.35,0),lt.add(zt);for(let Lt=0;Lt<=7;Lt++){const A=O.openDir*(.15+Lt/7*(dt-.25)),H=new S(new Ht(.035,.035,2.95,6),de);H.position.set(A,1.75,0),H.castShadow=!0,lt.add(H)}n.add(lt)}const ut=189.7,vt=128.4,Zt=t.getSurfaceHeight(ut,vt),kt=new te;kt.position.set(ut,Zt,vt),kt.rotation.y=Math.PI/2;const ee=2.6,be=2.6,We=new S(new U(ee,.1,.08),de);We.position.set(0,be,0),We.castShadow=!0,kt.add(We);const Me=new S(new U(ee,.07,.07),de);Me.position.set(0,be*.52,0),Me.castShadow=!0,kt.add(Me);const sn=new S(new U(ee,.1,.08),de);sn.position.set(0,.15,0),sn.castShadow=!0,kt.add(sn);for(const O of[-ee*.5,ee*.5]){const N=new S(new U(.1,be,.1),de);N.position.set(O,be*.5+.05,0),N.castShadow=!0,kt.add(N)}for(let O=1;O<9;O++){const N=-ee*.5+O/9*ee,V=new S(new Ht(.032,.032,be-.12,6),de);V.position.set(N,be*.5+.08,0),V.castShadow=!0,kt.add(V)}n.add(kt),e&&e.addBuilding({minX:ut-.35,maxX:ut+.35,minZ:vt-ee*.5,maxZ:vt+ee*.5,roofY:Zt+be+1});const cn=({start:O,end:N,roadW:V=7.6,roadColor:tt=4148059,archLift:lt=.24})=>{const dt=N.x-O.x,Xt=N.z-O.z,zt=Math.hypot(dt,Xt),Lt=Math.atan2(Xt,dt),A=-Math.sin(Lt),H=Math.cos(Lt),K=t.getSurfaceHeight(O.x,O.z)+.26,J=t.getSurfaceHeight(N.x,N.z)+.26,X=_e=>(1-_e)*K+_e*J+Math.sin(_e*Math.PI)*lt,gt=new G({color:tt,roughness:.9,side:Se,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),Rt=12,Et=V*.5,At=Et+.5,Ot=[],Yt=[],Ut=[],jt=[];for(let _e=0;_e<=Rt;_e++){const we=_e/Rt,xe=O.x+dt*we,ce=O.z+Xt*we,Oe=X(we);if(Ot.push(xe+A*Et,Oe,ce+H*Et),Ot.push(xe-A*Et,Oe,ce-H*Et),Ut.push(xe+A*At,Oe-.04,ce+H*At),Ut.push(xe-A*At,Oe-.04,ce-H*At),Ut.push(xe+A*At,Oe-.52,ce+H*At),Ut.push(xe-A*At,Oe-.52,ce-H*At),_e<Rt){const Xe=_e*2;Yt.push(Xe,Xe+1,Xe+2,Xe+1,Xe+3,Xe+2);const Ie=_e*4,Ae=(_e+1)*4;jt.push(Ie,Ie+1,Ae,Ie+1,Ae+1,Ae),jt.push(Ie,Ae,Ie+2,Ie+2,Ae,Ae+2),jt.push(Ie+1,Ie+3,Ae+1,Ie+3,Ae+3,Ae+1)}}const se=new Ce;se.setAttribute("position",new ae(Ot,3)),se.setIndex(Yt),se.computeVertexNormals();const ie=new S(se,gt);ie.receiveShadow=!0,ie.renderOrder=5,n.add(ie);const ue=new Ce;ue.setAttribute("position",new ae(Ut,3)),ue.setIndex(jt),ue.computeVertexNormals();const ne=new S(ue,Gt);ne.castShadow=!0,ne.receiveShadow=!0,n.add(ne);const qt=new te,ke=Math.atan2(J-K,zt),pe=(O.x+N.x)*.5,Re=(O.z+N.z)*.5;qt.position.set(pe,(K+J)*.5+lt*.5,Re),qt.rotation.order="YXZ",qt.rotation.y=-Lt,qt.rotation.z=ke;for(const _e of[-1,1]){const we=_e*(Et+.25),xe=new S(new U(zt,.92,.44),Gt);xe.position.set(0,.42,we),xe.castShadow=!0,xe.receiveShadow=!0,qt.add(xe);const ce=new S(new U(zt+.1,.14,.56),Pt);ce.position.set(0,.92,we),ce.castShadow=!0,qt.add(ce);for(const Oe of[-zt*.5+.35,0,zt*.5-.35]){const Xe=new S(new U(.7,1.15,.68),Pt);Xe.position.set(Oe,.5,we),Xe.castShadow=!0,qt.add(Xe)}}n.add(qt),t.addBridgeSurface({ax:O.x,az:O.z,bx:N.x,bz:N.z,halfWidth:Et+.3,getHeightAtT:X})};cn({start:{x:196.17,z:214.96},end:{x:193.39,z:244.91},roadW:7.6,roadColor:4148059,archLift:.28}),cn({start:{x:-274.95,z:235.65},end:{x:-285.01,z:215.68},roadW:6.6,roadColor:4674921,archLift:.18}),cn({start:{x:332.69,z:61.54},end:{x:320.4,z:61.54},roadW:7.6,roadColor:4148059,archLift:.22}),cn({start:{x:141.85,z:32.19},end:{x:134.73,z:56.15},roadW:6.4,roadColor:6583435,archLift:.32});const Ui=t.getSurfaceHeight(134.73,56.15);for(const O of[{x:131.05,z:55.05,dir:1},{x:138.4,z:57.25,dir:-1}]){const N=new te;N.position.set(O.x,Ui,O.z),N.rotation.y=-.2888+O.dir*1.15;const V=3.5,tt=new S(new U(V,.12,.09),de);tt.position.set(O.dir*(V*.5),3.1,0),N.add(tt);const lt=new S(new U(V,.09,.08),de);lt.position.set(O.dir*(V*.5),1.65,0),N.add(lt);const dt=new S(new U(V,.14,.09),de);dt.position.set(O.dir*(V*.5),.3,0),N.add(dt);for(let Xt=0;Xt<=10;Xt++){const zt=O.dir*(.15+Xt/10*(V-.3)),Lt=new S(new Ht(.038,.038,3.05,6),de);Lt.position.set(zt,1.72,0),Lt.castShadow=!0,N.add(Lt)}n.add(N)}const Ni=new G({color:2386729,roughness:.88}),An=new G({color:1461798,roughness:.9}),Qn=(O,N)=>{const V=N.x-O.x,tt=N.z-O.z,lt=Math.hypot(V,tt),dt=Math.atan2(tt,V),Xt=-Math.sin(dt),zt=Math.cos(dt),Lt=.08,A=.92,H=lt*(A-Lt),K=Math.max(4,Math.floor(H/4.6));for(const J of[-1,1]){const X=Xt*J*3.1,gt=zt*J*3.1,Rt=6;for(let Et=0;Et<Rt;Et++){const At=Lt+(A-Lt)*Et/Rt,Ot=Lt+(A-Lt)*(Et+1)/Rt,Yt=(At+Ot)*.5,Ut=O.x+V*Yt+X,jt=O.z+tt*Yt+gt,se=t.getSurfaceHeight(Ut,jt),ie=H/Rt+.08,ue=new S(new U(ie,3.6,2.2),Ni);ue.position.set(Ut,se+2.2+1.8,jt),ue.rotation.y=-dt,ue.castShadow=!0,ue.receiveShadow=!0,n.add(ue)}for(let Et=0;Et<=K;Et++){const At=Lt+(A-Lt)*Et/K,Ot=O.x+V*At+X,Yt=O.z+tt*At+gt,Ut=t.getSurfaceHeight(Ot,Yt),jt=new S(new Ht(.18,.24,2.4,7),p);jt.position.set(Ot,Ut+1.2,Yt),jt.castShadow=!0,n.add(jt),e&&e.addBuilding({minX:Ot-.3,maxX:Ot+.3,minZ:Yt-.3,maxZ:Yt+.3,roofY:Ut+5.5})}}};Qn({x:73.99,z:211.38},{x:57.96,z:276.64}),Qn({x:114.86,z:223.16},{x:98.76,z:287.29});const Oi=[[118.5,232,1.15],[125,234.5,1],[132,236,1.25],[139.5,238.5,.95],[146.5,241,1.1],[152.5,243.5,.9],[116.5,240,1.3],[123.5,242.5,1.05],[130.5,245,1.2],[138,246.5,1.35],[145,248.5,1],[114.5,249,1.1],[121.5,251.5,1.25],[129,253,.95],[136.5,254.5,1.15],[143,255,.9],[112,257.5,1.2],[119.5,259.5,1.05],[127,260.5,1.3],[133.5,262,1],[109.5,266,1.15],[117,267.5,1.25],[124,269,.95],[107,274.5,1.05],[114,275.5,1.2],[105,281.5,.95]];for(const[O,N,V]of Oi){const tt=t.getSurfaceHeight(O,N),lt=new S(new Ht(.16*V,.26*V,2.8*V,7),p);lt.position.set(O,tt+1.4*V,N),lt.castShadow=!0,n.add(lt);for(const[dt,Xt,zt]of[[2.8,1.85,3],[4.5,1.45,2.7],[6,1,2.3]]){const Lt=new S(new pi(Xt*V,zt*V,9),An);Lt.position.set(O,tt+dt*V,N),Lt.castShadow=!0,Lt.receiveShadow=!0,n.add(Lt)}if(e){const dt=.32*V;e.addBuilding({minX:O-dt,maxX:O+dt,minZ:N-dt,maxZ:N+dt,roofY:tt+7.2*V})}}return i.add(n),{hedgeCount:g.length,treeCount:x.length,walkMeshes:f}}class v1{constructor(t,e,n){this.terrain=e,this.collisionWorld=n,this.position=new Y(201.5,0,13),this.velocityY=0,this.onGround=!0,this.yaw=0,this.radius=.45,this.active=!0,this.flying=!1,this.indoorMode=!1,this.flyBoost=1,this.walkPhase=0,this.touchMoveX=0,this.touchMoveY=0,this.landmarkGroup=null,this.groundMeshes=null,this.indoorCollisionWorld=null,this.cars=null,this.raycaster=new Fc,this.downDir=new Y(0,-1,0),this.rayOrigin=new Y,this.mesh=this.createCharacterMesh(),t.add(this.mesh),this.snapToTerrain()}setLandmarkGroup(t){this.landmarkGroup=t}setGroundMeshes(t){this.groundMeshes=t}setRoofMeshes(t){this.roofMeshes=t||[]}setIndoorCollisionWorld(t){this.indoorCollisionWorld=t}getRoadSurfaceHeight(t,e,n){var o;if(!((o=this.groundMeshes)!=null&&o.length)||this.indoorMode)return-1/0;this.rayOrigin.set(t,n+1.4,e),this.raycaster.set(this.rayOrigin,this.downDir),this.raycaster.far=4;const s=this.raycaster.intersectObjects(this.groundMeshes,!1);return s.length>0?s[0].point.y+.03:-1/0}getRoofSurfaceHeight(t,e,n){var o;if(!((o=this.roofMeshes)!=null&&o.length)||this.indoorMode)return-1/0;this.rayOrigin.set(t,n+1.4,e),this.raycaster.set(this.rayOrigin,this.downDir),this.raycaster.far=6;const s=this.raycaster.intersectObjects(this.roofMeshes,!1);return s.length>0?s[0].point.y+.02:-1/0}setCars(t){this.cars=t}resolveCarCollisions(){if(!this.cars||this.indoorMode)return-1/0;let t=-1/0;for(let e=0;e<this.cars.length;e++){const n=this.cars[e],s=this.position.x-n.position.x,o=this.position.z-n.position.z;if(s*s+o*o>12)continue;const r=Math.cos(n.heading),a=Math.sin(n.heading),c=s*r-o*a,l=s*a+o*r,h=(n.modelType==="bus"?1.25:.88)+this.radius,d=(n.modelType==="bus"?5.1:n.modelType==="roomster"?2.12:1.78)+this.radius,p=n.position.y+(n.modelType==="bus"?3.05:n.modelType==="roomster"?1.52:1.4);if(Math.abs(c)<h&&Math.abs(l)<d)if(this.position.y>=p-.35)p>t&&(t=p);else{const u=h-Math.abs(c),g=d-Math.abs(l);let x=0,m=0;u<g?x=c>=0?u:-u:m=l>=0?g:-g,this.position.x+=x*r+m*a,this.position.z+=-x*a+m*r}}return t}getCustomLandmarkHeight(t,e,n){if(!this.landmarkGroup||this.indoorMode)return-1/0;this.rayOrigin.set(t,n+1.4,e),this.raycaster.set(this.rayOrigin,this.downDir),this.raycaster.far=80;const s=this.raycaster.intersectObjects(this.landmarkGroup.children,!0);return s.length>0?s[0].point.y:-1/0}createCharacterMesh(){const t=new te,e=new G({color:16040595,roughness:.62}),n=new G({color:3876378,roughness:.78}),s=new G({color:16317180,roughness:.25}),o=new G({color:1976635,roughness:.25}),r=new G({color:223649,roughness:.58}),a=new G({color:481669,roughness:.65}),c=new G({color:14742270,roughness:.68}),l=new G({color:1976635,roughness:.76}),h=new G({color:1120295,roughness:.55}),d=new G({color:14870768,roughness:.7}),p=[new pt(.01,0),new pt(.19,.02),new pt(.205,.14),new pt(.195,.28),new pt(.225,.46),new pt(.215,.6),new pt(.135,.66),new pt(.08,.68)],u=new Ai(p,20),g=new S(u,r);g.scale.set(1.08,1,.72),g.position.y=.82,t.add(g);const x=new S(new Ht(.2,.205,.06,20),a);x.scale.set(1.07,1,.73),x.position.y=.84,t.add(x);const m=new S(new Ne(.185,16,12),l);m.scale.set(1.08,.78,.74),m.position.y=.79,t.add(m);const f=new S(new kn(.105,.028,8,18),c);f.rotation.x=Math.PI/2,f.position.y=1.49,t.add(f);const v=new S(new Ht(.068,.082,.13,14),e);v.position.y=1.54,t.add(v);const M=new te;M.position.y=1.72;const _=new S(new Ne(.175,22,16),e);_.scale.set(.94,1.06,.98),M.add(_);for(const B of[-1,1]){const k=new S(new Ne(.036,10,8),e);k.scale.set(.55,1,.75),k.position.set(B*.162,-.01,-.01),M.add(k)}const T=new S(new Ne(.181,20,14,0,Math.PI*2,0,Math.PI*.48),n);T.scale.set(.97,1.02,1.01),T.rotation.x=-.28,T.position.set(0,.02,-.015),M.add(T);const b=new S(new Ne(.168,16,12),n);b.scale.set(.94,.85,.72),b.position.set(0,-.02,-.065),M.add(b);for(const B of[-.058,.058]){const k=new S(new Ne(.019,10,8),s);k.scale.set(1,1.08,.5),k.position.set(B,.01,.158),M.add(k);const q=new S(new Ne(.012,8,8),o);q.scale.set(1,1,.6),q.position.set(B,.01,.164),M.add(q);const W=new S(new vn(.005,.032,4,6),n);W.rotation.z=Math.PI/2,W.position.set(B,.044,.158),M.add(W)}const C=new S(new Ne(.016,8,8),e);C.scale.set(.85,1,1.1),C.position.set(0,-.018,.172),M.add(C);const R=new S(new kn(.024,.0045,6,10,Math.PI*.75),n);R.rotation.z=Math.PI*1.125,R.position.set(0,-.052,.156),M.add(R),t.add(M);const y=[new pt(.005,0),new pt(.072,.02),new pt(.07,.14),new pt(.062,.28),new pt(.052,.42),new pt(.038,.44)],w=new Ai(y,14);w.rotateX(Math.PI);const E=B=>{const k=new te;k.position.set(B*.235,1.4,0);const q=new S(new Ne(.074,12,10),r);k.add(q);const W=new S(w,r);k.add(W);const ct=new S(new Ht(.053,.05,.04,12),a);ct.position.y=-.43,k.add(ct);const it=new S(new Ne(.052,12,10),e);return it.scale.set(.85,1.15,.92),it.position.y=-.48,k.add(it),k};this.leftArm=E(-1),this.rightArm=E(1),t.add(this.leftArm),t.add(this.rightArm);const z=[new pt(.005,0),new pt(.095,.02),new pt(.092,.18),new pt(.08,.36),new pt(.072,.54),new pt(.064,.68),new pt(.045,.7)],D=new Ai(z,14);D.rotateX(Math.PI);const F=B=>{const k=new te;k.position.set(B*.11,.79,0);const q=new S(new Ne(.094,12,10),l);k.add(q);const W=new S(D,l);k.add(W);const ct=new S(new vn(.066,.11,6,12),h);ct.rotation.x=Math.PI/2,ct.scale.set(1,1,.78),ct.position.set(0,-.73,.045),k.add(ct);const it=new S(new vn(.068,.112,6,12),d);return it.rotation.x=Math.PI/2,it.scale.set(1.03,1.03,.28),it.position.set(0,-.768,.045),k.add(it),k};return this.leftLeg=F(-1),this.rightLeg=F(1),t.add(this.leftLeg),t.add(this.rightLeg),t.traverse(B=>{B.isMesh&&(B.castShadow=!0,B.receiveShadow=!0)}),t}snapToTerrain(){const t=this.terrain.getSurfaceHeight(this.position.x,this.position.z),e=this.getRoadSurfaceHeight(this.position.x,this.position.z,t);this.position.y=Math.max(t,e),this.mesh.position.copy(this.position)}setActive(t){this.active=t,this.mesh.visible=t,t||(this.flying=!1)}toggleFly(){return this.active?(this.flying=!this.flying,this.flyBoost=1,this.velocityY=0,this.flying&&this.onGround&&(this.position.y+=.6,this.onGround=!1),this.flying):!1}update(t,e,n){if(!this.active)return 0;let s=this.touchMoveY,o=this.touchMoveX;(e.has("KeyW")||e.has("ArrowUp"))&&(s+=1),(e.has("KeyS")||e.has("ArrowDown"))&&(s-=1),(e.has("KeyD")||e.has("ArrowRight"))&&(o+=1),(e.has("KeyA")||e.has("ArrowLeft"))&&(o-=1);const r=Math.abs(s)>.05||Math.abs(o)>.05,a=e.has("ShiftLeft")||e.has("ShiftRight");this.flying&&a?this.flyBoost=Math.min(8,this.flyBoost+t*2.8):this.flyBoost=Math.max(1,this.flyBoost-t*6);const c=this.flying?22*this.flyBoost:a?11.5:6.2;let l=0;if(r){const v=Math.sin(n),M=Math.cos(n);let _=-v*s+M*o,T=-M*s-v*o;const b=Math.hypot(_,T)||1;_/=b,T/=b;let C=this.position.x+_*c*t,R=this.position.z+T*c*t;if(this.indoorMode)if(this.indoorCollisionWorld){const y=this.indoorCollisionWorld.resolveCircle(C,R,this.radius,this.position.y);this.position.x=y.x,this.position.z=y.z}else this.position.x=C,this.position.z=R;else{if(this.landmarkGroup){const w=new Y(_,0,T);for(const E of[.6,1.35]){this.rayOrigin.set(this.position.x,this.position.y+E,this.position.z),this.raycaster.set(this.rayOrigin,w),this.raycaster.far=this.radius+c*t+.15;const z=this.raycaster.intersectObjects(this.landmarkGroup.children,!0);if(z.length>0&&z[0].face){const D=z[0].face.normal.clone().transformDirection(z[0].object.matrixWorld);if(D.y=0,D.lengthSq()>1e-4){D.normalize();const F=(C-this.position.x)*D.x+(R-this.position.z)*D.z;F<0&&(C-=D.x*F,R-=D.z*F)}}}}const y=this.collisionWorld.resolveCircle(C,R,this.radius,this.position.y);this.position.x=y.x,this.position.z=y.z}this.yaw=Math.atan2(_,T),this.walkPhase+=t*(a?14:9),l=c}else{this.walkPhase=0;const v=this.indoorMode?this.indoorCollisionWorld:this.collisionWorld;if(v){const M=v.resolveCircle(this.position.x,this.position.z,this.radius,this.position.y);this.position.x=M.x,this.position.z=M.z}}const h=this.resolveCarCollisions(),d=this.indoorMode?0:this.terrain.getSurfaceHeight(this.position.x,this.position.z,this.position.y),p=this.indoorMode?this.indoorCollisionWorld:this.collisionWorld,u=p?p.getRoofHeightAt(this.position.x,this.position.z):-1/0,g=this.flying?-1/0:this.getRoadSurfaceHeight(this.position.x,this.position.z,this.position.y),x=u>-1/0?this.getRoofSurfaceHeight(this.position.x,this.position.z,this.position.y):-1/0,m=this.position.y>d+1.5?this.getCustomLandmarkHeight(this.position.x,this.position.z,this.position.y):-1/0,f=Math.max(d,g,x,u,m,h);if(this.flying){const v=14*Math.min(4.2,this.flyBoost);let M=0;e.has("Space")&&(M+=1),(e.has("KeyC")||e.has("ControlLeft"))&&(M-=1),this.position.y+=M*v*t,this.position.y<=f&&(this.position.y=f,this.flying=!1,this.onGround=!0),this.leftLeg.rotation.x=.15,this.rightLeg.rotation.x=-.15,this.leftArm.rotation.x=-.25,this.rightArm.rotation.x=-.25}else{e.has("Space")&&this.onGround&&(this.velocityY=7.2,this.onGround=!1),this.velocityY-=20*t,this.position.y+=this.velocityY*t,this.position.y<=f&&(this.position.y=f,this.velocityY=0,this.onGround=!0);const v=Math.sin(this.walkPhase)*.48;this.leftLeg.rotation.x=v,this.rightLeg.rotation.x=-v,this.leftArm.rotation.x=-v*.85,this.rightArm.rotation.x=v*.85}return this.mesh.position.copy(this.position),this.mesh.rotation.y=this.yaw,l}}class Ki{constructor(t,e,n,s={}){this.scene=t,this.terrain=e,this.collisionWorld=n,this.modelType=s.model||"up",this.bodyColor=s.color??16317180,this.baseColor=new he(this.modelType==="bus"?16317180:this.bodyColor),this.stripeColor=this.bodyColor,this.position=new Y(s.x??-28,0,s.z??-45),this.heading=s.heading??0,this.speed=0,this.trafficSpeed=0,this.steerAngle=0,this.touchSteer=0,this.touchThrottle=0,this.radius=this.modelType==="bus"?1.95:1.55,this.occupied=!1,this.impactVx=0,this.impactVz=0,this.angularVel=0,this.stunTimer=0,this.health=100,this.damageLevel=0,this.isBurning=!1,this.exploded=!1,this.smokeTimer=0,this.flameTimer=0,this.smokeParticles=[],this.explosionEffects=[],this.wheels=[],this.bodyMesh=null,this.bodyMat=null,this.lightMat=null,this.tailMat=null,this.mesh=this.modelType==="bus"?this.createBusMesh(this.stripeColor):this.modelType==="roomster"?this.createRoomsterMesh(this.bodyColor):this.createCarMesh(this.bodyColor),this.mesh.userData.carEntity=this,this.mesh.traverse(o=>{o.userData.carEntity=this}),t.add(this.mesh),this.snapToTerrain()}createRoomsterMesh(t=16317180){const e=new te,n=new G({color:t,roughness:.22,metalness:.32}),s=new G({color:989995,roughness:.06,metalness:.85}),o=new G({color:1120295,roughness:.65}),r=new G({color:14870768,roughness:.2,metalness:.85}),a=new G({color:13358561,roughness:.3,metalness:.75}),c=new G({color:988970,roughness:.85}),l=new G({color:16707722,emissive:16707722,emissiveIntensity:.85}),h=new G({color:16096779,emissive:14251782,emissiveIntensity:.4}),d=new G({color:15680580,emissive:12131356,emissiveIntensity:.65}),p=new G({color:16777215,roughness:.4}),u=new zn;u.moveTo(-1.98,.28),u.quadraticCurveTo(-2.08,.42,-2.06,.66),u.quadraticCurveTo(-2.04,.84,-1.78,.9),u.lineTo(-1.12,1.02),u.quadraticCurveTo(-.88,1.38,-.52,1.5),u.lineTo(1.52,1.52),u.quadraticCurveTo(1.82,1.5,1.94,1.18),u.lineTo(2.04,.62),u.quadraticCurveTo(2.08,.36,1.95,.28),u.closePath();const g=1.44,x=new Si(u,{depth:g,bevelEnabled:!0,bevelThickness:.14,bevelSize:.1,bevelSegments:4,curveSegments:12});x.translate(0,0,-g/2),x.rotateY(-Math.PI/2);const m=new S(x,n);this.bodyMesh=m,this.bodyMat=n,this.lightMat=l,this.tailMat=d,e.add(m),((E,z,D,F,B,k,q)=>{const W=new zn;W.moveTo(E,z),W.quadraticCurveTo(D,F,B,k),W.lineTo(B+.04,k-.05),W.quadraticCurveTo(D+.05,F-.05,E+.05,z-.04),W.closePath();const ct=new Si(W,{depth:q,bevelEnabled:!1,curveSegments:12});ct.translate(0,0,-q/2),ct.rotateY(-Math.PI/2),e.add(new S(ct,s))})(-1.16,1.07,-.94,1.46,-.53,1.605,1.38);for(const E of[-.28,.22]){const z=new S(new U(.42,.02,.03),o);z.position.set(E,1.14,-1.11),z.rotation.z=.08,e.add(z)}for(const E of[-.85,.85]){const z=Math.sign(E),D=new S(new vn(.045,.1,4,8),n);D.rotation.z=Math.PI/2,D.position.set(z*.94,.98,-.68),e.add(D);const F=new S(new vn(.025,2.7,4,8),o);F.rotation.x=Math.PI/2,F.position.set(z*.88,.48,.05),e.add(F);const B=new S(new U(.05,.46,2.38),o);B.position.set(E,1.25,.52),e.add(B);const k=new S(new U(.06,.39,.86),s);k.position.set(E+z*.015,1.24,-.2),e.add(k);const q=new S(new U(.06,.42,1.32),s);q.position.set(E+z*.015,1.26,.98),e.add(q);for(const W of[.15,.92]){const ct=new S(new U(.04,.035,.14),o);ct.position.set(E+z*.03,.86,W),e.add(ct)}}const v=new S(new U(1.28,.44,.08),s);v.position.set(0,1.28,2.04),v.rotation.x=-.22,e.add(v);const M=new S(new U(.5,.13,.05),p);M.position.set(0,.62,2.13),e.add(M);const _=new S(new vn(.14,.48,4,10),r);_.rotation.z=Math.PI/2,_.position.set(0,.68,-2.18),e.add(_);const T=new S(new vn(.11,.44,4,10),o);T.rotation.z=Math.PI/2,T.position.set(0,.68,-2.2),e.add(T);const b=new S(new U(.5,.13,.05),p);b.position.set(0,.44,-2.19),e.add(b);for(const E of[-.54,.54]){const z=new S(new vn(.035,2,4,8),o);z.rotation.x=Math.PI/2,z.position.set(E,1.66,.48),e.add(z)}const C=new S(new Ht(.012,.02,.25,8),o);C.position.set(0,1.74,-.45),C.rotation.x=-.35,e.add(C);for(const E of[-.62,.62]){const z=Math.sign(E),D=new S(new U(.32,.18,.1),o);D.position.set(E,.7,-2.14),e.add(D);const F=new S(new U(.22,.13,.08),l);F.position.set(E-z*.03,.7,-2.17),e.add(F);const B=new S(new U(.08,.13,.08),h);B.position.set(E+z*.11,.7,-2.16),e.add(B);const k=new S(new vn(.08,.34,4,8),d);k.position.set(E*1.15,.88,2.09),e.add(k)}const R=new Ht(.34,.34,.22,20);R.rotateZ(Math.PI/2);const y=new Ht(.21,.21,.24,16);y.rotateZ(Math.PI/2);const w=new Ht(.07,.07,.26,12);w.rotateZ(Math.PI/2);for(const[E,z,D]of[[-.84,.34,-1.32],[.84,.34,-1.32],[-.84,.34,1.32],[.84,.34,1.32]]){const F=new te;F.position.set(E,z,D),F.add(new S(R,c)),F.add(new S(y,a)),F.add(new S(w,o)),e.add(F),this.wheels.push(F)}return e.traverse(E=>{E.isMesh&&(E.castShadow=!0,E.receiveShadow=!0)}),e}createCarMesh(t=16317180){const e=new te,n=new G({color:t,roughness:.22,metalness:.32}),s=new G({color:989995,roughness:.06,metalness:.85}),o=new G({color:1120295,roughness:.7}),r=new G({color:13358561,roughness:.3,metalness:.75}),a=new G({color:988970,roughness:.85}),c=new G({color:16707722,emissive:16707722,emissiveIntensity:.85}),l=new G({color:16096779,emissive:14251782,emissiveIntensity:.4}),h=new G({color:15680580,emissive:12131356,emissiveIntensity:.65}),d=new zn;d.moveTo(-1.66,.26),d.quadraticCurveTo(-1.76,.4,-1.73,.64),d.quadraticCurveTo(-1.68,.82,-1.42,.88),d.lineTo(-.98,.96),d.quadraticCurveTo(-.74,1.32,-.36,1.4),d.lineTo(1.24,1.4),d.quadraticCurveTo(1.48,1.38,1.56,1.02),d.lineTo(1.66,.56),d.quadraticCurveTo(1.7,.34,1.58,.26),d.closePath();const p=1.42,u=new Si(d,{depth:p,bevelEnabled:!0,bevelThickness:.14,bevelSize:.1,bevelSegments:4,curveSegments:12});u.translate(0,0,-p/2),u.rotateY(-Math.PI/2);const g=new S(u,n);this.bodyMesh=g,this.bodyMat=n,this.lightMat=c,this.tailMat=h,e.add(g),((R,y,w,E,z,D,F)=>{const B=new zn;B.moveTo(R,y),B.quadraticCurveTo(w,E,z,D),B.lineTo(z+.04,D-.05),B.quadraticCurveTo(w+.05,E-.05,R+.05,y-.04),B.closePath();const k=new Si(B,{depth:F,bevelEnabled:!1,curveSegments:12});k.translate(0,0,-F/2),k.rotateY(-Math.PI/2),e.add(new S(k,s))})(-1.02,1.01,-.8,1.4,-.37,1.505,1.34);for(const R of[-.26,.2]){const y=new S(new U(.38,.02,.03),o);y.position.set(R,1.07,-.97),y.rotation.z=.08,e.add(y)}for(const R of[-.84,.84]){const y=Math.sign(R),w=new S(new vn(.04,.09,4,8),n);w.rotation.z=Math.PI/2,w.position.set(y*.93,.92,-.58),e.add(w);const E=new S(new U(.05,.42,1.66),o);E.position.set(R,1.18,.36),e.add(E);const z=new S(new U(.06,.36,.82),s);z.position.set(R+y*.015,1.18,-.05),e.add(z);const D=new S(new U(.06,.34,.64),s);D.position.set(R+y*.015,1.18,.82),e.add(D);const F=new S(new U(.04,.035,.13),o);F.position.set(R+y*.03,.84,.28),e.add(F)}const m=new S(new U(1.28,.44,.08),s);m.position.set(0,1.15,1.67),m.rotation.x=-.24,e.add(m);for(const R of[-.66,.66]){const y=new S(new vn(.08,.24,4,8),h);y.position.set(R,.78,1.72),e.add(y)}const f=new S(new vn(.09,1.1,4,8),o);f.rotation.z=Math.PI/2,f.position.set(0,.38,-1.82),e.add(f);const v=new S(new Ht(.11,.11,.06,16),r);v.rotation.x=Math.PI/2,v.position.set(0,.7,-1.84),e.add(v);for(const R of[-.58,.58]){const y=Math.sign(R),w=new S(new U(.3,.17,.1),o);w.position.set(R,.68,-1.8),e.add(w);const E=new S(new U(.2,.12,.08),c);E.position.set(R-y*.03,.68,-1.83),e.add(E);const z=new S(new U(.08,.12,.08),l);z.position.set(R+y*.1,.68,-1.82),e.add(z)}const M=new S(new Ht(.012,.02,.26,8),o);M.position.set(0,1.52,1.05),M.rotation.x=.25,e.add(M);const _=new Ht(.32,.32,.22,20);_.rotateZ(Math.PI/2);const T=new Ht(.2,.2,.24,16);T.rotateZ(Math.PI/2);const b=new Ht(.065,.065,.26,12);b.rotateZ(Math.PI/2);const C=[[-.81,.32,-1.12],[.81,.32,-1.12],[-.81,.32,1.12],[.81,.32,1.12]];for(const[R,y,w]of C){const E=new te;E.position.set(R,y,w),E.add(new S(_,a)),E.add(new S(T,r)),E.add(new S(b,o)),e.add(E),this.wheels.push(E)}return e.traverse(R=>{R.isMesh&&(R.castShadow=!0,R.receiveShadow=!0)}),e}createBusMesh(t=165063){const e=new te,n=new G({color:16317180,roughness:.4,metalness:.15}),s=new G({color:t,roughness:.45}),o=new G({color:988970,roughness:.15,metalness:.7}),r=new G({color:1120295,roughness:.85}),a=new G({color:16096779,emissive:16096779,emissiveIntensity:.85}),c=new G({color:16707722,emissive:16707722,emissiveIntensity:.7}),l=new G({color:15680580,emissive:15680580,emissiveIntensity:.5});this.bodyMat=n,this.lightMat=c,this.tailMat=l;const h=new S(new U(2.45,2.55,10.2),n);h.position.set(0,1.65,0),h.castShadow=!0,h.receiveShadow=!0,e.add(h),this.bodyMesh=h;const d=new S(new U(2.48,.42,10.22),s);d.position.set(0,.95,0),e.add(d);const p=new S(new U(2.26,1.25,.08),o);p.position.set(0,2,-5.09),e.add(p);const u=new S(new U(2.49,1.05,8.8),o);u.position.set(0,2.05,.15),e.add(u);const g=new S(new U(1.5,.24,.09),a);g.position.set(0,2.75,-5.1),e.add(g);for(const m of[-.88,.88]){const f=new S(new U(.35,.18,.08),c);f.position.set(m,.72,-5.1),e.add(f);const v=new S(new U(.32,.22,.08),l);v.position.set(m,.82,5.1),e.add(v)}const x=new Ht(.46,.46,.3,18);x.rotateZ(Math.PI/2);for(const[m,f]of[[-1.12,-3.1],[1.12,-3.1],[-1.12,3],[1.12,3]]){const v=new te;v.position.set(m,.46,f);const M=new S(x,r);M.castShadow=!0,v.add(M),e.add(v),this.wheels.push(v)}return e}snapToTerrain(){this.position.y=this.terrain.getSurfaceHeight(this.position.x,this.position.z)+.24,this.mesh.position.copy(this.position),this.mesh.rotation.y=this.heading}applyDamage(t){if(t<3.5)return;const e=Math.min(45,(t-3)*4.2);if(this.health=Math.max(0,this.health-e),this.damageLevel=1-this.health/100,this.mesh){const n=this.damageLevel;this.mesh.scale.set(1+n*.03,1-n*.04,1-n*.05)}if(this.bodyMat){const n=this.damageLevel,s=new he(3359061);this.bodyMat.color.copy(this.baseColor).lerp(s,n*.45),this.bodyMat.roughness=.26+n*.55}this.health<65&&this.lightMat&&(this.lightMat.emissiveIntensity=.05,this.lightMat.color.setHex(4674921)),this.health<40&&this.tailMat&&(this.tailMat.emissiveIntensity=.05)}applyBulletHit(t=28){if(!this.exploded){if(this.health=Math.max(0,this.health-t),this.damageLevel=1-this.health/100,this.bodyMat){const e=new he(3359061);this.bodyMat.color.copy(this.baseColor).lerp(e,this.damageLevel*.55),this.bodyMat.roughness=.26+this.damageLevel*.6}this.health<=50&&this.health>0&&(this.isBurning=!0),this.health<=0&&this.explode()}}explode(){if(this.exploded)return;this.exploded=!0,this.isBurning=!1,this.health=0,this.damageLevel=1,this.speed=0,this.trafficSpeed=0,this.stunTimer=999999,this.mesh&&this.mesh.scale.set(1.03,.91,1.02),this.bodyMat&&(this.bodyMat.color.setHex(1120295),this.bodyMat.roughness=.96,this.bodyMat.metalness=.04),this.lightMat&&(this.lightMat.emissiveIntensity=0,this.lightMat.color.setHex(2042167)),this.tailMat&&(this.tailMat.emissiveIntensity=0,this.tailMat.color.setHex(2042167));const t=new gn({color:16347926,transparent:!0,opacity:.92}),e=new S(new Ne(1.1,12,10),t);e.position.set(this.position.x,this.position.y+1.1,this.position.z),this.scene.add(e),this.explosionEffects.push({mesh:e,life:.75,maxLife:.75,grow:4.5});const n=new gn({color:16707722,transparent:!0,opacity:.95}),s=new S(new Ne(.7,10,8),n);s.position.set(this.position.x,this.position.y+1.2,this.position.z),this.scene.add(s),this.explosionEffects.push({mesh:s,life:.45,maxLife:.45,grow:5.5})}repair(){this.health=100,this.damageLevel=0,this.isBurning=!1,this.exploded=!1,this.stunTimer=0,this.mesh&&this.mesh.scale.set(1,1,1),this.bodyMat&&(this.bodyMat.color.copy(this.baseColor),this.bodyMat.roughness=.26,this.bodyMat.metalness=.35),this.lightMat&&(this.lightMat.emissiveIntensity=.65,this.lightMat.color.setHex(16707722)),this.tailMat&&(this.tailMat.emissiveIntensity=.45)}updateSmoke(t){for(let e=this.explosionEffects.length-1;e>=0;e--){const n=this.explosionEffects[e];n.life-=t,n.life<=0?(this.scene.remove(n.mesh),this.explosionEffects.splice(e,1)):(n.mesh.scale.addScalar(t*n.grow),n.mesh.position.y+=t*1.8,n.mesh.material.opacity=Math.max(0,n.life/n.maxLife*.92))}for(let e=this.smokeParticles.length-1;e>=0;e--){const n=this.smokeParticles[e];n.life-=t,n.life<=0?(this.scene.remove(n.mesh),this.smokeParticles.splice(e,1)):(n.mesh.position.y+=t*(n.rise||2.4),n.mesh.position.x+=n.vx*t,n.mesh.position.z+=n.vz*t,n.mesh.scale.addScalar(t*(n.grow||1.1)),n.mesh.material.opacity=Math.max(0,n.life/n.maxLife*(n.baseOpacity||.55)))}if(this.isBurning&&(this.flameTimer-=t,this.flameTimer<=0)){this.flameTimer=.08;const e=-Math.sin(this.heading),n=-Math.cos(this.heading),s=Math.random()>.4?16347926:16436245,o=new gn({color:s,transparent:!0,opacity:.88}),r=new S(new Ne(.28,7,6),o);r.position.set(this.position.x+e*1.2+(Math.random()-.5)*.6,this.position.y+1,this.position.z+n*1.2+(Math.random()-.5)*.6),this.scene.add(r),this.smokeParticles.push({mesh:r,life:.42,maxLife:.42,vx:(Math.random()-.5)*.6,vz:(Math.random()-.5)*.6,rise:3.1,grow:.5,baseOpacity:.88})}if(!(this.health>=60&&!this.exploded&&!this.isBurning)&&(this.smokeTimer-=t,this.smokeTimer<=0)){this.smokeTimer=this.isBurning?.09:this.exploded?.22:this.health<25?.12:.25;const e=-Math.sin(this.heading),n=-Math.cos(this.heading),s=new gn({color:this.exploded||this.isBurning||this.health<25?1120295:6583435,transparent:!0,opacity:.65}),o=new S(new Ne(this.exploded?.34:.24,7,6),s);o.position.set(this.position.x+e*1.25+(Math.random()-.5)*.4,this.position.y+1.15,this.position.z+n*1.25+(Math.random()-.5)*.4),this.scene.add(o),this.smokeParticles.push({mesh:o,life:this.exploded?1.5:1.1,maxLife:this.exploded?1.5:1.1,vx:(Math.random()-.5)*.8,vz:(Math.random()-.5)*.8})}}update(t,e){if(this.updateSmoke(t),this.exploded)return 0;this.stunTimer>0&&(this.stunTimer=Math.max(0,this.stunTimer-t));const n=this.health<=0?.45:1-this.damageLevel*.25,s=(e.has("ShiftLeft")||e.has("ShiftRight")?32:24)*n,o=-10,r=18*n,a=28,c=4.2;if(this.occupied){e.has("KeyR")&&this.repair();const g=this.touchThrottle+(e.has("KeyW")||e.has("ArrowUp")?1:0)-(e.has("KeyS")||e.has("ArrowDown")?1:0);if(g>.1)this.speed+=r*Math.min(1,g)*t;else if(g<-.1)this.speed-=(this.speed>0?a:r*.7)*Math.min(1,-g)*t;else{const f=Math.sign(this.speed),v=Math.max(0,Math.abs(this.speed)-c*t);this.speed=f*v}if(e.has("Space")){const f=Math.sign(this.speed),v=Math.max(0,Math.abs(this.speed)-a*1.4*t);this.speed=f*v}this.speed=Math.max(o,Math.min(s,this.speed));const x=this.touchSteer+(e.has("KeyA")||e.has("ArrowLeft")?1:0)-(e.has("KeyD")||e.has("ArrowRight")?1:0),m=Math.max(-1,Math.min(1,x))*.55;if(this.steerAngle+=(m-this.steerAngle)*Math.min(1,t*10),Math.abs(this.speed)>.25){const f=this.speed/12*(1/(1+Math.abs(this.speed)*.03));this.heading+=this.steerAngle*f*t*3.2}}else{const g=Math.sign(this.speed),x=Math.max(0,Math.abs(this.speed)-c*2*t);this.speed=g*x}this.heading+=this.angularVel*t,this.angularVel*=Math.max(0,1-t*5.5);const l=-Math.sin(this.heading),h=-Math.cos(this.heading),d=this.position.x+(l*this.speed+this.impactVx)*t,p=this.position.z+(h*this.speed+this.impactVz)*t;if(this.impactVx*=Math.max(0,1-t*4.5),this.impactVz*=Math.max(0,1-t*4.5),this.occupied||this.takenByPlayer||this.stunTimer>0||Math.abs(this.impactVx)>.2||Math.abs(this.impactVz)>.2||Math.abs(this.speed)>.1){const g=this.collisionWorld.resolveCircle(d,p,this.radius);if(this.position.x=g.x,this.position.z=g.z,g.collided){const f=Math.hypot(l*this.speed+this.impactVx,h*this.speed+this.impactVz);f>4&&this.applyDamage(f),this.speed=-this.speed*.25,this.impactVx*=-.25,this.impactVz*=-.25}const x=this.terrain.getSurfaceHeight(this.position.x,this.position.z)+.24,m=this.terrain.getSurfaceHeight(this.position.x+l*1.5,this.position.z+h*1.5)+.24;this.position.y=x,this.mesh.position.copy(this.position),this.mesh.rotation.order="YXZ",this.mesh.rotation.y=this.heading,this.mesh.rotation.x=Math.atan2(m-x,1.5)}return this.wheels[0].rotation.y=this.steerAngle,this.wheels[1].rotation.y=this.steerAngle,Math.abs(this.speed)}}function M1(i){for(let n=0;n<i.length;n++){const s=i[n];for(let o=n+1;o<i.length;o++){const r=i[o],a=r.position.x-s.position.x,c=r.position.z-s.position.z,l=a*a+c*c;if(l>=7.5625||l<1e-6)continue;const h=Math.sqrt(l),d=a/h,p=c/h,u=(2.75-h)*.5;s.position.x-=d*u,s.position.z-=p*u,r.position.x+=d*u,r.position.z+=p*u;const g=s.occupied?s.speed:s.trafficSpeed,x=r.occupied?r.speed:r.trafficSpeed,m=-Math.sin(s.heading)*g+s.impactVx,f=-Math.cos(s.heading)*g+s.impactVz,v=-Math.sin(r.heading)*x+r.impactVx,M=-Math.cos(r.heading)*x+r.impactVz,_=!s.occupied&&!s.takenByPlayer&&Math.hypot(s.impactVx,s.impactVz)<.5,T=!r.occupied&&!r.takenByPlayer&&Math.hypot(r.impactVx,r.impactVz)<.5;if(_&&T)continue;const b=(m-v)*d+(f-M)*p;if(b>.4){const C=b*.72;s.impactVx-=d*C,s.impactVz-=p*C,r.impactVx+=d*C,r.impactVz+=p*C,s.speed*=.4,r.speed*=.4,s.angularVel+=(Math.random()-.5)*.6*Math.min(3,b*.25),r.angularVel+=(Math.random()-.5)*.9*Math.min(4,b*.35),s.occupied||(s.stunTimer=Math.max(s.stunTimer,2.5)),r.occupied||(r.stunTimer=Math.max(r.stunTimer,2.5)),s.applyDamage(b),r.applyDamage(b)}}}}const gh=[14427686,2450411,15381256,1483594,13358561,4674921,16347926,16317180];class w1{constructor(t,e,n,s,o=null,r=96,a=null,c=null){if(this.scene=t,this.terrain=e,this.roadPaths=s||[],this.findRoadPath=c,this.agents=[],this.buses=[],this.roadPaths.length>0){this.nodeConnections=this.buildJunctionGraph(this.roadPaths);for(let u=0;u<r;u++){const g=Math.floor((u*13+3)%this.roadPaths.length),x=this.roadPaths[g],m=u%2===0?"up":"roomster",f=gh[u%gh.length],v=new Ki(t,e,n,{model:m,color:f});o&&o.push(v);const M=u%3===0?-1:1,_=Math.max(0,x.length-2),T=x.length>=2?u*3%(_+1)+(M<0?1:0):0;this.agents.push({entity:v,pathIdx:g,path:x,segIdx:Math.min(x.length-1,Math.max(0,T)),t:u*.23%1,dir:M,speed:8.5+u%5*1.4,rngSeed:(u*9301+49297)%233280})}}if(a&&a.length>=2){const u=[{frac:.12,dir:1,stripe:165063},{frac:.45,dir:1,stripe:14427686},{frac:.58,dir:-1,stripe:165063},{frac:.86,dir:-1,stripe:1483594}];for(const g of u){const x=new Ki(t,e,n,{model:"bus",color:g.stripe});o&&o.push(x);const m=Math.max(1,Math.min(a.length-2,Math.floor(g.frac*(a.length-1))));this.buses.push({entity:x,path:a,segIdx:m,t:0,dir:g.dir,speed:10.5,stopTimer:0,stopCooldown:0})}}const l=-72.5,h=-238.5,d=Math.atan2(55.2,43.5),p=new Ki(t,e,n,{model:"bus",color:1920728,x:l,z:h,heading:d});o&&o.push(p),this.shuttleBus={entity:p,mesh:p.mesh,wheels:p.wheels,position:p.position,heading:d,speed:0,riding:!1,tripTime:0,tripDuration:5.2,startPos:new Y(l,p.position.y,h),endPos:new Y(l,p.position.y,h),destLabel:"",onArrive:null}}isNearShuttleBus(t){return!this.shuttleBus||this.shuttleBus.riding||this.shuttleBus.entity.exploded||this.shuttleBus.entity.occupied?!1:Math.hypot(t.x-this.shuttleBus.position.x,t.z-this.shuttleBus.position.z)<7}isShuttleRiding(){var t;return!!((t=this.shuttleBus)!=null&&t.riding)}estimateShuttleDistance(t,e){if(!this.shuttleBus)return 0;const n=this.shuttleBus,s=this.findRoadPath?this.findRoadPath(n.position.x,n.position.z,t,e):[];if(!s||s.length<2)return Math.hypot(t-n.position.x,e-n.position.z);let o=0;for(let r=1;r<s.length;r++)o+=Math.hypot(s[r].x-s[r-1].x,s[r].z-s[r-1].z);return o}startShuttleTrip(t,e,n,s){if(!this.shuttleBus||this.shuttleBus.riding)return;const o=this.shuttleBus;o.riding=!0,o.tripTime=0;let r=this.findRoadPath?this.findRoadPath(o.position.x,o.position.z,t,e):[];(!r||r.length<2)&&(r=[{x:o.position.x,z:o.position.z},{x:t,z:e}]);const a=[0];let c=0;for(let l=1;l<r.length;l++)c+=Math.hypot(r[l].x-r[l-1].x,r[l].z-r[l-1].z),a.push(c);o.routePts=r,o.cumDist=a,o.totalDist=Math.max(1,c),o.tripDuration=Math.max(7,Math.min(14,o.totalDist/340)),o.destLabel=n,o.onArrive=s}createBusMesh(t=165063){const e=new te,n=new G({color:16317180,roughness:.4,metalness:.15}),s=new G({color:t,roughness:.45}),o=new G({color:988970,roughness:.15,metalness:.7}),r=new G({color:1120295,roughness:.85}),a=new G({color:16096779,emissive:16096779,emissiveIntensity:.85}),c=new G({color:16707722,emissive:16707722,emissiveIntensity:.7}),l=new G({color:15680580,emissive:15680580,emissiveIntensity:.5}),h=new S(new U(2.45,2.55,10.2),n);h.position.set(0,1.65,0),h.castShadow=!0,h.receiveShadow=!0,e.add(h);const d=new S(new U(2.48,.42,10.22),s);d.position.set(0,.95,0),e.add(d);const p=new S(new U(2.26,1.25,.08),o);p.position.set(0,2,-5.09),e.add(p);const u=new S(new U(2.49,1.05,8.8),o);u.position.set(0,2.05,.15),e.add(u);const g=new S(new U(1.5,.24,.09),a);g.position.set(0,2.75,-5.1),e.add(g);for(const f of[-.88,.88]){const v=new S(new U(.35,.18,.08),c);v.position.set(f,.72,-5.1),e.add(v);const M=new S(new U(.32,.22,.08),l);M.position.set(f,.82,5.1),e.add(M)}const x=new Ht(.46,.46,.3,18);x.rotateZ(Math.PI/2);const m=[];for(const[f,v]of[[-1.12,-3.1],[1.12,-3.1],[-1.12,3],[1.12,3]]){const M=new S(x,r);M.position.set(f,.46,v),M.castShadow=!0,e.add(M),m.push(M)}return{mesh:e,wheels:m}}buildJunctionGraph(t){const e=t.map(r=>r.map(()=>[])),n=16,s=4.5,o=new Map;for(let r=0;r<t.length;r++){const a=t[r];for(let c=0;c<a.length;c++){const l=a[c],h=`${Math.round(l.x/s)},${Math.round(l.z/s)}`;let d=o.get(h);d||(d=[],o.set(h,d)),d.push({pIdx:r,i:c,x:l.x,z:l.z})}}for(let r=0;r<t.length;r++){const a=t[r];for(let c=0;c<a.length;c++){const l=a[c],h=Math.round(l.x/s),d=Math.round(l.z/s);for(let p=-1;p<=1;p++)for(let u=-1;u<=1;u++){const g=o.get(`${h+p},${d+u}`);if(g)for(const x of g){if(x.pIdx<=r)continue;const m=l.x-x.x,f=l.z-x.z;if(m*m+f*f<=n){const v=x.pIdx,M=x.i,_=t[v];M+1<_.length&&e[r][c].push({pathIdx:v,segIdx:M,dir:1}),M-1>=0&&e[r][c].push({pathIdx:v,segIdx:M,dir:-1}),c+1<a.length&&e[v][M].push({pathIdx:r,segIdx:c,dir:1}),c-1>=0&&e[v][M].push({pathIdx:r,segIdx:c,dir:-1})}}}}}return e}nextRand(t){return t.rngSeed=(t.rngSeed*9301+49297)%233280,t.rngSeed/233280}pickNextRoute(t,e,n,s,o){var h;const r=(h=this.nodeConnections[t.pathIdx])==null?void 0:h[e];if(!r||r.length===0||!o&&this.nextRand(t)>.4)return!1;const a=[];for(const d of r){const p=this.roadPaths[d.pathIdx],u=p[d.segIdx],g=p[d.segIdx+d.dir];if(!u||!g)continue;const x=g.x-u.x,m=g.z-u.z,f=Math.hypot(x,m)||1;x/f*n+m/f*s>-.35&&a.push(d)}const c=a.length>0?a:r,l=c[Math.floor(this.nextRand(t)*c.length)];return t.pathIdx=l.pathIdx,t.path=this.roadPaths[l.pathIdx],t.segIdx=l.segIdx,t.dir=l.dir,t.t=0,!0}update(t){var e,n;for(const s of this.agents){if(s.entity.occupied||s.entity.takenByPlayer||s.entity.exploded||s.entity.stunTimer>0)continue;const o=s.path,r=s.segIdx+s.dir;if(r<0||r>=o.length){const y=Math.max(0,Math.min(o.length-1,s.segIdx-s.dir)),w=o[y],E=o[s.segIdx],z=E.x-w.x,D=E.z-w.z,F=Math.hypot(z,D)||1;this.pickNextRoute(s,s.segIdx,z/F,D/F,!0)||(s.dir*=-1,s.t=0);continue}const a=o[s.segIdx],c=o[r],l=c.x-a.x,h=c.z-a.z,d=Math.hypot(l,h)||1,p=l/d,u=h/d,g=-u*1.5,x=p*1.5,m=a.x+l*s.t+g,f=a.z+h*s.t+x;let v=1;for(const y of this.agents){if(y===s)continue;const w=y.entity.position.x-m,E=y.entity.position.z-f;if(w*w+E*E>64)continue;const z=w*p+E*u,D=-w*u+E*p;if(z>.3&&z<7.5&&Math.abs(D)<2.2){if(z<4.6){v=0;break}v=Math.min(v,(z-4.6)/2.9)}}const M=s.speed*v;if(M<=.05){s.entity.trafficSpeed=0;continue}if(s.t+=M*t/d,s.t>=1){s.segIdx=r,s.t-=1;const y=s.segIdx+s.dir<0||s.segIdx+s.dir>=o.length;this.pickNextRoute(s,s.segIdx,p,u,y);continue}const _=a.x+l*s.t+g,T=a.z+h*s.t+x,b=this.terrain.getSurfaceHeight(_,T)+.24,C=this.terrain.getSurfaceHeight(_+p*1.5,T+u*1.5)+.24,R=Math.atan2(-p,-u);s.entity.position.set(_,b,T),s.entity.heading=R,s.entity.trafficSpeed=M,s.entity.mesh.position.set(_,b,T),s.entity.mesh.rotation.order="YXZ",s.entity.mesh.rotation.y=R,s.entity.mesh.rotation.x=Math.atan2(C-b,1.5);for(const y of s.entity.wheels)y.rotation.x-=M*t*3.1}for(const s of this.buses){if(s.entity.occupied||s.entity.takenByPlayer||s.entity.exploded||s.entity.stunTimer>0)continue;if(s.stopCooldown>0&&(s.stopCooldown=Math.max(0,s.stopCooldown-t)),s.stopTimer>0){s.stopTimer=Math.max(0,s.stopTimer-t),s.entity.trafficSpeed=0;continue}const o=s.path,r=s.segIdx+s.dir;if(r<0||r>=o.length){s.dir*=-1,s.t=0;continue}const a=o[s.segIdx],c=o[r],l=c.x-a.x,h=c.z-a.z,d=Math.hypot(l,h)||1,p=l/d,u=h/d;if(s.t+=s.speed*t/d,s.t>=1){s.segIdx=r,s.t-=1;continue}const g=-u*1.65,x=p*1.65,m=a.x+l*s.t+g,f=a.z+h*s.t+x;s.stopCooldown<=0&&Math.hypot(m- -75,f- -228)<4.5&&(s.stopTimer=2.5,s.stopCooldown=25);const v=this.terrain.getSurfaceHeight(m,f)+.24,M=this.terrain.getSurfaceHeight(m+p*2.5,f+u*2.5)+.24,_=Math.atan2(-p,-u);s.entity.position.set(m,v,f),s.entity.heading=_,s.entity.trafficSpeed=s.speed,s.entity.mesh.position.set(m,v,f),s.entity.mesh.rotation.order="YXZ",s.entity.mesh.rotation.y=_,s.entity.mesh.rotation.x=Math.atan2(M-v,2.5);for(const T of s.entity.wheels)T.rotation.x-=s.speed*t*2.1}if((e=this.shuttleBus)!=null&&e.riding&&((n=this.shuttleBus.routePts)==null?void 0:n.length)>=2){const s=this.shuttleBus;s.tripTime+=t;const o=Math.min(1,s.tripTime/s.tripDuration),a=o*o*(3-2*o)*s.totalDist;let c=0;for(;c<s.cumDist.length-2&&s.cumDist[c+1]<a;)c++;const l=s.cumDist[c],h=s.cumDist[c+1],d=Math.max(.01,h-l),p=Math.max(0,Math.min(1,(a-l)/d)),u=s.routePts[c],g=s.routePts[c+1],x=g.x-u.x,m=g.z-u.z,f=x/d,v=m/d,M=-v*1.65,_=f*1.65,T=u.x+x*p+M,b=u.z+m*p+_,C=this.terrain.getSurfaceHeight(T,b)+.24,R=this.terrain.getSurfaceHeight(T+f*2.5,b+v*2.5)+.24,y=Math.atan2(-f,-v);s.heading=y;const w=6*o*(1-o);s.speed=s.totalDist/s.tripDuration*w,s.position.set(T,C,b),s.entity.heading=s.heading,s.entity.trafficSpeed=s.speed,s.mesh.position.copy(s.position),s.mesh.rotation.order="YXZ",s.mesh.rotation.y=s.heading,s.mesh.rotation.x=Math.atan2(R-C,2.5);for(const E of s.wheels)E.rotation.x-=Math.min(45,s.speed)*t*2;if(o>=1){s.riding=!1,s.speed=0;const E=s.onArrive;s.onArrive=null,E&&E(s.position,s.heading)}}}}const ga=332.8,xa=228.8,bs=203.8,Es=47.2,rr={pistol:{id:"pistol",name:"Pistole 9mm",desc:"Přesná ruční zbraň na krátkou a střední vzdálenost",price:1200,damage:28,cooldown:.24,pellets:1,spread:0,auto:!1},shotgun:{id:"shotgun",name:"Brokovnice",desc:"Silný rozptyl 6 broků – zničí auto na 1–2 rány",price:3500,damage:18,cooldown:.85,pellets:6,spread:.045,auto:!1},rifle:{id:"rifle",name:"Útočná puška",desc:"Rychlá automatická palba při podržení levého tlačítka",price:6e3,damage:22,cooldown:.11,pellets:1,spread:.012,auto:!0}};class y1{constructor(t,e,n,s,o=null){this.scene=t,this.terrain=e,this.player=n,this.cars=s,this.collisionWorld=o,this.money=500,this.ammo=0,this.weapons=["none"],this.selectedIdx=0,this.isAiming=!1,this.isFiring=!1,this.cooldown=0,this.recoilTimer=0,this.effects=[],this.menuOpen=!1,this.rangePos=new Y(ga,0,xa),this.atmPos=new Y(bs,0,Es),this.raycaster=new Fc,this.ndcCenter=new pt(0,0),this.buildHandModels(),this.buildRangeStand(),this.buildAtmModel(),this.buildHud(),this.refreshPositions(),this.updateWeaponVisibility()}hasAnyWeapon(){return this.weapons.length>1}get currentWeapon(){return this.weapons[this.selectedIdx]||"none"}createGunMesh(t){const e=new te,n=new G({color:1976635,roughness:.35,metalness:.78}),s=new G({color:988970,roughness:.8}),o=new G({color:7877903,roughness:.75});if(t==="pistol"){const r=new S(new U(.055,.24,.065),n);r.position.set(0,-.1,.04),r.castShadow=!0,e.add(r);const a=new S(new Ht(.015,.015,.06,8),n);a.position.set(0,-.23,.045),e.add(a);const c=new S(new U(.048,.075,.13),s);c.position.set(0,-.01,-.025),c.rotation.x=.2,c.castShadow=!0,e.add(c)}else if(t==="shotgun"){const r=new S(new U(.06,.26,.1),o);r.position.set(0,.06,.01),r.castShadow=!0,e.add(r);const a=new S(new Ht(.026,.028,.68,8),n);a.position.set(0,-.34,.045),a.castShadow=!0,e.add(a);const c=new S(new U(.07,.18,.07),o);c.position.set(0,-.32,.015),e.add(c)}else if(t==="rifle"){const r=new S(new U(.065,.44,.1),n);r.position.set(0,-.14,.04),r.castShadow=!0,e.add(r);const a=new S(new Ht(.016,.018,.34,8),n);a.position.set(0,-.48,.05),a.castShadow=!0,e.add(a);const c=new S(new U(.045,.08,.18),s);c.position.set(0,-.22,-.08),c.rotation.x=-.22,e.add(c);const l=new S(new U(.048,.07,.12),s);l.position.set(0,-.02,-.03),e.add(l)}return e}buildHandModels(){this.handModels={pistol:this.createGunMesh("pistol"),shotgun:this.createGunMesh("shotgun"),rifle:this.createGunMesh("rifle")};for(const e of Object.keys(this.handModels)){const n=this.handModels[e];n.position.set(0,-.49,.02),n.visible=!1,this.player.rightArm.add(n)}const t=new gn({color:16707722,transparent:!0,opacity:.95});this.muzzleFlash=new S(new Ne(.11,8,6),t),this.muzzleFlash.position.set(0,-.82,.05),this.muzzleFlash.visible=!1,this.player.rightArm.add(this.muzzleFlash)}buildRangeStand(){this.rangeGroup=new te;const t=new vo(1.1,1.45,32);t.rotateX(-Math.PI/2);const e=new S(t,new gn({color:16436245,side:Se,transparent:!0,opacity:.85}));e.position.y=.08,this.rangeGroup.add(e);const n=new G({color:1976635,roughness:.5,metalness:.4}),s=new S(new U(.22,1.8,.22),n);s.position.y=.9,s.castShadow=!0,this.rangeGroup.add(s);const o=document.createElement("canvas");o.width=256,o.height=128;const r=o.getContext("2d");r.fillStyle="#0f172a",r.fillRect(0,0,256,128),r.strokeStyle="#facc15",r.lineWidth=6,r.strokeRect(4,4,248,120),r.fillStyle="#facc15",r.font="bold 30px system-ui, sans-serif",r.textAlign="center",r.fillText("STŘELNICE",128,54),r.fillStyle="#f8fafc",r.font="600 20px system-ui, sans-serif",r.fillText("Zbraně a náboje [E]",128,92);const a=new Ye(o);a.colorSpace=ve;const c=new G({map:a,emissive:16777215,emissiveMap:a,emissiveIntensity:.25}),l=new S(new U(1.8,.9,.14),c);l.position.y=2.05,l.rotation.y=-Math.PI/2,this.rangeGroup.add(l),this.scene.add(this.rangeGroup)}buildAtmModel(){this.atmGroup=new te,this.atmGroup.rotation.y=Math.PI-.15;const t=new G({color:1920728,roughness:.4,metalness:.35}),e=new G({color:13358561,roughness:.35,metalness:.6}),n=new G({color:3718648,emissive:165063,emissiveIntensity:.75,roughness:.2}),s=new S(new U(1.15,3.6,.85),t);s.position.y=.5,s.castShadow=!0,s.receiveShadow=!0,this.atmGroup.add(s);const o=new S(new an(.75,.52),n);o.position.set(0,1.55,.44),this.atmGroup.add(o);const r=new S(new U(.68,.08,.24),e);r.position.set(0,1.1,.48),r.rotation.x=.35,this.atmGroup.add(r);const a=document.createElement("canvas");a.width=256,a.height=64;const c=a.getContext("2d");c.fillStyle="#0f172a",c.fillRect(0,0,256,64),c.fillStyle="#facc15",c.font="bold 34px system-ui, sans-serif",c.textAlign="center",c.textBaseline="middle",c.fillText("BANKOMAT",128,34);const l=new Ye(a);l.colorSpace=ve;const h=new S(new an(.95,.24),new G({map:l,emissive:16777215,emissiveMap:l,emissiveIntensity:.35}));h.position.set(0,2.08,.44),this.atmGroup.add(h);const d=new vo(1,1.3,32);d.rotateX(-Math.PI/2);const p=new S(d,new gn({color:3718648,side:Se,transparent:!0,opacity:.85}));p.position.set(0,.08,.9),this.atmGroup.add(p),this.scene.add(this.atmGroup),this.collisionWorld&&this.collisionWorld.addBuilding({minX:bs-.65,maxX:bs+.65,minZ:Es-.55,maxZ:Es+.55,roofY:this.terrain.getSurfaceHeight(bs,Es)+2.4})}refreshPositions(){const t=this.terrain.getSurfaceHeight(ga,xa);this.rangePos.set(ga,t,xa),this.rangeGroup&&this.rangeGroup.position.copy(this.rangePos);const e=this.terrain.getSurfaceHeight(bs,Es);this.atmPos.set(bs,e,Es),this.atmGroup&&this.atmGroup.position.copy(this.atmPos)}buildHud(){const t=document.createElement("style");t.textContent=`
      #crosshair {
        position: fixed; left: 50%; top: 50%;
        width: 18px; height: 18px; margin: -9px 0 0 -9px;
        pointer-events: none; z-index: 40; display: none;
      }
      #crosshair::before, #crosshair::after {
        content: ''; position: absolute; background: rgba(255,255,255,0.92);
        box-shadow: 0 0 3px rgba(0,0,0,0.85);
      }
      #crosshair::before { left: 8px; top: 0; width: 2px; height: 18px; }
      #crosshair::after { top: 8px; left: 0; width: 18px; height: 2px; }
      #crosshair.aiming { transform: scale(1.25); }
      #crosshair.aiming::before, #crosshair.aiming::after { background: #facc15; }
      #money-badge {
        position: fixed; right: 18px; bottom: 112px; z-index: 40;
        padding: 7px 12px; border-radius: 10px;
        background: rgba(15, 23, 42, 0.82); color: #4ade80;
        border: 1px solid rgba(74, 222, 128, 0.35);
        font: 700 14px/1.2 system-ui, sans-serif;
        pointer-events: none;
      }
      #weapon-badge {
        position: fixed; right: 18px; bottom: 72px; z-index: 40;
        padding: 7px 12px; border-radius: 10px;
        background: rgba(15, 23, 42, 0.78); color: #f8fafc;
        border: 1px solid rgba(255,255,255,0.16);
        font: 600 13px/1.2 system-ui, sans-serif;
        pointer-events: none; display: none;
      }
      #weapon-toast {
        position: fixed; left: 50%; top: 76px; transform: translateX(-50%);
        z-index: 45; padding: 9px 16px; border-radius: 10px;
        background: rgba(15, 23, 42, 0.9); color: #fde047;
        border: 1px solid rgba(250, 204, 21, 0.45);
        font: 600 14px/1.3 system-ui, sans-serif;
        pointer-events: none; display: none;
      }
      #interact-prompt {
        position: fixed; left: 50%; bottom: 140px; transform: translateX(-50%);
        z-index: 45; padding: 10px 18px; border-radius: 12px;
        background: rgba(15, 23, 42, 0.9); color: #facc15;
        border: 1px solid rgba(250, 204, 21, 0.5);
        font: 600 14px/1.2 system-ui, sans-serif;
        cursor: pointer; display: none;
      }
      #econ-modal {
        position: fixed; inset: 0; z-index: 65; display: none;
        align-items: center; justify-content: center;
        background: rgba(2, 6, 23, 0.72); backdrop-filter: blur(4px);
      }
    `,document.head.appendChild(t),this.crosshairEl=document.createElement("div"),this.crosshairEl.id="crosshair",document.body.appendChild(this.crosshairEl),this.moneyEl=document.createElement("div"),this.moneyEl.id="money-badge",document.body.appendChild(this.moneyEl),this.badgeEl=document.createElement("div"),this.badgeEl.id="weapon-badge",document.body.appendChild(this.badgeEl),this.toastEl=document.createElement("div"),this.toastEl.id="weapon-toast",document.body.appendChild(this.toastEl),this.toastTimer=0,this.promptEl=document.createElement("button"),this.promptEl.type="button",this.promptEl.id="interact-prompt",document.body.appendChild(this.promptEl),this.promptEl.addEventListener("click",()=>{this.isNearAtm(this.player.position)?this.openAtmMenu():this.isNearShootingRange(this.player.position)&&this.openShopMenu()}),this.modalEl=document.createElement("div"),this.modalEl.id="econ-modal",document.body.appendChild(this.modalEl)}formatKc(t){return`${Math.round(t).toLocaleString("cs-CZ")} Kč`}showToast(t,e=3.5){this.toastEl&&(this.toastEl.textContent=t,this.toastEl.style.display="block",this.toastTimer=e)}isNearAtm(t){return this.player.active&&Math.hypot(t.x-this.atmPos.x,t.z-this.atmPos.z)<4.8}isNearShootingRange(t){return this.player.active&&Math.hypot(t.x-this.rangePos.x,t.z-this.rangePos.z)<4.8}closeMenus(){this.menuOpen=!1,this.modalEl&&(this.modalEl.style.display="none")}openAtmMenu(){var l;(l=document.exitPointerLock)==null||l.call(document),this.isAiming=!1,this.isFiring=!1,this.menuOpen=!0;const t=document.createElement("div");t.style.cssText="width:min(400px,92vw);background:#0f172a;color:#f8fafc;border:1px solid rgba(56,189,248,0.4);border-radius:16px;padding:18px;font-family:system-ui,sans-serif;box-shadow:0 20px 50px rgba(0,0,0,0.6);";const e=document.createElement("div");e.textContent="Bankomat · Radnice Jaroměřice",e.style.cssText="font-size:16px;font-weight:700;color:#38bdf8;margin-bottom:6px;",t.appendChild(e);const n=document.createElement("div");n.textContent=`Aktuální hotovost: ${this.formatKc(this.money)}`,n.style.cssText="font-size:14px;color:#4ade80;font-weight:600;margin-bottom:14px;",t.appendChild(n);const s=document.createElement("div");s.textContent="Zadej částku k výběru (Kč, bez omezení):",s.style.cssText="font-size:13px;color:#cbd5e1;margin-bottom:6px;",t.appendChild(s);const o=document.createElement("input");o.type="number",o.min="1",o.step="100",o.value="2000",o.style.cssText="width:100%;box-sizing:border-box;padding:10px 12px;border-radius:10px;border:1px solid rgba(255,255,255,0.2);background:#1e293b;color:#f8fafc;font:600 15px system-ui,sans-serif;margin-bottom:10px;",t.appendChild(o);const r=document.createElement("div");r.style.cssText="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:12px;";for(const h of[500,2e3,1e4,5e4]){const d=document.createElement("button");d.type="button",d.textContent=`+${h.toLocaleString("cs-CZ")}`,d.style.cssText="padding:7px 4px;border-radius:8px;border:1px solid rgba(255,255,255,0.16);background:#1e293b;color:#e2e8f0;font:600 12px system-ui,sans-serif;cursor:pointer;",d.addEventListener("click",()=>{o.value=String((Number(o.value)||0)+h)}),r.appendChild(d)}t.appendChild(r);const a=document.createElement("button");a.type="button",a.textContent="Vybrat peníze",a.style.cssText="width:100%;padding:10px;border-radius:10px;border:none;background:#0284c7;color:#fff;font:700 14px system-ui,sans-serif;cursor:pointer;margin-bottom:8px;",a.addEventListener("click",()=>{const h=Math.max(0,Math.floor(Number(o.value)||0));h<=0||(this.money+=h,n.textContent=`Aktuální hotovost: ${this.formatKc(this.money)}`,this.updateWeaponVisibility(),this.showToast(`Vybráno ${this.formatKc(h)} z bankomatu`))}),t.appendChild(a);const c=document.createElement("button");c.type="button",c.textContent="Zavřít [Esc]",c.style.cssText="width:100%;padding:8px;border-radius:10px;border:1px solid rgba(255,255,255,0.16);background:transparent;color:#94a3b8;font:600 13px system-ui,sans-serif;cursor:pointer;",c.addEventListener("click",()=>this.closeMenus()),t.appendChild(c),this.modalEl.innerHTML="",this.modalEl.appendChild(t),this.modalEl.style.display="flex"}openShopMenu(){var e;(e=document.exitPointerLock)==null||e.call(document),this.isAiming=!1,this.isFiring=!1,this.menuOpen=!0;const t=()=>{const n=document.createElement("div");n.style.cssText="width:min(460px,94vw);background:#0f172a;color:#f8fafc;border:1px solid rgba(250,204,21,0.45);border-radius:16px;padding:18px;font-family:system-ui,sans-serif;box-shadow:0 20px 50px rgba(0,0,0,0.6);";const s=document.createElement("div");s.textContent="Střelnice · Obchod se zbraněmi",s.style.cssText="font-size:16px;font-weight:700;color:#facc15;margin-bottom:4px;",n.appendChild(s);const o=document.createElement("div");o.textContent=`Hotovost: ${this.formatKc(this.money)}  ·  Univerzální náboje: ${this.ammo} ks`,o.style.cssText="font-size:13px;font-weight:600;color:#4ade80;margin-bottom:14px;",n.appendChild(o);const r=document.createElement("div");r.textContent="Zbraně (3 varianty):",r.style.cssText="font-size:12px;font-weight:700;text-transform:uppercase;color:#94a3b8;margin-bottom:8px;",n.appendChild(r);for(const h of Object.values(rr)){const d=this.weapons.includes(h.id),p=document.createElement("div");p.style.cssText="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 10px;border-radius:10px;background:#1e293b;border:1px solid rgba(255,255,255,0.1);margin-bottom:8px;";const u=document.createElement("div");u.innerHTML=`<div style="font-weight:700;font-size:14px;">${h.name}</div><div style="font-size:12px;color:#94a3b8;">${h.desc}</div>`,p.appendChild(u);const g=document.createElement("button");g.type="button",d?(g.textContent="Zakoupeno",g.disabled=!0,g.style.cssText="padding:7px 11px;border-radius:8px;border:none;background:#14532d;color:#86efac;font:600 12px system-ui,sans-serif;"):(g.textContent=this.formatKc(h.price),g.style.cssText="padding:7px 11px;border-radius:8px;border:none;background:#eab308;color:#0f172a;font:700 12px system-ui,sans-serif;cursor:pointer;white-space:nowrap;",g.addEventListener("click",()=>{if(this.money<h.price){this.showToast("Nemáš dost peněz! Zajdi si k bankomatu u radnice.");return}this.money-=h.price,this.weapons.push(h.id),this.selectedIdx=this.weapons.length-1,this.updateWeaponVisibility(),this.showToast(`Zakoupena zbraň: ${h.name}`),t()})),p.appendChild(g),n.appendChild(p)}const a=document.createElement("div");a.textContent="Univerzální náboje (pro všechny zbraně):",a.style.cssText="font-size:12px;font-weight:700;text-transform:uppercase;color:#94a3b8;margin:12px 0 8px;",n.appendChild(a);const c=document.createElement("div");c.style.cssText="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px;";for(const h of[{count:30,price:300},{count:100,price:850},{count:300,price:2200}]){const d=document.createElement("button");d.type="button",d.innerHTML=`<div style="font-weight:700;">+${h.count} ks</div><div style="font-size:11px;color:#fde047;">${this.formatKc(h.price)}</div>`,d.style.cssText="padding:8px 6px;border-radius:10px;border:1px solid rgba(255,255,255,0.16);background:#1e293b;color:#f8fafc;font:600 13px system-ui,sans-serif;cursor:pointer;",d.addEventListener("click",()=>{if(this.money<h.price){this.showToast("Nemáš dost peněz! Zajdi si k bankomatu u radnice.");return}this.money-=h.price,this.ammo+=h.count,this.updateWeaponVisibility(),this.showToast(`Dokoupeno +${h.count} univerzálních nábojů`),t()}),c.appendChild(d)}n.appendChild(c);const l=document.createElement("button");l.type="button",l.textContent="Zavřít [Esc]",l.style.cssText="width:100%;padding:8px;border-radius:10px;border:1px solid rgba(255,255,255,0.16);background:transparent;color:#94a3b8;font:600 13px system-ui,sans-serif;cursor:pointer;",l.addEventListener("click",()=>this.closeMenus()),n.appendChild(l),this.modalEl.innerHTML="",this.modalEl.appendChild(n)};t(),this.modalEl.style.display="flex"}cycleWeapon(t=1){this.weapons.length<=1||(this.selectedIdx=(this.selectedIdx+t+this.weapons.length)%this.weapons.length,this.currentWeapon==="none"&&(this.isAiming=!1,this.isFiring=!1),this.updateWeaponVisibility())}setAiming(t){this.isAiming=t&&this.currentWeapon!=="none"&&this.player.active&&!this.menuOpen,this.crosshairEl&&this.crosshairEl.classList.toggle("aiming",this.isAiming)}setFiring(t){this.isFiring=t&&this.currentWeapon!=="none"&&this.player.active&&!this.menuOpen}updateWeaponVisibility(){const t=this.currentWeapon,e=t!=="none"&&this.player.active;for(const[n,s]of Object.entries(this.handModels))s.visible=e&&n===t;if(this.crosshairEl&&(this.crosshairEl.style.display=e?"block":"none",this.crosshairEl.classList.toggle("aiming",this.isAiming)),this.moneyEl&&(this.moneyEl.textContent=this.formatKc(this.money)),this.badgeEl)if(this.hasAnyWeapon()&&this.player.active){this.badgeEl.style.display="block";const n=rr[t];this.badgeEl.textContent=n?`${n.name} · ${this.ammo} nábojů`:`Holé ruce · ${this.ammo} nábojů`}else this.badgeEl.style.display="none"}spawnTracer(t,e){const n=t.distanceTo(e);if(n<.1)return;const s=new gn({color:16707722,transparent:!0,opacity:.9}),o=new Ht(.018,.018,n,5);o.rotateX(Math.PI/2);const r=new S(o,s);r.position.copy(t).add(e).multiplyScalar(.5),r.lookAt(e),this.scene.add(r),this.effects.push({mesh:r,life:.075,maxLife:.075})}spawnImpactSpark(t,e=!1){const n=new gn({color:e?16347926:14870768,transparent:!0,opacity:.95}),s=new S(new Ne(e?.24:.12,7,6),n);s.position.copy(t),this.scene.add(s),this.effects.push({mesh:s,life:.16,maxLife:.16,grow:2.2})}shoot(t){var o,r;const e=rr[this.currentWeapon];if(!e||!this.player.active||this.menuOpen||this.cooldown>0)return;if(this.ammo<=0){this.cooldown=.35,this.showToast("Došly náboje! Kup si univerzální náboje na Střelnici.",2.5);return}this.ammo-=1,this.cooldown=e.cooldown,this.recoilTimer=Math.min(.16,e.cooldown*.85),this.player.rightArm.rotation.x=-Math.PI*.48,this.player.mesh.updateMatrixWorld(!0);const n=new Y;this.muzzleFlash.getWorldPosition(n),this.muzzleFlash.visible=!0;const s=[];for(const a of this.cars)a.mesh&&!a.occupied&&s.push(a.mesh);for(let a=0;a<e.pellets;a++){const c=(Math.random()-.5)*e.spread*2,l=(Math.random()-.5)*e.spread*2;this.raycaster.setFromCamera(new pt(c,l),t),this.raycaster.far=160;const h=this.raycaster.intersectObjects(s,!0),d=new Y;this.raycaster.ray.at(120,d);let p=null;if(h.length>0){d.copy(h[0].point);let u=h[0].object;for(;u&&!((o=u.userData)!=null&&o.carEntity);)u=u.parent;p=((r=u==null?void 0:u.userData)==null?void 0:r.carEntity)||null}p?(p.applyBulletHit(e.damage),this.spawnImpactSpark(d,!0)):this.spawnImpactSpark(d,!1),this.spawnTracer(n,d)}this.updateWeaponVisibility()}update(t,e,n=null){var s;this.cooldown>0&&(this.cooldown=Math.max(0,this.cooldown-t)),this.recoilTimer>0?(this.recoilTimer=Math.max(0,this.recoilTimer-t),this.muzzleFlash&&(this.muzzleFlash.visible=this.recoilTimer>.08)):this.muzzleFlash&&(this.muzzleFlash.visible=!1),this.isFiring&&n&&((s=rr[this.currentWeapon])!=null&&s.auto)&&this.shoot(n),this.toastTimer>0&&(this.toastTimer=Math.max(0,this.toastTimer-t),this.toastTimer<=0&&this.toastEl&&(this.toastEl.style.display="none")),this.promptEl&&(!this.menuOpen&&this.isNearAtm(this.player.position)?(this.promptEl.textContent="Vybrat peníze z bankomatu [E]",this.promptEl.style.display="block"):!this.menuOpen&&this.isNearShootingRange(this.player.position)?(this.promptEl.textContent="Otevřít obchod Střelnice [E]",this.promptEl.style.display="block"):this.promptEl.style.display="none");for(let o=this.effects.length-1;o>=0;o--){const r=this.effects[o];r.life-=t,r.life<=0?(this.scene.remove(r.mesh),this.effects.splice(o,1)):(r.mesh.material.opacity=Math.max(0,r.life/r.maxLife),r.grow&&r.mesh.scale.addScalar(t*r.grow))}if(this.updateWeaponVisibility(),this.currentWeapon!=="none"&&this.player.active&&(this.isAiming||this.recoilTimer>0)){const o=this.recoilTimer/.16*.28;this.player.rightArm.rotation.x=-Math.PI*.48-o,this.player.yaw=e+Math.PI,this.player.mesh.rotation.y=this.player.yaw}}}const S1=document.getElementById("app"),xh=document.getElementById("status-text"),$n=document.getElementById("mode-badge"),b1=document.getElementById("speed-text"),E1=document.getElementById("coords-text"),_a=document.getElementById("map-open-btn"),$i=document.getElementById("map-modal"),Ze=document.getElementById("map-canvas"),va=document.getElementById("map-close-btn"),ri=document.getElementById("map-zoom-city"),ai=document.getElementById("map-zoom-region"),_n=document.getElementById("interior-btn"),Fe=new sd;Fe.fog=new Er(13098216,48e-5);const Rn=new Sn(60,window.innerWidth/window.innerHeight,.25,3500),tn=new Lg({antialias:!0});tn.setSize(window.innerWidth,window.innerHeight);tn.setPixelRatio(Math.min(window.devicePixelRatio,2));tn.shadowMap.enabled=!0;tn.shadowMap.type=Th;tn.toneMapping=Ch;tn.toneMappingExposure=1.05;tn.outputColorSpace=ve;S1.appendChild(tn.domElement);const T1=new Y(140,145,110).normalize(),yd=new S(new Ne(2800,32,20),new ui({side:Qe,depthWrite:!1,uniforms:{uSunDir:{value:T1}},vertexShader:`
      varying vec3 vWorldDir;
      void main() {
        vWorldDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uSunDir;
      varying vec3 vWorldDir;
      void main() {
        vec3 d = normalize(vWorldDir);
        float h = clamp(d.y, 0.0, 1.0);
        vec3 zenith = vec3(0.28, 0.54, 0.82);
        vec3 horizon = vec3(0.80, 0.88, 0.93);
        vec3 col = mix(horizon, zenith, pow(h, 0.55));
        float sunAmt = max(dot(d, uSunDir), 0.0);
        col += vec3(1.0, 0.92, 0.74) * pow(sunAmt, 14.0) * 0.28;
        col += vec3(1.0, 0.97, 0.88) * smoothstep(0.9985, 0.9998, sunAmt) * 0.9;
        gl_FragColor = vec4(col, 1.0);
      }
    `}));Fe.add(yd);const A1=new pd(14412542,7037005,.95);Fe.add(A1);const xn=new gd(16773590,1.85);xn.position.set(140,145,110);xn.castShadow=!0;xn.shadow.mapSize.set(2048,2048);xn.shadow.camera.near=20;xn.shadow.camera.far=900;xn.shadow.bias=-4e-4;xn.shadow.normalBias=.03;const Rr=260;xn.shadow.camera.left=-Rr;xn.shadow.camera.right=Rr;xn.shadow.camera.top=Rr;xn.shadow.camera.bottom=-Rr;Fe.add(xn);Fe.add(xn.target);const Ge=new Tx,mn=new Md(25),Nt=new v1(Fe,Ge,mn),xc=new Ki(Fe,Ge,mn,{model:"up",x:205.8,z:13,heading:Math.PI/2}),_h=Ve(15.89738,49.09417),C1=new Ki(Fe,Ge,mn,{model:"roomster",x:_h.x,z:_h.z,heading:Math.PI/2}),Kn=[xc,C1];Nt.setCars(Kn);const vh=[14427686,2450411,4674921,13358561,1483594,15381256,16317180,16347926],R1=[{x:197.2,z:-9,h:-Math.PI/2},{x:197.2,z:-3.5,h:-Math.PI/2},{x:197.2,z:2,h:-Math.PI/2},{x:197.2,z:7.5,h:-Math.PI/2},{x:197.2,z:13,h:-Math.PI/2},{x:197.2,z:18.5,h:-Math.PI/2},{x:197.2,z:24,h:-Math.PI/2},{x:205.8,z:-9,h:Math.PI/2},{x:205.8,z:-3.5,h:Math.PI/2},{x:205.8,z:2,h:Math.PI/2},{x:205.8,z:7.5,h:Math.PI/2},{x:205.8,z:18.5,h:Math.PI/2},{x:205.8,z:24,h:Math.PI/2}];R1.forEach((i,t)=>{const e=t%3===1,n=vh[t%vh.length],s=new Ki(Fe,Ge,mn,{model:e?"roomster":"up",color:n,x:i.x,z:i.z,heading:i.h+(t%2===0?.03:-.02)});Kn.push(s)});let Jt=null;const Be=new y1(Fe,Ge,Nt,Kn,mn),fi=new Set;let Pi=.2,Hs=.35,En=11,ho=.35,kc=0,Mr=.72,_c=125,Hc=!1;const zi=Ve(ks.kostel.lon,ks.kostel.lat),wo=Jx();Nt.setIndoorCollisionWorld(wo.collisionWorld);let Je=!1,Sd=.2,bd=11;function Gc(){Je||Jt||(Nt.position.clone(),Sd=Pi,bd=En,Je=!0,Nt.indoorMode=!0,Nt.flying=!1,Nt.velocityY=0,Nt.onGround=!0,Fe.remove(Nt.mesh),wo.scene.add(Nt.mesh),Nt.position.copy(wo.spawnPos),Nt.mesh.position.copy(Nt.position),Pi=-Math.PI/2,Hs=.22,En=7.5)}function Pr(){Je&&(Je=!1,Nt.indoorMode=!1,wo.scene.remove(Nt.mesh),Fe.add(Nt.mesh),Nt.position.set(zi.x-24,0,zi.z),Nt.velocityY=0,Nt.onGround=!0,Nt.snapToTerrain(),Pi=Sd,En=bd)}_n==null||_n.addEventListener("click",()=>{Je?Pr():Gc()});let He=null,ye=null,bi=!1,Ao=!1,Te=null,Ma=0;const Ls=document.createElement("div");Ls.style.cssText="position:fixed;inset:0;z-index:60;display:none;align-items:center;justify-content:center;background:rgba(2,6,23,0.68);backdrop-filter:blur(4px);";document.body.appendChild(Ls);const Ii=document.createElement("button");Ii.type="button";Ii.textContent="Nastoupit do autobusu [E]";Ii.style.cssText="position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:45;display:none;padding:10px 18px;border-radius:12px;background:rgba(15,23,42,0.9);color:#fde047;border:1px solid rgba(250,204,21,0.5);font:600 14px/1.2 system-ui,sans-serif;cursor:pointer;";document.body.appendChild(Ii);Ii.addEventListener("click",()=>Ed());function vc(){Ao=!1,Ls.style.display="none"}function Ed(){var h;if(!ye||ye.isShuttleRiding()||Jt)return;(h=document.exitPointerLock)==null||h.call(document),Ao=!0;const i=[{key:"blatnice",label:"Blatnice"},{key:"bohusice",label:"Bohušice"},{key:"bonov",label:"Boňov"},{key:"lesunky",label:"Lesůňky"},{key:"lukov",label:"Lukov"},{key:"ohrazenice",label:"Ohrazenice"},{key:"popovice",label:"Popovice"},{key:"prilozany",label:"Příložany"},{key:"pristpo",label:"Příštpo"},{key:"ratiborice",label:"Ratibořice"},{key:"vacenovice",label:"Vacenovice"}],t=document.createElement("div");t.style.cssText="width:min(420px,92vw);background:#0f172a;color:#f8fafc;border:1px solid rgba(255,255,255,0.18);border-radius:16px;padding:18px;font-family:system-ui,sans-serif;box-shadow:0 20px 50px rgba(0,0,0,0.55);";const e=document.createElement("div");e.textContent="Autobusová linka · Vyber cílovou obec (3 Kč/km)",e.style.cssText="font-size:15px;font-weight:700;margin-bottom:4px;color:#facc15;",t.appendChild(e);const n=document.createElement("div");n.textContent=`Hotovost: ${Be.formatKc(Be.money)}`,n.style.cssText="font-size:13px;font-weight:600;color:#4ade80;margin-bottom:12px;",t.appendChild(n);const s=document.createElement("div");s.style.cssText="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px;";const o=(d,p,u,g)=>{var x;if(Be.money<g){Be.showToast(`Nemáš dost peněz na jízdenku (${g} Kč)! Zajdi k bankomatu.`);return}Be.money-=g,Be.updateWeaponVisibility(),Be.showToast(`Jízdenka ${u}: -${g} Kč`),vc(),Nt.setActive(!1),Nt.flying=!1,kc=0,Mr=.72,ho=((x=ye.shuttleBus)==null?void 0:x.heading)??0,En=Math.max(En,14),ye.startShuttleTrip(d,p,u,m=>{Nt.position.set(m.x+2.8,m.y,m.z),Nt.snapToTerrain(),Nt.setActive(!0),$n.textContent="Chůze"})};for(const d of i){const p=ks[d.key];if(!p)continue;const{x:u,z:g}=Ve(p.lon,p.lat),x=ye.estimateShuttleDistance(u,g)/1e3,m=Math.max(1,Math.round(x*3)),f=document.createElement("button");f.type="button",f.innerHTML=`<div style="font-weight:700;">${d.label}</div><div style="font-size:11px;color:#fde047;">${x.toFixed(1)} km · ${m} Kč</div>`,f.style.cssText="padding:8px 10px;border-radius:10px;border:1px solid rgba(255,255,255,0.14);background:#1e293b;color:#f8fafc;font:600 13px/1.25 system-ui,sans-serif;cursor:pointer;text-align:left;",f.addEventListener("click",()=>o(u,g,d.label,m)),s.appendChild(f)}t.appendChild(s);const r=ye.estimateShuttleDistance(-72.5,-238.5)/1e3,a=r<.05?0:Math.max(1,Math.round(r*3)),c=document.createElement("button");c.type="button",c.textContent=a>0?`Zpět na Autobusové nádraží (${r.toFixed(1)} km · ${a} Kč)`:"Zpět na Autobusové nádraží Jaroměřice",c.style.cssText="width:100%;padding:9px 12px;border-radius:10px;border:1px solid rgba(56,189,248,0.45);background:#0c4a6e;color:#e0f2fe;font:600 13px/1.2 system-ui,sans-serif;cursor:pointer;margin-bottom:8px;",c.addEventListener("click",()=>o(-72.5,-238.5,"Autobusové nádraží",a)),t.appendChild(c);const l=document.createElement("button");l.type="button",l.textContent="Zavřít [Esc]",l.style.cssText="width:100%;padding:8px 12px;border-radius:10px;border:1px solid rgba(255,255,255,0.14);background:transparent;color:#94a3b8;font:600 13px/1.2 system-ui,sans-serif;cursor:pointer;",l.addEventListener("click",vc),t.appendChild(l),Ls.innerHTML="",Ls.appendChild(t),Ls.style.display="flex"}const De={cx:40,cz:30,scale:.42},Mh=(i,t)=>{Je&&Pr();const e=!!Jt,n=e?Jt.position:Nt.position;let s=He!=null&&He.findRoadPath?He.findRoadPath(n.x,n.z,i,t):[];!s||s.length===0?s=[{x:n.x,z:n.z}]:Math.hypot(s[0].x-n.x,s[0].z-n.z)>2&&s.unshift({x:n.x,z:n.z});const o=s[s.length-1];if(Math.hypot(o.x-i,o.z-t)>2.5&&s.push({x:i,z:t}),s.length<2)return;const r=[0];let a=0;for(let d=1;d<s.length;d++)a+=Math.hypot(s[d].x-s[d-1].x,s[d].z-s[d-1].z),r.push(a);if(a<3){e?(Jt.position.set(i,0,t),Jt.snapToTerrain()):(Nt.position.set(i,0,t),Nt.snapToTerrain());return}const c=s[1].x-s[0].x,l=s[1].z-s[0].z,h=Math.atan2(-c,-l);ho=h,e?Jt.speed=0:(Nt.flying=!1,Nt.velocityY=0),Te={routePts:s,cumDist:r,totalDist:a,time:0,duration:Math.max(2.2,Math.min(9,a/320)),isCar:e,heading:h,speed:0}},Td=()=>{const i=new Set(["bonov","ohrazenice","popovice","prilozany","ratiborice","vacenovice"]),t=new Set(["blatnice","bohusice","lesunky","lukov","pristpo"]),e=[];for(const[n,s]of Object.entries(ks)){const{x:o,z:r}=Ve(s.lon,s.lat),a=t.has(n)?"village":i.has(n)?"district":"landmark";e.push({key:n,label:s.label.replace(" Jaroměřice nad Rokytnou",""),x:o,z:r,cat:a})}return e.push({key:"sportovni_areal",label:"Sportovní areál",x:-351,z:8.5,cat:"landmark"}),e.push({key:"autobusove_nadrazi",label:"Autobusové nádraží",x:-74,z:-188,cat:"landmark"}),e.push({key:"bankomat",label:"Bankomat (Radnice)",x:203.8,z:47.2,cat:"landmark"}),e.push({key:"strelnice",label:"Střelnice (Obchod)",x:332.8,z:228.8,cat:"landmark"}),e.push({key:"auto",label:"Auto",x:xc.position.x,z:xc.position.z,cat:"landmark"}),e},yo=()=>{if(!bi||!Ze)return;const i=Ze.getBoundingClientRect(),t=Math.min(2,window.devicePixelRatio||1),e=Math.max(300,Math.round(i.width)),n=Math.max(240,Math.round(i.height));(Ze.width!==e*t||Ze.height!==n*t)&&(Ze.width=e*t,Ze.height=n*t);const s=Ze.getContext("2d");s.setTransform(t,0,0,t,0,0),s.fillStyle="#0f172a",s.fillRect(0,0,e,n);const o=(d,p)=>({sx:e*.5+(d-De.cx)*De.scale,sy:n*.5+(p-De.cz)*De.scale});if(He!=null&&He.parkPolys){s.fillStyle="rgba(21, 128, 61, 0.42)";for(const d of He.parkPolys)d.length<3||(s.beginPath(),d.forEach((p,u)=>{const{sx:g,sy:x}=o(p.x,p.z);u===0?s.moveTo(g,x):s.lineTo(g,x)}),s.closePath(),s.fill())}if(He!=null&&He.waterPaths){s.strokeStyle="#0284c7",s.lineCap="round",s.lineJoin="round";for(const d of He.waterPaths)d.pts.length<2||(s.lineWidth=Math.max(1.5,d.width*De.scale*.7),s.beginPath(),d.pts.forEach((p,u)=>{const{sx:g,sy:x}=o(p.x,p.z);u===0?s.moveTo(g,x):s.lineTo(g,x)}),s.stroke())}if(He!=null&&He.roadPaths){s.strokeStyle="#64748b",s.lineCap="round",s.lineJoin="round",s.lineWidth=Math.max(1,5.5*De.scale);for(const d of He.roadPaths)d.length<2||(s.beginPath(),d.forEach((p,u)=>{const{sx:g,sy:x}=o(p.x,p.z);u===0?s.moveTo(g,x):s.lineTo(g,x)}),s.stroke())}const r=Td(),a={landmark:"#facc15",district:"#4ade80",village:"#38bdf8"};s.font="600 11px system-ui, sans-serif",s.textBaseline="middle";for(const d of r){const{sx:p,sy:u}=o(d.x,d.z);if(p<-40||p>e+40||u<-20||u>n+20)continue;s.fillStyle=a[d.cat],s.beginPath(),s.arc(p,u,5.5,0,Math.PI*2),s.fill(),s.strokeStyle="#0f172a",s.lineWidth=1.5,s.stroke();const g=s.measureText(d.label).width;s.fillStyle="rgba(15, 23, 42, 0.84)",s.fillRect(p+8,u-8,g+8,16),s.fillStyle="#f8fafc",s.fillText(d.label,p+12,u)}const c=Jt?Jt.position:Nt.position,{sx:l,sy:h}=o(c.x,c.z);s.fillStyle="#ef4444",s.beginPath(),s.arc(l,h,6.5,0,Math.PI*2),s.fill(),s.strokeStyle="#ffffff",s.lineWidth=2,s.stroke()},Ad=i=>{i==="region"?(De.cx=-100,De.cz=200,De.scale=.068,ai==null||ai.classList.add("active"),ri==null||ri.classList.remove("active")):(De.cx=40,De.cz=30,De.scale=.42,ri==null||ri.classList.add("active"),ai==null||ai.classList.remove("active")),yo()},ts=(i=null)=>{var t;bi=i!==null?i:!bi,$i==null||$i.classList.toggle("hidden",!bi),bi&&(fi.clear(),(t=document.exitPointerLock)==null||t.call(document),yo(),requestAnimationFrame(yo))};_a==null||_a.addEventListener("click",()=>ts(!0));va==null||va.addEventListener("click",()=>ts(!1));ri==null||ri.addEventListener("click",()=>Ad("city"));ai==null||ai.addEventListener("click",()=>Ad("region"));$i==null||$i.addEventListener("click",i=>{i.target===$i&&ts(!1)});let Wn=null;Ze==null||Ze.addEventListener("pointerdown",i=>{var t;Wn={x:i.clientX,y:i.clientY,cx:De.cx,cz:De.cz,moved:!1},(t=Ze.setPointerCapture)==null||t.call(Ze,i.pointerId)});Ze==null||Ze.addEventListener("pointermove",i=>{if(!Wn)return;const t=i.clientX-Wn.x,e=i.clientY-Wn.y;Math.hypot(t,e)>4&&(Wn.moved=!0),De.cx=Wn.cx-t/De.scale,De.cz=Wn.cz-e/De.scale,yo()});Ze==null||Ze.addEventListener("pointerup",i=>{if(!Wn)return;const t=!Wn.moved;if(Wn=null,!t)return;const e=Ze.getBoundingClientRect(),n=i.clientX-e.left,s=i.clientY-e.top,o=e.width,r=e.height,a=Td();let c=null,l=16;for(const p of a){const u=o*.5+(p.x-De.cx)*De.scale,g=r*.5+(p.z-De.cz)*De.scale,x=Math.hypot(n-u,s-g);x<l&&(l=x,c=p)}if(c){const p=c.key==="auto"?2.5:18;Mh(c.x,c.z+p),ts(!1);return}const h=De.cx+(n-o*.5)/De.scale,d=De.cz+(s-r*.5)/De.scale;Mh(h,d),ts(!1)});Ze==null||Ze.addEventListener("wheel",i=>{i.preventDefault();const t=i.deltaY<0?1.18:1/1.18;De.scale=Math.max(.03,Math.min(2.5,De.scale*t)),yo()},{passive:!1});window.addEventListener("keydown",i=>{if(i.code==="Space"&&!i.repeat&&Nt.active){const t=performance.now();if(t-Ma<320){const e=Nt.toggleFly();$n.textContent=e?"Létání":"Chůze",Ma=0}else Ma=t}fi.add(i.code),i.code==="KeyE"&&(Je?Pr():Be.isNearAtm(Nt.position)&&!Jt&&!(ye!=null&&ye.isShuttleRiding())?Be.openAtmMenu():Be.isNearShootingRange(Nt.position)&&!Jt&&!(ye!=null&&ye.isShuttleRiding())?Be.openShopMenu():ye!=null&&ye.isNearShuttleBus(Nt.position)&&!Jt&&!ye.isShuttleRiding()?Ed():!Cd()&&!Jt&&Math.hypot(Nt.position.x-zi.x,Nt.position.z-zi.z)<26&&Gc()),i.code==="KeyT"&&(Ge.enabled=!Ge.enabled,Ge.updateGeometry(),Nt.snapToTerrain(),Kn.forEach(t=>t.snapToTerrain())),i.code==="KeyO"&&(He!=null&&He.toggleOrtofotoRoofs)&&He.toggleOrtofotoRoofs(),i.code==="KeyM"&&ts(),i.code==="Escape"&&(bi&&ts(!1),Ao&&vc(),Be.menuOpen&&Be.closeMenus())});window.addEventListener("keyup",i=>fi.delete(i.code));tn.domElement.addEventListener("click",()=>{var i,t;document.pointerLockElement!==tn.domElement&&((t=(i=tn.domElement).requestPointerLock)==null||t.call(i))});tn.domElement.addEventListener("contextmenu",i=>i.preventDefault());window.addEventListener("mousedown",i=>{bi||Ao||Be.menuOpen||(i.button===1?(i.preventDefault(),Hc=!0):i.button===0&&document.pointerLockElement===tn.domElement?!Jt&&!Je&&(Be.setFiring(!0),Be.shoot(Rn)):i.button===2&&!Jt&&!Je&&Be.setAiming(!0))});window.addEventListener("mouseup",i=>{i.button===1?Hc=!1:i.button===0?Be.setFiring(!1):i.button===2&&Be.setAiming(!1)});window.addEventListener("mousemove",i=>{(document.pointerLockElement===tn.domElement||Hc)&&(ye!=null&&ye.isShuttleRiding()?(kc-=i.movementX*.004,Mr=Math.max(.12,Math.min(1.42,Mr+i.movementY*.0035))):(Pi-=i.movementX*.0028,Hs=Math.max(.08,Math.min(1.35,Hs+i.movementY*.0025))))});window.addEventListener("wheel",i=>{if(ye!=null&&ye.isShuttleRiding()){_c=Math.max(12,Math.min(280,_c+i.deltaY*.08));return}if(!bi&&!Jt&&!Je&&Be.hasAnyWeapon()&&!i.ctrlKey){Be.cycleWeapon(i.deltaY>0?1:-1);return}En=Math.max(4,Math.min(45,En+i.deltaY*.01))},{passive:!0});window.addEventListener("resize",()=>{Rn.aspect=window.innerWidth/window.innerHeight,Rn.updateProjectionMatrix(),tn.setSize(window.innerWidth,window.innerHeight)});function Cd(){if(Jt)return Jt.occupied=!1,Nt.position.set(Jt.position.x+2.4,Jt.position.y,Jt.position.z),Nt.setActive(!0),Jt=null,$n.textContent=Nt.flying?"Létání":"Chůze",$n.classList.remove("driving"),!0;{let i=null,t=5.5;for(const e of Kn){if(e.exploded)continue;const n=Nt.position.distanceTo(e.position);n<t&&(t=n,i=e)}if(i)return i.occupied=!0,i.takenByPlayer=!0,Jt=i,Nt.setActive(!1),$n.textContent=i.modelType==="bus"?"Autobus":i.modelType==="roomster"?"Roomster":"VW up!",$n.classList.add("driving"),!0}return!1}const Mn=document.getElementById("touch-joystick"),wr=document.getElementById("touch-knob"),bn=document.getElementById("btn-touch-fly"),ar=document.getElementById("btn-touch-sprint"),In=document.getElementById("btn-touch-down"),so=document.getElementById("btn-touch-action"),uo=document.getElementById("btn-touch-repair"),ao=document.getElementById("btn-touch-jump");let So=null;const Rd=(i,t)=>{if(!Mn||!wr)return;const e=Mn.getBoundingClientRect(),n=e.left+e.width*.5,s=e.top+e.height*.5,o=e.width*.38;let r=i-n,a=t-s;const c=Math.hypot(r,a);c>o&&(r=r/c*o,a=a/c*o),wr.style.transform=`translate(${r}px, ${a}px)`;const l=r/o,h=-a/o;Nt.touchMoveX=l,Nt.touchMoveY=h,Jt&&(Jt.touchSteer=-l,Jt.touchThrottle=h)},Pd=()=>{So=null,wr&&(wr.style.transform="translate(0px, 0px)"),Nt.touchMoveX=0,Nt.touchMoveY=0,Jt&&(Jt.touchSteer=0,Jt.touchThrottle=0)};Mn==null||Mn.addEventListener("touchstart",i=>{if(i.preventDefault(),So===null&&i.changedTouches.length>0){const t=i.changedTouches[0];So=t.identifier,Rd(t.clientX,t.clientY)}},{passive:!1});Mn==null||Mn.addEventListener("touchmove",i=>{i.preventDefault();for(const t of i.changedTouches)if(t.identifier===So){Rd(t.clientX,t.clientY);break}},{passive:!1});Mn==null||Mn.addEventListener("touchend",i=>{for(const t of i.changedTouches)t.identifier===So&&Pd()});Mn==null||Mn.addEventListener("touchcancel",Pd);let zs=null,Mc=0,wc=0,fo=0;tn.domElement.addEventListener("touchstart",i=>{if(i.touches.length===1&&zs===null){const t=i.touches[0];zs=t.identifier,Mc=t.clientX,wc=t.clientY}else i.touches.length===2&&(zs=null,fo=Math.hypot(i.touches[0].clientX-i.touches[1].clientX,i.touches[0].clientY-i.touches[1].clientY))},{passive:!0});tn.domElement.addEventListener("touchmove",i=>{if(i.touches.length===1&&zs!==null){const t=i.touches[0];t.identifier===zs&&(Pi-=(t.clientX-Mc)*.0055,Hs=Math.max(.08,Math.min(1.35,Hs+(t.clientY-wc)*.0045)),Mc=t.clientX,wc=t.clientY)}else if(i.touches.length===2){const t=Math.hypot(i.touches[0].clientX-i.touches[1].clientX,i.touches[0].clientY-i.touches[1].clientY);fo>0&&(En=Math.max(4,Math.min(45,En-(t-fo)*.08))),fo=t}},{passive:!0});tn.domElement.addEventListener("touchend",i=>{i.touches.length===0&&(zs=null,fo=0)});const Id=(i,t)=>{if(!i)return;i.addEventListener("pointerdown",n=>{n.preventDefault(),fi.add(t),i.classList.add("is-active")});const e=()=>{fi.delete(t),i.classList.remove("is-active")};i.addEventListener("pointerup",e),i.addEventListener("pointercancel",e),i.addEventListener("pointerleave",e)};Id(ao,"Space");Id(In,"KeyC");let cr=!1;ar==null||ar.addEventListener("click",()=>{cr=!cr,cr?fi.add("ShiftLeft"):fi.delete("ShiftLeft"),ar.classList.toggle("is-active",cr)});bn==null||bn.addEventListener("click",()=>{if(!Nt.active)return;const i=Nt.toggleFly();$n.textContent=i?"Létání":"Chůze",bn.classList.toggle("is-active",i),In==null||In.classList.toggle("hidden",!i)});so==null||so.addEventListener("click",()=>{Je?Pr():!Cd()&&!Jt&&Math.hypot(Nt.position.x-zi.x,Nt.position.z-zi.z)<26&&Gc(),Jt?(so.textContent="Vystoupit",bn==null||bn.classList.add("hidden"),In==null||In.classList.add("hidden"),ao&&(ao.textContent="Brzda")):(so.textContent="Auto [E]",bn==null||bn.classList.remove("hidden"),In==null||In.classList.toggle("hidden",!Nt.flying),ao&&(ao.textContent="Skok"))});uo==null||uo.addEventListener("click",()=>{Jt==null||Jt.repair()});const wa=document.getElementById("loading-screen"),wh=document.getElementById("loading-bar"),yh=document.getElementById("loading-status");function lr(i,t){wh&&(wh.style.width=`${i}%`),yh&&t&&(yh.textContent=t)}function P1(){wa&&(wa.style.opacity="0",setTimeout(()=>{wa.style.display="none"},460))}async function I1(){try{lr(20,"Načítám výškopisný terén (ČÚZK DEM)…");const i=await Ge.loadOptionalDem("/terrain.json"),t=Ge.createMesh(12e3,480);Fe.add(t),lr(45,"Načítám budovy, silnice a řeku (map.geojson)…");const e=await s1(Fe,Ge,mn);He=e,Nt.setLandmarkGroup(e.landmarkGroup),Nt.setRoofMeshes(e.roofMeshes),Nt.setGroundMeshes(e.roadMeshes),lr(75,"Stavím park, náměstí, dopravu a linkové autobusy…"),ye=new w1(Fe,Ge,mn,e.roadPaths,Kn,96,e.busRoute,e.findRoadPath);const n=_1(Fe,Ge,mn),s=Zx(Fe,Ge,mn),o=$x(Fe,Ge);if(o!=null&&o.slots){const c=[14427686,2450411,16317180,1483594,9741240,16347926,1976635,15381256];o.slots.forEach((l,h)=>{if(h%3===1)return;const d=new Ki(Fe,Ge,mn,{model:h%2===0?"up":"roomster",color:c[h%c.length],x:l.x,z:l.z,heading:l.h+(h%2===0?.03:-.02)});Kn.push(d)})}Nt.setGroundMeshes([...e.roadMeshes||[],...(n==null?void 0:n.walkMeshes)||[],...s||[],...o!=null&&o.groundMesh?[o.groundMesh]:[]]),Qx(Fe,Ge,mn),qx(Fe,Ge,mn),jx(Fe,Ge,mn),Kx(Fe,Ge,mn);const r=Yx(Fe,Ge);Fe.add(mc("Hora Ebott",r.pos.x,r.baseY+r.peakH+5,r.pos.z));const a=i?"ČÚZK DEM":"údolí Rokytné";xh.textContent=`Načteno (${e.sourceName}): ${e.buildingCount} budov, ${e.roadCount} cest, ${e.landmarkCount} dominant (${a})`}catch(i){xh.textContent=`Chyba načtení mapy: ${i.message}`}finally{Nt.snapToTerrain(),Be.refreshPositions(),Kn.forEach(i=>i.snapToTerrain()),lr(100,"Svět připraven!"),setTimeout(P1,250)}}I1();const L1=new yx,ya=new Fc,Sh=new Y,bh=new Y;function Ld(){requestAnimationFrame(Ld);const i=Math.min(.05,L1.getDelta());let t=0;if(Te){Te.time+=i;const w=Math.min(1,Te.time/Te.duration),z=w*w*(3-2*w)*Te.totalDist;let D=0;for(;D<Te.cumDist.length-2&&Te.cumDist[D+1]<z;)D++;const F=Te.cumDist[D],B=Te.cumDist[D+1],k=Math.max(.01,B-F),q=Math.max(0,Math.min(1,(z-F)/k)),W=Te.routePts[D],ct=Te.routePts[D+1],it=ct.x-W.x,Mt=ct.z-W.z,St=it/k,xt=Mt/k,$=Te.isCar?1.5:0,et=W.x+it*q-xt*$,ot=W.z+Mt*q+St*$,rt=Ge.getSurfaceHeight(et,ot)+(Te.isCar?.24:.03);Te.heading=Math.atan2(-St,-xt);const _t=6*w*(1-w);if(Te.speed=Te.totalDist/Te.duration*_t,t=Te.speed,Te.isCar&&Jt){Jt.position.set(et,rt,ot),Jt.heading=Te.heading,Jt.mesh.position.copy(Jt.position),Jt.mesh.rotation.order="YXZ",Jt.mesh.rotation.y=Te.heading;const wt=Ge.getSurfaceHeight(et+St*1.5,ot+xt*1.5)+.24;Jt.mesh.rotation.x=Math.atan2(wt-rt,1.5);for(const mt of Jt.wheels)mt.rotation.x-=Math.min(45,Te.speed)*i*3}else{Nt.position.set(et,rt,ot),Nt.yaw=Te.heading+Math.PI,Nt.walkPhase+=i*18;const wt=Math.sin(Nt.walkPhase)*.55;Nt.leftLeg.rotation.x=wt,Nt.rightLeg.rotation.x=-wt,Nt.leftArm.rotation.x=-wt*.85,Nt.rightArm.rotation.x=wt*.85,Nt.mesh.position.copy(Nt.position),Nt.mesh.rotation.y=Nt.yaw}if(w>=1){const wt=Te.isCar;Te=null,wt&&Jt?Jt.snapToTerrain():Nt.snapToTerrain()}}else t=Nt.update(i,fi,Pi);Je&&(Nt.flying=!1,Nt.position.y<0&&(Nt.position.y=0),Nt.position.x=Math.max(-13.5,Math.min(20,Nt.position.x)),Nt.position.z=Math.max(-11.5,Math.min(11.5,Nt.position.z)),Nt.mesh.position.copy(Nt.position),En=Math.min(En,13.5)),ye&&!Je&&ye.update(i),Je||M1(Kn),Be.update(i,Pi,Rn);let e=0;for(const w of Kn){if(Te&&Te.isCar&&w===Jt){e=Te.speed;continue}const E=w.update(i,fi);w===Jt&&(e=E)}const n=!!(ye!=null&&ye.isShuttleRiding()),s=!!Te,o=n?ye.shuttleBus.position:Jt?Jt.position:Nt.position,r=n?ye.shuttleBus.speed:Jt?e:t,a=Be.isAiming&&!Jt&&!n&&!s&&!Je&&Be.currentWeapon!=="none",c=a?48:n||s?52:60;Math.abs(Rn.fov-c)>.1&&(Rn.fov+=(c-Rn.fov)*Math.min(1,i*12),Rn.updateProjectionMatrix());const l=!Jt&&!n&&!s&&!Je&&Be.currentWeapon!=="none",h=o.y+(n||s?1.5:(Jt==null?void 0:Jt.modelType)==="bus"?2.2:Jt?1.6:l?2.28:1.7);if(n||s){let E=(n?ye.shuttleBus.heading:Te.heading)+kc-ho;for(;E>Math.PI;)E-=Math.PI*2;for(;E<-Math.PI;)E+=Math.PI*2;ho+=E*Math.min(1,i*4.5)}const d=n||s?ho:Pi,p=n?Mr:s?.58:Hs,u=Math.sin(d)*Math.cos(p),g=Math.sin(p),x=Math.cos(d)*Math.cos(p);let m=n?_c:s?Te.isCar?82:46:a?Math.min(En,3.1):En;if(!Je&&!n&&!s){if(He!=null&&He.landmarkGroup){bh.set(u,g,x);for(const w of[0,-.35]){Sh.set(o.x,h+w,o.z),ya.set(Sh,bh),ya.far=m;const E=ya.intersectObjects(He.landmarkGroup.children,!0);E.length>0&&(m=Math.min(m,Math.max(.25,E[0].distance-.38)))}}for(let w=.25;w<=m;w+=.25){const E=o.x+u*w,z=h+g*w,D=o.z+x*w;if(mn.resolveCircle(E,D,.42,z).collided){m=Math.min(m,Math.max(.25,w-.35));break}}}!Jt&&(Nt!=null&&Nt.mesh)&&(Nt.mesh.visible=m>=.55);const f=Math.cos(d),v=-Math.sin(d),M=a?.55:0,_=o.x+f*M,T=o.z+v*M,b=_+u*m;let C=h+g*m;const R=T+x*m;if(!Je){const w=Ge.getSurfaceHeight(b,R)+.45;C<w&&(C=w)}if(Rn.position.set(b,C,R),Rn.lookAt(_,h,T),yd.position.copy(Rn.position),xn.position.set(o.x+140,o.y+145,o.z+110),xn.target.position.copy(o),Je)$n.textContent="Kostel sv. Markéty",_n==null||_n.classList.remove("hidden"),_n&&(_n.textContent="Odejít z kostela [E]"),Ii.style.display="none";else if(n)$n.textContent=`Autobus → ${ye.shuttleBus.destLabel}`,Ii.style.display="none",_n==null||_n.classList.add("hidden");else{Jt||($n.textContent=Nt.flying?"Létání":"Chůze");const w=!Jt&&!Ao&&(ye==null?void 0:ye.isNearShuttleBus(Nt.position));Ii.style.display=w?"block":"none";const E=!Jt&&!w&&Math.hypot(Nt.position.x-zi.x,Nt.position.z-zi.z)<26;_n&&(_n.classList.toggle("hidden",!E),E&&(_n.textContent="Vstoupit do kostela [E]"))}b1.textContent=`${Math.round(r*3.6)} km/h`,uo&&uo.classList.toggle("hidden",!(Jt&&Jt.health<99)),In&&!Jt&&(In.classList.toggle("hidden",!Nt.flying),bn==null||bn.classList.toggle("is-active",Nt.flying));const y=vd(o.x,o.z);E1.textContent=`${y.lat.toFixed(5)}° N, ${y.lon.toFixed(5)}° E`,tn.render(Je?wo.scene:Fe,Rn)}Ld();
