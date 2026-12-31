(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const yc="170",Ud=0,$c=1,Nd=2,Ah=1,Ch=2,oi=3,zi=0,Qe=1,ye=2,Ti=0,Rs=1,Kc=2,jc=3,Jc=4,Od=5,Zi=100,Fd=101,Bd=102,kd=103,Hd=104,Gd=200,Vd=201,Wd=202,Xd=203,Sa=204,ba=205,Yd=206,Zd=207,qd=208,$d=209,Kd=210,jd=211,Jd=212,Qd=213,tu=214,Ea=0,Ta=1,Aa=2,Us=3,Ca=4,Ra=5,Pa=6,Ia=7,Rh=0,eu=1,nu=2,Ai=0,iu=1,su=2,ou=3,Ph=4,ru=5,au=6,cu=7,Ih=300,Ns=301,Os=302,La=303,za=304,yr=306,Ke=1e3,yi=1001,Da=1002,Tn=1003,lu=1004,Po=1005,Yn=1006,Lr=1007,$i=1008,di=1009,Lh=1010,zh=1011,po=1012,Sc=1013,ji=1014,Zn=1015,bo=1016,bc=1017,Ec=1018,Fs=1020,Dh=35902,Uh=1021,Nh=1022,Hn=1023,Oh=1024,Fh=1025,Ps=1026,Bs=1027,Tc=1028,Ac=1029,Bh=1030,Cc=1031,Rc=1033,hr=33776,dr=33777,ur=33778,fr=33779,Ua=35840,Na=35841,Oa=35842,Fa=35843,Ba=36196,ka=37492,Ha=37496,Ga=37808,Va=37809,Wa=37810,Xa=37811,Ya=37812,Za=37813,qa=37814,$a=37815,Ka=37816,ja=37817,Ja=37818,Qa=37819,tc=37820,ec=37821,pr=36492,nc=36494,ic=36495,kh=36283,sc=36284,oc=36285,rc=36286,hu=3200,du=3201,Hh=0,uu=1,wi="",ve="srgb",Gs="srgb-linear",Sr="linear",ze="srgb",ss=7680,Qc=519,fu=512,pu=513,mu=514,Gh=515,gu=516,xu=517,_u=518,vu=519,ac=35044,tl="300 es",ci=2e3,gr=2001;class Vs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zr=Math.PI/180,cc=180/Math.PI;function li(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function ln(i,t,e){return Math.max(t,Math.min(e,i))}function Mu(i,t){return(i%t+t)%t}function Dr(i,t,e){return(1-e)*i+e*t}function Xn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function De(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class mt{constructor(t=0,e=0){mt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ln(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class fe{constructor(t,e,n,s,o,r,a,c,l){fe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l)}set(t,e,n,s,o,r,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=o,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],p=n[2],u=n[5],g=n[8],x=s[0],m=s[3],f=s[6],_=s[1],M=s[4],v=s[7],T=s[2],b=s[5],R=s[8];return o[0]=r*x+a*_+c*T,o[3]=r*m+a*M+c*b,o[6]=r*f+a*v+c*R,o[1]=l*x+h*_+d*T,o[4]=l*m+h*M+d*b,o[7]=l*f+h*v+d*R,o[2]=p*x+u*_+g*T,o[5]=p*m+u*M+g*b,o[8]=p*f+u*v+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*a*l-n*o*h+n*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*r-a*l,p=a*c-h*o,u=l*o-r*c,g=e*d+n*p+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=d*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*r)*x,t[3]=p*x,t[4]=(h*e-s*c)*x,t[5]=(s*o-a*e)*x,t[6]=u*x,t[7]=(n*c-l*e)*x,t[8]=(r*e-n*o)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ur.makeScale(t,e)),this}rotate(t){return this.premultiply(Ur.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ur.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ur=new fe;function Vh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function mo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wu(){const i=mo("canvas");return i.style.display="block",i}const el={};function oo(i){i in el||(el[i]=!0,console.warn(i))}function yu(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function Su(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function bu(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ee={enabled:!0,workingColorSpace:Gs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ze&&(i.r=hi(i.r),i.g=hi(i.g),i.b=hi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ze&&(i.r=Is(i.r),i.g=Is(i.g),i.b=Is(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===wi?Sr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Is(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const nl=[.64,.33,.3,.6,.15,.06],il=[.2126,.7152,.0722],sl=[.3127,.329],ol=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rl=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ee.define({[Gs]:{primaries:nl,whitePoint:sl,transfer:Sr,toXYZ:ol,fromXYZ:rl,luminanceCoefficients:il,workingColorSpaceConfig:{unpackColorSpace:ve},outputColorSpaceConfig:{drawingBufferColorSpace:ve}},[ve]:{primaries:nl,whitePoint:sl,transfer:ze,toXYZ:ol,fromXYZ:rl,luminanceCoefficients:il,outputColorSpaceConfig:{drawingBufferColorSpace:ve}}});let os;class Eu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{os===void 0&&(os=mo("canvas")),os.width=t.width,os.height=t.height;const n=os.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=os}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=mo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=hi(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(hi(e[n]/255)*255):e[n]=hi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Tu=0;class Wh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tu++}),this.uuid=li(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Nr(s[r].image)):o.push(Nr(s[r]))}else o=Nr(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function Nr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Eu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Au=0;class hn extends Vs{constructor(t=hn.DEFAULT_IMAGE,e=hn.DEFAULT_MAPPING,n=yi,s=yi,o=Yn,r=$i,a=Hn,c=di,l=hn.DEFAULT_ANISOTROPY,h=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=li(),this.name="",this.source=new Wh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ih)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ke:t.x=t.x-Math.floor(t.x);break;case yi:t.x=t.x<0?0:1;break;case Da:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ke:t.y=t.y-Math.floor(t.y);break;case yi:t.y=t.y<0?0:1;break;case Da:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Ih;hn.DEFAULT_ANISOTROPY=1;class Ne{constructor(t=0,e=0,n=0,s=1){Ne.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const c=t.elements,l=c[0],h=c[4],d=c[8],p=c[1],u=c[5],g=c[9],x=c[2],m=c[6],f=c[10];if(Math.abs(h-p)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+u+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,v=(u+1)/2,T=(f+1)/2,b=(h+p)/4,R=(d+x)/4,C=(g+m)/4;return M>v&&M>T?M<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(M),s=b/n,o=R/n):v>T?v<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(v),n=b/s,o=C/s):T<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(T),n=R/o,s=C/o),this.set(n,s,o,e),this}let _=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(p-h)*(p-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(d-x)/_,this.z=(p-h)/_,this.w=Math.acos((l+u+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Cu extends Vs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new hn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Wh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ji extends Cu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Xh extends hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ru extends hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Eo{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3];const p=o[r+0],u=o[r+1],g=o[r+2],x=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=p,t[e+1]=u,t[e+2]=g,t[e+3]=x;return}if(d!==x||c!==p||l!==u||h!==g){let m=1-a;const f=c*p+l*u+h*g+d*x,_=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){const T=Math.sqrt(M),b=Math.atan2(T,f*_);m=Math.sin(m*b)/T,a=Math.sin(a*b)/T}const v=a*_;if(c=c*m+p*v,l=l*m+u*v,h=h*m+g*v,d=d*m+x*v,m===1-a){const T=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=T,l*=T,h*=T,d*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=o[r],p=o[r+1],u=o[r+2],g=o[r+3];return t[e]=a*g+h*d+c*u-l*p,t[e+1]=c*g+h*p+l*d-a*u,t[e+2]=l*g+h*u+a*p-c*d,t[e+3]=h*g-a*d-c*p-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),d=a(o/2),p=c(n/2),u=c(s/2),g=c(o/2);switch(r){case"XYZ":this._x=p*h*d+l*u*g,this._y=l*u*d-p*h*g,this._z=l*h*g+p*u*d,this._w=l*h*d-p*u*g;break;case"YXZ":this._x=p*h*d+l*u*g,this._y=l*u*d-p*h*g,this._z=l*h*g-p*u*d,this._w=l*h*d+p*u*g;break;case"ZXY":this._x=p*h*d-l*u*g,this._y=l*u*d+p*h*g,this._z=l*h*g+p*u*d,this._w=l*h*d-p*u*g;break;case"ZYX":this._x=p*h*d-l*u*g,this._y=l*u*d+p*h*g,this._z=l*h*g-p*u*d,this._w=l*h*d+p*u*g;break;case"YZX":this._x=p*h*d+l*u*g,this._y=l*u*d+p*h*g,this._z=l*h*g-p*u*d,this._w=l*h*d-p*u*g;break;case"XZY":this._x=p*h*d-l*u*g,this._y=l*u*d-p*h*g,this._z=l*h*g+p*u*d,this._w=l*h*d+p*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],p=n+a+d;if(p>0){const u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-c)*u,this._y=(o-l)*u,this._z=(r-s)*u}else if(n>a&&n>d){const u=2*Math.sqrt(1+n-a-d);this._w=(h-c)/u,this._x=.25*u,this._y=(s+r)/u,this._z=(o+l)/u}else if(a>d){const u=2*Math.sqrt(1+a-n-d);this._w=(o-l)/u,this._x=(s+r)/u,this._y=.25*u,this._z=(c+h)/u}else{const u=2*Math.sqrt(1+d-n-a);this._w=(r-s)/u,this._x=(o+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ln(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+r*a+s*l-o*c,this._y=s*h+r*c+o*a-n*l,this._z=o*h+r*l+n*c-s*a,this._w=r*h-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const u=1-e;return this._w=u*r+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,p=Math.sin(e*h)/l;return this._w=r*d+this._w*p,this._x=n*d+this._x*p,this._y=s*d+this._y*p,this._z=o*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class W{constructor(t=0,e=0,n=0){W.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(al.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(al.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*n),h=2*(a*e-o*s),d=2*(o*n-r*e);return this.x=e+c*l+r*d-a*h,this.y=n+c*h+a*l-o*d,this.z=s+c*d+o*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Or.copy(this).projectOnVector(t),this.sub(Or)}reflect(t){return this.sub(Or.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ln(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Or=new W,al=new Eo;class ns{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,On):On.fromBufferAttribute(o,r),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Io.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Io.copy(n.boundingBox)),Io.applyMatrix4(t.matrixWorld),this.union(Io)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qs),Lo.subVectors(this.max,qs),rs.subVectors(t.a,qs),as.subVectors(t.b,qs),cs.subVectors(t.c,qs),mi.subVectors(as,rs),gi.subVectors(cs,as),Bi.subVectors(rs,cs);let e=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-Bi.z,Bi.y,mi.z,0,-mi.x,gi.z,0,-gi.x,Bi.z,0,-Bi.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-Bi.y,Bi.x,0];return!Fr(e,rs,as,cs,Lo)||(e=[1,0,0,0,1,0,0,0,1],!Fr(e,rs,as,cs,Lo))?!1:(zo.crossVectors(mi,gi),e=[zo.x,zo.y,zo.z],Fr(e,rs,as,cs,Lo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ti=[new W,new W,new W,new W,new W,new W,new W,new W],On=new W,Io=new ns,rs=new W,as=new W,cs=new W,mi=new W,gi=new W,Bi=new W,qs=new W,Lo=new W,zo=new W,ki=new W;function Fr(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){ki.fromArray(i,o);const a=s.x*Math.abs(ki.x)+s.y*Math.abs(ki.y)+s.z*Math.abs(ki.z),c=t.dot(ki),l=e.dot(ki),h=n.dot(ki);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Pu=new ns,$s=new W,Br=new W;class To{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Pu.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$s.subVectors(t,this.center);const e=$s.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector($s,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Br.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($s.copy(t.center).add(Br)),this.expandByPoint($s.copy(t.center).sub(Br))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ei=new W,kr=new W,Do=new W,xi=new W,Hr=new W,Uo=new W,Gr=new W;class Yh{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ei.copy(this.origin).addScaledVector(this.direction,e),ei.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){kr.copy(t).add(e).multiplyScalar(.5),Do.copy(e).sub(t).normalize(),xi.copy(this.origin).sub(kr);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Do),a=xi.dot(this.direction),c=-xi.dot(Do),l=xi.lengthSq(),h=Math.abs(1-r*r);let d,p,u,g;if(h>0)if(d=r*c-a,p=r*a-c,g=o*h,d>=0)if(p>=-g)if(p<=g){const x=1/h;d*=x,p*=x,u=d*(d+r*p+2*a)+p*(r*d+p+2*c)+l}else p=o,d=Math.max(0,-(r*p+a)),u=-d*d+p*(p+2*c)+l;else p=-o,d=Math.max(0,-(r*p+a)),u=-d*d+p*(p+2*c)+l;else p<=-g?(d=Math.max(0,-(-r*o+a)),p=d>0?-o:Math.min(Math.max(-o,-c),o),u=-d*d+p*(p+2*c)+l):p<=g?(d=0,p=Math.min(Math.max(-o,-c),o),u=p*(p+2*c)+l):(d=Math.max(0,-(r*o+a)),p=d>0?o:Math.min(Math.max(-o,-c),o),u=-d*d+p*(p+2*c)+l);else p=r>0?-o:o,d=Math.max(0,-(r*p+a)),u=-d*d+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(kr).addScaledVector(Do,p),u}intersectSphere(t,e){ei.subVectors(t.center,this.origin);const n=ei.dot(this.direction),s=ei.dot(ei)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),h>=0?(o=(t.min.y-p.y)*h,r=(t.max.y-p.y)*h):(o=(t.max.y-p.y)*h,r=(t.min.y-p.y)*h),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),d>=0?(a=(t.min.z-p.z)*d,c=(t.max.z-p.z)*d):(a=(t.max.z-p.z)*d,c=(t.min.z-p.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ei)!==null}intersectTriangle(t,e,n,s,o){Hr.subVectors(e,t),Uo.subVectors(n,t),Gr.crossVectors(Hr,Uo);let r=this.direction.dot(Gr),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;xi.subVectors(this.origin,t);const c=a*this.direction.dot(Uo.crossVectors(xi,Uo));if(c<0)return null;const l=a*this.direction.dot(Hr.cross(xi));if(l<0||c+l>r)return null;const h=-a*xi.dot(Gr);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ie{constructor(t,e,n,s,o,r,a,c,l,h,d,p,u,g,x,m){Ie.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l,h,d,p,u,g,x,m)}set(t,e,n,s,o,r,a,c,l,h,d,p,u,g,x,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=o,f[5]=r,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=d,f[14]=p,f[3]=u,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ie().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ls.setFromMatrixColumn(t,0).length(),o=1/ls.setFromMatrixColumn(t,1).length(),r=1/ls.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(o),d=Math.sin(o);if(t.order==="XYZ"){const p=r*h,u=r*d,g=a*h,x=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=u+g*l,e[5]=p-x*l,e[9]=-a*c,e[2]=x-p*l,e[6]=g+u*l,e[10]=r*c}else if(t.order==="YXZ"){const p=c*h,u=c*d,g=l*h,x=l*d;e[0]=p+x*a,e[4]=g*a-u,e[8]=r*l,e[1]=r*d,e[5]=r*h,e[9]=-a,e[2]=u*a-g,e[6]=x+p*a,e[10]=r*c}else if(t.order==="ZXY"){const p=c*h,u=c*d,g=l*h,x=l*d;e[0]=p-x*a,e[4]=-r*d,e[8]=g+u*a,e[1]=u+g*a,e[5]=r*h,e[9]=x-p*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const p=r*h,u=r*d,g=a*h,x=a*d;e[0]=c*h,e[4]=g*l-u,e[8]=p*l+x,e[1]=c*d,e[5]=x*l+p,e[9]=u*l-g,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const p=r*c,u=r*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-p*d,e[8]=g*d+u,e[1]=d,e[5]=r*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*d+g,e[10]=p-x*d}else if(t.order==="XZY"){const p=r*c,u=r*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=p*d+x,e[5]=r*h,e[9]=u*d-g,e[2]=g*d-u,e[6]=a*h,e[10]=x*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Iu,t,Lu)}lookAt(t,e,n){const s=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),_i.crossVectors(n,wn),_i.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),_i.crossVectors(n,wn)),_i.normalize(),No.crossVectors(wn,_i),s[0]=_i.x,s[4]=No.x,s[8]=wn.x,s[1]=_i.y,s[5]=No.y,s[9]=wn.y,s[2]=_i.z,s[6]=No.z,s[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],p=n[9],u=n[13],g=n[2],x=n[6],m=n[10],f=n[14],_=n[3],M=n[7],v=n[11],T=n[15],b=s[0],R=s[4],C=s[8],y=s[12],w=s[1],E=s[5],I=s[9],D=s[13],U=s[2],B=s[6],k=s[10],q=s[14],Y=s[3],at=s[7],it=s[11],Mt=s[15];return o[0]=r*b+a*w+c*U+l*Y,o[4]=r*R+a*E+c*B+l*at,o[8]=r*C+a*I+c*k+l*it,o[12]=r*y+a*D+c*q+l*Mt,o[1]=h*b+d*w+p*U+u*Y,o[5]=h*R+d*E+p*B+u*at,o[9]=h*C+d*I+p*k+u*it,o[13]=h*y+d*D+p*q+u*Mt,o[2]=g*b+x*w+m*U+f*Y,o[6]=g*R+x*E+m*B+f*at,o[10]=g*C+x*I+m*k+f*it,o[14]=g*y+x*D+m*q+f*Mt,o[3]=_*b+M*w+v*U+T*Y,o[7]=_*R+M*E+v*B+T*at,o[11]=_*C+M*I+v*k+T*it,o[15]=_*y+M*D+v*q+T*Mt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],p=t[10],u=t[14],g=t[3],x=t[7],m=t[11],f=t[15];return g*(+o*c*d-s*l*d-o*a*p+n*l*p+s*a*u-n*c*u)+x*(+e*c*u-e*l*p+o*r*p-s*r*u+s*l*h-o*c*h)+m*(+e*l*d-e*a*u-o*r*d+n*r*u+o*a*h-n*l*h)+f*(-s*a*h-e*c*d+e*a*p+s*r*d-n*r*p+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],p=t[10],u=t[11],g=t[12],x=t[13],m=t[14],f=t[15],_=d*m*l-x*p*l+x*c*u-a*m*u-d*c*f+a*p*f,M=g*p*l-h*m*l-g*c*u+r*m*u+h*c*f-r*p*f,v=h*x*l-g*d*l+g*a*u-r*x*u-h*a*f+r*d*f,T=g*d*c-h*x*c-g*a*p+r*x*p+h*a*m-r*d*m,b=e*_+n*M+s*v+o*T;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/b;return t[0]=_*R,t[1]=(x*p*o-d*m*o-x*s*u+n*m*u+d*s*f-n*p*f)*R,t[2]=(a*m*o-x*c*o+x*s*l-n*m*l-a*s*f+n*c*f)*R,t[3]=(d*c*o-a*p*o-d*s*l+n*p*l+a*s*u-n*c*u)*R,t[4]=M*R,t[5]=(h*m*o-g*p*o+g*s*u-e*m*u-h*s*f+e*p*f)*R,t[6]=(g*c*o-r*m*o-g*s*l+e*m*l+r*s*f-e*c*f)*R,t[7]=(r*p*o-h*c*o+h*s*l-e*p*l-r*s*u+e*c*u)*R,t[8]=v*R,t[9]=(g*d*o-h*x*o-g*n*u+e*x*u+h*n*f-e*d*f)*R,t[10]=(r*x*o-g*a*o+g*n*l-e*x*l-r*n*f+e*a*f)*R,t[11]=(h*a*o-r*d*o-h*n*l+e*d*l+r*n*u-e*a*u)*R,t[12]=T*R,t[13]=(h*x*s-g*d*s+g*n*p-e*x*p-h*n*m+e*d*m)*R,t[14]=(g*a*s-r*x*s-g*n*c+e*x*c+r*n*m-e*a*m)*R,t[15]=(r*d*s-h*a*s+h*n*c-e*d*c-r*n*p+e*a*p)*R,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,h=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*r,0,l*c-s*a,h*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,h=r+r,d=a+a,p=o*l,u=o*h,g=o*d,x=r*h,m=r*d,f=a*d,_=c*l,M=c*h,v=c*d,T=n.x,b=n.y,R=n.z;return s[0]=(1-(x+f))*T,s[1]=(u+v)*T,s[2]=(g-M)*T,s[3]=0,s[4]=(u-v)*b,s[5]=(1-(p+f))*b,s[6]=(m+_)*b,s[7]=0,s[8]=(g+M)*R,s[9]=(m-_)*R,s[10]=(1-(p+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=ls.set(s[0],s[1],s[2]).length();const r=ls.set(s[4],s[5],s[6]).length(),a=ls.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Fn.copy(this);const l=1/o,h=1/r,d=1/a;return Fn.elements[0]*=l,Fn.elements[1]*=l,Fn.elements[2]*=l,Fn.elements[4]*=h,Fn.elements[5]*=h,Fn.elements[6]*=h,Fn.elements[8]*=d,Fn.elements[9]*=d,Fn.elements[10]*=d,e.setFromRotationMatrix(Fn),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=ci){const c=this.elements,l=2*o/(e-t),h=2*o/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s);let u,g;if(a===ci)u=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===gr)u=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=ci){const c=this.elements,l=1/(e-t),h=1/(n-s),d=1/(r-o),p=(e+t)*l,u=(n+s)*h;let g,x;if(a===ci)g=(r+o)*d,x=-2*d;else if(a===gr)g=o*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ls=new W,Fn=new Ie,Iu=new W(0,0,0),Lu=new W(1,1,1),_i=new W,No=new W,wn=new W,cl=new Ie,ll=new Eo;class jn{constructor(t=0,e=0,n=0,s=jn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],p=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ln(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ln(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(ln(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-ln(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(ln(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ln(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return cl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ll.setFromEuler(this),this.setFromQuaternion(ll,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}jn.DEFAULT_ORDER="XYZ";class Pc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let zu=0;const hl=new W,hs=new Eo,ni=new Ie,Oo=new W,Ks=new W,Du=new W,Uu=new Eo,dl=new W(1,0,0),ul=new W(0,1,0),fl=new W(0,0,1),pl={type:"added"},Nu={type:"removed"},ds={type:"childadded",child:null},Vr={type:"childremoved",child:null};class $e extends Vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=$e.DEFAULT_UP.clone();const t=new W,e=new jn,n=new Eo,s=new W(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ie},normalMatrix:{value:new fe}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=$e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.multiply(hs),this}rotateOnWorldAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.premultiply(hs),this}rotateX(t){return this.rotateOnAxis(dl,t)}rotateY(t){return this.rotateOnAxis(ul,t)}rotateZ(t){return this.rotateOnAxis(fl,t)}translateOnAxis(t,e){return hl.copy(t).applyQuaternion(this.quaternion),this.position.add(hl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(dl,t)}translateY(t){return this.translateOnAxis(ul,t)}translateZ(t){return this.translateOnAxis(fl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Oo.copy(t):Oo.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(Ks,Oo,this.up):ni.lookAt(Oo,Ks,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),hs.setFromRotationMatrix(ni),this.quaternion.premultiply(hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pl),ds.child=t,this.dispatchEvent(ds),ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Nu),Vr.child=t,this.dispatchEvent(Vr),Vr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pl),ds.child=t,this.dispatchEvent(ds),ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,t,Du),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,Uu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];o(t.shapes,d)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),d=r(t.shapes),p=r(t.skeletons),u=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}$e.DEFAULT_UP=new W(0,1,0);$e.DEFAULT_MATRIX_AUTO_UPDATE=!0;$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Bn=new W,ii=new W,Wr=new W,si=new W,us=new W,fs=new W,ml=new W,Xr=new W,Yr=new W,Zr=new W,qr=new Ne,$r=new Ne,Kr=new Ne;class Ln{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Bn.subVectors(t,e),s.cross(Bn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){Bn.subVectors(s,e),ii.subVectors(n,e),Wr.subVectors(t,e);const r=Bn.dot(Bn),a=Bn.dot(ii),c=Bn.dot(Wr),l=ii.dot(ii),h=ii.dot(Wr),d=r*l-a*a;if(d===0)return o.set(0,0,0),null;const p=1/d,u=(l*c-a*h)*p,g=(r*h-a*c)*p;return o.set(1-u-g,g,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(t,e,n,s,o,r,a,c){return this.getBarycoord(t,e,n,s,si)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,si.x),c.addScaledVector(r,si.y),c.addScaledVector(a,si.z),c)}static getInterpolatedAttribute(t,e,n,s,o,r){return qr.setScalar(0),$r.setScalar(0),Kr.setScalar(0),qr.fromBufferAttribute(t,e),$r.fromBufferAttribute(t,n),Kr.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(qr,o.x),r.addScaledVector($r,o.y),r.addScaledVector(Kr,o.z),r}static isFrontFacing(t,e,n,s){return Bn.subVectors(n,e),ii.subVectors(t,e),Bn.cross(ii).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Bn.cross(ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ln.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ln.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return Ln.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return Ln.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ln.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;us.subVectors(s,n),fs.subVectors(o,n),Xr.subVectors(t,n);const c=us.dot(Xr),l=fs.dot(Xr);if(c<=0&&l<=0)return e.copy(n);Yr.subVectors(t,s);const h=us.dot(Yr),d=fs.dot(Yr);if(h>=0&&d<=h)return e.copy(s);const p=c*d-h*l;if(p<=0&&c>=0&&h<=0)return r=c/(c-h),e.copy(n).addScaledVector(us,r);Zr.subVectors(t,o);const u=us.dot(Zr),g=fs.dot(Zr);if(g>=0&&u<=g)return e.copy(o);const x=u*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(fs,a);const m=h*g-u*d;if(m<=0&&d-h>=0&&u-g>=0)return ml.subVectors(o,s),a=(d-h)/(d-h+(u-g)),e.copy(s).addScaledVector(ml,a);const f=1/(m+x+p);return r=x*f,a=p*f,e.copy(n).addScaledVector(us,r).addScaledVector(fs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Zh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},Fo={h:0,s:0,l:0};function jr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class he{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ee.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ee.workingColorSpace){if(t=Mu(t,1),e=ln(e,0,1),n=ln(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=jr(r,o,t+1/3),this.g=jr(r,o,t),this.b=jr(r,o,t-1/3)}return Ee.toWorkingColorSpace(this,s),this}setStyle(t,e=ve){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ve){const n=Zh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hi(t.r),this.g=hi(t.g),this.b=hi(t.b),this}copyLinearToSRGB(t){return this.r=Is(t.r),this.g=Is(t.g),this.b=Is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ve){return Ee.fromWorkingColorSpace(un.copy(this),t),Math.round(ln(un.r*255,0,255))*65536+Math.round(ln(un.g*255,0,255))*256+Math.round(ln(un.b*255,0,255))}getHexString(t=ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.fromWorkingColorSpace(un.copy(this),e);const n=un.r,s=un.g,o=un.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let c,l;const h=(a+r)/2;if(a===r)c=0,l=0;else{const d=r-a;switch(l=h<=.5?d/(r+a):d/(2-r-a),r){case n:c=(s-o)/d+(s<o?6:0);break;case s:c=(o-n)/d+2;break;case o:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Ee.workingColorSpace){return Ee.fromWorkingColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=ve){Ee.fromWorkingColorSpace(un.copy(this),t);const e=un.r,n=un.g,s=un.b;return t!==ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(vi),this.setHSL(vi.h+t,vi.s+e,vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vi),t.getHSL(Fo);const n=Dr(vi.h,Fo.h,e),s=Dr(vi.s,Fo.s,e),o=Dr(vi.l,Fo.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const un=new he;he.NAMES=Zh;let Ou=0;class Ws extends Vs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=li(),this.name="",this.blending=Rs,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sa,this.blendDst=ba,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ss,this.stencilZFail=ss,this.stencilZPass=ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Rs&&(n.blending=this.blending),this.side!==zi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Sa&&(n.blendSrc=this.blendSrc),this.blendDst!==ba&&(n.blendDst=this.blendDst),this.blendEquation!==Zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Us&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ss&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ss&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ss&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class gn extends Ws{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Rh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const je=new W,Bo=new mt;class rn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ac,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Bo.fromBufferAttribute(this,e),Bo.applyMatrix3(t),this.setXY(e,Bo.x,Bo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Xn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=De(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Xn(e,this.array)),e}setX(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Xn(e,this.array)),e}setY(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Xn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Xn(e,this.array)),e}setW(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),n=De(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),n=De(n,this.array),s=De(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),n=De(n,this.array),s=De(s,this.array),o=De(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ac&&(t.usage=this.usage),t}}class qh extends rn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class $h extends rn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ae extends rn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Fu=0;const Cn=new Ie,Jr=new $e,ps=new W,yn=new ns,js=new ns,on=new W;class Re extends Vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vh(t)?$h:qh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new fe().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,n){return Cn.makeTranslation(t,e,n),this.applyMatrix4(Cn),this}scale(t,e,n){return Cn.makeScale(t,e,n),this.applyMatrix4(Cn),this}lookAt(t){return Jr.lookAt(t),Jr.updateMatrix(),this.applyMatrix4(Jr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ps).negate(),this.translate(ps.x,ps.y,ps.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ae(n,3))}else{for(let n=0,s=e.count;n<s;n++){const o=t[n];e.setXYZ(n,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ns);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];yn.setFromBufferAttribute(o),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new To);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){const n=this.boundingSphere.center;if(yn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];js.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(yn.min,js.min),yn.expandByPoint(on),on.addVectors(yn.max,js.max),yn.expandByPoint(on)):(yn.expandByPoint(js.min),yn.expandByPoint(js.max))}yn.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)on.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(on));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)on.fromBufferAttribute(a,l),c&&(ps.fromBufferAttribute(t,l),on.add(ps)),s=Math.max(s,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rn(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new W,c[C]=new W;const l=new W,h=new W,d=new W,p=new mt,u=new mt,g=new mt,x=new W,m=new W;function f(C,y,w){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,y),d.fromBufferAttribute(n,w),p.fromBufferAttribute(o,C),u.fromBufferAttribute(o,y),g.fromBufferAttribute(o,w),h.sub(l),d.sub(l),u.sub(p),g.sub(p);const E=1/(u.x*g.y-g.x*u.y);isFinite(E)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-u.y).multiplyScalar(E),m.copy(d).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(E),a[C].add(x),a[y].add(x),a[w].add(x),c[C].add(m),c[y].add(m),c[w].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let C=0,y=_.length;C<y;++C){const w=_[C],E=w.start,I=w.count;for(let D=E,U=E+I;D<U;D+=3)f(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const M=new W,v=new W,T=new W,b=new W;function R(C){T.fromBufferAttribute(s,C),b.copy(T);const y=a[C];M.copy(y),M.sub(T.multiplyScalar(T.dot(y))).normalize(),v.crossVectors(b,y);const E=v.dot(c[C])<0?-1:1;r.setXYZW(C,M.x,M.y,M.z,E)}for(let C=0,y=_.length;C<y;++C){const w=_[C],E=w.start,I=w.count;for(let D=E,U=E+I;D<U;D+=3)R(t.getX(D+0)),R(t.getX(D+1)),R(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new rn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,u=n.count;p<u;p++)n.setXYZ(p,0,0,0);const s=new W,o=new W,r=new W,a=new W,c=new W,l=new W,h=new W,d=new W;if(t)for(let p=0,u=t.count;p<u;p+=3){const g=t.getX(p+0),x=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,x),r.fromBufferAttribute(e,m),h.subVectors(r,o),d.subVectors(s,o),h.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,u=e.count;p<u;p+=3)s.fromBufferAttribute(e,p+0),o.fromBufferAttribute(e,p+1),r.fromBufferAttribute(e,p+2),h.subVectors(r,o),d.subVectors(s,o),h.cross(d),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)on.fromBufferAttribute(t,e),on.normalize(),t.setXYZ(e,on.x,on.y,on.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,d=a.normalized,p=new l.constructor(c.length*h);let u=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?u=c[x]*a.data.stride+a.offset:u=c[x]*h;for(let f=0;f<h;f++)p[g++]=l[u++]}return new rn(p,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Re,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let h=0,d=l.length;h<d;h++){const p=l[h],u=t(p,n);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,p=l.length;d<p;d++){const u=l[d];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const o=t.morphAttributes;for(const l in o){const h=[],d=o[l];for(let p=0,u=d.length;p<u;p++)h.push(d[p].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const d=r[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const gl=new Ie,Hi=new Yh,ko=new To,xl=new W,Ho=new W,Go=new W,Vo=new W,Qr=new W,Wo=new W,_l=new W,Xo=new W;class S extends $e{constructor(t=new Re,e=new gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Wo.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const h=a[c],d=o[c];h!==0&&(Qr.fromBufferAttribute(d,t),r?Wo.addScaledVector(Qr,h):Wo.addScaledVector(Qr.sub(e),h))}e.add(Wo)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ko.copy(n.boundingSphere),ko.applyMatrix4(o),Hi.copy(t.ray).recast(t.near),!(ko.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(ko,xl)===null||Hi.origin.distanceToSquared(xl)>(t.far-t.near)**2))&&(gl.copy(o).invert(),Hi.copy(t.ray).applyMatrix4(gl),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hi)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,h=o.attributes.uv1,d=o.attributes.normal,p=o.groups,u=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,x=p.length;g<x;g++){const m=p[g],f=r[m.materialIndex],_=Math.max(m.start,u.start),M=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let v=_,T=M;v<T;v+=3){const b=a.getX(v),R=a.getX(v+1),C=a.getX(v+2);s=Yo(this,f,t,n,l,h,d,b,R,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let m=g,f=x;m<f;m+=3){const _=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);s=Yo(this,r,t,n,l,h,d,_,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,x=p.length;g<x;g++){const m=p[g],f=r[m.materialIndex],_=Math.max(m.start,u.start),M=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));for(let v=_,T=M;v<T;v+=3){const b=v,R=v+1,C=v+2;s=Yo(this,f,t,n,l,h,d,b,R,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,u.start),x=Math.min(c.count,u.start+u.count);for(let m=g,f=x;m<f;m+=3){const _=m,M=m+1,v=m+2;s=Yo(this,r,t,n,l,h,d,_,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Bu(i,t,e,n,s,o,r,a){let c;if(t.side===Qe?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,t.side===zi,a),c===null)return null;Xo.copy(a),Xo.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Xo);return l<e.near||l>e.far?null:{distance:l,point:Xo.clone(),object:i}}function Yo(i,t,e,n,s,o,r,a,c,l){i.getVertexPosition(a,Ho),i.getVertexPosition(c,Go),i.getVertexPosition(l,Vo);const h=Bu(i,t,e,n,Ho,Go,Vo,_l);if(h){const d=new W;Ln.getBarycoord(_l,Ho,Go,Vo,d),s&&(h.uv=Ln.getInterpolatedAttribute(s,a,c,l,d,new mt)),o&&(h.uv1=Ln.getInterpolatedAttribute(o,a,c,l,d,new mt)),r&&(h.normal=Ln.getInterpolatedAttribute(r,a,c,l,d,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const p={a,b:c,c:l,normal:new W,materialIndex:0};Ln.getNormal(Ho,Go,Vo,p.normal),h.face=p,h.barycoord=d}return h}class N extends Re{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],h=[],d=[];let p=0,u=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,s,r,2),g("x","z","y",1,-1,t,n,-e,s,r,3),g("x","y","z",1,-1,t,e,n,s,o,4),g("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(d,2));function g(x,m,f,_,M,v,T,b,R,C,y){const w=v/R,E=T/C,I=v/2,D=T/2,U=b/2,B=R+1,k=C+1;let q=0,Y=0;const at=new W;for(let it=0;it<k;it++){const Mt=it*E-D;for(let St=0;St<B;St++){const xt=St*w-I;at[x]=xt*_,at[m]=Mt*M,at[f]=U,l.push(at.x,at.y,at.z),at[x]=0,at[m]=0,at[f]=b>0?1:-1,h.push(at.x,at.y,at.z),d.push(St/R),d.push(1-it/C),q+=1}}for(let it=0;it<C;it++)for(let Mt=0;Mt<R;Mt++){const St=p+Mt+B*it,xt=p+Mt+B*(it+1),$=p+(Mt+1)+B*(it+1),et=p+(Mt+1)+B*it;c.push(St,xt,et),c.push(xt,$,et),Y+=6}a.addGroup(u,Y,y),u+=Y,p+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new N(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ks(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function pn(i){const t={};for(let e=0;e<i.length;e++){const n=ks(i[e]);for(const s in n)t[s]=n[s]}return t}function ku(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Kh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}const Hu={clone:ks,merge:pn};var Gu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ui extends Ws{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gu,this.fragmentShader=Vu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ks(t.uniforms),this.uniformsGroups=ku(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class jh extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=ci}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Mi=new W,vl=new mt,Ml=new mt;class Sn extends jh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=cc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(zr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return cc*2*Math.atan(Math.tan(zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z)}getViewSize(t,e){return this.getViewBounds(t,vl,Ml),e.subVectors(Ml,vl)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(zr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ms=-90,gs=1;class Wu extends $e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Sn(ms,gs,t,e);s.layers=this.layers,this.add(s);const o=new Sn(ms,gs,t,e);o.layers=this.layers,this.add(o);const r=new Sn(ms,gs,t,e);r.layers=this.layers,this.add(r);const a=new Sn(ms,gs,t,e);a.layers=this.layers,this.add(a);const c=new Sn(ms,gs,t,e);c.layers=this.layers,this.add(c);const l=new Sn(ms,gs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,h]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,p,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Jh extends hn{constructor(t,e,n,s,o,r,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ns,super(t,e,n,s,o,r,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Xu extends Ji{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Jh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Yn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new N(5,5,5),o=new ui({name:"CubemapFromEquirect",uniforms:ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qe,blending:Ti});o.uniforms.tEquirect.value=e;const r=new S(s,o),a=e.minFilter;return e.minFilter===$i&&(e.minFilter=Yn),new Wu(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}const ta=new W,Yu=new W,Zu=new fe;class Xi{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ta.subVectors(n,e).cross(Yu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ta),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Zu.getNormalMatrix(t),s=this.coplanarPoint(ta).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Gi=new To,Zo=new W;class Ic{constructor(t=new Xi,e=new Xi,n=new Xi,s=new Xi,o=new Xi,r=new Xi){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ci){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],h=s[5],d=s[6],p=s[7],u=s[8],g=s[9],x=s[10],m=s[11],f=s[12],_=s[13],M=s[14],v=s[15];if(n[0].setComponents(c-o,p-l,m-u,v-f).normalize(),n[1].setComponents(c+o,p+l,m+u,v+f).normalize(),n[2].setComponents(c+r,p+h,m+g,v+_).normalize(),n[3].setComponents(c-r,p-h,m-g,v-_).normalize(),n[4].setComponents(c-a,p-d,m-x,v-M).normalize(),e===ci)n[5].setComponents(c+a,p+d,m+x,v+M).normalize();else if(e===gr)n[5].setComponents(a,d,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(t){return Gi.center.set(0,0,0),Gi.radius=.7071067811865476,Gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Zo.x=s.normal.x>0?t.max.x:t.min.x,Zo.y=s.normal.y>0?t.max.y:t.min.y,Zo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Zo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Qh(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function qu(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,d=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){const h=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,h);else{d.sort((u,g)=>u.start-g.start);let p=0;for(let u=1;u<d.length;u++){const g=d[p],x=d[u];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++p,d[p]=x)}d.length=p+1;for(let u=0,g=d.length;u<g;u++){const x=d[u];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}class an extends Re{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,d=t/a,p=e/c,u=[],g=[],x=[],m=[];for(let f=0;f<h;f++){const _=f*p-r;for(let M=0;M<l;M++){const v=M*d-o;g.push(v,-_,0),x.push(0,0,1),m.push(M/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let _=0;_<a;_++){const M=_+l*f,v=_+l*(f+1),T=_+1+l*(f+1),b=_+1+l*f;u.push(M,v,b),u.push(v,T,b)}this.setIndex(u),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(x,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new an(t.width,t.height,t.widthSegments,t.heightSegments)}}var $u=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ku=`#ifdef USE_ALPHAHASH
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
#endif`,ju=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ju=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ef=`#ifdef USE_AOMAP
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
#endif`,nf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sf=`#ifdef USE_BATCHING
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
#endif`,of=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,af=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lf=`#ifdef USE_IRIDESCENCE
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
#endif`,hf=`#ifdef USE_BUMPMAP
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
#endif`,df=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,uf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ff=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_f=`#if defined( USE_COLOR_ALPHA )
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
#endif`,vf=`#define PI 3.141592653589793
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
} // validated`,Mf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wf=`vec3 transformedNormal = objectNormal;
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
#endif`,yf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ef=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Af=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cf=`#ifdef USE_ENVMAP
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
#endif`,Rf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Pf=`#ifdef USE_ENVMAP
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
#endif`,If=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lf=`#ifdef USE_ENVMAP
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
#endif`,zf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Df=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Uf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Of=`#ifdef USE_GRADIENTMAP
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
}`,Ff=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hf=`uniform bool receiveShadow;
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
#endif`,Gf=`#ifdef USE_ENVMAP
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
#endif`,Vf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zf=`PhysicalMaterial material;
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
#endif`,qf=`struct PhysicalMaterial {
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
}`,$f=`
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
#endif`,Kf=`#if defined( RE_IndirectDiffuse )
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
#endif`,jf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ep=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,np=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ip=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,op=`#if defined( USE_POINTS_UV )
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
#endif`,rp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ap=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dp=`#ifdef USE_MORPHTARGETS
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
#endif`,up=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_p=`#ifdef USE_NORMALMAP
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
#endif`,vp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ep=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ap=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ip=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dp=`float getShadowMask() {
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
}`,Up=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Np=`#ifdef USE_SKINNING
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
#endif`,Op=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fp=`#ifdef USE_SKINNING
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
#endif`,Bp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vp=`#ifdef USE_TRANSMISSION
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
#endif`,Wp=`#ifdef USE_TRANSMISSION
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
#endif`,Xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const $p=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kp=`uniform sampler2D t2D;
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
}`,jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e0=`#include <common>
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
}`,n0=`#if DEPTH_PACKING == 3200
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
}`,i0=`#define DISTANCE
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
}`,s0=`#define DISTANCE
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
}`,o0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,r0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a0=`uniform float scale;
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
}`,c0=`uniform vec3 diffuse;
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
}`,l0=`#include <common>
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
}`,h0=`uniform vec3 diffuse;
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
}`,d0=`#define LAMBERT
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
}`,u0=`#define LAMBERT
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
}`,f0=`#define MATCAP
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
}`,p0=`#define MATCAP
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
}`,m0=`#define NORMAL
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
}`,g0=`#define NORMAL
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
}`,x0=`#define PHONG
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
}`,_0=`#define PHONG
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
}`,v0=`#define STANDARD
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
}`,M0=`#define STANDARD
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
}`,w0=`#define TOON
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
}`,y0=`#define TOON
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
}`,S0=`uniform float size;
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
}`,b0=`uniform vec3 diffuse;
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
}`,E0=`#include <common>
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
}`,T0=`uniform vec3 color;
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
}`,A0=`uniform float rotation;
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
}`,C0=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:$u,alphahash_pars_fragment:Ku,alphamap_fragment:ju,alphamap_pars_fragment:Ju,alphatest_fragment:Qu,alphatest_pars_fragment:tf,aomap_fragment:ef,aomap_pars_fragment:nf,batching_pars_vertex:sf,batching_vertex:of,begin_vertex:rf,beginnormal_vertex:af,bsdfs:cf,iridescence_fragment:lf,bumpmap_pars_fragment:hf,clipping_planes_fragment:df,clipping_planes_pars_fragment:uf,clipping_planes_pars_vertex:ff,clipping_planes_vertex:pf,color_fragment:mf,color_pars_fragment:gf,color_pars_vertex:xf,color_vertex:_f,common:vf,cube_uv_reflection_fragment:Mf,defaultnormal_vertex:wf,displacementmap_pars_vertex:yf,displacementmap_vertex:Sf,emissivemap_fragment:bf,emissivemap_pars_fragment:Ef,colorspace_fragment:Tf,colorspace_pars_fragment:Af,envmap_fragment:Cf,envmap_common_pars_fragment:Rf,envmap_pars_fragment:Pf,envmap_pars_vertex:If,envmap_physical_pars_fragment:Gf,envmap_vertex:Lf,fog_vertex:zf,fog_pars_vertex:Df,fog_fragment:Uf,fog_pars_fragment:Nf,gradientmap_pars_fragment:Of,lightmap_pars_fragment:Ff,lights_lambert_fragment:Bf,lights_lambert_pars_fragment:kf,lights_pars_begin:Hf,lights_toon_fragment:Vf,lights_toon_pars_fragment:Wf,lights_phong_fragment:Xf,lights_phong_pars_fragment:Yf,lights_physical_fragment:Zf,lights_physical_pars_fragment:qf,lights_fragment_begin:$f,lights_fragment_maps:Kf,lights_fragment_end:jf,logdepthbuf_fragment:Jf,logdepthbuf_pars_fragment:Qf,logdepthbuf_pars_vertex:tp,logdepthbuf_vertex:ep,map_fragment:np,map_pars_fragment:ip,map_particle_fragment:sp,map_particle_pars_fragment:op,metalnessmap_fragment:rp,metalnessmap_pars_fragment:ap,morphinstance_vertex:cp,morphcolor_vertex:lp,morphnormal_vertex:hp,morphtarget_pars_vertex:dp,morphtarget_vertex:up,normal_fragment_begin:fp,normal_fragment_maps:pp,normal_pars_fragment:mp,normal_pars_vertex:gp,normal_vertex:xp,normalmap_pars_fragment:_p,clearcoat_normal_fragment_begin:vp,clearcoat_normal_fragment_maps:Mp,clearcoat_pars_fragment:wp,iridescence_pars_fragment:yp,opaque_fragment:Sp,packing:bp,premultiplied_alpha_fragment:Ep,project_vertex:Tp,dithering_fragment:Ap,dithering_pars_fragment:Cp,roughnessmap_fragment:Rp,roughnessmap_pars_fragment:Pp,shadowmap_pars_fragment:Ip,shadowmap_pars_vertex:Lp,shadowmap_vertex:zp,shadowmask_pars_fragment:Dp,skinbase_vertex:Up,skinning_pars_vertex:Np,skinning_vertex:Op,skinnormal_vertex:Fp,specularmap_fragment:Bp,specularmap_pars_fragment:kp,tonemapping_fragment:Hp,tonemapping_pars_fragment:Gp,transmission_fragment:Vp,transmission_pars_fragment:Wp,uv_pars_fragment:Xp,uv_pars_vertex:Yp,uv_vertex:Zp,worldpos_vertex:qp,background_vert:$p,background_frag:Kp,backgroundCube_vert:jp,backgroundCube_frag:Jp,cube_vert:Qp,cube_frag:t0,depth_vert:e0,depth_frag:n0,distanceRGBA_vert:i0,distanceRGBA_frag:s0,equirect_vert:o0,equirect_frag:r0,linedashed_vert:a0,linedashed_frag:c0,meshbasic_vert:l0,meshbasic_frag:h0,meshlambert_vert:d0,meshlambert_frag:u0,meshmatcap_vert:f0,meshmatcap_frag:p0,meshnormal_vert:m0,meshnormal_frag:g0,meshphong_vert:x0,meshphong_frag:_0,meshphysical_vert:v0,meshphysical_frag:M0,meshtoon_vert:w0,meshtoon_frag:y0,points_vert:S0,points_frag:b0,shadow_vert:E0,shadow_frag:T0,sprite_vert:A0,sprite_frag:C0},$t={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},Vn={basic:{uniforms:pn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:pn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new he(0)}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:pn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:pn([$t.common,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.roughnessmap,$t.metalnessmap,$t.fog,$t.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:pn([$t.common,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.gradientmap,$t.fog,$t.lights,{emissive:{value:new he(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:pn([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:pn([$t.points,$t.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:pn([$t.common,$t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:pn([$t.common,$t.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:pn([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:pn([$t.sprite,$t.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distanceRGBA:{uniforms:pn([$t.common,$t.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distanceRGBA_vert,fragmentShader:me.distanceRGBA_frag},shadow:{uniforms:pn([$t.lights,$t.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};Vn.physical={uniforms:pn([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};const qo={r:0,b:0,g:0},Vi=new jn,R0=new Ie;function P0(i,t,e,n,s,o,r){const a=new he(0);let c=o===!0?0:1,l,h,d=null,p=0,u=null;function g(_){let M=_.isScene===!0?_.background:null;return M&&M.isTexture&&(M=(_.backgroundBlurriness>0?e:t).get(M)),M}function x(_){let M=!1;const v=g(_);v===null?f(a,c):v&&v.isColor&&(f(v,1),M=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,M){const v=g(M);v&&(v.isCubeTexture||v.mapping===yr)?(h===void 0&&(h=new S(new N(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:ks(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,b,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Vi.copy(M.backgroundRotation),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(R0.makeRotationFromEuler(Vi)),h.material.toneMapped=Ee.getTransfer(v.colorSpace)!==ze,(d!==v||p!==v.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,d=v,p=v.version,u=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new S(new an(2,2),new ui({name:"BackgroundMaterial",uniforms:ks(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Ee.getTransfer(v.colorSpace)!==ze,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||p!==v.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=v,p=v.version,u=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function f(_,M){_.getRGB(qo,Kh(i)),n.buffers.color.setClear(qo.r,qo.g,qo.b,M,r)}return{getClearColor:function(){return a},setClearColor:function(_,M=1){a.set(_),c=M,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,f(a,c)},render:x,addToRenderList:m}}function I0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null);let o=s,r=!1;function a(w,E,I,D,U){let B=!1;const k=d(D,I,E);o!==k&&(o=k,l(o.object)),B=u(w,D,I,U),B&&g(w,D,I,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(B||r)&&(r=!1,v(w,E,I,D),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function d(w,E,I){const D=I.wireframe===!0;let U=n[w.id];U===void 0&&(U={},n[w.id]=U);let B=U[E.id];B===void 0&&(B={},U[E.id]=B);let k=B[D];return k===void 0&&(k=p(c()),B[D]=k),k}function p(w){const E=[],I=[],D=[];for(let U=0;U<e;U++)E[U]=0,I[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:I,attributeDivisors:D,object:w,attributes:{},index:null}}function u(w,E,I,D){const U=o.attributes,B=E.attributes;let k=0;const q=I.getAttributes();for(const Y in q)if(q[Y].location>=0){const it=U[Y];let Mt=B[Y];if(Mt===void 0&&(Y==="instanceMatrix"&&w.instanceMatrix&&(Mt=w.instanceMatrix),Y==="instanceColor"&&w.instanceColor&&(Mt=w.instanceColor)),it===void 0||it.attribute!==Mt||Mt&&it.data!==Mt.data)return!0;k++}return o.attributesNum!==k||o.index!==D}function g(w,E,I,D){const U={},B=E.attributes;let k=0;const q=I.getAttributes();for(const Y in q)if(q[Y].location>=0){let it=B[Y];it===void 0&&(Y==="instanceMatrix"&&w.instanceMatrix&&(it=w.instanceMatrix),Y==="instanceColor"&&w.instanceColor&&(it=w.instanceColor));const Mt={};Mt.attribute=it,it&&it.data&&(Mt.data=it.data),U[Y]=Mt,k++}o.attributes=U,o.attributesNum=k,o.index=D}function x(){const w=o.newAttributes;for(let E=0,I=w.length;E<I;E++)w[E]=0}function m(w){f(w,0)}function f(w,E){const I=o.newAttributes,D=o.enabledAttributes,U=o.attributeDivisors;I[w]=1,D[w]===0&&(i.enableVertexAttribArray(w),D[w]=1),U[w]!==E&&(i.vertexAttribDivisor(w,E),U[w]=E)}function _(){const w=o.newAttributes,E=o.enabledAttributes;for(let I=0,D=E.length;I<D;I++)E[I]!==w[I]&&(i.disableVertexAttribArray(I),E[I]=0)}function M(w,E,I,D,U,B,k){k===!0?i.vertexAttribIPointer(w,E,I,U,B):i.vertexAttribPointer(w,E,I,D,U,B)}function v(w,E,I,D){x();const U=D.attributes,B=I.getAttributes(),k=E.defaultAttributeValues;for(const q in B){const Y=B[q];if(Y.location>=0){let at=U[q];if(at===void 0&&(q==="instanceMatrix"&&w.instanceMatrix&&(at=w.instanceMatrix),q==="instanceColor"&&w.instanceColor&&(at=w.instanceColor)),at!==void 0){const it=at.normalized,Mt=at.itemSize,St=t.get(at);if(St===void 0)continue;const xt=St.buffer,$=St.type,et=St.bytesPerElement,ot=$===i.INT||$===i.UNSIGNED_INT||at.gpuType===Sc;if(at.isInterleavedBufferAttribute){const rt=at.data,_t=rt.stride,At=at.offset;if(rt.isInstancedInterleavedBuffer){for(let pt=0;pt<Y.locationSize;pt++)f(Y.location+pt,rt.meshPerAttribute);w.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let pt=0;pt<Y.locationSize;pt++)m(Y.location+pt);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let pt=0;pt<Y.locationSize;pt++)M(Y.location+pt,Mt/Y.locationSize,$,it,_t*et,(At+Mt/Y.locationSize*pt)*et,ot)}else{if(at.isInstancedBufferAttribute){for(let rt=0;rt<Y.locationSize;rt++)f(Y.location+rt,at.meshPerAttribute);w.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let rt=0;rt<Y.locationSize;rt++)m(Y.location+rt);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let rt=0;rt<Y.locationSize;rt++)M(Y.location+rt,Mt/Y.locationSize,$,it,Mt*et,Mt/Y.locationSize*rt*et,ot)}}else if(k!==void 0){const it=k[q];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(Y.location,it);break;case 3:i.vertexAttrib3fv(Y.location,it);break;case 4:i.vertexAttrib4fv(Y.location,it);break;default:i.vertexAttrib1fv(Y.location,it)}}}}_()}function T(){C();for(const w in n){const E=n[w];for(const I in E){const D=E[I];for(const U in D)h(D[U].object),delete D[U];delete E[I]}delete n[w]}}function b(w){if(n[w.id]===void 0)return;const E=n[w.id];for(const I in E){const D=E[I];for(const U in D)h(D[U].object),delete D[U];delete E[I]}delete n[w.id]}function R(w){for(const E in n){const I=n[E];if(I[w.id]===void 0)continue;const D=I[w.id];for(const U in D)h(D[U].object),delete D[U];delete I[w.id]}}function C(){y(),r=!0,o!==s&&(o=s,l(o.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:y,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function L0(i,t,e){let n;function s(l){n=l}function o(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function r(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let u=0;for(let g=0;g<d;g++)u+=h[g];e.update(u,n,1)}function c(l,h,d,p){if(d===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<l.length;g++)r(l[g],h[g],p[g]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,h,0,p,0,d);let g=0;for(let x=0;x<d;x++)g+=h[x]*p[x];e.update(g,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function z0(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(R){return!(R!==Hn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const C=R===bo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==di&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Zn&&!C)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:p,maxTextures:u,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:T,maxSamples:b}}function D0(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new Xi,a=new fe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){const u=d.length!==0||p||n!==0||s;return s=p,n=d.length,u},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,p){e=h(d,p,0)},this.setState=function(d,p,u){const g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,f=i.get(d);if(!s||g===null||g.length===0||o&&!m)o?h(null):l();else{const _=o?0:n,M=_*4;let v=f.clippingState||null;c.value=v,v=h(g,p,M,u);for(let T=0;T!==M;++T)v[T]=e[T];f.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,p,u,g){const x=d!==null?d.length:0;let m=null;if(x!==0){if(m=c.value,g!==!0||m===null){const f=u+x*4,_=p.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<f)&&(m=new Float32Array(f));for(let M=0,v=u;M!==x;++M,v+=4)r.copy(d[M]).applyMatrix4(_,a),r.normal.toArray(m,v),m[v+3]=r.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function U0(i){let t=new WeakMap;function e(r,a){return a===La?r.mapping=Ns:a===za&&(r.mapping=Os),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===La||a===za)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new Xu(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}class td extends jh{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const As=4,wl=[.125,.215,.35,.446,.526,.582],qi=20,ea=new td,yl=new he;let na=null,ia=0,sa=0,oa=!1;const Yi=(1+Math.sqrt(5))/2,xs=1/Yi,Sl=[new W(-Yi,xs,0),new W(Yi,xs,0),new W(-xs,0,Yi),new W(xs,0,Yi),new W(0,Yi,-xs),new W(0,Yi,xs),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)];class bl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){na=this._renderer.getRenderTarget(),ia=this._renderer.getActiveCubeFace(),sa=this._renderer.getActiveMipmapLevel(),oa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Al(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(na,ia,sa),this._renderer.xr.enabled=oa,t.scissorTest=!1,$o(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ns||t.mapping===Os?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),na=this._renderer.getRenderTarget(),ia=this._renderer.getActiveCubeFace(),sa=this._renderer.getActiveMipmapLevel(),oa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Yn,minFilter:Yn,generateMipmaps:!1,type:bo,format:Hn,colorSpace:Gs,depthBuffer:!1},s=El(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=El(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=N0(o)),this._blurMaterial=O0(o,t,e)}return s}_compileMaterial(t){const e=new S(this._lodPlanes[0],t);this._renderer.compile(e,ea)}_sceneToCubeUV(t,e,n,s){const a=new Sn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(yl),h.toneMapping=Ai,h.autoClear=!1;const u=new gn({name:"PMREM.Background",side:Qe,depthWrite:!1,depthTest:!1}),g=new S(new N,u);let x=!1;const m=t.background;m?m.isColor&&(u.color.copy(m),t.background=null,x=!0):(u.color.copy(yl),x=!0);for(let f=0;f<6;f++){const _=f%3;_===0?(a.up.set(0,c[f],0),a.lookAt(l[f],0,0)):_===1?(a.up.set(0,0,c[f]),a.lookAt(0,l[f],0)):(a.up.set(0,c[f],0),a.lookAt(0,0,l[f]));const M=this._cubeSize;$o(s,_*M,f>2?M:0,M,M),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=p,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ns||t.mapping===Os;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Al()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Tl());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new S(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;$o(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,ea)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Sl[(s-o-1)%Sl.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new S(this._lodPlanes[s],l),p=l.uniforms,u=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*u):2*Math.PI/(2*qi-1),x=o/g,m=isFinite(o)?1+Math.floor(h*x):qi;m>qi&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${qi}`);const f=[];let _=0;for(let R=0;R<qi;++R){const C=R/x,y=Math.exp(-C*C/2);f.push(y),R===0?_+=y:R<m&&(_+=2*y)}for(let R=0;R<f.length;R++)f[R]=f[R]/_;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=f,p.latitudinal.value=r==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:M}=this;p.dTheta.value=g,p.mipInt.value=M-n;const v=this._sizeLods[s],T=3*v*(s>M-As?s-M+As:0),b=4*(this._cubeSize-v);$o(e,T,b,3*v,2*v),c.setRenderTarget(e),c.render(d,ea)}}function N0(i){const t=[],e=[],n=[];let s=i;const o=i-As+1+wl.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>i-As?c=wl[r-i+As-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,d=1+l,p=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,g=6,x=3,m=2,f=1,_=new Float32Array(x*g*u),M=new Float32Array(m*g*u),v=new Float32Array(f*g*u);for(let b=0;b<u;b++){const R=b%3*2/3-1,C=b>2?0:-1,y=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];_.set(y,x*g*b),M.set(p,m*g*b);const w=[b,b,b,b,b,b];v.set(w,f*g*b)}const T=new Re;T.setAttribute("position",new rn(_,x)),T.setAttribute("uv",new rn(M,m)),T.setAttribute("faceIndex",new rn(v,f)),t.push(T),s>As&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function El(i,t,e){const n=new Ji(i,t,e);return n.texture.mapping=yr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $o(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function O0(i,t,e){const n=new Float32Array(qi),s=new W(0,1,0);return new ui({name:"SphericalGaussianBlur",defines:{n:qi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Lc(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Tl(){return new ui({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lc(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Al(){return new ui({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Lc(){return`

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
	`}function F0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===La||c===za,h=c===Ns||c===Os;if(l||h){let d=t.get(a);const p=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new bl(i)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const u=a.image;return l&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new bl(i)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",o),d.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function B0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&oo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function k0(i,t,e,n){const s={},o=new WeakMap;function r(d){const p=d.target;p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);for(const g in p.morphAttributes){const x=p.morphAttributes[g];for(let m=0,f=x.length;m<f;m++)t.remove(x[m])}p.removeEventListener("dispose",r),delete s[p.id];const u=o.get(p);u&&(t.remove(u),o.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(d,p){return s[p.id]===!0||(p.addEventListener("dispose",r),s[p.id]=!0,e.memory.geometries++),p}function c(d){const p=d.attributes;for(const g in p)t.update(p[g],i.ARRAY_BUFFER);const u=d.morphAttributes;for(const g in u){const x=u[g];for(let m=0,f=x.length;m<f;m++)t.update(x[m],i.ARRAY_BUFFER)}}function l(d){const p=[],u=d.index,g=d.attributes.position;let x=0;if(u!==null){const _=u.array;x=u.version;for(let M=0,v=_.length;M<v;M+=3){const T=_[M+0],b=_[M+1],R=_[M+2];p.push(T,b,b,R,R,T)}}else if(g!==void 0){const _=g.array;x=g.version;for(let M=0,v=_.length/3-1;M<v;M+=3){const T=M+0,b=M+1,R=M+2;p.push(T,b,b,R,R,T)}}else return;const m=new(Vh(p)?$h:qh)(p,1);m.version=x;const f=o.get(d);f&&t.remove(f),o.set(d,m)}function h(d){const p=o.get(d);if(p){const u=d.index;u!==null&&p.version<u.version&&l(d)}else l(d);return o.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function H0(i,t,e){let n;function s(p){n=p}let o,r;function a(p){o=p.type,r=p.bytesPerElement}function c(p,u){i.drawElements(n,u,o,p*r),e.update(u,n,1)}function l(p,u,g){g!==0&&(i.drawElementsInstanced(n,u,o,p*r,g),e.update(u,n,g))}function h(p,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,o,p,0,g);let m=0;for(let f=0;f<g;f++)m+=u[f];e.update(m,n,1)}function d(p,u,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<p.length;f++)l(p[f]/r,u[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(n,u,0,o,p,0,x,0,g);let f=0;for(let _=0;_<g;_++)f+=u[_]*x[_];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function G0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function V0(i,t,e){const n=new WeakMap,s=new Ne;function o(r,a,c){const l=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let p=n.get(a);if(p===void 0||p.count!==d){let w=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",w)};var u=w;p!==void 0&&p.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),x===!0&&(v=2),m===!0&&(v=3);let T=a.attributes.position.count*v,b=1;T>t.maxTextureSize&&(b=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const R=new Float32Array(T*b*4*d),C=new Xh(R,T,b,d);C.type=Zn,C.needsUpdate=!0;const y=v*4;for(let E=0;E<d;E++){const I=f[E],D=_[E],U=M[E],B=T*b*4*E;for(let k=0;k<I.count;k++){const q=k*y;g===!0&&(s.fromBufferAttribute(I,k),R[B+q+0]=s.x,R[B+q+1]=s.y,R[B+q+2]=s.z,R[B+q+3]=0),x===!0&&(s.fromBufferAttribute(D,k),R[B+q+4]=s.x,R[B+q+5]=s.y,R[B+q+6]=s.z,R[B+q+7]=0),m===!0&&(s.fromBufferAttribute(U,k),R[B+q+8]=s.x,R[B+q+9]=s.y,R[B+q+10]=s.z,R[B+q+11]=U.itemSize===4?s.w:1)}}p={count:d,texture:C,size:new mt(T,b)},n.set(a,p),a.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const x=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:o}}function W0(i,t,e,n){let s=new WeakMap;function o(c){const l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return d}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}class ed extends hn{constructor(t,e,n,s,o,r,a,c,l,h=Ps){if(h!==Ps&&h!==Bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ps&&(n=ji),n===void 0&&h===Bs&&(n=Fs),super(null,s,o,r,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Tn,this.minFilter=c!==void 0?c:Tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const nd=new hn,Cl=new ed(1,1),id=new Xh,sd=new Ru,od=new Jh,Rl=[],Pl=[],Il=new Float32Array(16),Ll=new Float32Array(9),zl=new Float32Array(4);function Xs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=Rl[s];if(o===void 0&&(o=new Float32Array(s),Rl[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function en(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function nn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function br(i,t){let e=Pl[t];e===void 0&&(e=new Int32Array(t),Pl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function X0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Y0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2fv(this.addr,t),nn(e,t)}}function Z0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;i.uniform3fv(this.addr,t),nn(e,t)}}function q0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4fv(this.addr,t),nn(e,t)}}function $0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;zl.set(n),i.uniformMatrix2fv(this.addr,!1,zl),nn(e,n)}}function K0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;Ll.set(n),i.uniformMatrix3fv(this.addr,!1,Ll),nn(e,n)}}function j0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;Il.set(n),i.uniformMatrix4fv(this.addr,!1,Il),nn(e,n)}}function J0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Q0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2iv(this.addr,t),nn(e,t)}}function tm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3iv(this.addr,t),nn(e,t)}}function em(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4iv(this.addr,t),nn(e,t)}}function nm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function im(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2uiv(this.addr,t),nn(e,t)}}function sm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3uiv(this.addr,t),nn(e,t)}}function om(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4uiv(this.addr,t),nn(e,t)}}function rm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(Cl.compareFunction=Gh,o=Cl):o=nd,e.setTexture2D(t||o,s)}function am(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||sd,s)}function cm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||od,s)}function lm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||id,s)}function hm(i){switch(i){case 5126:return X0;case 35664:return Y0;case 35665:return Z0;case 35666:return q0;case 35674:return $0;case 35675:return K0;case 35676:return j0;case 5124:case 35670:return J0;case 35667:case 35671:return Q0;case 35668:case 35672:return tm;case 35669:case 35673:return em;case 5125:return nm;case 36294:return im;case 36295:return sm;case 36296:return om;case 35678:case 36198:case 36298:case 36306:case 35682:return rm;case 35679:case 36299:case 36307:return am;case 35680:case 36300:case 36308:case 36293:return cm;case 36289:case 36303:case 36311:case 36292:return lm}}function dm(i,t){i.uniform1fv(this.addr,t)}function um(i,t){const e=Xs(t,this.size,2);i.uniform2fv(this.addr,e)}function fm(i,t){const e=Xs(t,this.size,3);i.uniform3fv(this.addr,e)}function pm(i,t){const e=Xs(t,this.size,4);i.uniform4fv(this.addr,e)}function mm(i,t){const e=Xs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function gm(i,t){const e=Xs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function xm(i,t){const e=Xs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function _m(i,t){i.uniform1iv(this.addr,t)}function vm(i,t){i.uniform2iv(this.addr,t)}function Mm(i,t){i.uniform3iv(this.addr,t)}function wm(i,t){i.uniform4iv(this.addr,t)}function ym(i,t){i.uniform1uiv(this.addr,t)}function Sm(i,t){i.uniform2uiv(this.addr,t)}function bm(i,t){i.uniform3uiv(this.addr,t)}function Em(i,t){i.uniform4uiv(this.addr,t)}function Tm(i,t,e){const n=this.cache,s=t.length,o=br(e,s);en(n,o)||(i.uniform1iv(this.addr,o),nn(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||nd,o[r])}function Am(i,t,e){const n=this.cache,s=t.length,o=br(e,s);en(n,o)||(i.uniform1iv(this.addr,o),nn(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||sd,o[r])}function Cm(i,t,e){const n=this.cache,s=t.length,o=br(e,s);en(n,o)||(i.uniform1iv(this.addr,o),nn(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||od,o[r])}function Rm(i,t,e){const n=this.cache,s=t.length,o=br(e,s);en(n,o)||(i.uniform1iv(this.addr,o),nn(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||id,o[r])}function Pm(i){switch(i){case 5126:return dm;case 35664:return um;case 35665:return fm;case 35666:return pm;case 35674:return mm;case 35675:return gm;case 35676:return xm;case 5124:case 35670:return _m;case 35667:case 35671:return vm;case 35668:case 35672:return Mm;case 35669:case 35673:return wm;case 5125:return ym;case 36294:return Sm;case 36295:return bm;case 36296:return Em;case 35678:case 36198:case 36298:case 36306:case 35682:return Tm;case 35679:case 36299:case 36307:return Am;case 35680:case 36300:case 36308:case 36293:return Cm;case 36289:case 36303:case 36311:case 36292:return Rm}}class Im{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=hm(e.type)}}class Lm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Pm(e.type)}}class zm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const ra=/(\w+)(\])?(\[|\.)?/g;function Dl(i,t){i.seq.push(t),i.map[t.id]=t}function Dm(i,t,e){const n=i.name,s=n.length;for(ra.lastIndex=0;;){const o=ra.exec(n),r=ra.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){Dl(e,l===void 0?new Im(a,i,t):new Lm(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new zm(a),Dl(e,d)),e=d}}}class mr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);Dm(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Ul(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Um=37297;let Nm=0;function Om(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const Nl=new fe;function Fm(i){Ee._getMatrix(Nl,Ee.workingColorSpace,i);const t=`mat3( ${Nl.elements.map(e=>e.toFixed(4))} )`;switch(Ee.getTransfer(i)){case Sr:return[t,"LinearTransferOETF"];case ze:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ol(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Om(i.getShaderSource(t),r)}else return s}function Bm(i,t){const e=Fm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function km(i,t){let e;switch(t){case iu:e="Linear";break;case su:e="Reinhard";break;case ou:e="Cineon";break;case Ph:e="ACESFilmic";break;case au:e="AgX";break;case cu:e="Neutral";break;case ru:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ko=new W;function Hm(){Ee.getLuminanceCoefficients(Ko);const i=Ko.x.toFixed(4),t=Ko.y.toFixed(4),e=Ko.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function Vm(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Wm(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function ro(i){return i!==""}function Fl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Bl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Xm=/^[ \t]*#include +<([\w\d./]+)>/gm;function lc(i){return i.replace(Xm,Zm)}const Ym=new Map;function Zm(i,t){let e=me[t];if(e===void 0){const n=Ym.get(t);if(n!==void 0)e=me[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return lc(e)}const qm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kl(i){return i.replace(qm,$m)}function $m(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Hl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Km(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ah?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ch?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===oi&&(t="SHADOWMAP_TYPE_VSM"),t}function jm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ns:case Os:t="ENVMAP_TYPE_CUBE";break;case yr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Jm(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Os:t="ENVMAP_MODE_REFRACTION";break}return t}function Qm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Rh:t="ENVMAP_BLENDING_MULTIPLY";break;case eu:t="ENVMAP_BLENDING_MIX";break;case nu:t="ENVMAP_BLENDING_ADD";break}return t}function tg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function eg(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=Km(e),l=jm(e),h=Jm(e),d=Qm(e),p=tg(e),u=Gm(e),g=Vm(o),x=s.createProgram();let m,f,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ro).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ro).join(`
`),f.length>0&&(f+=`
`)):(m=[Hl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),f=[Hl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ai?"#define TONE_MAPPING":"",e.toneMapping!==Ai?me.tonemapping_pars_fragment:"",e.toneMapping!==Ai?km("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,Bm("linearToOutputTexel",e.outputColorSpace),Hm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ro).join(`
`)),r=lc(r),r=Fl(r,e),r=Bl(r,e),a=lc(a),a=Fl(a,e),a=Bl(a,e),r=kl(r),a=kl(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===tl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===tl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const M=_+m+r,v=_+f+a,T=Ul(s,s.VERTEX_SHADER,M),b=Ul(s,s.FRAGMENT_SHADER,v);s.attachShader(x,T),s.attachShader(x,b),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(E){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(x).trim(),D=s.getShaderInfoLog(T).trim(),U=s.getShaderInfoLog(b).trim();let B=!0,k=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,b);else{const q=Ol(s,T,"vertex"),Y=Ol(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+I+`
`+q+`
`+Y)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(D===""||U==="")&&(k=!1);k&&(E.diagnostics={runnable:B,programLog:I,vertexShader:{log:D,prefix:m},fragmentShader:{log:U,prefix:f}})}s.deleteShader(T),s.deleteShader(b),C=new mr(s,x),y=Wm(s,x)}let C;this.getUniforms=function(){return C===void 0&&R(this),C};let y;this.getAttributes=function(){return y===void 0&&R(this),y};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,Um)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Nm++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=b,this}let ng=0;class ig{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new sg(t),e.set(t,n)),n}}class sg{constructor(t){this.id=ng++,this.code=t,this.usedTimes=0}}function og(i,t,e,n,s,o,r){const a=new Pc,c=new ig,l=new Set,h=[],d=s.logarithmicDepthBuffer,p=s.vertexTextures;let u=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,w,E,I,D){const U=I.fog,B=D.geometry,k=y.isMeshStandardMaterial?I.environment:null,q=(y.isMeshStandardMaterial?e:t).get(y.envMap||k),Y=q&&q.mapping===yr?q.image.height:null,at=g[y.type];y.precision!==null&&(u=s.getMaxPrecision(y.precision),u!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));const it=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Mt=it!==void 0?it.length:0;let St=0;B.morphAttributes.position!==void 0&&(St=1),B.morphAttributes.normal!==void 0&&(St=2),B.morphAttributes.color!==void 0&&(St=3);let xt,$,et,ot;if(at){const Me=Vn[at];xt=Me.vertexShader,$=Me.fragmentShader}else xt=y.vertexShader,$=y.fragmentShader,c.update(y),et=c.getVertexShaderID(y),ot=c.getFragmentShaderID(y);const rt=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),At=D.isInstancedMesh===!0,pt=D.isBatchedMesh===!0,Ut=!!y.map,Z=!!y.matcap,nt=!!q,L=!!y.aoMap,Et=!!y.lightMap,ft=!!y.bumpMap,It=!!y.normalMap,yt=!!y.displacementMap,Gt=!!y.emissiveMap,Pt=!!y.metalnessMap,z=!!y.roughnessMap,P=y.anisotropy>0,j=y.clearcoat>0,st=y.dispersion>0,ht=y.iridescence>0,ct=y.sheen>0,Nt=y.transmission>0,wt=P&&!!y.anisotropyMap,Bt=j&&!!y.clearcoatMap,oe=j&&!!y.clearcoatNormalMap,Ct=j&&!!y.clearcoatRoughnessMap,Vt=ht&&!!y.iridescenceMap,Qt=ht&&!!y.iridescenceThicknessMap,re=ct&&!!y.sheenColorMap,Kt=ct&&!!y.sheenRoughnessMap,ge=!!y.specularMap,le=!!y.specularColorMap,de=!!y.specularIntensityMap,Q=Nt&&!!y.transmissionMap,Wt=Nt&&!!y.thicknessMap,ut=!!y.gradientMap,vt=!!y.alphaMap,Zt=y.alphaTest>0,kt=!!y.alphaHash,ee=!!y.extensions;let Se=Ai;y.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Se=i.toneMapping);const We={shaderID:at,shaderType:y.type,shaderName:y.name,vertexShader:xt,fragmentShader:$,defines:y.defines,customVertexShaderID:et,customFragmentShaderID:ot,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:pt,batchingColor:pt&&D._colorsTexture!==null,instancing:At,instancingColor:At&&D.instanceColor!==null,instancingMorph:At&&D.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:rt===null?i.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Gs,alphaToCoverage:!!y.alphaToCoverage,map:Ut,matcap:Z,envMap:nt,envMapMode:nt&&q.mapping,envMapCubeUVHeight:Y,aoMap:L,lightMap:Et,bumpMap:ft,normalMap:It,displacementMap:p&&yt,emissiveMap:Gt,normalMapObjectSpace:It&&y.normalMapType===uu,normalMapTangentSpace:It&&y.normalMapType===Hh,metalnessMap:Pt,roughnessMap:z,anisotropy:P,anisotropyMap:wt,clearcoat:j,clearcoatMap:Bt,clearcoatNormalMap:oe,clearcoatRoughnessMap:Ct,dispersion:st,iridescence:ht,iridescenceMap:Vt,iridescenceThicknessMap:Qt,sheen:ct,sheenColorMap:re,sheenRoughnessMap:Kt,specularMap:ge,specularColorMap:le,specularIntensityMap:de,transmission:Nt,transmissionMap:Q,thicknessMap:Wt,gradientMap:ut,opaque:y.transparent===!1&&y.blending===Rs&&y.alphaToCoverage===!1,alphaMap:vt,alphaTest:Zt,alphaHash:kt,combine:y.combine,mapUv:Ut&&x(y.map.channel),aoMapUv:L&&x(y.aoMap.channel),lightMapUv:Et&&x(y.lightMap.channel),bumpMapUv:ft&&x(y.bumpMap.channel),normalMapUv:It&&x(y.normalMap.channel),displacementMapUv:yt&&x(y.displacementMap.channel),emissiveMapUv:Gt&&x(y.emissiveMap.channel),metalnessMapUv:Pt&&x(y.metalnessMap.channel),roughnessMapUv:z&&x(y.roughnessMap.channel),anisotropyMapUv:wt&&x(y.anisotropyMap.channel),clearcoatMapUv:Bt&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:oe&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ct&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Vt&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:Qt&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:re&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:Kt&&x(y.sheenRoughnessMap.channel),specularMapUv:ge&&x(y.specularMap.channel),specularColorMapUv:le&&x(y.specularColorMap.channel),specularIntensityMapUv:de&&x(y.specularIntensityMap.channel),transmissionMapUv:Q&&x(y.transmissionMap.channel),thicknessMapUv:Wt&&x(y.thicknessMap.channel),alphaMapUv:vt&&x(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(It||P),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!B.attributes.uv&&(Ut||vt),fog:!!U,useFog:y.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:_t,skinning:D.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:St,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:Se,decodeVideoTexture:Ut&&y.map.isVideoTexture===!0&&Ee.getTransfer(y.map.colorSpace)===ze,decodeVideoTextureEmissive:Gt&&y.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(y.emissiveMap.colorSpace)===ze,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ye,flipSided:y.side===Qe,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ee&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&y.extensions.multiDraw===!0||pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return We.vertexUv1s=l.has(1),We.vertexUv2s=l.has(2),We.vertexUv3s=l.has(3),l.clear(),We}function f(y){const w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(const E in y.defines)w.push(E),w.push(y.defines[E]);return y.isRawShaderMaterial===!1&&(_(w,y),M(w,y),w.push(i.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function _(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapCubeUVHeight),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.morphAttributeCount),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function M(y,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){const w=g[y.type];let E;if(w){const I=Vn[w];E=Hu.clone(I.uniforms)}else E=y.uniforms;return E}function T(y,w){let E;for(let I=0,D=h.length;I<D;I++){const U=h[I];if(U.cacheKey===w){E=U,++E.usedTimes;break}}return E===void 0&&(E=new eg(i,w,y,o),h.push(E)),E}function b(y){if(--y.usedTimes===0){const w=h.indexOf(y);h[w]=h[h.length-1],h.pop(),y.destroy()}}function R(y){c.remove(y)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:T,releaseProgram:b,releaseShaderCache:R,programs:h,dispose:C}}function rg(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function ag(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Gl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Vl(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(d,p,u,g,x,m){let f=i[t];return f===void 0?(f={id:d.id,object:d,geometry:p,material:u,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},i[t]=f):(f.id=d.id,f.object=d,f.geometry=p,f.material=u,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=x,f.group=m),t++,f}function a(d,p,u,g,x,m){const f=r(d,p,u,g,x,m);u.transmission>0?n.push(f):u.transparent===!0?s.push(f):e.push(f)}function c(d,p,u,g,x,m){const f=r(d,p,u,g,x,m);u.transmission>0?n.unshift(f):u.transparent===!0?s.unshift(f):e.unshift(f)}function l(d,p){e.length>1&&e.sort(d||ag),n.length>1&&n.sort(p||Gl),s.length>1&&s.sort(p||Gl)}function h(){for(let d=t,p=i.length;d<p;d++){const u=i[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:h,sort:l}}function cg(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new Vl,i.set(n,[r])):s>=o.length?(r=new Vl,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function lg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new W,color:new he};break;case"SpotLight":e={position:new W,direction:new W,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new he,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new he,groundColor:new he};break;case"RectAreaLight":e={color:new he,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function hg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let dg=0;function ug(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function fg(i){const t=new lg,e=hg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new W);const s=new W,o=new Ie,r=new Ie;function a(l){let h=0,d=0,p=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let u=0,g=0,x=0,m=0,f=0,_=0,M=0,v=0,T=0,b=0,R=0;l.sort(ug);for(let y=0,w=l.length;y<w;y++){const E=l[y],I=E.color,D=E.intensity,U=E.distance,B=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=I.r*D,d+=I.g*D,p+=I.b*D;else if(E.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(E.sh.coefficients[k],D);R++}else if(E.isDirectionalLight){const k=t.get(E);if(k.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const q=E.shadow,Y=e.get(E);Y.shadowIntensity=q.intensity,Y.shadowBias=q.bias,Y.shadowNormalBias=q.normalBias,Y.shadowRadius=q.radius,Y.shadowMapSize=q.mapSize,n.directionalShadow[u]=Y,n.directionalShadowMap[u]=B,n.directionalShadowMatrix[u]=E.shadow.matrix,_++}n.directional[u]=k,u++}else if(E.isSpotLight){const k=t.get(E);k.position.setFromMatrixPosition(E.matrixWorld),k.color.copy(I).multiplyScalar(D),k.distance=U,k.coneCos=Math.cos(E.angle),k.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),k.decay=E.decay,n.spot[x]=k;const q=E.shadow;if(E.map&&(n.spotLightMap[T]=E.map,T++,q.updateMatrices(E),E.castShadow&&b++),n.spotLightMatrix[x]=q.matrix,E.castShadow){const Y=e.get(E);Y.shadowIntensity=q.intensity,Y.shadowBias=q.bias,Y.shadowNormalBias=q.normalBias,Y.shadowRadius=q.radius,Y.shadowMapSize=q.mapSize,n.spotShadow[x]=Y,n.spotShadowMap[x]=B,v++}x++}else if(E.isRectAreaLight){const k=t.get(E);k.color.copy(I).multiplyScalar(D),k.halfWidth.set(E.width*.5,0,0),k.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=k,m++}else if(E.isPointLight){const k=t.get(E);if(k.color.copy(E.color).multiplyScalar(E.intensity),k.distance=E.distance,k.decay=E.decay,E.castShadow){const q=E.shadow,Y=e.get(E);Y.shadowIntensity=q.intensity,Y.shadowBias=q.bias,Y.shadowNormalBias=q.normalBias,Y.shadowRadius=q.radius,Y.shadowMapSize=q.mapSize,Y.shadowCameraNear=q.camera.near,Y.shadowCameraFar=q.camera.far,n.pointShadow[g]=Y,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=E.shadow.matrix,M++}n.point[g]=k,g++}else if(E.isHemisphereLight){const k=t.get(E);k.skyColor.copy(E.color).multiplyScalar(D),k.groundColor.copy(E.groundColor).multiplyScalar(D),n.hemi[f]=k,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=$t.LTC_FLOAT_1,n.rectAreaLTC2=$t.LTC_FLOAT_2):(n.rectAreaLTC1=$t.LTC_HALF_1,n.rectAreaLTC2=$t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=p;const C=n.hash;(C.directionalLength!==u||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==f||C.numDirectionalShadows!==_||C.numPointShadows!==M||C.numSpotShadows!==v||C.numSpotMaps!==T||C.numLightProbes!==R)&&(n.directional.length=u,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+T-b,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=R,C.directionalLength=u,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=f,C.numDirectionalShadows=_,C.numPointShadows=M,C.numSpotShadows=v,C.numSpotMaps=T,C.numLightProbes=R,n.version=dg++)}function c(l,h){let d=0,p=0,u=0,g=0,x=0;const m=h.matrixWorldInverse;for(let f=0,_=l.length;f<_;f++){const M=l[f];if(M.isDirectionalLight){const v=n.directional[d];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(M.isSpotLight){const v=n.spot[u];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(M.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),r.identity(),o.copy(M.matrixWorld),o.premultiply(m),r.extractRotation(o),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(r),v.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){const v=n.point[p];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){const v=n.hemi[x];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function Wl(i){const t=new fg(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function pg(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new Wl(i),t.set(s,[a])):o>=r.length?(a=new Wl(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class mg extends Ws{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=hu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class gg extends Ws{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const xg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_g=`uniform sampler2D shadow_pass;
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
}`;function vg(i,t,e){let n=new Ic;const s=new mt,o=new mt,r=new Ne,a=new mg({depthPacking:du}),c=new gg,l={},h=e.maxTextureSize,d={[zi]:Qe,[Qe]:zi,[ye]:ye},p=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:xg,fragmentShader:_g}),u=p.clone();u.defines.HORIZONTAL_PASS=1;const g=new Re;g.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new S(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ah;let f=this.type;this.render=function(b,R,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const y=i.getRenderTarget(),w=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Ti),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const D=f!==oi&&this.type===oi,U=f===oi&&this.type!==oi;for(let B=0,k=b.length;B<k;B++){const q=b[B],Y=q.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);const at=Y.getFrameExtents();if(s.multiply(at),o.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/at.x),s.x=o.x*at.x,Y.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/at.y),s.y=o.y*at.y,Y.mapSize.y=o.y)),Y.map===null||D===!0||U===!0){const Mt=this.type!==oi?{minFilter:Tn,magFilter:Tn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Ji(s.x,s.y,Mt),Y.map.texture.name=q.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();const it=Y.getViewportCount();for(let Mt=0;Mt<it;Mt++){const St=Y.getViewport(Mt);r.set(o.x*St.x,o.y*St.y,o.x*St.z,o.y*St.w),I.viewport(r),Y.updateMatrices(q,Mt),n=Y.getFrustum(),v(R,C,Y.camera,q,this.type)}Y.isPointLightShadow!==!0&&this.type===oi&&_(Y,C),Y.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(y,w,E)};function _(b,R){const C=t.update(x);p.defines.VSM_SAMPLES!==b.blurSamples&&(p.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Ji(s.x,s.y)),p.uniforms.shadow_pass.value=b.map.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(R,null,C,p,x,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(R,null,C,u,x,null)}function M(b,R,C,y){let w=null;const E=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(E!==void 0)w=E;else if(w=C.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const I=w.uuid,D=R.uuid;let U=l[I];U===void 0&&(U={},l[I]=U);let B=U[D];B===void 0&&(B=w.clone(),U[D]=B,R.addEventListener("dispose",T)),w=B}if(w.visible=R.visible,w.wireframe=R.wireframe,y===oi?w.side=R.shadowSide!==null?R.shadowSide:R.side:w.side=R.shadowSide!==null?R.shadowSide:d[R.side],w.alphaMap=R.alphaMap,w.alphaTest=R.alphaTest,w.map=R.map,w.clipShadows=R.clipShadows,w.clippingPlanes=R.clippingPlanes,w.clipIntersection=R.clipIntersection,w.displacementMap=R.displacementMap,w.displacementScale=R.displacementScale,w.displacementBias=R.displacementBias,w.wireframeLinewidth=R.wireframeLinewidth,w.linewidth=R.linewidth,C.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const I=i.properties.get(w);I.light=C}return w}function v(b,R,C,y,w){if(b.visible===!1)return;if(b.layers.test(R.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&w===oi)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);const D=t.update(b),U=b.material;if(Array.isArray(U)){const B=D.groups;for(let k=0,q=B.length;k<q;k++){const Y=B[k],at=U[Y.materialIndex];if(at&&at.visible){const it=M(b,at,y,w);b.onBeforeShadow(i,b,R,C,D,it,Y),i.renderBufferDirect(C,null,D,it,b,Y),b.onAfterShadow(i,b,R,C,D,it,Y)}}}else if(U.visible){const B=M(b,U,y,w);b.onBeforeShadow(i,b,R,C,D,B,null),i.renderBufferDirect(C,null,D,B,b,null),b.onAfterShadow(i,b,R,C,D,B,null)}}const I=b.children;for(let D=0,U=I.length;D<U;D++)v(I[D],R,C,y,w)}function T(b){b.target.removeEventListener("dispose",T);for(const C in l){const y=l[C],w=b.target.uuid;w in y&&(y[w].dispose(),delete y[w])}}}const Mg={[Ea]:Ta,[Aa]:Pa,[Ca]:Ia,[Us]:Ra,[Ta]:Ea,[Pa]:Aa,[Ia]:Ca,[Ra]:Us};function wg(i,t){function e(){let Q=!1;const Wt=new Ne;let ut=null;const vt=new Ne(0,0,0,0);return{setMask:function(Zt){ut!==Zt&&!Q&&(i.colorMask(Zt,Zt,Zt,Zt),ut=Zt)},setLocked:function(Zt){Q=Zt},setClear:function(Zt,kt,ee,Se,We){We===!0&&(Zt*=Se,kt*=Se,ee*=Se),Wt.set(Zt,kt,ee,Se),vt.equals(Wt)===!1&&(i.clearColor(Zt,kt,ee,Se),vt.copy(Wt))},reset:function(){Q=!1,ut=null,vt.set(-1,0,0,0)}}}function n(){let Q=!1,Wt=!1,ut=null,vt=null,Zt=null;return{setReversed:function(kt){if(Wt!==kt){const ee=t.get("EXT_clip_control");Wt?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT);const Se=Zt;Zt=null,this.setClear(Se)}Wt=kt},getReversed:function(){return Wt},setTest:function(kt){kt?rt(i.DEPTH_TEST):_t(i.DEPTH_TEST)},setMask:function(kt){ut!==kt&&!Q&&(i.depthMask(kt),ut=kt)},setFunc:function(kt){if(Wt&&(kt=Mg[kt]),vt!==kt){switch(kt){case Ea:i.depthFunc(i.NEVER);break;case Ta:i.depthFunc(i.ALWAYS);break;case Aa:i.depthFunc(i.LESS);break;case Us:i.depthFunc(i.LEQUAL);break;case Ca:i.depthFunc(i.EQUAL);break;case Ra:i.depthFunc(i.GEQUAL);break;case Pa:i.depthFunc(i.GREATER);break;case Ia:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=kt}},setLocked:function(kt){Q=kt},setClear:function(kt){Zt!==kt&&(Wt&&(kt=1-kt),i.clearDepth(kt),Zt=kt)},reset:function(){Q=!1,ut=null,vt=null,Zt=null,Wt=!1}}}function s(){let Q=!1,Wt=null,ut=null,vt=null,Zt=null,kt=null,ee=null,Se=null,We=null;return{setTest:function(Me){Q||(Me?rt(i.STENCIL_TEST):_t(i.STENCIL_TEST))},setMask:function(Me){Wt!==Me&&!Q&&(i.stencilMask(Me),Wt=Me)},setFunc:function(Me,sn,cn){(ut!==Me||vt!==sn||Zt!==cn)&&(i.stencilFunc(Me,sn,cn),ut=Me,vt=sn,Zt=cn)},setOp:function(Me,sn,cn){(kt!==Me||ee!==sn||Se!==cn)&&(i.stencilOp(Me,sn,cn),kt=Me,ee=sn,Se=cn)},setLocked:function(Me){Q=Me},setClear:function(Me){We!==Me&&(i.clearStencil(Me),We=Me)},reset:function(){Q=!1,Wt=null,ut=null,vt=null,Zt=null,kt=null,ee=null,Se=null,We=null}}}const o=new e,r=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},d={},p=new WeakMap,u=[],g=null,x=!1,m=null,f=null,_=null,M=null,v=null,T=null,b=null,R=new he(0,0,0),C=0,y=!1,w=null,E=null,I=null,D=null,U=null;const B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,q=0;const Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(Y)[1]),k=q>=1):Y.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),k=q>=2);let at=null,it={};const Mt=i.getParameter(i.SCISSOR_BOX),St=i.getParameter(i.VIEWPORT),xt=new Ne().fromArray(Mt),$=new Ne().fromArray(St);function et(Q,Wt,ut,vt){const Zt=new Uint8Array(4),kt=i.createTexture();i.bindTexture(Q,kt),i.texParameteri(Q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ee=0;ee<ut;ee++)Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?i.texImage3D(Wt,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,Zt):i.texImage2D(Wt+ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Zt);return kt}const ot={};ot[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),ot[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ot[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),rt(i.DEPTH_TEST),r.setFunc(Us),ft(!1),It($c),rt(i.CULL_FACE),L(Ti);function rt(Q){h[Q]!==!0&&(i.enable(Q),h[Q]=!0)}function _t(Q){h[Q]!==!1&&(i.disable(Q),h[Q]=!1)}function At(Q,Wt){return d[Q]!==Wt?(i.bindFramebuffer(Q,Wt),d[Q]=Wt,Q===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Wt),Q===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Wt),!0):!1}function pt(Q,Wt){let ut=u,vt=!1;if(Q){ut=p.get(Wt),ut===void 0&&(ut=[],p.set(Wt,ut));const Zt=Q.textures;if(ut.length!==Zt.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let kt=0,ee=Zt.length;kt<ee;kt++)ut[kt]=i.COLOR_ATTACHMENT0+kt;ut.length=Zt.length,vt=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,vt=!0);vt&&i.drawBuffers(ut)}function Ut(Q){return g!==Q?(i.useProgram(Q),g=Q,!0):!1}const Z={[Zi]:i.FUNC_ADD,[Fd]:i.FUNC_SUBTRACT,[Bd]:i.FUNC_REVERSE_SUBTRACT};Z[kd]=i.MIN,Z[Hd]=i.MAX;const nt={[Gd]:i.ZERO,[Vd]:i.ONE,[Wd]:i.SRC_COLOR,[Sa]:i.SRC_ALPHA,[Kd]:i.SRC_ALPHA_SATURATE,[qd]:i.DST_COLOR,[Yd]:i.DST_ALPHA,[Xd]:i.ONE_MINUS_SRC_COLOR,[ba]:i.ONE_MINUS_SRC_ALPHA,[$d]:i.ONE_MINUS_DST_COLOR,[Zd]:i.ONE_MINUS_DST_ALPHA,[jd]:i.CONSTANT_COLOR,[Jd]:i.ONE_MINUS_CONSTANT_COLOR,[Qd]:i.CONSTANT_ALPHA,[tu]:i.ONE_MINUS_CONSTANT_ALPHA};function L(Q,Wt,ut,vt,Zt,kt,ee,Se,We,Me){if(Q===Ti){x===!0&&(_t(i.BLEND),x=!1);return}if(x===!1&&(rt(i.BLEND),x=!0),Q!==Od){if(Q!==m||Me!==y){if((f!==Zi||v!==Zi)&&(i.blendEquation(i.FUNC_ADD),f=Zi,v=Zi),Me)switch(Q){case Rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kc:i.blendFunc(i.ONE,i.ONE);break;case jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}else switch(Q){case Rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}_=null,M=null,T=null,b=null,R.set(0,0,0),C=0,m=Q,y=Me}return}Zt=Zt||Wt,kt=kt||ut,ee=ee||vt,(Wt!==f||Zt!==v)&&(i.blendEquationSeparate(Z[Wt],Z[Zt]),f=Wt,v=Zt),(ut!==_||vt!==M||kt!==T||ee!==b)&&(i.blendFuncSeparate(nt[ut],nt[vt],nt[kt],nt[ee]),_=ut,M=vt,T=kt,b=ee),(Se.equals(R)===!1||We!==C)&&(i.blendColor(Se.r,Se.g,Se.b,We),R.copy(Se),C=We),m=Q,y=!1}function Et(Q,Wt){Q.side===ye?_t(i.CULL_FACE):rt(i.CULL_FACE);let ut=Q.side===Qe;Wt&&(ut=!ut),ft(ut),Q.blending===Rs&&Q.transparent===!1?L(Ti):L(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),r.setFunc(Q.depthFunc),r.setTest(Q.depthTest),r.setMask(Q.depthWrite),o.setMask(Q.colorWrite);const vt=Q.stencilWrite;a.setTest(vt),vt&&(a.setMask(Q.stencilWriteMask),a.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),a.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),Gt(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):_t(i.SAMPLE_ALPHA_TO_COVERAGE)}function ft(Q){w!==Q&&(Q?i.frontFace(i.CW):i.frontFace(i.CCW),w=Q)}function It(Q){Q!==Ud?(rt(i.CULL_FACE),Q!==E&&(Q===$c?i.cullFace(i.BACK):Q===Nd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_t(i.CULL_FACE),E=Q}function yt(Q){Q!==I&&(k&&i.lineWidth(Q),I=Q)}function Gt(Q,Wt,ut){Q?(rt(i.POLYGON_OFFSET_FILL),(D!==Wt||U!==ut)&&(i.polygonOffset(Wt,ut),D=Wt,U=ut)):_t(i.POLYGON_OFFSET_FILL)}function Pt(Q){Q?rt(i.SCISSOR_TEST):_t(i.SCISSOR_TEST)}function z(Q){Q===void 0&&(Q=i.TEXTURE0+B-1),at!==Q&&(i.activeTexture(Q),at=Q)}function P(Q,Wt,ut){ut===void 0&&(at===null?ut=i.TEXTURE0+B-1:ut=at);let vt=it[ut];vt===void 0&&(vt={type:void 0,texture:void 0},it[ut]=vt),(vt.type!==Q||vt.texture!==Wt)&&(at!==ut&&(i.activeTexture(ut),at=ut),i.bindTexture(Q,Wt||ot[Q]),vt.type=Q,vt.texture=Wt)}function j(){const Q=it[at];Q!==void 0&&Q.type!==void 0&&(i.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function st(){try{i.compressedTexImage2D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ht(){try{i.compressedTexImage3D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ct(){try{i.texSubImage2D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Nt(){try{i.texSubImage3D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function wt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Bt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function oe(){try{i.texStorage2D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Ct(){try{i.texStorage3D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Vt(){try{i.texImage2D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Qt(){try{i.texImage3D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function re(Q){xt.equals(Q)===!1&&(i.scissor(Q.x,Q.y,Q.z,Q.w),xt.copy(Q))}function Kt(Q){$.equals(Q)===!1&&(i.viewport(Q.x,Q.y,Q.z,Q.w),$.copy(Q))}function ge(Q,Wt){let ut=l.get(Wt);ut===void 0&&(ut=new WeakMap,l.set(Wt,ut));let vt=ut.get(Q);vt===void 0&&(vt=i.getUniformBlockIndex(Wt,Q.name),ut.set(Q,vt))}function le(Q,Wt){const vt=l.get(Wt).get(Q);c.get(Wt)!==vt&&(i.uniformBlockBinding(Wt,vt,Q.__bindingPointIndex),c.set(Wt,vt))}function de(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},at=null,it={},d={},p=new WeakMap,u=[],g=null,x=!1,m=null,f=null,_=null,M=null,v=null,T=null,b=null,R=new he(0,0,0),C=0,y=!1,w=null,E=null,I=null,D=null,U=null,xt.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:rt,disable:_t,bindFramebuffer:At,drawBuffers:pt,useProgram:Ut,setBlending:L,setMaterial:Et,setFlipSided:ft,setCullFace:It,setLineWidth:yt,setPolygonOffset:Gt,setScissorTest:Pt,activeTexture:z,bindTexture:P,unbindTexture:j,compressedTexImage2D:st,compressedTexImage3D:ht,texImage2D:Vt,texImage3D:Qt,updateUBOMapping:ge,uniformBlockBinding:le,texStorage2D:oe,texStorage3D:Ct,texSubImage2D:ct,texSubImage3D:Nt,compressedTexSubImage2D:wt,compressedTexSubImage3D:Bt,scissor:re,viewport:Kt,reset:de}}function Xl(i,t,e,n){const s=yg(n);switch(e){case Uh:return i*t;case Oh:return i*t;case Fh:return i*t*2;case Tc:return i*t/s.components*s.byteLength;case Ac:return i*t/s.components*s.byteLength;case Bh:return i*t*2/s.components*s.byteLength;case Cc:return i*t*2/s.components*s.byteLength;case Nh:return i*t*3/s.components*s.byteLength;case Hn:return i*t*4/s.components*s.byteLength;case Rc:return i*t*4/s.components*s.byteLength;case hr:case dr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ur:case fr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Na:case Fa:return Math.max(i,16)*Math.max(t,8)/4;case Ua:case Oa:return Math.max(i,8)*Math.max(t,8)/2;case Ba:case ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Va:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Wa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Xa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ya:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Za:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case qa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case $a:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ja:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Qa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case tc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ec:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case pr:case nc:case ic:return Math.ceil(i/4)*Math.ceil(t/4)*16;case kh:case sc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case oc:case rc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yg(i){switch(i){case di:case Lh:return{byteLength:1,components:1};case po:case zh:case bo:return{byteLength:2,components:1};case bc:case Ec:return{byteLength:2,components:4};case ji:case Sc:case Zn:return{byteLength:4,components:1};case Dh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Sg(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new mt,h=new WeakMap;let d;const p=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(z,P){return u?new OffscreenCanvas(z,P):mo("canvas")}function x(z,P,j){let st=1;const ht=Pt(z);if((ht.width>j||ht.height>j)&&(st=j/Math.max(ht.width,ht.height)),st<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){const ct=Math.floor(st*ht.width),Nt=Math.floor(st*ht.height);d===void 0&&(d=g(ct,Nt));const wt=P?g(ct,Nt):d;return wt.width=ct,wt.height=Nt,wt.getContext("2d").drawImage(z,0,0,ct,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+ct+"x"+Nt+")."),wt}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),z;return z}function m(z){return z.generateMipmaps}function f(z){i.generateMipmap(z)}function _(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(z,P,j,st,ht=!1){if(z!==null){if(i[z]!==void 0)return i[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let ct=P;if(P===i.RED&&(j===i.FLOAT&&(ct=i.R32F),j===i.HALF_FLOAT&&(ct=i.R16F),j===i.UNSIGNED_BYTE&&(ct=i.R8)),P===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(ct=i.R8UI),j===i.UNSIGNED_SHORT&&(ct=i.R16UI),j===i.UNSIGNED_INT&&(ct=i.R32UI),j===i.BYTE&&(ct=i.R8I),j===i.SHORT&&(ct=i.R16I),j===i.INT&&(ct=i.R32I)),P===i.RG&&(j===i.FLOAT&&(ct=i.RG32F),j===i.HALF_FLOAT&&(ct=i.RG16F),j===i.UNSIGNED_BYTE&&(ct=i.RG8)),P===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(ct=i.RG8UI),j===i.UNSIGNED_SHORT&&(ct=i.RG16UI),j===i.UNSIGNED_INT&&(ct=i.RG32UI),j===i.BYTE&&(ct=i.RG8I),j===i.SHORT&&(ct=i.RG16I),j===i.INT&&(ct=i.RG32I)),P===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(ct=i.RGB8UI),j===i.UNSIGNED_SHORT&&(ct=i.RGB16UI),j===i.UNSIGNED_INT&&(ct=i.RGB32UI),j===i.BYTE&&(ct=i.RGB8I),j===i.SHORT&&(ct=i.RGB16I),j===i.INT&&(ct=i.RGB32I)),P===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(ct=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(ct=i.RGBA16UI),j===i.UNSIGNED_INT&&(ct=i.RGBA32UI),j===i.BYTE&&(ct=i.RGBA8I),j===i.SHORT&&(ct=i.RGBA16I),j===i.INT&&(ct=i.RGBA32I)),P===i.RGB&&j===i.UNSIGNED_INT_5_9_9_9_REV&&(ct=i.RGB9_E5),P===i.RGBA){const Nt=ht?Sr:Ee.getTransfer(st);j===i.FLOAT&&(ct=i.RGBA32F),j===i.HALF_FLOAT&&(ct=i.RGBA16F),j===i.UNSIGNED_BYTE&&(ct=Nt===ze?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT_4_4_4_4&&(ct=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(ct=i.RGB5_A1)}return(ct===i.R16F||ct===i.R32F||ct===i.RG16F||ct===i.RG32F||ct===i.RGBA16F||ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function v(z,P){let j;return z?P===null||P===ji||P===Fs?j=i.DEPTH24_STENCIL8:P===Zn?j=i.DEPTH32F_STENCIL8:P===po&&(j=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===ji||P===Fs?j=i.DEPTH_COMPONENT24:P===Zn?j=i.DEPTH_COMPONENT32F:P===po&&(j=i.DEPTH_COMPONENT16),j}function T(z,P){return m(z)===!0||z.isFramebufferTexture&&z.minFilter!==Tn&&z.minFilter!==Yn?Math.log2(Math.max(P.width,P.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?P.mipmaps.length:1}function b(z){const P=z.target;P.removeEventListener("dispose",b),C(P),P.isVideoTexture&&h.delete(P)}function R(z){const P=z.target;P.removeEventListener("dispose",R),w(P)}function C(z){const P=n.get(z);if(P.__webglInit===void 0)return;const j=z.source,st=p.get(j);if(st){const ht=st[P.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&y(z),Object.keys(st).length===0&&p.delete(j)}n.remove(z)}function y(z){const P=n.get(z);i.deleteTexture(P.__webglTexture);const j=z.source,st=p.get(j);delete st[P.__cacheKey],r.memory.textures--}function w(z){const P=n.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),n.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(P.__webglFramebuffer[st]))for(let ht=0;ht<P.__webglFramebuffer[st].length;ht++)i.deleteFramebuffer(P.__webglFramebuffer[st][ht]);else i.deleteFramebuffer(P.__webglFramebuffer[st]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[st])}else{if(Array.isArray(P.__webglFramebuffer))for(let st=0;st<P.__webglFramebuffer.length;st++)i.deleteFramebuffer(P.__webglFramebuffer[st]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let st=0;st<P.__webglColorRenderbuffer.length;st++)P.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[st]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}const j=z.textures;for(let st=0,ht=j.length;st<ht;st++){const ct=n.get(j[st]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),r.memory.textures--),n.remove(j[st])}n.remove(z)}let E=0;function I(){E=0}function D(){const z=E;return z>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+s.maxTextures),E+=1,z}function U(z){const P=[];return P.push(z.wrapS),P.push(z.wrapT),P.push(z.wrapR||0),P.push(z.magFilter),P.push(z.minFilter),P.push(z.anisotropy),P.push(z.internalFormat),P.push(z.format),P.push(z.type),P.push(z.generateMipmaps),P.push(z.premultiplyAlpha),P.push(z.flipY),P.push(z.unpackAlignment),P.push(z.colorSpace),P.join()}function B(z,P){const j=n.get(z);if(z.isVideoTexture&&yt(z),z.isRenderTargetTexture===!1&&z.version>0&&j.__version!==z.version){const st=z.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(j,z,P);return}}e.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+P)}function k(z,P){const j=n.get(z);if(z.version>0&&j.__version!==z.version){$(j,z,P);return}e.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+P)}function q(z,P){const j=n.get(z);if(z.version>0&&j.__version!==z.version){$(j,z,P);return}e.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+P)}function Y(z,P){const j=n.get(z);if(z.version>0&&j.__version!==z.version){et(j,z,P);return}e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+P)}const at={[Ke]:i.REPEAT,[yi]:i.CLAMP_TO_EDGE,[Da]:i.MIRRORED_REPEAT},it={[Tn]:i.NEAREST,[lu]:i.NEAREST_MIPMAP_NEAREST,[Po]:i.NEAREST_MIPMAP_LINEAR,[Yn]:i.LINEAR,[Lr]:i.LINEAR_MIPMAP_NEAREST,[$i]:i.LINEAR_MIPMAP_LINEAR},Mt={[fu]:i.NEVER,[vu]:i.ALWAYS,[pu]:i.LESS,[Gh]:i.LEQUAL,[mu]:i.EQUAL,[_u]:i.GEQUAL,[gu]:i.GREATER,[xu]:i.NOTEQUAL};function St(z,P){if(P.type===Zn&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===Yn||P.magFilter===Lr||P.magFilter===Po||P.magFilter===$i||P.minFilter===Yn||P.minFilter===Lr||P.minFilter===Po||P.minFilter===$i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(z,i.TEXTURE_WRAP_S,at[P.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,at[P.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,at[P.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,it[P.magFilter]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,it[P.minFilter]),P.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,Mt[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Tn||P.minFilter!==Po&&P.minFilter!==$i||P.type===Zn&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){const j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(z,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function xt(z,P){let j=!1;z.__webglInit===void 0&&(z.__webglInit=!0,P.addEventListener("dispose",b));const st=P.source;let ht=p.get(st);ht===void 0&&(ht={},p.set(st,ht));const ct=U(P);if(ct!==z.__cacheKey){ht[ct]===void 0&&(ht[ct]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,j=!0),ht[ct].usedTimes++;const Nt=ht[z.__cacheKey];Nt!==void 0&&(ht[z.__cacheKey].usedTimes--,Nt.usedTimes===0&&y(P)),z.__cacheKey=ct,z.__webglTexture=ht[ct].texture}return j}function $(z,P,j){let st=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(st=i.TEXTURE_3D);const ht=xt(z,P),ct=P.source;e.bindTexture(st,z.__webglTexture,i.TEXTURE0+j);const Nt=n.get(ct);if(ct.version!==Nt.__version||ht===!0){e.activeTexture(i.TEXTURE0+j);const wt=Ee.getPrimaries(Ee.workingColorSpace),Bt=P.colorSpace===wi?null:Ee.getPrimaries(P.colorSpace),oe=P.colorSpace===wi||wt===Bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let Ct=x(P.image,!1,s.maxTextureSize);Ct=Gt(P,Ct);const Vt=o.convert(P.format,P.colorSpace),Qt=o.convert(P.type);let re=M(P.internalFormat,Vt,Qt,P.colorSpace,P.isVideoTexture);St(st,P);let Kt;const ge=P.mipmaps,le=P.isVideoTexture!==!0,de=Nt.__version===void 0||ht===!0,Q=ct.dataReady,Wt=T(P,Ct);if(P.isDepthTexture)re=v(P.format===Bs,P.type),de&&(le?e.texStorage2D(i.TEXTURE_2D,1,re,Ct.width,Ct.height):e.texImage2D(i.TEXTURE_2D,0,re,Ct.width,Ct.height,0,Vt,Qt,null));else if(P.isDataTexture)if(ge.length>0){le&&de&&e.texStorage2D(i.TEXTURE_2D,Wt,re,ge[0].width,ge[0].height);for(let ut=0,vt=ge.length;ut<vt;ut++)Kt=ge[ut],le?Q&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Kt.width,Kt.height,Vt,Qt,Kt.data):e.texImage2D(i.TEXTURE_2D,ut,re,Kt.width,Kt.height,0,Vt,Qt,Kt.data);P.generateMipmaps=!1}else le?(de&&e.texStorage2D(i.TEXTURE_2D,Wt,re,Ct.width,Ct.height),Q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct.width,Ct.height,Vt,Qt,Ct.data)):e.texImage2D(i.TEXTURE_2D,0,re,Ct.width,Ct.height,0,Vt,Qt,Ct.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){le&&de&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,re,ge[0].width,ge[0].height,Ct.depth);for(let ut=0,vt=ge.length;ut<vt;ut++)if(Kt=ge[ut],P.format!==Hn)if(Vt!==null)if(le){if(Q)if(P.layerUpdates.size>0){const Zt=Xl(Kt.width,Kt.height,P.format,P.type);for(const kt of P.layerUpdates){const ee=Kt.data.subarray(kt*Zt/Kt.data.BYTES_PER_ELEMENT,(kt+1)*Zt/Kt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,kt,Kt.width,Kt.height,1,Vt,ee)}P.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,Kt.width,Kt.height,Ct.depth,Vt,Kt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,re,Kt.width,Kt.height,Ct.depth,0,Kt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Q&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,Kt.width,Kt.height,Ct.depth,Vt,Qt,Kt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,re,Kt.width,Kt.height,Ct.depth,0,Vt,Qt,Kt.data)}else{le&&de&&e.texStorage2D(i.TEXTURE_2D,Wt,re,ge[0].width,ge[0].height);for(let ut=0,vt=ge.length;ut<vt;ut++)Kt=ge[ut],P.format!==Hn?Vt!==null?le?Q&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,Kt.width,Kt.height,Vt,Kt.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,re,Kt.width,Kt.height,0,Kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Q&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Kt.width,Kt.height,Vt,Qt,Kt.data):e.texImage2D(i.TEXTURE_2D,ut,re,Kt.width,Kt.height,0,Vt,Qt,Kt.data)}else if(P.isDataArrayTexture)if(le){if(de&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,re,Ct.width,Ct.height,Ct.depth),Q)if(P.layerUpdates.size>0){const ut=Xl(Ct.width,Ct.height,P.format,P.type);for(const vt of P.layerUpdates){const Zt=Ct.data.subarray(vt*ut/Ct.data.BYTES_PER_ELEMENT,(vt+1)*ut/Ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,vt,Ct.width,Ct.height,1,Vt,Qt,Zt)}P.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ct.width,Ct.height,Ct.depth,Vt,Qt,Ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,re,Ct.width,Ct.height,Ct.depth,0,Vt,Qt,Ct.data);else if(P.isData3DTexture)le?(de&&e.texStorage3D(i.TEXTURE_3D,Wt,re,Ct.width,Ct.height,Ct.depth),Q&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ct.width,Ct.height,Ct.depth,Vt,Qt,Ct.data)):e.texImage3D(i.TEXTURE_3D,0,re,Ct.width,Ct.height,Ct.depth,0,Vt,Qt,Ct.data);else if(P.isFramebufferTexture){if(de)if(le)e.texStorage2D(i.TEXTURE_2D,Wt,re,Ct.width,Ct.height);else{let ut=Ct.width,vt=Ct.height;for(let Zt=0;Zt<Wt;Zt++)e.texImage2D(i.TEXTURE_2D,Zt,re,ut,vt,0,Vt,Qt,null),ut>>=1,vt>>=1}}else if(ge.length>0){if(le&&de){const ut=Pt(ge[0]);e.texStorage2D(i.TEXTURE_2D,Wt,re,ut.width,ut.height)}for(let ut=0,vt=ge.length;ut<vt;ut++)Kt=ge[ut],le?Q&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Vt,Qt,Kt):e.texImage2D(i.TEXTURE_2D,ut,re,Vt,Qt,Kt);P.generateMipmaps=!1}else if(le){if(de){const ut=Pt(Ct);e.texStorage2D(i.TEXTURE_2D,Wt,re,ut.width,ut.height)}Q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Vt,Qt,Ct)}else e.texImage2D(i.TEXTURE_2D,0,re,Vt,Qt,Ct);m(P)&&f(st),Nt.__version=ct.version,P.onUpdate&&P.onUpdate(P)}z.__version=P.version}function et(z,P,j){if(P.image.length!==6)return;const st=xt(z,P),ht=P.source;e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+j);const ct=n.get(ht);if(ht.version!==ct.__version||st===!0){e.activeTexture(i.TEXTURE0+j);const Nt=Ee.getPrimaries(Ee.workingColorSpace),wt=P.colorSpace===wi?null:Ee.getPrimaries(P.colorSpace),Bt=P.colorSpace===wi||Nt===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);const oe=P.isCompressedTexture||P.image[0].isCompressedTexture,Ct=P.image[0]&&P.image[0].isDataTexture,Vt=[];for(let vt=0;vt<6;vt++)!oe&&!Ct?Vt[vt]=x(P.image[vt],!0,s.maxCubemapSize):Vt[vt]=Ct?P.image[vt].image:P.image[vt],Vt[vt]=Gt(P,Vt[vt]);const Qt=Vt[0],re=o.convert(P.format,P.colorSpace),Kt=o.convert(P.type),ge=M(P.internalFormat,re,Kt,P.colorSpace),le=P.isVideoTexture!==!0,de=ct.__version===void 0||st===!0,Q=ht.dataReady;let Wt=T(P,Qt);St(i.TEXTURE_CUBE_MAP,P);let ut;if(oe){le&&de&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,ge,Qt.width,Qt.height);for(let vt=0;vt<6;vt++){ut=Vt[vt].mipmaps;for(let Zt=0;Zt<ut.length;Zt++){const kt=ut[Zt];P.format!==Hn?re!==null?le?Q&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Zt,0,0,kt.width,kt.height,re,kt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Zt,ge,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):le?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Zt,0,0,kt.width,kt.height,re,Kt,kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Zt,ge,kt.width,kt.height,0,re,Kt,kt.data)}}}else{if(ut=P.mipmaps,le&&de){ut.length>0&&Wt++;const vt=Pt(Vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,ge,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(Ct){le?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Vt[vt].width,Vt[vt].height,re,Kt,Vt[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ge,Vt[vt].width,Vt[vt].height,0,re,Kt,Vt[vt].data);for(let Zt=0;Zt<ut.length;Zt++){const ee=ut[Zt].image[vt].image;le?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Zt+1,0,0,ee.width,ee.height,re,Kt,ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Zt+1,ge,ee.width,ee.height,0,re,Kt,ee.data)}}else{le?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,re,Kt,Vt[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ge,re,Kt,Vt[vt]);for(let Zt=0;Zt<ut.length;Zt++){const kt=ut[Zt];le?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Zt+1,0,0,re,Kt,kt.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Zt+1,ge,re,Kt,kt.image[vt])}}}m(P)&&f(i.TEXTURE_CUBE_MAP),ct.__version=ht.version,P.onUpdate&&P.onUpdate(P)}z.__version=P.version}function ot(z,P,j,st,ht,ct){const Nt=o.convert(j.format,j.colorSpace),wt=o.convert(j.type),Bt=M(j.internalFormat,Nt,wt,j.colorSpace),oe=n.get(P),Ct=n.get(j);if(Ct.__renderTarget=P,!oe.__hasExternalTextures){const Vt=Math.max(1,P.width>>ct),Qt=Math.max(1,P.height>>ct);ht===i.TEXTURE_3D||ht===i.TEXTURE_2D_ARRAY?e.texImage3D(ht,ct,Bt,Vt,Qt,P.depth,0,Nt,wt,null):e.texImage2D(ht,ct,Bt,Vt,Qt,0,Nt,wt,null)}e.bindFramebuffer(i.FRAMEBUFFER,z),It(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,ht,Ct.__webglTexture,0,ft(P)):(ht===i.TEXTURE_2D||ht>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,ht,Ct.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(z,P,j){if(i.bindRenderbuffer(i.RENDERBUFFER,z),P.depthBuffer){const st=P.depthTexture,ht=st&&st.isDepthTexture?st.type:null,ct=v(P.stencilBuffer,ht),Nt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=ft(P);It(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt,ct,P.width,P.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,ct,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,ct,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Nt,i.RENDERBUFFER,z)}else{const st=P.textures;for(let ht=0;ht<st.length;ht++){const ct=st[ht],Nt=o.convert(ct.format,ct.colorSpace),wt=o.convert(ct.type),Bt=M(ct.internalFormat,Nt,wt,ct.colorSpace),oe=ft(P);j&&It(P)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,Bt,P.width,P.height):It(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,Bt,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,Bt,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _t(z,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,z),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const st=n.get(P.depthTexture);st.__renderTarget=P,(!st.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),B(P.depthTexture,0);const ht=st.__webglTexture,ct=ft(P);if(P.depthTexture.format===Ps)It(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ht,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ht,0);else if(P.depthTexture.format===Bs)It(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ht,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ht,0);else throw new Error("Unknown depthTexture format")}function At(z){const P=n.get(z),j=z.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==z.depthTexture){const st=z.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),st){const ht=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,st.removeEventListener("dispose",ht)};st.addEventListener("dispose",ht),P.__depthDisposeCallback=ht}P.__boundDepthTexture=st}if(z.depthTexture&&!P.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");_t(P.__webglFramebuffer,z)}else if(j){P.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[st]),P.__webglDepthbuffer[st]===void 0)P.__webglDepthbuffer[st]=i.createRenderbuffer(),rt(P.__webglDepthbuffer[st],z,!1);else{const ht=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=P.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,ct)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),rt(P.__webglDepthbuffer,z,!1);else{const st=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,ht)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(z,P,j){const st=n.get(z);P!==void 0&&ot(st.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&At(z)}function Ut(z){const P=z.texture,j=n.get(z),st=n.get(P);z.addEventListener("dispose",R);const ht=z.textures,ct=z.isWebGLCubeRenderTarget===!0,Nt=ht.length>1;if(Nt||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=P.version,r.memory.textures++),ct){j.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(P.mipmaps&&P.mipmaps.length>0){j.__webglFramebuffer[wt]=[];for(let Bt=0;Bt<P.mipmaps.length;Bt++)j.__webglFramebuffer[wt][Bt]=i.createFramebuffer()}else j.__webglFramebuffer[wt]=i.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){j.__webglFramebuffer=[];for(let wt=0;wt<P.mipmaps.length;wt++)j.__webglFramebuffer[wt]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(Nt)for(let wt=0,Bt=ht.length;wt<Bt;wt++){const oe=n.get(ht[wt]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),r.memory.textures++)}if(z.samples>0&&It(z)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let wt=0;wt<ht.length;wt++){const Bt=ht[wt];j.__webglColorRenderbuffer[wt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[wt]);const oe=o.convert(Bt.format,Bt.colorSpace),Ct=o.convert(Bt.type),Vt=M(Bt.internalFormat,oe,Ct,Bt.colorSpace,z.isXRRenderTarget===!0),Qt=ft(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt,Vt,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,j.__webglColorRenderbuffer[wt])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),rt(j.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),St(i.TEXTURE_CUBE_MAP,P);for(let wt=0;wt<6;wt++)if(P.mipmaps&&P.mipmaps.length>0)for(let Bt=0;Bt<P.mipmaps.length;Bt++)ot(j.__webglFramebuffer[wt][Bt],z,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Bt);else ot(j.__webglFramebuffer[wt],z,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);m(P)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let wt=0,Bt=ht.length;wt<Bt;wt++){const oe=ht[wt],Ct=n.get(oe);e.bindTexture(i.TEXTURE_2D,Ct.__webglTexture),St(i.TEXTURE_2D,oe),ot(j.__webglFramebuffer,z,oe,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,0),m(oe)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let wt=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(wt=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(wt,st.__webglTexture),St(wt,P),P.mipmaps&&P.mipmaps.length>0)for(let Bt=0;Bt<P.mipmaps.length;Bt++)ot(j.__webglFramebuffer[Bt],z,P,i.COLOR_ATTACHMENT0,wt,Bt);else ot(j.__webglFramebuffer,z,P,i.COLOR_ATTACHMENT0,wt,0);m(P)&&f(wt),e.unbindTexture()}z.depthBuffer&&At(z)}function Z(z){const P=z.textures;for(let j=0,st=P.length;j<st;j++){const ht=P[j];if(m(ht)){const ct=_(z),Nt=n.get(ht).__webglTexture;e.bindTexture(ct,Nt),f(ct),e.unbindTexture()}}}const nt=[],L=[];function Et(z){if(z.samples>0){if(It(z)===!1){const P=z.textures,j=z.width,st=z.height;let ht=i.COLOR_BUFFER_BIT;const ct=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=n.get(z),wt=P.length>1;if(wt)for(let Bt=0;Bt<P.length;Bt++)e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Bt=0;Bt<P.length;Bt++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(ht|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(ht|=i.STENCIL_BUFFER_BIT)),wt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[Bt]);const oe=n.get(P[Bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,oe,0)}i.blitFramebuffer(0,0,j,st,0,0,j,st,ht,i.NEAREST),c===!0&&(nt.length=0,L.length=0,nt.push(i.COLOR_ATTACHMENT0+Bt),z.depthBuffer&&z.resolveDepthBuffer===!1&&(nt.push(ct),L.push(ct),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),wt)for(let Bt=0;Bt<P.length;Bt++){e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[Bt]);const oe=n.get(P[Bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,oe,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&c){const P=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function ft(z){return Math.min(s.maxSamples,z.samples)}function It(z){const P=n.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function yt(z){const P=r.render.frame;h.get(z)!==P&&(h.set(z,P),z.update())}function Gt(z,P){const j=z.colorSpace,st=z.format,ht=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||j!==Gs&&j!==wi&&(Ee.getTransfer(j)===ze?(st!==Hn||ht!==di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),P}function Pt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(l.width=z.naturalWidth||z.width,l.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(l.width=z.displayWidth,l.height=z.displayHeight):(l.width=z.width,l.height=z.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=I,this.setTexture2D=B,this.setTexture2DArray=k,this.setTexture3D=q,this.setTextureCube=Y,this.rebindTextures=pt,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=It}function bg(i,t){function e(n,s=wi){let o;const r=Ee.getTransfer(s);if(n===di)return i.UNSIGNED_BYTE;if(n===bc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ec)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Dh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lh)return i.BYTE;if(n===zh)return i.SHORT;if(n===po)return i.UNSIGNED_SHORT;if(n===Sc)return i.INT;if(n===ji)return i.UNSIGNED_INT;if(n===Zn)return i.FLOAT;if(n===bo)return i.HALF_FLOAT;if(n===Uh)return i.ALPHA;if(n===Nh)return i.RGB;if(n===Hn)return i.RGBA;if(n===Oh)return i.LUMINANCE;if(n===Fh)return i.LUMINANCE_ALPHA;if(n===Ps)return i.DEPTH_COMPONENT;if(n===Bs)return i.DEPTH_STENCIL;if(n===Tc)return i.RED;if(n===Ac)return i.RED_INTEGER;if(n===Bh)return i.RG;if(n===Cc)return i.RG_INTEGER;if(n===Rc)return i.RGBA_INTEGER;if(n===hr||n===dr||n===ur||n===fr)if(r===ze)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===hr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===dr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ur)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===hr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===dr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ur)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ua||n===Na||n===Oa||n===Fa)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Ua)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Na)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Oa)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fa)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ba||n===ka||n===Ha)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Ba||n===ka)return r===ze?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Ha)return r===ze?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ga||n===Va||n===Wa||n===Xa||n===Ya||n===Za||n===qa||n===$a||n===Ka||n===ja||n===Ja||n===Qa||n===tc||n===ec)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Ga)return r===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Va)return r===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wa)return r===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xa)return r===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ya)return r===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Za)return r===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qa)return r===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$a)return r===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ka)return r===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ja)return r===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ja)return r===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qa)return r===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===tc)return r===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ec)return r===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pr||n===nc||n===ic)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===pr)return r===ze?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ic)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===kh||n===sc||n===oc||n===rc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===pr)return o.COMPRESSED_RED_RGTC1_EXT;if(n===sc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Eg extends Sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class te extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Tg={type:"move"};class aa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),f=this._getHandJoint(l,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],p=h.position.distanceTo(d.position),u=.02,g=.005;l.inputState.pinching&&p>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Tg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new te;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Ag=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cg=`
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

}`;class Rg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new hn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ui({vertexShader:Ag,fragmentShader:Cg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new S(new an(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Pg extends Vs{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,h=null,d=null,p=null,u=null,g=null;const x=new Rg,m=e.getContextAttributes();let f=null,_=null;const M=[],v=[],T=new mt;let b=null;const R=new Sn;R.viewport=new Ne;const C=new Sn;C.viewport=new Ne;const y=[R,C],w=new Eg;let E=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let et=M[$];return et===void 0&&(et=new aa,M[$]=et),et.getTargetRaySpace()},this.getControllerGrip=function($){let et=M[$];return et===void 0&&(et=new aa,M[$]=et),et.getGripSpace()},this.getHand=function($){let et=M[$];return et===void 0&&(et=new aa,M[$]=et),et.getHandSpace()};function D($){const et=v.indexOf($.inputSource);if(et===-1)return;const ot=M[et];ot!==void 0&&(ot.update($.inputSource,$.frame,l||r),ot.dispatchEvent({type:$.type,data:$.inputSource}))}function U(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",B);for(let $=0;$<M.length;$++){const et=v[$];et!==null&&(v[$]=null,M[$].disconnect(et))}E=null,I=null,x.reset(),t.setRenderTarget(f),u=null,p=null,d=null,s=null,_=null,xt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",U),s.addEventListener("inputsourceschange",B),m.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0){const et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};u=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new Ji(u.framebufferWidth,u.framebufferHeight,{format:Hn,type:di,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let et=null,ot=null,rt=null;m.depth&&(rt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=m.stencil?Bs:Ps,ot=m.stencil?Fs:ji);const _t={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:o};d=new XRWebGLBinding(s,e),p=d.createProjectionLayer(_t),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),_=new Ji(p.textureWidth,p.textureHeight,{format:Hn,type:di,depthTexture:new ed(p.textureWidth,p.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),xt.setContext(s),xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function B($){for(let et=0;et<$.removed.length;et++){const ot=$.removed[et],rt=v.indexOf(ot);rt>=0&&(v[rt]=null,M[rt].disconnect(ot))}for(let et=0;et<$.added.length;et++){const ot=$.added[et];let rt=v.indexOf(ot);if(rt===-1){for(let At=0;At<M.length;At++)if(At>=v.length){v.push(ot),rt=At;break}else if(v[At]===null){v[At]=ot,rt=At;break}if(rt===-1)break}const _t=M[rt];_t&&_t.connect(ot)}}const k=new W,q=new W;function Y($,et,ot){k.setFromMatrixPosition(et.matrixWorld),q.setFromMatrixPosition(ot.matrixWorld);const rt=k.distanceTo(q),_t=et.projectionMatrix.elements,At=ot.projectionMatrix.elements,pt=_t[14]/(_t[10]-1),Ut=_t[14]/(_t[10]+1),Z=(_t[9]+1)/_t[5],nt=(_t[9]-1)/_t[5],L=(_t[8]-1)/_t[0],Et=(At[8]+1)/At[0],ft=pt*L,It=pt*Et,yt=rt/(-L+Et),Gt=yt*-L;if(et.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Gt),$.translateZ(yt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),_t[10]===-1)$.projectionMatrix.copy(et.projectionMatrix),$.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const Pt=pt+yt,z=Ut+yt,P=ft-Gt,j=It+(rt-Gt),st=Z*Ut/z*Pt,ht=nt*Ut/z*Pt;$.projectionMatrix.makePerspective(P,j,st,ht,Pt,z),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function at($,et){et===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(et.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let et=$.near,ot=$.far;x.texture!==null&&(x.depthNear>0&&(et=x.depthNear),x.depthFar>0&&(ot=x.depthFar)),w.near=C.near=R.near=et,w.far=C.far=R.far=ot,(E!==w.near||I!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),E=w.near,I=w.far),R.layers.mask=$.layers.mask|2,C.layers.mask=$.layers.mask|4,w.layers.mask=R.layers.mask|C.layers.mask;const rt=$.parent,_t=w.cameras;at(w,rt);for(let At=0;At<_t.length;At++)at(_t[At],rt);_t.length===2?Y(w,R,C):w.projectionMatrix.copy(R.projectionMatrix),it($,w,rt)};function it($,et,ot){ot===null?$.matrix.copy(et.matrixWorld):($.matrix.copy(ot.matrixWorld),$.matrix.invert(),$.matrix.multiply(et.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(et.projectionMatrix),$.projectionMatrixInverse.copy(et.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=cc*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(p===null&&u===null))return c},this.setFoveation=function($){c=$,p!==null&&(p.fixedFoveation=$),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=$)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(w)};let Mt=null;function St($,et){if(h=et.getViewerPose(l||r),g=et,h!==null){const ot=h.views;u!==null&&(t.setRenderTargetFramebuffer(_,u.framebuffer),t.setRenderTarget(_));let rt=!1;ot.length!==w.cameras.length&&(w.cameras.length=0,rt=!0);for(let At=0;At<ot.length;At++){const pt=ot[At];let Ut=null;if(u!==null)Ut=u.getViewport(pt);else{const nt=d.getViewSubImage(p,pt);Ut=nt.viewport,At===0&&(t.setRenderTargetTextures(_,nt.colorTexture,p.ignoreDepthValues?void 0:nt.depthStencilTexture),t.setRenderTarget(_))}let Z=y[At];Z===void 0&&(Z=new Sn,Z.layers.enable(At),Z.viewport=new Ne,y[At]=Z),Z.matrix.fromArray(pt.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(pt.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),At===0&&(w.matrix.copy(Z.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),rt===!0&&w.cameras.push(Z)}const _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")){const At=d.getDepthInformation(ot[0]);At&&At.isValid&&At.texture&&x.init(t,At,s.renderState)}}for(let ot=0;ot<M.length;ot++){const rt=v[ot],_t=M[ot];rt!==null&&_t!==void 0&&_t.update(rt,et,l||r)}Mt&&Mt($,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}const xt=new Qh;xt.setAnimationLoop(St),this.setAnimationLoop=function($){Mt=$},this.dispose=function(){}}}const Wi=new jn,Ig=new Ie;function Lg(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Kh(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,_,M,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?o(m,f):f.isMeshToonMaterial?(o(m,f),d(m,f)):f.isMeshPhongMaterial?(o(m,f),h(m,f)):f.isMeshStandardMaterial?(o(m,f),p(m,f),f.isMeshPhysicalMaterial&&u(m,f,v)):f.isMeshMatcapMaterial?(o(m,f),g(m,f)):f.isMeshDepthMaterial?o(m,f):f.isMeshDistanceMaterial?(o(m,f),x(m,f)):f.isMeshNormalMaterial?o(m,f):f.isLineBasicMaterial?(r(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,_,M):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function o(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Qe&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Qe&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const _=t.get(f),M=_.envMap,v=_.envMapRotation;M&&(m.envMap.value=M,Wi.copy(v),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),m.envMapRotation.value.setFromMatrix4(Ig.makeRotationFromEuler(Wi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function r(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,_,M){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*_,m.scale.value=M*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function p(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function u(m,f,_){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Qe&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){const _=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function zg(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,M){const v=M.program;n.uniformBlockBinding(_,v)}function l(_,M){let v=s[_.id];v===void 0&&(g(_),v=h(_),s[_.id]=v,_.addEventListener("dispose",m));const T=M.program;n.updateUBOMapping(_,T);const b=t.render.frame;o[_.id]!==b&&(p(_),o[_.id]=b)}function h(_){const M=d();_.__bindingPointIndex=M;const v=i.createBuffer(),T=_.__size,b=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,T,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function d(){for(let _=0;_<a;_++)if(r.indexOf(_)===-1)return r.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(_){const M=s[_.id],v=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,R=v.length;b<R;b++){const C=Array.isArray(v[b])?v[b]:[v[b]];for(let y=0,w=C.length;y<w;y++){const E=C[y];if(u(E,b,y,T)===!0){const I=E.__offset,D=Array.isArray(E.value)?E.value:[E.value];let U=0;for(let B=0;B<D.length;B++){const k=D[B],q=x(k);typeof k=="number"||typeof k=="boolean"?(E.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,I+U,E.__data)):k.isMatrix3?(E.__data[0]=k.elements[0],E.__data[1]=k.elements[1],E.__data[2]=k.elements[2],E.__data[3]=0,E.__data[4]=k.elements[3],E.__data[5]=k.elements[4],E.__data[6]=k.elements[5],E.__data[7]=0,E.__data[8]=k.elements[6],E.__data[9]=k.elements[7],E.__data[10]=k.elements[8],E.__data[11]=0):(k.toArray(E.__data,U),U+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,M,v,T){const b=_.value,R=M+"_"+v;if(T[R]===void 0)return typeof b=="number"||typeof b=="boolean"?T[R]=b:T[R]=b.clone(),!0;{const C=T[R];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return T[R]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function g(_){const M=_.uniforms;let v=0;const T=16;for(let R=0,C=M.length;R<C;R++){const y=Array.isArray(M[R])?M[R]:[M[R]];for(let w=0,E=y.length;w<E;w++){const I=y[w],D=Array.isArray(I.value)?I.value:[I.value];for(let U=0,B=D.length;U<B;U++){const k=D[U],q=x(k),Y=v%T,at=Y%q.boundary,it=Y+at;v+=at,it!==0&&T-it<q.storage&&(v+=T-it),I.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=v,v+=q.storage}}}const b=v%T;return b>0&&(v+=T-b),_.__size=v,_.__cache={},this}function x(_){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function m(_){const M=_.target;M.removeEventListener("dispose",m);const v=r.indexOf(M.__bindingPointIndex);r.splice(v,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete o[M.id]}function f(){for(const _ in s)i.deleteBuffer(s[_]);r=[],s={},o={}}return{bind:c,update:l,dispose:f}}class Dg{constructor(t={}){const{canvas:e=wu(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=r;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,f=null;const _=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ve,this.toneMapping=Ai,this.toneMappingExposure=1;const v=this;let T=!1,b=0,R=0,C=null,y=-1,w=null;const E=new Ne,I=new Ne;let D=null;const U=new he(0);let B=0,k=e.width,q=e.height,Y=1,at=null,it=null;const Mt=new Ne(0,0,k,q),St=new Ne(0,0,k,q);let xt=!1;const $=new Ic;let et=!1,ot=!1;const rt=new Ie,_t=new Ie,At=new W,pt=new Ne,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Z=!1;function nt(){return C===null?Y:1}let L=n;function Et(A,H){return e.getContext(A,H)}try{const A={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${yc}`),e.addEventListener("webglcontextlost",vt,!1),e.addEventListener("webglcontextrestored",Zt,!1),e.addEventListener("webglcontextcreationerror",kt,!1),L===null){const H="webgl2";if(L=Et(H,A),L===null)throw Et(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ft,It,yt,Gt,Pt,z,P,j,st,ht,ct,Nt,wt,Bt,oe,Ct,Vt,Qt,re,Kt,ge,le,de,Q;function Wt(){ft=new B0(L),ft.init(),le=new bg(L,ft),It=new z0(L,ft,t,le),yt=new wg(L,ft),It.reverseDepthBuffer&&p&&yt.buffers.depth.setReversed(!0),Gt=new G0(L),Pt=new rg,z=new Sg(L,ft,yt,Pt,It,le,Gt),P=new U0(v),j=new F0(v),st=new qu(L),de=new I0(L,st),ht=new k0(L,st,Gt,de),ct=new W0(L,ht,st,Gt),re=new V0(L,It,z),Ct=new D0(Pt),Nt=new og(v,P,j,ft,It,de,Ct),wt=new Lg(v,Pt),Bt=new cg,oe=new pg(ft),Qt=new P0(v,P,j,yt,ct,u,c),Vt=new vg(v,ct,It),Q=new zg(L,Gt,It,yt),Kt=new L0(L,ft,Gt),ge=new H0(L,ft,Gt),Gt.programs=Nt.programs,v.capabilities=It,v.extensions=ft,v.properties=Pt,v.renderLists=Bt,v.shadowMap=Vt,v.state=yt,v.info=Gt}Wt();const ut=new Pg(v,L);this.xr=ut,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const A=ft.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ft.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(A){A!==void 0&&(Y=A,this.setSize(k,q,!1))},this.getSize=function(A){return A.set(k,q)},this.setSize=function(A,H,K=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=A,q=H,e.width=Math.floor(A*Y),e.height=Math.floor(H*Y),K===!0&&(e.style.width=A+"px",e.style.height=H+"px"),this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(k*Y,q*Y).floor()},this.setDrawingBufferSize=function(A,H,K){k=A,q=H,Y=K,e.width=Math.floor(A*K),e.height=Math.floor(H*K),this.setViewport(0,0,A,H)},this.getCurrentViewport=function(A){return A.copy(E)},this.getViewport=function(A){return A.copy(Mt)},this.setViewport=function(A,H,K,J){A.isVector4?Mt.set(A.x,A.y,A.z,A.w):Mt.set(A,H,K,J),yt.viewport(E.copy(Mt).multiplyScalar(Y).round())},this.getScissor=function(A){return A.copy(St)},this.setScissor=function(A,H,K,J){A.isVector4?St.set(A.x,A.y,A.z,A.w):St.set(A,H,K,J),yt.scissor(I.copy(St).multiplyScalar(Y).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(A){yt.setScissorTest(xt=A)},this.setOpaqueSort=function(A){at=A},this.setTransparentSort=function(A){it=A},this.getClearColor=function(A){return A.copy(Qt.getClearColor())},this.setClearColor=function(){Qt.setClearColor.apply(Qt,arguments)},this.getClearAlpha=function(){return Qt.getClearAlpha()},this.setClearAlpha=function(){Qt.setClearAlpha.apply(Qt,arguments)},this.clear=function(A=!0,H=!0,K=!0){let J=0;if(A){let X=!1;if(C!==null){const gt=C.texture.format;X=gt===Rc||gt===Cc||gt===Ac}if(X){const gt=C.texture.type,Rt=gt===di||gt===ji||gt===po||gt===Fs||gt===bc||gt===Ec,bt=Qt.getClearColor(),Tt=Qt.getClearAlpha(),Ft=bt.r,Yt=bt.g,Ot=bt.b;Rt?(g[0]=Ft,g[1]=Yt,g[2]=Ot,g[3]=Tt,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=Ft,x[1]=Yt,x[2]=Ot,x[3]=Tt,L.clearBufferiv(L.COLOR,0,x))}else J|=L.COLOR_BUFFER_BIT}H&&(J|=L.DEPTH_BUFFER_BIT),K&&(J|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",vt,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",kt,!1),Bt.dispose(),oe.dispose(),Pt.dispose(),P.dispose(),j.dispose(),ct.dispose(),de.dispose(),Q.dispose(),Nt.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Ni),ut.removeEventListener("sessionend",Oi),An.stop()};function vt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Zt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const A=Gt.autoReset,H=Vt.enabled,K=Vt.autoUpdate,J=Vt.needsUpdate,X=Vt.type;Wt(),Gt.autoReset=A,Vt.enabled=H,Vt.autoUpdate=K,Vt.needsUpdate=J,Vt.type=X}function kt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ee(A){const H=A.target;H.removeEventListener("dispose",ee),Se(H)}function Se(A){We(A),Pt.remove(A)}function We(A){const H=Pt.get(A).programs;H!==void 0&&(H.forEach(function(K){Nt.releaseProgram(K)}),A.isShaderMaterial&&Nt.releaseShaderCache(A))}this.renderBufferDirect=function(A,H,K,J,X,gt){H===null&&(H=Ut);const Rt=X.isMesh&&X.matrixWorld.determinant()<0,bt=Xt(A,H,K,J,X);yt.setMaterial(J,Rt);let Tt=K.index,Ft=1;if(J.wireframe===!0){if(Tt=ht.getWireframeAttribute(K),Tt===void 0)return;Ft=2}const Yt=K.drawRange,Ot=K.attributes.position;let Jt=Yt.start*Ft,se=(Yt.start+Yt.count)*Ft;gt!==null&&(Jt=Math.max(Jt,gt.start*Ft),se=Math.min(se,(gt.start+gt.count)*Ft)),Tt!==null?(Jt=Math.max(Jt,0),se=Math.min(se,Tt.count)):Ot!=null&&(Jt=Math.max(Jt,0),se=Math.min(se,Ot.count));const ie=se-Jt;if(ie<0||ie===1/0)return;de.setup(X,J,bt,K,Tt);let ue,ne=Kt;if(Tt!==null&&(ue=st.get(Tt),ne=ge,ne.setIndex(ue)),X.isMesh)J.wireframe===!0?(yt.setLineWidth(J.wireframeLinewidth*nt()),ne.setMode(L.LINES)):ne.setMode(L.TRIANGLES);else if(X.isLine){let qt=J.linewidth;qt===void 0&&(qt=1),yt.setLineWidth(qt*nt()),X.isLineSegments?ne.setMode(L.LINES):X.isLineLoop?ne.setMode(L.LINE_LOOP):ne.setMode(L.LINE_STRIP)}else X.isPoints?ne.setMode(L.POINTS):X.isSprite&&ne.setMode(L.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)ne.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(ft.get("WEBGL_multi_draw"))ne.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const qt=X._multiDrawStarts,ke=X._multiDrawCounts,pe=X._multiDrawCount,Pe=Tt?st.get(Tt).bytesPerElement:1,_e=Pt.get(J).currentProgram.getUniforms();for(let we=0;we<pe;we++)_e.setValue(L,"_gl_DrawID",we),ne.render(qt[we]/Pe,ke[we])}else if(X.isInstancedMesh)ne.renderInstances(Jt,ie,X.count);else if(K.isInstancedBufferGeometry){const qt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,ke=Math.min(K.instanceCount,qt);ne.renderInstances(Jt,ie,ke)}else ne.render(Jt,ie)};function Me(A,H,K){A.transparent===!0&&A.side===ye&&A.forceSinglePass===!1?(A.side=Qe,A.needsUpdate=!0,tt(A,H,K),A.side=zi,A.needsUpdate=!0,tt(A,H,K),A.side=ye):tt(A,H,K)}this.compile=function(A,H,K=null){K===null&&(K=A),f=oe.get(K),f.init(H),M.push(f),K.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(f.pushLight(X),X.castShadow&&f.pushShadow(X))}),A!==K&&A.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(f.pushLight(X),X.castShadow&&f.pushShadow(X))}),f.setupLights();const J=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const gt=X.material;if(gt)if(Array.isArray(gt))for(let Rt=0;Rt<gt.length;Rt++){const bt=gt[Rt];Me(bt,K,X),J.add(bt)}else Me(gt,K,X),J.add(gt)}),M.pop(),f=null,J},this.compileAsync=function(A,H,K=null){const J=this.compile(A,H,K);return new Promise(X=>{function gt(){if(J.forEach(function(Rt){Pt.get(Rt).currentProgram.isReady()&&J.delete(Rt)}),J.size===0){X(A);return}setTimeout(gt,10)}ft.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let sn=null;function cn(A){sn&&sn(A)}function Ni(){An.stop()}function Oi(){An.start()}const An=new Qh;An.setAnimationLoop(cn),typeof self<"u"&&An.setContext(self),this.setAnimationLoop=function(A){sn=A,ut.setAnimationLoop(A),A===null?An.stop():An.start()},ut.addEventListener("sessionstart",Ni),ut.addEventListener("sessionend",Oi),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(H),H=ut.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,H,C),f=oe.get(A,M.length),f.init(H),M.push(f),_t.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),$.setFromProjectionMatrix(_t),ot=this.localClippingEnabled,et=Ct.init(this.clippingPlanes,ot),m=Bt.get(A,_.length),m.init(),_.push(m),ut.enabled===!0&&ut.isPresenting===!0){const gt=v.xr.getDepthSensingMesh();gt!==null&&Qn(gt,H,-1/0,v.sortObjects)}Qn(A,H,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(at,it),Z=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Z&&Qt.addToRenderList(m,A),this.info.render.frame++,et===!0&&Ct.beginShadows();const K=f.state.shadowsArray;Vt.render(K,A,H),et===!0&&Ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=m.opaque,X=m.transmissive;if(f.setupLights(),H.isArrayCamera){const gt=H.cameras;if(X.length>0)for(let Rt=0,bt=gt.length;Rt<bt;Rt++){const Tt=gt[Rt];F(J,X,A,Tt)}Z&&Qt.render(A);for(let Rt=0,bt=gt.length;Rt<bt;Rt++){const Tt=gt[Rt];Fi(m,A,Tt,Tt.viewport)}}else X.length>0&&F(J,X,A,H),Z&&Qt.render(A),Fi(m,A,H);C!==null&&(z.updateMultisampleRenderTarget(C),z.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(v,A,H),de.resetDefaultState(),y=-1,w=null,M.pop(),M.length>0?(f=M[M.length-1],et===!0&&Ct.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Qn(A,H,K,J){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)f.pushLight(A),A.castShadow&&f.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||$.intersectsSprite(A)){J&&pt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(_t);const Rt=ct.update(A),bt=A.material;bt.visible&&m.push(A,Rt,bt,K,pt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||$.intersectsObject(A))){const Rt=ct.update(A),bt=A.material;if(J&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),pt.copy(A.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),pt.copy(Rt.boundingSphere.center)),pt.applyMatrix4(A.matrixWorld).applyMatrix4(_t)),Array.isArray(bt)){const Tt=Rt.groups;for(let Ft=0,Yt=Tt.length;Ft<Yt;Ft++){const Ot=Tt[Ft],Jt=bt[Ot.materialIndex];Jt&&Jt.visible&&m.push(A,Rt,Jt,K,pt.z,Ot)}}else bt.visible&&m.push(A,Rt,bt,K,pt.z,null)}}const gt=A.children;for(let Rt=0,bt=gt.length;Rt<bt;Rt++)Qn(gt[Rt],H,K,J)}function Fi(A,H,K,J){const X=A.opaque,gt=A.transmissive,Rt=A.transparent;f.setupLightsView(K),et===!0&&Ct.setGlobalState(v.clippingPlanes,K),J&&yt.viewport(E.copy(J)),X.length>0&&O(X,H,K),gt.length>0&&O(gt,H,K),Rt.length>0&&O(Rt,H,K),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function F(A,H,K,J){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[J.id]===void 0&&(f.state.transmissionRenderTarget[J.id]=new Ji(1,1,{generateMipmaps:!0,type:ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float")?bo:di,minFilter:$i,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ee.workingColorSpace}));const gt=f.state.transmissionRenderTarget[J.id],Rt=J.viewport||E;gt.setSize(Rt.z,Rt.w);const bt=v.getRenderTarget();v.setRenderTarget(gt),v.getClearColor(U),B=v.getClearAlpha(),B<1&&v.setClearColor(16777215,.5),v.clear(),Z&&Qt.render(K);const Tt=v.toneMapping;v.toneMapping=Ai;const Ft=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),f.setupLightsView(J),et===!0&&Ct.setGlobalState(v.clippingPlanes,J),O(A,K,J),z.updateMultisampleRenderTarget(gt),z.updateRenderTargetMipmap(gt),ft.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Ot=0,Jt=H.length;Ot<Jt;Ot++){const se=H[Ot],ie=se.object,ue=se.geometry,ne=se.material,qt=se.group;if(ne.side===ye&&ie.layers.test(J.layers)){const ke=ne.side;ne.side=Qe,ne.needsUpdate=!0,V(ie,K,J,ue,ne,qt),ne.side=ke,ne.needsUpdate=!0,Yt=!0}}Yt===!0&&(z.updateMultisampleRenderTarget(gt),z.updateRenderTargetMipmap(gt))}v.setRenderTarget(bt),v.setClearColor(U,B),Ft!==void 0&&(J.viewport=Ft),v.toneMapping=Tt}function O(A,H,K){const J=H.isScene===!0?H.overrideMaterial:null;for(let X=0,gt=A.length;X<gt;X++){const Rt=A[X],bt=Rt.object,Tt=Rt.geometry,Ft=J===null?Rt.material:J,Yt=Rt.group;bt.layers.test(K.layers)&&V(bt,H,K,Tt,Ft,Yt)}}function V(A,H,K,J,X,gt){A.onBeforeRender(v,H,K,J,X,gt),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(v,H,K,J,A,gt),X.transparent===!0&&X.side===ye&&X.forceSinglePass===!1?(X.side=Qe,X.needsUpdate=!0,v.renderBufferDirect(K,H,J,X,A,gt),X.side=zi,X.needsUpdate=!0,v.renderBufferDirect(K,H,J,X,A,gt),X.side=ye):v.renderBufferDirect(K,H,J,X,A,gt),A.onAfterRender(v,H,K,J,X,gt)}function tt(A,H,K){H.isScene!==!0&&(H=Ut);const J=Pt.get(A),X=f.state.lights,gt=f.state.shadowsArray,Rt=X.state.version,bt=Nt.getParameters(A,X.state,gt,H,K),Tt=Nt.getProgramCacheKey(bt);let Ft=J.programs;J.environment=A.isMeshStandardMaterial?H.environment:null,J.fog=H.fog,J.envMap=(A.isMeshStandardMaterial?j:P).get(A.envMap||J.environment),J.envMapRotation=J.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,Ft===void 0&&(A.addEventListener("dispose",ee),Ft=new Map,J.programs=Ft);let Yt=Ft.get(Tt);if(Yt!==void 0){if(J.currentProgram===Yt&&J.lightsStateVersion===Rt)return dt(A,bt),Yt}else bt.uniforms=Nt.getUniforms(A),A.onBeforeCompile(bt,v),Yt=Nt.acquireProgram(bt,Tt),Ft.set(Tt,Yt),J.uniforms=bt.uniforms;const Ot=J.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ot.clippingPlanes=Ct.uniform),dt(A,bt),J.needsLights=Lt(A),J.lightsStateVersion=Rt,J.needsLights&&(Ot.ambientLightColor.value=X.state.ambient,Ot.lightProbe.value=X.state.probe,Ot.directionalLights.value=X.state.directional,Ot.directionalLightShadows.value=X.state.directionalShadow,Ot.spotLights.value=X.state.spot,Ot.spotLightShadows.value=X.state.spotShadow,Ot.rectAreaLights.value=X.state.rectArea,Ot.ltc_1.value=X.state.rectAreaLTC1,Ot.ltc_2.value=X.state.rectAreaLTC2,Ot.pointLights.value=X.state.point,Ot.pointLightShadows.value=X.state.pointShadow,Ot.hemisphereLights.value=X.state.hemi,Ot.directionalShadowMap.value=X.state.directionalShadowMap,Ot.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ot.spotShadowMap.value=X.state.spotShadowMap,Ot.spotLightMatrix.value=X.state.spotLightMatrix,Ot.spotLightMap.value=X.state.spotLightMap,Ot.pointShadowMap.value=X.state.pointShadowMap,Ot.pointShadowMatrix.value=X.state.pointShadowMatrix),J.currentProgram=Yt,J.uniformsList=null,Yt}function lt(A){if(A.uniformsList===null){const H=A.currentProgram.getUniforms();A.uniformsList=mr.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function dt(A,H){const K=Pt.get(A);K.outputColorSpace=H.outputColorSpace,K.batching=H.batching,K.batchingColor=H.batchingColor,K.instancing=H.instancing,K.instancingColor=H.instancingColor,K.instancingMorph=H.instancingMorph,K.skinning=H.skinning,K.morphTargets=H.morphTargets,K.morphNormals=H.morphNormals,K.morphColors=H.morphColors,K.morphTargetsCount=H.morphTargetsCount,K.numClippingPlanes=H.numClippingPlanes,K.numIntersection=H.numClipIntersection,K.vertexAlphas=H.vertexAlphas,K.vertexTangents=H.vertexTangents,K.toneMapping=H.toneMapping}function Xt(A,H,K,J,X){H.isScene!==!0&&(H=Ut),z.resetTextureUnits();const gt=H.fog,Rt=J.isMeshStandardMaterial?H.environment:null,bt=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Gs,Tt=(J.isMeshStandardMaterial?j:P).get(J.envMap||Rt),Ft=J.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Yt=!!K.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ot=!!K.morphAttributes.position,Jt=!!K.morphAttributes.normal,se=!!K.morphAttributes.color;let ie=Ai;J.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ie=v.toneMapping);const ue=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ne=ue!==void 0?ue.length:0,qt=Pt.get(J),ke=f.state.lights;if(et===!0&&(ot===!0||A!==w)){const Le=A===w&&J.id===y;Ct.setState(J,A,Le)}let pe=!1;J.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==ke.state.version||qt.outputColorSpace!==bt||X.isBatchedMesh&&qt.batching===!1||!X.isBatchedMesh&&qt.batching===!0||X.isBatchedMesh&&qt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&qt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&qt.instancing===!1||!X.isInstancedMesh&&qt.instancing===!0||X.isSkinnedMesh&&qt.skinning===!1||!X.isSkinnedMesh&&qt.skinning===!0||X.isInstancedMesh&&qt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&qt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&qt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&qt.instancingMorph===!1&&X.morphTexture!==null||qt.envMap!==Tt||J.fog===!0&&qt.fog!==gt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==Ct.numPlanes||qt.numIntersection!==Ct.numIntersection)||qt.vertexAlphas!==Ft||qt.vertexTangents!==Yt||qt.morphTargets!==Ot||qt.morphNormals!==Jt||qt.morphColors!==se||qt.toneMapping!==ie||qt.morphTargetsCount!==ne)&&(pe=!0):(pe=!0,qt.__version=J.version);let Pe=qt.currentProgram;pe===!0&&(Pe=tt(J,H,X));let _e=!1,we=!1,xe=!1;const ce=Pe.getUniforms(),Fe=qt.uniforms;if(yt.useProgram(Pe.program)&&(_e=!0,we=!0,xe=!0),J.id!==y&&(y=J.id,we=!0),_e||w!==A){yt.buffers.depth.getReversed()?(rt.copy(A.projectionMatrix),Su(rt),bu(rt),ce.setValue(L,"projectionMatrix",rt)):ce.setValue(L,"projectionMatrix",A.projectionMatrix),ce.setValue(L,"viewMatrix",A.matrixWorldInverse);const Ae=ce.map.cameraPosition;Ae!==void 0&&Ae.setValue(L,At.setFromMatrixPosition(A.matrixWorld)),It.logarithmicDepthBuffer&&ce.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&ce.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),w!==A&&(w=A,we=!0,xe=!0)}if(X.isSkinnedMesh){ce.setOptional(L,X,"bindMatrix"),ce.setOptional(L,X,"bindMatrixInverse");const Le=X.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),ce.setValue(L,"boneTexture",Le.boneTexture,z))}X.isBatchedMesh&&(ce.setOptional(L,X,"batchingTexture"),ce.setValue(L,"batchingTexture",X._matricesTexture,z),ce.setOptional(L,X,"batchingIdTexture"),ce.setValue(L,"batchingIdTexture",X._indirectTexture,z),ce.setOptional(L,X,"batchingColorTexture"),X._colorsTexture!==null&&ce.setValue(L,"batchingColorTexture",X._colorsTexture,z));const Xe=K.morphAttributes;if((Xe.position!==void 0||Xe.normal!==void 0||Xe.color!==void 0)&&re.update(X,K,Pe),(we||qt.receiveShadow!==X.receiveShadow)&&(qt.receiveShadow=X.receiveShadow,ce.setValue(L,"receiveShadow",X.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Fe.envMap.value=Tt,Fe.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&H.environment!==null&&(Fe.envMapIntensity.value=H.environmentIntensity),we&&(ce.setValue(L,"toneMappingExposure",v.toneMappingExposure),qt.needsLights&&zt(Fe,xe),gt&&J.fog===!0&&wt.refreshFogUniforms(Fe,gt),wt.refreshMaterialUniforms(Fe,J,Y,q,f.state.transmissionRenderTarget[A.id]),mr.upload(L,lt(qt),Fe,z)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(mr.upload(L,lt(qt),Fe,z),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&ce.setValue(L,"center",X.center),ce.setValue(L,"modelViewMatrix",X.modelViewMatrix),ce.setValue(L,"normalMatrix",X.normalMatrix),ce.setValue(L,"modelMatrix",X.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const Le=J.uniformsGroups;for(let Ae=0,Gn=Le.length;Ae<Gn;Ae++){const Zs=Le[Ae];Q.update(Zs,Pe),Q.bind(Zs,Pe)}}return Pe}function zt(A,H){A.ambientLightColor.needsUpdate=H,A.lightProbe.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function Lt(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,H,K){Pt.get(A.texture).__webglTexture=H,Pt.get(A.depthTexture).__webglTexture=K;const J=Pt.get(A);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=K===void 0,J.__autoAllocateDepthBuffer||ft.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,H){const K=Pt.get(A);K.__webglFramebuffer=H,K.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(A,H=0,K=0){C=A,b=H,R=K;let J=!0,X=null,gt=!1,Rt=!1;if(A){const Tt=Pt.get(A);if(Tt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(L.FRAMEBUFFER,null),J=!1;else if(Tt.__webglFramebuffer===void 0)z.setupRenderTarget(A);else if(Tt.__hasExternalTextures)z.rebindTextures(A,Pt.get(A.texture).__webglTexture,Pt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ot=A.depthTexture;if(Tt.__boundDepthTexture!==Ot){if(Ot!==null&&Pt.has(Ot)&&(A.width!==Ot.image.width||A.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(A)}}const Ft=A.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(Rt=!0);const Yt=Pt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Yt[H])?X=Yt[H][K]:X=Yt[H],gt=!0):A.samples>0&&z.useMultisampledRTT(A)===!1?X=Pt.get(A).__webglMultisampledFramebuffer:Array.isArray(Yt)?X=Yt[K]:X=Yt,E.copy(A.viewport),I.copy(A.scissor),D=A.scissorTest}else E.copy(Mt).multiplyScalar(Y).floor(),I.copy(St).multiplyScalar(Y).floor(),D=xt;if(yt.bindFramebuffer(L.FRAMEBUFFER,X)&&J&&yt.drawBuffers(A,X),yt.viewport(E),yt.scissor(I),yt.setScissorTest(D),gt){const Tt=Pt.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+H,Tt.__webglTexture,K)}else if(Rt){const Tt=Pt.get(A.texture),Ft=H||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Tt.__webglTexture,K||0,Ft)}y=-1},this.readRenderTargetPixels=function(A,H,K,J,X,gt,Rt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Pt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Rt!==void 0&&(bt=bt[Rt]),bt){yt.bindFramebuffer(L.FRAMEBUFFER,bt);try{const Tt=A.texture,Ft=Tt.format,Yt=Tt.type;if(!It.textureFormatReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!It.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=A.width-J&&K>=0&&K<=A.height-X&&L.readPixels(H,K,J,X,le.convert(Ft),le.convert(Yt),gt)}finally{const Tt=C!==null?Pt.get(C).__webglFramebuffer:null;yt.bindFramebuffer(L.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(A,H,K,J,X,gt,Rt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Pt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Rt!==void 0&&(bt=bt[Rt]),bt){const Tt=A.texture,Ft=Tt.format,Yt=Tt.type;if(!It.textureFormatReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!It.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=A.width-J&&K>=0&&K<=A.height-X){yt.bindFramebuffer(L.FRAMEBUFFER,bt);const Ot=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ot),L.bufferData(L.PIXEL_PACK_BUFFER,gt.byteLength,L.STREAM_READ),L.readPixels(H,K,J,X,le.convert(Ft),le.convert(Yt),0);const Jt=C!==null?Pt.get(C).__webglFramebuffer:null;yt.bindFramebuffer(L.FRAMEBUFFER,Jt);const se=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await yu(L,se,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ot),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,gt),L.deleteBuffer(Ot),L.deleteSync(se),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,H=null,K=0){A.isTexture!==!0&&(oo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,A=arguments[1]);const J=Math.pow(2,-K),X=Math.floor(A.image.width*J),gt=Math.floor(A.image.height*J),Rt=H!==null?H.x:0,bt=H!==null?H.y:0;z.setTexture2D(A,0),L.copyTexSubImage2D(L.TEXTURE_2D,K,0,0,Rt,bt,X,gt),yt.unbindTexture()},this.copyTextureToTexture=function(A,H,K=null,J=null,X=0){A.isTexture!==!0&&(oo("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,A=arguments[1],H=arguments[2],X=arguments[3]||0,K=null);let gt,Rt,bt,Tt,Ft,Yt,Ot,Jt,se;const ie=A.isCompressedTexture?A.mipmaps[X]:A.image;K!==null?(gt=K.max.x-K.min.x,Rt=K.max.y-K.min.y,bt=K.isBox3?K.max.z-K.min.z:1,Tt=K.min.x,Ft=K.min.y,Yt=K.isBox3?K.min.z:0):(gt=ie.width,Rt=ie.height,bt=ie.depth||1,Tt=0,Ft=0,Yt=0),J!==null?(Ot=J.x,Jt=J.y,se=J.z):(Ot=0,Jt=0,se=0);const ue=le.convert(H.format),ne=le.convert(H.type);let qt;H.isData3DTexture?(z.setTexture3D(H,0),qt=L.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(z.setTexture2DArray(H,0),qt=L.TEXTURE_2D_ARRAY):(z.setTexture2D(H,0),qt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,H.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,H.unpackAlignment);const ke=L.getParameter(L.UNPACK_ROW_LENGTH),pe=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Pe=L.getParameter(L.UNPACK_SKIP_PIXELS),_e=L.getParameter(L.UNPACK_SKIP_ROWS),we=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ie.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ie.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Tt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ft),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Yt);const xe=A.isDataArrayTexture||A.isData3DTexture,ce=H.isDataArrayTexture||H.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){const Fe=Pt.get(A),Xe=Pt.get(H),Le=Pt.get(Fe.__renderTarget),Ae=Pt.get(Xe.__renderTarget);yt.bindFramebuffer(L.READ_FRAMEBUFFER,Le.__webglFramebuffer),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Gn=0;Gn<bt;Gn++)xe&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pt.get(A).__webglTexture,X,Yt+Gn),A.isDepthTexture?(ce&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pt.get(H).__webglTexture,X,se+Gn),L.blitFramebuffer(Tt,Ft,gt,Rt,Ot,Jt,gt,Rt,L.DEPTH_BUFFER_BIT,L.NEAREST)):ce?L.copyTexSubImage3D(qt,X,Ot,Jt,se+Gn,Tt,Ft,gt,Rt):L.copyTexSubImage2D(qt,X,Ot,Jt,se+Gn,Tt,Ft,gt,Rt);yt.bindFramebuffer(L.READ_FRAMEBUFFER,null),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else ce?A.isDataTexture||A.isData3DTexture?L.texSubImage3D(qt,X,Ot,Jt,se,gt,Rt,bt,ue,ne,ie.data):H.isCompressedArrayTexture?L.compressedTexSubImage3D(qt,X,Ot,Jt,se,gt,Rt,bt,ue,ie.data):L.texSubImage3D(qt,X,Ot,Jt,se,gt,Rt,bt,ue,ne,ie):A.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,X,Ot,Jt,gt,Rt,ue,ne,ie.data):A.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,X,Ot,Jt,ie.width,ie.height,ue,ie.data):L.texSubImage2D(L.TEXTURE_2D,X,Ot,Jt,gt,Rt,ue,ne,ie);L.pixelStorei(L.UNPACK_ROW_LENGTH,ke),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,pe),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Pe),L.pixelStorei(L.UNPACK_SKIP_ROWS,_e),L.pixelStorei(L.UNPACK_SKIP_IMAGES,we),X===0&&H.generateMipmaps&&L.generateMipmap(qt),yt.unbindTexture()},this.copyTextureToTexture3D=function(A,H,K=null,J=null,X=0){return A.isTexture!==!0&&(oo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,J=arguments[1]||null,A=arguments[2],H=arguments[3],X=arguments[4]||0),oo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,H,K,J,X)},this.initRenderTarget=function(A){Pt.get(A).__webglFramebuffer===void 0&&z.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?z.setTextureCube(A,0):A.isData3DTexture?z.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?z.setTexture2DArray(A,0):z.setTexture2D(A,0),yt.unbindTexture()},this.resetState=function(){b=0,R=0,C=null,yt.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ee._getUnpackColorSpace()}}class Er{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new he(t),this.density=e}clone(){return new Er(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class rd extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Ug{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ac,this.updateRanges=[],this.version=0,this.uuid=li()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=li()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=li()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const fn=new W;class xr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Xn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=De(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=De(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=De(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=De(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=De(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Xn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Xn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Xn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Xn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=De(e,this.array),n=De(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=De(e,this.array),n=De(n,this.array),s=De(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=De(e,this.array),n=De(n,this.array),s=De(s,this.array),o=De(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new rn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new xr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ad extends Ws{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new he(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let _s;const Js=new W,vs=new W,Ms=new W,ws=new mt,Qs=new mt,cd=new Ie,jo=new W,to=new W,Jo=new W,Yl=new mt,ca=new mt,Zl=new mt;class Ng extends $e{constructor(t=new ad){if(super(),this.isSprite=!0,this.type="Sprite",_s===void 0){_s=new Re;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ug(e,5);_s.setIndex([0,1,2,0,2,3]),_s.setAttribute("position",new xr(n,3,0,!1)),_s.setAttribute("uv",new xr(n,2,3,!1))}this.geometry=_s,this.material=t,this.center=new mt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),vs.setFromMatrixScale(this.matrixWorld),cd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ms.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&vs.multiplyScalar(-Ms.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;Qo(jo.set(-.5,-.5,0),Ms,r,vs,s,o),Qo(to.set(.5,-.5,0),Ms,r,vs,s,o),Qo(Jo.set(.5,.5,0),Ms,r,vs,s,o),Yl.set(0,0),ca.set(1,0),Zl.set(1,1);let a=t.ray.intersectTriangle(jo,to,Jo,!1,Js);if(a===null&&(Qo(to.set(-.5,.5,0),Ms,r,vs,s,o),ca.set(0,1),a=t.ray.intersectTriangle(jo,Jo,to,!1,Js),a===null))return;const c=t.ray.origin.distanceTo(Js);c<t.near||c>t.far||e.push({distance:c,point:Js.clone(),uv:Ln.getInterpolation(Js,jo,to,Jo,Yl,ca,Zl,new mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Qo(i,t,e,n,s,o){ws.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Qs.x=o*ws.x-s*ws.y,Qs.y=s*ws.x+o*ws.y):Qs.copy(ws),i.copy(t),i.x+=Qs.x,i.y+=Qs.y,i.applyMatrix4(cd)}class Og extends hn{constructor(t=null,e=1,n=1,s,o,r,a,c,l=Tn,h=Tn,d,p){super(null,r,a,c,l,h,s,o,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ql extends rn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ys=new Ie,$l=new Ie,tr=[],Kl=new ns,Fg=new Ie,eo=new S,no=new To;class Ss extends S{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ql(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Fg)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ns),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ys),Kl.copy(t.boundingBox).applyMatrix4(ys),this.boundingBox.union(Kl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new To),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ys),no.copy(t.boundingSphere).applyMatrix4(ys),this.boundingSphere.union(no)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(eo.geometry=this.geometry,eo.material=this.material,eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),no.copy(this.boundingSphere),no.applyMatrix4(n),t.ray.intersectsSphere(no)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,ys),$l.multiplyMatrices(n,ys),eo.matrixWorld=$l,eo.raycast(t,tr);for(let r=0,a=tr.length;r<a;r++){const c=tr[r];c.instanceId=o,c.object=this,e.push(c)}tr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ql(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Og(new Float32Array(s*this.count),s,this.count,Tc,Zn));const o=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=s*t;o[c]=a,o.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Ye extends hn{constructor(t,e,n,s,o,r,a,c,l){super(t,e,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Jn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);const h=n[s],p=n[s+1]-h,u=(r-h)/p;return(s+u)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new mt:new W);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new W,s=[],o=[],r=[],a=new W,c=new Ie;for(let u=0;u<=t;u++){const g=u/t;s[u]=this.getTangentAt(g,new W)}o[0]=new W,r[0]=new W;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let u=1;u<=t;u++){if(o[u]=o[u-1].clone(),r[u]=r[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ln(s[u-1].dot(s[u]),-1,1));o[u].applyMatrix4(c.makeRotationAxis(a,g))}r[u].crossVectors(s[u],o[u])}if(e===!0){let u=Math.acos(ln(o[0].dot(o[t]),-1,1));u/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(u=-u);for(let g=1;g<=t;g++)o[g].applyMatrix4(c.makeRotationAxis(s[g],u*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class zc extends Jn{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new mt){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=c-this.aX,u=l-this.aY;c=p*h-u*d+this.aX,l=p*d+u*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Bg extends zc{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Dc(){let i=0,t=0,e=0,n=0;function s(o,r,a,c){i=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,h,d){let p=(r-o)/l-(a-o)/(l+h)+(a-r)/h,u=(a-r)/h-(c-r)/(h+d)+(c-a)/d;p*=h,u*=h,s(r,a,p,u)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const er=new W,la=new Dc,ha=new Dc,da=new Dc;class kg extends Jn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%o]:(er.subVectors(s[0],s[1]).add(s[0]),l=er);const d=s[a%o],p=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(er.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=er),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(d),u),x=Math.pow(d.distanceToSquared(p),u),m=Math.pow(p.distanceToSquared(h),u);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),la.initNonuniformCatmullRom(l.x,d.x,p.x,h.x,g,x,m),ha.initNonuniformCatmullRom(l.y,d.y,p.y,h.y,g,x,m),da.initNonuniformCatmullRom(l.z,d.z,p.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(la.initCatmullRom(l.x,d.x,p.x,h.x,this.tension),ha.initCatmullRom(l.y,d.y,p.y,h.y,this.tension),da.initCatmullRom(l.z,d.z,p.z,h.z,this.tension));return n.set(la.calc(c),ha.calc(c),da.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function jl(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*i+e}function Hg(i,t){const e=1-i;return e*e*t}function Gg(i,t){return 2*(1-i)*i*t}function Vg(i,t){return i*i*t}function co(i,t,e,n){return Hg(i,t)+Gg(i,e)+Vg(i,n)}function Wg(i,t){const e=1-i;return e*e*e*t}function Xg(i,t){const e=1-i;return 3*e*e*i*t}function Yg(i,t){return 3*(1-i)*i*i*t}function Zg(i,t){return i*i*i*t}function lo(i,t,e,n,s){return Wg(i,t)+Xg(i,e)+Yg(i,n)+Zg(i,s)}class ld extends Jn{constructor(t=new mt,e=new mt,n=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new mt){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(lo(t,s.x,o.x,r.x,a.x),lo(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class qg extends Jn{constructor(t=new W,e=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new W){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(lo(t,s.x,o.x,r.x,a.x),lo(t,s.y,o.y,r.y,a.y),lo(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class hd extends Jn{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $g extends Jn{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class dd extends Jn{constructor(t=new mt,e=new mt,n=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(co(t,s.x,o.x,r.x),co(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Kg extends Jn{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(co(t,s.x,o.x,r.x),co(t,s.y,o.y,r.y),co(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ud extends Jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],h=s[r>s.length-2?s.length-1:r+1],d=s[r>s.length-3?s.length-1:r+2];return n.set(jl(a,c.x,l.x,h.x,d.x),jl(a,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new mt().fromArray(s))}return this}}var hc=Object.freeze({__proto__:null,ArcCurve:Bg,CatmullRomCurve3:kg,CubicBezierCurve:ld,CubicBezierCurve3:qg,EllipseCurve:zc,LineCurve:hd,LineCurve3:$g,QuadraticBezierCurve:dd,QuadraticBezierCurve3:Kg,SplineCurve:ud});class jg extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new hc[s.type]().fromJSON(s))}return this}}class dc extends jg{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new hd(this.currentPoint.clone(),new mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new dd(this.currentPoint.clone(),new mt(t,e),new mt(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new ld(this.currentPoint.clone(),new mt(t,e),new mt(n,s),new mt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new ud(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,o,r,a,c),this}absellipse(t,e,n,s,o,r,a,c){const l=new zc(t,e,n,s,o,r,a,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ci extends Re{constructor(t=[new mt(0,-.5),new mt(.5,0),new mt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ln(s,0,Math.PI*2);const o=[],r=[],a=[],c=[],l=[],h=1/e,d=new W,p=new mt,u=new W,g=new W,x=new W;let m=0,f=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,f=t[_+1].y-t[_].y,u.x=f*1,u.y=-m,u.z=f*0,x.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:m=t[_+1].x-t[_].x,f=t[_+1].y-t[_].y,u.x=f*1,u.y=-m,u.z=f*0,g.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),c.push(u.x,u.y,u.z),x.copy(g)}for(let _=0;_<=e;_++){const M=n+_*h*s,v=Math.sin(M),T=Math.cos(M);for(let b=0;b<=t.length-1;b++){d.x=t[b].x*v,d.y=t[b].y,d.z=t[b].x*T,r.push(d.x,d.y,d.z),p.x=_/e,p.y=b/(t.length-1),a.push(p.x,p.y);const R=c[3*b+0]*v,C=c[3*b+1],y=c[3*b+0]*T;l.push(R,C,y)}}for(let _=0;_<e;_++)for(let M=0;M<t.length-1;M++){const v=M+_*t.length,T=v,b=v+t.length,R=v+t.length+1,C=v+1;o.push(T,b,C),o.push(R,C,b)}this.setIndex(o),this.setAttribute("position",new ae(r,3)),this.setAttribute("uv",new ae(a,2)),this.setAttribute("normal",new ae(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ci(t.points,t.segments,t.phiStart,t.phiLength)}}class vn extends Ci{constructor(t=1,e=1,n=4,s=8){const o=new dc;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new vn(t.radius,t.length,t.capSegments,t.radialSegments)}}class Tr extends Re{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new W,h=new mt;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,p=3;d<=e;d++,p+=3){const u=n+d/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),r.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(r[p]/t+1)/2,h.y=(r[p+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)o.push(d,d+1,0);this.setIndex(o),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(a,3)),this.setAttribute("uv",new ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ht extends Re{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const h=[],d=[],p=[],u=[];let g=0;const x=[],m=n/2;let f=0;_(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ae(d,3)),this.setAttribute("normal",new ae(p,3)),this.setAttribute("uv",new ae(u,2));function _(){const v=new W,T=new W;let b=0;const R=(e-t)/n;for(let C=0;C<=o;C++){const y=[],w=C/o,E=w*(e-t)+t;for(let I=0;I<=s;I++){const D=I/s,U=D*c+a,B=Math.sin(U),k=Math.cos(U);T.x=E*B,T.y=-w*n+m,T.z=E*k,d.push(T.x,T.y,T.z),v.set(B,R,k).normalize(),p.push(v.x,v.y,v.z),u.push(D,1-w),y.push(g++)}x.push(y)}for(let C=0;C<s;C++)for(let y=0;y<o;y++){const w=x[y][C],E=x[y+1][C],I=x[y+1][C+1],D=x[y][C+1];(t>0||y!==0)&&(h.push(w,E,D),b+=3),(e>0||y!==o-1)&&(h.push(E,I,D),b+=3)}l.addGroup(f,b,0),f+=b}function M(v){const T=g,b=new mt,R=new W;let C=0;const y=v===!0?t:e,w=v===!0?1:-1;for(let I=1;I<=s;I++)d.push(0,m*w,0),p.push(0,w,0),u.push(.5,.5),g++;const E=g;for(let I=0;I<=s;I++){const U=I/s*c+a,B=Math.cos(U),k=Math.sin(U);R.x=y*k,R.y=m*w,R.z=y*B,d.push(R.x,R.y,R.z),p.push(0,w,0),b.x=B*.5+.5,b.y=k*.5*w+.5,u.push(b.x,b.y),g++}for(let I=0;I<s;I++){const D=T+I,U=E+I;v===!0?h.push(U,U+1,D):h.push(U+1,U,D),C+=3}l.addGroup(f,C,v===!0?1:2),f+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ht(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class pi extends Ht{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new pi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Uc extends Re{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),l(n),h(),this.setAttribute("position",new ae(o,3)),this.setAttribute("normal",new ae(o.slice(),3)),this.setAttribute("uv",new ae(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const M=new W,v=new W,T=new W;for(let b=0;b<e.length;b+=3)u(e[b+0],M),u(e[b+1],v),u(e[b+2],T),c(M,v,T,_)}function c(_,M,v,T){const b=T+1,R=[];for(let C=0;C<=b;C++){R[C]=[];const y=_.clone().lerp(v,C/b),w=M.clone().lerp(v,C/b),E=b-C;for(let I=0;I<=E;I++)I===0&&C===b?R[C][I]=y:R[C][I]=y.clone().lerp(w,I/E)}for(let C=0;C<b;C++)for(let y=0;y<2*(b-C)-1;y++){const w=Math.floor(y/2);y%2===0?(p(R[C][w+1]),p(R[C+1][w]),p(R[C][w])):(p(R[C][w+1]),p(R[C+1][w+1]),p(R[C+1][w]))}}function l(_){const M=new W;for(let v=0;v<o.length;v+=3)M.x=o[v+0],M.y=o[v+1],M.z=o[v+2],M.normalize().multiplyScalar(_),o[v+0]=M.x,o[v+1]=M.y,o[v+2]=M.z}function h(){const _=new W;for(let M=0;M<o.length;M+=3){_.x=o[M+0],_.y=o[M+1],_.z=o[M+2];const v=m(_)/2/Math.PI+.5,T=f(_)/Math.PI+.5;r.push(v,1-T)}g(),d()}function d(){for(let _=0;_<r.length;_+=6){const M=r[_+0],v=r[_+2],T=r[_+4],b=Math.max(M,v,T),R=Math.min(M,v,T);b>.9&&R<.1&&(M<.2&&(r[_+0]+=1),v<.2&&(r[_+2]+=1),T<.2&&(r[_+4]+=1))}}function p(_){o.push(_.x,_.y,_.z)}function u(_,M){const v=_*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function g(){const _=new W,M=new W,v=new W,T=new W,b=new mt,R=new mt,C=new mt;for(let y=0,w=0;y<o.length;y+=9,w+=6){_.set(o[y+0],o[y+1],o[y+2]),M.set(o[y+3],o[y+4],o[y+5]),v.set(o[y+6],o[y+7],o[y+8]),b.set(r[w+0],r[w+1]),R.set(r[w+2],r[w+3]),C.set(r[w+4],r[w+5]),T.copy(_).add(M).add(v).divideScalar(3);const E=m(T);x(b,w+0,_,E),x(R,w+2,M,E),x(C,w+4,v,E)}}function x(_,M,v,T){T<0&&_.x===1&&(r[M]=_.x-1),v.x===0&&v.z===0&&(r[M]=T/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function f(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Uc(t.vertices,t.indices,t.radius,t.details)}}class qn extends Uc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new qn(t.radius,t.detail)}}class zn extends dc{constructor(t){super(t),this.uuid=li(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new dc().fromJSON(s))}return this}}const Jg={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let o=fd(i,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,c,l,h,d,p,u;if(n&&(o=ix(i,t,o,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)d=i[g],p=i[g+1],d<a&&(a=d),p<c&&(c=p),d>l&&(l=d),p>h&&(h=p);u=Math.max(l-a,h-c),u=u!==0?32767/u:0}return go(o,r,e,a,c,u,0),r}};function fd(i,t,e,n,s){let o,r;if(s===px(i,t,e,n)>0)for(o=t;o<e;o+=n)r=Jl(o,i[o],i[o+1],r);else for(o=e-n;o>=t;o-=n)r=Jl(o,i[o],i[o+1],r);return r&&Ar(r,r.next)&&(_o(r),r=r.next),r}function Qi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ar(e,e.next)||qe(e.prev,e,e.next)===0)){if(_o(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function go(i,t,e,n,s,o,r){if(!i)return;!r&&o&&cx(i,n,s,o);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,o?tx(i,n,s,o):Qg(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),_o(i),i=l.next,a=l.next;continue}if(i=l,i===a){r?r===1?(i=ex(Qi(i),t,e),go(i,t,e,n,s,o,2)):r===2&&nx(i,t,e,n,s,o):go(Qi(i),t,e,n,s,o,1);break}}}function Qg(i){const t=i.prev,e=i,n=i.next;if(qe(t,e,n)>=0)return!1;const s=t.x,o=e.x,r=n.x,a=t.y,c=e.y,l=n.y,h=s<o?s<r?s:r:o<r?o:r,d=a<c?a<l?a:l:c<l?c:l,p=s>o?s>r?s:r:o>r?o:r,u=a>c?a>l?a:l:c>l?c:l;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=p&&g.y>=d&&g.y<=u&&Cs(s,a,o,c,r,l,g.x,g.y)&&qe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function tx(i,t,e,n){const s=i.prev,o=i,r=i.next;if(qe(s,o,r)>=0)return!1;const a=s.x,c=o.x,l=r.x,h=s.y,d=o.y,p=r.y,u=a<c?a<l?a:l:c<l?c:l,g=h<d?h<p?h:p:d<p?d:p,x=a>c?a>l?a:l:c>l?c:l,m=h>d?h>p?h:p:d>p?d:p,f=uc(u,g,t,e,n),_=uc(x,m,t,e,n);let M=i.prevZ,v=i.nextZ;for(;M&&M.z>=f&&v&&v.z<=_;){if(M.x>=u&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==r&&Cs(a,h,c,d,l,p,M.x,M.y)&&qe(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=u&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==r&&Cs(a,h,c,d,l,p,v.x,v.y)&&qe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=f;){if(M.x>=u&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==r&&Cs(a,h,c,d,l,p,M.x,M.y)&&qe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=_;){if(v.x>=u&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==r&&Cs(a,h,c,d,l,p,v.x,v.y)&&qe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function ex(i,t,e){let n=i;do{const s=n.prev,o=n.next.next;!Ar(s,o)&&pd(s,n,n.next,o)&&xo(s,o)&&xo(o,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(o.i/e|0),_o(n),_o(n.next),n=i=o),n=n.next}while(n!==i);return Qi(n)}function nx(i,t,e,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&dx(r,a)){let c=md(r,a);r=Qi(r,r.next),c=Qi(c,c.next),go(r,t,e,n,s,o,0),go(c,t,e,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function ix(i,t,e,n){const s=[];let o,r,a,c,l;for(o=0,r=t.length;o<r;o++)a=t[o]*n,c=o<r-1?t[o+1]*n:i.length,l=fd(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(hx(l));for(s.sort(sx),o=0;o<s.length;o++)e=ox(s[o],e);return e}function sx(i,t){return i.x-t.x}function ox(i,t){const e=rx(i,t);if(!e)return t;const n=md(e,i);return Qi(n,n.next),Qi(e,e.next)}function rx(i,t){let e=t,n=-1/0,s;const o=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const p=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=o&&p>n&&(n=p,s=e.x<e.next.x?e:e.next,p===o))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0,d;e=s;do o>=e.x&&e.x>=c&&o!==e.x&&Cs(r<l?o:n,r,c,l,r<l?n:o,r,e.x,e.y)&&(d=Math.abs(r-e.y)/(o-e.x),xo(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&ax(s,e)))&&(s=e,h=d)),e=e.next;while(e!==a);return s}function ax(i,t){return qe(i.prev,i,t.prev)<0&&qe(t.next,i,i.next)<0}function cx(i,t,e,n){let s=i;do s.z===0&&(s.z=uc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,lx(s)}function lx(i){let t,e,n,s,o,r,a,c,l=1;do{for(e=i,i=null,o=null,r=0;e;){for(r++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;e=n}o.nextZ=null,l*=2}while(r>1);return i}function uc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function hx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Cs(i,t,e,n,s,o,r,a){return(s-r)*(t-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(n-a)}function dx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!ux(i,t)&&(xo(i,t)&&xo(t,i)&&fx(i,t)&&(qe(i.prev,i,t.prev)||qe(i,t.prev,t))||Ar(i,t)&&qe(i.prev,i,i.next)>0&&qe(t.prev,t,t.next)>0)}function qe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ar(i,t){return i.x===t.x&&i.y===t.y}function pd(i,t,e,n){const s=ir(qe(i,t,e)),o=ir(qe(i,t,n)),r=ir(qe(e,n,i)),a=ir(qe(e,n,t));return!!(s!==o&&r!==a||s===0&&nr(i,e,t)||o===0&&nr(i,n,t)||r===0&&nr(e,i,n)||a===0&&nr(e,t,n))}function nr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ir(i){return i>0?1:i<0?-1:0}function ux(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&pd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function xo(i,t){return qe(i.prev,i,i.next)<0?qe(i,t,i.next)>=0&&qe(i,i.prev,t)>=0:qe(i,t,i.prev)<0||qe(i,i.next,t)<0}function fx(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function md(i,t){const e=new fc(i.i,i.x,i.y),n=new fc(t.i,t.x,t.y),s=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function Jl(i,t,e,n){const s=new fc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function _o(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function fc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function px(i,t,e,n){let s=0;for(let o=t,r=e-n;o<e;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}class Ri{static area(t){const e=t.length;let n=0;for(let s=e-1,o=0;o<e;s=o++)n+=t[s].x*t[o].y-t[o].x*t[s].y;return n*.5}static isClockWise(t){return Ri.area(t)<0}static triangulateShape(t,e){const n=[],s=[],o=[];Ql(t),th(n,t);let r=t.length;e.forEach(Ql);for(let c=0;c<e.length;c++)s.push(r),r+=e[c].length,th(n,e[c]);const a=Jg.triangulate(n,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function Ql(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function th(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Si extends Re{constructor(t=new zn([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new ae(s,3)),this.setAttribute("uv",new ae(o,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:u-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const f=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:mx;let M,v=!1,T,b,R,C;f&&(M=f.getSpacedPoints(h),v=!0,p=!1,T=f.computeFrenetFrames(h,!1),b=new W,R=new W,C=new W),p||(m=0,u=0,g=0,x=0);const y=a.extractPoints(l);let w=y.shape;const E=y.holes;if(!Ri.isClockWise(w)){w=w.reverse();for(let Z=0,nt=E.length;Z<nt;Z++){const L=E[Z];Ri.isClockWise(L)&&(E[Z]=L.reverse())}}const D=Ri.triangulateShape(w,E),U=w;for(let Z=0,nt=E.length;Z<nt;Z++){const L=E[Z];w=w.concat(L)}function B(Z,nt,L){return nt||console.error("THREE.ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(nt,L)}const k=w.length,q=D.length;function Y(Z,nt,L){let Et,ft,It;const yt=Z.x-nt.x,Gt=Z.y-nt.y,Pt=L.x-Z.x,z=L.y-Z.y,P=yt*yt+Gt*Gt,j=yt*z-Gt*Pt;if(Math.abs(j)>Number.EPSILON){const st=Math.sqrt(P),ht=Math.sqrt(Pt*Pt+z*z),ct=nt.x-Gt/st,Nt=nt.y+yt/st,wt=L.x-z/ht,Bt=L.y+Pt/ht,oe=((wt-ct)*z-(Bt-Nt)*Pt)/(yt*z-Gt*Pt);Et=ct+yt*oe-Z.x,ft=Nt+Gt*oe-Z.y;const Ct=Et*Et+ft*ft;if(Ct<=2)return new mt(Et,ft);It=Math.sqrt(Ct/2)}else{let st=!1;yt>Number.EPSILON?Pt>Number.EPSILON&&(st=!0):yt<-Number.EPSILON?Pt<-Number.EPSILON&&(st=!0):Math.sign(Gt)===Math.sign(z)&&(st=!0),st?(Et=-Gt,ft=yt,It=Math.sqrt(P)):(Et=yt,ft=Gt,It=Math.sqrt(P/2))}return new mt(Et/It,ft/It)}const at=[];for(let Z=0,nt=U.length,L=nt-1,Et=Z+1;Z<nt;Z++,L++,Et++)L===nt&&(L=0),Et===nt&&(Et=0),at[Z]=Y(U[Z],U[L],U[Et]);const it=[];let Mt,St=at.concat();for(let Z=0,nt=E.length;Z<nt;Z++){const L=E[Z];Mt=[];for(let Et=0,ft=L.length,It=ft-1,yt=Et+1;Et<ft;Et++,It++,yt++)It===ft&&(It=0),yt===ft&&(yt=0),Mt[Et]=Y(L[Et],L[It],L[yt]);it.push(Mt),St=St.concat(Mt)}for(let Z=0;Z<m;Z++){const nt=Z/m,L=u*Math.cos(nt*Math.PI/2),Et=g*Math.sin(nt*Math.PI/2)+x;for(let ft=0,It=U.length;ft<It;ft++){const yt=B(U[ft],at[ft],Et);rt(yt.x,yt.y,-L)}for(let ft=0,It=E.length;ft<It;ft++){const yt=E[ft];Mt=it[ft];for(let Gt=0,Pt=yt.length;Gt<Pt;Gt++){const z=B(yt[Gt],Mt[Gt],Et);rt(z.x,z.y,-L)}}}const xt=g+x;for(let Z=0;Z<k;Z++){const nt=p?B(w[Z],St[Z],xt):w[Z];v?(R.copy(T.normals[0]).multiplyScalar(nt.x),b.copy(T.binormals[0]).multiplyScalar(nt.y),C.copy(M[0]).add(R).add(b),rt(C.x,C.y,C.z)):rt(nt.x,nt.y,0)}for(let Z=1;Z<=h;Z++)for(let nt=0;nt<k;nt++){const L=p?B(w[nt],St[nt],xt):w[nt];v?(R.copy(T.normals[Z]).multiplyScalar(L.x),b.copy(T.binormals[Z]).multiplyScalar(L.y),C.copy(M[Z]).add(R).add(b),rt(C.x,C.y,C.z)):rt(L.x,L.y,d/h*Z)}for(let Z=m-1;Z>=0;Z--){const nt=Z/m,L=u*Math.cos(nt*Math.PI/2),Et=g*Math.sin(nt*Math.PI/2)+x;for(let ft=0,It=U.length;ft<It;ft++){const yt=B(U[ft],at[ft],Et);rt(yt.x,yt.y,d+L)}for(let ft=0,It=E.length;ft<It;ft++){const yt=E[ft];Mt=it[ft];for(let Gt=0,Pt=yt.length;Gt<Pt;Gt++){const z=B(yt[Gt],Mt[Gt],Et);v?rt(z.x,z.y+M[h-1].y,M[h-1].x+L):rt(z.x,z.y,d+L)}}}$(),et();function $(){const Z=s.length/3;if(p){let nt=0,L=k*nt;for(let Et=0;Et<q;Et++){const ft=D[Et];_t(ft[2]+L,ft[1]+L,ft[0]+L)}nt=h+m*2,L=k*nt;for(let Et=0;Et<q;Et++){const ft=D[Et];_t(ft[0]+L,ft[1]+L,ft[2]+L)}}else{for(let nt=0;nt<q;nt++){const L=D[nt];_t(L[2],L[1],L[0])}for(let nt=0;nt<q;nt++){const L=D[nt];_t(L[0]+k*h,L[1]+k*h,L[2]+k*h)}}n.addGroup(Z,s.length/3-Z,0)}function et(){const Z=s.length/3;let nt=0;ot(U,nt),nt+=U.length;for(let L=0,Et=E.length;L<Et;L++){const ft=E[L];ot(ft,nt),nt+=ft.length}n.addGroup(Z,s.length/3-Z,1)}function ot(Z,nt){let L=Z.length;for(;--L>=0;){const Et=L;let ft=L-1;ft<0&&(ft=Z.length-1);for(let It=0,yt=h+m*2;It<yt;It++){const Gt=k*It,Pt=k*(It+1),z=nt+Et+Gt,P=nt+ft+Gt,j=nt+ft+Pt,st=nt+Et+Pt;At(z,P,j,st)}}}function rt(Z,nt,L){c.push(Z),c.push(nt),c.push(L)}function _t(Z,nt,L){pt(Z),pt(nt),pt(L);const Et=s.length/3,ft=_.generateTopUV(n,s,Et-3,Et-2,Et-1);Ut(ft[0]),Ut(ft[1]),Ut(ft[2])}function At(Z,nt,L,Et){pt(Z),pt(nt),pt(Et),pt(nt),pt(L),pt(Et);const ft=s.length/3,It=_.generateSideWallUV(n,s,ft-6,ft-3,ft-2,ft-1);Ut(It[0]),Ut(It[1]),Ut(It[3]),Ut(It[1]),Ut(It[2]),Ut(It[3])}function pt(Z){s.push(c[Z*3+0]),s.push(c[Z*3+1]),s.push(c[Z*3+2])}function Ut(Z){o.push(Z.x),o.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return gx(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new hc[s.type]().fromJSON(s)),new Si(n,t.options)}}const mx={generateTopUV:function(i,t,e,n,s){const o=t[e*3],r=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new mt(o,r),new mt(a,c),new mt(l,h)]},generateSideWallUV:function(i,t,e,n,s,o){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],d=t[n*3+2],p=t[s*3],u=t[s*3+1],g=t[s*3+2],x=t[o*3],m=t[o*3+1],f=t[o*3+2];return Math.abs(a-h)<Math.abs(r-l)?[new mt(r,1-c),new mt(l,1-d),new mt(p,1-g),new mt(x,1-f)]:[new mt(a,1-c),new mt(h,1-d),new mt(u,1-g),new mt(m,1-f)]}};function gx(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const o=i[n];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class vo extends Re{constructor(t=.5,e=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let d=t;const p=(e-t)/s,u=new W,g=new mt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){const f=o+m/n*r;u.x=d*Math.cos(f),u.y=d*Math.sin(f),c.push(u.x,u.y,u.z),l.push(0,0,1),g.x=(u.x/e+1)/2,g.y=(u.y/e+1)/2,h.push(g.x,g.y)}d+=p}for(let x=0;x<s;x++){const m=x*(n+1);for(let f=0;f<n;f++){const _=f+m,M=_,v=_+n+1,T=_+n+2,b=_+1;a.push(M,v,b),a.push(v,T,b)}}this.setIndex(a),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(l,3)),this.setAttribute("uv",new ae(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vo(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class is extends Re{constructor(t=new zn([new mt(0,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],o=[],r=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new ae(s,3)),this.setAttribute("normal",new ae(o,3)),this.setAttribute("uv",new ae(r,2));function l(h){const d=s.length/3,p=h.extractPoints(e);let u=p.shape;const g=p.holes;Ri.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,f=g.length;m<f;m++){const _=g[m];Ri.isClockWise(_)===!0&&(g[m]=_.reverse())}const x=Ri.triangulateShape(u,g);for(let m=0,f=g.length;m<f;m++){const _=g[m];u=u.concat(_)}for(let m=0,f=u.length;m<f;m++){const _=u[m];s.push(_.x,_.y,0),o.push(0,0,1),r.push(_.x,_.y)}for(let m=0,f=x.length;m<f;m++){const _=x[m],M=_[0]+d,v=_[1]+d,T=_[2]+d;n.push(M,v,T),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return xx(e,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const r=e[t.shapes[s]];n.push(r)}return new is(n,t.curveSegments)}}function xx(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Oe extends Re{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const h=[],d=new W,p=new W,u=[],g=[],x=[],m=[];for(let f=0;f<=n;f++){const _=[],M=f/n;let v=0;f===0&&r===0?v=.5/e:f===n&&c===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){const b=T/e;d.x=-t*Math.cos(s+b*o)*Math.sin(r+M*a),d.y=t*Math.cos(r+M*a),d.z=t*Math.sin(s+b*o)*Math.sin(r+M*a),g.push(d.x,d.y,d.z),p.copy(d).normalize(),x.push(p.x,p.y,p.z),m.push(b+v,1-M),_.push(l++)}h.push(_)}for(let f=0;f<n;f++)for(let _=0;_<e;_++){const M=h[f][_+1],v=h[f][_],T=h[f+1][_],b=h[f+1][_+1];(f!==0||r>0)&&u.push(M,v,b),(f!==n-1||c<Math.PI)&&u.push(v,T,b)}this.setIndex(u),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(x,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oe(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class kn extends Re{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],c=[],l=[],h=new W,d=new W,p=new W;for(let u=0;u<=n;u++)for(let g=0;g<=s;g++){const x=g/s*o,m=u/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(x),d.y=(t+e*Math.cos(m))*Math.sin(x),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),p.subVectors(d,h).normalize(),c.push(p.x,p.y,p.z),l.push(g/s),l.push(u/n)}for(let u=1;u<=n;u++)for(let g=1;g<=s;g++){const x=(s+1)*u+g-1,m=(s+1)*(u-1)+g-1,f=(s+1)*(u-1)+g,_=(s+1)*u+g;r.push(x,m,_),r.push(m,f,_)}this.setIndex(r),this.setAttribute("position",new ae(a,3)),this.setAttribute("normal",new ae(c,3)),this.setAttribute("uv",new ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class G extends Ws{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new he(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hh,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const eh={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class _x{constructor(t,e,n){const s=this;let o=!1,r=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,o===!1&&s.onStart!==void 0&&s.onStart(h,r,a),o=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){const d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=l.length;d<p;d+=2){const u=l[d],g=l[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null}}}const vx=new _x;class Nc{constructor(t){this.manager=t!==void 0?t:vx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,o){n.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Nc.DEFAULT_MATERIAL_NAME="__DEFAULT";class Mx extends Nc{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=eh.get(t);if(r!==void 0)return o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0),r;const a=mo("img");function c(){h(),eh.add(t,this),e&&e(this),o.manager.itemEnd(t)}function l(d){h(),s&&s(d),o.manager.itemError(t),o.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(t),a.src=t,a}}class wx extends Nc{constructor(t){super(t)}load(t,e,n,s){const o=new hn,r=new Mx(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},n,s),o}}class Oc extends $e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new he(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class gd extends Oc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new he(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ua=new Ie,nh=new W,ih=new W;class xd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ic,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;nh.setFromMatrixPosition(t.matrixWorld),e.position.copy(nh),ih.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ih),e.updateMatrixWorld(),ua.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ua),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ua)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const sh=new Ie,io=new W,fa=new W;class yx extends xd{constructor(){super(new Sn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new mt(4,2),this._viewportCount=6,this._viewports=[new Ne(2,1,1,1),new Ne(0,1,1,1),new Ne(3,1,1,1),new Ne(1,1,1,1),new Ne(3,0,1,1),new Ne(1,0,1,1)],this._cubeDirections=[new W(1,0,0),new W(-1,0,0),new W(0,0,1),new W(0,0,-1),new W(0,1,0),new W(0,-1,0)],this._cubeUps=[new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,0,1),new W(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),io.setFromMatrixPosition(t.matrixWorld),n.position.copy(io),fa.copy(n.position),fa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(fa),n.updateMatrixWorld(),s.makeTranslation(-io.x,-io.y,-io.z),sh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sh)}}class _r extends Oc{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new yx}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Sx extends xd{constructor(){super(new td(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class _d extends Oc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new Sx}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class bx{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=oh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=oh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function oh(){return performance.now()}const rh=new Ie;class Fc{constructor(t,e,n=0,s=1/0){this.ray=new Yh(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Pc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return rh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rh),this}intersectObject(t,e=!0,n=[]){return pc(t,this,n,e),n.sort(ah),n}intersectObjects(t,e=!0,n=[]){for(let s=0,o=t.length;s<o;s++)pc(t[s],this,n,e);return n.sort(ah),n}}function ah(i,t){return i.distance-t.distance}function pc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const o=i.children;for(let r=0,a=o.length;r<a;r++)pc(o[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:yc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=yc);const vd=15.8905,Bc=49.0945,vr=6378137,Mo=Math.PI/180,Md=Math.cos(Bc*Mo);function Ge(i,t){const e=(i-vd)*Mo*vr*Md,n=-(t-Bc)*Mo*vr;return{x:e,z:n}}function wd(i,t){const e=vd+i/(Mo*vr*Md),n=Bc-t/(Mo*vr);return{lon:e,lat:n}}function sr(i){let t=1/0,e=-1/0,n=1/0,s=-1/0,o=0,r=0;for(const c of i)c.x<t&&(t=c.x),c.x>e&&(e=c.x),c.z<n&&(n=c.z),c.z>s&&(s=c.z),o+=c.x,r+=c.z;const a=i.length||1;return{minX:t,maxX:e,minZ:n,maxZ:s,width:e-t,depth:s-n,centerX:o/a,centerZ:r/a}}function ch(i){if(!i||i.length<3)return{centerX:0,centerZ:0,length:10,thickness:10,angle:0};let t=1/0,e=null;for(let n=0;n<i.length;n++){const s=i[n],o=i[(n+1)%i.length],r=o.x-s.x,a=o.z-s.z,c=Math.hypot(r,a);if(c<.2)continue;const l=r/c,h=a/c,d=-h,p=l;let u=1/0,g=-1/0,x=1/0,m=-1/0;for(const v of i){const T=v.x*l+v.z*h,b=v.x*d+v.z*p;T<u&&(u=T),T>g&&(g=T),b<x&&(x=b),b>m&&(m=b)}const f=g-u,_=m-x,M=f*_;if(M<t){t=M;const v=(u+g)/2,T=(x+m)/2,b=v*l+T*d,R=v*h+T*p,C=f>=_,y=C?f:_,w=C?_:f,E=C?l:d,D=Math.atan2(-(C?h:p),E);e={centerX:b,centerZ:R,length:y,thickness:w,angle:D}}}return e||{centerX:0,centerZ:0,length:10,thickness:10,angle:0}}const Dn=new Map;function Ex(i="house"){const t=`facade:${i}`;if(Dn.has(t))return Dn.get(t);const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d"),s={house:{wall:"#f8f6f0",trim:"#ffffff",window:"#334155",glass:"#64748b",plinth:"#a8a29e"},historic:{wall:"#faf5e8",trim:"#ffffff",window:"#451a03",glass:"#475569",plinth:"#78716c"},commercial:{wall:"#f5f5f4",trim:"#ffffff",window:"#0f172a",glass:"#38bdf8",plinth:"#475569"},apartments:{wall:"#f1f5f9",trim:"#ffffff",window:"#1e293b",glass:"#475569",plinth:"#64748b"},industrial:{wall:"#cbd5e1",trim:"#e2e8f0",window:"#1e293b",glass:"#334155",plinth:"#475569"},garage:{wall:"#e7e5e4",trim:"#f5f5f4",window:"#292524",glass:"#57534e",plinth:"#78716c"},hotel_opera:{wall:"#d5cebc",trim:"#f8fafc",window:"#1e293b",glass:"#4b6178",plinth:"#bfb7a3"},radnice:{wall:"#d6d0c4",trim:"#efe9da",window:"#1e293b",glass:"#3b4e63",plinth:"#a8a29e"}},o=s[i]||s.house;n.fillStyle=o.wall,n.fillRect(0,0,256,256);for(let a=0;a<900;a++){const c=a*73%256,l=a*137%256;n.fillStyle=a%2===0?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.04)",n.fillRect(c,l,3,3)}if(i==="industrial"){n.fillStyle="rgba(0,0,0,0.08)";for(let a=0;a<256;a+=16)n.fillRect(a,0,2,256);n.fillStyle=o.glass,n.fillRect(16,40,224,48),n.strokeStyle=o.trim,n.lineWidth=4,n.strokeRect(16,40,224,48)}else if(i==="garage"){n.fillStyle="#64748b",n.fillRect(42,70,172,168),n.strokeStyle=o.trim,n.lineWidth=5,n.strokeRect(42,70,172,168),n.fillStyle="rgba(0,0,0,0.18)";for(let a=90;a<230;a+=18)n.fillRect(46,a,164,3)}else if(i==="hotel_opera"){n.fillStyle="rgba(0,0,0,0.08)";for(let h=0;h<256;h+=64)n.fillRect(h,0,2,256);n.fillStyle=o.plinth,n.fillRect(0,232,256,24),n.fillStyle="rgba(0,0,0,0.1)",n.fillRect(0,230,256,3);const a=58,c=114;n.fillStyle=o.trim,n.fillRect(0,a-6,256,c+12);const l=n.createLinearGradient(0,a,0,a+c);l.addColorStop(0,o.glass),l.addColorStop(1,o.window),n.fillStyle=l,n.fillRect(0,a,256,c),n.fillStyle=o.trim;for(let h=0;h<256;h+=64)n.fillRect(h-3,a,6,c),n.fillRect(h+30,a,3,c);n.fillStyle="#9ca3af",n.fillRect(0,a+c+6,256,6)}else if(i==="radnice"){n.fillStyle=o.plinth,n.fillRect(0,224,256,32),n.fillStyle="rgba(0,0,0,0.08)",n.fillRect(0,222,256,3);for(const a of[26,98,170]){n.fillStyle=o.trim,n.fillRect(a-5,42,66,132),n.fillStyle="#8b5e34",n.fillRect(a-2,45,60,126);const c=n.createLinearGradient(a,48,a+54,168);c.addColorStop(0,o.glass),c.addColorStop(1,o.window),n.fillStyle=c,n.fillRect(a+2,48,52,120),n.fillStyle=o.trim,n.fillRect(a+26,48,4,120),n.fillRect(a+2,102,52,4)}n.fillStyle="#1d4ed8",n.fillRect(96,188,64,26),n.strokeStyle="#f8fafc",n.lineWidth=2,n.strokeRect(96,188,64,26)}else{n.fillStyle=o.plinth,n.fillRect(0,238,256,18);const a=i==="apartments"?68:54,c=i==="historic"?112:96,l=i==="historic"?58:68;for(const h of[34,152]){n.fillStyle=o.trim,n.fillRect(h-6,l-6,a+12,c+12);const d=n.createLinearGradient(h,l,h+a,l+c);d.addColorStop(0,o.glass),d.addColorStop(1,o.window),n.fillStyle=d,n.fillRect(h,l,a,c),n.fillStyle=o.trim,n.fillRect(h+a/2-2,l,4,c),n.fillRect(h,l+c*.45,a,4),n.fillStyle=o.plinth,n.fillRect(h-8,l+c+4,a+16,7)}}const r=new Ye(e);return r.wrapS=Ke,r.wrapT=Ke,r.colorSpace=ve,r.repeat.set(1/6,1/3.2),Dn.set(t,r),r}function Ui(i="tile"){const t=`roof:${i}`;if(Dn.has(t))return Dn.get(t);const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d");if(i==="flat"){n.fillStyle="#64748b",n.fillRect(0,0,256,256);for(let o=0;o<1200;o++)n.fillStyle=o%2===0?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.07)",n.fillRect(o*59%256,o*97%256,3,3)}else{n.fillStyle="#c86042",n.fillRect(0,0,256,256);const o=20,r=24;for(let a=0;a*o<256;a++){const c=a*o,l=a%2*(r/2);for(let h=-1;h*r<256+r;h++){const d=h*r+l,p=(a*31+h*17&7)-3;n.fillStyle=p>0?`rgba(255,245,230,${p*.025})`:`rgba(30,10,5,${-p*.03})`,n.fillRect(d,c,r-2,o-2),n.fillStyle="rgba(20,8,4,0.28)",n.fillRect(d+r-2,c,2,o)}n.fillStyle="rgba(20,8,4,0.34)",n.fillRect(0,c+o-2,256,2)}}const s=new Ye(e);return s.wrapS=Ke,s.wrapT=Ke,s.colorSpace=ve,s.anisotropy=4,s.repeat.set(1/3.2,1/3.2),Dn.set(t,s),s}function Tx(i="asphalt_plain"){const t=`road:${i}`;if(Dn.has(t))return Dn.get(t);const e=document.createElement("canvas");e.width=256,e.height=512;const n=e.getContext("2d");if(i==="footway"){n.fillStyle="#a3a8ae",n.fillRect(0,0,256,512);for(let o=0;o<1600;o++)n.fillStyle=o%2===0?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.06)",n.fillRect(o*73%256,o*139%512,3,3);n.fillStyle="rgba(40,48,58,0.22)";for(let o=0;o<512;o+=32)n.fillRect(0,o,256,2);n.fillRect(0,0,8,512),n.fillRect(248,0,8,512)}else if(i==="track"){n.fillStyle="#8b5e3c",n.fillRect(0,0,256,512);for(let o=0;o<2e3;o++)n.fillStyle=o%2===0?"rgba(255,235,205,0.07)":"rgba(30,18,8,0.12)",n.fillRect(o*67%256,o*113%512,4,4)}else{n.fillStyle=i==="asphalt_marked"?"#3d444e":"#4a525e",n.fillRect(0,0,256,512);for(let o=0;o<3200;o++)n.fillStyle=o%2===0?"rgba(255,255,255,0.045)":"rgba(10,14,20,0.09)",n.fillRect(o*53%256,o*197%512,2,2);n.fillStyle="rgba(15,20,28,0.12)",n.fillRect(46,0,44,512),n.fillRect(166,0,44,512),n.fillStyle="#7b838e",n.fillRect(0,0,8,512),n.fillRect(248,0,8,512),i==="asphalt_marked"&&(n.fillStyle="rgba(241,245,249,0.75)",n.fillRect(14,0,5,512),n.fillRect(237,0,5,512),n.fillStyle="rgba(248,250,252,0.86)",n.fillRect(124,32,8,192),n.fillRect(124,288,8,192))}const s=new Ye(e);return s.wrapS=yi,s.wrapT=Ke,s.colorSpace=ve,s.anisotropy=4,s.repeat.set(1,1/12),Dn.set(t,s),s}function Ax(){const i="terrain:grass";if(Dn.has(i))return Dn.get(i);const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");e.fillStyle="#e5ead8",e.fillRect(0,0,512,512);for(let s=0;s<6500;s++){const o=s*89%512,r=s*151%512;e.fillStyle=s%3===0?"rgba(255,255,255,0.08)":"rgba(45,65,30,0.07)",e.fillRect(o,r,4,4)}const n=new Ye(t);return n.wrapS=Ke,n.wrapT=Ke,n.colorSpace=ve,n.anisotropy=4,n.repeat.set(360,360),Dn.set(i,n),n}function mc(i,t,e,n){const s=document.createElement("canvas");s.width=512,s.height=96;const o=s.getContext("2d");o.font="bold 34px system-ui, -apple-system, sans-serif";const r=o.measureText(i),c=Math.min(490,Math.max(140,r.width+28*2)),l=(512-c)/2;o.fillStyle="rgba(15, 23, 42, 0.82)",lh(o,l,14,c,64,16),o.fill(),o.strokeStyle="rgba(253, 230, 138, 0.75)",o.lineWidth=3,lh(o,l,14,c,64,16),o.stroke(),o.fillStyle="#f8fafc",o.textAlign="center",o.textBaseline="middle",o.fillText(i,256,47,460);const h=new Ye(s);h.colorSpace=ve;const d=new ad({map:h,transparent:!0,depthWrite:!1}),p=new Ng(d);return p.position.set(t,e,n),p.scale.set(18,3.4,1),p}function lh(i,t,e,n,s,o){i.beginPath(),i.moveTo(t+o,e),i.lineTo(t+n-o,e),i.quadraticCurveTo(t+n,e,t+n,e+o),i.lineTo(t+n,e+s-o),i.quadraticCurveTo(t+n,e+s,t+n-o,e+s),i.lineTo(t+o,e+s),i.quadraticCurveTo(t,e+s,t,e+s-o),i.lineTo(t,e+o),i.quadraticCurveTo(t,e,t+o,e),i.closePath()}const hh=Ge(15.88279,49.10027);class Cx{constructor(){this.enabled=!0,this.grid=null,this.mesh=null,this.meshSize=0,this.meshSegments=0,this.meshHeights=null,this.bridges=[],this.waterways=[],this.moatZones=[]}setMoatZones(t){this.moatZones=t||[],this.updateGeometry()}getMoatCarve(t,e){if(!this.moatZones.length)return 0;let n=0;for(let s=0;s<this.moatZones.length;s++){const o=this.moatZones[s];if(t<o.minX||t>o.maxX||e<o.minZ||e>o.maxZ)continue;let r=!1;const a=o.pts;for(let u=0,g=a.length-1;u<a.length;g=u++){const x=a[u].x,m=a[u].z,f=a[g].x,_=a[g].z;m>e!=_>e&&t<(f-x)*(e-m)/(_-m+1e-9)+x&&(r=!r)}if(!r)continue;let c=1/0;for(let u=0;u<a.length;u++){const g=a[u],x=a[(u+1)%a.length],m=x.x-g.x,f=x.z-g.z,_=m*m+f*f,M=_>1e-6?Math.max(0,Math.min(1,((t-g.x)*m+(e-g.z)*f)/_)):0,v=g.x+M*m,T=g.z+M*f,b=(t-v)*(t-v)+(e-T)*(e-T);b<c&&(c=b)}const l=Math.sqrt(c),h=Math.min(1,l/o.rampWidth),p=h*h*(3-2*h)*o.depth;p>n&&(n=p)}return n}setWaterways(t){this.waterways=t||[],this.updateGeometry()}getWaterwayCarve(t,e){if(!this.waterways.length)return{depth:0,bankT:0};let n=0,s=0;for(let o=0;o<this.waterways.length;o++){const r=this.waterways[o];if(t<r.minX||t>r.maxX||e<r.minZ||e>r.maxZ)continue;let a=1/0;for(let l=0;l<r.segs.length;l++){const h=r.segs[l],d=t-h.ax,p=e-h.az,u=Math.max(0,Math.min(1,(d*h.dx+p*h.dz)/h.lenSq)),g=h.ax+u*h.dx,x=h.az+u*h.dz,m=(t-g)*(t-g)+(e-x)*(e-x);m<a&&(a=m)}const c=r.halfWidth+r.bankWidth;if(a<c*c){const l=Math.sqrt(a);let h=0;if(l<=r.halfWidth)h=1;else{const p=(l-r.halfWidth)/r.bankWidth;h=1-p*p*(3-2*p)}const d=h*r.depth;d>n&&(n=d),h>s&&(s=h)}}return{depth:n,bankT:s}}addBridgeSurface({ax:t,az:e,bx:n,bz:s,halfWidth:o,getHeightAtT:r}){const a=n-t,c=s-e,l=a*a+c*c;l<1e-4||this.bridges.push({ax:t,az:e,bx:n,bz:s,dx:a,dz:c,lenSq:l,len:Math.sqrt(l),halfWidth:o,getHeightAtT:r})}async loadOptionalDem(t="terrain.json"){const e=[t,"/"+t.replace(/^\/+/,""),"game/dist/"+t.replace(/^\/+/,""),"/game/dist/"+t.replace(/^\/+/,"")];for(const n of e)try{const s=await fetch(n);if(!s.ok)continue;const o=await s.json();if(!o||!Array.isArray(o.heights)||!o.cols||!o.rows)continue;const r=o.baseElevation??0,a=new Float32Array(o.heights.length);for(let c=0;c<o.heights.length;c++)a[c]=o.heights[c]-r;return this.grid={minX:o.minX,maxX:o.maxX,minZ:o.minZ,maxZ:o.maxZ,cols:o.cols,rows:o.rows,heights:a},!0}catch{}return!1}getHeight(t,e){if(!this.enabled)return 0;let n;if(this.grid)n=this.sampleGrid(t,e);else{const s=Math.abs((t-100)*.65+(e-40)*.76),o=Math.min(26,Math.pow(s/260,1.45)*9.5),r=Math.sin(t*.0032)*Math.cos(e*.0028)*3.8+Math.sin((t+e)*.0065)*1.4,a=Math.hypot(t,e),c=Math.min(1,Math.max(.15,(a-120)/350)),l=(t-hh.x)**2+(e-hh.z)**2,h=11*Math.exp(-l/200);n=(o+r)*c+h}return this.waterways.length&&(n-=this.getWaterwayCarve(t,e).depth),this.moatZones.length&&(n-=this.getMoatCarve(t,e)),n}sampleGrid(t,e){const n=this.grid,s=Math.max(0,Math.min(1,(t-n.minX)/(n.maxX-n.minX))),o=Math.max(0,Math.min(1,(e-n.minZ)/(n.maxZ-n.minZ))),r=s*(n.cols-1),a=o*(n.rows-1),c=Math.floor(r),l=Math.floor(a),h=Math.min(n.cols-1,c+1),d=Math.min(n.rows-1,l+1),p=r-c,u=a-l,g=n.heights[l*n.cols+c],x=n.heights[l*n.cols+h],m=n.heights[d*n.cols+c],f=n.heights[d*n.cols+h],_=g*(1-p)+x*p,M=m*(1-p)+f*p;return _*(1-u)+M*u}_mapAxis(t,e){const n=Math.abs(t);return Math.sign(t)*(.18*n+.82*n*n)*e}_unmapAxis(t,e){const n=Math.min(1,Math.abs(t)/e),s=(-.18+Math.sqrt(.18*.18+4*.82*n))/(2*.82);return Math.sign(t)*s}createMesh(t=3600,e=128){const n=new an(t,t,e,e);n.rotateX(-Math.PI/2);const s=t*.5,o=n.attributes.position,r=e+1;for(let c=0;c<=e;c++){const l=c/e*2-1,h=this._mapAxis(l,s);for(let d=0;d<=e;d++){const p=d/e*2-1,u=this._mapAxis(p,s),g=c*r+d;o.setX(g,u),o.setZ(g,h)}}this.geometry=n,this.meshSize=t,this.meshSegments=e,this.meshHeights=new Float32Array((e+1)*(e+1)),this.updateGeometry();const a=new G({map:Ax(),vertexColors:!0,roughness:.94,metalness:.01});return this.mesh=new S(n,a),this.mesh.receiveShadow=!0,this.mesh}getSurfaceHeight(t,e,n=null){if(!this.enabled)return 0;let s;if(!this.meshHeights||!this.meshSegments||!this.meshSize)s=this.getHeight(t,e);else{const o=this.meshSize*.5,r=this.meshSegments;if(Math.abs(t)>=o||Math.abs(e)>=o)s=this.getHeight(t,e);else{const a=(this._unmapAxis(t,o)+1)*.5*r,c=(this._unmapAxis(e,o)+1)*.5*r,l=Math.min(r-1,Math.max(0,Math.floor(a))),h=Math.min(r-1,Math.max(0,Math.floor(c))),d=a-l,p=c-h,u=r+1,g=this.meshHeights[h*u+l],x=this.meshHeights[h*u+(l+1)],m=this.meshHeights[(h+1)*u+l],f=this.meshHeights[(h+1)*u+(l+1)];d+p<=1?s=g+d*(x-g)+p*(m-g):s=f+(1-d)*(m-f)+(1-p)*(x-f)}}for(let o=0;o<this.bridges.length;o++){const r=this.bridges[o],a=t-r.ax,c=e-r.az,l=(a*r.dx+c*r.dz)/r.lenSq;if(l>=-.02&&l<=1.02&&Math.abs(a*-r.dz+c*r.dx)/r.len<=r.halfWidth){const d=r.getHeightAtT(Math.max(0,Math.min(1,l)));d>s&&(n===null||n>=d-1.4)&&(s=d)}}return s}updateGeometry(){if(!this.geometry)return;const t=this.geometry.attributes.position,e=new Float32Array(t.count*3),n=new he;for(let s=0;s<t.count;s++){const o=t.getX(s),r=t.getZ(s),a=this.getHeight(o,r);t.setY(s,a),this.meshHeights&&(this.meshHeights[s]=a);const c=Math.max(0,Math.min(1,a/75));let l=.32+c*.14,h=.48+c*.1,d=.26+c*.08;const p=o>=-285&&o<=205&&r>=50&&r<=490;if(p?n.setHex(1409085):n.setRGB(l,h,d),this.moatZones.length){const u=this.getMoatCarve(o,r);if(u>.25){const g=Math.min(1,u/3.4);n.lerp(new he(1988130),g)}}if(this.waterways.length){const u=this.getWaterwayCarve(o,r).bankT;if(u>(p?.55:.05)){const x=p?(u-.55)/.45:u;n.lerp(new he(p?1467700:6050630),x)}}e[s*3]=n.r,e[s*3+1]=n.g,e[s*3+2]=n.b}this.geometry.setAttribute("color",new rn(e,3)),t.needsUpdate=!0,this.geometry.computeVertexNormals()}}function bs(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,c=new Re;let l=0;for(let h=0;h<i.length;++h){const d=i[h];let p=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in d.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;o[u]===void 0&&(o[u]=[]),o[u].push(d.attributes[u]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in d.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[u]===void 0&&(r[u]=[]),r[u].push(d.morphAttributes[u])}if(t){let u;if(e)u=d.index.count;else if(d.attributes.position!==void 0)u=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,h),l+=u}}if(e){let h=0;const d=[];for(let p=0;p<i.length;++p){const u=i[p].index;for(let g=0;g<u.count;++g)d.push(u.getX(g)+h);h+=i[p].attributes.position.count}c.setIndex(d)}for(const h in o){const d=dh(o[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(const h in r){const d=r[h][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let p=0;p<d;++p){const u=[];for(let x=0;x<r[h].length;++x)u.push(r[h][x][p]);const g=dh(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function dh(i){let t,e,n,s=-1,o=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*e}const r=new t(o),a=new rn(r,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const d=c/e;for(let p=0,u=h.count;p<u;p++)for(let g=0;g<e;g++){const x=h.getComponent(p,g);a.setComponent(p+d,g,x)}}else r.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}class yd{constructor(t=25){this.cellSize=t,this.cells=new Map,this.colliders=[]}clear(){this.cells.clear(),this.colliders=[]}addBuilding(t){const e=this.colliders.length;this.colliders.push(t);const n=Math.floor(t.minX/this.cellSize),s=Math.floor(t.maxX/this.cellSize),o=Math.floor(t.minZ/this.cellSize),r=Math.floor(t.maxZ/this.cellSize);for(let a=n;a<=s;a++)for(let c=o;c<=r;c++){const l=`${a},${c}`;let h=this.cells.get(l);h||(h=[],this.cells.set(l,h)),h.push(e)}}queryCircle(t,e,n){const s=Math.floor((t-n)/this.cellSize),o=Math.floor((t+n)/this.cellSize),r=Math.floor((e-n)/this.cellSize),a=Math.floor((e+n)/this.cellSize),c=new Set,l=[];for(let h=s;h<=o;h++)for(let d=r;d<=a;d++){const p=this.cells.get(`${h},${d}`);if(p)for(const u of p)c.has(u)||(c.add(u),l.push(this.colliders[u]))}return l}getRoofHeightAt(t,e){let n=-1/0;const s=this.queryCircle(t,e,.5);for(const o of s)o.roofY===void 0||o.skipRoofBox||t<o.minX||t>o.maxX||e<o.minZ||e>o.maxZ||(o.points&&o.points.length>=3?gc(t,e,o.points)&&o.roofY>n&&(n=o.roofY):o.roofY>n&&(n=o.roofY));return n}resolveCircle(t,e,n,s=null){let o=t,r=e,a=!1,c=0,l=0;for(let h=0;h<3;h++){let d=!1;const p=this.queryCircle(o,r,n+1.5);for(const u of p)if(!(s!==null&&u.roofY!==void 0&&s>=u.roofY-.6)&&!(o+n<u.minX||o-n>u.maxX||r+n<u.minZ||r-n>u.maxZ))if(u.points&&u.points.length>=3){const g=Rx(o,r,n,u.points);g&&(o+=g.dx,r+=g.dz,a=!0,d=!0,c=g.nx,l=g.nz)}else{const g=Math.max(u.minX,Math.min(o,u.maxX)),x=Math.max(u.minZ,Math.min(r,u.maxZ)),m=o-g,f=r-x,_=m*m+f*f;if(_<n*n){const M=Math.sqrt(_)||1e-4,v=n-M,T=m/M,b=f/M;o+=T*v,r+=b*v,a=!0,d=!0,c=T,l=b}}if(!d)break}return{x:o,z:r,collided:a,normalX:c,normalZ:l}}}function gc(i,t,e){let n=!1;for(let s=0,o=e.length-1;s<e.length;o=s++){const r=e[s].x,a=e[s].z,c=e[o].x,l=e[o].z;a>t!=l>t&&i<(c-r)*(t-a)/(l-a+1e-9)+r&&(n=!n)}return n}function Rx(i,t,e,n){let s=1/0,o=i,r=t,a=0,c=0,l=1,h=0;for(let m=0;m<n.length;m++){const f=n[m],_=n[(m+1)%n.length],M=_.x-f.x,v=_.z-f.z,T=M*M+v*v;if(T<1e-8)continue;const b=Math.max(0,Math.min(1,((i-f.x)*M+(t-f.z)*v)/T)),R=f.x+b*M,C=f.z+b*v,y=i-R,w=t-C,E=y*y+w*w;E<s&&(s=E,o=R,r=C,a=f.x,c=f.z,l=_.x,h=_.z)}const d=gc(i,t,n);if(!d&&s>=e*e)return null;const p=Math.sqrt(s);let u,g;if(p>1e-5)u=(i-o)/p,g=(t-r)/p,d&&(u=-u,g=-g);else{const m=l-a,f=h-c,_=Math.hypot(m,f)||1;u=-f/_,g=m/_,gc(i+u*.05,t+g*.05,n)&&(u=-u,g=-g)}if(d){const m=e+p;return{dx:u*m,dz:g*m,nx:u,nz:g}}const x=e-p;return{dx:u*x,dz:g*x,nx:u,nz:g}}const ts={namesti:{label:"Náměstí Míru",lon:15.8929,lat:49.09445},zamek:{label:"Zámek Jaroměřice nad Rokytnou",lon:15.89195,lat:49.09338},kostel:{label:"Kostel sv. Markéty",lon:15.891,lat:49.0939},radnice:{label:"Radnice",lon:15.8932,lat:49.094},ebott:{label:"Hora Ebott",lon:15.88279,lat:49.10027},bonov:{label:"Boňov",lon:15.9186,lat:49.1178},ohrazenice:{label:"Ohrazenice",lon:15.8911,lat:49.0557},popovice:{label:"Popovice",lon:15.8603,lat:49.0978},prilozany:{label:"Příložany",lon:15.9295,lat:49.102},ratiborice:{label:"Ratibořice",lon:15.9079,lat:49.1326},vacenovice:{label:"Vacenovice",lon:15.8682,lat:49.1225},blatnice:{label:"Blatnice",lon:15.87025,lat:49.06941},bohusice:{label:"Bohušice",lon:15.85232,lat:49.08532},lesunky:{label:"Lesůňky",lon:15.84157,lat:49.10775},lukov:{label:"Lukov",lon:15.832,lat:49.073},pristpo:{label:"Příštpo",lon:15.938,lat:49.072}};function Px(i,t,e){const n=((t==null?void 0:t.name)||"").toLowerCase();if(i==="way/92440227"||(t==null?void 0:t.historic)==="castle"||n.includes("zámek"))return"zamek";if(i==="way/92440224"||(t==null?void 0:t.building)==="church"||n.includes("markét"))return"kostel";if(i==="way/322209817"||(t==null?void 0:t.building)==="chapel"&&n.includes("vít"))return"kaple_ohrazenice";if(i==="way/358380911"||(t==null?void 0:t.building)==="school"&&n.includes("březin"))return"zs_breziny";if(i==="way/113942423")return"hotel_opera";if(i==="way/358381165")return"od_rokyta";if(i==="way/127708726"||n.includes("radnice"))return"radnice";if(i==="way/358381087"||(t==null?void 0:t.building)==="chapel"&&n.includes("kateřin"))return"kaple_katerina";if(i==="way/380109231"||(t==null?void 0:t.building)==="chapel"&&n.includes("antonín"))return"kaple_popovice";if(i==="way/380110467")return"kaple_prilozany";if(i==="way/358380946")return"kaple_josef";if(i==="way/358382939")return"stara_zbrojnice";if(i==="way/831217442"||(t==null?void 0:t.amenity)==="fire_station"||n.includes("hasiči"))return"nova_zbrojnice";if(i==="way/379154516"||(t==null?void 0:t.amenity)==="bus_station"||n.includes("autobusové nádraží"))return"autobusove_nadrazi";const s=Ge(15.8825,49.0985);return(t==null?void 0:t.railway)==="station"||n.includes("nádraží")||Math.hypot(e.x-s.x,e.z-s.z)<35?"nadrazi":null}function Ix(i,t,e,n=null,s=null){const o=new te,r=i==="zamek"?125.87:n&&["nova_zbrojnice","stara_zbrojnice","autobusove_nadrazi","hotel_opera","od_rokyta","k_raji_405","radnice"].includes(i)?n.centerX:t.centerX,a=i==="zamek"?85.97:n&&["nova_zbrojnice","stara_zbrojnice","autobusove_nadrazi","hotel_opera","od_rokyta","k_raji_405","radnice"].includes(i)?n.centerZ:t.centerZ;if(o.position.set(r,e,a),i==="zamek"?Lx(o,t,r,a,e,s):i==="kostel"?zx(o,t):i==="radnice"||(i==="stara_zbrojnice"?Hx(o,t,n):i==="nova_zbrojnice"?Gx(o,t,n):i==="nadrazi"?Dx(o,t):i==="autobusove_nadrazi"?kx(o,t,n):i==="kaple_ohrazenice"?Ux(o,t):i==="zs_breziny"?Nx(o,t):i==="kaple_katerina"?Ox(o,t):i==="kaple_popovice"?Fx(o,t):i==="kaple_prilozany"?Bx(o,t):i==="kaple_josef"?Yx(o,t):i==="hotel_opera"?Vx(o,t,n):i==="od_rokyta"?Wx(o,t,n):i==="zdravotni_stredisko"?Xx(o,t):i==="k_raji_405"&&Zx(o,t,n)),i!=="zamek"&&n){const c=new G({color:9142642,roughness:.9}),l=5.4,h=new N(n.length*.92,l,n.width*.92),d=new S(h,c);d.position.set(0,-l/2+.15,0),d.rotation.y=-n.angle,o.add(d)}return o.traverse(c=>{c.isMesh&&(c.castShadow=!0,c.receiveShadow=!0)}),o}function Lx(i,t,e=125.87,n=85.97,s=0,o=null){i.rotation.y=-.2888;const a=Math.max(66,Math.min(92,t.width*.94)),c=Math.max(46,Math.min(72,t.depth*.92)),l=(St,xt,$,et,ot)=>{if(!o)return;const rt=Math.cos(-.2888),_t=Math.sin(-.2888),At=$*.5,pt=et*.5,Ut=[[-At,-pt],[At,-pt],[At,pt],[-At,pt]].map(([L,Et])=>{const ft=St+L,It=xt+Et;return{x:e+ft*rt+It*_t,z:n-ft*_t+It*rt}}),Z=Ut.map(L=>L.x),nt=Ut.map(L=>L.z);o.addBuilding({minX:Math.min(...Z),maxX:Math.max(...Z),minZ:Math.min(...nt),maxZ:Math.max(...nt),roofY:s+ot,points:Ut})},h=new G({color:16043883,roughness:.76}),d=new G({color:14264120,roughness:.78}),p=new G({color:16710119,roughness:.68}),u=new G({map:Ui("tile"),color:12730636,roughness:.65}),g=new G({color:1976635,roughness:.3,metalness:.2}),x=new G({color:4531993,roughness:.75}),m={wallMat:h,ochreDarkMat:d,trimMat:p,roofMat:u,winMat:g,shutterMat:x,addZamekCollider:l},f=15.2,_=12.5;or(i,0,0,a,_,f,4.6,!0,m,{longBays:11,endBays:3});const v=16.5,T=_+3.2,b=f+2.4,R=new S(new N(v,b,T),h);R.position.set(0,b/2,0),i.add(R);const C=new S(new N(v+.4,7.4,T+.4),d);C.position.set(0,-1.5,0),i.add(C);for(const St of[1.6,5.2,10,14.5,b]){const xt=new S(new N(v+.5,.5,T+.5),p);xt.position.set(0,St,0),i.add(xt)}for(const St of[-1,1]){const xt=St*(T/2+.06);for(let $=0;$<4;$++){const et=-v/2+.8+$*((v-1.6)/3),ot=new S(new N(.95,b,.35),d);ot.position.set(et,b/2,xt),i.add(ot)}for(let $=-1;$<=1;$++){const et=$*4.6;if($===0){const rt=new S(new N(2.4,3.8,.35),g);rt.position.set(et,1.9,xt),i.add(rt)}else Ls(i,et,3,xt,0,m,!1);Ls(i,et,7.6,xt,0,m,!0),Ls(i,et,12.2,xt,0,m,!1);const ot=new S(new N(1.7,2.2,.3),g);ot.position.set(et,16,xt),i.add(ot)}}const y=Nn(v+.6,T+.6,4,!1,u);y.position.set(0,b,0),i.add(y);for(const St of[-1,1]){const xt=Pi(v-.4,3.7,p);xt.position.set(0,b,St*(T/2+.14)),St<0&&(xt.rotation.y=Math.PI),i.add(xt)}const w=c*.44,E=a*.36,I=_/2+w/2-1;for(const St of[-1,1]){const xt=St*E;or(i,xt,I,_,w,f-.6,3.8,!1,m,{longBays:7,endBays:3,addFrontPortal:!0,addAtticPanels:!0});const $=Pi(_-.4,3.5,p);$.position.set(xt,f+2.4,I+w/2+.12),i.add($)}const D=c*.38,U=-(_/2+D/2-1);for(const St of[-1,1]){const xt=St*E;or(i,xt,U,_,D,f-1.2,3.8,!1,m,{longBays:6,endBays:3,addAtticPanels:!0});const $=Pi(_-.4,3.5,p);$.position.set(xt,f+1.8,U-D/2-.12),$.rotation.y=Math.PI,i.add($)}const B=U-D/2+1.5,k=8;for(const St of[-1,1]){const xt=new S(new N(1.4,4.2+k,1.4),p);xt.position.set(St*4.5,(4.2-k)*.5,B),i.add(xt),l(St*4.5,B,1.4,1.4,4.2)}const q=E-_/2-5,Y=(E-_/2+4.5)/2,at=new S(new N(q,1.6+k,.7),p);at.position.set(-Y,(1.6-k)*.5,B),i.add(at),l(-Y,B,q,.7,1.6);const it=at.clone();it.position.x=Y,i.add(it),l(Y,B,q,.7,1.6);const Mt=16;or(i,-a/2-Mt/2+2,-2,Mt,10.5,12.2,3.4,!0,m,{longBays:3,endBays:2})}function Ls(i,t,e,n,s,o,r=!1){const a=new te;a.position.set(t,e,n),a.rotation.y=s;const c=new S(new N(1.9,2.7,.18),o.trimMat);a.add(c);const l=new S(new N(1.35,2.25,.24),r?o.shutterMat:o.winMat);if(a.add(l),r){const h=new S(new N(2.2,.3,.34),o.trimMat);h.position.y=1.5,a.add(h)}i.add(a)}function or(i,t,e,n,s,o,r,a,c,l={}){var b;const{wallMat:h,ochreDarkMat:d,trimMat:p,roofMat:u}=c,g=l.addAtticPanels?o+3:o,x=new S(new N(n,g,s),h);x.position.set(t,g/2,e),i.add(x),(b=c.addZamekCollider)==null||b.call(c,t,e,n,s,g);const m=new S(new N(n+.4,7.4,s+.4),d);m.position.set(t,-1.5,e),i.add(m);for(const R of[2.3,6.4,10.6,o-.15,g-.15]){if(R>g)continue;const C=new S(new N(n+.5,.38,s+.5),p);C.position.set(t,R,e),i.add(C)}const f=Nn(n+.8,s+.8,r,a,u);f.position.set(t,g,e),i.add(f);const _=new S(new N(1.2,r+1.4,1.2),p);_.position.set(t+(a?n*.22:0),g+(r+1.4)/2,e+(a?0:s*.2)),i.add(_);const M=[4.3,8.5,12.6].filter(R=>R+1.5<=o),v=l.longBays||7;if(a){const R=(n-3.6)/v;for(let C=0;C<v;C++){const y=t-(v-1)*R/2+C*R;for(const w of[-1,1]){const E=e+w*(s/2+.05);M.forEach((I,D)=>Ls(i,y,I,E,0,c,D===1))}}}else{const R=(s-3.6)/v;for(let C=0;C<v;C++){const y=e-(v-1)*R/2+C*R;for(const w of[-1,1]){const E=t+w*(n/2+.05);M.forEach((I,D)=>Ls(i,E,I,y,Math.PI/2,c,D===1))}}}const T=l.endBays||3;if(!a){const R=(n-2.6)/T;for(const C of[-1,1]){const y=e+C*(s/2+.05);for(let w=0;w<=T;w++){const E=t-n/2+.65+w*((n-1.3)/T),I=new S(new N(.75,g-2.3,.26),d);I.position.set(E,2.3+(g-2.3)/2,y),i.add(I)}for(let w=0;w<T;w++){const E=t-(T-1)*R/2+w*R;if(M.forEach((I,D)=>Ls(i,E,I,y,0,c,D===1)),l.addAtticPanels){const I=new S(new N(2.2,2.1,.2),p);I.position.set(E,o+1.45,y),i.add(I)}}if(l.addFrontPortal&&C>0){const w=new S(new N(2.1,2.1,.28),c.winMat);w.position.set(t,1.05,y),i.add(w)}}}}function Nn(i,t,e,n,s){const o=i/2,r=t/2,a=new zn;if(n){a.moveTo(-r,0),a.lineTo(r,0),a.lineTo(0,e),a.closePath();const l=new Si(a,{depth:i,bevelEnabled:!1});return l.rotateY(Math.PI/2),l.translate(-o,0,0),new S(l,s)}a.moveTo(-o,0),a.lineTo(o,0),a.lineTo(0,e),a.closePath();const c=new Si(a,{depth:t,bevelEnabled:!1});return c.translate(0,0,-r),new S(c,s)}function Pi(i,t,e){const n=i/2,s=new zn;s.moveTo(-n,0),s.lineTo(n,0),s.lineTo(0,t),s.closePath();const o=new is(s);return new S(o,e)}function zx(i,t){const e=Math.max(22,Math.min(34,t.width*.88)),n=Math.max(30,Math.min(46,t.depth*.88)),s=e*.48,o=Math.max(s*.94,n*.46),r=new G({color:16446432,roughness:.78}),a=new G({color:14854203,roughness:.74}),c=new G({color:3883596,roughness:.48,metalness:.25}),l=new G({color:5397352,roughness:.45,metalness:.3}),h=new G({color:1976635,roughness:.35,metalness:.2}),d=new G({color:16436245,roughness:.25,metalness:.8});new G({color:16317180,roughness:.3});const p=.24,u=-Math.PI/2+p,g=Math.PI*2-p*2,x=new S(new Ht(s+.5,s+.7,7.4,24,1,!0,u,g),a);x.scale.set(1,1,o/s),x.position.set(0,-1.3,-n*.04),i.add(x);const m=new S(new Ht(s+.52,s+.52,.35,24,1,!1,u,g),a);m.scale.set(1,1,o/s),m.position.set(0,2.25,-n*.04),i.add(m);const f=14.5,_=new S(new Ht(s,s,f,24,1,!0,u,g),r);_.scale.set(1,1,o/s),_.position.set(0,2.4+f/2,-n*.04),i.add(_);const M=document.createElement("canvas");M.width=512,M.height=256;const v=M.getContext("2d");v.fillStyle="#e7d8c5",v.fillRect(0,0,512,256);const T=v.createLinearGradient(0,0,0,72);T.addColorStop(0,"#c29b70"),T.addColorStop(.5,"#9f7b65"),T.addColorStop(1,"#d8c3a5"),v.fillStyle=T,v.fillRect(0,0,512,72);for(let F=0;F<4;F++){const O=F*128;v.fillStyle="#b98374",v.fillRect(O+6,72,24,184),v.fillStyle="#d4af37",v.fillRect(O+4,72,28,12),v.fillStyle="#5c4033",v.fillRect(O+48,110,54,95)}const b=new Ye(M);b.wrapS=Ke,b.colorSpace=ve,b.repeat.set(3,1);const R=new G({map:b,roughness:.72,side:Qe}),C=new S(new Ht(s-.55,s-.55,f+2.4,24,1,!0,u,g),R);C.scale.set(1,1,o/s),C.position.set(0,(f+2.4)/2,-n*.04),i.add(C);const y=12;for(let F=0;F<y;F++){const O=F/y*Math.PI*2;if(F!==6){const Xt=Math.cos(O)*s,zt=-n*.04+Math.sin(O)*o,Lt=new S(new N(1.15,f,.7),a);Lt.position.set(Xt,2.4+f/2,zt),Lt.rotation.y=-O+Math.PI/2,i.add(Lt)}const V=O+Math.PI/y,tt=Math.cos(V)*(s-.05),lt=-n*.04+Math.sin(V)*(o-.05),dt=new S(new N(1.7,4.4,.4),h);dt.position.set(tt,10.5,lt),dt.rotation.y=-V+Math.PI/2,i.add(dt)}const w=new S(new Ht(s+.8,s+.4,1.2,24),a);w.scale.set(1,1,o/s),w.position.set(0,17.3,-n*.04),i.add(w);const E=s*.82,I=o*.82,D=new G({color:16446432,roughness:.75,side:ye}),U=new S(new Ht(E,E,5.2,24,1,!0),D);U.scale.set(1,1,I/E),U.position.set(0,20.5,-n*.04),i.add(U);for(let F=0;F<10;F++){const O=F/10*Math.PI*2,V=Math.cos(O)*E,tt=-n*.04+Math.sin(O)*I,lt=new S(new N(1.5,3,.4),h);lt.position.set(V,20.5,tt),lt.rotation.y=-O+Math.PI/2,i.add(lt)}const B=new S(new Ht(E+.6,E+.2,.9,24),a);B.scale.set(1,1,I/E),B.position.set(0,23.3,-n*.04),i.add(B);const k=new te;k.position.set(0,23.6,-n*.04),k.scale.set(1,1.05,I/E);const q=new S(new Oe(E*.98,24,14,0,Math.PI*2,0,Math.PI*.5),c);k.add(q);const Y=document.createElement("canvas");Y.width=512,Y.height=512;const at=Y.getContext("2d"),it=at.createRadialGradient(256,256,24,256,256,256);it.addColorStop(0,"#fef3c7"),it.addColorStop(.35,"#e6b87d"),it.addColorStop(.7,"#9c6b4e"),it.addColorStop(1,"#6b4c3b"),at.fillStyle=it,at.fillRect(0,0,512,512),at.strokeStyle="rgba(250, 204, 21, 0.45)",at.lineWidth=6;for(let F=80;F<=230;F+=50)at.beginPath(),at.arc(256,256,F,0,Math.PI*2),at.stroke();const Mt=new Ye(Y);Mt.colorSpace=ve;const St=new G({map:Mt,roughness:.7,side:Qe}),xt=new S(new Oe(E*.94,24,14,0,Math.PI*2,0,Math.PI*.5),St);k.add(xt);for(let F=0;F<12;F++){const O=F/12*Math.PI*2,V=new S(new kn(E*.985,.22,6,16,Math.PI*.5),l);V.rotation.y=O,k.add(V)}i.add(k);const $=23.6+E*1.05,et=new S(new Ht(2.7,2.9,1,12),a);et.position.set(0,$-.3,-n*.04),i.add(et);const ot=new S(new Ht(2.3,2.4,4.4,12),r);ot.position.set(0,$+2.2,-n*.04),i.add(ot);for(let F=0;F<6;F++){const O=F/6*Math.PI*2,V=new S(new N(.9,2.4,.3),h);V.position.set(Math.cos(O)*2.25,$+2.2,-n*.04+Math.sin(O)*2.25),V.rotation.y=-O+Math.PI/2,i.add(V)}const rt=new S(new Ht(2.65,2.4,.55,12),a);rt.position.set(0,$+4.4,-n*.04),i.add(rt);const _t=Cr(2.8,4.2,c);_t.position.set(0,$+4.3,-n*.04),i.add(_t);const At=Un(2.2,d);At.position.set(0,$+8.5,-n*.04),i.add(At);const pt=7.8,Ut=32.5,Z=-s*.96,nt=o*.92,L=-n*.04,Et=()=>{const F=document.createElement("canvas");F.width=256,F.height=256;const O=F.getContext("2d");O.fillStyle="#e2a83b",O.fillRect(0,0,256,256),O.fillStyle="rgba(120, 72, 10, 0.28)";for(let tt=16;tt<256;tt+=32)O.fillRect(0,tt,256,3);O.fillStyle="rgba(255, 240, 195, 0.22)";for(let tt=19;tt<256;tt+=32)O.fillRect(0,tt,256,2);const V=new Ye(F);return V.wrapS=Ke,V.wrapT=Ke,V.repeat.set(1,2),V.colorSpace=ve,V},ft=()=>{const F=document.createElement("canvas");F.width=128,F.height=192;const O=F.getContext("2d");O.fillStyle="#2b2420",O.fillRect(0,0,128,192);const V=O.createLinearGradient(0,0,128,192);V.addColorStop(0,"#3e4756"),V.addColorStop(.5,"#272c35"),V.addColorStop(1,"#1e2229"),O.fillStyle=V,O.fillRect(8,8,112,176),O.fillStyle="#5c432d";for(let lt=36;lt<112;lt+=28)O.fillRect(lt,8,4,176);for(let lt=38;lt<176;lt+=34)O.fillRect(8,lt,112,4);const tt=new Ye(F);return tt.colorSpace=ve,tt},It=()=>{const F=document.createElement("canvas");F.width=128,F.height=256;const O=F.getContext("2d");O.fillStyle="#52341e",O.fillRect(0,0,128,256),O.fillStyle="#3b2313";for(let tt=16;tt<128;tt+=16)O.fillRect(tt,0,2,256);O.fillRect(62,0,4,256),O.strokeStyle="rgba(30, 16, 8, 0.45)",O.lineWidth=4,O.beginPath(),O.moveTo(8,240),O.lineTo(60,140),O.moveTo(120,240),O.lineTo(68,140),O.stroke();const V=new Ye(F);return V.colorSpace=ve,V},yt=()=>{const F=document.createElement("canvas");F.width=512,F.height=512;const O=F.getContext("2d"),V=256,tt=256,lt=O.createRadialGradient(V,tt,30,V,tt,248);lt.addColorStop(0,"#eef4f8"),lt.addColorStop(.75,"#d5e1eb"),lt.addColorStop(1,"#bccbd8"),O.fillStyle=lt,O.beginPath(),O.arc(V,tt,248,0,Math.PI*2),O.fill(),O.strokeStyle="#1e293b",O.lineWidth=6,O.beginPath(),O.arc(V,tt,238,0,Math.PI*2),O.stroke(),O.lineWidth=3,O.beginPath(),O.arc(V,tt,214,0,Math.PI*2),O.stroke(),O.strokeStyle="#b48224",O.lineWidth=3,O.beginPath(),O.arc(V,tt,138,0,Math.PI*2),O.stroke();for(let zt=0;zt<60;zt++){const Lt=zt/60*Math.PI*2,A=zt%5===0;O.save(),O.translate(V,tt),O.rotate(Lt),O.fillStyle="#0f172a",A?O.fillRect(-4,-236,8,22):O.fillRect(-1.5,-234,3,14),O.restore()}const dt=["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"];O.fillStyle="#0f172a",O.font="bold 36px Georgia, serif",O.textAlign="center",O.textBaseline="middle";for(let zt=0;zt<12;zt++){const Lt=zt/12*Math.PI*2;O.save(),O.translate(V,tt),O.rotate(Lt),O.fillText(dt[zt],0,-172),O.restore()}const Xt=new Ye(F);return Xt.colorSpace=ve,Xt},Gt=new G({map:Et(),roughness:.78}),Pt=new G({map:ft(),roughness:.42,metalness:.15}),z=new G({map:It(),roughness:.78}),P=new G({map:yt(),roughness:.35}),j=(F,O,V,tt,lt,dt,Xt=!1,zt=!0)=>{const Lt=tt/2,A=Math.max(.4,lt-Lt),H=.22;for(const X of[-1,1]){const gt=new S(new N(.16,A,H),a);gt.position.set(F-.06,O+A/2,V+X*(tt/2+H/2-.02)),i.add(gt)}const K=new S(new N(.12,A,tt),dt);K.position.set(F-.04,O+A/2,V),i.add(K);const J=new S(new Ht(Lt,Lt,.12,14,1,!1,0,Math.PI),dt);if(J.rotation.z=Math.PI/2,J.position.set(F-.04,O+A,V),i.add(J),zt){const X=new S(new kn(Lt+.16,.14,6,14,Math.PI),a);X.rotation.y=Math.PI/2,X.position.set(F-.08,O+A,V),i.add(X);const gt=new S(new N(.2,.42,.3),a);gt.position.set(F-.1,O+A+Lt+.16,V),i.add(gt)}if(Xt){const X=new S(new N(.26,.24,tt+.65),a);X.position.set(F-.1,O-.12,V),i.add(X)}};for(const F of[-1,1]){const O=Z,V=L+F*nt,tt=O-pt/2,lt=11.2,dt=new S(new N(pt+.12,lt+5,pt+.12),Gt);dt.position.set(O,(lt-5)/2,V),i.add(dt);const Xt=new S(new N(pt+.45,5.9,pt+.45),a);Xt.position.set(O,-2.05,V),i.add(Xt);const zt=new S(new N(.14,2.5,1.55),z);zt.position.set(tt-.08,1.25,V),i.add(zt);const Lt=new S(new N(.12,2.7,1.85),a);Lt.position.set(tt-.05,1.35,V),i.add(Lt);const A=new S(new N(.14,.85,.9),Pt);A.position.set(tt-.08,3.65,V),i.add(A);const H=new S(new N(.12,1.1,1.15),a);H.position.set(tt-.05,3.65,V),i.add(H);const K=Ut-lt,J=new S(new N(pt,K,pt),r);J.position.set(O,lt+K/2,V),i.add(J);for(const _e of[-1,1])for(const we of[-1,1]){const xe=new S(new N(1.05,K,1.05),a);xe.position.set(O+_e*(pt/2-.36),lt+K/2,V+we*(pt/2-.36)),i.add(xe)}for(const _e of[lt,18.8,21.2,Ut]){const we=new S(new N(pt+.6,.75,pt+.6),a);we.position.set(O,_e,V),i.add(we)}j(tt,12.9,V,1.9,3.4,Pt,!0,!0);const X=25,gt=29.55,Rt=new G({color:988970,roughness:.35,metalness:.3});for(let _e=0;_e<4;_e++){const we=_e*Math.PI/2,xe=new te;xe.position.set(O,0,V),xe.rotation.y=we;const ce=pt/2+.05,Fe=new S(new N(2.3,3.8,.3),Pt);Fe.position.set(0,X,ce),xe.add(Fe);const Xe=new S(new Ht(1.15,1.15,.3,16,1,!1,0,Math.PI),Pt);Xe.rotation.x=Math.PI/2,Xe.position.set(0,X+1.9,ce),xe.add(Xe);const Le=new S(new kn(1.25,.15,8,16,Math.PI),a);Le.position.set(0,X+1.9,ce+.04),xe.add(Le);const Ae=new te;Ae.position.set(0,gt,ce+.06);const Gn=new S(new kn(1.26,.13,10,32),a);Ae.add(Gn);const Zs=new S(new kn(1.14,.045,8,32),d);Zs.position.z=.03,Ae.add(Zs);const Vc=new S(new Tr(1.14,32),P);Vc.position.z=.02,Ae.add(Vc);const Co=new te;Co.position.z=.05,Co.rotation.z=.85;const Wc=new S(new N(.085,.62,.03),Rt);Wc.position.y=.25,Co.add(Wc),Ae.add(Co);const Ro=new te;Ro.position.z=.065,Ro.rotation.z=-.95;const Xc=new S(new N(.06,.88,.03),Rt);Xc.position.y=.36,Ro.add(Xc),Ae.add(Ro);const Ir=new S(new Ht(.08,.08,.06,12),d);Ir.rotation.x=Math.PI/2,Ir.position.z=.06,Ae.add(Ir);for(const Yc of[-1,1]){const Zc=new S(new N(1.35,.55,.28),a);Zc.position.set(Yc*2.55,gt-.05,ce+.04),xe.add(Zc);const qc=new S(new N(1.6,.24,.36),a);qc.position.set(Yc*2.55,gt+.3,ce+.06),xe.add(qc)}xe.add(Ae),i.add(xe)}const bt=new S(new N(pt+.95,.65,pt+.95),a);bt.position.set(O,Ut+.22,V),i.add(bt);const Tt=new S(new N(pt+1.1,.2,pt+1.1),c);Tt.position.set(O,Ut+.62,V),i.add(Tt);const Ft=pt*.66,Yt=2.2,Ot=Ut+.72+Yt/2,Jt=new S(new N(Ft,Yt,Ft),r);Jt.position.set(O,Ot,V),i.add(Jt);for(let _e=0;_e<4;_e++){const we=_e*Math.PI/2,xe=new te;xe.position.set(O,Ot,V),xe.rotation.y=we;const ce=Ft/2+.04,Fe=new S(new Ht(.72,.72,.14,14,1,!1,0,Math.PI),Pt);Fe.rotation.x=Math.PI/2,Fe.position.set(0,-.35,ce),xe.add(Fe);const Xe=new S(new kn(.78,.11,6,14,Math.PI),a);Xe.position.set(0,-.35,ce+.03),xe.add(Xe);for(const Le of[-1,1]){const Ae=new S(new N(.55,1.7,.28),a);Ae.position.set(Le*(Ft/2+.12),-.15,ce-.12),Ae.rotation.z=Le*.22,xe.add(Ae)}i.add(xe)}const se=new S(new N(Ft+.65,.42,Ft+.65),a);se.position.set(O,Ut+.72+Yt+.18,V),i.add(se);const ie=Ut+.72+Yt+.39,ue=new S(new N(Ft+.78,.14,Ft+.78),c);ue.position.set(O,ie,V),i.add(ue);const ne=(Ft+.68)*.71,qt=[new mt(ne,0),new mt(ne*.94,.16),new mt(ne*.84,.52),new mt(ne*.68,1.02),new mt(ne*.44,1.48),new mt(ne*.2,1.88),new mt(.05,2.35)],ke=new S(new Ci(qt,4),c);ke.rotation.y=Math.PI/4,ke.position.set(O,ie+.04,V),i.add(ke);const pe=new S(new Oe(.24,10,10),d);pe.position.set(O,ie+2.45,V),i.add(pe);const Pe=Un(1.65,d);Pe.position.set(O,ie+2.65,V),i.add(Pe)}const st=nt*2-pt,ht=3.2,ct=4.6,Nt=17,wt=Z+.2-5.6/2;if(st>ht+1){const F=(st-ht)/2;for(const zt of[-1,1]){const Lt=L+zt*(ht/2+F/2),A=new S(new N(5.6,Nt,F),r);A.position.set(Z+.2,Nt/2,Lt),i.add(A);const H=new S(new N(5.85,6,F+.1),a);H.position.set(Z+.2,-2,Lt),i.add(H)}const O=new S(new N(5.6,Nt-ct,ht),r);O.position.set(Z+.2,ct+(Nt-ct)/2,L),i.add(O);const V=new S(new N(5.9,.45,st+.2),a);V.position.set(Z+.2,Nt-1,L),i.add(V);const tt=new S(new N(6.15,.85,st+.5),a);tt.position.set(Z+.2,Nt+.25,L),i.add(tt);const lt=st/5;for(let zt=0;zt<=5;zt++){const Lt=L-st/2+zt*lt,A=zt===0||zt===5?.55:.72,H=zt===0?.28:zt===5?-.28:0,K=new S(new N(.32,Nt-.8,A),a);K.position.set(wt-.14,(Nt-.8)/2,Lt+H),i.add(K);const J=new S(new N(.42,.55,A+.22),a);J.position.set(wt-.16,Nt-1.45,Lt+H),i.add(J)}const dt=new S(new N(.5,.6,ht+.8),a);dt.position.set(wt-.15,ct+.2,L),i.add(dt);for(const zt of[-1,1]){const Lt=new S(new N(.5,ct,.42),a);Lt.position.set(wt-.15,ct/2,L+zt*(ht/2+.18)),i.add(Lt)}const Xt=new S(new kn(ht/2+.25,.18,6,16,Math.PI),a);Xt.rotation.y=Math.PI/2,Xt.position.set(wt-.18,ct+.35,L),i.add(Xt);for(let zt=0;zt<5;zt++){const Lt=L-st/2+(zt+.5)*lt;if(zt===0||zt===4?j(wt,0,Lt,2.35,5.2,z,!1,!0):(zt===1||zt===3)&&j(wt,2.1,Lt,1.9,3.6,Pt,!0,!0),j(wt,10.6,Lt,1.85,3.5,Pt,!0,!0),zt>=1&&zt<=3){const A=new S(new N(.1,2.35,2.3),a);A.position.set(wt-.04,8.75,Lt),i.add(A);const H=new S(new N(.12,1.95,1.9),r);H.position.set(wt-.06,8.75,Lt),i.add(H)}}}const Bt=s*.75,oe=14.5,Ct=o*.72,Vt=s*.95,Qt=new G({color:12157812,roughness:.45}),re=new G({color:8917815,roughness:.9}),Kt=new G({color:3875604,roughness:.75}),ge=new G({color:16317180,roughness:.55}),le=new G({color:2696484,roughness:.6}),de=new S(new N(.6,oe,Ct),new G({color:16446432,roughness:.78}));de.position.set(Vt+Bt/2,oe/2,L),i.add(de);for(const F of[-1,1]){const O=new S(new N(Bt,oe,.6),r);O.position.set(Vt,oe/2,L+F*(Ct/2)),i.add(O)}const Q=new S(new pi(o*.58,4.8,4),c);Q.rotation.y=Math.PI/4,Q.position.set(Vt,16.9,L),i.add(Q);const Wt=document.createElement("canvas");Wt.width=256,Wt.height=256;const ut=Wt.getContext("2d");for(let F=0;F<4;F++)for(let O=0;O<4;O++)ut.fillStyle=(O+F)%2===0?"#f5ebe0":"#8c4a32",ut.fillRect(O*64,F*64,64,64);const vt=new Ye(Wt);vt.wrapS=Ke,vt.wrapT=Ke,vt.colorSpace=ve,vt.repeat.set(14,14);const Zt=new G({map:vt,roughness:.45}),kt=new S(new Ht(s-.65,s-.65,.2,24),Zt);kt.scale.set(1,1,o/s),kt.position.set(0,.1,L),kt.receiveShadow=!0,i.add(kt);const ee=new S(new N(6.4,.2,ht+1.2),Zt);ee.position.set(Z+.3,.1,L),i.add(ee);const Se=new S(new N(Bt,.2,Ct),Zt);Se.position.set(Vt,.1,L),i.add(Se);const We=new S(new N(s*2.1,.04,2.2),re);We.position.set(s*.18,.22,L),i.add(We);for(let F=0;F<10;F++){const O=F/10*Math.PI*2;if(Math.abs(Math.sin(O))<.25)continue;const V=Math.cos(O)*(s-1),tt=L+Math.sin(O)*(o-1),lt=new S(new N(1.1,f,.9),Qt);lt.position.set(V,f/2,tt),lt.rotation.y=-O+Math.PI/2,i.add(lt);const dt=new S(new N(1.35,.85,1.1),d);dt.position.set(V,f-.5,tt),dt.rotation.y=-O+Math.PI/2,i.add(dt)}for(const F of[-1,1])for(let O=0;O<7;O++){const V=-s*.52+O*2.2,tt=L+F*3.4,lt=new S(new N(.65,.55,3.8),Kt);lt.position.set(V,.45,tt),i.add(lt);const dt=new S(new N(.14,1.05,3.8),Kt);dt.position.set(V-.28,.72,tt),i.add(dt)}const Me=new S(new Ht(1,.65,2.1,8),d);Me.position.set(s*.35,3.8,L-o*.42),i.add(Me);const sn=new S(new N(6.2,.45,Ct*.72),re);sn.position.set(Vt+Bt*.15,.32,L),i.add(sn);const cn=new S(new N(1.4,1.25,3.6),ge);cn.position.set(Vt+Bt*.25,1.15,L),i.add(cn);const Ni=new S(new N(.9,1.8,1.1),d);Ni.position.set(Vt+Bt*.32,2.3,L),i.add(Ni);const Oi=new S(new N(.5,9.2,4.8),d);Oi.position.set(Vt+Bt*.43,6.2,L),i.add(Oi);const An=new S(new N(.55,8.2,4),le);An.position.set(Vt+Bt*.42,6.2,L),i.add(An);for(const F of[-1,1]){const O=new S(new Ht(.35,.45,2.6,8),ge);O.position.set(Vt+Bt*.36,3.2,L+F*3),i.add(O)}const Qn=new _r(16770229,2.2,42,1.2);Qn.position.set(0,12,L),i.add(Qn);const Fi=new _r(16772565,2.4,28,1.2);Fi.position.set(Vt,7.5,L),i.add(Fi)}function Cr(i,t,e){const n=[new mt(i,0),new mt(i*.95,t*.22),new mt(i*.52,t*.5),new mt(i*.62,t*.68),new mt(i*.18,t*.92),new mt(.02,t)],s=new Ci(n,12);return new S(s,e)}function Un(i,t){const e=new te,n=new S(new N(.16,i,.16),t);n.position.y=i/2,e.add(n);const s=new S(new N(i*.55,.16,.16),t);return s.position.y=i*.72,e.add(s),e}function Dx(i,t){const e=Math.max(22,Math.min(38,t.width)),n=Math.max(11,Math.min(16,t.depth)),s=new G({color:16707722,roughness:.8}),o=new G({color:8138002,roughness:.72}),r=new G({color:4674921,roughness:.5,metalness:.4}),a=new S(new N(e,8.5,n),s);a.position.set(0,4.25,0),i.add(a);const c=new S(new N(e+1.5,2.8,n+1.5),o);c.position.set(0,9.9,0),i.add(c);const l=new S(new N(e*.36,11,n+1),s);l.position.set(0,5.5,0),i.add(l);const h=new S(new N(e+8,.35,5),r);h.position.set(0,3.6,n/2+2.5),i.add(h)}function Ux(i,t){i.rotation.y=Math.PI/2;const e=Math.max(5.2,Math.min(7.2,t.width)),n=Math.max(6.8,Math.min(9.5,t.depth)),s=3.8,o=2.6,r=new G({color:15982491,roughness:.78}),a=new G({color:16317180,roughness:.7}),c=new G({color:8138002,roughness:.85}),l=new G({color:3883596,roughness:.55,metalness:.2}),h=new G({color:3875604,roughness:.75}),d=new G({color:1976635,roughness:.3,metalness:.25}),p=new G({color:6583435,roughness:.85}),u=new S(new N(e+.16,.45,n+.16),c);u.position.set(0,.225,0),i.add(u);const g=new S(new N(e,s,n),r);g.position.set(0,s/2,0),i.add(g);for(const k of[-1,1])for(const q of[-1,1]){const Y=new S(new N(.45,s,.45),a);Y.position.set(k*(e/2-.18),s/2,q*(n/2-.18)),i.add(Y)}const x=new S(new N(e+.3,.28,n+.3),a);x.position.set(0,s,0),i.add(x);const m=Nn(e+.45,n+.4,o,!1,l);m.position.set(0,s+.1,0),i.add(m);for(const k of[-1,1]){const q=Pi(e-.15,o-.15,r);q.position.set(0,s+.1,k*(n/2+.04)),k<0&&(q.rotation.y=Math.PI),i.add(q)}const f=n/2+.05,_=new S(new N(2.2,2.9,.16),a);_.position.set(0,1.45,f),i.add(_);const M=new S(new N(1.65,2.5,.22),h);M.position.set(0,1.25,f+.02),i.add(M);const v=new S(new Ht(.55,.55,.14,16),a);v.rotation.x=Math.PI/2,v.position.set(0,s+1.05,f+.02),i.add(v);const T=new S(new Ht(.42,.42,.18,16),d);T.rotation.x=Math.PI/2,T.position.set(0,s+1.05,f+.03),i.add(T);for(const k of[-1,1]){const q=new S(new N(.16,.9,.75),a);q.position.set(k*(e/2+.03),2.1,0),i.add(q);const Y=new S(new N(.2,.7,.55),d);Y.position.set(k*(e/2+.04),2.1,0),i.add(Y)}const b=n*.18,R=s+o-.3,C=new S(new N(1.35,.7,1.35),h);C.position.set(0,R,b),i.add(C);for(const k of[-.5,.5])for(const q of[-.5,.5]){const Y=new S(new N(.18,1.5,.18),h);Y.position.set(k,R+1.1,b+q),i.add(Y)}const y=new S(new pi(.28,.42,10),p);y.position.set(0,R+1.2,b),i.add(y);const w=Cr(.88,1.8,l);w.position.set(0,R+1.85,b),i.add(w);const E=Un(.85,h);E.position.set(0,R+3.65,b),i.add(E);const I=e*.32,D=n/2+.95,U=new S(new N(.75,1.4,.75),p);U.position.set(I,.7,D),i.add(U);const B=Un(1.35,h);B.position.set(I,1.4,D),i.add(B)}function Ys(i,t,e){const n=Math.sin(i),s=Math.cos(i);return n*t+s*e<0?i+Math.PI:i}function Nx(i,t){const e=Ge(15.8894901,49.0947286),n=Ge(15.8901323,49.0946135),s=n.x-e.x,o=n.z-e.z,r=Math.hypot(s,o),a=14.5,c=14.4,l=3.8,h=(e.x+n.x)/2,d=(e.z+n.z)/2,p=-o/r,u=s/r,g=h+p*(a/2-.4),x=d+u*(a/2-.4),m=new te;m.position.set(g-t.centerX,0,x-t.centerZ),m.rotation.y=Math.atan2(-o,s);const f=new G({color:15985616,roughness:.78}),_=new G({color:16710888,roughness:.7}),M=new G({map:Ui("tile"),color:12131356,roughness:.58}),v=new G({color:3359061,roughness:.45,metalness:.4}),T=new G({color:1976635,roughness:.3,metalness:.25}),b=new G({color:10105874,roughness:.7}),R=new S(new N(r,c,a),f);R.position.set(0,c/2,0),m.add(R);for(const et of[.8,4.1,4.7,9.5,c]){const ot=new S(new N(r+.5,.32,a+.5),_);ot.position.set(0,et,0),m.add(ot)}const C=Nn(r-8,a+.6,l,!0,M);C.position.set(0,c,0),m.add(C);const y=11.5,w=22.5;for(const et of[-1,1]){const ot=et*(r/2-y/2),rt=a/2+w/2-1,_t=new S(new N(y,c-.4,w),f);_t.position.set(ot,(c-.4)/2,rt),m.add(_t);const At=Nn(y+.6,w+.6,l-.4,!1,M);At.position.set(ot,c-.4,rt),m.add(At);for(let pt=-1;pt<=1;pt++)for(const Ut of[2.4,7.1,11.8])for(const Z of[-1,1]){const nt=new S(new N(.2,2.2,1.1),T);nt.position.set(ot+Z*(y/2+.05),Ut,rt+pt*4.2),m.add(nt)}}const E=10.5,I=a+1.8,D=c+.8;for(const et of[-1,1]){const ot=et*(r/2-E/2),rt=new S(new N(E,D,I),f);rt.position.set(ot,D/2,0),m.add(rt);const _t=new S(new N(E+.5,.5,I+.5),_);_t.position.set(ot,D,0),m.add(_t);const At=new S(new Oe(E*.48,16,12,0,Math.PI*2,0,Math.PI*.5),M);At.scale.set(1,.95,I/E),At.position.set(ot,D+.1,0),m.add(At);for(const Ut of[-1,1]){const Z=new S(new N(E*.58,2.4,.5),_);Z.position.set(ot,D+1.2,Ut*(I/2-.1)),m.add(Z);const nt=Pi(E*.62,1.5,_);nt.position.set(ot,D+2.4,Ut*(I/2+.16)),Ut<0&&(nt.rotation.y=Math.PI),m.add(nt);const L=new S(new Ht(.55,.55,.6,14),T);L.rotation.x=Math.PI/2,L.position.set(ot,D+1.35,Ut*(I/2-.05)),m.add(L)}const pt=new S(new N(2.6,2.2,2.6),v);pt.position.set(ot,D+E*.48+.8,0),m.add(pt)}const U=8.4,B=a+1.4,k=new S(new N(U,c+.4,B),f);k.position.set(0,(c+.4)/2,0),m.add(k);for(const et of[-1,1]){const ot=et*(B/2+.05),rt=et===-1;for(const Ut of[-1.6,1.6]){if(rt){const Z=new S(new N(1.7,3.3,.28),b);Z.position.set(Ut,1.65,ot),m.add(Z)}else{const Z=new S(new N(1.4,2.3,.24),T);Z.position.set(Ut,2.4,ot),m.add(Z)}for(const Z of[7.1,11.8]){const nt=new S(new N(1.4,2.5,.24),T);nt.position.set(Ut,Z,ot),m.add(nt)}}const _t=new S(new N(4.8,2.4,.5),_);_t.position.set(0,c+1.4,et*(B/2-.1)),m.add(_t);const At=new S(new Ht(1.8,1.8,.5,16,1,!1,0,Math.PI),M);At.rotation.z=Math.PI/2,At.rotation.y=Math.PI/2,At.position.set(0,c+2.6,et*(B/2-.1)),m.add(At);const pt=new S(new Ht(.65,.65,.6,14),T);pt.rotation.x=Math.PI/2,pt.position.set(0,c+1.6,et*(B/2-.05)),m.add(pt)}const q=[2.4,7.1,11.8],Y=[];Y.push(-r/2+E*.28,-r/2+E*.72);const at=U/2+1.2,Mt=(r/2-E-1.2-at)/4;for(let et=0;et<5;et++)Y.push(-(at+et*Mt)),Y.push(at+et*Mt);Y.push(r/2-E*.72,r/2-E*.28);for(const et of Y){const rt=(Math.abs(et)>r/2-E?I:a)/2+.05;for(const _t of[-1,1])for(let At=0;At<q.length;At++){const pt=q[At],Ut=new S(new N(1.45,2.75,.16),_);Ut.position.set(et,pt,_t*rt),m.add(Ut);const Z=new S(new N(1.05,2.3,.22),T);if(Z.position.set(et,pt,_t*(rt+.02)),m.add(Z),At===1){const nt=Pi(1.65,.55,_);nt.position.set(et,pt+1.45,_t*(rt+.1)),_t<0&&(nt.rotation.y=Math.PI),m.add(nt)}}}const St=new G({color:6045747,roughness:.9}),xt=new G({color:2255658,roughness:.88}),$=new G({color:12131356,roughness:.65});for(const et of[-3.5,4.5]){const ot=r/2+6.5,rt=new S(new Ht(.32,.45,5.5,8),St);rt.position.set(ot,2.75,et),m.add(rt);const _t=new S(new qn(4.2,1),xt);_t.position.set(ot,8.2,et),m.add(_t)}for(const et of[r/2+12,r/2+16]){const ot=new S(new N(2.1,.55,.7),$);ot.position.set(et,.45,-a/2-1.5),m.add(ot)}i.add(m)}function Ox(i,t){const e=Math.max(6.5,Math.min(9,t.width)),n=Math.max(9,Math.min(13,t.depth)),s=4.8,o=3.2,r=new G({color:16048285,roughness:.78}),a=new G({color:16317180,roughness:.7}),c=new G({map:Ui("tile"),color:12730636,roughness:.65}),l=new G({color:4531993,roughness:.75}),h=new G({color:1976635,roughness:.3}),d=new S(new N(e,s,n),r);d.position.set(0,s/2,0),i.add(d);for(const _ of[-1,1])for(const M of[-1,1]){const v=new S(new N(.6,s,.6),a);v.position.set(_*(e/2-.2),s/2,M*(n/2-.2)),i.add(v)}const p=new S(new N(e+.4,.35,n+.4),a);p.position.set(0,s,0),i.add(p);const u=Nn(e+.5,n+.4,o,!1,c);u.position.set(0,s+.1,0),i.add(u);for(const _ of[-1,1]){const M=Pi(e-.1,o-.1,r);M.position.set(0,s+.1,_*(n/2+.05)),_<0&&(M.rotation.y=Math.PI),i.add(M)}const g=n/2+.08,x=new S(new N(1.7,2.9,.2),l);x.position.set(0,1.45,g),i.add(x);const m=new S(new Ht(.45,.45,.2,14),h);m.rotation.x=Math.PI/2,m.position.set(0,s+1.2,g),i.add(m);const f=Un(.9,a);f.position.set(0,s+o+.1,g-.1),i.add(f)}function Fx(i,t){const e=Math.max(4.8,Math.min(6.4,t.width)),n=Math.max(5.8,Math.min(7.8,t.depth)),s=3.6,o=2.2,r=new G({color:15850908,roughness:.78}),a=new G({color:16317180,roughness:.7}),c=new G({map:Ui("tile"),color:12131356,roughness:.65}),l=new G({color:3875604,roughness:.75}),h=new G({color:1976635,roughness:.3}),d=new G({color:6583435,roughness:.85}),p=new S(new N(e,s,n),r);p.position.set(0,s/2,0),i.add(p);const u=new S(new N(e+.35,.28,n+.35),a);u.position.set(0,s,0),i.add(u);const g=Nn(e+.4,n+.4,o,!1,c);g.position.set(0,s+.1,0),i.add(g);const x=2.1,m=2.8,f=n/2-x/2-.2,_=new S(new N(x,m,x),r);_.position.set(0,s+m/2+.4,f),i.add(_);const M=new S(new pi(x*.78,1.8,4),c);M.rotation.y=Math.PI/4,M.position.set(0,s+m+1.3,f),i.add(M);const v=Un(.85,l);v.position.set(0,s+m+2.2,f),i.add(v);const T=new S(new N(.65,1,.2),h);T.position.set(0,s+m*.65+.4,f+x/2+.02),i.add(T);const b=new S(new N(1.4,2.3,.2),l);b.position.set(0,1.15,n/2+.05),i.add(b);const R=new S(new N(.7,1.3,.7),d);R.position.set(e*.35,.65,n/2+1.1),i.add(R);const C=Un(1.4,d);C.position.set(e*.35,1.3,n/2+1.1),i.add(C)}function Bx(i,t){const e=Math.max(2.6,Math.min(3.8,Math.max(t.width,t.depth)*.48)),n=3.4,s=new G({color:15983273,roughness:.78}),o=new G({map:Ui("tile"),color:12730636,roughness:.62}),r=new G({color:3883596,roughness:.5,metalness:.25}),a=new G({color:3875604,roughness:.75}),c=new S(new Ht(e,e,n,6),s);c.position.set(0,n/2,0),i.add(c);const l=new S(new pi(e+.35,2.8,6),o);l.position.set(0,n+1.4,0),i.add(l);const h=new S(new Ht(.65,.7,1.8,6),r);h.position.set(0,n+3.1,0),i.add(h);const d=Cr(.8,1.5,r);d.position.set(0,n+4,0),i.add(d);const p=Un(.8,a);p.position.set(0,n+5.5,0),i.add(p)}function kx(i,t,e){const n=e?e.length*.96:Math.max(18,Math.min(26,Math.max(t.width,t.depth)*.95)),s=e?e.thickness*.92:Math.max(6.5,Math.min(9.5,Math.min(t.width,t.depth))),o=3.8,r=new te;r.rotation.y=e?Ys(e.angle,-1,0):-Math.PI/2;const a=new G({color:10139864,roughness:.72}),c=new G({color:4674921,roughness:.45,metalness:.35}),l=new G({color:1981066,roughness:.5}),h=new G({color:13358561,roughness:.4,metalness:.5}),d=new G({color:3718648,roughness:.15,metalness:.2,transparent:!0,opacity:.55}),p=new G({color:1976635,roughness:.5,metalness:.4}),u=new G({color:15680580,emissive:15680580,emissiveIntensity:.8}),g=new S(new N(n,o,s),a);g.position.set(0,o/2,0),r.add(g);const x=new S(new N(n+1.4,.35,s+2.2),c);x.position.set(0,o+.55,.4),x.rotation.x=.09,r.add(x);const m=new S(new N(n*.65,.65,.25),l);m.position.set(-n*.12,o-.15,s/2+.85),r.add(m);for(let b=-2;b<=2;b++){const R=b*(n*.18),C=new S(new N(3,2.5,.16),h);C.position.set(R,1.45,s/2+.05),r.add(C);const y=new S(new N(2.65,2.2,.2),d);y.position.set(R,1.45,s/2+.06),r.add(y)}const f=(b,R,C=0)=>{const y=new te;y.position.set(b,0,R),y.rotation.y=C;const w=new S(new N(6.8,.14,2.1),p);w.position.set(0,2.55,0),w.rotation.x=.08,y.add(w);const E=new S(new N(6.5,2.35,.08),d);E.position.set(0,1.25,-.85),y.add(E);for(const I of[-3.1,0,3.1]){const D=new S(new N(.12,2.55,.12),p);D.position.set(I,1.27,-.85),y.add(D)}r.add(y)};f(-2,s/2+3.2,0),f(-1.5,s/2+16.5,Math.PI);const _=n/2+2.8,M=s/2+2.2;for(const b of[-.6,.6]){const R=new S(new N(.12,3.1,.12),p);R.position.set(_+b,1.55,M),r.add(R)}const v=new S(new N(1.7,.45,.18),p);v.position.set(_,2.85,M),r.add(v);const T=new S(new N(1.45,.28,.2),u);T.position.set(_,2.85,M),r.add(T);for(let b=0;b<3;b++){const R=new S(new Ht(.85,.85,2.1,12),h);R.rotation.z=Math.PI/2,R.position.set(n/2+4.8+b*2.2,.85,.5),r.add(R)}i.add(r)}function Hx(i,t,e){const n=e?e.thickness*.94:Math.max(12,Math.min(18,t.width*.92)),s=e?e.length*.94:Math.max(9.5,Math.min(13,t.depth*.92));e&&(i.rotation.y=Ys(e.angle,0,1)+Math.PI/2);const o=new G({color:14604232,roughness:.82}),r=new G({color:7893356,roughness:.9}),a=new G({color:3875604,roughness:.8}),c=3.2,l=14.5,h=-n/2+c/2,d=new S(new N(c,l,c),o);d.position.set(h,l/2,-s/2+c/2),i.add(d);const p=new S(new N(c+.5,.35,c+.5),r);p.position.set(h,l+.17,-s/2+c/2),i.add(p);const u=new S(new Ht(.45,.3,.5,10),r);u.position.set(h,l+.6,-s/2+c/2),i.add(u);for(const g of[3.5,6.5,9.5,12.2]){const x=new S(new N(1.7,1.8,.16),a);x.position.set(h,g,-s/2-.05),i.add(x)}}function Gx(i,t,e){const n=e?e.length*.96:Math.max(24,Math.min(34,Math.max(t.width,t.depth)*.92)),s=e?e.thickness*.92:Math.max(10,Math.min(14,Math.min(t.width,t.depth)));e&&(i.rotation.y=Ys(e.angle,-.5,.86));const o=new G({color:14870768,roughness:.78}),r=new G({color:4674921,roughness:.45,metalness:.35}),a=new G({color:14427686,roughness:.55}),c=new G({color:1976635,roughness:.4,metalness:.25}),l=new G({color:16317180,roughness:.5}),h=new G({color:988970,roughness:.2,metalness:.3}),d=n*.56,p=6.2,u=n*.22,g=new S(new N(d,p,s),o);g.position.set(u,p/2,0),i.add(g);const x=Nn(d+.8,s+1,2.8,!0,r);x.position.set(u,p,0),i.add(x);const m=s/2+.08,f=new S(new N(d-.6,.55,.45),a);f.position.set(u,4.65,m+.1),i.add(f);const _=(d-2.2)/3;for(let I=0;I<3;I++){const D=u-_+I*_,U=new S(new N(_-.85,4.35,.2),c);U.position.set(D,2.18,m),i.add(U);const B=new S(new N(_-.85,.52,.24),l);B.position.set(D,1.05,m),i.add(B);const k=new S(new N(_-.85,.22,.24),a);k.position.set(D,.11,m),i.add(k)}const M=n*.44,v=4.9,T=-n*.28,b=new S(new N(M,v,s*.9),o);b.position.set(T,v/2,0),i.add(b);const R=Nn(M+.8,s*.9+1.2,2,!0,r);R.position.set(T,v,0),i.add(R);const C=s*.9/2+.06,y=new S(new N(M*.78,.75,.18),h);y.position.set(T,2.1,C),i.add(y);const w=new S(new N(M*.72,.7,.18),h);w.position.set(T,4.3,C),i.add(w);for(const I of[-M*.42,-M*.05]){const D=new S(new Ht(.1,.1,3.6,8),a);D.position.set(T+I,1.8,C+.45),i.add(D)}const E=new S(new N(2.6,3.2,s*.65),a);E.position.set(u+d/2+1.2,1.6,0),i.add(E)}function Vx(i,t,e){const n=e?e.length*.96:Math.max(24,Math.min(36,t.width*.92)),s=e?Math.min(20,e.thickness*.92):16;e&&(i.rotation.y=Ys(e.angle,0,1));const o=new G({color:6043690,roughness:.78}),r=new G({color:4531993,roughness:.85}),a=new G({color:12761766,roughness:.88}),c=new G({color:1976635,roughness:.25,metalness:.35}),l=new G({color:3878703,roughness:.5,metalness:.2}),h=new G({color:16317180,roughness:.55}),d=n*.92,p=11.2,u=-n*.04,g=s/2+.12,x=d*.58,m=new S(new N(x,3.25,.22),o);m.position.set(u-d*.14,1.625,g),i.add(m);const f=d*.44,_=u-d*.2,M=new S(new N(f,.75,2.2),a);M.position.set(_,.375,g+1.15),i.add(M);const v=new S(new N(f+.2,.14,2.35),r);v.position.set(_,2.85,g+1.15),i.add(v);for(const U of[-f*.45,-f*.15,f*.15,f*.45]){const B=new S(new N(.12,2.1,.12),r);B.position.set(_+U,1.8,g+2.15),i.add(B)}const T=u+d*.28,b=d*.28,R=new S(new N(b,3,.18),c);R.position.set(T,1.5,g),i.add(R);for(const U of[-b*.48,-b*.16,b*.16,b*.48]){const B=new S(new N(.09,3.05,.24),l);B.position.set(T+U,1.52,g+.02),i.add(B)}for(let U=0;U<3;U++){const B=new S(new N(b*.9,.18,.45),a);B.position.set(T,.09+U*.16,g+1.2-U*.38),i.add(B)}const C=document.createElement("canvas");C.width=512,C.height=128;const y=C.getContext("2d");y.fillStyle="#f8fafc",y.fillRect(0,0,512,128),y.strokeStyle="#cbd5e1",y.lineWidth=6,y.strokeRect(4,4,504,120),y.fillStyle="#1e293b",y.font="bold 54px sans-serif",y.textAlign="center",y.textBaseline="middle",y.fillText("HOTEL OPERA",256,68);const w=new Ye(C);w.colorSpace=ve;const E=new G({map:w,roughness:.45}),I=new S(new N(b*1.06,.95,.3),[h,h,h,h,E,h]);I.position.set(T,3.55,g+.25),i.add(I);const D=9;for(let U=0;U<D;U++){const B=u-d*.44+U/(D-1)*(d*.88),k=new S(new N(.18,.55,.22),a);k.position.set(B,p-.35,g+.06),i.add(k)}}function Wx(i,t,e){const n=e?e.thickness*.92:Math.max(20,Math.min(34,t.width*.92)),s=e?e.length:Math.max(24,Math.min(40,t.depth)),o=8.6;e&&(i.rotation.y=Ys(e.angle,0,1)+Math.PI/2);const r=new te;r.position.set(0,0,s/2+.35),i.add(r);const a=new G({color:14860397,roughness:.75}),c=new G({color:6044206,roughness:.85}),l=new G({color:15047237,roughness:.72}),h=new G({color:15357964,roughness:.5}),d=new G({color:14870768,roughness:.8}),p=new G({color:1976635,roughness:.25,metalness:.3}),u=new S(new N(n*.92,2.5,.25),p);u.position.set(0,1.75,-.25),r.add(u);const g=new S(new N(n,1,.45),d);g.position.set(0,.5,1.2),r.add(g);const x=new S(new N(n,o-3.6,.4),c);x.position.set(0,3.6+(o-3.6)/2,.05),r.add(x);const m=6,f=n/m;for(let _=0;_<m;_++){const M=-n/2+f*(_+.5),v=new S(new N(f*.72,o-3.7,.38),a);v.position.set(M-f*.1,3.6+(o-3.7)/2,.35),r.add(v);const T=new S(new N(f*.2,3.2,.25),p);T.position.set(M+f*.36,6.4,.25),r.add(T);const b=new S(new N(.55,3.6,.55),l);b.position.set(M-f*.38,1.8,.25),r.add(b);const R=new S(new N(1.1,.65,.18),h);R.position.set(M,3.2,.28),r.add(R)}}function Xx(i,t){const e=Math.max(16,Math.min(24,t.width*.92)),n=Math.max(12,Math.min(18,t.depth*.92)),s=9.2,o=new G({color:15448405,roughness:.76}),r=new G({color:16710119,roughness:.7}),a=new G({map:Ui("tile"),color:12076328,roughness:.65}),c=new G({color:1976635,roughness:.3}),l=new S(new N(e,s,n),o);l.position.set(0,s/2,0),i.add(l);const h=new S(new N(e+.5,.45,n+.5),r);h.position.set(0,s,0),i.add(h);const d=Nn(e+.6,n+.6,3.2,!0,a);d.position.set(0,s,0),i.add(d);const p=new S(new Oe(3.2,14,10,0,Math.PI*2,0,Math.PI*.5),a);p.position.set(0,s+1.8,0),i.add(p);for(let u=-2;u<=2;u++)for(const g of[2.6,6.4])for(const x of[-1,1]){const m=new S(new N(1.4,2.2,.2),c);m.position.set(u*(e*.17),g,x*(n/2+.05)),i.add(m)}}function Yx(i,t){const e=Math.max(5.8,Math.min(8.2,t.width)),n=Math.max(6.8,Math.min(9.5,t.depth)),s=4.6,o=2.8,r=new G({color:16117468,roughness:.78}),a=new G({color:16317180,roughness:.72}),c=new G({map:Ui("tile"),color:12076328,roughness:.65}),l=new G({color:3883596,roughness:.48,metalness:.3}),h=new G({color:3875604,roughness:.78}),d=new G({color:9741240,roughness:.85}),p=n*.65,u=new S(new N(e,s,p),r);u.position.set(0,s/2,-n*.15),i.add(u);const g=new S(new N(e+.35,.25,p+.35),c);g.position.set(0,s,-n*.15),i.add(g);const x=Nn(e+.4,p+.4,o,!1,c);x.position.set(0,s+.1,-n*.15),i.add(x);const m=-n*.15+p/2,f=Pi(e-.1,o+.4,r);f.position.set(0,s+.1,m+.05),i.add(f);const _=Un(.9,d);_.position.set(0,s+o+.45,m),i.add(_);const M=e*.34,v=3.5,T=m+M*.72,b=new S(new Ht(M,M,v,18),a);b.position.set(0,v/2,T),i.add(b);const R=new S(new pi(M+.3,1.8,18),c);R.position.set(0,v+.9,T),i.add(R);const C=new S(new N(1.7,2.35,.25),d);C.position.set(0,1.18,T+M-.02),i.add(C);const y=new S(new N(1.35,2.1,.28),h);y.position.set(0,1.05,T+M),i.add(y);const w=v+1.3,E=new S(new Ht(.62,.68,1,6),l);E.position.set(0,w+.5,T),i.add(E);const I=new S(new Ht(.58,.62,1.1,6),l);I.position.set(0,w+1.55,T),i.add(I);const D=Cr(.7,1.4,l);D.position.set(0,w+2.1,T),i.add(D);const U=Un(.75,l);U.position.set(0,w+3.5,T),i.add(U);for(let q=0;q<4;q++){const Y=new S(new N(2.6,.16,.42),d);Y.position.set(0,.08+(3-q)*.14,T+M+.4+q*.4),i.add(Y)}const B=new S(new N(.55,1.1,.55),d);B.position.set(-M-.7,.55,T+.3),i.add(B);const k=Un(1.25,h);k.position.set(-M-.7,1.1,T+.3),i.add(k)}function Zx(i,t,e){const n=e?e.thickness*.98:Math.max(10,Math.min(14,t.width*.94)),s=e?e.length:Math.max(8,Math.min(12,t.depth*.94)),o=Math.min(10.5,s*.95),r=6.2,a=2.8;e&&(i.rotation.y=Ys(e.angle+Math.PI/2,0,-1));const c=(s-o)/2+.35,l=new te;l.position.set(0,0,c),i.add(l);const h=new G({color:11896139,roughness:.8}),d=new G({color:15857145,roughness:.65}),p=new G({color:4531993,roughness:.68}),u=new G({color:3875604,roughness:.7}),g=new G({color:1976635,roughness:.25,metalness:.25}),x=new G({color:3359061,roughness:.2,metalness:.35}),m=new S(new N(n,r,o),h);m.position.set(0,r/2,0),l.add(m);const f=Nn(n+.4,o+.5,a,!0,p);f.position.set(0,r,0),l.add(f);for(let R=0;R<4;R++){const C=-n*.32+R*(n*.21),y=new S(new N(.95,.18,1.15),x);y.position.set(C,r+a*.52,o*.24),y.rotation.x=.52,l.add(y)}const _=o/2+.04,M=new S(new N(n*.48,2.75,.16),d);M.position.set(-n*.16,1.38,_),l.add(M);const v=new S(new N(n*.26,2.1,.2),u);v.position.set(-n*.24,1.05,_+.02),l.add(v);const T=new S(new N(n*.12,2.3,.2),g);T.position.set(-n*.02,1.15,_+.02),l.add(T);const b=(R,C,y,w)=>{const E=new S(new N(y+.35,w+.35,.14),d);E.position.set(R,C,_),l.add(E);const I=new S(new N(y,w,.18),g);I.position.set(R,C,_+.02),l.add(I)};b(n*.26,1.55,n*.22,1.45),b(-n*.26,4.35,n*.24,1.5),b(-n*.02,4.35,n*.09,1.45),b(n*.26,4.35,n*.22,1.45)}function qx(i,t){const n=[[15.883091,49.100311],[15.883006,49.100219],[15.882948,49.100165],[15.88289,49.100099],[15.882838,49.100033],[15.882809,49.100011],[15.882767,49.099994],[15.882718,49.100006],[15.882683,49.100044],[15.882663,49.100125],[15.882644,49.100203],[15.882611,49.100303],[15.882587,49.100389],[15.882577,49.100451],[15.882573,49.10048],[15.882581,49.100505],[15.882617,49.100518],[15.882693,49.100521],[15.882746,49.100508],[15.88284,49.100464],[15.882914,49.100415],[15.882985,49.100354],[15.883027,49.100327]].map(([T,b])=>Ge(T,b)),s=Ge(ts.ebott.lon,ts.ebott.lat),o=t.getSurfaceHeight(s.x,s.z),r=new te;r.position.set(s.x,o,s.z);const a=n.map(T=>({x:T.x-s.x,z:T.z-s.z})),c=5.8,l=[{scale:.88,h:.12},{scale:.72,h:c*.28},{scale:.54,h:c*.58},{scale:.34,h:c*.84},{scale:.15,h:c}],h=[],d=[],p=a.length,u=[];for(let T=0;T<l.length;T++){const b=l[T],R=T/(l.length-1),C=[];for(const y of a){const w=y.x*b.scale,E=y.z*b.scale,D=(t.getSurfaceHeight(s.x+w,s.z+E)-o)*(1-R)+b.h;h.push(w,D,E),C.push(D)}u.push(C)}for(let T=0;T<l.length-1;T++){const b=T*p,R=(T+1)*p;for(let C=0;C<p;C++){const y=(C+1)%p;d.push(b+C,b+y,R+C),d.push(b+y,R+y,R+C)}}const g=new Re;g.setAttribute("position",new ae(h,3)),g.setIndex(d),g.computeVertexNormals();const x=new G({color:3046706,roughness:.92,side:ye,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),m=new S(g,x);m.castShadow=!0,m.receiveShadow=!0,r.add(m);const f=new G({color:988970,roughness:.95}),_=new S(new Ht(2.3,1.6,.45,16),f);_.position.set(0,c-.12,0),r.add(_);const M=new G({color:6045747,roughness:.9}),v=new G({color:1793568,roughness:.88});for(let T=0;T<8;T++){const b=Math.floor(T/8*p),R=a[b],C=R.x*.56,y=R.z*.56,w=u[2][b],E=new S(new Ht(.18,.25,2.2,7),M);E.position.set(C,w+1,y),r.add(E);const I=new S(new qn(1.75,1),v);I.position.set(C,w+2.8,y),r.add(I)}return i.add(r),{pos:s,baseY:o,peakH:c}}function $x(i,t,e=null){const n=new te,s=()=>{const xt=document.createElement("canvas");xt.width=256,xt.height=256;const $=xt.getContext("2d");$.fillStyle="#736d65",$.fillRect(0,0,256,256);const et=8,ot=8,rt=256/ot,_t=256/et,At=["#c7c1b6","#b8b2a6","#d1cbc0","#aca69b","#bfb9ad","#c2bcb0"];for(let Ut=0;Ut<et;Ut++){const Z=Ut%2*(rt*.5);for(let nt=-1;nt<=ot;nt++){const L=nt*rt+Z+2,Et=Ut*_t+2,ft=rt-4,It=_t-4,yt=((Ut*7+(nt+4)*13)%At.length+At.length)%At.length;$.fillStyle=At[yt],$.beginPath(),$.roundRect(L,Et,ft,It,4),$.fill(),$.fillStyle="rgba(255,255,255,0.12)",$.fillRect(L+2,Et+1,ft-4,3),$.fillStyle="rgba(0,0,0,0.14)",$.fillRect(L+2,Et+It-3,ft-4,2)}}const pt=new Ye(xt);return pt.wrapS=Ke,pt.wrapT=Ke,pt.colorSpace=ve,pt},o=new G({map:s(),color:16777215,roughness:.9,side:ye,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),r=new G({color:9741240,roughness:.78}),a=new G({color:959977,roughness:.15,metalness:.35}),c=new G({color:16043883,roughness:.76}),l=new G({color:16710119,roughness:.7}),h=new G({color:7887944,roughness:.65}),d=new G({color:15381256,roughness:.3,metalness:.75}),p=new G({color:6045747,roughness:.9}),u=new G({color:3046706,roughness:.88}),g=new G({color:10105874,roughness:.75}),x={x:101,z:10.5},m={x:216,z:-38.5},f=Ge(15.89342,49.09417),_=Ge(15.89296,49.09406),M=24,v=[],T=[],b=[];for(let xt=0;xt<=M;xt++){const $=xt/M;for(let et=0;et<=M;et++){const ot=et/M,rt=(1-ot)*(1-$)*x.x+ot*(1-$)*m.x+ot*$*f.x+(1-ot)*$*_.x,_t=(1-ot)*(1-$)*x.z+ot*(1-$)*m.z+ot*$*f.z+(1-ot)*$*_.z,At=t.getSurfaceHeight(rt,_t)+.14;v.push(rt,At,_t),T.push(rt*.42,_t*.42)}}for(let xt=0;xt<M;xt++)for(let $=0;$<M;$++){const et=xt*(M+1)+$,ot=et+1,rt=et+(M+1),_t=rt+1;b.push(et,rt,ot,ot,rt,_t)}const R=new Re;R.setAttribute("position",new ae(v,3)),R.setAttribute("uv",new ae(T,2)),R.setIndex(b),R.computeVertexNormals();const C=new S(R,o);C.receiveShadow=!0,C.renderOrder=1,n.add(C);const y=new gn({color:16317180,side:ye,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3});for(let xt=-11.75;xt<=26.8;xt+=5.5)for(const $ of[197,206]){const et=new an(4.4,.14);et.rotateX(-Math.PI/2);const ot=new S(et,y);ot.position.set($,t.getSurfaceHeight($,xt)+.17,xt),ot.renderOrder=3,n.add(ot)}for(const xt of[194.8,208.2]){const $=new an(.14,38.5,1,14);$.rotateX(-Math.PI/2);const et=$.attributes.position;for(let rt=0;rt<et.count;rt++){const _t=7.5+et.getZ(rt);et.setY(rt,t.getSurfaceHeight(xt,_t)+.17)}const ot=new S($,y);ot.position.set(xt,0,7.5),ot.renderOrder=3,n.add(ot)}const w=Ge(15.892989,49.094367),E=t.getSurfaceHeight(w.x,w.z),I=new S(new Ht(3.2,3.4,.85,8),r);I.position.set(w.x,E+.425,w.z),I.castShadow=!0,I.receiveShadow=!0,n.add(I);const D=new S(new Ht(2.75,2.75,.88,8),a);D.position.set(w.x,E+.45,w.z),n.add(D);const U=new S(new Ht(.45,.55,1.9,8),r);if(U.position.set(w.x,E+.95,w.z),n.add(U),e){const xt=[];for(let $=0;$<8;$++){const et=$/8*Math.PI*2;xt.push({x:w.x+Math.cos(et)*3.4,z:w.z+Math.sin(et)*3.4})}e.addBuilding({minX:w.x-3.4,maxX:w.x+3.4,minZ:w.z-3.4,maxZ:w.z+3.4,roofY:E+2.2,points:xt})}for(const[xt,$]of[[-5.2,-5.2],[5.2,-5.2],[-5.2,5.2],[5.2,5.2]]){const et=w.x+xt,ot=w.z+$,rt=t.getSurfaceHeight(et,ot),_t=new S(new Ht(.18,.25,2.8,7),p);_t.position.set(et,rt+1.4,ot),n.add(_t);const At=new S(new qn(2.1,1),u);At.position.set(et,rt+3.8,ot),At.castShadow=!0,n.add(At),e&&e.addBuilding({minX:et-.35,maxX:et+.35,minZ:ot-.35,maxZ:ot+.35,roofY:rt+5.5})}for(const[xt,$,et]of[[-7.5,0,Math.PI/2],[7.5,0,Math.PI/2],[0,-7.5,0],[0,7.5,0]]){const ot=new S(new N(2,.5,.65),g);if(ot.position.set(w.x+xt,E+.35,w.z+$),ot.rotation.y=et,n.add(ot),e){const rt=et===0?1:.33,_t=et===0?.33:1,At=w.x+xt,pt=w.z+$;e.addBuilding({minX:At-rt,maxX:At+rt,minZ:pt-_t,maxZ:pt+_t,roofY:E+1.1})}}const B=Ge(15.89242,49.09434),k=t.getSurfaceHeight(B.x,B.z);e&&e.addBuilding({minX:B.x-2.3,maxX:B.x+2.3,minZ:B.z-1.7,maxZ:B.z+1.7,roofY:k+12});const q=new te;q.position.set(B.x,k,B.z);const Y=new S(new N(4.4,2.4,3.2),c);Y.position.set(0,1.2,0),q.add(Y);const at=new S(new N(3.8,1.7,3.28),l);at.position.set(0,1.2,0),q.add(at);const it=new S(new N(2.2,2.4,1.8),c);it.position.set(0,3.6,0),q.add(it);for(const xt of[-1.6,1.6]){const $=new S(new N(.95,1.1,.95),l);$.position.set(xt,2.95,0),q.add($);const et=new S(new Ht(.28,.35,1.6,8),l);et.position.set(xt,4.3,0),q.add(et)}for(const xt of[-.52,.52]){const $=new S(new Ht(.26,.32,6.2,12),h);$.position.set(xt,7.9,0),q.add($);const et=new S(new Ht(.42,.28,.65,10),d);et.position.set(xt,11.2,0),q.add(et)}const Mt=new S(new qn(.95,1),l);Mt.position.set(0,12.1,0),Mt.scale.set(1.3,.85,.9),q.add(Mt);const St=Un(1.4,d);return St.position.set(0,12.6,0),q.add(St),q.traverse(xt=>{xt.isMesh&&(xt.castShadow=!0,xt.receiveShadow=!0)}),n.add(q),i.add(n),[C]}function Kx(i,t,e=null){const o=t.getSurfaceHeight(-58.5,-159.5),r=.45,a=new te;a.position.set(-58.5,o,-159.5),a.rotation.y=r;const c=new G({color:3359061,roughness:.5,metalness:.65}),l=new G({color:1976635,roughness:.55,metalness:.55}),h=6.2;for(const M of[-4.1,4.1]){const v=new S(new Ht(.22,.26,h,10),c);if(v.position.set(M,h*.5-2,0),v.castShadow=!0,v.receiveShadow=!0,a.add(v),e){const T=Math.cos(r),b=Math.sin(r),R=-58.5+M*T,C=-159.5-M*b;e.addBuilding({minX:R-.3,maxX:R+.3,minZ:C-.3,maxZ:C+.3,roofY:o+10.6})}}const d=11.2,p=6.3,u=4.2+p*.5,g=new S(new N(d+.35,p+.35,.28),l);g.position.set(0,u,0),g.castShadow=!0,g.receiveShadow=!0,a.add(g);const x=new wx().load("./billboard-hala.jpg");x.colorSpace=ve;const m=new G({map:x,emissive:16777215,emissiveMap:x,emissiveIntensity:.35,roughness:.6,metalness:.04}),f=new S(new an(d,p),m);f.position.set(0,u,.16),a.add(f);const _=new S(new an(d,p),m);return _.position.set(0,u,-.16),_.rotation.y=Math.PI,a.add(_),i.add(a),a}function jx(i,t){const e=new te,n=-121.25,s=-249,o=-33.5/45,r=-30/45,a=-r,c=o,l=15.5,h=42,d=new G({color:4674921,roughness:.9,side:ye,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),p=new gn({color:16317180,side:ye,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),u=new an(l,h,6,16);u.rotateX(-Math.PI/2);const g=u.attributes.position;for(let v=0;v<g.count;v++){const T=g.getX(v),b=g.getZ(v),R=n+a*T+o*b,C=s+c*T+r*b;g.setXYZ(v,R,t.getSurfaceHeight(R,C)+.21,C)}u.computeVertexNormals();const x=new S(u,d);x.receiveShadow=!0,x.renderOrder=3,e.add(x);const m=-Math.atan2(c,a);for(let v=-19.25;v<=19.3;v+=5.5)for(const T of[-5,5]){const b=n+a*T+o*v,R=s+c*T+r*v,C=new an(4.6,.14);C.rotateX(-Math.PI/2);const y=new S(C,p);y.position.set(b,t.getSurfaceHeight(b,R)+.23,R),y.rotation.y=m,y.renderOrder=4,e.add(y)}for(const v of[-7.4,7.4]){const T=new an(38.5,.14,14,1);T.rotateX(-Math.PI/2);const b=T.attributes.position;for(let C=0;C<b.count;C++){const y=b.getX(C),w=n+a*v+o*y,E=s+c*v+r*y;b.setXYZ(C,w,t.getSurfaceHeight(w,E)+.23,E)}const R=new S(T,p);R.renderOrder=4,e.add(R)}const f=[],_=Math.atan2(a,c),M=Math.atan2(-a,-c);for(let v=-16.5;v<=16.6;v+=5.5)f.push({x:n+a*-5+o*v,z:s+c*-5+r*v,h:_}),f.push({x:n+a*5+o*v,z:s+c*5+r*v,h:M});return i.add(e),{groundMesh:x,slots:f}}function Jx(i,t,e=null){const n=new te,s=(d,p,u,g)=>{const x=document.createElement("canvas");x.width=512,x.height=256;const m=x.getContext("2d");m.fillStyle=p,m.fillRect(0,0,512,256),m.fillStyle=u,m.fillRect(0,0,512,46),m.fillStyle=g,m.font="bold 26px system-ui, sans-serif",m.textAlign="center",m.textBaseline="middle",m.fillText(d,256,24);const f=8,_=4,M=18,v=58,T=(512-M*2)/f,b=(244-v)/_;for(let w=0;w<_;w++)for(let E=0;E<f;E++){if(E===3&&(w===1||w===2))continue;const I=M+E*T+3,D=v+w*b+3;m.fillStyle="#e2e8f0",m.fillRect(I,D,T-6,b-6),m.strokeStyle="#475569",m.lineWidth=2,m.strokeRect(I,D,T-6,b-6)}const R=M+3*T+4,C=v+b+4;m.fillStyle="#0f172a",m.fillRect(R,C,T-8,b*2-8),m.fillStyle="#38bdf8",m.fillRect(R+6,C+8,T-20,b-6);const y=new Ye(x);return y.colorSpace=ve,y},o=-91.8,r=-222.5,a=[{x:-87,z:-230.6,rotY:Math.atan2(8.9,-11.6)+Math.PI,brand:"AlzaBox",main:"#15803d",accent:"#84cc16",text:"#0f172a",bodyColor:1467700},{x:-88.2,z:-219.2,rotY:Math.atan2(o- -88.2,r- -219.2),brand:"GLS Box",main:"#0c236e",accent:"#f59e0b",text:"#0f172a",bodyColor:662617},{x:-99.5,z:-215.2,rotY:Math.atan2(o- -99.5,r- -215.2),brand:"Z-BOX",main:"#b91c1c",accent:"#f8fafc",text:"#b91c1c",bodyColor:10033947}],c=5,l=2.25,h=.78;for(const d of a){const p=t.getSurfaceHeight(d.x,d.z),u=new te;u.position.set(d.x,p,d.z),u.rotation.y=d.rotY;const g=new G({color:d.bodyColor,roughness:.55,metalness:.15}),x=new G({map:s(d.brand,d.main,d.accent,d.text),roughness:.5,metalness:.1}),m=new S(new N(c,l+.5,h),g);m.position.set(0,l*.5-.25,0),m.castShadow=!0,m.receiveShadow=!0,u.add(m);const f=new S(new an(c-.08,l-.08),x);f.position.set(0,l*.5,h*.5+.015),u.add(f);const _=new S(new N(c+.16,.08,h+.25),g);if(_.position.set(0,l+.04,.06),_.castShadow=!0,u.add(_),n.add(u),e){const M=Math.cos(d.rotY),v=Math.sin(d.rotY),T=c*.5,b=h*.5,R=[[-T,-b],[T,-b],[T,b],[-T,b]].map(([w,E])=>({x:d.x+w*M+E*v,z:d.z-w*v+E*M})),C=R.map(w=>w.x),y=R.map(w=>w.z);e.addBuilding({minX:Math.min(...C),maxX:Math.max(...C),minZ:Math.min(...y),maxZ:Math.max(...y),roofY:p+l+.1,points:R})}}return i.add(n),n}function Qx(i,t,e=null){const n=new te,s=new G({color:1976635,roughness:.5,metalness:.4}),o=new G({color:3718648,roughness:.15,metalness:.2,transparent:!0,opacity:.55}),r=new G({color:10105874,roughness:.75}),a=[{x:-63,z:-211.5,rotY:-2.17},{x:-76.8,z:-222,rotY:1.15},{x:-80.2,z:-235.5,rotY:2.35},{x:-92.5,z:-246.8,rotY:2.35}];for(const c of a){const l=t.getSurfaceHeight(c.x,c.z),h=new te;h.position.set(c.x,l,c.z),h.rotation.y=c.rotY;const d=new S(new N(6.8,.14,2.1),s);d.position.set(0,2.55,0),d.rotation.x=.08,d.castShadow=!0,h.add(d);const p=new S(new N(6.5,2.35,.08),o);p.position.set(0,1.25,-.85),h.add(p);const u=new S(new N(3.4,.1,.45),r);u.position.set(0,.48,-.45),h.add(u);for(const g of[-3.1,0,3.1]){const x=new S(new N(.12,2.75,.12),s);x.position.set(g,1.25,-.85),x.castShadow=!0,h.add(x)}if(n.add(h),e){const g=Math.cos(c.rotY),x=Math.sin(c.rotY),m=3.25,f=.25,_=[[-m,-.85-f],[m,-.85-f],[m,-.85+f],[-m,-.85+f]].map(([T,b])=>({x:c.x+T*g+b*x,z:c.z-T*x+b*g})),M=_.map(T=>T.x),v=_.map(T=>T.z);e.addBuilding({minX:Math.min(...M),maxX:Math.max(...M),minZ:Math.min(...v),maxZ:Math.max(...v),roofY:l+2.7,points:_})}}return i.add(n),n}function t1(){const i=new rd,t=new yd(8);i.background=new he(2300438),i.fog=new Er(2826267,.008);const e=new gd(16776171,7886138,1.5);i.add(e);const n=new _d(16775149,.85);n.position.set(-8,24,6),i.add(n);const s=16,o=14,r=15,a=5.5,c=new G({color:16116694,roughness:.72,side:ye}),l=new G({color:14262339,roughness:.65}),h=new G({color:12157812,roughness:.42}),d=new G({color:16436245,roughness:.25,metalness:.8}),p=new G({color:8917815,roughness:.88}),u=new G({color:3875604,roughness:.75}),g=new G({color:16317180,roughness:.5}),x=new G({color:2696484,roughness:.55}),m=new gn({color:16708551}),f=document.createElement("canvas");f.width=256,f.height=256;const _=f.getContext("2d");for(let j=0;j<4;j++)for(let st=0;st<4;st++)_.fillStyle=(st+j)%2===0?"#f5ebe0":"#8c4a32",_.fillRect(st*64,j*64,64,64);const M=new Ye(f);M.wrapS=Ke,M.wrapT=Ke,M.colorSpace=ve,M.repeat.set(14,14);const v=new G({map:M,roughness:.42}),T=new S(new Ht(s+.5,s+.5,.2,32),v);T.scale.set(1,1,o/s),T.position.set(0,-.1,0),i.add(T);const b=12,R=12,C=s+b*.42,y=new S(new N(b,.2,R),v);y.position.set(C,-.1,0),i.add(y);const w=document.createElement("canvas");w.width=512,w.height=256;const E=w.getContext("2d");E.fillStyle="#eadcc8",E.fillRect(0,0,512,256);const I=E.createLinearGradient(0,0,0,74);I.addColorStop(0,"#c29b70"),I.addColorStop(.5,"#9f7b65"),I.addColorStop(1,"#dec9ab"),E.fillStyle=I,E.fillRect(0,0,512,74);for(let j=0;j<4;j++){const st=j*128;E.fillStyle="#b98374",E.fillRect(st+6,74,24,182),E.fillStyle="#d4af37",E.fillRect(st+4,74,28,12),E.fillStyle="#6b4f3b",E.fillRect(st+48,114,54,92)}const D=new Ye(w);D.wrapS=Ke,D.colorSpace=ve,D.repeat.set(3,1);const U=new G({map:D,roughness:.7,side:Qe}),B=.42,k=new S(new Ht(s,s,r,32,1,!0,Math.PI/2+B,Math.PI*2-B*2),U);k.scale.set(1,1,o/s),k.position.set(0,r/2,0),i.add(k);const q=new S(new Ht(s*.85,s,.9,32,1,!0),l);q.material=new G({color:14262339,roughness:.6,side:ye}),q.scale.set(1,1,o/s),q.position.set(0,r,0),i.add(q);const Y=s*.84,at=o*.84,it=new S(new Ht(Y,Y,a,32,1,!0),c);it.scale.set(1,1,at/Y),it.position.set(0,r+a/2,0),i.add(it);for(let j=0;j<10;j++){const st=j/10*Math.PI*2,ht=new S(new N(1.8,3.2,.25),m);ht.position.set(Math.cos(st)*(Y-.15),r+a/2,Math.sin(st)*(at-.15)),ht.rotation.y=-st+Math.PI/2,i.add(ht)}const Mt=document.createElement("canvas");Mt.width=512,Mt.height=512;const St=Mt.getContext("2d"),xt=St.createRadialGradient(256,256,28,256,256,256);xt.addColorStop(0,"#fef3c7"),xt.addColorStop(.35,"#e6b87d"),xt.addColorStop(.7,"#9c6b4e"),xt.addColorStop(1,"#6b4c3b"),St.fillStyle=xt,St.fillRect(0,0,512,512),St.strokeStyle="rgba(250, 204, 21, 0.5)",St.lineWidth=6;for(let j=80;j<=230;j+=50)St.beginPath(),St.arc(256,256,j,0,Math.PI*2),St.stroke();const $=new Ye(Mt);$.colorSpace=ve;const et=new G({map:$,roughness:.65,side:Qe}),ot=new S(new Oe(Y,32,16,0,Math.PI*2,0,Math.PI*.5),et);ot.scale.set(1,.85,at/Y),ot.position.set(0,r+a,0),i.add(ot);for(let j=0;j<10;j++){const st=j/10*Math.PI*2;if(Math.abs(Math.sin(st))<.25)continue;const ht=Math.cos(st)*(s-.7),ct=Math.sin(st)*(o-.7),Nt=new S(new N(1.1,r,.9),h);Nt.position.set(ht,r/2,ct),Nt.rotation.y=-st+Math.PI/2,i.add(Nt);const wt=new S(new N(1.35,.9,1.15),d);wt.position.set(ht,r-.5,ct),wt.rotation.y=-st+Math.PI/2,i.add(wt)}const rt=new S(new N(s*2.15,.04,2.3),p);rt.position.set(2.5,.02,0),i.add(rt);for(const j of[-1,1])for(let st=0;st<7;st++){const ht=-s*.55+st*2.2,ct=j*3.5,Nt=new S(new N(.65,.55,4),u);Nt.position.set(ht,.28,ct),i.add(Nt);const wt=new S(new N(.14,1.05,4),u);wt.position.set(ht-.28,.55,ct),i.add(wt),t.addBuilding({minX:ht-.38,maxX:ht+.34,minZ:ct-2,maxZ:ct+2,roofY:.65})}const _t=s*.72,At=-o*.48,pt=new S(new Ht(.28,.35,3,8),h);pt.position.set(_t,1.5,At),i.add(pt),t.addBuilding({minX:_t-.45,maxX:_t+.45,minZ:At-.45,maxZ:At+.45,roofY:3});const Ut=new S(new Ht(1,.65,2.1,8),d);Ut.position.set(_t,3.8,At),i.add(Ut);const Z=new S(new pi(1.25,1.1,8),d);Z.position.set(_t,6.4,At),i.add(Z);const nt=new S(new N(.6,r,R),c);nt.position.set(C+b/2,r/2,0),i.add(nt);for(const j of[-1,1]){const st=new S(new N(b,r,.6),c);st.position.set(C,r/2,j*(R/2)),i.add(st)}const L=new S(new N(b,.4,R),c);L.position.set(C,r,0),i.add(L);const Et=new S(new N(6.8,.45,R*.78),p);Et.position.set(C+1.4,.225,0),i.add(Et);const ft=new S(new N(1.5,1.25,3.8),g);ft.position.set(C+2.6,1.05,0),i.add(ft),t.addBuilding({minX:C+1.85,maxX:C+3.35,minZ:-1.9,maxZ:1.9,roofY:1.7});const It=new S(new N(.95,1.9,1.2),d);It.position.set(C+3.4,2.3,0),i.add(It);const yt=new S(new N(.5,9.8,5.2),d);yt.position.set(C+b/2-.55,6.4,0),i.add(yt);const Gt=new S(new N(.55,8.8,4.3),x);Gt.position.set(C+b/2-.6,6.4,0),i.add(Gt);for(const j of[-1,1]){const st=new S(new Ht(.35,.48,2.8,8),g);st.position.set(C+4,3.2,j*3.2),i.add(st)}const Pt=new S(new N(.4,4.4,3),u);Pt.position.set(-s+.25,2.2,0),i.add(Pt);const z=new _r(16770229,2.8,50,1);z.position.set(0,13,0),i.add(z);const P=new _r(16772565,3,36,1);return P.position.set(C,8,0),i.add(P),{scene:i,spawnPos:new W(-11.5,0,0),collisionWorld:t,rx:s,rz:o}}function e1(i,t,e=null){const n=new te,s=-356,o=9.5,r=104.97,a=59.22,c=.625875,l=Math.cos(c),h=Math.sin(c),d=(Z,nt)=>({x:s+Z*l-nt*h,z:o+Z*h+nt*l}),p=r/2,u=a/2+1.2,g=u+6.8,x=document.createElement("canvas");x.width=512,x.height=128;const m=x.getContext("2d");m.fillStyle="#a63a2b",m.fillRect(0,0,512,128),m.fillStyle="rgba(255,255,255,0.82)";for(let Z=0;Z<=6;Z++){const nt=Math.round(Z/6*124)+1;m.fillRect(0,nt,512,Z===0||Z===6?3:2)}const f=new Ye(x);f.wrapS=Ke,f.repeat.set(16,1),f.colorSpace=ve;const _=new G({map:f,roughness:.88,side:ye,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),M=[],v=12,T=24;for(let Z=0;Z<v;Z++){const nt=-p+Z/v*r;M.push({cx:nt,cz:0,nx:0,nz:1,u:Z/v})}for(let Z=0;Z<T;Z++){const nt=Math.PI/2-Z/T*Math.PI;M.push({cx:p,cz:0,nx:Math.cos(nt),nz:Math.sin(nt),u:1+Z/T})}for(let Z=0;Z<v;Z++){const nt=p-Z/v*r;M.push({cx:nt,cz:0,nx:0,nz:-1,u:2+Z/v})}for(let Z=0;Z<T;Z++){const nt=-Math.PI/2-Z/T*Math.PI;M.push({cx:-p,cz:0,nx:Math.cos(nt),nz:Math.sin(nt),u:3+Z/T})}const b=M.length,R=[],C=[],y=[];for(let Z=0;Z<=b;Z++){const nt=M[Z%b],L=Z===b?4:nt.u,Et=d(nt.cx+nt.nx*u,nt.cz+nt.nz*u),ft=d(nt.cx+nt.nx*g,nt.cz+nt.nz*g);R.push(Et.x,t.getSurfaceHeight(Et.x,Et.z)+.14,Et.z),R.push(ft.x,t.getSurfaceHeight(ft.x,ft.z)+.14,ft.z),C.push(L,0,L,1)}for(let Z=0;Z<b;Z++){const nt=Z*2,L=nt+1,Et=nt+2,ft=nt+3;y.push(nt,L,Et,L,ft,Et)}const w=new Re;w.setAttribute("position",new ae(R,3)),w.setAttribute("uv",new ae(C,2)),w.setIndex(y),w.computeVertexNormals();const E=new S(w,_);E.receiveShadow=!0,E.renderOrder=2,n.add(E);const I=new G({color:6583435,roughness:.9,side:ye,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});for(const Z of[-1,1]){const nt=[],L=[];for(let Gt=0;Gt<=6;Gt++){const Pt=Gt/6*u;for(let z=0;z<=T;z++){const P=Z===1?-Math.PI/2+z/T*Math.PI:Math.PI/2+z/T*Math.PI,j=d(Z*p+Math.cos(P)*Pt,Math.sin(P)*Pt);nt.push(j.x,t.getSurfaceHeight(j.x,j.z)+.16,j.z)}}const ft=T+1;for(let Gt=0;Gt<6;Gt++)for(let Pt=0;Pt<T;Pt++){const z=Gt*ft+Pt,P=z+1,j=z+ft,st=j+1;L.push(z,P,j,P,st,j)}const It=new Re;It.setAttribute("position",new ae(nt,3)),It.setIndex(L),It.computeVertexNormals();const yt=new S(It,I);yt.receiveShadow=!0,yt.renderOrder=3,n.add(yt)}const D=document.createElement("canvas");D.width=1024,D.height=512;const U=D.getContext("2d");for(let Z=0;Z<16;Z++)U.fillStyle=Z%2===0?"#3f7d3a":"#4a8b44",U.fillRect(Z*64,0,64,512);U.strokeStyle="rgba(255,255,255,0.92)",U.lineWidth=5;const B=18;U.strokeRect(B,B,1024-B*2,512-B*2),U.beginPath(),U.moveTo(512,B),U.lineTo(512,512-B),U.stroke(),U.beginPath(),U.arc(512,256,72,0,Math.PI*2),U.stroke(),U.fillStyle="#ffffff",U.beginPath(),U.arc(512,256,6,0,Math.PI*2),U.fill();for(const Z of[-1,1]){const nt=Z===-1?B:1024-B;U.strokeRect(Z===-1?nt:nt-145,116,145,280),U.strokeRect(Z===-1?nt:nt-52,188,52,136),U.beginPath(),U.arc(nt-Z*98,256,56,Z===-1?-.65:Math.PI-.65,Z===-1?.65:Math.PI+.65),U.stroke()}const k=new Ye(D);k.colorSpace=ve;const q=new G({map:k,roughness:.9,side:ye,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),Y=new an(r,a,16,10);Y.rotateX(-Math.PI/2);const at=Y.attributes.position;for(let Z=0;Z<at.count;Z++){const nt=at.getX(Z),L=at.getZ(Z),Et=d(nt,L);at.setXYZ(Z,Et.x,t.getSurfaceHeight(Et.x,Et.z)+.19,Et.z)}Y.computeVertexNormals();const it=new S(Y,q);it.receiveShadow=!0,it.renderOrder=4,n.add(it);const Mt=new G({color:16317180,roughness:.35}),St=new G({color:14870768,roughness:.8,transparent:!0,opacity:.45,side:ye});for(const Z of[-1,1]){const ft=d(Z*(p-.6),0),It=t.getSurfaceHeight(ft.x,ft.z)+.19,yt=new te;yt.position.set(ft.x,It,ft.z),yt.rotation.y=-c+(Z===1?0:Math.PI);for(const z of[-1,1]){const P=new S(new Ht(.08,.08,2.44,8),Mt);P.position.set(0,2.44/2,z*(7.32/2)),yt.add(P)}const Gt=new S(new Ht(.08,.08,7.32+.16,8),Mt);Gt.rotation.x=Math.PI/2,Gt.position.set(0,2.44,0),yt.add(Gt);const Pt=new S(new an(7.32,2.44),St);Pt.rotation.y=Math.PI/2,Pt.position.set(1.6,2.44/2,0),yt.add(Pt),n.add(yt)}const xt=new G({color:14075817,roughness:.92,side:ye,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),$=new G({color:15195331,roughness:.9,side:ye,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),et=[[-108,-10],[-91,-18],[-94,14]],ot=new zn;et.forEach(([Z,nt],L)=>{const Et=d(Z,nt);L===0?ot.moveTo(Et.x,-Et.z):ot.lineTo(Et.x,-Et.z)}),ot.closePath();const rt=new is(ot);rt.rotateX(-Math.PI/2);const _t=rt.attributes.position;for(let Z=0;Z<_t.count;Z++)_t.setY(Z,t.getSurfaceHeight(_t.getX(Z),_t.getZ(Z))+.06);rt.computeVertexNormals();const At=new S(rt,xt);At.receiveShadow=!0,n.add(At);for(const[Z,nt,L]of[[-98,-6,3.6],[-96,3,4.4]]){const Et=d(Z,nt),ft=new Tr(L,20);ft.rotateX(-Math.PI/2);const It=new S(ft,$);It.position.set(Et.x,t.getSurfaceHeight(Et.x,Et.z)+.08,Et.z),n.add(It)}const pt=new G({color:9741240,roughness:.75}),Ut=new G({color:3359061,roughness:.6});for(const[Z,nt,L,Et,ft]of[[0,g+3.2,34,3.6,2.2],[-18,-40.01,6,1.8,2.1],[18,-40.01,6,1.8,2.1]]){const It=d(Z,nt),yt=t.getSurfaceHeight(It.x,It.z),Gt=new S(new N(L,ft,Et),pt);Gt.position.set(It.x,yt+ft/2,It.z),Gt.rotation.y=-c,Gt.castShadow=!0,Gt.receiveShadow=!0,n.add(Gt);const Pt=new S(new N(L+.4,.25,Et+.5),Ut);if(Pt.position.set(It.x,yt+ft+.15,It.z),Pt.rotation.y=-c,n.add(Pt),e){const z=L/2,P=Et/2,j=[d(Z-z,nt-P),d(Z+z,nt-P),d(Z+z,nt+P),d(Z-z,nt+P)];let st=1/0,ht=-1/0,ct=1/0,Nt=-1/0;for(const wt of j)wt.x<st&&(st=wt.x),wt.x>ht&&(ht=wt.x),wt.z<ct&&(ct=wt.z),wt.z>Nt&&(Nt=wt.z);e.addBuilding({minX:st,maxX:ht,minZ:ct,maxZ:Nt,minY:yt-.5,maxY:yt+ft+.5,roofY:yt+ft+.5,points:j})}}return i.add(n),n}const Pn={minLat:49.08,maxLat:49.108,minLon:15.87,maxLon:15.915},n1="https://ags.cuzk.gov.cz/arcgis1/services/ORTOFOTO_WM/MapServer/WMSServer";function Sd(i,t){const{lon:e,lat:n}=wd(i,t),s=(e-Pn.minLon)/(Pn.maxLon-Pn.minLon),o=(n-Pn.minLat)/(Pn.maxLat-Pn.minLat),r=s>=0&&s<=1&&o>=0&&o<=1;return{u:Math.max(0,Math.min(1,s)),v:Math.max(0,Math.min(1,o)),inside:r}}async function i1(){const e=document.createElement("canvas");e.width=1024*4,e.height=1024*4;const n=e.getContext("2d"),s=(Pn.maxLat-Pn.minLat)/4,o=(Pn.maxLon-Pn.minLon)/4,r=[];for(let a=0;a<4;a++)for(let c=0;c<4;c++){const l=Pn.maxLat-a*s,h=l-s,d=Pn.minLon+c*o,p=d+o,u=`${n1}?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=0&STYLES=&CRS=EPSG:4326&BBOX=${h.toFixed(6)},${d.toFixed(6)},${l.toFixed(6)},${p.toFixed(6)}&WIDTH=1024&HEIGHT=1024&FORMAT=image/jpeg`;r.push(s1(u).then(g=>{n.drawImage(g,c*1024,a*1024,1024,1024)}))}try{await Promise.all(r);const a=new Ye(e);return a.colorSpace=ve,a.anisotropy=4,a.needsUpdate=!0,a}catch{return null}}function s1(i){return new Promise((t,e)=>{const n=new Image;n.crossOrigin="anonymous",n.onload=()=>t(n),n.onerror=()=>e(new Error("WMS image load failed")),n.src=i})}const uh={primary:{width:9,texType:"asphalt_marked",yOffset:.28},secondary:{width:7.5,texType:"asphalt_marked",yOffset:.26},tertiary:{width:6.5,texType:"asphalt_marked",yOffset:.24},residential:{width:5.2,texType:"asphalt_plain",yOffset:.22},living_street:{width:4.6,texType:"asphalt_plain",yOffset:.21},unclassified:{width:4.8,texType:"asphalt_plain",yOffset:.21},service:{width:3.6,texType:"asphalt_plain",yOffset:.19},track:{width:3,texType:"track",yOffset:.18},footway:{width:1.8,texType:"footway",yOffset:.16},path:{width:1.6,texType:"footway",yOffset:.16},cycleway:{width:2.2,texType:"track",yOffset:.18}},o1={ochre:"#e2a83b",terracotta:"#b84528",cream:"#f5ebd6",beige:"#e6d7b9",grey:"#94a3b8",gray:"#94a3b8",brown:"#7c4a2d",red:"#b91c1c",yellow:"#f4cf6b",orange:"#ea580c",white:"#f8fafc",black:"#1e293b",green:"#15803d",blue:"#1d4ed8"};async function r1(i,t,e){var w,E,I;let n=null,s="map.geojson";for(const D of["map.geojson","/map.geojson","game/dist/map.geojson","/game/dist/map.geojson","game/public/map.geojson","/game/public/map.geojson","export.geojson","/export.geojson"])try{const U=await fetch(D);if(U.ok){const B=await U.json();if((w=B==null?void 0:B.features)!=null&&w.length){n=B,s=D;break}}}catch{}if(!n)throw new Error("Nepodařilo se načíst map.geojson ani export.geojson");const o=[];for(const D of n.features){const U=D.properties||{},B=D.geometry;if((B==null?void 0:B.type)==="LineString"&&U.waterway&&((E=B.coordinates)==null?void 0:E.length)>=2){const k=U.waterway==="river",q=k?5.5:2.1,Y=k?3.2:2.2,at=k?1.45:.95,it=B.coordinates.map(([ot,rt])=>Ge(ot,rt)),Mt=[];let St=1/0,xt=-1/0,$=1/0,et=-1/0;for(let ot=0;ot<it.length;ot++){const rt=it[ot];if(rt.x<St&&(St=rt.x),rt.x>xt&&(xt=rt.x),rt.z<$&&($=rt.z),rt.z>et&&(et=rt.z),ot<it.length-1){const _t=it[ot+1],At=_t.x-rt.x,pt=_t.z-rt.z,Ut=At*At+pt*pt;Ut>1e-4&&Mt.push({ax:rt.x,az:rt.z,dx:At,dz:pt,lenSq:Ut})}}if(Mt.length>0){const ot=q+Y+2;o.push({minX:St-ot,maxX:xt+ot,minZ:$-ot,maxZ:et+ot,halfWidth:q,bankWidth:Y,depth:at,segs:Mt})}}}t.setWaterways(o);const r=new Map,a=new Map,c=[],l=new Map,h=[],d=[],p=[],u=[],g=[],x=new te,m=new te;let f=0,_=0,M=0,v=0;for(const D of n.features){const U=D.properties||{},B=D.geometry;if(!(!B||!B.coordinates)){if(B.type==="Polygon"&&U.building){if(D.id==="way/1053581828"||D.id==="way/1053581829")continue;const k=B.coordinates[0];if(!k||k.length<4)continue;const q=k.slice(0,-1).map(([ht,ct])=>Ge(ht,ct));if(D.id==="way/358381417")for(const ht of q)ht.x-=.25,ht.z+=1.1;const Y=sr(q),at=t.getHeight(Y.centerX,Y.centerZ),it=Px(D.id,U,{x:Y.centerX,z:Y.centerZ});let Mt=null;if(it==="od_rokyta"){const wt=-15.110000000000007,Bt=Math.hypot(-14.11,wt),oe=-wt/Bt,Ct=-14.11/Bt,Vt=5.74*oe+-50.87*Ct,Qt=l1(q,oe,Ct,Vt+1.8);Qt&&Qt.length>=3&&(Mt=Qt)}const St=d1(q),xt=Math.hypot(Y.centerX,Y.centerZ),$=Math.abs(Math.sin(Y.centerX*12.9898+Y.centerZ*78.233)*43758.5453)%1,et=it==="hotel_opera"?"hotel_opera":it==="radnice"?"radnice":f1(U,St,xt),ot=it==="zs_breziny"?12.8:it==="k_raji_405"?5.8:it==="radnice"?8.8:it==="stara_zbrojnice"?6.8:it==="od_rokyta"?8.6:it==="hotel_opera"?11.2:u1(U,et,St),rt=Mt||q,_t=Mt?sr(rt):Y,At=it==="kostel"?34:it==="zamek"?19.5:it==="nadrazi"?11.5:ot,pt=it&&it!=="zs_breziny"&&it!=="k_raji_405"&&it!=="radnice"&&it!=="stara_zbrojnice"&&it!=="od_rokyta"&&it!=="hotel_opera";if(it!=="zamek"&&e.addBuilding({minX:_t.minX,maxX:_t.maxX,minZ:_t.minZ,maxZ:_t.maxZ,points:rt,roofY:at+(it?At:ot),skipRoofBox:!!pt}),it){const ht=ch(q);if(x.add(Ix(it,Y,at,ht,e)),U.name){const ct=U.name.replace(/\s*\(ve výstavbě\)/i,""),Nt=it==="kostel"?at+51:at+34;m.add(mc(ct,ht.centerX,Nt,ht.centerZ))}if(v++,it!=="zs_breziny"&&it!=="k_raji_405"&&it!=="radnice"&&it!=="stara_zbrojnice"&&it!=="od_rokyta"&&it!=="hotel_opera")continue}const Ut=it==="zs_breziny"?h1(q,Ge(15.8898,49.09434).z):q;if(!Ut||Ut.length<3)continue;const Z=it==="hotel_opera"||it==="radnice"?new he(16777215):fh(U["building:colour"],p1(et,$)),nt=ht=>{if(!ht)return;pa(ht,Z);let ct=r.get(et);ct||(ct=[],r.set(et,ct)),ct.push(ht)};let L=at;for(const ht of Ut){const ct=t.getSurfaceHeight(ht.x,ht.z);ct<L&&(L=ct)}const Et=L-1.2;if(Mt){nt(ma(Mt,Et,at+3.4-Et,3.4)),nt(ma(q,at+3.4,ot+.5-3.4,ot-3.4));const ht=Math.hypot(-8.37-5.74,-65.98- -50.87),ct=new te,Nt=new G({color:13358561,roughness:.9,side:ye}),wt=new gn({color:16707722}),Bt=new S(new N(5.2,.25,ht+1.2),Nt);Bt.position.set((-8.37+5.74)/2-1.1,at+3.4,(-65.98+-50.87)/2+1),Bt.rotation.y=Math.atan2(-8.37-5.74,-65.98- -50.87),ct.add(Bt);for(const oe of[-.32,0,.32]){const Ct=new S(new N(1.1,.08,.35),wt);Ct.position.set(0,-.15,oe*ht),Bt.add(Ct)}i.add(ct)}else nt(ma(Ut,Et,at+ot-Et,ot));const ft=D.id==="way/358383658"?"flat":m1(U,et),It=ch(Ut),yt=St/Math.max(1,It.length*It.thickness),Gt=Ut.length>10||yt<.78,Pt=ft==="flat"||Gt,z=Math.min(3.6,Math.max(1.5,It.thickness*.24)),P=Pt?9741240:12076328,j=fh(U["roof:colour"],P);let st=null;if(Pt?st=((I=mh(Ut,at+ot))==null?void 0:I.toNonIndexed())||null:ft==="gabled"?st=g1(Ut,It,at+ot,z):st=x1(Ut,It,at+ot,z),st){if(Sd(Y.centerX,Y.centerZ).inside){const wt=st.clone();a1(wt),pa(wt,new he(16777215)),c.push(wt)}pa(st,j);const ct=Pt?"flat":"tile";let Nt=a.get(ct);Nt||(Nt=[],a.set(ct,Nt)),Nt.push(st)}U.name&&!it&&m.add(mc(U.name,Y.centerX,at+ot+6.5,Y.centerZ)),f++}else if(B.type==="LineString"&&U.highway){if(D.id==="way/1424222923"||D.id==="way/1424222924")continue;const k=uh[U.highway]||uh.residential,q=B.coordinates.map(([it,Mt])=>Ge(it,Mt));if(U.highway==="service"&&q.some(it=>it.x>=145&&it.x<=228&&it.z>=-32&&it.z<=42))continue;const Y=U.bridge==="yes"?.42:0,at=ph(q,k.width,k.yOffset+Y,t);if(at){let it=l.get(k.texType);it||(it=[],l.set(k.texType,it)),it.push(at),_++}if(["primary","secondary","tertiary","residential","unclassified"].includes(U.highway)){let it=0;for(let Mt=1;Mt<q.length;Mt++)it+=Math.hypot(q[Mt].x-q[Mt-1].x,q[Mt].z-q[Mt-1].z);it>=18&&h.push(q)}}else if(B.type==="LineString"&&U.waterway){const k=U.waterway==="river",q=k?11:4.2,Y=k?.62:.48,at=B.coordinates.map(([Mt,St])=>Ge(Mt,St)),it=ph(at,q,Y,t);it&&(d.push(it),p.push({pts:at,width:q}),M++)}else if(B.type==="Polygon"&&U.natural==="water"){const k=B.coordinates[0];if(k&&k.length>=4){const q=k.slice(0,-1).map(([Mt,St])=>Ge(Mt,St)),Y=sr(q),at=t.getSurfaceHeight(Y.centerX,Y.centerZ)+.22,it=mh(q,at);it&&(d.push(it),M++)}}else if(B.type==="Polygon"&&U.leisure==="park"){const k=B.coordinates[0];if(k&&k.length>=4){const q=k.slice(0,-1).map(([it,Mt])=>Ge(it,Mt)),Y=sr(q),at=c1(q,Y,.15,t);at&&(u.push(at),g.push(q))}}}}for(const[D,U]of r.entries()){const B=bs(U,!1);if(!B)continue;const k=new G({map:Ex(D),vertexColors:!0,roughness:.85,metalness:.04,side:ye}),q=new S(B,k);q.castShadow=!0,q.receiveShadow=!0,i.add(q)}const T=new te;for(const[D,U]of a.entries()){const B=bs(U,!1);if(!B)continue;const k=new G({map:Ui(D),vertexColors:!0,roughness:.78,metalness:.05,side:ye}),q=new S(B,k);q.castShadow=!0,q.receiveShadow=!0,T.add(q)}i.add(T);const b=new te;if(b.visible=!1,c.length>0){const D=bs(c,!1);if(D){const U=new G({color:16777215,roughness:.82,metalness:.04,side:ye}),B=new S(D,U);B.position.y=.03,B.castShadow=!0,B.receiveShadow=!0,b.add(B),i.add(b),i1().then(k=>{k&&(U.map=k,U.needsUpdate=!0,b.visible=!0)})}}const R=[];for(const[D,U]of l.entries()){const B=bs(U,!1);if(!B)continue;const k=D==="asphalt_marked",q=D==="asphalt_plain",Y=k?-4:q?-3:-2,at=new G({map:Tx(D),roughness:.9,metalness:.03,side:ye,polygonOffset:!0,polygonOffsetFactor:Y,polygonOffsetUnits:Y}),it=new S(B,at);it.receiveShadow=!0,it.renderOrder=k?4:q?3:2,i.add(it),R.push(it)}if(d.length>0){const D=bs(d,!1);if(D){const U=new G({color:165063,roughness:.2,metalness:.35,side:ye,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),B=new S(D,U);B.receiveShadow=!0,B.renderOrder=3,i.add(B)}}if(u.length>0){const D=bs(u,!1);if(D){const U=new G({color:1409085,roughness:.95,side:ye,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),B=new S(D,U);B.receiveShadow=!0,B.renderOrder=1,i.add(B)}}i.add(x),i.add(m);const{busRoute:C,findRoadPath:y}=v1(n);return{sourceName:s,buildingCount:f,roadCount:_,waterCount:M,landmarkCount:v,roadPaths:h,busRoute:C,findRoadPath:y,roadMeshes:R,roofMeshes:T.children,waterPaths:p,parkPolys:g,landmarkGroup:x,toggleOrtofotoRoofs:()=>b.children.length===0?!1:(b.visible=!b.visible,b.visible)}}function fh(i,t){if(!i||typeof i!="string")return new he(t);const e=i.trim().toLowerCase(),n=o1[e]||e;try{return new he(n)}catch{return new he(t)}}function pa(i,t){const e=i.attributes.position.count,n=new Float32Array(e*3);for(let s=0;s<e;s++)n[s*3]=t.r,n[s*3+1]=t.g,n[s*3+2]=t.b;i.setAttribute("color",new rn(n,3))}function a1(i){const t=i.attributes.position,e=new Float32Array(t.count*2);for(let n=0;n<t.count;n++){const{u:s,v:o}=Sd(t.getX(n),t.getZ(n));e[n*2]=s,e[n*2+1]=o}i.setAttribute("uv",new rn(e,2))}function c1(i,t,e,n){if(i.length<3)return null;const s=new zn;i.forEach((u,g)=>{g===0?s.moveTo(u.x,-u.z):s.lineTo(u.x,-u.z)}),s.closePath();const o=new is(s);o.rotateX(-Math.PI/2);const a=o.toNonIndexed().attributes.position;let c=[];for(let u=0;u<a.count;u+=3)c.push([{x:a.getX(u),z:a.getZ(u)},{x:a.getX(u+1),z:a.getZ(u+1)},{x:a.getX(u+2),z:a.getZ(u+2)}]);const l=3.5*3.5;for(let u=0;u<10;u++){const g=[];let x=!1;for(const[m,f,_]of c){const M=(f.x-m.x)**2+(f.z-m.z)**2,v=(_.x-f.x)**2+(_.z-f.z)**2,T=(m.x-_.x)**2+(m.z-_.z)**2;if(Math.max(M,v,T)<=l){g.push([m,f,_]);continue}if(x=!0,M>=v&&M>=T){const R={x:(m.x+f.x)*.5,z:(m.z+f.z)*.5};g.push([m,R,_],[R,f,_])}else if(v>=M&&v>=T){const R={x:(f.x+_.x)*.5,z:(f.z+_.z)*.5};g.push([m,f,R],[m,R,_])}else{const R={x:(_.x+m.x)*.5,z:(_.z+m.z)*.5};g.push([m,f,R],[R,f,_])}}if(c=g,!x)break}const h=new Float32Array(c.length*9),d=new Float32Array(c.length*6);for(let u=0;u<c.length;u++){const[g,x,m]=c[u],f=n.getSurfaceHeight(g.x,g.z)+e,_=n.getSurfaceHeight(x.x,x.z)+e,M=n.getSurfaceHeight(m.x,m.z)+e,v=u*9;h[v]=g.x,h[v+1]=f,h[v+2]=g.z,h[v+3]=x.x,h[v+4]=_,h[v+5]=x.z,h[v+6]=m.x,h[v+7]=M,h[v+8]=m.z}const p=new Re;return p.setAttribute("position",new rn(h,3)),p.setAttribute("uv",new rn(d,2)),p.computeVertexNormals(),p}function l1(i,t,e,n){const s=[];for(let o=0;o<i.length;o++){const r=i[o],a=i[(o+1)%i.length],c=r.x*t+r.z*e,l=a.x*t+a.z*e,h=c>=n,d=l>=n;if(h&&d)s.push(a);else if(h&&!d){const p=(n-c)/(l-c||1e-9);s.push({x:r.x+p*(a.x-r.x),z:r.z+p*(a.z-r.z)})}else if(!h&&d){const p=(n-c)/(l-c||1e-9);s.push({x:r.x+p*(a.x-r.x),z:r.z+p*(a.z-r.z)}),s.push(a)}}return s}function h1(i,t){const e=[];for(let n=0;n<i.length;n++){const s=i[n],o=i[(n+1)%i.length],r=s.z>=t,a=o.z>=t;if(r&&a)e.push(o);else if(r&&!a){const c=(t-s.z)/(o.z-s.z);e.push({x:s.x+c*(o.x-s.x),z:t})}else if(!r&&a){const c=(t-s.z)/(o.z-s.z);e.push({x:s.x+c*(o.x-s.x),z:t}),e.push(o)}}return e}function d1(i){let t=0;for(let e=0;e<i.length;e++){const n=i[e],s=i[(e+1)%i.length];t+=n.x*s.z-s.x*n.z}return Math.abs(t)*.5}function u1(i,t,e){if(i.height){const n=parseFloat(String(i.height).replace(",","."));if(!Number.isNaN(n)&&n>1)return n}if(i["building:levels"]){const n=parseFloat(i["building:levels"]);if(!Number.isNaN(n)&&n>0)return n*3.2}switch(t){case"apartments":return 12.8;case"industrial":return e>900?8.2:6.8;case"garage":return 2.8;case"historic":return 8.8;case"commercial":return 7.2;default:return e>160?6.6:5.4}}function f1(i,t,e){switch(i.building){case"apartments":return"apartments";case"industrial":case"warehouse":return"industrial";case"garage":case"garages":case"shed":return"garage";case"commercial":case"retail":return"commercial";case"school":case"public":case"civic":return"historic"}return t<55?"garage":t>450&&e>340?"industrial":e<320&&t>=80?"historic":"house"}function p1(i,t=.5){const e=n=>n[Math.floor(t*n.length)%n.length];switch(i){case"historic":return e([16177292,15984072,14870768,16108455,16377759]);case"apartments":return e([14410732,15067115,16639626,13761253]);case"industrial":return e([9741240,7893356,11051678]);case"garage":return e([14078929,13358561,15197668]);case"commercial":return e([16708551,16639626,14742270]);default:return e([16116694,16710119,16638664,14871785,15394025,15979957])}}function m1(i,t){const e=(i["roof:shape"]||"").toLowerCase();if(e==="flat")return"flat";if(e==="gabled"||e==="half-hipped")return"gabled";if(e==="hipped"||e==="pyramidal")return"hipped";switch(t){case"industrial":case"garage":return"flat";case"historic":case"commercial":case"apartments":return"hipped";default:return"gabled"}}function ma(i,t,e,n=e){if(i.length<3)return null;const s=[],o=[],r=[],a=Math.max(3.2,Math.round(n/3.2)*3.2),c=a-e;let l=0;for(let d=0;d<i.length;d++){const p=i[d],u=i[(d+1)%i.length],g=Math.hypot(u.x-p.x,u.z-p.z);if(g<.05)continue;const x=s.length/3;s.push(p.x,t,p.z,u.x,t,u.z,u.x,t+e,u.z,p.x,t+e,p.z),o.push(0,c,g,c,g,a,0,a),r.push(x,x+1,x+2),r.push(x,x+2,x+3),l+=4}if(l===0)return null;const h=new Re;return h.setAttribute("position",new ae(s,3)),h.setAttribute("uv",new ae(o,2)),h.setIndex(r),h.computeVertexNormals(),h}function g1(i,t,e,n){if(i.length<3)return null;const s=e+n,o=t.centerX,r=t.centerZ,a=Math.cos(t.angle),c=-Math.sin(t.angle),l=Math.max(.2,t.length*.5-.25),h={x:o-a*l,z:r-c*l},d={x:o+a*l,z:r+c*l},p=m=>{const f=(m.x-h.x)**2+(m.z-h.z)**2,_=(m.x-d.x)**2+(m.z-d.z)**2;return f<=_?h:d},u=[],g=[];for(let m=0;m<i.length;m++){const f=i[m],_=i[(m+1)%i.length],M=p(f),v=p(_),T=Math.hypot(_.x-f.x,_.z-f.z);M===v?(u.push(f.x,e,f.z,_.x,e,_.z,M.x,s,M.z),g.push(0,0,T,0,T*.5,n*1.4)):(u.push(f.x,e,f.z,_.x,e,_.z,v.x,s,v.z,f.x,e,f.z,v.x,s,v.z,M.x,s,M.z),g.push(0,0,T,0,T,n*1.4,0,0,T,n*1.4,0,n*1.4))}const x=new Re;return x.setAttribute("position",new ae(u,3)),x.setAttribute("uv",new ae(g,2)),x.computeVertexNormals(),x}function x1(i,t,e,n){if(i.length<3)return null;const s=e+n,o=t.centerX,r=t.centerZ,a=Math.cos(t.angle),c=-Math.sin(t.angle),l=t.length/Math.max(1,t.thickness),h=[],d=[];if(l>1.35){const u=Math.max(.4,(t.length-t.thickness*.72)*.5),g={x:o-a*u,z:r-c*u},x={x:o+a*u,z:r+c*u},m=f=>{const _=(f.x-g.x)**2+(f.z-g.z)**2,M=(f.x-x.x)**2+(f.z-x.z)**2;return _<=M?g:x};for(let f=0;f<i.length;f++){const _=i[f],M=i[(f+1)%i.length],v=m(_),T=m(M),b=Math.hypot(M.x-_.x,M.z-_.z);v===T?(h.push(_.x,e,_.z,M.x,e,M.z,v.x,s,v.z),d.push(0,0,b,0,b*.5,n*1.4)):(h.push(_.x,e,_.z,M.x,e,M.z,T.x,s,T.z,_.x,e,_.z,T.x,s,T.z,v.x,s,v.z),d.push(0,0,b,0,b,n*1.4,0,0,b,n*1.4,0,n*1.4))}}else for(let u=0;u<i.length;u++){const g=i[u],x=i[(u+1)%i.length],m=Math.hypot(x.x-g.x,x.z-g.z);h.push(g.x,e,g.z,x.x,e,x.z,o,s,r),d.push(0,0,m,0,m*.5,n*1.4)}const p=new Re;return p.setAttribute("position",new ae(h,3)),p.setAttribute("uv",new ae(d,2)),p.computeVertexNormals(),p}function _1(i,t=8){if(i.length<2)return i;const e=[i[0]];for(let n=1;n<i.length;n++){const s=i[n-1],o=i[n],r=o.x-s.x,a=o.z-s.z,c=Math.hypot(r,a);if(c>t){const l=Math.ceil(c/t);for(let h=1;h<l;h++){const d=h/l;e.push({x:s.x+r*d,z:s.z+a*d})}}e.push(o)}return e}function ph(i,t,e,n){if(i.length<2)return null;const s=_1(i,3),o=t/2,r=[],a=[],c=[],l=(x,m)=>{const f=m.x-x.x,_=m.z-x.z,M=Math.hypot(f,_)||1;return{tx:f/M,tz:_/M,nx:-_/M,nz:f/M}};let h=0;for(let x=0;x<s.length;x++){const m=s[x];x>0&&(h+=Math.hypot(m.x-s[x-1].x,m.z-s[x-1].z));let f,_,M=1;if(x===0){const I=l(m,s[1]);f=I.nx,_=I.nz}else if(x===s.length-1){const I=l(s[x-1],m);f=I.nx,_=I.nz}else{const I=l(s[x-1],m),D=l(m,s[x+1]);let U=I.nx+D.nx,B=I.nz+D.nz;const k=Math.hypot(U,B);if(k<1e-4)f=I.nx,_=I.nz;else{U/=k,B/=k;const q=Math.max(.55,U*I.nx+B*I.nz);f=U,_=B,M=1/q}}const v=o*M,T=m.x+f*v,b=m.z+_*v,R=m.x-f*v,C=m.z-_*v,y=n.getSurfaceHeight(m.x,m.z),w=Math.max(n.getSurfaceHeight(T,b),y)+e,E=Math.max(n.getSurfaceHeight(R,C),y)+e;if(r.push(T,w,b,R,E,C),a.push(0,h,1,h),x<s.length-1){const I=x*2;c.push(I,I+1,I+2),c.push(I+1,I+3,I+2)}}const d=(x,m,f)=>{const _=r.length/3,M=n.getSurfaceHeight(x.x,x.z)+e;r.push(x.x,M,x.z),a.push(.5,0);const v=Math.atan2(f,m),T=8;for(let b=0;b<=T;b++){const R=v-Math.PI/2+b/T*Math.PI,C=x.x+Math.cos(R)*o,y=x.z+Math.sin(R)*o,w=Math.max(n.getSurfaceHeight(C,y),n.getSurfaceHeight(x.x,x.z))+e;r.push(C,w,y),a.push(b/T,0),b>0&&c.push(_,_+b,_+b+1)}},p=l(s[0],s[1]);d(s[0],-p.tx,-p.tz);const u=l(s[s.length-2],s[s.length-1]);d(s[s.length-1],u.tx,u.tz);const g=new Re;return g.setAttribute("position",new ae(r,3)),g.setAttribute("uv",new ae(a,2)),g.setIndex(c),g.computeVertexNormals(),g}function mh(i,t){if(i.length<3)return null;const e=new zn;i.forEach((s,o)=>{o===0?e.moveTo(s.x,-s.z):e.lineTo(s.x,-s.z)}),e.closePath();const n=new is(e);return n.rotateX(-Math.PI/2),n.translate(0,t,0),n}function v1(i){var d,p;const t=new Set(["primary","secondary","tertiary","residential","unclassified","service"]),e=[],n=[],s=new Map,o=2.5,r=u=>{const g=Math.round(u.x/o),x=Math.round(u.z/o);for(let M=-1;M<=1;M++)for(let v=-1;v<=1;v++){const T=s.get(`${g+M},${x+v}`);if(T){for(const b of T)if(Math.hypot(e[b].x-u.x,e[b].z-u.z)<2)return b}}const m=e.length;e.push({x:u.x,z:u.z}),n.push([]);const f=`${g},${x}`;let _=s.get(f);return _||(_=[],s.set(f,_)),_.push(m),m};for(const u of i.features)if(((d=u.geometry)==null?void 0:d.type)==="LineString"&&t.has((p=u.properties)==null?void 0:p.highway)){const g=u.geometry.coordinates.map(([x,m])=>Ge(x,m));for(let x=0;x<g.length-1;x++){const m=r(g[x]),f=r(g[x+1]);if(m===f)continue;const _=Math.hypot(e[m].x-e[f].x,e[m].z-e[f].z);n[m].push({to:f,d:_}),n[f].push({to:m,d:_})}}const a=(u,g)=>{let x=0,m=1/0;for(let f=0;f<e.length;f++){const _=Math.hypot(e[f].x-u,e[f].z-g);_<m&&(m=_,x=f)}return x},c=(u,g)=>{const x=new Float64Array(e.length);x.fill(1/0);const m=new Int32Array(e.length);m.fill(-1),x[u]=0;const f=[{u,d:0}];for(;f.length>0;){const M=f[0],v=f.pop();if(f.length>0){f[0]=v;let b=0;const R=f.length;for(;;){let C=b;const y=b*2+1,w=b*2+2;if(y<R&&f[y].d<f[C].d&&(C=y),w<R&&f[w].d<f[C].d&&(C=w),C===b)break;const E=f[b];f[b]=f[C],f[C]=E,b=C}}const T=M.u;if(!(M.d>x[T])){if(T===g)break;for(const b of n[T]){const R=x[T]+b.d;if(R<x[b.to]){x[b.to]=R,m[b.to]=T,f.push({u:b.to,d:R});let C=f.length-1;for(;C>0;){const y=C-1>>1;if(f[y].d<=f[C].d)break;const w=f[y];f[y]=f[C],f[C]=w,C=y}}}}}if(x[g]===1/0)return[];const _=[];for(let M=g;M!==-1;M=m[M])_.push(M);return _.reverse()},l=(u,g,x,m)=>{if(e.length<2)return[];const f=a(u,g),_=a(x,m);return c(f,_).map(v=>({...e[v]}))};let h=[];if(e.length>=2){const u=a(-1917,2126),g=a(-71.1,-227.1),x=a(-1231,-1881),m=c(u,g),f=c(g,x);h=[...m,...f.slice(1)].map(_=>({...e[_]}))}return{busRoute:h,findRoadPath:l}}function M1(i,t,e=null){const n=new te,s=[{x:105,z:37.5},{x:136,z:35.5},{x:147,z:37.5},{x:175,z:51.5},{x:179,z:65},{x:175,z:82},{x:162,z:80},{x:158,z:62},{x:138,z:53},{x:130,z:52},{x:107,z:52.5}],o=s.map(F=>F.x),r=s.map(F=>F.z);t.setMoatZones([{minX:Math.min(...o)-1,maxX:Math.max(...o)+1,minZ:Math.min(...r)-1,maxZ:Math.max(...r)+1,pts:s,rampWidth:2.6,depth:3.6}]);const a=new G({color:1793568,roughness:.9}),c=new G({color:3046706,roughness:.85}),l=new G({color:14668723,roughness:.95,side:ye,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),h=new G({color:13358561,roughness:.75}),d=new G({color:959977,roughness:.15,metalness:.3}),p=new G({color:6045747,roughness:.9}),u=new G({color:2255658,roughness:.88}),g=[],x=[],m=(F,O,V,tt,lt=0,dt=.9)=>{const Xt=t.getSurfaceHeight(F,O);g.push({x:F,y:Xt,z:O,w:V,h:dt,d:tt,rotY:lt})},f=[],_=(F,O,V,tt,lt=0)=>{const dt=Math.cos(-lt),Xt=Math.sin(-lt),zt=-Xt,Lt=dt,A=V*.5,H=tt*.5,K=Math.max(1,Math.ceil(V/8)),J=[],X=[];for(let bt=0;bt<=K;bt++){const Tt=-A+V*bt/K,Ft=F+dt*Tt,Yt=O+Xt*Tt,Ot=Ft+zt*H,Jt=Yt+Lt*H,se=Ft-zt*H,ie=Yt-Lt*H,ue=t.getSurfaceHeight(Ft,Yt),ne=Math.max(t.getSurfaceHeight(Ot,Jt),ue)+.19,qt=Math.max(t.getSurfaceHeight(se,ie),ue)+.19;if(J.push(Ot,ne,Jt,se,qt,ie),bt<K){const ke=bt*2;X.push(ke,ke+1,ke+2),X.push(ke+1,ke+3,ke+2)}}const gt=new Re;gt.setAttribute("position",new ae(J,3)),gt.setIndex(X),gt.computeVertexNormals();const Rt=new S(gt,l);Rt.receiveShadow=!0,Rt.renderOrder=4,n.add(Rt),f.push(Rt)},M=new G({color:1409085,roughness:.95,side:ye,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),v=new an(90,56,24,16);v.rotateX(-Math.PI/2);const T=v.attributes.position,b={x:125.87,z:85.97},R=-.2888,C=Math.cos(R),y=Math.sin(R);for(let F=0;F<T.count;F++){const O=T.getX(F),V=T.getZ(F)+24,tt=b.x+O*C+V*y,lt=b.z-O*y+V*C;T.setXYZ(F,tt,t.getSurfaceHeight(tt,lt)+.11,lt)}v.computeVertexNormals();const w=new S(v,M);w.receiveShadow=!0,w.renderOrder=1,n.add(w);const E=(F,O={},V=1.5,tt=1.6,lt=4.6)=>{const dt=F.reduce((A,H)=>A+H.x,0)/F.length,Xt=F.reduce((A,H)=>A+H.z,0)/F.length,zt=A=>{const H=dt-A.x,K=Xt-A.z,J=Math.hypot(H,K)||1;return{x:A.x+H/J*V,z:A.z+K/J*V}},Lt=F.map(zt);for(let A=0;A<Lt.length;A++){const H=Lt[A],K=Lt[(A+1)%Lt.length],J=K.x-H.x,X=K.z-H.z,gt=Math.hypot(J,X),Rt=-Math.atan2(X,J),bt=O[A];if(bt){const Tt=J/(gt||1),Ft=X/(gt||1),Yt=1.75,Ot=Math.max(Yt+.5,Math.min(gt-Yt-.5,(bt.x-H.x)*Tt+(bt.z-H.z)*Ft)),Jt=Ot-Yt,se=H.x+Tt*(Jt*.5),ie=H.z+Ft*(Jt*.5);m(se,ie,Jt+tt*.25,tt,Rt,lt);const ue=gt-(Ot+Yt),ne=K.x-Tt*(ue*.5),qt=K.z-Ft*(ue*.5);m(ne,qt,ue+tt*.25,tt,Rt,lt)}else{const Tt=(H.x+K.x)*.5,Ft=(H.z+K.z)*.5;m(Tt,Ft,gt+tt*.6,tt,Rt,lt)}}};E([{x:36.92,z:119.4},{x:73.69,z:129.62},{x:64.09,z:163.91},{x:27.36,z:153.54}],{1:{x:68.46,z:148.43},3:{x:31.69,z:138.21}}),E([{x:153.56,z:152.95},{x:180.4,z:160.6},{x:171.34,z:195.14},{x:144.74,z:187.66}],{1:{x:175.4,z:179.64},3:{x:148.75,z:171.91}});const I=Ge(15.8919804,49.0930655),D=t.getSurfaceHeight(I.x,I.z),U=new S(new Ht(5.3,5.6,.75,28),h);U.position.set(I.x,D+.375,I.z),U.castShadow=!0,U.receiveShadow=!0,n.add(U);const B=new S(new Ht(4.7,4.7,.78,28),d);B.position.set(I.x,D+.39,I.z),n.add(B);const k=new S(new Ht(.45,.6,1.8,12),h);if(k.position.set(I.x,D+.9,I.z),k.castShadow=!0,n.add(k),e){const F=[];for(let O=0;O<12;O++){const V=O/12*Math.PI*2;F.push({x:I.x+Math.cos(V)*5.6,z:I.z+Math.sin(V)*5.6})}e.addBuilding({minX:I.x-5.6,maxX:I.x+5.6,minZ:I.z-5.6,maxZ:I.z+5.6,roofY:D+2.4,points:F})}const q=.27,Y=Math.cos(q),at=Math.sin(q),it=(F,O,V,tt)=>({x:F+V*Y-tt*at,z:O+V*at+tt*Y}),Mt=8.45,St=(F,O,V,tt,lt,dt,Xt=.4)=>{const zt=Math.hypot(lt-V,dt-tt),Lt=Math.max(1,Math.ceil(zt/1.2));for(let A=0;A<Lt;A++){const H=(A+.5)/Lt,K=V+(lt-V)*H,J=tt+(dt-tt)*H,X=it(F,O,K,J);if(Math.hypot(X.x-I.x,X.z-I.z)<Mt)continue;const gt=Math.atan2(dt-tt,lt-V);m(X.x,X.z,zt/Lt+.08,Xt,-q-gt,.54)}},xt=(F,O,V,tt,lt,dt,Xt=.42,zt=!0)=>{const A=Math.abs(lt-tt)*V/dt+.08;for(let H=0;H<dt;H++){const K=tt+(lt-tt)*(H+.5)/dt,J=F+Math.cos(K)*V,X=O+Math.sin(K)*V;zt&&Math.hypot(J-I.x,X-I.z)<Mt||m(J,X,A,Xt,Math.PI/2-K,.54)}},$=.28,et=[{cx:100.5,cz:144.2,w:15,d:17,arcStart:q+Math.PI+$,arcEnd:q+Math.PI*1.5-$},{cx:122.2,cz:150.4,w:15,d:17,arcStart:q+Math.PI*1.5+$,arcEnd:q+Math.PI*2-$},{cx:115.6,cz:173.8,w:15,d:17,arcStart:q+$,arcEnd:q+Math.PI*.5-$},{cx:93.8,cz:167.4,w:15,d:17,arcStart:q+Math.PI*.5+$,arcEnd:q+Math.PI-$}];for(const F of et)xt(I.x,I.z,8.6,F.arcStart,F.arcEnd,10,.44,!1);for(const F of et){const O=F.w*.5,V=F.d*.5;St(F.cx,F.cz,-O,-V,O,-V,.44),St(F.cx,F.cz,-O,V,O,V,.44),St(F.cx,F.cz,-O,-V,-O,V,.44),St(F.cx,F.cz,O,-V,O,V,.44);const tt=O*.68,lt=V*.68;St(F.cx,F.cz,-tt,-lt,-1.3,-lt,.36),St(F.cx,F.cz,1.3,-lt,tt,-lt,.36),St(F.cx,F.cz,-tt,lt,-1.3,lt,.36),St(F.cx,F.cz,1.3,lt,tt,lt,.36),St(F.cx,F.cz,-tt,-lt,-tt,-1.4,.36),St(F.cx,F.cz,-tt,1.4,-tt,lt,.36),St(F.cx,F.cz,tt,-lt,tt,-1.4,.36),St(F.cx,F.cz,tt,1.4,tt,lt,.36);const dt=it(F.cx,F.cz,0,0);xt(dt.x,dt.z,2.2,0,Math.PI*2,14,.36,!0),xt(dt.x,dt.z,.85,0,Math.PI*2,8,.34,!0);for(const[Xt,zt]of[[-O*.42,-V*.42],[O*.42,-V*.42],[-O*.42,V*.42],[O*.42,V*.42]]){const Lt=it(F.cx,F.cz,Xt,zt);xt(Lt.x,Lt.z,1.55,0,Math.PI*1.55,8,.34,!0)}St(F.cx,F.cz,-O*.88,0,-2.3,0,.36),St(F.cx,F.cz,2.3,0,O*.88,0,.36),St(F.cx,F.cz,0,-V*.88,0,-2.3,.36),St(F.cx,F.cz,0,2.3,0,V*.88,.36)}const ot=new Oe(.68,10,8),rt=[[85.2,132.5],[83.6,138.8],[82,145.2],[80.4,151.5],[79.2,157.5],[77.6,163.8],[76,170.2],[88.8,133.5],[87.2,139.8],[85.6,146.2],[82.8,158.5],[81.2,164.8],[79.6,171.2],[136.5,146.5],[134.9,152.8],[133.3,159.2],[131.8,169.5],[130.2,175.8],[128.6,182.2],[140.2,147.5],[138.6,153.8],[137,160.2],[135.4,170.5],[133.8,176.8],[132.2,183.2]],_t=new Ss(ot,c,rt.length);_t.castShadow=!0,_t.receiveShadow=!0;const At=new $e;rt.forEach(([F,O],V)=>{const tt=t.getSurfaceHeight(F,O);At.position.set(F,tt+.36,O),At.scale.set(1,.62,1),At.updateMatrix(),_t.setMatrixAt(V,At.matrix)}),_t.instanceMatrix.needsUpdate=!0,n.add(_t);const pt=Ge(15.8890079,49.0917934);t.getSurfaceHeight(pt.x,pt.z);const Ut=new vo(6.4,13.5,48,2);Ut.rotateX(-Math.PI/2);const Z=Ut.attributes.position;for(let F=0;F<Z.count;F++){const O=pt.x+Z.getX(F),V=pt.z+Z.getZ(F);Z.setY(F,t.getSurfaceHeight(O,V)+.2)}Ut.computeVertexNormals();const nt=new S(Ut,l);nt.position.set(pt.x,0,pt.z),nt.receiveShadow=!0,nt.renderOrder=4,n.add(nt),f.push(nt);const L=6.5,Et=24,ft=2*Math.PI*L/Et+.25;for(let F=0;F<Et;F++){const O=F/Et*Math.PI*2,V=pt.x+Math.cos(O)*L,tt=pt.z+Math.sin(O)*L;m(V,tt,ft,1.2,Math.PI/2-O,1.35)}const It=[{angle:-2.731,len:167},{angle:-2.133,len:123},{angle:-1.39,len:142},{angle:-.49,len:135},{angle:2.684,len:109}];for(const F of It){const O=Math.cos(F.angle),V=Math.sin(F.angle),tt=13,lt=(tt+F.len)/2,dt=F.len-tt,Xt=pt.x+O*lt,zt=pt.z+V*lt;_(Xt,zt,dt,3.4,-F.angle);const Lt=-V,A=O;for(const H of[-1,1])for(let K=tt+8;K<F.len-13;K+=11){const J=pt.x+O*K+Lt*H*4.5,X=pt.z+V*K+A*H*4.5;x.push({x:J,y:t.getSurfaceHeight(J,X),z:X,scale:.85+Math.abs(Math.sin(K+F.angle))*.45})}}const yt=[[-4.3,186.9],[-6.2,208.1],[-5.3,217.4],[6.2,240.2],[12.6,253.7],[18.3,280.2],[21.7,301.9],[22.9,323.7],[20,335.3],[16.9,343],[7.2,358.9],[-.5,370],[-11.4,379.8],[-31.5,396.1],[-47.1,407.8],[-63.9,418.3],[-79.4,427.9],[-92.2,434.2],[-113.4,443.7],[-122.1,445.3],[-135.4,442.4],[-160.1,436.5],[-163.9,432],[-181,400.8],[-206.4,349.3],[-261.7,234.7],[-174.5,197.1],[-130.4,178.1],[-83.3,161.7],[-4.3,186.9]];for(let F=0;F<yt.length-1;F++){const[O,V]=yt[F],[tt,lt]=yt[F+1],dt=tt-O,Xt=lt-V,zt=Math.hypot(dt,Xt),Lt=Math.max(1,Math.floor(zt/14));for(let A=0;A<Lt;A++){const H=(A+.5)/Lt,K=O+dt*H,J=V+Xt*H,X=pt.x-K,gt=pt.z-J,Rt=Math.hypot(X,gt)||1,bt=K+X/Rt*3.6,Tt=J+gt/Rt*3.6;x.push({x:bt,y:t.getSurfaceHeight(bt,Tt),z:Tt,scale:.9+Math.abs(Math.sin(bt*.1+Tt*.1))*.35})}}if(g.length>0){const F=new N(1,1,1),O=new Ss(F,a,g.length);O.castShadow=!0,O.receiveShadow=!0;const V=new $e;if(g.forEach((tt,lt)=>{V.position.set(tt.x,tt.y+tt.h/2,tt.z),V.rotation.set(0,tt.rotY,0),V.scale.set(tt.w,tt.h,tt.d),V.updateMatrix(),O.setMatrixAt(lt,V.matrix)}),O.instanceMatrix.needsUpdate=!0,n.add(O),e)for(const tt of g){const lt=tt.w*.5,dt=tt.d*.5,Xt=Math.cos(tt.rotY),zt=Math.sin(tt.rotY),Lt=[[-lt,-dt],[lt,-dt],[lt,dt],[-lt,dt]].map(([K,J])=>({x:tt.x+K*Xt+J*zt,z:tt.z-K*zt+J*Xt})),A=Lt.map(K=>K.x),H=Lt.map(K=>K.z);e.addBuilding({minX:Math.min(...A),maxX:Math.max(...A),minZ:Math.min(...H),maxZ:Math.max(...H),roofY:tt.y+tt.h*.5,points:Lt})}}if(x.length>0){const F=new Ht(.22,.32,3,7),O=new qn(2.3,1),V=new Ss(F,p,x.length),tt=new Ss(O,u,x.length);V.castShadow=!0,tt.castShadow=!0,tt.receiveShadow=!0;const lt=new $e;if(x.forEach((dt,Xt)=>{lt.position.set(dt.x,dt.y+1.5*dt.scale,dt.z),lt.rotation.set(0,Xt*.7,0),lt.scale.setScalar(dt.scale),lt.updateMatrix(),V.setMatrixAt(Xt,lt.matrix),lt.position.set(dt.x,dt.y+4*dt.scale,dt.z),lt.scale.set(dt.scale,dt.scale*1.15,dt.scale),lt.updateMatrix(),tt.setMatrixAt(Xt,lt.matrix)}),V.instanceMatrix.needsUpdate=!0,tt.instanceMatrix.needsUpdate=!0,n.add(V),n.add(tt),e)for(const dt of x){const Xt=.35*dt.scale;e.addBuilding({minX:dt.x-Xt,maxX:dt.x+Xt,minZ:dt.z-Xt,maxZ:dt.z+Xt,roofY:dt.y+5.5*dt.scale})}}const Gt=new G({color:12366755,roughness:.9}),Pt=new G({color:7893356,roughness:.85}),z=4,P=.7,j=[{h:z,pts:[{x:-271.3,z:233.4},{x:-166.3,z:442},{x:-151.2,z:472.1},{x:-135.7,z:479.2},{x:-1.6,z:389.8},{x:33.3,z:365.4},{x:39,z:365.7},{x:44.6,z:372.9},{x:133.86,z:303.74}]},{h:z,pts:[{x:136.51,z:301.62},{x:180.1,z:265.8},{x:184.9,z:240.3},{x:187.2,z:236.2}]},{h:z,pts:[{x:190.9,z:226.6},{x:190.6,z:217},{x:185.3,z:210.3},{x:189.5,z:158.3}]},{h:z,pts:[{x:189.6,z:153},{x:189.7,z:129.7}]},{h:z,pts:[{x:189.7,z:127.1},{x:189.6,z:121.1},{x:187.9,z:98.7},{x:185.1,z:81.1},{x:181.3,z:64.1},{x:179,z:54.9},{x:176.5,z:50.3},{x:174.9,z:49.1},{x:147.8,z:36},{x:145.2,z:33.2}]},{h:2,pts:[{x:138.5,z:31.2},{x:131.5,z:31.8},{x:125.6,z:32},{x:103.8,z:34.7},{x:94.6,z:25},{x:91,z:27.5},{x:87.8,z:29.5},{x:55.5,z:48},{x:49.5,z:51.5},{x:64.5,z:62.5}]},{h:4.5,pts:[{x:74.5,z:107.5,h:4.5},{x:27.5,z:107.5,h:4.5},{x:18.5,z:107.8,h:4.5},{x:.5,z:104.2,h:4},{x:-5.5,z:102.6,h:3.6},{x:-22.2,z:97.6,h:3.4},{x:-30.5,z:95.6,h:3.2},{x:-37.2,z:92.8,h:3.2},{x:-45.2,z:90,h:3},{x:-55,z:80.5,h:3},{x:-65.5,z:73.8,h:3},{x:-83.5,z:56.5,h:2.8},{x:-91.5,z:68,h:2},{x:-101,z:82,h:1.2},{x:-110.5,z:96,h:.35}]}],st=[];if(j.forEach(({h:F,pts:O})=>{for(let V=0;V<O.length-1;V++){const tt=O[V],lt=O[V+1],dt=tt.h??F,Xt=lt.h??F,zt=lt.x-tt.x,Lt=lt.z-tt.z,A=Math.hypot(zt,Lt),H=Math.abs(dt-Xt)>.05?4:12,K=Math.max(1,Math.ceil(A/H)),J=-Math.atan2(Lt,zt);for(let X=0;X<K;X++){const gt=X/K,Rt=(X+1)/K,bt=(gt+Rt)*.5,Tt=tt.x+zt*gt,Ft=tt.z+Lt*gt,Yt=tt.x+zt*Rt,Ot=tt.z+Lt*Rt,Jt=(Tt+Yt)*.5,se=(Ft+Ot)*.5,ie=Math.hypot(Yt-Tt,Ot-Ft)+.15,ue=t.getSurfaceHeight(Jt,se),ne=t.getMoatCarve?t.getMoatCarve(Jt,se):0,qt=ue,pe=dt+(Xt-dt)*bt+ne;if(st.push({x:Jt,y:qt,z:se,len:ie,rotY:J,h:pe}),e){const Pe=P*.5,_e=-Math.sin(-J)*Pe,we=Math.cos(-J)*Pe,xe=[{x:Tt+_e,z:Ft+we},{x:Yt+_e,z:Ot+we},{x:Yt-_e,z:Ot-we},{x:Tt-_e,z:Ft-we}];e.addBuilding({minX:Math.min(Tt,Yt)-Pe,maxX:Math.max(Tt,Yt)+Pe,minZ:Math.min(Ft,Ot)-Pe,maxZ:Math.max(Ft,Ot)+Pe,roofY:qt+pe,points:xe})}}}}),st.length>0){const F=new N(1,1,1),O=new Ss(F,Gt,st.length),V=new Ss(F,Pt,st.length);O.castShadow=!0,O.receiveShadow=!0,V.castShadow=!0,V.receiveShadow=!0;const tt=new $e,lt=8;st.forEach((dt,Xt)=>{const zt=dt.h,Lt=zt+lt;tt.position.set(dt.x,dt.y+(zt-lt)*.5-.1,dt.z),tt.rotation.set(0,dt.rotY,0),tt.scale.set(dt.len,Lt,P),tt.updateMatrix(),O.setMatrixAt(Xt,tt.matrix),tt.position.set(dt.x,dt.y+zt-.04,dt.z),tt.scale.set(dt.len+.04,.18,P+.16),tt.updateMatrix(),V.setMatrixAt(Xt,tt.matrix)}),O.instanceMatrix.needsUpdate=!0,V.instanceMatrix.needsUpdate=!0,n.add(O),n.add(V)}const ht=[[{x:103.5,z:35.5},{x:94.5,z:26.5},{x:56.5,z:48.5},{x:65.5,z:61.5},{x:84,z:62},{x:99,z:50}]];for(const F of ht){const O=new zn;F.forEach((dt,Xt)=>{Xt===0?O.moveTo(dt.x,-dt.z):O.lineTo(dt.x,-dt.z)}),O.closePath();const V=new is(O);V.rotateX(-Math.PI/2);const tt=V.attributes.position;for(let dt=0;dt<tt.count;dt++){const Xt=tt.getX(dt),zt=tt.getZ(dt);tt.setY(dt,t.getSurfaceHeight(Xt,zt)+.12)}V.computeVertexNormals();const lt=new S(V,M);lt.receiveShadow=!0,lt.renderOrder=1,n.add(lt)}const ct=[[92,33.5,1.15],[84,38,1.05],[76.5,43.5,1.2],[69,49.5,.95],[88,45,1],[79.5,52,1.1]];for(const[F,O,V]of ct){const tt=t.getSurfaceHeight(F,O),lt=new S(new Ht(.2*V,.3*V,2.8*V,7),p);lt.position.set(F,tt+1.4*V,O),lt.castShadow=!0,n.add(lt);const dt=new S(new qn(2.1*V,1),u);if(dt.position.set(F,tt+3.8*V,O),dt.scale.set(1,1.12,1),dt.castShadow=!0,dt.receiveShadow=!0,n.add(dt),e){const Xt=.34*V;e.addBuilding({minX:F-Xt,maxX:F+Xt,minZ:O-Xt,maxZ:O+Xt,roofY:tt+5.5*V})}}const Nt=[[96.5,33,.9],[90,39.5,1.05],[81.5,46.5,.9],[73.5,55,1],[64,52.5,.85],[93.5,48,.85]];for(const[F,O,V]of Nt){const tt=t.getSurfaceHeight(F,O),lt=new S(new qn(.85*V,1),a);lt.position.set(F,tt+.52*V,O),lt.scale.set(1.2,.78,1.2),lt.castShadow=!0,lt.receiveShadow=!0,n.add(lt)}const wt=new G({color:3706428,roughness:.86});[[176.2,60,.9],[178,70.5,1.05],[176,81.5,1.15],[182.2,87.5,.95],[177.5,96,1.2],[184.5,104.5,1],[175,107,1.25],[166,111,1.1],[182,116.5,1.15],[171.5,119.5,.95],[159.5,117.5,1.2],[178.5,128,1.3],[166,129.5,1.05],[154,124.5,1.15],[184.5,134.5,.9],[172,138.5,1.2],[160.5,137,1],[179,143,1.05],[-4,118,1.05],[-11,115.5,.95],[-15.5,124,1.1],[3.5,117.5,1],[7.5,124,.9],[15.5,119.5,1.15],[21,126.5,.95],[-13,136.5,1.05],[-21.5,135,1.15],[1,141,.95],[12.5,145.5,1.1],[22.5,148.5,.9],[182,169.5,.95],[180,177.5,1.05],[178.5,186.5,1],[177,195.5,1.1],[181.5,204.5,.95],[183.5,213.5,1.05],[177.5,218.5,1.1],[48.5,290,1.1],[58,288.5,1.25],[69,291.5,1],[81,294,1.3],[93,295,1.15],[105,295.5,.95],[52.5,303,1.2],[64.5,304.5,1.05],[76.5,306,1.35],[89.5,307,1],[100.5,304,1.15],[57.5,317,1.1],[69.5,319.5,1.25],[81,318,.95],[62,330,1.05],[-142,370,1.25],[-132,352,1.05],[-125,388,1.35],[-116,342,1.15],[-112,368,.95],[-108,405,1.3],[-98,335,1.2],[-94,360,1.4],[-90,390,1.05],[-82,412,1.25],[-76,345,1.1],[-72,375,1.35],[-64,328,1],[-60,395,1.2],[-52,352,1.3],[-44,378,1.05],[-34,335,1.25],[-26,362,1.15],[-18.5,-21.5,1.35],[-11,-23,1.5],[-4.5,-18.5,1.25],[-12.5,-12,1.4],[-5,-6.5,1.3],[-6,12.5,1.55],[2,14,1.3],[-8.5,23,1.45],[1.5,25.5,1.6],[-5.5,34,1.35],[3.5,36.5,1.45],[-12,39.5,1.25],[-17.5,48,1.5],[-7.5,46.5,1.35],[2.5,49,1.25],[-21,58,1.4],[-11.5,59.5,1.6],[-1.5,57.5,1.3],[-23.5,70,1.55],[-13.5,72,1.35],[-4,69.5,1.45],[-18,82,1.3],[-7.5,83,1.5]].forEach(([F,O,V],tt)=>{const lt=t.getSurfaceHeight(F,O),dt=new S(new Ht(.19*V,.29*V,2.7*V,7),p);dt.position.set(F,lt+1.35*V,O),dt.castShadow=!0,n.add(dt);const Xt=tt%2===0?u:wt,zt=new S(new qn(2.05*V,1),Xt);if(zt.position.set(F,lt+3.7*V,O),zt.scale.set(1.05,1.12,.98),zt.rotation.y=tt*1.37%(Math.PI*2),zt.castShadow=!0,zt.receiveShadow=!0,n.add(zt),e){const Lt=.34*V;e.addBuilding({minX:F-Lt,maxX:F+Lt,minZ:O-Lt,maxZ:O+Lt,roofY:lt+5.4*V})}});const oe=new G({color:8145453,roughness:.85}),Ct=new G({color:4860952,roughness:.9}),Vt=new G({color:16317180,roughness:.72}),Qt=new G({color:14870768,roughness:.65}),re=new G({color:1976635,roughness:.5,metalness:.65}),Kt=({start:F,end:O,width:V=3.2,archH:tt=1.4,plankCount:lt=30,postStep:dt=3,deckMat:Xt,railMat:zt})=>{const Lt=O.x-F.x,A=O.z-F.z,H=Math.hypot(Lt,A),K=Math.atan2(A,Lt),J=(t.getSurfaceHeight(F.x,F.z)+t.getSurfaceHeight(O.x,O.z))*.5+.14,X=-Math.sin(K),gt=Math.cos(K),Rt=new te;for(let bt=0;bt<lt;bt++){const Tt=(bt+.5)/lt,Ft=Math.sin(Tt*Math.PI)*tt,Yt=Math.atan2(Math.cos(Tt*Math.PI)*Math.PI*tt,H),Ot=F.x+Lt*Tt,Jt=F.z+A*Tt,se=J+Ft,ie=new S(new N(H/lt+.03,.12,V),Xt);if(ie.position.set(Ot,se,Jt),ie.rotation.y=-K,ie.rotation.z=Yt,ie.castShadow=!0,ie.receiveShadow=!0,Rt.add(ie),bt%dt===0||bt===lt-1)for(const ue of[-1,1]){const ne=new S(new N(.11,1.05,.11),zt);ne.position.set(Ot+X*ue*(V*.46),se+.52,Jt+gt*ue*(V*.46)),ne.castShadow=!0,Rt.add(ne)}}for(let bt=0;bt<lt-1;bt++){const Tt=(bt+.5)/lt,Ft=(bt+1.5)/lt,Yt=J+Math.sin(Tt*Math.PI)*tt+1.02,Ot=J+Math.sin(Ft*Math.PI)*tt+1.02,Jt=Lt*(Ft-Tt),se=A*(Ft-Tt),ie=Ot-Yt,ue=Math.hypot(Jt,se,ie);for(const ne of[-1,1]){const qt=F.x+Lt*((Tt+Ft)*.5)+X*ne*(V*.46),ke=F.z+A*((Tt+Ft)*.5)+gt*ne*(V*.46),pe=(Yt+Ot)*.5,Pe=new S(new N(ue+.04,.09,.1),zt);Pe.position.set(qt,pe,ke),Pe.rotation.y=-K,Pe.rotation.z=Math.atan2(ie,Math.hypot(Jt,se)),Pe.castShadow=!0,Rt.add(Pe)}}n.add(Rt),t.addBridgeSurface({ax:F.x,az:F.z,bx:O.x,bz:O.z,halfWidth:V*.5,getHeightAtT:bt=>J+Math.sin(bt*Math.PI)*tt+.06})};Kt({start:{x:119.5,z:292.1},end:{x:133.2,z:301.2},width:3.2,archH:1.35,plankCount:26,postStep:3,deckMat:oe,railMat:Ct}),Kt({start:{x:100.8,z:186.5},end:{x:94.2,z:212},width:3.2,archH:1.65,plankCount:36,postStep:4,deckMat:Vt,railMat:Qt}),Kt({start:{x:-2.7,z:181.6},end:{x:3.7,z:159.7},width:3.2,archH:1.45,plankCount:30,postStep:3,deckMat:oe,railMat:Ct}),Kt({start:{x:10.68,z:237.6},end:{x:24.24,z:231.12},width:3.2,archH:1.25,plankCount:24,postStep:3,deckMat:oe,railMat:Ct});const ge=[{x:133.86,z:303.74,openDir:-1},{x:136.51,z:301.62,openDir:1}],le=-Math.atan2(301.62-303.74,136.51-133.86);for(const F of ge){const O=t.getSurfaceHeight(F.x,F.z),V=new S(new N(.95,4.35,.95),Gt);V.position.set(F.x,O+2.1,F.z),V.rotation.y=le,V.castShadow=!0,V.receiveShadow=!0,n.add(V);const tt=new S(new N(1.12,.22,1.12),Pt);tt.position.set(F.x,O+4.35,F.z),tt.rotation.y=le,tt.castShadow=!0,n.add(tt);const lt=new te;lt.position.set(F.x,O,F.z),lt.rotation.y=le+F.openDir*1.15;const dt=new S(new N(1.45,2.2,.08),re);dt.position.set(-F.openDir*.72,1.25,0),dt.castShadow=!0,lt.add(dt),n.add(lt)}const de=new G({color:988970,roughness:.4,metalness:.75}),Q=[{x:189.5,z:158.3,openDir:1},{x:189.6,z:153,openDir:-1}],Wt=Math.PI/2;for(const F of Q){const O=t.getSurfaceHeight(F.x,F.z),V=new S(new N(1.05,4.45,1.05),Gt);V.position.set(F.x,O+2.15,F.z),V.castShadow=!0,V.receiveShadow=!0,n.add(V);const tt=new S(new N(1.22,.24,1.22),Pt);tt.position.set(F.x,O+4.45,F.z),tt.castShadow=!0,n.add(tt);const lt=new te;lt.position.set(F.x,O,F.z),lt.rotation.y=Wt+F.openDir*1.3;const dt=2.4,Xt=new S(new N(dt,.1,.08),de);Xt.position.set(F.openDir*(dt*.5),3.15,0),lt.add(Xt);const zt=new S(new N(dt,.12,.08),de);zt.position.set(F.openDir*(dt*.5),.35,0),lt.add(zt);for(let Lt=0;Lt<=7;Lt++){const A=F.openDir*(.15+Lt/7*(dt-.25)),H=new S(new Ht(.035,.035,2.95,6),de);H.position.set(A,1.75,0),H.castShadow=!0,lt.add(H)}n.add(lt)}const ut=189.7,vt=128.4,Zt=t.getSurfaceHeight(ut,vt),kt=new te;kt.position.set(ut,Zt,vt),kt.rotation.y=Math.PI/2;const ee=2.6,Se=2.6,We=new S(new N(ee,.1,.08),de);We.position.set(0,Se,0),We.castShadow=!0,kt.add(We);const Me=new S(new N(ee,.07,.07),de);Me.position.set(0,Se*.52,0),Me.castShadow=!0,kt.add(Me);const sn=new S(new N(ee,.1,.08),de);sn.position.set(0,.15,0),sn.castShadow=!0,kt.add(sn);for(const F of[-ee*.5,ee*.5]){const O=new S(new N(.1,Se,.1),de);O.position.set(F,Se*.5+.05,0),O.castShadow=!0,kt.add(O)}for(let F=1;F<9;F++){const O=-ee*.5+F/9*ee,V=new S(new Ht(.032,.032,Se-.12,6),de);V.position.set(O,Se*.5+.08,0),V.castShadow=!0,kt.add(V)}n.add(kt),e&&e.addBuilding({minX:ut-.35,maxX:ut+.35,minZ:vt-ee*.5,maxZ:vt+ee*.5,roofY:Zt+Se+1});const cn=({start:F,end:O,roadW:V=7.6,roadColor:tt=4148059,archLift:lt=.24})=>{const dt=O.x-F.x,Xt=O.z-F.z,zt=Math.hypot(dt,Xt),Lt=Math.atan2(Xt,dt),A=-Math.sin(Lt),H=Math.cos(Lt),K=t.getSurfaceHeight(F.x,F.z)+.26,J=t.getSurfaceHeight(O.x,O.z)+.26,X=_e=>(1-_e)*K+_e*J+Math.sin(_e*Math.PI)*lt,gt=new G({color:tt,roughness:.9,side:ye,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),Rt=12,bt=V*.5,Tt=bt+.5,Ft=[],Yt=[],Ot=[],Jt=[];for(let _e=0;_e<=Rt;_e++){const we=_e/Rt,xe=F.x+dt*we,ce=F.z+Xt*we,Fe=X(we);if(Ft.push(xe+A*bt,Fe,ce+H*bt),Ft.push(xe-A*bt,Fe,ce-H*bt),Ot.push(xe+A*Tt,Fe-.04,ce+H*Tt),Ot.push(xe-A*Tt,Fe-.04,ce-H*Tt),Ot.push(xe+A*Tt,Fe-.52,ce+H*Tt),Ot.push(xe-A*Tt,Fe-.52,ce-H*Tt),_e<Rt){const Xe=_e*2;Yt.push(Xe,Xe+1,Xe+2,Xe+1,Xe+3,Xe+2);const Le=_e*4,Ae=(_e+1)*4;Jt.push(Le,Le+1,Ae,Le+1,Ae+1,Ae),Jt.push(Le,Ae,Le+2,Le+2,Ae,Ae+2),Jt.push(Le+1,Le+3,Ae+1,Le+3,Ae+3,Ae+1)}}const se=new Re;se.setAttribute("position",new ae(Ft,3)),se.setIndex(Yt),se.computeVertexNormals();const ie=new S(se,gt);ie.receiveShadow=!0,ie.renderOrder=5,n.add(ie);const ue=new Re;ue.setAttribute("position",new ae(Ot,3)),ue.setIndex(Jt),ue.computeVertexNormals();const ne=new S(ue,Gt);ne.castShadow=!0,ne.receiveShadow=!0,n.add(ne);const qt=new te,ke=Math.atan2(J-K,zt),pe=(F.x+O.x)*.5,Pe=(F.z+O.z)*.5;qt.position.set(pe,(K+J)*.5+lt*.5,Pe),qt.rotation.order="YXZ",qt.rotation.y=-Lt,qt.rotation.z=ke;for(const _e of[-1,1]){const we=_e*(bt+.25),xe=new S(new N(zt,.92,.44),Gt);xe.position.set(0,.42,we),xe.castShadow=!0,xe.receiveShadow=!0,qt.add(xe);const ce=new S(new N(zt+.1,.14,.56),Pt);ce.position.set(0,.92,we),ce.castShadow=!0,qt.add(ce);for(const Fe of[-zt*.5+.35,0,zt*.5-.35]){const Xe=new S(new N(.7,1.15,.68),Pt);Xe.position.set(Fe,.5,we),Xe.castShadow=!0,qt.add(Xe)}}n.add(qt),t.addBridgeSurface({ax:F.x,az:F.z,bx:O.x,bz:O.z,halfWidth:bt+.3,getHeightAtT:X})};cn({start:{x:196.17,z:214.96},end:{x:193.39,z:244.91},roadW:7.6,roadColor:4148059,archLift:.28}),cn({start:{x:-274.95,z:235.65},end:{x:-285.01,z:215.68},roadW:6.6,roadColor:4674921,archLift:.18}),cn({start:{x:332.69,z:61.54},end:{x:320.4,z:61.54},roadW:7.6,roadColor:4148059,archLift:.22}),cn({start:{x:141.85,z:32.19},end:{x:134.73,z:56.15},roadW:6.4,roadColor:6583435,archLift:.32});const Ni=t.getSurfaceHeight(134.73,56.15);for(const F of[{x:131.05,z:55.05,dir:1},{x:138.4,z:57.25,dir:-1}]){const O=new te;O.position.set(F.x,Ni,F.z),O.rotation.y=-.2888+F.dir*1.15;const V=3.5,tt=new S(new N(V,.12,.09),de);tt.position.set(F.dir*(V*.5),3.1,0),O.add(tt);const lt=new S(new N(V,.09,.08),de);lt.position.set(F.dir*(V*.5),1.65,0),O.add(lt);const dt=new S(new N(V,.14,.09),de);dt.position.set(F.dir*(V*.5),.3,0),O.add(dt);for(let Xt=0;Xt<=10;Xt++){const zt=F.dir*(.15+Xt/10*(V-.3)),Lt=new S(new Ht(.038,.038,3.05,6),de);Lt.position.set(zt,1.72,0),Lt.castShadow=!0,O.add(Lt)}n.add(O)}const Oi=new G({color:2386729,roughness:.88}),An=new G({color:1461798,roughness:.9}),Qn=(F,O)=>{const V=O.x-F.x,tt=O.z-F.z,lt=Math.hypot(V,tt),dt=Math.atan2(tt,V),Xt=-Math.sin(dt),zt=Math.cos(dt),Lt=.08,A=.92,H=lt*(A-Lt),K=Math.max(4,Math.floor(H/4.6));for(const J of[-1,1]){const X=Xt*J*3.1,gt=zt*J*3.1,Rt=6;for(let bt=0;bt<Rt;bt++){const Tt=Lt+(A-Lt)*bt/Rt,Ft=Lt+(A-Lt)*(bt+1)/Rt,Yt=(Tt+Ft)*.5,Ot=F.x+V*Yt+X,Jt=F.z+tt*Yt+gt,se=t.getSurfaceHeight(Ot,Jt),ie=H/Rt+.08,ue=new S(new N(ie,3.6,2.2),Oi);ue.position.set(Ot,se+2.2+1.8,Jt),ue.rotation.y=-dt,ue.castShadow=!0,ue.receiveShadow=!0,n.add(ue)}for(let bt=0;bt<=K;bt++){const Tt=Lt+(A-Lt)*bt/K,Ft=F.x+V*Tt+X,Yt=F.z+tt*Tt+gt,Ot=t.getSurfaceHeight(Ft,Yt),Jt=new S(new Ht(.18,.24,2.4,7),p);Jt.position.set(Ft,Ot+1.2,Yt),Jt.castShadow=!0,n.add(Jt),e&&e.addBuilding({minX:Ft-.3,maxX:Ft+.3,minZ:Yt-.3,maxZ:Yt+.3,roofY:Ot+5.5})}}};Qn({x:73.99,z:211.38},{x:57.96,z:276.64}),Qn({x:114.86,z:223.16},{x:98.76,z:287.29});const Fi=[[118.5,232,1.15],[125,234.5,1],[132,236,1.25],[139.5,238.5,.95],[146.5,241,1.1],[152.5,243.5,.9],[116.5,240,1.3],[123.5,242.5,1.05],[130.5,245,1.2],[138,246.5,1.35],[145,248.5,1],[114.5,249,1.1],[121.5,251.5,1.25],[129,253,.95],[136.5,254.5,1.15],[143,255,.9],[112,257.5,1.2],[119.5,259.5,1.05],[127,260.5,1.3],[133.5,262,1],[109.5,266,1.15],[117,267.5,1.25],[124,269,.95],[107,274.5,1.05],[114,275.5,1.2],[105,281.5,.95]];for(const[F,O,V]of Fi){const tt=t.getSurfaceHeight(F,O),lt=new S(new Ht(.16*V,.26*V,2.8*V,7),p);lt.position.set(F,tt+1.4*V,O),lt.castShadow=!0,n.add(lt);for(const[dt,Xt,zt]of[[2.8,1.85,3],[4.5,1.45,2.7],[6,1,2.3]]){const Lt=new S(new pi(Xt*V,zt*V,9),An);Lt.position.set(F,tt+dt*V,O),Lt.castShadow=!0,Lt.receiveShadow=!0,n.add(Lt)}if(e){const dt=.32*V;e.addBuilding({minX:F-dt,maxX:F+dt,minZ:O-dt,maxZ:O+dt,roofY:tt+7.2*V})}}return i.add(n),{hedgeCount:g.length,treeCount:x.length,walkMeshes:f}}class w1{constructor(t,e,n){this.terrain=e,this.collisionWorld=n,this.position=new W(201.5,0,13),this.velocityY=0,this.onGround=!0,this.yaw=0,this.radius=.45,this.active=!0,this.flying=!1,this.indoorMode=!1,this.flyBoost=1,this.walkPhase=0,this.touchMoveX=0,this.touchMoveY=0,this.landmarkGroup=null,this.groundMeshes=null,this.indoorCollisionWorld=null,this.cars=null,this.raycaster=new Fc,this.downDir=new W(0,-1,0),this.rayOrigin=new W,this.mesh=this.createCharacterMesh(),t.add(this.mesh),this.snapToTerrain()}setLandmarkGroup(t){this.landmarkGroup=t}setGroundMeshes(t){this.groundMeshes=t}setRoofMeshes(t){this.roofMeshes=t||[]}setIndoorCollisionWorld(t){this.indoorCollisionWorld=t}getRoadSurfaceHeight(t,e,n){var o;if(!((o=this.groundMeshes)!=null&&o.length)||this.indoorMode)return-1/0;this.rayOrigin.set(t,n+1.4,e),this.raycaster.set(this.rayOrigin,this.downDir),this.raycaster.far=4;const s=this.raycaster.intersectObjects(this.groundMeshes,!1);return s.length>0?s[0].point.y+.03:-1/0}getRoofSurfaceHeight(t,e,n){var o;if(!((o=this.roofMeshes)!=null&&o.length)||this.indoorMode)return-1/0;this.rayOrigin.set(t,n+1.4,e),this.raycaster.set(this.rayOrigin,this.downDir),this.raycaster.far=6;const s=this.raycaster.intersectObjects(this.roofMeshes,!1);return s.length>0?s[0].point.y+.02:-1/0}setCars(t){this.cars=t}resolveCarCollisions(){if(!this.cars||this.indoorMode)return-1/0;let t=-1/0;for(let e=0;e<this.cars.length;e++){const n=this.cars[e],s=this.position.x-n.position.x,o=this.position.z-n.position.z;if(s*s+o*o>12)continue;const r=Math.cos(n.heading),a=Math.sin(n.heading),c=s*r-o*a,l=s*a+o*r,h=(n.modelType==="bus"?1.25:.88)+this.radius,d=(n.modelType==="bus"?5.1:n.modelType==="roomster"?2.12:1.78)+this.radius,p=n.position.y+(n.modelType==="bus"?3.05:n.modelType==="roomster"?1.52:1.4);if(Math.abs(c)<h&&Math.abs(l)<d)if(this.position.y>=p-.35)p>t&&(t=p);else{const u=h-Math.abs(c),g=d-Math.abs(l);let x=0,m=0;u<g?x=c>=0?u:-u:m=l>=0?g:-g,this.position.x+=x*r+m*a,this.position.z+=-x*a+m*r}}return t}getCustomLandmarkHeight(t,e,n){if(!this.landmarkGroup||this.indoorMode)return-1/0;this.rayOrigin.set(t,n+1.4,e),this.raycaster.set(this.rayOrigin,this.downDir),this.raycaster.far=80;const s=this.raycaster.intersectObjects(this.landmarkGroup.children,!0);return s.length>0?s[0].point.y:-1/0}createCharacterMesh(){const t=new te,e=new G({color:16040595,roughness:.62}),n=new G({color:3876378,roughness:.78}),s=new G({color:16317180,roughness:.25}),o=new G({color:1976635,roughness:.25}),r=new G({color:223649,roughness:.58}),a=new G({color:481669,roughness:.65}),c=new G({color:14742270,roughness:.68}),l=new G({color:1976635,roughness:.76}),h=new G({color:1120295,roughness:.55}),d=new G({color:14870768,roughness:.7}),p=[new mt(.01,0),new mt(.19,.02),new mt(.205,.14),new mt(.195,.28),new mt(.225,.46),new mt(.215,.6),new mt(.135,.66),new mt(.08,.68)],u=new Ci(p,20),g=new S(u,r);g.scale.set(1.08,1,.72),g.position.y=.82,t.add(g);const x=new S(new Ht(.2,.205,.06,20),a);x.scale.set(1.07,1,.73),x.position.y=.84,t.add(x);const m=new S(new Oe(.185,16,12),l);m.scale.set(1.08,.78,.74),m.position.y=.79,t.add(m);const f=new S(new kn(.105,.028,8,18),c);f.rotation.x=Math.PI/2,f.position.y=1.49,t.add(f);const _=new S(new Ht(.068,.082,.13,14),e);_.position.y=1.54,t.add(_);const M=new te;M.position.y=1.72;const v=new S(new Oe(.175,22,16),e);v.scale.set(.94,1.06,.98),M.add(v);for(const B of[-1,1]){const k=new S(new Oe(.036,10,8),e);k.scale.set(.55,1,.75),k.position.set(B*.162,-.01,-.01),M.add(k)}const T=new S(new Oe(.181,20,14,0,Math.PI*2,0,Math.PI*.48),n);T.scale.set(.97,1.02,1.01),T.rotation.x=-.28,T.position.set(0,.02,-.015),M.add(T);const b=new S(new Oe(.168,16,12),n);b.scale.set(.94,.85,.72),b.position.set(0,-.02,-.065),M.add(b);for(const B of[-.058,.058]){const k=new S(new Oe(.019,10,8),s);k.scale.set(1,1.08,.5),k.position.set(B,.01,.158),M.add(k);const q=new S(new Oe(.012,8,8),o);q.scale.set(1,1,.6),q.position.set(B,.01,.164),M.add(q);const Y=new S(new vn(.005,.032,4,6),n);Y.rotation.z=Math.PI/2,Y.position.set(B,.044,.158),M.add(Y)}const R=new S(new Oe(.016,8,8),e);R.scale.set(.85,1,1.1),R.position.set(0,-.018,.172),M.add(R);const C=new S(new kn(.024,.0045,6,10,Math.PI*.75),n);C.rotation.z=Math.PI*1.125,C.position.set(0,-.052,.156),M.add(C),t.add(M);const y=[new mt(.005,0),new mt(.072,.02),new mt(.07,.14),new mt(.062,.28),new mt(.052,.42),new mt(.038,.44)],w=new Ci(y,14);w.rotateX(Math.PI);const E=B=>{const k=new te;k.position.set(B*.235,1.4,0);const q=new S(new Oe(.074,12,10),r);k.add(q);const Y=new S(w,r);k.add(Y);const at=new S(new Ht(.053,.05,.04,12),a);at.position.y=-.43,k.add(at);const it=new S(new Oe(.052,12,10),e);return it.scale.set(.85,1.15,.92),it.position.y=-.48,k.add(it),k};this.leftArm=E(-1),this.rightArm=E(1),t.add(this.leftArm),t.add(this.rightArm);const I=[new mt(.005,0),new mt(.095,.02),new mt(.092,.18),new mt(.08,.36),new mt(.072,.54),new mt(.064,.68),new mt(.045,.7)],D=new Ci(I,14);D.rotateX(Math.PI);const U=B=>{const k=new te;k.position.set(B*.11,.79,0);const q=new S(new Oe(.094,12,10),l);k.add(q);const Y=new S(D,l);k.add(Y);const at=new S(new vn(.066,.11,6,12),h);at.rotation.x=Math.PI/2,at.scale.set(1,1,.78),at.position.set(0,-.73,.045),k.add(at);const it=new S(new vn(.068,.112,6,12),d);return it.rotation.x=Math.PI/2,it.scale.set(1.03,1.03,.28),it.position.set(0,-.768,.045),k.add(it),k};return this.leftLeg=U(-1),this.rightLeg=U(1),t.add(this.leftLeg),t.add(this.rightLeg),t.traverse(B=>{B.isMesh&&(B.castShadow=!0,B.receiveShadow=!0)}),t}snapToTerrain(){const t=this.terrain.getSurfaceHeight(this.position.x,this.position.z),e=this.getRoadSurfaceHeight(this.position.x,this.position.z,t);this.position.y=Math.max(t,e),this.mesh.position.copy(this.position)}setActive(t){this.active=t,this.mesh.visible=t,t||(this.flying=!1)}toggleFly(){return this.active?(this.flying=!this.flying,this.flyBoost=1,this.velocityY=0,this.flying&&this.onGround&&(this.position.y+=.6,this.onGround=!1),this.flying):!1}update(t,e,n){if(!this.active)return 0;let s=this.touchMoveY,o=this.touchMoveX;(e.has("KeyW")||e.has("ArrowUp"))&&(s+=1),(e.has("KeyS")||e.has("ArrowDown"))&&(s-=1),(e.has("KeyD")||e.has("ArrowRight"))&&(o+=1),(e.has("KeyA")||e.has("ArrowLeft"))&&(o-=1);const r=Math.abs(s)>.05||Math.abs(o)>.05,a=e.has("ShiftLeft")||e.has("ShiftRight");this.flying&&a?this.flyBoost=Math.min(8,this.flyBoost+t*2.8):this.flyBoost=Math.max(1,this.flyBoost-t*6);const c=this.flying?22*this.flyBoost:a?11.5:6.2;let l=0;if(r){const _=Math.sin(n),M=Math.cos(n);let v=-_*s+M*o,T=-M*s-_*o;const b=Math.hypot(v,T)||1;v/=b,T/=b;let R=this.position.x+v*c*t,C=this.position.z+T*c*t;if(this.indoorMode)if(this.indoorCollisionWorld){const y=this.indoorCollisionWorld.resolveCircle(R,C,this.radius,this.position.y);this.position.x=y.x,this.position.z=y.z}else this.position.x=R,this.position.z=C;else{if(this.landmarkGroup){const w=new W(v,0,T);for(const E of[.6,1.35]){this.rayOrigin.set(this.position.x,this.position.y+E,this.position.z),this.raycaster.set(this.rayOrigin,w),this.raycaster.far=this.radius+c*t+.15;const I=this.raycaster.intersectObjects(this.landmarkGroup.children,!0);if(I.length>0&&I[0].face){const D=I[0].face.normal.clone().transformDirection(I[0].object.matrixWorld);if(D.y=0,D.lengthSq()>1e-4){D.normalize();const U=(R-this.position.x)*D.x+(C-this.position.z)*D.z;U<0&&(R-=D.x*U,C-=D.z*U)}}}}const y=this.collisionWorld.resolveCircle(R,C,this.radius,this.position.y);this.position.x=y.x,this.position.z=y.z}this.yaw=Math.atan2(v,T),this.walkPhase+=t*(a?14:9),l=c}else{this.walkPhase=0;const _=this.indoorMode?this.indoorCollisionWorld:this.collisionWorld;if(_){const M=_.resolveCircle(this.position.x,this.position.z,this.radius,this.position.y);this.position.x=M.x,this.position.z=M.z}}const h=this.resolveCarCollisions(),d=this.indoorMode?0:this.terrain.getSurfaceHeight(this.position.x,this.position.z,this.position.y),p=this.indoorMode?this.indoorCollisionWorld:this.collisionWorld,u=p?p.getRoofHeightAt(this.position.x,this.position.z):-1/0,g=this.flying?-1/0:this.getRoadSurfaceHeight(this.position.x,this.position.z,this.position.y),x=u>-1/0?this.getRoofSurfaceHeight(this.position.x,this.position.z,this.position.y):-1/0,m=this.position.y>d+1.5?this.getCustomLandmarkHeight(this.position.x,this.position.z,this.position.y):-1/0,f=Math.max(d,g,x,u,m,h);if(this.flying){const _=14*Math.min(4.2,this.flyBoost);let M=0;e.has("Space")&&(M+=1),(e.has("KeyC")||e.has("ControlLeft"))&&(M-=1),this.position.y+=M*_*t,this.position.y<=f&&(this.position.y=f,this.flying=!1,this.onGround=!0),this.leftLeg.rotation.x=.15,this.rightLeg.rotation.x=-.15,this.leftArm.rotation.x=-.25,this.rightArm.rotation.x=-.25}else{e.has("Space")&&this.onGround&&(this.velocityY=7.2,this.onGround=!1),this.velocityY-=20*t,this.position.y+=this.velocityY*t,this.position.y<=f&&(this.position.y=f,this.velocityY=0,this.onGround=!0);const _=Math.sin(this.walkPhase)*.48;this.leftLeg.rotation.x=_,this.rightLeg.rotation.x=-_,this.leftArm.rotation.x=-_*.85,this.rightArm.rotation.x=_*.85}return this.mesh.position.copy(this.position),this.mesh.rotation.y=this.yaw,l}}class bi{constructor(t,e,n,s={}){this.scene=t,this.terrain=e,this.collisionWorld=n,this.modelType=s.model||"up",this.bodyColor=s.color??16317180,this.baseColor=new he(this.modelType==="bus"?16317180:this.bodyColor),this.stripeColor=this.bodyColor,this.position=new W(s.x??-28,0,s.z??-45),this.heading=s.heading??0,this.speed=0,this.trafficSpeed=0,this.steerAngle=0,this.touchSteer=0,this.touchThrottle=0,this.radius=this.modelType==="bus"?1.95:1.55,this.occupied=!1,this.impactVx=0,this.impactVz=0,this.angularVel=0,this.stunTimer=0,this.health=100,this.damageLevel=0,this.isBurning=!1,this.exploded=!1,this.smokeTimer=0,this.flameTimer=0,this.smokeParticles=[],this.explosionEffects=[],this.wheels=[],this.bodyMesh=null,this.bodyMat=null,this.lightMat=null,this.tailMat=null,this.mesh=this.modelType==="bus"?this.createBusMesh(this.stripeColor):this.modelType==="roomster"?this.createRoomsterMesh(this.bodyColor):this.createCarMesh(this.bodyColor),this.mesh.userData.carEntity=this,this.mesh.traverse(o=>{o.userData.carEntity=this}),t.add(this.mesh),this.snapToTerrain()}createRoomsterMesh(t=16317180){const e=new te,n=new G({color:t,roughness:.22,metalness:.32}),s=new G({color:989995,roughness:.06,metalness:.85}),o=new G({color:1120295,roughness:.65}),r=new G({color:14870768,roughness:.2,metalness:.85}),a=new G({color:13358561,roughness:.3,metalness:.75}),c=new G({color:988970,roughness:.85}),l=new G({color:16707722,emissive:16707722,emissiveIntensity:.85}),h=new G({color:16096779,emissive:14251782,emissiveIntensity:.4}),d=new G({color:15680580,emissive:12131356,emissiveIntensity:.65}),p=new G({color:16777215,roughness:.4}),u=new zn;u.moveTo(-1.98,.28),u.quadraticCurveTo(-2.08,.42,-2.06,.66),u.quadraticCurveTo(-2.04,.84,-1.78,.9),u.lineTo(-1.12,1.02),u.quadraticCurveTo(-.88,1.38,-.52,1.5),u.lineTo(1.52,1.52),u.quadraticCurveTo(1.82,1.5,1.94,1.18),u.lineTo(2.04,.62),u.quadraticCurveTo(2.08,.36,1.95,.28),u.closePath();const g=1.44,x=new Si(u,{depth:g,bevelEnabled:!0,bevelThickness:.14,bevelSize:.1,bevelSegments:4,curveSegments:12});x.translate(0,0,-g/2),x.rotateY(-Math.PI/2);const m=new S(x,n);this.bodyMesh=m,this.bodyMat=n,this.lightMat=l,this.tailMat=d,e.add(m),((E,I,D,U,B,k,q)=>{const Y=new zn;Y.moveTo(E,I),Y.quadraticCurveTo(D,U,B,k),Y.lineTo(B+.04,k-.05),Y.quadraticCurveTo(D+.05,U-.05,E+.05,I-.04),Y.closePath();const at=new Si(Y,{depth:q,bevelEnabled:!1,curveSegments:12});at.translate(0,0,-q/2),at.rotateY(-Math.PI/2),e.add(new S(at,s))})(-1.16,1.07,-.94,1.46,-.53,1.605,1.38);for(const E of[-.28,.22]){const I=new S(new N(.42,.02,.03),o);I.position.set(E,1.14,-1.11),I.rotation.z=.08,e.add(I)}for(const E of[-.85,.85]){const I=Math.sign(E),D=new S(new vn(.045,.1,4,8),n);D.rotation.z=Math.PI/2,D.position.set(I*.94,.98,-.68),e.add(D);const U=new S(new vn(.025,2.7,4,8),o);U.rotation.x=Math.PI/2,U.position.set(I*.88,.48,.05),e.add(U);const B=new S(new N(.05,.46,2.38),o);B.position.set(E,1.25,.52),e.add(B);const k=new S(new N(.06,.39,.86),s);k.position.set(E+I*.015,1.24,-.2),e.add(k);const q=new S(new N(.06,.42,1.32),s);q.position.set(E+I*.015,1.26,.98),e.add(q);for(const Y of[.15,.92]){const at=new S(new N(.04,.035,.14),o);at.position.set(E+I*.03,.86,Y),e.add(at)}}const _=new S(new N(1.28,.44,.08),s);_.position.set(0,1.28,2.04),_.rotation.x=-.22,e.add(_);const M=new S(new N(.5,.13,.05),p);M.position.set(0,.62,2.13),e.add(M);const v=new S(new vn(.14,.48,4,10),r);v.rotation.z=Math.PI/2,v.position.set(0,.68,-2.18),e.add(v);const T=new S(new vn(.11,.44,4,10),o);T.rotation.z=Math.PI/2,T.position.set(0,.68,-2.2),e.add(T);const b=new S(new N(.5,.13,.05),p);b.position.set(0,.44,-2.19),e.add(b);for(const E of[-.54,.54]){const I=new S(new vn(.035,2,4,8),o);I.rotation.x=Math.PI/2,I.position.set(E,1.66,.48),e.add(I)}const R=new S(new Ht(.012,.02,.25,8),o);R.position.set(0,1.74,-.45),R.rotation.x=-.35,e.add(R);for(const E of[-.62,.62]){const I=Math.sign(E),D=new S(new N(.32,.18,.1),o);D.position.set(E,.7,-2.14),e.add(D);const U=new S(new N(.22,.13,.08),l);U.position.set(E-I*.03,.7,-2.17),e.add(U);const B=new S(new N(.08,.13,.08),h);B.position.set(E+I*.11,.7,-2.16),e.add(B);const k=new S(new vn(.08,.34,4,8),d);k.position.set(E*1.15,.88,2.09),e.add(k)}const C=new Ht(.34,.34,.22,20);C.rotateZ(Math.PI/2);const y=new Ht(.21,.21,.24,16);y.rotateZ(Math.PI/2);const w=new Ht(.07,.07,.26,12);w.rotateZ(Math.PI/2);for(const[E,I,D]of[[-.84,.34,-1.32],[.84,.34,-1.32],[-.84,.34,1.32],[.84,.34,1.32]]){const U=new te;U.position.set(E,I,D),U.add(new S(C,c)),U.add(new S(y,a)),U.add(new S(w,o)),e.add(U),this.wheels.push(U)}return e.traverse(E=>{E.isMesh&&(E.castShadow=!0,E.receiveShadow=!0)}),e}createCarMesh(t=16317180){const e=new te,n=new G({color:t,roughness:.22,metalness:.32}),s=new G({color:989995,roughness:.06,metalness:.85}),o=new G({color:1120295,roughness:.7}),r=new G({color:13358561,roughness:.3,metalness:.75}),a=new G({color:988970,roughness:.85}),c=new G({color:16707722,emissive:16707722,emissiveIntensity:.85}),l=new G({color:16096779,emissive:14251782,emissiveIntensity:.4}),h=new G({color:15680580,emissive:12131356,emissiveIntensity:.65}),d=new zn;d.moveTo(-1.66,.26),d.quadraticCurveTo(-1.76,.4,-1.73,.64),d.quadraticCurveTo(-1.68,.82,-1.42,.88),d.lineTo(-.98,.96),d.quadraticCurveTo(-.74,1.32,-.36,1.4),d.lineTo(1.24,1.4),d.quadraticCurveTo(1.48,1.38,1.56,1.02),d.lineTo(1.66,.56),d.quadraticCurveTo(1.7,.34,1.58,.26),d.closePath();const p=1.42,u=new Si(d,{depth:p,bevelEnabled:!0,bevelThickness:.14,bevelSize:.1,bevelSegments:4,curveSegments:12});u.translate(0,0,-p/2),u.rotateY(-Math.PI/2);const g=new S(u,n);this.bodyMesh=g,this.bodyMat=n,this.lightMat=c,this.tailMat=h,e.add(g),((C,y,w,E,I,D,U)=>{const B=new zn;B.moveTo(C,y),B.quadraticCurveTo(w,E,I,D),B.lineTo(I+.04,D-.05),B.quadraticCurveTo(w+.05,E-.05,C+.05,y-.04),B.closePath();const k=new Si(B,{depth:U,bevelEnabled:!1,curveSegments:12});k.translate(0,0,-U/2),k.rotateY(-Math.PI/2),e.add(new S(k,s))})(-1.02,1.01,-.8,1.4,-.37,1.505,1.34);for(const C of[-.26,.2]){const y=new S(new N(.38,.02,.03),o);y.position.set(C,1.07,-.97),y.rotation.z=.08,e.add(y)}for(const C of[-.84,.84]){const y=Math.sign(C),w=new S(new vn(.04,.09,4,8),n);w.rotation.z=Math.PI/2,w.position.set(y*.93,.92,-.58),e.add(w);const E=new S(new N(.05,.42,1.66),o);E.position.set(C,1.18,.36),e.add(E);const I=new S(new N(.06,.36,.82),s);I.position.set(C+y*.015,1.18,-.05),e.add(I);const D=new S(new N(.06,.34,.64),s);D.position.set(C+y*.015,1.18,.82),e.add(D);const U=new S(new N(.04,.035,.13),o);U.position.set(C+y*.03,.84,.28),e.add(U)}const m=new S(new N(1.28,.44,.08),s);m.position.set(0,1.15,1.67),m.rotation.x=-.24,e.add(m);for(const C of[-.66,.66]){const y=new S(new vn(.08,.24,4,8),h);y.position.set(C,.78,1.72),e.add(y)}const f=new S(new vn(.09,1.1,4,8),o);f.rotation.z=Math.PI/2,f.position.set(0,.38,-1.82),e.add(f);const _=new S(new Ht(.11,.11,.06,16),r);_.rotation.x=Math.PI/2,_.position.set(0,.7,-1.84),e.add(_);for(const C of[-.58,.58]){const y=Math.sign(C),w=new S(new N(.3,.17,.1),o);w.position.set(C,.68,-1.8),e.add(w);const E=new S(new N(.2,.12,.08),c);E.position.set(C-y*.03,.68,-1.83),e.add(E);const I=new S(new N(.08,.12,.08),l);I.position.set(C+y*.1,.68,-1.82),e.add(I)}const M=new S(new Ht(.012,.02,.26,8),o);M.position.set(0,1.52,1.05),M.rotation.x=.25,e.add(M);const v=new Ht(.32,.32,.22,20);v.rotateZ(Math.PI/2);const T=new Ht(.2,.2,.24,16);T.rotateZ(Math.PI/2);const b=new Ht(.065,.065,.26,12);b.rotateZ(Math.PI/2);const R=[[-.81,.32,-1.12],[.81,.32,-1.12],[-.81,.32,1.12],[.81,.32,1.12]];for(const[C,y,w]of R){const E=new te;E.position.set(C,y,w),E.add(new S(v,a)),E.add(new S(T,r)),E.add(new S(b,o)),e.add(E),this.wheels.push(E)}return e.traverse(C=>{C.isMesh&&(C.castShadow=!0,C.receiveShadow=!0)}),e}createBusMesh(t=165063){const e=new te,n=new G({color:16317180,roughness:.4,metalness:.15}),s=new G({color:t,roughness:.45}),o=new G({color:988970,roughness:.15,metalness:.7}),r=new G({color:1120295,roughness:.85}),a=new G({color:16096779,emissive:16096779,emissiveIntensity:.85}),c=new G({color:16707722,emissive:16707722,emissiveIntensity:.7}),l=new G({color:15680580,emissive:15680580,emissiveIntensity:.5});this.bodyMat=n,this.lightMat=c,this.tailMat=l;const h=new S(new N(2.45,2.55,10.2),n);h.position.set(0,1.65,0),h.castShadow=!0,h.receiveShadow=!0,e.add(h),this.bodyMesh=h;const d=new S(new N(2.48,.42,10.22),s);d.position.set(0,.95,0),e.add(d);const p=new S(new N(2.26,1.25,.08),o);p.position.set(0,2,-5.09),e.add(p);const u=new S(new N(2.49,1.05,8.8),o);u.position.set(0,2.05,.15),e.add(u);const g=new S(new N(1.5,.24,.09),a);g.position.set(0,2.75,-5.1),e.add(g);for(const m of[-.88,.88]){const f=new S(new N(.35,.18,.08),c);f.position.set(m,.72,-5.1),e.add(f);const _=new S(new N(.32,.22,.08),l);_.position.set(m,.82,5.1),e.add(_)}const x=new Ht(.46,.46,.3,18);x.rotateZ(Math.PI/2);for(const[m,f]of[[-1.12,-3.1],[1.12,-3.1],[-1.12,3],[1.12,3]]){const _=new te;_.position.set(m,.46,f);const M=new S(x,r);M.castShadow=!0,_.add(M),e.add(_),this.wheels.push(_)}return e}snapToTerrain(){this.position.y=this.terrain.getSurfaceHeight(this.position.x,this.position.z)+.24,this.mesh.position.copy(this.position),this.mesh.rotation.y=this.heading}applyDamage(t){if(t<3.5)return;const e=Math.min(45,(t-3)*4.2);if(this.health=Math.max(0,this.health-e),this.damageLevel=1-this.health/100,this.mesh){const n=this.damageLevel;this.mesh.scale.set(1+n*.03,1-n*.04,1-n*.05)}if(this.bodyMat){const n=this.damageLevel,s=new he(3359061);this.bodyMat.color.copy(this.baseColor).lerp(s,n*.45),this.bodyMat.roughness=.26+n*.55}this.health<65&&this.lightMat&&(this.lightMat.emissiveIntensity=.05,this.lightMat.color.setHex(4674921)),this.health<40&&this.tailMat&&(this.tailMat.emissiveIntensity=.05)}applyBulletHit(t=28){if(!this.exploded){if(this.health=Math.max(0,this.health-t),this.damageLevel=1-this.health/100,this.bodyMat){const e=new he(3359061);this.bodyMat.color.copy(this.baseColor).lerp(e,this.damageLevel*.55),this.bodyMat.roughness=.26+this.damageLevel*.6}this.health<=50&&this.health>0&&(this.isBurning=!0),this.health<=0&&this.explode()}}explode(){if(this.exploded)return;this.exploded=!0,this.isBurning=!1,this.health=0,this.damageLevel=1,this.speed=0,this.trafficSpeed=0,this.stunTimer=999999,this.mesh&&this.mesh.scale.set(1.03,.91,1.02),this.bodyMat&&(this.bodyMat.color.setHex(1120295),this.bodyMat.roughness=.96,this.bodyMat.metalness=.04),this.lightMat&&(this.lightMat.emissiveIntensity=0,this.lightMat.color.setHex(2042167)),this.tailMat&&(this.tailMat.emissiveIntensity=0,this.tailMat.color.setHex(2042167));const t=new gn({color:16347926,transparent:!0,opacity:.92}),e=new S(new Oe(1.1,12,10),t);e.position.set(this.position.x,this.position.y+1.1,this.position.z),this.scene.add(e),this.explosionEffects.push({mesh:e,life:.75,maxLife:.75,grow:4.5});const n=new gn({color:16707722,transparent:!0,opacity:.95}),s=new S(new Oe(.7,10,8),n);s.position.set(this.position.x,this.position.y+1.2,this.position.z),this.scene.add(s),this.explosionEffects.push({mesh:s,life:.45,maxLife:.45,grow:5.5})}repair(){this.health=100,this.damageLevel=0,this.isBurning=!1,this.exploded=!1,this.stunTimer=0,this.mesh&&this.mesh.scale.set(1,1,1),this.bodyMat&&(this.bodyMat.color.copy(this.baseColor),this.bodyMat.roughness=.26,this.bodyMat.metalness=.35),this.lightMat&&(this.lightMat.emissiveIntensity=.65,this.lightMat.color.setHex(16707722)),this.tailMat&&(this.tailMat.emissiveIntensity=.45)}updateSmoke(t){for(let e=this.explosionEffects.length-1;e>=0;e--){const n=this.explosionEffects[e];n.life-=t,n.life<=0?(this.scene.remove(n.mesh),this.explosionEffects.splice(e,1)):(n.mesh.scale.addScalar(t*n.grow),n.mesh.position.y+=t*1.8,n.mesh.material.opacity=Math.max(0,n.life/n.maxLife*.92))}for(let e=this.smokeParticles.length-1;e>=0;e--){const n=this.smokeParticles[e];n.life-=t,n.life<=0?(this.scene.remove(n.mesh),this.smokeParticles.splice(e,1)):(n.mesh.position.y+=t*(n.rise||2.4),n.mesh.position.x+=n.vx*t,n.mesh.position.z+=n.vz*t,n.mesh.scale.addScalar(t*(n.grow||1.1)),n.mesh.material.opacity=Math.max(0,n.life/n.maxLife*(n.baseOpacity||.55)))}if(this.isBurning&&(this.flameTimer-=t,this.flameTimer<=0)){this.flameTimer=.08;const e=-Math.sin(this.heading),n=-Math.cos(this.heading),s=Math.random()>.4?16347926:16436245,o=new gn({color:s,transparent:!0,opacity:.88}),r=new S(new Oe(.28,7,6),o);r.position.set(this.position.x+e*1.2+(Math.random()-.5)*.6,this.position.y+1,this.position.z+n*1.2+(Math.random()-.5)*.6),this.scene.add(r),this.smokeParticles.push({mesh:r,life:.42,maxLife:.42,vx:(Math.random()-.5)*.6,vz:(Math.random()-.5)*.6,rise:3.1,grow:.5,baseOpacity:.88})}if(!(this.health>=60&&!this.exploded&&!this.isBurning)&&(this.smokeTimer-=t,this.smokeTimer<=0)){this.smokeTimer=this.isBurning?.09:this.exploded?.22:this.health<25?.12:.25;const e=-Math.sin(this.heading),n=-Math.cos(this.heading),s=new gn({color:this.exploded||this.isBurning||this.health<25?1120295:6583435,transparent:!0,opacity:.65}),o=new S(new Oe(this.exploded?.34:.24,7,6),s);o.position.set(this.position.x+e*1.25+(Math.random()-.5)*.4,this.position.y+1.15,this.position.z+n*1.25+(Math.random()-.5)*.4),this.scene.add(o),this.smokeParticles.push({mesh:o,life:this.exploded?1.5:1.1,maxLife:this.exploded?1.5:1.1,vx:(Math.random()-.5)*.8,vz:(Math.random()-.5)*.8})}}update(t,e){if(this.updateSmoke(t),this.exploded)return 0;this.stunTimer>0&&(this.stunTimer=Math.max(0,this.stunTimer-t));const n=this.health<=0?.45:1-this.damageLevel*.25,s=(e.has("ShiftLeft")||e.has("ShiftRight")?32:24)*n,o=-10,r=18*n,a=28,c=4.2;if(this.occupied){e.has("KeyR")&&this.repair();const g=this.touchThrottle+(e.has("KeyW")||e.has("ArrowUp")?1:0)-(e.has("KeyS")||e.has("ArrowDown")?1:0);if(g>.1)this.speed+=r*Math.min(1,g)*t;else if(g<-.1)this.speed-=(this.speed>0?a:r*.7)*Math.min(1,-g)*t;else{const f=Math.sign(this.speed),_=Math.max(0,Math.abs(this.speed)-c*t);this.speed=f*_}if(e.has("Space")){const f=Math.sign(this.speed),_=Math.max(0,Math.abs(this.speed)-a*1.4*t);this.speed=f*_}this.speed=Math.max(o,Math.min(s,this.speed));const x=this.touchSteer+(e.has("KeyA")||e.has("ArrowLeft")?1:0)-(e.has("KeyD")||e.has("ArrowRight")?1:0),m=Math.max(-1,Math.min(1,x))*.55;if(this.steerAngle+=(m-this.steerAngle)*Math.min(1,t*10),Math.abs(this.speed)>.25){const f=this.speed/12*(1/(1+Math.abs(this.speed)*.03));this.heading+=this.steerAngle*f*t*3.2}}else{const g=Math.sign(this.speed),x=Math.max(0,Math.abs(this.speed)-c*2*t);this.speed=g*x}this.heading+=this.angularVel*t,this.angularVel*=Math.max(0,1-t*5.5);const l=-Math.sin(this.heading),h=-Math.cos(this.heading),d=this.position.x+(l*this.speed+this.impactVx)*t,p=this.position.z+(h*this.speed+this.impactVz)*t;if(this.impactVx*=Math.max(0,1-t*4.5),this.impactVz*=Math.max(0,1-t*4.5),this.occupied||this.takenByPlayer||this.stunTimer>0||Math.abs(this.impactVx)>.2||Math.abs(this.impactVz)>.2||Math.abs(this.speed)>.1){const g=this.collisionWorld.resolveCircle(d,p,this.radius);if(this.position.x=g.x,this.position.z=g.z,g.collided){const f=Math.hypot(l*this.speed+this.impactVx,h*this.speed+this.impactVz);f>4&&this.applyDamage(f),this.speed=-this.speed*.25,this.impactVx*=-.25,this.impactVz*=-.25}const x=this.terrain.getSurfaceHeight(this.position.x,this.position.z)+.24,m=this.terrain.getSurfaceHeight(this.position.x+l*1.5,this.position.z+h*1.5)+.24;this.position.y=x,this.mesh.position.copy(this.position),this.mesh.rotation.order="YXZ",this.mesh.rotation.y=this.heading,this.mesh.rotation.x=Math.atan2(m-x,1.5)}return this.wheels[0].rotation.y=this.steerAngle,this.wheels[1].rotation.y=this.steerAngle,Math.abs(this.speed)}}function y1(i){for(let n=0;n<i.length;n++){const s=i[n];for(let o=n+1;o<i.length;o++){const r=i[o],a=r.position.x-s.position.x,c=r.position.z-s.position.z,l=a*a+c*c;if(l>=7.5625||l<1e-6)continue;const h=Math.sqrt(l),d=a/h,p=c/h,u=(2.75-h)*.5;s.position.x-=d*u,s.position.z-=p*u,r.position.x+=d*u,r.position.z+=p*u;const g=s.occupied?s.speed:s.trafficSpeed,x=r.occupied?r.speed:r.trafficSpeed,m=-Math.sin(s.heading)*g+s.impactVx,f=-Math.cos(s.heading)*g+s.impactVz,_=-Math.sin(r.heading)*x+r.impactVx,M=-Math.cos(r.heading)*x+r.impactVz,v=!s.occupied&&!s.takenByPlayer&&Math.hypot(s.impactVx,s.impactVz)<.5,T=!r.occupied&&!r.takenByPlayer&&Math.hypot(r.impactVx,r.impactVz)<.5;if(v&&T)continue;const b=(m-_)*d+(f-M)*p;if(b>.4){const R=b*.72;s.impactVx-=d*R,s.impactVz-=p*R,r.impactVx+=d*R,r.impactVz+=p*R,s.speed*=.4,r.speed*=.4,s.angularVel+=(Math.random()-.5)*.6*Math.min(3,b*.25),r.angularVel+=(Math.random()-.5)*.9*Math.min(4,b*.35),s.occupied||(s.stunTimer=Math.max(s.stunTimer,2.5)),r.occupied||(r.stunTimer=Math.max(r.stunTimer,2.5)),s.applyDamage(b),r.applyDamage(b)}}}}const gh=[14427686,2450411,15381256,1483594,13358561,4674921,16347926,16317180];class S1{constructor(t,e,n,s,o=null,r=96,a=null,c=null){if(this.scene=t,this.terrain=e,this.collisionWorld=n,this.cars=o,this.roadPaths=s||[],this.findRoadPath=c,this.agents=[],this.buses=[],this.stationBuses=[],this.activeShuttle=null,this.roadPaths.length>0){this.nodeConnections=this.buildJunctionGraph(this.roadPaths);for(let u=0;u<r;u++){const g=Math.floor((u*13+3)%this.roadPaths.length),x=this.roadPaths[g],m=u%2===0?"up":"roomster",f=gh[u%gh.length],_=new bi(t,e,n,{model:m,color:f});o&&o.push(_);const M=u%3===0?-1:1,v=Math.max(0,x.length-2),T=x.length>=2?u*3%(v+1)+(M<0?1:0):0;this.agents.push({entity:_,pathIdx:g,path:x,segIdx:Math.min(x.length-1,Math.max(0,T)),t:u*.23%1,dir:M,speed:8.5+u%5*1.4,rngSeed:(u*9301+49297)%233280})}}if(a&&a.length>=2){const u=[{frac:.12,dir:1,stripe:165063},{frac:.45,dir:1,stripe:14427686},{frac:.58,dir:-1,stripe:165063},{frac:.86,dir:-1,stripe:1483594}];for(const g of u){const x=new bi(t,e,n,{model:"bus",color:g.stripe});o&&o.push(x);const m=Math.max(1,Math.min(a.length-2,Math.floor(g.frac*(a.length-1))));this.buses.push({entity:x,path:a,segIdx:m,t:0,dir:g.dir,speed:10.5,stopTimer:0,stopCooldown:0})}}const l=-72.5,h=-238.5,d=Math.atan2(55.2,43.5),p=new bi(t,e,n,{model:"bus",color:1920728,x:l,z:h,heading:d});o&&o.push(p),this.shuttleBus={entity:p,mesh:p.mesh,wheels:p.wheels,position:p.position,heading:d,speed:0,riding:!1,tripTime:0,tripDuration:5.2,startPos:new W(l,p.position.y,h),endPos:new W(l,p.position.y,h),destLabel:"",onArrive:null},this.stationBuses.push(this.shuttleBus)}spawnVillageBuses(t){if(t!=null&&t.length)for(const e of t){let n=e.x,s=e.z,o=Math.atan2(e.x,e.z);if(this.findRoadPath){const a=this.findRoadPath(0,0,e.x,e.z);if(a&&a.length>=2){const c=a[a.length-1];let l=Math.max(0,a.length-2);for(let f=a.length-1;f>=1;f--)if(Math.hypot(a[f].x-c.x,a[f].z-c.z)>=65){l=f;break}const h=a[l],d=a[Math.min(a.length-1,l+1)],p=d.x-h.x,u=d.z-h.z,g=Math.hypot(p,u)||1,x=p/g,m=u/g;n=h.x-m*1.8,s=h.z+x*1.8,o=Math.atan2(-x,-m)}}const r=new bi(this.scene,this.terrain,this.collisionWorld,{model:"bus",color:165063,x:n,z:s,heading:o});this.cars&&this.cars.push(r),this.stationBuses.push({entity:r,mesh:r.mesh,wheels:r.wheels,position:r.position,heading:o,speed:0,riding:!1,tripTime:0,tripDuration:7,startPos:new W(n,r.position.y,s),endPos:new W(n,r.position.y,s),destLabel:"",onArrive:null})}}getNearestStationBus(t){if(this.isShuttleRiding())return null;let e=null,n=7;for(const s of this.stationBuses){if(s.riding||s.entity.exploded||s.entity.occupied)continue;const o=Math.hypot(t.x-s.position.x,t.z-s.position.z);o<n&&(n=o,e=s)}return e}isNearShuttleBus(t){return!!this.getNearestStationBus(t)}isShuttleRiding(){var t;return!!((t=this.activeShuttle)!=null&&t.riding)}getRidingBus(){var t;return(t=this.activeShuttle)!=null&&t.riding?this.activeShuttle:null}estimateShuttleDistance(t,e,n=null){const s=n||this.shuttleBus;if(!s)return 0;const o=this.findRoadPath?this.findRoadPath(s.position.x,s.position.z,t,e):[];if(!o||o.length<2)return Math.hypot(t-s.position.x,e-s.position.z);let r=0;for(let a=1;a<o.length;a++)r+=Math.hypot(o[a].x-o[a-1].x,o[a].z-o[a-1].z);return r}startShuttleTrip(t,e,n,s,o=null){const r=o||this.shuttleBus;if(!r||this.isShuttleRiding())return;r.riding=!0,r.tripTime=0,this.activeShuttle=r;let a=this.findRoadPath?this.findRoadPath(r.position.x,r.position.z,t,e):[];(!a||a.length<2)&&(a=[{x:r.position.x,z:r.position.z},{x:t,z:e}]);const c=[0];let l=0;for(let h=1;h<a.length;h++)l+=Math.hypot(a[h].x-a[h-1].x,a[h].z-a[h-1].z),c.push(l);r.routePts=a,r.cumDist=c,r.totalDist=Math.max(1,l),r.tripDuration=Math.max(7,Math.min(14,r.totalDist/340)),r.destLabel=n,r.onArrive=s}createBusMesh(t=165063){const e=new te,n=new G({color:16317180,roughness:.4,metalness:.15}),s=new G({color:t,roughness:.45}),o=new G({color:988970,roughness:.15,metalness:.7}),r=new G({color:1120295,roughness:.85}),a=new G({color:16096779,emissive:16096779,emissiveIntensity:.85}),c=new G({color:16707722,emissive:16707722,emissiveIntensity:.7}),l=new G({color:15680580,emissive:15680580,emissiveIntensity:.5}),h=new S(new N(2.45,2.55,10.2),n);h.position.set(0,1.65,0),h.castShadow=!0,h.receiveShadow=!0,e.add(h);const d=new S(new N(2.48,.42,10.22),s);d.position.set(0,.95,0),e.add(d);const p=new S(new N(2.26,1.25,.08),o);p.position.set(0,2,-5.09),e.add(p);const u=new S(new N(2.49,1.05,8.8),o);u.position.set(0,2.05,.15),e.add(u);const g=new S(new N(1.5,.24,.09),a);g.position.set(0,2.75,-5.1),e.add(g);for(const f of[-.88,.88]){const _=new S(new N(.35,.18,.08),c);_.position.set(f,.72,-5.1),e.add(_);const M=new S(new N(.32,.22,.08),l);M.position.set(f,.82,5.1),e.add(M)}const x=new Ht(.46,.46,.3,18);x.rotateZ(Math.PI/2);const m=[];for(const[f,_]of[[-1.12,-3.1],[1.12,-3.1],[-1.12,3],[1.12,3]]){const M=new S(x,r);M.position.set(f,.46,_),M.castShadow=!0,e.add(M),m.push(M)}return{mesh:e,wheels:m}}buildJunctionGraph(t){const e=t.map(r=>r.map(()=>[])),n=16,s=4.5,o=new Map;for(let r=0;r<t.length;r++){const a=t[r];for(let c=0;c<a.length;c++){const l=a[c],h=`${Math.round(l.x/s)},${Math.round(l.z/s)}`;let d=o.get(h);d||(d=[],o.set(h,d)),d.push({pIdx:r,i:c,x:l.x,z:l.z})}}for(let r=0;r<t.length;r++){const a=t[r];for(let c=0;c<a.length;c++){const l=a[c],h=Math.round(l.x/s),d=Math.round(l.z/s);for(let p=-1;p<=1;p++)for(let u=-1;u<=1;u++){const g=o.get(`${h+p},${d+u}`);if(g)for(const x of g){if(x.pIdx<=r)continue;const m=l.x-x.x,f=l.z-x.z;if(m*m+f*f<=n){const _=x.pIdx,M=x.i,v=t[_];M+1<v.length&&e[r][c].push({pathIdx:_,segIdx:M,dir:1}),M-1>=0&&e[r][c].push({pathIdx:_,segIdx:M,dir:-1}),c+1<a.length&&e[_][M].push({pathIdx:r,segIdx:c,dir:1}),c-1>=0&&e[_][M].push({pathIdx:r,segIdx:c,dir:-1})}}}}}return e}nextRand(t){return t.rngSeed=(t.rngSeed*9301+49297)%233280,t.rngSeed/233280}pickNextRoute(t,e,n,s,o){var h;const r=(h=this.nodeConnections[t.pathIdx])==null?void 0:h[e];if(!r||r.length===0||!o&&this.nextRand(t)>.4)return!1;const a=[];for(const d of r){const p=this.roadPaths[d.pathIdx],u=p[d.segIdx],g=p[d.segIdx+d.dir];if(!u||!g)continue;const x=g.x-u.x,m=g.z-u.z,f=Math.hypot(x,m)||1;x/f*n+m/f*s>-.35&&a.push(d)}const c=a.length>0?a:r,l=c[Math.floor(this.nextRand(t)*c.length)];return t.pathIdx=l.pathIdx,t.path=this.roadPaths[l.pathIdx],t.segIdx=l.segIdx,t.dir=l.dir,t.t=0,!0}update(t){var e,n;for(const s of this.agents){if(s.entity.occupied||s.entity.takenByPlayer||s.entity.exploded||s.entity.stunTimer>0)continue;const o=s.path,r=s.segIdx+s.dir;if(r<0||r>=o.length){const y=Math.max(0,Math.min(o.length-1,s.segIdx-s.dir)),w=o[y],E=o[s.segIdx],I=E.x-w.x,D=E.z-w.z,U=Math.hypot(I,D)||1;this.pickNextRoute(s,s.segIdx,I/U,D/U,!0)||(s.dir*=-1,s.t=0);continue}const a=o[s.segIdx],c=o[r],l=c.x-a.x,h=c.z-a.z,d=Math.hypot(l,h)||1,p=l/d,u=h/d,g=-u*1.5,x=p*1.5,m=a.x+l*s.t+g,f=a.z+h*s.t+x;let _=1;for(const y of this.agents){if(y===s)continue;const w=y.entity.position.x-m,E=y.entity.position.z-f;if(w*w+E*E>64)continue;const I=w*p+E*u,D=-w*u+E*p;if(I>.3&&I<7.5&&Math.abs(D)<2.2){if(I<4.6){_=0;break}_=Math.min(_,(I-4.6)/2.9)}}const M=s.speed*_;if(M<=.05){s.entity.trafficSpeed=0;continue}if(s.t+=M*t/d,s.t>=1){s.segIdx=r,s.t-=1;const y=s.segIdx+s.dir<0||s.segIdx+s.dir>=o.length;this.pickNextRoute(s,s.segIdx,p,u,y);continue}const v=a.x+l*s.t+g,T=a.z+h*s.t+x,b=this.terrain.getSurfaceHeight(v,T)+.24,R=this.terrain.getSurfaceHeight(v+p*1.5,T+u*1.5)+.24,C=Math.atan2(-p,-u);s.entity.position.set(v,b,T),s.entity.heading=C,s.entity.trafficSpeed=M,s.entity.mesh.position.set(v,b,T),s.entity.mesh.rotation.order="YXZ",s.entity.mesh.rotation.y=C,s.entity.mesh.rotation.x=Math.atan2(R-b,1.5);for(const y of s.entity.wheels)y.rotation.x-=M*t*3.1}for(const s of this.buses){if(s.entity.occupied||s.entity.takenByPlayer||s.entity.exploded||s.entity.stunTimer>0)continue;if(s.stopCooldown>0&&(s.stopCooldown=Math.max(0,s.stopCooldown-t)),s.stopTimer>0){s.stopTimer=Math.max(0,s.stopTimer-t),s.entity.trafficSpeed=0;continue}const o=s.path,r=s.segIdx+s.dir;if(r<0||r>=o.length){s.dir*=-1,s.t=0;continue}const a=o[s.segIdx],c=o[r],l=c.x-a.x,h=c.z-a.z,d=Math.hypot(l,h)||1,p=l/d,u=h/d;if(s.t+=s.speed*t/d,s.t>=1){s.segIdx=r,s.t-=1;continue}const g=-u*1.65,x=p*1.65,m=a.x+l*s.t+g,f=a.z+h*s.t+x;s.stopCooldown<=0&&Math.hypot(m- -75,f- -228)<4.5&&(s.stopTimer=2.5,s.stopCooldown=25);const _=this.terrain.getSurfaceHeight(m,f)+.24,M=this.terrain.getSurfaceHeight(m+p*2.5,f+u*2.5)+.24,v=Math.atan2(-p,-u);s.entity.position.set(m,_,f),s.entity.heading=v,s.entity.trafficSpeed=s.speed,s.entity.mesh.position.set(m,_,f),s.entity.mesh.rotation.order="YXZ",s.entity.mesh.rotation.y=v,s.entity.mesh.rotation.x=Math.atan2(M-_,2.5);for(const T of s.entity.wheels)T.rotation.x-=s.speed*t*2.1}if((e=this.activeShuttle)!=null&&e.riding&&((n=this.activeShuttle.routePts)==null?void 0:n.length)>=2){const s=this.activeShuttle;s.tripTime+=t;const o=Math.min(1,s.tripTime/s.tripDuration),a=o*o*(3-2*o)*s.totalDist;let c=0;for(;c<s.cumDist.length-2&&s.cumDist[c+1]<a;)c++;const l=s.cumDist[c],h=s.cumDist[c+1],d=Math.max(.01,h-l),p=Math.max(0,Math.min(1,(a-l)/d)),u=s.routePts[c],g=s.routePts[c+1],x=g.x-u.x,m=g.z-u.z,f=x/d,_=m/d,M=-_*1.65,v=f*1.65,T=u.x+x*p+M,b=u.z+m*p+v,R=this.terrain.getSurfaceHeight(T,b)+.24,C=this.terrain.getSurfaceHeight(T+f*2.5,b+_*2.5)+.24,y=Math.atan2(-f,-_);s.heading=y;const w=6*o*(1-o);s.speed=s.totalDist/s.tripDuration*w,s.position.set(T,R,b),s.entity.heading=s.heading,s.entity.trafficSpeed=s.speed,s.mesh.position.copy(s.position),s.mesh.rotation.order="YXZ",s.mesh.rotation.y=s.heading,s.mesh.rotation.x=Math.atan2(C-R,2.5);for(const E of s.wheels)E.rotation.x-=Math.min(45,s.speed)*t*2;if(o>=1){s.riding=!1,s.speed=0,s.entity.trafficSpeed=0,this.activeShuttle=null;const E=s.onArrive;s.onArrive=null,E&&E(s.position,s.heading)}}}}const ga=332.8,xa=228.8,Es=203.8,Ts=47.2,rr={pistol:{id:"pistol",name:"Pistole 9mm",desc:"Přesná ruční zbraň na krátkou a střední vzdálenost",price:1200,damage:28,cooldown:.24,pellets:1,spread:0,auto:!1},shotgun:{id:"shotgun",name:"Brokovnice",desc:"Silný rozptyl 6 broků – zničí auto na 1–2 rány",price:3500,damage:18,cooldown:.85,pellets:6,spread:.045,auto:!1},rifle:{id:"rifle",name:"Útočná puška",desc:"Rychlá automatická palba při podržení levého tlačítka",price:6e3,damage:22,cooldown:.11,pellets:1,spread:.012,auto:!0}};class b1{constructor(t,e,n,s,o=null){this.scene=t,this.terrain=e,this.player=n,this.cars=s,this.collisionWorld=o,this.money=500,this.ammo=0,this.weapons=["none"],this.selectedIdx=0,this.isAiming=!1,this.isFiring=!1,this.cooldown=0,this.recoilTimer=0,this.effects=[],this.menuOpen=!1,this.rangePos=new W(ga,0,xa),this.atmPos=new W(Es,0,Ts),this.raycaster=new Fc,this.ndcCenter=new mt(0,0),this.buildHandModels(),this.buildRangeStand(),this.buildAtmModel(),this.buildHud(),this.refreshPositions(),this.updateWeaponVisibility()}hasAnyWeapon(){return this.weapons.length>1}get currentWeapon(){return this.weapons[this.selectedIdx]||"none"}createGunMesh(t){const e=new te,n=new G({color:1976635,roughness:.35,metalness:.78}),s=new G({color:988970,roughness:.8}),o=new G({color:7877903,roughness:.75});if(t==="pistol"){const r=new S(new N(.055,.24,.065),n);r.position.set(0,-.1,.04),r.castShadow=!0,e.add(r);const a=new S(new Ht(.015,.015,.06,8),n);a.position.set(0,-.23,.045),e.add(a);const c=new S(new N(.048,.075,.13),s);c.position.set(0,-.01,-.025),c.rotation.x=.2,c.castShadow=!0,e.add(c)}else if(t==="shotgun"){const r=new S(new N(.06,.26,.1),o);r.position.set(0,.06,.01),r.castShadow=!0,e.add(r);const a=new S(new Ht(.026,.028,.68,8),n);a.position.set(0,-.34,.045),a.castShadow=!0,e.add(a);const c=new S(new N(.07,.18,.07),o);c.position.set(0,-.32,.015),e.add(c)}else if(t==="rifle"){const r=new S(new N(.065,.44,.1),n);r.position.set(0,-.14,.04),r.castShadow=!0,e.add(r);const a=new S(new Ht(.016,.018,.34,8),n);a.position.set(0,-.48,.05),a.castShadow=!0,e.add(a);const c=new S(new N(.045,.08,.18),s);c.position.set(0,-.22,-.08),c.rotation.x=-.22,e.add(c);const l=new S(new N(.048,.07,.12),s);l.position.set(0,-.02,-.03),e.add(l)}return e}buildHandModels(){this.handModels={pistol:this.createGunMesh("pistol"),shotgun:this.createGunMesh("shotgun"),rifle:this.createGunMesh("rifle")};for(const e of Object.keys(this.handModels)){const n=this.handModels[e];n.position.set(0,-.49,.02),n.visible=!1,this.player.rightArm.add(n)}const t=new gn({color:16707722,transparent:!0,opacity:.95});this.muzzleFlash=new S(new Oe(.11,8,6),t),this.muzzleFlash.position.set(0,-.82,.05),this.muzzleFlash.visible=!1,this.player.rightArm.add(this.muzzleFlash)}buildRangeStand(){this.rangeGroup=new te;const t=new vo(1.1,1.45,32);t.rotateX(-Math.PI/2);const e=new S(t,new gn({color:16436245,side:ye,transparent:!0,opacity:.85}));e.position.y=.08,this.rangeGroup.add(e);const n=new G({color:1976635,roughness:.5,metalness:.4}),s=new S(new N(.22,1.8,.22),n);s.position.y=.9,s.castShadow=!0,this.rangeGroup.add(s);const o=document.createElement("canvas");o.width=256,o.height=128;const r=o.getContext("2d");r.fillStyle="#0f172a",r.fillRect(0,0,256,128),r.strokeStyle="#facc15",r.lineWidth=6,r.strokeRect(4,4,248,120),r.fillStyle="#facc15",r.font="bold 30px system-ui, sans-serif",r.textAlign="center",r.fillText("STŘELNICE",128,54),r.fillStyle="#f8fafc",r.font="600 20px system-ui, sans-serif",r.fillText("Zbraně a náboje [E]",128,92);const a=new Ye(o);a.colorSpace=ve;const c=new G({map:a,emissive:16777215,emissiveMap:a,emissiveIntensity:.25}),l=new S(new N(1.8,.9,.14),c);l.position.y=2.05,l.rotation.y=-Math.PI/2,this.rangeGroup.add(l),this.scene.add(this.rangeGroup)}buildAtmModel(){this.atmGroup=new te,this.atmGroup.rotation.y=Math.PI-.15;const t=new G({color:1920728,roughness:.4,metalness:.35}),e=new G({color:13358561,roughness:.35,metalness:.6}),n=new G({color:3718648,emissive:165063,emissiveIntensity:.75,roughness:.2}),s=new S(new N(1.15,3.6,.85),t);s.position.y=.5,s.castShadow=!0,s.receiveShadow=!0,this.atmGroup.add(s);const o=new S(new an(.75,.52),n);o.position.set(0,1.55,.44),this.atmGroup.add(o);const r=new S(new N(.68,.08,.24),e);r.position.set(0,1.1,.48),r.rotation.x=.35,this.atmGroup.add(r);const a=document.createElement("canvas");a.width=256,a.height=64;const c=a.getContext("2d");c.fillStyle="#0f172a",c.fillRect(0,0,256,64),c.fillStyle="#facc15",c.font="bold 34px system-ui, sans-serif",c.textAlign="center",c.textBaseline="middle",c.fillText("BANKOMAT",128,34);const l=new Ye(a);l.colorSpace=ve;const h=new S(new an(.95,.24),new G({map:l,emissive:16777215,emissiveMap:l,emissiveIntensity:.35}));h.position.set(0,2.08,.44),this.atmGroup.add(h);const d=new vo(1,1.3,32);d.rotateX(-Math.PI/2);const p=new S(d,new gn({color:3718648,side:ye,transparent:!0,opacity:.85}));p.position.set(0,.08,.9),this.atmGroup.add(p),this.scene.add(this.atmGroup),this.collisionWorld&&this.collisionWorld.addBuilding({minX:Es-.65,maxX:Es+.65,minZ:Ts-.55,maxZ:Ts+.55,roofY:this.terrain.getSurfaceHeight(Es,Ts)+2.4})}refreshPositions(){const t=this.terrain.getSurfaceHeight(ga,xa);this.rangePos.set(ga,t,xa),this.rangeGroup&&this.rangeGroup.position.copy(this.rangePos);const e=this.terrain.getSurfaceHeight(Es,Ts);this.atmPos.set(Es,e,Ts),this.atmGroup&&this.atmGroup.position.copy(this.atmPos)}buildHud(){const t=document.createElement("style");t.textContent=`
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
    `,document.head.appendChild(t),this.crosshairEl=document.createElement("div"),this.crosshairEl.id="crosshair",document.body.appendChild(this.crosshairEl),this.moneyEl=document.createElement("div"),this.moneyEl.id="money-badge",document.body.appendChild(this.moneyEl),this.badgeEl=document.createElement("div"),this.badgeEl.id="weapon-badge",document.body.appendChild(this.badgeEl),this.toastEl=document.createElement("div"),this.toastEl.id="weapon-toast",document.body.appendChild(this.toastEl),this.toastTimer=0,this.promptEl=document.createElement("button"),this.promptEl.type="button",this.promptEl.id="interact-prompt",document.body.appendChild(this.promptEl),this.promptEl.addEventListener("click",()=>{this.isNearAtm(this.player.position)?this.openAtmMenu():this.isNearShootingRange(this.player.position)&&this.openShopMenu()}),this.modalEl=document.createElement("div"),this.modalEl.id="econ-modal",document.body.appendChild(this.modalEl)}formatKc(t){return`${Math.round(t).toLocaleString("cs-CZ")} Kč`}showToast(t,e=3.5){this.toastEl&&(this.toastEl.textContent=t,this.toastEl.style.display="block",this.toastTimer=e)}isNearAtm(t){return this.player.active&&Math.hypot(t.x-this.atmPos.x,t.z-this.atmPos.z)<4.8}isNearShootingRange(t){return this.player.active&&Math.hypot(t.x-this.rangePos.x,t.z-this.rangePos.z)<4.8}closeMenus(){this.menuOpen=!1,this.modalEl&&(this.modalEl.style.display="none")}openAtmMenu(){var l;(l=document.exitPointerLock)==null||l.call(document),this.isAiming=!1,this.isFiring=!1,this.menuOpen=!0;const t=document.createElement("div");t.style.cssText="width:min(400px,92vw);background:#0f172a;color:#f8fafc;border:1px solid rgba(56,189,248,0.4);border-radius:16px;padding:18px;font-family:system-ui,sans-serif;box-shadow:0 20px 50px rgba(0,0,0,0.6);";const e=document.createElement("div");e.textContent="Bankomat · Radnice Jaroměřice",e.style.cssText="font-size:16px;font-weight:700;color:#38bdf8;margin-bottom:6px;",t.appendChild(e);const n=document.createElement("div");n.textContent=`Aktuální hotovost: ${this.formatKc(this.money)}`,n.style.cssText="font-size:14px;color:#4ade80;font-weight:600;margin-bottom:14px;",t.appendChild(n);const s=document.createElement("div");s.textContent="Zadej částku k výběru (Kč, bez omezení):",s.style.cssText="font-size:13px;color:#cbd5e1;margin-bottom:6px;",t.appendChild(s);const o=document.createElement("input");o.type="number",o.min="1",o.step="100",o.value="2000",o.style.cssText="width:100%;box-sizing:border-box;padding:10px 12px;border-radius:10px;border:1px solid rgba(255,255,255,0.2);background:#1e293b;color:#f8fafc;font:600 15px system-ui,sans-serif;margin-bottom:10px;",t.appendChild(o);const r=document.createElement("div");r.style.cssText="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:12px;";for(const h of[500,2e3,1e4,5e4]){const d=document.createElement("button");d.type="button",d.textContent=`+${h.toLocaleString("cs-CZ")}`,d.style.cssText="padding:7px 4px;border-radius:8px;border:1px solid rgba(255,255,255,0.16);background:#1e293b;color:#e2e8f0;font:600 12px system-ui,sans-serif;cursor:pointer;",d.addEventListener("click",()=>{o.value=String((Number(o.value)||0)+h)}),r.appendChild(d)}t.appendChild(r);const a=document.createElement("button");a.type="button",a.textContent="Vybrat peníze",a.style.cssText="width:100%;padding:10px;border-radius:10px;border:none;background:#0284c7;color:#fff;font:700 14px system-ui,sans-serif;cursor:pointer;margin-bottom:8px;",a.addEventListener("click",()=>{const h=Math.max(0,Math.floor(Number(o.value)||0));h<=0||(this.money+=h,n.textContent=`Aktuální hotovost: ${this.formatKc(this.money)}`,this.updateWeaponVisibility(),this.showToast(`Vybráno ${this.formatKc(h)} z bankomatu`))}),t.appendChild(a);const c=document.createElement("button");c.type="button",c.textContent="Zavřít [Esc]",c.style.cssText="width:100%;padding:8px;border-radius:10px;border:1px solid rgba(255,255,255,0.16);background:transparent;color:#94a3b8;font:600 13px system-ui,sans-serif;cursor:pointer;",c.addEventListener("click",()=>this.closeMenus()),t.appendChild(c),this.modalEl.innerHTML="",this.modalEl.appendChild(t),this.modalEl.style.display="flex"}openShopMenu(){var e;(e=document.exitPointerLock)==null||e.call(document),this.isAiming=!1,this.isFiring=!1,this.menuOpen=!0;const t=()=>{const n=document.createElement("div");n.style.cssText="width:min(460px,94vw);background:#0f172a;color:#f8fafc;border:1px solid rgba(250,204,21,0.45);border-radius:16px;padding:18px;font-family:system-ui,sans-serif;box-shadow:0 20px 50px rgba(0,0,0,0.6);";const s=document.createElement("div");s.textContent="Střelnice · Obchod se zbraněmi",s.style.cssText="font-size:16px;font-weight:700;color:#facc15;margin-bottom:4px;",n.appendChild(s);const o=document.createElement("div");o.textContent=`Hotovost: ${this.formatKc(this.money)}  ·  Univerzální náboje: ${this.ammo} ks`,o.style.cssText="font-size:13px;font-weight:600;color:#4ade80;margin-bottom:14px;",n.appendChild(o);const r=document.createElement("div");r.textContent="Zbraně (3 varianty):",r.style.cssText="font-size:12px;font-weight:700;text-transform:uppercase;color:#94a3b8;margin-bottom:8px;",n.appendChild(r);for(const h of Object.values(rr)){const d=this.weapons.includes(h.id),p=document.createElement("div");p.style.cssText="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 10px;border-radius:10px;background:#1e293b;border:1px solid rgba(255,255,255,0.1);margin-bottom:8px;";const u=document.createElement("div");u.innerHTML=`<div style="font-weight:700;font-size:14px;">${h.name}</div><div style="font-size:12px;color:#94a3b8;">${h.desc}</div>`,p.appendChild(u);const g=document.createElement("button");g.type="button",d?(g.textContent="Zakoupeno",g.disabled=!0,g.style.cssText="padding:7px 11px;border-radius:8px;border:none;background:#14532d;color:#86efac;font:600 12px system-ui,sans-serif;"):(g.textContent=this.formatKc(h.price),g.style.cssText="padding:7px 11px;border-radius:8px;border:none;background:#eab308;color:#0f172a;font:700 12px system-ui,sans-serif;cursor:pointer;white-space:nowrap;",g.addEventListener("click",()=>{if(this.money<h.price){this.showToast("Nemáš dost peněz! Zajdi si k bankomatu u radnice.");return}this.money-=h.price,this.weapons.push(h.id),this.selectedIdx=this.weapons.length-1,this.updateWeaponVisibility(),this.showToast(`Zakoupena zbraň: ${h.name}`),t()})),p.appendChild(g),n.appendChild(p)}const a=document.createElement("div");a.textContent="Univerzální náboje (pro všechny zbraně):",a.style.cssText="font-size:12px;font-weight:700;text-transform:uppercase;color:#94a3b8;margin:12px 0 8px;",n.appendChild(a);const c=document.createElement("div");c.style.cssText="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px;";for(const h of[{count:30,price:300},{count:100,price:850},{count:300,price:2200}]){const d=document.createElement("button");d.type="button",d.innerHTML=`<div style="font-weight:700;">+${h.count} ks</div><div style="font-size:11px;color:#fde047;">${this.formatKc(h.price)}</div>`,d.style.cssText="padding:8px 6px;border-radius:10px;border:1px solid rgba(255,255,255,0.16);background:#1e293b;color:#f8fafc;font:600 13px system-ui,sans-serif;cursor:pointer;",d.addEventListener("click",()=>{if(this.money<h.price){this.showToast("Nemáš dost peněz! Zajdi si k bankomatu u radnice.");return}this.money-=h.price,this.ammo+=h.count,this.updateWeaponVisibility(),this.showToast(`Dokoupeno +${h.count} univerzálních nábojů`),t()}),c.appendChild(d)}n.appendChild(c);const l=document.createElement("button");l.type="button",l.textContent="Zavřít [Esc]",l.style.cssText="width:100%;padding:8px;border-radius:10px;border:1px solid rgba(255,255,255,0.16);background:transparent;color:#94a3b8;font:600 13px system-ui,sans-serif;cursor:pointer;",l.addEventListener("click",()=>this.closeMenus()),n.appendChild(l),this.modalEl.innerHTML="",this.modalEl.appendChild(n)};t(),this.modalEl.style.display="flex"}cycleWeapon(t=1){this.weapons.length<=1||(this.selectedIdx=(this.selectedIdx+t+this.weapons.length)%this.weapons.length,this.currentWeapon==="none"&&(this.isAiming=!1,this.isFiring=!1),this.updateWeaponVisibility())}setAiming(t){this.isAiming=t&&this.currentWeapon!=="none"&&this.player.active&&!this.menuOpen,this.crosshairEl&&this.crosshairEl.classList.toggle("aiming",this.isAiming)}setFiring(t){this.isFiring=t&&this.currentWeapon!=="none"&&this.player.active&&!this.menuOpen}updateWeaponVisibility(){const t=this.currentWeapon,e=t!=="none"&&this.player.active;for(const[n,s]of Object.entries(this.handModels))s.visible=e&&n===t;if(this.crosshairEl&&(this.crosshairEl.style.display=e?"block":"none",this.crosshairEl.classList.toggle("aiming",this.isAiming)),this.moneyEl&&(this.moneyEl.textContent=this.formatKc(this.money)),this.badgeEl)if(this.hasAnyWeapon()&&this.player.active){this.badgeEl.style.display="block";const n=rr[t];this.badgeEl.textContent=n?`${n.name} · ${this.ammo} nábojů`:`Holé ruce · ${this.ammo} nábojů`}else this.badgeEl.style.display="none"}spawnTracer(t,e){const n=t.distanceTo(e);if(n<.1)return;const s=new gn({color:16707722,transparent:!0,opacity:.9}),o=new Ht(.018,.018,n,5);o.rotateX(Math.PI/2);const r=new S(o,s);r.position.copy(t).add(e).multiplyScalar(.5),r.lookAt(e),this.scene.add(r),this.effects.push({mesh:r,life:.075,maxLife:.075})}spawnImpactSpark(t,e=!1){const n=new gn({color:e?16347926:14870768,transparent:!0,opacity:.95}),s=new S(new Oe(e?.24:.12,7,6),n);s.position.copy(t),this.scene.add(s),this.effects.push({mesh:s,life:.16,maxLife:.16,grow:2.2})}shoot(t){var o,r;const e=rr[this.currentWeapon];if(!e||!this.player.active||this.menuOpen||this.cooldown>0)return;if(this.ammo<=0){this.cooldown=.35,this.showToast("Došly náboje! Kup si univerzální náboje na Střelnici.",2.5);return}this.ammo-=1,this.cooldown=e.cooldown,this.recoilTimer=Math.min(.16,e.cooldown*.85),this.player.rightArm.rotation.x=-Math.PI*.48,this.player.mesh.updateMatrixWorld(!0);const n=new W;this.muzzleFlash.getWorldPosition(n),this.muzzleFlash.visible=!0;const s=[];for(const a of this.cars)a.mesh&&!a.occupied&&s.push(a.mesh);for(let a=0;a<e.pellets;a++){const c=(Math.random()-.5)*e.spread*2,l=(Math.random()-.5)*e.spread*2;this.raycaster.setFromCamera(new mt(c,l),t),this.raycaster.far=160;const h=this.raycaster.intersectObjects(s,!0),d=new W;this.raycaster.ray.at(120,d);let p=null;if(h.length>0){d.copy(h[0].point);let u=h[0].object;for(;u&&!((o=u.userData)!=null&&o.carEntity);)u=u.parent;p=((r=u==null?void 0:u.userData)==null?void 0:r.carEntity)||null}p?(p.applyBulletHit(e.damage),this.spawnImpactSpark(d,!0)):this.spawnImpactSpark(d,!1),this.spawnTracer(n,d)}this.updateWeaponVisibility()}update(t,e,n=null){var s;this.cooldown>0&&(this.cooldown=Math.max(0,this.cooldown-t)),this.recoilTimer>0?(this.recoilTimer=Math.max(0,this.recoilTimer-t),this.muzzleFlash&&(this.muzzleFlash.visible=this.recoilTimer>.08)):this.muzzleFlash&&(this.muzzleFlash.visible=!1),this.isFiring&&n&&((s=rr[this.currentWeapon])!=null&&s.auto)&&this.shoot(n),this.toastTimer>0&&(this.toastTimer=Math.max(0,this.toastTimer-t),this.toastTimer<=0&&this.toastEl&&(this.toastEl.style.display="none")),this.promptEl&&(!this.menuOpen&&this.isNearAtm(this.player.position)?(this.promptEl.textContent="Vybrat peníze z bankomatu [E]",this.promptEl.style.display="block"):!this.menuOpen&&this.isNearShootingRange(this.player.position)?(this.promptEl.textContent="Otevřít obchod Střelnice [E]",this.promptEl.style.display="block"):this.promptEl.style.display="none");for(let o=this.effects.length-1;o>=0;o--){const r=this.effects[o];r.life-=t,r.life<=0?(this.scene.remove(r.mesh),this.effects.splice(o,1)):(r.mesh.material.opacity=Math.max(0,r.life/r.maxLife),r.grow&&r.mesh.scale.addScalar(t*r.grow))}if(this.updateWeaponVisibility(),this.currentWeapon!=="none"&&this.player.active&&(this.isAiming||this.recoilTimer>0)){const o=this.recoilTimer/.16*.28;this.player.rightArm.rotation.x=-Math.PI*.48-o,this.player.yaw=e+Math.PI,this.player.mesh.rotation.y=this.player.yaw}}}const E1=document.getElementById("app"),xh=document.getElementById("status-text"),$n=document.getElementById("mode-badge"),T1=document.getElementById("speed-text"),A1=document.getElementById("coords-text"),_a=document.getElementById("map-open-btn"),Ki=document.getElementById("map-modal"),Ze=document.getElementById("map-canvas"),va=document.getElementById("map-close-btn"),ri=document.getElementById("map-zoom-city"),ai=document.getElementById("map-zoom-region"),_n=document.getElementById("interior-btn"),Be=new rd;Be.fog=new Er(13098216,48e-5);const Rn=new Sn(60,window.innerWidth/window.innerHeight,.25,3500),tn=new Dg({antialias:!0});tn.setSize(window.innerWidth,window.innerHeight);tn.setPixelRatio(Math.min(window.devicePixelRatio,2));tn.shadowMap.enabled=!0;tn.shadowMap.type=Ch;tn.toneMapping=Ph;tn.toneMappingExposure=1.05;tn.outputColorSpace=ve;E1.appendChild(tn.domElement);const C1=new W(140,145,110).normalize(),bd=new S(new Oe(2800,32,20),new ui({side:Qe,depthWrite:!1,uniforms:{uSunDir:{value:C1}},vertexShader:`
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
    `}));Be.add(bd);const R1=new gd(14412542,7037005,.95);Be.add(R1);const xn=new _d(16773590,1.85);xn.position.set(140,145,110);xn.castShadow=!0;xn.shadow.mapSize.set(2048,2048);xn.shadow.camera.near=20;xn.shadow.camera.far=900;xn.shadow.bias=-4e-4;xn.shadow.normalBias=.03;const Rr=260;xn.shadow.camera.left=-Rr;xn.shadow.camera.right=Rr;xn.shadow.camera.top=Rr;xn.shadow.camera.bottom=-Rr;Be.add(xn);Be.add(xn.target);const Ve=new Cx,mn=new yd(25),Dt=new w1(Be,Ve,mn),xc=new bi(Be,Ve,mn,{model:"up",x:205.8,z:13,heading:Math.PI/2}),_h=Ge(15.89738,49.09417),P1=new bi(Be,Ve,mn,{model:"roomster",x:_h.x,z:_h.z,heading:Math.PI/2}),Kn=[xc,P1];Dt.setCars(Kn);const vh=[14427686,2450411,4674921,13358561,1483594,15381256,16317180,16347926],I1=[{x:197.2,z:-9,h:-Math.PI/2},{x:197.2,z:-3.5,h:-Math.PI/2},{x:197.2,z:2,h:-Math.PI/2},{x:197.2,z:7.5,h:-Math.PI/2},{x:197.2,z:13,h:-Math.PI/2},{x:197.2,z:18.5,h:-Math.PI/2},{x:197.2,z:24,h:-Math.PI/2},{x:205.8,z:-9,h:Math.PI/2},{x:205.8,z:-3.5,h:Math.PI/2},{x:205.8,z:2,h:Math.PI/2},{x:205.8,z:7.5,h:Math.PI/2},{x:205.8,z:18.5,h:Math.PI/2},{x:205.8,z:24,h:Math.PI/2}];I1.forEach((i,t)=>{const e=t%3===1,n=vh[t%vh.length],s=new bi(Be,Ve,mn,{model:e?"roomster":"up",color:n,x:i.x,z:i.z,heading:i.h+(t%2===0?.03:-.02)});Kn.push(s)});let jt=null;const Ce=new b1(Be,Ve,Dt,Kn,mn),fi=new Set;let Ii=.2,Hs=.35,En=11,ho=.35,kc=0,Mr=.72,_c=125,Hc=!1;const Di=Ge(ts.kostel.lon,ts.kostel.lat),wo=t1();Dt.setIndoorCollisionWorld(wo.collisionWorld);let Je=!1,Ed=.2,Td=11;function Gc(){Je||jt||(Dt.position.clone(),Ed=Ii,Td=En,Je=!0,Dt.indoorMode=!0,Dt.flying=!1,Dt.velocityY=0,Dt.onGround=!0,Be.remove(Dt.mesh),wo.scene.add(Dt.mesh),Dt.position.copy(wo.spawnPos),Dt.mesh.position.copy(Dt.position),Ii=-Math.PI/2,Hs=.22,En=7.5)}function Pr(){Je&&(Je=!1,Dt.indoorMode=!1,wo.scene.remove(Dt.mesh),Be.add(Dt.mesh),Dt.position.set(Di.x-24,0,Di.z),Dt.velocityY=0,Dt.onGround=!0,Dt.snapToTerrain(),Ii=Ed,En=Td)}_n==null||_n.addEventListener("click",()=>{Je?Pr():Gc()});let He=null,Te=null,Ei=!1,Ao=!1,be=null,Ma=0;const zs=document.createElement("div");zs.style.cssText="position:fixed;inset:0;z-index:60;display:none;align-items:center;justify-content:center;background:rgba(2,6,23,0.68);backdrop-filter:blur(4px);";document.body.appendChild(zs);const Li=document.createElement("button");Li.type="button";Li.textContent="Nastoupit do autobusu [E]";Li.style.cssText="position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:45;display:none;padding:10px 18px;border-radius:12px;background:rgba(15,23,42,0.9);color:#fde047;border:1px solid rgba(250,204,21,0.5);font:600 14px/1.2 system-ui,sans-serif;cursor:pointer;";document.body.appendChild(Li);Li.addEventListener("click",()=>Ad());function vc(){Ao=!1,zs.style.display="none"}function Ad(i=null){var p;if(!Te||Te.isShuttleRiding()||jt)return;const t=i||Te.getNearestStationBus(Dt.position)||Te.shuttleBus;(p=document.exitPointerLock)==null||p.call(document),Ao=!0;const e=[{key:"blatnice",label:"Blatnice"},{key:"bohusice",label:"Bohušice"},{key:"bonov",label:"Boňov"},{key:"lesunky",label:"Lesůňky"},{key:"lukov",label:"Lukov"},{key:"ohrazenice",label:"Ohrazenice"},{key:"popovice",label:"Popovice"},{key:"prilozany",label:"Příložany"},{key:"pristpo",label:"Příštpo"},{key:"ratiborice",label:"Ratibořice"},{key:"vacenovice",label:"Vacenovice"}],n=document.createElement("div");n.style.cssText="width:min(420px,92vw);background:#0f172a;color:#f8fafc;border:1px solid rgba(255,255,255,0.18);border-radius:16px;padding:18px;font-family:system-ui,sans-serif;box-shadow:0 20px 50px rgba(0,0,0,0.55);";const s=document.createElement("div");s.textContent="Autobusová linka · Vyber cílovou obec (3 Kč/km)",s.style.cssText="font-size:15px;font-weight:700;margin-bottom:4px;color:#facc15;",n.appendChild(s);const o=document.createElement("div");o.textContent=`Hotovost: ${Ce.formatKc(Ce.money)}`,o.style.cssText="font-size:13px;font-weight:600;color:#4ade80;margin-bottom:12px;",n.appendChild(o);const r=document.createElement("div");r.style.cssText="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px;";const a=(u,g,x,m)=>{if(Ce.money<m){Ce.showToast(`Nemáš dost peněz na jízdenku (${m} Kč)! Zajdi k bankomatu.`);return}Ce.money-=m,Ce.updateWeaponVisibility(),Ce.showToast(`Jízdenka ${x}: -${m} Kč`),vc(),Dt.setActive(!1),Dt.flying=!1,kc=0,Mr=.72,ho=(t==null?void 0:t.heading)??0,En=Math.max(En,14),Te.startShuttleTrip(u,g,x,f=>{Dt.position.set(f.x+2.8,f.y,f.z),Dt.snapToTerrain(),Dt.setActive(!0),$n.textContent="Chůze"},t)};for(const u of e){const g=ts[u.key];if(!g)continue;const{x,z:m}=Ge(g.lon,g.lat),f=Te.estimateShuttleDistance(x,m,t)/1e3,_=Math.max(1,Math.round(f*3)),M=document.createElement("button");M.type="button",M.innerHTML=`<div style="font-weight:700;">${u.label}</div><div style="font-size:11px;color:#fde047;">${f.toFixed(1)} km · ${_} Kč</div>`,M.style.cssText="padding:8px 10px;border-radius:10px;border:1px solid rgba(255,255,255,0.14);background:#1e293b;color:#f8fafc;font:600 13px/1.25 system-ui,sans-serif;cursor:pointer;text-align:left;",M.addEventListener("click",()=>a(x,m,u.label,_)),r.appendChild(M)}n.appendChild(r);const c=Te.estimateShuttleDistance(-72.5,-238.5,t)/1e3,l=c<.05?0:Math.max(1,Math.round(c*3)),h=document.createElement("button");h.type="button",h.textContent=l>0?`Zpět na Autobusové nádraží (${c.toFixed(1)} km · ${l} Kč)`:"Zpět na Autobusové nádraží Jaroměřice",h.style.cssText="width:100%;padding:9px 12px;border-radius:10px;border:1px solid rgba(56,189,248,0.45);background:#0c4a6e;color:#e0f2fe;font:600 13px/1.2 system-ui,sans-serif;cursor:pointer;margin-bottom:8px;",h.addEventListener("click",()=>a(-72.5,-238.5,"Autobusové nádraží",l)),n.appendChild(h);const d=document.createElement("button");d.type="button",d.textContent="Zavřít [Esc]",d.style.cssText="width:100%;padding:8px 12px;border-radius:10px;border:1px solid rgba(255,255,255,0.14);background:transparent;color:#94a3b8;font:600 13px/1.2 system-ui,sans-serif;cursor:pointer;",d.addEventListener("click",vc),n.appendChild(d),zs.innerHTML="",zs.appendChild(n),zs.style.display="flex"}const Ue={cx:40,cz:30,scale:.42},Mh=(i,t)=>i>=-750&&i<=950&&t>=-650&&t<=750,wh=(i,t,e=320,n=null)=>{const s=!!jt,o=s?jt.position:Dt.position;let r=He!=null&&He.findRoadPath?He.findRoadPath(o.x,o.z,i,t):[];!r||r.length===0?r=[{x:o.x,z:o.z}]:Math.hypot(r[0].x-o.x,r[0].z-o.z)>2&&r.unshift({x:o.x,z:o.z});const a=r[r.length-1];if(Math.hypot(a.x-i,a.z-t)>2.5&&r.push({x:i,z:t}),r.length<2){n&&n();return}const c=[0];let l=0;for(let u=1;u<r.length;u++)l+=Math.hypot(r[u].x-r[u-1].x,r[u].z-r[u-1].z),c.push(l);if(l<3){s?(jt.position.set(i,0,t),jt.snapToTerrain()):(Dt.position.set(i,0,t),Dt.snapToTerrain()),n&&n();return}const h=r[1].x-r[0].x,d=r[1].z-r[0].z,p=Math.atan2(-h,-d);ho=p,s?jt.speed=0:(Dt.flying=!1,Dt.velocityY=0),be={routePts:r,cumDist:c,totalDist:l,time:0,duration:Math.max(1.4,Math.min(9,l/e)),isCar:s,heading:p,speed:0,onDone:n}},yh=(i,t,e="Mimo Jaroměřice")=>{Je&&Pr();const s=!!jt?jt.position:Dt.position,o=Mh(s.x,s.z),r=Mh(i,t);if(!o){Ce.showToast("Z obcí je možný pouze rychlý transport autobusem! Nastup do autobusu [E].",4.5);return}if(!r){Math.hypot(s.x- -70,s.z- -236)<12?Ce.showToast("Jsi u autobusu na nádraží. Můžeš nastoupit [E] a vybrat obec.",4):(Ce.showToast("Přesun k autobusu na autobusové nádraží…",3),wh(-70,-236,380,()=>{Ce.showToast("Jsi u autobusu na nádraží. Můžeš nastoupit [E] a vybrat obec.",4)}));return}wh(i,t,320,null)},Cd=()=>{const i=new Set(["bonov","ohrazenice","popovice","prilozany","ratiborice","vacenovice"]),t=new Set(["blatnice","bohusice","lesunky","lukov","pristpo"]),e=[];for(const[n,s]of Object.entries(ts)){const{x:o,z:r}=Ge(s.lon,s.lat),a=t.has(n)?"village":i.has(n)?"district":"landmark";e.push({key:n,label:s.label.replace(" Jaroměřice nad Rokytnou",""),x:o,z:r,cat:a})}return e.push({key:"sportovni_areal",label:"Sportovní areál",x:-351,z:8.5,cat:"landmark"}),e.push({key:"autobusove_nadrazi",label:"Autobusové nádraží",x:-74,z:-188,cat:"landmark"}),e.push({key:"bankomat",label:"Bankomat (Radnice)",x:203.8,z:47.2,cat:"landmark"}),e.push({key:"strelnice",label:"Střelnice (Obchod)",x:332.8,z:228.8,cat:"landmark"}),e.push({key:"auto",label:"Auto",x:xc.position.x,z:xc.position.z,cat:"landmark"}),e},yo=()=>{if(!Ei||!Ze)return;const i=Ze.getBoundingClientRect(),t=Math.min(2,window.devicePixelRatio||1),e=Math.max(300,Math.round(i.width)),n=Math.max(240,Math.round(i.height));(Ze.width!==e*t||Ze.height!==n*t)&&(Ze.width=e*t,Ze.height=n*t);const s=Ze.getContext("2d");s.setTransform(t,0,0,t,0,0),s.fillStyle="#0f172a",s.fillRect(0,0,e,n);const o=(d,p)=>({sx:e*.5+(d-Ue.cx)*Ue.scale,sy:n*.5+(p-Ue.cz)*Ue.scale});if(He!=null&&He.parkPolys){s.fillStyle="rgba(21, 128, 61, 0.42)";for(const d of He.parkPolys)d.length<3||(s.beginPath(),d.forEach((p,u)=>{const{sx:g,sy:x}=o(p.x,p.z);u===0?s.moveTo(g,x):s.lineTo(g,x)}),s.closePath(),s.fill())}if(He!=null&&He.waterPaths){s.strokeStyle="#0284c7",s.lineCap="round",s.lineJoin="round";for(const d of He.waterPaths)d.pts.length<2||(s.lineWidth=Math.max(1.5,d.width*Ue.scale*.7),s.beginPath(),d.pts.forEach((p,u)=>{const{sx:g,sy:x}=o(p.x,p.z);u===0?s.moveTo(g,x):s.lineTo(g,x)}),s.stroke())}if(He!=null&&He.roadPaths){s.strokeStyle="#64748b",s.lineCap="round",s.lineJoin="round",s.lineWidth=Math.max(1,5.5*Ue.scale);for(const d of He.roadPaths)d.length<2||(s.beginPath(),d.forEach((p,u)=>{const{sx:g,sy:x}=o(p.x,p.z);u===0?s.moveTo(g,x):s.lineTo(g,x)}),s.stroke())}const r=Cd(),a={landmark:"#facc15",district:"#4ade80",village:"#38bdf8"};s.font="600 11px system-ui, sans-serif",s.textBaseline="middle";for(const d of r){const{sx:p,sy:u}=o(d.x,d.z);if(p<-40||p>e+40||u<-20||u>n+20)continue;s.fillStyle=a[d.cat],s.beginPath(),s.arc(p,u,5.5,0,Math.PI*2),s.fill(),s.strokeStyle="#0f172a",s.lineWidth=1.5,s.stroke();const g=s.measureText(d.label).width;s.fillStyle="rgba(15, 23, 42, 0.84)",s.fillRect(p+8,u-8,g+8,16),s.fillStyle="#f8fafc",s.fillText(d.label,p+12,u)}const c=jt?jt.position:Dt.position,{sx:l,sy:h}=o(c.x,c.z);s.fillStyle="#ef4444",s.beginPath(),s.arc(l,h,6.5,0,Math.PI*2),s.fill(),s.strokeStyle="#ffffff",s.lineWidth=2,s.stroke()},Rd=i=>{i==="region"?(Ue.cx=-100,Ue.cz=200,Ue.scale=.068,ai==null||ai.classList.add("active"),ri==null||ri.classList.remove("active")):(Ue.cx=40,Ue.cz=30,Ue.scale=.42,ri==null||ri.classList.add("active"),ai==null||ai.classList.remove("active")),yo()},es=(i=null)=>{var t;Ei=i!==null?i:!Ei,Ki==null||Ki.classList.toggle("hidden",!Ei),Ei&&(fi.clear(),(t=document.exitPointerLock)==null||t.call(document),yo(),requestAnimationFrame(yo))};_a==null||_a.addEventListener("click",()=>es(!0));va==null||va.addEventListener("click",()=>es(!1));ri==null||ri.addEventListener("click",()=>Rd("city"));ai==null||ai.addEventListener("click",()=>Rd("region"));Ki==null||Ki.addEventListener("click",i=>{i.target===Ki&&es(!1)});let Wn=null;Ze==null||Ze.addEventListener("pointerdown",i=>{var t;Wn={x:i.clientX,y:i.clientY,cx:Ue.cx,cz:Ue.cz,moved:!1},(t=Ze.setPointerCapture)==null||t.call(Ze,i.pointerId)});Ze==null||Ze.addEventListener("pointermove",i=>{if(!Wn)return;const t=i.clientX-Wn.x,e=i.clientY-Wn.y;Math.hypot(t,e)>4&&(Wn.moved=!0),Ue.cx=Wn.cx-t/Ue.scale,Ue.cz=Wn.cz-e/Ue.scale,yo()});Ze==null||Ze.addEventListener("pointerup",i=>{if(!Wn)return;const t=!Wn.moved;if(Wn=null,!t)return;const e=Ze.getBoundingClientRect(),n=i.clientX-e.left,s=i.clientY-e.top,o=e.width,r=e.height,a=Cd();let c=null,l=16;for(const p of a){const u=o*.5+(p.x-Ue.cx)*Ue.scale,g=r*.5+(p.z-Ue.cz)*Ue.scale,x=Math.hypot(n-u,s-g);x<l&&(l=x,c=p)}if(c){const p=c.key==="auto"?2.5:18;yh(c.x,c.z+p,c.label),es(!1);return}const h=Ue.cx+(n-o*.5)/Ue.scale,d=Ue.cz+(s-r*.5)/Ue.scale;yh(h,d,"Mimo Jaroměřice"),es(!1)});Ze==null||Ze.addEventListener("wheel",i=>{i.preventDefault();const t=i.deltaY<0?1.18:1/1.18;Ue.scale=Math.max(.03,Math.min(2.5,Ue.scale*t)),yo()},{passive:!1});window.addEventListener("keydown",i=>{if(i.code==="Space"&&!i.repeat&&Dt.active){const t=performance.now();if(t-Ma<320){const e=Dt.toggleFly();$n.textContent=e?"Létání":"Chůze",Ma=0}else Ma=t}fi.add(i.code),i.code==="KeyE"&&(Je?Pr():Ce.isNearAtm(Dt.position)&&!jt&&!(Te!=null&&Te.isShuttleRiding())?Ce.openAtmMenu():Ce.isNearShootingRange(Dt.position)&&!jt&&!(Te!=null&&Te.isShuttleRiding())?Ce.openShopMenu():Te!=null&&Te.isNearShuttleBus(Dt.position)&&!jt&&!Te.isShuttleRiding()?Ad():!Pd()&&!jt&&Math.hypot(Dt.position.x-Di.x,Dt.position.z-Di.z)<26&&Gc()),i.code==="KeyT"&&(Ve.enabled=!Ve.enabled,Ve.updateGeometry(),Dt.snapToTerrain(),Kn.forEach(t=>t.snapToTerrain())),i.code==="KeyO"&&(He!=null&&He.toggleOrtofotoRoofs)&&He.toggleOrtofotoRoofs(),i.code==="KeyM"&&es(),i.code==="Escape"&&(Ei&&es(!1),Ao&&vc(),Ce.menuOpen&&Ce.closeMenus())});window.addEventListener("keyup",i=>fi.delete(i.code));tn.domElement.addEventListener("click",()=>{var i,t;document.pointerLockElement!==tn.domElement&&((t=(i=tn.domElement).requestPointerLock)==null||t.call(i))});tn.domElement.addEventListener("contextmenu",i=>i.preventDefault());window.addEventListener("mousedown",i=>{Ei||Ao||Ce.menuOpen||(i.button===1?(i.preventDefault(),Hc=!0):i.button===0&&document.pointerLockElement===tn.domElement?!jt&&!Je&&(Ce.setFiring(!0),Ce.shoot(Rn)):i.button===2&&!jt&&!Je&&Ce.setAiming(!0))});window.addEventListener("mouseup",i=>{i.button===1?Hc=!1:i.button===0?Ce.setFiring(!1):i.button===2&&Ce.setAiming(!1)});window.addEventListener("mousemove",i=>{(document.pointerLockElement===tn.domElement||Hc)&&(Te!=null&&Te.isShuttleRiding()?(kc-=i.movementX*.004,Mr=Math.max(.12,Math.min(1.42,Mr+i.movementY*.0035))):(Ii-=i.movementX*.0028,Hs=Math.max(.08,Math.min(1.35,Hs+i.movementY*.0025))))});window.addEventListener("wheel",i=>{if(Te!=null&&Te.isShuttleRiding()){_c=Math.max(12,Math.min(280,_c+i.deltaY*.08));return}if(!Ei&&!jt&&!Je&&Ce.hasAnyWeapon()&&!i.ctrlKey){Ce.cycleWeapon(i.deltaY>0?1:-1);return}En=Math.max(4,Math.min(45,En+i.deltaY*.01))},{passive:!0});window.addEventListener("resize",()=>{Rn.aspect=window.innerWidth/window.innerHeight,Rn.updateProjectionMatrix(),tn.setSize(window.innerWidth,window.innerHeight)});function Pd(){if(jt)return jt.occupied=!1,Dt.position.set(jt.position.x+2.4,jt.position.y,jt.position.z),Dt.setActive(!0),jt=null,$n.textContent=Dt.flying?"Létání":"Chůze",$n.classList.remove("driving"),!0;{let i=null,t=5.5;for(const e of Kn){if(e.exploded)continue;const n=Dt.position.distanceTo(e.position);n<t&&(t=n,i=e)}if(i)return i.occupied=!0,i.takenByPlayer=!0,jt=i,Dt.setActive(!1),$n.textContent=i.modelType==="bus"?"Autobus":i.modelType==="roomster"?"Roomster":"VW up!",$n.classList.add("driving"),!0}return!1}const Mn=document.getElementById("touch-joystick"),wr=document.getElementById("touch-knob"),bn=document.getElementById("btn-touch-fly"),ar=document.getElementById("btn-touch-sprint"),In=document.getElementById("btn-touch-down"),so=document.getElementById("btn-touch-action"),uo=document.getElementById("btn-touch-repair"),ao=document.getElementById("btn-touch-jump");let So=null;const Id=(i,t)=>{if(!Mn||!wr)return;const e=Mn.getBoundingClientRect(),n=e.left+e.width*.5,s=e.top+e.height*.5,o=e.width*.38;let r=i-n,a=t-s;const c=Math.hypot(r,a);c>o&&(r=r/c*o,a=a/c*o),wr.style.transform=`translate(${r}px, ${a}px)`;const l=r/o,h=-a/o;Dt.touchMoveX=l,Dt.touchMoveY=h,jt&&(jt.touchSteer=-l,jt.touchThrottle=h)},Ld=()=>{So=null,wr&&(wr.style.transform="translate(0px, 0px)"),Dt.touchMoveX=0,Dt.touchMoveY=0,jt&&(jt.touchSteer=0,jt.touchThrottle=0)};Mn==null||Mn.addEventListener("touchstart",i=>{if(i.preventDefault(),So===null&&i.changedTouches.length>0){const t=i.changedTouches[0];So=t.identifier,Id(t.clientX,t.clientY)}},{passive:!1});Mn==null||Mn.addEventListener("touchmove",i=>{i.preventDefault();for(const t of i.changedTouches)if(t.identifier===So){Id(t.clientX,t.clientY);break}},{passive:!1});Mn==null||Mn.addEventListener("touchend",i=>{for(const t of i.changedTouches)t.identifier===So&&Ld()});Mn==null||Mn.addEventListener("touchcancel",Ld);let Ds=null,Mc=0,wc=0,fo=0;tn.domElement.addEventListener("touchstart",i=>{if(i.touches.length===1&&Ds===null){const t=i.touches[0];Ds=t.identifier,Mc=t.clientX,wc=t.clientY}else i.touches.length===2&&(Ds=null,fo=Math.hypot(i.touches[0].clientX-i.touches[1].clientX,i.touches[0].clientY-i.touches[1].clientY))},{passive:!0});tn.domElement.addEventListener("touchmove",i=>{if(i.touches.length===1&&Ds!==null){const t=i.touches[0];t.identifier===Ds&&(Ii-=(t.clientX-Mc)*.0055,Hs=Math.max(.08,Math.min(1.35,Hs+(t.clientY-wc)*.0045)),Mc=t.clientX,wc=t.clientY)}else if(i.touches.length===2){const t=Math.hypot(i.touches[0].clientX-i.touches[1].clientX,i.touches[0].clientY-i.touches[1].clientY);fo>0&&(En=Math.max(4,Math.min(45,En-(t-fo)*.08))),fo=t}},{passive:!0});tn.domElement.addEventListener("touchend",i=>{i.touches.length===0&&(Ds=null,fo=0)});const zd=(i,t)=>{if(!i)return;i.addEventListener("pointerdown",n=>{n.preventDefault(),fi.add(t),i.classList.add("is-active")});const e=()=>{fi.delete(t),i.classList.remove("is-active")};i.addEventListener("pointerup",e),i.addEventListener("pointercancel",e),i.addEventListener("pointerleave",e)};zd(ao,"Space");zd(In,"KeyC");let cr=!1;ar==null||ar.addEventListener("click",()=>{cr=!cr,cr?fi.add("ShiftLeft"):fi.delete("ShiftLeft"),ar.classList.toggle("is-active",cr)});bn==null||bn.addEventListener("click",()=>{if(!Dt.active)return;const i=Dt.toggleFly();$n.textContent=i?"Létání":"Chůze",bn.classList.toggle("is-active",i),In==null||In.classList.toggle("hidden",!i)});so==null||so.addEventListener("click",()=>{Je?Pr():!Pd()&&!jt&&Math.hypot(Dt.position.x-Di.x,Dt.position.z-Di.z)<26&&Gc(),jt?(so.textContent="Vystoupit",bn==null||bn.classList.add("hidden"),In==null||In.classList.add("hidden"),ao&&(ao.textContent="Brzda")):(so.textContent="Auto [E]",bn==null||bn.classList.remove("hidden"),In==null||In.classList.toggle("hidden",!Dt.flying),ao&&(ao.textContent="Skok"))});uo==null||uo.addEventListener("click",()=>{jt==null||jt.repair()});const wa=document.getElementById("loading-screen"),Sh=document.getElementById("loading-bar"),bh=document.getElementById("loading-status");function lr(i,t){Sh&&(Sh.style.width=`${i}%`),bh&&t&&(bh.textContent=t)}function L1(){wa&&(wa.style.opacity="0",setTimeout(()=>{wa.style.display="none"},460))}async function z1(){try{lr(20,"Načítám výškopisný terén (ČÚZK DEM)…");const i=await Ve.loadOptionalDem("/terrain.json"),t=Ve.createMesh(12e3,480);Be.add(t),lr(45,"Načítám budovy, silnice a řeku (map.geojson)…");const e=await r1(Be,Ve,mn);He=e,Dt.setLandmarkGroup(e.landmarkGroup),Dt.setRoofMeshes(e.roofMeshes),Dt.setGroundMeshes(e.roadMeshes),lr(75,"Stavím park, náměstí, dopravu a linkové autobusy…"),Te=new S1(Be,Ve,mn,e.roadPaths,Kn,96,e.busRoute,e.findRoadPath);const n=["blatnice","bohusice","bonov","lesunky","lukov","ohrazenice","popovice","prilozany","pristpo","ratiborice","vacenovice"].map(l=>{const h=ts[l];if(!h)return null;const d=Ge(h.lon,h.lat);return{key:l,label:h.label,x:d.x,z:d.z}}).filter(Boolean);Te.spawnVillageBuses(n);const s=M1(Be,Ve,mn),o=$x(Be,Ve,mn),r=jx(Be,Ve);if(r!=null&&r.slots){const l=[14427686,2450411,16317180,1483594,9741240,16347926,1976635,15381256];r.slots.forEach((h,d)=>{if(d%3===1)return;const p=new bi(Be,Ve,mn,{model:d%2===0?"up":"roomster",color:l[d%l.length],x:h.x,z:h.z,heading:h.h+(d%2===0?.03:-.02)});Kn.push(p)})}Dt.setGroundMeshes([...e.roadMeshes||[],...(s==null?void 0:s.walkMeshes)||[],...o||[],...r!=null&&r.groundMesh?[r.groundMesh]:[]]),e1(Be,Ve,mn),Kx(Be,Ve,mn),Qx(Be,Ve,mn),Jx(Be,Ve,mn);const a=qx(Be,Ve);Be.add(mc("Hora Ebott",a.pos.x,a.baseY+a.peakH+5,a.pos.z));const c=i?"ČÚZK DEM":"údolí Rokytné";xh.textContent=`Načteno (${e.sourceName}): ${e.buildingCount} budov, ${e.roadCount} cest, ${e.landmarkCount} dominant (${c})`}catch(i){xh.textContent=`Chyba načtení mapy: ${i.message}`}finally{Dt.snapToTerrain(),Ce.refreshPositions(),Kn.forEach(i=>i.snapToTerrain()),lr(100,"Svět připraven!"),setTimeout(L1,250)}}z1();const D1=new bx,ya=new Fc,Eh=new W,Th=new W;function Dd(){requestAnimationFrame(Dd);const i=Math.min(.05,D1.getDelta());let t=0;if(be){be.time+=i;const E=Math.min(1,be.time/be.duration),D=E*E*(3-2*E)*be.totalDist;let U=0;for(;U<be.cumDist.length-2&&be.cumDist[U+1]<D;)U++;const B=be.cumDist[U],k=be.cumDist[U+1],q=Math.max(.01,k-B),Y=Math.max(0,Math.min(1,(D-B)/q)),at=be.routePts[U],it=be.routePts[U+1],Mt=it.x-at.x,St=it.z-at.z,xt=Mt/q,$=St/q,et=be.isCar?1.5:0,ot=at.x+Mt*Y-$*et,rt=at.z+St*Y+xt*et,_t=Ve.getSurfaceHeight(ot,rt)+(be.isCar?.24:.03);be.heading=Math.atan2(-xt,-$);const At=6*E*(1-E);if(be.speed=be.totalDist/be.duration*At,t=be.speed,be.isCar&&jt){jt.position.set(ot,_t,rt),jt.heading=be.heading,jt.mesh.position.copy(jt.position),jt.mesh.rotation.order="YXZ",jt.mesh.rotation.y=be.heading;const pt=Ve.getSurfaceHeight(ot+xt*1.5,rt+$*1.5)+.24;jt.mesh.rotation.x=Math.atan2(pt-_t,1.5);for(const Ut of jt.wheels)Ut.rotation.x-=Math.min(45,be.speed)*i*3}else{Dt.position.set(ot,_t,rt),Dt.yaw=be.heading+Math.PI,Dt.walkPhase+=i*18;const pt=Math.sin(Dt.walkPhase)*.55;Dt.leftLeg.rotation.x=pt,Dt.rightLeg.rotation.x=-pt,Dt.leftArm.rotation.x=-pt*.85,Dt.rightArm.rotation.x=pt*.85,Dt.mesh.position.copy(Dt.position),Dt.mesh.rotation.y=Dt.yaw}if(E>=1){const pt=be.isCar,Ut=be.onDone;be=null,pt&&jt?jt.snapToTerrain():Dt.snapToTerrain(),Ut&&Ut()}}else t=Dt.update(i,fi,Ii);Je&&(Dt.flying=!1,Dt.position.y<0&&(Dt.position.y=0),Dt.position.x=Math.max(-13.5,Math.min(20,Dt.position.x)),Dt.position.z=Math.max(-11.5,Math.min(11.5,Dt.position.z)),Dt.mesh.position.copy(Dt.position),En=Math.min(En,13.5)),Te&&!Je&&Te.update(i),Je||y1(Kn),Ce.update(i,Ii,Rn);let e=0;for(const E of Kn){if(be&&be.isCar&&E===jt){e=be.speed;continue}const I=E.update(i,fi);E===jt&&(e=I)}const n=Te==null?void 0:Te.getRidingBus(),s=!!n,o=!!be,r=n?n.position:jt?jt.position:Dt.position,a=n?n.speed:jt?e:t,c=Ce.isAiming&&!jt&&!s&&!o&&!Je&&Ce.currentWeapon!=="none",l=c?48:s||o?52:60;Math.abs(Rn.fov-l)>.1&&(Rn.fov+=(l-Rn.fov)*Math.min(1,i*12),Rn.updateProjectionMatrix());const h=!jt&&!s&&!o&&!Je&&Ce.currentWeapon!=="none",d=r.y+(s||o?1.5:(jt==null?void 0:jt.modelType)==="bus"?2.2:jt?1.6:h?2.28:1.7);if(s||o){let I=(n?n.heading:be.heading)+kc-ho;for(;I>Math.PI;)I-=Math.PI*2;for(;I<-Math.PI;)I+=Math.PI*2;ho+=I*Math.min(1,i*4.5)}const p=s||o?ho:Ii,u=s?Mr:o?.58:Hs,g=Math.sin(p)*Math.cos(u),x=Math.sin(u),m=Math.cos(p)*Math.cos(u);let f=s?_c:o?be.isCar?82:46:c?Math.min(En,3.1):En;if(!Je&&!s&&!o){if(He!=null&&He.landmarkGroup){Th.set(g,x,m);for(const E of[0,-.35]){Eh.set(r.x,d+E,r.z),ya.set(Eh,Th),ya.far=f;const I=ya.intersectObjects(He.landmarkGroup.children,!0);I.length>0&&(f=Math.min(f,Math.max(.25,I[0].distance-.38)))}}for(let E=.25;E<=f;E+=.25){const I=r.x+g*E,D=d+x*E,U=r.z+m*E;if(mn.resolveCircle(I,U,.42,D).collided){f=Math.min(f,Math.max(.25,E-.35));break}}}!jt&&(Dt!=null&&Dt.mesh)&&(Dt.mesh.visible=f>=.55);const _=Math.cos(p),M=-Math.sin(p),v=c?.55:0,T=r.x+_*v,b=r.z+M*v,R=T+g*f;let C=d+x*f;const y=b+m*f;if(!Je){const E=Ve.getSurfaceHeight(R,y)+.45;C<E&&(C=E)}if(Rn.position.set(R,C,y),Rn.lookAt(T,d,b),bd.position.copy(Rn.position),xn.position.set(r.x+140,r.y+145,r.z+110),xn.target.position.copy(r),Je)$n.textContent="Kostel sv. Markéty",_n==null||_n.classList.remove("hidden"),_n&&(_n.textContent="Odejít z kostela [E]"),Li.style.display="none";else if(n)$n.textContent=`Autobus → ${n.destLabel}`,Li.style.display="none",_n==null||_n.classList.add("hidden");else{jt||($n.textContent=Dt.flying?"Létání":"Chůze");const E=!jt&&!Ao&&(Te==null?void 0:Te.isNearShuttleBus(Dt.position));Li.style.display=E?"block":"none";const I=!jt&&!E&&Math.hypot(Dt.position.x-Di.x,Dt.position.z-Di.z)<26;_n&&(_n.classList.toggle("hidden",!I),I&&(_n.textContent="Vstoupit do kostela [E]"))}T1.textContent=`${Math.round(a*3.6)} km/h`,uo&&uo.classList.toggle("hidden",!(jt&&jt.health<99)),In&&!jt&&(In.classList.toggle("hidden",!Dt.flying),bn==null||bn.classList.toggle("is-active",Dt.flying));const w=wd(r.x,r.z);A1.textContent=`${w.lat.toFixed(5)}° N, ${w.lon.toFixed(5)}° E`,tn.render(Je?wo.scene:Be,Rn)}Dd();
