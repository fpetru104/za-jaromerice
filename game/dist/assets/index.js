(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const cc="170",lu=0,Lc=1,hu=2,sh=1,oh=2,Qn=3,yi=0,$e=1,Ae=2,mi=0,vs=1,Dc=2,zc=3,Uc=4,uu=5,Ni=100,du=101,fu=102,pu=103,mu=104,gu=200,xu=201,_u=202,vu=203,ha=204,ua=205,Mu=206,wu=207,yu=208,Su=209,Eu=210,bu=211,Tu=212,Au=213,Cu=214,da=0,fa=1,pa=2,As=3,ma=4,ga=5,xa=6,_a=7,rh=0,Ru=1,Pu=2,gi=0,Iu=1,Lu=2,Du=3,zu=4,Uu=5,Nu=6,Ou=7,ah=300,Cs=301,Rs=302,va=303,Ma=304,hr=306,an=1e3,Fi=1001,wa=1002,Mn=1003,Fu=1004,vo=1005,Hn=1006,yr=1007,Bi=1008,oi=1009,ch=1010,lh=1011,ao=1012,lc=1013,Hi=1014,Gn=1015,po=1016,hc=1017,uc=1018,Ps=1020,hh=35902,uh=1021,dh=1022,Un=1023,fh=1024,ph=1025,Ms=1026,Is=1027,dc=1028,fc=1029,mh=1030,pc=1031,mc=1033,jo=33776,$o=33777,Qo=33778,tr=33779,ya=35840,Sa=35841,Ea=35842,ba=35843,Ta=36196,Aa=37492,Ca=37496,Ra=37808,Pa=37809,Ia=37810,La=37811,Da=37812,za=37813,Ua=37814,Na=37815,Oa=37816,Fa=37817,Ba=37818,ka=37819,Ha=37820,Ga=37821,er=36492,Va=36494,Wa=36495,gh=36283,Xa=36284,Ya=36285,qa=36286,Bu=3200,ku=3201,xh=0,Hu=1,fi="",Ce="srgb",Us="srgb-linear",ur="linear",Ie="srgb",Zi=7680,Nc=519,Gu=512,Vu=513,Wu=514,_h=515,Xu=516,Yu=517,qu=518,Zu=519,Za=35044,Oc="300 es",ni=2e3,ir=2001;class Ns{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sr=Math.PI/180,Ja=180/Math.PI;function ii(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function nn(i,t,e){return Math.max(t,Math.min(e,i))}function Ju(i,t){return(i%t+t)%t}function Er(i,t,e){return(1-e)*i+e*t}function Bn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Le(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class dt{constructor(t=0,e=0){dt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(nn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Me{constructor(t,e,n,s,o,r,a,c,l){Me.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l)}set(t,e,n,s,o,r,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=o,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=s[0],p=s[3],m=s[6],v=s[1],M=s[4],_=s[7],P=s[2],A=s[5],C=s[8];return o[0]=r*x+a*v+c*P,o[3]=r*p+a*M+c*A,o[6]=r*m+a*_+c*C,o[1]=l*x+h*v+u*P,o[4]=l*p+h*M+u*A,o[7]=l*m+h*_+u*C,o[2]=d*x+f*v+g*P,o[5]=d*p+f*M+g*A,o[8]=d*m+f*_+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*a*l-n*o*h+n*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*r-a*l,d=a*c-h*o,f=l*o-r*c,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*r)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*o-a*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(r*e-n*o)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(br.makeScale(t,e)),this}rotate(t){return this.premultiply(br.makeRotation(-t)),this}translate(t,e){return this.premultiply(br.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const br=new Me;function vh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ku(){const i=sr("canvas");return i.style.display="block",i}const Fc={};function Qs(i){i in Fc||(Fc[i]=!0,console.warn(i))}function ju(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function $u(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Qu(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Te={enabled:!0,workingColorSpace:Us,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ie&&(i.r=si(i.r),i.g=si(i.g),i.b=si(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ie&&(i.r=ws(i.r),i.g=ws(i.g),i.b=ws(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===fi?ur:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Bc=[.64,.33,.3,.6,.15,.06],kc=[.2126,.7152,.0722],Hc=[.3127,.329],Gc=new Me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vc=new Me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Te.define({[Us]:{primaries:Bc,whitePoint:Hc,transfer:ur,toXYZ:Gc,fromXYZ:Vc,luminanceCoefficients:kc,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:Bc,whitePoint:Hc,transfer:Ie,toXYZ:Gc,fromXYZ:Vc,luminanceCoefficients:kc,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}});let Ji;class td{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ji===void 0&&(Ji=sr("canvas")),Ji.width=t.width,Ji.height=t.height;const n=Ji.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ji}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=sr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=si(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(si(e[n]/255)*255):e[n]=si(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ed=0;class Mh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=ii(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Tr(s[r].image)):o.push(Tr(s[r]))}else o=Tr(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function Tr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?td.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let nd=0;class cn extends Ns{constructor(t=cn.DEFAULT_IMAGE,e=cn.DEFAULT_MAPPING,n=Fi,s=Fi,o=Hn,r=Bi,a=Un,c=oi,l=cn.DEFAULT_ANISOTROPY,h=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=ii(),this.name="",this.source=new Mh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ah)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case an:t.x=t.x-Math.floor(t.x);break;case Fi:t.x=t.x<0?0:1;break;case wa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case an:t.y=t.y-Math.floor(t.y);break;case Fi:t.y=t.y<0?0:1;break;case wa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=ah;cn.DEFAULT_ANISOTROPY=1;class ze{constructor(t=0,e=0,n=0,s=1){ze.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],x=c[2],p=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,_=(f+1)/2,P=(m+1)/2,A=(h+d)/4,C=(u+x)/4,R=(g+p)/4;return M>_&&M>P?M<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(M),s=A/n,o=C/n):_>P?_<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(_),n=A/s,o=R/s):P<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(P),n=C/o,s=R/o),this.set(n,s,o,e),this}let v=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class id extends Ns{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ze(0,0,t,e),this.scissorTest=!1,this.viewport=new ze(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new cn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Mh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Gi extends id{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class wh extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class sd extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mo{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const d=o[r+0],f=o[r+1],g=o[r+2],x=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==d||l!==f||h!==g){let p=1-a;const m=c*d+l*f+h*g+u*x,v=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){const P=Math.sqrt(M),A=Math.atan2(P,m*v);p=Math.sin(p*A)/P,a=Math.sin(a*A)/P}const _=a*v;if(c=c*p+d*_,l=l*p+f*_,h=h*p+g*_,u=u*p+x*_,p===1-a){const P=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=P,l*=P,h*=P,u*=P}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=o[r],d=o[r+1],f=o[r+2],g=o[r+3];return t[e]=a*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-a*f,t[e+2]=l*g+h*f+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(o/2),d=c(n/2),f=c(s/2),g=c(o/2);switch(r){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(o-l)*f,this._z=(r-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(o-l)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(r-s)/f,this._x=(o+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(nn(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+r*a+s*l-o*c,this._y=s*h+r*c+o*a-n*l,this._z=o*h+r*l+n*c-s*a,this._w=r*h-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=o*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class G{constructor(t=0,e=0,n=0){G.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*n),h=2*(a*e-o*s),u=2*(o*n-r*e);return this.x=e+c*l+r*u-a*h,this.y=n+c*h+a*l-o*u,this.z=s+c*u+o*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ar.copy(this).projectOnVector(t),this.sub(Ar)}reflect(t){return this.sub(Ar.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(nn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ar=new G,Wc=new mo;class Yi{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Pn):Pn.fromBufferAttribute(o,r),Pn.applyMatrix4(t.matrixWorld),this.expandByPoint(Pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Mo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mo.copy(n.boundingBox)),Mo.applyMatrix4(t.matrixWorld),this.union(Mo)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pn),Pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Gs),wo.subVectors(this.max,Gs),Ki.subVectors(t.a,Gs),ji.subVectors(t.b,Gs),$i.subVectors(t.c,Gs),ai.subVectors(ji,Ki),ci.subVectors($i,ji),Ci.subVectors(Ki,$i);let e=[0,-ai.z,ai.y,0,-ci.z,ci.y,0,-Ci.z,Ci.y,ai.z,0,-ai.x,ci.z,0,-ci.x,Ci.z,0,-Ci.x,-ai.y,ai.x,0,-ci.y,ci.x,0,-Ci.y,Ci.x,0];return!Cr(e,Ki,ji,$i,wo)||(e=[1,0,0,0,1,0,0,0,1],!Cr(e,Ki,ji,$i,wo))?!1:(yo.crossVectors(ai,ci),e=[yo.x,yo.y,yo.z],Cr(e,Ki,ji,$i,wo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Zn=[new G,new G,new G,new G,new G,new G,new G,new G],Pn=new G,Mo=new Yi,Ki=new G,ji=new G,$i=new G,ai=new G,ci=new G,Ci=new G,Gs=new G,wo=new G,yo=new G,Ri=new G;function Cr(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){Ri.fromArray(i,o);const a=s.x*Math.abs(Ri.x)+s.y*Math.abs(Ri.y)+s.z*Math.abs(Ri.z),c=t.dot(Ri),l=e.dot(Ri),h=n.dot(Ri);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const od=new Yi,Vs=new G,Rr=new G;class go{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):od.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vs.subVectors(t,this.center);const e=Vs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Vs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Rr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vs.copy(t.center).add(Rr)),this.expandByPoint(Vs.copy(t.center).sub(Rr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Jn=new G,Pr=new G,So=new G,li=new G,Ir=new G,Eo=new G,Lr=new G;class yh{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Jn.copy(this.origin).addScaledVector(this.direction,e),Jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Pr.copy(t).add(e).multiplyScalar(.5),So.copy(e).sub(t).normalize(),li.copy(this.origin).sub(Pr);const o=t.distanceTo(e)*.5,r=-this.direction.dot(So),a=li.dot(this.direction),c=-li.dot(So),l=li.lengthSq(),h=Math.abs(1-r*r);let u,d,f,g;if(h>0)if(u=r*c-a,d=r*a-c,g=o*h,u>=0)if(d>=-g)if(d<=g){const x=1/h;u*=x,d*=x,f=u*(u+r*d+2*a)+d*(r*u+d+2*c)+l}else d=o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*c)+l;else d=-o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-r*o+a)),d=u>0?-o:Math.min(Math.max(-o,-c),o),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-o,-c),o),f=d*(d+2*c)+l):(u=Math.max(0,-(r*o+a)),d=u>0?o:Math.min(Math.max(-o,-c),o),f=-u*u+d*(d+2*c)+l);else d=r>0?-o:o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Pr).addScaledVector(So,d),f}intersectSphere(t,e){Jn.subVectors(t.center,this.origin);const n=Jn.dot(this.direction),s=Jn.dot(Jn)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(o=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(o=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Jn)!==null}intersectTriangle(t,e,n,s,o){Ir.subVectors(e,t),Eo.subVectors(n,t),Lr.crossVectors(Ir,Eo);let r=this.direction.dot(Lr),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;li.subVectors(this.origin,t);const c=a*this.direction.dot(Eo.crossVectors(li,Eo));if(c<0)return null;const l=a*this.direction.dot(Ir.cross(li));if(l<0||c+l>r)return null;const h=-a*li.dot(Lr);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Re{constructor(t,e,n,s,o,r,a,c,l,h,u,d,f,g,x,p){Re.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l,h,u,d,f,g,x,p)}set(t,e,n,s,o,r,a,c,l,h,u,d,f,g,x,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=o,m[5]=r,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Re().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Qi.setFromMatrixColumn(t,0).length(),o=1/Qi.setFromMatrixColumn(t,1).length(),r=1/Qi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const d=r*h,f=r*u,g=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=g+f*l,e[10]=r*c}else if(t.order==="YXZ"){const d=c*h,f=c*u,g=l*h,x=l*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=r*l,e[1]=r*u,e[5]=r*h,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=r*c}else if(t.order==="ZXY"){const d=c*h,f=c*u,g=l*h,x=l*u;e[0]=d-x*a,e[4]=-r*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*h,e[9]=x-d*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const d=r*h,f=r*u,g=a*h,x=a*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const d=r*c,f=r*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=r*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){const d=r*c,f=r*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=r*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rd,t,ad)}lookAt(t,e,n){const s=this.elements;return gn.subVectors(t,e),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),hi.crossVectors(n,gn),hi.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),hi.crossVectors(n,gn)),hi.normalize(),bo.crossVectors(gn,hi),s[0]=hi.x,s[4]=bo.x,s[8]=gn.x,s[1]=hi.y,s[5]=bo.y,s[9]=gn.y,s[2]=hi.z,s[6]=bo.z,s[10]=gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],p=n[10],m=n[14],v=n[3],M=n[7],_=n[11],P=n[15],A=s[0],C=s[4],R=s[8],y=s[12],w=s[1],b=s[5],D=s[9],z=s[13],N=s[2],U=s[6],B=s[10],Z=s[14],F=s[3],rt=s[7],pt=s[11],Ct=s[15];return o[0]=r*A+a*w+c*N+l*F,o[4]=r*C+a*b+c*U+l*rt,o[8]=r*R+a*D+c*B+l*pt,o[12]=r*y+a*z+c*Z+l*Ct,o[1]=h*A+u*w+d*N+f*F,o[5]=h*C+u*b+d*U+f*rt,o[9]=h*R+u*D+d*B+f*pt,o[13]=h*y+u*z+d*Z+f*Ct,o[2]=g*A+x*w+p*N+m*F,o[6]=g*C+x*b+p*U+m*rt,o[10]=g*R+x*D+p*B+m*pt,o[14]=g*y+x*z+p*Z+m*Ct,o[3]=v*A+M*w+_*N+P*F,o[7]=v*C+M*b+_*U+P*rt,o[11]=v*R+M*D+_*B+P*pt,o[15]=v*y+M*z+_*Z+P*Ct,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],p=t[11],m=t[15];return g*(+o*c*u-s*l*u-o*a*d+n*l*d+s*a*f-n*c*f)+x*(+e*c*f-e*l*d+o*r*d-s*r*f+s*l*h-o*c*h)+p*(+e*l*u-e*a*f-o*r*u+n*r*f+o*a*h-n*l*h)+m*(-s*a*h-e*c*u+e*a*d+s*r*u-n*r*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],p=t[14],m=t[15],v=u*p*l-x*d*l+x*c*f-a*p*f-u*c*m+a*d*m,M=g*d*l-h*p*l-g*c*f+r*p*f+h*c*m-r*d*m,_=h*x*l-g*u*l+g*a*f-r*x*f-h*a*m+r*u*m,P=g*u*c-h*x*c-g*a*d+r*x*d+h*a*p-r*u*p,A=e*v+n*M+s*_+o*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/A;return t[0]=v*C,t[1]=(x*d*o-u*p*o-x*s*f+n*p*f+u*s*m-n*d*m)*C,t[2]=(a*p*o-x*c*o+x*s*l-n*p*l-a*s*m+n*c*m)*C,t[3]=(u*c*o-a*d*o-u*s*l+n*d*l+a*s*f-n*c*f)*C,t[4]=M*C,t[5]=(h*p*o-g*d*o+g*s*f-e*p*f-h*s*m+e*d*m)*C,t[6]=(g*c*o-r*p*o-g*s*l+e*p*l+r*s*m-e*c*m)*C,t[7]=(r*d*o-h*c*o+h*s*l-e*d*l-r*s*f+e*c*f)*C,t[8]=_*C,t[9]=(g*u*o-h*x*o-g*n*f+e*x*f+h*n*m-e*u*m)*C,t[10]=(r*x*o-g*a*o+g*n*l-e*x*l-r*n*m+e*a*m)*C,t[11]=(h*a*o-r*u*o-h*n*l+e*u*l+r*n*f-e*a*f)*C,t[12]=P*C,t[13]=(h*x*s-g*u*s+g*n*d-e*x*d-h*n*p+e*u*p)*C,t[14]=(g*a*s-r*x*s-g*n*c+e*x*c+r*n*p-e*a*p)*C,t[15]=(r*u*s-h*a*s+h*n*c-e*u*c-r*n*d+e*a*d)*C,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,h=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*r,0,l*c-s*a,h*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,h=r+r,u=a+a,d=o*l,f=o*h,g=o*u,x=r*h,p=r*u,m=a*u,v=c*l,M=c*h,_=c*u,P=n.x,A=n.y,C=n.z;return s[0]=(1-(x+m))*P,s[1]=(f+_)*P,s[2]=(g-M)*P,s[3]=0,s[4]=(f-_)*A,s[5]=(1-(d+m))*A,s[6]=(p+v)*A,s[7]=0,s[8]=(g+M)*C,s[9]=(p-v)*C,s[10]=(1-(d+x))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=Qi.set(s[0],s[1],s[2]).length();const r=Qi.set(s[4],s[5],s[6]).length(),a=Qi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],In.copy(this);const l=1/o,h=1/r,u=1/a;return In.elements[0]*=l,In.elements[1]*=l,In.elements[2]*=l,In.elements[4]*=h,In.elements[5]*=h,In.elements[6]*=h,In.elements[8]*=u,In.elements[9]*=u,In.elements[10]*=u,e.setFromRotationMatrix(In),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=ni){const c=this.elements,l=2*o/(e-t),h=2*o/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let f,g;if(a===ni)f=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===ir)f=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=ni){const c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(r-o),d=(e+t)*l,f=(n+s)*h;let g,x;if(a===ni)g=(r+o)*u,x=-2*u;else if(a===ir)g=o*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Qi=new G,In=new Re,rd=new G(0,0,0),ad=new G(1,1,1),hi=new G,bo=new G,gn=new G,Xc=new Re,Yc=new mo;class Wn{constructor(t=0,e=0,n=0,s=Wn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-nn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(nn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-nn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(nn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-nn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yc.setFromEuler(this),this.setFromQuaternion(Yc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Wn.DEFAULT_ORDER="XYZ";class gc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let cd=0;const qc=new G,ts=new mo,Kn=new Re,To=new G,Ws=new G,ld=new G,hd=new mo,Zc=new G(1,0,0),Jc=new G(0,1,0),Kc=new G(0,0,1),jc={type:"added"},ud={type:"removed"},es={type:"childadded",child:null},Dr={type:"childremoved",child:null};class He extends Ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=He.DEFAULT_UP.clone();const t=new G,e=new Wn,n=new mo,s=new G(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Re},normalMatrix:{value:new Me}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=He.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.multiply(ts),this}rotateOnWorldAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.premultiply(ts),this}rotateX(t){return this.rotateOnAxis(Zc,t)}rotateY(t){return this.rotateOnAxis(Jc,t)}rotateZ(t){return this.rotateOnAxis(Kc,t)}translateOnAxis(t,e){return qc.copy(t).applyQuaternion(this.quaternion),this.position.add(qc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zc,t)}translateY(t){return this.translateOnAxis(Jc,t)}translateZ(t){return this.translateOnAxis(Kc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?To.copy(t):To.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(Ws,To,this.up):Kn.lookAt(To,Ws,this.up),this.quaternion.setFromRotationMatrix(Kn),s&&(Kn.extractRotation(s.matrixWorld),ts.setFromRotationMatrix(Kn),this.quaternion.premultiply(ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jc),es.child=t,this.dispatchEvent(es),es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ud),Dr.child=t,this.dispatchEvent(Dr),Dr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jc),es.child=t,this.dispatchEvent(es),es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,t,ld),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,hd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];o(t.shapes,u)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),u=r(t.shapes),d=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}He.DEFAULT_UP=new G(0,1,0);He.DEFAULT_MATRIX_AUTO_UPDATE=!0;He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ln=new G,jn=new G,zr=new G,$n=new G,ns=new G,is=new G,$c=new G,Ur=new G,Nr=new G,Or=new G,Fr=new ze,Br=new ze,kr=new ze;class An{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ln.subVectors(t,e),s.cross(Ln);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){Ln.subVectors(s,e),jn.subVectors(n,e),zr.subVectors(t,e);const r=Ln.dot(Ln),a=Ln.dot(jn),c=Ln.dot(zr),l=jn.dot(jn),h=jn.dot(zr),u=r*l-a*a;if(u===0)return o.set(0,0,0),null;const d=1/u,f=(l*c-a*h)*d,g=(r*h-a*c)*d;return o.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(t,e,n,s,o,r,a,c){return this.getBarycoord(t,e,n,s,$n)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,$n.x),c.addScaledVector(r,$n.y),c.addScaledVector(a,$n.z),c)}static getInterpolatedAttribute(t,e,n,s,o,r){return Fr.setScalar(0),Br.setScalar(0),kr.setScalar(0),Fr.fromBufferAttribute(t,e),Br.fromBufferAttribute(t,n),kr.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Fr,o.x),r.addScaledVector(Br,o.y),r.addScaledVector(kr,o.z),r}static isFrontFacing(t,e,n,s){return Ln.subVectors(n,e),jn.subVectors(t,e),Ln.cross(jn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),Ln.cross(jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return An.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return An.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return An.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return An.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return An.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;ns.subVectors(s,n),is.subVectors(o,n),Ur.subVectors(t,n);const c=ns.dot(Ur),l=is.dot(Ur);if(c<=0&&l<=0)return e.copy(n);Nr.subVectors(t,s);const h=ns.dot(Nr),u=is.dot(Nr);if(h>=0&&u<=h)return e.copy(s);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return r=c/(c-h),e.copy(n).addScaledVector(ns,r);Or.subVectors(t,o);const f=ns.dot(Or),g=is.dot(Or);if(g>=0&&f<=g)return e.copy(o);const x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(is,a);const p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return $c.subVectors(o,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector($c,a);const m=1/(p+x+d);return r=x*m,a=d*m,e.copy(n).addScaledVector(ns,r).addScaledVector(is,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Sh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},Ao={h:0,s:0,l:0};function Hr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class me{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Te.workingColorSpace){return this.r=t,this.g=e,this.b=n,Te.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Te.workingColorSpace){if(t=Ju(t,1),e=nn(e,0,1),n=nn(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=Hr(r,o,t+1/3),this.g=Hr(r,o,t),this.b=Hr(r,o,t-1/3)}return Te.toWorkingColorSpace(this,s),this}setStyle(t,e=Ce){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){const n=Sh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=si(t.r),this.g=si(t.g),this.b=si(t.b),this}copyLinearToSRGB(t){return this.r=ws(t.r),this.g=ws(t.g),this.b=ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return Te.fromWorkingColorSpace(on.copy(this),t),Math.round(nn(on.r*255,0,255))*65536+Math.round(nn(on.g*255,0,255))*256+Math.round(nn(on.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Te.workingColorSpace){Te.fromWorkingColorSpace(on.copy(this),e);const n=on.r,s=on.g,o=on.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let c,l;const h=(a+r)/2;if(a===r)c=0,l=0;else{const u=r-a;switch(l=h<=.5?u/(r+a):u/(2-r-a),r){case n:c=(s-o)/u+(s<o?6:0);break;case s:c=(o-n)/u+2;break;case o:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Te.workingColorSpace){return Te.fromWorkingColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=Ce){Te.fromWorkingColorSpace(on.copy(this),t);const e=on.r,n=on.g,s=on.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ui),this.setHSL(ui.h+t,ui.s+e,ui.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ui),t.getHSL(Ao);const n=Er(ui.h,Ao.h,e),s=Er(ui.s,Ao.s,e),o=Er(ui.l,Ao.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const on=new me;me.NAMES=Sh;let dd=0;class Os extends Ns{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=ii(),this.name="",this.blending=vs,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ha,this.blendDst=ua,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zi,this.stencilZFail=Zi,this.stencilZPass=Zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==vs&&(n.blending=this.blending),this.side!==yi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ha&&(n.blendSrc=this.blendSrc),this.blendDst!==ua&&(n.blendDst=this.blendDst),this.blendEquation!==Ni&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==As&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Fs extends Os{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=rh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Xe=new G,Co=new dt;class Qe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Za,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Co.fromBufferAttribute(this,e),Co.applyMatrix3(t),this.setXY(e,Co.x,Co.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Le(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Bn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Bn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Bn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Bn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),s=Le(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),s=Le(s,this.array),o=Le(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Za&&(t.usage=this.usage),t}}class Eh extends Qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class bh extends Qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class le extends Qe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let fd=0;const En=new Re,Gr=new He,ss=new G,xn=new Yi,Xs=new Yi,je=new G;class Pe extends Ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vh(t)?bh:Eh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new Me().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return En.makeRotationFromQuaternion(t),this.applyMatrix4(En),this}rotateX(t){return En.makeRotationX(t),this.applyMatrix4(En),this}rotateY(t){return En.makeRotationY(t),this.applyMatrix4(En),this}rotateZ(t){return En.makeRotationZ(t),this.applyMatrix4(En),this}translate(t,e,n){return En.makeTranslation(t,e,n),this.applyMatrix4(En),this}scale(t,e,n){return En.makeScale(t,e,n),this.applyMatrix4(En),this}lookAt(t){return Gr.lookAt(t),Gr.updateMatrix(),this.applyMatrix4(Gr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ss).negate(),this.translate(ss.x,ss.y,ss.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new le(n,3))}else{for(let n=0,s=e.count;n<s;n++){const o=t[n];e.setXYZ(n,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];xn.setFromBufferAttribute(o),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new go);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){const n=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Xs.setFromBufferAttribute(a),this.morphTargetsRelative?(je.addVectors(xn.min,Xs.min),xn.expandByPoint(je),je.addVectors(xn.max,Xs.max),xn.expandByPoint(je)):(xn.expandByPoint(Xs.min),xn.expandByPoint(Xs.max))}xn.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)je.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(je));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)je.fromBufferAttribute(a,l),c&&(ss.fromBufferAttribute(t,l),je.add(ss)),s=Math.max(s,n.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qe(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new G,c[R]=new G;const l=new G,h=new G,u=new G,d=new dt,f=new dt,g=new dt,x=new G,p=new G;function m(R,y,w){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,w),d.fromBufferAttribute(o,R),f.fromBufferAttribute(o,y),g.fromBufferAttribute(o,w),h.sub(l),u.sub(l),f.sub(d),g.sub(d);const b=1/(f.x*g.y-g.x*f.y);isFinite(b)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(b),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(b),a[R].add(x),a[y].add(x),a[w].add(x),c[R].add(p),c[y].add(p),c[w].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,y=v.length;R<y;++R){const w=v[R],b=w.start,D=w.count;for(let z=b,N=b+D;z<N;z+=3)m(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const M=new G,_=new G,P=new G,A=new G;function C(R){P.fromBufferAttribute(s,R),A.copy(P);const y=a[R];M.copy(y),M.sub(P.multiplyScalar(P.dot(y))).normalize(),_.crossVectors(A,y);const b=_.dot(c[R])<0?-1:1;r.setXYZW(R,M.x,M.y,M.z,b)}for(let R=0,y=v.length;R<y;++R){const w=v[R],b=w.start,D=w.count;for(let z=b,N=b+D;z<N;z+=3)C(t.getX(z+0)),C(t.getX(z+1)),C(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new G,o=new G,r=new G,a=new G,c=new G,l=new G,h=new G,u=new G;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),x=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,x),r.fromBufferAttribute(e,p),h.subVectors(r,o),u.subVectors(s,o),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),o.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,o),u.subVectors(s,o),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let f=0,g=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let m=0;m<h;m++)d[g++]=l[f++]}return new Qe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Pe,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const o=t.morphAttributes;for(const l in o){const h=[],u=o[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Qc=new Re,Pi=new yh,Ro=new go,tl=new G,Po=new G,Io=new G,Lo=new G,Vr=new G,Do=new G,el=new G,zo=new G;class E extends He{constructor(t=new Pe,e=new Fs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Do.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const h=a[c],u=o[c];h!==0&&(Vr.fromBufferAttribute(u,t),r?Do.addScaledVector(Vr,h):Do.addScaledVector(Vr.sub(e),h))}e.add(Do)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(o),Pi.copy(t.ray).recast(t.near),!(Ro.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(Ro,tl)===null||Pi.origin.distanceToSquared(tl)>(t.far-t.near)**2))&&(Qc.copy(o).invert(),Pi.copy(t.ray).applyMatrix4(Qc),!(n.boundingBox!==null&&Pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Pi)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,d=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,x=d.length;g<x;g++){const p=d[g],m=r[p.materialIndex],v=Math.max(p.start,f.start),M=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let _=v,P=M;_<P;_+=3){const A=a.getX(_),C=a.getX(_+1),R=a.getX(_+2);s=Uo(this,m,t,n,l,h,u,A,C,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){const v=a.getX(p),M=a.getX(p+1),_=a.getX(p+2);s=Uo(this,r,t,n,l,h,u,v,M,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,x=d.length;g<x;g++){const p=d[g],m=r[p.materialIndex],v=Math.max(p.start,f.start),M=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let _=v,P=M;_<P;_+=3){const A=_,C=_+1,R=_+2;s=Uo(this,m,t,n,l,h,u,A,C,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){const v=p,M=p+1,_=p+2;s=Uo(this,r,t,n,l,h,u,v,M,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function pd(i,t,e,n,s,o,r,a){let c;if(t.side===$e?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,t.side===yi,a),c===null)return null;zo.copy(a),zo.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(zo);return l<e.near||l>e.far?null:{distance:l,point:zo.clone(),object:i}}function Uo(i,t,e,n,s,o,r,a,c,l){i.getVertexPosition(a,Po),i.getVertexPosition(c,Io),i.getVertexPosition(l,Lo);const h=pd(i,t,e,n,Po,Io,Lo,el);if(h){const u=new G;An.getBarycoord(el,Po,Io,Lo,u),s&&(h.uv=An.getInterpolatedAttribute(s,a,c,l,u,new dt)),o&&(h.uv1=An.getInterpolatedAttribute(o,a,c,l,u,new dt)),r&&(h.normal=An.getInterpolatedAttribute(r,a,c,l,u,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new G,materialIndex:0};An.getNormal(Po,Io,Lo,d.normal),h.face=d,h.barycoord=u}return h}class k extends Pe{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,s,r,2),g("x","z","y",1,-1,t,n,-e,s,r,3),g("x","y","z",1,-1,t,e,n,s,o,4),g("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new le(l,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(u,2));function g(x,p,m,v,M,_,P,A,C,R,y){const w=_/C,b=P/R,D=_/2,z=P/2,N=A/2,U=C+1,B=R+1;let Z=0,F=0;const rt=new G;for(let pt=0;pt<B;pt++){const Ct=pt*b-z;for(let Ft=0;Ft<U;Ft++){const se=Ft*w-D;rt[x]=se*v,rt[p]=Ct*M,rt[m]=N,l.push(rt.x,rt.y,rt.z),rt[x]=0,rt[p]=0,rt[m]=A>0?1:-1,h.push(rt.x,rt.y,rt.z),u.push(Ft/C),u.push(1-pt/R),Z+=1}}for(let pt=0;pt<R;pt++)for(let Ct=0;Ct<C;Ct++){const Ft=d+Ct+U*pt,se=d+Ct+U*(pt+1),tt=d+(Ct+1)+U*(pt+1),it=d+(Ct+1)+U*pt;c.push(Ft,se,it),c.push(se,tt,it),F+=6}a.addGroup(f,F,y),f+=F,d+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new k(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ls(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function hn(i){const t={};for(let e=0;e<i.length;e++){const n=Ls(i[e]);for(const s in n)t[s]=n[s]}return t}function md(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Th(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Te.workingColorSpace}const gd={clone:Ls,merge:hn};var xd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_d=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Si extends Os{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xd,this.fragmentShader=_d,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ls(t.uniforms),this.uniformsGroups=md(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Ah extends He{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=ni}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const di=new G,nl=new dt,il=new dt;class _n extends Ah{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ja*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Sr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ja*2*Math.atan(Math.tan(Sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(di.x,di.y).multiplyScalar(-t/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(di.x,di.y).multiplyScalar(-t/di.z)}getViewSize(t,e){return this.getViewBounds(t,nl,il),e.subVectors(il,nl)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Sr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const os=-90,rs=1;class vd extends He{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new _n(os,rs,t,e);s.layers=this.layers,this.add(s);const o=new _n(os,rs,t,e);o.layers=this.layers,this.add(o);const r=new _n(os,rs,t,e);r.layers=this.layers,this.add(r);const a=new _n(os,rs,t,e);a.layers=this.layers,this.add(a);const c=new _n(os,rs,t,e);c.layers=this.layers,this.add(c);const l=new _n(os,rs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Ch extends cn{constructor(t,e,n,s,o,r,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Cs,super(t,e,n,s,o,r,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Md extends Gi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ch(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Hn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new k(5,5,5),o=new Si({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:mi});o.uniforms.tEquirect.value=e;const r=new E(s,o),a=e.minFilter;return e.minFilter===Bi&&(e.minFilter=Hn),new vd(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}const Wr=new G,wd=new G,yd=new Me;class zi{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Wr.subVectors(n,e).cross(wd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Wr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||yd.getNormalMatrix(t),s=this.coplanarPoint(Wr).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ii=new go,No=new G;class xc{constructor(t=new zi,e=new zi,n=new zi,s=new zi,o=new zi,r=new zi){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ni){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],x=s[10],p=s[11],m=s[12],v=s[13],M=s[14],_=s[15];if(n[0].setComponents(c-o,d-l,p-f,_-m).normalize(),n[1].setComponents(c+o,d+l,p+f,_+m).normalize(),n[2].setComponents(c+r,d+h,p+g,_+v).normalize(),n[3].setComponents(c-r,d-h,p-g,_-v).normalize(),n[4].setComponents(c-a,d-u,p-x,_-M).normalize(),e===ni)n[5].setComponents(c+a,d+u,p+x,_+M).normalize();else if(e===ir)n[5].setComponents(a,u,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(t){return Ii.center.set(0,0,0),Ii.radius=.7071067811865476,Ii.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(No.x=s.normal.x>0?t.max.x:t.min.x,No.y=s.normal.y>0?t.max.y:t.min.y,No.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(No)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Rh(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function Sd(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const x=u[f];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}class Xn extends Pe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],g=[],x=[],p=[];for(let m=0;m<h;m++){const v=m*d-r;for(let M=0;M<l;M++){const _=M*u-o;g.push(_,-v,0),x.push(0,0,1),p.push(M/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<a;v++){const M=v+l*m,_=v+l*(m+1),P=v+1+l*(m+1),A=v+1+l*m;f.push(M,_,A),f.push(_,P,A)}this.setIndex(f),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(x,3)),this.setAttribute("uv",new le(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xn(t.width,t.height,t.widthSegments,t.heightSegments)}}var Ed=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bd=`#ifdef USE_ALPHAHASH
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
#endif`,Td=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ad=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pd=`#ifdef USE_AOMAP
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
#endif`,Id=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ld=`#ifdef USE_BATCHING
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
#endif`,Dd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ud=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Od=`#ifdef USE_IRIDESCENCE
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
#endif`,Fd=`#ifdef USE_BUMPMAP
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
#endif`,Bd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,qd=`#define PI 3.141592653589793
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
} // validated`,Zd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Jd=`vec3 transformedNormal = objectNormal;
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
#endif`,Kd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$d=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tf="gl_FragColor = linearToOutputTexel( gl_FragColor );",ef=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nf=`#ifdef USE_ENVMAP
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
#endif`,sf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,of=`#ifdef USE_ENVMAP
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
#endif`,rf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,af=`#ifdef USE_ENVMAP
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
#endif`,cf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,uf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,df=`#ifdef USE_GRADIENTMAP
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
}`,ff=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gf=`uniform bool receiveShadow;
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
#endif`,xf=`#ifdef USE_ENVMAP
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
#endif`,_f=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yf=`PhysicalMaterial material;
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
#endif`,Sf=`struct PhysicalMaterial {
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
}`,Ef=`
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
#endif`,bf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Af=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,If=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Df=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zf=`#if defined( USE_POINTS_UV )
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
#endif`,Uf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Of=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ff=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kf=`#ifdef USE_MORPHTARGETS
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
#endif`,Hf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qf=`#ifdef USE_NORMALMAP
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
#endif`,Zf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$f=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ep=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,np=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ip=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,op=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ap=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lp=`float getShadowMask() {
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
}`,hp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,up=`#ifdef USE_SKINNING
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
#endif`,dp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fp=`#ifdef USE_SKINNING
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
#endif`,pp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_p=`#ifdef USE_TRANSMISSION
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
#endif`,vp=`#ifdef USE_TRANSMISSION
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
#endif`,Mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ep=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bp=`uniform sampler2D t2D;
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
}`,Tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ap=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pp=`#include <common>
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
}`,Ip=`#if DEPTH_PACKING == 3200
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
}`,Lp=`#define DISTANCE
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
}`,Dp=`#define DISTANCE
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
}`,zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Up=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Np=`uniform float scale;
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
}`,Op=`uniform vec3 diffuse;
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
}`,Fp=`#include <common>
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
}`,Bp=`uniform vec3 diffuse;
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
}`,kp=`#define LAMBERT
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
}`,Hp=`#define LAMBERT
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
}`,Gp=`#define MATCAP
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
}`,Vp=`#define MATCAP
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
}`,Wp=`#define NORMAL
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
}`,Xp=`#define NORMAL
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
}`,Yp=`#define PHONG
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
}`,qp=`#define PHONG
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
}`,Zp=`#define STANDARD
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
}`,Jp=`#define STANDARD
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
}`,Kp=`#define TOON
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
}`,jp=`#define TOON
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
}`,$p=`uniform float size;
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
}`,Qp=`uniform vec3 diffuse;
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
}`,t0=`#include <common>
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
}`,e0=`uniform vec3 color;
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
}`,n0=`uniform float rotation;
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
}`,i0=`uniform vec3 diffuse;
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
}`,we={alphahash_fragment:Ed,alphahash_pars_fragment:bd,alphamap_fragment:Td,alphamap_pars_fragment:Ad,alphatest_fragment:Cd,alphatest_pars_fragment:Rd,aomap_fragment:Pd,aomap_pars_fragment:Id,batching_pars_vertex:Ld,batching_vertex:Dd,begin_vertex:zd,beginnormal_vertex:Ud,bsdfs:Nd,iridescence_fragment:Od,bumpmap_pars_fragment:Fd,clipping_planes_fragment:Bd,clipping_planes_pars_fragment:kd,clipping_planes_pars_vertex:Hd,clipping_planes_vertex:Gd,color_fragment:Vd,color_pars_fragment:Wd,color_pars_vertex:Xd,color_vertex:Yd,common:qd,cube_uv_reflection_fragment:Zd,defaultnormal_vertex:Jd,displacementmap_pars_vertex:Kd,displacementmap_vertex:jd,emissivemap_fragment:$d,emissivemap_pars_fragment:Qd,colorspace_fragment:tf,colorspace_pars_fragment:ef,envmap_fragment:nf,envmap_common_pars_fragment:sf,envmap_pars_fragment:of,envmap_pars_vertex:rf,envmap_physical_pars_fragment:xf,envmap_vertex:af,fog_vertex:cf,fog_pars_vertex:lf,fog_fragment:hf,fog_pars_fragment:uf,gradientmap_pars_fragment:df,lightmap_pars_fragment:ff,lights_lambert_fragment:pf,lights_lambert_pars_fragment:mf,lights_pars_begin:gf,lights_toon_fragment:_f,lights_toon_pars_fragment:vf,lights_phong_fragment:Mf,lights_phong_pars_fragment:wf,lights_physical_fragment:yf,lights_physical_pars_fragment:Sf,lights_fragment_begin:Ef,lights_fragment_maps:bf,lights_fragment_end:Tf,logdepthbuf_fragment:Af,logdepthbuf_pars_fragment:Cf,logdepthbuf_pars_vertex:Rf,logdepthbuf_vertex:Pf,map_fragment:If,map_pars_fragment:Lf,map_particle_fragment:Df,map_particle_pars_fragment:zf,metalnessmap_fragment:Uf,metalnessmap_pars_fragment:Nf,morphinstance_vertex:Of,morphcolor_vertex:Ff,morphnormal_vertex:Bf,morphtarget_pars_vertex:kf,morphtarget_vertex:Hf,normal_fragment_begin:Gf,normal_fragment_maps:Vf,normal_pars_fragment:Wf,normal_pars_vertex:Xf,normal_vertex:Yf,normalmap_pars_fragment:qf,clearcoat_normal_fragment_begin:Zf,clearcoat_normal_fragment_maps:Jf,clearcoat_pars_fragment:Kf,iridescence_pars_fragment:jf,opaque_fragment:$f,packing:Qf,premultiplied_alpha_fragment:tp,project_vertex:ep,dithering_fragment:np,dithering_pars_fragment:ip,roughnessmap_fragment:sp,roughnessmap_pars_fragment:op,shadowmap_pars_fragment:rp,shadowmap_pars_vertex:ap,shadowmap_vertex:cp,shadowmask_pars_fragment:lp,skinbase_vertex:hp,skinning_pars_vertex:up,skinning_vertex:dp,skinnormal_vertex:fp,specularmap_fragment:pp,specularmap_pars_fragment:mp,tonemapping_fragment:gp,tonemapping_pars_fragment:xp,transmission_fragment:_p,transmission_pars_fragment:vp,uv_pars_fragment:Mp,uv_pars_vertex:wp,uv_vertex:yp,worldpos_vertex:Sp,background_vert:Ep,background_frag:bp,backgroundCube_vert:Tp,backgroundCube_frag:Ap,cube_vert:Cp,cube_frag:Rp,depth_vert:Pp,depth_frag:Ip,distanceRGBA_vert:Lp,distanceRGBA_frag:Dp,equirect_vert:zp,equirect_frag:Up,linedashed_vert:Np,linedashed_frag:Op,meshbasic_vert:Fp,meshbasic_frag:Bp,meshlambert_vert:kp,meshlambert_frag:Hp,meshmatcap_vert:Gp,meshmatcap_frag:Vp,meshnormal_vert:Wp,meshnormal_frag:Xp,meshphong_vert:Yp,meshphong_frag:qp,meshphysical_vert:Zp,meshphysical_frag:Jp,meshtoon_vert:Kp,meshtoon_frag:jp,points_vert:$p,points_frag:Qp,shadow_vert:t0,shadow_frag:e0,sprite_vert:n0,sprite_frag:i0},kt={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Me}},envmap:{envMap:{value:null},envMapRotation:{value:new Me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Me},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0},uvTransform:{value:new Me}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}}},On={basic:{uniforms:hn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:we.meshbasic_vert,fragmentShader:we.meshbasic_frag},lambert:{uniforms:hn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new me(0)}}]),vertexShader:we.meshlambert_vert,fragmentShader:we.meshlambert_frag},phong:{uniforms:hn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30}}]),vertexShader:we.meshphong_vert,fragmentShader:we.meshphong_frag},standard:{uniforms:hn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag},toon:{uniforms:hn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new me(0)}}]),vertexShader:we.meshtoon_vert,fragmentShader:we.meshtoon_frag},matcap:{uniforms:hn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:we.meshmatcap_vert,fragmentShader:we.meshmatcap_frag},points:{uniforms:hn([kt.points,kt.fog]),vertexShader:we.points_vert,fragmentShader:we.points_frag},dashed:{uniforms:hn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:we.linedashed_vert,fragmentShader:we.linedashed_frag},depth:{uniforms:hn([kt.common,kt.displacementmap]),vertexShader:we.depth_vert,fragmentShader:we.depth_frag},normal:{uniforms:hn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:we.meshnormal_vert,fragmentShader:we.meshnormal_frag},sprite:{uniforms:hn([kt.sprite,kt.fog]),vertexShader:we.sprite_vert,fragmentShader:we.sprite_frag},background:{uniforms:{uvTransform:{value:new Me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:we.background_vert,fragmentShader:we.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Me}},vertexShader:we.backgroundCube_vert,fragmentShader:we.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:we.cube_vert,fragmentShader:we.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:we.equirect_vert,fragmentShader:we.equirect_frag},distanceRGBA:{uniforms:hn([kt.common,kt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:we.distanceRGBA_vert,fragmentShader:we.distanceRGBA_frag},shadow:{uniforms:hn([kt.lights,kt.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:we.shadow_vert,fragmentShader:we.shadow_frag}};On.physical={uniforms:hn([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Me},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Me},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Me},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Me},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Me},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Me}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag};const Oo={r:0,b:0,g:0},Li=new Wn,s0=new Re;function o0(i,t,e,n,s,o,r){const a=new me(0);let c=o===!0?0:1,l,h,u=null,d=0,f=null;function g(v){let M=v.isScene===!0?v.background:null;return M&&M.isTexture&&(M=(v.backgroundBlurriness>0?e:t).get(M)),M}function x(v){let M=!1;const _=g(v);_===null?m(a,c):_&&_.isColor&&(m(_,1),M=!0);const P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(v,M){const _=g(M);_&&(_.isCubeTexture||_.mapping===hr)?(h===void 0&&(h=new E(new k(1,1,1),new Si({name:"BackgroundCubeMaterial",uniforms:Ls(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Li.copy(M.backgroundRotation),Li.x*=-1,Li.y*=-1,Li.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(s0.makeRotationFromEuler(Li)),h.material.toneMapped=Te.getTransfer(_.colorSpace)!==Ie,(u!==_||d!==_.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new E(new Xn(2,2),new Si({name:"BackgroundMaterial",uniforms:Ls(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Te.getTransfer(_.colorSpace)!==Ie,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,M){v.getRGB(Oo,Th(i)),n.buffers.color.setClear(Oo.r,Oo.g,Oo.b,M,r)}return{getClearColor:function(){return a},setClearColor:function(v,M=1){a.set(v),c=M,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,m(a,c)},render:x,addToRenderList:p}}function r0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let o=s,r=!1;function a(w,b,D,z,N){let U=!1;const B=u(z,D,b);o!==B&&(o=B,l(o.object)),U=f(w,z,D,N),U&&g(w,z,D,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(U||r)&&(r=!1,_(w,b,D,z),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function u(w,b,D){const z=D.wireframe===!0;let N=n[w.id];N===void 0&&(N={},n[w.id]=N);let U=N[b.id];U===void 0&&(U={},N[b.id]=U);let B=U[z];return B===void 0&&(B=d(c()),U[z]=B),B}function d(w){const b=[],D=[],z=[];for(let N=0;N<e;N++)b[N]=0,D[N]=0,z[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:D,attributeDivisors:z,object:w,attributes:{},index:null}}function f(w,b,D,z){const N=o.attributes,U=b.attributes;let B=0;const Z=D.getAttributes();for(const F in Z)if(Z[F].location>=0){const pt=N[F];let Ct=U[F];if(Ct===void 0&&(F==="instanceMatrix"&&w.instanceMatrix&&(Ct=w.instanceMatrix),F==="instanceColor"&&w.instanceColor&&(Ct=w.instanceColor)),pt===void 0||pt.attribute!==Ct||Ct&&pt.data!==Ct.data)return!0;B++}return o.attributesNum!==B||o.index!==z}function g(w,b,D,z){const N={},U=b.attributes;let B=0;const Z=D.getAttributes();for(const F in Z)if(Z[F].location>=0){let pt=U[F];pt===void 0&&(F==="instanceMatrix"&&w.instanceMatrix&&(pt=w.instanceMatrix),F==="instanceColor"&&w.instanceColor&&(pt=w.instanceColor));const Ct={};Ct.attribute=pt,pt&&pt.data&&(Ct.data=pt.data),N[F]=Ct,B++}o.attributes=N,o.attributesNum=B,o.index=z}function x(){const w=o.newAttributes;for(let b=0,D=w.length;b<D;b++)w[b]=0}function p(w){m(w,0)}function m(w,b){const D=o.newAttributes,z=o.enabledAttributes,N=o.attributeDivisors;D[w]=1,z[w]===0&&(i.enableVertexAttribArray(w),z[w]=1),N[w]!==b&&(i.vertexAttribDivisor(w,b),N[w]=b)}function v(){const w=o.newAttributes,b=o.enabledAttributes;for(let D=0,z=b.length;D<z;D++)b[D]!==w[D]&&(i.disableVertexAttribArray(D),b[D]=0)}function M(w,b,D,z,N,U,B){B===!0?i.vertexAttribIPointer(w,b,D,N,U):i.vertexAttribPointer(w,b,D,z,N,U)}function _(w,b,D,z){x();const N=z.attributes,U=D.getAttributes(),B=b.defaultAttributeValues;for(const Z in U){const F=U[Z];if(F.location>=0){let rt=N[Z];if(rt===void 0&&(Z==="instanceMatrix"&&w.instanceMatrix&&(rt=w.instanceMatrix),Z==="instanceColor"&&w.instanceColor&&(rt=w.instanceColor)),rt!==void 0){const pt=rt.normalized,Ct=rt.itemSize,Ft=t.get(rt);if(Ft===void 0)continue;const se=Ft.buffer,tt=Ft.type,it=Ft.bytesPerElement,ft=tt===i.INT||tt===i.UNSIGNED_INT||rt.gpuType===lc;if(rt.isInterleavedBufferAttribute){const mt=rt.data,at=mt.stride,_t=rt.offset;if(mt.isInstancedInterleavedBuffer){for(let gt=0;gt<F.locationSize;gt++)m(F.location+gt,mt.meshPerAttribute);w.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let gt=0;gt<F.locationSize;gt++)p(F.location+gt);i.bindBuffer(i.ARRAY_BUFFER,se);for(let gt=0;gt<F.locationSize;gt++)M(F.location+gt,Ct/F.locationSize,tt,pt,at*it,(_t+Ct/F.locationSize*gt)*it,ft)}else{if(rt.isInstancedBufferAttribute){for(let mt=0;mt<F.locationSize;mt++)m(F.location+mt,rt.meshPerAttribute);w.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let mt=0;mt<F.locationSize;mt++)p(F.location+mt);i.bindBuffer(i.ARRAY_BUFFER,se);for(let mt=0;mt<F.locationSize;mt++)M(F.location+mt,Ct/F.locationSize,tt,pt,Ct*it,Ct/F.locationSize*mt*it,ft)}}else if(B!==void 0){const pt=B[Z];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv(F.location,pt);break;case 3:i.vertexAttrib3fv(F.location,pt);break;case 4:i.vertexAttrib4fv(F.location,pt);break;default:i.vertexAttrib1fv(F.location,pt)}}}}v()}function P(){R();for(const w in n){const b=n[w];for(const D in b){const z=b[D];for(const N in z)h(z[N].object),delete z[N];delete b[D]}delete n[w]}}function A(w){if(n[w.id]===void 0)return;const b=n[w.id];for(const D in b){const z=b[D];for(const N in z)h(z[N].object),delete z[N];delete b[D]}delete n[w.id]}function C(w){for(const b in n){const D=n[b];if(D[w.id]===void 0)continue;const z=D[w.id];for(const N in z)h(z[N].object),delete z[N];delete D[w.id]}}function R(){y(),r=!0,o!==s&&(o=s,l(o.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:y,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function a0(i,t,e){let n;function s(l){n=l}function o(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function r(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)r(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function c0(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(C){return!(C!==Un&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const R=C===po&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==oi&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Gn&&!R)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:P,maxSamples:A}}function l0(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new zi,a=new Me,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||o&&!p)o?h(null):l();else{const v=o?0:n,M=v*4;let _=m.clippingState||null;c.value=_,_=h(g,d,M,f);for(let P=0;P!==M;++P)_[P]=e[P];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const x=u!==null?u.length:0;let p=null;if(x!==0){if(p=c.value,g!==!0||p===null){const m=f+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,_=f;M!==x;++M,_+=4)r.copy(u[M]).applyMatrix4(v,a),r.normal.toArray(p,_),p[_+3]=r.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function h0(i){let t=new WeakMap;function e(r,a){return a===va?r.mapping=Cs:a===Ma&&(r.mapping=Rs),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===va||a===Ma)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new Md(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}class Ph extends Ah{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ms=4,sl=[.125,.215,.35,.446,.526,.582],Oi=20,Xr=new Ph,ol=new me;let Yr=null,qr=0,Zr=0,Jr=!1;const Ui=(1+Math.sqrt(5))/2,as=1/Ui,rl=[new G(-Ui,as,0),new G(Ui,as,0),new G(-as,0,Ui),new G(as,0,Ui),new G(0,Ui,-as),new G(0,Ui,as),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)];class al{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Yr=this._renderer.getRenderTarget(),qr=this._renderer.getActiveCubeFace(),Zr=this._renderer.getActiveMipmapLevel(),Jr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ll(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Yr,qr,Zr),this._renderer.xr.enabled=Jr,t.scissorTest=!1,Fo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Cs||t.mapping===Rs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Yr=this._renderer.getRenderTarget(),qr=this._renderer.getActiveCubeFace(),Zr=this._renderer.getActiveMipmapLevel(),Jr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Hn,minFilter:Hn,generateMipmaps:!1,type:po,format:Un,colorSpace:Us,depthBuffer:!1},s=cl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cl(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=u0(o)),this._blurMaterial=d0(o,t,e)}return s}_compileMaterial(t){const e=new E(this._lodPlanes[0],t);this._renderer.compile(e,Xr)}_sceneToCubeUV(t,e,n,s){const a=new _n(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(ol),h.toneMapping=gi,h.autoClear=!1;const f=new Fs({name:"PMREM.Background",side:$e,depthWrite:!1,depthTest:!1}),g=new E(new k,f);let x=!1;const p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,x=!0):(f.color.copy(ol),x=!0);for(let m=0;m<6;m++){const v=m%3;v===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):v===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));const M=this._cubeSize;Fo(s,v*M,m>2?M:0,M,M),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Cs||t.mapping===Rs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ll());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new E(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;Fo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,Xr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=rl[(s-o-1)%rl.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new E(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*Oi-1),x=o/g,p=isFinite(o)?1+Math.floor(h*x):Oi;p>Oi&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Oi}`);const m=[];let v=0;for(let C=0;C<Oi;++C){const R=C/x,y=Math.exp(-R*R/2);m.push(y),C===0?v+=y:C<p&&(v+=2*y)}for(let C=0;C<m.length;C++)m[C]=m[C]/v;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;const _=this._sizeLods[s],P=3*_*(s>M-ms?s-M+ms:0),A=4*(this._cubeSize-_);Fo(e,P,A,3*_,2*_),c.setRenderTarget(e),c.render(u,Xr)}}function u0(i){const t=[],e=[],n=[];let s=i;const o=i-ms+1+sl.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>i-ms?c=sl[r-i+ms-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,p=2,m=1,v=new Float32Array(x*g*f),M=new Float32Array(p*g*f),_=new Float32Array(m*g*f);for(let A=0;A<f;A++){const C=A%3*2/3-1,R=A>2?0:-1,y=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];v.set(y,x*g*A),M.set(d,p*g*A);const w=[A,A,A,A,A,A];_.set(w,m*g*A)}const P=new Pe;P.setAttribute("position",new Qe(v,x)),P.setAttribute("uv",new Qe(M,p)),P.setAttribute("faceIndex",new Qe(_,m)),t.push(P),s>ms&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function cl(i,t,e){const n=new Gi(i,t,e);return n.texture.mapping=hr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function d0(i,t,e){const n=new Float32Array(Oi),s=new G(0,1,0);return new Si({name:"SphericalGaussianBlur",defines:{n:Oi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:_c(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function ll(){return new Si({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_c(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function hl(){return new Si({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_c(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function _c(){return`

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
	`}function f0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===va||c===Ma,h=c===Cs||c===Rs;if(l||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new al(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new al(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function p0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Qs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function m0(i,t,e,n){const s={},o=new WeakMap;function r(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const x=d.morphAttributes[g];for(let p=0,m=x.length;p<m;p++)t.remove(x[p])}d.removeEventListener("dispose",r),delete s[d.id];const f=o.get(d);f&&(t.remove(f),o.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const g in d)t.update(d[g],i.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const x=f[g];for(let p=0,m=x.length;p<m;p++)t.update(x[p],i.ARRAY_BUFFER)}}function l(u){const d=[],f=u.index,g=u.attributes.position;let x=0;if(f!==null){const v=f.array;x=f.version;for(let M=0,_=v.length;M<_;M+=3){const P=v[M+0],A=v[M+1],C=v[M+2];d.push(P,A,A,C,C,P)}}else if(g!==void 0){const v=g.array;x=g.version;for(let M=0,_=v.length/3-1;M<_;M+=3){const P=M+0,A=M+1,C=M+2;d.push(P,A,A,C,C,P)}}else return;const p=new(vh(d)?bh:Eh)(d,1);p.version=x;const m=o.get(u);m&&t.remove(m),o.set(u,p)}function h(u){const d=o.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return o.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function g0(i,t,e){let n;function s(d){n=d}let o,r;function a(d){o=d.type,r=d.bytesPerElement}function c(d,f){i.drawElements(n,f,o,d*r),e.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,o,d*r,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];e.update(p,n,1)}function u(d,f,g,x){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)l(d[m]/r,f[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,o,d,0,x,0,g);let m=0;for(let v=0;v<g;v++)m+=f[v]*x[v];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function x0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function _0(i,t,e){const n=new WeakMap,s=new ze;function o(r,a,c){const l=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let w=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",w)};var f=w;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),p===!0&&(_=3);let P=a.attributes.position.count*_,A=1;P>t.maxTextureSize&&(A=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const C=new Float32Array(P*A*4*u),R=new wh(C,P,A,u);R.type=Gn,R.needsUpdate=!0;const y=_*4;for(let b=0;b<u;b++){const D=m[b],z=v[b],N=M[b],U=P*A*4*b;for(let B=0;B<D.count;B++){const Z=B*y;g===!0&&(s.fromBufferAttribute(D,B),C[U+Z+0]=s.x,C[U+Z+1]=s.y,C[U+Z+2]=s.z,C[U+Z+3]=0),x===!0&&(s.fromBufferAttribute(z,B),C[U+Z+4]=s.x,C[U+Z+5]=s.y,C[U+Z+6]=s.z,C[U+Z+7]=0),p===!0&&(s.fromBufferAttribute(N,B),C[U+Z+8]=s.x,C[U+Z+9]=s.y,C[U+Z+10]=s.z,C[U+Z+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new dt(P,A)},n.set(a,d),a.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let g=0;for(let p=0;p<l.length;p++)g+=l[p];const x=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:o}}function v0(i,t,e,n){let s=new WeakMap;function o(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}class Ih extends cn{constructor(t,e,n,s,o,r,a,c,l,h=Ms){if(h!==Ms&&h!==Is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ms&&(n=Hi),n===void 0&&h===Is&&(n=Ps),super(null,s,o,r,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Mn,this.minFilter=c!==void 0?c:Mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Lh=new cn,ul=new Ih(1,1),Dh=new wh,zh=new sd,Uh=new Ch,dl=[],fl=[],pl=new Float32Array(16),ml=new Float32Array(9),gl=new Float32Array(4);function Bs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=dl[s];if(o===void 0&&(o=new Float32Array(s),dl[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function dr(i,t){let e=fl[t];e===void 0&&(e=new Int32Array(t),fl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function M0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function w0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2fv(this.addr,t),Ze(e,t)}}function y0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;i.uniform3fv(this.addr,t),Ze(e,t)}}function S0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4fv(this.addr,t),Ze(e,t)}}function E0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(qe(e,n))return;gl.set(n),i.uniformMatrix2fv(this.addr,!1,gl),Ze(e,n)}}function b0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(qe(e,n))return;ml.set(n),i.uniformMatrix3fv(this.addr,!1,ml),Ze(e,n)}}function T0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(qe(e,n))return;pl.set(n),i.uniformMatrix4fv(this.addr,!1,pl),Ze(e,n)}}function A0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function C0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2iv(this.addr,t),Ze(e,t)}}function R0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3iv(this.addr,t),Ze(e,t)}}function P0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4iv(this.addr,t),Ze(e,t)}}function I0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function L0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2uiv(this.addr,t),Ze(e,t)}}function D0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3uiv(this.addr,t),Ze(e,t)}}function z0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4uiv(this.addr,t),Ze(e,t)}}function U0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(ul.compareFunction=_h,o=ul):o=Lh,e.setTexture2D(t||o,s)}function N0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||zh,s)}function O0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Uh,s)}function F0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Dh,s)}function B0(i){switch(i){case 5126:return M0;case 35664:return w0;case 35665:return y0;case 35666:return S0;case 35674:return E0;case 35675:return b0;case 35676:return T0;case 5124:case 35670:return A0;case 35667:case 35671:return C0;case 35668:case 35672:return R0;case 35669:case 35673:return P0;case 5125:return I0;case 36294:return L0;case 36295:return D0;case 36296:return z0;case 35678:case 36198:case 36298:case 36306:case 35682:return U0;case 35679:case 36299:case 36307:return N0;case 35680:case 36300:case 36308:case 36293:return O0;case 36289:case 36303:case 36311:case 36292:return F0}}function k0(i,t){i.uniform1fv(this.addr,t)}function H0(i,t){const e=Bs(t,this.size,2);i.uniform2fv(this.addr,e)}function G0(i,t){const e=Bs(t,this.size,3);i.uniform3fv(this.addr,e)}function V0(i,t){const e=Bs(t,this.size,4);i.uniform4fv(this.addr,e)}function W0(i,t){const e=Bs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function X0(i,t){const e=Bs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Y0(i,t){const e=Bs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function q0(i,t){i.uniform1iv(this.addr,t)}function Z0(i,t){i.uniform2iv(this.addr,t)}function J0(i,t){i.uniform3iv(this.addr,t)}function K0(i,t){i.uniform4iv(this.addr,t)}function j0(i,t){i.uniform1uiv(this.addr,t)}function $0(i,t){i.uniform2uiv(this.addr,t)}function Q0(i,t){i.uniform3uiv(this.addr,t)}function tm(i,t){i.uniform4uiv(this.addr,t)}function em(i,t,e){const n=this.cache,s=t.length,o=dr(e,s);qe(n,o)||(i.uniform1iv(this.addr,o),Ze(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||Lh,o[r])}function nm(i,t,e){const n=this.cache,s=t.length,o=dr(e,s);qe(n,o)||(i.uniform1iv(this.addr,o),Ze(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||zh,o[r])}function im(i,t,e){const n=this.cache,s=t.length,o=dr(e,s);qe(n,o)||(i.uniform1iv(this.addr,o),Ze(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||Uh,o[r])}function sm(i,t,e){const n=this.cache,s=t.length,o=dr(e,s);qe(n,o)||(i.uniform1iv(this.addr,o),Ze(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Dh,o[r])}function om(i){switch(i){case 5126:return k0;case 35664:return H0;case 35665:return G0;case 35666:return V0;case 35674:return W0;case 35675:return X0;case 35676:return Y0;case 5124:case 35670:return q0;case 35667:case 35671:return Z0;case 35668:case 35672:return J0;case 35669:case 35673:return K0;case 5125:return j0;case 36294:return $0;case 36295:return Q0;case 36296:return tm;case 35678:case 36198:case 36298:case 36306:case 35682:return em;case 35679:case 36299:case 36307:return nm;case 35680:case 36300:case 36308:case 36293:return im;case 36289:case 36303:case 36311:case 36292:return sm}}class rm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=B0(e.type)}}class am{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=om(e.type)}}class cm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const Kr=/(\w+)(\])?(\[|\.)?/g;function xl(i,t){i.seq.push(t),i.map[t.id]=t}function lm(i,t,e){const n=i.name,s=n.length;for(Kr.lastIndex=0;;){const o=Kr.exec(n),r=Kr.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){xl(e,l===void 0?new rm(a,i,t):new am(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new cm(a),xl(e,u)),e=u}}}class nr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);lm(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function _l(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const hm=37297;let um=0;function dm(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const vl=new Me;function fm(i){Te._getMatrix(vl,Te.workingColorSpace,i);const t=`mat3( ${vl.elements.map(e=>e.toFixed(4))} )`;switch(Te.getTransfer(i)){case ur:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ml(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+dm(i.getShaderSource(t),r)}else return s}function pm(i,t){const e=fm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function mm(i,t){let e;switch(t){case Iu:e="Linear";break;case Lu:e="Reinhard";break;case Du:e="Cineon";break;case zu:e="ACESFilmic";break;case Nu:e="AgX";break;case Ou:e="Neutral";break;case Uu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Bo=new G;function gm(){Te.getLuminanceCoefficients(Bo);const i=Bo.x.toFixed(4),t=Bo.y.toFixed(4),e=Bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(to).join(`
`)}function _m(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vm(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function to(i){return i!==""}function wl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function yl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Mm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ka(i){return i.replace(Mm,ym)}const wm=new Map;function ym(i,t){let e=we[t];if(e===void 0){const n=wm.get(t);if(n!==void 0)e=we[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ka(e)}const Sm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sl(i){return i.replace(Sm,Em)}function Em(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function El(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function bm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===sh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===oh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Qn&&(t="SHADOWMAP_TYPE_VSM"),t}function Tm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Cs:case Rs:t="ENVMAP_TYPE_CUBE";break;case hr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Am(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Rs:t="ENVMAP_MODE_REFRACTION";break}return t}function Cm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case rh:t="ENVMAP_BLENDING_MULTIPLY";break;case Ru:t="ENVMAP_BLENDING_MIX";break;case Pu:t="ENVMAP_BLENDING_ADD";break}return t}function Rm(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Pm(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=bm(e),l=Tm(e),h=Am(e),u=Cm(e),d=Rm(e),f=xm(e),g=_m(o),x=s.createProgram();let p,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(to).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(to).join(`
`),m.length>0&&(m+=`
`)):(p=[El(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(to).join(`
`),m=[El(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gi?"#define TONE_MAPPING":"",e.toneMapping!==gi?we.tonemapping_pars_fragment:"",e.toneMapping!==gi?mm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",we.colorspace_pars_fragment,pm("linearToOutputTexel",e.outputColorSpace),gm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(to).join(`
`)),r=Ka(r),r=wl(r,e),r=yl(r,e),a=Ka(a),a=wl(a,e),a=yl(a,e),r=Sl(r),a=Sl(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Oc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Oc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=v+p+r,_=v+m+a,P=_l(s,s.VERTEX_SHADER,M),A=_l(s,s.FRAGMENT_SHADER,_);s.attachShader(x,P),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(b){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(x).trim(),z=s.getShaderInfoLog(P).trim(),N=s.getShaderInfoLog(A).trim();let U=!0,B=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,P,A);else{const Z=Ml(s,P,"vertex"),F=Ml(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+D+`
`+Z+`
`+F)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(z===""||N==="")&&(B=!1);B&&(b.diagnostics={runnable:U,programLog:D,vertexShader:{log:z,prefix:p},fragmentShader:{log:N,prefix:m}})}s.deleteShader(P),s.deleteShader(A),R=new nr(s,x),y=vm(s,x)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let y;this.getAttributes=function(){return y===void 0&&C(this),y};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,hm)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=um++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=A,this}let Im=0;class Lm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Dm(t),e.set(t,n)),n}}class Dm{constructor(t){this.id=Im++,this.code=t,this.usedTimes=0}}function zm(i,t,e,n,s,o,r){const a=new gc,c=new Lm,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,w,b,D,z){const N=D.fog,U=z.geometry,B=y.isMeshStandardMaterial?D.environment:null,Z=(y.isMeshStandardMaterial?e:t).get(y.envMap||B),F=Z&&Z.mapping===hr?Z.image.height:null,rt=g[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const pt=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,Ct=pt!==void 0?pt.length:0;let Ft=0;U.morphAttributes.position!==void 0&&(Ft=1),U.morphAttributes.normal!==void 0&&(Ft=2),U.morphAttributes.color!==void 0&&(Ft=3);let se,tt,it,ft;if(rt){const ct=On[rt];se=ct.vertexShader,tt=ct.fragmentShader}else se=y.vertexShader,tt=y.fragmentShader,c.update(y),it=c.getVertexShaderID(y),ft=c.getFragmentShaderID(y);const mt=i.getRenderTarget(),at=i.state.buffers.depth.getReversed(),_t=z.isInstancedMesh===!0,gt=z.isBatchedMesh===!0,Dt=!!y.map,H=!!y.matcap,$=!!Z,L=!!y.aoMap,yt=!!y.lightMap,lt=!!y.bumpMap,Pt=!!y.normalMap,vt=!!y.displacementMap,Vt=!!y.emissiveMap,bt=!!y.metalnessMap,I=!!y.roughnessMap,S=y.anisotropy>0,Y=y.clearcoat>0,nt=y.dispersion>0,ut=y.iridescence>0,st=y.sheen>0,It=y.transmission>0,Tt=S&&!!y.anisotropyMap,Rt=Y&&!!y.clearcoatMap,ge=Y&&!!y.clearcoatNormalMap,At=Y&&!!y.clearcoatRoughnessMap,Ot=ut&&!!y.iridescenceMap,re=ut&&!!y.iridescenceThicknessMap,ae=st&&!!y.sheenColorMap,Ht=st&&!!y.sheenRoughnessMap,pe=!!y.specularMap,ce=!!y.specularColorMap,Ee=!!y.specularIntensityMap,q=It&&!!y.transmissionMap,Nt=It&&!!y.thicknessMap,ht=!!y.gradientMap,Mt=!!y.alphaMap,Bt=y.alphaTest>0,O=!!y.alphaHash,Q=!!y.extensions;let et=gi;y.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(et=i.toneMapping);const ot={shaderID:rt,shaderType:y.type,shaderName:y.name,vertexShader:se,fragmentShader:tt,defines:y.defines,customVertexShaderID:it,customFragmentShaderID:ft,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:gt,batchingColor:gt&&z._colorsTexture!==null,instancing:_t,instancingColor:_t&&z.instanceColor!==null,instancingMorph:_t&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:mt===null?i.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:Us,alphaToCoverage:!!y.alphaToCoverage,map:Dt,matcap:H,envMap:$,envMapMode:$&&Z.mapping,envMapCubeUVHeight:F,aoMap:L,lightMap:yt,bumpMap:lt,normalMap:Pt,displacementMap:d&&vt,emissiveMap:Vt,normalMapObjectSpace:Pt&&y.normalMapType===Hu,normalMapTangentSpace:Pt&&y.normalMapType===xh,metalnessMap:bt,roughnessMap:I,anisotropy:S,anisotropyMap:Tt,clearcoat:Y,clearcoatMap:Rt,clearcoatNormalMap:ge,clearcoatRoughnessMap:At,dispersion:nt,iridescence:ut,iridescenceMap:Ot,iridescenceThicknessMap:re,sheen:st,sheenColorMap:ae,sheenRoughnessMap:Ht,specularMap:pe,specularColorMap:ce,specularIntensityMap:Ee,transmission:It,transmissionMap:q,thicknessMap:Nt,gradientMap:ht,opaque:y.transparent===!1&&y.blending===vs&&y.alphaToCoverage===!1,alphaMap:Mt,alphaTest:Bt,alphaHash:O,combine:y.combine,mapUv:Dt&&x(y.map.channel),aoMapUv:L&&x(y.aoMap.channel),lightMapUv:yt&&x(y.lightMap.channel),bumpMapUv:lt&&x(y.bumpMap.channel),normalMapUv:Pt&&x(y.normalMap.channel),displacementMapUv:vt&&x(y.displacementMap.channel),emissiveMapUv:Vt&&x(y.emissiveMap.channel),metalnessMapUv:bt&&x(y.metalnessMap.channel),roughnessMapUv:I&&x(y.roughnessMap.channel),anisotropyMapUv:Tt&&x(y.anisotropyMap.channel),clearcoatMapUv:Rt&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:ge&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ot&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:re&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&x(y.sheenRoughnessMap.channel),specularMapUv:pe&&x(y.specularMap.channel),specularColorMapUv:ce&&x(y.specularColorMap.channel),specularIntensityMapUv:Ee&&x(y.specularIntensityMap.channel),transmissionMapUv:q&&x(y.transmissionMap.channel),thicknessMapUv:Nt&&x(y.thicknessMap.channel),alphaMapUv:Mt&&x(y.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Pt||S),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!U.attributes.uv&&(Dt||Mt),fog:!!N,useFog:y.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:at,skinning:z.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:Ft,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&b.length>0,shadowMapType:i.shadowMap.type,toneMapping:et,decodeVideoTexture:Dt&&y.map.isVideoTexture===!0&&Te.getTransfer(y.map.colorSpace)===Ie,decodeVideoTextureEmissive:Vt&&y.emissiveMap.isVideoTexture===!0&&Te.getTransfer(y.emissiveMap.colorSpace)===Ie,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ae,flipSided:y.side===$e,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Q&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Q&&y.extensions.multiDraw===!0||gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ot.vertexUv1s=l.has(1),ot.vertexUv2s=l.has(2),ot.vertexUv3s=l.has(3),l.clear(),ot}function m(y){const w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(const b in y.defines)w.push(b),w.push(y.defines[b]);return y.isRawShaderMaterial===!1&&(v(w,y),M(w,y),w.push(i.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function v(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapCubeUVHeight),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.morphAttributeCount),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function M(y,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),y.push(a.mask)}function _(y){const w=g[y.type];let b;if(w){const D=On[w];b=gd.clone(D.uniforms)}else b=y.uniforms;return b}function P(y,w){let b;for(let D=0,z=h.length;D<z;D++){const N=h[D];if(N.cacheKey===w){b=N,++b.usedTimes;break}}return b===void 0&&(b=new Pm(i,w,y,o),h.push(b)),b}function A(y){if(--y.usedTimes===0){const w=h.indexOf(y);h[w]=h[h.length-1],h.pop(),y.destroy()}}function C(y){c.remove(y)}function R(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:_,acquireProgram:P,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:R}}function Um(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function Nm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function bl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Tl(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(u,d,f,g,x,p){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},i[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=x,m.group=p),t++,m}function a(u,d,f,g,x,p){const m=r(u,d,f,g,x,p);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function c(u,d,f,g,x,p){const m=r(u,d,f,g,x,p);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function l(u,d){e.length>1&&e.sort(u||Nm),n.length>1&&n.sort(d||bl),s.length>1&&s.sort(d||bl)}function h(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:h,sort:l}}function Om(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new Tl,i.set(n,[r])):s>=o.length?(r=new Tl,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function Fm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new me};break;case"SpotLight":e={position:new G,direction:new G,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new me,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new me,groundColor:new me};break;case"RectAreaLight":e={color:new me,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function Bm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let km=0;function Hm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Gm(i){const t=new Fm,e=Bm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new G);const s=new G,o=new Re,r=new Re;function a(l){let h=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,g=0,x=0,p=0,m=0,v=0,M=0,_=0,P=0,A=0,C=0;l.sort(Hm);for(let y=0,w=l.length;y<w;y++){const b=l[y],D=b.color,z=b.intensity,N=b.distance,U=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)h+=D.r*z,u+=D.g*z,d+=D.b*z;else if(b.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(b.sh.coefficients[B],z);C++}else if(b.isDirectionalLight){const B=t.get(b);if(B.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const Z=b.shadow,F=e.get(b);F.shadowIntensity=Z.intensity,F.shadowBias=Z.bias,F.shadowNormalBias=Z.normalBias,F.shadowRadius=Z.radius,F.shadowMapSize=Z.mapSize,n.directionalShadow[f]=F,n.directionalShadowMap[f]=U,n.directionalShadowMatrix[f]=b.shadow.matrix,v++}n.directional[f]=B,f++}else if(b.isSpotLight){const B=t.get(b);B.position.setFromMatrixPosition(b.matrixWorld),B.color.copy(D).multiplyScalar(z),B.distance=N,B.coneCos=Math.cos(b.angle),B.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),B.decay=b.decay,n.spot[x]=B;const Z=b.shadow;if(b.map&&(n.spotLightMap[P]=b.map,P++,Z.updateMatrices(b),b.castShadow&&A++),n.spotLightMatrix[x]=Z.matrix,b.castShadow){const F=e.get(b);F.shadowIntensity=Z.intensity,F.shadowBias=Z.bias,F.shadowNormalBias=Z.normalBias,F.shadowRadius=Z.radius,F.shadowMapSize=Z.mapSize,n.spotShadow[x]=F,n.spotShadowMap[x]=U,_++}x++}else if(b.isRectAreaLight){const B=t.get(b);B.color.copy(D).multiplyScalar(z),B.halfWidth.set(b.width*.5,0,0),B.halfHeight.set(0,b.height*.5,0),n.rectArea[p]=B,p++}else if(b.isPointLight){const B=t.get(b);if(B.color.copy(b.color).multiplyScalar(b.intensity),B.distance=b.distance,B.decay=b.decay,b.castShadow){const Z=b.shadow,F=e.get(b);F.shadowIntensity=Z.intensity,F.shadowBias=Z.bias,F.shadowNormalBias=Z.normalBias,F.shadowRadius=Z.radius,F.shadowMapSize=Z.mapSize,F.shadowCameraNear=Z.camera.near,F.shadowCameraFar=Z.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=U,n.pointShadowMatrix[g]=b.shadow.matrix,M++}n.point[g]=B,g++}else if(b.isHemisphereLight){const B=t.get(b);B.skyColor.copy(b.color).multiplyScalar(z),B.groundColor.copy(b.groundColor).multiplyScalar(z),n.hemi[m]=B,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=kt.LTC_FLOAT_1,n.rectAreaLTC2=kt.LTC_FLOAT_2):(n.rectAreaLTC1=kt.LTC_HALF_1,n.rectAreaLTC2=kt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==p||R.hemiLength!==m||R.numDirectionalShadows!==v||R.numPointShadows!==M||R.numSpotShadows!==_||R.numSpotMaps!==P||R.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+P-A,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,R.directionalLength=f,R.pointLength=g,R.spotLength=x,R.rectAreaLength=p,R.hemiLength=m,R.numDirectionalShadows=v,R.numPointShadows=M,R.numSpotShadows=_,R.numSpotMaps=P,R.numLightProbes=C,n.version=km++)}function c(l,h){let u=0,d=0,f=0,g=0,x=0;const p=h.matrixWorldInverse;for(let m=0,v=l.length;m<v;m++){const M=l[m];if(M.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),u++}else if(M.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),f++}else if(M.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),r.identity(),o.copy(M.matrixWorld),o.premultiply(p),r.extractRotation(o),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(p),x++}}}return{setup:a,setupView:c,state:n}}function Al(i){const t=new Gm(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function Vm(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new Al(i),t.set(s,[a])):o>=r.length?(a=new Al(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class Wm extends Os{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Bu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Xm extends Os{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Ym=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qm=`uniform sampler2D shadow_pass;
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
}`;function Zm(i,t,e){let n=new xc;const s=new dt,o=new dt,r=new ze,a=new Wm({depthPacking:ku}),c=new Xm,l={},h=e.maxTextureSize,u={[yi]:$e,[$e]:yi,[Ae]:Ae},d=new Si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:Ym,fragmentShader:qm}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Pe;g.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new E(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sh;let m=this.type;this.render=function(A,C,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;const y=i.getRenderTarget(),w=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),D=i.state;D.setBlending(mi),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const z=m!==Qn&&this.type===Qn,N=m===Qn&&this.type!==Qn;for(let U=0,B=A.length;U<B;U++){const Z=A[U],F=Z.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);const rt=F.getFrameExtents();if(s.multiply(rt),o.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/rt.x),s.x=o.x*rt.x,F.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/rt.y),s.y=o.y*rt.y,F.mapSize.y=o.y)),F.map===null||z===!0||N===!0){const Ct=this.type!==Qn?{minFilter:Mn,magFilter:Mn}:{};F.map!==null&&F.map.dispose(),F.map=new Gi(s.x,s.y,Ct),F.map.texture.name=Z.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();const pt=F.getViewportCount();for(let Ct=0;Ct<pt;Ct++){const Ft=F.getViewport(Ct);r.set(o.x*Ft.x,o.y*Ft.y,o.x*Ft.z,o.y*Ft.w),D.viewport(r),F.updateMatrices(Z,Ct),n=F.getFrustum(),_(C,R,F.camera,Z,this.type)}F.isPointLightShadow!==!0&&this.type===Qn&&v(F,R),F.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(y,w,b)};function v(A,C){const R=t.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Gi(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(C,null,R,d,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(C,null,R,f,x,null)}function M(A,C,R,y){let w=null;const b=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(b!==void 0)w=b;else if(w=R.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const D=w.uuid,z=C.uuid;let N=l[D];N===void 0&&(N={},l[D]=N);let U=N[z];U===void 0&&(U=w.clone(),N[z]=U,C.addEventListener("dispose",P)),w=U}if(w.visible=C.visible,w.wireframe=C.wireframe,y===Qn?w.side=C.shadowSide!==null?C.shadowSide:C.side:w.side=C.shadowSide!==null?C.shadowSide:u[C.side],w.alphaMap=C.alphaMap,w.alphaTest=C.alphaTest,w.map=C.map,w.clipShadows=C.clipShadows,w.clippingPlanes=C.clippingPlanes,w.clipIntersection=C.clipIntersection,w.displacementMap=C.displacementMap,w.displacementScale=C.displacementScale,w.displacementBias=C.displacementBias,w.wireframeLinewidth=C.wireframeLinewidth,w.linewidth=C.linewidth,R.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const D=i.properties.get(w);D.light=R}return w}function _(A,C,R,y,w){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&w===Qn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);const z=t.update(A),N=A.material;if(Array.isArray(N)){const U=z.groups;for(let B=0,Z=U.length;B<Z;B++){const F=U[B],rt=N[F.materialIndex];if(rt&&rt.visible){const pt=M(A,rt,y,w);A.onBeforeShadow(i,A,C,R,z,pt,F),i.renderBufferDirect(R,null,z,pt,A,F),A.onAfterShadow(i,A,C,R,z,pt,F)}}}else if(N.visible){const U=M(A,N,y,w);A.onBeforeShadow(i,A,C,R,z,U,null),i.renderBufferDirect(R,null,z,U,A,null),A.onAfterShadow(i,A,C,R,z,U,null)}}const D=A.children;for(let z=0,N=D.length;z<N;z++)_(D[z],C,R,y,w)}function P(A){A.target.removeEventListener("dispose",P);for(const R in l){const y=l[R],w=A.target.uuid;w in y&&(y[w].dispose(),delete y[w])}}}const Jm={[da]:fa,[pa]:xa,[ma]:_a,[As]:ga,[fa]:da,[xa]:pa,[_a]:ma,[ga]:As};function Km(i,t){function e(){let q=!1;const Nt=new ze;let ht=null;const Mt=new ze(0,0,0,0);return{setMask:function(Bt){ht!==Bt&&!q&&(i.colorMask(Bt,Bt,Bt,Bt),ht=Bt)},setLocked:function(Bt){q=Bt},setClear:function(Bt,O,Q,et,ot){ot===!0&&(Bt*=et,O*=et,Q*=et),Nt.set(Bt,O,Q,et),Mt.equals(Nt)===!1&&(i.clearColor(Bt,O,Q,et),Mt.copy(Nt))},reset:function(){q=!1,ht=null,Mt.set(-1,0,0,0)}}}function n(){let q=!1,Nt=!1,ht=null,Mt=null,Bt=null;return{setReversed:function(O){if(Nt!==O){const Q=t.get("EXT_clip_control");Nt?Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.ZERO_TO_ONE_EXT):Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.NEGATIVE_ONE_TO_ONE_EXT);const et=Bt;Bt=null,this.setClear(et)}Nt=O},getReversed:function(){return Nt},setTest:function(O){O?mt(i.DEPTH_TEST):at(i.DEPTH_TEST)},setMask:function(O){ht!==O&&!q&&(i.depthMask(O),ht=O)},setFunc:function(O){if(Nt&&(O=Jm[O]),Mt!==O){switch(O){case da:i.depthFunc(i.NEVER);break;case fa:i.depthFunc(i.ALWAYS);break;case pa:i.depthFunc(i.LESS);break;case As:i.depthFunc(i.LEQUAL);break;case ma:i.depthFunc(i.EQUAL);break;case ga:i.depthFunc(i.GEQUAL);break;case xa:i.depthFunc(i.GREATER);break;case _a:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=O}},setLocked:function(O){q=O},setClear:function(O){Bt!==O&&(Nt&&(O=1-O),i.clearDepth(O),Bt=O)},reset:function(){q=!1,ht=null,Mt=null,Bt=null,Nt=!1}}}function s(){let q=!1,Nt=null,ht=null,Mt=null,Bt=null,O=null,Q=null,et=null,ot=null;return{setTest:function(ct){q||(ct?mt(i.STENCIL_TEST):at(i.STENCIL_TEST))},setMask:function(ct){Nt!==ct&&!q&&(i.stencilMask(ct),Nt=ct)},setFunc:function(ct,St,ee){(ht!==ct||Mt!==St||Bt!==ee)&&(i.stencilFunc(ct,St,ee),ht=ct,Mt=St,Bt=ee)},setOp:function(ct,St,ee){(O!==ct||Q!==St||et!==ee)&&(i.stencilOp(ct,St,ee),O=ct,Q=St,et=ee)},setLocked:function(ct){q=ct},setClear:function(ct){ot!==ct&&(i.clearStencil(ct),ot=ct)},reset:function(){q=!1,Nt=null,ht=null,Mt=null,Bt=null,O=null,Q=null,et=null,ot=null}}}const o=new e,r=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,x=!1,p=null,m=null,v=null,M=null,_=null,P=null,A=null,C=new me(0,0,0),R=0,y=!1,w=null,b=null,D=null,z=null,N=null;const U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,Z=0;const F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(F)[1]),B=Z>=1):F.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),B=Z>=2);let rt=null,pt={};const Ct=i.getParameter(i.SCISSOR_BOX),Ft=i.getParameter(i.VIEWPORT),se=new ze().fromArray(Ct),tt=new ze().fromArray(Ft);function it(q,Nt,ht,Mt){const Bt=new Uint8Array(4),O=i.createTexture();i.bindTexture(q,O),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Q=0;Q<ht;Q++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(Nt,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,Bt):i.texImage2D(Nt+Q,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Bt);return O}const ft={};ft[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),ft[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ft[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),mt(i.DEPTH_TEST),r.setFunc(As),lt(!1),Pt(Lc),mt(i.CULL_FACE),L(mi);function mt(q){h[q]!==!0&&(i.enable(q),h[q]=!0)}function at(q){h[q]!==!1&&(i.disable(q),h[q]=!1)}function _t(q,Nt){return u[q]!==Nt?(i.bindFramebuffer(q,Nt),u[q]=Nt,q===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Nt),q===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Nt),!0):!1}function gt(q,Nt){let ht=f,Mt=!1;if(q){ht=d.get(Nt),ht===void 0&&(ht=[],d.set(Nt,ht));const Bt=q.textures;if(ht.length!==Bt.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let O=0,Q=Bt.length;O<Q;O++)ht[O]=i.COLOR_ATTACHMENT0+O;ht.length=Bt.length,Mt=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(ht)}function Dt(q){return g!==q?(i.useProgram(q),g=q,!0):!1}const H={[Ni]:i.FUNC_ADD,[du]:i.FUNC_SUBTRACT,[fu]:i.FUNC_REVERSE_SUBTRACT};H[pu]=i.MIN,H[mu]=i.MAX;const $={[gu]:i.ZERO,[xu]:i.ONE,[_u]:i.SRC_COLOR,[ha]:i.SRC_ALPHA,[Eu]:i.SRC_ALPHA_SATURATE,[yu]:i.DST_COLOR,[Mu]:i.DST_ALPHA,[vu]:i.ONE_MINUS_SRC_COLOR,[ua]:i.ONE_MINUS_SRC_ALPHA,[Su]:i.ONE_MINUS_DST_COLOR,[wu]:i.ONE_MINUS_DST_ALPHA,[bu]:i.CONSTANT_COLOR,[Tu]:i.ONE_MINUS_CONSTANT_COLOR,[Au]:i.CONSTANT_ALPHA,[Cu]:i.ONE_MINUS_CONSTANT_ALPHA};function L(q,Nt,ht,Mt,Bt,O,Q,et,ot,ct){if(q===mi){x===!0&&(at(i.BLEND),x=!1);return}if(x===!1&&(mt(i.BLEND),x=!0),q!==uu){if(q!==p||ct!==y){if((m!==Ni||_!==Ni)&&(i.blendEquation(i.FUNC_ADD),m=Ni,_=Ni),ct)switch(q){case vs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dc:i.blendFunc(i.ONE,i.ONE);break;case zc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case zc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}v=null,M=null,P=null,A=null,C.set(0,0,0),R=0,p=q,y=ct}return}Bt=Bt||Nt,O=O||ht,Q=Q||Mt,(Nt!==m||Bt!==_)&&(i.blendEquationSeparate(H[Nt],H[Bt]),m=Nt,_=Bt),(ht!==v||Mt!==M||O!==P||Q!==A)&&(i.blendFuncSeparate($[ht],$[Mt],$[O],$[Q]),v=ht,M=Mt,P=O,A=Q),(et.equals(C)===!1||ot!==R)&&(i.blendColor(et.r,et.g,et.b,ot),C.copy(et),R=ot),p=q,y=!1}function yt(q,Nt){q.side===Ae?at(i.CULL_FACE):mt(i.CULL_FACE);let ht=q.side===$e;Nt&&(ht=!ht),lt(ht),q.blending===vs&&q.transparent===!1?L(mi):L(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),r.setFunc(q.depthFunc),r.setTest(q.depthTest),r.setMask(q.depthWrite),o.setMask(q.colorWrite);const Mt=q.stencilWrite;a.setTest(Mt),Mt&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Vt(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):at(i.SAMPLE_ALPHA_TO_COVERAGE)}function lt(q){w!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),w=q)}function Pt(q){q!==lu?(mt(i.CULL_FACE),q!==b&&(q===Lc?i.cullFace(i.BACK):q===hu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):at(i.CULL_FACE),b=q}function vt(q){q!==D&&(B&&i.lineWidth(q),D=q)}function Vt(q,Nt,ht){q?(mt(i.POLYGON_OFFSET_FILL),(z!==Nt||N!==ht)&&(i.polygonOffset(Nt,ht),z=Nt,N=ht)):at(i.POLYGON_OFFSET_FILL)}function bt(q){q?mt(i.SCISSOR_TEST):at(i.SCISSOR_TEST)}function I(q){q===void 0&&(q=i.TEXTURE0+U-1),rt!==q&&(i.activeTexture(q),rt=q)}function S(q,Nt,ht){ht===void 0&&(rt===null?ht=i.TEXTURE0+U-1:ht=rt);let Mt=pt[ht];Mt===void 0&&(Mt={type:void 0,texture:void 0},pt[ht]=Mt),(Mt.type!==q||Mt.texture!==Nt)&&(rt!==ht&&(i.activeTexture(ht),rt=ht),i.bindTexture(q,Nt||ft[q]),Mt.type=q,Mt.texture=Nt)}function Y(){const q=pt[rt];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function nt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ut(){try{i.compressedTexImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function st(){try{i.texSubImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function It(){try{i.texSubImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Tt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Rt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ge(){try{i.texStorage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function At(){try{i.texStorage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ot(){try{i.texImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function re(){try{i.texImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ae(q){se.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),se.copy(q))}function Ht(q){tt.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),tt.copy(q))}function pe(q,Nt){let ht=l.get(Nt);ht===void 0&&(ht=new WeakMap,l.set(Nt,ht));let Mt=ht.get(q);Mt===void 0&&(Mt=i.getUniformBlockIndex(Nt,q.name),ht.set(q,Mt))}function ce(q,Nt){const Mt=l.get(Nt).get(q);c.get(Nt)!==Mt&&(i.uniformBlockBinding(Nt,Mt,q.__bindingPointIndex),c.set(Nt,Mt))}function Ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},rt=null,pt={},u={},d=new WeakMap,f=[],g=null,x=!1,p=null,m=null,v=null,M=null,_=null,P=null,A=null,C=new me(0,0,0),R=0,y=!1,w=null,b=null,D=null,z=null,N=null,se.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:mt,disable:at,bindFramebuffer:_t,drawBuffers:gt,useProgram:Dt,setBlending:L,setMaterial:yt,setFlipSided:lt,setCullFace:Pt,setLineWidth:vt,setPolygonOffset:Vt,setScissorTest:bt,activeTexture:I,bindTexture:S,unbindTexture:Y,compressedTexImage2D:nt,compressedTexImage3D:ut,texImage2D:Ot,texImage3D:re,updateUBOMapping:pe,uniformBlockBinding:ce,texStorage2D:ge,texStorage3D:At,texSubImage2D:st,texSubImage3D:It,compressedTexSubImage2D:Tt,compressedTexSubImage3D:Rt,scissor:ae,viewport:Ht,reset:Ee}}function Cl(i,t,e,n){const s=jm(n);switch(e){case uh:return i*t;case fh:return i*t;case ph:return i*t*2;case dc:return i*t/s.components*s.byteLength;case fc:return i*t/s.components*s.byteLength;case mh:return i*t*2/s.components*s.byteLength;case pc:return i*t*2/s.components*s.byteLength;case dh:return i*t*3/s.components*s.byteLength;case Un:return i*t*4/s.components*s.byteLength;case mc:return i*t*4/s.components*s.byteLength;case jo:case $o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qo:case tr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sa:case ba:return Math.max(i,16)*Math.max(t,8)/4;case ya:case Ea:return Math.max(i,8)*Math.max(t,8)/2;case Ta:case Aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ia:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case La:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Da:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case za:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ua:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Na:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Oa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Fa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ba:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ka:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ha:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ga:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case er:case Va:case Wa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case gh:case Xa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ya:case qa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jm(i){switch(i){case oi:case ch:return{byteLength:1,components:1};case ao:case lh:case po:return{byteLength:2,components:1};case hc:case uc:return{byteLength:2,components:4};case Hi:case lc:case Gn:return{byteLength:4,components:1};case hh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function $m(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new dt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,S){return f?new OffscreenCanvas(I,S):sr("canvas")}function x(I,S,Y){let nt=1;const ut=bt(I);if((ut.width>Y||ut.height>Y)&&(nt=Y/Math.max(ut.width,ut.height)),nt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const st=Math.floor(nt*ut.width),It=Math.floor(nt*ut.height);u===void 0&&(u=g(st,It));const Tt=S?g(st,It):u;return Tt.width=st,Tt.height=It,Tt.getContext("2d").drawImage(I,0,0,st,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+st+"x"+It+")."),Tt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),I;return I}function p(I){return I.generateMipmaps}function m(I){i.generateMipmap(I)}function v(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(I,S,Y,nt,ut=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let st=S;if(S===i.RED&&(Y===i.FLOAT&&(st=i.R32F),Y===i.HALF_FLOAT&&(st=i.R16F),Y===i.UNSIGNED_BYTE&&(st=i.R8)),S===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(st=i.R8UI),Y===i.UNSIGNED_SHORT&&(st=i.R16UI),Y===i.UNSIGNED_INT&&(st=i.R32UI),Y===i.BYTE&&(st=i.R8I),Y===i.SHORT&&(st=i.R16I),Y===i.INT&&(st=i.R32I)),S===i.RG&&(Y===i.FLOAT&&(st=i.RG32F),Y===i.HALF_FLOAT&&(st=i.RG16F),Y===i.UNSIGNED_BYTE&&(st=i.RG8)),S===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(st=i.RG8UI),Y===i.UNSIGNED_SHORT&&(st=i.RG16UI),Y===i.UNSIGNED_INT&&(st=i.RG32UI),Y===i.BYTE&&(st=i.RG8I),Y===i.SHORT&&(st=i.RG16I),Y===i.INT&&(st=i.RG32I)),S===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(st=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(st=i.RGB16UI),Y===i.UNSIGNED_INT&&(st=i.RGB32UI),Y===i.BYTE&&(st=i.RGB8I),Y===i.SHORT&&(st=i.RGB16I),Y===i.INT&&(st=i.RGB32I)),S===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),Y===i.UNSIGNED_INT&&(st=i.RGBA32UI),Y===i.BYTE&&(st=i.RGBA8I),Y===i.SHORT&&(st=i.RGBA16I),Y===i.INT&&(st=i.RGBA32I)),S===i.RGB&&Y===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),S===i.RGBA){const It=ut?ur:Te.getTransfer(nt);Y===i.FLOAT&&(st=i.RGBA32F),Y===i.HALF_FLOAT&&(st=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(st=It===Ie?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function _(I,S){let Y;return I?S===null||S===Hi||S===Ps?Y=i.DEPTH24_STENCIL8:S===Gn?Y=i.DEPTH32F_STENCIL8:S===ao&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Hi||S===Ps?Y=i.DEPTH_COMPONENT24:S===Gn?Y=i.DEPTH_COMPONENT32F:S===ao&&(Y=i.DEPTH_COMPONENT16),Y}function P(I,S){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==Mn&&I.minFilter!==Hn?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function A(I){const S=I.target;S.removeEventListener("dispose",A),R(S),S.isVideoTexture&&h.delete(S)}function C(I){const S=I.target;S.removeEventListener("dispose",C),w(S)}function R(I){const S=n.get(I);if(S.__webglInit===void 0)return;const Y=I.source,nt=d.get(Y);if(nt){const ut=nt[S.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&y(I),Object.keys(nt).length===0&&d.delete(Y)}n.remove(I)}function y(I){const S=n.get(I);i.deleteTexture(S.__webglTexture);const Y=I.source,nt=d.get(Y);delete nt[S.__cacheKey],r.memory.textures--}function w(I){const S=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(S.__webglFramebuffer[nt]))for(let ut=0;ut<S.__webglFramebuffer[nt].length;ut++)i.deleteFramebuffer(S.__webglFramebuffer[nt][ut]);else i.deleteFramebuffer(S.__webglFramebuffer[nt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[nt])}else{if(Array.isArray(S.__webglFramebuffer))for(let nt=0;nt<S.__webglFramebuffer.length;nt++)i.deleteFramebuffer(S.__webglFramebuffer[nt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let nt=0;nt<S.__webglColorRenderbuffer.length;nt++)S.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[nt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const Y=I.textures;for(let nt=0,ut=Y.length;nt<ut;nt++){const st=n.get(Y[nt]);st.__webglTexture&&(i.deleteTexture(st.__webglTexture),r.memory.textures--),n.remove(Y[nt])}n.remove(I)}let b=0;function D(){b=0}function z(){const I=b;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),b+=1,I}function N(I){const S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function U(I,S){const Y=n.get(I);if(I.isVideoTexture&&vt(I),I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){const nt=I.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{tt(Y,I,S);return}}e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+S)}function B(I,S){const Y=n.get(I);if(I.version>0&&Y.__version!==I.version){tt(Y,I,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+S)}function Z(I,S){const Y=n.get(I);if(I.version>0&&Y.__version!==I.version){tt(Y,I,S);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+S)}function F(I,S){const Y=n.get(I);if(I.version>0&&Y.__version!==I.version){it(Y,I,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+S)}const rt={[an]:i.REPEAT,[Fi]:i.CLAMP_TO_EDGE,[wa]:i.MIRRORED_REPEAT},pt={[Mn]:i.NEAREST,[Fu]:i.NEAREST_MIPMAP_NEAREST,[vo]:i.NEAREST_MIPMAP_LINEAR,[Hn]:i.LINEAR,[yr]:i.LINEAR_MIPMAP_NEAREST,[Bi]:i.LINEAR_MIPMAP_LINEAR},Ct={[Gu]:i.NEVER,[Zu]:i.ALWAYS,[Vu]:i.LESS,[_h]:i.LEQUAL,[Wu]:i.EQUAL,[qu]:i.GEQUAL,[Xu]:i.GREATER,[Yu]:i.NOTEQUAL};function Ft(I,S){if(S.type===Gn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Hn||S.magFilter===yr||S.magFilter===vo||S.magFilter===Bi||S.minFilter===Hn||S.minFilter===yr||S.minFilter===vo||S.minFilter===Bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,rt[S.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,rt[S.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,rt[S.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,pt[S.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,pt[S.minFilter]),S.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Ct[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Mn||S.minFilter!==vo&&S.minFilter!==Bi||S.type===Gn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function se(I,S){let Y=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",A));const nt=S.source;let ut=d.get(nt);ut===void 0&&(ut={},d.set(nt,ut));const st=N(S);if(st!==I.__cacheKey){ut[st]===void 0&&(ut[st]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,Y=!0),ut[st].usedTimes++;const It=ut[I.__cacheKey];It!==void 0&&(ut[I.__cacheKey].usedTimes--,It.usedTimes===0&&y(S)),I.__cacheKey=st,I.__webglTexture=ut[st].texture}return Y}function tt(I,S,Y){let nt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(nt=i.TEXTURE_3D);const ut=se(I,S),st=S.source;e.bindTexture(nt,I.__webglTexture,i.TEXTURE0+Y);const It=n.get(st);if(st.version!==It.__version||ut===!0){e.activeTexture(i.TEXTURE0+Y);const Tt=Te.getPrimaries(Te.workingColorSpace),Rt=S.colorSpace===fi?null:Te.getPrimaries(S.colorSpace),ge=S.colorSpace===fi||Tt===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let At=x(S.image,!1,s.maxTextureSize);At=Vt(S,At);const Ot=o.convert(S.format,S.colorSpace),re=o.convert(S.type);let ae=M(S.internalFormat,Ot,re,S.colorSpace,S.isVideoTexture);Ft(nt,S);let Ht;const pe=S.mipmaps,ce=S.isVideoTexture!==!0,Ee=It.__version===void 0||ut===!0,q=st.dataReady,Nt=P(S,At);if(S.isDepthTexture)ae=_(S.format===Is,S.type),Ee&&(ce?e.texStorage2D(i.TEXTURE_2D,1,ae,At.width,At.height):e.texImage2D(i.TEXTURE_2D,0,ae,At.width,At.height,0,Ot,re,null));else if(S.isDataTexture)if(pe.length>0){ce&&Ee&&e.texStorage2D(i.TEXTURE_2D,Nt,ae,pe[0].width,pe[0].height);for(let ht=0,Mt=pe.length;ht<Mt;ht++)Ht=pe[ht],ce?q&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,Ht.width,Ht.height,Ot,re,Ht.data):e.texImage2D(i.TEXTURE_2D,ht,ae,Ht.width,Ht.height,0,Ot,re,Ht.data);S.generateMipmaps=!1}else ce?(Ee&&e.texStorage2D(i.TEXTURE_2D,Nt,ae,At.width,At.height),q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At.width,At.height,Ot,re,At.data)):e.texImage2D(i.TEXTURE_2D,0,ae,At.width,At.height,0,Ot,re,At.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ce&&Ee&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,ae,pe[0].width,pe[0].height,At.depth);for(let ht=0,Mt=pe.length;ht<Mt;ht++)if(Ht=pe[ht],S.format!==Un)if(Ot!==null)if(ce){if(q)if(S.layerUpdates.size>0){const Bt=Cl(Ht.width,Ht.height,S.format,S.type);for(const O of S.layerUpdates){const Q=Ht.data.subarray(O*Bt/Ht.data.BYTES_PER_ELEMENT,(O+1)*Bt/Ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,O,Ht.width,Ht.height,1,Ot,Q)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,Ht.width,Ht.height,At.depth,Ot,Ht.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,ae,Ht.width,Ht.height,At.depth,0,Ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?q&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,Ht.width,Ht.height,At.depth,Ot,re,Ht.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,ae,Ht.width,Ht.height,At.depth,0,Ot,re,Ht.data)}else{ce&&Ee&&e.texStorage2D(i.TEXTURE_2D,Nt,ae,pe[0].width,pe[0].height);for(let ht=0,Mt=pe.length;ht<Mt;ht++)Ht=pe[ht],S.format!==Un?Ot!==null?ce?q&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,Ht.width,Ht.height,Ot,Ht.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,ae,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?q&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,Ht.width,Ht.height,Ot,re,Ht.data):e.texImage2D(i.TEXTURE_2D,ht,ae,Ht.width,Ht.height,0,Ot,re,Ht.data)}else if(S.isDataArrayTexture)if(ce){if(Ee&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,ae,At.width,At.height,At.depth),q)if(S.layerUpdates.size>0){const ht=Cl(At.width,At.height,S.format,S.type);for(const Mt of S.layerUpdates){const Bt=At.data.subarray(Mt*ht/At.data.BYTES_PER_ELEMENT,(Mt+1)*ht/At.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Mt,At.width,At.height,1,Ot,re,Bt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,Ot,re,At.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ae,At.width,At.height,At.depth,0,Ot,re,At.data);else if(S.isData3DTexture)ce?(Ee&&e.texStorage3D(i.TEXTURE_3D,Nt,ae,At.width,At.height,At.depth),q&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,Ot,re,At.data)):e.texImage3D(i.TEXTURE_3D,0,ae,At.width,At.height,At.depth,0,Ot,re,At.data);else if(S.isFramebufferTexture){if(Ee)if(ce)e.texStorage2D(i.TEXTURE_2D,Nt,ae,At.width,At.height);else{let ht=At.width,Mt=At.height;for(let Bt=0;Bt<Nt;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,ae,ht,Mt,0,Ot,re,null),ht>>=1,Mt>>=1}}else if(pe.length>0){if(ce&&Ee){const ht=bt(pe[0]);e.texStorage2D(i.TEXTURE_2D,Nt,ae,ht.width,ht.height)}for(let ht=0,Mt=pe.length;ht<Mt;ht++)Ht=pe[ht],ce?q&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,Ot,re,Ht):e.texImage2D(i.TEXTURE_2D,ht,ae,Ot,re,Ht);S.generateMipmaps=!1}else if(ce){if(Ee){const ht=bt(At);e.texStorage2D(i.TEXTURE_2D,Nt,ae,ht.width,ht.height)}q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ot,re,At)}else e.texImage2D(i.TEXTURE_2D,0,ae,Ot,re,At);p(S)&&m(nt),It.__version=st.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function it(I,S,Y){if(S.image.length!==6)return;const nt=se(I,S),ut=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+Y);const st=n.get(ut);if(ut.version!==st.__version||nt===!0){e.activeTexture(i.TEXTURE0+Y);const It=Te.getPrimaries(Te.workingColorSpace),Tt=S.colorSpace===fi?null:Te.getPrimaries(S.colorSpace),Rt=S.colorSpace===fi||It===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);const ge=S.isCompressedTexture||S.image[0].isCompressedTexture,At=S.image[0]&&S.image[0].isDataTexture,Ot=[];for(let Mt=0;Mt<6;Mt++)!ge&&!At?Ot[Mt]=x(S.image[Mt],!0,s.maxCubemapSize):Ot[Mt]=At?S.image[Mt].image:S.image[Mt],Ot[Mt]=Vt(S,Ot[Mt]);const re=Ot[0],ae=o.convert(S.format,S.colorSpace),Ht=o.convert(S.type),pe=M(S.internalFormat,ae,Ht,S.colorSpace),ce=S.isVideoTexture!==!0,Ee=st.__version===void 0||nt===!0,q=ut.dataReady;let Nt=P(S,re);Ft(i.TEXTURE_CUBE_MAP,S);let ht;if(ge){ce&&Ee&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Nt,pe,re.width,re.height);for(let Mt=0;Mt<6;Mt++){ht=Ot[Mt].mipmaps;for(let Bt=0;Bt<ht.length;Bt++){const O=ht[Bt];S.format!==Un?ae!==null?ce?q&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Bt,0,0,O.width,O.height,ae,O.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Bt,pe,O.width,O.height,0,O.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Bt,0,0,O.width,O.height,ae,Ht,O.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Bt,pe,O.width,O.height,0,ae,Ht,O.data)}}}else{if(ht=S.mipmaps,ce&&Ee){ht.length>0&&Nt++;const Mt=bt(Ot[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Nt,pe,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(At){ce?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,Ot[Mt].width,Ot[Mt].height,ae,Ht,Ot[Mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,pe,Ot[Mt].width,Ot[Mt].height,0,ae,Ht,Ot[Mt].data);for(let Bt=0;Bt<ht.length;Bt++){const Q=ht[Bt].image[Mt].image;ce?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Bt+1,0,0,Q.width,Q.height,ae,Ht,Q.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Bt+1,pe,Q.width,Q.height,0,ae,Ht,Q.data)}}else{ce?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,ae,Ht,Ot[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,pe,ae,Ht,Ot[Mt]);for(let Bt=0;Bt<ht.length;Bt++){const O=ht[Bt];ce?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Bt+1,0,0,ae,Ht,O.image[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Bt+1,pe,ae,Ht,O.image[Mt])}}}p(S)&&m(i.TEXTURE_CUBE_MAP),st.__version=ut.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function ft(I,S,Y,nt,ut,st){const It=o.convert(Y.format,Y.colorSpace),Tt=o.convert(Y.type),Rt=M(Y.internalFormat,It,Tt,Y.colorSpace),ge=n.get(S),At=n.get(Y);if(At.__renderTarget=S,!ge.__hasExternalTextures){const Ot=Math.max(1,S.width>>st),re=Math.max(1,S.height>>st);ut===i.TEXTURE_3D||ut===i.TEXTURE_2D_ARRAY?e.texImage3D(ut,st,Rt,Ot,re,S.depth,0,It,Tt,null):e.texImage2D(ut,st,Rt,Ot,re,0,It,Tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Pt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,ut,At.__webglTexture,0,lt(S)):(ut===i.TEXTURE_2D||ut>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,ut,At.__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(I,S,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,I),S.depthBuffer){const nt=S.depthTexture,ut=nt&&nt.isDepthTexture?nt.type:null,st=_(S.stencilBuffer,ut),It=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=lt(S);Pt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt,st,S.width,S.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,st,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,st,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,I)}else{const nt=S.textures;for(let ut=0;ut<nt.length;ut++){const st=nt[ut],It=o.convert(st.format,st.colorSpace),Tt=o.convert(st.type),Rt=M(st.internalFormat,It,Tt,st.colorSpace),ge=lt(S);Y&&Pt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,Rt,S.width,S.height):Pt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge,Rt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function at(I,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const nt=n.get(S.depthTexture);nt.__renderTarget=S,(!nt.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),U(S.depthTexture,0);const ut=nt.__webglTexture,st=lt(S);if(S.depthTexture.format===Ms)Pt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0);else if(S.depthTexture.format===Is)Pt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function _t(I){const S=n.get(I),Y=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){const nt=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),nt){const ut=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,nt.removeEventListener("dispose",ut)};nt.addEventListener("dispose",ut),S.__depthDisposeCallback=ut}S.__boundDepthTexture=nt}if(I.depthTexture&&!S.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");at(S.__webglFramebuffer,I)}else if(Y){S.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[nt]),S.__webglDepthbuffer[nt]===void 0)S.__webglDepthbuffer[nt]=i.createRenderbuffer(),mt(S.__webglDepthbuffer[nt],I,!1);else{const ut=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=S.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,st)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),mt(S.__webglDepthbuffer,I,!1);else{const nt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,ut)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(I,S,Y){const nt=n.get(I);S!==void 0&&ft(nt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&_t(I)}function Dt(I){const S=I.texture,Y=n.get(I),nt=n.get(S);I.addEventListener("dispose",C);const ut=I.textures,st=I.isWebGLCubeRenderTarget===!0,It=ut.length>1;if(It||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=S.version,r.memory.textures++),st){Y.__webglFramebuffer=[];for(let Tt=0;Tt<6;Tt++)if(S.mipmaps&&S.mipmaps.length>0){Y.__webglFramebuffer[Tt]=[];for(let Rt=0;Rt<S.mipmaps.length;Rt++)Y.__webglFramebuffer[Tt][Rt]=i.createFramebuffer()}else Y.__webglFramebuffer[Tt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Tt=0;Tt<S.mipmaps.length;Tt++)Y.__webglFramebuffer[Tt]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(It)for(let Tt=0,Rt=ut.length;Tt<Rt;Tt++){const ge=n.get(ut[Tt]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),r.memory.textures++)}if(I.samples>0&&Pt(I)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Tt=0;Tt<ut.length;Tt++){const Rt=ut[Tt];Y.__webglColorRenderbuffer[Tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[Tt]);const ge=o.convert(Rt.format,Rt.colorSpace),At=o.convert(Rt.type),Ot=M(Rt.internalFormat,ge,At,Rt.colorSpace,I.isXRRenderTarget===!0),re=lt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,re,Ot,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,Y.__webglColorRenderbuffer[Tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),mt(Y.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(st){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),Ft(i.TEXTURE_CUBE_MAP,S);for(let Tt=0;Tt<6;Tt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Rt=0;Rt<S.mipmaps.length;Rt++)ft(Y.__webglFramebuffer[Tt][Rt],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Rt);else ft(Y.__webglFramebuffer[Tt],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0);p(S)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let Tt=0,Rt=ut.length;Tt<Rt;Tt++){const ge=ut[Tt],At=n.get(ge);e.bindTexture(i.TEXTURE_2D,At.__webglTexture),Ft(i.TEXTURE_2D,ge),ft(Y.__webglFramebuffer,I,ge,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,0),p(ge)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let Tt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Tt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Tt,nt.__webglTexture),Ft(Tt,S),S.mipmaps&&S.mipmaps.length>0)for(let Rt=0;Rt<S.mipmaps.length;Rt++)ft(Y.__webglFramebuffer[Rt],I,S,i.COLOR_ATTACHMENT0,Tt,Rt);else ft(Y.__webglFramebuffer,I,S,i.COLOR_ATTACHMENT0,Tt,0);p(S)&&m(Tt),e.unbindTexture()}I.depthBuffer&&_t(I)}function H(I){const S=I.textures;for(let Y=0,nt=S.length;Y<nt;Y++){const ut=S[Y];if(p(ut)){const st=v(I),It=n.get(ut).__webglTexture;e.bindTexture(st,It),m(st),e.unbindTexture()}}}const $=[],L=[];function yt(I){if(I.samples>0){if(Pt(I)===!1){const S=I.textures,Y=I.width,nt=I.height;let ut=i.COLOR_BUFFER_BIT;const st=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(I),Tt=S.length>1;if(Tt)for(let Rt=0;Rt<S.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Rt=0;Rt<S.length;Rt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ut|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ut|=i.STENCIL_BUFFER_BIT)),Tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[Rt]);const ge=n.get(S[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ge,0)}i.blitFramebuffer(0,0,Y,nt,0,0,Y,nt,ut,i.NEAREST),c===!0&&($.length=0,L.length=0,$.push(i.COLOR_ATTACHMENT0+Rt),I.depthBuffer&&I.resolveDepthBuffer===!1&&($.push(st),L.push(st),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Tt)for(let Rt=0;Rt<S.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,It.__webglColorRenderbuffer[Rt]);const ge=n.get(S[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,ge,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){const S=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function lt(I){return Math.min(s.maxSamples,I.samples)}function Pt(I){const S=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function vt(I){const S=r.render.frame;h.get(I)!==S&&(h.set(I,S),I.update())}function Vt(I,S){const Y=I.colorSpace,nt=I.format,ut=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Y!==Us&&Y!==fi&&(Te.getTransfer(Y)===Ie?(nt!==Un||ut!==oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),S}function bt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=D,this.setTexture2D=U,this.setTexture2DArray=B,this.setTexture3D=Z,this.setTextureCube=F,this.rebindTextures=gt,this.setupRenderTarget=Dt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=_t,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=Pt}function Qm(i,t){function e(n,s=fi){let o;const r=Te.getTransfer(s);if(n===oi)return i.UNSIGNED_BYTE;if(n===hc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ch)return i.BYTE;if(n===lh)return i.SHORT;if(n===ao)return i.UNSIGNED_SHORT;if(n===lc)return i.INT;if(n===Hi)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===po)return i.HALF_FLOAT;if(n===uh)return i.ALPHA;if(n===dh)return i.RGB;if(n===Un)return i.RGBA;if(n===fh)return i.LUMINANCE;if(n===ph)return i.LUMINANCE_ALPHA;if(n===Ms)return i.DEPTH_COMPONENT;if(n===Is)return i.DEPTH_STENCIL;if(n===dc)return i.RED;if(n===fc)return i.RED_INTEGER;if(n===mh)return i.RG;if(n===pc)return i.RG_INTEGER;if(n===mc)return i.RGBA_INTEGER;if(n===jo||n===$o||n===Qo||n===tr)if(r===Ie)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===jo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$o)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===tr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===jo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$o)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===tr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ya||n===Sa||n===Ea||n===ba)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===ya)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sa)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ea)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ba)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ta||n===Aa||n===Ca)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Ta||n===Aa)return r===Ie?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Ca)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ra||n===Pa||n===Ia||n===La||n===Da||n===za||n===Ua||n===Na||n===Oa||n===Fa||n===Ba||n===ka||n===Ha||n===Ga)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Ra)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pa)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ia)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===La)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Da)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===za)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ua)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Na)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oa)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fa)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ba)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ka)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ha)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ga)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===er||n===Va||n===Wa)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===er)return r===Ie?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Va)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wa)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gh||n===Xa||n===Ya||n===qa)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===er)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Xa)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ya)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qa)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class tg extends _n{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class xe extends He{constructor(){super(),this.isGroup=!0,this.type="Group"}}const eg={type:"move"};class jr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const x of t.hand.values()){const p=e.getJointPose(x,n),m=this._getHandJoint(l,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(eg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new xe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const ng=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ig=`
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

}`;class sg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new cn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Si({vertexShader:ng,fragmentShader:ig,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new E(new Xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class og extends Ns{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null;const x=new sg,p=e.getContextAttributes();let m=null,v=null;const M=[],_=[],P=new dt;let A=null;const C=new _n;C.viewport=new ze;const R=new _n;R.viewport=new ze;const y=[C,R],w=new tg;let b=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let it=M[tt];return it===void 0&&(it=new jr,M[tt]=it),it.getTargetRaySpace()},this.getControllerGrip=function(tt){let it=M[tt];return it===void 0&&(it=new jr,M[tt]=it),it.getGripSpace()},this.getHand=function(tt){let it=M[tt];return it===void 0&&(it=new jr,M[tt]=it),it.getHandSpace()};function z(tt){const it=_.indexOf(tt.inputSource);if(it===-1)return;const ft=M[it];ft!==void 0&&(ft.update(tt.inputSource,tt.frame,l||r),ft.dispatchEvent({type:tt.type,data:tt.inputSource}))}function N(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",U);for(let tt=0;tt<M.length;tt++){const it=_[tt];it!==null&&(_[tt]=null,M[tt].disconnect(it))}b=null,D=null,x.reset(),t.setRenderTarget(m),f=null,d=null,u=null,s=null,v=null,se.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){o=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(tt){l=tt},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",N),s.addEventListener("inputsourceschange",U),p.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){const it={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Gi(f.framebufferWidth,f.framebufferHeight,{format:Un,type:oi,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let it=null,ft=null,mt=null;p.depth&&(mt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=p.stencil?Is:Ms,ft=p.stencil?Ps:Hi);const at={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:o};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(at),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Gi(d.textureWidth,d.textureHeight,{format:Un,type:oi,depthTexture:new Ih(d.textureWidth,d.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),se.setContext(s),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function U(tt){for(let it=0;it<tt.removed.length;it++){const ft=tt.removed[it],mt=_.indexOf(ft);mt>=0&&(_[mt]=null,M[mt].disconnect(ft))}for(let it=0;it<tt.added.length;it++){const ft=tt.added[it];let mt=_.indexOf(ft);if(mt===-1){for(let _t=0;_t<M.length;_t++)if(_t>=_.length){_.push(ft),mt=_t;break}else if(_[_t]===null){_[_t]=ft,mt=_t;break}if(mt===-1)break}const at=M[mt];at&&at.connect(ft)}}const B=new G,Z=new G;function F(tt,it,ft){B.setFromMatrixPosition(it.matrixWorld),Z.setFromMatrixPosition(ft.matrixWorld);const mt=B.distanceTo(Z),at=it.projectionMatrix.elements,_t=ft.projectionMatrix.elements,gt=at[14]/(at[10]-1),Dt=at[14]/(at[10]+1),H=(at[9]+1)/at[5],$=(at[9]-1)/at[5],L=(at[8]-1)/at[0],yt=(_t[8]+1)/_t[0],lt=gt*L,Pt=gt*yt,vt=mt/(-L+yt),Vt=vt*-L;if(it.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(Vt),tt.translateZ(vt),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),at[10]===-1)tt.projectionMatrix.copy(it.projectionMatrix),tt.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{const bt=gt+vt,I=Dt+vt,S=lt-Vt,Y=Pt+(mt-Vt),nt=H*Dt/I*bt,ut=$*Dt/I*bt;tt.projectionMatrix.makePerspective(S,Y,nt,ut,bt,I),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function rt(tt,it){it===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(it.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let it=tt.near,ft=tt.far;x.texture!==null&&(x.depthNear>0&&(it=x.depthNear),x.depthFar>0&&(ft=x.depthFar)),w.near=R.near=C.near=it,w.far=R.far=C.far=ft,(b!==w.near||D!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),b=w.near,D=w.far),C.layers.mask=tt.layers.mask|2,R.layers.mask=tt.layers.mask|4,w.layers.mask=C.layers.mask|R.layers.mask;const mt=tt.parent,at=w.cameras;rt(w,mt);for(let _t=0;_t<at.length;_t++)rt(at[_t],mt);at.length===2?F(w,C,R):w.projectionMatrix.copy(C.projectionMatrix),pt(tt,w,mt)};function pt(tt,it,ft){ft===null?tt.matrix.copy(it.matrixWorld):(tt.matrix.copy(ft.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(it.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(it.projectionMatrix),tt.projectionMatrixInverse.copy(it.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Ja*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(tt){c=tt,d!==null&&(d.fixedFoveation=tt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=tt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(w)};let Ct=null;function Ft(tt,it){if(h=it.getViewerPose(l||r),g=it,h!==null){const ft=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let mt=!1;ft.length!==w.cameras.length&&(w.cameras.length=0,mt=!0);for(let _t=0;_t<ft.length;_t++){const gt=ft[_t];let Dt=null;if(f!==null)Dt=f.getViewport(gt);else{const $=u.getViewSubImage(d,gt);Dt=$.viewport,_t===0&&(t.setRenderTargetTextures(v,$.colorTexture,d.ignoreDepthValues?void 0:$.depthStencilTexture),t.setRenderTarget(v))}let H=y[_t];H===void 0&&(H=new _n,H.layers.enable(_t),H.viewport=new ze,y[_t]=H),H.matrix.fromArray(gt.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(gt.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),_t===0&&(w.matrix.copy(H.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),mt===!0&&w.cameras.push(H)}const at=s.enabledFeatures;if(at&&at.includes("depth-sensing")){const _t=u.getDepthInformation(ft[0]);_t&&_t.isValid&&_t.texture&&x.init(t,_t,s.renderState)}}for(let ft=0;ft<M.length;ft++){const mt=_[ft],at=M[ft];mt!==null&&at!==void 0&&at.update(mt,it,l||r)}Ct&&Ct(tt,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),g=null}const se=new Rh;se.setAnimationLoop(Ft),this.setAnimationLoop=function(tt){Ct=tt},this.dispose=function(){}}}const Di=new Wn,rg=new Re;function ag(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Th(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,M,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(p,m):m.isMeshToonMaterial?(o(p,m),u(p,m)):m.isMeshPhongMaterial?(o(p,m),h(p,m)):m.isMeshStandardMaterial?(o(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,_)):m.isMeshMatcapMaterial?(o(p,m),g(p,m)):m.isMeshDepthMaterial?o(p,m):m.isMeshDistanceMaterial?(o(p,m),x(p,m)):m.isMeshNormalMaterial?o(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,v,M):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===$e&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===$e&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const v=t.get(m),M=v.envMap,_=v.envMapRotation;M&&(p.envMap.value=M,Di.copy(_),Di.x*=-1,Di.y*=-1,Di.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),p.envMapRotation.value.setFromMatrix4(rg.makeRotationFromEuler(Di)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,v,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=M*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===$e&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){const v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function cg(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,M){const _=M.program;n.uniformBlockBinding(v,_)}function l(v,M){let _=s[v.id];_===void 0&&(g(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",p));const P=M.program;n.updateUBOMapping(v,P);const A=t.render.frame;o[v.id]!==A&&(d(v),o[v.id]=A)}function h(v){const M=u();v.__bindingPointIndex=M;const _=i.createBuffer(),P=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,P,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function u(){for(let v=0;v<a;v++)if(r.indexOf(v)===-1)return r.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const M=s[v.id],_=v.uniforms,P=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let A=0,C=_.length;A<C;A++){const R=Array.isArray(_[A])?_[A]:[_[A]];for(let y=0,w=R.length;y<w;y++){const b=R[y];if(f(b,A,y,P)===!0){const D=b.__offset,z=Array.isArray(b.value)?b.value:[b.value];let N=0;for(let U=0;U<z.length;U++){const B=z[U],Z=x(B);typeof B=="number"||typeof B=="boolean"?(b.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,D+N,b.__data)):B.isMatrix3?(b.__data[0]=B.elements[0],b.__data[1]=B.elements[1],b.__data[2]=B.elements[2],b.__data[3]=0,b.__data[4]=B.elements[3],b.__data[5]=B.elements[4],b.__data[6]=B.elements[5],b.__data[7]=0,b.__data[8]=B.elements[6],b.__data[9]=B.elements[7],b.__data[10]=B.elements[8],b.__data[11]=0):(B.toArray(b.__data,N),N+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,b.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,M,_,P){const A=v.value,C=M+"_"+_;if(P[C]===void 0)return typeof A=="number"||typeof A=="boolean"?P[C]=A:P[C]=A.clone(),!0;{const R=P[C];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return P[C]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function g(v){const M=v.uniforms;let _=0;const P=16;for(let C=0,R=M.length;C<R;C++){const y=Array.isArray(M[C])?M[C]:[M[C]];for(let w=0,b=y.length;w<b;w++){const D=y[w],z=Array.isArray(D.value)?D.value:[D.value];for(let N=0,U=z.length;N<U;N++){const B=z[N],Z=x(B),F=_%P,rt=F%Z.boundary,pt=F+rt;_+=rt,pt!==0&&P-pt<Z.storage&&(_+=P-pt),D.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=Z.storage}}}const A=_%P;return A>0&&(_+=P-A),v.__size=_,v.__cache={},this}function x(v){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function p(v){const M=v.target;M.removeEventListener("dispose",p);const _=r.indexOf(M.__bindingPointIndex);r.splice(_,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete o[M.id]}function m(){for(const v in s)i.deleteBuffer(s[v]);r=[],s={},o={}}return{bind:c,update:l,dispose:m}}class lg{constructor(t={}){const{canvas:e=Ku(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),x=new Int32Array(4);let p=null,m=null;const v=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ce,this.toneMapping=gi,this.toneMappingExposure=1;const _=this;let P=!1,A=0,C=0,R=null,y=-1,w=null;const b=new ze,D=new ze;let z=null;const N=new me(0);let U=0,B=e.width,Z=e.height,F=1,rt=null,pt=null;const Ct=new ze(0,0,B,Z),Ft=new ze(0,0,B,Z);let se=!1;const tt=new xc;let it=!1,ft=!1;const mt=new Re,at=new Re,_t=new G,gt=new ze,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let H=!1;function $(){return R===null?F:1}let L=n;function yt(T,V){return e.getContext(T,V)}try{const T={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${cc}`),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",O,!1),L===null){const V="webgl2";if(L=yt(V,T),L===null)throw yt(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let lt,Pt,vt,Vt,bt,I,S,Y,nt,ut,st,It,Tt,Rt,ge,At,Ot,re,ae,Ht,pe,ce,Ee,q;function Nt(){lt=new p0(L),lt.init(),ce=new Qm(L,lt),Pt=new c0(L,lt,t,ce),vt=new Km(L,lt),Pt.reverseDepthBuffer&&d&&vt.buffers.depth.setReversed(!0),Vt=new x0(L),bt=new Um,I=new $m(L,lt,vt,bt,Pt,ce,Vt),S=new h0(_),Y=new f0(_),nt=new Sd(L),Ee=new r0(L,nt),ut=new m0(L,nt,Vt,Ee),st=new v0(L,ut,nt,Vt),ae=new _0(L,Pt,I),At=new l0(bt),It=new zm(_,S,Y,lt,Pt,Ee,At),Tt=new ag(_,bt),Rt=new Om,ge=new Vm(lt),re=new o0(_,S,Y,vt,st,f,c),Ot=new Zm(_,st,Pt),q=new cg(L,Vt,Pt,vt),Ht=new a0(L,lt,Vt),pe=new g0(L,lt,Vt),Vt.programs=It.programs,_.capabilities=Pt,_.extensions=lt,_.properties=bt,_.renderLists=Rt,_.shadowMap=Ot,_.state=vt,_.info=Vt}Nt();const ht=new og(_,L);this.xr=ht,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const T=lt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=lt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(T){T!==void 0&&(F=T,this.setSize(B,Z,!1))},this.getSize=function(T){return T.set(B,Z)},this.setSize=function(T,V,J=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=T,Z=V,e.width=Math.floor(T*F),e.height=Math.floor(V*F),J===!0&&(e.style.width=T+"px",e.style.height=V+"px"),this.setViewport(0,0,T,V)},this.getDrawingBufferSize=function(T){return T.set(B*F,Z*F).floor()},this.setDrawingBufferSize=function(T,V,J){B=T,Z=V,F=J,e.width=Math.floor(T*J),e.height=Math.floor(V*J),this.setViewport(0,0,T,V)},this.getCurrentViewport=function(T){return T.copy(b)},this.getViewport=function(T){return T.copy(Ct)},this.setViewport=function(T,V,J,j){T.isVector4?Ct.set(T.x,T.y,T.z,T.w):Ct.set(T,V,J,j),vt.viewport(b.copy(Ct).multiplyScalar(F).round())},this.getScissor=function(T){return T.copy(Ft)},this.setScissor=function(T,V,J,j){T.isVector4?Ft.set(T.x,T.y,T.z,T.w):Ft.set(T,V,J,j),vt.scissor(D.copy(Ft).multiplyScalar(F).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(T){vt.setScissorTest(se=T)},this.setOpaqueSort=function(T){rt=T},this.setTransparentSort=function(T){pt=T},this.getClearColor=function(T){return T.copy(re.getClearColor())},this.setClearColor=function(){re.setClearColor.apply(re,arguments)},this.getClearAlpha=function(){return re.getClearAlpha()},this.setClearAlpha=function(){re.setClearAlpha.apply(re,arguments)},this.clear=function(T=!0,V=!0,J=!0){let j=0;if(T){let W=!1;if(R!==null){const wt=R.texture.format;W=wt===mc||wt===pc||wt===fc}if(W){const wt=R.texture.type,Ut=wt===oi||wt===Hi||wt===ao||wt===Ps||wt===hc||wt===uc,jt=re.getClearColor(),Xt=re.getClearAlpha(),qt=jt.r,oe=jt.g,Wt=jt.b;Ut?(g[0]=qt,g[1]=oe,g[2]=Wt,g[3]=Xt,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=qt,x[1]=oe,x[2]=Wt,x[3]=Xt,L.clearBufferiv(L.COLOR,0,x))}else j|=L.COLOR_BUFFER_BIT}V&&(j|=L.DEPTH_BUFFER_BIT),J&&(j|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",O,!1),Rt.dispose(),ge.dispose(),bt.dispose(),S.dispose(),Y.dispose(),st.dispose(),Ee.dispose(),q.dispose(),It.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",ue),ht.removeEventListener("sessionend",Jt),Zt.stop()};function Mt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Bt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const T=Vt.autoReset,V=Ot.enabled,J=Ot.autoUpdate,j=Ot.needsUpdate,W=Ot.type;Nt(),Vt.autoReset=T,Ot.enabled=V,Ot.autoUpdate=J,Ot.needsUpdate=j,Ot.type=W}function O(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Q(T){const V=T.target;V.removeEventListener("dispose",Q),et(V)}function et(T){ot(T),bt.remove(T)}function ot(T){const V=bt.get(T).programs;V!==void 0&&(V.forEach(function(J){It.releaseProgram(J)}),T.isShaderMaterial&&It.releaseShaderCache(T))}this.renderBufferDirect=function(T,V,J,j,W,wt){V===null&&(V=Dt);const Ut=W.isMesh&&W.matrixWorld.determinant()<0,jt=de(T,V,J,j,W);vt.setMaterial(j,Ut);let Xt=J.index,qt=1;if(j.wireframe===!0){if(Xt=ut.getWireframeAttribute(J),Xt===void 0)return;qt=2}const oe=J.drawRange,Wt=J.attributes.position;let fe=oe.start*qt,ye=(oe.start+oe.count)*qt;wt!==null&&(fe=Math.max(fe,wt.start*qt),ye=Math.min(ye,(wt.start+wt.count)*qt)),Xt!==null?(fe=Math.max(fe,0),ye=Math.min(ye,Xt.count)):Wt!=null&&(fe=Math.max(fe,0),ye=Math.min(ye,Wt.count));const ve=ye-fe;if(ve<0||ve===1/0)return;Ee.setup(W,j,jt,J,Xt);let Ue,he=Ht;if(Xt!==null&&(Ue=nt.get(Xt),he=pe,he.setIndex(Ue)),W.isMesh)j.wireframe===!0?(vt.setLineWidth(j.wireframeLinewidth*$()),he.setMode(L.LINES)):he.setMode(L.TRIANGLES);else if(W.isLine){let ne=j.linewidth;ne===void 0&&(ne=1),vt.setLineWidth(ne*$()),W.isLineSegments?he.setMode(L.LINES):W.isLineLoop?he.setMode(L.LINE_LOOP):he.setMode(L.LINE_STRIP)}else W.isPoints?he.setMode(L.POINTS):W.isSprite&&he.setMode(L.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)he.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))he.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const ne=W._multiDrawStarts,mn=W._multiDrawCounts,be=W._multiDrawCount,dn=Xt?nt.get(Xt).bytesPerElement:1,Je=bt.get(j).currentProgram.getUniforms();for(let Be=0;Be<be;Be++)Je.setValue(L,"_gl_DrawID",Be),he.render(ne[Be]/dn,mn[Be])}else if(W.isInstancedMesh)he.renderInstances(fe,ve,W.count);else if(J.isInstancedBufferGeometry){const ne=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,mn=Math.min(J.instanceCount,ne);he.renderInstances(fe,ve,mn)}else he.render(fe,ve)};function ct(T,V,J){T.transparent===!0&&T.side===Ae&&T.forceSinglePass===!1?(T.side=$e,T.needsUpdate=!0,zt(T,V,J),T.side=yi,T.needsUpdate=!0,zt(T,V,J),T.side=Ae):zt(T,V,J)}this.compile=function(T,V,J=null){J===null&&(J=T),m=ge.get(J),m.init(V),M.push(m),J.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),T!==J&&T.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),m.setupLights();const j=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const wt=W.material;if(wt)if(Array.isArray(wt))for(let Ut=0;Ut<wt.length;Ut++){const jt=wt[Ut];ct(jt,J,W),j.add(jt)}else ct(wt,J,W),j.add(wt)}),M.pop(),m=null,j},this.compileAsync=function(T,V,J=null){const j=this.compile(T,V,J);return new Promise(W=>{function wt(){if(j.forEach(function(Ut){bt.get(Ut).currentProgram.isReady()&&j.delete(Ut)}),j.size===0){W(T);return}setTimeout(wt,10)}lt.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let St=null;function ee(T){St&&St(T)}function ue(){Zt.stop()}function Jt(){Zt.start()}const Zt=new Rh;Zt.setAnimationLoop(ee),typeof self<"u"&&Zt.setContext(self),this.setAnimationLoop=function(T){St=T,ht.setAnimationLoop(T),T===null?Zt.stop():Zt.start()},ht.addEventListener("sessionstart",ue),ht.addEventListener("sessionend",Jt),this.render=function(T,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(V),V=ht.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,V,R),m=ge.get(T,M.length),m.init(V),M.push(m),at.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),tt.setFromProjectionMatrix(at),ft=this.localClippingEnabled,it=At.init(this.clippingPlanes,ft),p=Rt.get(T,v.length),p.init(),v.push(p),ht.enabled===!0&&ht.isPresenting===!0){const wt=_.xr.getDepthSensingMesh();wt!==null&&te(wt,V,-1/0,_.sortObjects)}te(T,V,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(rt,pt),H=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,H&&re.addToRenderList(p,T),this.info.render.frame++,it===!0&&At.beginShadows();const J=m.state.shadowsArray;Ot.render(J,T,V),it===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=p.opaque,W=p.transmissive;if(m.setupLights(),V.isArrayCamera){const wt=V.cameras;if(W.length>0)for(let Ut=0,jt=wt.length;Ut<jt;Ut++){const Xt=wt[Ut];xt(j,W,T,Xt)}H&&re.render(T);for(let Ut=0,jt=wt.length;Ut<jt;Ut++){const Xt=wt[Ut];ie(p,T,Xt,Xt.viewport)}}else W.length>0&&xt(j,W,T,V),H&&re.render(T),ie(p,T,V);R!==null&&(I.updateMultisampleRenderTarget(R),I.updateRenderTargetMipmap(R)),T.isScene===!0&&T.onAfterRender(_,T,V),Ee.resetDefaultState(),y=-1,w=null,M.pop(),M.length>0?(m=M[M.length-1],it===!0&&At.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?p=v[v.length-1]:p=null};function te(T,V,J,j){if(T.visible===!1)return;if(T.layers.test(V.layers)){if(T.isGroup)J=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(V);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||tt.intersectsSprite(T)){j&&gt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(at);const Ut=st.update(T),jt=T.material;jt.visible&&p.push(T,Ut,jt,J,gt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||tt.intersectsObject(T))){const Ut=st.update(T),jt=T.material;if(j&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),gt.copy(T.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),gt.copy(Ut.boundingSphere.center)),gt.applyMatrix4(T.matrixWorld).applyMatrix4(at)),Array.isArray(jt)){const Xt=Ut.groups;for(let qt=0,oe=Xt.length;qt<oe;qt++){const Wt=Xt[qt],fe=jt[Wt.materialIndex];fe&&fe.visible&&p.push(T,Ut,fe,J,gt.z,Wt)}}else jt.visible&&p.push(T,Ut,jt,J,gt.z,null)}}const wt=T.children;for(let Ut=0,jt=wt.length;Ut<jt;Ut++)te(wt[Ut],V,J,j)}function ie(T,V,J,j){const W=T.opaque,wt=T.transmissive,Ut=T.transparent;m.setupLightsView(J),it===!0&&At.setGlobalState(_.clippingPlanes,J),j&&vt.viewport(b.copy(j)),W.length>0&&K(W,V,J),wt.length>0&&K(wt,V,J),Ut.length>0&&K(Ut,V,J),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function xt(T,V,J,j){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[j.id]===void 0&&(m.state.transmissionRenderTarget[j.id]=new Gi(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?po:oi,minFilter:Bi,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Te.workingColorSpace}));const wt=m.state.transmissionRenderTarget[j.id],Ut=j.viewport||b;wt.setSize(Ut.z,Ut.w);const jt=_.getRenderTarget();_.setRenderTarget(wt),_.getClearColor(N),U=_.getClearAlpha(),U<1&&_.setClearColor(16777215,.5),_.clear(),H&&re.render(J);const Xt=_.toneMapping;_.toneMapping=gi;const qt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),m.setupLightsView(j),it===!0&&At.setGlobalState(_.clippingPlanes,j),K(T,J,j),I.updateMultisampleRenderTarget(wt),I.updateRenderTargetMipmap(wt),lt.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let Wt=0,fe=V.length;Wt<fe;Wt++){const ye=V[Wt],ve=ye.object,Ue=ye.geometry,he=ye.material,ne=ye.group;if(he.side===Ae&&ve.layers.test(j.layers)){const mn=he.side;he.side=$e,he.needsUpdate=!0,Et(ve,J,j,Ue,he,ne),he.side=mn,he.needsUpdate=!0,oe=!0}}oe===!0&&(I.updateMultisampleRenderTarget(wt),I.updateRenderTargetMipmap(wt))}_.setRenderTarget(jt),_.setClearColor(N,U),qt!==void 0&&(j.viewport=qt),_.toneMapping=Xt}function K(T,V,J){const j=V.isScene===!0?V.overrideMaterial:null;for(let W=0,wt=T.length;W<wt;W++){const Ut=T[W],jt=Ut.object,Xt=Ut.geometry,qt=j===null?Ut.material:j,oe=Ut.group;jt.layers.test(J.layers)&&Et(jt,V,J,Xt,qt,oe)}}function Et(T,V,J,j,W,wt){T.onBeforeRender(_,V,J,j,W,wt),T.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(_,V,J,j,T,wt),W.transparent===!0&&W.side===Ae&&W.forceSinglePass===!1?(W.side=$e,W.needsUpdate=!0,_.renderBufferDirect(J,V,j,W,T,wt),W.side=yi,W.needsUpdate=!0,_.renderBufferDirect(J,V,j,W,T,wt),W.side=Ae):_.renderBufferDirect(J,V,j,W,T,wt),T.onAfterRender(_,V,J,j,W,wt)}function zt(T,V,J){V.isScene!==!0&&(V=Dt);const j=bt.get(T),W=m.state.lights,wt=m.state.shadowsArray,Ut=W.state.version,jt=It.getParameters(T,W.state,wt,V,J),Xt=It.getProgramCacheKey(jt);let qt=j.programs;j.environment=T.isMeshStandardMaterial?V.environment:null,j.fog=V.fog,j.envMap=(T.isMeshStandardMaterial?Y:S).get(T.envMap||j.environment),j.envMapRotation=j.environment!==null&&T.envMap===null?V.environmentRotation:T.envMapRotation,qt===void 0&&(T.addEventListener("dispose",Q),qt=new Map,j.programs=qt);let oe=qt.get(Xt);if(oe!==void 0){if(j.currentProgram===oe&&j.lightsStateVersion===Ut)return Kt(T,jt),oe}else jt.uniforms=It.getUniforms(T),T.onBeforeCompile(jt,_),oe=It.acquireProgram(jt,Xt),qt.set(Xt,oe),j.uniforms=jt.uniforms;const Wt=j.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Wt.clippingPlanes=At.uniform),Kt(T,jt),j.needsLights=$t(T),j.lightsStateVersion=Ut,j.needsLights&&(Wt.ambientLightColor.value=W.state.ambient,Wt.lightProbe.value=W.state.probe,Wt.directionalLights.value=W.state.directional,Wt.directionalLightShadows.value=W.state.directionalShadow,Wt.spotLights.value=W.state.spot,Wt.spotLightShadows.value=W.state.spotShadow,Wt.rectAreaLights.value=W.state.rectArea,Wt.ltc_1.value=W.state.rectAreaLTC1,Wt.ltc_2.value=W.state.rectAreaLTC2,Wt.pointLights.value=W.state.point,Wt.pointLightShadows.value=W.state.pointShadow,Wt.hemisphereLights.value=W.state.hemi,Wt.directionalShadowMap.value=W.state.directionalShadowMap,Wt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Wt.spotShadowMap.value=W.state.spotShadowMap,Wt.spotLightMatrix.value=W.state.spotLightMatrix,Wt.spotLightMap.value=W.state.spotLightMap,Wt.pointShadowMap.value=W.state.pointShadowMap,Wt.pointShadowMatrix.value=W.state.pointShadowMatrix),j.currentProgram=oe,j.uniformsList=null,oe}function Lt(T){if(T.uniformsList===null){const V=T.currentProgram.getUniforms();T.uniformsList=nr.seqWithValue(V.seq,T.uniforms)}return T.uniformsList}function Kt(T,V){const J=bt.get(T);J.outputColorSpace=V.outputColorSpace,J.batching=V.batching,J.batchingColor=V.batchingColor,J.instancing=V.instancing,J.instancingColor=V.instancingColor,J.instancingMorph=V.instancingMorph,J.skinning=V.skinning,J.morphTargets=V.morphTargets,J.morphNormals=V.morphNormals,J.morphColors=V.morphColors,J.morphTargetsCount=V.morphTargetsCount,J.numClippingPlanes=V.numClippingPlanes,J.numIntersection=V.numClipIntersection,J.vertexAlphas=V.vertexAlphas,J.vertexTangents=V.vertexTangents,J.toneMapping=V.toneMapping}function de(T,V,J,j,W){V.isScene!==!0&&(V=Dt),I.resetTextureUnits();const wt=V.fog,Ut=j.isMeshStandardMaterial?V.environment:null,jt=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Us,Xt=(j.isMeshStandardMaterial?Y:S).get(j.envMap||Ut),qt=j.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,oe=!!J.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Wt=!!J.morphAttributes.position,fe=!!J.morphAttributes.normal,ye=!!J.morphAttributes.color;let ve=gi;j.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ve=_.toneMapping);const Ue=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,he=Ue!==void 0?Ue.length:0,ne=bt.get(j),mn=m.state.lights;if(it===!0&&(ft===!0||T!==w)){const Ke=T===w&&j.id===y;At.setState(j,T,Ke)}let be=!1;j.version===ne.__version?(ne.needsLights&&ne.lightsStateVersion!==mn.state.version||ne.outputColorSpace!==jt||W.isBatchedMesh&&ne.batching===!1||!W.isBatchedMesh&&ne.batching===!0||W.isBatchedMesh&&ne.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&ne.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&ne.instancing===!1||!W.isInstancedMesh&&ne.instancing===!0||W.isSkinnedMesh&&ne.skinning===!1||!W.isSkinnedMesh&&ne.skinning===!0||W.isInstancedMesh&&ne.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&ne.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&ne.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&ne.instancingMorph===!1&&W.morphTexture!==null||ne.envMap!==Xt||j.fog===!0&&ne.fog!==wt||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==At.numPlanes||ne.numIntersection!==At.numIntersection)||ne.vertexAlphas!==qt||ne.vertexTangents!==oe||ne.morphTargets!==Wt||ne.morphNormals!==fe||ne.morphColors!==ye||ne.toneMapping!==ve||ne.morphTargetsCount!==he)&&(be=!0):(be=!0,ne.__version=j.version);let dn=ne.currentProgram;be===!0&&(dn=zt(j,V,W));let Je=!1,Be=!1,Ne=!1;const Se=dn.getUniforms(),tn=ne.uniforms;if(vt.useProgram(dn.program)&&(Je=!0,Be=!0,Ne=!0),j.id!==y&&(y=j.id,Be=!0),Je||w!==T){vt.buffers.depth.getReversed()?(mt.copy(T.projectionMatrix),$u(mt),Qu(mt),Se.setValue(L,"projectionMatrix",mt)):Se.setValue(L,"projectionMatrix",T.projectionMatrix),Se.setValue(L,"viewMatrix",T.matrixWorldInverse);const Ge=Se.map.cameraPosition;Ge!==void 0&&Ge.setValue(L,_t.setFromMatrixPosition(T.matrixWorld)),Pt.logarithmicDepthBuffer&&Se.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Se.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),w!==T&&(w=T,Be=!0,Ne=!0)}if(W.isSkinnedMesh){Se.setOptional(L,W,"bindMatrix"),Se.setOptional(L,W,"bindMatrixInverse");const Ke=W.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),Se.setValue(L,"boneTexture",Ke.boneTexture,I))}W.isBatchedMesh&&(Se.setOptional(L,W,"batchingTexture"),Se.setValue(L,"batchingTexture",W._matricesTexture,I),Se.setOptional(L,W,"batchingIdTexture"),Se.setValue(L,"batchingIdTexture",W._indirectTexture,I),Se.setOptional(L,W,"batchingColorTexture"),W._colorsTexture!==null&&Se.setValue(L,"batchingColorTexture",W._colorsTexture,I));const Sn=J.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&ae.update(W,J,dn),(Be||ne.receiveShadow!==W.receiveShadow)&&(ne.receiveShadow=W.receiveShadow,Se.setValue(L,"receiveShadow",W.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(tn.envMap.value=Xt,tn.flipEnvMap.value=Xt.isCubeTexture&&Xt.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&V.environment!==null&&(tn.envMapIntensity.value=V.environmentIntensity),Be&&(Se.setValue(L,"toneMappingExposure",_.toneMappingExposure),ne.needsLights&&Yt(tn,Ne),wt&&j.fog===!0&&Tt.refreshFogUniforms(tn,wt),Tt.refreshMaterialUniforms(tn,j,F,Z,m.state.transmissionRenderTarget[T.id]),nr.upload(L,Lt(ne),tn,I)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(nr.upload(L,Lt(ne),tn,I),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Se.setValue(L,"center",W.center),Se.setValue(L,"modelViewMatrix",W.modelViewMatrix),Se.setValue(L,"normalMatrix",W.normalMatrix),Se.setValue(L,"modelMatrix",W.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const Ke=j.uniformsGroups;for(let Ge=0,Nn=Ke.length;Ge<Nn;Ge++){const Hs=Ke[Ge];q.update(Hs,dn),q.bind(Hs,dn)}}return dn}function Yt(T,V){T.ambientLightColor.needsUpdate=V,T.lightProbe.needsUpdate=V,T.directionalLights.needsUpdate=V,T.directionalLightShadows.needsUpdate=V,T.pointLights.needsUpdate=V,T.pointLightShadows.needsUpdate=V,T.spotLights.needsUpdate=V,T.spotLightShadows.needsUpdate=V,T.rectAreaLights.needsUpdate=V,T.hemisphereLights.needsUpdate=V}function $t(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,V,J){bt.get(T.texture).__webglTexture=V,bt.get(T.depthTexture).__webglTexture=J;const j=bt.get(T);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=J===void 0,j.__autoAllocateDepthBuffer||lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,V){const J=bt.get(T);J.__webglFramebuffer=V,J.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(T,V=0,J=0){R=T,A=V,C=J;let j=!0,W=null,wt=!1,Ut=!1;if(T){const Xt=bt.get(T);if(Xt.__useDefaultFramebuffer!==void 0)vt.bindFramebuffer(L.FRAMEBUFFER,null),j=!1;else if(Xt.__webglFramebuffer===void 0)I.setupRenderTarget(T);else if(Xt.__hasExternalTextures)I.rebindTextures(T,bt.get(T.texture).__webglTexture,bt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Wt=T.depthTexture;if(Xt.__boundDepthTexture!==Wt){if(Wt!==null&&bt.has(Wt)&&(T.width!==Wt.image.width||T.height!==Wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(T)}}const qt=T.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Ut=!0);const oe=bt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(oe[V])?W=oe[V][J]:W=oe[V],wt=!0):T.samples>0&&I.useMultisampledRTT(T)===!1?W=bt.get(T).__webglMultisampledFramebuffer:Array.isArray(oe)?W=oe[J]:W=oe,b.copy(T.viewport),D.copy(T.scissor),z=T.scissorTest}else b.copy(Ct).multiplyScalar(F).floor(),D.copy(Ft).multiplyScalar(F).floor(),z=se;if(vt.bindFramebuffer(L.FRAMEBUFFER,W)&&j&&vt.drawBuffers(T,W),vt.viewport(b),vt.scissor(D),vt.setScissorTest(z),wt){const Xt=bt.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+V,Xt.__webglTexture,J)}else if(Ut){const Xt=bt.get(T.texture),qt=V||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Xt.__webglTexture,J||0,qt)}y=-1},this.readRenderTargetPixels=function(T,V,J,j,W,wt,Ut){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let jt=bt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ut!==void 0&&(jt=jt[Ut]),jt){vt.bindFramebuffer(L.FRAMEBUFFER,jt);try{const Xt=T.texture,qt=Xt.format,oe=Xt.type;if(!Pt.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pt.textureTypeReadable(oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=T.width-j&&J>=0&&J<=T.height-W&&L.readPixels(V,J,j,W,ce.convert(qt),ce.convert(oe),wt)}finally{const Xt=R!==null?bt.get(R).__webglFramebuffer:null;vt.bindFramebuffer(L.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(T,V,J,j,W,wt,Ut){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let jt=bt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ut!==void 0&&(jt=jt[Ut]),jt){const Xt=T.texture,qt=Xt.format,oe=Xt.type;if(!Pt.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pt.textureTypeReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=T.width-j&&J>=0&&J<=T.height-W){vt.bindFramebuffer(L.FRAMEBUFFER,jt);const Wt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Wt),L.bufferData(L.PIXEL_PACK_BUFFER,wt.byteLength,L.STREAM_READ),L.readPixels(V,J,j,W,ce.convert(qt),ce.convert(oe),0);const fe=R!==null?bt.get(R).__webglFramebuffer:null;vt.bindFramebuffer(L.FRAMEBUFFER,fe);const ye=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await ju(L,ye,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Wt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,wt),L.deleteBuffer(Wt),L.deleteSync(ye),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,V=null,J=0){T.isTexture!==!0&&(Qs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,T=arguments[1]);const j=Math.pow(2,-J),W=Math.floor(T.image.width*j),wt=Math.floor(T.image.height*j),Ut=V!==null?V.x:0,jt=V!==null?V.y:0;I.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,J,0,0,Ut,jt,W,wt),vt.unbindTexture()},this.copyTextureToTexture=function(T,V,J=null,j=null,W=0){T.isTexture!==!0&&(Qs("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,T=arguments[1],V=arguments[2],W=arguments[3]||0,J=null);let wt,Ut,jt,Xt,qt,oe,Wt,fe,ye;const ve=T.isCompressedTexture?T.mipmaps[W]:T.image;J!==null?(wt=J.max.x-J.min.x,Ut=J.max.y-J.min.y,jt=J.isBox3?J.max.z-J.min.z:1,Xt=J.min.x,qt=J.min.y,oe=J.isBox3?J.min.z:0):(wt=ve.width,Ut=ve.height,jt=ve.depth||1,Xt=0,qt=0,oe=0),j!==null?(Wt=j.x,fe=j.y,ye=j.z):(Wt=0,fe=0,ye=0);const Ue=ce.convert(V.format),he=ce.convert(V.type);let ne;V.isData3DTexture?(I.setTexture3D(V,0),ne=L.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(I.setTexture2DArray(V,0),ne=L.TEXTURE_2D_ARRAY):(I.setTexture2D(V,0),ne=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,V.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,V.unpackAlignment);const mn=L.getParameter(L.UNPACK_ROW_LENGTH),be=L.getParameter(L.UNPACK_IMAGE_HEIGHT),dn=L.getParameter(L.UNPACK_SKIP_PIXELS),Je=L.getParameter(L.UNPACK_SKIP_ROWS),Be=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ve.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ve.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Xt),L.pixelStorei(L.UNPACK_SKIP_ROWS,qt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,oe);const Ne=T.isDataArrayTexture||T.isData3DTexture,Se=V.isDataArrayTexture||V.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const tn=bt.get(T),Sn=bt.get(V),Ke=bt.get(tn.__renderTarget),Ge=bt.get(Sn.__renderTarget);vt.bindFramebuffer(L.READ_FRAMEBUFFER,Ke.__webglFramebuffer),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let Nn=0;Nn<jt;Nn++)Ne&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,bt.get(T).__webglTexture,W,oe+Nn),T.isDepthTexture?(Se&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,bt.get(V).__webglTexture,W,ye+Nn),L.blitFramebuffer(Xt,qt,wt,Ut,Wt,fe,wt,Ut,L.DEPTH_BUFFER_BIT,L.NEAREST)):Se?L.copyTexSubImage3D(ne,W,Wt,fe,ye+Nn,Xt,qt,wt,Ut):L.copyTexSubImage2D(ne,W,Wt,fe,ye+Nn,Xt,qt,wt,Ut);vt.bindFramebuffer(L.READ_FRAMEBUFFER,null),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Se?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(ne,W,Wt,fe,ye,wt,Ut,jt,Ue,he,ve.data):V.isCompressedArrayTexture?L.compressedTexSubImage3D(ne,W,Wt,fe,ye,wt,Ut,jt,Ue,ve.data):L.texSubImage3D(ne,W,Wt,fe,ye,wt,Ut,jt,Ue,he,ve):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,W,Wt,fe,wt,Ut,Ue,he,ve.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,W,Wt,fe,ve.width,ve.height,Ue,ve.data):L.texSubImage2D(L.TEXTURE_2D,W,Wt,fe,wt,Ut,Ue,he,ve);L.pixelStorei(L.UNPACK_ROW_LENGTH,mn),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,be),L.pixelStorei(L.UNPACK_SKIP_PIXELS,dn),L.pixelStorei(L.UNPACK_SKIP_ROWS,Je),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Be),W===0&&V.generateMipmaps&&L.generateMipmap(ne),vt.unbindTexture()},this.copyTextureToTexture3D=function(T,V,J=null,j=null,W=0){return T.isTexture!==!0&&(Qs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,j=arguments[1]||null,T=arguments[2],V=arguments[3],W=arguments[4]||0),Qs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,V,J,j,W)},this.initRenderTarget=function(T){bt.get(T).__webglFramebuffer===void 0&&I.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?I.setTextureCube(T,0):T.isData3DTexture?I.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?I.setTexture2DArray(T,0):I.setTexture2D(T,0),vt.unbindTexture()},this.resetState=function(){A=0,C=0,R=null,vt.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Te._getDrawingBufferColorSpace(t),e.unpackColorSpace=Te._getUnpackColorSpace()}}class fr{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new me(t),this.density=e}clone(){return new fr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Nh extends He{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class hg{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Za,this.updateRanges=[],this.version=0,this.uuid=ii()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ln=new G;class or{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Le(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Bn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Bn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Bn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Bn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),s=Le(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),s=Le(s,this.array),o=Le(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new Qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new or(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Oh extends Os{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new me(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let cs;const Ys=new G,ls=new G,hs=new G,us=new dt,qs=new dt,Fh=new Re,ko=new G,Zs=new G,Ho=new G,Rl=new dt,$r=new dt,Pl=new dt;class ug extends He{constructor(t=new Oh){if(super(),this.isSprite=!0,this.type="Sprite",cs===void 0){cs=new Pe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new hg(e,5);cs.setIndex([0,1,2,0,2,3]),cs.setAttribute("position",new or(n,3,0,!1)),cs.setAttribute("uv",new or(n,2,3,!1))}this.geometry=cs,this.material=t,this.center=new dt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ls.setFromMatrixScale(this.matrixWorld),Fh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),hs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ls.multiplyScalar(-hs.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;Go(ko.set(-.5,-.5,0),hs,r,ls,s,o),Go(Zs.set(.5,-.5,0),hs,r,ls,s,o),Go(Ho.set(.5,.5,0),hs,r,ls,s,o),Rl.set(0,0),$r.set(1,0),Pl.set(1,1);let a=t.ray.intersectTriangle(ko,Zs,Ho,!1,Ys);if(a===null&&(Go(Zs.set(-.5,.5,0),hs,r,ls,s,o),$r.set(0,1),a=t.ray.intersectTriangle(ko,Ho,Zs,!1,Ys),a===null))return;const c=t.ray.origin.distanceTo(Ys);c<t.near||c>t.far||e.push({distance:c,point:Ys.clone(),uv:An.getInterpolation(Ys,ko,Zs,Ho,Rl,$r,Pl,new dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Go(i,t,e,n,s,o){us.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(qs.x=o*us.x-s*us.y,qs.y=s*us.x+o*us.y):qs.copy(us),i.copy(t),i.x+=qs.x,i.y+=qs.y,i.applyMatrix4(Fh)}class dg extends cn{constructor(t=null,e=1,n=1,s,o,r,a,c,l=Mn,h=Mn,u,d){super(null,r,a,c,l,h,s,o,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Il extends Qe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ds=new Re,Ll=new Re,Vo=[],Dl=new Yi,fg=new Re,Js=new E,Ks=new go;class fs extends E{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Il(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,fg)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Yi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ds),Dl.copy(t.boundingBox).applyMatrix4(ds),this.boundingBox.union(Dl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new go),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ds),Ks.copy(t.boundingSphere).applyMatrix4(ds),this.boundingSphere.union(Ks)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Js.geometry=this.geometry,Js.material=this.material,Js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ks.copy(this.boundingSphere),Ks.applyMatrix4(n),t.ray.intersectsSphere(Ks)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,ds),Ll.multiplyMatrices(n,ds),Js.matrixWorld=Ll,Js.raycast(t,Vo);for(let r=0,a=Vo.length;r<a;r++){const c=Vo[r];c.instanceId=o,c.object=this,e.push(c)}Vo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Il(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new dg(new Float32Array(s*this.count),s,this.count,dc,Gn));const o=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=s*t;o[c]=a,o.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class en extends cn{constructor(t,e,n,s,o,r,a,c,l){super(t,e,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class qn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);const h=n[s],d=n[s+1]-h,f=(r-h)/d;return(s+f)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new dt:new G);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new G,s=[],o=[],r=[],a=new G,c=new Re;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new G)}o[0]=new G,r[0]=new G;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(nn(s[f-1].dot(s[f]),-1,1));o[f].applyMatrix4(c.makeRotationAxis(a,g))}r[f].crossVectors(s[f],o[f])}if(e===!0){let f=Math.acos(nn(o[0].dot(o[t]),-1,1));f/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let g=1;g<=t;g++)o[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class vc extends qn{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new dt){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class pg extends vc{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Mc(){let i=0,t=0,e=0,n=0;function s(o,r,a,c){i=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,h,u){let d=(r-o)/l-(a-o)/(l+h)+(a-r)/h,f=(a-r)/h-(c-r)/(h+u)+(c-a)/u;d*=h,f*=h,s(r,a,d,f)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const Wo=new G,Qr=new Mc,ta=new Mc,ea=new Mc;class mg extends qn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new G){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%o]:(Wo.subVectors(s[0],s[1]).add(s[0]),l=Wo);const u=s[a%o],d=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(Wo.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=Wo),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Qr.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,x,p),ta.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,x,p),ea.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(Qr.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),ta.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),ea.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Qr.calc(c),ta.calc(c),ea.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new G().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function zl(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*i+e}function gg(i,t){const e=1-i;return e*e*t}function xg(i,t){return 2*(1-i)*i*t}function _g(i,t){return i*i*t}function no(i,t,e,n){return gg(i,t)+xg(i,e)+_g(i,n)}function vg(i,t){const e=1-i;return e*e*e*t}function Mg(i,t){const e=1-i;return 3*e*e*i*t}function wg(i,t){return 3*(1-i)*i*i*t}function yg(i,t){return i*i*i*t}function io(i,t,e,n,s){return vg(i,t)+Mg(i,e)+wg(i,n)+yg(i,s)}class Bh extends qn{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(io(t,s.x,o.x,r.x,a.x),io(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Sg extends qn{constructor(t=new G,e=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new G){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(io(t,s.x,o.x,r.x,a.x),io(t,s.y,o.y,r.y,a.y),io(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class kh extends qn{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Eg extends qn{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hh extends qn{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(no(t,s.x,o.x,r.x),no(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bg extends qn{constructor(t=new G,e=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new G){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(no(t,s.x,o.x,r.x),no(t,s.y,o.y,r.y),no(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gh extends qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],h=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return n.set(zl(a,c.x,l.x,h.x,u.x),zl(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new dt().fromArray(s))}return this}}var ja=Object.freeze({__proto__:null,ArcCurve:pg,CatmullRomCurve3:mg,CubicBezierCurve:Bh,CubicBezierCurve3:Sg,EllipseCurve:vc,LineCurve:kh,LineCurve3:Eg,QuadraticBezierCurve:Hh,QuadraticBezierCurve3:bg,SplineCurve:Gh});class Tg extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ja[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new ja[s.type]().fromJSON(s))}return this}}class $a extends Tg{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new kh(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new Hh(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new Bh(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Gh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,o,r,a,c),this}absellipse(t,e,n,s,o,r,a,c){const l=new vc(t,e,n,s,o,r,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class xi extends Pe{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=nn(s,0,Math.PI*2);const o=[],r=[],a=[],c=[],l=[],h=1/e,u=new G,d=new dt,f=new G,g=new G,x=new G;let p=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-p,f.z=m*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(g)}for(let v=0;v<=e;v++){const M=n+v*h*s,_=Math.sin(M),P=Math.cos(M);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*_,u.y=t[A].y,u.z=t[A].x*P,r.push(u.x,u.y,u.z),d.x=v/e,d.y=A/(t.length-1),a.push(d.x,d.y);const C=c[3*A+0]*_,R=c[3*A+1],y=c[3*A+0]*P;l.push(C,R,y)}}for(let v=0;v<e;v++)for(let M=0;M<t.length-1;M++){const _=M+v*t.length,P=_,A=_+t.length,C=_+t.length+1,R=_+1;o.push(P,A,R),o.push(C,R,A)}this.setIndex(o),this.setAttribute("position",new le(r,3)),this.setAttribute("uv",new le(a,2)),this.setAttribute("normal",new le(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xi(t.points,t.segments,t.phiStart,t.phiLength)}}class fn extends xi{constructor(t=1,e=1,n=4,s=8){const o=new $a;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new fn(t.radius,t.length,t.capSegments,t.radialSegments)}}class pr extends Pe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new G,h=new dt;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),r.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(r[d]/t+1)/2,h.y=(r[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new le(r,3)),this.setAttribute("normal",new le(a,3)),this.setAttribute("uv",new le(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Gt extends Pe{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const h=[],u=[],d=[],f=[];let g=0;const x=[],p=n/2;let m=0;v(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(d,3)),this.setAttribute("uv",new le(f,2));function v(){const _=new G,P=new G;let A=0;const C=(e-t)/n;for(let R=0;R<=o;R++){const y=[],w=R/o,b=w*(e-t)+t;for(let D=0;D<=s;D++){const z=D/s,N=z*c+a,U=Math.sin(N),B=Math.cos(N);P.x=b*U,P.y=-w*n+p,P.z=b*B,u.push(P.x,P.y,P.z),_.set(U,C,B).normalize(),d.push(_.x,_.y,_.z),f.push(z,1-w),y.push(g++)}x.push(y)}for(let R=0;R<s;R++)for(let y=0;y<o;y++){const w=x[y][R],b=x[y+1][R],D=x[y+1][R+1],z=x[y][R+1];(t>0||y!==0)&&(h.push(w,b,z),A+=3),(e>0||y!==o-1)&&(h.push(b,D,z),A+=3)}l.addGroup(m,A,0),m+=A}function M(_){const P=g,A=new dt,C=new G;let R=0;const y=_===!0?t:e,w=_===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,p*w,0),d.push(0,w,0),f.push(.5,.5),g++;const b=g;for(let D=0;D<=s;D++){const N=D/s*c+a,U=Math.cos(N),B=Math.sin(N);C.x=y*B,C.y=p*w,C.z=y*U,u.push(C.x,C.y,C.z),d.push(0,w,0),A.x=U*.5+.5,A.y=B*.5*w+.5,f.push(A.x,A.y),g++}for(let D=0;D<s;D++){const z=P+D,N=b+D;_===!0?h.push(N,N+1,z):h.push(N+1,N,z),R+=3}l.addGroup(m,R,_===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ri extends Gt{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new ri(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class wc extends Pe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),l(n),h(),this.setAttribute("position",new le(o,3)),this.setAttribute("normal",new le(o.slice(),3)),this.setAttribute("uv",new le(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const M=new G,_=new G,P=new G;for(let A=0;A<e.length;A+=3)f(e[A+0],M),f(e[A+1],_),f(e[A+2],P),c(M,_,P,v)}function c(v,M,_,P){const A=P+1,C=[];for(let R=0;R<=A;R++){C[R]=[];const y=v.clone().lerp(_,R/A),w=M.clone().lerp(_,R/A),b=A-R;for(let D=0;D<=b;D++)D===0&&R===A?C[R][D]=y:C[R][D]=y.clone().lerp(w,D/b)}for(let R=0;R<A;R++)for(let y=0;y<2*(A-R)-1;y++){const w=Math.floor(y/2);y%2===0?(d(C[R][w+1]),d(C[R+1][w]),d(C[R][w])):(d(C[R][w+1]),d(C[R+1][w+1]),d(C[R+1][w]))}}function l(v){const M=new G;for(let _=0;_<o.length;_+=3)M.x=o[_+0],M.y=o[_+1],M.z=o[_+2],M.normalize().multiplyScalar(v),o[_+0]=M.x,o[_+1]=M.y,o[_+2]=M.z}function h(){const v=new G;for(let M=0;M<o.length;M+=3){v.x=o[M+0],v.y=o[M+1],v.z=o[M+2];const _=p(v)/2/Math.PI+.5,P=m(v)/Math.PI+.5;r.push(_,1-P)}g(),u()}function u(){for(let v=0;v<r.length;v+=6){const M=r[v+0],_=r[v+2],P=r[v+4],A=Math.max(M,_,P),C=Math.min(M,_,P);A>.9&&C<.1&&(M<.2&&(r[v+0]+=1),_<.2&&(r[v+2]+=1),P<.2&&(r[v+4]+=1))}}function d(v){o.push(v.x,v.y,v.z)}function f(v,M){const _=v*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function g(){const v=new G,M=new G,_=new G,P=new G,A=new dt,C=new dt,R=new dt;for(let y=0,w=0;y<o.length;y+=9,w+=6){v.set(o[y+0],o[y+1],o[y+2]),M.set(o[y+3],o[y+4],o[y+5]),_.set(o[y+6],o[y+7],o[y+8]),A.set(r[w+0],r[w+1]),C.set(r[w+2],r[w+3]),R.set(r[w+4],r[w+5]),P.copy(v).add(M).add(_).divideScalar(3);const b=p(P);x(A,w+0,v,b),x(C,w+2,M,b),x(R,w+4,_,b)}}function x(v,M,_,P){P<0&&v.x===1&&(r[M]=v.x-1),_.x===0&&_.z===0&&(r[M]=P/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wc(t.vertices,t.indices,t.radius,t.details)}}class Vi extends wc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Vi(t.radius,t.detail)}}class Yn extends $a{constructor(t){super(t),this.uuid=ii(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new $a().fromJSON(s))}return this}}const Ag={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let o=Vh(i,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,c,l,h,u,d,f;if(n&&(o=Lg(i,t,o,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)u=i[g],d=i[g+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);f=Math.max(l-a,h-c),f=f!==0?32767/f:0}return co(o,r,e,a,c,f,0),r}};function Vh(i,t,e,n,s){let o,r;if(s===Vg(i,t,e,n)>0)for(o=t;o<e;o+=n)r=Ul(o,i[o],i[o+1],r);else for(o=e-n;o>=t;o-=n)r=Ul(o,i[o],i[o+1],r);return r&&mr(r,r.next)&&(ho(r),r=r.next),r}function Wi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(mr(e,e.next)||Fe(e.prev,e,e.next)===0)){if(ho(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function co(i,t,e,n,s,o,r){if(!i)return;!r&&o&&Og(i,n,s,o);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,o?Rg(i,n,s,o):Cg(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),ho(i),i=l.next,a=l.next;continue}if(i=l,i===a){r?r===1?(i=Pg(Wi(i),t,e),co(i,t,e,n,s,o,2)):r===2&&Ig(i,t,e,n,s,o):co(Wi(i),t,e,n,s,o,1);break}}}function Cg(i){const t=i.prev,e=i,n=i.next;if(Fe(t,e,n)>=0)return!1;const s=t.x,o=e.x,r=n.x,a=t.y,c=e.y,l=n.y,h=s<o?s<r?s:r:o<r?o:r,u=a<c?a<l?a:l:c<l?c:l,d=s>o?s>r?s:r:o>r?o:r,f=a>c?a>l?a:l:c>l?c:l;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&gs(s,a,o,c,r,l,g.x,g.y)&&Fe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Rg(i,t,e,n){const s=i.prev,o=i,r=i.next;if(Fe(s,o,r)>=0)return!1;const a=s.x,c=o.x,l=r.x,h=s.y,u=o.y,d=r.y,f=a<c?a<l?a:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,x=a>c?a>l?a:l:c>l?c:l,p=h>u?h>d?h:d:u>d?u:d,m=Qa(f,g,t,e,n),v=Qa(x,p,t,e,n);let M=i.prevZ,_=i.nextZ;for(;M&&M.z>=m&&_&&_.z<=v;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=p&&M!==s&&M!==r&&gs(a,h,c,u,l,d,M.x,M.y)&&Fe(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=f&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==r&&gs(a,h,c,u,l,d,_.x,_.y)&&Fe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=m;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=p&&M!==s&&M!==r&&gs(a,h,c,u,l,d,M.x,M.y)&&Fe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=v;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==r&&gs(a,h,c,u,l,d,_.x,_.y)&&Fe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Pg(i,t,e){let n=i;do{const s=n.prev,o=n.next.next;!mr(s,o)&&Wh(s,n,n.next,o)&&lo(s,o)&&lo(o,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(o.i/e|0),ho(n),ho(n.next),n=i=o),n=n.next}while(n!==i);return Wi(n)}function Ig(i,t,e,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&kg(r,a)){let c=Xh(r,a);r=Wi(r,r.next),c=Wi(c,c.next),co(r,t,e,n,s,o,0),co(c,t,e,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function Lg(i,t,e,n){const s=[];let o,r,a,c,l;for(o=0,r=t.length;o<r;o++)a=t[o]*n,c=o<r-1?t[o+1]*n:i.length,l=Vh(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Bg(l));for(s.sort(Dg),o=0;o<s.length;o++)e=zg(s[o],e);return e}function Dg(i,t){return i.x-t.x}function zg(i,t){const e=Ug(i,t);if(!e)return t;const n=Xh(e,i);return Wi(n,n.next),Wi(e,e.next)}function Ug(i,t){let e=t,n=-1/0,s;const o=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const d=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=o&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===o))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0,u;e=s;do o>=e.x&&e.x>=c&&o!==e.x&&gs(r<l?o:n,r,c,l,r<l?n:o,r,e.x,e.y)&&(u=Math.abs(r-e.y)/(o-e.x),lo(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Ng(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function Ng(i,t){return Fe(i.prev,i,t.prev)<0&&Fe(t.next,i,i.next)<0}function Og(i,t,e,n){let s=i;do s.z===0&&(s.z=Qa(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Fg(s)}function Fg(i){let t,e,n,s,o,r,a,c,l=1;do{for(e=i,i=null,o=null,r=0;e;){for(r++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;e=n}o.nextZ=null,l*=2}while(r>1);return i}function Qa(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Bg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function gs(i,t,e,n,s,o,r,a){return(s-r)*(t-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(n-a)}function kg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Hg(i,t)&&(lo(i,t)&&lo(t,i)&&Gg(i,t)&&(Fe(i.prev,i,t.prev)||Fe(i,t.prev,t))||mr(i,t)&&Fe(i.prev,i,i.next)>0&&Fe(t.prev,t,t.next)>0)}function Fe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function mr(i,t){return i.x===t.x&&i.y===t.y}function Wh(i,t,e,n){const s=Yo(Fe(i,t,e)),o=Yo(Fe(i,t,n)),r=Yo(Fe(e,n,i)),a=Yo(Fe(e,n,t));return!!(s!==o&&r!==a||s===0&&Xo(i,e,t)||o===0&&Xo(i,n,t)||r===0&&Xo(e,i,n)||a===0&&Xo(e,t,n))}function Xo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Yo(i){return i>0?1:i<0?-1:0}function Hg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Wh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function lo(i,t){return Fe(i.prev,i,i.next)<0?Fe(i,t,i.next)>=0&&Fe(i,i.prev,t)>=0:Fe(i,t,i.prev)<0||Fe(i,i.next,t)<0}function Gg(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Xh(i,t){const e=new tc(i.i,i.x,i.y),n=new tc(t.i,t.x,t.y),s=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function Ul(i,t,e,n){const s=new tc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ho(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function tc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Vg(i,t,e,n){let s=0;for(let o=t,r=e-n;o<e;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}class _i{static area(t){const e=t.length;let n=0;for(let s=e-1,o=0;o<e;s=o++)n+=t[s].x*t[o].y-t[o].x*t[s].y;return n*.5}static isClockWise(t){return _i.area(t)<0}static triangulateShape(t,e){const n=[],s=[],o=[];Nl(t),Ol(n,t);let r=t.length;e.forEach(Nl);for(let c=0;c<e.length;c++)s.push(r),r+=e[c].length,Ol(n,e[c]);const a=Ag.triangulate(n,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function Nl(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ol(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Ds extends Pe{constructor(t=new Yn([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new le(s,3)),this.setAttribute("uv",new le(o,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Wg;let M,_=!1,P,A,C,R;m&&(M=m.getSpacedPoints(h),_=!0,d=!1,P=m.computeFrenetFrames(h,!1),A=new G,C=new G,R=new G),d||(p=0,f=0,g=0,x=0);const y=a.extractPoints(l);let w=y.shape;const b=y.holes;if(!_i.isClockWise(w)){w=w.reverse();for(let H=0,$=b.length;H<$;H++){const L=b[H];_i.isClockWise(L)&&(b[H]=L.reverse())}}const z=_i.triangulateShape(w,b),N=w;for(let H=0,$=b.length;H<$;H++){const L=b[H];w=w.concat(L)}function U(H,$,L){return $||console.error("THREE.ExtrudeGeometry: vec does not exist"),H.clone().addScaledVector($,L)}const B=w.length,Z=z.length;function F(H,$,L){let yt,lt,Pt;const vt=H.x-$.x,Vt=H.y-$.y,bt=L.x-H.x,I=L.y-H.y,S=vt*vt+Vt*Vt,Y=vt*I-Vt*bt;if(Math.abs(Y)>Number.EPSILON){const nt=Math.sqrt(S),ut=Math.sqrt(bt*bt+I*I),st=$.x-Vt/nt,It=$.y+vt/nt,Tt=L.x-I/ut,Rt=L.y+bt/ut,ge=((Tt-st)*I-(Rt-It)*bt)/(vt*I-Vt*bt);yt=st+vt*ge-H.x,lt=It+Vt*ge-H.y;const At=yt*yt+lt*lt;if(At<=2)return new dt(yt,lt);Pt=Math.sqrt(At/2)}else{let nt=!1;vt>Number.EPSILON?bt>Number.EPSILON&&(nt=!0):vt<-Number.EPSILON?bt<-Number.EPSILON&&(nt=!0):Math.sign(Vt)===Math.sign(I)&&(nt=!0),nt?(yt=-Vt,lt=vt,Pt=Math.sqrt(S)):(yt=vt,lt=Vt,Pt=Math.sqrt(S/2))}return new dt(yt/Pt,lt/Pt)}const rt=[];for(let H=0,$=N.length,L=$-1,yt=H+1;H<$;H++,L++,yt++)L===$&&(L=0),yt===$&&(yt=0),rt[H]=F(N[H],N[L],N[yt]);const pt=[];let Ct,Ft=rt.concat();for(let H=0,$=b.length;H<$;H++){const L=b[H];Ct=[];for(let yt=0,lt=L.length,Pt=lt-1,vt=yt+1;yt<lt;yt++,Pt++,vt++)Pt===lt&&(Pt=0),vt===lt&&(vt=0),Ct[yt]=F(L[yt],L[Pt],L[vt]);pt.push(Ct),Ft=Ft.concat(Ct)}for(let H=0;H<p;H++){const $=H/p,L=f*Math.cos($*Math.PI/2),yt=g*Math.sin($*Math.PI/2)+x;for(let lt=0,Pt=N.length;lt<Pt;lt++){const vt=U(N[lt],rt[lt],yt);mt(vt.x,vt.y,-L)}for(let lt=0,Pt=b.length;lt<Pt;lt++){const vt=b[lt];Ct=pt[lt];for(let Vt=0,bt=vt.length;Vt<bt;Vt++){const I=U(vt[Vt],Ct[Vt],yt);mt(I.x,I.y,-L)}}}const se=g+x;for(let H=0;H<B;H++){const $=d?U(w[H],Ft[H],se):w[H];_?(C.copy(P.normals[0]).multiplyScalar($.x),A.copy(P.binormals[0]).multiplyScalar($.y),R.copy(M[0]).add(C).add(A),mt(R.x,R.y,R.z)):mt($.x,$.y,0)}for(let H=1;H<=h;H++)for(let $=0;$<B;$++){const L=d?U(w[$],Ft[$],se):w[$];_?(C.copy(P.normals[H]).multiplyScalar(L.x),A.copy(P.binormals[H]).multiplyScalar(L.y),R.copy(M[H]).add(C).add(A),mt(R.x,R.y,R.z)):mt(L.x,L.y,u/h*H)}for(let H=p-1;H>=0;H--){const $=H/p,L=f*Math.cos($*Math.PI/2),yt=g*Math.sin($*Math.PI/2)+x;for(let lt=0,Pt=N.length;lt<Pt;lt++){const vt=U(N[lt],rt[lt],yt);mt(vt.x,vt.y,u+L)}for(let lt=0,Pt=b.length;lt<Pt;lt++){const vt=b[lt];Ct=pt[lt];for(let Vt=0,bt=vt.length;Vt<bt;Vt++){const I=U(vt[Vt],Ct[Vt],yt);_?mt(I.x,I.y+M[h-1].y,M[h-1].x+L):mt(I.x,I.y,u+L)}}}tt(),it();function tt(){const H=s.length/3;if(d){let $=0,L=B*$;for(let yt=0;yt<Z;yt++){const lt=z[yt];at(lt[2]+L,lt[1]+L,lt[0]+L)}$=h+p*2,L=B*$;for(let yt=0;yt<Z;yt++){const lt=z[yt];at(lt[0]+L,lt[1]+L,lt[2]+L)}}else{for(let $=0;$<Z;$++){const L=z[$];at(L[2],L[1],L[0])}for(let $=0;$<Z;$++){const L=z[$];at(L[0]+B*h,L[1]+B*h,L[2]+B*h)}}n.addGroup(H,s.length/3-H,0)}function it(){const H=s.length/3;let $=0;ft(N,$),$+=N.length;for(let L=0,yt=b.length;L<yt;L++){const lt=b[L];ft(lt,$),$+=lt.length}n.addGroup(H,s.length/3-H,1)}function ft(H,$){let L=H.length;for(;--L>=0;){const yt=L;let lt=L-1;lt<0&&(lt=H.length-1);for(let Pt=0,vt=h+p*2;Pt<vt;Pt++){const Vt=B*Pt,bt=B*(Pt+1),I=$+yt+Vt,S=$+lt+Vt,Y=$+lt+bt,nt=$+yt+bt;_t(I,S,Y,nt)}}}function mt(H,$,L){c.push(H),c.push($),c.push(L)}function at(H,$,L){gt(H),gt($),gt(L);const yt=s.length/3,lt=v.generateTopUV(n,s,yt-3,yt-2,yt-1);Dt(lt[0]),Dt(lt[1]),Dt(lt[2])}function _t(H,$,L,yt){gt(H),gt($),gt(yt),gt($),gt(L),gt(yt);const lt=s.length/3,Pt=v.generateSideWallUV(n,s,lt-6,lt-3,lt-2,lt-1);Dt(Pt[0]),Dt(Pt[1]),Dt(Pt[3]),Dt(Pt[1]),Dt(Pt[2]),Dt(Pt[3])}function gt(H){s.push(c[H*3+0]),s.push(c[H*3+1]),s.push(c[H*3+2])}function Dt(H){o.push(H.x),o.push(H.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Xg(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ja[s.type]().fromJSON(s)),new Ds(n,t.options)}}const Wg={generateTopUV:function(i,t,e,n,s){const o=t[e*3],r=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new dt(o,r),new dt(a,c),new dt(l,h)]},generateSideWallUV:function(i,t,e,n,s,o){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],x=t[o*3],p=t[o*3+1],m=t[o*3+2];return Math.abs(a-h)<Math.abs(r-l)?[new dt(r,1-c),new dt(l,1-u),new dt(d,1-g),new dt(x,1-m)]:[new dt(a,1-c),new dt(h,1-u),new dt(f,1-g),new dt(p,1-m)]}};function Xg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const o=i[n];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class yc extends Pe{constructor(t=.5,e=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let u=t;const d=(e-t)/s,f=new G,g=new dt;for(let x=0;x<=s;x++){for(let p=0;p<=n;p++){const m=o+p/n*r;f.x=u*Math.cos(m),f.y=u*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<s;x++){const p=x*(n+1);for(let m=0;m<n;m++){const v=m+p,M=v,_=v+n+1,P=v+n+2,A=v+1;a.push(M,_,A),a.push(_,P,A)}}this.setIndex(a),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(l,3)),this.setAttribute("uv",new le(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yc(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class qi extends Pe{constructor(t=new Yn([new dt(0,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],o=[],r=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new le(s,3)),this.setAttribute("normal",new le(o,3)),this.setAttribute("uv",new le(r,2));function l(h){const u=s.length/3,d=h.extractPoints(e);let f=d.shape;const g=d.holes;_i.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){const v=g[p];_i.isClockWise(v)===!0&&(g[p]=v.reverse())}const x=_i.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){const v=g[p];f=f.concat(v)}for(let p=0,m=f.length;p<m;p++){const v=f[p];s.push(v.x,v.y,0),o.push(0,0,1),r.push(v.x,v.y)}for(let p=0,m=x.length;p<m;p++){const v=x[p],M=v[0]+u,_=v[1]+u,P=v[2]+u;n.push(M,_,P),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Yg(e,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const r=e[t.shapes[s]];n.push(r)}return new qi(n,t.curveSegments)}}function Yg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class We extends Pe{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const h=[],u=new G,d=new G,f=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){const v=[],M=m/n;let _=0;m===0&&r===0?_=.5/e:m===n&&c===Math.PI&&(_=-.5/e);for(let P=0;P<=e;P++){const A=P/e;u.x=-t*Math.cos(s+A*o)*Math.sin(r+M*a),u.y=t*Math.cos(r+M*a),u.z=t*Math.sin(s+A*o)*Math.sin(r+M*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),p.push(A+_,1-M),v.push(l++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){const M=h[m][v+1],_=h[m][v],P=h[m+1][v],A=h[m+1][v+1];(m!==0||r>0)&&f.push(M,_,A),(m!==n-1||c<Math.PI)&&f.push(_,P,A)}this.setIndex(f),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(x,3)),this.setAttribute("uv",new le(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new We(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class zn extends Pe{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],c=[],l=[],h=new G,u=new G,d=new G;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const x=g/s*o,p=f/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(x),u.y=(t+e*Math.cos(p))*Math.sin(x),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const x=(s+1)*f+g-1,p=(s+1)*(f-1)+g-1,m=(s+1)*(f-1)+g,v=(s+1)*f+g;r.push(x,p,v),r.push(p,m,v)}this.setIndex(r),this.setAttribute("position",new le(a,3)),this.setAttribute("normal",new le(c,3)),this.setAttribute("uv",new le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class X extends Os{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xh,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Sc extends He{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new me(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Yh extends Sc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.groundColor=new me(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const na=new Re,Fl=new G,Bl=new G;class qh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.map=null,this.mapPass=null,this.matrix=new Re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xc,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Fl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fl),Bl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bl),e.updateMatrixWorld(),na.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(na),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(na)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const kl=new Re,js=new G,ia=new G;class qg extends qh{constructor(){super(new _n(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new dt(4,2),this._viewportCount=6,this._viewports=[new ze(2,1,1,1),new ze(0,1,1,1),new ze(3,1,1,1),new ze(1,1,1,1),new ze(3,0,1,1),new ze(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),js.setFromMatrixPosition(t.matrixWorld),n.position.copy(js),ia.copy(n.position),ia.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ia),n.updateMatrixWorld(),s.makeTranslation(-js.x,-js.y,-js.z),kl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kl)}}class rr extends Sc{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new qg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Zg extends qh{constructor(){super(new Ph(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Zh extends Sc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.target=new He,this.shadow=new Zg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Jg{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Hl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Hl();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Hl(){return performance.now()}const Gl=new Re;class Jh{constructor(t,e,n=0,s=1/0){this.ray=new yh(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new gc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Gl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Gl),this}intersectObject(t,e=!0,n=[]){return ec(t,this,n,e),n.sort(Vl),n}intersectObjects(t,e=!0,n=[]){for(let s=0,o=t.length;s<o;s++)ec(t[s],this,n,e);return n.sort(Vl),n}}function Vl(i,t){return i.distance-t.distance}function ec(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const o=i.children;for(let r=0,a=o.length;r<a;r++)ec(o[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:cc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=cc);const Kh=15.8905,Ec=49.0945,ar=6378137,uo=Math.PI/180,jh=Math.cos(Ec*uo);function ke(i,t){const e=(i-Kh)*uo*ar*jh,n=-(t-Ec)*uo*ar;return{x:e,z:n}}function $h(i,t){const e=Kh+i/(uo*ar*jh),n=Ec-t/(uo*ar);return{lon:e,lat:n}}function qo(i){let t=1/0,e=-1/0,n=1/0,s=-1/0,o=0,r=0;for(const c of i)c.x<t&&(t=c.x),c.x>e&&(e=c.x),c.z<n&&(n=c.z),c.z>s&&(s=c.z),o+=c.x,r+=c.z;const a=i.length||1;return{minX:t,maxX:e,minZ:n,maxZ:s,width:e-t,depth:s-n,centerX:o/a,centerZ:r/a}}function Kg(i){if(!i||i.length<3)return{centerX:0,centerZ:0,length:10,thickness:10,angle:0};let t=1/0,e=null;for(let n=0;n<i.length;n++){const s=i[n],o=i[(n+1)%i.length],r=o.x-s.x,a=o.z-s.z,c=Math.hypot(r,a);if(c<.2)continue;const l=r/c,h=a/c,u=-h,d=l;let f=1/0,g=-1/0,x=1/0,p=-1/0;for(const _ of i){const P=_.x*l+_.z*h,A=_.x*u+_.z*d;P<f&&(f=P),P>g&&(g=P),A<x&&(x=A),A>p&&(p=A)}const m=g-f,v=p-x,M=m*v;if(M<t){t=M;const _=(f+g)/2,P=(x+p)/2,A=_*l+P*u,C=_*h+P*d,R=m>=v,y=R?m:v,w=R?v:m,b=R?l:u,z=Math.atan2(-(R?h:d),b);e={centerX:A,centerZ:C,length:y,thickness:w,angle:z}}}return e||{centerX:0,centerZ:0,length:10,thickness:10,angle:0}}const Wl=ke(15.88279,49.10027);class jg{constructor(){this.enabled=!0,this.grid=null,this.mesh=null,this.meshSize=0,this.meshSegments=0,this.meshHeights=null,this.bridges=[],this.waterways=[]}setWaterways(t){this.waterways=t||[],this.updateGeometry()}getWaterwayCarve(t,e){if(!this.waterways.length)return{depth:0,bankT:0};let n=0,s=0;for(let o=0;o<this.waterways.length;o++){const r=this.waterways[o];if(t<r.minX||t>r.maxX||e<r.minZ||e>r.maxZ)continue;let a=1/0;for(let l=0;l<r.segs.length;l++){const h=r.segs[l],u=t-h.ax,d=e-h.az,f=Math.max(0,Math.min(1,(u*h.dx+d*h.dz)/h.lenSq)),g=h.ax+f*h.dx,x=h.az+f*h.dz,p=(t-g)*(t-g)+(e-x)*(e-x);p<a&&(a=p)}const c=r.halfWidth+r.bankWidth;if(a<c*c){const l=Math.sqrt(a);let h=0;if(l<=r.halfWidth)h=1;else{const d=(l-r.halfWidth)/r.bankWidth;h=1-d*d*(3-2*d)}const u=h*r.depth;u>n&&(n=u),h>s&&(s=h)}}return{depth:n,bankT:s}}addBridgeSurface({ax:t,az:e,bx:n,bz:s,halfWidth:o,getHeightAtT:r}){const a=n-t,c=s-e,l=a*a+c*c;l<1e-4||this.bridges.push({ax:t,az:e,bx:n,bz:s,dx:a,dz:c,lenSq:l,len:Math.sqrt(l),halfWidth:o,getHeightAtT:r})}async loadOptionalDem(t="terrain.json"){const e=[t,"/"+t.replace(/^\/+/,""),"game/dist/"+t.replace(/^\/+/,""),"/game/dist/"+t.replace(/^\/+/,"")];for(const n of e)try{const s=await fetch(n);if(!s.ok)continue;const o=await s.json();if(!o||!Array.isArray(o.heights)||!o.cols||!o.rows)continue;const r=o.baseElevation??0,a=new Float32Array(o.heights.length);for(let c=0;c<o.heights.length;c++)a[c]=o.heights[c]-r;return this.grid={minX:o.minX,maxX:o.maxX,minZ:o.minZ,maxZ:o.maxZ,cols:o.cols,rows:o.rows,heights:a},!0}catch{}return!1}getHeight(t,e){if(!this.enabled)return 0;let n;if(this.grid)n=this.sampleGrid(t,e);else{const s=Math.abs((t-100)*.65+(e-40)*.76),o=Math.min(26,Math.pow(s/260,1.45)*9.5),r=Math.sin(t*.0032)*Math.cos(e*.0028)*3.8+Math.sin((t+e)*.0065)*1.4,a=Math.hypot(t,e),c=Math.min(1,Math.max(.15,(a-120)/350)),l=(t-Wl.x)**2+(e-Wl.z)**2,h=11*Math.exp(-l/200);n=(o+r)*c+h}return this.waterways.length&&(n-=this.getWaterwayCarve(t,e).depth),n}sampleGrid(t,e){const n=this.grid,s=Math.max(0,Math.min(1,(t-n.minX)/(n.maxX-n.minX))),o=Math.max(0,Math.min(1,(e-n.minZ)/(n.maxZ-n.minZ))),r=s*(n.cols-1),a=o*(n.rows-1),c=Math.floor(r),l=Math.floor(a),h=Math.min(n.cols-1,c+1),u=Math.min(n.rows-1,l+1),d=r-c,f=a-l,g=n.heights[l*n.cols+c],x=n.heights[l*n.cols+h],p=n.heights[u*n.cols+c],m=n.heights[u*n.cols+h],v=g*(1-d)+x*d,M=p*(1-d)+m*d;return v*(1-f)+M*f}_mapAxis(t,e){const n=Math.abs(t);return Math.sign(t)*(.18*n+.82*n*n)*e}_unmapAxis(t,e){const n=Math.min(1,Math.abs(t)/e),s=(-.18+Math.sqrt(.18*.18+4*.82*n))/(2*.82);return Math.sign(t)*s}createMesh(t=3600,e=128){const n=new Xn(t,t,e,e);n.rotateX(-Math.PI/2);const s=t*.5,o=n.attributes.position,r=e+1;for(let c=0;c<=e;c++){const l=c/e*2-1,h=this._mapAxis(l,s);for(let u=0;u<=e;u++){const d=u/e*2-1,f=this._mapAxis(d,s),g=c*r+u;o.setX(g,f),o.setZ(g,h)}}this.geometry=n,this.meshSize=t,this.meshSegments=e,this.meshHeights=new Float32Array((e+1)*(e+1)),this.updateGeometry();const a=new X({vertexColors:!0,roughness:.92,metalness:.02});return this.mesh=new E(n,a),this.mesh.receiveShadow=!0,this.mesh}getSurfaceHeight(t,e){if(!this.enabled)return 0;let n;if(!this.meshHeights||!this.meshSegments||!this.meshSize)n=this.getHeight(t,e);else{const s=this.meshSize*.5,o=this.meshSegments;if(Math.abs(t)>=s||Math.abs(e)>=s)n=this.getHeight(t,e);else{const r=(this._unmapAxis(t,s)+1)*.5*o,a=(this._unmapAxis(e,s)+1)*.5*o,c=Math.min(o-1,Math.max(0,Math.floor(r))),l=Math.min(o-1,Math.max(0,Math.floor(a))),h=r-c,u=a-l,d=o+1,f=this.meshHeights[l*d+c],g=this.meshHeights[l*d+(c+1)],x=this.meshHeights[(l+1)*d+c],p=this.meshHeights[(l+1)*d+(c+1)];h+u<=1?n=f+h*(g-f)+u*(x-f):n=p+(1-h)*(x-p)+(1-u)*(g-p)}}for(let s=0;s<this.bridges.length;s++){const o=this.bridges[s],r=t-o.ax,a=e-o.az,c=(r*o.dx+a*o.dz)/o.lenSq;if(c>=-.02&&c<=1.02&&Math.abs(r*-o.dz+a*o.dx)/o.len<=o.halfWidth){const h=o.getHeightAtT(Math.max(0,Math.min(1,c)));h>n&&(n=h)}}return n}updateGeometry(){if(!this.geometry)return;const t=this.geometry.attributes.position,e=new Float32Array(t.count*3),n=new me;for(let s=0;s<t.count;s++){const o=t.getX(s),r=t.getZ(s),a=this.getHeight(o,r);t.setY(s,a),this.meshHeights&&(this.meshHeights[s]=a);const c=Math.max(0,Math.min(1,a/75));let l=.32+c*.14,h=.48+c*.1,u=.26+c*.08;if(this.waterways.length){const d=this.getWaterwayCarve(o,r).bankT;d>.05&&(l=l*(1-d)+.36*d,h=h*(1-d)+.33*d,u=u*(1-d)+.28*d)}n.setRGB(l,h,u),e[s*3]=n.r,e[s*3+1]=n.g,e[s*3+2]=n.b}this.geometry.setAttribute("color",new Qe(e,3)),t.needsUpdate=!0,this.geometry.computeVertexNormals()}}function ps(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,c=new Pe;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0;const u=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(const h in o){const u=Xl(o[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in r){const u=r[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let x=0;x<r[h].length;++x)f.push(r[h][x][d]);const g=Xl(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Xl(i){let t,e,n,s=-1,o=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*e}const r=new t(o),a=new Qe(r,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){const x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else r.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const ys=new Map;function $g(i="house"){const t=`facade:${i}`;if(ys.has(t))return ys.get(t);const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d"),s={house:{wall:"#f8f6f0",trim:"#ffffff",window:"#334155",glass:"#64748b",plinth:"#a8a29e"},historic:{wall:"#faf5e8",trim:"#ffffff",window:"#451a03",glass:"#475569",plinth:"#78716c"},commercial:{wall:"#f5f5f4",trim:"#ffffff",window:"#0f172a",glass:"#38bdf8",plinth:"#475569"},apartments:{wall:"#f1f5f9",trim:"#ffffff",window:"#1e293b",glass:"#475569",plinth:"#64748b"},industrial:{wall:"#cbd5e1",trim:"#e2e8f0",window:"#1e293b",glass:"#334155",plinth:"#475569"},garage:{wall:"#e7e5e4",trim:"#f5f5f4",window:"#292524",glass:"#57534e",plinth:"#78716c"},hotel_opera:{wall:"#d5cebc",trim:"#f8fafc",window:"#1e293b",glass:"#4b6178",plinth:"#bfb7a3"},radnice:{wall:"#d6d0c4",trim:"#efe9da",window:"#1e293b",glass:"#3b4e63",plinth:"#a8a29e"}},o=s[i]||s.house;n.fillStyle=o.wall,n.fillRect(0,0,256,256);for(let a=0;a<900;a++){const c=a*73%256,l=a*137%256;n.fillStyle=a%2===0?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.04)",n.fillRect(c,l,3,3)}if(i==="industrial"){n.fillStyle="rgba(0,0,0,0.08)";for(let a=0;a<256;a+=16)n.fillRect(a,0,2,256);n.fillStyle=o.glass,n.fillRect(16,40,224,48),n.strokeStyle=o.trim,n.lineWidth=4,n.strokeRect(16,40,224,48)}else if(i==="garage"){n.fillStyle="#64748b",n.fillRect(42,70,172,168),n.strokeStyle=o.trim,n.lineWidth=5,n.strokeRect(42,70,172,168),n.fillStyle="rgba(0,0,0,0.18)";for(let a=90;a<230;a+=18)n.fillRect(46,a,164,3)}else if(i==="hotel_opera"){n.fillStyle="rgba(0,0,0,0.08)";for(let h=0;h<256;h+=64)n.fillRect(h,0,2,256);n.fillStyle=o.plinth,n.fillRect(0,232,256,24),n.fillStyle="rgba(0,0,0,0.1)",n.fillRect(0,230,256,3);const a=58,c=114;n.fillStyle=o.trim,n.fillRect(0,a-6,256,c+12);const l=n.createLinearGradient(0,a,0,a+c);l.addColorStop(0,o.glass),l.addColorStop(1,o.window),n.fillStyle=l,n.fillRect(0,a,256,c),n.fillStyle=o.trim;for(let h=0;h<256;h+=64)n.fillRect(h-3,a,6,c),n.fillRect(h+30,a,3,c);n.fillStyle="#9ca3af",n.fillRect(0,a+c+6,256,6)}else if(i==="radnice"){n.fillStyle=o.plinth,n.fillRect(0,224,256,32),n.fillStyle="rgba(0,0,0,0.08)",n.fillRect(0,222,256,3);for(const a of[26,98,170]){n.fillStyle=o.trim,n.fillRect(a-5,42,66,132),n.fillStyle="#8b5e34",n.fillRect(a-2,45,60,126);const c=n.createLinearGradient(a,48,a+54,168);c.addColorStop(0,o.glass),c.addColorStop(1,o.window),n.fillStyle=c,n.fillRect(a+2,48,52,120),n.fillStyle=o.trim,n.fillRect(a+26,48,4,120),n.fillRect(a+2,102,52,4)}n.fillStyle="#1d4ed8",n.fillRect(96,188,64,26),n.strokeStyle="#f8fafc",n.lineWidth=2,n.strokeRect(96,188,64,26)}else{n.fillStyle=o.plinth,n.fillRect(0,238,256,18);const a=i==="apartments"?68:54,c=i==="historic"?112:96,l=i==="historic"?58:68;for(const h of[34,152]){n.fillStyle=o.trim,n.fillRect(h-6,l-6,a+12,c+12);const u=n.createLinearGradient(h,l,h+a,l+c);u.addColorStop(0,o.glass),u.addColorStop(1,o.window),n.fillStyle=u,n.fillRect(h,l,a,c),n.fillStyle=o.trim,n.fillRect(h+a/2-2,l,4,c),n.fillRect(h,l+c*.45,a,4),n.fillStyle=o.plinth,n.fillRect(h-8,l+c+4,a+16,7)}}const r=new en(e);return r.wrapS=an,r.wrapT=an,r.colorSpace=Ce,r.repeat.set(1/6,1/3.2),ys.set(t,r),r}function Ai(i="tile"){const t=`roof:${i}`;if(ys.has(t))return ys.get(t);const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d");if(i==="flat"){n.fillStyle="#64748b",n.fillRect(0,0,256,256);for(let o=0;o<1200;o++)n.fillStyle=o%2===0?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.07)",n.fillRect(o*59%256,o*97%256,3,3)}else{n.fillStyle="#9a3412",n.fillRect(0,0,256,256);for(let o=0;o<256;o+=24){n.fillStyle="rgba(0,0,0,0.22)",n.fillRect(0,o,256,3);for(let r=o%48===0?0:12;r<256;r+=24)n.fillStyle="rgba(255,255,255,0.07)",n.fillRect(r,o+3,18,18),n.fillStyle="rgba(0,0,0,0.12)",n.fillRect(r+20,o+3,4,21)}}const s=new en(e);return s.wrapS=an,s.wrapT=an,s.colorSpace=Ce,s.repeat.set(1/4,1/4),ys.set(t,s),s}function nc(i,t,e,n){const s=document.createElement("canvas");s.width=512,s.height=96;const o=s.getContext("2d");o.font="bold 34px system-ui, -apple-system, sans-serif";const r=o.measureText(i),c=Math.min(490,Math.max(140,r.width+28*2)),l=(512-c)/2;o.fillStyle="rgba(15, 23, 42, 0.82)",Yl(o,l,14,c,64,16),o.fill(),o.strokeStyle="rgba(253, 230, 138, 0.75)",o.lineWidth=3,Yl(o,l,14,c,64,16),o.stroke(),o.fillStyle="#f8fafc",o.textAlign="center",o.textBaseline="middle",o.fillText(i,256,47,460);const h=new en(s);h.colorSpace=Ce;const u=new Oh({map:h,transparent:!0,depthWrite:!1}),d=new ug(u);return d.position.set(t,e,n),d.scale.set(18,3.4,1),d}function Yl(i,t,e,n,s,o){i.beginPath(),i.moveTo(t+o,e),i.lineTo(t+n-o,e),i.quadraticCurveTo(t+n,e,t+n,e+o),i.lineTo(t+n,e+s-o),i.quadraticCurveTo(t+n,e+s,t+n-o,e+s),i.lineTo(t+o,e+s),i.quadraticCurveTo(t,e+s,t,e+s-o),i.lineTo(t,e+o),i.quadraticCurveTo(t,e,t+o,e),i.closePath()}const Ei={namesti:{label:"Náměstí Míru",lon:15.8929,lat:49.09445},zamek:{label:"Zámek Jaroměřice nad Rokytnou",lon:15.8919,lat:49.0938},kostel:{label:"Kostel sv. Markéty",lon:15.891,lat:49.0939},radnice:{label:"Radnice",lon:15.8932,lat:49.094},nadrazi:{label:"Nádraží",lon:15.8825,lat:49.0985},ebott:{label:"Hora Ebott",lon:15.88279,lat:49.10027},bonov:{label:"Boňov",lon:15.9186,lat:49.1178},ohrazenice:{label:"Ohrazenice",lon:15.8911,lat:49.0557},popovice:{label:"Popovice",lon:15.8603,lat:49.0978},prilozany:{label:"Příložany",lon:15.9295,lat:49.102},ratiborice:{label:"Ratibořice",lon:15.9079,lat:49.1326},vacenovice:{label:"Vacenovice",lon:15.8682,lat:49.1225},blatnice:{label:"Blatnice",lon:15.87025,lat:49.06941},bohusice:{label:"Bohušice",lon:15.85232,lat:49.08532},lesunky:{label:"Lesůňky",lon:15.84157,lat:49.10775},lukov:{label:"Lukov",lon:15.832,lat:49.073},pristpo:{label:"Příštpo",lon:15.938,lat:49.072}};function Qg(i,t,e){const n=((t==null?void 0:t.name)||"").toLowerCase();if(i==="way/92440227"||(t==null?void 0:t.historic)==="castle"||n.includes("zámek"))return"zamek";if(i==="way/92440224"||(t==null?void 0:t.building)==="church"||n.includes("markét"))return"kostel";if(i==="way/322209817"||(t==null?void 0:t.building)==="chapel"&&n.includes("vít"))return"kaple_ohrazenice";if(i==="way/358380911"||(t==null?void 0:t.building)==="school"&&n.includes("březin"))return"zs_breziny";if(i==="way/113942423")return"hotel_opera";if(i==="way/358381165")return"od_rokyta";if(i==="way/358383368")return"k_raji_405";if(i==="way/127708726"||n.includes("radnice"))return"radnice";if(i==="way/358381087"||(t==null?void 0:t.building)==="chapel"&&n.includes("kateřin"))return"kaple_katerina";if(i==="way/380109231"||(t==null?void 0:t.building)==="chapel"&&n.includes("antonín"))return"kaple_popovice";if(i==="way/380110467")return"kaple_prilozany";if(i==="way/358380946")return"kaple_josef";if(i==="way/358382939")return"stara_zbrojnice";if(i==="way/831217442"||(t==null?void 0:t.amenity)==="fire_station"||n.includes("hasiči"))return"nova_zbrojnice";if(i==="way/379154516"||(t==null?void 0:t.amenity)==="bus_station"||n.includes("autobusové nádraží"))return"autobusove_nadrazi";const s=ke(Ei.nadrazi.lon,Ei.nadrazi.lat);return(t==null?void 0:t.railway)==="station"||n.includes("nádraží")||Math.hypot(e.x-s.x,e.z-s.z)<35?"nadrazi":null}function tx(i,t,e,n=null){const s=new xe,o=i==="zamek"?125.87:n&&["nova_zbrojnice","stara_zbrojnice","autobusove_nadrazi","hotel_opera","od_rokyta","k_raji_405","radnice"].includes(i)?n.centerX:t.centerX,r=i==="zamek"?85.97:n&&["nova_zbrojnice","stara_zbrojnice","autobusove_nadrazi","hotel_opera","od_rokyta","k_raji_405","radnice"].includes(i)?n.centerZ:t.centerZ;if(s.position.set(o,e,r),i==="zamek"?ex(s,t):i==="kostel"?nx(s,t):i==="radnice"||(i==="stara_zbrojnice"?hx(s,t,n):i==="nova_zbrojnice"?ux(s,t,n):i==="nadrazi"?ix(s,t):i==="autobusove_nadrazi"?lx(s,t,n):i==="kaple_ohrazenice"?sx(s,t):i==="zs_breziny"?ox(s,t):i==="kaple_katerina"?rx(s,t):i==="kaple_popovice"?ax(s,t):i==="kaple_prilozany"?cx(s,t):i==="kaple_josef"?mx(s,t):i==="hotel_opera"?dx(s,t,n):i==="od_rokyta"?fx(s,t,n):i==="zdravotni_stredisko"?px(s,t):i==="k_raji_405"&&gx(s,t,n)),i!=="zamek"&&n){const a=new X({color:9142642,roughness:.9}),c=5.4,l=new k(n.length*.92,c,n.width*.92),h=new E(l,a);h.position.set(0,-c/2+.15,0),h.rotation.y=-n.angle,s.add(h)}return s.traverse(a=>{a.isMesh&&(a.castShadow=!0,a.receiveShadow=!0)}),s}function ex(i,t){i.rotation.y=-.2888;const e=Math.max(66,Math.min(92,t.width*.94)),n=Math.max(46,Math.min(72,t.depth*.92)),s=new X({color:16043883,roughness:.76}),o=new X({color:14264120,roughness:.78}),r=new X({color:16710119,roughness:.68}),a=new X({map:Ai("tile"),color:12730636,roughness:.65}),c=new X({color:1976635,roughness:.3,metalness:.2}),l=new X({color:4531993,roughness:.75}),h={wallMat:s,ochreDarkMat:o,trimMat:r,roofMat:a,winMat:c,shutterMat:l},u=15.2,d=12.5;Zo(i,0,0,e,d,u,4.6,!0,h,{longBays:11,endBays:3});const g=16.5,x=d+3.2,p=u+2.4,m=new E(new k(g,p,x),s);m.position.set(0,p/2,0),i.add(m);const v=new E(new k(g+.4,7.4,x+.4),o);v.position.set(0,-1.5,0),i.add(v);for(const z of[1.6,5.2,10,14.5,p]){const N=new E(new k(g+.5,.5,x+.5),r);N.position.set(0,z,0),i.add(N)}for(const z of[-1,1]){const N=z*(x/2+.06);for(let U=0;U<4;U++){const B=-g/2+.8+U*((g-1.6)/3),Z=new E(new k(.95,p,.35),o);Z.position.set(B,p/2,N),i.add(Z)}for(let U=-1;U<=1;U++){const B=U*4.6;if(U===0){const F=new E(new k(2.4,3.8,.35),c);F.position.set(B,1.9,N),i.add(F)}else Ss(i,B,3,N,0,h,!1);Ss(i,B,7.6,N,0,h,!0),Ss(i,B,12.2,N,0,h,!1);const Z=new E(new k(1.7,2.2,.3),c);Z.position.set(B,16,N),i.add(Z)}}const M=Rn(g+.6,x+.6,4,!1,a);M.position.set(0,p,0),i.add(M);for(const z of[-1,1]){const N=vi(g-.4,3.7,r);N.position.set(0,p,z*(x/2+.14)),z<0&&(N.rotation.y=Math.PI),i.add(N)}const _=n*.44,P=e*.36,A=d/2+_/2-1;for(const z of[-1,1]){const N=z*P;Zo(i,N,A,d,_,u-.6,3.8,!1,h,{longBays:7,endBays:3,addFrontPortal:!0,addAtticPanels:!0});const U=vi(d-.4,3.5,r);U.position.set(N,u+2.4,A+_/2+.12),i.add(U)}const C=n*.38,R=-(d/2+C/2-1);for(const z of[-1,1]){const N=z*P;Zo(i,N,R,d,C,u-1.2,3.8,!1,h,{longBays:6,endBays:3,addAtticPanels:!0});const U=vi(d-.4,3.5,r);U.position.set(N,u+1.8,R-C/2-.12),U.rotation.y=Math.PI,i.add(U)}const y=R-C/2+1.5;for(const z of[-1,1]){const N=new E(new k(1.4,4.2,1.4),r);N.position.set(z*4.5,2.1,y),i.add(N)}const w=new E(new k(P-d/2-5,1.6,.7),r);w.position.set(-(P-d/2+4.5)/2,.8,y),i.add(w);const b=w.clone();b.position.x=-w.position.x,i.add(b);const D=16;Zo(i,-e/2-D/2+2,-2,D,10.5,12.2,3.4,!0,h,{longBays:3,endBays:2})}function Ss(i,t,e,n,s,o,r=!1){const a=new xe;a.position.set(t,e,n),a.rotation.y=s;const c=new E(new k(1.9,2.7,.18),o.trimMat);a.add(c);const l=new E(new k(1.35,2.25,.24),r?o.shutterMat:o.winMat);if(a.add(l),r){const h=new E(new k(2.2,.3,.34),o.trimMat);h.position.y=1.5,a.add(h)}i.add(a)}function Zo(i,t,e,n,s,o,r,a,c,l={}){const{wallMat:h,ochreDarkMat:u,trimMat:d,roofMat:f}=c,g=l.addAtticPanels?o+3:o,x=new E(new k(n,g,s),h);x.position.set(t,g/2,e),i.add(x);const p=new E(new k(n+.4,7.4,s+.4),u);p.position.set(t,-1.5,e),i.add(p);for(const A of[2.3,6.4,10.6,o-.15,g-.15]){if(A>g)continue;const C=new E(new k(n+.5,.38,s+.5),d);C.position.set(t,A,e),i.add(C)}const m=Rn(n+.8,s+.8,r,a,f);m.position.set(t,g,e),i.add(m);const v=new E(new k(1.2,r+1.4,1.2),d);v.position.set(t+(a?n*.22:0),g+(r+1.4)/2,e+(a?0:s*.2)),i.add(v);const M=[4.3,8.5,12.6].filter(A=>A+1.5<=o),_=l.longBays||7;if(a){const A=(n-3.6)/_;for(let C=0;C<_;C++){const R=t-(_-1)*A/2+C*A;for(const y of[-1,1]){const w=e+y*(s/2+.05);M.forEach((b,D)=>Ss(i,R,b,w,0,c,D===1))}}}else{const A=(s-3.6)/_;for(let C=0;C<_;C++){const R=e-(_-1)*A/2+C*A;for(const y of[-1,1]){const w=t+y*(n/2+.05);M.forEach((b,D)=>Ss(i,w,b,R,Math.PI/2,c,D===1))}}}const P=l.endBays||3;if(!a){const A=(n-2.6)/P;for(const C of[-1,1]){const R=e+C*(s/2+.05);for(let y=0;y<=P;y++){const w=t-n/2+.65+y*((n-1.3)/P),b=new E(new k(.75,g-2.3,.26),u);b.position.set(w,2.3+(g-2.3)/2,R),i.add(b)}for(let y=0;y<P;y++){const w=t-(P-1)*A/2+y*A;if(M.forEach((b,D)=>Ss(i,w,b,R,0,c,D===1)),l.addAtticPanels){const b=new E(new k(2.2,2.1,.2),d);b.position.set(w,o+1.45,R),i.add(b)}}if(l.addFrontPortal&&C>0){const y=new E(new k(2.1,2.1,.28),c.winMat);y.position.set(t,1.05,R),i.add(y)}}}}function Rn(i,t,e,n,s){const o=i/2,r=t/2,a=new Yn;if(n){a.moveTo(-r,0),a.lineTo(r,0),a.lineTo(0,e),a.closePath();const l=new Ds(a,{depth:i,bevelEnabled:!1});return l.rotateY(Math.PI/2),l.translate(-o,0,0),new E(l,s)}a.moveTo(-o,0),a.lineTo(o,0),a.lineTo(0,e),a.closePath();const c=new Ds(a,{depth:t,bevelEnabled:!1});return c.translate(0,0,-r),new E(c,s)}function vi(i,t,e){const n=i/2,s=new Yn;s.moveTo(-n,0),s.lineTo(n,0),s.lineTo(0,t),s.closePath();const o=new qi(s);return new E(o,e)}function nx(i,t){const e=Math.max(22,Math.min(34,t.width*.88)),n=Math.max(30,Math.min(46,t.depth*.88)),s=e*.48,o=Math.max(s*.94,n*.46),r=new X({color:16446432,roughness:.78}),a=new X({color:14854203,roughness:.74}),c=new X({color:3883596,roughness:.48,metalness:.25}),l=new X({color:5397352,roughness:.45,metalness:.3}),h=new X({color:1976635,roughness:.35,metalness:.2}),u=new X({color:16436245,roughness:.25,metalness:.8});new X({color:16317180,roughness:.3});const d=.24,f=-Math.PI/2+d,g=Math.PI*2-d*2,x=new E(new Gt(s+.5,s+.7,7.4,24,1,!0,f,g),a);x.scale.set(1,1,o/s),x.position.set(0,-1.3,-n*.04),i.add(x);const p=new E(new Gt(s+.52,s+.52,.35,24,1,!1,f,g),a);p.scale.set(1,1,o/s),p.position.set(0,2.25,-n*.04),i.add(p);const m=14.5,v=new E(new Gt(s,s,m,24,1,!0,f,g),r);v.scale.set(1,1,o/s),v.position.set(0,2.4+m/2,-n*.04),i.add(v);const M=document.createElement("canvas");M.width=512,M.height=256;const _=M.getContext("2d");_.fillStyle="#e7d8c5",_.fillRect(0,0,512,256);const P=_.createLinearGradient(0,0,0,72);P.addColorStop(0,"#c29b70"),P.addColorStop(.5,"#9f7b65"),P.addColorStop(1,"#d8c3a5"),_.fillStyle=P,_.fillRect(0,0,512,72);for(let xt=0;xt<4;xt++){const K=xt*128;_.fillStyle="#b98374",_.fillRect(K+6,72,24,184),_.fillStyle="#d4af37",_.fillRect(K+4,72,28,12),_.fillStyle="#5c4033",_.fillRect(K+48,110,54,95)}const A=new en(M);A.wrapS=an,A.colorSpace=Ce,A.repeat.set(3,1);const C=new X({map:A,roughness:.72,side:$e}),R=new E(new Gt(s-.55,s-.55,m+2.4,24,1,!0,f,g),C);R.scale.set(1,1,o/s),R.position.set(0,(m+2.4)/2,-n*.04),i.add(R);const y=12;for(let xt=0;xt<y;xt++){const K=xt/y*Math.PI*2;if(xt!==6){const de=Math.cos(K)*s,Yt=-n*.04+Math.sin(K)*o,$t=new E(new k(1.15,m,.7),a);$t.position.set(de,2.4+m/2,Yt),$t.rotation.y=-K+Math.PI/2,i.add($t)}const Et=K+Math.PI/y,zt=Math.cos(Et)*(s-.05),Lt=-n*.04+Math.sin(Et)*(o-.05),Kt=new E(new k(1.7,4.4,.4),h);Kt.position.set(zt,10.5,Lt),Kt.rotation.y=-Et+Math.PI/2,i.add(Kt)}const w=new E(new Gt(s+.8,s+.4,1.2,24),a);w.scale.set(1,1,o/s),w.position.set(0,17.3,-n*.04),i.add(w);const b=s*.82,D=o*.82,z=new X({color:16446432,roughness:.75,side:Ae}),N=new E(new Gt(b,b,5.2,24,1,!0),z);N.scale.set(1,1,D/b),N.position.set(0,20.5,-n*.04),i.add(N);for(let xt=0;xt<10;xt++){const K=xt/10*Math.PI*2,Et=Math.cos(K)*b,zt=-n*.04+Math.sin(K)*D,Lt=new E(new k(1.5,3,.4),h);Lt.position.set(Et,20.5,zt),Lt.rotation.y=-K+Math.PI/2,i.add(Lt)}const U=new E(new Gt(b+.6,b+.2,.9,24),a);U.scale.set(1,1,D/b),U.position.set(0,23.3,-n*.04),i.add(U);const B=new xe;B.position.set(0,23.6,-n*.04),B.scale.set(1,1.05,D/b);const Z=new E(new We(b*.98,24,14,0,Math.PI*2,0,Math.PI*.5),c);B.add(Z);const F=document.createElement("canvas");F.width=512,F.height=512;const rt=F.getContext("2d"),pt=rt.createRadialGradient(256,256,24,256,256,256);pt.addColorStop(0,"#fef3c7"),pt.addColorStop(.35,"#e6b87d"),pt.addColorStop(.7,"#9c6b4e"),pt.addColorStop(1,"#6b4c3b"),rt.fillStyle=pt,rt.fillRect(0,0,512,512),rt.strokeStyle="rgba(250, 204, 21, 0.45)",rt.lineWidth=6;for(let xt=80;xt<=230;xt+=50)rt.beginPath(),rt.arc(256,256,xt,0,Math.PI*2),rt.stroke();const Ct=new en(F);Ct.colorSpace=Ce;const Ft=new X({map:Ct,roughness:.7,side:$e}),se=new E(new We(b*.94,24,14,0,Math.PI*2,0,Math.PI*.5),Ft);B.add(se);for(let xt=0;xt<12;xt++){const K=xt/12*Math.PI*2,Et=new E(new zn(b*.985,.22,6,16,Math.PI*.5),l);Et.rotation.y=K,B.add(Et)}i.add(B);const tt=23.6+b*1.05,it=new E(new Gt(2.7,2.9,1,12),a);it.position.set(0,tt-.3,-n*.04),i.add(it);const ft=new E(new Gt(2.3,2.4,4.4,12),r);ft.position.set(0,tt+2.2,-n*.04),i.add(ft);for(let xt=0;xt<6;xt++){const K=xt/6*Math.PI*2,Et=new E(new k(.9,2.4,.3),h);Et.position.set(Math.cos(K)*2.25,tt+2.2,-n*.04+Math.sin(K)*2.25),Et.rotation.y=-K+Math.PI/2,i.add(Et)}const mt=new E(new Gt(2.65,2.4,.55,12),a);mt.position.set(0,tt+4.4,-n*.04),i.add(mt);const at=gr(2.8,4.2,c);at.position.set(0,tt+4.3,-n*.04),i.add(at);const _t=Cn(2.2,u);_t.position.set(0,tt+8.5,-n*.04),i.add(_t);const gt=7.8,Dt=32.5,H=-s*.96,$=o*.92,L=-n*.04,yt=()=>{const xt=document.createElement("canvas");xt.width=256,xt.height=256;const K=xt.getContext("2d");K.fillStyle="#e2a83b",K.fillRect(0,0,256,256),K.fillStyle="rgba(120, 72, 10, 0.28)";for(let zt=16;zt<256;zt+=32)K.fillRect(0,zt,256,3);K.fillStyle="rgba(255, 240, 195, 0.22)";for(let zt=19;zt<256;zt+=32)K.fillRect(0,zt,256,2);const Et=new en(xt);return Et.wrapS=an,Et.wrapT=an,Et.repeat.set(1,2),Et.colorSpace=Ce,Et},lt=()=>{const xt=document.createElement("canvas");xt.width=128,xt.height=192;const K=xt.getContext("2d");K.fillStyle="#2b2420",K.fillRect(0,0,128,192);const Et=K.createLinearGradient(0,0,128,192);Et.addColorStop(0,"#3e4756"),Et.addColorStop(.5,"#272c35"),Et.addColorStop(1,"#1e2229"),K.fillStyle=Et,K.fillRect(8,8,112,176),K.fillStyle="#5c432d";for(let Lt=36;Lt<112;Lt+=28)K.fillRect(Lt,8,4,176);for(let Lt=38;Lt<176;Lt+=34)K.fillRect(8,Lt,112,4);const zt=new en(xt);return zt.colorSpace=Ce,zt},Pt=()=>{const xt=document.createElement("canvas");xt.width=128,xt.height=256;const K=xt.getContext("2d");K.fillStyle="#52341e",K.fillRect(0,0,128,256),K.fillStyle="#3b2313";for(let zt=16;zt<128;zt+=16)K.fillRect(zt,0,2,256);K.fillRect(62,0,4,256),K.strokeStyle="rgba(30, 16, 8, 0.45)",K.lineWidth=4,K.beginPath(),K.moveTo(8,240),K.lineTo(60,140),K.moveTo(120,240),K.lineTo(68,140),K.stroke();const Et=new en(xt);return Et.colorSpace=Ce,Et},vt=()=>{const xt=document.createElement("canvas");xt.width=512,xt.height=512;const K=xt.getContext("2d"),Et=256,zt=256,Lt=K.createRadialGradient(Et,zt,30,Et,zt,248);Lt.addColorStop(0,"#eef4f8"),Lt.addColorStop(.75,"#d5e1eb"),Lt.addColorStop(1,"#bccbd8"),K.fillStyle=Lt,K.beginPath(),K.arc(Et,zt,248,0,Math.PI*2),K.fill(),K.strokeStyle="#1e293b",K.lineWidth=6,K.beginPath(),K.arc(Et,zt,238,0,Math.PI*2),K.stroke(),K.lineWidth=3,K.beginPath(),K.arc(Et,zt,214,0,Math.PI*2),K.stroke(),K.strokeStyle="#b48224",K.lineWidth=3,K.beginPath(),K.arc(Et,zt,138,0,Math.PI*2),K.stroke();for(let Yt=0;Yt<60;Yt++){const $t=Yt/60*Math.PI*2,T=Yt%5===0;K.save(),K.translate(Et,zt),K.rotate($t),K.fillStyle="#0f172a",T?K.fillRect(-4,-236,8,22):K.fillRect(-1.5,-234,3,14),K.restore()}const Kt=["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"];K.fillStyle="#0f172a",K.font="bold 36px Georgia, serif",K.textAlign="center",K.textBaseline="middle";for(let Yt=0;Yt<12;Yt++){const $t=Yt/12*Math.PI*2;K.save(),K.translate(Et,zt),K.rotate($t),K.fillText(Kt[Yt],0,-172),K.restore()}const de=new en(xt);return de.colorSpace=Ce,de},Vt=new X({map:yt(),roughness:.78}),bt=new X({map:lt(),roughness:.42,metalness:.15}),I=new X({map:Pt(),roughness:.78}),S=new X({map:vt(),roughness:.35}),Y=(xt,K,Et,zt,Lt,Kt,de=!1,Yt=!0)=>{const $t=zt/2,T=Math.max(.4,Lt-$t),V=.22;for(const W of[-1,1]){const wt=new E(new k(.16,T,V),a);wt.position.set(xt-.06,K+T/2,Et+W*(zt/2+V/2-.02)),i.add(wt)}const J=new E(new k(.12,T,zt),Kt);J.position.set(xt-.04,K+T/2,Et),i.add(J);const j=new E(new Gt($t,$t,.12,14,1,!1,0,Math.PI),Kt);if(j.rotation.z=Math.PI/2,j.position.set(xt-.04,K+T,Et),i.add(j),Yt){const W=new E(new zn($t+.16,.14,6,14,Math.PI),a);W.rotation.y=Math.PI/2,W.position.set(xt-.08,K+T,Et),i.add(W);const wt=new E(new k(.2,.42,.3),a);wt.position.set(xt-.1,K+T+$t+.16,Et),i.add(wt)}if(de){const W=new E(new k(.26,.24,zt+.65),a);W.position.set(xt-.1,K-.12,Et),i.add(W)}};for(const xt of[-1,1]){const K=H,Et=L+xt*$,zt=K-gt/2,Lt=11.2,Kt=new E(new k(gt+.12,Lt+5,gt+.12),Vt);Kt.position.set(K,(Lt-5)/2,Et),i.add(Kt);const de=new E(new k(gt+.45,5.9,gt+.45),a);de.position.set(K,-2.05,Et),i.add(de);const Yt=new E(new k(.14,2.5,1.55),I);Yt.position.set(zt-.08,1.25,Et),i.add(Yt);const $t=new E(new k(.12,2.7,1.85),a);$t.position.set(zt-.05,1.35,Et),i.add($t);const T=new E(new k(.14,.85,.9),bt);T.position.set(zt-.08,3.65,Et),i.add(T);const V=new E(new k(.12,1.1,1.15),a);V.position.set(zt-.05,3.65,Et),i.add(V);const J=Dt-Lt,j=new E(new k(gt,J,gt),r);j.position.set(K,Lt+J/2,Et),i.add(j);for(const Je of[-1,1])for(const Be of[-1,1]){const Ne=new E(new k(1.05,J,1.05),a);Ne.position.set(K+Je*(gt/2-.36),Lt+J/2,Et+Be*(gt/2-.36)),i.add(Ne)}for(const Je of[Lt,18.8,21.2,Dt]){const Be=new E(new k(gt+.6,.75,gt+.6),a);Be.position.set(K,Je,Et),i.add(Be)}Y(zt,12.9,Et,1.9,3.4,bt,!0,!0);const W=25,wt=29.55,Ut=new X({color:988970,roughness:.35,metalness:.3});for(let Je=0;Je<4;Je++){const Be=Je*Math.PI/2,Ne=new xe;Ne.position.set(K,0,Et),Ne.rotation.y=Be;const Se=gt/2+.05,tn=new E(new k(2.3,3.8,.3),bt);tn.position.set(0,W,Se),Ne.add(tn);const Sn=new E(new Gt(1.15,1.15,.3,16,1,!1,0,Math.PI),bt);Sn.rotation.x=Math.PI/2,Sn.position.set(0,W+1.9,Se),Ne.add(Sn);const Ke=new E(new zn(1.25,.15,8,16,Math.PI),a);Ke.position.set(0,W+1.9,Se+.04),Ne.add(Ke);const Ge=new xe;Ge.position.set(0,wt,Se+.06);const Nn=new E(new zn(1.26,.13,10,32),a);Ge.add(Nn);const Hs=new E(new zn(1.14,.045,8,32),u);Hs.position.z=.03,Ge.add(Hs);const Tc=new E(new pr(1.14,32),S);Tc.position.z=.02,Ge.add(Tc);const xo=new xe;xo.position.z=.05,xo.rotation.z=.85;const Ac=new E(new k(.085,.62,.03),Ut);Ac.position.y=.25,xo.add(Ac),Ge.add(xo);const _o=new xe;_o.position.z=.065,_o.rotation.z=-.95;const Cc=new E(new k(.06,.88,.03),Ut);Cc.position.y=.36,_o.add(Cc),Ge.add(_o);const wr=new E(new Gt(.08,.08,.06,12),u);wr.rotation.x=Math.PI/2,wr.position.z=.06,Ge.add(wr);for(const Rc of[-1,1]){const Pc=new E(new k(1.35,.55,.28),a);Pc.position.set(Rc*2.55,wt-.05,Se+.04),Ne.add(Pc);const Ic=new E(new k(1.6,.24,.36),a);Ic.position.set(Rc*2.55,wt+.3,Se+.06),Ne.add(Ic)}Ne.add(Ge),i.add(Ne)}const jt=new E(new k(gt+.95,.65,gt+.95),a);jt.position.set(K,Dt+.22,Et),i.add(jt);const Xt=new E(new k(gt+1.1,.2,gt+1.1),c);Xt.position.set(K,Dt+.62,Et),i.add(Xt);const qt=gt*.66,oe=2.2,Wt=Dt+.72+oe/2,fe=new E(new k(qt,oe,qt),r);fe.position.set(K,Wt,Et),i.add(fe);for(let Je=0;Je<4;Je++){const Be=Je*Math.PI/2,Ne=new xe;Ne.position.set(K,Wt,Et),Ne.rotation.y=Be;const Se=qt/2+.04,tn=new E(new Gt(.72,.72,.14,14,1,!1,0,Math.PI),bt);tn.rotation.x=Math.PI/2,tn.position.set(0,-.35,Se),Ne.add(tn);const Sn=new E(new zn(.78,.11,6,14,Math.PI),a);Sn.position.set(0,-.35,Se+.03),Ne.add(Sn);for(const Ke of[-1,1]){const Ge=new E(new k(.55,1.7,.28),a);Ge.position.set(Ke*(qt/2+.12),-.15,Se-.12),Ge.rotation.z=Ke*.22,Ne.add(Ge)}i.add(Ne)}const ye=new E(new k(qt+.65,.42,qt+.65),a);ye.position.set(K,Dt+.72+oe+.18,Et),i.add(ye);const ve=Dt+.72+oe+.39,Ue=new E(new k(qt+.78,.14,qt+.78),c);Ue.position.set(K,ve,Et),i.add(Ue);const he=(qt+.68)*.71,ne=[new dt(he,0),new dt(he*.94,.16),new dt(he*.84,.52),new dt(he*.68,1.02),new dt(he*.44,1.48),new dt(he*.2,1.88),new dt(.05,2.35)],mn=new E(new xi(ne,4),c);mn.rotation.y=Math.PI/4,mn.position.set(K,ve+.04,Et),i.add(mn);const be=new E(new We(.24,10,10),u);be.position.set(K,ve+2.45,Et),i.add(be);const dn=Cn(1.65,u);dn.position.set(K,ve+2.65,Et),i.add(dn)}const nt=$*2-gt,ut=3.2,st=4.6,It=17,Tt=H+.2-5.6/2;if(nt>ut+1){const xt=(nt-ut)/2;for(const Yt of[-1,1]){const $t=L+Yt*(ut/2+xt/2),T=new E(new k(5.6,It,xt),r);T.position.set(H+.2,It/2,$t),i.add(T);const V=new E(new k(5.85,6,xt+.1),a);V.position.set(H+.2,-2,$t),i.add(V)}const K=new E(new k(5.6,It-st,ut),r);K.position.set(H+.2,st+(It-st)/2,L),i.add(K);const Et=new E(new k(5.9,.45,nt+.2),a);Et.position.set(H+.2,It-1,L),i.add(Et);const zt=new E(new k(6.15,.85,nt+.5),a);zt.position.set(H+.2,It+.25,L),i.add(zt);const Lt=nt/5;for(let Yt=0;Yt<=5;Yt++){const $t=L-nt/2+Yt*Lt,T=Yt===0||Yt===5?.55:.72,V=Yt===0?.28:Yt===5?-.28:0,J=new E(new k(.32,It-.8,T),a);J.position.set(Tt-.14,(It-.8)/2,$t+V),i.add(J);const j=new E(new k(.42,.55,T+.22),a);j.position.set(Tt-.16,It-1.45,$t+V),i.add(j)}const Kt=new E(new k(.5,.6,ut+.8),a);Kt.position.set(Tt-.15,st+.2,L),i.add(Kt);for(const Yt of[-1,1]){const $t=new E(new k(.5,st,.42),a);$t.position.set(Tt-.15,st/2,L+Yt*(ut/2+.18)),i.add($t)}const de=new E(new zn(ut/2+.25,.18,6,16,Math.PI),a);de.rotation.y=Math.PI/2,de.position.set(Tt-.18,st+.35,L),i.add(de);for(let Yt=0;Yt<5;Yt++){const $t=L-nt/2+(Yt+.5)*Lt;if(Yt===0||Yt===4?Y(Tt,0,$t,2.35,5.2,I,!1,!0):(Yt===1||Yt===3)&&Y(Tt,2.1,$t,1.9,3.6,bt,!0,!0),Y(Tt,10.6,$t,1.85,3.5,bt,!0,!0),Yt>=1&&Yt<=3){const T=new E(new k(.1,2.35,2.3),a);T.position.set(Tt-.04,8.75,$t),i.add(T);const V=new E(new k(.12,1.95,1.9),r);V.position.set(Tt-.06,8.75,$t),i.add(V)}}}const Rt=s*.75,ge=14.5,At=o*.72,Ot=s*.95,re=new X({color:12157812,roughness:.45}),ae=new X({color:8917815,roughness:.9}),Ht=new X({color:3875604,roughness:.75}),pe=new X({color:16317180,roughness:.55}),ce=new X({color:2696484,roughness:.6}),Ee=new E(new k(.6,ge,At),new X({color:16446432,roughness:.78}));Ee.position.set(Ot+Rt/2,ge/2,L),i.add(Ee);for(const xt of[-1,1]){const K=new E(new k(Rt,ge,.6),r);K.position.set(Ot,ge/2,L+xt*(At/2)),i.add(K)}const q=new E(new ri(o*.58,4.8,4),c);q.rotation.y=Math.PI/4,q.position.set(Ot,16.9,L),i.add(q);const Nt=document.createElement("canvas");Nt.width=256,Nt.height=256;const ht=Nt.getContext("2d");for(let xt=0;xt<4;xt++)for(let K=0;K<4;K++)ht.fillStyle=(K+xt)%2===0?"#f5ebe0":"#8c4a32",ht.fillRect(K*64,xt*64,64,64);const Mt=new en(Nt);Mt.wrapS=an,Mt.wrapT=an,Mt.colorSpace=Ce,Mt.repeat.set(14,14);const Bt=new X({map:Mt,roughness:.45}),O=new E(new Gt(s-.65,s-.65,.2,24),Bt);O.scale.set(1,1,o/s),O.position.set(0,.1,L),O.receiveShadow=!0,i.add(O);const Q=new E(new k(6.4,.2,ut+1.2),Bt);Q.position.set(H+.3,.1,L),i.add(Q);const et=new E(new k(Rt,.2,At),Bt);et.position.set(Ot,.1,L),i.add(et);const ot=new E(new k(s*2.1,.04,2.2),ae);ot.position.set(s*.18,.22,L),i.add(ot);for(let xt=0;xt<10;xt++){const K=xt/10*Math.PI*2;if(Math.abs(Math.sin(K))<.25)continue;const Et=Math.cos(K)*(s-1),zt=L+Math.sin(K)*(o-1),Lt=new E(new k(1.1,m,.9),re);Lt.position.set(Et,m/2,zt),Lt.rotation.y=-K+Math.PI/2,i.add(Lt);const Kt=new E(new k(1.35,.85,1.1),u);Kt.position.set(Et,m-.5,zt),Kt.rotation.y=-K+Math.PI/2,i.add(Kt)}for(const xt of[-1,1])for(let K=0;K<7;K++){const Et=-s*.52+K*2.2,zt=L+xt*3.4,Lt=new E(new k(.65,.55,3.8),Ht);Lt.position.set(Et,.45,zt),i.add(Lt);const Kt=new E(new k(.14,1.05,3.8),Ht);Kt.position.set(Et-.28,.72,zt),i.add(Kt)}const ct=new E(new Gt(1,.65,2.1,8),u);ct.position.set(s*.35,3.8,L-o*.42),i.add(ct);const St=new E(new k(6.2,.45,At*.72),ae);St.position.set(Ot+Rt*.15,.32,L),i.add(St);const ee=new E(new k(1.4,1.25,3.6),pe);ee.position.set(Ot+Rt*.25,1.15,L),i.add(ee);const ue=new E(new k(.9,1.8,1.1),u);ue.position.set(Ot+Rt*.32,2.3,L),i.add(ue);const Jt=new E(new k(.5,9.2,4.8),u);Jt.position.set(Ot+Rt*.43,6.2,L),i.add(Jt);const Zt=new E(new k(.55,8.2,4),ce);Zt.position.set(Ot+Rt*.42,6.2,L),i.add(Zt);for(const xt of[-1,1]){const K=new E(new Gt(.35,.45,2.6,8),pe);K.position.set(Ot+Rt*.36,3.2,L+xt*3),i.add(K)}const te=new rr(16770229,2.2,42,1.2);te.position.set(0,12,L),i.add(te);const ie=new rr(16772565,2.4,28,1.2);ie.position.set(Ot,7.5,L),i.add(ie)}function gr(i,t,e){const n=[new dt(i,0),new dt(i*.95,t*.22),new dt(i*.52,t*.5),new dt(i*.62,t*.68),new dt(i*.18,t*.92),new dt(.02,t)],s=new xi(n,12);return new E(s,e)}function Cn(i,t){const e=new xe,n=new E(new k(.16,i,.16),t);n.position.y=i/2,e.add(n);const s=new E(new k(i*.55,.16,.16),t);return s.position.y=i*.72,e.add(s),e}function ix(i,t){const e=Math.max(22,Math.min(38,t.width)),n=Math.max(11,Math.min(16,t.depth)),s=new X({color:16707722,roughness:.8}),o=new X({color:8138002,roughness:.72}),r=new X({color:4674921,roughness:.5,metalness:.4}),a=new E(new k(e,8.5,n),s);a.position.set(0,4.25,0),i.add(a);const c=new E(new k(e+1.5,2.8,n+1.5),o);c.position.set(0,9.9,0),i.add(c);const l=new E(new k(e*.36,11,n+1),s);l.position.set(0,5.5,0),i.add(l);const h=new E(new k(e+8,.35,5),r);h.position.set(0,3.6,n/2+2.5),i.add(h)}function sx(i,t){i.rotation.y=Math.PI/2;const e=Math.max(5.2,Math.min(7.2,t.width)),n=Math.max(6.8,Math.min(9.5,t.depth)),s=3.8,o=2.6,r=new X({color:15982491,roughness:.78}),a=new X({color:16317180,roughness:.7}),c=new X({color:8138002,roughness:.85}),l=new X({color:3883596,roughness:.55,metalness:.2}),h=new X({color:3875604,roughness:.75}),u=new X({color:1976635,roughness:.3,metalness:.25}),d=new X({color:6583435,roughness:.85}),f=new E(new k(e+.16,.45,n+.16),c);f.position.set(0,.225,0),i.add(f);const g=new E(new k(e,s,n),r);g.position.set(0,s/2,0),i.add(g);for(const B of[-1,1])for(const Z of[-1,1]){const F=new E(new k(.45,s,.45),a);F.position.set(B*(e/2-.18),s/2,Z*(n/2-.18)),i.add(F)}const x=new E(new k(e+.3,.28,n+.3),a);x.position.set(0,s,0),i.add(x);const p=Rn(e+.45,n+.4,o,!1,l);p.position.set(0,s+.1,0),i.add(p);for(const B of[-1,1]){const Z=vi(e-.15,o-.15,r);Z.position.set(0,s+.1,B*(n/2+.04)),B<0&&(Z.rotation.y=Math.PI),i.add(Z)}const m=n/2+.05,v=new E(new k(2.2,2.9,.16),a);v.position.set(0,1.45,m),i.add(v);const M=new E(new k(1.65,2.5,.22),h);M.position.set(0,1.25,m+.02),i.add(M);const _=new E(new Gt(.55,.55,.14,16),a);_.rotation.x=Math.PI/2,_.position.set(0,s+1.05,m+.02),i.add(_);const P=new E(new Gt(.42,.42,.18,16),u);P.rotation.x=Math.PI/2,P.position.set(0,s+1.05,m+.03),i.add(P);for(const B of[-1,1]){const Z=new E(new k(.16,.9,.75),a);Z.position.set(B*(e/2+.03),2.1,0),i.add(Z);const F=new E(new k(.2,.7,.55),u);F.position.set(B*(e/2+.04),2.1,0),i.add(F)}const A=n*.18,C=s+o-.3,R=new E(new k(1.35,.7,1.35),h);R.position.set(0,C,A),i.add(R);for(const B of[-.5,.5])for(const Z of[-.5,.5]){const F=new E(new k(.18,1.5,.18),h);F.position.set(B,C+1.1,A+Z),i.add(F)}const y=new E(new ri(.28,.42,10),d);y.position.set(0,C+1.2,A),i.add(y);const w=gr(.88,1.8,l);w.position.set(0,C+1.85,A),i.add(w);const b=Cn(.85,h);b.position.set(0,C+3.65,A),i.add(b);const D=e*.32,z=n/2+.95,N=new E(new k(.75,1.4,.75),d);N.position.set(D,.7,z),i.add(N);const U=Cn(1.35,h);U.position.set(D,1.4,z),i.add(U)}function ks(i,t,e){const n=Math.sin(i),s=Math.cos(i);return n*t+s*e<0?i+Math.PI:i}function ox(i,t){const e=ke(15.8894901,49.0947286),n=ke(15.8901323,49.0946135),s=n.x-e.x,o=n.z-e.z,r=Math.hypot(s,o),a=14.5,c=14.4,l=3.8,h=(e.x+n.x)/2,u=(e.z+n.z)/2,d=-o/r,f=s/r,g=h+d*(a/2-.4),x=u+f*(a/2-.4),p=new xe;p.position.set(g-t.centerX,0,x-t.centerZ),p.rotation.y=Math.atan2(-o,s);const m=new X({color:15985616,roughness:.78}),v=new X({color:16710888,roughness:.7}),M=new X({map:Ai("tile"),color:12131356,roughness:.58}),_=new X({color:3359061,roughness:.45,metalness:.4}),P=new X({color:1976635,roughness:.3,metalness:.25}),A=new X({color:10105874,roughness:.7}),C=new E(new k(r,c,a),m);C.position.set(0,c/2,0),p.add(C);for(const it of[.8,4.1,4.7,9.5,c]){const ft=new E(new k(r+.5,.32,a+.5),v);ft.position.set(0,it,0),p.add(ft)}const R=Rn(r-8,a+.6,l,!0,M);R.position.set(0,c,0),p.add(R);const y=11.5,w=22.5;for(const it of[-1,1]){const ft=it*(r/2-y/2),mt=a/2+w/2-1,at=new E(new k(y,c-.4,w),m);at.position.set(ft,(c-.4)/2,mt),p.add(at);const _t=Rn(y+.6,w+.6,l-.4,!1,M);_t.position.set(ft,c-.4,mt),p.add(_t);for(let gt=-1;gt<=1;gt++)for(const Dt of[2.4,7.1,11.8])for(const H of[-1,1]){const $=new E(new k(.2,2.2,1.1),P);$.position.set(ft+H*(y/2+.05),Dt,mt+gt*4.2),p.add($)}}const b=10.5,D=a+1.8,z=c+.8;for(const it of[-1,1]){const ft=it*(r/2-b/2),mt=new E(new k(b,z,D),m);mt.position.set(ft,z/2,0),p.add(mt);const at=new E(new k(b+.5,.5,D+.5),v);at.position.set(ft,z,0),p.add(at);const _t=new E(new We(b*.48,16,12,0,Math.PI*2,0,Math.PI*.5),M);_t.scale.set(1,.95,D/b),_t.position.set(ft,z+.1,0),p.add(_t);for(const Dt of[-1,1]){const H=new E(new k(b*.58,2.4,.5),v);H.position.set(ft,z+1.2,Dt*(D/2-.1)),p.add(H);const $=vi(b*.62,1.5,v);$.position.set(ft,z+2.4,Dt*(D/2+.16)),Dt<0&&($.rotation.y=Math.PI),p.add($);const L=new E(new Gt(.55,.55,.6,14),P);L.rotation.x=Math.PI/2,L.position.set(ft,z+1.35,Dt*(D/2-.05)),p.add(L)}const gt=new E(new k(2.6,2.2,2.6),_);gt.position.set(ft,z+b*.48+.8,0),p.add(gt)}const N=8.4,U=a+1.4,B=new E(new k(N,c+.4,U),m);B.position.set(0,(c+.4)/2,0),p.add(B);for(const it of[-1,1]){const ft=it*(U/2+.05),mt=it===-1;for(const Dt of[-1.6,1.6]){if(mt){const H=new E(new k(1.7,3.3,.28),A);H.position.set(Dt,1.65,ft),p.add(H)}else{const H=new E(new k(1.4,2.3,.24),P);H.position.set(Dt,2.4,ft),p.add(H)}for(const H of[7.1,11.8]){const $=new E(new k(1.4,2.5,.24),P);$.position.set(Dt,H,ft),p.add($)}}const at=new E(new k(4.8,2.4,.5),v);at.position.set(0,c+1.4,it*(U/2-.1)),p.add(at);const _t=new E(new Gt(1.8,1.8,.5,16,1,!1,0,Math.PI),M);_t.rotation.z=Math.PI/2,_t.rotation.y=Math.PI/2,_t.position.set(0,c+2.6,it*(U/2-.1)),p.add(_t);const gt=new E(new Gt(.65,.65,.6,14),P);gt.rotation.x=Math.PI/2,gt.position.set(0,c+1.6,it*(U/2-.05)),p.add(gt)}const Z=[2.4,7.1,11.8],F=[];F.push(-r/2+b*.28,-r/2+b*.72);const rt=N/2+1.2,Ct=(r/2-b-1.2-rt)/4;for(let it=0;it<5;it++)F.push(-(rt+it*Ct)),F.push(rt+it*Ct);F.push(r/2-b*.72,r/2-b*.28);for(const it of F){const mt=(Math.abs(it)>r/2-b?D:a)/2+.05;for(const at of[-1,1])for(let _t=0;_t<Z.length;_t++){const gt=Z[_t],Dt=new E(new k(1.45,2.75,.16),v);Dt.position.set(it,gt,at*mt),p.add(Dt);const H=new E(new k(1.05,2.3,.22),P);if(H.position.set(it,gt,at*(mt+.02)),p.add(H),_t===1){const $=vi(1.65,.55,v);$.position.set(it,gt+1.45,at*(mt+.1)),at<0&&($.rotation.y=Math.PI),p.add($)}}}const Ft=new X({color:6045747,roughness:.9}),se=new X({color:2255658,roughness:.88}),tt=new X({color:12131356,roughness:.65});for(const it of[-3.5,4.5]){const ft=r/2+6.5,mt=new E(new Gt(.32,.45,5.5,8),Ft);mt.position.set(ft,2.75,it),p.add(mt);const at=new E(new Vi(4.2,1),se);at.position.set(ft,8.2,it),p.add(at)}for(const it of[r/2+12,r/2+16]){const ft=new E(new k(2.1,.55,.7),tt);ft.position.set(it,.45,-a/2-1.5),p.add(ft)}i.add(p)}function rx(i,t){const e=Math.max(6.5,Math.min(9,t.width)),n=Math.max(9,Math.min(13,t.depth)),s=4.8,o=3.2,r=new X({color:16048285,roughness:.78}),a=new X({color:16317180,roughness:.7}),c=new X({map:Ai("tile"),color:12730636,roughness:.65}),l=new X({color:4531993,roughness:.75}),h=new X({color:1976635,roughness:.3}),u=new E(new k(e,s,n),r);u.position.set(0,s/2,0),i.add(u);for(const v of[-1,1])for(const M of[-1,1]){const _=new E(new k(.6,s,.6),a);_.position.set(v*(e/2-.2),s/2,M*(n/2-.2)),i.add(_)}const d=new E(new k(e+.4,.35,n+.4),a);d.position.set(0,s,0),i.add(d);const f=Rn(e+.5,n+.4,o,!1,c);f.position.set(0,s+.1,0),i.add(f);for(const v of[-1,1]){const M=vi(e-.1,o-.1,r);M.position.set(0,s+.1,v*(n/2+.05)),v<0&&(M.rotation.y=Math.PI),i.add(M)}const g=n/2+.08,x=new E(new k(1.7,2.9,.2),l);x.position.set(0,1.45,g),i.add(x);const p=new E(new Gt(.45,.45,.2,14),h);p.rotation.x=Math.PI/2,p.position.set(0,s+1.2,g),i.add(p);const m=Cn(.9,a);m.position.set(0,s+o+.1,g-.1),i.add(m)}function ax(i,t){const e=Math.max(4.8,Math.min(6.4,t.width)),n=Math.max(5.8,Math.min(7.8,t.depth)),s=3.6,o=2.2,r=new X({color:15850908,roughness:.78}),a=new X({color:16317180,roughness:.7}),c=new X({map:Ai("tile"),color:12131356,roughness:.65}),l=new X({color:3875604,roughness:.75}),h=new X({color:1976635,roughness:.3}),u=new X({color:6583435,roughness:.85}),d=new E(new k(e,s,n),r);d.position.set(0,s/2,0),i.add(d);const f=new E(new k(e+.35,.28,n+.35),a);f.position.set(0,s,0),i.add(f);const g=Rn(e+.4,n+.4,o,!1,c);g.position.set(0,s+.1,0),i.add(g);const x=2.1,p=2.8,m=n/2-x/2-.2,v=new E(new k(x,p,x),r);v.position.set(0,s+p/2+.4,m),i.add(v);const M=new E(new ri(x*.78,1.8,4),c);M.rotation.y=Math.PI/4,M.position.set(0,s+p+1.3,m),i.add(M);const _=Cn(.85,l);_.position.set(0,s+p+2.2,m),i.add(_);const P=new E(new k(.65,1,.2),h);P.position.set(0,s+p*.65+.4,m+x/2+.02),i.add(P);const A=new E(new k(1.4,2.3,.2),l);A.position.set(0,1.15,n/2+.05),i.add(A);const C=new E(new k(.7,1.3,.7),u);C.position.set(e*.35,.65,n/2+1.1),i.add(C);const R=Cn(1.4,u);R.position.set(e*.35,1.3,n/2+1.1),i.add(R)}function cx(i,t){const e=Math.max(2.6,Math.min(3.8,Math.max(t.width,t.depth)*.48)),n=3.4,s=new X({color:15983273,roughness:.78}),o=new X({map:Ai("tile"),color:12730636,roughness:.62}),r=new X({color:3883596,roughness:.5,metalness:.25}),a=new X({color:3875604,roughness:.75}),c=new E(new Gt(e,e,n,6),s);c.position.set(0,n/2,0),i.add(c);const l=new E(new ri(e+.35,2.8,6),o);l.position.set(0,n+1.4,0),i.add(l);const h=new E(new Gt(.65,.7,1.8,6),r);h.position.set(0,n+3.1,0),i.add(h);const u=gr(.8,1.5,r);u.position.set(0,n+4,0),i.add(u);const d=Cn(.8,a);d.position.set(0,n+5.5,0),i.add(d)}function lx(i,t,e){const n=e?e.length*.96:Math.max(18,Math.min(26,Math.max(t.width,t.depth)*.95)),s=e?e.thickness*.92:Math.max(6.5,Math.min(9.5,Math.min(t.width,t.depth))),o=3.8,r=new xe;r.rotation.y=e?ks(e.angle,-1,0):-Math.PI/2;const a=new X({color:10139864,roughness:.72}),c=new X({color:4674921,roughness:.45,metalness:.35}),l=new X({color:1981066,roughness:.5}),h=new X({color:13358561,roughness:.4,metalness:.5}),u=new X({color:3718648,roughness:.15,metalness:.2,transparent:!0,opacity:.55}),d=new X({color:1976635,roughness:.5,metalness:.4}),f=new X({color:14862986,roughness:.9}),g=new X({color:4145994,roughness:.92}),x=new X({color:15680580,emissive:15680580,emissiveIntensity:.8}),p=new E(new k(n,o,s),a);p.position.set(0,o/2,0),r.add(p);const m=new E(new k(n+1.4,.35,s+2.2),c);m.position.set(0,o+.55,.4),m.rotation.x=.09,r.add(m);const v=new E(new k(n*.65,.65,.25),l);v.position.set(-n*.12,o-.15,s/2+.85),r.add(v);for(let b=-2;b<=2;b++){const D=b*(n*.18),z=new E(new k(3,2.5,.16),h);z.position.set(D,1.45,s/2+.05),r.add(z);const N=new E(new k(2.65,2.2,.2),u);N.position.set(D,1.45,s/2+.06),r.add(N)}const M=new E(new k(n+12,.12,6.5),f);M.position.set(0,.06,s/2+3.25),r.add(M);const _=new E(new k(n+16,.08,8.5),g);_.position.set(0,.04,s/2+10.75),r.add(_);const P=new E(new k(n+10,.12,4.2),f);P.position.set(0,.06,s/2+17.1),r.add(P);const A=(b,D,z=0)=>{const N=new xe;N.position.set(b,0,D),N.rotation.y=z;const U=new E(new k(6.8,.14,2.1),d);U.position.set(0,2.55,0),U.rotation.x=.08,N.add(U);const B=new E(new k(6.5,2.35,.08),u);B.position.set(0,1.25,-.85),N.add(B);for(const Z of[-3.1,0,3.1]){const F=new E(new k(.12,2.55,.12),d);F.position.set(Z,1.27,-.85),N.add(F)}r.add(N)};A(-2,s/2+3.2,0),A(-1.5,s/2+16.5,Math.PI);const C=n/2+2.8,R=s/2+2.2;for(const b of[-.6,.6]){const D=new E(new k(.12,3.1,.12),d);D.position.set(C+b,1.55,R),r.add(D)}const y=new E(new k(1.7,.45,.18),d);y.position.set(C,2.85,R),r.add(y);const w=new E(new k(1.45,.28,.2),x);w.position.set(C,2.85,R),r.add(w);for(let b=0;b<3;b++){const D=new E(new Gt(.85,.85,2.1,12),h);D.rotation.z=Math.PI/2,D.position.set(n/2+4.8+b*2.2,.85,.5),r.add(D)}i.add(r)}function hx(i,t,e){const n=e?e.thickness*.94:Math.max(12,Math.min(18,t.width*.92)),s=e?e.length*.94:Math.max(9.5,Math.min(13,t.depth*.92));e&&(i.rotation.y=ks(e.angle,0,1)+Math.PI/2);const o=new X({color:14604232,roughness:.82}),r=new X({color:7893356,roughness:.9}),a=new X({color:3875604,roughness:.8}),c=3.2,l=14.5,h=-n/2+c/2,u=new E(new k(c,l,c),o);u.position.set(h,l/2,-s/2+c/2),i.add(u);const d=new E(new k(c+.5,.35,c+.5),r);d.position.set(h,l+.17,-s/2+c/2),i.add(d);const f=new E(new Gt(.45,.3,.5,10),r);f.position.set(h,l+.6,-s/2+c/2),i.add(f);for(const g of[3.5,6.5,9.5,12.2]){const x=new E(new k(1.7,1.8,.16),a);x.position.set(h,g,-s/2-.05),i.add(x)}}function ux(i,t,e){const n=e?e.length*.96:Math.max(24,Math.min(34,Math.max(t.width,t.depth)*.92)),s=e?e.thickness*.92:Math.max(10,Math.min(14,Math.min(t.width,t.depth)));e&&(i.rotation.y=ks(e.angle,-.5,.86));const o=new X({color:14870768,roughness:.78}),r=new X({color:4674921,roughness:.45,metalness:.35}),a=new X({color:14427686,roughness:.55}),c=new X({color:1976635,roughness:.4,metalness:.25}),l=new X({color:16317180,roughness:.5}),h=new X({color:988970,roughness:.2,metalness:.3}),u=n*.56,d=6.2,f=n*.22,g=new E(new k(u,d,s),o);g.position.set(f,d/2,0),i.add(g);const x=Rn(u+.8,s+1,2.8,!0,r);x.position.set(f,d,0),i.add(x);const p=s/2+.08,m=new E(new k(u-.6,.55,.45),a);m.position.set(f,4.65,p+.1),i.add(m);const v=(u-2.2)/3;for(let D=0;D<3;D++){const z=f-v+D*v,N=new E(new k(v-.85,4.35,.2),c);N.position.set(z,2.18,p),i.add(N);const U=new E(new k(v-.85,.52,.24),l);U.position.set(z,1.05,p),i.add(U);const B=new E(new k(v-.85,.22,.24),a);B.position.set(z,.11,p),i.add(B)}const M=n*.44,_=4.9,P=-n*.28,A=new E(new k(M,_,s*.9),o);A.position.set(P,_/2,0),i.add(A);const C=Rn(M+.8,s*.9+1.2,2,!0,r);C.position.set(P,_,0),i.add(C);const R=s*.9/2+.06,y=new E(new k(M*.78,.75,.18),h);y.position.set(P,2.1,R),i.add(y);const w=new E(new k(M*.72,.7,.18),h);w.position.set(P,4.3,R),i.add(w);for(const D of[-M*.42,-M*.05]){const z=new E(new Gt(.1,.1,3.6,8),a);z.position.set(P+D,1.8,R+.45),i.add(z)}const b=new E(new k(2.6,3.2,s*.65),a);b.position.set(f+u/2+1.2,1.6,0),i.add(b)}function dx(i,t,e){const n=e?e.length*.96:Math.max(24,Math.min(36,t.width*.92)),s=e?Math.min(20,e.thickness*.92):16;e&&(i.rotation.y=ks(e.angle,0,1));const o=new X({color:6043690,roughness:.78}),r=new X({color:4531993,roughness:.85}),a=new X({color:12761766,roughness:.88}),c=new X({color:1976635,roughness:.25,metalness:.35}),l=new X({color:3878703,roughness:.5,metalness:.2}),h=new X({color:16317180,roughness:.55}),u=n*.92,d=11.2,f=-n*.04,g=s/2+.12,x=u*.58,p=new E(new k(x,3.25,.22),o);p.position.set(f-u*.14,1.625,g),i.add(p);const m=u*.44,v=f-u*.2,M=new E(new k(m,.75,2.2),a);M.position.set(v,.375,g+1.15),i.add(M);const _=new E(new k(m+.2,.14,2.35),r);_.position.set(v,2.85,g+1.15),i.add(_);for(const N of[-m*.45,-m*.15,m*.15,m*.45]){const U=new E(new k(.12,2.1,.12),r);U.position.set(v+N,1.8,g+2.15),i.add(U)}const P=f+u*.28,A=u*.28,C=new E(new k(A,3,.18),c);C.position.set(P,1.5,g),i.add(C);for(const N of[-A*.48,-A*.16,A*.16,A*.48]){const U=new E(new k(.09,3.05,.24),l);U.position.set(P+N,1.52,g+.02),i.add(U)}for(let N=0;N<3;N++){const U=new E(new k(A*.9,.18,.45),a);U.position.set(P,.09+N*.16,g+1.2-N*.38),i.add(U)}const R=document.createElement("canvas");R.width=512,R.height=128;const y=R.getContext("2d");y.fillStyle="#f8fafc",y.fillRect(0,0,512,128),y.strokeStyle="#cbd5e1",y.lineWidth=6,y.strokeRect(4,4,504,120),y.fillStyle="#1e293b",y.font="bold 54px sans-serif",y.textAlign="center",y.textBaseline="middle",y.fillText("HOTEL OPERA",256,68);const w=new en(R);w.colorSpace=Ce;const b=new X({map:w,roughness:.45}),D=new E(new k(A*1.06,.95,.3),[h,h,h,h,b,h]);D.position.set(P,3.55,g+.25),i.add(D);const z=9;for(let N=0;N<z;N++){const U=f-u*.44+N/(z-1)*(u*.88),B=new E(new k(.18,.55,.22),a);B.position.set(U,d-.35,g+.06),i.add(B)}}function fx(i,t,e){const n=e?e.thickness*.92:Math.max(20,Math.min(34,t.width*.92)),s=e?e.length:Math.max(24,Math.min(40,t.depth)),o=8.6;e&&(i.rotation.y=ks(e.angle,0,1)+Math.PI/2);const r=new xe;r.position.set(0,0,s/2+.35),i.add(r);const a=new X({color:14860397,roughness:.75}),c=new X({color:6044206,roughness:.85}),l=new X({color:15047237,roughness:.72}),h=new X({color:15357964,roughness:.5}),u=new X({color:14870768,roughness:.8}),d=new X({color:1976635,roughness:.25,metalness:.3}),f=new E(new k(n*.92,2.5,.25),d);f.position.set(0,1.75,-.25),r.add(f);const g=new E(new k(n,1,.45),u);g.position.set(0,.5,1.2),r.add(g);const x=new E(new k(n,o-3.6,.4),c);x.position.set(0,3.6+(o-3.6)/2,.05),r.add(x);const p=6,m=n/p;for(let v=0;v<p;v++){const M=-n/2+m*(v+.5),_=new E(new k(m*.72,o-3.7,.38),a);_.position.set(M-m*.1,3.6+(o-3.7)/2,.35),r.add(_);const P=new E(new k(m*.2,3.2,.25),d);P.position.set(M+m*.36,6.4,.25),r.add(P);const A=new E(new k(.55,3.6,.55),l);A.position.set(M-m*.38,1.8,.25),r.add(A);const C=new E(new k(1.1,.65,.18),h);C.position.set(M,3.2,.28),r.add(C)}}function px(i,t){const e=Math.max(16,Math.min(24,t.width*.92)),n=Math.max(12,Math.min(18,t.depth*.92)),s=9.2,o=new X({color:15448405,roughness:.76}),r=new X({color:16710119,roughness:.7}),a=new X({map:Ai("tile"),color:12076328,roughness:.65}),c=new X({color:1976635,roughness:.3}),l=new E(new k(e,s,n),o);l.position.set(0,s/2,0),i.add(l);const h=new E(new k(e+.5,.45,n+.5),r);h.position.set(0,s,0),i.add(h);const u=Rn(e+.6,n+.6,3.2,!0,a);u.position.set(0,s,0),i.add(u);const d=new E(new We(3.2,14,10,0,Math.PI*2,0,Math.PI*.5),a);d.position.set(0,s+1.8,0),i.add(d);for(let f=-2;f<=2;f++)for(const g of[2.6,6.4])for(const x of[-1,1]){const p=new E(new k(1.4,2.2,.2),c);p.position.set(f*(e*.17),g,x*(n/2+.05)),i.add(p)}}function mx(i,t){const e=Math.max(5.8,Math.min(8.2,t.width)),n=Math.max(6.8,Math.min(9.5,t.depth)),s=4.6,o=2.8,r=new X({color:16117468,roughness:.78}),a=new X({color:16317180,roughness:.72}),c=new X({map:Ai("tile"),color:12076328,roughness:.65}),l=new X({color:3883596,roughness:.48,metalness:.3}),h=new X({color:3875604,roughness:.78}),u=new X({color:9741240,roughness:.85}),d=n*.65,f=new E(new k(e,s,d),r);f.position.set(0,s/2,-n*.15),i.add(f);const g=new E(new k(e+.35,.25,d+.35),c);g.position.set(0,s,-n*.15),i.add(g);const x=Rn(e+.4,d+.4,o,!1,c);x.position.set(0,s+.1,-n*.15),i.add(x);const p=-n*.15+d/2,m=vi(e-.1,o+.4,r);m.position.set(0,s+.1,p+.05),i.add(m);const v=Cn(.9,u);v.position.set(0,s+o+.45,p),i.add(v);const M=e*.34,_=3.5,P=p+M*.72,A=new E(new Gt(M,M,_,18),a);A.position.set(0,_/2,P),i.add(A);const C=new E(new ri(M+.3,1.8,18),c);C.position.set(0,_+.9,P),i.add(C);const R=new E(new k(1.7,2.35,.25),u);R.position.set(0,1.18,P+M-.02),i.add(R);const y=new E(new k(1.35,2.1,.28),h);y.position.set(0,1.05,P+M),i.add(y);const w=_+1.3,b=new E(new Gt(.62,.68,1,6),l);b.position.set(0,w+.5,P),i.add(b);const D=new E(new Gt(.58,.62,1.1,6),l);D.position.set(0,w+1.55,P),i.add(D);const z=gr(.7,1.4,l);z.position.set(0,w+2.1,P),i.add(z);const N=Cn(.75,l);N.position.set(0,w+3.5,P),i.add(N);for(let Z=0;Z<4;Z++){const F=new E(new k(2.6,.16,.42),u);F.position.set(0,.08+(3-Z)*.14,P+M+.4+Z*.4),i.add(F)}const U=new E(new k(.55,1.1,.55),u);U.position.set(-M-.7,.55,P+.3),i.add(U);const B=Cn(1.25,h);B.position.set(-M-.7,1.1,P+.3),i.add(B)}function gx(i,t,e){const n=e?e.thickness*.98:Math.max(10,Math.min(14,t.width*.94)),s=e?e.length:Math.max(8,Math.min(12,t.depth*.94)),o=Math.min(10.5,s*.95),r=6.2,a=2.8;e&&(i.rotation.y=ks(e.angle+Math.PI/2,0,-1));const c=(s-o)/2+.35,l=new xe;l.position.set(0,0,c),i.add(l);const h=new X({color:11896139,roughness:.8}),u=new X({color:15857145,roughness:.65}),d=new X({color:4531993,roughness:.68}),f=new X({color:3875604,roughness:.7}),g=new X({color:1976635,roughness:.25,metalness:.25}),x=new X({color:3359061,roughness:.2,metalness:.35}),p=new E(new k(n,r,o),h);p.position.set(0,r/2,0),l.add(p);const m=Rn(n+.4,o+.5,a,!0,d);m.position.set(0,r,0),l.add(m);for(let C=0;C<4;C++){const R=-n*.32+C*(n*.21),y=new E(new k(.95,.18,1.15),x);y.position.set(R,r+a*.52,o*.24),y.rotation.x=.52,l.add(y)}const v=o/2+.04,M=new E(new k(n*.48,2.75,.16),u);M.position.set(-n*.16,1.38,v),l.add(M);const _=new E(new k(n*.26,2.1,.2),f);_.position.set(-n*.24,1.05,v+.02),l.add(_);const P=new E(new k(n*.12,2.3,.2),g);P.position.set(-n*.02,1.15,v+.02),l.add(P);const A=(C,R,y,w)=>{const b=new E(new k(y+.35,w+.35,.14),u);b.position.set(C,R,v),l.add(b);const D=new E(new k(y,w,.18),g);D.position.set(C,R,v+.02),l.add(D)};A(n*.26,1.55,n*.22,1.45),A(-n*.26,4.35,n*.24,1.5),A(-n*.02,4.35,n*.09,1.45),A(n*.26,4.35,n*.22,1.45)}function xx(i,t){const n=[[15.883091,49.100311],[15.883006,49.100219],[15.882948,49.100165],[15.88289,49.100099],[15.882838,49.100033],[15.882809,49.100011],[15.882767,49.099994],[15.882718,49.100006],[15.882683,49.100044],[15.882663,49.100125],[15.882644,49.100203],[15.882611,49.100303],[15.882587,49.100389],[15.882577,49.100451],[15.882573,49.10048],[15.882581,49.100505],[15.882617,49.100518],[15.882693,49.100521],[15.882746,49.100508],[15.88284,49.100464],[15.882914,49.100415],[15.882985,49.100354],[15.883027,49.100327]].map(([P,A])=>ke(P,A)),s=ke(Ei.ebott.lon,Ei.ebott.lat),o=t.getSurfaceHeight(s.x,s.z),r=new xe;r.position.set(s.x,o,s.z);const a=n.map(P=>({x:P.x-s.x,z:P.z-s.z})),c=5.8,l=[{scale:.88,h:.12},{scale:.72,h:c*.28},{scale:.54,h:c*.58},{scale:.34,h:c*.84},{scale:.15,h:c}],h=[],u=[],d=a.length,f=[];for(let P=0;P<l.length;P++){const A=l[P],C=P/(l.length-1),R=[];for(const y of a){const w=y.x*A.scale,b=y.z*A.scale,z=(t.getSurfaceHeight(s.x+w,s.z+b)-o)*(1-C)+A.h;h.push(w,z,b),R.push(z)}f.push(R)}for(let P=0;P<l.length-1;P++){const A=P*d,C=(P+1)*d;for(let R=0;R<d;R++){const y=(R+1)%d;u.push(A+R,A+y,C+R),u.push(A+y,C+y,C+R)}}const g=new Pe;g.setAttribute("position",new le(h,3)),g.setIndex(u),g.computeVertexNormals();const x=new X({color:3046706,roughness:.92,side:Ae,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),p=new E(g,x);p.castShadow=!0,p.receiveShadow=!0,r.add(p);const m=new X({color:988970,roughness:.95}),v=new E(new Gt(2.3,1.6,.45,16),m);v.position.set(0,c-.12,0),r.add(v);const M=new X({color:6045747,roughness:.9}),_=new X({color:1793568,roughness:.88});for(let P=0;P<8;P++){const A=Math.floor(P/8*d),C=a[A],R=C.x*.56,y=C.z*.56,w=f[2][A],b=new E(new Gt(.18,.25,2.2,7),M);b.position.set(R,w+1,y),r.add(b);const D=new E(new Vi(1.75,1),_);D.position.set(R,w+2.8,y),r.add(D)}return i.add(r),{pos:s,baseY:o,peakH:c}}function _x(i,t,e=null){const n=new xe,s=new X({color:14078929,roughness:.92,side:Ae,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),o=new X({color:9741240,roughness:.78}),r=new X({color:959977,roughness:.15,metalness:.35}),a=new X({color:16043883,roughness:.76}),c=new X({color:16710119,roughness:.7}),l=new X({color:7887944,roughness:.65}),h=new X({color:15381256,roughness:.3,metalness:.75}),u=new X({color:6045747,roughness:.9}),d=new X({color:3046706,roughness:.88}),f=new X({color:10105874,roughness:.75}),x=[[15.89222,49.09433],[15.89333,49.09468],[15.89335,49.09424],[15.893,49.09419]].map(([at,_t])=>ke(at,_t)),p=[],m=8;for(let at=0;at<x.length;at++){const _t=x[at],gt=x[(at+1)%x.length];for(let Dt=0;Dt<m;Dt++){const H=Dt/m;p.push({x:_t.x+(gt.x-_t.x)*H,z:_t.z+(gt.z-_t.z)*H})}}const v=new Yn;p.forEach((at,_t)=>{_t===0?v.moveTo(at.x,-at.z):v.lineTo(at.x,-at.z)}),v.closePath();const M=new qi(v);M.rotateX(-Math.PI/2);const _=M.attributes.position;for(let at=0;at<_.count;at++){const _t=_.getX(at),gt=_.getZ(at);_.setY(at,t.getSurfaceHeight(_t,gt)+.08)}M.computeVertexNormals();const P=new E(M,s);P.receiveShadow=!0,P.renderOrder=1,n.add(P);const A=14.5,C=40,R=201.5,y=7.5,w=new X({color:4674921,roughness:.9,side:Ae,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),b=new Fs({color:16317180,side:Ae,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),D=new Xn(A,C,6,14);D.rotateX(-Math.PI/2);const z=D.attributes.position;for(let at=0;at<z.count;at++){const _t=R+z.getX(at),gt=y+z.getZ(at);z.setY(at,t.getSurfaceHeight(_t,gt)+.15)}D.computeVertexNormals();const N=new E(D,w);N.position.set(R,0,y),N.receiveShadow=!0,N.renderOrder=2,n.add(N);for(let at=-11.75;at<=26.8;at+=5.5)for(const _t of[197,206]){const gt=new Xn(4.4,.14);gt.rotateX(-Math.PI/2);const Dt=new E(gt,b);Dt.position.set(_t,t.getSurfaceHeight(_t,at)+.17,at),Dt.renderOrder=3,n.add(Dt)}const U=ke(15.892989,49.094367),B=t.getSurfaceHeight(U.x,U.z),Z=new E(new Gt(3.2,3.4,.85,8),o);Z.position.set(U.x,B+.425,U.z),Z.castShadow=!0,Z.receiveShadow=!0,n.add(Z);const F=new E(new Gt(2.75,2.75,.88,8),r);F.position.set(U.x,B+.45,U.z),n.add(F);const rt=new E(new Gt(.45,.55,1.9,8),o);if(rt.position.set(U.x,B+.95,U.z),n.add(rt),e){const at=[];for(let _t=0;_t<8;_t++){const gt=_t/8*Math.PI*2;at.push({x:U.x+Math.cos(gt)*3.4,z:U.z+Math.sin(gt)*3.4})}e.addBuilding({minX:U.x-3.4,maxX:U.x+3.4,minZ:U.z-3.4,maxZ:U.z+3.4,roofY:B+2.2,points:at})}for(const[at,_t]of[[-5.2,-5.2],[5.2,-5.2],[-5.2,5.2],[5.2,5.2]]){const gt=U.x+at,Dt=U.z+_t,H=t.getSurfaceHeight(gt,Dt),$=new E(new Gt(.18,.25,2.8,7),u);$.position.set(gt,H+1.4,Dt),n.add($);const L=new E(new Vi(2.1,1),d);L.position.set(gt,H+3.8,Dt),L.castShadow=!0,n.add(L),e&&e.addBuilding({minX:gt-.35,maxX:gt+.35,minZ:Dt-.35,maxZ:Dt+.35,roofY:H+5.5})}for(const[at,_t,gt]of[[-7.5,0,Math.PI/2],[7.5,0,Math.PI/2],[0,-7.5,0],[0,7.5,0]]){const Dt=new E(new k(2,.5,.65),f);if(Dt.position.set(U.x+at,B+.35,U.z+_t),Dt.rotation.y=gt,n.add(Dt),e){const H=gt===0?1:.33,$=gt===0?.33:1,L=U.x+at,yt=U.z+_t;e.addBuilding({minX:L-H,maxX:L+H,minZ:yt-$,maxZ:yt+$,roofY:B+1.1})}}const pt=ke(15.89242,49.09434),Ct=t.getSurfaceHeight(pt.x,pt.z);e&&e.addBuilding({minX:pt.x-2.3,maxX:pt.x+2.3,minZ:pt.z-1.7,maxZ:pt.z+1.7,roofY:Ct+12});const Ft=new xe;Ft.position.set(pt.x,Ct,pt.z);const se=new E(new k(4.4,2.4,3.2),a);se.position.set(0,1.2,0),Ft.add(se);const tt=new E(new k(3.8,1.7,3.28),c);tt.position.set(0,1.2,0),Ft.add(tt);const it=new E(new k(2.2,2.4,1.8),a);it.position.set(0,3.6,0),Ft.add(it);for(const at of[-1.6,1.6]){const _t=new E(new k(.95,1.1,.95),c);_t.position.set(at,2.95,0),Ft.add(_t);const gt=new E(new Gt(.28,.35,1.6,8),c);gt.position.set(at,4.3,0),Ft.add(gt)}for(const at of[-.52,.52]){const _t=new E(new Gt(.26,.32,6.2,12),l);_t.position.set(at,7.9,0),Ft.add(_t);const gt=new E(new Gt(.42,.28,.65,10),h);gt.position.set(at,11.2,0),Ft.add(gt)}const ft=new E(new Vi(.95,1),c);ft.position.set(0,12.1,0),ft.scale.set(1.3,.85,.9),Ft.add(ft);const mt=Cn(1.4,h);mt.position.set(0,12.6,0),Ft.add(mt),Ft.traverse(at=>{at.isMesh&&(at.castShadow=!0,at.receiveShadow=!0)}),n.add(Ft),i.add(n)}function vx(){const i=new Nh;i.background=new me(2300438),i.fog=new fr(2826267,.008);const t=new Yh(16776171,7886138,1.5);i.add(t);const e=new Zh(16775149,.85);e.position.set(-8,24,6),i.add(e);const n=16,s=14,o=15,r=5.5,a=new X({color:16116694,roughness:.72,side:Ae}),c=new X({color:14262339,roughness:.65}),l=new X({color:12157812,roughness:.42}),h=new X({color:16436245,roughness:.25,metalness:.8}),u=new X({color:8917815,roughness:.88}),d=new X({color:3875604,roughness:.75}),f=new X({color:16317180,roughness:.5}),g=new X({color:2696484,roughness:.55}),x=new Fs({color:16708551}),p=document.createElement("canvas");p.width=256,p.height=256;const m=p.getContext("2d");for(let S=0;S<4;S++)for(let Y=0;Y<4;Y++)m.fillStyle=(Y+S)%2===0?"#f5ebe0":"#8c4a32",m.fillRect(Y*64,S*64,64,64);const v=new en(p);v.wrapS=an,v.wrapT=an,v.colorSpace=Ce,v.repeat.set(14,14);const M=new X({map:v,roughness:.42}),_=new E(new Gt(n+.5,n+.5,.2,32),M);_.scale.set(1,1,s/n),_.position.set(0,-.1,0),i.add(_);const P=12,A=12,C=n+P*.42,R=new E(new k(P,.2,A),M);R.position.set(C,-.1,0),i.add(R);const y=document.createElement("canvas");y.width=512,y.height=256;const w=y.getContext("2d");w.fillStyle="#eadcc8",w.fillRect(0,0,512,256);const b=w.createLinearGradient(0,0,0,74);b.addColorStop(0,"#c29b70"),b.addColorStop(.5,"#9f7b65"),b.addColorStop(1,"#dec9ab"),w.fillStyle=b,w.fillRect(0,0,512,74);for(let S=0;S<4;S++){const Y=S*128;w.fillStyle="#b98374",w.fillRect(Y+6,74,24,182),w.fillStyle="#d4af37",w.fillRect(Y+4,74,28,12),w.fillStyle="#6b4f3b",w.fillRect(Y+48,114,54,92)}const D=new en(y);D.wrapS=an,D.colorSpace=Ce,D.repeat.set(3,1);const z=new X({map:D,roughness:.7,side:$e}),N=.42,U=new E(new Gt(n,n,o,32,1,!0,Math.PI/2+N,Math.PI*2-N*2),z);U.scale.set(1,1,s/n),U.position.set(0,o/2,0),i.add(U);const B=new E(new Gt(n*.85,n,.9,32,1,!0),c);B.material=new X({color:14262339,roughness:.6,side:Ae}),B.scale.set(1,1,s/n),B.position.set(0,o,0),i.add(B);const Z=n*.84,F=s*.84,rt=new E(new Gt(Z,Z,r,32,1,!0),a);rt.scale.set(1,1,F/Z),rt.position.set(0,o+r/2,0),i.add(rt);for(let S=0;S<10;S++){const Y=S/10*Math.PI*2,nt=new E(new k(1.8,3.2,.25),x);nt.position.set(Math.cos(Y)*(Z-.15),o+r/2,Math.sin(Y)*(F-.15)),nt.rotation.y=-Y+Math.PI/2,i.add(nt)}const pt=document.createElement("canvas");pt.width=512,pt.height=512;const Ct=pt.getContext("2d"),Ft=Ct.createRadialGradient(256,256,28,256,256,256);Ft.addColorStop(0,"#fef3c7"),Ft.addColorStop(.35,"#e6b87d"),Ft.addColorStop(.7,"#9c6b4e"),Ft.addColorStop(1,"#6b4c3b"),Ct.fillStyle=Ft,Ct.fillRect(0,0,512,512),Ct.strokeStyle="rgba(250, 204, 21, 0.5)",Ct.lineWidth=6;for(let S=80;S<=230;S+=50)Ct.beginPath(),Ct.arc(256,256,S,0,Math.PI*2),Ct.stroke();const se=new en(pt);se.colorSpace=Ce;const tt=new X({map:se,roughness:.65,side:$e}),it=new E(new We(Z,32,16,0,Math.PI*2,0,Math.PI*.5),tt);it.scale.set(1,.85,F/Z),it.position.set(0,o+r,0),i.add(it);for(let S=0;S<10;S++){const Y=S/10*Math.PI*2;if(Math.abs(Math.sin(Y))<.25)continue;const nt=Math.cos(Y)*(n-.7),ut=Math.sin(Y)*(s-.7),st=new E(new k(1.1,o,.9),l);st.position.set(nt,o/2,ut),st.rotation.y=-Y+Math.PI/2,i.add(st);const It=new E(new k(1.35,.9,1.15),h);It.position.set(nt,o-.5,ut),It.rotation.y=-Y+Math.PI/2,i.add(It)}const ft=new E(new k(n*2.15,.04,2.3),u);ft.position.set(2.5,.02,0),i.add(ft);for(const S of[-1,1])for(let Y=0;Y<7;Y++){const nt=-n*.55+Y*2.2,ut=S*3.5,st=new E(new k(.65,.55,4),d);st.position.set(nt,.28,ut),i.add(st);const It=new E(new k(.14,1.05,4),d);It.position.set(nt-.28,.55,ut),i.add(It)}const mt=n*.72,at=-s*.48,_t=new E(new Gt(.28,.35,3,8),l);_t.position.set(mt,1.5,at),i.add(_t);const gt=new E(new Gt(1,.65,2.1,8),h);gt.position.set(mt,3.8,at),i.add(gt);const Dt=new E(new ri(1.25,1.1,8),h);Dt.position.set(mt,6.4,at),i.add(Dt);const H=new E(new k(.6,o,A),a);H.position.set(C+P/2,o/2,0),i.add(H);for(const S of[-1,1]){const Y=new E(new k(P,o,.6),a);Y.position.set(C,o/2,S*(A/2)),i.add(Y)}const $=new E(new k(P,.4,A),a);$.position.set(C,o,0),i.add($);const L=new E(new k(6.8,.45,A*.78),u);L.position.set(C+1.4,.225,0),i.add(L);const yt=new E(new k(1.5,1.25,3.8),f);yt.position.set(C+2.6,1.05,0),i.add(yt);const lt=new E(new k(.95,1.9,1.2),h);lt.position.set(C+3.4,2.3,0),i.add(lt);const Pt=new E(new k(.5,9.8,5.2),h);Pt.position.set(C+P/2-.55,6.4,0),i.add(Pt);const vt=new E(new k(.55,8.8,4.3),g);vt.position.set(C+P/2-.6,6.4,0),i.add(vt);for(const S of[-1,1]){const Y=new E(new Gt(.35,.48,2.8,8),f);Y.position.set(C+4,3.2,S*3.2),i.add(Y)}const Vt=new E(new k(.4,4.4,3),d);Vt.position.set(-n+.25,2.2,0),i.add(Vt);const bt=new rr(16770229,2.8,50,1);bt.position.set(0,13,0),i.add(bt);const I=new rr(16772565,3,36,1);return I.position.set(C,8,0),i.add(I),{scene:i,spawnPos:new G(-11.5,0,0),rx:n,rz:s}}function Mx(i,t,e=null){const n=new xe,s=-351,o=8.5,r=104.97,a=59.22,c=.625875,l=Math.cos(c),h=Math.sin(c),u=(H,$)=>({x:s+H*l-$*h,z:o+H*h+$*l}),d=r/2,f=a/2+1.2,g=f+6.8,x=document.createElement("canvas");x.width=512,x.height=128;const p=x.getContext("2d");p.fillStyle="#a63a2b",p.fillRect(0,0,512,128),p.fillStyle="rgba(255,255,255,0.82)";for(let H=0;H<=6;H++){const $=Math.round(H/6*124)+1;p.fillRect(0,$,512,H===0||H===6?3:2)}const m=new en(x);m.wrapS=an,m.repeat.set(16,1),m.colorSpace=Ce;const v=new X({map:m,roughness:.88,side:Ae,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),M=[],_=12,P=24;for(let H=0;H<_;H++){const $=-d+H/_*r;M.push({cx:$,cz:0,nx:0,nz:1,u:H/_})}for(let H=0;H<P;H++){const $=Math.PI/2-H/P*Math.PI;M.push({cx:d,cz:0,nx:Math.cos($),nz:Math.sin($),u:1+H/P})}for(let H=0;H<_;H++){const $=d-H/_*r;M.push({cx:$,cz:0,nx:0,nz:-1,u:2+H/_})}for(let H=0;H<P;H++){const $=-Math.PI/2-H/P*Math.PI;M.push({cx:-d,cz:0,nx:Math.cos($),nz:Math.sin($),u:3+H/P})}const A=M.length,C=[],R=[],y=[];for(let H=0;H<=A;H++){const $=M[H%A],L=H===A?4:$.u,yt=u($.cx+$.nx*f,$.cz+$.nz*f),lt=u($.cx+$.nx*g,$.cz+$.nz*g);C.push(yt.x,t.getSurfaceHeight(yt.x,yt.z)+.08,yt.z),C.push(lt.x,t.getSurfaceHeight(lt.x,lt.z)+.08,lt.z),R.push(L,0,L,1)}for(let H=0;H<A;H++){const $=H*2,L=$+1,yt=$+2,lt=$+3;y.push($,L,yt,L,lt,yt)}const w=new Pe;w.setAttribute("position",new le(C,3)),w.setAttribute("uv",new le(R,2)),w.setIndex(y),w.computeVertexNormals();const b=new E(w,v);b.receiveShadow=!0,b.renderOrder=2,n.add(b);const D=new X({color:6583435,roughness:.9,side:Ae,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});for(const H of[-1,1]){const $=[],L=[],yt=u(H*d,0);$.push(yt.x,t.getSurfaceHeight(yt.x,yt.z)+.095,yt.z);for(let vt=0;vt<=P;vt++){const Vt=H===1?-Math.PI/2+vt/P*Math.PI:Math.PI/2+vt/P*Math.PI,bt=u(H*d+Math.cos(Vt)*f,Math.sin(Vt)*f);$.push(bt.x,t.getSurfaceHeight(bt.x,bt.z)+.095,bt.z)}for(let vt=1;vt<=P;vt++)L.push(0,vt,vt+1);const lt=new Pe;lt.setAttribute("position",new le($,3)),lt.setIndex(L),lt.computeVertexNormals();const Pt=new E(lt,D);Pt.receiveShadow=!0,Pt.renderOrder=3,n.add(Pt)}const z=document.createElement("canvas");z.width=1024,z.height=512;const N=z.getContext("2d");for(let H=0;H<16;H++)N.fillStyle=H%2===0?"#3f7d3a":"#4a8b44",N.fillRect(H*64,0,64,512);N.strokeStyle="rgba(255,255,255,0.92)",N.lineWidth=5;const U=18;N.strokeRect(U,U,1024-U*2,512-U*2),N.beginPath(),N.moveTo(512,U),N.lineTo(512,512-U),N.stroke(),N.beginPath(),N.arc(512,256,72,0,Math.PI*2),N.stroke(),N.fillStyle="#ffffff",N.beginPath(),N.arc(512,256,6,0,Math.PI*2),N.fill();for(const H of[-1,1]){const $=H===-1?U:1024-U;N.strokeRect(H===-1?$:$-145,116,145,280),N.strokeRect(H===-1?$:$-52,188,52,136),N.beginPath(),N.arc($-H*98,256,56,H===-1?-.65:Math.PI-.65,H===-1?.65:Math.PI+.65),N.stroke()}const B=new en(z);B.colorSpace=Ce;const Z=new X({map:B,roughness:.9,side:Ae,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),F=new Xn(r,a,16,10);F.rotateX(-Math.PI/2);const rt=F.attributes.position;for(let H=0;H<rt.count;H++){const $=rt.getX(H),L=rt.getZ(H),yt=u($,L);rt.setXYZ(H,yt.x,t.getSurfaceHeight(yt.x,yt.z)+.11,yt.z)}F.computeVertexNormals();const pt=new E(F,Z);pt.receiveShadow=!0,pt.renderOrder=4,n.add(pt);const Ct=new X({color:16317180,roughness:.35}),Ft=new X({color:14870768,roughness:.8,transparent:!0,opacity:.45,side:Ae});for(const H of[-1,1]){const lt=u(H*(d-.6),0),Pt=t.getSurfaceHeight(lt.x,lt.z)+.11,vt=new xe;vt.position.set(lt.x,Pt,lt.z),vt.rotation.y=-c+(H===1?0:Math.PI);for(const I of[-1,1]){const S=new E(new Gt(.08,.08,2.44,8),Ct);S.position.set(0,2.44/2,I*(7.32/2)),vt.add(S)}const Vt=new E(new Gt(.08,.08,7.32+.16,8),Ct);Vt.rotation.x=Math.PI/2,Vt.position.set(0,2.44,0),vt.add(Vt);const bt=new E(new Xn(7.32,2.44),Ft);bt.rotation.y=Math.PI/2,bt.position.set(1.6,2.44/2,0),vt.add(bt),n.add(vt)}const se=new X({color:14075817,roughness:.92,side:Ae,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),tt=new X({color:15195331,roughness:.9,side:Ae,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),it=[[-108,-10],[-91,-18],[-94,14]],ft=new Yn;it.forEach(([H,$],L)=>{const yt=u(H,$);L===0?ft.moveTo(yt.x,-yt.z):ft.lineTo(yt.x,-yt.z)}),ft.closePath();const mt=new qi(ft);mt.rotateX(-Math.PI/2);const at=mt.attributes.position;for(let H=0;H<at.count;H++)at.setY(H,t.getSurfaceHeight(at.getX(H),at.getZ(H))+.06);mt.computeVertexNormals();const _t=new E(mt,se);_t.receiveShadow=!0,n.add(_t);for(const[H,$,L]of[[-98,-6,3.6],[-96,3,4.4]]){const yt=u(H,$),lt=new pr(L,20);lt.rotateX(-Math.PI/2);const Pt=new E(lt,tt);Pt.position.set(yt.x,t.getSurfaceHeight(yt.x,yt.z)+.08,yt.z),n.add(Pt)}const gt=new X({color:9741240,roughness:.75}),Dt=new X({color:3359061,roughness:.6});for(const[H,$,L,yt,lt]of[[0,g+3.2,34,3.6,2.2],[-18,-40.01,6,1.8,2.1],[18,-40.01,6,1.8,2.1]]){const Pt=u(H,$),vt=t.getSurfaceHeight(Pt.x,Pt.z),Vt=new E(new k(L,lt,yt),gt);Vt.position.set(Pt.x,vt+lt/2,Pt.z),Vt.rotation.y=-c,Vt.castShadow=!0,Vt.receiveShadow=!0,n.add(Vt);const bt=new E(new k(L+.4,.25,yt+.5),Dt);if(bt.position.set(Pt.x,vt+lt+.15,Pt.z),bt.rotation.y=-c,n.add(bt),e){const I=L/2,S=yt/2,Y=[u(H-I,$-S),u(H+I,$-S),u(H+I,$+S),u(H-I,$+S)];let nt=1/0,ut=-1/0,st=1/0,It=-1/0;for(const Tt of Y)Tt.x<nt&&(nt=Tt.x),Tt.x>ut&&(ut=Tt.x),Tt.z<st&&(st=Tt.z),Tt.z>It&&(It=Tt.z);e.addBuilding({minX:nt,maxX:ut,minZ:st,maxZ:It,minY:vt-.5,maxY:vt+lt+.5,roofY:vt+lt+.5,points:Y})}}return i.add(n),n}const bn={minLat:49.08,maxLat:49.108,minLon:15.87,maxLon:15.915},wx="https://ags.cuzk.gov.cz/arcgis1/services/ORTOFOTO_WM/MapServer/WMSServer";function Qh(i,t){const{lon:e,lat:n}=$h(i,t),s=(e-bn.minLon)/(bn.maxLon-bn.minLon),o=(n-bn.minLat)/(bn.maxLat-bn.minLat),r=s>=0&&s<=1&&o>=0&&o<=1;return{u:Math.max(0,Math.min(1,s)),v:Math.max(0,Math.min(1,o)),inside:r}}async function yx(){const e=document.createElement("canvas");e.width=1024*4,e.height=1024*4;const n=e.getContext("2d"),s=(bn.maxLat-bn.minLat)/4,o=(bn.maxLon-bn.minLon)/4,r=[];for(let a=0;a<4;a++)for(let c=0;c<4;c++){const l=bn.maxLat-a*s,h=l-s,u=bn.minLon+c*o,d=u+o,f=`${wx}?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=0&STYLES=&CRS=EPSG:4326&BBOX=${h.toFixed(6)},${u.toFixed(6)},${l.toFixed(6)},${d.toFixed(6)}&WIDTH=1024&HEIGHT=1024&FORMAT=image/jpeg`;r.push(Sx(f).then(g=>{n.drawImage(g,c*1024,a*1024,1024,1024)}))}try{await Promise.all(r);const a=new en(e);return a.colorSpace=Ce,a.anisotropy=4,a.needsUpdate=!0,a}catch{return null}}function Sx(i){return new Promise((t,e)=>{const n=new Image;n.crossOrigin="anonymous",n.onload=()=>t(n),n.onerror=()=>e(new Error("WMS image load failed")),n.src=i})}const ql={primary:{width:9,color:3359061,yOffset:.28},secondary:{width:7.5,color:4148059,yOffset:.26},tertiary:{width:6.5,color:4674921,yOffset:.24},residential:{width:5.2,color:6583435,yOffset:.22},unclassified:{width:4.8,color:6583435,yOffset:.21},service:{width:3.6,color:7893356,yOffset:.19},track:{width:3,color:9584654,yOffset:.18},footway:{width:1.8,color:11051678,yOffset:.16},path:{width:1.6,color:11051678,yOffset:.16},cycleway:{width:2.2,color:10105874,yOffset:.18}},Ex={ochre:"#e2a83b",terracotta:"#b84528",cream:"#f5ebd6",beige:"#e6d7b9",grey:"#94a3b8",gray:"#94a3b8",brown:"#7c4a2d",red:"#b91c1c",yellow:"#f4cf6b",orange:"#ea580c",white:"#f8fafc",black:"#1e293b",green:"#15803d",blue:"#1d4ed8"};async function bx(i,t,e){var R,y,w;let n=null,s="map.geojson";for(const b of["map.geojson","/map.geojson","game/dist/map.geojson","/game/dist/map.geojson","game/public/map.geojson","/game/public/map.geojson","export.geojson","/export.geojson"])try{const D=await fetch(b);if(D.ok){const z=await D.json();if((R=z==null?void 0:z.features)!=null&&R.length){n=z,s=b;break}}}catch{}if(!n)throw new Error("Nepodařilo se načíst map.geojson ani export.geojson");const o=[];for(const b of n.features){const D=b.properties||{},z=b.geometry;if((z==null?void 0:z.type)==="LineString"&&D.waterway&&((y=z.coordinates)==null?void 0:y.length)>=2){const N=D.waterway==="river",U=N?5.5:2.1,B=N?3.2:2.2,Z=N?1.45:.95,F=z.coordinates.map(([tt,it])=>ke(tt,it)),rt=[];let pt=1/0,Ct=-1/0,Ft=1/0,se=-1/0;for(let tt=0;tt<F.length;tt++){const it=F[tt];if(it.x<pt&&(pt=it.x),it.x>Ct&&(Ct=it.x),it.z<Ft&&(Ft=it.z),it.z>se&&(se=it.z),tt<F.length-1){const ft=F[tt+1],mt=ft.x-it.x,at=ft.z-it.z,_t=mt*mt+at*at;_t>1e-4&&rt.push({ax:it.x,az:it.z,dx:mt,dz:at,lenSq:_t})}}if(rt.length>0){const tt=U+B+2;o.push({minX:pt-tt,maxX:Ct+tt,minZ:Ft-tt,maxZ:se+tt,halfWidth:U,bankWidth:B,depth:Z,segs:rt})}}}t.setWaterways(o);const r=new Map,a=new Map,c=[],l=new Map,h=[],u=[],d=[],f=[],g=[],x=new xe,p=new xe;let m=0,v=0,M=0,_=0;for(const b of n.features){const D=b.properties||{},z=b.geometry;if(!(!z||!z.coordinates)){if(z.type==="Polygon"&&D.building){const N=z.coordinates[0];if(!N||N.length<4)continue;const U=N.slice(0,-1).map(([I,S])=>ke(I,S)),B=qo(U),Z=t.getHeight(B.centerX,B.centerZ),F=Qg(b.id,D,{x:B.centerX,z:B.centerZ});let rt=null;if(F==="od_rokyta"){const nt=-15.110000000000007,ut=Math.hypot(-14.11,nt),st=-nt/ut,It=-14.11/ut,Tt=5.74*st+-50.87*It,Rt=Cx(U,st,It,Tt+1.8);Rt&&Rt.length>=3&&(rt=Rt)}const pt=Px(U),Ct=Math.hypot(B.centerX,B.centerZ),Ft=Math.abs(Math.sin(B.centerX*12.9898+B.centerZ*78.233)*43758.5453)%1,se=F==="hotel_opera"?"hotel_opera":F==="radnice"?"radnice":Lx(D,pt,Ct),tt=F==="zs_breziny"?12.8:F==="k_raji_405"?5.8:F==="radnice"?8.8:F==="stara_zbrojnice"?6.8:F==="od_rokyta"?8.6:F==="hotel_opera"?11.2:Ix(D,se,pt),it=rt||U,ft=rt?qo(it):B,mt=F==="kostel"?34:F==="zamek"?19.5:F==="nadrazi"?11.5:tt+3.2,at=F&&F!=="zs_breziny"&&F!=="k_raji_405"&&F!=="radnice"&&F!=="stara_zbrojnice"&&F!=="od_rokyta"&&F!=="hotel_opera";if(e.addBuilding({minX:ft.minX,maxX:ft.maxX,minZ:ft.minZ,maxZ:ft.maxZ,points:it,roofY:Z+(F?mt:tt),skipRoofBox:!!at}),F){const I=Kg(U);if(x.add(tx(F,B,Z,I)),D.name){const S=D.name.replace(/\s*\(ve výstavbě\)/i,"");p.add(nc(S,I.centerX,Z+34,I.centerZ))}if(_++,F!=="zs_breziny"&&F!=="k_raji_405"&&F!=="radnice"&&F!=="stara_zbrojnice"&&F!=="od_rokyta"&&F!=="hotel_opera")continue}const _t=F==="zs_breziny"?Rx(U,ke(15.8898,49.09434).z):U;if(!_t||_t.length<3)continue;const gt=F==="hotel_opera"||F==="radnice"?new me(16777215):Zl(D["building:colour"],Dx(se,Ft)),Dt=I=>{if(!I)return;sa(I,gt);let S=r.get(se);S||(S=[],r.set(se,S)),S.push(I)};let H=Z;for(const I of _t){const S=t.getSurfaceHeight(I.x,I.z);S<H&&(H=S)}const $=H-1.2;if(rt){Dt(oa(rt,$,Z+3.4-$)),Dt(oa(U,Z+3.4,tt+.5-3.4));const I=Math.hypot(-8.37-5.74,-65.98- -50.87),S=new xe,Y=new X({color:13358561,roughness:.9,side:Ae}),nt=new Fs({color:16707722}),ut=new E(new k(5.2,.25,I+1.2),Y);ut.position.set((-8.37+5.74)/2-1.1,Z+3.4,(-65.98+-50.87)/2+1),ut.rotation.y=Math.atan2(-8.37-5.74,-65.98- -50.87),S.add(ut);for(const st of[-.32,0,.32]){const It=new E(new k(1.1,.08,.35),nt);It.position.set(0,-.15,st*I),ut.add(It)}i.add(S)}else Dt(oa(_t,$,Z+tt-$));const L=zx(D,se),yt=pt/Math.max(1,B.width*B.depth),lt=U.length>8||yt<.62,Pt=Math.min(3.6,Math.max(1.5,Math.min(B.width,B.depth)*.22)),vt=L==="flat"?9741240:12076328,Vt=Zl(D["roof:colour"],vt);let bt=null;if(L==="flat"||lt?bt=((w=Kl(_t,Z+tt))==null?void 0:w.toNonIndexed())||null:L==="gabled"?bt=Ux(_t,B,Z+tt,Pt):bt=Nx(_t,B,Z+tt,Pt),bt){if(Qh(B.centerX,B.centerZ).inside){const nt=bt.clone();Tx(nt),sa(nt,new me(16777215)),c.push(nt)}sa(bt,Vt);const S=L==="flat"?"flat":"tile";let Y=a.get(S);Y||(Y=[],a.set(S,Y)),Y.push(bt)}D.name&&!F&&p.add(nc(D.name,B.centerX,Z+tt+6.5,B.centerZ)),m++}else if(z.type==="LineString"&&D.highway){const N=ql[D.highway]||ql.residential,U=z.coordinates.map(([F,rt])=>ke(F,rt)),B=D.bridge==="yes"?.42:0,Z=Jl(U,N.width,N.yOffset+B,t);if(Z){let F=l.get(N.color);F||(F=[],l.set(N.color,F)),F.push(Z),v++}if(["primary","secondary","tertiary","residential","unclassified"].includes(D.highway)){let F=0;for(let rt=1;rt<U.length;rt++)F+=Math.hypot(U[rt].x-U[rt-1].x,U[rt].z-U[rt-1].z);F>=45&&h.push(U)}}else if(z.type==="LineString"&&D.waterway){const N=D.waterway==="river",U=N?11:4.2,B=N?.62:.48,Z=z.coordinates.map(([rt,pt])=>ke(rt,pt)),F=Jl(Z,U,B,t);F&&(u.push(F),d.push({pts:Z,width:U}),M++)}else if(z.type==="Polygon"&&D.natural==="water"){const N=z.coordinates[0];if(N&&N.length>=4){const U=N.slice(0,-1).map(([rt,pt])=>ke(rt,pt)),B=qo(U),Z=t.getSurfaceHeight(B.centerX,B.centerZ)+.22,F=Kl(U,Z);F&&(u.push(F),M++)}}else if(z.type==="Polygon"&&D.leisure==="park"){const N=z.coordinates[0];if(N&&N.length>=4){const U=N.slice(0,-1).map(([F,rt])=>ke(F,rt)),B=qo(U),Z=Ax(U,B,.15,t);Z&&(f.push(Z),g.push(U))}}}}for(const[b,D]of r.entries()){const z=ps(D,!1);if(!z)continue;const N=new X({map:$g(b),vertexColors:!0,roughness:.85,metalness:.04,side:Ae}),U=new E(z,N);U.castShadow=!0,U.receiveShadow=!0,i.add(U)}const P=new xe;for(const[b,D]of a.entries()){const z=ps(D,!1);if(!z)continue;const N=new X({map:Ai(b),vertexColors:!0,roughness:.78,metalness:.05,side:Ae}),U=new E(z,N);U.castShadow=!0,U.receiveShadow=!0,P.add(U)}i.add(P);const A=new xe;if(A.visible=!1,c.length>0){const b=ps(c,!1);if(b){const D=new X({color:16777215,roughness:.82,metalness:.04,side:Ae}),z=new E(b,D);z.position.y=.03,z.castShadow=!0,z.receiveShadow=!0,A.add(z),i.add(A),yx().then(N=>{N&&(D.map=N,D.needsUpdate=!0,A.visible=!0)})}}const C=[];for(const[b,D]of l.entries()){const z=ps(D,!1);if(!z)continue;const N=new X({color:b,roughness:.92,side:Ae,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),U=new E(z,N);U.receiveShadow=!0,U.renderOrder=3,i.add(U),C.push(U)}if(u.length>0){const b=ps(u,!1);if(b){const D=new X({color:165063,roughness:.2,metalness:.35,side:Ae,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),z=new E(b,D);z.receiveShadow=!0,z.renderOrder=3,i.add(z)}}if(f.length>0){const b=ps(f,!1);if(b){const D=new X({color:1409085,roughness:.95,side:Ae,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),z=new E(b,D);z.receiveShadow=!0,z.renderOrder=1,i.add(z)}}return i.add(x),i.add(p),{sourceName:s,buildingCount:m,roadCount:v,waterCount:M,landmarkCount:_,roadPaths:h,roadMeshes:C,waterPaths:d,parkPolys:g,landmarkGroup:x,toggleOrtofotoRoofs:()=>A.children.length===0?!1:(A.visible=!A.visible,A.visible)}}function Zl(i,t){if(!i||typeof i!="string")return new me(t);const e=i.trim().toLowerCase(),n=Ex[e]||e;try{return new me(n)}catch{return new me(t)}}function sa(i,t){const e=i.attributes.position.count,n=new Float32Array(e*3);for(let s=0;s<e;s++)n[s*3]=t.r,n[s*3+1]=t.g,n[s*3+2]=t.b;i.setAttribute("color",new Qe(n,3))}function Tx(i){const t=i.attributes.position,e=new Float32Array(t.count*2);for(let n=0;n<t.count;n++){const{u:s,v:o}=Qh(t.getX(n),t.getZ(n));e[n*2]=s,e[n*2+1]=o}i.setAttribute("uv",new Qe(e,2))}function Ax(i,t,e,n){if(i.length<3)return null;const s=new Yn;i.forEach((f,g)=>{g===0?s.moveTo(f.x,-f.z):s.lineTo(f.x,-f.z)}),s.closePath();const o=new qi(s);o.rotateX(-Math.PI/2);const a=o.toNonIndexed().attributes.position;let c=[];for(let f=0;f<a.count;f+=3)c.push([{x:a.getX(f),z:a.getZ(f)},{x:a.getX(f+1),z:a.getZ(f+1)},{x:a.getX(f+2),z:a.getZ(f+2)}]);const l=3.5*3.5;for(let f=0;f<10;f++){const g=[];let x=!1;for(const[p,m,v]of c){const M=(m.x-p.x)**2+(m.z-p.z)**2,_=(v.x-m.x)**2+(v.z-m.z)**2,P=(p.x-v.x)**2+(p.z-v.z)**2;if(Math.max(M,_,P)<=l){g.push([p,m,v]);continue}if(x=!0,M>=_&&M>=P){const C={x:(p.x+m.x)*.5,z:(p.z+m.z)*.5};g.push([p,C,v],[C,m,v])}else if(_>=M&&_>=P){const C={x:(m.x+v.x)*.5,z:(m.z+v.z)*.5};g.push([p,m,C],[p,C,v])}else{const C={x:(v.x+p.x)*.5,z:(v.z+p.z)*.5};g.push([p,m,C],[C,m,v])}}if(c=g,!x)break}const h=new Float32Array(c.length*9),u=new Float32Array(c.length*6);for(let f=0;f<c.length;f++){const[g,x,p]=c[f],m=n.getSurfaceHeight(g.x,g.z)+e,v=n.getSurfaceHeight(x.x,x.z)+e,M=n.getSurfaceHeight(p.x,p.z)+e,_=f*9;h[_]=g.x,h[_+1]=m,h[_+2]=g.z,h[_+3]=x.x,h[_+4]=v,h[_+5]=x.z,h[_+6]=p.x,h[_+7]=M,h[_+8]=p.z}const d=new Pe;return d.setAttribute("position",new Qe(h,3)),d.setAttribute("uv",new Qe(u,2)),d.computeVertexNormals(),d}function Cx(i,t,e,n){const s=[];for(let o=0;o<i.length;o++){const r=i[o],a=i[(o+1)%i.length],c=r.x*t+r.z*e,l=a.x*t+a.z*e,h=c>=n,u=l>=n;if(h&&u)s.push(a);else if(h&&!u){const d=(n-c)/(l-c||1e-9);s.push({x:r.x+d*(a.x-r.x),z:r.z+d*(a.z-r.z)})}else if(!h&&u){const d=(n-c)/(l-c||1e-9);s.push({x:r.x+d*(a.x-r.x),z:r.z+d*(a.z-r.z)}),s.push(a)}}return s}function Rx(i,t){const e=[];for(let n=0;n<i.length;n++){const s=i[n],o=i[(n+1)%i.length],r=s.z>=t,a=o.z>=t;if(r&&a)e.push(o);else if(r&&!a){const c=(t-s.z)/(o.z-s.z);e.push({x:s.x+c*(o.x-s.x),z:t})}else if(!r&&a){const c=(t-s.z)/(o.z-s.z);e.push({x:s.x+c*(o.x-s.x),z:t}),e.push(o)}}return e}function Px(i){let t=0;for(let e=0;e<i.length;e++){const n=i[e],s=i[(e+1)%i.length];t+=n.x*s.z-s.x*n.z}return Math.abs(t)*.5}function Ix(i,t,e){if(i.height){const n=parseFloat(String(i.height).replace(",","."));if(!Number.isNaN(n)&&n>1)return n}if(i["building:levels"]){const n=parseFloat(i["building:levels"]);if(!Number.isNaN(n)&&n>0)return n*3.2}switch(t){case"apartments":return 12.8;case"industrial":return e>900?8.2:6.8;case"garage":return 2.8;case"historic":return 8.8;case"commercial":return 7.2;default:return e>160?6.6:5.4}}function Lx(i,t,e){switch(i.building){case"apartments":return"apartments";case"industrial":case"warehouse":return"industrial";case"garage":case"garages":case"shed":return"garage";case"commercial":case"retail":return"commercial";case"school":case"public":case"civic":return"historic"}return t<55?"garage":t>450&&e>340?"industrial":e<320&&t>=80?"historic":"house"}function Dx(i,t=.5){const e=n=>n[Math.floor(t*n.length)%n.length];switch(i){case"historic":return e([16177292,15984072,14870768,16108455,16377759]);case"apartments":return e([14410732,15067115,16639626,13761253]);case"industrial":return e([9741240,7893356,11051678]);case"garage":return e([14078929,13358561,15197668]);case"commercial":return e([16708551,16639626,14742270]);default:return e([16116694,16710119,16638664,14871785,15394025,15979957])}}function zx(i,t){const e=(i["roof:shape"]||"").toLowerCase();if(e==="flat")return"flat";if(e==="gabled"||e==="half-hipped")return"gabled";if(e==="hipped"||e==="pyramidal")return"hipped";switch(t){case"apartments":case"industrial":case"garage":return"flat";case"historic":case"commercial":return"hipped";default:return"gabled"}}function oa(i,t,e){if(i.length<3)return null;const n=[],s=[],o=[];let r=0;for(let c=0;c<i.length;c++){const l=i[c],h=i[(c+1)%i.length],u=Math.hypot(h.x-l.x,h.z-l.z);if(u<.05)continue;const d=n.length/3;n.push(l.x,t,l.z,h.x,t,h.z,h.x,t+e,h.z,l.x,t+e,l.z),s.push(0,0,u,0,u,e,0,e),o.push(d,d+1,d+2),o.push(d,d+2,d+3),r+=4}if(r===0)return null;const a=new Pe;return a.setAttribute("position",new le(n,3)),a.setAttribute("uv",new le(s,2)),a.setIndex(o),a.computeVertexNormals(),a}function Ux(i,t,e,n){if(i.length<3)return null;const s=e+n,o=t.centerX,r=t.centerZ,a=t.width>=t.depth,c=a?{x:t.minX+.3,z:r}:{x:o,z:t.minZ+.3},l=a?{x:t.maxX-.3,z:r}:{x:o,z:t.maxZ-.3},h=g=>{const x=(g.x-c.x)**2+(g.z-c.z)**2,p=(g.x-l.x)**2+(g.z-l.z)**2;return x<=p?c:l},u=[],d=[];for(let g=0;g<i.length;g++){const x=i[g],p=i[(g+1)%i.length],m=h(x),v=h(p),M=Math.hypot(p.x-x.x,p.z-x.z);m===v?(u.push(x.x,e,x.z,p.x,e,p.z,m.x,s,m.z),d.push(0,0,M,0,M*.5,n*1.4)):(u.push(x.x,e,x.z,p.x,e,p.z,v.x,s,v.z,x.x,e,x.z,v.x,s,v.z,m.x,s,m.z),d.push(0,0,M,0,M,n*1.4,0,0,M,n*1.4,0,n*1.4))}const f=new Pe;return f.setAttribute("position",new le(u,3)),f.setAttribute("uv",new le(d,2)),f.computeVertexNormals(),f}function Nx(i,t,e,n){if(i.length<3)return null;const s=e+n,o=t.centerX,r=t.centerZ,a=t.width>=t.depth,c=a?t.width/Math.max(1,t.depth):t.depth/Math.max(1,t.width),l=[],h=[];if(c>1.35){const d=(a?t.width-t.depth*.65:t.depth-t.width*.65)*.35,f=a?{x:o-d,z:r}:{x:o,z:r-d},g=a?{x:o+d,z:r}:{x:o,z:r+d},x=p=>{const m=(p.x-f.x)**2+(p.z-f.z)**2,v=(p.x-g.x)**2+(p.z-g.z)**2;return m<=v?f:g};for(let p=0;p<i.length;p++){const m=i[p],v=i[(p+1)%i.length],M=x(m),_=x(v),P=Math.hypot(v.x-m.x,v.z-m.z);M===_?(l.push(m.x,e,m.z,v.x,e,v.z,M.x,s,M.z),h.push(0,0,P,0,P*.5,n*1.4)):(l.push(m.x,e,m.z,v.x,e,v.z,_.x,s,_.z,m.x,e,m.z,_.x,s,_.z,M.x,s,M.z),h.push(0,0,P,0,P,n*1.4,0,0,P,n*1.4,0,n*1.4))}}else for(let d=0;d<i.length;d++){const f=i[d],g=i[(d+1)%i.length],x=Math.hypot(g.x-f.x,g.z-f.z);l.push(f.x,e,f.z,g.x,e,g.z,o,s,r),h.push(0,0,x,0,x*.5,n*1.4)}const u=new Pe;return u.setAttribute("position",new le(l,3)),u.setAttribute("uv",new le(h,2)),u.computeVertexNormals(),u}function Ox(i,t=8){if(i.length<2)return i;const e=[i[0]];for(let n=1;n<i.length;n++){const s=i[n-1],o=i[n],r=o.x-s.x,a=o.z-s.z,c=Math.hypot(r,a);if(c>t){const l=Math.ceil(c/t);for(let h=1;h<l;h++){const u=h/l;e.push({x:s.x+r*u,z:s.z+a*u})}}e.push(o)}return e}function Jl(i,t,e,n){if(i.length<2)return null;const s=Ox(i,3),o=t/2,r=[],a=[],c=[],l=(x,p)=>{const m=p.x-x.x,v=p.z-x.z,M=Math.hypot(m,v)||1;return{tx:m/M,tz:v/M,nx:-v/M,nz:m/M}};let h=0;for(let x=0;x<s.length;x++){const p=s[x];x>0&&(h+=Math.hypot(p.x-s[x-1].x,p.z-s[x-1].z));let m,v,M=1;if(x===0){const D=l(p,s[1]);m=D.nx,v=D.nz}else if(x===s.length-1){const D=l(s[x-1],p);m=D.nx,v=D.nz}else{const D=l(s[x-1],p),z=l(p,s[x+1]);let N=D.nx+z.nx,U=D.nz+z.nz;const B=Math.hypot(N,U);if(B<1e-4)m=D.nx,v=D.nz;else{N/=B,U/=B;const Z=Math.max(.55,N*D.nx+U*D.nz);m=N,v=U,M=1/Z}}const _=o*M,P=p.x+m*_,A=p.z+v*_,C=p.x-m*_,R=p.z-v*_,y=n.getSurfaceHeight(p.x,p.z),w=Math.max(n.getSurfaceHeight(P,A),y)+e,b=Math.max(n.getSurfaceHeight(C,R),y)+e;if(r.push(P,w,A,C,b,R),a.push(0,h,1,h),x<s.length-1){const D=x*2;c.push(D,D+1,D+2),c.push(D+1,D+3,D+2)}}const u=(x,p,m)=>{const v=r.length/3,M=n.getSurfaceHeight(x.x,x.z)+e;r.push(x.x,M,x.z),a.push(.5,0);const _=Math.atan2(m,p),P=8;for(let A=0;A<=P;A++){const C=_-Math.PI/2+A/P*Math.PI,R=x.x+Math.cos(C)*o,y=x.z+Math.sin(C)*o,w=Math.max(n.getSurfaceHeight(R,y),n.getSurfaceHeight(x.x,x.z))+e;r.push(R,w,y),a.push(A/P,0),A>0&&c.push(v,v+A,v+A+1)}},d=l(s[0],s[1]);u(s[0],-d.tx,-d.tz);const f=l(s[s.length-2],s[s.length-1]);u(s[s.length-1],f.tx,f.tz);const g=new Pe;return g.setAttribute("position",new le(r,3)),g.setAttribute("uv",new le(a,2)),g.setIndex(c),g.computeVertexNormals(),g}function Kl(i,t){if(i.length<3)return null;const e=new Yn;i.forEach((s,o)=>{o===0?e.moveTo(s.x,-s.z):e.lineTo(s.x,-s.z)}),e.closePath();const n=new qi(e);return n.rotateX(-Math.PI/2),n.translate(0,t,0),n}function Fx(i,t,e=null){const n=new xe,s=new X({color:1793568,roughness:.9}),o=new X({color:3046706,roughness:.85}),r=new X({color:14668723,roughness:.95,side:Ae,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),a=new X({color:13358561,roughness:.75}),c=new X({color:959977,roughness:.15,metalness:.3}),l=new X({color:6045747,roughness:.9}),h=new X({color:2255658,roughness:.88}),u=[],d=[],f=(O,Q,et,ot,ct=0,St=.9)=>{const ee=t.getSurfaceHeight(O,Q);u.push({x:O,y:ee,z:Q,w:et,h:St,d:ot,rotY:ct})},g=(O,Q,et,ot,ct=0)=>{const St=Math.cos(-ct),ee=Math.sin(-ct),ue=-ee,Jt=St,Zt=et*.5,te=ot*.5,ie=Math.max(1,Math.ceil(et/8)),xt=[],K=[];for(let Lt=0;Lt<=ie;Lt++){const Kt=-Zt+et*Lt/ie,de=O+St*Kt,Yt=Q+ee*Kt,$t=de+ue*te,T=Yt+Jt*te,V=de-ue*te,J=Yt-Jt*te,j=t.getSurfaceHeight(de,Yt),W=Math.max(t.getSurfaceHeight($t,T),j)+.19,wt=Math.max(t.getSurfaceHeight(V,J),j)+.19;if(xt.push($t,W,T,V,wt,J),Lt<ie){const Ut=Lt*2;K.push(Ut,Ut+1,Ut+2),K.push(Ut+1,Ut+3,Ut+2)}}const Et=new Pe;Et.setAttribute("position",new le(xt,3)),Et.setIndex(K),Et.computeVertexNormals();const zt=new E(Et,r);zt.receiveShadow=!0,zt.renderOrder=4,n.add(zt)},x=new X({color:1409085,roughness:.95,side:Ae,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),p=new Xn(90,56,24,16);p.rotateX(-Math.PI/2);const m=p.attributes.position,v={x:125.87,z:85.97},M=-.2888,_=Math.cos(M),P=Math.sin(M);for(let O=0;O<m.count;O++){const Q=m.getX(O),et=m.getZ(O)+24,ot=v.x+Q*_+et*P,ct=v.z-Q*P+et*_;m.setXYZ(O,ot,t.getSurfaceHeight(ot,ct)+.11,ct)}p.computeVertexNormals();const A=new E(p,x);A.receiveShadow=!0,A.renderOrder=1,n.add(A);const C=(O,Q={},et=1.5,ot=1.6,ct=4.6)=>{const St=O.reduce((Zt,te)=>Zt+te.x,0)/O.length,ee=O.reduce((Zt,te)=>Zt+te.z,0)/O.length,ue=Zt=>{const te=St-Zt.x,ie=ee-Zt.z,xt=Math.hypot(te,ie)||1;return{x:Zt.x+te/xt*et,z:Zt.z+ie/xt*et}},Jt=O.map(ue);for(let Zt=0;Zt<Jt.length;Zt++){const te=Jt[Zt],ie=Jt[(Zt+1)%Jt.length],xt=ie.x-te.x,K=ie.z-te.z,Et=Math.hypot(xt,K),zt=-Math.atan2(K,xt),Lt=Q[Zt];if(Lt){const Kt=xt/(Et||1),de=K/(Et||1),Yt=1.75,$t=Math.max(Yt+.5,Math.min(Et-Yt-.5,(Lt.x-te.x)*Kt+(Lt.z-te.z)*de)),T=$t-Yt,V=te.x+Kt*(T*.5),J=te.z+de*(T*.5);f(V,J,T+ot*.25,ot,zt,ct);const j=Et-($t+Yt),W=ie.x-Kt*(j*.5),wt=ie.z-de*(j*.5);f(W,wt,j+ot*.25,ot,zt,ct)}else{const Kt=(te.x+ie.x)*.5,de=(te.z+ie.z)*.5;f(Kt,de,Et+ot*.6,ot,zt,ct)}}};C([{x:36.92,z:119.4},{x:73.69,z:129.62},{x:64.09,z:163.91},{x:27.36,z:153.54}],{1:{x:68.46,z:148.43},3:{x:31.69,z:138.21}}),C([{x:153.56,z:152.95},{x:180.4,z:160.6},{x:171.34,z:195.14},{x:144.74,z:187.66}],{1:{x:175.4,z:179.64},3:{x:148.75,z:171.91}});const R=ke(15.8919804,49.0930655),y=t.getSurfaceHeight(R.x,R.z),w=new E(new Gt(5.3,5.6,.75,28),a);w.position.set(R.x,y+.375,R.z),w.castShadow=!0,w.receiveShadow=!0,n.add(w);const b=new E(new Gt(4.7,4.7,.78,28),c);b.position.set(R.x,y+.39,R.z),n.add(b);const D=new E(new Gt(.45,.6,1.8,12),a);if(D.position.set(R.x,y+.9,R.z),D.castShadow=!0,n.add(D),e){const O=[];for(let Q=0;Q<12;Q++){const et=Q/12*Math.PI*2;O.push({x:R.x+Math.cos(et)*5.6,z:R.z+Math.sin(et)*5.6})}e.addBuilding({minX:R.x-5.6,maxX:R.x+5.6,minZ:R.z-5.6,maxZ:R.z+5.6,roofY:y+2.4,points:O})}const z=.27,N=Math.cos(z),U=Math.sin(z),B=(O,Q,et,ot)=>({x:O+et*N-ot*U,z:Q+et*U+ot*N}),Z=8.45,F=(O,Q,et,ot,ct,St,ee=.4)=>{const ue=Math.hypot(ct-et,St-ot),Jt=Math.max(1,Math.ceil(ue/1.2));for(let Zt=0;Zt<Jt;Zt++){const te=(Zt+.5)/Jt,ie=et+(ct-et)*te,xt=ot+(St-ot)*te,K=B(O,Q,ie,xt);if(Math.hypot(K.x-R.x,K.z-R.z)<Z)continue;const Et=Math.atan2(St-ot,ct-et);f(K.x,K.z,ue/Jt+.08,ee,-z-Et,.54)}},rt=(O,Q,et,ot,ct,St,ee=.42,ue=!0)=>{const Zt=Math.abs(ct-ot)*et/St+.08;for(let te=0;te<St;te++){const ie=ot+(ct-ot)*(te+.5)/St,xt=O+Math.cos(ie)*et,K=Q+Math.sin(ie)*et;ue&&Math.hypot(xt-R.x,K-R.z)<Z||f(xt,K,Zt,ee,Math.PI/2-ie,.54)}},pt=.28,Ct=[{cx:100.5,cz:144.2,w:15,d:17,arcStart:z+Math.PI+pt,arcEnd:z+Math.PI*1.5-pt},{cx:122.2,cz:150.4,w:15,d:17,arcStart:z+Math.PI*1.5+pt,arcEnd:z+Math.PI*2-pt},{cx:115.6,cz:173.8,w:15,d:17,arcStart:z+pt,arcEnd:z+Math.PI*.5-pt},{cx:93.8,cz:167.4,w:15,d:17,arcStart:z+Math.PI*.5+pt,arcEnd:z+Math.PI-pt}];for(const O of Ct)rt(R.x,R.z,8.6,O.arcStart,O.arcEnd,10,.44,!1);for(const O of Ct){const Q=O.w*.5,et=O.d*.5;F(O.cx,O.cz,-Q,-et,Q,-et,.44),F(O.cx,O.cz,-Q,et,Q,et,.44),F(O.cx,O.cz,-Q,-et,-Q,et,.44),F(O.cx,O.cz,Q,-et,Q,et,.44);const ot=Q*.68,ct=et*.68;F(O.cx,O.cz,-ot,-ct,-1.3,-ct,.36),F(O.cx,O.cz,1.3,-ct,ot,-ct,.36),F(O.cx,O.cz,-ot,ct,-1.3,ct,.36),F(O.cx,O.cz,1.3,ct,ot,ct,.36),F(O.cx,O.cz,-ot,-ct,-ot,-1.4,.36),F(O.cx,O.cz,-ot,1.4,-ot,ct,.36),F(O.cx,O.cz,ot,-ct,ot,-1.4,.36),F(O.cx,O.cz,ot,1.4,ot,ct,.36);const St=B(O.cx,O.cz,0,0);rt(St.x,St.z,2.2,0,Math.PI*2,14,.36,!0),rt(St.x,St.z,.85,0,Math.PI*2,8,.34,!0);for(const[ee,ue]of[[-Q*.42,-et*.42],[Q*.42,-et*.42],[-Q*.42,et*.42],[Q*.42,et*.42]]){const Jt=B(O.cx,O.cz,ee,ue);rt(Jt.x,Jt.z,1.55,0,Math.PI*1.55,8,.34,!0)}F(O.cx,O.cz,-Q*.88,0,-2.3,0,.36),F(O.cx,O.cz,2.3,0,Q*.88,0,.36),F(O.cx,O.cz,0,-et*.88,0,-2.3,.36),F(O.cx,O.cz,0,2.3,0,et*.88,.36)}const Ft=new We(.68,10,8),se=[[85.2,132.5],[83.6,138.8],[82,145.2],[80.4,151.5],[79.2,157.5],[77.6,163.8],[76,170.2],[88.8,133.5],[87.2,139.8],[85.6,146.2],[82.8,158.5],[81.2,164.8],[79.6,171.2],[136.5,146.5],[134.9,152.8],[133.3,159.2],[131.8,169.5],[130.2,175.8],[128.6,182.2],[140.2,147.5],[138.6,153.8],[137,160.2],[135.4,170.5],[133.8,176.8],[132.2,183.2]],tt=new fs(Ft,o,se.length);tt.castShadow=!0,tt.receiveShadow=!0;const it=new He;se.forEach(([O,Q],et)=>{const ot=t.getSurfaceHeight(O,Q);it.position.set(O,ot+.36,Q),it.scale.set(1,.62,1),it.updateMatrix(),tt.setMatrixAt(et,it.matrix)}),tt.instanceMatrix.needsUpdate=!0,n.add(tt);const ft=ke(15.8890079,49.0917934);t.getSurfaceHeight(ft.x,ft.z);const mt=new yc(6.4,13.5,48,2);mt.rotateX(-Math.PI/2);const at=mt.attributes.position;for(let O=0;O<at.count;O++){const Q=ft.x+at.getX(O),et=ft.z+at.getZ(O);at.setY(O,t.getSurfaceHeight(Q,et)+.2)}mt.computeVertexNormals();const _t=new E(mt,r);_t.position.set(ft.x,0,ft.z),_t.receiveShadow=!0,_t.renderOrder=4,n.add(_t);const gt=6.5,Dt=24,H=2*Math.PI*gt/Dt+.25;for(let O=0;O<Dt;O++){const Q=O/Dt*Math.PI*2,et=ft.x+Math.cos(Q)*gt,ot=ft.z+Math.sin(Q)*gt;f(et,ot,H,1.2,Math.PI/2-Q,1.35)}const $=[{angle:-2.731,len:167},{angle:-2.133,len:123},{angle:-1.39,len:142},{angle:-.49,len:135},{angle:2.684,len:109}];for(const O of $){const Q=Math.cos(O.angle),et=Math.sin(O.angle),ot=13,ct=(ot+O.len)/2,St=O.len-ot,ee=ft.x+Q*ct,ue=ft.z+et*ct;g(ee,ue,St,3.4,-O.angle);const Jt=-et,Zt=Q;for(const te of[-1,1])for(let ie=ot+8;ie<O.len-13;ie+=11){const xt=ft.x+Q*ie+Jt*te*4.5,K=ft.z+et*ie+Zt*te*4.5;d.push({x:xt,y:t.getSurfaceHeight(xt,K),z:K,scale:.85+Math.abs(Math.sin(ie+O.angle))*.45})}}const L=[[-4.3,186.9],[-6.2,208.1],[-5.3,217.4],[6.2,240.2],[12.6,253.7],[18.3,280.2],[21.7,301.9],[22.9,323.7],[20,335.3],[16.9,343],[7.2,358.9],[-.5,370],[-11.4,379.8],[-31.5,396.1],[-47.1,407.8],[-63.9,418.3],[-79.4,427.9],[-92.2,434.2],[-113.4,443.7],[-122.1,445.3],[-135.4,442.4],[-160.1,436.5],[-163.9,432],[-181,400.8],[-206.4,349.3],[-261.7,234.7],[-174.5,197.1],[-130.4,178.1],[-83.3,161.7],[-4.3,186.9]];for(let O=0;O<L.length-1;O++){const[Q,et]=L[O],[ot,ct]=L[O+1],St=ot-Q,ee=ct-et,ue=Math.hypot(St,ee),Jt=Math.max(1,Math.floor(ue/14));for(let Zt=0;Zt<Jt;Zt++){const te=(Zt+.5)/Jt,ie=Q+St*te,xt=et+ee*te,K=ft.x-ie,Et=ft.z-xt,zt=Math.hypot(K,Et)||1,Lt=ie+K/zt*3.6,Kt=xt+Et/zt*3.6;d.push({x:Lt,y:t.getSurfaceHeight(Lt,Kt),z:Kt,scale:.9+Math.abs(Math.sin(Lt*.1+Kt*.1))*.35})}}if(u.length>0){const O=new k(1,1,1),Q=new fs(O,s,u.length);Q.castShadow=!0,Q.receiveShadow=!0;const et=new He;if(u.forEach((ot,ct)=>{et.position.set(ot.x,ot.y+ot.h/2,ot.z),et.rotation.set(0,ot.rotY,0),et.scale.set(ot.w,ot.h,ot.d),et.updateMatrix(),Q.setMatrixAt(ct,et.matrix)}),Q.instanceMatrix.needsUpdate=!0,n.add(Q),e)for(const ot of u){const ct=ot.w*.5,St=ot.d*.5,ee=Math.cos(ot.rotY),ue=Math.sin(ot.rotY),Jt=[[-ct,-St],[ct,-St],[ct,St],[-ct,St]].map(([ie,xt])=>({x:ot.x+ie*ee+xt*ue,z:ot.z-ie*ue+xt*ee})),Zt=Jt.map(ie=>ie.x),te=Jt.map(ie=>ie.z);e.addBuilding({minX:Math.min(...Zt),maxX:Math.max(...Zt),minZ:Math.min(...te),maxZ:Math.max(...te),roofY:ot.y+ot.h*.5,points:Jt})}}if(d.length>0){const O=new Gt(.22,.32,3,7),Q=new Vi(2.3,1),et=new fs(O,l,d.length),ot=new fs(Q,h,d.length);et.castShadow=!0,ot.castShadow=!0,ot.receiveShadow=!0;const ct=new He;if(d.forEach((St,ee)=>{ct.position.set(St.x,St.y+1.5*St.scale,St.z),ct.rotation.set(0,ee*.7,0),ct.scale.setScalar(St.scale),ct.updateMatrix(),et.setMatrixAt(ee,ct.matrix),ct.position.set(St.x,St.y+4*St.scale,St.z),ct.scale.set(St.scale,St.scale*1.15,St.scale),ct.updateMatrix(),ot.setMatrixAt(ee,ct.matrix)}),et.instanceMatrix.needsUpdate=!0,ot.instanceMatrix.needsUpdate=!0,n.add(et),n.add(ot),e)for(const St of d){const ee=.35*St.scale;e.addBuilding({minX:St.x-ee,maxX:St.x+ee,minZ:St.z-ee,maxZ:St.z+ee,roofY:St.y+5.5*St.scale})}}const yt=new X({color:12366755,roughness:.9}),lt=new X({color:7893356,roughness:.85}),Pt=[[{x:-271.3,z:233.4},{x:-166.3,z:442},{x:-151.2,z:472.1},{x:-135.7,z:479.2},{x:-1.6,z:389.8},{x:33.3,z:365.4},{x:39,z:365.7},{x:44.6,z:372.9},{x:133.86,z:303.74}],[{x:136.51,z:301.62},{x:180.1,z:265.8},{x:184.9,z:240.3},{x:187.2,z:236.2}],[{x:190.9,z:226.6},{x:190.6,z:217},{x:185.3,z:210.3},{x:189.5,z:158.3}],[{x:189.6,z:153},{x:189.7,z:128.4},{x:189.6,z:121.1},{x:187.9,z:98.7},{x:185.1,z:81.1},{x:181.3,z:64.1},{x:179,z:54.9},{x:176.5,z:50.3},{x:174.9,z:49.1},{x:147.8,z:36},{x:145.2,z:33.2},{x:139.04,z:57.43}],[{x:130.42,z:54.87},{x:138.5,z:31.2},{x:131.5,z:31.8},{x:125.6,z:32},{x:103.8,z:34.7},{x:94.6,z:25},{x:91,z:27.5},{x:87.8,z:29.5},{x:55.5,z:48},{x:49.5,z:51.5},{x:64.5,z:62.5}]],vt=[],Vt=4,bt=.7;for(const O of Pt)for(let Q=0;Q<O.length-1;Q++){const et=O[Q],ot=O[Q+1],ct=ot.x-et.x,St=ot.z-et.z,ee=Math.hypot(ct,St),ue=Math.max(1,Math.ceil(ee/12)),Jt=-Math.atan2(St,ct);for(let Zt=0;Zt<ue;Zt++){const te=Zt/ue,ie=(Zt+1)/ue,xt=et.x+ct*te,K=et.z+St*te,Et=et.x+ct*ie,zt=et.z+St*ie,Lt=(xt+Et)*.5,Kt=(K+zt)*.5,de=Math.hypot(Et-xt,zt-K)+.15,Yt=t.getSurfaceHeight(Lt,Kt);if(vt.push({x:Lt,y:Yt,z:Kt,len:de,rotY:Jt}),e){const $t=bt*.5,T=-Math.sin(-Jt)*$t,V=Math.cos(-Jt)*$t,J=[{x:xt+T,z:K+V},{x:Et+T,z:zt+V},{x:Et-T,z:zt-V},{x:xt-T,z:K-V}];e.addBuilding({minX:Math.min(xt,Et)-$t,maxX:Math.max(xt,Et)+$t,minZ:Math.min(K,zt)-$t,maxZ:Math.max(K,zt)+$t,roofY:Yt+Vt,points:J})}}}if(vt.length>0){const O=new k(1,1,1),Q=new fs(O,yt,vt.length),et=new fs(O,lt,vt.length);Q.castShadow=!0,Q.receiveShadow=!0,et.castShadow=!0,et.receiveShadow=!0;const ot=new He;vt.forEach((ct,St)=>{ot.position.set(ct.x,ct.y+Vt*.5-.1,ct.z),ot.rotation.set(0,ct.rotY,0),ot.scale.set(ct.len,Vt,bt),ot.updateMatrix(),Q.setMatrixAt(St,ot.matrix),ot.position.set(ct.x,ct.y+Vt-.04,ct.z),ot.scale.set(ct.len+.04,.18,bt+.16),ot.updateMatrix(),et.setMatrixAt(St,ot.matrix)}),Q.instanceMatrix.needsUpdate=!0,et.instanceMatrix.needsUpdate=!0,n.add(Q),n.add(et)}const I=new X({color:8145453,roughness:.85}),S=new X({color:4860952,roughness:.9}),Y=new X({color:16317180,roughness:.72}),nt=new X({color:14870768,roughness:.65}),ut=new X({color:1976635,roughness:.5,metalness:.65}),st=({start:O,end:Q,width:et=3.2,archH:ot=1.4,plankCount:ct=30,postStep:St=3,deckMat:ee,railMat:ue})=>{const Jt=Q.x-O.x,Zt=Q.z-O.z,te=Math.hypot(Jt,Zt),ie=Math.atan2(Zt,Jt),xt=(t.getSurfaceHeight(O.x,O.z)+t.getSurfaceHeight(Q.x,Q.z))*.5+.14,K=-Math.sin(ie),Et=Math.cos(ie),zt=new xe;for(let Lt=0;Lt<ct;Lt++){const Kt=(Lt+.5)/ct,de=Math.sin(Kt*Math.PI)*ot,Yt=Math.atan2(Math.cos(Kt*Math.PI)*Math.PI*ot,te),$t=O.x+Jt*Kt,T=O.z+Zt*Kt,V=xt+de,J=new E(new k(te/ct+.03,.12,et),ee);if(J.position.set($t,V,T),J.rotation.y=-ie,J.rotation.z=Yt,J.castShadow=!0,J.receiveShadow=!0,zt.add(J),Lt%St===0||Lt===ct-1)for(const j of[-1,1]){const W=new E(new k(.11,1.05,.11),ue);W.position.set($t+K*j*(et*.46),V+.52,T+Et*j*(et*.46)),W.castShadow=!0,zt.add(W)}}for(let Lt=0;Lt<ct-1;Lt++){const Kt=(Lt+.5)/ct,de=(Lt+1.5)/ct,Yt=xt+Math.sin(Kt*Math.PI)*ot+1.02,$t=xt+Math.sin(de*Math.PI)*ot+1.02,T=Jt*(de-Kt),V=Zt*(de-Kt),J=$t-Yt,j=Math.hypot(T,V,J);for(const W of[-1,1]){const wt=O.x+Jt*((Kt+de)*.5)+K*W*(et*.46),Ut=O.z+Zt*((Kt+de)*.5)+Et*W*(et*.46),jt=(Yt+$t)*.5,Xt=new E(new k(j+.04,.09,.1),ue);Xt.position.set(wt,jt,Ut),Xt.rotation.y=-ie,Xt.rotation.z=Math.atan2(J,Math.hypot(T,V)),Xt.castShadow=!0,zt.add(Xt)}}n.add(zt),t.addBridgeSurface({ax:O.x,az:O.z,bx:Q.x,bz:Q.z,halfWidth:et*.5,getHeightAtT:Lt=>xt+Math.sin(Lt*Math.PI)*ot+.06})};st({start:{x:119.5,z:292.1},end:{x:133.2,z:301.2},width:3.2,archH:1.35,plankCount:26,postStep:3,deckMat:I,railMat:S}),st({start:{x:100.8,z:186.5},end:{x:94.2,z:212},width:3.2,archH:1.65,plankCount:36,postStep:4,deckMat:Y,railMat:nt}),st({start:{x:-2.7,z:181.6},end:{x:3.7,z:159.7},width:3.2,archH:1.45,plankCount:30,postStep:3,deckMat:I,railMat:S}),st({start:{x:10.68,z:237.6},end:{x:24.24,z:231.12},width:3.2,archH:1.25,plankCount:24,postStep:3,deckMat:I,railMat:S});const It=[{x:133.86,z:303.74,openDir:-1},{x:136.51,z:301.62,openDir:1}],Tt=-Math.atan2(301.62-303.74,136.51-133.86);for(const O of It){const Q=t.getSurfaceHeight(O.x,O.z),et=new E(new k(.95,4.35,.95),yt);et.position.set(O.x,Q+2.1,O.z),et.rotation.y=Tt,et.castShadow=!0,et.receiveShadow=!0,n.add(et);const ot=new E(new k(1.12,.22,1.12),lt);ot.position.set(O.x,Q+4.35,O.z),ot.rotation.y=Tt,ot.castShadow=!0,n.add(ot);const ct=new xe;ct.position.set(O.x,Q,O.z),ct.rotation.y=Tt+O.openDir*1.15;const St=new E(new k(1.45,2.2,.08),ut);St.position.set(-O.openDir*.72,1.25,0),St.castShadow=!0,ct.add(St),n.add(ct)}const Rt=new X({color:988970,roughness:.4,metalness:.75}),ge=[{x:189.5,z:158.3,openDir:1},{x:189.6,z:153,openDir:-1}],At=Math.PI/2;for(const O of ge){const Q=t.getSurfaceHeight(O.x,O.z),et=new E(new k(1.05,4.45,1.05),yt);et.position.set(O.x,Q+2.15,O.z),et.castShadow=!0,et.receiveShadow=!0,n.add(et);const ot=new E(new k(1.22,.24,1.22),lt);ot.position.set(O.x,Q+4.45,O.z),ot.castShadow=!0,n.add(ot);const ct=new xe;ct.position.set(O.x,Q,O.z),ct.rotation.y=At+O.openDir*1.3;const St=2.4,ee=new E(new k(St,.1,.08),Rt);ee.position.set(O.openDir*(St*.5),3.15,0),ct.add(ee);const ue=new E(new k(St,.12,.08),Rt);ue.position.set(O.openDir*(St*.5),.35,0),ct.add(ue);for(let Jt=0;Jt<=7;Jt++){const Zt=O.openDir*(.15+Jt/7*(St-.25)),te=new E(new Gt(.035,.035,2.95,6),Rt);te.position.set(Zt,1.75,0),te.castShadow=!0,ct.add(te)}n.add(ct)}const Ot=189.7,re=128.4,ae=t.getSurfaceHeight(Ot,re),Ht=new xe;Ht.position.set(Ot,ae,re),Ht.rotation.y=Math.PI/2;const pe=2.6,ce=2.5;for(const O of[-.36,.36]){const Q=new E(new k(pe,.1,.06),Rt);Q.position.set(0,ce,O),Ht.add(Q);const et=new E(new k(pe,.1,.06),Rt);et.position.set(0,.2,O),Ht.add(et);for(const ot of[-pe*.5,pe*.5]){const ct=new E(new k(.09,ce,.08),Rt);ct.position.set(ot,ce*.5+.05,O),Ht.add(ct)}for(let ot=1;ot<9;ot++){const ct=-pe*.5+ot/9*pe,St=new E(new Gt(.028,.028,ce-.1,6),Rt);St.position.set(ct,ce*.5+.1,O),Ht.add(St)}}n.add(Ht);const Ee=({start:O,end:Q,roadW:et=7.6,roadColor:ot=4148059,archLift:ct=.24})=>{const St=Q.x-O.x,ee=Q.z-O.z,ue=Math.hypot(St,ee),Jt=Math.atan2(ee,St),Zt=-Math.sin(Jt),te=Math.cos(Jt),ie=t.getSurfaceHeight(O.x,O.z)+.26,xt=t.getSurfaceHeight(Q.x,Q.z)+.26,K=qt=>(1-qt)*ie+qt*xt+Math.sin(qt*Math.PI)*ct,Et=new X({color:ot,roughness:.9,side:Ae,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),zt=12,Lt=et*.5,Kt=Lt+.5,de=[],Yt=[],$t=[],T=[];for(let qt=0;qt<=zt;qt++){const oe=qt/zt,Wt=O.x+St*oe,fe=O.z+ee*oe,ye=K(oe);if(de.push(Wt+Zt*Lt,ye,fe+te*Lt),de.push(Wt-Zt*Lt,ye,fe-te*Lt),$t.push(Wt+Zt*Kt,ye-.04,fe+te*Kt),$t.push(Wt-Zt*Kt,ye-.04,fe-te*Kt),$t.push(Wt+Zt*Kt,ye-.52,fe+te*Kt),$t.push(Wt-Zt*Kt,ye-.52,fe-te*Kt),qt<zt){const ve=qt*2;Yt.push(ve,ve+1,ve+2,ve+1,ve+3,ve+2);const Ue=qt*4,he=(qt+1)*4;T.push(Ue,Ue+1,he,Ue+1,he+1,he),T.push(Ue,he,Ue+2,Ue+2,he,he+2),T.push(Ue+1,Ue+3,he+1,Ue+3,he+3,he+1)}}const V=new Pe;V.setAttribute("position",new le(de,3)),V.setIndex(Yt),V.computeVertexNormals();const J=new E(V,Et);J.receiveShadow=!0,J.renderOrder=5,n.add(J);const j=new Pe;j.setAttribute("position",new le($t,3)),j.setIndex(T),j.computeVertexNormals();const W=new E(j,yt);W.castShadow=!0,W.receiveShadow=!0,n.add(W);const wt=new xe,Ut=Math.atan2(xt-ie,ue),jt=(O.x+Q.x)*.5,Xt=(O.z+Q.z)*.5;wt.position.set(jt,(ie+xt)*.5+ct*.5,Xt),wt.rotation.order="YXZ",wt.rotation.y=-Jt,wt.rotation.z=Ut;for(const qt of[-1,1]){const oe=qt*(Lt+.25),Wt=new E(new k(ue,.92,.44),yt);Wt.position.set(0,.42,oe),Wt.castShadow=!0,Wt.receiveShadow=!0,wt.add(Wt);const fe=new E(new k(ue+.1,.14,.56),lt);fe.position.set(0,.92,oe),fe.castShadow=!0,wt.add(fe);for(const ye of[-ue*.5+.35,0,ue*.5-.35]){const ve=new E(new k(.7,1.15,.68),lt);ve.position.set(ye,.5,oe),ve.castShadow=!0,wt.add(ve)}}n.add(wt),t.addBridgeSurface({ax:O.x,az:O.z,bx:Q.x,bz:Q.z,halfWidth:Lt+.3,getHeightAtT:K})};Ee({start:{x:196.17,z:214.96},end:{x:193.39,z:244.91},roadW:7.6,roadColor:4148059,archLift:.28}),Ee({start:{x:-274.95,z:235.65},end:{x:-285.01,z:215.68},roadW:6.6,roadColor:4674921,archLift:.18}),Ee({start:{x:332.69,z:61.54},end:{x:320.4,z:61.54},roadW:7.6,roadColor:4148059,archLift:.22}),Ee({start:{x:141.85,z:32.19},end:{x:134.73,z:56.15},roadW:6.4,roadColor:6583435,archLift:.32});const q=t.getSurfaceHeight(134.73,56.15);for(const O of[{x:131.05,z:55.05,dir:1},{x:138.4,z:57.25,dir:-1}]){const Q=new xe;Q.position.set(O.x,q,O.z),Q.rotation.y=-.2888+O.dir*1.15;const et=3.5,ot=new E(new k(et,.12,.09),Rt);ot.position.set(O.dir*(et*.5),3.1,0),Q.add(ot);const ct=new E(new k(et,.09,.08),Rt);ct.position.set(O.dir*(et*.5),1.65,0),Q.add(ct);const St=new E(new k(et,.14,.09),Rt);St.position.set(O.dir*(et*.5),.3,0),Q.add(St);for(let ee=0;ee<=10;ee++){const ue=O.dir*(.15+ee/10*(et-.3)),Jt=new E(new Gt(.038,.038,3.05,6),Rt);Jt.position.set(ue,1.72,0),Jt.castShadow=!0,Q.add(Jt)}n.add(Q)}const Nt=new X({color:2386729,roughness:.88}),ht=new X({color:1461798,roughness:.9}),Mt=(O,Q)=>{const et=Q.x-O.x,ot=Q.z-O.z,ct=Math.hypot(et,ot),St=Math.atan2(ot,et),ee=-Math.sin(St),ue=Math.cos(St),Jt=.08,Zt=.92,te=ct*(Zt-Jt),ie=Math.max(4,Math.floor(te/4.6));for(const xt of[-1,1]){const K=ee*xt*3.1,Et=ue*xt*3.1,zt=6;for(let Lt=0;Lt<zt;Lt++){const Kt=Jt+(Zt-Jt)*Lt/zt,de=Jt+(Zt-Jt)*(Lt+1)/zt,Yt=(Kt+de)*.5,$t=O.x+et*Yt+K,T=O.z+ot*Yt+Et,V=t.getSurfaceHeight($t,T),J=te/zt+.08,j=new E(new k(J,3.6,2.2),Nt);j.position.set($t,V+2.2+1.8,T),j.rotation.y=-St,j.castShadow=!0,j.receiveShadow=!0,n.add(j)}for(let Lt=0;Lt<=ie;Lt++){const Kt=Jt+(Zt-Jt)*Lt/ie,de=O.x+et*Kt+K,Yt=O.z+ot*Kt+Et,$t=t.getSurfaceHeight(de,Yt),T=new E(new Gt(.18,.24,2.4,7),l);T.position.set(de,$t+1.2,Yt),T.castShadow=!0,n.add(T),e&&e.addBuilding({minX:de-.3,maxX:de+.3,minZ:Yt-.3,maxZ:Yt+.3,roofY:$t+5.5})}}};Mt({x:73.99,z:211.38},{x:57.96,z:276.64}),Mt({x:114.86,z:223.16},{x:98.76,z:287.29});const Bt=[[118.5,232,1.15],[125,234.5,1],[132,236,1.25],[139.5,238.5,.95],[146.5,241,1.1],[152.5,243.5,.9],[116.5,240,1.3],[123.5,242.5,1.05],[130.5,245,1.2],[138,246.5,1.35],[145,248.5,1],[114.5,249,1.1],[121.5,251.5,1.25],[129,253,.95],[136.5,254.5,1.15],[143,255,.9],[112,257.5,1.2],[119.5,259.5,1.05],[127,260.5,1.3],[133.5,262,1],[109.5,266,1.15],[117,267.5,1.25],[124,269,.95],[107,274.5,1.05],[114,275.5,1.2],[105,281.5,.95]];for(const[O,Q,et]of Bt){const ot=t.getSurfaceHeight(O,Q),ct=new E(new Gt(.16*et,.26*et,2.8*et,7),l);ct.position.set(O,ot+1.4*et,Q),ct.castShadow=!0,n.add(ct);for(const[St,ee,ue]of[[2.8,1.85,3],[4.5,1.45,2.7],[6,1,2.3]]){const Jt=new E(new ri(ee*et,ue*et,9),ht);Jt.position.set(O,ot+St*et,Q),Jt.castShadow=!0,Jt.receiveShadow=!0,n.add(Jt)}if(e){const St=.32*et;e.addBuilding({minX:O-St,maxX:O+St,minZ:Q-St,maxZ:Q+St,roofY:ot+7.2*et})}}return i.add(n),{hedgeCount:u.length,treeCount:d.length}}class Bx{constructor(t=25){this.cellSize=t,this.cells=new Map,this.colliders=[]}clear(){this.cells.clear(),this.colliders=[]}addBuilding(t){const e=this.colliders.length;this.colliders.push(t);const n=Math.floor(t.minX/this.cellSize),s=Math.floor(t.maxX/this.cellSize),o=Math.floor(t.minZ/this.cellSize),r=Math.floor(t.maxZ/this.cellSize);for(let a=n;a<=s;a++)for(let c=o;c<=r;c++){const l=`${a},${c}`;let h=this.cells.get(l);h||(h=[],this.cells.set(l,h)),h.push(e)}}queryCircle(t,e,n){const s=Math.floor((t-n)/this.cellSize),o=Math.floor((t+n)/this.cellSize),r=Math.floor((e-n)/this.cellSize),a=Math.floor((e+n)/this.cellSize),c=new Set,l=[];for(let h=s;h<=o;h++)for(let u=r;u<=a;u++){const d=this.cells.get(`${h},${u}`);if(d)for(const f of d)c.has(f)||(c.add(f),l.push(this.colliders[f]))}return l}getRoofHeightAt(t,e){let n=-1/0;const s=this.queryCircle(t,e,.5);for(const o of s)o.roofY===void 0||o.skipRoofBox||t<o.minX||t>o.maxX||e<o.minZ||e>o.maxZ||(o.points&&o.points.length>=3?ic(t,e,o.points)&&o.roofY>n&&(n=o.roofY):o.roofY>n&&(n=o.roofY));return n}resolveCircle(t,e,n,s=null){let o=t,r=e,a=!1,c=0,l=0;for(let h=0;h<3;h++){let u=!1;const d=this.queryCircle(o,r,n+1.5);for(const f of d)if(!(s!==null&&f.roofY!==void 0&&s>=f.roofY-.6)&&!(o+n<f.minX||o-n>f.maxX||r+n<f.minZ||r-n>f.maxZ))if(f.points&&f.points.length>=3){const g=kx(o,r,n,f.points);g&&(o+=g.dx,r+=g.dz,a=!0,u=!0,c=g.nx,l=g.nz)}else{const g=Math.max(f.minX,Math.min(o,f.maxX)),x=Math.max(f.minZ,Math.min(r,f.maxZ)),p=o-g,m=r-x,v=p*p+m*m;if(v<n*n){const M=Math.sqrt(v)||1e-4,_=n-M,P=p/M,A=m/M;o+=P*_,r+=A*_,a=!0,u=!0,c=P,l=A}}if(!u)break}return{x:o,z:r,collided:a,normalX:c,normalZ:l}}}function ic(i,t,e){let n=!1;for(let s=0,o=e.length-1;s<e.length;o=s++){const r=e[s].x,a=e[s].z,c=e[o].x,l=e[o].z;a>t!=l>t&&i<(c-r)*(t-a)/(l-a+1e-9)+r&&(n=!n)}return n}function kx(i,t,e,n){let s=1/0,o=i,r=t,a=0,c=0,l=1,h=0;for(let p=0;p<n.length;p++){const m=n[p],v=n[(p+1)%n.length],M=v.x-m.x,_=v.z-m.z,P=M*M+_*_;if(P<1e-8)continue;const A=Math.max(0,Math.min(1,((i-m.x)*M+(t-m.z)*_)/P)),C=m.x+A*M,R=m.z+A*_,y=i-C,w=t-R,b=y*y+w*w;b<s&&(s=b,o=C,r=R,a=m.x,c=m.z,l=v.x,h=v.z)}const u=ic(i,t,n);if(!u&&s>=e*e)return null;const d=Math.sqrt(s);let f,g;if(d>1e-5)f=(i-o)/d,g=(t-r)/d,u&&(f=-f,g=-g);else{const p=l-a,m=h-c,v=Math.hypot(p,m)||1;f=-m/v,g=p/v,ic(i+f*.05,t+g*.05,n)&&(f=-f,g=-g)}if(u){const p=e+d;return{dx:f*p,dz:g*p,nx:f,nz:g}}const x=e-d;return{dx:f*x,dz:g*x,nx:f,nz:g}}class Hx{constructor(t,e,n){this.terrain=e,this.collisionWorld=n,this.position=new G(201.5,0,13),this.velocityY=0,this.onGround=!0,this.yaw=0,this.radius=.45,this.active=!0,this.flying=!1,this.indoorMode=!1,this.flyBoost=1,this.walkPhase=0,this.touchMoveX=0,this.touchMoveY=0,this.landmarkGroup=null,this.groundMeshes=null,this.cars=null,this.raycaster=new Jh,this.downDir=new G(0,-1,0),this.rayOrigin=new G,this.mesh=this.createCharacterMesh(),t.add(this.mesh),this.snapToTerrain()}setLandmarkGroup(t){this.landmarkGroup=t}setGroundMeshes(t){this.groundMeshes=t}getRoadSurfaceHeight(t,e,n){var o;if(!((o=this.groundMeshes)!=null&&o.length)||this.indoorMode)return-1/0;this.rayOrigin.set(t,n+1.4,e),this.raycaster.set(this.rayOrigin,this.downDir),this.raycaster.far=4;const s=this.raycaster.intersectObjects(this.groundMeshes,!1);return s.length>0?s[0].point.y:-1/0}setCars(t){this.cars=t}resolveCarCollisions(){if(!this.cars||this.indoorMode)return-1/0;let t=-1/0;for(let e=0;e<this.cars.length;e++){const n=this.cars[e],s=this.position.x-n.position.x,o=this.position.z-n.position.z;if(s*s+o*o>12)continue;const r=Math.cos(n.heading),a=Math.sin(n.heading),c=s*r-o*a,l=s*a+o*r,h=.88+this.radius,u=(n.modelType==="roomster"?2.12:1.78)+this.radius,d=n.position.y+(n.modelType==="roomster"?1.52:1.4);if(Math.abs(c)<h&&Math.abs(l)<u)if(this.position.y>=d-.35)d>t&&(t=d);else{const f=h-Math.abs(c),g=u-Math.abs(l);let x=0,p=0;f<g?x=c>=0?f:-f:p=l>=0?g:-g,this.position.x+=x*r+p*a,this.position.z+=-x*a+p*r}}return t}getCustomLandmarkHeight(t,e,n){if(!this.landmarkGroup||this.indoorMode)return-1/0;this.rayOrigin.set(t,n+1.4,e),this.raycaster.set(this.rayOrigin,this.downDir),this.raycaster.far=80;const s=this.raycaster.intersectObjects(this.landmarkGroup.children,!0);return s.length>0?s[0].point.y:-1/0}createCharacterMesh(){const t=new xe,e=new X({color:16040595,roughness:.62}),n=new X({color:3876378,roughness:.78}),s=new X({color:16317180,roughness:.25}),o=new X({color:1976635,roughness:.25}),r=new X({color:223649,roughness:.58}),a=new X({color:481669,roughness:.65}),c=new X({color:14742270,roughness:.68}),l=new X({color:1976635,roughness:.76}),h=new X({color:1120295,roughness:.55}),u=new X({color:14870768,roughness:.7}),d=[new dt(.01,0),new dt(.19,.02),new dt(.205,.14),new dt(.195,.28),new dt(.225,.46),new dt(.215,.6),new dt(.135,.66),new dt(.08,.68)],f=new xi(d,20),g=new E(f,r);g.scale.set(1.08,1,.72),g.position.y=.82,t.add(g);const x=new E(new Gt(.2,.205,.06,20),a);x.scale.set(1.07,1,.73),x.position.y=.84,t.add(x);const p=new E(new We(.185,16,12),l);p.scale.set(1.08,.78,.74),p.position.y=.79,t.add(p);const m=new E(new zn(.105,.028,8,18),c);m.rotation.x=Math.PI/2,m.position.y=1.49,t.add(m);const v=new E(new Gt(.068,.082,.13,14),e);v.position.y=1.54,t.add(v);const M=new xe;M.position.y=1.72;const _=new E(new We(.175,22,16),e);_.scale.set(.94,1.06,.98),M.add(_);for(const U of[-1,1]){const B=new E(new We(.036,10,8),e);B.scale.set(.55,1,.75),B.position.set(U*.162,-.01,-.01),M.add(B)}const P=new E(new We(.181,20,14,0,Math.PI*2,0,Math.PI*.48),n);P.scale.set(.97,1.02,1.01),P.rotation.x=-.28,P.position.set(0,.02,-.015),M.add(P);const A=new E(new We(.168,16,12),n);A.scale.set(.94,.85,.72),A.position.set(0,-.02,-.065),M.add(A);for(const U of[-.058,.058]){const B=new E(new We(.019,10,8),s);B.scale.set(1,1.08,.5),B.position.set(U,.01,.158),M.add(B);const Z=new E(new We(.012,8,8),o);Z.scale.set(1,1,.6),Z.position.set(U,.01,.164),M.add(Z);const F=new E(new fn(.005,.032,4,6),n);F.rotation.z=Math.PI/2,F.position.set(U,.044,.158),M.add(F)}const C=new E(new We(.016,8,8),e);C.scale.set(.85,1,1.1),C.position.set(0,-.018,.172),M.add(C);const R=new E(new zn(.024,.0045,6,10,Math.PI*.75),n);R.rotation.z=Math.PI*1.125,R.position.set(0,-.052,.156),M.add(R),t.add(M);const y=[new dt(.005,0),new dt(.072,.02),new dt(.07,.14),new dt(.062,.28),new dt(.052,.42),new dt(.038,.44)],w=new xi(y,14);w.rotateX(Math.PI);const b=U=>{const B=new xe;B.position.set(U*.235,1.4,0);const Z=new E(new We(.074,12,10),r);B.add(Z);const F=new E(w,r);B.add(F);const rt=new E(new Gt(.053,.05,.04,12),a);rt.position.y=-.43,B.add(rt);const pt=new E(new We(.052,12,10),e);return pt.scale.set(.85,1.15,.92),pt.position.y=-.48,B.add(pt),B};this.leftArm=b(-1),this.rightArm=b(1),t.add(this.leftArm),t.add(this.rightArm);const D=[new dt(.005,0),new dt(.095,.02),new dt(.092,.18),new dt(.08,.36),new dt(.072,.54),new dt(.064,.68),new dt(.045,.7)],z=new xi(D,14);z.rotateX(Math.PI);const N=U=>{const B=new xe;B.position.set(U*.11,.79,0);const Z=new E(new We(.094,12,10),l);B.add(Z);const F=new E(z,l);B.add(F);const rt=new E(new fn(.066,.11,6,12),h);rt.rotation.x=Math.PI/2,rt.scale.set(1,1,.78),rt.position.set(0,-.73,.045),B.add(rt);const pt=new E(new fn(.068,.112,6,12),u);return pt.rotation.x=Math.PI/2,pt.scale.set(1.03,1.03,.28),pt.position.set(0,-.768,.045),B.add(pt),B};return this.leftLeg=N(-1),this.rightLeg=N(1),t.add(this.leftLeg),t.add(this.rightLeg),t.traverse(U=>{U.isMesh&&(U.castShadow=!0,U.receiveShadow=!0)}),t}snapToTerrain(){this.position.y=this.terrain.getSurfaceHeight(this.position.x,this.position.z),this.mesh.position.copy(this.position)}setActive(t){this.active=t,this.mesh.visible=t,t||(this.flying=!1)}toggleFly(){return this.active?(this.flying=!this.flying,this.flyBoost=1,this.velocityY=0,this.flying&&this.onGround&&(this.position.y+=.6,this.onGround=!1),this.flying):!1}update(t,e,n){if(!this.active)return 0;let s=this.touchMoveY,o=this.touchMoveX;(e.has("KeyW")||e.has("ArrowUp"))&&(s+=1),(e.has("KeyS")||e.has("ArrowDown"))&&(s-=1),(e.has("KeyD")||e.has("ArrowRight"))&&(o+=1),(e.has("KeyA")||e.has("ArrowLeft"))&&(o-=1);const r=Math.abs(s)>.05||Math.abs(o)>.05,a=e.has("ShiftLeft")||e.has("ShiftRight");this.flying&&a?this.flyBoost=Math.min(8,this.flyBoost+t*2.8):this.flyBoost=Math.max(1,this.flyBoost-t*6);const c=this.flying?22*this.flyBoost:a?11.5:6.2;let l=0;if(r){const p=Math.sin(n),m=Math.cos(n);let v=-p*s+m*o,M=-m*s-p*o;const _=Math.hypot(v,M)||1;v/=_,M/=_;let P=this.position.x+v*c*t,A=this.position.z+M*c*t;if(this.indoorMode)this.position.x=P,this.position.z=A;else{if(this.landmarkGroup){const R=new G(v,0,M);for(const y of[.6,1.35]){this.rayOrigin.set(this.position.x,this.position.y+y,this.position.z),this.raycaster.set(this.rayOrigin,R),this.raycaster.far=this.radius+c*t+.15;const w=this.raycaster.intersectObjects(this.landmarkGroup.children,!0);if(w.length>0&&w[0].face){const b=w[0].face.normal.clone().transformDirection(w[0].object.matrixWorld);if(b.y=0,b.lengthSq()>1e-4){b.normalize();const D=(P-this.position.x)*b.x+(A-this.position.z)*b.z;D<0&&(P-=b.x*D,A-=b.z*D)}}}}const C=this.collisionWorld.resolveCircle(P,A,this.radius,this.position.y);this.position.x=C.x,this.position.z=C.z}this.yaw=Math.atan2(v,M),this.walkPhase+=t*(a?14:9),l=c}else if(this.walkPhase=0,!this.indoorMode){const p=this.collisionWorld.resolveCircle(this.position.x,this.position.z,this.radius,this.position.y);this.position.x=p.x,this.position.z=p.z}const h=this.resolveCarCollisions(),u=this.indoorMode?0:this.terrain.getSurfaceHeight(this.position.x,this.position.z),d=this.getRoadSurfaceHeight(this.position.x,this.position.z,this.position.y),f=this.getCustomLandmarkHeight(this.position.x,this.position.z,this.position.y),g=this.indoorMode?-1/0:this.collisionWorld.getRoofHeightAt(this.position.x,this.position.z),x=Math.max(u,d,g,f,h);if(this.flying){const p=14*Math.min(4.2,this.flyBoost);let m=0;e.has("Space")&&(m+=1),(e.has("KeyC")||e.has("ControlLeft"))&&(m-=1),this.position.y+=m*p*t,this.position.y<=x&&(this.position.y=x,this.flying=!1,this.onGround=!0),this.leftLeg.rotation.x=.15,this.rightLeg.rotation.x=-.15,this.leftArm.rotation.x=-.25,this.rightArm.rotation.x=-.25}else{e.has("Space")&&this.onGround&&(this.velocityY=7.2,this.onGround=!1),this.velocityY-=20*t,this.position.y+=this.velocityY*t,this.position.y<=x&&(this.position.y=x,this.velocityY=0,this.onGround=!0);const p=Math.sin(this.walkPhase)*.48;this.leftLeg.rotation.x=p,this.rightLeg.rotation.x=-p,this.leftArm.rotation.x=-p*.85,this.rightArm.rotation.x=p*.85}return this.mesh.position.copy(this.position),this.mesh.rotation.y=this.yaw,l}}class xr{constructor(t,e,n,s={}){this.scene=t,this.terrain=e,this.collisionWorld=n,this.modelType=s.model||"up",this.bodyColor=s.color??16317180,this.baseColor=new me(this.bodyColor),this.position=new G(s.x??-28,0,s.z??-45),this.heading=s.heading??0,this.speed=0,this.trafficSpeed=0,this.steerAngle=0,this.touchSteer=0,this.touchThrottle=0,this.radius=1.55,this.occupied=!1,this.impactVx=0,this.impactVz=0,this.angularVel=0,this.stunTimer=0,this.health=100,this.damageLevel=0,this.smokeTimer=0,this.smokeParticles=[],this.wheels=[],this.bodyMesh=null,this.bodyMat=null,this.lightMat=null,this.tailMat=null,this.mesh=this.modelType==="roomster"?this.createRoomsterMesh(this.bodyColor):this.createCarMesh(this.bodyColor),t.add(this.mesh),this.snapToTerrain()}createRoomsterMesh(t=16317180){const e=new xe,n=new X({color:t,roughness:.25,metalness:.18}),s=new X({color:1451062,roughness:.08,metalness:.78}),o=new X({color:1120295,roughness:.65}),r=new X({color:14870768,roughness:.2,metalness:.85}),a=new X({color:13358561,roughness:.3,metalness:.75}),c=new X({color:988970,roughness:.85}),l=new X({color:16707722,emissive:16707722,emissiveIntensity:.85}),h=new X({color:16096779,emissive:14251782,emissiveIntensity:.4}),u=new X({color:15680580,emissive:12131356,emissiveIntensity:.65}),d=new X({color:16777215,roughness:.4}),f=new Yn;f.moveTo(-1.98,.28),f.quadraticCurveTo(-2.08,.42,-2.06,.66),f.quadraticCurveTo(-2.04,.84,-1.78,.9),f.lineTo(-1.12,1.02),f.quadraticCurveTo(-.88,1.38,-.52,1.5),f.lineTo(1.52,1.52),f.quadraticCurveTo(1.82,1.5,1.94,1.18),f.lineTo(2.04,.62),f.quadraticCurveTo(2.08,.36,1.95,.28),f.closePath();const g=1.44,x=new Ds(f,{depth:g,bevelEnabled:!0,bevelThickness:.14,bevelSize:.1,bevelSegments:4,curveSegments:12});x.translate(0,0,-g/2),x.rotateY(-Math.PI/2);const p=new E(x,n);this.bodyMesh=p,this.bodyMat=n,this.lightMat=l,this.tailMat=u,e.add(p);const m=new E(new k(1.38,.56,.08),s);m.position.set(0,1.29,-.9),m.rotation.x=.66,e.add(m);for(const w of[-.85,.85]){const b=Math.sign(w),D=new E(new fn(.045,.1,4,8),n);D.rotation.z=Math.PI/2,D.position.set(b*.94,.98,-.68),e.add(D);const z=new E(new fn(.025,2.7,4,8),o);z.rotation.x=Math.PI/2,z.position.set(b*.88,.48,.05),e.add(z);const N=new E(new k(.05,.46,2.38),o);N.position.set(w,1.25,.52),e.add(N);const U=new E(new k(.06,.39,.86),s);U.position.set(w+b*.015,1.24,-.2),e.add(U);const B=new E(new k(.06,.42,1.32),s);B.position.set(w+b*.015,1.26,.98),e.add(B)}const v=new E(new k(1.28,.44,.08),s);v.position.set(0,1.3,2.02),v.rotation.x=-.18,e.add(v);const M=new E(new fn(.14,.48,4,10),r);M.rotation.z=Math.PI/2,M.position.set(0,.68,-2.18),e.add(M);const _=new E(new fn(.11,.44,4,10),o);_.rotation.z=Math.PI/2,_.position.set(0,.68,-2.2),e.add(_);const P=new E(new k(.5,.13,.05),d);P.position.set(0,.44,-2.19),e.add(P);for(const w of[-.54,.54]){const b=new E(new fn(.035,2,4,8),o);b.rotation.x=Math.PI/2,b.position.set(w,1.66,.48),e.add(b)}const A=new E(new Gt(.012,.02,.25,8),o);A.position.set(0,1.74,-.45),A.rotation.x=-.35,e.add(A);for(const w of[-.62,.62]){const b=Math.sign(w),D=new E(new k(.32,.18,.1),o);D.position.set(w,.7,-2.14),e.add(D);const z=new E(new k(.22,.13,.08),l);z.position.set(w-b*.03,.7,-2.17),e.add(z);const N=new E(new k(.08,.13,.08),h);N.position.set(w+b*.11,.7,-2.16),e.add(N);const U=new E(new fn(.08,.34,4,8),u);U.position.set(w*1.15,.88,2.09),e.add(U)}const C=new Gt(.34,.34,.22,20);C.rotateZ(Math.PI/2);const R=new Gt(.21,.21,.24,16);R.rotateZ(Math.PI/2);const y=new Gt(.07,.07,.26,12);y.rotateZ(Math.PI/2);for(const[w,b,D]of[[-.84,.34,-1.32],[.84,.34,-1.32],[-.84,.34,1.32],[.84,.34,1.32]]){const z=new xe;z.position.set(w,b,D),z.add(new E(C,c)),z.add(new E(R,a)),z.add(new E(y,o)),e.add(z),this.wheels.push(z)}return e.traverse(w=>{w.isMesh&&(w.castShadow=!0,w.receiveShadow=!0)}),e}createCarMesh(t=16317180){const e=new xe,n=new X({color:t,roughness:.26,metalness:.18}),s=new X({color:1451062,roughness:.08,metalness:.78}),o=new X({color:1120295,roughness:.7}),r=new X({color:13358561,roughness:.3,metalness:.75}),a=new X({color:988970,roughness:.85}),c=new X({color:16707722,emissive:16707722,emissiveIntensity:.85}),l=new X({color:16096779,emissive:14251782,emissiveIntensity:.4}),h=new X({color:15680580,emissive:12131356,emissiveIntensity:.65}),u=new Yn;u.moveTo(-1.66,.26),u.quadraticCurveTo(-1.76,.4,-1.73,.64),u.quadraticCurveTo(-1.68,.82,-1.42,.88),u.lineTo(-.98,.96),u.quadraticCurveTo(-.74,1.32,-.36,1.4),u.lineTo(1.24,1.4),u.quadraticCurveTo(1.48,1.38,1.56,1.02),u.lineTo(1.66,.56),u.quadraticCurveTo(1.7,.34,1.58,.26),u.closePath();const d=1.42,f=new Ds(u,{depth:d,bevelEnabled:!0,bevelThickness:.14,bevelSize:.1,bevelSegments:4,curveSegments:12});f.translate(0,0,-d/2),f.rotateY(-Math.PI/2);const g=new E(f,n);this.bodyMesh=g,this.bodyMat=n,this.lightMat=c,this.tailMat=h,e.add(g);const x=new E(new k(1.34,.54,.08),s);x.position.set(0,1.22,-.78),x.rotation.x=.62,e.add(x);for(const R of[-.84,.84]){const y=Math.sign(R),w=new E(new fn(.04,.09,4,8),n);w.rotation.z=Math.PI/2,w.position.set(y*.93,.92,-.58),e.add(w);const b=new E(new k(.05,.42,1.66),o);b.position.set(R,1.18,.36),e.add(b);const D=new E(new k(.06,.36,.82),s);D.position.set(R+y*.015,1.18,-.05),e.add(D);const z=new E(new k(.06,.34,.64),s);z.position.set(R+y*.015,1.18,.82),e.add(z)}const p=new E(new k(1.28,.44,.08),s);p.position.set(0,1.16,1.65),p.rotation.x=-.22,e.add(p);for(const R of[-.66,.66]){const y=new E(new fn(.08,.24,4,8),h);y.position.set(R,.78,1.72),e.add(y)}const m=new E(new fn(.09,1.1,4,8),o);m.rotation.z=Math.PI/2,m.position.set(0,.38,-1.82),e.add(m);const v=new E(new Gt(.11,.11,.06,16),r);v.rotation.x=Math.PI/2,v.position.set(0,.7,-1.84),e.add(v);for(const R of[-.58,.58]){const y=Math.sign(R),w=new E(new k(.3,.17,.1),o);w.position.set(R,.68,-1.8),e.add(w);const b=new E(new k(.2,.12,.08),c);b.position.set(R-y*.03,.68,-1.83),e.add(b);const D=new E(new k(.08,.12,.08),l);D.position.set(R+y*.1,.68,-1.82),e.add(D)}const M=new E(new Gt(.012,.02,.26,8),o);M.position.set(0,1.52,1.05),M.rotation.x=.25,e.add(M);const _=new Gt(.32,.32,.22,20);_.rotateZ(Math.PI/2);const P=new Gt(.2,.2,.24,16);P.rotateZ(Math.PI/2);const A=new Gt(.065,.065,.26,12);A.rotateZ(Math.PI/2);const C=[[-.81,.32,-1.12],[.81,.32,-1.12],[-.81,.32,1.12],[.81,.32,1.12]];for(const[R,y,w]of C){const b=new xe;b.position.set(R,y,w),b.add(new E(_,a)),b.add(new E(P,r)),b.add(new E(A,o)),e.add(b),this.wheels.push(b)}return e.traverse(R=>{R.isMesh&&(R.castShadow=!0,R.receiveShadow=!0)}),e}snapToTerrain(){this.position.y=this.terrain.getSurfaceHeight(this.position.x,this.position.z)+.24,this.mesh.position.copy(this.position)}applyDamage(t){if(t<3.5)return;const e=Math.min(45,(t-3)*4.2);if(this.health=Math.max(0,this.health-e),this.damageLevel=1-this.health/100,this.mesh){const n=this.damageLevel;this.mesh.scale.set(1+n*.03,1-n*.04,1-n*.05)}if(this.bodyMat){const n=this.damageLevel,s=new me(3359061);this.bodyMat.color.copy(this.baseColor).lerp(s,n*.45),this.bodyMat.roughness=.26+n*.55}this.health<65&&this.lightMat&&(this.lightMat.emissiveIntensity=.05,this.lightMat.color.setHex(4674921)),this.health<40&&this.tailMat&&(this.tailMat.emissiveIntensity=.05)}repair(){this.health=100,this.damageLevel=0,this.stunTimer=0,this.mesh&&this.mesh.scale.set(1,1,1),this.bodyMat&&(this.bodyMat.color.copy(this.baseColor),this.bodyMat.roughness=.26),this.lightMat&&(this.lightMat.emissiveIntensity=.65,this.lightMat.color.setHex(16707722)),this.tailMat&&(this.tailMat.emissiveIntensity=.45)}updateSmoke(t){for(let e=this.smokeParticles.length-1;e>=0;e--){const n=this.smokeParticles[e];n.life-=t,n.life<=0?(this.scene.remove(n.mesh),this.smokeParticles.splice(e,1)):(n.mesh.position.y+=t*2.4,n.mesh.position.x+=n.vx*t,n.mesh.position.z+=n.vz*t,n.mesh.scale.addScalar(t*1.1),n.mesh.material.opacity=Math.max(0,n.life/n.maxLife*.55))}if(!(this.health>=60)&&(this.smokeTimer-=t,this.smokeTimer<=0)){this.smokeTimer=this.health<25?.12:.25;const e=-Math.sin(this.heading),n=-Math.cos(this.heading),s=new Fs({color:this.health<25?1976635:6583435,transparent:!0,opacity:.55}),o=new E(new We(.24,7,6),s);o.position.set(this.position.x+e*1.35+(Math.random()-.5)*.3,this.position.y+1.05,this.position.z+n*1.35+(Math.random()-.5)*.3),this.scene.add(o),this.smokeParticles.push({mesh:o,life:1.1,maxLife:1.1,vx:(Math.random()-.5)*.8,vz:(Math.random()-.5)*.8})}}update(t,e){this.updateSmoke(t),this.stunTimer>0&&(this.stunTimer=Math.max(0,this.stunTimer-t));const n=this.health<=0?.45:1-this.damageLevel*.25,s=(e.has("ShiftLeft")||e.has("ShiftRight")?32:24)*n,o=-10,r=18*n,a=28,c=4.2;if(this.occupied){e.has("KeyR")&&this.repair();const p=this.touchThrottle+(e.has("KeyW")||e.has("ArrowUp")?1:0)-(e.has("KeyS")||e.has("ArrowDown")?1:0);if(p>.1)this.speed+=r*Math.min(1,p)*t;else if(p<-.1)this.speed-=(this.speed>0?a:r*.7)*Math.min(1,-p)*t;else{const M=Math.sign(this.speed),_=Math.max(0,Math.abs(this.speed)-c*t);this.speed=M*_}if(e.has("Space")){const M=Math.sign(this.speed),_=Math.max(0,Math.abs(this.speed)-a*1.4*t);this.speed=M*_}this.speed=Math.max(o,Math.min(s,this.speed));const m=this.touchSteer+(e.has("KeyA")||e.has("ArrowLeft")?1:0)-(e.has("KeyD")||e.has("ArrowRight")?1:0),v=Math.max(-1,Math.min(1,m))*.55;if(this.steerAngle+=(v-this.steerAngle)*Math.min(1,t*10),Math.abs(this.speed)>.25){const M=this.speed/12*(1/(1+Math.abs(this.speed)*.03));this.heading+=this.steerAngle*M*t*3.2}}else{const p=Math.sign(this.speed),m=Math.max(0,Math.abs(this.speed)-c*2*t);this.speed=p*m}this.heading+=this.angularVel*t,this.angularVel*=Math.max(0,1-t*5.5);const l=-Math.sin(this.heading),h=-Math.cos(this.heading),u=this.position.x+(l*this.speed+this.impactVx)*t,d=this.position.z+(h*this.speed+this.impactVz)*t;this.impactVx*=Math.max(0,1-t*4.5),this.impactVz*=Math.max(0,1-t*4.5);const f=this.collisionWorld.resolveCircle(u,d,this.radius);if(this.position.x=f.x,this.position.z=f.z,f.collided){const p=Math.hypot(l*this.speed+this.impactVx,h*this.speed+this.impactVz);p>4&&this.applyDamage(p),this.speed=-this.speed*.25,this.impactVx*=-.25,this.impactVz*=-.25}const g=this.terrain.getSurfaceHeight(this.position.x,this.position.z)+.24,x=this.terrain.getSurfaceHeight(this.position.x+l*1.5,this.position.z+h*1.5)+.24;return this.position.y=g,(this.occupied||this.takenByPlayer||this.stunTimer>0||Math.abs(this.impactVx)>.2||Math.abs(this.impactVz)>.2||Math.abs(this.speed)>.1||this.trafficSpeed===0)&&(this.mesh.position.copy(this.position),this.mesh.rotation.order="YXZ",this.mesh.rotation.y=this.heading,this.mesh.rotation.x=Math.atan2(x-g,1.5)),this.wheels[0].rotation.y=this.steerAngle,this.wheels[1].rotation.y=this.steerAngle,Math.abs(this.speed)}}function Gx(i){for(let n=0;n<i.length;n++){const s=i[n];for(let o=n+1;o<i.length;o++){const r=i[o],a=r.position.x-s.position.x,c=r.position.z-s.position.z,l=a*a+c*c;if(l>=7.5625||l<1e-6)continue;const h=Math.sqrt(l),u=a/h,d=c/h,f=(2.75-h)*.5;s.position.x-=u*f,s.position.z-=d*f,r.position.x+=u*f,r.position.z+=d*f;const g=s.occupied?s.speed:s.trafficSpeed,x=r.occupied?r.speed:r.trafficSpeed,p=-Math.sin(s.heading)*g+s.impactVx,m=-Math.cos(s.heading)*g+s.impactVz,v=-Math.sin(r.heading)*x+r.impactVx,M=-Math.cos(r.heading)*x+r.impactVz,_=(p-v)*u+(m-M)*d;if(_>.4){const P=_*.72;s.impactVx-=u*P,s.impactVz-=d*P,r.impactVx+=u*P,r.impactVz+=d*P,s.speed*=.4,r.speed*=.4,s.angularVel+=(Math.random()-.5)*.6*Math.min(3,_*.25),r.angularVel+=(Math.random()-.5)*.9*Math.min(4,_*.35),s.occupied||(s.stunTimer=Math.max(s.stunTimer,2.5)),r.occupied||(r.stunTimer=Math.max(r.stunTimer,2.5)),s.applyDamage(_),r.applyDamage(_)}}}}const jl=[14427686,2450411,15381256,1483594,13358561,4674921,16347926,16317180];class Vx{constructor(t,e,n,s,o=null,r=48){if(this.terrain=e,this.agents=[],!(!s||s.length===0))for(let a=0;a<r;a++){const c=s[Math.floor((a*7+3)%s.length)],l=a%2===0?"up":"roomster",h=jl[a%jl.length],u=new xr(t,e,n,{model:l,color:h});o&&o.push(u);const d=a%3===0?-1:1,f=d>0?0:c.length-1;this.agents.push({entity:u,path:c,segIdx:f,t:a*.17%1,dir:d,speed:8.5+a%5*1.4})}}update(t){for(const e of this.agents){if(e.entity.occupied||e.entity.takenByPlayer||e.entity.stunTimer>0)continue;const n=e.path,s=e.segIdx+e.dir;if(s<0||s>=n.length){e.dir*=-1,e.t=0;continue}const o=n[e.segIdx],r=n[s],a=r.x-o.x,c=r.z-o.z,l=Math.hypot(a,c)||1;if(e.t+=e.speed*t/l,e.t>=1){e.segIdx=s,e.t-=1;continue}const h=a/l,u=c/l,d=-u*1.5,f=h*1.5,g=o.x+a*e.t+d,x=o.z+c*e.t+f,p=this.terrain.getSurfaceHeight(g,x)+.24,m=this.terrain.getSurfaceHeight(g+h*1.5,x+u*1.5)+.24,v=Math.atan2(-h,-u);e.entity.position.set(g,p,x),e.entity.heading=v,e.entity.trafficSpeed=e.speed,e.entity.mesh.position.set(g,p,x),e.entity.mesh.rotation.order="YXZ",e.entity.mesh.rotation.y=v,e.entity.mesh.rotation.x=Math.atan2(m-p,1.5);for(const M of e.entity.wheels)M.rotation.x-=e.speed*t*3.1}}}const Wx=document.getElementById("app"),$l=document.getElementById("status-text"),pi=document.getElementById("mode-badge"),Xx=document.getElementById("speed-text"),Yx=document.getElementById("coords-text"),ra=document.getElementById("map-open-btn"),ki=document.getElementById("map-modal"),Oe=document.getElementById("map-canvas"),aa=document.getElementById("map-close-btn"),ti=document.getElementById("map-zoom-city"),ei=document.getElementById("map-zoom-region"),Dn=document.getElementById("interior-btn"),Ye=new Nh;Ye.background=new me(8900331);Ye.fog=new fr(10212335,75e-5);const so=new _n(60,window.innerWidth/window.innerHeight,.25,3500),wn=new lg({antialias:!0});wn.setSize(window.innerWidth,window.innerHeight);wn.setPixelRatio(Math.min(window.devicePixelRatio,2));wn.shadowMap.enabled=!0;wn.shadowMap.type=oh;Wx.appendChild(wn.domElement);const qx=new Yh(14742270,4153874,.85);Ye.add(qx);const yn=new Zh(16776171,1.35);yn.position.set(180,260,140);yn.castShadow=!0;yn.shadow.mapSize.set(2048,2048);yn.shadow.camera.near=20;yn.shadow.camera.far=900;const _r=260;yn.shadow.camera.left=-_r;yn.shadow.camera.right=_r;yn.shadow.camera.top=_r;yn.shadow.camera.bottom=-_r;Ye.add(yn);Ye.add(yn.target);const rn=new jg,kn=new Bx(25),Qt=new Hx(Ye,rn,kn),Es=new xr(Ye,rn,kn,{model:"up",x:205.8,z:13,heading:Math.PI/2}),Ql=ke(15.89738,49.09417),Zx=new xr(Ye,rn,kn,{model:"roomster",x:Ql.x,z:Ql.z,heading:Math.PI/2}),bi=[Es,Zx];Qt.setCars(bi);const th=[14427686,2450411,4674921,13358561,1483594,15381256,16317180,16347926],Jx=[{x:197.2,z:-9,h:-Math.PI/2},{x:197.2,z:-3.5,h:-Math.PI/2},{x:197.2,z:2,h:-Math.PI/2},{x:197.2,z:7.5,h:-Math.PI/2},{x:197.2,z:13,h:-Math.PI/2},{x:197.2,z:18.5,h:-Math.PI/2},{x:197.2,z:24,h:-Math.PI/2},{x:205.8,z:-9,h:Math.PI/2},{x:205.8,z:-3.5,h:Math.PI/2},{x:205.8,z:2,h:Math.PI/2},{x:205.8,z:7.5,h:Math.PI/2},{x:205.8,z:18.5,h:Math.PI/2},{x:205.8,z:24,h:Math.PI/2}];Jx.forEach((i,t)=>{const e=t%3===1,n=th[t%th.length],s=new xr(Ye,rn,kn,{model:e?"roomster":"up",color:n,x:i.x,z:i.z,heading:i.h+(t%2===0?.03:-.02)});bi.push(s)});let _e=null;const Ti=new Set;let Mi=.2,wi=.35,Vn=11;const zs=ke(Ei.kostel.lon,Ei.kostel.lat),cr=vx();let un=!1,sc=null,tu=.2,eu=11;function bc(){un||_e||(sc=Qt.position.clone(),tu=Mi,eu=Vn,un=!0,Qt.indoorMode=!0,Qt.flying=!1,Qt.velocityY=0,Qt.onGround=!0,Ye.remove(Qt.mesh),cr.scene.add(Qt.mesh),Qt.position.copy(cr.spawnPos),Qt.mesh.position.copy(Qt.position),Mi=-Math.PI/2,wi=.22,Vn=7.5)}function vr(){un&&(un=!1,Qt.indoorMode=!1,cr.scene.remove(Qt.mesh),Ye.add(Qt.mesh),sc&&Qt.position.copy(sc),Qt.snapToTerrain(),Mi=tu,Vn=eu)}Dn==null||Dn.addEventListener("click",()=>{un?vr():bc()});let Ve=null,oc=null,xs=!1,ca=0;const De={cx:40,cz:30,scale:.42},eh=(i,t)=>{un&&vr(),_e?(_e.position.set(i,0,t),_e.speed=0,_e.snapToTerrain()):(Qt.position.set(i,0,t),Qt.snapToTerrain())},nu=()=>{const i=new Set(["bonov","ohrazenice","popovice","prilozany","ratiborice","vacenovice"]),t=new Set(["blatnice","bohusice","lesunky","lukov","pristpo"]),e=[];for(const[n,s]of Object.entries(Ei)){const{x:o,z:r}=ke(s.lon,s.lat),a=t.has(n)?"village":i.has(n)?"district":"landmark";e.push({key:n,label:s.label.replace(" Jaroměřice nad Rokytnou",""),x:o,z:r,cat:a})}return e.push({key:"sportovni_areal",label:"Sportovní areál",x:-351,z:8.5,cat:"landmark"}),e.push({key:"auto",label:"Auto",x:Es.position.x,z:Es.position.z,cat:"landmark"}),e},Mr=()=>{if(!xs||!Oe)return;const i=Oe.getBoundingClientRect(),t=Math.min(2,window.devicePixelRatio||1),e=Math.max(300,Math.round(i.width)),n=Math.max(240,Math.round(i.height));(Oe.width!==e*t||Oe.height!==n*t)&&(Oe.width=e*t,Oe.height=n*t);const s=Oe.getContext("2d");s.setTransform(t,0,0,t,0,0),s.fillStyle="#0f172a",s.fillRect(0,0,e,n);const o=(u,d)=>({sx:e*.5+(u-De.cx)*De.scale,sy:n*.5+(d-De.cz)*De.scale});if(Ve!=null&&Ve.parkPolys){s.fillStyle="rgba(21, 128, 61, 0.42)";for(const u of Ve.parkPolys)u.length<3||(s.beginPath(),u.forEach((d,f)=>{const{sx:g,sy:x}=o(d.x,d.z);f===0?s.moveTo(g,x):s.lineTo(g,x)}),s.closePath(),s.fill())}if(Ve!=null&&Ve.waterPaths){s.strokeStyle="#0284c7",s.lineCap="round",s.lineJoin="round";for(const u of Ve.waterPaths)u.pts.length<2||(s.lineWidth=Math.max(1.5,u.width*De.scale*.7),s.beginPath(),u.pts.forEach((d,f)=>{const{sx:g,sy:x}=o(d.x,d.z);f===0?s.moveTo(g,x):s.lineTo(g,x)}),s.stroke())}if(Ve!=null&&Ve.roadPaths){s.strokeStyle="#64748b",s.lineCap="round",s.lineJoin="round",s.lineWidth=Math.max(1,5.5*De.scale);for(const u of Ve.roadPaths)u.length<2||(s.beginPath(),u.forEach((d,f)=>{const{sx:g,sy:x}=o(d.x,d.z);f===0?s.moveTo(g,x):s.lineTo(g,x)}),s.stroke())}const r=nu(),a={landmark:"#facc15",district:"#4ade80",village:"#38bdf8"};s.font="600 11px system-ui, sans-serif",s.textBaseline="middle";for(const u of r){const{sx:d,sy:f}=o(u.x,u.z);if(d<-40||d>e+40||f<-20||f>n+20)continue;s.fillStyle=a[u.cat],s.beginPath(),s.arc(d,f,5.5,0,Math.PI*2),s.fill(),s.strokeStyle="#0f172a",s.lineWidth=1.5,s.stroke();const g=s.measureText(u.label).width;s.fillStyle="rgba(15, 23, 42, 0.84)",s.fillRect(d+8,f-8,g+8,16),s.fillStyle="#f8fafc",s.fillText(u.label,d+12,f)}const c=_e?_e.position:Qt.position,{sx:l,sy:h}=o(c.x,c.z);s.fillStyle="#ef4444",s.beginPath(),s.arc(l,h,6.5,0,Math.PI*2),s.fill(),s.strokeStyle="#ffffff",s.lineWidth=2,s.stroke()},iu=i=>{i==="region"?(De.cx=-100,De.cz=200,De.scale=.068,ei==null||ei.classList.add("active"),ti==null||ti.classList.remove("active")):(De.cx=40,De.cz=30,De.scale=.42,ti==null||ti.classList.add("active"),ei==null||ei.classList.remove("active")),Mr()},Xi=(i=null)=>{var t;xs=i!==null?i:!xs,ki==null||ki.classList.toggle("hidden",!xs),xs&&((t=document.exitPointerLock)==null||t.call(document),requestAnimationFrame(Mr))};ra==null||ra.addEventListener("click",()=>Xi(!0));aa==null||aa.addEventListener("click",()=>Xi(!1));ti==null||ti.addEventListener("click",()=>iu("city"));ei==null||ei.addEventListener("click",()=>iu("region"));ki==null||ki.addEventListener("click",i=>{i.target===ki&&Xi(!1)});let Fn=null;Oe==null||Oe.addEventListener("pointerdown",i=>{var t;Fn={x:i.clientX,y:i.clientY,cx:De.cx,cz:De.cz,moved:!1},(t=Oe.setPointerCapture)==null||t.call(Oe,i.pointerId)});Oe==null||Oe.addEventListener("pointermove",i=>{if(!Fn)return;const t=i.clientX-Fn.x,e=i.clientY-Fn.y;Math.hypot(t,e)>4&&(Fn.moved=!0),De.cx=Fn.cx-t/De.scale,De.cz=Fn.cz-e/De.scale,Mr()});Oe==null||Oe.addEventListener("pointerup",i=>{if(!Fn)return;const t=!Fn.moved;if(Fn=null,!t)return;const e=Oe.getBoundingClientRect(),n=i.clientX-e.left,s=i.clientY-e.top,o=e.width,r=e.height,a=nu();let c=null,l=16;for(const d of a){const f=o*.5+(d.x-De.cx)*De.scale,g=r*.5+(d.z-De.cz)*De.scale,x=Math.hypot(n-f,s-g);x<l&&(l=x,c=d)}if(c){const d=c.key==="auto"?2.5:18;eh(c.x,c.z+d),Xi(!1);return}const h=De.cx+(n-o*.5)/De.scale,u=De.cz+(s-r*.5)/De.scale;eh(h,u),Xi(!1)});Oe==null||Oe.addEventListener("wheel",i=>{i.preventDefault();const t=i.deltaY<0?1.18:1/1.18;De.scale=Math.max(.03,Math.min(2.5,De.scale*t)),Mr()},{passive:!1});window.addEventListener("keydown",i=>{if(i.code==="Space"&&!i.repeat&&Qt.active){const t=performance.now();if(t-ca<320){const e=Qt.toggleFly();pi.textContent=e?"Létání":"Chůze",ca=0}else ca=t}Ti.add(i.code),i.code==="KeyE"&&(un?vr():!su()&&!_e&&Math.hypot(Qt.position.x-zs.x,Qt.position.z-zs.z)<26&&bc()),i.code==="KeyT"&&(rn.enabled=!rn.enabled,rn.updateGeometry(),Qt.snapToTerrain(),bi.forEach(t=>t.snapToTerrain())),i.code==="KeyO"&&(Ve!=null&&Ve.toggleOrtofotoRoofs)&&Ve.toggleOrtofotoRoofs(),i.code==="KeyM"&&Xi(),i.code==="Escape"&&xs&&Xi(!1)});window.addEventListener("keyup",i=>Ti.delete(i.code));wn.domElement.addEventListener("click",()=>{var i,t;(t=(i=wn.domElement).requestPointerLock)==null||t.call(i)});window.addEventListener("mousemove",i=>{document.pointerLockElement===wn.domElement&&(Mi-=i.movementX*.0028,wi=Math.max(.08,Math.min(1.35,wi+i.movementY*.0025)))});window.addEventListener("wheel",i=>{Vn=Math.max(4,Math.min(45,Vn+i.deltaY*.01))},{passive:!0});window.addEventListener("resize",()=>{so.aspect=window.innerWidth/window.innerHeight,so.updateProjectionMatrix(),wn.setSize(window.innerWidth,window.innerHeight)});function su(){if(_e)return _e.occupied=!1,Qt.position.set(_e.position.x+2.4,_e.position.y,_e.position.z),Qt.setActive(!0),_e=null,pi.textContent=Qt.flying?"Létání":"Chůze",pi.classList.remove("driving"),!0;{let i=null,t=5.5;for(const e of bi){const n=Qt.position.distanceTo(e.position);n<t&&(t=n,i=e)}if(i)return i.occupied=!0,i.takenByPlayer=!0,_e=i,Qt.setActive(!1),pi.textContent=i.modelType==="roomster"?"Roomster":"VW up!",pi.classList.add("driving"),!0}return!1}const _s=document.getElementById("teleport-toggle"),bs=document.getElementById("teleport-panel");_s==null||_s.addEventListener("click",()=>{const i=bs==null?void 0:bs.classList.toggle("is-open");_s.textContent=i?"Přesun ▴":"Přesun ▾"});document.querySelectorAll(".teleport-buttons button").forEach(i=>{i.addEventListener("click",()=>{bs==null||bs.classList.remove("is-open"),_s&&(_s.textContent="Přesun ▾");const t=i.dataset.target;if(t==="auto"){if(_e)return;Qt.position.set(Es.position.x+2.5,Es.position.y,Es.position.z+2.5),Qt.snapToTerrain();return}const e=Ei[t];if(!e)return;const{x:n,z:s}=ke(e.lon,e.lat);_e?(_e.position.set(n,0,s+18),_e.speed=0,_e.snapToTerrain()):(Qt.position.set(n,0,s+18),Qt.snapToTerrain())})});const pn=document.getElementById("touch-joystick"),lr=document.getElementById("touch-knob"),vn=document.getElementById("btn-touch-fly"),Jo=document.getElementById("btn-touch-sprint"),Tn=document.getElementById("btn-touch-down"),$s=document.getElementById("btn-touch-action"),oo=document.getElementById("btn-touch-repair"),eo=document.getElementById("btn-touch-jump");let fo=null;const ou=(i,t)=>{if(!pn||!lr)return;const e=pn.getBoundingClientRect(),n=e.left+e.width*.5,s=e.top+e.height*.5,o=e.width*.38;let r=i-n,a=t-s;const c=Math.hypot(r,a);c>o&&(r=r/c*o,a=a/c*o),lr.style.transform=`translate(${r}px, ${a}px)`;const l=r/o,h=-a/o;Qt.touchMoveX=l,Qt.touchMoveY=h,_e&&(_e.touchSteer=-l,_e.touchThrottle=h)},ru=()=>{fo=null,lr&&(lr.style.transform="translate(0px, 0px)"),Qt.touchMoveX=0,Qt.touchMoveY=0,_e&&(_e.touchSteer=0,_e.touchThrottle=0)};pn==null||pn.addEventListener("touchstart",i=>{if(i.preventDefault(),fo===null&&i.changedTouches.length>0){const t=i.changedTouches[0];fo=t.identifier,ou(t.clientX,t.clientY)}},{passive:!1});pn==null||pn.addEventListener("touchmove",i=>{i.preventDefault();for(const t of i.changedTouches)if(t.identifier===fo){ou(t.clientX,t.clientY);break}},{passive:!1});pn==null||pn.addEventListener("touchend",i=>{for(const t of i.changedTouches)t.identifier===fo&&ru()});pn==null||pn.addEventListener("touchcancel",ru);let Ts=null,rc=0,ac=0,ro=0;wn.domElement.addEventListener("touchstart",i=>{if(i.touches.length===1&&Ts===null){const t=i.touches[0];Ts=t.identifier,rc=t.clientX,ac=t.clientY}else i.touches.length===2&&(Ts=null,ro=Math.hypot(i.touches[0].clientX-i.touches[1].clientX,i.touches[0].clientY-i.touches[1].clientY))},{passive:!0});wn.domElement.addEventListener("touchmove",i=>{if(i.touches.length===1&&Ts!==null){const t=i.touches[0];t.identifier===Ts&&(Mi-=(t.clientX-rc)*.0055,wi=Math.max(.08,Math.min(1.35,wi+(t.clientY-ac)*.0045)),rc=t.clientX,ac=t.clientY)}else if(i.touches.length===2){const t=Math.hypot(i.touches[0].clientX-i.touches[1].clientX,i.touches[0].clientY-i.touches[1].clientY);ro>0&&(Vn=Math.max(4,Math.min(45,Vn-(t-ro)*.08))),ro=t}},{passive:!0});wn.domElement.addEventListener("touchend",i=>{i.touches.length===0&&(Ts=null,ro=0)});const au=(i,t)=>{if(!i)return;i.addEventListener("pointerdown",n=>{n.preventDefault(),Ti.add(t),i.classList.add("is-active")});const e=()=>{Ti.delete(t),i.classList.remove("is-active")};i.addEventListener("pointerup",e),i.addEventListener("pointercancel",e),i.addEventListener("pointerleave",e)};au(eo,"Space");au(Tn,"KeyC");let Ko=!1;Jo==null||Jo.addEventListener("click",()=>{Ko=!Ko,Ko?Ti.add("ShiftLeft"):Ti.delete("ShiftLeft"),Jo.classList.toggle("is-active",Ko)});vn==null||vn.addEventListener("click",()=>{if(!Qt.active)return;const i=Qt.toggleFly();pi.textContent=i?"Létání":"Chůze",vn.classList.toggle("is-active",i),Tn==null||Tn.classList.toggle("hidden",!i)});$s==null||$s.addEventListener("click",()=>{un?vr():!su()&&!_e&&Math.hypot(Qt.position.x-zs.x,Qt.position.z-zs.z)<26&&bc(),_e?($s.textContent="Vystoupit",vn==null||vn.classList.add("hidden"),Tn==null||Tn.classList.add("hidden"),eo&&(eo.textContent="Brzda")):($s.textContent="Auto [E]",vn==null||vn.classList.remove("hidden"),Tn==null||Tn.classList.toggle("hidden",!Qt.flying),eo&&(eo.textContent="Skok"))});oo==null||oo.addEventListener("click",()=>{_e==null||_e.repair()});async function Kx(){const i=await rn.loadOptionalDem("/terrain.json"),t=rn.createMesh(12e3,480);Ye.add(t);try{const e=await bx(Ye,rn,kn);Ve=e,Qt.setLandmarkGroup(e.landmarkGroup),Qt.setGroundMeshes(e.roadMeshes),oc=new Vx(Ye,rn,kn,e.roadPaths,bi,48),Fx(Ye,rn,kn),_x(Ye,rn,kn),Mx(Ye,rn,kn);const n=xx(Ye,rn);Ye.add(nc("Hora Ebott",n.pos.x,n.baseY+n.peakH+5,n.pos.z));const s=i?"ČÚZK DEM":"údolí Rokytné";$l.textContent=`Načteno (${e.sourceName}): ${e.buildingCount} budov, ${e.roadCount} cest, ${e.landmarkCount} dominant (${s})`}catch(e){$l.textContent=`Chyba načtení mapy: ${e.message}`}Qt.snapToTerrain(),bi.forEach(e=>e.snapToTerrain())}Kx();const jx=new Jg,la=new Jh,nh=new G,ih=new G;function cu(){requestAnimationFrame(cu);const i=Math.min(.05,jx.getDelta()),t=Qt.update(i,Ti,Mi);un&&(Qt.flying=!1,Qt.position.y=0,Qt.position.x=Math.max(-13.5,Math.min(20,Qt.position.x)),Qt.position.z=Math.max(-11.5,Math.min(11.5,Qt.position.z)),Qt.mesh.position.copy(Qt.position),Vn=Math.min(Vn,13.5)),oc&&!un&&oc.update(i),un||Gx(bi);let e=0;for(const g of bi){const x=g.update(i,Ti);g===_e&&(e=x)}const n=_e?_e.position:Qt.position,s=_e?e:t,o=n.y+(_e?1.6:1.7),r=Math.sin(Mi)*Math.cos(wi),a=Math.sin(wi),c=Math.cos(Mi)*Math.cos(wi);let l=Vn;if(!un){if(Ve!=null&&Ve.landmarkGroup){ih.set(r,a,c);for(const g of[0,-.35]){nh.set(n.x,o+g,n.z),la.set(nh,ih),la.far=l;const x=la.intersectObjects(Ve.landmarkGroup.children,!0);x.length>0&&(l=Math.min(l,Math.max(.25,x[0].distance-.38)))}}for(let g=.25;g<=l;g+=.25){const x=n.x+r*g,p=o+a*g,m=n.z+c*g;if(kn.resolveCircle(x,m,.42,p).collided){l=Math.min(l,Math.max(.25,g-.35));break}}}!_e&&(Qt!=null&&Qt.mesh)&&(Qt.mesh.visible=l>=.55);const h=n.x+r*l;let u=o+a*l;const d=n.z+c*l;if(!un){const g=rn.getSurfaceHeight(h,d)+.45;u<g&&(u=g)}if(so.position.set(h,u,d),so.lookAt(n.x,o,n.z),yn.position.set(n.x+140,n.y+220,n.z+110),yn.target.position.copy(n),un)pi.textContent="Kostel sv. Markéty",Dn==null||Dn.classList.remove("hidden"),Dn&&(Dn.textContent="Odejít z kostela [E]");else{_e||(pi.textContent=Qt.flying?"Létání":"Chůze");const g=!_e&&Math.hypot(Qt.position.x-zs.x,Qt.position.z-zs.z)<26;Dn&&(Dn.classList.toggle("hidden",!g),g&&(Dn.textContent="Vstoupit do kostela [E]"))}Xx.textContent=`${Math.round(s*3.6)} km/h`,oo&&oo.classList.toggle("hidden",!(_e&&_e.health<99)),Tn&&!_e&&(Tn.classList.toggle("hidden",!Qt.flying),vn==null||vn.classList.toggle("is-active",Qt.flying));const f=$h(n.x,n.z);Yx.textContent=`${f.lat.toFixed(5)}° N, ${f.lon.toFixed(5)}° E`,wn.render(un?cr.scene:Ye,so)}cu();
