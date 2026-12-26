(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const oc="170",cu=0,Rc=1,lu=2,nh=1,ih=2,Qn=3,Si=0,$e=1,Ae=2,gi=0,_s=1,Pc=2,Ic=3,Lc=4,hu=5,Ni=100,uu=101,du=102,fu=103,pu=104,mu=200,gu=201,xu=202,_u=203,aa=204,ca=205,vu=206,Mu=207,wu=208,yu=209,Su=210,Eu=211,bu=212,Tu=213,Au=214,la=0,ha=1,ua=2,Es=3,da=4,fa=5,pa=6,ma=7,sh=0,Cu=1,Ru=2,xi=0,Pu=1,Iu=2,Lu=3,Du=4,zu=5,Uu=6,Nu=7,oh=300,bs=301,Ts=302,ga=303,xa=304,cr=306,an=1e3,Fi=1001,_a=1002,Mn=1003,Ou=1004,_o=1005,Hn=1006,vr=1007,Bi=1008,oi=1009,rh=1010,ah=1011,io=1012,rc=1013,Hi=1014,Gn=1015,fo=1016,ac=1017,cc=1018,As=1020,ch=35902,lh=1021,hh=1022,Un=1023,uh=1024,dh=1025,vs=1026,Cs=1027,lc=1028,hc=1029,fh=1030,uc=1031,dc=1033,Ko=33776,jo=33777,$o=33778,Qo=33779,va=35840,Ma=35841,wa=35842,ya=35843,Sa=36196,Ea=37492,ba=37496,Ta=37808,Aa=37809,Ca=37810,Ra=37811,Pa=37812,Ia=37813,La=37814,Da=37815,za=37816,Ua=37817,Na=37818,Oa=37819,Fa=37820,Ba=37821,tr=36492,ka=36494,Ha=36495,ph=36283,Ga=36284,Va=36285,Wa=36286,Fu=3200,Bu=3201,mh=0,ku=1,pi="",Ce="srgb",Is="srgb-linear",lr="linear",Ie="srgb",Zi=7680,Dc=519,Hu=512,Gu=513,Vu=514,gh=515,Wu=516,Xu=517,Yu=518,qu=519,Xa=35044,zc="300 es",ni=2e3,nr=2001;class Ls{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mr=Math.PI/180,Ya=180/Math.PI;function ii(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function nn(i,t,e){return Math.max(t,Math.min(e,i))}function Zu(i,t){return(i%t+t)%t}function wr(i,t,e){return(1-e)*i+e*t}function Bn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Le(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class mt{constructor(t=0,e=0){mt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(nn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ve{constructor(t,e,n,s,o,r,a,c,l){ve.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l)}set(t,e,n,s,o,r,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=o,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],v=s[1],M=s[4],_=s[7],R=s[2],T=s[5],P=s[8];return o[0]=r*x+a*v+c*R,o[3]=r*m+a*M+c*T,o[6]=r*p+a*_+c*P,o[1]=l*x+h*v+u*R,o[4]=l*m+h*M+u*T,o[7]=l*p+h*_+u*P,o[2]=f*x+d*v+g*R,o[5]=f*m+d*M+g*T,o[8]=f*p+d*_+g*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*a*l-n*o*h+n*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*r-a*l,f=a*c-h*o,d=l*o-r*c,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*r)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*o-a*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(r*e-n*o)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(yr.makeScale(t,e)),this}rotate(t){return this.premultiply(yr.makeRotation(-t)),this}translate(t,e){return this.premultiply(yr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const yr=new ve;function xh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ir(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ju(){const i=ir("canvas");return i.style.display="block",i}const Uc={};function Js(i){i in Uc||(Uc[i]=!0,console.warn(i))}function Ku(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function ju(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function $u(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Te={enabled:!0,workingColorSpace:Is,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ie&&(i.r=si(i.r),i.g=si(i.g),i.b=si(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ie&&(i.r=Ms(i.r),i.g=Ms(i.g),i.b=Ms(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===pi?lr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Nc=[.64,.33,.3,.6,.15,.06],Oc=[.2126,.7152,.0722],Fc=[.3127,.329],Bc=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kc=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Te.define({[Is]:{primaries:Nc,whitePoint:Fc,transfer:lr,toXYZ:Bc,fromXYZ:kc,luminanceCoefficients:Oc,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:Nc,whitePoint:Fc,transfer:Ie,toXYZ:Bc,fromXYZ:kc,luminanceCoefficients:Oc,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}});let Ji;class Qu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ji===void 0&&(Ji=ir("canvas")),Ji.width=t.width,Ji.height=t.height;const n=Ji.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ji}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ir("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=si(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(si(e[n]/255)*255):e[n]=si(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let td=0;class _h{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=ii(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Sr(s[r].image)):o.push(Sr(s[r]))}else o=Sr(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function Sr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ed=0;class cn extends Ls{constructor(t=cn.DEFAULT_IMAGE,e=cn.DEFAULT_MAPPING,n=Fi,s=Fi,o=Hn,r=Bi,a=Un,c=oi,l=cn.DEFAULT_ANISOTROPY,h=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=ii(),this.name="",this.source=new _h(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==oh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case an:t.x=t.x-Math.floor(t.x);break;case Fi:t.x=t.x<0?0:1;break;case _a:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case an:t.y=t.y-Math.floor(t.y);break;case Fi:t.y=t.y<0?0:1;break;case _a:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=oh;cn.DEFAULT_ANISOTROPY=1;class ze{constructor(t=0,e=0,n=0,s=1){ze.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,_=(d+1)/2,R=(p+1)/2,T=(h+f)/4,P=(u+x)/4,C=(g+m)/4;return M>_&&M>R?M<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(M),s=T/n,o=P/n):_>R?_<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(_),n=T/s,o=C/s):R<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(R),n=P/o,s=C/o),this.set(n,s,o,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class nd extends Ls{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ze(0,0,t,e),this.scissorTest=!1,this.viewport=new ze(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new cn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new _h(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Gi extends nd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class vh extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class id extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class po{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const f=o[r+0],d=o[r+1],g=o[r+2],x=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let m=1-a;const p=c*f+l*d+h*g+u*x,v=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const R=Math.sqrt(M),T=Math.atan2(R,p*v);m=Math.sin(m*T)/R,a=Math.sin(a*T)/R}const _=a*v;if(c=c*m+f*_,l=l*m+d*_,h=h*m+g*_,u=u*m+x*_,m===1-a){const R=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=R,l*=R,h*=R,u*=R}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=o[r],f=o[r+1],d=o[r+2],g=o[r+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(o/2),f=c(n/2),d=c(s/2),g=c(o/2);switch(r){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(o-l)*d,this._z=(r-s)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+r)/d,this._z=(o+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(o-l)/d,this._x=(s+r)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(r-s)/d,this._x=(o+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(nn(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+r*a+s*l-o*c,this._y=s*h+r*c+o*a-n*l,this._z=o*h+r*l+n*c-s*a,this._w=r*h-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*r+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=r*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=o*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class G{constructor(t=0,e=0,n=0){G.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*n),h=2*(a*e-o*s),u=2*(o*n-r*e);return this.x=e+c*l+r*u-a*h,this.y=n+c*h+a*l-o*u,this.z=s+c*u+o*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Er.copy(this).projectOnVector(t),this.sub(Er)}reflect(t){return this.sub(Er.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(nn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Er=new G,Hc=new po;class Yi{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Pn):Pn.fromBufferAttribute(o,r),Pn.applyMatrix4(t.matrixWorld),this.expandByPoint(Pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vo.copy(n.boundingBox)),vo.applyMatrix4(t.matrixWorld),this.union(vo)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pn),Pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fs),Mo.subVectors(this.max,Fs),Ki.subVectors(t.a,Fs),ji.subVectors(t.b,Fs),$i.subVectors(t.c,Fs),ci.subVectors(ji,Ki),li.subVectors($i,ji),Ci.subVectors(Ki,$i);let e=[0,-ci.z,ci.y,0,-li.z,li.y,0,-Ci.z,Ci.y,ci.z,0,-ci.x,li.z,0,-li.x,Ci.z,0,-Ci.x,-ci.y,ci.x,0,-li.y,li.x,0,-Ci.y,Ci.x,0];return!br(e,Ki,ji,$i,Mo)||(e=[1,0,0,0,1,0,0,0,1],!br(e,Ki,ji,$i,Mo))?!1:(wo.crossVectors(ci,li),e=[wo.x,wo.y,wo.z],br(e,Ki,ji,$i,Mo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Zn=[new G,new G,new G,new G,new G,new G,new G,new G],Pn=new G,vo=new Yi,Ki=new G,ji=new G,$i=new G,ci=new G,li=new G,Ci=new G,Fs=new G,Mo=new G,wo=new G,Ri=new G;function br(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){Ri.fromArray(i,o);const a=s.x*Math.abs(Ri.x)+s.y*Math.abs(Ri.y)+s.z*Math.abs(Ri.z),c=t.dot(Ri),l=e.dot(Ri),h=n.dot(Ri);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const sd=new Yi,Bs=new G,Tr=new G;class mo{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):sd.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Bs.subVectors(t,this.center);const e=Bs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Bs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Tr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Bs.copy(t.center).add(Tr)),this.expandByPoint(Bs.copy(t.center).sub(Tr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Jn=new G,Ar=new G,yo=new G,hi=new G,Cr=new G,So=new G,Rr=new G;class Mh{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Jn.copy(this.origin).addScaledVector(this.direction,e),Jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ar.copy(t).add(e).multiplyScalar(.5),yo.copy(e).sub(t).normalize(),hi.copy(this.origin).sub(Ar);const o=t.distanceTo(e)*.5,r=-this.direction.dot(yo),a=hi.dot(this.direction),c=-hi.dot(yo),l=hi.lengthSq(),h=Math.abs(1-r*r);let u,f,d,g;if(h>0)if(u=r*c-a,f=r*a-c,g=o*h,u>=0)if(f>=-g)if(f<=g){const x=1/h;u*=x,f*=x,d=u*(u+r*f+2*a)+f*(r*u+f+2*c)+l}else f=o,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*c)+l;else f=-o,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-r*o+a)),f=u>0?-o:Math.min(Math.max(-o,-c),o),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-o,-c),o),d=f*(f+2*c)+l):(u=Math.max(0,-(r*o+a)),f=u>0?o:Math.min(Math.max(-o,-c),o),d=-u*u+f*(f+2*c)+l);else f=r>0?-o:o,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ar).addScaledVector(yo,f),d}intersectSphere(t,e){Jn.subVectors(t.center,this.origin);const n=Jn.dot(this.direction),s=Jn.dot(Jn)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(o=(t.min.y-f.y)*h,r=(t.max.y-f.y)*h):(o=(t.max.y-f.y)*h,r=(t.min.y-f.y)*h),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Jn)!==null}intersectTriangle(t,e,n,s,o){Cr.subVectors(e,t),So.subVectors(n,t),Rr.crossVectors(Cr,So);let r=this.direction.dot(Rr),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;hi.subVectors(this.origin,t);const c=a*this.direction.dot(So.crossVectors(hi,So));if(c<0)return null;const l=a*this.direction.dot(Cr.cross(hi));if(l<0||c+l>r)return null;const h=-a*hi.dot(Rr);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Re{constructor(t,e,n,s,o,r,a,c,l,h,u,f,d,g,x,m){Re.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l,h,u,f,d,g,x,m)}set(t,e,n,s,o,r,a,c,l,h,u,f,d,g,x,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=o,p[5]=r,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Re().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Qi.setFromMatrixColumn(t,0).length(),o=1/Qi.setFromMatrixColumn(t,1).length(),r=1/Qi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const f=r*h,d=r*u,g=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=g+d*l,e[10]=r*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f+x*a,e[4]=g*a-d,e[8]=r*l,e[1]=r*u,e[5]=r*h,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=r*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f-x*a,e[4]=-r*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=r*h,e[9]=x-f*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const f=r*h,d=r*u,g=a*h,x=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const f=r*c,d=r*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=r*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){const f=r*c,d=r*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=r*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(od,t,rd)}lookAt(t,e,n){const s=this.elements;return gn.subVectors(t,e),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),ui.crossVectors(n,gn),ui.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),ui.crossVectors(n,gn)),ui.normalize(),Eo.crossVectors(gn,ui),s[0]=ui.x,s[4]=Eo.x,s[8]=gn.x,s[1]=ui.y,s[5]=Eo.y,s[9]=gn.y,s[2]=ui.z,s[6]=Eo.z,s[10]=gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],M=n[7],_=n[11],R=n[15],T=s[0],P=s[4],C=s[8],y=s[12],w=s[1],b=s[5],D=s[9],z=s[13],F=s[2],U=s[6],k=s[10],Z=s[14],N=s[3],nt=s[7],rt=s[11],Et=s[15];return o[0]=r*T+a*w+c*F+l*N,o[4]=r*P+a*b+c*U+l*nt,o[8]=r*C+a*D+c*k+l*rt,o[12]=r*y+a*z+c*Z+l*Et,o[1]=h*T+u*w+f*F+d*N,o[5]=h*P+u*b+f*U+d*nt,o[9]=h*C+u*D+f*k+d*rt,o[13]=h*y+u*z+f*Z+d*Et,o[2]=g*T+x*w+m*F+p*N,o[6]=g*P+x*b+m*U+p*nt,o[10]=g*C+x*D+m*k+p*rt,o[14]=g*y+x*z+m*Z+p*Et,o[3]=v*T+M*w+_*F+R*N,o[7]=v*P+M*b+_*U+R*nt,o[11]=v*C+M*D+_*k+R*rt,o[15]=v*y+M*z+_*Z+R*Et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+o*c*u-s*l*u-o*a*f+n*l*f+s*a*d-n*c*d)+x*(+e*c*d-e*l*f+o*r*f-s*r*d+s*l*h-o*c*h)+m*(+e*l*u-e*a*d-o*r*u+n*r*d+o*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*f+s*r*u-n*r*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],v=u*m*l-x*f*l+x*c*d-a*m*d-u*c*p+a*f*p,M=g*f*l-h*m*l-g*c*d+r*m*d+h*c*p-r*f*p,_=h*x*l-g*u*l+g*a*d-r*x*d-h*a*p+r*u*p,R=g*u*c-h*x*c-g*a*f+r*x*f+h*a*m-r*u*m,T=e*v+n*M+s*_+o*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/T;return t[0]=v*P,t[1]=(x*f*o-u*m*o-x*s*d+n*m*d+u*s*p-n*f*p)*P,t[2]=(a*m*o-x*c*o+x*s*l-n*m*l-a*s*p+n*c*p)*P,t[3]=(u*c*o-a*f*o-u*s*l+n*f*l+a*s*d-n*c*d)*P,t[4]=M*P,t[5]=(h*m*o-g*f*o+g*s*d-e*m*d-h*s*p+e*f*p)*P,t[6]=(g*c*o-r*m*o-g*s*l+e*m*l+r*s*p-e*c*p)*P,t[7]=(r*f*o-h*c*o+h*s*l-e*f*l-r*s*d+e*c*d)*P,t[8]=_*P,t[9]=(g*u*o-h*x*o-g*n*d+e*x*d+h*n*p-e*u*p)*P,t[10]=(r*x*o-g*a*o+g*n*l-e*x*l-r*n*p+e*a*p)*P,t[11]=(h*a*o-r*u*o-h*n*l+e*u*l+r*n*d-e*a*d)*P,t[12]=R*P,t[13]=(h*x*s-g*u*s+g*n*f-e*x*f-h*n*m+e*u*m)*P,t[14]=(g*a*s-r*x*s-g*n*c+e*x*c+r*n*m-e*a*m)*P,t[15]=(r*u*s-h*a*s+h*n*c-e*u*c-r*n*f+e*a*f)*P,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,h=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*r,0,l*c-s*a,h*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,h=r+r,u=a+a,f=o*l,d=o*h,g=o*u,x=r*h,m=r*u,p=a*u,v=c*l,M=c*h,_=c*u,R=n.x,T=n.y,P=n.z;return s[0]=(1-(x+p))*R,s[1]=(d+_)*R,s[2]=(g-M)*R,s[3]=0,s[4]=(d-_)*T,s[5]=(1-(f+p))*T,s[6]=(m+v)*T,s[7]=0,s[8]=(g+M)*P,s[9]=(m-v)*P,s[10]=(1-(f+x))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=Qi.set(s[0],s[1],s[2]).length();const r=Qi.set(s[4],s[5],s[6]).length(),a=Qi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],In.copy(this);const l=1/o,h=1/r,u=1/a;return In.elements[0]*=l,In.elements[1]*=l,In.elements[2]*=l,In.elements[4]*=h,In.elements[5]*=h,In.elements[6]*=h,In.elements[8]*=u,In.elements[9]*=u,In.elements[10]*=u,e.setFromRotationMatrix(In),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=ni){const c=this.elements,l=2*o/(e-t),h=2*o/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let d,g;if(a===ni)d=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===nr)d=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=ni){const c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(r-o),f=(e+t)*l,d=(n+s)*h;let g,x;if(a===ni)g=(r+o)*u,x=-2*u;else if(a===nr)g=o*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Qi=new G,In=new Re,od=new G(0,0,0),rd=new G(1,1,1),ui=new G,Eo=new G,gn=new G,Gc=new Re,Vc=new po;class Wn{constructor(t=0,e=0,n=0,s=Wn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-nn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(nn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-nn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(nn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-nn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vc.setFromEuler(this),this.setFromQuaternion(Vc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Wn.DEFAULT_ORDER="XYZ";class fc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ad=0;const Wc=new G,ts=new po,Kn=new Re,bo=new G,ks=new G,cd=new G,ld=new po,Xc=new G(1,0,0),Yc=new G(0,1,0),qc=new G(0,0,1),Zc={type:"added"},hd={type:"removed"},es={type:"childadded",child:null},Pr={type:"childremoved",child:null};class ke extends Ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ke.DEFAULT_UP.clone();const t=new G,e=new Wn,n=new po,s=new G(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Re},normalMatrix:{value:new ve}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=ke.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.multiply(ts),this}rotateOnWorldAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.premultiply(ts),this}rotateX(t){return this.rotateOnAxis(Xc,t)}rotateY(t){return this.rotateOnAxis(Yc,t)}rotateZ(t){return this.rotateOnAxis(qc,t)}translateOnAxis(t,e){return Wc.copy(t).applyQuaternion(this.quaternion),this.position.add(Wc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xc,t)}translateY(t){return this.translateOnAxis(Yc,t)}translateZ(t){return this.translateOnAxis(qc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?bo.copy(t):bo.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(ks,bo,this.up):Kn.lookAt(bo,ks,this.up),this.quaternion.setFromRotationMatrix(Kn),s&&(Kn.extractRotation(s.matrixWorld),ts.setFromRotationMatrix(Kn),this.quaternion.premultiply(ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zc),es.child=t,this.dispatchEvent(es),es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hd),Pr.child=t,this.dispatchEvent(Pr),Pr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zc),es.child=t,this.dispatchEvent(es),es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,t,cd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,ld,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];o(t.shapes,u)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),u=r(t.shapes),f=r(t.skeletons),d=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ke.DEFAULT_UP=new G(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ln=new G,jn=new G,Ir=new G,$n=new G,ns=new G,is=new G,Jc=new G,Lr=new G,Dr=new G,zr=new G,Ur=new ze,Nr=new ze,Or=new ze;class An{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ln.subVectors(t,e),s.cross(Ln);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){Ln.subVectors(s,e),jn.subVectors(n,e),Ir.subVectors(t,e);const r=Ln.dot(Ln),a=Ln.dot(jn),c=Ln.dot(Ir),l=jn.dot(jn),h=jn.dot(Ir),u=r*l-a*a;if(u===0)return o.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,g=(r*h-a*c)*f;return o.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(t,e,n,s,o,r,a,c){return this.getBarycoord(t,e,n,s,$n)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,$n.x),c.addScaledVector(r,$n.y),c.addScaledVector(a,$n.z),c)}static getInterpolatedAttribute(t,e,n,s,o,r){return Ur.setScalar(0),Nr.setScalar(0),Or.setScalar(0),Ur.fromBufferAttribute(t,e),Nr.fromBufferAttribute(t,n),Or.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Ur,o.x),r.addScaledVector(Nr,o.y),r.addScaledVector(Or,o.z),r}static isFrontFacing(t,e,n,s){return Ln.subVectors(n,e),jn.subVectors(t,e),Ln.cross(jn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),Ln.cross(jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return An.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return An.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return An.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return An.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return An.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;ns.subVectors(s,n),is.subVectors(o,n),Lr.subVectors(t,n);const c=ns.dot(Lr),l=is.dot(Lr);if(c<=0&&l<=0)return e.copy(n);Dr.subVectors(t,s);const h=ns.dot(Dr),u=is.dot(Dr);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return r=c/(c-h),e.copy(n).addScaledVector(ns,r);zr.subVectors(t,o);const d=ns.dot(zr),g=is.dot(zr);if(g>=0&&d<=g)return e.copy(o);const x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(is,a);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Jc.subVectors(o,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Jc,a);const p=1/(m+x+f);return r=x*p,a=f*p,e.copy(n).addScaledVector(ns,r).addScaledVector(is,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const wh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},To={h:0,s:0,l:0};function Fr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ge{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Te.workingColorSpace){return this.r=t,this.g=e,this.b=n,Te.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Te.workingColorSpace){if(t=Zu(t,1),e=nn(e,0,1),n=nn(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=Fr(r,o,t+1/3),this.g=Fr(r,o,t),this.b=Fr(r,o,t-1/3)}return Te.toWorkingColorSpace(this,s),this}setStyle(t,e=Ce){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){const n=wh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=si(t.r),this.g=si(t.g),this.b=si(t.b),this}copyLinearToSRGB(t){return this.r=Ms(t.r),this.g=Ms(t.g),this.b=Ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return Te.fromWorkingColorSpace(on.copy(this),t),Math.round(nn(on.r*255,0,255))*65536+Math.round(nn(on.g*255,0,255))*256+Math.round(nn(on.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Te.workingColorSpace){Te.fromWorkingColorSpace(on.copy(this),e);const n=on.r,s=on.g,o=on.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let c,l;const h=(a+r)/2;if(a===r)c=0,l=0;else{const u=r-a;switch(l=h<=.5?u/(r+a):u/(2-r-a),r){case n:c=(s-o)/u+(s<o?6:0);break;case s:c=(o-n)/u+2;break;case o:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Te.workingColorSpace){return Te.fromWorkingColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=Ce){Te.fromWorkingColorSpace(on.copy(this),t);const e=on.r,n=on.g,s=on.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(di),this.setHSL(di.h+t,di.s+e,di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(di),t.getHSL(To);const n=wr(di.h,To.h,e),s=wr(di.s,To.s,e),o=wr(di.l,To.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const on=new ge;ge.NAMES=wh;let ud=0;class Ds extends Ls{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=ii(),this.name="",this.blending=_s,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=aa,this.blendDst=ca,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zi,this.stencilZFail=Zi,this.stencilZPass=Zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(n.blending=this.blending),this.side!==Si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==aa&&(n.blendSrc=this.blendSrc),this.blendDst!==ca&&(n.blendDst=this.blendDst),this.blendEquation!==Ni&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Es&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class zs extends Ds{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Xe=new G,Ao=new mt;class Qe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xa,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ao.fromBufferAttribute(this,e),Ao.applyMatrix3(t),this.setXY(e,Ao.x,Ao.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Le(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Bn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Bn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Bn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Bn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),s=Le(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),s=Le(s,this.array),o=Le(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Xa&&(t.usage=this.usage),t}}class yh extends Qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Sh extends Qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class le extends Qe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let dd=0;const En=new Re,Br=new ke,ss=new G,xn=new Yi,Hs=new Yi,je=new G;class Pe extends Ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xh(t)?Sh:yh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new ve().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return En.makeRotationFromQuaternion(t),this.applyMatrix4(En),this}rotateX(t){return En.makeRotationX(t),this.applyMatrix4(En),this}rotateY(t){return En.makeRotationY(t),this.applyMatrix4(En),this}rotateZ(t){return En.makeRotationZ(t),this.applyMatrix4(En),this}translate(t,e,n){return En.makeTranslation(t,e,n),this.applyMatrix4(En),this}scale(t,e,n){return En.makeScale(t,e,n),this.applyMatrix4(En),this}lookAt(t){return Br.lookAt(t),Br.updateMatrix(),this.applyMatrix4(Br.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ss).negate(),this.translate(ss.x,ss.y,ss.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new le(n,3))}else{for(let n=0,s=e.count;n<s;n++){const o=t[n];e.setXYZ(n,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];xn.setFromBufferAttribute(o),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){const n=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Hs.setFromBufferAttribute(a),this.morphTargetsRelative?(je.addVectors(xn.min,Hs.min),xn.expandByPoint(je),je.addVectors(xn.max,Hs.max),xn.expandByPoint(je)):(xn.expandByPoint(Hs.min),xn.expandByPoint(Hs.max))}xn.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)je.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(je));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)je.fromBufferAttribute(a,l),c&&(ss.fromBufferAttribute(t,l),je.add(ss)),s=Math.max(s,n.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qe(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new G,c[C]=new G;const l=new G,h=new G,u=new G,f=new mt,d=new mt,g=new mt,x=new G,m=new G;function p(C,y,w){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,w),f.fromBufferAttribute(o,C),d.fromBufferAttribute(o,y),g.fromBufferAttribute(o,w),h.sub(l),u.sub(l),d.sub(f),g.sub(f);const b=1/(d.x*g.y-g.x*d.y);isFinite(b)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(b),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(b),a[C].add(x),a[y].add(x),a[w].add(x),c[C].add(m),c[y].add(m),c[w].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let C=0,y=v.length;C<y;++C){const w=v[C],b=w.start,D=w.count;for(let z=b,F=b+D;z<F;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const M=new G,_=new G,R=new G,T=new G;function P(C){R.fromBufferAttribute(s,C),T.copy(R);const y=a[C];M.copy(y),M.sub(R.multiplyScalar(R.dot(y))).normalize(),_.crossVectors(T,y);const b=_.dot(c[C])<0?-1:1;r.setXYZW(C,M.x,M.y,M.z,b)}for(let C=0,y=v.length;C<y;++C){const w=v[C],b=w.start,D=w.count;for(let z=b,F=b+D;z<F;z+=3)P(t.getX(z+0)),P(t.getX(z+1)),P(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new G,o=new G,r=new G,a=new G,c=new G,l=new G,h=new G,u=new G;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,x),r.fromBufferAttribute(e,m),h.subVectors(r,o),u.subVectors(s,o),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),o.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),h.subVectors(r,o),u.subVectors(s,o),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new Qe(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Pe,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const o=t.morphAttributes;for(const l in o){const h=[],u=o[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Kc=new Re,Pi=new Mh,Co=new mo,jc=new G,Ro=new G,Po=new G,Io=new G,kr=new G,Lo=new G,$c=new G,Do=new G;class S extends ke{constructor(t=new Pe,e=new zs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Lo.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const h=a[c],u=o[c];h!==0&&(kr.fromBufferAttribute(u,t),r?Lo.addScaledVector(kr,h):Lo.addScaledVector(kr.sub(e),h))}e.add(Lo)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Co.copy(n.boundingSphere),Co.applyMatrix4(o),Pi.copy(t.ray).recast(t.near),!(Co.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(Co,jc)===null||Pi.origin.distanceToSquared(jc)>(t.far-t.near)**2))&&(Kc.copy(o).invert(),Pi.copy(t.ray).applyMatrix4(Kc),!(n.boundingBox!==null&&Pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Pi)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,f=o.groups,d=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=r[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,R=M;_<R;_+=3){const T=a.getX(_),P=a.getX(_+1),C=a.getX(_+2);s=zo(this,p,t,n,l,h,u,T,P,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const v=a.getX(m),M=a.getX(m+1),_=a.getX(m+2);s=zo(this,r,t,n,l,h,u,v,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=r[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,R=M;_<R;_+=3){const T=_,P=_+1,C=_+2;s=zo(this,p,t,n,l,h,u,T,P,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const v=m,M=m+1,_=m+2;s=zo(this,r,t,n,l,h,u,v,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function fd(i,t,e,n,s,o,r,a){let c;if(t.side===$e?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,t.side===Si,a),c===null)return null;Do.copy(a),Do.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Do);return l<e.near||l>e.far?null:{distance:l,point:Do.clone(),object:i}}function zo(i,t,e,n,s,o,r,a,c,l){i.getVertexPosition(a,Ro),i.getVertexPosition(c,Po),i.getVertexPosition(l,Io);const h=fd(i,t,e,n,Ro,Po,Io,$c);if(h){const u=new G;An.getBarycoord($c,Ro,Po,Io,u),s&&(h.uv=An.getInterpolatedAttribute(s,a,c,l,u,new mt)),o&&(h.uv1=An.getInterpolatedAttribute(o,a,c,l,u,new mt)),r&&(h.normal=An.getInterpolatedAttribute(r,a,c,l,u,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new G,materialIndex:0};An.getNormal(Ro,Po,Io,f.normal),h.face=f,h.barycoord=u}return h}class B extends Pe{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,s,r,2),g("x","z","y",1,-1,t,n,-e,s,r,3),g("x","y","z",1,-1,t,e,n,s,o,4),g("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new le(l,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(u,2));function g(x,m,p,v,M,_,R,T,P,C,y){const w=_/P,b=R/C,D=_/2,z=R/2,F=T/2,U=P+1,k=C+1;let Z=0,N=0;const nt=new G;for(let rt=0;rt<k;rt++){const Et=rt*b-z;for(let Lt=0;Lt<U;Lt++){const Jt=Lt*w-D;nt[x]=Jt*v,nt[m]=Et*M,nt[p]=F,l.push(nt.x,nt.y,nt.z),nt[x]=0,nt[m]=0,nt[p]=T>0?1:-1,h.push(nt.x,nt.y,nt.z),u.push(Lt/P),u.push(1-rt/C),Z+=1}}for(let rt=0;rt<C;rt++)for(let Et=0;Et<P;Et++){const Lt=f+Et+U*rt,Jt=f+Et+U*(rt+1),tt=f+(Et+1)+U*(rt+1),st=f+(Et+1)+U*rt;c.push(Lt,Jt,st),c.push(Jt,tt,st),N+=6}a.addGroup(d,N,y),d+=N,f+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new B(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Rs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function hn(i){const t={};for(let e=0;e<i.length;e++){const n=Rs(i[e]);for(const s in n)t[s]=n[s]}return t}function pd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Eh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Te.workingColorSpace}const md={clone:Rs,merge:hn};var gd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ei extends Ds{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gd,this.fragmentShader=xd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rs(t.uniforms),this.uniformsGroups=pd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class bh extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=ni}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const fi=new G,Qc=new mt,tl=new mt;class _n extends bh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ya*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Mr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ya*2*Math.atan(Math.tan(Mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fi.x,fi.y).multiplyScalar(-t/fi.z),fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fi.x,fi.y).multiplyScalar(-t/fi.z)}getViewSize(t,e){return this.getViewBounds(t,Qc,tl),e.subVectors(tl,Qc)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Mr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const os=-90,rs=1;class _d extends ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new _n(os,rs,t,e);s.layers=this.layers,this.add(s);const o=new _n(os,rs,t,e);o.layers=this.layers,this.add(o);const r=new _n(os,rs,t,e);r.layers=this.layers,this.add(r);const a=new _n(os,rs,t,e);a.layers=this.layers,this.add(a);const c=new _n(os,rs,t,e);c.layers=this.layers,this.add(c);const l=new _n(os,rs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Th extends cn{constructor(t,e,n,s,o,r,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:bs,super(t,e,n,s,o,r,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class vd extends Gi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Th(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Hn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new B(5,5,5),o=new Ei({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:gi});o.uniforms.tEquirect.value=e;const r=new S(s,o),a=e.minFilter;return e.minFilter===Bi&&(e.minFilter=Hn),new _d(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}const Hr=new G,Md=new G,wd=new ve;class zi{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Hr.subVectors(n,e).cross(Md.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Hr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||wd.getNormalMatrix(t),s=this.coplanarPoint(Hr).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ii=new mo,Uo=new G;class pc{constructor(t=new zi,e=new zi,n=new zi,s=new zi,o=new zi,r=new zi){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ni){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],x=s[10],m=s[11],p=s[12],v=s[13],M=s[14],_=s[15];if(n[0].setComponents(c-o,f-l,m-d,_-p).normalize(),n[1].setComponents(c+o,f+l,m+d,_+p).normalize(),n[2].setComponents(c+r,f+h,m+g,_+v).normalize(),n[3].setComponents(c-r,f-h,m-g,_-v).normalize(),n[4].setComponents(c-a,f-u,m-x,_-M).normalize(),e===ni)n[5].setComponents(c+a,f+u,m+x,_+M).normalize();else if(e===nr)n[5].setComponents(a,u,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(t){return Ii.center.set(0,0,0),Ii.radius=.7071067811865476,Ii.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Uo.x=s.normal.x>0?t.max.x:t.min.x,Uo.y=s.normal.y>0?t.max.y:t.min.y,Uo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Uo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Ah(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function yd(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}class Xn extends Pe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){const v=p*f-r;for(let M=0;M<l;M++){const _=M*u-o;g.push(_,-v,0),x.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){const M=v+l*p,_=v+l*(p+1),R=v+1+l*(p+1),T=v+1+l*p;d.push(M,_,T),d.push(_,R,T)}this.setIndex(d),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(x,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xn(t.width,t.height,t.widthSegments,t.heightSegments)}}var Sd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ed=`#ifdef USE_ALPHAHASH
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
#endif`,bd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Td=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ad=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rd=`#ifdef USE_AOMAP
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
#endif`,Pd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Id=`#ifdef USE_BATCHING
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
#endif`,Ld=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ud=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nd=`#ifdef USE_IRIDESCENCE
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
#endif`,Od=`#ifdef USE_BUMPMAP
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
#endif`,Fd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Yd=`#define PI 3.141592653589793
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
} // validated`,qd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zd=`vec3 transformedNormal = objectNormal;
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
#endif`,Jd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$d=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qd="gl_FragColor = linearToOutputTexel( gl_FragColor );",tf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ef=`#ifdef USE_ENVMAP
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
#endif`,nf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sf=`#ifdef USE_ENVMAP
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
#endif`,of=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rf=`#ifdef USE_ENVMAP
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
#endif`,af=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uf=`#ifdef USE_GRADIENTMAP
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
}`,df=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ff=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mf=`uniform bool receiveShadow;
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
#endif`,gf=`#ifdef USE_ENVMAP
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
#endif`,xf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wf=`PhysicalMaterial material;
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
#endif`,yf=`struct PhysicalMaterial {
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
}`,Sf=`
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
#endif`,Ef=`#if defined( RE_IndirectDiffuse )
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
#endif`,bf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Af=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,If=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Df=`#if defined( USE_POINTS_UV )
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
#endif`,zf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Uf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Of=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ff=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bf=`#ifdef USE_MORPHTARGETS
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
#endif`,kf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yf=`#ifdef USE_NORMALMAP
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
#endif`,qf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$f=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ep=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,np=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ip=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,op=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ap=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cp=`float getShadowMask() {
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
}`,lp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hp=`#ifdef USE_SKINNING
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
#endif`,up=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dp=`#ifdef USE_SKINNING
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
#endif`,fp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xp=`#ifdef USE_TRANSMISSION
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
#endif`,_p=`#ifdef USE_TRANSMISSION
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
#endif`,vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Sp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ep=`uniform sampler2D t2D;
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
}`,bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rp=`#include <common>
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
}`,Pp=`#if DEPTH_PACKING == 3200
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
}`,Ip=`#define DISTANCE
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
}`,Lp=`#define DISTANCE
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
}`,Dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Up=`uniform float scale;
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
}`,Np=`uniform vec3 diffuse;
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
}`,Op=`#include <common>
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
}`,Fp=`uniform vec3 diffuse;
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
}`,Bp=`#define LAMBERT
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
}`,kp=`#define LAMBERT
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
}`,Hp=`#define MATCAP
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
}`,Gp=`#define MATCAP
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
}`,Vp=`#define NORMAL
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
}`,Wp=`#define NORMAL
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
}`,Xp=`#define PHONG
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
}`,Yp=`#define PHONG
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
}`,qp=`#define STANDARD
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
}`,Zp=`#define STANDARD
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
}`,Jp=`#define TOON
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
}`,Kp=`#define TOON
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
}`,jp=`uniform float size;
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
}`,$p=`uniform vec3 diffuse;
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
}`,Qp=`#include <common>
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
}`,t0=`uniform vec3 color;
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
}`,e0=`uniform float rotation;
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
}`,n0=`uniform vec3 diffuse;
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
}`,Me={alphahash_fragment:Sd,alphahash_pars_fragment:Ed,alphamap_fragment:bd,alphamap_pars_fragment:Td,alphatest_fragment:Ad,alphatest_pars_fragment:Cd,aomap_fragment:Rd,aomap_pars_fragment:Pd,batching_pars_vertex:Id,batching_vertex:Ld,begin_vertex:Dd,beginnormal_vertex:zd,bsdfs:Ud,iridescence_fragment:Nd,bumpmap_pars_fragment:Od,clipping_planes_fragment:Fd,clipping_planes_pars_fragment:Bd,clipping_planes_pars_vertex:kd,clipping_planes_vertex:Hd,color_fragment:Gd,color_pars_fragment:Vd,color_pars_vertex:Wd,color_vertex:Xd,common:Yd,cube_uv_reflection_fragment:qd,defaultnormal_vertex:Zd,displacementmap_pars_vertex:Jd,displacementmap_vertex:Kd,emissivemap_fragment:jd,emissivemap_pars_fragment:$d,colorspace_fragment:Qd,colorspace_pars_fragment:tf,envmap_fragment:ef,envmap_common_pars_fragment:nf,envmap_pars_fragment:sf,envmap_pars_vertex:of,envmap_physical_pars_fragment:gf,envmap_vertex:rf,fog_vertex:af,fog_pars_vertex:cf,fog_fragment:lf,fog_pars_fragment:hf,gradientmap_pars_fragment:uf,lightmap_pars_fragment:df,lights_lambert_fragment:ff,lights_lambert_pars_fragment:pf,lights_pars_begin:mf,lights_toon_fragment:xf,lights_toon_pars_fragment:_f,lights_phong_fragment:vf,lights_phong_pars_fragment:Mf,lights_physical_fragment:wf,lights_physical_pars_fragment:yf,lights_fragment_begin:Sf,lights_fragment_maps:Ef,lights_fragment_end:bf,logdepthbuf_fragment:Tf,logdepthbuf_pars_fragment:Af,logdepthbuf_pars_vertex:Cf,logdepthbuf_vertex:Rf,map_fragment:Pf,map_pars_fragment:If,map_particle_fragment:Lf,map_particle_pars_fragment:Df,metalnessmap_fragment:zf,metalnessmap_pars_fragment:Uf,morphinstance_vertex:Nf,morphcolor_vertex:Of,morphnormal_vertex:Ff,morphtarget_pars_vertex:Bf,morphtarget_vertex:kf,normal_fragment_begin:Hf,normal_fragment_maps:Gf,normal_pars_fragment:Vf,normal_pars_vertex:Wf,normal_vertex:Xf,normalmap_pars_fragment:Yf,clearcoat_normal_fragment_begin:qf,clearcoat_normal_fragment_maps:Zf,clearcoat_pars_fragment:Jf,iridescence_pars_fragment:Kf,opaque_fragment:jf,packing:$f,premultiplied_alpha_fragment:Qf,project_vertex:tp,dithering_fragment:ep,dithering_pars_fragment:np,roughnessmap_fragment:ip,roughnessmap_pars_fragment:sp,shadowmap_pars_fragment:op,shadowmap_pars_vertex:rp,shadowmap_vertex:ap,shadowmask_pars_fragment:cp,skinbase_vertex:lp,skinning_pars_vertex:hp,skinning_vertex:up,skinnormal_vertex:dp,specularmap_fragment:fp,specularmap_pars_fragment:pp,tonemapping_fragment:mp,tonemapping_pars_fragment:gp,transmission_fragment:xp,transmission_pars_fragment:_p,uv_pars_fragment:vp,uv_pars_vertex:Mp,uv_vertex:wp,worldpos_vertex:yp,background_vert:Sp,background_frag:Ep,backgroundCube_vert:bp,backgroundCube_frag:Tp,cube_vert:Ap,cube_frag:Cp,depth_vert:Rp,depth_frag:Pp,distanceRGBA_vert:Ip,distanceRGBA_frag:Lp,equirect_vert:Dp,equirect_frag:zp,linedashed_vert:Up,linedashed_frag:Np,meshbasic_vert:Op,meshbasic_frag:Fp,meshlambert_vert:Bp,meshlambert_frag:kp,meshmatcap_vert:Hp,meshmatcap_frag:Gp,meshnormal_vert:Vp,meshnormal_frag:Wp,meshphong_vert:Xp,meshphong_frag:Yp,meshphysical_vert:qp,meshphysical_frag:Zp,meshtoon_vert:Jp,meshtoon_frag:Kp,points_vert:jp,points_frag:$p,shadow_vert:Qp,shadow_frag:t0,sprite_vert:e0,sprite_frag:n0},kt={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},On={basic:{uniforms:hn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:hn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new ge(0)}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:hn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:hn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:hn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new ge(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:hn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:hn([kt.points,kt.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:hn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:hn([kt.common,kt.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:hn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:hn([kt.sprite,kt.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distanceRGBA:{uniforms:hn([kt.common,kt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distanceRGBA_vert,fragmentShader:Me.distanceRGBA_frag},shadow:{uniforms:hn([kt.lights,kt.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};On.physical={uniforms:hn([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};const No={r:0,b:0,g:0},Li=new Wn,i0=new Re;function s0(i,t,e,n,s,o,r){const a=new ge(0);let c=o===!0?0:1,l,h,u=null,f=0,d=null;function g(v){let M=v.isScene===!0?v.background:null;return M&&M.isTexture&&(M=(v.backgroundBlurriness>0?e:t).get(M)),M}function x(v){let M=!1;const _=g(v);_===null?p(a,c):_&&_.isColor&&(p(_,1),M=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,M){const _=g(M);_&&(_.isCubeTexture||_.mapping===cr)?(h===void 0&&(h=new S(new B(1,1,1),new Ei({name:"BackgroundCubeMaterial",uniforms:Rs(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,T,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Li.copy(M.backgroundRotation),Li.x*=-1,Li.y*=-1,Li.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(i0.makeRotationFromEuler(Li)),h.material.toneMapped=Te.getTransfer(_.colorSpace)!==Ie,(u!==_||f!==_.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new S(new Xn(2,2),new Ei({name:"BackgroundMaterial",uniforms:Rs(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Te.getTransfer(_.colorSpace)!==Ie,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,M){v.getRGB(No,Eh(i)),n.buffers.color.setClear(No.r,No.g,No.b,M,r)}return{getClearColor:function(){return a},setClearColor:function(v,M=1){a.set(v),c=M,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:x,addToRenderList:m}}function o0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let o=s,r=!1;function a(w,b,D,z,F){let U=!1;const k=u(z,D,b);o!==k&&(o=k,l(o.object)),U=d(w,z,D,F),U&&g(w,z,D,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(U||r)&&(r=!1,_(w,b,D,z),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function u(w,b,D){const z=D.wireframe===!0;let F=n[w.id];F===void 0&&(F={},n[w.id]=F);let U=F[b.id];U===void 0&&(U={},F[b.id]=U);let k=U[z];return k===void 0&&(k=f(c()),U[z]=k),k}function f(w){const b=[],D=[],z=[];for(let F=0;F<e;F++)b[F]=0,D[F]=0,z[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:D,attributeDivisors:z,object:w,attributes:{},index:null}}function d(w,b,D,z){const F=o.attributes,U=b.attributes;let k=0;const Z=D.getAttributes();for(const N in Z)if(Z[N].location>=0){const rt=F[N];let Et=U[N];if(Et===void 0&&(N==="instanceMatrix"&&w.instanceMatrix&&(Et=w.instanceMatrix),N==="instanceColor"&&w.instanceColor&&(Et=w.instanceColor)),rt===void 0||rt.attribute!==Et||Et&&rt.data!==Et.data)return!0;k++}return o.attributesNum!==k||o.index!==z}function g(w,b,D,z){const F={},U=b.attributes;let k=0;const Z=D.getAttributes();for(const N in Z)if(Z[N].location>=0){let rt=U[N];rt===void 0&&(N==="instanceMatrix"&&w.instanceMatrix&&(rt=w.instanceMatrix),N==="instanceColor"&&w.instanceColor&&(rt=w.instanceColor));const Et={};Et.attribute=rt,rt&&rt.data&&(Et.data=rt.data),F[N]=Et,k++}o.attributes=F,o.attributesNum=k,o.index=z}function x(){const w=o.newAttributes;for(let b=0,D=w.length;b<D;b++)w[b]=0}function m(w){p(w,0)}function p(w,b){const D=o.newAttributes,z=o.enabledAttributes,F=o.attributeDivisors;D[w]=1,z[w]===0&&(i.enableVertexAttribArray(w),z[w]=1),F[w]!==b&&(i.vertexAttribDivisor(w,b),F[w]=b)}function v(){const w=o.newAttributes,b=o.enabledAttributes;for(let D=0,z=b.length;D<z;D++)b[D]!==w[D]&&(i.disableVertexAttribArray(D),b[D]=0)}function M(w,b,D,z,F,U,k){k===!0?i.vertexAttribIPointer(w,b,D,F,U):i.vertexAttribPointer(w,b,D,z,F,U)}function _(w,b,D,z){x();const F=z.attributes,U=D.getAttributes(),k=b.defaultAttributeValues;for(const Z in U){const N=U[Z];if(N.location>=0){let nt=F[Z];if(nt===void 0&&(Z==="instanceMatrix"&&w.instanceMatrix&&(nt=w.instanceMatrix),Z==="instanceColor"&&w.instanceColor&&(nt=w.instanceColor)),nt!==void 0){const rt=nt.normalized,Et=nt.itemSize,Lt=t.get(nt);if(Lt===void 0)continue;const Jt=Lt.buffer,tt=Lt.type,st=Lt.bytesPerElement,ft=tt===i.INT||tt===i.UNSIGNED_INT||nt.gpuType===rc;if(nt.isInterleavedBufferAttribute){const pt=nt.data,at=pt.stride,gt=nt.offset;if(pt.isInstancedInterleavedBuffer){for(let xt=0;xt<N.locationSize;xt++)p(N.location+xt,pt.meshPerAttribute);w.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let xt=0;xt<N.locationSize;xt++)m(N.location+xt);i.bindBuffer(i.ARRAY_BUFFER,Jt);for(let xt=0;xt<N.locationSize;xt++)M(N.location+xt,Et/N.locationSize,tt,rt,at*st,(gt+Et/N.locationSize*xt)*st,ft)}else{if(nt.isInstancedBufferAttribute){for(let pt=0;pt<N.locationSize;pt++)p(N.location+pt,nt.meshPerAttribute);w.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let pt=0;pt<N.locationSize;pt++)m(N.location+pt);i.bindBuffer(i.ARRAY_BUFFER,Jt);for(let pt=0;pt<N.locationSize;pt++)M(N.location+pt,Et/N.locationSize,tt,rt,Et*st,Et/N.locationSize*pt*st,ft)}}else if(k!==void 0){const rt=k[Z];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(N.location,rt);break;case 3:i.vertexAttrib3fv(N.location,rt);break;case 4:i.vertexAttrib4fv(N.location,rt);break;default:i.vertexAttrib1fv(N.location,rt)}}}}v()}function R(){C();for(const w in n){const b=n[w];for(const D in b){const z=b[D];for(const F in z)h(z[F].object),delete z[F];delete b[D]}delete n[w]}}function T(w){if(n[w.id]===void 0)return;const b=n[w.id];for(const D in b){const z=b[D];for(const F in z)h(z[F].object),delete z[F];delete b[D]}delete n[w.id]}function P(w){for(const b in n){const D=n[b];if(D[w.id]===void 0)continue;const z=D[w.id];for(const F in z)h(z[F].object),delete z[F];delete D[w.id]}}function C(){y(),r=!0,o!==s&&(o=s,l(o.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:y,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function r0(i,t,e){let n;function s(l){n=l}function o(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function r(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)r(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function a0(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(P){return!(P!==Un&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const C=P===fo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==oi&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Gn&&!C)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:R,maxSamples:T}}function c0(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new zi,a=new ve,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||o&&!m)o?h(null):l();else{const v=o?0:n,M=v*4;let _=p.clippingState||null;c.value=_,_=h(g,f,M,d);for(let R=0;R!==M;++R)_[R]=e[R];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=c.value,g!==!0||m===null){const p=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,_=d;M!==x;++M,_+=4)r.copy(u[M]).applyMatrix4(v,a),r.normal.toArray(m,_),m[_+3]=r.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function l0(i){let t=new WeakMap;function e(r,a){return a===ga?r.mapping=bs:a===xa&&(r.mapping=Ts),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===ga||a===xa)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new vd(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}class Ch extends bh{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ms=4,el=[.125,.215,.35,.446,.526,.582],Oi=20,Gr=new Ch,nl=new ge;let Vr=null,Wr=0,Xr=0,Yr=!1;const Ui=(1+Math.sqrt(5))/2,as=1/Ui,il=[new G(-Ui,as,0),new G(Ui,as,0),new G(-as,0,Ui),new G(as,0,Ui),new G(0,Ui,-as),new G(0,Ui,as),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)];class sl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Vr=this._renderer.getRenderTarget(),Wr=this._renderer.getActiveCubeFace(),Xr=this._renderer.getActiveMipmapLevel(),Yr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=al(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Vr,Wr,Xr),this._renderer.xr.enabled=Yr,t.scissorTest=!1,Oo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===bs||t.mapping===Ts?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Vr=this._renderer.getRenderTarget(),Wr=this._renderer.getActiveCubeFace(),Xr=this._renderer.getActiveMipmapLevel(),Yr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Hn,minFilter:Hn,generateMipmaps:!1,type:fo,format:Un,colorSpace:Is,depthBuffer:!1},s=ol(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ol(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=h0(o)),this._blurMaterial=u0(o,t,e)}return s}_compileMaterial(t){const e=new S(this._lodPlanes[0],t);this._renderer.compile(e,Gr)}_sceneToCubeUV(t,e,n,s){const a=new _n(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(nl),h.toneMapping=xi,h.autoClear=!1;const d=new zs({name:"PMREM.Background",side:$e,depthWrite:!1,depthTest:!1}),g=new S(new B,d);let x=!1;const m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,x=!0):(d.color.copy(nl),x=!0);for(let p=0;p<6;p++){const v=p%3;v===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):v===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const M=this._cubeSize;Oo(s,v*M,p>2?M:0,M,M),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===bs||t.mapping===Ts;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=al()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rl());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new S(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;Oo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,Gr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=il[(s-o-1)%il.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new S(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*d):2*Math.PI/(2*Oi-1),x=o/g,m=isFinite(o)?1+Math.floor(h*x):Oi;m>Oi&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Oi}`);const p=[];let v=0;for(let P=0;P<Oi;++P){const C=P/x,y=Math.exp(-C*C/2);p.push(y),P===0?v+=y:P<m&&(v+=2*y)}for(let P=0;P<p.length;P++)p[P]=p[P]/v;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=r==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;const _=this._sizeLods[s],R=3*_*(s>M-ms?s-M+ms:0),T=4*(this._cubeSize-_);Oo(e,R,T,3*_,2*_),c.setRenderTarget(e),c.render(u,Gr)}}function h0(i){const t=[],e=[],n=[];let s=i;const o=i-ms+1+el.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>i-ms?c=el[r-i+ms-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*d),M=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let T=0;T<d;T++){const P=T%3*2/3-1,C=T>2?0:-1,y=[P,C,0,P+2/3,C,0,P+2/3,C+1,0,P,C,0,P+2/3,C+1,0,P,C+1,0];v.set(y,x*g*T),M.set(f,m*g*T);const w=[T,T,T,T,T,T];_.set(w,p*g*T)}const R=new Pe;R.setAttribute("position",new Qe(v,x)),R.setAttribute("uv",new Qe(M,m)),R.setAttribute("faceIndex",new Qe(_,p)),t.push(R),s>ms&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ol(i,t,e){const n=new Gi(i,t,e);return n.texture.mapping=cr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Oo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function u0(i,t,e){const n=new Float32Array(Oi),s=new G(0,1,0);return new Ei({name:"SphericalGaussianBlur",defines:{n:Oi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:mc(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function rl(){return new Ei({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mc(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function al(){return new Ei({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function mc(){return`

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
	`}function d0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===ga||c===xa,h=c===bs||c===Ts;if(l||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new sl(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new sl(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function f0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Js("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function p0(i,t,e,n){const s={},o=new WeakMap;function r(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const x=f.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}f.removeEventListener("dispose",r),delete s[f.id];const d=o.get(f);d&&(t.remove(d),o.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",r),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const g in f)t.update(f[g],i.ARRAY_BUFFER);const d=u.morphAttributes;for(const g in d){const x=d[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],i.ARRAY_BUFFER)}}function l(u){const f=[],d=u.index,g=u.attributes.position;let x=0;if(d!==null){const v=d.array;x=d.version;for(let M=0,_=v.length;M<_;M+=3){const R=v[M+0],T=v[M+1],P=v[M+2];f.push(R,T,T,P,P,R)}}else if(g!==void 0){const v=g.array;x=g.version;for(let M=0,_=v.length/3-1;M<_;M+=3){const R=M+0,T=M+1,P=M+2;f.push(R,T,T,P,P,R)}}else return;const m=new(xh(f)?Sh:yh)(f,1);m.version=x;const p=o.get(u);p&&t.remove(p),o.set(u,m)}function h(u){const f=o.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return o.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function m0(i,t,e){let n;function s(f){n=f}let o,r;function a(f){o=f.type,r=f.bytesPerElement}function c(f,d){i.drawElements(n,d,o,f*r),e.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,o,f*r,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,o,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/r,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,o,f,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v]*x[v];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function g0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function x0(i,t,e){const n=new WeakMap,s=new ze;function o(r,a,c){const l=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let w=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",w)};var d=w;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),m===!0&&(_=3);let R=a.attributes.position.count*_,T=1;R>t.maxTextureSize&&(T=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const P=new Float32Array(R*T*4*u),C=new vh(P,R,T,u);C.type=Gn,C.needsUpdate=!0;const y=_*4;for(let b=0;b<u;b++){const D=p[b],z=v[b],F=M[b],U=R*T*4*b;for(let k=0;k<D.count;k++){const Z=k*y;g===!0&&(s.fromBufferAttribute(D,k),P[U+Z+0]=s.x,P[U+Z+1]=s.y,P[U+Z+2]=s.z,P[U+Z+3]=0),x===!0&&(s.fromBufferAttribute(z,k),P[U+Z+4]=s.x,P[U+Z+5]=s.y,P[U+Z+6]=s.z,P[U+Z+7]=0),m===!0&&(s.fromBufferAttribute(F,k),P[U+Z+8]=s.x,P[U+Z+9]=s.y,P[U+Z+10]=s.z,P[U+Z+11]=F.itemSize===4?s.w:1)}}f={count:u,texture:C,size:new mt(R,T)},n.set(a,f),a.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const x=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:o}}function _0(i,t,e,n){let s=new WeakMap;function o(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}class Rh extends cn{constructor(t,e,n,s,o,r,a,c,l,h=vs){if(h!==vs&&h!==Cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===vs&&(n=Hi),n===void 0&&h===Cs&&(n=As),super(null,s,o,r,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Mn,this.minFilter=c!==void 0?c:Mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Ph=new cn,cl=new Rh(1,1),Ih=new vh,Lh=new id,Dh=new Th,ll=[],hl=[],ul=new Float32Array(16),dl=new Float32Array(9),fl=new Float32Array(4);function Us(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=ll[s];if(o===void 0&&(o=new Float32Array(s),ll[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function hr(i,t){let e=hl[t];e===void 0&&(e=new Int32Array(t),hl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function v0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function M0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2fv(this.addr,t),Ze(e,t)}}function w0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;i.uniform3fv(this.addr,t),Ze(e,t)}}function y0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4fv(this.addr,t),Ze(e,t)}}function S0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(qe(e,n))return;fl.set(n),i.uniformMatrix2fv(this.addr,!1,fl),Ze(e,n)}}function E0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(qe(e,n))return;dl.set(n),i.uniformMatrix3fv(this.addr,!1,dl),Ze(e,n)}}function b0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(qe(e,n))return;ul.set(n),i.uniformMatrix4fv(this.addr,!1,ul),Ze(e,n)}}function T0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function A0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2iv(this.addr,t),Ze(e,t)}}function C0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3iv(this.addr,t),Ze(e,t)}}function R0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4iv(this.addr,t),Ze(e,t)}}function P0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function I0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2uiv(this.addr,t),Ze(e,t)}}function L0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3uiv(this.addr,t),Ze(e,t)}}function D0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4uiv(this.addr,t),Ze(e,t)}}function z0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(cl.compareFunction=gh,o=cl):o=Ph,e.setTexture2D(t||o,s)}function U0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Lh,s)}function N0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Dh,s)}function O0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ih,s)}function F0(i){switch(i){case 5126:return v0;case 35664:return M0;case 35665:return w0;case 35666:return y0;case 35674:return S0;case 35675:return E0;case 35676:return b0;case 5124:case 35670:return T0;case 35667:case 35671:return A0;case 35668:case 35672:return C0;case 35669:case 35673:return R0;case 5125:return P0;case 36294:return I0;case 36295:return L0;case 36296:return D0;case 35678:case 36198:case 36298:case 36306:case 35682:return z0;case 35679:case 36299:case 36307:return U0;case 35680:case 36300:case 36308:case 36293:return N0;case 36289:case 36303:case 36311:case 36292:return O0}}function B0(i,t){i.uniform1fv(this.addr,t)}function k0(i,t){const e=Us(t,this.size,2);i.uniform2fv(this.addr,e)}function H0(i,t){const e=Us(t,this.size,3);i.uniform3fv(this.addr,e)}function G0(i,t){const e=Us(t,this.size,4);i.uniform4fv(this.addr,e)}function V0(i,t){const e=Us(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function W0(i,t){const e=Us(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function X0(i,t){const e=Us(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Y0(i,t){i.uniform1iv(this.addr,t)}function q0(i,t){i.uniform2iv(this.addr,t)}function Z0(i,t){i.uniform3iv(this.addr,t)}function J0(i,t){i.uniform4iv(this.addr,t)}function K0(i,t){i.uniform1uiv(this.addr,t)}function j0(i,t){i.uniform2uiv(this.addr,t)}function $0(i,t){i.uniform3uiv(this.addr,t)}function Q0(i,t){i.uniform4uiv(this.addr,t)}function tm(i,t,e){const n=this.cache,s=t.length,o=hr(e,s);qe(n,o)||(i.uniform1iv(this.addr,o),Ze(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||Ph,o[r])}function em(i,t,e){const n=this.cache,s=t.length,o=hr(e,s);qe(n,o)||(i.uniform1iv(this.addr,o),Ze(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||Lh,o[r])}function nm(i,t,e){const n=this.cache,s=t.length,o=hr(e,s);qe(n,o)||(i.uniform1iv(this.addr,o),Ze(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||Dh,o[r])}function im(i,t,e){const n=this.cache,s=t.length,o=hr(e,s);qe(n,o)||(i.uniform1iv(this.addr,o),Ze(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Ih,o[r])}function sm(i){switch(i){case 5126:return B0;case 35664:return k0;case 35665:return H0;case 35666:return G0;case 35674:return V0;case 35675:return W0;case 35676:return X0;case 5124:case 35670:return Y0;case 35667:case 35671:return q0;case 35668:case 35672:return Z0;case 35669:case 35673:return J0;case 5125:return K0;case 36294:return j0;case 36295:return $0;case 36296:return Q0;case 35678:case 36198:case 36298:case 36306:case 35682:return tm;case 35679:case 36299:case 36307:return em;case 35680:case 36300:case 36308:case 36293:return nm;case 36289:case 36303:case 36311:case 36292:return im}}class om{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=F0(e.type)}}class rm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sm(e.type)}}class am{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const qr=/(\w+)(\])?(\[|\.)?/g;function pl(i,t){i.seq.push(t),i.map[t.id]=t}function cm(i,t,e){const n=i.name,s=n.length;for(qr.lastIndex=0;;){const o=qr.exec(n),r=qr.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){pl(e,l===void 0?new om(a,i,t):new rm(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new am(a),pl(e,u)),e=u}}}class er{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);cm(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function ml(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const lm=37297;let hm=0;function um(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const gl=new ve;function dm(i){Te._getMatrix(gl,Te.workingColorSpace,i);const t=`mat3( ${gl.elements.map(e=>e.toFixed(4))} )`;switch(Te.getTransfer(i)){case lr:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function xl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+um(i.getShaderSource(t),r)}else return s}function fm(i,t){const e=dm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function pm(i,t){let e;switch(t){case Pu:e="Linear";break;case Iu:e="Reinhard";break;case Lu:e="Cineon";break;case Du:e="ACESFilmic";break;case Uu:e="AgX";break;case Nu:e="Neutral";break;case zu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Fo=new G;function mm(){Te.getLuminanceCoefficients(Fo);const i=Fo.x.toFixed(4),t=Fo.y.toFixed(4),e=Fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ks).join(`
`)}function xm(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function _m(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function Ks(i){return i!==""}function _l(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function vl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const vm=/^[ \t]*#include +<([\w\d./]+)>/gm;function qa(i){return i.replace(vm,wm)}const Mm=new Map;function wm(i,t){let e=Me[t];if(e===void 0){const n=Mm.get(t);if(n!==void 0)e=Me[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return qa(e)}const ym=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ml(i){return i.replace(ym,Sm)}function Sm(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function wl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Em(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===nh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ih?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Qn&&(t="SHADOWMAP_TYPE_VSM"),t}function bm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case bs:case Ts:t="ENVMAP_TYPE_CUBE";break;case cr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Tm(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ts:t="ENVMAP_MODE_REFRACTION";break}return t}function Am(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case sh:t="ENVMAP_BLENDING_MULTIPLY";break;case Cu:t="ENVMAP_BLENDING_MIX";break;case Ru:t="ENVMAP_BLENDING_ADD";break}return t}function Cm(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Rm(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=Em(e),l=bm(e),h=Tm(e),u=Am(e),f=Cm(e),d=gm(e),g=xm(o),x=s.createProgram();let m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ks).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ks).join(`
`),p.length>0&&(p+=`
`)):(m=[wl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ks).join(`
`),p=[wl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xi?"#define TONE_MAPPING":"",e.toneMapping!==xi?Me.tonemapping_pars_fragment:"",e.toneMapping!==xi?pm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Me.colorspace_pars_fragment,fm("linearToOutputTexel",e.outputColorSpace),mm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ks).join(`
`)),r=qa(r),r=_l(r,e),r=vl(r,e),a=qa(a),a=_l(a,e),a=vl(a,e),r=Ml(r),a=Ml(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===zc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=v+m+r,_=v+p+a,R=ml(s,s.VERTEX_SHADER,M),T=ml(s,s.FRAGMENT_SHADER,_);s.attachShader(x,R),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function P(b){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(x).trim(),z=s.getShaderInfoLog(R).trim(),F=s.getShaderInfoLog(T).trim();let U=!0,k=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,R,T);else{const Z=xl(s,R,"vertex"),N=xl(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+D+`
`+Z+`
`+N)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(z===""||F==="")&&(k=!1);k&&(b.diagnostics={runnable:U,programLog:D,vertexShader:{log:z,prefix:m},fragmentShader:{log:F,prefix:p}})}s.deleteShader(R),s.deleteShader(T),C=new er(s,x),y=_m(s,x)}let C;this.getUniforms=function(){return C===void 0&&P(this),C};let y;this.getAttributes=function(){return y===void 0&&P(this),y};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,lm)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hm++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=T,this}let Pm=0;class Im{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Lm(t),e.set(t,n)),n}}class Lm{constructor(t){this.id=Pm++,this.code=t,this.usedTimes=0}}function Dm(i,t,e,n,s,o,r){const a=new fc,c=new Im,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,w,b,D,z){const F=D.fog,U=z.geometry,k=y.isMeshStandardMaterial?D.environment:null,Z=(y.isMeshStandardMaterial?e:t).get(y.envMap||k),N=Z&&Z.mapping===cr?Z.image.height:null,nt=g[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));const rt=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,Et=rt!==void 0?rt.length:0;let Lt=0;U.morphAttributes.position!==void 0&&(Lt=1),U.morphAttributes.normal!==void 0&&(Lt=2),U.morphAttributes.color!==void 0&&(Lt=3);let Jt,tt,st,ft;if(nt){const lt=On[nt];Jt=lt.vertexShader,tt=lt.fragmentShader}else Jt=y.vertexShader,tt=y.fragmentShader,c.update(y),st=c.getVertexShaderID(y),ft=c.getFragmentShaderID(y);const pt=i.getRenderTarget(),at=i.state.buffers.depth.getReversed(),gt=z.isInstancedMesh===!0,xt=z.isBatchedMesh===!0,Rt=!!y.map,H=!!y.matcap,K=!!Z,I=!!y.aoMap,wt=!!y.lightMap,ut=!!y.bumpMap,Pt=!!y.normalMap,vt=!!y.displacementMap,Vt=!!y.emissiveMap,At=!!y.metalnessMap,L=!!y.roughnessMap,E=y.anisotropy>0,W=y.clearcoat>0,Q=y.dispersion>0,ht=y.iridescence>0,ot=y.sheen>0,Dt=y.transmission>0,yt=E&&!!y.anisotropyMap,It=W&&!!y.clearcoatMap,he=W&&!!y.clearcoatNormalMap,Ct=W&&!!y.clearcoatRoughnessMap,Ft=ht&&!!y.iridescenceMap,re=ht&&!!y.iridescenceThicknessMap,ae=ot&&!!y.sheenColorMap,Ht=ot&&!!y.sheenRoughnessMap,me=!!y.specularMap,ce=!!y.specularColorMap,Ee=!!y.specularIntensityMap,q=Dt&&!!y.transmissionMap,Ot=Dt&&!!y.thicknessMap,dt=!!y.gradientMap,Mt=!!y.alphaMap,Bt=y.alphaTest>0,O=!!y.alphaHash,et=!!y.extensions;let it=xi;y.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(it=i.toneMapping);const ct={shaderID:nt,shaderType:y.type,shaderName:y.name,vertexShader:Jt,fragmentShader:tt,defines:y.defines,customVertexShaderID:st,customFragmentShaderID:ft,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:xt,batchingColor:xt&&z._colorsTexture!==null,instancing:gt,instancingColor:gt&&z.instanceColor!==null,instancingMorph:gt&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:pt===null?i.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:Is,alphaToCoverage:!!y.alphaToCoverage,map:Rt,matcap:H,envMap:K,envMapMode:K&&Z.mapping,envMapCubeUVHeight:N,aoMap:I,lightMap:wt,bumpMap:ut,normalMap:Pt,displacementMap:f&&vt,emissiveMap:Vt,normalMapObjectSpace:Pt&&y.normalMapType===ku,normalMapTangentSpace:Pt&&y.normalMapType===mh,metalnessMap:At,roughnessMap:L,anisotropy:E,anisotropyMap:yt,clearcoat:W,clearcoatMap:It,clearcoatNormalMap:he,clearcoatRoughnessMap:Ct,dispersion:Q,iridescence:ht,iridescenceMap:Ft,iridescenceThicknessMap:re,sheen:ot,sheenColorMap:ae,sheenRoughnessMap:Ht,specularMap:me,specularColorMap:ce,specularIntensityMap:Ee,transmission:Dt,transmissionMap:q,thicknessMap:Ot,gradientMap:dt,opaque:y.transparent===!1&&y.blending===_s&&y.alphaToCoverage===!1,alphaMap:Mt,alphaTest:Bt,alphaHash:O,combine:y.combine,mapUv:Rt&&x(y.map.channel),aoMapUv:I&&x(y.aoMap.channel),lightMapUv:wt&&x(y.lightMap.channel),bumpMapUv:ut&&x(y.bumpMap.channel),normalMapUv:Pt&&x(y.normalMap.channel),displacementMapUv:vt&&x(y.displacementMap.channel),emissiveMapUv:Vt&&x(y.emissiveMap.channel),metalnessMapUv:At&&x(y.metalnessMap.channel),roughnessMapUv:L&&x(y.roughnessMap.channel),anisotropyMapUv:yt&&x(y.anisotropyMap.channel),clearcoatMapUv:It&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:he&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ct&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ft&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:re&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&x(y.sheenRoughnessMap.channel),specularMapUv:me&&x(y.specularMap.channel),specularColorMapUv:ce&&x(y.specularColorMap.channel),specularIntensityMapUv:Ee&&x(y.specularIntensityMap.channel),transmissionMapUv:q&&x(y.transmissionMap.channel),thicknessMapUv:Ot&&x(y.thicknessMap.channel),alphaMapUv:Mt&&x(y.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Pt||E),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!U.attributes.uv&&(Rt||Mt),fog:!!F,useFog:y.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:at,skinning:z.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:Lt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&b.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:Rt&&y.map.isVideoTexture===!0&&Te.getTransfer(y.map.colorSpace)===Ie,decodeVideoTextureEmissive:Vt&&y.emissiveMap.isVideoTexture===!0&&Te.getTransfer(y.emissiveMap.colorSpace)===Ie,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ae,flipSided:y.side===$e,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:et&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&y.extensions.multiDraw===!0||xt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ct.vertexUv1s=l.has(1),ct.vertexUv2s=l.has(2),ct.vertexUv3s=l.has(3),l.clear(),ct}function p(y){const w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(const b in y.defines)w.push(b),w.push(y.defines[b]);return y.isRawShaderMaterial===!1&&(v(w,y),M(w,y),w.push(i.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function v(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapCubeUVHeight),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.morphAttributeCount),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function M(y,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),y.push(a.mask)}function _(y){const w=g[y.type];let b;if(w){const D=On[w];b=md.clone(D.uniforms)}else b=y.uniforms;return b}function R(y,w){let b;for(let D=0,z=h.length;D<z;D++){const F=h[D];if(F.cacheKey===w){b=F,++b.usedTimes;break}}return b===void 0&&(b=new Rm(i,w,y,o),h.push(b)),b}function T(y){if(--y.usedTimes===0){const w=h.indexOf(y);h[w]=h[h.length-1],h.pop(),y.destroy()}}function P(y){c.remove(y)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:R,releaseProgram:T,releaseShaderCache:P,programs:h,dispose:C}}function zm(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function Um(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function yl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Sl(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(u,f,d,g,x,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,f,d,g,x,m){const p=r(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,g,x,m){const p=r(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||Um),n.length>1&&n.sort(f||yl),s.length>1&&s.sort(f||yl)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:h,sort:l}}function Nm(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new Sl,i.set(n,[r])):s>=o.length?(r=new Sl,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function Om(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new ge};break;case"SpotLight":e={position:new G,direction:new G,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new ge,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":e={color:new ge,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function Fm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Bm=0;function km(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Hm(i){const t=new Om,e=Fm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new G);const s=new G,o=new Re,r=new Re;function a(l){let h=0,u=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,v=0,M=0,_=0,R=0,T=0,P=0;l.sort(km);for(let y=0,w=l.length;y<w;y++){const b=l[y],D=b.color,z=b.intensity,F=b.distance,U=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)h+=D.r*z,u+=D.g*z,f+=D.b*z;else if(b.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(b.sh.coefficients[k],z);P++}else if(b.isDirectionalLight){const k=t.get(b);if(k.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const Z=b.shadow,N=e.get(b);N.shadowIntensity=Z.intensity,N.shadowBias=Z.bias,N.shadowNormalBias=Z.normalBias,N.shadowRadius=Z.radius,N.shadowMapSize=Z.mapSize,n.directionalShadow[d]=N,n.directionalShadowMap[d]=U,n.directionalShadowMatrix[d]=b.shadow.matrix,v++}n.directional[d]=k,d++}else if(b.isSpotLight){const k=t.get(b);k.position.setFromMatrixPosition(b.matrixWorld),k.color.copy(D).multiplyScalar(z),k.distance=F,k.coneCos=Math.cos(b.angle),k.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),k.decay=b.decay,n.spot[x]=k;const Z=b.shadow;if(b.map&&(n.spotLightMap[R]=b.map,R++,Z.updateMatrices(b),b.castShadow&&T++),n.spotLightMatrix[x]=Z.matrix,b.castShadow){const N=e.get(b);N.shadowIntensity=Z.intensity,N.shadowBias=Z.bias,N.shadowNormalBias=Z.normalBias,N.shadowRadius=Z.radius,N.shadowMapSize=Z.mapSize,n.spotShadow[x]=N,n.spotShadowMap[x]=U,_++}x++}else if(b.isRectAreaLight){const k=t.get(b);k.color.copy(D).multiplyScalar(z),k.halfWidth.set(b.width*.5,0,0),k.halfHeight.set(0,b.height*.5,0),n.rectArea[m]=k,m++}else if(b.isPointLight){const k=t.get(b);if(k.color.copy(b.color).multiplyScalar(b.intensity),k.distance=b.distance,k.decay=b.decay,b.castShadow){const Z=b.shadow,N=e.get(b);N.shadowIntensity=Z.intensity,N.shadowBias=Z.bias,N.shadowNormalBias=Z.normalBias,N.shadowRadius=Z.radius,N.shadowMapSize=Z.mapSize,N.shadowCameraNear=Z.camera.near,N.shadowCameraFar=Z.camera.far,n.pointShadow[g]=N,n.pointShadowMap[g]=U,n.pointShadowMatrix[g]=b.shadow.matrix,M++}n.point[g]=k,g++}else if(b.isHemisphereLight){const k=t.get(b);k.skyColor.copy(b.color).multiplyScalar(z),k.groundColor.copy(b.groundColor).multiplyScalar(z),n.hemi[p]=k,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=kt.LTC_FLOAT_1,n.rectAreaLTC2=kt.LTC_FLOAT_2):(n.rectAreaLTC1=kt.LTC_HALF_1,n.rectAreaLTC2=kt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const C=n.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==v||C.numPointShadows!==M||C.numSpotShadows!==_||C.numSpotMaps!==R||C.numLightProbes!==P)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+R-T,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=P,C.directionalLength=d,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=v,C.numPointShadows=M,C.numSpotShadows=_,C.numSpotMaps=R,C.numLightProbes=P,n.version=Bm++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0;const m=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){const M=l[p];if(M.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(M.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(M.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),r.identity(),o.copy(M.matrixWorld),o.premultiply(m),r.extractRotation(o),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function El(i){const t=new Hm(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function Gm(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new El(i),t.set(s,[a])):o>=r.length?(a=new El(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class Vm extends Ds{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Fu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Wm extends Ds{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Xm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ym=`uniform sampler2D shadow_pass;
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
}`;function qm(i,t,e){let n=new pc;const s=new mt,o=new mt,r=new ze,a=new Vm({depthPacking:Bu}),c=new Wm,l={},h=e.maxTextureSize,u={[Si]:$e,[$e]:Si,[Ae]:Ae},f=new Ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:Xm,fragmentShader:Ym}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Pe;g.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new S(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nh;let p=this.type;this.render=function(T,P,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const y=i.getRenderTarget(),w=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),D=i.state;D.setBlending(gi),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const z=p!==Qn&&this.type===Qn,F=p===Qn&&this.type!==Qn;for(let U=0,k=T.length;U<k;U++){const Z=T[U],N=Z.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);const nt=N.getFrameExtents();if(s.multiply(nt),o.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/nt.x),s.x=o.x*nt.x,N.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/nt.y),s.y=o.y*nt.y,N.mapSize.y=o.y)),N.map===null||z===!0||F===!0){const Et=this.type!==Qn?{minFilter:Mn,magFilter:Mn}:{};N.map!==null&&N.map.dispose(),N.map=new Gi(s.x,s.y,Et),N.map.texture.name=Z.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();const rt=N.getViewportCount();for(let Et=0;Et<rt;Et++){const Lt=N.getViewport(Et);r.set(o.x*Lt.x,o.y*Lt.y,o.x*Lt.z,o.y*Lt.w),D.viewport(r),N.updateMatrices(Z,Et),n=N.getFrustum(),_(P,C,N.camera,Z,this.type)}N.isPointLightShadow!==!0&&this.type===Qn&&v(N,C),N.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(y,w,b)};function v(T,P){const C=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Gi(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(P,null,C,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(P,null,C,d,x,null)}function M(T,P,C,y){let w=null;const b=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(b!==void 0)w=b;else if(w=C.isPointLight===!0?c:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const D=w.uuid,z=P.uuid;let F=l[D];F===void 0&&(F={},l[D]=F);let U=F[z];U===void 0&&(U=w.clone(),F[z]=U,P.addEventListener("dispose",R)),w=U}if(w.visible=P.visible,w.wireframe=P.wireframe,y===Qn?w.side=P.shadowSide!==null?P.shadowSide:P.side:w.side=P.shadowSide!==null?P.shadowSide:u[P.side],w.alphaMap=P.alphaMap,w.alphaTest=P.alphaTest,w.map=P.map,w.clipShadows=P.clipShadows,w.clippingPlanes=P.clippingPlanes,w.clipIntersection=P.clipIntersection,w.displacementMap=P.displacementMap,w.displacementScale=P.displacementScale,w.displacementBias=P.displacementBias,w.wireframeLinewidth=P.wireframeLinewidth,w.linewidth=P.linewidth,C.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const D=i.properties.get(w);D.light=C}return w}function _(T,P,C,y,w){if(T.visible===!1)return;if(T.layers.test(P.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&w===Qn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);const z=t.update(T),F=T.material;if(Array.isArray(F)){const U=z.groups;for(let k=0,Z=U.length;k<Z;k++){const N=U[k],nt=F[N.materialIndex];if(nt&&nt.visible){const rt=M(T,nt,y,w);T.onBeforeShadow(i,T,P,C,z,rt,N),i.renderBufferDirect(C,null,z,rt,T,N),T.onAfterShadow(i,T,P,C,z,rt,N)}}}else if(F.visible){const U=M(T,F,y,w);T.onBeforeShadow(i,T,P,C,z,U,null),i.renderBufferDirect(C,null,z,U,T,null),T.onAfterShadow(i,T,P,C,z,U,null)}}const D=T.children;for(let z=0,F=D.length;z<F;z++)_(D[z],P,C,y,w)}function R(T){T.target.removeEventListener("dispose",R);for(const C in l){const y=l[C],w=T.target.uuid;w in y&&(y[w].dispose(),delete y[w])}}}const Zm={[la]:ha,[ua]:pa,[da]:ma,[Es]:fa,[ha]:la,[pa]:ua,[ma]:da,[fa]:Es};function Jm(i,t){function e(){let q=!1;const Ot=new ze;let dt=null;const Mt=new ze(0,0,0,0);return{setMask:function(Bt){dt!==Bt&&!q&&(i.colorMask(Bt,Bt,Bt,Bt),dt=Bt)},setLocked:function(Bt){q=Bt},setClear:function(Bt,O,et,it,ct){ct===!0&&(Bt*=it,O*=it,et*=it),Ot.set(Bt,O,et,it),Mt.equals(Ot)===!1&&(i.clearColor(Bt,O,et,it),Mt.copy(Ot))},reset:function(){q=!1,dt=null,Mt.set(-1,0,0,0)}}}function n(){let q=!1,Ot=!1,dt=null,Mt=null,Bt=null;return{setReversed:function(O){if(Ot!==O){const et=t.get("EXT_clip_control");Ot?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT);const it=Bt;Bt=null,this.setClear(it)}Ot=O},getReversed:function(){return Ot},setTest:function(O){O?pt(i.DEPTH_TEST):at(i.DEPTH_TEST)},setMask:function(O){dt!==O&&!q&&(i.depthMask(O),dt=O)},setFunc:function(O){if(Ot&&(O=Zm[O]),Mt!==O){switch(O){case la:i.depthFunc(i.NEVER);break;case ha:i.depthFunc(i.ALWAYS);break;case ua:i.depthFunc(i.LESS);break;case Es:i.depthFunc(i.LEQUAL);break;case da:i.depthFunc(i.EQUAL);break;case fa:i.depthFunc(i.GEQUAL);break;case pa:i.depthFunc(i.GREATER);break;case ma:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=O}},setLocked:function(O){q=O},setClear:function(O){Bt!==O&&(Ot&&(O=1-O),i.clearDepth(O),Bt=O)},reset:function(){q=!1,dt=null,Mt=null,Bt=null,Ot=!1}}}function s(){let q=!1,Ot=null,dt=null,Mt=null,Bt=null,O=null,et=null,it=null,ct=null;return{setTest:function(lt){q||(lt?pt(i.STENCIL_TEST):at(i.STENCIL_TEST))},setMask:function(lt){Ot!==lt&&!q&&(i.stencilMask(lt),Ot=lt)},setFunc:function(lt,bt,ne){(dt!==lt||Mt!==bt||Bt!==ne)&&(i.stencilFunc(lt,bt,ne),dt=lt,Mt=bt,Bt=ne)},setOp:function(lt,bt,ne){(O!==lt||et!==bt||it!==ne)&&(i.stencilOp(lt,bt,ne),O=lt,et=bt,it=ne)},setLocked:function(lt){q=lt},setClear:function(lt){ct!==lt&&(i.clearStencil(lt),ct=lt)},reset:function(){q=!1,Ot=null,dt=null,Mt=null,Bt=null,O=null,et=null,it=null,ct=null}}}const o=new e,r=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,M=null,_=null,R=null,T=null,P=new ge(0,0,0),C=0,y=!1,w=null,b=null,D=null,z=null,F=null;const U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,Z=0;const N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(N)[1]),k=Z>=1):N.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),k=Z>=2);let nt=null,rt={};const Et=i.getParameter(i.SCISSOR_BOX),Lt=i.getParameter(i.VIEWPORT),Jt=new ze().fromArray(Et),tt=new ze().fromArray(Lt);function st(q,Ot,dt,Mt){const Bt=new Uint8Array(4),O=i.createTexture();i.bindTexture(q,O),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let et=0;et<dt;et++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(Ot,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,Bt):i.texImage2D(Ot+et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Bt);return O}const ft={};ft[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),ft[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ft[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),pt(i.DEPTH_TEST),r.setFunc(Es),ut(!1),Pt(Rc),pt(i.CULL_FACE),I(gi);function pt(q){h[q]!==!0&&(i.enable(q),h[q]=!0)}function at(q){h[q]!==!1&&(i.disable(q),h[q]=!1)}function gt(q,Ot){return u[q]!==Ot?(i.bindFramebuffer(q,Ot),u[q]=Ot,q===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Ot),q===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Ot),!0):!1}function xt(q,Ot){let dt=d,Mt=!1;if(q){dt=f.get(Ot),dt===void 0&&(dt=[],f.set(Ot,dt));const Bt=q.textures;if(dt.length!==Bt.length||dt[0]!==i.COLOR_ATTACHMENT0){for(let O=0,et=Bt.length;O<et;O++)dt[O]=i.COLOR_ATTACHMENT0+O;dt.length=Bt.length,Mt=!0}}else dt[0]!==i.BACK&&(dt[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(dt)}function Rt(q){return g!==q?(i.useProgram(q),g=q,!0):!1}const H={[Ni]:i.FUNC_ADD,[uu]:i.FUNC_SUBTRACT,[du]:i.FUNC_REVERSE_SUBTRACT};H[fu]=i.MIN,H[pu]=i.MAX;const K={[mu]:i.ZERO,[gu]:i.ONE,[xu]:i.SRC_COLOR,[aa]:i.SRC_ALPHA,[Su]:i.SRC_ALPHA_SATURATE,[wu]:i.DST_COLOR,[vu]:i.DST_ALPHA,[_u]:i.ONE_MINUS_SRC_COLOR,[ca]:i.ONE_MINUS_SRC_ALPHA,[yu]:i.ONE_MINUS_DST_COLOR,[Mu]:i.ONE_MINUS_DST_ALPHA,[Eu]:i.CONSTANT_COLOR,[bu]:i.ONE_MINUS_CONSTANT_COLOR,[Tu]:i.CONSTANT_ALPHA,[Au]:i.ONE_MINUS_CONSTANT_ALPHA};function I(q,Ot,dt,Mt,Bt,O,et,it,ct,lt){if(q===gi){x===!0&&(at(i.BLEND),x=!1);return}if(x===!1&&(pt(i.BLEND),x=!0),q!==hu){if(q!==m||lt!==y){if((p!==Ni||_!==Ni)&&(i.blendEquation(i.FUNC_ADD),p=Ni,_=Ni),lt)switch(q){case _s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pc:i.blendFunc(i.ONE,i.ONE);break;case Ic:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ic:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}v=null,M=null,R=null,T=null,P.set(0,0,0),C=0,m=q,y=lt}return}Bt=Bt||Ot,O=O||dt,et=et||Mt,(Ot!==p||Bt!==_)&&(i.blendEquationSeparate(H[Ot],H[Bt]),p=Ot,_=Bt),(dt!==v||Mt!==M||O!==R||et!==T)&&(i.blendFuncSeparate(K[dt],K[Mt],K[O],K[et]),v=dt,M=Mt,R=O,T=et),(it.equals(P)===!1||ct!==C)&&(i.blendColor(it.r,it.g,it.b,ct),P.copy(it),C=ct),m=q,y=!1}function wt(q,Ot){q.side===Ae?at(i.CULL_FACE):pt(i.CULL_FACE);let dt=q.side===$e;Ot&&(dt=!dt),ut(dt),q.blending===_s&&q.transparent===!1?I(gi):I(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),r.setFunc(q.depthFunc),r.setTest(q.depthTest),r.setMask(q.depthWrite),o.setMask(q.colorWrite);const Mt=q.stencilWrite;a.setTest(Mt),Mt&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Vt(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):at(i.SAMPLE_ALPHA_TO_COVERAGE)}function ut(q){w!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),w=q)}function Pt(q){q!==cu?(pt(i.CULL_FACE),q!==b&&(q===Rc?i.cullFace(i.BACK):q===lu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):at(i.CULL_FACE),b=q}function vt(q){q!==D&&(k&&i.lineWidth(q),D=q)}function Vt(q,Ot,dt){q?(pt(i.POLYGON_OFFSET_FILL),(z!==Ot||F!==dt)&&(i.polygonOffset(Ot,dt),z=Ot,F=dt)):at(i.POLYGON_OFFSET_FILL)}function At(q){q?pt(i.SCISSOR_TEST):at(i.SCISSOR_TEST)}function L(q){q===void 0&&(q=i.TEXTURE0+U-1),nt!==q&&(i.activeTexture(q),nt=q)}function E(q,Ot,dt){dt===void 0&&(nt===null?dt=i.TEXTURE0+U-1:dt=nt);let Mt=rt[dt];Mt===void 0&&(Mt={type:void 0,texture:void 0},rt[dt]=Mt),(Mt.type!==q||Mt.texture!==Ot)&&(nt!==dt&&(i.activeTexture(dt),nt=dt),i.bindTexture(q,Ot||ft[q]),Mt.type=q,Mt.texture=Ot)}function W(){const q=rt[nt];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function Q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ht(){try{i.compressedTexImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ot(){try{i.texSubImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Dt(){try{i.texSubImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function yt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function It(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function he(){try{i.texStorage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ct(){try{i.texStorage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ft(){try{i.texImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function re(){try{i.texImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ae(q){Jt.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),Jt.copy(q))}function Ht(q){tt.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),tt.copy(q))}function me(q,Ot){let dt=l.get(Ot);dt===void 0&&(dt=new WeakMap,l.set(Ot,dt));let Mt=dt.get(q);Mt===void 0&&(Mt=i.getUniformBlockIndex(Ot,q.name),dt.set(q,Mt))}function ce(q,Ot){const Mt=l.get(Ot).get(q);c.get(Ot)!==Mt&&(i.uniformBlockBinding(Ot,Mt,q.__bindingPointIndex),c.set(Ot,Mt))}function Ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},nt=null,rt={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,M=null,_=null,R=null,T=null,P=new ge(0,0,0),C=0,y=!1,w=null,b=null,D=null,z=null,F=null,Jt.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:pt,disable:at,bindFramebuffer:gt,drawBuffers:xt,useProgram:Rt,setBlending:I,setMaterial:wt,setFlipSided:ut,setCullFace:Pt,setLineWidth:vt,setPolygonOffset:Vt,setScissorTest:At,activeTexture:L,bindTexture:E,unbindTexture:W,compressedTexImage2D:Q,compressedTexImage3D:ht,texImage2D:Ft,texImage3D:re,updateUBOMapping:me,uniformBlockBinding:ce,texStorage2D:he,texStorage3D:Ct,texSubImage2D:ot,texSubImage3D:Dt,compressedTexSubImage2D:yt,compressedTexSubImage3D:It,scissor:ae,viewport:Ht,reset:Ee}}function bl(i,t,e,n){const s=Km(n);switch(e){case lh:return i*t;case uh:return i*t;case dh:return i*t*2;case lc:return i*t/s.components*s.byteLength;case hc:return i*t/s.components*s.byteLength;case fh:return i*t*2/s.components*s.byteLength;case uc:return i*t*2/s.components*s.byteLength;case hh:return i*t*3/s.components*s.byteLength;case Un:return i*t*4/s.components*s.byteLength;case dc:return i*t*4/s.components*s.byteLength;case Ko:case jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $o:case Qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ma:case ya:return Math.max(i,16)*Math.max(t,8)/4;case va:case wa:return Math.max(i,8)*Math.max(t,8)/2;case Sa:case Ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Aa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ca:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ra:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Pa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ia:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case La:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Da:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case za:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ua:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Na:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Oa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Fa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ba:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case tr:case ka:case Ha:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ph:case Ga:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Va:case Wa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Km(i){switch(i){case oi:case rh:return{byteLength:1,components:1};case io:case ah:case fo:return{byteLength:2,components:1};case ac:case cc:return{byteLength:2,components:4};case Hi:case rc:case Gn:return{byteLength:4,components:1};case ch:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function jm(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new mt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,E){return d?new OffscreenCanvas(L,E):ir("canvas")}function x(L,E,W){let Q=1;const ht=At(L);if((ht.width>W||ht.height>W)&&(Q=W/Math.max(ht.width,ht.height)),Q<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const ot=Math.floor(Q*ht.width),Dt=Math.floor(Q*ht.height);u===void 0&&(u=g(ot,Dt));const yt=E?g(ot,Dt):u;return yt.width=ot,yt.height=Dt,yt.getContext("2d").drawImage(L,0,0,ot,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+ot+"x"+Dt+")."),yt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function v(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(L,E,W,Q,ht=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ot=E;if(E===i.RED&&(W===i.FLOAT&&(ot=i.R32F),W===i.HALF_FLOAT&&(ot=i.R16F),W===i.UNSIGNED_BYTE&&(ot=i.R8)),E===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(ot=i.R8UI),W===i.UNSIGNED_SHORT&&(ot=i.R16UI),W===i.UNSIGNED_INT&&(ot=i.R32UI),W===i.BYTE&&(ot=i.R8I),W===i.SHORT&&(ot=i.R16I),W===i.INT&&(ot=i.R32I)),E===i.RG&&(W===i.FLOAT&&(ot=i.RG32F),W===i.HALF_FLOAT&&(ot=i.RG16F),W===i.UNSIGNED_BYTE&&(ot=i.RG8)),E===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(ot=i.RG8UI),W===i.UNSIGNED_SHORT&&(ot=i.RG16UI),W===i.UNSIGNED_INT&&(ot=i.RG32UI),W===i.BYTE&&(ot=i.RG8I),W===i.SHORT&&(ot=i.RG16I),W===i.INT&&(ot=i.RG32I)),E===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(ot=i.RGB8UI),W===i.UNSIGNED_SHORT&&(ot=i.RGB16UI),W===i.UNSIGNED_INT&&(ot=i.RGB32UI),W===i.BYTE&&(ot=i.RGB8I),W===i.SHORT&&(ot=i.RGB16I),W===i.INT&&(ot=i.RGB32I)),E===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(ot=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(ot=i.RGBA16UI),W===i.UNSIGNED_INT&&(ot=i.RGBA32UI),W===i.BYTE&&(ot=i.RGBA8I),W===i.SHORT&&(ot=i.RGBA16I),W===i.INT&&(ot=i.RGBA32I)),E===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(ot=i.RGB9_E5),E===i.RGBA){const Dt=ht?lr:Te.getTransfer(Q);W===i.FLOAT&&(ot=i.RGBA32F),W===i.HALF_FLOAT&&(ot=i.RGBA16F),W===i.UNSIGNED_BYTE&&(ot=Dt===Ie?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(ot=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(ot=i.RGB5_A1)}return(ot===i.R16F||ot===i.R32F||ot===i.RG16F||ot===i.RG32F||ot===i.RGBA16F||ot===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function _(L,E){let W;return L?E===null||E===Hi||E===As?W=i.DEPTH24_STENCIL8:E===Gn?W=i.DEPTH32F_STENCIL8:E===io&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Hi||E===As?W=i.DEPTH_COMPONENT24:E===Gn?W=i.DEPTH_COMPONENT32F:E===io&&(W=i.DEPTH_COMPONENT16),W}function R(L,E){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Mn&&L.minFilter!==Hn?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function T(L){const E=L.target;E.removeEventListener("dispose",T),C(E),E.isVideoTexture&&h.delete(E)}function P(L){const E=L.target;E.removeEventListener("dispose",P),w(E)}function C(L){const E=n.get(L);if(E.__webglInit===void 0)return;const W=L.source,Q=f.get(W);if(Q){const ht=Q[E.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&y(L),Object.keys(Q).length===0&&f.delete(W)}n.remove(L)}function y(L){const E=n.get(L);i.deleteTexture(E.__webglTexture);const W=L.source,Q=f.get(W);delete Q[E.__cacheKey],r.memory.textures--}function w(L){const E=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(E.__webglFramebuffer[Q]))for(let ht=0;ht<E.__webglFramebuffer[Q].length;ht++)i.deleteFramebuffer(E.__webglFramebuffer[Q][ht]);else i.deleteFramebuffer(E.__webglFramebuffer[Q]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[Q])}else{if(Array.isArray(E.__webglFramebuffer))for(let Q=0;Q<E.__webglFramebuffer.length;Q++)i.deleteFramebuffer(E.__webglFramebuffer[Q]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Q=0;Q<E.__webglColorRenderbuffer.length;Q++)E.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[Q]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const W=L.textures;for(let Q=0,ht=W.length;Q<ht;Q++){const ot=n.get(W[Q]);ot.__webglTexture&&(i.deleteTexture(ot.__webglTexture),r.memory.textures--),n.remove(W[Q])}n.remove(L)}let b=0;function D(){b=0}function z(){const L=b;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),b+=1,L}function F(L){const E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function U(L,E){const W=n.get(L);if(L.isVideoTexture&&vt(L),L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){const Q=L.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{tt(W,L,E);return}}e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+E)}function k(L,E){const W=n.get(L);if(L.version>0&&W.__version!==L.version){tt(W,L,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+E)}function Z(L,E){const W=n.get(L);if(L.version>0&&W.__version!==L.version){tt(W,L,E);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+E)}function N(L,E){const W=n.get(L);if(L.version>0&&W.__version!==L.version){st(W,L,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+E)}const nt={[an]:i.REPEAT,[Fi]:i.CLAMP_TO_EDGE,[_a]:i.MIRRORED_REPEAT},rt={[Mn]:i.NEAREST,[Ou]:i.NEAREST_MIPMAP_NEAREST,[_o]:i.NEAREST_MIPMAP_LINEAR,[Hn]:i.LINEAR,[vr]:i.LINEAR_MIPMAP_NEAREST,[Bi]:i.LINEAR_MIPMAP_LINEAR},Et={[Hu]:i.NEVER,[qu]:i.ALWAYS,[Gu]:i.LESS,[gh]:i.LEQUAL,[Vu]:i.EQUAL,[Yu]:i.GEQUAL,[Wu]:i.GREATER,[Xu]:i.NOTEQUAL};function Lt(L,E){if(E.type===Gn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Hn||E.magFilter===vr||E.magFilter===_o||E.magFilter===Bi||E.minFilter===Hn||E.minFilter===vr||E.minFilter===_o||E.minFilter===Bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,nt[E.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,nt[E.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,nt[E.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,rt[E.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,rt[E.minFilter]),E.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Et[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Mn||E.minFilter!==_o&&E.minFilter!==Bi||E.type===Gn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Jt(L,E){let W=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",T));const Q=E.source;let ht=f.get(Q);ht===void 0&&(ht={},f.set(Q,ht));const ot=F(E);if(ot!==L.__cacheKey){ht[ot]===void 0&&(ht[ot]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,W=!0),ht[ot].usedTimes++;const Dt=ht[L.__cacheKey];Dt!==void 0&&(ht[L.__cacheKey].usedTimes--,Dt.usedTimes===0&&y(E)),L.__cacheKey=ot,L.__webglTexture=ht[ot].texture}return W}function tt(L,E,W){let Q=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Q=i.TEXTURE_3D);const ht=Jt(L,E),ot=E.source;e.bindTexture(Q,L.__webglTexture,i.TEXTURE0+W);const Dt=n.get(ot);if(ot.version!==Dt.__version||ht===!0){e.activeTexture(i.TEXTURE0+W);const yt=Te.getPrimaries(Te.workingColorSpace),It=E.colorSpace===pi?null:Te.getPrimaries(E.colorSpace),he=E.colorSpace===pi||yt===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let Ct=x(E.image,!1,s.maxTextureSize);Ct=Vt(E,Ct);const Ft=o.convert(E.format,E.colorSpace),re=o.convert(E.type);let ae=M(E.internalFormat,Ft,re,E.colorSpace,E.isVideoTexture);Lt(Q,E);let Ht;const me=E.mipmaps,ce=E.isVideoTexture!==!0,Ee=Dt.__version===void 0||ht===!0,q=ot.dataReady,Ot=R(E,Ct);if(E.isDepthTexture)ae=_(E.format===Cs,E.type),Ee&&(ce?e.texStorage2D(i.TEXTURE_2D,1,ae,Ct.width,Ct.height):e.texImage2D(i.TEXTURE_2D,0,ae,Ct.width,Ct.height,0,Ft,re,null));else if(E.isDataTexture)if(me.length>0){ce&&Ee&&e.texStorage2D(i.TEXTURE_2D,Ot,ae,me[0].width,me[0].height);for(let dt=0,Mt=me.length;dt<Mt;dt++)Ht=me[dt],ce?q&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Ht.width,Ht.height,Ft,re,Ht.data):e.texImage2D(i.TEXTURE_2D,dt,ae,Ht.width,Ht.height,0,Ft,re,Ht.data);E.generateMipmaps=!1}else ce?(Ee&&e.texStorage2D(i.TEXTURE_2D,Ot,ae,Ct.width,Ct.height),q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct.width,Ct.height,Ft,re,Ct.data)):e.texImage2D(i.TEXTURE_2D,0,ae,Ct.width,Ct.height,0,Ft,re,Ct.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ce&&Ee&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,ae,me[0].width,me[0].height,Ct.depth);for(let dt=0,Mt=me.length;dt<Mt;dt++)if(Ht=me[dt],E.format!==Un)if(Ft!==null)if(ce){if(q)if(E.layerUpdates.size>0){const Bt=bl(Ht.width,Ht.height,E.format,E.type);for(const O of E.layerUpdates){const et=Ht.data.subarray(O*Bt/Ht.data.BYTES_PER_ELEMENT,(O+1)*Bt/Ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,O,Ht.width,Ht.height,1,Ft,et)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,Ht.width,Ht.height,Ct.depth,Ft,Ht.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,ae,Ht.width,Ht.height,Ct.depth,0,Ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?q&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,Ht.width,Ht.height,Ct.depth,Ft,re,Ht.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,ae,Ht.width,Ht.height,Ct.depth,0,Ft,re,Ht.data)}else{ce&&Ee&&e.texStorage2D(i.TEXTURE_2D,Ot,ae,me[0].width,me[0].height);for(let dt=0,Mt=me.length;dt<Mt;dt++)Ht=me[dt],E.format!==Un?Ft!==null?ce?q&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,Ht.width,Ht.height,Ft,Ht.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,ae,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?q&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Ht.width,Ht.height,Ft,re,Ht.data):e.texImage2D(i.TEXTURE_2D,dt,ae,Ht.width,Ht.height,0,Ft,re,Ht.data)}else if(E.isDataArrayTexture)if(ce){if(Ee&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,ae,Ct.width,Ct.height,Ct.depth),q)if(E.layerUpdates.size>0){const dt=bl(Ct.width,Ct.height,E.format,E.type);for(const Mt of E.layerUpdates){const Bt=Ct.data.subarray(Mt*dt/Ct.data.BYTES_PER_ELEMENT,(Mt+1)*dt/Ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Mt,Ct.width,Ct.height,1,Ft,re,Bt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ct.width,Ct.height,Ct.depth,Ft,re,Ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ae,Ct.width,Ct.height,Ct.depth,0,Ft,re,Ct.data);else if(E.isData3DTexture)ce?(Ee&&e.texStorage3D(i.TEXTURE_3D,Ot,ae,Ct.width,Ct.height,Ct.depth),q&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ct.width,Ct.height,Ct.depth,Ft,re,Ct.data)):e.texImage3D(i.TEXTURE_3D,0,ae,Ct.width,Ct.height,Ct.depth,0,Ft,re,Ct.data);else if(E.isFramebufferTexture){if(Ee)if(ce)e.texStorage2D(i.TEXTURE_2D,Ot,ae,Ct.width,Ct.height);else{let dt=Ct.width,Mt=Ct.height;for(let Bt=0;Bt<Ot;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,ae,dt,Mt,0,Ft,re,null),dt>>=1,Mt>>=1}}else if(me.length>0){if(ce&&Ee){const dt=At(me[0]);e.texStorage2D(i.TEXTURE_2D,Ot,ae,dt.width,dt.height)}for(let dt=0,Mt=me.length;dt<Mt;dt++)Ht=me[dt],ce?q&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Ft,re,Ht):e.texImage2D(i.TEXTURE_2D,dt,ae,Ft,re,Ht);E.generateMipmaps=!1}else if(ce){if(Ee){const dt=At(Ct);e.texStorage2D(i.TEXTURE_2D,Ot,ae,dt.width,dt.height)}q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ft,re,Ct)}else e.texImage2D(i.TEXTURE_2D,0,ae,Ft,re,Ct);m(E)&&p(Q),Dt.__version=ot.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function st(L,E,W){if(E.image.length!==6)return;const Q=Jt(L,E),ht=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+W);const ot=n.get(ht);if(ht.version!==ot.__version||Q===!0){e.activeTexture(i.TEXTURE0+W);const Dt=Te.getPrimaries(Te.workingColorSpace),yt=E.colorSpace===pi?null:Te.getPrimaries(E.colorSpace),It=E.colorSpace===pi||Dt===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);const he=E.isCompressedTexture||E.image[0].isCompressedTexture,Ct=E.image[0]&&E.image[0].isDataTexture,Ft=[];for(let Mt=0;Mt<6;Mt++)!he&&!Ct?Ft[Mt]=x(E.image[Mt],!0,s.maxCubemapSize):Ft[Mt]=Ct?E.image[Mt].image:E.image[Mt],Ft[Mt]=Vt(E,Ft[Mt]);const re=Ft[0],ae=o.convert(E.format,E.colorSpace),Ht=o.convert(E.type),me=M(E.internalFormat,ae,Ht,E.colorSpace),ce=E.isVideoTexture!==!0,Ee=ot.__version===void 0||Q===!0,q=ht.dataReady;let Ot=R(E,re);Lt(i.TEXTURE_CUBE_MAP,E);let dt;if(he){ce&&Ee&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,me,re.width,re.height);for(let Mt=0;Mt<6;Mt++){dt=Ft[Mt].mipmaps;for(let Bt=0;Bt<dt.length;Bt++){const O=dt[Bt];E.format!==Un?ae!==null?ce?q&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Bt,0,0,O.width,O.height,ae,O.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Bt,me,O.width,O.height,0,O.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Bt,0,0,O.width,O.height,ae,Ht,O.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Bt,me,O.width,O.height,0,ae,Ht,O.data)}}}else{if(dt=E.mipmaps,ce&&Ee){dt.length>0&&Ot++;const Mt=At(Ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,me,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(Ct){ce?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,Ft[Mt].width,Ft[Mt].height,ae,Ht,Ft[Mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,me,Ft[Mt].width,Ft[Mt].height,0,ae,Ht,Ft[Mt].data);for(let Bt=0;Bt<dt.length;Bt++){const et=dt[Bt].image[Mt].image;ce?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Bt+1,0,0,et.width,et.height,ae,Ht,et.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Bt+1,me,et.width,et.height,0,ae,Ht,et.data)}}else{ce?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,ae,Ht,Ft[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,me,ae,Ht,Ft[Mt]);for(let Bt=0;Bt<dt.length;Bt++){const O=dt[Bt];ce?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Bt+1,0,0,ae,Ht,O.image[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Bt+1,me,ae,Ht,O.image[Mt])}}}m(E)&&p(i.TEXTURE_CUBE_MAP),ot.__version=ht.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function ft(L,E,W,Q,ht,ot){const Dt=o.convert(W.format,W.colorSpace),yt=o.convert(W.type),It=M(W.internalFormat,Dt,yt,W.colorSpace),he=n.get(E),Ct=n.get(W);if(Ct.__renderTarget=E,!he.__hasExternalTextures){const Ft=Math.max(1,E.width>>ot),re=Math.max(1,E.height>>ot);ht===i.TEXTURE_3D||ht===i.TEXTURE_2D_ARRAY?e.texImage3D(ht,ot,It,Ft,re,E.depth,0,Dt,yt,null):e.texImage2D(ht,ot,It,Ft,re,0,Dt,yt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),Pt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,ht,Ct.__webglTexture,0,ut(E)):(ht===i.TEXTURE_2D||ht>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,ht,Ct.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(L,E,W){if(i.bindRenderbuffer(i.RENDERBUFFER,L),E.depthBuffer){const Q=E.depthTexture,ht=Q&&Q.isDepthTexture?Q.type:null,ot=_(E.stencilBuffer,ht),Dt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=ut(E);Pt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,ot,E.width,E.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,ot,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ot,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,L)}else{const Q=E.textures;for(let ht=0;ht<Q.length;ht++){const ot=Q[ht],Dt=o.convert(ot.format,ot.colorSpace),yt=o.convert(ot.type),It=M(ot.internalFormat,Dt,yt,ot.colorSpace),he=ut(E);W&&Pt(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,he,It,E.width,E.height):Pt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he,It,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,It,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function at(L,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(E.depthTexture);Q.__renderTarget=E,(!Q.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),U(E.depthTexture,0);const ht=Q.__webglTexture,ot=ut(E);if(E.depthTexture.format===vs)Pt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ht,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ht,0);else if(E.depthTexture.format===Cs)Pt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ht,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ht,0);else throw new Error("Unknown depthTexture format")}function gt(L){const E=n.get(L),W=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){const Q=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Q){const ht=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Q.removeEventListener("dispose",ht)};Q.addEventListener("dispose",ht),E.__depthDisposeCallback=ht}E.__boundDepthTexture=Q}if(L.depthTexture&&!E.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");at(E.__webglFramebuffer,L)}else if(W){E.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[Q]),E.__webglDepthbuffer[Q]===void 0)E.__webglDepthbuffer[Q]=i.createRenderbuffer(),pt(E.__webglDepthbuffer[Q],L,!1);else{const ht=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=E.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,ot)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),pt(E.__webglDepthbuffer,L,!1);else{const Q=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ht)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(L,E,W){const Q=n.get(L);E!==void 0&&ft(Q.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&gt(L)}function Rt(L){const E=L.texture,W=n.get(L),Q=n.get(E);L.addEventListener("dispose",P);const ht=L.textures,ot=L.isWebGLCubeRenderTarget===!0,Dt=ht.length>1;if(Dt||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=E.version,r.memory.textures++),ot){W.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer[yt]=[];for(let It=0;It<E.mipmaps.length;It++)W.__webglFramebuffer[yt][It]=i.createFramebuffer()}else W.__webglFramebuffer[yt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer=[];for(let yt=0;yt<E.mipmaps.length;yt++)W.__webglFramebuffer[yt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let yt=0,It=ht.length;yt<It;yt++){const he=n.get(ht[yt]);he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture(),r.memory.textures++)}if(L.samples>0&&Pt(L)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let yt=0;yt<ht.length;yt++){const It=ht[yt];W.__webglColorRenderbuffer[yt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[yt]);const he=o.convert(It.format,It.colorSpace),Ct=o.convert(It.type),Ft=M(It.internalFormat,he,Ct,It.colorSpace,L.isXRRenderTarget===!0),re=ut(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,re,Ft,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,W.__webglColorRenderbuffer[yt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),pt(W.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Lt(i.TEXTURE_CUBE_MAP,E);for(let yt=0;yt<6;yt++)if(E.mipmaps&&E.mipmaps.length>0)for(let It=0;It<E.mipmaps.length;It++)ft(W.__webglFramebuffer[yt][It],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,It);else ft(W.__webglFramebuffer[yt],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);m(E)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let yt=0,It=ht.length;yt<It;yt++){const he=ht[yt],Ct=n.get(he);e.bindTexture(i.TEXTURE_2D,Ct.__webglTexture),Lt(i.TEXTURE_2D,he),ft(W.__webglFramebuffer,L,he,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,0),m(he)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let yt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(yt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(yt,Q.__webglTexture),Lt(yt,E),E.mipmaps&&E.mipmaps.length>0)for(let It=0;It<E.mipmaps.length;It++)ft(W.__webglFramebuffer[It],L,E,i.COLOR_ATTACHMENT0,yt,It);else ft(W.__webglFramebuffer,L,E,i.COLOR_ATTACHMENT0,yt,0);m(E)&&p(yt),e.unbindTexture()}L.depthBuffer&&gt(L)}function H(L){const E=L.textures;for(let W=0,Q=E.length;W<Q;W++){const ht=E[W];if(m(ht)){const ot=v(L),Dt=n.get(ht).__webglTexture;e.bindTexture(ot,Dt),p(ot),e.unbindTexture()}}}const K=[],I=[];function wt(L){if(L.samples>0){if(Pt(L)===!1){const E=L.textures,W=L.width,Q=L.height;let ht=i.COLOR_BUFFER_BIT;const ot=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(L),yt=E.length>1;if(yt)for(let It=0;It<E.length;It++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let It=0;It<E.length;It++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ht|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ht|=i.STENCIL_BUFFER_BIT)),yt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[It]);const he=n.get(E[It]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,he,0)}i.blitFramebuffer(0,0,W,Q,0,0,W,Q,ht,i.NEAREST),c===!0&&(K.length=0,I.length=0,K.push(i.COLOR_ATTACHMENT0+It),L.depthBuffer&&L.resolveDepthBuffer===!1&&(K.push(ot),I.push(ot),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,K))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),yt)for(let It=0;It<E.length;It++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[It]);const he=n.get(E[It]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,he,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const E=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function ut(L){return Math.min(s.maxSamples,L.samples)}function Pt(L){const E=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function vt(L){const E=r.render.frame;h.get(L)!==E&&(h.set(L,E),L.update())}function Vt(L,E){const W=L.colorSpace,Q=L.format,ht=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||W!==Is&&W!==pi&&(Te.getTransfer(W)===Ie?(Q!==Un||ht!==oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),E}function At(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=D,this.setTexture2D=U,this.setTexture2DArray=k,this.setTexture3D=Z,this.setTextureCube=N,this.rebindTextures=xt,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=Pt}function $m(i,t){function e(n,s=pi){let o;const r=Te.getTransfer(s);if(n===oi)return i.UNSIGNED_BYTE;if(n===ac)return i.UNSIGNED_SHORT_4_4_4_4;if(n===cc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ch)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===rh)return i.BYTE;if(n===ah)return i.SHORT;if(n===io)return i.UNSIGNED_SHORT;if(n===rc)return i.INT;if(n===Hi)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===fo)return i.HALF_FLOAT;if(n===lh)return i.ALPHA;if(n===hh)return i.RGB;if(n===Un)return i.RGBA;if(n===uh)return i.LUMINANCE;if(n===dh)return i.LUMINANCE_ALPHA;if(n===vs)return i.DEPTH_COMPONENT;if(n===Cs)return i.DEPTH_STENCIL;if(n===lc)return i.RED;if(n===hc)return i.RED_INTEGER;if(n===fh)return i.RG;if(n===uc)return i.RG_INTEGER;if(n===dc)return i.RGBA_INTEGER;if(n===Ko||n===jo||n===$o||n===Qo)if(r===Ie)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Ko)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===jo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$o)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Ko)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===jo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$o)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===va||n===Ma||n===wa||n===ya)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===va)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ma)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wa)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ya)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sa||n===Ea||n===ba)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Sa||n===Ea)return r===Ie?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===ba)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ta||n===Aa||n===Ca||n===Ra||n===Pa||n===Ia||n===La||n===Da||n===za||n===Ua||n===Na||n===Oa||n===Fa||n===Ba)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Ta)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Aa)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ca)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ra)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pa)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ia)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===La)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Da)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===za)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ua)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Na)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oa)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fa)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ba)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tr||n===ka||n===Ha)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===tr)return r===Ie?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ka)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ha)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ph||n===Ga||n===Va||n===Wa)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===tr)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Ga)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Va)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wa)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===As?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Qm extends _n{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class xe extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}}const tg={type:"move"};class Zr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(tg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new xe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const eg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ng=`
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

}`;class ig{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new cn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ei({vertexShader:eg,fragmentShader:ng,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new S(new Xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class sg extends Ls{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null;const x=new ig,m=e.getContextAttributes();let p=null,v=null;const M=[],_=[],R=new mt;let T=null;const P=new _n;P.viewport=new ze;const C=new _n;C.viewport=new ze;const y=[P,C],w=new Qm;let b=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let st=M[tt];return st===void 0&&(st=new Zr,M[tt]=st),st.getTargetRaySpace()},this.getControllerGrip=function(tt){let st=M[tt];return st===void 0&&(st=new Zr,M[tt]=st),st.getGripSpace()},this.getHand=function(tt){let st=M[tt];return st===void 0&&(st=new Zr,M[tt]=st),st.getHandSpace()};function z(tt){const st=_.indexOf(tt.inputSource);if(st===-1)return;const ft=M[st];ft!==void 0&&(ft.update(tt.inputSource,tt.frame,l||r),ft.dispatchEvent({type:tt.type,data:tt.inputSource}))}function F(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",U);for(let tt=0;tt<M.length;tt++){const st=_[tt];st!==null&&(_[tt]=null,M[tt].disconnect(st))}b=null,D=null,x.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,v=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){o=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(tt){l=tt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",F),s.addEventListener("inputsourceschange",U),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0){const st={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};d=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Gi(d.framebufferWidth,d.framebufferHeight,{format:Un,type:oi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let st=null,ft=null,pt=null;m.depth&&(pt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=m.stencil?Cs:vs,ft=m.stencil?As:Hi);const at={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:o};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(at),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Gi(f.textureWidth,f.textureHeight,{format:Un,type:oi,depthTexture:new Rh(f.textureWidth,f.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),Jt.setContext(s),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function U(tt){for(let st=0;st<tt.removed.length;st++){const ft=tt.removed[st],pt=_.indexOf(ft);pt>=0&&(_[pt]=null,M[pt].disconnect(ft))}for(let st=0;st<tt.added.length;st++){const ft=tt.added[st];let pt=_.indexOf(ft);if(pt===-1){for(let gt=0;gt<M.length;gt++)if(gt>=_.length){_.push(ft),pt=gt;break}else if(_[gt]===null){_[gt]=ft,pt=gt;break}if(pt===-1)break}const at=M[pt];at&&at.connect(ft)}}const k=new G,Z=new G;function N(tt,st,ft){k.setFromMatrixPosition(st.matrixWorld),Z.setFromMatrixPosition(ft.matrixWorld);const pt=k.distanceTo(Z),at=st.projectionMatrix.elements,gt=ft.projectionMatrix.elements,xt=at[14]/(at[10]-1),Rt=at[14]/(at[10]+1),H=(at[9]+1)/at[5],K=(at[9]-1)/at[5],I=(at[8]-1)/at[0],wt=(gt[8]+1)/gt[0],ut=xt*I,Pt=xt*wt,vt=pt/(-I+wt),Vt=vt*-I;if(st.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(Vt),tt.translateZ(vt),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),at[10]===-1)tt.projectionMatrix.copy(st.projectionMatrix),tt.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const At=xt+vt,L=Rt+vt,E=ut-Vt,W=Pt+(pt-Vt),Q=H*Rt/L*At,ht=K*Rt/L*At;tt.projectionMatrix.makePerspective(E,W,Q,ht,At,L),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function nt(tt,st){st===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(st.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let st=tt.near,ft=tt.far;x.texture!==null&&(x.depthNear>0&&(st=x.depthNear),x.depthFar>0&&(ft=x.depthFar)),w.near=C.near=P.near=st,w.far=C.far=P.far=ft,(b!==w.near||D!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),b=w.near,D=w.far),P.layers.mask=tt.layers.mask|2,C.layers.mask=tt.layers.mask|4,w.layers.mask=P.layers.mask|C.layers.mask;const pt=tt.parent,at=w.cameras;nt(w,pt);for(let gt=0;gt<at.length;gt++)nt(at[gt],pt);at.length===2?N(w,P,C):w.projectionMatrix.copy(P.projectionMatrix),rt(tt,w,pt)};function rt(tt,st,ft){ft===null?tt.matrix.copy(st.matrixWorld):(tt.matrix.copy(ft.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(st.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(st.projectionMatrix),tt.projectionMatrixInverse.copy(st.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Ya*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(tt){c=tt,f!==null&&(f.fixedFoveation=tt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=tt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(w)};let Et=null;function Lt(tt,st){if(h=st.getViewerPose(l||r),g=st,h!==null){const ft=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let pt=!1;ft.length!==w.cameras.length&&(w.cameras.length=0,pt=!0);for(let gt=0;gt<ft.length;gt++){const xt=ft[gt];let Rt=null;if(d!==null)Rt=d.getViewport(xt);else{const K=u.getViewSubImage(f,xt);Rt=K.viewport,gt===0&&(t.setRenderTargetTextures(v,K.colorTexture,f.ignoreDepthValues?void 0:K.depthStencilTexture),t.setRenderTarget(v))}let H=y[gt];H===void 0&&(H=new _n,H.layers.enable(gt),H.viewport=new ze,y[gt]=H),H.matrix.fromArray(xt.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(xt.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),gt===0&&(w.matrix.copy(H.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),pt===!0&&w.cameras.push(H)}const at=s.enabledFeatures;if(at&&at.includes("depth-sensing")){const gt=u.getDepthInformation(ft[0]);gt&&gt.isValid&&gt.texture&&x.init(t,gt,s.renderState)}}for(let ft=0;ft<M.length;ft++){const pt=_[ft],at=M[ft];pt!==null&&at!==void 0&&at.update(pt,st,l||r)}Et&&Et(tt,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}const Jt=new Ah;Jt.setAnimationLoop(Lt),this.setAnimationLoop=function(tt){Et=tt},this.dispose=function(){}}}const Di=new Wn,og=new Re;function rg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Eh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,M,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(m,p):p.isMeshToonMaterial?(o(m,p),u(m,p)):p.isMeshPhongMaterial?(o(m,p),h(m,p)):p.isMeshStandardMaterial?(o(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(o(m,p),g(m,p)):p.isMeshDepthMaterial?o(m,p):p.isMeshDistanceMaterial?(o(m,p),x(m,p)):p.isMeshNormalMaterial?o(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===$e&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===$e&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=t.get(p),M=v.envMap,_=v.envMapRotation;M&&(m.envMap.value=M,Di.copy(_),Di.x*=-1,Di.y*=-1,Di.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),m.envMapRotation.value.setFromMatrix4(og.makeRotationFromEuler(Di)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===$e&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ag(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,M){const _=M.program;n.uniformBlockBinding(v,_)}function l(v,M){let _=s[v.id];_===void 0&&(g(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",m));const R=M.program;n.updateUBOMapping(v,R);const T=t.render.frame;o[v.id]!==T&&(f(v),o[v.id]=T)}function h(v){const M=u();v.__bindingPointIndex=M;const _=i.createBuffer(),R=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,R,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function u(){for(let v=0;v<a;v++)if(r.indexOf(v)===-1)return r.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const M=s[v.id],_=v.uniforms,R=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,P=_.length;T<P;T++){const C=Array.isArray(_[T])?_[T]:[_[T]];for(let y=0,w=C.length;y<w;y++){const b=C[y];if(d(b,T,y,R)===!0){const D=b.__offset,z=Array.isArray(b.value)?b.value:[b.value];let F=0;for(let U=0;U<z.length;U++){const k=z[U],Z=x(k);typeof k=="number"||typeof k=="boolean"?(b.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,D+F,b.__data)):k.isMatrix3?(b.__data[0]=k.elements[0],b.__data[1]=k.elements[1],b.__data[2]=k.elements[2],b.__data[3]=0,b.__data[4]=k.elements[3],b.__data[5]=k.elements[4],b.__data[6]=k.elements[5],b.__data[7]=0,b.__data[8]=k.elements[6],b.__data[9]=k.elements[7],b.__data[10]=k.elements[8],b.__data[11]=0):(k.toArray(b.__data,F),F+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,b.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,M,_,R){const T=v.value,P=M+"_"+_;if(R[P]===void 0)return typeof T=="number"||typeof T=="boolean"?R[P]=T:R[P]=T.clone(),!0;{const C=R[P];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return R[P]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function g(v){const M=v.uniforms;let _=0;const R=16;for(let P=0,C=M.length;P<C;P++){const y=Array.isArray(M[P])?M[P]:[M[P]];for(let w=0,b=y.length;w<b;w++){const D=y[w],z=Array.isArray(D.value)?D.value:[D.value];for(let F=0,U=z.length;F<U;F++){const k=z[F],Z=x(k),N=_%R,nt=N%Z.boundary,rt=N+nt;_+=nt,rt!==0&&R-rt<Z.storage&&(_+=R-rt),D.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=Z.storage}}}const T=_%R;return T>0&&(_+=R-T),v.__size=_,v.__cache={},this}function x(v){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function m(v){const M=v.target;M.removeEventListener("dispose",m);const _=r.indexOf(M.__bindingPointIndex);r.splice(_,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete o[M.id]}function p(){for(const v in s)i.deleteBuffer(s[v]);r=[],s={},o={}}return{bind:c,update:l,dispose:p}}class cg{constructor(t={}){const{canvas:e=Ju(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=r;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const v=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ce,this.toneMapping=xi,this.toneMappingExposure=1;const _=this;let R=!1,T=0,P=0,C=null,y=-1,w=null;const b=new ze,D=new ze;let z=null;const F=new ge(0);let U=0,k=e.width,Z=e.height,N=1,nt=null,rt=null;const Et=new ze(0,0,k,Z),Lt=new ze(0,0,k,Z);let Jt=!1;const tt=new pc;let st=!1,ft=!1;const pt=new Re,at=new Re,gt=new G,xt=new ze,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let H=!1;function K(){return C===null?N:1}let I=n;function wt(A,V){return e.getContext(A,V)}try{const A={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${oc}`),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",O,!1),I===null){const V="webgl2";if(I=wt(V,A),I===null)throw wt(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ut,Pt,vt,Vt,At,L,E,W,Q,ht,ot,Dt,yt,It,he,Ct,Ft,re,ae,Ht,me,ce,Ee,q;function Ot(){ut=new f0(I),ut.init(),ce=new $m(I,ut),Pt=new a0(I,ut,t,ce),vt=new Jm(I,ut),Pt.reverseDepthBuffer&&f&&vt.buffers.depth.setReversed(!0),Vt=new g0(I),At=new zm,L=new jm(I,ut,vt,At,Pt,ce,Vt),E=new l0(_),W=new d0(_),Q=new yd(I),Ee=new o0(I,Q),ht=new p0(I,Q,Vt,Ee),ot=new _0(I,ht,Q,Vt),ae=new x0(I,Pt,L),Ct=new c0(At),Dt=new Dm(_,E,W,ut,Pt,Ee,Ct),yt=new rg(_,At),It=new Nm,he=new Gm(ut),re=new s0(_,E,W,vt,ot,d,c),Ft=new qm(_,ot,Pt),q=new ag(I,Vt,Pt,vt),Ht=new r0(I,ut,Vt),me=new m0(I,ut,Vt),Vt.programs=Dt.programs,_.capabilities=Pt,_.extensions=ut,_.properties=At,_.renderLists=It,_.shadowMap=Ft,_.state=vt,_.info=Vt}Ot();const dt=new sg(_,I);this.xr=dt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const A=ut.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ut.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(A){A!==void 0&&(N=A,this.setSize(k,Z,!1))},this.getSize=function(A){return A.set(k,Z)},this.setSize=function(A,V,J=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=A,Z=V,e.width=Math.floor(A*N),e.height=Math.floor(V*N),J===!0&&(e.style.width=A+"px",e.style.height=V+"px"),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(k*N,Z*N).floor()},this.setDrawingBufferSize=function(A,V,J){k=A,Z=V,N=J,e.width=Math.floor(A*J),e.height=Math.floor(V*J),this.setViewport(0,0,A,V)},this.getCurrentViewport=function(A){return A.copy(b)},this.getViewport=function(A){return A.copy(Et)},this.setViewport=function(A,V,J,$){A.isVector4?Et.set(A.x,A.y,A.z,A.w):Et.set(A,V,J,$),vt.viewport(b.copy(Et).multiplyScalar(N).round())},this.getScissor=function(A){return A.copy(Lt)},this.setScissor=function(A,V,J,$){A.isVector4?Lt.set(A.x,A.y,A.z,A.w):Lt.set(A,V,J,$),vt.scissor(D.copy(Lt).multiplyScalar(N).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(A){vt.setScissorTest(Jt=A)},this.setOpaqueSort=function(A){nt=A},this.setTransparentSort=function(A){rt=A},this.getClearColor=function(A){return A.copy(re.getClearColor())},this.setClearColor=function(){re.setClearColor.apply(re,arguments)},this.getClearAlpha=function(){return re.getClearAlpha()},this.setClearAlpha=function(){re.setClearAlpha.apply(re,arguments)},this.clear=function(A=!0,V=!0,J=!0){let $=0;if(A){let X=!1;if(C!==null){const St=C.texture.format;X=St===dc||St===uc||St===hc}if(X){const St=C.texture.type,Nt=St===oi||St===Hi||St===io||St===As||St===ac||St===cc,$t=re.getClearColor(),Xt=re.getClearAlpha(),qt=$t.r,oe=$t.g,Wt=$t.b;Nt?(g[0]=qt,g[1]=oe,g[2]=Wt,g[3]=Xt,I.clearBufferuiv(I.COLOR,0,g)):(x[0]=qt,x[1]=oe,x[2]=Wt,x[3]=Xt,I.clearBufferiv(I.COLOR,0,x))}else $|=I.COLOR_BUFFER_BIT}V&&($|=I.DEPTH_BUFFER_BIT),J&&($|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",O,!1),It.dispose(),he.dispose(),At.dispose(),E.dispose(),W.dispose(),ot.dispose(),Ee.dispose(),q.dispose(),Dt.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",de),dt.removeEventListener("sessionend",Kt),Zt.stop()};function Mt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Bt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const A=Vt.autoReset,V=Ft.enabled,J=Ft.autoUpdate,$=Ft.needsUpdate,X=Ft.type;Ot(),Vt.autoReset=A,Ft.enabled=V,Ft.autoUpdate=J,Ft.needsUpdate=$,Ft.type=X}function O(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function et(A){const V=A.target;V.removeEventListener("dispose",et),it(V)}function it(A){ct(A),At.remove(A)}function ct(A){const V=At.get(A).programs;V!==void 0&&(V.forEach(function(J){Dt.releaseProgram(J)}),A.isShaderMaterial&&Dt.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,J,$,X,St){V===null&&(V=Rt);const Nt=X.isMesh&&X.matrixWorld.determinant()<0,$t=fe(A,V,J,$,X);vt.setMaterial($,Nt);let Xt=J.index,qt=1;if($.wireframe===!0){if(Xt=ht.getWireframeAttribute(J),Xt===void 0)return;qt=2}const oe=J.drawRange,Wt=J.attributes.position;let pe=oe.start*qt,we=(oe.start+oe.count)*qt;St!==null&&(pe=Math.max(pe,St.start*qt),we=Math.min(we,(St.start+St.count)*qt)),Xt!==null?(pe=Math.max(pe,0),we=Math.min(we,Xt.count)):Wt!=null&&(pe=Math.max(pe,0),we=Math.min(we,Wt.count));const _e=we-pe;if(_e<0||_e===1/0)return;Ee.setup(X,$,$t,J,Xt);let Ue,ue=Ht;if(Xt!==null&&(Ue=Q.get(Xt),ue=me,ue.setIndex(Ue)),X.isMesh)$.wireframe===!0?(vt.setLineWidth($.wireframeLinewidth*K()),ue.setMode(I.LINES)):ue.setMode(I.TRIANGLES);else if(X.isLine){let ie=$.linewidth;ie===void 0&&(ie=1),vt.setLineWidth(ie*K()),X.isLineSegments?ue.setMode(I.LINES):X.isLineLoop?ue.setMode(I.LINE_LOOP):ue.setMode(I.LINE_STRIP)}else X.isPoints?ue.setMode(I.POINTS):X.isSprite&&ue.setMode(I.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)ue.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(ut.get("WEBGL_multi_draw"))ue.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const ie=X._multiDrawStarts,mn=X._multiDrawCounts,be=X._multiDrawCount,dn=Xt?Q.get(Xt).bytesPerElement:1,Je=At.get($).currentProgram.getUniforms();for(let Be=0;Be<be;Be++)Je.setValue(I,"_gl_DrawID",Be),ue.render(ie[Be]/dn,mn[Be])}else if(X.isInstancedMesh)ue.renderInstances(pe,_e,X.count);else if(J.isInstancedBufferGeometry){const ie=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,mn=Math.min(J.instanceCount,ie);ue.renderInstances(pe,_e,mn)}else ue.render(pe,_e)};function lt(A,V,J){A.transparent===!0&&A.side===Ae&&A.forceSinglePass===!1?(A.side=$e,A.needsUpdate=!0,Ut(A,V,J),A.side=Si,A.needsUpdate=!0,Ut(A,V,J),A.side=Ae):Ut(A,V,J)}this.compile=function(A,V,J=null){J===null&&(J=A),p=he.get(J),p.init(V),M.push(p),J.traverseVisible(function(X){X.isLight&&X.layers.test(V.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),A!==J&&A.traverseVisible(function(X){X.isLight&&X.layers.test(V.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();const $=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const St=X.material;if(St)if(Array.isArray(St))for(let Nt=0;Nt<St.length;Nt++){const $t=St[Nt];lt($t,J,X),$.add($t)}else lt(St,J,X),$.add(St)}),M.pop(),p=null,$},this.compileAsync=function(A,V,J=null){const $=this.compile(A,V,J);return new Promise(X=>{function St(){if($.forEach(function(Nt){At.get(Nt).currentProgram.isReady()&&$.delete(Nt)}),$.size===0){X(A);return}setTimeout(St,10)}ut.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let bt=null;function ne(A){bt&&bt(A)}function de(){Zt.stop()}function Kt(){Zt.start()}const Zt=new Ah;Zt.setAnimationLoop(ne),typeof self<"u"&&Zt.setContext(self),this.setAnimationLoop=function(A){bt=A,dt.setAnimationLoop(A),A===null?Zt.stop():Zt.start()},dt.addEventListener("sessionstart",de),dt.addEventListener("sessionend",Kt),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(V),V=dt.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,V,C),p=he.get(A,M.length),p.init(V),M.push(p),at.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),tt.setFromProjectionMatrix(at),ft=this.localClippingEnabled,st=Ct.init(this.clippingPlanes,ft),m=It.get(A,v.length),m.init(),v.push(m),dt.enabled===!0&&dt.isPresenting===!0){const St=_.xr.getDepthSensingMesh();St!==null&&ee(St,V,-1/0,_.sortObjects)}ee(A,V,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(nt,rt),H=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,H&&re.addToRenderList(m,A),this.info.render.frame++,st===!0&&Ct.beginShadows();const J=p.state.shadowsArray;Ft.render(J,A,V),st===!0&&Ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=m.opaque,X=m.transmissive;if(p.setupLights(),V.isArrayCamera){const St=V.cameras;if(X.length>0)for(let Nt=0,$t=St.length;Nt<$t;Nt++){const Xt=St[Nt];_t($,X,A,Xt)}H&&re.render(A);for(let Nt=0,$t=St.length;Nt<$t;Nt++){const Xt=St[Nt];se(m,A,Xt,Xt.viewport)}}else X.length>0&&_t($,X,A,V),H&&re.render(A),se(m,A,V);C!==null&&(L.updateMultisampleRenderTarget(C),L.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(_,A,V),Ee.resetDefaultState(),y=-1,w=null,M.pop(),M.length>0?(p=M[M.length-1],st===!0&&Ct.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function ee(A,V,J,$){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)J=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||tt.intersectsSprite(A)){$&&xt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(at);const Nt=ot.update(A),$t=A.material;$t.visible&&m.push(A,Nt,$t,J,xt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||tt.intersectsObject(A))){const Nt=ot.update(A),$t=A.material;if($&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),xt.copy(A.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),xt.copy(Nt.boundingSphere.center)),xt.applyMatrix4(A.matrixWorld).applyMatrix4(at)),Array.isArray($t)){const Xt=Nt.groups;for(let qt=0,oe=Xt.length;qt<oe;qt++){const Wt=Xt[qt],pe=$t[Wt.materialIndex];pe&&pe.visible&&m.push(A,Nt,pe,J,xt.z,Wt)}}else $t.visible&&m.push(A,Nt,$t,J,xt.z,null)}}const St=A.children;for(let Nt=0,$t=St.length;Nt<$t;Nt++)ee(St[Nt],V,J,$)}function se(A,V,J,$){const X=A.opaque,St=A.transmissive,Nt=A.transparent;p.setupLightsView(J),st===!0&&Ct.setGlobalState(_.clippingPlanes,J),$&&vt.viewport(b.copy($)),X.length>0&&j(X,V,J),St.length>0&&j(St,V,J),Nt.length>0&&j(Nt,V,J),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function _t(A,V,J,$){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new Gi(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float")?fo:oi,minFilter:Bi,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Te.workingColorSpace}));const St=p.state.transmissionRenderTarget[$.id],Nt=$.viewport||b;St.setSize(Nt.z,Nt.w);const $t=_.getRenderTarget();_.setRenderTarget(St),_.getClearColor(F),U=_.getClearAlpha(),U<1&&_.setClearColor(16777215,.5),_.clear(),H&&re.render(J);const Xt=_.toneMapping;_.toneMapping=xi;const qt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),st===!0&&Ct.setGlobalState(_.clippingPlanes,$),j(A,J,$),L.updateMultisampleRenderTarget(St),L.updateRenderTargetMipmap(St),ut.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let Wt=0,pe=V.length;Wt<pe;Wt++){const we=V[Wt],_e=we.object,Ue=we.geometry,ue=we.material,ie=we.group;if(ue.side===Ae&&_e.layers.test($.layers)){const mn=ue.side;ue.side=$e,ue.needsUpdate=!0,Tt(_e,J,$,Ue,ue,ie),ue.side=mn,ue.needsUpdate=!0,oe=!0}}oe===!0&&(L.updateMultisampleRenderTarget(St),L.updateRenderTargetMipmap(St))}_.setRenderTarget($t),_.setClearColor(F,U),qt!==void 0&&($.viewport=qt),_.toneMapping=Xt}function j(A,V,J){const $=V.isScene===!0?V.overrideMaterial:null;for(let X=0,St=A.length;X<St;X++){const Nt=A[X],$t=Nt.object,Xt=Nt.geometry,qt=$===null?Nt.material:$,oe=Nt.group;$t.layers.test(J.layers)&&Tt($t,V,J,Xt,qt,oe)}}function Tt(A,V,J,$,X,St){A.onBeforeRender(_,V,J,$,X,St),A.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(_,V,J,$,A,St),X.transparent===!0&&X.side===Ae&&X.forceSinglePass===!1?(X.side=$e,X.needsUpdate=!0,_.renderBufferDirect(J,V,$,X,A,St),X.side=Si,X.needsUpdate=!0,_.renderBufferDirect(J,V,$,X,A,St),X.side=Ae):_.renderBufferDirect(J,V,$,X,A,St),A.onAfterRender(_,V,J,$,X,St)}function Ut(A,V,J){V.isScene!==!0&&(V=Rt);const $=At.get(A),X=p.state.lights,St=p.state.shadowsArray,Nt=X.state.version,$t=Dt.getParameters(A,X.state,St,V,J),Xt=Dt.getProgramCacheKey($t);let qt=$.programs;$.environment=A.isMeshStandardMaterial?V.environment:null,$.fog=V.fog,$.envMap=(A.isMeshStandardMaterial?W:E).get(A.envMap||$.environment),$.envMapRotation=$.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,qt===void 0&&(A.addEventListener("dispose",et),qt=new Map,$.programs=qt);let oe=qt.get(Xt);if(oe!==void 0){if($.currentProgram===oe&&$.lightsStateVersion===Nt)return jt(A,$t),oe}else $t.uniforms=Dt.getUniforms(A),A.onBeforeCompile($t,_),oe=Dt.acquireProgram($t,Xt),qt.set(Xt,oe),$.uniforms=$t.uniforms;const Wt=$.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Wt.clippingPlanes=Ct.uniform),jt(A,$t),$.needsLights=Qt(A),$.lightsStateVersion=Nt,$.needsLights&&(Wt.ambientLightColor.value=X.state.ambient,Wt.lightProbe.value=X.state.probe,Wt.directionalLights.value=X.state.directional,Wt.directionalLightShadows.value=X.state.directionalShadow,Wt.spotLights.value=X.state.spot,Wt.spotLightShadows.value=X.state.spotShadow,Wt.rectAreaLights.value=X.state.rectArea,Wt.ltc_1.value=X.state.rectAreaLTC1,Wt.ltc_2.value=X.state.rectAreaLTC2,Wt.pointLights.value=X.state.point,Wt.pointLightShadows.value=X.state.pointShadow,Wt.hemisphereLights.value=X.state.hemi,Wt.directionalShadowMap.value=X.state.directionalShadowMap,Wt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Wt.spotShadowMap.value=X.state.spotShadowMap,Wt.spotLightMatrix.value=X.state.spotLightMatrix,Wt.spotLightMap.value=X.state.spotLightMap,Wt.pointShadowMap.value=X.state.pointShadowMap,Wt.pointShadowMatrix.value=X.state.pointShadowMatrix),$.currentProgram=oe,$.uniformsList=null,oe}function zt(A){if(A.uniformsList===null){const V=A.currentProgram.getUniforms();A.uniformsList=er.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function jt(A,V){const J=At.get(A);J.outputColorSpace=V.outputColorSpace,J.batching=V.batching,J.batchingColor=V.batchingColor,J.instancing=V.instancing,J.instancingColor=V.instancingColor,J.instancingMorph=V.instancingMorph,J.skinning=V.skinning,J.morphTargets=V.morphTargets,J.morphNormals=V.morphNormals,J.morphColors=V.morphColors,J.morphTargetsCount=V.morphTargetsCount,J.numClippingPlanes=V.numClippingPlanes,J.numIntersection=V.numClipIntersection,J.vertexAlphas=V.vertexAlphas,J.vertexTangents=V.vertexTangents,J.toneMapping=V.toneMapping}function fe(A,V,J,$,X){V.isScene!==!0&&(V=Rt),L.resetTextureUnits();const St=V.fog,Nt=$.isMeshStandardMaterial?V.environment:null,$t=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Is,Xt=($.isMeshStandardMaterial?W:E).get($.envMap||Nt),qt=$.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,oe=!!J.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Wt=!!J.morphAttributes.position,pe=!!J.morphAttributes.normal,we=!!J.morphAttributes.color;let _e=xi;$.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(_e=_.toneMapping);const Ue=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ue=Ue!==void 0?Ue.length:0,ie=At.get($),mn=p.state.lights;if(st===!0&&(ft===!0||A!==w)){const Ke=A===w&&$.id===y;Ct.setState($,A,Ke)}let be=!1;$.version===ie.__version?(ie.needsLights&&ie.lightsStateVersion!==mn.state.version||ie.outputColorSpace!==$t||X.isBatchedMesh&&ie.batching===!1||!X.isBatchedMesh&&ie.batching===!0||X.isBatchedMesh&&ie.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&ie.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&ie.instancing===!1||!X.isInstancedMesh&&ie.instancing===!0||X.isSkinnedMesh&&ie.skinning===!1||!X.isSkinnedMesh&&ie.skinning===!0||X.isInstancedMesh&&ie.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&ie.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&ie.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&ie.instancingMorph===!1&&X.morphTexture!==null||ie.envMap!==Xt||$.fog===!0&&ie.fog!==St||ie.numClippingPlanes!==void 0&&(ie.numClippingPlanes!==Ct.numPlanes||ie.numIntersection!==Ct.numIntersection)||ie.vertexAlphas!==qt||ie.vertexTangents!==oe||ie.morphTargets!==Wt||ie.morphNormals!==pe||ie.morphColors!==we||ie.toneMapping!==_e||ie.morphTargetsCount!==ue)&&(be=!0):(be=!0,ie.__version=$.version);let dn=ie.currentProgram;be===!0&&(dn=Ut($,V,X));let Je=!1,Be=!1,Ne=!1;const Se=dn.getUniforms(),tn=ie.uniforms;if(vt.useProgram(dn.program)&&(Je=!0,Be=!0,Ne=!0),$.id!==y&&(y=$.id,Be=!0),Je||w!==A){vt.buffers.depth.getReversed()?(pt.copy(A.projectionMatrix),ju(pt),$u(pt),Se.setValue(I,"projectionMatrix",pt)):Se.setValue(I,"projectionMatrix",A.projectionMatrix),Se.setValue(I,"viewMatrix",A.matrixWorldInverse);const He=Se.map.cameraPosition;He!==void 0&&He.setValue(I,gt.setFromMatrixPosition(A.matrixWorld)),Pt.logarithmicDepthBuffer&&Se.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Se.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),w!==A&&(w=A,Be=!0,Ne=!0)}if(X.isSkinnedMesh){Se.setOptional(I,X,"bindMatrix"),Se.setOptional(I,X,"bindMatrixInverse");const Ke=X.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),Se.setValue(I,"boneTexture",Ke.boneTexture,L))}X.isBatchedMesh&&(Se.setOptional(I,X,"batchingTexture"),Se.setValue(I,"batchingTexture",X._matricesTexture,L),Se.setOptional(I,X,"batchingIdTexture"),Se.setValue(I,"batchingIdTexture",X._indirectTexture,L),Se.setOptional(I,X,"batchingColorTexture"),X._colorsTexture!==null&&Se.setValue(I,"batchingColorTexture",X._colorsTexture,L));const Sn=J.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&ae.update(X,J,dn),(Be||ie.receiveShadow!==X.receiveShadow)&&(ie.receiveShadow=X.receiveShadow,Se.setValue(I,"receiveShadow",X.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(tn.envMap.value=Xt,tn.flipEnvMap.value=Xt.isCubeTexture&&Xt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&V.environment!==null&&(tn.envMapIntensity.value=V.environmentIntensity),Be&&(Se.setValue(I,"toneMappingExposure",_.toneMappingExposure),ie.needsLights&&Yt(tn,Ne),St&&$.fog===!0&&yt.refreshFogUniforms(tn,St),yt.refreshMaterialUniforms(tn,$,N,Z,p.state.transmissionRenderTarget[A.id]),er.upload(I,zt(ie),tn,L)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(er.upload(I,zt(ie),tn,L),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Se.setValue(I,"center",X.center),Se.setValue(I,"modelViewMatrix",X.modelViewMatrix),Se.setValue(I,"normalMatrix",X.normalMatrix),Se.setValue(I,"modelMatrix",X.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Ke=$.uniformsGroups;for(let He=0,Nn=Ke.length;He<Nn;He++){const Os=Ke[He];q.update(Os,dn),q.bind(Os,dn)}}return dn}function Yt(A,V){A.ambientLightColor.needsUpdate=V,A.lightProbe.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function Qt(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,V,J){At.get(A.texture).__webglTexture=V,At.get(A.depthTexture).__webglTexture=J;const $=At.get(A);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=J===void 0,$.__autoAllocateDepthBuffer||ut.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,V){const J=At.get(A);J.__webglFramebuffer=V,J.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(A,V=0,J=0){C=A,T=V,P=J;let $=!0,X=null,St=!1,Nt=!1;if(A){const Xt=At.get(A);if(Xt.__useDefaultFramebuffer!==void 0)vt.bindFramebuffer(I.FRAMEBUFFER,null),$=!1;else if(Xt.__webglFramebuffer===void 0)L.setupRenderTarget(A);else if(Xt.__hasExternalTextures)L.rebindTextures(A,At.get(A.texture).__webglTexture,At.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Wt=A.depthTexture;if(Xt.__boundDepthTexture!==Wt){if(Wt!==null&&At.has(Wt)&&(A.width!==Wt.image.width||A.height!==Wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(A)}}const qt=A.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Nt=!0);const oe=At.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(oe[V])?X=oe[V][J]:X=oe[V],St=!0):A.samples>0&&L.useMultisampledRTT(A)===!1?X=At.get(A).__webglMultisampledFramebuffer:Array.isArray(oe)?X=oe[J]:X=oe,b.copy(A.viewport),D.copy(A.scissor),z=A.scissorTest}else b.copy(Et).multiplyScalar(N).floor(),D.copy(Lt).multiplyScalar(N).floor(),z=Jt;if(vt.bindFramebuffer(I.FRAMEBUFFER,X)&&$&&vt.drawBuffers(A,X),vt.viewport(b),vt.scissor(D),vt.setScissorTest(z),St){const Xt=At.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+V,Xt.__webglTexture,J)}else if(Nt){const Xt=At.get(A.texture),qt=V||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Xt.__webglTexture,J||0,qt)}y=-1},this.readRenderTargetPixels=function(A,V,J,$,X,St,Nt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $t=At.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Nt!==void 0&&($t=$t[Nt]),$t){vt.bindFramebuffer(I.FRAMEBUFFER,$t);try{const Xt=A.texture,qt=Xt.format,oe=Xt.type;if(!Pt.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pt.textureTypeReadable(oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-$&&J>=0&&J<=A.height-X&&I.readPixels(V,J,$,X,ce.convert(qt),ce.convert(oe),St)}finally{const Xt=C!==null?At.get(C).__webglFramebuffer:null;vt.bindFramebuffer(I.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(A,V,J,$,X,St,Nt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $t=At.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Nt!==void 0&&($t=$t[Nt]),$t){const Xt=A.texture,qt=Xt.format,oe=Xt.type;if(!Pt.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pt.textureTypeReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=A.width-$&&J>=0&&J<=A.height-X){vt.bindFramebuffer(I.FRAMEBUFFER,$t);const Wt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Wt),I.bufferData(I.PIXEL_PACK_BUFFER,St.byteLength,I.STREAM_READ),I.readPixels(V,J,$,X,ce.convert(qt),ce.convert(oe),0);const pe=C!==null?At.get(C).__webglFramebuffer:null;vt.bindFramebuffer(I.FRAMEBUFFER,pe);const we=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Ku(I,we,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Wt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,St),I.deleteBuffer(Wt),I.deleteSync(we),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,V=null,J=0){A.isTexture!==!0&&(Js("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,A=arguments[1]);const $=Math.pow(2,-J),X=Math.floor(A.image.width*$),St=Math.floor(A.image.height*$),Nt=V!==null?V.x:0,$t=V!==null?V.y:0;L.setTexture2D(A,0),I.copyTexSubImage2D(I.TEXTURE_2D,J,0,0,Nt,$t,X,St),vt.unbindTexture()},this.copyTextureToTexture=function(A,V,J=null,$=null,X=0){A.isTexture!==!0&&(Js("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,A=arguments[1],V=arguments[2],X=arguments[3]||0,J=null);let St,Nt,$t,Xt,qt,oe,Wt,pe,we;const _e=A.isCompressedTexture?A.mipmaps[X]:A.image;J!==null?(St=J.max.x-J.min.x,Nt=J.max.y-J.min.y,$t=J.isBox3?J.max.z-J.min.z:1,Xt=J.min.x,qt=J.min.y,oe=J.isBox3?J.min.z:0):(St=_e.width,Nt=_e.height,$t=_e.depth||1,Xt=0,qt=0,oe=0),$!==null?(Wt=$.x,pe=$.y,we=$.z):(Wt=0,pe=0,we=0);const Ue=ce.convert(V.format),ue=ce.convert(V.type);let ie;V.isData3DTexture?(L.setTexture3D(V,0),ie=I.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(L.setTexture2DArray(V,0),ie=I.TEXTURE_2D_ARRAY):(L.setTexture2D(V,0),ie=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,V.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,V.unpackAlignment);const mn=I.getParameter(I.UNPACK_ROW_LENGTH),be=I.getParameter(I.UNPACK_IMAGE_HEIGHT),dn=I.getParameter(I.UNPACK_SKIP_PIXELS),Je=I.getParameter(I.UNPACK_SKIP_ROWS),Be=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,_e.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,_e.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Xt),I.pixelStorei(I.UNPACK_SKIP_ROWS,qt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,oe);const Ne=A.isDataArrayTexture||A.isData3DTexture,Se=V.isDataArrayTexture||V.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){const tn=At.get(A),Sn=At.get(V),Ke=At.get(tn.__renderTarget),He=At.get(Sn.__renderTarget);vt.bindFramebuffer(I.READ_FRAMEBUFFER,Ke.__webglFramebuffer),vt.bindFramebuffer(I.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let Nn=0;Nn<$t;Nn++)Ne&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,At.get(A).__webglTexture,X,oe+Nn),A.isDepthTexture?(Se&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,At.get(V).__webglTexture,X,we+Nn),I.blitFramebuffer(Xt,qt,St,Nt,Wt,pe,St,Nt,I.DEPTH_BUFFER_BIT,I.NEAREST)):Se?I.copyTexSubImage3D(ie,X,Wt,pe,we+Nn,Xt,qt,St,Nt):I.copyTexSubImage2D(ie,X,Wt,pe,we+Nn,Xt,qt,St,Nt);vt.bindFramebuffer(I.READ_FRAMEBUFFER,null),vt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Se?A.isDataTexture||A.isData3DTexture?I.texSubImage3D(ie,X,Wt,pe,we,St,Nt,$t,Ue,ue,_e.data):V.isCompressedArrayTexture?I.compressedTexSubImage3D(ie,X,Wt,pe,we,St,Nt,$t,Ue,_e.data):I.texSubImage3D(ie,X,Wt,pe,we,St,Nt,$t,Ue,ue,_e):A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,X,Wt,pe,St,Nt,Ue,ue,_e.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,X,Wt,pe,_e.width,_e.height,Ue,_e.data):I.texSubImage2D(I.TEXTURE_2D,X,Wt,pe,St,Nt,Ue,ue,_e);I.pixelStorei(I.UNPACK_ROW_LENGTH,mn),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,be),I.pixelStorei(I.UNPACK_SKIP_PIXELS,dn),I.pixelStorei(I.UNPACK_SKIP_ROWS,Je),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Be),X===0&&V.generateMipmaps&&I.generateMipmap(ie),vt.unbindTexture()},this.copyTextureToTexture3D=function(A,V,J=null,$=null,X=0){return A.isTexture!==!0&&(Js("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,$=arguments[1]||null,A=arguments[2],V=arguments[3],X=arguments[4]||0),Js('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,V,J,$,X)},this.initRenderTarget=function(A){At.get(A).__webglFramebuffer===void 0&&L.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?L.setTextureCube(A,0):A.isData3DTexture?L.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?L.setTexture2DArray(A,0):L.setTexture2D(A,0),vt.unbindTexture()},this.resetState=function(){T=0,P=0,C=null,vt.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Te._getDrawingBufferColorSpace(t),e.unpackColorSpace=Te._getUnpackColorSpace()}}class ur{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ge(t),this.density=e}clone(){return new ur(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class zh extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class lg{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Xa,this.updateRanges=[],this.version=0,this.uuid=ii()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ln=new G;class sr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Le(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Bn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Bn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Bn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Bn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),s=Le(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),s=Le(s,this.array),o=Le(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new Qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new sr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Uh extends Ds{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let cs;const Gs=new G,ls=new G,hs=new G,us=new mt,Vs=new mt,Nh=new Re,Bo=new G,Ws=new G,ko=new G,Tl=new mt,Jr=new mt,Al=new mt;class hg extends ke{constructor(t=new Uh){if(super(),this.isSprite=!0,this.type="Sprite",cs===void 0){cs=new Pe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new lg(e,5);cs.setIndex([0,1,2,0,2,3]),cs.setAttribute("position",new sr(n,3,0,!1)),cs.setAttribute("uv",new sr(n,2,3,!1))}this.geometry=cs,this.material=t,this.center=new mt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ls.setFromMatrixScale(this.matrixWorld),Nh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),hs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ls.multiplyScalar(-hs.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;Ho(Bo.set(-.5,-.5,0),hs,r,ls,s,o),Ho(Ws.set(.5,-.5,0),hs,r,ls,s,o),Ho(ko.set(.5,.5,0),hs,r,ls,s,o),Tl.set(0,0),Jr.set(1,0),Al.set(1,1);let a=t.ray.intersectTriangle(Bo,Ws,ko,!1,Gs);if(a===null&&(Ho(Ws.set(-.5,.5,0),hs,r,ls,s,o),Jr.set(0,1),a=t.ray.intersectTriangle(Bo,ko,Ws,!1,Gs),a===null))return;const c=t.ray.origin.distanceTo(Gs);c<t.near||c>t.far||e.push({distance:c,point:Gs.clone(),uv:An.getInterpolation(Gs,Bo,Ws,ko,Tl,Jr,Al,new mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ho(i,t,e,n,s,o){us.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Vs.x=o*us.x-s*us.y,Vs.y=s*us.x+o*us.y):Vs.copy(us),i.copy(t),i.x+=Vs.x,i.y+=Vs.y,i.applyMatrix4(Nh)}class ug extends cn{constructor(t=null,e=1,n=1,s,o,r,a,c,l=Mn,h=Mn,u,f){super(null,r,a,c,l,h,s,o,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Cl extends Qe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ds=new Re,Rl=new Re,Go=[],Pl=new Yi,dg=new Re,Xs=new S,Ys=new mo;class fs extends S{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Cl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,dg)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Yi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ds),Pl.copy(t.boundingBox).applyMatrix4(ds),this.boundingBox.union(Pl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new mo),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ds),Ys.copy(t.boundingSphere).applyMatrix4(ds),this.boundingSphere.union(Ys)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Xs.geometry=this.geometry,Xs.material=this.material,Xs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ys.copy(this.boundingSphere),Ys.applyMatrix4(n),t.ray.intersectsSphere(Ys)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,ds),Rl.multiplyMatrices(n,ds),Xs.matrixWorld=Rl,Xs.raycast(t,Go);for(let r=0,a=Go.length;r<a;r++){const c=Go[r];c.instanceId=o,c.object=this,e.push(c)}Go.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Cl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ug(new Float32Array(s*this.count),s,this.count,lc,Gn));const o=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=s*t;o[c]=a,o.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class en extends cn{constructor(t,e,n,s,o,r,a,c,l){super(t,e,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class qn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);const h=n[s],f=n[s+1]-h,d=(r-h)/f;return(s+d)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new mt:new G);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new G,s=[],o=[],r=[],a=new G,c=new Re;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new G)}o[0]=new G,r[0]=new G;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let d=1;d<=t;d++){if(o[d]=o[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(nn(s[d-1].dot(s[d]),-1,1));o[d].applyMatrix4(c.makeRotationAxis(a,g))}r[d].crossVectors(s[d],o[d])}if(e===!0){let d=Math.acos(nn(o[0].dot(o[t]),-1,1));d/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(d=-d);for(let g=1;g<=t;g++)o[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class gc extends qn{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new mt){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class fg extends gc{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function xc(){let i=0,t=0,e=0,n=0;function s(o,r,a,c){i=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,h,u){let f=(r-o)/l-(a-o)/(l+h)+(a-r)/h,d=(a-r)/h-(c-r)/(h+u)+(c-a)/u;f*=h,d*=h,s(r,a,f,d)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const Vo=new G,Kr=new xc,jr=new xc,$r=new xc;class pg extends qn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new G){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%o]:(Vo.subVectors(s[0],s[1]).add(s[0]),l=Vo);const u=s[a%o],f=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(Vo.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=Vo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Kr.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,m),jr.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,m),$r.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Kr.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),jr.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),$r.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Kr.calc(c),jr.calc(c),$r.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new G().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Il(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*i+e}function mg(i,t){const e=1-i;return e*e*t}function gg(i,t){return 2*(1-i)*i*t}function xg(i,t){return i*i*t}function $s(i,t,e,n){return mg(i,t)+gg(i,e)+xg(i,n)}function _g(i,t){const e=1-i;return e*e*e*t}function vg(i,t){const e=1-i;return 3*e*e*i*t}function Mg(i,t){return 3*(1-i)*i*i*t}function wg(i,t){return i*i*i*t}function Qs(i,t,e,n,s){return _g(i,t)+vg(i,e)+Mg(i,n)+wg(i,s)}class Oh extends qn{constructor(t=new mt,e=new mt,n=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new mt){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Qs(t,s.x,o.x,r.x,a.x),Qs(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class yg extends qn{constructor(t=new G,e=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new G){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Qs(t,s.x,o.x,r.x,a.x),Qs(t,s.y,o.y,r.y,a.y),Qs(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Fh extends qn{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sg extends qn{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bh extends qn{constructor(t=new mt,e=new mt,n=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set($s(t,s.x,o.x,r.x),$s(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Eg extends qn{constructor(t=new G,e=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new G){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set($s(t,s.x,o.x,r.x),$s(t,s.y,o.y,r.y),$s(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class kh extends qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],h=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return n.set(Il(a,c.x,l.x,h.x,u.x),Il(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new mt().fromArray(s))}return this}}var Za=Object.freeze({__proto__:null,ArcCurve:fg,CatmullRomCurve3:pg,CubicBezierCurve:Oh,CubicBezierCurve3:yg,EllipseCurve:gc,LineCurve:Fh,LineCurve3:Sg,QuadraticBezierCurve:Bh,QuadraticBezierCurve3:Eg,SplineCurve:kh});class bg extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Za[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Za[s.type]().fromJSON(s))}return this}}class Ja extends bg{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Fh(this.currentPoint.clone(),new mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new Bh(this.currentPoint.clone(),new mt(t,e),new mt(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new Oh(this.currentPoint.clone(),new mt(t,e),new mt(n,s),new mt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new kh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,o,r,a,c),this}absellipse(t,e,n,s,o,r,a,c){const l=new gc(t,e,n,s,o,r,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class _i extends Pe{constructor(t=[new mt(0,-.5),new mt(.5,0),new mt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=nn(s,0,Math.PI*2);const o=[],r=[],a=[],c=[],l=[],h=1/e,u=new G,f=new mt,d=new G,g=new G,x=new G;let m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(g)}for(let v=0;v<=e;v++){const M=n+v*h*s,_=Math.sin(M),R=Math.cos(M);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*_,u.y=t[T].y,u.z=t[T].x*R,r.push(u.x,u.y,u.z),f.x=v/e,f.y=T/(t.length-1),a.push(f.x,f.y);const P=c[3*T+0]*_,C=c[3*T+1],y=c[3*T+0]*R;l.push(P,C,y)}}for(let v=0;v<e;v++)for(let M=0;M<t.length-1;M++){const _=M+v*t.length,R=_,T=_+t.length,P=_+t.length+1,C=_+1;o.push(R,T,C),o.push(P,C,T)}this.setIndex(o),this.setAttribute("position",new le(r,3)),this.setAttribute("uv",new le(a,2)),this.setAttribute("normal",new le(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _i(t.points,t.segments,t.phiStart,t.phiLength)}}class fn extends _i{constructor(t=1,e=1,n=4,s=8){const o=new Ja;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new fn(t.radius,t.length,t.capSegments,t.radialSegments)}}class dr extends Pe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new G,h=new mt;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),r.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(r[f]/t+1)/2,h.y=(r[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new le(r,3)),this.setAttribute("normal",new le(a,3)),this.setAttribute("uv",new le(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Gt extends Pe{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const h=[],u=[],f=[],d=[];let g=0;const x=[],m=n/2;let p=0;v(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(f,3)),this.setAttribute("uv",new le(d,2));function v(){const _=new G,R=new G;let T=0;const P=(e-t)/n;for(let C=0;C<=o;C++){const y=[],w=C/o,b=w*(e-t)+t;for(let D=0;D<=s;D++){const z=D/s,F=z*c+a,U=Math.sin(F),k=Math.cos(F);R.x=b*U,R.y=-w*n+m,R.z=b*k,u.push(R.x,R.y,R.z),_.set(U,P,k).normalize(),f.push(_.x,_.y,_.z),d.push(z,1-w),y.push(g++)}x.push(y)}for(let C=0;C<s;C++)for(let y=0;y<o;y++){const w=x[y][C],b=x[y+1][C],D=x[y+1][C+1],z=x[y][C+1];(t>0||y!==0)&&(h.push(w,b,z),T+=3),(e>0||y!==o-1)&&(h.push(b,D,z),T+=3)}l.addGroup(p,T,0),p+=T}function M(_){const R=g,T=new mt,P=new G;let C=0;const y=_===!0?t:e,w=_===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*w,0),f.push(0,w,0),d.push(.5,.5),g++;const b=g;for(let D=0;D<=s;D++){const F=D/s*c+a,U=Math.cos(F),k=Math.sin(F);P.x=y*k,P.y=m*w,P.z=y*U,u.push(P.x,P.y,P.z),f.push(0,w,0),T.x=U*.5+.5,T.y=k*.5*w+.5,d.push(T.x,T.y),g++}for(let D=0;D<s;D++){const z=R+D,F=b+D;_===!0?h.push(F,F+1,z):h.push(F+1,F,z),C+=3}l.addGroup(p,C,_===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ai extends Gt{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new ai(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class _c extends Pe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),l(n),h(),this.setAttribute("position",new le(o,3)),this.setAttribute("normal",new le(o.slice(),3)),this.setAttribute("uv",new le(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const M=new G,_=new G,R=new G;for(let T=0;T<e.length;T+=3)d(e[T+0],M),d(e[T+1],_),d(e[T+2],R),c(M,_,R,v)}function c(v,M,_,R){const T=R+1,P=[];for(let C=0;C<=T;C++){P[C]=[];const y=v.clone().lerp(_,C/T),w=M.clone().lerp(_,C/T),b=T-C;for(let D=0;D<=b;D++)D===0&&C===T?P[C][D]=y:P[C][D]=y.clone().lerp(w,D/b)}for(let C=0;C<T;C++)for(let y=0;y<2*(T-C)-1;y++){const w=Math.floor(y/2);y%2===0?(f(P[C][w+1]),f(P[C+1][w]),f(P[C][w])):(f(P[C][w+1]),f(P[C+1][w+1]),f(P[C+1][w]))}}function l(v){const M=new G;for(let _=0;_<o.length;_+=3)M.x=o[_+0],M.y=o[_+1],M.z=o[_+2],M.normalize().multiplyScalar(v),o[_+0]=M.x,o[_+1]=M.y,o[_+2]=M.z}function h(){const v=new G;for(let M=0;M<o.length;M+=3){v.x=o[M+0],v.y=o[M+1],v.z=o[M+2];const _=m(v)/2/Math.PI+.5,R=p(v)/Math.PI+.5;r.push(_,1-R)}g(),u()}function u(){for(let v=0;v<r.length;v+=6){const M=r[v+0],_=r[v+2],R=r[v+4],T=Math.max(M,_,R),P=Math.min(M,_,R);T>.9&&P<.1&&(M<.2&&(r[v+0]+=1),_<.2&&(r[v+2]+=1),R<.2&&(r[v+4]+=1))}}function f(v){o.push(v.x,v.y,v.z)}function d(v,M){const _=v*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function g(){const v=new G,M=new G,_=new G,R=new G,T=new mt,P=new mt,C=new mt;for(let y=0,w=0;y<o.length;y+=9,w+=6){v.set(o[y+0],o[y+1],o[y+2]),M.set(o[y+3],o[y+4],o[y+5]),_.set(o[y+6],o[y+7],o[y+8]),T.set(r[w+0],r[w+1]),P.set(r[w+2],r[w+3]),C.set(r[w+4],r[w+5]),R.copy(v).add(M).add(_).divideScalar(3);const b=m(R);x(T,w+0,v,b),x(P,w+2,M,b),x(C,w+4,_,b)}}function x(v,M,_,R){R<0&&v.x===1&&(r[M]=v.x-1),_.x===0&&_.z===0&&(r[M]=R/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _c(t.vertices,t.indices,t.radius,t.details)}}class Vi extends _c{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Vi(t.radius,t.detail)}}class Yn extends Ja{constructor(t){super(t),this.uuid=ii(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Ja().fromJSON(s))}return this}}const Tg={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let o=Hh(i,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,c,l,h,u,f,d;if(n&&(o=Ig(i,t,o,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)u=i[g],f=i[g+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return so(o,r,e,a,c,d,0),r}};function Hh(i,t,e,n,s){let o,r;if(s===Gg(i,t,e,n)>0)for(o=t;o<e;o+=n)r=Ll(o,i[o],i[o+1],r);else for(o=e-n;o>=t;o-=n)r=Ll(o,i[o],i[o+1],r);return r&&fr(r,r.next)&&(ro(r),r=r.next),r}function Wi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(fr(e,e.next)||Fe(e.prev,e,e.next)===0)){if(ro(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function so(i,t,e,n,s,o,r){if(!i)return;!r&&o&&Ng(i,n,s,o);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,o?Cg(i,n,s,o):Ag(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),ro(i),i=l.next,a=l.next;continue}if(i=l,i===a){r?r===1?(i=Rg(Wi(i),t,e),so(i,t,e,n,s,o,2)):r===2&&Pg(i,t,e,n,s,o):so(Wi(i),t,e,n,s,o,1);break}}}function Ag(i){const t=i.prev,e=i,n=i.next;if(Fe(t,e,n)>=0)return!1;const s=t.x,o=e.x,r=n.x,a=t.y,c=e.y,l=n.y,h=s<o?s<r?s:r:o<r?o:r,u=a<c?a<l?a:l:c<l?c:l,f=s>o?s>r?s:r:o>r?o:r,d=a>c?a>l?a:l:c>l?c:l;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&gs(s,a,o,c,r,l,g.x,g.y)&&Fe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Cg(i,t,e,n){const s=i.prev,o=i,r=i.next;if(Fe(s,o,r)>=0)return!1;const a=s.x,c=o.x,l=r.x,h=s.y,u=o.y,f=r.y,d=a<c?a<l?a:l:c<l?c:l,g=h<u?h<f?h:f:u<f?u:f,x=a>c?a>l?a:l:c>l?c:l,m=h>u?h>f?h:f:u>f?u:f,p=Ka(d,g,t,e,n),v=Ka(x,m,t,e,n);let M=i.prevZ,_=i.nextZ;for(;M&&M.z>=p&&_&&_.z<=v;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==r&&gs(a,h,c,u,l,f,M.x,M.y)&&Fe(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==r&&gs(a,h,c,u,l,f,_.x,_.y)&&Fe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==r&&gs(a,h,c,u,l,f,M.x,M.y)&&Fe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==r&&gs(a,h,c,u,l,f,_.x,_.y)&&Fe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Rg(i,t,e){let n=i;do{const s=n.prev,o=n.next.next;!fr(s,o)&&Gh(s,n,n.next,o)&&oo(s,o)&&oo(o,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(o.i/e|0),ro(n),ro(n.next),n=i=o),n=n.next}while(n!==i);return Wi(n)}function Pg(i,t,e,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Bg(r,a)){let c=Vh(r,a);r=Wi(r,r.next),c=Wi(c,c.next),so(r,t,e,n,s,o,0),so(c,t,e,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function Ig(i,t,e,n){const s=[];let o,r,a,c,l;for(o=0,r=t.length;o<r;o++)a=t[o]*n,c=o<r-1?t[o+1]*n:i.length,l=Hh(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Fg(l));for(s.sort(Lg),o=0;o<s.length;o++)e=Dg(s[o],e);return e}function Lg(i,t){return i.x-t.x}function Dg(i,t){const e=zg(i,t);if(!e)return t;const n=Vh(e,i);return Wi(n,n.next),Wi(e,e.next)}function zg(i,t){let e=t,n=-1/0,s;const o=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const f=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=o&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===o))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0,u;e=s;do o>=e.x&&e.x>=c&&o!==e.x&&gs(r<l?o:n,r,c,l,r<l?n:o,r,e.x,e.y)&&(u=Math.abs(r-e.y)/(o-e.x),oo(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Ug(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function Ug(i,t){return Fe(i.prev,i,t.prev)<0&&Fe(t.next,i,i.next)<0}function Ng(i,t,e,n){let s=i;do s.z===0&&(s.z=Ka(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Og(s)}function Og(i){let t,e,n,s,o,r,a,c,l=1;do{for(e=i,i=null,o=null,r=0;e;){for(r++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;e=n}o.nextZ=null,l*=2}while(r>1);return i}function Ka(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Fg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function gs(i,t,e,n,s,o,r,a){return(s-r)*(t-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(n-a)}function Bg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!kg(i,t)&&(oo(i,t)&&oo(t,i)&&Hg(i,t)&&(Fe(i.prev,i,t.prev)||Fe(i,t.prev,t))||fr(i,t)&&Fe(i.prev,i,i.next)>0&&Fe(t.prev,t,t.next)>0)}function Fe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function fr(i,t){return i.x===t.x&&i.y===t.y}function Gh(i,t,e,n){const s=Xo(Fe(i,t,e)),o=Xo(Fe(i,t,n)),r=Xo(Fe(e,n,i)),a=Xo(Fe(e,n,t));return!!(s!==o&&r!==a||s===0&&Wo(i,e,t)||o===0&&Wo(i,n,t)||r===0&&Wo(e,i,n)||a===0&&Wo(e,t,n))}function Wo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Xo(i){return i>0?1:i<0?-1:0}function kg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Gh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function oo(i,t){return Fe(i.prev,i,i.next)<0?Fe(i,t,i.next)>=0&&Fe(i,i.prev,t)>=0:Fe(i,t,i.prev)<0||Fe(i,i.next,t)<0}function Hg(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Vh(i,t){const e=new ja(i.i,i.x,i.y),n=new ja(t.i,t.x,t.y),s=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function Ll(i,t,e,n){const s=new ja(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ro(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ja(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Gg(i,t,e,n){let s=0;for(let o=t,r=e-n;o<e;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}class vi{static area(t){const e=t.length;let n=0;for(let s=e-1,o=0;o<e;s=o++)n+=t[s].x*t[o].y-t[o].x*t[s].y;return n*.5}static isClockWise(t){return vi.area(t)<0}static triangulateShape(t,e){const n=[],s=[],o=[];Dl(t),zl(n,t);let r=t.length;e.forEach(Dl);for(let c=0;c<e.length;c++)s.push(r),r+=e[c].length,zl(n,e[c]);const a=Tg.triangulate(n,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function Dl(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function zl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Ps extends Pe{constructor(t=new Yn([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new le(s,3)),this.setAttribute("uv",new le(o,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Vg;let M,_=!1,R,T,P,C;p&&(M=p.getSpacedPoints(h),_=!0,f=!1,R=p.computeFrenetFrames(h,!1),T=new G,P=new G,C=new G),f||(m=0,d=0,g=0,x=0);const y=a.extractPoints(l);let w=y.shape;const b=y.holes;if(!vi.isClockWise(w)){w=w.reverse();for(let H=0,K=b.length;H<K;H++){const I=b[H];vi.isClockWise(I)&&(b[H]=I.reverse())}}const z=vi.triangulateShape(w,b),F=w;for(let H=0,K=b.length;H<K;H++){const I=b[H];w=w.concat(I)}function U(H,K,I){return K||console.error("THREE.ExtrudeGeometry: vec does not exist"),H.clone().addScaledVector(K,I)}const k=w.length,Z=z.length;function N(H,K,I){let wt,ut,Pt;const vt=H.x-K.x,Vt=H.y-K.y,At=I.x-H.x,L=I.y-H.y,E=vt*vt+Vt*Vt,W=vt*L-Vt*At;if(Math.abs(W)>Number.EPSILON){const Q=Math.sqrt(E),ht=Math.sqrt(At*At+L*L),ot=K.x-Vt/Q,Dt=K.y+vt/Q,yt=I.x-L/ht,It=I.y+At/ht,he=((yt-ot)*L-(It-Dt)*At)/(vt*L-Vt*At);wt=ot+vt*he-H.x,ut=Dt+Vt*he-H.y;const Ct=wt*wt+ut*ut;if(Ct<=2)return new mt(wt,ut);Pt=Math.sqrt(Ct/2)}else{let Q=!1;vt>Number.EPSILON?At>Number.EPSILON&&(Q=!0):vt<-Number.EPSILON?At<-Number.EPSILON&&(Q=!0):Math.sign(Vt)===Math.sign(L)&&(Q=!0),Q?(wt=-Vt,ut=vt,Pt=Math.sqrt(E)):(wt=vt,ut=Vt,Pt=Math.sqrt(E/2))}return new mt(wt/Pt,ut/Pt)}const nt=[];for(let H=0,K=F.length,I=K-1,wt=H+1;H<K;H++,I++,wt++)I===K&&(I=0),wt===K&&(wt=0),nt[H]=N(F[H],F[I],F[wt]);const rt=[];let Et,Lt=nt.concat();for(let H=0,K=b.length;H<K;H++){const I=b[H];Et=[];for(let wt=0,ut=I.length,Pt=ut-1,vt=wt+1;wt<ut;wt++,Pt++,vt++)Pt===ut&&(Pt=0),vt===ut&&(vt=0),Et[wt]=N(I[wt],I[Pt],I[vt]);rt.push(Et),Lt=Lt.concat(Et)}for(let H=0;H<m;H++){const K=H/m,I=d*Math.cos(K*Math.PI/2),wt=g*Math.sin(K*Math.PI/2)+x;for(let ut=0,Pt=F.length;ut<Pt;ut++){const vt=U(F[ut],nt[ut],wt);pt(vt.x,vt.y,-I)}for(let ut=0,Pt=b.length;ut<Pt;ut++){const vt=b[ut];Et=rt[ut];for(let Vt=0,At=vt.length;Vt<At;Vt++){const L=U(vt[Vt],Et[Vt],wt);pt(L.x,L.y,-I)}}}const Jt=g+x;for(let H=0;H<k;H++){const K=f?U(w[H],Lt[H],Jt):w[H];_?(P.copy(R.normals[0]).multiplyScalar(K.x),T.copy(R.binormals[0]).multiplyScalar(K.y),C.copy(M[0]).add(P).add(T),pt(C.x,C.y,C.z)):pt(K.x,K.y,0)}for(let H=1;H<=h;H++)for(let K=0;K<k;K++){const I=f?U(w[K],Lt[K],Jt):w[K];_?(P.copy(R.normals[H]).multiplyScalar(I.x),T.copy(R.binormals[H]).multiplyScalar(I.y),C.copy(M[H]).add(P).add(T),pt(C.x,C.y,C.z)):pt(I.x,I.y,u/h*H)}for(let H=m-1;H>=0;H--){const K=H/m,I=d*Math.cos(K*Math.PI/2),wt=g*Math.sin(K*Math.PI/2)+x;for(let ut=0,Pt=F.length;ut<Pt;ut++){const vt=U(F[ut],nt[ut],wt);pt(vt.x,vt.y,u+I)}for(let ut=0,Pt=b.length;ut<Pt;ut++){const vt=b[ut];Et=rt[ut];for(let Vt=0,At=vt.length;Vt<At;Vt++){const L=U(vt[Vt],Et[Vt],wt);_?pt(L.x,L.y+M[h-1].y,M[h-1].x+I):pt(L.x,L.y,u+I)}}}tt(),st();function tt(){const H=s.length/3;if(f){let K=0,I=k*K;for(let wt=0;wt<Z;wt++){const ut=z[wt];at(ut[2]+I,ut[1]+I,ut[0]+I)}K=h+m*2,I=k*K;for(let wt=0;wt<Z;wt++){const ut=z[wt];at(ut[0]+I,ut[1]+I,ut[2]+I)}}else{for(let K=0;K<Z;K++){const I=z[K];at(I[2],I[1],I[0])}for(let K=0;K<Z;K++){const I=z[K];at(I[0]+k*h,I[1]+k*h,I[2]+k*h)}}n.addGroup(H,s.length/3-H,0)}function st(){const H=s.length/3;let K=0;ft(F,K),K+=F.length;for(let I=0,wt=b.length;I<wt;I++){const ut=b[I];ft(ut,K),K+=ut.length}n.addGroup(H,s.length/3-H,1)}function ft(H,K){let I=H.length;for(;--I>=0;){const wt=I;let ut=I-1;ut<0&&(ut=H.length-1);for(let Pt=0,vt=h+m*2;Pt<vt;Pt++){const Vt=k*Pt,At=k*(Pt+1),L=K+wt+Vt,E=K+ut+Vt,W=K+ut+At,Q=K+wt+At;gt(L,E,W,Q)}}}function pt(H,K,I){c.push(H),c.push(K),c.push(I)}function at(H,K,I){xt(H),xt(K),xt(I);const wt=s.length/3,ut=v.generateTopUV(n,s,wt-3,wt-2,wt-1);Rt(ut[0]),Rt(ut[1]),Rt(ut[2])}function gt(H,K,I,wt){xt(H),xt(K),xt(wt),xt(K),xt(I),xt(wt);const ut=s.length/3,Pt=v.generateSideWallUV(n,s,ut-6,ut-3,ut-2,ut-1);Rt(Pt[0]),Rt(Pt[1]),Rt(Pt[3]),Rt(Pt[1]),Rt(Pt[2]),Rt(Pt[3])}function xt(H){s.push(c[H*3+0]),s.push(c[H*3+1]),s.push(c[H*3+2])}function Rt(H){o.push(H.x),o.push(H.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Wg(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Za[s.type]().fromJSON(s)),new Ps(n,t.options)}}const Vg={generateTopUV:function(i,t,e,n,s){const o=t[e*3],r=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new mt(o,r),new mt(a,c),new mt(l,h)]},generateSideWallUV:function(i,t,e,n,s,o){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],x=t[o*3],m=t[o*3+1],p=t[o*3+2];return Math.abs(a-h)<Math.abs(r-l)?[new mt(r,1-c),new mt(l,1-u),new mt(f,1-g),new mt(x,1-p)]:[new mt(a,1-c),new mt(h,1-u),new mt(d,1-g),new mt(m,1-p)]}};function Wg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const o=i[n];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class vc extends Pe{constructor(t=.5,e=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let u=t;const f=(e-t)/s,d=new G,g=new mt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){const p=o+m/n*r;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){const m=x*(n+1);for(let p=0;p<n;p++){const v=p+m,M=v,_=v+n+1,R=v+n+2,T=v+1;a.push(M,_,T),a.push(_,R,T)}}this.setIndex(a),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(l,3)),this.setAttribute("uv",new le(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vc(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class qi extends Pe{constructor(t=new Yn([new mt(0,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],o=[],r=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new le(s,3)),this.setAttribute("normal",new le(o,3)),this.setAttribute("uv",new le(r,2));function l(h){const u=s.length/3,f=h.extractPoints(e);let d=f.shape;const g=f.holes;vi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){const v=g[m];vi.isClockWise(v)===!0&&(g[m]=v.reverse())}const x=vi.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){const v=g[m];d=d.concat(v)}for(let m=0,p=d.length;m<p;m++){const v=d[m];s.push(v.x,v.y,0),o.push(0,0,1),r.push(v.x,v.y)}for(let m=0,p=x.length;m<p;m++){const v=x[m],M=v[0]+u,_=v[1]+u,R=v[2]+u;n.push(M,_,R),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Xg(e,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const r=e[t.shapes[s]];n.push(r)}return new qi(n,t.curveSegments)}}function Xg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Ve extends Pe{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const h=[],u=new G,f=new G,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){const v=[],M=p/n;let _=0;p===0&&r===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let R=0;R<=e;R++){const T=R/e;u.x=-t*Math.cos(s+T*o)*Math.sin(r+M*a),u.y=t*Math.cos(r+M*a),u.z=t*Math.sin(s+T*o)*Math.sin(r+M*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(T+_,1-M),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){const M=h[p][v+1],_=h[p][v],R=h[p+1][v],T=h[p+1][v+1];(p!==0||r>0)&&d.push(M,_,T),(p!==n-1||c<Math.PI)&&d.push(_,R,T)}this.setIndex(d),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(x,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ve(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class zn extends Pe{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],c=[],l=[],h=new G,u=new G,f=new G;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const x=g/s*o,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,v=(s+1)*d+g;r.push(x,m,v),r.push(m,p,v)}this.setIndex(r),this.setAttribute("position",new le(a,3)),this.setAttribute("normal",new le(c,3)),this.setAttribute("uv",new le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Y extends Ds{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mh,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Mc extends ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Wh extends Mc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ge(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Qr=new Re,Ul=new G,Nl=new G;class Xh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.map=null,this.mapPass=null,this.matrix=new Re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pc,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ul.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ul),Nl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nl),e.updateMatrixWorld(),Qr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Qr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ol=new Re,qs=new G,ta=new G;class Yg extends Xh{constructor(){super(new _n(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new mt(4,2),this._viewportCount=6,this._viewports=[new ze(2,1,1,1),new ze(0,1,1,1),new ze(3,1,1,1),new ze(1,1,1,1),new ze(3,0,1,1),new ze(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),qs.setFromMatrixPosition(t.matrixWorld),n.position.copy(qs),ta.copy(n.position),ta.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ta),n.updateMatrixWorld(),s.makeTranslation(-qs.x,-qs.y,-qs.z),Ol.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ol)}}class or extends Mc{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Yg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class qg extends Xh{constructor(){super(new Ch(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Yh extends Mc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new qg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Zg{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Fl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Fl();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Fl(){return performance.now()}const Bl=new Re;class qh{constructor(t,e,n=0,s=1/0){this.ray=new Mh(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new fc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Bl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bl),this}intersectObject(t,e=!0,n=[]){return $a(t,this,n,e),n.sort(kl),n}intersectObjects(t,e=!0,n=[]){for(let s=0,o=t.length;s<o;s++)$a(t[s],this,n,e);return n.sort(kl),n}}function kl(i,t){return i.distance-t.distance}function $a(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const o=i.children;for(let r=0,a=o.length;r<a;r++)$a(o[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:oc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=oc);const Zh=15.8905,wc=49.0945,rr=6378137,ao=Math.PI/180,Jh=Math.cos(wc*ao);function We(i,t){const e=(i-Zh)*ao*rr*Jh,n=-(t-wc)*ao*rr;return{x:e,z:n}}function Kh(i,t){const e=Zh+i/(ao*rr*Jh),n=wc-t/(ao*rr);return{lon:e,lat:n}}function Yo(i){let t=1/0,e=-1/0,n=1/0,s=-1/0,o=0,r=0;for(const c of i)c.x<t&&(t=c.x),c.x>e&&(e=c.x),c.z<n&&(n=c.z),c.z>s&&(s=c.z),o+=c.x,r+=c.z;const a=i.length||1;return{minX:t,maxX:e,minZ:n,maxZ:s,width:e-t,depth:s-n,centerX:o/a,centerZ:r/a}}function Hl(i){if(!i||i.length<3)return{centerX:0,centerZ:0,length:10,thickness:10,angle:0};let t=1/0,e=null;for(let n=0;n<i.length;n++){const s=i[n],o=i[(n+1)%i.length],r=o.x-s.x,a=o.z-s.z,c=Math.hypot(r,a);if(c<.2)continue;const l=r/c,h=a/c,u=-h,f=l;let d=1/0,g=-1/0,x=1/0,m=-1/0;for(const _ of i){const R=_.x*l+_.z*h,T=_.x*u+_.z*f;R<d&&(d=R),R>g&&(g=R),T<x&&(x=T),T>m&&(m=T)}const p=g-d,v=m-x,M=p*v;if(M<t){t=M;const _=(d+g)/2,R=(x+m)/2,T=_*l+R*u,P=_*h+R*f,C=p>=v,y=C?p:v,w=C?v:p,b=C?l:u,z=Math.atan2(-(C?h:f),b);e={centerX:T,centerZ:P,length:y,thickness:w,angle:z}}}return e||{centerX:0,centerZ:0,length:10,thickness:10,angle:0}}const Gl=We(15.88279,49.10027);class Jg{constructor(){this.enabled=!0,this.grid=null,this.mesh=null,this.meshSize=0,this.meshSegments=0,this.meshHeights=null,this.bridges=[],this.waterways=[]}setWaterways(t){this.waterways=t||[],this.updateGeometry()}getWaterwayCarve(t,e){if(!this.waterways.length)return{depth:0,bankT:0};let n=0,s=0;for(let o=0;o<this.waterways.length;o++){const r=this.waterways[o];if(t<r.minX||t>r.maxX||e<r.minZ||e>r.maxZ)continue;let a=1/0;for(let l=0;l<r.segs.length;l++){const h=r.segs[l],u=t-h.ax,f=e-h.az,d=Math.max(0,Math.min(1,(u*h.dx+f*h.dz)/h.lenSq)),g=h.ax+d*h.dx,x=h.az+d*h.dz,m=(t-g)*(t-g)+(e-x)*(e-x);m<a&&(a=m)}const c=r.halfWidth+r.bankWidth;if(a<c*c){const l=Math.sqrt(a);let h=0;if(l<=r.halfWidth)h=1;else{const f=(l-r.halfWidth)/r.bankWidth;h=1-f*f*(3-2*f)}const u=h*r.depth;u>n&&(n=u),h>s&&(s=h)}}return{depth:n,bankT:s}}addBridgeSurface({ax:t,az:e,bx:n,bz:s,halfWidth:o,getHeightAtT:r}){const a=n-t,c=s-e,l=a*a+c*c;l<1e-4||this.bridges.push({ax:t,az:e,bx:n,bz:s,dx:a,dz:c,lenSq:l,len:Math.sqrt(l),halfWidth:o,getHeightAtT:r})}async loadOptionalDem(t="terrain.json"){const e=[t,"/"+t.replace(/^\/+/,""),"game/dist/"+t.replace(/^\/+/,""),"/game/dist/"+t.replace(/^\/+/,"")];for(const n of e)try{const s=await fetch(n);if(!s.ok)continue;const o=await s.json();if(!o||!Array.isArray(o.heights)||!o.cols||!o.rows)continue;const r=o.baseElevation??0,a=new Float32Array(o.heights.length);for(let c=0;c<o.heights.length;c++)a[c]=o.heights[c]-r;return this.grid={minX:o.minX,maxX:o.maxX,minZ:o.minZ,maxZ:o.maxZ,cols:o.cols,rows:o.rows,heights:a},!0}catch{}return!1}getHeight(t,e){if(!this.enabled)return 0;let n;if(this.grid)n=this.sampleGrid(t,e);else{const s=Math.abs((t-100)*.65+(e-40)*.76),o=Math.min(26,Math.pow(s/260,1.45)*9.5),r=Math.sin(t*.0032)*Math.cos(e*.0028)*3.8+Math.sin((t+e)*.0065)*1.4,a=Math.hypot(t,e),c=Math.min(1,Math.max(.15,(a-120)/350)),l=(t-Gl.x)**2+(e-Gl.z)**2,h=11*Math.exp(-l/200);n=(o+r)*c+h}return this.waterways.length&&(n-=this.getWaterwayCarve(t,e).depth),n}sampleGrid(t,e){const n=this.grid,s=Math.max(0,Math.min(1,(t-n.minX)/(n.maxX-n.minX))),o=Math.max(0,Math.min(1,(e-n.minZ)/(n.maxZ-n.minZ))),r=s*(n.cols-1),a=o*(n.rows-1),c=Math.floor(r),l=Math.floor(a),h=Math.min(n.cols-1,c+1),u=Math.min(n.rows-1,l+1),f=r-c,d=a-l,g=n.heights[l*n.cols+c],x=n.heights[l*n.cols+h],m=n.heights[u*n.cols+c],p=n.heights[u*n.cols+h],v=g*(1-f)+x*f,M=m*(1-f)+p*f;return v*(1-d)+M*d}_mapAxis(t,e){const n=Math.abs(t);return Math.sign(t)*(.18*n+.82*n*n)*e}_unmapAxis(t,e){const n=Math.min(1,Math.abs(t)/e),s=(-.18+Math.sqrt(.18*.18+4*.82*n))/(2*.82);return Math.sign(t)*s}createMesh(t=3600,e=128){const n=new Xn(t,t,e,e);n.rotateX(-Math.PI/2);const s=t*.5,o=n.attributes.position,r=e+1;for(let c=0;c<=e;c++){const l=c/e*2-1,h=this._mapAxis(l,s);for(let u=0;u<=e;u++){const f=u/e*2-1,d=this._mapAxis(f,s),g=c*r+u;o.setX(g,d),o.setZ(g,h)}}this.geometry=n,this.meshSize=t,this.meshSegments=e,this.meshHeights=new Float32Array((e+1)*(e+1)),this.updateGeometry();const a=new Y({vertexColors:!0,roughness:.92,metalness:.02});return this.mesh=new S(n,a),this.mesh.receiveShadow=!0,this.mesh}getSurfaceHeight(t,e){if(!this.enabled)return 0;let n;if(!this.meshHeights||!this.meshSegments||!this.meshSize)n=this.getHeight(t,e);else{const s=this.meshSize*.5,o=this.meshSegments;if(Math.abs(t)>=s||Math.abs(e)>=s)n=this.getHeight(t,e);else{const r=(this._unmapAxis(t,s)+1)*.5*o,a=(this._unmapAxis(e,s)+1)*.5*o,c=Math.min(o-1,Math.max(0,Math.floor(r))),l=Math.min(o-1,Math.max(0,Math.floor(a))),h=r-c,u=a-l,f=o+1,d=this.meshHeights[l*f+c],g=this.meshHeights[l*f+(c+1)],x=this.meshHeights[(l+1)*f+c],m=this.meshHeights[(l+1)*f+(c+1)];h+u<=1?n=d+h*(g-d)+u*(x-d):n=m+(1-h)*(x-m)+(1-u)*(g-m)}}for(let s=0;s<this.bridges.length;s++){const o=this.bridges[s],r=t-o.ax,a=e-o.az,c=(r*o.dx+a*o.dz)/o.lenSq;if(c>=-.02&&c<=1.02&&Math.abs(r*-o.dz+a*o.dx)/o.len<=o.halfWidth){const h=o.getHeightAtT(Math.max(0,Math.min(1,c)));h>n&&(n=h)}}return n}updateGeometry(){if(!this.geometry)return;const t=this.geometry.attributes.position,e=new Float32Array(t.count*3),n=new ge;for(let s=0;s<t.count;s++){const o=t.getX(s),r=t.getZ(s),a=this.getHeight(o,r);t.setY(s,a),this.meshHeights&&(this.meshHeights[s]=a);const c=Math.max(0,Math.min(1,a/75));let l=.32+c*.14,h=.48+c*.1,u=.26+c*.08;if(this.waterways.length){const f=this.getWaterwayCarve(o,r).bankT;f>.05&&(l=l*(1-f)+.36*f,h=h*(1-f)+.33*f,u=u*(1-f)+.28*f)}n.setRGB(l,h,u),e[s*3]=n.r,e[s*3+1]=n.g,e[s*3+2]=n.b}this.geometry.setAttribute("color",new Qe(e,3)),t.needsUpdate=!0,this.geometry.computeVertexNormals()}}function ps(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,c=new Pe;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(const h in o){const u=Vl(o[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in r){const u=r[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let x=0;x<r[h].length;++x)d.push(r[h][x][f]);const g=Vl(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Vl(i){let t,e,n,s=-1,o=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*e}const r=new t(o),a=new Qe(r,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){const x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else r.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}class jh{constructor(t=25){this.cellSize=t,this.cells=new Map,this.colliders=[]}clear(){this.cells.clear(),this.colliders=[]}addBuilding(t){const e=this.colliders.length;this.colliders.push(t);const n=Math.floor(t.minX/this.cellSize),s=Math.floor(t.maxX/this.cellSize),o=Math.floor(t.minZ/this.cellSize),r=Math.floor(t.maxZ/this.cellSize);for(let a=n;a<=s;a++)for(let c=o;c<=r;c++){const l=`${a},${c}`;let h=this.cells.get(l);h||(h=[],this.cells.set(l,h)),h.push(e)}}queryCircle(t,e,n){const s=Math.floor((t-n)/this.cellSize),o=Math.floor((t+n)/this.cellSize),r=Math.floor((e-n)/this.cellSize),a=Math.floor((e+n)/this.cellSize),c=new Set,l=[];for(let h=s;h<=o;h++)for(let u=r;u<=a;u++){const f=this.cells.get(`${h},${u}`);if(f)for(const d of f)c.has(d)||(c.add(d),l.push(this.colliders[d]))}return l}getRoofHeightAt(t,e){let n=-1/0;const s=this.queryCircle(t,e,.5);for(const o of s)o.roofY===void 0||o.skipRoofBox||t<o.minX||t>o.maxX||e<o.minZ||e>o.maxZ||(o.points&&o.points.length>=3?Qa(t,e,o.points)&&o.roofY>n&&(n=o.roofY):o.roofY>n&&(n=o.roofY));return n}resolveCircle(t,e,n,s=null){let o=t,r=e,a=!1,c=0,l=0;for(let h=0;h<3;h++){let u=!1;const f=this.queryCircle(o,r,n+1.5);for(const d of f)if(!(s!==null&&d.roofY!==void 0&&s>=d.roofY-.6)&&!(o+n<d.minX||o-n>d.maxX||r+n<d.minZ||r-n>d.maxZ))if(d.points&&d.points.length>=3){const g=Kg(o,r,n,d.points);g&&(o+=g.dx,r+=g.dz,a=!0,u=!0,c=g.nx,l=g.nz)}else{const g=Math.max(d.minX,Math.min(o,d.maxX)),x=Math.max(d.minZ,Math.min(r,d.maxZ)),m=o-g,p=r-x,v=m*m+p*p;if(v<n*n){const M=Math.sqrt(v)||1e-4,_=n-M,R=m/M,T=p/M;o+=R*_,r+=T*_,a=!0,u=!0,c=R,l=T}}if(!u)break}return{x:o,z:r,collided:a,normalX:c,normalZ:l}}}function Qa(i,t,e){let n=!1;for(let s=0,o=e.length-1;s<e.length;o=s++){const r=e[s].x,a=e[s].z,c=e[o].x,l=e[o].z;a>t!=l>t&&i<(c-r)*(t-a)/(l-a+1e-9)+r&&(n=!n)}return n}function Kg(i,t,e,n){let s=1/0,o=i,r=t,a=0,c=0,l=1,h=0;for(let m=0;m<n.length;m++){const p=n[m],v=n[(m+1)%n.length],M=v.x-p.x,_=v.z-p.z,R=M*M+_*_;if(R<1e-8)continue;const T=Math.max(0,Math.min(1,((i-p.x)*M+(t-p.z)*_)/R)),P=p.x+T*M,C=p.z+T*_,y=i-P,w=t-C,b=y*y+w*w;b<s&&(s=b,o=P,r=C,a=p.x,c=p.z,l=v.x,h=v.z)}const u=Qa(i,t,n);if(!u&&s>=e*e)return null;const f=Math.sqrt(s);let d,g;if(f>1e-5)d=(i-o)/f,g=(t-r)/f,u&&(d=-d,g=-g);else{const m=l-a,p=h-c,v=Math.hypot(m,p)||1;d=-p/v,g=m/v,Qa(i+d*.05,t+g*.05,n)&&(d=-d,g=-g)}if(u){const m=e+f;return{dx:d*m,dz:g*m,nx:d,nz:g}}const x=e-f;return{dx:d*x,dz:g*x,nx:d,nz:g}}const ws=new Map;function jg(i="house"){const t=`facade:${i}`;if(ws.has(t))return ws.get(t);const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d"),s={house:{wall:"#f8f6f0",trim:"#ffffff",window:"#334155",glass:"#64748b",plinth:"#a8a29e"},historic:{wall:"#faf5e8",trim:"#ffffff",window:"#451a03",glass:"#475569",plinth:"#78716c"},commercial:{wall:"#f5f5f4",trim:"#ffffff",window:"#0f172a",glass:"#38bdf8",plinth:"#475569"},apartments:{wall:"#f1f5f9",trim:"#ffffff",window:"#1e293b",glass:"#475569",plinth:"#64748b"},industrial:{wall:"#cbd5e1",trim:"#e2e8f0",window:"#1e293b",glass:"#334155",plinth:"#475569"},garage:{wall:"#e7e5e4",trim:"#f5f5f4",window:"#292524",glass:"#57534e",plinth:"#78716c"},hotel_opera:{wall:"#d5cebc",trim:"#f8fafc",window:"#1e293b",glass:"#4b6178",plinth:"#bfb7a3"},radnice:{wall:"#d6d0c4",trim:"#efe9da",window:"#1e293b",glass:"#3b4e63",plinth:"#a8a29e"}},o=s[i]||s.house;n.fillStyle=o.wall,n.fillRect(0,0,256,256);for(let a=0;a<900;a++){const c=a*73%256,l=a*137%256;n.fillStyle=a%2===0?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.04)",n.fillRect(c,l,3,3)}if(i==="industrial"){n.fillStyle="rgba(0,0,0,0.08)";for(let a=0;a<256;a+=16)n.fillRect(a,0,2,256);n.fillStyle=o.glass,n.fillRect(16,40,224,48),n.strokeStyle=o.trim,n.lineWidth=4,n.strokeRect(16,40,224,48)}else if(i==="garage"){n.fillStyle="#64748b",n.fillRect(42,70,172,168),n.strokeStyle=o.trim,n.lineWidth=5,n.strokeRect(42,70,172,168),n.fillStyle="rgba(0,0,0,0.18)";for(let a=90;a<230;a+=18)n.fillRect(46,a,164,3)}else if(i==="hotel_opera"){n.fillStyle="rgba(0,0,0,0.08)";for(let h=0;h<256;h+=64)n.fillRect(h,0,2,256);n.fillStyle=o.plinth,n.fillRect(0,232,256,24),n.fillStyle="rgba(0,0,0,0.1)",n.fillRect(0,230,256,3);const a=58,c=114;n.fillStyle=o.trim,n.fillRect(0,a-6,256,c+12);const l=n.createLinearGradient(0,a,0,a+c);l.addColorStop(0,o.glass),l.addColorStop(1,o.window),n.fillStyle=l,n.fillRect(0,a,256,c),n.fillStyle=o.trim;for(let h=0;h<256;h+=64)n.fillRect(h-3,a,6,c),n.fillRect(h+30,a,3,c);n.fillStyle="#9ca3af",n.fillRect(0,a+c+6,256,6)}else if(i==="radnice"){n.fillStyle=o.plinth,n.fillRect(0,224,256,32),n.fillStyle="rgba(0,0,0,0.08)",n.fillRect(0,222,256,3);for(const a of[26,98,170]){n.fillStyle=o.trim,n.fillRect(a-5,42,66,132),n.fillStyle="#8b5e34",n.fillRect(a-2,45,60,126);const c=n.createLinearGradient(a,48,a+54,168);c.addColorStop(0,o.glass),c.addColorStop(1,o.window),n.fillStyle=c,n.fillRect(a+2,48,52,120),n.fillStyle=o.trim,n.fillRect(a+26,48,4,120),n.fillRect(a+2,102,52,4)}n.fillStyle="#1d4ed8",n.fillRect(96,188,64,26),n.strokeStyle="#f8fafc",n.lineWidth=2,n.strokeRect(96,188,64,26)}else{n.fillStyle=o.plinth,n.fillRect(0,238,256,18);const a=i==="apartments"?68:54,c=i==="historic"?112:96,l=i==="historic"?58:68;for(const h of[34,152]){n.fillStyle=o.trim,n.fillRect(h-6,l-6,a+12,c+12);const u=n.createLinearGradient(h,l,h+a,l+c);u.addColorStop(0,o.glass),u.addColorStop(1,o.window),n.fillStyle=u,n.fillRect(h,l,a,c),n.fillStyle=o.trim,n.fillRect(h+a/2-2,l,4,c),n.fillRect(h,l+c*.45,a,4),n.fillStyle=o.plinth,n.fillRect(h-8,l+c+4,a+16,7)}}const r=new en(e);return r.wrapS=an,r.wrapT=an,r.colorSpace=Ce,r.repeat.set(1/6,1/3.2),ws.set(t,r),r}function Ai(i="tile"){const t=`roof:${i}`;if(ws.has(t))return ws.get(t);const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d");if(i==="flat"){n.fillStyle="#64748b",n.fillRect(0,0,256,256);for(let o=0;o<1200;o++)n.fillStyle=o%2===0?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.07)",n.fillRect(o*59%256,o*97%256,3,3)}else{n.fillStyle="#9a3412",n.fillRect(0,0,256,256);for(let o=0;o<256;o+=24){n.fillStyle="rgba(0,0,0,0.22)",n.fillRect(0,o,256,3);for(let r=o%48===0?0:12;r<256;r+=24)n.fillStyle="rgba(255,255,255,0.07)",n.fillRect(r,o+3,18,18),n.fillStyle="rgba(0,0,0,0.12)",n.fillRect(r+20,o+3,4,21)}}const s=new en(e);return s.wrapS=an,s.wrapT=an,s.colorSpace=Ce,s.repeat.set(1/4,1/4),ws.set(t,s),s}function tc(i,t,e,n){const s=document.createElement("canvas");s.width=512,s.height=96;const o=s.getContext("2d");o.font="bold 34px system-ui, -apple-system, sans-serif";const r=o.measureText(i),c=Math.min(490,Math.max(140,r.width+28*2)),l=(512-c)/2;o.fillStyle="rgba(15, 23, 42, 0.82)",Wl(o,l,14,c,64,16),o.fill(),o.strokeStyle="rgba(253, 230, 138, 0.75)",o.lineWidth=3,Wl(o,l,14,c,64,16),o.stroke(),o.fillStyle="#f8fafc",o.textAlign="center",o.textBaseline="middle",o.fillText(i,256,47,460);const h=new en(s);h.colorSpace=Ce;const u=new Uh({map:h,transparent:!0,depthWrite:!1}),f=new hg(u);return f.position.set(t,e,n),f.scale.set(18,3.4,1),f}function Wl(i,t,e,n,s,o){i.beginPath(),i.moveTo(t+o,e),i.lineTo(t+n-o,e),i.quadraticCurveTo(t+n,e,t+n,e+o),i.lineTo(t+n,e+s-o),i.quadraticCurveTo(t+n,e+s,t+n-o,e+s),i.lineTo(t+o,e+s),i.quadraticCurveTo(t,e+s,t,e+s-o),i.lineTo(t,e+o),i.quadraticCurveTo(t,e,t+o,e),i.closePath()}const co={namesti:{label:"Náměstí Míru",lon:15.8929,lat:49.09445},zamek:{label:"Zámek Jaroměřice nad Rokytnou",lon:15.89195,lat:49.09338},kostel:{label:"Kostel sv. Markéty",lon:15.891,lat:49.0939},radnice:{label:"Radnice",lon:15.8932,lat:49.094},ebott:{label:"Hora Ebott",lon:15.88279,lat:49.10027},bonov:{label:"Boňov",lon:15.9186,lat:49.1178},ohrazenice:{label:"Ohrazenice",lon:15.8911,lat:49.0557},popovice:{label:"Popovice",lon:15.8603,lat:49.0978},prilozany:{label:"Příložany",lon:15.9295,lat:49.102},ratiborice:{label:"Ratibořice",lon:15.9079,lat:49.1326},vacenovice:{label:"Vacenovice",lon:15.8682,lat:49.1225},blatnice:{label:"Blatnice",lon:15.87025,lat:49.06941},bohusice:{label:"Bohušice",lon:15.85232,lat:49.08532},lesunky:{label:"Lesůňky",lon:15.84157,lat:49.10775},lukov:{label:"Lukov",lon:15.832,lat:49.073},pristpo:{label:"Příštpo",lon:15.938,lat:49.072}};function $g(i,t,e){const n=((t==null?void 0:t.name)||"").toLowerCase();if(i==="way/92440227"||(t==null?void 0:t.historic)==="castle"||n.includes("zámek"))return"zamek";if(i==="way/92440224"||(t==null?void 0:t.building)==="church"||n.includes("markét"))return"kostel";if(i==="way/322209817"||(t==null?void 0:t.building)==="chapel"&&n.includes("vít"))return"kaple_ohrazenice";if(i==="way/358380911"||(t==null?void 0:t.building)==="school"&&n.includes("březin"))return"zs_breziny";if(i==="way/113942423")return"hotel_opera";if(i==="way/358381165")return"od_rokyta";if(i==="way/358383368")return"k_raji_405";if(i==="way/127708726"||n.includes("radnice"))return"radnice";if(i==="way/358381087"||(t==null?void 0:t.building)==="chapel"&&n.includes("kateřin"))return"kaple_katerina";if(i==="way/380109231"||(t==null?void 0:t.building)==="chapel"&&n.includes("antonín"))return"kaple_popovice";if(i==="way/380110467")return"kaple_prilozany";if(i==="way/358380946")return"kaple_josef";if(i==="way/358382939")return"stara_zbrojnice";if(i==="way/831217442"||(t==null?void 0:t.amenity)==="fire_station"||n.includes("hasiči"))return"nova_zbrojnice";if(i==="way/379154516"||(t==null?void 0:t.amenity)==="bus_station"||n.includes("autobusové nádraží"))return"autobusove_nadrazi";const s=We(15.8825,49.0985);return(t==null?void 0:t.railway)==="station"||n.includes("nádraží")||Math.hypot(e.x-s.x,e.z-s.z)<35?"nadrazi":null}function Qg(i,t,e,n=null,s=null){const o=new xe,r=i==="zamek"?125.87:n&&["nova_zbrojnice","stara_zbrojnice","autobusove_nadrazi","hotel_opera","od_rokyta","k_raji_405","radnice"].includes(i)?n.centerX:t.centerX,a=i==="zamek"?85.97:n&&["nova_zbrojnice","stara_zbrojnice","autobusove_nadrazi","hotel_opera","od_rokyta","k_raji_405","radnice"].includes(i)?n.centerZ:t.centerZ;if(o.position.set(r,e,a),i==="zamek"?tx(o,t,r,a,e,s):i==="kostel"?ex(o,t):i==="radnice"||(i==="stara_zbrojnice"?lx(o,t,n):i==="nova_zbrojnice"?hx(o,t,n):i==="nadrazi"?nx(o,t):i==="autobusove_nadrazi"?cx(o,t,n):i==="kaple_ohrazenice"?ix(o,t):i==="zs_breziny"?sx(o,t):i==="kaple_katerina"?ox(o,t):i==="kaple_popovice"?rx(o,t):i==="kaple_prilozany"?ax(o,t):i==="kaple_josef"?px(o,t):i==="hotel_opera"?ux(o,t,n):i==="od_rokyta"?dx(o,t,n):i==="zdravotni_stredisko"?fx(o,t):i==="k_raji_405"&&mx(o,t,n)),i!=="zamek"&&n){const c=new Y({color:9142642,roughness:.9}),l=5.4,h=new B(n.length*.92,l,n.width*.92),u=new S(h,c);u.position.set(0,-l/2+.15,0),u.rotation.y=-n.angle,o.add(u)}return o.traverse(c=>{c.isMesh&&(c.castShadow=!0,c.receiveShadow=!0)}),o}function tx(i,t,e=125.87,n=85.97,s=0,o=null){i.rotation.y=-.2888;const a=Math.max(66,Math.min(92,t.width*.94)),c=Math.max(46,Math.min(72,t.depth*.92)),l=(nt,rt,Et,Lt,Jt)=>{if(!o)return;const tt=Math.cos(-.2888),st=Math.sin(-.2888),ft=Et*.5,pt=Lt*.5,at=[[-ft,-pt],[ft,-pt],[ft,pt],[-ft,pt]].map(([Rt,H])=>{const K=nt+Rt,I=rt+H;return{x:e+K*tt+I*st,z:n-K*st+I*tt}}),gt=at.map(Rt=>Rt.x),xt=at.map(Rt=>Rt.z);o.addBuilding({minX:Math.min(...gt),maxX:Math.max(...gt),minZ:Math.min(...xt),maxZ:Math.max(...xt),roofY:s+Jt,points:at})},h=new Y({color:16043883,roughness:.76}),u=new Y({color:14264120,roughness:.78}),f=new Y({color:16710119,roughness:.68}),d=new Y({map:Ai("tile"),color:12730636,roughness:.65}),g=new Y({color:1976635,roughness:.3,metalness:.2}),x=new Y({color:4531993,roughness:.75}),m={wallMat:h,ochreDarkMat:u,trimMat:f,roofMat:d,winMat:g,shutterMat:x,addZamekCollider:l},p=15.2,v=12.5;qo(i,0,0,a,v,p,4.6,!0,m,{longBays:11,endBays:3});const _=16.5,R=v+3.2,T=p+2.4,P=new S(new B(_,T,R),h);P.position.set(0,T/2,0),i.add(P);const C=new S(new B(_+.4,7.4,R+.4),u);C.position.set(0,-1.5,0),i.add(C);for(const nt of[1.6,5.2,10,14.5,T]){const rt=new S(new B(_+.5,.5,R+.5),f);rt.position.set(0,nt,0),i.add(rt)}for(const nt of[-1,1]){const rt=nt*(R/2+.06);for(let Et=0;Et<4;Et++){const Lt=-_/2+.8+Et*((_-1.6)/3),Jt=new S(new B(.95,T,.35),u);Jt.position.set(Lt,T/2,rt),i.add(Jt)}for(let Et=-1;Et<=1;Et++){const Lt=Et*4.6;if(Et===0){const tt=new S(new B(2.4,3.8,.35),g);tt.position.set(Lt,1.9,rt),i.add(tt)}else ys(i,Lt,3,rt,0,m,!1);ys(i,Lt,7.6,rt,0,m,!0),ys(i,Lt,12.2,rt,0,m,!1);const Jt=new S(new B(1.7,2.2,.3),g);Jt.position.set(Lt,16,rt),i.add(Jt)}}const y=Rn(_+.6,R+.6,4,!1,d);y.position.set(0,T,0),i.add(y);for(const nt of[-1,1]){const rt=Mi(_-.4,3.7,f);rt.position.set(0,T,nt*(R/2+.14)),nt<0&&(rt.rotation.y=Math.PI),i.add(rt)}const w=c*.44,b=a*.36,D=v/2+w/2-1;for(const nt of[-1,1]){const rt=nt*b;qo(i,rt,D,v,w,p-.6,3.8,!1,m,{longBays:7,endBays:3,addFrontPortal:!0,addAtticPanels:!0});const Et=Mi(v-.4,3.5,f);Et.position.set(rt,p+2.4,D+w/2+.12),i.add(Et)}const z=c*.38,F=-(v/2+z/2-1);for(const nt of[-1,1]){const rt=nt*b;qo(i,rt,F,v,z,p-1.2,3.8,!1,m,{longBays:6,endBays:3,addAtticPanels:!0});const Et=Mi(v-.4,3.5,f);Et.position.set(rt,p+1.8,F-z/2-.12),Et.rotation.y=Math.PI,i.add(Et)}const U=F-z/2+1.5;for(const nt of[-1,1]){const rt=new S(new B(1.4,4.2,1.4),f);rt.position.set(nt*4.5,2.1,U),i.add(rt)}const k=new S(new B(b-v/2-5,1.6,.7),f);k.position.set(-(b-v/2+4.5)/2,.8,U),i.add(k);const Z=k.clone();Z.position.x=-k.position.x,i.add(Z);const N=16;qo(i,-a/2-N/2+2,-2,N,10.5,12.2,3.4,!0,m,{longBays:3,endBays:2})}function ys(i,t,e,n,s,o,r=!1){const a=new xe;a.position.set(t,e,n),a.rotation.y=s;const c=new S(new B(1.9,2.7,.18),o.trimMat);a.add(c);const l=new S(new B(1.35,2.25,.24),r?o.shutterMat:o.winMat);if(a.add(l),r){const h=new S(new B(2.2,.3,.34),o.trimMat);h.position.y=1.5,a.add(h)}i.add(a)}function qo(i,t,e,n,s,o,r,a,c,l={}){var T;const{wallMat:h,ochreDarkMat:u,trimMat:f,roofMat:d}=c,g=l.addAtticPanels?o+3:o,x=new S(new B(n,g,s),h);x.position.set(t,g/2,e),i.add(x),(T=c.addZamekCollider)==null||T.call(c,t,e,n,s,g);const m=new S(new B(n+.4,7.4,s+.4),u);m.position.set(t,-1.5,e),i.add(m);for(const P of[2.3,6.4,10.6,o-.15,g-.15]){if(P>g)continue;const C=new S(new B(n+.5,.38,s+.5),f);C.position.set(t,P,e),i.add(C)}const p=Rn(n+.8,s+.8,r,a,d);p.position.set(t,g,e),i.add(p);const v=new S(new B(1.2,r+1.4,1.2),f);v.position.set(t+(a?n*.22:0),g+(r+1.4)/2,e+(a?0:s*.2)),i.add(v);const M=[4.3,8.5,12.6].filter(P=>P+1.5<=o),_=l.longBays||7;if(a){const P=(n-3.6)/_;for(let C=0;C<_;C++){const y=t-(_-1)*P/2+C*P;for(const w of[-1,1]){const b=e+w*(s/2+.05);M.forEach((D,z)=>ys(i,y,D,b,0,c,z===1))}}}else{const P=(s-3.6)/_;for(let C=0;C<_;C++){const y=e-(_-1)*P/2+C*P;for(const w of[-1,1]){const b=t+w*(n/2+.05);M.forEach((D,z)=>ys(i,b,D,y,Math.PI/2,c,z===1))}}}const R=l.endBays||3;if(!a){const P=(n-2.6)/R;for(const C of[-1,1]){const y=e+C*(s/2+.05);for(let w=0;w<=R;w++){const b=t-n/2+.65+w*((n-1.3)/R),D=new S(new B(.75,g-2.3,.26),u);D.position.set(b,2.3+(g-2.3)/2,y),i.add(D)}for(let w=0;w<R;w++){const b=t-(R-1)*P/2+w*P;if(M.forEach((D,z)=>ys(i,b,D,y,0,c,z===1)),l.addAtticPanels){const D=new S(new B(2.2,2.1,.2),f);D.position.set(b,o+1.45,y),i.add(D)}}if(l.addFrontPortal&&C>0){const w=new S(new B(2.1,2.1,.28),c.winMat);w.position.set(t,1.05,y),i.add(w)}}}}function Rn(i,t,e,n,s){const o=i/2,r=t/2,a=new Yn;if(n){a.moveTo(-r,0),a.lineTo(r,0),a.lineTo(0,e),a.closePath();const l=new Ps(a,{depth:i,bevelEnabled:!1});return l.rotateY(Math.PI/2),l.translate(-o,0,0),new S(l,s)}a.moveTo(-o,0),a.lineTo(o,0),a.lineTo(0,e),a.closePath();const c=new Ps(a,{depth:t,bevelEnabled:!1});return c.translate(0,0,-r),new S(c,s)}function Mi(i,t,e){const n=i/2,s=new Yn;s.moveTo(-n,0),s.lineTo(n,0),s.lineTo(0,t),s.closePath();const o=new qi(s);return new S(o,e)}function ex(i,t){const e=Math.max(22,Math.min(34,t.width*.88)),n=Math.max(30,Math.min(46,t.depth*.88)),s=e*.48,o=Math.max(s*.94,n*.46),r=new Y({color:16446432,roughness:.78}),a=new Y({color:14854203,roughness:.74}),c=new Y({color:3883596,roughness:.48,metalness:.25}),l=new Y({color:5397352,roughness:.45,metalness:.3}),h=new Y({color:1976635,roughness:.35,metalness:.2}),u=new Y({color:16436245,roughness:.25,metalness:.8});new Y({color:16317180,roughness:.3});const f=.24,d=-Math.PI/2+f,g=Math.PI*2-f*2,x=new S(new Gt(s+.5,s+.7,7.4,24,1,!0,d,g),a);x.scale.set(1,1,o/s),x.position.set(0,-1.3,-n*.04),i.add(x);const m=new S(new Gt(s+.52,s+.52,.35,24,1,!1,d,g),a);m.scale.set(1,1,o/s),m.position.set(0,2.25,-n*.04),i.add(m);const p=14.5,v=new S(new Gt(s,s,p,24,1,!0,d,g),r);v.scale.set(1,1,o/s),v.position.set(0,2.4+p/2,-n*.04),i.add(v);const M=document.createElement("canvas");M.width=512,M.height=256;const _=M.getContext("2d");_.fillStyle="#e7d8c5",_.fillRect(0,0,512,256);const R=_.createLinearGradient(0,0,0,72);R.addColorStop(0,"#c29b70"),R.addColorStop(.5,"#9f7b65"),R.addColorStop(1,"#d8c3a5"),_.fillStyle=R,_.fillRect(0,0,512,72);for(let _t=0;_t<4;_t++){const j=_t*128;_.fillStyle="#b98374",_.fillRect(j+6,72,24,184),_.fillStyle="#d4af37",_.fillRect(j+4,72,28,12),_.fillStyle="#5c4033",_.fillRect(j+48,110,54,95)}const T=new en(M);T.wrapS=an,T.colorSpace=Ce,T.repeat.set(3,1);const P=new Y({map:T,roughness:.72,side:$e}),C=new S(new Gt(s-.55,s-.55,p+2.4,24,1,!0,d,g),P);C.scale.set(1,1,o/s),C.position.set(0,(p+2.4)/2,-n*.04),i.add(C);const y=12;for(let _t=0;_t<y;_t++){const j=_t/y*Math.PI*2;if(_t!==6){const fe=Math.cos(j)*s,Yt=-n*.04+Math.sin(j)*o,Qt=new S(new B(1.15,p,.7),a);Qt.position.set(fe,2.4+p/2,Yt),Qt.rotation.y=-j+Math.PI/2,i.add(Qt)}const Tt=j+Math.PI/y,Ut=Math.cos(Tt)*(s-.05),zt=-n*.04+Math.sin(Tt)*(o-.05),jt=new S(new B(1.7,4.4,.4),h);jt.position.set(Ut,10.5,zt),jt.rotation.y=-Tt+Math.PI/2,i.add(jt)}const w=new S(new Gt(s+.8,s+.4,1.2,24),a);w.scale.set(1,1,o/s),w.position.set(0,17.3,-n*.04),i.add(w);const b=s*.82,D=o*.82,z=new Y({color:16446432,roughness:.75,side:Ae}),F=new S(new Gt(b,b,5.2,24,1,!0),z);F.scale.set(1,1,D/b),F.position.set(0,20.5,-n*.04),i.add(F);for(let _t=0;_t<10;_t++){const j=_t/10*Math.PI*2,Tt=Math.cos(j)*b,Ut=-n*.04+Math.sin(j)*D,zt=new S(new B(1.5,3,.4),h);zt.position.set(Tt,20.5,Ut),zt.rotation.y=-j+Math.PI/2,i.add(zt)}const U=new S(new Gt(b+.6,b+.2,.9,24),a);U.scale.set(1,1,D/b),U.position.set(0,23.3,-n*.04),i.add(U);const k=new xe;k.position.set(0,23.6,-n*.04),k.scale.set(1,1.05,D/b);const Z=new S(new Ve(b*.98,24,14,0,Math.PI*2,0,Math.PI*.5),c);k.add(Z);const N=document.createElement("canvas");N.width=512,N.height=512;const nt=N.getContext("2d"),rt=nt.createRadialGradient(256,256,24,256,256,256);rt.addColorStop(0,"#fef3c7"),rt.addColorStop(.35,"#e6b87d"),rt.addColorStop(.7,"#9c6b4e"),rt.addColorStop(1,"#6b4c3b"),nt.fillStyle=rt,nt.fillRect(0,0,512,512),nt.strokeStyle="rgba(250, 204, 21, 0.45)",nt.lineWidth=6;for(let _t=80;_t<=230;_t+=50)nt.beginPath(),nt.arc(256,256,_t,0,Math.PI*2),nt.stroke();const Et=new en(N);Et.colorSpace=Ce;const Lt=new Y({map:Et,roughness:.7,side:$e}),Jt=new S(new Ve(b*.94,24,14,0,Math.PI*2,0,Math.PI*.5),Lt);k.add(Jt);for(let _t=0;_t<12;_t++){const j=_t/12*Math.PI*2,Tt=new S(new zn(b*.985,.22,6,16,Math.PI*.5),l);Tt.rotation.y=j,k.add(Tt)}i.add(k);const tt=23.6+b*1.05,st=new S(new Gt(2.7,2.9,1,12),a);st.position.set(0,tt-.3,-n*.04),i.add(st);const ft=new S(new Gt(2.3,2.4,4.4,12),r);ft.position.set(0,tt+2.2,-n*.04),i.add(ft);for(let _t=0;_t<6;_t++){const j=_t/6*Math.PI*2,Tt=new S(new B(.9,2.4,.3),h);Tt.position.set(Math.cos(j)*2.25,tt+2.2,-n*.04+Math.sin(j)*2.25),Tt.rotation.y=-j+Math.PI/2,i.add(Tt)}const pt=new S(new Gt(2.65,2.4,.55,12),a);pt.position.set(0,tt+4.4,-n*.04),i.add(pt);const at=pr(2.8,4.2,c);at.position.set(0,tt+4.3,-n*.04),i.add(at);const gt=Cn(2.2,u);gt.position.set(0,tt+8.5,-n*.04),i.add(gt);const xt=7.8,Rt=32.5,H=-s*.96,K=o*.92,I=-n*.04,wt=()=>{const _t=document.createElement("canvas");_t.width=256,_t.height=256;const j=_t.getContext("2d");j.fillStyle="#e2a83b",j.fillRect(0,0,256,256),j.fillStyle="rgba(120, 72, 10, 0.28)";for(let Ut=16;Ut<256;Ut+=32)j.fillRect(0,Ut,256,3);j.fillStyle="rgba(255, 240, 195, 0.22)";for(let Ut=19;Ut<256;Ut+=32)j.fillRect(0,Ut,256,2);const Tt=new en(_t);return Tt.wrapS=an,Tt.wrapT=an,Tt.repeat.set(1,2),Tt.colorSpace=Ce,Tt},ut=()=>{const _t=document.createElement("canvas");_t.width=128,_t.height=192;const j=_t.getContext("2d");j.fillStyle="#2b2420",j.fillRect(0,0,128,192);const Tt=j.createLinearGradient(0,0,128,192);Tt.addColorStop(0,"#3e4756"),Tt.addColorStop(.5,"#272c35"),Tt.addColorStop(1,"#1e2229"),j.fillStyle=Tt,j.fillRect(8,8,112,176),j.fillStyle="#5c432d";for(let zt=36;zt<112;zt+=28)j.fillRect(zt,8,4,176);for(let zt=38;zt<176;zt+=34)j.fillRect(8,zt,112,4);const Ut=new en(_t);return Ut.colorSpace=Ce,Ut},Pt=()=>{const _t=document.createElement("canvas");_t.width=128,_t.height=256;const j=_t.getContext("2d");j.fillStyle="#52341e",j.fillRect(0,0,128,256),j.fillStyle="#3b2313";for(let Ut=16;Ut<128;Ut+=16)j.fillRect(Ut,0,2,256);j.fillRect(62,0,4,256),j.strokeStyle="rgba(30, 16, 8, 0.45)",j.lineWidth=4,j.beginPath(),j.moveTo(8,240),j.lineTo(60,140),j.moveTo(120,240),j.lineTo(68,140),j.stroke();const Tt=new en(_t);return Tt.colorSpace=Ce,Tt},vt=()=>{const _t=document.createElement("canvas");_t.width=512,_t.height=512;const j=_t.getContext("2d"),Tt=256,Ut=256,zt=j.createRadialGradient(Tt,Ut,30,Tt,Ut,248);zt.addColorStop(0,"#eef4f8"),zt.addColorStop(.75,"#d5e1eb"),zt.addColorStop(1,"#bccbd8"),j.fillStyle=zt,j.beginPath(),j.arc(Tt,Ut,248,0,Math.PI*2),j.fill(),j.strokeStyle="#1e293b",j.lineWidth=6,j.beginPath(),j.arc(Tt,Ut,238,0,Math.PI*2),j.stroke(),j.lineWidth=3,j.beginPath(),j.arc(Tt,Ut,214,0,Math.PI*2),j.stroke(),j.strokeStyle="#b48224",j.lineWidth=3,j.beginPath(),j.arc(Tt,Ut,138,0,Math.PI*2),j.stroke();for(let Yt=0;Yt<60;Yt++){const Qt=Yt/60*Math.PI*2,A=Yt%5===0;j.save(),j.translate(Tt,Ut),j.rotate(Qt),j.fillStyle="#0f172a",A?j.fillRect(-4,-236,8,22):j.fillRect(-1.5,-234,3,14),j.restore()}const jt=["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"];j.fillStyle="#0f172a",j.font="bold 36px Georgia, serif",j.textAlign="center",j.textBaseline="middle";for(let Yt=0;Yt<12;Yt++){const Qt=Yt/12*Math.PI*2;j.save(),j.translate(Tt,Ut),j.rotate(Qt),j.fillText(jt[Yt],0,-172),j.restore()}const fe=new en(_t);return fe.colorSpace=Ce,fe},Vt=new Y({map:wt(),roughness:.78}),At=new Y({map:ut(),roughness:.42,metalness:.15}),L=new Y({map:Pt(),roughness:.78}),E=new Y({map:vt(),roughness:.35}),W=(_t,j,Tt,Ut,zt,jt,fe=!1,Yt=!0)=>{const Qt=Ut/2,A=Math.max(.4,zt-Qt),V=.22;for(const X of[-1,1]){const St=new S(new B(.16,A,V),a);St.position.set(_t-.06,j+A/2,Tt+X*(Ut/2+V/2-.02)),i.add(St)}const J=new S(new B(.12,A,Ut),jt);J.position.set(_t-.04,j+A/2,Tt),i.add(J);const $=new S(new Gt(Qt,Qt,.12,14,1,!1,0,Math.PI),jt);if($.rotation.z=Math.PI/2,$.position.set(_t-.04,j+A,Tt),i.add($),Yt){const X=new S(new zn(Qt+.16,.14,6,14,Math.PI),a);X.rotation.y=Math.PI/2,X.position.set(_t-.08,j+A,Tt),i.add(X);const St=new S(new B(.2,.42,.3),a);St.position.set(_t-.1,j+A+Qt+.16,Tt),i.add(St)}if(fe){const X=new S(new B(.26,.24,Ut+.65),a);X.position.set(_t-.1,j-.12,Tt),i.add(X)}};for(const _t of[-1,1]){const j=H,Tt=I+_t*K,Ut=j-xt/2,zt=11.2,jt=new S(new B(xt+.12,zt+5,xt+.12),Vt);jt.position.set(j,(zt-5)/2,Tt),i.add(jt);const fe=new S(new B(xt+.45,5.9,xt+.45),a);fe.position.set(j,-2.05,Tt),i.add(fe);const Yt=new S(new B(.14,2.5,1.55),L);Yt.position.set(Ut-.08,1.25,Tt),i.add(Yt);const Qt=new S(new B(.12,2.7,1.85),a);Qt.position.set(Ut-.05,1.35,Tt),i.add(Qt);const A=new S(new B(.14,.85,.9),At);A.position.set(Ut-.08,3.65,Tt),i.add(A);const V=new S(new B(.12,1.1,1.15),a);V.position.set(Ut-.05,3.65,Tt),i.add(V);const J=Rt-zt,$=new S(new B(xt,J,xt),r);$.position.set(j,zt+J/2,Tt),i.add($);for(const Je of[-1,1])for(const Be of[-1,1]){const Ne=new S(new B(1.05,J,1.05),a);Ne.position.set(j+Je*(xt/2-.36),zt+J/2,Tt+Be*(xt/2-.36)),i.add(Ne)}for(const Je of[zt,18.8,21.2,Rt]){const Be=new S(new B(xt+.6,.75,xt+.6),a);Be.position.set(j,Je,Tt),i.add(Be)}W(Ut,12.9,Tt,1.9,3.4,At,!0,!0);const X=25,St=29.55,Nt=new Y({color:988970,roughness:.35,metalness:.3});for(let Je=0;Je<4;Je++){const Be=Je*Math.PI/2,Ne=new xe;Ne.position.set(j,0,Tt),Ne.rotation.y=Be;const Se=xt/2+.05,tn=new S(new B(2.3,3.8,.3),At);tn.position.set(0,X,Se),Ne.add(tn);const Sn=new S(new Gt(1.15,1.15,.3,16,1,!1,0,Math.PI),At);Sn.rotation.x=Math.PI/2,Sn.position.set(0,X+1.9,Se),Ne.add(Sn);const Ke=new S(new zn(1.25,.15,8,16,Math.PI),a);Ke.position.set(0,X+1.9,Se+.04),Ne.add(Ke);const He=new xe;He.position.set(0,St,Se+.06);const Nn=new S(new zn(1.26,.13,10,32),a);He.add(Nn);const Os=new S(new zn(1.14,.045,8,32),u);Os.position.z=.03,He.add(Os);const Sc=new S(new dr(1.14,32),E);Sc.position.z=.02,He.add(Sc);const go=new xe;go.position.z=.05,go.rotation.z=.85;const Ec=new S(new B(.085,.62,.03),Nt);Ec.position.y=.25,go.add(Ec),He.add(go);const xo=new xe;xo.position.z=.065,xo.rotation.z=-.95;const bc=new S(new B(.06,.88,.03),Nt);bc.position.y=.36,xo.add(bc),He.add(xo);const _r=new S(new Gt(.08,.08,.06,12),u);_r.rotation.x=Math.PI/2,_r.position.z=.06,He.add(_r);for(const Tc of[-1,1]){const Ac=new S(new B(1.35,.55,.28),a);Ac.position.set(Tc*2.55,St-.05,Se+.04),Ne.add(Ac);const Cc=new S(new B(1.6,.24,.36),a);Cc.position.set(Tc*2.55,St+.3,Se+.06),Ne.add(Cc)}Ne.add(He),i.add(Ne)}const $t=new S(new B(xt+.95,.65,xt+.95),a);$t.position.set(j,Rt+.22,Tt),i.add($t);const Xt=new S(new B(xt+1.1,.2,xt+1.1),c);Xt.position.set(j,Rt+.62,Tt),i.add(Xt);const qt=xt*.66,oe=2.2,Wt=Rt+.72+oe/2,pe=new S(new B(qt,oe,qt),r);pe.position.set(j,Wt,Tt),i.add(pe);for(let Je=0;Je<4;Je++){const Be=Je*Math.PI/2,Ne=new xe;Ne.position.set(j,Wt,Tt),Ne.rotation.y=Be;const Se=qt/2+.04,tn=new S(new Gt(.72,.72,.14,14,1,!1,0,Math.PI),At);tn.rotation.x=Math.PI/2,tn.position.set(0,-.35,Se),Ne.add(tn);const Sn=new S(new zn(.78,.11,6,14,Math.PI),a);Sn.position.set(0,-.35,Se+.03),Ne.add(Sn);for(const Ke of[-1,1]){const He=new S(new B(.55,1.7,.28),a);He.position.set(Ke*(qt/2+.12),-.15,Se-.12),He.rotation.z=Ke*.22,Ne.add(He)}i.add(Ne)}const we=new S(new B(qt+.65,.42,qt+.65),a);we.position.set(j,Rt+.72+oe+.18,Tt),i.add(we);const _e=Rt+.72+oe+.39,Ue=new S(new B(qt+.78,.14,qt+.78),c);Ue.position.set(j,_e,Tt),i.add(Ue);const ue=(qt+.68)*.71,ie=[new mt(ue,0),new mt(ue*.94,.16),new mt(ue*.84,.52),new mt(ue*.68,1.02),new mt(ue*.44,1.48),new mt(ue*.2,1.88),new mt(.05,2.35)],mn=new S(new _i(ie,4),c);mn.rotation.y=Math.PI/4,mn.position.set(j,_e+.04,Tt),i.add(mn);const be=new S(new Ve(.24,10,10),u);be.position.set(j,_e+2.45,Tt),i.add(be);const dn=Cn(1.65,u);dn.position.set(j,_e+2.65,Tt),i.add(dn)}const Q=K*2-xt,ht=3.2,ot=4.6,Dt=17,yt=H+.2-5.6/2;if(Q>ht+1){const _t=(Q-ht)/2;for(const Yt of[-1,1]){const Qt=I+Yt*(ht/2+_t/2),A=new S(new B(5.6,Dt,_t),r);A.position.set(H+.2,Dt/2,Qt),i.add(A);const V=new S(new B(5.85,6,_t+.1),a);V.position.set(H+.2,-2,Qt),i.add(V)}const j=new S(new B(5.6,Dt-ot,ht),r);j.position.set(H+.2,ot+(Dt-ot)/2,I),i.add(j);const Tt=new S(new B(5.9,.45,Q+.2),a);Tt.position.set(H+.2,Dt-1,I),i.add(Tt);const Ut=new S(new B(6.15,.85,Q+.5),a);Ut.position.set(H+.2,Dt+.25,I),i.add(Ut);const zt=Q/5;for(let Yt=0;Yt<=5;Yt++){const Qt=I-Q/2+Yt*zt,A=Yt===0||Yt===5?.55:.72,V=Yt===0?.28:Yt===5?-.28:0,J=new S(new B(.32,Dt-.8,A),a);J.position.set(yt-.14,(Dt-.8)/2,Qt+V),i.add(J);const $=new S(new B(.42,.55,A+.22),a);$.position.set(yt-.16,Dt-1.45,Qt+V),i.add($)}const jt=new S(new B(.5,.6,ht+.8),a);jt.position.set(yt-.15,ot+.2,I),i.add(jt);for(const Yt of[-1,1]){const Qt=new S(new B(.5,ot,.42),a);Qt.position.set(yt-.15,ot/2,I+Yt*(ht/2+.18)),i.add(Qt)}const fe=new S(new zn(ht/2+.25,.18,6,16,Math.PI),a);fe.rotation.y=Math.PI/2,fe.position.set(yt-.18,ot+.35,I),i.add(fe);for(let Yt=0;Yt<5;Yt++){const Qt=I-Q/2+(Yt+.5)*zt;if(Yt===0||Yt===4?W(yt,0,Qt,2.35,5.2,L,!1,!0):(Yt===1||Yt===3)&&W(yt,2.1,Qt,1.9,3.6,At,!0,!0),W(yt,10.6,Qt,1.85,3.5,At,!0,!0),Yt>=1&&Yt<=3){const A=new S(new B(.1,2.35,2.3),a);A.position.set(yt-.04,8.75,Qt),i.add(A);const V=new S(new B(.12,1.95,1.9),r);V.position.set(yt-.06,8.75,Qt),i.add(V)}}}const It=s*.75,he=14.5,Ct=o*.72,Ft=s*.95,re=new Y({color:12157812,roughness:.45}),ae=new Y({color:8917815,roughness:.9}),Ht=new Y({color:3875604,roughness:.75}),me=new Y({color:16317180,roughness:.55}),ce=new Y({color:2696484,roughness:.6}),Ee=new S(new B(.6,he,Ct),new Y({color:16446432,roughness:.78}));Ee.position.set(Ft+It/2,he/2,I),i.add(Ee);for(const _t of[-1,1]){const j=new S(new B(It,he,.6),r);j.position.set(Ft,he/2,I+_t*(Ct/2)),i.add(j)}const q=new S(new ai(o*.58,4.8,4),c);q.rotation.y=Math.PI/4,q.position.set(Ft,16.9,I),i.add(q);const Ot=document.createElement("canvas");Ot.width=256,Ot.height=256;const dt=Ot.getContext("2d");for(let _t=0;_t<4;_t++)for(let j=0;j<4;j++)dt.fillStyle=(j+_t)%2===0?"#f5ebe0":"#8c4a32",dt.fillRect(j*64,_t*64,64,64);const Mt=new en(Ot);Mt.wrapS=an,Mt.wrapT=an,Mt.colorSpace=Ce,Mt.repeat.set(14,14);const Bt=new Y({map:Mt,roughness:.45}),O=new S(new Gt(s-.65,s-.65,.2,24),Bt);O.scale.set(1,1,o/s),O.position.set(0,.1,I),O.receiveShadow=!0,i.add(O);const et=new S(new B(6.4,.2,ht+1.2),Bt);et.position.set(H+.3,.1,I),i.add(et);const it=new S(new B(It,.2,Ct),Bt);it.position.set(Ft,.1,I),i.add(it);const ct=new S(new B(s*2.1,.04,2.2),ae);ct.position.set(s*.18,.22,I),i.add(ct);for(let _t=0;_t<10;_t++){const j=_t/10*Math.PI*2;if(Math.abs(Math.sin(j))<.25)continue;const Tt=Math.cos(j)*(s-1),Ut=I+Math.sin(j)*(o-1),zt=new S(new B(1.1,p,.9),re);zt.position.set(Tt,p/2,Ut),zt.rotation.y=-j+Math.PI/2,i.add(zt);const jt=new S(new B(1.35,.85,1.1),u);jt.position.set(Tt,p-.5,Ut),jt.rotation.y=-j+Math.PI/2,i.add(jt)}for(const _t of[-1,1])for(let j=0;j<7;j++){const Tt=-s*.52+j*2.2,Ut=I+_t*3.4,zt=new S(new B(.65,.55,3.8),Ht);zt.position.set(Tt,.45,Ut),i.add(zt);const jt=new S(new B(.14,1.05,3.8),Ht);jt.position.set(Tt-.28,.72,Ut),i.add(jt)}const lt=new S(new Gt(1,.65,2.1,8),u);lt.position.set(s*.35,3.8,I-o*.42),i.add(lt);const bt=new S(new B(6.2,.45,Ct*.72),ae);bt.position.set(Ft+It*.15,.32,I),i.add(bt);const ne=new S(new B(1.4,1.25,3.6),me);ne.position.set(Ft+It*.25,1.15,I),i.add(ne);const de=new S(new B(.9,1.8,1.1),u);de.position.set(Ft+It*.32,2.3,I),i.add(de);const Kt=new S(new B(.5,9.2,4.8),u);Kt.position.set(Ft+It*.43,6.2,I),i.add(Kt);const Zt=new S(new B(.55,8.2,4),ce);Zt.position.set(Ft+It*.42,6.2,I),i.add(Zt);for(const _t of[-1,1]){const j=new S(new Gt(.35,.45,2.6,8),me);j.position.set(Ft+It*.36,3.2,I+_t*3),i.add(j)}const ee=new or(16770229,2.2,42,1.2);ee.position.set(0,12,I),i.add(ee);const se=new or(16772565,2.4,28,1.2);se.position.set(Ft,7.5,I),i.add(se)}function pr(i,t,e){const n=[new mt(i,0),new mt(i*.95,t*.22),new mt(i*.52,t*.5),new mt(i*.62,t*.68),new mt(i*.18,t*.92),new mt(.02,t)],s=new _i(n,12);return new S(s,e)}function Cn(i,t){const e=new xe,n=new S(new B(.16,i,.16),t);n.position.y=i/2,e.add(n);const s=new S(new B(i*.55,.16,.16),t);return s.position.y=i*.72,e.add(s),e}function nx(i,t){const e=Math.max(22,Math.min(38,t.width)),n=Math.max(11,Math.min(16,t.depth)),s=new Y({color:16707722,roughness:.8}),o=new Y({color:8138002,roughness:.72}),r=new Y({color:4674921,roughness:.5,metalness:.4}),a=new S(new B(e,8.5,n),s);a.position.set(0,4.25,0),i.add(a);const c=new S(new B(e+1.5,2.8,n+1.5),o);c.position.set(0,9.9,0),i.add(c);const l=new S(new B(e*.36,11,n+1),s);l.position.set(0,5.5,0),i.add(l);const h=new S(new B(e+8,.35,5),r);h.position.set(0,3.6,n/2+2.5),i.add(h)}function ix(i,t){i.rotation.y=Math.PI/2;const e=Math.max(5.2,Math.min(7.2,t.width)),n=Math.max(6.8,Math.min(9.5,t.depth)),s=3.8,o=2.6,r=new Y({color:15982491,roughness:.78}),a=new Y({color:16317180,roughness:.7}),c=new Y({color:8138002,roughness:.85}),l=new Y({color:3883596,roughness:.55,metalness:.2}),h=new Y({color:3875604,roughness:.75}),u=new Y({color:1976635,roughness:.3,metalness:.25}),f=new Y({color:6583435,roughness:.85}),d=new S(new B(e+.16,.45,n+.16),c);d.position.set(0,.225,0),i.add(d);const g=new S(new B(e,s,n),r);g.position.set(0,s/2,0),i.add(g);for(const k of[-1,1])for(const Z of[-1,1]){const N=new S(new B(.45,s,.45),a);N.position.set(k*(e/2-.18),s/2,Z*(n/2-.18)),i.add(N)}const x=new S(new B(e+.3,.28,n+.3),a);x.position.set(0,s,0),i.add(x);const m=Rn(e+.45,n+.4,o,!1,l);m.position.set(0,s+.1,0),i.add(m);for(const k of[-1,1]){const Z=Mi(e-.15,o-.15,r);Z.position.set(0,s+.1,k*(n/2+.04)),k<0&&(Z.rotation.y=Math.PI),i.add(Z)}const p=n/2+.05,v=new S(new B(2.2,2.9,.16),a);v.position.set(0,1.45,p),i.add(v);const M=new S(new B(1.65,2.5,.22),h);M.position.set(0,1.25,p+.02),i.add(M);const _=new S(new Gt(.55,.55,.14,16),a);_.rotation.x=Math.PI/2,_.position.set(0,s+1.05,p+.02),i.add(_);const R=new S(new Gt(.42,.42,.18,16),u);R.rotation.x=Math.PI/2,R.position.set(0,s+1.05,p+.03),i.add(R);for(const k of[-1,1]){const Z=new S(new B(.16,.9,.75),a);Z.position.set(k*(e/2+.03),2.1,0),i.add(Z);const N=new S(new B(.2,.7,.55),u);N.position.set(k*(e/2+.04),2.1,0),i.add(N)}const T=n*.18,P=s+o-.3,C=new S(new B(1.35,.7,1.35),h);C.position.set(0,P,T),i.add(C);for(const k of[-.5,.5])for(const Z of[-.5,.5]){const N=new S(new B(.18,1.5,.18),h);N.position.set(k,P+1.1,T+Z),i.add(N)}const y=new S(new ai(.28,.42,10),f);y.position.set(0,P+1.2,T),i.add(y);const w=pr(.88,1.8,l);w.position.set(0,P+1.85,T),i.add(w);const b=Cn(.85,h);b.position.set(0,P+3.65,T),i.add(b);const D=e*.32,z=n/2+.95,F=new S(new B(.75,1.4,.75),f);F.position.set(D,.7,z),i.add(F);const U=Cn(1.35,h);U.position.set(D,1.4,z),i.add(U)}function Ns(i,t,e){const n=Math.sin(i),s=Math.cos(i);return n*t+s*e<0?i+Math.PI:i}function sx(i,t){const e=We(15.8894901,49.0947286),n=We(15.8901323,49.0946135),s=n.x-e.x,o=n.z-e.z,r=Math.hypot(s,o),a=14.5,c=14.4,l=3.8,h=(e.x+n.x)/2,u=(e.z+n.z)/2,f=-o/r,d=s/r,g=h+f*(a/2-.4),x=u+d*(a/2-.4),m=new xe;m.position.set(g-t.centerX,0,x-t.centerZ),m.rotation.y=Math.atan2(-o,s);const p=new Y({color:15985616,roughness:.78}),v=new Y({color:16710888,roughness:.7}),M=new Y({map:Ai("tile"),color:12131356,roughness:.58}),_=new Y({color:3359061,roughness:.45,metalness:.4}),R=new Y({color:1976635,roughness:.3,metalness:.25}),T=new Y({color:10105874,roughness:.7}),P=new S(new B(r,c,a),p);P.position.set(0,c/2,0),m.add(P);for(const st of[.8,4.1,4.7,9.5,c]){const ft=new S(new B(r+.5,.32,a+.5),v);ft.position.set(0,st,0),m.add(ft)}const C=Rn(r-8,a+.6,l,!0,M);C.position.set(0,c,0),m.add(C);const y=11.5,w=22.5;for(const st of[-1,1]){const ft=st*(r/2-y/2),pt=a/2+w/2-1,at=new S(new B(y,c-.4,w),p);at.position.set(ft,(c-.4)/2,pt),m.add(at);const gt=Rn(y+.6,w+.6,l-.4,!1,M);gt.position.set(ft,c-.4,pt),m.add(gt);for(let xt=-1;xt<=1;xt++)for(const Rt of[2.4,7.1,11.8])for(const H of[-1,1]){const K=new S(new B(.2,2.2,1.1),R);K.position.set(ft+H*(y/2+.05),Rt,pt+xt*4.2),m.add(K)}}const b=10.5,D=a+1.8,z=c+.8;for(const st of[-1,1]){const ft=st*(r/2-b/2),pt=new S(new B(b,z,D),p);pt.position.set(ft,z/2,0),m.add(pt);const at=new S(new B(b+.5,.5,D+.5),v);at.position.set(ft,z,0),m.add(at);const gt=new S(new Ve(b*.48,16,12,0,Math.PI*2,0,Math.PI*.5),M);gt.scale.set(1,.95,D/b),gt.position.set(ft,z+.1,0),m.add(gt);for(const Rt of[-1,1]){const H=new S(new B(b*.58,2.4,.5),v);H.position.set(ft,z+1.2,Rt*(D/2-.1)),m.add(H);const K=Mi(b*.62,1.5,v);K.position.set(ft,z+2.4,Rt*(D/2+.16)),Rt<0&&(K.rotation.y=Math.PI),m.add(K);const I=new S(new Gt(.55,.55,.6,14),R);I.rotation.x=Math.PI/2,I.position.set(ft,z+1.35,Rt*(D/2-.05)),m.add(I)}const xt=new S(new B(2.6,2.2,2.6),_);xt.position.set(ft,z+b*.48+.8,0),m.add(xt)}const F=8.4,U=a+1.4,k=new S(new B(F,c+.4,U),p);k.position.set(0,(c+.4)/2,0),m.add(k);for(const st of[-1,1]){const ft=st*(U/2+.05),pt=st===-1;for(const Rt of[-1.6,1.6]){if(pt){const H=new S(new B(1.7,3.3,.28),T);H.position.set(Rt,1.65,ft),m.add(H)}else{const H=new S(new B(1.4,2.3,.24),R);H.position.set(Rt,2.4,ft),m.add(H)}for(const H of[7.1,11.8]){const K=new S(new B(1.4,2.5,.24),R);K.position.set(Rt,H,ft),m.add(K)}}const at=new S(new B(4.8,2.4,.5),v);at.position.set(0,c+1.4,st*(U/2-.1)),m.add(at);const gt=new S(new Gt(1.8,1.8,.5,16,1,!1,0,Math.PI),M);gt.rotation.z=Math.PI/2,gt.rotation.y=Math.PI/2,gt.position.set(0,c+2.6,st*(U/2-.1)),m.add(gt);const xt=new S(new Gt(.65,.65,.6,14),R);xt.rotation.x=Math.PI/2,xt.position.set(0,c+1.6,st*(U/2-.05)),m.add(xt)}const Z=[2.4,7.1,11.8],N=[];N.push(-r/2+b*.28,-r/2+b*.72);const nt=F/2+1.2,Et=(r/2-b-1.2-nt)/4;for(let st=0;st<5;st++)N.push(-(nt+st*Et)),N.push(nt+st*Et);N.push(r/2-b*.72,r/2-b*.28);for(const st of N){const pt=(Math.abs(st)>r/2-b?D:a)/2+.05;for(const at of[-1,1])for(let gt=0;gt<Z.length;gt++){const xt=Z[gt],Rt=new S(new B(1.45,2.75,.16),v);Rt.position.set(st,xt,at*pt),m.add(Rt);const H=new S(new B(1.05,2.3,.22),R);if(H.position.set(st,xt,at*(pt+.02)),m.add(H),gt===1){const K=Mi(1.65,.55,v);K.position.set(st,xt+1.45,at*(pt+.1)),at<0&&(K.rotation.y=Math.PI),m.add(K)}}}const Lt=new Y({color:6045747,roughness:.9}),Jt=new Y({color:2255658,roughness:.88}),tt=new Y({color:12131356,roughness:.65});for(const st of[-3.5,4.5]){const ft=r/2+6.5,pt=new S(new Gt(.32,.45,5.5,8),Lt);pt.position.set(ft,2.75,st),m.add(pt);const at=new S(new Vi(4.2,1),Jt);at.position.set(ft,8.2,st),m.add(at)}for(const st of[r/2+12,r/2+16]){const ft=new S(new B(2.1,.55,.7),tt);ft.position.set(st,.45,-a/2-1.5),m.add(ft)}i.add(m)}function ox(i,t){const e=Math.max(6.5,Math.min(9,t.width)),n=Math.max(9,Math.min(13,t.depth)),s=4.8,o=3.2,r=new Y({color:16048285,roughness:.78}),a=new Y({color:16317180,roughness:.7}),c=new Y({map:Ai("tile"),color:12730636,roughness:.65}),l=new Y({color:4531993,roughness:.75}),h=new Y({color:1976635,roughness:.3}),u=new S(new B(e,s,n),r);u.position.set(0,s/2,0),i.add(u);for(const v of[-1,1])for(const M of[-1,1]){const _=new S(new B(.6,s,.6),a);_.position.set(v*(e/2-.2),s/2,M*(n/2-.2)),i.add(_)}const f=new S(new B(e+.4,.35,n+.4),a);f.position.set(0,s,0),i.add(f);const d=Rn(e+.5,n+.4,o,!1,c);d.position.set(0,s+.1,0),i.add(d);for(const v of[-1,1]){const M=Mi(e-.1,o-.1,r);M.position.set(0,s+.1,v*(n/2+.05)),v<0&&(M.rotation.y=Math.PI),i.add(M)}const g=n/2+.08,x=new S(new B(1.7,2.9,.2),l);x.position.set(0,1.45,g),i.add(x);const m=new S(new Gt(.45,.45,.2,14),h);m.rotation.x=Math.PI/2,m.position.set(0,s+1.2,g),i.add(m);const p=Cn(.9,a);p.position.set(0,s+o+.1,g-.1),i.add(p)}function rx(i,t){const e=Math.max(4.8,Math.min(6.4,t.width)),n=Math.max(5.8,Math.min(7.8,t.depth)),s=3.6,o=2.2,r=new Y({color:15850908,roughness:.78}),a=new Y({color:16317180,roughness:.7}),c=new Y({map:Ai("tile"),color:12131356,roughness:.65}),l=new Y({color:3875604,roughness:.75}),h=new Y({color:1976635,roughness:.3}),u=new Y({color:6583435,roughness:.85}),f=new S(new B(e,s,n),r);f.position.set(0,s/2,0),i.add(f);const d=new S(new B(e+.35,.28,n+.35),a);d.position.set(0,s,0),i.add(d);const g=Rn(e+.4,n+.4,o,!1,c);g.position.set(0,s+.1,0),i.add(g);const x=2.1,m=2.8,p=n/2-x/2-.2,v=new S(new B(x,m,x),r);v.position.set(0,s+m/2+.4,p),i.add(v);const M=new S(new ai(x*.78,1.8,4),c);M.rotation.y=Math.PI/4,M.position.set(0,s+m+1.3,p),i.add(M);const _=Cn(.85,l);_.position.set(0,s+m+2.2,p),i.add(_);const R=new S(new B(.65,1,.2),h);R.position.set(0,s+m*.65+.4,p+x/2+.02),i.add(R);const T=new S(new B(1.4,2.3,.2),l);T.position.set(0,1.15,n/2+.05),i.add(T);const P=new S(new B(.7,1.3,.7),u);P.position.set(e*.35,.65,n/2+1.1),i.add(P);const C=Cn(1.4,u);C.position.set(e*.35,1.3,n/2+1.1),i.add(C)}function ax(i,t){const e=Math.max(2.6,Math.min(3.8,Math.max(t.width,t.depth)*.48)),n=3.4,s=new Y({color:15983273,roughness:.78}),o=new Y({map:Ai("tile"),color:12730636,roughness:.62}),r=new Y({color:3883596,roughness:.5,metalness:.25}),a=new Y({color:3875604,roughness:.75}),c=new S(new Gt(e,e,n,6),s);c.position.set(0,n/2,0),i.add(c);const l=new S(new ai(e+.35,2.8,6),o);l.position.set(0,n+1.4,0),i.add(l);const h=new S(new Gt(.65,.7,1.8,6),r);h.position.set(0,n+3.1,0),i.add(h);const u=pr(.8,1.5,r);u.position.set(0,n+4,0),i.add(u);const f=Cn(.8,a);f.position.set(0,n+5.5,0),i.add(f)}function cx(i,t,e){const n=e?e.length*.96:Math.max(18,Math.min(26,Math.max(t.width,t.depth)*.95)),s=e?e.thickness*.92:Math.max(6.5,Math.min(9.5,Math.min(t.width,t.depth))),o=3.8,r=new xe;r.rotation.y=e?Ns(e.angle,-1,0):-Math.PI/2;const a=new Y({color:10139864,roughness:.72}),c=new Y({color:4674921,roughness:.45,metalness:.35}),l=new Y({color:1981066,roughness:.5}),h=new Y({color:13358561,roughness:.4,metalness:.5}),u=new Y({color:3718648,roughness:.15,metalness:.2,transparent:!0,opacity:.55}),f=new Y({color:1976635,roughness:.5,metalness:.4}),d=new Y({color:14862986,roughness:.9}),g=new Y({color:4145994,roughness:.92}),x=new Y({color:15680580,emissive:15680580,emissiveIntensity:.8}),m=new S(new B(n,o,s),a);m.position.set(0,o/2,0),r.add(m);const p=new S(new B(n+1.4,.35,s+2.2),c);p.position.set(0,o+.55,.4),p.rotation.x=.09,r.add(p);const v=new S(new B(n*.65,.65,.25),l);v.position.set(-n*.12,o-.15,s/2+.85),r.add(v);for(let b=-2;b<=2;b++){const D=b*(n*.18),z=new S(new B(3,2.5,.16),h);z.position.set(D,1.45,s/2+.05),r.add(z);const F=new S(new B(2.65,2.2,.2),u);F.position.set(D,1.45,s/2+.06),r.add(F)}const M=new S(new B(n+12,.12,6.5),d);M.position.set(0,.06,s/2+3.25),r.add(M);const _=new S(new B(n+16,.08,8.5),g);_.position.set(0,.04,s/2+10.75),r.add(_);const R=new S(new B(n+10,.12,4.2),d);R.position.set(0,.06,s/2+17.1),r.add(R);const T=(b,D,z=0)=>{const F=new xe;F.position.set(b,0,D),F.rotation.y=z;const U=new S(new B(6.8,.14,2.1),f);U.position.set(0,2.55,0),U.rotation.x=.08,F.add(U);const k=new S(new B(6.5,2.35,.08),u);k.position.set(0,1.25,-.85),F.add(k);for(const Z of[-3.1,0,3.1]){const N=new S(new B(.12,2.55,.12),f);N.position.set(Z,1.27,-.85),F.add(N)}r.add(F)};T(-2,s/2+3.2,0),T(-1.5,s/2+16.5,Math.PI);const P=n/2+2.8,C=s/2+2.2;for(const b of[-.6,.6]){const D=new S(new B(.12,3.1,.12),f);D.position.set(P+b,1.55,C),r.add(D)}const y=new S(new B(1.7,.45,.18),f);y.position.set(P,2.85,C),r.add(y);const w=new S(new B(1.45,.28,.2),x);w.position.set(P,2.85,C),r.add(w);for(let b=0;b<3;b++){const D=new S(new Gt(.85,.85,2.1,12),h);D.rotation.z=Math.PI/2,D.position.set(n/2+4.8+b*2.2,.85,.5),r.add(D)}i.add(r)}function lx(i,t,e){const n=e?e.thickness*.94:Math.max(12,Math.min(18,t.width*.92)),s=e?e.length*.94:Math.max(9.5,Math.min(13,t.depth*.92));e&&(i.rotation.y=Ns(e.angle,0,1)+Math.PI/2);const o=new Y({color:14604232,roughness:.82}),r=new Y({color:7893356,roughness:.9}),a=new Y({color:3875604,roughness:.8}),c=3.2,l=14.5,h=-n/2+c/2,u=new S(new B(c,l,c),o);u.position.set(h,l/2,-s/2+c/2),i.add(u);const f=new S(new B(c+.5,.35,c+.5),r);f.position.set(h,l+.17,-s/2+c/2),i.add(f);const d=new S(new Gt(.45,.3,.5,10),r);d.position.set(h,l+.6,-s/2+c/2),i.add(d);for(const g of[3.5,6.5,9.5,12.2]){const x=new S(new B(1.7,1.8,.16),a);x.position.set(h,g,-s/2-.05),i.add(x)}}function hx(i,t,e){const n=e?e.length*.96:Math.max(24,Math.min(34,Math.max(t.width,t.depth)*.92)),s=e?e.thickness*.92:Math.max(10,Math.min(14,Math.min(t.width,t.depth)));e&&(i.rotation.y=Ns(e.angle,-.5,.86));const o=new Y({color:14870768,roughness:.78}),r=new Y({color:4674921,roughness:.45,metalness:.35}),a=new Y({color:14427686,roughness:.55}),c=new Y({color:1976635,roughness:.4,metalness:.25}),l=new Y({color:16317180,roughness:.5}),h=new Y({color:988970,roughness:.2,metalness:.3}),u=n*.56,f=6.2,d=n*.22,g=new S(new B(u,f,s),o);g.position.set(d,f/2,0),i.add(g);const x=Rn(u+.8,s+1,2.8,!0,r);x.position.set(d,f,0),i.add(x);const m=s/2+.08,p=new S(new B(u-.6,.55,.45),a);p.position.set(d,4.65,m+.1),i.add(p);const v=(u-2.2)/3;for(let D=0;D<3;D++){const z=d-v+D*v,F=new S(new B(v-.85,4.35,.2),c);F.position.set(z,2.18,m),i.add(F);const U=new S(new B(v-.85,.52,.24),l);U.position.set(z,1.05,m),i.add(U);const k=new S(new B(v-.85,.22,.24),a);k.position.set(z,.11,m),i.add(k)}const M=n*.44,_=4.9,R=-n*.28,T=new S(new B(M,_,s*.9),o);T.position.set(R,_/2,0),i.add(T);const P=Rn(M+.8,s*.9+1.2,2,!0,r);P.position.set(R,_,0),i.add(P);const C=s*.9/2+.06,y=new S(new B(M*.78,.75,.18),h);y.position.set(R,2.1,C),i.add(y);const w=new S(new B(M*.72,.7,.18),h);w.position.set(R,4.3,C),i.add(w);for(const D of[-M*.42,-M*.05]){const z=new S(new Gt(.1,.1,3.6,8),a);z.position.set(R+D,1.8,C+.45),i.add(z)}const b=new S(new B(2.6,3.2,s*.65),a);b.position.set(d+u/2+1.2,1.6,0),i.add(b)}function ux(i,t,e){const n=e?e.length*.96:Math.max(24,Math.min(36,t.width*.92)),s=e?Math.min(20,e.thickness*.92):16;e&&(i.rotation.y=Ns(e.angle,0,1));const o=new Y({color:6043690,roughness:.78}),r=new Y({color:4531993,roughness:.85}),a=new Y({color:12761766,roughness:.88}),c=new Y({color:1976635,roughness:.25,metalness:.35}),l=new Y({color:3878703,roughness:.5,metalness:.2}),h=new Y({color:16317180,roughness:.55}),u=n*.92,f=11.2,d=-n*.04,g=s/2+.12,x=u*.58,m=new S(new B(x,3.25,.22),o);m.position.set(d-u*.14,1.625,g),i.add(m);const p=u*.44,v=d-u*.2,M=new S(new B(p,.75,2.2),a);M.position.set(v,.375,g+1.15),i.add(M);const _=new S(new B(p+.2,.14,2.35),r);_.position.set(v,2.85,g+1.15),i.add(_);for(const F of[-p*.45,-p*.15,p*.15,p*.45]){const U=new S(new B(.12,2.1,.12),r);U.position.set(v+F,1.8,g+2.15),i.add(U)}const R=d+u*.28,T=u*.28,P=new S(new B(T,3,.18),c);P.position.set(R,1.5,g),i.add(P);for(const F of[-T*.48,-T*.16,T*.16,T*.48]){const U=new S(new B(.09,3.05,.24),l);U.position.set(R+F,1.52,g+.02),i.add(U)}for(let F=0;F<3;F++){const U=new S(new B(T*.9,.18,.45),a);U.position.set(R,.09+F*.16,g+1.2-F*.38),i.add(U)}const C=document.createElement("canvas");C.width=512,C.height=128;const y=C.getContext("2d");y.fillStyle="#f8fafc",y.fillRect(0,0,512,128),y.strokeStyle="#cbd5e1",y.lineWidth=6,y.strokeRect(4,4,504,120),y.fillStyle="#1e293b",y.font="bold 54px sans-serif",y.textAlign="center",y.textBaseline="middle",y.fillText("HOTEL OPERA",256,68);const w=new en(C);w.colorSpace=Ce;const b=new Y({map:w,roughness:.45}),D=new S(new B(T*1.06,.95,.3),[h,h,h,h,b,h]);D.position.set(R,3.55,g+.25),i.add(D);const z=9;for(let F=0;F<z;F++){const U=d-u*.44+F/(z-1)*(u*.88),k=new S(new B(.18,.55,.22),a);k.position.set(U,f-.35,g+.06),i.add(k)}}function dx(i,t,e){const n=e?e.thickness*.92:Math.max(20,Math.min(34,t.width*.92)),s=e?e.length:Math.max(24,Math.min(40,t.depth)),o=8.6;e&&(i.rotation.y=Ns(e.angle,0,1)+Math.PI/2);const r=new xe;r.position.set(0,0,s/2+.35),i.add(r);const a=new Y({color:14860397,roughness:.75}),c=new Y({color:6044206,roughness:.85}),l=new Y({color:15047237,roughness:.72}),h=new Y({color:15357964,roughness:.5}),u=new Y({color:14870768,roughness:.8}),f=new Y({color:1976635,roughness:.25,metalness:.3}),d=new S(new B(n*.92,2.5,.25),f);d.position.set(0,1.75,-.25),r.add(d);const g=new S(new B(n,1,.45),u);g.position.set(0,.5,1.2),r.add(g);const x=new S(new B(n,o-3.6,.4),c);x.position.set(0,3.6+(o-3.6)/2,.05),r.add(x);const m=6,p=n/m;for(let v=0;v<m;v++){const M=-n/2+p*(v+.5),_=new S(new B(p*.72,o-3.7,.38),a);_.position.set(M-p*.1,3.6+(o-3.7)/2,.35),r.add(_);const R=new S(new B(p*.2,3.2,.25),f);R.position.set(M+p*.36,6.4,.25),r.add(R);const T=new S(new B(.55,3.6,.55),l);T.position.set(M-p*.38,1.8,.25),r.add(T);const P=new S(new B(1.1,.65,.18),h);P.position.set(M,3.2,.28),r.add(P)}}function fx(i,t){const e=Math.max(16,Math.min(24,t.width*.92)),n=Math.max(12,Math.min(18,t.depth*.92)),s=9.2,o=new Y({color:15448405,roughness:.76}),r=new Y({color:16710119,roughness:.7}),a=new Y({map:Ai("tile"),color:12076328,roughness:.65}),c=new Y({color:1976635,roughness:.3}),l=new S(new B(e,s,n),o);l.position.set(0,s/2,0),i.add(l);const h=new S(new B(e+.5,.45,n+.5),r);h.position.set(0,s,0),i.add(h);const u=Rn(e+.6,n+.6,3.2,!0,a);u.position.set(0,s,0),i.add(u);const f=new S(new Ve(3.2,14,10,0,Math.PI*2,0,Math.PI*.5),a);f.position.set(0,s+1.8,0),i.add(f);for(let d=-2;d<=2;d++)for(const g of[2.6,6.4])for(const x of[-1,1]){const m=new S(new B(1.4,2.2,.2),c);m.position.set(d*(e*.17),g,x*(n/2+.05)),i.add(m)}}function px(i,t){const e=Math.max(5.8,Math.min(8.2,t.width)),n=Math.max(6.8,Math.min(9.5,t.depth)),s=4.6,o=2.8,r=new Y({color:16117468,roughness:.78}),a=new Y({color:16317180,roughness:.72}),c=new Y({map:Ai("tile"),color:12076328,roughness:.65}),l=new Y({color:3883596,roughness:.48,metalness:.3}),h=new Y({color:3875604,roughness:.78}),u=new Y({color:9741240,roughness:.85}),f=n*.65,d=new S(new B(e,s,f),r);d.position.set(0,s/2,-n*.15),i.add(d);const g=new S(new B(e+.35,.25,f+.35),c);g.position.set(0,s,-n*.15),i.add(g);const x=Rn(e+.4,f+.4,o,!1,c);x.position.set(0,s+.1,-n*.15),i.add(x);const m=-n*.15+f/2,p=Mi(e-.1,o+.4,r);p.position.set(0,s+.1,m+.05),i.add(p);const v=Cn(.9,u);v.position.set(0,s+o+.45,m),i.add(v);const M=e*.34,_=3.5,R=m+M*.72,T=new S(new Gt(M,M,_,18),a);T.position.set(0,_/2,R),i.add(T);const P=new S(new ai(M+.3,1.8,18),c);P.position.set(0,_+.9,R),i.add(P);const C=new S(new B(1.7,2.35,.25),u);C.position.set(0,1.18,R+M-.02),i.add(C);const y=new S(new B(1.35,2.1,.28),h);y.position.set(0,1.05,R+M),i.add(y);const w=_+1.3,b=new S(new Gt(.62,.68,1,6),l);b.position.set(0,w+.5,R),i.add(b);const D=new S(new Gt(.58,.62,1.1,6),l);D.position.set(0,w+1.55,R),i.add(D);const z=pr(.7,1.4,l);z.position.set(0,w+2.1,R),i.add(z);const F=Cn(.75,l);F.position.set(0,w+3.5,R),i.add(F);for(let Z=0;Z<4;Z++){const N=new S(new B(2.6,.16,.42),u);N.position.set(0,.08+(3-Z)*.14,R+M+.4+Z*.4),i.add(N)}const U=new S(new B(.55,1.1,.55),u);U.position.set(-M-.7,.55,R+.3),i.add(U);const k=Cn(1.25,h);k.position.set(-M-.7,1.1,R+.3),i.add(k)}function mx(i,t,e){const n=e?e.thickness*.98:Math.max(10,Math.min(14,t.width*.94)),s=e?e.length:Math.max(8,Math.min(12,t.depth*.94)),o=Math.min(10.5,s*.95),r=6.2,a=2.8;e&&(i.rotation.y=Ns(e.angle+Math.PI/2,0,-1));const c=(s-o)/2+.35,l=new xe;l.position.set(0,0,c),i.add(l);const h=new Y({color:11896139,roughness:.8}),u=new Y({color:15857145,roughness:.65}),f=new Y({color:4531993,roughness:.68}),d=new Y({color:3875604,roughness:.7}),g=new Y({color:1976635,roughness:.25,metalness:.25}),x=new Y({color:3359061,roughness:.2,metalness:.35}),m=new S(new B(n,r,o),h);m.position.set(0,r/2,0),l.add(m);const p=Rn(n+.4,o+.5,a,!0,f);p.position.set(0,r,0),l.add(p);for(let P=0;P<4;P++){const C=-n*.32+P*(n*.21),y=new S(new B(.95,.18,1.15),x);y.position.set(C,r+a*.52,o*.24),y.rotation.x=.52,l.add(y)}const v=o/2+.04,M=new S(new B(n*.48,2.75,.16),u);M.position.set(-n*.16,1.38,v),l.add(M);const _=new S(new B(n*.26,2.1,.2),d);_.position.set(-n*.24,1.05,v+.02),l.add(_);const R=new S(new B(n*.12,2.3,.2),g);R.position.set(-n*.02,1.15,v+.02),l.add(R);const T=(P,C,y,w)=>{const b=new S(new B(y+.35,w+.35,.14),u);b.position.set(P,C,v),l.add(b);const D=new S(new B(y,w,.18),g);D.position.set(P,C,v+.02),l.add(D)};T(n*.26,1.55,n*.22,1.45),T(-n*.26,4.35,n*.24,1.5),T(-n*.02,4.35,n*.09,1.45),T(n*.26,4.35,n*.22,1.45)}function gx(i,t){const n=[[15.883091,49.100311],[15.883006,49.100219],[15.882948,49.100165],[15.88289,49.100099],[15.882838,49.100033],[15.882809,49.100011],[15.882767,49.099994],[15.882718,49.100006],[15.882683,49.100044],[15.882663,49.100125],[15.882644,49.100203],[15.882611,49.100303],[15.882587,49.100389],[15.882577,49.100451],[15.882573,49.10048],[15.882581,49.100505],[15.882617,49.100518],[15.882693,49.100521],[15.882746,49.100508],[15.88284,49.100464],[15.882914,49.100415],[15.882985,49.100354],[15.883027,49.100327]].map(([R,T])=>We(R,T)),s=We(co.ebott.lon,co.ebott.lat),o=t.getSurfaceHeight(s.x,s.z),r=new xe;r.position.set(s.x,o,s.z);const a=n.map(R=>({x:R.x-s.x,z:R.z-s.z})),c=5.8,l=[{scale:.88,h:.12},{scale:.72,h:c*.28},{scale:.54,h:c*.58},{scale:.34,h:c*.84},{scale:.15,h:c}],h=[],u=[],f=a.length,d=[];for(let R=0;R<l.length;R++){const T=l[R],P=R/(l.length-1),C=[];for(const y of a){const w=y.x*T.scale,b=y.z*T.scale,z=(t.getSurfaceHeight(s.x+w,s.z+b)-o)*(1-P)+T.h;h.push(w,z,b),C.push(z)}d.push(C)}for(let R=0;R<l.length-1;R++){const T=R*f,P=(R+1)*f;for(let C=0;C<f;C++){const y=(C+1)%f;u.push(T+C,T+y,P+C),u.push(T+y,P+y,P+C)}}const g=new Pe;g.setAttribute("position",new le(h,3)),g.setIndex(u),g.computeVertexNormals();const x=new Y({color:3046706,roughness:.92,side:Ae,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),m=new S(g,x);m.castShadow=!0,m.receiveShadow=!0,r.add(m);const p=new Y({color:988970,roughness:.95}),v=new S(new Gt(2.3,1.6,.45,16),p);v.position.set(0,c-.12,0),r.add(v);const M=new Y({color:6045747,roughness:.9}),_=new Y({color:1793568,roughness:.88});for(let R=0;R<8;R++){const T=Math.floor(R/8*f),P=a[T],C=P.x*.56,y=P.z*.56,w=d[2][T],b=new S(new Gt(.18,.25,2.2,7),M);b.position.set(C,w+1,y),r.add(b);const D=new S(new Vi(1.75,1),_);D.position.set(C,w+2.8,y),r.add(D)}return i.add(r),{pos:s,baseY:o,peakH:c}}function xx(i,t,e=null){const n=new xe,s=new Y({color:14078929,roughness:.92,side:Ae,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),o=new Y({color:9741240,roughness:.78}),r=new Y({color:959977,roughness:.15,metalness:.35}),a=new Y({color:16043883,roughness:.76}),c=new Y({color:16710119,roughness:.7}),l=new Y({color:7887944,roughness:.65}),h=new Y({color:15381256,roughness:.3,metalness:.75}),u=new Y({color:6045747,roughness:.9}),f=new Y({color:3046706,roughness:.88}),d=new Y({color:10105874,roughness:.75}),x=[[15.89222,49.09433],[15.89333,49.09468],[15.89335,49.09424],[15.893,49.09419]].map(([at,gt])=>We(at,gt)),m=[],p=8;for(let at=0;at<x.length;at++){const gt=x[at],xt=x[(at+1)%x.length];for(let Rt=0;Rt<p;Rt++){const H=Rt/p;m.push({x:gt.x+(xt.x-gt.x)*H,z:gt.z+(xt.z-gt.z)*H})}}const v=new Yn;m.forEach((at,gt)=>{gt===0?v.moveTo(at.x,-at.z):v.lineTo(at.x,-at.z)}),v.closePath();const M=new qi(v);M.rotateX(-Math.PI/2);const _=M.attributes.position;for(let at=0;at<_.count;at++){const gt=_.getX(at),xt=_.getZ(at);_.setY(at,t.getSurfaceHeight(gt,xt)+.08)}M.computeVertexNormals();const R=new S(M,s);R.receiveShadow=!0,R.renderOrder=1,n.add(R);const T=14.5,P=40,C=201.5,y=7.5,w=new Y({color:4674921,roughness:.9,side:Ae,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),b=new zs({color:16317180,side:Ae,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),D=new Xn(T,P,6,14);D.rotateX(-Math.PI/2);const z=D.attributes.position;for(let at=0;at<z.count;at++){const gt=C+z.getX(at),xt=y+z.getZ(at);z.setY(at,t.getSurfaceHeight(gt,xt)+.15)}D.computeVertexNormals();const F=new S(D,w);F.position.set(C,0,y),F.receiveShadow=!0,F.renderOrder=2,n.add(F);for(let at=-11.75;at<=26.8;at+=5.5)for(const gt of[197,206]){const xt=new Xn(4.4,.14);xt.rotateX(-Math.PI/2);const Rt=new S(xt,b);Rt.position.set(gt,t.getSurfaceHeight(gt,at)+.17,at),Rt.renderOrder=3,n.add(Rt)}const U=We(15.892989,49.094367),k=t.getSurfaceHeight(U.x,U.z),Z=new S(new Gt(3.2,3.4,.85,8),o);Z.position.set(U.x,k+.425,U.z),Z.castShadow=!0,Z.receiveShadow=!0,n.add(Z);const N=new S(new Gt(2.75,2.75,.88,8),r);N.position.set(U.x,k+.45,U.z),n.add(N);const nt=new S(new Gt(.45,.55,1.9,8),o);if(nt.position.set(U.x,k+.95,U.z),n.add(nt),e){const at=[];for(let gt=0;gt<8;gt++){const xt=gt/8*Math.PI*2;at.push({x:U.x+Math.cos(xt)*3.4,z:U.z+Math.sin(xt)*3.4})}e.addBuilding({minX:U.x-3.4,maxX:U.x+3.4,minZ:U.z-3.4,maxZ:U.z+3.4,roofY:k+2.2,points:at})}for(const[at,gt]of[[-5.2,-5.2],[5.2,-5.2],[-5.2,5.2],[5.2,5.2]]){const xt=U.x+at,Rt=U.z+gt,H=t.getSurfaceHeight(xt,Rt),K=new S(new Gt(.18,.25,2.8,7),u);K.position.set(xt,H+1.4,Rt),n.add(K);const I=new S(new Vi(2.1,1),f);I.position.set(xt,H+3.8,Rt),I.castShadow=!0,n.add(I),e&&e.addBuilding({minX:xt-.35,maxX:xt+.35,minZ:Rt-.35,maxZ:Rt+.35,roofY:H+5.5})}for(const[at,gt,xt]of[[-7.5,0,Math.PI/2],[7.5,0,Math.PI/2],[0,-7.5,0],[0,7.5,0]]){const Rt=new S(new B(2,.5,.65),d);if(Rt.position.set(U.x+at,k+.35,U.z+gt),Rt.rotation.y=xt,n.add(Rt),e){const H=xt===0?1:.33,K=xt===0?.33:1,I=U.x+at,wt=U.z+gt;e.addBuilding({minX:I-H,maxX:I+H,minZ:wt-K,maxZ:wt+K,roofY:k+1.1})}}const rt=We(15.89242,49.09434),Et=t.getSurfaceHeight(rt.x,rt.z);e&&e.addBuilding({minX:rt.x-2.3,maxX:rt.x+2.3,minZ:rt.z-1.7,maxZ:rt.z+1.7,roofY:Et+12});const Lt=new xe;Lt.position.set(rt.x,Et,rt.z);const Jt=new S(new B(4.4,2.4,3.2),a);Jt.position.set(0,1.2,0),Lt.add(Jt);const tt=new S(new B(3.8,1.7,3.28),c);tt.position.set(0,1.2,0),Lt.add(tt);const st=new S(new B(2.2,2.4,1.8),a);st.position.set(0,3.6,0),Lt.add(st);for(const at of[-1.6,1.6]){const gt=new S(new B(.95,1.1,.95),c);gt.position.set(at,2.95,0),Lt.add(gt);const xt=new S(new Gt(.28,.35,1.6,8),c);xt.position.set(at,4.3,0),Lt.add(xt)}for(const at of[-.52,.52]){const gt=new S(new Gt(.26,.32,6.2,12),l);gt.position.set(at,7.9,0),Lt.add(gt);const xt=new S(new Gt(.42,.28,.65,10),h);xt.position.set(at,11.2,0),Lt.add(xt)}const ft=new S(new Vi(.95,1),c);ft.position.set(0,12.1,0),ft.scale.set(1.3,.85,.9),Lt.add(ft);const pt=Cn(1.4,h);pt.position.set(0,12.6,0),Lt.add(pt),Lt.traverse(at=>{at.isMesh&&(at.castShadow=!0,at.receiveShadow=!0)}),n.add(Lt),i.add(n)}function _x(){const i=new zh,t=new jh(8);i.background=new ge(2300438),i.fog=new ur(2826267,.008);const e=new Wh(16776171,7886138,1.5);i.add(e);const n=new Yh(16775149,.85);n.position.set(-8,24,6),i.add(n);const s=16,o=14,r=15,a=5.5,c=new Y({color:16116694,roughness:.72,side:Ae}),l=new Y({color:14262339,roughness:.65}),h=new Y({color:12157812,roughness:.42}),u=new Y({color:16436245,roughness:.25,metalness:.8}),f=new Y({color:8917815,roughness:.88}),d=new Y({color:3875604,roughness:.75}),g=new Y({color:16317180,roughness:.5}),x=new Y({color:2696484,roughness:.55}),m=new zs({color:16708551}),p=document.createElement("canvas");p.width=256,p.height=256;const v=p.getContext("2d");for(let W=0;W<4;W++)for(let Q=0;Q<4;Q++)v.fillStyle=(Q+W)%2===0?"#f5ebe0":"#8c4a32",v.fillRect(Q*64,W*64,64,64);const M=new en(p);M.wrapS=an,M.wrapT=an,M.colorSpace=Ce,M.repeat.set(14,14);const _=new Y({map:M,roughness:.42}),R=new S(new Gt(s+.5,s+.5,.2,32),_);R.scale.set(1,1,o/s),R.position.set(0,-.1,0),i.add(R);const T=12,P=12,C=s+T*.42,y=new S(new B(T,.2,P),_);y.position.set(C,-.1,0),i.add(y);const w=document.createElement("canvas");w.width=512,w.height=256;const b=w.getContext("2d");b.fillStyle="#eadcc8",b.fillRect(0,0,512,256);const D=b.createLinearGradient(0,0,0,74);D.addColorStop(0,"#c29b70"),D.addColorStop(.5,"#9f7b65"),D.addColorStop(1,"#dec9ab"),b.fillStyle=D,b.fillRect(0,0,512,74);for(let W=0;W<4;W++){const Q=W*128;b.fillStyle="#b98374",b.fillRect(Q+6,74,24,182),b.fillStyle="#d4af37",b.fillRect(Q+4,74,28,12),b.fillStyle="#6b4f3b",b.fillRect(Q+48,114,54,92)}const z=new en(w);z.wrapS=an,z.colorSpace=Ce,z.repeat.set(3,1);const F=new Y({map:z,roughness:.7,side:$e}),U=.42,k=new S(new Gt(s,s,r,32,1,!0,Math.PI/2+U,Math.PI*2-U*2),F);k.scale.set(1,1,o/s),k.position.set(0,r/2,0),i.add(k);const Z=new S(new Gt(s*.85,s,.9,32,1,!0),l);Z.material=new Y({color:14262339,roughness:.6,side:Ae}),Z.scale.set(1,1,o/s),Z.position.set(0,r,0),i.add(Z);const N=s*.84,nt=o*.84,rt=new S(new Gt(N,N,a,32,1,!0),c);rt.scale.set(1,1,nt/N),rt.position.set(0,r+a/2,0),i.add(rt);for(let W=0;W<10;W++){const Q=W/10*Math.PI*2,ht=new S(new B(1.8,3.2,.25),m);ht.position.set(Math.cos(Q)*(N-.15),r+a/2,Math.sin(Q)*(nt-.15)),ht.rotation.y=-Q+Math.PI/2,i.add(ht)}const Et=document.createElement("canvas");Et.width=512,Et.height=512;const Lt=Et.getContext("2d"),Jt=Lt.createRadialGradient(256,256,28,256,256,256);Jt.addColorStop(0,"#fef3c7"),Jt.addColorStop(.35,"#e6b87d"),Jt.addColorStop(.7,"#9c6b4e"),Jt.addColorStop(1,"#6b4c3b"),Lt.fillStyle=Jt,Lt.fillRect(0,0,512,512),Lt.strokeStyle="rgba(250, 204, 21, 0.5)",Lt.lineWidth=6;for(let W=80;W<=230;W+=50)Lt.beginPath(),Lt.arc(256,256,W,0,Math.PI*2),Lt.stroke();const tt=new en(Et);tt.colorSpace=Ce;const st=new Y({map:tt,roughness:.65,side:$e}),ft=new S(new Ve(N,32,16,0,Math.PI*2,0,Math.PI*.5),st);ft.scale.set(1,.85,nt/N),ft.position.set(0,r+a,0),i.add(ft);for(let W=0;W<10;W++){const Q=W/10*Math.PI*2;if(Math.abs(Math.sin(Q))<.25)continue;const ht=Math.cos(Q)*(s-.7),ot=Math.sin(Q)*(o-.7),Dt=new S(new B(1.1,r,.9),h);Dt.position.set(ht,r/2,ot),Dt.rotation.y=-Q+Math.PI/2,i.add(Dt);const yt=new S(new B(1.35,.9,1.15),u);yt.position.set(ht,r-.5,ot),yt.rotation.y=-Q+Math.PI/2,i.add(yt)}const pt=new S(new B(s*2.15,.04,2.3),f);pt.position.set(2.5,.02,0),i.add(pt);for(const W of[-1,1])for(let Q=0;Q<7;Q++){const ht=-s*.55+Q*2.2,ot=W*3.5,Dt=new S(new B(.65,.55,4),d);Dt.position.set(ht,.28,ot),i.add(Dt);const yt=new S(new B(.14,1.05,4),d);yt.position.set(ht-.28,.55,ot),i.add(yt),t.addBuilding({minX:ht-.38,maxX:ht+.34,minZ:ot-2,maxZ:ot+2,roofY:.65})}const at=s*.72,gt=-o*.48,xt=new S(new Gt(.28,.35,3,8),h);xt.position.set(at,1.5,gt),i.add(xt),t.addBuilding({minX:at-.45,maxX:at+.45,minZ:gt-.45,maxZ:gt+.45,roofY:3});const Rt=new S(new Gt(1,.65,2.1,8),u);Rt.position.set(at,3.8,gt),i.add(Rt);const H=new S(new ai(1.25,1.1,8),u);H.position.set(at,6.4,gt),i.add(H);const K=new S(new B(.6,r,P),c);K.position.set(C+T/2,r/2,0),i.add(K);for(const W of[-1,1]){const Q=new S(new B(T,r,.6),c);Q.position.set(C,r/2,W*(P/2)),i.add(Q)}const I=new S(new B(T,.4,P),c);I.position.set(C,r,0),i.add(I);const wt=new S(new B(6.8,.45,P*.78),f);wt.position.set(C+1.4,.225,0),i.add(wt);const ut=new S(new B(1.5,1.25,3.8),g);ut.position.set(C+2.6,1.05,0),i.add(ut),t.addBuilding({minX:C+1.85,maxX:C+3.35,minZ:-1.9,maxZ:1.9,roofY:1.7});const Pt=new S(new B(.95,1.9,1.2),u);Pt.position.set(C+3.4,2.3,0),i.add(Pt);const vt=new S(new B(.5,9.8,5.2),u);vt.position.set(C+T/2-.55,6.4,0),i.add(vt);const Vt=new S(new B(.55,8.8,4.3),x);Vt.position.set(C+T/2-.6,6.4,0),i.add(Vt);for(const W of[-1,1]){const Q=new S(new Gt(.35,.48,2.8,8),g);Q.position.set(C+4,3.2,W*3.2),i.add(Q)}const At=new S(new B(.4,4.4,3),d);At.position.set(-s+.25,2.2,0),i.add(At);const L=new or(16770229,2.8,50,1);L.position.set(0,13,0),i.add(L);const E=new or(16772565,3,36,1);return E.position.set(C,8,0),i.add(E),{scene:i,spawnPos:new G(-11.5,0,0),collisionWorld:t,rx:s,rz:o}}function vx(i,t,e=null){const n=new xe,s=-351,o=8.5,r=104.97,a=59.22,c=.625875,l=Math.cos(c),h=Math.sin(c),u=(H,K)=>({x:s+H*l-K*h,z:o+H*h+K*l}),f=r/2,d=a/2+1.2,g=d+6.8,x=document.createElement("canvas");x.width=512,x.height=128;const m=x.getContext("2d");m.fillStyle="#a63a2b",m.fillRect(0,0,512,128),m.fillStyle="rgba(255,255,255,0.82)";for(let H=0;H<=6;H++){const K=Math.round(H/6*124)+1;m.fillRect(0,K,512,H===0||H===6?3:2)}const p=new en(x);p.wrapS=an,p.repeat.set(16,1),p.colorSpace=Ce;const v=new Y({map:p,roughness:.88,side:Ae,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),M=[],_=12,R=24;for(let H=0;H<_;H++){const K=-f+H/_*r;M.push({cx:K,cz:0,nx:0,nz:1,u:H/_})}for(let H=0;H<R;H++){const K=Math.PI/2-H/R*Math.PI;M.push({cx:f,cz:0,nx:Math.cos(K),nz:Math.sin(K),u:1+H/R})}for(let H=0;H<_;H++){const K=f-H/_*r;M.push({cx:K,cz:0,nx:0,nz:-1,u:2+H/_})}for(let H=0;H<R;H++){const K=-Math.PI/2-H/R*Math.PI;M.push({cx:-f,cz:0,nx:Math.cos(K),nz:Math.sin(K),u:3+H/R})}const T=M.length,P=[],C=[],y=[];for(let H=0;H<=T;H++){const K=M[H%T],I=H===T?4:K.u,wt=u(K.cx+K.nx*d,K.cz+K.nz*d),ut=u(K.cx+K.nx*g,K.cz+K.nz*g);P.push(wt.x,t.getSurfaceHeight(wt.x,wt.z)+.08,wt.z),P.push(ut.x,t.getSurfaceHeight(ut.x,ut.z)+.08,ut.z),C.push(I,0,I,1)}for(let H=0;H<T;H++){const K=H*2,I=K+1,wt=K+2,ut=K+3;y.push(K,I,wt,I,ut,wt)}const w=new Pe;w.setAttribute("position",new le(P,3)),w.setAttribute("uv",new le(C,2)),w.setIndex(y),w.computeVertexNormals();const b=new S(w,v);b.receiveShadow=!0,b.renderOrder=2,n.add(b);const D=new Y({color:6583435,roughness:.9,side:Ae,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});for(const H of[-1,1]){const K=[],I=[],wt=u(H*f,0);K.push(wt.x,t.getSurfaceHeight(wt.x,wt.z)+.095,wt.z);for(let vt=0;vt<=R;vt++){const Vt=H===1?-Math.PI/2+vt/R*Math.PI:Math.PI/2+vt/R*Math.PI,At=u(H*f+Math.cos(Vt)*d,Math.sin(Vt)*d);K.push(At.x,t.getSurfaceHeight(At.x,At.z)+.095,At.z)}for(let vt=1;vt<=R;vt++)I.push(0,vt,vt+1);const ut=new Pe;ut.setAttribute("position",new le(K,3)),ut.setIndex(I),ut.computeVertexNormals();const Pt=new S(ut,D);Pt.receiveShadow=!0,Pt.renderOrder=3,n.add(Pt)}const z=document.createElement("canvas");z.width=1024,z.height=512;const F=z.getContext("2d");for(let H=0;H<16;H++)F.fillStyle=H%2===0?"#3f7d3a":"#4a8b44",F.fillRect(H*64,0,64,512);F.strokeStyle="rgba(255,255,255,0.92)",F.lineWidth=5;const U=18;F.strokeRect(U,U,1024-U*2,512-U*2),F.beginPath(),F.moveTo(512,U),F.lineTo(512,512-U),F.stroke(),F.beginPath(),F.arc(512,256,72,0,Math.PI*2),F.stroke(),F.fillStyle="#ffffff",F.beginPath(),F.arc(512,256,6,0,Math.PI*2),F.fill();for(const H of[-1,1]){const K=H===-1?U:1024-U;F.strokeRect(H===-1?K:K-145,116,145,280),F.strokeRect(H===-1?K:K-52,188,52,136),F.beginPath(),F.arc(K-H*98,256,56,H===-1?-.65:Math.PI-.65,H===-1?.65:Math.PI+.65),F.stroke()}const k=new en(z);k.colorSpace=Ce;const Z=new Y({map:k,roughness:.9,side:Ae,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),N=new Xn(r,a,16,10);N.rotateX(-Math.PI/2);const nt=N.attributes.position;for(let H=0;H<nt.count;H++){const K=nt.getX(H),I=nt.getZ(H),wt=u(K,I);nt.setXYZ(H,wt.x,t.getSurfaceHeight(wt.x,wt.z)+.11,wt.z)}N.computeVertexNormals();const rt=new S(N,Z);rt.receiveShadow=!0,rt.renderOrder=4,n.add(rt);const Et=new Y({color:16317180,roughness:.35}),Lt=new Y({color:14870768,roughness:.8,transparent:!0,opacity:.45,side:Ae});for(const H of[-1,1]){const ut=u(H*(f-.6),0),Pt=t.getSurfaceHeight(ut.x,ut.z)+.11,vt=new xe;vt.position.set(ut.x,Pt,ut.z),vt.rotation.y=-c+(H===1?0:Math.PI);for(const L of[-1,1]){const E=new S(new Gt(.08,.08,2.44,8),Et);E.position.set(0,2.44/2,L*(7.32/2)),vt.add(E)}const Vt=new S(new Gt(.08,.08,7.32+.16,8),Et);Vt.rotation.x=Math.PI/2,Vt.position.set(0,2.44,0),vt.add(Vt);const At=new S(new Xn(7.32,2.44),Lt);At.rotation.y=Math.PI/2,At.position.set(1.6,2.44/2,0),vt.add(At),n.add(vt)}const Jt=new Y({color:14075817,roughness:.92,side:Ae,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),tt=new Y({color:15195331,roughness:.9,side:Ae,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),st=[[-108,-10],[-91,-18],[-94,14]],ft=new Yn;st.forEach(([H,K],I)=>{const wt=u(H,K);I===0?ft.moveTo(wt.x,-wt.z):ft.lineTo(wt.x,-wt.z)}),ft.closePath();const pt=new qi(ft);pt.rotateX(-Math.PI/2);const at=pt.attributes.position;for(let H=0;H<at.count;H++)at.setY(H,t.getSurfaceHeight(at.getX(H),at.getZ(H))+.06);pt.computeVertexNormals();const gt=new S(pt,Jt);gt.receiveShadow=!0,n.add(gt);for(const[H,K,I]of[[-98,-6,3.6],[-96,3,4.4]]){const wt=u(H,K),ut=new dr(I,20);ut.rotateX(-Math.PI/2);const Pt=new S(ut,tt);Pt.position.set(wt.x,t.getSurfaceHeight(wt.x,wt.z)+.08,wt.z),n.add(Pt)}const xt=new Y({color:9741240,roughness:.75}),Rt=new Y({color:3359061,roughness:.6});for(const[H,K,I,wt,ut]of[[0,g+3.2,34,3.6,2.2],[-18,-40.01,6,1.8,2.1],[18,-40.01,6,1.8,2.1]]){const Pt=u(H,K),vt=t.getSurfaceHeight(Pt.x,Pt.z),Vt=new S(new B(I,ut,wt),xt);Vt.position.set(Pt.x,vt+ut/2,Pt.z),Vt.rotation.y=-c,Vt.castShadow=!0,Vt.receiveShadow=!0,n.add(Vt);const At=new S(new B(I+.4,.25,wt+.5),Rt);if(At.position.set(Pt.x,vt+ut+.15,Pt.z),At.rotation.y=-c,n.add(At),e){const L=I/2,E=wt/2,W=[u(H-L,K-E),u(H+L,K-E),u(H+L,K+E),u(H-L,K+E)];let Q=1/0,ht=-1/0,ot=1/0,Dt=-1/0;for(const yt of W)yt.x<Q&&(Q=yt.x),yt.x>ht&&(ht=yt.x),yt.z<ot&&(ot=yt.z),yt.z>Dt&&(Dt=yt.z);e.addBuilding({minX:Q,maxX:ht,minZ:ot,maxZ:Dt,minY:vt-.5,maxY:vt+ut+.5,roofY:vt+ut+.5,points:W})}}return i.add(n),n}const bn={minLat:49.08,maxLat:49.108,minLon:15.87,maxLon:15.915},Mx="https://ags.cuzk.gov.cz/arcgis1/services/ORTOFOTO_WM/MapServer/WMSServer";function $h(i,t){const{lon:e,lat:n}=Kh(i,t),s=(e-bn.minLon)/(bn.maxLon-bn.minLon),o=(n-bn.minLat)/(bn.maxLat-bn.minLat),r=s>=0&&s<=1&&o>=0&&o<=1;return{u:Math.max(0,Math.min(1,s)),v:Math.max(0,Math.min(1,o)),inside:r}}async function wx(){const e=document.createElement("canvas");e.width=1024*4,e.height=1024*4;const n=e.getContext("2d"),s=(bn.maxLat-bn.minLat)/4,o=(bn.maxLon-bn.minLon)/4,r=[];for(let a=0;a<4;a++)for(let c=0;c<4;c++){const l=bn.maxLat-a*s,h=l-s,u=bn.minLon+c*o,f=u+o,d=`${Mx}?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=0&STYLES=&CRS=EPSG:4326&BBOX=${h.toFixed(6)},${u.toFixed(6)},${l.toFixed(6)},${f.toFixed(6)}&WIDTH=1024&HEIGHT=1024&FORMAT=image/jpeg`;r.push(yx(d).then(g=>{n.drawImage(g,c*1024,a*1024,1024,1024)}))}try{await Promise.all(r);const a=new en(e);return a.colorSpace=Ce,a.anisotropy=4,a.needsUpdate=!0,a}catch{return null}}function yx(i){return new Promise((t,e)=>{const n=new Image;n.crossOrigin="anonymous",n.onload=()=>t(n),n.onerror=()=>e(new Error("WMS image load failed")),n.src=i})}const Xl={primary:{width:9,color:3359061,yOffset:.28},secondary:{width:7.5,color:4148059,yOffset:.26},tertiary:{width:6.5,color:4674921,yOffset:.24},residential:{width:5.2,color:6583435,yOffset:.22},unclassified:{width:4.8,color:6583435,yOffset:.21},service:{width:3.6,color:7893356,yOffset:.19},track:{width:3,color:9584654,yOffset:.18},footway:{width:1.8,color:11051678,yOffset:.16},path:{width:1.6,color:11051678,yOffset:.16},cycleway:{width:2.2,color:10105874,yOffset:.18}},Sx={ochre:"#e2a83b",terracotta:"#b84528",cream:"#f5ebd6",beige:"#e6d7b9",grey:"#94a3b8",gray:"#94a3b8",brown:"#7c4a2d",red:"#b91c1c",yellow:"#f4cf6b",orange:"#ea580c",white:"#f8fafc",black:"#1e293b",green:"#15803d",blue:"#1d4ed8"};async function Ex(i,t,e){var C,y,w;let n=null,s="map.geojson";for(const b of["map.geojson","/map.geojson","game/dist/map.geojson","/game/dist/map.geojson","game/public/map.geojson","/game/public/map.geojson","export.geojson","/export.geojson"])try{const D=await fetch(b);if(D.ok){const z=await D.json();if((C=z==null?void 0:z.features)!=null&&C.length){n=z,s=b;break}}}catch{}if(!n)throw new Error("Nepodařilo se načíst map.geojson ani export.geojson");const o=[];for(const b of n.features){const D=b.properties||{},z=b.geometry;if((z==null?void 0:z.type)==="LineString"&&D.waterway&&((y=z.coordinates)==null?void 0:y.length)>=2){const F=D.waterway==="river",U=F?5.5:2.1,k=F?3.2:2.2,Z=F?1.45:.95,N=z.coordinates.map(([tt,st])=>We(tt,st)),nt=[];let rt=1/0,Et=-1/0,Lt=1/0,Jt=-1/0;for(let tt=0;tt<N.length;tt++){const st=N[tt];if(st.x<rt&&(rt=st.x),st.x>Et&&(Et=st.x),st.z<Lt&&(Lt=st.z),st.z>Jt&&(Jt=st.z),tt<N.length-1){const ft=N[tt+1],pt=ft.x-st.x,at=ft.z-st.z,gt=pt*pt+at*at;gt>1e-4&&nt.push({ax:st.x,az:st.z,dx:pt,dz:at,lenSq:gt})}}if(nt.length>0){const tt=U+k+2;o.push({minX:rt-tt,maxX:Et+tt,minZ:Lt-tt,maxZ:Jt+tt,halfWidth:U,bankWidth:k,depth:Z,segs:nt})}}}t.setWaterways(o);const r=new Map,a=new Map,c=[],l=new Map,h=[],u=[],f=[],d=[],g=[],x=new xe,m=new xe;let p=0,v=0,M=0,_=0;for(const b of n.features){const D=b.properties||{},z=b.geometry;if(!(!z||!z.coordinates)){if(z.type==="Polygon"&&D.building){const F=z.coordinates[0];if(!F||F.length<4)continue;const U=F.slice(0,-1).map(([E,W])=>We(E,W)),k=Yo(U),Z=t.getHeight(k.centerX,k.centerZ),N=$g(b.id,D,{x:k.centerX,z:k.centerZ});let nt=null;if(N==="od_rokyta"){const ht=-15.110000000000007,ot=Math.hypot(-14.11,ht),Dt=-ht/ot,yt=-14.11/ot,It=5.74*Dt+-50.87*yt,he=Ax(U,Dt,yt,It+1.8);he&&he.length>=3&&(nt=he)}const rt=Rx(U),Et=Math.hypot(k.centerX,k.centerZ),Lt=Math.abs(Math.sin(k.centerX*12.9898+k.centerZ*78.233)*43758.5453)%1,Jt=N==="hotel_opera"?"hotel_opera":N==="radnice"?"radnice":Ix(D,rt,Et),tt=N==="zs_breziny"?12.8:N==="k_raji_405"?5.8:N==="radnice"?8.8:N==="stara_zbrojnice"?6.8:N==="od_rokyta"?8.6:N==="hotel_opera"?11.2:Px(D,Jt,rt),st=nt||U,ft=nt?Yo(st):k,pt=N==="kostel"?34:N==="zamek"?19.5:N==="nadrazi"?11.5:tt+3.2,at=N&&N!=="zs_breziny"&&N!=="k_raji_405"&&N!=="radnice"&&N!=="stara_zbrojnice"&&N!=="od_rokyta"&&N!=="hotel_opera";if(N!=="zamek"&&e.addBuilding({minX:ft.minX,maxX:ft.maxX,minZ:ft.minZ,maxZ:ft.maxZ,points:st,roofY:Z+(N?pt:tt),skipRoofBox:!!at}),N){const E=Hl(U);if(x.add(Qg(N,k,Z,E,e)),D.name){const W=D.name.replace(/\s*\(ve výstavbě\)/i,"");m.add(tc(W,E.centerX,Z+34,E.centerZ))}if(_++,N!=="zs_breziny"&&N!=="k_raji_405"&&N!=="radnice"&&N!=="stara_zbrojnice"&&N!=="od_rokyta"&&N!=="hotel_opera")continue}const gt=N==="zs_breziny"?Cx(U,We(15.8898,49.09434).z):U;if(!gt||gt.length<3)continue;const xt=N==="hotel_opera"||N==="radnice"?new ge(16777215):Yl(D["building:colour"],Lx(Jt,Lt)),Rt=E=>{if(!E)return;ea(E,xt);let W=r.get(Jt);W||(W=[],r.set(Jt,W)),W.push(E)};let H=Z;for(const E of gt){const W=t.getSurfaceHeight(E.x,E.z);W<H&&(H=W)}const K=H-1.2;if(nt){Rt(na(nt,K,Z+3.4-K,3.4)),Rt(na(U,Z+3.4,tt+.5-3.4,tt-3.4));const E=Math.hypot(-8.37-5.74,-65.98- -50.87),W=new xe,Q=new Y({color:13358561,roughness:.9,side:Ae}),ht=new zs({color:16707722}),ot=new S(new B(5.2,.25,E+1.2),Q);ot.position.set((-8.37+5.74)/2-1.1,Z+3.4,(-65.98+-50.87)/2+1),ot.rotation.y=Math.atan2(-8.37-5.74,-65.98- -50.87),W.add(ot);for(const Dt of[-.32,0,.32]){const yt=new S(new B(1.1,.08,.35),ht);yt.position.set(0,-.15,Dt*E),ot.add(yt)}i.add(W)}else Rt(na(gt,K,Z+tt-K,tt));const I=Dx(D,Jt),wt=Hl(gt),ut=rt/Math.max(1,wt.length*wt.thickness),Pt=gt.length>10||ut<.65,vt=Math.min(3.6,Math.max(1.5,wt.thickness*.24)),Vt=I==="flat"?9741240:12076328,At=Yl(D["roof:colour"],Vt);let L=null;if(I==="flat"||Pt?L=((w=Zl(gt,Z+tt))==null?void 0:w.toNonIndexed())||null:I==="gabled"?L=zx(gt,wt,Z+tt,vt):L=Ux(gt,wt,Z+tt,vt),L){if($h(k.centerX,k.centerZ).inside){const ht=L.clone();bx(ht),ea(ht,new ge(16777215)),c.push(ht)}ea(L,At);const W=I==="flat"?"flat":"tile";let Q=a.get(W);Q||(Q=[],a.set(W,Q)),Q.push(L)}D.name&&!N&&m.add(tc(D.name,k.centerX,Z+tt+6.5,k.centerZ)),p++}else if(z.type==="LineString"&&D.highway){const F=Xl[D.highway]||Xl.residential,U=z.coordinates.map(([N,nt])=>We(N,nt)),k=D.bridge==="yes"?.42:0,Z=ql(U,F.width,F.yOffset+k,t);if(Z){let N=l.get(F.color);N||(N=[],l.set(F.color,N)),N.push(Z),v++}if(["primary","secondary","tertiary","residential","unclassified"].includes(D.highway)){let N=0;for(let nt=1;nt<U.length;nt++)N+=Math.hypot(U[nt].x-U[nt-1].x,U[nt].z-U[nt-1].z);N>=45&&h.push(U)}}else if(z.type==="LineString"&&D.waterway){const F=D.waterway==="river",U=F?11:4.2,k=F?.62:.48,Z=z.coordinates.map(([nt,rt])=>We(nt,rt)),N=ql(Z,U,k,t);N&&(u.push(N),f.push({pts:Z,width:U}),M++)}else if(z.type==="Polygon"&&D.natural==="water"){const F=z.coordinates[0];if(F&&F.length>=4){const U=F.slice(0,-1).map(([nt,rt])=>We(nt,rt)),k=Yo(U),Z=t.getSurfaceHeight(k.centerX,k.centerZ)+.22,N=Zl(U,Z);N&&(u.push(N),M++)}}else if(z.type==="Polygon"&&D.leisure==="park"){const F=z.coordinates[0];if(F&&F.length>=4){const U=F.slice(0,-1).map(([N,nt])=>We(N,nt)),k=Yo(U),Z=Tx(U,k,.15,t);Z&&(d.push(Z),g.push(U))}}}}for(const[b,D]of r.entries()){const z=ps(D,!1);if(!z)continue;const F=new Y({map:jg(b),vertexColors:!0,roughness:.85,metalness:.04,side:Ae}),U=new S(z,F);U.castShadow=!0,U.receiveShadow=!0,i.add(U)}const R=new xe;for(const[b,D]of a.entries()){const z=ps(D,!1);if(!z)continue;const F=new Y({map:Ai(b),vertexColors:!0,roughness:.78,metalness:.05,side:Ae}),U=new S(z,F);U.castShadow=!0,U.receiveShadow=!0,R.add(U)}i.add(R);const T=new xe;if(T.visible=!1,c.length>0){const b=ps(c,!1);if(b){const D=new Y({color:16777215,roughness:.82,metalness:.04,side:Ae}),z=new S(b,D);z.position.y=.03,z.castShadow=!0,z.receiveShadow=!0,T.add(z),i.add(T),wx().then(F=>{F&&(D.map=F,D.needsUpdate=!0,T.visible=!0)})}}const P=[];for(const[b,D]of l.entries()){const z=ps(D,!1);if(!z)continue;const F=new Y({color:b,roughness:.92,side:Ae,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),U=new S(z,F);U.receiveShadow=!0,U.renderOrder=3,i.add(U),P.push(U)}if(u.length>0){const b=ps(u,!1);if(b){const D=new Y({color:165063,roughness:.2,metalness:.35,side:Ae,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),z=new S(b,D);z.receiveShadow=!0,z.renderOrder=3,i.add(z)}}if(d.length>0){const b=ps(d,!1);if(b){const D=new Y({color:1409085,roughness:.95,side:Ae,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),z=new S(b,D);z.receiveShadow=!0,z.renderOrder=1,i.add(z)}}return i.add(x),i.add(m),{sourceName:s,buildingCount:p,roadCount:v,waterCount:M,landmarkCount:_,roadPaths:h,roadMeshes:P,waterPaths:f,parkPolys:g,landmarkGroup:x,toggleOrtofotoRoofs:()=>T.children.length===0?!1:(T.visible=!T.visible,T.visible)}}function Yl(i,t){if(!i||typeof i!="string")return new ge(t);const e=i.trim().toLowerCase(),n=Sx[e]||e;try{return new ge(n)}catch{return new ge(t)}}function ea(i,t){const e=i.attributes.position.count,n=new Float32Array(e*3);for(let s=0;s<e;s++)n[s*3]=t.r,n[s*3+1]=t.g,n[s*3+2]=t.b;i.setAttribute("color",new Qe(n,3))}function bx(i){const t=i.attributes.position,e=new Float32Array(t.count*2);for(let n=0;n<t.count;n++){const{u:s,v:o}=$h(t.getX(n),t.getZ(n));e[n*2]=s,e[n*2+1]=o}i.setAttribute("uv",new Qe(e,2))}function Tx(i,t,e,n){if(i.length<3)return null;const s=new Yn;i.forEach((d,g)=>{g===0?s.moveTo(d.x,-d.z):s.lineTo(d.x,-d.z)}),s.closePath();const o=new qi(s);o.rotateX(-Math.PI/2);const a=o.toNonIndexed().attributes.position;let c=[];for(let d=0;d<a.count;d+=3)c.push([{x:a.getX(d),z:a.getZ(d)},{x:a.getX(d+1),z:a.getZ(d+1)},{x:a.getX(d+2),z:a.getZ(d+2)}]);const l=3.5*3.5;for(let d=0;d<10;d++){const g=[];let x=!1;for(const[m,p,v]of c){const M=(p.x-m.x)**2+(p.z-m.z)**2,_=(v.x-p.x)**2+(v.z-p.z)**2,R=(m.x-v.x)**2+(m.z-v.z)**2;if(Math.max(M,_,R)<=l){g.push([m,p,v]);continue}if(x=!0,M>=_&&M>=R){const P={x:(m.x+p.x)*.5,z:(m.z+p.z)*.5};g.push([m,P,v],[P,p,v])}else if(_>=M&&_>=R){const P={x:(p.x+v.x)*.5,z:(p.z+v.z)*.5};g.push([m,p,P],[m,P,v])}else{const P={x:(v.x+m.x)*.5,z:(v.z+m.z)*.5};g.push([m,p,P],[P,p,v])}}if(c=g,!x)break}const h=new Float32Array(c.length*9),u=new Float32Array(c.length*6);for(let d=0;d<c.length;d++){const[g,x,m]=c[d],p=n.getSurfaceHeight(g.x,g.z)+e,v=n.getSurfaceHeight(x.x,x.z)+e,M=n.getSurfaceHeight(m.x,m.z)+e,_=d*9;h[_]=g.x,h[_+1]=p,h[_+2]=g.z,h[_+3]=x.x,h[_+4]=v,h[_+5]=x.z,h[_+6]=m.x,h[_+7]=M,h[_+8]=m.z}const f=new Pe;return f.setAttribute("position",new Qe(h,3)),f.setAttribute("uv",new Qe(u,2)),f.computeVertexNormals(),f}function Ax(i,t,e,n){const s=[];for(let o=0;o<i.length;o++){const r=i[o],a=i[(o+1)%i.length],c=r.x*t+r.z*e,l=a.x*t+a.z*e,h=c>=n,u=l>=n;if(h&&u)s.push(a);else if(h&&!u){const f=(n-c)/(l-c||1e-9);s.push({x:r.x+f*(a.x-r.x),z:r.z+f*(a.z-r.z)})}else if(!h&&u){const f=(n-c)/(l-c||1e-9);s.push({x:r.x+f*(a.x-r.x),z:r.z+f*(a.z-r.z)}),s.push(a)}}return s}function Cx(i,t){const e=[];for(let n=0;n<i.length;n++){const s=i[n],o=i[(n+1)%i.length],r=s.z>=t,a=o.z>=t;if(r&&a)e.push(o);else if(r&&!a){const c=(t-s.z)/(o.z-s.z);e.push({x:s.x+c*(o.x-s.x),z:t})}else if(!r&&a){const c=(t-s.z)/(o.z-s.z);e.push({x:s.x+c*(o.x-s.x),z:t}),e.push(o)}}return e}function Rx(i){let t=0;for(let e=0;e<i.length;e++){const n=i[e],s=i[(e+1)%i.length];t+=n.x*s.z-s.x*n.z}return Math.abs(t)*.5}function Px(i,t,e){if(i.height){const n=parseFloat(String(i.height).replace(",","."));if(!Number.isNaN(n)&&n>1)return n}if(i["building:levels"]){const n=parseFloat(i["building:levels"]);if(!Number.isNaN(n)&&n>0)return n*3.2}switch(t){case"apartments":return 12.8;case"industrial":return e>900?8.2:6.8;case"garage":return 2.8;case"historic":return 8.8;case"commercial":return 7.2;default:return e>160?6.6:5.4}}function Ix(i,t,e){switch(i.building){case"apartments":return"apartments";case"industrial":case"warehouse":return"industrial";case"garage":case"garages":case"shed":return"garage";case"commercial":case"retail":return"commercial";case"school":case"public":case"civic":return"historic"}return t<55?"garage":t>450&&e>340?"industrial":e<320&&t>=80?"historic":"house"}function Lx(i,t=.5){const e=n=>n[Math.floor(t*n.length)%n.length];switch(i){case"historic":return e([16177292,15984072,14870768,16108455,16377759]);case"apartments":return e([14410732,15067115,16639626,13761253]);case"industrial":return e([9741240,7893356,11051678]);case"garage":return e([14078929,13358561,15197668]);case"commercial":return e([16708551,16639626,14742270]);default:return e([16116694,16710119,16638664,14871785,15394025,15979957])}}function Dx(i,t){const e=(i["roof:shape"]||"").toLowerCase();if(e==="flat")return"flat";if(e==="gabled"||e==="half-hipped")return"gabled";if(e==="hipped"||e==="pyramidal")return"hipped";switch(t){case"industrial":case"garage":return"flat";case"historic":case"commercial":case"apartments":return"hipped";default:return"gabled"}}function na(i,t,e,n=e){if(i.length<3)return null;const s=[],o=[],r=[],a=Math.max(3.2,Math.round(n/3.2)*3.2),c=a-e;let l=0;for(let u=0;u<i.length;u++){const f=i[u],d=i[(u+1)%i.length],g=Math.hypot(d.x-f.x,d.z-f.z);if(g<.05)continue;const x=s.length/3;s.push(f.x,t,f.z,d.x,t,d.z,d.x,t+e,d.z,f.x,t+e,f.z),o.push(0,c,g,c,g,a,0,a),r.push(x,x+1,x+2),r.push(x,x+2,x+3),l+=4}if(l===0)return null;const h=new Pe;return h.setAttribute("position",new le(s,3)),h.setAttribute("uv",new le(o,2)),h.setIndex(r),h.computeVertexNormals(),h}function zx(i,t,e,n){if(i.length<3)return null;const s=e+n,o=t.centerX,r=t.centerZ,a=Math.cos(t.angle),c=-Math.sin(t.angle),l=Math.max(.2,t.length*.5-.25),h={x:o-a*l,z:r-c*l},u={x:o+a*l,z:r+c*l},f=m=>{const p=(m.x-h.x)**2+(m.z-h.z)**2,v=(m.x-u.x)**2+(m.z-u.z)**2;return p<=v?h:u},d=[],g=[];for(let m=0;m<i.length;m++){const p=i[m],v=i[(m+1)%i.length],M=f(p),_=f(v),R=Math.hypot(v.x-p.x,v.z-p.z);M===_?(d.push(p.x,e,p.z,v.x,e,v.z,M.x,s,M.z),g.push(0,0,R,0,R*.5,n*1.4)):(d.push(p.x,e,p.z,v.x,e,v.z,_.x,s,_.z,p.x,e,p.z,_.x,s,_.z,M.x,s,M.z),g.push(0,0,R,0,R,n*1.4,0,0,R,n*1.4,0,n*1.4))}const x=new Pe;return x.setAttribute("position",new le(d,3)),x.setAttribute("uv",new le(g,2)),x.computeVertexNormals(),x}function Ux(i,t,e,n){if(i.length<3)return null;const s=e+n,o=t.centerX,r=t.centerZ,a=Math.cos(t.angle),c=-Math.sin(t.angle),l=t.length/Math.max(1,t.thickness),h=[],u=[];if(l>1.35){const d=Math.max(.4,(t.length-t.thickness*.72)*.5),g={x:o-a*d,z:r-c*d},x={x:o+a*d,z:r+c*d},m=p=>{const v=(p.x-g.x)**2+(p.z-g.z)**2,M=(p.x-x.x)**2+(p.z-x.z)**2;return v<=M?g:x};for(let p=0;p<i.length;p++){const v=i[p],M=i[(p+1)%i.length],_=m(v),R=m(M),T=Math.hypot(M.x-v.x,M.z-v.z);_===R?(h.push(v.x,e,v.z,M.x,e,M.z,_.x,s,_.z),u.push(0,0,T,0,T*.5,n*1.4)):(h.push(v.x,e,v.z,M.x,e,M.z,R.x,s,R.z,v.x,e,v.z,R.x,s,R.z,_.x,s,_.z),u.push(0,0,T,0,T,n*1.4,0,0,T,n*1.4,0,n*1.4))}}else for(let d=0;d<i.length;d++){const g=i[d],x=i[(d+1)%i.length],m=Math.hypot(x.x-g.x,x.z-g.z);h.push(g.x,e,g.z,x.x,e,x.z,o,s,r),u.push(0,0,m,0,m*.5,n*1.4)}const f=new Pe;return f.setAttribute("position",new le(h,3)),f.setAttribute("uv",new le(u,2)),f.computeVertexNormals(),f}function Nx(i,t=8){if(i.length<2)return i;const e=[i[0]];for(let n=1;n<i.length;n++){const s=i[n-1],o=i[n],r=o.x-s.x,a=o.z-s.z,c=Math.hypot(r,a);if(c>t){const l=Math.ceil(c/t);for(let h=1;h<l;h++){const u=h/l;e.push({x:s.x+r*u,z:s.z+a*u})}}e.push(o)}return e}function ql(i,t,e,n){if(i.length<2)return null;const s=Nx(i,3),o=t/2,r=[],a=[],c=[],l=(x,m)=>{const p=m.x-x.x,v=m.z-x.z,M=Math.hypot(p,v)||1;return{tx:p/M,tz:v/M,nx:-v/M,nz:p/M}};let h=0;for(let x=0;x<s.length;x++){const m=s[x];x>0&&(h+=Math.hypot(m.x-s[x-1].x,m.z-s[x-1].z));let p,v,M=1;if(x===0){const D=l(m,s[1]);p=D.nx,v=D.nz}else if(x===s.length-1){const D=l(s[x-1],m);p=D.nx,v=D.nz}else{const D=l(s[x-1],m),z=l(m,s[x+1]);let F=D.nx+z.nx,U=D.nz+z.nz;const k=Math.hypot(F,U);if(k<1e-4)p=D.nx,v=D.nz;else{F/=k,U/=k;const Z=Math.max(.55,F*D.nx+U*D.nz);p=F,v=U,M=1/Z}}const _=o*M,R=m.x+p*_,T=m.z+v*_,P=m.x-p*_,C=m.z-v*_,y=n.getSurfaceHeight(m.x,m.z),w=Math.max(n.getSurfaceHeight(R,T),y)+e,b=Math.max(n.getSurfaceHeight(P,C),y)+e;if(r.push(R,w,T,P,b,C),a.push(0,h,1,h),x<s.length-1){const D=x*2;c.push(D,D+1,D+2),c.push(D+1,D+3,D+2)}}const u=(x,m,p)=>{const v=r.length/3,M=n.getSurfaceHeight(x.x,x.z)+e;r.push(x.x,M,x.z),a.push(.5,0);const _=Math.atan2(p,m),R=8;for(let T=0;T<=R;T++){const P=_-Math.PI/2+T/R*Math.PI,C=x.x+Math.cos(P)*o,y=x.z+Math.sin(P)*o,w=Math.max(n.getSurfaceHeight(C,y),n.getSurfaceHeight(x.x,x.z))+e;r.push(C,w,y),a.push(T/R,0),T>0&&c.push(v,v+T,v+T+1)}},f=l(s[0],s[1]);u(s[0],-f.tx,-f.tz);const d=l(s[s.length-2],s[s.length-1]);u(s[s.length-1],d.tx,d.tz);const g=new Pe;return g.setAttribute("position",new le(r,3)),g.setAttribute("uv",new le(a,2)),g.setIndex(c),g.computeVertexNormals(),g}function Zl(i,t){if(i.length<3)return null;const e=new Yn;i.forEach((s,o)=>{o===0?e.moveTo(s.x,-s.z):e.lineTo(s.x,-s.z)}),e.closePath();const n=new qi(e);return n.rotateX(-Math.PI/2),n.translate(0,t,0),n}function Ox(i,t,e=null){const n=new xe,s=new Y({color:1793568,roughness:.9}),o=new Y({color:3046706,roughness:.85}),r=new Y({color:14668723,roughness:.95,side:Ae,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),a=new Y({color:13358561,roughness:.75}),c=new Y({color:959977,roughness:.15,metalness:.3}),l=new Y({color:6045747,roughness:.9}),h=new Y({color:2255658,roughness:.88}),u=[],f=[],d=(O,et,it,ct,lt=0,bt=.9)=>{const ne=t.getSurfaceHeight(O,et);u.push({x:O,y:ne,z:et,w:it,h:bt,d:ct,rotY:lt})},g=(O,et,it,ct,lt=0)=>{const bt=Math.cos(-lt),ne=Math.sin(-lt),de=-ne,Kt=bt,Zt=it*.5,ee=ct*.5,se=Math.max(1,Math.ceil(it/8)),_t=[],j=[];for(let zt=0;zt<=se;zt++){const jt=-Zt+it*zt/se,fe=O+bt*jt,Yt=et+ne*jt,Qt=fe+de*ee,A=Yt+Kt*ee,V=fe-de*ee,J=Yt-Kt*ee,$=t.getSurfaceHeight(fe,Yt),X=Math.max(t.getSurfaceHeight(Qt,A),$)+.19,St=Math.max(t.getSurfaceHeight(V,J),$)+.19;if(_t.push(Qt,X,A,V,St,J),zt<se){const Nt=zt*2;j.push(Nt,Nt+1,Nt+2),j.push(Nt+1,Nt+3,Nt+2)}}const Tt=new Pe;Tt.setAttribute("position",new le(_t,3)),Tt.setIndex(j),Tt.computeVertexNormals();const Ut=new S(Tt,r);Ut.receiveShadow=!0,Ut.renderOrder=4,n.add(Ut)},x=new Y({color:1409085,roughness:.95,side:Ae,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),m=new Xn(90,56,24,16);m.rotateX(-Math.PI/2);const p=m.attributes.position,v={x:125.87,z:85.97},M=-.2888,_=Math.cos(M),R=Math.sin(M);for(let O=0;O<p.count;O++){const et=p.getX(O),it=p.getZ(O)+24,ct=v.x+et*_+it*R,lt=v.z-et*R+it*_;p.setXYZ(O,ct,t.getSurfaceHeight(ct,lt)+.11,lt)}m.computeVertexNormals();const T=new S(m,x);T.receiveShadow=!0,T.renderOrder=1,n.add(T);const P=(O,et={},it=1.5,ct=1.6,lt=4.6)=>{const bt=O.reduce((Zt,ee)=>Zt+ee.x,0)/O.length,ne=O.reduce((Zt,ee)=>Zt+ee.z,0)/O.length,de=Zt=>{const ee=bt-Zt.x,se=ne-Zt.z,_t=Math.hypot(ee,se)||1;return{x:Zt.x+ee/_t*it,z:Zt.z+se/_t*it}},Kt=O.map(de);for(let Zt=0;Zt<Kt.length;Zt++){const ee=Kt[Zt],se=Kt[(Zt+1)%Kt.length],_t=se.x-ee.x,j=se.z-ee.z,Tt=Math.hypot(_t,j),Ut=-Math.atan2(j,_t),zt=et[Zt];if(zt){const jt=_t/(Tt||1),fe=j/(Tt||1),Yt=1.75,Qt=Math.max(Yt+.5,Math.min(Tt-Yt-.5,(zt.x-ee.x)*jt+(zt.z-ee.z)*fe)),A=Qt-Yt,V=ee.x+jt*(A*.5),J=ee.z+fe*(A*.5);d(V,J,A+ct*.25,ct,Ut,lt);const $=Tt-(Qt+Yt),X=se.x-jt*($*.5),St=se.z-fe*($*.5);d(X,St,$+ct*.25,ct,Ut,lt)}else{const jt=(ee.x+se.x)*.5,fe=(ee.z+se.z)*.5;d(jt,fe,Tt+ct*.6,ct,Ut,lt)}}};P([{x:36.92,z:119.4},{x:73.69,z:129.62},{x:64.09,z:163.91},{x:27.36,z:153.54}],{1:{x:68.46,z:148.43},3:{x:31.69,z:138.21}}),P([{x:153.56,z:152.95},{x:180.4,z:160.6},{x:171.34,z:195.14},{x:144.74,z:187.66}],{1:{x:175.4,z:179.64},3:{x:148.75,z:171.91}});const C=We(15.8919804,49.0930655),y=t.getSurfaceHeight(C.x,C.z),w=new S(new Gt(5.3,5.6,.75,28),a);w.position.set(C.x,y+.375,C.z),w.castShadow=!0,w.receiveShadow=!0,n.add(w);const b=new S(new Gt(4.7,4.7,.78,28),c);b.position.set(C.x,y+.39,C.z),n.add(b);const D=new S(new Gt(.45,.6,1.8,12),a);if(D.position.set(C.x,y+.9,C.z),D.castShadow=!0,n.add(D),e){const O=[];for(let et=0;et<12;et++){const it=et/12*Math.PI*2;O.push({x:C.x+Math.cos(it)*5.6,z:C.z+Math.sin(it)*5.6})}e.addBuilding({minX:C.x-5.6,maxX:C.x+5.6,minZ:C.z-5.6,maxZ:C.z+5.6,roofY:y+2.4,points:O})}const z=.27,F=Math.cos(z),U=Math.sin(z),k=(O,et,it,ct)=>({x:O+it*F-ct*U,z:et+it*U+ct*F}),Z=8.45,N=(O,et,it,ct,lt,bt,ne=.4)=>{const de=Math.hypot(lt-it,bt-ct),Kt=Math.max(1,Math.ceil(de/1.2));for(let Zt=0;Zt<Kt;Zt++){const ee=(Zt+.5)/Kt,se=it+(lt-it)*ee,_t=ct+(bt-ct)*ee,j=k(O,et,se,_t);if(Math.hypot(j.x-C.x,j.z-C.z)<Z)continue;const Tt=Math.atan2(bt-ct,lt-it);d(j.x,j.z,de/Kt+.08,ne,-z-Tt,.54)}},nt=(O,et,it,ct,lt,bt,ne=.42,de=!0)=>{const Zt=Math.abs(lt-ct)*it/bt+.08;for(let ee=0;ee<bt;ee++){const se=ct+(lt-ct)*(ee+.5)/bt,_t=O+Math.cos(se)*it,j=et+Math.sin(se)*it;de&&Math.hypot(_t-C.x,j-C.z)<Z||d(_t,j,Zt,ne,Math.PI/2-se,.54)}},rt=.28,Et=[{cx:100.5,cz:144.2,w:15,d:17,arcStart:z+Math.PI+rt,arcEnd:z+Math.PI*1.5-rt},{cx:122.2,cz:150.4,w:15,d:17,arcStart:z+Math.PI*1.5+rt,arcEnd:z+Math.PI*2-rt},{cx:115.6,cz:173.8,w:15,d:17,arcStart:z+rt,arcEnd:z+Math.PI*.5-rt},{cx:93.8,cz:167.4,w:15,d:17,arcStart:z+Math.PI*.5+rt,arcEnd:z+Math.PI-rt}];for(const O of Et)nt(C.x,C.z,8.6,O.arcStart,O.arcEnd,10,.44,!1);for(const O of Et){const et=O.w*.5,it=O.d*.5;N(O.cx,O.cz,-et,-it,et,-it,.44),N(O.cx,O.cz,-et,it,et,it,.44),N(O.cx,O.cz,-et,-it,-et,it,.44),N(O.cx,O.cz,et,-it,et,it,.44);const ct=et*.68,lt=it*.68;N(O.cx,O.cz,-ct,-lt,-1.3,-lt,.36),N(O.cx,O.cz,1.3,-lt,ct,-lt,.36),N(O.cx,O.cz,-ct,lt,-1.3,lt,.36),N(O.cx,O.cz,1.3,lt,ct,lt,.36),N(O.cx,O.cz,-ct,-lt,-ct,-1.4,.36),N(O.cx,O.cz,-ct,1.4,-ct,lt,.36),N(O.cx,O.cz,ct,-lt,ct,-1.4,.36),N(O.cx,O.cz,ct,1.4,ct,lt,.36);const bt=k(O.cx,O.cz,0,0);nt(bt.x,bt.z,2.2,0,Math.PI*2,14,.36,!0),nt(bt.x,bt.z,.85,0,Math.PI*2,8,.34,!0);for(const[ne,de]of[[-et*.42,-it*.42],[et*.42,-it*.42],[-et*.42,it*.42],[et*.42,it*.42]]){const Kt=k(O.cx,O.cz,ne,de);nt(Kt.x,Kt.z,1.55,0,Math.PI*1.55,8,.34,!0)}N(O.cx,O.cz,-et*.88,0,-2.3,0,.36),N(O.cx,O.cz,2.3,0,et*.88,0,.36),N(O.cx,O.cz,0,-it*.88,0,-2.3,.36),N(O.cx,O.cz,0,2.3,0,it*.88,.36)}const Lt=new Ve(.68,10,8),Jt=[[85.2,132.5],[83.6,138.8],[82,145.2],[80.4,151.5],[79.2,157.5],[77.6,163.8],[76,170.2],[88.8,133.5],[87.2,139.8],[85.6,146.2],[82.8,158.5],[81.2,164.8],[79.6,171.2],[136.5,146.5],[134.9,152.8],[133.3,159.2],[131.8,169.5],[130.2,175.8],[128.6,182.2],[140.2,147.5],[138.6,153.8],[137,160.2],[135.4,170.5],[133.8,176.8],[132.2,183.2]],tt=new fs(Lt,o,Jt.length);tt.castShadow=!0,tt.receiveShadow=!0;const st=new ke;Jt.forEach(([O,et],it)=>{const ct=t.getSurfaceHeight(O,et);st.position.set(O,ct+.36,et),st.scale.set(1,.62,1),st.updateMatrix(),tt.setMatrixAt(it,st.matrix)}),tt.instanceMatrix.needsUpdate=!0,n.add(tt);const ft=We(15.8890079,49.0917934);t.getSurfaceHeight(ft.x,ft.z);const pt=new vc(6.4,13.5,48,2);pt.rotateX(-Math.PI/2);const at=pt.attributes.position;for(let O=0;O<at.count;O++){const et=ft.x+at.getX(O),it=ft.z+at.getZ(O);at.setY(O,t.getSurfaceHeight(et,it)+.2)}pt.computeVertexNormals();const gt=new S(pt,r);gt.position.set(ft.x,0,ft.z),gt.receiveShadow=!0,gt.renderOrder=4,n.add(gt);const xt=6.5,Rt=24,H=2*Math.PI*xt/Rt+.25;for(let O=0;O<Rt;O++){const et=O/Rt*Math.PI*2,it=ft.x+Math.cos(et)*xt,ct=ft.z+Math.sin(et)*xt;d(it,ct,H,1.2,Math.PI/2-et,1.35)}const K=[{angle:-2.731,len:167},{angle:-2.133,len:123},{angle:-1.39,len:142},{angle:-.49,len:135},{angle:2.684,len:109}];for(const O of K){const et=Math.cos(O.angle),it=Math.sin(O.angle),ct=13,lt=(ct+O.len)/2,bt=O.len-ct,ne=ft.x+et*lt,de=ft.z+it*lt;g(ne,de,bt,3.4,-O.angle);const Kt=-it,Zt=et;for(const ee of[-1,1])for(let se=ct+8;se<O.len-13;se+=11){const _t=ft.x+et*se+Kt*ee*4.5,j=ft.z+it*se+Zt*ee*4.5;f.push({x:_t,y:t.getSurfaceHeight(_t,j),z:j,scale:.85+Math.abs(Math.sin(se+O.angle))*.45})}}const I=[[-4.3,186.9],[-6.2,208.1],[-5.3,217.4],[6.2,240.2],[12.6,253.7],[18.3,280.2],[21.7,301.9],[22.9,323.7],[20,335.3],[16.9,343],[7.2,358.9],[-.5,370],[-11.4,379.8],[-31.5,396.1],[-47.1,407.8],[-63.9,418.3],[-79.4,427.9],[-92.2,434.2],[-113.4,443.7],[-122.1,445.3],[-135.4,442.4],[-160.1,436.5],[-163.9,432],[-181,400.8],[-206.4,349.3],[-261.7,234.7],[-174.5,197.1],[-130.4,178.1],[-83.3,161.7],[-4.3,186.9]];for(let O=0;O<I.length-1;O++){const[et,it]=I[O],[ct,lt]=I[O+1],bt=ct-et,ne=lt-it,de=Math.hypot(bt,ne),Kt=Math.max(1,Math.floor(de/14));for(let Zt=0;Zt<Kt;Zt++){const ee=(Zt+.5)/Kt,se=et+bt*ee,_t=it+ne*ee,j=ft.x-se,Tt=ft.z-_t,Ut=Math.hypot(j,Tt)||1,zt=se+j/Ut*3.6,jt=_t+Tt/Ut*3.6;f.push({x:zt,y:t.getSurfaceHeight(zt,jt),z:jt,scale:.9+Math.abs(Math.sin(zt*.1+jt*.1))*.35})}}if(u.length>0){const O=new B(1,1,1),et=new fs(O,s,u.length);et.castShadow=!0,et.receiveShadow=!0;const it=new ke;if(u.forEach((ct,lt)=>{it.position.set(ct.x,ct.y+ct.h/2,ct.z),it.rotation.set(0,ct.rotY,0),it.scale.set(ct.w,ct.h,ct.d),it.updateMatrix(),et.setMatrixAt(lt,it.matrix)}),et.instanceMatrix.needsUpdate=!0,n.add(et),e)for(const ct of u){const lt=ct.w*.5,bt=ct.d*.5,ne=Math.cos(ct.rotY),de=Math.sin(ct.rotY),Kt=[[-lt,-bt],[lt,-bt],[lt,bt],[-lt,bt]].map(([se,_t])=>({x:ct.x+se*ne+_t*de,z:ct.z-se*de+_t*ne})),Zt=Kt.map(se=>se.x),ee=Kt.map(se=>se.z);e.addBuilding({minX:Math.min(...Zt),maxX:Math.max(...Zt),minZ:Math.min(...ee),maxZ:Math.max(...ee),roofY:ct.y+ct.h*.5,points:Kt})}}if(f.length>0){const O=new Gt(.22,.32,3,7),et=new Vi(2.3,1),it=new fs(O,l,f.length),ct=new fs(et,h,f.length);it.castShadow=!0,ct.castShadow=!0,ct.receiveShadow=!0;const lt=new ke;if(f.forEach((bt,ne)=>{lt.position.set(bt.x,bt.y+1.5*bt.scale,bt.z),lt.rotation.set(0,ne*.7,0),lt.scale.setScalar(bt.scale),lt.updateMatrix(),it.setMatrixAt(ne,lt.matrix),lt.position.set(bt.x,bt.y+4*bt.scale,bt.z),lt.scale.set(bt.scale,bt.scale*1.15,bt.scale),lt.updateMatrix(),ct.setMatrixAt(ne,lt.matrix)}),it.instanceMatrix.needsUpdate=!0,ct.instanceMatrix.needsUpdate=!0,n.add(it),n.add(ct),e)for(const bt of f){const ne=.35*bt.scale;e.addBuilding({minX:bt.x-ne,maxX:bt.x+ne,minZ:bt.z-ne,maxZ:bt.z+ne,roofY:bt.y+5.5*bt.scale})}}const wt=new Y({color:12366755,roughness:.9}),ut=new Y({color:7893356,roughness:.85}),Pt=[[{x:-271.3,z:233.4},{x:-166.3,z:442},{x:-151.2,z:472.1},{x:-135.7,z:479.2},{x:-1.6,z:389.8},{x:33.3,z:365.4},{x:39,z:365.7},{x:44.6,z:372.9},{x:133.86,z:303.74}],[{x:136.51,z:301.62},{x:180.1,z:265.8},{x:184.9,z:240.3},{x:187.2,z:236.2}],[{x:190.9,z:226.6},{x:190.6,z:217},{x:185.3,z:210.3},{x:189.5,z:158.3}],[{x:189.6,z:153},{x:189.7,z:128.4},{x:189.6,z:121.1},{x:187.9,z:98.7},{x:185.1,z:81.1},{x:181.3,z:64.1},{x:179,z:54.9},{x:176.5,z:50.3},{x:174.9,z:49.1},{x:147.8,z:36},{x:145.2,z:33.2},{x:139.04,z:57.43}],[{x:130.42,z:54.87},{x:138.5,z:31.2},{x:131.5,z:31.8},{x:125.6,z:32},{x:103.8,z:34.7},{x:94.6,z:25},{x:91,z:27.5},{x:87.8,z:29.5},{x:55.5,z:48},{x:49.5,z:51.5},{x:64.5,z:62.5}]],vt=[],Vt=4,At=.7;for(const O of Pt)for(let et=0;et<O.length-1;et++){const it=O[et],ct=O[et+1],lt=ct.x-it.x,bt=ct.z-it.z,ne=Math.hypot(lt,bt),de=Math.max(1,Math.ceil(ne/12)),Kt=-Math.atan2(bt,lt);for(let Zt=0;Zt<de;Zt++){const ee=Zt/de,se=(Zt+1)/de,_t=it.x+lt*ee,j=it.z+bt*ee,Tt=it.x+lt*se,Ut=it.z+bt*se,zt=(_t+Tt)*.5,jt=(j+Ut)*.5,fe=Math.hypot(Tt-_t,Ut-j)+.15,Yt=t.getSurfaceHeight(zt,jt);if(vt.push({x:zt,y:Yt,z:jt,len:fe,rotY:Kt}),e){const Qt=At*.5,A=-Math.sin(-Kt)*Qt,V=Math.cos(-Kt)*Qt,J=[{x:_t+A,z:j+V},{x:Tt+A,z:Ut+V},{x:Tt-A,z:Ut-V},{x:_t-A,z:j-V}];e.addBuilding({minX:Math.min(_t,Tt)-Qt,maxX:Math.max(_t,Tt)+Qt,minZ:Math.min(j,Ut)-Qt,maxZ:Math.max(j,Ut)+Qt,roofY:Yt+Vt,points:J})}}}if(vt.length>0){const O=new B(1,1,1),et=new fs(O,wt,vt.length),it=new fs(O,ut,vt.length);et.castShadow=!0,et.receiveShadow=!0,it.castShadow=!0,it.receiveShadow=!0;const ct=new ke;vt.forEach((lt,bt)=>{ct.position.set(lt.x,lt.y+Vt*.5-.1,lt.z),ct.rotation.set(0,lt.rotY,0),ct.scale.set(lt.len,Vt,At),ct.updateMatrix(),et.setMatrixAt(bt,ct.matrix),ct.position.set(lt.x,lt.y+Vt-.04,lt.z),ct.scale.set(lt.len+.04,.18,At+.16),ct.updateMatrix(),it.setMatrixAt(bt,ct.matrix)}),et.instanceMatrix.needsUpdate=!0,it.instanceMatrix.needsUpdate=!0,n.add(et),n.add(it)}const L=new Y({color:8145453,roughness:.85}),E=new Y({color:4860952,roughness:.9}),W=new Y({color:16317180,roughness:.72}),Q=new Y({color:14870768,roughness:.65}),ht=new Y({color:1976635,roughness:.5,metalness:.65}),ot=({start:O,end:et,width:it=3.2,archH:ct=1.4,plankCount:lt=30,postStep:bt=3,deckMat:ne,railMat:de})=>{const Kt=et.x-O.x,Zt=et.z-O.z,ee=Math.hypot(Kt,Zt),se=Math.atan2(Zt,Kt),_t=(t.getSurfaceHeight(O.x,O.z)+t.getSurfaceHeight(et.x,et.z))*.5+.14,j=-Math.sin(se),Tt=Math.cos(se),Ut=new xe;for(let zt=0;zt<lt;zt++){const jt=(zt+.5)/lt,fe=Math.sin(jt*Math.PI)*ct,Yt=Math.atan2(Math.cos(jt*Math.PI)*Math.PI*ct,ee),Qt=O.x+Kt*jt,A=O.z+Zt*jt,V=_t+fe,J=new S(new B(ee/lt+.03,.12,it),ne);if(J.position.set(Qt,V,A),J.rotation.y=-se,J.rotation.z=Yt,J.castShadow=!0,J.receiveShadow=!0,Ut.add(J),zt%bt===0||zt===lt-1)for(const $ of[-1,1]){const X=new S(new B(.11,1.05,.11),de);X.position.set(Qt+j*$*(it*.46),V+.52,A+Tt*$*(it*.46)),X.castShadow=!0,Ut.add(X)}}for(let zt=0;zt<lt-1;zt++){const jt=(zt+.5)/lt,fe=(zt+1.5)/lt,Yt=_t+Math.sin(jt*Math.PI)*ct+1.02,Qt=_t+Math.sin(fe*Math.PI)*ct+1.02,A=Kt*(fe-jt),V=Zt*(fe-jt),J=Qt-Yt,$=Math.hypot(A,V,J);for(const X of[-1,1]){const St=O.x+Kt*((jt+fe)*.5)+j*X*(it*.46),Nt=O.z+Zt*((jt+fe)*.5)+Tt*X*(it*.46),$t=(Yt+Qt)*.5,Xt=new S(new B($+.04,.09,.1),de);Xt.position.set(St,$t,Nt),Xt.rotation.y=-se,Xt.rotation.z=Math.atan2(J,Math.hypot(A,V)),Xt.castShadow=!0,Ut.add(Xt)}}n.add(Ut),t.addBridgeSurface({ax:O.x,az:O.z,bx:et.x,bz:et.z,halfWidth:it*.5,getHeightAtT:zt=>_t+Math.sin(zt*Math.PI)*ct+.06})};ot({start:{x:119.5,z:292.1},end:{x:133.2,z:301.2},width:3.2,archH:1.35,plankCount:26,postStep:3,deckMat:L,railMat:E}),ot({start:{x:100.8,z:186.5},end:{x:94.2,z:212},width:3.2,archH:1.65,plankCount:36,postStep:4,deckMat:W,railMat:Q}),ot({start:{x:-2.7,z:181.6},end:{x:3.7,z:159.7},width:3.2,archH:1.45,plankCount:30,postStep:3,deckMat:L,railMat:E}),ot({start:{x:10.68,z:237.6},end:{x:24.24,z:231.12},width:3.2,archH:1.25,plankCount:24,postStep:3,deckMat:L,railMat:E});const Dt=[{x:133.86,z:303.74,openDir:-1},{x:136.51,z:301.62,openDir:1}],yt=-Math.atan2(301.62-303.74,136.51-133.86);for(const O of Dt){const et=t.getSurfaceHeight(O.x,O.z),it=new S(new B(.95,4.35,.95),wt);it.position.set(O.x,et+2.1,O.z),it.rotation.y=yt,it.castShadow=!0,it.receiveShadow=!0,n.add(it);const ct=new S(new B(1.12,.22,1.12),ut);ct.position.set(O.x,et+4.35,O.z),ct.rotation.y=yt,ct.castShadow=!0,n.add(ct);const lt=new xe;lt.position.set(O.x,et,O.z),lt.rotation.y=yt+O.openDir*1.15;const bt=new S(new B(1.45,2.2,.08),ht);bt.position.set(-O.openDir*.72,1.25,0),bt.castShadow=!0,lt.add(bt),n.add(lt)}const It=new Y({color:988970,roughness:.4,metalness:.75}),he=[{x:189.5,z:158.3,openDir:1},{x:189.6,z:153,openDir:-1}],Ct=Math.PI/2;for(const O of he){const et=t.getSurfaceHeight(O.x,O.z),it=new S(new B(1.05,4.45,1.05),wt);it.position.set(O.x,et+2.15,O.z),it.castShadow=!0,it.receiveShadow=!0,n.add(it);const ct=new S(new B(1.22,.24,1.22),ut);ct.position.set(O.x,et+4.45,O.z),ct.castShadow=!0,n.add(ct);const lt=new xe;lt.position.set(O.x,et,O.z),lt.rotation.y=Ct+O.openDir*1.3;const bt=2.4,ne=new S(new B(bt,.1,.08),It);ne.position.set(O.openDir*(bt*.5),3.15,0),lt.add(ne);const de=new S(new B(bt,.12,.08),It);de.position.set(O.openDir*(bt*.5),.35,0),lt.add(de);for(let Kt=0;Kt<=7;Kt++){const Zt=O.openDir*(.15+Kt/7*(bt-.25)),ee=new S(new Gt(.035,.035,2.95,6),It);ee.position.set(Zt,1.75,0),ee.castShadow=!0,lt.add(ee)}n.add(lt)}const Ft=189.7,re=128.4,ae=t.getSurfaceHeight(Ft,re),Ht=new xe;Ht.position.set(Ft,ae,re),Ht.rotation.y=Math.PI/2;const me=2.6,ce=2.5;for(const O of[-.36,.36]){const et=new S(new B(me,.1,.06),It);et.position.set(0,ce,O),Ht.add(et);const it=new S(new B(me,.1,.06),It);it.position.set(0,.2,O),Ht.add(it);for(const ct of[-me*.5,me*.5]){const lt=new S(new B(.09,ce,.08),It);lt.position.set(ct,ce*.5+.05,O),Ht.add(lt)}for(let ct=1;ct<9;ct++){const lt=-me*.5+ct/9*me,bt=new S(new Gt(.028,.028,ce-.1,6),It);bt.position.set(lt,ce*.5+.1,O),Ht.add(bt)}}n.add(Ht);const Ee=({start:O,end:et,roadW:it=7.6,roadColor:ct=4148059,archLift:lt=.24})=>{const bt=et.x-O.x,ne=et.z-O.z,de=Math.hypot(bt,ne),Kt=Math.atan2(ne,bt),Zt=-Math.sin(Kt),ee=Math.cos(Kt),se=t.getSurfaceHeight(O.x,O.z)+.26,_t=t.getSurfaceHeight(et.x,et.z)+.26,j=qt=>(1-qt)*se+qt*_t+Math.sin(qt*Math.PI)*lt,Tt=new Y({color:ct,roughness:.9,side:Ae,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),Ut=12,zt=it*.5,jt=zt+.5,fe=[],Yt=[],Qt=[],A=[];for(let qt=0;qt<=Ut;qt++){const oe=qt/Ut,Wt=O.x+bt*oe,pe=O.z+ne*oe,we=j(oe);if(fe.push(Wt+Zt*zt,we,pe+ee*zt),fe.push(Wt-Zt*zt,we,pe-ee*zt),Qt.push(Wt+Zt*jt,we-.04,pe+ee*jt),Qt.push(Wt-Zt*jt,we-.04,pe-ee*jt),Qt.push(Wt+Zt*jt,we-.52,pe+ee*jt),Qt.push(Wt-Zt*jt,we-.52,pe-ee*jt),qt<Ut){const _e=qt*2;Yt.push(_e,_e+1,_e+2,_e+1,_e+3,_e+2);const Ue=qt*4,ue=(qt+1)*4;A.push(Ue,Ue+1,ue,Ue+1,ue+1,ue),A.push(Ue,ue,Ue+2,Ue+2,ue,ue+2),A.push(Ue+1,Ue+3,ue+1,Ue+3,ue+3,ue+1)}}const V=new Pe;V.setAttribute("position",new le(fe,3)),V.setIndex(Yt),V.computeVertexNormals();const J=new S(V,Tt);J.receiveShadow=!0,J.renderOrder=5,n.add(J);const $=new Pe;$.setAttribute("position",new le(Qt,3)),$.setIndex(A),$.computeVertexNormals();const X=new S($,wt);X.castShadow=!0,X.receiveShadow=!0,n.add(X);const St=new xe,Nt=Math.atan2(_t-se,de),$t=(O.x+et.x)*.5,Xt=(O.z+et.z)*.5;St.position.set($t,(se+_t)*.5+lt*.5,Xt),St.rotation.order="YXZ",St.rotation.y=-Kt,St.rotation.z=Nt;for(const qt of[-1,1]){const oe=qt*(zt+.25),Wt=new S(new B(de,.92,.44),wt);Wt.position.set(0,.42,oe),Wt.castShadow=!0,Wt.receiveShadow=!0,St.add(Wt);const pe=new S(new B(de+.1,.14,.56),ut);pe.position.set(0,.92,oe),pe.castShadow=!0,St.add(pe);for(const we of[-de*.5+.35,0,de*.5-.35]){const _e=new S(new B(.7,1.15,.68),ut);_e.position.set(we,.5,oe),_e.castShadow=!0,St.add(_e)}}n.add(St),t.addBridgeSurface({ax:O.x,az:O.z,bx:et.x,bz:et.z,halfWidth:zt+.3,getHeightAtT:j})};Ee({start:{x:196.17,z:214.96},end:{x:193.39,z:244.91},roadW:7.6,roadColor:4148059,archLift:.28}),Ee({start:{x:-274.95,z:235.65},end:{x:-285.01,z:215.68},roadW:6.6,roadColor:4674921,archLift:.18}),Ee({start:{x:332.69,z:61.54},end:{x:320.4,z:61.54},roadW:7.6,roadColor:4148059,archLift:.22}),Ee({start:{x:141.85,z:32.19},end:{x:134.73,z:56.15},roadW:6.4,roadColor:6583435,archLift:.32});const q=t.getSurfaceHeight(134.73,56.15);for(const O of[{x:131.05,z:55.05,dir:1},{x:138.4,z:57.25,dir:-1}]){const et=new xe;et.position.set(O.x,q,O.z),et.rotation.y=-.2888+O.dir*1.15;const it=3.5,ct=new S(new B(it,.12,.09),It);ct.position.set(O.dir*(it*.5),3.1,0),et.add(ct);const lt=new S(new B(it,.09,.08),It);lt.position.set(O.dir*(it*.5),1.65,0),et.add(lt);const bt=new S(new B(it,.14,.09),It);bt.position.set(O.dir*(it*.5),.3,0),et.add(bt);for(let ne=0;ne<=10;ne++){const de=O.dir*(.15+ne/10*(it-.3)),Kt=new S(new Gt(.038,.038,3.05,6),It);Kt.position.set(de,1.72,0),Kt.castShadow=!0,et.add(Kt)}n.add(et)}const Ot=new Y({color:2386729,roughness:.88}),dt=new Y({color:1461798,roughness:.9}),Mt=(O,et)=>{const it=et.x-O.x,ct=et.z-O.z,lt=Math.hypot(it,ct),bt=Math.atan2(ct,it),ne=-Math.sin(bt),de=Math.cos(bt),Kt=.08,Zt=.92,ee=lt*(Zt-Kt),se=Math.max(4,Math.floor(ee/4.6));for(const _t of[-1,1]){const j=ne*_t*3.1,Tt=de*_t*3.1,Ut=6;for(let zt=0;zt<Ut;zt++){const jt=Kt+(Zt-Kt)*zt/Ut,fe=Kt+(Zt-Kt)*(zt+1)/Ut,Yt=(jt+fe)*.5,Qt=O.x+it*Yt+j,A=O.z+ct*Yt+Tt,V=t.getSurfaceHeight(Qt,A),J=ee/Ut+.08,$=new S(new B(J,3.6,2.2),Ot);$.position.set(Qt,V+2.2+1.8,A),$.rotation.y=-bt,$.castShadow=!0,$.receiveShadow=!0,n.add($)}for(let zt=0;zt<=se;zt++){const jt=Kt+(Zt-Kt)*zt/se,fe=O.x+it*jt+j,Yt=O.z+ct*jt+Tt,Qt=t.getSurfaceHeight(fe,Yt),A=new S(new Gt(.18,.24,2.4,7),l);A.position.set(fe,Qt+1.2,Yt),A.castShadow=!0,n.add(A),e&&e.addBuilding({minX:fe-.3,maxX:fe+.3,minZ:Yt-.3,maxZ:Yt+.3,roofY:Qt+5.5})}}};Mt({x:73.99,z:211.38},{x:57.96,z:276.64}),Mt({x:114.86,z:223.16},{x:98.76,z:287.29});const Bt=[[118.5,232,1.15],[125,234.5,1],[132,236,1.25],[139.5,238.5,.95],[146.5,241,1.1],[152.5,243.5,.9],[116.5,240,1.3],[123.5,242.5,1.05],[130.5,245,1.2],[138,246.5,1.35],[145,248.5,1],[114.5,249,1.1],[121.5,251.5,1.25],[129,253,.95],[136.5,254.5,1.15],[143,255,.9],[112,257.5,1.2],[119.5,259.5,1.05],[127,260.5,1.3],[133.5,262,1],[109.5,266,1.15],[117,267.5,1.25],[124,269,.95],[107,274.5,1.05],[114,275.5,1.2],[105,281.5,.95]];for(const[O,et,it]of Bt){const ct=t.getSurfaceHeight(O,et),lt=new S(new Gt(.16*it,.26*it,2.8*it,7),l);lt.position.set(O,ct+1.4*it,et),lt.castShadow=!0,n.add(lt);for(const[bt,ne,de]of[[2.8,1.85,3],[4.5,1.45,2.7],[6,1,2.3]]){const Kt=new S(new ai(ne*it,de*it,9),dt);Kt.position.set(O,ct+bt*it,et),Kt.castShadow=!0,Kt.receiveShadow=!0,n.add(Kt)}if(e){const bt=.32*it;e.addBuilding({minX:O-bt,maxX:O+bt,minZ:et-bt,maxZ:et+bt,roofY:ct+7.2*it})}}return i.add(n),{hedgeCount:u.length,treeCount:f.length}}class Fx{constructor(t,e,n){this.terrain=e,this.collisionWorld=n,this.position=new G(201.5,0,13),this.velocityY=0,this.onGround=!0,this.yaw=0,this.radius=.45,this.active=!0,this.flying=!1,this.indoorMode=!1,this.flyBoost=1,this.walkPhase=0,this.touchMoveX=0,this.touchMoveY=0,this.landmarkGroup=null,this.groundMeshes=null,this.indoorCollisionWorld=null,this.cars=null,this.raycaster=new qh,this.downDir=new G(0,-1,0),this.rayOrigin=new G,this.mesh=this.createCharacterMesh(),t.add(this.mesh),this.snapToTerrain()}setLandmarkGroup(t){this.landmarkGroup=t}setGroundMeshes(t){this.groundMeshes=t}setIndoorCollisionWorld(t){this.indoorCollisionWorld=t}getRoadSurfaceHeight(t,e,n){var o;if(!((o=this.groundMeshes)!=null&&o.length)||this.indoorMode)return-1/0;this.rayOrigin.set(t,n+1.4,e),this.raycaster.set(this.rayOrigin,this.downDir),this.raycaster.far=4;const s=this.raycaster.intersectObjects(this.groundMeshes,!1);return s.length>0?s[0].point.y:-1/0}setCars(t){this.cars=t}resolveCarCollisions(){if(!this.cars||this.indoorMode)return-1/0;let t=-1/0;for(let e=0;e<this.cars.length;e++){const n=this.cars[e],s=this.position.x-n.position.x,o=this.position.z-n.position.z;if(s*s+o*o>12)continue;const r=Math.cos(n.heading),a=Math.sin(n.heading),c=s*r-o*a,l=s*a+o*r,h=.88+this.radius,u=(n.modelType==="roomster"?2.12:1.78)+this.radius,f=n.position.y+(n.modelType==="roomster"?1.52:1.4);if(Math.abs(c)<h&&Math.abs(l)<u)if(this.position.y>=f-.35)f>t&&(t=f);else{const d=h-Math.abs(c),g=u-Math.abs(l);let x=0,m=0;d<g?x=c>=0?d:-d:m=l>=0?g:-g,this.position.x+=x*r+m*a,this.position.z+=-x*a+m*r}}return t}getCustomLandmarkHeight(t,e,n){if(!this.landmarkGroup||this.indoorMode)return-1/0;this.rayOrigin.set(t,n+1.4,e),this.raycaster.set(this.rayOrigin,this.downDir),this.raycaster.far=80;const s=this.raycaster.intersectObjects(this.landmarkGroup.children,!0);return s.length>0?s[0].point.y:-1/0}createCharacterMesh(){const t=new xe,e=new Y({color:16040595,roughness:.62}),n=new Y({color:3876378,roughness:.78}),s=new Y({color:16317180,roughness:.25}),o=new Y({color:1976635,roughness:.25}),r=new Y({color:223649,roughness:.58}),a=new Y({color:481669,roughness:.65}),c=new Y({color:14742270,roughness:.68}),l=new Y({color:1976635,roughness:.76}),h=new Y({color:1120295,roughness:.55}),u=new Y({color:14870768,roughness:.7}),f=[new mt(.01,0),new mt(.19,.02),new mt(.205,.14),new mt(.195,.28),new mt(.225,.46),new mt(.215,.6),new mt(.135,.66),new mt(.08,.68)],d=new _i(f,20),g=new S(d,r);g.scale.set(1.08,1,.72),g.position.y=.82,t.add(g);const x=new S(new Gt(.2,.205,.06,20),a);x.scale.set(1.07,1,.73),x.position.y=.84,t.add(x);const m=new S(new Ve(.185,16,12),l);m.scale.set(1.08,.78,.74),m.position.y=.79,t.add(m);const p=new S(new zn(.105,.028,8,18),c);p.rotation.x=Math.PI/2,p.position.y=1.49,t.add(p);const v=new S(new Gt(.068,.082,.13,14),e);v.position.y=1.54,t.add(v);const M=new xe;M.position.y=1.72;const _=new S(new Ve(.175,22,16),e);_.scale.set(.94,1.06,.98),M.add(_);for(const U of[-1,1]){const k=new S(new Ve(.036,10,8),e);k.scale.set(.55,1,.75),k.position.set(U*.162,-.01,-.01),M.add(k)}const R=new S(new Ve(.181,20,14,0,Math.PI*2,0,Math.PI*.48),n);R.scale.set(.97,1.02,1.01),R.rotation.x=-.28,R.position.set(0,.02,-.015),M.add(R);const T=new S(new Ve(.168,16,12),n);T.scale.set(.94,.85,.72),T.position.set(0,-.02,-.065),M.add(T);for(const U of[-.058,.058]){const k=new S(new Ve(.019,10,8),s);k.scale.set(1,1.08,.5),k.position.set(U,.01,.158),M.add(k);const Z=new S(new Ve(.012,8,8),o);Z.scale.set(1,1,.6),Z.position.set(U,.01,.164),M.add(Z);const N=new S(new fn(.005,.032,4,6),n);N.rotation.z=Math.PI/2,N.position.set(U,.044,.158),M.add(N)}const P=new S(new Ve(.016,8,8),e);P.scale.set(.85,1,1.1),P.position.set(0,-.018,.172),M.add(P);const C=new S(new zn(.024,.0045,6,10,Math.PI*.75),n);C.rotation.z=Math.PI*1.125,C.position.set(0,-.052,.156),M.add(C),t.add(M);const y=[new mt(.005,0),new mt(.072,.02),new mt(.07,.14),new mt(.062,.28),new mt(.052,.42),new mt(.038,.44)],w=new _i(y,14);w.rotateX(Math.PI);const b=U=>{const k=new xe;k.position.set(U*.235,1.4,0);const Z=new S(new Ve(.074,12,10),r);k.add(Z);const N=new S(w,r);k.add(N);const nt=new S(new Gt(.053,.05,.04,12),a);nt.position.y=-.43,k.add(nt);const rt=new S(new Ve(.052,12,10),e);return rt.scale.set(.85,1.15,.92),rt.position.y=-.48,k.add(rt),k};this.leftArm=b(-1),this.rightArm=b(1),t.add(this.leftArm),t.add(this.rightArm);const D=[new mt(.005,0),new mt(.095,.02),new mt(.092,.18),new mt(.08,.36),new mt(.072,.54),new mt(.064,.68),new mt(.045,.7)],z=new _i(D,14);z.rotateX(Math.PI);const F=U=>{const k=new xe;k.position.set(U*.11,.79,0);const Z=new S(new Ve(.094,12,10),l);k.add(Z);const N=new S(z,l);k.add(N);const nt=new S(new fn(.066,.11,6,12),h);nt.rotation.x=Math.PI/2,nt.scale.set(1,1,.78),nt.position.set(0,-.73,.045),k.add(nt);const rt=new S(new fn(.068,.112,6,12),u);return rt.rotation.x=Math.PI/2,rt.scale.set(1.03,1.03,.28),rt.position.set(0,-.768,.045),k.add(rt),k};return this.leftLeg=F(-1),this.rightLeg=F(1),t.add(this.leftLeg),t.add(this.rightLeg),t.traverse(U=>{U.isMesh&&(U.castShadow=!0,U.receiveShadow=!0)}),t}snapToTerrain(){this.position.y=this.terrain.getSurfaceHeight(this.position.x,this.position.z),this.mesh.position.copy(this.position)}setActive(t){this.active=t,this.mesh.visible=t,t||(this.flying=!1)}toggleFly(){return this.active?(this.flying=!this.flying,this.flyBoost=1,this.velocityY=0,this.flying&&this.onGround&&(this.position.y+=.6,this.onGround=!1),this.flying):!1}update(t,e,n){if(!this.active)return 0;let s=this.touchMoveY,o=this.touchMoveX;(e.has("KeyW")||e.has("ArrowUp"))&&(s+=1),(e.has("KeyS")||e.has("ArrowDown"))&&(s-=1),(e.has("KeyD")||e.has("ArrowRight"))&&(o+=1),(e.has("KeyA")||e.has("ArrowLeft"))&&(o-=1);const r=Math.abs(s)>.05||Math.abs(o)>.05,a=e.has("ShiftLeft")||e.has("ShiftRight");this.flying&&a?this.flyBoost=Math.min(8,this.flyBoost+t*2.8):this.flyBoost=Math.max(1,this.flyBoost-t*6);const c=this.flying?22*this.flyBoost:a?11.5:6.2;let l=0;if(r){const p=Math.sin(n),v=Math.cos(n);let M=-p*s+v*o,_=-v*s-p*o;const R=Math.hypot(M,_)||1;M/=R,_/=R;let T=this.position.x+M*c*t,P=this.position.z+_*c*t;if(this.indoorMode)if(this.indoorCollisionWorld){const C=this.indoorCollisionWorld.resolveCircle(T,P,this.radius,this.position.y);this.position.x=C.x,this.position.z=C.z}else this.position.x=T,this.position.z=P;else{if(this.landmarkGroup){const y=new G(M,0,_);for(const w of[.6,1.35]){this.rayOrigin.set(this.position.x,this.position.y+w,this.position.z),this.raycaster.set(this.rayOrigin,y),this.raycaster.far=this.radius+c*t+.15;const b=this.raycaster.intersectObjects(this.landmarkGroup.children,!0);if(b.length>0&&b[0].face){const D=b[0].face.normal.clone().transformDirection(b[0].object.matrixWorld);if(D.y=0,D.lengthSq()>1e-4){D.normalize();const z=(T-this.position.x)*D.x+(P-this.position.z)*D.z;z<0&&(T-=D.x*z,P-=D.z*z)}}}}const C=this.collisionWorld.resolveCircle(T,P,this.radius,this.position.y);this.position.x=C.x,this.position.z=C.z}this.yaw=Math.atan2(M,_),this.walkPhase+=t*(a?14:9),l=c}else{this.walkPhase=0;const p=this.indoorMode?this.indoorCollisionWorld:this.collisionWorld;if(p){const v=p.resolveCircle(this.position.x,this.position.z,this.radius,this.position.y);this.position.x=v.x,this.position.z=v.z}}const h=this.resolveCarCollisions(),u=this.indoorMode?0:this.terrain.getSurfaceHeight(this.position.x,this.position.z),f=this.getRoadSurfaceHeight(this.position.x,this.position.z,this.position.y),d=this.getCustomLandmarkHeight(this.position.x,this.position.z,this.position.y),g=this.indoorMode?this.indoorCollisionWorld:this.collisionWorld,x=g?g.getRoofHeightAt(this.position.x,this.position.z):-1/0,m=Math.max(u,f,x,d,h);if(this.flying){const p=14*Math.min(4.2,this.flyBoost);let v=0;e.has("Space")&&(v+=1),(e.has("KeyC")||e.has("ControlLeft"))&&(v-=1),this.position.y+=v*p*t,this.position.y<=m&&(this.position.y=m,this.flying=!1,this.onGround=!0),this.leftLeg.rotation.x=.15,this.rightLeg.rotation.x=-.15,this.leftArm.rotation.x=-.25,this.rightArm.rotation.x=-.25}else{e.has("Space")&&this.onGround&&(this.velocityY=7.2,this.onGround=!1),this.velocityY-=20*t,this.position.y+=this.velocityY*t,this.position.y<=m&&(this.position.y=m,this.velocityY=0,this.onGround=!0);const p=Math.sin(this.walkPhase)*.48;this.leftLeg.rotation.x=p,this.rightLeg.rotation.x=-p,this.leftArm.rotation.x=-p*.85,this.rightArm.rotation.x=p*.85}return this.mesh.position.copy(this.position),this.mesh.rotation.y=this.yaw,l}}class mr{constructor(t,e,n,s={}){this.scene=t,this.terrain=e,this.collisionWorld=n,this.modelType=s.model||"up",this.bodyColor=s.color??16317180,this.baseColor=new ge(this.bodyColor),this.position=new G(s.x??-28,0,s.z??-45),this.heading=s.heading??0,this.speed=0,this.trafficSpeed=0,this.steerAngle=0,this.touchSteer=0,this.touchThrottle=0,this.radius=1.55,this.occupied=!1,this.impactVx=0,this.impactVz=0,this.angularVel=0,this.stunTimer=0,this.health=100,this.damageLevel=0,this.smokeTimer=0,this.smokeParticles=[],this.wheels=[],this.bodyMesh=null,this.bodyMat=null,this.lightMat=null,this.tailMat=null,this.mesh=this.modelType==="roomster"?this.createRoomsterMesh(this.bodyColor):this.createCarMesh(this.bodyColor),t.add(this.mesh),this.snapToTerrain()}createRoomsterMesh(t=16317180){const e=new xe,n=new Y({color:t,roughness:.25,metalness:.18}),s=new Y({color:1451062,roughness:.08,metalness:.78}),o=new Y({color:1120295,roughness:.65}),r=new Y({color:14870768,roughness:.2,metalness:.85}),a=new Y({color:13358561,roughness:.3,metalness:.75}),c=new Y({color:988970,roughness:.85}),l=new Y({color:16707722,emissive:16707722,emissiveIntensity:.85}),h=new Y({color:16096779,emissive:14251782,emissiveIntensity:.4}),u=new Y({color:15680580,emissive:12131356,emissiveIntensity:.65}),f=new Y({color:16777215,roughness:.4}),d=new Yn;d.moveTo(-1.98,.28),d.quadraticCurveTo(-2.08,.42,-2.06,.66),d.quadraticCurveTo(-2.04,.84,-1.78,.9),d.lineTo(-1.12,1.02),d.quadraticCurveTo(-.88,1.38,-.52,1.5),d.lineTo(1.52,1.52),d.quadraticCurveTo(1.82,1.5,1.94,1.18),d.lineTo(2.04,.62),d.quadraticCurveTo(2.08,.36,1.95,.28),d.closePath();const g=1.44,x=new Ps(d,{depth:g,bevelEnabled:!0,bevelThickness:.14,bevelSize:.1,bevelSegments:4,curveSegments:12});x.translate(0,0,-g/2),x.rotateY(-Math.PI/2);const m=new S(x,n);this.bodyMesh=m,this.bodyMat=n,this.lightMat=l,this.tailMat=u,e.add(m);const p=new S(new B(1.38,.56,.08),s);p.position.set(0,1.29,-.9),p.rotation.x=.66,e.add(p);for(const w of[-.85,.85]){const b=Math.sign(w),D=new S(new fn(.045,.1,4,8),n);D.rotation.z=Math.PI/2,D.position.set(b*.94,.98,-.68),e.add(D);const z=new S(new fn(.025,2.7,4,8),o);z.rotation.x=Math.PI/2,z.position.set(b*.88,.48,.05),e.add(z);const F=new S(new B(.05,.46,2.38),o);F.position.set(w,1.25,.52),e.add(F);const U=new S(new B(.06,.39,.86),s);U.position.set(w+b*.015,1.24,-.2),e.add(U);const k=new S(new B(.06,.42,1.32),s);k.position.set(w+b*.015,1.26,.98),e.add(k)}const v=new S(new B(1.28,.44,.08),s);v.position.set(0,1.3,2.02),v.rotation.x=-.18,e.add(v);const M=new S(new fn(.14,.48,4,10),r);M.rotation.z=Math.PI/2,M.position.set(0,.68,-2.18),e.add(M);const _=new S(new fn(.11,.44,4,10),o);_.rotation.z=Math.PI/2,_.position.set(0,.68,-2.2),e.add(_);const R=new S(new B(.5,.13,.05),f);R.position.set(0,.44,-2.19),e.add(R);for(const w of[-.54,.54]){const b=new S(new fn(.035,2,4,8),o);b.rotation.x=Math.PI/2,b.position.set(w,1.66,.48),e.add(b)}const T=new S(new Gt(.012,.02,.25,8),o);T.position.set(0,1.74,-.45),T.rotation.x=-.35,e.add(T);for(const w of[-.62,.62]){const b=Math.sign(w),D=new S(new B(.32,.18,.1),o);D.position.set(w,.7,-2.14),e.add(D);const z=new S(new B(.22,.13,.08),l);z.position.set(w-b*.03,.7,-2.17),e.add(z);const F=new S(new B(.08,.13,.08),h);F.position.set(w+b*.11,.7,-2.16),e.add(F);const U=new S(new fn(.08,.34,4,8),u);U.position.set(w*1.15,.88,2.09),e.add(U)}const P=new Gt(.34,.34,.22,20);P.rotateZ(Math.PI/2);const C=new Gt(.21,.21,.24,16);C.rotateZ(Math.PI/2);const y=new Gt(.07,.07,.26,12);y.rotateZ(Math.PI/2);for(const[w,b,D]of[[-.84,.34,-1.32],[.84,.34,-1.32],[-.84,.34,1.32],[.84,.34,1.32]]){const z=new xe;z.position.set(w,b,D),z.add(new S(P,c)),z.add(new S(C,a)),z.add(new S(y,o)),e.add(z),this.wheels.push(z)}return e.traverse(w=>{w.isMesh&&(w.castShadow=!0,w.receiveShadow=!0)}),e}createCarMesh(t=16317180){const e=new xe,n=new Y({color:t,roughness:.26,metalness:.18}),s=new Y({color:1451062,roughness:.08,metalness:.78}),o=new Y({color:1120295,roughness:.7}),r=new Y({color:13358561,roughness:.3,metalness:.75}),a=new Y({color:988970,roughness:.85}),c=new Y({color:16707722,emissive:16707722,emissiveIntensity:.85}),l=new Y({color:16096779,emissive:14251782,emissiveIntensity:.4}),h=new Y({color:15680580,emissive:12131356,emissiveIntensity:.65}),u=new Yn;u.moveTo(-1.66,.26),u.quadraticCurveTo(-1.76,.4,-1.73,.64),u.quadraticCurveTo(-1.68,.82,-1.42,.88),u.lineTo(-.98,.96),u.quadraticCurveTo(-.74,1.32,-.36,1.4),u.lineTo(1.24,1.4),u.quadraticCurveTo(1.48,1.38,1.56,1.02),u.lineTo(1.66,.56),u.quadraticCurveTo(1.7,.34,1.58,.26),u.closePath();const f=1.42,d=new Ps(u,{depth:f,bevelEnabled:!0,bevelThickness:.14,bevelSize:.1,bevelSegments:4,curveSegments:12});d.translate(0,0,-f/2),d.rotateY(-Math.PI/2);const g=new S(d,n);this.bodyMesh=g,this.bodyMat=n,this.lightMat=c,this.tailMat=h,e.add(g);const x=new S(new B(1.34,.54,.08),s);x.position.set(0,1.22,-.78),x.rotation.x=.62,e.add(x);for(const C of[-.84,.84]){const y=Math.sign(C),w=new S(new fn(.04,.09,4,8),n);w.rotation.z=Math.PI/2,w.position.set(y*.93,.92,-.58),e.add(w);const b=new S(new B(.05,.42,1.66),o);b.position.set(C,1.18,.36),e.add(b);const D=new S(new B(.06,.36,.82),s);D.position.set(C+y*.015,1.18,-.05),e.add(D);const z=new S(new B(.06,.34,.64),s);z.position.set(C+y*.015,1.18,.82),e.add(z)}const m=new S(new B(1.28,.44,.08),s);m.position.set(0,1.16,1.65),m.rotation.x=-.22,e.add(m);for(const C of[-.66,.66]){const y=new S(new fn(.08,.24,4,8),h);y.position.set(C,.78,1.72),e.add(y)}const p=new S(new fn(.09,1.1,4,8),o);p.rotation.z=Math.PI/2,p.position.set(0,.38,-1.82),e.add(p);const v=new S(new Gt(.11,.11,.06,16),r);v.rotation.x=Math.PI/2,v.position.set(0,.7,-1.84),e.add(v);for(const C of[-.58,.58]){const y=Math.sign(C),w=new S(new B(.3,.17,.1),o);w.position.set(C,.68,-1.8),e.add(w);const b=new S(new B(.2,.12,.08),c);b.position.set(C-y*.03,.68,-1.83),e.add(b);const D=new S(new B(.08,.12,.08),l);D.position.set(C+y*.1,.68,-1.82),e.add(D)}const M=new S(new Gt(.012,.02,.26,8),o);M.position.set(0,1.52,1.05),M.rotation.x=.25,e.add(M);const _=new Gt(.32,.32,.22,20);_.rotateZ(Math.PI/2);const R=new Gt(.2,.2,.24,16);R.rotateZ(Math.PI/2);const T=new Gt(.065,.065,.26,12);T.rotateZ(Math.PI/2);const P=[[-.81,.32,-1.12],[.81,.32,-1.12],[-.81,.32,1.12],[.81,.32,1.12]];for(const[C,y,w]of P){const b=new xe;b.position.set(C,y,w),b.add(new S(_,a)),b.add(new S(R,r)),b.add(new S(T,o)),e.add(b),this.wheels.push(b)}return e.traverse(C=>{C.isMesh&&(C.castShadow=!0,C.receiveShadow=!0)}),e}snapToTerrain(){this.position.y=this.terrain.getSurfaceHeight(this.position.x,this.position.z)+.24,this.mesh.position.copy(this.position)}applyDamage(t){if(t<3.5)return;const e=Math.min(45,(t-3)*4.2);if(this.health=Math.max(0,this.health-e),this.damageLevel=1-this.health/100,this.mesh){const n=this.damageLevel;this.mesh.scale.set(1+n*.03,1-n*.04,1-n*.05)}if(this.bodyMat){const n=this.damageLevel,s=new ge(3359061);this.bodyMat.color.copy(this.baseColor).lerp(s,n*.45),this.bodyMat.roughness=.26+n*.55}this.health<65&&this.lightMat&&(this.lightMat.emissiveIntensity=.05,this.lightMat.color.setHex(4674921)),this.health<40&&this.tailMat&&(this.tailMat.emissiveIntensity=.05)}repair(){this.health=100,this.damageLevel=0,this.stunTimer=0,this.mesh&&this.mesh.scale.set(1,1,1),this.bodyMat&&(this.bodyMat.color.copy(this.baseColor),this.bodyMat.roughness=.26),this.lightMat&&(this.lightMat.emissiveIntensity=.65,this.lightMat.color.setHex(16707722)),this.tailMat&&(this.tailMat.emissiveIntensity=.45)}updateSmoke(t){for(let e=this.smokeParticles.length-1;e>=0;e--){const n=this.smokeParticles[e];n.life-=t,n.life<=0?(this.scene.remove(n.mesh),this.smokeParticles.splice(e,1)):(n.mesh.position.y+=t*2.4,n.mesh.position.x+=n.vx*t,n.mesh.position.z+=n.vz*t,n.mesh.scale.addScalar(t*1.1),n.mesh.material.opacity=Math.max(0,n.life/n.maxLife*.55))}if(!(this.health>=60)&&(this.smokeTimer-=t,this.smokeTimer<=0)){this.smokeTimer=this.health<25?.12:.25;const e=-Math.sin(this.heading),n=-Math.cos(this.heading),s=new zs({color:this.health<25?1976635:6583435,transparent:!0,opacity:.55}),o=new S(new Ve(.24,7,6),s);o.position.set(this.position.x+e*1.35+(Math.random()-.5)*.3,this.position.y+1.05,this.position.z+n*1.35+(Math.random()-.5)*.3),this.scene.add(o),this.smokeParticles.push({mesh:o,life:1.1,maxLife:1.1,vx:(Math.random()-.5)*.8,vz:(Math.random()-.5)*.8})}}update(t,e){this.updateSmoke(t),this.stunTimer>0&&(this.stunTimer=Math.max(0,this.stunTimer-t));const n=this.health<=0?.45:1-this.damageLevel*.25,s=(e.has("ShiftLeft")||e.has("ShiftRight")?32:24)*n,o=-10,r=18*n,a=28,c=4.2;if(this.occupied){e.has("KeyR")&&this.repair();const m=this.touchThrottle+(e.has("KeyW")||e.has("ArrowUp")?1:0)-(e.has("KeyS")||e.has("ArrowDown")?1:0);if(m>.1)this.speed+=r*Math.min(1,m)*t;else if(m<-.1)this.speed-=(this.speed>0?a:r*.7)*Math.min(1,-m)*t;else{const M=Math.sign(this.speed),_=Math.max(0,Math.abs(this.speed)-c*t);this.speed=M*_}if(e.has("Space")){const M=Math.sign(this.speed),_=Math.max(0,Math.abs(this.speed)-a*1.4*t);this.speed=M*_}this.speed=Math.max(o,Math.min(s,this.speed));const p=this.touchSteer+(e.has("KeyA")||e.has("ArrowLeft")?1:0)-(e.has("KeyD")||e.has("ArrowRight")?1:0),v=Math.max(-1,Math.min(1,p))*.55;if(this.steerAngle+=(v-this.steerAngle)*Math.min(1,t*10),Math.abs(this.speed)>.25){const M=this.speed/12*(1/(1+Math.abs(this.speed)*.03));this.heading+=this.steerAngle*M*t*3.2}}else{const m=Math.sign(this.speed),p=Math.max(0,Math.abs(this.speed)-c*2*t);this.speed=m*p}this.heading+=this.angularVel*t,this.angularVel*=Math.max(0,1-t*5.5);const l=-Math.sin(this.heading),h=-Math.cos(this.heading),u=this.position.x+(l*this.speed+this.impactVx)*t,f=this.position.z+(h*this.speed+this.impactVz)*t;this.impactVx*=Math.max(0,1-t*4.5),this.impactVz*=Math.max(0,1-t*4.5);const d=this.collisionWorld.resolveCircle(u,f,this.radius);if(this.position.x=d.x,this.position.z=d.z,d.collided){const m=Math.hypot(l*this.speed+this.impactVx,h*this.speed+this.impactVz);m>4&&this.applyDamage(m),this.speed=-this.speed*.25,this.impactVx*=-.25,this.impactVz*=-.25}const g=this.terrain.getSurfaceHeight(this.position.x,this.position.z)+.24,x=this.terrain.getSurfaceHeight(this.position.x+l*1.5,this.position.z+h*1.5)+.24;return this.position.y=g,(this.occupied||this.takenByPlayer||this.stunTimer>0||Math.abs(this.impactVx)>.2||Math.abs(this.impactVz)>.2||Math.abs(this.speed)>.1||this.trafficSpeed===0)&&(this.mesh.position.copy(this.position),this.mesh.rotation.order="YXZ",this.mesh.rotation.y=this.heading,this.mesh.rotation.x=Math.atan2(x-g,1.5)),this.wheels[0].rotation.y=this.steerAngle,this.wheels[1].rotation.y=this.steerAngle,Math.abs(this.speed)}}function Bx(i){for(let n=0;n<i.length;n++){const s=i[n];for(let o=n+1;o<i.length;o++){const r=i[o],a=r.position.x-s.position.x,c=r.position.z-s.position.z,l=a*a+c*c;if(l>=7.5625||l<1e-6)continue;const h=Math.sqrt(l),u=a/h,f=c/h,d=(2.75-h)*.5;s.position.x-=u*d,s.position.z-=f*d,r.position.x+=u*d,r.position.z+=f*d;const g=s.occupied?s.speed:s.trafficSpeed,x=r.occupied?r.speed:r.trafficSpeed,m=-Math.sin(s.heading)*g+s.impactVx,p=-Math.cos(s.heading)*g+s.impactVz,v=-Math.sin(r.heading)*x+r.impactVx,M=-Math.cos(r.heading)*x+r.impactVz,_=(m-v)*u+(p-M)*f;if(_>.4){const R=_*.72;s.impactVx-=u*R,s.impactVz-=f*R,r.impactVx+=u*R,r.impactVz+=f*R,s.speed*=.4,r.speed*=.4,s.angularVel+=(Math.random()-.5)*.6*Math.min(3,_*.25),r.angularVel+=(Math.random()-.5)*.9*Math.min(4,_*.35),s.occupied||(s.stunTimer=Math.max(s.stunTimer,2.5)),r.occupied||(r.stunTimer=Math.max(r.stunTimer,2.5)),s.applyDamage(_),r.applyDamage(_)}}}}const Jl=[14427686,2450411,15381256,1483594,13358561,4674921,16347926,16317180];class kx{constructor(t,e,n,s,o=null,r=48){if(this.terrain=e,this.agents=[],!(!s||s.length===0))for(let a=0;a<r;a++){const c=s[Math.floor((a*7+3)%s.length)],l=a%2===0?"up":"roomster",h=Jl[a%Jl.length],u=new mr(t,e,n,{model:l,color:h});o&&o.push(u);const f=a%3===0?-1:1,d=f>0?0:c.length-1;this.agents.push({entity:u,path:c,segIdx:d,t:a*.17%1,dir:f,speed:8.5+a%5*1.4})}}update(t){for(const e of this.agents){if(e.entity.occupied||e.entity.takenByPlayer||e.entity.stunTimer>0)continue;const n=e.path,s=e.segIdx+e.dir;if(s<0||s>=n.length){e.dir*=-1,e.t=0;continue}const o=n[e.segIdx],r=n[s],a=r.x-o.x,c=r.z-o.z,l=Math.hypot(a,c)||1;if(e.t+=e.speed*t/l,e.t>=1){e.segIdx=s,e.t-=1;continue}const h=a/l,u=c/l,f=-u*1.5,d=h*1.5,g=o.x+a*e.t+f,x=o.z+c*e.t+d,m=this.terrain.getSurfaceHeight(g,x)+.24,p=this.terrain.getSurfaceHeight(g+h*1.5,x+u*1.5)+.24,v=Math.atan2(-h,-u);e.entity.position.set(g,m,x),e.entity.heading=v,e.entity.trafficSpeed=e.speed,e.entity.mesh.position.set(g,m,x),e.entity.mesh.rotation.order="YXZ",e.entity.mesh.rotation.y=v,e.entity.mesh.rotation.x=Math.atan2(p-m,1.5);for(const M of e.entity.wheels)M.rotation.x-=e.speed*t*3.1}}}const Hx=document.getElementById("app"),Kl=document.getElementById("status-text"),mi=document.getElementById("mode-badge"),Gx=document.getElementById("speed-text"),Vx=document.getElementById("coords-text"),ia=document.getElementById("map-open-btn"),ki=document.getElementById("map-modal"),Oe=document.getElementById("map-canvas"),sa=document.getElementById("map-close-btn"),ti=document.getElementById("map-zoom-city"),ei=document.getElementById("map-zoom-region"),Dn=document.getElementById("interior-btn"),Ye=new zh;Ye.background=new ge(8900331);Ye.fog=new ur(10212335,75e-5);const to=new _n(60,window.innerWidth/window.innerHeight,.25,3500),wn=new cg({antialias:!0});wn.setSize(window.innerWidth,window.innerHeight);wn.setPixelRatio(Math.min(window.devicePixelRatio,2));wn.shadowMap.enabled=!0;wn.shadowMap.type=ih;Hx.appendChild(wn.domElement);const Wx=new Wh(14742270,4153874,.85);Ye.add(Wx);const yn=new Yh(16776171,1.35);yn.position.set(180,260,140);yn.castShadow=!0;yn.shadow.mapSize.set(2048,2048);yn.shadow.camera.near=20;yn.shadow.camera.far=900;const gr=260;yn.shadow.camera.left=-gr;yn.shadow.camera.right=gr;yn.shadow.camera.top=gr;yn.shadow.camera.bottom=-gr;Ye.add(yn);Ye.add(yn.target);const rn=new Jg,kn=new jh(25),te=new Fx(Ye,rn,kn),ec=new mr(Ye,rn,kn,{model:"up",x:205.8,z:13,heading:Math.PI/2}),jl=We(15.89738,49.09417),Xx=new mr(Ye,rn,kn,{model:"roomster",x:jl.x,z:jl.z,heading:Math.PI/2}),bi=[ec,Xx];te.setCars(bi);const $l=[14427686,2450411,4674921,13358561,1483594,15381256,16317180,16347926],Yx=[{x:197.2,z:-9,h:-Math.PI/2},{x:197.2,z:-3.5,h:-Math.PI/2},{x:197.2,z:2,h:-Math.PI/2},{x:197.2,z:7.5,h:-Math.PI/2},{x:197.2,z:13,h:-Math.PI/2},{x:197.2,z:18.5,h:-Math.PI/2},{x:197.2,z:24,h:-Math.PI/2},{x:205.8,z:-9,h:Math.PI/2},{x:205.8,z:-3.5,h:Math.PI/2},{x:205.8,z:2,h:Math.PI/2},{x:205.8,z:7.5,h:Math.PI/2},{x:205.8,z:18.5,h:Math.PI/2},{x:205.8,z:24,h:Math.PI/2}];Yx.forEach((i,t)=>{const e=t%3===1,n=$l[t%$l.length],s=new mr(Ye,rn,kn,{model:e?"roomster":"up",color:n,x:i.x,z:i.z,heading:i.h+(t%2===0?.03:-.02)});bi.push(s)});let ye=null;const ri=new Set;let wi=.2,yi=.35,Vn=11;const Ti=We(co.kostel.lon,co.kostel.lat),lo=_x();te.setIndoorCollisionWorld(lo.collisionWorld);let un=!1,Qh=.2,tu=11;function yc(){un||ye||(te.position.clone(),Qh=wi,tu=Vn,un=!0,te.indoorMode=!0,te.flying=!1,te.velocityY=0,te.onGround=!0,Ye.remove(te.mesh),lo.scene.add(te.mesh),te.position.copy(lo.spawnPos),te.mesh.position.copy(te.position),wi=-Math.PI/2,yi=.22,Vn=7.5)}function xr(){un&&(un=!1,te.indoorMode=!1,lo.scene.remove(te.mesh),Ye.add(te.mesh),te.position.set(Ti.x-24,0,Ti.z),te.velocityY=0,te.onGround=!0,te.snapToTerrain(),wi=Qh,Vn=tu)}Dn==null||Dn.addEventListener("click",()=>{un?xr():yc()});let Ge=null,nc=null,xs=!1,oa=0;const De={cx:40,cz:30,scale:.42},Ql=(i,t)=>{un&&xr(),ye?(ye.position.set(i,0,t),ye.speed=0,ye.snapToTerrain()):(te.position.set(i,0,t),te.snapToTerrain())},eu=()=>{const i=new Set(["bonov","ohrazenice","popovice","prilozany","ratiborice","vacenovice"]),t=new Set(["blatnice","bohusice","lesunky","lukov","pristpo"]),e=[];for(const[n,s]of Object.entries(co)){const{x:o,z:r}=We(s.lon,s.lat),a=t.has(n)?"village":i.has(n)?"district":"landmark";e.push({key:n,label:s.label.replace(" Jaroměřice nad Rokytnou",""),x:o,z:r,cat:a})}return e.push({key:"sportovni_areal",label:"Sportovní areál",x:-351,z:8.5,cat:"landmark"}),e.push({key:"auto",label:"Auto",x:ec.position.x,z:ec.position.z,cat:"landmark"}),e},ho=()=>{if(!xs||!Oe)return;const i=Oe.getBoundingClientRect(),t=Math.min(2,window.devicePixelRatio||1),e=Math.max(300,Math.round(i.width)),n=Math.max(240,Math.round(i.height));(Oe.width!==e*t||Oe.height!==n*t)&&(Oe.width=e*t,Oe.height=n*t);const s=Oe.getContext("2d");s.setTransform(t,0,0,t,0,0),s.fillStyle="#0f172a",s.fillRect(0,0,e,n);const o=(u,f)=>({sx:e*.5+(u-De.cx)*De.scale,sy:n*.5+(f-De.cz)*De.scale});if(Ge!=null&&Ge.parkPolys){s.fillStyle="rgba(21, 128, 61, 0.42)";for(const u of Ge.parkPolys)u.length<3||(s.beginPath(),u.forEach((f,d)=>{const{sx:g,sy:x}=o(f.x,f.z);d===0?s.moveTo(g,x):s.lineTo(g,x)}),s.closePath(),s.fill())}if(Ge!=null&&Ge.waterPaths){s.strokeStyle="#0284c7",s.lineCap="round",s.lineJoin="round";for(const u of Ge.waterPaths)u.pts.length<2||(s.lineWidth=Math.max(1.5,u.width*De.scale*.7),s.beginPath(),u.pts.forEach((f,d)=>{const{sx:g,sy:x}=o(f.x,f.z);d===0?s.moveTo(g,x):s.lineTo(g,x)}),s.stroke())}if(Ge!=null&&Ge.roadPaths){s.strokeStyle="#64748b",s.lineCap="round",s.lineJoin="round",s.lineWidth=Math.max(1,5.5*De.scale);for(const u of Ge.roadPaths)u.length<2||(s.beginPath(),u.forEach((f,d)=>{const{sx:g,sy:x}=o(f.x,f.z);d===0?s.moveTo(g,x):s.lineTo(g,x)}),s.stroke())}const r=eu(),a={landmark:"#facc15",district:"#4ade80",village:"#38bdf8"};s.font="600 11px system-ui, sans-serif",s.textBaseline="middle";for(const u of r){const{sx:f,sy:d}=o(u.x,u.z);if(f<-40||f>e+40||d<-20||d>n+20)continue;s.fillStyle=a[u.cat],s.beginPath(),s.arc(f,d,5.5,0,Math.PI*2),s.fill(),s.strokeStyle="#0f172a",s.lineWidth=1.5,s.stroke();const g=s.measureText(u.label).width;s.fillStyle="rgba(15, 23, 42, 0.84)",s.fillRect(f+8,d-8,g+8,16),s.fillStyle="#f8fafc",s.fillText(u.label,f+12,d)}const c=ye?ye.position:te.position,{sx:l,sy:h}=o(c.x,c.z);s.fillStyle="#ef4444",s.beginPath(),s.arc(l,h,6.5,0,Math.PI*2),s.fill(),s.strokeStyle="#ffffff",s.lineWidth=2,s.stroke()},nu=i=>{i==="region"?(De.cx=-100,De.cz=200,De.scale=.068,ei==null||ei.classList.add("active"),ti==null||ti.classList.remove("active")):(De.cx=40,De.cz=30,De.scale=.42,ti==null||ti.classList.add("active"),ei==null||ei.classList.remove("active")),ho()},Xi=(i=null)=>{var t;xs=i!==null?i:!xs,ki==null||ki.classList.toggle("hidden",!xs),xs&&(ri.clear(),(t=document.exitPointerLock)==null||t.call(document),ho(),requestAnimationFrame(ho))};ia==null||ia.addEventListener("click",()=>Xi(!0));sa==null||sa.addEventListener("click",()=>Xi(!1));ti==null||ti.addEventListener("click",()=>nu("city"));ei==null||ei.addEventListener("click",()=>nu("region"));ki==null||ki.addEventListener("click",i=>{i.target===ki&&Xi(!1)});let Fn=null;Oe==null||Oe.addEventListener("pointerdown",i=>{var t;Fn={x:i.clientX,y:i.clientY,cx:De.cx,cz:De.cz,moved:!1},(t=Oe.setPointerCapture)==null||t.call(Oe,i.pointerId)});Oe==null||Oe.addEventListener("pointermove",i=>{if(!Fn)return;const t=i.clientX-Fn.x,e=i.clientY-Fn.y;Math.hypot(t,e)>4&&(Fn.moved=!0),De.cx=Fn.cx-t/De.scale,De.cz=Fn.cz-e/De.scale,ho()});Oe==null||Oe.addEventListener("pointerup",i=>{if(!Fn)return;const t=!Fn.moved;if(Fn=null,!t)return;const e=Oe.getBoundingClientRect(),n=i.clientX-e.left,s=i.clientY-e.top,o=e.width,r=e.height,a=eu();let c=null,l=16;for(const f of a){const d=o*.5+(f.x-De.cx)*De.scale,g=r*.5+(f.z-De.cz)*De.scale,x=Math.hypot(n-d,s-g);x<l&&(l=x,c=f)}if(c){const f=c.key==="auto"?2.5:18;Ql(c.x,c.z+f),Xi(!1);return}const h=De.cx+(n-o*.5)/De.scale,u=De.cz+(s-r*.5)/De.scale;Ql(h,u),Xi(!1)});Oe==null||Oe.addEventListener("wheel",i=>{i.preventDefault();const t=i.deltaY<0?1.18:1/1.18;De.scale=Math.max(.03,Math.min(2.5,De.scale*t)),ho()},{passive:!1});window.addEventListener("keydown",i=>{if(i.code==="Space"&&!i.repeat&&te.active){const t=performance.now();if(t-oa<320){const e=te.toggleFly();mi.textContent=e?"Létání":"Chůze",oa=0}else oa=t}ri.add(i.code),i.code==="KeyE"&&(un?xr():!iu()&&!ye&&Math.hypot(te.position.x-Ti.x,te.position.z-Ti.z)<26&&yc()),i.code==="KeyT"&&(rn.enabled=!rn.enabled,rn.updateGeometry(),te.snapToTerrain(),bi.forEach(t=>t.snapToTerrain())),i.code==="KeyO"&&(Ge!=null&&Ge.toggleOrtofotoRoofs)&&Ge.toggleOrtofotoRoofs(),i.code==="KeyM"&&Xi(),i.code==="Escape"&&xs&&Xi(!1)});window.addEventListener("keyup",i=>ri.delete(i.code));wn.domElement.addEventListener("click",()=>{var i,t;(t=(i=wn.domElement).requestPointerLock)==null||t.call(i)});window.addEventListener("mousemove",i=>{document.pointerLockElement===wn.domElement&&(wi-=i.movementX*.0028,yi=Math.max(.08,Math.min(1.35,yi+i.movementY*.0025)))});window.addEventListener("wheel",i=>{Vn=Math.max(4,Math.min(45,Vn+i.deltaY*.01))},{passive:!0});window.addEventListener("resize",()=>{to.aspect=window.innerWidth/window.innerHeight,to.updateProjectionMatrix(),wn.setSize(window.innerWidth,window.innerHeight)});function iu(){if(ye)return ye.occupied=!1,te.position.set(ye.position.x+2.4,ye.position.y,ye.position.z),te.setActive(!0),ye=null,mi.textContent=te.flying?"Létání":"Chůze",mi.classList.remove("driving"),!0;{let i=null,t=5.5;for(const e of bi){const n=te.position.distanceTo(e.position);n<t&&(t=n,i=e)}if(i)return i.occupied=!0,i.takenByPlayer=!0,ye=i,te.setActive(!1),mi.textContent=i.modelType==="roomster"?"Roomster":"VW up!",mi.classList.add("driving"),!0}return!1}const pn=document.getElementById("touch-joystick"),ar=document.getElementById("touch-knob"),vn=document.getElementById("btn-touch-fly"),Zo=document.getElementById("btn-touch-sprint"),Tn=document.getElementById("btn-touch-down"),Zs=document.getElementById("btn-touch-action"),eo=document.getElementById("btn-touch-repair"),js=document.getElementById("btn-touch-jump");let uo=null;const su=(i,t)=>{if(!pn||!ar)return;const e=pn.getBoundingClientRect(),n=e.left+e.width*.5,s=e.top+e.height*.5,o=e.width*.38;let r=i-n,a=t-s;const c=Math.hypot(r,a);c>o&&(r=r/c*o,a=a/c*o),ar.style.transform=`translate(${r}px, ${a}px)`;const l=r/o,h=-a/o;te.touchMoveX=l,te.touchMoveY=h,ye&&(ye.touchSteer=-l,ye.touchThrottle=h)},ou=()=>{uo=null,ar&&(ar.style.transform="translate(0px, 0px)"),te.touchMoveX=0,te.touchMoveY=0,ye&&(ye.touchSteer=0,ye.touchThrottle=0)};pn==null||pn.addEventListener("touchstart",i=>{if(i.preventDefault(),uo===null&&i.changedTouches.length>0){const t=i.changedTouches[0];uo=t.identifier,su(t.clientX,t.clientY)}},{passive:!1});pn==null||pn.addEventListener("touchmove",i=>{i.preventDefault();for(const t of i.changedTouches)if(t.identifier===uo){su(t.clientX,t.clientY);break}},{passive:!1});pn==null||pn.addEventListener("touchend",i=>{for(const t of i.changedTouches)t.identifier===uo&&ou()});pn==null||pn.addEventListener("touchcancel",ou);let Ss=null,ic=0,sc=0,no=0;wn.domElement.addEventListener("touchstart",i=>{if(i.touches.length===1&&Ss===null){const t=i.touches[0];Ss=t.identifier,ic=t.clientX,sc=t.clientY}else i.touches.length===2&&(Ss=null,no=Math.hypot(i.touches[0].clientX-i.touches[1].clientX,i.touches[0].clientY-i.touches[1].clientY))},{passive:!0});wn.domElement.addEventListener("touchmove",i=>{if(i.touches.length===1&&Ss!==null){const t=i.touches[0];t.identifier===Ss&&(wi-=(t.clientX-ic)*.0055,yi=Math.max(.08,Math.min(1.35,yi+(t.clientY-sc)*.0045)),ic=t.clientX,sc=t.clientY)}else if(i.touches.length===2){const t=Math.hypot(i.touches[0].clientX-i.touches[1].clientX,i.touches[0].clientY-i.touches[1].clientY);no>0&&(Vn=Math.max(4,Math.min(45,Vn-(t-no)*.08))),no=t}},{passive:!0});wn.domElement.addEventListener("touchend",i=>{i.touches.length===0&&(Ss=null,no=0)});const ru=(i,t)=>{if(!i)return;i.addEventListener("pointerdown",n=>{n.preventDefault(),ri.add(t),i.classList.add("is-active")});const e=()=>{ri.delete(t),i.classList.remove("is-active")};i.addEventListener("pointerup",e),i.addEventListener("pointercancel",e),i.addEventListener("pointerleave",e)};ru(js,"Space");ru(Tn,"KeyC");let Jo=!1;Zo==null||Zo.addEventListener("click",()=>{Jo=!Jo,Jo?ri.add("ShiftLeft"):ri.delete("ShiftLeft"),Zo.classList.toggle("is-active",Jo)});vn==null||vn.addEventListener("click",()=>{if(!te.active)return;const i=te.toggleFly();mi.textContent=i?"Létání":"Chůze",vn.classList.toggle("is-active",i),Tn==null||Tn.classList.toggle("hidden",!i)});Zs==null||Zs.addEventListener("click",()=>{un?xr():!iu()&&!ye&&Math.hypot(te.position.x-Ti.x,te.position.z-Ti.z)<26&&yc(),ye?(Zs.textContent="Vystoupit",vn==null||vn.classList.add("hidden"),Tn==null||Tn.classList.add("hidden"),js&&(js.textContent="Brzda")):(Zs.textContent="Auto [E]",vn==null||vn.classList.remove("hidden"),Tn==null||Tn.classList.toggle("hidden",!te.flying),js&&(js.textContent="Skok"))});eo==null||eo.addEventListener("click",()=>{ye==null||ye.repair()});async function qx(){const i=await rn.loadOptionalDem("/terrain.json"),t=rn.createMesh(12e3,480);Ye.add(t);try{const e=await Ex(Ye,rn,kn);Ge=e,te.setLandmarkGroup(e.landmarkGroup),te.setGroundMeshes(e.roadMeshes),nc=new kx(Ye,rn,kn,e.roadPaths,bi,48),Ox(Ye,rn,kn),xx(Ye,rn,kn),vx(Ye,rn,kn);const n=gx(Ye,rn);Ye.add(tc("Hora Ebott",n.pos.x,n.baseY+n.peakH+5,n.pos.z));const s=i?"ČÚZK DEM":"údolí Rokytné";Kl.textContent=`Načteno (${e.sourceName}): ${e.buildingCount} budov, ${e.roadCount} cest, ${e.landmarkCount} dominant (${s})`}catch(e){Kl.textContent=`Chyba načtení mapy: ${e.message}`}te.snapToTerrain(),bi.forEach(e=>e.snapToTerrain())}qx();const Zx=new Zg,ra=new qh,th=new G,eh=new G;function au(){requestAnimationFrame(au);const i=Math.min(.05,Zx.getDelta()),t=te.update(i,ri,wi);un&&(te.flying=!1,te.position.y<0&&(te.position.y=0),te.position.x=Math.max(-13.5,Math.min(20,te.position.x)),te.position.z=Math.max(-11.5,Math.min(11.5,te.position.z)),te.mesh.position.copy(te.position),Vn=Math.min(Vn,13.5)),nc&&!un&&nc.update(i),un||Bx(bi);let e=0;for(const g of bi){const x=g.update(i,ri);g===ye&&(e=x)}const n=ye?ye.position:te.position,s=ye?e:t,o=n.y+(ye?1.6:1.7),r=Math.sin(wi)*Math.cos(yi),a=Math.sin(yi),c=Math.cos(wi)*Math.cos(yi);let l=Vn;if(!un){if(Ge!=null&&Ge.landmarkGroup){eh.set(r,a,c);for(const g of[0,-.35]){th.set(n.x,o+g,n.z),ra.set(th,eh),ra.far=l;const x=ra.intersectObjects(Ge.landmarkGroup.children,!0);x.length>0&&(l=Math.min(l,Math.max(.25,x[0].distance-.38)))}}for(let g=.25;g<=l;g+=.25){const x=n.x+r*g,m=o+a*g,p=n.z+c*g;if(kn.resolveCircle(x,p,.42,m).collided){l=Math.min(l,Math.max(.25,g-.35));break}}}!ye&&(te!=null&&te.mesh)&&(te.mesh.visible=l>=.55);const h=n.x+r*l;let u=o+a*l;const f=n.z+c*l;if(!un){const g=rn.getSurfaceHeight(h,f)+.45;u<g&&(u=g)}if(to.position.set(h,u,f),to.lookAt(n.x,o,n.z),yn.position.set(n.x+140,n.y+220,n.z+110),yn.target.position.copy(n),un)mi.textContent="Kostel sv. Markéty",Dn==null||Dn.classList.remove("hidden"),Dn&&(Dn.textContent="Odejít z kostela [E]");else{ye||(mi.textContent=te.flying?"Létání":"Chůze");const g=!ye&&Math.hypot(te.position.x-Ti.x,te.position.z-Ti.z)<26;Dn&&(Dn.classList.toggle("hidden",!g),g&&(Dn.textContent="Vstoupit do kostela [E]"))}Gx.textContent=`${Math.round(s*3.6)} km/h`,eo&&eo.classList.toggle("hidden",!(ye&&ye.health<99)),Tn&&!ye&&(Tn.classList.toggle("hidden",!te.flying),vn==null||vn.classList.toggle("is-active",te.flying));const d=Kh(n.x,n.z);Vx.textContent=`${d.lat.toFixed(5)}° N, ${d.lon.toFixed(5)}° E`,wn.render(un?lo.scene:Ye,to)}au();
