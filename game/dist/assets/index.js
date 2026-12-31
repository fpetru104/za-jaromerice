(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const lc="170",fd=0,zc=1,pd=2,rh=1,ah=2,ni=3,Pi=0,Ke=1,be=2,bi=0,Ss=1,Dc=2,Uc=3,Nc=4,md=5,Wi=100,gd=101,xd=102,_d=103,vd=104,Md=200,wd=201,yd=202,Sd=203,da=204,ua=205,bd=206,Ed=207,Td=208,Ad=209,Cd=210,Rd=211,Pd=212,Id=213,Ld=214,fa=0,pa=1,ma=2,Cs=3,ga=4,xa=5,_a=6,va=7,ch=0,zd=1,Dd=2,Ei=0,Ud=1,Nd=2,Fd=3,lh=4,Od=5,Bd=6,kd=7,hh=300,Rs=301,Ps=302,Ma=303,wa=304,lr=306,Xe=1e3,Mi=1001,ya=1002,vn=1003,Hd=1004,vo=1005,Vn=1006,wr=1007,Yi=1008,ci=1009,dh=1010,uh=1011,so=1012,hc=1013,Zi=1014,Wn=1015,po=1016,dc=1017,uc=1018,Is=1020,fh=35902,ph=1021,mh=1022,Nn=1023,gh=1024,xh=1025,bs=1026,Ls=1027,fc=1028,pc=1029,_h=1030,mc=1031,gc=1033,jo=33776,$o=33777,Qo=33778,tr=33779,Sa=35840,ba=35841,Ea=35842,Ta=35843,Aa=36196,Ca=37492,Ra=37496,Pa=37808,Ia=37809,La=37810,za=37811,Da=37812,Ua=37813,Na=37814,Fa=37815,Oa=37816,Ba=37817,ka=37818,Ha=37819,Ga=37820,Va=37821,er=36492,Wa=36494,Xa=36495,vh=36283,Ya=36284,qa=36285,Za=36286,Gd=3200,Vd=3201,Mh=0,Wd=1,vi="",Se="srgb",Ds="srgb-linear",hr="linear",Pe="srgb",ts=7680,Fc=519,Xd=512,Yd=513,qd=514,wh=515,Zd=516,Kd=517,Jd=518,jd=519,Ka=35044,Oc="300 es",oi=2e3,ir=2001;class Us{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yr=Math.PI/180,Ja=180/Math.PI;function ri(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function on(i,t,e){return Math.max(t,Math.min(e,i))}function $d(i,t){return(i%t+t)%t}function Sr(i,t,e){return(1-e)*i+e*t}function Hn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ie(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class ft{constructor(t=0,e=0){ft.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(on(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class fe{constructor(t,e,n,s,o,r,a,c,l){fe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l)}set(t,e,n,s,o,r,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=o,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],f=n[2],u=n[5],g=n[8],x=s[0],m=s[3],p=s[6],v=s[1],M=s[4],_=s[7],P=s[2],E=s[5],C=s[8];return o[0]=r*x+a*v+c*P,o[3]=r*m+a*M+c*E,o[6]=r*p+a*_+c*C,o[1]=l*x+h*v+d*P,o[4]=l*m+h*M+d*E,o[7]=l*p+h*_+d*C,o[2]=f*x+u*v+g*P,o[5]=f*m+u*M+g*E,o[8]=f*p+u*_+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*a*l-n*o*h+n*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*r-a*l,f=a*c-h*o,u=l*o-r*c,g=e*d+n*f+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=d*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*r)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*o-a*e)*x,t[6]=u*x,t[7]=(n*c-l*e)*x,t[8]=(r*e-n*o)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(br.makeScale(t,e)),this}rotate(t){return this.premultiply(br.makeRotation(-t)),this}translate(t,e){return this.premultiply(br.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const br=new fe;function yh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qd(){const i=sr("canvas");return i.style.display="block",i}const Bc={};function js(i){i in Bc||(Bc[i]=!0,console.warn(i))}function tu(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function eu(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function nu(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ye={enabled:!0,workingColorSpace:Ds,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Pe&&(i.r=ai(i.r),i.g=ai(i.g),i.b=ai(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Pe&&(i.r=Es(i.r),i.g=Es(i.g),i.b=Es(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===vi?hr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const kc=[.64,.33,.3,.6,.15,.06],Hc=[.2126,.7152,.0722],Gc=[.3127,.329],Vc=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wc=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ye.define({[Ds]:{primaries:kc,whitePoint:Gc,transfer:hr,toXYZ:Vc,fromXYZ:Wc,luminanceCoefficients:Hc,workingColorSpaceConfig:{unpackColorSpace:Se},outputColorSpaceConfig:{drawingBufferColorSpace:Se}},[Se]:{primaries:kc,whitePoint:Gc,transfer:Pe,toXYZ:Vc,fromXYZ:Wc,luminanceCoefficients:Hc,outputColorSpaceConfig:{drawingBufferColorSpace:Se}}});let es;class iu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{es===void 0&&(es=sr("canvas")),es.width=t.width,es.height=t.height;const n=es.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=es}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=sr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=ai(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ai(e[n]/255)*255):e[n]=ai(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let su=0;class Sh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:su++}),this.uuid=ri(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Er(s[r].image)):o.push(Er(s[r]))}else o=Er(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function Er(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?iu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ou=0;class cn extends Us{constructor(t=cn.DEFAULT_IMAGE,e=cn.DEFAULT_MAPPING,n=Mi,s=Mi,o=Vn,r=Yi,a=Nn,c=ci,l=cn.DEFAULT_ANISOTROPY,h=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ou++}),this.uuid=ri(),this.name="",this.source=new Sh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xe:t.x=t.x-Math.floor(t.x);break;case Mi:t.x=t.x<0?0:1;break;case ya:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xe:t.y=t.y-Math.floor(t.y);break;case Mi:t.y=t.y<0?0:1;break;case ya:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=hh;cn.DEFAULT_ANISOTROPY=1;class ze{constructor(t=0,e=0,n=0,s=1){ze.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const c=t.elements,l=c[0],h=c[4],d=c[8],f=c[1],u=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,_=(u+1)/2,P=(p+1)/2,E=(h+f)/4,C=(d+x)/4,R=(g+m)/4;return M>_&&M>P?M<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(M),s=E/n,o=C/n):_>P?_<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(_),n=E/s,o=R/s):P<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(P),n=C/o,s=R/o),this.set(n,s,o,e),this}let v=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(d-x)/v,this.z=(f-h)/v,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ru extends Us{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ze(0,0,t,e),this.scissorTest=!1,this.viewport=new ze(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new cn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Sh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ki extends ru{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class bh extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class au extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mo{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3];const f=o[r+0],u=o[r+1],g=o[r+2],x=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=u,t[e+2]=g,t[e+3]=x;return}if(d!==x||c!==f||l!==u||h!==g){let m=1-a;const p=c*f+l*u+h*g+d*x,v=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const P=Math.sqrt(M),E=Math.atan2(P,p*v);m=Math.sin(m*E)/P,a=Math.sin(a*E)/P}const _=a*v;if(c=c*m+f*_,l=l*m+u*_,h=h*m+g*_,d=d*m+x*_,m===1-a){const P=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=P,l*=P,h*=P,d*=P}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=o[r],f=o[r+1],u=o[r+2],g=o[r+3];return t[e]=a*g+h*d+c*u-l*f,t[e+1]=c*g+h*f+l*d-a*u,t[e+2]=l*g+h*u+a*f-c*d,t[e+3]=h*g-a*d-c*f-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),d=a(o/2),f=c(n/2),u=c(s/2),g=c(o/2);switch(r){case"XYZ":this._x=f*h*d+l*u*g,this._y=l*u*d-f*h*g,this._z=l*h*g+f*u*d,this._w=l*h*d-f*u*g;break;case"YXZ":this._x=f*h*d+l*u*g,this._y=l*u*d-f*h*g,this._z=l*h*g-f*u*d,this._w=l*h*d+f*u*g;break;case"ZXY":this._x=f*h*d-l*u*g,this._y=l*u*d+f*h*g,this._z=l*h*g+f*u*d,this._w=l*h*d-f*u*g;break;case"ZYX":this._x=f*h*d-l*u*g,this._y=l*u*d+f*h*g,this._z=l*h*g-f*u*d,this._w=l*h*d+f*u*g;break;case"YZX":this._x=f*h*d+l*u*g,this._y=l*u*d+f*h*g,this._z=l*h*g-f*u*d,this._w=l*h*d-f*u*g;break;case"XZY":this._x=f*h*d-l*u*g,this._y=l*u*d-f*h*g,this._z=l*h*g+f*u*d,this._w=l*h*d+f*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){const u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-c)*u,this._y=(o-l)*u,this._z=(r-s)*u}else if(n>a&&n>d){const u=2*Math.sqrt(1+n-a-d);this._w=(h-c)/u,this._x=.25*u,this._y=(s+r)/u,this._z=(o+l)/u}else if(a>d){const u=2*Math.sqrt(1+a-n-d);this._w=(o-l)/u,this._x=(s+r)/u,this._y=.25*u,this._z=(c+h)/u}else{const u=2*Math.sqrt(1+d-n-a);this._w=(r-s)/u,this._x=(o+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(on(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+r*a+s*l-o*c,this._y=s*h+r*c+o*a-n*l,this._z=o*h+r*l+n*c-s*a,this._w=r*h-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const u=1-e;return this._w=u*r+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=r*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=o*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Z{constructor(t=0,e=0,n=0){Z.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*n),h=2*(a*e-o*s),d=2*(o*n-r*e);return this.x=e+c*l+r*d-a*h,this.y=n+c*h+a*l-o*d,this.z=s+c*d+o*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Tr.copy(this).projectOnVector(t),this.sub(Tr)}reflect(t){return this.sub(Tr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(on(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Tr=new Z,Xc=new mo;class $i{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Rn):Rn.fromBufferAttribute(o,r),Rn.applyMatrix4(t.matrixWorld),this.expandByPoint(Rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Mo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mo.copy(n.boundingBox)),Mo.applyMatrix4(t.matrixWorld),this.union(Mo)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Rn),Rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ks),wo.subVectors(this.max,ks),ns.subVectors(t.a,ks),is.subVectors(t.b,ks),ss.subVectors(t.c,ks),fi.subVectors(is,ns),pi.subVectors(ss,is),Ni.subVectors(ns,ss);let e=[0,-fi.z,fi.y,0,-pi.z,pi.y,0,-Ni.z,Ni.y,fi.z,0,-fi.x,pi.z,0,-pi.x,Ni.z,0,-Ni.x,-fi.y,fi.x,0,-pi.y,pi.x,0,-Ni.y,Ni.x,0];return!Ar(e,ns,is,ss,wo)||(e=[1,0,0,0,1,0,0,0,1],!Ar(e,ns,is,ss,wo))?!1:(yo.crossVectors(fi,pi),e=[yo.x,yo.y,yo.z],Ar(e,ns,is,ss,wo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const jn=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Rn=new Z,Mo=new $i,ns=new Z,is=new Z,ss=new Z,fi=new Z,pi=new Z,Ni=new Z,ks=new Z,wo=new Z,yo=new Z,Fi=new Z;function Ar(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){Fi.fromArray(i,o);const a=s.x*Math.abs(Fi.x)+s.y*Math.abs(Fi.y)+s.z*Math.abs(Fi.z),c=t.dot(Fi),l=e.dot(Fi),h=n.dot(Fi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const cu=new $i,Hs=new Z,Cr=new Z;class go{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):cu.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hs.subVectors(t,this.center);const e=Hs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Hs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Cr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hs.copy(t.center).add(Cr)),this.expandByPoint(Hs.copy(t.center).sub(Cr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const $n=new Z,Rr=new Z,So=new Z,mi=new Z,Pr=new Z,bo=new Z,Ir=new Z;class Eh{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$n)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=$n.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($n.copy(this.origin).addScaledVector(this.direction,e),$n.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Rr.copy(t).add(e).multiplyScalar(.5),So.copy(e).sub(t).normalize(),mi.copy(this.origin).sub(Rr);const o=t.distanceTo(e)*.5,r=-this.direction.dot(So),a=mi.dot(this.direction),c=-mi.dot(So),l=mi.lengthSq(),h=Math.abs(1-r*r);let d,f,u,g;if(h>0)if(d=r*c-a,f=r*a-c,g=o*h,d>=0)if(f>=-g)if(f<=g){const x=1/h;d*=x,f*=x,u=d*(d+r*f+2*a)+f*(r*d+f+2*c)+l}else f=o,d=Math.max(0,-(r*f+a)),u=-d*d+f*(f+2*c)+l;else f=-o,d=Math.max(0,-(r*f+a)),u=-d*d+f*(f+2*c)+l;else f<=-g?(d=Math.max(0,-(-r*o+a)),f=d>0?-o:Math.min(Math.max(-o,-c),o),u=-d*d+f*(f+2*c)+l):f<=g?(d=0,f=Math.min(Math.max(-o,-c),o),u=f*(f+2*c)+l):(d=Math.max(0,-(r*o+a)),f=d>0?o:Math.min(Math.max(-o,-c),o),u=-d*d+f*(f+2*c)+l);else f=r>0?-o:o,d=Math.max(0,-(r*f+a)),u=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Rr).addScaledVector(So,f),u}intersectSphere(t,e){$n.subVectors(t.center,this.origin);const n=$n.dot(this.direction),s=$n.dot($n)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(o=(t.min.y-f.y)*h,r=(t.max.y-f.y)*h):(o=(t.max.y-f.y)*h,r=(t.min.y-f.y)*h),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),d>=0?(a=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,$n)!==null}intersectTriangle(t,e,n,s,o){Pr.subVectors(e,t),bo.subVectors(n,t),Ir.crossVectors(Pr,bo);let r=this.direction.dot(Ir),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;mi.subVectors(this.origin,t);const c=a*this.direction.dot(bo.crossVectors(mi,bo));if(c<0)return null;const l=a*this.direction.dot(Pr.cross(mi));if(l<0||c+l>r)return null;const h=-a*mi.dot(Ir);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ce{constructor(t,e,n,s,o,r,a,c,l,h,d,f,u,g,x,m){Ce.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l,h,d,f,u,g,x,m)}set(t,e,n,s,o,r,a,c,l,h,d,f,u,g,x,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=o,p[5]=r,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ce().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/os.setFromMatrixColumn(t,0).length(),o=1/os.setFromMatrixColumn(t,1).length(),r=1/os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(o),d=Math.sin(o);if(t.order==="XYZ"){const f=r*h,u=r*d,g=a*h,x=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=u+g*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=g+u*l,e[10]=r*c}else if(t.order==="YXZ"){const f=c*h,u=c*d,g=l*h,x=l*d;e[0]=f+x*a,e[4]=g*a-u,e[8]=r*l,e[1]=r*d,e[5]=r*h,e[9]=-a,e[2]=u*a-g,e[6]=x+f*a,e[10]=r*c}else if(t.order==="ZXY"){const f=c*h,u=c*d,g=l*h,x=l*d;e[0]=f-x*a,e[4]=-r*d,e[8]=g+u*a,e[1]=u+g*a,e[5]=r*h,e[9]=x-f*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const f=r*h,u=r*d,g=a*h,x=a*d;e[0]=c*h,e[4]=g*l-u,e[8]=f*l+x,e[1]=c*d,e[5]=x*l+f,e[9]=u*l-g,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const f=r*c,u=r*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-f*d,e[8]=g*d+u,e[1]=d,e[5]=r*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*d+g,e[10]=f-x*d}else if(t.order==="XZY"){const f=r*c,u=r*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=f*d+x,e[5]=r*h,e[9]=u*d-g,e[2]=g*d-u,e[6]=a*h,e[10]=x*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lu,t,hu)}lookAt(t,e,n){const s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),gi.crossVectors(n,pn),gi.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),gi.crossVectors(n,pn)),gi.normalize(),Eo.crossVectors(pn,gi),s[0]=gi.x,s[4]=Eo.x,s[8]=pn.x,s[1]=gi.y,s[5]=Eo.y,s[9]=pn.y,s[2]=gi.z,s[6]=Eo.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],f=n[9],u=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],M=n[7],_=n[11],P=n[15],E=s[0],C=s[4],R=s[8],y=s[12],w=s[1],b=s[5],I=s[9],D=s[13],F=s[2],B=s[6],G=s[10],K=s[14],O=s[3],rt=s[7],vt=s[11],zt=s[15];return o[0]=r*E+a*w+c*F+l*O,o[4]=r*C+a*b+c*B+l*rt,o[8]=r*R+a*I+c*G+l*vt,o[12]=r*y+a*D+c*K+l*zt,o[1]=h*E+d*w+f*F+u*O,o[5]=h*C+d*b+f*B+u*rt,o[9]=h*R+d*I+f*G+u*vt,o[13]=h*y+d*D+f*K+u*zt,o[2]=g*E+x*w+m*F+p*O,o[6]=g*C+x*b+m*B+p*rt,o[10]=g*R+x*I+m*G+p*vt,o[14]=g*y+x*D+m*K+p*zt,o[3]=v*E+M*w+_*F+P*O,o[7]=v*C+M*b+_*B+P*rt,o[11]=v*R+M*I+_*G+P*vt,o[15]=v*y+M*D+_*K+P*zt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],f=t[10],u=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+o*c*d-s*l*d-o*a*f+n*l*f+s*a*u-n*c*u)+x*(+e*c*u-e*l*f+o*r*f-s*r*u+s*l*h-o*c*h)+m*(+e*l*d-e*a*u-o*r*d+n*r*u+o*a*h-n*l*h)+p*(-s*a*h-e*c*d+e*a*f+s*r*d-n*r*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],f=t[10],u=t[11],g=t[12],x=t[13],m=t[14],p=t[15],v=d*m*l-x*f*l+x*c*u-a*m*u-d*c*p+a*f*p,M=g*f*l-h*m*l-g*c*u+r*m*u+h*c*p-r*f*p,_=h*x*l-g*d*l+g*a*u-r*x*u-h*a*p+r*d*p,P=g*d*c-h*x*c-g*a*f+r*x*f+h*a*m-r*d*m,E=e*v+n*M+s*_+o*P;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/E;return t[0]=v*C,t[1]=(x*f*o-d*m*o-x*s*u+n*m*u+d*s*p-n*f*p)*C,t[2]=(a*m*o-x*c*o+x*s*l-n*m*l-a*s*p+n*c*p)*C,t[3]=(d*c*o-a*f*o-d*s*l+n*f*l+a*s*u-n*c*u)*C,t[4]=M*C,t[5]=(h*m*o-g*f*o+g*s*u-e*m*u-h*s*p+e*f*p)*C,t[6]=(g*c*o-r*m*o-g*s*l+e*m*l+r*s*p-e*c*p)*C,t[7]=(r*f*o-h*c*o+h*s*l-e*f*l-r*s*u+e*c*u)*C,t[8]=_*C,t[9]=(g*d*o-h*x*o-g*n*u+e*x*u+h*n*p-e*d*p)*C,t[10]=(r*x*o-g*a*o+g*n*l-e*x*l-r*n*p+e*a*p)*C,t[11]=(h*a*o-r*d*o-h*n*l+e*d*l+r*n*u-e*a*u)*C,t[12]=P*C,t[13]=(h*x*s-g*d*s+g*n*f-e*x*f-h*n*m+e*d*m)*C,t[14]=(g*a*s-r*x*s-g*n*c+e*x*c+r*n*m-e*a*m)*C,t[15]=(r*d*s-h*a*s+h*n*c-e*d*c-r*n*f+e*a*f)*C,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,h=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*r,0,l*c-s*a,h*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,h=r+r,d=a+a,f=o*l,u=o*h,g=o*d,x=r*h,m=r*d,p=a*d,v=c*l,M=c*h,_=c*d,P=n.x,E=n.y,C=n.z;return s[0]=(1-(x+p))*P,s[1]=(u+_)*P,s[2]=(g-M)*P,s[3]=0,s[4]=(u-_)*E,s[5]=(1-(f+p))*E,s[6]=(m+v)*E,s[7]=0,s[8]=(g+M)*C,s[9]=(m-v)*C,s[10]=(1-(f+x))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=os.set(s[0],s[1],s[2]).length();const r=os.set(s[4],s[5],s[6]).length(),a=os.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Pn.copy(this);const l=1/o,h=1/r,d=1/a;return Pn.elements[0]*=l,Pn.elements[1]*=l,Pn.elements[2]*=l,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=d,Pn.elements[9]*=d,Pn.elements[10]*=d,e.setFromRotationMatrix(Pn),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=oi){const c=this.elements,l=2*o/(e-t),h=2*o/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s);let u,g;if(a===oi)u=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===ir)u=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=oi){const c=this.elements,l=1/(e-t),h=1/(n-s),d=1/(r-o),f=(e+t)*l,u=(n+s)*h;let g,x;if(a===oi)g=(r+o)*d,x=-2*d;else if(a===ir)g=o*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const os=new Z,Pn=new Ce,lu=new Z(0,0,0),hu=new Z(1,1,1),gi=new Z,Eo=new Z,pn=new Z,Yc=new Ce,qc=new mo;class qn{constructor(t=0,e=0,n=0,s=qn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(on(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-on(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(on(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-on(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(on(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-on(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Yc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qc.setFromEuler(this),this.setFromQuaternion(qc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qn.DEFAULT_ORDER="XYZ";class xc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let du=0;const Zc=new Z,rs=new mo,Qn=new Ce,To=new Z,Gs=new Z,uu=new Z,fu=new mo,Kc=new Z(1,0,0),Jc=new Z(0,1,0),jc=new Z(0,0,1),$c={type:"added"},pu={type:"removed"},as={type:"childadded",child:null},Lr={type:"childremoved",child:null};class Ge extends Us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:du++}),this.uuid=ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ge.DEFAULT_UP.clone();const t=new Z,e=new qn,n=new mo,s=new Z(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ce},normalMatrix:{value:new fe}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=Ge.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.multiply(rs),this}rotateOnWorldAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.premultiply(rs),this}rotateX(t){return this.rotateOnAxis(Kc,t)}rotateY(t){return this.rotateOnAxis(Jc,t)}rotateZ(t){return this.rotateOnAxis(jc,t)}translateOnAxis(t,e){return Zc.copy(t).applyQuaternion(this.quaternion),this.position.add(Zc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Kc,t)}translateY(t){return this.translateOnAxis(Jc,t)}translateZ(t){return this.translateOnAxis(jc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?To.copy(t):To.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(Gs,To,this.up):Qn.lookAt(To,Gs,this.up),this.quaternion.setFromRotationMatrix(Qn),s&&(Qn.extractRotation(s.matrixWorld),rs.setFromRotationMatrix(Qn),this.quaternion.premultiply(rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($c),as.child=t,this.dispatchEvent(as),as.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pu),Lr.child=t,this.dispatchEvent(Lr),Lr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($c),as.child=t,this.dispatchEvent(as),as.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,t,uu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,fu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];o(t.shapes,d)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),d=r(t.shapes),f=r(t.skeletons),u=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ge.DEFAULT_UP=new Z(0,1,0);Ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const In=new Z,ti=new Z,zr=new Z,ei=new Z,cs=new Z,ls=new Z,Qc=new Z,Dr=new Z,Ur=new Z,Nr=new Z,Fr=new ze,Or=new ze,Br=new ze;class bn{constructor(t=new Z,e=new Z,n=new Z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),In.subVectors(t,e),s.cross(In);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){In.subVectors(s,e),ti.subVectors(n,e),zr.subVectors(t,e);const r=In.dot(In),a=In.dot(ti),c=In.dot(zr),l=ti.dot(ti),h=ti.dot(zr),d=r*l-a*a;if(d===0)return o.set(0,0,0),null;const f=1/d,u=(l*c-a*h)*f,g=(r*h-a*c)*f;return o.set(1-u-g,g,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ei)===null?!1:ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(t,e,n,s,o,r,a,c){return this.getBarycoord(t,e,n,s,ei)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,ei.x),c.addScaledVector(r,ei.y),c.addScaledVector(a,ei.z),c)}static getInterpolatedAttribute(t,e,n,s,o,r){return Fr.setScalar(0),Or.setScalar(0),Br.setScalar(0),Fr.fromBufferAttribute(t,e),Or.fromBufferAttribute(t,n),Br.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Fr,o.x),r.addScaledVector(Or,o.y),r.addScaledVector(Br,o.z),r}static isFrontFacing(t,e,n,s){return In.subVectors(n,e),ti.subVectors(t,e),In.cross(ti).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),In.cross(ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return bn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return bn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return bn.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return bn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return bn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;cs.subVectors(s,n),ls.subVectors(o,n),Dr.subVectors(t,n);const c=cs.dot(Dr),l=ls.dot(Dr);if(c<=0&&l<=0)return e.copy(n);Ur.subVectors(t,s);const h=cs.dot(Ur),d=ls.dot(Ur);if(h>=0&&d<=h)return e.copy(s);const f=c*d-h*l;if(f<=0&&c>=0&&h<=0)return r=c/(c-h),e.copy(n).addScaledVector(cs,r);Nr.subVectors(t,o);const u=cs.dot(Nr),g=ls.dot(Nr);if(g>=0&&u<=g)return e.copy(o);const x=u*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(ls,a);const m=h*g-u*d;if(m<=0&&d-h>=0&&u-g>=0)return Qc.subVectors(o,s),a=(d-h)/(d-h+(u-g)),e.copy(s).addScaledVector(Qc,a);const p=1/(m+x+f);return r=x*p,a=f*p,e.copy(n).addScaledVector(cs,r).addScaledVector(ls,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Th={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},Ao={h:0,s:0,l:0};function kr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ce{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Se){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,ye.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ye.workingColorSpace){if(t=$d(t,1),e=on(e,0,1),n=on(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=kr(r,o,t+1/3),this.g=kr(r,o,t),this.b=kr(r,o,t-1/3)}return ye.toWorkingColorSpace(this,s),this}setStyle(t,e=Se){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Se){const n=Th[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ai(t.r),this.g=ai(t.g),this.b=ai(t.b),this}copyLinearToSRGB(t){return this.r=Es(t.r),this.g=Es(t.g),this.b=Es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Se){return ye.fromWorkingColorSpace(an.copy(this),t),Math.round(on(an.r*255,0,255))*65536+Math.round(on(an.g*255,0,255))*256+Math.round(on(an.b*255,0,255))}getHexString(t=Se){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.fromWorkingColorSpace(an.copy(this),e);const n=an.r,s=an.g,o=an.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let c,l;const h=(a+r)/2;if(a===r)c=0,l=0;else{const d=r-a;switch(l=h<=.5?d/(r+a):d/(2-r-a),r){case n:c=(s-o)/d+(s<o?6:0);break;case s:c=(o-n)/d+2;break;case o:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.fromWorkingColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=Se){ye.fromWorkingColorSpace(an.copy(this),t);const e=an.r,n=an.g,s=an.b;return t!==Se?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(xi),this.setHSL(xi.h+t,xi.s+e,xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(xi),t.getHSL(Ao);const n=Sr(xi.h,Ao.h,e),s=Sr(xi.s,Ao.s,e),o=Sr(xi.l,Ao.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const an=new ce;ce.NAMES=Th;let mu=0;class Ns extends Us{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mu++}),this.uuid=ri(),this.name="",this.blending=Ss,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=da,this.blendDst=ua,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=Cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ts,this.stencilZFail=ts,this.stencilZPass=ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ss&&(n.blending=this.blending),this.side!==Pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==da&&(n.blendSrc=this.blendSrc),this.blendDst!==ua&&(n.blendDst=this.blendDst),this.blendEquation!==Wi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Cs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class _n extends Ns{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ye=new Z,Co=new ft;class en{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ka,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Co.fromBufferAttribute(this,e),Co.applyMatrix3(t),this.setXY(e,Co.x,Co.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Hn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ie(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Hn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Hn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Hn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Hn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array),s=Ie(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array),s=Ie(s,this.array),o=Ie(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ka&&(t.usage=this.usage),t}}class Ah extends en{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Ch extends en{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class se extends en{constructor(t,e,n){super(new Float32Array(t),e,n)}}let gu=0;const wn=new Ce,Hr=new Ge,hs=new Z,mn=new $i,Vs=new $i,tn=new Z;class Te extends Us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gu++}),this.uuid=ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yh(t)?Ch:Ah)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new fe().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,n){return wn.makeTranslation(t,e,n),this.applyMatrix4(wn),this}scale(t,e,n){return wn.makeScale(t,e,n),this.applyMatrix4(wn),this}lookAt(t){return Hr.lookAt(t),Hr.updateMatrix(),this.applyMatrix4(Hr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new se(n,3))}else{for(let n=0,s=e.count;n<s;n++){const o=t[n];e.setXYZ(n,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $i);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];mn.setFromBufferAttribute(o),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new go);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){const n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Vs.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(mn.min,Vs.min),mn.expandByPoint(tn),tn.addVectors(mn.max,Vs.max),mn.expandByPoint(tn)):(mn.expandByPoint(Vs.min),mn.expandByPoint(Vs.max))}mn.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)tn.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(tn));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)tn.fromBufferAttribute(a,l),c&&(hs.fromBufferAttribute(t,l),tn.add(hs)),s=Math.max(s,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new en(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new Z,c[R]=new Z;const l=new Z,h=new Z,d=new Z,f=new ft,u=new ft,g=new ft,x=new Z,m=new Z;function p(R,y,w){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,y),d.fromBufferAttribute(n,w),f.fromBufferAttribute(o,R),u.fromBufferAttribute(o,y),g.fromBufferAttribute(o,w),h.sub(l),d.sub(l),u.sub(f),g.sub(f);const b=1/(u.x*g.y-g.x*u.y);isFinite(b)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-u.y).multiplyScalar(b),m.copy(d).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(b),a[R].add(x),a[y].add(x),a[w].add(x),c[R].add(m),c[y].add(m),c[w].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,y=v.length;R<y;++R){const w=v[R],b=w.start,I=w.count;for(let D=b,F=b+I;D<F;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const M=new Z,_=new Z,P=new Z,E=new Z;function C(R){P.fromBufferAttribute(s,R),E.copy(P);const y=a[R];M.copy(y),M.sub(P.multiplyScalar(P.dot(y))).normalize(),_.crossVectors(E,y);const b=_.dot(c[R])<0?-1:1;r.setXYZW(R,M.x,M.y,M.z,b)}for(let R=0,y=v.length;R<y;++R){const w=v[R],b=w.start,I=w.count;for(let D=b,F=b+I;D<F;D+=3)C(t.getX(D+0)),C(t.getX(D+1)),C(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new en(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);const s=new Z,o=new Z,r=new Z,a=new Z,c=new Z,l=new Z,h=new Z,d=new Z;if(t)for(let f=0,u=t.count;f<u;f+=3){const g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,x),r.fromBufferAttribute(e,m),h.subVectors(r,o),d.subVectors(s,o),h.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),o.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),h.subVectors(r,o),d.subVectors(s,o),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)tn.fromBufferAttribute(t,e),tn.normalize(),t.setXYZ(e,tn.x,tn.y,tn.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,d=a.normalized,f=new l.constructor(c.length*h);let u=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?u=c[x]*a.data.stride+a.offset:u=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[u++]}return new en(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Te,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let h=0,d=l.length;h<d;h++){const f=l[h],u=t(f,n);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){const u=l[d];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const o=t.morphAttributes;for(const l in o){const h=[],d=o[l];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const d=r[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const tl=new Ce,Oi=new Eh,Ro=new go,el=new Z,Po=new Z,Io=new Z,Lo=new Z,Gr=new Z,zo=new Z,nl=new Z,Do=new Z;class S extends Ge{constructor(t=new Te,e=new _n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){zo.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const h=a[c],d=o[c];h!==0&&(Gr.fromBufferAttribute(d,t),r?zo.addScaledVector(Gr,h):zo.addScaledVector(Gr.sub(e),h))}e.add(zo)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(o),Oi.copy(t.ray).recast(t.near),!(Ro.containsPoint(Oi.origin)===!1&&(Oi.intersectSphere(Ro,el)===null||Oi.origin.distanceToSquared(el)>(t.far-t.near)**2))&&(tl.copy(o).invert(),Oi.copy(t.ray).applyMatrix4(tl),!(n.boundingBox!==null&&Oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Oi)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,h=o.attributes.uv1,d=o.attributes.normal,f=o.groups,u=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=r[m.materialIndex],v=Math.max(m.start,u.start),M=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let _=v,P=M;_<P;_+=3){const E=a.getX(_),C=a.getX(_+1),R=a.getX(_+2);s=Uo(this,p,t,n,l,h,d,E,C,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){const v=a.getX(m),M=a.getX(m+1),_=a.getX(m+2);s=Uo(this,r,t,n,l,h,d,v,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=r[m.materialIndex],v=Math.max(m.start,u.start),M=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));for(let _=v,P=M;_<P;_+=3){const E=_,C=_+1,R=_+2;s=Uo(this,p,t,n,l,h,d,E,C,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,u.start),x=Math.min(c.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){const v=m,M=m+1,_=m+2;s=Uo(this,r,t,n,l,h,d,v,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function xu(i,t,e,n,s,o,r,a){let c;if(t.side===Ke?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,t.side===Pi,a),c===null)return null;Do.copy(a),Do.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Do);return l<e.near||l>e.far?null:{distance:l,point:Do.clone(),object:i}}function Uo(i,t,e,n,s,o,r,a,c,l){i.getVertexPosition(a,Po),i.getVertexPosition(c,Io),i.getVertexPosition(l,Lo);const h=xu(i,t,e,n,Po,Io,Lo,nl);if(h){const d=new Z;bn.getBarycoord(nl,Po,Io,Lo,d),s&&(h.uv=bn.getInterpolatedAttribute(s,a,c,l,d,new ft)),o&&(h.uv1=bn.getInterpolatedAttribute(o,a,c,l,d,new ft)),r&&(h.normal=bn.getInterpolatedAttribute(r,a,c,l,d,new Z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new Z,materialIndex:0};bn.getNormal(Po,Io,Lo,f.normal),h.face=f,h.barycoord=d}return h}class k extends Te{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],h=[],d=[];let f=0,u=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,s,r,2),g("x","z","y",1,-1,t,n,-e,s,r,3),g("x","y","z",1,-1,t,e,n,s,o,4),g("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(d,2));function g(x,m,p,v,M,_,P,E,C,R,y){const w=_/C,b=P/R,I=_/2,D=P/2,F=E/2,B=C+1,G=R+1;let K=0,O=0;const rt=new Z;for(let vt=0;vt<G;vt++){const zt=vt*b-D;for(let Pt=0;Pt<B;Pt++){const mt=Pt*w-I;rt[x]=mt*v,rt[m]=zt*M,rt[p]=F,l.push(rt.x,rt.y,rt.z),rt[x]=0,rt[m]=0,rt[p]=E>0?1:-1,h.push(rt.x,rt.y,rt.z),d.push(Pt/C),d.push(1-vt/R),K+=1}}for(let vt=0;vt<R;vt++)for(let zt=0;zt<C;zt++){const Pt=f+zt+B*vt,mt=f+zt+B*(vt+1),W=f+(zt+1)+B*(vt+1),tt=f+(zt+1)+B*vt;c.push(Pt,mt,tt),c.push(mt,W,tt),O+=6}a.addGroup(u,O,y),u+=O,f+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new k(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function zs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function hn(i){const t={};for(let e=0;e<i.length;e++){const n=zs(i[e]);for(const s in n)t[s]=n[s]}return t}function _u(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Rh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}const vu={clone:zs,merge:hn};var Mu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class li extends Ns{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mu,this.fragmentShader=wu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zs(t.uniforms),this.uniformsGroups=_u(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Ph extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=oi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const _i=new Z,il=new ft,sl=new ft;class gn extends Ph{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ja*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(yr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ja*2*Math.atan(Math.tan(yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){_i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_i.x,_i.y).multiplyScalar(-t/_i.z),_i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_i.x,_i.y).multiplyScalar(-t/_i.z)}getViewSize(t,e){return this.getViewBounds(t,il,sl),e.subVectors(sl,il)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(yr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ds=-90,us=1;class yu extends Ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new gn(ds,us,t,e);s.layers=this.layers,this.add(s);const o=new gn(ds,us,t,e);o.layers=this.layers,this.add(o);const r=new gn(ds,us,t,e);r.layers=this.layers,this.add(r);const a=new gn(ds,us,t,e);a.layers=this.layers,this.add(a);const c=new gn(ds,us,t,e);c.layers=this.layers,this.add(c);const l=new gn(ds,us,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===oi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Ih extends cn{constructor(t,e,n,s,o,r,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Rs,super(t,e,n,s,o,r,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Su extends Ki{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ih(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Vn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new k(5,5,5),o=new li({name:"CubemapFromEquirect",uniforms:zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:bi});o.uniforms.tEquirect.value=e;const r=new S(s,o),a=e.minFilter;return e.minFilter===Yi&&(e.minFilter=Vn),new yu(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}const Vr=new Z,bu=new Z,Eu=new fe;class Gi{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Vr.subVectors(n,e).cross(bu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Vr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Eu.getNormalMatrix(t),s=this.coplanarPoint(Vr).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Bi=new go,No=new Z;class _c{constructor(t=new Gi,e=new Gi,n=new Gi,s=new Gi,o=new Gi,r=new Gi){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=oi){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],h=s[5],d=s[6],f=s[7],u=s[8],g=s[9],x=s[10],m=s[11],p=s[12],v=s[13],M=s[14],_=s[15];if(n[0].setComponents(c-o,f-l,m-u,_-p).normalize(),n[1].setComponents(c+o,f+l,m+u,_+p).normalize(),n[2].setComponents(c+r,f+h,m+g,_+v).normalize(),n[3].setComponents(c-r,f-h,m-g,_-v).normalize(),n[4].setComponents(c-a,f-d,m-x,_-M).normalize(),e===oi)n[5].setComponents(c+a,f+d,m+x,_+M).normalize();else if(e===ir)n[5].setComponents(a,d,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bi)}intersectsSprite(t){return Bi.center.set(0,0,0),Bi.radius=.7071067811865476,Bi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(No.x=s.normal.x>0?t.max.x:t.min.x,No.y=s.normal.y>0?t.max.y:t.min.y,No.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(No)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Lh(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function Tu(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){const h=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,h);else{d.sort((u,g)=>u.start-g.start);let f=0;for(let u=1;u<d.length;u++){const g=d[f],x=d[u];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,d[f]=x)}d.length=f+1;for(let u=0,g=d.length;u<g;u++){const x=d[u];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}class Zn extends Te{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,d=t/a,f=e/c,u=[],g=[],x=[],m=[];for(let p=0;p<h;p++){const v=p*f-r;for(let M=0;M<l;M++){const _=M*d-o;g.push(_,-v,0),x.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){const M=v+l*p,_=v+l*(p+1),P=v+1+l*(p+1),E=v+1+l*p;u.push(M,_,E),u.push(_,P,E)}this.setIndex(u),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(x,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zn(t.width,t.height,t.widthSegments,t.heightSegments)}}var Au=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cu=`#ifdef USE_ALPHAHASH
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
#endif`,Ru=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Iu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zu=`#ifdef USE_AOMAP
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
#endif`,Du=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Uu=`#ifdef USE_BATCHING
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
#endif`,Nu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ou=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ku=`#ifdef USE_IRIDESCENCE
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
#endif`,Hu=`#ifdef USE_BUMPMAP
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
#endif`,Gu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ku=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ju=`#define PI 3.141592653589793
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
} // validated`,ju=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$u=`vec3 transformedNormal = objectNormal;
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
#endif`,Qu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ef=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sf="gl_FragColor = linearToOutputTexel( gl_FragColor );",of=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rf=`#ifdef USE_ENVMAP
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
#endif`,af=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cf=`#ifdef USE_ENVMAP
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
#endif`,lf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hf=`#ifdef USE_ENVMAP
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
#endif`,df=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,uf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ff=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mf=`#ifdef USE_GRADIENTMAP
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
}`,gf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vf=`uniform bool receiveShadow;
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
#endif`,Mf=`#ifdef USE_ENVMAP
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
#endif`,wf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ef=`PhysicalMaterial material;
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
#endif`,Tf=`struct PhysicalMaterial {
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
}`,Af=`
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
#endif`,Cf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,If=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Df=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Uf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ff=`#if defined( USE_POINTS_UV )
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
#endif`,Of=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vf=`#ifdef USE_MORPHTARGETS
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
#endif`,Wf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Jf=`#ifdef USE_NORMALMAP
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
#endif`,jf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$f=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ep=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,np=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ip=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,op=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ap=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,up=`float getShadowMask() {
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
}`,fp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pp=`#ifdef USE_SKINNING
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
#endif`,mp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gp=`#ifdef USE_SKINNING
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
#endif`,xp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_p=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wp=`#ifdef USE_TRANSMISSION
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
#endif`,yp=`#ifdef USE_TRANSMISSION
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
#endif`,Sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ap=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cp=`uniform sampler2D t2D;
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
}`,Rp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zp=`#include <common>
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
}`,Dp=`#if DEPTH_PACKING == 3200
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
}`,Up=`#define DISTANCE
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
}`,Np=`#define DISTANCE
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
}`,Fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Op=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bp=`uniform float scale;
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
}`,kp=`uniform vec3 diffuse;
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
}`,Hp=`#include <common>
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
}`,Gp=`uniform vec3 diffuse;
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
}`,Vp=`#define LAMBERT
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
}`,Wp=`#define LAMBERT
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
}`,Xp=`#define MATCAP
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
}`,Yp=`#define MATCAP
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
}`,qp=`#define NORMAL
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
}`,Zp=`#define NORMAL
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
}`,Kp=`#define PHONG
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
}`,Jp=`#define PHONG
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
}`,jp=`#define STANDARD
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
}`,$p=`#define STANDARD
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
}`,Qp=`#define TOON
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
}`,t0=`#define TOON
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
}`,e0=`uniform float size;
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
}`,n0=`uniform vec3 diffuse;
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
}`,i0=`#include <common>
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
}`,s0=`uniform vec3 color;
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
}`,o0=`uniform float rotation;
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
}`,r0=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:Au,alphahash_pars_fragment:Cu,alphamap_fragment:Ru,alphamap_pars_fragment:Pu,alphatest_fragment:Iu,alphatest_pars_fragment:Lu,aomap_fragment:zu,aomap_pars_fragment:Du,batching_pars_vertex:Uu,batching_vertex:Nu,begin_vertex:Fu,beginnormal_vertex:Ou,bsdfs:Bu,iridescence_fragment:ku,bumpmap_pars_fragment:Hu,clipping_planes_fragment:Gu,clipping_planes_pars_fragment:Vu,clipping_planes_pars_vertex:Wu,clipping_planes_vertex:Xu,color_fragment:Yu,color_pars_fragment:qu,color_pars_vertex:Zu,color_vertex:Ku,common:Ju,cube_uv_reflection_fragment:ju,defaultnormal_vertex:$u,displacementmap_pars_vertex:Qu,displacementmap_vertex:tf,emissivemap_fragment:ef,emissivemap_pars_fragment:nf,colorspace_fragment:sf,colorspace_pars_fragment:of,envmap_fragment:rf,envmap_common_pars_fragment:af,envmap_pars_fragment:cf,envmap_pars_vertex:lf,envmap_physical_pars_fragment:Mf,envmap_vertex:hf,fog_vertex:df,fog_pars_vertex:uf,fog_fragment:ff,fog_pars_fragment:pf,gradientmap_pars_fragment:mf,lightmap_pars_fragment:gf,lights_lambert_fragment:xf,lights_lambert_pars_fragment:_f,lights_pars_begin:vf,lights_toon_fragment:wf,lights_toon_pars_fragment:yf,lights_phong_fragment:Sf,lights_phong_pars_fragment:bf,lights_physical_fragment:Ef,lights_physical_pars_fragment:Tf,lights_fragment_begin:Af,lights_fragment_maps:Cf,lights_fragment_end:Rf,logdepthbuf_fragment:Pf,logdepthbuf_pars_fragment:If,logdepthbuf_pars_vertex:Lf,logdepthbuf_vertex:zf,map_fragment:Df,map_pars_fragment:Uf,map_particle_fragment:Nf,map_particle_pars_fragment:Ff,metalnessmap_fragment:Of,metalnessmap_pars_fragment:Bf,morphinstance_vertex:kf,morphcolor_vertex:Hf,morphnormal_vertex:Gf,morphtarget_pars_vertex:Vf,morphtarget_vertex:Wf,normal_fragment_begin:Xf,normal_fragment_maps:Yf,normal_pars_fragment:qf,normal_pars_vertex:Zf,normal_vertex:Kf,normalmap_pars_fragment:Jf,clearcoat_normal_fragment_begin:jf,clearcoat_normal_fragment_maps:$f,clearcoat_pars_fragment:Qf,iridescence_pars_fragment:tp,opaque_fragment:ep,packing:np,premultiplied_alpha_fragment:ip,project_vertex:sp,dithering_fragment:op,dithering_pars_fragment:rp,roughnessmap_fragment:ap,roughnessmap_pars_fragment:cp,shadowmap_pars_fragment:lp,shadowmap_pars_vertex:hp,shadowmap_vertex:dp,shadowmask_pars_fragment:up,skinbase_vertex:fp,skinning_pars_vertex:pp,skinning_vertex:mp,skinnormal_vertex:gp,specularmap_fragment:xp,specularmap_pars_fragment:_p,tonemapping_fragment:vp,tonemapping_pars_fragment:Mp,transmission_fragment:wp,transmission_pars_fragment:yp,uv_pars_fragment:Sp,uv_pars_vertex:bp,uv_vertex:Ep,worldpos_vertex:Tp,background_vert:Ap,background_frag:Cp,backgroundCube_vert:Rp,backgroundCube_frag:Pp,cube_vert:Ip,cube_frag:Lp,depth_vert:zp,depth_frag:Dp,distanceRGBA_vert:Up,distanceRGBA_frag:Np,equirect_vert:Fp,equirect_frag:Op,linedashed_vert:Bp,linedashed_frag:kp,meshbasic_vert:Hp,meshbasic_frag:Gp,meshlambert_vert:Vp,meshlambert_frag:Wp,meshmatcap_vert:Xp,meshmatcap_frag:Yp,meshnormal_vert:qp,meshnormal_frag:Zp,meshphong_vert:Kp,meshphong_frag:Jp,meshphysical_vert:jp,meshphysical_frag:$p,meshtoon_vert:Qp,meshtoon_frag:t0,points_vert:e0,points_frag:n0,shadow_vert:i0,shadow_frag:s0,sprite_vert:o0,sprite_frag:r0},Zt={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},Bn={basic:{uniforms:hn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:hn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,Zt.lights,{emissive:{value:new ce(0)}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:hn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,Zt.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:hn([Zt.common,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.roughnessmap,Zt.metalnessmap,Zt.fog,Zt.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:hn([Zt.common,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.gradientmap,Zt.fog,Zt.lights,{emissive:{value:new ce(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:hn([Zt.common,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:hn([Zt.points,Zt.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:hn([Zt.common,Zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:hn([Zt.common,Zt.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:hn([Zt.common,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:hn([Zt.sprite,Zt.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distanceRGBA:{uniforms:hn([Zt.common,Zt.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distanceRGBA_vert,fragmentShader:me.distanceRGBA_frag},shadow:{uniforms:hn([Zt.lights,Zt.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};Bn.physical={uniforms:hn([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};const Fo={r:0,b:0,g:0},ki=new qn,a0=new Ce;function c0(i,t,e,n,s,o,r){const a=new ce(0);let c=o===!0?0:1,l,h,d=null,f=0,u=null;function g(v){let M=v.isScene===!0?v.background:null;return M&&M.isTexture&&(M=(v.backgroundBlurriness>0?e:t).get(M)),M}function x(v){let M=!1;const _=g(v);_===null?p(a,c):_&&_.isColor&&(p(_,1),M=!0);const P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,M){const _=g(M);_&&(_.isCubeTexture||_.mapping===lr)?(h===void 0&&(h=new S(new k(1,1,1),new li({name:"BackgroundCubeMaterial",uniforms:zs(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ki.copy(M.backgroundRotation),ki.x*=-1,ki.y*=-1,ki.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ki.y*=-1,ki.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(a0.makeRotationFromEuler(ki)),h.material.toneMapped=ye.getTransfer(_.colorSpace)!==Pe,(d!==_||f!==_.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,d=_,f=_.version,u=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new S(new Zn(2,2),new li({name:"BackgroundMaterial",uniforms:zs(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ye.getTransfer(_.colorSpace)!==Pe,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||f!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=_,f=_.version,u=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,M){v.getRGB(Fo,Rh(i)),n.buffers.color.setClear(Fo.r,Fo.g,Fo.b,M,r)}return{getClearColor:function(){return a},setClearColor:function(v,M=1){a.set(v),c=M,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:x,addToRenderList:m}}function l0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let o=s,r=!1;function a(w,b,I,D,F){let B=!1;const G=d(D,I,b);o!==G&&(o=G,l(o.object)),B=u(w,D,I,F),B&&g(w,D,I,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(B||r)&&(r=!1,_(w,b,I,D),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function d(w,b,I){const D=I.wireframe===!0;let F=n[w.id];F===void 0&&(F={},n[w.id]=F);let B=F[b.id];B===void 0&&(B={},F[b.id]=B);let G=B[D];return G===void 0&&(G=f(c()),B[D]=G),G}function f(w){const b=[],I=[],D=[];for(let F=0;F<e;F++)b[F]=0,I[F]=0,D[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:I,attributeDivisors:D,object:w,attributes:{},index:null}}function u(w,b,I,D){const F=o.attributes,B=b.attributes;let G=0;const K=I.getAttributes();for(const O in K)if(K[O].location>=0){const vt=F[O];let zt=B[O];if(zt===void 0&&(O==="instanceMatrix"&&w.instanceMatrix&&(zt=w.instanceMatrix),O==="instanceColor"&&w.instanceColor&&(zt=w.instanceColor)),vt===void 0||vt.attribute!==zt||zt&&vt.data!==zt.data)return!0;G++}return o.attributesNum!==G||o.index!==D}function g(w,b,I,D){const F={},B=b.attributes;let G=0;const K=I.getAttributes();for(const O in K)if(K[O].location>=0){let vt=B[O];vt===void 0&&(O==="instanceMatrix"&&w.instanceMatrix&&(vt=w.instanceMatrix),O==="instanceColor"&&w.instanceColor&&(vt=w.instanceColor));const zt={};zt.attribute=vt,vt&&vt.data&&(zt.data=vt.data),F[O]=zt,G++}o.attributes=F,o.attributesNum=G,o.index=D}function x(){const w=o.newAttributes;for(let b=0,I=w.length;b<I;b++)w[b]=0}function m(w){p(w,0)}function p(w,b){const I=o.newAttributes,D=o.enabledAttributes,F=o.attributeDivisors;I[w]=1,D[w]===0&&(i.enableVertexAttribArray(w),D[w]=1),F[w]!==b&&(i.vertexAttribDivisor(w,b),F[w]=b)}function v(){const w=o.newAttributes,b=o.enabledAttributes;for(let I=0,D=b.length;I<D;I++)b[I]!==w[I]&&(i.disableVertexAttribArray(I),b[I]=0)}function M(w,b,I,D,F,B,G){G===!0?i.vertexAttribIPointer(w,b,I,F,B):i.vertexAttribPointer(w,b,I,D,F,B)}function _(w,b,I,D){x();const F=D.attributes,B=I.getAttributes(),G=b.defaultAttributeValues;for(const K in B){const O=B[K];if(O.location>=0){let rt=F[K];if(rt===void 0&&(K==="instanceMatrix"&&w.instanceMatrix&&(rt=w.instanceMatrix),K==="instanceColor"&&w.instanceColor&&(rt=w.instanceColor)),rt!==void 0){const vt=rt.normalized,zt=rt.itemSize,Pt=t.get(rt);if(Pt===void 0)continue;const mt=Pt.buffer,W=Pt.type,tt=Pt.bytesPerElement,ot=W===i.INT||W===i.UNSIGNED_INT||rt.gpuType===hc;if(rt.isInterleavedBufferAttribute){const at=rt.data,_t=at.stride,wt=rt.offset;if(at.isInstancedInterleavedBuffer){for(let gt=0;gt<O.locationSize;gt++)p(O.location+gt,at.meshPerAttribute);w.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let gt=0;gt<O.locationSize;gt++)m(O.location+gt);i.bindBuffer(i.ARRAY_BUFFER,mt);for(let gt=0;gt<O.locationSize;gt++)M(O.location+gt,zt/O.locationSize,W,vt,_t*tt,(wt+zt/O.locationSize*gt)*tt,ot)}else{if(rt.isInstancedBufferAttribute){for(let at=0;at<O.locationSize;at++)p(O.location+at,rt.meshPerAttribute);w.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let at=0;at<O.locationSize;at++)m(O.location+at);i.bindBuffer(i.ARRAY_BUFFER,mt);for(let at=0;at<O.locationSize;at++)M(O.location+at,zt/O.locationSize,W,vt,zt*tt,zt/O.locationSize*at*tt,ot)}}else if(G!==void 0){const vt=G[K];if(vt!==void 0)switch(vt.length){case 2:i.vertexAttrib2fv(O.location,vt);break;case 3:i.vertexAttrib3fv(O.location,vt);break;case 4:i.vertexAttrib4fv(O.location,vt);break;default:i.vertexAttrib1fv(O.location,vt)}}}}v()}function P(){R();for(const w in n){const b=n[w];for(const I in b){const D=b[I];for(const F in D)h(D[F].object),delete D[F];delete b[I]}delete n[w]}}function E(w){if(n[w.id]===void 0)return;const b=n[w.id];for(const I in b){const D=b[I];for(const F in D)h(D[F].object),delete D[F];delete b[I]}delete n[w.id]}function C(w){for(const b in n){const I=n[b];if(I[w.id]===void 0)continue;const D=I[w.id];for(const F in D)h(D[F].object),delete D[F];delete I[w.id]}}function R(){y(),r=!0,o!==s&&(o=s,l(o.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:y,dispose:P,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function h0(i,t,e){let n;function s(l){n=l}function o(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function r(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let u=0;for(let g=0;g<d;g++)u+=h[g];e.update(u,n,1)}function c(l,h,d,f){if(d===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<l.length;g++)r(l[g],h[g],f[g]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,d);let g=0;for(let x=0;x<d;x++)g+=h[x]*f[x];e.update(g,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function d0(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(C){return!(C!==Nn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const R=C===po&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==ci&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Wn&&!R)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:u,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:P,maxSamples:E}}function u0(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new Gi,a=new fe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const u=d.length!==0||f||n!==0||s;return s=f,n=d.length,u},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){const g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||o&&!m)o?h(null):l();else{const v=o?0:n,M=v*4;let _=p.clippingState||null;c.value=_,_=h(g,f,M,u);for(let P=0;P!==M;++P)_[P]=e[P];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,u,g){const x=d!==null?d.length:0;let m=null;if(x!==0){if(m=c.value,g!==!0||m===null){const p=u+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,_=u;M!==x;++M,_+=4)r.copy(d[M]).applyMatrix4(v,a),r.normal.toArray(m,_),m[_+3]=r.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function f0(i){let t=new WeakMap;function e(r,a){return a===Ma?r.mapping=Rs:a===wa&&(r.mapping=Ps),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Ma||a===wa)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new Su(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}class zh extends Ph{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ws=4,ol=[.125,.215,.35,.446,.526,.582],Xi=20,Wr=new zh,rl=new ce;let Xr=null,Yr=0,qr=0,Zr=!1;const Vi=(1+Math.sqrt(5))/2,fs=1/Vi,al=[new Z(-Vi,fs,0),new Z(Vi,fs,0),new Z(-fs,0,Vi),new Z(fs,0,Vi),new Z(0,Vi,-fs),new Z(0,Vi,fs),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)];class cl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Xr=this._renderer.getRenderTarget(),Yr=this._renderer.getActiveCubeFace(),qr=this._renderer.getActiveMipmapLevel(),Zr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Xr,Yr,qr),this._renderer.xr.enabled=Zr,t.scissorTest=!1,Oo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Rs||t.mapping===Ps?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Xr=this._renderer.getRenderTarget(),Yr=this._renderer.getActiveCubeFace(),qr=this._renderer.getActiveMipmapLevel(),Zr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Vn,minFilter:Vn,generateMipmaps:!1,type:po,format:Nn,colorSpace:Ds,depthBuffer:!1},s=ll(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ll(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=p0(o)),this._blurMaterial=m0(o,t,e)}return s}_compileMaterial(t){const e=new S(this._lodPlanes[0],t);this._renderer.compile(e,Wr)}_sceneToCubeUV(t,e,n,s){const a=new gn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(rl),h.toneMapping=Ei,h.autoClear=!1;const u=new _n({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),g=new S(new k,u);let x=!1;const m=t.background;m?m.isColor&&(u.color.copy(m),t.background=null,x=!0):(u.color.copy(rl),x=!0);for(let p=0;p<6;p++){const v=p%3;v===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):v===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const M=this._cubeSize;Oo(s,v*M,p>2?M:0,M,M),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Rs||t.mapping===Ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=dl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hl());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new S(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;Oo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,Wr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=al[(s-o-1)%al.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new S(this._lodPlanes[s],l),f=l.uniforms,u=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*u):2*Math.PI/(2*Xi-1),x=o/g,m=isFinite(o)?1+Math.floor(h*x):Xi;m>Xi&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Xi}`);const p=[];let v=0;for(let C=0;C<Xi;++C){const R=C/x,y=Math.exp(-R*R/2);p.push(y),C===0?v+=y:C<m&&(v+=2*y)}for(let C=0;C<p.length;C++)p[C]=p[C]/v;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=r==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;const _=this._sizeLods[s],P=3*_*(s>M-ws?s-M+ws:0),E=4*(this._cubeSize-_);Oo(e,P,E,3*_,2*_),c.setRenderTarget(e),c.render(d,Wr)}}function p0(i){const t=[],e=[],n=[];let s=i;const o=i-ws+1+ol.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>i-ws?c=ol[r-i+ws-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,d=1+l,f=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*u),M=new Float32Array(m*g*u),_=new Float32Array(p*g*u);for(let E=0;E<u;E++){const C=E%3*2/3-1,R=E>2?0:-1,y=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];v.set(y,x*g*E),M.set(f,m*g*E);const w=[E,E,E,E,E,E];_.set(w,p*g*E)}const P=new Te;P.setAttribute("position",new en(v,x)),P.setAttribute("uv",new en(M,m)),P.setAttribute("faceIndex",new en(_,p)),t.push(P),s>ws&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ll(i,t,e){const n=new Ki(i,t,e);return n.texture.mapping=lr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Oo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function m0(i,t,e){const n=new Float32Array(Xi),s=new Z(0,1,0);return new li({name:"SphericalGaussianBlur",defines:{n:Xi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:vc(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function hl(){return new li({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vc(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function dl(){return new li({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function vc(){return`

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
	`}function g0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Ma||c===wa,h=c===Rs||c===Ps;if(l||h){let d=t.get(a);const f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new cl(i)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const u=a.image;return l&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new cl(i)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",o),d.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function x0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&js("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function _0(i,t,e,n){const s={},o=new WeakMap;function r(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const x=f.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}f.removeEventListener("dispose",r),delete s[f.id];const u=o.get(f);u&&(t.remove(u),o.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",r),s[f.id]=!0,e.memory.geometries++),f}function c(d){const f=d.attributes;for(const g in f)t.update(f[g],i.ARRAY_BUFFER);const u=d.morphAttributes;for(const g in u){const x=u[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],i.ARRAY_BUFFER)}}function l(d){const f=[],u=d.index,g=d.attributes.position;let x=0;if(u!==null){const v=u.array;x=u.version;for(let M=0,_=v.length;M<_;M+=3){const P=v[M+0],E=v[M+1],C=v[M+2];f.push(P,E,E,C,C,P)}}else if(g!==void 0){const v=g.array;x=g.version;for(let M=0,_=v.length/3-1;M<_;M+=3){const P=M+0,E=M+1,C=M+2;f.push(P,E,E,C,C,P)}}else return;const m=new(yh(f)?Ch:Ah)(f,1);m.version=x;const p=o.get(d);p&&t.remove(p),o.set(d,m)}function h(d){const f=o.get(d);if(f){const u=d.index;u!==null&&f.version<u.version&&l(d)}else l(d);return o.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function v0(i,t,e){let n;function s(f){n=f}let o,r;function a(f){o=f.type,r=f.bytesPerElement}function c(f,u){i.drawElements(n,u,o,f*r),e.update(u,n,1)}function l(f,u,g){g!==0&&(i.drawElementsInstanced(n,u,o,f*r,g),e.update(u,n,g))}function h(f,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,o,f,0,g);let m=0;for(let p=0;p<g;p++)m+=u[p];e.update(m,n,1)}function d(f,u,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/r,u[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,u,0,o,f,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=u[v]*x[v];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function M0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function w0(i,t,e){const n=new WeakMap,s=new ze;function o(r,a,c){const l=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==d){let w=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",w)};var u=w;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),m===!0&&(_=3);let P=a.attributes.position.count*_,E=1;P>t.maxTextureSize&&(E=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const C=new Float32Array(P*E*4*d),R=new bh(C,P,E,d);R.type=Wn,R.needsUpdate=!0;const y=_*4;for(let b=0;b<d;b++){const I=p[b],D=v[b],F=M[b],B=P*E*4*b;for(let G=0;G<I.count;G++){const K=G*y;g===!0&&(s.fromBufferAttribute(I,G),C[B+K+0]=s.x,C[B+K+1]=s.y,C[B+K+2]=s.z,C[B+K+3]=0),x===!0&&(s.fromBufferAttribute(D,G),C[B+K+4]=s.x,C[B+K+5]=s.y,C[B+K+6]=s.z,C[B+K+7]=0),m===!0&&(s.fromBufferAttribute(F,G),C[B+K+8]=s.x,C[B+K+9]=s.y,C[B+K+10]=s.z,C[B+K+11]=F.itemSize===4?s.w:1)}}f={count:d,texture:R,size:new ft(P,E)},n.set(a,f),a.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const x=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:o}}function y0(i,t,e,n){let s=new WeakMap;function o(c){const l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}class Dh extends cn{constructor(t,e,n,s,o,r,a,c,l,h=bs){if(h!==bs&&h!==Ls)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===bs&&(n=Zi),n===void 0&&h===Ls&&(n=Is),super(null,s,o,r,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:vn,this.minFilter=c!==void 0?c:vn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Uh=new cn,ul=new Dh(1,1),Nh=new bh,Fh=new au,Oh=new Ih,fl=[],pl=[],ml=new Float32Array(16),gl=new Float32Array(9),xl=new Float32Array(4);function Fs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=fl[s];if(o===void 0&&(o=new Float32Array(s),fl[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function $e(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function dr(i,t){let e=pl[t];e===void 0&&(e=new Int32Array(t),pl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function S0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function b0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2fv(this.addr,t),$e(e,t)}}function E0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;i.uniform3fv(this.addr,t),$e(e,t)}}function T0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4fv(this.addr,t),$e(e,t)}}function A0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(je(e,n))return;xl.set(n),i.uniformMatrix2fv(this.addr,!1,xl),$e(e,n)}}function C0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(je(e,n))return;gl.set(n),i.uniformMatrix3fv(this.addr,!1,gl),$e(e,n)}}function R0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(je(e,n))return;ml.set(n),i.uniformMatrix4fv(this.addr,!1,ml),$e(e,n)}}function P0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function I0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2iv(this.addr,t),$e(e,t)}}function L0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3iv(this.addr,t),$e(e,t)}}function z0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4iv(this.addr,t),$e(e,t)}}function D0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function U0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2uiv(this.addr,t),$e(e,t)}}function N0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3uiv(this.addr,t),$e(e,t)}}function F0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4uiv(this.addr,t),$e(e,t)}}function O0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(ul.compareFunction=wh,o=ul):o=Uh,e.setTexture2D(t||o,s)}function B0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Fh,s)}function k0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Oh,s)}function H0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Nh,s)}function G0(i){switch(i){case 5126:return S0;case 35664:return b0;case 35665:return E0;case 35666:return T0;case 35674:return A0;case 35675:return C0;case 35676:return R0;case 5124:case 35670:return P0;case 35667:case 35671:return I0;case 35668:case 35672:return L0;case 35669:case 35673:return z0;case 5125:return D0;case 36294:return U0;case 36295:return N0;case 36296:return F0;case 35678:case 36198:case 36298:case 36306:case 35682:return O0;case 35679:case 36299:case 36307:return B0;case 35680:case 36300:case 36308:case 36293:return k0;case 36289:case 36303:case 36311:case 36292:return H0}}function V0(i,t){i.uniform1fv(this.addr,t)}function W0(i,t){const e=Fs(t,this.size,2);i.uniform2fv(this.addr,e)}function X0(i,t){const e=Fs(t,this.size,3);i.uniform3fv(this.addr,e)}function Y0(i,t){const e=Fs(t,this.size,4);i.uniform4fv(this.addr,e)}function q0(i,t){const e=Fs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Z0(i,t){const e=Fs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function K0(i,t){const e=Fs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function J0(i,t){i.uniform1iv(this.addr,t)}function j0(i,t){i.uniform2iv(this.addr,t)}function $0(i,t){i.uniform3iv(this.addr,t)}function Q0(i,t){i.uniform4iv(this.addr,t)}function tm(i,t){i.uniform1uiv(this.addr,t)}function em(i,t){i.uniform2uiv(this.addr,t)}function nm(i,t){i.uniform3uiv(this.addr,t)}function im(i,t){i.uniform4uiv(this.addr,t)}function sm(i,t,e){const n=this.cache,s=t.length,o=dr(e,s);je(n,o)||(i.uniform1iv(this.addr,o),$e(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||Uh,o[r])}function om(i,t,e){const n=this.cache,s=t.length,o=dr(e,s);je(n,o)||(i.uniform1iv(this.addr,o),$e(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||Fh,o[r])}function rm(i,t,e){const n=this.cache,s=t.length,o=dr(e,s);je(n,o)||(i.uniform1iv(this.addr,o),$e(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||Oh,o[r])}function am(i,t,e){const n=this.cache,s=t.length,o=dr(e,s);je(n,o)||(i.uniform1iv(this.addr,o),$e(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Nh,o[r])}function cm(i){switch(i){case 5126:return V0;case 35664:return W0;case 35665:return X0;case 35666:return Y0;case 35674:return q0;case 35675:return Z0;case 35676:return K0;case 5124:case 35670:return J0;case 35667:case 35671:return j0;case 35668:case 35672:return $0;case 35669:case 35673:return Q0;case 5125:return tm;case 36294:return em;case 36295:return nm;case 36296:return im;case 35678:case 36198:case 36298:case 36306:case 35682:return sm;case 35679:case 36299:case 36307:return om;case 35680:case 36300:case 36308:case 36293:return rm;case 36289:case 36303:case 36311:case 36292:return am}}class lm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=G0(e.type)}}class hm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cm(e.type)}}class dm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const Kr=/(\w+)(\])?(\[|\.)?/g;function _l(i,t){i.seq.push(t),i.map[t.id]=t}function um(i,t,e){const n=i.name,s=n.length;for(Kr.lastIndex=0;;){const o=Kr.exec(n),r=Kr.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){_l(e,l===void 0?new lm(a,i,t):new hm(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new dm(a),_l(e,d)),e=d}}}class nr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);um(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function vl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const fm=37297;let pm=0;function mm(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const Ml=new fe;function gm(i){ye._getMatrix(Ml,ye.workingColorSpace,i);const t=`mat3( ${Ml.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(i)){case hr:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function wl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+mm(i.getShaderSource(t),r)}else return s}function xm(i,t){const e=gm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function _m(i,t){let e;switch(t){case Ud:e="Linear";break;case Nd:e="Reinhard";break;case Fd:e="Cineon";break;case lh:e="ACESFilmic";break;case Bd:e="AgX";break;case kd:e="Neutral";break;case Od:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Bo=new Z;function vm(){ye.getLuminanceCoefficients(Bo);const i=Bo.x.toFixed(4),t=Bo.y.toFixed(4),e=Bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($s).join(`
`)}function wm(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ym(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function $s(i){return i!==""}function yl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Sl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Sm=/^[ \t]*#include +<([\w\d./]+)>/gm;function ja(i){return i.replace(Sm,Em)}const bm=new Map;function Em(i,t){let e=me[t];if(e===void 0){const n=bm.get(t);if(n!==void 0)e=me[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ja(e)}const Tm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bl(i){return i.replace(Tm,Am)}function Am(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function El(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Cm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===rh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ah?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ni&&(t="SHADOWMAP_TYPE_VSM"),t}function Rm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Rs:case Ps:t="ENVMAP_TYPE_CUBE";break;case lr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Pm(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ps:t="ENVMAP_MODE_REFRACTION";break}return t}function Im(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ch:t="ENVMAP_BLENDING_MULTIPLY";break;case zd:t="ENVMAP_BLENDING_MIX";break;case Dd:t="ENVMAP_BLENDING_ADD";break}return t}function Lm(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function zm(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=Cm(e),l=Rm(e),h=Pm(e),d=Im(e),f=Lm(e),u=Mm(e),g=wm(o),x=s.createProgram();let m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter($s).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter($s).join(`
`),p.length>0&&(p+=`
`)):(m=[El(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($s).join(`
`),p=[El(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ei?"#define TONE_MAPPING":"",e.toneMapping!==Ei?me.tonemapping_pars_fragment:"",e.toneMapping!==Ei?_m("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,xm("linearToOutputTexel",e.outputColorSpace),vm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($s).join(`
`)),r=ja(r),r=yl(r,e),r=Sl(r,e),a=ja(a),a=yl(a,e),a=Sl(a,e),r=bl(r),a=bl(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Oc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Oc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=v+m+r,_=v+p+a,P=vl(s,s.VERTEX_SHADER,M),E=vl(s,s.FRAGMENT_SHADER,_);s.attachShader(x,P),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(b){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(x).trim(),D=s.getShaderInfoLog(P).trim(),F=s.getShaderInfoLog(E).trim();let B=!0,G=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,P,E);else{const K=wl(s,P,"vertex"),O=wl(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+I+`
`+K+`
`+O)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(D===""||F==="")&&(G=!1);G&&(b.diagnostics={runnable:B,programLog:I,vertexShader:{log:D,prefix:m},fragmentShader:{log:F,prefix:p}})}s.deleteShader(P),s.deleteShader(E),R=new nr(s,x),y=ym(s,x)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let y;this.getAttributes=function(){return y===void 0&&C(this),y};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,fm)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=pm++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=E,this}let Dm=0;class Um{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Nm(t),e.set(t,n)),n}}class Nm{constructor(t){this.id=Dm++,this.code=t,this.usedTimes=0}}function Fm(i,t,e,n,s,o,r){const a=new xc,c=new Um,l=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures;let u=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,w,b,I,D){const F=I.fog,B=D.geometry,G=y.isMeshStandardMaterial?I.environment:null,K=(y.isMeshStandardMaterial?e:t).get(y.envMap||G),O=K&&K.mapping===lr?K.image.height:null,rt=g[y.type];y.precision!==null&&(u=s.getMaxPrecision(y.precision),u!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));const vt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,zt=vt!==void 0?vt.length:0;let Pt=0;B.morphAttributes.position!==void 0&&(Pt=1),B.morphAttributes.normal!==void 0&&(Pt=2),B.morphAttributes.color!==void 0&&(Pt=3);let mt,W,tt,ot;if(rt){const ve=Bn[rt];mt=ve.vertexShader,W=ve.fragmentShader}else mt=y.vertexShader,W=y.fragmentShader,c.update(y),tt=c.getVertexShaderID(y),ot=c.getFragmentShaderID(y);const at=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),wt=D.isInstancedMesh===!0,gt=D.isBatchedMesh===!0,kt=!!y.map,X=!!y.matcap,it=!!K,L=!!y.aoMap,yt=!!y.lightMap,ut=!!y.bumpMap,It=!!y.normalMap,Mt=!!y.displacementMap,Bt=!!y.emissiveMap,Rt=!!y.metalnessMap,z=!!y.roughnessMap,A=y.anisotropy>0,q=y.clearcoat>0,nt=y.dispersion>0,ht=y.iridescence>0,ct=y.sheen>0,Ut=y.transmission>0,St=A&&!!y.anisotropyMap,Ot=q&&!!y.clearcoatMap,oe=q&&!!y.clearcoatNormalMap,At=q&&!!y.clearcoatRoughnessMap,Xt=ht&&!!y.iridescenceMap,ee=ht&&!!y.iridescenceThicknessMap,ie=ct&&!!y.sheenColorMap,Kt=ct&&!!y.sheenRoughnessMap,ge=!!y.specularMap,ae=!!y.specularColorMap,he=!!y.specularIntensityMap,Q=Ut&&!!y.transmissionMap,Ht=Ut&&!!y.thicknessMap,dt=!!y.gradientMap,xt=!!y.alphaMap,Yt=y.alphaTest>0,Ft=!!y.alphaHash,$t=!!y.extensions;let we=Ei;y.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(we=i.toneMapping);const Fe={shaderID:rt,shaderType:y.type,shaderName:y.name,vertexShader:mt,fragmentShader:W,defines:y.defines,customVertexShaderID:tt,customFragmentShaderID:ot,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:gt,batchingColor:gt&&D._colorsTexture!==null,instancing:wt,instancingColor:wt&&D.instanceColor!==null,instancingMorph:wt&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:at===null?i.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Ds,alphaToCoverage:!!y.alphaToCoverage,map:kt,matcap:X,envMap:it,envMapMode:it&&K.mapping,envMapCubeUVHeight:O,aoMap:L,lightMap:yt,bumpMap:ut,normalMap:It,displacementMap:f&&Mt,emissiveMap:Bt,normalMapObjectSpace:It&&y.normalMapType===Wd,normalMapTangentSpace:It&&y.normalMapType===Mh,metalnessMap:Rt,roughnessMap:z,anisotropy:A,anisotropyMap:St,clearcoat:q,clearcoatMap:Ot,clearcoatNormalMap:oe,clearcoatRoughnessMap:At,dispersion:nt,iridescence:ht,iridescenceMap:Xt,iridescenceThicknessMap:ee,sheen:ct,sheenColorMap:ie,sheenRoughnessMap:Kt,specularMap:ge,specularColorMap:ae,specularIntensityMap:he,transmission:Ut,transmissionMap:Q,thicknessMap:Ht,gradientMap:dt,opaque:y.transparent===!1&&y.blending===Ss&&y.alphaToCoverage===!1,alphaMap:xt,alphaTest:Yt,alphaHash:Ft,combine:y.combine,mapUv:kt&&x(y.map.channel),aoMapUv:L&&x(y.aoMap.channel),lightMapUv:yt&&x(y.lightMap.channel),bumpMapUv:ut&&x(y.bumpMap.channel),normalMapUv:It&&x(y.normalMap.channel),displacementMapUv:Mt&&x(y.displacementMap.channel),emissiveMapUv:Bt&&x(y.emissiveMap.channel),metalnessMapUv:Rt&&x(y.metalnessMap.channel),roughnessMapUv:z&&x(y.roughnessMap.channel),anisotropyMapUv:St&&x(y.anisotropyMap.channel),clearcoatMapUv:Ot&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:oe&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Xt&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:ie&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:Kt&&x(y.sheenRoughnessMap.channel),specularMapUv:ge&&x(y.specularMap.channel),specularColorMapUv:ae&&x(y.specularColorMap.channel),specularIntensityMapUv:he&&x(y.specularIntensityMap.channel),transmissionMapUv:Q&&x(y.transmissionMap.channel),thicknessMapUv:Ht&&x(y.thicknessMap.channel),alphaMapUv:xt&&x(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(It||A),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!B.attributes.uv&&(kt||xt),fog:!!F,useFog:y.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:_t,skinning:D.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:zt,morphTextureStride:Pt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&b.length>0,shadowMapType:i.shadowMap.type,toneMapping:we,decodeVideoTexture:kt&&y.map.isVideoTexture===!0&&ye.getTransfer(y.map.colorSpace)===Pe,decodeVideoTextureEmissive:Bt&&y.emissiveMap.isVideoTexture===!0&&ye.getTransfer(y.emissiveMap.colorSpace)===Pe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===be,flipSided:y.side===Ke,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:$t&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&y.extensions.multiDraw===!0||gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function p(y){const w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(const b in y.defines)w.push(b),w.push(y.defines[b]);return y.isRawShaderMaterial===!1&&(v(w,y),M(w,y),w.push(i.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function v(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapCubeUVHeight),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.morphAttributeCount),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function M(y,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),y.push(a.mask)}function _(y){const w=g[y.type];let b;if(w){const I=Bn[w];b=vu.clone(I.uniforms)}else b=y.uniforms;return b}function P(y,w){let b;for(let I=0,D=h.length;I<D;I++){const F=h[I];if(F.cacheKey===w){b=F,++b.usedTimes;break}}return b===void 0&&(b=new zm(i,w,y,o),h.push(b)),b}function E(y){if(--y.usedTimes===0){const w=h.indexOf(y);h[w]=h[h.length-1],h.pop(),y.destroy()}}function C(y){c.remove(y)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:P,releaseProgram:E,releaseShaderCache:C,programs:h,dispose:R}}function Om(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function Bm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Tl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Al(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(d,f,u,g,x,m){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:f,material:u,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},i[t]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=u,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=x,p.group=m),t++,p}function a(d,f,u,g,x,m){const p=r(d,f,u,g,x,m);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):e.push(p)}function c(d,f,u,g,x,m){const p=r(d,f,u,g,x,m);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function l(d,f){e.length>1&&e.sort(d||Bm),n.length>1&&n.sort(f||Tl),s.length>1&&s.sort(f||Tl)}function h(){for(let d=t,f=i.length;d<f;d++){const u=i[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:h,sort:l}}function km(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new Al,i.set(n,[r])):s>=o.length?(r=new Al,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function Hm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Z,color:new ce};break;case"SpotLight":e={position:new Z,direction:new Z,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new ce,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":e={color:new ce,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[t.id]=e,e}}}function Gm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Vm=0;function Wm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Xm(i){const t=new Hm,e=Gm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new Z);const s=new Z,o=new Ce,r=new Ce;function a(l){let h=0,d=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let u=0,g=0,x=0,m=0,p=0,v=0,M=0,_=0,P=0,E=0,C=0;l.sort(Wm);for(let y=0,w=l.length;y<w;y++){const b=l[y],I=b.color,D=b.intensity,F=b.distance,B=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)h+=I.r*D,d+=I.g*D,f+=I.b*D;else if(b.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(b.sh.coefficients[G],D);C++}else if(b.isDirectionalLight){const G=t.get(b);if(G.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const K=b.shadow,O=e.get(b);O.shadowIntensity=K.intensity,O.shadowBias=K.bias,O.shadowNormalBias=K.normalBias,O.shadowRadius=K.radius,O.shadowMapSize=K.mapSize,n.directionalShadow[u]=O,n.directionalShadowMap[u]=B,n.directionalShadowMatrix[u]=b.shadow.matrix,v++}n.directional[u]=G,u++}else if(b.isSpotLight){const G=t.get(b);G.position.setFromMatrixPosition(b.matrixWorld),G.color.copy(I).multiplyScalar(D),G.distance=F,G.coneCos=Math.cos(b.angle),G.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),G.decay=b.decay,n.spot[x]=G;const K=b.shadow;if(b.map&&(n.spotLightMap[P]=b.map,P++,K.updateMatrices(b),b.castShadow&&E++),n.spotLightMatrix[x]=K.matrix,b.castShadow){const O=e.get(b);O.shadowIntensity=K.intensity,O.shadowBias=K.bias,O.shadowNormalBias=K.normalBias,O.shadowRadius=K.radius,O.shadowMapSize=K.mapSize,n.spotShadow[x]=O,n.spotShadowMap[x]=B,_++}x++}else if(b.isRectAreaLight){const G=t.get(b);G.color.copy(I).multiplyScalar(D),G.halfWidth.set(b.width*.5,0,0),G.halfHeight.set(0,b.height*.5,0),n.rectArea[m]=G,m++}else if(b.isPointLight){const G=t.get(b);if(G.color.copy(b.color).multiplyScalar(b.intensity),G.distance=b.distance,G.decay=b.decay,b.castShadow){const K=b.shadow,O=e.get(b);O.shadowIntensity=K.intensity,O.shadowBias=K.bias,O.shadowNormalBias=K.normalBias,O.shadowRadius=K.radius,O.shadowMapSize=K.mapSize,O.shadowCameraNear=K.camera.near,O.shadowCameraFar=K.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=b.shadow.matrix,M++}n.point[g]=G,g++}else if(b.isHemisphereLight){const G=t.get(b);G.skyColor.copy(b.color).multiplyScalar(D),G.groundColor.copy(b.groundColor).multiplyScalar(D),n.hemi[p]=G,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Zt.LTC_FLOAT_1,n.rectAreaLTC2=Zt.LTC_FLOAT_2):(n.rectAreaLTC1=Zt.LTC_HALF_1,n.rectAreaLTC2=Zt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;const R=n.hash;(R.directionalLength!==u||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==v||R.numPointShadows!==M||R.numSpotShadows!==_||R.numSpotMaps!==P||R.numLightProbes!==C)&&(n.directional.length=u,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+P-E,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=C,R.directionalLength=u,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=v,R.numPointShadows=M,R.numSpotShadows=_,R.numSpotMaps=P,R.numLightProbes=C,n.version=Vm++)}function c(l,h){let d=0,f=0,u=0,g=0,x=0;const m=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){const M=l[p];if(M.isDirectionalLight){const _=n.directional[d];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(M.isSpotLight){const _=n.spot[u];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(M.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),r.identity(),o.copy(M.matrixWorld),o.premultiply(m),r.extractRotation(o),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function Cl(i){const t=new Xm(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function Ym(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new Cl(i),t.set(s,[a])):o>=r.length?(a=new Cl(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class qm extends Ns{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Zm extends Ns{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Km=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jm=`uniform sampler2D shadow_pass;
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
}`;function jm(i,t,e){let n=new _c;const s=new ft,o=new ft,r=new ze,a=new qm({depthPacking:Vd}),c=new Zm,l={},h=e.maxTextureSize,d={[Pi]:Ke,[Ke]:Pi,[be]:be},f=new li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:Km,fragmentShader:Jm}),u=f.clone();u.defines.HORIZONTAL_PASS=1;const g=new Te;g.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new S(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rh;let p=this.type;this.render=function(E,C,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const y=i.getRenderTarget(),w=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),I=i.state;I.setBlending(bi),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const D=p!==ni&&this.type===ni,F=p===ni&&this.type!==ni;for(let B=0,G=E.length;B<G;B++){const K=E[B],O=K.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);const rt=O.getFrameExtents();if(s.multiply(rt),o.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/rt.x),s.x=o.x*rt.x,O.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/rt.y),s.y=o.y*rt.y,O.mapSize.y=o.y)),O.map===null||D===!0||F===!0){const zt=this.type!==ni?{minFilter:vn,magFilter:vn}:{};O.map!==null&&O.map.dispose(),O.map=new Ki(s.x,s.y,zt),O.map.texture.name=K.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();const vt=O.getViewportCount();for(let zt=0;zt<vt;zt++){const Pt=O.getViewport(zt);r.set(o.x*Pt.x,o.y*Pt.y,o.x*Pt.z,o.y*Pt.w),I.viewport(r),O.updateMatrices(K,zt),n=O.getFrustum(),_(C,R,O.camera,K,this.type)}O.isPointLightShadow!==!0&&this.type===ni&&v(O,R),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(y,w,b)};function v(E,C){const R=t.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Ki(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(C,null,R,f,x,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(C,null,R,u,x,null)}function M(E,C,R,y){let w=null;const b=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(b!==void 0)w=b;else if(w=R.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const I=w.uuid,D=C.uuid;let F=l[I];F===void 0&&(F={},l[I]=F);let B=F[D];B===void 0&&(B=w.clone(),F[D]=B,C.addEventListener("dispose",P)),w=B}if(w.visible=C.visible,w.wireframe=C.wireframe,y===ni?w.side=C.shadowSide!==null?C.shadowSide:C.side:w.side=C.shadowSide!==null?C.shadowSide:d[C.side],w.alphaMap=C.alphaMap,w.alphaTest=C.alphaTest,w.map=C.map,w.clipShadows=C.clipShadows,w.clippingPlanes=C.clippingPlanes,w.clipIntersection=C.clipIntersection,w.displacementMap=C.displacementMap,w.displacementScale=C.displacementScale,w.displacementBias=C.displacementBias,w.wireframeLinewidth=C.wireframeLinewidth,w.linewidth=C.linewidth,R.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const I=i.properties.get(w);I.light=R}return w}function _(E,C,R,y,w){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&w===ni)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);const D=t.update(E),F=E.material;if(Array.isArray(F)){const B=D.groups;for(let G=0,K=B.length;G<K;G++){const O=B[G],rt=F[O.materialIndex];if(rt&&rt.visible){const vt=M(E,rt,y,w);E.onBeforeShadow(i,E,C,R,D,vt,O),i.renderBufferDirect(R,null,D,vt,E,O),E.onAfterShadow(i,E,C,R,D,vt,O)}}}else if(F.visible){const B=M(E,F,y,w);E.onBeforeShadow(i,E,C,R,D,B,null),i.renderBufferDirect(R,null,D,B,E,null),E.onAfterShadow(i,E,C,R,D,B,null)}}const I=E.children;for(let D=0,F=I.length;D<F;D++)_(I[D],C,R,y,w)}function P(E){E.target.removeEventListener("dispose",P);for(const R in l){const y=l[R],w=E.target.uuid;w in y&&(y[w].dispose(),delete y[w])}}}const $m={[fa]:pa,[ma]:_a,[ga]:va,[Cs]:xa,[pa]:fa,[_a]:ma,[va]:ga,[xa]:Cs};function Qm(i,t){function e(){let Q=!1;const Ht=new ze;let dt=null;const xt=new ze(0,0,0,0);return{setMask:function(Yt){dt!==Yt&&!Q&&(i.colorMask(Yt,Yt,Yt,Yt),dt=Yt)},setLocked:function(Yt){Q=Yt},setClear:function(Yt,Ft,$t,we,Fe){Fe===!0&&(Yt*=we,Ft*=we,$t*=we),Ht.set(Yt,Ft,$t,we),xt.equals(Ht)===!1&&(i.clearColor(Yt,Ft,$t,we),xt.copy(Ht))},reset:function(){Q=!1,dt=null,xt.set(-1,0,0,0)}}}function n(){let Q=!1,Ht=!1,dt=null,xt=null,Yt=null;return{setReversed:function(Ft){if(Ht!==Ft){const $t=t.get("EXT_clip_control");Ht?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT);const we=Yt;Yt=null,this.setClear(we)}Ht=Ft},getReversed:function(){return Ht},setTest:function(Ft){Ft?at(i.DEPTH_TEST):_t(i.DEPTH_TEST)},setMask:function(Ft){dt!==Ft&&!Q&&(i.depthMask(Ft),dt=Ft)},setFunc:function(Ft){if(Ht&&(Ft=$m[Ft]),xt!==Ft){switch(Ft){case fa:i.depthFunc(i.NEVER);break;case pa:i.depthFunc(i.ALWAYS);break;case ma:i.depthFunc(i.LESS);break;case Cs:i.depthFunc(i.LEQUAL);break;case ga:i.depthFunc(i.EQUAL);break;case xa:i.depthFunc(i.GEQUAL);break;case _a:i.depthFunc(i.GREATER);break;case va:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=Ft}},setLocked:function(Ft){Q=Ft},setClear:function(Ft){Yt!==Ft&&(Ht&&(Ft=1-Ft),i.clearDepth(Ft),Yt=Ft)},reset:function(){Q=!1,dt=null,xt=null,Yt=null,Ht=!1}}}function s(){let Q=!1,Ht=null,dt=null,xt=null,Yt=null,Ft=null,$t=null,we=null,Fe=null;return{setTest:function(ve){Q||(ve?at(i.STENCIL_TEST):_t(i.STENCIL_TEST))},setMask:function(ve){Ht!==ve&&!Q&&(i.stencilMask(ve),Ht=ve)},setFunc:function(ve,Qe,nn){(dt!==ve||xt!==Qe||Yt!==nn)&&(i.stencilFunc(ve,Qe,nn),dt=ve,xt=Qe,Yt=nn)},setOp:function(ve,Qe,nn){(Ft!==ve||$t!==Qe||we!==nn)&&(i.stencilOp(ve,Qe,nn),Ft=ve,$t=Qe,we=nn)},setLocked:function(ve){Q=ve},setClear:function(ve){Fe!==ve&&(i.clearStencil(ve),Fe=ve)},reset:function(){Q=!1,Ht=null,dt=null,xt=null,Yt=null,Ft=null,$t=null,we=null,Fe=null}}}const o=new e,r=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},d={},f=new WeakMap,u=[],g=null,x=!1,m=null,p=null,v=null,M=null,_=null,P=null,E=null,C=new ce(0,0,0),R=0,y=!1,w=null,b=null,I=null,D=null,F=null;const B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,K=0;const O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(O)[1]),G=K>=1):O.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),G=K>=2);let rt=null,vt={};const zt=i.getParameter(i.SCISSOR_BOX),Pt=i.getParameter(i.VIEWPORT),mt=new ze().fromArray(zt),W=new ze().fromArray(Pt);function tt(Q,Ht,dt,xt){const Yt=new Uint8Array(4),Ft=i.createTexture();i.bindTexture(Q,Ft),i.texParameteri(Q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<dt;$t++)Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?i.texImage3D(Ht,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,Yt):i.texImage2D(Ht+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Yt);return Ft}const ot={};ot[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),ot[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ot[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),at(i.DEPTH_TEST),r.setFunc(Cs),ut(!1),It(zc),at(i.CULL_FACE),L(bi);function at(Q){h[Q]!==!0&&(i.enable(Q),h[Q]=!0)}function _t(Q){h[Q]!==!1&&(i.disable(Q),h[Q]=!1)}function wt(Q,Ht){return d[Q]!==Ht?(i.bindFramebuffer(Q,Ht),d[Q]=Ht,Q===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Ht),Q===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Ht),!0):!1}function gt(Q,Ht){let dt=u,xt=!1;if(Q){dt=f.get(Ht),dt===void 0&&(dt=[],f.set(Ht,dt));const Yt=Q.textures;if(dt.length!==Yt.length||dt[0]!==i.COLOR_ATTACHMENT0){for(let Ft=0,$t=Yt.length;Ft<$t;Ft++)dt[Ft]=i.COLOR_ATTACHMENT0+Ft;dt.length=Yt.length,xt=!0}}else dt[0]!==i.BACK&&(dt[0]=i.BACK,xt=!0);xt&&i.drawBuffers(dt)}function kt(Q){return g!==Q?(i.useProgram(Q),g=Q,!0):!1}const X={[Wi]:i.FUNC_ADD,[gd]:i.FUNC_SUBTRACT,[xd]:i.FUNC_REVERSE_SUBTRACT};X[_d]=i.MIN,X[vd]=i.MAX;const it={[Md]:i.ZERO,[wd]:i.ONE,[yd]:i.SRC_COLOR,[da]:i.SRC_ALPHA,[Cd]:i.SRC_ALPHA_SATURATE,[Td]:i.DST_COLOR,[bd]:i.DST_ALPHA,[Sd]:i.ONE_MINUS_SRC_COLOR,[ua]:i.ONE_MINUS_SRC_ALPHA,[Ad]:i.ONE_MINUS_DST_COLOR,[Ed]:i.ONE_MINUS_DST_ALPHA,[Rd]:i.CONSTANT_COLOR,[Pd]:i.ONE_MINUS_CONSTANT_COLOR,[Id]:i.CONSTANT_ALPHA,[Ld]:i.ONE_MINUS_CONSTANT_ALPHA};function L(Q,Ht,dt,xt,Yt,Ft,$t,we,Fe,ve){if(Q===bi){x===!0&&(_t(i.BLEND),x=!1);return}if(x===!1&&(at(i.BLEND),x=!0),Q!==md){if(Q!==m||ve!==y){if((p!==Wi||_!==Wi)&&(i.blendEquation(i.FUNC_ADD),p=Wi,_=Wi),ve)switch(Q){case Ss:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dc:i.blendFunc(i.ONE,i.ONE);break;case Uc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}else switch(Q){case Ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Uc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}v=null,M=null,P=null,E=null,C.set(0,0,0),R=0,m=Q,y=ve}return}Yt=Yt||Ht,Ft=Ft||dt,$t=$t||xt,(Ht!==p||Yt!==_)&&(i.blendEquationSeparate(X[Ht],X[Yt]),p=Ht,_=Yt),(dt!==v||xt!==M||Ft!==P||$t!==E)&&(i.blendFuncSeparate(it[dt],it[xt],it[Ft],it[$t]),v=dt,M=xt,P=Ft,E=$t),(we.equals(C)===!1||Fe!==R)&&(i.blendColor(we.r,we.g,we.b,Fe),C.copy(we),R=Fe),m=Q,y=!1}function yt(Q,Ht){Q.side===be?_t(i.CULL_FACE):at(i.CULL_FACE);let dt=Q.side===Ke;Ht&&(dt=!dt),ut(dt),Q.blending===Ss&&Q.transparent===!1?L(bi):L(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),r.setFunc(Q.depthFunc),r.setTest(Q.depthTest),r.setMask(Q.depthWrite),o.setMask(Q.colorWrite);const xt=Q.stencilWrite;a.setTest(xt),xt&&(a.setMask(Q.stencilWriteMask),a.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),a.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),Bt(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):_t(i.SAMPLE_ALPHA_TO_COVERAGE)}function ut(Q){w!==Q&&(Q?i.frontFace(i.CW):i.frontFace(i.CCW),w=Q)}function It(Q){Q!==fd?(at(i.CULL_FACE),Q!==b&&(Q===zc?i.cullFace(i.BACK):Q===pd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_t(i.CULL_FACE),b=Q}function Mt(Q){Q!==I&&(G&&i.lineWidth(Q),I=Q)}function Bt(Q,Ht,dt){Q?(at(i.POLYGON_OFFSET_FILL),(D!==Ht||F!==dt)&&(i.polygonOffset(Ht,dt),D=Ht,F=dt)):_t(i.POLYGON_OFFSET_FILL)}function Rt(Q){Q?at(i.SCISSOR_TEST):_t(i.SCISSOR_TEST)}function z(Q){Q===void 0&&(Q=i.TEXTURE0+B-1),rt!==Q&&(i.activeTexture(Q),rt=Q)}function A(Q,Ht,dt){dt===void 0&&(rt===null?dt=i.TEXTURE0+B-1:dt=rt);let xt=vt[dt];xt===void 0&&(xt={type:void 0,texture:void 0},vt[dt]=xt),(xt.type!==Q||xt.texture!==Ht)&&(rt!==dt&&(i.activeTexture(dt),rt=dt),i.bindTexture(Q,Ht||ot[Q]),xt.type=Q,xt.texture=Ht)}function q(){const Q=vt[rt];Q!==void 0&&Q.type!==void 0&&(i.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function nt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ht(){try{i.compressedTexImage3D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ct(){try{i.texSubImage2D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Ut(){try{i.texSubImage3D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function St(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Ot(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function oe(){try{i.texStorage2D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function At(){try{i.texStorage3D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Xt(){try{i.texImage2D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ee(){try{i.texImage3D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ie(Q){mt.equals(Q)===!1&&(i.scissor(Q.x,Q.y,Q.z,Q.w),mt.copy(Q))}function Kt(Q){W.equals(Q)===!1&&(i.viewport(Q.x,Q.y,Q.z,Q.w),W.copy(Q))}function ge(Q,Ht){let dt=l.get(Ht);dt===void 0&&(dt=new WeakMap,l.set(Ht,dt));let xt=dt.get(Q);xt===void 0&&(xt=i.getUniformBlockIndex(Ht,Q.name),dt.set(Q,xt))}function ae(Q,Ht){const xt=l.get(Ht).get(Q);c.get(Ht)!==xt&&(i.uniformBlockBinding(Ht,xt,Q.__bindingPointIndex),c.set(Ht,xt))}function he(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},rt=null,vt={},d={},f=new WeakMap,u=[],g=null,x=!1,m=null,p=null,v=null,M=null,_=null,P=null,E=null,C=new ce(0,0,0),R=0,y=!1,w=null,b=null,I=null,D=null,F=null,mt.set(0,0,i.canvas.width,i.canvas.height),W.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:at,disable:_t,bindFramebuffer:wt,drawBuffers:gt,useProgram:kt,setBlending:L,setMaterial:yt,setFlipSided:ut,setCullFace:It,setLineWidth:Mt,setPolygonOffset:Bt,setScissorTest:Rt,activeTexture:z,bindTexture:A,unbindTexture:q,compressedTexImage2D:nt,compressedTexImage3D:ht,texImage2D:Xt,texImage3D:ee,updateUBOMapping:ge,uniformBlockBinding:ae,texStorage2D:oe,texStorage3D:At,texSubImage2D:ct,texSubImage3D:Ut,compressedTexSubImage2D:St,compressedTexSubImage3D:Ot,scissor:ie,viewport:Kt,reset:he}}function Rl(i,t,e,n){const s=tg(n);switch(e){case ph:return i*t;case gh:return i*t;case xh:return i*t*2;case fc:return i*t/s.components*s.byteLength;case pc:return i*t/s.components*s.byteLength;case _h:return i*t*2/s.components*s.byteLength;case mc:return i*t*2/s.components*s.byteLength;case mh:return i*t*3/s.components*s.byteLength;case Nn:return i*t*4/s.components*s.byteLength;case gc:return i*t*4/s.components*s.byteLength;case jo:case $o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qo:case tr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ba:case Ta:return Math.max(i,16)*Math.max(t,8)/4;case Sa:case Ea:return Math.max(i,8)*Math.max(t,8)/2;case Aa:case Ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ia:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case La:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case za:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Da:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ua:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Na:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Fa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Oa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ba:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ka:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ga:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Va:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case er:case Wa:case Xa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case vh:case Ya:return Math.ceil(i/4)*Math.ceil(t/4)*8;case qa:case Za:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function tg(i){switch(i){case ci:case dh:return{byteLength:1,components:1};case so:case uh:case po:return{byteLength:2,components:1};case dc:case uc:return{byteLength:2,components:4};case Zi:case hc:case Wn:return{byteLength:4,components:1};case fh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function eg(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ft,h=new WeakMap;let d;const f=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(z,A){return u?new OffscreenCanvas(z,A):sr("canvas")}function x(z,A,q){let nt=1;const ht=Rt(z);if((ht.width>q||ht.height>q)&&(nt=q/Math.max(ht.width,ht.height)),nt<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){const ct=Math.floor(nt*ht.width),Ut=Math.floor(nt*ht.height);d===void 0&&(d=g(ct,Ut));const St=A?g(ct,Ut):d;return St.width=ct,St.height=Ut,St.getContext("2d").drawImage(z,0,0,ct,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+ct+"x"+Ut+")."),St}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),z;return z}function m(z){return z.generateMipmaps}function p(z){i.generateMipmap(z)}function v(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(z,A,q,nt,ht=!1){if(z!==null){if(i[z]!==void 0)return i[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let ct=A;if(A===i.RED&&(q===i.FLOAT&&(ct=i.R32F),q===i.HALF_FLOAT&&(ct=i.R16F),q===i.UNSIGNED_BYTE&&(ct=i.R8)),A===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(ct=i.R8UI),q===i.UNSIGNED_SHORT&&(ct=i.R16UI),q===i.UNSIGNED_INT&&(ct=i.R32UI),q===i.BYTE&&(ct=i.R8I),q===i.SHORT&&(ct=i.R16I),q===i.INT&&(ct=i.R32I)),A===i.RG&&(q===i.FLOAT&&(ct=i.RG32F),q===i.HALF_FLOAT&&(ct=i.RG16F),q===i.UNSIGNED_BYTE&&(ct=i.RG8)),A===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(ct=i.RG8UI),q===i.UNSIGNED_SHORT&&(ct=i.RG16UI),q===i.UNSIGNED_INT&&(ct=i.RG32UI),q===i.BYTE&&(ct=i.RG8I),q===i.SHORT&&(ct=i.RG16I),q===i.INT&&(ct=i.RG32I)),A===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(ct=i.RGB8UI),q===i.UNSIGNED_SHORT&&(ct=i.RGB16UI),q===i.UNSIGNED_INT&&(ct=i.RGB32UI),q===i.BYTE&&(ct=i.RGB8I),q===i.SHORT&&(ct=i.RGB16I),q===i.INT&&(ct=i.RGB32I)),A===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(ct=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(ct=i.RGBA16UI),q===i.UNSIGNED_INT&&(ct=i.RGBA32UI),q===i.BYTE&&(ct=i.RGBA8I),q===i.SHORT&&(ct=i.RGBA16I),q===i.INT&&(ct=i.RGBA32I)),A===i.RGB&&q===i.UNSIGNED_INT_5_9_9_9_REV&&(ct=i.RGB9_E5),A===i.RGBA){const Ut=ht?hr:ye.getTransfer(nt);q===i.FLOAT&&(ct=i.RGBA32F),q===i.HALF_FLOAT&&(ct=i.RGBA16F),q===i.UNSIGNED_BYTE&&(ct=Ut===Pe?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(ct=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(ct=i.RGB5_A1)}return(ct===i.R16F||ct===i.R32F||ct===i.RG16F||ct===i.RG32F||ct===i.RGBA16F||ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function _(z,A){let q;return z?A===null||A===Zi||A===Is?q=i.DEPTH24_STENCIL8:A===Wn?q=i.DEPTH32F_STENCIL8:A===so&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Zi||A===Is?q=i.DEPTH_COMPONENT24:A===Wn?q=i.DEPTH_COMPONENT32F:A===so&&(q=i.DEPTH_COMPONENT16),q}function P(z,A){return m(z)===!0||z.isFramebufferTexture&&z.minFilter!==vn&&z.minFilter!==Vn?Math.log2(Math.max(A.width,A.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?A.mipmaps.length:1}function E(z){const A=z.target;A.removeEventListener("dispose",E),R(A),A.isVideoTexture&&h.delete(A)}function C(z){const A=z.target;A.removeEventListener("dispose",C),w(A)}function R(z){const A=n.get(z);if(A.__webglInit===void 0)return;const q=z.source,nt=f.get(q);if(nt){const ht=nt[A.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&y(z),Object.keys(nt).length===0&&f.delete(q)}n.remove(z)}function y(z){const A=n.get(z);i.deleteTexture(A.__webglTexture);const q=z.source,nt=f.get(q);delete nt[A.__cacheKey],r.memory.textures--}function w(z){const A=n.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),n.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(A.__webglFramebuffer[nt]))for(let ht=0;ht<A.__webglFramebuffer[nt].length;ht++)i.deleteFramebuffer(A.__webglFramebuffer[nt][ht]);else i.deleteFramebuffer(A.__webglFramebuffer[nt]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[nt])}else{if(Array.isArray(A.__webglFramebuffer))for(let nt=0;nt<A.__webglFramebuffer.length;nt++)i.deleteFramebuffer(A.__webglFramebuffer[nt]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let nt=0;nt<A.__webglColorRenderbuffer.length;nt++)A.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[nt]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const q=z.textures;for(let nt=0,ht=q.length;nt<ht;nt++){const ct=n.get(q[nt]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),r.memory.textures--),n.remove(q[nt])}n.remove(z)}let b=0;function I(){b=0}function D(){const z=b;return z>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+s.maxTextures),b+=1,z}function F(z){const A=[];return A.push(z.wrapS),A.push(z.wrapT),A.push(z.wrapR||0),A.push(z.magFilter),A.push(z.minFilter),A.push(z.anisotropy),A.push(z.internalFormat),A.push(z.format),A.push(z.type),A.push(z.generateMipmaps),A.push(z.premultiplyAlpha),A.push(z.flipY),A.push(z.unpackAlignment),A.push(z.colorSpace),A.join()}function B(z,A){const q=n.get(z);if(z.isVideoTexture&&Mt(z),z.isRenderTargetTexture===!1&&z.version>0&&q.__version!==z.version){const nt=z.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(q,z,A);return}}e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+A)}function G(z,A){const q=n.get(z);if(z.version>0&&q.__version!==z.version){W(q,z,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+A)}function K(z,A){const q=n.get(z);if(z.version>0&&q.__version!==z.version){W(q,z,A);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+A)}function O(z,A){const q=n.get(z);if(z.version>0&&q.__version!==z.version){tt(q,z,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+A)}const rt={[Xe]:i.REPEAT,[Mi]:i.CLAMP_TO_EDGE,[ya]:i.MIRRORED_REPEAT},vt={[vn]:i.NEAREST,[Hd]:i.NEAREST_MIPMAP_NEAREST,[vo]:i.NEAREST_MIPMAP_LINEAR,[Vn]:i.LINEAR,[wr]:i.LINEAR_MIPMAP_NEAREST,[Yi]:i.LINEAR_MIPMAP_LINEAR},zt={[Xd]:i.NEVER,[jd]:i.ALWAYS,[Yd]:i.LESS,[wh]:i.LEQUAL,[qd]:i.EQUAL,[Jd]:i.GEQUAL,[Zd]:i.GREATER,[Kd]:i.NOTEQUAL};function Pt(z,A){if(A.type===Wn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Vn||A.magFilter===wr||A.magFilter===vo||A.magFilter===Yi||A.minFilter===Vn||A.minFilter===wr||A.minFilter===vo||A.minFilter===Yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(z,i.TEXTURE_WRAP_S,rt[A.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,rt[A.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,rt[A.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,vt[A.magFilter]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,vt[A.minFilter]),A.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,zt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===vn||A.minFilter!==vo&&A.minFilter!==Yi||A.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(z,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function mt(z,A){let q=!1;z.__webglInit===void 0&&(z.__webglInit=!0,A.addEventListener("dispose",E));const nt=A.source;let ht=f.get(nt);ht===void 0&&(ht={},f.set(nt,ht));const ct=F(A);if(ct!==z.__cacheKey){ht[ct]===void 0&&(ht[ct]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,q=!0),ht[ct].usedTimes++;const Ut=ht[z.__cacheKey];Ut!==void 0&&(ht[z.__cacheKey].usedTimes--,Ut.usedTimes===0&&y(A)),z.__cacheKey=ct,z.__webglTexture=ht[ct].texture}return q}function W(z,A,q){let nt=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(nt=i.TEXTURE_3D);const ht=mt(z,A),ct=A.source;e.bindTexture(nt,z.__webglTexture,i.TEXTURE0+q);const Ut=n.get(ct);if(ct.version!==Ut.__version||ht===!0){e.activeTexture(i.TEXTURE0+q);const St=ye.getPrimaries(ye.workingColorSpace),Ot=A.colorSpace===vi?null:ye.getPrimaries(A.colorSpace),oe=A.colorSpace===vi||St===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let At=x(A.image,!1,s.maxTextureSize);At=Bt(A,At);const Xt=o.convert(A.format,A.colorSpace),ee=o.convert(A.type);let ie=M(A.internalFormat,Xt,ee,A.colorSpace,A.isVideoTexture);Pt(nt,A);let Kt;const ge=A.mipmaps,ae=A.isVideoTexture!==!0,he=Ut.__version===void 0||ht===!0,Q=ct.dataReady,Ht=P(A,At);if(A.isDepthTexture)ie=_(A.format===Ls,A.type),he&&(ae?e.texStorage2D(i.TEXTURE_2D,1,ie,At.width,At.height):e.texImage2D(i.TEXTURE_2D,0,ie,At.width,At.height,0,Xt,ee,null));else if(A.isDataTexture)if(ge.length>0){ae&&he&&e.texStorage2D(i.TEXTURE_2D,Ht,ie,ge[0].width,ge[0].height);for(let dt=0,xt=ge.length;dt<xt;dt++)Kt=ge[dt],ae?Q&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Kt.width,Kt.height,Xt,ee,Kt.data):e.texImage2D(i.TEXTURE_2D,dt,ie,Kt.width,Kt.height,0,Xt,ee,Kt.data);A.generateMipmaps=!1}else ae?(he&&e.texStorage2D(i.TEXTURE_2D,Ht,ie,At.width,At.height),Q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At.width,At.height,Xt,ee,At.data)):e.texImage2D(i.TEXTURE_2D,0,ie,At.width,At.height,0,Xt,ee,At.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ae&&he&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,ie,ge[0].width,ge[0].height,At.depth);for(let dt=0,xt=ge.length;dt<xt;dt++)if(Kt=ge[dt],A.format!==Nn)if(Xt!==null)if(ae){if(Q)if(A.layerUpdates.size>0){const Yt=Rl(Kt.width,Kt.height,A.format,A.type);for(const Ft of A.layerUpdates){const $t=Kt.data.subarray(Ft*Yt/Kt.data.BYTES_PER_ELEMENT,(Ft+1)*Yt/Kt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,Ft,Kt.width,Kt.height,1,Xt,$t)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,Kt.width,Kt.height,At.depth,Xt,Kt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,ie,Kt.width,Kt.height,At.depth,0,Kt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?Q&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,Kt.width,Kt.height,At.depth,Xt,ee,Kt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,ie,Kt.width,Kt.height,At.depth,0,Xt,ee,Kt.data)}else{ae&&he&&e.texStorage2D(i.TEXTURE_2D,Ht,ie,ge[0].width,ge[0].height);for(let dt=0,xt=ge.length;dt<xt;dt++)Kt=ge[dt],A.format!==Nn?Xt!==null?ae?Q&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,Kt.width,Kt.height,Xt,Kt.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,ie,Kt.width,Kt.height,0,Kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?Q&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Kt.width,Kt.height,Xt,ee,Kt.data):e.texImage2D(i.TEXTURE_2D,dt,ie,Kt.width,Kt.height,0,Xt,ee,Kt.data)}else if(A.isDataArrayTexture)if(ae){if(he&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,ie,At.width,At.height,At.depth),Q)if(A.layerUpdates.size>0){const dt=Rl(At.width,At.height,A.format,A.type);for(const xt of A.layerUpdates){const Yt=At.data.subarray(xt*dt/At.data.BYTES_PER_ELEMENT,(xt+1)*dt/At.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xt,At.width,At.height,1,Xt,ee,Yt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,Xt,ee,At.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ie,At.width,At.height,At.depth,0,Xt,ee,At.data);else if(A.isData3DTexture)ae?(he&&e.texStorage3D(i.TEXTURE_3D,Ht,ie,At.width,At.height,At.depth),Q&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,Xt,ee,At.data)):e.texImage3D(i.TEXTURE_3D,0,ie,At.width,At.height,At.depth,0,Xt,ee,At.data);else if(A.isFramebufferTexture){if(he)if(ae)e.texStorage2D(i.TEXTURE_2D,Ht,ie,At.width,At.height);else{let dt=At.width,xt=At.height;for(let Yt=0;Yt<Ht;Yt++)e.texImage2D(i.TEXTURE_2D,Yt,ie,dt,xt,0,Xt,ee,null),dt>>=1,xt>>=1}}else if(ge.length>0){if(ae&&he){const dt=Rt(ge[0]);e.texStorage2D(i.TEXTURE_2D,Ht,ie,dt.width,dt.height)}for(let dt=0,xt=ge.length;dt<xt;dt++)Kt=ge[dt],ae?Q&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Xt,ee,Kt):e.texImage2D(i.TEXTURE_2D,dt,ie,Xt,ee,Kt);A.generateMipmaps=!1}else if(ae){if(he){const dt=Rt(At);e.texStorage2D(i.TEXTURE_2D,Ht,ie,dt.width,dt.height)}Q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Xt,ee,At)}else e.texImage2D(i.TEXTURE_2D,0,ie,Xt,ee,At);m(A)&&p(nt),Ut.__version=ct.version,A.onUpdate&&A.onUpdate(A)}z.__version=A.version}function tt(z,A,q){if(A.image.length!==6)return;const nt=mt(z,A),ht=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+q);const ct=n.get(ht);if(ht.version!==ct.__version||nt===!0){e.activeTexture(i.TEXTURE0+q);const Ut=ye.getPrimaries(ye.workingColorSpace),St=A.colorSpace===vi?null:ye.getPrimaries(A.colorSpace),Ot=A.colorSpace===vi||Ut===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);const oe=A.isCompressedTexture||A.image[0].isCompressedTexture,At=A.image[0]&&A.image[0].isDataTexture,Xt=[];for(let xt=0;xt<6;xt++)!oe&&!At?Xt[xt]=x(A.image[xt],!0,s.maxCubemapSize):Xt[xt]=At?A.image[xt].image:A.image[xt],Xt[xt]=Bt(A,Xt[xt]);const ee=Xt[0],ie=o.convert(A.format,A.colorSpace),Kt=o.convert(A.type),ge=M(A.internalFormat,ie,Kt,A.colorSpace),ae=A.isVideoTexture!==!0,he=ct.__version===void 0||nt===!0,Q=ht.dataReady;let Ht=P(A,ee);Pt(i.TEXTURE_CUBE_MAP,A);let dt;if(oe){ae&&he&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,ge,ee.width,ee.height);for(let xt=0;xt<6;xt++){dt=Xt[xt].mipmaps;for(let Yt=0;Yt<dt.length;Yt++){const Ft=dt[Yt];A.format!==Nn?ie!==null?ae?Q&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Yt,0,0,Ft.width,Ft.height,ie,Ft.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Yt,ge,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ae?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Yt,0,0,Ft.width,Ft.height,ie,Kt,Ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Yt,ge,Ft.width,Ft.height,0,ie,Kt,Ft.data)}}}else{if(dt=A.mipmaps,ae&&he){dt.length>0&&Ht++;const xt=Rt(Xt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,ge,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(At){ae?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Xt[xt].width,Xt[xt].height,ie,Kt,Xt[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ge,Xt[xt].width,Xt[xt].height,0,ie,Kt,Xt[xt].data);for(let Yt=0;Yt<dt.length;Yt++){const $t=dt[Yt].image[xt].image;ae?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Yt+1,0,0,$t.width,$t.height,ie,Kt,$t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Yt+1,ge,$t.width,$t.height,0,ie,Kt,$t.data)}}else{ae?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,ie,Kt,Xt[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ge,ie,Kt,Xt[xt]);for(let Yt=0;Yt<dt.length;Yt++){const Ft=dt[Yt];ae?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Yt+1,0,0,ie,Kt,Ft.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Yt+1,ge,ie,Kt,Ft.image[xt])}}}m(A)&&p(i.TEXTURE_CUBE_MAP),ct.__version=ht.version,A.onUpdate&&A.onUpdate(A)}z.__version=A.version}function ot(z,A,q,nt,ht,ct){const Ut=o.convert(q.format,q.colorSpace),St=o.convert(q.type),Ot=M(q.internalFormat,Ut,St,q.colorSpace),oe=n.get(A),At=n.get(q);if(At.__renderTarget=A,!oe.__hasExternalTextures){const Xt=Math.max(1,A.width>>ct),ee=Math.max(1,A.height>>ct);ht===i.TEXTURE_3D||ht===i.TEXTURE_2D_ARRAY?e.texImage3D(ht,ct,Ot,Xt,ee,A.depth,0,Ut,St,null):e.texImage2D(ht,ct,Ot,Xt,ee,0,Ut,St,null)}e.bindFramebuffer(i.FRAMEBUFFER,z),It(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,ht,At.__webglTexture,0,ut(A)):(ht===i.TEXTURE_2D||ht>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,ht,At.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function at(z,A,q){if(i.bindRenderbuffer(i.RENDERBUFFER,z),A.depthBuffer){const nt=A.depthTexture,ht=nt&&nt.isDepthTexture?nt.type:null,ct=_(A.stencilBuffer,ht),Ut=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=ut(A);It(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St,ct,A.width,A.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,St,ct,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ct,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,z)}else{const nt=A.textures;for(let ht=0;ht<nt.length;ht++){const ct=nt[ht],Ut=o.convert(ct.format,ct.colorSpace),St=o.convert(ct.type),Ot=M(ct.internalFormat,Ut,St,ct.colorSpace),oe=ut(A);q&&It(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,Ot,A.width,A.height):It(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,Ot,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Ot,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _t(z,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,z),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const nt=n.get(A.depthTexture);nt.__renderTarget=A,(!nt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),B(A.depthTexture,0);const ht=nt.__webglTexture,ct=ut(A);if(A.depthTexture.format===bs)It(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ht,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ht,0);else if(A.depthTexture.format===Ls)It(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ht,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ht,0);else throw new Error("Unknown depthTexture format")}function wt(z){const A=n.get(z),q=z.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==z.depthTexture){const nt=z.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),nt){const ht=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,nt.removeEventListener("dispose",ht)};nt.addEventListener("dispose",ht),A.__depthDisposeCallback=ht}A.__boundDepthTexture=nt}if(z.depthTexture&&!A.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");_t(A.__webglFramebuffer,z)}else if(q){A.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[nt]),A.__webglDepthbuffer[nt]===void 0)A.__webglDepthbuffer[nt]=i.createRenderbuffer(),at(A.__webglDepthbuffer[nt],z,!1);else{const ht=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=A.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,ct)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),at(A.__webglDepthbuffer,z,!1);else{const nt=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,ht)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(z,A,q){const nt=n.get(z);A!==void 0&&ot(nt.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&wt(z)}function kt(z){const A=z.texture,q=n.get(z),nt=n.get(A);z.addEventListener("dispose",C);const ht=z.textures,ct=z.isWebGLCubeRenderTarget===!0,Ut=ht.length>1;if(Ut||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=A.version,r.memory.textures++),ct){q.__webglFramebuffer=[];for(let St=0;St<6;St++)if(A.mipmaps&&A.mipmaps.length>0){q.__webglFramebuffer[St]=[];for(let Ot=0;Ot<A.mipmaps.length;Ot++)q.__webglFramebuffer[St][Ot]=i.createFramebuffer()}else q.__webglFramebuffer[St]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){q.__webglFramebuffer=[];for(let St=0;St<A.mipmaps.length;St++)q.__webglFramebuffer[St]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Ut)for(let St=0,Ot=ht.length;St<Ot;St++){const oe=n.get(ht[St]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),r.memory.textures++)}if(z.samples>0&&It(z)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let St=0;St<ht.length;St++){const Ot=ht[St];q.__webglColorRenderbuffer[St]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[St]);const oe=o.convert(Ot.format,Ot.colorSpace),At=o.convert(Ot.type),Xt=M(Ot.internalFormat,oe,At,Ot.colorSpace,z.isXRRenderTarget===!0),ee=ut(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,Xt,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,q.__webglColorRenderbuffer[St])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),at(q.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),Pt(i.TEXTURE_CUBE_MAP,A);for(let St=0;St<6;St++)if(A.mipmaps&&A.mipmaps.length>0)for(let Ot=0;Ot<A.mipmaps.length;Ot++)ot(q.__webglFramebuffer[St][Ot],z,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ot);else ot(q.__webglFramebuffer[St],z,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);m(A)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let St=0,Ot=ht.length;St<Ot;St++){const oe=ht[St],At=n.get(oe);e.bindTexture(i.TEXTURE_2D,At.__webglTexture),Pt(i.TEXTURE_2D,oe),ot(q.__webglFramebuffer,z,oe,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,0),m(oe)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let St=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(St=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(St,nt.__webglTexture),Pt(St,A),A.mipmaps&&A.mipmaps.length>0)for(let Ot=0;Ot<A.mipmaps.length;Ot++)ot(q.__webglFramebuffer[Ot],z,A,i.COLOR_ATTACHMENT0,St,Ot);else ot(q.__webglFramebuffer,z,A,i.COLOR_ATTACHMENT0,St,0);m(A)&&p(St),e.unbindTexture()}z.depthBuffer&&wt(z)}function X(z){const A=z.textures;for(let q=0,nt=A.length;q<nt;q++){const ht=A[q];if(m(ht)){const ct=v(z),Ut=n.get(ht).__webglTexture;e.bindTexture(ct,Ut),p(ct),e.unbindTexture()}}}const it=[],L=[];function yt(z){if(z.samples>0){if(It(z)===!1){const A=z.textures,q=z.width,nt=z.height;let ht=i.COLOR_BUFFER_BIT;const ct=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=n.get(z),St=A.length>1;if(St)for(let Ot=0;Ot<A.length;Ot++)e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Ot=0;Ot<A.length;Ot++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(ht|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(ht|=i.STENCIL_BUFFER_BIT)),St){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Ot]);const oe=n.get(A[Ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,oe,0)}i.blitFramebuffer(0,0,q,nt,0,0,q,nt,ht,i.NEAREST),c===!0&&(it.length=0,L.length=0,it.push(i.COLOR_ATTACHMENT0+Ot),z.depthBuffer&&z.resolveDepthBuffer===!1&&(it.push(ct),L.push(ct),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,it))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),St)for(let Ot=0;Ot<A.length;Ot++){e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Ot]);const oe=n.get(A[Ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,oe,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&c){const A=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function ut(z){return Math.min(s.maxSamples,z.samples)}function It(z){const A=n.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Mt(z){const A=r.render.frame;h.get(z)!==A&&(h.set(z,A),z.update())}function Bt(z,A){const q=z.colorSpace,nt=z.format,ht=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||q!==Ds&&q!==vi&&(ye.getTransfer(q)===Pe?(nt!==Nn||ht!==ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),A}function Rt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(l.width=z.naturalWidth||z.width,l.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(l.width=z.displayWidth,l.height=z.displayHeight):(l.width=z.width,l.height=z.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=I,this.setTexture2D=B,this.setTexture2DArray=G,this.setTexture3D=K,this.setTextureCube=O,this.rebindTextures=gt,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=It}function ng(i,t){function e(n,s=vi){let o;const r=ye.getTransfer(s);if(n===ci)return i.UNSIGNED_BYTE;if(n===dc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dh)return i.BYTE;if(n===uh)return i.SHORT;if(n===so)return i.UNSIGNED_SHORT;if(n===hc)return i.INT;if(n===Zi)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===po)return i.HALF_FLOAT;if(n===ph)return i.ALPHA;if(n===mh)return i.RGB;if(n===Nn)return i.RGBA;if(n===gh)return i.LUMINANCE;if(n===xh)return i.LUMINANCE_ALPHA;if(n===bs)return i.DEPTH_COMPONENT;if(n===Ls)return i.DEPTH_STENCIL;if(n===fc)return i.RED;if(n===pc)return i.RED_INTEGER;if(n===_h)return i.RG;if(n===mc)return i.RG_INTEGER;if(n===gc)return i.RGBA_INTEGER;if(n===jo||n===$o||n===Qo||n===tr)if(r===Pe)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===jo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$o)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===tr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===jo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$o)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===tr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sa||n===ba||n===Ea||n===Ta)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Sa)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ba)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ea)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ta)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Aa||n===Ca||n===Ra)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Aa||n===Ca)return r===Pe?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Ra)return r===Pe?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Pa||n===Ia||n===La||n===za||n===Da||n===Ua||n===Na||n===Fa||n===Oa||n===Ba||n===ka||n===Ha||n===Ga||n===Va)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Pa)return r===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ia)return r===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===La)return r===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===za)return r===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Da)return r===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ua)return r===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Na)return r===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fa)return r===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oa)return r===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ba)return r===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ka)return r===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ha)return r===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ga)return r===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Va)return r===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===er||n===Wa||n===Xa)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===er)return r===Pe?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wa)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xa)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vh||n===Ya||n===qa||n===Za)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===er)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Ya)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qa)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Za)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class ig extends gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class le extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}}const sg={type:"move"};class Jr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,g=.005;l.inputState.pinching&&f>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(sg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new le;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const og=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rg=`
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

}`;class ag{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new cn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new li({vertexShader:og,fragmentShader:rg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new S(new Zn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class cg extends Us{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,h=null,d=null,f=null,u=null,g=null;const x=new ag,m=e.getContextAttributes();let p=null,v=null;const M=[],_=[],P=new ft;let E=null;const C=new gn;C.viewport=new ze;const R=new gn;R.viewport=new ze;const y=[C,R],w=new ig;let b=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let tt=M[W];return tt===void 0&&(tt=new Jr,M[W]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(W){let tt=M[W];return tt===void 0&&(tt=new Jr,M[W]=tt),tt.getGripSpace()},this.getHand=function(W){let tt=M[W];return tt===void 0&&(tt=new Jr,M[W]=tt),tt.getHandSpace()};function D(W){const tt=_.indexOf(W.inputSource);if(tt===-1)return;const ot=M[tt];ot!==void 0&&(ot.update(W.inputSource,W.frame,l||r),ot.dispatchEvent({type:W.type,data:W.inputSource}))}function F(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",B);for(let W=0;W<M.length;W++){const tt=_[W];tt!==null&&(_[W]=null,M[W].disconnect(tt))}b=null,I=null,x.reset(),t.setRenderTarget(p),u=null,f=null,d=null,s=null,v=null,mt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){o=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",F),s.addEventListener("inputsourceschange",B),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){const tt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};u=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new Ki(u.framebufferWidth,u.framebufferHeight,{format:Nn,type:ci,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let tt=null,ot=null,at=null;m.depth&&(at=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=m.stencil?Ls:bs,ot=m.stencil?Is:Zi);const _t={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:o};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(_t),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Ki(f.textureWidth,f.textureHeight,{format:Nn,type:ci,depthTexture:new Dh(f.textureWidth,f.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),mt.setContext(s),mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function B(W){for(let tt=0;tt<W.removed.length;tt++){const ot=W.removed[tt],at=_.indexOf(ot);at>=0&&(_[at]=null,M[at].disconnect(ot))}for(let tt=0;tt<W.added.length;tt++){const ot=W.added[tt];let at=_.indexOf(ot);if(at===-1){for(let wt=0;wt<M.length;wt++)if(wt>=_.length){_.push(ot),at=wt;break}else if(_[wt]===null){_[wt]=ot,at=wt;break}if(at===-1)break}const _t=M[at];_t&&_t.connect(ot)}}const G=new Z,K=new Z;function O(W,tt,ot){G.setFromMatrixPosition(tt.matrixWorld),K.setFromMatrixPosition(ot.matrixWorld);const at=G.distanceTo(K),_t=tt.projectionMatrix.elements,wt=ot.projectionMatrix.elements,gt=_t[14]/(_t[10]-1),kt=_t[14]/(_t[10]+1),X=(_t[9]+1)/_t[5],it=(_t[9]-1)/_t[5],L=(_t[8]-1)/_t[0],yt=(wt[8]+1)/wt[0],ut=gt*L,It=gt*yt,Mt=at/(-L+yt),Bt=Mt*-L;if(tt.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Bt),W.translateZ(Mt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),_t[10]===-1)W.projectionMatrix.copy(tt.projectionMatrix),W.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{const Rt=gt+Mt,z=kt+Mt,A=ut-Bt,q=It+(at-Bt),nt=X*kt/z*Rt,ht=it*kt/z*Rt;W.projectionMatrix.makePerspective(A,q,nt,ht,Rt,z),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function rt(W,tt){tt===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(tt.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let tt=W.near,ot=W.far;x.texture!==null&&(x.depthNear>0&&(tt=x.depthNear),x.depthFar>0&&(ot=x.depthFar)),w.near=R.near=C.near=tt,w.far=R.far=C.far=ot,(b!==w.near||I!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),b=w.near,I=w.far),C.layers.mask=W.layers.mask|2,R.layers.mask=W.layers.mask|4,w.layers.mask=C.layers.mask|R.layers.mask;const at=W.parent,_t=w.cameras;rt(w,at);for(let wt=0;wt<_t.length;wt++)rt(_t[wt],at);_t.length===2?O(w,C,R):w.projectionMatrix.copy(C.projectionMatrix),vt(W,w,at)};function vt(W,tt,ot){ot===null?W.matrix.copy(tt.matrixWorld):(W.matrix.copy(ot.matrixWorld),W.matrix.invert(),W.matrix.multiply(tt.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(tt.projectionMatrix),W.projectionMatrixInverse.copy(tt.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Ja*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&u===null))return c},this.setFoveation=function(W){c=W,f!==null&&(f.fixedFoveation=W),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=W)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(w)};let zt=null;function Pt(W,tt){if(h=tt.getViewerPose(l||r),g=tt,h!==null){const ot=h.views;u!==null&&(t.setRenderTargetFramebuffer(v,u.framebuffer),t.setRenderTarget(v));let at=!1;ot.length!==w.cameras.length&&(w.cameras.length=0,at=!0);for(let wt=0;wt<ot.length;wt++){const gt=ot[wt];let kt=null;if(u!==null)kt=u.getViewport(gt);else{const it=d.getViewSubImage(f,gt);kt=it.viewport,wt===0&&(t.setRenderTargetTextures(v,it.colorTexture,f.ignoreDepthValues?void 0:it.depthStencilTexture),t.setRenderTarget(v))}let X=y[wt];X===void 0&&(X=new gn,X.layers.enable(wt),X.viewport=new ze,y[wt]=X),X.matrix.fromArray(gt.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(gt.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(kt.x,kt.y,kt.width,kt.height),wt===0&&(w.matrix.copy(X.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),at===!0&&w.cameras.push(X)}const _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")){const wt=d.getDepthInformation(ot[0]);wt&&wt.isValid&&wt.texture&&x.init(t,wt,s.renderState)}}for(let ot=0;ot<M.length;ot++){const at=_[ot],_t=M[ot];at!==null&&_t!==void 0&&_t.update(at,tt,l||r)}zt&&zt(W,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),g=null}const mt=new Lh;mt.setAnimationLoop(Pt),this.setAnimationLoop=function(W){zt=W},this.dispose=function(){}}}const Hi=new qn,lg=new Ce;function hg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Rh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,M,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(m,p):p.isMeshToonMaterial?(o(m,p),d(m,p)):p.isMeshPhongMaterial?(o(m,p),h(m,p)):p.isMeshStandardMaterial?(o(m,p),f(m,p),p.isMeshPhysicalMaterial&&u(m,p,_)):p.isMeshMatcapMaterial?(o(m,p),g(m,p)):p.isMeshDepthMaterial?o(m,p):p.isMeshDistanceMaterial?(o(m,p),x(m,p)):p.isMeshNormalMaterial?o(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ke&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ke&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=t.get(p),M=v.envMap,_=v.envMapRotation;M&&(m.envMap.value=M,Hi.copy(_),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),m.envMapRotation.value.setFromMatrix4(lg.makeRotationFromEuler(Hi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ke&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function dg(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,M){const _=M.program;n.uniformBlockBinding(v,_)}function l(v,M){let _=s[v.id];_===void 0&&(g(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",m));const P=M.program;n.updateUBOMapping(v,P);const E=t.render.frame;o[v.id]!==E&&(f(v),o[v.id]=E)}function h(v){const M=d();v.__bindingPointIndex=M;const _=i.createBuffer(),P=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,P,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function d(){for(let v=0;v<a;v++)if(r.indexOf(v)===-1)return r.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const M=s[v.id],_=v.uniforms,P=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let E=0,C=_.length;E<C;E++){const R=Array.isArray(_[E])?_[E]:[_[E]];for(let y=0,w=R.length;y<w;y++){const b=R[y];if(u(b,E,y,P)===!0){const I=b.__offset,D=Array.isArray(b.value)?b.value:[b.value];let F=0;for(let B=0;B<D.length;B++){const G=D[B],K=x(G);typeof G=="number"||typeof G=="boolean"?(b.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,I+F,b.__data)):G.isMatrix3?(b.__data[0]=G.elements[0],b.__data[1]=G.elements[1],b.__data[2]=G.elements[2],b.__data[3]=0,b.__data[4]=G.elements[3],b.__data[5]=G.elements[4],b.__data[6]=G.elements[5],b.__data[7]=0,b.__data[8]=G.elements[6],b.__data[9]=G.elements[7],b.__data[10]=G.elements[8],b.__data[11]=0):(G.toArray(b.__data,F),F+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,b.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,M,_,P){const E=v.value,C=M+"_"+_;if(P[C]===void 0)return typeof E=="number"||typeof E=="boolean"?P[C]=E:P[C]=E.clone(),!0;{const R=P[C];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return P[C]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function g(v){const M=v.uniforms;let _=0;const P=16;for(let C=0,R=M.length;C<R;C++){const y=Array.isArray(M[C])?M[C]:[M[C]];for(let w=0,b=y.length;w<b;w++){const I=y[w],D=Array.isArray(I.value)?I.value:[I.value];for(let F=0,B=D.length;F<B;F++){const G=D[F],K=x(G),O=_%P,rt=O%K.boundary,vt=O+rt;_+=rt,vt!==0&&P-vt<K.storage&&(_+=P-vt),I.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=_,_+=K.storage}}}const E=_%P;return E>0&&(_+=P-E),v.__size=_,v.__cache={},this}function x(v){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function m(v){const M=v.target;M.removeEventListener("dispose",m);const _=r.indexOf(M.__bindingPointIndex);r.splice(_,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete o[M.id]}function p(){for(const v in s)i.deleteBuffer(s[v]);r=[],s={},o={}}return{bind:c,update:l,dispose:p}}class ug{constructor(t={}){const{canvas:e=Qd(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=r;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const v=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Se,this.toneMapping=Ei,this.toneMappingExposure=1;const _=this;let P=!1,E=0,C=0,R=null,y=-1,w=null;const b=new ze,I=new ze;let D=null;const F=new ce(0);let B=0,G=e.width,K=e.height,O=1,rt=null,vt=null;const zt=new ze(0,0,G,K),Pt=new ze(0,0,G,K);let mt=!1;const W=new _c;let tt=!1,ot=!1;const at=new Ce,_t=new Ce,wt=new Z,gt=new ze,kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let X=!1;function it(){return R===null?O:1}let L=n;function yt(T,H){return e.getContext(T,H)}try{const T={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${lc}`),e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),L===null){const H="webgl2";if(L=yt(H,T),L===null)throw yt(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ut,It,Mt,Bt,Rt,z,A,q,nt,ht,ct,Ut,St,Ot,oe,At,Xt,ee,ie,Kt,ge,ae,he,Q;function Ht(){ut=new x0(L),ut.init(),ae=new ng(L,ut),It=new d0(L,ut,t,ae),Mt=new Qm(L,ut),It.reverseDepthBuffer&&f&&Mt.buffers.depth.setReversed(!0),Bt=new M0(L),Rt=new Om,z=new eg(L,ut,Mt,Rt,It,ae,Bt),A=new f0(_),q=new g0(_),nt=new Tu(L),he=new l0(L,nt),ht=new _0(L,nt,Bt,he),ct=new y0(L,ht,nt,Bt),ie=new w0(L,It,z),At=new u0(Rt),Ut=new Fm(_,A,q,ut,It,he,At),St=new hg(_,Rt),Ot=new km,oe=new Ym(ut),ee=new c0(_,A,q,Mt,ct,u,c),Xt=new jm(_,ct,It),Q=new dg(L,Bt,It,Mt),Kt=new h0(L,ut,Bt),ge=new v0(L,ut,Bt),Bt.programs=Ut.programs,_.capabilities=It,_.extensions=ut,_.properties=Rt,_.renderLists=Ot,_.shadowMap=Xt,_.state=Mt,_.info=Bt}Ht();const dt=new cg(_,L);this.xr=dt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const T=ut.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=ut.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(T){T!==void 0&&(O=T,this.setSize(G,K,!1))},this.getSize=function(T){return T.set(G,K)},this.setSize=function(T,H,J=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=T,K=H,e.width=Math.floor(T*O),e.height=Math.floor(H*O),J===!0&&(e.style.width=T+"px",e.style.height=H+"px"),this.setViewport(0,0,T,H)},this.getDrawingBufferSize=function(T){return T.set(G*O,K*O).floor()},this.setDrawingBufferSize=function(T,H,J){G=T,K=H,O=J,e.width=Math.floor(T*J),e.height=Math.floor(H*J),this.setViewport(0,0,T,H)},this.getCurrentViewport=function(T){return T.copy(b)},this.getViewport=function(T){return T.copy(zt)},this.setViewport=function(T,H,J,$){T.isVector4?zt.set(T.x,T.y,T.z,T.w):zt.set(T,H,J,$),Mt.viewport(b.copy(zt).multiplyScalar(O).round())},this.getScissor=function(T){return T.copy(Pt)},this.setScissor=function(T,H,J,$){T.isVector4?Pt.set(T.x,T.y,T.z,T.w):Pt.set(T,H,J,$),Mt.scissor(I.copy(Pt).multiplyScalar(O).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(T){Mt.setScissorTest(mt=T)},this.setOpaqueSort=function(T){rt=T},this.setTransparentSort=function(T){vt=T},this.getClearColor=function(T){return T.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor.apply(ee,arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha.apply(ee,arguments)},this.clear=function(T=!0,H=!0,J=!0){let $=0;if(T){let Y=!1;if(R!==null){const pt=R.texture.format;Y=pt===gc||pt===mc||pt===pc}if(Y){const pt=R.texture.type,Tt=pt===ci||pt===Zi||pt===so||pt===Is||pt===dc||pt===uc,bt=ee.getClearColor(),Et=ee.getClearAlpha(),Nt=bt.r,Vt=bt.g,Dt=bt.b;Tt?(g[0]=Nt,g[1]=Vt,g[2]=Dt,g[3]=Et,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=Nt,x[1]=Vt,x[2]=Dt,x[3]=Et,L.clearBufferiv(L.COLOR,0,x))}else $|=L.COLOR_BUFFER_BIT}H&&($|=L.DEPTH_BUFFER_BIT),J&&($|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),Ot.dispose(),oe.dispose(),Rt.dispose(),A.dispose(),q.dispose(),ct.dispose(),he.dispose(),Q.dispose(),Ut.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",zi),dt.removeEventListener("sessionend",Di),Mn.stop()};function xt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Yt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const T=Bt.autoReset,H=Xt.enabled,J=Xt.autoUpdate,$=Xt.needsUpdate,Y=Xt.type;Ht(),Bt.autoReset=T,Xt.enabled=H,Xt.autoUpdate=J,Xt.needsUpdate=$,Xt.type=Y}function Ft(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function $t(T){const H=T.target;H.removeEventListener("dispose",$t),we(H)}function we(T){Fe(T),Rt.remove(T)}function Fe(T){const H=Rt.get(T).programs;H!==void 0&&(H.forEach(function(J){Ut.releaseProgram(J)}),T.isShaderMaterial&&Ut.releaseShaderCache(T))}this.renderBufferDirect=function(T,H,J,$,Y,pt){H===null&&(H=kt);const Tt=Y.isMesh&&Y.matrixWorld.determinant()<0,bt=Gt(T,H,J,$,Y);Mt.setMaterial($,Tt);let Et=J.index,Nt=1;if($.wireframe===!0){if(Et=ht.getWireframeAttribute(J),Et===void 0)return;Nt=2}const Vt=J.drawRange,Dt=J.attributes.position;let jt=Vt.start*Nt,ne=(Vt.start+Vt.count)*Nt;pt!==null&&(jt=Math.max(jt,pt.start*Nt),ne=Math.min(ne,(pt.start+pt.count)*Nt)),Et!==null?(jt=Math.max(jt,0),ne=Math.min(ne,Et.count)):Dt!=null&&(jt=Math.max(jt,0),ne=Math.min(ne,Dt.count));const te=ne-jt;if(te<0||te===1/0)return;he.setup(Y,$,bt,J,Et);let de,Qt=Kt;if(Et!==null&&(de=nt.get(Et),Qt=ge,Qt.setIndex(de)),Y.isMesh)$.wireframe===!0?(Mt.setLineWidth($.wireframeLinewidth*it()),Qt.setMode(L.LINES)):Qt.setMode(L.TRIANGLES);else if(Y.isLine){let qt=$.linewidth;qt===void 0&&(qt=1),Mt.setLineWidth(qt*it()),Y.isLineSegments?Qt.setMode(L.LINES):Y.isLineLoop?Qt.setMode(L.LINE_LOOP):Qt.setMode(L.LINE_STRIP)}else Y.isPoints?Qt.setMode(L.POINTS):Y.isSprite&&Qt.setMode(L.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Qt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(ut.get("WEBGL_multi_draw"))Qt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const qt=Y._multiDrawStarts,Ne=Y._multiDrawCounts,pe=Y._multiDrawCount,Ae=Et?nt.get(Et).bytesPerElement:1,_e=Rt.get($).currentProgram.getUniforms();for(let Me=0;Me<pe;Me++)_e.setValue(L,"_gl_DrawID",Me),Qt.render(qt[Me]/Ae,Ne[Me])}else if(Y.isInstancedMesh)Qt.renderInstances(jt,te,Y.count);else if(J.isInstancedBufferGeometry){const qt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ne=Math.min(J.instanceCount,qt);Qt.renderInstances(jt,te,Ne)}else Qt.render(jt,te)};function ve(T,H,J){T.transparent===!0&&T.side===be&&T.forceSinglePass===!1?(T.side=Ke,T.needsUpdate=!0,et(T,H,J),T.side=Pi,T.needsUpdate=!0,et(T,H,J),T.side=be):et(T,H,J)}this.compile=function(T,H,J=null){J===null&&(J=T),p=oe.get(J),p.init(H),M.push(p),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(H.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),T!==J&&T.traverseVisible(function(Y){Y.isLight&&Y.layers.test(H.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights();const $=new Set;return T.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const pt=Y.material;if(pt)if(Array.isArray(pt))for(let Tt=0;Tt<pt.length;Tt++){const bt=pt[Tt];ve(bt,J,Y),$.add(bt)}else ve(pt,J,Y),$.add(pt)}),M.pop(),p=null,$},this.compileAsync=function(T,H,J=null){const $=this.compile(T,H,J);return new Promise(Y=>{function pt(){if($.forEach(function(Tt){Rt.get(Tt).currentProgram.isReady()&&$.delete(Tt)}),$.size===0){Y(T);return}setTimeout(pt,10)}ut.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let Qe=null;function nn(T){Qe&&Qe(T)}function zi(){Mn.stop()}function Di(){Mn.start()}const Mn=new Lh;Mn.setAnimationLoop(nn),typeof self<"u"&&Mn.setContext(self),this.setAnimationLoop=function(T){Qe=T,dt.setAnimationLoop(T),T===null?Mn.stop():Mn.start()},dt.addEventListener("sessionstart",zi),dt.addEventListener("sessionend",Di),this.render=function(T,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(H),H=dt.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,H,R),p=oe.get(T,M.length),p.init(H),M.push(p),_t.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),W.setFromProjectionMatrix(_t),ot=this.localClippingEnabled,tt=At.init(this.clippingPlanes,ot),m=Ot.get(T,v.length),m.init(),v.push(m),dt.enabled===!0&&dt.isPresenting===!0){const pt=_.xr.getDepthSensingMesh();pt!==null&&Jn(pt,H,-1/0,_.sortObjects)}Jn(T,H,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(rt,vt),X=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,X&&ee.addToRenderList(m,T),this.info.render.frame++,tt===!0&&At.beginShadows();const J=p.state.shadowsArray;Xt.render(J,T,H),tt===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=m.opaque,Y=m.transmissive;if(p.setupLights(),H.isArrayCamera){const pt=H.cameras;if(Y.length>0)for(let Tt=0,bt=pt.length;Tt<bt;Tt++){const Et=pt[Tt];N($,Y,T,Et)}X&&ee.render(T);for(let Tt=0,bt=pt.length;Tt<bt;Tt++){const Et=pt[Tt];Ui(m,T,Et,Et.viewport)}}else Y.length>0&&N($,Y,T,H),X&&ee.render(T),Ui(m,T,H);R!==null&&(z.updateMultisampleRenderTarget(R),z.updateRenderTargetMipmap(R)),T.isScene===!0&&T.onAfterRender(_,T,H),he.resetDefaultState(),y=-1,w=null,M.pop(),M.length>0?(p=M[M.length-1],tt===!0&&At.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Jn(T,H,J,$){if(T.visible===!1)return;if(T.layers.test(H.layers)){if(T.isGroup)J=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(H);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||W.intersectsSprite(T)){$&&gt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(_t);const Tt=ct.update(T),bt=T.material;bt.visible&&m.push(T,Tt,bt,J,gt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||W.intersectsObject(T))){const Tt=ct.update(T),bt=T.material;if($&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),gt.copy(T.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),gt.copy(Tt.boundingSphere.center)),gt.applyMatrix4(T.matrixWorld).applyMatrix4(_t)),Array.isArray(bt)){const Et=Tt.groups;for(let Nt=0,Vt=Et.length;Nt<Vt;Nt++){const Dt=Et[Nt],jt=bt[Dt.materialIndex];jt&&jt.visible&&m.push(T,Tt,jt,J,gt.z,Dt)}}else bt.visible&&m.push(T,Tt,bt,J,gt.z,null)}}const pt=T.children;for(let Tt=0,bt=pt.length;Tt<bt;Tt++)Jn(pt[Tt],H,J,$)}function Ui(T,H,J,$){const Y=T.opaque,pt=T.transmissive,Tt=T.transparent;p.setupLightsView(J),tt===!0&&At.setGlobalState(_.clippingPlanes,J),$&&Mt.viewport(b.copy($)),Y.length>0&&U(Y,H,J),pt.length>0&&U(pt,H,J),Tt.length>0&&U(Tt,H,J),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function N(T,H,J,$){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new Ki(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float")?po:ci,minFilter:Yi,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ye.workingColorSpace}));const pt=p.state.transmissionRenderTarget[$.id],Tt=$.viewport||b;pt.setSize(Tt.z,Tt.w);const bt=_.getRenderTarget();_.setRenderTarget(pt),_.getClearColor(F),B=_.getClearAlpha(),B<1&&_.setClearColor(16777215,.5),_.clear(),X&&ee.render(J);const Et=_.toneMapping;_.toneMapping=Ei;const Nt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),tt===!0&&At.setGlobalState(_.clippingPlanes,$),U(T,J,$),z.updateMultisampleRenderTarget(pt),z.updateRenderTargetMipmap(pt),ut.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let Dt=0,jt=H.length;Dt<jt;Dt++){const ne=H[Dt],te=ne.object,de=ne.geometry,Qt=ne.material,qt=ne.group;if(Qt.side===be&&te.layers.test($.layers)){const Ne=Qt.side;Qt.side=Ke,Qt.needsUpdate=!0,V(te,J,$,de,Qt,qt),Qt.side=Ne,Qt.needsUpdate=!0,Vt=!0}}Vt===!0&&(z.updateMultisampleRenderTarget(pt),z.updateRenderTargetMipmap(pt))}_.setRenderTarget(bt),_.setClearColor(F,B),Nt!==void 0&&($.viewport=Nt),_.toneMapping=Et}function U(T,H,J){const $=H.isScene===!0?H.overrideMaterial:null;for(let Y=0,pt=T.length;Y<pt;Y++){const Tt=T[Y],bt=Tt.object,Et=Tt.geometry,Nt=$===null?Tt.material:$,Vt=Tt.group;bt.layers.test(J.layers)&&V(bt,H,J,Et,Nt,Vt)}}function V(T,H,J,$,Y,pt){T.onBeforeRender(_,H,J,$,Y,pt),T.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Y.onBeforeRender(_,H,J,$,T,pt),Y.transparent===!0&&Y.side===be&&Y.forceSinglePass===!1?(Y.side=Ke,Y.needsUpdate=!0,_.renderBufferDirect(J,H,$,Y,T,pt),Y.side=Pi,Y.needsUpdate=!0,_.renderBufferDirect(J,H,$,Y,T,pt),Y.side=be):_.renderBufferDirect(J,H,$,Y,T,pt),T.onAfterRender(_,H,J,$,Y,pt)}function et(T,H,J){H.isScene!==!0&&(H=kt);const $=Rt.get(T),Y=p.state.lights,pt=p.state.shadowsArray,Tt=Y.state.version,bt=Ut.getParameters(T,Y.state,pt,H,J),Et=Ut.getProgramCacheKey(bt);let Nt=$.programs;$.environment=T.isMeshStandardMaterial?H.environment:null,$.fog=H.fog,$.envMap=(T.isMeshStandardMaterial?q:A).get(T.envMap||$.environment),$.envMapRotation=$.environment!==null&&T.envMap===null?H.environmentRotation:T.envMapRotation,Nt===void 0&&(T.addEventListener("dispose",$t),Nt=new Map,$.programs=Nt);let Vt=Nt.get(Et);if(Vt!==void 0){if($.currentProgram===Vt&&$.lightsStateVersion===Tt)return lt(T,bt),Vt}else bt.uniforms=Ut.getUniforms(T),T.onBeforeCompile(bt,_),Vt=Ut.acquireProgram(bt,Et),Nt.set(Et,Vt),$.uniforms=bt.uniforms;const Dt=$.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Dt.clippingPlanes=At.uniform),lt(T,bt),$.needsLights=Ct(T),$.lightsStateVersion=Tt,$.needsLights&&(Dt.ambientLightColor.value=Y.state.ambient,Dt.lightProbe.value=Y.state.probe,Dt.directionalLights.value=Y.state.directional,Dt.directionalLightShadows.value=Y.state.directionalShadow,Dt.spotLights.value=Y.state.spot,Dt.spotLightShadows.value=Y.state.spotShadow,Dt.rectAreaLights.value=Y.state.rectArea,Dt.ltc_1.value=Y.state.rectAreaLTC1,Dt.ltc_2.value=Y.state.rectAreaLTC2,Dt.pointLights.value=Y.state.point,Dt.pointLightShadows.value=Y.state.pointShadow,Dt.hemisphereLights.value=Y.state.hemi,Dt.directionalShadowMap.value=Y.state.directionalShadowMap,Dt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Dt.spotShadowMap.value=Y.state.spotShadowMap,Dt.spotLightMatrix.value=Y.state.spotLightMatrix,Dt.spotLightMap.value=Y.state.spotLightMap,Dt.pointShadowMap.value=Y.state.pointShadowMap,Dt.pointShadowMatrix.value=Y.state.pointShadowMatrix),$.currentProgram=Vt,$.uniformsList=null,Vt}function st(T){if(T.uniformsList===null){const H=T.currentProgram.getUniforms();T.uniformsList=nr.seqWithValue(H.seq,T.uniforms)}return T.uniformsList}function lt(T,H){const J=Rt.get(T);J.outputColorSpace=H.outputColorSpace,J.batching=H.batching,J.batchingColor=H.batchingColor,J.instancing=H.instancing,J.instancingColor=H.instancingColor,J.instancingMorph=H.instancingMorph,J.skinning=H.skinning,J.morphTargets=H.morphTargets,J.morphNormals=H.morphNormals,J.morphColors=H.morphColors,J.morphTargetsCount=H.morphTargetsCount,J.numClippingPlanes=H.numClippingPlanes,J.numIntersection=H.numClipIntersection,J.vertexAlphas=H.vertexAlphas,J.vertexTangents=H.vertexTangents,J.toneMapping=H.toneMapping}function Gt(T,H,J,$,Y){H.isScene!==!0&&(H=kt),z.resetTextureUnits();const pt=H.fog,Tt=$.isMeshStandardMaterial?H.environment:null,bt=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ds,Et=($.isMeshStandardMaterial?q:A).get($.envMap||Tt),Nt=$.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Vt=!!J.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Dt=!!J.morphAttributes.position,jt=!!J.morphAttributes.normal,ne=!!J.morphAttributes.color;let te=Ei;$.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(te=_.toneMapping);const de=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Qt=de!==void 0?de.length:0,qt=Rt.get($),Ne=p.state.lights;if(tt===!0&&(ot===!0||T!==w)){const Re=T===w&&$.id===y;At.setState($,T,Re)}let pe=!1;$.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==Ne.state.version||qt.outputColorSpace!==bt||Y.isBatchedMesh&&qt.batching===!1||!Y.isBatchedMesh&&qt.batching===!0||Y.isBatchedMesh&&qt.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&qt.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&qt.instancing===!1||!Y.isInstancedMesh&&qt.instancing===!0||Y.isSkinnedMesh&&qt.skinning===!1||!Y.isSkinnedMesh&&qt.skinning===!0||Y.isInstancedMesh&&qt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&qt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&qt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&qt.instancingMorph===!1&&Y.morphTexture!==null||qt.envMap!==Et||$.fog===!0&&qt.fog!==pt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==At.numPlanes||qt.numIntersection!==At.numIntersection)||qt.vertexAlphas!==Nt||qt.vertexTangents!==Vt||qt.morphTargets!==Dt||qt.morphNormals!==jt||qt.morphColors!==ne||qt.toneMapping!==te||qt.morphTargetsCount!==Qt)&&(pe=!0):(pe=!0,qt.__version=$.version);let Ae=qt.currentProgram;pe===!0&&(Ae=et($,H,Y));let _e=!1,Me=!1,xe=!1;const re=Ae.getUniforms(),Ue=qt.uniforms;if(Mt.useProgram(Ae.program)&&(_e=!0,Me=!0,xe=!0),$.id!==y&&(y=$.id,Me=!0),_e||w!==T){Mt.buffers.depth.getReversed()?(at.copy(T.projectionMatrix),eu(at),nu(at),re.setValue(L,"projectionMatrix",at)):re.setValue(L,"projectionMatrix",T.projectionMatrix),re.setValue(L,"viewMatrix",T.matrixWorldInverse);const Ee=re.map.cameraPosition;Ee!==void 0&&Ee.setValue(L,wt.setFromMatrixPosition(T.matrixWorld)),It.logarithmicDepthBuffer&&re.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&re.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),w!==T&&(w=T,Me=!0,xe=!0)}if(Y.isSkinnedMesh){re.setOptional(L,Y,"bindMatrix"),re.setOptional(L,Y,"bindMatrixInverse");const Re=Y.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),re.setValue(L,"boneTexture",Re.boneTexture,z))}Y.isBatchedMesh&&(re.setOptional(L,Y,"batchingTexture"),re.setValue(L,"batchingTexture",Y._matricesTexture,z),re.setOptional(L,Y,"batchingIdTexture"),re.setValue(L,"batchingIdTexture",Y._indirectTexture,z),re.setOptional(L,Y,"batchingColorTexture"),Y._colorsTexture!==null&&re.setValue(L,"batchingColorTexture",Y._colorsTexture,z));const Oe=J.morphAttributes;if((Oe.position!==void 0||Oe.normal!==void 0||Oe.color!==void 0)&&ie.update(Y,J,Ae),(Me||qt.receiveShadow!==Y.receiveShadow)&&(qt.receiveShadow=Y.receiveShadow,re.setValue(L,"receiveShadow",Y.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Ue.envMap.value=Et,Ue.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&H.environment!==null&&(Ue.envMapIntensity.value=H.environmentIntensity),Me&&(re.setValue(L,"toneMappingExposure",_.toneMappingExposure),qt.needsLights&&Lt(Ue,xe),pt&&$.fog===!0&&St.refreshFogUniforms(Ue,pt),St.refreshMaterialUniforms(Ue,$,O,K,p.state.transmissionRenderTarget[T.id]),nr.upload(L,st(qt),Ue,z)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(nr.upload(L,st(qt),Ue,z),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&re.setValue(L,"center",Y.center),re.setValue(L,"modelViewMatrix",Y.modelViewMatrix),re.setValue(L,"normalMatrix",Y.normalMatrix),re.setValue(L,"modelMatrix",Y.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Re=$.uniformsGroups;for(let Ee=0,On=Re.length;Ee<On;Ee++){const Bs=Re[Ee];Q.update(Bs,Ae),Q.bind(Bs,Ae)}}return Ae}function Lt(T,H){T.ambientLightColor.needsUpdate=H,T.lightProbe.needsUpdate=H,T.directionalLights.needsUpdate=H,T.directionalLightShadows.needsUpdate=H,T.pointLights.needsUpdate=H,T.pointLightShadows.needsUpdate=H,T.spotLights.needsUpdate=H,T.spotLightShadows.needsUpdate=H,T.rectAreaLights.needsUpdate=H,T.hemisphereLights.needsUpdate=H}function Ct(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,H,J){Rt.get(T.texture).__webglTexture=H,Rt.get(T.depthTexture).__webglTexture=J;const $=Rt.get(T);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=J===void 0,$.__autoAllocateDepthBuffer||ut.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,H){const J=Rt.get(T);J.__webglFramebuffer=H,J.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(T,H=0,J=0){R=T,E=H,C=J;let $=!0,Y=null,pt=!1,Tt=!1;if(T){const Et=Rt.get(T);if(Et.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(L.FRAMEBUFFER,null),$=!1;else if(Et.__webglFramebuffer===void 0)z.setupRenderTarget(T);else if(Et.__hasExternalTextures)z.rebindTextures(T,Rt.get(T.texture).__webglTexture,Rt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Dt=T.depthTexture;if(Et.__boundDepthTexture!==Dt){if(Dt!==null&&Rt.has(Dt)&&(T.width!==Dt.image.width||T.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(T)}}const Nt=T.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(Tt=!0);const Vt=Rt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Vt[H])?Y=Vt[H][J]:Y=Vt[H],pt=!0):T.samples>0&&z.useMultisampledRTT(T)===!1?Y=Rt.get(T).__webglMultisampledFramebuffer:Array.isArray(Vt)?Y=Vt[J]:Y=Vt,b.copy(T.viewport),I.copy(T.scissor),D=T.scissorTest}else b.copy(zt).multiplyScalar(O).floor(),I.copy(Pt).multiplyScalar(O).floor(),D=mt;if(Mt.bindFramebuffer(L.FRAMEBUFFER,Y)&&$&&Mt.drawBuffers(T,Y),Mt.viewport(b),Mt.scissor(I),Mt.setScissorTest(D),pt){const Et=Rt.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+H,Et.__webglTexture,J)}else if(Tt){const Et=Rt.get(T.texture),Nt=H||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Et.__webglTexture,J||0,Nt)}y=-1},this.readRenderTargetPixels=function(T,H,J,$,Y,pt,Tt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Rt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Tt!==void 0&&(bt=bt[Tt]),bt){Mt.bindFramebuffer(L.FRAMEBUFFER,bt);try{const Et=T.texture,Nt=Et.format,Vt=Et.type;if(!It.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!It.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=T.width-$&&J>=0&&J<=T.height-Y&&L.readPixels(H,J,$,Y,ae.convert(Nt),ae.convert(Vt),pt)}finally{const Et=R!==null?Rt.get(R).__webglFramebuffer:null;Mt.bindFramebuffer(L.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(T,H,J,$,Y,pt,Tt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Rt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Tt!==void 0&&(bt=bt[Tt]),bt){const Et=T.texture,Nt=Et.format,Vt=Et.type;if(!It.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!It.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=T.width-$&&J>=0&&J<=T.height-Y){Mt.bindFramebuffer(L.FRAMEBUFFER,bt);const Dt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Dt),L.bufferData(L.PIXEL_PACK_BUFFER,pt.byteLength,L.STREAM_READ),L.readPixels(H,J,$,Y,ae.convert(Nt),ae.convert(Vt),0);const jt=R!==null?Rt.get(R).__webglFramebuffer:null;Mt.bindFramebuffer(L.FRAMEBUFFER,jt);const ne=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await tu(L,ne,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Dt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,pt),L.deleteBuffer(Dt),L.deleteSync(ne),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,H=null,J=0){T.isTexture!==!0&&(js("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,T=arguments[1]);const $=Math.pow(2,-J),Y=Math.floor(T.image.width*$),pt=Math.floor(T.image.height*$),Tt=H!==null?H.x:0,bt=H!==null?H.y:0;z.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,J,0,0,Tt,bt,Y,pt),Mt.unbindTexture()},this.copyTextureToTexture=function(T,H,J=null,$=null,Y=0){T.isTexture!==!0&&(js("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,T=arguments[1],H=arguments[2],Y=arguments[3]||0,J=null);let pt,Tt,bt,Et,Nt,Vt,Dt,jt,ne;const te=T.isCompressedTexture?T.mipmaps[Y]:T.image;J!==null?(pt=J.max.x-J.min.x,Tt=J.max.y-J.min.y,bt=J.isBox3?J.max.z-J.min.z:1,Et=J.min.x,Nt=J.min.y,Vt=J.isBox3?J.min.z:0):(pt=te.width,Tt=te.height,bt=te.depth||1,Et=0,Nt=0,Vt=0),$!==null?(Dt=$.x,jt=$.y,ne=$.z):(Dt=0,jt=0,ne=0);const de=ae.convert(H.format),Qt=ae.convert(H.type);let qt;H.isData3DTexture?(z.setTexture3D(H,0),qt=L.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(z.setTexture2DArray(H,0),qt=L.TEXTURE_2D_ARRAY):(z.setTexture2D(H,0),qt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,H.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,H.unpackAlignment);const Ne=L.getParameter(L.UNPACK_ROW_LENGTH),pe=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ae=L.getParameter(L.UNPACK_SKIP_PIXELS),_e=L.getParameter(L.UNPACK_SKIP_ROWS),Me=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,te.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,te.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Et),L.pixelStorei(L.UNPACK_SKIP_ROWS,Nt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Vt);const xe=T.isDataArrayTexture||T.isData3DTexture,re=H.isDataArrayTexture||H.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const Ue=Rt.get(T),Oe=Rt.get(H),Re=Rt.get(Ue.__renderTarget),Ee=Rt.get(Oe.__renderTarget);Mt.bindFramebuffer(L.READ_FRAMEBUFFER,Re.__webglFramebuffer),Mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let On=0;On<bt;On++)xe&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Rt.get(T).__webglTexture,Y,Vt+On),T.isDepthTexture?(re&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Rt.get(H).__webglTexture,Y,ne+On),L.blitFramebuffer(Et,Nt,pt,Tt,Dt,jt,pt,Tt,L.DEPTH_BUFFER_BIT,L.NEAREST)):re?L.copyTexSubImage3D(qt,Y,Dt,jt,ne+On,Et,Nt,pt,Tt):L.copyTexSubImage2D(qt,Y,Dt,jt,ne+On,Et,Nt,pt,Tt);Mt.bindFramebuffer(L.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else re?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(qt,Y,Dt,jt,ne,pt,Tt,bt,de,Qt,te.data):H.isCompressedArrayTexture?L.compressedTexSubImage3D(qt,Y,Dt,jt,ne,pt,Tt,bt,de,te.data):L.texSubImage3D(qt,Y,Dt,jt,ne,pt,Tt,bt,de,Qt,te):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Y,Dt,jt,pt,Tt,de,Qt,te.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Y,Dt,jt,te.width,te.height,de,te.data):L.texSubImage2D(L.TEXTURE_2D,Y,Dt,jt,pt,Tt,de,Qt,te);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ne),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,pe),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ae),L.pixelStorei(L.UNPACK_SKIP_ROWS,_e),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Me),Y===0&&H.generateMipmaps&&L.generateMipmap(qt),Mt.unbindTexture()},this.copyTextureToTexture3D=function(T,H,J=null,$=null,Y=0){return T.isTexture!==!0&&(js("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,$=arguments[1]||null,T=arguments[2],H=arguments[3],Y=arguments[4]||0),js('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,H,J,$,Y)},this.initRenderTarget=function(T){Rt.get(T).__webglFramebuffer===void 0&&z.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?z.setTextureCube(T,0):T.isData3DTexture?z.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?z.setTexture2DArray(T,0):z.setTexture2D(T,0),Mt.unbindTexture()},this.resetState=function(){E=0,C=0,R=null,Mt.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}}class ur{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ce(t),this.density=e}clone(){return new ur(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Bh extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class fg{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ka,this.updateRanges=[],this.version=0,this.uuid=ri()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ln=new Z;class or{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Hn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ie(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ie(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Hn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Hn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Hn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Hn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array),s=Ie(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array),s=Ie(s,this.array),o=Ie(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new en(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new or(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class kh extends Ns{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ps;const Ws=new Z,ms=new Z,gs=new Z,xs=new ft,Xs=new ft,Hh=new Ce,ko=new Z,Ys=new Z,Ho=new Z,Pl=new ft,jr=new ft,Il=new ft;class pg extends Ge{constructor(t=new kh){if(super(),this.isSprite=!0,this.type="Sprite",ps===void 0){ps=new Te;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new fg(e,5);ps.setIndex([0,1,2,0,2,3]),ps.setAttribute("position",new or(n,3,0,!1)),ps.setAttribute("uv",new or(n,2,3,!1))}this.geometry=ps,this.material=t,this.center=new ft(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ms.setFromMatrixScale(this.matrixWorld),Hh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),gs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ms.multiplyScalar(-gs.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;Go(ko.set(-.5,-.5,0),gs,r,ms,s,o),Go(Ys.set(.5,-.5,0),gs,r,ms,s,o),Go(Ho.set(.5,.5,0),gs,r,ms,s,o),Pl.set(0,0),jr.set(1,0),Il.set(1,1);let a=t.ray.intersectTriangle(ko,Ys,Ho,!1,Ws);if(a===null&&(Go(Ys.set(-.5,.5,0),gs,r,ms,s,o),jr.set(0,1),a=t.ray.intersectTriangle(ko,Ho,Ys,!1,Ws),a===null))return;const c=t.ray.origin.distanceTo(Ws);c<t.near||c>t.far||e.push({distance:c,point:Ws.clone(),uv:bn.getInterpolation(Ws,ko,Ys,Ho,Pl,jr,Il,new ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Go(i,t,e,n,s,o){xs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Xs.x=o*xs.x-s*xs.y,Xs.y=s*xs.x+o*xs.y):Xs.copy(xs),i.copy(t),i.x+=Xs.x,i.y+=Xs.y,i.applyMatrix4(Hh)}class mg extends cn{constructor(t=null,e=1,n=1,s,o,r,a,c,l=vn,h=vn,d,f){super(null,r,a,c,l,h,s,o,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ll extends en{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const _s=new Ce,zl=new Ce,Vo=[],Dl=new $i,gg=new Ce,qs=new S,Zs=new go;class vs extends S{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ll(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,gg)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new $i),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_s),Dl.copy(t.boundingBox).applyMatrix4(_s),this.boundingBox.union(Dl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new go),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_s),Zs.copy(t.boundingSphere).applyMatrix4(_s),this.boundingSphere.union(Zs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(qs.geometry=this.geometry,qs.material=this.material,qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zs.copy(this.boundingSphere),Zs.applyMatrix4(n),t.ray.intersectsSphere(Zs)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,_s),zl.multiplyMatrices(n,_s),qs.matrixWorld=zl,qs.raycast(t,Vo);for(let r=0,a=Vo.length;r<a;r++){const c=Vo[r];c.instanceId=o,c.object=this,e.push(c)}Vo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ll(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new mg(new Float32Array(s*this.count),s,this.count,fc,Wn));const o=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=s*t;o[c]=a,o.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Ze extends cn{constructor(t,e,n,s,o,r,a,c,l){super(t,e,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Kn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);const h=n[s],f=n[s+1]-h,u=(r-h)/f;return(s+u)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new ft:new Z);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new Z,s=[],o=[],r=[],a=new Z,c=new Ce;for(let u=0;u<=t;u++){const g=u/t;s[u]=this.getTangentAt(g,new Z)}o[0]=new Z,r[0]=new Z;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let u=1;u<=t;u++){if(o[u]=o[u-1].clone(),r[u]=r[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(on(s[u-1].dot(s[u]),-1,1));o[u].applyMatrix4(c.makeRotationAxis(a,g))}r[u].crossVectors(s[u],o[u])}if(e===!0){let u=Math.acos(on(o[0].dot(o[t]),-1,1));u/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(u=-u);for(let g=1;g<=t;g++)o[g].applyMatrix4(c.makeRotationAxis(s[g],u*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Mc extends Kn{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ft){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,u=l-this.aY;c=f*h-u*d+this.aX,l=f*d+u*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class xg extends Mc{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function wc(){let i=0,t=0,e=0,n=0;function s(o,r,a,c){i=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,h,d){let f=(r-o)/l-(a-o)/(l+h)+(a-r)/h,u=(a-r)/h-(c-r)/(h+d)+(c-a)/d;f*=h,u*=h,s(r,a,f,u)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const Wo=new Z,$r=new wc,Qr=new wc,ta=new wc;class _g extends Kn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new Z){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%o]:(Wo.subVectors(s[0],s[1]).add(s[0]),l=Wo);const d=s[a%o],f=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(Wo.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=Wo),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(d),u),x=Math.pow(d.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),$r.initNonuniformCatmullRom(l.x,d.x,f.x,h.x,g,x,m),Qr.initNonuniformCatmullRom(l.y,d.y,f.y,h.y,g,x,m),ta.initNonuniformCatmullRom(l.z,d.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&($r.initCatmullRom(l.x,d.x,f.x,h.x,this.tension),Qr.initCatmullRom(l.y,d.y,f.y,h.y,this.tension),ta.initCatmullRom(l.z,d.z,f.z,h.z,this.tension));return n.set($r.calc(c),Qr.calc(c),ta.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ul(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*i+e}function vg(i,t){const e=1-i;return e*e*t}function Mg(i,t){return 2*(1-i)*i*t}function wg(i,t){return i*i*t}function to(i,t,e,n){return vg(i,t)+Mg(i,e)+wg(i,n)}function yg(i,t){const e=1-i;return e*e*e*t}function Sg(i,t){const e=1-i;return 3*e*e*i*t}function bg(i,t){return 3*(1-i)*i*i*t}function Eg(i,t){return i*i*i*t}function eo(i,t,e,n,s){return yg(i,t)+Sg(i,e)+bg(i,n)+Eg(i,s)}class Gh extends Kn{constructor(t=new ft,e=new ft,n=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ft){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(eo(t,s.x,o.x,r.x,a.x),eo(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Tg extends Kn{constructor(t=new Z,e=new Z,n=new Z,s=new Z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Z){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(eo(t,s.x,o.x,r.x,a.x),eo(t,s.y,o.y,r.y,a.y),eo(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Vh extends Kn{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ag extends Kn{constructor(t=new Z,e=new Z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Z){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Wh extends Kn{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(to(t,s.x,o.x,r.x),to(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Cg extends Kn{constructor(t=new Z,e=new Z,n=new Z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Z){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(to(t,s.x,o.x,r.x),to(t,s.y,o.y,r.y),to(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xh extends Kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],h=s[r>s.length-2?s.length-1:r+1],d=s[r>s.length-3?s.length-1:r+2];return n.set(Ul(a,c.x,l.x,h.x,d.x),Ul(a,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ft().fromArray(s))}return this}}var $a=Object.freeze({__proto__:null,ArcCurve:xg,CatmullRomCurve3:_g,CubicBezierCurve:Gh,CubicBezierCurve3:Tg,EllipseCurve:Mc,LineCurve:Vh,LineCurve3:Ag,QuadraticBezierCurve:Wh,QuadraticBezierCurve3:Cg,SplineCurve:Xh});class Rg extends Kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $a[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new $a[s.type]().fromJSON(s))}return this}}class Qa extends Rg{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Vh(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new Wh(this.currentPoint.clone(),new ft(t,e),new ft(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new Gh(this.currentPoint.clone(),new ft(t,e),new ft(n,s),new ft(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Xh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,o,r,a,c),this}absellipse(t,e,n,s,o,r,a,c){const l=new Mc(t,e,n,s,o,r,a,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ti extends Te{constructor(t=[new ft(0,-.5),new ft(.5,0),new ft(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=on(s,0,Math.PI*2);const o=[],r=[],a=[],c=[],l=[],h=1/e,d=new Z,f=new ft,u=new Z,g=new Z,x=new Z;let m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,u.x=p*1,u.y=-m,u.z=p*0,x.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,u.x=p*1,u.y=-m,u.z=p*0,g.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),c.push(u.x,u.y,u.z),x.copy(g)}for(let v=0;v<=e;v++){const M=n+v*h*s,_=Math.sin(M),P=Math.cos(M);for(let E=0;E<=t.length-1;E++){d.x=t[E].x*_,d.y=t[E].y,d.z=t[E].x*P,r.push(d.x,d.y,d.z),f.x=v/e,f.y=E/(t.length-1),a.push(f.x,f.y);const C=c[3*E+0]*_,R=c[3*E+1],y=c[3*E+0]*P;l.push(C,R,y)}}for(let v=0;v<e;v++)for(let M=0;M<t.length-1;M++){const _=M+v*t.length,P=_,E=_+t.length,C=_+t.length+1,R=_+1;o.push(P,E,R),o.push(C,R,E)}this.setIndex(o),this.setAttribute("position",new se(r,3)),this.setAttribute("uv",new se(a,2)),this.setAttribute("normal",new se(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ti(t.points,t.segments,t.phiStart,t.phiLength)}}class un extends Ti{constructor(t=1,e=1,n=4,s=8){const o=new Qa;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new un(t.radius,t.length,t.capSegments,t.radialSegments)}}class fr extends Te{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new Z,h=new ft;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){const u=n+d/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),r.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(r[f]/t+1)/2,h.y=(r[f+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)o.push(d,d+1,0);this.setIndex(o),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(a,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Wt extends Te{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const h=[],d=[],f=[],u=[];let g=0;const x=[],m=n/2;let p=0;v(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new se(d,3)),this.setAttribute("normal",new se(f,3)),this.setAttribute("uv",new se(u,2));function v(){const _=new Z,P=new Z;let E=0;const C=(e-t)/n;for(let R=0;R<=o;R++){const y=[],w=R/o,b=w*(e-t)+t;for(let I=0;I<=s;I++){const D=I/s,F=D*c+a,B=Math.sin(F),G=Math.cos(F);P.x=b*B,P.y=-w*n+m,P.z=b*G,d.push(P.x,P.y,P.z),_.set(B,C,G).normalize(),f.push(_.x,_.y,_.z),u.push(D,1-w),y.push(g++)}x.push(y)}for(let R=0;R<s;R++)for(let y=0;y<o;y++){const w=x[y][R],b=x[y+1][R],I=x[y+1][R+1],D=x[y][R+1];(t>0||y!==0)&&(h.push(w,b,D),E+=3),(e>0||y!==o-1)&&(h.push(b,I,D),E+=3)}l.addGroup(p,E,0),p+=E}function M(_){const P=g,E=new ft,C=new Z;let R=0;const y=_===!0?t:e,w=_===!0?1:-1;for(let I=1;I<=s;I++)d.push(0,m*w,0),f.push(0,w,0),u.push(.5,.5),g++;const b=g;for(let I=0;I<=s;I++){const F=I/s*c+a,B=Math.cos(F),G=Math.sin(F);C.x=y*G,C.y=m*w,C.z=y*B,d.push(C.x,C.y,C.z),f.push(0,w,0),E.x=B*.5+.5,E.y=G*.5*w+.5,u.push(E.x,E.y),g++}for(let I=0;I<s;I++){const D=P+I,F=b+I;_===!0?h.push(F,F+1,D):h.push(F+1,F,D),R+=3}l.addGroup(p,R,_===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ui extends Wt{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new ui(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class yc extends Te{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),l(n),h(),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(o.slice(),3)),this.setAttribute("uv",new se(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const M=new Z,_=new Z,P=new Z;for(let E=0;E<e.length;E+=3)u(e[E+0],M),u(e[E+1],_),u(e[E+2],P),c(M,_,P,v)}function c(v,M,_,P){const E=P+1,C=[];for(let R=0;R<=E;R++){C[R]=[];const y=v.clone().lerp(_,R/E),w=M.clone().lerp(_,R/E),b=E-R;for(let I=0;I<=b;I++)I===0&&R===E?C[R][I]=y:C[R][I]=y.clone().lerp(w,I/b)}for(let R=0;R<E;R++)for(let y=0;y<2*(E-R)-1;y++){const w=Math.floor(y/2);y%2===0?(f(C[R][w+1]),f(C[R+1][w]),f(C[R][w])):(f(C[R][w+1]),f(C[R+1][w+1]),f(C[R+1][w]))}}function l(v){const M=new Z;for(let _=0;_<o.length;_+=3)M.x=o[_+0],M.y=o[_+1],M.z=o[_+2],M.normalize().multiplyScalar(v),o[_+0]=M.x,o[_+1]=M.y,o[_+2]=M.z}function h(){const v=new Z;for(let M=0;M<o.length;M+=3){v.x=o[M+0],v.y=o[M+1],v.z=o[M+2];const _=m(v)/2/Math.PI+.5,P=p(v)/Math.PI+.5;r.push(_,1-P)}g(),d()}function d(){for(let v=0;v<r.length;v+=6){const M=r[v+0],_=r[v+2],P=r[v+4],E=Math.max(M,_,P),C=Math.min(M,_,P);E>.9&&C<.1&&(M<.2&&(r[v+0]+=1),_<.2&&(r[v+2]+=1),P<.2&&(r[v+4]+=1))}}function f(v){o.push(v.x,v.y,v.z)}function u(v,M){const _=v*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function g(){const v=new Z,M=new Z,_=new Z,P=new Z,E=new ft,C=new ft,R=new ft;for(let y=0,w=0;y<o.length;y+=9,w+=6){v.set(o[y+0],o[y+1],o[y+2]),M.set(o[y+3],o[y+4],o[y+5]),_.set(o[y+6],o[y+7],o[y+8]),E.set(r[w+0],r[w+1]),C.set(r[w+2],r[w+3]),R.set(r[w+4],r[w+5]),P.copy(v).add(M).add(_).divideScalar(3);const b=m(P);x(E,w+0,v,b),x(C,w+2,M,b),x(R,w+4,_,b)}}function x(v,M,_,P){P<0&&v.x===1&&(r[M]=v.x-1),_.x===0&&_.z===0&&(r[M]=P/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yc(t.vertices,t.indices,t.radius,t.details)}}class Xn extends yc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Xn(t.radius,t.detail)}}class En extends Qa{constructor(t){super(t),this.uuid=ri(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Qa().fromJSON(s))}return this}}const Pg={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let o=Yh(i,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,c,l,h,d,f,u;if(n&&(o=Ug(i,t,o,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)d=i[g],f=i[g+1],d<a&&(a=d),f<c&&(c=f),d>l&&(l=d),f>h&&(h=f);u=Math.max(l-a,h-c),u=u!==0?32767/u:0}return oo(o,r,e,a,c,u,0),r}};function Yh(i,t,e,n,s){let o,r;if(s===Yg(i,t,e,n)>0)for(o=t;o<e;o+=n)r=Nl(o,i[o],i[o+1],r);else for(o=e-n;o>=t;o-=n)r=Nl(o,i[o],i[o+1],r);return r&&pr(r,r.next)&&(ao(r),r=r.next),r}function Ji(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(pr(e,e.next)||ke(e.prev,e,e.next)===0)){if(ao(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function oo(i,t,e,n,s,o,r){if(!i)return;!r&&o&&kg(i,n,s,o);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,o?Lg(i,n,s,o):Ig(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),ao(i),i=l.next,a=l.next;continue}if(i=l,i===a){r?r===1?(i=zg(Ji(i),t,e),oo(i,t,e,n,s,o,2)):r===2&&Dg(i,t,e,n,s,o):oo(Ji(i),t,e,n,s,o,1);break}}}function Ig(i){const t=i.prev,e=i,n=i.next;if(ke(t,e,n)>=0)return!1;const s=t.x,o=e.x,r=n.x,a=t.y,c=e.y,l=n.y,h=s<o?s<r?s:r:o<r?o:r,d=a<c?a<l?a:l:c<l?c:l,f=s>o?s>r?s:r:o>r?o:r,u=a>c?a>l?a:l:c>l?c:l;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=d&&g.y<=u&&ys(s,a,o,c,r,l,g.x,g.y)&&ke(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Lg(i,t,e,n){const s=i.prev,o=i,r=i.next;if(ke(s,o,r)>=0)return!1;const a=s.x,c=o.x,l=r.x,h=s.y,d=o.y,f=r.y,u=a<c?a<l?a:l:c<l?c:l,g=h<d?h<f?h:f:d<f?d:f,x=a>c?a>l?a:l:c>l?c:l,m=h>d?h>f?h:f:d>f?d:f,p=tc(u,g,t,e,n),v=tc(x,m,t,e,n);let M=i.prevZ,_=i.nextZ;for(;M&&M.z>=p&&_&&_.z<=v;){if(M.x>=u&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==r&&ys(a,h,c,d,l,f,M.x,M.y)&&ke(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=u&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==r&&ys(a,h,c,d,l,f,_.x,_.y)&&ke(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=p;){if(M.x>=u&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==r&&ys(a,h,c,d,l,f,M.x,M.y)&&ke(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=v;){if(_.x>=u&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==r&&ys(a,h,c,d,l,f,_.x,_.y)&&ke(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function zg(i,t,e){let n=i;do{const s=n.prev,o=n.next.next;!pr(s,o)&&qh(s,n,n.next,o)&&ro(s,o)&&ro(o,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(o.i/e|0),ao(n),ao(n.next),n=i=o),n=n.next}while(n!==i);return Ji(n)}function Dg(i,t,e,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Vg(r,a)){let c=Zh(r,a);r=Ji(r,r.next),c=Ji(c,c.next),oo(r,t,e,n,s,o,0),oo(c,t,e,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function Ug(i,t,e,n){const s=[];let o,r,a,c,l;for(o=0,r=t.length;o<r;o++)a=t[o]*n,c=o<r-1?t[o+1]*n:i.length,l=Yh(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Gg(l));for(s.sort(Ng),o=0;o<s.length;o++)e=Fg(s[o],e);return e}function Ng(i,t){return i.x-t.x}function Fg(i,t){const e=Og(i,t);if(!e)return t;const n=Zh(e,i);return Ji(n,n.next),Ji(e,e.next)}function Og(i,t){let e=t,n=-1/0,s;const o=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const f=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=o&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===o))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0,d;e=s;do o>=e.x&&e.x>=c&&o!==e.x&&ys(r<l?o:n,r,c,l,r<l?n:o,r,e.x,e.y)&&(d=Math.abs(r-e.y)/(o-e.x),ro(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&Bg(s,e)))&&(s=e,h=d)),e=e.next;while(e!==a);return s}function Bg(i,t){return ke(i.prev,i,t.prev)<0&&ke(t.next,i,i.next)<0}function kg(i,t,e,n){let s=i;do s.z===0&&(s.z=tc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Hg(s)}function Hg(i){let t,e,n,s,o,r,a,c,l=1;do{for(e=i,i=null,o=null,r=0;e;){for(r++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;e=n}o.nextZ=null,l*=2}while(r>1);return i}function tc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Gg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ys(i,t,e,n,s,o,r,a){return(s-r)*(t-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(n-a)}function Vg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Wg(i,t)&&(ro(i,t)&&ro(t,i)&&Xg(i,t)&&(ke(i.prev,i,t.prev)||ke(i,t.prev,t))||pr(i,t)&&ke(i.prev,i,i.next)>0&&ke(t.prev,t,t.next)>0)}function ke(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function pr(i,t){return i.x===t.x&&i.y===t.y}function qh(i,t,e,n){const s=Yo(ke(i,t,e)),o=Yo(ke(i,t,n)),r=Yo(ke(e,n,i)),a=Yo(ke(e,n,t));return!!(s!==o&&r!==a||s===0&&Xo(i,e,t)||o===0&&Xo(i,n,t)||r===0&&Xo(e,i,n)||a===0&&Xo(e,t,n))}function Xo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Yo(i){return i>0?1:i<0?-1:0}function Wg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&qh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ro(i,t){return ke(i.prev,i,i.next)<0?ke(i,t,i.next)>=0&&ke(i,i.prev,t)>=0:ke(i,t,i.prev)<0||ke(i,i.next,t)<0}function Xg(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Zh(i,t){const e=new ec(i.i,i.x,i.y),n=new ec(t.i,t.x,t.y),s=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function Nl(i,t,e,n){const s=new ec(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ao(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ec(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Yg(i,t,e,n){let s=0;for(let o=t,r=e-n;o<e;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}class Ai{static area(t){const e=t.length;let n=0;for(let s=e-1,o=0;o<e;s=o++)n+=t[s].x*t[o].y-t[o].x*t[s].y;return n*.5}static isClockWise(t){return Ai.area(t)<0}static triangulateShape(t,e){const n=[],s=[],o=[];Fl(t),Ol(n,t);let r=t.length;e.forEach(Fl);for(let c=0;c<e.length;c++)s.push(r),r+=e[c].length,Ol(n,e[c]);const a=Pg.triangulate(n,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function Fl(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ol(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class wi extends Te{constructor(t=new En([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new se(s,3)),this.setAttribute("uv",new se(o,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:u-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:qg;let M,_=!1,P,E,C,R;p&&(M=p.getSpacedPoints(h),_=!0,f=!1,P=p.computeFrenetFrames(h,!1),E=new Z,C=new Z,R=new Z),f||(m=0,u=0,g=0,x=0);const y=a.extractPoints(l);let w=y.shape;const b=y.holes;if(!Ai.isClockWise(w)){w=w.reverse();for(let X=0,it=b.length;X<it;X++){const L=b[X];Ai.isClockWise(L)&&(b[X]=L.reverse())}}const D=Ai.triangulateShape(w,b),F=w;for(let X=0,it=b.length;X<it;X++){const L=b[X];w=w.concat(L)}function B(X,it,L){return it||console.error("THREE.ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(it,L)}const G=w.length,K=D.length;function O(X,it,L){let yt,ut,It;const Mt=X.x-it.x,Bt=X.y-it.y,Rt=L.x-X.x,z=L.y-X.y,A=Mt*Mt+Bt*Bt,q=Mt*z-Bt*Rt;if(Math.abs(q)>Number.EPSILON){const nt=Math.sqrt(A),ht=Math.sqrt(Rt*Rt+z*z),ct=it.x-Bt/nt,Ut=it.y+Mt/nt,St=L.x-z/ht,Ot=L.y+Rt/ht,oe=((St-ct)*z-(Ot-Ut)*Rt)/(Mt*z-Bt*Rt);yt=ct+Mt*oe-X.x,ut=Ut+Bt*oe-X.y;const At=yt*yt+ut*ut;if(At<=2)return new ft(yt,ut);It=Math.sqrt(At/2)}else{let nt=!1;Mt>Number.EPSILON?Rt>Number.EPSILON&&(nt=!0):Mt<-Number.EPSILON?Rt<-Number.EPSILON&&(nt=!0):Math.sign(Bt)===Math.sign(z)&&(nt=!0),nt?(yt=-Bt,ut=Mt,It=Math.sqrt(A)):(yt=Mt,ut=Bt,It=Math.sqrt(A/2))}return new ft(yt/It,ut/It)}const rt=[];for(let X=0,it=F.length,L=it-1,yt=X+1;X<it;X++,L++,yt++)L===it&&(L=0),yt===it&&(yt=0),rt[X]=O(F[X],F[L],F[yt]);const vt=[];let zt,Pt=rt.concat();for(let X=0,it=b.length;X<it;X++){const L=b[X];zt=[];for(let yt=0,ut=L.length,It=ut-1,Mt=yt+1;yt<ut;yt++,It++,Mt++)It===ut&&(It=0),Mt===ut&&(Mt=0),zt[yt]=O(L[yt],L[It],L[Mt]);vt.push(zt),Pt=Pt.concat(zt)}for(let X=0;X<m;X++){const it=X/m,L=u*Math.cos(it*Math.PI/2),yt=g*Math.sin(it*Math.PI/2)+x;for(let ut=0,It=F.length;ut<It;ut++){const Mt=B(F[ut],rt[ut],yt);at(Mt.x,Mt.y,-L)}for(let ut=0,It=b.length;ut<It;ut++){const Mt=b[ut];zt=vt[ut];for(let Bt=0,Rt=Mt.length;Bt<Rt;Bt++){const z=B(Mt[Bt],zt[Bt],yt);at(z.x,z.y,-L)}}}const mt=g+x;for(let X=0;X<G;X++){const it=f?B(w[X],Pt[X],mt):w[X];_?(C.copy(P.normals[0]).multiplyScalar(it.x),E.copy(P.binormals[0]).multiplyScalar(it.y),R.copy(M[0]).add(C).add(E),at(R.x,R.y,R.z)):at(it.x,it.y,0)}for(let X=1;X<=h;X++)for(let it=0;it<G;it++){const L=f?B(w[it],Pt[it],mt):w[it];_?(C.copy(P.normals[X]).multiplyScalar(L.x),E.copy(P.binormals[X]).multiplyScalar(L.y),R.copy(M[X]).add(C).add(E),at(R.x,R.y,R.z)):at(L.x,L.y,d/h*X)}for(let X=m-1;X>=0;X--){const it=X/m,L=u*Math.cos(it*Math.PI/2),yt=g*Math.sin(it*Math.PI/2)+x;for(let ut=0,It=F.length;ut<It;ut++){const Mt=B(F[ut],rt[ut],yt);at(Mt.x,Mt.y,d+L)}for(let ut=0,It=b.length;ut<It;ut++){const Mt=b[ut];zt=vt[ut];for(let Bt=0,Rt=Mt.length;Bt<Rt;Bt++){const z=B(Mt[Bt],zt[Bt],yt);_?at(z.x,z.y+M[h-1].y,M[h-1].x+L):at(z.x,z.y,d+L)}}}W(),tt();function W(){const X=s.length/3;if(f){let it=0,L=G*it;for(let yt=0;yt<K;yt++){const ut=D[yt];_t(ut[2]+L,ut[1]+L,ut[0]+L)}it=h+m*2,L=G*it;for(let yt=0;yt<K;yt++){const ut=D[yt];_t(ut[0]+L,ut[1]+L,ut[2]+L)}}else{for(let it=0;it<K;it++){const L=D[it];_t(L[2],L[1],L[0])}for(let it=0;it<K;it++){const L=D[it];_t(L[0]+G*h,L[1]+G*h,L[2]+G*h)}}n.addGroup(X,s.length/3-X,0)}function tt(){const X=s.length/3;let it=0;ot(F,it),it+=F.length;for(let L=0,yt=b.length;L<yt;L++){const ut=b[L];ot(ut,it),it+=ut.length}n.addGroup(X,s.length/3-X,1)}function ot(X,it){let L=X.length;for(;--L>=0;){const yt=L;let ut=L-1;ut<0&&(ut=X.length-1);for(let It=0,Mt=h+m*2;It<Mt;It++){const Bt=G*It,Rt=G*(It+1),z=it+yt+Bt,A=it+ut+Bt,q=it+ut+Rt,nt=it+yt+Rt;wt(z,A,q,nt)}}}function at(X,it,L){c.push(X),c.push(it),c.push(L)}function _t(X,it,L){gt(X),gt(it),gt(L);const yt=s.length/3,ut=v.generateTopUV(n,s,yt-3,yt-2,yt-1);kt(ut[0]),kt(ut[1]),kt(ut[2])}function wt(X,it,L,yt){gt(X),gt(it),gt(yt),gt(it),gt(L),gt(yt);const ut=s.length/3,It=v.generateSideWallUV(n,s,ut-6,ut-3,ut-2,ut-1);kt(It[0]),kt(It[1]),kt(It[3]),kt(It[1]),kt(It[2]),kt(It[3])}function gt(X){s.push(c[X*3+0]),s.push(c[X*3+1]),s.push(c[X*3+2])}function kt(X){o.push(X.x),o.push(X.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Zg(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new $a[s.type]().fromJSON(s)),new wi(n,t.options)}}const qg={generateTopUV:function(i,t,e,n,s){const o=t[e*3],r=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new ft(o,r),new ft(a,c),new ft(l,h)]},generateSideWallUV:function(i,t,e,n,s,o){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],d=t[n*3+2],f=t[s*3],u=t[s*3+1],g=t[s*3+2],x=t[o*3],m=t[o*3+1],p=t[o*3+2];return Math.abs(a-h)<Math.abs(r-l)?[new ft(r,1-c),new ft(l,1-d),new ft(f,1-g),new ft(x,1-p)]:[new ft(a,1-c),new ft(h,1-d),new ft(u,1-g),new ft(m,1-p)]}};function Zg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const o=i[n];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class mr extends Te{constructor(t=.5,e=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let d=t;const f=(e-t)/s,u=new Z,g=new ft;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){const p=o+m/n*r;u.x=d*Math.cos(p),u.y=d*Math.sin(p),c.push(u.x,u.y,u.z),l.push(0,0,1),g.x=(u.x/e+1)/2,g.y=(u.y/e+1)/2,h.push(g.x,g.y)}d+=f}for(let x=0;x<s;x++){const m=x*(n+1);for(let p=0;p<n;p++){const v=p+m,M=v,_=v+n+1,P=v+n+2,E=v+1;a.push(M,_,E),a.push(_,P,E)}}this.setIndex(a),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Qi extends Te{constructor(t=new En([new ft(0,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],o=[],r=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new se(s,3)),this.setAttribute("normal",new se(o,3)),this.setAttribute("uv",new se(r,2));function l(h){const d=s.length/3,f=h.extractPoints(e);let u=f.shape;const g=f.holes;Ai.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,p=g.length;m<p;m++){const v=g[m];Ai.isClockWise(v)===!0&&(g[m]=v.reverse())}const x=Ai.triangulateShape(u,g);for(let m=0,p=g.length;m<p;m++){const v=g[m];u=u.concat(v)}for(let m=0,p=u.length;m<p;m++){const v=u[m];s.push(v.x,v.y,0),o.push(0,0,1),r.push(v.x,v.y)}for(let m=0,p=x.length;m<p;m++){const v=x[m],M=v[0]+d,_=v[1]+d,P=v[2]+d;n.push(M,_,P),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Kg(e,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const r=e[t.shapes[s]];n.push(r)}return new Qi(n,t.curveSegments)}}function Kg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class De extends Te{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const h=[],d=new Z,f=new Z,u=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){const v=[],M=p/n;let _=0;p===0&&r===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let P=0;P<=e;P++){const E=P/e;d.x=-t*Math.cos(s+E*o)*Math.sin(r+M*a),d.y=t*Math.cos(r+M*a),d.z=t*Math.sin(s+E*o)*Math.sin(r+M*a),g.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),m.push(E+_,1-M),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){const M=h[p][v+1],_=h[p][v],P=h[p+1][v],E=h[p+1][v+1];(p!==0||r>0)&&u.push(M,_,E),(p!==n-1||c<Math.PI)&&u.push(_,P,E)}this.setIndex(u),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(x,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new De(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Dn extends Te{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],c=[],l=[],h=new Z,d=new Z,f=new Z;for(let u=0;u<=n;u++)for(let g=0;g<=s;g++){const x=g/s*o,m=u/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(x),d.y=(t+e*Math.cos(m))*Math.sin(x),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(d,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(u/n)}for(let u=1;u<=n;u++)for(let g=1;g<=s;g++){const x=(s+1)*u+g-1,m=(s+1)*(u-1)+g-1,p=(s+1)*(u-1)+g,v=(s+1)*u+g;r.push(x,m,v),r.push(m,p,v)}this.setIndex(r),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class j extends Ns{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mh,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Sc extends Ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ce(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Kh extends Sc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ce(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ea=new Ce,Bl=new Z,kl=new Z;class Jh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.map=null,this.mapPass=null,this.matrix=new Ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _c,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Bl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Bl),kl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(kl),e.updateMatrixWorld(),ea.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ea),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ea)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Hl=new Ce,Ks=new Z,na=new Z;class Jg extends Jh{constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ft(4,2),this._viewportCount=6,this._viewports=[new ze(2,1,1,1),new ze(0,1,1,1),new ze(3,1,1,1),new ze(1,1,1,1),new ze(3,0,1,1),new ze(1,0,1,1)],this._cubeDirections=[new Z(1,0,0),new Z(-1,0,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,1,0),new Z(0,-1,0)],this._cubeUps=[new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,0,1),new Z(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Ks.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ks),na.copy(n.position),na.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(na),n.updateMatrixWorld(),s.makeTranslation(-Ks.x,-Ks.y,-Ks.z),Hl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hl)}}class rr extends Sc{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Jg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class jg extends Jh{constructor(){super(new zh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class jh extends Sc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.shadow=new jg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class $g{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Gl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Gl();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Gl(){return performance.now()}const Vl=new Ce;class bc{constructor(t,e,n=0,s=1/0){this.ray=new Eh(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new xc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Vl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vl),this}intersectObject(t,e=!0,n=[]){return nc(t,this,n,e),n.sort(Wl),n}intersectObjects(t,e=!0,n=[]){for(let s=0,o=t.length;s<o;s++)nc(t[s],this,n,e);return n.sort(Wl),n}}function Wl(i,t){return i.distance-t.distance}function nc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const o=i.children;for(let r=0,a=o.length;r<a;r++)nc(o[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:lc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=lc);const $h=15.8905,Ec=49.0945,ar=6378137,co=Math.PI/180,Qh=Math.cos(Ec*co);function He(i,t){const e=(i-$h)*co*ar*Qh,n=-(t-Ec)*co*ar;return{x:e,z:n}}function td(i,t){const e=$h+i/(co*ar*Qh),n=Ec-t/(co*ar);return{lon:e,lat:n}}function qo(i){let t=1/0,e=-1/0,n=1/0,s=-1/0,o=0,r=0;for(const c of i)c.x<t&&(t=c.x),c.x>e&&(e=c.x),c.z<n&&(n=c.z),c.z>s&&(s=c.z),o+=c.x,r+=c.z;const a=i.length||1;return{minX:t,maxX:e,minZ:n,maxZ:s,width:e-t,depth:s-n,centerX:o/a,centerZ:r/a}}function Xl(i){if(!i||i.length<3)return{centerX:0,centerZ:0,length:10,thickness:10,angle:0};let t=1/0,e=null;for(let n=0;n<i.length;n++){const s=i[n],o=i[(n+1)%i.length],r=o.x-s.x,a=o.z-s.z,c=Math.hypot(r,a);if(c<.2)continue;const l=r/c,h=a/c,d=-h,f=l;let u=1/0,g=-1/0,x=1/0,m=-1/0;for(const _ of i){const P=_.x*l+_.z*h,E=_.x*d+_.z*f;P<u&&(u=P),P>g&&(g=P),E<x&&(x=E),E>m&&(m=E)}const p=g-u,v=m-x,M=p*v;if(M<t){t=M;const _=(u+g)/2,P=(x+m)/2,E=_*l+P*d,C=_*h+P*f,R=p>=v,y=R?p:v,w=R?v:p,b=R?l:d,D=Math.atan2(-(R?h:f),b);e={centerX:E,centerZ:C,length:y,thickness:w,angle:D}}}return e||{centerX:0,centerZ:0,length:10,thickness:10,angle:0}}const Tn=new Map;function Qg(i="house"){const t=`facade:${i}`;if(Tn.has(t))return Tn.get(t);const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d"),s={house:{wall:"#f8f6f0",trim:"#ffffff",window:"#334155",glass:"#64748b",plinth:"#a8a29e"},historic:{wall:"#faf5e8",trim:"#ffffff",window:"#451a03",glass:"#475569",plinth:"#78716c"},commercial:{wall:"#f5f5f4",trim:"#ffffff",window:"#0f172a",glass:"#38bdf8",plinth:"#475569"},apartments:{wall:"#f1f5f9",trim:"#ffffff",window:"#1e293b",glass:"#475569",plinth:"#64748b"},industrial:{wall:"#cbd5e1",trim:"#e2e8f0",window:"#1e293b",glass:"#334155",plinth:"#475569"},garage:{wall:"#e7e5e4",trim:"#f5f5f4",window:"#292524",glass:"#57534e",plinth:"#78716c"},hotel_opera:{wall:"#d5cebc",trim:"#f8fafc",window:"#1e293b",glass:"#4b6178",plinth:"#bfb7a3"},radnice:{wall:"#d6d0c4",trim:"#efe9da",window:"#1e293b",glass:"#3b4e63",plinth:"#a8a29e"}},o=s[i]||s.house;n.fillStyle=o.wall,n.fillRect(0,0,256,256);for(let a=0;a<900;a++){const c=a*73%256,l=a*137%256;n.fillStyle=a%2===0?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.04)",n.fillRect(c,l,3,3)}if(i==="industrial"){n.fillStyle="rgba(0,0,0,0.08)";for(let a=0;a<256;a+=16)n.fillRect(a,0,2,256);n.fillStyle=o.glass,n.fillRect(16,40,224,48),n.strokeStyle=o.trim,n.lineWidth=4,n.strokeRect(16,40,224,48)}else if(i==="garage"){n.fillStyle="#64748b",n.fillRect(42,70,172,168),n.strokeStyle=o.trim,n.lineWidth=5,n.strokeRect(42,70,172,168),n.fillStyle="rgba(0,0,0,0.18)";for(let a=90;a<230;a+=18)n.fillRect(46,a,164,3)}else if(i==="hotel_opera"){n.fillStyle="rgba(0,0,0,0.08)";for(let h=0;h<256;h+=64)n.fillRect(h,0,2,256);n.fillStyle=o.plinth,n.fillRect(0,232,256,24),n.fillStyle="rgba(0,0,0,0.1)",n.fillRect(0,230,256,3);const a=58,c=114;n.fillStyle=o.trim,n.fillRect(0,a-6,256,c+12);const l=n.createLinearGradient(0,a,0,a+c);l.addColorStop(0,o.glass),l.addColorStop(1,o.window),n.fillStyle=l,n.fillRect(0,a,256,c),n.fillStyle=o.trim;for(let h=0;h<256;h+=64)n.fillRect(h-3,a,6,c),n.fillRect(h+30,a,3,c);n.fillStyle="#9ca3af",n.fillRect(0,a+c+6,256,6)}else if(i==="radnice"){n.fillStyle=o.plinth,n.fillRect(0,224,256,32),n.fillStyle="rgba(0,0,0,0.08)",n.fillRect(0,222,256,3);for(const a of[26,98,170]){n.fillStyle=o.trim,n.fillRect(a-5,42,66,132),n.fillStyle="#8b5e34",n.fillRect(a-2,45,60,126);const c=n.createLinearGradient(a,48,a+54,168);c.addColorStop(0,o.glass),c.addColorStop(1,o.window),n.fillStyle=c,n.fillRect(a+2,48,52,120),n.fillStyle=o.trim,n.fillRect(a+26,48,4,120),n.fillRect(a+2,102,52,4)}n.fillStyle="#1d4ed8",n.fillRect(96,188,64,26),n.strokeStyle="#f8fafc",n.lineWidth=2,n.strokeRect(96,188,64,26)}else{n.fillStyle=o.plinth,n.fillRect(0,238,256,18);const a=i==="apartments"?68:54,c=i==="historic"?112:96,l=i==="historic"?58:68;for(const h of[34,152]){n.fillStyle=o.trim,n.fillRect(h-6,l-6,a+12,c+12);const d=n.createLinearGradient(h,l,h+a,l+c);d.addColorStop(0,o.glass),d.addColorStop(1,o.window),n.fillStyle=d,n.fillRect(h,l,a,c),n.fillStyle=o.trim,n.fillRect(h+a/2-2,l,4,c),n.fillRect(h,l+c*.45,a,4),n.fillStyle=o.plinth,n.fillRect(h-8,l+c+4,a+16,7)}}const r=new Ze(e);return r.wrapS=Xe,r.wrapT=Xe,r.colorSpace=Se,r.repeat.set(1/6,1/3.2),Tn.set(t,r),r}function Li(i="tile"){const t=`roof:${i}`;if(Tn.has(t))return Tn.get(t);const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d");if(i==="flat"){n.fillStyle="#64748b",n.fillRect(0,0,256,256);for(let o=0;o<1200;o++)n.fillStyle=o%2===0?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.07)",n.fillRect(o*59%256,o*97%256,3,3)}else{n.fillStyle="#c86042",n.fillRect(0,0,256,256);const o=20,r=24;for(let a=0;a*o<256;a++){const c=a*o,l=a%2*(r/2);for(let h=-1;h*r<256+r;h++){const d=h*r+l,f=(a*31+h*17&7)-3;n.fillStyle=f>0?`rgba(255,245,230,${f*.025})`:`rgba(30,10,5,${-f*.03})`,n.fillRect(d,c,r-2,o-2),n.fillStyle="rgba(20,8,4,0.28)",n.fillRect(d+r-2,c,2,o)}n.fillStyle="rgba(20,8,4,0.34)",n.fillRect(0,c+o-2,256,2)}}const s=new Ze(e);return s.wrapS=Xe,s.wrapT=Xe,s.colorSpace=Se,s.anisotropy=4,s.repeat.set(1/3.2,1/3.2),Tn.set(t,s),s}function tx(i="asphalt_plain"){const t=`road:${i}`;if(Tn.has(t))return Tn.get(t);const e=document.createElement("canvas");e.width=256,e.height=512;const n=e.getContext("2d");if(i==="footway"){n.fillStyle="#a3a8ae",n.fillRect(0,0,256,512);for(let o=0;o<1600;o++)n.fillStyle=o%2===0?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.06)",n.fillRect(o*73%256,o*139%512,3,3);n.fillStyle="rgba(40,48,58,0.22)";for(let o=0;o<512;o+=32)n.fillRect(0,o,256,2);n.fillRect(0,0,8,512),n.fillRect(248,0,8,512)}else if(i==="track"){n.fillStyle="#8b5e3c",n.fillRect(0,0,256,512);for(let o=0;o<2e3;o++)n.fillStyle=o%2===0?"rgba(255,235,205,0.07)":"rgba(30,18,8,0.12)",n.fillRect(o*67%256,o*113%512,4,4)}else{n.fillStyle=i==="asphalt_marked"?"#3d444e":"#4a525e",n.fillRect(0,0,256,512);for(let o=0;o<3200;o++)n.fillStyle=o%2===0?"rgba(255,255,255,0.045)":"rgba(10,14,20,0.09)",n.fillRect(o*53%256,o*197%512,2,2);n.fillStyle="rgba(15,20,28,0.12)",n.fillRect(46,0,44,512),n.fillRect(166,0,44,512),n.fillStyle="#7b838e",n.fillRect(0,0,8,512),n.fillRect(248,0,8,512),i==="asphalt_marked"&&(n.fillStyle="rgba(241,245,249,0.75)",n.fillRect(14,0,5,512),n.fillRect(237,0,5,512),n.fillStyle="rgba(248,250,252,0.86)",n.fillRect(124,32,8,192),n.fillRect(124,288,8,192))}const s=new Ze(e);return s.wrapS=Mi,s.wrapT=Xe,s.colorSpace=Se,s.anisotropy=4,s.repeat.set(1,1/12),Tn.set(t,s),s}function ex(){const i="terrain:grass";if(Tn.has(i))return Tn.get(i);const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");e.fillStyle="#e5ead8",e.fillRect(0,0,512,512);for(let s=0;s<6500;s++){const o=s*89%512,r=s*151%512;e.fillStyle=s%3===0?"rgba(255,255,255,0.08)":"rgba(45,65,30,0.07)",e.fillRect(o,r,4,4)}const n=new Ze(t);return n.wrapS=Xe,n.wrapT=Xe,n.colorSpace=Se,n.anisotropy=4,n.repeat.set(360,360),Tn.set(i,n),n}function ic(i,t,e,n){const s=document.createElement("canvas");s.width=512,s.height=96;const o=s.getContext("2d");o.font="bold 34px system-ui, -apple-system, sans-serif";const r=o.measureText(i),c=Math.min(490,Math.max(140,r.width+28*2)),l=(512-c)/2;o.fillStyle="rgba(15, 23, 42, 0.82)",Yl(o,l,14,c,64,16),o.fill(),o.strokeStyle="rgba(253, 230, 138, 0.75)",o.lineWidth=3,Yl(o,l,14,c,64,16),o.stroke(),o.fillStyle="#f8fafc",o.textAlign="center",o.textBaseline="middle",o.fillText(i,256,47,460);const h=new Ze(s);h.colorSpace=Se;const d=new kh({map:h,transparent:!0,depthWrite:!1}),f=new pg(d);return f.position.set(t,e,n),f.scale.set(18,3.4,1),f}function Yl(i,t,e,n,s,o){i.beginPath(),i.moveTo(t+o,e),i.lineTo(t+n-o,e),i.quadraticCurveTo(t+n,e,t+n,e+o),i.lineTo(t+n,e+s-o),i.quadraticCurveTo(t+n,e+s,t+n-o,e+s),i.lineTo(t+o,e+s),i.quadraticCurveTo(t,e+s,t,e+s-o),i.lineTo(t,e+o),i.quadraticCurveTo(t,e,t+o,e),i.closePath()}const ql=He(15.88279,49.10027);class nx{constructor(){this.enabled=!0,this.grid=null,this.mesh=null,this.meshSize=0,this.meshSegments=0,this.meshHeights=null,this.bridges=[],this.waterways=[],this.moatZones=[]}setMoatZones(t){this.moatZones=t||[],this.updateGeometry()}getMoatCarve(t,e){if(!this.moatZones.length)return 0;let n=0;for(let s=0;s<this.moatZones.length;s++){const o=this.moatZones[s];if(t<o.minX||t>o.maxX||e<o.minZ||e>o.maxZ)continue;let r=!1;const a=o.pts;for(let u=0,g=a.length-1;u<a.length;g=u++){const x=a[u].x,m=a[u].z,p=a[g].x,v=a[g].z;m>e!=v>e&&t<(p-x)*(e-m)/(v-m+1e-9)+x&&(r=!r)}if(!r)continue;let c=1/0;for(let u=0;u<a.length;u++){const g=a[u],x=a[(u+1)%a.length],m=x.x-g.x,p=x.z-g.z,v=m*m+p*p,M=v>1e-6?Math.max(0,Math.min(1,((t-g.x)*m+(e-g.z)*p)/v)):0,_=g.x+M*m,P=g.z+M*p,E=(t-_)*(t-_)+(e-P)*(e-P);E<c&&(c=E)}const l=Math.sqrt(c),h=Math.min(1,l/o.rampWidth),f=h*h*(3-2*h)*o.depth;f>n&&(n=f)}return n}setWaterways(t){this.waterways=t||[],this.updateGeometry()}getWaterwayCarve(t,e){if(!this.waterways.length)return{depth:0,bankT:0};let n=0,s=0;for(let o=0;o<this.waterways.length;o++){const r=this.waterways[o];if(t<r.minX||t>r.maxX||e<r.minZ||e>r.maxZ)continue;let a=1/0;for(let l=0;l<r.segs.length;l++){const h=r.segs[l],d=t-h.ax,f=e-h.az,u=Math.max(0,Math.min(1,(d*h.dx+f*h.dz)/h.lenSq)),g=h.ax+u*h.dx,x=h.az+u*h.dz,m=(t-g)*(t-g)+(e-x)*(e-x);m<a&&(a=m)}const c=r.halfWidth+r.bankWidth;if(a<c*c){const l=Math.sqrt(a);let h=0;if(l<=r.halfWidth)h=1;else{const f=(l-r.halfWidth)/r.bankWidth;h=1-f*f*(3-2*f)}const d=h*r.depth;d>n&&(n=d),h>s&&(s=h)}}return{depth:n,bankT:s}}addBridgeSurface({ax:t,az:e,bx:n,bz:s,halfWidth:o,getHeightAtT:r}){const a=n-t,c=s-e,l=a*a+c*c;l<1e-4||this.bridges.push({ax:t,az:e,bx:n,bz:s,dx:a,dz:c,lenSq:l,len:Math.sqrt(l),halfWidth:o,getHeightAtT:r})}async loadOptionalDem(t="terrain.json"){const e=[t,"/"+t.replace(/^\/+/,""),"game/dist/"+t.replace(/^\/+/,""),"/game/dist/"+t.replace(/^\/+/,"")];for(const n of e)try{const s=await fetch(n);if(!s.ok)continue;const o=await s.json();if(!o||!Array.isArray(o.heights)||!o.cols||!o.rows)continue;const r=o.baseElevation??0,a=new Float32Array(o.heights.length);for(let c=0;c<o.heights.length;c++)a[c]=o.heights[c]-r;return this.grid={minX:o.minX,maxX:o.maxX,minZ:o.minZ,maxZ:o.maxZ,cols:o.cols,rows:o.rows,heights:a},!0}catch{}return!1}getHeight(t,e){if(!this.enabled)return 0;let n;if(this.grid)n=this.sampleGrid(t,e);else{const s=Math.abs((t-100)*.65+(e-40)*.76),o=Math.min(26,Math.pow(s/260,1.45)*9.5),r=Math.sin(t*.0032)*Math.cos(e*.0028)*3.8+Math.sin((t+e)*.0065)*1.4,a=Math.hypot(t,e),c=Math.min(1,Math.max(.15,(a-120)/350)),l=(t-ql.x)**2+(e-ql.z)**2,h=11*Math.exp(-l/200);n=(o+r)*c+h}return this.waterways.length&&(n-=this.getWaterwayCarve(t,e).depth),this.moatZones.length&&(n-=this.getMoatCarve(t,e)),n}sampleGrid(t,e){const n=this.grid,s=Math.max(0,Math.min(1,(t-n.minX)/(n.maxX-n.minX))),o=Math.max(0,Math.min(1,(e-n.minZ)/(n.maxZ-n.minZ))),r=s*(n.cols-1),a=o*(n.rows-1),c=Math.floor(r),l=Math.floor(a),h=Math.min(n.cols-1,c+1),d=Math.min(n.rows-1,l+1),f=r-c,u=a-l,g=n.heights[l*n.cols+c],x=n.heights[l*n.cols+h],m=n.heights[d*n.cols+c],p=n.heights[d*n.cols+h],v=g*(1-f)+x*f,M=m*(1-f)+p*f;return v*(1-u)+M*u}_mapAxis(t,e){const n=Math.abs(t);return Math.sign(t)*(.18*n+.82*n*n)*e}_unmapAxis(t,e){const n=Math.min(1,Math.abs(t)/e),s=(-.18+Math.sqrt(.18*.18+4*.82*n))/(2*.82);return Math.sign(t)*s}createMesh(t=3600,e=128){const n=new Zn(t,t,e,e);n.rotateX(-Math.PI/2);const s=t*.5,o=n.attributes.position,r=e+1;for(let c=0;c<=e;c++){const l=c/e*2-1,h=this._mapAxis(l,s);for(let d=0;d<=e;d++){const f=d/e*2-1,u=this._mapAxis(f,s),g=c*r+d;o.setX(g,u),o.setZ(g,h)}}this.geometry=n,this.meshSize=t,this.meshSegments=e,this.meshHeights=new Float32Array((e+1)*(e+1)),this.updateGeometry();const a=new j({map:ex(),vertexColors:!0,roughness:.94,metalness:.01});return this.mesh=new S(n,a),this.mesh.receiveShadow=!0,this.mesh}getSurfaceHeight(t,e,n=null){if(!this.enabled)return 0;let s;if(!this.meshHeights||!this.meshSegments||!this.meshSize)s=this.getHeight(t,e);else{const o=this.meshSize*.5,r=this.meshSegments;if(Math.abs(t)>=o||Math.abs(e)>=o)s=this.getHeight(t,e);else{const a=(this._unmapAxis(t,o)+1)*.5*r,c=(this._unmapAxis(e,o)+1)*.5*r,l=Math.min(r-1,Math.max(0,Math.floor(a))),h=Math.min(r-1,Math.max(0,Math.floor(c))),d=a-l,f=c-h,u=r+1,g=this.meshHeights[h*u+l],x=this.meshHeights[h*u+(l+1)],m=this.meshHeights[(h+1)*u+l],p=this.meshHeights[(h+1)*u+(l+1)];d+f<=1?s=g+d*(x-g)+f*(m-g):s=p+(1-d)*(m-p)+(1-f)*(x-p)}}for(let o=0;o<this.bridges.length;o++){const r=this.bridges[o],a=t-r.ax,c=e-r.az,l=(a*r.dx+c*r.dz)/r.lenSq;if(l>=-.02&&l<=1.02&&Math.abs(a*-r.dz+c*r.dx)/r.len<=r.halfWidth){const d=r.getHeightAtT(Math.max(0,Math.min(1,l)));d>s&&(n===null||n>=d-1.4)&&(s=d)}}return s}updateGeometry(){if(!this.geometry)return;const t=this.geometry.attributes.position,e=new Float32Array(t.count*3),n=new ce;for(let s=0;s<t.count;s++){const o=t.getX(s),r=t.getZ(s),a=this.getHeight(o,r);t.setY(s,a),this.meshHeights&&(this.meshHeights[s]=a);const c=Math.max(0,Math.min(1,a/75));let l=.32+c*.14,h=.48+c*.1,d=.26+c*.08;const f=o>=-285&&o<=205&&r>=50&&r<=490;if(f?n.setHex(1409085):n.setRGB(l,h,d),this.moatZones.length){const u=this.getMoatCarve(o,r);if(u>.25){const g=Math.min(1,u/3.4);n.lerp(new ce(1988130),g)}}if(this.waterways.length){const u=this.getWaterwayCarve(o,r).bankT;if(u>(f?.55:.05)){const x=f?(u-.55)/.45:u;n.lerp(new ce(f?1467700:6050630),x)}}e[s*3]=n.r,e[s*3+1]=n.g,e[s*3+2]=n.b}this.geometry.setAttribute("color",new en(e,3)),t.needsUpdate=!0,this.geometry.computeVertexNormals()}}function Ms(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,c=new Te;let l=0;for(let h=0;h<i.length;++h){const d=i[h];let f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in d.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;o[u]===void 0&&(o[u]=[]),o[u].push(d.attributes[u]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in d.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[u]===void 0&&(r[u]=[]),r[u].push(d.morphAttributes[u])}if(t){let u;if(e)u=d.index.count;else if(d.attributes.position!==void 0)u=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,h),l+=u}}if(e){let h=0;const d=[];for(let f=0;f<i.length;++f){const u=i[f].index;for(let g=0;g<u.count;++g)d.push(u.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(d)}for(const h in o){const d=Zl(o[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(const h in r){const d=r[h][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<d;++f){const u=[];for(let x=0;x<r[h].length;++x)u.push(r[h][x][f]);const g=Zl(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Zl(i){let t,e,n,s=-1,o=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*e}const r=new t(o),a=new en(r,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const d=c/e;for(let f=0,u=h.count;f<u;f++)for(let g=0;g<e;g++){const x=h.getComponent(f,g);a.setComponent(f+d,g,x)}}else r.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}class ed{constructor(t=25){this.cellSize=t,this.cells=new Map,this.colliders=[]}clear(){this.cells.clear(),this.colliders=[]}addBuilding(t){const e=this.colliders.length;this.colliders.push(t);const n=Math.floor(t.minX/this.cellSize),s=Math.floor(t.maxX/this.cellSize),o=Math.floor(t.minZ/this.cellSize),r=Math.floor(t.maxZ/this.cellSize);for(let a=n;a<=s;a++)for(let c=o;c<=r;c++){const l=`${a},${c}`;let h=this.cells.get(l);h||(h=[],this.cells.set(l,h)),h.push(e)}}queryCircle(t,e,n){const s=Math.floor((t-n)/this.cellSize),o=Math.floor((t+n)/this.cellSize),r=Math.floor((e-n)/this.cellSize),a=Math.floor((e+n)/this.cellSize),c=new Set,l=[];for(let h=s;h<=o;h++)for(let d=r;d<=a;d++){const f=this.cells.get(`${h},${d}`);if(f)for(const u of f)c.has(u)||(c.add(u),l.push(this.colliders[u]))}return l}getRoofHeightAt(t,e){let n=-1/0;const s=this.queryCircle(t,e,.5);for(const o of s)o.roofY===void 0||o.skipRoofBox||t<o.minX||t>o.maxX||e<o.minZ||e>o.maxZ||(o.points&&o.points.length>=3?sc(t,e,o.points)&&o.roofY>n&&(n=o.roofY):o.roofY>n&&(n=o.roofY));return n}resolveCircle(t,e,n,s=null){let o=t,r=e,a=!1,c=0,l=0;for(let h=0;h<3;h++){let d=!1;const f=this.queryCircle(o,r,n+1.5);for(const u of f)if(!(s!==null&&u.roofY!==void 0&&s>=u.roofY-.6)&&!(o+n<u.minX||o-n>u.maxX||r+n<u.minZ||r-n>u.maxZ))if(u.points&&u.points.length>=3){const g=ix(o,r,n,u.points);g&&(o+=g.dx,r+=g.dz,a=!0,d=!0,c=g.nx,l=g.nz)}else{const g=Math.max(u.minX,Math.min(o,u.maxX)),x=Math.max(u.minZ,Math.min(r,u.maxZ)),m=o-g,p=r-x,v=m*m+p*p;if(v<n*n){const M=Math.sqrt(v)||1e-4,_=n-M,P=m/M,E=p/M;o+=P*_,r+=E*_,a=!0,d=!0,c=P,l=E}}if(!d)break}return{x:o,z:r,collided:a,normalX:c,normalZ:l}}}function sc(i,t,e){let n=!1;for(let s=0,o=e.length-1;s<e.length;o=s++){const r=e[s].x,a=e[s].z,c=e[o].x,l=e[o].z;a>t!=l>t&&i<(c-r)*(t-a)/(l-a+1e-9)+r&&(n=!n)}return n}function ix(i,t,e,n){let s=1/0,o=i,r=t,a=0,c=0,l=1,h=0;for(let m=0;m<n.length;m++){const p=n[m],v=n[(m+1)%n.length],M=v.x-p.x,_=v.z-p.z,P=M*M+_*_;if(P<1e-8)continue;const E=Math.max(0,Math.min(1,((i-p.x)*M+(t-p.z)*_)/P)),C=p.x+E*M,R=p.z+E*_,y=i-C,w=t-R,b=y*y+w*w;b<s&&(s=b,o=C,r=R,a=p.x,c=p.z,l=v.x,h=v.z)}const d=sc(i,t,n);if(!d&&s>=e*e)return null;const f=Math.sqrt(s);let u,g;if(f>1e-5)u=(i-o)/f,g=(t-r)/f,d&&(u=-u,g=-g);else{const m=l-a,p=h-c,v=Math.hypot(m,p)||1;u=-p/v,g=m/v,sc(i+u*.05,t+g*.05,n)&&(u=-u,g=-g)}if(d){const m=e+f;return{dx:u*m,dz:g*m,nx:u,nz:g}}const x=e-f;return{dx:u*x,dz:g*x,nx:u,nz:g}}const lo={namesti:{label:"Náměstí Míru",lon:15.8929,lat:49.09445},zamek:{label:"Zámek Jaroměřice nad Rokytnou",lon:15.89195,lat:49.09338},kostel:{label:"Kostel sv. Markéty",lon:15.891,lat:49.0939},radnice:{label:"Radnice",lon:15.8932,lat:49.094},ebott:{label:"Hora Ebott",lon:15.88279,lat:49.10027},bonov:{label:"Boňov",lon:15.9186,lat:49.1178},ohrazenice:{label:"Ohrazenice",lon:15.8911,lat:49.0557},popovice:{label:"Popovice",lon:15.8603,lat:49.0978},prilozany:{label:"Příložany",lon:15.9295,lat:49.102},ratiborice:{label:"Ratibořice",lon:15.9079,lat:49.1326},vacenovice:{label:"Vacenovice",lon:15.8682,lat:49.1225},blatnice:{label:"Blatnice",lon:15.87025,lat:49.06941},bohusice:{label:"Bohušice",lon:15.85232,lat:49.08532},lesunky:{label:"Lesůňky",lon:15.84157,lat:49.10775},lukov:{label:"Lukov",lon:15.832,lat:49.073},pristpo:{label:"Příštpo",lon:15.938,lat:49.072}};function sx(i,t,e){const n=((t==null?void 0:t.name)||"").toLowerCase();if(i==="way/92440227"||(t==null?void 0:t.historic)==="castle"||n.includes("zámek"))return"zamek";if(i==="way/92440224"||(t==null?void 0:t.building)==="church"||n.includes("markét"))return"kostel";if(i==="way/322209817"||(t==null?void 0:t.building)==="chapel"&&n.includes("vít"))return"kaple_ohrazenice";if(i==="way/358380911"||(t==null?void 0:t.building)==="school"&&n.includes("březin"))return"zs_breziny";if(i==="way/113942423")return"hotel_opera";if(i==="way/358381165")return"od_rokyta";if(i==="way/127708726"||n.includes("radnice"))return"radnice";if(i==="way/358381087"||(t==null?void 0:t.building)==="chapel"&&n.includes("kateřin"))return"kaple_katerina";if(i==="way/380109231"||(t==null?void 0:t.building)==="chapel"&&n.includes("antonín"))return"kaple_popovice";if(i==="way/380110467")return"kaple_prilozany";if(i==="way/358380946")return"kaple_josef";if(i==="way/358382939")return"stara_zbrojnice";if(i==="way/831217442"||(t==null?void 0:t.amenity)==="fire_station"||n.includes("hasiči"))return"nova_zbrojnice";if(i==="way/379154516"||(t==null?void 0:t.amenity)==="bus_station"||n.includes("autobusové nádraží"))return"autobusove_nadrazi";const s=He(15.8825,49.0985);return(t==null?void 0:t.railway)==="station"||n.includes("nádraží")||Math.hypot(e.x-s.x,e.z-s.z)<35?"nadrazi":null}function ox(i,t,e,n=null,s=null){const o=new le,r=i==="zamek"?125.87:n&&["nova_zbrojnice","stara_zbrojnice","autobusove_nadrazi","hotel_opera","od_rokyta","k_raji_405","radnice"].includes(i)?n.centerX:t.centerX,a=i==="zamek"?85.97:n&&["nova_zbrojnice","stara_zbrojnice","autobusove_nadrazi","hotel_opera","od_rokyta","k_raji_405","radnice"].includes(i)?n.centerZ:t.centerZ;if(o.position.set(r,e,a),i==="zamek"?rx(o,t,r,a,e,s):i==="kostel"?ax(o,t):i==="radnice"||(i==="stara_zbrojnice"?mx(o,t,n):i==="nova_zbrojnice"?gx(o,t,n):i==="nadrazi"?cx(o,t):i==="autobusove_nadrazi"?px(o,t,n):i==="kaple_ohrazenice"?lx(o,t):i==="zs_breziny"?hx(o,t):i==="kaple_katerina"?dx(o,t):i==="kaple_popovice"?ux(o,t):i==="kaple_prilozany"?fx(o,t):i==="kaple_josef"?Mx(o,t):i==="hotel_opera"?xx(o,t,n):i==="od_rokyta"?_x(o,t,n):i==="zdravotni_stredisko"?vx(o,t):i==="k_raji_405"&&wx(o,t,n)),i!=="zamek"&&n){const c=new j({color:9142642,roughness:.9}),l=5.4,h=new k(n.length*.92,l,n.width*.92),d=new S(h,c);d.position.set(0,-l/2+.15,0),d.rotation.y=-n.angle,o.add(d)}return o.traverse(c=>{c.isMesh&&(c.castShadow=!0,c.receiveShadow=!0)}),o}function rx(i,t,e=125.87,n=85.97,s=0,o=null){i.rotation.y=-.2888;const a=Math.max(66,Math.min(92,t.width*.94)),c=Math.max(46,Math.min(72,t.depth*.92)),l=(Pt,mt,W,tt,ot)=>{if(!o)return;const at=Math.cos(-.2888),_t=Math.sin(-.2888),wt=W*.5,gt=tt*.5,kt=[[-wt,-gt],[wt,-gt],[wt,gt],[-wt,gt]].map(([L,yt])=>{const ut=Pt+L,It=mt+yt;return{x:e+ut*at+It*_t,z:n-ut*_t+It*at}}),X=kt.map(L=>L.x),it=kt.map(L=>L.z);o.addBuilding({minX:Math.min(...X),maxX:Math.max(...X),minZ:Math.min(...it),maxZ:Math.max(...it),roofY:s+ot,points:kt})},h=new j({color:16043883,roughness:.76}),d=new j({color:14264120,roughness:.78}),f=new j({color:16710119,roughness:.68}),u=new j({map:Li("tile"),color:12730636,roughness:.65}),g=new j({color:1976635,roughness:.3,metalness:.2}),x=new j({color:4531993,roughness:.75}),m={wallMat:h,ochreDarkMat:d,trimMat:f,roofMat:u,winMat:g,shutterMat:x,addZamekCollider:l},p=15.2,v=12.5;Zo(i,0,0,a,v,p,4.6,!0,m,{longBays:11,endBays:3});const _=16.5,P=v+3.2,E=p+2.4,C=new S(new k(_,E,P),h);C.position.set(0,E/2,0),i.add(C);const R=new S(new k(_+.4,7.4,P+.4),d);R.position.set(0,-1.5,0),i.add(R);for(const Pt of[1.6,5.2,10,14.5,E]){const mt=new S(new k(_+.5,.5,P+.5),f);mt.position.set(0,Pt,0),i.add(mt)}for(const Pt of[-1,1]){const mt=Pt*(P/2+.06);for(let W=0;W<4;W++){const tt=-_/2+.8+W*((_-1.6)/3),ot=new S(new k(.95,E,.35),d);ot.position.set(tt,E/2,mt),i.add(ot)}for(let W=-1;W<=1;W++){const tt=W*4.6;if(W===0){const at=new S(new k(2.4,3.8,.35),g);at.position.set(tt,1.9,mt),i.add(at)}else Ts(i,tt,3,mt,0,m,!1);Ts(i,tt,7.6,mt,0,m,!0),Ts(i,tt,12.2,mt,0,m,!1);const ot=new S(new k(1.7,2.2,.3),g);ot.position.set(tt,16,mt),i.add(ot)}}const y=Cn(_+.6,P+.6,4,!1,u);y.position.set(0,E,0),i.add(y);for(const Pt of[-1,1]){const mt=Ci(_-.4,3.7,f);mt.position.set(0,E,Pt*(P/2+.14)),Pt<0&&(mt.rotation.y=Math.PI),i.add(mt)}const w=c*.44,b=a*.36,I=v/2+w/2-1;for(const Pt of[-1,1]){const mt=Pt*b;Zo(i,mt,I,v,w,p-.6,3.8,!1,m,{longBays:7,endBays:3,addFrontPortal:!0,addAtticPanels:!0});const W=Ci(v-.4,3.5,f);W.position.set(mt,p+2.4,I+w/2+.12),i.add(W)}const D=c*.38,F=-(v/2+D/2-1);for(const Pt of[-1,1]){const mt=Pt*b;Zo(i,mt,F,v,D,p-1.2,3.8,!1,m,{longBays:6,endBays:3,addAtticPanels:!0});const W=Ci(v-.4,3.5,f);W.position.set(mt,p+1.8,F-D/2-.12),W.rotation.y=Math.PI,i.add(W)}const B=F-D/2+1.5,G=8;for(const Pt of[-1,1]){const mt=new S(new k(1.4,4.2+G,1.4),f);mt.position.set(Pt*4.5,(4.2-G)*.5,B),i.add(mt),l(Pt*4.5,B,1.4,1.4,4.2)}const K=b-v/2-5,O=(b-v/2+4.5)/2,rt=new S(new k(K,1.6+G,.7),f);rt.position.set(-O,(1.6-G)*.5,B),i.add(rt),l(-O,B,K,.7,1.6);const vt=rt.clone();vt.position.x=O,i.add(vt),l(O,B,K,.7,1.6);const zt=16;Zo(i,-a/2-zt/2+2,-2,zt,10.5,12.2,3.4,!0,m,{longBays:3,endBays:2})}function Ts(i,t,e,n,s,o,r=!1){const a=new le;a.position.set(t,e,n),a.rotation.y=s;const c=new S(new k(1.9,2.7,.18),o.trimMat);a.add(c);const l=new S(new k(1.35,2.25,.24),r?o.shutterMat:o.winMat);if(a.add(l),r){const h=new S(new k(2.2,.3,.34),o.trimMat);h.position.y=1.5,a.add(h)}i.add(a)}function Zo(i,t,e,n,s,o,r,a,c,l={}){var E;const{wallMat:h,ochreDarkMat:d,trimMat:f,roofMat:u}=c,g=l.addAtticPanels?o+3:o,x=new S(new k(n,g,s),h);x.position.set(t,g/2,e),i.add(x),(E=c.addZamekCollider)==null||E.call(c,t,e,n,s,g);const m=new S(new k(n+.4,7.4,s+.4),d);m.position.set(t,-1.5,e),i.add(m);for(const C of[2.3,6.4,10.6,o-.15,g-.15]){if(C>g)continue;const R=new S(new k(n+.5,.38,s+.5),f);R.position.set(t,C,e),i.add(R)}const p=Cn(n+.8,s+.8,r,a,u);p.position.set(t,g,e),i.add(p);const v=new S(new k(1.2,r+1.4,1.2),f);v.position.set(t+(a?n*.22:0),g+(r+1.4)/2,e+(a?0:s*.2)),i.add(v);const M=[4.3,8.5,12.6].filter(C=>C+1.5<=o),_=l.longBays||7;if(a){const C=(n-3.6)/_;for(let R=0;R<_;R++){const y=t-(_-1)*C/2+R*C;for(const w of[-1,1]){const b=e+w*(s/2+.05);M.forEach((I,D)=>Ts(i,y,I,b,0,c,D===1))}}}else{const C=(s-3.6)/_;for(let R=0;R<_;R++){const y=e-(_-1)*C/2+R*C;for(const w of[-1,1]){const b=t+w*(n/2+.05);M.forEach((I,D)=>Ts(i,b,I,y,Math.PI/2,c,D===1))}}}const P=l.endBays||3;if(!a){const C=(n-2.6)/P;for(const R of[-1,1]){const y=e+R*(s/2+.05);for(let w=0;w<=P;w++){const b=t-n/2+.65+w*((n-1.3)/P),I=new S(new k(.75,g-2.3,.26),d);I.position.set(b,2.3+(g-2.3)/2,y),i.add(I)}for(let w=0;w<P;w++){const b=t-(P-1)*C/2+w*C;if(M.forEach((I,D)=>Ts(i,b,I,y,0,c,D===1)),l.addAtticPanels){const I=new S(new k(2.2,2.1,.2),f);I.position.set(b,o+1.45,y),i.add(I)}}if(l.addFrontPortal&&R>0){const w=new S(new k(2.1,2.1,.28),c.winMat);w.position.set(t,1.05,y),i.add(w)}}}}function Cn(i,t,e,n,s){const o=i/2,r=t/2,a=new En;if(n){a.moveTo(-r,0),a.lineTo(r,0),a.lineTo(0,e),a.closePath();const l=new wi(a,{depth:i,bevelEnabled:!1});return l.rotateY(Math.PI/2),l.translate(-o,0,0),new S(l,s)}a.moveTo(-o,0),a.lineTo(o,0),a.lineTo(0,e),a.closePath();const c=new wi(a,{depth:t,bevelEnabled:!1});return c.translate(0,0,-r),new S(c,s)}function Ci(i,t,e){const n=i/2,s=new En;s.moveTo(-n,0),s.lineTo(n,0),s.lineTo(0,t),s.closePath();const o=new Qi(s);return new S(o,e)}function ax(i,t){const e=Math.max(22,Math.min(34,t.width*.88)),n=Math.max(30,Math.min(46,t.depth*.88)),s=e*.48,o=Math.max(s*.94,n*.46),r=new j({color:16446432,roughness:.78}),a=new j({color:14854203,roughness:.74}),c=new j({color:3883596,roughness:.48,metalness:.25}),l=new j({color:5397352,roughness:.45,metalness:.3}),h=new j({color:1976635,roughness:.35,metalness:.2}),d=new j({color:16436245,roughness:.25,metalness:.8});new j({color:16317180,roughness:.3});const f=.24,u=-Math.PI/2+f,g=Math.PI*2-f*2,x=new S(new Wt(s+.5,s+.7,7.4,24,1,!0,u,g),a);x.scale.set(1,1,o/s),x.position.set(0,-1.3,-n*.04),i.add(x);const m=new S(new Wt(s+.52,s+.52,.35,24,1,!1,u,g),a);m.scale.set(1,1,o/s),m.position.set(0,2.25,-n*.04),i.add(m);const p=14.5,v=new S(new Wt(s,s,p,24,1,!0,u,g),r);v.scale.set(1,1,o/s),v.position.set(0,2.4+p/2,-n*.04),i.add(v);const M=document.createElement("canvas");M.width=512,M.height=256;const _=M.getContext("2d");_.fillStyle="#e7d8c5",_.fillRect(0,0,512,256);const P=_.createLinearGradient(0,0,0,72);P.addColorStop(0,"#c29b70"),P.addColorStop(.5,"#9f7b65"),P.addColorStop(1,"#d8c3a5"),_.fillStyle=P,_.fillRect(0,0,512,72);for(let N=0;N<4;N++){const U=N*128;_.fillStyle="#b98374",_.fillRect(U+6,72,24,184),_.fillStyle="#d4af37",_.fillRect(U+4,72,28,12),_.fillStyle="#5c4033",_.fillRect(U+48,110,54,95)}const E=new Ze(M);E.wrapS=Xe,E.colorSpace=Se,E.repeat.set(3,1);const C=new j({map:E,roughness:.72,side:Ke}),R=new S(new Wt(s-.55,s-.55,p+2.4,24,1,!0,u,g),C);R.scale.set(1,1,o/s),R.position.set(0,(p+2.4)/2,-n*.04),i.add(R);const y=12;for(let N=0;N<y;N++){const U=N/y*Math.PI*2;if(N!==6){const Gt=Math.cos(U)*s,Lt=-n*.04+Math.sin(U)*o,Ct=new S(new k(1.15,p,.7),a);Ct.position.set(Gt,2.4+p/2,Lt),Ct.rotation.y=-U+Math.PI/2,i.add(Ct)}const V=U+Math.PI/y,et=Math.cos(V)*(s-.05),st=-n*.04+Math.sin(V)*(o-.05),lt=new S(new k(1.7,4.4,.4),h);lt.position.set(et,10.5,st),lt.rotation.y=-V+Math.PI/2,i.add(lt)}const w=new S(new Wt(s+.8,s+.4,1.2,24),a);w.scale.set(1,1,o/s),w.position.set(0,17.3,-n*.04),i.add(w);const b=s*.82,I=o*.82,D=new j({color:16446432,roughness:.75,side:be}),F=new S(new Wt(b,b,5.2,24,1,!0),D);F.scale.set(1,1,I/b),F.position.set(0,20.5,-n*.04),i.add(F);for(let N=0;N<10;N++){const U=N/10*Math.PI*2,V=Math.cos(U)*b,et=-n*.04+Math.sin(U)*I,st=new S(new k(1.5,3,.4),h);st.position.set(V,20.5,et),st.rotation.y=-U+Math.PI/2,i.add(st)}const B=new S(new Wt(b+.6,b+.2,.9,24),a);B.scale.set(1,1,I/b),B.position.set(0,23.3,-n*.04),i.add(B);const G=new le;G.position.set(0,23.6,-n*.04),G.scale.set(1,1.05,I/b);const K=new S(new De(b*.98,24,14,0,Math.PI*2,0,Math.PI*.5),c);G.add(K);const O=document.createElement("canvas");O.width=512,O.height=512;const rt=O.getContext("2d"),vt=rt.createRadialGradient(256,256,24,256,256,256);vt.addColorStop(0,"#fef3c7"),vt.addColorStop(.35,"#e6b87d"),vt.addColorStop(.7,"#9c6b4e"),vt.addColorStop(1,"#6b4c3b"),rt.fillStyle=vt,rt.fillRect(0,0,512,512),rt.strokeStyle="rgba(250, 204, 21, 0.45)",rt.lineWidth=6;for(let N=80;N<=230;N+=50)rt.beginPath(),rt.arc(256,256,N,0,Math.PI*2),rt.stroke();const zt=new Ze(O);zt.colorSpace=Se;const Pt=new j({map:zt,roughness:.7,side:Ke}),mt=new S(new De(b*.94,24,14,0,Math.PI*2,0,Math.PI*.5),Pt);G.add(mt);for(let N=0;N<12;N++){const U=N/12*Math.PI*2,V=new S(new Dn(b*.985,.22,6,16,Math.PI*.5),l);V.rotation.y=U,G.add(V)}i.add(G);const W=23.6+b*1.05,tt=new S(new Wt(2.7,2.9,1,12),a);tt.position.set(0,W-.3,-n*.04),i.add(tt);const ot=new S(new Wt(2.3,2.4,4.4,12),r);ot.position.set(0,W+2.2,-n*.04),i.add(ot);for(let N=0;N<6;N++){const U=N/6*Math.PI*2,V=new S(new k(.9,2.4,.3),h);V.position.set(Math.cos(U)*2.25,W+2.2,-n*.04+Math.sin(U)*2.25),V.rotation.y=-U+Math.PI/2,i.add(V)}const at=new S(new Wt(2.65,2.4,.55,12),a);at.position.set(0,W+4.4,-n*.04),i.add(at);const _t=gr(2.8,4.2,c);_t.position.set(0,W+4.3,-n*.04),i.add(_t);const wt=An(2.2,d);wt.position.set(0,W+8.5,-n*.04),i.add(wt);const gt=7.8,kt=32.5,X=-s*.96,it=o*.92,L=-n*.04,yt=()=>{const N=document.createElement("canvas");N.width=256,N.height=256;const U=N.getContext("2d");U.fillStyle="#e2a83b",U.fillRect(0,0,256,256),U.fillStyle="rgba(120, 72, 10, 0.28)";for(let et=16;et<256;et+=32)U.fillRect(0,et,256,3);U.fillStyle="rgba(255, 240, 195, 0.22)";for(let et=19;et<256;et+=32)U.fillRect(0,et,256,2);const V=new Ze(N);return V.wrapS=Xe,V.wrapT=Xe,V.repeat.set(1,2),V.colorSpace=Se,V},ut=()=>{const N=document.createElement("canvas");N.width=128,N.height=192;const U=N.getContext("2d");U.fillStyle="#2b2420",U.fillRect(0,0,128,192);const V=U.createLinearGradient(0,0,128,192);V.addColorStop(0,"#3e4756"),V.addColorStop(.5,"#272c35"),V.addColorStop(1,"#1e2229"),U.fillStyle=V,U.fillRect(8,8,112,176),U.fillStyle="#5c432d";for(let st=36;st<112;st+=28)U.fillRect(st,8,4,176);for(let st=38;st<176;st+=34)U.fillRect(8,st,112,4);const et=new Ze(N);return et.colorSpace=Se,et},It=()=>{const N=document.createElement("canvas");N.width=128,N.height=256;const U=N.getContext("2d");U.fillStyle="#52341e",U.fillRect(0,0,128,256),U.fillStyle="#3b2313";for(let et=16;et<128;et+=16)U.fillRect(et,0,2,256);U.fillRect(62,0,4,256),U.strokeStyle="rgba(30, 16, 8, 0.45)",U.lineWidth=4,U.beginPath(),U.moveTo(8,240),U.lineTo(60,140),U.moveTo(120,240),U.lineTo(68,140),U.stroke();const V=new Ze(N);return V.colorSpace=Se,V},Mt=()=>{const N=document.createElement("canvas");N.width=512,N.height=512;const U=N.getContext("2d"),V=256,et=256,st=U.createRadialGradient(V,et,30,V,et,248);st.addColorStop(0,"#eef4f8"),st.addColorStop(.75,"#d5e1eb"),st.addColorStop(1,"#bccbd8"),U.fillStyle=st,U.beginPath(),U.arc(V,et,248,0,Math.PI*2),U.fill(),U.strokeStyle="#1e293b",U.lineWidth=6,U.beginPath(),U.arc(V,et,238,0,Math.PI*2),U.stroke(),U.lineWidth=3,U.beginPath(),U.arc(V,et,214,0,Math.PI*2),U.stroke(),U.strokeStyle="#b48224",U.lineWidth=3,U.beginPath(),U.arc(V,et,138,0,Math.PI*2),U.stroke();for(let Lt=0;Lt<60;Lt++){const Ct=Lt/60*Math.PI*2,T=Lt%5===0;U.save(),U.translate(V,et),U.rotate(Ct),U.fillStyle="#0f172a",T?U.fillRect(-4,-236,8,22):U.fillRect(-1.5,-234,3,14),U.restore()}const lt=["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"];U.fillStyle="#0f172a",U.font="bold 36px Georgia, serif",U.textAlign="center",U.textBaseline="middle";for(let Lt=0;Lt<12;Lt++){const Ct=Lt/12*Math.PI*2;U.save(),U.translate(V,et),U.rotate(Ct),U.fillText(lt[Lt],0,-172),U.restore()}const Gt=new Ze(N);return Gt.colorSpace=Se,Gt},Bt=new j({map:yt(),roughness:.78}),Rt=new j({map:ut(),roughness:.42,metalness:.15}),z=new j({map:It(),roughness:.78}),A=new j({map:Mt(),roughness:.35}),q=(N,U,V,et,st,lt,Gt=!1,Lt=!0)=>{const Ct=et/2,T=Math.max(.4,st-Ct),H=.22;for(const Y of[-1,1]){const pt=new S(new k(.16,T,H),a);pt.position.set(N-.06,U+T/2,V+Y*(et/2+H/2-.02)),i.add(pt)}const J=new S(new k(.12,T,et),lt);J.position.set(N-.04,U+T/2,V),i.add(J);const $=new S(new Wt(Ct,Ct,.12,14,1,!1,0,Math.PI),lt);if($.rotation.z=Math.PI/2,$.position.set(N-.04,U+T,V),i.add($),Lt){const Y=new S(new Dn(Ct+.16,.14,6,14,Math.PI),a);Y.rotation.y=Math.PI/2,Y.position.set(N-.08,U+T,V),i.add(Y);const pt=new S(new k(.2,.42,.3),a);pt.position.set(N-.1,U+T+Ct+.16,V),i.add(pt)}if(Gt){const Y=new S(new k(.26,.24,et+.65),a);Y.position.set(N-.1,U-.12,V),i.add(Y)}};for(const N of[-1,1]){const U=X,V=L+N*it,et=U-gt/2,st=11.2,lt=new S(new k(gt+.12,st+5,gt+.12),Bt);lt.position.set(U,(st-5)/2,V),i.add(lt);const Gt=new S(new k(gt+.45,5.9,gt+.45),a);Gt.position.set(U,-2.05,V),i.add(Gt);const Lt=new S(new k(.14,2.5,1.55),z);Lt.position.set(et-.08,1.25,V),i.add(Lt);const Ct=new S(new k(.12,2.7,1.85),a);Ct.position.set(et-.05,1.35,V),i.add(Ct);const T=new S(new k(.14,.85,.9),Rt);T.position.set(et-.08,3.65,V),i.add(T);const H=new S(new k(.12,1.1,1.15),a);H.position.set(et-.05,3.65,V),i.add(H);const J=kt-st,$=new S(new k(gt,J,gt),r);$.position.set(U,st+J/2,V),i.add($);for(const _e of[-1,1])for(const Me of[-1,1]){const xe=new S(new k(1.05,J,1.05),a);xe.position.set(U+_e*(gt/2-.36),st+J/2,V+Me*(gt/2-.36)),i.add(xe)}for(const _e of[st,18.8,21.2,kt]){const Me=new S(new k(gt+.6,.75,gt+.6),a);Me.position.set(U,_e,V),i.add(Me)}q(et,12.9,V,1.9,3.4,Rt,!0,!0);const Y=25,pt=29.55,Tt=new j({color:988970,roughness:.35,metalness:.3});for(let _e=0;_e<4;_e++){const Me=_e*Math.PI/2,xe=new le;xe.position.set(U,0,V),xe.rotation.y=Me;const re=gt/2+.05,Ue=new S(new k(2.3,3.8,.3),Rt);Ue.position.set(0,Y,re),xe.add(Ue);const Oe=new S(new Wt(1.15,1.15,.3,16,1,!1,0,Math.PI),Rt);Oe.rotation.x=Math.PI/2,Oe.position.set(0,Y+1.9,re),xe.add(Oe);const Re=new S(new Dn(1.25,.15,8,16,Math.PI),a);Re.position.set(0,Y+1.9,re+.04),xe.add(Re);const Ee=new le;Ee.position.set(0,pt,re+.06);const On=new S(new Dn(1.26,.13,10,32),a);Ee.add(On);const Bs=new S(new Dn(1.14,.045,8,32),d);Bs.position.z=.03,Ee.add(Bs);const Ac=new S(new fr(1.14,32),A);Ac.position.z=.02,Ee.add(Ac);const xo=new le;xo.position.z=.05,xo.rotation.z=.85;const Cc=new S(new k(.085,.62,.03),Tt);Cc.position.y=.25,xo.add(Cc),Ee.add(xo);const _o=new le;_o.position.z=.065,_o.rotation.z=-.95;const Rc=new S(new k(.06,.88,.03),Tt);Rc.position.y=.36,_o.add(Rc),Ee.add(_o);const Mr=new S(new Wt(.08,.08,.06,12),d);Mr.rotation.x=Math.PI/2,Mr.position.z=.06,Ee.add(Mr);for(const Pc of[-1,1]){const Ic=new S(new k(1.35,.55,.28),a);Ic.position.set(Pc*2.55,pt-.05,re+.04),xe.add(Ic);const Lc=new S(new k(1.6,.24,.36),a);Lc.position.set(Pc*2.55,pt+.3,re+.06),xe.add(Lc)}xe.add(Ee),i.add(xe)}const bt=new S(new k(gt+.95,.65,gt+.95),a);bt.position.set(U,kt+.22,V),i.add(bt);const Et=new S(new k(gt+1.1,.2,gt+1.1),c);Et.position.set(U,kt+.62,V),i.add(Et);const Nt=gt*.66,Vt=2.2,Dt=kt+.72+Vt/2,jt=new S(new k(Nt,Vt,Nt),r);jt.position.set(U,Dt,V),i.add(jt);for(let _e=0;_e<4;_e++){const Me=_e*Math.PI/2,xe=new le;xe.position.set(U,Dt,V),xe.rotation.y=Me;const re=Nt/2+.04,Ue=new S(new Wt(.72,.72,.14,14,1,!1,0,Math.PI),Rt);Ue.rotation.x=Math.PI/2,Ue.position.set(0,-.35,re),xe.add(Ue);const Oe=new S(new Dn(.78,.11,6,14,Math.PI),a);Oe.position.set(0,-.35,re+.03),xe.add(Oe);for(const Re of[-1,1]){const Ee=new S(new k(.55,1.7,.28),a);Ee.position.set(Re*(Nt/2+.12),-.15,re-.12),Ee.rotation.z=Re*.22,xe.add(Ee)}i.add(xe)}const ne=new S(new k(Nt+.65,.42,Nt+.65),a);ne.position.set(U,kt+.72+Vt+.18,V),i.add(ne);const te=kt+.72+Vt+.39,de=new S(new k(Nt+.78,.14,Nt+.78),c);de.position.set(U,te,V),i.add(de);const Qt=(Nt+.68)*.71,qt=[new ft(Qt,0),new ft(Qt*.94,.16),new ft(Qt*.84,.52),new ft(Qt*.68,1.02),new ft(Qt*.44,1.48),new ft(Qt*.2,1.88),new ft(.05,2.35)],Ne=new S(new Ti(qt,4),c);Ne.rotation.y=Math.PI/4,Ne.position.set(U,te+.04,V),i.add(Ne);const pe=new S(new De(.24,10,10),d);pe.position.set(U,te+2.45,V),i.add(pe);const Ae=An(1.65,d);Ae.position.set(U,te+2.65,V),i.add(Ae)}const nt=it*2-gt,ht=3.2,ct=4.6,Ut=17,St=X+.2-5.6/2;if(nt>ht+1){const N=(nt-ht)/2;for(const Lt of[-1,1]){const Ct=L+Lt*(ht/2+N/2),T=new S(new k(5.6,Ut,N),r);T.position.set(X+.2,Ut/2,Ct),i.add(T);const H=new S(new k(5.85,6,N+.1),a);H.position.set(X+.2,-2,Ct),i.add(H)}const U=new S(new k(5.6,Ut-ct,ht),r);U.position.set(X+.2,ct+(Ut-ct)/2,L),i.add(U);const V=new S(new k(5.9,.45,nt+.2),a);V.position.set(X+.2,Ut-1,L),i.add(V);const et=new S(new k(6.15,.85,nt+.5),a);et.position.set(X+.2,Ut+.25,L),i.add(et);const st=nt/5;for(let Lt=0;Lt<=5;Lt++){const Ct=L-nt/2+Lt*st,T=Lt===0||Lt===5?.55:.72,H=Lt===0?.28:Lt===5?-.28:0,J=new S(new k(.32,Ut-.8,T),a);J.position.set(St-.14,(Ut-.8)/2,Ct+H),i.add(J);const $=new S(new k(.42,.55,T+.22),a);$.position.set(St-.16,Ut-1.45,Ct+H),i.add($)}const lt=new S(new k(.5,.6,ht+.8),a);lt.position.set(St-.15,ct+.2,L),i.add(lt);for(const Lt of[-1,1]){const Ct=new S(new k(.5,ct,.42),a);Ct.position.set(St-.15,ct/2,L+Lt*(ht/2+.18)),i.add(Ct)}const Gt=new S(new Dn(ht/2+.25,.18,6,16,Math.PI),a);Gt.rotation.y=Math.PI/2,Gt.position.set(St-.18,ct+.35,L),i.add(Gt);for(let Lt=0;Lt<5;Lt++){const Ct=L-nt/2+(Lt+.5)*st;if(Lt===0||Lt===4?q(St,0,Ct,2.35,5.2,z,!1,!0):(Lt===1||Lt===3)&&q(St,2.1,Ct,1.9,3.6,Rt,!0,!0),q(St,10.6,Ct,1.85,3.5,Rt,!0,!0),Lt>=1&&Lt<=3){const T=new S(new k(.1,2.35,2.3),a);T.position.set(St-.04,8.75,Ct),i.add(T);const H=new S(new k(.12,1.95,1.9),r);H.position.set(St-.06,8.75,Ct),i.add(H)}}}const Ot=s*.75,oe=14.5,At=o*.72,Xt=s*.95,ee=new j({color:12157812,roughness:.45}),ie=new j({color:8917815,roughness:.9}),Kt=new j({color:3875604,roughness:.75}),ge=new j({color:16317180,roughness:.55}),ae=new j({color:2696484,roughness:.6}),he=new S(new k(.6,oe,At),new j({color:16446432,roughness:.78}));he.position.set(Xt+Ot/2,oe/2,L),i.add(he);for(const N of[-1,1]){const U=new S(new k(Ot,oe,.6),r);U.position.set(Xt,oe/2,L+N*(At/2)),i.add(U)}const Q=new S(new ui(o*.58,4.8,4),c);Q.rotation.y=Math.PI/4,Q.position.set(Xt,16.9,L),i.add(Q);const Ht=document.createElement("canvas");Ht.width=256,Ht.height=256;const dt=Ht.getContext("2d");for(let N=0;N<4;N++)for(let U=0;U<4;U++)dt.fillStyle=(U+N)%2===0?"#f5ebe0":"#8c4a32",dt.fillRect(U*64,N*64,64,64);const xt=new Ze(Ht);xt.wrapS=Xe,xt.wrapT=Xe,xt.colorSpace=Se,xt.repeat.set(14,14);const Yt=new j({map:xt,roughness:.45}),Ft=new S(new Wt(s-.65,s-.65,.2,24),Yt);Ft.scale.set(1,1,o/s),Ft.position.set(0,.1,L),Ft.receiveShadow=!0,i.add(Ft);const $t=new S(new k(6.4,.2,ht+1.2),Yt);$t.position.set(X+.3,.1,L),i.add($t);const we=new S(new k(Ot,.2,At),Yt);we.position.set(Xt,.1,L),i.add(we);const Fe=new S(new k(s*2.1,.04,2.2),ie);Fe.position.set(s*.18,.22,L),i.add(Fe);for(let N=0;N<10;N++){const U=N/10*Math.PI*2;if(Math.abs(Math.sin(U))<.25)continue;const V=Math.cos(U)*(s-1),et=L+Math.sin(U)*(o-1),st=new S(new k(1.1,p,.9),ee);st.position.set(V,p/2,et),st.rotation.y=-U+Math.PI/2,i.add(st);const lt=new S(new k(1.35,.85,1.1),d);lt.position.set(V,p-.5,et),lt.rotation.y=-U+Math.PI/2,i.add(lt)}for(const N of[-1,1])for(let U=0;U<7;U++){const V=-s*.52+U*2.2,et=L+N*3.4,st=new S(new k(.65,.55,3.8),Kt);st.position.set(V,.45,et),i.add(st);const lt=new S(new k(.14,1.05,3.8),Kt);lt.position.set(V-.28,.72,et),i.add(lt)}const ve=new S(new Wt(1,.65,2.1,8),d);ve.position.set(s*.35,3.8,L-o*.42),i.add(ve);const Qe=new S(new k(6.2,.45,At*.72),ie);Qe.position.set(Xt+Ot*.15,.32,L),i.add(Qe);const nn=new S(new k(1.4,1.25,3.6),ge);nn.position.set(Xt+Ot*.25,1.15,L),i.add(nn);const zi=new S(new k(.9,1.8,1.1),d);zi.position.set(Xt+Ot*.32,2.3,L),i.add(zi);const Di=new S(new k(.5,9.2,4.8),d);Di.position.set(Xt+Ot*.43,6.2,L),i.add(Di);const Mn=new S(new k(.55,8.2,4),ae);Mn.position.set(Xt+Ot*.42,6.2,L),i.add(Mn);for(const N of[-1,1]){const U=new S(new Wt(.35,.45,2.6,8),ge);U.position.set(Xt+Ot*.36,3.2,L+N*3),i.add(U)}const Jn=new rr(16770229,2.2,42,1.2);Jn.position.set(0,12,L),i.add(Jn);const Ui=new rr(16772565,2.4,28,1.2);Ui.position.set(Xt,7.5,L),i.add(Ui)}function gr(i,t,e){const n=[new ft(i,0),new ft(i*.95,t*.22),new ft(i*.52,t*.5),new ft(i*.62,t*.68),new ft(i*.18,t*.92),new ft(.02,t)],s=new Ti(n,12);return new S(s,e)}function An(i,t){const e=new le,n=new S(new k(.16,i,.16),t);n.position.y=i/2,e.add(n);const s=new S(new k(i*.55,.16,.16),t);return s.position.y=i*.72,e.add(s),e}function cx(i,t){const e=Math.max(22,Math.min(38,t.width)),n=Math.max(11,Math.min(16,t.depth)),s=new j({color:16707722,roughness:.8}),o=new j({color:8138002,roughness:.72}),r=new j({color:4674921,roughness:.5,metalness:.4}),a=new S(new k(e,8.5,n),s);a.position.set(0,4.25,0),i.add(a);const c=new S(new k(e+1.5,2.8,n+1.5),o);c.position.set(0,9.9,0),i.add(c);const l=new S(new k(e*.36,11,n+1),s);l.position.set(0,5.5,0),i.add(l);const h=new S(new k(e+8,.35,5),r);h.position.set(0,3.6,n/2+2.5),i.add(h)}function lx(i,t){i.rotation.y=Math.PI/2;const e=Math.max(5.2,Math.min(7.2,t.width)),n=Math.max(6.8,Math.min(9.5,t.depth)),s=3.8,o=2.6,r=new j({color:15982491,roughness:.78}),a=new j({color:16317180,roughness:.7}),c=new j({color:8138002,roughness:.85}),l=new j({color:3883596,roughness:.55,metalness:.2}),h=new j({color:3875604,roughness:.75}),d=new j({color:1976635,roughness:.3,metalness:.25}),f=new j({color:6583435,roughness:.85}),u=new S(new k(e+.16,.45,n+.16),c);u.position.set(0,.225,0),i.add(u);const g=new S(new k(e,s,n),r);g.position.set(0,s/2,0),i.add(g);for(const G of[-1,1])for(const K of[-1,1]){const O=new S(new k(.45,s,.45),a);O.position.set(G*(e/2-.18),s/2,K*(n/2-.18)),i.add(O)}const x=new S(new k(e+.3,.28,n+.3),a);x.position.set(0,s,0),i.add(x);const m=Cn(e+.45,n+.4,o,!1,l);m.position.set(0,s+.1,0),i.add(m);for(const G of[-1,1]){const K=Ci(e-.15,o-.15,r);K.position.set(0,s+.1,G*(n/2+.04)),G<0&&(K.rotation.y=Math.PI),i.add(K)}const p=n/2+.05,v=new S(new k(2.2,2.9,.16),a);v.position.set(0,1.45,p),i.add(v);const M=new S(new k(1.65,2.5,.22),h);M.position.set(0,1.25,p+.02),i.add(M);const _=new S(new Wt(.55,.55,.14,16),a);_.rotation.x=Math.PI/2,_.position.set(0,s+1.05,p+.02),i.add(_);const P=new S(new Wt(.42,.42,.18,16),d);P.rotation.x=Math.PI/2,P.position.set(0,s+1.05,p+.03),i.add(P);for(const G of[-1,1]){const K=new S(new k(.16,.9,.75),a);K.position.set(G*(e/2+.03),2.1,0),i.add(K);const O=new S(new k(.2,.7,.55),d);O.position.set(G*(e/2+.04),2.1,0),i.add(O)}const E=n*.18,C=s+o-.3,R=new S(new k(1.35,.7,1.35),h);R.position.set(0,C,E),i.add(R);for(const G of[-.5,.5])for(const K of[-.5,.5]){const O=new S(new k(.18,1.5,.18),h);O.position.set(G,C+1.1,E+K),i.add(O)}const y=new S(new ui(.28,.42,10),f);y.position.set(0,C+1.2,E),i.add(y);const w=gr(.88,1.8,l);w.position.set(0,C+1.85,E),i.add(w);const b=An(.85,h);b.position.set(0,C+3.65,E),i.add(b);const I=e*.32,D=n/2+.95,F=new S(new k(.75,1.4,.75),f);F.position.set(I,.7,D),i.add(F);const B=An(1.35,h);B.position.set(I,1.4,D),i.add(B)}function Os(i,t,e){const n=Math.sin(i),s=Math.cos(i);return n*t+s*e<0?i+Math.PI:i}function hx(i,t){const e=He(15.8894901,49.0947286),n=He(15.8901323,49.0946135),s=n.x-e.x,o=n.z-e.z,r=Math.hypot(s,o),a=14.5,c=14.4,l=3.8,h=(e.x+n.x)/2,d=(e.z+n.z)/2,f=-o/r,u=s/r,g=h+f*(a/2-.4),x=d+u*(a/2-.4),m=new le;m.position.set(g-t.centerX,0,x-t.centerZ),m.rotation.y=Math.atan2(-o,s);const p=new j({color:15985616,roughness:.78}),v=new j({color:16710888,roughness:.7}),M=new j({map:Li("tile"),color:12131356,roughness:.58}),_=new j({color:3359061,roughness:.45,metalness:.4}),P=new j({color:1976635,roughness:.3,metalness:.25}),E=new j({color:10105874,roughness:.7}),C=new S(new k(r,c,a),p);C.position.set(0,c/2,0),m.add(C);for(const tt of[.8,4.1,4.7,9.5,c]){const ot=new S(new k(r+.5,.32,a+.5),v);ot.position.set(0,tt,0),m.add(ot)}const R=Cn(r-8,a+.6,l,!0,M);R.position.set(0,c,0),m.add(R);const y=11.5,w=22.5;for(const tt of[-1,1]){const ot=tt*(r/2-y/2),at=a/2+w/2-1,_t=new S(new k(y,c-.4,w),p);_t.position.set(ot,(c-.4)/2,at),m.add(_t);const wt=Cn(y+.6,w+.6,l-.4,!1,M);wt.position.set(ot,c-.4,at),m.add(wt);for(let gt=-1;gt<=1;gt++)for(const kt of[2.4,7.1,11.8])for(const X of[-1,1]){const it=new S(new k(.2,2.2,1.1),P);it.position.set(ot+X*(y/2+.05),kt,at+gt*4.2),m.add(it)}}const b=10.5,I=a+1.8,D=c+.8;for(const tt of[-1,1]){const ot=tt*(r/2-b/2),at=new S(new k(b,D,I),p);at.position.set(ot,D/2,0),m.add(at);const _t=new S(new k(b+.5,.5,I+.5),v);_t.position.set(ot,D,0),m.add(_t);const wt=new S(new De(b*.48,16,12,0,Math.PI*2,0,Math.PI*.5),M);wt.scale.set(1,.95,I/b),wt.position.set(ot,D+.1,0),m.add(wt);for(const kt of[-1,1]){const X=new S(new k(b*.58,2.4,.5),v);X.position.set(ot,D+1.2,kt*(I/2-.1)),m.add(X);const it=Ci(b*.62,1.5,v);it.position.set(ot,D+2.4,kt*(I/2+.16)),kt<0&&(it.rotation.y=Math.PI),m.add(it);const L=new S(new Wt(.55,.55,.6,14),P);L.rotation.x=Math.PI/2,L.position.set(ot,D+1.35,kt*(I/2-.05)),m.add(L)}const gt=new S(new k(2.6,2.2,2.6),_);gt.position.set(ot,D+b*.48+.8,0),m.add(gt)}const F=8.4,B=a+1.4,G=new S(new k(F,c+.4,B),p);G.position.set(0,(c+.4)/2,0),m.add(G);for(const tt of[-1,1]){const ot=tt*(B/2+.05),at=tt===-1;for(const kt of[-1.6,1.6]){if(at){const X=new S(new k(1.7,3.3,.28),E);X.position.set(kt,1.65,ot),m.add(X)}else{const X=new S(new k(1.4,2.3,.24),P);X.position.set(kt,2.4,ot),m.add(X)}for(const X of[7.1,11.8]){const it=new S(new k(1.4,2.5,.24),P);it.position.set(kt,X,ot),m.add(it)}}const _t=new S(new k(4.8,2.4,.5),v);_t.position.set(0,c+1.4,tt*(B/2-.1)),m.add(_t);const wt=new S(new Wt(1.8,1.8,.5,16,1,!1,0,Math.PI),M);wt.rotation.z=Math.PI/2,wt.rotation.y=Math.PI/2,wt.position.set(0,c+2.6,tt*(B/2-.1)),m.add(wt);const gt=new S(new Wt(.65,.65,.6,14),P);gt.rotation.x=Math.PI/2,gt.position.set(0,c+1.6,tt*(B/2-.05)),m.add(gt)}const K=[2.4,7.1,11.8],O=[];O.push(-r/2+b*.28,-r/2+b*.72);const rt=F/2+1.2,zt=(r/2-b-1.2-rt)/4;for(let tt=0;tt<5;tt++)O.push(-(rt+tt*zt)),O.push(rt+tt*zt);O.push(r/2-b*.72,r/2-b*.28);for(const tt of O){const at=(Math.abs(tt)>r/2-b?I:a)/2+.05;for(const _t of[-1,1])for(let wt=0;wt<K.length;wt++){const gt=K[wt],kt=new S(new k(1.45,2.75,.16),v);kt.position.set(tt,gt,_t*at),m.add(kt);const X=new S(new k(1.05,2.3,.22),P);if(X.position.set(tt,gt,_t*(at+.02)),m.add(X),wt===1){const it=Ci(1.65,.55,v);it.position.set(tt,gt+1.45,_t*(at+.1)),_t<0&&(it.rotation.y=Math.PI),m.add(it)}}}const Pt=new j({color:6045747,roughness:.9}),mt=new j({color:2255658,roughness:.88}),W=new j({color:12131356,roughness:.65});for(const tt of[-3.5,4.5]){const ot=r/2+6.5,at=new S(new Wt(.32,.45,5.5,8),Pt);at.position.set(ot,2.75,tt),m.add(at);const _t=new S(new Xn(4.2,1),mt);_t.position.set(ot,8.2,tt),m.add(_t)}for(const tt of[r/2+12,r/2+16]){const ot=new S(new k(2.1,.55,.7),W);ot.position.set(tt,.45,-a/2-1.5),m.add(ot)}i.add(m)}function dx(i,t){const e=Math.max(6.5,Math.min(9,t.width)),n=Math.max(9,Math.min(13,t.depth)),s=4.8,o=3.2,r=new j({color:16048285,roughness:.78}),a=new j({color:16317180,roughness:.7}),c=new j({map:Li("tile"),color:12730636,roughness:.65}),l=new j({color:4531993,roughness:.75}),h=new j({color:1976635,roughness:.3}),d=new S(new k(e,s,n),r);d.position.set(0,s/2,0),i.add(d);for(const v of[-1,1])for(const M of[-1,1]){const _=new S(new k(.6,s,.6),a);_.position.set(v*(e/2-.2),s/2,M*(n/2-.2)),i.add(_)}const f=new S(new k(e+.4,.35,n+.4),a);f.position.set(0,s,0),i.add(f);const u=Cn(e+.5,n+.4,o,!1,c);u.position.set(0,s+.1,0),i.add(u);for(const v of[-1,1]){const M=Ci(e-.1,o-.1,r);M.position.set(0,s+.1,v*(n/2+.05)),v<0&&(M.rotation.y=Math.PI),i.add(M)}const g=n/2+.08,x=new S(new k(1.7,2.9,.2),l);x.position.set(0,1.45,g),i.add(x);const m=new S(new Wt(.45,.45,.2,14),h);m.rotation.x=Math.PI/2,m.position.set(0,s+1.2,g),i.add(m);const p=An(.9,a);p.position.set(0,s+o+.1,g-.1),i.add(p)}function ux(i,t){const e=Math.max(4.8,Math.min(6.4,t.width)),n=Math.max(5.8,Math.min(7.8,t.depth)),s=3.6,o=2.2,r=new j({color:15850908,roughness:.78}),a=new j({color:16317180,roughness:.7}),c=new j({map:Li("tile"),color:12131356,roughness:.65}),l=new j({color:3875604,roughness:.75}),h=new j({color:1976635,roughness:.3}),d=new j({color:6583435,roughness:.85}),f=new S(new k(e,s,n),r);f.position.set(0,s/2,0),i.add(f);const u=new S(new k(e+.35,.28,n+.35),a);u.position.set(0,s,0),i.add(u);const g=Cn(e+.4,n+.4,o,!1,c);g.position.set(0,s+.1,0),i.add(g);const x=2.1,m=2.8,p=n/2-x/2-.2,v=new S(new k(x,m,x),r);v.position.set(0,s+m/2+.4,p),i.add(v);const M=new S(new ui(x*.78,1.8,4),c);M.rotation.y=Math.PI/4,M.position.set(0,s+m+1.3,p),i.add(M);const _=An(.85,l);_.position.set(0,s+m+2.2,p),i.add(_);const P=new S(new k(.65,1,.2),h);P.position.set(0,s+m*.65+.4,p+x/2+.02),i.add(P);const E=new S(new k(1.4,2.3,.2),l);E.position.set(0,1.15,n/2+.05),i.add(E);const C=new S(new k(.7,1.3,.7),d);C.position.set(e*.35,.65,n/2+1.1),i.add(C);const R=An(1.4,d);R.position.set(e*.35,1.3,n/2+1.1),i.add(R)}function fx(i,t){const e=Math.max(2.6,Math.min(3.8,Math.max(t.width,t.depth)*.48)),n=3.4,s=new j({color:15983273,roughness:.78}),o=new j({map:Li("tile"),color:12730636,roughness:.62}),r=new j({color:3883596,roughness:.5,metalness:.25}),a=new j({color:3875604,roughness:.75}),c=new S(new Wt(e,e,n,6),s);c.position.set(0,n/2,0),i.add(c);const l=new S(new ui(e+.35,2.8,6),o);l.position.set(0,n+1.4,0),i.add(l);const h=new S(new Wt(.65,.7,1.8,6),r);h.position.set(0,n+3.1,0),i.add(h);const d=gr(.8,1.5,r);d.position.set(0,n+4,0),i.add(d);const f=An(.8,a);f.position.set(0,n+5.5,0),i.add(f)}function px(i,t,e){const n=e?e.length*.96:Math.max(18,Math.min(26,Math.max(t.width,t.depth)*.95)),s=e?e.thickness*.92:Math.max(6.5,Math.min(9.5,Math.min(t.width,t.depth))),o=3.8,r=new le;r.rotation.y=e?Os(e.angle,-1,0):-Math.PI/2;const a=new j({color:10139864,roughness:.72}),c=new j({color:4674921,roughness:.45,metalness:.35}),l=new j({color:1981066,roughness:.5}),h=new j({color:13358561,roughness:.4,metalness:.5}),d=new j({color:3718648,roughness:.15,metalness:.2,transparent:!0,opacity:.55}),f=new j({color:1976635,roughness:.5,metalness:.4}),u=new j({color:14862986,roughness:.9}),g=new j({color:4145994,roughness:.92}),x=new j({color:15680580,emissive:15680580,emissiveIntensity:.8}),m=new S(new k(n,o,s),a);m.position.set(0,o/2,0),r.add(m);const p=new S(new k(n+1.4,.35,s+2.2),c);p.position.set(0,o+.55,.4),p.rotation.x=.09,r.add(p);const v=new S(new k(n*.65,.65,.25),l);v.position.set(-n*.12,o-.15,s/2+.85),r.add(v);for(let b=-2;b<=2;b++){const I=b*(n*.18),D=new S(new k(3,2.5,.16),h);D.position.set(I,1.45,s/2+.05),r.add(D);const F=new S(new k(2.65,2.2,.2),d);F.position.set(I,1.45,s/2+.06),r.add(F)}const M=new S(new k(n+12,.12,6.5),u);M.position.set(0,.06,s/2+3.25),r.add(M);const _=new S(new k(n+16,.08,8.5),g);_.position.set(0,.04,s/2+10.75),r.add(_);const P=new S(new k(n+10,.12,4.2),u);P.position.set(0,.06,s/2+17.1),r.add(P);const E=(b,I,D=0)=>{const F=new le;F.position.set(b,0,I),F.rotation.y=D;const B=new S(new k(6.8,.14,2.1),f);B.position.set(0,2.55,0),B.rotation.x=.08,F.add(B);const G=new S(new k(6.5,2.35,.08),d);G.position.set(0,1.25,-.85),F.add(G);for(const K of[-3.1,0,3.1]){const O=new S(new k(.12,2.55,.12),f);O.position.set(K,1.27,-.85),F.add(O)}r.add(F)};E(-2,s/2+3.2,0),E(-1.5,s/2+16.5,Math.PI);const C=n/2+2.8,R=s/2+2.2;for(const b of[-.6,.6]){const I=new S(new k(.12,3.1,.12),f);I.position.set(C+b,1.55,R),r.add(I)}const y=new S(new k(1.7,.45,.18),f);y.position.set(C,2.85,R),r.add(y);const w=new S(new k(1.45,.28,.2),x);w.position.set(C,2.85,R),r.add(w);for(let b=0;b<3;b++){const I=new S(new Wt(.85,.85,2.1,12),h);I.rotation.z=Math.PI/2,I.position.set(n/2+4.8+b*2.2,.85,.5),r.add(I)}i.add(r)}function mx(i,t,e){const n=e?e.thickness*.94:Math.max(12,Math.min(18,t.width*.92)),s=e?e.length*.94:Math.max(9.5,Math.min(13,t.depth*.92));e&&(i.rotation.y=Os(e.angle,0,1)+Math.PI/2);const o=new j({color:14604232,roughness:.82}),r=new j({color:7893356,roughness:.9}),a=new j({color:3875604,roughness:.8}),c=3.2,l=14.5,h=-n/2+c/2,d=new S(new k(c,l,c),o);d.position.set(h,l/2,-s/2+c/2),i.add(d);const f=new S(new k(c+.5,.35,c+.5),r);f.position.set(h,l+.17,-s/2+c/2),i.add(f);const u=new S(new Wt(.45,.3,.5,10),r);u.position.set(h,l+.6,-s/2+c/2),i.add(u);for(const g of[3.5,6.5,9.5,12.2]){const x=new S(new k(1.7,1.8,.16),a);x.position.set(h,g,-s/2-.05),i.add(x)}}function gx(i,t,e){const n=e?e.length*.96:Math.max(24,Math.min(34,Math.max(t.width,t.depth)*.92)),s=e?e.thickness*.92:Math.max(10,Math.min(14,Math.min(t.width,t.depth)));e&&(i.rotation.y=Os(e.angle,-.5,.86));const o=new j({color:14870768,roughness:.78}),r=new j({color:4674921,roughness:.45,metalness:.35}),a=new j({color:14427686,roughness:.55}),c=new j({color:1976635,roughness:.4,metalness:.25}),l=new j({color:16317180,roughness:.5}),h=new j({color:988970,roughness:.2,metalness:.3}),d=n*.56,f=6.2,u=n*.22,g=new S(new k(d,f,s),o);g.position.set(u,f/2,0),i.add(g);const x=Cn(d+.8,s+1,2.8,!0,r);x.position.set(u,f,0),i.add(x);const m=s/2+.08,p=new S(new k(d-.6,.55,.45),a);p.position.set(u,4.65,m+.1),i.add(p);const v=(d-2.2)/3;for(let I=0;I<3;I++){const D=u-v+I*v,F=new S(new k(v-.85,4.35,.2),c);F.position.set(D,2.18,m),i.add(F);const B=new S(new k(v-.85,.52,.24),l);B.position.set(D,1.05,m),i.add(B);const G=new S(new k(v-.85,.22,.24),a);G.position.set(D,.11,m),i.add(G)}const M=n*.44,_=4.9,P=-n*.28,E=new S(new k(M,_,s*.9),o);E.position.set(P,_/2,0),i.add(E);const C=Cn(M+.8,s*.9+1.2,2,!0,r);C.position.set(P,_,0),i.add(C);const R=s*.9/2+.06,y=new S(new k(M*.78,.75,.18),h);y.position.set(P,2.1,R),i.add(y);const w=new S(new k(M*.72,.7,.18),h);w.position.set(P,4.3,R),i.add(w);for(const I of[-M*.42,-M*.05]){const D=new S(new Wt(.1,.1,3.6,8),a);D.position.set(P+I,1.8,R+.45),i.add(D)}const b=new S(new k(2.6,3.2,s*.65),a);b.position.set(u+d/2+1.2,1.6,0),i.add(b)}function xx(i,t,e){const n=e?e.length*.96:Math.max(24,Math.min(36,t.width*.92)),s=e?Math.min(20,e.thickness*.92):16;e&&(i.rotation.y=Os(e.angle,0,1));const o=new j({color:6043690,roughness:.78}),r=new j({color:4531993,roughness:.85}),a=new j({color:12761766,roughness:.88}),c=new j({color:1976635,roughness:.25,metalness:.35}),l=new j({color:3878703,roughness:.5,metalness:.2}),h=new j({color:16317180,roughness:.55}),d=n*.92,f=11.2,u=-n*.04,g=s/2+.12,x=d*.58,m=new S(new k(x,3.25,.22),o);m.position.set(u-d*.14,1.625,g),i.add(m);const p=d*.44,v=u-d*.2,M=new S(new k(p,.75,2.2),a);M.position.set(v,.375,g+1.15),i.add(M);const _=new S(new k(p+.2,.14,2.35),r);_.position.set(v,2.85,g+1.15),i.add(_);for(const F of[-p*.45,-p*.15,p*.15,p*.45]){const B=new S(new k(.12,2.1,.12),r);B.position.set(v+F,1.8,g+2.15),i.add(B)}const P=u+d*.28,E=d*.28,C=new S(new k(E,3,.18),c);C.position.set(P,1.5,g),i.add(C);for(const F of[-E*.48,-E*.16,E*.16,E*.48]){const B=new S(new k(.09,3.05,.24),l);B.position.set(P+F,1.52,g+.02),i.add(B)}for(let F=0;F<3;F++){const B=new S(new k(E*.9,.18,.45),a);B.position.set(P,.09+F*.16,g+1.2-F*.38),i.add(B)}const R=document.createElement("canvas");R.width=512,R.height=128;const y=R.getContext("2d");y.fillStyle="#f8fafc",y.fillRect(0,0,512,128),y.strokeStyle="#cbd5e1",y.lineWidth=6,y.strokeRect(4,4,504,120),y.fillStyle="#1e293b",y.font="bold 54px sans-serif",y.textAlign="center",y.textBaseline="middle",y.fillText("HOTEL OPERA",256,68);const w=new Ze(R);w.colorSpace=Se;const b=new j({map:w,roughness:.45}),I=new S(new k(E*1.06,.95,.3),[h,h,h,h,b,h]);I.position.set(P,3.55,g+.25),i.add(I);const D=9;for(let F=0;F<D;F++){const B=u-d*.44+F/(D-1)*(d*.88),G=new S(new k(.18,.55,.22),a);G.position.set(B,f-.35,g+.06),i.add(G)}}function _x(i,t,e){const n=e?e.thickness*.92:Math.max(20,Math.min(34,t.width*.92)),s=e?e.length:Math.max(24,Math.min(40,t.depth)),o=8.6;e&&(i.rotation.y=Os(e.angle,0,1)+Math.PI/2);const r=new le;r.position.set(0,0,s/2+.35),i.add(r);const a=new j({color:14860397,roughness:.75}),c=new j({color:6044206,roughness:.85}),l=new j({color:15047237,roughness:.72}),h=new j({color:15357964,roughness:.5}),d=new j({color:14870768,roughness:.8}),f=new j({color:1976635,roughness:.25,metalness:.3}),u=new S(new k(n*.92,2.5,.25),f);u.position.set(0,1.75,-.25),r.add(u);const g=new S(new k(n,1,.45),d);g.position.set(0,.5,1.2),r.add(g);const x=new S(new k(n,o-3.6,.4),c);x.position.set(0,3.6+(o-3.6)/2,.05),r.add(x);const m=6,p=n/m;for(let v=0;v<m;v++){const M=-n/2+p*(v+.5),_=new S(new k(p*.72,o-3.7,.38),a);_.position.set(M-p*.1,3.6+(o-3.7)/2,.35),r.add(_);const P=new S(new k(p*.2,3.2,.25),f);P.position.set(M+p*.36,6.4,.25),r.add(P);const E=new S(new k(.55,3.6,.55),l);E.position.set(M-p*.38,1.8,.25),r.add(E);const C=new S(new k(1.1,.65,.18),h);C.position.set(M,3.2,.28),r.add(C)}}function vx(i,t){const e=Math.max(16,Math.min(24,t.width*.92)),n=Math.max(12,Math.min(18,t.depth*.92)),s=9.2,o=new j({color:15448405,roughness:.76}),r=new j({color:16710119,roughness:.7}),a=new j({map:Li("tile"),color:12076328,roughness:.65}),c=new j({color:1976635,roughness:.3}),l=new S(new k(e,s,n),o);l.position.set(0,s/2,0),i.add(l);const h=new S(new k(e+.5,.45,n+.5),r);h.position.set(0,s,0),i.add(h);const d=Cn(e+.6,n+.6,3.2,!0,a);d.position.set(0,s,0),i.add(d);const f=new S(new De(3.2,14,10,0,Math.PI*2,0,Math.PI*.5),a);f.position.set(0,s+1.8,0),i.add(f);for(let u=-2;u<=2;u++)for(const g of[2.6,6.4])for(const x of[-1,1]){const m=new S(new k(1.4,2.2,.2),c);m.position.set(u*(e*.17),g,x*(n/2+.05)),i.add(m)}}function Mx(i,t){const e=Math.max(5.8,Math.min(8.2,t.width)),n=Math.max(6.8,Math.min(9.5,t.depth)),s=4.6,o=2.8,r=new j({color:16117468,roughness:.78}),a=new j({color:16317180,roughness:.72}),c=new j({map:Li("tile"),color:12076328,roughness:.65}),l=new j({color:3883596,roughness:.48,metalness:.3}),h=new j({color:3875604,roughness:.78}),d=new j({color:9741240,roughness:.85}),f=n*.65,u=new S(new k(e,s,f),r);u.position.set(0,s/2,-n*.15),i.add(u);const g=new S(new k(e+.35,.25,f+.35),c);g.position.set(0,s,-n*.15),i.add(g);const x=Cn(e+.4,f+.4,o,!1,c);x.position.set(0,s+.1,-n*.15),i.add(x);const m=-n*.15+f/2,p=Ci(e-.1,o+.4,r);p.position.set(0,s+.1,m+.05),i.add(p);const v=An(.9,d);v.position.set(0,s+o+.45,m),i.add(v);const M=e*.34,_=3.5,P=m+M*.72,E=new S(new Wt(M,M,_,18),a);E.position.set(0,_/2,P),i.add(E);const C=new S(new ui(M+.3,1.8,18),c);C.position.set(0,_+.9,P),i.add(C);const R=new S(new k(1.7,2.35,.25),d);R.position.set(0,1.18,P+M-.02),i.add(R);const y=new S(new k(1.35,2.1,.28),h);y.position.set(0,1.05,P+M),i.add(y);const w=_+1.3,b=new S(new Wt(.62,.68,1,6),l);b.position.set(0,w+.5,P),i.add(b);const I=new S(new Wt(.58,.62,1.1,6),l);I.position.set(0,w+1.55,P),i.add(I);const D=gr(.7,1.4,l);D.position.set(0,w+2.1,P),i.add(D);const F=An(.75,l);F.position.set(0,w+3.5,P),i.add(F);for(let K=0;K<4;K++){const O=new S(new k(2.6,.16,.42),d);O.position.set(0,.08+(3-K)*.14,P+M+.4+K*.4),i.add(O)}const B=new S(new k(.55,1.1,.55),d);B.position.set(-M-.7,.55,P+.3),i.add(B);const G=An(1.25,h);G.position.set(-M-.7,1.1,P+.3),i.add(G)}function wx(i,t,e){const n=e?e.thickness*.98:Math.max(10,Math.min(14,t.width*.94)),s=e?e.length:Math.max(8,Math.min(12,t.depth*.94)),o=Math.min(10.5,s*.95),r=6.2,a=2.8;e&&(i.rotation.y=Os(e.angle+Math.PI/2,0,-1));const c=(s-o)/2+.35,l=new le;l.position.set(0,0,c),i.add(l);const h=new j({color:11896139,roughness:.8}),d=new j({color:15857145,roughness:.65}),f=new j({color:4531993,roughness:.68}),u=new j({color:3875604,roughness:.7}),g=new j({color:1976635,roughness:.25,metalness:.25}),x=new j({color:3359061,roughness:.2,metalness:.35}),m=new S(new k(n,r,o),h);m.position.set(0,r/2,0),l.add(m);const p=Cn(n+.4,o+.5,a,!0,f);p.position.set(0,r,0),l.add(p);for(let C=0;C<4;C++){const R=-n*.32+C*(n*.21),y=new S(new k(.95,.18,1.15),x);y.position.set(R,r+a*.52,o*.24),y.rotation.x=.52,l.add(y)}const v=o/2+.04,M=new S(new k(n*.48,2.75,.16),d);M.position.set(-n*.16,1.38,v),l.add(M);const _=new S(new k(n*.26,2.1,.2),u);_.position.set(-n*.24,1.05,v+.02),l.add(_);const P=new S(new k(n*.12,2.3,.2),g);P.position.set(-n*.02,1.15,v+.02),l.add(P);const E=(C,R,y,w)=>{const b=new S(new k(y+.35,w+.35,.14),d);b.position.set(C,R,v),l.add(b);const I=new S(new k(y,w,.18),g);I.position.set(C,R,v+.02),l.add(I)};E(n*.26,1.55,n*.22,1.45),E(-n*.26,4.35,n*.24,1.5),E(-n*.02,4.35,n*.09,1.45),E(n*.26,4.35,n*.22,1.45)}function yx(i,t){const n=[[15.883091,49.100311],[15.883006,49.100219],[15.882948,49.100165],[15.88289,49.100099],[15.882838,49.100033],[15.882809,49.100011],[15.882767,49.099994],[15.882718,49.100006],[15.882683,49.100044],[15.882663,49.100125],[15.882644,49.100203],[15.882611,49.100303],[15.882587,49.100389],[15.882577,49.100451],[15.882573,49.10048],[15.882581,49.100505],[15.882617,49.100518],[15.882693,49.100521],[15.882746,49.100508],[15.88284,49.100464],[15.882914,49.100415],[15.882985,49.100354],[15.883027,49.100327]].map(([P,E])=>He(P,E)),s=He(lo.ebott.lon,lo.ebott.lat),o=t.getSurfaceHeight(s.x,s.z),r=new le;r.position.set(s.x,o,s.z);const a=n.map(P=>({x:P.x-s.x,z:P.z-s.z})),c=5.8,l=[{scale:.88,h:.12},{scale:.72,h:c*.28},{scale:.54,h:c*.58},{scale:.34,h:c*.84},{scale:.15,h:c}],h=[],d=[],f=a.length,u=[];for(let P=0;P<l.length;P++){const E=l[P],C=P/(l.length-1),R=[];for(const y of a){const w=y.x*E.scale,b=y.z*E.scale,D=(t.getSurfaceHeight(s.x+w,s.z+b)-o)*(1-C)+E.h;h.push(w,D,b),R.push(D)}u.push(R)}for(let P=0;P<l.length-1;P++){const E=P*f,C=(P+1)*f;for(let R=0;R<f;R++){const y=(R+1)%f;d.push(E+R,E+y,C+R),d.push(E+y,C+y,C+R)}}const g=new Te;g.setAttribute("position",new se(h,3)),g.setIndex(d),g.computeVertexNormals();const x=new j({color:3046706,roughness:.92,side:be,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),m=new S(g,x);m.castShadow=!0,m.receiveShadow=!0,r.add(m);const p=new j({color:988970,roughness:.95}),v=new S(new Wt(2.3,1.6,.45,16),p);v.position.set(0,c-.12,0),r.add(v);const M=new j({color:6045747,roughness:.9}),_=new j({color:1793568,roughness:.88});for(let P=0;P<8;P++){const E=Math.floor(P/8*f),C=a[E],R=C.x*.56,y=C.z*.56,w=u[2][E],b=new S(new Wt(.18,.25,2.2,7),M);b.position.set(R,w+1,y),r.add(b);const I=new S(new Xn(1.75,1),_);I.position.set(R,w+2.8,y),r.add(I)}return i.add(r),{pos:s,baseY:o,peakH:c}}function Sx(i,t,e=null){const n=new le,s=()=>{const mt=document.createElement("canvas");mt.width=256,mt.height=256;const W=mt.getContext("2d");W.fillStyle="#736d65",W.fillRect(0,0,256,256);const tt=8,ot=8,at=256/ot,_t=256/tt,wt=["#c7c1b6","#b8b2a6","#d1cbc0","#aca69b","#bfb9ad","#c2bcb0"];for(let kt=0;kt<tt;kt++){const X=kt%2*(at*.5);for(let it=-1;it<=ot;it++){const L=it*at+X+2,yt=kt*_t+2,ut=at-4,It=_t-4,Mt=((kt*7+(it+4)*13)%wt.length+wt.length)%wt.length;W.fillStyle=wt[Mt],W.beginPath(),W.roundRect(L,yt,ut,It,4),W.fill(),W.fillStyle="rgba(255,255,255,0.12)",W.fillRect(L+2,yt+1,ut-4,3),W.fillStyle="rgba(0,0,0,0.14)",W.fillRect(L+2,yt+It-3,ut-4,2)}}const gt=new Ze(mt);return gt.wrapS=Xe,gt.wrapT=Xe,gt.colorSpace=Se,gt},o=new j({map:s(),color:16777215,roughness:.9,side:be,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),r=new j({color:9741240,roughness:.78}),a=new j({color:959977,roughness:.15,metalness:.35}),c=new j({color:16043883,roughness:.76}),l=new j({color:16710119,roughness:.7}),h=new j({color:7887944,roughness:.65}),d=new j({color:15381256,roughness:.3,metalness:.75}),f=new j({color:6045747,roughness:.9}),u=new j({color:3046706,roughness:.88}),g=new j({color:10105874,roughness:.75}),x={x:101,z:10.5},m={x:216,z:-38.5},p=He(15.89342,49.09417),v=He(15.89296,49.09406),M=24,_=[],P=[],E=[];for(let mt=0;mt<=M;mt++){const W=mt/M;for(let tt=0;tt<=M;tt++){const ot=tt/M,at=(1-ot)*(1-W)*x.x+ot*(1-W)*m.x+ot*W*p.x+(1-ot)*W*v.x,_t=(1-ot)*(1-W)*x.z+ot*(1-W)*m.z+ot*W*p.z+(1-ot)*W*v.z,wt=t.getSurfaceHeight(at,_t)+.14;_.push(at,wt,_t),P.push(at*.42,_t*.42)}}for(let mt=0;mt<M;mt++)for(let W=0;W<M;W++){const tt=mt*(M+1)+W,ot=tt+1,at=tt+(M+1),_t=at+1;E.push(tt,at,ot,ot,at,_t)}const C=new Te;C.setAttribute("position",new se(_,3)),C.setAttribute("uv",new se(P,2)),C.setIndex(E),C.computeVertexNormals();const R=new S(C,o);R.receiveShadow=!0,R.renderOrder=1,n.add(R);const y=new _n({color:16317180,side:be,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3});for(let mt=-11.75;mt<=26.8;mt+=5.5)for(const W of[197,206]){const tt=new Zn(4.4,.14);tt.rotateX(-Math.PI/2);const ot=new S(tt,y);ot.position.set(W,t.getSurfaceHeight(W,mt)+.17,mt),ot.renderOrder=3,n.add(ot)}for(const mt of[194.8,208.2]){const W=new Zn(.14,38.5,1,14);W.rotateX(-Math.PI/2);const tt=W.attributes.position;for(let at=0;at<tt.count;at++){const _t=7.5+tt.getZ(at);tt.setY(at,t.getSurfaceHeight(mt,_t)+.17)}const ot=new S(W,y);ot.position.set(mt,0,7.5),ot.renderOrder=3,n.add(ot)}const w=He(15.892989,49.094367),b=t.getSurfaceHeight(w.x,w.z),I=new S(new Wt(3.2,3.4,.85,8),r);I.position.set(w.x,b+.425,w.z),I.castShadow=!0,I.receiveShadow=!0,n.add(I);const D=new S(new Wt(2.75,2.75,.88,8),a);D.position.set(w.x,b+.45,w.z),n.add(D);const F=new S(new Wt(.45,.55,1.9,8),r);if(F.position.set(w.x,b+.95,w.z),n.add(F),e){const mt=[];for(let W=0;W<8;W++){const tt=W/8*Math.PI*2;mt.push({x:w.x+Math.cos(tt)*3.4,z:w.z+Math.sin(tt)*3.4})}e.addBuilding({minX:w.x-3.4,maxX:w.x+3.4,minZ:w.z-3.4,maxZ:w.z+3.4,roofY:b+2.2,points:mt})}for(const[mt,W]of[[-5.2,-5.2],[5.2,-5.2],[-5.2,5.2],[5.2,5.2]]){const tt=w.x+mt,ot=w.z+W,at=t.getSurfaceHeight(tt,ot),_t=new S(new Wt(.18,.25,2.8,7),f);_t.position.set(tt,at+1.4,ot),n.add(_t);const wt=new S(new Xn(2.1,1),u);wt.position.set(tt,at+3.8,ot),wt.castShadow=!0,n.add(wt),e&&e.addBuilding({minX:tt-.35,maxX:tt+.35,minZ:ot-.35,maxZ:ot+.35,roofY:at+5.5})}for(const[mt,W,tt]of[[-7.5,0,Math.PI/2],[7.5,0,Math.PI/2],[0,-7.5,0],[0,7.5,0]]){const ot=new S(new k(2,.5,.65),g);if(ot.position.set(w.x+mt,b+.35,w.z+W),ot.rotation.y=tt,n.add(ot),e){const at=tt===0?1:.33,_t=tt===0?.33:1,wt=w.x+mt,gt=w.z+W;e.addBuilding({minX:wt-at,maxX:wt+at,minZ:gt-_t,maxZ:gt+_t,roofY:b+1.1})}}const B=He(15.89242,49.09434),G=t.getSurfaceHeight(B.x,B.z);e&&e.addBuilding({minX:B.x-2.3,maxX:B.x+2.3,minZ:B.z-1.7,maxZ:B.z+1.7,roofY:G+12});const K=new le;K.position.set(B.x,G,B.z);const O=new S(new k(4.4,2.4,3.2),c);O.position.set(0,1.2,0),K.add(O);const rt=new S(new k(3.8,1.7,3.28),l);rt.position.set(0,1.2,0),K.add(rt);const vt=new S(new k(2.2,2.4,1.8),c);vt.position.set(0,3.6,0),K.add(vt);for(const mt of[-1.6,1.6]){const W=new S(new k(.95,1.1,.95),l);W.position.set(mt,2.95,0),K.add(W);const tt=new S(new Wt(.28,.35,1.6,8),l);tt.position.set(mt,4.3,0),K.add(tt)}for(const mt of[-.52,.52]){const W=new S(new Wt(.26,.32,6.2,12),h);W.position.set(mt,7.9,0),K.add(W);const tt=new S(new Wt(.42,.28,.65,10),d);tt.position.set(mt,11.2,0),K.add(tt)}const zt=new S(new Xn(.95,1),l);zt.position.set(0,12.1,0),zt.scale.set(1.3,.85,.9),K.add(zt);const Pt=An(1.4,d);return Pt.position.set(0,12.6,0),K.add(Pt),K.traverse(mt=>{mt.isMesh&&(mt.castShadow=!0,mt.receiveShadow=!0)}),n.add(K),i.add(n),[R]}function bx(){const i=new Bh,t=new ed(8);i.background=new ce(2300438),i.fog=new ur(2826267,.008);const e=new Kh(16776171,7886138,1.5);i.add(e);const n=new jh(16775149,.85);n.position.set(-8,24,6),i.add(n);const s=16,o=14,r=15,a=5.5,c=new j({color:16116694,roughness:.72,side:be}),l=new j({color:14262339,roughness:.65}),h=new j({color:12157812,roughness:.42}),d=new j({color:16436245,roughness:.25,metalness:.8}),f=new j({color:8917815,roughness:.88}),u=new j({color:3875604,roughness:.75}),g=new j({color:16317180,roughness:.5}),x=new j({color:2696484,roughness:.55}),m=new _n({color:16708551}),p=document.createElement("canvas");p.width=256,p.height=256;const v=p.getContext("2d");for(let q=0;q<4;q++)for(let nt=0;nt<4;nt++)v.fillStyle=(nt+q)%2===0?"#f5ebe0":"#8c4a32",v.fillRect(nt*64,q*64,64,64);const M=new Ze(p);M.wrapS=Xe,M.wrapT=Xe,M.colorSpace=Se,M.repeat.set(14,14);const _=new j({map:M,roughness:.42}),P=new S(new Wt(s+.5,s+.5,.2,32),_);P.scale.set(1,1,o/s),P.position.set(0,-.1,0),i.add(P);const E=12,C=12,R=s+E*.42,y=new S(new k(E,.2,C),_);y.position.set(R,-.1,0),i.add(y);const w=document.createElement("canvas");w.width=512,w.height=256;const b=w.getContext("2d");b.fillStyle="#eadcc8",b.fillRect(0,0,512,256);const I=b.createLinearGradient(0,0,0,74);I.addColorStop(0,"#c29b70"),I.addColorStop(.5,"#9f7b65"),I.addColorStop(1,"#dec9ab"),b.fillStyle=I,b.fillRect(0,0,512,74);for(let q=0;q<4;q++){const nt=q*128;b.fillStyle="#b98374",b.fillRect(nt+6,74,24,182),b.fillStyle="#d4af37",b.fillRect(nt+4,74,28,12),b.fillStyle="#6b4f3b",b.fillRect(nt+48,114,54,92)}const D=new Ze(w);D.wrapS=Xe,D.colorSpace=Se,D.repeat.set(3,1);const F=new j({map:D,roughness:.7,side:Ke}),B=.42,G=new S(new Wt(s,s,r,32,1,!0,Math.PI/2+B,Math.PI*2-B*2),F);G.scale.set(1,1,o/s),G.position.set(0,r/2,0),i.add(G);const K=new S(new Wt(s*.85,s,.9,32,1,!0),l);K.material=new j({color:14262339,roughness:.6,side:be}),K.scale.set(1,1,o/s),K.position.set(0,r,0),i.add(K);const O=s*.84,rt=o*.84,vt=new S(new Wt(O,O,a,32,1,!0),c);vt.scale.set(1,1,rt/O),vt.position.set(0,r+a/2,0),i.add(vt);for(let q=0;q<10;q++){const nt=q/10*Math.PI*2,ht=new S(new k(1.8,3.2,.25),m);ht.position.set(Math.cos(nt)*(O-.15),r+a/2,Math.sin(nt)*(rt-.15)),ht.rotation.y=-nt+Math.PI/2,i.add(ht)}const zt=document.createElement("canvas");zt.width=512,zt.height=512;const Pt=zt.getContext("2d"),mt=Pt.createRadialGradient(256,256,28,256,256,256);mt.addColorStop(0,"#fef3c7"),mt.addColorStop(.35,"#e6b87d"),mt.addColorStop(.7,"#9c6b4e"),mt.addColorStop(1,"#6b4c3b"),Pt.fillStyle=mt,Pt.fillRect(0,0,512,512),Pt.strokeStyle="rgba(250, 204, 21, 0.5)",Pt.lineWidth=6;for(let q=80;q<=230;q+=50)Pt.beginPath(),Pt.arc(256,256,q,0,Math.PI*2),Pt.stroke();const W=new Ze(zt);W.colorSpace=Se;const tt=new j({map:W,roughness:.65,side:Ke}),ot=new S(new De(O,32,16,0,Math.PI*2,0,Math.PI*.5),tt);ot.scale.set(1,.85,rt/O),ot.position.set(0,r+a,0),i.add(ot);for(let q=0;q<10;q++){const nt=q/10*Math.PI*2;if(Math.abs(Math.sin(nt))<.25)continue;const ht=Math.cos(nt)*(s-.7),ct=Math.sin(nt)*(o-.7),Ut=new S(new k(1.1,r,.9),h);Ut.position.set(ht,r/2,ct),Ut.rotation.y=-nt+Math.PI/2,i.add(Ut);const St=new S(new k(1.35,.9,1.15),d);St.position.set(ht,r-.5,ct),St.rotation.y=-nt+Math.PI/2,i.add(St)}const at=new S(new k(s*2.15,.04,2.3),f);at.position.set(2.5,.02,0),i.add(at);for(const q of[-1,1])for(let nt=0;nt<7;nt++){const ht=-s*.55+nt*2.2,ct=q*3.5,Ut=new S(new k(.65,.55,4),u);Ut.position.set(ht,.28,ct),i.add(Ut);const St=new S(new k(.14,1.05,4),u);St.position.set(ht-.28,.55,ct),i.add(St),t.addBuilding({minX:ht-.38,maxX:ht+.34,minZ:ct-2,maxZ:ct+2,roofY:.65})}const _t=s*.72,wt=-o*.48,gt=new S(new Wt(.28,.35,3,8),h);gt.position.set(_t,1.5,wt),i.add(gt),t.addBuilding({minX:_t-.45,maxX:_t+.45,minZ:wt-.45,maxZ:wt+.45,roofY:3});const kt=new S(new Wt(1,.65,2.1,8),d);kt.position.set(_t,3.8,wt),i.add(kt);const X=new S(new ui(1.25,1.1,8),d);X.position.set(_t,6.4,wt),i.add(X);const it=new S(new k(.6,r,C),c);it.position.set(R+E/2,r/2,0),i.add(it);for(const q of[-1,1]){const nt=new S(new k(E,r,.6),c);nt.position.set(R,r/2,q*(C/2)),i.add(nt)}const L=new S(new k(E,.4,C),c);L.position.set(R,r,0),i.add(L);const yt=new S(new k(6.8,.45,C*.78),f);yt.position.set(R+1.4,.225,0),i.add(yt);const ut=new S(new k(1.5,1.25,3.8),g);ut.position.set(R+2.6,1.05,0),i.add(ut),t.addBuilding({minX:R+1.85,maxX:R+3.35,minZ:-1.9,maxZ:1.9,roofY:1.7});const It=new S(new k(.95,1.9,1.2),d);It.position.set(R+3.4,2.3,0),i.add(It);const Mt=new S(new k(.5,9.8,5.2),d);Mt.position.set(R+E/2-.55,6.4,0),i.add(Mt);const Bt=new S(new k(.55,8.8,4.3),x);Bt.position.set(R+E/2-.6,6.4,0),i.add(Bt);for(const q of[-1,1]){const nt=new S(new Wt(.35,.48,2.8,8),g);nt.position.set(R+4,3.2,q*3.2),i.add(nt)}const Rt=new S(new k(.4,4.4,3),u);Rt.position.set(-s+.25,2.2,0),i.add(Rt);const z=new rr(16770229,2.8,50,1);z.position.set(0,13,0),i.add(z);const A=new rr(16772565,3,36,1);return A.position.set(R,8,0),i.add(A),{scene:i,spawnPos:new Z(-11.5,0,0),collisionWorld:t,rx:s,rz:o}}function Ex(i,t,e=null){const n=new le,s=-356,o=9.5,r=104.97,a=59.22,c=.625875,l=Math.cos(c),h=Math.sin(c),d=(X,it)=>({x:s+X*l-it*h,z:o+X*h+it*l}),f=r/2,u=a/2+1.2,g=u+6.8,x=document.createElement("canvas");x.width=512,x.height=128;const m=x.getContext("2d");m.fillStyle="#a63a2b",m.fillRect(0,0,512,128),m.fillStyle="rgba(255,255,255,0.82)";for(let X=0;X<=6;X++){const it=Math.round(X/6*124)+1;m.fillRect(0,it,512,X===0||X===6?3:2)}const p=new Ze(x);p.wrapS=Xe,p.repeat.set(16,1),p.colorSpace=Se;const v=new j({map:p,roughness:.88,side:be,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),M=[],_=12,P=24;for(let X=0;X<_;X++){const it=-f+X/_*r;M.push({cx:it,cz:0,nx:0,nz:1,u:X/_})}for(let X=0;X<P;X++){const it=Math.PI/2-X/P*Math.PI;M.push({cx:f,cz:0,nx:Math.cos(it),nz:Math.sin(it),u:1+X/P})}for(let X=0;X<_;X++){const it=f-X/_*r;M.push({cx:it,cz:0,nx:0,nz:-1,u:2+X/_})}for(let X=0;X<P;X++){const it=-Math.PI/2-X/P*Math.PI;M.push({cx:-f,cz:0,nx:Math.cos(it),nz:Math.sin(it),u:3+X/P})}const E=M.length,C=[],R=[],y=[];for(let X=0;X<=E;X++){const it=M[X%E],L=X===E?4:it.u,yt=d(it.cx+it.nx*u,it.cz+it.nz*u),ut=d(it.cx+it.nx*g,it.cz+it.nz*g);C.push(yt.x,t.getSurfaceHeight(yt.x,yt.z)+.14,yt.z),C.push(ut.x,t.getSurfaceHeight(ut.x,ut.z)+.14,ut.z),R.push(L,0,L,1)}for(let X=0;X<E;X++){const it=X*2,L=it+1,yt=it+2,ut=it+3;y.push(it,L,yt,L,ut,yt)}const w=new Te;w.setAttribute("position",new se(C,3)),w.setAttribute("uv",new se(R,2)),w.setIndex(y),w.computeVertexNormals();const b=new S(w,v);b.receiveShadow=!0,b.renderOrder=2,n.add(b);const I=new j({color:6583435,roughness:.9,side:be,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});for(const X of[-1,1]){const it=[],L=[];for(let Bt=0;Bt<=6;Bt++){const Rt=Bt/6*u;for(let z=0;z<=P;z++){const A=X===1?-Math.PI/2+z/P*Math.PI:Math.PI/2+z/P*Math.PI,q=d(X*f+Math.cos(A)*Rt,Math.sin(A)*Rt);it.push(q.x,t.getSurfaceHeight(q.x,q.z)+.16,q.z)}}const ut=P+1;for(let Bt=0;Bt<6;Bt++)for(let Rt=0;Rt<P;Rt++){const z=Bt*ut+Rt,A=z+1,q=z+ut,nt=q+1;L.push(z,A,q,A,nt,q)}const It=new Te;It.setAttribute("position",new se(it,3)),It.setIndex(L),It.computeVertexNormals();const Mt=new S(It,I);Mt.receiveShadow=!0,Mt.renderOrder=3,n.add(Mt)}const D=document.createElement("canvas");D.width=1024,D.height=512;const F=D.getContext("2d");for(let X=0;X<16;X++)F.fillStyle=X%2===0?"#3f7d3a":"#4a8b44",F.fillRect(X*64,0,64,512);F.strokeStyle="rgba(255,255,255,0.92)",F.lineWidth=5;const B=18;F.strokeRect(B,B,1024-B*2,512-B*2),F.beginPath(),F.moveTo(512,B),F.lineTo(512,512-B),F.stroke(),F.beginPath(),F.arc(512,256,72,0,Math.PI*2),F.stroke(),F.fillStyle="#ffffff",F.beginPath(),F.arc(512,256,6,0,Math.PI*2),F.fill();for(const X of[-1,1]){const it=X===-1?B:1024-B;F.strokeRect(X===-1?it:it-145,116,145,280),F.strokeRect(X===-1?it:it-52,188,52,136),F.beginPath(),F.arc(it-X*98,256,56,X===-1?-.65:Math.PI-.65,X===-1?.65:Math.PI+.65),F.stroke()}const G=new Ze(D);G.colorSpace=Se;const K=new j({map:G,roughness:.9,side:be,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),O=new Zn(r,a,16,10);O.rotateX(-Math.PI/2);const rt=O.attributes.position;for(let X=0;X<rt.count;X++){const it=rt.getX(X),L=rt.getZ(X),yt=d(it,L);rt.setXYZ(X,yt.x,t.getSurfaceHeight(yt.x,yt.z)+.19,yt.z)}O.computeVertexNormals();const vt=new S(O,K);vt.receiveShadow=!0,vt.renderOrder=4,n.add(vt);const zt=new j({color:16317180,roughness:.35}),Pt=new j({color:14870768,roughness:.8,transparent:!0,opacity:.45,side:be});for(const X of[-1,1]){const ut=d(X*(f-.6),0),It=t.getSurfaceHeight(ut.x,ut.z)+.19,Mt=new le;Mt.position.set(ut.x,It,ut.z),Mt.rotation.y=-c+(X===1?0:Math.PI);for(const z of[-1,1]){const A=new S(new Wt(.08,.08,2.44,8),zt);A.position.set(0,2.44/2,z*(7.32/2)),Mt.add(A)}const Bt=new S(new Wt(.08,.08,7.32+.16,8),zt);Bt.rotation.x=Math.PI/2,Bt.position.set(0,2.44,0),Mt.add(Bt);const Rt=new S(new Zn(7.32,2.44),Pt);Rt.rotation.y=Math.PI/2,Rt.position.set(1.6,2.44/2,0),Mt.add(Rt),n.add(Mt)}const mt=new j({color:14075817,roughness:.92,side:be,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),W=new j({color:15195331,roughness:.9,side:be,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),tt=[[-108,-10],[-91,-18],[-94,14]],ot=new En;tt.forEach(([X,it],L)=>{const yt=d(X,it);L===0?ot.moveTo(yt.x,-yt.z):ot.lineTo(yt.x,-yt.z)}),ot.closePath();const at=new Qi(ot);at.rotateX(-Math.PI/2);const _t=at.attributes.position;for(let X=0;X<_t.count;X++)_t.setY(X,t.getSurfaceHeight(_t.getX(X),_t.getZ(X))+.06);at.computeVertexNormals();const wt=new S(at,mt);wt.receiveShadow=!0,n.add(wt);for(const[X,it,L]of[[-98,-6,3.6],[-96,3,4.4]]){const yt=d(X,it),ut=new fr(L,20);ut.rotateX(-Math.PI/2);const It=new S(ut,W);It.position.set(yt.x,t.getSurfaceHeight(yt.x,yt.z)+.08,yt.z),n.add(It)}const gt=new j({color:9741240,roughness:.75}),kt=new j({color:3359061,roughness:.6});for(const[X,it,L,yt,ut]of[[0,g+3.2,34,3.6,2.2],[-18,-40.01,6,1.8,2.1],[18,-40.01,6,1.8,2.1]]){const It=d(X,it),Mt=t.getSurfaceHeight(It.x,It.z),Bt=new S(new k(L,ut,yt),gt);Bt.position.set(It.x,Mt+ut/2,It.z),Bt.rotation.y=-c,Bt.castShadow=!0,Bt.receiveShadow=!0,n.add(Bt);const Rt=new S(new k(L+.4,.25,yt+.5),kt);if(Rt.position.set(It.x,Mt+ut+.15,It.z),Rt.rotation.y=-c,n.add(Rt),e){const z=L/2,A=yt/2,q=[d(X-z,it-A),d(X+z,it-A),d(X+z,it+A),d(X-z,it+A)];let nt=1/0,ht=-1/0,ct=1/0,Ut=-1/0;for(const St of q)St.x<nt&&(nt=St.x),St.x>ht&&(ht=St.x),St.z<ct&&(ct=St.z),St.z>Ut&&(Ut=St.z);e.addBuilding({minX:nt,maxX:ht,minZ:ct,maxZ:Ut,minY:Mt-.5,maxY:Mt+ut+.5,roofY:Mt+ut+.5,points:q})}}return i.add(n),n}const yn={minLat:49.08,maxLat:49.108,minLon:15.87,maxLon:15.915},Tx="https://ags.cuzk.gov.cz/arcgis1/services/ORTOFOTO_WM/MapServer/WMSServer";function nd(i,t){const{lon:e,lat:n}=td(i,t),s=(e-yn.minLon)/(yn.maxLon-yn.minLon),o=(n-yn.minLat)/(yn.maxLat-yn.minLat),r=s>=0&&s<=1&&o>=0&&o<=1;return{u:Math.max(0,Math.min(1,s)),v:Math.max(0,Math.min(1,o)),inside:r}}async function Ax(){const e=document.createElement("canvas");e.width=1024*4,e.height=1024*4;const n=e.getContext("2d"),s=(yn.maxLat-yn.minLat)/4,o=(yn.maxLon-yn.minLon)/4,r=[];for(let a=0;a<4;a++)for(let c=0;c<4;c++){const l=yn.maxLat-a*s,h=l-s,d=yn.minLon+c*o,f=d+o,u=`${Tx}?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=0&STYLES=&CRS=EPSG:4326&BBOX=${h.toFixed(6)},${d.toFixed(6)},${l.toFixed(6)},${f.toFixed(6)}&WIDTH=1024&HEIGHT=1024&FORMAT=image/jpeg`;r.push(Cx(u).then(g=>{n.drawImage(g,c*1024,a*1024,1024,1024)}))}try{await Promise.all(r);const a=new Ze(e);return a.colorSpace=Se,a.anisotropy=4,a.needsUpdate=!0,a}catch{return null}}function Cx(i){return new Promise((t,e)=>{const n=new Image;n.crossOrigin="anonymous",n.onload=()=>t(n),n.onerror=()=>e(new Error("WMS image load failed")),n.src=i})}const Kl={primary:{width:9,texType:"asphalt_marked",yOffset:.28},secondary:{width:7.5,texType:"asphalt_marked",yOffset:.26},tertiary:{width:6.5,texType:"asphalt_marked",yOffset:.24},residential:{width:5.2,texType:"asphalt_plain",yOffset:.22},living_street:{width:4.6,texType:"asphalt_plain",yOffset:.21},unclassified:{width:4.8,texType:"asphalt_plain",yOffset:.21},service:{width:3.6,texType:"asphalt_plain",yOffset:.19},track:{width:3,texType:"track",yOffset:.18},footway:{width:1.8,texType:"footway",yOffset:.16},path:{width:1.6,texType:"footway",yOffset:.16},cycleway:{width:2.2,texType:"track",yOffset:.18}},Rx={ochre:"#e2a83b",terracotta:"#b84528",cream:"#f5ebd6",beige:"#e6d7b9",grey:"#94a3b8",gray:"#94a3b8",brown:"#7c4a2d",red:"#b91c1c",yellow:"#f4cf6b",orange:"#ea580c",white:"#f8fafc",black:"#1e293b",green:"#15803d",blue:"#1d4ed8"};async function Px(i,t,e){var R,y,w;let n=null,s="map.geojson";for(const b of["map.geojson","/map.geojson","game/dist/map.geojson","/game/dist/map.geojson","game/public/map.geojson","/game/public/map.geojson","export.geojson","/export.geojson"])try{const I=await fetch(b);if(I.ok){const D=await I.json();if((R=D==null?void 0:D.features)!=null&&R.length){n=D,s=b;break}}}catch{}if(!n)throw new Error("Nepodařilo se načíst map.geojson ani export.geojson");const o=[];for(const b of n.features){const I=b.properties||{},D=b.geometry;if((D==null?void 0:D.type)==="LineString"&&I.waterway&&((y=D.coordinates)==null?void 0:y.length)>=2){const F=I.waterway==="river",B=F?5.5:2.1,G=F?3.2:2.2,K=F?1.45:.95,O=D.coordinates.map(([W,tt])=>He(W,tt)),rt=[];let vt=1/0,zt=-1/0,Pt=1/0,mt=-1/0;for(let W=0;W<O.length;W++){const tt=O[W];if(tt.x<vt&&(vt=tt.x),tt.x>zt&&(zt=tt.x),tt.z<Pt&&(Pt=tt.z),tt.z>mt&&(mt=tt.z),W<O.length-1){const ot=O[W+1],at=ot.x-tt.x,_t=ot.z-tt.z,wt=at*at+_t*_t;wt>1e-4&&rt.push({ax:tt.x,az:tt.z,dx:at,dz:_t,lenSq:wt})}}if(rt.length>0){const W=B+G+2;o.push({minX:vt-W,maxX:zt+W,minZ:Pt-W,maxZ:mt+W,halfWidth:B,bankWidth:G,depth:K,segs:rt})}}}t.setWaterways(o);const r=new Map,a=new Map,c=[],l=new Map,h=[],d=[],f=[],u=[],g=[],x=new le,m=new le;let p=0,v=0,M=0,_=0;for(const b of n.features){const I=b.properties||{},D=b.geometry;if(!(!D||!D.coordinates)){if(D.type==="Polygon"&&I.building){if(b.id==="way/1053581828"||b.id==="way/1053581829")continue;const F=D.coordinates[0];if(!F||F.length<4)continue;const B=F.slice(0,-1).map(([q,nt])=>He(q,nt));if(b.id==="way/358381417")for(const q of B)q.x-=.25,q.z+=1.1;const G=qo(B),K=t.getHeight(G.centerX,G.centerZ),O=sx(b.id,I,{x:G.centerX,z:G.centerZ});let rt=null;if(O==="od_rokyta"){const ct=-15.110000000000007,Ut=Math.hypot(-14.11,ct),St=-ct/Ut,Ot=-14.11/Ut,oe=5.74*St+-50.87*Ot,At=zx(B,St,Ot,oe+1.8);At&&At.length>=3&&(rt=At)}const vt=Ux(B),zt=Math.hypot(G.centerX,G.centerZ),Pt=Math.abs(Math.sin(G.centerX*12.9898+G.centerZ*78.233)*43758.5453)%1,mt=O==="hotel_opera"?"hotel_opera":O==="radnice"?"radnice":Fx(I,vt,zt),W=O==="zs_breziny"?12.8:O==="k_raji_405"?5.8:O==="radnice"?8.8:O==="stara_zbrojnice"?6.8:O==="od_rokyta"?8.6:O==="hotel_opera"?11.2:Nx(I,mt,vt),tt=rt||B,ot=rt?qo(tt):G,at=O==="kostel"?34:O==="zamek"?19.5:O==="nadrazi"?11.5:W,_t=O&&O!=="zs_breziny"&&O!=="k_raji_405"&&O!=="radnice"&&O!=="stara_zbrojnice"&&O!=="od_rokyta"&&O!=="hotel_opera";if(O!=="zamek"&&e.addBuilding({minX:ot.minX,maxX:ot.maxX,minZ:ot.minZ,maxZ:ot.maxZ,points:tt,roofY:K+(O?at:W),skipRoofBox:!!_t}),O){const q=Xl(B);if(x.add(ox(O,G,K,q,e)),I.name){const nt=I.name.replace(/\s*\(ve výstavbě\)/i,""),ht=O==="kostel"?K+51:K+34;m.add(ic(nt,q.centerX,ht,q.centerZ))}if(_++,O!=="zs_breziny"&&O!=="k_raji_405"&&O!=="radnice"&&O!=="stara_zbrojnice"&&O!=="od_rokyta"&&O!=="hotel_opera")continue}const wt=O==="zs_breziny"?Dx(B,He(15.8898,49.09434).z):B;if(!wt||wt.length<3)continue;const gt=O==="hotel_opera"||O==="radnice"?new ce(16777215):Jl(I["building:colour"],Ox(mt,Pt)),kt=q=>{if(!q)return;ia(q,gt);let nt=r.get(mt);nt||(nt=[],r.set(mt,nt)),nt.push(q)};let X=K;for(const q of wt){const nt=t.getSurfaceHeight(q.x,q.z);nt<X&&(X=nt)}const it=X-1.2;if(rt){kt(sa(rt,it,K+3.4-it,3.4)),kt(sa(B,K+3.4,W+.5-3.4,W-3.4));const q=Math.hypot(-8.37-5.74,-65.98- -50.87),nt=new le,ht=new j({color:13358561,roughness:.9,side:be}),ct=new _n({color:16707722}),Ut=new S(new k(5.2,.25,q+1.2),ht);Ut.position.set((-8.37+5.74)/2-1.1,K+3.4,(-65.98+-50.87)/2+1),Ut.rotation.y=Math.atan2(-8.37-5.74,-65.98- -50.87),nt.add(Ut);for(const St of[-.32,0,.32]){const Ot=new S(new k(1.1,.08,.35),ct);Ot.position.set(0,-.15,St*q),Ut.add(Ot)}i.add(nt)}else kt(sa(wt,it,K+W-it,W));const L=b.id==="way/358383658"?"flat":Bx(I,mt),yt=Xl(wt),ut=vt/Math.max(1,yt.length*yt.thickness),It=wt.length>10||ut<.78,Mt=L==="flat"||It,Bt=Math.min(3.6,Math.max(1.5,yt.thickness*.24)),Rt=Mt?9741240:12076328,z=Jl(I["roof:colour"],Rt);let A=null;if(Mt?A=((w=$l(wt,K+W))==null?void 0:w.toNonIndexed())||null:L==="gabled"?A=kx(wt,yt,K+W,Bt):A=Hx(wt,yt,K+W,Bt),A){if(nd(G.centerX,G.centerZ).inside){const ct=A.clone();Ix(ct),ia(ct,new ce(16777215)),c.push(ct)}ia(A,z);const nt=Mt?"flat":"tile";let ht=a.get(nt);ht||(ht=[],a.set(nt,ht)),ht.push(A)}I.name&&!O&&m.add(ic(I.name,G.centerX,K+W+6.5,G.centerZ)),p++}else if(D.type==="LineString"&&I.highway){if(b.id==="way/1424222923"||b.id==="way/1424222924")continue;const F=Kl[I.highway]||Kl.residential,B=D.coordinates.map(([O,rt])=>He(O,rt));if(I.highway==="service"&&B.some(O=>O.x>=145&&O.x<=228&&O.z>=-32&&O.z<=42))continue;const G=I.bridge==="yes"?.42:0,K=jl(B,F.width,F.yOffset+G,t);if(K){let O=l.get(F.texType);O||(O=[],l.set(F.texType,O)),O.push(K),v++}if(["primary","secondary","tertiary","residential","unclassified"].includes(I.highway)){let O=0;for(let rt=1;rt<B.length;rt++)O+=Math.hypot(B[rt].x-B[rt-1].x,B[rt].z-B[rt-1].z);O>=18&&h.push(B)}}else if(D.type==="LineString"&&I.waterway){const F=I.waterway==="river",B=F?11:4.2,G=F?.62:.48,K=D.coordinates.map(([rt,vt])=>He(rt,vt)),O=jl(K,B,G,t);O&&(d.push(O),f.push({pts:K,width:B}),M++)}else if(D.type==="Polygon"&&I.natural==="water"){const F=D.coordinates[0];if(F&&F.length>=4){const B=F.slice(0,-1).map(([rt,vt])=>He(rt,vt)),G=qo(B),K=t.getSurfaceHeight(G.centerX,G.centerZ)+.22,O=$l(B,K);O&&(d.push(O),M++)}}else if(D.type==="Polygon"&&I.leisure==="park"){const F=D.coordinates[0];if(F&&F.length>=4){const B=F.slice(0,-1).map(([O,rt])=>He(O,rt)),G=qo(B),K=Lx(B,G,.15,t);K&&(u.push(K),g.push(B))}}}}for(const[b,I]of r.entries()){const D=Ms(I,!1);if(!D)continue;const F=new j({map:Qg(b),vertexColors:!0,roughness:.85,metalness:.04,side:be}),B=new S(D,F);B.castShadow=!0,B.receiveShadow=!0,i.add(B)}const P=new le;for(const[b,I]of a.entries()){const D=Ms(I,!1);if(!D)continue;const F=new j({map:Li(b),vertexColors:!0,roughness:.78,metalness:.05,side:be}),B=new S(D,F);B.castShadow=!0,B.receiveShadow=!0,P.add(B)}i.add(P);const E=new le;if(E.visible=!1,c.length>0){const b=Ms(c,!1);if(b){const I=new j({color:16777215,roughness:.82,metalness:.04,side:be}),D=new S(b,I);D.position.y=.03,D.castShadow=!0,D.receiveShadow=!0,E.add(D),i.add(E),Ax().then(F=>{F&&(I.map=F,I.needsUpdate=!0,E.visible=!0)})}}const C=[];for(const[b,I]of l.entries()){const D=Ms(I,!1);if(!D)continue;const F=b==="asphalt_marked",B=b==="asphalt_plain",G=F?-4:B?-3:-2,K=new j({map:tx(b),roughness:.9,metalness:.03,side:be,polygonOffset:!0,polygonOffsetFactor:G,polygonOffsetUnits:G}),O=new S(D,K);O.receiveShadow=!0,O.renderOrder=F?4:B?3:2,i.add(O),C.push(O)}if(d.length>0){const b=Ms(d,!1);if(b){const I=new j({color:165063,roughness:.2,metalness:.35,side:be,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),D=new S(b,I);D.receiveShadow=!0,D.renderOrder=3,i.add(D)}}if(u.length>0){const b=Ms(u,!1);if(b){const I=new j({color:1409085,roughness:.95,side:be,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),D=new S(b,I);D.receiveShadow=!0,D.renderOrder=1,i.add(D)}}return i.add(x),i.add(m),{sourceName:s,buildingCount:p,roadCount:v,waterCount:M,landmarkCount:_,roadPaths:h,roadMeshes:C,roofMeshes:P.children,waterPaths:f,parkPolys:g,landmarkGroup:x,toggleOrtofotoRoofs:()=>E.children.length===0?!1:(E.visible=!E.visible,E.visible)}}function Jl(i,t){if(!i||typeof i!="string")return new ce(t);const e=i.trim().toLowerCase(),n=Rx[e]||e;try{return new ce(n)}catch{return new ce(t)}}function ia(i,t){const e=i.attributes.position.count,n=new Float32Array(e*3);for(let s=0;s<e;s++)n[s*3]=t.r,n[s*3+1]=t.g,n[s*3+2]=t.b;i.setAttribute("color",new en(n,3))}function Ix(i){const t=i.attributes.position,e=new Float32Array(t.count*2);for(let n=0;n<t.count;n++){const{u:s,v:o}=nd(t.getX(n),t.getZ(n));e[n*2]=s,e[n*2+1]=o}i.setAttribute("uv",new en(e,2))}function Lx(i,t,e,n){if(i.length<3)return null;const s=new En;i.forEach((u,g)=>{g===0?s.moveTo(u.x,-u.z):s.lineTo(u.x,-u.z)}),s.closePath();const o=new Qi(s);o.rotateX(-Math.PI/2);const a=o.toNonIndexed().attributes.position;let c=[];for(let u=0;u<a.count;u+=3)c.push([{x:a.getX(u),z:a.getZ(u)},{x:a.getX(u+1),z:a.getZ(u+1)},{x:a.getX(u+2),z:a.getZ(u+2)}]);const l=3.5*3.5;for(let u=0;u<10;u++){const g=[];let x=!1;for(const[m,p,v]of c){const M=(p.x-m.x)**2+(p.z-m.z)**2,_=(v.x-p.x)**2+(v.z-p.z)**2,P=(m.x-v.x)**2+(m.z-v.z)**2;if(Math.max(M,_,P)<=l){g.push([m,p,v]);continue}if(x=!0,M>=_&&M>=P){const C={x:(m.x+p.x)*.5,z:(m.z+p.z)*.5};g.push([m,C,v],[C,p,v])}else if(_>=M&&_>=P){const C={x:(p.x+v.x)*.5,z:(p.z+v.z)*.5};g.push([m,p,C],[m,C,v])}else{const C={x:(v.x+m.x)*.5,z:(v.z+m.z)*.5};g.push([m,p,C],[C,p,v])}}if(c=g,!x)break}const h=new Float32Array(c.length*9),d=new Float32Array(c.length*6);for(let u=0;u<c.length;u++){const[g,x,m]=c[u],p=n.getSurfaceHeight(g.x,g.z)+e,v=n.getSurfaceHeight(x.x,x.z)+e,M=n.getSurfaceHeight(m.x,m.z)+e,_=u*9;h[_]=g.x,h[_+1]=p,h[_+2]=g.z,h[_+3]=x.x,h[_+4]=v,h[_+5]=x.z,h[_+6]=m.x,h[_+7]=M,h[_+8]=m.z}const f=new Te;return f.setAttribute("position",new en(h,3)),f.setAttribute("uv",new en(d,2)),f.computeVertexNormals(),f}function zx(i,t,e,n){const s=[];for(let o=0;o<i.length;o++){const r=i[o],a=i[(o+1)%i.length],c=r.x*t+r.z*e,l=a.x*t+a.z*e,h=c>=n,d=l>=n;if(h&&d)s.push(a);else if(h&&!d){const f=(n-c)/(l-c||1e-9);s.push({x:r.x+f*(a.x-r.x),z:r.z+f*(a.z-r.z)})}else if(!h&&d){const f=(n-c)/(l-c||1e-9);s.push({x:r.x+f*(a.x-r.x),z:r.z+f*(a.z-r.z)}),s.push(a)}}return s}function Dx(i,t){const e=[];for(let n=0;n<i.length;n++){const s=i[n],o=i[(n+1)%i.length],r=s.z>=t,a=o.z>=t;if(r&&a)e.push(o);else if(r&&!a){const c=(t-s.z)/(o.z-s.z);e.push({x:s.x+c*(o.x-s.x),z:t})}else if(!r&&a){const c=(t-s.z)/(o.z-s.z);e.push({x:s.x+c*(o.x-s.x),z:t}),e.push(o)}}return e}function Ux(i){let t=0;for(let e=0;e<i.length;e++){const n=i[e],s=i[(e+1)%i.length];t+=n.x*s.z-s.x*n.z}return Math.abs(t)*.5}function Nx(i,t,e){if(i.height){const n=parseFloat(String(i.height).replace(",","."));if(!Number.isNaN(n)&&n>1)return n}if(i["building:levels"]){const n=parseFloat(i["building:levels"]);if(!Number.isNaN(n)&&n>0)return n*3.2}switch(t){case"apartments":return 12.8;case"industrial":return e>900?8.2:6.8;case"garage":return 2.8;case"historic":return 8.8;case"commercial":return 7.2;default:return e>160?6.6:5.4}}function Fx(i,t,e){switch(i.building){case"apartments":return"apartments";case"industrial":case"warehouse":return"industrial";case"garage":case"garages":case"shed":return"garage";case"commercial":case"retail":return"commercial";case"school":case"public":case"civic":return"historic"}return t<55?"garage":t>450&&e>340?"industrial":e<320&&t>=80?"historic":"house"}function Ox(i,t=.5){const e=n=>n[Math.floor(t*n.length)%n.length];switch(i){case"historic":return e([16177292,15984072,14870768,16108455,16377759]);case"apartments":return e([14410732,15067115,16639626,13761253]);case"industrial":return e([9741240,7893356,11051678]);case"garage":return e([14078929,13358561,15197668]);case"commercial":return e([16708551,16639626,14742270]);default:return e([16116694,16710119,16638664,14871785,15394025,15979957])}}function Bx(i,t){const e=(i["roof:shape"]||"").toLowerCase();if(e==="flat")return"flat";if(e==="gabled"||e==="half-hipped")return"gabled";if(e==="hipped"||e==="pyramidal")return"hipped";switch(t){case"industrial":case"garage":return"flat";case"historic":case"commercial":case"apartments":return"hipped";default:return"gabled"}}function sa(i,t,e,n=e){if(i.length<3)return null;const s=[],o=[],r=[],a=Math.max(3.2,Math.round(n/3.2)*3.2),c=a-e;let l=0;for(let d=0;d<i.length;d++){const f=i[d],u=i[(d+1)%i.length],g=Math.hypot(u.x-f.x,u.z-f.z);if(g<.05)continue;const x=s.length/3;s.push(f.x,t,f.z,u.x,t,u.z,u.x,t+e,u.z,f.x,t+e,f.z),o.push(0,c,g,c,g,a,0,a),r.push(x,x+1,x+2),r.push(x,x+2,x+3),l+=4}if(l===0)return null;const h=new Te;return h.setAttribute("position",new se(s,3)),h.setAttribute("uv",new se(o,2)),h.setIndex(r),h.computeVertexNormals(),h}function kx(i,t,e,n){if(i.length<3)return null;const s=e+n,o=t.centerX,r=t.centerZ,a=Math.cos(t.angle),c=-Math.sin(t.angle),l=Math.max(.2,t.length*.5-.25),h={x:o-a*l,z:r-c*l},d={x:o+a*l,z:r+c*l},f=m=>{const p=(m.x-h.x)**2+(m.z-h.z)**2,v=(m.x-d.x)**2+(m.z-d.z)**2;return p<=v?h:d},u=[],g=[];for(let m=0;m<i.length;m++){const p=i[m],v=i[(m+1)%i.length],M=f(p),_=f(v),P=Math.hypot(v.x-p.x,v.z-p.z);M===_?(u.push(p.x,e,p.z,v.x,e,v.z,M.x,s,M.z),g.push(0,0,P,0,P*.5,n*1.4)):(u.push(p.x,e,p.z,v.x,e,v.z,_.x,s,_.z,p.x,e,p.z,_.x,s,_.z,M.x,s,M.z),g.push(0,0,P,0,P,n*1.4,0,0,P,n*1.4,0,n*1.4))}const x=new Te;return x.setAttribute("position",new se(u,3)),x.setAttribute("uv",new se(g,2)),x.computeVertexNormals(),x}function Hx(i,t,e,n){if(i.length<3)return null;const s=e+n,o=t.centerX,r=t.centerZ,a=Math.cos(t.angle),c=-Math.sin(t.angle),l=t.length/Math.max(1,t.thickness),h=[],d=[];if(l>1.35){const u=Math.max(.4,(t.length-t.thickness*.72)*.5),g={x:o-a*u,z:r-c*u},x={x:o+a*u,z:r+c*u},m=p=>{const v=(p.x-g.x)**2+(p.z-g.z)**2,M=(p.x-x.x)**2+(p.z-x.z)**2;return v<=M?g:x};for(let p=0;p<i.length;p++){const v=i[p],M=i[(p+1)%i.length],_=m(v),P=m(M),E=Math.hypot(M.x-v.x,M.z-v.z);_===P?(h.push(v.x,e,v.z,M.x,e,M.z,_.x,s,_.z),d.push(0,0,E,0,E*.5,n*1.4)):(h.push(v.x,e,v.z,M.x,e,M.z,P.x,s,P.z,v.x,e,v.z,P.x,s,P.z,_.x,s,_.z),d.push(0,0,E,0,E,n*1.4,0,0,E,n*1.4,0,n*1.4))}}else for(let u=0;u<i.length;u++){const g=i[u],x=i[(u+1)%i.length],m=Math.hypot(x.x-g.x,x.z-g.z);h.push(g.x,e,g.z,x.x,e,x.z,o,s,r),d.push(0,0,m,0,m*.5,n*1.4)}const f=new Te;return f.setAttribute("position",new se(h,3)),f.setAttribute("uv",new se(d,2)),f.computeVertexNormals(),f}function Gx(i,t=8){if(i.length<2)return i;const e=[i[0]];for(let n=1;n<i.length;n++){const s=i[n-1],o=i[n],r=o.x-s.x,a=o.z-s.z,c=Math.hypot(r,a);if(c>t){const l=Math.ceil(c/t);for(let h=1;h<l;h++){const d=h/l;e.push({x:s.x+r*d,z:s.z+a*d})}}e.push(o)}return e}function jl(i,t,e,n){if(i.length<2)return null;const s=Gx(i,3),o=t/2,r=[],a=[],c=[],l=(x,m)=>{const p=m.x-x.x,v=m.z-x.z,M=Math.hypot(p,v)||1;return{tx:p/M,tz:v/M,nx:-v/M,nz:p/M}};let h=0;for(let x=0;x<s.length;x++){const m=s[x];x>0&&(h+=Math.hypot(m.x-s[x-1].x,m.z-s[x-1].z));let p,v,M=1;if(x===0){const I=l(m,s[1]);p=I.nx,v=I.nz}else if(x===s.length-1){const I=l(s[x-1],m);p=I.nx,v=I.nz}else{const I=l(s[x-1],m),D=l(m,s[x+1]);let F=I.nx+D.nx,B=I.nz+D.nz;const G=Math.hypot(F,B);if(G<1e-4)p=I.nx,v=I.nz;else{F/=G,B/=G;const K=Math.max(.55,F*I.nx+B*I.nz);p=F,v=B,M=1/K}}const _=o*M,P=m.x+p*_,E=m.z+v*_,C=m.x-p*_,R=m.z-v*_,y=n.getSurfaceHeight(m.x,m.z),w=Math.max(n.getSurfaceHeight(P,E),y)+e,b=Math.max(n.getSurfaceHeight(C,R),y)+e;if(r.push(P,w,E,C,b,R),a.push(0,h,1,h),x<s.length-1){const I=x*2;c.push(I,I+1,I+2),c.push(I+1,I+3,I+2)}}const d=(x,m,p)=>{const v=r.length/3,M=n.getSurfaceHeight(x.x,x.z)+e;r.push(x.x,M,x.z),a.push(.5,0);const _=Math.atan2(p,m),P=8;for(let E=0;E<=P;E++){const C=_-Math.PI/2+E/P*Math.PI,R=x.x+Math.cos(C)*o,y=x.z+Math.sin(C)*o,w=Math.max(n.getSurfaceHeight(R,y),n.getSurfaceHeight(x.x,x.z))+e;r.push(R,w,y),a.push(E/P,0),E>0&&c.push(v,v+E,v+E+1)}},f=l(s[0],s[1]);d(s[0],-f.tx,-f.tz);const u=l(s[s.length-2],s[s.length-1]);d(s[s.length-1],u.tx,u.tz);const g=new Te;return g.setAttribute("position",new se(r,3)),g.setAttribute("uv",new se(a,2)),g.setIndex(c),g.computeVertexNormals(),g}function $l(i,t){if(i.length<3)return null;const e=new En;i.forEach((s,o)=>{o===0?e.moveTo(s.x,-s.z):e.lineTo(s.x,-s.z)}),e.closePath();const n=new Qi(e);return n.rotateX(-Math.PI/2),n.translate(0,t,0),n}function Vx(i,t,e=null){const n=new le,s=[{x:105,z:37.5},{x:136,z:35.5},{x:147,z:37.5},{x:175,z:51.5},{x:179,z:65},{x:175,z:82},{x:162,z:80},{x:158,z:62},{x:138,z:53},{x:130,z:52},{x:107,z:52.5}],o=s.map(N=>N.x),r=s.map(N=>N.z);t.setMoatZones([{minX:Math.min(...o)-1,maxX:Math.max(...o)+1,minZ:Math.min(...r)-1,maxZ:Math.max(...r)+1,pts:s,rampWidth:2.6,depth:3.6}]);const a=new j({color:1793568,roughness:.9}),c=new j({color:3046706,roughness:.85}),l=new j({color:14668723,roughness:.95,side:be,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),h=new j({color:13358561,roughness:.75}),d=new j({color:959977,roughness:.15,metalness:.3}),f=new j({color:6045747,roughness:.9}),u=new j({color:2255658,roughness:.88}),g=[],x=[],m=(N,U,V,et,st=0,lt=.9)=>{const Gt=t.getSurfaceHeight(N,U);g.push({x:N,y:Gt,z:U,w:V,h:lt,d:et,rotY:st})},p=[],v=(N,U,V,et,st=0)=>{const lt=Math.cos(-st),Gt=Math.sin(-st),Lt=-Gt,Ct=lt,T=V*.5,H=et*.5,J=Math.max(1,Math.ceil(V/8)),$=[],Y=[];for(let bt=0;bt<=J;bt++){const Et=-T+V*bt/J,Nt=N+lt*Et,Vt=U+Gt*Et,Dt=Nt+Lt*H,jt=Vt+Ct*H,ne=Nt-Lt*H,te=Vt-Ct*H,de=t.getSurfaceHeight(Nt,Vt),Qt=Math.max(t.getSurfaceHeight(Dt,jt),de)+.19,qt=Math.max(t.getSurfaceHeight(ne,te),de)+.19;if($.push(Dt,Qt,jt,ne,qt,te),bt<J){const Ne=bt*2;Y.push(Ne,Ne+1,Ne+2),Y.push(Ne+1,Ne+3,Ne+2)}}const pt=new Te;pt.setAttribute("position",new se($,3)),pt.setIndex(Y),pt.computeVertexNormals();const Tt=new S(pt,l);Tt.receiveShadow=!0,Tt.renderOrder=4,n.add(Tt),p.push(Tt)},M=new j({color:1409085,roughness:.95,side:be,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),_=new Zn(90,56,24,16);_.rotateX(-Math.PI/2);const P=_.attributes.position,E={x:125.87,z:85.97},C=-.2888,R=Math.cos(C),y=Math.sin(C);for(let N=0;N<P.count;N++){const U=P.getX(N),V=P.getZ(N)+24,et=E.x+U*R+V*y,st=E.z-U*y+V*R;P.setXYZ(N,et,t.getSurfaceHeight(et,st)+.11,st)}_.computeVertexNormals();const w=new S(_,M);w.receiveShadow=!0,w.renderOrder=1,n.add(w);const b=(N,U={},V=1.5,et=1.6,st=4.6)=>{const lt=N.reduce((T,H)=>T+H.x,0)/N.length,Gt=N.reduce((T,H)=>T+H.z,0)/N.length,Lt=T=>{const H=lt-T.x,J=Gt-T.z,$=Math.hypot(H,J)||1;return{x:T.x+H/$*V,z:T.z+J/$*V}},Ct=N.map(Lt);for(let T=0;T<Ct.length;T++){const H=Ct[T],J=Ct[(T+1)%Ct.length],$=J.x-H.x,Y=J.z-H.z,pt=Math.hypot($,Y),Tt=-Math.atan2(Y,$),bt=U[T];if(bt){const Et=$/(pt||1),Nt=Y/(pt||1),Vt=1.75,Dt=Math.max(Vt+.5,Math.min(pt-Vt-.5,(bt.x-H.x)*Et+(bt.z-H.z)*Nt)),jt=Dt-Vt,ne=H.x+Et*(jt*.5),te=H.z+Nt*(jt*.5);m(ne,te,jt+et*.25,et,Tt,st);const de=pt-(Dt+Vt),Qt=J.x-Et*(de*.5),qt=J.z-Nt*(de*.5);m(Qt,qt,de+et*.25,et,Tt,st)}else{const Et=(H.x+J.x)*.5,Nt=(H.z+J.z)*.5;m(Et,Nt,pt+et*.6,et,Tt,st)}}};b([{x:36.92,z:119.4},{x:73.69,z:129.62},{x:64.09,z:163.91},{x:27.36,z:153.54}],{1:{x:68.46,z:148.43},3:{x:31.69,z:138.21}}),b([{x:153.56,z:152.95},{x:180.4,z:160.6},{x:171.34,z:195.14},{x:144.74,z:187.66}],{1:{x:175.4,z:179.64},3:{x:148.75,z:171.91}});const I=He(15.8919804,49.0930655),D=t.getSurfaceHeight(I.x,I.z),F=new S(new Wt(5.3,5.6,.75,28),h);F.position.set(I.x,D+.375,I.z),F.castShadow=!0,F.receiveShadow=!0,n.add(F);const B=new S(new Wt(4.7,4.7,.78,28),d);B.position.set(I.x,D+.39,I.z),n.add(B);const G=new S(new Wt(.45,.6,1.8,12),h);if(G.position.set(I.x,D+.9,I.z),G.castShadow=!0,n.add(G),e){const N=[];for(let U=0;U<12;U++){const V=U/12*Math.PI*2;N.push({x:I.x+Math.cos(V)*5.6,z:I.z+Math.sin(V)*5.6})}e.addBuilding({minX:I.x-5.6,maxX:I.x+5.6,minZ:I.z-5.6,maxZ:I.z+5.6,roofY:D+2.4,points:N})}const K=.27,O=Math.cos(K),rt=Math.sin(K),vt=(N,U,V,et)=>({x:N+V*O-et*rt,z:U+V*rt+et*O}),zt=8.45,Pt=(N,U,V,et,st,lt,Gt=.4)=>{const Lt=Math.hypot(st-V,lt-et),Ct=Math.max(1,Math.ceil(Lt/1.2));for(let T=0;T<Ct;T++){const H=(T+.5)/Ct,J=V+(st-V)*H,$=et+(lt-et)*H,Y=vt(N,U,J,$);if(Math.hypot(Y.x-I.x,Y.z-I.z)<zt)continue;const pt=Math.atan2(lt-et,st-V);m(Y.x,Y.z,Lt/Ct+.08,Gt,-K-pt,.54)}},mt=(N,U,V,et,st,lt,Gt=.42,Lt=!0)=>{const T=Math.abs(st-et)*V/lt+.08;for(let H=0;H<lt;H++){const J=et+(st-et)*(H+.5)/lt,$=N+Math.cos(J)*V,Y=U+Math.sin(J)*V;Lt&&Math.hypot($-I.x,Y-I.z)<zt||m($,Y,T,Gt,Math.PI/2-J,.54)}},W=.28,tt=[{cx:100.5,cz:144.2,w:15,d:17,arcStart:K+Math.PI+W,arcEnd:K+Math.PI*1.5-W},{cx:122.2,cz:150.4,w:15,d:17,arcStart:K+Math.PI*1.5+W,arcEnd:K+Math.PI*2-W},{cx:115.6,cz:173.8,w:15,d:17,arcStart:K+W,arcEnd:K+Math.PI*.5-W},{cx:93.8,cz:167.4,w:15,d:17,arcStart:K+Math.PI*.5+W,arcEnd:K+Math.PI-W}];for(const N of tt)mt(I.x,I.z,8.6,N.arcStart,N.arcEnd,10,.44,!1);for(const N of tt){const U=N.w*.5,V=N.d*.5;Pt(N.cx,N.cz,-U,-V,U,-V,.44),Pt(N.cx,N.cz,-U,V,U,V,.44),Pt(N.cx,N.cz,-U,-V,-U,V,.44),Pt(N.cx,N.cz,U,-V,U,V,.44);const et=U*.68,st=V*.68;Pt(N.cx,N.cz,-et,-st,-1.3,-st,.36),Pt(N.cx,N.cz,1.3,-st,et,-st,.36),Pt(N.cx,N.cz,-et,st,-1.3,st,.36),Pt(N.cx,N.cz,1.3,st,et,st,.36),Pt(N.cx,N.cz,-et,-st,-et,-1.4,.36),Pt(N.cx,N.cz,-et,1.4,-et,st,.36),Pt(N.cx,N.cz,et,-st,et,-1.4,.36),Pt(N.cx,N.cz,et,1.4,et,st,.36);const lt=vt(N.cx,N.cz,0,0);mt(lt.x,lt.z,2.2,0,Math.PI*2,14,.36,!0),mt(lt.x,lt.z,.85,0,Math.PI*2,8,.34,!0);for(const[Gt,Lt]of[[-U*.42,-V*.42],[U*.42,-V*.42],[-U*.42,V*.42],[U*.42,V*.42]]){const Ct=vt(N.cx,N.cz,Gt,Lt);mt(Ct.x,Ct.z,1.55,0,Math.PI*1.55,8,.34,!0)}Pt(N.cx,N.cz,-U*.88,0,-2.3,0,.36),Pt(N.cx,N.cz,2.3,0,U*.88,0,.36),Pt(N.cx,N.cz,0,-V*.88,0,-2.3,.36),Pt(N.cx,N.cz,0,2.3,0,V*.88,.36)}const ot=new De(.68,10,8),at=[[85.2,132.5],[83.6,138.8],[82,145.2],[80.4,151.5],[79.2,157.5],[77.6,163.8],[76,170.2],[88.8,133.5],[87.2,139.8],[85.6,146.2],[82.8,158.5],[81.2,164.8],[79.6,171.2],[136.5,146.5],[134.9,152.8],[133.3,159.2],[131.8,169.5],[130.2,175.8],[128.6,182.2],[140.2,147.5],[138.6,153.8],[137,160.2],[135.4,170.5],[133.8,176.8],[132.2,183.2]],_t=new vs(ot,c,at.length);_t.castShadow=!0,_t.receiveShadow=!0;const wt=new Ge;at.forEach(([N,U],V)=>{const et=t.getSurfaceHeight(N,U);wt.position.set(N,et+.36,U),wt.scale.set(1,.62,1),wt.updateMatrix(),_t.setMatrixAt(V,wt.matrix)}),_t.instanceMatrix.needsUpdate=!0,n.add(_t);const gt=He(15.8890079,49.0917934);t.getSurfaceHeight(gt.x,gt.z);const kt=new mr(6.4,13.5,48,2);kt.rotateX(-Math.PI/2);const X=kt.attributes.position;for(let N=0;N<X.count;N++){const U=gt.x+X.getX(N),V=gt.z+X.getZ(N);X.setY(N,t.getSurfaceHeight(U,V)+.2)}kt.computeVertexNormals();const it=new S(kt,l);it.position.set(gt.x,0,gt.z),it.receiveShadow=!0,it.renderOrder=4,n.add(it),p.push(it);const L=6.5,yt=24,ut=2*Math.PI*L/yt+.25;for(let N=0;N<yt;N++){const U=N/yt*Math.PI*2,V=gt.x+Math.cos(U)*L,et=gt.z+Math.sin(U)*L;m(V,et,ut,1.2,Math.PI/2-U,1.35)}const It=[{angle:-2.731,len:167},{angle:-2.133,len:123},{angle:-1.39,len:142},{angle:-.49,len:135},{angle:2.684,len:109}];for(const N of It){const U=Math.cos(N.angle),V=Math.sin(N.angle),et=13,st=(et+N.len)/2,lt=N.len-et,Gt=gt.x+U*st,Lt=gt.z+V*st;v(Gt,Lt,lt,3.4,-N.angle);const Ct=-V,T=U;for(const H of[-1,1])for(let J=et+8;J<N.len-13;J+=11){const $=gt.x+U*J+Ct*H*4.5,Y=gt.z+V*J+T*H*4.5;x.push({x:$,y:t.getSurfaceHeight($,Y),z:Y,scale:.85+Math.abs(Math.sin(J+N.angle))*.45})}}const Mt=[[-4.3,186.9],[-6.2,208.1],[-5.3,217.4],[6.2,240.2],[12.6,253.7],[18.3,280.2],[21.7,301.9],[22.9,323.7],[20,335.3],[16.9,343],[7.2,358.9],[-.5,370],[-11.4,379.8],[-31.5,396.1],[-47.1,407.8],[-63.9,418.3],[-79.4,427.9],[-92.2,434.2],[-113.4,443.7],[-122.1,445.3],[-135.4,442.4],[-160.1,436.5],[-163.9,432],[-181,400.8],[-206.4,349.3],[-261.7,234.7],[-174.5,197.1],[-130.4,178.1],[-83.3,161.7],[-4.3,186.9]];for(let N=0;N<Mt.length-1;N++){const[U,V]=Mt[N],[et,st]=Mt[N+1],lt=et-U,Gt=st-V,Lt=Math.hypot(lt,Gt),Ct=Math.max(1,Math.floor(Lt/14));for(let T=0;T<Ct;T++){const H=(T+.5)/Ct,J=U+lt*H,$=V+Gt*H,Y=gt.x-J,pt=gt.z-$,Tt=Math.hypot(Y,pt)||1,bt=J+Y/Tt*3.6,Et=$+pt/Tt*3.6;x.push({x:bt,y:t.getSurfaceHeight(bt,Et),z:Et,scale:.9+Math.abs(Math.sin(bt*.1+Et*.1))*.35})}}if(g.length>0){const N=new k(1,1,1),U=new vs(N,a,g.length);U.castShadow=!0,U.receiveShadow=!0;const V=new Ge;if(g.forEach((et,st)=>{V.position.set(et.x,et.y+et.h/2,et.z),V.rotation.set(0,et.rotY,0),V.scale.set(et.w,et.h,et.d),V.updateMatrix(),U.setMatrixAt(st,V.matrix)}),U.instanceMatrix.needsUpdate=!0,n.add(U),e)for(const et of g){const st=et.w*.5,lt=et.d*.5,Gt=Math.cos(et.rotY),Lt=Math.sin(et.rotY),Ct=[[-st,-lt],[st,-lt],[st,lt],[-st,lt]].map(([J,$])=>({x:et.x+J*Gt+$*Lt,z:et.z-J*Lt+$*Gt})),T=Ct.map(J=>J.x),H=Ct.map(J=>J.z);e.addBuilding({minX:Math.min(...T),maxX:Math.max(...T),minZ:Math.min(...H),maxZ:Math.max(...H),roofY:et.y+et.h*.5,points:Ct})}}if(x.length>0){const N=new Wt(.22,.32,3,7),U=new Xn(2.3,1),V=new vs(N,f,x.length),et=new vs(U,u,x.length);V.castShadow=!0,et.castShadow=!0,et.receiveShadow=!0;const st=new Ge;if(x.forEach((lt,Gt)=>{st.position.set(lt.x,lt.y+1.5*lt.scale,lt.z),st.rotation.set(0,Gt*.7,0),st.scale.setScalar(lt.scale),st.updateMatrix(),V.setMatrixAt(Gt,st.matrix),st.position.set(lt.x,lt.y+4*lt.scale,lt.z),st.scale.set(lt.scale,lt.scale*1.15,lt.scale),st.updateMatrix(),et.setMatrixAt(Gt,st.matrix)}),V.instanceMatrix.needsUpdate=!0,et.instanceMatrix.needsUpdate=!0,n.add(V),n.add(et),e)for(const lt of x){const Gt=.35*lt.scale;e.addBuilding({minX:lt.x-Gt,maxX:lt.x+Gt,minZ:lt.z-Gt,maxZ:lt.z+Gt,roofY:lt.y+5.5*lt.scale})}}const Bt=new j({color:12366755,roughness:.9}),Rt=new j({color:7893356,roughness:.85}),z=4,A=.7,q=[{h:z,pts:[{x:-271.3,z:233.4},{x:-166.3,z:442},{x:-151.2,z:472.1},{x:-135.7,z:479.2},{x:-1.6,z:389.8},{x:33.3,z:365.4},{x:39,z:365.7},{x:44.6,z:372.9},{x:133.86,z:303.74}]},{h:z,pts:[{x:136.51,z:301.62},{x:180.1,z:265.8},{x:184.9,z:240.3},{x:187.2,z:236.2}]},{h:z,pts:[{x:190.9,z:226.6},{x:190.6,z:217},{x:185.3,z:210.3},{x:189.5,z:158.3}]},{h:z,pts:[{x:189.6,z:153},{x:189.7,z:129.7}]},{h:z,pts:[{x:189.7,z:127.1},{x:189.6,z:121.1},{x:187.9,z:98.7},{x:185.1,z:81.1},{x:181.3,z:64.1},{x:179,z:54.9},{x:176.5,z:50.3},{x:174.9,z:49.1},{x:147.8,z:36},{x:145.2,z:33.2}]},{h:2,pts:[{x:138.5,z:31.2},{x:131.5,z:31.8},{x:125.6,z:32},{x:103.8,z:34.7},{x:94.6,z:25},{x:91,z:27.5},{x:87.8,z:29.5},{x:55.5,z:48},{x:49.5,z:51.5},{x:64.5,z:62.5}]},{h:4.5,pts:[{x:74.5,z:107.5,h:4.5},{x:27.5,z:107.5,h:4.5},{x:18.5,z:107.8,h:4.5},{x:.5,z:104.2,h:4},{x:-5.5,z:102.6,h:3.6},{x:-22.2,z:97.6,h:3.4},{x:-30.5,z:95.6,h:3.2},{x:-37.2,z:92.8,h:3.2},{x:-45.2,z:90,h:3},{x:-55,z:80.5,h:3},{x:-65.5,z:73.8,h:3},{x:-83.5,z:56.5,h:2.8},{x:-91.5,z:68,h:2},{x:-101,z:82,h:1.2},{x:-110.5,z:96,h:.35}]}],nt=[];if(q.forEach(({h:N,pts:U})=>{for(let V=0;V<U.length-1;V++){const et=U[V],st=U[V+1],lt=et.h??N,Gt=st.h??N,Lt=st.x-et.x,Ct=st.z-et.z,T=Math.hypot(Lt,Ct),H=Math.abs(lt-Gt)>.05?4:12,J=Math.max(1,Math.ceil(T/H)),$=-Math.atan2(Ct,Lt);for(let Y=0;Y<J;Y++){const pt=Y/J,Tt=(Y+1)/J,bt=(pt+Tt)*.5,Et=et.x+Lt*pt,Nt=et.z+Ct*pt,Vt=et.x+Lt*Tt,Dt=et.z+Ct*Tt,jt=(Et+Vt)*.5,ne=(Nt+Dt)*.5,te=Math.hypot(Vt-Et,Dt-Nt)+.15,de=t.getSurfaceHeight(jt,ne),Qt=t.getMoatCarve?t.getMoatCarve(jt,ne):0,qt=de,pe=lt+(Gt-lt)*bt+Qt;if(nt.push({x:jt,y:qt,z:ne,len:te,rotY:$,h:pe}),e){const Ae=A*.5,_e=-Math.sin(-$)*Ae,Me=Math.cos(-$)*Ae,xe=[{x:Et+_e,z:Nt+Me},{x:Vt+_e,z:Dt+Me},{x:Vt-_e,z:Dt-Me},{x:Et-_e,z:Nt-Me}];e.addBuilding({minX:Math.min(Et,Vt)-Ae,maxX:Math.max(Et,Vt)+Ae,minZ:Math.min(Nt,Dt)-Ae,maxZ:Math.max(Nt,Dt)+Ae,roofY:qt+pe,points:xe})}}}}),nt.length>0){const N=new k(1,1,1),U=new vs(N,Bt,nt.length),V=new vs(N,Rt,nt.length);U.castShadow=!0,U.receiveShadow=!0,V.castShadow=!0,V.receiveShadow=!0;const et=new Ge,st=8;nt.forEach((lt,Gt)=>{const Lt=lt.h,Ct=Lt+st;et.position.set(lt.x,lt.y+(Lt-st)*.5-.1,lt.z),et.rotation.set(0,lt.rotY,0),et.scale.set(lt.len,Ct,A),et.updateMatrix(),U.setMatrixAt(Gt,et.matrix),et.position.set(lt.x,lt.y+Lt-.04,lt.z),et.scale.set(lt.len+.04,.18,A+.16),et.updateMatrix(),V.setMatrixAt(Gt,et.matrix)}),U.instanceMatrix.needsUpdate=!0,V.instanceMatrix.needsUpdate=!0,n.add(U),n.add(V)}const ht=[[{x:103.5,z:35.5},{x:94.5,z:26.5},{x:56.5,z:48.5},{x:65.5,z:61.5},{x:84,z:62},{x:99,z:50}]];for(const N of ht){const U=new En;N.forEach((lt,Gt)=>{Gt===0?U.moveTo(lt.x,-lt.z):U.lineTo(lt.x,-lt.z)}),U.closePath();const V=new Qi(U);V.rotateX(-Math.PI/2);const et=V.attributes.position;for(let lt=0;lt<et.count;lt++){const Gt=et.getX(lt),Lt=et.getZ(lt);et.setY(lt,t.getSurfaceHeight(Gt,Lt)+.12)}V.computeVertexNormals();const st=new S(V,M);st.receiveShadow=!0,st.renderOrder=1,n.add(st)}const ct=[[92,33.5,1.15],[84,38,1.05],[76.5,43.5,1.2],[69,49.5,.95],[88,45,1],[79.5,52,1.1]];for(const[N,U,V]of ct){const et=t.getSurfaceHeight(N,U),st=new S(new Wt(.2*V,.3*V,2.8*V,7),f);st.position.set(N,et+1.4*V,U),st.castShadow=!0,n.add(st);const lt=new S(new Xn(2.1*V,1),u);if(lt.position.set(N,et+3.8*V,U),lt.scale.set(1,1.12,1),lt.castShadow=!0,lt.receiveShadow=!0,n.add(lt),e){const Gt=.34*V;e.addBuilding({minX:N-Gt,maxX:N+Gt,minZ:U-Gt,maxZ:U+Gt,roofY:et+5.5*V})}}const Ut=[[96.5,33,.9],[90,39.5,1.05],[81.5,46.5,.9],[73.5,55,1],[64,52.5,.85],[93.5,48,.85]];for(const[N,U,V]of Ut){const et=t.getSurfaceHeight(N,U),st=new S(new Xn(.85*V,1),a);st.position.set(N,et+.52*V,U),st.scale.set(1.2,.78,1.2),st.castShadow=!0,st.receiveShadow=!0,n.add(st)}const St=new j({color:3706428,roughness:.86});[[176.2,60,.9],[178,70.5,1.05],[176,81.5,1.15],[182.2,87.5,.95],[177.5,96,1.2],[184.5,104.5,1],[175,107,1.25],[166,111,1.1],[182,116.5,1.15],[171.5,119.5,.95],[159.5,117.5,1.2],[178.5,128,1.3],[166,129.5,1.05],[154,124.5,1.15],[184.5,134.5,.9],[172,138.5,1.2],[160.5,137,1],[179,143,1.05],[-4,118,1.05],[-11,115.5,.95],[-15.5,124,1.1],[3.5,117.5,1],[7.5,124,.9],[15.5,119.5,1.15],[21,126.5,.95],[-13,136.5,1.05],[-21.5,135,1.15],[1,141,.95],[12.5,145.5,1.1],[22.5,148.5,.9],[182,169.5,.95],[180,177.5,1.05],[178.5,186.5,1],[177,195.5,1.1],[181.5,204.5,.95],[183.5,213.5,1.05],[177.5,218.5,1.1],[48.5,290,1.1],[58,288.5,1.25],[69,291.5,1],[81,294,1.3],[93,295,1.15],[105,295.5,.95],[52.5,303,1.2],[64.5,304.5,1.05],[76.5,306,1.35],[89.5,307,1],[100.5,304,1.15],[57.5,317,1.1],[69.5,319.5,1.25],[81,318,.95],[62,330,1.05],[-142,370,1.25],[-132,352,1.05],[-125,388,1.35],[-116,342,1.15],[-112,368,.95],[-108,405,1.3],[-98,335,1.2],[-94,360,1.4],[-90,390,1.05],[-82,412,1.25],[-76,345,1.1],[-72,375,1.35],[-64,328,1],[-60,395,1.2],[-52,352,1.3],[-44,378,1.05],[-34,335,1.25],[-26,362,1.15],[-18.5,-21.5,1.35],[-11,-23,1.5],[-4.5,-18.5,1.25],[-12.5,-12,1.4],[-5,-6.5,1.3],[-6,12.5,1.55],[2,14,1.3],[-8.5,23,1.45],[1.5,25.5,1.6],[-5.5,34,1.35],[3.5,36.5,1.45],[-12,39.5,1.25],[-17.5,48,1.5],[-7.5,46.5,1.35],[2.5,49,1.25],[-21,58,1.4],[-11.5,59.5,1.6],[-1.5,57.5,1.3],[-23.5,70,1.55],[-13.5,72,1.35],[-4,69.5,1.45],[-18,82,1.3],[-7.5,83,1.5]].forEach(([N,U,V],et)=>{const st=t.getSurfaceHeight(N,U),lt=new S(new Wt(.19*V,.29*V,2.7*V,7),f);lt.position.set(N,st+1.35*V,U),lt.castShadow=!0,n.add(lt);const Gt=et%2===0?u:St,Lt=new S(new Xn(2.05*V,1),Gt);if(Lt.position.set(N,st+3.7*V,U),Lt.scale.set(1.05,1.12,.98),Lt.rotation.y=et*1.37%(Math.PI*2),Lt.castShadow=!0,Lt.receiveShadow=!0,n.add(Lt),e){const Ct=.34*V;e.addBuilding({minX:N-Ct,maxX:N+Ct,minZ:U-Ct,maxZ:U+Ct,roofY:st+5.4*V})}});const oe=new j({color:8145453,roughness:.85}),At=new j({color:4860952,roughness:.9}),Xt=new j({color:16317180,roughness:.72}),ee=new j({color:14870768,roughness:.65}),ie=new j({color:1976635,roughness:.5,metalness:.65}),Kt=({start:N,end:U,width:V=3.2,archH:et=1.4,plankCount:st=30,postStep:lt=3,deckMat:Gt,railMat:Lt})=>{const Ct=U.x-N.x,T=U.z-N.z,H=Math.hypot(Ct,T),J=Math.atan2(T,Ct),$=(t.getSurfaceHeight(N.x,N.z)+t.getSurfaceHeight(U.x,U.z))*.5+.14,Y=-Math.sin(J),pt=Math.cos(J),Tt=new le;for(let bt=0;bt<st;bt++){const Et=(bt+.5)/st,Nt=Math.sin(Et*Math.PI)*et,Vt=Math.atan2(Math.cos(Et*Math.PI)*Math.PI*et,H),Dt=N.x+Ct*Et,jt=N.z+T*Et,ne=$+Nt,te=new S(new k(H/st+.03,.12,V),Gt);if(te.position.set(Dt,ne,jt),te.rotation.y=-J,te.rotation.z=Vt,te.castShadow=!0,te.receiveShadow=!0,Tt.add(te),bt%lt===0||bt===st-1)for(const de of[-1,1]){const Qt=new S(new k(.11,1.05,.11),Lt);Qt.position.set(Dt+Y*de*(V*.46),ne+.52,jt+pt*de*(V*.46)),Qt.castShadow=!0,Tt.add(Qt)}}for(let bt=0;bt<st-1;bt++){const Et=(bt+.5)/st,Nt=(bt+1.5)/st,Vt=$+Math.sin(Et*Math.PI)*et+1.02,Dt=$+Math.sin(Nt*Math.PI)*et+1.02,jt=Ct*(Nt-Et),ne=T*(Nt-Et),te=Dt-Vt,de=Math.hypot(jt,ne,te);for(const Qt of[-1,1]){const qt=N.x+Ct*((Et+Nt)*.5)+Y*Qt*(V*.46),Ne=N.z+T*((Et+Nt)*.5)+pt*Qt*(V*.46),pe=(Vt+Dt)*.5,Ae=new S(new k(de+.04,.09,.1),Lt);Ae.position.set(qt,pe,Ne),Ae.rotation.y=-J,Ae.rotation.z=Math.atan2(te,Math.hypot(jt,ne)),Ae.castShadow=!0,Tt.add(Ae)}}n.add(Tt),t.addBridgeSurface({ax:N.x,az:N.z,bx:U.x,bz:U.z,halfWidth:V*.5,getHeightAtT:bt=>$+Math.sin(bt*Math.PI)*et+.06})};Kt({start:{x:119.5,z:292.1},end:{x:133.2,z:301.2},width:3.2,archH:1.35,plankCount:26,postStep:3,deckMat:oe,railMat:At}),Kt({start:{x:100.8,z:186.5},end:{x:94.2,z:212},width:3.2,archH:1.65,plankCount:36,postStep:4,deckMat:Xt,railMat:ee}),Kt({start:{x:-2.7,z:181.6},end:{x:3.7,z:159.7},width:3.2,archH:1.45,plankCount:30,postStep:3,deckMat:oe,railMat:At}),Kt({start:{x:10.68,z:237.6},end:{x:24.24,z:231.12},width:3.2,archH:1.25,plankCount:24,postStep:3,deckMat:oe,railMat:At});const ge=[{x:133.86,z:303.74,openDir:-1},{x:136.51,z:301.62,openDir:1}],ae=-Math.atan2(301.62-303.74,136.51-133.86);for(const N of ge){const U=t.getSurfaceHeight(N.x,N.z),V=new S(new k(.95,4.35,.95),Bt);V.position.set(N.x,U+2.1,N.z),V.rotation.y=ae,V.castShadow=!0,V.receiveShadow=!0,n.add(V);const et=new S(new k(1.12,.22,1.12),Rt);et.position.set(N.x,U+4.35,N.z),et.rotation.y=ae,et.castShadow=!0,n.add(et);const st=new le;st.position.set(N.x,U,N.z),st.rotation.y=ae+N.openDir*1.15;const lt=new S(new k(1.45,2.2,.08),ie);lt.position.set(-N.openDir*.72,1.25,0),lt.castShadow=!0,st.add(lt),n.add(st)}const he=new j({color:988970,roughness:.4,metalness:.75}),Q=[{x:189.5,z:158.3,openDir:1},{x:189.6,z:153,openDir:-1}],Ht=Math.PI/2;for(const N of Q){const U=t.getSurfaceHeight(N.x,N.z),V=new S(new k(1.05,4.45,1.05),Bt);V.position.set(N.x,U+2.15,N.z),V.castShadow=!0,V.receiveShadow=!0,n.add(V);const et=new S(new k(1.22,.24,1.22),Rt);et.position.set(N.x,U+4.45,N.z),et.castShadow=!0,n.add(et);const st=new le;st.position.set(N.x,U,N.z),st.rotation.y=Ht+N.openDir*1.3;const lt=2.4,Gt=new S(new k(lt,.1,.08),he);Gt.position.set(N.openDir*(lt*.5),3.15,0),st.add(Gt);const Lt=new S(new k(lt,.12,.08),he);Lt.position.set(N.openDir*(lt*.5),.35,0),st.add(Lt);for(let Ct=0;Ct<=7;Ct++){const T=N.openDir*(.15+Ct/7*(lt-.25)),H=new S(new Wt(.035,.035,2.95,6),he);H.position.set(T,1.75,0),H.castShadow=!0,st.add(H)}n.add(st)}const dt=189.7,xt=128.4,Yt=t.getSurfaceHeight(dt,xt),Ft=new le;Ft.position.set(dt,Yt,xt),Ft.rotation.y=Math.PI/2;const $t=2.6,we=2.6,Fe=new S(new k($t,.1,.08),he);Fe.position.set(0,we,0),Fe.castShadow=!0,Ft.add(Fe);const ve=new S(new k($t,.07,.07),he);ve.position.set(0,we*.52,0),ve.castShadow=!0,Ft.add(ve);const Qe=new S(new k($t,.1,.08),he);Qe.position.set(0,.15,0),Qe.castShadow=!0,Ft.add(Qe);for(const N of[-$t*.5,$t*.5]){const U=new S(new k(.1,we,.1),he);U.position.set(N,we*.5+.05,0),U.castShadow=!0,Ft.add(U)}for(let N=1;N<9;N++){const U=-$t*.5+N/9*$t,V=new S(new Wt(.032,.032,we-.12,6),he);V.position.set(U,we*.5+.08,0),V.castShadow=!0,Ft.add(V)}n.add(Ft),e&&e.addBuilding({minX:dt-.35,maxX:dt+.35,minZ:xt-$t*.5,maxZ:xt+$t*.5,roofY:Yt+we+1});const nn=({start:N,end:U,roadW:V=7.6,roadColor:et=4148059,archLift:st=.24})=>{const lt=U.x-N.x,Gt=U.z-N.z,Lt=Math.hypot(lt,Gt),Ct=Math.atan2(Gt,lt),T=-Math.sin(Ct),H=Math.cos(Ct),J=t.getSurfaceHeight(N.x,N.z)+.26,$=t.getSurfaceHeight(U.x,U.z)+.26,Y=_e=>(1-_e)*J+_e*$+Math.sin(_e*Math.PI)*st,pt=new j({color:et,roughness:.9,side:be,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),Tt=12,bt=V*.5,Et=bt+.5,Nt=[],Vt=[],Dt=[],jt=[];for(let _e=0;_e<=Tt;_e++){const Me=_e/Tt,xe=N.x+lt*Me,re=N.z+Gt*Me,Ue=Y(Me);if(Nt.push(xe+T*bt,Ue,re+H*bt),Nt.push(xe-T*bt,Ue,re-H*bt),Dt.push(xe+T*Et,Ue-.04,re+H*Et),Dt.push(xe-T*Et,Ue-.04,re-H*Et),Dt.push(xe+T*Et,Ue-.52,re+H*Et),Dt.push(xe-T*Et,Ue-.52,re-H*Et),_e<Tt){const Oe=_e*2;Vt.push(Oe,Oe+1,Oe+2,Oe+1,Oe+3,Oe+2);const Re=_e*4,Ee=(_e+1)*4;jt.push(Re,Re+1,Ee,Re+1,Ee+1,Ee),jt.push(Re,Ee,Re+2,Re+2,Ee,Ee+2),jt.push(Re+1,Re+3,Ee+1,Re+3,Ee+3,Ee+1)}}const ne=new Te;ne.setAttribute("position",new se(Nt,3)),ne.setIndex(Vt),ne.computeVertexNormals();const te=new S(ne,pt);te.receiveShadow=!0,te.renderOrder=5,n.add(te);const de=new Te;de.setAttribute("position",new se(Dt,3)),de.setIndex(jt),de.computeVertexNormals();const Qt=new S(de,Bt);Qt.castShadow=!0,Qt.receiveShadow=!0,n.add(Qt);const qt=new le,Ne=Math.atan2($-J,Lt),pe=(N.x+U.x)*.5,Ae=(N.z+U.z)*.5;qt.position.set(pe,(J+$)*.5+st*.5,Ae),qt.rotation.order="YXZ",qt.rotation.y=-Ct,qt.rotation.z=Ne;for(const _e of[-1,1]){const Me=_e*(bt+.25),xe=new S(new k(Lt,.92,.44),Bt);xe.position.set(0,.42,Me),xe.castShadow=!0,xe.receiveShadow=!0,qt.add(xe);const re=new S(new k(Lt+.1,.14,.56),Rt);re.position.set(0,.92,Me),re.castShadow=!0,qt.add(re);for(const Ue of[-Lt*.5+.35,0,Lt*.5-.35]){const Oe=new S(new k(.7,1.15,.68),Rt);Oe.position.set(Ue,.5,Me),Oe.castShadow=!0,qt.add(Oe)}}n.add(qt),t.addBridgeSurface({ax:N.x,az:N.z,bx:U.x,bz:U.z,halfWidth:bt+.3,getHeightAtT:Y})};nn({start:{x:196.17,z:214.96},end:{x:193.39,z:244.91},roadW:7.6,roadColor:4148059,archLift:.28}),nn({start:{x:-274.95,z:235.65},end:{x:-285.01,z:215.68},roadW:6.6,roadColor:4674921,archLift:.18}),nn({start:{x:332.69,z:61.54},end:{x:320.4,z:61.54},roadW:7.6,roadColor:4148059,archLift:.22}),nn({start:{x:141.85,z:32.19},end:{x:134.73,z:56.15},roadW:6.4,roadColor:6583435,archLift:.32});const zi=t.getSurfaceHeight(134.73,56.15);for(const N of[{x:131.05,z:55.05,dir:1},{x:138.4,z:57.25,dir:-1}]){const U=new le;U.position.set(N.x,zi,N.z),U.rotation.y=-.2888+N.dir*1.15;const V=3.5,et=new S(new k(V,.12,.09),he);et.position.set(N.dir*(V*.5),3.1,0),U.add(et);const st=new S(new k(V,.09,.08),he);st.position.set(N.dir*(V*.5),1.65,0),U.add(st);const lt=new S(new k(V,.14,.09),he);lt.position.set(N.dir*(V*.5),.3,0),U.add(lt);for(let Gt=0;Gt<=10;Gt++){const Lt=N.dir*(.15+Gt/10*(V-.3)),Ct=new S(new Wt(.038,.038,3.05,6),he);Ct.position.set(Lt,1.72,0),Ct.castShadow=!0,U.add(Ct)}n.add(U)}const Di=new j({color:2386729,roughness:.88}),Mn=new j({color:1461798,roughness:.9}),Jn=(N,U)=>{const V=U.x-N.x,et=U.z-N.z,st=Math.hypot(V,et),lt=Math.atan2(et,V),Gt=-Math.sin(lt),Lt=Math.cos(lt),Ct=.08,T=.92,H=st*(T-Ct),J=Math.max(4,Math.floor(H/4.6));for(const $ of[-1,1]){const Y=Gt*$*3.1,pt=Lt*$*3.1,Tt=6;for(let bt=0;bt<Tt;bt++){const Et=Ct+(T-Ct)*bt/Tt,Nt=Ct+(T-Ct)*(bt+1)/Tt,Vt=(Et+Nt)*.5,Dt=N.x+V*Vt+Y,jt=N.z+et*Vt+pt,ne=t.getSurfaceHeight(Dt,jt),te=H/Tt+.08,de=new S(new k(te,3.6,2.2),Di);de.position.set(Dt,ne+2.2+1.8,jt),de.rotation.y=-lt,de.castShadow=!0,de.receiveShadow=!0,n.add(de)}for(let bt=0;bt<=J;bt++){const Et=Ct+(T-Ct)*bt/J,Nt=N.x+V*Et+Y,Vt=N.z+et*Et+pt,Dt=t.getSurfaceHeight(Nt,Vt),jt=new S(new Wt(.18,.24,2.4,7),f);jt.position.set(Nt,Dt+1.2,Vt),jt.castShadow=!0,n.add(jt),e&&e.addBuilding({minX:Nt-.3,maxX:Nt+.3,minZ:Vt-.3,maxZ:Vt+.3,roofY:Dt+5.5})}}};Jn({x:73.99,z:211.38},{x:57.96,z:276.64}),Jn({x:114.86,z:223.16},{x:98.76,z:287.29});const Ui=[[118.5,232,1.15],[125,234.5,1],[132,236,1.25],[139.5,238.5,.95],[146.5,241,1.1],[152.5,243.5,.9],[116.5,240,1.3],[123.5,242.5,1.05],[130.5,245,1.2],[138,246.5,1.35],[145,248.5,1],[114.5,249,1.1],[121.5,251.5,1.25],[129,253,.95],[136.5,254.5,1.15],[143,255,.9],[112,257.5,1.2],[119.5,259.5,1.05],[127,260.5,1.3],[133.5,262,1],[109.5,266,1.15],[117,267.5,1.25],[124,269,.95],[107,274.5,1.05],[114,275.5,1.2],[105,281.5,.95]];for(const[N,U,V]of Ui){const et=t.getSurfaceHeight(N,U),st=new S(new Wt(.16*V,.26*V,2.8*V,7),f);st.position.set(N,et+1.4*V,U),st.castShadow=!0,n.add(st);for(const[lt,Gt,Lt]of[[2.8,1.85,3],[4.5,1.45,2.7],[6,1,2.3]]){const Ct=new S(new ui(Gt*V,Lt*V,9),Mn);Ct.position.set(N,et+lt*V,U),Ct.castShadow=!0,Ct.receiveShadow=!0,n.add(Ct)}if(e){const lt=.32*V;e.addBuilding({minX:N-lt,maxX:N+lt,minZ:U-lt,maxZ:U+lt,roofY:et+7.2*V})}}return i.add(n),{hedgeCount:g.length,treeCount:x.length,walkMeshes:p}}class Wx{constructor(t,e,n){this.terrain=e,this.collisionWorld=n,this.position=new Z(201.5,0,13),this.velocityY=0,this.onGround=!0,this.yaw=0,this.radius=.45,this.active=!0,this.flying=!1,this.indoorMode=!1,this.flyBoost=1,this.walkPhase=0,this.touchMoveX=0,this.touchMoveY=0,this.landmarkGroup=null,this.groundMeshes=null,this.indoorCollisionWorld=null,this.cars=null,this.raycaster=new bc,this.downDir=new Z(0,-1,0),this.rayOrigin=new Z,this.mesh=this.createCharacterMesh(),t.add(this.mesh),this.snapToTerrain()}setLandmarkGroup(t){this.landmarkGroup=t}setGroundMeshes(t){this.groundMeshes=t}setRoofMeshes(t){this.roofMeshes=t||[]}setIndoorCollisionWorld(t){this.indoorCollisionWorld=t}getRoadSurfaceHeight(t,e,n){var o;if(!((o=this.groundMeshes)!=null&&o.length)||this.indoorMode)return-1/0;this.rayOrigin.set(t,n+1.4,e),this.raycaster.set(this.rayOrigin,this.downDir),this.raycaster.far=4;const s=this.raycaster.intersectObjects(this.groundMeshes,!1);return s.length>0?s[0].point.y+.03:-1/0}getRoofSurfaceHeight(t,e,n){var o;if(!((o=this.roofMeshes)!=null&&o.length)||this.indoorMode)return-1/0;this.rayOrigin.set(t,n+1.4,e),this.raycaster.set(this.rayOrigin,this.downDir),this.raycaster.far=6;const s=this.raycaster.intersectObjects(this.roofMeshes,!1);return s.length>0?s[0].point.y+.02:-1/0}setCars(t){this.cars=t}resolveCarCollisions(){if(!this.cars||this.indoorMode)return-1/0;let t=-1/0;for(let e=0;e<this.cars.length;e++){const n=this.cars[e],s=this.position.x-n.position.x,o=this.position.z-n.position.z;if(s*s+o*o>12)continue;const r=Math.cos(n.heading),a=Math.sin(n.heading),c=s*r-o*a,l=s*a+o*r,h=.88+this.radius,d=(n.modelType==="roomster"?2.12:1.78)+this.radius,f=n.position.y+(n.modelType==="roomster"?1.52:1.4);if(Math.abs(c)<h&&Math.abs(l)<d)if(this.position.y>=f-.35)f>t&&(t=f);else{const u=h-Math.abs(c),g=d-Math.abs(l);let x=0,m=0;u<g?x=c>=0?u:-u:m=l>=0?g:-g,this.position.x+=x*r+m*a,this.position.z+=-x*a+m*r}}return t}getCustomLandmarkHeight(t,e,n){if(!this.landmarkGroup||this.indoorMode)return-1/0;this.rayOrigin.set(t,n+1.4,e),this.raycaster.set(this.rayOrigin,this.downDir),this.raycaster.far=80;const s=this.raycaster.intersectObjects(this.landmarkGroup.children,!0);return s.length>0?s[0].point.y:-1/0}createCharacterMesh(){const t=new le,e=new j({color:16040595,roughness:.62}),n=new j({color:3876378,roughness:.78}),s=new j({color:16317180,roughness:.25}),o=new j({color:1976635,roughness:.25}),r=new j({color:223649,roughness:.58}),a=new j({color:481669,roughness:.65}),c=new j({color:14742270,roughness:.68}),l=new j({color:1976635,roughness:.76}),h=new j({color:1120295,roughness:.55}),d=new j({color:14870768,roughness:.7}),f=[new ft(.01,0),new ft(.19,.02),new ft(.205,.14),new ft(.195,.28),new ft(.225,.46),new ft(.215,.6),new ft(.135,.66),new ft(.08,.68)],u=new Ti(f,20),g=new S(u,r);g.scale.set(1.08,1,.72),g.position.y=.82,t.add(g);const x=new S(new Wt(.2,.205,.06,20),a);x.scale.set(1.07,1,.73),x.position.y=.84,t.add(x);const m=new S(new De(.185,16,12),l);m.scale.set(1.08,.78,.74),m.position.y=.79,t.add(m);const p=new S(new Dn(.105,.028,8,18),c);p.rotation.x=Math.PI/2,p.position.y=1.49,t.add(p);const v=new S(new Wt(.068,.082,.13,14),e);v.position.y=1.54,t.add(v);const M=new le;M.position.y=1.72;const _=new S(new De(.175,22,16),e);_.scale.set(.94,1.06,.98),M.add(_);for(const B of[-1,1]){const G=new S(new De(.036,10,8),e);G.scale.set(.55,1,.75),G.position.set(B*.162,-.01,-.01),M.add(G)}const P=new S(new De(.181,20,14,0,Math.PI*2,0,Math.PI*.48),n);P.scale.set(.97,1.02,1.01),P.rotation.x=-.28,P.position.set(0,.02,-.015),M.add(P);const E=new S(new De(.168,16,12),n);E.scale.set(.94,.85,.72),E.position.set(0,-.02,-.065),M.add(E);for(const B of[-.058,.058]){const G=new S(new De(.019,10,8),s);G.scale.set(1,1.08,.5),G.position.set(B,.01,.158),M.add(G);const K=new S(new De(.012,8,8),o);K.scale.set(1,1,.6),K.position.set(B,.01,.164),M.add(K);const O=new S(new un(.005,.032,4,6),n);O.rotation.z=Math.PI/2,O.position.set(B,.044,.158),M.add(O)}const C=new S(new De(.016,8,8),e);C.scale.set(.85,1,1.1),C.position.set(0,-.018,.172),M.add(C);const R=new S(new Dn(.024,.0045,6,10,Math.PI*.75),n);R.rotation.z=Math.PI*1.125,R.position.set(0,-.052,.156),M.add(R),t.add(M);const y=[new ft(.005,0),new ft(.072,.02),new ft(.07,.14),new ft(.062,.28),new ft(.052,.42),new ft(.038,.44)],w=new Ti(y,14);w.rotateX(Math.PI);const b=B=>{const G=new le;G.position.set(B*.235,1.4,0);const K=new S(new De(.074,12,10),r);G.add(K);const O=new S(w,r);G.add(O);const rt=new S(new Wt(.053,.05,.04,12),a);rt.position.y=-.43,G.add(rt);const vt=new S(new De(.052,12,10),e);return vt.scale.set(.85,1.15,.92),vt.position.y=-.48,G.add(vt),G};this.leftArm=b(-1),this.rightArm=b(1),t.add(this.leftArm),t.add(this.rightArm);const I=[new ft(.005,0),new ft(.095,.02),new ft(.092,.18),new ft(.08,.36),new ft(.072,.54),new ft(.064,.68),new ft(.045,.7)],D=new Ti(I,14);D.rotateX(Math.PI);const F=B=>{const G=new le;G.position.set(B*.11,.79,0);const K=new S(new De(.094,12,10),l);G.add(K);const O=new S(D,l);G.add(O);const rt=new S(new un(.066,.11,6,12),h);rt.rotation.x=Math.PI/2,rt.scale.set(1,1,.78),rt.position.set(0,-.73,.045),G.add(rt);const vt=new S(new un(.068,.112,6,12),d);return vt.rotation.x=Math.PI/2,vt.scale.set(1.03,1.03,.28),vt.position.set(0,-.768,.045),G.add(vt),G};return this.leftLeg=F(-1),this.rightLeg=F(1),t.add(this.leftLeg),t.add(this.rightLeg),t.traverse(B=>{B.isMesh&&(B.castShadow=!0,B.receiveShadow=!0)}),t}snapToTerrain(){const t=this.terrain.getSurfaceHeight(this.position.x,this.position.z),e=this.getRoadSurfaceHeight(this.position.x,this.position.z,t);this.position.y=Math.max(t,e),this.mesh.position.copy(this.position)}setActive(t){this.active=t,this.mesh.visible=t,t||(this.flying=!1)}toggleFly(){return this.active?(this.flying=!this.flying,this.flyBoost=1,this.velocityY=0,this.flying&&this.onGround&&(this.position.y+=.6,this.onGround=!1),this.flying):!1}update(t,e,n){if(!this.active)return 0;let s=this.touchMoveY,o=this.touchMoveX;(e.has("KeyW")||e.has("ArrowUp"))&&(s+=1),(e.has("KeyS")||e.has("ArrowDown"))&&(s-=1),(e.has("KeyD")||e.has("ArrowRight"))&&(o+=1),(e.has("KeyA")||e.has("ArrowLeft"))&&(o-=1);const r=Math.abs(s)>.05||Math.abs(o)>.05,a=e.has("ShiftLeft")||e.has("ShiftRight");this.flying&&a?this.flyBoost=Math.min(8,this.flyBoost+t*2.8):this.flyBoost=Math.max(1,this.flyBoost-t*6);const c=this.flying?22*this.flyBoost:a?11.5:6.2;let l=0;if(r){const v=Math.sin(n),M=Math.cos(n);let _=-v*s+M*o,P=-M*s-v*o;const E=Math.hypot(_,P)||1;_/=E,P/=E;let C=this.position.x+_*c*t,R=this.position.z+P*c*t;if(this.indoorMode)if(this.indoorCollisionWorld){const y=this.indoorCollisionWorld.resolveCircle(C,R,this.radius,this.position.y);this.position.x=y.x,this.position.z=y.z}else this.position.x=C,this.position.z=R;else{if(this.landmarkGroup){const w=new Z(_,0,P);for(const b of[.6,1.35]){this.rayOrigin.set(this.position.x,this.position.y+b,this.position.z),this.raycaster.set(this.rayOrigin,w),this.raycaster.far=this.radius+c*t+.15;const I=this.raycaster.intersectObjects(this.landmarkGroup.children,!0);if(I.length>0&&I[0].face){const D=I[0].face.normal.clone().transformDirection(I[0].object.matrixWorld);if(D.y=0,D.lengthSq()>1e-4){D.normalize();const F=(C-this.position.x)*D.x+(R-this.position.z)*D.z;F<0&&(C-=D.x*F,R-=D.z*F)}}}}const y=this.collisionWorld.resolveCircle(C,R,this.radius,this.position.y);this.position.x=y.x,this.position.z=y.z}this.yaw=Math.atan2(_,P),this.walkPhase+=t*(a?14:9),l=c}else{this.walkPhase=0;const v=this.indoorMode?this.indoorCollisionWorld:this.collisionWorld;if(v){const M=v.resolveCircle(this.position.x,this.position.z,this.radius,this.position.y);this.position.x=M.x,this.position.z=M.z}}const h=this.resolveCarCollisions(),d=this.indoorMode?0:this.terrain.getSurfaceHeight(this.position.x,this.position.z,this.position.y),f=this.getRoadSurfaceHeight(this.position.x,this.position.z,this.position.y),u=this.getRoofSurfaceHeight(this.position.x,this.position.z,this.position.y),g=this.getCustomLandmarkHeight(this.position.x,this.position.z,this.position.y),x=this.indoorMode?this.indoorCollisionWorld:this.collisionWorld,m=x?x.getRoofHeightAt(this.position.x,this.position.z):-1/0,p=Math.max(d,f,u,m,g,h);if(this.flying){const v=14*Math.min(4.2,this.flyBoost);let M=0;e.has("Space")&&(M+=1),(e.has("KeyC")||e.has("ControlLeft"))&&(M-=1),this.position.y+=M*v*t,this.position.y<=p&&(this.position.y=p,this.flying=!1,this.onGround=!0),this.leftLeg.rotation.x=.15,this.rightLeg.rotation.x=-.15,this.leftArm.rotation.x=-.25,this.rightArm.rotation.x=-.25}else{e.has("Space")&&this.onGround&&(this.velocityY=7.2,this.onGround=!1),this.velocityY-=20*t,this.position.y+=this.velocityY*t,this.position.y<=p&&(this.position.y=p,this.velocityY=0,this.onGround=!0);const v=Math.sin(this.walkPhase)*.48;this.leftLeg.rotation.x=v,this.rightLeg.rotation.x=-v,this.leftArm.rotation.x=-v*.85,this.rightArm.rotation.x=v*.85}return this.mesh.position.copy(this.position),this.mesh.rotation.y=this.yaw,l}}class xr{constructor(t,e,n,s={}){this.scene=t,this.terrain=e,this.collisionWorld=n,this.modelType=s.model||"up",this.bodyColor=s.color??16317180,this.baseColor=new ce(this.bodyColor),this.position=new Z(s.x??-28,0,s.z??-45),this.heading=s.heading??0,this.speed=0,this.trafficSpeed=0,this.steerAngle=0,this.touchSteer=0,this.touchThrottle=0,this.radius=1.55,this.occupied=!1,this.impactVx=0,this.impactVz=0,this.angularVel=0,this.stunTimer=0,this.health=100,this.damageLevel=0,this.isBurning=!1,this.exploded=!1,this.smokeTimer=0,this.flameTimer=0,this.smokeParticles=[],this.explosionEffects=[],this.wheels=[],this.bodyMesh=null,this.bodyMat=null,this.lightMat=null,this.tailMat=null,this.mesh=this.modelType==="roomster"?this.createRoomsterMesh(this.bodyColor):this.createCarMesh(this.bodyColor),this.mesh.userData.carEntity=this,this.mesh.traverse(o=>{o.userData.carEntity=this}),t.add(this.mesh),this.snapToTerrain()}createRoomsterMesh(t=16317180){const e=new le,n=new j({color:t,roughness:.22,metalness:.32}),s=new j({color:989995,roughness:.06,metalness:.85}),o=new j({color:1120295,roughness:.65}),r=new j({color:14870768,roughness:.2,metalness:.85}),a=new j({color:13358561,roughness:.3,metalness:.75}),c=new j({color:988970,roughness:.85}),l=new j({color:16707722,emissive:16707722,emissiveIntensity:.85}),h=new j({color:16096779,emissive:14251782,emissiveIntensity:.4}),d=new j({color:15680580,emissive:12131356,emissiveIntensity:.65}),f=new j({color:16777215,roughness:.4}),u=new En;u.moveTo(-1.98,.28),u.quadraticCurveTo(-2.08,.42,-2.06,.66),u.quadraticCurveTo(-2.04,.84,-1.78,.9),u.lineTo(-1.12,1.02),u.quadraticCurveTo(-.88,1.38,-.52,1.5),u.lineTo(1.52,1.52),u.quadraticCurveTo(1.82,1.5,1.94,1.18),u.lineTo(2.04,.62),u.quadraticCurveTo(2.08,.36,1.95,.28),u.closePath();const g=1.44,x=new wi(u,{depth:g,bevelEnabled:!0,bevelThickness:.14,bevelSize:.1,bevelSegments:4,curveSegments:12});x.translate(0,0,-g/2),x.rotateY(-Math.PI/2);const m=new S(x,n);this.bodyMesh=m,this.bodyMat=n,this.lightMat=l,this.tailMat=d,e.add(m),((b,I,D,F,B,G,K)=>{const O=new En;O.moveTo(b,I),O.quadraticCurveTo(D,F,B,G),O.lineTo(B+.04,G-.05),O.quadraticCurveTo(D+.05,F-.05,b+.05,I-.04),O.closePath();const rt=new wi(O,{depth:K,bevelEnabled:!1,curveSegments:12});rt.translate(0,0,-K/2),rt.rotateY(-Math.PI/2),e.add(new S(rt,s))})(-1.16,1.07,-.94,1.46,-.53,1.605,1.38);for(const b of[-.28,.22]){const I=new S(new k(.42,.02,.03),o);I.position.set(b,1.14,-1.11),I.rotation.z=.08,e.add(I)}for(const b of[-.85,.85]){const I=Math.sign(b),D=new S(new un(.045,.1,4,8),n);D.rotation.z=Math.PI/2,D.position.set(I*.94,.98,-.68),e.add(D);const F=new S(new un(.025,2.7,4,8),o);F.rotation.x=Math.PI/2,F.position.set(I*.88,.48,.05),e.add(F);const B=new S(new k(.05,.46,2.38),o);B.position.set(b,1.25,.52),e.add(B);const G=new S(new k(.06,.39,.86),s);G.position.set(b+I*.015,1.24,-.2),e.add(G);const K=new S(new k(.06,.42,1.32),s);K.position.set(b+I*.015,1.26,.98),e.add(K);for(const O of[.15,.92]){const rt=new S(new k(.04,.035,.14),o);rt.position.set(b+I*.03,.86,O),e.add(rt)}}const v=new S(new k(1.28,.44,.08),s);v.position.set(0,1.28,2.04),v.rotation.x=-.22,e.add(v);const M=new S(new k(.5,.13,.05),f);M.position.set(0,.62,2.13),e.add(M);const _=new S(new un(.14,.48,4,10),r);_.rotation.z=Math.PI/2,_.position.set(0,.68,-2.18),e.add(_);const P=new S(new un(.11,.44,4,10),o);P.rotation.z=Math.PI/2,P.position.set(0,.68,-2.2),e.add(P);const E=new S(new k(.5,.13,.05),f);E.position.set(0,.44,-2.19),e.add(E);for(const b of[-.54,.54]){const I=new S(new un(.035,2,4,8),o);I.rotation.x=Math.PI/2,I.position.set(b,1.66,.48),e.add(I)}const C=new S(new Wt(.012,.02,.25,8),o);C.position.set(0,1.74,-.45),C.rotation.x=-.35,e.add(C);for(const b of[-.62,.62]){const I=Math.sign(b),D=new S(new k(.32,.18,.1),o);D.position.set(b,.7,-2.14),e.add(D);const F=new S(new k(.22,.13,.08),l);F.position.set(b-I*.03,.7,-2.17),e.add(F);const B=new S(new k(.08,.13,.08),h);B.position.set(b+I*.11,.7,-2.16),e.add(B);const G=new S(new un(.08,.34,4,8),d);G.position.set(b*1.15,.88,2.09),e.add(G)}const R=new Wt(.34,.34,.22,20);R.rotateZ(Math.PI/2);const y=new Wt(.21,.21,.24,16);y.rotateZ(Math.PI/2);const w=new Wt(.07,.07,.26,12);w.rotateZ(Math.PI/2);for(const[b,I,D]of[[-.84,.34,-1.32],[.84,.34,-1.32],[-.84,.34,1.32],[.84,.34,1.32]]){const F=new le;F.position.set(b,I,D),F.add(new S(R,c)),F.add(new S(y,a)),F.add(new S(w,o)),e.add(F),this.wheels.push(F)}return e.traverse(b=>{b.isMesh&&(b.castShadow=!0,b.receiveShadow=!0)}),e}createCarMesh(t=16317180){const e=new le,n=new j({color:t,roughness:.22,metalness:.32}),s=new j({color:989995,roughness:.06,metalness:.85}),o=new j({color:1120295,roughness:.7}),r=new j({color:13358561,roughness:.3,metalness:.75}),a=new j({color:988970,roughness:.85}),c=new j({color:16707722,emissive:16707722,emissiveIntensity:.85}),l=new j({color:16096779,emissive:14251782,emissiveIntensity:.4}),h=new j({color:15680580,emissive:12131356,emissiveIntensity:.65}),d=new En;d.moveTo(-1.66,.26),d.quadraticCurveTo(-1.76,.4,-1.73,.64),d.quadraticCurveTo(-1.68,.82,-1.42,.88),d.lineTo(-.98,.96),d.quadraticCurveTo(-.74,1.32,-.36,1.4),d.lineTo(1.24,1.4),d.quadraticCurveTo(1.48,1.38,1.56,1.02),d.lineTo(1.66,.56),d.quadraticCurveTo(1.7,.34,1.58,.26),d.closePath();const f=1.42,u=new wi(d,{depth:f,bevelEnabled:!0,bevelThickness:.14,bevelSize:.1,bevelSegments:4,curveSegments:12});u.translate(0,0,-f/2),u.rotateY(-Math.PI/2);const g=new S(u,n);this.bodyMesh=g,this.bodyMat=n,this.lightMat=c,this.tailMat=h,e.add(g),((R,y,w,b,I,D,F)=>{const B=new En;B.moveTo(R,y),B.quadraticCurveTo(w,b,I,D),B.lineTo(I+.04,D-.05),B.quadraticCurveTo(w+.05,b-.05,R+.05,y-.04),B.closePath();const G=new wi(B,{depth:F,bevelEnabled:!1,curveSegments:12});G.translate(0,0,-F/2),G.rotateY(-Math.PI/2),e.add(new S(G,s))})(-1.02,1.01,-.8,1.4,-.37,1.505,1.34);for(const R of[-.26,.2]){const y=new S(new k(.38,.02,.03),o);y.position.set(R,1.07,-.97),y.rotation.z=.08,e.add(y)}for(const R of[-.84,.84]){const y=Math.sign(R),w=new S(new un(.04,.09,4,8),n);w.rotation.z=Math.PI/2,w.position.set(y*.93,.92,-.58),e.add(w);const b=new S(new k(.05,.42,1.66),o);b.position.set(R,1.18,.36),e.add(b);const I=new S(new k(.06,.36,.82),s);I.position.set(R+y*.015,1.18,-.05),e.add(I);const D=new S(new k(.06,.34,.64),s);D.position.set(R+y*.015,1.18,.82),e.add(D);const F=new S(new k(.04,.035,.13),o);F.position.set(R+y*.03,.84,.28),e.add(F)}const m=new S(new k(1.28,.44,.08),s);m.position.set(0,1.15,1.67),m.rotation.x=-.24,e.add(m);for(const R of[-.66,.66]){const y=new S(new un(.08,.24,4,8),h);y.position.set(R,.78,1.72),e.add(y)}const p=new S(new un(.09,1.1,4,8),o);p.rotation.z=Math.PI/2,p.position.set(0,.38,-1.82),e.add(p);const v=new S(new Wt(.11,.11,.06,16),r);v.rotation.x=Math.PI/2,v.position.set(0,.7,-1.84),e.add(v);for(const R of[-.58,.58]){const y=Math.sign(R),w=new S(new k(.3,.17,.1),o);w.position.set(R,.68,-1.8),e.add(w);const b=new S(new k(.2,.12,.08),c);b.position.set(R-y*.03,.68,-1.83),e.add(b);const I=new S(new k(.08,.12,.08),l);I.position.set(R+y*.1,.68,-1.82),e.add(I)}const M=new S(new Wt(.012,.02,.26,8),o);M.position.set(0,1.52,1.05),M.rotation.x=.25,e.add(M);const _=new Wt(.32,.32,.22,20);_.rotateZ(Math.PI/2);const P=new Wt(.2,.2,.24,16);P.rotateZ(Math.PI/2);const E=new Wt(.065,.065,.26,12);E.rotateZ(Math.PI/2);const C=[[-.81,.32,-1.12],[.81,.32,-1.12],[-.81,.32,1.12],[.81,.32,1.12]];for(const[R,y,w]of C){const b=new le;b.position.set(R,y,w),b.add(new S(_,a)),b.add(new S(P,r)),b.add(new S(E,o)),e.add(b),this.wheels.push(b)}return e.traverse(R=>{R.isMesh&&(R.castShadow=!0,R.receiveShadow=!0)}),e}snapToTerrain(){this.position.y=this.terrain.getSurfaceHeight(this.position.x,this.position.z)+.24,this.mesh.position.copy(this.position)}applyDamage(t){if(t<3.5)return;const e=Math.min(45,(t-3)*4.2);if(this.health=Math.max(0,this.health-e),this.damageLevel=1-this.health/100,this.mesh){const n=this.damageLevel;this.mesh.scale.set(1+n*.03,1-n*.04,1-n*.05)}if(this.bodyMat){const n=this.damageLevel,s=new ce(3359061);this.bodyMat.color.copy(this.baseColor).lerp(s,n*.45),this.bodyMat.roughness=.26+n*.55}this.health<65&&this.lightMat&&(this.lightMat.emissiveIntensity=.05,this.lightMat.color.setHex(4674921)),this.health<40&&this.tailMat&&(this.tailMat.emissiveIntensity=.05)}applyBulletHit(t=28){if(!this.exploded){if(this.health=Math.max(0,this.health-t),this.damageLevel=1-this.health/100,this.bodyMat){const e=new ce(3359061);this.bodyMat.color.copy(this.baseColor).lerp(e,this.damageLevel*.55),this.bodyMat.roughness=.26+this.damageLevel*.6}this.health<=50&&this.health>0&&(this.isBurning=!0),this.health<=0&&this.explode()}}explode(){if(this.exploded)return;this.exploded=!0,this.isBurning=!1,this.health=0,this.damageLevel=1,this.speed=0,this.trafficSpeed=0,this.stunTimer=999999,this.mesh&&this.mesh.scale.set(1.03,.91,1.02),this.bodyMat&&(this.bodyMat.color.setHex(1120295),this.bodyMat.roughness=.96,this.bodyMat.metalness=.04),this.lightMat&&(this.lightMat.emissiveIntensity=0,this.lightMat.color.setHex(2042167)),this.tailMat&&(this.tailMat.emissiveIntensity=0,this.tailMat.color.setHex(2042167));const t=new _n({color:16347926,transparent:!0,opacity:.92}),e=new S(new De(1.1,12,10),t);e.position.set(this.position.x,this.position.y+1.1,this.position.z),this.scene.add(e),this.explosionEffects.push({mesh:e,life:.75,maxLife:.75,grow:4.5});const n=new _n({color:16707722,transparent:!0,opacity:.95}),s=new S(new De(.7,10,8),n);s.position.set(this.position.x,this.position.y+1.2,this.position.z),this.scene.add(s),this.explosionEffects.push({mesh:s,life:.45,maxLife:.45,grow:5.5})}repair(){this.health=100,this.damageLevel=0,this.isBurning=!1,this.exploded=!1,this.stunTimer=0,this.mesh&&this.mesh.scale.set(1,1,1),this.bodyMat&&(this.bodyMat.color.copy(this.baseColor),this.bodyMat.roughness=.26,this.bodyMat.metalness=.35),this.lightMat&&(this.lightMat.emissiveIntensity=.65,this.lightMat.color.setHex(16707722)),this.tailMat&&(this.tailMat.emissiveIntensity=.45)}updateSmoke(t){for(let e=this.explosionEffects.length-1;e>=0;e--){const n=this.explosionEffects[e];n.life-=t,n.life<=0?(this.scene.remove(n.mesh),this.explosionEffects.splice(e,1)):(n.mesh.scale.addScalar(t*n.grow),n.mesh.position.y+=t*1.8,n.mesh.material.opacity=Math.max(0,n.life/n.maxLife*.92))}for(let e=this.smokeParticles.length-1;e>=0;e--){const n=this.smokeParticles[e];n.life-=t,n.life<=0?(this.scene.remove(n.mesh),this.smokeParticles.splice(e,1)):(n.mesh.position.y+=t*(n.rise||2.4),n.mesh.position.x+=n.vx*t,n.mesh.position.z+=n.vz*t,n.mesh.scale.addScalar(t*(n.grow||1.1)),n.mesh.material.opacity=Math.max(0,n.life/n.maxLife*(n.baseOpacity||.55)))}if(this.isBurning&&(this.flameTimer-=t,this.flameTimer<=0)){this.flameTimer=.08;const e=-Math.sin(this.heading),n=-Math.cos(this.heading),s=Math.random()>.4?16347926:16436245,o=new _n({color:s,transparent:!0,opacity:.88}),r=new S(new De(.28,7,6),o);r.position.set(this.position.x+e*1.2+(Math.random()-.5)*.6,this.position.y+1,this.position.z+n*1.2+(Math.random()-.5)*.6),this.scene.add(r),this.smokeParticles.push({mesh:r,life:.42,maxLife:.42,vx:(Math.random()-.5)*.6,vz:(Math.random()-.5)*.6,rise:3.1,grow:.5,baseOpacity:.88})}if(!(this.health>=60&&!this.exploded&&!this.isBurning)&&(this.smokeTimer-=t,this.smokeTimer<=0)){this.smokeTimer=this.isBurning?.09:this.exploded?.22:this.health<25?.12:.25;const e=-Math.sin(this.heading),n=-Math.cos(this.heading),s=new _n({color:this.exploded||this.isBurning||this.health<25?1120295:6583435,transparent:!0,opacity:.65}),o=new S(new De(this.exploded?.34:.24,7,6),s);o.position.set(this.position.x+e*1.25+(Math.random()-.5)*.4,this.position.y+1.15,this.position.z+n*1.25+(Math.random()-.5)*.4),this.scene.add(o),this.smokeParticles.push({mesh:o,life:this.exploded?1.5:1.1,maxLife:this.exploded?1.5:1.1,vx:(Math.random()-.5)*.8,vz:(Math.random()-.5)*.8})}}update(t,e){if(this.updateSmoke(t),this.exploded)return 0;this.stunTimer>0&&(this.stunTimer=Math.max(0,this.stunTimer-t));const n=this.health<=0?.45:1-this.damageLevel*.25,s=(e.has("ShiftLeft")||e.has("ShiftRight")?32:24)*n,o=-10,r=18*n,a=28,c=4.2;if(this.occupied){e.has("KeyR")&&this.repair();const m=this.touchThrottle+(e.has("KeyW")||e.has("ArrowUp")?1:0)-(e.has("KeyS")||e.has("ArrowDown")?1:0);if(m>.1)this.speed+=r*Math.min(1,m)*t;else if(m<-.1)this.speed-=(this.speed>0?a:r*.7)*Math.min(1,-m)*t;else{const M=Math.sign(this.speed),_=Math.max(0,Math.abs(this.speed)-c*t);this.speed=M*_}if(e.has("Space")){const M=Math.sign(this.speed),_=Math.max(0,Math.abs(this.speed)-a*1.4*t);this.speed=M*_}this.speed=Math.max(o,Math.min(s,this.speed));const p=this.touchSteer+(e.has("KeyA")||e.has("ArrowLeft")?1:0)-(e.has("KeyD")||e.has("ArrowRight")?1:0),v=Math.max(-1,Math.min(1,p))*.55;if(this.steerAngle+=(v-this.steerAngle)*Math.min(1,t*10),Math.abs(this.speed)>.25){const M=this.speed/12*(1/(1+Math.abs(this.speed)*.03));this.heading+=this.steerAngle*M*t*3.2}}else{const m=Math.sign(this.speed),p=Math.max(0,Math.abs(this.speed)-c*2*t);this.speed=m*p}this.heading+=this.angularVel*t,this.angularVel*=Math.max(0,1-t*5.5);const l=-Math.sin(this.heading),h=-Math.cos(this.heading),d=this.position.x+(l*this.speed+this.impactVx)*t,f=this.position.z+(h*this.speed+this.impactVz)*t;this.impactVx*=Math.max(0,1-t*4.5),this.impactVz*=Math.max(0,1-t*4.5);const u=this.collisionWorld.resolveCircle(d,f,this.radius);if(this.position.x=u.x,this.position.z=u.z,u.collided){const m=Math.hypot(l*this.speed+this.impactVx,h*this.speed+this.impactVz);m>4&&this.applyDamage(m),this.speed=-this.speed*.25,this.impactVx*=-.25,this.impactVz*=-.25}const g=this.terrain.getSurfaceHeight(this.position.x,this.position.z)+.24,x=this.terrain.getSurfaceHeight(this.position.x+l*1.5,this.position.z+h*1.5)+.24;return this.position.y=g,(this.occupied||this.takenByPlayer||this.stunTimer>0||Math.abs(this.impactVx)>.2||Math.abs(this.impactVz)>.2||Math.abs(this.speed)>.1||this.trafficSpeed===0)&&(this.mesh.position.copy(this.position),this.mesh.rotation.order="YXZ",this.mesh.rotation.y=this.heading,this.mesh.rotation.x=Math.atan2(x-g,1.5)),this.wheels[0].rotation.y=this.steerAngle,this.wheels[1].rotation.y=this.steerAngle,Math.abs(this.speed)}}function Xx(i){for(let n=0;n<i.length;n++){const s=i[n];for(let o=n+1;o<i.length;o++){const r=i[o],a=r.position.x-s.position.x,c=r.position.z-s.position.z,l=a*a+c*c;if(l>=7.5625||l<1e-6)continue;const h=Math.sqrt(l),d=a/h,f=c/h,u=(2.75-h)*.5;s.position.x-=d*u,s.position.z-=f*u,r.position.x+=d*u,r.position.z+=f*u;const g=s.occupied?s.speed:s.trafficSpeed,x=r.occupied?r.speed:r.trafficSpeed,m=-Math.sin(s.heading)*g+s.impactVx,p=-Math.cos(s.heading)*g+s.impactVz,v=-Math.sin(r.heading)*x+r.impactVx,M=-Math.cos(r.heading)*x+r.impactVz,_=!s.occupied&&!s.takenByPlayer&&Math.hypot(s.impactVx,s.impactVz)<.5,P=!r.occupied&&!r.takenByPlayer&&Math.hypot(r.impactVx,r.impactVz)<.5;if(_&&P)continue;const E=(m-v)*d+(p-M)*f;if(E>.4){const C=E*.72;s.impactVx-=d*C,s.impactVz-=f*C,r.impactVx+=d*C,r.impactVz+=f*C,s.speed*=.4,r.speed*=.4,s.angularVel+=(Math.random()-.5)*.6*Math.min(3,E*.25),r.angularVel+=(Math.random()-.5)*.9*Math.min(4,E*.35),s.occupied||(s.stunTimer=Math.max(s.stunTimer,2.5)),r.occupied||(r.stunTimer=Math.max(r.stunTimer,2.5)),s.applyDamage(E),r.applyDamage(E)}}}}const Ql=[14427686,2450411,15381256,1483594,13358561,4674921,16347926,16317180];class Yx{constructor(t,e,n,s,o=null,r=96){if(this.terrain=e,this.roadPaths=s||[],this.agents=[],this.roadPaths.length!==0){this.nodeConnections=this.buildJunctionGraph(this.roadPaths);for(let a=0;a<r;a++){const c=Math.floor((a*13+3)%this.roadPaths.length),l=this.roadPaths[c],h=a%2===0?"up":"roomster",d=Ql[a%Ql.length],f=new xr(t,e,n,{model:h,color:d});o&&o.push(f);const u=a%3===0?-1:1,g=Math.max(0,l.length-2),x=l.length>=2?a*3%(g+1)+(u<0?1:0):0;this.agents.push({entity:f,pathIdx:c,path:l,segIdx:Math.min(l.length-1,Math.max(0,x)),t:a*.23%1,dir:u,speed:8.5+a%5*1.4,rngSeed:(a*9301+49297)%233280})}}}buildJunctionGraph(t){const e=t.map(s=>s.map(()=>[])),n=16;for(let s=0;s<t.length;s++){const o=t[s];for(let r=0;r<o.length;r++){const a=o[r];for(let c=s+1;c<t.length;c++){const l=t[c];for(let h=0;h<l.length;h++){const d=l[h],f=a.x-d.x,u=a.z-d.z;f*f+u*u<=n&&(h+1<l.length&&e[s][r].push({pathIdx:c,segIdx:h,dir:1}),h-1>=0&&e[s][r].push({pathIdx:c,segIdx:h,dir:-1}),r+1<o.length&&e[c][h].push({pathIdx:s,segIdx:r,dir:1}),r-1>=0&&e[c][h].push({pathIdx:s,segIdx:r,dir:-1}))}}}}return e}nextRand(t){return t.rngSeed=(t.rngSeed*9301+49297)%233280,t.rngSeed/233280}pickNextRoute(t,e,n,s,o){var h;const r=(h=this.nodeConnections[t.pathIdx])==null?void 0:h[e];if(!r||r.length===0||!o&&this.nextRand(t)>.4)return!1;const a=[];for(const d of r){const f=this.roadPaths[d.pathIdx],u=f[d.segIdx],g=f[d.segIdx+d.dir];if(!u||!g)continue;const x=g.x-u.x,m=g.z-u.z,p=Math.hypot(x,m)||1;x/p*n+m/p*s>-.35&&a.push(d)}const c=a.length>0?a:r,l=c[Math.floor(this.nextRand(t)*c.length)];return t.pathIdx=l.pathIdx,t.path=this.roadPaths[l.pathIdx],t.segIdx=l.segIdx,t.dir=l.dir,t.t=0,!0}update(t){for(const e of this.agents){if(e.entity.occupied||e.entity.takenByPlayer||e.entity.exploded||e.entity.stunTimer>0)continue;const n=e.path,s=e.segIdx+e.dir;if(s<0||s>=n.length){const C=Math.max(0,Math.min(n.length-1,e.segIdx-e.dir)),R=n[C],y=n[e.segIdx],w=y.x-R.x,b=y.z-R.z,I=Math.hypot(w,b)||1;this.pickNextRoute(e,e.segIdx,w/I,b/I,!0)||(e.dir*=-1,e.t=0);continue}const o=n[e.segIdx],r=n[s],a=r.x-o.x,c=r.z-o.z,l=Math.hypot(a,c)||1,h=a/l,d=c/l,f=-d*1.5,u=h*1.5,g=o.x+a*e.t+f,x=o.z+c*e.t+u;let m=1;for(const C of this.agents){if(C===e)continue;const R=C.entity.position.x-g,y=C.entity.position.z-x;if(R*R+y*y>64)continue;const w=R*h+y*d,b=-R*d+y*h;if(w>.3&&w<7.5&&Math.abs(b)<2.2){if(w<4.6){m=0;break}m=Math.min(m,(w-4.6)/2.9)}}const p=e.speed*m;if(p<=.05){e.entity.trafficSpeed=0;continue}if(e.t+=p*t/l,e.t>=1){e.segIdx=s,e.t-=1;const C=e.segIdx+e.dir<0||e.segIdx+e.dir>=n.length;this.pickNextRoute(e,e.segIdx,h,d,C);continue}const v=o.x+a*e.t+f,M=o.z+c*e.t+u,_=this.terrain.getSurfaceHeight(v,M)+.24,P=this.terrain.getSurfaceHeight(v+h*1.5,M+d*1.5)+.24,E=Math.atan2(-h,-d);e.entity.position.set(v,_,M),e.entity.heading=E,e.entity.trafficSpeed=p,e.entity.mesh.position.set(v,_,M),e.entity.mesh.rotation.order="YXZ",e.entity.mesh.rotation.y=E,e.entity.mesh.rotation.x=Math.atan2(P-_,1.5);for(const C of e.entity.wheels)C.rotation.x-=p*t*3.1}}}const oa=332.8,ra=228.8;class qx{constructor(t,e,n,s){this.scene=t,this.terrain=e,this.player=n,this.cars=s,this.weapons=["none"],this.selectedIdx=0,this.hasPistol=!1,this.isAiming=!1,this.cooldown=0,this.recoilTimer=0,this.effects=[],this.pickupPos=new Z(oa,0,ra),this.raycaster=new bc,this.ndcCenter=new ft(0,0),this.buildHandPistol(),this.buildPickup(),this.buildHud(),this.refreshPickupHeight(),this.updateWeaponVisibility()}hasAnyWeapon(){return this.weapons.length>1}get currentWeapon(){return this.weapons[this.selectedIdx]||"none"}createPistolMesh(t=1){const e=new le,n=new j({color:1976635,roughness:.35,metalness:.78}),s=new j({color:988970,roughness:.8}),o=new S(new k(.055*t,.24*t,.065*t),n);o.position.set(0,-.1*t,.04*t),o.castShadow=!0,e.add(o);const r=new S(new Wt(.015*t,.015*t,.06*t,8),n);r.position.set(0,-.23*t,.045*t),e.add(r);const a=new S(new k(.048*t,.075*t,.13*t),s);return a.position.set(0,-.01*t,-.025*t),a.rotation.x=.2,a.castShadow=!0,e.add(a),e}buildHandPistol(){this.handPistol=this.createPistolMesh(1),this.handPistol.position.set(0,-.49,.02),this.player.rightArm.add(this.handPistol);const t=new _n({color:16707722,transparent:!0,opacity:.95});this.muzzleFlash=new S(new De(.09,8,6),t),this.muzzleFlash.position.set(0,-.28,.045),this.muzzleFlash.visible=!1,this.handPistol.add(this.muzzleFlash)}buildPickup(){this.pickupGroup=new le;const t=new mr(.85,1.15,32);t.rotateX(-Math.PI/2);const e=new _n({color:16436245,side:be,transparent:!0,opacity:.85}),n=new S(t,e);n.position.y=.08,this.pickupGroup.add(n),this.pickupModel=this.createPistolMesh(2.4),this.pickupModel.rotation.x=Math.PI/2,this.pickupModel.position.y=1.05,this.pickupGroup.add(this.pickupModel),this.scene.add(this.pickupGroup)}refreshPickupHeight(){const t=this.terrain.getSurfaceHeight(oa,ra);this.pickupPos.set(oa,t,ra),this.pickupGroup&&this.pickupGroup.position.copy(this.pickupPos)}buildHud(){const t=document.createElement("style");t.textContent=`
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
        background: rgba(15, 23, 42, 0.88); color: #fde047;
        border: 1px solid rgba(250, 204, 21, 0.45);
        font: 600 14px/1.3 system-ui, sans-serif;
        pointer-events: none; display: none;
      }
    `,document.head.appendChild(t),this.crosshairEl=document.createElement("div"),this.crosshairEl.id="crosshair",document.body.appendChild(this.crosshairEl),this.badgeEl=document.createElement("div"),this.badgeEl.id="weapon-badge",document.body.appendChild(this.badgeEl),this.toastEl=document.createElement("div"),this.toastEl.id="weapon-toast",document.body.appendChild(this.toastEl),this.toastTimer=0}showToast(t,e=4){this.toastEl&&(this.toastEl.textContent=t,this.toastEl.style.display="block",this.toastTimer=e)}cycleWeapon(t=1){this.weapons.length<=1||(this.selectedIdx=(this.selectedIdx+t+this.weapons.length)%this.weapons.length,this.currentWeapon==="none"&&(this.isAiming=!1),this.updateWeaponVisibility())}setAiming(t){this.isAiming=t&&this.currentWeapon!=="none"&&this.player.active,this.crosshairEl&&this.crosshairEl.classList.toggle("aiming",this.isAiming)}updateWeaponVisibility(){const t=this.currentWeapon==="pistol"&&this.player.active;this.handPistol&&(this.handPistol.visible=t),this.crosshairEl&&(this.crosshairEl.style.display=t?"block":"none",this.crosshairEl.classList.toggle("aiming",this.isAiming)),this.badgeEl&&(this.hasAnyWeapon()&&this.player.active?(this.badgeEl.style.display="block",this.badgeEl.textContent=this.currentWeapon==="pistol"?"Pistole 9mm · ∞":"Holé ruce"):this.badgeEl.style.display="none")}spawnTracer(t,e){const n=t.distanceTo(e);if(n<.1)return;const s=new _n({color:16707722,transparent:!0,opacity:.9}),o=new Wt(.018,.018,n,5);o.rotateX(Math.PI/2);const r=new S(o,s);r.position.copy(t).add(e).multiplyScalar(.5),r.lookAt(e),this.scene.add(r),this.effects.push({mesh:r,life:.075,maxLife:.075})}spawnImpactSpark(t,e=!1){const n=new _n({color:e?16347926:14870768,transparent:!0,opacity:.95}),s=new S(new De(e?.22:.12,7,6),n);s.position.copy(t),this.scene.add(s),this.effects.push({mesh:s,life:.16,maxLife:.16,grow:2.2})}shoot(t){var a,c;if(this.currentWeapon!=="pistol"||!this.player.active||this.cooldown>0)return;this.cooldown=.22,this.recoilTimer=.16,this.player.rightArm.rotation.x=-Math.PI*.48,this.player.mesh.updateMatrixWorld(!0);const e=new Z;this.muzzleFlash.getWorldPosition(e),this.muzzleFlash.visible=!0,this.raycaster.setFromCamera(this.ndcCenter,t),this.raycaster.far=160;const n=[];for(const l of this.cars)l.mesh&&!l.occupied&&n.push(l.mesh);const s=this.raycaster.intersectObjects(n,!0);let o=new Z;this.raycaster.ray.at(120,o);let r=null;if(s.length>0){s[0].distance,o.copy(s[0].point);let l=s[0].object;for(;l&&!((a=l.userData)!=null&&a.carEntity);)l=l.parent;r=((c=l==null?void 0:l.userData)==null?void 0:c.carEntity)||null}r?(r.applyBulletHit(28),this.spawnImpactSpark(o,!0)):this.spawnImpactSpark(o,!1),this.spawnTracer(e,o)}update(t,e){this.cooldown>0&&(this.cooldown=Math.max(0,this.cooldown-t)),this.recoilTimer>0?(this.recoilTimer=Math.max(0,this.recoilTimer-t),this.muzzleFlash&&(this.muzzleFlash.visible=this.recoilTimer>.1)):this.muzzleFlash&&(this.muzzleFlash.visible=!1),this.toastTimer>0&&(this.toastTimer=Math.max(0,this.toastTimer-t),this.toastTimer<=0&&this.toastEl&&(this.toastEl.style.display="none")),!this.hasPistol&&this.pickupGroup&&(this.pickupModel.rotation.y+=t*1.8,this.pickupModel.position.y=1.05+Math.sin(performance.now()*.003)*.12,this.player.active&&Math.hypot(this.player.position.x-this.pickupPos.x,this.player.position.z-this.pickupPos.z)<2.8&&(this.hasPistol=!0,this.weapons.push("pistol"),this.selectedIdx=this.weapons.length-1,this.pickupGroup.visible=!1,this.showToast("Sebrána Pistole 9mm! (Kolečko: zbraň, LMB: střelba, RMB: míření)",5.5)));for(let n=this.effects.length-1;n>=0;n--){const s=this.effects[n];s.life-=t,s.life<=0?(this.scene.remove(s.mesh),this.effects.splice(n,1)):(s.mesh.material.opacity=Math.max(0,s.life/s.maxLife),s.grow&&s.mesh.scale.addScalar(t*s.grow))}if(this.updateWeaponVisibility(),this.currentWeapon==="pistol"&&this.player.active&&(this.isAiming||this.recoilTimer>0)){const n=this.recoilTimer/.16*.28;this.player.rightArm.rotation.x=-Math.PI*.48-n,this.player.yaw=e+Math.PI,this.player.mesh.rotation.y=this.player.yaw}}}const Zx=document.getElementById("app"),th=document.getElementById("status-text"),yi=document.getElementById("mode-badge"),Kx=document.getElementById("speed-text"),Jx=document.getElementById("coords-text"),aa=document.getElementById("map-open-btn"),qi=document.getElementById("map-modal"),Be=document.getElementById("map-canvas"),ca=document.getElementById("map-close-btn"),ii=document.getElementById("map-zoom-city"),si=document.getElementById("map-zoom-region"),Ln=document.getElementById("interior-btn"),We=new Bh;We.fog=new ur(13098216,48e-5);const zn=new gn(60,window.innerWidth/window.innerHeight,.25,3500),Je=new ug({antialias:!0});Je.setSize(window.innerWidth,window.innerHeight);Je.setPixelRatio(Math.min(window.devicePixelRatio,2));Je.shadowMap.enabled=!0;Je.shadowMap.type=ah;Je.toneMapping=lh;Je.toneMappingExposure=1.05;Je.outputColorSpace=Se;Zx.appendChild(Je.domElement);const jx=new Z(140,145,110).normalize(),id=new S(new De(2800,32,20),new li({side:Ke,depthWrite:!1,uniforms:{uSunDir:{value:jx}},vertexShader:`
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
    `}));We.add(id);const $x=new Kh(14412542,7037005,.95);We.add($x);const dn=new jh(16773590,1.85);dn.position.set(140,145,110);dn.castShadow=!0;dn.shadow.mapSize.set(2048,2048);dn.shadow.camera.near=20;dn.shadow.camera.far=900;dn.shadow.bias=-4e-4;dn.shadow.normalBias=.03;const _r=260;dn.shadow.camera.left=-_r;dn.shadow.camera.right=_r;dn.shadow.camera.top=_r;dn.shadow.camera.bottom=-_r;We.add(dn);We.add(dn.target);const sn=new nx,Gn=new ed(25),Jt=new Wx(We,sn,Gn),oc=new xr(We,sn,Gn,{model:"up",x:205.8,z:13,heading:Math.PI/2}),eh=He(15.89738,49.09417),Qx=new xr(We,sn,Gn,{model:"roomster",x:eh.x,z:eh.z,heading:Math.PI/2}),hi=[oc,Qx];Jt.setCars(hi);const nh=[14427686,2450411,4674921,13358561,1483594,15381256,16317180,16347926],t1=[{x:197.2,z:-9,h:-Math.PI/2},{x:197.2,z:-3.5,h:-Math.PI/2},{x:197.2,z:2,h:-Math.PI/2},{x:197.2,z:7.5,h:-Math.PI/2},{x:197.2,z:13,h:-Math.PI/2},{x:197.2,z:18.5,h:-Math.PI/2},{x:197.2,z:24,h:-Math.PI/2},{x:205.8,z:-9,h:Math.PI/2},{x:205.8,z:-3.5,h:Math.PI/2},{x:205.8,z:2,h:Math.PI/2},{x:205.8,z:7.5,h:Math.PI/2},{x:205.8,z:18.5,h:Math.PI/2},{x:205.8,z:24,h:Math.PI/2}];t1.forEach((i,t)=>{const e=t%3===1,n=nh[t%nh.length],s=new xr(We,sn,Gn,{model:e?"roomster":"up",color:n,x:i.x,z:i.z,heading:i.h+(t%2===0?.03:-.02)});hi.push(s)});let ue=null;const Yn=new qx(We,sn,Jt,hi),di=new Set;let Un=.2,Ri=.35,Fn=11;const Ii=He(lo.kostel.lon,lo.kostel.lat),ho=bx();Jt.setIndoorCollisionWorld(ho.collisionWorld);let qe=!1,sd=.2,od=11;function Tc(){qe||ue||(Jt.position.clone(),sd=Un,od=Fn,qe=!0,Jt.indoorMode=!0,Jt.flying=!1,Jt.velocityY=0,Jt.onGround=!0,We.remove(Jt.mesh),ho.scene.add(Jt.mesh),Jt.position.copy(ho.spawnPos),Jt.mesh.position.copy(Jt.position),Un=-Math.PI/2,Ri=.22,Fn=7.5)}function vr(){qe&&(qe=!1,Jt.indoorMode=!1,ho.scene.remove(Jt.mesh),We.add(Jt.mesh),Jt.position.set(Ii.x-24,0,Ii.z),Jt.velocityY=0,Jt.onGround=!0,Jt.snapToTerrain(),Un=sd,Fn=od)}Ln==null||Ln.addEventListener("click",()=>{qe?vr():Tc()});let Ve=null,rc=null,Si=!1,la=0;const Le={cx:40,cz:30,scale:.42},ih=(i,t)=>{qe&&vr(),ue?(ue.position.set(i,0,t),ue.speed=0,ue.snapToTerrain()):(Jt.position.set(i,0,t),Jt.snapToTerrain())},rd=()=>{const i=new Set(["bonov","ohrazenice","popovice","prilozany","ratiborice","vacenovice"]),t=new Set(["blatnice","bohusice","lesunky","lukov","pristpo"]),e=[];for(const[n,s]of Object.entries(lo)){const{x:o,z:r}=He(s.lon,s.lat),a=t.has(n)?"village":i.has(n)?"district":"landmark";e.push({key:n,label:s.label.replace(" Jaroměřice nad Rokytnou",""),x:o,z:r,cat:a})}return e.push({key:"sportovni_areal",label:"Sportovní areál",x:-351,z:8.5,cat:"landmark"}),e.push({key:"strelnice",label:"Střelnice (Zbraně)",x:332.8,z:228.8,cat:"landmark"}),e.push({key:"auto",label:"Auto",x:oc.position.x,z:oc.position.z,cat:"landmark"}),e},uo=()=>{if(!Si||!Be)return;const i=Be.getBoundingClientRect(),t=Math.min(2,window.devicePixelRatio||1),e=Math.max(300,Math.round(i.width)),n=Math.max(240,Math.round(i.height));(Be.width!==e*t||Be.height!==n*t)&&(Be.width=e*t,Be.height=n*t);const s=Be.getContext("2d");s.setTransform(t,0,0,t,0,0),s.fillStyle="#0f172a",s.fillRect(0,0,e,n);const o=(d,f)=>({sx:e*.5+(d-Le.cx)*Le.scale,sy:n*.5+(f-Le.cz)*Le.scale});if(Ve!=null&&Ve.parkPolys){s.fillStyle="rgba(21, 128, 61, 0.42)";for(const d of Ve.parkPolys)d.length<3||(s.beginPath(),d.forEach((f,u)=>{const{sx:g,sy:x}=o(f.x,f.z);u===0?s.moveTo(g,x):s.lineTo(g,x)}),s.closePath(),s.fill())}if(Ve!=null&&Ve.waterPaths){s.strokeStyle="#0284c7",s.lineCap="round",s.lineJoin="round";for(const d of Ve.waterPaths)d.pts.length<2||(s.lineWidth=Math.max(1.5,d.width*Le.scale*.7),s.beginPath(),d.pts.forEach((f,u)=>{const{sx:g,sy:x}=o(f.x,f.z);u===0?s.moveTo(g,x):s.lineTo(g,x)}),s.stroke())}if(Ve!=null&&Ve.roadPaths){s.strokeStyle="#64748b",s.lineCap="round",s.lineJoin="round",s.lineWidth=Math.max(1,5.5*Le.scale);for(const d of Ve.roadPaths)d.length<2||(s.beginPath(),d.forEach((f,u)=>{const{sx:g,sy:x}=o(f.x,f.z);u===0?s.moveTo(g,x):s.lineTo(g,x)}),s.stroke())}const r=rd(),a={landmark:"#facc15",district:"#4ade80",village:"#38bdf8"};s.font="600 11px system-ui, sans-serif",s.textBaseline="middle";for(const d of r){const{sx:f,sy:u}=o(d.x,d.z);if(f<-40||f>e+40||u<-20||u>n+20)continue;s.fillStyle=a[d.cat],s.beginPath(),s.arc(f,u,5.5,0,Math.PI*2),s.fill(),s.strokeStyle="#0f172a",s.lineWidth=1.5,s.stroke();const g=s.measureText(d.label).width;s.fillStyle="rgba(15, 23, 42, 0.84)",s.fillRect(f+8,u-8,g+8,16),s.fillStyle="#f8fafc",s.fillText(d.label,f+12,u)}const c=ue?ue.position:Jt.position,{sx:l,sy:h}=o(c.x,c.z);s.fillStyle="#ef4444",s.beginPath(),s.arc(l,h,6.5,0,Math.PI*2),s.fill(),s.strokeStyle="#ffffff",s.lineWidth=2,s.stroke()},ad=i=>{i==="region"?(Le.cx=-100,Le.cz=200,Le.scale=.068,si==null||si.classList.add("active"),ii==null||ii.classList.remove("active")):(Le.cx=40,Le.cz=30,Le.scale=.42,ii==null||ii.classList.add("active"),si==null||si.classList.remove("active")),uo()},ji=(i=null)=>{var t;Si=i!==null?i:!Si,qi==null||qi.classList.toggle("hidden",!Si),Si&&(di.clear(),(t=document.exitPointerLock)==null||t.call(document),uo(),requestAnimationFrame(uo))};aa==null||aa.addEventListener("click",()=>ji(!0));ca==null||ca.addEventListener("click",()=>ji(!1));ii==null||ii.addEventListener("click",()=>ad("city"));si==null||si.addEventListener("click",()=>ad("region"));qi==null||qi.addEventListener("click",i=>{i.target===qi&&ji(!1)});let kn=null;Be==null||Be.addEventListener("pointerdown",i=>{var t;kn={x:i.clientX,y:i.clientY,cx:Le.cx,cz:Le.cz,moved:!1},(t=Be.setPointerCapture)==null||t.call(Be,i.pointerId)});Be==null||Be.addEventListener("pointermove",i=>{if(!kn)return;const t=i.clientX-kn.x,e=i.clientY-kn.y;Math.hypot(t,e)>4&&(kn.moved=!0),Le.cx=kn.cx-t/Le.scale,Le.cz=kn.cz-e/Le.scale,uo()});Be==null||Be.addEventListener("pointerup",i=>{if(!kn)return;const t=!kn.moved;if(kn=null,!t)return;const e=Be.getBoundingClientRect(),n=i.clientX-e.left,s=i.clientY-e.top,o=e.width,r=e.height,a=rd();let c=null,l=16;for(const f of a){const u=o*.5+(f.x-Le.cx)*Le.scale,g=r*.5+(f.z-Le.cz)*Le.scale,x=Math.hypot(n-u,s-g);x<l&&(l=x,c=f)}if(c){const f=c.key==="auto"?2.5:18;ih(c.x,c.z+f),ji(!1);return}const h=Le.cx+(n-o*.5)/Le.scale,d=Le.cz+(s-r*.5)/Le.scale;ih(h,d),ji(!1)});Be==null||Be.addEventListener("wheel",i=>{i.preventDefault();const t=i.deltaY<0?1.18:1/1.18;Le.scale=Math.max(.03,Math.min(2.5,Le.scale*t)),uo()},{passive:!1});window.addEventListener("keydown",i=>{if(i.code==="Space"&&!i.repeat&&Jt.active){const t=performance.now();if(t-la<320){const e=Jt.toggleFly();yi.textContent=e?"Létání":"Chůze",la=0}else la=t}di.add(i.code),i.code==="KeyE"&&(qe?vr():!cd()&&!ue&&Math.hypot(Jt.position.x-Ii.x,Jt.position.z-Ii.z)<26&&Tc()),i.code==="KeyT"&&(sn.enabled=!sn.enabled,sn.updateGeometry(),Jt.snapToTerrain(),hi.forEach(t=>t.snapToTerrain())),i.code==="KeyO"&&(Ve!=null&&Ve.toggleOrtofotoRoofs)&&Ve.toggleOrtofotoRoofs(),i.code==="KeyM"&&ji(),i.code==="Escape"&&Si&&ji(!1)});window.addEventListener("keyup",i=>di.delete(i.code));Je.domElement.addEventListener("click",()=>{var i,t;document.pointerLockElement!==Je.domElement&&((t=(i=Je.domElement).requestPointerLock)==null||t.call(i))});Je.domElement.addEventListener("contextmenu",i=>i.preventDefault());window.addEventListener("mousedown",i=>{Si||(i.button===0&&document.pointerLockElement===Je.domElement?!ue&&!qe&&Yn.shoot(zn):i.button===2&&!ue&&!qe&&Yn.setAiming(!0))});window.addEventListener("mouseup",i=>{i.button===2&&Yn.setAiming(!1)});window.addEventListener("mousemove",i=>{document.pointerLockElement===Je.domElement&&(Un-=i.movementX*.0028,Ri=Math.max(.08,Math.min(1.35,Ri+i.movementY*.0025)))});window.addEventListener("wheel",i=>{if(!Si&&!ue&&!qe&&Yn.hasAnyWeapon()&&!i.ctrlKey){Yn.cycleWeapon(i.deltaY>0?1:-1);return}Fn=Math.max(4,Math.min(45,Fn+i.deltaY*.01))},{passive:!0});window.addEventListener("resize",()=>{zn.aspect=window.innerWidth/window.innerHeight,zn.updateProjectionMatrix(),Je.setSize(window.innerWidth,window.innerHeight)});function cd(){if(ue)return ue.occupied=!1,Jt.position.set(ue.position.x+2.4,ue.position.y,ue.position.z),Jt.setActive(!0),ue=null,yi.textContent=Jt.flying?"Létání":"Chůze",yi.classList.remove("driving"),!0;{let i=null,t=5.5;for(const e of hi){if(e.exploded)continue;const n=Jt.position.distanceTo(e.position);n<t&&(t=n,i=e)}if(i)return i.occupied=!0,i.takenByPlayer=!0,ue=i,Jt.setActive(!1),yi.textContent=i.modelType==="roomster"?"Roomster":"VW up!",yi.classList.add("driving"),!0}return!1}const fn=document.getElementById("touch-joystick"),cr=document.getElementById("touch-knob"),xn=document.getElementById("btn-touch-fly"),Ko=document.getElementById("btn-touch-sprint"),Sn=document.getElementById("btn-touch-down"),Js=document.getElementById("btn-touch-action"),no=document.getElementById("btn-touch-repair"),Qs=document.getElementById("btn-touch-jump");let fo=null;const ld=(i,t)=>{if(!fn||!cr)return;const e=fn.getBoundingClientRect(),n=e.left+e.width*.5,s=e.top+e.height*.5,o=e.width*.38;let r=i-n,a=t-s;const c=Math.hypot(r,a);c>o&&(r=r/c*o,a=a/c*o),cr.style.transform=`translate(${r}px, ${a}px)`;const l=r/o,h=-a/o;Jt.touchMoveX=l,Jt.touchMoveY=h,ue&&(ue.touchSteer=-l,ue.touchThrottle=h)},hd=()=>{fo=null,cr&&(cr.style.transform="translate(0px, 0px)"),Jt.touchMoveX=0,Jt.touchMoveY=0,ue&&(ue.touchSteer=0,ue.touchThrottle=0)};fn==null||fn.addEventListener("touchstart",i=>{if(i.preventDefault(),fo===null&&i.changedTouches.length>0){const t=i.changedTouches[0];fo=t.identifier,ld(t.clientX,t.clientY)}},{passive:!1});fn==null||fn.addEventListener("touchmove",i=>{i.preventDefault();for(const t of i.changedTouches)if(t.identifier===fo){ld(t.clientX,t.clientY);break}},{passive:!1});fn==null||fn.addEventListener("touchend",i=>{for(const t of i.changedTouches)t.identifier===fo&&hd()});fn==null||fn.addEventListener("touchcancel",hd);let As=null,ac=0,cc=0,io=0;Je.domElement.addEventListener("touchstart",i=>{if(i.touches.length===1&&As===null){const t=i.touches[0];As=t.identifier,ac=t.clientX,cc=t.clientY}else i.touches.length===2&&(As=null,io=Math.hypot(i.touches[0].clientX-i.touches[1].clientX,i.touches[0].clientY-i.touches[1].clientY))},{passive:!0});Je.domElement.addEventListener("touchmove",i=>{if(i.touches.length===1&&As!==null){const t=i.touches[0];t.identifier===As&&(Un-=(t.clientX-ac)*.0055,Ri=Math.max(.08,Math.min(1.35,Ri+(t.clientY-cc)*.0045)),ac=t.clientX,cc=t.clientY)}else if(i.touches.length===2){const t=Math.hypot(i.touches[0].clientX-i.touches[1].clientX,i.touches[0].clientY-i.touches[1].clientY);io>0&&(Fn=Math.max(4,Math.min(45,Fn-(t-io)*.08))),io=t}},{passive:!0});Je.domElement.addEventListener("touchend",i=>{i.touches.length===0&&(As=null,io=0)});const dd=(i,t)=>{if(!i)return;i.addEventListener("pointerdown",n=>{n.preventDefault(),di.add(t),i.classList.add("is-active")});const e=()=>{di.delete(t),i.classList.remove("is-active")};i.addEventListener("pointerup",e),i.addEventListener("pointercancel",e),i.addEventListener("pointerleave",e)};dd(Qs,"Space");dd(Sn,"KeyC");let Jo=!1;Ko==null||Ko.addEventListener("click",()=>{Jo=!Jo,Jo?di.add("ShiftLeft"):di.delete("ShiftLeft"),Ko.classList.toggle("is-active",Jo)});xn==null||xn.addEventListener("click",()=>{if(!Jt.active)return;const i=Jt.toggleFly();yi.textContent=i?"Létání":"Chůze",xn.classList.toggle("is-active",i),Sn==null||Sn.classList.toggle("hidden",!i)});Js==null||Js.addEventListener("click",()=>{qe?vr():!cd()&&!ue&&Math.hypot(Jt.position.x-Ii.x,Jt.position.z-Ii.z)<26&&Tc(),ue?(Js.textContent="Vystoupit",xn==null||xn.classList.add("hidden"),Sn==null||Sn.classList.add("hidden"),Qs&&(Qs.textContent="Brzda")):(Js.textContent="Auto [E]",xn==null||xn.classList.remove("hidden"),Sn==null||Sn.classList.toggle("hidden",!Jt.flying),Qs&&(Qs.textContent="Skok"))});no==null||no.addEventListener("click",()=>{ue==null||ue.repair()});async function e1(){const i=await sn.loadOptionalDem("/terrain.json"),t=sn.createMesh(12e3,480);We.add(t);try{const e=await Px(We,sn,Gn);Ve=e,Jt.setLandmarkGroup(e.landmarkGroup),Jt.setRoofMeshes(e.roofMeshes),Jt.setGroundMeshes(e.roadMeshes),rc=new Yx(We,sn,Gn,e.roadPaths,hi,96);const n=Vx(We,sn,Gn),s=Sx(We,sn,Gn);Jt.setGroundMeshes([...e.roadMeshes||[],...(n==null?void 0:n.walkMeshes)||[],...s||[]]),Ex(We,sn,Gn);const o=yx(We,sn);We.add(ic("Hora Ebott",o.pos.x,o.baseY+o.peakH+5,o.pos.z));const r=i?"ČÚZK DEM":"údolí Rokytné";th.textContent=`Načteno (${e.sourceName}): ${e.buildingCount} budov, ${e.roadCount} cest, ${e.landmarkCount} dominant (${r})`}catch(e){th.textContent=`Chyba načtení mapy: ${e.message}`}Jt.snapToTerrain(),Yn.refreshPickupHeight(),hi.forEach(e=>e.snapToTerrain())}e1();const n1=new $g,ha=new bc,sh=new Z,oh=new Z;function ud(){requestAnimationFrame(ud);const i=Math.min(.05,n1.getDelta()),t=Jt.update(i,di,Un);qe&&(Jt.flying=!1,Jt.position.y<0&&(Jt.position.y=0),Jt.position.x=Math.max(-13.5,Math.min(20,Jt.position.x)),Jt.position.z=Math.max(-11.5,Math.min(11.5,Jt.position.z)),Jt.mesh.position.copy(Jt.position),Fn=Math.min(Fn,13.5)),rc&&!qe&&rc.update(i),qe||Xx(hi),Yn.update(i,Un);let e=0;for(const E of hi){const C=E.update(i,di);E===ue&&(e=C)}const n=ue?ue.position:Jt.position,s=ue?e:t,o=Yn.isAiming&&!ue&&!qe&&Yn.currentWeapon==="pistol",r=o?48:60;Math.abs(zn.fov-r)>.1&&(zn.fov+=(r-zn.fov)*Math.min(1,i*12),zn.updateProjectionMatrix());const a=!ue&&!qe&&Yn.currentWeapon==="pistol",c=n.y+(ue?1.6:a?2.28:1.7),l=Math.sin(Un)*Math.cos(Ri),h=Math.sin(Ri),d=Math.cos(Un)*Math.cos(Ri);let f=o?Math.min(Fn,3.1):Fn;if(!qe){if(Ve!=null&&Ve.landmarkGroup){oh.set(l,h,d);for(const E of[0,-.35]){sh.set(n.x,c+E,n.z),ha.set(sh,oh),ha.far=f;const C=ha.intersectObjects(Ve.landmarkGroup.children,!0);C.length>0&&(f=Math.min(f,Math.max(.25,C[0].distance-.38)))}}for(let E=.25;E<=f;E+=.25){const C=n.x+l*E,R=c+h*E,y=n.z+d*E;if(Gn.resolveCircle(C,y,.42,R).collided){f=Math.min(f,Math.max(.25,E-.35));break}}}!ue&&(Jt!=null&&Jt.mesh)&&(Jt.mesh.visible=f>=.55);const u=Math.cos(Un),g=-Math.sin(Un),x=o?.55:0,m=n.x+u*x,p=n.z+g*x,v=m+l*f;let M=c+h*f;const _=p+d*f;if(!qe){const E=sn.getSurfaceHeight(v,_)+.45;M<E&&(M=E)}if(zn.position.set(v,M,_),zn.lookAt(m,c,p),id.position.copy(zn.position),dn.position.set(n.x+140,n.y+145,n.z+110),dn.target.position.copy(n),qe)yi.textContent="Kostel sv. Markéty",Ln==null||Ln.classList.remove("hidden"),Ln&&(Ln.textContent="Odejít z kostela [E]");else{ue||(yi.textContent=Jt.flying?"Létání":"Chůze");const E=!ue&&Math.hypot(Jt.position.x-Ii.x,Jt.position.z-Ii.z)<26;Ln&&(Ln.classList.toggle("hidden",!E),E&&(Ln.textContent="Vstoupit do kostela [E]"))}Kx.textContent=`${Math.round(s*3.6)} km/h`,no&&no.classList.toggle("hidden",!(ue&&ue.health<99)),Sn&&!ue&&(Sn.classList.toggle("hidden",!Jt.flying),xn==null||xn.classList.toggle("is-active",Jt.flying));const P=td(n.x,n.z);Jx.textContent=`${P.lat.toFixed(5)}° N, ${P.lon.toFixed(5)}° E`,Je.render(qe?ho.scene:We,zn)}ud();
