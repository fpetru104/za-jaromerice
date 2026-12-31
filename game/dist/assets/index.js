(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Fc="170",tu=0,fl=1,eu=2,Yh=1,qh=2,di=3,Oi=0,en=1,de=2,Pi=0,Fs=1,pl=2,ml=3,gl=4,nu=5,Qi=100,iu=101,su=102,ou=103,ru=104,au=200,cu=201,lu=202,hu=203,ka=204,Ha=205,du=206,uu=207,fu=208,pu=209,mu=210,gu=211,xu=212,wu=213,vu=214,Ga=0,Va=1,Wa=2,Ws=3,Xa=4,Za=5,Ya=6,qa=7,Kh=0,_u=1,Mu=2,zi=0,yu=1,Su=2,bu=3,$h=4,Eu=5,Tu=6,Au=7,Jh=300,Xs=301,Zs=302,Ka=303,$a=304,Or=306,Je=1e3,Ci=1001,Ja=1002,Cn=1003,Ru=1004,Go=1005,jn=1006,Zr=1007,es=1008,xi=1009,jh=1010,Qh=1011,To=1012,Bc=1013,rs=1014,Qn=1015,No=1016,kc=1017,Hc=1018,Ys=1020,td=35902,ed=1021,nd=1022,Yn=1023,id=1024,sd=1025,Bs=1026,qs=1027,Gc=1028,Vc=1029,od=1030,Wc=1031,Xc=1033,br=33776,Er=33777,Tr=33778,Ar=33779,ja=35840,Qa=35841,tc=35842,ec=35843,nc=36196,ic=37492,sc=37496,oc=37808,rc=37809,ac=37810,cc=37811,lc=37812,hc=37813,dc=37814,uc=37815,fc=37816,pc=37817,mc=37818,gc=37819,xc=37820,wc=37821,Rr=36492,vc=36494,_c=36495,rd=36283,Mc=36284,yc=36285,Sc=36286,Cu=3200,Pu=3201,ad=0,zu=1,Ri="",pe="srgb",Js="srgb-linear",Fr="linear",De="srgb",us=7680,xl=519,Iu=512,Lu=513,Du=514,cd=515,Uu=516,Nu=517,Ou=518,Fu=519,bc=35044,wl="300 es",pi=2e3,Pr=2001;class js{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let vl=1234567;const wo=Math.PI/180,Ao=180/Math.PI;function ni(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]+"-"+pn[t&255]+pn[t>>8&255]+"-"+pn[t>>16&15|64]+pn[t>>24&255]+"-"+pn[e&63|128]+pn[e>>8&255]+"-"+pn[e>>16&255]+pn[e>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function cn(i,t,e){return Math.max(t,Math.min(e,i))}function Zc(i,t){return(i%t+t)%t}function Bu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function ku(i,t,e){return i!==t?(e-i)/(t-i):0}function vo(i,t,e){return(1-e)*i+e*t}function Hu(i,t,e,n){return vo(i,t,1-Math.exp(-e*n))}function Gu(i,t=1){return t-Math.abs(Zc(i,t*2)-t)}function Vu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Wu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Xu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Zu(i,t){return i+Math.random()*(t-i)}function Yu(i){return i*(.5-Math.random())}function qu(i){i!==void 0&&(vl=i);let t=vl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ku(i){return i*wo}function $u(i){return i*Ao}function Ju(i){return(i&i-1)===0&&i!==0}function ju(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Qu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function tf(i,t,e,n,s){const o=Math.cos,r=Math.sin,a=o(e/2),c=r(e/2),l=o((t+n)/2),d=r((t+n)/2),u=o((t-n)/2),p=r((t-n)/2),h=o((n-t)/2),g=r((n-t)/2);switch(s){case"XYX":i.set(a*d,c*u,c*p,a*l);break;case"YZY":i.set(c*p,a*d,c*u,a*l);break;case"ZXZ":i.set(c*u,c*p,a*d,a*l);break;case"XZX":i.set(a*d,c*g,c*h,a*l);break;case"YXY":i.set(c*h,a*d,c*g,a*l);break;case"ZYZ":i.set(c*g,c*h,a*d,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Zn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ze(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const _l={DEG2RAD:wo,RAD2DEG:Ao,generateUUID:ni,clamp:cn,euclideanModulo:Zc,mapLinear:Bu,inverseLerp:ku,lerp:vo,damp:Hu,pingpong:Gu,smoothstep:Vu,smootherstep:Wu,randInt:Xu,randFloat:Zu,randFloatSpread:Yu,seededRandom:qu,degToRad:Ku,radToDeg:$u,isPowerOfTwo:Ju,ceilPowerOfTwo:ju,floorPowerOfTwo:Qu,setQuaternionFromProperEuler:tf,normalize:ze,denormalize:Zn};class vt{constructor(t=0,e=0){vt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(cn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class me{constructor(t,e,n,s,o,r,a,c,l){me.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l)}set(t,e,n,s,o,r,a,c,l){const d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=o,d[5]=c,d[6]=n,d[7]=r,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],d=n[4],u=n[7],p=n[2],h=n[5],g=n[8],x=s[0],m=s[3],f=s[6],w=s[1],_=s[4],v=s[7],T=s[2],b=s[5],A=s[8];return o[0]=r*x+a*w+c*T,o[3]=r*m+a*_+c*b,o[6]=r*f+a*v+c*A,o[1]=l*x+d*w+u*T,o[4]=l*m+d*_+u*b,o[7]=l*f+d*v+u*A,o[2]=p*x+h*w+g*T,o[5]=p*m+h*_+g*b,o[8]=p*f+h*v+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8];return e*r*d-e*a*l-n*o*d+n*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8],u=d*r-a*l,p=a*c-d*o,h=l*o-r*c,g=e*u+n*p+s*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(s*l-d*n)*x,t[2]=(a*n-s*r)*x,t[3]=p*x,t[4]=(d*e-s*c)*x,t[5]=(s*o-a*e)*x,t[6]=h*x,t[7]=(n*c-l*e)*x,t[8]=(r*e-n*o)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Yr.makeScale(t,e)),this}rotate(t){return this.premultiply(Yr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Yr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Yr=new me;function ld(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ro(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ef(){const i=Ro("canvas");return i.style.display="block",i}const Ml={};function mo(i){i in Ml||(Ml[i]=!0,console.warn(i))}function nf(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function sf(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function of(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ae={enabled:!0,workingColorSpace:Js,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===De&&(i.r=mi(i.r),i.g=mi(i.g),i.b=mi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===De&&(i.r=ks(i.r),i.g=ks(i.g),i.b=ks(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ri?Fr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const yl=[.64,.33,.3,.6,.15,.06],Sl=[.2126,.7152,.0722],bl=[.3127,.329],El=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tl=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ae.define({[Js]:{primaries:yl,whitePoint:bl,transfer:Fr,toXYZ:El,fromXYZ:Tl,luminanceCoefficients:Sl,workingColorSpaceConfig:{unpackColorSpace:pe},outputColorSpaceConfig:{drawingBufferColorSpace:pe}},[pe]:{primaries:yl,whitePoint:bl,transfer:De,toXYZ:El,fromXYZ:Tl,luminanceCoefficients:Sl,outputColorSpaceConfig:{drawingBufferColorSpace:pe}}});let fs;class rf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{fs===void 0&&(fs=Ro("canvas")),fs.width=t.width,fs.height=t.height;const n=fs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=fs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ro("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=mi(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(mi(e[n]/255)*255):e[n]=mi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let af=0;class hd{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=ni(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(qr(s[r].image)):o.push(qr(s[r]))}else o=qr(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function qr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?rf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let cf=0;class fn extends js{constructor(t=fn.DEFAULT_IMAGE,e=fn.DEFAULT_MAPPING,n=Ci,s=Ci,o=jn,r=es,a=Yn,c=xi,l=fn.DEFAULT_ANISOTROPY,d=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=ni(),this.name="",this.source=new hd(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Je:t.x=t.x-Math.floor(t.x);break;case Ci:t.x=t.x<0?0:1;break;case Ja:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Je:t.y=t.y-Math.floor(t.y);break;case Ci:t.y=t.y<0?0:1;break;case Ja:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Jh;fn.DEFAULT_ANISOTROPY=1;class Fe{constructor(t=0,e=0,n=0,s=1){Fe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const c=t.elements,l=c[0],d=c[4],u=c[8],p=c[1],h=c[5],g=c[9],x=c[2],m=c[6],f=c[10];if(Math.abs(d-p)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+p)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+h+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(l+1)/2,v=(h+1)/2,T=(f+1)/2,b=(d+p)/4,A=(u+x)/4,R=(g+m)/4;return _>v&&_>T?_<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(_),s=b/n,o=A/n):v>T?v<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(v),n=b/s,o=R/s):T<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(T),n=A/o,s=R/o),this.set(n,s,o,e),this}let w=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(p-d)*(p-d));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-x)/w,this.z=(p-d)/w,this.w=Math.acos((l+h+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class lf extends js{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new fn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new hd(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class as extends lf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class dd extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class hf extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Oo{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let c=n[s+0],l=n[s+1],d=n[s+2],u=n[s+3];const p=o[r+0],h=o[r+1],g=o[r+2],x=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=d,t[e+3]=u;return}if(a===1){t[e+0]=p,t[e+1]=h,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==p||l!==h||d!==g){let m=1-a;const f=c*p+l*h+d*g+u*x,w=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){const T=Math.sqrt(_),b=Math.atan2(T,f*w);m=Math.sin(m*b)/T,a=Math.sin(a*b)/T}const v=a*w;if(c=c*m+p*v,l=l*m+h*v,d=d*m+g*v,u=u*m+x*v,m===1-a){const T=1/Math.sqrt(c*c+l*l+d*d+u*u);c*=T,l*=T,d*=T,u*=T}}t[e]=c,t[e+1]=l,t[e+2]=d,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],c=n[s+1],l=n[s+2],d=n[s+3],u=o[r],p=o[r+1],h=o[r+2],g=o[r+3];return t[e]=a*g+d*u+c*h-l*p,t[e+1]=c*g+d*p+l*u-a*h,t[e+2]=l*g+d*h+a*p-c*u,t[e+3]=d*g-a*u-c*p-l*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),d=a(s/2),u=a(o/2),p=c(n/2),h=c(s/2),g=c(o/2);switch(r){case"XYZ":this._x=p*d*u+l*h*g,this._y=l*h*u-p*d*g,this._z=l*d*g+p*h*u,this._w=l*d*u-p*h*g;break;case"YXZ":this._x=p*d*u+l*h*g,this._y=l*h*u-p*d*g,this._z=l*d*g-p*h*u,this._w=l*d*u+p*h*g;break;case"ZXY":this._x=p*d*u-l*h*g,this._y=l*h*u+p*d*g,this._z=l*d*g+p*h*u,this._w=l*d*u-p*h*g;break;case"ZYX":this._x=p*d*u-l*h*g,this._y=l*h*u+p*d*g,this._z=l*d*g-p*h*u,this._w=l*d*u+p*h*g;break;case"YZX":this._x=p*d*u+l*h*g,this._y=l*h*u+p*d*g,this._z=l*d*g-p*h*u,this._w=l*d*u-p*h*g;break;case"XZY":this._x=p*d*u-l*h*g,this._y=l*h*u-p*d*g,this._z=l*d*g+p*h*u,this._w=l*d*u+p*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],d=e[6],u=e[10],p=n+a+u;if(p>0){const h=.5/Math.sqrt(p+1);this._w=.25/h,this._x=(d-c)*h,this._y=(o-l)*h,this._z=(r-s)*h}else if(n>a&&n>u){const h=2*Math.sqrt(1+n-a-u);this._w=(d-c)/h,this._x=.25*h,this._y=(s+r)/h,this._z=(o+l)/h}else if(a>u){const h=2*Math.sqrt(1+a-n-u);this._w=(o-l)/h,this._x=(s+r)/h,this._y=.25*h,this._z=(c+d)/h}else{const h=2*Math.sqrt(1+u-n-a);this._w=(r-s)/h,this._x=(o+l)/h,this._y=(c+d)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(cn(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,d=e._w;return this._x=n*d+r*a+s*l-o*c,this._y=s*d+r*c+o*a-n*l,this._z=o*d+r*l+n*c-s*a,this._w=r*d-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const h=1-e;return this._w=h*r+e*this._w,this._x=h*n+e*this._x,this._y=h*s+e*this._y,this._z=h*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),d=Math.atan2(l,a),u=Math.sin((1-e)*d)/l,p=Math.sin(e*d)/l;return this._w=r*u+this._w*p,this._x=n*u+this._x*p,this._y=s*u+this._y*p,this._z=o*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class X{constructor(t=0,e=0,n=0){X.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Al.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Al.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*n),d=2*(a*e-o*s),u=2*(o*n-r*e);return this.x=e+c*l+r*u-a*d,this.y=n+c*d+a*l-o*u,this.z=s+c*u+o*d-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Kr.copy(this).projectOnVector(t),this.sub(Kr)}reflect(t){return this.sub(Kr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(cn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Kr=new X,Al=new Oo;class ds{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Gn):Gn.fromBufferAttribute(o,r),Gn.applyMatrix4(t.matrixWorld),this.expandByPoint(Gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vo.copy(n.boundingBox)),Vo.applyMatrix4(t.matrixWorld),this.union(Vo)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Gn),Gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(io),Wo.subVectors(this.max,io),ps.subVectors(t.a,io),ms.subVectors(t.b,io),gs.subVectors(t.c,io),Mi.subVectors(ms,ps),yi.subVectors(gs,ms),Wi.subVectors(ps,gs);let e=[0,-Mi.z,Mi.y,0,-yi.z,yi.y,0,-Wi.z,Wi.y,Mi.z,0,-Mi.x,yi.z,0,-yi.x,Wi.z,0,-Wi.x,-Mi.y,Mi.x,0,-yi.y,yi.x,0,-Wi.y,Wi.x,0];return!$r(e,ps,ms,gs,Wo)||(e=[1,0,0,0,1,0,0,0,1],!$r(e,ps,ms,gs,Wo))?!1:(Xo.crossVectors(Mi,yi),e=[Xo.x,Xo.y,Xo.z],$r(e,ps,ms,gs,Wo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ri=[new X,new X,new X,new X,new X,new X,new X,new X],Gn=new X,Vo=new ds,ps=new X,ms=new X,gs=new X,Mi=new X,yi=new X,Wi=new X,io=new X,Wo=new X,Xo=new X,Xi=new X;function $r(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){Xi.fromArray(i,o);const a=s.x*Math.abs(Xi.x)+s.y*Math.abs(Xi.y)+s.z*Math.abs(Xi.z),c=t.dot(Xi),l=e.dot(Xi),d=n.dot(Xi);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>a)return!1}return!0}const df=new ds,so=new X,Jr=new X;class Fo{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):df.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;so.subVectors(t,this.center);const e=so.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(so,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(so.copy(t.center).add(Jr)),this.expandByPoint(so.copy(t.center).sub(Jr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ai=new X,jr=new X,Zo=new X,Si=new X,Qr=new X,Yo=new X,ta=new X;class ud{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ai.copy(this.origin).addScaledVector(this.direction,e),ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){jr.copy(t).add(e).multiplyScalar(.5),Zo.copy(e).sub(t).normalize(),Si.copy(this.origin).sub(jr);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Zo),a=Si.dot(this.direction),c=-Si.dot(Zo),l=Si.lengthSq(),d=Math.abs(1-r*r);let u,p,h,g;if(d>0)if(u=r*c-a,p=r*a-c,g=o*d,u>=0)if(p>=-g)if(p<=g){const x=1/d;u*=x,p*=x,h=u*(u+r*p+2*a)+p*(r*u+p+2*c)+l}else p=o,u=Math.max(0,-(r*p+a)),h=-u*u+p*(p+2*c)+l;else p=-o,u=Math.max(0,-(r*p+a)),h=-u*u+p*(p+2*c)+l;else p<=-g?(u=Math.max(0,-(-r*o+a)),p=u>0?-o:Math.min(Math.max(-o,-c),o),h=-u*u+p*(p+2*c)+l):p<=g?(u=0,p=Math.min(Math.max(-o,-c),o),h=p*(p+2*c)+l):(u=Math.max(0,-(r*o+a)),p=u>0?o:Math.min(Math.max(-o,-c),o),h=-u*u+p*(p+2*c)+l);else p=r>0?-o:o,u=Math.max(0,-(r*p+a)),h=-u*u+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(jr).addScaledVector(Zo,p),h}intersectSphere(t,e){ai.subVectors(t.center,this.origin);const n=ai.dot(this.direction),s=ai.dot(ai)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,c;const l=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),d>=0?(o=(t.min.y-p.y)*d,r=(t.max.y-p.y)*d):(o=(t.max.y-p.y)*d,r=(t.min.y-p.y)*d),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),u>=0?(a=(t.min.z-p.z)*u,c=(t.max.z-p.z)*u):(a=(t.max.z-p.z)*u,c=(t.min.z-p.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ai)!==null}intersectTriangle(t,e,n,s,o){Qr.subVectors(e,t),Yo.subVectors(n,t),ta.crossVectors(Qr,Yo);let r=this.direction.dot(ta),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Si.subVectors(this.origin,t);const c=a*this.direction.dot(Yo.crossVectors(Si,Yo));if(c<0)return null;const l=a*this.direction.dot(Qr.cross(Si));if(l<0||c+l>r)return null;const d=-a*Si.dot(ta);return d<0?null:this.at(d/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ie{constructor(t,e,n,s,o,r,a,c,l,d,u,p,h,g,x,m){Ie.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l,d,u,p,h,g,x,m)}set(t,e,n,s,o,r,a,c,l,d,u,p,h,g,x,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=o,f[5]=r,f[9]=a,f[13]=c,f[2]=l,f[6]=d,f[10]=u,f[14]=p,f[3]=h,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ie().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/xs.setFromMatrixColumn(t,0).length(),o=1/xs.setFromMatrixColumn(t,1).length(),r=1/xs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const p=r*d,h=r*u,g=a*d,x=a*u;e[0]=c*d,e[4]=-c*u,e[8]=l,e[1]=h+g*l,e[5]=p-x*l,e[9]=-a*c,e[2]=x-p*l,e[6]=g+h*l,e[10]=r*c}else if(t.order==="YXZ"){const p=c*d,h=c*u,g=l*d,x=l*u;e[0]=p+x*a,e[4]=g*a-h,e[8]=r*l,e[1]=r*u,e[5]=r*d,e[9]=-a,e[2]=h*a-g,e[6]=x+p*a,e[10]=r*c}else if(t.order==="ZXY"){const p=c*d,h=c*u,g=l*d,x=l*u;e[0]=p-x*a,e[4]=-r*u,e[8]=g+h*a,e[1]=h+g*a,e[5]=r*d,e[9]=x-p*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const p=r*d,h=r*u,g=a*d,x=a*u;e[0]=c*d,e[4]=g*l-h,e[8]=p*l+x,e[1]=c*u,e[5]=x*l+p,e[9]=h*l-g,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const p=r*c,h=r*l,g=a*c,x=a*l;e[0]=c*d,e[4]=x-p*u,e[8]=g*u+h,e[1]=u,e[5]=r*d,e[9]=-a*d,e[2]=-l*d,e[6]=h*u+g,e[10]=p-x*u}else if(t.order==="XZY"){const p=r*c,h=r*l,g=a*c,x=a*l;e[0]=c*d,e[4]=-u,e[8]=l*d,e[1]=p*u+x,e[5]=r*d,e[9]=h*u-g,e[2]=g*u-h,e[6]=a*d,e[10]=x*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(uf,t,ff)}lookAt(t,e,n){const s=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),bi.crossVectors(n,En),bi.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),bi.crossVectors(n,En)),bi.normalize(),qo.crossVectors(En,bi),s[0]=bi.x,s[4]=qo.x,s[8]=En.x,s[1]=bi.y,s[5]=qo.y,s[9]=En.y,s[2]=bi.z,s[6]=qo.z,s[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],d=n[1],u=n[5],p=n[9],h=n[13],g=n[2],x=n[6],m=n[10],f=n[14],w=n[3],_=n[7],v=n[11],T=n[15],b=s[0],A=s[4],R=s[8],S=s[12],y=s[1],E=s[5],z=s[9],F=s[13],I=s[2],O=s[6],N=s[10],Z=s[14],V=s[3],at=s[7],ft=s[11],ot=s[15];return o[0]=r*b+a*y+c*I+l*V,o[4]=r*A+a*E+c*O+l*at,o[8]=r*R+a*z+c*N+l*ft,o[12]=r*S+a*F+c*Z+l*ot,o[1]=d*b+u*y+p*I+h*V,o[5]=d*A+u*E+p*O+h*at,o[9]=d*R+u*z+p*N+h*ft,o[13]=d*S+u*F+p*Z+h*ot,o[2]=g*b+x*y+m*I+f*V,o[6]=g*A+x*E+m*O+f*at,o[10]=g*R+x*z+m*N+f*ft,o[14]=g*S+x*F+m*Z+f*ot,o[3]=w*b+_*y+v*I+T*V,o[7]=w*A+_*E+v*O+T*at,o[11]=w*R+_*z+v*N+T*ft,o[15]=w*S+_*F+v*Z+T*ot,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],d=t[2],u=t[6],p=t[10],h=t[14],g=t[3],x=t[7],m=t[11],f=t[15];return g*(+o*c*u-s*l*u-o*a*p+n*l*p+s*a*h-n*c*h)+x*(+e*c*h-e*l*p+o*r*p-s*r*h+s*l*d-o*c*d)+m*(+e*l*u-e*a*h-o*r*u+n*r*h+o*a*d-n*l*d)+f*(-s*a*d-e*c*u+e*a*p+s*r*u-n*r*p+n*c*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8],u=t[9],p=t[10],h=t[11],g=t[12],x=t[13],m=t[14],f=t[15],w=u*m*l-x*p*l+x*c*h-a*m*h-u*c*f+a*p*f,_=g*p*l-d*m*l-g*c*h+r*m*h+d*c*f-r*p*f,v=d*x*l-g*u*l+g*a*h-r*x*h-d*a*f+r*u*f,T=g*u*c-d*x*c-g*a*p+r*x*p+d*a*m-r*u*m,b=e*w+n*_+s*v+o*T;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/b;return t[0]=w*A,t[1]=(x*p*o-u*m*o-x*s*h+n*m*h+u*s*f-n*p*f)*A,t[2]=(a*m*o-x*c*o+x*s*l-n*m*l-a*s*f+n*c*f)*A,t[3]=(u*c*o-a*p*o-u*s*l+n*p*l+a*s*h-n*c*h)*A,t[4]=_*A,t[5]=(d*m*o-g*p*o+g*s*h-e*m*h-d*s*f+e*p*f)*A,t[6]=(g*c*o-r*m*o-g*s*l+e*m*l+r*s*f-e*c*f)*A,t[7]=(r*p*o-d*c*o+d*s*l-e*p*l-r*s*h+e*c*h)*A,t[8]=v*A,t[9]=(g*u*o-d*x*o-g*n*h+e*x*h+d*n*f-e*u*f)*A,t[10]=(r*x*o-g*a*o+g*n*l-e*x*l-r*n*f+e*a*f)*A,t[11]=(d*a*o-r*u*o-d*n*l+e*u*l+r*n*h-e*a*h)*A,t[12]=T*A,t[13]=(d*x*s-g*u*s+g*n*p-e*x*p-d*n*m+e*u*m)*A,t[14]=(g*a*s-r*x*s-g*n*c+e*x*c+r*n*m-e*a*m)*A,t[15]=(r*u*s-d*a*s+d*n*c-e*u*c-r*n*p+e*a*p)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,d=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,d*a+n,d*c-s*r,0,l*c-s*a,d*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,d=r+r,u=a+a,p=o*l,h=o*d,g=o*u,x=r*d,m=r*u,f=a*u,w=c*l,_=c*d,v=c*u,T=n.x,b=n.y,A=n.z;return s[0]=(1-(x+f))*T,s[1]=(h+v)*T,s[2]=(g-_)*T,s[3]=0,s[4]=(h-v)*b,s[5]=(1-(p+f))*b,s[6]=(m+w)*b,s[7]=0,s[8]=(g+_)*A,s[9]=(m-w)*A,s[10]=(1-(p+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=xs.set(s[0],s[1],s[2]).length();const r=xs.set(s[4],s[5],s[6]).length(),a=xs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Vn.copy(this);const l=1/o,d=1/r,u=1/a;return Vn.elements[0]*=l,Vn.elements[1]*=l,Vn.elements[2]*=l,Vn.elements[4]*=d,Vn.elements[5]*=d,Vn.elements[6]*=d,Vn.elements[8]*=u,Vn.elements[9]*=u,Vn.elements[10]*=u,e.setFromRotationMatrix(Vn),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=pi){const c=this.elements,l=2*o/(e-t),d=2*o/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s);let h,g;if(a===pi)h=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===Pr)h=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=pi){const c=this.elements,l=1/(e-t),d=1/(n-s),u=1/(r-o),p=(e+t)*l,h=(n+s)*d;let g,x;if(a===pi)g=(r+o)*u,x=-2*u;else if(a===Pr)g=o*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-h,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const xs=new X,Vn=new Ie,uf=new X(0,0,0),ff=new X(1,1,1),bi=new X,qo=new X,En=new X,Rl=new Ie,Cl=new Oo;class ii{constructor(t=0,e=0,n=0,s=ii.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],d=s[9],u=s[2],p=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(cn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,h),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-cn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(cn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,h),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-cn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,h),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(cn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-cn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-d,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Rl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cl.setFromEuler(this),this.setFromQuaternion(Cl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ii.DEFAULT_ORDER="XYZ";class Yc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let pf=0;const Pl=new X,ws=new Oo,ci=new Ie,Ko=new X,oo=new X,mf=new X,gf=new Oo,zl=new X(1,0,0),Il=new X(0,1,0),Ll=new X(0,0,1),Dl={type:"added"},xf={type:"removed"},vs={type:"childadded",child:null},ea={type:"childremoved",child:null};class $e extends js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=$e.DEFAULT_UP.clone();const t=new X,e=new ii,n=new Oo,s=new X(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ie},normalMatrix:{value:new me}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=$e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.multiply(ws),this}rotateOnWorldAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.premultiply(ws),this}rotateX(t){return this.rotateOnAxis(zl,t)}rotateY(t){return this.rotateOnAxis(Il,t)}rotateZ(t){return this.rotateOnAxis(Ll,t)}translateOnAxis(t,e){return Pl.copy(t).applyQuaternion(this.quaternion),this.position.add(Pl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zl,t)}translateY(t){return this.translateOnAxis(Il,t)}translateZ(t){return this.translateOnAxis(Ll,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ko.copy(t):Ko.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(oo,Ko,this.up):ci.lookAt(Ko,oo,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),ws.setFromRotationMatrix(ci),this.quaternion.premultiply(ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Dl),vs.child=t,this.dispatchEvent(vs),vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xf),ea.child=t,this.dispatchEvent(ea),ea.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Dl),vs.child=t,this.dispatchEvent(vs),vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,t,mf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,gf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const u=c[l];o(t.shapes,u)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),d=r(t.images),u=r(t.shapes),p=r(t.skeletons),h=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(a){const c=[];for(const l in a){const d=a[l];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}$e.DEFAULT_UP=new X(0,1,0);$e.DEFAULT_MATRIX_AUTO_UPDATE=!0;$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Wn=new X,li=new X,na=new X,hi=new X,_s=new X,Ms=new X,Ul=new X,ia=new X,sa=new X,oa=new X,ra=new Fe,aa=new Fe,ca=new Fe;class Nn{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Wn.subVectors(t,e),s.cross(Wn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){Wn.subVectors(s,e),li.subVectors(n,e),na.subVectors(t,e);const r=Wn.dot(Wn),a=Wn.dot(li),c=Wn.dot(na),l=li.dot(li),d=li.dot(na),u=r*l-a*a;if(u===0)return o.set(0,0,0),null;const p=1/u,h=(l*c-a*d)*p,g=(r*d-a*c)*p;return o.set(1-h-g,g,h)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(t,e,n,s,o,r,a,c){return this.getBarycoord(t,e,n,s,hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,hi.x),c.addScaledVector(r,hi.y),c.addScaledVector(a,hi.z),c)}static getInterpolatedAttribute(t,e,n,s,o,r){return ra.setScalar(0),aa.setScalar(0),ca.setScalar(0),ra.fromBufferAttribute(t,e),aa.fromBufferAttribute(t,n),ca.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(ra,o.x),r.addScaledVector(aa,o.y),r.addScaledVector(ca,o.z),r}static isFrontFacing(t,e,n,s){return Wn.subVectors(n,e),li.subVectors(t,e),Wn.cross(li).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Wn.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Nn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Nn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return Nn.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return Nn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Nn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;_s.subVectors(s,n),Ms.subVectors(o,n),ia.subVectors(t,n);const c=_s.dot(ia),l=Ms.dot(ia);if(c<=0&&l<=0)return e.copy(n);sa.subVectors(t,s);const d=_s.dot(sa),u=Ms.dot(sa);if(d>=0&&u<=d)return e.copy(s);const p=c*u-d*l;if(p<=0&&c>=0&&d<=0)return r=c/(c-d),e.copy(n).addScaledVector(_s,r);oa.subVectors(t,o);const h=_s.dot(oa),g=Ms.dot(oa);if(g>=0&&h<=g)return e.copy(o);const x=h*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Ms,a);const m=d*g-h*u;if(m<=0&&u-d>=0&&h-g>=0)return Ul.subVectors(o,s),a=(u-d)/(u-d+(h-g)),e.copy(s).addScaledVector(Ul,a);const f=1/(m+x+p);return r=x*f,a=p*f,e.copy(n).addScaledVector(_s,r).addScaledVector(Ms,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const fd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},$o={h:0,s:0,l:0};function la(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class le{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ae.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ae.workingColorSpace){if(t=Zc(t,1),e=cn(e,0,1),n=cn(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=la(r,o,t+1/3),this.g=la(r,o,t),this.b=la(r,o,t-1/3)}return Ae.toWorkingColorSpace(this,s),this}setStyle(t,e=pe){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pe){const n=fd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mi(t.r),this.g=mi(t.g),this.b=mi(t.b),this}copyLinearToSRGB(t){return this.r=ks(t.r),this.g=ks(t.g),this.b=ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pe){return Ae.fromWorkingColorSpace(mn.copy(this),t),Math.round(cn(mn.r*255,0,255))*65536+Math.round(cn(mn.g*255,0,255))*256+Math.round(cn(mn.b*255,0,255))}getHexString(t=pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.fromWorkingColorSpace(mn.copy(this),e);const n=mn.r,s=mn.g,o=mn.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let c,l;const d=(a+r)/2;if(a===r)c=0,l=0;else{const u=r-a;switch(l=d<=.5?u/(r+a):u/(2-r-a),r){case n:c=(s-o)/u+(s<o?6:0);break;case s:c=(o-n)/u+2;break;case o:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=d,t}getRGB(t,e=Ae.workingColorSpace){return Ae.fromWorkingColorSpace(mn.copy(this),e),t.r=mn.r,t.g=mn.g,t.b=mn.b,t}getStyle(t=pe){Ae.fromWorkingColorSpace(mn.copy(this),t);const e=mn.r,n=mn.g,s=mn.b;return t!==pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ei),this.setHSL(Ei.h+t,Ei.s+e,Ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ei),t.getHSL($o);const n=vo(Ei.h,$o.h,e),s=vo(Ei.s,$o.s,e),o=vo(Ei.l,$o.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const mn=new le;le.NAMES=fd;let wf=0;class Qs extends js{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=ni(),this.name="",this.blending=Fs,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ka,this.blendDst=Ha,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=us,this.stencilZFail=us,this.stencilZPass=us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Fs&&(n.blending=this.blending),this.side!==Oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ka&&(n.blendSrc=this.blendSrc),this.blendDst!==Ha&&(n.blendDst=this.blendDst),this.blendEquation!==Qi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ws&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==us&&(n.stencilFail=this.stencilFail),this.stencilZFail!==us&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==us&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class qe extends Qs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=Kh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Qe=new X,Jo=new vt;class ln{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=bc,this.updateRanges=[],this.gpuType=Qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Jo.fromBufferAttribute(this,e),Jo.applyMatrix3(t),this.setXY(e,Jo.x,Jo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Zn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ze(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Zn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Zn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Zn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Zn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array),o=ze(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==bc&&(t.usage=this.usage),t}}class pd extends ln{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class md extends ln{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class re extends ln{constructor(t,e,n){super(new Float32Array(t),e,n)}}let vf=0;const zn=new Ie,ha=new $e,ys=new X,Tn=new ds,ro=new ds,an=new X;class Ce extends js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ld(t)?md:pd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new me().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return zn.makeRotationFromQuaternion(t),this.applyMatrix4(zn),this}rotateX(t){return zn.makeRotationX(t),this.applyMatrix4(zn),this}rotateY(t){return zn.makeRotationY(t),this.applyMatrix4(zn),this}rotateZ(t){return zn.makeRotationZ(t),this.applyMatrix4(zn),this}translate(t,e,n){return zn.makeTranslation(t,e,n),this.applyMatrix4(zn),this}scale(t,e,n){return zn.makeScale(t,e,n),this.applyMatrix4(zn),this}lookAt(t){return ha.lookAt(t),ha.updateMatrix(),this.applyMatrix4(ha.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new re(n,3))}else{for(let n=0,s=e.count;n<s;n++){const o=t[n];e.setXYZ(n,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ds);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];Tn.setFromBufferAttribute(o),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){const n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];ro.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(Tn.min,ro.min),Tn.expandByPoint(an),an.addVectors(Tn.max,ro.max),Tn.expandByPoint(an)):(Tn.expandByPoint(ro.min),Tn.expandByPoint(ro.max))}Tn.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)an.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(an));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,d=a.count;l<d;l++)an.fromBufferAttribute(a,l),c&&(ys.fromBufferAttribute(t,l),an.add(ys)),s=Math.max(s,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ln(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new X,c[R]=new X;const l=new X,d=new X,u=new X,p=new vt,h=new vt,g=new vt,x=new X,m=new X;function f(R,S,y){l.fromBufferAttribute(n,R),d.fromBufferAttribute(n,S),u.fromBufferAttribute(n,y),p.fromBufferAttribute(o,R),h.fromBufferAttribute(o,S),g.fromBufferAttribute(o,y),d.sub(l),u.sub(l),h.sub(p),g.sub(p);const E=1/(h.x*g.y-g.x*h.y);isFinite(E)&&(x.copy(d).multiplyScalar(g.y).addScaledVector(u,-h.y).multiplyScalar(E),m.copy(u).multiplyScalar(h.x).addScaledVector(d,-g.x).multiplyScalar(E),a[R].add(x),a[S].add(x),a[y].add(x),c[R].add(m),c[S].add(m),c[y].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let R=0,S=w.length;R<S;++R){const y=w[R],E=y.start,z=y.count;for(let F=E,I=E+z;F<I;F+=3)f(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const _=new X,v=new X,T=new X,b=new X;function A(R){T.fromBufferAttribute(s,R),b.copy(T);const S=a[R];_.copy(S),_.sub(T.multiplyScalar(T.dot(S))).normalize(),v.crossVectors(b,S);const E=v.dot(c[R])<0?-1:1;r.setXYZW(R,_.x,_.y,_.z,E)}for(let R=0,S=w.length;R<S;++R){const y=w[R],E=y.start,z=y.count;for(let F=E,I=E+z;F<I;F+=3)A(t.getX(F+0)),A(t.getX(F+1)),A(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ln(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,h=n.count;p<h;p++)n.setXYZ(p,0,0,0);const s=new X,o=new X,r=new X,a=new X,c=new X,l=new X,d=new X,u=new X;if(t)for(let p=0,h=t.count;p<h;p+=3){const g=t.getX(p+0),x=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,x),r.fromBufferAttribute(e,m),d.subVectors(r,o),u.subVectors(s,o),d.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(d),c.add(d),l.add(d),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,h=e.count;p<h;p+=3)s.fromBufferAttribute(e,p+0),o.fromBufferAttribute(e,p+1),r.fromBufferAttribute(e,p+2),d.subVectors(r,o),u.subVectors(s,o),d.cross(u),n.setXYZ(p+0,d.x,d.y,d.z),n.setXYZ(p+1,d.x,d.y,d.z),n.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)an.fromBufferAttribute(t,e),an.normalize(),t.setXYZ(e,an.x,an.y,an.z)}toNonIndexed(){function t(a,c){const l=a.array,d=a.itemSize,u=a.normalized,p=new l.constructor(c.length*d);let h=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?h=c[x]*a.data.stride+a.offset:h=c[x]*d;for(let f=0;f<d;f++)p[g++]=l[h++]}return new ln(p,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ce,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let d=0,u=l.length;d<u;d++){const p=l[d],h=t(p,n);c.push(h)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let u=0,p=l.length;u<p;u++){const h=l[u];d.push(h.toJSON(t.data))}d.length>0&&(s[c]=d,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const d=s[l];this.setAttribute(l,d.clone(e))}const o=t.morphAttributes;for(const l in o){const d=[],u=o[l];for(let p=0,h=u.length;p<h;p++)d.push(u[p].clone(e));this.morphAttributes[l]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,d=r.length;l<d;l++){const u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Nl=new Ie,Zi=new ud,jo=new Fo,Ol=new X,Qo=new X,tr=new X,er=new X,da=new X,nr=new X,Fl=new X,ir=new X;class M extends $e{constructor(t=new Ce,e=new qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){nr.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const d=a[c],u=o[c];d!==0&&(da.fromBufferAttribute(u,t),r?nr.addScaledVector(da,d):nr.addScaledVector(da.sub(e),d))}e.add(nr)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jo.copy(n.boundingSphere),jo.applyMatrix4(o),Zi.copy(t.ray).recast(t.near),!(jo.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(jo,Ol)===null||Zi.origin.distanceToSquared(Ol)>(t.far-t.near)**2))&&(Nl.copy(o).invert(),Zi.copy(t.ray).applyMatrix4(Nl),!(n.boundingBox!==null&&Zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Zi)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,d=o.attributes.uv1,u=o.attributes.normal,p=o.groups,h=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,x=p.length;g<x;g++){const m=p[g],f=r[m.materialIndex],w=Math.max(m.start,h.start),_=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let v=w,T=_;v<T;v+=3){const b=a.getX(v),A=a.getX(v+1),R=a.getX(v+2);s=sr(this,f,t,n,l,d,u,b,A,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,h.start),x=Math.min(a.count,h.start+h.count);for(let m=g,f=x;m<f;m+=3){const w=a.getX(m),_=a.getX(m+1),v=a.getX(m+2);s=sr(this,r,t,n,l,d,u,w,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,x=p.length;g<x;g++){const m=p[g],f=r[m.materialIndex],w=Math.max(m.start,h.start),_=Math.min(c.count,Math.min(m.start+m.count,h.start+h.count));for(let v=w,T=_;v<T;v+=3){const b=v,A=v+1,R=v+2;s=sr(this,f,t,n,l,d,u,b,A,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,h.start),x=Math.min(c.count,h.start+h.count);for(let m=g,f=x;m<f;m+=3){const w=m,_=m+1,v=m+2;s=sr(this,r,t,n,l,d,u,w,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function _f(i,t,e,n,s,o,r,a){let c;if(t.side===en?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,t.side===Oi,a),c===null)return null;ir.copy(a),ir.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(ir);return l<e.near||l>e.far?null:{distance:l,point:ir.clone(),object:i}}function sr(i,t,e,n,s,o,r,a,c,l){i.getVertexPosition(a,Qo),i.getVertexPosition(c,tr),i.getVertexPosition(l,er);const d=_f(i,t,e,n,Qo,tr,er,Fl);if(d){const u=new X;Nn.getBarycoord(Fl,Qo,tr,er,u),s&&(d.uv=Nn.getInterpolatedAttribute(s,a,c,l,u,new vt)),o&&(d.uv1=Nn.getInterpolatedAttribute(o,a,c,l,u,new vt)),r&&(d.normal=Nn.getInterpolatedAttribute(r,a,c,l,u,new X),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const p={a,b:c,c:l,normal:new X,materialIndex:0};Nn.getNormal(Qo,tr,er,p.normal),d.face=p,d.barycoord=u}return d}class U extends Ce{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],d=[],u=[];let p=0,h=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,s,r,2),g("x","z","y",1,-1,t,n,-e,s,r,3),g("x","y","z",1,-1,t,e,n,s,o,4),g("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(d,3)),this.setAttribute("uv",new re(u,2));function g(x,m,f,w,_,v,T,b,A,R,S){const y=v/A,E=T/R,z=v/2,F=T/2,I=b/2,O=A+1,N=R+1;let Z=0,V=0;const at=new X;for(let ft=0;ft<N;ft++){const ot=ft*E-F;for(let xt=0;xt<O;xt++){const mt=xt*y-z;at[x]=mt*w,at[m]=ot*_,at[f]=I,l.push(at.x,at.y,at.z),at[x]=0,at[m]=0,at[f]=b>0?1:-1,d.push(at.x,at.y,at.z),u.push(xt/A),u.push(1-ft/R),Z+=1}}for(let ft=0;ft<R;ft++)for(let ot=0;ot<A;ot++){const xt=p+ot+O*ft,mt=p+ot+O*(ft+1),K=p+(ot+1)+O*(ft+1),j=p+(ot+1)+O*ft;c.push(xt,mt,j),c.push(mt,K,j),V+=6}a.addGroup(h,V,S),h+=V,p+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new U(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ks(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function wn(i){const t={};for(let e=0;e<i.length;e++){const n=Ks(i[e]);for(const s in n)t[s]=n[s]}return t}function Mf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function gd(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}const yf={clone:Ks,merge:wn};var Sf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class wi extends Qs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sf,this.fragmentShader=bf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ks(t.uniforms),this.uniformsGroups=Mf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class xd extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=pi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ti=new X,Bl=new vt,kl=new vt;class An extends xd{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ao*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(wo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ao*2*Math.atan(Math.tan(wo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z)}getViewSize(t,e){return this.getViewBounds(t,Bl,kl),e.subVectors(kl,Bl)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(wo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ss=-90,bs=1;class Ef extends $e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new An(Ss,bs,t,e);s.layers=this.layers,this.add(s);const o=new An(Ss,bs,t,e);o.layers=this.layers,this.add(o);const r=new An(Ss,bs,t,e);r.layers=this.layers,this.add(r);const a=new An(Ss,bs,t,e);a.layers=this.layers,this.add(a);const c=new An(Ss,bs,t,e);c.layers=this.layers,this.add(c);const l=new An(Ss,bs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,d]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,d),t.setRenderTarget(u,p,h),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class wd extends fn{constructor(t,e,n,s,o,r,a,c,l,d){t=t!==void 0?t:[],e=e!==void 0?e:Xs,super(t,e,n,s,o,r,a,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Tf extends as{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new wd(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:jn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new U(5,5,5),o=new wi({name:"CubemapFromEquirect",uniforms:Ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Pi});o.uniforms.tEquirect.value=e;const r=new M(s,o),a=e.minFilter;return e.minFilter===es&&(e.minFilter=jn),new Ef(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}const ua=new X,Af=new X,Rf=new me;class Ji{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ua.subVectors(n,e).cross(Af.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ua),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Rf.getNormalMatrix(t),s=this.coplanarPoint(ua).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Yi=new Fo,or=new X;class qc{constructor(t=new Ji,e=new Ji,n=new Ji,s=new Ji,o=new Ji,r=new Ji){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=pi){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],d=s[5],u=s[6],p=s[7],h=s[8],g=s[9],x=s[10],m=s[11],f=s[12],w=s[13],_=s[14],v=s[15];if(n[0].setComponents(c-o,p-l,m-h,v-f).normalize(),n[1].setComponents(c+o,p+l,m+h,v+f).normalize(),n[2].setComponents(c+r,p+d,m+g,v+w).normalize(),n[3].setComponents(c-r,p-d,m-g,v-w).normalize(),n[4].setComponents(c-a,p-u,m-x,v-_).normalize(),e===pi)n[5].setComponents(c+a,p+u,m+x,v+_).normalize();else if(e===Pr)n[5].setComponents(a,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(t){return Yi.center.set(0,0,0),Yi.radius=.7071067811865476,Yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(or.x=s.normal.x>0?t.max.x:t.min.x,or.y=s.normal.y>0?t.max.y:t.min.y,or.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(or)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function vd(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function Cf(i){const t=new WeakMap;function e(a,c){const l=a.array,d=a.usage,u=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,d),a.onUploadCallback();let h;if(l instanceof Float32Array)h=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=i.SHORT;else if(l instanceof Uint32Array)h=i.UNSIGNED_INT;else if(l instanceof Int32Array)h=i.INT;else if(l instanceof Int8Array)h=i.BYTE;else if(l instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const d=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,d);else{u.sort((h,g)=>h.start-g.start);let p=0;for(let h=1;h<u.length;h++){const g=u[p],x=u[h];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++p,u[p]=x)}u.length=p+1;for(let h=0,g=u.length;h<g;h++){const x=u[h];i.bufferSubData(l,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}class je extends Ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,d=c+1,u=t/a,p=e/c,h=[],g=[],x=[],m=[];for(let f=0;f<d;f++){const w=f*p-r;for(let _=0;_<l;_++){const v=_*u-o;g.push(v,-w,0),x.push(0,0,1),m.push(_/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let w=0;w<a;w++){const _=w+l*f,v=w+l*(f+1),T=w+1+l*(f+1),b=w+1+l*f;h.push(_,v,b),h.push(v,T,b)}this.setIndex(h),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(x,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new je(t.width,t.height,t.widthSegments,t.heightSegments)}}var Pf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zf=`#ifdef USE_ALPHAHASH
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
#endif`,If=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Df=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Uf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nf=`#ifdef USE_AOMAP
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
#endif`,Of=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ff=`#ifdef USE_BATCHING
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
#endif`,Bf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vf=`#ifdef USE_IRIDESCENCE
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
#endif`,Wf=`#ifdef USE_BUMPMAP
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
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$f=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,jf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Qf=`#define PI 3.141592653589793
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
} // validated`,tp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ep=`vec3 transformedNormal = objectNormal;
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
#endif`,np=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ip=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,op=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rp="gl_FragColor = linearToOutputTexel( gl_FragColor );",ap=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cp=`#ifdef USE_ENVMAP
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
#endif`,lp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hp=`#ifdef USE_ENVMAP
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
#endif`,dp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,up=`#ifdef USE_ENVMAP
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
#endif`,fp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xp=`#ifdef USE_GRADIENTMAP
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
}`,wp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mp=`uniform bool receiveShadow;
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
#endif`,yp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ep=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ap=`PhysicalMaterial material;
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
#endif`,Rp=`struct PhysicalMaterial {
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
}`,Cp=`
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
#endif`,Pp=`#if defined( RE_IndirectDiffuse )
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
#endif`,zp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ip=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Up=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Np=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Op=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bp=`#if defined( USE_POINTS_UV )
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
#endif`,kp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xp=`#ifdef USE_MORPHTARGETS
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
#endif`,Zp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jp=`#ifdef USE_NORMALMAP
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
#endif`,Qp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,t0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,o0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,r0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,a0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,d0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p0=`float getShadowMask() {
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
}`,m0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g0=`#ifdef USE_SKINNING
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
#endif`,x0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,w0=`#ifdef USE_SKINNING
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
#endif`,v0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,y0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S0=`#ifdef USE_TRANSMISSION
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
#endif`,b0=`#ifdef USE_TRANSMISSION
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
#endif`,E0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const C0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P0=`uniform sampler2D t2D;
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
}`,z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,L0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U0=`#include <common>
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
}`,N0=`#if DEPTH_PACKING == 3200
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
}`,O0=`#define DISTANCE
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
}`,F0=`#define DISTANCE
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
}`,B0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,k0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H0=`uniform float scale;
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
}`,G0=`uniform vec3 diffuse;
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
}`,V0=`#include <common>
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
}`,W0=`uniform vec3 diffuse;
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
}`,X0=`#define LAMBERT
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
}`,Z0=`#define LAMBERT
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
}`,Y0=`#define MATCAP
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
}`,q0=`#define MATCAP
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
}`,K0=`#define NORMAL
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
}`,$0=`#define NORMAL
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
}`,J0=`#define PHONG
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
}`,j0=`#define PHONG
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
}`,Q0=`#define STANDARD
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
}`,tm=`#define STANDARD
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
}`,em=`#define TOON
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
}`,nm=`#define TOON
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
}`,im=`uniform float size;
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
}`,sm=`uniform vec3 diffuse;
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
}`,om=`#include <common>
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
}`,rm=`uniform vec3 color;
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
}`,am=`uniform float rotation;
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
}`,cm=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:Pf,alphahash_pars_fragment:zf,alphamap_fragment:If,alphamap_pars_fragment:Lf,alphatest_fragment:Df,alphatest_pars_fragment:Uf,aomap_fragment:Nf,aomap_pars_fragment:Of,batching_pars_vertex:Ff,batching_vertex:Bf,begin_vertex:kf,beginnormal_vertex:Hf,bsdfs:Gf,iridescence_fragment:Vf,bumpmap_pars_fragment:Wf,clipping_planes_fragment:Xf,clipping_planes_pars_fragment:Zf,clipping_planes_pars_vertex:Yf,clipping_planes_vertex:qf,color_fragment:Kf,color_pars_fragment:$f,color_pars_vertex:Jf,color_vertex:jf,common:Qf,cube_uv_reflection_fragment:tp,defaultnormal_vertex:ep,displacementmap_pars_vertex:np,displacementmap_vertex:ip,emissivemap_fragment:sp,emissivemap_pars_fragment:op,colorspace_fragment:rp,colorspace_pars_fragment:ap,envmap_fragment:cp,envmap_common_pars_fragment:lp,envmap_pars_fragment:hp,envmap_pars_vertex:dp,envmap_physical_pars_fragment:yp,envmap_vertex:up,fog_vertex:fp,fog_pars_vertex:pp,fog_fragment:mp,fog_pars_fragment:gp,gradientmap_pars_fragment:xp,lightmap_pars_fragment:wp,lights_lambert_fragment:vp,lights_lambert_pars_fragment:_p,lights_pars_begin:Mp,lights_toon_fragment:Sp,lights_toon_pars_fragment:bp,lights_phong_fragment:Ep,lights_phong_pars_fragment:Tp,lights_physical_fragment:Ap,lights_physical_pars_fragment:Rp,lights_fragment_begin:Cp,lights_fragment_maps:Pp,lights_fragment_end:zp,logdepthbuf_fragment:Ip,logdepthbuf_pars_fragment:Lp,logdepthbuf_pars_vertex:Dp,logdepthbuf_vertex:Up,map_fragment:Np,map_pars_fragment:Op,map_particle_fragment:Fp,map_particle_pars_fragment:Bp,metalnessmap_fragment:kp,metalnessmap_pars_fragment:Hp,morphinstance_vertex:Gp,morphcolor_vertex:Vp,morphnormal_vertex:Wp,morphtarget_pars_vertex:Xp,morphtarget_vertex:Zp,normal_fragment_begin:Yp,normal_fragment_maps:qp,normal_pars_fragment:Kp,normal_pars_vertex:$p,normal_vertex:Jp,normalmap_pars_fragment:jp,clearcoat_normal_fragment_begin:Qp,clearcoat_normal_fragment_maps:t0,clearcoat_pars_fragment:e0,iridescence_pars_fragment:n0,opaque_fragment:i0,packing:s0,premultiplied_alpha_fragment:o0,project_vertex:r0,dithering_fragment:a0,dithering_pars_fragment:c0,roughnessmap_fragment:l0,roughnessmap_pars_fragment:h0,shadowmap_pars_fragment:d0,shadowmap_pars_vertex:u0,shadowmap_vertex:f0,shadowmask_pars_fragment:p0,skinbase_vertex:m0,skinning_pars_vertex:g0,skinning_vertex:x0,skinnormal_vertex:w0,specularmap_fragment:v0,specularmap_pars_fragment:_0,tonemapping_fragment:M0,tonemapping_pars_fragment:y0,transmission_fragment:S0,transmission_pars_fragment:b0,uv_pars_fragment:E0,uv_pars_vertex:T0,uv_vertex:A0,worldpos_vertex:R0,background_vert:C0,background_frag:P0,backgroundCube_vert:z0,backgroundCube_frag:I0,cube_vert:L0,cube_frag:D0,depth_vert:U0,depth_frag:N0,distanceRGBA_vert:O0,distanceRGBA_frag:F0,equirect_vert:B0,equirect_frag:k0,linedashed_vert:H0,linedashed_frag:G0,meshbasic_vert:V0,meshbasic_frag:W0,meshlambert_vert:X0,meshlambert_frag:Z0,meshmatcap_vert:Y0,meshmatcap_frag:q0,meshnormal_vert:K0,meshnormal_frag:$0,meshphong_vert:J0,meshphong_frag:j0,meshphysical_vert:Q0,meshphysical_frag:tm,meshtoon_vert:em,meshtoon_frag:nm,points_vert:im,points_frag:sm,shadow_vert:om,shadow_frag:rm,sprite_vert:am,sprite_frag:cm},Kt={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},$n={basic:{uniforms:wn([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:wn([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,Kt.lights,{emissive:{value:new le(0)}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:wn([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,Kt.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:wn([Kt.common,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.roughnessmap,Kt.metalnessmap,Kt.fog,Kt.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:wn([Kt.common,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.gradientmap,Kt.fog,Kt.lights,{emissive:{value:new le(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:wn([Kt.common,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:wn([Kt.points,Kt.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:wn([Kt.common,Kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:wn([Kt.common,Kt.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:wn([Kt.common,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:wn([Kt.sprite,Kt.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distanceRGBA:{uniforms:wn([Kt.common,Kt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distanceRGBA_vert,fragmentShader:xe.distanceRGBA_frag},shadow:{uniforms:wn([Kt.lights,Kt.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};$n.physical={uniforms:wn([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};const rr={r:0,b:0,g:0},qi=new ii,lm=new Ie;function hm(i,t,e,n,s,o,r){const a=new le(0);let c=o===!0?0:1,l,d,u=null,p=0,h=null;function g(w){let _=w.isScene===!0?w.background:null;return _&&_.isTexture&&(_=(w.backgroundBlurriness>0?e:t).get(_)),_}function x(w){let _=!1;const v=g(w);v===null?f(a,c):v&&v.isColor&&(f(v,1),_=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,_){const v=g(_);v&&(v.isCubeTexture||v.mapping===Or)?(d===void 0&&(d=new M(new U(1,1,1),new wi({name:"BackgroundCubeMaterial",uniforms:Ks($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(T,b,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),qi.copy(_.backgroundRotation),qi.x*=-1,qi.y*=-1,qi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),d.material.uniforms.envMap.value=v,d.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(lm.makeRotationFromEuler(qi)),d.material.toneMapped=Ae.getTransfer(v.colorSpace)!==De,(u!==v||p!==v.version||h!==i.toneMapping)&&(d.material.needsUpdate=!0,u=v,p=v.version,h=i.toneMapping),d.layers.enableAll(),w.unshift(d,d.geometry,d.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new M(new je(2,2),new wi({name:"BackgroundMaterial",uniforms:Ks($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Ae.getTransfer(v.colorSpace)!==De,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||p!==v.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,p=v.version,h=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function f(w,_){w.getRGB(rr,gd(i)),n.buffers.color.setClear(rr.r,rr.g,rr.b,_,r)}return{getClearColor:function(){return a},setClearColor:function(w,_=1){a.set(w),c=_,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,f(a,c)},render:x,addToRenderList:m}}function dm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null);let o=s,r=!1;function a(y,E,z,F,I){let O=!1;const N=u(F,z,E);o!==N&&(o=N,l(o.object)),O=h(y,F,z,I),O&&g(y,F,z,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(O||r)&&(r=!1,v(y,E,z,F),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function d(y){return i.deleteVertexArray(y)}function u(y,E,z){const F=z.wireframe===!0;let I=n[y.id];I===void 0&&(I={},n[y.id]=I);let O=I[E.id];O===void 0&&(O={},I[E.id]=O);let N=O[F];return N===void 0&&(N=p(c()),O[F]=N),N}function p(y){const E=[],z=[],F=[];for(let I=0;I<e;I++)E[I]=0,z[I]=0,F[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:z,attributeDivisors:F,object:y,attributes:{},index:null}}function h(y,E,z,F){const I=o.attributes,O=E.attributes;let N=0;const Z=z.getAttributes();for(const V in Z)if(Z[V].location>=0){const ft=I[V];let ot=O[V];if(ot===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(ot=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(ot=y.instanceColor)),ft===void 0||ft.attribute!==ot||ot&&ft.data!==ot.data)return!0;N++}return o.attributesNum!==N||o.index!==F}function g(y,E,z,F){const I={},O=E.attributes;let N=0;const Z=z.getAttributes();for(const V in Z)if(Z[V].location>=0){let ft=O[V];ft===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(ft=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(ft=y.instanceColor));const ot={};ot.attribute=ft,ft&&ft.data&&(ot.data=ft.data),I[V]=ot,N++}o.attributes=I,o.attributesNum=N,o.index=F}function x(){const y=o.newAttributes;for(let E=0,z=y.length;E<z;E++)y[E]=0}function m(y){f(y,0)}function f(y,E){const z=o.newAttributes,F=o.enabledAttributes,I=o.attributeDivisors;z[y]=1,F[y]===0&&(i.enableVertexAttribArray(y),F[y]=1),I[y]!==E&&(i.vertexAttribDivisor(y,E),I[y]=E)}function w(){const y=o.newAttributes,E=o.enabledAttributes;for(let z=0,F=E.length;z<F;z++)E[z]!==y[z]&&(i.disableVertexAttribArray(z),E[z]=0)}function _(y,E,z,F,I,O,N){N===!0?i.vertexAttribIPointer(y,E,z,I,O):i.vertexAttribPointer(y,E,z,F,I,O)}function v(y,E,z,F){x();const I=F.attributes,O=z.getAttributes(),N=E.defaultAttributeValues;for(const Z in O){const V=O[Z];if(V.location>=0){let at=I[Z];if(at===void 0&&(Z==="instanceMatrix"&&y.instanceMatrix&&(at=y.instanceMatrix),Z==="instanceColor"&&y.instanceColor&&(at=y.instanceColor)),at!==void 0){const ft=at.normalized,ot=at.itemSize,xt=t.get(at);if(xt===void 0)continue;const mt=xt.buffer,K=xt.type,j=xt.bytesPerElement,st=K===i.INT||K===i.UNSIGNED_INT||at.gpuType===Bc;if(at.isInterleavedBufferAttribute){const tt=at.data,ht=tt.stride,yt=at.offset;if(tt.isInstancedInterleavedBuffer){for(let dt=0;dt<V.locationSize;dt++)f(V.location+dt,tt.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let dt=0;dt<V.locationSize;dt++)m(V.location+dt);i.bindBuffer(i.ARRAY_BUFFER,mt);for(let dt=0;dt<V.locationSize;dt++)_(V.location+dt,ot/V.locationSize,K,ft,ht*j,(yt+ot/V.locationSize*dt)*j,st)}else{if(at.isInstancedBufferAttribute){for(let tt=0;tt<V.locationSize;tt++)f(V.location+tt,at.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let tt=0;tt<V.locationSize;tt++)m(V.location+tt);i.bindBuffer(i.ARRAY_BUFFER,mt);for(let tt=0;tt<V.locationSize;tt++)_(V.location+tt,ot/V.locationSize,K,ft,ot*j,ot/V.locationSize*tt*j,st)}}else if(N!==void 0){const ft=N[Z];if(ft!==void 0)switch(ft.length){case 2:i.vertexAttrib2fv(V.location,ft);break;case 3:i.vertexAttrib3fv(V.location,ft);break;case 4:i.vertexAttrib4fv(V.location,ft);break;default:i.vertexAttrib1fv(V.location,ft)}}}}w()}function T(){R();for(const y in n){const E=n[y];for(const z in E){const F=E[z];for(const I in F)d(F[I].object),delete F[I];delete E[z]}delete n[y]}}function b(y){if(n[y.id]===void 0)return;const E=n[y.id];for(const z in E){const F=E[z];for(const I in F)d(F[I].object),delete F[I];delete E[z]}delete n[y.id]}function A(y){for(const E in n){const z=n[E];if(z[y.id]===void 0)continue;const F=z[y.id];for(const I in F)d(F[I].object),delete F[I];delete z[y.id]}}function R(){S(),r=!0,o!==s&&(o=s,l(o.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:w}}function um(i,t,e){let n;function s(l){n=l}function o(l,d){i.drawArrays(n,l,d),e.update(d,n,1)}function r(l,d,u){u!==0&&(i.drawArraysInstanced(n,l,d,u),e.update(d,n,u))}function a(l,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,u);let h=0;for(let g=0;g<u;g++)h+=d[g];e.update(h,n,1)}function c(l,d,u,p){if(u===0)return;const h=t.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<l.length;g++)r(l[g],d[g],p[g]);else{h.multiDrawArraysInstancedWEBGL(n,l,0,d,0,p,0,u);let g=0;for(let x=0;x<u;x++)g+=d[x]*p[x];e.update(g,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function fm(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(A){return!(A!==Yn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const R=A===No&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==xi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Qn&&!R)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const u=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:p,maxTextures:h,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:w,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:T,maxSamples:b}}function pm(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new Ji,a=new me,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){const h=u.length!==0||p||n!==0||s;return s=p,n=u.length,h},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,p){e=d(u,p,0)},this.setState=function(u,p,h){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||o&&!m)o?d(null):l();else{const w=o?0:n,_=w*4;let v=f.clippingState||null;c.value=v,v=d(g,p,_,h);for(let T=0;T!==_;++T)v[T]=e[T];f.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(u,p,h,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=c.value,g!==!0||m===null){const f=h+x*4,w=p.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<f)&&(m=new Float32Array(f));for(let _=0,v=h;_!==x;++_,v+=4)r.copy(u[_]).applyMatrix4(w,a),r.normal.toArray(m,v),m[v+3]=r.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function mm(i){let t=new WeakMap;function e(r,a){return a===Ka?r.mapping=Xs:a===$a&&(r.mapping=Zs),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Ka||a===$a)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new Tf(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}class _d extends xd{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ns=4,Hl=[.125,.215,.35,.446,.526,.582],ts=20,fa=new _d,Gl=new le;let pa=null,ma=0,ga=0,xa=!1;const ji=(1+Math.sqrt(5))/2,Es=1/ji,Vl=[new X(-ji,Es,0),new X(ji,Es,0),new X(-Es,0,ji),new X(Es,0,ji),new X(0,ji,-Es),new X(0,ji,Es),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)];class Wl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){pa=this._renderer.getRenderTarget(),ma=this._renderer.getActiveCubeFace(),ga=this._renderer.getActiveMipmapLevel(),xa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(pa,ma,ga),this._renderer.xr.enabled=xa,t.scissorTest=!1,ar(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Xs||t.mapping===Zs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),pa=this._renderer.getRenderTarget(),ma=this._renderer.getActiveCubeFace(),ga=this._renderer.getActiveMipmapLevel(),xa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:jn,minFilter:jn,generateMipmaps:!1,type:No,format:Yn,colorSpace:Js,depthBuffer:!1},s=Xl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xl(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gm(o)),this._blurMaterial=xm(o,t,e)}return s}_compileMaterial(t){const e=new M(this._lodPlanes[0],t);this._renderer.compile(e,fa)}_sceneToCubeUV(t,e,n,s){const a=new An(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,p=d.toneMapping;d.getClearColor(Gl),d.toneMapping=zi,d.autoClear=!1;const h=new qe({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),g=new M(new U,h);let x=!1;const m=t.background;m?m.isColor&&(h.color.copy(m),t.background=null,x=!0):(h.color.copy(Gl),x=!0);for(let f=0;f<6;f++){const w=f%3;w===0?(a.up.set(0,c[f],0),a.lookAt(l[f],0,0)):w===1?(a.up.set(0,0,c[f]),a.lookAt(0,l[f],0)):(a.up.set(0,c[f],0),a.lookAt(0,0,l[f]));const _=this._cubeSize;ar(s,w*_,f>2?_:0,_,_),d.setRenderTarget(s),x&&d.render(g,a),d.render(t,a)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=p,d.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Xs||t.mapping===Zs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zl());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new M(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;ar(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,fa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Vl[(s-o-1)%Vl.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,u=new M(this._lodPlanes[s],l),p=l.uniforms,h=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*h):2*Math.PI/(2*ts-1),x=o/g,m=isFinite(o)?1+Math.floor(d*x):ts;m>ts&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ts}`);const f=[];let w=0;for(let A=0;A<ts;++A){const R=A/x,S=Math.exp(-R*R/2);f.push(S),A===0?w+=S:A<m&&(w+=2*S)}for(let A=0;A<f.length;A++)f[A]=f[A]/w;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=f,p.latitudinal.value=r==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:_}=this;p.dTheta.value=g,p.mipInt.value=_-n;const v=this._sizeLods[s],T=3*v*(s>_-Ns?s-_+Ns:0),b=4*(this._cubeSize-v);ar(e,T,b,3*v,2*v),c.setRenderTarget(e),c.render(u,fa)}}function gm(i){const t=[],e=[],n=[];let s=i;const o=i-Ns+1+Hl.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>i-Ns?c=Hl[r-i+Ns-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),d=-l,u=1+l,p=[d,d,u,d,u,u,d,d,u,u,d,u],h=6,g=6,x=3,m=2,f=1,w=new Float32Array(x*g*h),_=new Float32Array(m*g*h),v=new Float32Array(f*g*h);for(let b=0;b<h;b++){const A=b%3*2/3-1,R=b>2?0:-1,S=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];w.set(S,x*g*b),_.set(p,m*g*b);const y=[b,b,b,b,b,b];v.set(y,f*g*b)}const T=new Ce;T.setAttribute("position",new ln(w,x)),T.setAttribute("uv",new ln(_,m)),T.setAttribute("faceIndex",new ln(v,f)),t.push(T),s>Ns&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Xl(i,t,e){const n=new as(i,t,e);return n.texture.mapping=Or,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ar(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function xm(i,t,e){const n=new Float32Array(ts),s=new X(0,1,0);return new wi({name:"SphericalGaussianBlur",defines:{n:ts,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Kc(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Zl(){return new wi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kc(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Yl(){return new wi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Kc(){return`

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
	`}function wm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Ka||c===$a,d=c===Xs||c===Zs;if(l||d){let u=t.get(a);const p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new Wl(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const h=a.image;return l&&h&&h.height>0||d&&h&&s(h)?(e===null&&(e=new Wl(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let d=0;d<l;d++)a[d]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function vm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&mo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function _m(i,t,e,n){const s={},o=new WeakMap;function r(u){const p=u.target;p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);for(const g in p.morphAttributes){const x=p.morphAttributes[g];for(let m=0,f=x.length;m<f;m++)t.remove(x[m])}p.removeEventListener("dispose",r),delete s[p.id];const h=o.get(p);h&&(t.remove(h),o.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(u,p){return s[p.id]===!0||(p.addEventListener("dispose",r),s[p.id]=!0,e.memory.geometries++),p}function c(u){const p=u.attributes;for(const g in p)t.update(p[g],i.ARRAY_BUFFER);const h=u.morphAttributes;for(const g in h){const x=h[g];for(let m=0,f=x.length;m<f;m++)t.update(x[m],i.ARRAY_BUFFER)}}function l(u){const p=[],h=u.index,g=u.attributes.position;let x=0;if(h!==null){const w=h.array;x=h.version;for(let _=0,v=w.length;_<v;_+=3){const T=w[_+0],b=w[_+1],A=w[_+2];p.push(T,b,b,A,A,T)}}else if(g!==void 0){const w=g.array;x=g.version;for(let _=0,v=w.length/3-1;_<v;_+=3){const T=_+0,b=_+1,A=_+2;p.push(T,b,b,A,A,T)}}else return;const m=new(ld(p)?md:pd)(p,1);m.version=x;const f=o.get(u);f&&t.remove(f),o.set(u,m)}function d(u){const p=o.get(u);if(p){const h=u.index;h!==null&&p.version<h.version&&l(u)}else l(u);return o.get(u)}return{get:a,update:c,getWireframeAttribute:d}}function Mm(i,t,e){let n;function s(p){n=p}let o,r;function a(p){o=p.type,r=p.bytesPerElement}function c(p,h){i.drawElements(n,h,o,p*r),e.update(h,n,1)}function l(p,h,g){g!==0&&(i.drawElementsInstanced(n,h,o,p*r,g),e.update(h,n,g))}function d(p,h,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,o,p,0,g);let m=0;for(let f=0;f<g;f++)m+=h[f];e.update(m,n,1)}function u(p,h,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<p.length;f++)l(p[f]/r,h[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(n,h,0,o,p,0,x,0,g);let f=0;for(let w=0;w<g;w++)f+=h[w]*x[w];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function ym(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Sm(i,t,e){const n=new WeakMap,s=new Fe;function o(r,a,c){const l=r.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=d!==void 0?d.length:0;let p=n.get(a);if(p===void 0||p.count!==u){let y=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var h=y;p!==void 0&&p.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],w=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),x===!0&&(v=2),m===!0&&(v=3);let T=a.attributes.position.count*v,b=1;T>t.maxTextureSize&&(b=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const A=new Float32Array(T*b*4*u),R=new dd(A,T,b,u);R.type=Qn,R.needsUpdate=!0;const S=v*4;for(let E=0;E<u;E++){const z=f[E],F=w[E],I=_[E],O=T*b*4*E;for(let N=0;N<z.count;N++){const Z=N*S;g===!0&&(s.fromBufferAttribute(z,N),A[O+Z+0]=s.x,A[O+Z+1]=s.y,A[O+Z+2]=s.z,A[O+Z+3]=0),x===!0&&(s.fromBufferAttribute(F,N),A[O+Z+4]=s.x,A[O+Z+5]=s.y,A[O+Z+6]=s.z,A[O+Z+7]=0),m===!0&&(s.fromBufferAttribute(I,N),A[O+Z+8]=s.x,A[O+Z+9]=s.y,A[O+Z+10]=s.z,A[O+Z+11]=I.itemSize===4?s.w:1)}}p={count:u,texture:R,size:new vt(T,b)},n.set(a,p),a.addEventListener("dispose",y)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const x=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:o}}function bm(i,t,e,n){let s=new WeakMap;function o(c){const l=n.render.frame,d=c.geometry,u=t.get(c,d);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return u}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}class Md extends fn{constructor(t,e,n,s,o,r,a,c,l,d=Bs){if(d!==Bs&&d!==qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===Bs&&(n=rs),n===void 0&&d===qs&&(n=Ys),super(null,s,o,r,a,c,d,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Cn,this.minFilter=c!==void 0?c:Cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const yd=new fn,ql=new Md(1,1),Sd=new dd,bd=new hf,Ed=new wd,Kl=[],$l=[],Jl=new Float32Array(16),jl=new Float32Array(9),Ql=new Float32Array(4);function to(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=Kl[s];if(o===void 0&&(o=new Float32Array(s),Kl[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function on(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Br(i,t){let e=$l[t];e===void 0&&(e=new Int32Array(t),$l[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Em(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Tm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2fv(this.addr,t),on(e,t)}}function Am(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;i.uniform3fv(this.addr,t),on(e,t)}}function Rm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4fv(this.addr,t),on(e,t)}}function Cm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(sn(e,n))return;Ql.set(n),i.uniformMatrix2fv(this.addr,!1,Ql),on(e,n)}}function Pm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(sn(e,n))return;jl.set(n),i.uniformMatrix3fv(this.addr,!1,jl),on(e,n)}}function zm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(sn(e,n))return;Jl.set(n),i.uniformMatrix4fv(this.addr,!1,Jl),on(e,n)}}function Im(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Lm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2iv(this.addr,t),on(e,t)}}function Dm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3iv(this.addr,t),on(e,t)}}function Um(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4iv(this.addr,t),on(e,t)}}function Nm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Om(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2uiv(this.addr,t),on(e,t)}}function Fm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3uiv(this.addr,t),on(e,t)}}function Bm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4uiv(this.addr,t),on(e,t)}}function km(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(ql.compareFunction=cd,o=ql):o=yd,e.setTexture2D(t||o,s)}function Hm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||bd,s)}function Gm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ed,s)}function Vm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Sd,s)}function Wm(i){switch(i){case 5126:return Em;case 35664:return Tm;case 35665:return Am;case 35666:return Rm;case 35674:return Cm;case 35675:return Pm;case 35676:return zm;case 5124:case 35670:return Im;case 35667:case 35671:return Lm;case 35668:case 35672:return Dm;case 35669:case 35673:return Um;case 5125:return Nm;case 36294:return Om;case 36295:return Fm;case 36296:return Bm;case 35678:case 36198:case 36298:case 36306:case 35682:return km;case 35679:case 36299:case 36307:return Hm;case 35680:case 36300:case 36308:case 36293:return Gm;case 36289:case 36303:case 36311:case 36292:return Vm}}function Xm(i,t){i.uniform1fv(this.addr,t)}function Zm(i,t){const e=to(t,this.size,2);i.uniform2fv(this.addr,e)}function Ym(i,t){const e=to(t,this.size,3);i.uniform3fv(this.addr,e)}function qm(i,t){const e=to(t,this.size,4);i.uniform4fv(this.addr,e)}function Km(i,t){const e=to(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function $m(i,t){const e=to(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Jm(i,t){const e=to(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function jm(i,t){i.uniform1iv(this.addr,t)}function Qm(i,t){i.uniform2iv(this.addr,t)}function tg(i,t){i.uniform3iv(this.addr,t)}function eg(i,t){i.uniform4iv(this.addr,t)}function ng(i,t){i.uniform1uiv(this.addr,t)}function ig(i,t){i.uniform2uiv(this.addr,t)}function sg(i,t){i.uniform3uiv(this.addr,t)}function og(i,t){i.uniform4uiv(this.addr,t)}function rg(i,t,e){const n=this.cache,s=t.length,o=Br(e,s);sn(n,o)||(i.uniform1iv(this.addr,o),on(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||yd,o[r])}function ag(i,t,e){const n=this.cache,s=t.length,o=Br(e,s);sn(n,o)||(i.uniform1iv(this.addr,o),on(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||bd,o[r])}function cg(i,t,e){const n=this.cache,s=t.length,o=Br(e,s);sn(n,o)||(i.uniform1iv(this.addr,o),on(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||Ed,o[r])}function lg(i,t,e){const n=this.cache,s=t.length,o=Br(e,s);sn(n,o)||(i.uniform1iv(this.addr,o),on(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Sd,o[r])}function hg(i){switch(i){case 5126:return Xm;case 35664:return Zm;case 35665:return Ym;case 35666:return qm;case 35674:return Km;case 35675:return $m;case 35676:return Jm;case 5124:case 35670:return jm;case 35667:case 35671:return Qm;case 35668:case 35672:return tg;case 35669:case 35673:return eg;case 5125:return ng;case 36294:return ig;case 36295:return sg;case 36296:return og;case 35678:case 36198:case 36298:case 36306:case 35682:return rg;case 35679:case 36299:case 36307:return ag;case 35680:case 36300:case 36308:case 36293:return cg;case 36289:case 36303:case 36311:case 36292:return lg}}class dg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Wm(e.type)}}class ug{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=hg(e.type)}}class fg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const wa=/(\w+)(\])?(\[|\.)?/g;function th(i,t){i.seq.push(t),i.map[t.id]=t}function pg(i,t,e){const n=i.name,s=n.length;for(wa.lastIndex=0;;){const o=wa.exec(n),r=wa.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){th(e,l===void 0?new dg(a,i,t):new ug(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new fg(a),th(e,u)),e=u}}}class Cr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);pg(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function eh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const mg=37297;let gg=0;function xg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const nh=new me;function wg(i){Ae._getMatrix(nh,Ae.workingColorSpace,i);const t=`mat3( ${nh.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(i)){case Fr:return[t,"LinearTransferOETF"];case De:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ih(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+xg(i.getShaderSource(t),r)}else return s}function vg(i,t){const e=wg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function _g(i,t){let e;switch(t){case yu:e="Linear";break;case Su:e="Reinhard";break;case bu:e="Cineon";break;case $h:e="ACESFilmic";break;case Tu:e="AgX";break;case Au:e="Neutral";break;case Eu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const cr=new X;function Mg(){Ae.getLuminanceCoefficients(cr);const i=cr.x.toFixed(4),t=cr.y.toFixed(4),e=cr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(go).join(`
`)}function Sg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function bg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function go(i){return i!==""}function sh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function oh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Eg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ec(i){return i.replace(Eg,Ag)}const Tg=new Map;function Ag(i,t){let e=xe[t];if(e===void 0){const n=Tg.get(t);if(n!==void 0)e=xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ec(e)}const Rg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rh(i){return i.replace(Rg,Cg)}function Cg(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function ah(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Pg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Yh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===qh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===di&&(t="SHADOWMAP_TYPE_VSM"),t}function zg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Xs:case Zs:t="ENVMAP_TYPE_CUBE";break;case Or:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ig(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Zs:t="ENVMAP_MODE_REFRACTION";break}return t}function Lg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Kh:t="ENVMAP_BLENDING_MULTIPLY";break;case _u:t="ENVMAP_BLENDING_MIX";break;case Mu:t="ENVMAP_BLENDING_ADD";break}return t}function Dg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Ug(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=Pg(e),l=zg(e),d=Ig(e),u=Lg(e),p=Dg(e),h=yg(e),g=Sg(o),x=s.createProgram();let m,f,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(go).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(go).join(`
`),f.length>0&&(f+=`
`)):(m=[ah(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(go).join(`
`),f=[ah(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zi?"#define TONE_MAPPING":"",e.toneMapping!==zi?xe.tonemapping_pars_fragment:"",e.toneMapping!==zi?_g("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,vg("linearToOutputTexel",e.outputColorSpace),Mg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(go).join(`
`)),r=Ec(r),r=sh(r,e),r=oh(r,e),a=Ec(a),a=sh(a,e),a=oh(a,e),r=rh(r),a=rh(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===wl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const _=w+m+r,v=w+f+a,T=eh(s,s.VERTEX_SHADER,_),b=eh(s,s.FRAGMENT_SHADER,v);s.attachShader(x,T),s.attachShader(x,b),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(E){if(i.debug.checkShaderErrors){const z=s.getProgramInfoLog(x).trim(),F=s.getShaderInfoLog(T).trim(),I=s.getShaderInfoLog(b).trim();let O=!0,N=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,b);else{const Z=ih(s,T,"vertex"),V=ih(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+z+`
`+Z+`
`+V)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(F===""||I==="")&&(N=!1);N&&(E.diagnostics={runnable:O,programLog:z,vertexShader:{log:F,prefix:m},fragmentShader:{log:I,prefix:f}})}s.deleteShader(T),s.deleteShader(b),R=new Cr(s,x),S=bg(s,x)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,mg)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=gg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=b,this}let Ng=0;class Og{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Fg(t),e.set(t,n)),n}}class Fg{constructor(t){this.id=Ng++,this.code=t,this.usedTimes=0}}function Bg(i,t,e,n,s,o,r){const a=new Yc,c=new Og,l=new Set,d=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures;let h=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,y,E,z,F){const I=z.fog,O=F.geometry,N=S.isMeshStandardMaterial?z.environment:null,Z=(S.isMeshStandardMaterial?e:t).get(S.envMap||N),V=Z&&Z.mapping===Or?Z.image.height:null,at=g[S.type];S.precision!==null&&(h=s.getMaxPrecision(S.precision),h!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",h,"instead."));const ft=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ot=ft!==void 0?ft.length:0;let xt=0;O.morphAttributes.position!==void 0&&(xt=1),O.morphAttributes.normal!==void 0&&(xt=2),O.morphAttributes.color!==void 0&&(xt=3);let mt,K,j,st;if(at){const Se=$n[at];mt=Se.vertexShader,K=Se.fragmentShader}else mt=S.vertexShader,K=S.fragmentShader,c.update(S),j=c.getVertexShaderID(S),st=c.getFragmentShaderID(S);const tt=i.getRenderTarget(),ht=i.state.buffers.depth.getReversed(),yt=F.isInstancedMesh===!0,dt=F.isBatchedMesh===!0,At=!!S.map,W=!!S.matcap,it=!!Z,D=!!S.aoMap,Et=!!S.lightMap,pt=!!S.bumpMap,Pt=!!S.normalMap,St=!!S.displacementMap,Vt=!!S.emissiveMap,zt=!!S.metalnessMap,L=!!S.roughnessMap,P=S.anisotropy>0,J=S.clearcoat>0,rt=S.dispersion>0,gt=S.iridescence>0,ct=S.sheen>0,Dt=S.transmission>0,bt=P&&!!S.anisotropyMap,kt=J&&!!S.clearcoatMap,se=J&&!!S.clearcoatNormalMap,It=J&&!!S.clearcoatRoughnessMap,Gt=gt&&!!S.iridescenceMap,te=gt&&!!S.iridescenceThicknessMap,ee=ct&&!!S.sheenColorMap,Jt=ct&&!!S.sheenRoughnessMap,we=!!S.specularMap,he=!!S.specularColorMap,ue=!!S.specularIntensityMap,et=Dt&&!!S.transmissionMap,Wt=Dt&&!!S.thicknessMap,wt=!!S.gradientMap,Mt=!!S.alphaMap,Yt=S.alphaTest>0,Ht=!!S.alphaHash,ne=!!S.extensions;let Ee=zi;S.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Ee=i.toneMapping);const Xe={shaderID:at,shaderType:S.type,shaderName:S.name,vertexShader:mt,fragmentShader:K,defines:S.defines,customVertexShaderID:j,customFragmentShaderID:st,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:h,batching:dt,batchingColor:dt&&F._colorsTexture!==null,instancing:yt,instancingColor:yt&&F.instanceColor!==null,instancingMorph:yt&&F.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:tt===null?i.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Js,alphaToCoverage:!!S.alphaToCoverage,map:At,matcap:W,envMap:it,envMapMode:it&&Z.mapping,envMapCubeUVHeight:V,aoMap:D,lightMap:Et,bumpMap:pt,normalMap:Pt,displacementMap:p&&St,emissiveMap:Vt,normalMapObjectSpace:Pt&&S.normalMapType===zu,normalMapTangentSpace:Pt&&S.normalMapType===ad,metalnessMap:zt,roughnessMap:L,anisotropy:P,anisotropyMap:bt,clearcoat:J,clearcoatMap:kt,clearcoatNormalMap:se,clearcoatRoughnessMap:It,dispersion:rt,iridescence:gt,iridescenceMap:Gt,iridescenceThicknessMap:te,sheen:ct,sheenColorMap:ee,sheenRoughnessMap:Jt,specularMap:we,specularColorMap:he,specularIntensityMap:ue,transmission:Dt,transmissionMap:et,thicknessMap:Wt,gradientMap:wt,opaque:S.transparent===!1&&S.blending===Fs&&S.alphaToCoverage===!1,alphaMap:Mt,alphaTest:Yt,alphaHash:Ht,combine:S.combine,mapUv:At&&x(S.map.channel),aoMapUv:D&&x(S.aoMap.channel),lightMapUv:Et&&x(S.lightMap.channel),bumpMapUv:pt&&x(S.bumpMap.channel),normalMapUv:Pt&&x(S.normalMap.channel),displacementMapUv:St&&x(S.displacementMap.channel),emissiveMapUv:Vt&&x(S.emissiveMap.channel),metalnessMapUv:zt&&x(S.metalnessMap.channel),roughnessMapUv:L&&x(S.roughnessMap.channel),anisotropyMapUv:bt&&x(S.anisotropyMap.channel),clearcoatMapUv:kt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:se&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:It&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Gt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:te&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:ee&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Jt&&x(S.sheenRoughnessMap.channel),specularMapUv:we&&x(S.specularMap.channel),specularColorMapUv:he&&x(S.specularColorMap.channel),specularIntensityMapUv:ue&&x(S.specularIntensityMap.channel),transmissionMapUv:et&&x(S.transmissionMap.channel),thicknessMapUv:Wt&&x(S.thicknessMap.channel),alphaMapUv:Mt&&x(S.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Pt||P),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!O.attributes.uv&&(At||Mt),fog:!!I,useFog:S.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ht,skinning:F.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:xt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ee,decodeVideoTexture:At&&S.map.isVideoTexture===!0&&Ae.getTransfer(S.map.colorSpace)===De,decodeVideoTextureEmissive:Vt&&S.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(S.emissiveMap.colorSpace)===De,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===de,flipSided:S.side===en,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ne&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&S.extensions.multiDraw===!0||dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function f(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const E in S.defines)y.push(E),y.push(S.defines[E]);return S.isRawShaderMaterial===!1&&(w(y,S),_(y,S),y.push(i.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function w(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function _(S,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){const y=g[S.type];let E;if(y){const z=$n[y];E=yf.clone(z.uniforms)}else E=S.uniforms;return E}function T(S,y){let E;for(let z=0,F=d.length;z<F;z++){const I=d[z];if(I.cacheKey===y){E=I,++E.usedTimes;break}}return E===void 0&&(E=new Ug(i,y,S,o),d.push(E)),E}function b(S){if(--S.usedTimes===0){const y=d.indexOf(S);d[y]=d[d.length-1],d.pop(),S.destroy()}}function A(S){c.remove(S)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:T,releaseProgram:b,releaseShaderCache:A,programs:d,dispose:R}}function kg(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function Hg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ch(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function lh(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(u,p,h,g,x,m){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:p,material:h,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=f):(f.id=u.id,f.object=u,f.geometry=p,f.material=h,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=x,f.group=m),t++,f}function a(u,p,h,g,x,m){const f=r(u,p,h,g,x,m);h.transmission>0?n.push(f):h.transparent===!0?s.push(f):e.push(f)}function c(u,p,h,g,x,m){const f=r(u,p,h,g,x,m);h.transmission>0?n.unshift(f):h.transparent===!0?s.unshift(f):e.unshift(f)}function l(u,p){e.length>1&&e.sort(u||Hg),n.length>1&&n.sort(p||ch),s.length>1&&s.sort(p||ch)}function d(){for(let u=t,p=i.length;u<p;u++){const h=i[u];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:d,sort:l}}function Gg(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new lh,i.set(n,[r])):s>=o.length?(r=new lh,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function Vg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new X,color:new le};break;case"SpotLight":e={position:new X,direction:new X,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new le,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new le,groundColor:new le};break;case"RectAreaLight":e={color:new le,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function Wg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Xg=0;function Zg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Yg(i){const t=new Vg,e=Wg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new X);const s=new X,o=new Ie,r=new Ie;function a(l){let d=0,u=0,p=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let h=0,g=0,x=0,m=0,f=0,w=0,_=0,v=0,T=0,b=0,A=0;l.sort(Zg);for(let S=0,y=l.length;S<y;S++){const E=l[S],z=E.color,F=E.intensity,I=E.distance,O=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)d+=z.r*F,u+=z.g*F,p+=z.b*F;else if(E.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(E.sh.coefficients[N],F);A++}else if(E.isDirectionalLight){const N=t.get(E);if(N.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const Z=E.shadow,V=e.get(E);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,n.directionalShadow[h]=V,n.directionalShadowMap[h]=O,n.directionalShadowMatrix[h]=E.shadow.matrix,w++}n.directional[h]=N,h++}else if(E.isSpotLight){const N=t.get(E);N.position.setFromMatrixPosition(E.matrixWorld),N.color.copy(z).multiplyScalar(F),N.distance=I,N.coneCos=Math.cos(E.angle),N.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),N.decay=E.decay,n.spot[x]=N;const Z=E.shadow;if(E.map&&(n.spotLightMap[T]=E.map,T++,Z.updateMatrices(E),E.castShadow&&b++),n.spotLightMatrix[x]=Z.matrix,E.castShadow){const V=e.get(E);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=O,v++}x++}else if(E.isRectAreaLight){const N=t.get(E);N.color.copy(z).multiplyScalar(F),N.halfWidth.set(E.width*.5,0,0),N.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=N,m++}else if(E.isPointLight){const N=t.get(E);if(N.color.copy(E.color).multiplyScalar(E.intensity),N.distance=E.distance,N.decay=E.decay,E.castShadow){const Z=E.shadow,V=e.get(E);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,V.shadowCameraNear=Z.camera.near,V.shadowCameraFar=Z.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=E.shadow.matrix,_++}n.point[g]=N,g++}else if(E.isHemisphereLight){const N=t.get(E);N.skyColor.copy(E.color).multiplyScalar(F),N.groundColor.copy(E.groundColor).multiplyScalar(F),n.hemi[f]=N,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Kt.LTC_FLOAT_1,n.rectAreaLTC2=Kt.LTC_FLOAT_2):(n.rectAreaLTC1=Kt.LTC_HALF_1,n.rectAreaLTC2=Kt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=p;const R=n.hash;(R.directionalLength!==h||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==f||R.numDirectionalShadows!==w||R.numPointShadows!==_||R.numSpotShadows!==v||R.numSpotMaps!==T||R.numLightProbes!==A)&&(n.directional.length=h,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+T-b,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=A,R.directionalLength=h,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=f,R.numDirectionalShadows=w,R.numPointShadows=_,R.numSpotShadows=v,R.numSpotMaps=T,R.numLightProbes=A,n.version=Xg++)}function c(l,d){let u=0,p=0,h=0,g=0,x=0;const m=d.matrixWorldInverse;for(let f=0,w=l.length;f<w;f++){const _=l[f];if(_.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(_.isSpotLight){const v=n.spot[h];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),h++}else if(_.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),r.identity(),o.copy(_.matrixWorld),o.premultiply(m),r.extractRotation(o),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(r),v.halfHeight.applyMatrix4(r),g++}else if(_.isPointLight){const v=n.point[p];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),p++}else if(_.isHemisphereLight){const v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function hh(i){const t=new Yg(i),e=[],n=[];function s(d){l.camera=d,e.length=0,n.length=0}function o(d){e.push(d)}function r(d){n.push(d)}function a(){t.setup(e)}function c(d){t.setupView(e,d)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function qg(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new hh(i),t.set(s,[a])):o>=r.length?(a=new hh(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class Kg extends Qs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Cu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class $g extends Qs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Jg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jg=`uniform sampler2D shadow_pass;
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
}`;function Qg(i,t,e){let n=new qc;const s=new vt,o=new vt,r=new Fe,a=new Kg({depthPacking:Pu}),c=new $g,l={},d=e.maxTextureSize,u={[Oi]:en,[en]:Oi,[de]:de},p=new wi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:Jg,fragmentShader:jg}),h=p.clone();h.defines.HORIZONTAL_PASS=1;const g=new Ce;g.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new M(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yh;let f=this.type;this.render=function(b,A,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const S=i.getRenderTarget(),y=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Pi),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const F=f!==di&&this.type===di,I=f===di&&this.type!==di;for(let O=0,N=b.length;O<N;O++){const Z=b[O],V=Z.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const at=V.getFrameExtents();if(s.multiply(at),o.copy(V.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(o.x=Math.floor(d/at.x),s.x=o.x*at.x,V.mapSize.x=o.x),s.y>d&&(o.y=Math.floor(d/at.y),s.y=o.y*at.y,V.mapSize.y=o.y)),V.map===null||F===!0||I===!0){const ot=this.type!==di?{minFilter:Cn,magFilter:Cn}:{};V.map!==null&&V.map.dispose(),V.map=new as(s.x,s.y,ot),V.map.texture.name=Z.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const ft=V.getViewportCount();for(let ot=0;ot<ft;ot++){const xt=V.getViewport(ot);r.set(o.x*xt.x,o.y*xt.y,o.x*xt.z,o.y*xt.w),z.viewport(r),V.updateMatrices(Z,ot),n=V.getFrustum(),v(A,R,V.camera,Z,this.type)}V.isPointLightShadow!==!0&&this.type===di&&w(V,R),V.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(S,y,E)};function w(b,A){const R=t.update(x);p.defines.VSM_SAMPLES!==b.blurSamples&&(p.defines.VSM_SAMPLES=b.blurSamples,h.defines.VSM_SAMPLES=b.blurSamples,p.needsUpdate=!0,h.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new as(s.x,s.y)),p.uniforms.shadow_pass.value=b.map.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(A,null,R,p,x,null),h.uniforms.shadow_pass.value=b.mapPass.texture,h.uniforms.resolution.value=b.mapSize,h.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(A,null,R,h,x,null)}function _(b,A,R,S){let y=null;const E=R.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(E!==void 0)y=E;else if(y=R.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const z=y.uuid,F=A.uuid;let I=l[z];I===void 0&&(I={},l[z]=I);let O=I[F];O===void 0&&(O=y.clone(),I[F]=O,A.addEventListener("dispose",T)),y=O}if(y.visible=A.visible,y.wireframe=A.wireframe,S===di?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:u[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,R.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const z=i.properties.get(y);z.light=R}return y}function v(b,A,R,S,y){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&y===di)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,b.matrixWorld);const F=t.update(b),I=b.material;if(Array.isArray(I)){const O=F.groups;for(let N=0,Z=O.length;N<Z;N++){const V=O[N],at=I[V.materialIndex];if(at&&at.visible){const ft=_(b,at,S,y);b.onBeforeShadow(i,b,A,R,F,ft,V),i.renderBufferDirect(R,null,F,ft,b,V),b.onAfterShadow(i,b,A,R,F,ft,V)}}}else if(I.visible){const O=_(b,I,S,y);b.onBeforeShadow(i,b,A,R,F,O,null),i.renderBufferDirect(R,null,F,O,b,null),b.onAfterShadow(i,b,A,R,F,O,null)}}const z=b.children;for(let F=0,I=z.length;F<I;F++)v(z[F],A,R,S,y)}function T(b){b.target.removeEventListener("dispose",T);for(const R in l){const S=l[R],y=b.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const tx={[Ga]:Va,[Wa]:Ya,[Xa]:qa,[Ws]:Za,[Va]:Ga,[Ya]:Wa,[qa]:Xa,[Za]:Ws};function ex(i,t){function e(){let et=!1;const Wt=new Fe;let wt=null;const Mt=new Fe(0,0,0,0);return{setMask:function(Yt){wt!==Yt&&!et&&(i.colorMask(Yt,Yt,Yt,Yt),wt=Yt)},setLocked:function(Yt){et=Yt},setClear:function(Yt,Ht,ne,Ee,Xe){Xe===!0&&(Yt*=Ee,Ht*=Ee,ne*=Ee),Wt.set(Yt,Ht,ne,Ee),Mt.equals(Wt)===!1&&(i.clearColor(Yt,Ht,ne,Ee),Mt.copy(Wt))},reset:function(){et=!1,wt=null,Mt.set(-1,0,0,0)}}}function n(){let et=!1,Wt=!1,wt=null,Mt=null,Yt=null;return{setReversed:function(Ht){if(Wt!==Ht){const ne=t.get("EXT_clip_control");Wt?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT);const Ee=Yt;Yt=null,this.setClear(Ee)}Wt=Ht},getReversed:function(){return Wt},setTest:function(Ht){Ht?tt(i.DEPTH_TEST):ht(i.DEPTH_TEST)},setMask:function(Ht){wt!==Ht&&!et&&(i.depthMask(Ht),wt=Ht)},setFunc:function(Ht){if(Wt&&(Ht=tx[Ht]),Mt!==Ht){switch(Ht){case Ga:i.depthFunc(i.NEVER);break;case Va:i.depthFunc(i.ALWAYS);break;case Wa:i.depthFunc(i.LESS);break;case Ws:i.depthFunc(i.LEQUAL);break;case Xa:i.depthFunc(i.EQUAL);break;case Za:i.depthFunc(i.GEQUAL);break;case Ya:i.depthFunc(i.GREATER);break;case qa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=Ht}},setLocked:function(Ht){et=Ht},setClear:function(Ht){Yt!==Ht&&(Wt&&(Ht=1-Ht),i.clearDepth(Ht),Yt=Ht)},reset:function(){et=!1,wt=null,Mt=null,Yt=null,Wt=!1}}}function s(){let et=!1,Wt=null,wt=null,Mt=null,Yt=null,Ht=null,ne=null,Ee=null,Xe=null;return{setTest:function(Se){et||(Se?tt(i.STENCIL_TEST):ht(i.STENCIL_TEST))},setMask:function(Se){Wt!==Se&&!et&&(i.stencilMask(Se),Wt=Se)},setFunc:function(Se,rn,hn){(wt!==Se||Mt!==rn||Yt!==hn)&&(i.stencilFunc(Se,rn,hn),wt=Se,Mt=rn,Yt=hn)},setOp:function(Se,rn,hn){(Ht!==Se||ne!==rn||Ee!==hn)&&(i.stencilOp(Se,rn,hn),Ht=Se,ne=rn,Ee=hn)},setLocked:function(Se){et=Se},setClear:function(Se){Xe!==Se&&(i.clearStencil(Se),Xe=Se)},reset:function(){et=!1,Wt=null,wt=null,Mt=null,Yt=null,Ht=null,ne=null,Ee=null,Xe=null}}}const o=new e,r=new n,a=new s,c=new WeakMap,l=new WeakMap;let d={},u={},p=new WeakMap,h=[],g=null,x=!1,m=null,f=null,w=null,_=null,v=null,T=null,b=null,A=new le(0,0,0),R=0,S=!1,y=null,E=null,z=null,F=null,I=null;const O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,Z=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(V)[1]),N=Z>=1):V.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),N=Z>=2);let at=null,ft={};const ot=i.getParameter(i.SCISSOR_BOX),xt=i.getParameter(i.VIEWPORT),mt=new Fe().fromArray(ot),K=new Fe().fromArray(xt);function j(et,Wt,wt,Mt){const Yt=new Uint8Array(4),Ht=i.createTexture();i.bindTexture(et,Ht),i.texParameteri(et,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(et,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ne=0;ne<wt;ne++)et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?i.texImage3D(Wt,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,Yt):i.texImage2D(Wt+ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Yt);return Ht}const st={};st[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),st[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),st[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),tt(i.DEPTH_TEST),r.setFunc(Ws),pt(!1),Pt(fl),tt(i.CULL_FACE),D(Pi);function tt(et){d[et]!==!0&&(i.enable(et),d[et]=!0)}function ht(et){d[et]!==!1&&(i.disable(et),d[et]=!1)}function yt(et,Wt){return u[et]!==Wt?(i.bindFramebuffer(et,Wt),u[et]=Wt,et===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Wt),et===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Wt),!0):!1}function dt(et,Wt){let wt=h,Mt=!1;if(et){wt=p.get(Wt),wt===void 0&&(wt=[],p.set(Wt,wt));const Yt=et.textures;if(wt.length!==Yt.length||wt[0]!==i.COLOR_ATTACHMENT0){for(let Ht=0,ne=Yt.length;Ht<ne;Ht++)wt[Ht]=i.COLOR_ATTACHMENT0+Ht;wt.length=Yt.length,Mt=!0}}else wt[0]!==i.BACK&&(wt[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(wt)}function At(et){return g!==et?(i.useProgram(et),g=et,!0):!1}const W={[Qi]:i.FUNC_ADD,[iu]:i.FUNC_SUBTRACT,[su]:i.FUNC_REVERSE_SUBTRACT};W[ou]=i.MIN,W[ru]=i.MAX;const it={[au]:i.ZERO,[cu]:i.ONE,[lu]:i.SRC_COLOR,[ka]:i.SRC_ALPHA,[mu]:i.SRC_ALPHA_SATURATE,[fu]:i.DST_COLOR,[du]:i.DST_ALPHA,[hu]:i.ONE_MINUS_SRC_COLOR,[Ha]:i.ONE_MINUS_SRC_ALPHA,[pu]:i.ONE_MINUS_DST_COLOR,[uu]:i.ONE_MINUS_DST_ALPHA,[gu]:i.CONSTANT_COLOR,[xu]:i.ONE_MINUS_CONSTANT_COLOR,[wu]:i.CONSTANT_ALPHA,[vu]:i.ONE_MINUS_CONSTANT_ALPHA};function D(et,Wt,wt,Mt,Yt,Ht,ne,Ee,Xe,Se){if(et===Pi){x===!0&&(ht(i.BLEND),x=!1);return}if(x===!1&&(tt(i.BLEND),x=!0),et!==nu){if(et!==m||Se!==S){if((f!==Qi||v!==Qi)&&(i.blendEquation(i.FUNC_ADD),f=Qi,v=Qi),Se)switch(et){case Fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pl:i.blendFunc(i.ONE,i.ONE);break;case ml:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",et);break}else switch(et){case Fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ml:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",et);break}w=null,_=null,T=null,b=null,A.set(0,0,0),R=0,m=et,S=Se}return}Yt=Yt||Wt,Ht=Ht||wt,ne=ne||Mt,(Wt!==f||Yt!==v)&&(i.blendEquationSeparate(W[Wt],W[Yt]),f=Wt,v=Yt),(wt!==w||Mt!==_||Ht!==T||ne!==b)&&(i.blendFuncSeparate(it[wt],it[Mt],it[Ht],it[ne]),w=wt,_=Mt,T=Ht,b=ne),(Ee.equals(A)===!1||Xe!==R)&&(i.blendColor(Ee.r,Ee.g,Ee.b,Xe),A.copy(Ee),R=Xe),m=et,S=!1}function Et(et,Wt){et.side===de?ht(i.CULL_FACE):tt(i.CULL_FACE);let wt=et.side===en;Wt&&(wt=!wt),pt(wt),et.blending===Fs&&et.transparent===!1?D(Pi):D(et.blending,et.blendEquation,et.blendSrc,et.blendDst,et.blendEquationAlpha,et.blendSrcAlpha,et.blendDstAlpha,et.blendColor,et.blendAlpha,et.premultipliedAlpha),r.setFunc(et.depthFunc),r.setTest(et.depthTest),r.setMask(et.depthWrite),o.setMask(et.colorWrite);const Mt=et.stencilWrite;a.setTest(Mt),Mt&&(a.setMask(et.stencilWriteMask),a.setFunc(et.stencilFunc,et.stencilRef,et.stencilFuncMask),a.setOp(et.stencilFail,et.stencilZFail,et.stencilZPass)),Vt(et.polygonOffset,et.polygonOffsetFactor,et.polygonOffsetUnits),et.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function pt(et){y!==et&&(et?i.frontFace(i.CW):i.frontFace(i.CCW),y=et)}function Pt(et){et!==tu?(tt(i.CULL_FACE),et!==E&&(et===fl?i.cullFace(i.BACK):et===eu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ht(i.CULL_FACE),E=et}function St(et){et!==z&&(N&&i.lineWidth(et),z=et)}function Vt(et,Wt,wt){et?(tt(i.POLYGON_OFFSET_FILL),(F!==Wt||I!==wt)&&(i.polygonOffset(Wt,wt),F=Wt,I=wt)):ht(i.POLYGON_OFFSET_FILL)}function zt(et){et?tt(i.SCISSOR_TEST):ht(i.SCISSOR_TEST)}function L(et){et===void 0&&(et=i.TEXTURE0+O-1),at!==et&&(i.activeTexture(et),at=et)}function P(et,Wt,wt){wt===void 0&&(at===null?wt=i.TEXTURE0+O-1:wt=at);let Mt=ft[wt];Mt===void 0&&(Mt={type:void 0,texture:void 0},ft[wt]=Mt),(Mt.type!==et||Mt.texture!==Wt)&&(at!==wt&&(i.activeTexture(wt),at=wt),i.bindTexture(et,Wt||st[et]),Mt.type=et,Mt.texture=Wt)}function J(){const et=ft[at];et!==void 0&&et.type!==void 0&&(i.bindTexture(et.type,null),et.type=void 0,et.texture=void 0)}function rt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function gt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function ct(){try{i.texSubImage2D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function Dt(){try{i.texSubImage3D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function bt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function kt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function se(){try{i.texStorage2D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function It(){try{i.texStorage3D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function Gt(){try{i.texImage2D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function te(){try{i.texImage3D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function ee(et){mt.equals(et)===!1&&(i.scissor(et.x,et.y,et.z,et.w),mt.copy(et))}function Jt(et){K.equals(et)===!1&&(i.viewport(et.x,et.y,et.z,et.w),K.copy(et))}function we(et,Wt){let wt=l.get(Wt);wt===void 0&&(wt=new WeakMap,l.set(Wt,wt));let Mt=wt.get(et);Mt===void 0&&(Mt=i.getUniformBlockIndex(Wt,et.name),wt.set(et,Mt))}function he(et,Wt){const Mt=l.get(Wt).get(et);c.get(Wt)!==Mt&&(i.uniformBlockBinding(Wt,Mt,et.__bindingPointIndex),c.set(Wt,Mt))}function ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},at=null,ft={},u={},p=new WeakMap,h=[],g=null,x=!1,m=null,f=null,w=null,_=null,v=null,T=null,b=null,A=new le(0,0,0),R=0,S=!1,y=null,E=null,z=null,F=null,I=null,mt.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:tt,disable:ht,bindFramebuffer:yt,drawBuffers:dt,useProgram:At,setBlending:D,setMaterial:Et,setFlipSided:pt,setCullFace:Pt,setLineWidth:St,setPolygonOffset:Vt,setScissorTest:zt,activeTexture:L,bindTexture:P,unbindTexture:J,compressedTexImage2D:rt,compressedTexImage3D:gt,texImage2D:Gt,texImage3D:te,updateUBOMapping:we,uniformBlockBinding:he,texStorage2D:se,texStorage3D:It,texSubImage2D:ct,texSubImage3D:Dt,compressedTexSubImage2D:bt,compressedTexSubImage3D:kt,scissor:ee,viewport:Jt,reset:ue}}function dh(i,t,e,n){const s=nx(n);switch(e){case ed:return i*t;case id:return i*t;case sd:return i*t*2;case Gc:return i*t/s.components*s.byteLength;case Vc:return i*t/s.components*s.byteLength;case od:return i*t*2/s.components*s.byteLength;case Wc:return i*t*2/s.components*s.byteLength;case nd:return i*t*3/s.components*s.byteLength;case Yn:return i*t*4/s.components*s.byteLength;case Xc:return i*t*4/s.components*s.byteLength;case br:case Er:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Tr:case Ar:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qa:case ec:return Math.max(i,16)*Math.max(t,8)/4;case ja:case tc:return Math.max(i,8)*Math.max(t,8)/2;case nc:case ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ac:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case cc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case lc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case hc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case dc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case uc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case fc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case pc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case mc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case gc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case xc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case wc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Rr:case vc:case _c:return Math.ceil(i/4)*Math.ceil(t/4)*16;case rd:case Mc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case yc:case Sc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function nx(i){switch(i){case xi:case jh:return{byteLength:1,components:1};case To:case Qh:case No:return{byteLength:2,components:1};case kc:case Hc:return{byteLength:2,components:4};case rs:case Bc:case Qn:return{byteLength:4,components:1};case td:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function ix(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new vt,d=new WeakMap;let u;const p=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,P){return h?new OffscreenCanvas(L,P):Ro("canvas")}function x(L,P,J){let rt=1;const gt=zt(L);if((gt.width>J||gt.height>J)&&(rt=J/Math.max(gt.width,gt.height)),rt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const ct=Math.floor(rt*gt.width),Dt=Math.floor(rt*gt.height);u===void 0&&(u=g(ct,Dt));const bt=P?g(ct,Dt):u;return bt.width=ct,bt.height=Dt,bt.getContext("2d").drawImage(L,0,0,ct,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+ct+"x"+Dt+")."),bt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),L;return L}function m(L){return L.generateMipmaps}function f(L){i.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(L,P,J,rt,gt=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ct=P;if(P===i.RED&&(J===i.FLOAT&&(ct=i.R32F),J===i.HALF_FLOAT&&(ct=i.R16F),J===i.UNSIGNED_BYTE&&(ct=i.R8)),P===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(ct=i.R8UI),J===i.UNSIGNED_SHORT&&(ct=i.R16UI),J===i.UNSIGNED_INT&&(ct=i.R32UI),J===i.BYTE&&(ct=i.R8I),J===i.SHORT&&(ct=i.R16I),J===i.INT&&(ct=i.R32I)),P===i.RG&&(J===i.FLOAT&&(ct=i.RG32F),J===i.HALF_FLOAT&&(ct=i.RG16F),J===i.UNSIGNED_BYTE&&(ct=i.RG8)),P===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(ct=i.RG8UI),J===i.UNSIGNED_SHORT&&(ct=i.RG16UI),J===i.UNSIGNED_INT&&(ct=i.RG32UI),J===i.BYTE&&(ct=i.RG8I),J===i.SHORT&&(ct=i.RG16I),J===i.INT&&(ct=i.RG32I)),P===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(ct=i.RGB8UI),J===i.UNSIGNED_SHORT&&(ct=i.RGB16UI),J===i.UNSIGNED_INT&&(ct=i.RGB32UI),J===i.BYTE&&(ct=i.RGB8I),J===i.SHORT&&(ct=i.RGB16I),J===i.INT&&(ct=i.RGB32I)),P===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(ct=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(ct=i.RGBA16UI),J===i.UNSIGNED_INT&&(ct=i.RGBA32UI),J===i.BYTE&&(ct=i.RGBA8I),J===i.SHORT&&(ct=i.RGBA16I),J===i.INT&&(ct=i.RGBA32I)),P===i.RGB&&J===i.UNSIGNED_INT_5_9_9_9_REV&&(ct=i.RGB9_E5),P===i.RGBA){const Dt=gt?Fr:Ae.getTransfer(rt);J===i.FLOAT&&(ct=i.RGBA32F),J===i.HALF_FLOAT&&(ct=i.RGBA16F),J===i.UNSIGNED_BYTE&&(ct=Dt===De?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT_4_4_4_4&&(ct=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(ct=i.RGB5_A1)}return(ct===i.R16F||ct===i.R32F||ct===i.RG16F||ct===i.RG32F||ct===i.RGBA16F||ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function v(L,P){let J;return L?P===null||P===rs||P===Ys?J=i.DEPTH24_STENCIL8:P===Qn?J=i.DEPTH32F_STENCIL8:P===To&&(J=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===rs||P===Ys?J=i.DEPTH_COMPONENT24:P===Qn?J=i.DEPTH_COMPONENT32F:P===To&&(J=i.DEPTH_COMPONENT16),J}function T(L,P){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Cn&&L.minFilter!==jn?Math.log2(Math.max(P.width,P.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?P.mipmaps.length:1}function b(L){const P=L.target;P.removeEventListener("dispose",b),R(P),P.isVideoTexture&&d.delete(P)}function A(L){const P=L.target;P.removeEventListener("dispose",A),y(P)}function R(L){const P=n.get(L);if(P.__webglInit===void 0)return;const J=L.source,rt=p.get(J);if(rt){const gt=rt[P.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&S(L),Object.keys(rt).length===0&&p.delete(J)}n.remove(L)}function S(L){const P=n.get(L);i.deleteTexture(P.__webglTexture);const J=L.source,rt=p.get(J);delete rt[P.__cacheKey],r.memory.textures--}function y(L){const P=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(P.__webglFramebuffer[rt]))for(let gt=0;gt<P.__webglFramebuffer[rt].length;gt++)i.deleteFramebuffer(P.__webglFramebuffer[rt][gt]);else i.deleteFramebuffer(P.__webglFramebuffer[rt]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[rt])}else{if(Array.isArray(P.__webglFramebuffer))for(let rt=0;rt<P.__webglFramebuffer.length;rt++)i.deleteFramebuffer(P.__webglFramebuffer[rt]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let rt=0;rt<P.__webglColorRenderbuffer.length;rt++)P.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[rt]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}const J=L.textures;for(let rt=0,gt=J.length;rt<gt;rt++){const ct=n.get(J[rt]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),r.memory.textures--),n.remove(J[rt])}n.remove(L)}let E=0;function z(){E=0}function F(){const L=E;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),E+=1,L}function I(L){const P=[];return P.push(L.wrapS),P.push(L.wrapT),P.push(L.wrapR||0),P.push(L.magFilter),P.push(L.minFilter),P.push(L.anisotropy),P.push(L.internalFormat),P.push(L.format),P.push(L.type),P.push(L.generateMipmaps),P.push(L.premultiplyAlpha),P.push(L.flipY),P.push(L.unpackAlignment),P.push(L.colorSpace),P.join()}function O(L,P){const J=n.get(L);if(L.isVideoTexture&&St(L),L.isRenderTargetTexture===!1&&L.version>0&&J.__version!==L.version){const rt=L.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(J,L,P);return}}e.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+P)}function N(L,P){const J=n.get(L);if(L.version>0&&J.__version!==L.version){K(J,L,P);return}e.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+P)}function Z(L,P){const J=n.get(L);if(L.version>0&&J.__version!==L.version){K(J,L,P);return}e.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+P)}function V(L,P){const J=n.get(L);if(L.version>0&&J.__version!==L.version){j(J,L,P);return}e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+P)}const at={[Je]:i.REPEAT,[Ci]:i.CLAMP_TO_EDGE,[Ja]:i.MIRRORED_REPEAT},ft={[Cn]:i.NEAREST,[Ru]:i.NEAREST_MIPMAP_NEAREST,[Go]:i.NEAREST_MIPMAP_LINEAR,[jn]:i.LINEAR,[Zr]:i.LINEAR_MIPMAP_NEAREST,[es]:i.LINEAR_MIPMAP_LINEAR},ot={[Iu]:i.NEVER,[Fu]:i.ALWAYS,[Lu]:i.LESS,[cd]:i.LEQUAL,[Du]:i.EQUAL,[Ou]:i.GEQUAL,[Uu]:i.GREATER,[Nu]:i.NOTEQUAL};function xt(L,P){if(P.type===Qn&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===jn||P.magFilter===Zr||P.magFilter===Go||P.magFilter===es||P.minFilter===jn||P.minFilter===Zr||P.minFilter===Go||P.minFilter===es)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,at[P.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,at[P.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,at[P.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,ft[P.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,ft[P.minFilter]),P.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,ot[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Cn||P.minFilter!==Go&&P.minFilter!==es||P.type===Qn&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){const J=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function mt(L,P){let J=!1;L.__webglInit===void 0&&(L.__webglInit=!0,P.addEventListener("dispose",b));const rt=P.source;let gt=p.get(rt);gt===void 0&&(gt={},p.set(rt,gt));const ct=I(P);if(ct!==L.__cacheKey){gt[ct]===void 0&&(gt[ct]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,J=!0),gt[ct].usedTimes++;const Dt=gt[L.__cacheKey];Dt!==void 0&&(gt[L.__cacheKey].usedTimes--,Dt.usedTimes===0&&S(P)),L.__cacheKey=ct,L.__webglTexture=gt[ct].texture}return J}function K(L,P,J){let rt=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(rt=i.TEXTURE_3D);const gt=mt(L,P),ct=P.source;e.bindTexture(rt,L.__webglTexture,i.TEXTURE0+J);const Dt=n.get(ct);if(ct.version!==Dt.__version||gt===!0){e.activeTexture(i.TEXTURE0+J);const bt=Ae.getPrimaries(Ae.workingColorSpace),kt=P.colorSpace===Ri?null:Ae.getPrimaries(P.colorSpace),se=P.colorSpace===Ri||bt===kt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let It=x(P.image,!1,s.maxTextureSize);It=Vt(P,It);const Gt=o.convert(P.format,P.colorSpace),te=o.convert(P.type);let ee=_(P.internalFormat,Gt,te,P.colorSpace,P.isVideoTexture);xt(rt,P);let Jt;const we=P.mipmaps,he=P.isVideoTexture!==!0,ue=Dt.__version===void 0||gt===!0,et=ct.dataReady,Wt=T(P,It);if(P.isDepthTexture)ee=v(P.format===qs,P.type),ue&&(he?e.texStorage2D(i.TEXTURE_2D,1,ee,It.width,It.height):e.texImage2D(i.TEXTURE_2D,0,ee,It.width,It.height,0,Gt,te,null));else if(P.isDataTexture)if(we.length>0){he&&ue&&e.texStorage2D(i.TEXTURE_2D,Wt,ee,we[0].width,we[0].height);for(let wt=0,Mt=we.length;wt<Mt;wt++)Jt=we[wt],he?et&&e.texSubImage2D(i.TEXTURE_2D,wt,0,0,Jt.width,Jt.height,Gt,te,Jt.data):e.texImage2D(i.TEXTURE_2D,wt,ee,Jt.width,Jt.height,0,Gt,te,Jt.data);P.generateMipmaps=!1}else he?(ue&&e.texStorage2D(i.TEXTURE_2D,Wt,ee,It.width,It.height),et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,It.width,It.height,Gt,te,It.data)):e.texImage2D(i.TEXTURE_2D,0,ee,It.width,It.height,0,Gt,te,It.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){he&&ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,ee,we[0].width,we[0].height,It.depth);for(let wt=0,Mt=we.length;wt<Mt;wt++)if(Jt=we[wt],P.format!==Yn)if(Gt!==null)if(he){if(et)if(P.layerUpdates.size>0){const Yt=dh(Jt.width,Jt.height,P.format,P.type);for(const Ht of P.layerUpdates){const ne=Jt.data.subarray(Ht*Yt/Jt.data.BYTES_PER_ELEMENT,(Ht+1)*Yt/Jt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,Ht,Jt.width,Jt.height,1,Gt,ne)}P.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,0,Jt.width,Jt.height,It.depth,Gt,Jt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,wt,ee,Jt.width,Jt.height,It.depth,0,Jt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?et&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,0,Jt.width,Jt.height,It.depth,Gt,te,Jt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,wt,ee,Jt.width,Jt.height,It.depth,0,Gt,te,Jt.data)}else{he&&ue&&e.texStorage2D(i.TEXTURE_2D,Wt,ee,we[0].width,we[0].height);for(let wt=0,Mt=we.length;wt<Mt;wt++)Jt=we[wt],P.format!==Yn?Gt!==null?he?et&&e.compressedTexSubImage2D(i.TEXTURE_2D,wt,0,0,Jt.width,Jt.height,Gt,Jt.data):e.compressedTexImage2D(i.TEXTURE_2D,wt,ee,Jt.width,Jt.height,0,Jt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?et&&e.texSubImage2D(i.TEXTURE_2D,wt,0,0,Jt.width,Jt.height,Gt,te,Jt.data):e.texImage2D(i.TEXTURE_2D,wt,ee,Jt.width,Jt.height,0,Gt,te,Jt.data)}else if(P.isDataArrayTexture)if(he){if(ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,ee,It.width,It.height,It.depth),et)if(P.layerUpdates.size>0){const wt=dh(It.width,It.height,P.format,P.type);for(const Mt of P.layerUpdates){const Yt=It.data.subarray(Mt*wt/It.data.BYTES_PER_ELEMENT,(Mt+1)*wt/It.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Mt,It.width,It.height,1,Gt,te,Yt)}P.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,It.width,It.height,It.depth,Gt,te,It.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ee,It.width,It.height,It.depth,0,Gt,te,It.data);else if(P.isData3DTexture)he?(ue&&e.texStorage3D(i.TEXTURE_3D,Wt,ee,It.width,It.height,It.depth),et&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,It.width,It.height,It.depth,Gt,te,It.data)):e.texImage3D(i.TEXTURE_3D,0,ee,It.width,It.height,It.depth,0,Gt,te,It.data);else if(P.isFramebufferTexture){if(ue)if(he)e.texStorage2D(i.TEXTURE_2D,Wt,ee,It.width,It.height);else{let wt=It.width,Mt=It.height;for(let Yt=0;Yt<Wt;Yt++)e.texImage2D(i.TEXTURE_2D,Yt,ee,wt,Mt,0,Gt,te,null),wt>>=1,Mt>>=1}}else if(we.length>0){if(he&&ue){const wt=zt(we[0]);e.texStorage2D(i.TEXTURE_2D,Wt,ee,wt.width,wt.height)}for(let wt=0,Mt=we.length;wt<Mt;wt++)Jt=we[wt],he?et&&e.texSubImage2D(i.TEXTURE_2D,wt,0,0,Gt,te,Jt):e.texImage2D(i.TEXTURE_2D,wt,ee,Gt,te,Jt);P.generateMipmaps=!1}else if(he){if(ue){const wt=zt(It);e.texStorage2D(i.TEXTURE_2D,Wt,ee,wt.width,wt.height)}et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Gt,te,It)}else e.texImage2D(i.TEXTURE_2D,0,ee,Gt,te,It);m(P)&&f(rt),Dt.__version=ct.version,P.onUpdate&&P.onUpdate(P)}L.__version=P.version}function j(L,P,J){if(P.image.length!==6)return;const rt=mt(L,P),gt=P.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+J);const ct=n.get(gt);if(gt.version!==ct.__version||rt===!0){e.activeTexture(i.TEXTURE0+J);const Dt=Ae.getPrimaries(Ae.workingColorSpace),bt=P.colorSpace===Ri?null:Ae.getPrimaries(P.colorSpace),kt=P.colorSpace===Ri||Dt===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);const se=P.isCompressedTexture||P.image[0].isCompressedTexture,It=P.image[0]&&P.image[0].isDataTexture,Gt=[];for(let Mt=0;Mt<6;Mt++)!se&&!It?Gt[Mt]=x(P.image[Mt],!0,s.maxCubemapSize):Gt[Mt]=It?P.image[Mt].image:P.image[Mt],Gt[Mt]=Vt(P,Gt[Mt]);const te=Gt[0],ee=o.convert(P.format,P.colorSpace),Jt=o.convert(P.type),we=_(P.internalFormat,ee,Jt,P.colorSpace),he=P.isVideoTexture!==!0,ue=ct.__version===void 0||rt===!0,et=gt.dataReady;let Wt=T(P,te);xt(i.TEXTURE_CUBE_MAP,P);let wt;if(se){he&&ue&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,we,te.width,te.height);for(let Mt=0;Mt<6;Mt++){wt=Gt[Mt].mipmaps;for(let Yt=0;Yt<wt.length;Yt++){const Ht=wt[Yt];P.format!==Yn?ee!==null?he?et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Yt,0,0,Ht.width,Ht.height,ee,Ht.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Yt,we,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):he?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Yt,0,0,Ht.width,Ht.height,ee,Jt,Ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Yt,we,Ht.width,Ht.height,0,ee,Jt,Ht.data)}}}else{if(wt=P.mipmaps,he&&ue){wt.length>0&&Wt++;const Mt=zt(Gt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,we,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(It){he?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,Gt[Mt].width,Gt[Mt].height,ee,Jt,Gt[Mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,we,Gt[Mt].width,Gt[Mt].height,0,ee,Jt,Gt[Mt].data);for(let Yt=0;Yt<wt.length;Yt++){const ne=wt[Yt].image[Mt].image;he?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Yt+1,0,0,ne.width,ne.height,ee,Jt,ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Yt+1,we,ne.width,ne.height,0,ee,Jt,ne.data)}}else{he?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,ee,Jt,Gt[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,we,ee,Jt,Gt[Mt]);for(let Yt=0;Yt<wt.length;Yt++){const Ht=wt[Yt];he?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Yt+1,0,0,ee,Jt,Ht.image[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Yt+1,we,ee,Jt,Ht.image[Mt])}}}m(P)&&f(i.TEXTURE_CUBE_MAP),ct.__version=gt.version,P.onUpdate&&P.onUpdate(P)}L.__version=P.version}function st(L,P,J,rt,gt,ct){const Dt=o.convert(J.format,J.colorSpace),bt=o.convert(J.type),kt=_(J.internalFormat,Dt,bt,J.colorSpace),se=n.get(P),It=n.get(J);if(It.__renderTarget=P,!se.__hasExternalTextures){const Gt=Math.max(1,P.width>>ct),te=Math.max(1,P.height>>ct);gt===i.TEXTURE_3D||gt===i.TEXTURE_2D_ARRAY?e.texImage3D(gt,ct,kt,Gt,te,P.depth,0,Dt,bt,null):e.texImage2D(gt,ct,kt,Gt,te,0,Dt,bt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),Pt(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,gt,It.__webglTexture,0,pt(P)):(gt===i.TEXTURE_2D||gt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,gt,It.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(L,P,J){if(i.bindRenderbuffer(i.RENDERBUFFER,L),P.depthBuffer){const rt=P.depthTexture,gt=rt&&rt.isDepthTexture?rt.type:null,ct=v(P.stencilBuffer,gt),Dt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=pt(P);Pt(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,ct,P.width,P.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,ct,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,ct,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,L)}else{const rt=P.textures;for(let gt=0;gt<rt.length;gt++){const ct=rt[gt],Dt=o.convert(ct.format,ct.colorSpace),bt=o.convert(ct.type),kt=_(ct.internalFormat,Dt,bt,ct.colorSpace),se=pt(P);J&&Pt(P)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,se,kt,P.width,P.height):Pt(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se,kt,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,kt,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ht(L,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const rt=n.get(P.depthTexture);rt.__renderTarget=P,(!rt.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),O(P.depthTexture,0);const gt=rt.__webglTexture,ct=pt(P);if(P.depthTexture.format===Bs)Pt(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,gt,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,gt,0);else if(P.depthTexture.format===qs)Pt(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,gt,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,gt,0);else throw new Error("Unknown depthTexture format")}function yt(L){const P=n.get(L),J=L.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==L.depthTexture){const rt=L.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),rt){const gt=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,rt.removeEventListener("dispose",gt)};rt.addEventListener("dispose",gt),P.__depthDisposeCallback=gt}P.__boundDepthTexture=rt}if(L.depthTexture&&!P.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");ht(P.__webglFramebuffer,L)}else if(J){P.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[rt]),P.__webglDepthbuffer[rt]===void 0)P.__webglDepthbuffer[rt]=i.createRenderbuffer(),tt(P.__webglDepthbuffer[rt],L,!1);else{const gt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=P.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,ct)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),tt(P.__webglDepthbuffer,L,!1);else{const rt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,gt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(L,P,J){const rt=n.get(L);P!==void 0&&st(rt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&yt(L)}function At(L){const P=L.texture,J=n.get(L),rt=n.get(P);L.addEventListener("dispose",A);const gt=L.textures,ct=L.isWebGLCubeRenderTarget===!0,Dt=gt.length>1;if(Dt||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=P.version,r.memory.textures++),ct){J.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(P.mipmaps&&P.mipmaps.length>0){J.__webglFramebuffer[bt]=[];for(let kt=0;kt<P.mipmaps.length;kt++)J.__webglFramebuffer[bt][kt]=i.createFramebuffer()}else J.__webglFramebuffer[bt]=i.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){J.__webglFramebuffer=[];for(let bt=0;bt<P.mipmaps.length;bt++)J.__webglFramebuffer[bt]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let bt=0,kt=gt.length;bt<kt;bt++){const se=n.get(gt[bt]);se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture(),r.memory.textures++)}if(L.samples>0&&Pt(L)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let bt=0;bt<gt.length;bt++){const kt=gt[bt];J.__webglColorRenderbuffer[bt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[bt]);const se=o.convert(kt.format,kt.colorSpace),It=o.convert(kt.type),Gt=_(kt.internalFormat,se,It,kt.colorSpace,L.isXRRenderTarget===!0),te=pt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,Gt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,J.__webglColorRenderbuffer[bt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),tt(J.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),xt(i.TEXTURE_CUBE_MAP,P);for(let bt=0;bt<6;bt++)if(P.mipmaps&&P.mipmaps.length>0)for(let kt=0;kt<P.mipmaps.length;kt++)st(J.__webglFramebuffer[bt][kt],L,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,kt);else st(J.__webglFramebuffer[bt],L,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);m(P)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let bt=0,kt=gt.length;bt<kt;bt++){const se=gt[bt],It=n.get(se);e.bindTexture(i.TEXTURE_2D,It.__webglTexture),xt(i.TEXTURE_2D,se),st(J.__webglFramebuffer,L,se,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,0),m(se)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let bt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(bt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,rt.__webglTexture),xt(bt,P),P.mipmaps&&P.mipmaps.length>0)for(let kt=0;kt<P.mipmaps.length;kt++)st(J.__webglFramebuffer[kt],L,P,i.COLOR_ATTACHMENT0,bt,kt);else st(J.__webglFramebuffer,L,P,i.COLOR_ATTACHMENT0,bt,0);m(P)&&f(bt),e.unbindTexture()}L.depthBuffer&&yt(L)}function W(L){const P=L.textures;for(let J=0,rt=P.length;J<rt;J++){const gt=P[J];if(m(gt)){const ct=w(L),Dt=n.get(gt).__webglTexture;e.bindTexture(ct,Dt),f(ct),e.unbindTexture()}}}const it=[],D=[];function Et(L){if(L.samples>0){if(Pt(L)===!1){const P=L.textures,J=L.width,rt=L.height;let gt=i.COLOR_BUFFER_BIT;const ct=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(L),bt=P.length>1;if(bt)for(let kt=0;kt<P.length;kt++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let kt=0;kt<P.length;kt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(gt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(gt|=i.STENCIL_BUFFER_BIT)),bt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[kt]);const se=n.get(P[kt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,se,0)}i.blitFramebuffer(0,0,J,rt,0,0,J,rt,gt,i.NEAREST),c===!0&&(it.length=0,D.length=0,it.push(i.COLOR_ATTACHMENT0+kt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(it.push(ct),D.push(ct),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,it))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),bt)for(let kt=0;kt<P.length;kt++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[kt]);const se=n.get(P[kt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.TEXTURE_2D,se,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const P=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function pt(L){return Math.min(s.maxSamples,L.samples)}function Pt(L){const P=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function St(L){const P=r.render.frame;d.get(L)!==P&&(d.set(L,P),L.update())}function Vt(L,P){const J=L.colorSpace,rt=L.format,gt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||J!==Js&&J!==Ri&&(Ae.getTransfer(J)===De?(rt!==Yn||gt!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),P}function zt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=z,this.setTexture2D=O,this.setTexture2DArray=N,this.setTexture3D=Z,this.setTextureCube=V,this.rebindTextures=dt,this.setupRenderTarget=At,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=st,this.useMultisampledRTT=Pt}function sx(i,t){function e(n,s=Ri){let o;const r=Ae.getTransfer(s);if(n===xi)return i.UNSIGNED_BYTE;if(n===kc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Hc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===td)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jh)return i.BYTE;if(n===Qh)return i.SHORT;if(n===To)return i.UNSIGNED_SHORT;if(n===Bc)return i.INT;if(n===rs)return i.UNSIGNED_INT;if(n===Qn)return i.FLOAT;if(n===No)return i.HALF_FLOAT;if(n===ed)return i.ALPHA;if(n===nd)return i.RGB;if(n===Yn)return i.RGBA;if(n===id)return i.LUMINANCE;if(n===sd)return i.LUMINANCE_ALPHA;if(n===Bs)return i.DEPTH_COMPONENT;if(n===qs)return i.DEPTH_STENCIL;if(n===Gc)return i.RED;if(n===Vc)return i.RED_INTEGER;if(n===od)return i.RG;if(n===Wc)return i.RG_INTEGER;if(n===Xc)return i.RGBA_INTEGER;if(n===br||n===Er||n===Tr||n===Ar)if(r===De)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===br)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Er)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Tr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ar)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===br)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Er)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Tr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ar)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ja||n===Qa||n===tc||n===ec)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===ja)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qa)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ec)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nc||n===ic||n===sc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===nc||n===ic)return r===De?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===sc)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===oc||n===rc||n===ac||n===cc||n===lc||n===hc||n===dc||n===uc||n===fc||n===pc||n===mc||n===gc||n===xc||n===wc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===oc)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rc)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ac)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cc)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===lc)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hc)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dc)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uc)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fc)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pc)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===mc)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gc)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xc)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wc)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rr||n===vc||n===_c)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===Rr)return r===De?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_c)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rd||n===Mc||n===yc||n===Sc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Rr)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Mc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class ox extends An{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class jt extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}}const rx={type:"move"};class va{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),f=this._getHandJoint(l,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const d=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],p=d.position.distanceTo(u.position),h=.02,g=.005;l.inputState.pinching&&p>h+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=h-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(rx)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new jt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const ax=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cx=`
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

}`;class lx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new fn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new wi({vertexShader:ax,fragmentShader:cx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new M(new je(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class hx extends js{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,d=null,u=null,p=null,h=null,g=null;const x=new lx,m=e.getContextAttributes();let f=null,w=null;const _=[],v=[],T=new vt;let b=null;const A=new An;A.viewport=new Fe;const R=new An;R.viewport=new Fe;const S=[A,R],y=new ox;let E=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let j=_[K];return j===void 0&&(j=new va,_[K]=j),j.getTargetRaySpace()},this.getControllerGrip=function(K){let j=_[K];return j===void 0&&(j=new va,_[K]=j),j.getGripSpace()},this.getHand=function(K){let j=_[K];return j===void 0&&(j=new va,_[K]=j),j.getHandSpace()};function F(K){const j=v.indexOf(K.inputSource);if(j===-1)return;const st=_[j];st!==void 0&&(st.update(K.inputSource,K.frame,l||r),st.dispatchEvent({type:K.type,data:K.inputSource}))}function I(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",O);for(let K=0;K<_.length;K++){const j=v[K];j!==null&&(v[K]=null,_[K].disconnect(j))}E=null,z=null,x.reset(),t.setRenderTarget(f),h=null,p=null,u=null,s=null,w=null,mt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return p!==null?p:h},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",I),s.addEventListener("inputsourceschange",O),m.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0){const j={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};h=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),w=new as(h.framebufferWidth,h.framebufferHeight,{format:Yn,type:xi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let j=null,st=null,tt=null;m.depth&&(tt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=m.stencil?qs:Bs,st=m.stencil?Ys:rs);const ht={colorFormat:e.RGBA8,depthFormat:tt,scaleFactor:o};u=new XRWebGLBinding(s,e),p=u.createProjectionLayer(ht),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),w=new as(p.textureWidth,p.textureHeight,{format:Yn,type:xi,depthTexture:new Md(p.textureWidth,p.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),mt.setContext(s),mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function O(K){for(let j=0;j<K.removed.length;j++){const st=K.removed[j],tt=v.indexOf(st);tt>=0&&(v[tt]=null,_[tt].disconnect(st))}for(let j=0;j<K.added.length;j++){const st=K.added[j];let tt=v.indexOf(st);if(tt===-1){for(let yt=0;yt<_.length;yt++)if(yt>=v.length){v.push(st),tt=yt;break}else if(v[yt]===null){v[yt]=st,tt=yt;break}if(tt===-1)break}const ht=_[tt];ht&&ht.connect(st)}}const N=new X,Z=new X;function V(K,j,st){N.setFromMatrixPosition(j.matrixWorld),Z.setFromMatrixPosition(st.matrixWorld);const tt=N.distanceTo(Z),ht=j.projectionMatrix.elements,yt=st.projectionMatrix.elements,dt=ht[14]/(ht[10]-1),At=ht[14]/(ht[10]+1),W=(ht[9]+1)/ht[5],it=(ht[9]-1)/ht[5],D=(ht[8]-1)/ht[0],Et=(yt[8]+1)/yt[0],pt=dt*D,Pt=dt*Et,St=tt/(-D+Et),Vt=St*-D;if(j.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Vt),K.translateZ(St),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),ht[10]===-1)K.projectionMatrix.copy(j.projectionMatrix),K.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const zt=dt+St,L=At+St,P=pt-Vt,J=Pt+(tt-Vt),rt=W*At/L*zt,gt=it*At/L*zt;K.projectionMatrix.makePerspective(P,J,rt,gt,zt,L),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function at(K,j){j===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(j.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let j=K.near,st=K.far;x.texture!==null&&(x.depthNear>0&&(j=x.depthNear),x.depthFar>0&&(st=x.depthFar)),y.near=R.near=A.near=j,y.far=R.far=A.far=st,(E!==y.near||z!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),E=y.near,z=y.far),A.layers.mask=K.layers.mask|2,R.layers.mask=K.layers.mask|4,y.layers.mask=A.layers.mask|R.layers.mask;const tt=K.parent,ht=y.cameras;at(y,tt);for(let yt=0;yt<ht.length;yt++)at(ht[yt],tt);ht.length===2?V(y,A,R):y.projectionMatrix.copy(A.projectionMatrix),ft(K,y,tt)};function ft(K,j,st){st===null?K.matrix.copy(j.matrixWorld):(K.matrix.copy(st.matrixWorld),K.matrix.invert(),K.matrix.multiply(j.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(j.projectionMatrix),K.projectionMatrixInverse.copy(j.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ao*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(p===null&&h===null))return c},this.setFoveation=function(K){c=K,p!==null&&(p.fixedFoveation=K),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=K)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let ot=null;function xt(K,j){if(d=j.getViewerPose(l||r),g=j,d!==null){const st=d.views;h!==null&&(t.setRenderTargetFramebuffer(w,h.framebuffer),t.setRenderTarget(w));let tt=!1;st.length!==y.cameras.length&&(y.cameras.length=0,tt=!0);for(let yt=0;yt<st.length;yt++){const dt=st[yt];let At=null;if(h!==null)At=h.getViewport(dt);else{const it=u.getViewSubImage(p,dt);At=it.viewport,yt===0&&(t.setRenderTargetTextures(w,it.colorTexture,p.ignoreDepthValues?void 0:it.depthStencilTexture),t.setRenderTarget(w))}let W=S[yt];W===void 0&&(W=new An,W.layers.enable(yt),W.viewport=new Fe,S[yt]=W),W.matrix.fromArray(dt.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(dt.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(At.x,At.y,At.width,At.height),yt===0&&(y.matrix.copy(W.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),tt===!0&&y.cameras.push(W)}const ht=s.enabledFeatures;if(ht&&ht.includes("depth-sensing")){const yt=u.getDepthInformation(st[0]);yt&&yt.isValid&&yt.texture&&x.init(t,yt,s.renderState)}}for(let st=0;st<_.length;st++){const tt=v[st],ht=_[st];tt!==null&&ht!==void 0&&ht.update(tt,j,l||r)}ot&&ot(K,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}const mt=new vd;mt.setAnimationLoop(xt),this.setAnimationLoop=function(K){ot=K},this.dispose=function(){}}}const Ki=new ii,dx=new Ie;function ux(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,gd(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,w,_,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?o(m,f):f.isMeshToonMaterial?(o(m,f),u(m,f)):f.isMeshPhongMaterial?(o(m,f),d(m,f)):f.isMeshStandardMaterial?(o(m,f),p(m,f),f.isMeshPhysicalMaterial&&h(m,f,v)):f.isMeshMatcapMaterial?(o(m,f),g(m,f)):f.isMeshDepthMaterial?o(m,f):f.isMeshDistanceMaterial?(o(m,f),x(m,f)):f.isMeshNormalMaterial?o(m,f):f.isLineBasicMaterial?(r(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,w,_):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function o(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===en&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===en&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const w=t.get(f),_=w.envMap,v=w.envMapRotation;_&&(m.envMap.value=_,Ki.copy(v),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),m.envMapRotation.value.setFromMatrix4(dx.makeRotationFromEuler(Ki)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function r(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,w,_){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*w,m.scale.value=_*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function d(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function p(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function h(m,f,w){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===en&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){const w=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function fx(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,_){const v=_.program;n.uniformBlockBinding(w,v)}function l(w,_){let v=s[w.id];v===void 0&&(g(w),v=d(w),s[w.id]=v,w.addEventListener("dispose",m));const T=_.program;n.updateUBOMapping(w,T);const b=t.render.frame;o[w.id]!==b&&(p(w),o[w.id]=b)}function d(w){const _=u();w.__bindingPointIndex=_;const v=i.createBuffer(),T=w.__size,b=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,T,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function u(){for(let w=0;w<a;w++)if(r.indexOf(w)===-1)return r.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(w){const _=s[w.id],v=w.uniforms,T=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let b=0,A=v.length;b<A;b++){const R=Array.isArray(v[b])?v[b]:[v[b]];for(let S=0,y=R.length;S<y;S++){const E=R[S];if(h(E,b,S,T)===!0){const z=E.__offset,F=Array.isArray(E.value)?E.value:[E.value];let I=0;for(let O=0;O<F.length;O++){const N=F[O],Z=x(N);typeof N=="number"||typeof N=="boolean"?(E.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,z+I,E.__data)):N.isMatrix3?(E.__data[0]=N.elements[0],E.__data[1]=N.elements[1],E.__data[2]=N.elements[2],E.__data[3]=0,E.__data[4]=N.elements[3],E.__data[5]=N.elements[4],E.__data[6]=N.elements[5],E.__data[7]=0,E.__data[8]=N.elements[6],E.__data[9]=N.elements[7],E.__data[10]=N.elements[8],E.__data[11]=0):(N.toArray(E.__data,I),I+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(w,_,v,T){const b=w.value,A=_+"_"+v;if(T[A]===void 0)return typeof b=="number"||typeof b=="boolean"?T[A]=b:T[A]=b.clone(),!0;{const R=T[A];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return T[A]=b,!0}else if(R.equals(b)===!1)return R.copy(b),!0}return!1}function g(w){const _=w.uniforms;let v=0;const T=16;for(let A=0,R=_.length;A<R;A++){const S=Array.isArray(_[A])?_[A]:[_[A]];for(let y=0,E=S.length;y<E;y++){const z=S[y],F=Array.isArray(z.value)?z.value:[z.value];for(let I=0,O=F.length;I<O;I++){const N=F[I],Z=x(N),V=v%T,at=V%Z.boundary,ft=V+at;v+=at,ft!==0&&T-ft<Z.storage&&(v+=T-ft),z.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=Z.storage}}}const b=v%T;return b>0&&(v+=T-b),w.__size=v,w.__cache={},this}function x(w){const _={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(_.boundary=4,_.storage=4):w.isVector2?(_.boundary=8,_.storage=8):w.isVector3||w.isColor?(_.boundary=16,_.storage=12):w.isVector4?(_.boundary=16,_.storage=16):w.isMatrix3?(_.boundary=48,_.storage=48):w.isMatrix4?(_.boundary=64,_.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),_}function m(w){const _=w.target;_.removeEventListener("dispose",m);const v=r.indexOf(_.__bindingPointIndex);r.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete o[_.id]}function f(){for(const w in s)i.deleteBuffer(s[w]);r=[],s={},o={}}return{bind:c,update:l,dispose:f}}class px{constructor(t={}){const{canvas:e=ef(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=r;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,f=null;const w=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=pe,this.toneMapping=zi,this.toneMappingExposure=1;const v=this;let T=!1,b=0,A=0,R=null,S=-1,y=null;const E=new Fe,z=new Fe;let F=null;const I=new le(0);let O=0,N=e.width,Z=e.height,V=1,at=null,ft=null;const ot=new Fe(0,0,N,Z),xt=new Fe(0,0,N,Z);let mt=!1;const K=new qc;let j=!1,st=!1;const tt=new Ie,ht=new Ie,yt=new X,dt=new Fe,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let W=!1;function it(){return R===null?V:1}let D=n;function Et(C,G){return e.getContext(C,G)}try{const C={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Fc}`),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",Ht,!1),D===null){const G="webgl2";if(D=Et(G,C),D===null)throw Et(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let pt,Pt,St,Vt,zt,L,P,J,rt,gt,ct,Dt,bt,kt,se,It,Gt,te,ee,Jt,we,he,ue,et;function Wt(){pt=new vm(D),pt.init(),he=new sx(D,pt),Pt=new fm(D,pt,t,he),St=new ex(D,pt),Pt.reverseDepthBuffer&&p&&St.buffers.depth.setReversed(!0),Vt=new ym(D),zt=new kg,L=new ix(D,pt,St,zt,Pt,he,Vt),P=new mm(v),J=new wm(v),rt=new Cf(D),ue=new dm(D,rt),gt=new _m(D,rt,Vt,ue),ct=new bm(D,gt,rt,Vt),ee=new Sm(D,Pt,L),It=new pm(zt),Dt=new Bg(v,P,J,pt,Pt,ue,It),bt=new ux(v,zt),kt=new Gg,se=new qg(pt),te=new hm(v,P,J,St,ct,h,c),Gt=new Qg(v,ct,Pt),et=new fx(D,Vt,Pt,St),Jt=new um(D,pt,Vt),we=new Mm(D,pt,Vt),Vt.programs=Dt.programs,v.capabilities=Pt,v.extensions=pt,v.properties=zt,v.renderLists=kt,v.shadowMap=Gt,v.state=St,v.info=Vt}Wt();const wt=new hx(v,D);this.xr=wt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const C=pt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=pt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(C){C!==void 0&&(V=C,this.setSize(N,Z,!1))},this.getSize=function(C){return C.set(N,Z)},this.setSize=function(C,G,$=!0){if(wt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=C,Z=G,e.width=Math.floor(C*V),e.height=Math.floor(G*V),$===!0&&(e.style.width=C+"px",e.style.height=G+"px"),this.setViewport(0,0,C,G)},this.getDrawingBufferSize=function(C){return C.set(N*V,Z*V).floor()},this.setDrawingBufferSize=function(C,G,$){N=C,Z=G,V=$,e.width=Math.floor(C*$),e.height=Math.floor(G*$),this.setViewport(0,0,C,G)},this.getCurrentViewport=function(C){return C.copy(E)},this.getViewport=function(C){return C.copy(ot)},this.setViewport=function(C,G,$,Q){C.isVector4?ot.set(C.x,C.y,C.z,C.w):ot.set(C,G,$,Q),St.viewport(E.copy(ot).multiplyScalar(V).round())},this.getScissor=function(C){return C.copy(xt)},this.setScissor=function(C,G,$,Q){C.isVector4?xt.set(C.x,C.y,C.z,C.w):xt.set(C,G,$,Q),St.scissor(z.copy(xt).multiplyScalar(V).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(C){St.setScissorTest(mt=C)},this.setOpaqueSort=function(C){at=C},this.setTransparentSort=function(C){ft=C},this.getClearColor=function(C){return C.copy(te.getClearColor())},this.setClearColor=function(){te.setClearColor.apply(te,arguments)},this.getClearAlpha=function(){return te.getClearAlpha()},this.setClearAlpha=function(){te.setClearAlpha.apply(te,arguments)},this.clear=function(C=!0,G=!0,$=!0){let Q=0;if(C){let q=!1;if(R!==null){const _t=R.texture.format;q=_t===Xc||_t===Wc||_t===Vc}if(q){const _t=R.texture.type,Lt=_t===xi||_t===rs||_t===To||_t===Ys||_t===kc||_t===Hc,Tt=te.getClearColor(),Rt=te.getClearAlpha(),Bt=Tt.r,Zt=Tt.g,Ft=Tt.b;Lt?(g[0]=Bt,g[1]=Zt,g[2]=Ft,g[3]=Rt,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=Bt,x[1]=Zt,x[2]=Ft,x[3]=Rt,D.clearBufferiv(D.COLOR,0,x))}else Q|=D.COLOR_BUFFER_BIT}G&&(Q|=D.DEPTH_BUFFER_BIT),$&&(Q|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Ht,!1),kt.dispose(),se.dispose(),zt.dispose(),P.dispose(),J.dispose(),ct.dispose(),ue.dispose(),et.dispose(),Dt.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",Hi),wt.removeEventListener("sessionend",Gi),Pn.stop()};function Mt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Yt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const C=Vt.autoReset,G=Gt.enabled,$=Gt.autoUpdate,Q=Gt.needsUpdate,q=Gt.type;Wt(),Vt.autoReset=C,Gt.enabled=G,Gt.autoUpdate=$,Gt.needsUpdate=Q,Gt.type=q}function Ht(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ne(C){const G=C.target;G.removeEventListener("dispose",ne),Ee(G)}function Ee(C){Xe(C),zt.remove(C)}function Xe(C){const G=zt.get(C).programs;G!==void 0&&(G.forEach(function($){Dt.releaseProgram($)}),C.isShaderMaterial&&Dt.releaseShaderCache(C))}this.renderBufferDirect=function(C,G,$,Q,q,_t){G===null&&(G=At);const Lt=q.isMesh&&q.matrixWorld.determinant()<0,Tt=Xt(C,G,$,Q,q);St.setMaterial(Q,Lt);let Rt=$.index,Bt=1;if(Q.wireframe===!0){if(Rt=gt.getWireframeAttribute($),Rt===void 0)return;Bt=2}const Zt=$.drawRange,Ft=$.attributes.position;let Qt=Zt.start*Bt,ae=(Zt.start+Zt.count)*Bt;_t!==null&&(Qt=Math.max(Qt,_t.start*Bt),ae=Math.min(ae,(_t.start+_t.count)*Bt)),Rt!==null?(Qt=Math.max(Qt,0),ae=Math.min(ae,Rt.count)):Ft!=null&&(Qt=Math.max(Qt,0),ae=Math.min(ae,Ft.count));const oe=ae-Qt;if(oe<0||oe===1/0)return;ue.setup(q,Q,Tt,$,Rt);let fe,ie=Jt;if(Rt!==null&&(fe=rt.get(Rt),ie=we,ie.setIndex(fe)),q.isMesh)Q.wireframe===!0?(St.setLineWidth(Q.wireframeLinewidth*it()),ie.setMode(D.LINES)):ie.setMode(D.TRIANGLES);else if(q.isLine){let qt=Q.linewidth;qt===void 0&&(qt=1),St.setLineWidth(qt*it()),q.isLineSegments?ie.setMode(D.LINES):q.isLineLoop?ie.setMode(D.LINE_LOOP):ie.setMode(D.LINE_STRIP)}else q.isPoints?ie.setMode(D.POINTS):q.isSprite&&ie.setMode(D.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)ie.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(pt.get("WEBGL_multi_draw"))ie.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const qt=q._multiDrawStarts,Ve=q._multiDrawCounts,ge=q._multiDrawCount,Pe=Rt?rt.get(Rt).bytesPerElement:1,ye=zt.get(Q).currentProgram.getUniforms();for(let be=0;be<ge;be++)ye.setValue(D,"_gl_DrawID",be),ie.render(qt[be]/Pe,Ve[be])}else if(q.isInstancedMesh)ie.renderInstances(Qt,oe,q.count);else if($.isInstancedBufferGeometry){const qt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ve=Math.min($.instanceCount,qt);ie.renderInstances(Qt,oe,Ve)}else ie.render(Qt,oe)};function Se(C,G,$){C.transparent===!0&&C.side===de&&C.forceSinglePass===!1?(C.side=en,C.needsUpdate=!0,nt(C,G,$),C.side=Oi,C.needsUpdate=!0,nt(C,G,$),C.side=de):nt(C,G,$)}this.compile=function(C,G,$=null){$===null&&($=C),f=se.get($),f.init(G),_.push(f),$.traverseVisible(function(q){q.isLight&&q.layers.test(G.layers)&&(f.pushLight(q),q.castShadow&&f.pushShadow(q))}),C!==$&&C.traverseVisible(function(q){q.isLight&&q.layers.test(G.layers)&&(f.pushLight(q),q.castShadow&&f.pushShadow(q))}),f.setupLights();const Q=new Set;return C.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const _t=q.material;if(_t)if(Array.isArray(_t))for(let Lt=0;Lt<_t.length;Lt++){const Tt=_t[Lt];Se(Tt,$,q),Q.add(Tt)}else Se(_t,$,q),Q.add(_t)}),_.pop(),f=null,Q},this.compileAsync=function(C,G,$=null){const Q=this.compile(C,G,$);return new Promise(q=>{function _t(){if(Q.forEach(function(Lt){zt.get(Lt).currentProgram.isReady()&&Q.delete(Lt)}),Q.size===0){q(C);return}setTimeout(_t,10)}pt.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let rn=null;function hn(C){rn&&rn(C)}function Hi(){Pn.stop()}function Gi(){Pn.start()}const Pn=new vd;Pn.setAnimationLoop(hn),typeof self<"u"&&Pn.setContext(self),this.setAnimationLoop=function(C){rn=C,wt.setAnimationLoop(C),C===null?Pn.stop():Pn.start()},wt.addEventListener("sessionstart",Hi),wt.addEventListener("sessionend",Gi),this.render=function(C,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(G),G=wt.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,G,R),f=se.get(C,_.length),f.init(G),_.push(f),ht.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),K.setFromProjectionMatrix(ht),st=this.localClippingEnabled,j=It.init(this.clippingPlanes,st),m=kt.get(C,w.length),m.init(),w.push(m),wt.enabled===!0&&wt.isPresenting===!0){const _t=v.xr.getDepthSensingMesh();_t!==null&&oi(_t,G,-1/0,v.sortObjects)}oi(C,G,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(at,ft),W=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,W&&te.addToRenderList(m,C),this.info.render.frame++,j===!0&&It.beginShadows();const $=f.state.shadowsArray;Gt.render($,C,G),j===!0&&It.endShadows(),this.info.autoReset===!0&&this.info.reset();const Q=m.opaque,q=m.transmissive;if(f.setupLights(),G.isArrayCamera){const _t=G.cameras;if(q.length>0)for(let Lt=0,Tt=_t.length;Lt<Tt;Lt++){const Rt=_t[Lt];k(Q,q,C,Rt)}W&&te.render(C);for(let Lt=0,Tt=_t.length;Lt<Tt;Lt++){const Rt=_t[Lt];Vi(m,C,Rt,Rt.viewport)}}else q.length>0&&k(Q,q,C,G),W&&te.render(C),Vi(m,C,G);R!==null&&(L.updateMultisampleRenderTarget(R),L.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(v,C,G),ue.resetDefaultState(),S=-1,y=null,_.pop(),_.length>0?(f=_[_.length-1],j===!0&&It.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function oi(C,G,$,Q){if(C.visible===!1)return;if(C.layers.test(G.layers)){if(C.isGroup)$=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(G);else if(C.isLight)f.pushLight(C),C.castShadow&&f.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||K.intersectsSprite(C)){Q&&dt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ht);const Lt=ct.update(C),Tt=C.material;Tt.visible&&m.push(C,Lt,Tt,$,dt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||K.intersectsObject(C))){const Lt=ct.update(C),Tt=C.material;if(Q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),dt.copy(C.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),dt.copy(Lt.boundingSphere.center)),dt.applyMatrix4(C.matrixWorld).applyMatrix4(ht)),Array.isArray(Tt)){const Rt=Lt.groups;for(let Bt=0,Zt=Rt.length;Bt<Zt;Bt++){const Ft=Rt[Bt],Qt=Tt[Ft.materialIndex];Qt&&Qt.visible&&m.push(C,Lt,Qt,$,dt.z,Ft)}}else Tt.visible&&m.push(C,Lt,Tt,$,dt.z,null)}}const _t=C.children;for(let Lt=0,Tt=_t.length;Lt<Tt;Lt++)oi(_t[Lt],G,$,Q)}function Vi(C,G,$,Q){const q=C.opaque,_t=C.transmissive,Lt=C.transparent;f.setupLightsView($),j===!0&&It.setGlobalState(v.clippingPlanes,$),Q&&St.viewport(E.copy(Q)),q.length>0&&B(q,G,$),_t.length>0&&B(_t,G,$),Lt.length>0&&B(Lt,G,$),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function k(C,G,$,Q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Q.id]===void 0&&(f.state.transmissionRenderTarget[Q.id]=new as(1,1,{generateMipmaps:!0,type:pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float")?No:xi,minFilter:es,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ae.workingColorSpace}));const _t=f.state.transmissionRenderTarget[Q.id],Lt=Q.viewport||E;_t.setSize(Lt.z,Lt.w);const Tt=v.getRenderTarget();v.setRenderTarget(_t),v.getClearColor(I),O=v.getClearAlpha(),O<1&&v.setClearColor(16777215,.5),v.clear(),W&&te.render($);const Rt=v.toneMapping;v.toneMapping=zi;const Bt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),f.setupLightsView(Q),j===!0&&It.setGlobalState(v.clippingPlanes,Q),B(C,$,Q),L.updateMultisampleRenderTarget(_t),L.updateRenderTargetMipmap(_t),pt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let Ft=0,Qt=G.length;Ft<Qt;Ft++){const ae=G[Ft],oe=ae.object,fe=ae.geometry,ie=ae.material,qt=ae.group;if(ie.side===de&&oe.layers.test(Q.layers)){const Ve=ie.side;ie.side=en,ie.needsUpdate=!0,Y(oe,$,Q,fe,ie,qt),ie.side=Ve,ie.needsUpdate=!0,Zt=!0}}Zt===!0&&(L.updateMultisampleRenderTarget(_t),L.updateRenderTargetMipmap(_t))}v.setRenderTarget(Tt),v.setClearColor(I,O),Bt!==void 0&&(Q.viewport=Bt),v.toneMapping=Rt}function B(C,G,$){const Q=G.isScene===!0?G.overrideMaterial:null;for(let q=0,_t=C.length;q<_t;q++){const Lt=C[q],Tt=Lt.object,Rt=Lt.geometry,Bt=Q===null?Lt.material:Q,Zt=Lt.group;Tt.layers.test($.layers)&&Y(Tt,G,$,Rt,Bt,Zt)}}function Y(C,G,$,Q,q,_t){C.onBeforeRender(v,G,$,Q,q,_t),C.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),q.onBeforeRender(v,G,$,Q,C,_t),q.transparent===!0&&q.side===de&&q.forceSinglePass===!1?(q.side=en,q.needsUpdate=!0,v.renderBufferDirect($,G,Q,q,C,_t),q.side=Oi,q.needsUpdate=!0,v.renderBufferDirect($,G,Q,q,C,_t),q.side=de):v.renderBufferDirect($,G,Q,q,C,_t),C.onAfterRender(v,G,$,Q,q,_t)}function nt(C,G,$){G.isScene!==!0&&(G=At);const Q=zt.get(C),q=f.state.lights,_t=f.state.shadowsArray,Lt=q.state.version,Tt=Dt.getParameters(C,q.state,_t,G,$),Rt=Dt.getProgramCacheKey(Tt);let Bt=Q.programs;Q.environment=C.isMeshStandardMaterial?G.environment:null,Q.fog=G.fog,Q.envMap=(C.isMeshStandardMaterial?J:P).get(C.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&C.envMap===null?G.environmentRotation:C.envMapRotation,Bt===void 0&&(C.addEventListener("dispose",ne),Bt=new Map,Q.programs=Bt);let Zt=Bt.get(Rt);if(Zt!==void 0){if(Q.currentProgram===Zt&&Q.lightsStateVersion===Lt)return ut(C,Tt),Zt}else Tt.uniforms=Dt.getUniforms(C),C.onBeforeCompile(Tt,v),Zt=Dt.acquireProgram(Tt,Rt),Bt.set(Rt,Zt),Q.uniforms=Tt.uniforms;const Ft=Q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ft.clippingPlanes=It.uniform),ut(C,Tt),Q.needsLights=Ut(C),Q.lightsStateVersion=Lt,Q.needsLights&&(Ft.ambientLightColor.value=q.state.ambient,Ft.lightProbe.value=q.state.probe,Ft.directionalLights.value=q.state.directional,Ft.directionalLightShadows.value=q.state.directionalShadow,Ft.spotLights.value=q.state.spot,Ft.spotLightShadows.value=q.state.spotShadow,Ft.rectAreaLights.value=q.state.rectArea,Ft.ltc_1.value=q.state.rectAreaLTC1,Ft.ltc_2.value=q.state.rectAreaLTC2,Ft.pointLights.value=q.state.point,Ft.pointLightShadows.value=q.state.pointShadow,Ft.hemisphereLights.value=q.state.hemi,Ft.directionalShadowMap.value=q.state.directionalShadowMap,Ft.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ft.spotShadowMap.value=q.state.spotShadowMap,Ft.spotLightMatrix.value=q.state.spotLightMatrix,Ft.spotLightMap.value=q.state.spotLightMap,Ft.pointShadowMap.value=q.state.pointShadowMap,Ft.pointShadowMatrix.value=q.state.pointShadowMatrix),Q.currentProgram=Zt,Q.uniformsList=null,Zt}function lt(C){if(C.uniformsList===null){const G=C.currentProgram.getUniforms();C.uniformsList=Cr.seqWithValue(G.seq,C.uniforms)}return C.uniformsList}function ut(C,G){const $=zt.get(C);$.outputColorSpace=G.outputColorSpace,$.batching=G.batching,$.batchingColor=G.batchingColor,$.instancing=G.instancing,$.instancingColor=G.instancingColor,$.instancingMorph=G.instancingMorph,$.skinning=G.skinning,$.morphTargets=G.morphTargets,$.morphNormals=G.morphNormals,$.morphColors=G.morphColors,$.morphTargetsCount=G.morphTargetsCount,$.numClippingPlanes=G.numClippingPlanes,$.numIntersection=G.numClipIntersection,$.vertexAlphas=G.vertexAlphas,$.vertexTangents=G.vertexTangents,$.toneMapping=G.toneMapping}function Xt(C,G,$,Q,q){G.isScene!==!0&&(G=At),L.resetTextureUnits();const _t=G.fog,Lt=Q.isMeshStandardMaterial?G.environment:null,Tt=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Js,Rt=(Q.isMeshStandardMaterial?J:P).get(Q.envMap||Lt),Bt=Q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Zt=!!$.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ft=!!$.morphAttributes.position,Qt=!!$.morphAttributes.normal,ae=!!$.morphAttributes.color;let oe=zi;Q.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(oe=v.toneMapping);const fe=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ie=fe!==void 0?fe.length:0,qt=zt.get(Q),Ve=f.state.lights;if(j===!0&&(st===!0||C!==y)){const Le=C===y&&Q.id===S;It.setState(Q,C,Le)}let ge=!1;Q.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==Ve.state.version||qt.outputColorSpace!==Tt||q.isBatchedMesh&&qt.batching===!1||!q.isBatchedMesh&&qt.batching===!0||q.isBatchedMesh&&qt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&qt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&qt.instancing===!1||!q.isInstancedMesh&&qt.instancing===!0||q.isSkinnedMesh&&qt.skinning===!1||!q.isSkinnedMesh&&qt.skinning===!0||q.isInstancedMesh&&qt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&qt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&qt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&qt.instancingMorph===!1&&q.morphTexture!==null||qt.envMap!==Rt||Q.fog===!0&&qt.fog!==_t||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==It.numPlanes||qt.numIntersection!==It.numIntersection)||qt.vertexAlphas!==Bt||qt.vertexTangents!==Zt||qt.morphTargets!==Ft||qt.morphNormals!==Qt||qt.morphColors!==ae||qt.toneMapping!==oe||qt.morphTargetsCount!==ie)&&(ge=!0):(ge=!0,qt.__version=Q.version);let Pe=qt.currentProgram;ge===!0&&(Pe=nt(Q,G,q));let ye=!1,be=!1,ve=!1;const ce=Pe.getUniforms(),ke=qt.uniforms;if(St.useProgram(Pe.program)&&(ye=!0,be=!0,ve=!0),Q.id!==S&&(S=Q.id,be=!0),ye||y!==C){St.buffers.depth.getReversed()?(tt.copy(C.projectionMatrix),sf(tt),of(tt),ce.setValue(D,"projectionMatrix",tt)):ce.setValue(D,"projectionMatrix",C.projectionMatrix),ce.setValue(D,"viewMatrix",C.matrixWorldInverse);const Re=ce.map.cameraPosition;Re!==void 0&&Re.setValue(D,yt.setFromMatrixPosition(C.matrixWorld)),Pt.logarithmicDepthBuffer&&ce.setValue(D,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&ce.setValue(D,"isOrthographic",C.isOrthographicCamera===!0),y!==C&&(y=C,be=!0,ve=!0)}if(q.isSkinnedMesh){ce.setOptional(D,q,"bindMatrix"),ce.setOptional(D,q,"bindMatrixInverse");const Le=q.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),ce.setValue(D,"boneTexture",Le.boneTexture,L))}q.isBatchedMesh&&(ce.setOptional(D,q,"batchingTexture"),ce.setValue(D,"batchingTexture",q._matricesTexture,L),ce.setOptional(D,q,"batchingIdTexture"),ce.setValue(D,"batchingIdTexture",q._indirectTexture,L),ce.setOptional(D,q,"batchingColorTexture"),q._colorsTexture!==null&&ce.setValue(D,"batchingColorTexture",q._colorsTexture,L));const Ze=$.morphAttributes;if((Ze.position!==void 0||Ze.normal!==void 0||Ze.color!==void 0)&&ee.update(q,$,Pe),(be||qt.receiveShadow!==q.receiveShadow)&&(qt.receiveShadow=q.receiveShadow,ce.setValue(D,"receiveShadow",q.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(ke.envMap.value=Rt,ke.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&G.environment!==null&&(ke.envMapIntensity.value=G.environmentIntensity),be&&(ce.setValue(D,"toneMappingExposure",v.toneMappingExposure),qt.needsLights&&Nt(ke,ve),_t&&Q.fog===!0&&bt.refreshFogUniforms(ke,_t),bt.refreshMaterialUniforms(ke,Q,V,Z,f.state.transmissionRenderTarget[C.id]),Cr.upload(D,lt(qt),ke,L)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Cr.upload(D,lt(qt),ke,L),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&ce.setValue(D,"center",q.center),ce.setValue(D,"modelViewMatrix",q.modelViewMatrix),ce.setValue(D,"normalMatrix",q.normalMatrix),ce.setValue(D,"modelMatrix",q.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){const Le=Q.uniformsGroups;for(let Re=0,Kn=Le.length;Re<Kn;Re++){const no=Le[Re];et.update(no,Pe),et.bind(no,Pe)}}return Pe}function Nt(C,G){C.ambientLightColor.needsUpdate=G,C.lightProbe.needsUpdate=G,C.directionalLights.needsUpdate=G,C.directionalLightShadows.needsUpdate=G,C.pointLights.needsUpdate=G,C.pointLightShadows.needsUpdate=G,C.spotLights.needsUpdate=G,C.spotLightShadows.needsUpdate=G,C.rectAreaLights.needsUpdate=G,C.hemisphereLights.needsUpdate=G}function Ut(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,G,$){zt.get(C.texture).__webglTexture=G,zt.get(C.depthTexture).__webglTexture=$;const Q=zt.get(C);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=$===void 0,Q.__autoAllocateDepthBuffer||pt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,G){const $=zt.get(C);$.__webglFramebuffer=G,$.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(C,G=0,$=0){R=C,b=G,A=$;let Q=!0,q=null,_t=!1,Lt=!1;if(C){const Rt=zt.get(C);if(Rt.__useDefaultFramebuffer!==void 0)St.bindFramebuffer(D.FRAMEBUFFER,null),Q=!1;else if(Rt.__webglFramebuffer===void 0)L.setupRenderTarget(C);else if(Rt.__hasExternalTextures)L.rebindTextures(C,zt.get(C.texture).__webglTexture,zt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Ft=C.depthTexture;if(Rt.__boundDepthTexture!==Ft){if(Ft!==null&&zt.has(Ft)&&(C.width!==Ft.image.width||C.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(C)}}const Bt=C.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(Lt=!0);const Zt=zt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Zt[G])?q=Zt[G][$]:q=Zt[G],_t=!0):C.samples>0&&L.useMultisampledRTT(C)===!1?q=zt.get(C).__webglMultisampledFramebuffer:Array.isArray(Zt)?q=Zt[$]:q=Zt,E.copy(C.viewport),z.copy(C.scissor),F=C.scissorTest}else E.copy(ot).multiplyScalar(V).floor(),z.copy(xt).multiplyScalar(V).floor(),F=mt;if(St.bindFramebuffer(D.FRAMEBUFFER,q)&&Q&&St.drawBuffers(C,q),St.viewport(E),St.scissor(z),St.setScissorTest(F),_t){const Rt=zt.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+G,Rt.__webglTexture,$)}else if(Lt){const Rt=zt.get(C.texture),Bt=G||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Rt.__webglTexture,$||0,Bt)}S=-1},this.readRenderTargetPixels=function(C,G,$,Q,q,_t,Lt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=zt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Lt!==void 0&&(Tt=Tt[Lt]),Tt){St.bindFramebuffer(D.FRAMEBUFFER,Tt);try{const Rt=C.texture,Bt=Rt.format,Zt=Rt.type;if(!Pt.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pt.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=C.width-Q&&$>=0&&$<=C.height-q&&D.readPixels(G,$,Q,q,he.convert(Bt),he.convert(Zt),_t)}finally{const Rt=R!==null?zt.get(R).__webglFramebuffer:null;St.bindFramebuffer(D.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(C,G,$,Q,q,_t,Lt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=zt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Lt!==void 0&&(Tt=Tt[Lt]),Tt){const Rt=C.texture,Bt=Rt.format,Zt=Rt.type;if(!Pt.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pt.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=C.width-Q&&$>=0&&$<=C.height-q){St.bindFramebuffer(D.FRAMEBUFFER,Tt);const Ft=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ft),D.bufferData(D.PIXEL_PACK_BUFFER,_t.byteLength,D.STREAM_READ),D.readPixels(G,$,Q,q,he.convert(Bt),he.convert(Zt),0);const Qt=R!==null?zt.get(R).__webglFramebuffer:null;St.bindFramebuffer(D.FRAMEBUFFER,Qt);const ae=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await nf(D,ae,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ft),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,_t),D.deleteBuffer(Ft),D.deleteSync(ae),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,G=null,$=0){C.isTexture!==!0&&(mo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,C=arguments[1]);const Q=Math.pow(2,-$),q=Math.floor(C.image.width*Q),_t=Math.floor(C.image.height*Q),Lt=G!==null?G.x:0,Tt=G!==null?G.y:0;L.setTexture2D(C,0),D.copyTexSubImage2D(D.TEXTURE_2D,$,0,0,Lt,Tt,q,_t),St.unbindTexture()},this.copyTextureToTexture=function(C,G,$=null,Q=null,q=0){C.isTexture!==!0&&(mo("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,C=arguments[1],G=arguments[2],q=arguments[3]||0,$=null);let _t,Lt,Tt,Rt,Bt,Zt,Ft,Qt,ae;const oe=C.isCompressedTexture?C.mipmaps[q]:C.image;$!==null?(_t=$.max.x-$.min.x,Lt=$.max.y-$.min.y,Tt=$.isBox3?$.max.z-$.min.z:1,Rt=$.min.x,Bt=$.min.y,Zt=$.isBox3?$.min.z:0):(_t=oe.width,Lt=oe.height,Tt=oe.depth||1,Rt=0,Bt=0,Zt=0),Q!==null?(Ft=Q.x,Qt=Q.y,ae=Q.z):(Ft=0,Qt=0,ae=0);const fe=he.convert(G.format),ie=he.convert(G.type);let qt;G.isData3DTexture?(L.setTexture3D(G,0),qt=D.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(L.setTexture2DArray(G,0),qt=D.TEXTURE_2D_ARRAY):(L.setTexture2D(G,0),qt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,G.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,G.unpackAlignment);const Ve=D.getParameter(D.UNPACK_ROW_LENGTH),ge=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Pe=D.getParameter(D.UNPACK_SKIP_PIXELS),ye=D.getParameter(D.UNPACK_SKIP_ROWS),be=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,oe.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,oe.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Rt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Bt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Zt);const ve=C.isDataArrayTexture||C.isData3DTexture,ce=G.isDataArrayTexture||G.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const ke=zt.get(C),Ze=zt.get(G),Le=zt.get(ke.__renderTarget),Re=zt.get(Ze.__renderTarget);St.bindFramebuffer(D.READ_FRAMEBUFFER,Le.__webglFramebuffer),St.bindFramebuffer(D.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Kn=0;Kn<Tt;Kn++)ve&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,zt.get(C).__webglTexture,q,Zt+Kn),C.isDepthTexture?(ce&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,zt.get(G).__webglTexture,q,ae+Kn),D.blitFramebuffer(Rt,Bt,_t,Lt,Ft,Qt,_t,Lt,D.DEPTH_BUFFER_BIT,D.NEAREST)):ce?D.copyTexSubImage3D(qt,q,Ft,Qt,ae+Kn,Rt,Bt,_t,Lt):D.copyTexSubImage2D(qt,q,Ft,Qt,ae+Kn,Rt,Bt,_t,Lt);St.bindFramebuffer(D.READ_FRAMEBUFFER,null),St.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ce?C.isDataTexture||C.isData3DTexture?D.texSubImage3D(qt,q,Ft,Qt,ae,_t,Lt,Tt,fe,ie,oe.data):G.isCompressedArrayTexture?D.compressedTexSubImage3D(qt,q,Ft,Qt,ae,_t,Lt,Tt,fe,oe.data):D.texSubImage3D(qt,q,Ft,Qt,ae,_t,Lt,Tt,fe,ie,oe):C.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,q,Ft,Qt,_t,Lt,fe,ie,oe.data):C.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,q,Ft,Qt,oe.width,oe.height,fe,oe.data):D.texSubImage2D(D.TEXTURE_2D,q,Ft,Qt,_t,Lt,fe,ie,oe);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ve),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ge),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Pe),D.pixelStorei(D.UNPACK_SKIP_ROWS,ye),D.pixelStorei(D.UNPACK_SKIP_IMAGES,be),q===0&&G.generateMipmaps&&D.generateMipmap(qt),St.unbindTexture()},this.copyTextureToTexture3D=function(C,G,$=null,Q=null,q=0){return C.isTexture!==!0&&(mo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,Q=arguments[1]||null,C=arguments[2],G=arguments[3],q=arguments[4]||0),mo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,G,$,Q,q)},this.initRenderTarget=function(C){zt.get(C).__webglFramebuffer===void 0&&L.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?L.setTextureCube(C,0):C.isData3DTexture?L.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?L.setTexture2DArray(C,0):L.setTexture2D(C,0),St.unbindTexture()},this.resetState=function(){b=0,A=0,R=null,St.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}}class kr{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new le(t),this.density=e}clone(){return new kr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Td extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class mx{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=bc,this.updateRanges=[],this.version=0,this.uuid=ni()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const xn=new X;class zr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Zn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ze(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Zn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Zn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Zn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Zn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array),o=ze(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new ln(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new zr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ad extends Qs{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ts;const ao=new X,As=new X,Rs=new X,Cs=new vt,co=new vt,Rd=new Ie,lr=new X,lo=new X,hr=new X,uh=new vt,_a=new vt,fh=new vt;class gx extends $e{constructor(t=new Ad){if(super(),this.isSprite=!0,this.type="Sprite",Ts===void 0){Ts=new Ce;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new mx(e,5);Ts.setIndex([0,1,2,0,2,3]),Ts.setAttribute("position",new zr(n,3,0,!1)),Ts.setAttribute("uv",new zr(n,2,3,!1))}this.geometry=Ts,this.material=t,this.center=new vt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),As.setFromMatrixScale(this.matrixWorld),Rd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Rs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&As.multiplyScalar(-Rs.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;dr(lr.set(-.5,-.5,0),Rs,r,As,s,o),dr(lo.set(.5,-.5,0),Rs,r,As,s,o),dr(hr.set(.5,.5,0),Rs,r,As,s,o),uh.set(0,0),_a.set(1,0),fh.set(1,1);let a=t.ray.intersectTriangle(lr,lo,hr,!1,ao);if(a===null&&(dr(lo.set(-.5,.5,0),Rs,r,As,s,o),_a.set(0,1),a=t.ray.intersectTriangle(lr,hr,lo,!1,ao),a===null))return;const c=t.ray.origin.distanceTo(ao);c<t.near||c>t.far||e.push({distance:c,point:ao.clone(),uv:Nn.getInterpolation(ao,lr,lo,hr,uh,_a,fh,new vt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function dr(i,t,e,n,s,o){Cs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(co.x=o*Cs.x-s*Cs.y,co.y=s*Cs.x+o*Cs.y):co.copy(Cs),i.copy(t),i.x+=co.x,i.y+=co.y,i.applyMatrix4(Rd)}class xx extends fn{constructor(t=null,e=1,n=1,s,o,r,a,c,l=Cn,d=Cn,u,p){super(null,r,a,c,l,d,s,o,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ph extends ln{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ps=new Ie,mh=new Ie,ur=[],gh=new ds,wx=new Ie,ho=new M,uo=new Fo;class Ai extends M{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ph(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,wx)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ds),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ps),gh.copy(t.boundingBox).applyMatrix4(Ps),this.boundingBox.union(gh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fo),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ps),uo.copy(t.boundingSphere).applyMatrix4(Ps),this.boundingSphere.union(uo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(ho.geometry=this.geometry,ho.material=this.material,ho.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uo.copy(this.boundingSphere),uo.applyMatrix4(n),t.ray.intersectsSphere(uo)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Ps),mh.multiplyMatrices(n,Ps),ho.matrixWorld=mh,ho.raycast(t,ur);for(let r=0,a=ur.length;r<a;r++){const c=ur[r];c.instanceId=o,c.object=this,e.push(c)}ur.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ph(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new xx(new Float32Array(s*this.count),s,this.count,Gc,Qn));const o=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=s*t;o[c]=a,o.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Oe extends fn{constructor(t,e,n,s,o,r,a,c,l){super(t,e,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class si{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);const d=n[s],p=n[s+1]-d,h=(r-d)/p;return(s+h)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new vt:new X);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new X,s=[],o=[],r=[],a=new X,c=new Ie;for(let h=0;h<=t;h++){const g=h/t;s[h]=this.getTangentAt(g,new X)}o[0]=new X,r[0]=new X;let l=Number.MAX_VALUE;const d=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);d<=l&&(l=d,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let h=1;h<=t;h++){if(o[h]=o[h-1].clone(),r[h]=r[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(cn(s[h-1].dot(s[h]),-1,1));o[h].applyMatrix4(c.makeRotationAxis(a,g))}r[h].crossVectors(s[h],o[h])}if(e===!0){let h=Math.acos(cn(o[0].dot(o[t]),-1,1));h/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(h=-h);for(let g=1;g<=t;g++)o[g].applyMatrix4(c.makeRotationAxis(s[g],h*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class $c extends si{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new vt){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=c-this.aX,h=l-this.aY;c=p*d-h*u+this.aX,l=p*u+h*d+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class vx extends $c{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Jc(){let i=0,t=0,e=0,n=0;function s(o,r,a,c){i=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,d,u){let p=(r-o)/l-(a-o)/(l+d)+(a-r)/d,h=(a-r)/d-(c-r)/(d+u)+(c-a)/u;p*=d,h*=d,s(r,a,p,h)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const fr=new X,Ma=new Jc,ya=new Jc,Sa=new Jc;class _x extends si{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new X){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,d;this.closed||a>0?l=s[(a-1)%o]:(fr.subVectors(s[0],s[1]).add(s[0]),l=fr);const u=s[a%o],p=s[(a+1)%o];if(this.closed||a+2<o?d=s[(a+2)%o]:(fr.subVectors(s[o-1],s[o-2]).add(s[o-1]),d=fr),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),h),x=Math.pow(u.distanceToSquared(p),h),m=Math.pow(p.distanceToSquared(d),h);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Ma.initNonuniformCatmullRom(l.x,u.x,p.x,d.x,g,x,m),ya.initNonuniformCatmullRom(l.y,u.y,p.y,d.y,g,x,m),Sa.initNonuniformCatmullRom(l.z,u.z,p.z,d.z,g,x,m)}else this.curveType==="catmullrom"&&(Ma.initCatmullRom(l.x,u.x,p.x,d.x,this.tension),ya.initCatmullRom(l.y,u.y,p.y,d.y,this.tension),Sa.initCatmullRom(l.z,u.z,p.z,d.z,this.tension));return n.set(Ma.calc(c),ya.calc(c),Sa.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function xh(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*i+e}function Mx(i,t){const e=1-i;return e*e*t}function yx(i,t){return 2*(1-i)*i*t}function Sx(i,t){return i*i*t}function _o(i,t,e,n){return Mx(i,t)+yx(i,e)+Sx(i,n)}function bx(i,t){const e=1-i;return e*e*e*t}function Ex(i,t){const e=1-i;return 3*e*e*i*t}function Tx(i,t){return 3*(1-i)*i*i*t}function Ax(i,t){return i*i*i*t}function Mo(i,t,e,n,s){return bx(i,t)+Ex(i,e)+Tx(i,n)+Ax(i,s)}class Cd extends si{constructor(t=new vt,e=new vt,n=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new vt){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Mo(t,s.x,o.x,r.x,a.x),Mo(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Rx extends si{constructor(t=new X,e=new X,n=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new X){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Mo(t,s.x,o.x,r.x,a.x),Mo(t,s.y,o.y,r.y,a.y),Mo(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Pd extends si{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Cx extends si{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zd extends si{constructor(t=new vt,e=new vt,n=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new vt){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(_o(t,s.x,o.x,r.x),_o(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Px extends si{constructor(t=new X,e=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new X){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(_o(t,s.x,o.x,r.x),_o(t,s.y,o.y,r.y),_o(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Id extends si{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],d=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return n.set(xh(a,c.x,l.x,d.x,u.x),xh(a,c.y,l.y,d.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new vt().fromArray(s))}return this}}var Tc=Object.freeze({__proto__:null,ArcCurve:vx,CatmullRomCurve3:_x,CubicBezierCurve:Cd,CubicBezierCurve3:Rx,EllipseCurve:$c,LineCurve:Pd,LineCurve3:Cx,QuadraticBezierCurve:zd,QuadraticBezierCurve3:Px,SplineCurve:Id});class zx extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Tc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const d=c[l];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Tc[s.type]().fromJSON(s))}return this}}class Ac extends zx{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Pd(this.currentPoint.clone(),new vt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new zd(this.currentPoint.clone(),new vt(t,e),new vt(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new Cd(this.currentPoint.clone(),new vt(t,e),new vt(n,s),new vt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Id(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,c){const l=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+l,e+d,n,s,o,r,a,c),this}absellipse(t,e,n,s,o,r,a,c){const l=new $c(t,e,n,s,o,r,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const d=l.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ii extends Ce{constructor(t=[new vt(0,-.5),new vt(.5,0),new vt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=cn(s,0,Math.PI*2);const o=[],r=[],a=[],c=[],l=[],d=1/e,u=new X,p=new vt,h=new X,g=new X,x=new X;let m=0,f=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:m=t[w+1].x-t[w].x,f=t[w+1].y-t[w].y,h.x=f*1,h.y=-m,h.z=f*0,x.copy(h),h.normalize(),c.push(h.x,h.y,h.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:m=t[w+1].x-t[w].x,f=t[w+1].y-t[w].y,h.x=f*1,h.y=-m,h.z=f*0,g.copy(h),h.x+=x.x,h.y+=x.y,h.z+=x.z,h.normalize(),c.push(h.x,h.y,h.z),x.copy(g)}for(let w=0;w<=e;w++){const _=n+w*d*s,v=Math.sin(_),T=Math.cos(_);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*v,u.y=t[b].y,u.z=t[b].x*T,r.push(u.x,u.y,u.z),p.x=w/e,p.y=b/(t.length-1),a.push(p.x,p.y);const A=c[3*b+0]*v,R=c[3*b+1],S=c[3*b+0]*T;l.push(A,R,S)}}for(let w=0;w<e;w++)for(let _=0;_<t.length-1;_++){const v=_+w*t.length,T=v,b=v+t.length,A=v+t.length+1,R=v+1;o.push(T,b,R),o.push(A,R,b)}this.setIndex(o),this.setAttribute("position",new re(r,3)),this.setAttribute("uv",new re(a,2)),this.setAttribute("normal",new re(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ii(t.points,t.segments,t.phiStart,t.phiLength)}}class gn extends Ii{constructor(t=1,e=1,n=4,s=8){const o=new Ac;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new gn(t.radius,t.length,t.capSegments,t.radialSegments)}}class Bo extends Ce{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new X,d=new vt;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){const h=n+u/e*s;l.x=t*Math.cos(h),l.y=t*Math.sin(h),r.push(l.x,l.y,l.z),a.push(0,0,1),d.x=(r[p]/t+1)/2,d.y=(r[p+1]/t+1)/2,c.push(d.x,d.y)}for(let u=1;u<=e;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(a,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ot extends Ce{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const d=[],u=[],p=[],h=[];let g=0;const x=[],m=n/2;let f=0;w(),r===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(d),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(p,3)),this.setAttribute("uv",new re(h,2));function w(){const v=new X,T=new X;let b=0;const A=(e-t)/n;for(let R=0;R<=o;R++){const S=[],y=R/o,E=y*(e-t)+t;for(let z=0;z<=s;z++){const F=z/s,I=F*c+a,O=Math.sin(I),N=Math.cos(I);T.x=E*O,T.y=-y*n+m,T.z=E*N,u.push(T.x,T.y,T.z),v.set(O,A,N).normalize(),p.push(v.x,v.y,v.z),h.push(F,1-y),S.push(g++)}x.push(S)}for(let R=0;R<s;R++)for(let S=0;S<o;S++){const y=x[S][R],E=x[S+1][R],z=x[S+1][R+1],F=x[S][R+1];(t>0||S!==0)&&(d.push(y,E,F),b+=3),(e>0||S!==o-1)&&(d.push(E,z,F),b+=3)}l.addGroup(f,b,0),f+=b}function _(v){const T=g,b=new vt,A=new X;let R=0;const S=v===!0?t:e,y=v===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,m*y,0),p.push(0,y,0),h.push(.5,.5),g++;const E=g;for(let z=0;z<=s;z++){const I=z/s*c+a,O=Math.cos(I),N=Math.sin(I);A.x=S*N,A.y=m*y,A.z=S*O,u.push(A.x,A.y,A.z),p.push(0,y,0),b.x=O*.5+.5,b.y=N*.5*y+.5,h.push(b.x,b.y),g++}for(let z=0;z<s;z++){const F=T+z,I=E+z;v===!0?d.push(I,I+1,F):d.push(I+1,I,F),R+=3}l.addGroup(f,R,v===!0?1:2),f+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ot(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class _i extends Ot{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new _i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class jc extends Ce{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),l(n),d(),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(o.slice(),3)),this.setAttribute("uv",new re(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){const _=new X,v=new X,T=new X;for(let b=0;b<e.length;b+=3)h(e[b+0],_),h(e[b+1],v),h(e[b+2],T),c(_,v,T,w)}function c(w,_,v,T){const b=T+1,A=[];for(let R=0;R<=b;R++){A[R]=[];const S=w.clone().lerp(v,R/b),y=_.clone().lerp(v,R/b),E=b-R;for(let z=0;z<=E;z++)z===0&&R===b?A[R][z]=S:A[R][z]=S.clone().lerp(y,z/E)}for(let R=0;R<b;R++)for(let S=0;S<2*(b-R)-1;S++){const y=Math.floor(S/2);S%2===0?(p(A[R][y+1]),p(A[R+1][y]),p(A[R][y])):(p(A[R][y+1]),p(A[R+1][y+1]),p(A[R+1][y]))}}function l(w){const _=new X;for(let v=0;v<o.length;v+=3)_.x=o[v+0],_.y=o[v+1],_.z=o[v+2],_.normalize().multiplyScalar(w),o[v+0]=_.x,o[v+1]=_.y,o[v+2]=_.z}function d(){const w=new X;for(let _=0;_<o.length;_+=3){w.x=o[_+0],w.y=o[_+1],w.z=o[_+2];const v=m(w)/2/Math.PI+.5,T=f(w)/Math.PI+.5;r.push(v,1-T)}g(),u()}function u(){for(let w=0;w<r.length;w+=6){const _=r[w+0],v=r[w+2],T=r[w+4],b=Math.max(_,v,T),A=Math.min(_,v,T);b>.9&&A<.1&&(_<.2&&(r[w+0]+=1),v<.2&&(r[w+2]+=1),T<.2&&(r[w+4]+=1))}}function p(w){o.push(w.x,w.y,w.z)}function h(w,_){const v=w*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function g(){const w=new X,_=new X,v=new X,T=new X,b=new vt,A=new vt,R=new vt;for(let S=0,y=0;S<o.length;S+=9,y+=6){w.set(o[S+0],o[S+1],o[S+2]),_.set(o[S+3],o[S+4],o[S+5]),v.set(o[S+6],o[S+7],o[S+8]),b.set(r[y+0],r[y+1]),A.set(r[y+2],r[y+3]),R.set(r[y+4],r[y+5]),T.copy(w).add(_).add(v).divideScalar(3);const E=m(T);x(b,y+0,w,E),x(A,y+2,_,E),x(R,y+4,v,E)}}function x(w,_,v,T){T<0&&w.x===1&&(r[_]=w.x-1),v.x===0&&v.z===0&&(r[_]=T/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function f(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jc(t.vertices,t.indices,t.radius,t.details)}}class qn extends jc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new qn(t.radius,t.detail)}}class un extends Ac{constructor(t){super(t),this.uuid=ni(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Ac().fromJSON(s))}return this}}const Ix={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let o=Ld(i,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,c,l,d,u,p,h;if(n&&(o=Ox(i,t,o,e)),i.length>80*e){a=l=i[0],c=d=i[1];for(let g=e;g<s;g+=e)u=i[g],p=i[g+1],u<a&&(a=u),p<c&&(c=p),u>l&&(l=u),p>d&&(d=p);h=Math.max(l-a,d-c),h=h!==0?32767/h:0}return Co(o,r,e,a,c,h,0),r}};function Ld(i,t,e,n,s){let o,r;if(s===qx(i,t,e,n)>0)for(o=t;o<e;o+=n)r=wh(o,i[o],i[o+1],r);else for(o=e-n;o>=t;o-=n)r=wh(o,i[o],i[o+1],r);return r&&Hr(r,r.next)&&(zo(r),r=r.next),r}function cs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Hr(e,e.next)||Ke(e.prev,e,e.next)===0)){if(zo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Co(i,t,e,n,s,o,r){if(!i)return;!r&&o&&Gx(i,n,s,o);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,o?Dx(i,n,s,o):Lx(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),zo(i),i=l.next,a=l.next;continue}if(i=l,i===a){r?r===1?(i=Ux(cs(i),t,e),Co(i,t,e,n,s,o,2)):r===2&&Nx(i,t,e,n,s,o):Co(cs(i),t,e,n,s,o,1);break}}}function Lx(i){const t=i.prev,e=i,n=i.next;if(Ke(t,e,n)>=0)return!1;const s=t.x,o=e.x,r=n.x,a=t.y,c=e.y,l=n.y,d=s<o?s<r?s:r:o<r?o:r,u=a<c?a<l?a:l:c<l?c:l,p=s>o?s>r?s:r:o>r?o:r,h=a>c?a>l?a:l:c>l?c:l;let g=n.next;for(;g!==t;){if(g.x>=d&&g.x<=p&&g.y>=u&&g.y<=h&&Os(s,a,o,c,r,l,g.x,g.y)&&Ke(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Dx(i,t,e,n){const s=i.prev,o=i,r=i.next;if(Ke(s,o,r)>=0)return!1;const a=s.x,c=o.x,l=r.x,d=s.y,u=o.y,p=r.y,h=a<c?a<l?a:l:c<l?c:l,g=d<u?d<p?d:p:u<p?u:p,x=a>c?a>l?a:l:c>l?c:l,m=d>u?d>p?d:p:u>p?u:p,f=Rc(h,g,t,e,n),w=Rc(x,m,t,e,n);let _=i.prevZ,v=i.nextZ;for(;_&&_.z>=f&&v&&v.z<=w;){if(_.x>=h&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==r&&Os(a,d,c,u,l,p,_.x,_.y)&&Ke(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=h&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==r&&Os(a,d,c,u,l,p,v.x,v.y)&&Ke(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=f;){if(_.x>=h&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==r&&Os(a,d,c,u,l,p,_.x,_.y)&&Ke(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=w;){if(v.x>=h&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==r&&Os(a,d,c,u,l,p,v.x,v.y)&&Ke(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Ux(i,t,e){let n=i;do{const s=n.prev,o=n.next.next;!Hr(s,o)&&Dd(s,n,n.next,o)&&Po(s,o)&&Po(o,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(o.i/e|0),zo(n),zo(n.next),n=i=o),n=n.next}while(n!==i);return cs(n)}function Nx(i,t,e,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Xx(r,a)){let c=Ud(r,a);r=cs(r,r.next),c=cs(c,c.next),Co(r,t,e,n,s,o,0),Co(c,t,e,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function Ox(i,t,e,n){const s=[];let o,r,a,c,l;for(o=0,r=t.length;o<r;o++)a=t[o]*n,c=o<r-1?t[o+1]*n:i.length,l=Ld(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Wx(l));for(s.sort(Fx),o=0;o<s.length;o++)e=Bx(s[o],e);return e}function Fx(i,t){return i.x-t.x}function Bx(i,t){const e=kx(i,t);if(!e)return t;const n=Ud(e,i);return cs(n,n.next),cs(e,e.next)}function kx(i,t){let e=t,n=-1/0,s;const o=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const p=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=o&&p>n&&(n=p,s=e.x<e.next.x?e:e.next,p===o))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let d=1/0,u;e=s;do o>=e.x&&e.x>=c&&o!==e.x&&Os(r<l?o:n,r,c,l,r<l?n:o,r,e.x,e.y)&&(u=Math.abs(r-e.y)/(o-e.x),Po(e,i)&&(u<d||u===d&&(e.x>s.x||e.x===s.x&&Hx(s,e)))&&(s=e,d=u)),e=e.next;while(e!==a);return s}function Hx(i,t){return Ke(i.prev,i,t.prev)<0&&Ke(t.next,i,i.next)<0}function Gx(i,t,e,n){let s=i;do s.z===0&&(s.z=Rc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Vx(s)}function Vx(i){let t,e,n,s,o,r,a,c,l=1;do{for(e=i,i=null,o=null,r=0;e;){for(r++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;e=n}o.nextZ=null,l*=2}while(r>1);return i}function Rc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Wx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Os(i,t,e,n,s,o,r,a){return(s-r)*(t-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(n-a)}function Xx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Zx(i,t)&&(Po(i,t)&&Po(t,i)&&Yx(i,t)&&(Ke(i.prev,i,t.prev)||Ke(i,t.prev,t))||Hr(i,t)&&Ke(i.prev,i,i.next)>0&&Ke(t.prev,t,t.next)>0)}function Ke(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Hr(i,t){return i.x===t.x&&i.y===t.y}function Dd(i,t,e,n){const s=mr(Ke(i,t,e)),o=mr(Ke(i,t,n)),r=mr(Ke(e,n,i)),a=mr(Ke(e,n,t));return!!(s!==o&&r!==a||s===0&&pr(i,e,t)||o===0&&pr(i,n,t)||r===0&&pr(e,i,n)||a===0&&pr(e,t,n))}function pr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function mr(i){return i>0?1:i<0?-1:0}function Zx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Dd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Po(i,t){return Ke(i.prev,i,i.next)<0?Ke(i,t,i.next)>=0&&Ke(i,i.prev,t)>=0:Ke(i,t,i.prev)<0||Ke(i,i.next,t)<0}function Yx(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ud(i,t){const e=new Cc(i.i,i.x,i.y),n=new Cc(t.i,t.x,t.y),s=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function wh(i,t,e,n){const s=new Cc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function zo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Cc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function qx(i,t,e,n){let s=0;for(let o=t,r=e-n;o<e;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}class Li{static area(t){const e=t.length;let n=0;for(let s=e-1,o=0;o<e;s=o++)n+=t[s].x*t[o].y-t[o].x*t[s].y;return n*.5}static isClockWise(t){return Li.area(t)<0}static triangulateShape(t,e){const n=[],s=[],o=[];vh(t),_h(n,t);let r=t.length;e.forEach(vh);for(let c=0;c<e.length;c++)s.push(r),r+=e[c].length,_h(n,e[c]);const a=Ix.triangulate(n,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function vh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function _h(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Ln extends Ce{constructor(t=new un([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new re(s,3)),this.setAttribute("uv",new re(o,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,h=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:h-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const f=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:Kx;let _,v=!1,T,b,A,R;f&&(_=f.getSpacedPoints(d),v=!0,p=!1,T=f.computeFrenetFrames(d,!1),b=new X,A=new X,R=new X),p||(m=0,h=0,g=0,x=0);const S=a.extractPoints(l);let y=S.shape;const E=S.holes;if(!Li.isClockWise(y)){y=y.reverse();for(let W=0,it=E.length;W<it;W++){const D=E[W];Li.isClockWise(D)&&(E[W]=D.reverse())}}const F=Li.triangulateShape(y,E),I=y;for(let W=0,it=E.length;W<it;W++){const D=E[W];y=y.concat(D)}function O(W,it,D){return it||console.error("THREE.ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(it,D)}const N=y.length,Z=F.length;function V(W,it,D){let Et,pt,Pt;const St=W.x-it.x,Vt=W.y-it.y,zt=D.x-W.x,L=D.y-W.y,P=St*St+Vt*Vt,J=St*L-Vt*zt;if(Math.abs(J)>Number.EPSILON){const rt=Math.sqrt(P),gt=Math.sqrt(zt*zt+L*L),ct=it.x-Vt/rt,Dt=it.y+St/rt,bt=D.x-L/gt,kt=D.y+zt/gt,se=((bt-ct)*L-(kt-Dt)*zt)/(St*L-Vt*zt);Et=ct+St*se-W.x,pt=Dt+Vt*se-W.y;const It=Et*Et+pt*pt;if(It<=2)return new vt(Et,pt);Pt=Math.sqrt(It/2)}else{let rt=!1;St>Number.EPSILON?zt>Number.EPSILON&&(rt=!0):St<-Number.EPSILON?zt<-Number.EPSILON&&(rt=!0):Math.sign(Vt)===Math.sign(L)&&(rt=!0),rt?(Et=-Vt,pt=St,Pt=Math.sqrt(P)):(Et=St,pt=Vt,Pt=Math.sqrt(P/2))}return new vt(Et/Pt,pt/Pt)}const at=[];for(let W=0,it=I.length,D=it-1,Et=W+1;W<it;W++,D++,Et++)D===it&&(D=0),Et===it&&(Et=0),at[W]=V(I[W],I[D],I[Et]);const ft=[];let ot,xt=at.concat();for(let W=0,it=E.length;W<it;W++){const D=E[W];ot=[];for(let Et=0,pt=D.length,Pt=pt-1,St=Et+1;Et<pt;Et++,Pt++,St++)Pt===pt&&(Pt=0),St===pt&&(St=0),ot[Et]=V(D[Et],D[Pt],D[St]);ft.push(ot),xt=xt.concat(ot)}for(let W=0;W<m;W++){const it=W/m,D=h*Math.cos(it*Math.PI/2),Et=g*Math.sin(it*Math.PI/2)+x;for(let pt=0,Pt=I.length;pt<Pt;pt++){const St=O(I[pt],at[pt],Et);tt(St.x,St.y,-D)}for(let pt=0,Pt=E.length;pt<Pt;pt++){const St=E[pt];ot=ft[pt];for(let Vt=0,zt=St.length;Vt<zt;Vt++){const L=O(St[Vt],ot[Vt],Et);tt(L.x,L.y,-D)}}}const mt=g+x;for(let W=0;W<N;W++){const it=p?O(y[W],xt[W],mt):y[W];v?(A.copy(T.normals[0]).multiplyScalar(it.x),b.copy(T.binormals[0]).multiplyScalar(it.y),R.copy(_[0]).add(A).add(b),tt(R.x,R.y,R.z)):tt(it.x,it.y,0)}for(let W=1;W<=d;W++)for(let it=0;it<N;it++){const D=p?O(y[it],xt[it],mt):y[it];v?(A.copy(T.normals[W]).multiplyScalar(D.x),b.copy(T.binormals[W]).multiplyScalar(D.y),R.copy(_[W]).add(A).add(b),tt(R.x,R.y,R.z)):tt(D.x,D.y,u/d*W)}for(let W=m-1;W>=0;W--){const it=W/m,D=h*Math.cos(it*Math.PI/2),Et=g*Math.sin(it*Math.PI/2)+x;for(let pt=0,Pt=I.length;pt<Pt;pt++){const St=O(I[pt],at[pt],Et);tt(St.x,St.y,u+D)}for(let pt=0,Pt=E.length;pt<Pt;pt++){const St=E[pt];ot=ft[pt];for(let Vt=0,zt=St.length;Vt<zt;Vt++){const L=O(St[Vt],ot[Vt],Et);v?tt(L.x,L.y+_[d-1].y,_[d-1].x+D):tt(L.x,L.y,u+D)}}}K(),j();function K(){const W=s.length/3;if(p){let it=0,D=N*it;for(let Et=0;Et<Z;Et++){const pt=F[Et];ht(pt[2]+D,pt[1]+D,pt[0]+D)}it=d+m*2,D=N*it;for(let Et=0;Et<Z;Et++){const pt=F[Et];ht(pt[0]+D,pt[1]+D,pt[2]+D)}}else{for(let it=0;it<Z;it++){const D=F[it];ht(D[2],D[1],D[0])}for(let it=0;it<Z;it++){const D=F[it];ht(D[0]+N*d,D[1]+N*d,D[2]+N*d)}}n.addGroup(W,s.length/3-W,0)}function j(){const W=s.length/3;let it=0;st(I,it),it+=I.length;for(let D=0,Et=E.length;D<Et;D++){const pt=E[D];st(pt,it),it+=pt.length}n.addGroup(W,s.length/3-W,1)}function st(W,it){let D=W.length;for(;--D>=0;){const Et=D;let pt=D-1;pt<0&&(pt=W.length-1);for(let Pt=0,St=d+m*2;Pt<St;Pt++){const Vt=N*Pt,zt=N*(Pt+1),L=it+Et+Vt,P=it+pt+Vt,J=it+pt+zt,rt=it+Et+zt;yt(L,P,J,rt)}}}function tt(W,it,D){c.push(W),c.push(it),c.push(D)}function ht(W,it,D){dt(W),dt(it),dt(D);const Et=s.length/3,pt=w.generateTopUV(n,s,Et-3,Et-2,Et-1);At(pt[0]),At(pt[1]),At(pt[2])}function yt(W,it,D,Et){dt(W),dt(it),dt(Et),dt(it),dt(D),dt(Et);const pt=s.length/3,Pt=w.generateSideWallUV(n,s,pt-6,pt-3,pt-2,pt-1);At(Pt[0]),At(Pt[1]),At(Pt[3]),At(Pt[1]),At(Pt[2]),At(Pt[3])}function dt(W){s.push(c[W*3+0]),s.push(c[W*3+1]),s.push(c[W*3+2])}function At(W){o.push(W.x),o.push(W.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return $x(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Tc[s.type]().fromJSON(s)),new Ln(n,t.options)}}const Kx={generateTopUV:function(i,t,e,n,s){const o=t[e*3],r=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],d=t[s*3+1];return[new vt(o,r),new vt(a,c),new vt(l,d)]},generateSideWallUV:function(i,t,e,n,s,o){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],d=t[n*3+1],u=t[n*3+2],p=t[s*3],h=t[s*3+1],g=t[s*3+2],x=t[o*3],m=t[o*3+1],f=t[o*3+2];return Math.abs(a-d)<Math.abs(r-l)?[new vt(r,1-c),new vt(l,1-u),new vt(p,1-g),new vt(x,1-f)]:[new vt(a,1-c),new vt(d,1-u),new vt(h,1-g),new vt(m,1-f)]}};function $x(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const o=i[n];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class gi extends Ce{constructor(t=.5,e=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],d=[];let u=t;const p=(e-t)/s,h=new X,g=new vt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){const f=o+m/n*r;h.x=u*Math.cos(f),h.y=u*Math.sin(f),c.push(h.x,h.y,h.z),l.push(0,0,1),g.x=(h.x/e+1)/2,g.y=(h.y/e+1)/2,d.push(g.x,g.y)}u+=p}for(let x=0;x<s;x++){const m=x*(n+1);for(let f=0;f<n;f++){const w=f+m,_=w,v=w+n+1,T=w+n+2,b=w+1;a.push(_,v,b),a.push(v,T,b)}}this.setIndex(a),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gi(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Bi extends Ce{constructor(t=new un([new vt(0,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],o=[],r=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let d=0;d<t.length;d++)l(t[d]),this.addGroup(a,c,d),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new re(s,3)),this.setAttribute("normal",new re(o,3)),this.setAttribute("uv",new re(r,2));function l(d){const u=s.length/3,p=d.extractPoints(e);let h=p.shape;const g=p.holes;Li.isClockWise(h)===!1&&(h=h.reverse());for(let m=0,f=g.length;m<f;m++){const w=g[m];Li.isClockWise(w)===!0&&(g[m]=w.reverse())}const x=Li.triangulateShape(h,g);for(let m=0,f=g.length;m<f;m++){const w=g[m];h=h.concat(w)}for(let m=0,f=h.length;m<f;m++){const w=h[m];s.push(w.x,w.y,0),o.push(0,0,1),r.push(w.x,w.y)}for(let m=0,f=x.length;m<f;m++){const w=x[m],_=w[0]+u,v=w[1]+u,T=w[2]+u;n.push(_,v,T),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Jx(e,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const r=e[t.shapes[s]];n.push(r)}return new Bi(n,t.curveSegments)}}function Jx(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Be extends Ce{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const d=[],u=new X,p=new X,h=[],g=[],x=[],m=[];for(let f=0;f<=n;f++){const w=[],_=f/n;let v=0;f===0&&r===0?v=.5/e:f===n&&c===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){const b=T/e;u.x=-t*Math.cos(s+b*o)*Math.sin(r+_*a),u.y=t*Math.cos(r+_*a),u.z=t*Math.sin(s+b*o)*Math.sin(r+_*a),g.push(u.x,u.y,u.z),p.copy(u).normalize(),x.push(p.x,p.y,p.z),m.push(b+v,1-_),w.push(l++)}d.push(w)}for(let f=0;f<n;f++)for(let w=0;w<e;w++){const _=d[f][w+1],v=d[f][w],T=d[f+1][w],b=d[f+1][w+1];(f!==0||r>0)&&h.push(_,v,b),(f!==n-1||c<Math.PI)&&h.push(v,T,b)}this.setIndex(h),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(x,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Be(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Xn extends Ce{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],c=[],l=[],d=new X,u=new X,p=new X;for(let h=0;h<=n;h++)for(let g=0;g<=s;g++){const x=g/s*o,m=h/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),p.subVectors(u,d).normalize(),c.push(p.x,p.y,p.z),l.push(g/s),l.push(h/n)}for(let h=1;h<=n;h++)for(let g=1;g<=s;g++){const x=(s+1)*h+g-1,m=(s+1)*(h-1)+g-1,f=(s+1)*(h-1)+g,w=(s+1)*h+g;r.push(x,m,w),r.push(m,f,w)}this.setIndex(r),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class H extends Qs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ad,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const Mh={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class jx{constructor(t,e,n){const s=this;let o=!1,r=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(d){a++,o===!1&&s.onStart!==void 0&&s.onStart(d,r,a),o=!0},this.itemEnd=function(d){r++,s.onProgress!==void 0&&s.onProgress(d,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,u){return l.push(d,u),this},this.removeHandler=function(d){const u=l.indexOf(d);return u!==-1&&l.splice(u,2),this},this.getHandler=function(d){for(let u=0,p=l.length;u<p;u+=2){const h=l[u],g=l[u+1];if(h.global&&(h.lastIndex=0),h.test(d))return g}return null}}}const Qx=new jx;class Qc{constructor(t){this.manager=t!==void 0?t:Qx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,o){n.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Qc.DEFAULT_MATERIAL_NAME="__DEFAULT";class t1 extends Qc{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=Mh.get(t);if(r!==void 0)return o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0),r;const a=Ro("img");function c(){d(),Mh.add(t,this),e&&e(this),o.manager.itemEnd(t)}function l(u){d(),s&&s(u),o.manager.itemError(t),o.manager.itemEnd(t)}function d(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(t),a.src=t,a}}class e1 extends Qc{constructor(t){super(t)}load(t,e,n,s){const o=new fn,r=new t1(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},n,s),o}}class tl extends $e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new le(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Nd extends tl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new le(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ba=new Ie,yh=new X,Sh=new X;class Od{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qc,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;yh.setFromMatrixPosition(t.matrixWorld),e.position.copy(yh),Sh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Sh),e.updateMatrixWorld(),ba.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ba),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ba)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const bh=new Ie,fo=new X,Ea=new X;class n1 extends Od{constructor(){super(new An(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new vt(4,2),this._viewportCount=6,this._viewports=[new Fe(2,1,1,1),new Fe(0,1,1,1),new Fe(3,1,1,1),new Fe(1,1,1,1),new Fe(3,0,1,1),new Fe(1,0,1,1)],this._cubeDirections=[new X(1,0,0),new X(-1,0,0),new X(0,0,1),new X(0,0,-1),new X(0,1,0),new X(0,-1,0)],this._cubeUps=[new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,0,1),new X(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),fo.setFromMatrixPosition(t.matrixWorld),n.position.copy(fo),Ea.copy(n.position),Ea.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ea),n.updateMatrixWorld(),s.makeTranslation(-fo.x,-fo.y,-fo.z),bh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bh)}}class Ir extends tl{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new n1}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class i1 extends Od{constructor(){super(new _d(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Fd extends tl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new i1}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class s1{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Eh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Eh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Eh(){return performance.now()}const Th=new Ie;class el{constructor(t,e,n=0,s=1/0){this.ray=new ud(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Yc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Th.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Th),this}intersectObject(t,e=!0,n=[]){return Pc(t,this,n,e),n.sort(Ah),n}intersectObjects(t,e=!0,n=[]){for(let s=0,o=t.length;s<o;s++)Pc(t[s],this,n,e);return n.sort(Ah),n}}function Ah(i,t){return i.distance-t.distance}function Pc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const o=i.children;for(let r=0,a=o.length;r<a;r++)Pc(o[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fc);const Bd=15.8905,nl=49.0945,Lr=6378137,Io=Math.PI/180,kd=Math.cos(nl*Io);function Ge(i,t){const e=(i-Bd)*Io*Lr*kd,n=-(t-nl)*Io*Lr;return{x:e,z:n}}function Hd(i,t){const e=Bd+i/(Io*Lr*kd),n=nl-t/(Io*Lr);return{lon:e,lat:n}}function gr(i){let t=1/0,e=-1/0,n=1/0,s=-1/0,o=0,r=0;for(const c of i)c.x<t&&(t=c.x),c.x>e&&(e=c.x),c.z<n&&(n=c.z),c.z>s&&(s=c.z),o+=c.x,r+=c.z;const a=i.length||1;return{minX:t,maxX:e,minZ:n,maxZ:s,width:e-t,depth:s-n,centerX:o/a,centerZ:r/a}}function Rh(i){if(!i||i.length<3)return{centerX:0,centerZ:0,length:10,thickness:10,angle:0};let t=1/0,e=null;for(let n=0;n<i.length;n++){const s=i[n],o=i[(n+1)%i.length],r=o.x-s.x,a=o.z-s.z,c=Math.hypot(r,a);if(c<.2)continue;const l=r/c,d=a/c,u=-d,p=l;let h=1/0,g=-1/0,x=1/0,m=-1/0;for(const v of i){const T=v.x*l+v.z*d,b=v.x*u+v.z*p;T<h&&(h=T),T>g&&(g=T),b<x&&(x=b),b>m&&(m=b)}const f=g-h,w=m-x,_=f*w;if(_<t){t=_;const v=(h+g)/2,T=(x+m)/2,b=v*l+T*u,A=v*d+T*p,R=f>=w,S=R?f:w,y=R?w:f,E=R?l:u,F=Math.atan2(-(R?d:p),E);e={centerX:b,centerZ:A,length:S,thickness:y,angle:F}}}return e||{centerX:0,centerZ:0,length:10,thickness:10,angle:0}}const Fn=new Map;function o1(i="house"){const t=`facade:${i}`;if(Fn.has(t))return Fn.get(t);const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d"),s={house:{wall:"#f8f6f0",trim:"#ffffff",window:"#334155",glass:"#64748b",plinth:"#a8a29e"},historic:{wall:"#faf5e8",trim:"#ffffff",window:"#451a03",glass:"#475569",plinth:"#78716c"},commercial:{wall:"#f5f5f4",trim:"#ffffff",window:"#0f172a",glass:"#38bdf8",plinth:"#475569"},apartments:{wall:"#f1f5f9",trim:"#ffffff",window:"#1e293b",glass:"#475569",plinth:"#64748b"},industrial:{wall:"#cbd5e1",trim:"#e2e8f0",window:"#1e293b",glass:"#334155",plinth:"#475569"},garage:{wall:"#e7e5e4",trim:"#f5f5f4",window:"#292524",glass:"#57534e",plinth:"#78716c"},hotel_opera:{wall:"#d5cebc",trim:"#f8fafc",window:"#1e293b",glass:"#4b6178",plinth:"#bfb7a3"},radnice:{wall:"#d6d0c4",trim:"#efe9da",window:"#1e293b",glass:"#3b4e63",plinth:"#a8a29e"}},o=s[i]||s.house;n.fillStyle=o.wall,n.fillRect(0,0,256,256);for(let a=0;a<900;a++){const c=a*73%256,l=a*137%256;n.fillStyle=a%2===0?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.04)",n.fillRect(c,l,3,3)}if(i==="industrial"){n.fillStyle="rgba(0,0,0,0.08)";for(let a=0;a<256;a+=16)n.fillRect(a,0,2,256);n.fillStyle=o.glass,n.fillRect(16,40,224,48),n.strokeStyle=o.trim,n.lineWidth=4,n.strokeRect(16,40,224,48)}else if(i==="garage"){n.fillStyle="#64748b",n.fillRect(42,70,172,168),n.strokeStyle=o.trim,n.lineWidth=5,n.strokeRect(42,70,172,168),n.fillStyle="rgba(0,0,0,0.18)";for(let a=90;a<230;a+=18)n.fillRect(46,a,164,3)}else if(i==="hotel_opera"){n.fillStyle="rgba(0,0,0,0.08)";for(let d=0;d<256;d+=64)n.fillRect(d,0,2,256);n.fillStyle=o.plinth,n.fillRect(0,232,256,24),n.fillStyle="rgba(0,0,0,0.1)",n.fillRect(0,230,256,3);const a=58,c=114;n.fillStyle=o.trim,n.fillRect(0,a-6,256,c+12);const l=n.createLinearGradient(0,a,0,a+c);l.addColorStop(0,o.glass),l.addColorStop(1,o.window),n.fillStyle=l,n.fillRect(0,a,256,c),n.fillStyle=o.trim;for(let d=0;d<256;d+=64)n.fillRect(d-3,a,6,c),n.fillRect(d+30,a,3,c);n.fillStyle="#9ca3af",n.fillRect(0,a+c+6,256,6)}else if(i==="radnice"){n.fillStyle=o.plinth,n.fillRect(0,224,256,32),n.fillStyle="rgba(0,0,0,0.08)",n.fillRect(0,222,256,3);for(const a of[26,98,170]){n.fillStyle=o.trim,n.fillRect(a-5,42,66,132),n.fillStyle="#8b5e34",n.fillRect(a-2,45,60,126);const c=n.createLinearGradient(a,48,a+54,168);c.addColorStop(0,o.glass),c.addColorStop(1,o.window),n.fillStyle=c,n.fillRect(a+2,48,52,120),n.fillStyle=o.trim,n.fillRect(a+26,48,4,120),n.fillRect(a+2,102,52,4)}n.fillStyle="#1d4ed8",n.fillRect(96,188,64,26),n.strokeStyle="#f8fafc",n.lineWidth=2,n.strokeRect(96,188,64,26)}else{n.fillStyle=o.plinth,n.fillRect(0,238,256,18);const a=i==="apartments"?68:54,c=i==="historic"?112:96,l=i==="historic"?58:68;for(const d of[34,152]){n.fillStyle=o.trim,n.fillRect(d-6,l-6,a+12,c+12);const u=n.createLinearGradient(d,l,d+a,l+c);u.addColorStop(0,o.glass),u.addColorStop(1,o.window),n.fillStyle=u,n.fillRect(d,l,a,c),n.fillStyle=o.trim,n.fillRect(d+a/2-2,l,4,c),n.fillRect(d,l+c*.45,a,4),n.fillStyle=o.plinth,n.fillRect(d-8,l+c+4,a+16,7)}}const r=new Oe(e);return r.wrapS=Je,r.wrapT=Je,r.colorSpace=pe,r.repeat.set(1/6,1/3.2),Fn.set(t,r),r}function ki(i="tile"){const t=`roof:${i}`;if(Fn.has(t))return Fn.get(t);const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d");if(i==="flat"){n.fillStyle="#64748b",n.fillRect(0,0,256,256);for(let o=0;o<1200;o++)n.fillStyle=o%2===0?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.07)",n.fillRect(o*59%256,o*97%256,3,3)}else{n.fillStyle="#c86042",n.fillRect(0,0,256,256);const o=20,r=24;for(let a=0;a*o<256;a++){const c=a*o,l=a%2*(r/2);for(let d=-1;d*r<256+r;d++){const u=d*r+l,p=(a*31+d*17&7)-3;n.fillStyle=p>0?`rgba(255,245,230,${p*.025})`:`rgba(30,10,5,${-p*.03})`,n.fillRect(u,c,r-2,o-2),n.fillStyle="rgba(20,8,4,0.28)",n.fillRect(u+r-2,c,2,o)}n.fillStyle="rgba(20,8,4,0.34)",n.fillRect(0,c+o-2,256,2)}}const s=new Oe(e);return s.wrapS=Je,s.wrapT=Je,s.colorSpace=pe,s.anisotropy=4,s.repeat.set(1/3.2,1/3.2),Fn.set(t,s),s}function r1(i="asphalt_plain"){const t=`road:${i}`;if(Fn.has(t))return Fn.get(t);const e=document.createElement("canvas");e.width=256,e.height=512;const n=e.getContext("2d");if(i==="footway"){n.fillStyle="#a3a8ae",n.fillRect(0,0,256,512);for(let o=0;o<1600;o++)n.fillStyle=o%2===0?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.06)",n.fillRect(o*73%256,o*139%512,3,3);n.fillStyle="rgba(40,48,58,0.22)";for(let o=0;o<512;o+=32)n.fillRect(0,o,256,2);n.fillRect(0,0,8,512),n.fillRect(248,0,8,512)}else if(i==="track"){n.fillStyle="#8b5e3c",n.fillRect(0,0,256,512);for(let o=0;o<2e3;o++)n.fillStyle=o%2===0?"rgba(255,235,205,0.07)":"rgba(30,18,8,0.12)",n.fillRect(o*67%256,o*113%512,4,4)}else{n.fillStyle=i==="asphalt_marked"?"#3d444e":"#4a525e",n.fillRect(0,0,256,512);for(let o=0;o<3200;o++)n.fillStyle=o%2===0?"rgba(255,255,255,0.045)":"rgba(10,14,20,0.09)",n.fillRect(o*53%256,o*197%512,2,2);n.fillStyle="rgba(15,20,28,0.12)",n.fillRect(46,0,44,512),n.fillRect(166,0,44,512),n.fillStyle="#7b838e",n.fillRect(0,0,8,512),n.fillRect(248,0,8,512),i==="asphalt_marked"&&(n.fillStyle="rgba(241,245,249,0.75)",n.fillRect(14,0,5,512),n.fillRect(237,0,5,512),n.fillStyle="rgba(248,250,252,0.86)",n.fillRect(124,32,8,192),n.fillRect(124,288,8,192))}const s=new Oe(e);return s.wrapS=Ci,s.wrapT=Je,s.colorSpace=pe,s.anisotropy=4,s.repeat.set(1,1/12),Fn.set(t,s),s}function a1(){const i="terrain:grass";if(Fn.has(i))return Fn.get(i);const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");e.fillStyle="#e5ead8",e.fillRect(0,0,512,512);for(let s=0;s<6500;s++){const o=s*89%512,r=s*151%512;e.fillStyle=s%3===0?"rgba(255,255,255,0.08)":"rgba(45,65,30,0.07)",e.fillRect(o,r,4,4)}const n=new Oe(t);return n.wrapS=Je,n.wrapT=Je,n.colorSpace=pe,n.anisotropy=4,n.repeat.set(360,360),Fn.set(i,n),n}function zc(i,t,e,n){const s=document.createElement("canvas");s.width=512,s.height=96;const o=s.getContext("2d");o.font="bold 34px system-ui, -apple-system, sans-serif";const r=o.measureText(i),c=Math.min(490,Math.max(140,r.width+28*2)),l=(512-c)/2;o.fillStyle="rgba(15, 23, 42, 0.82)",Ch(o,l,14,c,64,16),o.fill(),o.strokeStyle="rgba(253, 230, 138, 0.75)",o.lineWidth=3,Ch(o,l,14,c,64,16),o.stroke(),o.fillStyle="#f8fafc",o.textAlign="center",o.textBaseline="middle",o.fillText(i,256,47,460);const d=new Oe(s);d.colorSpace=pe;const u=new Ad({map:d,transparent:!0,depthWrite:!1}),p=new gx(u);return p.position.set(t,e,n),p.scale.set(18,3.4,1),p}function Ch(i,t,e,n,s,o){i.beginPath(),i.moveTo(t+o,e),i.lineTo(t+n-o,e),i.quadraticCurveTo(t+n,e,t+n,e+o),i.lineTo(t+n,e+s-o),i.quadraticCurveTo(t+n,e+s,t+n-o,e+s),i.lineTo(t+o,e+s),i.quadraticCurveTo(t,e+s,t,e+s-o),i.lineTo(t,e+o),i.quadraticCurveTo(t,e,t+o,e),i.closePath()}const Ph=Ge(15.88279,49.10027);class c1{constructor(){this.enabled=!0,this.grid=null,this.mesh=null,this.meshSize=0,this.meshSegments=0,this.meshHeights=null,this.bridges=[],this.waterways=[],this.moatZones=[]}setMoatZones(t){this.moatZones=t||[],this.updateGeometry()}getMoatCarve(t,e){if(!this.moatZones.length)return 0;let n=0;for(let s=0;s<this.moatZones.length;s++){const o=this.moatZones[s];if(t<o.minX||t>o.maxX||e<o.minZ||e>o.maxZ)continue;let r=!1;const a=o.pts;for(let h=0,g=a.length-1;h<a.length;g=h++){const x=a[h].x,m=a[h].z,f=a[g].x,w=a[g].z;m>e!=w>e&&t<(f-x)*(e-m)/(w-m+1e-9)+x&&(r=!r)}if(!r)continue;let c=1/0;for(let h=0;h<a.length;h++){const g=a[h],x=a[(h+1)%a.length],m=x.x-g.x,f=x.z-g.z,w=m*m+f*f,_=w>1e-6?Math.max(0,Math.min(1,((t-g.x)*m+(e-g.z)*f)/w)):0,v=g.x+_*m,T=g.z+_*f,b=(t-v)*(t-v)+(e-T)*(e-T);b<c&&(c=b)}const l=Math.sqrt(c),d=Math.min(1,l/o.rampWidth),p=d*d*(3-2*d)*o.depth;p>n&&(n=p)}return n}setWaterways(t){this.waterways=t||[],this.updateGeometry()}getWaterwayCarve(t,e){if(!this.waterways.length)return{depth:0,bankT:0};let n=0,s=0;for(let o=0;o<this.waterways.length;o++){const r=this.waterways[o];if(t<r.minX||t>r.maxX||e<r.minZ||e>r.maxZ)continue;let a=1/0;for(let l=0;l<r.segs.length;l++){const d=r.segs[l],u=t-d.ax,p=e-d.az,h=Math.max(0,Math.min(1,(u*d.dx+p*d.dz)/d.lenSq)),g=d.ax+h*d.dx,x=d.az+h*d.dz,m=(t-g)*(t-g)+(e-x)*(e-x);m<a&&(a=m)}const c=r.halfWidth+r.bankWidth;if(a<c*c){const l=Math.sqrt(a);let d=0;if(l<=r.halfWidth)d=1;else{const p=(l-r.halfWidth)/r.bankWidth;d=1-p*p*(3-2*p)}const u=d*r.depth;u>n&&(n=u),d>s&&(s=d)}}return{depth:n,bankT:s}}addBridgeSurface({ax:t,az:e,bx:n,bz:s,halfWidth:o,getHeightAtT:r}){const a=n-t,c=s-e,l=a*a+c*c;l<1e-4||this.bridges.push({ax:t,az:e,bx:n,bz:s,dx:a,dz:c,lenSq:l,len:Math.sqrt(l),halfWidth:o,getHeightAtT:r})}async loadOptionalDem(t="terrain.json"){const e=[t,"/"+t.replace(/^\/+/,""),"game/dist/"+t.replace(/^\/+/,""),"/game/dist/"+t.replace(/^\/+/,"")];for(const n of e)try{const s=await fetch(n);if(!s.ok)continue;const o=await s.json();if(!o||!Array.isArray(o.heights)||!o.cols||!o.rows)continue;const r=o.baseElevation??0,a=new Float32Array(o.heights.length);for(let c=0;c<o.heights.length;c++)a[c]=o.heights[c]-r;return this.grid={minX:o.minX,maxX:o.maxX,minZ:o.minZ,maxZ:o.maxZ,cols:o.cols,rows:o.rows,heights:a},!0}catch{}return!1}getHeight(t,e){if(!this.enabled)return 0;let n;if(this.grid)n=this.sampleGrid(t,e);else{const s=Math.abs((t-100)*.65+(e-40)*.76),o=Math.min(26,Math.pow(s/260,1.45)*9.5),r=Math.sin(t*.0032)*Math.cos(e*.0028)*3.8+Math.sin((t+e)*.0065)*1.4,a=Math.hypot(t,e),c=Math.min(1,Math.max(.15,(a-120)/350)),l=(t-Ph.x)**2+(e-Ph.z)**2,d=11*Math.exp(-l/200);n=(o+r)*c+d}return this.waterways.length&&(n-=this.getWaterwayCarve(t,e).depth),this.moatZones.length&&(n-=this.getMoatCarve(t,e)),n}sampleGrid(t,e){const n=this.grid,s=Math.max(0,Math.min(1,(t-n.minX)/(n.maxX-n.minX))),o=Math.max(0,Math.min(1,(e-n.minZ)/(n.maxZ-n.minZ))),r=s*(n.cols-1),a=o*(n.rows-1),c=Math.floor(r),l=Math.floor(a),d=Math.min(n.cols-1,c+1),u=Math.min(n.rows-1,l+1),p=r-c,h=a-l,g=n.heights[l*n.cols+c],x=n.heights[l*n.cols+d],m=n.heights[u*n.cols+c],f=n.heights[u*n.cols+d],w=g*(1-p)+x*p,_=m*(1-p)+f*p;return w*(1-h)+_*h}_mapAxis(t,e){const n=Math.abs(t);return Math.sign(t)*(.18*n+.82*n*n)*e}_unmapAxis(t,e){const n=Math.min(1,Math.abs(t)/e),s=(-.18+Math.sqrt(.18*.18+4*.82*n))/(2*.82);return Math.sign(t)*s}createMesh(t=3600,e=128){const n=new je(t,t,e,e);n.rotateX(-Math.PI/2);const s=t*.5,o=n.attributes.position,r=e+1;for(let c=0;c<=e;c++){const l=c/e*2-1,d=this._mapAxis(l,s);for(let u=0;u<=e;u++){const p=u/e*2-1,h=this._mapAxis(p,s),g=c*r+u;o.setX(g,h),o.setZ(g,d)}}this.geometry=n,this.meshSize=t,this.meshSegments=e,this.meshHeights=new Float32Array((e+1)*(e+1)),this.updateGeometry();const a=new H({map:a1(),vertexColors:!0,roughness:.94,metalness:.01});return this.mesh=new M(n,a),this.mesh.receiveShadow=!0,this.mesh}getSurfaceHeight(t,e,n=null){if(!this.enabled)return 0;let s;if(!this.meshHeights||!this.meshSegments||!this.meshSize)s=this.getHeight(t,e);else{const o=this.meshSize*.5,r=this.meshSegments;if(Math.abs(t)>=o||Math.abs(e)>=o)s=this.getHeight(t,e);else{const a=(this._unmapAxis(t,o)+1)*.5*r,c=(this._unmapAxis(e,o)+1)*.5*r,l=Math.min(r-1,Math.max(0,Math.floor(a))),d=Math.min(r-1,Math.max(0,Math.floor(c))),u=a-l,p=c-d,h=r+1,g=this.meshHeights[d*h+l],x=this.meshHeights[d*h+(l+1)],m=this.meshHeights[(d+1)*h+l],f=this.meshHeights[(d+1)*h+(l+1)];u+p<=1?s=g+u*(x-g)+p*(m-g):s=f+(1-u)*(m-f)+(1-p)*(x-f)}}for(let o=0;o<this.bridges.length;o++){const r=this.bridges[o],a=t-r.ax,c=e-r.az,l=(a*r.dx+c*r.dz)/r.lenSq;if(l>=-.02&&l<=1.02&&Math.abs(a*-r.dz+c*r.dx)/r.len<=r.halfWidth){const u=r.getHeightAtT(Math.max(0,Math.min(1,l)));u>s&&(n===null||n>=u-1.4)&&(s=u)}}return s}updateGeometry(){if(!this.geometry)return;const t=this.geometry.attributes.position,e=new Float32Array(t.count*3),n=new le;for(let s=0;s<t.count;s++){const o=t.getX(s),r=t.getZ(s),a=this.getHeight(o,r);t.setY(s,a),this.meshHeights&&(this.meshHeights[s]=a);const c=Math.max(0,Math.min(1,a/75));let l=.32+c*.14,d=.48+c*.1,u=.26+c*.08;const p=o>=-285&&o<=205&&r>=50&&r<=490;if(p?n.setHex(1409085):n.setRGB(l,d,u),this.moatZones.length){const h=this.getMoatCarve(o,r);if(h>.25){const g=Math.min(1,h/3.4);n.lerp(new le(1988130),g)}}if(this.waterways.length){const h=this.getWaterwayCarve(o,r).bankT;if(h>(p?.55:.05)){const x=p?(h-.55)/.45:h;n.lerp(new le(p?1467700:6050630),x)}}e[s*3]=n.r,e[s*3+1]=n.g,e[s*3+2]=n.b}this.geometry.setAttribute("color",new ln(e,3)),t.needsUpdate=!0,this.geometry.computeVertexNormals()}}function zs(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,c=new Ce;let l=0;for(let d=0;d<i.length;++d){const u=i[d];let p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const h in u.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;o[h]===void 0&&(o[h]=[]),o[h].push(u.attributes[h]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const h in u.morphAttributes){if(!s.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;r[h]===void 0&&(r[h]=[]),r[h].push(u.morphAttributes[h])}if(t){let h;if(e)h=u.index.count;else if(u.attributes.position!==void 0)h=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,h,d),l+=h}}if(e){let d=0;const u=[];for(let p=0;p<i.length;++p){const h=i[p].index;for(let g=0;g<h.count;++g)u.push(h.getX(g)+d);d+=i[p].attributes.position.count}c.setIndex(u)}for(const d in o){const u=zh(o[d]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,u)}for(const d in r){const u=r[d][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let p=0;p<u;++p){const h=[];for(let x=0;x<r[d].length;++x)h.push(r[d][x][p]);const g=zh(h);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(g)}}return c}function zh(i){let t,e,n,s=-1,o=0;for(let l=0;l<i.length;++l){const d=i[l];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=d.itemSize),e!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=d.count*e}const r=new t(o),a=new ln(r,e,n);let c=0;for(let l=0;l<i.length;++l){const d=i[l];if(d.isInterleavedBufferAttribute){const u=c/e;for(let p=0,h=d.count;p<h;p++)for(let g=0;g<e;g++){const x=d.getComponent(p,g);a.setComponent(p+u,g,x)}}else r.set(d.array,c);c+=d.count*e}return s!==void 0&&(a.gpuType=s),a}class Gd{constructor(t=25){this.cellSize=t,this.cells=new Map,this.colliders=[]}clear(){this.cells.clear(),this.colliders=[]}addBuilding(t){const e=this.colliders.length;this.colliders.push(t);const n=Math.floor(t.minX/this.cellSize),s=Math.floor(t.maxX/this.cellSize),o=Math.floor(t.minZ/this.cellSize),r=Math.floor(t.maxZ/this.cellSize);for(let a=n;a<=s;a++)for(let c=o;c<=r;c++){const l=`${a},${c}`;let d=this.cells.get(l);d||(d=[],this.cells.set(l,d)),d.push(e)}}queryCircle(t,e,n){const s=Math.floor((t-n)/this.cellSize),o=Math.floor((t+n)/this.cellSize),r=Math.floor((e-n)/this.cellSize),a=Math.floor((e+n)/this.cellSize),c=new Set,l=[];for(let d=s;d<=o;d++)for(let u=r;u<=a;u++){const p=this.cells.get(`${d},${u}`);if(p)for(const h of p)c.has(h)||(c.add(h),l.push(this.colliders[h]))}return l}getRoofHeightAt(t,e){let n=-1/0;const s=this.queryCircle(t,e,.5);for(const o of s)o.roofY===void 0||o.skipRoofBox||t<o.minX||t>o.maxX||e<o.minZ||e>o.maxZ||(o.points&&o.points.length>=3?Ic(t,e,o.points)&&o.roofY>n&&(n=o.roofY):o.roofY>n&&(n=o.roofY));return n}resolveCircle(t,e,n,s=null){let o=t,r=e,a=!1,c=0,l=0;for(let d=0;d<3;d++){let u=!1;const p=this.queryCircle(o,r,n+1.5);for(const h of p)if(!(s!==null&&h.roofY!==void 0&&s>=h.roofY-.6)&&!(o+n<h.minX||o-n>h.maxX||r+n<h.minZ||r-n>h.maxZ))if(h.points&&h.points.length>=3){const g=l1(o,r,n,h.points);g&&(o+=g.dx,r+=g.dz,a=!0,u=!0,c=g.nx,l=g.nz)}else{const g=Math.max(h.minX,Math.min(o,h.maxX)),x=Math.max(h.minZ,Math.min(r,h.maxZ)),m=o-g,f=r-x,w=m*m+f*f;if(w<n*n){const _=Math.sqrt(w)||1e-4,v=n-_,T=m/_,b=f/_;o+=T*v,r+=b*v,a=!0,u=!0,c=T,l=b}}if(!u)break}return{x:o,z:r,collided:a,normalX:c,normalZ:l}}}function Ic(i,t,e){let n=!1;for(let s=0,o=e.length-1;s<e.length;o=s++){const r=e[s].x,a=e[s].z,c=e[o].x,l=e[o].z;a>t!=l>t&&i<(c-r)*(t-a)/(l-a+1e-9)+r&&(n=!n)}return n}function l1(i,t,e,n){let s=1/0,o=i,r=t,a=0,c=0,l=1,d=0;for(let m=0;m<n.length;m++){const f=n[m],w=n[(m+1)%n.length],_=w.x-f.x,v=w.z-f.z,T=_*_+v*v;if(T<1e-8)continue;const b=Math.max(0,Math.min(1,((i-f.x)*_+(t-f.z)*v)/T)),A=f.x+b*_,R=f.z+b*v,S=i-A,y=t-R,E=S*S+y*y;E<s&&(s=E,o=A,r=R,a=f.x,c=f.z,l=w.x,d=w.z)}const u=Ic(i,t,n);if(!u&&s>=e*e)return null;const p=Math.sqrt(s);let h,g;if(p>1e-5)h=(i-o)/p,g=(t-r)/p,u&&(h=-h,g=-g);else{const m=l-a,f=d-c,w=Math.hypot(m,f)||1;h=-f/w,g=m/w,Ic(i+h*.05,t+g*.05,n)&&(h=-h,g=-g)}if(u){const m=e+p;return{dx:h*m,dz:g*m,nx:h,nz:g}}const x=e-p;return{dx:h*x,dz:g*x,nx:h,nz:g}}const vi={namesti:{label:"Náměstí Míru",lon:15.8929,lat:49.09445},zamek:{label:"Zámek Jaroměřice nad Rokytnou",lon:15.89195,lat:49.09338},kostel:{label:"Kostel sv. Markéty",lon:15.891,lat:49.0939},radnice:{label:"Radnice",lon:15.8932,lat:49.094},ebott:{label:"Hora Ebott",lon:15.88279,lat:49.10027},bonov:{label:"Boňov",lon:15.9186,lat:49.1178},ohrazenice:{label:"Ohrazenice",lon:15.8911,lat:49.0557},popovice:{label:"Popovice",lon:15.8603,lat:49.0978},prilozany:{label:"Příložany",lon:15.9295,lat:49.102},ratiborice:{label:"Ratibořice",lon:15.9079,lat:49.1326},vacenovice:{label:"Vacenovice",lon:15.8682,lat:49.1225},blatnice:{label:"Blatnice",lon:15.87025,lat:49.06941},bohusice:{label:"Bohušice",lon:15.85232,lat:49.08532},lesunky:{label:"Lesůňky",lon:15.84157,lat:49.10775},lukov:{label:"Lukov",lon:15.832,lat:49.073},pristpo:{label:"Příštpo",lon:15.938,lat:49.072}};function h1(i,t,e){const n=((t==null?void 0:t.name)||"").toLowerCase();if(i==="way/92440227"||(t==null?void 0:t.historic)==="castle"||n.includes("zámek"))return"zamek";if(i==="way/92440224"||(t==null?void 0:t.building)==="church"||n.includes("markét"))return"kostel";if(i==="way/322209817"||(t==null?void 0:t.building)==="chapel"&&n.includes("vít"))return"kaple_ohrazenice";if(i==="way/358380911"||(t==null?void 0:t.building)==="school"&&n.includes("březin"))return"zs_breziny";if(i==="way/113942423")return"hotel_opera";if(i==="way/358381165")return"od_rokyta";if(i==="way/127708726"||n.includes("radnice"))return"radnice";if(i==="way/358381087"||(t==null?void 0:t.building)==="chapel"&&n.includes("kateřin"))return"kaple_katerina";if(i==="way/380109231"||(t==null?void 0:t.building)==="chapel"&&n.includes("antonín"))return"kaple_popovice";if(i==="way/380110467")return"kaple_prilozany";if(i==="way/358380946")return"kaple_josef";if(i==="way/358382939")return"stara_zbrojnice";if(i==="way/831217442"||(t==null?void 0:t.amenity)==="fire_station"||n.includes("hasiči"))return"nova_zbrojnice";if(i==="way/379154516"||(t==null?void 0:t.amenity)==="bus_station"||n.includes("autobusové nádraží"))return"autobusove_nadrazi";const s=Ge(15.8825,49.0985);return(t==null?void 0:t.railway)==="station"||n.includes("nádraží")||Math.hypot(e.x-s.x,e.z-s.z)<35?"nadrazi":null}function d1(i,t,e,n=null,s=null){const o=new jt,r=i==="zamek"?125.87:n&&["nova_zbrojnice","stara_zbrojnice","autobusove_nadrazi","hotel_opera","od_rokyta","k_raji_405","radnice"].includes(i)?n.centerX:t.centerX,a=i==="zamek"?85.97:n&&["nova_zbrojnice","stara_zbrojnice","autobusove_nadrazi","hotel_opera","od_rokyta","k_raji_405","radnice"].includes(i)?n.centerZ:t.centerZ;if(o.position.set(r,e,a),i==="zamek"?u1(o,t,r,a,e,s):i==="kostel"?f1(o,t):i==="radnice"||(i==="stara_zbrojnice"?M1(o,t,n):i==="nova_zbrojnice"?y1(o,t,n):i==="nadrazi"?p1(o,t):i==="autobusove_nadrazi"?_1(o,t,n):i==="kaple_ohrazenice"?m1(o,t):i==="zs_breziny"?g1(o,t):i==="kaple_katerina"?x1(o,t):i==="kaple_popovice"?w1(o,t):i==="kaple_prilozany"?v1(o,t):i==="kaple_josef"?T1(o,t):i==="hotel_opera"?S1(o,t,n):i==="od_rokyta"?b1(o,t,n):i==="zdravotni_stredisko"?E1(o,t):i==="k_raji_405"&&A1(o,t,n)),i!=="zamek"&&n){const c=new H({color:9142642,roughness:.9}),l=5.4,d=new U(n.length*.92,l,n.width*.92),u=new M(d,c);u.position.set(0,-l/2+.15,0),u.rotation.y=-n.angle,o.add(u)}return o.traverse(c=>{c.isMesh&&(c.castShadow=!0,c.receiveShadow=!0)}),o}function u1(i,t,e=125.87,n=85.97,s=0,o=null){i.rotation.y=-.2888;const a=Math.max(66,Math.min(92,t.width*.94)),c=Math.max(46,Math.min(72,t.depth*.92)),l=(xt,mt,K,j,st)=>{if(!o)return;const tt=Math.cos(-.2888),ht=Math.sin(-.2888),yt=K*.5,dt=j*.5,At=[[-yt,-dt],[yt,-dt],[yt,dt],[-yt,dt]].map(([D,Et])=>{const pt=xt+D,Pt=mt+Et;return{x:e+pt*tt+Pt*ht,z:n-pt*ht+Pt*tt}}),W=At.map(D=>D.x),it=At.map(D=>D.z);o.addBuilding({minX:Math.min(...W),maxX:Math.max(...W),minZ:Math.min(...it),maxZ:Math.max(...it),roofY:s+st,points:At})},d=new H({color:16043883,roughness:.76}),u=new H({color:14264120,roughness:.78}),p=new H({color:16710119,roughness:.68}),h=new H({map:ki("tile"),color:12730636,roughness:.65}),g=new H({color:1976635,roughness:.3,metalness:.2}),x=new H({color:4531993,roughness:.75}),m={wallMat:d,ochreDarkMat:u,trimMat:p,roofMat:h,winMat:g,shutterMat:x,addZamekCollider:l},f=15.2,w=12.5;xr(i,0,0,a,w,f,4.6,!0,m,{longBays:11,endBays:3});const v=16.5,T=w+3.2,b=f+2.4,A=new M(new U(v,b,T),d);A.position.set(0,b/2,0),i.add(A);const R=new M(new U(v+.4,7.4,T+.4),u);R.position.set(0,-1.5,0),i.add(R);for(const xt of[1.6,5.2,10,14.5,b]){const mt=new M(new U(v+.5,.5,T+.5),p);mt.position.set(0,xt,0),i.add(mt)}for(const xt of[-1,1]){const mt=xt*(T/2+.06);for(let K=0;K<4;K++){const j=-v/2+.8+K*((v-1.6)/3),st=new M(new U(.95,b,.35),u);st.position.set(j,b/2,mt),i.add(st)}for(let K=-1;K<=1;K++){const j=K*4.6;if(K===0){const tt=new M(new U(2.4,3.8,.35),g);tt.position.set(j,1.9,mt),i.add(tt)}else Hs(i,j,3,mt,0,m,!1);Hs(i,j,7.6,mt,0,m,!0),Hs(i,j,12.2,mt,0,m,!1);const st=new M(new U(1.7,2.2,.3),g);st.position.set(j,16,mt),i.add(st)}}const S=Hn(v+.6,T+.6,4,!1,h);S.position.set(0,b,0),i.add(S);for(const xt of[-1,1]){const mt=Di(v-.4,3.7,p);mt.position.set(0,b,xt*(T/2+.14)),xt<0&&(mt.rotation.y=Math.PI),i.add(mt)}const y=c*.44,E=a*.36,z=w/2+y/2-1;for(const xt of[-1,1]){const mt=xt*E;xr(i,mt,z,w,y,f-.6,3.8,!1,m,{longBays:7,endBays:3,addFrontPortal:!0,addAtticPanels:!0});const K=Di(w-.4,3.5,p);K.position.set(mt,f+2.4,z+y/2+.12),i.add(K)}const F=c*.38,I=-(w/2+F/2-1);for(const xt of[-1,1]){const mt=xt*E;xr(i,mt,I,w,F,f-1.2,3.8,!1,m,{longBays:6,endBays:3,addAtticPanels:!0});const K=Di(w-.4,3.5,p);K.position.set(mt,f+1.8,I-F/2-.12),K.rotation.y=Math.PI,i.add(K)}const O=I-F/2+1.5,N=8;for(const xt of[-1,1]){const mt=new M(new U(1.4,4.2+N,1.4),p);mt.position.set(xt*4.5,(4.2-N)*.5,O),i.add(mt),l(xt*4.5,O,1.4,1.4,4.2)}const Z=E-w/2-5,V=(E-w/2+4.5)/2,at=new M(new U(Z,1.6+N,.7),p);at.position.set(-V,(1.6-N)*.5,O),i.add(at),l(-V,O,Z,.7,1.6);const ft=at.clone();ft.position.x=V,i.add(ft),l(V,O,Z,.7,1.6);const ot=16;xr(i,-a/2-ot/2+2,-2,ot,10.5,12.2,3.4,!0,m,{longBays:3,endBays:2})}function Hs(i,t,e,n,s,o,r=!1){const a=new jt;a.position.set(t,e,n),a.rotation.y=s;const c=new M(new U(1.9,2.7,.18),o.trimMat);a.add(c);const l=new M(new U(1.35,2.25,.24),r?o.shutterMat:o.winMat);if(a.add(l),r){const d=new M(new U(2.2,.3,.34),o.trimMat);d.position.y=1.5,a.add(d)}i.add(a)}function xr(i,t,e,n,s,o,r,a,c,l={}){var b;const{wallMat:d,ochreDarkMat:u,trimMat:p,roofMat:h}=c,g=l.addAtticPanels?o+3:o,x=new M(new U(n,g,s),d);x.position.set(t,g/2,e),i.add(x),(b=c.addZamekCollider)==null||b.call(c,t,e,n,s,g);const m=new M(new U(n+.4,7.4,s+.4),u);m.position.set(t,-1.5,e),i.add(m);for(const A of[2.3,6.4,10.6,o-.15,g-.15]){if(A>g)continue;const R=new M(new U(n+.5,.38,s+.5),p);R.position.set(t,A,e),i.add(R)}const f=Hn(n+.8,s+.8,r,a,h);f.position.set(t,g,e),i.add(f);const w=new M(new U(1.2,r+1.4,1.2),p);w.position.set(t+(a?n*.22:0),g+(r+1.4)/2,e+(a?0:s*.2)),i.add(w);const _=[4.3,8.5,12.6].filter(A=>A+1.5<=o),v=l.longBays||7;if(a){const A=(n-3.6)/v;for(let R=0;R<v;R++){const S=t-(v-1)*A/2+R*A;for(const y of[-1,1]){const E=e+y*(s/2+.05);_.forEach((z,F)=>Hs(i,S,z,E,0,c,F===1))}}}else{const A=(s-3.6)/v;for(let R=0;R<v;R++){const S=e-(v-1)*A/2+R*A;for(const y of[-1,1]){const E=t+y*(n/2+.05);_.forEach((z,F)=>Hs(i,E,z,S,Math.PI/2,c,F===1))}}}const T=l.endBays||3;if(!a){const A=(n-2.6)/T;for(const R of[-1,1]){const S=e+R*(s/2+.05);for(let y=0;y<=T;y++){const E=t-n/2+.65+y*((n-1.3)/T),z=new M(new U(.75,g-2.3,.26),u);z.position.set(E,2.3+(g-2.3)/2,S),i.add(z)}for(let y=0;y<T;y++){const E=t-(T-1)*A/2+y*A;if(_.forEach((z,F)=>Hs(i,E,z,S,0,c,F===1)),l.addAtticPanels){const z=new M(new U(2.2,2.1,.2),p);z.position.set(E,o+1.45,S),i.add(z)}}if(l.addFrontPortal&&R>0){const y=new M(new U(2.1,2.1,.28),c.winMat);y.position.set(t,1.05,S),i.add(y)}}}}function Hn(i,t,e,n,s){const o=i/2,r=t/2,a=new un;if(n){a.moveTo(-r,0),a.lineTo(r,0),a.lineTo(0,e),a.closePath();const l=new Ln(a,{depth:i,bevelEnabled:!1});return l.rotateY(Math.PI/2),l.translate(-o,0,0),new M(l,s)}a.moveTo(-o,0),a.lineTo(o,0),a.lineTo(0,e),a.closePath();const c=new Ln(a,{depth:t,bevelEnabled:!1});return c.translate(0,0,-r),new M(c,s)}function Di(i,t,e){const n=i/2,s=new un;s.moveTo(-n,0),s.lineTo(n,0),s.lineTo(0,t),s.closePath();const o=new Bi(s);return new M(o,e)}function f1(i,t){const e=Math.max(22,Math.min(34,t.width*.88)),n=Math.max(30,Math.min(46,t.depth*.88)),s=e*.48,o=Math.max(s*.94,n*.46),r=new H({color:16446432,roughness:.78}),a=new H({color:14854203,roughness:.74}),c=new H({color:3883596,roughness:.48,metalness:.25}),l=new H({color:5397352,roughness:.45,metalness:.3}),d=new H({color:1976635,roughness:.35,metalness:.2}),u=new H({color:16436245,roughness:.25,metalness:.8});new H({color:16317180,roughness:.3});const p=.24,h=-Math.PI/2+p,g=Math.PI*2-p*2,x=new M(new Ot(s+.5,s+.7,7.4,24,1,!0,h,g),a);x.scale.set(1,1,o/s),x.position.set(0,-1.3,-n*.04),i.add(x);const m=new M(new Ot(s+.52,s+.52,.35,24,1,!1,h,g),a);m.scale.set(1,1,o/s),m.position.set(0,2.25,-n*.04),i.add(m);const f=14.5,w=new M(new Ot(s,s,f,24,1,!0,h,g),r);w.scale.set(1,1,o/s),w.position.set(0,2.4+f/2,-n*.04),i.add(w);const _=document.createElement("canvas");_.width=512,_.height=256;const v=_.getContext("2d");v.fillStyle="#e7d8c5",v.fillRect(0,0,512,256);const T=v.createLinearGradient(0,0,0,72);T.addColorStop(0,"#c29b70"),T.addColorStop(.5,"#9f7b65"),T.addColorStop(1,"#d8c3a5"),v.fillStyle=T,v.fillRect(0,0,512,72);for(let k=0;k<4;k++){const B=k*128;v.fillStyle="#b98374",v.fillRect(B+6,72,24,184),v.fillStyle="#d4af37",v.fillRect(B+4,72,28,12),v.fillStyle="#5c4033",v.fillRect(B+48,110,54,95)}const b=new Oe(_);b.wrapS=Je,b.colorSpace=pe,b.repeat.set(3,1);const A=new H({map:b,roughness:.72,side:en}),R=new M(new Ot(s-.55,s-.55,f+2.4,24,1,!0,h,g),A);R.scale.set(1,1,o/s),R.position.set(0,(f+2.4)/2,-n*.04),i.add(R);const S=12;for(let k=0;k<S;k++){const B=k/S*Math.PI*2;if(k!==6){const Xt=Math.cos(B)*s,Nt=-n*.04+Math.sin(B)*o,Ut=new M(new U(1.15,f,.7),a);Ut.position.set(Xt,2.4+f/2,Nt),Ut.rotation.y=-B+Math.PI/2,i.add(Ut)}const Y=B+Math.PI/S,nt=Math.cos(Y)*(s-.05),lt=-n*.04+Math.sin(Y)*(o-.05),ut=new M(new U(1.7,4.4,.4),d);ut.position.set(nt,10.5,lt),ut.rotation.y=-Y+Math.PI/2,i.add(ut)}const y=new M(new Ot(s+.8,s+.4,1.2,24),a);y.scale.set(1,1,o/s),y.position.set(0,17.3,-n*.04),i.add(y);const E=s*.82,z=o*.82,F=new H({color:16446432,roughness:.75,side:de}),I=new M(new Ot(E,E,5.2,24,1,!0),F);I.scale.set(1,1,z/E),I.position.set(0,20.5,-n*.04),i.add(I);for(let k=0;k<10;k++){const B=k/10*Math.PI*2,Y=Math.cos(B)*E,nt=-n*.04+Math.sin(B)*z,lt=new M(new U(1.5,3,.4),d);lt.position.set(Y,20.5,nt),lt.rotation.y=-B+Math.PI/2,i.add(lt)}const O=new M(new Ot(E+.6,E+.2,.9,24),a);O.scale.set(1,1,z/E),O.position.set(0,23.3,-n*.04),i.add(O);const N=new jt;N.position.set(0,23.6,-n*.04),N.scale.set(1,1.05,z/E);const Z=new M(new Be(E*.98,24,14,0,Math.PI*2,0,Math.PI*.5),c);N.add(Z);const V=document.createElement("canvas");V.width=512,V.height=512;const at=V.getContext("2d"),ft=at.createRadialGradient(256,256,24,256,256,256);ft.addColorStop(0,"#fef3c7"),ft.addColorStop(.35,"#e6b87d"),ft.addColorStop(.7,"#9c6b4e"),ft.addColorStop(1,"#6b4c3b"),at.fillStyle=ft,at.fillRect(0,0,512,512),at.strokeStyle="rgba(250, 204, 21, 0.45)",at.lineWidth=6;for(let k=80;k<=230;k+=50)at.beginPath(),at.arc(256,256,k,0,Math.PI*2),at.stroke();const ot=new Oe(V);ot.colorSpace=pe;const xt=new H({map:ot,roughness:.7,side:en}),mt=new M(new Be(E*.94,24,14,0,Math.PI*2,0,Math.PI*.5),xt);N.add(mt);for(let k=0;k<12;k++){const B=k/12*Math.PI*2,Y=new M(new Xn(E*.985,.22,6,16,Math.PI*.5),l);Y.rotation.y=B,N.add(Y)}i.add(N);const K=23.6+E*1.05,j=new M(new Ot(2.7,2.9,1,12),a);j.position.set(0,K-.3,-n*.04),i.add(j);const st=new M(new Ot(2.3,2.4,4.4,12),r);st.position.set(0,K+2.2,-n*.04),i.add(st);for(let k=0;k<6;k++){const B=k/6*Math.PI*2,Y=new M(new U(.9,2.4,.3),d);Y.position.set(Math.cos(B)*2.25,K+2.2,-n*.04+Math.sin(B)*2.25),Y.rotation.y=-B+Math.PI/2,i.add(Y)}const tt=new M(new Ot(2.65,2.4,.55,12),a);tt.position.set(0,K+4.4,-n*.04),i.add(tt);const ht=Gr(2.8,4.2,c);ht.position.set(0,K+4.3,-n*.04),i.add(ht);const yt=Bn(2.2,u);yt.position.set(0,K+8.5,-n*.04),i.add(yt);const dt=7.8,At=32.5,W=-s*.96,it=o*.92,D=-n*.04,Et=()=>{const k=document.createElement("canvas");k.width=256,k.height=256;const B=k.getContext("2d");B.fillStyle="#e2a83b",B.fillRect(0,0,256,256),B.fillStyle="rgba(120, 72, 10, 0.28)";for(let nt=16;nt<256;nt+=32)B.fillRect(0,nt,256,3);B.fillStyle="rgba(255, 240, 195, 0.22)";for(let nt=19;nt<256;nt+=32)B.fillRect(0,nt,256,2);const Y=new Oe(k);return Y.wrapS=Je,Y.wrapT=Je,Y.repeat.set(1,2),Y.colorSpace=pe,Y},pt=()=>{const k=document.createElement("canvas");k.width=128,k.height=192;const B=k.getContext("2d");B.fillStyle="#2b2420",B.fillRect(0,0,128,192);const Y=B.createLinearGradient(0,0,128,192);Y.addColorStop(0,"#3e4756"),Y.addColorStop(.5,"#272c35"),Y.addColorStop(1,"#1e2229"),B.fillStyle=Y,B.fillRect(8,8,112,176),B.fillStyle="#5c432d";for(let lt=36;lt<112;lt+=28)B.fillRect(lt,8,4,176);for(let lt=38;lt<176;lt+=34)B.fillRect(8,lt,112,4);const nt=new Oe(k);return nt.colorSpace=pe,nt},Pt=()=>{const k=document.createElement("canvas");k.width=128,k.height=256;const B=k.getContext("2d");B.fillStyle="#52341e",B.fillRect(0,0,128,256),B.fillStyle="#3b2313";for(let nt=16;nt<128;nt+=16)B.fillRect(nt,0,2,256);B.fillRect(62,0,4,256),B.strokeStyle="rgba(30, 16, 8, 0.45)",B.lineWidth=4,B.beginPath(),B.moveTo(8,240),B.lineTo(60,140),B.moveTo(120,240),B.lineTo(68,140),B.stroke();const Y=new Oe(k);return Y.colorSpace=pe,Y},St=()=>{const k=document.createElement("canvas");k.width=512,k.height=512;const B=k.getContext("2d"),Y=256,nt=256,lt=B.createRadialGradient(Y,nt,30,Y,nt,248);lt.addColorStop(0,"#eef4f8"),lt.addColorStop(.75,"#d5e1eb"),lt.addColorStop(1,"#bccbd8"),B.fillStyle=lt,B.beginPath(),B.arc(Y,nt,248,0,Math.PI*2),B.fill(),B.strokeStyle="#1e293b",B.lineWidth=6,B.beginPath(),B.arc(Y,nt,238,0,Math.PI*2),B.stroke(),B.lineWidth=3,B.beginPath(),B.arc(Y,nt,214,0,Math.PI*2),B.stroke(),B.strokeStyle="#b48224",B.lineWidth=3,B.beginPath(),B.arc(Y,nt,138,0,Math.PI*2),B.stroke();for(let Nt=0;Nt<60;Nt++){const Ut=Nt/60*Math.PI*2,C=Nt%5===0;B.save(),B.translate(Y,nt),B.rotate(Ut),B.fillStyle="#0f172a",C?B.fillRect(-4,-236,8,22):B.fillRect(-1.5,-234,3,14),B.restore()}const ut=["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"];B.fillStyle="#0f172a",B.font="bold 36px Georgia, serif",B.textAlign="center",B.textBaseline="middle";for(let Nt=0;Nt<12;Nt++){const Ut=Nt/12*Math.PI*2;B.save(),B.translate(Y,nt),B.rotate(Ut),B.fillText(ut[Nt],0,-172),B.restore()}const Xt=new Oe(k);return Xt.colorSpace=pe,Xt},Vt=new H({map:Et(),roughness:.78}),zt=new H({map:pt(),roughness:.42,metalness:.15}),L=new H({map:Pt(),roughness:.78}),P=new H({map:St(),roughness:.35}),J=(k,B,Y,nt,lt,ut,Xt=!1,Nt=!0)=>{const Ut=nt/2,C=Math.max(.4,lt-Ut),G=.22;for(const q of[-1,1]){const _t=new M(new U(.16,C,G),a);_t.position.set(k-.06,B+C/2,Y+q*(nt/2+G/2-.02)),i.add(_t)}const $=new M(new U(.12,C,nt),ut);$.position.set(k-.04,B+C/2,Y),i.add($);const Q=new M(new Ot(Ut,Ut,.12,14,1,!1,0,Math.PI),ut);if(Q.rotation.z=Math.PI/2,Q.position.set(k-.04,B+C,Y),i.add(Q),Nt){const q=new M(new Xn(Ut+.16,.14,6,14,Math.PI),a);q.rotation.y=Math.PI/2,q.position.set(k-.08,B+C,Y),i.add(q);const _t=new M(new U(.2,.42,.3),a);_t.position.set(k-.1,B+C+Ut+.16,Y),i.add(_t)}if(Xt){const q=new M(new U(.26,.24,nt+.65),a);q.position.set(k-.1,B-.12,Y),i.add(q)}};for(const k of[-1,1]){const B=W,Y=D+k*it,nt=B-dt/2,lt=11.2,ut=new M(new U(dt+.12,lt+5,dt+.12),Vt);ut.position.set(B,(lt-5)/2,Y),i.add(ut);const Xt=new M(new U(dt+.45,5.9,dt+.45),a);Xt.position.set(B,-2.05,Y),i.add(Xt);const Nt=new M(new U(.14,2.5,1.55),L);Nt.position.set(nt-.08,1.25,Y),i.add(Nt);const Ut=new M(new U(.12,2.7,1.85),a);Ut.position.set(nt-.05,1.35,Y),i.add(Ut);const C=new M(new U(.14,.85,.9),zt);C.position.set(nt-.08,3.65,Y),i.add(C);const G=new M(new U(.12,1.1,1.15),a);G.position.set(nt-.05,3.65,Y),i.add(G);const $=At-lt,Q=new M(new U(dt,$,dt),r);Q.position.set(B,lt+$/2,Y),i.add(Q);for(const ye of[-1,1])for(const be of[-1,1]){const ve=new M(new U(1.05,$,1.05),a);ve.position.set(B+ye*(dt/2-.36),lt+$/2,Y+be*(dt/2-.36)),i.add(ve)}for(const ye of[lt,18.8,21.2,At]){const be=new M(new U(dt+.6,.75,dt+.6),a);be.position.set(B,ye,Y),i.add(be)}J(nt,12.9,Y,1.9,3.4,zt,!0,!0);const q=25,_t=29.55,Lt=new H({color:988970,roughness:.35,metalness:.3});for(let ye=0;ye<4;ye++){const be=ye*Math.PI/2,ve=new jt;ve.position.set(B,0,Y),ve.rotation.y=be;const ce=dt/2+.05,ke=new M(new U(2.3,3.8,.3),zt);ke.position.set(0,q,ce),ve.add(ke);const Ze=new M(new Ot(1.15,1.15,.3,16,1,!1,0,Math.PI),zt);Ze.rotation.x=Math.PI/2,Ze.position.set(0,q+1.9,ce),ve.add(Ze);const Le=new M(new Xn(1.25,.15,8,16,Math.PI),a);Le.position.set(0,q+1.9,ce+.04),ve.add(Le);const Re=new jt;Re.position.set(0,_t,ce+.06);const Kn=new M(new Xn(1.26,.13,10,32),a);Re.add(Kn);const no=new M(new Xn(1.14,.045,8,32),u);no.position.z=.03,Re.add(no);const al=new M(new Bo(1.14,32),P);al.position.z=.02,Re.add(al);const ko=new jt;ko.position.z=.05,ko.rotation.z=.85;const cl=new M(new U(.085,.62,.03),Lt);cl.position.y=.25,ko.add(cl),Re.add(ko);const Ho=new jt;Ho.position.z=.065,Ho.rotation.z=-.95;const ll=new M(new U(.06,.88,.03),Lt);ll.position.y=.36,Ho.add(ll),Re.add(Ho);const Xr=new M(new Ot(.08,.08,.06,12),u);Xr.rotation.x=Math.PI/2,Xr.position.z=.06,Re.add(Xr);for(const hl of[-1,1]){const dl=new M(new U(1.35,.55,.28),a);dl.position.set(hl*2.55,_t-.05,ce+.04),ve.add(dl);const ul=new M(new U(1.6,.24,.36),a);ul.position.set(hl*2.55,_t+.3,ce+.06),ve.add(ul)}ve.add(Re),i.add(ve)}const Tt=new M(new U(dt+.95,.65,dt+.95),a);Tt.position.set(B,At+.22,Y),i.add(Tt);const Rt=new M(new U(dt+1.1,.2,dt+1.1),c);Rt.position.set(B,At+.62,Y),i.add(Rt);const Bt=dt*.66,Zt=2.2,Ft=At+.72+Zt/2,Qt=new M(new U(Bt,Zt,Bt),r);Qt.position.set(B,Ft,Y),i.add(Qt);for(let ye=0;ye<4;ye++){const be=ye*Math.PI/2,ve=new jt;ve.position.set(B,Ft,Y),ve.rotation.y=be;const ce=Bt/2+.04,ke=new M(new Ot(.72,.72,.14,14,1,!1,0,Math.PI),zt);ke.rotation.x=Math.PI/2,ke.position.set(0,-.35,ce),ve.add(ke);const Ze=new M(new Xn(.78,.11,6,14,Math.PI),a);Ze.position.set(0,-.35,ce+.03),ve.add(Ze);for(const Le of[-1,1]){const Re=new M(new U(.55,1.7,.28),a);Re.position.set(Le*(Bt/2+.12),-.15,ce-.12),Re.rotation.z=Le*.22,ve.add(Re)}i.add(ve)}const ae=new M(new U(Bt+.65,.42,Bt+.65),a);ae.position.set(B,At+.72+Zt+.18,Y),i.add(ae);const oe=At+.72+Zt+.39,fe=new M(new U(Bt+.78,.14,Bt+.78),c);fe.position.set(B,oe,Y),i.add(fe);const ie=(Bt+.68)*.71,qt=[new vt(ie,0),new vt(ie*.94,.16),new vt(ie*.84,.52),new vt(ie*.68,1.02),new vt(ie*.44,1.48),new vt(ie*.2,1.88),new vt(.05,2.35)],Ve=new M(new Ii(qt,4),c);Ve.rotation.y=Math.PI/4,Ve.position.set(B,oe+.04,Y),i.add(Ve);const ge=new M(new Be(.24,10,10),u);ge.position.set(B,oe+2.45,Y),i.add(ge);const Pe=Bn(1.65,u);Pe.position.set(B,oe+2.65,Y),i.add(Pe)}const rt=it*2-dt,gt=3.2,ct=4.6,Dt=17,bt=W+.2-5.6/2;if(rt>gt+1){const k=(rt-gt)/2;for(const Nt of[-1,1]){const Ut=D+Nt*(gt/2+k/2),C=new M(new U(5.6,Dt,k),r);C.position.set(W+.2,Dt/2,Ut),i.add(C);const G=new M(new U(5.85,6,k+.1),a);G.position.set(W+.2,-2,Ut),i.add(G)}const B=new M(new U(5.6,Dt-ct,gt),r);B.position.set(W+.2,ct+(Dt-ct)/2,D),i.add(B);const Y=new M(new U(5.9,.45,rt+.2),a);Y.position.set(W+.2,Dt-1,D),i.add(Y);const nt=new M(new U(6.15,.85,rt+.5),a);nt.position.set(W+.2,Dt+.25,D),i.add(nt);const lt=rt/5;for(let Nt=0;Nt<=5;Nt++){const Ut=D-rt/2+Nt*lt,C=Nt===0||Nt===5?.55:.72,G=Nt===0?.28:Nt===5?-.28:0,$=new M(new U(.32,Dt-.8,C),a);$.position.set(bt-.14,(Dt-.8)/2,Ut+G),i.add($);const Q=new M(new U(.42,.55,C+.22),a);Q.position.set(bt-.16,Dt-1.45,Ut+G),i.add(Q)}const ut=new M(new U(.5,.6,gt+.8),a);ut.position.set(bt-.15,ct+.2,D),i.add(ut);for(const Nt of[-1,1]){const Ut=new M(new U(.5,ct,.42),a);Ut.position.set(bt-.15,ct/2,D+Nt*(gt/2+.18)),i.add(Ut)}const Xt=new M(new Xn(gt/2+.25,.18,6,16,Math.PI),a);Xt.rotation.y=Math.PI/2,Xt.position.set(bt-.18,ct+.35,D),i.add(Xt);for(let Nt=0;Nt<5;Nt++){const Ut=D-rt/2+(Nt+.5)*lt;if(Nt===0||Nt===4?J(bt,0,Ut,2.35,5.2,L,!1,!0):(Nt===1||Nt===3)&&J(bt,2.1,Ut,1.9,3.6,zt,!0,!0),J(bt,10.6,Ut,1.85,3.5,zt,!0,!0),Nt>=1&&Nt<=3){const C=new M(new U(.1,2.35,2.3),a);C.position.set(bt-.04,8.75,Ut),i.add(C);const G=new M(new U(.12,1.95,1.9),r);G.position.set(bt-.06,8.75,Ut),i.add(G)}}}const kt=s*.75,se=14.5,It=o*.72,Gt=s*.95,te=new H({color:12157812,roughness:.45}),ee=new H({color:8917815,roughness:.9}),Jt=new H({color:3875604,roughness:.75}),we=new H({color:16317180,roughness:.55}),he=new H({color:2696484,roughness:.6}),ue=new M(new U(.6,se,It),new H({color:16446432,roughness:.78}));ue.position.set(Gt+kt/2,se/2,D),i.add(ue);for(const k of[-1,1]){const B=new M(new U(kt,se,.6),r);B.position.set(Gt,se/2,D+k*(It/2)),i.add(B)}const et=new M(new _i(o*.58,4.8,4),c);et.rotation.y=Math.PI/4,et.position.set(Gt,16.9,D),i.add(et);const Wt=document.createElement("canvas");Wt.width=256,Wt.height=256;const wt=Wt.getContext("2d");for(let k=0;k<4;k++)for(let B=0;B<4;B++)wt.fillStyle=(B+k)%2===0?"#f5ebe0":"#8c4a32",wt.fillRect(B*64,k*64,64,64);const Mt=new Oe(Wt);Mt.wrapS=Je,Mt.wrapT=Je,Mt.colorSpace=pe,Mt.repeat.set(14,14);const Yt=new H({map:Mt,roughness:.45}),Ht=new M(new Ot(s-.65,s-.65,.2,24),Yt);Ht.scale.set(1,1,o/s),Ht.position.set(0,.1,D),Ht.receiveShadow=!0,i.add(Ht);const ne=new M(new U(6.4,.2,gt+1.2),Yt);ne.position.set(W+.3,.1,D),i.add(ne);const Ee=new M(new U(kt,.2,It),Yt);Ee.position.set(Gt,.1,D),i.add(Ee);const Xe=new M(new U(s*2.1,.04,2.2),ee);Xe.position.set(s*.18,.22,D),i.add(Xe);for(let k=0;k<10;k++){const B=k/10*Math.PI*2;if(Math.abs(Math.sin(B))<.25)continue;const Y=Math.cos(B)*(s-1),nt=D+Math.sin(B)*(o-1),lt=new M(new U(1.1,f,.9),te);lt.position.set(Y,f/2,nt),lt.rotation.y=-B+Math.PI/2,i.add(lt);const ut=new M(new U(1.35,.85,1.1),u);ut.position.set(Y,f-.5,nt),ut.rotation.y=-B+Math.PI/2,i.add(ut)}for(const k of[-1,1])for(let B=0;B<7;B++){const Y=-s*.52+B*2.2,nt=D+k*3.4,lt=new M(new U(.65,.55,3.8),Jt);lt.position.set(Y,.45,nt),i.add(lt);const ut=new M(new U(.14,1.05,3.8),Jt);ut.position.set(Y-.28,.72,nt),i.add(ut)}const Se=new M(new Ot(1,.65,2.1,8),u);Se.position.set(s*.35,3.8,D-o*.42),i.add(Se);const rn=new M(new U(6.2,.45,It*.72),ee);rn.position.set(Gt+kt*.15,.32,D),i.add(rn);const hn=new M(new U(1.4,1.25,3.6),we);hn.position.set(Gt+kt*.25,1.15,D),i.add(hn);const Hi=new M(new U(.9,1.8,1.1),u);Hi.position.set(Gt+kt*.32,2.3,D),i.add(Hi);const Gi=new M(new U(.5,9.2,4.8),u);Gi.position.set(Gt+kt*.43,6.2,D),i.add(Gi);const Pn=new M(new U(.55,8.2,4),he);Pn.position.set(Gt+kt*.42,6.2,D),i.add(Pn);for(const k of[-1,1]){const B=new M(new Ot(.35,.45,2.6,8),we);B.position.set(Gt+kt*.36,3.2,D+k*3),i.add(B)}const oi=new Ir(16770229,2.2,42,1.2);oi.position.set(0,12,D),i.add(oi);const Vi=new Ir(16772565,2.4,28,1.2);Vi.position.set(Gt,7.5,D),i.add(Vi)}function Gr(i,t,e){const n=[new vt(i,0),new vt(i*.95,t*.22),new vt(i*.52,t*.5),new vt(i*.62,t*.68),new vt(i*.18,t*.92),new vt(.02,t)],s=new Ii(n,12);return new M(s,e)}function Bn(i,t){const e=new jt,n=new M(new U(.16,i,.16),t);n.position.y=i/2,e.add(n);const s=new M(new U(i*.55,.16,.16),t);return s.position.y=i*.72,e.add(s),e}function p1(i,t){const e=Math.max(22,Math.min(38,t.width)),n=Math.max(11,Math.min(16,t.depth)),s=new H({color:16707722,roughness:.8}),o=new H({color:8138002,roughness:.72}),r=new H({color:4674921,roughness:.5,metalness:.4}),a=new M(new U(e,8.5,n),s);a.position.set(0,4.25,0),i.add(a);const c=new M(new U(e+1.5,2.8,n+1.5),o);c.position.set(0,9.9,0),i.add(c);const l=new M(new U(e*.36,11,n+1),s);l.position.set(0,5.5,0),i.add(l);const d=new M(new U(e+8,.35,5),r);d.position.set(0,3.6,n/2+2.5),i.add(d)}function m1(i,t){i.rotation.y=Math.PI/2;const e=Math.max(5.2,Math.min(7.2,t.width)),n=Math.max(6.8,Math.min(9.5,t.depth)),s=3.8,o=2.6,r=new H({color:15982491,roughness:.78}),a=new H({color:16317180,roughness:.7}),c=new H({color:8138002,roughness:.85}),l=new H({color:3883596,roughness:.55,metalness:.2}),d=new H({color:3875604,roughness:.75}),u=new H({color:1976635,roughness:.3,metalness:.25}),p=new H({color:6583435,roughness:.85}),h=new M(new U(e+.16,.45,n+.16),c);h.position.set(0,.225,0),i.add(h);const g=new M(new U(e,s,n),r);g.position.set(0,s/2,0),i.add(g);for(const N of[-1,1])for(const Z of[-1,1]){const V=new M(new U(.45,s,.45),a);V.position.set(N*(e/2-.18),s/2,Z*(n/2-.18)),i.add(V)}const x=new M(new U(e+.3,.28,n+.3),a);x.position.set(0,s,0),i.add(x);const m=Hn(e+.45,n+.4,o,!1,l);m.position.set(0,s+.1,0),i.add(m);for(const N of[-1,1]){const Z=Di(e-.15,o-.15,r);Z.position.set(0,s+.1,N*(n/2+.04)),N<0&&(Z.rotation.y=Math.PI),i.add(Z)}const f=n/2+.05,w=new M(new U(2.2,2.9,.16),a);w.position.set(0,1.45,f),i.add(w);const _=new M(new U(1.65,2.5,.22),d);_.position.set(0,1.25,f+.02),i.add(_);const v=new M(new Ot(.55,.55,.14,16),a);v.rotation.x=Math.PI/2,v.position.set(0,s+1.05,f+.02),i.add(v);const T=new M(new Ot(.42,.42,.18,16),u);T.rotation.x=Math.PI/2,T.position.set(0,s+1.05,f+.03),i.add(T);for(const N of[-1,1]){const Z=new M(new U(.16,.9,.75),a);Z.position.set(N*(e/2+.03),2.1,0),i.add(Z);const V=new M(new U(.2,.7,.55),u);V.position.set(N*(e/2+.04),2.1,0),i.add(V)}const b=n*.18,A=s+o-.3,R=new M(new U(1.35,.7,1.35),d);R.position.set(0,A,b),i.add(R);for(const N of[-.5,.5])for(const Z of[-.5,.5]){const V=new M(new U(.18,1.5,.18),d);V.position.set(N,A+1.1,b+Z),i.add(V)}const S=new M(new _i(.28,.42,10),p);S.position.set(0,A+1.2,b),i.add(S);const y=Gr(.88,1.8,l);y.position.set(0,A+1.85,b),i.add(y);const E=Bn(.85,d);E.position.set(0,A+3.65,b),i.add(E);const z=e*.32,F=n/2+.95,I=new M(new U(.75,1.4,.75),p);I.position.set(z,.7,F),i.add(I);const O=Bn(1.35,d);O.position.set(z,1.4,F),i.add(O)}function eo(i,t,e){const n=Math.sin(i),s=Math.cos(i);return n*t+s*e<0?i+Math.PI:i}function g1(i,t){const e=Ge(15.8894901,49.0947286),n=Ge(15.8901323,49.0946135),s=n.x-e.x,o=n.z-e.z,r=Math.hypot(s,o),a=14.5,c=14.4,l=3.8,d=(e.x+n.x)/2,u=(e.z+n.z)/2,p=-o/r,h=s/r,g=d+p*(a/2-.4),x=u+h*(a/2-.4),m=new jt;m.position.set(g-t.centerX,0,x-t.centerZ),m.rotation.y=Math.atan2(-o,s);const f=new H({color:15985616,roughness:.78}),w=new H({color:16710888,roughness:.7}),_=new H({map:ki("tile"),color:12131356,roughness:.58}),v=new H({color:3359061,roughness:.45,metalness:.4}),T=new H({color:1976635,roughness:.3,metalness:.25}),b=new H({color:10105874,roughness:.7}),A=new M(new U(r,c,a),f);A.position.set(0,c/2,0),m.add(A);for(const j of[.8,4.1,4.7,9.5,c]){const st=new M(new U(r+.5,.32,a+.5),w);st.position.set(0,j,0),m.add(st)}const R=Hn(r-8,a+.6,l,!0,_);R.position.set(0,c,0),m.add(R);const S=11.5,y=22.5;for(const j of[-1,1]){const st=j*(r/2-S/2),tt=a/2+y/2-1,ht=new M(new U(S,c-.4,y),f);ht.position.set(st,(c-.4)/2,tt),m.add(ht);const yt=Hn(S+.6,y+.6,l-.4,!1,_);yt.position.set(st,c-.4,tt),m.add(yt);for(let dt=-1;dt<=1;dt++)for(const At of[2.4,7.1,11.8])for(const W of[-1,1]){const it=new M(new U(.2,2.2,1.1),T);it.position.set(st+W*(S/2+.05),At,tt+dt*4.2),m.add(it)}}const E=10.5,z=a+1.8,F=c+.8;for(const j of[-1,1]){const st=j*(r/2-E/2),tt=new M(new U(E,F,z),f);tt.position.set(st,F/2,0),m.add(tt);const ht=new M(new U(E+.5,.5,z+.5),w);ht.position.set(st,F,0),m.add(ht);const yt=new M(new Be(E*.48,16,12,0,Math.PI*2,0,Math.PI*.5),_);yt.scale.set(1,.95,z/E),yt.position.set(st,F+.1,0),m.add(yt);for(const At of[-1,1]){const W=new M(new U(E*.58,2.4,.5),w);W.position.set(st,F+1.2,At*(z/2-.1)),m.add(W);const it=Di(E*.62,1.5,w);it.position.set(st,F+2.4,At*(z/2+.16)),At<0&&(it.rotation.y=Math.PI),m.add(it);const D=new M(new Ot(.55,.55,.6,14),T);D.rotation.x=Math.PI/2,D.position.set(st,F+1.35,At*(z/2-.05)),m.add(D)}const dt=new M(new U(2.6,2.2,2.6),v);dt.position.set(st,F+E*.48+.8,0),m.add(dt)}const I=8.4,O=a+1.4,N=new M(new U(I,c+.4,O),f);N.position.set(0,(c+.4)/2,0),m.add(N);for(const j of[-1,1]){const st=j*(O/2+.05),tt=j===-1;for(const At of[-1.6,1.6]){if(tt){const W=new M(new U(1.7,3.3,.28),b);W.position.set(At,1.65,st),m.add(W)}else{const W=new M(new U(1.4,2.3,.24),T);W.position.set(At,2.4,st),m.add(W)}for(const W of[7.1,11.8]){const it=new M(new U(1.4,2.5,.24),T);it.position.set(At,W,st),m.add(it)}}const ht=new M(new U(4.8,2.4,.5),w);ht.position.set(0,c+1.4,j*(O/2-.1)),m.add(ht);const yt=new M(new Ot(1.8,1.8,.5,16,1,!1,0,Math.PI),_);yt.rotation.z=Math.PI/2,yt.rotation.y=Math.PI/2,yt.position.set(0,c+2.6,j*(O/2-.1)),m.add(yt);const dt=new M(new Ot(.65,.65,.6,14),T);dt.rotation.x=Math.PI/2,dt.position.set(0,c+1.6,j*(O/2-.05)),m.add(dt)}const Z=[2.4,7.1,11.8],V=[];V.push(-r/2+E*.28,-r/2+E*.72);const at=I/2+1.2,ot=(r/2-E-1.2-at)/4;for(let j=0;j<5;j++)V.push(-(at+j*ot)),V.push(at+j*ot);V.push(r/2-E*.72,r/2-E*.28);for(const j of V){const tt=(Math.abs(j)>r/2-E?z:a)/2+.05;for(const ht of[-1,1])for(let yt=0;yt<Z.length;yt++){const dt=Z[yt],At=new M(new U(1.45,2.75,.16),w);At.position.set(j,dt,ht*tt),m.add(At);const W=new M(new U(1.05,2.3,.22),T);if(W.position.set(j,dt,ht*(tt+.02)),m.add(W),yt===1){const it=Di(1.65,.55,w);it.position.set(j,dt+1.45,ht*(tt+.1)),ht<0&&(it.rotation.y=Math.PI),m.add(it)}}}const xt=new H({color:6045747,roughness:.9}),mt=new H({color:2255658,roughness:.88}),K=new H({color:12131356,roughness:.65});for(const j of[-3.5,4.5]){const st=r/2+6.5,tt=new M(new Ot(.32,.45,5.5,8),xt);tt.position.set(st,2.75,j),m.add(tt);const ht=new M(new qn(4.2,1),mt);ht.position.set(st,8.2,j),m.add(ht)}for(const j of[r/2+12,r/2+16]){const st=new M(new U(2.1,.55,.7),K);st.position.set(j,.45,-a/2-1.5),m.add(st)}i.add(m)}function x1(i,t){const e=Math.max(6.5,Math.min(9,t.width)),n=Math.max(9,Math.min(13,t.depth)),s=4.8,o=3.2,r=new H({color:16048285,roughness:.78}),a=new H({color:16317180,roughness:.7}),c=new H({map:ki("tile"),color:12730636,roughness:.65}),l=new H({color:4531993,roughness:.75}),d=new H({color:1976635,roughness:.3}),u=new M(new U(e,s,n),r);u.position.set(0,s/2,0),i.add(u);for(const w of[-1,1])for(const _ of[-1,1]){const v=new M(new U(.6,s,.6),a);v.position.set(w*(e/2-.2),s/2,_*(n/2-.2)),i.add(v)}const p=new M(new U(e+.4,.35,n+.4),a);p.position.set(0,s,0),i.add(p);const h=Hn(e+.5,n+.4,o,!1,c);h.position.set(0,s+.1,0),i.add(h);for(const w of[-1,1]){const _=Di(e-.1,o-.1,r);_.position.set(0,s+.1,w*(n/2+.05)),w<0&&(_.rotation.y=Math.PI),i.add(_)}const g=n/2+.08,x=new M(new U(1.7,2.9,.2),l);x.position.set(0,1.45,g),i.add(x);const m=new M(new Ot(.45,.45,.2,14),d);m.rotation.x=Math.PI/2,m.position.set(0,s+1.2,g),i.add(m);const f=Bn(.9,a);f.position.set(0,s+o+.1,g-.1),i.add(f)}function w1(i,t){const e=Math.max(4.8,Math.min(6.4,t.width)),n=Math.max(5.8,Math.min(7.8,t.depth)),s=3.6,o=2.2,r=new H({color:15850908,roughness:.78}),a=new H({color:16317180,roughness:.7}),c=new H({map:ki("tile"),color:12131356,roughness:.65}),l=new H({color:3875604,roughness:.75}),d=new H({color:1976635,roughness:.3}),u=new H({color:6583435,roughness:.85}),p=new M(new U(e,s,n),r);p.position.set(0,s/2,0),i.add(p);const h=new M(new U(e+.35,.28,n+.35),a);h.position.set(0,s,0),i.add(h);const g=Hn(e+.4,n+.4,o,!1,c);g.position.set(0,s+.1,0),i.add(g);const x=2.1,m=2.8,f=n/2-x/2-.2,w=new M(new U(x,m,x),r);w.position.set(0,s+m/2+.4,f),i.add(w);const _=new M(new _i(x*.78,1.8,4),c);_.rotation.y=Math.PI/4,_.position.set(0,s+m+1.3,f),i.add(_);const v=Bn(.85,l);v.position.set(0,s+m+2.2,f),i.add(v);const T=new M(new U(.65,1,.2),d);T.position.set(0,s+m*.65+.4,f+x/2+.02),i.add(T);const b=new M(new U(1.4,2.3,.2),l);b.position.set(0,1.15,n/2+.05),i.add(b);const A=new M(new U(.7,1.3,.7),u);A.position.set(e*.35,.65,n/2+1.1),i.add(A);const R=Bn(1.4,u);R.position.set(e*.35,1.3,n/2+1.1),i.add(R)}function v1(i,t){const e=Math.max(2.6,Math.min(3.8,Math.max(t.width,t.depth)*.48)),n=3.4,s=new H({color:15983273,roughness:.78}),o=new H({map:ki("tile"),color:12730636,roughness:.62}),r=new H({color:3883596,roughness:.5,metalness:.25}),a=new H({color:3875604,roughness:.75}),c=new M(new Ot(e,e,n,6),s);c.position.set(0,n/2,0),i.add(c);const l=new M(new _i(e+.35,2.8,6),o);l.position.set(0,n+1.4,0),i.add(l);const d=new M(new Ot(.65,.7,1.8,6),r);d.position.set(0,n+3.1,0),i.add(d);const u=Gr(.8,1.5,r);u.position.set(0,n+4,0),i.add(u);const p=Bn(.8,a);p.position.set(0,n+5.5,0),i.add(p)}function _1(i,t,e){const n=e?e.length*.96:Math.max(18,Math.min(26,Math.max(t.width,t.depth)*.95)),s=e?e.thickness*.92:Math.max(6.5,Math.min(9.5,Math.min(t.width,t.depth))),o=3.8,r=new jt;r.rotation.y=e?eo(e.angle,-1,0):-Math.PI/2;const a=new H({color:10139864,roughness:.72}),c=new H({color:4674921,roughness:.45,metalness:.35}),l=new H({color:1981066,roughness:.5}),d=new H({color:13358561,roughness:.4,metalness:.5}),u=new H({color:3718648,roughness:.15,metalness:.2,transparent:!0,opacity:.55}),p=new H({color:1976635,roughness:.5,metalness:.4}),h=new H({color:15680580,emissive:15680580,emissiveIntensity:.8}),g=new M(new U(n,o,s),a);g.position.set(0,o/2,0),r.add(g);const x=new M(new U(n+1.4,.35,s+2.2),c);x.position.set(0,o+.55,.4),x.rotation.x=.09,r.add(x);const m=new M(new U(n*.65,.65,.25),l);m.position.set(-n*.12,o-.15,s/2+.85),r.add(m);for(let b=-2;b<=2;b++){const A=b*(n*.18),R=new M(new U(3,2.5,.16),d);R.position.set(A,1.45,s/2+.05),r.add(R);const S=new M(new U(2.65,2.2,.2),u);S.position.set(A,1.45,s/2+.06),r.add(S)}const f=(b,A,R=0)=>{const S=new jt;S.position.set(b,0,A),S.rotation.y=R;const y=new M(new U(6.8,.14,2.1),p);y.position.set(0,2.55,0),y.rotation.x=.08,S.add(y);const E=new M(new U(6.5,2.35,.08),u);E.position.set(0,1.25,-.85),S.add(E);for(const z of[-3.1,0,3.1]){const F=new M(new U(.12,2.55,.12),p);F.position.set(z,1.27,-.85),S.add(F)}r.add(S)};f(-2,s/2+3.2,0),f(-1.5,s/2+16.5,Math.PI);const w=n/2+2.8,_=s/2+2.2;for(const b of[-.6,.6]){const A=new M(new U(.12,3.1,.12),p);A.position.set(w+b,1.55,_),r.add(A)}const v=new M(new U(1.7,.45,.18),p);v.position.set(w,2.85,_),r.add(v);const T=new M(new U(1.45,.28,.2),h);T.position.set(w,2.85,_),r.add(T);for(let b=0;b<3;b++){const A=new M(new Ot(.85,.85,2.1,12),d);A.rotation.z=Math.PI/2,A.position.set(n/2+4.8+b*2.2,.85,.5),r.add(A)}i.add(r)}function M1(i,t,e){const n=e?e.thickness*.94:Math.max(12,Math.min(18,t.width*.92)),s=e?e.length*.94:Math.max(9.5,Math.min(13,t.depth*.92));e&&(i.rotation.y=eo(e.angle,0,1)+Math.PI/2);const o=new H({color:14604232,roughness:.82}),r=new H({color:7893356,roughness:.9}),a=new H({color:3875604,roughness:.8}),c=3.2,l=14.5,d=-n/2+c/2,u=new M(new U(c,l,c),o);u.position.set(d,l/2,-s/2+c/2),i.add(u);const p=new M(new U(c+.5,.35,c+.5),r);p.position.set(d,l+.17,-s/2+c/2),i.add(p);const h=new M(new Ot(.45,.3,.5,10),r);h.position.set(d,l+.6,-s/2+c/2),i.add(h);for(const g of[3.5,6.5,9.5,12.2]){const x=new M(new U(1.7,1.8,.16),a);x.position.set(d,g,-s/2-.05),i.add(x)}}function y1(i,t,e){const n=e?e.length*.96:Math.max(24,Math.min(34,Math.max(t.width,t.depth)*.92)),s=e?e.thickness*.92:Math.max(10,Math.min(14,Math.min(t.width,t.depth)));e&&(i.rotation.y=eo(e.angle,-.5,.86));const o=new H({color:14870768,roughness:.78}),r=new H({color:4674921,roughness:.45,metalness:.35}),a=new H({color:14427686,roughness:.55}),c=new H({color:1976635,roughness:.4,metalness:.25}),l=new H({color:16317180,roughness:.5}),d=new H({color:988970,roughness:.2,metalness:.3}),u=n*.56,p=6.2,h=n*.22,g=new M(new U(u,p,s),o);g.position.set(h,p/2,0),i.add(g);const x=Hn(u+.8,s+1,2.8,!0,r);x.position.set(h,p,0),i.add(x);const m=s/2+.08,f=new M(new U(u-.6,.55,.45),a);f.position.set(h,4.65,m+.1),i.add(f);const w=(u-2.2)/3;for(let z=0;z<3;z++){const F=h-w+z*w,I=new M(new U(w-.85,4.35,.2),c);I.position.set(F,2.18,m),i.add(I);const O=new M(new U(w-.85,.52,.24),l);O.position.set(F,1.05,m),i.add(O);const N=new M(new U(w-.85,.22,.24),a);N.position.set(F,.11,m),i.add(N)}const _=n*.44,v=4.9,T=-n*.28,b=new M(new U(_,v,s*.9),o);b.position.set(T,v/2,0),i.add(b);const A=Hn(_+.8,s*.9+1.2,2,!0,r);A.position.set(T,v,0),i.add(A);const R=s*.9/2+.06,S=new M(new U(_*.78,.75,.18),d);S.position.set(T,2.1,R),i.add(S);const y=new M(new U(_*.72,.7,.18),d);y.position.set(T,4.3,R),i.add(y);for(const z of[-_*.42,-_*.05]){const F=new M(new Ot(.1,.1,3.6,8),a);F.position.set(T+z,1.8,R+.45),i.add(F)}const E=new M(new U(2.6,3.2,s*.65),a);E.position.set(h+u/2+1.2,1.6,0),i.add(E)}function S1(i,t,e){const n=e?e.length*.96:Math.max(24,Math.min(36,t.width*.92)),s=e?Math.min(20,e.thickness*.92):16;e&&(i.rotation.y=eo(e.angle,0,1));const o=new H({color:6043690,roughness:.78}),r=new H({color:4531993,roughness:.85}),a=new H({color:12761766,roughness:.88}),c=new H({color:1976635,roughness:.25,metalness:.35}),l=new H({color:3878703,roughness:.5,metalness:.2}),d=new H({color:16317180,roughness:.55}),u=n*.92,p=11.2,h=-n*.04,g=s/2+.12,x=u*.58,m=new M(new U(x,3.25,.22),o);m.position.set(h-u*.14,1.625,g),i.add(m);const f=u*.44,w=h-u*.2,_=new M(new U(f,.75,2.2),a);_.position.set(w,.375,g+1.15),i.add(_);const v=new M(new U(f+.2,.14,2.35),r);v.position.set(w,2.85,g+1.15),i.add(v);for(const I of[-f*.45,-f*.15,f*.15,f*.45]){const O=new M(new U(.12,2.1,.12),r);O.position.set(w+I,1.8,g+2.15),i.add(O)}const T=h+u*.28,b=u*.28,A=new M(new U(b,3,.18),c);A.position.set(T,1.5,g),i.add(A);for(const I of[-b*.48,-b*.16,b*.16,b*.48]){const O=new M(new U(.09,3.05,.24),l);O.position.set(T+I,1.52,g+.02),i.add(O)}for(let I=0;I<3;I++){const O=new M(new U(b*.9,.18,.45),a);O.position.set(T,.09+I*.16,g+1.2-I*.38),i.add(O)}const R=document.createElement("canvas");R.width=512,R.height=128;const S=R.getContext("2d");S.fillStyle="#f8fafc",S.fillRect(0,0,512,128),S.strokeStyle="#cbd5e1",S.lineWidth=6,S.strokeRect(4,4,504,120),S.fillStyle="#1e293b",S.font="bold 54px sans-serif",S.textAlign="center",S.textBaseline="middle",S.fillText("HOTEL OPERA",256,68);const y=new Oe(R);y.colorSpace=pe;const E=new H({map:y,roughness:.45}),z=new M(new U(b*1.06,.95,.3),[d,d,d,d,E,d]);z.position.set(T,3.55,g+.25),i.add(z);const F=9;for(let I=0;I<F;I++){const O=h-u*.44+I/(F-1)*(u*.88),N=new M(new U(.18,.55,.22),a);N.position.set(O,p-.35,g+.06),i.add(N)}}function b1(i,t,e){const n=e?e.thickness*.92:Math.max(20,Math.min(34,t.width*.92)),s=e?e.length:Math.max(24,Math.min(40,t.depth)),o=8.6;e&&(i.rotation.y=eo(e.angle,0,1)+Math.PI/2);const r=new jt;r.position.set(0,0,s/2+.35),i.add(r);const a=new H({color:14860397,roughness:.75}),c=new H({color:6044206,roughness:.85}),l=new H({color:15047237,roughness:.72}),d=new H({color:15357964,roughness:.5}),u=new H({color:14870768,roughness:.8}),p=new H({color:1976635,roughness:.25,metalness:.3}),h=new M(new U(n*.92,2.5,.25),p);h.position.set(0,1.75,-.25),r.add(h);const g=new M(new U(n,1,.45),u);g.position.set(0,.5,1.2),r.add(g);const x=new M(new U(n,o-3.6,.4),c);x.position.set(0,3.6+(o-3.6)/2,.05),r.add(x);const m=6,f=n/m;for(let w=0;w<m;w++){const _=-n/2+f*(w+.5),v=new M(new U(f*.72,o-3.7,.38),a);v.position.set(_-f*.1,3.6+(o-3.7)/2,.35),r.add(v);const T=new M(new U(f*.2,3.2,.25),p);T.position.set(_+f*.36,6.4,.25),r.add(T);const b=new M(new U(.55,3.6,.55),l);b.position.set(_-f*.38,1.8,.25),r.add(b);const A=new M(new U(1.1,.65,.18),d);A.position.set(_,3.2,.28),r.add(A)}}function E1(i,t){const e=Math.max(16,Math.min(24,t.width*.92)),n=Math.max(12,Math.min(18,t.depth*.92)),s=9.2,o=new H({color:15448405,roughness:.76}),r=new H({color:16710119,roughness:.7}),a=new H({map:ki("tile"),color:12076328,roughness:.65}),c=new H({color:1976635,roughness:.3}),l=new M(new U(e,s,n),o);l.position.set(0,s/2,0),i.add(l);const d=new M(new U(e+.5,.45,n+.5),r);d.position.set(0,s,0),i.add(d);const u=Hn(e+.6,n+.6,3.2,!0,a);u.position.set(0,s,0),i.add(u);const p=new M(new Be(3.2,14,10,0,Math.PI*2,0,Math.PI*.5),a);p.position.set(0,s+1.8,0),i.add(p);for(let h=-2;h<=2;h++)for(const g of[2.6,6.4])for(const x of[-1,1]){const m=new M(new U(1.4,2.2,.2),c);m.position.set(h*(e*.17),g,x*(n/2+.05)),i.add(m)}}function T1(i,t){const e=Math.max(5.8,Math.min(8.2,t.width)),n=Math.max(6.8,Math.min(9.5,t.depth)),s=4.6,o=2.8,r=new H({color:16117468,roughness:.78}),a=new H({color:16317180,roughness:.72}),c=new H({map:ki("tile"),color:12076328,roughness:.65}),l=new H({color:3883596,roughness:.48,metalness:.3}),d=new H({color:3875604,roughness:.78}),u=new H({color:9741240,roughness:.85}),p=n*.65,h=new M(new U(e,s,p),r);h.position.set(0,s/2,-n*.15),i.add(h);const g=new M(new U(e+.35,.25,p+.35),c);g.position.set(0,s,-n*.15),i.add(g);const x=Hn(e+.4,p+.4,o,!1,c);x.position.set(0,s+.1,-n*.15),i.add(x);const m=-n*.15+p/2,f=Di(e-.1,o+.4,r);f.position.set(0,s+.1,m+.05),i.add(f);const w=Bn(.9,u);w.position.set(0,s+o+.45,m),i.add(w);const _=e*.34,v=3.5,T=m+_*.72,b=new M(new Ot(_,_,v,18),a);b.position.set(0,v/2,T),i.add(b);const A=new M(new _i(_+.3,1.8,18),c);A.position.set(0,v+.9,T),i.add(A);const R=new M(new U(1.7,2.35,.25),u);R.position.set(0,1.18,T+_-.02),i.add(R);const S=new M(new U(1.35,2.1,.28),d);S.position.set(0,1.05,T+_),i.add(S);const y=v+1.3,E=new M(new Ot(.62,.68,1,6),l);E.position.set(0,y+.5,T),i.add(E);const z=new M(new Ot(.58,.62,1.1,6),l);z.position.set(0,y+1.55,T),i.add(z);const F=Gr(.7,1.4,l);F.position.set(0,y+2.1,T),i.add(F);const I=Bn(.75,l);I.position.set(0,y+3.5,T),i.add(I);for(let Z=0;Z<4;Z++){const V=new M(new U(2.6,.16,.42),u);V.position.set(0,.08+(3-Z)*.14,T+_+.4+Z*.4),i.add(V)}const O=new M(new U(.55,1.1,.55),u);O.position.set(-_-.7,.55,T+.3),i.add(O);const N=Bn(1.25,d);N.position.set(-_-.7,1.1,T+.3),i.add(N)}function A1(i,t,e){const n=e?e.thickness*.98:Math.max(10,Math.min(14,t.width*.94)),s=e?e.length:Math.max(8,Math.min(12,t.depth*.94)),o=Math.min(10.5,s*.95),r=6.2,a=2.8;e&&(i.rotation.y=eo(e.angle+Math.PI/2,0,-1));const c=(s-o)/2+.35,l=new jt;l.position.set(0,0,c),i.add(l);const d=new H({color:11896139,roughness:.8}),u=new H({color:15857145,roughness:.65}),p=new H({color:4531993,roughness:.68}),h=new H({color:3875604,roughness:.7}),g=new H({color:1976635,roughness:.25,metalness:.25}),x=new H({color:3359061,roughness:.2,metalness:.35}),m=new M(new U(n,r,o),d);m.position.set(0,r/2,0),l.add(m);const f=Hn(n+.4,o+.5,a,!0,p);f.position.set(0,r,0),l.add(f);for(let A=0;A<4;A++){const R=-n*.32+A*(n*.21),S=new M(new U(.95,.18,1.15),x);S.position.set(R,r+a*.52,o*.24),S.rotation.x=.52,l.add(S)}const w=o/2+.04,_=new M(new U(n*.48,2.75,.16),u);_.position.set(-n*.16,1.38,w),l.add(_);const v=new M(new U(n*.26,2.1,.2),h);v.position.set(-n*.24,1.05,w+.02),l.add(v);const T=new M(new U(n*.12,2.3,.2),g);T.position.set(-n*.02,1.15,w+.02),l.add(T);const b=(A,R,S,y)=>{const E=new M(new U(S+.35,y+.35,.14),u);E.position.set(A,R,w),l.add(E);const z=new M(new U(S,y,.18),g);z.position.set(A,R,w+.02),l.add(z)};b(n*.26,1.55,n*.22,1.45),b(-n*.26,4.35,n*.24,1.5),b(-n*.02,4.35,n*.09,1.45),b(n*.26,4.35,n*.22,1.45)}function R1(i,t){const n=[[15.883091,49.100311],[15.883006,49.100219],[15.882948,49.100165],[15.88289,49.100099],[15.882838,49.100033],[15.882809,49.100011],[15.882767,49.099994],[15.882718,49.100006],[15.882683,49.100044],[15.882663,49.100125],[15.882644,49.100203],[15.882611,49.100303],[15.882587,49.100389],[15.882577,49.100451],[15.882573,49.10048],[15.882581,49.100505],[15.882617,49.100518],[15.882693,49.100521],[15.882746,49.100508],[15.88284,49.100464],[15.882914,49.100415],[15.882985,49.100354],[15.883027,49.100327]].map(([T,b])=>Ge(T,b)),s=Ge(vi.ebott.lon,vi.ebott.lat),o=t.getSurfaceHeight(s.x,s.z),r=new jt;r.position.set(s.x,o,s.z);const a=n.map(T=>({x:T.x-s.x,z:T.z-s.z})),c=5.8,l=[{scale:.88,h:.12},{scale:.72,h:c*.28},{scale:.54,h:c*.58},{scale:.34,h:c*.84},{scale:.15,h:c}],d=[],u=[],p=a.length,h=[];for(let T=0;T<l.length;T++){const b=l[T],A=T/(l.length-1),R=[];for(const S of a){const y=S.x*b.scale,E=S.z*b.scale,F=(t.getSurfaceHeight(s.x+y,s.z+E)-o)*(1-A)+b.h;d.push(y,F,E),R.push(F)}h.push(R)}for(let T=0;T<l.length-1;T++){const b=T*p,A=(T+1)*p;for(let R=0;R<p;R++){const S=(R+1)%p;u.push(b+R,b+S,A+R),u.push(b+S,A+S,A+R)}}const g=new Ce;g.setAttribute("position",new re(d,3)),g.setIndex(u),g.computeVertexNormals();const x=new H({color:3046706,roughness:.92,side:de,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),m=new M(g,x);m.castShadow=!0,m.receiveShadow=!0,r.add(m);const f=new H({color:988970,roughness:.95}),w=new M(new Ot(2.3,1.6,.45,16),f);w.position.set(0,c-.12,0),r.add(w);const _=new H({color:6045747,roughness:.9}),v=new H({color:1793568,roughness:.88});for(let T=0;T<8;T++){const b=Math.floor(T/8*p),A=a[b],R=A.x*.56,S=A.z*.56,y=h[2][b],E=new M(new Ot(.18,.25,2.2,7),_);E.position.set(R,y+1,S),r.add(E);const z=new M(new qn(1.75,1),v);z.position.set(R,y+2.8,S),r.add(z)}return i.add(r),{pos:s,baseY:o,peakH:c}}function C1(i,t,e=null){const n=new jt,s=()=>{const mt=document.createElement("canvas");mt.width=256,mt.height=256;const K=mt.getContext("2d");K.fillStyle="#736d65",K.fillRect(0,0,256,256);const j=8,st=8,tt=256/st,ht=256/j,yt=["#c7c1b6","#b8b2a6","#d1cbc0","#aca69b","#bfb9ad","#c2bcb0"];for(let At=0;At<j;At++){const W=At%2*(tt*.5);for(let it=-1;it<=st;it++){const D=it*tt+W+2,Et=At*ht+2,pt=tt-4,Pt=ht-4,St=((At*7+(it+4)*13)%yt.length+yt.length)%yt.length;K.fillStyle=yt[St],K.beginPath(),K.roundRect(D,Et,pt,Pt,4),K.fill(),K.fillStyle="rgba(255,255,255,0.12)",K.fillRect(D+2,Et+1,pt-4,3),K.fillStyle="rgba(0,0,0,0.14)",K.fillRect(D+2,Et+Pt-3,pt-4,2)}}const dt=new Oe(mt);return dt.wrapS=Je,dt.wrapT=Je,dt.colorSpace=pe,dt},o=new H({map:s(),color:16777215,roughness:.9,side:de,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),r=new H({color:9741240,roughness:.78}),a=new H({color:959977,roughness:.15,metalness:.35}),c=new H({color:16043883,roughness:.76}),l=new H({color:16710119,roughness:.7}),d=new H({color:7887944,roughness:.65}),u=new H({color:15381256,roughness:.3,metalness:.75}),p=new H({color:6045747,roughness:.9}),h=new H({color:3046706,roughness:.88}),g=new H({color:10105874,roughness:.75}),x={x:101,z:10.5},m={x:216,z:-38.5},f=Ge(15.89342,49.09417),w=Ge(15.89296,49.09406),_=24,v=[],T=[],b=[];for(let mt=0;mt<=_;mt++){const K=mt/_;for(let j=0;j<=_;j++){const st=j/_,tt=(1-st)*(1-K)*x.x+st*(1-K)*m.x+st*K*f.x+(1-st)*K*w.x,ht=(1-st)*(1-K)*x.z+st*(1-K)*m.z+st*K*f.z+(1-st)*K*w.z,yt=t.getSurfaceHeight(tt,ht)+.14;v.push(tt,yt,ht),T.push(tt*.42,ht*.42)}}for(let mt=0;mt<_;mt++)for(let K=0;K<_;K++){const j=mt*(_+1)+K,st=j+1,tt=j+(_+1),ht=tt+1;b.push(j,tt,st,st,tt,ht)}const A=new Ce;A.setAttribute("position",new re(v,3)),A.setAttribute("uv",new re(T,2)),A.setIndex(b),A.computeVertexNormals();const R=new M(A,o);R.receiveShadow=!0,R.renderOrder=1,n.add(R);const S=new qe({color:16317180,side:de,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3});for(let mt=-11.75;mt<=26.8;mt+=5.5)for(const K of[197,206]){const j=new je(4.4,.14);j.rotateX(-Math.PI/2);const st=new M(j,S);st.position.set(K,t.getSurfaceHeight(K,mt)+.17,mt),st.renderOrder=3,n.add(st)}for(const mt of[194.8,208.2]){const K=new je(.14,38.5,1,14);K.rotateX(-Math.PI/2);const j=K.attributes.position;for(let tt=0;tt<j.count;tt++){const ht=7.5+j.getZ(tt);j.setY(tt,t.getSurfaceHeight(mt,ht)+.17)}const st=new M(K,S);st.position.set(mt,0,7.5),st.renderOrder=3,n.add(st)}const y=Ge(15.892989,49.094367),E=t.getSurfaceHeight(y.x,y.z),z=new M(new Ot(3.2,3.4,.85,8),r);z.position.set(y.x,E+.425,y.z),z.castShadow=!0,z.receiveShadow=!0,n.add(z);const F=new M(new Ot(2.75,2.75,.88,8),a);F.position.set(y.x,E+.45,y.z),n.add(F);const I=new M(new Ot(.45,.55,1.9,8),r);if(I.position.set(y.x,E+.95,y.z),n.add(I),e){const mt=[];for(let K=0;K<8;K++){const j=K/8*Math.PI*2;mt.push({x:y.x+Math.cos(j)*3.4,z:y.z+Math.sin(j)*3.4})}e.addBuilding({minX:y.x-3.4,maxX:y.x+3.4,minZ:y.z-3.4,maxZ:y.z+3.4,roofY:E+2.2,points:mt})}for(const[mt,K]of[[-5.2,-5.2],[5.2,-5.2],[-5.2,5.2],[5.2,5.2]]){const j=y.x+mt,st=y.z+K,tt=t.getSurfaceHeight(j,st),ht=new M(new Ot(.18,.25,2.8,7),p);ht.position.set(j,tt+1.4,st),n.add(ht);const yt=new M(new qn(2.1,1),h);yt.position.set(j,tt+3.8,st),yt.castShadow=!0,n.add(yt),e&&e.addBuilding({minX:j-.35,maxX:j+.35,minZ:st-.35,maxZ:st+.35,roofY:tt+5.5})}for(const[mt,K,j]of[[-7.5,0,Math.PI/2],[7.5,0,Math.PI/2],[0,-7.5,0],[0,7.5,0]]){const st=new M(new U(2,.5,.65),g);if(st.position.set(y.x+mt,E+.35,y.z+K),st.rotation.y=j,n.add(st),e){const tt=j===0?1:.33,ht=j===0?.33:1,yt=y.x+mt,dt=y.z+K;e.addBuilding({minX:yt-tt,maxX:yt+tt,minZ:dt-ht,maxZ:dt+ht,roofY:E+1.1})}}const O=Ge(15.89242,49.09434),N=t.getSurfaceHeight(O.x,O.z);e&&e.addBuilding({minX:O.x-2.3,maxX:O.x+2.3,minZ:O.z-1.7,maxZ:O.z+1.7,roofY:N+12});const Z=new jt;Z.position.set(O.x,N,O.z);const V=new M(new U(4.4,2.4,3.2),c);V.position.set(0,1.2,0),Z.add(V);const at=new M(new U(3.8,1.7,3.28),l);at.position.set(0,1.2,0),Z.add(at);const ft=new M(new U(2.2,2.4,1.8),c);ft.position.set(0,3.6,0),Z.add(ft);for(const mt of[-1.6,1.6]){const K=new M(new U(.95,1.1,.95),l);K.position.set(mt,2.95,0),Z.add(K);const j=new M(new Ot(.28,.35,1.6,8),l);j.position.set(mt,4.3,0),Z.add(j)}for(const mt of[-.52,.52]){const K=new M(new Ot(.26,.32,6.2,12),d);K.position.set(mt,7.9,0),Z.add(K);const j=new M(new Ot(.42,.28,.65,10),u);j.position.set(mt,11.2,0),Z.add(j)}const ot=new M(new qn(.95,1),l);ot.position.set(0,12.1,0),ot.scale.set(1.3,.85,.9),Z.add(ot);const xt=Bn(1.4,u);return xt.position.set(0,12.6,0),Z.add(xt),Z.traverse(mt=>{mt.isMesh&&(mt.castShadow=!0,mt.receiveShadow=!0)}),n.add(Z),i.add(n),[R]}function P1(i,t,e=null){const o=t.getSurfaceHeight(-58.5,-159.5),r=.45,a=new jt;a.position.set(-58.5,o,-159.5),a.rotation.y=r;const c=new H({color:3359061,roughness:.5,metalness:.65}),l=new H({color:1976635,roughness:.55,metalness:.55}),d=6.2;for(const _ of[-4.1,4.1]){const v=new M(new Ot(.22,.26,d,10),c);if(v.position.set(_,d*.5-2,0),v.castShadow=!0,v.receiveShadow=!0,a.add(v),e){const T=Math.cos(r),b=Math.sin(r),A=-58.5+_*T,R=-159.5-_*b;e.addBuilding({minX:A-.3,maxX:A+.3,minZ:R-.3,maxZ:R+.3,roofY:o+10.6})}}const u=11.2,p=6.3,h=4.2+p*.5,g=new M(new U(u+.35,p+.35,.28),l);g.position.set(0,h,0),g.castShadow=!0,g.receiveShadow=!0,a.add(g);const x=new e1().load("./billboard-hala.jpg");x.colorSpace=pe;const m=new H({map:x,emissive:16777215,emissiveMap:x,emissiveIntensity:.35,roughness:.6,metalness:.04}),f=new M(new je(u,p),m);f.position.set(0,h,.16),a.add(f);const w=new M(new je(u,p),m);return w.position.set(0,h,-.16),w.rotation.y=Math.PI,a.add(w),i.add(a),a}function z1(i,t){const e=new jt,n=-121.25,s=-249,o=-33.5/45,r=-30/45,a=-r,c=o,l=15.5,d=42,u=new H({color:4674921,roughness:.9,side:de,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),p=new qe({color:16317180,side:de,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),h=new je(l,d,6,16);h.rotateX(-Math.PI/2);const g=h.attributes.position;for(let v=0;v<g.count;v++){const T=g.getX(v),b=g.getZ(v),A=n+a*T+o*b,R=s+c*T+r*b;g.setXYZ(v,A,t.getSurfaceHeight(A,R)+.21,R)}h.computeVertexNormals();const x=new M(h,u);x.receiveShadow=!0,x.renderOrder=3,e.add(x);const m=-Math.atan2(c,a);for(let v=-19.25;v<=19.3;v+=5.5)for(const T of[-5,5]){const b=n+a*T+o*v,A=s+c*T+r*v,R=new je(4.6,.14);R.rotateX(-Math.PI/2);const S=new M(R,p);S.position.set(b,t.getSurfaceHeight(b,A)+.23,A),S.rotation.y=m,S.renderOrder=4,e.add(S)}for(const v of[-7.4,7.4]){const T=new je(38.5,.14,14,1);T.rotateX(-Math.PI/2);const b=T.attributes.position;for(let R=0;R<b.count;R++){const S=b.getX(R),y=n+a*v+o*S,E=s+c*v+r*S;b.setXYZ(R,y,t.getSurfaceHeight(y,E)+.23,E)}const A=new M(T,p);A.renderOrder=4,e.add(A)}const f=[],w=Math.atan2(a,c),_=Math.atan2(-a,-c);for(let v=-16.5;v<=16.6;v+=5.5)f.push({x:n+a*-5+o*v,z:s+c*-5+r*v,h:w}),f.push({x:n+a*5+o*v,z:s+c*5+r*v,h:_});return i.add(e),{groundMesh:x,slots:f}}function I1(i,t,e=null){const n=new jt,s=(u,p,h,g)=>{const x=document.createElement("canvas");x.width=512,x.height=256;const m=x.getContext("2d");m.fillStyle=p,m.fillRect(0,0,512,256),m.fillStyle=h,m.fillRect(0,0,512,46),m.fillStyle=g,m.font="bold 26px system-ui, sans-serif",m.textAlign="center",m.textBaseline="middle",m.fillText(u,256,24);const f=8,w=4,_=18,v=58,T=(512-_*2)/f,b=(244-v)/w;for(let y=0;y<w;y++)for(let E=0;E<f;E++){if(E===3&&(y===1||y===2))continue;const z=_+E*T+3,F=v+y*b+3;m.fillStyle="#e2e8f0",m.fillRect(z,F,T-6,b-6),m.strokeStyle="#475569",m.lineWidth=2,m.strokeRect(z,F,T-6,b-6)}const A=_+3*T+4,R=v+b+4;m.fillStyle="#0f172a",m.fillRect(A,R,T-8,b*2-8),m.fillStyle="#38bdf8",m.fillRect(A+6,R+8,T-20,b-6);const S=new Oe(x);return S.colorSpace=pe,S},o=-91.8,r=-222.5,a=[{x:-87,z:-230.6,rotY:Math.atan2(8.9,-11.6)+Math.PI,brand:"AlzaBox",main:"#15803d",accent:"#84cc16",text:"#0f172a",bodyColor:1467700},{x:-88.2,z:-219.2,rotY:Math.atan2(o- -88.2,r- -219.2),brand:"GLS Box",main:"#0c236e",accent:"#f59e0b",text:"#0f172a",bodyColor:662617},{x:-99.5,z:-215.2,rotY:Math.atan2(o- -99.5,r- -215.2),brand:"Z-BOX",main:"#b91c1c",accent:"#f8fafc",text:"#b91c1c",bodyColor:10033947}],c=5,l=2.25,d=.78;for(const u of a){const p=t.getSurfaceHeight(u.x,u.z),h=new jt;h.position.set(u.x,p,u.z),h.rotation.y=u.rotY;const g=new H({color:u.bodyColor,roughness:.55,metalness:.15}),x=new H({map:s(u.brand,u.main,u.accent,u.text),roughness:.5,metalness:.1}),m=new M(new U(c,l+.5,d),g);m.position.set(0,l*.5-.25,0),m.castShadow=!0,m.receiveShadow=!0,h.add(m);const f=new M(new je(c-.08,l-.08),x);f.position.set(0,l*.5,d*.5+.015),h.add(f);const w=new M(new U(c+.16,.08,d+.25),g);if(w.position.set(0,l+.04,.06),w.castShadow=!0,h.add(w),n.add(h),e){const _=Math.cos(u.rotY),v=Math.sin(u.rotY),T=c*.5,b=d*.5,A=[[-T,-b],[T,-b],[T,b],[-T,b]].map(([y,E])=>({x:u.x+y*_+E*v,z:u.z-y*v+E*_})),R=A.map(y=>y.x),S=A.map(y=>y.z);e.addBuilding({minX:Math.min(...R),maxX:Math.max(...R),minZ:Math.min(...S),maxZ:Math.max(...S),roofY:p+l+.1,points:A})}}return i.add(n),n}function L1(i,t,e=null){const n=new jt,s=new H({color:1976635,roughness:.5,metalness:.4}),o=new H({color:3718648,roughness:.15,metalness:.2,transparent:!0,opacity:.55}),r=new H({color:10105874,roughness:.75}),a=[{x:-63,z:-211.5,rotY:-2.17},{x:-76.8,z:-222,rotY:1.15},{x:-80.2,z:-235.5,rotY:2.35},{x:-92.5,z:-246.8,rotY:2.35}];for(const c of a){const l=t.getSurfaceHeight(c.x,c.z),d=new jt;d.position.set(c.x,l,c.z),d.rotation.y=c.rotY;const u=new M(new U(6.8,.14,2.1),s);u.position.set(0,2.55,0),u.rotation.x=.08,u.castShadow=!0,d.add(u);const p=new M(new U(6.5,2.35,.08),o);p.position.set(0,1.25,-.85),d.add(p);const h=new M(new U(3.4,.1,.45),r);h.position.set(0,.48,-.45),d.add(h);for(const g of[-3.1,0,3.1]){const x=new M(new U(.12,2.75,.12),s);x.position.set(g,1.25,-.85),x.castShadow=!0,d.add(x)}if(n.add(d),e){const g=Math.cos(c.rotY),x=Math.sin(c.rotY),m=3.25,f=.25,w=[[-m,-.85-f],[m,-.85-f],[m,-.85+f],[-m,-.85+f]].map(([T,b])=>({x:c.x+T*g+b*x,z:c.z-T*x+b*g})),_=w.map(T=>T.x),v=w.map(T=>T.z);e.addBuilding({minX:Math.min(..._),maxX:Math.max(..._),minZ:Math.min(...v),maxZ:Math.max(...v),roofY:l+2.7,points:w})}}return i.add(n),n}function D1(){const i=new Td,t=new Gd(8);i.background=new le(2300438),i.fog=new kr(2826267,.008);const e=new Nd(16776171,7886138,1.5);i.add(e);const n=new Fd(16775149,.85);n.position.set(-8,24,6),i.add(n);const s=16,o=14,r=15,a=5.5,c=new H({color:16116694,roughness:.72,side:de}),l=new H({color:14262339,roughness:.65}),d=new H({color:12157812,roughness:.42}),u=new H({color:16436245,roughness:.25,metalness:.8}),p=new H({color:8917815,roughness:.88}),h=new H({color:3875604,roughness:.75}),g=new H({color:16317180,roughness:.5}),x=new H({color:2696484,roughness:.55}),m=new qe({color:16708551}),f=document.createElement("canvas");f.width=256,f.height=256;const w=f.getContext("2d");for(let J=0;J<4;J++)for(let rt=0;rt<4;rt++)w.fillStyle=(rt+J)%2===0?"#f5ebe0":"#8c4a32",w.fillRect(rt*64,J*64,64,64);const _=new Oe(f);_.wrapS=Je,_.wrapT=Je,_.colorSpace=pe,_.repeat.set(14,14);const v=new H({map:_,roughness:.42}),T=new M(new Ot(s+.5,s+.5,.2,32),v);T.scale.set(1,1,o/s),T.position.set(0,-.1,0),i.add(T);const b=12,A=12,R=s+b*.42,S=new M(new U(b,.2,A),v);S.position.set(R,-.1,0),i.add(S);const y=document.createElement("canvas");y.width=512,y.height=256;const E=y.getContext("2d");E.fillStyle="#eadcc8",E.fillRect(0,0,512,256);const z=E.createLinearGradient(0,0,0,74);z.addColorStop(0,"#c29b70"),z.addColorStop(.5,"#9f7b65"),z.addColorStop(1,"#dec9ab"),E.fillStyle=z,E.fillRect(0,0,512,74);for(let J=0;J<4;J++){const rt=J*128;E.fillStyle="#b98374",E.fillRect(rt+6,74,24,182),E.fillStyle="#d4af37",E.fillRect(rt+4,74,28,12),E.fillStyle="#6b4f3b",E.fillRect(rt+48,114,54,92)}const F=new Oe(y);F.wrapS=Je,F.colorSpace=pe,F.repeat.set(3,1);const I=new H({map:F,roughness:.7,side:en}),O=.42,N=new M(new Ot(s,s,r,32,1,!0,Math.PI/2+O,Math.PI*2-O*2),I);N.scale.set(1,1,o/s),N.position.set(0,r/2,0),i.add(N);const Z=new M(new Ot(s*.85,s,.9,32,1,!0),l);Z.material=new H({color:14262339,roughness:.6,side:de}),Z.scale.set(1,1,o/s),Z.position.set(0,r,0),i.add(Z);const V=s*.84,at=o*.84,ft=new M(new Ot(V,V,a,32,1,!0),c);ft.scale.set(1,1,at/V),ft.position.set(0,r+a/2,0),i.add(ft);for(let J=0;J<10;J++){const rt=J/10*Math.PI*2,gt=new M(new U(1.8,3.2,.25),m);gt.position.set(Math.cos(rt)*(V-.15),r+a/2,Math.sin(rt)*(at-.15)),gt.rotation.y=-rt+Math.PI/2,i.add(gt)}const ot=document.createElement("canvas");ot.width=512,ot.height=512;const xt=ot.getContext("2d"),mt=xt.createRadialGradient(256,256,28,256,256,256);mt.addColorStop(0,"#fef3c7"),mt.addColorStop(.35,"#e6b87d"),mt.addColorStop(.7,"#9c6b4e"),mt.addColorStop(1,"#6b4c3b"),xt.fillStyle=mt,xt.fillRect(0,0,512,512),xt.strokeStyle="rgba(250, 204, 21, 0.5)",xt.lineWidth=6;for(let J=80;J<=230;J+=50)xt.beginPath(),xt.arc(256,256,J,0,Math.PI*2),xt.stroke();const K=new Oe(ot);K.colorSpace=pe;const j=new H({map:K,roughness:.65,side:en}),st=new M(new Be(V,32,16,0,Math.PI*2,0,Math.PI*.5),j);st.scale.set(1,.85,at/V),st.position.set(0,r+a,0),i.add(st);for(let J=0;J<10;J++){const rt=J/10*Math.PI*2;if(Math.abs(Math.sin(rt))<.25)continue;const gt=Math.cos(rt)*(s-.7),ct=Math.sin(rt)*(o-.7),Dt=new M(new U(1.1,r,.9),d);Dt.position.set(gt,r/2,ct),Dt.rotation.y=-rt+Math.PI/2,i.add(Dt);const bt=new M(new U(1.35,.9,1.15),u);bt.position.set(gt,r-.5,ct),bt.rotation.y=-rt+Math.PI/2,i.add(bt)}const tt=new M(new U(s*2.15,.04,2.3),p);tt.position.set(2.5,.02,0),i.add(tt);for(const J of[-1,1])for(let rt=0;rt<7;rt++){const gt=-s*.55+rt*2.2,ct=J*3.5,Dt=new M(new U(.65,.55,4),h);Dt.position.set(gt,.28,ct),i.add(Dt);const bt=new M(new U(.14,1.05,4),h);bt.position.set(gt-.28,.55,ct),i.add(bt),t.addBuilding({minX:gt-.38,maxX:gt+.34,minZ:ct-2,maxZ:ct+2,roofY:.65})}const ht=s*.72,yt=-o*.48,dt=new M(new Ot(.28,.35,3,8),d);dt.position.set(ht,1.5,yt),i.add(dt),t.addBuilding({minX:ht-.45,maxX:ht+.45,minZ:yt-.45,maxZ:yt+.45,roofY:3});const At=new M(new Ot(1,.65,2.1,8),u);At.position.set(ht,3.8,yt),i.add(At);const W=new M(new _i(1.25,1.1,8),u);W.position.set(ht,6.4,yt),i.add(W);const it=new M(new U(.6,r,A),c);it.position.set(R+b/2,r/2,0),i.add(it);for(const J of[-1,1]){const rt=new M(new U(b,r,.6),c);rt.position.set(R,r/2,J*(A/2)),i.add(rt)}const D=new M(new U(b,.4,A),c);D.position.set(R,r,0),i.add(D);const Et=new M(new U(6.8,.45,A*.78),p);Et.position.set(R+1.4,.225,0),i.add(Et);const pt=new M(new U(1.5,1.25,3.8),g);pt.position.set(R+2.6,1.05,0),i.add(pt),t.addBuilding({minX:R+1.85,maxX:R+3.35,minZ:-1.9,maxZ:1.9,roofY:1.7});const Pt=new M(new U(.95,1.9,1.2),u);Pt.position.set(R+3.4,2.3,0),i.add(Pt);const St=new M(new U(.5,9.8,5.2),u);St.position.set(R+b/2-.55,6.4,0),i.add(St);const Vt=new M(new U(.55,8.8,4.3),x);Vt.position.set(R+b/2-.6,6.4,0),i.add(Vt);for(const J of[-1,1]){const rt=new M(new Ot(.35,.48,2.8,8),g);rt.position.set(R+4,3.2,J*3.2),i.add(rt)}const zt=new M(new U(.4,4.4,3),h);zt.position.set(-s+.25,2.2,0),i.add(zt);const L=new Ir(16770229,2.8,50,1);L.position.set(0,13,0),i.add(L);const P=new Ir(16772565,3,36,1);return P.position.set(R,8,0),i.add(P),{scene:i,spawnPos:new X(-11.5,0,0),collisionWorld:t,rx:s,rz:o}}function U1(i,t,e=null){const n=new jt,s=-356,o=9.5,r=104.97,a=59.22,c=.625875,l=Math.cos(c),d=Math.sin(c),u=(W,it)=>({x:s+W*l-it*d,z:o+W*d+it*l}),p=r/2,h=a/2+1.2,g=h+6.8,x=document.createElement("canvas");x.width=512,x.height=128;const m=x.getContext("2d");m.fillStyle="#a63a2b",m.fillRect(0,0,512,128),m.fillStyle="rgba(255,255,255,0.82)";for(let W=0;W<=6;W++){const it=Math.round(W/6*124)+1;m.fillRect(0,it,512,W===0||W===6?3:2)}const f=new Oe(x);f.wrapS=Je,f.repeat.set(16,1),f.colorSpace=pe;const w=new H({map:f,roughness:.88,side:de,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),_=[],v=12,T=24;for(let W=0;W<v;W++){const it=-p+W/v*r;_.push({cx:it,cz:0,nx:0,nz:1,u:W/v})}for(let W=0;W<T;W++){const it=Math.PI/2-W/T*Math.PI;_.push({cx:p,cz:0,nx:Math.cos(it),nz:Math.sin(it),u:1+W/T})}for(let W=0;W<v;W++){const it=p-W/v*r;_.push({cx:it,cz:0,nx:0,nz:-1,u:2+W/v})}for(let W=0;W<T;W++){const it=-Math.PI/2-W/T*Math.PI;_.push({cx:-p,cz:0,nx:Math.cos(it),nz:Math.sin(it),u:3+W/T})}const b=_.length,A=[],R=[],S=[];for(let W=0;W<=b;W++){const it=_[W%b],D=W===b?4:it.u,Et=u(it.cx+it.nx*h,it.cz+it.nz*h),pt=u(it.cx+it.nx*g,it.cz+it.nz*g);A.push(Et.x,t.getSurfaceHeight(Et.x,Et.z)+.14,Et.z),A.push(pt.x,t.getSurfaceHeight(pt.x,pt.z)+.14,pt.z),R.push(D,0,D,1)}for(let W=0;W<b;W++){const it=W*2,D=it+1,Et=it+2,pt=it+3;S.push(it,D,Et,D,pt,Et)}const y=new Ce;y.setAttribute("position",new re(A,3)),y.setAttribute("uv",new re(R,2)),y.setIndex(S),y.computeVertexNormals();const E=new M(y,w);E.receiveShadow=!0,E.renderOrder=2,n.add(E);const z=new H({color:6583435,roughness:.9,side:de,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});for(const W of[-1,1]){const it=[],D=[];for(let Vt=0;Vt<=6;Vt++){const zt=Vt/6*h;for(let L=0;L<=T;L++){const P=W===1?-Math.PI/2+L/T*Math.PI:Math.PI/2+L/T*Math.PI,J=u(W*p+Math.cos(P)*zt,Math.sin(P)*zt);it.push(J.x,t.getSurfaceHeight(J.x,J.z)+.16,J.z)}}const pt=T+1;for(let Vt=0;Vt<6;Vt++)for(let zt=0;zt<T;zt++){const L=Vt*pt+zt,P=L+1,J=L+pt,rt=J+1;D.push(L,P,J,P,rt,J)}const Pt=new Ce;Pt.setAttribute("position",new re(it,3)),Pt.setIndex(D),Pt.computeVertexNormals();const St=new M(Pt,z);St.receiveShadow=!0,St.renderOrder=3,n.add(St)}const F=document.createElement("canvas");F.width=1024,F.height=512;const I=F.getContext("2d");for(let W=0;W<16;W++)I.fillStyle=W%2===0?"#3f7d3a":"#4a8b44",I.fillRect(W*64,0,64,512);I.strokeStyle="rgba(255,255,255,0.92)",I.lineWidth=5;const O=18;I.strokeRect(O,O,1024-O*2,512-O*2),I.beginPath(),I.moveTo(512,O),I.lineTo(512,512-O),I.stroke(),I.beginPath(),I.arc(512,256,72,0,Math.PI*2),I.stroke(),I.fillStyle="#ffffff",I.beginPath(),I.arc(512,256,6,0,Math.PI*2),I.fill();for(const W of[-1,1]){const it=W===-1?O:1024-O;I.strokeRect(W===-1?it:it-145,116,145,280),I.strokeRect(W===-1?it:it-52,188,52,136),I.beginPath(),I.arc(it-W*98,256,56,W===-1?-.65:Math.PI-.65,W===-1?.65:Math.PI+.65),I.stroke()}const N=new Oe(F);N.colorSpace=pe;const Z=new H({map:N,roughness:.9,side:de,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),V=new je(r,a,16,10);V.rotateX(-Math.PI/2);const at=V.attributes.position;for(let W=0;W<at.count;W++){const it=at.getX(W),D=at.getZ(W),Et=u(it,D);at.setXYZ(W,Et.x,t.getSurfaceHeight(Et.x,Et.z)+.19,Et.z)}V.computeVertexNormals();const ft=new M(V,Z);ft.receiveShadow=!0,ft.renderOrder=4,n.add(ft);const ot=new H({color:16317180,roughness:.35}),xt=new H({color:14870768,roughness:.8,transparent:!0,opacity:.45,side:de});for(const W of[-1,1]){const pt=u(W*(p-.6),0),Pt=t.getSurfaceHeight(pt.x,pt.z)+.19,St=new jt;St.position.set(pt.x,Pt,pt.z),St.rotation.y=-c+(W===1?0:Math.PI);for(const L of[-1,1]){const P=new M(new Ot(.08,.08,2.44,8),ot);P.position.set(0,2.44/2,L*(7.32/2)),St.add(P)}const Vt=new M(new Ot(.08,.08,7.32+.16,8),ot);Vt.rotation.x=Math.PI/2,Vt.position.set(0,2.44,0),St.add(Vt);const zt=new M(new je(7.32,2.44),xt);zt.rotation.y=Math.PI/2,zt.position.set(1.6,2.44/2,0),St.add(zt),n.add(St)}const mt=new H({color:14075817,roughness:.92,side:de,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),K=new H({color:15195331,roughness:.9,side:de,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),j=[[-108,-10],[-91,-18],[-94,14]],st=new un;j.forEach(([W,it],D)=>{const Et=u(W,it);D===0?st.moveTo(Et.x,-Et.z):st.lineTo(Et.x,-Et.z)}),st.closePath();const tt=new Bi(st);tt.rotateX(-Math.PI/2);const ht=tt.attributes.position;for(let W=0;W<ht.count;W++)ht.setY(W,t.getSurfaceHeight(ht.getX(W),ht.getZ(W))+.06);tt.computeVertexNormals();const yt=new M(tt,mt);yt.receiveShadow=!0,n.add(yt);for(const[W,it,D]of[[-98,-6,3.6],[-96,3,4.4]]){const Et=u(W,it),pt=new Bo(D,20);pt.rotateX(-Math.PI/2);const Pt=new M(pt,K);Pt.position.set(Et.x,t.getSurfaceHeight(Et.x,Et.z)+.08,Et.z),n.add(Pt)}const dt=new H({color:9741240,roughness:.75}),At=new H({color:3359061,roughness:.6});for(const[W,it,D,Et,pt]of[[0,g+3.2,34,3.6,2.2],[-18,-40.01,6,1.8,2.1],[18,-40.01,6,1.8,2.1]]){const Pt=u(W,it),St=t.getSurfaceHeight(Pt.x,Pt.z),Vt=new M(new U(D,pt,Et),dt);Vt.position.set(Pt.x,St+pt/2,Pt.z),Vt.rotation.y=-c,Vt.castShadow=!0,Vt.receiveShadow=!0,n.add(Vt);const zt=new M(new U(D+.4,.25,Et+.5),At);if(zt.position.set(Pt.x,St+pt+.15,Pt.z),zt.rotation.y=-c,n.add(zt),e){const L=D/2,P=Et/2,J=[u(W-L,it-P),u(W+L,it-P),u(W+L,it+P),u(W-L,it+P)];let rt=1/0,gt=-1/0,ct=1/0,Dt=-1/0;for(const bt of J)bt.x<rt&&(rt=bt.x),bt.x>gt&&(gt=bt.x),bt.z<ct&&(ct=bt.z),bt.z>Dt&&(Dt=bt.z);e.addBuilding({minX:rt,maxX:gt,minZ:ct,maxZ:Dt,minY:St-.5,maxY:St+pt+.5,roofY:St+pt+.5,points:J})}}return i.add(n),n}const Dn={minLat:49.08,maxLat:49.108,minLon:15.87,maxLon:15.915},N1="https://ags.cuzk.gov.cz/arcgis1/services/ORTOFOTO_WM/MapServer/WMSServer";function Vd(i,t){const{lon:e,lat:n}=Hd(i,t),s=(e-Dn.minLon)/(Dn.maxLon-Dn.minLon),o=(n-Dn.minLat)/(Dn.maxLat-Dn.minLat),r=s>=0&&s<=1&&o>=0&&o<=1;return{u:Math.max(0,Math.min(1,s)),v:Math.max(0,Math.min(1,o)),inside:r}}async function O1(){const e=document.createElement("canvas");e.width=1024*4,e.height=1024*4;const n=e.getContext("2d"),s=(Dn.maxLat-Dn.minLat)/4,o=(Dn.maxLon-Dn.minLon)/4,r=[];for(let a=0;a<4;a++)for(let c=0;c<4;c++){const l=Dn.maxLat-a*s,d=l-s,u=Dn.minLon+c*o,p=u+o,h=`${N1}?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=0&STYLES=&CRS=EPSG:4326&BBOX=${d.toFixed(6)},${u.toFixed(6)},${l.toFixed(6)},${p.toFixed(6)}&WIDTH=1024&HEIGHT=1024&FORMAT=image/jpeg`;r.push(F1(h).then(g=>{n.drawImage(g,c*1024,a*1024,1024,1024)}))}try{await Promise.all(r);const a=new Oe(e);return a.colorSpace=pe,a.anisotropy=4,a.needsUpdate=!0,a}catch{return null}}function F1(i){return new Promise((t,e)=>{const n=new Image;n.crossOrigin="anonymous",n.onload=()=>t(n),n.onerror=()=>e(new Error("WMS image load failed")),n.src=i})}const Ih={primary:{width:9,texType:"asphalt_marked",yOffset:.28},secondary:{width:7.5,texType:"asphalt_marked",yOffset:.26},tertiary:{width:6.5,texType:"asphalt_marked",yOffset:.24},residential:{width:5.2,texType:"asphalt_plain",yOffset:.22},living_street:{width:4.6,texType:"asphalt_plain",yOffset:.21},unclassified:{width:4.8,texType:"asphalt_plain",yOffset:.21},service:{width:3.6,texType:"asphalt_plain",yOffset:.19},track:{width:3,texType:"track",yOffset:.18},footway:{width:1.8,texType:"footway",yOffset:.16},path:{width:1.6,texType:"footway",yOffset:.16},cycleway:{width:2.2,texType:"track",yOffset:.18}},B1={ochre:"#e2a83b",terracotta:"#b84528",cream:"#f5ebd6",beige:"#e6d7b9",grey:"#94a3b8",gray:"#94a3b8",brown:"#7c4a2d",red:"#b91c1c",yellow:"#f4cf6b",orange:"#ea580c",white:"#f8fafc",black:"#1e293b",green:"#15803d",blue:"#1d4ed8"};async function k1(i,t,e){var E,z,F;let n=null,s="map.geojson";for(const I of["map.geojson","/map.geojson","game/dist/map.geojson","/game/dist/map.geojson","game/public/map.geojson","/game/public/map.geojson","export.geojson","/export.geojson"])try{const O=await fetch(I);if(O.ok){const N=await O.json();if((E=N==null?void 0:N.features)!=null&&E.length){n=N,s=I;break}}}catch{}if(!n)throw new Error("Nepodařilo se načíst map.geojson ani export.geojson");const o=[];for(const I of n.features){const O=I.properties||{},N=I.geometry;if((N==null?void 0:N.type)==="LineString"&&O.waterway&&((z=N.coordinates)==null?void 0:z.length)>=2){const Z=O.waterway==="river",V=Z?5.5:2.1,at=Z?3.2:2.2,ft=Z?1.45:.95,ot=N.coordinates.map(([tt,ht])=>Ge(tt,ht)),xt=[];let mt=1/0,K=-1/0,j=1/0,st=-1/0;for(let tt=0;tt<ot.length;tt++){const ht=ot[tt];if(ht.x<mt&&(mt=ht.x),ht.x>K&&(K=ht.x),ht.z<j&&(j=ht.z),ht.z>st&&(st=ht.z),tt<ot.length-1){const yt=ot[tt+1],dt=yt.x-ht.x,At=yt.z-ht.z,W=dt*dt+At*At;W>1e-4&&xt.push({ax:ht.x,az:ht.z,dx:dt,dz:At,lenSq:W})}}if(xt.length>0){const tt=V+at+2;o.push({minX:mt-tt,maxX:K+tt,minZ:j-tt,maxZ:st+tt,halfWidth:V,bankWidth:at,depth:ft,segs:xt})}}}t.setWaterways(o);const r=new Map,a=new Map,c=[],l=new Map,d=[],u=[],p=[],h=[],g=[],x=[],m=new jt,f=new jt;let w=0,_=0,v=0,T=0;for(const I of n.features){const O=I.properties||{},N=I.geometry;if(!(!N||!N.coordinates)){if(N.type==="Polygon"&&O.building){if(I.id==="way/1053581828"||I.id==="way/1053581829")continue;const Z=N.coordinates[0];if(!Z||Z.length<4)continue;const V=Z.slice(0,-1).map(([ct,Dt])=>Ge(ct,Dt));if(I.id==="way/358381417")for(const ct of V)ct.x-=.25,ct.z+=1.1;const at=gr(V),ft=t.getHeight(at.centerX,at.centerZ),ot=h1(I.id,O,{x:at.centerX,z:at.centerZ});let xt=null;if(ot==="od_rokyta"){const kt=-15.110000000000007,se=Math.hypot(-14.11,kt),It=-kt/se,Gt=-14.11/se,te=5.74*It+-50.87*Gt,ee=V1(V,It,Gt,te+1.8);ee&&ee.length>=3&&(xt=ee)}const mt=X1(V),K=Math.hypot(at.centerX,at.centerZ),j=Math.abs(Math.sin(at.centerX*12.9898+at.centerZ*78.233)*43758.5453)%1,st=ot==="hotel_opera"?"hotel_opera":ot==="radnice"?"radnice":Y1(O,mt,K),tt=ot==="zs_breziny"?12.8:ot==="k_raji_405"?5.8:ot==="radnice"?8.8:ot==="stara_zbrojnice"?6.8:ot==="od_rokyta"?8.6:ot==="hotel_opera"?11.2:Z1(O,st,mt),ht=xt||V,yt=xt?gr(ht):at,dt=ot==="kostel"?34:ot==="zamek"?19.5:ot==="nadrazi"?11.5:tt,At=ot&&ot!=="zs_breziny"&&ot!=="k_raji_405"&&ot!=="radnice"&&ot!=="stara_zbrojnice"&&ot!=="od_rokyta"&&ot!=="hotel_opera";if(ot!=="zamek"&&e.addBuilding({minX:yt.minX,maxX:yt.maxX,minZ:yt.minZ,maxZ:yt.maxZ,points:ht,roofY:ft+(ot?dt:tt),skipRoofBox:!!At}),ot){const ct=Rh(V);if(m.add(d1(ot,at,ft,ct,e)),O.name){const Dt=O.name.replace(/\s*\(ve výstavbě\)/i,""),bt=ot==="kostel"?ft+51:ft+34;f.add(zc(Dt,ct.centerX,bt,ct.centerZ))}if(T++,ot!=="zs_breziny"&&ot!=="k_raji_405"&&ot!=="radnice"&&ot!=="stara_zbrojnice"&&ot!=="od_rokyta"&&ot!=="hotel_opera")continue}const W=ot==="zs_breziny"?W1(V,Ge(15.8898,49.09434).z):V;if(!W||W.length<3)continue;const it=ot==="hotel_opera"||ot==="radnice"?new le(16777215):Lh(O["building:colour"],q1(st,j)),D=ct=>{if(!ct)return;Ta(ct,it);let Dt=r.get(st);Dt||(Dt=[],r.set(st,Dt)),Dt.push(ct)};let Et=ft;for(const ct of W){const Dt=t.getSurfaceHeight(ct.x,ct.z);Dt<Et&&(Et=Dt)}const pt=Et-1.2;if(xt){D(Aa(xt,pt,ft+3.4-pt,3.4)),D(Aa(V,ft+3.4,tt+.5-3.4,tt-3.4));const ct=Math.hypot(-8.37-5.74,-65.98- -50.87),Dt=new jt,bt=new H({color:13358561,roughness:.9,side:de}),kt=new qe({color:16707722}),se=new M(new U(5.2,.25,ct+1.2),bt);se.position.set((-8.37+5.74)/2-1.1,ft+3.4,(-65.98+-50.87)/2+1),se.rotation.y=Math.atan2(-8.37-5.74,-65.98- -50.87),Dt.add(se);for(const It of[-.32,0,.32]){const Gt=new M(new U(1.1,.08,.35),kt);Gt.position.set(0,-.15,It*ct),se.add(Gt)}i.add(Dt)}else D(Aa(W,pt,ft+tt-pt,tt));const Pt=I.id==="way/358383658"?"flat":K1(O,st),St=Rh(W),Vt=mt/Math.max(1,St.length*St.thickness),zt=W.length>10||Vt<.78,L=Pt==="flat"||zt,P=Math.min(3.6,Math.max(1.5,St.thickness*.24)),J=L?9741240:12076328,rt=Lh(O["roof:colour"],J);let gt=null;if(L?gt=((F=Uh(W,ft+tt))==null?void 0:F.toNonIndexed())||null:Pt==="gabled"?gt=$1(W,St,ft+tt,P):gt=J1(W,St,ft+tt,P),gt){if(Vd(at.centerX,at.centerZ).inside){const kt=gt.clone();H1(kt),Ta(kt,new le(16777215)),c.push(kt)}Ta(gt,rt);const Dt=L?"flat":"tile";let bt=a.get(Dt);bt||(bt=[],a.set(Dt,bt)),bt.push(gt)}O.name&&!ot&&f.add(zc(O.name,at.centerX,ft+tt+6.5,at.centerZ)),w++}else if(N.type==="LineString"&&O.highway){if(I.id==="way/1424222923"||I.id==="way/1424222924")continue;const Z=Ih[O.highway]||Ih.residential,V=N.coordinates.map(([ot,xt])=>Ge(ot,xt));if(O.highway==="service"&&V.some(ot=>ot.x>=145&&ot.x<=228&&ot.z>=-32&&ot.z<=42))continue;const at=O.bridge==="yes"?.42:0,ft=Dh(V,Z.width,Z.yOffset+at,t);if(ft){let ot=l.get(Z.texType);ot||(ot=[],l.set(Z.texType,ot)),ot.push(ft),_++}if(["primary","secondary","tertiary","residential","unclassified"].includes(O.highway)){let ot=0;for(let xt=1;xt<V.length;xt++)ot+=Math.hypot(V[xt].x-V[xt-1].x,V[xt].z-V[xt-1].z);ot>=18&&(d.push(V),["primary","secondary","tertiary","unclassified"].includes(O.highway)&&u.push({pts:V,width:Z.width}))}}else if(N.type==="LineString"&&O.waterway){const Z=O.waterway==="river",V=Z?11:4.2,at=Z?.62:.48,ft=N.coordinates.map(([xt,mt])=>Ge(xt,mt)),ot=Dh(ft,V,at,t);ot&&(p.push(ot),h.push({pts:ft,width:V}),v++)}else if(N.type==="Polygon"&&O.natural==="water"){const Z=N.coordinates[0];if(Z&&Z.length>=4){const V=Z.slice(0,-1).map(([xt,mt])=>Ge(xt,mt)),at=gr(V),ft=t.getSurfaceHeight(at.centerX,at.centerZ)+.22,ot=Uh(V,ft);ot&&(p.push(ot),v++)}}else if(N.type==="Polygon"&&O.leisure==="park"){const Z=N.coordinates[0];if(Z&&Z.length>=4){const V=Z.slice(0,-1).map(([ot,xt])=>Ge(ot,xt)),at=gr(V),ft=G1(V,at,.15,t);ft&&(g.push(ft),x.push(V))}}}}for(const[I,O]of r.entries()){const N=zs(O,!1);if(!N)continue;const Z=new H({map:o1(I),vertexColors:!0,roughness:.85,metalness:.04,side:de}),V=new M(N,Z);V.castShadow=!0,V.receiveShadow=!0,i.add(V)}const b=new jt;for(const[I,O]of a.entries()){const N=zs(O,!1);if(!N)continue;const Z=new H({map:ki(I),vertexColors:!0,roughness:.78,metalness:.05,side:de}),V=new M(N,Z);V.castShadow=!0,V.receiveShadow=!0,b.add(V)}i.add(b);const A=new jt;if(A.visible=!1,c.length>0){const I=zs(c,!1);if(I){const O=new H({color:16777215,roughness:.82,metalness:.04,side:de}),N=new M(I,O);N.position.y=.03,N.castShadow=!0,N.receiveShadow=!0,A.add(N),i.add(A),O1().then(Z=>{Z&&(O.map=Z,O.needsUpdate=!0,A.visible=!0)})}}const R=[];for(const[I,O]of l.entries()){const N=zs(O,!1);if(!N)continue;const Z=I==="asphalt_marked",V=I==="asphalt_plain",at=Z?-4:V?-3:-2,ft=new H({map:r1(I),roughness:.9,metalness:.03,side:de,polygonOffset:!0,polygonOffsetFactor:at,polygonOffsetUnits:at}),ot=new M(N,ft);ot.receiveShadow=!0,ot.renderOrder=Z?4:V?3:2,i.add(ot),R.push(ot)}if(p.length>0){const I=zs(p,!1);if(I){const O=new H({color:165063,roughness:.2,metalness:.35,side:de,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),N=new M(I,O);N.receiveShadow=!0,N.renderOrder=3,i.add(N)}}if(g.length>0){const I=zs(g,!1);if(I){const O=new H({color:1409085,roughness:.95,side:de,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),N=new M(I,O);N.receiveShadow=!0,N.renderOrder=1,i.add(N)}}if(u.length>0){const I=[],O=new Map,N=16,Z=(ot,xt)=>{const mt=Math.floor(ot/N),K=Math.floor(xt/N);for(let j=-1;j<=1;j++)for(let st=-1;st<=1;st++){const tt=O.get(`${mt+j},${K+st}`);if(tt){for(const ht of tt)if((ht.x-ot)*(ht.x-ot)+(ht.z-xt)*(ht.z-xt)<169)return!0}}return!1},V=(ot,xt,mt,K)=>{const j=Math.floor(ot/N),st=Math.floor(xt/N),tt=`${j},${st}`;let ht=O.get(tt);ht||(ht=[],O.set(tt,ht)),ht.push({x:ot,z:xt}),I.push({x:ot,z:xt,sc:mt,shade:K})};let at=1337;const ft=()=>(at=at*1664525+1013904223>>>0,at/4294967296);for(const ot of u){const xt=ot.pts,mt=ot.width*.5+3.4;let K=12;for(let j=1;j<xt.length;j++){const st=xt[j-1],tt=xt[j],ht=tt.x-st.x,yt=tt.z-st.z,dt=Math.hypot(ht,yt);if(dt<1)continue;const At=ht/dt,W=yt/dt,it=-W,D=At;let Et=K;for(;Et<dt;){const pt=st.x+At*Et,Pt=st.z+W*Et;if(!(pt>=-520&&pt<=620&&Pt>=-480&&Pt<=580)&&Math.abs(pt)<4200&&Math.abs(Pt)<4200)for(const Vt of[-1,1]){if(ft()<.18)continue;const zt=(ft()-.5)*1.4,L=pt+it*Vt*(mt+zt),P=Pt+D*Vt*(mt+zt);e.queryCircle(L,P,4.2).length>0||Z(L,P)||V(L,P,.85+ft()*.55,ft())}Et+=28+ft()*10}K=Et-dt}}if(I.length>0){const ot=new Ot(.22,.34,3.2,6),xt=new H({color:6044193,roughness:.92}),mt=new qn(2.3,1),K=new H({color:16777215,roughness:.88}),j=new Ai(ot,xt,I.length),st=new Ai(mt,K,I.length);j.frustumCulled=!1,st.frustumCulled=!1;const tt=new $e,ht=new le,yt=[1467700,1409085,1998388,2255658];for(let dt=0;dt<I.length;dt++){const At=I[dt],W=t.getSurfaceHeight(At.x,At.z);tt.position.set(At.x,W+1.5*At.sc,At.z),tt.scale.set(At.sc,At.sc,At.sc),tt.rotation.set(0,At.shade*Math.PI*2,0),tt.updateMatrix(),j.setMatrixAt(dt,tt.matrix),tt.position.set(At.x,W+3.9*At.sc,At.z),tt.scale.set(At.sc*1.08,At.sc*1.15,At.sc*1.08),tt.updateMatrix(),st.setMatrixAt(dt,tt.matrix),ht.setHex(yt[Math.floor(At.shade*yt.length)%yt.length]),st.setColorAt(dt,ht)}j.instanceMatrix.needsUpdate=!0,st.instanceMatrix.needsUpdate=!0,st.instanceColor&&(st.instanceColor.needsUpdate=!0),i.add(j),i.add(st)}}i.add(m),i.add(f);const{busRoute:S,findRoadPath:y}=Q1(n);return{sourceName:s,buildingCount:w,roadCount:_,waterCount:v,landmarkCount:T,roadPaths:d,busRoute:S,findRoadPath:y,roadMeshes:R,roofMeshes:b.children,waterPaths:h,parkPolys:x,landmarkGroup:m,toggleOrtofotoRoofs:()=>A.children.length===0?!1:(A.visible=!A.visible,A.visible)}}function Lh(i,t){if(!i||typeof i!="string")return new le(t);const e=i.trim().toLowerCase(),n=B1[e]||e;try{return new le(n)}catch{return new le(t)}}function Ta(i,t){const e=i.attributes.position.count,n=new Float32Array(e*3);for(let s=0;s<e;s++)n[s*3]=t.r,n[s*3+1]=t.g,n[s*3+2]=t.b;i.setAttribute("color",new ln(n,3))}function H1(i){const t=i.attributes.position,e=new Float32Array(t.count*2);for(let n=0;n<t.count;n++){const{u:s,v:o}=Vd(t.getX(n),t.getZ(n));e[n*2]=s,e[n*2+1]=o}i.setAttribute("uv",new ln(e,2))}function G1(i,t,e,n){if(i.length<3)return null;const s=new un;i.forEach((h,g)=>{g===0?s.moveTo(h.x,-h.z):s.lineTo(h.x,-h.z)}),s.closePath();const o=new Bi(s);o.rotateX(-Math.PI/2);const a=o.toNonIndexed().attributes.position;let c=[];for(let h=0;h<a.count;h+=3)c.push([{x:a.getX(h),z:a.getZ(h)},{x:a.getX(h+1),z:a.getZ(h+1)},{x:a.getX(h+2),z:a.getZ(h+2)}]);const l=3.5*3.5;for(let h=0;h<10;h++){const g=[];let x=!1;for(const[m,f,w]of c){const _=(f.x-m.x)**2+(f.z-m.z)**2,v=(w.x-f.x)**2+(w.z-f.z)**2,T=(m.x-w.x)**2+(m.z-w.z)**2;if(Math.max(_,v,T)<=l){g.push([m,f,w]);continue}if(x=!0,_>=v&&_>=T){const A={x:(m.x+f.x)*.5,z:(m.z+f.z)*.5};g.push([m,A,w],[A,f,w])}else if(v>=_&&v>=T){const A={x:(f.x+w.x)*.5,z:(f.z+w.z)*.5};g.push([m,f,A],[m,A,w])}else{const A={x:(w.x+m.x)*.5,z:(w.z+m.z)*.5};g.push([m,f,A],[A,f,w])}}if(c=g,!x)break}const d=new Float32Array(c.length*9),u=new Float32Array(c.length*6);for(let h=0;h<c.length;h++){const[g,x,m]=c[h],f=n.getSurfaceHeight(g.x,g.z)+e,w=n.getSurfaceHeight(x.x,x.z)+e,_=n.getSurfaceHeight(m.x,m.z)+e,v=h*9;d[v]=g.x,d[v+1]=f,d[v+2]=g.z,d[v+3]=x.x,d[v+4]=w,d[v+5]=x.z,d[v+6]=m.x,d[v+7]=_,d[v+8]=m.z}const p=new Ce;return p.setAttribute("position",new ln(d,3)),p.setAttribute("uv",new ln(u,2)),p.computeVertexNormals(),p}function V1(i,t,e,n){const s=[];for(let o=0;o<i.length;o++){const r=i[o],a=i[(o+1)%i.length],c=r.x*t+r.z*e,l=a.x*t+a.z*e,d=c>=n,u=l>=n;if(d&&u)s.push(a);else if(d&&!u){const p=(n-c)/(l-c||1e-9);s.push({x:r.x+p*(a.x-r.x),z:r.z+p*(a.z-r.z)})}else if(!d&&u){const p=(n-c)/(l-c||1e-9);s.push({x:r.x+p*(a.x-r.x),z:r.z+p*(a.z-r.z)}),s.push(a)}}return s}function W1(i,t){const e=[];for(let n=0;n<i.length;n++){const s=i[n],o=i[(n+1)%i.length],r=s.z>=t,a=o.z>=t;if(r&&a)e.push(o);else if(r&&!a){const c=(t-s.z)/(o.z-s.z);e.push({x:s.x+c*(o.x-s.x),z:t})}else if(!r&&a){const c=(t-s.z)/(o.z-s.z);e.push({x:s.x+c*(o.x-s.x),z:t}),e.push(o)}}return e}function X1(i){let t=0;for(let e=0;e<i.length;e++){const n=i[e],s=i[(e+1)%i.length];t+=n.x*s.z-s.x*n.z}return Math.abs(t)*.5}function Z1(i,t,e){if(i.height){const n=parseFloat(String(i.height).replace(",","."));if(!Number.isNaN(n)&&n>1)return n}if(i["building:levels"]){const n=parseFloat(i["building:levels"]);if(!Number.isNaN(n)&&n>0)return n*3.2}switch(t){case"apartments":return 12.8;case"industrial":return e>900?8.2:6.8;case"garage":return 2.8;case"historic":return 8.8;case"commercial":return 7.2;default:return e>160?6.6:5.4}}function Y1(i,t,e){switch(i.building){case"apartments":return"apartments";case"industrial":case"warehouse":return"industrial";case"garage":case"garages":case"shed":return"garage";case"commercial":case"retail":return"commercial";case"school":case"public":case"civic":return"historic"}return t<55?"garage":t>450&&e>340?"industrial":e<320&&t>=80?"historic":"house"}function q1(i,t=.5){const e=n=>n[Math.floor(t*n.length)%n.length];switch(i){case"historic":return e([16177292,15984072,14870768,16108455,16377759]);case"apartments":return e([14410732,15067115,16639626,13761253]);case"industrial":return e([9741240,7893356,11051678]);case"garage":return e([14078929,13358561,15197668]);case"commercial":return e([16708551,16639626,14742270]);default:return e([16116694,16710119,16638664,14871785,15394025,15979957])}}function K1(i,t){const e=(i["roof:shape"]||"").toLowerCase();if(e==="flat")return"flat";if(e==="gabled"||e==="half-hipped")return"gabled";if(e==="hipped"||e==="pyramidal")return"hipped";switch(t){case"industrial":case"garage":return"flat";case"historic":case"commercial":case"apartments":return"hipped";default:return"gabled"}}function Aa(i,t,e,n=e){if(i.length<3)return null;const s=[],o=[],r=[],a=Math.max(3.2,Math.round(n/3.2)*3.2),c=a-e;let l=0;for(let u=0;u<i.length;u++){const p=i[u],h=i[(u+1)%i.length],g=Math.hypot(h.x-p.x,h.z-p.z);if(g<.05)continue;const x=s.length/3;s.push(p.x,t,p.z,h.x,t,h.z,h.x,t+e,h.z,p.x,t+e,p.z),o.push(0,c,g,c,g,a,0,a),r.push(x,x+1,x+2),r.push(x,x+2,x+3),l+=4}if(l===0)return null;const d=new Ce;return d.setAttribute("position",new re(s,3)),d.setAttribute("uv",new re(o,2)),d.setIndex(r),d.computeVertexNormals(),d}function $1(i,t,e,n){if(i.length<3)return null;const s=e+n,o=t.centerX,r=t.centerZ,a=Math.cos(t.angle),c=-Math.sin(t.angle),l=Math.max(.2,t.length*.5-.25),d={x:o-a*l,z:r-c*l},u={x:o+a*l,z:r+c*l},p=m=>{const f=(m.x-d.x)**2+(m.z-d.z)**2,w=(m.x-u.x)**2+(m.z-u.z)**2;return f<=w?d:u},h=[],g=[];for(let m=0;m<i.length;m++){const f=i[m],w=i[(m+1)%i.length],_=p(f),v=p(w),T=Math.hypot(w.x-f.x,w.z-f.z);_===v?(h.push(f.x,e,f.z,w.x,e,w.z,_.x,s,_.z),g.push(0,0,T,0,T*.5,n*1.4)):(h.push(f.x,e,f.z,w.x,e,w.z,v.x,s,v.z,f.x,e,f.z,v.x,s,v.z,_.x,s,_.z),g.push(0,0,T,0,T,n*1.4,0,0,T,n*1.4,0,n*1.4))}const x=new Ce;return x.setAttribute("position",new re(h,3)),x.setAttribute("uv",new re(g,2)),x.computeVertexNormals(),x}function J1(i,t,e,n){if(i.length<3)return null;const s=e+n,o=t.centerX,r=t.centerZ,a=Math.cos(t.angle),c=-Math.sin(t.angle),l=t.length/Math.max(1,t.thickness),d=[],u=[];if(l>1.35){const h=Math.max(.4,(t.length-t.thickness*.72)*.5),g={x:o-a*h,z:r-c*h},x={x:o+a*h,z:r+c*h},m=f=>{const w=(f.x-g.x)**2+(f.z-g.z)**2,_=(f.x-x.x)**2+(f.z-x.z)**2;return w<=_?g:x};for(let f=0;f<i.length;f++){const w=i[f],_=i[(f+1)%i.length],v=m(w),T=m(_),b=Math.hypot(_.x-w.x,_.z-w.z);v===T?(d.push(w.x,e,w.z,_.x,e,_.z,v.x,s,v.z),u.push(0,0,b,0,b*.5,n*1.4)):(d.push(w.x,e,w.z,_.x,e,_.z,T.x,s,T.z,w.x,e,w.z,T.x,s,T.z,v.x,s,v.z),u.push(0,0,b,0,b,n*1.4,0,0,b,n*1.4,0,n*1.4))}}else for(let h=0;h<i.length;h++){const g=i[h],x=i[(h+1)%i.length],m=Math.hypot(x.x-g.x,x.z-g.z);d.push(g.x,e,g.z,x.x,e,x.z,o,s,r),u.push(0,0,m,0,m*.5,n*1.4)}const p=new Ce;return p.setAttribute("position",new re(d,3)),p.setAttribute("uv",new re(u,2)),p.computeVertexNormals(),p}function j1(i,t=8){if(i.length<2)return i;const e=[i[0]];for(let n=1;n<i.length;n++){const s=i[n-1],o=i[n],r=o.x-s.x,a=o.z-s.z,c=Math.hypot(r,a);if(c>t){const l=Math.ceil(c/t);for(let d=1;d<l;d++){const u=d/l;e.push({x:s.x+r*u,z:s.z+a*u})}}e.push(o)}return e}function Dh(i,t,e,n){if(i.length<2)return null;const s=j1(i,3),o=t/2,r=[],a=[],c=[],l=(x,m)=>{const f=m.x-x.x,w=m.z-x.z,_=Math.hypot(f,w)||1;return{tx:f/_,tz:w/_,nx:-w/_,nz:f/_}};let d=0;for(let x=0;x<s.length;x++){const m=s[x];x>0&&(d+=Math.hypot(m.x-s[x-1].x,m.z-s[x-1].z));let f,w,_=1;if(x===0){const z=l(m,s[1]);f=z.nx,w=z.nz}else if(x===s.length-1){const z=l(s[x-1],m);f=z.nx,w=z.nz}else{const z=l(s[x-1],m),F=l(m,s[x+1]);let I=z.nx+F.nx,O=z.nz+F.nz;const N=Math.hypot(I,O);if(N<1e-4)f=z.nx,w=z.nz;else{I/=N,O/=N;const Z=Math.max(.55,I*z.nx+O*z.nz);f=I,w=O,_=1/Z}}const v=o*_,T=m.x+f*v,b=m.z+w*v,A=m.x-f*v,R=m.z-w*v,S=n.getSurfaceHeight(m.x,m.z),y=Math.max(n.getSurfaceHeight(T,b),S)+e,E=Math.max(n.getSurfaceHeight(A,R),S)+e;if(r.push(T,y,b,A,E,R),a.push(0,d,1,d),x<s.length-1){const z=x*2;c.push(z,z+1,z+2),c.push(z+1,z+3,z+2)}}const u=(x,m,f)=>{const w=r.length/3,_=n.getSurfaceHeight(x.x,x.z)+e;r.push(x.x,_,x.z),a.push(.5,0);const v=Math.atan2(f,m),T=8;for(let b=0;b<=T;b++){const A=v-Math.PI/2+b/T*Math.PI,R=x.x+Math.cos(A)*o,S=x.z+Math.sin(A)*o,y=Math.max(n.getSurfaceHeight(R,S),n.getSurfaceHeight(x.x,x.z))+e;r.push(R,y,S),a.push(b/T,0),b>0&&c.push(w,w+b,w+b+1)}},p=l(s[0],s[1]);u(s[0],-p.tx,-p.tz);const h=l(s[s.length-2],s[s.length-1]);u(s[s.length-1],h.tx,h.tz);const g=new Ce;return g.setAttribute("position",new re(r,3)),g.setAttribute("uv",new re(a,2)),g.setIndex(c),g.computeVertexNormals(),g}function Uh(i,t){if(i.length<3)return null;const e=new un;i.forEach((s,o)=>{o===0?e.moveTo(s.x,-s.z):e.lineTo(s.x,-s.z)}),e.closePath();const n=new Bi(e);return n.rotateX(-Math.PI/2),n.translate(0,t,0),n}function Q1(i){var u,p;const t=new Set(["primary","secondary","tertiary","residential","unclassified","service"]),e=[],n=[],s=new Map,o=2.5,r=h=>{const g=Math.round(h.x/o),x=Math.round(h.z/o);for(let _=-1;_<=1;_++)for(let v=-1;v<=1;v++){const T=s.get(`${g+_},${x+v}`);if(T){for(const b of T)if(Math.hypot(e[b].x-h.x,e[b].z-h.z)<2)return b}}const m=e.length;e.push({x:h.x,z:h.z}),n.push([]);const f=`${g},${x}`;let w=s.get(f);return w||(w=[],s.set(f,w)),w.push(m),m};for(const h of i.features)if(((u=h.geometry)==null?void 0:u.type)==="LineString"&&t.has((p=h.properties)==null?void 0:p.highway)){const g=h.geometry.coordinates.map(([x,m])=>Ge(x,m));for(let x=0;x<g.length-1;x++){const m=r(g[x]),f=r(g[x+1]);if(m===f)continue;const w=Math.hypot(e[m].x-e[f].x,e[m].z-e[f].z);n[m].push({to:f,d:w}),n[f].push({to:m,d:w})}}const a=(h,g)=>{let x=0,m=1/0;for(let f=0;f<e.length;f++){const w=Math.hypot(e[f].x-h,e[f].z-g);w<m&&(m=w,x=f)}return x},c=(h,g)=>{const x=new Float64Array(e.length);x.fill(1/0);const m=new Int32Array(e.length);m.fill(-1),x[h]=0;const f=[{u:h,d:0}];for(;f.length>0;){const _=f[0],v=f.pop();if(f.length>0){f[0]=v;let b=0;const A=f.length;for(;;){let R=b;const S=b*2+1,y=b*2+2;if(S<A&&f[S].d<f[R].d&&(R=S),y<A&&f[y].d<f[R].d&&(R=y),R===b)break;const E=f[b];f[b]=f[R],f[R]=E,b=R}}const T=_.u;if(!(_.d>x[T])){if(T===g)break;for(const b of n[T]){const A=x[T]+b.d;if(A<x[b.to]){x[b.to]=A,m[b.to]=T,f.push({u:b.to,d:A});let R=f.length-1;for(;R>0;){const S=R-1>>1;if(f[S].d<=f[R].d)break;const y=f[S];f[S]=f[R],f[R]=y,R=S}}}}}if(x[g]===1/0)return[];const w=[];for(let _=g;_!==-1;_=m[_])w.push(_);return w.reverse()},l=(h,g,x,m)=>{if(e.length<2)return[];const f=a(h,g),w=a(x,m);return c(f,w).map(v=>({...e[v]}))};let d=[];if(e.length>=2){const h=a(-1917,2126),g=a(-71.1,-227.1),x=a(-1231,-1881),m=c(h,g),f=c(g,x);d=[...m,...f.slice(1)].map(w=>({...e[w]}))}return{busRoute:d,findRoadPath:l}}function t2(i,t,e=null){const n=new jt,s=[{x:105,z:37.5},{x:136,z:35.5},{x:147,z:37.5},{x:175,z:51.5},{x:179,z:65},{x:175,z:82},{x:162,z:80},{x:158,z:62},{x:138,z:53},{x:130,z:52},{x:107,z:52.5}],o=s.map(k=>k.x),r=s.map(k=>k.z);t.setMoatZones([{minX:Math.min(...o)-1,maxX:Math.max(...o)+1,minZ:Math.min(...r)-1,maxZ:Math.max(...r)+1,pts:s,rampWidth:2.6,depth:3.6}]);const a=new H({color:1793568,roughness:.9}),c=new H({color:3046706,roughness:.85}),l=new H({color:14668723,roughness:.95,side:de,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),d=new H({color:13358561,roughness:.75}),u=new H({color:959977,roughness:.15,metalness:.3}),p=new H({color:6045747,roughness:.9}),h=new H({color:2255658,roughness:.88}),g=[],x=[],m=(k,B,Y,nt,lt=0,ut=.9)=>{const Xt=t.getSurfaceHeight(k,B);g.push({x:k,y:Xt,z:B,w:Y,h:ut,d:nt,rotY:lt})},f=[],w=(k,B,Y,nt,lt=0)=>{const ut=Math.cos(-lt),Xt=Math.sin(-lt),Nt=-Xt,Ut=ut,C=Y*.5,G=nt*.5,$=Math.max(1,Math.ceil(Y/8)),Q=[],q=[];for(let Tt=0;Tt<=$;Tt++){const Rt=-C+Y*Tt/$,Bt=k+ut*Rt,Zt=B+Xt*Rt,Ft=Bt+Nt*G,Qt=Zt+Ut*G,ae=Bt-Nt*G,oe=Zt-Ut*G,fe=t.getSurfaceHeight(Bt,Zt),ie=Math.max(t.getSurfaceHeight(Ft,Qt),fe)+.19,qt=Math.max(t.getSurfaceHeight(ae,oe),fe)+.19;if(Q.push(Ft,ie,Qt,ae,qt,oe),Tt<$){const Ve=Tt*2;q.push(Ve,Ve+1,Ve+2),q.push(Ve+1,Ve+3,Ve+2)}}const _t=new Ce;_t.setAttribute("position",new re(Q,3)),_t.setIndex(q),_t.computeVertexNormals();const Lt=new M(_t,l);Lt.receiveShadow=!0,Lt.renderOrder=4,n.add(Lt),f.push(Lt)},_=new H({color:1409085,roughness:.95,side:de,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),v=new je(90,56,24,16);v.rotateX(-Math.PI/2);const T=v.attributes.position,b={x:125.87,z:85.97},A=-.2888,R=Math.cos(A),S=Math.sin(A);for(let k=0;k<T.count;k++){const B=T.getX(k),Y=T.getZ(k)+24,nt=b.x+B*R+Y*S,lt=b.z-B*S+Y*R;T.setXYZ(k,nt,t.getSurfaceHeight(nt,lt)+.11,lt)}v.computeVertexNormals();const y=new M(v,_);y.receiveShadow=!0,y.renderOrder=1,n.add(y);const E=(k,B={},Y=1.5,nt=1.6,lt=4.6)=>{const ut=k.reduce((C,G)=>C+G.x,0)/k.length,Xt=k.reduce((C,G)=>C+G.z,0)/k.length,Nt=C=>{const G=ut-C.x,$=Xt-C.z,Q=Math.hypot(G,$)||1;return{x:C.x+G/Q*Y,z:C.z+$/Q*Y}},Ut=k.map(Nt);for(let C=0;C<Ut.length;C++){const G=Ut[C],$=Ut[(C+1)%Ut.length],Q=$.x-G.x,q=$.z-G.z,_t=Math.hypot(Q,q),Lt=-Math.atan2(q,Q),Tt=B[C];if(Tt){const Rt=Q/(_t||1),Bt=q/(_t||1),Zt=1.75,Ft=Math.max(Zt+.5,Math.min(_t-Zt-.5,(Tt.x-G.x)*Rt+(Tt.z-G.z)*Bt)),Qt=Ft-Zt,ae=G.x+Rt*(Qt*.5),oe=G.z+Bt*(Qt*.5);m(ae,oe,Qt+nt*.25,nt,Lt,lt);const fe=_t-(Ft+Zt),ie=$.x-Rt*(fe*.5),qt=$.z-Bt*(fe*.5);m(ie,qt,fe+nt*.25,nt,Lt,lt)}else{const Rt=(G.x+$.x)*.5,Bt=(G.z+$.z)*.5;m(Rt,Bt,_t+nt*.6,nt,Lt,lt)}}};E([{x:36.92,z:119.4},{x:73.69,z:129.62},{x:64.09,z:163.91},{x:27.36,z:153.54}],{1:{x:68.46,z:148.43},3:{x:31.69,z:138.21}}),E([{x:153.56,z:152.95},{x:180.4,z:160.6},{x:171.34,z:195.14},{x:144.74,z:187.66}],{1:{x:175.4,z:179.64},3:{x:148.75,z:171.91}});const z=Ge(15.8919804,49.0930655),F=t.getSurfaceHeight(z.x,z.z),I=new M(new Ot(5.3,5.6,.75,28),d);I.position.set(z.x,F+.375,z.z),I.castShadow=!0,I.receiveShadow=!0,n.add(I);const O=new M(new Ot(4.7,4.7,.78,28),u);O.position.set(z.x,F+.39,z.z),n.add(O);const N=new M(new Ot(.45,.6,1.8,12),d);if(N.position.set(z.x,F+.9,z.z),N.castShadow=!0,n.add(N),e){const k=[];for(let B=0;B<12;B++){const Y=B/12*Math.PI*2;k.push({x:z.x+Math.cos(Y)*5.6,z:z.z+Math.sin(Y)*5.6})}e.addBuilding({minX:z.x-5.6,maxX:z.x+5.6,minZ:z.z-5.6,maxZ:z.z+5.6,roofY:F+2.4,points:k})}const Z=.27,V=Math.cos(Z),at=Math.sin(Z),ft=(k,B,Y,nt)=>({x:k+Y*V-nt*at,z:B+Y*at+nt*V}),ot=8.45,xt=(k,B,Y,nt,lt,ut,Xt=.4)=>{const Nt=Math.hypot(lt-Y,ut-nt),Ut=Math.max(1,Math.ceil(Nt/1.2));for(let C=0;C<Ut;C++){const G=(C+.5)/Ut,$=Y+(lt-Y)*G,Q=nt+(ut-nt)*G,q=ft(k,B,$,Q);if(Math.hypot(q.x-z.x,q.z-z.z)<ot)continue;const _t=Math.atan2(ut-nt,lt-Y);m(q.x,q.z,Nt/Ut+.08,Xt,-Z-_t,.54)}},mt=(k,B,Y,nt,lt,ut,Xt=.42,Nt=!0)=>{const C=Math.abs(lt-nt)*Y/ut+.08;for(let G=0;G<ut;G++){const $=nt+(lt-nt)*(G+.5)/ut,Q=k+Math.cos($)*Y,q=B+Math.sin($)*Y;Nt&&Math.hypot(Q-z.x,q-z.z)<ot||m(Q,q,C,Xt,Math.PI/2-$,.54)}},K=.28,j=[{cx:100.5,cz:144.2,w:15,d:17,arcStart:Z+Math.PI+K,arcEnd:Z+Math.PI*1.5-K},{cx:122.2,cz:150.4,w:15,d:17,arcStart:Z+Math.PI*1.5+K,arcEnd:Z+Math.PI*2-K},{cx:115.6,cz:173.8,w:15,d:17,arcStart:Z+K,arcEnd:Z+Math.PI*.5-K},{cx:93.8,cz:167.4,w:15,d:17,arcStart:Z+Math.PI*.5+K,arcEnd:Z+Math.PI-K}];for(const k of j)mt(z.x,z.z,8.6,k.arcStart,k.arcEnd,10,.44,!1);for(const k of j){const B=k.w*.5,Y=k.d*.5;xt(k.cx,k.cz,-B,-Y,B,-Y,.44),xt(k.cx,k.cz,-B,Y,B,Y,.44),xt(k.cx,k.cz,-B,-Y,-B,Y,.44),xt(k.cx,k.cz,B,-Y,B,Y,.44);const nt=B*.68,lt=Y*.68;xt(k.cx,k.cz,-nt,-lt,-1.3,-lt,.36),xt(k.cx,k.cz,1.3,-lt,nt,-lt,.36),xt(k.cx,k.cz,-nt,lt,-1.3,lt,.36),xt(k.cx,k.cz,1.3,lt,nt,lt,.36),xt(k.cx,k.cz,-nt,-lt,-nt,-1.4,.36),xt(k.cx,k.cz,-nt,1.4,-nt,lt,.36),xt(k.cx,k.cz,nt,-lt,nt,-1.4,.36),xt(k.cx,k.cz,nt,1.4,nt,lt,.36);const ut=ft(k.cx,k.cz,0,0);mt(ut.x,ut.z,2.2,0,Math.PI*2,14,.36,!0),mt(ut.x,ut.z,.85,0,Math.PI*2,8,.34,!0);for(const[Xt,Nt]of[[-B*.42,-Y*.42],[B*.42,-Y*.42],[-B*.42,Y*.42],[B*.42,Y*.42]]){const Ut=ft(k.cx,k.cz,Xt,Nt);mt(Ut.x,Ut.z,1.55,0,Math.PI*1.55,8,.34,!0)}xt(k.cx,k.cz,-B*.88,0,-2.3,0,.36),xt(k.cx,k.cz,2.3,0,B*.88,0,.36),xt(k.cx,k.cz,0,-Y*.88,0,-2.3,.36),xt(k.cx,k.cz,0,2.3,0,Y*.88,.36)}const st=new Be(.68,10,8),tt=[[85.2,132.5],[83.6,138.8],[82,145.2],[80.4,151.5],[79.2,157.5],[77.6,163.8],[76,170.2],[88.8,133.5],[87.2,139.8],[85.6,146.2],[82.8,158.5],[81.2,164.8],[79.6,171.2],[136.5,146.5],[134.9,152.8],[133.3,159.2],[131.8,169.5],[130.2,175.8],[128.6,182.2],[140.2,147.5],[138.6,153.8],[137,160.2],[135.4,170.5],[133.8,176.8],[132.2,183.2]],ht=new Ai(st,c,tt.length);ht.castShadow=!0,ht.receiveShadow=!0;const yt=new $e;tt.forEach(([k,B],Y)=>{const nt=t.getSurfaceHeight(k,B);yt.position.set(k,nt+.36,B),yt.scale.set(1,.62,1),yt.updateMatrix(),ht.setMatrixAt(Y,yt.matrix)}),ht.instanceMatrix.needsUpdate=!0,n.add(ht);const dt=Ge(15.8890079,49.0917934);t.getSurfaceHeight(dt.x,dt.z);const At=new gi(6.4,13.5,48,2);At.rotateX(-Math.PI/2);const W=At.attributes.position;for(let k=0;k<W.count;k++){const B=dt.x+W.getX(k),Y=dt.z+W.getZ(k);W.setY(k,t.getSurfaceHeight(B,Y)+.2)}At.computeVertexNormals();const it=new M(At,l);it.position.set(dt.x,0,dt.z),it.receiveShadow=!0,it.renderOrder=4,n.add(it),f.push(it);const D=6.5,Et=24,pt=2*Math.PI*D/Et+.25;for(let k=0;k<Et;k++){const B=k/Et*Math.PI*2,Y=dt.x+Math.cos(B)*D,nt=dt.z+Math.sin(B)*D;m(Y,nt,pt,1.2,Math.PI/2-B,1.35)}const Pt=[{angle:-2.731,len:167},{angle:-2.133,len:123},{angle:-1.39,len:142},{angle:-.49,len:135},{angle:2.684,len:109}];for(const k of Pt){const B=Math.cos(k.angle),Y=Math.sin(k.angle),nt=13,lt=(nt+k.len)/2,ut=k.len-nt,Xt=dt.x+B*lt,Nt=dt.z+Y*lt;w(Xt,Nt,ut,3.4,-k.angle);const Ut=-Y,C=B;for(const G of[-1,1])for(let $=nt+8;$<k.len-13;$+=11){const Q=dt.x+B*$+Ut*G*4.5,q=dt.z+Y*$+C*G*4.5;x.push({x:Q,y:t.getSurfaceHeight(Q,q),z:q,scale:.85+Math.abs(Math.sin($+k.angle))*.45})}}const St=[[-4.3,186.9],[-6.2,208.1],[-5.3,217.4],[6.2,240.2],[12.6,253.7],[18.3,280.2],[21.7,301.9],[22.9,323.7],[20,335.3],[16.9,343],[7.2,358.9],[-.5,370],[-11.4,379.8],[-31.5,396.1],[-47.1,407.8],[-63.9,418.3],[-79.4,427.9],[-92.2,434.2],[-113.4,443.7],[-122.1,445.3],[-135.4,442.4],[-160.1,436.5],[-163.9,432],[-181,400.8],[-206.4,349.3],[-261.7,234.7],[-174.5,197.1],[-130.4,178.1],[-83.3,161.7],[-4.3,186.9]];for(let k=0;k<St.length-1;k++){const[B,Y]=St[k],[nt,lt]=St[k+1],ut=nt-B,Xt=lt-Y,Nt=Math.hypot(ut,Xt),Ut=Math.max(1,Math.floor(Nt/14));for(let C=0;C<Ut;C++){const G=(C+.5)/Ut,$=B+ut*G,Q=Y+Xt*G,q=dt.x-$,_t=dt.z-Q,Lt=Math.hypot(q,_t)||1,Tt=$+q/Lt*3.6,Rt=Q+_t/Lt*3.6;x.push({x:Tt,y:t.getSurfaceHeight(Tt,Rt),z:Rt,scale:.9+Math.abs(Math.sin(Tt*.1+Rt*.1))*.35})}}if(g.length>0){const k=new U(1,1,1),B=new Ai(k,a,g.length);B.castShadow=!0,B.receiveShadow=!0;const Y=new $e;if(g.forEach((nt,lt)=>{Y.position.set(nt.x,nt.y+nt.h/2,nt.z),Y.rotation.set(0,nt.rotY,0),Y.scale.set(nt.w,nt.h,nt.d),Y.updateMatrix(),B.setMatrixAt(lt,Y.matrix)}),B.instanceMatrix.needsUpdate=!0,n.add(B),e)for(const nt of g){const lt=nt.w*.5,ut=nt.d*.5,Xt=Math.cos(nt.rotY),Nt=Math.sin(nt.rotY),Ut=[[-lt,-ut],[lt,-ut],[lt,ut],[-lt,ut]].map(([$,Q])=>({x:nt.x+$*Xt+Q*Nt,z:nt.z-$*Nt+Q*Xt})),C=Ut.map($=>$.x),G=Ut.map($=>$.z);e.addBuilding({minX:Math.min(...C),maxX:Math.max(...C),minZ:Math.min(...G),maxZ:Math.max(...G),roofY:nt.y+nt.h*.5,points:Ut})}}if(x.length>0){const k=new Ot(.22,.32,3,7),B=new qn(2.3,1),Y=new Ai(k,p,x.length),nt=new Ai(B,h,x.length);Y.castShadow=!0,nt.castShadow=!0,nt.receiveShadow=!0;const lt=new $e;if(x.forEach((ut,Xt)=>{lt.position.set(ut.x,ut.y+1.5*ut.scale,ut.z),lt.rotation.set(0,Xt*.7,0),lt.scale.setScalar(ut.scale),lt.updateMatrix(),Y.setMatrixAt(Xt,lt.matrix),lt.position.set(ut.x,ut.y+4*ut.scale,ut.z),lt.scale.set(ut.scale,ut.scale*1.15,ut.scale),lt.updateMatrix(),nt.setMatrixAt(Xt,lt.matrix)}),Y.instanceMatrix.needsUpdate=!0,nt.instanceMatrix.needsUpdate=!0,n.add(Y),n.add(nt),e)for(const ut of x){const Xt=.35*ut.scale;e.addBuilding({minX:ut.x-Xt,maxX:ut.x+Xt,minZ:ut.z-Xt,maxZ:ut.z+Xt,roofY:ut.y+5.5*ut.scale})}}const Vt=new H({color:12366755,roughness:.9}),zt=new H({color:7893356,roughness:.85}),L=4,P=.7,J=[{h:L,pts:[{x:-271.3,z:233.4},{x:-166.3,z:442},{x:-151.2,z:472.1},{x:-135.7,z:479.2},{x:-1.6,z:389.8},{x:33.3,z:365.4},{x:39,z:365.7},{x:44.6,z:372.9},{x:133.86,z:303.74}]},{h:L,pts:[{x:136.51,z:301.62},{x:180.1,z:265.8},{x:184.9,z:240.3},{x:187.2,z:236.2}]},{h:L,pts:[{x:190.9,z:226.6},{x:190.6,z:217},{x:185.3,z:210.3},{x:189.5,z:158.3}]},{h:L,pts:[{x:189.6,z:153},{x:189.7,z:129.7}]},{h:L,pts:[{x:189.7,z:127.1},{x:189.6,z:121.1},{x:187.9,z:98.7},{x:185.1,z:81.1},{x:181.3,z:64.1},{x:179,z:54.9},{x:176.5,z:50.3},{x:174.9,z:49.1},{x:147.8,z:36},{x:145.2,z:33.2}]},{h:2,pts:[{x:138.5,z:31.2},{x:131.5,z:31.8},{x:125.6,z:32},{x:103.8,z:34.7},{x:94.6,z:25},{x:91,z:27.5},{x:87.8,z:29.5},{x:55.5,z:48},{x:49.5,z:51.5},{x:64.5,z:62.5}]},{h:4.5,pts:[{x:74.5,z:107.5,h:4.5},{x:27.5,z:107.5,h:4.5},{x:18.5,z:107.8,h:4.5},{x:.5,z:104.2,h:4},{x:-5.5,z:102.6,h:3.6},{x:-22.2,z:97.6,h:3.4},{x:-30.5,z:95.6,h:3.2},{x:-37.2,z:92.8,h:3.2},{x:-45.2,z:90,h:3},{x:-55,z:80.5,h:3},{x:-65.5,z:73.8,h:3},{x:-83.5,z:56.5,h:2.8},{x:-91.5,z:68,h:2},{x:-101,z:82,h:1.2},{x:-110.5,z:96,h:.35}]}],rt=[];if(J.forEach(({h:k,pts:B})=>{for(let Y=0;Y<B.length-1;Y++){const nt=B[Y],lt=B[Y+1],ut=nt.h??k,Xt=lt.h??k,Nt=lt.x-nt.x,Ut=lt.z-nt.z,C=Math.hypot(Nt,Ut),G=Math.abs(ut-Xt)>.05?4:12,$=Math.max(1,Math.ceil(C/G)),Q=-Math.atan2(Ut,Nt);for(let q=0;q<$;q++){const _t=q/$,Lt=(q+1)/$,Tt=(_t+Lt)*.5,Rt=nt.x+Nt*_t,Bt=nt.z+Ut*_t,Zt=nt.x+Nt*Lt,Ft=nt.z+Ut*Lt,Qt=(Rt+Zt)*.5,ae=(Bt+Ft)*.5,oe=Math.hypot(Zt-Rt,Ft-Bt)+.15,fe=t.getSurfaceHeight(Qt,ae),ie=t.getMoatCarve?t.getMoatCarve(Qt,ae):0,qt=fe,ge=ut+(Xt-ut)*Tt+ie;if(rt.push({x:Qt,y:qt,z:ae,len:oe,rotY:Q,h:ge}),e){const Pe=P*.5,ye=-Math.sin(-Q)*Pe,be=Math.cos(-Q)*Pe,ve=[{x:Rt+ye,z:Bt+be},{x:Zt+ye,z:Ft+be},{x:Zt-ye,z:Ft-be},{x:Rt-ye,z:Bt-be}];e.addBuilding({minX:Math.min(Rt,Zt)-Pe,maxX:Math.max(Rt,Zt)+Pe,minZ:Math.min(Bt,Ft)-Pe,maxZ:Math.max(Bt,Ft)+Pe,roofY:qt+ge,points:ve})}}}}),rt.length>0){const k=new U(1,1,1),B=new Ai(k,Vt,rt.length),Y=new Ai(k,zt,rt.length);B.castShadow=!0,B.receiveShadow=!0,Y.castShadow=!0,Y.receiveShadow=!0;const nt=new $e,lt=8;rt.forEach((ut,Xt)=>{const Nt=ut.h,Ut=Nt+lt;nt.position.set(ut.x,ut.y+(Nt-lt)*.5-.1,ut.z),nt.rotation.set(0,ut.rotY,0),nt.scale.set(ut.len,Ut,P),nt.updateMatrix(),B.setMatrixAt(Xt,nt.matrix),nt.position.set(ut.x,ut.y+Nt-.04,ut.z),nt.scale.set(ut.len+.04,.18,P+.16),nt.updateMatrix(),Y.setMatrixAt(Xt,nt.matrix)}),B.instanceMatrix.needsUpdate=!0,Y.instanceMatrix.needsUpdate=!0,n.add(B),n.add(Y)}const gt=[[{x:103.5,z:35.5},{x:94.5,z:26.5},{x:56.5,z:48.5},{x:65.5,z:61.5},{x:84,z:62},{x:99,z:50}]];for(const k of gt){const B=new un;k.forEach((ut,Xt)=>{Xt===0?B.moveTo(ut.x,-ut.z):B.lineTo(ut.x,-ut.z)}),B.closePath();const Y=new Bi(B);Y.rotateX(-Math.PI/2);const nt=Y.attributes.position;for(let ut=0;ut<nt.count;ut++){const Xt=nt.getX(ut),Nt=nt.getZ(ut);nt.setY(ut,t.getSurfaceHeight(Xt,Nt)+.12)}Y.computeVertexNormals();const lt=new M(Y,_);lt.receiveShadow=!0,lt.renderOrder=1,n.add(lt)}const ct=[[92,33.5,1.15],[84,38,1.05],[76.5,43.5,1.2],[69,49.5,.95],[88,45,1],[79.5,52,1.1]];for(const[k,B,Y]of ct){const nt=t.getSurfaceHeight(k,B),lt=new M(new Ot(.2*Y,.3*Y,2.8*Y,7),p);lt.position.set(k,nt+1.4*Y,B),lt.castShadow=!0,n.add(lt);const ut=new M(new qn(2.1*Y,1),h);if(ut.position.set(k,nt+3.8*Y,B),ut.scale.set(1,1.12,1),ut.castShadow=!0,ut.receiveShadow=!0,n.add(ut),e){const Xt=.34*Y;e.addBuilding({minX:k-Xt,maxX:k+Xt,minZ:B-Xt,maxZ:B+Xt,roofY:nt+5.5*Y})}}const Dt=[[96.5,33,.9],[90,39.5,1.05],[81.5,46.5,.9],[73.5,55,1],[64,52.5,.85],[93.5,48,.85]];for(const[k,B,Y]of Dt){const nt=t.getSurfaceHeight(k,B),lt=new M(new qn(.85*Y,1),a);lt.position.set(k,nt+.52*Y,B),lt.scale.set(1.2,.78,1.2),lt.castShadow=!0,lt.receiveShadow=!0,n.add(lt)}const bt=new H({color:3706428,roughness:.86});[[176.2,60,.9],[178,70.5,1.05],[176,81.5,1.15],[182.2,87.5,.95],[177.5,96,1.2],[184.5,104.5,1],[175,107,1.25],[166,111,1.1],[182,116.5,1.15],[171.5,119.5,.95],[159.5,117.5,1.2],[178.5,128,1.3],[166,129.5,1.05],[154,124.5,1.15],[184.5,134.5,.9],[172,138.5,1.2],[160.5,137,1],[179,143,1.05],[-4,118,1.05],[-11,115.5,.95],[-15.5,124,1.1],[3.5,117.5,1],[7.5,124,.9],[15.5,119.5,1.15],[21,126.5,.95],[-13,136.5,1.05],[-21.5,135,1.15],[1,141,.95],[12.5,145.5,1.1],[22.5,148.5,.9],[182,169.5,.95],[180,177.5,1.05],[178.5,186.5,1],[177,195.5,1.1],[181.5,204.5,.95],[183.5,213.5,1.05],[177.5,218.5,1.1],[48.5,290,1.1],[58,288.5,1.25],[69,291.5,1],[81,294,1.3],[93,295,1.15],[105,295.5,.95],[52.5,303,1.2],[64.5,304.5,1.05],[76.5,306,1.35],[89.5,307,1],[100.5,304,1.15],[57.5,317,1.1],[69.5,319.5,1.25],[81,318,.95],[62,330,1.05],[-142,370,1.25],[-132,352,1.05],[-125,388,1.35],[-116,342,1.15],[-112,368,.95],[-108,405,1.3],[-98,335,1.2],[-94,360,1.4],[-90,390,1.05],[-82,412,1.25],[-76,345,1.1],[-72,375,1.35],[-64,328,1],[-60,395,1.2],[-52,352,1.3],[-44,378,1.05],[-34,335,1.25],[-26,362,1.15],[-18.5,-21.5,1.35],[-11,-23,1.5],[-4.5,-18.5,1.25],[-12.5,-12,1.4],[-5,-6.5,1.3],[-6,12.5,1.55],[2,14,1.3],[-8.5,23,1.45],[1.5,25.5,1.6],[-5.5,34,1.35],[3.5,36.5,1.45],[-12,39.5,1.25],[-17.5,48,1.5],[-7.5,46.5,1.35],[2.5,49,1.25],[-21,58,1.4],[-11.5,59.5,1.6],[-1.5,57.5,1.3],[-23.5,70,1.55],[-13.5,72,1.35],[-4,69.5,1.45],[-18,82,1.3],[-7.5,83,1.5]].forEach(([k,B,Y],nt)=>{const lt=t.getSurfaceHeight(k,B),ut=new M(new Ot(.19*Y,.29*Y,2.7*Y,7),p);ut.position.set(k,lt+1.35*Y,B),ut.castShadow=!0,n.add(ut);const Xt=nt%2===0?h:bt,Nt=new M(new qn(2.05*Y,1),Xt);if(Nt.position.set(k,lt+3.7*Y,B),Nt.scale.set(1.05,1.12,.98),Nt.rotation.y=nt*1.37%(Math.PI*2),Nt.castShadow=!0,Nt.receiveShadow=!0,n.add(Nt),e){const Ut=.34*Y;e.addBuilding({minX:k-Ut,maxX:k+Ut,minZ:B-Ut,maxZ:B+Ut,roofY:lt+5.4*Y})}});const se=new H({color:8145453,roughness:.85}),It=new H({color:4860952,roughness:.9}),Gt=new H({color:16317180,roughness:.72}),te=new H({color:14870768,roughness:.65}),ee=new H({color:1976635,roughness:.5,metalness:.65}),Jt=({start:k,end:B,width:Y=3.2,archH:nt=1.4,plankCount:lt=30,postStep:ut=3,deckMat:Xt,railMat:Nt})=>{const Ut=B.x-k.x,C=B.z-k.z,G=Math.hypot(Ut,C),$=Math.atan2(C,Ut),Q=(t.getSurfaceHeight(k.x,k.z)+t.getSurfaceHeight(B.x,B.z))*.5+.14,q=-Math.sin($),_t=Math.cos($),Lt=new jt;for(let Tt=0;Tt<lt;Tt++){const Rt=(Tt+.5)/lt,Bt=Math.sin(Rt*Math.PI)*nt,Zt=Math.atan2(Math.cos(Rt*Math.PI)*Math.PI*nt,G),Ft=k.x+Ut*Rt,Qt=k.z+C*Rt,ae=Q+Bt,oe=new M(new U(G/lt+.03,.12,Y),Xt);if(oe.position.set(Ft,ae,Qt),oe.rotation.y=-$,oe.rotation.z=Zt,oe.castShadow=!0,oe.receiveShadow=!0,Lt.add(oe),Tt%ut===0||Tt===lt-1)for(const fe of[-1,1]){const ie=new M(new U(.11,1.05,.11),Nt);ie.position.set(Ft+q*fe*(Y*.46),ae+.52,Qt+_t*fe*(Y*.46)),ie.castShadow=!0,Lt.add(ie)}}for(let Tt=0;Tt<lt-1;Tt++){const Rt=(Tt+.5)/lt,Bt=(Tt+1.5)/lt,Zt=Q+Math.sin(Rt*Math.PI)*nt+1.02,Ft=Q+Math.sin(Bt*Math.PI)*nt+1.02,Qt=Ut*(Bt-Rt),ae=C*(Bt-Rt),oe=Ft-Zt,fe=Math.hypot(Qt,ae,oe);for(const ie of[-1,1]){const qt=k.x+Ut*((Rt+Bt)*.5)+q*ie*(Y*.46),Ve=k.z+C*((Rt+Bt)*.5)+_t*ie*(Y*.46),ge=(Zt+Ft)*.5,Pe=new M(new U(fe+.04,.09,.1),Nt);Pe.position.set(qt,ge,Ve),Pe.rotation.y=-$,Pe.rotation.z=Math.atan2(oe,Math.hypot(Qt,ae)),Pe.castShadow=!0,Lt.add(Pe)}}n.add(Lt),t.addBridgeSurface({ax:k.x,az:k.z,bx:B.x,bz:B.z,halfWidth:Y*.5,getHeightAtT:Tt=>Q+Math.sin(Tt*Math.PI)*nt+.06})};Jt({start:{x:119.5,z:292.1},end:{x:133.2,z:301.2},width:3.2,archH:1.35,plankCount:26,postStep:3,deckMat:se,railMat:It}),Jt({start:{x:100.8,z:186.5},end:{x:94.2,z:212},width:3.2,archH:1.65,plankCount:36,postStep:4,deckMat:Gt,railMat:te}),Jt({start:{x:-2.7,z:181.6},end:{x:3.7,z:159.7},width:3.2,archH:1.45,plankCount:30,postStep:3,deckMat:se,railMat:It}),Jt({start:{x:10.68,z:237.6},end:{x:24.24,z:231.12},width:3.2,archH:1.25,plankCount:24,postStep:3,deckMat:se,railMat:It});const we=[{x:133.86,z:303.74,openDir:-1},{x:136.51,z:301.62,openDir:1}],he=-Math.atan2(301.62-303.74,136.51-133.86);for(const k of we){const B=t.getSurfaceHeight(k.x,k.z),Y=new M(new U(.95,4.35,.95),Vt);Y.position.set(k.x,B+2.1,k.z),Y.rotation.y=he,Y.castShadow=!0,Y.receiveShadow=!0,n.add(Y);const nt=new M(new U(1.12,.22,1.12),zt);nt.position.set(k.x,B+4.35,k.z),nt.rotation.y=he,nt.castShadow=!0,n.add(nt);const lt=new jt;lt.position.set(k.x,B,k.z),lt.rotation.y=he+k.openDir*1.15;const ut=new M(new U(1.45,2.2,.08),ee);ut.position.set(-k.openDir*.72,1.25,0),ut.castShadow=!0,lt.add(ut),n.add(lt)}const ue=new H({color:988970,roughness:.4,metalness:.75}),et=[{x:189.5,z:158.3,openDir:1},{x:189.6,z:153,openDir:-1}],Wt=Math.PI/2;for(const k of et){const B=t.getSurfaceHeight(k.x,k.z),Y=new M(new U(1.05,4.45,1.05),Vt);Y.position.set(k.x,B+2.15,k.z),Y.castShadow=!0,Y.receiveShadow=!0,n.add(Y);const nt=new M(new U(1.22,.24,1.22),zt);nt.position.set(k.x,B+4.45,k.z),nt.castShadow=!0,n.add(nt);const lt=new jt;lt.position.set(k.x,B,k.z),lt.rotation.y=Wt+k.openDir*1.3;const ut=2.4,Xt=new M(new U(ut,.1,.08),ue);Xt.position.set(k.openDir*(ut*.5),3.15,0),lt.add(Xt);const Nt=new M(new U(ut,.12,.08),ue);Nt.position.set(k.openDir*(ut*.5),.35,0),lt.add(Nt);for(let Ut=0;Ut<=7;Ut++){const C=k.openDir*(.15+Ut/7*(ut-.25)),G=new M(new Ot(.035,.035,2.95,6),ue);G.position.set(C,1.75,0),G.castShadow=!0,lt.add(G)}n.add(lt)}const wt=189.7,Mt=128.4,Yt=t.getSurfaceHeight(wt,Mt),Ht=new jt;Ht.position.set(wt,Yt,Mt),Ht.rotation.y=Math.PI/2;const ne=2.6,Ee=2.6,Xe=new M(new U(ne,.1,.08),ue);Xe.position.set(0,Ee,0),Xe.castShadow=!0,Ht.add(Xe);const Se=new M(new U(ne,.07,.07),ue);Se.position.set(0,Ee*.52,0),Se.castShadow=!0,Ht.add(Se);const rn=new M(new U(ne,.1,.08),ue);rn.position.set(0,.15,0),rn.castShadow=!0,Ht.add(rn);for(const k of[-ne*.5,ne*.5]){const B=new M(new U(.1,Ee,.1),ue);B.position.set(k,Ee*.5+.05,0),B.castShadow=!0,Ht.add(B)}for(let k=1;k<9;k++){const B=-ne*.5+k/9*ne,Y=new M(new Ot(.032,.032,Ee-.12,6),ue);Y.position.set(B,Ee*.5+.08,0),Y.castShadow=!0,Ht.add(Y)}n.add(Ht),e&&e.addBuilding({minX:wt-.35,maxX:wt+.35,minZ:Mt-ne*.5,maxZ:Mt+ne*.5,roofY:Yt+Ee+1});const hn=({start:k,end:B,roadW:Y=7.6,roadColor:nt=4148059,archLift:lt=.24})=>{const ut=B.x-k.x,Xt=B.z-k.z,Nt=Math.hypot(ut,Xt),Ut=Math.atan2(Xt,ut),C=-Math.sin(Ut),G=Math.cos(Ut),$=t.getSurfaceHeight(k.x,k.z)+.26,Q=t.getSurfaceHeight(B.x,B.z)+.26,q=ye=>(1-ye)*$+ye*Q+Math.sin(ye*Math.PI)*lt,_t=new H({color:nt,roughness:.9,side:de,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),Lt=12,Tt=Y*.5,Rt=Tt+.5,Bt=[],Zt=[],Ft=[],Qt=[];for(let ye=0;ye<=Lt;ye++){const be=ye/Lt,ve=k.x+ut*be,ce=k.z+Xt*be,ke=q(be);if(Bt.push(ve+C*Tt,ke,ce+G*Tt),Bt.push(ve-C*Tt,ke,ce-G*Tt),Ft.push(ve+C*Rt,ke-.04,ce+G*Rt),Ft.push(ve-C*Rt,ke-.04,ce-G*Rt),Ft.push(ve+C*Rt,ke-.52,ce+G*Rt),Ft.push(ve-C*Rt,ke-.52,ce-G*Rt),ye<Lt){const Ze=ye*2;Zt.push(Ze,Ze+1,Ze+2,Ze+1,Ze+3,Ze+2);const Le=ye*4,Re=(ye+1)*4;Qt.push(Le,Le+1,Re,Le+1,Re+1,Re),Qt.push(Le,Re,Le+2,Le+2,Re,Re+2),Qt.push(Le+1,Le+3,Re+1,Le+3,Re+3,Re+1)}}const ae=new Ce;ae.setAttribute("position",new re(Bt,3)),ae.setIndex(Zt),ae.computeVertexNormals();const oe=new M(ae,_t);oe.receiveShadow=!0,oe.renderOrder=5,n.add(oe);const fe=new Ce;fe.setAttribute("position",new re(Ft,3)),fe.setIndex(Qt),fe.computeVertexNormals();const ie=new M(fe,Vt);ie.castShadow=!0,ie.receiveShadow=!0,n.add(ie);const qt=new jt,Ve=Math.atan2(Q-$,Nt),ge=(k.x+B.x)*.5,Pe=(k.z+B.z)*.5;qt.position.set(ge,($+Q)*.5+lt*.5,Pe),qt.rotation.order="YXZ",qt.rotation.y=-Ut,qt.rotation.z=Ve;for(const ye of[-1,1]){const be=ye*(Tt+.25),ve=new M(new U(Nt,.92,.44),Vt);ve.position.set(0,.42,be),ve.castShadow=!0,ve.receiveShadow=!0,qt.add(ve);const ce=new M(new U(Nt+.1,.14,.56),zt);ce.position.set(0,.92,be),ce.castShadow=!0,qt.add(ce);for(const ke of[-Nt*.5+.35,0,Nt*.5-.35]){const Ze=new M(new U(.7,1.15,.68),zt);Ze.position.set(ke,.5,be),Ze.castShadow=!0,qt.add(Ze)}}n.add(qt),t.addBridgeSurface({ax:k.x,az:k.z,bx:B.x,bz:B.z,halfWidth:Tt+.3,getHeightAtT:q})};hn({start:{x:196.17,z:214.96},end:{x:193.39,z:244.91},roadW:7.6,roadColor:4148059,archLift:.28}),hn({start:{x:-274.95,z:235.65},end:{x:-285.01,z:215.68},roadW:6.6,roadColor:4674921,archLift:.18}),hn({start:{x:332.69,z:61.54},end:{x:320.4,z:61.54},roadW:7.6,roadColor:4148059,archLift:.22}),hn({start:{x:141.85,z:32.19},end:{x:134.73,z:56.15},roadW:6.4,roadColor:6583435,archLift:.32});const Hi=t.getSurfaceHeight(134.73,56.15);for(const k of[{x:131.05,z:55.05,dir:1},{x:138.4,z:57.25,dir:-1}]){const B=new jt;B.position.set(k.x,Hi,k.z),B.rotation.y=-.2888+k.dir*1.15;const Y=3.5,nt=new M(new U(Y,.12,.09),ue);nt.position.set(k.dir*(Y*.5),3.1,0),B.add(nt);const lt=new M(new U(Y,.09,.08),ue);lt.position.set(k.dir*(Y*.5),1.65,0),B.add(lt);const ut=new M(new U(Y,.14,.09),ue);ut.position.set(k.dir*(Y*.5),.3,0),B.add(ut);for(let Xt=0;Xt<=10;Xt++){const Nt=k.dir*(.15+Xt/10*(Y-.3)),Ut=new M(new Ot(.038,.038,3.05,6),ue);Ut.position.set(Nt,1.72,0),Ut.castShadow=!0,B.add(Ut)}n.add(B)}const Gi=new H({color:2386729,roughness:.88}),Pn=new H({color:1461798,roughness:.9}),oi=(k,B)=>{const Y=B.x-k.x,nt=B.z-k.z,lt=Math.hypot(Y,nt),ut=Math.atan2(nt,Y),Xt=-Math.sin(ut),Nt=Math.cos(ut),Ut=.08,C=.92,G=lt*(C-Ut),$=Math.max(4,Math.floor(G/4.6));for(const Q of[-1,1]){const q=Xt*Q*3.1,_t=Nt*Q*3.1,Lt=6;for(let Tt=0;Tt<Lt;Tt++){const Rt=Ut+(C-Ut)*Tt/Lt,Bt=Ut+(C-Ut)*(Tt+1)/Lt,Zt=(Rt+Bt)*.5,Ft=k.x+Y*Zt+q,Qt=k.z+nt*Zt+_t,ae=t.getSurfaceHeight(Ft,Qt),oe=G/Lt+.08,fe=new M(new U(oe,3.6,2.2),Gi);fe.position.set(Ft,ae+2.2+1.8,Qt),fe.rotation.y=-ut,fe.castShadow=!0,fe.receiveShadow=!0,n.add(fe)}for(let Tt=0;Tt<=$;Tt++){const Rt=Ut+(C-Ut)*Tt/$,Bt=k.x+Y*Rt+q,Zt=k.z+nt*Rt+_t,Ft=t.getSurfaceHeight(Bt,Zt),Qt=new M(new Ot(.18,.24,2.4,7),p);Qt.position.set(Bt,Ft+1.2,Zt),Qt.castShadow=!0,n.add(Qt),e&&e.addBuilding({minX:Bt-.3,maxX:Bt+.3,minZ:Zt-.3,maxZ:Zt+.3,roofY:Ft+5.5})}}};oi({x:73.99,z:211.38},{x:57.96,z:276.64}),oi({x:114.86,z:223.16},{x:98.76,z:287.29});const Vi=[[118.5,232,1.15],[125,234.5,1],[132,236,1.25],[139.5,238.5,.95],[146.5,241,1.1],[152.5,243.5,.9],[116.5,240,1.3],[123.5,242.5,1.05],[130.5,245,1.2],[138,246.5,1.35],[145,248.5,1],[114.5,249,1.1],[121.5,251.5,1.25],[129,253,.95],[136.5,254.5,1.15],[143,255,.9],[112,257.5,1.2],[119.5,259.5,1.05],[127,260.5,1.3],[133.5,262,1],[109.5,266,1.15],[117,267.5,1.25],[124,269,.95],[107,274.5,1.05],[114,275.5,1.2],[105,281.5,.95]];for(const[k,B,Y]of Vi){const nt=t.getSurfaceHeight(k,B),lt=new M(new Ot(.16*Y,.26*Y,2.8*Y,7),p);lt.position.set(k,nt+1.4*Y,B),lt.castShadow=!0,n.add(lt);for(const[ut,Xt,Nt]of[[2.8,1.85,3],[4.5,1.45,2.7],[6,1,2.3]]){const Ut=new M(new _i(Xt*Y,Nt*Y,9),Pn);Ut.position.set(k,nt+ut*Y,B),Ut.castShadow=!0,Ut.receiveShadow=!0,n.add(Ut)}if(e){const ut=.32*Y;e.addBuilding({minX:k-ut,maxX:k+ut,minZ:B-ut,maxZ:B+ut,roofY:nt+7.2*Y})}}return i.add(n),{hedgeCount:g.length,treeCount:x.length,walkMeshes:f}}class e2{constructor(t,e,n){this.terrain=e,this.collisionWorld=n,this.position=new X(201.5,0,13),this.velocityY=0,this.onGround=!0,this.yaw=0,this.radius=.45,this.active=!0,this.flying=!1,this.indoorMode=!1,this.flyBoost=1,this.walkPhase=0,this.touchMoveX=0,this.touchMoveY=0,this.landmarkGroup=null,this.groundMeshes=null,this.indoorCollisionWorld=null,this.cars=null,this.raycaster=new el,this.downDir=new X(0,-1,0),this.rayOrigin=new X,this.mesh=this.createCharacterMesh(),t.add(this.mesh),this.snapToTerrain()}setLandmarkGroup(t){this.landmarkGroup=t}setGroundMeshes(t){this.groundMeshes=t}setRoofMeshes(t){this.roofMeshes=t||[]}setIndoorCollisionWorld(t){this.indoorCollisionWorld=t}getRoadSurfaceHeight(t,e,n){var o;if(!((o=this.groundMeshes)!=null&&o.length)||this.indoorMode)return-1/0;this.rayOrigin.set(t,n+1.4,e),this.raycaster.set(this.rayOrigin,this.downDir),this.raycaster.far=4;const s=this.raycaster.intersectObjects(this.groundMeshes,!1);return s.length>0?s[0].point.y+.03:-1/0}getRoofSurfaceHeight(t,e,n){var o;if(!((o=this.roofMeshes)!=null&&o.length)||this.indoorMode)return-1/0;this.rayOrigin.set(t,n+1.4,e),this.raycaster.set(this.rayOrigin,this.downDir),this.raycaster.far=6;const s=this.raycaster.intersectObjects(this.roofMeshes,!1);return s.length>0?s[0].point.y+.02:-1/0}setCars(t){this.cars=t}resolveCarCollisions(){if(!this.cars||this.indoorMode)return-1/0;let t=-1/0;for(let e=0;e<this.cars.length;e++){const n=this.cars[e],s=this.position.x-n.position.x,o=this.position.z-n.position.z;if(s*s+o*o>12)continue;const r=Math.cos(n.heading),a=Math.sin(n.heading),c=s*r-o*a,l=s*a+o*r,d=(n.modelType==="bus"?1.25:.88)+this.radius,u=(n.modelType==="bus"?5.1:n.modelType==="roomster"?2.12:1.78)+this.radius,p=n.position.y+(n.modelType==="bus"?3.05:n.modelType==="roomster"?1.52:1.4);if(Math.abs(c)<d&&Math.abs(l)<u)if(this.position.y>=p-.35)p>t&&(t=p);else{const h=d-Math.abs(c),g=u-Math.abs(l);let x=0,m=0;h<g?x=c>=0?h:-h:m=l>=0?g:-g,this.position.x+=x*r+m*a,this.position.z+=-x*a+m*r}}return t}getCustomLandmarkHeight(t,e,n){if(!this.landmarkGroup||this.indoorMode)return-1/0;this.rayOrigin.set(t,n+1.4,e),this.raycaster.set(this.rayOrigin,this.downDir),this.raycaster.far=80;const s=this.raycaster.intersectObjects(this.landmarkGroup.children,!0);return s.length>0?s[0].point.y:-1/0}createCharacterMesh(){const t=new jt,e=new H({color:16040595,roughness:.62}),n=new H({color:3876378,roughness:.78}),s=new H({color:16317180,roughness:.25}),o=new H({color:1976635,roughness:.25}),r=new H({color:223649,roughness:.58}),a=new H({color:481669,roughness:.65}),c=new H({color:14742270,roughness:.68}),l=new H({color:1976635,roughness:.76}),d=new H({color:1120295,roughness:.55}),u=new H({color:14870768,roughness:.7}),p=[new vt(.01,0),new vt(.19,.02),new vt(.205,.14),new vt(.195,.28),new vt(.225,.46),new vt(.215,.6),new vt(.135,.66),new vt(.08,.68)],h=new Ii(p,20),g=new M(h,r);g.scale.set(1.08,1,.72),g.position.y=.82,t.add(g);const x=new M(new Ot(.2,.205,.06,20),a);x.scale.set(1.07,1,.73),x.position.y=.84,t.add(x);const m=new M(new Be(.185,16,12),l);m.scale.set(1.08,.78,.74),m.position.y=.79,t.add(m);const f=new M(new Xn(.105,.028,8,18),c);f.rotation.x=Math.PI/2,f.position.y=1.49,t.add(f);const w=new M(new Ot(.068,.082,.13,14),e);w.position.y=1.54,t.add(w);const _=new jt;_.position.y=1.72;const v=new M(new Be(.175,22,16),e);v.scale.set(.94,1.06,.98),_.add(v);for(const O of[-1,1]){const N=new M(new Be(.036,10,8),e);N.scale.set(.55,1,.75),N.position.set(O*.162,-.01,-.01),_.add(N)}const T=new M(new Be(.181,20,14,0,Math.PI*2,0,Math.PI*.48),n);T.scale.set(.97,1.02,1.01),T.rotation.x=-.28,T.position.set(0,.02,-.015),_.add(T);const b=new M(new Be(.168,16,12),n);b.scale.set(.94,.85,.72),b.position.set(0,-.02,-.065),_.add(b);for(const O of[-.058,.058]){const N=new M(new Be(.019,10,8),s);N.scale.set(1,1.08,.5),N.position.set(O,.01,.158),_.add(N);const Z=new M(new Be(.012,8,8),o);Z.scale.set(1,1,.6),Z.position.set(O,.01,.164),_.add(Z);const V=new M(new gn(.005,.032,4,6),n);V.rotation.z=Math.PI/2,V.position.set(O,.044,.158),_.add(V)}const A=new M(new Be(.016,8,8),e);A.scale.set(.85,1,1.1),A.position.set(0,-.018,.172),_.add(A);const R=new M(new Xn(.024,.0045,6,10,Math.PI*.75),n);R.rotation.z=Math.PI*1.125,R.position.set(0,-.052,.156),_.add(R),t.add(_);const S=[new vt(.005,0),new vt(.072,.02),new vt(.07,.14),new vt(.062,.28),new vt(.052,.42),new vt(.038,.44)],y=new Ii(S,14);y.rotateX(Math.PI);const E=O=>{const N=new jt;N.position.set(O*.235,1.4,0);const Z=new M(new Be(.074,12,10),r);N.add(Z);const V=new M(y,r);N.add(V);const at=new M(new Ot(.053,.05,.04,12),a);at.position.y=-.43,N.add(at);const ft=new M(new Be(.052,12,10),e);return ft.scale.set(.85,1.15,.92),ft.position.y=-.48,N.add(ft),N};this.leftArm=E(-1),this.rightArm=E(1),t.add(this.leftArm),t.add(this.rightArm);const z=[new vt(.005,0),new vt(.095,.02),new vt(.092,.18),new vt(.08,.36),new vt(.072,.54),new vt(.064,.68),new vt(.045,.7)],F=new Ii(z,14);F.rotateX(Math.PI);const I=O=>{const N=new jt;N.position.set(O*.11,.79,0);const Z=new M(new Be(.094,12,10),l);N.add(Z);const V=new M(F,l);N.add(V);const at=new M(new gn(.066,.11,6,12),d);at.rotation.x=Math.PI/2,at.scale.set(1,1,.78),at.position.set(0,-.73,.045),N.add(at);const ft=new M(new gn(.068,.112,6,12),u);return ft.rotation.x=Math.PI/2,ft.scale.set(1.03,1.03,.28),ft.position.set(0,-.768,.045),N.add(ft),N};return this.leftLeg=I(-1),this.rightLeg=I(1),t.add(this.leftLeg),t.add(this.rightLeg),t.traverse(O=>{O.isMesh&&(O.castShadow=!0,O.receiveShadow=!0)}),t}snapToTerrain(){const t=this.terrain.getSurfaceHeight(this.position.x,this.position.z),e=this.getRoadSurfaceHeight(this.position.x,this.position.z,t);this.position.y=Math.max(t,e),this.mesh.position.copy(this.position)}setActive(t){this.active=t,this.mesh.visible=t,t||(this.flying=!1)}toggleFly(){return this.active?(this.flying=!this.flying,this.flyBoost=1,this.velocityY=0,this.flying&&this.onGround&&(this.position.y+=.6,this.onGround=!1),this.flying):!1}update(t,e,n){if(!this.active)return 0;let s=this.touchMoveY,o=this.touchMoveX;(e.has("KeyW")||e.has("ArrowUp"))&&(s+=1),(e.has("KeyS")||e.has("ArrowDown"))&&(s-=1),(e.has("KeyD")||e.has("ArrowRight"))&&(o+=1),(e.has("KeyA")||e.has("ArrowLeft"))&&(o-=1);const r=Math.abs(s)>.05||Math.abs(o)>.05,a=e.has("ShiftLeft")||e.has("ShiftRight");this.flying&&a?this.flyBoost=Math.min(8,this.flyBoost+t*2.8):this.flyBoost=Math.max(1,this.flyBoost-t*6);const c=this.flying?22*this.flyBoost:a?11.5:6.2;let l=0;if(r){const w=Math.sin(n),_=Math.cos(n);let v=-w*s+_*o,T=-_*s-w*o;const b=Math.hypot(v,T)||1;v/=b,T/=b;let A=this.position.x+v*c*t,R=this.position.z+T*c*t;if(this.indoorMode)if(this.indoorCollisionWorld){const S=this.indoorCollisionWorld.resolveCircle(A,R,this.radius,this.position.y);this.position.x=S.x,this.position.z=S.z}else this.position.x=A,this.position.z=R;else{if(this.landmarkGroup){const y=new X(v,0,T);for(const E of[.6,1.35]){this.rayOrigin.set(this.position.x,this.position.y+E,this.position.z),this.raycaster.set(this.rayOrigin,y),this.raycaster.far=this.radius+c*t+.15;const z=this.raycaster.intersectObjects(this.landmarkGroup.children,!0);if(z.length>0&&z[0].face){const F=z[0].face.normal.clone().transformDirection(z[0].object.matrixWorld);if(F.y=0,F.lengthSq()>1e-4){F.normalize();const I=(A-this.position.x)*F.x+(R-this.position.z)*F.z;I<0&&(A-=F.x*I,R-=F.z*I)}}}}const S=this.collisionWorld.resolveCircle(A,R,this.radius,this.position.y);this.position.x=S.x,this.position.z=S.z}this.yaw=Math.atan2(v,T),this.walkPhase+=t*(a?14:9),l=c}else{this.walkPhase=0;const w=this.indoorMode?this.indoorCollisionWorld:this.collisionWorld;if(w){const _=w.resolveCircle(this.position.x,this.position.z,this.radius,this.position.y);this.position.x=_.x,this.position.z=_.z}}const d=this.resolveCarCollisions(),u=this.indoorMode?0:this.terrain.getSurfaceHeight(this.position.x,this.position.z,this.position.y),p=this.indoorMode?this.indoorCollisionWorld:this.collisionWorld,h=p?p.getRoofHeightAt(this.position.x,this.position.z):-1/0,g=this.flying?-1/0:this.getRoadSurfaceHeight(this.position.x,this.position.z,this.position.y),x=h>-1/0?this.getRoofSurfaceHeight(this.position.x,this.position.z,this.position.y):-1/0,m=this.position.y>u+1.5?this.getCustomLandmarkHeight(this.position.x,this.position.z,this.position.y):-1/0,f=Math.max(u,g,x,h,m,d);if(this.flying){const w=14*Math.min(4.2,this.flyBoost);let _=0;e.has("Space")&&(_+=1),(e.has("KeyC")||e.has("ControlLeft"))&&(_-=1),this.position.y+=_*w*t,this.position.y<=f&&(this.position.y=f,this.flying=!1,this.onGround=!0),this.leftLeg.rotation.x=.15,this.rightLeg.rotation.x=-.15,this.leftArm.rotation.x=-.25,this.rightArm.rotation.x=-.25}else{e.has("Space")&&this.onGround&&(this.velocityY=7.2,this.onGround=!1),this.velocityY-=20*t,this.position.y+=this.velocityY*t,this.position.y<=f&&(this.position.y=f,this.velocityY=0,this.onGround=!0);const w=Math.sin(this.walkPhase)*.48;this.leftLeg.rotation.x=w,this.rightLeg.rotation.x=-w,this.leftArm.rotation.x=-w*.85,this.rightArm.rotation.x=w*.85}return this.mesh.position.copy(this.position),this.mesh.rotation.y=this.yaw,l}}class ti{constructor(t,e,n,s={}){this.scene=t,this.terrain=e,this.collisionWorld=n,this.modelType=s.model||"up",this.bodyColor=s.color??16317180,this.baseColor=new le(this.modelType==="bus"?16317180:this.bodyColor),this.stripeColor=this.bodyColor,this.position=new X(s.x??-28,0,s.z??-45),this.heading=s.heading??0,this.speed=0,this.trafficSpeed=0,this.steerAngle=0,this.touchSteer=0,this.touchThrottle=0,this.radius=this.modelType==="bus"?1.95:this.modelType==="vw_transporter"?1.75:1.55,this.occupied=!1,this.lockedForSale=!!s.lockedForSale,this.salePrice=s.salePrice??0,this.displayName=s.displayName??"",this.impactVx=0,this.impactVz=0,this.angularVel=0,this.stunTimer=0,this.health=100,this.damageLevel=0,this.isBurning=!1,this.exploded=!1,this.smokeTimer=0,this.flameTimer=0,this.smokeParticles=[],this.explosionEffects=[],this.wheels=[],this.bodyMesh=null,this.bodyMat=null,this.lightMat=null,this.tailMat=null,this.mesh=this.modelType==="bus"?this.createBusMesh(this.stripeColor):this.modelType==="roomster"?this.createRoomsterMesh(this.bodyColor):["vw_golf","vw_passat","vw_tiguan","vw_transporter","vw_beetle","skoda_fabia","skoda_octavia","skoda_kodiaq"].includes(this.modelType)?this.createVwMesh(this.modelType,this.bodyColor):this.createCarMesh(this.bodyColor),this.mesh.userData.carEntity=this,this.mesh.traverse(o=>{o.userData.carEntity=this}),t.add(this.mesh),this.snapToTerrain()}createRoomsterMesh(t=16317180){const e=new jt,n=new H({color:t,roughness:.22,metalness:.32}),s=new H({color:989995,roughness:.06,metalness:.85}),o=new H({color:1120295,roughness:.65}),r=new H({color:14870768,roughness:.2,metalness:.85}),a=new H({color:13358561,roughness:.3,metalness:.75}),c=new H({color:988970,roughness:.85}),l=new H({color:16707722,emissive:16707722,emissiveIntensity:.85}),d=new H({color:16096779,emissive:14251782,emissiveIntensity:.4}),u=new H({color:15680580,emissive:12131356,emissiveIntensity:.65}),p=new H({color:16777215,roughness:.4}),h=new un;h.moveTo(-1.98,.28),h.quadraticCurveTo(-2.08,.42,-2.06,.66),h.quadraticCurveTo(-2.04,.84,-1.78,.9),h.lineTo(-1.12,1.02),h.quadraticCurveTo(-.88,1.38,-.52,1.5),h.lineTo(1.52,1.52),h.quadraticCurveTo(1.82,1.5,1.94,1.18),h.lineTo(2.04,.62),h.quadraticCurveTo(2.08,.36,1.95,.28),h.closePath();const g=1.44,x=new Ln(h,{depth:g,bevelEnabled:!0,bevelThickness:.14,bevelSize:.1,bevelSegments:4,curveSegments:12});x.translate(0,0,-g/2),x.rotateY(-Math.PI/2);const m=new M(x,n);this.bodyMesh=m,this.bodyMat=n,this.lightMat=l,this.tailMat=u,e.add(m),((E,z,F,I,O,N,Z)=>{const V=new un;V.moveTo(E,z),V.quadraticCurveTo(F,I,O,N),V.lineTo(O+.04,N-.05),V.quadraticCurveTo(F+.05,I-.05,E+.05,z-.04),V.closePath();const at=new Ln(V,{depth:Z,bevelEnabled:!1,curveSegments:12});at.translate(0,0,-Z/2),at.rotateY(-Math.PI/2),e.add(new M(at,s))})(-1.16,1.07,-.94,1.46,-.53,1.605,1.38);for(const E of[-.28,.22]){const z=new M(new U(.42,.02,.03),o);z.position.set(E,1.14,-1.11),z.rotation.z=.08,e.add(z)}for(const E of[-.85,.85]){const z=Math.sign(E),F=new M(new gn(.045,.1,4,8),n);F.rotation.z=Math.PI/2,F.position.set(z*.94,.98,-.68),e.add(F);const I=new M(new gn(.025,2.7,4,8),o);I.rotation.x=Math.PI/2,I.position.set(z*.88,.48,.05),e.add(I);const O=new M(new U(.05,.46,2.38),o);O.position.set(E,1.25,.52),e.add(O);const N=new M(new U(.06,.39,.86),s);N.position.set(E+z*.015,1.24,-.2),e.add(N);const Z=new M(new U(.06,.42,1.32),s);Z.position.set(E+z*.015,1.26,.98),e.add(Z);for(const V of[.15,.92]){const at=new M(new U(.04,.035,.14),o);at.position.set(E+z*.03,.86,V),e.add(at)}}const w=new M(new U(1.28,.44,.08),s);w.position.set(0,1.28,2.04),w.rotation.x=-.22,e.add(w);const _=new M(new U(.5,.13,.05),p);_.position.set(0,.62,2.13),e.add(_);const v=new M(new gn(.14,.48,4,10),r);v.rotation.z=Math.PI/2,v.position.set(0,.68,-2.18),e.add(v);const T=new M(new gn(.11,.44,4,10),o);T.rotation.z=Math.PI/2,T.position.set(0,.68,-2.2),e.add(T);const b=new M(new U(.5,.13,.05),p);b.position.set(0,.44,-2.19),e.add(b);for(const E of[-.54,.54]){const z=new M(new gn(.035,2,4,8),o);z.rotation.x=Math.PI/2,z.position.set(E,1.66,.48),e.add(z)}const A=new M(new Ot(.012,.02,.25,8),o);A.position.set(0,1.74,-.45),A.rotation.x=-.35,e.add(A);for(const E of[-.62,.62]){const z=Math.sign(E),F=new M(new U(.32,.18,.1),o);F.position.set(E,.7,-2.14),e.add(F);const I=new M(new U(.22,.13,.08),l);I.position.set(E-z*.03,.7,-2.17),e.add(I);const O=new M(new U(.08,.13,.08),d);O.position.set(E+z*.11,.7,-2.16),e.add(O);const N=new M(new gn(.08,.34,4,8),u);N.position.set(E*1.15,.88,2.09),e.add(N)}const R=new Ot(.34,.34,.22,20);R.rotateZ(Math.PI/2);const S=new Ot(.21,.21,.24,16);S.rotateZ(Math.PI/2);const y=new Ot(.07,.07,.26,12);y.rotateZ(Math.PI/2);for(const[E,z,F]of[[-.84,.34,-1.32],[.84,.34,-1.32],[-.84,.34,1.32],[.84,.34,1.32]]){const I=new jt;I.position.set(E,z,F),I.add(new M(R,c)),I.add(new M(S,a)),I.add(new M(y,o)),e.add(I),this.wheels.push(I)}return e.traverse(E=>{E.isMesh&&(E.castShadow=!0,E.receiveShadow=!0)}),e}createVwMesh(t,e=16317180){const n=new jt,s=new H({color:e,roughness:.22,metalness:.34}),o=new H({color:989995,roughness:.06,metalness:.85}),r=new H({color:1120295,roughness:.7}),a=new H({color:14870768,roughness:.2,metalness:.85}),c=new H({color:13358561,roughness:.3,metalness:.75}),l=new H({color:988970,roughness:.85}),d=new H({color:16707722,emissive:16707722,emissiveIntensity:.85}),u=new H({color:15680580,emissive:12131356,emissiveIntensity:.65}),p={vw_golf:{bodyW:1.54,wheelR:.34,wheelX:.87,wheelZ:1.35,pts:[[-2.02,.28],[-2.12,.56],[-1.96,.86],[-1.18,.96],[-.62,1.44],[1.46,1.44],[1.86,1.16],[2.04,.58],[1.96,.28]],ws:[-1.22,1,-.94,1.38,-.62,1.53],winY:1.19,winH:.38,winZ:.36,winLen:1.95,frontZ:-2.14,rearZ:2.06,hlY:.66,roofRails:!1,spoiler:!0,roundHL:!1},vw_passat:{bodyW:1.58,wheelR:.35,wheelX:.9,wheelZ:1.48,pts:[[-2.26,.28],[-2.36,.58],[-2.16,.86],[-1.22,.96],[-.66,1.44],[.92,1.44],[1.48,1],[2.22,.94],[2.32,.56],[2.22,.28]],ws:[-1.26,1,-.98,1.38,-.66,1.53],winY:1.19,winH:.36,winZ:.14,winLen:1.85,frontZ:-2.38,rearZ:2.34,hlY:.68,roofRails:!1,spoiler:!1,roundHL:!1},vw_tiguan:{bodyW:1.62,wheelR:.39,wheelX:.92,wheelZ:1.42,pts:[[-2.14,.34],[-2.24,.66],[-2.06,1],[-1.24,1.08],[-.72,1.64],[1.58,1.64],[2,1.32],[2.16,.68],[2.06,.34]],ws:[-1.28,1.12,-1,1.54,-.72,1.72],winY:1.34,winH:.42,winZ:.38,winLen:2.05,frontZ:-2.26,rearZ:2.18,hlY:.82,roofRails:!0,spoiler:!0,roundHL:!1},vw_transporter:{bodyW:1.68,wheelR:.37,wheelX:.95,wheelZ:1.56,pts:[[-2.32,.32],[-2.42,.72],[-2.26,1.06],[-1.72,1.12],[-1.32,1.94],[2.18,1.94],[2.36,1.6],[2.4,.62],[2.28,.32]],ws:[-1.76,1.16,-1.54,1.68,-1.32,2.02],winY:1.52,winH:.54,winZ:.38,winLen:3.15,frontZ:-2.44,rearZ:2.42,hlY:.84,roofRails:!1,spoiler:!1,roundHL:!1},vw_beetle:{bodyW:1.52,wheelR:.34,wheelX:.88,wheelZ:1.28,pts:[[-1.96,.28],[-2.06,.54],[-1.88,.84],[-1.26,.98],[-.62,1.5],[.22,1.56],[1.14,1.38],[1.82,.92],[1.96,.52],[1.86,.28]],ws:[-1.28,1.02,-.96,1.42,-.62,1.58],winY:1.22,winH:.36,winZ:.14,winLen:1.55,frontZ:-2.08,rearZ:1.98,hlY:.68,roofRails:!1,spoiler:!1,roundHL:!0},skoda_fabia:{bodyW:1.5,wheelR:.33,wheelX:.85,wheelZ:1.3,pts:[[-1.95,.27],[-2.05,.54],[-1.88,.84],[-1.14,.95],[-.58,1.42],[1.38,1.42],[1.78,1.12],[1.95,.56],[1.88,.27]],ws:[-1.18,.99,-.9,1.36,-.58,1.51],winY:1.17,winH:.37,winZ:.32,winLen:1.85,frontZ:-2.07,rearZ:1.97,hlY:.65,roofRails:!1,spoiler:!0,roundHL:!1},skoda_octavia:{bodyW:1.58,wheelR:.35,wheelX:.9,wheelZ:1.44,pts:[[-2.2,.28],[-2.3,.56],[-2.1,.86],[-1.18,.96],[-.62,1.43],[.98,1.43],[1.58,1.04],[2.16,.94],[2.26,.56],[2.16,.28]],ws:[-1.22,1,-.94,1.37,-.62,1.52],winY:1.18,winH:.36,winZ:.16,winLen:1.82,frontZ:-2.32,rearZ:2.28,hlY:.67,roofRails:!1,spoiler:!1,roundHL:!1},skoda_kodiaq:{bodyW:1.66,wheelR:.4,wheelX:.94,wheelZ:1.48,pts:[[-2.22,.35],[-2.32,.68],[-2.12,1.02],[-1.26,1.1],[-.72,1.68],[1.66,1.68],[2.08,1.34],[2.24,.68],[2.14,.35]],ws:[-1.3,1.14,-1.02,1.58,-.72,1.76],winY:1.37,winH:.42,winZ:.4,winLen:2.15,frontZ:-2.34,rearZ:2.26,hlY:.84,roofRails:!0,spoiler:!0,roundHL:!1}},h=p[t]||p.vw_golf,g=new un;g.moveTo(h.pts[0][0],h.pts[0][1]);for(let I=1;I<h.pts.length;I++)g.lineTo(h.pts[I][0],h.pts[I][1]);g.closePath();const x=new Ln(g,{depth:h.bodyW,bevelEnabled:!0,bevelThickness:.14,bevelSize:.1,bevelSegments:4,curveSegments:12});x.translate(0,0,-h.bodyW/2),x.rotateY(-Math.PI/2);const m=new M(x,s);this.bodyMesh=m,this.bodyMat=s,this.lightMat=d,this.tailMat=u,n.add(m);const[f,w,_,v,T,b]=h.ws,A=new un;A.moveTo(f,w),A.quadraticCurveTo(_,v,T,b),A.lineTo(T+.04,b-.05),A.quadraticCurveTo(_+.05,v-.05,f+.05,w-.04),A.closePath();const R=new Ln(A,{depth:h.bodyW-.1,bevelEnabled:!1,curveSegments:12});R.translate(0,0,-(h.bodyW-.1)/2),R.rotateY(-Math.PI/2),n.add(new M(R,o));const S=h.bodyW/2+.11;for(const I of[-1,1]){const O=new M(new U(.06,h.winH,h.winLen),o);O.position.set(I*S,h.winY,h.winZ),n.add(O);const N=new M(new gn(.04,.09,4,8),s);N.rotation.z=Math.PI/2,N.position.set(I*(S+.09),h.winY-.2,f+.35),n.add(N)}const y=new M(new U(h.bodyW*.62,.16,.06),r);y.position.set(0,h.hlY,h.frontZ),n.add(y);const E=new M(new Ot(.11,.11,.07,16),a);E.rotation.x=Math.PI/2,E.position.set(0,h.hlY+.04,h.frontZ-.02),n.add(E);for(const I of[-1,1]){if(h.roundHL){const N=new M(new Ot(.11,.11,.08,14),d);N.rotation.x=Math.PI/2,N.position.set(I*(h.bodyW*.36),h.hlY+.04,h.frontZ+.02),n.add(N)}else{const N=new M(new U(.26,.12,.08),d);N.position.set(I*(h.bodyW*.37),h.hlY,h.frontZ-.01),n.add(N)}const O=new M(new U(.26,.12,.08),u);O.position.set(I*(h.bodyW*.37),h.hlY+.12,h.rearZ),n.add(O)}if(h.roofRails)for(const I of[-1,1]){const O=new M(new U(.05,.06,1.85),a);O.position.set(I*(h.bodyW*.38),1.76,.45),n.add(O)}if(h.spoiler){const I=new M(new U(h.bodyW*.85,.05,.24),r);I.position.set(0,h.winY+h.winH*.72,h.rearZ-.22),n.add(I)}const z=new Ot(h.wheelR,h.wheelR,.23,20);z.rotateZ(Math.PI/2);const F=new Ot(h.wheelR*.62,h.wheelR*.62,.25,16);F.rotateZ(Math.PI/2);for(const[I,O,N]of[[-h.wheelX,h.wheelR,-h.wheelZ],[h.wheelX,h.wheelR,-h.wheelZ],[-h.wheelX,h.wheelR,h.wheelZ],[h.wheelX,h.wheelR,h.wheelZ]]){const Z=new jt;Z.position.set(I,O,N),Z.add(new M(z,l)),Z.add(new M(F,c)),n.add(Z),this.wheels.push(Z)}return n.traverse(I=>{I.isMesh&&(I.castShadow=!0,I.receiveShadow=!0)}),n}createCarMesh(t=16317180){const e=new jt,n=new H({color:t,roughness:.22,metalness:.32}),s=new H({color:989995,roughness:.06,metalness:.85}),o=new H({color:1120295,roughness:.7}),r=new H({color:13358561,roughness:.3,metalness:.75}),a=new H({color:988970,roughness:.85}),c=new H({color:16707722,emissive:16707722,emissiveIntensity:.85}),l=new H({color:16096779,emissive:14251782,emissiveIntensity:.4}),d=new H({color:15680580,emissive:12131356,emissiveIntensity:.65}),u=new un;u.moveTo(-1.66,.26),u.quadraticCurveTo(-1.76,.4,-1.73,.64),u.quadraticCurveTo(-1.68,.82,-1.42,.88),u.lineTo(-.98,.96),u.quadraticCurveTo(-.74,1.32,-.36,1.4),u.lineTo(1.24,1.4),u.quadraticCurveTo(1.48,1.38,1.56,1.02),u.lineTo(1.66,.56),u.quadraticCurveTo(1.7,.34,1.58,.26),u.closePath();const p=1.42,h=new Ln(u,{depth:p,bevelEnabled:!0,bevelThickness:.14,bevelSize:.1,bevelSegments:4,curveSegments:12});h.translate(0,0,-p/2),h.rotateY(-Math.PI/2);const g=new M(h,n);this.bodyMesh=g,this.bodyMat=n,this.lightMat=c,this.tailMat=d,e.add(g),((R,S,y,E,z,F,I)=>{const O=new un;O.moveTo(R,S),O.quadraticCurveTo(y,E,z,F),O.lineTo(z+.04,F-.05),O.quadraticCurveTo(y+.05,E-.05,R+.05,S-.04),O.closePath();const N=new Ln(O,{depth:I,bevelEnabled:!1,curveSegments:12});N.translate(0,0,-I/2),N.rotateY(-Math.PI/2),e.add(new M(N,s))})(-1.02,1.01,-.8,1.4,-.37,1.505,1.34);for(const R of[-.26,.2]){const S=new M(new U(.38,.02,.03),o);S.position.set(R,1.07,-.97),S.rotation.z=.08,e.add(S)}for(const R of[-.84,.84]){const S=Math.sign(R),y=new M(new gn(.04,.09,4,8),n);y.rotation.z=Math.PI/2,y.position.set(S*.93,.92,-.58),e.add(y);const E=new M(new U(.05,.42,1.66),o);E.position.set(R,1.18,.36),e.add(E);const z=new M(new U(.06,.36,.82),s);z.position.set(R+S*.015,1.18,-.05),e.add(z);const F=new M(new U(.06,.34,.64),s);F.position.set(R+S*.015,1.18,.82),e.add(F);const I=new M(new U(.04,.035,.13),o);I.position.set(R+S*.03,.84,.28),e.add(I)}const m=new M(new U(1.28,.44,.08),s);m.position.set(0,1.15,1.67),m.rotation.x=-.24,e.add(m);for(const R of[-.66,.66]){const S=new M(new gn(.08,.24,4,8),d);S.position.set(R,.78,1.72),e.add(S)}const f=new M(new gn(.09,1.1,4,8),o);f.rotation.z=Math.PI/2,f.position.set(0,.38,-1.82),e.add(f);const w=new M(new Ot(.11,.11,.06,16),r);w.rotation.x=Math.PI/2,w.position.set(0,.7,-1.84),e.add(w);for(const R of[-.58,.58]){const S=Math.sign(R),y=new M(new U(.3,.17,.1),o);y.position.set(R,.68,-1.8),e.add(y);const E=new M(new U(.2,.12,.08),c);E.position.set(R-S*.03,.68,-1.83),e.add(E);const z=new M(new U(.08,.12,.08),l);z.position.set(R+S*.1,.68,-1.82),e.add(z)}const _=new M(new Ot(.012,.02,.26,8),o);_.position.set(0,1.52,1.05),_.rotation.x=.25,e.add(_);const v=new Ot(.32,.32,.22,20);v.rotateZ(Math.PI/2);const T=new Ot(.2,.2,.24,16);T.rotateZ(Math.PI/2);const b=new Ot(.065,.065,.26,12);b.rotateZ(Math.PI/2);const A=[[-.81,.32,-1.12],[.81,.32,-1.12],[-.81,.32,1.12],[.81,.32,1.12]];for(const[R,S,y]of A){const E=new jt;E.position.set(R,S,y),E.add(new M(v,a)),E.add(new M(T,r)),E.add(new M(b,o)),e.add(E),this.wheels.push(E)}return e.traverse(R=>{R.isMesh&&(R.castShadow=!0,R.receiveShadow=!0)}),e}createVwMesh(t,e=16317180){const n=new jt,s=new H({color:e,roughness:.22,metalness:.34}),o=new H({color:989995,roughness:.06,metalness:.85}),r=new H({color:1120295,roughness:.7}),a=new H({color:14870768,roughness:.2,metalness:.85}),c=new H({color:13358561,roughness:.3,metalness:.75}),l=new H({color:988970,roughness:.85}),d=new H({color:16707722,emissive:16707722,emissiveIntensity:.85}),u=new H({color:15680580,emissive:12131356,emissiveIntensity:.65}),p={vw_golf:{bodyW:1.54,wheelR:.34,wheelX:.87,wheelZ:1.35,pts:[[-2.02,.28],[-2.12,.56],[-1.96,.86],[-1.18,.96],[-.62,1.44],[1.46,1.44],[1.86,1.16],[2.04,.58],[1.96,.28]],ws:[-1.22,1,-.94,1.38,-.62,1.53],winY:1.19,winH:.38,winZ:.36,winLen:1.95,frontZ:-2.14,rearZ:2.06,hlY:.66,roofRails:!1,spoiler:!0,roundHL:!1},vw_passat:{bodyW:1.58,wheelR:.35,wheelX:.9,wheelZ:1.48,pts:[[-2.26,.28],[-2.36,.58],[-2.16,.86],[-1.22,.96],[-.66,1.44],[.92,1.44],[1.48,1],[2.22,.94],[2.32,.56],[2.22,.28]],ws:[-1.26,1,-.98,1.38,-.66,1.53],winY:1.19,winH:.36,winZ:.14,winLen:1.85,frontZ:-2.38,rearZ:2.34,hlY:.68,roofRails:!1,spoiler:!1,roundHL:!1},vw_tiguan:{bodyW:1.62,wheelR:.39,wheelX:.92,wheelZ:1.42,pts:[[-2.14,.34],[-2.24,.66],[-2.06,1],[-1.24,1.08],[-.72,1.64],[1.58,1.64],[2,1.32],[2.16,.68],[2.06,.34]],ws:[-1.28,1.12,-1,1.54,-.72,1.72],winY:1.34,winH:.42,winZ:.38,winLen:2.05,frontZ:-2.26,rearZ:2.18,hlY:.82,roofRails:!0,spoiler:!0,roundHL:!1},vw_transporter:{bodyW:1.68,wheelR:.37,wheelX:.95,wheelZ:1.56,pts:[[-2.32,.32],[-2.42,.72],[-2.26,1.06],[-1.72,1.12],[-1.32,1.94],[2.18,1.94],[2.36,1.6],[2.4,.62],[2.28,.32]],ws:[-1.76,1.16,-1.54,1.68,-1.32,2.02],winY:1.52,winH:.54,winZ:.38,winLen:3.15,frontZ:-2.44,rearZ:2.42,hlY:.84,roofRails:!1,spoiler:!1,roundHL:!1},vw_beetle:{bodyW:1.52,wheelR:.34,wheelX:.88,wheelZ:1.28,pts:[[-1.96,.28],[-2.06,.54],[-1.88,.84],[-1.26,.98],[-.62,1.5],[.22,1.56],[1.14,1.38],[1.82,.92],[1.96,.52],[1.86,.28]],ws:[-1.28,1.02,-.96,1.42,-.62,1.58],winY:1.22,winH:.36,winZ:.14,winLen:1.55,frontZ:-2.08,rearZ:1.98,hlY:.68,roofRails:!1,spoiler:!1,roundHL:!0},skoda_fabia:{bodyW:1.5,wheelR:.33,wheelX:.85,wheelZ:1.3,pts:[[-1.95,.27],[-2.05,.54],[-1.88,.84],[-1.14,.95],[-.58,1.42],[1.38,1.42],[1.78,1.12],[1.95,.56],[1.88,.27]],ws:[-1.18,.99,-.9,1.36,-.58,1.51],winY:1.17,winH:.37,winZ:.32,winLen:1.85,frontZ:-2.07,rearZ:1.97,hlY:.65,roofRails:!1,spoiler:!0,roundHL:!1},skoda_octavia:{bodyW:1.58,wheelR:.35,wheelX:.9,wheelZ:1.44,pts:[[-2.2,.28],[-2.3,.56],[-2.1,.86],[-1.18,.96],[-.62,1.43],[.98,1.43],[1.58,1.04],[2.16,.94],[2.26,.56],[2.16,.28]],ws:[-1.22,1,-.94,1.37,-.62,1.52],winY:1.18,winH:.36,winZ:.16,winLen:1.82,frontZ:-2.32,rearZ:2.28,hlY:.67,roofRails:!1,spoiler:!1,roundHL:!1},skoda_kodiaq:{bodyW:1.66,wheelR:.4,wheelX:.94,wheelZ:1.48,pts:[[-2.22,.35],[-2.32,.68],[-2.12,1.02],[-1.26,1.1],[-.72,1.68],[1.66,1.68],[2.08,1.34],[2.24,.68],[2.14,.35]],ws:[-1.3,1.14,-1.02,1.58,-.72,1.76],winY:1.37,winH:.42,winZ:.4,winLen:2.15,frontZ:-2.34,rearZ:2.26,hlY:.84,roofRails:!0,spoiler:!0,roundHL:!1}},h=p[t]||p.vw_golf,g=new un;g.moveTo(h.pts[0][0],h.pts[0][1]);for(let I=1;I<h.pts.length;I++)g.lineTo(h.pts[I][0],h.pts[I][1]);g.closePath();const x=new Ln(g,{depth:h.bodyW,bevelEnabled:!0,bevelThickness:.14,bevelSize:.1,bevelSegments:4,curveSegments:12});x.translate(0,0,-h.bodyW/2),x.rotateY(-Math.PI/2);const m=new M(x,s);this.bodyMesh=m,this.bodyMat=s,this.lightMat=d,this.tailMat=u,n.add(m);const[f,w,_,v,T,b]=h.ws,A=new un;A.moveTo(f,w),A.quadraticCurveTo(_,v,T,b),A.lineTo(T+.04,b-.05),A.quadraticCurveTo(_+.05,v-.05,f+.05,w-.04),A.closePath();const R=new Ln(A,{depth:h.bodyW-.1,bevelEnabled:!1,curveSegments:12});R.translate(0,0,-(h.bodyW-.1)/2),R.rotateY(-Math.PI/2),n.add(new M(R,o));const S=h.bodyW/2+.11;for(const I of[-1,1]){const O=new M(new U(.06,h.winH,h.winLen),o);O.position.set(I*S,h.winY,h.winZ),n.add(O);const N=new M(new gn(.04,.09,4,8),s);N.rotation.z=Math.PI/2,N.position.set(I*(S+.09),h.winY-.2,f+.35),n.add(N)}const y=new M(new U(h.bodyW*.62,.16,.06),r);y.position.set(0,h.hlY,h.frontZ),n.add(y);const E=new M(new Ot(.11,.11,.07,16),a);E.rotation.x=Math.PI/2,E.position.set(0,h.hlY+.04,h.frontZ-.02),n.add(E);for(const I of[-1,1]){if(h.roundHL){const N=new M(new Ot(.11,.11,.08,14),d);N.rotation.x=Math.PI/2,N.position.set(I*(h.bodyW*.36),h.hlY+.04,h.frontZ+.02),n.add(N)}else{const N=new M(new U(.26,.12,.08),d);N.position.set(I*(h.bodyW*.37),h.hlY,h.frontZ-.01),n.add(N)}const O=new M(new U(.26,.12,.08),u);O.position.set(I*(h.bodyW*.37),h.hlY+.12,h.rearZ),n.add(O)}if(h.roofRails)for(const I of[-1,1]){const O=new M(new U(.05,.06,1.85),a);O.position.set(I*(h.bodyW*.38),1.76,.45),n.add(O)}if(h.spoiler){const I=new M(new U(h.bodyW*.85,.05,.24),r);I.position.set(0,h.winY+h.winH*.72,h.rearZ-.22),n.add(I)}const z=new Ot(h.wheelR,h.wheelR,.23,20);z.rotateZ(Math.PI/2);const F=new Ot(h.wheelR*.62,h.wheelR*.62,.25,16);F.rotateZ(Math.PI/2);for(const[I,O,N]of[[-h.wheelX,h.wheelR,-h.wheelZ],[h.wheelX,h.wheelR,-h.wheelZ],[-h.wheelX,h.wheelR,h.wheelZ],[h.wheelX,h.wheelR,h.wheelZ]]){const Z=new jt;Z.position.set(I,O,N),Z.add(new M(z,l)),Z.add(new M(F,c)),n.add(Z),this.wheels.push(Z)}return n.traverse(I=>{I.isMesh&&(I.castShadow=!0,I.receiveShadow=!0)}),n}createBusMesh(t=165063){const e=new jt,n=new H({color:16317180,roughness:.4,metalness:.15}),s=new H({color:t,roughness:.45}),o=new H({color:988970,roughness:.15,metalness:.7}),r=new H({color:1120295,roughness:.85}),a=new H({color:16096779,emissive:16096779,emissiveIntensity:.85}),c=new H({color:16707722,emissive:16707722,emissiveIntensity:.7}),l=new H({color:15680580,emissive:15680580,emissiveIntensity:.5});this.bodyMat=n,this.lightMat=c,this.tailMat=l;const d=new M(new U(2.45,2.55,10.2),n);d.position.set(0,1.65,0),d.castShadow=!0,d.receiveShadow=!0,e.add(d),this.bodyMesh=d;const u=new M(new U(2.48,.42,10.22),s);u.position.set(0,.95,0),e.add(u);const p=new M(new U(2.26,1.25,.08),o);p.position.set(0,2,-5.09),e.add(p);const h=new M(new U(2.49,1.05,8.8),o);h.position.set(0,2.05,.15),e.add(h);const g=new M(new U(1.5,.24,.09),a);g.position.set(0,2.75,-5.1),e.add(g);for(const m of[-.88,.88]){const f=new M(new U(.35,.18,.08),c);f.position.set(m,.72,-5.1),e.add(f);const w=new M(new U(.32,.22,.08),l);w.position.set(m,.82,5.1),e.add(w)}const x=new Ot(.46,.46,.3,18);x.rotateZ(Math.PI/2);for(const[m,f]of[[-1.12,-3.1],[1.12,-3.1],[-1.12,3],[1.12,3]]){const w=new jt;w.position.set(m,.46,f);const _=new M(x,r);_.castShadow=!0,w.add(_),e.add(w),this.wheels.push(w)}return e}snapToTerrain(){this.position.y=this.terrain.getSurfaceHeight(this.position.x,this.position.z)+.24,this.mesh.position.copy(this.position),this.mesh.rotation.y=this.heading}applyDamage(t){if(t<3.5)return;const e=Math.min(45,(t-3)*4.2);if(this.health=Math.max(0,this.health-e),this.damageLevel=1-this.health/100,this.mesh){const n=this.damageLevel;this.mesh.scale.set(1+n*.03,1-n*.04,1-n*.05)}if(this.bodyMat){const n=this.damageLevel,s=new le(3359061);this.bodyMat.color.copy(this.baseColor).lerp(s,n*.45),this.bodyMat.roughness=.26+n*.55}this.health<65&&this.lightMat&&(this.lightMat.emissiveIntensity=.05,this.lightMat.color.setHex(4674921)),this.health<40&&this.tailMat&&(this.tailMat.emissiveIntensity=.05)}applyBulletHit(t=28){if(!this.exploded){if(this.health=Math.max(0,this.health-t),this.damageLevel=1-this.health/100,this.bodyMat){const e=new le(3359061);this.bodyMat.color.copy(this.baseColor).lerp(e,this.damageLevel*.55),this.bodyMat.roughness=.26+this.damageLevel*.6}this.health<=50&&this.health>0&&(this.isBurning=!0),this.health<=0&&this.explode()}}explode(){if(this.exploded)return;this.exploded=!0,this.isBurning=!1,this.health=0,this.damageLevel=1,this.speed=0,this.trafficSpeed=0,this.stunTimer=999999,this.mesh&&this.mesh.scale.set(1.03,.91,1.02),this.bodyMat&&(this.bodyMat.color.setHex(1120295),this.bodyMat.roughness=.96,this.bodyMat.metalness=.04),this.lightMat&&(this.lightMat.emissiveIntensity=0,this.lightMat.color.setHex(2042167)),this.tailMat&&(this.tailMat.emissiveIntensity=0,this.tailMat.color.setHex(2042167));const t=new qe({color:16347926,transparent:!0,opacity:.92}),e=new M(new Be(1.1,12,10),t);e.position.set(this.position.x,this.position.y+1.1,this.position.z),this.scene.add(e),this.explosionEffects.push({mesh:e,life:.75,maxLife:.75,grow:4.5});const n=new qe({color:16707722,transparent:!0,opacity:.95}),s=new M(new Be(.7,10,8),n);s.position.set(this.position.x,this.position.y+1.2,this.position.z),this.scene.add(s),this.explosionEffects.push({mesh:s,life:.45,maxLife:.45,grow:5.5})}repair(){this.health=100,this.damageLevel=0,this.isBurning=!1,this.exploded=!1,this.stunTimer=0,this.mesh&&this.mesh.scale.set(1,1,1),this.bodyMat&&(this.bodyMat.color.copy(this.baseColor),this.bodyMat.roughness=.26,this.bodyMat.metalness=.35),this.lightMat&&(this.lightMat.emissiveIntensity=.65,this.lightMat.color.setHex(16707722)),this.tailMat&&(this.tailMat.emissiveIntensity=.45)}updateSmoke(t){for(let e=this.explosionEffects.length-1;e>=0;e--){const n=this.explosionEffects[e];n.life-=t,n.life<=0?(this.scene.remove(n.mesh),this.explosionEffects.splice(e,1)):(n.mesh.scale.addScalar(t*n.grow),n.mesh.position.y+=t*1.8,n.mesh.material.opacity=Math.max(0,n.life/n.maxLife*.92))}for(let e=this.smokeParticles.length-1;e>=0;e--){const n=this.smokeParticles[e];n.life-=t,n.life<=0?(this.scene.remove(n.mesh),this.smokeParticles.splice(e,1)):(n.mesh.position.y+=t*(n.rise||2.4),n.mesh.position.x+=n.vx*t,n.mesh.position.z+=n.vz*t,n.mesh.scale.addScalar(t*(n.grow||1.1)),n.mesh.material.opacity=Math.max(0,n.life/n.maxLife*(n.baseOpacity||.55)))}if(this.isBurning&&(this.flameTimer-=t,this.flameTimer<=0)){this.flameTimer=.08;const e=-Math.sin(this.heading),n=-Math.cos(this.heading),s=Math.random()>.4?16347926:16436245,o=new qe({color:s,transparent:!0,opacity:.88}),r=new M(new Be(.28,7,6),o);r.position.set(this.position.x+e*1.2+(Math.random()-.5)*.6,this.position.y+1,this.position.z+n*1.2+(Math.random()-.5)*.6),this.scene.add(r),this.smokeParticles.push({mesh:r,life:.42,maxLife:.42,vx:(Math.random()-.5)*.6,vz:(Math.random()-.5)*.6,rise:3.1,grow:.5,baseOpacity:.88})}if(!(this.health>=60&&!this.exploded&&!this.isBurning)&&(this.smokeTimer-=t,this.smokeTimer<=0)){this.smokeTimer=this.isBurning?.09:this.exploded?.22:this.health<25?.12:.25;const e=-Math.sin(this.heading),n=-Math.cos(this.heading),s=new qe({color:this.exploded||this.isBurning||this.health<25?1120295:6583435,transparent:!0,opacity:.65}),o=new M(new Be(this.exploded?.34:.24,7,6),s);o.position.set(this.position.x+e*1.25+(Math.random()-.5)*.4,this.position.y+1.15,this.position.z+n*1.25+(Math.random()-.5)*.4),this.scene.add(o),this.smokeParticles.push({mesh:o,life:this.exploded?1.5:1.1,maxLife:this.exploded?1.5:1.1,vx:(Math.random()-.5)*.8,vz:(Math.random()-.5)*.8})}}update(t,e){if(this.updateSmoke(t),this.exploded)return 0;this.stunTimer>0&&(this.stunTimer=Math.max(0,this.stunTimer-t));const n=this.health<=0?.45:1-this.damageLevel*.25,s=(e.has("ShiftLeft")||e.has("ShiftRight")?32:24)*n,o=-10,r=18*n,a=28,c=4.2;if(this.occupied){e.has("KeyR")&&this.repair();const g=this.touchThrottle+(e.has("KeyW")||e.has("ArrowUp")?1:0)-(e.has("KeyS")||e.has("ArrowDown")?1:0);if(g>.1)this.speed+=r*Math.min(1,g)*t;else if(g<-.1)this.speed-=(this.speed>0?a:r*.7)*Math.min(1,-g)*t;else{const f=Math.sign(this.speed),w=Math.max(0,Math.abs(this.speed)-c*t);this.speed=f*w}if(e.has("Space")){const f=Math.sign(this.speed),w=Math.max(0,Math.abs(this.speed)-a*1.4*t);this.speed=f*w}this.speed=Math.max(o,Math.min(s,this.speed));const x=this.touchSteer+(e.has("KeyA")||e.has("ArrowLeft")?1:0)-(e.has("KeyD")||e.has("ArrowRight")?1:0),m=Math.max(-1,Math.min(1,x))*.55;if(this.steerAngle+=(m-this.steerAngle)*Math.min(1,t*10),Math.abs(this.speed)>.25){const f=this.speed/12*(1/(1+Math.abs(this.speed)*.03));this.heading+=this.steerAngle*f*t*3.2}}else{const g=Math.sign(this.speed),x=Math.max(0,Math.abs(this.speed)-c*2*t);this.speed=g*x}this.heading+=this.angularVel*t,this.angularVel*=Math.max(0,1-t*5.5);const l=-Math.sin(this.heading),d=-Math.cos(this.heading),u=this.position.x+(l*this.speed+this.impactVx)*t,p=this.position.z+(d*this.speed+this.impactVz)*t;if(this.impactVx*=Math.max(0,1-t*4.5),this.impactVz*=Math.max(0,1-t*4.5),this.occupied||this.takenByPlayer||this.stunTimer>0||Math.abs(this.impactVx)>.2||Math.abs(this.impactVz)>.2||Math.abs(this.speed)>.1){const g=this.collisionWorld.resolveCircle(u,p,this.radius);if(this.position.x=g.x,this.position.z=g.z,g.collided){const f=Math.hypot(l*this.speed+this.impactVx,d*this.speed+this.impactVz);f>4&&this.applyDamage(f),this.speed=-this.speed*.25,this.impactVx*=-.25,this.impactVz*=-.25}const x=this.terrain.getSurfaceHeight(this.position.x,this.position.z)+.24,m=this.terrain.getSurfaceHeight(this.position.x+l*1.5,this.position.z+d*1.5)+.24;this.position.y=x,this.mesh.position.copy(this.position),this.mesh.rotation.order="YXZ",this.mesh.rotation.y=this.heading,this.mesh.rotation.x=Math.atan2(m-x,1.5)}return this.wheels[0].rotation.y=this.steerAngle,this.wheels[1].rotation.y=this.steerAngle,Math.abs(this.speed)}}function n2(i){for(let n=0;n<i.length;n++){const s=i[n];for(let o=n+1;o<i.length;o++){const r=i[o],a=r.position.x-s.position.x,c=r.position.z-s.position.z,l=a*a+c*c;if(l>=7.5625||l<1e-6)continue;const d=Math.sqrt(l),u=a/d,p=c/d,h=(2.75-d)*.5;s.position.x-=u*h,s.position.z-=p*h,r.position.x+=u*h,r.position.z+=p*h;const g=s.occupied?s.speed:s.trafficSpeed,x=r.occupied?r.speed:r.trafficSpeed,m=-Math.sin(s.heading)*g+s.impactVx,f=-Math.cos(s.heading)*g+s.impactVz,w=-Math.sin(r.heading)*x+r.impactVx,_=-Math.cos(r.heading)*x+r.impactVz,v=!s.occupied&&!s.takenByPlayer&&Math.hypot(s.impactVx,s.impactVz)<.5,T=!r.occupied&&!r.takenByPlayer&&Math.hypot(r.impactVx,r.impactVz)<.5;if(v&&T)continue;const b=(m-w)*u+(f-_)*p;if(b>.4){const A=b*.72;s.impactVx-=u*A,s.impactVz-=p*A,r.impactVx+=u*A,r.impactVz+=p*A,s.speed*=.4,r.speed*=.4,s.angularVel+=(Math.random()-.5)*.6*Math.min(3,b*.25),r.angularVel+=(Math.random()-.5)*.9*Math.min(4,b*.35),s.occupied||(s.stunTimer=Math.max(s.stunTimer,2.5)),r.occupied||(r.stunTimer=Math.max(r.stunTimer,2.5)),s.applyDamage(b),r.applyDamage(b)}}}}const Nh=[14427686,2450411,15381256,1483594,13358561,4674921,16347926,16317180];class i2{constructor(t,e,n,s,o=null,r=96,a=null,c=null){if(this.scene=t,this.terrain=e,this.collisionWorld=n,this.cars=o,this.roadPaths=s||[],this.findRoadPath=c,this.agents=[],this.buses=[],this.stationBuses=[],this.activeShuttle=null,this.roadPaths.length>0){this.nodeConnections=this.buildJunctionGraph(this.roadPaths);for(let h=0;h<r;h++){const g=Math.floor((h*13+3)%this.roadPaths.length),x=this.roadPaths[g],m=["up","roomster","vw_golf","vw_passat","vw_tiguan","vw_transporter","vw_beetle","skoda_fabia","skoda_octavia","skoda_kodiaq"],f=m[h%m.length],w=Nh[h%Nh.length],_=new ti(t,e,n,{model:f,color:w});o&&o.push(_);const v=h%3===0?-1:1,T=Math.max(0,x.length-2),b=x.length>=2?h*3%(T+1)+(v<0?1:0):0;this.agents.push({entity:_,pathIdx:g,path:x,segIdx:Math.min(x.length-1,Math.max(0,b)),t:h*.23%1,dir:v,speed:8.5+h%5*1.4,rngSeed:(h*9301+49297)%233280})}}if(a&&a.length>=2){const h=[{frac:.12,dir:1,stripe:165063},{frac:.45,dir:1,stripe:14427686},{frac:.58,dir:-1,stripe:165063},{frac:.86,dir:-1,stripe:1483594}];for(const g of h){const x=new ti(t,e,n,{model:"bus",color:g.stripe});o&&o.push(x);const m=Math.max(1,Math.min(a.length-2,Math.floor(g.frac*(a.length-1))));this.buses.push({entity:x,path:a,segIdx:m,t:0,dir:g.dir,speed:10.5,stopTimer:0,stopCooldown:0})}}const l=-72.5,d=-238.5,u=Math.atan2(55.2,43.5),p=new ti(t,e,n,{model:"bus",color:1920728,x:l,z:d,heading:u});o&&o.push(p),this.shuttleBus={entity:p,mesh:p.mesh,wheels:p.wheels,position:p.position,heading:u,homeX:l,homeZ:d,homeHeading:u,respawnTimer:0,speed:0,riding:!1,tripTime:0,tripDuration:5.2,startPos:new X(l,p.position.y,d),endPos:new X(l,p.position.y,d),destLabel:"",onArrive:null},this.stationBuses.push(this.shuttleBus)}spawnVillageBuses(t){if(t!=null&&t.length)for(const e of t){let n=e.x,s=e.z,o=Math.atan2(e.x,e.z);if(this.findRoadPath){const a=this.findRoadPath(0,0,e.x,e.z);if(a&&a.length>=2){const c=a[a.length-1];let l=Math.max(0,a.length-2);for(let f=a.length-1;f>=1;f--)if(Math.hypot(a[f].x-c.x,a[f].z-c.z)>=65){l=f;break}const d=a[l],u=a[Math.min(a.length-1,l+1)],p=u.x-d.x,h=u.z-d.z,g=Math.hypot(p,h)||1,x=p/g,m=h/g;n=d.x-m*1.8,s=d.z+x*1.8,o=Math.atan2(-x,-m)}}const r=new ti(this.scene,this.terrain,this.collisionWorld,{model:"bus",color:165063,x:n,z:s,heading:o});this.cars&&this.cars.push(r),this.stationBuses.push({entity:r,mesh:r.mesh,wheels:r.wheels,position:r.position,heading:o,homeX:n,homeZ:s,homeHeading:o,respawnTimer:0,speed:0,riding:!1,tripTime:0,tripDuration:7,startPos:new X(n,r.position.y,s),endPos:new X(n,r.position.y,s),destLabel:"",onArrive:null})}}getNearestStationBus(t){if(this.isShuttleRiding())return null;let e=null,n=7;for(const s of this.stationBuses){if(s.riding||s.entity.exploded||s.entity.occupied)continue;const o=Math.hypot(t.x-s.position.x,t.z-s.position.z);o<n&&(n=o,e=s)}return e}isNearShuttleBus(t){return!!this.getNearestStationBus(t)}isShuttleRiding(){var t;return!!((t=this.activeShuttle)!=null&&t.riding)}getRidingBus(){var t;return(t=this.activeShuttle)!=null&&t.riding?this.activeShuttle:null}estimateShuttleDistance(t,e,n=null){const s=n||this.shuttleBus;if(!s)return 0;const o=this.findRoadPath?this.findRoadPath(s.position.x,s.position.z,t,e):[];if(!o||o.length<2)return Math.hypot(t-s.position.x,e-s.position.z);let r=0;for(let a=1;a<o.length;a++)r+=Math.hypot(o[a].x-o[a-1].x,o[a].z-o[a-1].z);return r}startShuttleTrip(t,e,n,s,o=null){const r=o||this.shuttleBus;if(!r||this.isShuttleRiding())return;r.riding=!0,r.tripTime=0,this.activeShuttle=r;let a=this.findRoadPath?this.findRoadPath(r.position.x,r.position.z,t,e):[];(!a||a.length<2)&&(a=[{x:r.position.x,z:r.position.z},{x:t,z:e}]);const c=[0];let l=0;for(let d=1;d<a.length;d++)l+=Math.hypot(a[d].x-a[d-1].x,a[d].z-a[d-1].z),c.push(l);r.routePts=a,r.cumDist=c,r.totalDist=Math.max(1,l),r.tripDuration=Math.max(7,Math.min(14,r.totalDist/340)),r.destLabel=n,r.onArrive=s}createBusMesh(t=165063){const e=new jt,n=new H({color:16317180,roughness:.4,metalness:.15}),s=new H({color:t,roughness:.45}),o=new H({color:988970,roughness:.15,metalness:.7}),r=new H({color:1120295,roughness:.85}),a=new H({color:16096779,emissive:16096779,emissiveIntensity:.85}),c=new H({color:16707722,emissive:16707722,emissiveIntensity:.7}),l=new H({color:15680580,emissive:15680580,emissiveIntensity:.5}),d=new M(new U(2.45,2.55,10.2),n);d.position.set(0,1.65,0),d.castShadow=!0,d.receiveShadow=!0,e.add(d);const u=new M(new U(2.48,.42,10.22),s);u.position.set(0,.95,0),e.add(u);const p=new M(new U(2.26,1.25,.08),o);p.position.set(0,2,-5.09),e.add(p);const h=new M(new U(2.49,1.05,8.8),o);h.position.set(0,2.05,.15),e.add(h);const g=new M(new U(1.5,.24,.09),a);g.position.set(0,2.75,-5.1),e.add(g);for(const f of[-.88,.88]){const w=new M(new U(.35,.18,.08),c);w.position.set(f,.72,-5.1),e.add(w);const _=new M(new U(.32,.22,.08),l);_.position.set(f,.82,5.1),e.add(_)}const x=new Ot(.46,.46,.3,18);x.rotateZ(Math.PI/2);const m=[];for(const[f,w]of[[-1.12,-3.1],[1.12,-3.1],[-1.12,3],[1.12,3]]){const _=new M(x,r);_.position.set(f,.46,w),_.castShadow=!0,e.add(_),m.push(_)}return{mesh:e,wheels:m}}buildJunctionGraph(t){const e=t.map(r=>r.map(()=>[])),n=16,s=4.5,o=new Map;for(let r=0;r<t.length;r++){const a=t[r];for(let c=0;c<a.length;c++){const l=a[c],d=`${Math.round(l.x/s)},${Math.round(l.z/s)}`;let u=o.get(d);u||(u=[],o.set(d,u)),u.push({pIdx:r,i:c,x:l.x,z:l.z})}}for(let r=0;r<t.length;r++){const a=t[r];for(let c=0;c<a.length;c++){const l=a[c],d=Math.round(l.x/s),u=Math.round(l.z/s);for(let p=-1;p<=1;p++)for(let h=-1;h<=1;h++){const g=o.get(`${d+p},${u+h}`);if(g)for(const x of g){if(x.pIdx<=r)continue;const m=l.x-x.x,f=l.z-x.z;if(m*m+f*f<=n){const w=x.pIdx,_=x.i,v=t[w];_+1<v.length&&e[r][c].push({pathIdx:w,segIdx:_,dir:1}),_-1>=0&&e[r][c].push({pathIdx:w,segIdx:_,dir:-1}),c+1<a.length&&e[w][_].push({pathIdx:r,segIdx:c,dir:1}),c-1>=0&&e[w][_].push({pathIdx:r,segIdx:c,dir:-1})}}}}}return e}nextRand(t){return t.rngSeed=(t.rngSeed*9301+49297)%233280,t.rngSeed/233280}pickNextRoute(t,e,n,s,o){var d;const r=(d=this.nodeConnections[t.pathIdx])==null?void 0:d[e];if(!r||r.length===0||!o&&this.nextRand(t)>.4)return!1;const a=[];for(const u of r){const p=this.roadPaths[u.pathIdx],h=p[u.segIdx],g=p[u.segIdx+u.dir];if(!h||!g)continue;const x=g.x-h.x,m=g.z-h.z,f=Math.hypot(x,m)||1;x/f*n+m/f*s>-.35&&a.push(u)}const c=a.length>0?a:r,l=c[Math.floor(this.nextRand(t)*c.length)];return t.pathIdx=l.pathIdx,t.path=this.roadPaths[l.pathIdx],t.segIdx=l.segIdx,t.dir=l.dir,t.t=0,!0}update(t){var e,n,s;for(const o of this.stationBuses)(e=o.entity)!=null&&e.exploded&&!o.riding&&!o.entity.occupied?(o.respawnTimer=(o.respawnTimer??0)+t,o.respawnTimer>=60&&(o.entity.repair(),o.entity.position.set(o.homeX,0,o.homeZ),o.entity.heading=o.homeHeading,o.entity.speed=0,o.entity.impactVx=0,o.entity.impactVz=0,o.entity.angularVel=0,o.entity.snapToTerrain(),o.heading=o.homeHeading,o.respawnTimer=0)):o.respawnTimer=0;for(const o of this.agents){if(o.entity.occupied||o.entity.takenByPlayer||o.entity.exploded||o.entity.stunTimer>0)continue;const r=o.path,a=o.segIdx+o.dir;if(a<0||a>=r.length){const y=Math.max(0,Math.min(r.length-1,o.segIdx-o.dir)),E=r[y],z=r[o.segIdx],F=z.x-E.x,I=z.z-E.z,O=Math.hypot(F,I)||1;this.pickNextRoute(o,o.segIdx,F/O,I/O,!0)||(o.dir*=-1,o.t=0);continue}const c=r[o.segIdx],l=r[a],d=l.x-c.x,u=l.z-c.z,p=Math.hypot(d,u)||1,h=d/p,g=u/p,x=-g*1.5,m=h*1.5,f=c.x+d*o.t+x,w=c.z+u*o.t+m;let _=1;for(const y of this.agents){if(y===o)continue;const E=y.entity.position.x-f,z=y.entity.position.z-w;if(E*E+z*z>64)continue;const F=E*h+z*g,I=-E*g+z*h;if(F>.3&&F<7.5&&Math.abs(I)<2.2){if(F<4.6){_=0;break}_=Math.min(_,(F-4.6)/2.9)}}const v=o.speed*_;if(v<=.05){o.entity.trafficSpeed=0;continue}if(o.t+=v*t/p,o.t>=1){o.segIdx=a,o.t-=1;const y=o.segIdx+o.dir<0||o.segIdx+o.dir>=r.length;this.pickNextRoute(o,o.segIdx,h,g,y);continue}const T=c.x+d*o.t+x,b=c.z+u*o.t+m,A=this.terrain.getSurfaceHeight(T,b)+.24,R=this.terrain.getSurfaceHeight(T+h*1.5,b+g*1.5)+.24,S=Math.atan2(-h,-g);o.entity.position.set(T,A,b),o.entity.heading=S,o.entity.trafficSpeed=v,o.entity.mesh.position.set(T,A,b),o.entity.mesh.rotation.order="YXZ",o.entity.mesh.rotation.y=S,o.entity.mesh.rotation.x=Math.atan2(R-A,1.5);for(const y of o.entity.wheels)y.rotation.x-=v*t*3.1}for(const o of this.buses){if(o.entity.occupied||o.entity.takenByPlayer||o.entity.exploded||o.entity.stunTimer>0)continue;if(o.stopCooldown>0&&(o.stopCooldown=Math.max(0,o.stopCooldown-t)),o.stopTimer>0){o.stopTimer=Math.max(0,o.stopTimer-t),o.entity.trafficSpeed=0;continue}const r=o.path,a=o.segIdx+o.dir;if(a<0||a>=r.length){o.dir*=-1,o.t=0;continue}const c=r[o.segIdx],l=r[a],d=l.x-c.x,u=l.z-c.z,p=Math.hypot(d,u)||1,h=d/p,g=u/p;if(o.t+=o.speed*t/p,o.t>=1){o.segIdx=a,o.t-=1;continue}const x=-g*1.65,m=h*1.65,f=c.x+d*o.t+x,w=c.z+u*o.t+m;o.stopCooldown<=0&&Math.hypot(f- -75,w- -228)<4.5&&(o.stopTimer=2.5,o.stopCooldown=25);const _=this.terrain.getSurfaceHeight(f,w)+.24,v=this.terrain.getSurfaceHeight(f+h*2.5,w+g*2.5)+.24,T=Math.atan2(-h,-g);o.entity.position.set(f,_,w),o.entity.heading=T,o.entity.trafficSpeed=o.speed,o.entity.mesh.position.set(f,_,w),o.entity.mesh.rotation.order="YXZ",o.entity.mesh.rotation.y=T,o.entity.mesh.rotation.x=Math.atan2(v-_,2.5);for(const b of o.entity.wheels)b.rotation.x-=o.speed*t*2.1}if((n=this.activeShuttle)!=null&&n.riding&&((s=this.activeShuttle.routePts)==null?void 0:s.length)>=2){const o=this.activeShuttle;o.tripTime+=t;const r=Math.min(1,o.tripTime/o.tripDuration),c=r*r*(3-2*r)*o.totalDist;let l=0;for(;l<o.cumDist.length-2&&o.cumDist[l+1]<c;)l++;const d=o.cumDist[l],u=o.cumDist[l+1],p=Math.max(.01,u-d),h=Math.max(0,Math.min(1,(c-d)/p)),g=o.routePts[l],x=o.routePts[l+1],m=x.x-g.x,f=x.z-g.z,w=m/p,_=f/p,v=-_*1.65,T=w*1.65,b=g.x+m*h+v,A=g.z+f*h+T,R=this.terrain.getSurfaceHeight(b,A)+.24,S=this.terrain.getSurfaceHeight(b+w*2.5,A+_*2.5)+.24,y=Math.atan2(-w,-_);o.heading=y;const E=6*r*(1-r);o.speed=o.totalDist/o.tripDuration*E,o.position.set(b,R,A),o.entity.heading=o.heading,o.entity.trafficSpeed=o.speed,o.mesh.position.copy(o.position),o.mesh.rotation.order="YXZ",o.mesh.rotation.y=o.heading,o.mesh.rotation.x=Math.atan2(S-R,2.5);for(const z of o.wheels)z.rotation.x-=Math.min(45,o.speed)*t*2;if(r>=1){o.riding=!1,o.speed=0,o.entity.trafficSpeed=0,this.activeShuttle=null;const z=o.onArrive;o.onArrive=null,z&&z(o.position,o.heading)}}}}const Ra=332.8,Ca=228.8,Pa=338,za=244,Is=203.8,Ls=47.2,wr={pistol:{id:"pistol",name:"Pistole 9mm",desc:"Přesná ruční zbraň na krátkou a střední vzdálenost",price:1200,damage:28,cooldown:.24,pellets:1,spread:0,auto:!1},shotgun:{id:"shotgun",name:"Brokovnice",desc:"Silný rozptyl 6 broků – zničí auto na 1–2 rány",price:3500,damage:18,cooldown:.85,pellets:6,spread:.045,auto:!1},rifle:{id:"rifle",name:"Útočná puška",desc:"Rychlá automatická palba při podržení levého tlačítka",price:6e3,damage:22,cooldown:.11,pellets:1,spread:.012,auto:!0}};class s2{constructor(t,e,n,s,o=null){this.scene=t,this.terrain=e,this.player=n,this.cars=s,this.collisionWorld=o,this.money=500,this.bankMoney=0,this.ammo=0,this.weapons=["none"],this.selectedIdx=0,this.isAiming=!1,this.isFiring=!1,this.cooldown=0,this.recoilTimer=0,this.effects=[],this.menuOpen=!1,this.minigameActive=!1,this.minigameEarned=0,this.minigameHits=0,this.savedLoadout=null,this.minigameTime=0,this.targets=[],this.rangePos=new X(Ra,0,Ca),this.minigamePos=new X(Pa,0,za),this.atmPos=new X(Is,0,Ls),this.raycaster=new el,this.ndcCenter=new vt(0,0),this.buildHandModels(),this.buildRangeStand(),this.buildTargetRange(),this.buildAtmModel(),this.buildHud(),this.refreshPositions(),this.updateWeaponVisibility()}hasAnyWeapon(){return this.weapons.length>1}get currentWeapon(){return this.weapons[this.selectedIdx]||"none"}createGunMesh(t){const e=new jt,n=new H({color:1976635,roughness:.35,metalness:.78}),s=new H({color:988970,roughness:.8}),o=new H({color:7877903,roughness:.75});if(t==="pistol"){const r=new M(new U(.055,.24,.065),n);r.position.set(0,-.1,.04),r.castShadow=!0,e.add(r);const a=new M(new Ot(.015,.015,.06,8),n);a.position.set(0,-.23,.045),e.add(a);const c=new M(new U(.048,.075,.13),s);c.position.set(0,-.01,-.025),c.rotation.x=.2,c.castShadow=!0,e.add(c)}else if(t==="shotgun"){const r=new M(new U(.06,.26,.1),o);r.position.set(0,.06,.01),r.castShadow=!0,e.add(r);const a=new M(new Ot(.026,.028,.68,8),n);a.position.set(0,-.34,.045),a.castShadow=!0,e.add(a);const c=new M(new U(.07,.18,.07),o);c.position.set(0,-.32,.015),e.add(c)}else if(t==="rifle"){const r=new M(new U(.065,.44,.1),n);r.position.set(0,-.14,.04),r.castShadow=!0,e.add(r);const a=new M(new Ot(.016,.018,.34,8),n);a.position.set(0,-.48,.05),a.castShadow=!0,e.add(a);const c=new M(new U(.045,.08,.18),s);c.position.set(0,-.22,-.08),c.rotation.x=-.22,e.add(c);const l=new M(new U(.048,.07,.12),s);l.position.set(0,-.02,-.03),e.add(l)}return e}buildHandModels(){this.handModels={pistol:this.createGunMesh("pistol"),shotgun:this.createGunMesh("shotgun"),rifle:this.createGunMesh("rifle")};for(const e of Object.keys(this.handModels)){const n=this.handModels[e];n.position.set(0,-.49,.02),n.visible=!1,this.player.rightArm.add(n)}const t=new qe({color:16707722,transparent:!0,opacity:.95});this.muzzleFlash=new M(new Be(.11,8,6),t),this.muzzleFlash.position.set(0,-.82,.05),this.muzzleFlash.visible=!1,this.player.rightArm.add(this.muzzleFlash)}buildRangeStand(){this.rangeGroup=new jt;const t=new gi(1.1,1.45,32);t.rotateX(-Math.PI/2);const e=new M(t,new qe({color:16436245,side:de,transparent:!0,opacity:.85}));e.position.y=.08,this.rangeGroup.add(e);const n=new H({color:1976635,roughness:.5,metalness:.4}),s=new M(new U(.22,1.8,.22),n);s.position.y=.9,s.castShadow=!0,this.rangeGroup.add(s);const o=document.createElement("canvas");o.width=256,o.height=128;const r=o.getContext("2d");r.fillStyle="#0f172a",r.fillRect(0,0,256,128),r.strokeStyle="#facc15",r.lineWidth=6,r.strokeRect(4,4,248,120),r.fillStyle="#facc15",r.font="bold 30px system-ui, sans-serif",r.textAlign="center",r.fillText("STŘELNICE",128,54),r.fillStyle="#f8fafc",r.font="600 20px system-ui, sans-serif",r.fillText("Zbraně a náboje [E]",128,92);const a=new Oe(o);a.colorSpace=pe;const c=new H({map:a,emissive:16777215,emissiveMap:a,emissiveIntensity:.25}),l=new M(new U(1.8,.9,.14),c);l.position.y=2.05,l.rotation.y=-Math.PI/2,this.rangeGroup.add(l),this.scene.add(this.rangeGroup)}buildTargetRange(){this.minigameStandGroup=new jt;const t=new M(new gi(1.75,2.15,28).rotateX(-Math.PI/2),new qe({color:2278750,transparent:!0,opacity:.72,side:de}));t.position.y=.08,this.minigameStandGroup.add(t);const e=new H({color:1976635,roughness:.5,metalness:.4}),n=new M(new U(.2,1.8,.2),e);n.position.y=.9,n.castShadow=!0,this.minigameStandGroup.add(n);const s=document.createElement("canvas");s.width=256,s.height=128;const o=s.getContext("2d");o.fillStyle="#052e16",o.fillRect(0,0,256,128),o.strokeStyle="#4ade80",o.lineWidth=6,o.strokeRect(4,4,248,120),o.fillStyle="#4ade80",o.font="bold 26px system-ui, sans-serif",o.textAlign="center",o.fillText("TERČOVÁ STŘELBA",128,52),o.fillStyle="#f8fafc",o.font="600 18px system-ui, sans-serif",o.fillText("Zdarma · Výdělek [E]",128,90);const r=new Oe(s);r.colorSpace=pe;const a=new H({map:r,emissive:16777215,emissiveMap:r,emissiveIntensity:.25}),c=new M(new U(1.9,.9,.14),a);c.position.y=2.05,this.minigameStandGroup.add(c),this.scene.add(this.minigameStandGroup),this.benchGroup=new jt;const l=new H({color:7877903,roughness:.8}),d=new M(new U(20,.12,.7),l);d.position.set(347,.92,246.2),d.castShadow=!0,d.receiveShadow=!0,this.benchGroup.add(d);for(const f of[337.5,347,356.5]){const w=new M(new U(.2,.92,.2),l);w.position.set(f,.46,246.2),w.castShadow=!0,this.benchGroup.add(w)}this.scene.add(this.benchGroup);const u=document.createElement("canvas");u.width=256,u.height=256;const p=u.getContext("2d");p.fillStyle="#f8fafc",p.fillRect(0,0,256,256);const h=[{r:118,col:"#0f172a"},{r:92,col:"#f8fafc"},{r:66,col:"#dc2626"},{r:40,col:"#f8fafc"},{r:18,col:"#facc15"}];for(const f of h)p.beginPath(),p.arc(128,128,f.r,0,Math.PI*2),p.fillStyle=f.col,p.fill();const g=new Oe(u);g.colorSpace=pe;const x=new H({map:g,roughness:.55}),m=[{x:339.5,z:253,amp:0,speed:0,phase:0,reward:25},{x:351.5,z:255,amp:0,speed:0,phase:0,reward:30},{x:345,z:259,amp:3.2,speed:1.4,phase:.4,reward:45},{x:339.5,z:263.5,amp:3.8,speed:1.9,phase:1.8,reward:60},{x:352.5,z:267.5,amp:4.4,speed:2.3,phase:3.1,reward:75}];for(const f of m){const w=new jt,_=new M(new U(.14,1.35,.14),l);_.position.y=.675,_.castShadow=!0,w.add(_);const v=new jt;v.position.y=1.35;const T=new M(new U(1.15,1.15,.08),x);T.position.y=.35,T.castShadow=!0,v.add(T),w.add(v),this.scene.add(w);const b={group:w,pivot:v,board:T,baseX:f.x,baseZ:f.z,amp:f.amp,speed:f.speed,phase:f.phase,reward:f.reward,hitCooldown:0};T.userData.targetEntity=b,this.targets.push(b)}}buildAtmModel(){this.atmGroup=new jt,this.atmGroup.rotation.y=Math.PI-.15;const t=new H({color:1920728,roughness:.4,metalness:.35}),e=new H({color:13358561,roughness:.35,metalness:.6}),n=new H({color:3718648,emissive:165063,emissiveIntensity:.75,roughness:.2}),s=new M(new U(1.15,3.6,.85),t);s.position.y=.5,s.castShadow=!0,s.receiveShadow=!0,this.atmGroup.add(s);const o=new M(new je(.75,.52),n);o.position.set(0,1.55,.44),this.atmGroup.add(o);const r=new M(new U(.68,.08,.24),e);r.position.set(0,1.1,.48),r.rotation.x=.35,this.atmGroup.add(r);const a=document.createElement("canvas");a.width=256,a.height=64;const c=a.getContext("2d");c.fillStyle="#0f172a",c.fillRect(0,0,256,64),c.fillStyle="#facc15",c.font="bold 34px system-ui, sans-serif",c.textAlign="center",c.textBaseline="middle",c.fillText("BANKOMAT",128,34);const l=new Oe(a);l.colorSpace=pe;const d=new M(new je(.95,.24),new H({map:l,emissive:16777215,emissiveMap:l,emissiveIntensity:.35}));d.position.set(0,2.08,.44),this.atmGroup.add(d);const u=new gi(1,1.3,32);u.rotateX(-Math.PI/2);const p=new M(u,new qe({color:3718648,side:de,transparent:!0,opacity:.85}));p.position.set(0,.08,.9),this.atmGroup.add(p),this.scene.add(this.atmGroup),this.collisionWorld&&this.collisionWorld.addBuilding({minX:Is-.65,maxX:Is+.65,minZ:Ls-.55,maxZ:Ls+.55,roofY:this.terrain.getSurfaceHeight(Is,Ls)+2.4})}refreshPositions(){const t=this.terrain.getSurfaceHeight(Ra,Ca);this.rangePos.set(Ra,t,Ca),this.rangeGroup&&this.rangeGroup.position.copy(this.rangePos);const e=this.terrain.getSurfaceHeight(Pa,za);if(this.minigamePos.set(Pa,e,za),this.minigameStandGroup&&this.minigameStandGroup.position.copy(this.minigamePos),this.benchGroup){const s=this.terrain.getSurfaceHeight(347,246.2);this.benchGroup.position.y=s}for(const s of this.targets){const o=this.terrain.getSurfaceHeight(s.baseX,s.baseZ);s.group.position.set(s.baseX,o,s.baseZ)}const n=this.terrain.getSurfaceHeight(Is,Ls);this.atmPos.set(Is,n,Ls),this.atmGroup&&this.atmGroup.position.copy(this.atmPos)}buildHud(){const t=document.createElement("style");t.textContent=`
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
    `,document.head.appendChild(t),this.crosshairEl=document.createElement("div"),this.crosshairEl.id="crosshair",document.body.appendChild(this.crosshairEl),this.moneyEl=document.createElement("div"),this.moneyEl.id="money-badge",document.body.appendChild(this.moneyEl),this.badgeEl=document.createElement("div"),this.badgeEl.id="weapon-badge",document.body.appendChild(this.badgeEl),this.toastEl=document.createElement("div"),this.toastEl.id="weapon-toast",document.body.appendChild(this.toastEl),this.toastTimer=0,this.promptEl=document.createElement("button"),this.promptEl.type="button",this.promptEl.id="interact-prompt",document.body.appendChild(this.promptEl),this.promptEl.addEventListener("click",()=>{this.isNearAtm(this.player.position)?this.openAtmMenu():this.isNearShootingRange(this.player.position)?this.openShopMenu():this.isNearTargetRange(this.player.position)&&this.toggleTargetMinigame()}),this.modalEl=document.createElement("div"),this.modalEl.id="econ-modal",document.body.appendChild(this.modalEl)}formatKc(t){return`${Math.round(t).toLocaleString("cs-CZ")} Kč`}showToast(t,e=3.5){this.toastEl&&(this.toastEl.textContent=t,this.toastEl.style.display="block",this.toastTimer=e)}isNearAtm(t){return this.player.active&&Math.hypot(t.x-this.atmPos.x,t.z-this.atmPos.z)<4.8}isNearShootingRange(t){return this.player.active&&Math.hypot(t.x-this.rangePos.x,t.z-this.rangePos.z)<4.8}isNearTargetRange(t){return this.player.active?Math.hypot(t.x-this.minigamePos.x,t.z-this.minigamePos.z)<4.8?!0:this.minigameActive&&t.x>=334&&t.x<=360&&t.z>=241&&t.z<=248.5:!1}startTargetMinigame(){this.minigameActive||!this.player.active||(this.savedLoadout={weapons:[...this.weapons],selectedIdx:this.selectedIdx},this.minigameActive=!0,this.minigameEarned=0,this.minigameHits=0,this.weapons=["none","pistol"],this.selectedIdx=1,this.isAiming=!1,this.isFiring=!1,this.updateWeaponVisibility(),this.showToast("Zkušební střelba spuštěna! Náboje jsou zdarma – zasahuj terče a vydělávej peníze.",4.5))}stopTargetMinigame(t=""){if(!this.minigameActive)return;this.minigameActive=!1,this.isAiming=!1,this.isFiring=!1,this.savedLoadout?(this.weapons=this.savedLoadout.weapons,this.selectedIdx=Math.min(this.savedLoadout.selectedIdx,this.weapons.length-1),this.savedLoadout=null):(this.weapons=["none"],this.selectedIdx=0),this.updateWeaponVisibility();const e=t?` (${t})`:"";this.showToast(`Zkušební střelba ukončena${e}. Vyděláno: ${this.formatKc(this.minigameEarned)}`,4)}toggleTargetMinigame(){this.minigameActive?this.stopTargetMinigame():this.startTargetMinigame()}closeMenus(){this.menuOpen=!1,this.modalEl&&(this.modalEl.style.display="none")}openAtmMenu(){var p;this.minigameActive&&this.stopTargetMinigame(),(p=document.exitPointerLock)==null||p.call(document),this.isAiming=!1,this.isFiring=!1,this.menuOpen=!0;const t=document.createElement("div");t.style.cssText="width:min(400px,92vw);background:#0f172a;color:#f8fafc;border:1px solid rgba(56,189,248,0.4);border-radius:16px;padding:18px;font-family:system-ui,sans-serif;box-shadow:0 20px 50px rgba(0,0,0,0.6);";const e=document.createElement("div");e.textContent="Bankomat · Radnice Jaroměřice",e.style.cssText="font-size:16px;font-weight:700;color:#38bdf8;margin-bottom:6px;",t.appendChild(e);const n=document.createElement("div");n.style.cssText="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px;padding:10px;border-radius:10px;background:#1e293b;";const s=()=>{n.innerHTML=`
        <div><div style="font-size:11px;color:#94a3b8;">Hotovost u sebe</div><div style="font-size:15px;font-weight:700;color:#4ade80;">${this.formatKc(this.money)}</div></div>
        <div><div style="font-size:11px;color:#94a3b8;">Uloženo v bankomatu</div><div style="font-size:15px;font-weight:700;color:#38bdf8;">${this.formatKc(this.bankMoney)}</div></div>
      `};s(),t.appendChild(n);const o=document.createElement("div");o.textContent="Zadej částku (Kč):",o.style.cssText="font-size:13px;color:#cbd5e1;margin-bottom:6px;",t.appendChild(o);const r=document.createElement("input");r.type="number",r.min="1",r.step="50",r.value="500",r.style.cssText="width:100%;box-sizing:border-box;padding:10px 12px;border-radius:10px;border:1px solid rgba(255,255,255,0.2);background:#1e293b;color:#f8fafc;font:600 15px system-ui,sans-serif;margin-bottom:10px;",t.appendChild(r);const a=document.createElement("div");a.style.cssText="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:12px;";for(const h of[100,500,1e3,5e3]){const g=document.createElement("button");g.type="button",g.textContent=`+${h.toLocaleString("cs-CZ")}`,g.style.cssText="padding:7px 4px;border-radius:8px;border:1px solid rgba(255,255,255,0.16);background:#1e293b;color:#e2e8f0;font:600 12px system-ui,sans-serif;cursor:pointer;",g.addEventListener("click",()=>{r.value=String((Number(r.value)||0)+h)}),a.appendChild(g)}t.appendChild(a);const c=document.createElement("div");c.style.cssText="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;";const l=document.createElement("button");l.type="button",l.textContent="Uložit peníze",l.style.cssText="padding:10px;border-radius:10px;border:none;background:#16a34a;color:#fff;font:700 14px system-ui,sans-serif;cursor:pointer;",l.addEventListener("click",()=>{const h=Math.max(0,Math.floor(Number(r.value)||0));if(!(h<=0)){if(h>this.money){this.showToast("Nemáš u sebe tolik hotovosti!");return}this.money-=h,this.bankMoney+=h,s(),this.updateWeaponVisibility(),this.showToast(`Uloženo ${this.formatKc(h)} do bankomatu`)}}),c.appendChild(l);const d=document.createElement("button");d.type="button",d.textContent="Vybrat peníze",d.style.cssText="padding:10px;border-radius:10px;border:none;background:#0284c7;color:#fff;font:700 14px system-ui,sans-serif;cursor:pointer;",d.addEventListener("click",()=>{const h=Math.max(0,Math.floor(Number(r.value)||0));if(!(h<=0)){if(h>this.bankMoney){this.showToast("V bankomatu nemáš tolik uložených peněz!");return}this.bankMoney-=h,this.money+=h,s(),this.updateWeaponVisibility(),this.showToast(`Vybráno ${this.formatKc(h)} z bankomatu`)}}),c.appendChild(d),t.appendChild(c);const u=document.createElement("button");u.type="button",u.textContent="Zavřít [Esc]",u.style.cssText="width:100%;padding:8px;border-radius:10px;border:1px solid rgba(255,255,255,0.16);background:transparent;color:#94a3b8;font:600 13px system-ui,sans-serif;cursor:pointer;",u.addEventListener("click",()=>this.closeMenus()),t.appendChild(u),this.modalEl.innerHTML="",this.modalEl.appendChild(t),this.modalEl.style.display="flex"}openShopMenu(){var e;this.minigameActive&&this.stopTargetMinigame(),(e=document.exitPointerLock)==null||e.call(document),this.isAiming=!1,this.isFiring=!1,this.menuOpen=!0;const t=()=>{const n=document.createElement("div");n.style.cssText="width:min(460px,94vw);background:#0f172a;color:#f8fafc;border:1px solid rgba(250,204,21,0.45);border-radius:16px;padding:18px;font-family:system-ui,sans-serif;box-shadow:0 20px 50px rgba(0,0,0,0.6);";const s=document.createElement("div");s.textContent="Střelnice · Obchod se zbraněmi",s.style.cssText="font-size:16px;font-weight:700;color:#facc15;margin-bottom:4px;",n.appendChild(s);const o=document.createElement("div");o.textContent=`Hotovost: ${this.formatKc(this.money)}  ·  Univerzální náboje: ${this.ammo} ks`,o.style.cssText="font-size:13px;font-weight:600;color:#4ade80;margin-bottom:14px;",n.appendChild(o);const r=document.createElement("div");r.textContent="Zbraně (3 varianty):",r.style.cssText="font-size:12px;font-weight:700;text-transform:uppercase;color:#94a3b8;margin-bottom:8px;",n.appendChild(r);for(const d of Object.values(wr)){const u=this.weapons.includes(d.id),p=document.createElement("div");p.style.cssText="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 10px;border-radius:10px;background:#1e293b;border:1px solid rgba(255,255,255,0.1);margin-bottom:8px;";const h=document.createElement("div");h.innerHTML=`<div style="font-weight:700;font-size:14px;">${d.name}</div><div style="font-size:12px;color:#94a3b8;">${d.desc}</div>`,p.appendChild(h);const g=document.createElement("button");g.type="button",u?(g.textContent="Zakoupeno",g.disabled=!0,g.style.cssText="padding:7px 11px;border-radius:8px;border:none;background:#14532d;color:#86efac;font:600 12px system-ui,sans-serif;"):(g.textContent=this.formatKc(d.price),g.style.cssText="padding:7px 11px;border-radius:8px;border:none;background:#eab308;color:#0f172a;font:700 12px system-ui,sans-serif;cursor:pointer;white-space:nowrap;",g.addEventListener("click",()=>{if(this.money<d.price){this.showToast("Nemáš dost peněz! Zajdi si k bankomatu u radnice.");return}this.money-=d.price,this.weapons.push(d.id),this.selectedIdx=this.weapons.length-1,this.updateWeaponVisibility(),this.showToast(`Zakoupena zbraň: ${d.name}`),t()})),p.appendChild(g),n.appendChild(p)}const a=document.createElement("div");a.textContent="Univerzální náboje (pro všechny zbraně):",a.style.cssText="font-size:12px;font-weight:700;text-transform:uppercase;color:#94a3b8;margin:12px 0 8px;",n.appendChild(a);const c=document.createElement("div");c.style.cssText="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px;";for(const d of[{count:30,price:300},{count:100,price:850},{count:300,price:2200}]){const u=document.createElement("button");u.type="button",u.innerHTML=`<div style="font-weight:700;">+${d.count} ks</div><div style="font-size:11px;color:#fde047;">${this.formatKc(d.price)}</div>`,u.style.cssText="padding:8px 6px;border-radius:10px;border:1px solid rgba(255,255,255,0.16);background:#1e293b;color:#f8fafc;font:600 13px system-ui,sans-serif;cursor:pointer;",u.addEventListener("click",()=>{if(this.money<d.price){this.showToast("Nemáš dost peněz! Zajdi si k bankomatu u radnice.");return}this.money-=d.price,this.ammo+=d.count,this.updateWeaponVisibility(),this.showToast(`Dokoupeno +${d.count} univerzálních nábojů`),t()}),c.appendChild(u)}n.appendChild(c);const l=document.createElement("button");l.type="button",l.textContent="Zavřít [Esc]",l.style.cssText="width:100%;padding:8px;border-radius:10px;border:1px solid rgba(255,255,255,0.16);background:transparent;color:#94a3b8;font:600 13px system-ui,sans-serif;cursor:pointer;",l.addEventListener("click",()=>this.closeMenus()),n.appendChild(l),this.modalEl.innerHTML="",this.modalEl.appendChild(n)};t(),this.modalEl.style.display="flex"}cycleWeapon(t=1){this.weapons.length<=1||(this.selectedIdx=(this.selectedIdx+t+this.weapons.length)%this.weapons.length,this.currentWeapon==="none"&&(this.isAiming=!1,this.isFiring=!1),this.updateWeaponVisibility())}setAiming(t){this.isAiming=t&&this.currentWeapon!=="none"&&this.player.active&&!this.menuOpen,this.crosshairEl&&this.crosshairEl.classList.toggle("aiming",this.isAiming)}setFiring(t){this.isFiring=t&&this.currentWeapon!=="none"&&this.player.active&&!this.menuOpen}updateWeaponVisibility(){const t=this.currentWeapon,e=t!=="none"&&this.player.active;for(const[n,s]of Object.entries(this.handModels))s.visible=e&&n===t;if(this.crosshairEl&&(this.crosshairEl.style.display=e?"block":"none",this.crosshairEl.classList.toggle("aiming",this.isAiming)),this.moneyEl&&(this.moneyEl.textContent=this.formatKc(this.money)),this.badgeEl)if(this.minigameActive&&this.player.active)this.badgeEl.style.display="block",this.badgeEl.textContent=`Zkušební pistole · Náboje zdarma (∞) · Výdělek: ${this.formatKc(this.minigameEarned)}`;else if(this.hasAnyWeapon()&&this.player.active){this.badgeEl.style.display="block";const n=wr[t];this.badgeEl.textContent=n?`${n.name} · ${this.ammo} nábojů`:`Holé ruce · ${this.ammo} nábojů`}else this.badgeEl.style.display="none"}spawnTracer(t,e){const n=t.distanceTo(e);if(n<.1)return;const s=new qe({color:16707722,transparent:!0,opacity:.9}),o=new Ot(.018,.018,n,5);o.rotateX(Math.PI/2);const r=new M(o,s);r.position.copy(t).add(e).multiplyScalar(.5),r.lookAt(e),this.scene.add(r),this.effects.push({mesh:r,life:.075,maxLife:.075})}spawnImpactSpark(t,e=!1){const n=new qe({color:e?16347926:14870768,transparent:!0,opacity:.95}),s=new M(new Be(e?.24:.12,7,6),n);s.position.copy(t),this.scene.add(s),this.effects.push({mesh:s,life:.16,maxLife:.16,grow:2.2})}shoot(t){var r,a,c;const e=wr[this.currentWeapon];if(!e||!this.player.active||this.menuOpen||this.cooldown>0)return;if(!this.minigameActive){if(this.ammo<=0){this.cooldown=.35,this.showToast("Došly náboje! Kup si univerzální náboje na Střelnici.",2.5);return}this.ammo-=1}this.cooldown=e.cooldown,this.recoilTimer=Math.min(.16,e.cooldown*.85),this.player.rightArm.rotation.x=-Math.PI*.48,this.player.mesh.updateMatrixWorld(!0);const n=new X;this.muzzleFlash.getWorldPosition(n),this.muzzleFlash.visible=!0;const s=[];if(!this.minigameActive)for(const l of this.cars)l.mesh&&!l.occupied&&s.push(l.mesh);const o=this.minigameActive?this.targets.filter(l=>l.hitCooldown<=0).map(l=>l.board):[];for(let l=0;l<e.pellets;l++){const d=(Math.random()-.5)*e.spread*2,u=(Math.random()-.5)*e.spread*2;this.raycaster.setFromCamera(new vt(d,u),t),this.raycaster.far=160;const p=new X;if(this.raycaster.ray.at(120,p),this.minigameActive&&o.length>0){const x=this.raycaster.intersectObjects(o,!1);if(x.length>0){p.copy(x[0].point);const m=(r=x[0].object.userData)==null?void 0:r.targetEntity;if(m&&m.hitCooldown<=0){const f=new X;m.board.getWorldPosition(f);const w=x[0].point.distanceTo(f)<.22,_=w?m.reward*2:m.reward;this.money+=_,this.minigameEarned+=_,this.minigameHits+=1,m.hitCooldown=.75,this.spawnImpactSpark(p,!0),this.showToast(`+${this.formatKc(_)}${w?" (STŘED!)":""}`,1.8),this.spawnTracer(n,p);continue}}}const h=s.length>0?this.raycaster.intersectObjects(s,!0):[];let g=null;if(h.length>0){p.copy(h[0].point);let x=h[0].object;for(;x&&!((a=x.userData)!=null&&a.carEntity);)x=x.parent;g=((c=x==null?void 0:x.userData)==null?void 0:c.carEntity)||null}g?(g.applyBulletHit(e.damage),this.spawnImpactSpark(p,!0)):this.spawnImpactSpark(p,!1),this.spawnTracer(n,p)}this.updateWeaponVisibility()}update(t,e,n=null){var s;this.cooldown>0&&(this.cooldown=Math.max(0,this.cooldown-t)),this.recoilTimer>0?(this.recoilTimer=Math.max(0,this.recoilTimer-t),this.muzzleFlash&&(this.muzzleFlash.visible=this.recoilTimer>.08)):this.muzzleFlash&&(this.muzzleFlash.visible=!1),this.isFiring&&n&&((s=wr[this.currentWeapon])!=null&&s.auto)&&this.shoot(n),this.toastTimer>0&&(this.toastTimer=Math.max(0,this.toastTimer-t),this.toastTimer<=0&&this.toastEl&&(this.toastEl.style.display="none")),this.minigameTime+=t;for(const o of this.targets){if(o.amp>0){const r=o.baseX+Math.sin(this.minigameTime*o.speed+o.phase)*o.amp;o.group.position.x=r,o.group.position.y=this.terrain.getSurfaceHeight(r,o.baseZ)}o.hitCooldown>0?(o.hitCooldown=Math.max(0,o.hitCooldown-t),o.pivot.rotation.x=_l.lerp(o.pivot.rotation.x,Math.PI*.45,Math.min(1,t*18))):o.pivot.rotation.x=_l.lerp(o.pivot.rotation.x,0,Math.min(1,t*14))}if(this.minigameActive){const o=this.player.position;this.player.active&&o.x>=330&&o.x<=364&&o.z>=238&&o.z<=252||this.stopTargetMinigame("opuštěna střelnice")}this.promptEl&&(!this.menuOpen&&this.isNearAtm(this.player.position)?(this.promptEl.textContent="Bankomat – vklad a výběr [E]",this.promptEl.style.display="block"):!this.menuOpen&&this.isNearShootingRange(this.player.position)?(this.promptEl.textContent="Otevřít obchod Střelnice [E]",this.promptEl.style.display="block"):!this.menuOpen&&this.isNearTargetRange(this.player.position)?(this.promptEl.textContent=this.minigameActive?"Ukončit zkušební střelbu [E]":"Spustit zkušební střelbu na terče [E]",this.promptEl.style.display="block"):this.promptEl.style.display="none");for(let o=this.effects.length-1;o>=0;o--){const r=this.effects[o];r.life-=t,r.life<=0?(this.scene.remove(r.mesh),this.effects.splice(o,1)):(r.mesh.material.opacity=Math.max(0,r.life/r.maxLife),r.grow&&r.mesh.scale.addScalar(t*r.grow))}if(this.updateWeaponVisibility(),this.currentWeapon!=="none"&&this.player.active&&(this.isAiming||this.recoilTimer>0)){const o=this.recoilTimer/.16*.28;this.player.rightArm.rotation.x=-Math.PI*.48-o,this.player.yaw=e+Math.PI,this.player.mesh.rotation.y=this.player.yaw}}}const $i=[{x:-102,z:487.5},{x:-95,z:486.8},{x:-86,z:486},{x:-71,z:484.5},{x:-71,z:533.5},{x:-122,z:533.5},{x:-114,z:504}],vr=-78.8,_r=517.2,Oh=[{model:"up",name:"VW up! 1.0 MPI",colorName:"Bílá",color:16317180,price:4500,x:-101.5,z:494.5,heading:0},{model:"skoda_fabia",name:"Škoda Fabia IV",colorName:"Modrá",color:165063,price:6200,x:-96,z:494.5,heading:0},{model:"vw_beetle",name:"VW Brouk (Beetle)",colorName:"Žlutá",color:16436245,price:8500,x:-81.5,z:494.5,heading:0},{model:"vw_golf",name:"VW Golf VIII",colorName:"Červená",color:14427686,price:11e3,x:-75.5,z:494.5,heading:0},{model:"roomster",name:"Škoda Roomster",colorName:"Stříbrná",color:13358561,price:7500,x:-108.5,z:504.5,heading:0},{model:"vw_golf",name:"VW Golf GTI",colorName:"Černá",color:1120295,price:14500,x:-102.5,z:504.5,heading:0},{model:"skoda_octavia",name:"Škoda Octavia RS",colorName:"Zelená RS",color:1483594,price:15500,x:-96.5,z:504.5,heading:0},{model:"vw_passat",name:"VW Passat B8",colorName:"Šedá",color:6583435,price:16500,x:-81.5,z:504.5,heading:0},{model:"vw_tiguan",name:"VW Tiguan R-Line",colorName:"Oranžová",color:15357964,price:26e3,x:-75.5,z:504.5,heading:0},{model:"up",name:"VW up! GTI",colorName:"Červená",color:12131356,price:6500,x:-112.5,z:515,heading:0},{model:"skoda_octavia",name:"Škoda Octavia 2.0 TDI",colorName:"Bílá",color:16317180,price:17e3,x:-106.5,z:515,heading:0},{model:"vw_passat",name:"VW Passat R-Line",colorName:"Tmavě modrá",color:1981066,price:18500,x:-100.5,z:515,heading:0},{model:"vw_tiguan",name:"VW Tiguan 2.0 TDI",colorName:"Zelená",color:1409085,price:22e3,x:-94.5,z:515,heading:0},{model:"skoda_kodiaq",name:"Škoda Kodiaq 4x4",colorName:"Černá",color:988970,price:27500,x:-114.5,z:526,heading:0},{model:"skoda_kodiaq",name:"Škoda Kodiaq RS",colorName:"Červená",color:14427686,price:31e3,x:-107,z:526,heading:0},{model:"vw_transporter",name:"VW Transporter T6",colorName:"Bílá",color:15857145,price:29e3,x:-98.5,z:526,heading:0}];function o2(i,t,e){let n=!1;for(let s=0,o=e.length-1;s<e.length;o=s++){const r=e[s].x,a=e[s].z,c=e[o].x,l=e[o].z;a>t!=l>t&&i<(c-r)*(t-a)/(l-a)+r&&(n=!n)}return n}class r2{constructor(t,e,n,s,o,r){this.scene=t,this.terrain=e,this.collisionWorld=n,this.cars=s,this.weaponSystem=o,this.player=r,this.menuOpen=!1,this.kioskPos=new X(vr,0,_r),this.entries=[],this.terrainSynced=[],this.group=new jt,this.scene.add(this.group),this.buildAsphaltAndBays(),this.buildFenceAndGate(),this.buildOfficeSignAndRing(),this.spawnVehicles(),this.buildModal(),this.refreshPositions()}createSignTexture(t,e,n="#0f172a",s="#facc15"){const o=document.createElement("canvas");o.width=512,o.height=160;const r=o.getContext("2d");r.fillStyle=n,r.fillRect(0,0,512,160),r.strokeStyle=s,r.lineWidth=8,r.strokeRect(6,6,500,148),r.fillStyle=s,r.font="bold 40px system-ui, sans-serif",r.textAlign="center",r.fillText(t,256,72),r.fillStyle="#f8fafc",r.font="600 24px system-ui, sans-serif",r.fillText(e,256,120);const a=new Oe(o);return a.colorSpace=pe,a}buildAsphaltAndBays(){const a=[],c=[],l=[],d=Array.from({length:23},()=>new Array(23).fill(-1));for(let x=0;x<=22;x++){const m=x/22,f=484.5+(533.5-484.5)*m;for(let w=0;w<=22;w++){const _=w/22,v=-122+51*_;d[x][w]=a.length/3,a.push(v,0,f),c.push(_,m)}}for(let x=0;x<22;x++)for(let m=0;m<22;m++){const f=-122+51*((m+.5)/22),w=484.5+(533.5-484.5)*((x+.5)/22);if(!o2(f,w,$i))continue;const _=d[x][m],v=d[x][m+1],T=d[x+1][m],b=d[x+1][m+1];l.push(_,T,v,v,T,b)}const u=new Ce;u.setAttribute("position",new re(a,3)),u.setAttribute("uv",new re(c,2)),u.setIndex(l),u.computeVertexNormals();const p=new H({color:3359061,roughness:.88,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});this.asphaltMesh=new M(u,p),this.asphaltMesh.receiveShadow=!0,this.group.add(this.asphaltMesh);const h=new qe({color:4674921,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),g=new qe({color:14870768,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6});for(const x of Oh){const m=new jt,f=new M(new je(3.4,5.4),h);f.rotation.x=-Math.PI/2,m.add(f);for(const w of[-1.8,1.8]){const _=new M(new je(.12,5.4),g);_.rotation.x=-Math.PI/2,_.position.set(w,.01,0),m.add(_)}m.rotation.y=x.heading,this.group.add(m),this.terrainSynced.push({obj:m,x:x.x,z:x.z,yOff:.08})}}buildFenceAndGate(){const t=new H({color:1976635,roughness:.5,metalness:.6}),e=new H({color:6583435,roughness:.4,metalness:.5,transparent:!0,opacity:.48,side:de}),n=(p,h)=>{const g=h.x-p.x,x=h.z-p.z,m=Math.hypot(g,x),f=Math.max(2,Math.ceil(m/3.5)),w=Math.atan2(g,x);for(let v=0;v<f;v++){const T=v/f,b=(v+1)/f,A=p.x+g*T,R=p.z+x*T,S=p.x+g*b,y=p.z+x*b,E=Math.hypot(S-A,y-R),z=new jt,F=new M(new je(E,1.95),e);F.position.y=1.02,F.rotation.y=w+Math.PI/2,z.add(F);for(const O of[.25,1.02,1.92]){const N=new M(new U(.06,.06,E),t);N.position.y=O,N.rotation.y=w,z.add(N)}const I=new M(new U(.12,2.1,.12),t);I.position.set(A-(A+S)*.5,1.05,R-(R+y)*.5),I.castShadow=!0,z.add(I),this.group.add(z),this.terrainSynced.push({obj:z,x:(A+S)*.5,z:(R+y)*.5,yOff:0})}const _=new M(new U(.12,2.1,.12),t);if(_.position.y=1.05,_.castShadow=!0,this.group.add(_),this.terrainSynced.push({obj:_,x:h.x,z:h.z,yOff:0}),this.collisionWorld){const v=Math.max(2,Math.ceil(m/3));for(let T=0;T<v;T++){const b=p.x+g*((T+.5)/v),A=p.z+x*((T+.5)/v);this.collisionWorld.addBuilding({minX:b-.55,maxX:b+.55,minZ:A-.55,maxZ:A+.55,roofY:this.terrain.getSurfaceHeight(b,A)+2.2})}}};for(let p=0;p<$i.length;p++){if(p===1)continue;const h=$i[p],g=$i[(p+1)%$i.length];n(h,g)}const s=$i[1],o=$i[2],r=new jt,a=Math.atan2(o.x-s.x,o.z-s.z),c=Math.hypot(o.x-s.x,o.z-s.z);for(const p of[-c*.5,c*.5]){const h=new M(new U(.28,2.2,.28),t);h.position.set(Math.sin(a)*p,1.1,Math.cos(a)*p),h.castShadow=!0,r.add(h)}this.group.add(r),this.terrainSynced.push({obj:r,x:(s.x+o.x)*.5,z:(s.z+o.z)*.5,yOff:0});const l=new H({color:14427686,roughness:.6,side:de}),d=new un;d.moveTo(0,0),d.lineTo(.65,-.18),d.lineTo(0,-.45),d.closePath();const u=new Bi(d);for(const p of[-101,-96.5,-84.5,-79.5,-74.5]){const h=487.5-(p+102)/31*3,g=new jt,x=new M(new Ot(.025,.025,2.9,6),t);x.position.y=1.45,g.add(x);const m=new M(u,l);m.position.set(0,2.85,0),m.rotation.y=.35,g.add(m),this.group.add(g),this.terrainSynced.push({obj:g,x:p,z:h,yOff:0})}}buildOfficeSignAndRing(){const t=new H({color:1976635,roughness:.5,metalness:.4}),e=new jt;for(const a of[-2.4,2.4]){const c=new M(new U(.18,2.8,.18),t);c.position.set(a,1.4,0),c.castShadow=!0,e.add(c)}const n=this.createSignTexture("AUTOBAZAR KUDLÁČEK","Kancelář & Výběr VW [E]"),s=new H({map:n,emissive:16777215,emissiveMap:n,emissiveIntensity:.3}),o=new M(new U(5.6,1.35,.18),s);o.position.set(0,3.1,0),e.add(o),this.group.add(e),this.terrainSynced.push({obj:e,x:-78.8,z:519.4,yOff:0});const r=new M(new gi(1.6,2,28).rotateX(-Math.PI/2),new qe({color:16436245,transparent:!0,opacity:.82,side:de}));this.group.add(r),this.terrainSynced.push({obj:r,x:vr,z:_r,yOff:.09})}spawnVehicles(){for(const t of Oh){const e=new ti(this.scene,this.terrain,this.collisionWorld,{model:t.model,color:t.color,x:t.x,z:t.z,heading:t.heading,lockedForSale:!0,salePrice:t.price,displayName:`${t.name} (${t.colorName})`});this.cars.push(e),this.entries.push({spec:t,car:e,respawnTimer:0})}}update(t){for(const e of this.entries)e.car.exploded&&!e.car.occupied?(e.respawnTimer+=t,e.respawnTimer>=60&&(e.car.repair(),e.car.position.set(e.spec.x,0,e.spec.z),e.car.heading=e.spec.heading,e.car.speed=0,e.car.impactVx=0,e.car.impactVz=0,e.car.angularVel=0,e.car.snapToTerrain(),e.respawnTimer=0)):e.respawnTimer=0}refreshPositions(){if(this.asphaltMesh){const t=this.asphaltMesh.geometry.attributes.position;for(let e=0;e<t.count;e++){const n=t.getX(e),s=t.getZ(e);t.setY(e,this.terrain.getSurfaceHeight(n,s)+.05)}t.needsUpdate=!0,this.asphaltMesh.geometry.computeVertexNormals()}for(const t of this.terrainSynced)t.obj.position.set(t.x,this.terrain.getSurfaceHeight(t.x,t.z)+t.yOff,t.z);this.kioskPos.set(vr,this.terrain.getSurfaceHeight(vr,_r),_r);for(const t of this.entries)t.car.snapToTerrain()}isNearKiosk(t){return this.player.active&&Math.hypot(t.x-this.kioskPos.x,t.z-this.kioskPos.z)<5}getNearestForSaleEntry(t){let e=null,n=4.5;for(const s of this.entries){if(!s.car.lockedForSale||s.car.exploded)continue;const o=Math.hypot(t.x-s.car.position.x,t.z-s.car.position.z);o<n&&(n=o,e=s)}return e}isNearInteraction(t){return this.isNearKiosk(t)||!!this.getNearestForSaleEntry(t)}getPromptText(t){const e=this.getNearestForSaleEntry(t);return e?`Autobazar Kudláček · Koupit ${e.spec.name} (${this.weaponSystem.formatKc(e.spec.price)}) [E]`:"Autobazar Kudláček · Nabídka vozů VW [E]"}buildModal(){this.modalEl=document.createElement("div"),this.modalEl.style.cssText="position:fixed;inset:0;z-index:65;display:none;align-items:center;justify-content:center;background:rgba(2,6,23,0.74);backdrop-filter:blur(4px);",document.body.appendChild(this.modalEl)}closeMenu(){this.menuOpen=!1,this.modalEl.style.display="none"}buyEntry(t){if(!t.car.lockedForSale){this.weaponSystem.showToast("Toto auto už vlastníš! Nasedni klávesou [E].");return}if(this.weaponSystem.money<t.spec.price){this.weaponSystem.showToast("Nemáš dost peněz! Vydělej si na střelnici nebo vyber z bankomatu.");return}this.weaponSystem.money-=t.spec.price,this.weaponSystem.updateWeaponVisibility(),t.car.lockedForSale=!1,this.closeMenu(),this.player.position.set(t.car.position.x+2.2,t.car.position.y,t.car.position.z),this.player.snapToTerrain(),this.weaponSystem.showToast(`Zakoupeno: ${t.spec.name} za ${this.weaponSystem.formatKc(t.spec.price)}! Nasedni [E].`,4.5)}openMenu(){var e;(e=document.exitPointerLock)==null||e.call(document),this.weaponSystem.setAiming(!1),this.weaponSystem.setFiring(!1),this.menuOpen=!0,(()=>{const n=document.createElement("div");n.style.cssText="width:min(540px,95vw);max-height:86vh;overflow-y:auto;background:#0f172a;color:#f8fafc;border:1px solid rgba(250,204,21,0.45);border-radius:16px;padding:18px;font-family:system-ui,sans-serif;box-shadow:0 20px 50px rgba(0,0,0,0.65);";const s=document.createElement("div");s.textContent="Autobazar Kudláček · Vozy VW & Škoda",s.style.cssText="font-size:17px;font-weight:800;color:#facc15;margin-bottom:4px;",n.appendChild(s);const o=document.createElement("div");o.textContent=`Hotovost: ${this.weaponSystem.formatKc(this.weaponSystem.money)}`,o.style.cssText="font-size:13px;color:#4ade80;font-weight:700;margin-bottom:12px;",n.appendChild(o);const r=document.createElement("div");r.style.cssText="display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px;margin-bottom:14px;";for(const c of this.entries){const l=!c.car.lockedForSale,d=document.createElement("div");d.style.cssText="display:flex;flex-direction:column;justify-content:space-between;gap:6px;padding:10px;border-radius:10px;background:#1e293b;border:1px solid rgba(255,255,255,0.12);";const u=document.createElement("div");u.innerHTML=`<div style="font-weight:700;font-size:13px;color:#f8fafc;">${c.spec.name}</div><div style="font-size:11px;color:#94a3b8;">Barva: ${c.spec.colorName}</div>`,d.appendChild(u);const p=document.createElement("button");p.type="button",p.textContent=l?"Vlastněno (nasednout [E])":`Koupit · ${this.weaponSystem.formatKc(c.spec.price)}`,p.disabled=l,p.style.cssText=l?"padding:7px 10px;border-radius:8px;border:none;background:#334155;color:#94a3b8;font:600 12px system-ui,sans-serif;cursor:default;":"padding:7px 10px;border-radius:8px;border:none;background:#eab308;color:#0f172a;font:700 12px system-ui,sans-serif;cursor:pointer;",p.addEventListener("click",()=>this.buyEntry(c)),d.appendChild(p),r.appendChild(d)}n.appendChild(r);const a=document.createElement("button");a.type="button",a.textContent="Zavřít [Esc]",a.style.cssText="width:100%;padding:8px;border-radius:10px;border:1px solid rgba(255,255,255,0.16);background:transparent;color:#94a3b8;font:600 13px system-ui,sans-serif;cursor:pointer;",a.addEventListener("click",()=>this.closeMenu()),n.appendChild(a),this.modalEl.innerHTML="",this.modalEl.appendChild(n)})(),this.modalEl.style.display="flex"}}const Ds=-51.5,Us=-216.8,Ia=Math.atan2(-13.100000000000001,-9),La=-55,Da=-219.5,a2=1e3,c2=["blatnice","bohusice","bonov","lesunky","lukov","ohrazenice","popovice","prilozany","pristpo","ratiborice","vacenovice"];class l2{constructor(t,e,n,s,o,r){this.scene=t,this.terrain=e,this.collisionWorld=n,this.cars=s,this.weaponSystem=o,this.player=r,this.standPos=new X(La,0,Da),this.currentJob=null,this.missionActive=!1,this.returning=!1,this.respawnTimer=0,this.findRoadPath=null,this.car=new ti(t,e,n,{model:"vw_passat",color:16436245,x:Ds,z:Us,heading:Ia,displayName:"Taxi"}),this.car.isTaxi=!0,this.cars&&this.cars.push(this.car),this.addRoofTaxiSign(),this.buildStand(),this.buildBeacon(),this.buildHud(),this.pickNextJob(),this.refreshPositions()}addRoofTaxiSign(){const t=document.createElement("canvas");t.width=128,t.height=64;const e=t.getContext("2d");e.fillStyle="#fef08a",e.fillRect(0,0,128,64),e.strokeStyle="#0f172a",e.lineWidth=6,e.strokeRect(3,3,122,58),e.fillStyle="#0f172a",e.font="bold 34px system-ui, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("TAXI",64,34);const n=new Oe(t);n.colorSpace=pe;const s=new H({map:n,emissive:16707722,emissiveMap:n,emissiveIntensity:.55}),o=new M(new U(.62,.22,.24),s);o.position.set(0,1.66,.1),this.car.mesh.add(o)}buildStand(){this.standGroup=new jt;const t=new H({color:1976635,roughness:.5,metalness:.4}),e=new M(new U(.16,2.2,.16),t);e.position.y=1.1,e.castShadow=!0,this.standGroup.add(e);const n=document.createElement("canvas");n.width=256,n.height=128;const s=n.getContext("2d");s.fillStyle="#0f172a",s.fillRect(0,0,256,128),s.strokeStyle="#facc15",s.lineWidth=6,s.strokeRect(4,4,248,120),s.fillStyle="#facc15",s.font="bold 34px system-ui, sans-serif",s.textAlign="center",s.fillText("TAXI",128,52),s.fillStyle="#f8fafc",s.font="600 18px system-ui, sans-serif",s.fillText("1 000 Kč/km",128,92);const o=new Oe(n);o.colorSpace=pe;const r=new H({map:o,emissive:16777215,emissiveMap:o,emissiveIntensity:.28}),a=new M(new U(1.7,.85,.12),r);a.position.y=2.35,a.rotation.y=Ia,this.standGroup.add(a);const c=new M(new gi(1.5,1.9,24).rotateX(-Math.PI/2),new qe({color:16436245,transparent:!0,opacity:.72,side:de}));c.position.y=.08,this.standGroup.add(c),this.scene.add(this.standGroup)}buildBeacon(){this.beaconGroup=new jt;const t=new M(new Bo(5.2,36).rotateX(-Math.PI/2),new qe({color:16436245,transparent:!0,opacity:.36,side:de,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));t.position.y=.16,this.beaconGroup.add(t);const e=new M(new gi(5.2,6.2,36).rotateX(-Math.PI/2),new qe({color:16707722,transparent:!0,opacity:.92,side:de,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}));e.position.y=.18,this.beaconGroup.add(e);const n=new M(new Ot(.65,.65,85,16,1,!0),new qe({color:16436245,transparent:!0,opacity:.22,side:de}));n.position.y=42.5,this.beaconGroup.add(n),this.beaconGroup.visible=!1,this.scene.add(this.beaconGroup)}buildHud(){this.hudEl=document.createElement("div"),this.hudEl.style.cssText="position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:42;display:none;padding:9px 16px;border-radius:12px;background:rgba(15,23,42,0.92);color:#facc15;border:1px solid rgba(250,204,21,0.55);font:700 14px/1.25 system-ui,sans-serif;box-shadow:0 10px 28px rgba(0,0,0,0.45);pointer-events:none;",document.body.appendChild(this.hudEl)}setRoadFinder(t){if(this.findRoadPath=t,this.currentJob){this.snapJobToRoad(this.currentJob);const e=this.terrain.getSurfaceHeight(this.currentJob.x,this.currentJob.z);this.beaconGroup.position.set(this.currentJob.x,e,this.currentJob.z)}}snapJobToRoad(t){let e=Math.hypot(t.rawX-Ds,t.rawZ-Us);if(this.findRoadPath){const n=this.findRoadPath(Ds,Us,t.rawX,t.rawZ);if(n&&n.length>0){const s=n[n.length-1];t.x=s.x,t.z=s.z,e=0;for(let o=1;o<n.length;o++)e+=Math.hypot(n[o].x-n[o-1].x,n[o].z-n[o-1].z);e<50&&(e=Math.hypot(t.x-Ds,t.z-Us))}}t.distKm=e/1e3,t.reward=Math.max(500,Math.round(t.distKm*a2))}pickNextJob(){var c;const t=(c=this.currentJob)==null?void 0:c.key,e=c2.filter(l=>l!==t&&vi[l]),n=e[Math.floor(Math.random()*e.length)]||"blatnice",s=vi[n],{x:o,z:r}=Ge(s.lon,s.lat);this.currentJob={key:n,label:s.label,rawX:o,rawZ:r,x:o,z:r,distKm:0,reward:1e3},this.snapJobToRoad(this.currentJob);const a=this.terrain.getSurfaceHeight(this.currentJob.x,this.currentJob.z);this.beaconGroup.position.set(this.currentJob.x,a,this.currentJob.z)}refreshPositions(){const t=this.terrain.getSurfaceHeight(La,Da);if(this.standPos.set(La,t,Da),this.standGroup&&this.standGroup.position.copy(this.standPos),this.car.snapToTerrain(),this.currentJob){const e=this.terrain.getSurfaceHeight(this.currentJob.x,this.currentJob.z);this.beaconGroup.position.set(this.currentJob.x,e,this.currentJob.z)}}isNearTaxi(t){return this.player.active&&!this.car.exploded&&Math.hypot(t.x-this.car.position.x,t.z-this.car.position.z)<5.2}getPromptText(){var n,s;const t=((n=this.currentJob)==null?void 0:n.label)||"okolní obec",e=this.weaponSystem.formatKc(((s=this.currentJob)==null?void 0:s.reward)||1e3);return`Nastoupit do Taxi · Zakázka: ${t} (${e}) [E]`}onEnterTaxi(){this.currentJob||this.pickNextJob(),this.missionActive=!0,this.beaconGroup.visible=!0;const t=this.weaponSystem.formatKc(this.currentJob.reward);this.weaponSystem.showToast(`Taxi zakázka: Dovez zákazníka do obce ${this.currentJob.label} (odměna ${t})!`,4.5)}resetTaxiToStand(){this.car.occupied=!1,this.car.repair(),this.car.position.set(Ds,0,Us),this.car.heading=Ia,this.car.speed=0,this.car.impactVx=0,this.car.impactVz=0,this.car.angularVel=0,this.car.snapToTerrain()}completeMission(t){var s,o;const e=((s=this.currentJob)==null?void 0:s.label)||"cíl",n=((o=this.currentJob)==null?void 0:o.reward)||1e3;this.missionActive=!1,this.returning=!0,this.beaconGroup.visible=!1,this.hudEl.style.display="none",this.weaponSystem.money+=n,this.weaponSystem.updateWeaponVisibility(),this.weaponSystem.showToast(`Zakázka do obce ${e} dokončena! +${this.weaponSystem.formatKc(n)} · Timelapse návrat na stanoviště…`,4.5),t?t(Ds,Us,()=>{this.returning=!1,this.resetTaxiToStand(),this.pickNextJob(),this.weaponSystem.showToast(`Další taxi zakázka připravena: ${this.currentJob.label}`,4)}):(this.returning=!1,this.resetTaxiToStand(),this.pickNextJob())}update(t,e,n){this.car.exploded&&!this.car.occupied?(this.respawnTimer+=t,this.respawnTimer>=60&&(this.resetTaxiToStand(),this.respawnTimer=0)):this.respawnTimer=0;const s=e===this.car;if(s&&!this.missionActive&&!this.returning&&this.onEnterTaxi(),this.beaconGroup.visible=this.missionActive,this.missionActive&&this.currentJob){const o=Math.hypot(this.car.position.x-this.currentJob.x,this.car.position.z-this.currentJob.z);this.hudEl.style.display="block",this.hudEl.textContent=`Taxi zakázka: ${this.currentJob.label} · Zbývá ${Math.round(o)} m · Odměna: ${this.weaponSystem.formatKc(this.currentJob.reward)}`,s&&o<6.2&&this.completeMission(n)}else this.hudEl.style.display="none"}}const h2=document.getElementById("app"),Fh=document.getElementById("status-text"),On=document.getElementById("mode-badge"),d2=document.getElementById("speed-text"),u2=document.getElementById("coords-text"),Ua=document.getElementById("map-open-btn"),ns=document.getElementById("map-modal"),Ye=document.getElementById("map-canvas"),Na=document.getElementById("map-close-btn"),ui=document.getElementById("map-zoom-city"),fi=document.getElementById("map-zoom-region"),Sn=document.getElementById("interior-btn"),Ue=new Td;Ue.fog=new kr(13098216,48e-5);const In=new An(60,window.innerWidth/window.innerHeight,.25,3500),nn=new px({antialias:!0});nn.setSize(window.innerWidth,window.innerHeight);nn.setPixelRatio(Math.min(window.devicePixelRatio,2));nn.shadowMap.enabled=!0;nn.shadowMap.type=qh;nn.toneMapping=$h;nn.toneMappingExposure=1.05;nn.outputColorSpace=pe;h2.appendChild(nn.domElement);const f2=new X(140,145,110).normalize(),Wd=new M(new Be(2800,32,20),new wi({side:en,depthWrite:!1,uniforms:{uSunDir:{value:f2}},vertexShader:`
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
    `}));Ue.add(Wd);const p2=new Nd(14412542,7037005,.95);Ue.add(p2);const yn=new Fd(16773590,1.85);yn.position.set(140,145,110);yn.castShadow=!0;yn.shadow.mapSize.set(2048,2048);yn.shadow.camera.near=20;yn.shadow.camera.far=900;yn.shadow.bias=-4e-4;yn.shadow.normalBias=.03;const Vr=260;yn.shadow.camera.left=-Vr;yn.shadow.camera.right=Vr;yn.shadow.camera.top=Vr;yn.shadow.camera.bottom=-Vr;Ue.add(yn);Ue.add(yn.target);const He=new c1,dn=new Gd(25),Ct=new e2(Ue,He,dn),Lc=new ti(Ue,He,dn,{model:"up",x:205.8,z:13,heading:Math.PI/2}),Bh=Ge(15.89738,49.09417),m2=new ti(Ue,He,dn,{model:"roomster",x:Bh.x,z:Bh.z,heading:Math.PI/2}),kn=[Lc,m2];Ct.setCars(kn);const kh=[14427686,2450411,4674921,13358561,1483594,15381256,16317180,16347926],g2=[{x:197.2,z:-9,h:-Math.PI/2},{x:197.2,z:-3.5,h:-Math.PI/2},{x:197.2,z:2,h:-Math.PI/2},{x:197.2,z:7.5,h:-Math.PI/2},{x:197.2,z:13,h:-Math.PI/2},{x:197.2,z:18.5,h:-Math.PI/2},{x:197.2,z:24,h:-Math.PI/2},{x:205.8,z:-9,h:Math.PI/2},{x:205.8,z:-3.5,h:Math.PI/2},{x:205.8,z:2,h:Math.PI/2},{x:205.8,z:7.5,h:Math.PI/2},{x:205.8,z:18.5,h:Math.PI/2},{x:205.8,z:24,h:Math.PI/2}],Dr=["up","roomster","vw_golf","vw_passat","vw_tiguan","vw_beetle","vw_transporter","skoda_fabia","skoda_octavia","skoda_kodiaq"];g2.forEach((i,t)=>{const e=kh[t%kh.length],n=new ti(Ue,He,dn,{model:Dr[t%Dr.length],color:e,x:i.x,z:i.z,heading:i.h+(t%2===0?.03:-.02)});kn.push(n)});let $t=null;const Me=new s2(Ue,He,Ct,kn,dn),_n=new r2(Ue,He,dn,kn,Me,Ct),is=new l2(Ue,He,dn,kn,Me,Ct),ss=document.createElement("button");ss.type="button";ss.style.cssText="position:fixed;left:50%;bottom:236px;transform:translateX(-50%);z-index:45;display:none;padding:10px 18px;border-radius:12px;background:rgba(15,23,42,0.92);color:#fde047;border:1px solid rgba(250,204,21,0.55);font:600 14px/1.2 system-ui,sans-serif;cursor:pointer;";document.body.appendChild(ss);ss.addEventListener("click",()=>{!$t&&is.isNearTaxi(Ct.position)&&rl()});const os=document.createElement("button");os.type="button";os.style.cssText="position:fixed;left:50%;bottom:188px;transform:translateX(-50%);z-index:45;display:none;padding:10px 18px;border-radius:12px;background:rgba(15,23,42,0.92);color:#facc15;border:1px solid rgba(250,204,21,0.55);font:600 14px/1.2 system-ui,sans-serif;cursor:pointer;";document.body.appendChild(os);os.addEventListener("click",()=>_n.openMenu());const vn=new Set;let Ui=.2,$s=.35,Mn=11,yo=.35,il=0,Ur=.72,So=125,sl=!1;const Fi=Ge(vi.kostel.lon,vi.kostel.lat),Lo=D1();Ct.setIndoorCollisionWorld(Lo.collisionWorld);let tn=!1,Xd=.2,Zd=11;function ol(){tn||$t||(Ct.position.clone(),Xd=Ui,Zd=Mn,tn=!0,Ct.indoorMode=!0,Ct.flying=!1,Ct.velocityY=0,Ct.onGround=!0,Ue.remove(Ct.mesh),Lo.scene.add(Ct.mesh),Ct.position.copy(Lo.spawnPos),Ct.mesh.position.copy(Ct.position),Ui=-Math.PI/2,$s=.22,Mn=7.5)}function Wr(){tn&&(tn=!1,Ct.indoorMode=!1,Lo.scene.remove(Ct.mesh),Ue.add(Ct.mesh),Ct.position.set(Fi.x-24,0,Fi.z),Ct.velocityY=0,Ct.onGround=!0,Ct.snapToTerrain(),Ui=Xd,Mn=Zd)}Sn==null||Sn.addEventListener("click",()=>{tn?Wr():ol()});let We=null,_e=null,ei=!1,ls=!1,Te=null,Oa=0;const Gs=document.createElement("div");Gs.style.cssText="position:fixed;inset:0;z-index:60;display:none;align-items:center;justify-content:center;background:rgba(2,6,23,0.68);backdrop-filter:blur(4px);";document.body.appendChild(Gs);const Ni=document.createElement("button");Ni.type="button";Ni.textContent="Nastoupit do autobusu [E]";Ni.style.cssText="position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:45;display:none;padding:10px 18px;border-radius:12px;background:rgba(15,23,42,0.9);color:#fde047;border:1px solid rgba(250,204,21,0.5);font:600 14px/1.2 system-ui,sans-serif;cursor:pointer;";document.body.appendChild(Ni);Ni.addEventListener("click",()=>Yd());function Dc(){ls=!1,Gs.style.display="none"}function Yd(i=null){var p;if(!_e||_e.isShuttleRiding()||$t)return;const t=i||_e.getNearestStationBus(Ct.position)||_e.shuttleBus;(p=document.exitPointerLock)==null||p.call(document),ls=!0;const e=[{key:"blatnice",label:"Blatnice"},{key:"bohusice",label:"Bohušice"},{key:"bonov",label:"Boňov"},{key:"lesunky",label:"Lesůňky"},{key:"lukov",label:"Lukov"},{key:"ohrazenice",label:"Ohrazenice"},{key:"popovice",label:"Popovice"},{key:"prilozany",label:"Příložany"},{key:"pristpo",label:"Příštpo"},{key:"ratiborice",label:"Ratibořice"},{key:"vacenovice",label:"Vacenovice"}],n=document.createElement("div");n.style.cssText="width:min(420px,92vw);background:#0f172a;color:#f8fafc;border:1px solid rgba(255,255,255,0.18);border-radius:16px;padding:18px;font-family:system-ui,sans-serif;box-shadow:0 20px 50px rgba(0,0,0,0.55);";const s=document.createElement("div");s.textContent="Autobusová linka · Vyber cílovou obec (3 Kč/km)",s.style.cssText="font-size:15px;font-weight:700;margin-bottom:4px;color:#facc15;",n.appendChild(s);const o=document.createElement("div");o.textContent=`Hotovost: ${Me.formatKc(Me.money)}`,o.style.cssText="font-size:13px;font-weight:600;color:#4ade80;margin-bottom:12px;",n.appendChild(o);const r=document.createElement("div");r.style.cssText="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px;";const a=(h,g,x,m)=>{if(Me.money<m){Me.showToast(`Nemáš dost peněz na jízdenku (${m} Kč)! Zajdi k bankomatu.`);return}Me.money-=m,Me.updateWeaponVisibility(),Me.showToast(`Jízdenka ${x}: -${m} Kč`),Dc(),Ct.setActive(!1),Ct.flying=!1,il=0,Ur=.72,yo=(t==null?void 0:t.heading)??0,Mn=Math.max(Mn,14),_e.startShuttleTrip(h,g,x,f=>{Ct.position.set(f.x+2.8,f.y,f.z),Ct.snapToTerrain(),Ct.setActive(!0),On.textContent="Chůze"},t)};for(const h of e){const g=vi[h.key];if(!g)continue;const{x,z:m}=Ge(g.lon,g.lat),f=_e.estimateShuttleDistance(x,m,t)/1e3,w=Math.max(1,Math.round(f*3)),_=document.createElement("button");_.type="button",_.innerHTML=`<div style="font-weight:700;">${h.label}</div><div style="font-size:11px;color:#fde047;">${f.toFixed(1)} km · ${w} Kč</div>`,_.style.cssText="padding:8px 10px;border-radius:10px;border:1px solid rgba(255,255,255,0.14);background:#1e293b;color:#f8fafc;font:600 13px/1.25 system-ui,sans-serif;cursor:pointer;text-align:left;",_.addEventListener("click",()=>a(x,m,h.label,w)),r.appendChild(_)}n.appendChild(r);const c=_e.estimateShuttleDistance(-72.5,-238.5,t)/1e3,l=c<.05?0:Math.max(1,Math.round(c*3)),d=document.createElement("button");d.type="button",d.textContent=l>0?`Zpět na Autobusové nádraží (${c.toFixed(1)} km · ${l} Kč)`:"Zpět na Autobusové nádraží Jaroměřice",d.style.cssText="width:100%;padding:9px 12px;border-radius:10px;border:1px solid rgba(56,189,248,0.45);background:#0c4a6e;color:#e0f2fe;font:600 13px/1.2 system-ui,sans-serif;cursor:pointer;margin-bottom:8px;",d.addEventListener("click",()=>a(-72.5,-238.5,"Autobusové nádraží",l)),n.appendChild(d);const u=document.createElement("button");u.type="button",u.textContent="Zavřít [Esc]",u.style.cssText="width:100%;padding:8px 12px;border-radius:10px;border:1px solid rgba(255,255,255,0.14);background:transparent;color:#94a3b8;font:600 13px/1.2 system-ui,sans-serif;cursor:pointer;",u.addEventListener("click",Dc),n.appendChild(u),Gs.innerHTML="",Gs.appendChild(n),Gs.style.display="flex"}const Ne={cx:40,cz:30,scale:.42},Hh=(i,t)=>i>=-750&&i<=950&&t>=-650&&t<=750,Uc=(i,t,e=320,n=null)=>{const s=!!$t,o=s?$t.position:Ct.position;let r=We!=null&&We.findRoadPath?We.findRoadPath(o.x,o.z,i,t):[];!r||r.length===0?r=[{x:o.x,z:o.z}]:Math.hypot(r[0].x-o.x,r[0].z-o.z)>2&&r.unshift({x:o.x,z:o.z});const a=r[r.length-1];if(Math.hypot(a.x-i,a.z-t)>2.5&&r.push({x:i,z:t}),r.length<2){n&&n();return}const c=[0];let l=0;for(let h=1;h<r.length;h++)l+=Math.hypot(r[h].x-r[h-1].x,r[h].z-r[h-1].z),c.push(l);if(l<3){s?($t.position.set(i,0,t),$t.snapToTerrain()):(Ct.position.set(i,0,t),Ct.snapToTerrain()),n&&n();return}const d=r[1].x-r[0].x,u=r[1].z-r[0].z,p=Math.atan2(-d,-u);yo=p,s?$t.speed=0:(Ct.flying=!1,Ct.velocityY=0),Te={routePts:r,cumDist:c,totalDist:l,time:0,duration:Math.max(1.4,Math.min(9,l/e)),isCar:s,heading:p,speed:0,onDone:n}},Gh=(i,t,e="Mimo Jaroměřice")=>{tn&&Wr();const s=!!$t?$t.position:Ct.position,o=Hh(s.x,s.z),r=Hh(i,t);if(!o){Me.showToast("Z obcí je možný pouze rychlý transport autobusem! Nastup do autobusu [E].",4.5);return}if(!r){Math.hypot(s.x- -70,s.z- -236)<12?Me.showToast("Jsi u autobusu na nádraží. Můžeš nastoupit [E] a vybrat obec.",4):(Me.showToast("Přesun k autobusu na autobusové nádraží…",3),Uc(-70,-236,380,()=>{Me.showToast("Jsi u autobusu na nádraží. Můžeš nastoupit [E] a vybrat obec.",4)}));return}Uc(i,t,320,null)},qd=()=>{const i=new Set(["bonov","ohrazenice","popovice","prilozany","ratiborice","vacenovice"]),t=new Set(["blatnice","bohusice","lesunky","lukov","pristpo"]),e=[];for(const[n,s]of Object.entries(vi)){const{x:o,z:r}=Ge(s.lon,s.lat),a=t.has(n)?"village":i.has(n)?"district":"landmark";e.push({key:n,label:s.label.replace(" Jaroměřice nad Rokytnou",""),x:o,z:r,cat:a})}return e.push({key:"sportovni_areal",label:"Sportovní areál",x:-351,z:8.5,cat:"landmark"}),e.push({key:"autobusove_nadrazi",label:"Autobusové nádraží",x:-74,z:-188,cat:"landmark"}),e.push({key:"bankomat",label:"Bankomat (Radnice)",x:203.8,z:47.2,cat:"landmark"}),e.push({key:"strelnice",label:"Střelnice (Obchod)",x:332.8,z:228.8,cat:"landmark"}),e.push({key:"auto",label:"Auto",x:Lc.position.x,z:Lc.position.z,cat:"landmark"}),e.push({key:"autobazar",label:"Autobazar Kudláček",x:-92,z:502,cat:"landmark"}),e.push({key:"taxi",label:"Taxi stanoviště",x:-51.5,z:-216.8,cat:"landmark"}),e},Do=()=>{if(!ei||!Ye)return;const i=Ye.getBoundingClientRect(),t=Math.min(2,window.devicePixelRatio||1),e=Math.max(300,Math.round(i.width)),n=Math.max(240,Math.round(i.height));(Ye.width!==e*t||Ye.height!==n*t)&&(Ye.width=e*t,Ye.height=n*t);const s=Ye.getContext("2d");s.setTransform(t,0,0,t,0,0),s.fillStyle="#0f172a",s.fillRect(0,0,e,n);const o=(u,p)=>({sx:e*.5+(u-Ne.cx)*Ne.scale,sy:n*.5+(p-Ne.cz)*Ne.scale});if(We!=null&&We.parkPolys){s.fillStyle="rgba(21, 128, 61, 0.42)";for(const u of We.parkPolys)u.length<3||(s.beginPath(),u.forEach((p,h)=>{const{sx:g,sy:x}=o(p.x,p.z);h===0?s.moveTo(g,x):s.lineTo(g,x)}),s.closePath(),s.fill())}if(We!=null&&We.waterPaths){s.strokeStyle="#0284c7",s.lineCap="round",s.lineJoin="round";for(const u of We.waterPaths)u.pts.length<2||(s.lineWidth=Math.max(1.5,u.width*Ne.scale*.7),s.beginPath(),u.pts.forEach((p,h)=>{const{sx:g,sy:x}=o(p.x,p.z);h===0?s.moveTo(g,x):s.lineTo(g,x)}),s.stroke())}if(We!=null&&We.roadPaths){s.strokeStyle="#64748b",s.lineCap="round",s.lineJoin="round",s.lineWidth=Math.max(1,5.5*Ne.scale);for(const u of We.roadPaths)u.length<2||(s.beginPath(),u.forEach((p,h)=>{const{sx:g,sy:x}=o(p.x,p.z);h===0?s.moveTo(g,x):s.lineTo(g,x)}),s.stroke())}const r=qd(),a={landmark:"#facc15",district:"#4ade80",village:"#38bdf8"};s.font="600 11px system-ui, sans-serif",s.textBaseline="middle";for(const u of r){const{sx:p,sy:h}=o(u.x,u.z);if(p<-40||p>e+40||h<-20||h>n+20)continue;s.fillStyle=a[u.cat],s.beginPath(),s.arc(p,h,5.5,0,Math.PI*2),s.fill(),s.strokeStyle="#0f172a",s.lineWidth=1.5,s.stroke();const g=s.measureText(u.label).width;s.fillStyle="rgba(15, 23, 42, 0.84)",s.fillRect(p+8,h-8,g+8,16),s.fillStyle="#f8fafc",s.fillText(u.label,p+12,h)}const c=$t?$t.position:Ct.position,{sx:l,sy:d}=o(c.x,c.z);s.fillStyle="#ef4444",s.beginPath(),s.arc(l,d,6.5,0,Math.PI*2),s.fill(),s.strokeStyle="#ffffff",s.lineWidth=2,s.stroke()},Kd=i=>{i==="region"?(Ne.cx=-100,Ne.cz=200,Ne.scale=.068,fi==null||fi.classList.add("active"),ui==null||ui.classList.remove("active")):(Ne.cx=40,Ne.cz=30,Ne.scale=.42,ui==null||ui.classList.add("active"),fi==null||fi.classList.remove("active")),Do()},hs=(i=null)=>{var t;ei=i!==null?i:!ei,ns==null||ns.classList.toggle("hidden",!ei),ei&&(vn.clear(),(t=document.exitPointerLock)==null||t.call(document),Do(),requestAnimationFrame(Do))};Ua==null||Ua.addEventListener("click",()=>hs(!0));Na==null||Na.addEventListener("click",()=>hs(!1));ui==null||ui.addEventListener("click",()=>Kd("city"));fi==null||fi.addEventListener("click",()=>Kd("region"));ns==null||ns.addEventListener("click",i=>{i.target===ns&&hs(!1)});let Jn=null;Ye==null||Ye.addEventListener("pointerdown",i=>{var t;Jn={x:i.clientX,y:i.clientY,cx:Ne.cx,cz:Ne.cz,moved:!1},(t=Ye.setPointerCapture)==null||t.call(Ye,i.pointerId)});Ye==null||Ye.addEventListener("pointermove",i=>{if(!Jn)return;const t=i.clientX-Jn.x,e=i.clientY-Jn.y;Math.hypot(t,e)>4&&(Jn.moved=!0),Ne.cx=Jn.cx-t/Ne.scale,Ne.cz=Jn.cz-e/Ne.scale,Do()});Ye==null||Ye.addEventListener("pointerup",i=>{if(!Jn)return;const t=!Jn.moved;if(Jn=null,!t)return;const e=Ye.getBoundingClientRect(),n=i.clientX-e.left,s=i.clientY-e.top,o=e.width,r=e.height,a=qd();let c=null,l=16;for(const p of a){const h=o*.5+(p.x-Ne.cx)*Ne.scale,g=r*.5+(p.z-Ne.cz)*Ne.scale,x=Math.hypot(n-h,s-g);x<l&&(l=x,c=p)}if(c){const p=c.key==="auto"?2.5:18;Gh(c.x,c.z+p,c.label),hs(!1);return}const d=Ne.cx+(n-o*.5)/Ne.scale,u=Ne.cz+(s-r*.5)/Ne.scale;Gh(d,u,"Mimo Jaroměřice"),hs(!1)});Ye==null||Ye.addEventListener("wheel",i=>{i.preventDefault();const t=i.deltaY<0?1.18:1/1.18;Ne.scale=Math.max(.03,Math.min(2.5,Ne.scale*t)),Do()},{passive:!1});window.addEventListener("keydown",i=>{if(i.code==="Space"&&!i.repeat&&Ct.active){const t=performance.now();if(t-Oa<320){const e=Ct.toggleFly();On.textContent=e?"Létání":"Chůze",Oa=0}else Oa=t}vn.add(i.code),i.code==="KeyE"&&(tn?Wr():Me.isNearAtm(Ct.position)&&!$t&&!(_e!=null&&_e.isShuttleRiding())?Me.openAtmMenu():Me.isNearShootingRange(Ct.position)&&!$t&&!(_e!=null&&_e.isShuttleRiding())?Me.openShopMenu():Me.isNearTargetRange(Ct.position)&&!$t&&!(_e!=null&&_e.isShuttleRiding())?Me.toggleTargetMinigame():_n.isNearInteraction(Ct.position)&&!$t&&!(_e!=null&&_e.isShuttleRiding())?_n.openMenu():_e!=null&&_e.isNearShuttleBus(Ct.position)&&!$t&&!_e.isShuttleRiding()?Yd():!rl()&&!$t&&Math.hypot(Ct.position.x-Fi.x,Ct.position.z-Fi.z)<26&&ol()),i.code==="KeyT"&&(He.enabled=!He.enabled,He.updateGeometry(),Ct.snapToTerrain(),kn.forEach(t=>t.snapToTerrain()),_n.refreshPositions(),is.refreshPositions()),i.code==="KeyO"&&(We!=null&&We.toggleOrtofotoRoofs)&&We.toggleOrtofotoRoofs(),i.code==="KeyM"&&hs(),i.code==="Escape"&&(ei&&hs(!1),ls&&Dc(),_n.menuOpen&&_n.closeMenu(),Me.menuOpen?Me.closeMenus():Me.minigameActive&&!ei&&!ls&&!_n.menuOpen&&Me.stopTargetMinigame())});window.addEventListener("keyup",i=>vn.delete(i.code));nn.domElement.addEventListener("click",()=>{var i,t;document.pointerLockElement!==nn.domElement&&((t=(i=nn.domElement).requestPointerLock)==null||t.call(i))});nn.domElement.addEventListener("contextmenu",i=>i.preventDefault());window.addEventListener("mousedown",i=>{ei||ls||Me.menuOpen||_n.menuOpen||(i.button===1?(i.preventDefault(),sl=!0):i.button===0&&document.pointerLockElement===nn.domElement?!$t&&!tn&&(Me.setFiring(!0),Me.shoot(In)):i.button===2&&!$t&&!tn&&Me.setAiming(!0))});window.addEventListener("mouseup",i=>{i.button===1?sl=!1:i.button===0?Me.setFiring(!1):i.button===2&&Me.setAiming(!1)});window.addEventListener("mousemove",i=>{(document.pointerLockElement===nn.domElement||sl)&&(_e!=null&&_e.isShuttleRiding()?(il-=i.movementX*.004,Ur=Math.max(.12,Math.min(1.42,Ur+i.movementY*.0035))):(Ui-=i.movementX*.0028,$s=Math.max(.08,Math.min(1.35,$s+i.movementY*.0025))))});window.addEventListener("wheel",i=>{if(_e!=null&&_e.isShuttleRiding()){So=Math.max(12,Math.min(280,So+i.deltaY*.08));return}if(!ei&&!$t&&!tn&&Me.hasAnyWeapon()&&!i.ctrlKey&&!i.shiftKey){Me.cycleWeapon(i.deltaY>0?1:-1);return}Mn=Math.max(4,Math.min(45,Mn+i.deltaY*.01))},{passive:!0});window.addEventListener("resize",()=>{In.aspect=window.innerWidth/window.innerHeight,In.updateProjectionMatrix(),nn.setSize(window.innerWidth,window.innerHeight)});function rl(){if($t)return $t.occupied=!1,Ct.position.set($t.position.x+2.4,$t.position.y,$t.position.z),Ct.setActive(!0),$t=null,On.textContent=Ct.flying?"Létání":"Chůze",On.classList.remove("driving"),!0;{let i=null,t=5.5;for(const e of kn){if(e.exploded||e.lockedForSale)continue;const n=Ct.position.distanceTo(e.position);n<t&&(t=n,i=e)}if(i){i.occupied=!0,i.takenByPlayer=!0,$t=i,Ct.setActive(!1);const e={bus:"Autobus",roomster:"Roomster",vw_golf:"VW Golf",vw_passat:"VW Passat",vw_tiguan:"VW Tiguan",vw_transporter:"VW Transporter",vw_beetle:"VW Brouk",skoda_fabia:"Škoda Fabia",skoda_octavia:"Škoda Octavia",skoda_kodiaq:"Škoda Kodiaq",up:"VW up!"};return On.textContent=i.displayName||e[i.modelType]||"VW up!",On.classList.add("driving"),!0}}return!1}const bn=document.getElementById("touch-joystick"),Nr=document.getElementById("touch-knob"),Rn=document.getElementById("btn-touch-fly"),Mr=document.getElementById("btn-touch-sprint"),Un=document.getElementById("btn-touch-down"),po=document.getElementById("btn-touch-action"),bo=document.getElementById("btn-touch-repair"),xo=document.getElementById("btn-touch-jump");let Uo=null;const $d=(i,t)=>{if(!bn||!Nr)return;const e=bn.getBoundingClientRect(),n=e.left+e.width*.5,s=e.top+e.height*.5,o=e.width*.38;let r=i-n,a=t-s;const c=Math.hypot(r,a);c>o&&(r=r/c*o,a=a/c*o),Nr.style.transform=`translate(${r}px, ${a}px)`;const l=r/o,d=-a/o;Ct.touchMoveX=l,Ct.touchMoveY=d,$t&&($t.touchSteer=-l,$t.touchThrottle=d)},Jd=()=>{Uo=null,Nr&&(Nr.style.transform="translate(0px, 0px)"),Ct.touchMoveX=0,Ct.touchMoveY=0,$t&&($t.touchSteer=0,$t.touchThrottle=0)};bn==null||bn.addEventListener("touchstart",i=>{if(i.preventDefault(),Uo===null&&i.changedTouches.length>0){const t=i.changedTouches[0];Uo=t.identifier,$d(t.clientX,t.clientY)}},{passive:!1});bn==null||bn.addEventListener("touchmove",i=>{i.preventDefault();for(const t of i.changedTouches)if(t.identifier===Uo){$d(t.clientX,t.clientY);break}},{passive:!1});bn==null||bn.addEventListener("touchend",i=>{for(const t of i.changedTouches)t.identifier===Uo&&Jd()});bn==null||bn.addEventListener("touchcancel",Jd);let Vs=null,Nc=0,Oc=0,Eo=0;nn.domElement.addEventListener("touchstart",i=>{if(i.touches.length===1&&Vs===null){const t=i.touches[0];Vs=t.identifier,Nc=t.clientX,Oc=t.clientY}else i.touches.length===2&&(Vs=null,Eo=Math.hypot(i.touches[0].clientX-i.touches[1].clientX,i.touches[0].clientY-i.touches[1].clientY))},{passive:!0});nn.domElement.addEventListener("touchmove",i=>{if(i.touches.length===1&&Vs!==null){const t=i.touches[0];t.identifier===Vs&&(Ui-=(t.clientX-Nc)*.0055,$s=Math.max(.08,Math.min(1.35,$s+(t.clientY-Oc)*.0045)),Nc=t.clientX,Oc=t.clientY)}else if(i.touches.length===2){const t=Math.hypot(i.touches[0].clientX-i.touches[1].clientX,i.touches[0].clientY-i.touches[1].clientY);Eo>0&&(Mn=Math.max(4,Math.min(45,Mn-(t-Eo)*.08))),Eo=t}},{passive:!0});nn.domElement.addEventListener("touchend",i=>{i.touches.length===0&&(Vs=null,Eo=0)});const jd=(i,t)=>{if(!i)return;i.addEventListener("pointerdown",n=>{n.preventDefault(),vn.add(t),i.classList.add("is-active")});const e=()=>{vn.delete(t),i.classList.remove("is-active")};i.addEventListener("pointerup",e),i.addEventListener("pointercancel",e),i.addEventListener("pointerleave",e)};jd(xo,"Space");jd(Un,"KeyC");let yr=!1;Mr==null||Mr.addEventListener("click",()=>{yr=!yr,yr?vn.add("ShiftLeft"):vn.delete("ShiftLeft"),Mr.classList.toggle("is-active",yr)});Rn==null||Rn.addEventListener("click",()=>{if(!Ct.active)return;const i=Ct.toggleFly();On.textContent=i?"Létání":"Chůze",Rn.classList.toggle("is-active",i),Un==null||Un.classList.toggle("hidden",!i)});po==null||po.addEventListener("click",()=>{tn?Wr():!rl()&&!$t&&Math.hypot(Ct.position.x-Fi.x,Ct.position.z-Fi.z)<26&&ol(),$t?(po.textContent="Vystoupit",Rn==null||Rn.classList.add("hidden"),Un==null||Un.classList.add("hidden"),xo&&(xo.textContent="Brzda")):(po.textContent="Auto [E]",Rn==null||Rn.classList.remove("hidden"),Un==null||Un.classList.toggle("hidden",!Ct.flying),xo&&(xo.textContent="Skok"))});bo==null||bo.addEventListener("click",()=>{$t==null||$t.repair()});const Fa=document.getElementById("loading-screen"),Vh=document.getElementById("loading-bar"),Wh=document.getElementById("loading-status");function Sr(i,t){Vh&&(Vh.style.width=`${i}%`),Wh&&t&&(Wh.textContent=t)}function x2(){Fa&&(Fa.style.opacity="0",setTimeout(()=>{Fa.style.display="none"},460))}async function w2(){try{Sr(20,"Načítám výškopisný terén (ČÚZK DEM)…");const i=await He.loadOptionalDem("/terrain.json"),t=He.createMesh(12e3,480);Ue.add(t),Sr(45,"Načítám budovy, silnice a řeku (map.geojson)…");const e=await k1(Ue,He,dn);We=e,Ct.setLandmarkGroup(e.landmarkGroup),Ct.setRoofMeshes(e.roofMeshes),Ct.setGroundMeshes(e.roadMeshes),Sr(75,"Stavím park, náměstí, dopravu a linkové autobusy…"),_e=new i2(Ue,He,dn,e.roadPaths,kn,96,e.busRoute,e.findRoadPath);const n=["blatnice","bohusice","bonov","lesunky","lukov","ohrazenice","popovice","prilozany","pristpo","ratiborice","vacenovice"].map(l=>{const d=vi[l];if(!d)return null;const u=Ge(d.lon,d.lat);return{key:l,label:d.label,x:u.x,z:u.z}}).filter(Boolean);_e.spawnVillageBuses(n),is.setRoadFinder(e.findRoadPath);const s=t2(Ue,He,dn),o=C1(Ue,He,dn),r=z1(Ue,He);if(r!=null&&r.slots){const l=[14427686,2450411,16317180,1483594,9741240,16347926,1976635,15381256];r.slots.forEach((d,u)=>{if(u%3===1)return;const p=new ti(Ue,He,dn,{model:Dr[u%Dr.length],color:l[u%l.length],x:d.x,z:d.z,heading:d.h+(u%2===0?.03:-.02)});kn.push(p)})}Ct.setGroundMeshes([...e.roadMeshes||[],...(s==null?void 0:s.walkMeshes)||[],...o||[],...r!=null&&r.groundMesh?[r.groundMesh]:[]]),U1(Ue,He,dn),P1(Ue,He,dn),L1(Ue,He,dn),I1(Ue,He,dn);const a=R1(Ue,He);Ue.add(zc("Hora Ebott",a.pos.x,a.baseY+a.peakH+5,a.pos.z));const c=i?"ČÚZK DEM":"údolí Rokytné";Fh.textContent=`Načteno (${e.sourceName}): ${e.buildingCount} budov, ${e.roadCount} cest, ${e.landmarkCount} dominant (${c})`}catch(i){Fh.textContent=`Chyba načtení mapy: ${i.message}`}finally{Ct.snapToTerrain(),Me.refreshPositions(),_n.refreshPositions(),is.refreshPositions(),kn.forEach(i=>i.snapToTerrain()),Sr(100,"Svět připraven!"),setTimeout(x2,250)}}w2();const v2=new s1,Ba=new el,Xh=new X,Zh=new X;function Qd(){requestAnimationFrame(Qd);const i=Math.min(.05,v2.getDelta());let t=0;if(Te){Te.time+=i;const E=Math.min(1,Te.time/Te.duration),F=E*E*(3-2*E)*Te.totalDist;let I=0;for(;I<Te.cumDist.length-2&&Te.cumDist[I+1]<F;)I++;const O=Te.cumDist[I],N=Te.cumDist[I+1],Z=Math.max(.01,N-O),V=Math.max(0,Math.min(1,(F-O)/Z)),at=Te.routePts[I],ft=Te.routePts[I+1],ot=ft.x-at.x,xt=ft.z-at.z,mt=ot/Z,K=xt/Z,j=Te.isCar?1.5:0,st=at.x+ot*V-K*j,tt=at.z+xt*V+mt*j,ht=He.getSurfaceHeight(st,tt)+(Te.isCar?.24:.03);Te.heading=Math.atan2(-mt,-K);const yt=6*E*(1-E);if(Te.speed=Te.totalDist/Te.duration*yt,t=Te.speed,Te.isCar&&$t){$t.position.set(st,ht,tt),$t.heading=Te.heading,$t.mesh.position.copy($t.position),$t.mesh.rotation.order="YXZ",$t.mesh.rotation.y=Te.heading;const dt=He.getSurfaceHeight(st+mt*1.5,tt+K*1.5)+.24;$t.mesh.rotation.x=Math.atan2(dt-ht,1.5);for(const At of $t.wheels)At.rotation.x-=Math.min(45,Te.speed)*i*3}else{Ct.position.set(st,ht,tt),Ct.yaw=Te.heading+Math.PI,Ct.walkPhase+=i*18;const dt=Math.sin(Ct.walkPhase)*.55;Ct.leftLeg.rotation.x=dt,Ct.rightLeg.rotation.x=-dt,Ct.leftArm.rotation.x=-dt*.85,Ct.rightArm.rotation.x=dt*.85,Ct.mesh.position.copy(Ct.position),Ct.mesh.rotation.y=Ct.yaw}if(E>=1){const dt=Te.isCar,At=Te.onDone;Te=null,dt&&$t?$t.snapToTerrain():Ct.snapToTerrain(),At&&At()}}else t=Ct.update(i,vn,Ui);tn&&(Ct.flying=!1,Ct.position.y<0&&(Ct.position.y=0),Ct.position.x=Math.max(-13.5,Math.min(20,Ct.position.x)),Ct.position.z=Math.max(-11.5,Math.min(11.5,Ct.position.z)),Ct.mesh.position.copy(Ct.position),Mn=Math.min(Mn,13.5)),_e&&!tn&&_e.update(i),tn||n2(kn),Me.update(i,Ui,In),_n.update(i),is.update(i,$t,(E,z,F)=>{Uc(E,z,360,()=>{$t=null,F&&F(),Ct.position.set(E+2.2,0,z-2),Ct.snapToTerrain(),Ct.setActive(!0),On.textContent="Chůze",On.classList.remove("driving")})});let e=0;for(const E of kn){if(Te&&Te.isCar&&E===$t){e=Te.speed;continue}const z=E.update(i,vn);E===$t&&(e=z)}const n=_e==null?void 0:_e.getRidingBus(),s=!!n,o=!!Te,r=n?n.position:$t?$t.position:Ct.position,a=n?n.speed:$t?e:t,c=Me.isAiming&&!$t&&!s&&!o&&!tn&&Me.currentWeapon!=="none";if(!ei&&!ls&&!Me.menuOpen&&!_n.menuOpen){const E=vn.has("Equal")||vn.has("NumpadAdd")||vn.has("PageUp"),z=vn.has("Minus")||vn.has("NumpadSubtract")||vn.has("PageDown");if(E||z){const F=(z?1:0)-(E?1:0);s?So=Math.max(12,Math.min(280,So+F*65*i)):Mn=Math.max(4,Math.min(45,Mn+F*22*i))}}const l=c?48:s||o?52:60;Math.abs(In.fov-l)>.1&&(In.fov+=(l-In.fov)*Math.min(1,i*12),In.updateProjectionMatrix());const d=!$t&&!s&&!o&&!tn&&Me.currentWeapon!=="none",u=r.y+(s||o?1.5:($t==null?void 0:$t.modelType)==="bus"?2.2:$t?1.6:d?2.28:1.7);if(s||o){let z=(n?n.heading:Te.heading)+il-yo;for(;z>Math.PI;)z-=Math.PI*2;for(;z<-Math.PI;)z+=Math.PI*2;yo+=z*Math.min(1,i*4.5)}const p=s||o?yo:Ui,h=s?Ur:o?.58:$s,g=Math.sin(p)*Math.cos(h),x=Math.sin(h),m=Math.cos(p)*Math.cos(h);let f=s?So:o?Te.isCar?82:46:c?Math.min(Mn,3.1):Mn;if(!tn&&!s&&!o){if(We!=null&&We.landmarkGroup){Zh.set(g,x,m);for(const E of[0,-.35]){Xh.set(r.x,u+E,r.z),Ba.set(Xh,Zh),Ba.far=f;const z=Ba.intersectObjects(We.landmarkGroup.children,!0);z.length>0&&(f=Math.min(f,Math.max(.25,z[0].distance-.38)))}}for(let E=.25;E<=f;E+=.25){const z=r.x+g*E,F=u+x*E,I=r.z+m*E;if(dn.resolveCircle(z,I,.42,F).collided){f=Math.min(f,Math.max(.25,E-.35));break}}}!$t&&(Ct!=null&&Ct.mesh)&&(Ct.mesh.visible=f>=.55);const w=Math.cos(p),_=-Math.sin(p),v=c?.55:0,T=r.x+w*v,b=r.z+_*v,A=T+g*f;let R=u+x*f;const S=b+m*f;if(!tn){const E=He.getSurfaceHeight(A,S)+.45;R<E&&(R=E)}if(In.position.set(A,R,S),In.lookAt(T,u,b),Wd.position.copy(In.position),yn.position.set(r.x+140,r.y+145,r.z+110),yn.target.position.copy(r),tn)On.textContent="Kostel sv. Markéty",Sn==null||Sn.classList.remove("hidden"),Sn&&(Sn.textContent="Odejít z kostela [E]"),Ni.style.display="none";else if(n)On.textContent=`Autobus → ${n.destLabel}`,Ni.style.display="none",Sn==null||Sn.classList.add("hidden");else{$t||(On.textContent=Ct.flying?"Létání":"Chůze");const E=!$t&&!ls&&(_e==null?void 0:_e.isNearShuttleBus(Ct.position));Ni.style.display=E?"block":"none",!$t&&!_n.menuOpen&&!Me.menuOpen&&_n.isNearInteraction(Ct.position)?(os.textContent=_n.getPromptText(Ct.position),os.style.display="block"):os.style.display="none",!$t&&!_n.menuOpen&&!Me.menuOpen&&is.isNearTaxi(Ct.position)?(ss.textContent=is.getPromptText(),ss.style.display="block"):ss.style.display="none";const I=!$t&&!E&&Math.hypot(Ct.position.x-Fi.x,Ct.position.z-Fi.z)<26;Sn&&(Sn.classList.toggle("hidden",!I),I&&(Sn.textContent="Vstoupit do kostela [E]"))}d2.textContent=`${Math.round(a*3.6)} km/h`,bo&&bo.classList.toggle("hidden",!($t&&$t.health<99)),Un&&!$t&&(Un.classList.toggle("hidden",!Ct.flying),Rn==null||Rn.classList.toggle("is-active",Ct.flying));const y=Hd(r.x,r.z);u2.textContent=`${y.lat.toFixed(5)}° N, ${y.lon.toFixed(5)}° E`,nn.render(tn?Lo.scene:Ue,In)}Qd();
