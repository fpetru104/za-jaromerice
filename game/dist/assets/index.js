(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Pc="170",Yd=0,sl=1,qd=2,Bh=1,kh=2,hi=3,Di=0,en=1,_e=2,Ai=0,Ds=1,ol=2,rl=3,al=4,Kd=5,$i=100,$d=101,jd=102,Jd=103,Qd=104,tu=200,eu=201,nu=202,iu=203,La=204,Da=205,su=206,ou=207,ru=208,au=209,cu=210,lu=211,hu=212,du=213,uu=214,Ua=0,Na=1,Oa=2,ks=3,Fa=4,Ba=5,ka=6,Ha=7,Hh=0,fu=1,pu=2,Ci=0,mu=1,gu=2,xu=3,Gh=4,vu=5,wu=6,_u=7,Vh=300,Hs=301,Gs=302,Ga=303,Va=304,Ir=306,$e=1e3,Ti=1001,Wa=1002,Rn=1003,Mu=1004,Oo=1005,$n=1006,Gr=1007,Ji=1008,gi=1009,Wh=1010,Xh=1011,yo=1012,zc=1013,ns=1014,jn=1015,Io=1016,Ic=1017,Lc=1018,Vs=1020,Zh=35902,Yh=1021,qh=1022,Xn=1023,Kh=1024,$h=1025,Us=1026,Ws=1027,Dc=1028,Uc=1029,jh=1030,Nc=1031,Oc=1033,wr=33776,_r=33777,Mr=33778,yr=33779,Xa=35840,Za=35841,Ya=35842,qa=35843,Ka=36196,$a=37492,ja=37496,Ja=37808,Qa=37809,tc=37810,ec=37811,nc=37812,ic=37813,sc=37814,oc=37815,rc=37816,ac=37817,cc=37818,lc=37819,hc=37820,dc=37821,Sr=36492,uc=36494,fc=36495,Jh=36283,pc=36284,mc=36285,gc=36286,yu=3200,Su=3201,Qh=0,bu=1,Ei="",ge="srgb",Ys="srgb-linear",Lr="linear",De="srgb",ls=7680,cl=519,Eu=512,Tu=513,Au=514,td=515,Cu=516,Ru=517,Pu=518,zu=519,xc=35044,ll="300 es",fi=2e3,Er=2001;class qs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let hl=1234567;const po=Math.PI/180,So=180/Math.PI;function ei(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function cn(i,t,e){return Math.max(t,Math.min(e,i))}function Fc(i,t){return(i%t+t)%t}function Iu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Lu(i,t,e){return i!==t?(e-i)/(t-i):0}function mo(i,t,e){return(1-e)*i+e*t}function Du(i,t,e,n){return mo(i,t,1-Math.exp(-e*n))}function Uu(i,t=1){return t-Math.abs(Fc(i,t*2)-t)}function Nu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ou(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Fu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Bu(i,t){return i+Math.random()*(t-i)}function ku(i){return i*(.5-Math.random())}function Hu(i){i!==void 0&&(hl=i);let t=hl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Gu(i){return i*po}function Vu(i){return i*So}function Wu(i){return(i&i-1)===0&&i!==0}function Xu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Zu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Yu(i,t,e,n,s){const o=Math.cos,r=Math.sin,a=o(e/2),c=r(e/2),h=o((t+n)/2),d=r((t+n)/2),u=o((t-n)/2),p=r((t-n)/2),l=o((n-t)/2),g=r((n-t)/2);switch(s){case"XYX":i.set(a*d,c*u,c*p,a*h);break;case"YZY":i.set(c*p,a*d,c*u,a*h);break;case"ZXZ":i.set(c*u,c*p,a*d,a*h);break;case"XZX":i.set(a*d,c*g,c*l,a*h);break;case"YXY":i.set(c*l,a*d,c*g,a*h);break;case"ZYZ":i.set(c*g,c*l,a*d,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Wn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ze(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const dl={DEG2RAD:po,RAD2DEG:So,generateUUID:ei,clamp:cn,euclideanModulo:Fc,mapLinear:Iu,inverseLerp:Lu,lerp:mo,damp:Du,pingpong:Uu,smoothstep:Nu,smootherstep:Ou,randInt:Fu,randFloat:Bu,randFloatSpread:ku,seededRandom:Hu,degToRad:Gu,radToDeg:Vu,isPowerOfTwo:Wu,ceilPowerOfTwo:Xu,floorPowerOfTwo:Zu,setQuaternionFromProperEuler:Yu,normalize:ze,denormalize:Wn};class mt{constructor(t=0,e=0){mt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(cn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class fe{constructor(t,e,n,s,o,r,a,c,h){fe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,h)}set(t,e,n,s,o,r,a,c,h){const d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=o,d[5]=c,d[6]=n,d[7]=r,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],h=n[1],d=n[4],u=n[7],p=n[2],l=n[5],g=n[8],x=s[0],m=s[3],f=s[6],v=s[1],_=s[4],w=s[7],T=s[2],b=s[5],A=s[8];return o[0]=r*x+a*v+c*T,o[3]=r*m+a*_+c*b,o[6]=r*f+a*w+c*A,o[1]=h*x+d*v+u*T,o[4]=h*m+d*_+u*b,o[7]=h*f+d*w+u*A,o[2]=p*x+l*v+g*T,o[5]=p*m+l*_+g*b,o[8]=p*f+l*w+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],h=t[7],d=t[8];return e*r*d-e*a*h-n*o*d+n*a*c+s*o*h-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],h=t[7],d=t[8],u=d*r-a*h,p=a*c-d*o,l=h*o-r*c,g=e*u+n*p+s*l;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(s*h-d*n)*x,t[2]=(a*n-s*r)*x,t[3]=p*x,t[4]=(d*e-s*c)*x,t[5]=(s*o-a*e)*x,t[6]=l*x,t[7]=(n*c-h*e)*x,t[8]=(r*e-n*o)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const c=Math.cos(o),h=Math.sin(o);return this.set(n*c,n*h,-n*(c*r+h*a)+r+t,-s*h,s*c,-s*(-h*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Vr.makeScale(t,e)),this}rotate(t){return this.premultiply(Vr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Vr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Vr=new fe;function ed(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function bo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qu(){const i=bo("canvas");return i.style.display="block",i}const ul={};function ho(i){i in ul||(ul[i]=!0,console.warn(i))}function Ku(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function $u(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function ju(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ae={enabled:!0,workingColorSpace:Ys,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===De&&(i.r=mi(i.r),i.g=mi(i.g),i.b=mi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===De&&(i.r=Ns(i.r),i.g=Ns(i.g),i.b=Ns(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ei?Lr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ns(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const fl=[.64,.33,.3,.6,.15,.06],pl=[.2126,.7152,.0722],ml=[.3127,.329],gl=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xl=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ae.define({[Ys]:{primaries:fl,whitePoint:ml,transfer:Lr,toXYZ:gl,fromXYZ:xl,luminanceCoefficients:pl,workingColorSpaceConfig:{unpackColorSpace:ge},outputColorSpaceConfig:{drawingBufferColorSpace:ge}},[ge]:{primaries:fl,whitePoint:ml,transfer:De,toXYZ:gl,fromXYZ:xl,luminanceCoefficients:pl,outputColorSpaceConfig:{drawingBufferColorSpace:ge}}});let hs;class Ju{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{hs===void 0&&(hs=bo("canvas")),hs.width=t.width,hs.height=t.height;const n=hs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=hs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=bo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=mi(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(mi(e[n]/255)*255):e[n]=mi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Qu=0;class nd{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=ei(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Wr(s[r].image)):o.push(Wr(s[r]))}else o=Wr(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function Wr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ju.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let tf=0;class un extends qs{constructor(t=un.DEFAULT_IMAGE,e=un.DEFAULT_MAPPING,n=Ti,s=Ti,o=$n,r=Ji,a=Xn,c=gi,h=un.DEFAULT_ANISOTROPY,d=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=ei(),this.name="",this.source=new nd(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $e:t.x=t.x-Math.floor(t.x);break;case Ti:t.x=t.x<0?0:1;break;case Wa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $e:t.y=t.y-Math.floor(t.y);break;case Ti:t.y=t.y<0?0:1;break;case Wa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=Vh;un.DEFAULT_ANISOTROPY=1;class Ne{constructor(t=0,e=0,n=0,s=1){Ne.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const c=t.elements,h=c[0],d=c[4],u=c[8],p=c[1],l=c[5],g=c[9],x=c[2],m=c[6],f=c[10];if(Math.abs(d-p)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+p)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(h+l+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(h+1)/2,w=(l+1)/2,T=(f+1)/2,b=(d+p)/4,A=(u+x)/4,C=(g+m)/4;return _>w&&_>T?_<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(_),s=b/n,o=A/n):w>T?w<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(w),n=b/s,o=C/s):T<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(T),n=A/o,s=C/o),this.set(n,s,o,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(p-d)*(p-d));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-x)/v,this.z=(p-d)/v,this.w=Math.acos((h+l+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ef extends qs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new un(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new nd(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class is extends ef{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class id extends un{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class nf extends un{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Lo{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let c=n[s+0],h=n[s+1],d=n[s+2],u=n[s+3];const p=o[r+0],l=o[r+1],g=o[r+2],x=o[r+3];if(a===0){t[e+0]=c,t[e+1]=h,t[e+2]=d,t[e+3]=u;return}if(a===1){t[e+0]=p,t[e+1]=l,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==p||h!==l||d!==g){let m=1-a;const f=c*p+h*l+d*g+u*x,v=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){const T=Math.sqrt(_),b=Math.atan2(T,f*v);m=Math.sin(m*b)/T,a=Math.sin(a*b)/T}const w=a*v;if(c=c*m+p*w,h=h*m+l*w,d=d*m+g*w,u=u*m+x*w,m===1-a){const T=1/Math.sqrt(c*c+h*h+d*d+u*u);c*=T,h*=T,d*=T,u*=T}}t[e]=c,t[e+1]=h,t[e+2]=d,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],c=n[s+1],h=n[s+2],d=n[s+3],u=o[r],p=o[r+1],l=o[r+2],g=o[r+3];return t[e]=a*g+d*u+c*l-h*p,t[e+1]=c*g+d*p+h*u-a*l,t[e+2]=h*g+d*l+a*p-c*u,t[e+3]=d*g-a*u-c*p-h*l,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,h=a(n/2),d=a(s/2),u=a(o/2),p=c(n/2),l=c(s/2),g=c(o/2);switch(r){case"XYZ":this._x=p*d*u+h*l*g,this._y=h*l*u-p*d*g,this._z=h*d*g+p*l*u,this._w=h*d*u-p*l*g;break;case"YXZ":this._x=p*d*u+h*l*g,this._y=h*l*u-p*d*g,this._z=h*d*g-p*l*u,this._w=h*d*u+p*l*g;break;case"ZXY":this._x=p*d*u-h*l*g,this._y=h*l*u+p*d*g,this._z=h*d*g+p*l*u,this._w=h*d*u-p*l*g;break;case"ZYX":this._x=p*d*u-h*l*g,this._y=h*l*u+p*d*g,this._z=h*d*g-p*l*u,this._w=h*d*u+p*l*g;break;case"YZX":this._x=p*d*u+h*l*g,this._y=h*l*u+p*d*g,this._z=h*d*g-p*l*u,this._w=h*d*u-p*l*g;break;case"XZY":this._x=p*d*u-h*l*g,this._y=h*l*u-p*d*g,this._z=h*d*g+p*l*u,this._w=h*d*u+p*l*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],h=e[2],d=e[6],u=e[10],p=n+a+u;if(p>0){const l=.5/Math.sqrt(p+1);this._w=.25/l,this._x=(d-c)*l,this._y=(o-h)*l,this._z=(r-s)*l}else if(n>a&&n>u){const l=2*Math.sqrt(1+n-a-u);this._w=(d-c)/l,this._x=.25*l,this._y=(s+r)/l,this._z=(o+h)/l}else if(a>u){const l=2*Math.sqrt(1+a-n-u);this._w=(o-h)/l,this._x=(s+r)/l,this._y=.25*l,this._z=(c+d)/l}else{const l=2*Math.sqrt(1+u-n-a);this._w=(r-s)/l,this._x=(o+h)/l,this._y=(c+d)/l,this._z=.25*l}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(cn(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,h=e._z,d=e._w;return this._x=n*d+r*a+s*h-o*c,this._y=s*d+r*c+o*a-n*h,this._z=o*d+r*h+n*c-s*a,this._w=r*d-n*a-s*c-o*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const l=1-e;return this._w=l*r+e*this._w,this._x=l*n+e*this._x,this._y=l*s+e*this._y,this._z=l*o+e*this._z,this.normalize(),this}const h=Math.sqrt(c),d=Math.atan2(h,a),u=Math.sin((1-e)*d)/h,p=Math.sin(e*d)/h;return this._w=r*u+this._w*p,this._x=n*u+this._x*p,this._y=s*u+this._y*p,this._z=o*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class W{constructor(t=0,e=0,n=0){W.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,h=2*(r*s-a*n),d=2*(a*e-o*s),u=2*(o*n-r*e);return this.x=e+c*h+r*u-a*d,this.y=n+c*d+a*h-o*u,this.z=s+c*u+o*d-r*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xr.copy(this).projectOnVector(t),this.sub(Xr)}reflect(t){return this.sub(Xr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(cn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Xr=new W,vl=new Lo;class cs{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,kn):kn.fromBufferAttribute(o,r),kn.applyMatrix4(t.matrixWorld),this.expandByPoint(kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fo.copy(n.boundingBox)),Fo.applyMatrix4(t.matrixWorld),this.union(Fo)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,kn),kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Qs),Bo.subVectors(this.max,Qs),ds.subVectors(t.a,Qs),us.subVectors(t.b,Qs),fs.subVectors(t.c,Qs),wi.subVectors(us,ds),_i.subVectors(fs,us),Hi.subVectors(ds,fs);let e=[0,-wi.z,wi.y,0,-_i.z,_i.y,0,-Hi.z,Hi.y,wi.z,0,-wi.x,_i.z,0,-_i.x,Hi.z,0,-Hi.x,-wi.y,wi.x,0,-_i.y,_i.x,0,-Hi.y,Hi.x,0];return!Zr(e,ds,us,fs,Bo)||(e=[1,0,0,0,1,0,0,0,1],!Zr(e,ds,us,fs,Bo))?!1:(ko.crossVectors(wi,_i),e=[ko.x,ko.y,ko.z],Zr(e,ds,us,fs,Bo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const oi=[new W,new W,new W,new W,new W,new W,new W,new W],kn=new W,Fo=new cs,ds=new W,us=new W,fs=new W,wi=new W,_i=new W,Hi=new W,Qs=new W,Bo=new W,ko=new W,Gi=new W;function Zr(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){Gi.fromArray(i,o);const a=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),c=t.dot(Gi),h=e.dot(Gi),d=n.dot(Gi);if(Math.max(-Math.max(c,h,d),Math.min(c,h,d))>a)return!1}return!0}const sf=new cs,to=new W,Yr=new W;class Do{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):sf.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;to.subVectors(t,this.center);const e=to.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(to,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(to.copy(t.center).add(Yr)),this.expandByPoint(to.copy(t.center).sub(Yr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ri=new W,qr=new W,Ho=new W,Mi=new W,Kr=new W,Go=new W,$r=new W;class sd{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ri.copy(this.origin).addScaledVector(this.direction,e),ri.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){qr.copy(t).add(e).multiplyScalar(.5),Ho.copy(e).sub(t).normalize(),Mi.copy(this.origin).sub(qr);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Ho),a=Mi.dot(this.direction),c=-Mi.dot(Ho),h=Mi.lengthSq(),d=Math.abs(1-r*r);let u,p,l,g;if(d>0)if(u=r*c-a,p=r*a-c,g=o*d,u>=0)if(p>=-g)if(p<=g){const x=1/d;u*=x,p*=x,l=u*(u+r*p+2*a)+p*(r*u+p+2*c)+h}else p=o,u=Math.max(0,-(r*p+a)),l=-u*u+p*(p+2*c)+h;else p=-o,u=Math.max(0,-(r*p+a)),l=-u*u+p*(p+2*c)+h;else p<=-g?(u=Math.max(0,-(-r*o+a)),p=u>0?-o:Math.min(Math.max(-o,-c),o),l=-u*u+p*(p+2*c)+h):p<=g?(u=0,p=Math.min(Math.max(-o,-c),o),l=p*(p+2*c)+h):(u=Math.max(0,-(r*o+a)),p=u>0?o:Math.min(Math.max(-o,-c),o),l=-u*u+p*(p+2*c)+h);else p=r>0?-o:o,u=Math.max(0,-(r*p+a)),l=-u*u+p*(p+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(qr).addScaledVector(Ho,p),l}intersectSphere(t,e){ri.subVectors(t.center,this.origin);const n=ri.dot(this.direction),s=ri.dot(ri)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,c;const h=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,p=this.origin;return h>=0?(n=(t.min.x-p.x)*h,s=(t.max.x-p.x)*h):(n=(t.max.x-p.x)*h,s=(t.min.x-p.x)*h),d>=0?(o=(t.min.y-p.y)*d,r=(t.max.y-p.y)*d):(o=(t.max.y-p.y)*d,r=(t.min.y-p.y)*d),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),u>=0?(a=(t.min.z-p.z)*u,c=(t.max.z-p.z)*u):(a=(t.max.z-p.z)*u,c=(t.min.z-p.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ri)!==null}intersectTriangle(t,e,n,s,o){Kr.subVectors(e,t),Go.subVectors(n,t),$r.crossVectors(Kr,Go);let r=this.direction.dot($r),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Mi.subVectors(this.origin,t);const c=a*this.direction.dot(Go.crossVectors(Mi,Go));if(c<0)return null;const h=a*this.direction.dot(Kr.cross(Mi));if(h<0||c+h>r)return null;const d=-a*Mi.dot($r);return d<0?null:this.at(d/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ie{constructor(t,e,n,s,o,r,a,c,h,d,u,p,l,g,x,m){Ie.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,h,d,u,p,l,g,x,m)}set(t,e,n,s,o,r,a,c,h,d,u,p,l,g,x,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=o,f[5]=r,f[9]=a,f[13]=c,f[2]=h,f[6]=d,f[10]=u,f[14]=p,f[3]=l,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ie().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ps.setFromMatrixColumn(t,0).length(),o=1/ps.setFromMatrixColumn(t,1).length(),r=1/ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),h=Math.sin(s),d=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const p=r*d,l=r*u,g=a*d,x=a*u;e[0]=c*d,e[4]=-c*u,e[8]=h,e[1]=l+g*h,e[5]=p-x*h,e[9]=-a*c,e[2]=x-p*h,e[6]=g+l*h,e[10]=r*c}else if(t.order==="YXZ"){const p=c*d,l=c*u,g=h*d,x=h*u;e[0]=p+x*a,e[4]=g*a-l,e[8]=r*h,e[1]=r*u,e[5]=r*d,e[9]=-a,e[2]=l*a-g,e[6]=x+p*a,e[10]=r*c}else if(t.order==="ZXY"){const p=c*d,l=c*u,g=h*d,x=h*u;e[0]=p-x*a,e[4]=-r*u,e[8]=g+l*a,e[1]=l+g*a,e[5]=r*d,e[9]=x-p*a,e[2]=-r*h,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const p=r*d,l=r*u,g=a*d,x=a*u;e[0]=c*d,e[4]=g*h-l,e[8]=p*h+x,e[1]=c*u,e[5]=x*h+p,e[9]=l*h-g,e[2]=-h,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const p=r*c,l=r*h,g=a*c,x=a*h;e[0]=c*d,e[4]=x-p*u,e[8]=g*u+l,e[1]=u,e[5]=r*d,e[9]=-a*d,e[2]=-h*d,e[6]=l*u+g,e[10]=p-x*u}else if(t.order==="XZY"){const p=r*c,l=r*h,g=a*c,x=a*h;e[0]=c*d,e[4]=-u,e[8]=h*d,e[1]=p*u+x,e[5]=r*d,e[9]=l*u-g,e[2]=g*u-l,e[6]=a*d,e[10]=x*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(of,t,rf)}lookAt(t,e,n){const s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),yi.crossVectors(n,bn),yi.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),yi.crossVectors(n,bn)),yi.normalize(),Vo.crossVectors(bn,yi),s[0]=yi.x,s[4]=Vo.x,s[8]=bn.x,s[1]=yi.y,s[5]=Vo.y,s[9]=bn.y,s[2]=yi.z,s[6]=Vo.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],h=n[12],d=n[1],u=n[5],p=n[9],l=n[13],g=n[2],x=n[6],m=n[10],f=n[14],v=n[3],_=n[7],w=n[11],T=n[15],b=s[0],A=s[4],C=s[8],S=s[12],y=s[1],E=s[5],I=s[9],U=s[13],z=s[2],O=s[6],F=s[10],V=s[14],Y=s[3],at=s[7],it=s[11],_t=s[15];return o[0]=r*b+a*y+c*z+h*Y,o[4]=r*A+a*E+c*O+h*at,o[8]=r*C+a*I+c*F+h*it,o[12]=r*S+a*U+c*V+h*_t,o[1]=d*b+u*y+p*z+l*Y,o[5]=d*A+u*E+p*O+l*at,o[9]=d*C+u*I+p*F+l*it,o[13]=d*S+u*U+p*V+l*_t,o[2]=g*b+x*y+m*z+f*Y,o[6]=g*A+x*E+m*O+f*at,o[10]=g*C+x*I+m*F+f*it,o[14]=g*S+x*U+m*V+f*_t,o[3]=v*b+_*y+w*z+T*Y,o[7]=v*A+_*E+w*O+T*at,o[11]=v*C+_*I+w*F+T*it,o[15]=v*S+_*U+w*V+T*_t,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],h=t[13],d=t[2],u=t[6],p=t[10],l=t[14],g=t[3],x=t[7],m=t[11],f=t[15];return g*(+o*c*u-s*h*u-o*a*p+n*h*p+s*a*l-n*c*l)+x*(+e*c*l-e*h*p+o*r*p-s*r*l+s*h*d-o*c*d)+m*(+e*h*u-e*a*l-o*r*u+n*r*l+o*a*d-n*h*d)+f*(-s*a*d-e*c*u+e*a*p+s*r*u-n*r*p+n*c*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],h=t[7],d=t[8],u=t[9],p=t[10],l=t[11],g=t[12],x=t[13],m=t[14],f=t[15],v=u*m*h-x*p*h+x*c*l-a*m*l-u*c*f+a*p*f,_=g*p*h-d*m*h-g*c*l+r*m*l+d*c*f-r*p*f,w=d*x*h-g*u*h+g*a*l-r*x*l-d*a*f+r*u*f,T=g*u*c-d*x*c-g*a*p+r*x*p+d*a*m-r*u*m,b=e*v+n*_+s*w+o*T;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/b;return t[0]=v*A,t[1]=(x*p*o-u*m*o-x*s*l+n*m*l+u*s*f-n*p*f)*A,t[2]=(a*m*o-x*c*o+x*s*h-n*m*h-a*s*f+n*c*f)*A,t[3]=(u*c*o-a*p*o-u*s*h+n*p*h+a*s*l-n*c*l)*A,t[4]=_*A,t[5]=(d*m*o-g*p*o+g*s*l-e*m*l-d*s*f+e*p*f)*A,t[6]=(g*c*o-r*m*o-g*s*h+e*m*h+r*s*f-e*c*f)*A,t[7]=(r*p*o-d*c*o+d*s*h-e*p*h-r*s*l+e*c*l)*A,t[8]=w*A,t[9]=(g*u*o-d*x*o-g*n*l+e*x*l+d*n*f-e*u*f)*A,t[10]=(r*x*o-g*a*o+g*n*h-e*x*h-r*n*f+e*a*f)*A,t[11]=(d*a*o-r*u*o-d*n*h+e*u*h+r*n*l-e*a*l)*A,t[12]=T*A,t[13]=(d*x*s-g*u*s+g*n*p-e*x*p-d*n*m+e*u*m)*A,t[14]=(g*a*s-r*x*s-g*n*c+e*x*c+r*n*m-e*a*m)*A,t[15]=(r*u*s-d*a*s+d*n*c-e*u*c-r*n*p+e*a*p)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,h=o*r,d=o*a;return this.set(h*r+n,h*a-s*c,h*c+s*a,0,h*a+s*c,d*a+n,d*c-s*r,0,h*c-s*a,d*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,h=o+o,d=r+r,u=a+a,p=o*h,l=o*d,g=o*u,x=r*d,m=r*u,f=a*u,v=c*h,_=c*d,w=c*u,T=n.x,b=n.y,A=n.z;return s[0]=(1-(x+f))*T,s[1]=(l+w)*T,s[2]=(g-_)*T,s[3]=0,s[4]=(l-w)*b,s[5]=(1-(p+f))*b,s[6]=(m+v)*b,s[7]=0,s[8]=(g+_)*A,s[9]=(m-v)*A,s[10]=(1-(p+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=ps.set(s[0],s[1],s[2]).length();const r=ps.set(s[4],s[5],s[6]).length(),a=ps.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Hn.copy(this);const h=1/o,d=1/r,u=1/a;return Hn.elements[0]*=h,Hn.elements[1]*=h,Hn.elements[2]*=h,Hn.elements[4]*=d,Hn.elements[5]*=d,Hn.elements[6]*=d,Hn.elements[8]*=u,Hn.elements[9]*=u,Hn.elements[10]*=u,e.setFromRotationMatrix(Hn),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=fi){const c=this.elements,h=2*o/(e-t),d=2*o/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s);let l,g;if(a===fi)l=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===Er)l=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=l,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=fi){const c=this.elements,h=1/(e-t),d=1/(n-s),u=1/(r-o),p=(e+t)*h,l=(n+s)*d;let g,x;if(a===fi)g=(r+o)*u,x=-2*u;else if(a===Er)g=o*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-l,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ps=new W,Hn=new Ie,of=new W(0,0,0),rf=new W(1,1,1),yi=new W,Vo=new W,bn=new W,wl=new Ie,_l=new Lo;class ni{constructor(t=0,e=0,n=0,s=ni.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],h=s[5],d=s[9],u=s[2],p=s[6],l=s[10];switch(e){case"XYZ":this._y=Math.asin(cn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,l),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-cn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,l),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(cn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,l),this._z=Math.atan2(-r,h)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-cn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,l),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,h));break;case"YZX":this._z=Math.asin(cn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,l));break;case"XZY":this._z=Math.asin(-cn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-d,l),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _l.setFromEuler(this),this.setFromQuaternion(_l,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ni.DEFAULT_ORDER="XYZ";class Bc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let af=0;const Ml=new W,ms=new Lo,ai=new Ie,Wo=new W,eo=new W,cf=new W,lf=new Lo,yl=new W(1,0,0),Sl=new W(0,1,0),bl=new W(0,0,1),El={type:"added"},hf={type:"removed"},gs={type:"childadded",child:null},jr={type:"childremoved",child:null};class Ke extends qs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ke.DEFAULT_UP.clone();const t=new W,e=new ni,n=new Lo,s=new W(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ie},normalMatrix:{value:new fe}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=Ke.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.multiply(ms),this}rotateOnWorldAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.premultiply(ms),this}rotateX(t){return this.rotateOnAxis(yl,t)}rotateY(t){return this.rotateOnAxis(Sl,t)}rotateZ(t){return this.rotateOnAxis(bl,t)}translateOnAxis(t,e){return Ml.copy(t).applyQuaternion(this.quaternion),this.position.add(Ml.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yl,t)}translateY(t){return this.translateOnAxis(Sl,t)}translateZ(t){return this.translateOnAxis(bl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Wo.copy(t):Wo.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(eo,Wo,this.up):ai.lookAt(Wo,eo,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),ms.setFromRotationMatrix(ai),this.quaternion.premultiply(ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(El),gs.child=t,this.dispatchEvent(gs),gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hf),jr.child=t,this.dispatchEvent(jr),jr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(El),gs.child=t,this.dispatchEvent(gs),gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,t,cf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,lf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let h=0,d=c.length;h<d;h++){const u=c[h];o(t.shapes,u)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),h=r(t.textures),d=r(t.images),u=r(t.shapes),p=r(t.skeletons),l=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),l.length>0&&(n.animations=l),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(a){const c=[];for(const h in a){const d=a[h];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ke.DEFAULT_UP=new W(0,1,0);Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Gn=new W,ci=new W,Jr=new W,li=new W,xs=new W,vs=new W,Tl=new W,Qr=new W,ta=new W,ea=new W,na=new Ne,ia=new Ne,sa=new Ne;class Nn{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Gn.subVectors(t,e),s.cross(Gn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){Gn.subVectors(s,e),ci.subVectors(n,e),Jr.subVectors(t,e);const r=Gn.dot(Gn),a=Gn.dot(ci),c=Gn.dot(Jr),h=ci.dot(ci),d=ci.dot(Jr),u=r*h-a*a;if(u===0)return o.set(0,0,0),null;const p=1/u,l=(h*c-a*d)*p,g=(r*d-a*c)*p;return o.set(1-l-g,g,l)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(t,e,n,s,o,r,a,c){return this.getBarycoord(t,e,n,s,li)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,li.x),c.addScaledVector(r,li.y),c.addScaledVector(a,li.z),c)}static getInterpolatedAttribute(t,e,n,s,o,r){return na.setScalar(0),ia.setScalar(0),sa.setScalar(0),na.fromBufferAttribute(t,e),ia.fromBufferAttribute(t,n),sa.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(na,o.x),r.addScaledVector(ia,o.y),r.addScaledVector(sa,o.z),r}static isFrontFacing(t,e,n,s){return Gn.subVectors(n,e),ci.subVectors(t,e),Gn.cross(ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Gn.cross(ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Nn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Nn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return Nn.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return Nn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Nn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;xs.subVectors(s,n),vs.subVectors(o,n),Qr.subVectors(t,n);const c=xs.dot(Qr),h=vs.dot(Qr);if(c<=0&&h<=0)return e.copy(n);ta.subVectors(t,s);const d=xs.dot(ta),u=vs.dot(ta);if(d>=0&&u<=d)return e.copy(s);const p=c*u-d*h;if(p<=0&&c>=0&&d<=0)return r=c/(c-d),e.copy(n).addScaledVector(xs,r);ea.subVectors(t,o);const l=xs.dot(ea),g=vs.dot(ea);if(g>=0&&l<=g)return e.copy(o);const x=l*h-c*g;if(x<=0&&h>=0&&g<=0)return a=h/(h-g),e.copy(n).addScaledVector(vs,a);const m=d*g-l*u;if(m<=0&&u-d>=0&&l-g>=0)return Tl.subVectors(o,s),a=(u-d)/(u-d+(l-g)),e.copy(s).addScaledVector(Tl,a);const f=1/(m+x+p);return r=x*f,a=p*f,e.copy(n).addScaledVector(xs,r).addScaledVector(vs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},Xo={h:0,s:0,l:0};function oa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class he{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ae.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ae.workingColorSpace){if(t=Fc(t,1),e=cn(e,0,1),n=cn(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=oa(r,o,t+1/3),this.g=oa(r,o,t),this.b=oa(r,o,t-1/3)}return Ae.toWorkingColorSpace(this,s),this}setStyle(t,e=ge){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ge){const n=od[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mi(t.r),this.g=mi(t.g),this.b=mi(t.b),this}copyLinearToSRGB(t){return this.r=Ns(t.r),this.g=Ns(t.g),this.b=Ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ge){return Ae.fromWorkingColorSpace(pn.copy(this),t),Math.round(cn(pn.r*255,0,255))*65536+Math.round(cn(pn.g*255,0,255))*256+Math.round(cn(pn.b*255,0,255))}getHexString(t=ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.fromWorkingColorSpace(pn.copy(this),e);const n=pn.r,s=pn.g,o=pn.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let c,h;const d=(a+r)/2;if(a===r)c=0,h=0;else{const u=r-a;switch(h=d<=.5?u/(r+a):u/(2-r-a),r){case n:c=(s-o)/u+(s<o?6:0);break;case s:c=(o-n)/u+2;break;case o:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=h,t.l=d,t}getRGB(t,e=Ae.workingColorSpace){return Ae.fromWorkingColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=ge){Ae.fromWorkingColorSpace(pn.copy(this),t);const e=pn.r,n=pn.g,s=pn.b;return t!==ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Si),this.setHSL(Si.h+t,Si.s+e,Si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Si),t.getHSL(Xo);const n=mo(Si.h,Xo.h,e),s=mo(Si.s,Xo.s,e),o=mo(Si.l,Xo.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const pn=new he;he.NAMES=od;let df=0;class Ks extends qs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=ei(),this.name="",this.blending=Ds,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=La,this.blendDst=Da,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ls,this.stencilZFail=ls,this.stencilZPass=ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ds&&(n.blending=this.blending),this.side!==Di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==La&&(n.blendSrc=this.blendSrc),this.blendDst!==Da&&(n.blendDst=this.blendDst),this.blendEquation!==$i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ks&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ls&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ls&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ls&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class tn extends Ks{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=Hh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Je=new W,Zo=new mt;class ln{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xc,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Zo.fromBufferAttribute(this,e),Zo.applyMatrix3(t),this.setXY(e,Zo.x,Zo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Wn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ze(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Wn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Wn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Wn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Wn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array),o=ze(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xc&&(t.usage=this.usage),t}}class rd extends ln{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class ad extends ln{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class se extends ln{constructor(t,e,n){super(new Float32Array(t),e,n)}}let uf=0;const zn=new Ie,ra=new Ke,ws=new W,En=new cs,no=new cs,an=new W;class Re extends qs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ed(t)?ad:rd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new fe().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return zn.makeRotationFromQuaternion(t),this.applyMatrix4(zn),this}rotateX(t){return zn.makeRotationX(t),this.applyMatrix4(zn),this}rotateY(t){return zn.makeRotationY(t),this.applyMatrix4(zn),this}rotateZ(t){return zn.makeRotationZ(t),this.applyMatrix4(zn),this}translate(t,e,n){return zn.makeTranslation(t,e,n),this.applyMatrix4(zn),this}scale(t,e,n){return zn.makeScale(t,e,n),this.applyMatrix4(zn),this}lookAt(t){return ra.lookAt(t),ra.updateMatrix(),this.applyMatrix4(ra.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new se(n,3))}else{for(let n=0,s=e.count;n<s;n++){const o=t[n];e.setXYZ(n,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];En.setFromBufferAttribute(o),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Do);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){const n=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];no.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(En.min,no.min),En.expandByPoint(an),an.addVectors(En.max,no.max),En.expandByPoint(an)):(En.expandByPoint(no.min),En.expandByPoint(no.max))}En.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)an.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(an));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let h=0,d=a.count;h<d;h++)an.fromBufferAttribute(a,h),c&&(ws.fromBufferAttribute(t,h),an.add(ws)),s=Math.max(s,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ln(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new W,c[C]=new W;const h=new W,d=new W,u=new W,p=new mt,l=new mt,g=new mt,x=new W,m=new W;function f(C,S,y){h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,S),u.fromBufferAttribute(n,y),p.fromBufferAttribute(o,C),l.fromBufferAttribute(o,S),g.fromBufferAttribute(o,y),d.sub(h),u.sub(h),l.sub(p),g.sub(p);const E=1/(l.x*g.y-g.x*l.y);isFinite(E)&&(x.copy(d).multiplyScalar(g.y).addScaledVector(u,-l.y).multiplyScalar(E),m.copy(u).multiplyScalar(l.x).addScaledVector(d,-g.x).multiplyScalar(E),a[C].add(x),a[S].add(x),a[y].add(x),c[C].add(m),c[S].add(m),c[y].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let C=0,S=v.length;C<S;++C){const y=v[C],E=y.start,I=y.count;for(let U=E,z=E+I;U<z;U+=3)f(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const _=new W,w=new W,T=new W,b=new W;function A(C){T.fromBufferAttribute(s,C),b.copy(T);const S=a[C];_.copy(S),_.sub(T.multiplyScalar(T.dot(S))).normalize(),w.crossVectors(b,S);const E=w.dot(c[C])<0?-1:1;r.setXYZW(C,_.x,_.y,_.z,E)}for(let C=0,S=v.length;C<S;++C){const y=v[C],E=y.start,I=y.count;for(let U=E,z=E+I;U<z;U+=3)A(t.getX(U+0)),A(t.getX(U+1)),A(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ln(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,l=n.count;p<l;p++)n.setXYZ(p,0,0,0);const s=new W,o=new W,r=new W,a=new W,c=new W,h=new W,d=new W,u=new W;if(t)for(let p=0,l=t.count;p<l;p+=3){const g=t.getX(p+0),x=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,x),r.fromBufferAttribute(e,m),d.subVectors(r,o),u.subVectors(s,o),d.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),h.fromBufferAttribute(n,m),a.add(d),c.add(d),h.add(d),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let p=0,l=e.count;p<l;p+=3)s.fromBufferAttribute(e,p+0),o.fromBufferAttribute(e,p+1),r.fromBufferAttribute(e,p+2),d.subVectors(r,o),u.subVectors(s,o),d.cross(u),n.setXYZ(p+0,d.x,d.y,d.z),n.setXYZ(p+1,d.x,d.y,d.z),n.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)an.fromBufferAttribute(t,e),an.normalize(),t.setXYZ(e,an.x,an.y,an.z)}toNonIndexed(){function t(a,c){const h=a.array,d=a.itemSize,u=a.normalized,p=new h.constructor(c.length*d);let l=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?l=c[x]*a.data.stride+a.offset:l=c[x]*d;for(let f=0;f<d;f++)p[g++]=h[l++]}return new ln(p,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Re,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],h=t(c,n);e.setAttribute(a,h)}const o=this.morphAttributes;for(const a in o){const c=[],h=o[a];for(let d=0,u=h.length;d<u;d++){const p=h[d],l=t(p,n);c.push(l)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const h=r[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const h=n[c];t.data.attributes[c]=h.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const h=this.morphAttributes[c],d=[];for(let u=0,p=h.length;u<p;u++){const l=h[u];d.push(l.toJSON(t.data))}d.length>0&&(s[c]=d,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const h in s){const d=s[h];this.setAttribute(h,d.clone(e))}const o=t.morphAttributes;for(const h in o){const d=[],u=o[h];for(let p=0,l=u.length;p<l;p++)d.push(u[p].clone(e));this.morphAttributes[h]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let h=0,d=r.length;h<d;h++){const u=r[h];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Al=new Ie,Vi=new sd,Yo=new Do,Cl=new W,qo=new W,Ko=new W,$o=new W,aa=new W,jo=new W,Rl=new W,Jo=new W;class M extends Ke{constructor(t=new Re,e=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){jo.set(0,0,0);for(let c=0,h=o.length;c<h;c++){const d=a[c],u=o[c];d!==0&&(aa.fromBufferAttribute(u,t),r?jo.addScaledVector(aa,d):jo.addScaledVector(aa.sub(e),d))}e.add(jo)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(o),Vi.copy(t.ray).recast(t.near),!(Yo.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(Yo,Cl)===null||Vi.origin.distanceToSquared(Cl)>(t.far-t.near)**2))&&(Al.copy(o).invert(),Vi.copy(t.ray).applyMatrix4(Al),!(n.boundingBox!==null&&Vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Vi)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,h=o.attributes.uv,d=o.attributes.uv1,u=o.attributes.normal,p=o.groups,l=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,x=p.length;g<x;g++){const m=p[g],f=r[m.materialIndex],v=Math.max(m.start,l.start),_=Math.min(a.count,Math.min(m.start+m.count,l.start+l.count));for(let w=v,T=_;w<T;w+=3){const b=a.getX(w),A=a.getX(w+1),C=a.getX(w+2);s=Qo(this,f,t,n,h,d,u,b,A,C),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,l.start),x=Math.min(a.count,l.start+l.count);for(let m=g,f=x;m<f;m+=3){const v=a.getX(m),_=a.getX(m+1),w=a.getX(m+2);s=Qo(this,r,t,n,h,d,u,v,_,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,x=p.length;g<x;g++){const m=p[g],f=r[m.materialIndex],v=Math.max(m.start,l.start),_=Math.min(c.count,Math.min(m.start+m.count,l.start+l.count));for(let w=v,T=_;w<T;w+=3){const b=w,A=w+1,C=w+2;s=Qo(this,f,t,n,h,d,u,b,A,C),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,l.start),x=Math.min(c.count,l.start+l.count);for(let m=g,f=x;m<f;m+=3){const v=m,_=m+1,w=m+2;s=Qo(this,r,t,n,h,d,u,v,_,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function ff(i,t,e,n,s,o,r,a){let c;if(t.side===en?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,t.side===Di,a),c===null)return null;Jo.copy(a),Jo.applyMatrix4(i.matrixWorld);const h=e.ray.origin.distanceTo(Jo);return h<e.near||h>e.far?null:{distance:h,point:Jo.clone(),object:i}}function Qo(i,t,e,n,s,o,r,a,c,h){i.getVertexPosition(a,qo),i.getVertexPosition(c,Ko),i.getVertexPosition(h,$o);const d=ff(i,t,e,n,qo,Ko,$o,Rl);if(d){const u=new W;Nn.getBarycoord(Rl,qo,Ko,$o,u),s&&(d.uv=Nn.getInterpolatedAttribute(s,a,c,h,u,new mt)),o&&(d.uv1=Nn.getInterpolatedAttribute(o,a,c,h,u,new mt)),r&&(d.normal=Nn.getInterpolatedAttribute(r,a,c,h,u,new W),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const p={a,b:c,c:h,normal:new W,materialIndex:0};Nn.getNormal(qo,Ko,$o,p.normal),d.face=p,d.barycoord=u}return d}class N extends Re{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],h=[],d=[],u=[];let p=0,l=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,s,r,2),g("x","z","y",1,-1,t,n,-e,s,r,3),g("x","y","z",1,-1,t,e,n,s,o,4),g("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new se(h,3)),this.setAttribute("normal",new se(d,3)),this.setAttribute("uv",new se(u,2));function g(x,m,f,v,_,w,T,b,A,C,S){const y=w/A,E=T/C,I=w/2,U=T/2,z=b/2,O=A+1,F=C+1;let V=0,Y=0;const at=new W;for(let it=0;it<F;it++){const _t=it*E-U;for(let St=0;St<O;St++){const xt=St*y-I;at[x]=xt*v,at[m]=_t*_,at[f]=z,h.push(at.x,at.y,at.z),at[x]=0,at[m]=0,at[f]=b>0?1:-1,d.push(at.x,at.y,at.z),u.push(St/A),u.push(1-it/C),V+=1}}for(let it=0;it<C;it++)for(let _t=0;_t<A;_t++){const St=p+_t+O*it,xt=p+_t+O*(it+1),K=p+(_t+1)+O*(it+1),et=p+(_t+1)+O*it;c.push(St,xt,et),c.push(xt,K,et),Y+=6}a.addGroup(l,Y,S),l+=Y,p+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new N(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Xs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function vn(i){const t={};for(let e=0;e<i.length;e++){const n=Xs(i[e]);for(const s in n)t[s]=n[s]}return t}function pf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function cd(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}const mf={clone:Xs,merge:vn};var gf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class xi extends Ks{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gf,this.fragmentShader=xf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xs(t.uniforms),this.uniformsGroups=pf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ld extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=fi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const bi=new W,Pl=new mt,zl=new mt;class Tn extends ld{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=So*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(po*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return So*2*Math.atan(Math.tan(po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bi.x,bi.y).multiplyScalar(-t/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-t/bi.z)}getViewSize(t,e){return this.getViewBounds(t,Pl,zl),e.subVectors(zl,Pl)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(po*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,h=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*n/h,s*=r.width/c,n*=r.height/h}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const _s=-90,Ms=1;class vf extends Ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Tn(_s,Ms,t,e);s.layers=this.layers,this.add(s);const o=new Tn(_s,Ms,t,e);o.layers=this.layers,this.add(o);const r=new Tn(_s,Ms,t,e);r.layers=this.layers,this.add(r);const a=new Tn(_s,Ms,t,e);a.layers=this.layers,this.add(a);const c=new Tn(_s,Ms,t,e);c.layers=this.layers,this.add(c);const h=new Tn(_s,Ms,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,c]=e;for(const h of e)this.remove(h);if(t===fi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Er)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,h,d]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),l=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,d),t.setRenderTarget(u,p,l),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class hd extends un{constructor(t,e,n,s,o,r,a,c,h,d){t=t!==void 0?t:[],e=e!==void 0?e:Hs,super(t,e,n,s,o,r,a,c,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class wf extends is{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new hd(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:$n}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new N(5,5,5),o=new xi({name:"CubemapFromEquirect",uniforms:Xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Ai});o.uniforms.tEquirect.value=e;const r=new M(s,o),a=e.minFilter;return e.minFilter===Ji&&(e.minFilter=$n),new vf(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}const ca=new W,_f=new W,Mf=new fe;class qi{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ca.subVectors(n,e).cross(_f.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ca),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Mf.getNormalMatrix(t),s=this.coplanarPoint(ca).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Wi=new Do,tr=new W;class kc{constructor(t=new qi,e=new qi,n=new qi,s=new qi,o=new qi,r=new qi){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fi){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],c=s[3],h=s[4],d=s[5],u=s[6],p=s[7],l=s[8],g=s[9],x=s[10],m=s[11],f=s[12],v=s[13],_=s[14],w=s[15];if(n[0].setComponents(c-o,p-h,m-l,w-f).normalize(),n[1].setComponents(c+o,p+h,m+l,w+f).normalize(),n[2].setComponents(c+r,p+d,m+g,w+v).normalize(),n[3].setComponents(c-r,p-d,m-g,w-v).normalize(),n[4].setComponents(c-a,p-u,m-x,w-_).normalize(),e===fi)n[5].setComponents(c+a,p+u,m+x,w+_).normalize();else if(e===Er)n[5].setComponents(a,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(t){return Wi.center.set(0,0,0),Wi.radius=.7071067811865476,Wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(tr.x=s.normal.x>0?t.max.x:t.min.x,tr.y=s.normal.y>0?t.max.y:t.min.y,tr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(tr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function dd(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function yf(i){const t=new WeakMap;function e(a,c){const h=a.array,d=a.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,d),a.onUploadCallback();let l;if(h instanceof Float32Array)l=i.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?l=i.HALF_FLOAT:l=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)l=i.SHORT;else if(h instanceof Uint32Array)l=i.UNSIGNED_INT;else if(h instanceof Int32Array)l=i.INT;else if(h instanceof Int8Array)l=i.BYTE;else if(h instanceof Uint8Array)l=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)l=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:l,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,h){const d=c.array,u=c.updateRanges;if(i.bindBuffer(h,a),u.length===0)i.bufferSubData(h,0,d);else{u.sort((l,g)=>l.start-g.start);let p=0;for(let l=1;l<u.length;l++){const g=u[p],x=u[l];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++p,u[p]=x)}u.length=p+1;for(let l=0,g=u.length;l<g;l++){const x=u[l];i.bufferSubData(h,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const h=t.get(a);if(h===void 0)t.set(a,e(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,c),h.version=a.version}}return{get:s,remove:o,update:r}}class je extends Re{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(s),h=a+1,d=c+1,u=t/a,p=e/c,l=[],g=[],x=[],m=[];for(let f=0;f<d;f++){const v=f*p-r;for(let _=0;_<h;_++){const w=_*u-o;g.push(w,-v,0),x.push(0,0,1),m.push(_/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let v=0;v<a;v++){const _=v+h*f,w=v+h*(f+1),T=v+1+h*(f+1),b=v+1+h*f;l.push(_,w,b),l.push(w,T,b)}this.setIndex(l),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(x,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new je(t.width,t.height,t.widthSegments,t.heightSegments)}}var Sf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bf=`#ifdef USE_ALPHAHASH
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
#endif`,Ef=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Af=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rf=`#ifdef USE_AOMAP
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
#endif`,Pf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zf=`#ifdef USE_BATCHING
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
#endif`,If=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Df=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Uf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nf=`#ifdef USE_IRIDESCENCE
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
#endif`,Of=`#ifdef USE_BUMPMAP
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
#endif`,Ff=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Zf=`#define PI 3.141592653589793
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
} // validated`,Yf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,qf=`vec3 transformedNormal = objectNormal;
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
#endif`,Kf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$f=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qf="gl_FragColor = linearToOutputTexel( gl_FragColor );",tp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ep=`#ifdef USE_ENVMAP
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
#endif`,np=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ip=`#ifdef USE_ENVMAP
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
#endif`,sp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,op=`#ifdef USE_ENVMAP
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
#endif`,rp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ap=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hp=`#ifdef USE_GRADIENTMAP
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
}`,dp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,up=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pp=`uniform bool receiveShadow;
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
#endif`,mp=`#ifdef USE_ENVMAP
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
#endif`,gp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_p=`PhysicalMaterial material;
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
#endif`,Mp=`struct PhysicalMaterial {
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
}`,yp=`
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
#endif`,Sp=`#if defined( RE_IndirectDiffuse )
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
#endif`,bp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ep=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ap=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ip=`#if defined( USE_POINTS_UV )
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
#endif`,Lp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Up=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Np=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Op=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fp=`#ifdef USE_MORPHTARGETS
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
#endif`,Bp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xp=`#ifdef USE_NORMALMAP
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
#endif`,Zp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$p=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,t0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,e0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,n0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,i0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,s0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,a0=`float getShadowMask() {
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
}`,c0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,l0=`#ifdef USE_SKINNING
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
#endif`,h0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,d0=`#ifdef USE_SKINNING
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
#endif`,u0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,f0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,p0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,m0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,g0=`#ifdef USE_TRANSMISSION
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
#endif`,x0=`#ifdef USE_TRANSMISSION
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
#endif`,v0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const y0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,S0=`uniform sampler2D t2D;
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
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C0=`#include <common>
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
}`,R0=`#if DEPTH_PACKING == 3200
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
}`,P0=`#define DISTANCE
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
}`,z0=`#define DISTANCE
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
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D0=`uniform float scale;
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
}`,U0=`uniform vec3 diffuse;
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
}`,N0=`#include <common>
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
}`,O0=`uniform vec3 diffuse;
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
}`,F0=`#define LAMBERT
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
}`,B0=`#define LAMBERT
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
}`,k0=`#define MATCAP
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
}`,H0=`#define MATCAP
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
}`,G0=`#define NORMAL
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
}`,V0=`#define NORMAL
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
}`,W0=`#define PHONG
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
}`,X0=`#define PHONG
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
}`,Z0=`#define STANDARD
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
}`,Y0=`#define STANDARD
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
}`,q0=`#define TOON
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
}`,K0=`#define TOON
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
}`,$0=`uniform float size;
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
}`,j0=`uniform vec3 diffuse;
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
}`,J0=`#include <common>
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
}`,Q0=`uniform vec3 color;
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
}`,tm=`uniform float rotation;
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
}`,em=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:Sf,alphahash_pars_fragment:bf,alphamap_fragment:Ef,alphamap_pars_fragment:Tf,alphatest_fragment:Af,alphatest_pars_fragment:Cf,aomap_fragment:Rf,aomap_pars_fragment:Pf,batching_pars_vertex:zf,batching_vertex:If,begin_vertex:Lf,beginnormal_vertex:Df,bsdfs:Uf,iridescence_fragment:Nf,bumpmap_pars_fragment:Of,clipping_planes_fragment:Ff,clipping_planes_pars_fragment:Bf,clipping_planes_pars_vertex:kf,clipping_planes_vertex:Hf,color_fragment:Gf,color_pars_fragment:Vf,color_pars_vertex:Wf,color_vertex:Xf,common:Zf,cube_uv_reflection_fragment:Yf,defaultnormal_vertex:qf,displacementmap_pars_vertex:Kf,displacementmap_vertex:$f,emissivemap_fragment:jf,emissivemap_pars_fragment:Jf,colorspace_fragment:Qf,colorspace_pars_fragment:tp,envmap_fragment:ep,envmap_common_pars_fragment:np,envmap_pars_fragment:ip,envmap_pars_vertex:sp,envmap_physical_pars_fragment:mp,envmap_vertex:op,fog_vertex:rp,fog_pars_vertex:ap,fog_fragment:cp,fog_pars_fragment:lp,gradientmap_pars_fragment:hp,lightmap_pars_fragment:dp,lights_lambert_fragment:up,lights_lambert_pars_fragment:fp,lights_pars_begin:pp,lights_toon_fragment:gp,lights_toon_pars_fragment:xp,lights_phong_fragment:vp,lights_phong_pars_fragment:wp,lights_physical_fragment:_p,lights_physical_pars_fragment:Mp,lights_fragment_begin:yp,lights_fragment_maps:Sp,lights_fragment_end:bp,logdepthbuf_fragment:Ep,logdepthbuf_pars_fragment:Tp,logdepthbuf_pars_vertex:Ap,logdepthbuf_vertex:Cp,map_fragment:Rp,map_pars_fragment:Pp,map_particle_fragment:zp,map_particle_pars_fragment:Ip,metalnessmap_fragment:Lp,metalnessmap_pars_fragment:Dp,morphinstance_vertex:Up,morphcolor_vertex:Np,morphnormal_vertex:Op,morphtarget_pars_vertex:Fp,morphtarget_vertex:Bp,normal_fragment_begin:kp,normal_fragment_maps:Hp,normal_pars_fragment:Gp,normal_pars_vertex:Vp,normal_vertex:Wp,normalmap_pars_fragment:Xp,clearcoat_normal_fragment_begin:Zp,clearcoat_normal_fragment_maps:Yp,clearcoat_pars_fragment:qp,iridescence_pars_fragment:Kp,opaque_fragment:$p,packing:jp,premultiplied_alpha_fragment:Jp,project_vertex:Qp,dithering_fragment:t0,dithering_pars_fragment:e0,roughnessmap_fragment:n0,roughnessmap_pars_fragment:i0,shadowmap_pars_fragment:s0,shadowmap_pars_vertex:o0,shadowmap_vertex:r0,shadowmask_pars_fragment:a0,skinbase_vertex:c0,skinning_pars_vertex:l0,skinning_vertex:h0,skinnormal_vertex:d0,specularmap_fragment:u0,specularmap_pars_fragment:f0,tonemapping_fragment:p0,tonemapping_pars_fragment:m0,transmission_fragment:g0,transmission_pars_fragment:x0,uv_pars_fragment:v0,uv_pars_vertex:w0,uv_vertex:_0,worldpos_vertex:M0,background_vert:y0,background_frag:S0,backgroundCube_vert:b0,backgroundCube_frag:E0,cube_vert:T0,cube_frag:A0,depth_vert:C0,depth_frag:R0,distanceRGBA_vert:P0,distanceRGBA_frag:z0,equirect_vert:I0,equirect_frag:L0,linedashed_vert:D0,linedashed_frag:U0,meshbasic_vert:N0,meshbasic_frag:O0,meshlambert_vert:F0,meshlambert_frag:B0,meshmatcap_vert:k0,meshmatcap_frag:H0,meshnormal_vert:G0,meshnormal_frag:V0,meshphong_vert:W0,meshphong_frag:X0,meshphysical_vert:Z0,meshphysical_frag:Y0,meshtoon_vert:q0,meshtoon_frag:K0,points_vert:$0,points_frag:j0,shadow_vert:J0,shadow_frag:Q0,sprite_vert:tm,sprite_frag:em},Kt={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},qn={basic:{uniforms:vn([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:vn([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,Kt.lights,{emissive:{value:new he(0)}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:vn([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,Kt.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:vn([Kt.common,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.roughnessmap,Kt.metalnessmap,Kt.fog,Kt.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:vn([Kt.common,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.gradientmap,Kt.fog,Kt.lights,{emissive:{value:new he(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:vn([Kt.common,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:vn([Kt.points,Kt.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:vn([Kt.common,Kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:vn([Kt.common,Kt.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:vn([Kt.common,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:vn([Kt.sprite,Kt.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distanceRGBA:{uniforms:vn([Kt.common,Kt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distanceRGBA_vert,fragmentShader:me.distanceRGBA_frag},shadow:{uniforms:vn([Kt.lights,Kt.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};qn.physical={uniforms:vn([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};const er={r:0,b:0,g:0},Xi=new ni,nm=new Ie;function im(i,t,e,n,s,o,r){const a=new he(0);let c=o===!0?0:1,h,d,u=null,p=0,l=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function x(v){let _=!1;const w=g(v);w===null?f(a,c):w&&w.isColor&&(f(w,1),_=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,_){const w=g(_);w&&(w.isCubeTexture||w.mapping===Ir)?(d===void 0&&(d=new M(new N(1,1,1),new xi({name:"BackgroundCubeMaterial",uniforms:Xs(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(T,b,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Xi.copy(_.backgroundRotation),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),d.material.uniforms.envMap.value=w,d.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(nm.makeRotationFromEuler(Xi)),d.material.toneMapped=Ae.getTransfer(w.colorSpace)!==De,(u!==w||p!==w.version||l!==i.toneMapping)&&(d.material.needsUpdate=!0,u=w,p=w.version,l=i.toneMapping),d.layers.enableAll(),v.unshift(d,d.geometry,d.material,0,0,null)):w&&w.isTexture&&(h===void 0&&(h=new M(new je(2,2),new xi({name:"BackgroundMaterial",uniforms:Xs(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=w,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.toneMapped=Ae.getTransfer(w.colorSpace)!==De,w.matrixAutoUpdate===!0&&w.updateMatrix(),h.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||p!==w.version||l!==i.toneMapping)&&(h.material.needsUpdate=!0,u=w,p=w.version,l=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null))}function f(v,_){v.getRGB(er,cd(i)),n.buffers.color.setClear(er.r,er.g,er.b,_,r)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),c=_,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,f(a,c)},render:x,addToRenderList:m}}function sm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null);let o=s,r=!1;function a(y,E,I,U,z){let O=!1;const F=u(U,I,E);o!==F&&(o=F,h(o.object)),O=l(y,U,I,z),O&&g(y,U,I,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(O||r)&&(r=!1,w(y,E,I,U),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return i.createVertexArray()}function h(y){return i.bindVertexArray(y)}function d(y){return i.deleteVertexArray(y)}function u(y,E,I){const U=I.wireframe===!0;let z=n[y.id];z===void 0&&(z={},n[y.id]=z);let O=z[E.id];O===void 0&&(O={},z[E.id]=O);let F=O[U];return F===void 0&&(F=p(c()),O[U]=F),F}function p(y){const E=[],I=[],U=[];for(let z=0;z<e;z++)E[z]=0,I[z]=0,U[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:I,attributeDivisors:U,object:y,attributes:{},index:null}}function l(y,E,I,U){const z=o.attributes,O=E.attributes;let F=0;const V=I.getAttributes();for(const Y in V)if(V[Y].location>=0){const it=z[Y];let _t=O[Y];if(_t===void 0&&(Y==="instanceMatrix"&&y.instanceMatrix&&(_t=y.instanceMatrix),Y==="instanceColor"&&y.instanceColor&&(_t=y.instanceColor)),it===void 0||it.attribute!==_t||_t&&it.data!==_t.data)return!0;F++}return o.attributesNum!==F||o.index!==U}function g(y,E,I,U){const z={},O=E.attributes;let F=0;const V=I.getAttributes();for(const Y in V)if(V[Y].location>=0){let it=O[Y];it===void 0&&(Y==="instanceMatrix"&&y.instanceMatrix&&(it=y.instanceMatrix),Y==="instanceColor"&&y.instanceColor&&(it=y.instanceColor));const _t={};_t.attribute=it,it&&it.data&&(_t.data=it.data),z[Y]=_t,F++}o.attributes=z,o.attributesNum=F,o.index=U}function x(){const y=o.newAttributes;for(let E=0,I=y.length;E<I;E++)y[E]=0}function m(y){f(y,0)}function f(y,E){const I=o.newAttributes,U=o.enabledAttributes,z=o.attributeDivisors;I[y]=1,U[y]===0&&(i.enableVertexAttribArray(y),U[y]=1),z[y]!==E&&(i.vertexAttribDivisor(y,E),z[y]=E)}function v(){const y=o.newAttributes,E=o.enabledAttributes;for(let I=0,U=E.length;I<U;I++)E[I]!==y[I]&&(i.disableVertexAttribArray(I),E[I]=0)}function _(y,E,I,U,z,O,F){F===!0?i.vertexAttribIPointer(y,E,I,z,O):i.vertexAttribPointer(y,E,I,U,z,O)}function w(y,E,I,U){x();const z=U.attributes,O=I.getAttributes(),F=E.defaultAttributeValues;for(const V in O){const Y=O[V];if(Y.location>=0){let at=z[V];if(at===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(at=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(at=y.instanceColor)),at!==void 0){const it=at.normalized,_t=at.itemSize,St=t.get(at);if(St===void 0)continue;const xt=St.buffer,K=St.type,et=St.bytesPerElement,ot=K===i.INT||K===i.UNSIGNED_INT||at.gpuType===zc;if(at.isInterleavedBufferAttribute){const rt=at.data,vt=rt.stride,At=at.offset;if(rt.isInstancedInterleavedBuffer){for(let pt=0;pt<Y.locationSize;pt++)f(Y.location+pt,rt.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let pt=0;pt<Y.locationSize;pt++)m(Y.location+pt);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let pt=0;pt<Y.locationSize;pt++)_(Y.location+pt,_t/Y.locationSize,K,it,vt*et,(At+_t/Y.locationSize*pt)*et,ot)}else{if(at.isInstancedBufferAttribute){for(let rt=0;rt<Y.locationSize;rt++)f(Y.location+rt,at.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let rt=0;rt<Y.locationSize;rt++)m(Y.location+rt);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let rt=0;rt<Y.locationSize;rt++)_(Y.location+rt,_t/Y.locationSize,K,it,_t*et,_t/Y.locationSize*rt*et,ot)}}else if(F!==void 0){const it=F[V];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(Y.location,it);break;case 3:i.vertexAttrib3fv(Y.location,it);break;case 4:i.vertexAttrib4fv(Y.location,it);break;default:i.vertexAttrib1fv(Y.location,it)}}}}v()}function T(){C();for(const y in n){const E=n[y];for(const I in E){const U=E[I];for(const z in U)d(U[z].object),delete U[z];delete E[I]}delete n[y]}}function b(y){if(n[y.id]===void 0)return;const E=n[y.id];for(const I in E){const U=E[I];for(const z in U)d(U[z].object),delete U[z];delete E[I]}delete n[y.id]}function A(y){for(const E in n){const I=n[E];if(I[y.id]===void 0)continue;const U=I[y.id];for(const z in U)d(U[z].object),delete U[z];delete I[y.id]}}function C(){S(),r=!0,o!==s&&(o=s,h(o.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function om(i,t,e){let n;function s(h){n=h}function o(h,d){i.drawArrays(n,h,d),e.update(d,n,1)}function r(h,d,u){u!==0&&(i.drawArraysInstanced(n,h,d,u),e.update(d,n,u))}function a(h,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,d,0,u);let l=0;for(let g=0;g<u;g++)l+=d[g];e.update(l,n,1)}function c(h,d,u,p){if(u===0)return;const l=t.get("WEBGL_multi_draw");if(l===null)for(let g=0;g<h.length;g++)r(h[g],d[g],p[g]);else{l.multiDrawArraysInstancedWEBGL(n,h,0,d,0,p,0,u);let g=0;for(let x=0;x<u;x++)g+=d[x]*p[x];e.update(g,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function rm(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(A){return!(A!==Xn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const C=A===Io&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==gi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==jn&&!C)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp";const d=c(h);d!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",d,"instead."),h=d);const u=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),l=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:p,maxTextures:l,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:w,vertexTextures:T,maxSamples:b}}function am(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new qi,a=new fe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){const l=u.length!==0||p||n!==0||s;return s=p,n=u.length,l},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,p){e=d(u,p,0)},this.setState=function(u,p,l){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||o&&!m)o?d(null):h();else{const v=o?0:n,_=v*4;let w=f.clippingState||null;c.value=w,w=d(g,p,_,l);for(let T=0;T!==_;++T)w[T]=e[T];f.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(u,p,l,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=c.value,g!==!0||m===null){const f=l+x*4,v=p.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<f)&&(m=new Float32Array(f));for(let _=0,w=l;_!==x;++_,w+=4)r.copy(u[_]).applyMatrix4(v,a),r.normal.toArray(m,w),m[w+3]=r.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function cm(i){let t=new WeakMap;function e(r,a){return a===Ga?r.mapping=Hs:a===Va&&(r.mapping=Gs),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Ga||a===Va)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const h=new wf(c.height);return h.fromEquirectangularTexture(i,r),t.set(r,h),r.addEventListener("dispose",s),e(h.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}class ud extends ld{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=h*this.view.offsetX,r=o+h*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Is=4,Il=[.125,.215,.35,.446,.526,.582],ji=20,la=new ud,Ll=new he;let ha=null,da=0,ua=0,fa=!1;const Ki=(1+Math.sqrt(5))/2,ys=1/Ki,Dl=[new W(-Ki,ys,0),new W(Ki,ys,0),new W(-ys,0,Ki),new W(ys,0,Ki),new W(0,Ki,-ys),new W(0,Ki,ys),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)];class Ul{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ha=this._renderer.getRenderTarget(),da=this._renderer.getActiveCubeFace(),ua=this._renderer.getActiveMipmapLevel(),fa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ol(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ha,da,ua),this._renderer.xr.enabled=fa,t.scissorTest=!1,nr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Hs||t.mapping===Gs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ha=this._renderer.getRenderTarget(),da=this._renderer.getActiveCubeFace(),ua=this._renderer.getActiveMipmapLevel(),fa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:$n,minFilter:$n,generateMipmaps:!1,type:Io,format:Xn,colorSpace:Ys,depthBuffer:!1},s=Nl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nl(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lm(o)),this._blurMaterial=hm(o,t,e)}return s}_compileMaterial(t){const e=new M(this._lodPlanes[0],t);this._renderer.compile(e,la)}_sceneToCubeUV(t,e,n,s){const a=new Tn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,p=d.toneMapping;d.getClearColor(Ll),d.toneMapping=Ci,d.autoClear=!1;const l=new tn({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),g=new M(new N,l);let x=!1;const m=t.background;m?m.isColor&&(l.color.copy(m),t.background=null,x=!0):(l.color.copy(Ll),x=!0);for(let f=0;f<6;f++){const v=f%3;v===0?(a.up.set(0,c[f],0),a.lookAt(h[f],0,0)):v===1?(a.up.set(0,0,c[f]),a.lookAt(0,h[f],0)):(a.up.set(0,c[f],0),a.lookAt(0,0,h[f]));const _=this._cubeSize;nr(s,v*_,f>2?_:0,_,_),d.setRenderTarget(s),x&&d.render(g,a),d.render(t,a)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=p,d.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Hs||t.mapping===Gs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ol());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new M(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;nr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,la)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Dl[(s-o-1)%Dl.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const c=this._renderer,h=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,u=new M(this._lodPlanes[s],h),p=h.uniforms,l=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*l):2*Math.PI/(2*ji-1),x=o/g,m=isFinite(o)?1+Math.floor(d*x):ji;m>ji&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ji}`);const f=[];let v=0;for(let A=0;A<ji;++A){const C=A/x,S=Math.exp(-C*C/2);f.push(S),A===0?v+=S:A<m&&(v+=2*S)}for(let A=0;A<f.length;A++)f[A]=f[A]/v;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=f,p.latitudinal.value=r==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:_}=this;p.dTheta.value=g,p.mipInt.value=_-n;const w=this._sizeLods[s],T=3*w*(s>_-Is?s-_+Is:0),b=4*(this._cubeSize-w);nr(e,T,b,3*w,2*w),c.setRenderTarget(e),c.render(u,la)}}function lm(i){const t=[],e=[],n=[];let s=i;const o=i-Is+1+Il.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>i-Is?c=Il[r-i+Is-1]:r===0&&(c=0),n.push(c);const h=1/(a-2),d=-h,u=1+h,p=[d,d,u,d,u,u,d,d,u,u,d,u],l=6,g=6,x=3,m=2,f=1,v=new Float32Array(x*g*l),_=new Float32Array(m*g*l),w=new Float32Array(f*g*l);for(let b=0;b<l;b++){const A=b%3*2/3-1,C=b>2?0:-1,S=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];v.set(S,x*g*b),_.set(p,m*g*b);const y=[b,b,b,b,b,b];w.set(y,f*g*b)}const T=new Re;T.setAttribute("position",new ln(v,x)),T.setAttribute("uv",new ln(_,m)),T.setAttribute("faceIndex",new ln(w,f)),t.push(T),s>Is&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Nl(i,t,e){const n=new is(i,t,e);return n.texture.mapping=Ir,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function nr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function hm(i,t,e){const n=new Float32Array(ji),s=new W(0,1,0);return new xi({name:"SphericalGaussianBlur",defines:{n:ji,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Hc(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Ol(){return new xi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hc(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Fl(){return new xi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Hc(){return`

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
	`}function dm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,h=c===Ga||c===Va,d=c===Hs||c===Gs;if(h||d){let u=t.get(a);const p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new Ul(i)),u=h?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const l=a.image;return h&&l&&l.height>0||d&&l&&s(l)?(e===null&&(e=new Ul(i)),u=h?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function s(a){let c=0;const h=6;for(let d=0;d<h;d++)a[d]!==void 0&&c++;return c===h}function o(a){const c=a.target;c.removeEventListener("dispose",o);const h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function um(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ho("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function fm(i,t,e,n){const s={},o=new WeakMap;function r(u){const p=u.target;p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);for(const g in p.morphAttributes){const x=p.morphAttributes[g];for(let m=0,f=x.length;m<f;m++)t.remove(x[m])}p.removeEventListener("dispose",r),delete s[p.id];const l=o.get(p);l&&(t.remove(l),o.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(u,p){return s[p.id]===!0||(p.addEventListener("dispose",r),s[p.id]=!0,e.memory.geometries++),p}function c(u){const p=u.attributes;for(const g in p)t.update(p[g],i.ARRAY_BUFFER);const l=u.morphAttributes;for(const g in l){const x=l[g];for(let m=0,f=x.length;m<f;m++)t.update(x[m],i.ARRAY_BUFFER)}}function h(u){const p=[],l=u.index,g=u.attributes.position;let x=0;if(l!==null){const v=l.array;x=l.version;for(let _=0,w=v.length;_<w;_+=3){const T=v[_+0],b=v[_+1],A=v[_+2];p.push(T,b,b,A,A,T)}}else if(g!==void 0){const v=g.array;x=g.version;for(let _=0,w=v.length/3-1;_<w;_+=3){const T=_+0,b=_+1,A=_+2;p.push(T,b,b,A,A,T)}}else return;const m=new(ed(p)?ad:rd)(p,1);m.version=x;const f=o.get(u);f&&t.remove(f),o.set(u,m)}function d(u){const p=o.get(u);if(p){const l=u.index;l!==null&&p.version<l.version&&h(u)}else h(u);return o.get(u)}return{get:a,update:c,getWireframeAttribute:d}}function pm(i,t,e){let n;function s(p){n=p}let o,r;function a(p){o=p.type,r=p.bytesPerElement}function c(p,l){i.drawElements(n,l,o,p*r),e.update(l,n,1)}function h(p,l,g){g!==0&&(i.drawElementsInstanced(n,l,o,p*r,g),e.update(l,n,g))}function d(p,l,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,o,p,0,g);let m=0;for(let f=0;f<g;f++)m+=l[f];e.update(m,n,1)}function u(p,l,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<p.length;f++)h(p[f]/r,l[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(n,l,0,o,p,0,x,0,g);let f=0;for(let v=0;v<g;v++)f+=l[v]*x[v];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function mm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function gm(i,t,e){const n=new WeakMap,s=new Ne;function o(r,a,c){const h=r.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=d!==void 0?d.length:0;let p=n.get(a);if(p===void 0||p.count!==u){let y=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var l=y;p!==void 0&&p.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let w=0;g===!0&&(w=1),x===!0&&(w=2),m===!0&&(w=3);let T=a.attributes.position.count*w,b=1;T>t.maxTextureSize&&(b=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const A=new Float32Array(T*b*4*u),C=new id(A,T,b,u);C.type=jn,C.needsUpdate=!0;const S=w*4;for(let E=0;E<u;E++){const I=f[E],U=v[E],z=_[E],O=T*b*4*E;for(let F=0;F<I.count;F++){const V=F*S;g===!0&&(s.fromBufferAttribute(I,F),A[O+V+0]=s.x,A[O+V+1]=s.y,A[O+V+2]=s.z,A[O+V+3]=0),x===!0&&(s.fromBufferAttribute(U,F),A[O+V+4]=s.x,A[O+V+5]=s.y,A[O+V+6]=s.z,A[O+V+7]=0),m===!0&&(s.fromBufferAttribute(z,F),A[O+V+8]=s.x,A[O+V+9]=s.y,A[O+V+10]=s.z,A[O+V+11]=z.itemSize===4?s.w:1)}}p={count:u,texture:C,size:new mt(T,b)},n.set(a,p),a.addEventListener("dispose",y)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<h.length;m++)g+=h[m];const x=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:o}}function xm(i,t,e,n){let s=new WeakMap;function o(c){const h=n.render.frame,d=c.geometry,u=t.get(c,d);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return u}function r(){s=new WeakMap}function a(c){const h=c.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:r}}class fd extends un{constructor(t,e,n,s,o,r,a,c,h,d=Us){if(d!==Us&&d!==Ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===Us&&(n=ns),n===void 0&&d===Ws&&(n=Vs),super(null,s,o,r,a,c,d,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Rn,this.minFilter=c!==void 0?c:Rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const pd=new un,Bl=new fd(1,1),md=new id,gd=new nf,xd=new hd,kl=[],Hl=[],Gl=new Float32Array(16),Vl=new Float32Array(9),Wl=new Float32Array(4);function $s(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=kl[s];if(o===void 0&&(o=new Float32Array(s),kl[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function on(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Dr(i,t){let e=Hl[t];e===void 0&&(e=new Int32Array(t),Hl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function vm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function wm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2fv(this.addr,t),on(e,t)}}function _m(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;i.uniform3fv(this.addr,t),on(e,t)}}function Mm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4fv(this.addr,t),on(e,t)}}function ym(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(sn(e,n))return;Wl.set(n),i.uniformMatrix2fv(this.addr,!1,Wl),on(e,n)}}function Sm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(sn(e,n))return;Vl.set(n),i.uniformMatrix3fv(this.addr,!1,Vl),on(e,n)}}function bm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(sn(e,n))return;Gl.set(n),i.uniformMatrix4fv(this.addr,!1,Gl),on(e,n)}}function Em(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Tm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2iv(this.addr,t),on(e,t)}}function Am(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3iv(this.addr,t),on(e,t)}}function Cm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4iv(this.addr,t),on(e,t)}}function Rm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Pm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2uiv(this.addr,t),on(e,t)}}function zm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3uiv(this.addr,t),on(e,t)}}function Im(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4uiv(this.addr,t),on(e,t)}}function Lm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(Bl.compareFunction=td,o=Bl):o=pd,e.setTexture2D(t||o,s)}function Dm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||gd,s)}function Um(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||xd,s)}function Nm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||md,s)}function Om(i){switch(i){case 5126:return vm;case 35664:return wm;case 35665:return _m;case 35666:return Mm;case 35674:return ym;case 35675:return Sm;case 35676:return bm;case 5124:case 35670:return Em;case 35667:case 35671:return Tm;case 35668:case 35672:return Am;case 35669:case 35673:return Cm;case 5125:return Rm;case 36294:return Pm;case 36295:return zm;case 36296:return Im;case 35678:case 36198:case 36298:case 36306:case 35682:return Lm;case 35679:case 36299:case 36307:return Dm;case 35680:case 36300:case 36308:case 36293:return Um;case 36289:case 36303:case 36311:case 36292:return Nm}}function Fm(i,t){i.uniform1fv(this.addr,t)}function Bm(i,t){const e=$s(t,this.size,2);i.uniform2fv(this.addr,e)}function km(i,t){const e=$s(t,this.size,3);i.uniform3fv(this.addr,e)}function Hm(i,t){const e=$s(t,this.size,4);i.uniform4fv(this.addr,e)}function Gm(i,t){const e=$s(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Vm(i,t){const e=$s(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Wm(i,t){const e=$s(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Xm(i,t){i.uniform1iv(this.addr,t)}function Zm(i,t){i.uniform2iv(this.addr,t)}function Ym(i,t){i.uniform3iv(this.addr,t)}function qm(i,t){i.uniform4iv(this.addr,t)}function Km(i,t){i.uniform1uiv(this.addr,t)}function $m(i,t){i.uniform2uiv(this.addr,t)}function jm(i,t){i.uniform3uiv(this.addr,t)}function Jm(i,t){i.uniform4uiv(this.addr,t)}function Qm(i,t,e){const n=this.cache,s=t.length,o=Dr(e,s);sn(n,o)||(i.uniform1iv(this.addr,o),on(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||pd,o[r])}function tg(i,t,e){const n=this.cache,s=t.length,o=Dr(e,s);sn(n,o)||(i.uniform1iv(this.addr,o),on(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||gd,o[r])}function eg(i,t,e){const n=this.cache,s=t.length,o=Dr(e,s);sn(n,o)||(i.uniform1iv(this.addr,o),on(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||xd,o[r])}function ng(i,t,e){const n=this.cache,s=t.length,o=Dr(e,s);sn(n,o)||(i.uniform1iv(this.addr,o),on(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||md,o[r])}function ig(i){switch(i){case 5126:return Fm;case 35664:return Bm;case 35665:return km;case 35666:return Hm;case 35674:return Gm;case 35675:return Vm;case 35676:return Wm;case 5124:case 35670:return Xm;case 35667:case 35671:return Zm;case 35668:case 35672:return Ym;case 35669:case 35673:return qm;case 5125:return Km;case 36294:return $m;case 36295:return jm;case 36296:return Jm;case 35678:case 36198:case 36298:case 36306:case 35682:return Qm;case 35679:case 36299:case 36307:return tg;case 35680:case 36300:case 36308:case 36293:return eg;case 36289:case 36303:case 36311:case 36292:return ng}}class sg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Om(e.type)}}class og{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ig(e.type)}}class rg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const pa=/(\w+)(\])?(\[|\.)?/g;function Xl(i,t){i.seq.push(t),i.map[t.id]=t}function ag(i,t,e){const n=i.name,s=n.length;for(pa.lastIndex=0;;){const o=pa.exec(n),r=pa.lastIndex;let a=o[1];const c=o[2]==="]",h=o[3];if(c&&(a=a|0),h===void 0||h==="["&&r+2===s){Xl(e,h===void 0?new sg(a,i,t):new og(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new rg(a),Xl(e,u)),e=u}}}class br{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);ag(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Zl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const cg=37297;let lg=0;function hg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const Yl=new fe;function dg(i){Ae._getMatrix(Yl,Ae.workingColorSpace,i);const t=`mat3( ${Yl.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(i)){case Lr:return[t,"LinearTransferOETF"];case De:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ql(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+hg(i.getShaderSource(t),r)}else return s}function ug(i,t){const e=dg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function fg(i,t){let e;switch(t){case mu:e="Linear";break;case gu:e="Reinhard";break;case xu:e="Cineon";break;case Gh:e="ACESFilmic";break;case wu:e="AgX";break;case _u:e="Neutral";break;case vu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ir=new W;function pg(){Ae.getLuminanceCoefficients(ir);const i=ir.x.toFixed(4),t=ir.y.toFixed(4),e=ir.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uo).join(`
`)}function gg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function xg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function uo(i){return i!==""}function Kl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function $l(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const vg=/^[ \t]*#include +<([\w\d./]+)>/gm;function vc(i){return i.replace(vg,_g)}const wg=new Map;function _g(i,t){let e=me[t];if(e===void 0){const n=wg.get(t);if(n!==void 0)e=me[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return vc(e)}const Mg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jl(i){return i.replace(Mg,yg)}function yg(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Jl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Sg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Bh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===kh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===hi&&(t="SHADOWMAP_TYPE_VSM"),t}function bg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Hs:case Gs:t="ENVMAP_TYPE_CUBE";break;case Ir:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Eg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Gs:t="ENVMAP_MODE_REFRACTION";break}return t}function Tg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Hh:t="ENVMAP_BLENDING_MULTIPLY";break;case fu:t="ENVMAP_BLENDING_MIX";break;case pu:t="ENVMAP_BLENDING_ADD";break}return t}function Ag(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Cg(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=Sg(e),h=bg(e),d=Eg(e),u=Tg(e),p=Ag(e),l=mg(e),g=gg(o),x=s.createProgram();let m,f,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(uo).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(uo).join(`
`),f.length>0&&(f+=`
`)):(m=[Jl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uo).join(`
`),f=[Jl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ci?"#define TONE_MAPPING":"",e.toneMapping!==Ci?me.tonemapping_pars_fragment:"",e.toneMapping!==Ci?fg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,ug("linearToOutputTexel",e.outputColorSpace),pg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(uo).join(`
`)),r=vc(r),r=Kl(r,e),r=$l(r,e),a=vc(a),a=Kl(a,e),a=$l(a,e),r=jl(r),a=jl(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[l,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===ll?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ll?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const _=v+m+r,w=v+f+a,T=Zl(s,s.VERTEX_SHADER,_),b=Zl(s,s.FRAGMENT_SHADER,w);s.attachShader(x,T),s.attachShader(x,b),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(E){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(x).trim(),U=s.getShaderInfoLog(T).trim(),z=s.getShaderInfoLog(b).trim();let O=!0,F=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,b);else{const V=ql(s,T,"vertex"),Y=ql(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+I+`
`+V+`
`+Y)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(U===""||z==="")&&(F=!1);F&&(E.diagnostics={runnable:O,programLog:I,vertexShader:{log:U,prefix:m},fragmentShader:{log:z,prefix:f}})}s.deleteShader(T),s.deleteShader(b),C=new br(s,x),S=xg(s,x)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,cg)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=lg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=b,this}let Rg=0;class Pg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new zg(t),e.set(t,n)),n}}class zg{constructor(t){this.id=Rg++,this.code=t,this.usedTimes=0}}function Ig(i,t,e,n,s,o,r){const a=new Bc,c=new Pg,h=new Set,d=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures;let l=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return h.add(S),S===0?"uv":`uv${S}`}function m(S,y,E,I,U){const z=I.fog,O=U.geometry,F=S.isMeshStandardMaterial?I.environment:null,V=(S.isMeshStandardMaterial?e:t).get(S.envMap||F),Y=V&&V.mapping===Ir?V.image.height:null,at=g[S.type];S.precision!==null&&(l=s.getMaxPrecision(S.precision),l!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",l,"instead."));const it=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,_t=it!==void 0?it.length:0;let St=0;O.morphAttributes.position!==void 0&&(St=1),O.morphAttributes.normal!==void 0&&(St=2),O.morphAttributes.color!==void 0&&(St=3);let xt,K,et,ot;if(at){const Se=qn[at];xt=Se.vertexShader,K=Se.fragmentShader}else xt=S.vertexShader,K=S.fragmentShader,c.update(S),et=c.getVertexShaderID(S),ot=c.getFragmentShaderID(S);const rt=i.getRenderTarget(),vt=i.state.buffers.depth.getReversed(),At=U.isInstancedMesh===!0,pt=U.isBatchedMesh===!0,Ut=!!S.map,q=!!S.matcap,nt=!!V,L=!!S.aoMap,Et=!!S.lightMap,ft=!!S.bumpMap,zt=!!S.normalMap,yt=!!S.displacementMap,Gt=!!S.emissiveMap,Pt=!!S.metalnessMap,D=!!S.roughnessMap,P=S.anisotropy>0,j=S.clearcoat>0,st=S.dispersion>0,ht=S.iridescence>0,ct=S.sheen>0,Nt=S.transmission>0,Mt=P&&!!S.anisotropyMap,kt=j&&!!S.clearcoatMap,re=j&&!!S.clearcoatNormalMap,Ct=j&&!!S.clearcoatRoughnessMap,Vt=ht&&!!S.iridescenceMap,te=ht&&!!S.iridescenceThicknessMap,ae=ct&&!!S.sheenColorMap,$t=ct&&!!S.sheenRoughnessMap,xe=!!S.specularMap,le=!!S.specularColorMap,de=!!S.specularIntensityMap,Q=Nt&&!!S.transmissionMap,Wt=Nt&&!!S.thicknessMap,ut=!!S.gradientMap,wt=!!S.alphaMap,Yt=S.alphaTest>0,Ht=!!S.alphaHash,ee=!!S.extensions;let Ee=Ci;S.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Ee=i.toneMapping);const Xe={shaderID:at,shaderType:S.type,shaderName:S.name,vertexShader:xt,fragmentShader:K,defines:S.defines,customVertexShaderID:et,customFragmentShaderID:ot,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:l,batching:pt,batchingColor:pt&&U._colorsTexture!==null,instancing:At,instancingColor:At&&U.instanceColor!==null,instancingMorph:At&&U.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:rt===null?i.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Ys,alphaToCoverage:!!S.alphaToCoverage,map:Ut,matcap:q,envMap:nt,envMapMode:nt&&V.mapping,envMapCubeUVHeight:Y,aoMap:L,lightMap:Et,bumpMap:ft,normalMap:zt,displacementMap:p&&yt,emissiveMap:Gt,normalMapObjectSpace:zt&&S.normalMapType===bu,normalMapTangentSpace:zt&&S.normalMapType===Qh,metalnessMap:Pt,roughnessMap:D,anisotropy:P,anisotropyMap:Mt,clearcoat:j,clearcoatMap:kt,clearcoatNormalMap:re,clearcoatRoughnessMap:Ct,dispersion:st,iridescence:ht,iridescenceMap:Vt,iridescenceThicknessMap:te,sheen:ct,sheenColorMap:ae,sheenRoughnessMap:$t,specularMap:xe,specularColorMap:le,specularIntensityMap:de,transmission:Nt,transmissionMap:Q,thicknessMap:Wt,gradientMap:ut,opaque:S.transparent===!1&&S.blending===Ds&&S.alphaToCoverage===!1,alphaMap:wt,alphaTest:Yt,alphaHash:Ht,combine:S.combine,mapUv:Ut&&x(S.map.channel),aoMapUv:L&&x(S.aoMap.channel),lightMapUv:Et&&x(S.lightMap.channel),bumpMapUv:ft&&x(S.bumpMap.channel),normalMapUv:zt&&x(S.normalMap.channel),displacementMapUv:yt&&x(S.displacementMap.channel),emissiveMapUv:Gt&&x(S.emissiveMap.channel),metalnessMapUv:Pt&&x(S.metalnessMap.channel),roughnessMapUv:D&&x(S.roughnessMap.channel),anisotropyMapUv:Mt&&x(S.anisotropyMap.channel),clearcoatMapUv:kt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:re&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ct&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Vt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:te&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:$t&&x(S.sheenRoughnessMap.channel),specularMapUv:xe&&x(S.specularMap.channel),specularColorMapUv:le&&x(S.specularColorMap.channel),specularIntensityMapUv:de&&x(S.specularIntensityMap.channel),transmissionMapUv:Q&&x(S.transmissionMap.channel),thicknessMapUv:Wt&&x(S.thicknessMap.channel),alphaMapUv:wt&&x(S.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(zt||P),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!O.attributes.uv&&(Ut||wt),fog:!!z,useFog:S.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:vt,skinning:U.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:St,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ee,decodeVideoTexture:Ut&&S.map.isVideoTexture===!0&&Ae.getTransfer(S.map.colorSpace)===De,decodeVideoTextureEmissive:Gt&&S.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(S.emissiveMap.colorSpace)===De,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===_e,flipSided:S.side===en,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ee&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&S.extensions.multiDraw===!0||pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Xe.vertexUv1s=h.has(1),Xe.vertexUv2s=h.has(2),Xe.vertexUv3s=h.has(3),h.clear(),Xe}function f(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const E in S.defines)y.push(E),y.push(S.defines[E]);return S.isRawShaderMaterial===!1&&(v(y,S),_(y,S),y.push(i.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function v(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function _(S,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),S.push(a.mask)}function w(S){const y=g[S.type];let E;if(y){const I=qn[y];E=mf.clone(I.uniforms)}else E=S.uniforms;return E}function T(S,y){let E;for(let I=0,U=d.length;I<U;I++){const z=d[I];if(z.cacheKey===y){E=z,++E.usedTimes;break}}return E===void 0&&(E=new Cg(i,y,S,o),d.push(E)),E}function b(S){if(--S.usedTimes===0){const y=d.indexOf(S);d[y]=d[d.length-1],d.pop(),S.destroy()}}function A(S){c.remove(S)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:w,acquireProgram:T,releaseProgram:b,releaseShaderCache:A,programs:d,dispose:C}}function Lg(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function Dg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ql(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function th(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(u,p,l,g,x,m){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:p,material:l,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=f):(f.id=u.id,f.object=u,f.geometry=p,f.material=l,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=x,f.group=m),t++,f}function a(u,p,l,g,x,m){const f=r(u,p,l,g,x,m);l.transmission>0?n.push(f):l.transparent===!0?s.push(f):e.push(f)}function c(u,p,l,g,x,m){const f=r(u,p,l,g,x,m);l.transmission>0?n.unshift(f):l.transparent===!0?s.unshift(f):e.unshift(f)}function h(u,p){e.length>1&&e.sort(u||Dg),n.length>1&&n.sort(p||Ql),s.length>1&&s.sort(p||Ql)}function d(){for(let u=t,p=i.length;u<p;u++){const l=i[u];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:d,sort:h}}function Ug(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new th,i.set(n,[r])):s>=o.length?(r=new th,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ng(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new W,color:new he};break;case"SpotLight":e={position:new W,direction:new W,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new he,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new he,groundColor:new he};break;case"RectAreaLight":e={color:new he,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function Og(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Fg=0;function Bg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function kg(i){const t=new Ng,e=Og(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new W);const s=new W,o=new Ie,r=new Ie;function a(h){let d=0,u=0,p=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let l=0,g=0,x=0,m=0,f=0,v=0,_=0,w=0,T=0,b=0,A=0;h.sort(Bg);for(let S=0,y=h.length;S<y;S++){const E=h[S],I=E.color,U=E.intensity,z=E.distance,O=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)d+=I.r*U,u+=I.g*U,p+=I.b*U;else if(E.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(E.sh.coefficients[F],U);A++}else if(E.isDirectionalLight){const F=t.get(E);if(F.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const V=E.shadow,Y=e.get(E);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,n.directionalShadow[l]=Y,n.directionalShadowMap[l]=O,n.directionalShadowMatrix[l]=E.shadow.matrix,v++}n.directional[l]=F,l++}else if(E.isSpotLight){const F=t.get(E);F.position.setFromMatrixPosition(E.matrixWorld),F.color.copy(I).multiplyScalar(U),F.distance=z,F.coneCos=Math.cos(E.angle),F.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),F.decay=E.decay,n.spot[x]=F;const V=E.shadow;if(E.map&&(n.spotLightMap[T]=E.map,T++,V.updateMatrices(E),E.castShadow&&b++),n.spotLightMatrix[x]=V.matrix,E.castShadow){const Y=e.get(E);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,n.spotShadow[x]=Y,n.spotShadowMap[x]=O,w++}x++}else if(E.isRectAreaLight){const F=t.get(E);F.color.copy(I).multiplyScalar(U),F.halfWidth.set(E.width*.5,0,0),F.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=F,m++}else if(E.isPointLight){const F=t.get(E);if(F.color.copy(E.color).multiplyScalar(E.intensity),F.distance=E.distance,F.decay=E.decay,E.castShadow){const V=E.shadow,Y=e.get(E);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,Y.shadowCameraNear=V.camera.near,Y.shadowCameraFar=V.camera.far,n.pointShadow[g]=Y,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=E.shadow.matrix,_++}n.point[g]=F,g++}else if(E.isHemisphereLight){const F=t.get(E);F.skyColor.copy(E.color).multiplyScalar(U),F.groundColor.copy(E.groundColor).multiplyScalar(U),n.hemi[f]=F,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Kt.LTC_FLOAT_1,n.rectAreaLTC2=Kt.LTC_FLOAT_2):(n.rectAreaLTC1=Kt.LTC_HALF_1,n.rectAreaLTC2=Kt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=p;const C=n.hash;(C.directionalLength!==l||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==f||C.numDirectionalShadows!==v||C.numPointShadows!==_||C.numSpotShadows!==w||C.numSpotMaps!==T||C.numLightProbes!==A)&&(n.directional.length=l,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=w+T-b,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=A,C.directionalLength=l,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=f,C.numDirectionalShadows=v,C.numPointShadows=_,C.numSpotShadows=w,C.numSpotMaps=T,C.numLightProbes=A,n.version=Fg++)}function c(h,d){let u=0,p=0,l=0,g=0,x=0;const m=d.matrixWorldInverse;for(let f=0,v=h.length;f<v;f++){const _=h[f];if(_.isDirectionalLight){const w=n.directional[u];w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),u++}else if(_.isSpotLight){const w=n.spot[l];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),l++}else if(_.isRectAreaLight){const w=n.rectArea[g];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(m),r.identity(),o.copy(_.matrixWorld),o.premultiply(m),r.extractRotation(o),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(r),w.halfHeight.applyMatrix4(r),g++}else if(_.isPointLight){const w=n.point[p];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(m),p++}else if(_.isHemisphereLight){const w=n.hemi[x];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function eh(i){const t=new kg(i),e=[],n=[];function s(d){h.camera=d,e.length=0,n.length=0}function o(d){e.push(d)}function r(d){n.push(d)}function a(){t.setup(e)}function c(d){t.setupView(e,d)}const h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function Hg(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new eh(i),t.set(s,[a])):o>=r.length?(a=new eh(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class Gg extends Ks{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=yu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Vg extends Ks{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Wg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xg=`uniform sampler2D shadow_pass;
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
}`;function Zg(i,t,e){let n=new kc;const s=new mt,o=new mt,r=new Ne,a=new Gg({depthPacking:Su}),c=new Vg,h={},d=e.maxTextureSize,u={[Di]:en,[en]:Di,[_e]:_e},p=new xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:Wg,fragmentShader:Xg}),l=p.clone();l.defines.HORIZONTAL_PASS=1;const g=new Re;g.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new M(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bh;let f=this.type;this.render=function(b,A,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const S=i.getRenderTarget(),y=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Ai),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const U=f!==hi&&this.type===hi,z=f===hi&&this.type!==hi;for(let O=0,F=b.length;O<F;O++){const V=b[O],Y=V.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);const at=Y.getFrameExtents();if(s.multiply(at),o.copy(Y.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(o.x=Math.floor(d/at.x),s.x=o.x*at.x,Y.mapSize.x=o.x),s.y>d&&(o.y=Math.floor(d/at.y),s.y=o.y*at.y,Y.mapSize.y=o.y)),Y.map===null||U===!0||z===!0){const _t=this.type!==hi?{minFilter:Rn,magFilter:Rn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new is(s.x,s.y,_t),Y.map.texture.name=V.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();const it=Y.getViewportCount();for(let _t=0;_t<it;_t++){const St=Y.getViewport(_t);r.set(o.x*St.x,o.y*St.y,o.x*St.z,o.y*St.w),I.viewport(r),Y.updateMatrices(V,_t),n=Y.getFrustum(),w(A,C,Y.camera,V,this.type)}Y.isPointLightShadow!==!0&&this.type===hi&&v(Y,C),Y.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(S,y,E)};function v(b,A){const C=t.update(x);p.defines.VSM_SAMPLES!==b.blurSamples&&(p.defines.VSM_SAMPLES=b.blurSamples,l.defines.VSM_SAMPLES=b.blurSamples,p.needsUpdate=!0,l.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new is(s.x,s.y)),p.uniforms.shadow_pass.value=b.map.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(A,null,C,p,x,null),l.uniforms.shadow_pass.value=b.mapPass.texture,l.uniforms.resolution.value=b.mapSize,l.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(A,null,C,l,x,null)}function _(b,A,C,S){let y=null;const E=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(E!==void 0)y=E;else if(y=C.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const I=y.uuid,U=A.uuid;let z=h[I];z===void 0&&(z={},h[I]=z);let O=z[U];O===void 0&&(O=y.clone(),z[U]=O,A.addEventListener("dispose",T)),y=O}if(y.visible=A.visible,y.wireframe=A.wireframe,S===hi?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:u[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const I=i.properties.get(y);I.light=C}return y}function w(b,A,C,S,y){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&y===hi)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);const U=t.update(b),z=b.material;if(Array.isArray(z)){const O=U.groups;for(let F=0,V=O.length;F<V;F++){const Y=O[F],at=z[Y.materialIndex];if(at&&at.visible){const it=_(b,at,S,y);b.onBeforeShadow(i,b,A,C,U,it,Y),i.renderBufferDirect(C,null,U,it,b,Y),b.onAfterShadow(i,b,A,C,U,it,Y)}}}else if(z.visible){const O=_(b,z,S,y);b.onBeforeShadow(i,b,A,C,U,O,null),i.renderBufferDirect(C,null,U,O,b,null),b.onAfterShadow(i,b,A,C,U,O,null)}}const I=b.children;for(let U=0,z=I.length;U<z;U++)w(I[U],A,C,S,y)}function T(b){b.target.removeEventListener("dispose",T);for(const C in h){const S=h[C],y=b.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const Yg={[Ua]:Na,[Oa]:ka,[Fa]:Ha,[ks]:Ba,[Na]:Ua,[ka]:Oa,[Ha]:Fa,[Ba]:ks};function qg(i,t){function e(){let Q=!1;const Wt=new Ne;let ut=null;const wt=new Ne(0,0,0,0);return{setMask:function(Yt){ut!==Yt&&!Q&&(i.colorMask(Yt,Yt,Yt,Yt),ut=Yt)},setLocked:function(Yt){Q=Yt},setClear:function(Yt,Ht,ee,Ee,Xe){Xe===!0&&(Yt*=Ee,Ht*=Ee,ee*=Ee),Wt.set(Yt,Ht,ee,Ee),wt.equals(Wt)===!1&&(i.clearColor(Yt,Ht,ee,Ee),wt.copy(Wt))},reset:function(){Q=!1,ut=null,wt.set(-1,0,0,0)}}}function n(){let Q=!1,Wt=!1,ut=null,wt=null,Yt=null;return{setReversed:function(Ht){if(Wt!==Ht){const ee=t.get("EXT_clip_control");Wt?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT);const Ee=Yt;Yt=null,this.setClear(Ee)}Wt=Ht},getReversed:function(){return Wt},setTest:function(Ht){Ht?rt(i.DEPTH_TEST):vt(i.DEPTH_TEST)},setMask:function(Ht){ut!==Ht&&!Q&&(i.depthMask(Ht),ut=Ht)},setFunc:function(Ht){if(Wt&&(Ht=Yg[Ht]),wt!==Ht){switch(Ht){case Ua:i.depthFunc(i.NEVER);break;case Na:i.depthFunc(i.ALWAYS);break;case Oa:i.depthFunc(i.LESS);break;case ks:i.depthFunc(i.LEQUAL);break;case Fa:i.depthFunc(i.EQUAL);break;case Ba:i.depthFunc(i.GEQUAL);break;case ka:i.depthFunc(i.GREATER);break;case Ha:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}wt=Ht}},setLocked:function(Ht){Q=Ht},setClear:function(Ht){Yt!==Ht&&(Wt&&(Ht=1-Ht),i.clearDepth(Ht),Yt=Ht)},reset:function(){Q=!1,ut=null,wt=null,Yt=null,Wt=!1}}}function s(){let Q=!1,Wt=null,ut=null,wt=null,Yt=null,Ht=null,ee=null,Ee=null,Xe=null;return{setTest:function(Se){Q||(Se?rt(i.STENCIL_TEST):vt(i.STENCIL_TEST))},setMask:function(Se){Wt!==Se&&!Q&&(i.stencilMask(Se),Wt=Se)},setFunc:function(Se,rn,hn){(ut!==Se||wt!==rn||Yt!==hn)&&(i.stencilFunc(Se,rn,hn),ut=Se,wt=rn,Yt=hn)},setOp:function(Se,rn,hn){(Ht!==Se||ee!==rn||Ee!==hn)&&(i.stencilOp(Se,rn,hn),Ht=Se,ee=rn,Ee=hn)},setLocked:function(Se){Q=Se},setClear:function(Se){Xe!==Se&&(i.clearStencil(Se),Xe=Se)},reset:function(){Q=!1,Wt=null,ut=null,wt=null,Yt=null,Ht=null,ee=null,Ee=null,Xe=null}}}const o=new e,r=new n,a=new s,c=new WeakMap,h=new WeakMap;let d={},u={},p=new WeakMap,l=[],g=null,x=!1,m=null,f=null,v=null,_=null,w=null,T=null,b=null,A=new he(0,0,0),C=0,S=!1,y=null,E=null,I=null,U=null,z=null;const O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,V=0;const Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(Y)[1]),F=V>=1):Y.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),F=V>=2);let at=null,it={};const _t=i.getParameter(i.SCISSOR_BOX),St=i.getParameter(i.VIEWPORT),xt=new Ne().fromArray(_t),K=new Ne().fromArray(St);function et(Q,Wt,ut,wt){const Yt=new Uint8Array(4),Ht=i.createTexture();i.bindTexture(Q,Ht),i.texParameteri(Q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ee=0;ee<ut;ee++)Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?i.texImage3D(Wt,0,i.RGBA,1,1,wt,0,i.RGBA,i.UNSIGNED_BYTE,Yt):i.texImage2D(Wt+ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Yt);return Ht}const ot={};ot[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),ot[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ot[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),rt(i.DEPTH_TEST),r.setFunc(ks),ft(!1),zt(sl),rt(i.CULL_FACE),L(Ai);function rt(Q){d[Q]!==!0&&(i.enable(Q),d[Q]=!0)}function vt(Q){d[Q]!==!1&&(i.disable(Q),d[Q]=!1)}function At(Q,Wt){return u[Q]!==Wt?(i.bindFramebuffer(Q,Wt),u[Q]=Wt,Q===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Wt),Q===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Wt),!0):!1}function pt(Q,Wt){let ut=l,wt=!1;if(Q){ut=p.get(Wt),ut===void 0&&(ut=[],p.set(Wt,ut));const Yt=Q.textures;if(ut.length!==Yt.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let Ht=0,ee=Yt.length;Ht<ee;Ht++)ut[Ht]=i.COLOR_ATTACHMENT0+Ht;ut.length=Yt.length,wt=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,wt=!0);wt&&i.drawBuffers(ut)}function Ut(Q){return g!==Q?(i.useProgram(Q),g=Q,!0):!1}const q={[$i]:i.FUNC_ADD,[$d]:i.FUNC_SUBTRACT,[jd]:i.FUNC_REVERSE_SUBTRACT};q[Jd]=i.MIN,q[Qd]=i.MAX;const nt={[tu]:i.ZERO,[eu]:i.ONE,[nu]:i.SRC_COLOR,[La]:i.SRC_ALPHA,[cu]:i.SRC_ALPHA_SATURATE,[ru]:i.DST_COLOR,[su]:i.DST_ALPHA,[iu]:i.ONE_MINUS_SRC_COLOR,[Da]:i.ONE_MINUS_SRC_ALPHA,[au]:i.ONE_MINUS_DST_COLOR,[ou]:i.ONE_MINUS_DST_ALPHA,[lu]:i.CONSTANT_COLOR,[hu]:i.ONE_MINUS_CONSTANT_COLOR,[du]:i.CONSTANT_ALPHA,[uu]:i.ONE_MINUS_CONSTANT_ALPHA};function L(Q,Wt,ut,wt,Yt,Ht,ee,Ee,Xe,Se){if(Q===Ai){x===!0&&(vt(i.BLEND),x=!1);return}if(x===!1&&(rt(i.BLEND),x=!0),Q!==Kd){if(Q!==m||Se!==S){if((f!==$i||w!==$i)&&(i.blendEquation(i.FUNC_ADD),f=$i,w=$i),Se)switch(Q){case Ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ol:i.blendFunc(i.ONE,i.ONE);break;case rl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case al:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}else switch(Q){case Ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ol:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case rl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case al:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}v=null,_=null,T=null,b=null,A.set(0,0,0),C=0,m=Q,S=Se}return}Yt=Yt||Wt,Ht=Ht||ut,ee=ee||wt,(Wt!==f||Yt!==w)&&(i.blendEquationSeparate(q[Wt],q[Yt]),f=Wt,w=Yt),(ut!==v||wt!==_||Ht!==T||ee!==b)&&(i.blendFuncSeparate(nt[ut],nt[wt],nt[Ht],nt[ee]),v=ut,_=wt,T=Ht,b=ee),(Ee.equals(A)===!1||Xe!==C)&&(i.blendColor(Ee.r,Ee.g,Ee.b,Xe),A.copy(Ee),C=Xe),m=Q,S=!1}function Et(Q,Wt){Q.side===_e?vt(i.CULL_FACE):rt(i.CULL_FACE);let ut=Q.side===en;Wt&&(ut=!ut),ft(ut),Q.blending===Ds&&Q.transparent===!1?L(Ai):L(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),r.setFunc(Q.depthFunc),r.setTest(Q.depthTest),r.setMask(Q.depthWrite),o.setMask(Q.colorWrite);const wt=Q.stencilWrite;a.setTest(wt),wt&&(a.setMask(Q.stencilWriteMask),a.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),a.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),Gt(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ft(Q){y!==Q&&(Q?i.frontFace(i.CW):i.frontFace(i.CCW),y=Q)}function zt(Q){Q!==Yd?(rt(i.CULL_FACE),Q!==E&&(Q===sl?i.cullFace(i.BACK):Q===qd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):vt(i.CULL_FACE),E=Q}function yt(Q){Q!==I&&(F&&i.lineWidth(Q),I=Q)}function Gt(Q,Wt,ut){Q?(rt(i.POLYGON_OFFSET_FILL),(U!==Wt||z!==ut)&&(i.polygonOffset(Wt,ut),U=Wt,z=ut)):vt(i.POLYGON_OFFSET_FILL)}function Pt(Q){Q?rt(i.SCISSOR_TEST):vt(i.SCISSOR_TEST)}function D(Q){Q===void 0&&(Q=i.TEXTURE0+O-1),at!==Q&&(i.activeTexture(Q),at=Q)}function P(Q,Wt,ut){ut===void 0&&(at===null?ut=i.TEXTURE0+O-1:ut=at);let wt=it[ut];wt===void 0&&(wt={type:void 0,texture:void 0},it[ut]=wt),(wt.type!==Q||wt.texture!==Wt)&&(at!==ut&&(i.activeTexture(ut),at=ut),i.bindTexture(Q,Wt||ot[Q]),wt.type=Q,wt.texture=Wt)}function j(){const Q=it[at];Q!==void 0&&Q.type!==void 0&&(i.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function st(){try{i.compressedTexImage2D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ht(){try{i.compressedTexImage3D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ct(){try{i.texSubImage2D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Nt(){try{i.texSubImage3D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Mt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function kt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function re(){try{i.texStorage2D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Ct(){try{i.texStorage3D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Vt(){try{i.texImage2D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function te(){try{i.texImage3D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ae(Q){xt.equals(Q)===!1&&(i.scissor(Q.x,Q.y,Q.z,Q.w),xt.copy(Q))}function $t(Q){K.equals(Q)===!1&&(i.viewport(Q.x,Q.y,Q.z,Q.w),K.copy(Q))}function xe(Q,Wt){let ut=h.get(Wt);ut===void 0&&(ut=new WeakMap,h.set(Wt,ut));let wt=ut.get(Q);wt===void 0&&(wt=i.getUniformBlockIndex(Wt,Q.name),ut.set(Q,wt))}function le(Q,Wt){const wt=h.get(Wt).get(Q);c.get(Wt)!==wt&&(i.uniformBlockBinding(Wt,wt,Q.__bindingPointIndex),c.set(Wt,wt))}function de(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},at=null,it={},u={},p=new WeakMap,l=[],g=null,x=!1,m=null,f=null,v=null,_=null,w=null,T=null,b=null,A=new he(0,0,0),C=0,S=!1,y=null,E=null,I=null,U=null,z=null,xt.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:rt,disable:vt,bindFramebuffer:At,drawBuffers:pt,useProgram:Ut,setBlending:L,setMaterial:Et,setFlipSided:ft,setCullFace:zt,setLineWidth:yt,setPolygonOffset:Gt,setScissorTest:Pt,activeTexture:D,bindTexture:P,unbindTexture:j,compressedTexImage2D:st,compressedTexImage3D:ht,texImage2D:Vt,texImage3D:te,updateUBOMapping:xe,uniformBlockBinding:le,texStorage2D:re,texStorage3D:Ct,texSubImage2D:ct,texSubImage3D:Nt,compressedTexSubImage2D:Mt,compressedTexSubImage3D:kt,scissor:ae,viewport:$t,reset:de}}function nh(i,t,e,n){const s=Kg(n);switch(e){case Yh:return i*t;case Kh:return i*t;case $h:return i*t*2;case Dc:return i*t/s.components*s.byteLength;case Uc:return i*t/s.components*s.byteLength;case jh:return i*t*2/s.components*s.byteLength;case Nc:return i*t*2/s.components*s.byteLength;case qh:return i*t*3/s.components*s.byteLength;case Xn:return i*t*4/s.components*s.byteLength;case Oc:return i*t*4/s.components*s.byteLength;case wr:case _r:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Mr:case yr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Za:case qa:return Math.max(i,16)*Math.max(t,8)/4;case Xa:case Ya:return Math.max(i,8)*Math.max(t,8)/2;case Ka:case $a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case tc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ec:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case nc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ic:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case sc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case oc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case rc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ac:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case cc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case lc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case hc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case dc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Sr:case uc:case fc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Jh:case pc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case mc:case gc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Kg(i){switch(i){case gi:case Wh:return{byteLength:1,components:1};case yo:case Xh:case Io:return{byteLength:2,components:1};case Ic:case Lc:return{byteLength:2,components:4};case ns:case zc:case jn:return{byteLength:4,components:1};case Zh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function $g(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new mt,d=new WeakMap;let u;const p=new WeakMap;let l=!1;try{l=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,P){return l?new OffscreenCanvas(D,P):bo("canvas")}function x(D,P,j){let st=1;const ht=Pt(D);if((ht.width>j||ht.height>j)&&(st=j/Math.max(ht.width,ht.height)),st<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const ct=Math.floor(st*ht.width),Nt=Math.floor(st*ht.height);u===void 0&&(u=g(ct,Nt));const Mt=P?g(ct,Nt):u;return Mt.width=ct,Mt.height=Nt,Mt.getContext("2d").drawImage(D,0,0,ct,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+ct+"x"+Nt+")."),Mt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),D;return D}function m(D){return D.generateMipmaps}function f(D){i.generateMipmap(D)}function v(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(D,P,j,st,ht=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ct=P;if(P===i.RED&&(j===i.FLOAT&&(ct=i.R32F),j===i.HALF_FLOAT&&(ct=i.R16F),j===i.UNSIGNED_BYTE&&(ct=i.R8)),P===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(ct=i.R8UI),j===i.UNSIGNED_SHORT&&(ct=i.R16UI),j===i.UNSIGNED_INT&&(ct=i.R32UI),j===i.BYTE&&(ct=i.R8I),j===i.SHORT&&(ct=i.R16I),j===i.INT&&(ct=i.R32I)),P===i.RG&&(j===i.FLOAT&&(ct=i.RG32F),j===i.HALF_FLOAT&&(ct=i.RG16F),j===i.UNSIGNED_BYTE&&(ct=i.RG8)),P===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(ct=i.RG8UI),j===i.UNSIGNED_SHORT&&(ct=i.RG16UI),j===i.UNSIGNED_INT&&(ct=i.RG32UI),j===i.BYTE&&(ct=i.RG8I),j===i.SHORT&&(ct=i.RG16I),j===i.INT&&(ct=i.RG32I)),P===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(ct=i.RGB8UI),j===i.UNSIGNED_SHORT&&(ct=i.RGB16UI),j===i.UNSIGNED_INT&&(ct=i.RGB32UI),j===i.BYTE&&(ct=i.RGB8I),j===i.SHORT&&(ct=i.RGB16I),j===i.INT&&(ct=i.RGB32I)),P===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(ct=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(ct=i.RGBA16UI),j===i.UNSIGNED_INT&&(ct=i.RGBA32UI),j===i.BYTE&&(ct=i.RGBA8I),j===i.SHORT&&(ct=i.RGBA16I),j===i.INT&&(ct=i.RGBA32I)),P===i.RGB&&j===i.UNSIGNED_INT_5_9_9_9_REV&&(ct=i.RGB9_E5),P===i.RGBA){const Nt=ht?Lr:Ae.getTransfer(st);j===i.FLOAT&&(ct=i.RGBA32F),j===i.HALF_FLOAT&&(ct=i.RGBA16F),j===i.UNSIGNED_BYTE&&(ct=Nt===De?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT_4_4_4_4&&(ct=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(ct=i.RGB5_A1)}return(ct===i.R16F||ct===i.R32F||ct===i.RG16F||ct===i.RG32F||ct===i.RGBA16F||ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function w(D,P){let j;return D?P===null||P===ns||P===Vs?j=i.DEPTH24_STENCIL8:P===jn?j=i.DEPTH32F_STENCIL8:P===yo&&(j=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===ns||P===Vs?j=i.DEPTH_COMPONENT24:P===jn?j=i.DEPTH_COMPONENT32F:P===yo&&(j=i.DEPTH_COMPONENT16),j}function T(D,P){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==Rn&&D.minFilter!==$n?Math.log2(Math.max(P.width,P.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?P.mipmaps.length:1}function b(D){const P=D.target;P.removeEventListener("dispose",b),C(P),P.isVideoTexture&&d.delete(P)}function A(D){const P=D.target;P.removeEventListener("dispose",A),y(P)}function C(D){const P=n.get(D);if(P.__webglInit===void 0)return;const j=D.source,st=p.get(j);if(st){const ht=st[P.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&S(D),Object.keys(st).length===0&&p.delete(j)}n.remove(D)}function S(D){const P=n.get(D);i.deleteTexture(P.__webglTexture);const j=D.source,st=p.get(j);delete st[P.__cacheKey],r.memory.textures--}function y(D){const P=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(P.__webglFramebuffer[st]))for(let ht=0;ht<P.__webglFramebuffer[st].length;ht++)i.deleteFramebuffer(P.__webglFramebuffer[st][ht]);else i.deleteFramebuffer(P.__webglFramebuffer[st]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[st])}else{if(Array.isArray(P.__webglFramebuffer))for(let st=0;st<P.__webglFramebuffer.length;st++)i.deleteFramebuffer(P.__webglFramebuffer[st]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let st=0;st<P.__webglColorRenderbuffer.length;st++)P.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[st]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}const j=D.textures;for(let st=0,ht=j.length;st<ht;st++){const ct=n.get(j[st]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),r.memory.textures--),n.remove(j[st])}n.remove(D)}let E=0;function I(){E=0}function U(){const D=E;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),E+=1,D}function z(D){const P=[];return P.push(D.wrapS),P.push(D.wrapT),P.push(D.wrapR||0),P.push(D.magFilter),P.push(D.minFilter),P.push(D.anisotropy),P.push(D.internalFormat),P.push(D.format),P.push(D.type),P.push(D.generateMipmaps),P.push(D.premultiplyAlpha),P.push(D.flipY),P.push(D.unpackAlignment),P.push(D.colorSpace),P.join()}function O(D,P){const j=n.get(D);if(D.isVideoTexture&&yt(D),D.isRenderTargetTexture===!1&&D.version>0&&j.__version!==D.version){const st=D.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(j,D,P);return}}e.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+P)}function F(D,P){const j=n.get(D);if(D.version>0&&j.__version!==D.version){K(j,D,P);return}e.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+P)}function V(D,P){const j=n.get(D);if(D.version>0&&j.__version!==D.version){K(j,D,P);return}e.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+P)}function Y(D,P){const j=n.get(D);if(D.version>0&&j.__version!==D.version){et(j,D,P);return}e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+P)}const at={[$e]:i.REPEAT,[Ti]:i.CLAMP_TO_EDGE,[Wa]:i.MIRRORED_REPEAT},it={[Rn]:i.NEAREST,[Mu]:i.NEAREST_MIPMAP_NEAREST,[Oo]:i.NEAREST_MIPMAP_LINEAR,[$n]:i.LINEAR,[Gr]:i.LINEAR_MIPMAP_NEAREST,[Ji]:i.LINEAR_MIPMAP_LINEAR},_t={[Eu]:i.NEVER,[zu]:i.ALWAYS,[Tu]:i.LESS,[td]:i.LEQUAL,[Au]:i.EQUAL,[Pu]:i.GEQUAL,[Cu]:i.GREATER,[Ru]:i.NOTEQUAL};function St(D,P){if(P.type===jn&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===$n||P.magFilter===Gr||P.magFilter===Oo||P.magFilter===Ji||P.minFilter===$n||P.minFilter===Gr||P.minFilter===Oo||P.minFilter===Ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,at[P.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,at[P.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,at[P.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,it[P.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,it[P.minFilter]),P.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,_t[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Rn||P.minFilter!==Oo&&P.minFilter!==Ji||P.type===jn&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){const j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function xt(D,P){let j=!1;D.__webglInit===void 0&&(D.__webglInit=!0,P.addEventListener("dispose",b));const st=P.source;let ht=p.get(st);ht===void 0&&(ht={},p.set(st,ht));const ct=z(P);if(ct!==D.__cacheKey){ht[ct]===void 0&&(ht[ct]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,j=!0),ht[ct].usedTimes++;const Nt=ht[D.__cacheKey];Nt!==void 0&&(ht[D.__cacheKey].usedTimes--,Nt.usedTimes===0&&S(P)),D.__cacheKey=ct,D.__webglTexture=ht[ct].texture}return j}function K(D,P,j){let st=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(st=i.TEXTURE_3D);const ht=xt(D,P),ct=P.source;e.bindTexture(st,D.__webglTexture,i.TEXTURE0+j);const Nt=n.get(ct);if(ct.version!==Nt.__version||ht===!0){e.activeTexture(i.TEXTURE0+j);const Mt=Ae.getPrimaries(Ae.workingColorSpace),kt=P.colorSpace===Ei?null:Ae.getPrimaries(P.colorSpace),re=P.colorSpace===Ei||Mt===kt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let Ct=x(P.image,!1,s.maxTextureSize);Ct=Gt(P,Ct);const Vt=o.convert(P.format,P.colorSpace),te=o.convert(P.type);let ae=_(P.internalFormat,Vt,te,P.colorSpace,P.isVideoTexture);St(st,P);let $t;const xe=P.mipmaps,le=P.isVideoTexture!==!0,de=Nt.__version===void 0||ht===!0,Q=ct.dataReady,Wt=T(P,Ct);if(P.isDepthTexture)ae=w(P.format===Ws,P.type),de&&(le?e.texStorage2D(i.TEXTURE_2D,1,ae,Ct.width,Ct.height):e.texImage2D(i.TEXTURE_2D,0,ae,Ct.width,Ct.height,0,Vt,te,null));else if(P.isDataTexture)if(xe.length>0){le&&de&&e.texStorage2D(i.TEXTURE_2D,Wt,ae,xe[0].width,xe[0].height);for(let ut=0,wt=xe.length;ut<wt;ut++)$t=xe[ut],le?Q&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,$t.width,$t.height,Vt,te,$t.data):e.texImage2D(i.TEXTURE_2D,ut,ae,$t.width,$t.height,0,Vt,te,$t.data);P.generateMipmaps=!1}else le?(de&&e.texStorage2D(i.TEXTURE_2D,Wt,ae,Ct.width,Ct.height),Q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct.width,Ct.height,Vt,te,Ct.data)):e.texImage2D(i.TEXTURE_2D,0,ae,Ct.width,Ct.height,0,Vt,te,Ct.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){le&&de&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,ae,xe[0].width,xe[0].height,Ct.depth);for(let ut=0,wt=xe.length;ut<wt;ut++)if($t=xe[ut],P.format!==Xn)if(Vt!==null)if(le){if(Q)if(P.layerUpdates.size>0){const Yt=nh($t.width,$t.height,P.format,P.type);for(const Ht of P.layerUpdates){const ee=$t.data.subarray(Ht*Yt/$t.data.BYTES_PER_ELEMENT,(Ht+1)*Yt/$t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,Ht,$t.width,$t.height,1,Vt,ee)}P.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,$t.width,$t.height,Ct.depth,Vt,$t.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,ae,$t.width,$t.height,Ct.depth,0,$t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Q&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,$t.width,$t.height,Ct.depth,Vt,te,$t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,ae,$t.width,$t.height,Ct.depth,0,Vt,te,$t.data)}else{le&&de&&e.texStorage2D(i.TEXTURE_2D,Wt,ae,xe[0].width,xe[0].height);for(let ut=0,wt=xe.length;ut<wt;ut++)$t=xe[ut],P.format!==Xn?Vt!==null?le?Q&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,$t.width,$t.height,Vt,$t.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,ae,$t.width,$t.height,0,$t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Q&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,$t.width,$t.height,Vt,te,$t.data):e.texImage2D(i.TEXTURE_2D,ut,ae,$t.width,$t.height,0,Vt,te,$t.data)}else if(P.isDataArrayTexture)if(le){if(de&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,ae,Ct.width,Ct.height,Ct.depth),Q)if(P.layerUpdates.size>0){const ut=nh(Ct.width,Ct.height,P.format,P.type);for(const wt of P.layerUpdates){const Yt=Ct.data.subarray(wt*ut/Ct.data.BYTES_PER_ELEMENT,(wt+1)*ut/Ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,wt,Ct.width,Ct.height,1,Vt,te,Yt)}P.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ct.width,Ct.height,Ct.depth,Vt,te,Ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ae,Ct.width,Ct.height,Ct.depth,0,Vt,te,Ct.data);else if(P.isData3DTexture)le?(de&&e.texStorage3D(i.TEXTURE_3D,Wt,ae,Ct.width,Ct.height,Ct.depth),Q&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ct.width,Ct.height,Ct.depth,Vt,te,Ct.data)):e.texImage3D(i.TEXTURE_3D,0,ae,Ct.width,Ct.height,Ct.depth,0,Vt,te,Ct.data);else if(P.isFramebufferTexture){if(de)if(le)e.texStorage2D(i.TEXTURE_2D,Wt,ae,Ct.width,Ct.height);else{let ut=Ct.width,wt=Ct.height;for(let Yt=0;Yt<Wt;Yt++)e.texImage2D(i.TEXTURE_2D,Yt,ae,ut,wt,0,Vt,te,null),ut>>=1,wt>>=1}}else if(xe.length>0){if(le&&de){const ut=Pt(xe[0]);e.texStorage2D(i.TEXTURE_2D,Wt,ae,ut.width,ut.height)}for(let ut=0,wt=xe.length;ut<wt;ut++)$t=xe[ut],le?Q&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Vt,te,$t):e.texImage2D(i.TEXTURE_2D,ut,ae,Vt,te,$t);P.generateMipmaps=!1}else if(le){if(de){const ut=Pt(Ct);e.texStorage2D(i.TEXTURE_2D,Wt,ae,ut.width,ut.height)}Q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Vt,te,Ct)}else e.texImage2D(i.TEXTURE_2D,0,ae,Vt,te,Ct);m(P)&&f(st),Nt.__version=ct.version,P.onUpdate&&P.onUpdate(P)}D.__version=P.version}function et(D,P,j){if(P.image.length!==6)return;const st=xt(D,P),ht=P.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+j);const ct=n.get(ht);if(ht.version!==ct.__version||st===!0){e.activeTexture(i.TEXTURE0+j);const Nt=Ae.getPrimaries(Ae.workingColorSpace),Mt=P.colorSpace===Ei?null:Ae.getPrimaries(P.colorSpace),kt=P.colorSpace===Ei||Nt===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);const re=P.isCompressedTexture||P.image[0].isCompressedTexture,Ct=P.image[0]&&P.image[0].isDataTexture,Vt=[];for(let wt=0;wt<6;wt++)!re&&!Ct?Vt[wt]=x(P.image[wt],!0,s.maxCubemapSize):Vt[wt]=Ct?P.image[wt].image:P.image[wt],Vt[wt]=Gt(P,Vt[wt]);const te=Vt[0],ae=o.convert(P.format,P.colorSpace),$t=o.convert(P.type),xe=_(P.internalFormat,ae,$t,P.colorSpace),le=P.isVideoTexture!==!0,de=ct.__version===void 0||st===!0,Q=ht.dataReady;let Wt=T(P,te);St(i.TEXTURE_CUBE_MAP,P);let ut;if(re){le&&de&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,xe,te.width,te.height);for(let wt=0;wt<6;wt++){ut=Vt[wt].mipmaps;for(let Yt=0;Yt<ut.length;Yt++){const Ht=ut[Yt];P.format!==Xn?ae!==null?le?Q&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Yt,0,0,Ht.width,Ht.height,ae,Ht.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Yt,xe,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):le?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Yt,0,0,Ht.width,Ht.height,ae,$t,Ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Yt,xe,Ht.width,Ht.height,0,ae,$t,Ht.data)}}}else{if(ut=P.mipmaps,le&&de){ut.length>0&&Wt++;const wt=Pt(Vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,xe,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(Ct){le?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,Vt[wt].width,Vt[wt].height,ae,$t,Vt[wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,xe,Vt[wt].width,Vt[wt].height,0,ae,$t,Vt[wt].data);for(let Yt=0;Yt<ut.length;Yt++){const ee=ut[Yt].image[wt].image;le?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Yt+1,0,0,ee.width,ee.height,ae,$t,ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Yt+1,xe,ee.width,ee.height,0,ae,$t,ee.data)}}else{le?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,ae,$t,Vt[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,xe,ae,$t,Vt[wt]);for(let Yt=0;Yt<ut.length;Yt++){const Ht=ut[Yt];le?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Yt+1,0,0,ae,$t,Ht.image[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Yt+1,xe,ae,$t,Ht.image[wt])}}}m(P)&&f(i.TEXTURE_CUBE_MAP),ct.__version=ht.version,P.onUpdate&&P.onUpdate(P)}D.__version=P.version}function ot(D,P,j,st,ht,ct){const Nt=o.convert(j.format,j.colorSpace),Mt=o.convert(j.type),kt=_(j.internalFormat,Nt,Mt,j.colorSpace),re=n.get(P),Ct=n.get(j);if(Ct.__renderTarget=P,!re.__hasExternalTextures){const Vt=Math.max(1,P.width>>ct),te=Math.max(1,P.height>>ct);ht===i.TEXTURE_3D||ht===i.TEXTURE_2D_ARRAY?e.texImage3D(ht,ct,kt,Vt,te,P.depth,0,Nt,Mt,null):e.texImage2D(ht,ct,kt,Vt,te,0,Nt,Mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),zt(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,ht,Ct.__webglTexture,0,ft(P)):(ht===i.TEXTURE_2D||ht>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,ht,Ct.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(D,P,j){if(i.bindRenderbuffer(i.RENDERBUFFER,D),P.depthBuffer){const st=P.depthTexture,ht=st&&st.isDepthTexture?st.type:null,ct=w(P.stencilBuffer,ht),Nt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=ft(P);zt(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt,ct,P.width,P.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,ct,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,ct,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Nt,i.RENDERBUFFER,D)}else{const st=P.textures;for(let ht=0;ht<st.length;ht++){const ct=st[ht],Nt=o.convert(ct.format,ct.colorSpace),Mt=o.convert(ct.type),kt=_(ct.internalFormat,Nt,Mt,ct.colorSpace),re=ft(P);j&&zt(P)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,re,kt,P.width,P.height):zt(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re,kt,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,kt,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function vt(D,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const st=n.get(P.depthTexture);st.__renderTarget=P,(!st.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),O(P.depthTexture,0);const ht=st.__webglTexture,ct=ft(P);if(P.depthTexture.format===Us)zt(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ht,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ht,0);else if(P.depthTexture.format===Ws)zt(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ht,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ht,0);else throw new Error("Unknown depthTexture format")}function At(D){const P=n.get(D),j=D.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==D.depthTexture){const st=D.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),st){const ht=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,st.removeEventListener("dispose",ht)};st.addEventListener("dispose",ht),P.__depthDisposeCallback=ht}P.__boundDepthTexture=st}if(D.depthTexture&&!P.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");vt(P.__webglFramebuffer,D)}else if(j){P.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[st]),P.__webglDepthbuffer[st]===void 0)P.__webglDepthbuffer[st]=i.createRenderbuffer(),rt(P.__webglDepthbuffer[st],D,!1);else{const ht=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=P.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,ct)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),rt(P.__webglDepthbuffer,D,!1);else{const st=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,ht)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(D,P,j){const st=n.get(D);P!==void 0&&ot(st.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&At(D)}function Ut(D){const P=D.texture,j=n.get(D),st=n.get(P);D.addEventListener("dispose",A);const ht=D.textures,ct=D.isWebGLCubeRenderTarget===!0,Nt=ht.length>1;if(Nt||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=P.version,r.memory.textures++),ct){j.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(P.mipmaps&&P.mipmaps.length>0){j.__webglFramebuffer[Mt]=[];for(let kt=0;kt<P.mipmaps.length;kt++)j.__webglFramebuffer[Mt][kt]=i.createFramebuffer()}else j.__webglFramebuffer[Mt]=i.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){j.__webglFramebuffer=[];for(let Mt=0;Mt<P.mipmaps.length;Mt++)j.__webglFramebuffer[Mt]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(Nt)for(let Mt=0,kt=ht.length;Mt<kt;Mt++){const re=n.get(ht[Mt]);re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture(),r.memory.textures++)}if(D.samples>0&&zt(D)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let Mt=0;Mt<ht.length;Mt++){const kt=ht[Mt];j.__webglColorRenderbuffer[Mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[Mt]);const re=o.convert(kt.format,kt.colorSpace),Ct=o.convert(kt.type),Vt=_(kt.internalFormat,re,Ct,kt.colorSpace,D.isXRRenderTarget===!0),te=ft(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,Vt,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,j.__webglColorRenderbuffer[Mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),rt(j.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),St(i.TEXTURE_CUBE_MAP,P);for(let Mt=0;Mt<6;Mt++)if(P.mipmaps&&P.mipmaps.length>0)for(let kt=0;kt<P.mipmaps.length;kt++)ot(j.__webglFramebuffer[Mt][kt],D,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,kt);else ot(j.__webglFramebuffer[Mt],D,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);m(P)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let Mt=0,kt=ht.length;Mt<kt;Mt++){const re=ht[Mt],Ct=n.get(re);e.bindTexture(i.TEXTURE_2D,Ct.__webglTexture),St(i.TEXTURE_2D,re),ot(j.__webglFramebuffer,D,re,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,0),m(re)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let Mt=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Mt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,st.__webglTexture),St(Mt,P),P.mipmaps&&P.mipmaps.length>0)for(let kt=0;kt<P.mipmaps.length;kt++)ot(j.__webglFramebuffer[kt],D,P,i.COLOR_ATTACHMENT0,Mt,kt);else ot(j.__webglFramebuffer,D,P,i.COLOR_ATTACHMENT0,Mt,0);m(P)&&f(Mt),e.unbindTexture()}D.depthBuffer&&At(D)}function q(D){const P=D.textures;for(let j=0,st=P.length;j<st;j++){const ht=P[j];if(m(ht)){const ct=v(D),Nt=n.get(ht).__webglTexture;e.bindTexture(ct,Nt),f(ct),e.unbindTexture()}}}const nt=[],L=[];function Et(D){if(D.samples>0){if(zt(D)===!1){const P=D.textures,j=D.width,st=D.height;let ht=i.COLOR_BUFFER_BIT;const ct=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=n.get(D),Mt=P.length>1;if(Mt)for(let kt=0;kt<P.length;kt++)e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let kt=0;kt<P.length;kt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ht|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ht|=i.STENCIL_BUFFER_BIT)),Mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[kt]);const re=n.get(P[kt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,re,0)}i.blitFramebuffer(0,0,j,st,0,0,j,st,ht,i.NEAREST),c===!0&&(nt.length=0,L.length=0,nt.push(i.COLOR_ATTACHMENT0+kt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(nt.push(ct),L.push(ct),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Mt)for(let kt=0;kt<P.length;kt++){e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[kt]);const re=n.get(P[kt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.TEXTURE_2D,re,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){const P=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function ft(D){return Math.min(s.maxSamples,D.samples)}function zt(D){const P=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function yt(D){const P=r.render.frame;d.get(D)!==P&&(d.set(D,P),D.update())}function Gt(D,P){const j=D.colorSpace,st=D.format,ht=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||j!==Ys&&j!==Ei&&(Ae.getTransfer(j)===De?(st!==Xn||ht!==gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),P}function Pt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(h.width=D.naturalWidth||D.width,h.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(h.width=D.displayWidth,h.height=D.displayHeight):(h.width=D.width,h.height=D.height),h}this.allocateTextureUnit=U,this.resetTextureUnits=I,this.setTexture2D=O,this.setTexture2DArray=F,this.setTexture3D=V,this.setTextureCube=Y,this.rebindTextures=pt,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=zt}function jg(i,t){function e(n,s=Ei){let o;const r=Ae.getTransfer(s);if(n===gi)return i.UNSIGNED_BYTE;if(n===Ic)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Lc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wh)return i.BYTE;if(n===Xh)return i.SHORT;if(n===yo)return i.UNSIGNED_SHORT;if(n===zc)return i.INT;if(n===ns)return i.UNSIGNED_INT;if(n===jn)return i.FLOAT;if(n===Io)return i.HALF_FLOAT;if(n===Yh)return i.ALPHA;if(n===qh)return i.RGB;if(n===Xn)return i.RGBA;if(n===Kh)return i.LUMINANCE;if(n===$h)return i.LUMINANCE_ALPHA;if(n===Us)return i.DEPTH_COMPONENT;if(n===Ws)return i.DEPTH_STENCIL;if(n===Dc)return i.RED;if(n===Uc)return i.RED_INTEGER;if(n===jh)return i.RG;if(n===Nc)return i.RG_INTEGER;if(n===Oc)return i.RGBA_INTEGER;if(n===wr||n===_r||n===Mr||n===yr)if(r===De)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===wr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_r)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===yr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===wr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_r)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===yr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xa||n===Za||n===Ya||n===qa)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Xa)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Za)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ya)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qa)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ka||n===$a||n===ja)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Ka||n===$a)return r===De?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===ja)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ja||n===Qa||n===tc||n===ec||n===nc||n===ic||n===sc||n===oc||n===rc||n===ac||n===cc||n===lc||n===hc||n===dc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Ja)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qa)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tc)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ec)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nc)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ic)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sc)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oc)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rc)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ac)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cc)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===lc)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hc)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dc)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sr||n===uc||n===fc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===Sr)return r===De?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===uc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jh||n===pc||n===mc||n===gc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Sr)return o.COMPRESSED_RED_RGTC1_EXT;if(n===pc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Jg extends Tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class jt extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Qg={type:"move"};class ma{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){r=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),f=this._getHandJoint(h,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const d=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],p=d.position.distanceTo(u.position),l=.02,g=.005;h.inputState.pinching&&p>l+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&p<=l-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),h!==null&&(h.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new jt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const tx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ex=`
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

}`;class nx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new un,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new xi({vertexShader:tx,fragmentShader:ex,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new M(new je(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ix extends qs{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",c=1,h=null,d=null,u=null,p=null,l=null,g=null;const x=new nx,m=e.getContextAttributes();let f=null,v=null;const _=[],w=[],T=new mt;let b=null;const A=new Tn;A.viewport=new Ne;const C=new Tn;C.viewport=new Ne;const S=[A,C],y=new Jg;let E=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let et=_[K];return et===void 0&&(et=new ma,_[K]=et),et.getTargetRaySpace()},this.getControllerGrip=function(K){let et=_[K];return et===void 0&&(et=new ma,_[K]=et),et.getGripSpace()},this.getHand=function(K){let et=_[K];return et===void 0&&(et=new ma,_[K]=et),et.getHandSpace()};function U(K){const et=w.indexOf(K.inputSource);if(et===-1)return;const ot=_[et];ot!==void 0&&(ot.update(K.inputSource,K.frame,h||r),ot.dispatchEvent({type:K.type,data:K.inputSource}))}function z(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",O);for(let K=0;K<_.length;K++){const et=w[K];et!==null&&(w[K]=null,_[K].disconnect(et))}E=null,I=null,x.reset(),t.setRenderTarget(f),l=null,p=null,u=null,s=null,v=null,xt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||r},this.setReferenceSpace=function(K){h=K},this.getBaseLayer=function(){return p!==null?p:l},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",z),s.addEventListener("inputsourceschange",O),m.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0){const et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};l=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:l}),t.setPixelRatio(1),t.setSize(l.framebufferWidth,l.framebufferHeight,!1),v=new is(l.framebufferWidth,l.framebufferHeight,{format:Xn,type:gi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let et=null,ot=null,rt=null;m.depth&&(rt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=m.stencil?Ws:Us,ot=m.stencil?Vs:ns);const vt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:o};u=new XRWebGLBinding(s,e),p=u.createProjectionLayer(vt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),v=new is(p.textureWidth,p.textureHeight,{format:Xn,type:gi,depthTexture:new fd(p.textureWidth,p.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),h=null,r=await s.requestReferenceSpace(a),xt.setContext(s),xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function O(K){for(let et=0;et<K.removed.length;et++){const ot=K.removed[et],rt=w.indexOf(ot);rt>=0&&(w[rt]=null,_[rt].disconnect(ot))}for(let et=0;et<K.added.length;et++){const ot=K.added[et];let rt=w.indexOf(ot);if(rt===-1){for(let At=0;At<_.length;At++)if(At>=w.length){w.push(ot),rt=At;break}else if(w[At]===null){w[At]=ot,rt=At;break}if(rt===-1)break}const vt=_[rt];vt&&vt.connect(ot)}}const F=new W,V=new W;function Y(K,et,ot){F.setFromMatrixPosition(et.matrixWorld),V.setFromMatrixPosition(ot.matrixWorld);const rt=F.distanceTo(V),vt=et.projectionMatrix.elements,At=ot.projectionMatrix.elements,pt=vt[14]/(vt[10]-1),Ut=vt[14]/(vt[10]+1),q=(vt[9]+1)/vt[5],nt=(vt[9]-1)/vt[5],L=(vt[8]-1)/vt[0],Et=(At[8]+1)/At[0],ft=pt*L,zt=pt*Et,yt=rt/(-L+Et),Gt=yt*-L;if(et.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Gt),K.translateZ(yt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),vt[10]===-1)K.projectionMatrix.copy(et.projectionMatrix),K.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const Pt=pt+yt,D=Ut+yt,P=ft-Gt,j=zt+(rt-Gt),st=q*Ut/D*Pt,ht=nt*Ut/D*Pt;K.projectionMatrix.makePerspective(P,j,st,ht,Pt,D),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function at(K,et){et===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(et.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let et=K.near,ot=K.far;x.texture!==null&&(x.depthNear>0&&(et=x.depthNear),x.depthFar>0&&(ot=x.depthFar)),y.near=C.near=A.near=et,y.far=C.far=A.far=ot,(E!==y.near||I!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),E=y.near,I=y.far),A.layers.mask=K.layers.mask|2,C.layers.mask=K.layers.mask|4,y.layers.mask=A.layers.mask|C.layers.mask;const rt=K.parent,vt=y.cameras;at(y,rt);for(let At=0;At<vt.length;At++)at(vt[At],rt);vt.length===2?Y(y,A,C):y.projectionMatrix.copy(A.projectionMatrix),it(K,y,rt)};function it(K,et,ot){ot===null?K.matrix.copy(et.matrixWorld):(K.matrix.copy(ot.matrixWorld),K.matrix.invert(),K.matrix.multiply(et.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(et.projectionMatrix),K.projectionMatrixInverse.copy(et.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=So*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(p===null&&l===null))return c},this.setFoveation=function(K){c=K,p!==null&&(p.fixedFoveation=K),l!==null&&l.fixedFoveation!==void 0&&(l.fixedFoveation=K)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let _t=null;function St(K,et){if(d=et.getViewerPose(h||r),g=et,d!==null){const ot=d.views;l!==null&&(t.setRenderTargetFramebuffer(v,l.framebuffer),t.setRenderTarget(v));let rt=!1;ot.length!==y.cameras.length&&(y.cameras.length=0,rt=!0);for(let At=0;At<ot.length;At++){const pt=ot[At];let Ut=null;if(l!==null)Ut=l.getViewport(pt);else{const nt=u.getViewSubImage(p,pt);Ut=nt.viewport,At===0&&(t.setRenderTargetTextures(v,nt.colorTexture,p.ignoreDepthValues?void 0:nt.depthStencilTexture),t.setRenderTarget(v))}let q=S[At];q===void 0&&(q=new Tn,q.layers.enable(At),q.viewport=new Ne,S[At]=q),q.matrix.fromArray(pt.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(pt.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),At===0&&(y.matrix.copy(q.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),rt===!0&&y.cameras.push(q)}const vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")){const At=u.getDepthInformation(ot[0]);At&&At.isValid&&At.texture&&x.init(t,At,s.renderState)}}for(let ot=0;ot<_.length;ot++){const rt=w[ot],vt=_[ot];rt!==null&&vt!==void 0&&vt.update(rt,et,h||r)}_t&&_t(K,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}const xt=new dd;xt.setAnimationLoop(St),this.setAnimationLoop=function(K){_t=K},this.dispose=function(){}}}const Zi=new ni,sx=new Ie;function ox(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,cd(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,v,_,w){f.isMeshBasicMaterial||f.isMeshLambertMaterial?o(m,f):f.isMeshToonMaterial?(o(m,f),u(m,f)):f.isMeshPhongMaterial?(o(m,f),d(m,f)):f.isMeshStandardMaterial?(o(m,f),p(m,f),f.isMeshPhysicalMaterial&&l(m,f,w)):f.isMeshMatcapMaterial?(o(m,f),g(m,f)):f.isMeshDepthMaterial?o(m,f):f.isMeshDistanceMaterial?(o(m,f),x(m,f)):f.isMeshNormalMaterial?o(m,f):f.isLineBasicMaterial?(r(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,v,_):f.isSpriteMaterial?h(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function o(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===en&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===en&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const v=t.get(f),_=v.envMap,w=v.envMapRotation;_&&(m.envMap.value=_,Zi.copy(w),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),m.envMapRotation.value.setFromMatrix4(sx.makeRotationFromEuler(Zi)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function r(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,v,_){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*v,m.scale.value=_*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function d(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function p(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function l(m,f,v){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===en&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){const v=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function rx(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,_){const w=_.program;n.uniformBlockBinding(v,w)}function h(v,_){let w=s[v.id];w===void 0&&(g(v),w=d(v),s[v.id]=w,v.addEventListener("dispose",m));const T=_.program;n.updateUBOMapping(v,T);const b=t.render.frame;o[v.id]!==b&&(p(v),o[v.id]=b)}function d(v){const _=u();v.__bindingPointIndex=_;const w=i.createBuffer(),T=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,T,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,w),w}function u(){for(let v=0;v<a;v++)if(r.indexOf(v)===-1)return r.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(v){const _=s[v.id],w=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let b=0,A=w.length;b<A;b++){const C=Array.isArray(w[b])?w[b]:[w[b]];for(let S=0,y=C.length;S<y;S++){const E=C[S];if(l(E,b,S,T)===!0){const I=E.__offset,U=Array.isArray(E.value)?E.value:[E.value];let z=0;for(let O=0;O<U.length;O++){const F=U[O],V=x(F);typeof F=="number"||typeof F=="boolean"?(E.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,I+z,E.__data)):F.isMatrix3?(E.__data[0]=F.elements[0],E.__data[1]=F.elements[1],E.__data[2]=F.elements[2],E.__data[3]=0,E.__data[4]=F.elements[3],E.__data[5]=F.elements[4],E.__data[6]=F.elements[5],E.__data[7]=0,E.__data[8]=F.elements[6],E.__data[9]=F.elements[7],E.__data[10]=F.elements[8],E.__data[11]=0):(F.toArray(E.__data,z),z+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function l(v,_,w,T){const b=v.value,A=_+"_"+w;if(T[A]===void 0)return typeof b=="number"||typeof b=="boolean"?T[A]=b:T[A]=b.clone(),!0;{const C=T[A];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return T[A]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function g(v){const _=v.uniforms;let w=0;const T=16;for(let A=0,C=_.length;A<C;A++){const S=Array.isArray(_[A])?_[A]:[_[A]];for(let y=0,E=S.length;y<E;y++){const I=S[y],U=Array.isArray(I.value)?I.value:[I.value];for(let z=0,O=U.length;z<O;z++){const F=U[z],V=x(F),Y=w%T,at=Y%V.boundary,it=Y+at;w+=at,it!==0&&T-it<V.storage&&(w+=T-it),I.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=w,w+=V.storage}}}const b=w%T;return b>0&&(w+=T-b),v.__size=w,v.__cache={},this}function x(v){const _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function m(v){const _=v.target;_.removeEventListener("dispose",m);const w=r.indexOf(_.__bindingPointIndex);r.splice(w,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete o[_.id]}function f(){for(const v in s)i.deleteBuffer(s[v]);r=[],s={},o={}}return{bind:c,update:h,dispose:f}}class ax{constructor(t={}){const{canvas:e=qu(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let l;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");l=n.getContextAttributes().alpha}else l=r;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,f=null;const v=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ge,this.toneMapping=Ci,this.toneMappingExposure=1;const w=this;let T=!1,b=0,A=0,C=null,S=-1,y=null;const E=new Ne,I=new Ne;let U=null;const z=new he(0);let O=0,F=e.width,V=e.height,Y=1,at=null,it=null;const _t=new Ne(0,0,F,V),St=new Ne(0,0,F,V);let xt=!1;const K=new kc;let et=!1,ot=!1;const rt=new Ie,vt=new Ie,At=new W,pt=new Ne,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let q=!1;function nt(){return C===null?Y:1}let L=n;function Et(R,G){return e.getContext(R,G)}try{const R={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Pc}`),e.addEventListener("webglcontextlost",wt,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",Ht,!1),L===null){const G="webgl2";if(L=Et(G,R),L===null)throw Et(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ft,zt,yt,Gt,Pt,D,P,j,st,ht,ct,Nt,Mt,kt,re,Ct,Vt,te,ae,$t,xe,le,de,Q;function Wt(){ft=new um(L),ft.init(),le=new jg(L,ft),zt=new rm(L,ft,t,le),yt=new qg(L,ft),zt.reverseDepthBuffer&&p&&yt.buffers.depth.setReversed(!0),Gt=new mm(L),Pt=new Lg,D=new $g(L,ft,yt,Pt,zt,le,Gt),P=new cm(w),j=new dm(w),st=new yf(L),de=new sm(L,st),ht=new fm(L,st,Gt,de),ct=new xm(L,ht,st,Gt),ae=new gm(L,zt,D),Ct=new am(Pt),Nt=new Ig(w,P,j,ft,zt,de,Ct),Mt=new ox(w,Pt),kt=new Ug,re=new Hg(ft),te=new im(w,P,j,yt,ct,l,c),Vt=new Zg(w,ct,zt),Q=new rx(L,Gt,zt,yt),$t=new om(L,ft,Gt),xe=new pm(L,ft,Gt),Gt.programs=Nt.programs,w.capabilities=zt,w.extensions=ft,w.properties=Pt,w.renderLists=kt,w.shadowMap=Vt,w.state=yt,w.info=Gt}Wt();const ut=new ix(w,L);this.xr=ut,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const R=ft.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=ft.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(R){R!==void 0&&(Y=R,this.setSize(F,V,!1))},this.getSize=function(R){return R.set(F,V)},this.setSize=function(R,G,$=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=R,V=G,e.width=Math.floor(R*Y),e.height=Math.floor(G*Y),$===!0&&(e.style.width=R+"px",e.style.height=G+"px"),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(F*Y,V*Y).floor()},this.setDrawingBufferSize=function(R,G,$){F=R,V=G,Y=$,e.width=Math.floor(R*$),e.height=Math.floor(G*$),this.setViewport(0,0,R,G)},this.getCurrentViewport=function(R){return R.copy(E)},this.getViewport=function(R){return R.copy(_t)},this.setViewport=function(R,G,$,J){R.isVector4?_t.set(R.x,R.y,R.z,R.w):_t.set(R,G,$,J),yt.viewport(E.copy(_t).multiplyScalar(Y).round())},this.getScissor=function(R){return R.copy(St)},this.setScissor=function(R,G,$,J){R.isVector4?St.set(R.x,R.y,R.z,R.w):St.set(R,G,$,J),yt.scissor(I.copy(St).multiplyScalar(Y).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(R){yt.setScissorTest(xt=R)},this.setOpaqueSort=function(R){at=R},this.setTransparentSort=function(R){it=R},this.getClearColor=function(R){return R.copy(te.getClearColor())},this.setClearColor=function(){te.setClearColor.apply(te,arguments)},this.getClearAlpha=function(){return te.getClearAlpha()},this.setClearAlpha=function(){te.setClearAlpha.apply(te,arguments)},this.clear=function(R=!0,G=!0,$=!0){let J=0;if(R){let Z=!1;if(C!==null){const gt=C.texture.format;Z=gt===Oc||gt===Nc||gt===Uc}if(Z){const gt=C.texture.type,Rt=gt===gi||gt===ns||gt===yo||gt===Vs||gt===Ic||gt===Lc,bt=te.getClearColor(),Tt=te.getClearAlpha(),Bt=bt.r,Zt=bt.g,Ot=bt.b;Rt?(g[0]=Bt,g[1]=Zt,g[2]=Ot,g[3]=Tt,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=Bt,x[1]=Zt,x[2]=Ot,x[3]=Tt,L.clearBufferiv(L.COLOR,0,x))}else J|=L.COLOR_BUFFER_BIT}G&&(J|=L.DEPTH_BUFFER_BIT),$&&(J|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Ht,!1),kt.dispose(),re.dispose(),Pt.dispose(),P.dispose(),j.dispose(),ct.dispose(),de.dispose(),Q.dispose(),Nt.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Fi),ut.removeEventListener("sessionend",Bi),Pn.stop()};function wt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Yt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const R=Gt.autoReset,G=Vt.enabled,$=Vt.autoUpdate,J=Vt.needsUpdate,Z=Vt.type;Wt(),Gt.autoReset=R,Vt.enabled=G,Vt.autoUpdate=$,Vt.needsUpdate=J,Vt.type=Z}function Ht(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ee(R){const G=R.target;G.removeEventListener("dispose",ee),Ee(G)}function Ee(R){Xe(R),Pt.remove(R)}function Xe(R){const G=Pt.get(R).programs;G!==void 0&&(G.forEach(function($){Nt.releaseProgram($)}),R.isShaderMaterial&&Nt.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,$,J,Z,gt){G===null&&(G=Ut);const Rt=Z.isMesh&&Z.matrixWorld.determinant()<0,bt=Xt(R,G,$,J,Z);yt.setMaterial(J,Rt);let Tt=$.index,Bt=1;if(J.wireframe===!0){if(Tt=ht.getWireframeAttribute($),Tt===void 0)return;Bt=2}const Zt=$.drawRange,Ot=$.attributes.position;let Qt=Zt.start*Bt,oe=(Zt.start+Zt.count)*Bt;gt!==null&&(Qt=Math.max(Qt,gt.start*Bt),oe=Math.min(oe,(gt.start+gt.count)*Bt)),Tt!==null?(Qt=Math.max(Qt,0),oe=Math.min(oe,Tt.count)):Ot!=null&&(Qt=Math.max(Qt,0),oe=Math.min(oe,Ot.count));const ie=oe-Qt;if(ie<0||ie===1/0)return;de.setup(Z,J,bt,$,Tt);let ue,ne=$t;if(Tt!==null&&(ue=st.get(Tt),ne=xe,ne.setIndex(ue)),Z.isMesh)J.wireframe===!0?(yt.setLineWidth(J.wireframeLinewidth*nt()),ne.setMode(L.LINES)):ne.setMode(L.TRIANGLES);else if(Z.isLine){let qt=J.linewidth;qt===void 0&&(qt=1),yt.setLineWidth(qt*nt()),Z.isLineSegments?ne.setMode(L.LINES):Z.isLineLoop?ne.setMode(L.LINE_LOOP):ne.setMode(L.LINE_STRIP)}else Z.isPoints?ne.setMode(L.POINTS):Z.isSprite&&ne.setMode(L.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)ne.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(ft.get("WEBGL_multi_draw"))ne.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const qt=Z._multiDrawStarts,He=Z._multiDrawCounts,pe=Z._multiDrawCount,Pe=Tt?st.get(Tt).bytesPerElement:1,Me=Pt.get(J).currentProgram.getUniforms();for(let be=0;be<pe;be++)Me.setValue(L,"_gl_DrawID",be),ne.render(qt[be]/Pe,He[be])}else if(Z.isInstancedMesh)ne.renderInstances(Qt,ie,Z.count);else if($.isInstancedBufferGeometry){const qt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,He=Math.min($.instanceCount,qt);ne.renderInstances(Qt,ie,He)}else ne.render(Qt,ie)};function Se(R,G,$){R.transparent===!0&&R.side===_e&&R.forceSinglePass===!1?(R.side=en,R.needsUpdate=!0,tt(R,G,$),R.side=Di,R.needsUpdate=!0,tt(R,G,$),R.side=_e):tt(R,G,$)}this.compile=function(R,G,$=null){$===null&&($=R),f=re.get($),f.init(G),_.push(f),$.traverseVisible(function(Z){Z.isLight&&Z.layers.test(G.layers)&&(f.pushLight(Z),Z.castShadow&&f.pushShadow(Z))}),R!==$&&R.traverseVisible(function(Z){Z.isLight&&Z.layers.test(G.layers)&&(f.pushLight(Z),Z.castShadow&&f.pushShadow(Z))}),f.setupLights();const J=new Set;return R.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const gt=Z.material;if(gt)if(Array.isArray(gt))for(let Rt=0;Rt<gt.length;Rt++){const bt=gt[Rt];Se(bt,$,Z),J.add(bt)}else Se(gt,$,Z),J.add(gt)}),_.pop(),f=null,J},this.compileAsync=function(R,G,$=null){const J=this.compile(R,G,$);return new Promise(Z=>{function gt(){if(J.forEach(function(Rt){Pt.get(Rt).currentProgram.isReady()&&J.delete(Rt)}),J.size===0){Z(R);return}setTimeout(gt,10)}ft.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let rn=null;function hn(R){rn&&rn(R)}function Fi(){Pn.stop()}function Bi(){Pn.start()}const Pn=new dd;Pn.setAnimationLoop(hn),typeof self<"u"&&Pn.setContext(self),this.setAnimationLoop=function(R){rn=R,ut.setAnimationLoop(R),R===null?Pn.stop():Pn.start()},ut.addEventListener("sessionstart",Fi),ut.addEventListener("sessionend",Bi),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(G),G=ut.getCamera()),R.isScene===!0&&R.onBeforeRender(w,R,G,C),f=re.get(R,_.length),f.init(G),_.push(f),vt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),K.setFromProjectionMatrix(vt),ot=this.localClippingEnabled,et=Ct.init(this.clippingPlanes,ot),m=kt.get(R,v.length),m.init(),v.push(m),ut.enabled===!0&&ut.isPresenting===!0){const gt=w.xr.getDepthSensingMesh();gt!==null&&si(gt,G,-1/0,w.sortObjects)}si(R,G,0,w.sortObjects),m.finish(),w.sortObjects===!0&&m.sort(at,it),q=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,q&&te.addToRenderList(m,R),this.info.render.frame++,et===!0&&Ct.beginShadows();const $=f.state.shadowsArray;Vt.render($,R,G),et===!0&&Ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=m.opaque,Z=m.transmissive;if(f.setupLights(),G.isArrayCamera){const gt=G.cameras;if(Z.length>0)for(let Rt=0,bt=gt.length;Rt<bt;Rt++){const Tt=gt[Rt];k(J,Z,R,Tt)}q&&te.render(R);for(let Rt=0,bt=gt.length;Rt<bt;Rt++){const Tt=gt[Rt];ki(m,R,Tt,Tt.viewport)}}else Z.length>0&&k(J,Z,R,G),q&&te.render(R),ki(m,R,G);C!==null&&(D.updateMultisampleRenderTarget(C),D.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(w,R,G),de.resetDefaultState(),S=-1,y=null,_.pop(),_.length>0?(f=_[_.length-1],et===!0&&Ct.setGlobalState(w.clippingPlanes,f.state.camera)):f=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function si(R,G,$,J){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)$=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)f.pushLight(R),R.castShadow&&f.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||K.intersectsSprite(R)){J&&pt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(vt);const Rt=ct.update(R),bt=R.material;bt.visible&&m.push(R,Rt,bt,$,pt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||K.intersectsObject(R))){const Rt=ct.update(R),bt=R.material;if(J&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),pt.copy(R.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),pt.copy(Rt.boundingSphere.center)),pt.applyMatrix4(R.matrixWorld).applyMatrix4(vt)),Array.isArray(bt)){const Tt=Rt.groups;for(let Bt=0,Zt=Tt.length;Bt<Zt;Bt++){const Ot=Tt[Bt],Qt=bt[Ot.materialIndex];Qt&&Qt.visible&&m.push(R,Rt,Qt,$,pt.z,Ot)}}else bt.visible&&m.push(R,Rt,bt,$,pt.z,null)}}const gt=R.children;for(let Rt=0,bt=gt.length;Rt<bt;Rt++)si(gt[Rt],G,$,J)}function ki(R,G,$,J){const Z=R.opaque,gt=R.transmissive,Rt=R.transparent;f.setupLightsView($),et===!0&&Ct.setGlobalState(w.clippingPlanes,$),J&&yt.viewport(E.copy(J)),Z.length>0&&B(Z,G,$),gt.length>0&&B(gt,G,$),Rt.length>0&&B(Rt,G,$),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function k(R,G,$,J){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[J.id]===void 0&&(f.state.transmissionRenderTarget[J.id]=new is(1,1,{generateMipmaps:!0,type:ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float")?Io:gi,minFilter:Ji,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ae.workingColorSpace}));const gt=f.state.transmissionRenderTarget[J.id],Rt=J.viewport||E;gt.setSize(Rt.z,Rt.w);const bt=w.getRenderTarget();w.setRenderTarget(gt),w.getClearColor(z),O=w.getClearAlpha(),O<1&&w.setClearColor(16777215,.5),w.clear(),q&&te.render($);const Tt=w.toneMapping;w.toneMapping=Ci;const Bt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),f.setupLightsView(J),et===!0&&Ct.setGlobalState(w.clippingPlanes,J),B(R,$,J),D.updateMultisampleRenderTarget(gt),D.updateRenderTargetMipmap(gt),ft.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let Ot=0,Qt=G.length;Ot<Qt;Ot++){const oe=G[Ot],ie=oe.object,ue=oe.geometry,ne=oe.material,qt=oe.group;if(ne.side===_e&&ie.layers.test(J.layers)){const He=ne.side;ne.side=en,ne.needsUpdate=!0,X(ie,$,J,ue,ne,qt),ne.side=He,ne.needsUpdate=!0,Zt=!0}}Zt===!0&&(D.updateMultisampleRenderTarget(gt),D.updateRenderTargetMipmap(gt))}w.setRenderTarget(bt),w.setClearColor(z,O),Bt!==void 0&&(J.viewport=Bt),w.toneMapping=Tt}function B(R,G,$){const J=G.isScene===!0?G.overrideMaterial:null;for(let Z=0,gt=R.length;Z<gt;Z++){const Rt=R[Z],bt=Rt.object,Tt=Rt.geometry,Bt=J===null?Rt.material:J,Zt=Rt.group;bt.layers.test($.layers)&&X(bt,G,$,Tt,Bt,Zt)}}function X(R,G,$,J,Z,gt){R.onBeforeRender(w,G,$,J,Z,gt),R.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Z.onBeforeRender(w,G,$,J,R,gt),Z.transparent===!0&&Z.side===_e&&Z.forceSinglePass===!1?(Z.side=en,Z.needsUpdate=!0,w.renderBufferDirect($,G,J,Z,R,gt),Z.side=Di,Z.needsUpdate=!0,w.renderBufferDirect($,G,J,Z,R,gt),Z.side=_e):w.renderBufferDirect($,G,J,Z,R,gt),R.onAfterRender(w,G,$,J,Z,gt)}function tt(R,G,$){G.isScene!==!0&&(G=Ut);const J=Pt.get(R),Z=f.state.lights,gt=f.state.shadowsArray,Rt=Z.state.version,bt=Nt.getParameters(R,Z.state,gt,G,$),Tt=Nt.getProgramCacheKey(bt);let Bt=J.programs;J.environment=R.isMeshStandardMaterial?G.environment:null,J.fog=G.fog,J.envMap=(R.isMeshStandardMaterial?j:P).get(R.envMap||J.environment),J.envMapRotation=J.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,Bt===void 0&&(R.addEventListener("dispose",ee),Bt=new Map,J.programs=Bt);let Zt=Bt.get(Tt);if(Zt!==void 0){if(J.currentProgram===Zt&&J.lightsStateVersion===Rt)return dt(R,bt),Zt}else bt.uniforms=Nt.getUniforms(R),R.onBeforeCompile(bt,w),Zt=Nt.acquireProgram(bt,Tt),Bt.set(Tt,Zt),J.uniforms=bt.uniforms;const Ot=J.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ot.clippingPlanes=Ct.uniform),dt(R,bt),J.needsLights=It(R),J.lightsStateVersion=Rt,J.needsLights&&(Ot.ambientLightColor.value=Z.state.ambient,Ot.lightProbe.value=Z.state.probe,Ot.directionalLights.value=Z.state.directional,Ot.directionalLightShadows.value=Z.state.directionalShadow,Ot.spotLights.value=Z.state.spot,Ot.spotLightShadows.value=Z.state.spotShadow,Ot.rectAreaLights.value=Z.state.rectArea,Ot.ltc_1.value=Z.state.rectAreaLTC1,Ot.ltc_2.value=Z.state.rectAreaLTC2,Ot.pointLights.value=Z.state.point,Ot.pointLightShadows.value=Z.state.pointShadow,Ot.hemisphereLights.value=Z.state.hemi,Ot.directionalShadowMap.value=Z.state.directionalShadowMap,Ot.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ot.spotShadowMap.value=Z.state.spotShadowMap,Ot.spotLightMatrix.value=Z.state.spotLightMatrix,Ot.spotLightMap.value=Z.state.spotLightMap,Ot.pointShadowMap.value=Z.state.pointShadowMap,Ot.pointShadowMatrix.value=Z.state.pointShadowMatrix),J.currentProgram=Zt,J.uniformsList=null,Zt}function lt(R){if(R.uniformsList===null){const G=R.currentProgram.getUniforms();R.uniformsList=br.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function dt(R,G){const $=Pt.get(R);$.outputColorSpace=G.outputColorSpace,$.batching=G.batching,$.batchingColor=G.batchingColor,$.instancing=G.instancing,$.instancingColor=G.instancingColor,$.instancingMorph=G.instancingMorph,$.skinning=G.skinning,$.morphTargets=G.morphTargets,$.morphNormals=G.morphNormals,$.morphColors=G.morphColors,$.morphTargetsCount=G.morphTargetsCount,$.numClippingPlanes=G.numClippingPlanes,$.numIntersection=G.numClipIntersection,$.vertexAlphas=G.vertexAlphas,$.vertexTangents=G.vertexTangents,$.toneMapping=G.toneMapping}function Xt(R,G,$,J,Z){G.isScene!==!0&&(G=Ut),D.resetTextureUnits();const gt=G.fog,Rt=J.isMeshStandardMaterial?G.environment:null,bt=C===null?w.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ys,Tt=(J.isMeshStandardMaterial?j:P).get(J.envMap||Rt),Bt=J.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Zt=!!$.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ot=!!$.morphAttributes.position,Qt=!!$.morphAttributes.normal,oe=!!$.morphAttributes.color;let ie=Ci;J.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ie=w.toneMapping);const ue=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ne=ue!==void 0?ue.length:0,qt=Pt.get(J),He=f.state.lights;if(et===!0&&(ot===!0||R!==y)){const Le=R===y&&J.id===S;Ct.setState(J,R,Le)}let pe=!1;J.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==He.state.version||qt.outputColorSpace!==bt||Z.isBatchedMesh&&qt.batching===!1||!Z.isBatchedMesh&&qt.batching===!0||Z.isBatchedMesh&&qt.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&qt.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&qt.instancing===!1||!Z.isInstancedMesh&&qt.instancing===!0||Z.isSkinnedMesh&&qt.skinning===!1||!Z.isSkinnedMesh&&qt.skinning===!0||Z.isInstancedMesh&&qt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&qt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&qt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&qt.instancingMorph===!1&&Z.morphTexture!==null||qt.envMap!==Tt||J.fog===!0&&qt.fog!==gt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==Ct.numPlanes||qt.numIntersection!==Ct.numIntersection)||qt.vertexAlphas!==Bt||qt.vertexTangents!==Zt||qt.morphTargets!==Ot||qt.morphNormals!==Qt||qt.morphColors!==oe||qt.toneMapping!==ie||qt.morphTargetsCount!==ne)&&(pe=!0):(pe=!0,qt.__version=J.version);let Pe=qt.currentProgram;pe===!0&&(Pe=tt(J,G,Z));let Me=!1,be=!1,ve=!1;const ce=Pe.getUniforms(),Be=qt.uniforms;if(yt.useProgram(Pe.program)&&(Me=!0,be=!0,ve=!0),J.id!==S&&(S=J.id,be=!0),Me||y!==R){yt.buffers.depth.getReversed()?(rt.copy(R.projectionMatrix),$u(rt),ju(rt),ce.setValue(L,"projectionMatrix",rt)):ce.setValue(L,"projectionMatrix",R.projectionMatrix),ce.setValue(L,"viewMatrix",R.matrixWorldInverse);const Ce=ce.map.cameraPosition;Ce!==void 0&&Ce.setValue(L,At.setFromMatrixPosition(R.matrixWorld)),zt.logarithmicDepthBuffer&&ce.setValue(L,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&ce.setValue(L,"isOrthographic",R.isOrthographicCamera===!0),y!==R&&(y=R,be=!0,ve=!0)}if(Z.isSkinnedMesh){ce.setOptional(L,Z,"bindMatrix"),ce.setOptional(L,Z,"bindMatrixInverse");const Le=Z.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),ce.setValue(L,"boneTexture",Le.boneTexture,D))}Z.isBatchedMesh&&(ce.setOptional(L,Z,"batchingTexture"),ce.setValue(L,"batchingTexture",Z._matricesTexture,D),ce.setOptional(L,Z,"batchingIdTexture"),ce.setValue(L,"batchingIdTexture",Z._indirectTexture,D),ce.setOptional(L,Z,"batchingColorTexture"),Z._colorsTexture!==null&&ce.setValue(L,"batchingColorTexture",Z._colorsTexture,D));const Ze=$.morphAttributes;if((Ze.position!==void 0||Ze.normal!==void 0||Ze.color!==void 0)&&ae.update(Z,$,Pe),(be||qt.receiveShadow!==Z.receiveShadow)&&(qt.receiveShadow=Z.receiveShadow,ce.setValue(L,"receiveShadow",Z.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Be.envMap.value=Tt,Be.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&G.environment!==null&&(Be.envMapIntensity.value=G.environmentIntensity),be&&(ce.setValue(L,"toneMappingExposure",w.toneMappingExposure),qt.needsLights&&Dt(Be,ve),gt&&J.fog===!0&&Mt.refreshFogUniforms(Be,gt),Mt.refreshMaterialUniforms(Be,J,Y,V,f.state.transmissionRenderTarget[R.id]),br.upload(L,lt(qt),Be,D)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(br.upload(L,lt(qt),Be,D),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&ce.setValue(L,"center",Z.center),ce.setValue(L,"modelViewMatrix",Z.modelViewMatrix),ce.setValue(L,"normalMatrix",Z.normalMatrix),ce.setValue(L,"modelMatrix",Z.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const Le=J.uniformsGroups;for(let Ce=0,Yn=Le.length;Ce<Yn;Ce++){const Js=Le[Ce];Q.update(Js,Pe),Q.bind(Js,Pe)}}return Pe}function Dt(R,G){R.ambientLightColor.needsUpdate=G,R.lightProbe.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function It(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,G,$){Pt.get(R.texture).__webglTexture=G,Pt.get(R.depthTexture).__webglTexture=$;const J=Pt.get(R);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=$===void 0,J.__autoAllocateDepthBuffer||ft.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,G){const $=Pt.get(R);$.__webglFramebuffer=G,$.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(R,G=0,$=0){C=R,b=G,A=$;let J=!0,Z=null,gt=!1,Rt=!1;if(R){const Tt=Pt.get(R);if(Tt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(L.FRAMEBUFFER,null),J=!1;else if(Tt.__webglFramebuffer===void 0)D.setupRenderTarget(R);else if(Tt.__hasExternalTextures)D.rebindTextures(R,Pt.get(R.texture).__webglTexture,Pt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Ot=R.depthTexture;if(Tt.__boundDepthTexture!==Ot){if(Ot!==null&&Pt.has(Ot)&&(R.width!==Ot.image.width||R.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(R)}}const Bt=R.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(Rt=!0);const Zt=Pt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Zt[G])?Z=Zt[G][$]:Z=Zt[G],gt=!0):R.samples>0&&D.useMultisampledRTT(R)===!1?Z=Pt.get(R).__webglMultisampledFramebuffer:Array.isArray(Zt)?Z=Zt[$]:Z=Zt,E.copy(R.viewport),I.copy(R.scissor),U=R.scissorTest}else E.copy(_t).multiplyScalar(Y).floor(),I.copy(St).multiplyScalar(Y).floor(),U=xt;if(yt.bindFramebuffer(L.FRAMEBUFFER,Z)&&J&&yt.drawBuffers(R,Z),yt.viewport(E),yt.scissor(I),yt.setScissorTest(U),gt){const Tt=Pt.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+G,Tt.__webglTexture,$)}else if(Rt){const Tt=Pt.get(R.texture),Bt=G||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Tt.__webglTexture,$||0,Bt)}S=-1},this.readRenderTargetPixels=function(R,G,$,J,Z,gt,Rt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Pt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Rt!==void 0&&(bt=bt[Rt]),bt){yt.bindFramebuffer(L.FRAMEBUFFER,bt);try{const Tt=R.texture,Bt=Tt.format,Zt=Tt.type;if(!zt.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!zt.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-J&&$>=0&&$<=R.height-Z&&L.readPixels(G,$,J,Z,le.convert(Bt),le.convert(Zt),gt)}finally{const Tt=C!==null?Pt.get(C).__webglFramebuffer:null;yt.bindFramebuffer(L.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(R,G,$,J,Z,gt,Rt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Pt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Rt!==void 0&&(bt=bt[Rt]),bt){const Tt=R.texture,Bt=Tt.format,Zt=Tt.type;if(!zt.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!zt.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=R.width-J&&$>=0&&$<=R.height-Z){yt.bindFramebuffer(L.FRAMEBUFFER,bt);const Ot=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ot),L.bufferData(L.PIXEL_PACK_BUFFER,gt.byteLength,L.STREAM_READ),L.readPixels(G,$,J,Z,le.convert(Bt),le.convert(Zt),0);const Qt=C!==null?Pt.get(C).__webglFramebuffer:null;yt.bindFramebuffer(L.FRAMEBUFFER,Qt);const oe=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Ku(L,oe,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ot),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,gt),L.deleteBuffer(Ot),L.deleteSync(oe),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,G=null,$=0){R.isTexture!==!0&&(ho("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,R=arguments[1]);const J=Math.pow(2,-$),Z=Math.floor(R.image.width*J),gt=Math.floor(R.image.height*J),Rt=G!==null?G.x:0,bt=G!==null?G.y:0;D.setTexture2D(R,0),L.copyTexSubImage2D(L.TEXTURE_2D,$,0,0,Rt,bt,Z,gt),yt.unbindTexture()},this.copyTextureToTexture=function(R,G,$=null,J=null,Z=0){R.isTexture!==!0&&(ho("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,R=arguments[1],G=arguments[2],Z=arguments[3]||0,$=null);let gt,Rt,bt,Tt,Bt,Zt,Ot,Qt,oe;const ie=R.isCompressedTexture?R.mipmaps[Z]:R.image;$!==null?(gt=$.max.x-$.min.x,Rt=$.max.y-$.min.y,bt=$.isBox3?$.max.z-$.min.z:1,Tt=$.min.x,Bt=$.min.y,Zt=$.isBox3?$.min.z:0):(gt=ie.width,Rt=ie.height,bt=ie.depth||1,Tt=0,Bt=0,Zt=0),J!==null?(Ot=J.x,Qt=J.y,oe=J.z):(Ot=0,Qt=0,oe=0);const ue=le.convert(G.format),ne=le.convert(G.type);let qt;G.isData3DTexture?(D.setTexture3D(G,0),qt=L.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(D.setTexture2DArray(G,0),qt=L.TEXTURE_2D_ARRAY):(D.setTexture2D(G,0),qt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,G.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,G.unpackAlignment);const He=L.getParameter(L.UNPACK_ROW_LENGTH),pe=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Pe=L.getParameter(L.UNPACK_SKIP_PIXELS),Me=L.getParameter(L.UNPACK_SKIP_ROWS),be=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ie.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ie.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Tt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Bt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Zt);const ve=R.isDataArrayTexture||R.isData3DTexture,ce=G.isDataArrayTexture||G.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const Be=Pt.get(R),Ze=Pt.get(G),Le=Pt.get(Be.__renderTarget),Ce=Pt.get(Ze.__renderTarget);yt.bindFramebuffer(L.READ_FRAMEBUFFER,Le.__webglFramebuffer),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Yn=0;Yn<bt;Yn++)ve&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pt.get(R).__webglTexture,Z,Zt+Yn),R.isDepthTexture?(ce&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pt.get(G).__webglTexture,Z,oe+Yn),L.blitFramebuffer(Tt,Bt,gt,Rt,Ot,Qt,gt,Rt,L.DEPTH_BUFFER_BIT,L.NEAREST)):ce?L.copyTexSubImage3D(qt,Z,Ot,Qt,oe+Yn,Tt,Bt,gt,Rt):L.copyTexSubImage2D(qt,Z,Ot,Qt,oe+Yn,Tt,Bt,gt,Rt);yt.bindFramebuffer(L.READ_FRAMEBUFFER,null),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else ce?R.isDataTexture||R.isData3DTexture?L.texSubImage3D(qt,Z,Ot,Qt,oe,gt,Rt,bt,ue,ne,ie.data):G.isCompressedArrayTexture?L.compressedTexSubImage3D(qt,Z,Ot,Qt,oe,gt,Rt,bt,ue,ie.data):L.texSubImage3D(qt,Z,Ot,Qt,oe,gt,Rt,bt,ue,ne,ie):R.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Z,Ot,Qt,gt,Rt,ue,ne,ie.data):R.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Z,Ot,Qt,ie.width,ie.height,ue,ie.data):L.texSubImage2D(L.TEXTURE_2D,Z,Ot,Qt,gt,Rt,ue,ne,ie);L.pixelStorei(L.UNPACK_ROW_LENGTH,He),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,pe),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Pe),L.pixelStorei(L.UNPACK_SKIP_ROWS,Me),L.pixelStorei(L.UNPACK_SKIP_IMAGES,be),Z===0&&G.generateMipmaps&&L.generateMipmap(qt),yt.unbindTexture()},this.copyTextureToTexture3D=function(R,G,$=null,J=null,Z=0){return R.isTexture!==!0&&(ho("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,J=arguments[1]||null,R=arguments[2],G=arguments[3],Z=arguments[4]||0),ho('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,G,$,J,Z)},this.initRenderTarget=function(R){Pt.get(R).__webglFramebuffer===void 0&&D.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?D.setTextureCube(R,0):R.isData3DTexture?D.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?D.setTexture2DArray(R,0):D.setTexture2D(R,0),yt.unbindTexture()},this.resetState=function(){b=0,A=0,C=null,yt.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}}class Ur{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new he(t),this.density=e}clone(){return new Ur(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class vd extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class cx{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=xc,this.updateRanges=[],this.version=0,this.uuid=ei()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const xn=new W;class Tr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Wn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ze(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Wn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Wn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Wn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Wn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array),o=ze(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new ln(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Tr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class wd extends Ks{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new he(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ss;const io=new W,bs=new W,Es=new W,Ts=new mt,so=new mt,_d=new Ie,sr=new W,oo=new W,or=new W,ih=new mt,ga=new mt,sh=new mt;class lx extends Ke{constructor(t=new wd){if(super(),this.isSprite=!0,this.type="Sprite",Ss===void 0){Ss=new Re;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new cx(e,5);Ss.setIndex([0,1,2,0,2,3]),Ss.setAttribute("position",new Tr(n,3,0,!1)),Ss.setAttribute("uv",new Tr(n,2,3,!1))}this.geometry=Ss,this.material=t,this.center=new mt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),bs.setFromMatrixScale(this.matrixWorld),_d.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Es.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&bs.multiplyScalar(-Es.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;rr(sr.set(-.5,-.5,0),Es,r,bs,s,o),rr(oo.set(.5,-.5,0),Es,r,bs,s,o),rr(or.set(.5,.5,0),Es,r,bs,s,o),ih.set(0,0),ga.set(1,0),sh.set(1,1);let a=t.ray.intersectTriangle(sr,oo,or,!1,io);if(a===null&&(rr(oo.set(-.5,.5,0),Es,r,bs,s,o),ga.set(0,1),a=t.ray.intersectTriangle(sr,or,oo,!1,io),a===null))return;const c=t.ray.origin.distanceTo(io);c<t.near||c>t.far||e.push({distance:c,point:io.clone(),uv:Nn.getInterpolation(io,sr,oo,or,ih,ga,sh,new mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function rr(i,t,e,n,s,o){Ts.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(so.x=o*Ts.x-s*Ts.y,so.y=s*Ts.x+o*Ts.y):so.copy(Ts),i.copy(t),i.x+=so.x,i.y+=so.y,i.applyMatrix4(_d)}class hx extends un{constructor(t=null,e=1,n=1,s,o,r,a,c,h=Rn,d=Rn,u,p){super(null,r,a,c,h,d,s,o,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class oh extends ln{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const As=new Ie,rh=new Ie,ar=[],ah=new cs,dx=new Ie,ro=new M,ao=new Do;class Cs extends M{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new oh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,dx)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new cs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,As),ah.copy(t.boundingBox).applyMatrix4(As),this.boundingBox.union(ah)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Do),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,As),ao.copy(t.boundingSphere).applyMatrix4(As),this.boundingSphere.union(ao)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(ro.geometry=this.geometry,ro.material=this.material,ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ao.copy(this.boundingSphere),ao.applyMatrix4(n),t.ray.intersectsSphere(ao)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,As),rh.multiplyMatrices(n,As),ro.matrixWorld=rh,ro.raycast(t,ar);for(let r=0,a=ar.length;r<a;r++){const c=ar[r];c.instanceId=o,c.object=this,e.push(c)}ar.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new oh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new hx(new Float32Array(s*this.count),s,this.count,Dc,jn));const o=this.morphTexture.source.data.data;let r=0;for(let h=0;h<n.length;h++)r+=n[h];const a=this.geometry.morphTargetsRelative?1:1-r,c=s*t;o[c]=a,o.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class ke extends un{constructor(t,e,n,s,o,r,a,c,h){super(t,e,n,s,o,r,a,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ii{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,h;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),h=n[s]-r,h<0)a=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);const d=n[s],p=n[s+1]-d,l=(r-d)/p;return(s+l)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new mt:new W);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new W,s=[],o=[],r=[],a=new W,c=new Ie;for(let l=0;l<=t;l++){const g=l/t;s[l]=this.getTangentAt(g,new W)}o[0]=new W,r[0]=new W;let h=Number.MAX_VALUE;const d=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);d<=h&&(h=d,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),p<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let l=1;l<=t;l++){if(o[l]=o[l-1].clone(),r[l]=r[l-1].clone(),a.crossVectors(s[l-1],s[l]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(cn(s[l-1].dot(s[l]),-1,1));o[l].applyMatrix4(c.makeRotationAxis(a,g))}r[l].crossVectors(s[l],o[l])}if(e===!0){let l=Math.acos(cn(o[0].dot(o[t]),-1,1));l/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(l=-l);for(let g=1;g<=t;g++)o[g].applyMatrix4(c.makeRotationAxis(s[g],l*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Gc extends ii{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new mt){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=c-this.aX,l=h-this.aY;c=p*d-l*u+this.aX,h=p*u+l*d+this.aY}return n.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class ux extends Gc{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Vc(){let i=0,t=0,e=0,n=0;function s(o,r,a,c){i=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,h){s(r,a,h*(a-o),h*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,h,d,u){let p=(r-o)/h-(a-o)/(h+d)+(a-r)/d,l=(a-r)/d-(c-r)/(d+u)+(c-a)/u;p*=d,l*=d,s(r,a,p,l)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const cr=new W,xa=new Vc,va=new Vc,wa=new Vc;class fx extends ii{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let h,d;this.closed||a>0?h=s[(a-1)%o]:(cr.subVectors(s[0],s[1]).add(s[0]),h=cr);const u=s[a%o],p=s[(a+1)%o];if(this.closed||a+2<o?d=s[(a+2)%o]:(cr.subVectors(s[o-1],s[o-2]).add(s[o-1]),d=cr),this.curveType==="centripetal"||this.curveType==="chordal"){const l=this.curveType==="chordal"?.5:.25;let g=Math.pow(h.distanceToSquared(u),l),x=Math.pow(u.distanceToSquared(p),l),m=Math.pow(p.distanceToSquared(d),l);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),xa.initNonuniformCatmullRom(h.x,u.x,p.x,d.x,g,x,m),va.initNonuniformCatmullRom(h.y,u.y,p.y,d.y,g,x,m),wa.initNonuniformCatmullRom(h.z,u.z,p.z,d.z,g,x,m)}else this.curveType==="catmullrom"&&(xa.initCatmullRom(h.x,u.x,p.x,d.x,this.tension),va.initCatmullRom(h.y,u.y,p.y,d.y,this.tension),wa.initCatmullRom(h.z,u.z,p.z,d.z,this.tension));return n.set(xa.calc(c),va.calc(c),wa.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ch(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*i+e}function px(i,t){const e=1-i;return e*e*t}function mx(i,t){return 2*(1-i)*i*t}function gx(i,t){return i*i*t}function go(i,t,e,n){return px(i,t)+mx(i,e)+gx(i,n)}function xx(i,t){const e=1-i;return e*e*e*t}function vx(i,t){const e=1-i;return 3*e*e*i*t}function wx(i,t){return 3*(1-i)*i*i*t}function _x(i,t){return i*i*i*t}function xo(i,t,e,n,s){return xx(i,t)+vx(i,e)+wx(i,n)+_x(i,s)}class Md extends ii{constructor(t=new mt,e=new mt,n=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new mt){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(xo(t,s.x,o.x,r.x,a.x),xo(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Mx extends ii{constructor(t=new W,e=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new W){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(xo(t,s.x,o.x,r.x,a.x),xo(t,s.y,o.y,r.y,a.y),xo(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class yd extends ii{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yx extends ii{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sd extends ii{constructor(t=new mt,e=new mt,n=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(go(t,s.x,o.x,r.x),go(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sx extends ii{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(go(t,s.x,o.x,r.x),go(t,s.y,o.y,r.y),go(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bd extends ii{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],h=s[r],d=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return n.set(ch(a,c.x,h.x,d.x,u.x),ch(a,c.y,h.y,d.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new mt().fromArray(s))}return this}}var wc=Object.freeze({__proto__:null,ArcCurve:ux,CatmullRomCurve3:fx,CubicBezierCurve:Md,CubicBezierCurve3:Mx,EllipseCurve:Gc,LineCurve:yd,LineCurve3:yx,QuadraticBezierCurve:Sd,QuadraticBezierCurve3:Sx,SplineCurve:bd});class bx extends ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],c=a.getLength(),h=c===0?0:1-r/c;return a.getPointAt(h,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let h=0;h<c.length;h++){const d=c[h];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new wc[s.type]().fromJSON(s))}return this}}class _c extends bx{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new yd(this.currentPoint.clone(),new mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new Sd(this.currentPoint.clone(),new mt(t,e),new mt(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new Md(this.currentPoint.clone(),new mt(t,e),new mt(n,s),new mt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new bd(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,c){const h=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+h,e+d,n,s,o,r,a,c),this}absellipse(t,e,n,s,o,r,a,c){const h=new Gc(t,e,n,s,o,r,a,c);if(this.curves.length>0){const u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);const d=h.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ri extends Re{constructor(t=[new mt(0,-.5),new mt(.5,0),new mt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=cn(s,0,Math.PI*2);const o=[],r=[],a=[],c=[],h=[],d=1/e,u=new W,p=new mt,l=new W,g=new W,x=new W;let m=0,f=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,f=t[v+1].y-t[v].y,l.x=f*1,l.y=-m,l.z=f*0,x.copy(l),l.normalize(),c.push(l.x,l.y,l.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,f=t[v+1].y-t[v].y,l.x=f*1,l.y=-m,l.z=f*0,g.copy(l),l.x+=x.x,l.y+=x.y,l.z+=x.z,l.normalize(),c.push(l.x,l.y,l.z),x.copy(g)}for(let v=0;v<=e;v++){const _=n+v*d*s,w=Math.sin(_),T=Math.cos(_);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*w,u.y=t[b].y,u.z=t[b].x*T,r.push(u.x,u.y,u.z),p.x=v/e,p.y=b/(t.length-1),a.push(p.x,p.y);const A=c[3*b+0]*w,C=c[3*b+1],S=c[3*b+0]*T;h.push(A,C,S)}}for(let v=0;v<e;v++)for(let _=0;_<t.length-1;_++){const w=_+v*t.length,T=w,b=w+t.length,A=w+t.length+1,C=w+1;o.push(T,b,C),o.push(A,C,b)}this.setIndex(o),this.setAttribute("position",new se(r,3)),this.setAttribute("uv",new se(a,2)),this.setAttribute("normal",new se(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ri(t.points,t.segments,t.phiStart,t.phiLength)}}class mn extends Ri{constructor(t=1,e=1,n=4,s=8){const o=new _c;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new mn(t.radius,t.length,t.capSegments,t.radialSegments)}}class Nr extends Re{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],h=new W,d=new mt;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){const l=n+u/e*s;h.x=t*Math.cos(l),h.y=t*Math.sin(l),r.push(h.x,h.y,h.z),a.push(0,0,1),d.x=(r[p]/t+1)/2,d.y=(r[p+1]/t+1)/2,c.push(d.x,d.y)}for(let u=1;u<=e;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(a,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ft extends Re{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const h=this;s=Math.floor(s),o=Math.floor(o);const d=[],u=[],p=[],l=[];let g=0;const x=[],m=n/2;let f=0;v(),r===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(d),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(p,3)),this.setAttribute("uv",new se(l,2));function v(){const w=new W,T=new W;let b=0;const A=(e-t)/n;for(let C=0;C<=o;C++){const S=[],y=C/o,E=y*(e-t)+t;for(let I=0;I<=s;I++){const U=I/s,z=U*c+a,O=Math.sin(z),F=Math.cos(z);T.x=E*O,T.y=-y*n+m,T.z=E*F,u.push(T.x,T.y,T.z),w.set(O,A,F).normalize(),p.push(w.x,w.y,w.z),l.push(U,1-y),S.push(g++)}x.push(S)}for(let C=0;C<s;C++)for(let S=0;S<o;S++){const y=x[S][C],E=x[S+1][C],I=x[S+1][C+1],U=x[S][C+1];(t>0||S!==0)&&(d.push(y,E,U),b+=3),(e>0||S!==o-1)&&(d.push(E,I,U),b+=3)}h.addGroup(f,b,0),f+=b}function _(w){const T=g,b=new mt,A=new W;let C=0;const S=w===!0?t:e,y=w===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*y,0),p.push(0,y,0),l.push(.5,.5),g++;const E=g;for(let I=0;I<=s;I++){const z=I/s*c+a,O=Math.cos(z),F=Math.sin(z);A.x=S*F,A.y=m*y,A.z=S*O,u.push(A.x,A.y,A.z),p.push(0,y,0),b.x=O*.5+.5,b.y=F*.5*y+.5,l.push(b.x,b.y),g++}for(let I=0;I<s;I++){const U=T+I,z=E+I;w===!0?d.push(z,z+1,U):d.push(z+1,z,U),C+=3}h.addGroup(f,C,w===!0?1:2),f+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ft(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class vi extends Ft{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new vi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Wc extends Re{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),h(n),d(),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(o.slice(),3)),this.setAttribute("uv",new se(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const _=new W,w=new W,T=new W;for(let b=0;b<e.length;b+=3)l(e[b+0],_),l(e[b+1],w),l(e[b+2],T),c(_,w,T,v)}function c(v,_,w,T){const b=T+1,A=[];for(let C=0;C<=b;C++){A[C]=[];const S=v.clone().lerp(w,C/b),y=_.clone().lerp(w,C/b),E=b-C;for(let I=0;I<=E;I++)I===0&&C===b?A[C][I]=S:A[C][I]=S.clone().lerp(y,I/E)}for(let C=0;C<b;C++)for(let S=0;S<2*(b-C)-1;S++){const y=Math.floor(S/2);S%2===0?(p(A[C][y+1]),p(A[C+1][y]),p(A[C][y])):(p(A[C][y+1]),p(A[C+1][y+1]),p(A[C+1][y]))}}function h(v){const _=new W;for(let w=0;w<o.length;w+=3)_.x=o[w+0],_.y=o[w+1],_.z=o[w+2],_.normalize().multiplyScalar(v),o[w+0]=_.x,o[w+1]=_.y,o[w+2]=_.z}function d(){const v=new W;for(let _=0;_<o.length;_+=3){v.x=o[_+0],v.y=o[_+1],v.z=o[_+2];const w=m(v)/2/Math.PI+.5,T=f(v)/Math.PI+.5;r.push(w,1-T)}g(),u()}function u(){for(let v=0;v<r.length;v+=6){const _=r[v+0],w=r[v+2],T=r[v+4],b=Math.max(_,w,T),A=Math.min(_,w,T);b>.9&&A<.1&&(_<.2&&(r[v+0]+=1),w<.2&&(r[v+2]+=1),T<.2&&(r[v+4]+=1))}}function p(v){o.push(v.x,v.y,v.z)}function l(v,_){const w=v*3;_.x=t[w+0],_.y=t[w+1],_.z=t[w+2]}function g(){const v=new W,_=new W,w=new W,T=new W,b=new mt,A=new mt,C=new mt;for(let S=0,y=0;S<o.length;S+=9,y+=6){v.set(o[S+0],o[S+1],o[S+2]),_.set(o[S+3],o[S+4],o[S+5]),w.set(o[S+6],o[S+7],o[S+8]),b.set(r[y+0],r[y+1]),A.set(r[y+2],r[y+3]),C.set(r[y+4],r[y+5]),T.copy(v).add(_).add(w).divideScalar(3);const E=m(T);x(b,y+0,v,E),x(A,y+2,_,E),x(C,y+4,w,E)}}function x(v,_,w,T){T<0&&v.x===1&&(r[_]=v.x-1),w.x===0&&w.z===0&&(r[_]=T/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function f(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wc(t.vertices,t.indices,t.radius,t.details)}}class Jn extends Wc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Jn(t.radius,t.detail)}}class dn extends _c{constructor(t){super(t),this.uuid=ei(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new _c().fromJSON(s))}return this}}const Ex={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let o=Ed(i,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,c,h,d,u,p,l;if(n&&(o=Px(i,t,o,e)),i.length>80*e){a=h=i[0],c=d=i[1];for(let g=e;g<s;g+=e)u=i[g],p=i[g+1],u<a&&(a=u),p<c&&(c=p),u>h&&(h=u),p>d&&(d=p);l=Math.max(h-a,d-c),l=l!==0?32767/l:0}return Eo(o,r,e,a,c,l,0),r}};function Ed(i,t,e,n,s){let o,r;if(s===Hx(i,t,e,n)>0)for(o=t;o<e;o+=n)r=lh(o,i[o],i[o+1],r);else for(o=e-n;o>=t;o-=n)r=lh(o,i[o],i[o+1],r);return r&&Or(r,r.next)&&(Ao(r),r=r.next),r}function ss(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Or(e,e.next)||qe(e.prev,e,e.next)===0)){if(Ao(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Eo(i,t,e,n,s,o,r){if(!i)return;!r&&o&&Ux(i,n,s,o);let a=i,c,h;for(;i.prev!==i.next;){if(c=i.prev,h=i.next,o?Ax(i,n,s,o):Tx(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(h.i/e|0),Ao(i),i=h.next,a=h.next;continue}if(i=h,i===a){r?r===1?(i=Cx(ss(i),t,e),Eo(i,t,e,n,s,o,2)):r===2&&Rx(i,t,e,n,s,o):Eo(ss(i),t,e,n,s,o,1);break}}}function Tx(i){const t=i.prev,e=i,n=i.next;if(qe(t,e,n)>=0)return!1;const s=t.x,o=e.x,r=n.x,a=t.y,c=e.y,h=n.y,d=s<o?s<r?s:r:o<r?o:r,u=a<c?a<h?a:h:c<h?c:h,p=s>o?s>r?s:r:o>r?o:r,l=a>c?a>h?a:h:c>h?c:h;let g=n.next;for(;g!==t;){if(g.x>=d&&g.x<=p&&g.y>=u&&g.y<=l&&Ls(s,a,o,c,r,h,g.x,g.y)&&qe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ax(i,t,e,n){const s=i.prev,o=i,r=i.next;if(qe(s,o,r)>=0)return!1;const a=s.x,c=o.x,h=r.x,d=s.y,u=o.y,p=r.y,l=a<c?a<h?a:h:c<h?c:h,g=d<u?d<p?d:p:u<p?u:p,x=a>c?a>h?a:h:c>h?c:h,m=d>u?d>p?d:p:u>p?u:p,f=Mc(l,g,t,e,n),v=Mc(x,m,t,e,n);let _=i.prevZ,w=i.nextZ;for(;_&&_.z>=f&&w&&w.z<=v;){if(_.x>=l&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==r&&Ls(a,d,c,u,h,p,_.x,_.y)&&qe(_.prev,_,_.next)>=0||(_=_.prevZ,w.x>=l&&w.x<=x&&w.y>=g&&w.y<=m&&w!==s&&w!==r&&Ls(a,d,c,u,h,p,w.x,w.y)&&qe(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;_&&_.z>=f;){if(_.x>=l&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==r&&Ls(a,d,c,u,h,p,_.x,_.y)&&qe(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;w&&w.z<=v;){if(w.x>=l&&w.x<=x&&w.y>=g&&w.y<=m&&w!==s&&w!==r&&Ls(a,d,c,u,h,p,w.x,w.y)&&qe(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function Cx(i,t,e){let n=i;do{const s=n.prev,o=n.next.next;!Or(s,o)&&Td(s,n,n.next,o)&&To(s,o)&&To(o,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(o.i/e|0),Ao(n),Ao(n.next),n=i=o),n=n.next}while(n!==i);return ss(n)}function Rx(i,t,e,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Fx(r,a)){let c=Ad(r,a);r=ss(r,r.next),c=ss(c,c.next),Eo(r,t,e,n,s,o,0),Eo(c,t,e,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function Px(i,t,e,n){const s=[];let o,r,a,c,h;for(o=0,r=t.length;o<r;o++)a=t[o]*n,c=o<r-1?t[o+1]*n:i.length,h=Ed(i,a,c,n,!1),h===h.next&&(h.steiner=!0),s.push(Ox(h));for(s.sort(zx),o=0;o<s.length;o++)e=Ix(s[o],e);return e}function zx(i,t){return i.x-t.x}function Ix(i,t){const e=Lx(i,t);if(!e)return t;const n=Ad(e,i);return ss(n,n.next),ss(e,e.next)}function Lx(i,t){let e=t,n=-1/0,s;const o=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const p=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=o&&p>n&&(n=p,s=e.x<e.next.x?e:e.next,p===o))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,h=s.y;let d=1/0,u;e=s;do o>=e.x&&e.x>=c&&o!==e.x&&Ls(r<h?o:n,r,c,h,r<h?n:o,r,e.x,e.y)&&(u=Math.abs(r-e.y)/(o-e.x),To(e,i)&&(u<d||u===d&&(e.x>s.x||e.x===s.x&&Dx(s,e)))&&(s=e,d=u)),e=e.next;while(e!==a);return s}function Dx(i,t){return qe(i.prev,i,t.prev)<0&&qe(t.next,i,i.next)<0}function Ux(i,t,e,n){let s=i;do s.z===0&&(s.z=Mc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Nx(s)}function Nx(i){let t,e,n,s,o,r,a,c,h=1;do{for(e=i,i=null,o=null,r=0;e;){for(r++,n=e,a=0,t=0;t<h&&(a++,n=n.nextZ,!!n);t++);for(c=h;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;e=n}o.nextZ=null,h*=2}while(r>1);return i}function Mc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Ox(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ls(i,t,e,n,s,o,r,a){return(s-r)*(t-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(n-a)}function Fx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Bx(i,t)&&(To(i,t)&&To(t,i)&&kx(i,t)&&(qe(i.prev,i,t.prev)||qe(i,t.prev,t))||Or(i,t)&&qe(i.prev,i,i.next)>0&&qe(t.prev,t,t.next)>0)}function qe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Or(i,t){return i.x===t.x&&i.y===t.y}function Td(i,t,e,n){const s=hr(qe(i,t,e)),o=hr(qe(i,t,n)),r=hr(qe(e,n,i)),a=hr(qe(e,n,t));return!!(s!==o&&r!==a||s===0&&lr(i,e,t)||o===0&&lr(i,n,t)||r===0&&lr(e,i,n)||a===0&&lr(e,t,n))}function lr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function hr(i){return i>0?1:i<0?-1:0}function Bx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Td(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function To(i,t){return qe(i.prev,i,i.next)<0?qe(i,t,i.next)>=0&&qe(i,i.prev,t)>=0:qe(i,t,i.prev)<0||qe(i,i.next,t)<0}function kx(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ad(i,t){const e=new yc(i.i,i.x,i.y),n=new yc(t.i,t.x,t.y),s=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function lh(i,t,e,n){const s=new yc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ao(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Hx(i,t,e,n){let s=0;for(let o=t,r=e-n;o<e;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}class Pi{static area(t){const e=t.length;let n=0;for(let s=e-1,o=0;o<e;s=o++)n+=t[s].x*t[o].y-t[o].x*t[s].y;return n*.5}static isClockWise(t){return Pi.area(t)<0}static triangulateShape(t,e){const n=[],s=[],o=[];hh(t),dh(n,t);let r=t.length;e.forEach(hh);for(let c=0;c<e.length;c++)s.push(r),r+=e[c].length,dh(n,e[c]);const a=Ex.triangulate(n,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function hh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function dh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Ln extends Re{constructor(t=new dn([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],o=[];for(let a=0,c=t.length;a<c;a++){const h=t[a];r(h)}this.setAttribute("position",new se(s,3)),this.setAttribute("uv",new se(o,2)),this.computeVertexNormals();function r(a){const c=[],h=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,l=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:l-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const f=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Gx;let _,w=!1,T,b,A,C;f&&(_=f.getSpacedPoints(d),w=!0,p=!1,T=f.computeFrenetFrames(d,!1),b=new W,A=new W,C=new W),p||(m=0,l=0,g=0,x=0);const S=a.extractPoints(h);let y=S.shape;const E=S.holes;if(!Pi.isClockWise(y)){y=y.reverse();for(let q=0,nt=E.length;q<nt;q++){const L=E[q];Pi.isClockWise(L)&&(E[q]=L.reverse())}}const U=Pi.triangulateShape(y,E),z=y;for(let q=0,nt=E.length;q<nt;q++){const L=E[q];y=y.concat(L)}function O(q,nt,L){return nt||console.error("THREE.ExtrudeGeometry: vec does not exist"),q.clone().addScaledVector(nt,L)}const F=y.length,V=U.length;function Y(q,nt,L){let Et,ft,zt;const yt=q.x-nt.x,Gt=q.y-nt.y,Pt=L.x-q.x,D=L.y-q.y,P=yt*yt+Gt*Gt,j=yt*D-Gt*Pt;if(Math.abs(j)>Number.EPSILON){const st=Math.sqrt(P),ht=Math.sqrt(Pt*Pt+D*D),ct=nt.x-Gt/st,Nt=nt.y+yt/st,Mt=L.x-D/ht,kt=L.y+Pt/ht,re=((Mt-ct)*D-(kt-Nt)*Pt)/(yt*D-Gt*Pt);Et=ct+yt*re-q.x,ft=Nt+Gt*re-q.y;const Ct=Et*Et+ft*ft;if(Ct<=2)return new mt(Et,ft);zt=Math.sqrt(Ct/2)}else{let st=!1;yt>Number.EPSILON?Pt>Number.EPSILON&&(st=!0):yt<-Number.EPSILON?Pt<-Number.EPSILON&&(st=!0):Math.sign(Gt)===Math.sign(D)&&(st=!0),st?(Et=-Gt,ft=yt,zt=Math.sqrt(P)):(Et=yt,ft=Gt,zt=Math.sqrt(P/2))}return new mt(Et/zt,ft/zt)}const at=[];for(let q=0,nt=z.length,L=nt-1,Et=q+1;q<nt;q++,L++,Et++)L===nt&&(L=0),Et===nt&&(Et=0),at[q]=Y(z[q],z[L],z[Et]);const it=[];let _t,St=at.concat();for(let q=0,nt=E.length;q<nt;q++){const L=E[q];_t=[];for(let Et=0,ft=L.length,zt=ft-1,yt=Et+1;Et<ft;Et++,zt++,yt++)zt===ft&&(zt=0),yt===ft&&(yt=0),_t[Et]=Y(L[Et],L[zt],L[yt]);it.push(_t),St=St.concat(_t)}for(let q=0;q<m;q++){const nt=q/m,L=l*Math.cos(nt*Math.PI/2),Et=g*Math.sin(nt*Math.PI/2)+x;for(let ft=0,zt=z.length;ft<zt;ft++){const yt=O(z[ft],at[ft],Et);rt(yt.x,yt.y,-L)}for(let ft=0,zt=E.length;ft<zt;ft++){const yt=E[ft];_t=it[ft];for(let Gt=0,Pt=yt.length;Gt<Pt;Gt++){const D=O(yt[Gt],_t[Gt],Et);rt(D.x,D.y,-L)}}}const xt=g+x;for(let q=0;q<F;q++){const nt=p?O(y[q],St[q],xt):y[q];w?(A.copy(T.normals[0]).multiplyScalar(nt.x),b.copy(T.binormals[0]).multiplyScalar(nt.y),C.copy(_[0]).add(A).add(b),rt(C.x,C.y,C.z)):rt(nt.x,nt.y,0)}for(let q=1;q<=d;q++)for(let nt=0;nt<F;nt++){const L=p?O(y[nt],St[nt],xt):y[nt];w?(A.copy(T.normals[q]).multiplyScalar(L.x),b.copy(T.binormals[q]).multiplyScalar(L.y),C.copy(_[q]).add(A).add(b),rt(C.x,C.y,C.z)):rt(L.x,L.y,u/d*q)}for(let q=m-1;q>=0;q--){const nt=q/m,L=l*Math.cos(nt*Math.PI/2),Et=g*Math.sin(nt*Math.PI/2)+x;for(let ft=0,zt=z.length;ft<zt;ft++){const yt=O(z[ft],at[ft],Et);rt(yt.x,yt.y,u+L)}for(let ft=0,zt=E.length;ft<zt;ft++){const yt=E[ft];_t=it[ft];for(let Gt=0,Pt=yt.length;Gt<Pt;Gt++){const D=O(yt[Gt],_t[Gt],Et);w?rt(D.x,D.y+_[d-1].y,_[d-1].x+L):rt(D.x,D.y,u+L)}}}K(),et();function K(){const q=s.length/3;if(p){let nt=0,L=F*nt;for(let Et=0;Et<V;Et++){const ft=U[Et];vt(ft[2]+L,ft[1]+L,ft[0]+L)}nt=d+m*2,L=F*nt;for(let Et=0;Et<V;Et++){const ft=U[Et];vt(ft[0]+L,ft[1]+L,ft[2]+L)}}else{for(let nt=0;nt<V;nt++){const L=U[nt];vt(L[2],L[1],L[0])}for(let nt=0;nt<V;nt++){const L=U[nt];vt(L[0]+F*d,L[1]+F*d,L[2]+F*d)}}n.addGroup(q,s.length/3-q,0)}function et(){const q=s.length/3;let nt=0;ot(z,nt),nt+=z.length;for(let L=0,Et=E.length;L<Et;L++){const ft=E[L];ot(ft,nt),nt+=ft.length}n.addGroup(q,s.length/3-q,1)}function ot(q,nt){let L=q.length;for(;--L>=0;){const Et=L;let ft=L-1;ft<0&&(ft=q.length-1);for(let zt=0,yt=d+m*2;zt<yt;zt++){const Gt=F*zt,Pt=F*(zt+1),D=nt+Et+Gt,P=nt+ft+Gt,j=nt+ft+Pt,st=nt+Et+Pt;At(D,P,j,st)}}}function rt(q,nt,L){c.push(q),c.push(nt),c.push(L)}function vt(q,nt,L){pt(q),pt(nt),pt(L);const Et=s.length/3,ft=v.generateTopUV(n,s,Et-3,Et-2,Et-1);Ut(ft[0]),Ut(ft[1]),Ut(ft[2])}function At(q,nt,L,Et){pt(q),pt(nt),pt(Et),pt(nt),pt(L),pt(Et);const ft=s.length/3,zt=v.generateSideWallUV(n,s,ft-6,ft-3,ft-2,ft-1);Ut(zt[0]),Ut(zt[1]),Ut(zt[3]),Ut(zt[1]),Ut(zt[2]),Ut(zt[3])}function pt(q){s.push(c[q*3+0]),s.push(c[q*3+1]),s.push(c[q*3+2])}function Ut(q){o.push(q.x),o.push(q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Vx(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new wc[s.type]().fromJSON(s)),new Ln(n,t.options)}}const Gx={generateTopUV:function(i,t,e,n,s){const o=t[e*3],r=t[e*3+1],a=t[n*3],c=t[n*3+1],h=t[s*3],d=t[s*3+1];return[new mt(o,r),new mt(a,c),new mt(h,d)]},generateSideWallUV:function(i,t,e,n,s,o){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],h=t[n*3],d=t[n*3+1],u=t[n*3+2],p=t[s*3],l=t[s*3+1],g=t[s*3+2],x=t[o*3],m=t[o*3+1],f=t[o*3+2];return Math.abs(a-d)<Math.abs(r-h)?[new mt(r,1-c),new mt(h,1-u),new mt(p,1-g),new mt(x,1-f)]:[new mt(a,1-c),new mt(d,1-u),new mt(l,1-g),new mt(m,1-f)]}};function Vx(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const o=i[n];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ts extends Re{constructor(t=.5,e=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],h=[],d=[];let u=t;const p=(e-t)/s,l=new W,g=new mt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){const f=o+m/n*r;l.x=u*Math.cos(f),l.y=u*Math.sin(f),c.push(l.x,l.y,l.z),h.push(0,0,1),g.x=(l.x/e+1)/2,g.y=(l.y/e+1)/2,d.push(g.x,g.y)}u+=p}for(let x=0;x<s;x++){const m=x*(n+1);for(let f=0;f<n;f++){const v=f+m,_=v,w=v+n+1,T=v+n+2,b=v+1;a.push(_,w,b),a.push(w,T,b)}}this.setIndex(a),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ts(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ni extends Re{constructor(t=new dn([new mt(0,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],o=[],r=[];let a=0,c=0;if(Array.isArray(t)===!1)h(t);else for(let d=0;d<t.length;d++)h(t[d]),this.addGroup(a,c,d),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new se(s,3)),this.setAttribute("normal",new se(o,3)),this.setAttribute("uv",new se(r,2));function h(d){const u=s.length/3,p=d.extractPoints(e);let l=p.shape;const g=p.holes;Pi.isClockWise(l)===!1&&(l=l.reverse());for(let m=0,f=g.length;m<f;m++){const v=g[m];Pi.isClockWise(v)===!0&&(g[m]=v.reverse())}const x=Pi.triangulateShape(l,g);for(let m=0,f=g.length;m<f;m++){const v=g[m];l=l.concat(v)}for(let m=0,f=l.length;m<f;m++){const v=l[m];s.push(v.x,v.y,0),o.push(0,0,1),r.push(v.x,v.y)}for(let m=0,f=x.length;m<f;m++){const v=x[m],_=v[0]+u,w=v[1]+u,T=v[2]+u;n.push(_,w,T),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Wx(e,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const r=e[t.shapes[s]];n.push(r)}return new Ni(n,t.curveSegments)}}function Wx(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Fe extends Re{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let h=0;const d=[],u=new W,p=new W,l=[],g=[],x=[],m=[];for(let f=0;f<=n;f++){const v=[],_=f/n;let w=0;f===0&&r===0?w=.5/e:f===n&&c===Math.PI&&(w=-.5/e);for(let T=0;T<=e;T++){const b=T/e;u.x=-t*Math.cos(s+b*o)*Math.sin(r+_*a),u.y=t*Math.cos(r+_*a),u.z=t*Math.sin(s+b*o)*Math.sin(r+_*a),g.push(u.x,u.y,u.z),p.copy(u).normalize(),x.push(p.x,p.y,p.z),m.push(b+w,1-_),v.push(h++)}d.push(v)}for(let f=0;f<n;f++)for(let v=0;v<e;v++){const _=d[f][v+1],w=d[f][v],T=d[f+1][v],b=d[f+1][v+1];(f!==0||r>0)&&l.push(_,w,b),(f!==n-1||c<Math.PI)&&l.push(w,T,b)}this.setIndex(l),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(x,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fe(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Vn extends Re{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],c=[],h=[],d=new W,u=new W,p=new W;for(let l=0;l<=n;l++)for(let g=0;g<=s;g++){const x=g/s*o,m=l/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),p.subVectors(u,d).normalize(),c.push(p.x,p.y,p.z),h.push(g/s),h.push(l/n)}for(let l=1;l<=n;l++)for(let g=1;g<=s;g++){const x=(s+1)*l+g-1,m=(s+1)*(l-1)+g-1,f=(s+1)*(l-1)+g,v=(s+1)*l+g;r.push(x,m,v),r.push(m,f,v)}this.setIndex(r),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class H extends Ks{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new he(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qh,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const uh={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Xx{constructor(t,e,n){const s=this;let o=!1,r=0,a=0,c;const h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(d){a++,o===!1&&s.onStart!==void 0&&s.onStart(d,r,a),o=!0},this.itemEnd=function(d){r++,s.onProgress!==void 0&&s.onProgress(d,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,u){return h.push(d,u),this},this.removeHandler=function(d){const u=h.indexOf(d);return u!==-1&&h.splice(u,2),this},this.getHandler=function(d){for(let u=0,p=h.length;u<p;u+=2){const l=h[u],g=h[u+1];if(l.global&&(l.lastIndex=0),l.test(d))return g}return null}}}const Zx=new Xx;class Xc{constructor(t){this.manager=t!==void 0?t:Zx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,o){n.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Xc.DEFAULT_MATERIAL_NAME="__DEFAULT";class Yx extends Xc{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=uh.get(t);if(r!==void 0)return o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0),r;const a=bo("img");function c(){d(),uh.add(t,this),e&&e(this),o.manager.itemEnd(t)}function h(u){d(),s&&s(u),o.manager.itemError(t),o.manager.itemEnd(t)}function d(){a.removeEventListener("load",c,!1),a.removeEventListener("error",h,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(t),a.src=t,a}}class qx extends Xc{constructor(t){super(t)}load(t,e,n,s){const o=new un,r=new Yx(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},n,s),o}}class Zc extends Ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new he(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Cd extends Zc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new he(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const _a=new Ie,fh=new W,ph=new W;class Rd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kc,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;fh.setFromMatrixPosition(t.matrixWorld),e.position.copy(fh),ph.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ph),e.updateMatrixWorld(),_a.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_a),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_a)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const mh=new Ie,co=new W,Ma=new W;class Kx extends Rd{constructor(){super(new Tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new mt(4,2),this._viewportCount=6,this._viewports=[new Ne(2,1,1,1),new Ne(0,1,1,1),new Ne(3,1,1,1),new Ne(1,1,1,1),new Ne(3,0,1,1),new Ne(1,0,1,1)],this._cubeDirections=[new W(1,0,0),new W(-1,0,0),new W(0,0,1),new W(0,0,-1),new W(0,1,0),new W(0,-1,0)],this._cubeUps=[new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,0,1),new W(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),co.setFromMatrixPosition(t.matrixWorld),n.position.copy(co),Ma.copy(n.position),Ma.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ma),n.updateMatrixWorld(),s.makeTranslation(-co.x,-co.y,-co.z),mh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mh)}}class Ar extends Zc{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Kx}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class $x extends Rd{constructor(){super(new ud(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Pd extends Zc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new $x}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class jx{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=gh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=gh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function gh(){return performance.now()}const xh=new Ie;class Yc{constructor(t,e,n=0,s=1/0){this.ray=new sd(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Bc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return xh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xh),this}intersectObject(t,e=!0,n=[]){return Sc(t,this,n,e),n.sort(vh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,o=t.length;s<o;s++)Sc(t[s],this,n,e);return n.sort(vh),n}}function vh(i,t){return i.distance-t.distance}function Sc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const o=i.children;for(let r=0,a=o.length;r<a;r++)Sc(o[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Pc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Pc);const zd=15.8905,qc=49.0945,Cr=6378137,Co=Math.PI/180,Id=Math.cos(qc*Co);function We(i,t){const e=(i-zd)*Co*Cr*Id,n=-(t-qc)*Co*Cr;return{x:e,z:n}}function Ld(i,t){const e=zd+i/(Co*Cr*Id),n=qc-t/(Co*Cr);return{lon:e,lat:n}}function dr(i){let t=1/0,e=-1/0,n=1/0,s=-1/0,o=0,r=0;for(const c of i)c.x<t&&(t=c.x),c.x>e&&(e=c.x),c.z<n&&(n=c.z),c.z>s&&(s=c.z),o+=c.x,r+=c.z;const a=i.length||1;return{minX:t,maxX:e,minZ:n,maxZ:s,width:e-t,depth:s-n,centerX:o/a,centerZ:r/a}}function wh(i){if(!i||i.length<3)return{centerX:0,centerZ:0,length:10,thickness:10,angle:0};let t=1/0,e=null;for(let n=0;n<i.length;n++){const s=i[n],o=i[(n+1)%i.length],r=o.x-s.x,a=o.z-s.z,c=Math.hypot(r,a);if(c<.2)continue;const h=r/c,d=a/c,u=-d,p=h;let l=1/0,g=-1/0,x=1/0,m=-1/0;for(const w of i){const T=w.x*h+w.z*d,b=w.x*u+w.z*p;T<l&&(l=T),T>g&&(g=T),b<x&&(x=b),b>m&&(m=b)}const f=g-l,v=m-x,_=f*v;if(_<t){t=_;const w=(l+g)/2,T=(x+m)/2,b=w*h+T*u,A=w*d+T*p,C=f>=v,S=C?f:v,y=C?v:f,E=C?h:u,U=Math.atan2(-(C?d:p),E);e={centerX:b,centerZ:A,length:S,thickness:y,angle:U}}}return e||{centerX:0,centerZ:0,length:10,thickness:10,angle:0}}const On=new Map;function Jx(i="house"){const t=`facade:${i}`;if(On.has(t))return On.get(t);const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d"),s={house:{wall:"#f8f6f0",trim:"#ffffff",window:"#334155",glass:"#64748b",plinth:"#a8a29e"},historic:{wall:"#faf5e8",trim:"#ffffff",window:"#451a03",glass:"#475569",plinth:"#78716c"},commercial:{wall:"#f5f5f4",trim:"#ffffff",window:"#0f172a",glass:"#38bdf8",plinth:"#475569"},apartments:{wall:"#f1f5f9",trim:"#ffffff",window:"#1e293b",glass:"#475569",plinth:"#64748b"},industrial:{wall:"#cbd5e1",trim:"#e2e8f0",window:"#1e293b",glass:"#334155",plinth:"#475569"},garage:{wall:"#e7e5e4",trim:"#f5f5f4",window:"#292524",glass:"#57534e",plinth:"#78716c"},hotel_opera:{wall:"#d5cebc",trim:"#f8fafc",window:"#1e293b",glass:"#4b6178",plinth:"#bfb7a3"},radnice:{wall:"#d6d0c4",trim:"#efe9da",window:"#1e293b",glass:"#3b4e63",plinth:"#a8a29e"}},o=s[i]||s.house;n.fillStyle=o.wall,n.fillRect(0,0,256,256);for(let a=0;a<900;a++){const c=a*73%256,h=a*137%256;n.fillStyle=a%2===0?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.04)",n.fillRect(c,h,3,3)}if(i==="industrial"){n.fillStyle="rgba(0,0,0,0.08)";for(let a=0;a<256;a+=16)n.fillRect(a,0,2,256);n.fillStyle=o.glass,n.fillRect(16,40,224,48),n.strokeStyle=o.trim,n.lineWidth=4,n.strokeRect(16,40,224,48)}else if(i==="garage"){n.fillStyle="#64748b",n.fillRect(42,70,172,168),n.strokeStyle=o.trim,n.lineWidth=5,n.strokeRect(42,70,172,168),n.fillStyle="rgba(0,0,0,0.18)";for(let a=90;a<230;a+=18)n.fillRect(46,a,164,3)}else if(i==="hotel_opera"){n.fillStyle="rgba(0,0,0,0.08)";for(let d=0;d<256;d+=64)n.fillRect(d,0,2,256);n.fillStyle=o.plinth,n.fillRect(0,232,256,24),n.fillStyle="rgba(0,0,0,0.1)",n.fillRect(0,230,256,3);const a=58,c=114;n.fillStyle=o.trim,n.fillRect(0,a-6,256,c+12);const h=n.createLinearGradient(0,a,0,a+c);h.addColorStop(0,o.glass),h.addColorStop(1,o.window),n.fillStyle=h,n.fillRect(0,a,256,c),n.fillStyle=o.trim;for(let d=0;d<256;d+=64)n.fillRect(d-3,a,6,c),n.fillRect(d+30,a,3,c);n.fillStyle="#9ca3af",n.fillRect(0,a+c+6,256,6)}else if(i==="radnice"){n.fillStyle=o.plinth,n.fillRect(0,224,256,32),n.fillStyle="rgba(0,0,0,0.08)",n.fillRect(0,222,256,3);for(const a of[26,98,170]){n.fillStyle=o.trim,n.fillRect(a-5,42,66,132),n.fillStyle="#8b5e34",n.fillRect(a-2,45,60,126);const c=n.createLinearGradient(a,48,a+54,168);c.addColorStop(0,o.glass),c.addColorStop(1,o.window),n.fillStyle=c,n.fillRect(a+2,48,52,120),n.fillStyle=o.trim,n.fillRect(a+26,48,4,120),n.fillRect(a+2,102,52,4)}n.fillStyle="#1d4ed8",n.fillRect(96,188,64,26),n.strokeStyle="#f8fafc",n.lineWidth=2,n.strokeRect(96,188,64,26)}else{n.fillStyle=o.plinth,n.fillRect(0,238,256,18);const a=i==="apartments"?68:54,c=i==="historic"?112:96,h=i==="historic"?58:68;for(const d of[34,152]){n.fillStyle=o.trim,n.fillRect(d-6,h-6,a+12,c+12);const u=n.createLinearGradient(d,h,d+a,h+c);u.addColorStop(0,o.glass),u.addColorStop(1,o.window),n.fillStyle=u,n.fillRect(d,h,a,c),n.fillStyle=o.trim,n.fillRect(d+a/2-2,h,4,c),n.fillRect(d,h+c*.45,a,4),n.fillStyle=o.plinth,n.fillRect(d-8,h+c+4,a+16,7)}}const r=new ke(e);return r.wrapS=$e,r.wrapT=$e,r.colorSpace=ge,r.repeat.set(1/6,1/3.2),On.set(t,r),r}function Oi(i="tile"){const t=`roof:${i}`;if(On.has(t))return On.get(t);const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d");if(i==="flat"){n.fillStyle="#64748b",n.fillRect(0,0,256,256);for(let o=0;o<1200;o++)n.fillStyle=o%2===0?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.07)",n.fillRect(o*59%256,o*97%256,3,3)}else{n.fillStyle="#c86042",n.fillRect(0,0,256,256);const o=20,r=24;for(let a=0;a*o<256;a++){const c=a*o,h=a%2*(r/2);for(let d=-1;d*r<256+r;d++){const u=d*r+h,p=(a*31+d*17&7)-3;n.fillStyle=p>0?`rgba(255,245,230,${p*.025})`:`rgba(30,10,5,${-p*.03})`,n.fillRect(u,c,r-2,o-2),n.fillStyle="rgba(20,8,4,0.28)",n.fillRect(u+r-2,c,2,o)}n.fillStyle="rgba(20,8,4,0.34)",n.fillRect(0,c+o-2,256,2)}}const s=new ke(e);return s.wrapS=$e,s.wrapT=$e,s.colorSpace=ge,s.anisotropy=4,s.repeat.set(1/3.2,1/3.2),On.set(t,s),s}function Qx(i="asphalt_plain"){const t=`road:${i}`;if(On.has(t))return On.get(t);const e=document.createElement("canvas");e.width=256,e.height=512;const n=e.getContext("2d");if(i==="footway"){n.fillStyle="#a3a8ae",n.fillRect(0,0,256,512);for(let o=0;o<1600;o++)n.fillStyle=o%2===0?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.06)",n.fillRect(o*73%256,o*139%512,3,3);n.fillStyle="rgba(40,48,58,0.22)";for(let o=0;o<512;o+=32)n.fillRect(0,o,256,2);n.fillRect(0,0,8,512),n.fillRect(248,0,8,512)}else if(i==="track"){n.fillStyle="#8b5e3c",n.fillRect(0,0,256,512);for(let o=0;o<2e3;o++)n.fillStyle=o%2===0?"rgba(255,235,205,0.07)":"rgba(30,18,8,0.12)",n.fillRect(o*67%256,o*113%512,4,4)}else{n.fillStyle=i==="asphalt_marked"?"#3d444e":"#4a525e",n.fillRect(0,0,256,512);for(let o=0;o<3200;o++)n.fillStyle=o%2===0?"rgba(255,255,255,0.045)":"rgba(10,14,20,0.09)",n.fillRect(o*53%256,o*197%512,2,2);n.fillStyle="rgba(15,20,28,0.12)",n.fillRect(46,0,44,512),n.fillRect(166,0,44,512),n.fillStyle="#7b838e",n.fillRect(0,0,8,512),n.fillRect(248,0,8,512),i==="asphalt_marked"&&(n.fillStyle="rgba(241,245,249,0.75)",n.fillRect(14,0,5,512),n.fillRect(237,0,5,512),n.fillStyle="rgba(248,250,252,0.86)",n.fillRect(124,32,8,192),n.fillRect(124,288,8,192))}const s=new ke(e);return s.wrapS=Ti,s.wrapT=$e,s.colorSpace=ge,s.anisotropy=4,s.repeat.set(1,1/12),On.set(t,s),s}function t1(){const i="terrain:grass";if(On.has(i))return On.get(i);const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");e.fillStyle="#e5ead8",e.fillRect(0,0,512,512);for(let s=0;s<6500;s++){const o=s*89%512,r=s*151%512;e.fillStyle=s%3===0?"rgba(255,255,255,0.08)":"rgba(45,65,30,0.07)",e.fillRect(o,r,4,4)}const n=new ke(t);return n.wrapS=$e,n.wrapT=$e,n.colorSpace=ge,n.anisotropy=4,n.repeat.set(360,360),On.set(i,n),n}function bc(i,t,e,n){const s=document.createElement("canvas");s.width=512,s.height=96;const o=s.getContext("2d");o.font="bold 34px system-ui, -apple-system, sans-serif";const r=o.measureText(i),c=Math.min(490,Math.max(140,r.width+28*2)),h=(512-c)/2;o.fillStyle="rgba(15, 23, 42, 0.82)",_h(o,h,14,c,64,16),o.fill(),o.strokeStyle="rgba(253, 230, 138, 0.75)",o.lineWidth=3,_h(o,h,14,c,64,16),o.stroke(),o.fillStyle="#f8fafc",o.textAlign="center",o.textBaseline="middle",o.fillText(i,256,47,460);const d=new ke(s);d.colorSpace=ge;const u=new wd({map:d,transparent:!0,depthWrite:!1}),p=new lx(u);return p.position.set(t,e,n),p.scale.set(18,3.4,1),p}function _h(i,t,e,n,s,o){i.beginPath(),i.moveTo(t+o,e),i.lineTo(t+n-o,e),i.quadraticCurveTo(t+n,e,t+n,e+o),i.lineTo(t+n,e+s-o),i.quadraticCurveTo(t+n,e+s,t+n-o,e+s),i.lineTo(t+o,e+s),i.quadraticCurveTo(t,e+s,t,e+s-o),i.lineTo(t,e+o),i.quadraticCurveTo(t,e,t+o,e),i.closePath()}const Mh=We(15.88279,49.10027);class e1{constructor(){this.enabled=!0,this.grid=null,this.mesh=null,this.meshSize=0,this.meshSegments=0,this.meshHeights=null,this.bridges=[],this.waterways=[],this.moatZones=[]}setMoatZones(t){this.moatZones=t||[],this.updateGeometry()}getMoatCarve(t,e){if(!this.moatZones.length)return 0;let n=0;for(let s=0;s<this.moatZones.length;s++){const o=this.moatZones[s];if(t<o.minX||t>o.maxX||e<o.minZ||e>o.maxZ)continue;let r=!1;const a=o.pts;for(let l=0,g=a.length-1;l<a.length;g=l++){const x=a[l].x,m=a[l].z,f=a[g].x,v=a[g].z;m>e!=v>e&&t<(f-x)*(e-m)/(v-m+1e-9)+x&&(r=!r)}if(!r)continue;let c=1/0;for(let l=0;l<a.length;l++){const g=a[l],x=a[(l+1)%a.length],m=x.x-g.x,f=x.z-g.z,v=m*m+f*f,_=v>1e-6?Math.max(0,Math.min(1,((t-g.x)*m+(e-g.z)*f)/v)):0,w=g.x+_*m,T=g.z+_*f,b=(t-w)*(t-w)+(e-T)*(e-T);b<c&&(c=b)}const h=Math.sqrt(c),d=Math.min(1,h/o.rampWidth),p=d*d*(3-2*d)*o.depth;p>n&&(n=p)}return n}setWaterways(t){this.waterways=t||[],this.updateGeometry()}getWaterwayCarve(t,e){if(!this.waterways.length)return{depth:0,bankT:0};let n=0,s=0;for(let o=0;o<this.waterways.length;o++){const r=this.waterways[o];if(t<r.minX||t>r.maxX||e<r.minZ||e>r.maxZ)continue;let a=1/0;for(let h=0;h<r.segs.length;h++){const d=r.segs[h],u=t-d.ax,p=e-d.az,l=Math.max(0,Math.min(1,(u*d.dx+p*d.dz)/d.lenSq)),g=d.ax+l*d.dx,x=d.az+l*d.dz,m=(t-g)*(t-g)+(e-x)*(e-x);m<a&&(a=m)}const c=r.halfWidth+r.bankWidth;if(a<c*c){const h=Math.sqrt(a);let d=0;if(h<=r.halfWidth)d=1;else{const p=(h-r.halfWidth)/r.bankWidth;d=1-p*p*(3-2*p)}const u=d*r.depth;u>n&&(n=u),d>s&&(s=d)}}return{depth:n,bankT:s}}addBridgeSurface({ax:t,az:e,bx:n,bz:s,halfWidth:o,getHeightAtT:r}){const a=n-t,c=s-e,h=a*a+c*c;h<1e-4||this.bridges.push({ax:t,az:e,bx:n,bz:s,dx:a,dz:c,lenSq:h,len:Math.sqrt(h),halfWidth:o,getHeightAtT:r})}async loadOptionalDem(t="terrain.json"){const e=[t,"/"+t.replace(/^\/+/,""),"game/dist/"+t.replace(/^\/+/,""),"/game/dist/"+t.replace(/^\/+/,"")];for(const n of e)try{const s=await fetch(n);if(!s.ok)continue;const o=await s.json();if(!o||!Array.isArray(o.heights)||!o.cols||!o.rows)continue;const r=o.baseElevation??0,a=new Float32Array(o.heights.length);for(let c=0;c<o.heights.length;c++)a[c]=o.heights[c]-r;return this.grid={minX:o.minX,maxX:o.maxX,minZ:o.minZ,maxZ:o.maxZ,cols:o.cols,rows:o.rows,heights:a},!0}catch{}return!1}getHeight(t,e){if(!this.enabled)return 0;let n;if(this.grid)n=this.sampleGrid(t,e);else{const s=Math.abs((t-100)*.65+(e-40)*.76),o=Math.min(26,Math.pow(s/260,1.45)*9.5),r=Math.sin(t*.0032)*Math.cos(e*.0028)*3.8+Math.sin((t+e)*.0065)*1.4,a=Math.hypot(t,e),c=Math.min(1,Math.max(.15,(a-120)/350)),h=(t-Mh.x)**2+(e-Mh.z)**2,d=11*Math.exp(-h/200);n=(o+r)*c+d}return this.waterways.length&&(n-=this.getWaterwayCarve(t,e).depth),this.moatZones.length&&(n-=this.getMoatCarve(t,e)),n}sampleGrid(t,e){const n=this.grid,s=Math.max(0,Math.min(1,(t-n.minX)/(n.maxX-n.minX))),o=Math.max(0,Math.min(1,(e-n.minZ)/(n.maxZ-n.minZ))),r=s*(n.cols-1),a=o*(n.rows-1),c=Math.floor(r),h=Math.floor(a),d=Math.min(n.cols-1,c+1),u=Math.min(n.rows-1,h+1),p=r-c,l=a-h,g=n.heights[h*n.cols+c],x=n.heights[h*n.cols+d],m=n.heights[u*n.cols+c],f=n.heights[u*n.cols+d],v=g*(1-p)+x*p,_=m*(1-p)+f*p;return v*(1-l)+_*l}_mapAxis(t,e){const n=Math.abs(t);return Math.sign(t)*(.18*n+.82*n*n)*e}_unmapAxis(t,e){const n=Math.min(1,Math.abs(t)/e),s=(-.18+Math.sqrt(.18*.18+4*.82*n))/(2*.82);return Math.sign(t)*s}createMesh(t=3600,e=128){const n=new je(t,t,e,e);n.rotateX(-Math.PI/2);const s=t*.5,o=n.attributes.position,r=e+1;for(let c=0;c<=e;c++){const h=c/e*2-1,d=this._mapAxis(h,s);for(let u=0;u<=e;u++){const p=u/e*2-1,l=this._mapAxis(p,s),g=c*r+u;o.setX(g,l),o.setZ(g,d)}}this.geometry=n,this.meshSize=t,this.meshSegments=e,this.meshHeights=new Float32Array((e+1)*(e+1)),this.updateGeometry();const a=new H({map:t1(),vertexColors:!0,roughness:.94,metalness:.01});return this.mesh=new M(n,a),this.mesh.receiveShadow=!0,this.mesh}getSurfaceHeight(t,e,n=null){if(!this.enabled)return 0;let s;if(!this.meshHeights||!this.meshSegments||!this.meshSize)s=this.getHeight(t,e);else{const o=this.meshSize*.5,r=this.meshSegments;if(Math.abs(t)>=o||Math.abs(e)>=o)s=this.getHeight(t,e);else{const a=(this._unmapAxis(t,o)+1)*.5*r,c=(this._unmapAxis(e,o)+1)*.5*r,h=Math.min(r-1,Math.max(0,Math.floor(a))),d=Math.min(r-1,Math.max(0,Math.floor(c))),u=a-h,p=c-d,l=r+1,g=this.meshHeights[d*l+h],x=this.meshHeights[d*l+(h+1)],m=this.meshHeights[(d+1)*l+h],f=this.meshHeights[(d+1)*l+(h+1)];u+p<=1?s=g+u*(x-g)+p*(m-g):s=f+(1-u)*(m-f)+(1-p)*(x-f)}}for(let o=0;o<this.bridges.length;o++){const r=this.bridges[o],a=t-r.ax,c=e-r.az,h=(a*r.dx+c*r.dz)/r.lenSq;if(h>=-.02&&h<=1.02&&Math.abs(a*-r.dz+c*r.dx)/r.len<=r.halfWidth){const u=r.getHeightAtT(Math.max(0,Math.min(1,h)));u>s&&(n===null||n>=u-1.4)&&(s=u)}}return s}updateGeometry(){if(!this.geometry)return;const t=this.geometry.attributes.position,e=new Float32Array(t.count*3),n=new he;for(let s=0;s<t.count;s++){const o=t.getX(s),r=t.getZ(s),a=this.getHeight(o,r);t.setY(s,a),this.meshHeights&&(this.meshHeights[s]=a);const c=Math.max(0,Math.min(1,a/75));let h=.32+c*.14,d=.48+c*.1,u=.26+c*.08;const p=o>=-285&&o<=205&&r>=50&&r<=490;if(p?n.setHex(1409085):n.setRGB(h,d,u),this.moatZones.length){const l=this.getMoatCarve(o,r);if(l>.25){const g=Math.min(1,l/3.4);n.lerp(new he(1988130),g)}}if(this.waterways.length){const l=this.getWaterwayCarve(o,r).bankT;if(l>(p?.55:.05)){const x=p?(l-.55)/.45:l;n.lerp(new he(p?1467700:6050630),x)}}e[s*3]=n.r,e[s*3+1]=n.g,e[s*3+2]=n.b}this.geometry.setAttribute("color",new ln(e,3)),t.needsUpdate=!0,this.geometry.computeVertexNormals()}}function Rs(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,c=new Re;let h=0;for(let d=0;d<i.length;++d){const u=i[d];let p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const l in u.attributes){if(!n.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+l+'" attribute exists among all geometries, or in none of them.'),null;o[l]===void 0&&(o[l]=[]),o[l].push(u.attributes[l]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const l in u.morphAttributes){if(!s.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;r[l]===void 0&&(r[l]=[]),r[l].push(u.morphAttributes[l])}if(t){let l;if(e)l=u.index.count;else if(u.attributes.position!==void 0)l=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,l,d),h+=l}}if(e){let d=0;const u=[];for(let p=0;p<i.length;++p){const l=i[p].index;for(let g=0;g<l.count;++g)u.push(l.getX(g)+d);d+=i[p].attributes.position.count}c.setIndex(u)}for(const d in o){const u=yh(o[d]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,u)}for(const d in r){const u=r[d][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let p=0;p<u;++p){const l=[];for(let x=0;x<r[d].length;++x)l.push(r[d][x][p]);const g=yh(l);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(g)}}return c}function yh(i){let t,e,n,s=-1,o=0;for(let h=0;h<i.length;++h){const d=i[h];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=d.itemSize),e!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=d.count*e}const r=new t(o),a=new ln(r,e,n);let c=0;for(let h=0;h<i.length;++h){const d=i[h];if(d.isInterleavedBufferAttribute){const u=c/e;for(let p=0,l=d.count;p<l;p++)for(let g=0;g<e;g++){const x=d.getComponent(p,g);a.setComponent(p+u,g,x)}}else r.set(d.array,c);c+=d.count*e}return s!==void 0&&(a.gpuType=s),a}class Dd{constructor(t=25){this.cellSize=t,this.cells=new Map,this.colliders=[]}clear(){this.cells.clear(),this.colliders=[]}addBuilding(t){const e=this.colliders.length;this.colliders.push(t);const n=Math.floor(t.minX/this.cellSize),s=Math.floor(t.maxX/this.cellSize),o=Math.floor(t.minZ/this.cellSize),r=Math.floor(t.maxZ/this.cellSize);for(let a=n;a<=s;a++)for(let c=o;c<=r;c++){const h=`${a},${c}`;let d=this.cells.get(h);d||(d=[],this.cells.set(h,d)),d.push(e)}}queryCircle(t,e,n){const s=Math.floor((t-n)/this.cellSize),o=Math.floor((t+n)/this.cellSize),r=Math.floor((e-n)/this.cellSize),a=Math.floor((e+n)/this.cellSize),c=new Set,h=[];for(let d=s;d<=o;d++)for(let u=r;u<=a;u++){const p=this.cells.get(`${d},${u}`);if(p)for(const l of p)c.has(l)||(c.add(l),h.push(this.colliders[l]))}return h}getRoofHeightAt(t,e){let n=-1/0;const s=this.queryCircle(t,e,.5);for(const o of s)o.roofY===void 0||o.skipRoofBox||t<o.minX||t>o.maxX||e<o.minZ||e>o.maxZ||(o.points&&o.points.length>=3?Ec(t,e,o.points)&&o.roofY>n&&(n=o.roofY):o.roofY>n&&(n=o.roofY));return n}resolveCircle(t,e,n,s=null){let o=t,r=e,a=!1,c=0,h=0;for(let d=0;d<3;d++){let u=!1;const p=this.queryCircle(o,r,n+1.5);for(const l of p)if(!(s!==null&&l.roofY!==void 0&&s>=l.roofY-.6)&&!(o+n<l.minX||o-n>l.maxX||r+n<l.minZ||r-n>l.maxZ))if(l.points&&l.points.length>=3){const g=n1(o,r,n,l.points);g&&(o+=g.dx,r+=g.dz,a=!0,u=!0,c=g.nx,h=g.nz)}else{const g=Math.max(l.minX,Math.min(o,l.maxX)),x=Math.max(l.minZ,Math.min(r,l.maxZ)),m=o-g,f=r-x,v=m*m+f*f;if(v<n*n){const _=Math.sqrt(v)||1e-4,w=n-_,T=m/_,b=f/_;o+=T*w,r+=b*w,a=!0,u=!0,c=T,h=b}}if(!u)break}return{x:o,z:r,collided:a,normalX:c,normalZ:h}}}function Ec(i,t,e){let n=!1;for(let s=0,o=e.length-1;s<e.length;o=s++){const r=e[s].x,a=e[s].z,c=e[o].x,h=e[o].z;a>t!=h>t&&i<(c-r)*(t-a)/(h-a+1e-9)+r&&(n=!n)}return n}function n1(i,t,e,n){let s=1/0,o=i,r=t,a=0,c=0,h=1,d=0;for(let m=0;m<n.length;m++){const f=n[m],v=n[(m+1)%n.length],_=v.x-f.x,w=v.z-f.z,T=_*_+w*w;if(T<1e-8)continue;const b=Math.max(0,Math.min(1,((i-f.x)*_+(t-f.z)*w)/T)),A=f.x+b*_,C=f.z+b*w,S=i-A,y=t-C,E=S*S+y*y;E<s&&(s=E,o=A,r=C,a=f.x,c=f.z,h=v.x,d=v.z)}const u=Ec(i,t,n);if(!u&&s>=e*e)return null;const p=Math.sqrt(s);let l,g;if(p>1e-5)l=(i-o)/p,g=(t-r)/p,u&&(l=-l,g=-g);else{const m=h-a,f=d-c,v=Math.hypot(m,f)||1;l=-f/v,g=m/v,Ec(i+l*.05,t+g*.05,n)&&(l=-l,g=-g)}if(u){const m=e+p;return{dx:l*m,dz:g*m,nx:l,nz:g}}const x=e-p;return{dx:l*x,dz:g*x,nx:l,nz:g}}const os={namesti:{label:"Náměstí Míru",lon:15.8929,lat:49.09445},zamek:{label:"Zámek Jaroměřice nad Rokytnou",lon:15.89195,lat:49.09338},kostel:{label:"Kostel sv. Markéty",lon:15.891,lat:49.0939},radnice:{label:"Radnice",lon:15.8932,lat:49.094},ebott:{label:"Hora Ebott",lon:15.88279,lat:49.10027},bonov:{label:"Boňov",lon:15.9186,lat:49.1178},ohrazenice:{label:"Ohrazenice",lon:15.8911,lat:49.0557},popovice:{label:"Popovice",lon:15.8603,lat:49.0978},prilozany:{label:"Příložany",lon:15.9295,lat:49.102},ratiborice:{label:"Ratibořice",lon:15.9079,lat:49.1326},vacenovice:{label:"Vacenovice",lon:15.8682,lat:49.1225},blatnice:{label:"Blatnice",lon:15.87025,lat:49.06941},bohusice:{label:"Bohušice",lon:15.85232,lat:49.08532},lesunky:{label:"Lesůňky",lon:15.84157,lat:49.10775},lukov:{label:"Lukov",lon:15.832,lat:49.073},pristpo:{label:"Příštpo",lon:15.938,lat:49.072}};function i1(i,t,e){const n=((t==null?void 0:t.name)||"").toLowerCase();if(i==="way/92440227"||(t==null?void 0:t.historic)==="castle"||n.includes("zámek"))return"zamek";if(i==="way/92440224"||(t==null?void 0:t.building)==="church"||n.includes("markét"))return"kostel";if(i==="way/322209817"||(t==null?void 0:t.building)==="chapel"&&n.includes("vít"))return"kaple_ohrazenice";if(i==="way/358380911"||(t==null?void 0:t.building)==="school"&&n.includes("březin"))return"zs_breziny";if(i==="way/113942423")return"hotel_opera";if(i==="way/358381165")return"od_rokyta";if(i==="way/127708726"||n.includes("radnice"))return"radnice";if(i==="way/358381087"||(t==null?void 0:t.building)==="chapel"&&n.includes("kateřin"))return"kaple_katerina";if(i==="way/380109231"||(t==null?void 0:t.building)==="chapel"&&n.includes("antonín"))return"kaple_popovice";if(i==="way/380110467")return"kaple_prilozany";if(i==="way/358380946")return"kaple_josef";if(i==="way/358382939")return"stara_zbrojnice";if(i==="way/831217442"||(t==null?void 0:t.amenity)==="fire_station"||n.includes("hasiči"))return"nova_zbrojnice";if(i==="way/379154516"||(t==null?void 0:t.amenity)==="bus_station"||n.includes("autobusové nádraží"))return"autobusove_nadrazi";const s=We(15.8825,49.0985);return(t==null?void 0:t.railway)==="station"||n.includes("nádraží")||Math.hypot(e.x-s.x,e.z-s.z)<35?"nadrazi":null}function s1(i,t,e,n=null,s=null){const o=new jt,r=i==="zamek"?125.87:n&&["nova_zbrojnice","stara_zbrojnice","autobusove_nadrazi","hotel_opera","od_rokyta","k_raji_405","radnice"].includes(i)?n.centerX:t.centerX,a=i==="zamek"?85.97:n&&["nova_zbrojnice","stara_zbrojnice","autobusove_nadrazi","hotel_opera","od_rokyta","k_raji_405","radnice"].includes(i)?n.centerZ:t.centerZ;if(o.position.set(r,e,a),i==="zamek"?o1(o,t,r,a,e,s):i==="kostel"?r1(o,t):i==="radnice"||(i==="stara_zbrojnice"?p1(o,t,n):i==="nova_zbrojnice"?m1(o,t,n):i==="nadrazi"?a1(o,t):i==="autobusove_nadrazi"?f1(o,t,n):i==="kaple_ohrazenice"?c1(o,t):i==="zs_breziny"?l1(o,t):i==="kaple_katerina"?h1(o,t):i==="kaple_popovice"?d1(o,t):i==="kaple_prilozany"?u1(o,t):i==="kaple_josef"?w1(o,t):i==="hotel_opera"?g1(o,t,n):i==="od_rokyta"?x1(o,t,n):i==="zdravotni_stredisko"?v1(o,t):i==="k_raji_405"&&_1(o,t,n)),i!=="zamek"&&n){const c=new H({color:9142642,roughness:.9}),h=5.4,d=new N(n.length*.92,h,n.width*.92),u=new M(d,c);u.position.set(0,-h/2+.15,0),u.rotation.y=-n.angle,o.add(u)}return o.traverse(c=>{c.isMesh&&(c.castShadow=!0,c.receiveShadow=!0)}),o}function o1(i,t,e=125.87,n=85.97,s=0,o=null){i.rotation.y=-.2888;const a=Math.max(66,Math.min(92,t.width*.94)),c=Math.max(46,Math.min(72,t.depth*.92)),h=(St,xt,K,et,ot)=>{if(!o)return;const rt=Math.cos(-.2888),vt=Math.sin(-.2888),At=K*.5,pt=et*.5,Ut=[[-At,-pt],[At,-pt],[At,pt],[-At,pt]].map(([L,Et])=>{const ft=St+L,zt=xt+Et;return{x:e+ft*rt+zt*vt,z:n-ft*vt+zt*rt}}),q=Ut.map(L=>L.x),nt=Ut.map(L=>L.z);o.addBuilding({minX:Math.min(...q),maxX:Math.max(...q),minZ:Math.min(...nt),maxZ:Math.max(...nt),roofY:s+ot,points:Ut})},d=new H({color:16043883,roughness:.76}),u=new H({color:14264120,roughness:.78}),p=new H({color:16710119,roughness:.68}),l=new H({map:Oi("tile"),color:12730636,roughness:.65}),g=new H({color:1976635,roughness:.3,metalness:.2}),x=new H({color:4531993,roughness:.75}),m={wallMat:d,ochreDarkMat:u,trimMat:p,roofMat:l,winMat:g,shutterMat:x,addZamekCollider:h},f=15.2,v=12.5;ur(i,0,0,a,v,f,4.6,!0,m,{longBays:11,endBays:3});const w=16.5,T=v+3.2,b=f+2.4,A=new M(new N(w,b,T),d);A.position.set(0,b/2,0),i.add(A);const C=new M(new N(w+.4,7.4,T+.4),u);C.position.set(0,-1.5,0),i.add(C);for(const St of[1.6,5.2,10,14.5,b]){const xt=new M(new N(w+.5,.5,T+.5),p);xt.position.set(0,St,0),i.add(xt)}for(const St of[-1,1]){const xt=St*(T/2+.06);for(let K=0;K<4;K++){const et=-w/2+.8+K*((w-1.6)/3),ot=new M(new N(.95,b,.35),u);ot.position.set(et,b/2,xt),i.add(ot)}for(let K=-1;K<=1;K++){const et=K*4.6;if(K===0){const rt=new M(new N(2.4,3.8,.35),g);rt.position.set(et,1.9,xt),i.add(rt)}else Os(i,et,3,xt,0,m,!1);Os(i,et,7.6,xt,0,m,!0),Os(i,et,12.2,xt,0,m,!1);const ot=new M(new N(1.7,2.2,.3),g);ot.position.set(et,16,xt),i.add(ot)}}const S=Bn(w+.6,T+.6,4,!1,l);S.position.set(0,b,0),i.add(S);for(const St of[-1,1]){const xt=zi(w-.4,3.7,p);xt.position.set(0,b,St*(T/2+.14)),St<0&&(xt.rotation.y=Math.PI),i.add(xt)}const y=c*.44,E=a*.36,I=v/2+y/2-1;for(const St of[-1,1]){const xt=St*E;ur(i,xt,I,v,y,f-.6,3.8,!1,m,{longBays:7,endBays:3,addFrontPortal:!0,addAtticPanels:!0});const K=zi(v-.4,3.5,p);K.position.set(xt,f+2.4,I+y/2+.12),i.add(K)}const U=c*.38,z=-(v/2+U/2-1);for(const St of[-1,1]){const xt=St*E;ur(i,xt,z,v,U,f-1.2,3.8,!1,m,{longBays:6,endBays:3,addAtticPanels:!0});const K=zi(v-.4,3.5,p);K.position.set(xt,f+1.8,z-U/2-.12),K.rotation.y=Math.PI,i.add(K)}const O=z-U/2+1.5,F=8;for(const St of[-1,1]){const xt=new M(new N(1.4,4.2+F,1.4),p);xt.position.set(St*4.5,(4.2-F)*.5,O),i.add(xt),h(St*4.5,O,1.4,1.4,4.2)}const V=E-v/2-5,Y=(E-v/2+4.5)/2,at=new M(new N(V,1.6+F,.7),p);at.position.set(-Y,(1.6-F)*.5,O),i.add(at),h(-Y,O,V,.7,1.6);const it=at.clone();it.position.x=Y,i.add(it),h(Y,O,V,.7,1.6);const _t=16;ur(i,-a/2-_t/2+2,-2,_t,10.5,12.2,3.4,!0,m,{longBays:3,endBays:2})}function Os(i,t,e,n,s,o,r=!1){const a=new jt;a.position.set(t,e,n),a.rotation.y=s;const c=new M(new N(1.9,2.7,.18),o.trimMat);a.add(c);const h=new M(new N(1.35,2.25,.24),r?o.shutterMat:o.winMat);if(a.add(h),r){const d=new M(new N(2.2,.3,.34),o.trimMat);d.position.y=1.5,a.add(d)}i.add(a)}function ur(i,t,e,n,s,o,r,a,c,h={}){var b;const{wallMat:d,ochreDarkMat:u,trimMat:p,roofMat:l}=c,g=h.addAtticPanels?o+3:o,x=new M(new N(n,g,s),d);x.position.set(t,g/2,e),i.add(x),(b=c.addZamekCollider)==null||b.call(c,t,e,n,s,g);const m=new M(new N(n+.4,7.4,s+.4),u);m.position.set(t,-1.5,e),i.add(m);for(const A of[2.3,6.4,10.6,o-.15,g-.15]){if(A>g)continue;const C=new M(new N(n+.5,.38,s+.5),p);C.position.set(t,A,e),i.add(C)}const f=Bn(n+.8,s+.8,r,a,l);f.position.set(t,g,e),i.add(f);const v=new M(new N(1.2,r+1.4,1.2),p);v.position.set(t+(a?n*.22:0),g+(r+1.4)/2,e+(a?0:s*.2)),i.add(v);const _=[4.3,8.5,12.6].filter(A=>A+1.5<=o),w=h.longBays||7;if(a){const A=(n-3.6)/w;for(let C=0;C<w;C++){const S=t-(w-1)*A/2+C*A;for(const y of[-1,1]){const E=e+y*(s/2+.05);_.forEach((I,U)=>Os(i,S,I,E,0,c,U===1))}}}else{const A=(s-3.6)/w;for(let C=0;C<w;C++){const S=e-(w-1)*A/2+C*A;for(const y of[-1,1]){const E=t+y*(n/2+.05);_.forEach((I,U)=>Os(i,E,I,S,Math.PI/2,c,U===1))}}}const T=h.endBays||3;if(!a){const A=(n-2.6)/T;for(const C of[-1,1]){const S=e+C*(s/2+.05);for(let y=0;y<=T;y++){const E=t-n/2+.65+y*((n-1.3)/T),I=new M(new N(.75,g-2.3,.26),u);I.position.set(E,2.3+(g-2.3)/2,S),i.add(I)}for(let y=0;y<T;y++){const E=t-(T-1)*A/2+y*A;if(_.forEach((I,U)=>Os(i,E,I,S,0,c,U===1)),h.addAtticPanels){const I=new M(new N(2.2,2.1,.2),p);I.position.set(E,o+1.45,S),i.add(I)}}if(h.addFrontPortal&&C>0){const y=new M(new N(2.1,2.1,.28),c.winMat);y.position.set(t,1.05,S),i.add(y)}}}}function Bn(i,t,e,n,s){const o=i/2,r=t/2,a=new dn;if(n){a.moveTo(-r,0),a.lineTo(r,0),a.lineTo(0,e),a.closePath();const h=new Ln(a,{depth:i,bevelEnabled:!1});return h.rotateY(Math.PI/2),h.translate(-o,0,0),new M(h,s)}a.moveTo(-o,0),a.lineTo(o,0),a.lineTo(0,e),a.closePath();const c=new Ln(a,{depth:t,bevelEnabled:!1});return c.translate(0,0,-r),new M(c,s)}function zi(i,t,e){const n=i/2,s=new dn;s.moveTo(-n,0),s.lineTo(n,0),s.lineTo(0,t),s.closePath();const o=new Ni(s);return new M(o,e)}function r1(i,t){const e=Math.max(22,Math.min(34,t.width*.88)),n=Math.max(30,Math.min(46,t.depth*.88)),s=e*.48,o=Math.max(s*.94,n*.46),r=new H({color:16446432,roughness:.78}),a=new H({color:14854203,roughness:.74}),c=new H({color:3883596,roughness:.48,metalness:.25}),h=new H({color:5397352,roughness:.45,metalness:.3}),d=new H({color:1976635,roughness:.35,metalness:.2}),u=new H({color:16436245,roughness:.25,metalness:.8});new H({color:16317180,roughness:.3});const p=.24,l=-Math.PI/2+p,g=Math.PI*2-p*2,x=new M(new Ft(s+.5,s+.7,7.4,24,1,!0,l,g),a);x.scale.set(1,1,o/s),x.position.set(0,-1.3,-n*.04),i.add(x);const m=new M(new Ft(s+.52,s+.52,.35,24,1,!1,l,g),a);m.scale.set(1,1,o/s),m.position.set(0,2.25,-n*.04),i.add(m);const f=14.5,v=new M(new Ft(s,s,f,24,1,!0,l,g),r);v.scale.set(1,1,o/s),v.position.set(0,2.4+f/2,-n*.04),i.add(v);const _=document.createElement("canvas");_.width=512,_.height=256;const w=_.getContext("2d");w.fillStyle="#e7d8c5",w.fillRect(0,0,512,256);const T=w.createLinearGradient(0,0,0,72);T.addColorStop(0,"#c29b70"),T.addColorStop(.5,"#9f7b65"),T.addColorStop(1,"#d8c3a5"),w.fillStyle=T,w.fillRect(0,0,512,72);for(let k=0;k<4;k++){const B=k*128;w.fillStyle="#b98374",w.fillRect(B+6,72,24,184),w.fillStyle="#d4af37",w.fillRect(B+4,72,28,12),w.fillStyle="#5c4033",w.fillRect(B+48,110,54,95)}const b=new ke(_);b.wrapS=$e,b.colorSpace=ge,b.repeat.set(3,1);const A=new H({map:b,roughness:.72,side:en}),C=new M(new Ft(s-.55,s-.55,f+2.4,24,1,!0,l,g),A);C.scale.set(1,1,o/s),C.position.set(0,(f+2.4)/2,-n*.04),i.add(C);const S=12;for(let k=0;k<S;k++){const B=k/S*Math.PI*2;if(k!==6){const Xt=Math.cos(B)*s,Dt=-n*.04+Math.sin(B)*o,It=new M(new N(1.15,f,.7),a);It.position.set(Xt,2.4+f/2,Dt),It.rotation.y=-B+Math.PI/2,i.add(It)}const X=B+Math.PI/S,tt=Math.cos(X)*(s-.05),lt=-n*.04+Math.sin(X)*(o-.05),dt=new M(new N(1.7,4.4,.4),d);dt.position.set(tt,10.5,lt),dt.rotation.y=-X+Math.PI/2,i.add(dt)}const y=new M(new Ft(s+.8,s+.4,1.2,24),a);y.scale.set(1,1,o/s),y.position.set(0,17.3,-n*.04),i.add(y);const E=s*.82,I=o*.82,U=new H({color:16446432,roughness:.75,side:_e}),z=new M(new Ft(E,E,5.2,24,1,!0),U);z.scale.set(1,1,I/E),z.position.set(0,20.5,-n*.04),i.add(z);for(let k=0;k<10;k++){const B=k/10*Math.PI*2,X=Math.cos(B)*E,tt=-n*.04+Math.sin(B)*I,lt=new M(new N(1.5,3,.4),d);lt.position.set(X,20.5,tt),lt.rotation.y=-B+Math.PI/2,i.add(lt)}const O=new M(new Ft(E+.6,E+.2,.9,24),a);O.scale.set(1,1,I/E),O.position.set(0,23.3,-n*.04),i.add(O);const F=new jt;F.position.set(0,23.6,-n*.04),F.scale.set(1,1.05,I/E);const V=new M(new Fe(E*.98,24,14,0,Math.PI*2,0,Math.PI*.5),c);F.add(V);const Y=document.createElement("canvas");Y.width=512,Y.height=512;const at=Y.getContext("2d"),it=at.createRadialGradient(256,256,24,256,256,256);it.addColorStop(0,"#fef3c7"),it.addColorStop(.35,"#e6b87d"),it.addColorStop(.7,"#9c6b4e"),it.addColorStop(1,"#6b4c3b"),at.fillStyle=it,at.fillRect(0,0,512,512),at.strokeStyle="rgba(250, 204, 21, 0.45)",at.lineWidth=6;for(let k=80;k<=230;k+=50)at.beginPath(),at.arc(256,256,k,0,Math.PI*2),at.stroke();const _t=new ke(Y);_t.colorSpace=ge;const St=new H({map:_t,roughness:.7,side:en}),xt=new M(new Fe(E*.94,24,14,0,Math.PI*2,0,Math.PI*.5),St);F.add(xt);for(let k=0;k<12;k++){const B=k/12*Math.PI*2,X=new M(new Vn(E*.985,.22,6,16,Math.PI*.5),h);X.rotation.y=B,F.add(X)}i.add(F);const K=23.6+E*1.05,et=new M(new Ft(2.7,2.9,1,12),a);et.position.set(0,K-.3,-n*.04),i.add(et);const ot=new M(new Ft(2.3,2.4,4.4,12),r);ot.position.set(0,K+2.2,-n*.04),i.add(ot);for(let k=0;k<6;k++){const B=k/6*Math.PI*2,X=new M(new N(.9,2.4,.3),d);X.position.set(Math.cos(B)*2.25,K+2.2,-n*.04+Math.sin(B)*2.25),X.rotation.y=-B+Math.PI/2,i.add(X)}const rt=new M(new Ft(2.65,2.4,.55,12),a);rt.position.set(0,K+4.4,-n*.04),i.add(rt);const vt=Fr(2.8,4.2,c);vt.position.set(0,K+4.3,-n*.04),i.add(vt);const At=Fn(2.2,u);At.position.set(0,K+8.5,-n*.04),i.add(At);const pt=7.8,Ut=32.5,q=-s*.96,nt=o*.92,L=-n*.04,Et=()=>{const k=document.createElement("canvas");k.width=256,k.height=256;const B=k.getContext("2d");B.fillStyle="#e2a83b",B.fillRect(0,0,256,256),B.fillStyle="rgba(120, 72, 10, 0.28)";for(let tt=16;tt<256;tt+=32)B.fillRect(0,tt,256,3);B.fillStyle="rgba(255, 240, 195, 0.22)";for(let tt=19;tt<256;tt+=32)B.fillRect(0,tt,256,2);const X=new ke(k);return X.wrapS=$e,X.wrapT=$e,X.repeat.set(1,2),X.colorSpace=ge,X},ft=()=>{const k=document.createElement("canvas");k.width=128,k.height=192;const B=k.getContext("2d");B.fillStyle="#2b2420",B.fillRect(0,0,128,192);const X=B.createLinearGradient(0,0,128,192);X.addColorStop(0,"#3e4756"),X.addColorStop(.5,"#272c35"),X.addColorStop(1,"#1e2229"),B.fillStyle=X,B.fillRect(8,8,112,176),B.fillStyle="#5c432d";for(let lt=36;lt<112;lt+=28)B.fillRect(lt,8,4,176);for(let lt=38;lt<176;lt+=34)B.fillRect(8,lt,112,4);const tt=new ke(k);return tt.colorSpace=ge,tt},zt=()=>{const k=document.createElement("canvas");k.width=128,k.height=256;const B=k.getContext("2d");B.fillStyle="#52341e",B.fillRect(0,0,128,256),B.fillStyle="#3b2313";for(let tt=16;tt<128;tt+=16)B.fillRect(tt,0,2,256);B.fillRect(62,0,4,256),B.strokeStyle="rgba(30, 16, 8, 0.45)",B.lineWidth=4,B.beginPath(),B.moveTo(8,240),B.lineTo(60,140),B.moveTo(120,240),B.lineTo(68,140),B.stroke();const X=new ke(k);return X.colorSpace=ge,X},yt=()=>{const k=document.createElement("canvas");k.width=512,k.height=512;const B=k.getContext("2d"),X=256,tt=256,lt=B.createRadialGradient(X,tt,30,X,tt,248);lt.addColorStop(0,"#eef4f8"),lt.addColorStop(.75,"#d5e1eb"),lt.addColorStop(1,"#bccbd8"),B.fillStyle=lt,B.beginPath(),B.arc(X,tt,248,0,Math.PI*2),B.fill(),B.strokeStyle="#1e293b",B.lineWidth=6,B.beginPath(),B.arc(X,tt,238,0,Math.PI*2),B.stroke(),B.lineWidth=3,B.beginPath(),B.arc(X,tt,214,0,Math.PI*2),B.stroke(),B.strokeStyle="#b48224",B.lineWidth=3,B.beginPath(),B.arc(X,tt,138,0,Math.PI*2),B.stroke();for(let Dt=0;Dt<60;Dt++){const It=Dt/60*Math.PI*2,R=Dt%5===0;B.save(),B.translate(X,tt),B.rotate(It),B.fillStyle="#0f172a",R?B.fillRect(-4,-236,8,22):B.fillRect(-1.5,-234,3,14),B.restore()}const dt=["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"];B.fillStyle="#0f172a",B.font="bold 36px Georgia, serif",B.textAlign="center",B.textBaseline="middle";for(let Dt=0;Dt<12;Dt++){const It=Dt/12*Math.PI*2;B.save(),B.translate(X,tt),B.rotate(It),B.fillText(dt[Dt],0,-172),B.restore()}const Xt=new ke(k);return Xt.colorSpace=ge,Xt},Gt=new H({map:Et(),roughness:.78}),Pt=new H({map:ft(),roughness:.42,metalness:.15}),D=new H({map:zt(),roughness:.78}),P=new H({map:yt(),roughness:.35}),j=(k,B,X,tt,lt,dt,Xt=!1,Dt=!0)=>{const It=tt/2,R=Math.max(.4,lt-It),G=.22;for(const Z of[-1,1]){const gt=new M(new N(.16,R,G),a);gt.position.set(k-.06,B+R/2,X+Z*(tt/2+G/2-.02)),i.add(gt)}const $=new M(new N(.12,R,tt),dt);$.position.set(k-.04,B+R/2,X),i.add($);const J=new M(new Ft(It,It,.12,14,1,!1,0,Math.PI),dt);if(J.rotation.z=Math.PI/2,J.position.set(k-.04,B+R,X),i.add(J),Dt){const Z=new M(new Vn(It+.16,.14,6,14,Math.PI),a);Z.rotation.y=Math.PI/2,Z.position.set(k-.08,B+R,X),i.add(Z);const gt=new M(new N(.2,.42,.3),a);gt.position.set(k-.1,B+R+It+.16,X),i.add(gt)}if(Xt){const Z=new M(new N(.26,.24,tt+.65),a);Z.position.set(k-.1,B-.12,X),i.add(Z)}};for(const k of[-1,1]){const B=q,X=L+k*nt,tt=B-pt/2,lt=11.2,dt=new M(new N(pt+.12,lt+5,pt+.12),Gt);dt.position.set(B,(lt-5)/2,X),i.add(dt);const Xt=new M(new N(pt+.45,5.9,pt+.45),a);Xt.position.set(B,-2.05,X),i.add(Xt);const Dt=new M(new N(.14,2.5,1.55),D);Dt.position.set(tt-.08,1.25,X),i.add(Dt);const It=new M(new N(.12,2.7,1.85),a);It.position.set(tt-.05,1.35,X),i.add(It);const R=new M(new N(.14,.85,.9),Pt);R.position.set(tt-.08,3.65,X),i.add(R);const G=new M(new N(.12,1.1,1.15),a);G.position.set(tt-.05,3.65,X),i.add(G);const $=Ut-lt,J=new M(new N(pt,$,pt),r);J.position.set(B,lt+$/2,X),i.add(J);for(const Me of[-1,1])for(const be of[-1,1]){const ve=new M(new N(1.05,$,1.05),a);ve.position.set(B+Me*(pt/2-.36),lt+$/2,X+be*(pt/2-.36)),i.add(ve)}for(const Me of[lt,18.8,21.2,Ut]){const be=new M(new N(pt+.6,.75,pt+.6),a);be.position.set(B,Me,X),i.add(be)}j(tt,12.9,X,1.9,3.4,Pt,!0,!0);const Z=25,gt=29.55,Rt=new H({color:988970,roughness:.35,metalness:.3});for(let Me=0;Me<4;Me++){const be=Me*Math.PI/2,ve=new jt;ve.position.set(B,0,X),ve.rotation.y=be;const ce=pt/2+.05,Be=new M(new N(2.3,3.8,.3),Pt);Be.position.set(0,Z,ce),ve.add(Be);const Ze=new M(new Ft(1.15,1.15,.3,16,1,!1,0,Math.PI),Pt);Ze.rotation.x=Math.PI/2,Ze.position.set(0,Z+1.9,ce),ve.add(Ze);const Le=new M(new Vn(1.25,.15,8,16,Math.PI),a);Le.position.set(0,Z+1.9,ce+.04),ve.add(Le);const Ce=new jt;Ce.position.set(0,gt,ce+.06);const Yn=new M(new Vn(1.26,.13,10,32),a);Ce.add(Yn);const Js=new M(new Vn(1.14,.045,8,32),u);Js.position.z=.03,Ce.add(Js);const Jc=new M(new Nr(1.14,32),P);Jc.position.z=.02,Ce.add(Jc);const Uo=new jt;Uo.position.z=.05,Uo.rotation.z=.85;const Qc=new M(new N(.085,.62,.03),Rt);Qc.position.y=.25,Uo.add(Qc),Ce.add(Uo);const No=new jt;No.position.z=.065,No.rotation.z=-.95;const tl=new M(new N(.06,.88,.03),Rt);tl.position.y=.36,No.add(tl),Ce.add(No);const Hr=new M(new Ft(.08,.08,.06,12),u);Hr.rotation.x=Math.PI/2,Hr.position.z=.06,Ce.add(Hr);for(const el of[-1,1]){const nl=new M(new N(1.35,.55,.28),a);nl.position.set(el*2.55,gt-.05,ce+.04),ve.add(nl);const il=new M(new N(1.6,.24,.36),a);il.position.set(el*2.55,gt+.3,ce+.06),ve.add(il)}ve.add(Ce),i.add(ve)}const bt=new M(new N(pt+.95,.65,pt+.95),a);bt.position.set(B,Ut+.22,X),i.add(bt);const Tt=new M(new N(pt+1.1,.2,pt+1.1),c);Tt.position.set(B,Ut+.62,X),i.add(Tt);const Bt=pt*.66,Zt=2.2,Ot=Ut+.72+Zt/2,Qt=new M(new N(Bt,Zt,Bt),r);Qt.position.set(B,Ot,X),i.add(Qt);for(let Me=0;Me<4;Me++){const be=Me*Math.PI/2,ve=new jt;ve.position.set(B,Ot,X),ve.rotation.y=be;const ce=Bt/2+.04,Be=new M(new Ft(.72,.72,.14,14,1,!1,0,Math.PI),Pt);Be.rotation.x=Math.PI/2,Be.position.set(0,-.35,ce),ve.add(Be);const Ze=new M(new Vn(.78,.11,6,14,Math.PI),a);Ze.position.set(0,-.35,ce+.03),ve.add(Ze);for(const Le of[-1,1]){const Ce=new M(new N(.55,1.7,.28),a);Ce.position.set(Le*(Bt/2+.12),-.15,ce-.12),Ce.rotation.z=Le*.22,ve.add(Ce)}i.add(ve)}const oe=new M(new N(Bt+.65,.42,Bt+.65),a);oe.position.set(B,Ut+.72+Zt+.18,X),i.add(oe);const ie=Ut+.72+Zt+.39,ue=new M(new N(Bt+.78,.14,Bt+.78),c);ue.position.set(B,ie,X),i.add(ue);const ne=(Bt+.68)*.71,qt=[new mt(ne,0),new mt(ne*.94,.16),new mt(ne*.84,.52),new mt(ne*.68,1.02),new mt(ne*.44,1.48),new mt(ne*.2,1.88),new mt(.05,2.35)],He=new M(new Ri(qt,4),c);He.rotation.y=Math.PI/4,He.position.set(B,ie+.04,X),i.add(He);const pe=new M(new Fe(.24,10,10),u);pe.position.set(B,ie+2.45,X),i.add(pe);const Pe=Fn(1.65,u);Pe.position.set(B,ie+2.65,X),i.add(Pe)}const st=nt*2-pt,ht=3.2,ct=4.6,Nt=17,Mt=q+.2-5.6/2;if(st>ht+1){const k=(st-ht)/2;for(const Dt of[-1,1]){const It=L+Dt*(ht/2+k/2),R=new M(new N(5.6,Nt,k),r);R.position.set(q+.2,Nt/2,It),i.add(R);const G=new M(new N(5.85,6,k+.1),a);G.position.set(q+.2,-2,It),i.add(G)}const B=new M(new N(5.6,Nt-ct,ht),r);B.position.set(q+.2,ct+(Nt-ct)/2,L),i.add(B);const X=new M(new N(5.9,.45,st+.2),a);X.position.set(q+.2,Nt-1,L),i.add(X);const tt=new M(new N(6.15,.85,st+.5),a);tt.position.set(q+.2,Nt+.25,L),i.add(tt);const lt=st/5;for(let Dt=0;Dt<=5;Dt++){const It=L-st/2+Dt*lt,R=Dt===0||Dt===5?.55:.72,G=Dt===0?.28:Dt===5?-.28:0,$=new M(new N(.32,Nt-.8,R),a);$.position.set(Mt-.14,(Nt-.8)/2,It+G),i.add($);const J=new M(new N(.42,.55,R+.22),a);J.position.set(Mt-.16,Nt-1.45,It+G),i.add(J)}const dt=new M(new N(.5,.6,ht+.8),a);dt.position.set(Mt-.15,ct+.2,L),i.add(dt);for(const Dt of[-1,1]){const It=new M(new N(.5,ct,.42),a);It.position.set(Mt-.15,ct/2,L+Dt*(ht/2+.18)),i.add(It)}const Xt=new M(new Vn(ht/2+.25,.18,6,16,Math.PI),a);Xt.rotation.y=Math.PI/2,Xt.position.set(Mt-.18,ct+.35,L),i.add(Xt);for(let Dt=0;Dt<5;Dt++){const It=L-st/2+(Dt+.5)*lt;if(Dt===0||Dt===4?j(Mt,0,It,2.35,5.2,D,!1,!0):(Dt===1||Dt===3)&&j(Mt,2.1,It,1.9,3.6,Pt,!0,!0),j(Mt,10.6,It,1.85,3.5,Pt,!0,!0),Dt>=1&&Dt<=3){const R=new M(new N(.1,2.35,2.3),a);R.position.set(Mt-.04,8.75,It),i.add(R);const G=new M(new N(.12,1.95,1.9),r);G.position.set(Mt-.06,8.75,It),i.add(G)}}}const kt=s*.75,re=14.5,Ct=o*.72,Vt=s*.95,te=new H({color:12157812,roughness:.45}),ae=new H({color:8917815,roughness:.9}),$t=new H({color:3875604,roughness:.75}),xe=new H({color:16317180,roughness:.55}),le=new H({color:2696484,roughness:.6}),de=new M(new N(.6,re,Ct),new H({color:16446432,roughness:.78}));de.position.set(Vt+kt/2,re/2,L),i.add(de);for(const k of[-1,1]){const B=new M(new N(kt,re,.6),r);B.position.set(Vt,re/2,L+k*(Ct/2)),i.add(B)}const Q=new M(new vi(o*.58,4.8,4),c);Q.rotation.y=Math.PI/4,Q.position.set(Vt,16.9,L),i.add(Q);const Wt=document.createElement("canvas");Wt.width=256,Wt.height=256;const ut=Wt.getContext("2d");for(let k=0;k<4;k++)for(let B=0;B<4;B++)ut.fillStyle=(B+k)%2===0?"#f5ebe0":"#8c4a32",ut.fillRect(B*64,k*64,64,64);const wt=new ke(Wt);wt.wrapS=$e,wt.wrapT=$e,wt.colorSpace=ge,wt.repeat.set(14,14);const Yt=new H({map:wt,roughness:.45}),Ht=new M(new Ft(s-.65,s-.65,.2,24),Yt);Ht.scale.set(1,1,o/s),Ht.position.set(0,.1,L),Ht.receiveShadow=!0,i.add(Ht);const ee=new M(new N(6.4,.2,ht+1.2),Yt);ee.position.set(q+.3,.1,L),i.add(ee);const Ee=new M(new N(kt,.2,Ct),Yt);Ee.position.set(Vt,.1,L),i.add(Ee);const Xe=new M(new N(s*2.1,.04,2.2),ae);Xe.position.set(s*.18,.22,L),i.add(Xe);for(let k=0;k<10;k++){const B=k/10*Math.PI*2;if(Math.abs(Math.sin(B))<.25)continue;const X=Math.cos(B)*(s-1),tt=L+Math.sin(B)*(o-1),lt=new M(new N(1.1,f,.9),te);lt.position.set(X,f/2,tt),lt.rotation.y=-B+Math.PI/2,i.add(lt);const dt=new M(new N(1.35,.85,1.1),u);dt.position.set(X,f-.5,tt),dt.rotation.y=-B+Math.PI/2,i.add(dt)}for(const k of[-1,1])for(let B=0;B<7;B++){const X=-s*.52+B*2.2,tt=L+k*3.4,lt=new M(new N(.65,.55,3.8),$t);lt.position.set(X,.45,tt),i.add(lt);const dt=new M(new N(.14,1.05,3.8),$t);dt.position.set(X-.28,.72,tt),i.add(dt)}const Se=new M(new Ft(1,.65,2.1,8),u);Se.position.set(s*.35,3.8,L-o*.42),i.add(Se);const rn=new M(new N(6.2,.45,Ct*.72),ae);rn.position.set(Vt+kt*.15,.32,L),i.add(rn);const hn=new M(new N(1.4,1.25,3.6),xe);hn.position.set(Vt+kt*.25,1.15,L),i.add(hn);const Fi=new M(new N(.9,1.8,1.1),u);Fi.position.set(Vt+kt*.32,2.3,L),i.add(Fi);const Bi=new M(new N(.5,9.2,4.8),u);Bi.position.set(Vt+kt*.43,6.2,L),i.add(Bi);const Pn=new M(new N(.55,8.2,4),le);Pn.position.set(Vt+kt*.42,6.2,L),i.add(Pn);for(const k of[-1,1]){const B=new M(new Ft(.35,.45,2.6,8),xe);B.position.set(Vt+kt*.36,3.2,L+k*3),i.add(B)}const si=new Ar(16770229,2.2,42,1.2);si.position.set(0,12,L),i.add(si);const ki=new Ar(16772565,2.4,28,1.2);ki.position.set(Vt,7.5,L),i.add(ki)}function Fr(i,t,e){const n=[new mt(i,0),new mt(i*.95,t*.22),new mt(i*.52,t*.5),new mt(i*.62,t*.68),new mt(i*.18,t*.92),new mt(.02,t)],s=new Ri(n,12);return new M(s,e)}function Fn(i,t){const e=new jt,n=new M(new N(.16,i,.16),t);n.position.y=i/2,e.add(n);const s=new M(new N(i*.55,.16,.16),t);return s.position.y=i*.72,e.add(s),e}function a1(i,t){const e=Math.max(22,Math.min(38,t.width)),n=Math.max(11,Math.min(16,t.depth)),s=new H({color:16707722,roughness:.8}),o=new H({color:8138002,roughness:.72}),r=new H({color:4674921,roughness:.5,metalness:.4}),a=new M(new N(e,8.5,n),s);a.position.set(0,4.25,0),i.add(a);const c=new M(new N(e+1.5,2.8,n+1.5),o);c.position.set(0,9.9,0),i.add(c);const h=new M(new N(e*.36,11,n+1),s);h.position.set(0,5.5,0),i.add(h);const d=new M(new N(e+8,.35,5),r);d.position.set(0,3.6,n/2+2.5),i.add(d)}function c1(i,t){i.rotation.y=Math.PI/2;const e=Math.max(5.2,Math.min(7.2,t.width)),n=Math.max(6.8,Math.min(9.5,t.depth)),s=3.8,o=2.6,r=new H({color:15982491,roughness:.78}),a=new H({color:16317180,roughness:.7}),c=new H({color:8138002,roughness:.85}),h=new H({color:3883596,roughness:.55,metalness:.2}),d=new H({color:3875604,roughness:.75}),u=new H({color:1976635,roughness:.3,metalness:.25}),p=new H({color:6583435,roughness:.85}),l=new M(new N(e+.16,.45,n+.16),c);l.position.set(0,.225,0),i.add(l);const g=new M(new N(e,s,n),r);g.position.set(0,s/2,0),i.add(g);for(const F of[-1,1])for(const V of[-1,1]){const Y=new M(new N(.45,s,.45),a);Y.position.set(F*(e/2-.18),s/2,V*(n/2-.18)),i.add(Y)}const x=new M(new N(e+.3,.28,n+.3),a);x.position.set(0,s,0),i.add(x);const m=Bn(e+.45,n+.4,o,!1,h);m.position.set(0,s+.1,0),i.add(m);for(const F of[-1,1]){const V=zi(e-.15,o-.15,r);V.position.set(0,s+.1,F*(n/2+.04)),F<0&&(V.rotation.y=Math.PI),i.add(V)}const f=n/2+.05,v=new M(new N(2.2,2.9,.16),a);v.position.set(0,1.45,f),i.add(v);const _=new M(new N(1.65,2.5,.22),d);_.position.set(0,1.25,f+.02),i.add(_);const w=new M(new Ft(.55,.55,.14,16),a);w.rotation.x=Math.PI/2,w.position.set(0,s+1.05,f+.02),i.add(w);const T=new M(new Ft(.42,.42,.18,16),u);T.rotation.x=Math.PI/2,T.position.set(0,s+1.05,f+.03),i.add(T);for(const F of[-1,1]){const V=new M(new N(.16,.9,.75),a);V.position.set(F*(e/2+.03),2.1,0),i.add(V);const Y=new M(new N(.2,.7,.55),u);Y.position.set(F*(e/2+.04),2.1,0),i.add(Y)}const b=n*.18,A=s+o-.3,C=new M(new N(1.35,.7,1.35),d);C.position.set(0,A,b),i.add(C);for(const F of[-.5,.5])for(const V of[-.5,.5]){const Y=new M(new N(.18,1.5,.18),d);Y.position.set(F,A+1.1,b+V),i.add(Y)}const S=new M(new vi(.28,.42,10),p);S.position.set(0,A+1.2,b),i.add(S);const y=Fr(.88,1.8,h);y.position.set(0,A+1.85,b),i.add(y);const E=Fn(.85,d);E.position.set(0,A+3.65,b),i.add(E);const I=e*.32,U=n/2+.95,z=new M(new N(.75,1.4,.75),p);z.position.set(I,.7,U),i.add(z);const O=Fn(1.35,d);O.position.set(I,1.4,U),i.add(O)}function js(i,t,e){const n=Math.sin(i),s=Math.cos(i);return n*t+s*e<0?i+Math.PI:i}function l1(i,t){const e=We(15.8894901,49.0947286),n=We(15.8901323,49.0946135),s=n.x-e.x,o=n.z-e.z,r=Math.hypot(s,o),a=14.5,c=14.4,h=3.8,d=(e.x+n.x)/2,u=(e.z+n.z)/2,p=-o/r,l=s/r,g=d+p*(a/2-.4),x=u+l*(a/2-.4),m=new jt;m.position.set(g-t.centerX,0,x-t.centerZ),m.rotation.y=Math.atan2(-o,s);const f=new H({color:15985616,roughness:.78}),v=new H({color:16710888,roughness:.7}),_=new H({map:Oi("tile"),color:12131356,roughness:.58}),w=new H({color:3359061,roughness:.45,metalness:.4}),T=new H({color:1976635,roughness:.3,metalness:.25}),b=new H({color:10105874,roughness:.7}),A=new M(new N(r,c,a),f);A.position.set(0,c/2,0),m.add(A);for(const et of[.8,4.1,4.7,9.5,c]){const ot=new M(new N(r+.5,.32,a+.5),v);ot.position.set(0,et,0),m.add(ot)}const C=Bn(r-8,a+.6,h,!0,_);C.position.set(0,c,0),m.add(C);const S=11.5,y=22.5;for(const et of[-1,1]){const ot=et*(r/2-S/2),rt=a/2+y/2-1,vt=new M(new N(S,c-.4,y),f);vt.position.set(ot,(c-.4)/2,rt),m.add(vt);const At=Bn(S+.6,y+.6,h-.4,!1,_);At.position.set(ot,c-.4,rt),m.add(At);for(let pt=-1;pt<=1;pt++)for(const Ut of[2.4,7.1,11.8])for(const q of[-1,1]){const nt=new M(new N(.2,2.2,1.1),T);nt.position.set(ot+q*(S/2+.05),Ut,rt+pt*4.2),m.add(nt)}}const E=10.5,I=a+1.8,U=c+.8;for(const et of[-1,1]){const ot=et*(r/2-E/2),rt=new M(new N(E,U,I),f);rt.position.set(ot,U/2,0),m.add(rt);const vt=new M(new N(E+.5,.5,I+.5),v);vt.position.set(ot,U,0),m.add(vt);const At=new M(new Fe(E*.48,16,12,0,Math.PI*2,0,Math.PI*.5),_);At.scale.set(1,.95,I/E),At.position.set(ot,U+.1,0),m.add(At);for(const Ut of[-1,1]){const q=new M(new N(E*.58,2.4,.5),v);q.position.set(ot,U+1.2,Ut*(I/2-.1)),m.add(q);const nt=zi(E*.62,1.5,v);nt.position.set(ot,U+2.4,Ut*(I/2+.16)),Ut<0&&(nt.rotation.y=Math.PI),m.add(nt);const L=new M(new Ft(.55,.55,.6,14),T);L.rotation.x=Math.PI/2,L.position.set(ot,U+1.35,Ut*(I/2-.05)),m.add(L)}const pt=new M(new N(2.6,2.2,2.6),w);pt.position.set(ot,U+E*.48+.8,0),m.add(pt)}const z=8.4,O=a+1.4,F=new M(new N(z,c+.4,O),f);F.position.set(0,(c+.4)/2,0),m.add(F);for(const et of[-1,1]){const ot=et*(O/2+.05),rt=et===-1;for(const Ut of[-1.6,1.6]){if(rt){const q=new M(new N(1.7,3.3,.28),b);q.position.set(Ut,1.65,ot),m.add(q)}else{const q=new M(new N(1.4,2.3,.24),T);q.position.set(Ut,2.4,ot),m.add(q)}for(const q of[7.1,11.8]){const nt=new M(new N(1.4,2.5,.24),T);nt.position.set(Ut,q,ot),m.add(nt)}}const vt=new M(new N(4.8,2.4,.5),v);vt.position.set(0,c+1.4,et*(O/2-.1)),m.add(vt);const At=new M(new Ft(1.8,1.8,.5,16,1,!1,0,Math.PI),_);At.rotation.z=Math.PI/2,At.rotation.y=Math.PI/2,At.position.set(0,c+2.6,et*(O/2-.1)),m.add(At);const pt=new M(new Ft(.65,.65,.6,14),T);pt.rotation.x=Math.PI/2,pt.position.set(0,c+1.6,et*(O/2-.05)),m.add(pt)}const V=[2.4,7.1,11.8],Y=[];Y.push(-r/2+E*.28,-r/2+E*.72);const at=z/2+1.2,_t=(r/2-E-1.2-at)/4;for(let et=0;et<5;et++)Y.push(-(at+et*_t)),Y.push(at+et*_t);Y.push(r/2-E*.72,r/2-E*.28);for(const et of Y){const rt=(Math.abs(et)>r/2-E?I:a)/2+.05;for(const vt of[-1,1])for(let At=0;At<V.length;At++){const pt=V[At],Ut=new M(new N(1.45,2.75,.16),v);Ut.position.set(et,pt,vt*rt),m.add(Ut);const q=new M(new N(1.05,2.3,.22),T);if(q.position.set(et,pt,vt*(rt+.02)),m.add(q),At===1){const nt=zi(1.65,.55,v);nt.position.set(et,pt+1.45,vt*(rt+.1)),vt<0&&(nt.rotation.y=Math.PI),m.add(nt)}}}const St=new H({color:6045747,roughness:.9}),xt=new H({color:2255658,roughness:.88}),K=new H({color:12131356,roughness:.65});for(const et of[-3.5,4.5]){const ot=r/2+6.5,rt=new M(new Ft(.32,.45,5.5,8),St);rt.position.set(ot,2.75,et),m.add(rt);const vt=new M(new Jn(4.2,1),xt);vt.position.set(ot,8.2,et),m.add(vt)}for(const et of[r/2+12,r/2+16]){const ot=new M(new N(2.1,.55,.7),K);ot.position.set(et,.45,-a/2-1.5),m.add(ot)}i.add(m)}function h1(i,t){const e=Math.max(6.5,Math.min(9,t.width)),n=Math.max(9,Math.min(13,t.depth)),s=4.8,o=3.2,r=new H({color:16048285,roughness:.78}),a=new H({color:16317180,roughness:.7}),c=new H({map:Oi("tile"),color:12730636,roughness:.65}),h=new H({color:4531993,roughness:.75}),d=new H({color:1976635,roughness:.3}),u=new M(new N(e,s,n),r);u.position.set(0,s/2,0),i.add(u);for(const v of[-1,1])for(const _ of[-1,1]){const w=new M(new N(.6,s,.6),a);w.position.set(v*(e/2-.2),s/2,_*(n/2-.2)),i.add(w)}const p=new M(new N(e+.4,.35,n+.4),a);p.position.set(0,s,0),i.add(p);const l=Bn(e+.5,n+.4,o,!1,c);l.position.set(0,s+.1,0),i.add(l);for(const v of[-1,1]){const _=zi(e-.1,o-.1,r);_.position.set(0,s+.1,v*(n/2+.05)),v<0&&(_.rotation.y=Math.PI),i.add(_)}const g=n/2+.08,x=new M(new N(1.7,2.9,.2),h);x.position.set(0,1.45,g),i.add(x);const m=new M(new Ft(.45,.45,.2,14),d);m.rotation.x=Math.PI/2,m.position.set(0,s+1.2,g),i.add(m);const f=Fn(.9,a);f.position.set(0,s+o+.1,g-.1),i.add(f)}function d1(i,t){const e=Math.max(4.8,Math.min(6.4,t.width)),n=Math.max(5.8,Math.min(7.8,t.depth)),s=3.6,o=2.2,r=new H({color:15850908,roughness:.78}),a=new H({color:16317180,roughness:.7}),c=new H({map:Oi("tile"),color:12131356,roughness:.65}),h=new H({color:3875604,roughness:.75}),d=new H({color:1976635,roughness:.3}),u=new H({color:6583435,roughness:.85}),p=new M(new N(e,s,n),r);p.position.set(0,s/2,0),i.add(p);const l=new M(new N(e+.35,.28,n+.35),a);l.position.set(0,s,0),i.add(l);const g=Bn(e+.4,n+.4,o,!1,c);g.position.set(0,s+.1,0),i.add(g);const x=2.1,m=2.8,f=n/2-x/2-.2,v=new M(new N(x,m,x),r);v.position.set(0,s+m/2+.4,f),i.add(v);const _=new M(new vi(x*.78,1.8,4),c);_.rotation.y=Math.PI/4,_.position.set(0,s+m+1.3,f),i.add(_);const w=Fn(.85,h);w.position.set(0,s+m+2.2,f),i.add(w);const T=new M(new N(.65,1,.2),d);T.position.set(0,s+m*.65+.4,f+x/2+.02),i.add(T);const b=new M(new N(1.4,2.3,.2),h);b.position.set(0,1.15,n/2+.05),i.add(b);const A=new M(new N(.7,1.3,.7),u);A.position.set(e*.35,.65,n/2+1.1),i.add(A);const C=Fn(1.4,u);C.position.set(e*.35,1.3,n/2+1.1),i.add(C)}function u1(i,t){const e=Math.max(2.6,Math.min(3.8,Math.max(t.width,t.depth)*.48)),n=3.4,s=new H({color:15983273,roughness:.78}),o=new H({map:Oi("tile"),color:12730636,roughness:.62}),r=new H({color:3883596,roughness:.5,metalness:.25}),a=new H({color:3875604,roughness:.75}),c=new M(new Ft(e,e,n,6),s);c.position.set(0,n/2,0),i.add(c);const h=new M(new vi(e+.35,2.8,6),o);h.position.set(0,n+1.4,0),i.add(h);const d=new M(new Ft(.65,.7,1.8,6),r);d.position.set(0,n+3.1,0),i.add(d);const u=Fr(.8,1.5,r);u.position.set(0,n+4,0),i.add(u);const p=Fn(.8,a);p.position.set(0,n+5.5,0),i.add(p)}function f1(i,t,e){const n=e?e.length*.96:Math.max(18,Math.min(26,Math.max(t.width,t.depth)*.95)),s=e?e.thickness*.92:Math.max(6.5,Math.min(9.5,Math.min(t.width,t.depth))),o=3.8,r=new jt;r.rotation.y=e?js(e.angle,-1,0):-Math.PI/2;const a=new H({color:10139864,roughness:.72}),c=new H({color:4674921,roughness:.45,metalness:.35}),h=new H({color:1981066,roughness:.5}),d=new H({color:13358561,roughness:.4,metalness:.5}),u=new H({color:3718648,roughness:.15,metalness:.2,transparent:!0,opacity:.55}),p=new H({color:1976635,roughness:.5,metalness:.4}),l=new H({color:15680580,emissive:15680580,emissiveIntensity:.8}),g=new M(new N(n,o,s),a);g.position.set(0,o/2,0),r.add(g);const x=new M(new N(n+1.4,.35,s+2.2),c);x.position.set(0,o+.55,.4),x.rotation.x=.09,r.add(x);const m=new M(new N(n*.65,.65,.25),h);m.position.set(-n*.12,o-.15,s/2+.85),r.add(m);for(let b=-2;b<=2;b++){const A=b*(n*.18),C=new M(new N(3,2.5,.16),d);C.position.set(A,1.45,s/2+.05),r.add(C);const S=new M(new N(2.65,2.2,.2),u);S.position.set(A,1.45,s/2+.06),r.add(S)}const f=(b,A,C=0)=>{const S=new jt;S.position.set(b,0,A),S.rotation.y=C;const y=new M(new N(6.8,.14,2.1),p);y.position.set(0,2.55,0),y.rotation.x=.08,S.add(y);const E=new M(new N(6.5,2.35,.08),u);E.position.set(0,1.25,-.85),S.add(E);for(const I of[-3.1,0,3.1]){const U=new M(new N(.12,2.55,.12),p);U.position.set(I,1.27,-.85),S.add(U)}r.add(S)};f(-2,s/2+3.2,0),f(-1.5,s/2+16.5,Math.PI);const v=n/2+2.8,_=s/2+2.2;for(const b of[-.6,.6]){const A=new M(new N(.12,3.1,.12),p);A.position.set(v+b,1.55,_),r.add(A)}const w=new M(new N(1.7,.45,.18),p);w.position.set(v,2.85,_),r.add(w);const T=new M(new N(1.45,.28,.2),l);T.position.set(v,2.85,_),r.add(T);for(let b=0;b<3;b++){const A=new M(new Ft(.85,.85,2.1,12),d);A.rotation.z=Math.PI/2,A.position.set(n/2+4.8+b*2.2,.85,.5),r.add(A)}i.add(r)}function p1(i,t,e){const n=e?e.thickness*.94:Math.max(12,Math.min(18,t.width*.92)),s=e?e.length*.94:Math.max(9.5,Math.min(13,t.depth*.92));e&&(i.rotation.y=js(e.angle,0,1)+Math.PI/2);const o=new H({color:14604232,roughness:.82}),r=new H({color:7893356,roughness:.9}),a=new H({color:3875604,roughness:.8}),c=3.2,h=14.5,d=-n/2+c/2,u=new M(new N(c,h,c),o);u.position.set(d,h/2,-s/2+c/2),i.add(u);const p=new M(new N(c+.5,.35,c+.5),r);p.position.set(d,h+.17,-s/2+c/2),i.add(p);const l=new M(new Ft(.45,.3,.5,10),r);l.position.set(d,h+.6,-s/2+c/2),i.add(l);for(const g of[3.5,6.5,9.5,12.2]){const x=new M(new N(1.7,1.8,.16),a);x.position.set(d,g,-s/2-.05),i.add(x)}}function m1(i,t,e){const n=e?e.length*.96:Math.max(24,Math.min(34,Math.max(t.width,t.depth)*.92)),s=e?e.thickness*.92:Math.max(10,Math.min(14,Math.min(t.width,t.depth)));e&&(i.rotation.y=js(e.angle,-.5,.86));const o=new H({color:14870768,roughness:.78}),r=new H({color:4674921,roughness:.45,metalness:.35}),a=new H({color:14427686,roughness:.55}),c=new H({color:1976635,roughness:.4,metalness:.25}),h=new H({color:16317180,roughness:.5}),d=new H({color:988970,roughness:.2,metalness:.3}),u=n*.56,p=6.2,l=n*.22,g=new M(new N(u,p,s),o);g.position.set(l,p/2,0),i.add(g);const x=Bn(u+.8,s+1,2.8,!0,r);x.position.set(l,p,0),i.add(x);const m=s/2+.08,f=new M(new N(u-.6,.55,.45),a);f.position.set(l,4.65,m+.1),i.add(f);const v=(u-2.2)/3;for(let I=0;I<3;I++){const U=l-v+I*v,z=new M(new N(v-.85,4.35,.2),c);z.position.set(U,2.18,m),i.add(z);const O=new M(new N(v-.85,.52,.24),h);O.position.set(U,1.05,m),i.add(O);const F=new M(new N(v-.85,.22,.24),a);F.position.set(U,.11,m),i.add(F)}const _=n*.44,w=4.9,T=-n*.28,b=new M(new N(_,w,s*.9),o);b.position.set(T,w/2,0),i.add(b);const A=Bn(_+.8,s*.9+1.2,2,!0,r);A.position.set(T,w,0),i.add(A);const C=s*.9/2+.06,S=new M(new N(_*.78,.75,.18),d);S.position.set(T,2.1,C),i.add(S);const y=new M(new N(_*.72,.7,.18),d);y.position.set(T,4.3,C),i.add(y);for(const I of[-_*.42,-_*.05]){const U=new M(new Ft(.1,.1,3.6,8),a);U.position.set(T+I,1.8,C+.45),i.add(U)}const E=new M(new N(2.6,3.2,s*.65),a);E.position.set(l+u/2+1.2,1.6,0),i.add(E)}function g1(i,t,e){const n=e?e.length*.96:Math.max(24,Math.min(36,t.width*.92)),s=e?Math.min(20,e.thickness*.92):16;e&&(i.rotation.y=js(e.angle,0,1));const o=new H({color:6043690,roughness:.78}),r=new H({color:4531993,roughness:.85}),a=new H({color:12761766,roughness:.88}),c=new H({color:1976635,roughness:.25,metalness:.35}),h=new H({color:3878703,roughness:.5,metalness:.2}),d=new H({color:16317180,roughness:.55}),u=n*.92,p=11.2,l=-n*.04,g=s/2+.12,x=u*.58,m=new M(new N(x,3.25,.22),o);m.position.set(l-u*.14,1.625,g),i.add(m);const f=u*.44,v=l-u*.2,_=new M(new N(f,.75,2.2),a);_.position.set(v,.375,g+1.15),i.add(_);const w=new M(new N(f+.2,.14,2.35),r);w.position.set(v,2.85,g+1.15),i.add(w);for(const z of[-f*.45,-f*.15,f*.15,f*.45]){const O=new M(new N(.12,2.1,.12),r);O.position.set(v+z,1.8,g+2.15),i.add(O)}const T=l+u*.28,b=u*.28,A=new M(new N(b,3,.18),c);A.position.set(T,1.5,g),i.add(A);for(const z of[-b*.48,-b*.16,b*.16,b*.48]){const O=new M(new N(.09,3.05,.24),h);O.position.set(T+z,1.52,g+.02),i.add(O)}for(let z=0;z<3;z++){const O=new M(new N(b*.9,.18,.45),a);O.position.set(T,.09+z*.16,g+1.2-z*.38),i.add(O)}const C=document.createElement("canvas");C.width=512,C.height=128;const S=C.getContext("2d");S.fillStyle="#f8fafc",S.fillRect(0,0,512,128),S.strokeStyle="#cbd5e1",S.lineWidth=6,S.strokeRect(4,4,504,120),S.fillStyle="#1e293b",S.font="bold 54px sans-serif",S.textAlign="center",S.textBaseline="middle",S.fillText("HOTEL OPERA",256,68);const y=new ke(C);y.colorSpace=ge;const E=new H({map:y,roughness:.45}),I=new M(new N(b*1.06,.95,.3),[d,d,d,d,E,d]);I.position.set(T,3.55,g+.25),i.add(I);const U=9;for(let z=0;z<U;z++){const O=l-u*.44+z/(U-1)*(u*.88),F=new M(new N(.18,.55,.22),a);F.position.set(O,p-.35,g+.06),i.add(F)}}function x1(i,t,e){const n=e?e.thickness*.92:Math.max(20,Math.min(34,t.width*.92)),s=e?e.length:Math.max(24,Math.min(40,t.depth)),o=8.6;e&&(i.rotation.y=js(e.angle,0,1)+Math.PI/2);const r=new jt;r.position.set(0,0,s/2+.35),i.add(r);const a=new H({color:14860397,roughness:.75}),c=new H({color:6044206,roughness:.85}),h=new H({color:15047237,roughness:.72}),d=new H({color:15357964,roughness:.5}),u=new H({color:14870768,roughness:.8}),p=new H({color:1976635,roughness:.25,metalness:.3}),l=new M(new N(n*.92,2.5,.25),p);l.position.set(0,1.75,-.25),r.add(l);const g=new M(new N(n,1,.45),u);g.position.set(0,.5,1.2),r.add(g);const x=new M(new N(n,o-3.6,.4),c);x.position.set(0,3.6+(o-3.6)/2,.05),r.add(x);const m=6,f=n/m;for(let v=0;v<m;v++){const _=-n/2+f*(v+.5),w=new M(new N(f*.72,o-3.7,.38),a);w.position.set(_-f*.1,3.6+(o-3.7)/2,.35),r.add(w);const T=new M(new N(f*.2,3.2,.25),p);T.position.set(_+f*.36,6.4,.25),r.add(T);const b=new M(new N(.55,3.6,.55),h);b.position.set(_-f*.38,1.8,.25),r.add(b);const A=new M(new N(1.1,.65,.18),d);A.position.set(_,3.2,.28),r.add(A)}}function v1(i,t){const e=Math.max(16,Math.min(24,t.width*.92)),n=Math.max(12,Math.min(18,t.depth*.92)),s=9.2,o=new H({color:15448405,roughness:.76}),r=new H({color:16710119,roughness:.7}),a=new H({map:Oi("tile"),color:12076328,roughness:.65}),c=new H({color:1976635,roughness:.3}),h=new M(new N(e,s,n),o);h.position.set(0,s/2,0),i.add(h);const d=new M(new N(e+.5,.45,n+.5),r);d.position.set(0,s,0),i.add(d);const u=Bn(e+.6,n+.6,3.2,!0,a);u.position.set(0,s,0),i.add(u);const p=new M(new Fe(3.2,14,10,0,Math.PI*2,0,Math.PI*.5),a);p.position.set(0,s+1.8,0),i.add(p);for(let l=-2;l<=2;l++)for(const g of[2.6,6.4])for(const x of[-1,1]){const m=new M(new N(1.4,2.2,.2),c);m.position.set(l*(e*.17),g,x*(n/2+.05)),i.add(m)}}function w1(i,t){const e=Math.max(5.8,Math.min(8.2,t.width)),n=Math.max(6.8,Math.min(9.5,t.depth)),s=4.6,o=2.8,r=new H({color:16117468,roughness:.78}),a=new H({color:16317180,roughness:.72}),c=new H({map:Oi("tile"),color:12076328,roughness:.65}),h=new H({color:3883596,roughness:.48,metalness:.3}),d=new H({color:3875604,roughness:.78}),u=new H({color:9741240,roughness:.85}),p=n*.65,l=new M(new N(e,s,p),r);l.position.set(0,s/2,-n*.15),i.add(l);const g=new M(new N(e+.35,.25,p+.35),c);g.position.set(0,s,-n*.15),i.add(g);const x=Bn(e+.4,p+.4,o,!1,c);x.position.set(0,s+.1,-n*.15),i.add(x);const m=-n*.15+p/2,f=zi(e-.1,o+.4,r);f.position.set(0,s+.1,m+.05),i.add(f);const v=Fn(.9,u);v.position.set(0,s+o+.45,m),i.add(v);const _=e*.34,w=3.5,T=m+_*.72,b=new M(new Ft(_,_,w,18),a);b.position.set(0,w/2,T),i.add(b);const A=new M(new vi(_+.3,1.8,18),c);A.position.set(0,w+.9,T),i.add(A);const C=new M(new N(1.7,2.35,.25),u);C.position.set(0,1.18,T+_-.02),i.add(C);const S=new M(new N(1.35,2.1,.28),d);S.position.set(0,1.05,T+_),i.add(S);const y=w+1.3,E=new M(new Ft(.62,.68,1,6),h);E.position.set(0,y+.5,T),i.add(E);const I=new M(new Ft(.58,.62,1.1,6),h);I.position.set(0,y+1.55,T),i.add(I);const U=Fr(.7,1.4,h);U.position.set(0,y+2.1,T),i.add(U);const z=Fn(.75,h);z.position.set(0,y+3.5,T),i.add(z);for(let V=0;V<4;V++){const Y=new M(new N(2.6,.16,.42),u);Y.position.set(0,.08+(3-V)*.14,T+_+.4+V*.4),i.add(Y)}const O=new M(new N(.55,1.1,.55),u);O.position.set(-_-.7,.55,T+.3),i.add(O);const F=Fn(1.25,d);F.position.set(-_-.7,1.1,T+.3),i.add(F)}function _1(i,t,e){const n=e?e.thickness*.98:Math.max(10,Math.min(14,t.width*.94)),s=e?e.length:Math.max(8,Math.min(12,t.depth*.94)),o=Math.min(10.5,s*.95),r=6.2,a=2.8;e&&(i.rotation.y=js(e.angle+Math.PI/2,0,-1));const c=(s-o)/2+.35,h=new jt;h.position.set(0,0,c),i.add(h);const d=new H({color:11896139,roughness:.8}),u=new H({color:15857145,roughness:.65}),p=new H({color:4531993,roughness:.68}),l=new H({color:3875604,roughness:.7}),g=new H({color:1976635,roughness:.25,metalness:.25}),x=new H({color:3359061,roughness:.2,metalness:.35}),m=new M(new N(n,r,o),d);m.position.set(0,r/2,0),h.add(m);const f=Bn(n+.4,o+.5,a,!0,p);f.position.set(0,r,0),h.add(f);for(let A=0;A<4;A++){const C=-n*.32+A*(n*.21),S=new M(new N(.95,.18,1.15),x);S.position.set(C,r+a*.52,o*.24),S.rotation.x=.52,h.add(S)}const v=o/2+.04,_=new M(new N(n*.48,2.75,.16),u);_.position.set(-n*.16,1.38,v),h.add(_);const w=new M(new N(n*.26,2.1,.2),l);w.position.set(-n*.24,1.05,v+.02),h.add(w);const T=new M(new N(n*.12,2.3,.2),g);T.position.set(-n*.02,1.15,v+.02),h.add(T);const b=(A,C,S,y)=>{const E=new M(new N(S+.35,y+.35,.14),u);E.position.set(A,C,v),h.add(E);const I=new M(new N(S,y,.18),g);I.position.set(A,C,v+.02),h.add(I)};b(n*.26,1.55,n*.22,1.45),b(-n*.26,4.35,n*.24,1.5),b(-n*.02,4.35,n*.09,1.45),b(n*.26,4.35,n*.22,1.45)}function M1(i,t){const n=[[15.883091,49.100311],[15.883006,49.100219],[15.882948,49.100165],[15.88289,49.100099],[15.882838,49.100033],[15.882809,49.100011],[15.882767,49.099994],[15.882718,49.100006],[15.882683,49.100044],[15.882663,49.100125],[15.882644,49.100203],[15.882611,49.100303],[15.882587,49.100389],[15.882577,49.100451],[15.882573,49.10048],[15.882581,49.100505],[15.882617,49.100518],[15.882693,49.100521],[15.882746,49.100508],[15.88284,49.100464],[15.882914,49.100415],[15.882985,49.100354],[15.883027,49.100327]].map(([T,b])=>We(T,b)),s=We(os.ebott.lon,os.ebott.lat),o=t.getSurfaceHeight(s.x,s.z),r=new jt;r.position.set(s.x,o,s.z);const a=n.map(T=>({x:T.x-s.x,z:T.z-s.z})),c=5.8,h=[{scale:.88,h:.12},{scale:.72,h:c*.28},{scale:.54,h:c*.58},{scale:.34,h:c*.84},{scale:.15,h:c}],d=[],u=[],p=a.length,l=[];for(let T=0;T<h.length;T++){const b=h[T],A=T/(h.length-1),C=[];for(const S of a){const y=S.x*b.scale,E=S.z*b.scale,U=(t.getSurfaceHeight(s.x+y,s.z+E)-o)*(1-A)+b.h;d.push(y,U,E),C.push(U)}l.push(C)}for(let T=0;T<h.length-1;T++){const b=T*p,A=(T+1)*p;for(let C=0;C<p;C++){const S=(C+1)%p;u.push(b+C,b+S,A+C),u.push(b+S,A+S,A+C)}}const g=new Re;g.setAttribute("position",new se(d,3)),g.setIndex(u),g.computeVertexNormals();const x=new H({color:3046706,roughness:.92,side:_e,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),m=new M(g,x);m.castShadow=!0,m.receiveShadow=!0,r.add(m);const f=new H({color:988970,roughness:.95}),v=new M(new Ft(2.3,1.6,.45,16),f);v.position.set(0,c-.12,0),r.add(v);const _=new H({color:6045747,roughness:.9}),w=new H({color:1793568,roughness:.88});for(let T=0;T<8;T++){const b=Math.floor(T/8*p),A=a[b],C=A.x*.56,S=A.z*.56,y=l[2][b],E=new M(new Ft(.18,.25,2.2,7),_);E.position.set(C,y+1,S),r.add(E);const I=new M(new Jn(1.75,1),w);I.position.set(C,y+2.8,S),r.add(I)}return i.add(r),{pos:s,baseY:o,peakH:c}}function y1(i,t,e=null){const n=new jt,s=()=>{const xt=document.createElement("canvas");xt.width=256,xt.height=256;const K=xt.getContext("2d");K.fillStyle="#736d65",K.fillRect(0,0,256,256);const et=8,ot=8,rt=256/ot,vt=256/et,At=["#c7c1b6","#b8b2a6","#d1cbc0","#aca69b","#bfb9ad","#c2bcb0"];for(let Ut=0;Ut<et;Ut++){const q=Ut%2*(rt*.5);for(let nt=-1;nt<=ot;nt++){const L=nt*rt+q+2,Et=Ut*vt+2,ft=rt-4,zt=vt-4,yt=((Ut*7+(nt+4)*13)%At.length+At.length)%At.length;K.fillStyle=At[yt],K.beginPath(),K.roundRect(L,Et,ft,zt,4),K.fill(),K.fillStyle="rgba(255,255,255,0.12)",K.fillRect(L+2,Et+1,ft-4,3),K.fillStyle="rgba(0,0,0,0.14)",K.fillRect(L+2,Et+zt-3,ft-4,2)}}const pt=new ke(xt);return pt.wrapS=$e,pt.wrapT=$e,pt.colorSpace=ge,pt},o=new H({map:s(),color:16777215,roughness:.9,side:_e,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),r=new H({color:9741240,roughness:.78}),a=new H({color:959977,roughness:.15,metalness:.35}),c=new H({color:16043883,roughness:.76}),h=new H({color:16710119,roughness:.7}),d=new H({color:7887944,roughness:.65}),u=new H({color:15381256,roughness:.3,metalness:.75}),p=new H({color:6045747,roughness:.9}),l=new H({color:3046706,roughness:.88}),g=new H({color:10105874,roughness:.75}),x={x:101,z:10.5},m={x:216,z:-38.5},f=We(15.89342,49.09417),v=We(15.89296,49.09406),_=24,w=[],T=[],b=[];for(let xt=0;xt<=_;xt++){const K=xt/_;for(let et=0;et<=_;et++){const ot=et/_,rt=(1-ot)*(1-K)*x.x+ot*(1-K)*m.x+ot*K*f.x+(1-ot)*K*v.x,vt=(1-ot)*(1-K)*x.z+ot*(1-K)*m.z+ot*K*f.z+(1-ot)*K*v.z,At=t.getSurfaceHeight(rt,vt)+.14;w.push(rt,At,vt),T.push(rt*.42,vt*.42)}}for(let xt=0;xt<_;xt++)for(let K=0;K<_;K++){const et=xt*(_+1)+K,ot=et+1,rt=et+(_+1),vt=rt+1;b.push(et,rt,ot,ot,rt,vt)}const A=new Re;A.setAttribute("position",new se(w,3)),A.setAttribute("uv",new se(T,2)),A.setIndex(b),A.computeVertexNormals();const C=new M(A,o);C.receiveShadow=!0,C.renderOrder=1,n.add(C);const S=new tn({color:16317180,side:_e,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3});for(let xt=-11.75;xt<=26.8;xt+=5.5)for(const K of[197,206]){const et=new je(4.4,.14);et.rotateX(-Math.PI/2);const ot=new M(et,S);ot.position.set(K,t.getSurfaceHeight(K,xt)+.17,xt),ot.renderOrder=3,n.add(ot)}for(const xt of[194.8,208.2]){const K=new je(.14,38.5,1,14);K.rotateX(-Math.PI/2);const et=K.attributes.position;for(let rt=0;rt<et.count;rt++){const vt=7.5+et.getZ(rt);et.setY(rt,t.getSurfaceHeight(xt,vt)+.17)}const ot=new M(K,S);ot.position.set(xt,0,7.5),ot.renderOrder=3,n.add(ot)}const y=We(15.892989,49.094367),E=t.getSurfaceHeight(y.x,y.z),I=new M(new Ft(3.2,3.4,.85,8),r);I.position.set(y.x,E+.425,y.z),I.castShadow=!0,I.receiveShadow=!0,n.add(I);const U=new M(new Ft(2.75,2.75,.88,8),a);U.position.set(y.x,E+.45,y.z),n.add(U);const z=new M(new Ft(.45,.55,1.9,8),r);if(z.position.set(y.x,E+.95,y.z),n.add(z),e){const xt=[];for(let K=0;K<8;K++){const et=K/8*Math.PI*2;xt.push({x:y.x+Math.cos(et)*3.4,z:y.z+Math.sin(et)*3.4})}e.addBuilding({minX:y.x-3.4,maxX:y.x+3.4,minZ:y.z-3.4,maxZ:y.z+3.4,roofY:E+2.2,points:xt})}for(const[xt,K]of[[-5.2,-5.2],[5.2,-5.2],[-5.2,5.2],[5.2,5.2]]){const et=y.x+xt,ot=y.z+K,rt=t.getSurfaceHeight(et,ot),vt=new M(new Ft(.18,.25,2.8,7),p);vt.position.set(et,rt+1.4,ot),n.add(vt);const At=new M(new Jn(2.1,1),l);At.position.set(et,rt+3.8,ot),At.castShadow=!0,n.add(At),e&&e.addBuilding({minX:et-.35,maxX:et+.35,minZ:ot-.35,maxZ:ot+.35,roofY:rt+5.5})}for(const[xt,K,et]of[[-7.5,0,Math.PI/2],[7.5,0,Math.PI/2],[0,-7.5,0],[0,7.5,0]]){const ot=new M(new N(2,.5,.65),g);if(ot.position.set(y.x+xt,E+.35,y.z+K),ot.rotation.y=et,n.add(ot),e){const rt=et===0?1:.33,vt=et===0?.33:1,At=y.x+xt,pt=y.z+K;e.addBuilding({minX:At-rt,maxX:At+rt,minZ:pt-vt,maxZ:pt+vt,roofY:E+1.1})}}const O=We(15.89242,49.09434),F=t.getSurfaceHeight(O.x,O.z);e&&e.addBuilding({minX:O.x-2.3,maxX:O.x+2.3,minZ:O.z-1.7,maxZ:O.z+1.7,roofY:F+12});const V=new jt;V.position.set(O.x,F,O.z);const Y=new M(new N(4.4,2.4,3.2),c);Y.position.set(0,1.2,0),V.add(Y);const at=new M(new N(3.8,1.7,3.28),h);at.position.set(0,1.2,0),V.add(at);const it=new M(new N(2.2,2.4,1.8),c);it.position.set(0,3.6,0),V.add(it);for(const xt of[-1.6,1.6]){const K=new M(new N(.95,1.1,.95),h);K.position.set(xt,2.95,0),V.add(K);const et=new M(new Ft(.28,.35,1.6,8),h);et.position.set(xt,4.3,0),V.add(et)}for(const xt of[-.52,.52]){const K=new M(new Ft(.26,.32,6.2,12),d);K.position.set(xt,7.9,0),V.add(K);const et=new M(new Ft(.42,.28,.65,10),u);et.position.set(xt,11.2,0),V.add(et)}const _t=new M(new Jn(.95,1),h);_t.position.set(0,12.1,0),_t.scale.set(1.3,.85,.9),V.add(_t);const St=Fn(1.4,u);return St.position.set(0,12.6,0),V.add(St),V.traverse(xt=>{xt.isMesh&&(xt.castShadow=!0,xt.receiveShadow=!0)}),n.add(V),i.add(n),[C]}function S1(i,t,e=null){const o=t.getSurfaceHeight(-58.5,-159.5),r=.45,a=new jt;a.position.set(-58.5,o,-159.5),a.rotation.y=r;const c=new H({color:3359061,roughness:.5,metalness:.65}),h=new H({color:1976635,roughness:.55,metalness:.55}),d=6.2;for(const _ of[-4.1,4.1]){const w=new M(new Ft(.22,.26,d,10),c);if(w.position.set(_,d*.5-2,0),w.castShadow=!0,w.receiveShadow=!0,a.add(w),e){const T=Math.cos(r),b=Math.sin(r),A=-58.5+_*T,C=-159.5-_*b;e.addBuilding({minX:A-.3,maxX:A+.3,minZ:C-.3,maxZ:C+.3,roofY:o+10.6})}}const u=11.2,p=6.3,l=4.2+p*.5,g=new M(new N(u+.35,p+.35,.28),h);g.position.set(0,l,0),g.castShadow=!0,g.receiveShadow=!0,a.add(g);const x=new qx().load("./billboard-hala.jpg");x.colorSpace=ge;const m=new H({map:x,emissive:16777215,emissiveMap:x,emissiveIntensity:.35,roughness:.6,metalness:.04}),f=new M(new je(u,p),m);f.position.set(0,l,.16),a.add(f);const v=new M(new je(u,p),m);return v.position.set(0,l,-.16),v.rotation.y=Math.PI,a.add(v),i.add(a),a}function b1(i,t){const e=new jt,n=-121.25,s=-249,o=-33.5/45,r=-30/45,a=-r,c=o,h=15.5,d=42,u=new H({color:4674921,roughness:.9,side:_e,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),p=new tn({color:16317180,side:_e,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),l=new je(h,d,6,16);l.rotateX(-Math.PI/2);const g=l.attributes.position;for(let w=0;w<g.count;w++){const T=g.getX(w),b=g.getZ(w),A=n+a*T+o*b,C=s+c*T+r*b;g.setXYZ(w,A,t.getSurfaceHeight(A,C)+.21,C)}l.computeVertexNormals();const x=new M(l,u);x.receiveShadow=!0,x.renderOrder=3,e.add(x);const m=-Math.atan2(c,a);for(let w=-19.25;w<=19.3;w+=5.5)for(const T of[-5,5]){const b=n+a*T+o*w,A=s+c*T+r*w,C=new je(4.6,.14);C.rotateX(-Math.PI/2);const S=new M(C,p);S.position.set(b,t.getSurfaceHeight(b,A)+.23,A),S.rotation.y=m,S.renderOrder=4,e.add(S)}for(const w of[-7.4,7.4]){const T=new je(38.5,.14,14,1);T.rotateX(-Math.PI/2);const b=T.attributes.position;for(let C=0;C<b.count;C++){const S=b.getX(C),y=n+a*w+o*S,E=s+c*w+r*S;b.setXYZ(C,y,t.getSurfaceHeight(y,E)+.23,E)}const A=new M(T,p);A.renderOrder=4,e.add(A)}const f=[],v=Math.atan2(a,c),_=Math.atan2(-a,-c);for(let w=-16.5;w<=16.6;w+=5.5)f.push({x:n+a*-5+o*w,z:s+c*-5+r*w,h:v}),f.push({x:n+a*5+o*w,z:s+c*5+r*w,h:_});return i.add(e),{groundMesh:x,slots:f}}function E1(i,t,e=null){const n=new jt,s=(u,p,l,g)=>{const x=document.createElement("canvas");x.width=512,x.height=256;const m=x.getContext("2d");m.fillStyle=p,m.fillRect(0,0,512,256),m.fillStyle=l,m.fillRect(0,0,512,46),m.fillStyle=g,m.font="bold 26px system-ui, sans-serif",m.textAlign="center",m.textBaseline="middle",m.fillText(u,256,24);const f=8,v=4,_=18,w=58,T=(512-_*2)/f,b=(244-w)/v;for(let y=0;y<v;y++)for(let E=0;E<f;E++){if(E===3&&(y===1||y===2))continue;const I=_+E*T+3,U=w+y*b+3;m.fillStyle="#e2e8f0",m.fillRect(I,U,T-6,b-6),m.strokeStyle="#475569",m.lineWidth=2,m.strokeRect(I,U,T-6,b-6)}const A=_+3*T+4,C=w+b+4;m.fillStyle="#0f172a",m.fillRect(A,C,T-8,b*2-8),m.fillStyle="#38bdf8",m.fillRect(A+6,C+8,T-20,b-6);const S=new ke(x);return S.colorSpace=ge,S},o=-91.8,r=-222.5,a=[{x:-87,z:-230.6,rotY:Math.atan2(8.9,-11.6)+Math.PI,brand:"AlzaBox",main:"#15803d",accent:"#84cc16",text:"#0f172a",bodyColor:1467700},{x:-88.2,z:-219.2,rotY:Math.atan2(o- -88.2,r- -219.2),brand:"GLS Box",main:"#0c236e",accent:"#f59e0b",text:"#0f172a",bodyColor:662617},{x:-99.5,z:-215.2,rotY:Math.atan2(o- -99.5,r- -215.2),brand:"Z-BOX",main:"#b91c1c",accent:"#f8fafc",text:"#b91c1c",bodyColor:10033947}],c=5,h=2.25,d=.78;for(const u of a){const p=t.getSurfaceHeight(u.x,u.z),l=new jt;l.position.set(u.x,p,u.z),l.rotation.y=u.rotY;const g=new H({color:u.bodyColor,roughness:.55,metalness:.15}),x=new H({map:s(u.brand,u.main,u.accent,u.text),roughness:.5,metalness:.1}),m=new M(new N(c,h+.5,d),g);m.position.set(0,h*.5-.25,0),m.castShadow=!0,m.receiveShadow=!0,l.add(m);const f=new M(new je(c-.08,h-.08),x);f.position.set(0,h*.5,d*.5+.015),l.add(f);const v=new M(new N(c+.16,.08,d+.25),g);if(v.position.set(0,h+.04,.06),v.castShadow=!0,l.add(v),n.add(l),e){const _=Math.cos(u.rotY),w=Math.sin(u.rotY),T=c*.5,b=d*.5,A=[[-T,-b],[T,-b],[T,b],[-T,b]].map(([y,E])=>({x:u.x+y*_+E*w,z:u.z-y*w+E*_})),C=A.map(y=>y.x),S=A.map(y=>y.z);e.addBuilding({minX:Math.min(...C),maxX:Math.max(...C),minZ:Math.min(...S),maxZ:Math.max(...S),roofY:p+h+.1,points:A})}}return i.add(n),n}function T1(i,t,e=null){const n=new jt,s=new H({color:1976635,roughness:.5,metalness:.4}),o=new H({color:3718648,roughness:.15,metalness:.2,transparent:!0,opacity:.55}),r=new H({color:10105874,roughness:.75}),a=[{x:-63,z:-211.5,rotY:-2.17},{x:-76.8,z:-222,rotY:1.15},{x:-80.2,z:-235.5,rotY:2.35},{x:-92.5,z:-246.8,rotY:2.35}];for(const c of a){const h=t.getSurfaceHeight(c.x,c.z),d=new jt;d.position.set(c.x,h,c.z),d.rotation.y=c.rotY;const u=new M(new N(6.8,.14,2.1),s);u.position.set(0,2.55,0),u.rotation.x=.08,u.castShadow=!0,d.add(u);const p=new M(new N(6.5,2.35,.08),o);p.position.set(0,1.25,-.85),d.add(p);const l=new M(new N(3.4,.1,.45),r);l.position.set(0,.48,-.45),d.add(l);for(const g of[-3.1,0,3.1]){const x=new M(new N(.12,2.75,.12),s);x.position.set(g,1.25,-.85),x.castShadow=!0,d.add(x)}if(n.add(d),e){const g=Math.cos(c.rotY),x=Math.sin(c.rotY),m=3.25,f=.25,v=[[-m,-.85-f],[m,-.85-f],[m,-.85+f],[-m,-.85+f]].map(([T,b])=>({x:c.x+T*g+b*x,z:c.z-T*x+b*g})),_=v.map(T=>T.x),w=v.map(T=>T.z);e.addBuilding({minX:Math.min(..._),maxX:Math.max(..._),minZ:Math.min(...w),maxZ:Math.max(...w),roofY:h+2.7,points:v})}}return i.add(n),n}function A1(){const i=new vd,t=new Dd(8);i.background=new he(2300438),i.fog=new Ur(2826267,.008);const e=new Cd(16776171,7886138,1.5);i.add(e);const n=new Pd(16775149,.85);n.position.set(-8,24,6),i.add(n);const s=16,o=14,r=15,a=5.5,c=new H({color:16116694,roughness:.72,side:_e}),h=new H({color:14262339,roughness:.65}),d=new H({color:12157812,roughness:.42}),u=new H({color:16436245,roughness:.25,metalness:.8}),p=new H({color:8917815,roughness:.88}),l=new H({color:3875604,roughness:.75}),g=new H({color:16317180,roughness:.5}),x=new H({color:2696484,roughness:.55}),m=new tn({color:16708551}),f=document.createElement("canvas");f.width=256,f.height=256;const v=f.getContext("2d");for(let j=0;j<4;j++)for(let st=0;st<4;st++)v.fillStyle=(st+j)%2===0?"#f5ebe0":"#8c4a32",v.fillRect(st*64,j*64,64,64);const _=new ke(f);_.wrapS=$e,_.wrapT=$e,_.colorSpace=ge,_.repeat.set(14,14);const w=new H({map:_,roughness:.42}),T=new M(new Ft(s+.5,s+.5,.2,32),w);T.scale.set(1,1,o/s),T.position.set(0,-.1,0),i.add(T);const b=12,A=12,C=s+b*.42,S=new M(new N(b,.2,A),w);S.position.set(C,-.1,0),i.add(S);const y=document.createElement("canvas");y.width=512,y.height=256;const E=y.getContext("2d");E.fillStyle="#eadcc8",E.fillRect(0,0,512,256);const I=E.createLinearGradient(0,0,0,74);I.addColorStop(0,"#c29b70"),I.addColorStop(.5,"#9f7b65"),I.addColorStop(1,"#dec9ab"),E.fillStyle=I,E.fillRect(0,0,512,74);for(let j=0;j<4;j++){const st=j*128;E.fillStyle="#b98374",E.fillRect(st+6,74,24,182),E.fillStyle="#d4af37",E.fillRect(st+4,74,28,12),E.fillStyle="#6b4f3b",E.fillRect(st+48,114,54,92)}const U=new ke(y);U.wrapS=$e,U.colorSpace=ge,U.repeat.set(3,1);const z=new H({map:U,roughness:.7,side:en}),O=.42,F=new M(new Ft(s,s,r,32,1,!0,Math.PI/2+O,Math.PI*2-O*2),z);F.scale.set(1,1,o/s),F.position.set(0,r/2,0),i.add(F);const V=new M(new Ft(s*.85,s,.9,32,1,!0),h);V.material=new H({color:14262339,roughness:.6,side:_e}),V.scale.set(1,1,o/s),V.position.set(0,r,0),i.add(V);const Y=s*.84,at=o*.84,it=new M(new Ft(Y,Y,a,32,1,!0),c);it.scale.set(1,1,at/Y),it.position.set(0,r+a/2,0),i.add(it);for(let j=0;j<10;j++){const st=j/10*Math.PI*2,ht=new M(new N(1.8,3.2,.25),m);ht.position.set(Math.cos(st)*(Y-.15),r+a/2,Math.sin(st)*(at-.15)),ht.rotation.y=-st+Math.PI/2,i.add(ht)}const _t=document.createElement("canvas");_t.width=512,_t.height=512;const St=_t.getContext("2d"),xt=St.createRadialGradient(256,256,28,256,256,256);xt.addColorStop(0,"#fef3c7"),xt.addColorStop(.35,"#e6b87d"),xt.addColorStop(.7,"#9c6b4e"),xt.addColorStop(1,"#6b4c3b"),St.fillStyle=xt,St.fillRect(0,0,512,512),St.strokeStyle="rgba(250, 204, 21, 0.5)",St.lineWidth=6;for(let j=80;j<=230;j+=50)St.beginPath(),St.arc(256,256,j,0,Math.PI*2),St.stroke();const K=new ke(_t);K.colorSpace=ge;const et=new H({map:K,roughness:.65,side:en}),ot=new M(new Fe(Y,32,16,0,Math.PI*2,0,Math.PI*.5),et);ot.scale.set(1,.85,at/Y),ot.position.set(0,r+a,0),i.add(ot);for(let j=0;j<10;j++){const st=j/10*Math.PI*2;if(Math.abs(Math.sin(st))<.25)continue;const ht=Math.cos(st)*(s-.7),ct=Math.sin(st)*(o-.7),Nt=new M(new N(1.1,r,.9),d);Nt.position.set(ht,r/2,ct),Nt.rotation.y=-st+Math.PI/2,i.add(Nt);const Mt=new M(new N(1.35,.9,1.15),u);Mt.position.set(ht,r-.5,ct),Mt.rotation.y=-st+Math.PI/2,i.add(Mt)}const rt=new M(new N(s*2.15,.04,2.3),p);rt.position.set(2.5,.02,0),i.add(rt);for(const j of[-1,1])for(let st=0;st<7;st++){const ht=-s*.55+st*2.2,ct=j*3.5,Nt=new M(new N(.65,.55,4),l);Nt.position.set(ht,.28,ct),i.add(Nt);const Mt=new M(new N(.14,1.05,4),l);Mt.position.set(ht-.28,.55,ct),i.add(Mt),t.addBuilding({minX:ht-.38,maxX:ht+.34,minZ:ct-2,maxZ:ct+2,roofY:.65})}const vt=s*.72,At=-o*.48,pt=new M(new Ft(.28,.35,3,8),d);pt.position.set(vt,1.5,At),i.add(pt),t.addBuilding({minX:vt-.45,maxX:vt+.45,minZ:At-.45,maxZ:At+.45,roofY:3});const Ut=new M(new Ft(1,.65,2.1,8),u);Ut.position.set(vt,3.8,At),i.add(Ut);const q=new M(new vi(1.25,1.1,8),u);q.position.set(vt,6.4,At),i.add(q);const nt=new M(new N(.6,r,A),c);nt.position.set(C+b/2,r/2,0),i.add(nt);for(const j of[-1,1]){const st=new M(new N(b,r,.6),c);st.position.set(C,r/2,j*(A/2)),i.add(st)}const L=new M(new N(b,.4,A),c);L.position.set(C,r,0),i.add(L);const Et=new M(new N(6.8,.45,A*.78),p);Et.position.set(C+1.4,.225,0),i.add(Et);const ft=new M(new N(1.5,1.25,3.8),g);ft.position.set(C+2.6,1.05,0),i.add(ft),t.addBuilding({minX:C+1.85,maxX:C+3.35,minZ:-1.9,maxZ:1.9,roofY:1.7});const zt=new M(new N(.95,1.9,1.2),u);zt.position.set(C+3.4,2.3,0),i.add(zt);const yt=new M(new N(.5,9.8,5.2),u);yt.position.set(C+b/2-.55,6.4,0),i.add(yt);const Gt=new M(new N(.55,8.8,4.3),x);Gt.position.set(C+b/2-.6,6.4,0),i.add(Gt);for(const j of[-1,1]){const st=new M(new Ft(.35,.48,2.8,8),g);st.position.set(C+4,3.2,j*3.2),i.add(st)}const Pt=new M(new N(.4,4.4,3),l);Pt.position.set(-s+.25,2.2,0),i.add(Pt);const D=new Ar(16770229,2.8,50,1);D.position.set(0,13,0),i.add(D);const P=new Ar(16772565,3,36,1);return P.position.set(C,8,0),i.add(P),{scene:i,spawnPos:new W(-11.5,0,0),collisionWorld:t,rx:s,rz:o}}function C1(i,t,e=null){const n=new jt,s=-356,o=9.5,r=104.97,a=59.22,c=.625875,h=Math.cos(c),d=Math.sin(c),u=(q,nt)=>({x:s+q*h-nt*d,z:o+q*d+nt*h}),p=r/2,l=a/2+1.2,g=l+6.8,x=document.createElement("canvas");x.width=512,x.height=128;const m=x.getContext("2d");m.fillStyle="#a63a2b",m.fillRect(0,0,512,128),m.fillStyle="rgba(255,255,255,0.82)";for(let q=0;q<=6;q++){const nt=Math.round(q/6*124)+1;m.fillRect(0,nt,512,q===0||q===6?3:2)}const f=new ke(x);f.wrapS=$e,f.repeat.set(16,1),f.colorSpace=ge;const v=new H({map:f,roughness:.88,side:_e,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),_=[],w=12,T=24;for(let q=0;q<w;q++){const nt=-p+q/w*r;_.push({cx:nt,cz:0,nx:0,nz:1,u:q/w})}for(let q=0;q<T;q++){const nt=Math.PI/2-q/T*Math.PI;_.push({cx:p,cz:0,nx:Math.cos(nt),nz:Math.sin(nt),u:1+q/T})}for(let q=0;q<w;q++){const nt=p-q/w*r;_.push({cx:nt,cz:0,nx:0,nz:-1,u:2+q/w})}for(let q=0;q<T;q++){const nt=-Math.PI/2-q/T*Math.PI;_.push({cx:-p,cz:0,nx:Math.cos(nt),nz:Math.sin(nt),u:3+q/T})}const b=_.length,A=[],C=[],S=[];for(let q=0;q<=b;q++){const nt=_[q%b],L=q===b?4:nt.u,Et=u(nt.cx+nt.nx*l,nt.cz+nt.nz*l),ft=u(nt.cx+nt.nx*g,nt.cz+nt.nz*g);A.push(Et.x,t.getSurfaceHeight(Et.x,Et.z)+.14,Et.z),A.push(ft.x,t.getSurfaceHeight(ft.x,ft.z)+.14,ft.z),C.push(L,0,L,1)}for(let q=0;q<b;q++){const nt=q*2,L=nt+1,Et=nt+2,ft=nt+3;S.push(nt,L,Et,L,ft,Et)}const y=new Re;y.setAttribute("position",new se(A,3)),y.setAttribute("uv",new se(C,2)),y.setIndex(S),y.computeVertexNormals();const E=new M(y,v);E.receiveShadow=!0,E.renderOrder=2,n.add(E);const I=new H({color:6583435,roughness:.9,side:_e,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});for(const q of[-1,1]){const nt=[],L=[];for(let Gt=0;Gt<=6;Gt++){const Pt=Gt/6*l;for(let D=0;D<=T;D++){const P=q===1?-Math.PI/2+D/T*Math.PI:Math.PI/2+D/T*Math.PI,j=u(q*p+Math.cos(P)*Pt,Math.sin(P)*Pt);nt.push(j.x,t.getSurfaceHeight(j.x,j.z)+.16,j.z)}}const ft=T+1;for(let Gt=0;Gt<6;Gt++)for(let Pt=0;Pt<T;Pt++){const D=Gt*ft+Pt,P=D+1,j=D+ft,st=j+1;L.push(D,P,j,P,st,j)}const zt=new Re;zt.setAttribute("position",new se(nt,3)),zt.setIndex(L),zt.computeVertexNormals();const yt=new M(zt,I);yt.receiveShadow=!0,yt.renderOrder=3,n.add(yt)}const U=document.createElement("canvas");U.width=1024,U.height=512;const z=U.getContext("2d");for(let q=0;q<16;q++)z.fillStyle=q%2===0?"#3f7d3a":"#4a8b44",z.fillRect(q*64,0,64,512);z.strokeStyle="rgba(255,255,255,0.92)",z.lineWidth=5;const O=18;z.strokeRect(O,O,1024-O*2,512-O*2),z.beginPath(),z.moveTo(512,O),z.lineTo(512,512-O),z.stroke(),z.beginPath(),z.arc(512,256,72,0,Math.PI*2),z.stroke(),z.fillStyle="#ffffff",z.beginPath(),z.arc(512,256,6,0,Math.PI*2),z.fill();for(const q of[-1,1]){const nt=q===-1?O:1024-O;z.strokeRect(q===-1?nt:nt-145,116,145,280),z.strokeRect(q===-1?nt:nt-52,188,52,136),z.beginPath(),z.arc(nt-q*98,256,56,q===-1?-.65:Math.PI-.65,q===-1?.65:Math.PI+.65),z.stroke()}const F=new ke(U);F.colorSpace=ge;const V=new H({map:F,roughness:.9,side:_e,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),Y=new je(r,a,16,10);Y.rotateX(-Math.PI/2);const at=Y.attributes.position;for(let q=0;q<at.count;q++){const nt=at.getX(q),L=at.getZ(q),Et=u(nt,L);at.setXYZ(q,Et.x,t.getSurfaceHeight(Et.x,Et.z)+.19,Et.z)}Y.computeVertexNormals();const it=new M(Y,V);it.receiveShadow=!0,it.renderOrder=4,n.add(it);const _t=new H({color:16317180,roughness:.35}),St=new H({color:14870768,roughness:.8,transparent:!0,opacity:.45,side:_e});for(const q of[-1,1]){const ft=u(q*(p-.6),0),zt=t.getSurfaceHeight(ft.x,ft.z)+.19,yt=new jt;yt.position.set(ft.x,zt,ft.z),yt.rotation.y=-c+(q===1?0:Math.PI);for(const D of[-1,1]){const P=new M(new Ft(.08,.08,2.44,8),_t);P.position.set(0,2.44/2,D*(7.32/2)),yt.add(P)}const Gt=new M(new Ft(.08,.08,7.32+.16,8),_t);Gt.rotation.x=Math.PI/2,Gt.position.set(0,2.44,0),yt.add(Gt);const Pt=new M(new je(7.32,2.44),St);Pt.rotation.y=Math.PI/2,Pt.position.set(1.6,2.44/2,0),yt.add(Pt),n.add(yt)}const xt=new H({color:14075817,roughness:.92,side:_e,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),K=new H({color:15195331,roughness:.9,side:_e,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),et=[[-108,-10],[-91,-18],[-94,14]],ot=new dn;et.forEach(([q,nt],L)=>{const Et=u(q,nt);L===0?ot.moveTo(Et.x,-Et.z):ot.lineTo(Et.x,-Et.z)}),ot.closePath();const rt=new Ni(ot);rt.rotateX(-Math.PI/2);const vt=rt.attributes.position;for(let q=0;q<vt.count;q++)vt.setY(q,t.getSurfaceHeight(vt.getX(q),vt.getZ(q))+.06);rt.computeVertexNormals();const At=new M(rt,xt);At.receiveShadow=!0,n.add(At);for(const[q,nt,L]of[[-98,-6,3.6],[-96,3,4.4]]){const Et=u(q,nt),ft=new Nr(L,20);ft.rotateX(-Math.PI/2);const zt=new M(ft,K);zt.position.set(Et.x,t.getSurfaceHeight(Et.x,Et.z)+.08,Et.z),n.add(zt)}const pt=new H({color:9741240,roughness:.75}),Ut=new H({color:3359061,roughness:.6});for(const[q,nt,L,Et,ft]of[[0,g+3.2,34,3.6,2.2],[-18,-40.01,6,1.8,2.1],[18,-40.01,6,1.8,2.1]]){const zt=u(q,nt),yt=t.getSurfaceHeight(zt.x,zt.z),Gt=new M(new N(L,ft,Et),pt);Gt.position.set(zt.x,yt+ft/2,zt.z),Gt.rotation.y=-c,Gt.castShadow=!0,Gt.receiveShadow=!0,n.add(Gt);const Pt=new M(new N(L+.4,.25,Et+.5),Ut);if(Pt.position.set(zt.x,yt+ft+.15,zt.z),Pt.rotation.y=-c,n.add(Pt),e){const D=L/2,P=Et/2,j=[u(q-D,nt-P),u(q+D,nt-P),u(q+D,nt+P),u(q-D,nt+P)];let st=1/0,ht=-1/0,ct=1/0,Nt=-1/0;for(const Mt of j)Mt.x<st&&(st=Mt.x),Mt.x>ht&&(ht=Mt.x),Mt.z<ct&&(ct=Mt.z),Mt.z>Nt&&(Nt=Mt.z);e.addBuilding({minX:st,maxX:ht,minZ:ct,maxZ:Nt,minY:yt-.5,maxY:yt+ft+.5,roofY:yt+ft+.5,points:j})}}return i.add(n),n}const Dn={minLat:49.08,maxLat:49.108,minLon:15.87,maxLon:15.915},R1="https://ags.cuzk.gov.cz/arcgis1/services/ORTOFOTO_WM/MapServer/WMSServer";function Ud(i,t){const{lon:e,lat:n}=Ld(i,t),s=(e-Dn.minLon)/(Dn.maxLon-Dn.minLon),o=(n-Dn.minLat)/(Dn.maxLat-Dn.minLat),r=s>=0&&s<=1&&o>=0&&o<=1;return{u:Math.max(0,Math.min(1,s)),v:Math.max(0,Math.min(1,o)),inside:r}}async function P1(){const e=document.createElement("canvas");e.width=1024*4,e.height=1024*4;const n=e.getContext("2d"),s=(Dn.maxLat-Dn.minLat)/4,o=(Dn.maxLon-Dn.minLon)/4,r=[];for(let a=0;a<4;a++)for(let c=0;c<4;c++){const h=Dn.maxLat-a*s,d=h-s,u=Dn.minLon+c*o,p=u+o,l=`${R1}?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=0&STYLES=&CRS=EPSG:4326&BBOX=${d.toFixed(6)},${u.toFixed(6)},${h.toFixed(6)},${p.toFixed(6)}&WIDTH=1024&HEIGHT=1024&FORMAT=image/jpeg`;r.push(z1(l).then(g=>{n.drawImage(g,c*1024,a*1024,1024,1024)}))}try{await Promise.all(r);const a=new ke(e);return a.colorSpace=ge,a.anisotropy=4,a.needsUpdate=!0,a}catch{return null}}function z1(i){return new Promise((t,e)=>{const n=new Image;n.crossOrigin="anonymous",n.onload=()=>t(n),n.onerror=()=>e(new Error("WMS image load failed")),n.src=i})}const Sh={primary:{width:9,texType:"asphalt_marked",yOffset:.28},secondary:{width:7.5,texType:"asphalt_marked",yOffset:.26},tertiary:{width:6.5,texType:"asphalt_marked",yOffset:.24},residential:{width:5.2,texType:"asphalt_plain",yOffset:.22},living_street:{width:4.6,texType:"asphalt_plain",yOffset:.21},unclassified:{width:4.8,texType:"asphalt_plain",yOffset:.21},service:{width:3.6,texType:"asphalt_plain",yOffset:.19},track:{width:3,texType:"track",yOffset:.18},footway:{width:1.8,texType:"footway",yOffset:.16},path:{width:1.6,texType:"footway",yOffset:.16},cycleway:{width:2.2,texType:"track",yOffset:.18}},I1={ochre:"#e2a83b",terracotta:"#b84528",cream:"#f5ebd6",beige:"#e6d7b9",grey:"#94a3b8",gray:"#94a3b8",brown:"#7c4a2d",red:"#b91c1c",yellow:"#f4cf6b",orange:"#ea580c",white:"#f8fafc",black:"#1e293b",green:"#15803d",blue:"#1d4ed8"};async function L1(i,t,e){var y,E,I;let n=null,s="map.geojson";for(const U of["map.geojson","/map.geojson","game/dist/map.geojson","/game/dist/map.geojson","game/public/map.geojson","/game/public/map.geojson","export.geojson","/export.geojson"])try{const z=await fetch(U);if(z.ok){const O=await z.json();if((y=O==null?void 0:O.features)!=null&&y.length){n=O,s=U;break}}}catch{}if(!n)throw new Error("Nepodařilo se načíst map.geojson ani export.geojson");const o=[];for(const U of n.features){const z=U.properties||{},O=U.geometry;if((O==null?void 0:O.type)==="LineString"&&z.waterway&&((E=O.coordinates)==null?void 0:E.length)>=2){const F=z.waterway==="river",V=F?5.5:2.1,Y=F?3.2:2.2,at=F?1.45:.95,it=O.coordinates.map(([ot,rt])=>We(ot,rt)),_t=[];let St=1/0,xt=-1/0,K=1/0,et=-1/0;for(let ot=0;ot<it.length;ot++){const rt=it[ot];if(rt.x<St&&(St=rt.x),rt.x>xt&&(xt=rt.x),rt.z<K&&(K=rt.z),rt.z>et&&(et=rt.z),ot<it.length-1){const vt=it[ot+1],At=vt.x-rt.x,pt=vt.z-rt.z,Ut=At*At+pt*pt;Ut>1e-4&&_t.push({ax:rt.x,az:rt.z,dx:At,dz:pt,lenSq:Ut})}}if(_t.length>0){const ot=V+Y+2;o.push({minX:St-ot,maxX:xt+ot,minZ:K-ot,maxZ:et+ot,halfWidth:V,bankWidth:Y,depth:at,segs:_t})}}}t.setWaterways(o);const r=new Map,a=new Map,c=[],h=new Map,d=[],u=[],p=[],l=[],g=[],x=new jt,m=new jt;let f=0,v=0,_=0,w=0;for(const U of n.features){const z=U.properties||{},O=U.geometry;if(!(!O||!O.coordinates)){if(O.type==="Polygon"&&z.building){if(U.id==="way/1053581828"||U.id==="way/1053581829")continue;const F=O.coordinates[0];if(!F||F.length<4)continue;const V=F.slice(0,-1).map(([ht,ct])=>We(ht,ct));if(U.id==="way/358381417")for(const ht of V)ht.x-=.25,ht.z+=1.1;const Y=dr(V),at=t.getHeight(Y.centerX,Y.centerZ),it=i1(U.id,z,{x:Y.centerX,z:Y.centerZ});let _t=null;if(it==="od_rokyta"){const Mt=-15.110000000000007,kt=Math.hypot(-14.11,Mt),re=-Mt/kt,Ct=-14.11/kt,Vt=5.74*re+-50.87*Ct,te=N1(V,re,Ct,Vt+1.8);te&&te.length>=3&&(_t=te)}const St=F1(V),xt=Math.hypot(Y.centerX,Y.centerZ),K=Math.abs(Math.sin(Y.centerX*12.9898+Y.centerZ*78.233)*43758.5453)%1,et=it==="hotel_opera"?"hotel_opera":it==="radnice"?"radnice":k1(z,St,xt),ot=it==="zs_breziny"?12.8:it==="k_raji_405"?5.8:it==="radnice"?8.8:it==="stara_zbrojnice"?6.8:it==="od_rokyta"?8.6:it==="hotel_opera"?11.2:B1(z,et,St),rt=_t||V,vt=_t?dr(rt):Y,At=it==="kostel"?34:it==="zamek"?19.5:it==="nadrazi"?11.5:ot,pt=it&&it!=="zs_breziny"&&it!=="k_raji_405"&&it!=="radnice"&&it!=="stara_zbrojnice"&&it!=="od_rokyta"&&it!=="hotel_opera";if(it!=="zamek"&&e.addBuilding({minX:vt.minX,maxX:vt.maxX,minZ:vt.minZ,maxZ:vt.maxZ,points:rt,roofY:at+(it?At:ot),skipRoofBox:!!pt}),it){const ht=wh(V);if(x.add(s1(it,Y,at,ht,e)),z.name){const ct=z.name.replace(/\s*\(ve výstavbě\)/i,""),Nt=it==="kostel"?at+51:at+34;m.add(bc(ct,ht.centerX,Nt,ht.centerZ))}if(w++,it!=="zs_breziny"&&it!=="k_raji_405"&&it!=="radnice"&&it!=="stara_zbrojnice"&&it!=="od_rokyta"&&it!=="hotel_opera")continue}const Ut=it==="zs_breziny"?O1(V,We(15.8898,49.09434).z):V;if(!Ut||Ut.length<3)continue;const q=it==="hotel_opera"||it==="radnice"?new he(16777215):bh(z["building:colour"],H1(et,K)),nt=ht=>{if(!ht)return;ya(ht,q);let ct=r.get(et);ct||(ct=[],r.set(et,ct)),ct.push(ht)};let L=at;for(const ht of Ut){const ct=t.getSurfaceHeight(ht.x,ht.z);ct<L&&(L=ct)}const Et=L-1.2;if(_t){nt(Sa(_t,Et,at+3.4-Et,3.4)),nt(Sa(V,at+3.4,ot+.5-3.4,ot-3.4));const ht=Math.hypot(-8.37-5.74,-65.98- -50.87),ct=new jt,Nt=new H({color:13358561,roughness:.9,side:_e}),Mt=new tn({color:16707722}),kt=new M(new N(5.2,.25,ht+1.2),Nt);kt.position.set((-8.37+5.74)/2-1.1,at+3.4,(-65.98+-50.87)/2+1),kt.rotation.y=Math.atan2(-8.37-5.74,-65.98- -50.87),ct.add(kt);for(const re of[-.32,0,.32]){const Ct=new M(new N(1.1,.08,.35),Mt);Ct.position.set(0,-.15,re*ht),kt.add(Ct)}i.add(ct)}else nt(Sa(Ut,Et,at+ot-Et,ot));const ft=U.id==="way/358383658"?"flat":G1(z,et),zt=wh(Ut),yt=St/Math.max(1,zt.length*zt.thickness),Gt=Ut.length>10||yt<.78,Pt=ft==="flat"||Gt,D=Math.min(3.6,Math.max(1.5,zt.thickness*.24)),P=Pt?9741240:12076328,j=bh(z["roof:colour"],P);let st=null;if(Pt?st=((I=Th(Ut,at+ot))==null?void 0:I.toNonIndexed())||null:ft==="gabled"?st=V1(Ut,zt,at+ot,D):st=W1(Ut,zt,at+ot,D),st){if(Ud(Y.centerX,Y.centerZ).inside){const Mt=st.clone();D1(Mt),ya(Mt,new he(16777215)),c.push(Mt)}ya(st,j);const ct=Pt?"flat":"tile";let Nt=a.get(ct);Nt||(Nt=[],a.set(ct,Nt)),Nt.push(st)}z.name&&!it&&m.add(bc(z.name,Y.centerX,at+ot+6.5,Y.centerZ)),f++}else if(O.type==="LineString"&&z.highway){if(U.id==="way/1424222923"||U.id==="way/1424222924")continue;const F=Sh[z.highway]||Sh.residential,V=O.coordinates.map(([it,_t])=>We(it,_t));if(z.highway==="service"&&V.some(it=>it.x>=145&&it.x<=228&&it.z>=-32&&it.z<=42))continue;const Y=z.bridge==="yes"?.42:0,at=Eh(V,F.width,F.yOffset+Y,t);if(at){let it=h.get(F.texType);it||(it=[],h.set(F.texType,it)),it.push(at),v++}if(["primary","secondary","tertiary","residential","unclassified"].includes(z.highway)){let it=0;for(let _t=1;_t<V.length;_t++)it+=Math.hypot(V[_t].x-V[_t-1].x,V[_t].z-V[_t-1].z);it>=18&&d.push(V)}}else if(O.type==="LineString"&&z.waterway){const F=z.waterway==="river",V=F?11:4.2,Y=F?.62:.48,at=O.coordinates.map(([_t,St])=>We(_t,St)),it=Eh(at,V,Y,t);it&&(u.push(it),p.push({pts:at,width:V}),_++)}else if(O.type==="Polygon"&&z.natural==="water"){const F=O.coordinates[0];if(F&&F.length>=4){const V=F.slice(0,-1).map(([_t,St])=>We(_t,St)),Y=dr(V),at=t.getSurfaceHeight(Y.centerX,Y.centerZ)+.22,it=Th(V,at);it&&(u.push(it),_++)}}else if(O.type==="Polygon"&&z.leisure==="park"){const F=O.coordinates[0];if(F&&F.length>=4){const V=F.slice(0,-1).map(([it,_t])=>We(it,_t)),Y=dr(V),at=U1(V,Y,.15,t);at&&(l.push(at),g.push(V))}}}}for(const[U,z]of r.entries()){const O=Rs(z,!1);if(!O)continue;const F=new H({map:Jx(U),vertexColors:!0,roughness:.85,metalness:.04,side:_e}),V=new M(O,F);V.castShadow=!0,V.receiveShadow=!0,i.add(V)}const T=new jt;for(const[U,z]of a.entries()){const O=Rs(z,!1);if(!O)continue;const F=new H({map:Oi(U),vertexColors:!0,roughness:.78,metalness:.05,side:_e}),V=new M(O,F);V.castShadow=!0,V.receiveShadow=!0,T.add(V)}i.add(T);const b=new jt;if(b.visible=!1,c.length>0){const U=Rs(c,!1);if(U){const z=new H({color:16777215,roughness:.82,metalness:.04,side:_e}),O=new M(U,z);O.position.y=.03,O.castShadow=!0,O.receiveShadow=!0,b.add(O),i.add(b),P1().then(F=>{F&&(z.map=F,z.needsUpdate=!0,b.visible=!0)})}}const A=[];for(const[U,z]of h.entries()){const O=Rs(z,!1);if(!O)continue;const F=U==="asphalt_marked",V=U==="asphalt_plain",Y=F?-4:V?-3:-2,at=new H({map:Qx(U),roughness:.9,metalness:.03,side:_e,polygonOffset:!0,polygonOffsetFactor:Y,polygonOffsetUnits:Y}),it=new M(O,at);it.receiveShadow=!0,it.renderOrder=F?4:V?3:2,i.add(it),A.push(it)}if(u.length>0){const U=Rs(u,!1);if(U){const z=new H({color:165063,roughness:.2,metalness:.35,side:_e,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),O=new M(U,z);O.receiveShadow=!0,O.renderOrder=3,i.add(O)}}if(l.length>0){const U=Rs(l,!1);if(U){const z=new H({color:1409085,roughness:.95,side:_e,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),O=new M(U,z);O.receiveShadow=!0,O.renderOrder=1,i.add(O)}}i.add(x),i.add(m);const{busRoute:C,findRoadPath:S}=Z1(n);return{sourceName:s,buildingCount:f,roadCount:v,waterCount:_,landmarkCount:w,roadPaths:d,busRoute:C,findRoadPath:S,roadMeshes:A,roofMeshes:T.children,waterPaths:p,parkPolys:g,landmarkGroup:x,toggleOrtofotoRoofs:()=>b.children.length===0?!1:(b.visible=!b.visible,b.visible)}}function bh(i,t){if(!i||typeof i!="string")return new he(t);const e=i.trim().toLowerCase(),n=I1[e]||e;try{return new he(n)}catch{return new he(t)}}function ya(i,t){const e=i.attributes.position.count,n=new Float32Array(e*3);for(let s=0;s<e;s++)n[s*3]=t.r,n[s*3+1]=t.g,n[s*3+2]=t.b;i.setAttribute("color",new ln(n,3))}function D1(i){const t=i.attributes.position,e=new Float32Array(t.count*2);for(let n=0;n<t.count;n++){const{u:s,v:o}=Ud(t.getX(n),t.getZ(n));e[n*2]=s,e[n*2+1]=o}i.setAttribute("uv",new ln(e,2))}function U1(i,t,e,n){if(i.length<3)return null;const s=new dn;i.forEach((l,g)=>{g===0?s.moveTo(l.x,-l.z):s.lineTo(l.x,-l.z)}),s.closePath();const o=new Ni(s);o.rotateX(-Math.PI/2);const a=o.toNonIndexed().attributes.position;let c=[];for(let l=0;l<a.count;l+=3)c.push([{x:a.getX(l),z:a.getZ(l)},{x:a.getX(l+1),z:a.getZ(l+1)},{x:a.getX(l+2),z:a.getZ(l+2)}]);const h=3.5*3.5;for(let l=0;l<10;l++){const g=[];let x=!1;for(const[m,f,v]of c){const _=(f.x-m.x)**2+(f.z-m.z)**2,w=(v.x-f.x)**2+(v.z-f.z)**2,T=(m.x-v.x)**2+(m.z-v.z)**2;if(Math.max(_,w,T)<=h){g.push([m,f,v]);continue}if(x=!0,_>=w&&_>=T){const A={x:(m.x+f.x)*.5,z:(m.z+f.z)*.5};g.push([m,A,v],[A,f,v])}else if(w>=_&&w>=T){const A={x:(f.x+v.x)*.5,z:(f.z+v.z)*.5};g.push([m,f,A],[m,A,v])}else{const A={x:(v.x+m.x)*.5,z:(v.z+m.z)*.5};g.push([m,f,A],[A,f,v])}}if(c=g,!x)break}const d=new Float32Array(c.length*9),u=new Float32Array(c.length*6);for(let l=0;l<c.length;l++){const[g,x,m]=c[l],f=n.getSurfaceHeight(g.x,g.z)+e,v=n.getSurfaceHeight(x.x,x.z)+e,_=n.getSurfaceHeight(m.x,m.z)+e,w=l*9;d[w]=g.x,d[w+1]=f,d[w+2]=g.z,d[w+3]=x.x,d[w+4]=v,d[w+5]=x.z,d[w+6]=m.x,d[w+7]=_,d[w+8]=m.z}const p=new Re;return p.setAttribute("position",new ln(d,3)),p.setAttribute("uv",new ln(u,2)),p.computeVertexNormals(),p}function N1(i,t,e,n){const s=[];for(let o=0;o<i.length;o++){const r=i[o],a=i[(o+1)%i.length],c=r.x*t+r.z*e,h=a.x*t+a.z*e,d=c>=n,u=h>=n;if(d&&u)s.push(a);else if(d&&!u){const p=(n-c)/(h-c||1e-9);s.push({x:r.x+p*(a.x-r.x),z:r.z+p*(a.z-r.z)})}else if(!d&&u){const p=(n-c)/(h-c||1e-9);s.push({x:r.x+p*(a.x-r.x),z:r.z+p*(a.z-r.z)}),s.push(a)}}return s}function O1(i,t){const e=[];for(let n=0;n<i.length;n++){const s=i[n],o=i[(n+1)%i.length],r=s.z>=t,a=o.z>=t;if(r&&a)e.push(o);else if(r&&!a){const c=(t-s.z)/(o.z-s.z);e.push({x:s.x+c*(o.x-s.x),z:t})}else if(!r&&a){const c=(t-s.z)/(o.z-s.z);e.push({x:s.x+c*(o.x-s.x),z:t}),e.push(o)}}return e}function F1(i){let t=0;for(let e=0;e<i.length;e++){const n=i[e],s=i[(e+1)%i.length];t+=n.x*s.z-s.x*n.z}return Math.abs(t)*.5}function B1(i,t,e){if(i.height){const n=parseFloat(String(i.height).replace(",","."));if(!Number.isNaN(n)&&n>1)return n}if(i["building:levels"]){const n=parseFloat(i["building:levels"]);if(!Number.isNaN(n)&&n>0)return n*3.2}switch(t){case"apartments":return 12.8;case"industrial":return e>900?8.2:6.8;case"garage":return 2.8;case"historic":return 8.8;case"commercial":return 7.2;default:return e>160?6.6:5.4}}function k1(i,t,e){switch(i.building){case"apartments":return"apartments";case"industrial":case"warehouse":return"industrial";case"garage":case"garages":case"shed":return"garage";case"commercial":case"retail":return"commercial";case"school":case"public":case"civic":return"historic"}return t<55?"garage":t>450&&e>340?"industrial":e<320&&t>=80?"historic":"house"}function H1(i,t=.5){const e=n=>n[Math.floor(t*n.length)%n.length];switch(i){case"historic":return e([16177292,15984072,14870768,16108455,16377759]);case"apartments":return e([14410732,15067115,16639626,13761253]);case"industrial":return e([9741240,7893356,11051678]);case"garage":return e([14078929,13358561,15197668]);case"commercial":return e([16708551,16639626,14742270]);default:return e([16116694,16710119,16638664,14871785,15394025,15979957])}}function G1(i,t){const e=(i["roof:shape"]||"").toLowerCase();if(e==="flat")return"flat";if(e==="gabled"||e==="half-hipped")return"gabled";if(e==="hipped"||e==="pyramidal")return"hipped";switch(t){case"industrial":case"garage":return"flat";case"historic":case"commercial":case"apartments":return"hipped";default:return"gabled"}}function Sa(i,t,e,n=e){if(i.length<3)return null;const s=[],o=[],r=[],a=Math.max(3.2,Math.round(n/3.2)*3.2),c=a-e;let h=0;for(let u=0;u<i.length;u++){const p=i[u],l=i[(u+1)%i.length],g=Math.hypot(l.x-p.x,l.z-p.z);if(g<.05)continue;const x=s.length/3;s.push(p.x,t,p.z,l.x,t,l.z,l.x,t+e,l.z,p.x,t+e,p.z),o.push(0,c,g,c,g,a,0,a),r.push(x,x+1,x+2),r.push(x,x+2,x+3),h+=4}if(h===0)return null;const d=new Re;return d.setAttribute("position",new se(s,3)),d.setAttribute("uv",new se(o,2)),d.setIndex(r),d.computeVertexNormals(),d}function V1(i,t,e,n){if(i.length<3)return null;const s=e+n,o=t.centerX,r=t.centerZ,a=Math.cos(t.angle),c=-Math.sin(t.angle),h=Math.max(.2,t.length*.5-.25),d={x:o-a*h,z:r-c*h},u={x:o+a*h,z:r+c*h},p=m=>{const f=(m.x-d.x)**2+(m.z-d.z)**2,v=(m.x-u.x)**2+(m.z-u.z)**2;return f<=v?d:u},l=[],g=[];for(let m=0;m<i.length;m++){const f=i[m],v=i[(m+1)%i.length],_=p(f),w=p(v),T=Math.hypot(v.x-f.x,v.z-f.z);_===w?(l.push(f.x,e,f.z,v.x,e,v.z,_.x,s,_.z),g.push(0,0,T,0,T*.5,n*1.4)):(l.push(f.x,e,f.z,v.x,e,v.z,w.x,s,w.z,f.x,e,f.z,w.x,s,w.z,_.x,s,_.z),g.push(0,0,T,0,T,n*1.4,0,0,T,n*1.4,0,n*1.4))}const x=new Re;return x.setAttribute("position",new se(l,3)),x.setAttribute("uv",new se(g,2)),x.computeVertexNormals(),x}function W1(i,t,e,n){if(i.length<3)return null;const s=e+n,o=t.centerX,r=t.centerZ,a=Math.cos(t.angle),c=-Math.sin(t.angle),h=t.length/Math.max(1,t.thickness),d=[],u=[];if(h>1.35){const l=Math.max(.4,(t.length-t.thickness*.72)*.5),g={x:o-a*l,z:r-c*l},x={x:o+a*l,z:r+c*l},m=f=>{const v=(f.x-g.x)**2+(f.z-g.z)**2,_=(f.x-x.x)**2+(f.z-x.z)**2;return v<=_?g:x};for(let f=0;f<i.length;f++){const v=i[f],_=i[(f+1)%i.length],w=m(v),T=m(_),b=Math.hypot(_.x-v.x,_.z-v.z);w===T?(d.push(v.x,e,v.z,_.x,e,_.z,w.x,s,w.z),u.push(0,0,b,0,b*.5,n*1.4)):(d.push(v.x,e,v.z,_.x,e,_.z,T.x,s,T.z,v.x,e,v.z,T.x,s,T.z,w.x,s,w.z),u.push(0,0,b,0,b,n*1.4,0,0,b,n*1.4,0,n*1.4))}}else for(let l=0;l<i.length;l++){const g=i[l],x=i[(l+1)%i.length],m=Math.hypot(x.x-g.x,x.z-g.z);d.push(g.x,e,g.z,x.x,e,x.z,o,s,r),u.push(0,0,m,0,m*.5,n*1.4)}const p=new Re;return p.setAttribute("position",new se(d,3)),p.setAttribute("uv",new se(u,2)),p.computeVertexNormals(),p}function X1(i,t=8){if(i.length<2)return i;const e=[i[0]];for(let n=1;n<i.length;n++){const s=i[n-1],o=i[n],r=o.x-s.x,a=o.z-s.z,c=Math.hypot(r,a);if(c>t){const h=Math.ceil(c/t);for(let d=1;d<h;d++){const u=d/h;e.push({x:s.x+r*u,z:s.z+a*u})}}e.push(o)}return e}function Eh(i,t,e,n){if(i.length<2)return null;const s=X1(i,3),o=t/2,r=[],a=[],c=[],h=(x,m)=>{const f=m.x-x.x,v=m.z-x.z,_=Math.hypot(f,v)||1;return{tx:f/_,tz:v/_,nx:-v/_,nz:f/_}};let d=0;for(let x=0;x<s.length;x++){const m=s[x];x>0&&(d+=Math.hypot(m.x-s[x-1].x,m.z-s[x-1].z));let f,v,_=1;if(x===0){const I=h(m,s[1]);f=I.nx,v=I.nz}else if(x===s.length-1){const I=h(s[x-1],m);f=I.nx,v=I.nz}else{const I=h(s[x-1],m),U=h(m,s[x+1]);let z=I.nx+U.nx,O=I.nz+U.nz;const F=Math.hypot(z,O);if(F<1e-4)f=I.nx,v=I.nz;else{z/=F,O/=F;const V=Math.max(.55,z*I.nx+O*I.nz);f=z,v=O,_=1/V}}const w=o*_,T=m.x+f*w,b=m.z+v*w,A=m.x-f*w,C=m.z-v*w,S=n.getSurfaceHeight(m.x,m.z),y=Math.max(n.getSurfaceHeight(T,b),S)+e,E=Math.max(n.getSurfaceHeight(A,C),S)+e;if(r.push(T,y,b,A,E,C),a.push(0,d,1,d),x<s.length-1){const I=x*2;c.push(I,I+1,I+2),c.push(I+1,I+3,I+2)}}const u=(x,m,f)=>{const v=r.length/3,_=n.getSurfaceHeight(x.x,x.z)+e;r.push(x.x,_,x.z),a.push(.5,0);const w=Math.atan2(f,m),T=8;for(let b=0;b<=T;b++){const A=w-Math.PI/2+b/T*Math.PI,C=x.x+Math.cos(A)*o,S=x.z+Math.sin(A)*o,y=Math.max(n.getSurfaceHeight(C,S),n.getSurfaceHeight(x.x,x.z))+e;r.push(C,y,S),a.push(b/T,0),b>0&&c.push(v,v+b,v+b+1)}},p=h(s[0],s[1]);u(s[0],-p.tx,-p.tz);const l=h(s[s.length-2],s[s.length-1]);u(s[s.length-1],l.tx,l.tz);const g=new Re;return g.setAttribute("position",new se(r,3)),g.setAttribute("uv",new se(a,2)),g.setIndex(c),g.computeVertexNormals(),g}function Th(i,t){if(i.length<3)return null;const e=new dn;i.forEach((s,o)=>{o===0?e.moveTo(s.x,-s.z):e.lineTo(s.x,-s.z)}),e.closePath();const n=new Ni(e);return n.rotateX(-Math.PI/2),n.translate(0,t,0),n}function Z1(i){var u,p;const t=new Set(["primary","secondary","tertiary","residential","unclassified","service"]),e=[],n=[],s=new Map,o=2.5,r=l=>{const g=Math.round(l.x/o),x=Math.round(l.z/o);for(let _=-1;_<=1;_++)for(let w=-1;w<=1;w++){const T=s.get(`${g+_},${x+w}`);if(T){for(const b of T)if(Math.hypot(e[b].x-l.x,e[b].z-l.z)<2)return b}}const m=e.length;e.push({x:l.x,z:l.z}),n.push([]);const f=`${g},${x}`;let v=s.get(f);return v||(v=[],s.set(f,v)),v.push(m),m};for(const l of i.features)if(((u=l.geometry)==null?void 0:u.type)==="LineString"&&t.has((p=l.properties)==null?void 0:p.highway)){const g=l.geometry.coordinates.map(([x,m])=>We(x,m));for(let x=0;x<g.length-1;x++){const m=r(g[x]),f=r(g[x+1]);if(m===f)continue;const v=Math.hypot(e[m].x-e[f].x,e[m].z-e[f].z);n[m].push({to:f,d:v}),n[f].push({to:m,d:v})}}const a=(l,g)=>{let x=0,m=1/0;for(let f=0;f<e.length;f++){const v=Math.hypot(e[f].x-l,e[f].z-g);v<m&&(m=v,x=f)}return x},c=(l,g)=>{const x=new Float64Array(e.length);x.fill(1/0);const m=new Int32Array(e.length);m.fill(-1),x[l]=0;const f=[{u:l,d:0}];for(;f.length>0;){const _=f[0],w=f.pop();if(f.length>0){f[0]=w;let b=0;const A=f.length;for(;;){let C=b;const S=b*2+1,y=b*2+2;if(S<A&&f[S].d<f[C].d&&(C=S),y<A&&f[y].d<f[C].d&&(C=y),C===b)break;const E=f[b];f[b]=f[C],f[C]=E,b=C}}const T=_.u;if(!(_.d>x[T])){if(T===g)break;for(const b of n[T]){const A=x[T]+b.d;if(A<x[b.to]){x[b.to]=A,m[b.to]=T,f.push({u:b.to,d:A});let C=f.length-1;for(;C>0;){const S=C-1>>1;if(f[S].d<=f[C].d)break;const y=f[S];f[S]=f[C],f[C]=y,C=S}}}}}if(x[g]===1/0)return[];const v=[];for(let _=g;_!==-1;_=m[_])v.push(_);return v.reverse()},h=(l,g,x,m)=>{if(e.length<2)return[];const f=a(l,g),v=a(x,m);return c(f,v).map(w=>({...e[w]}))};let d=[];if(e.length>=2){const l=a(-1917,2126),g=a(-71.1,-227.1),x=a(-1231,-1881),m=c(l,g),f=c(g,x);d=[...m,...f.slice(1)].map(v=>({...e[v]}))}return{busRoute:d,findRoadPath:h}}function Y1(i,t,e=null){const n=new jt,s=[{x:105,z:37.5},{x:136,z:35.5},{x:147,z:37.5},{x:175,z:51.5},{x:179,z:65},{x:175,z:82},{x:162,z:80},{x:158,z:62},{x:138,z:53},{x:130,z:52},{x:107,z:52.5}],o=s.map(k=>k.x),r=s.map(k=>k.z);t.setMoatZones([{minX:Math.min(...o)-1,maxX:Math.max(...o)+1,minZ:Math.min(...r)-1,maxZ:Math.max(...r)+1,pts:s,rampWidth:2.6,depth:3.6}]);const a=new H({color:1793568,roughness:.9}),c=new H({color:3046706,roughness:.85}),h=new H({color:14668723,roughness:.95,side:_e,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),d=new H({color:13358561,roughness:.75}),u=new H({color:959977,roughness:.15,metalness:.3}),p=new H({color:6045747,roughness:.9}),l=new H({color:2255658,roughness:.88}),g=[],x=[],m=(k,B,X,tt,lt=0,dt=.9)=>{const Xt=t.getSurfaceHeight(k,B);g.push({x:k,y:Xt,z:B,w:X,h:dt,d:tt,rotY:lt})},f=[],v=(k,B,X,tt,lt=0)=>{const dt=Math.cos(-lt),Xt=Math.sin(-lt),Dt=-Xt,It=dt,R=X*.5,G=tt*.5,$=Math.max(1,Math.ceil(X/8)),J=[],Z=[];for(let bt=0;bt<=$;bt++){const Tt=-R+X*bt/$,Bt=k+dt*Tt,Zt=B+Xt*Tt,Ot=Bt+Dt*G,Qt=Zt+It*G,oe=Bt-Dt*G,ie=Zt-It*G,ue=t.getSurfaceHeight(Bt,Zt),ne=Math.max(t.getSurfaceHeight(Ot,Qt),ue)+.19,qt=Math.max(t.getSurfaceHeight(oe,ie),ue)+.19;if(J.push(Ot,ne,Qt,oe,qt,ie),bt<$){const He=bt*2;Z.push(He,He+1,He+2),Z.push(He+1,He+3,He+2)}}const gt=new Re;gt.setAttribute("position",new se(J,3)),gt.setIndex(Z),gt.computeVertexNormals();const Rt=new M(gt,h);Rt.receiveShadow=!0,Rt.renderOrder=4,n.add(Rt),f.push(Rt)},_=new H({color:1409085,roughness:.95,side:_e,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),w=new je(90,56,24,16);w.rotateX(-Math.PI/2);const T=w.attributes.position,b={x:125.87,z:85.97},A=-.2888,C=Math.cos(A),S=Math.sin(A);for(let k=0;k<T.count;k++){const B=T.getX(k),X=T.getZ(k)+24,tt=b.x+B*C+X*S,lt=b.z-B*S+X*C;T.setXYZ(k,tt,t.getSurfaceHeight(tt,lt)+.11,lt)}w.computeVertexNormals();const y=new M(w,_);y.receiveShadow=!0,y.renderOrder=1,n.add(y);const E=(k,B={},X=1.5,tt=1.6,lt=4.6)=>{const dt=k.reduce((R,G)=>R+G.x,0)/k.length,Xt=k.reduce((R,G)=>R+G.z,0)/k.length,Dt=R=>{const G=dt-R.x,$=Xt-R.z,J=Math.hypot(G,$)||1;return{x:R.x+G/J*X,z:R.z+$/J*X}},It=k.map(Dt);for(let R=0;R<It.length;R++){const G=It[R],$=It[(R+1)%It.length],J=$.x-G.x,Z=$.z-G.z,gt=Math.hypot(J,Z),Rt=-Math.atan2(Z,J),bt=B[R];if(bt){const Tt=J/(gt||1),Bt=Z/(gt||1),Zt=1.75,Ot=Math.max(Zt+.5,Math.min(gt-Zt-.5,(bt.x-G.x)*Tt+(bt.z-G.z)*Bt)),Qt=Ot-Zt,oe=G.x+Tt*(Qt*.5),ie=G.z+Bt*(Qt*.5);m(oe,ie,Qt+tt*.25,tt,Rt,lt);const ue=gt-(Ot+Zt),ne=$.x-Tt*(ue*.5),qt=$.z-Bt*(ue*.5);m(ne,qt,ue+tt*.25,tt,Rt,lt)}else{const Tt=(G.x+$.x)*.5,Bt=(G.z+$.z)*.5;m(Tt,Bt,gt+tt*.6,tt,Rt,lt)}}};E([{x:36.92,z:119.4},{x:73.69,z:129.62},{x:64.09,z:163.91},{x:27.36,z:153.54}],{1:{x:68.46,z:148.43},3:{x:31.69,z:138.21}}),E([{x:153.56,z:152.95},{x:180.4,z:160.6},{x:171.34,z:195.14},{x:144.74,z:187.66}],{1:{x:175.4,z:179.64},3:{x:148.75,z:171.91}});const I=We(15.8919804,49.0930655),U=t.getSurfaceHeight(I.x,I.z),z=new M(new Ft(5.3,5.6,.75,28),d);z.position.set(I.x,U+.375,I.z),z.castShadow=!0,z.receiveShadow=!0,n.add(z);const O=new M(new Ft(4.7,4.7,.78,28),u);O.position.set(I.x,U+.39,I.z),n.add(O);const F=new M(new Ft(.45,.6,1.8,12),d);if(F.position.set(I.x,U+.9,I.z),F.castShadow=!0,n.add(F),e){const k=[];for(let B=0;B<12;B++){const X=B/12*Math.PI*2;k.push({x:I.x+Math.cos(X)*5.6,z:I.z+Math.sin(X)*5.6})}e.addBuilding({minX:I.x-5.6,maxX:I.x+5.6,minZ:I.z-5.6,maxZ:I.z+5.6,roofY:U+2.4,points:k})}const V=.27,Y=Math.cos(V),at=Math.sin(V),it=(k,B,X,tt)=>({x:k+X*Y-tt*at,z:B+X*at+tt*Y}),_t=8.45,St=(k,B,X,tt,lt,dt,Xt=.4)=>{const Dt=Math.hypot(lt-X,dt-tt),It=Math.max(1,Math.ceil(Dt/1.2));for(let R=0;R<It;R++){const G=(R+.5)/It,$=X+(lt-X)*G,J=tt+(dt-tt)*G,Z=it(k,B,$,J);if(Math.hypot(Z.x-I.x,Z.z-I.z)<_t)continue;const gt=Math.atan2(dt-tt,lt-X);m(Z.x,Z.z,Dt/It+.08,Xt,-V-gt,.54)}},xt=(k,B,X,tt,lt,dt,Xt=.42,Dt=!0)=>{const R=Math.abs(lt-tt)*X/dt+.08;for(let G=0;G<dt;G++){const $=tt+(lt-tt)*(G+.5)/dt,J=k+Math.cos($)*X,Z=B+Math.sin($)*X;Dt&&Math.hypot(J-I.x,Z-I.z)<_t||m(J,Z,R,Xt,Math.PI/2-$,.54)}},K=.28,et=[{cx:100.5,cz:144.2,w:15,d:17,arcStart:V+Math.PI+K,arcEnd:V+Math.PI*1.5-K},{cx:122.2,cz:150.4,w:15,d:17,arcStart:V+Math.PI*1.5+K,arcEnd:V+Math.PI*2-K},{cx:115.6,cz:173.8,w:15,d:17,arcStart:V+K,arcEnd:V+Math.PI*.5-K},{cx:93.8,cz:167.4,w:15,d:17,arcStart:V+Math.PI*.5+K,arcEnd:V+Math.PI-K}];for(const k of et)xt(I.x,I.z,8.6,k.arcStart,k.arcEnd,10,.44,!1);for(const k of et){const B=k.w*.5,X=k.d*.5;St(k.cx,k.cz,-B,-X,B,-X,.44),St(k.cx,k.cz,-B,X,B,X,.44),St(k.cx,k.cz,-B,-X,-B,X,.44),St(k.cx,k.cz,B,-X,B,X,.44);const tt=B*.68,lt=X*.68;St(k.cx,k.cz,-tt,-lt,-1.3,-lt,.36),St(k.cx,k.cz,1.3,-lt,tt,-lt,.36),St(k.cx,k.cz,-tt,lt,-1.3,lt,.36),St(k.cx,k.cz,1.3,lt,tt,lt,.36),St(k.cx,k.cz,-tt,-lt,-tt,-1.4,.36),St(k.cx,k.cz,-tt,1.4,-tt,lt,.36),St(k.cx,k.cz,tt,-lt,tt,-1.4,.36),St(k.cx,k.cz,tt,1.4,tt,lt,.36);const dt=it(k.cx,k.cz,0,0);xt(dt.x,dt.z,2.2,0,Math.PI*2,14,.36,!0),xt(dt.x,dt.z,.85,0,Math.PI*2,8,.34,!0);for(const[Xt,Dt]of[[-B*.42,-X*.42],[B*.42,-X*.42],[-B*.42,X*.42],[B*.42,X*.42]]){const It=it(k.cx,k.cz,Xt,Dt);xt(It.x,It.z,1.55,0,Math.PI*1.55,8,.34,!0)}St(k.cx,k.cz,-B*.88,0,-2.3,0,.36),St(k.cx,k.cz,2.3,0,B*.88,0,.36),St(k.cx,k.cz,0,-X*.88,0,-2.3,.36),St(k.cx,k.cz,0,2.3,0,X*.88,.36)}const ot=new Fe(.68,10,8),rt=[[85.2,132.5],[83.6,138.8],[82,145.2],[80.4,151.5],[79.2,157.5],[77.6,163.8],[76,170.2],[88.8,133.5],[87.2,139.8],[85.6,146.2],[82.8,158.5],[81.2,164.8],[79.6,171.2],[136.5,146.5],[134.9,152.8],[133.3,159.2],[131.8,169.5],[130.2,175.8],[128.6,182.2],[140.2,147.5],[138.6,153.8],[137,160.2],[135.4,170.5],[133.8,176.8],[132.2,183.2]],vt=new Cs(ot,c,rt.length);vt.castShadow=!0,vt.receiveShadow=!0;const At=new Ke;rt.forEach(([k,B],X)=>{const tt=t.getSurfaceHeight(k,B);At.position.set(k,tt+.36,B),At.scale.set(1,.62,1),At.updateMatrix(),vt.setMatrixAt(X,At.matrix)}),vt.instanceMatrix.needsUpdate=!0,n.add(vt);const pt=We(15.8890079,49.0917934);t.getSurfaceHeight(pt.x,pt.z);const Ut=new ts(6.4,13.5,48,2);Ut.rotateX(-Math.PI/2);const q=Ut.attributes.position;for(let k=0;k<q.count;k++){const B=pt.x+q.getX(k),X=pt.z+q.getZ(k);q.setY(k,t.getSurfaceHeight(B,X)+.2)}Ut.computeVertexNormals();const nt=new M(Ut,h);nt.position.set(pt.x,0,pt.z),nt.receiveShadow=!0,nt.renderOrder=4,n.add(nt),f.push(nt);const L=6.5,Et=24,ft=2*Math.PI*L/Et+.25;for(let k=0;k<Et;k++){const B=k/Et*Math.PI*2,X=pt.x+Math.cos(B)*L,tt=pt.z+Math.sin(B)*L;m(X,tt,ft,1.2,Math.PI/2-B,1.35)}const zt=[{angle:-2.731,len:167},{angle:-2.133,len:123},{angle:-1.39,len:142},{angle:-.49,len:135},{angle:2.684,len:109}];for(const k of zt){const B=Math.cos(k.angle),X=Math.sin(k.angle),tt=13,lt=(tt+k.len)/2,dt=k.len-tt,Xt=pt.x+B*lt,Dt=pt.z+X*lt;v(Xt,Dt,dt,3.4,-k.angle);const It=-X,R=B;for(const G of[-1,1])for(let $=tt+8;$<k.len-13;$+=11){const J=pt.x+B*$+It*G*4.5,Z=pt.z+X*$+R*G*4.5;x.push({x:J,y:t.getSurfaceHeight(J,Z),z:Z,scale:.85+Math.abs(Math.sin($+k.angle))*.45})}}const yt=[[-4.3,186.9],[-6.2,208.1],[-5.3,217.4],[6.2,240.2],[12.6,253.7],[18.3,280.2],[21.7,301.9],[22.9,323.7],[20,335.3],[16.9,343],[7.2,358.9],[-.5,370],[-11.4,379.8],[-31.5,396.1],[-47.1,407.8],[-63.9,418.3],[-79.4,427.9],[-92.2,434.2],[-113.4,443.7],[-122.1,445.3],[-135.4,442.4],[-160.1,436.5],[-163.9,432],[-181,400.8],[-206.4,349.3],[-261.7,234.7],[-174.5,197.1],[-130.4,178.1],[-83.3,161.7],[-4.3,186.9]];for(let k=0;k<yt.length-1;k++){const[B,X]=yt[k],[tt,lt]=yt[k+1],dt=tt-B,Xt=lt-X,Dt=Math.hypot(dt,Xt),It=Math.max(1,Math.floor(Dt/14));for(let R=0;R<It;R++){const G=(R+.5)/It,$=B+dt*G,J=X+Xt*G,Z=pt.x-$,gt=pt.z-J,Rt=Math.hypot(Z,gt)||1,bt=$+Z/Rt*3.6,Tt=J+gt/Rt*3.6;x.push({x:bt,y:t.getSurfaceHeight(bt,Tt),z:Tt,scale:.9+Math.abs(Math.sin(bt*.1+Tt*.1))*.35})}}if(g.length>0){const k=new N(1,1,1),B=new Cs(k,a,g.length);B.castShadow=!0,B.receiveShadow=!0;const X=new Ke;if(g.forEach((tt,lt)=>{X.position.set(tt.x,tt.y+tt.h/2,tt.z),X.rotation.set(0,tt.rotY,0),X.scale.set(tt.w,tt.h,tt.d),X.updateMatrix(),B.setMatrixAt(lt,X.matrix)}),B.instanceMatrix.needsUpdate=!0,n.add(B),e)for(const tt of g){const lt=tt.w*.5,dt=tt.d*.5,Xt=Math.cos(tt.rotY),Dt=Math.sin(tt.rotY),It=[[-lt,-dt],[lt,-dt],[lt,dt],[-lt,dt]].map(([$,J])=>({x:tt.x+$*Xt+J*Dt,z:tt.z-$*Dt+J*Xt})),R=It.map($=>$.x),G=It.map($=>$.z);e.addBuilding({minX:Math.min(...R),maxX:Math.max(...R),minZ:Math.min(...G),maxZ:Math.max(...G),roofY:tt.y+tt.h*.5,points:It})}}if(x.length>0){const k=new Ft(.22,.32,3,7),B=new Jn(2.3,1),X=new Cs(k,p,x.length),tt=new Cs(B,l,x.length);X.castShadow=!0,tt.castShadow=!0,tt.receiveShadow=!0;const lt=new Ke;if(x.forEach((dt,Xt)=>{lt.position.set(dt.x,dt.y+1.5*dt.scale,dt.z),lt.rotation.set(0,Xt*.7,0),lt.scale.setScalar(dt.scale),lt.updateMatrix(),X.setMatrixAt(Xt,lt.matrix),lt.position.set(dt.x,dt.y+4*dt.scale,dt.z),lt.scale.set(dt.scale,dt.scale*1.15,dt.scale),lt.updateMatrix(),tt.setMatrixAt(Xt,lt.matrix)}),X.instanceMatrix.needsUpdate=!0,tt.instanceMatrix.needsUpdate=!0,n.add(X),n.add(tt),e)for(const dt of x){const Xt=.35*dt.scale;e.addBuilding({minX:dt.x-Xt,maxX:dt.x+Xt,minZ:dt.z-Xt,maxZ:dt.z+Xt,roofY:dt.y+5.5*dt.scale})}}const Gt=new H({color:12366755,roughness:.9}),Pt=new H({color:7893356,roughness:.85}),D=4,P=.7,j=[{h:D,pts:[{x:-271.3,z:233.4},{x:-166.3,z:442},{x:-151.2,z:472.1},{x:-135.7,z:479.2},{x:-1.6,z:389.8},{x:33.3,z:365.4},{x:39,z:365.7},{x:44.6,z:372.9},{x:133.86,z:303.74}]},{h:D,pts:[{x:136.51,z:301.62},{x:180.1,z:265.8},{x:184.9,z:240.3},{x:187.2,z:236.2}]},{h:D,pts:[{x:190.9,z:226.6},{x:190.6,z:217},{x:185.3,z:210.3},{x:189.5,z:158.3}]},{h:D,pts:[{x:189.6,z:153},{x:189.7,z:129.7}]},{h:D,pts:[{x:189.7,z:127.1},{x:189.6,z:121.1},{x:187.9,z:98.7},{x:185.1,z:81.1},{x:181.3,z:64.1},{x:179,z:54.9},{x:176.5,z:50.3},{x:174.9,z:49.1},{x:147.8,z:36},{x:145.2,z:33.2}]},{h:2,pts:[{x:138.5,z:31.2},{x:131.5,z:31.8},{x:125.6,z:32},{x:103.8,z:34.7},{x:94.6,z:25},{x:91,z:27.5},{x:87.8,z:29.5},{x:55.5,z:48},{x:49.5,z:51.5},{x:64.5,z:62.5}]},{h:4.5,pts:[{x:74.5,z:107.5,h:4.5},{x:27.5,z:107.5,h:4.5},{x:18.5,z:107.8,h:4.5},{x:.5,z:104.2,h:4},{x:-5.5,z:102.6,h:3.6},{x:-22.2,z:97.6,h:3.4},{x:-30.5,z:95.6,h:3.2},{x:-37.2,z:92.8,h:3.2},{x:-45.2,z:90,h:3},{x:-55,z:80.5,h:3},{x:-65.5,z:73.8,h:3},{x:-83.5,z:56.5,h:2.8},{x:-91.5,z:68,h:2},{x:-101,z:82,h:1.2},{x:-110.5,z:96,h:.35}]}],st=[];if(j.forEach(({h:k,pts:B})=>{for(let X=0;X<B.length-1;X++){const tt=B[X],lt=B[X+1],dt=tt.h??k,Xt=lt.h??k,Dt=lt.x-tt.x,It=lt.z-tt.z,R=Math.hypot(Dt,It),G=Math.abs(dt-Xt)>.05?4:12,$=Math.max(1,Math.ceil(R/G)),J=-Math.atan2(It,Dt);for(let Z=0;Z<$;Z++){const gt=Z/$,Rt=(Z+1)/$,bt=(gt+Rt)*.5,Tt=tt.x+Dt*gt,Bt=tt.z+It*gt,Zt=tt.x+Dt*Rt,Ot=tt.z+It*Rt,Qt=(Tt+Zt)*.5,oe=(Bt+Ot)*.5,ie=Math.hypot(Zt-Tt,Ot-Bt)+.15,ue=t.getSurfaceHeight(Qt,oe),ne=t.getMoatCarve?t.getMoatCarve(Qt,oe):0,qt=ue,pe=dt+(Xt-dt)*bt+ne;if(st.push({x:Qt,y:qt,z:oe,len:ie,rotY:J,h:pe}),e){const Pe=P*.5,Me=-Math.sin(-J)*Pe,be=Math.cos(-J)*Pe,ve=[{x:Tt+Me,z:Bt+be},{x:Zt+Me,z:Ot+be},{x:Zt-Me,z:Ot-be},{x:Tt-Me,z:Bt-be}];e.addBuilding({minX:Math.min(Tt,Zt)-Pe,maxX:Math.max(Tt,Zt)+Pe,minZ:Math.min(Bt,Ot)-Pe,maxZ:Math.max(Bt,Ot)+Pe,roofY:qt+pe,points:ve})}}}}),st.length>0){const k=new N(1,1,1),B=new Cs(k,Gt,st.length),X=new Cs(k,Pt,st.length);B.castShadow=!0,B.receiveShadow=!0,X.castShadow=!0,X.receiveShadow=!0;const tt=new Ke,lt=8;st.forEach((dt,Xt)=>{const Dt=dt.h,It=Dt+lt;tt.position.set(dt.x,dt.y+(Dt-lt)*.5-.1,dt.z),tt.rotation.set(0,dt.rotY,0),tt.scale.set(dt.len,It,P),tt.updateMatrix(),B.setMatrixAt(Xt,tt.matrix),tt.position.set(dt.x,dt.y+Dt-.04,dt.z),tt.scale.set(dt.len+.04,.18,P+.16),tt.updateMatrix(),X.setMatrixAt(Xt,tt.matrix)}),B.instanceMatrix.needsUpdate=!0,X.instanceMatrix.needsUpdate=!0,n.add(B),n.add(X)}const ht=[[{x:103.5,z:35.5},{x:94.5,z:26.5},{x:56.5,z:48.5},{x:65.5,z:61.5},{x:84,z:62},{x:99,z:50}]];for(const k of ht){const B=new dn;k.forEach((dt,Xt)=>{Xt===0?B.moveTo(dt.x,-dt.z):B.lineTo(dt.x,-dt.z)}),B.closePath();const X=new Ni(B);X.rotateX(-Math.PI/2);const tt=X.attributes.position;for(let dt=0;dt<tt.count;dt++){const Xt=tt.getX(dt),Dt=tt.getZ(dt);tt.setY(dt,t.getSurfaceHeight(Xt,Dt)+.12)}X.computeVertexNormals();const lt=new M(X,_);lt.receiveShadow=!0,lt.renderOrder=1,n.add(lt)}const ct=[[92,33.5,1.15],[84,38,1.05],[76.5,43.5,1.2],[69,49.5,.95],[88,45,1],[79.5,52,1.1]];for(const[k,B,X]of ct){const tt=t.getSurfaceHeight(k,B),lt=new M(new Ft(.2*X,.3*X,2.8*X,7),p);lt.position.set(k,tt+1.4*X,B),lt.castShadow=!0,n.add(lt);const dt=new M(new Jn(2.1*X,1),l);if(dt.position.set(k,tt+3.8*X,B),dt.scale.set(1,1.12,1),dt.castShadow=!0,dt.receiveShadow=!0,n.add(dt),e){const Xt=.34*X;e.addBuilding({minX:k-Xt,maxX:k+Xt,minZ:B-Xt,maxZ:B+Xt,roofY:tt+5.5*X})}}const Nt=[[96.5,33,.9],[90,39.5,1.05],[81.5,46.5,.9],[73.5,55,1],[64,52.5,.85],[93.5,48,.85]];for(const[k,B,X]of Nt){const tt=t.getSurfaceHeight(k,B),lt=new M(new Jn(.85*X,1),a);lt.position.set(k,tt+.52*X,B),lt.scale.set(1.2,.78,1.2),lt.castShadow=!0,lt.receiveShadow=!0,n.add(lt)}const Mt=new H({color:3706428,roughness:.86});[[176.2,60,.9],[178,70.5,1.05],[176,81.5,1.15],[182.2,87.5,.95],[177.5,96,1.2],[184.5,104.5,1],[175,107,1.25],[166,111,1.1],[182,116.5,1.15],[171.5,119.5,.95],[159.5,117.5,1.2],[178.5,128,1.3],[166,129.5,1.05],[154,124.5,1.15],[184.5,134.5,.9],[172,138.5,1.2],[160.5,137,1],[179,143,1.05],[-4,118,1.05],[-11,115.5,.95],[-15.5,124,1.1],[3.5,117.5,1],[7.5,124,.9],[15.5,119.5,1.15],[21,126.5,.95],[-13,136.5,1.05],[-21.5,135,1.15],[1,141,.95],[12.5,145.5,1.1],[22.5,148.5,.9],[182,169.5,.95],[180,177.5,1.05],[178.5,186.5,1],[177,195.5,1.1],[181.5,204.5,.95],[183.5,213.5,1.05],[177.5,218.5,1.1],[48.5,290,1.1],[58,288.5,1.25],[69,291.5,1],[81,294,1.3],[93,295,1.15],[105,295.5,.95],[52.5,303,1.2],[64.5,304.5,1.05],[76.5,306,1.35],[89.5,307,1],[100.5,304,1.15],[57.5,317,1.1],[69.5,319.5,1.25],[81,318,.95],[62,330,1.05],[-142,370,1.25],[-132,352,1.05],[-125,388,1.35],[-116,342,1.15],[-112,368,.95],[-108,405,1.3],[-98,335,1.2],[-94,360,1.4],[-90,390,1.05],[-82,412,1.25],[-76,345,1.1],[-72,375,1.35],[-64,328,1],[-60,395,1.2],[-52,352,1.3],[-44,378,1.05],[-34,335,1.25],[-26,362,1.15],[-18.5,-21.5,1.35],[-11,-23,1.5],[-4.5,-18.5,1.25],[-12.5,-12,1.4],[-5,-6.5,1.3],[-6,12.5,1.55],[2,14,1.3],[-8.5,23,1.45],[1.5,25.5,1.6],[-5.5,34,1.35],[3.5,36.5,1.45],[-12,39.5,1.25],[-17.5,48,1.5],[-7.5,46.5,1.35],[2.5,49,1.25],[-21,58,1.4],[-11.5,59.5,1.6],[-1.5,57.5,1.3],[-23.5,70,1.55],[-13.5,72,1.35],[-4,69.5,1.45],[-18,82,1.3],[-7.5,83,1.5]].forEach(([k,B,X],tt)=>{const lt=t.getSurfaceHeight(k,B),dt=new M(new Ft(.19*X,.29*X,2.7*X,7),p);dt.position.set(k,lt+1.35*X,B),dt.castShadow=!0,n.add(dt);const Xt=tt%2===0?l:Mt,Dt=new M(new Jn(2.05*X,1),Xt);if(Dt.position.set(k,lt+3.7*X,B),Dt.scale.set(1.05,1.12,.98),Dt.rotation.y=tt*1.37%(Math.PI*2),Dt.castShadow=!0,Dt.receiveShadow=!0,n.add(Dt),e){const It=.34*X;e.addBuilding({minX:k-It,maxX:k+It,minZ:B-It,maxZ:B+It,roofY:lt+5.4*X})}});const re=new H({color:8145453,roughness:.85}),Ct=new H({color:4860952,roughness:.9}),Vt=new H({color:16317180,roughness:.72}),te=new H({color:14870768,roughness:.65}),ae=new H({color:1976635,roughness:.5,metalness:.65}),$t=({start:k,end:B,width:X=3.2,archH:tt=1.4,plankCount:lt=30,postStep:dt=3,deckMat:Xt,railMat:Dt})=>{const It=B.x-k.x,R=B.z-k.z,G=Math.hypot(It,R),$=Math.atan2(R,It),J=(t.getSurfaceHeight(k.x,k.z)+t.getSurfaceHeight(B.x,B.z))*.5+.14,Z=-Math.sin($),gt=Math.cos($),Rt=new jt;for(let bt=0;bt<lt;bt++){const Tt=(bt+.5)/lt,Bt=Math.sin(Tt*Math.PI)*tt,Zt=Math.atan2(Math.cos(Tt*Math.PI)*Math.PI*tt,G),Ot=k.x+It*Tt,Qt=k.z+R*Tt,oe=J+Bt,ie=new M(new N(G/lt+.03,.12,X),Xt);if(ie.position.set(Ot,oe,Qt),ie.rotation.y=-$,ie.rotation.z=Zt,ie.castShadow=!0,ie.receiveShadow=!0,Rt.add(ie),bt%dt===0||bt===lt-1)for(const ue of[-1,1]){const ne=new M(new N(.11,1.05,.11),Dt);ne.position.set(Ot+Z*ue*(X*.46),oe+.52,Qt+gt*ue*(X*.46)),ne.castShadow=!0,Rt.add(ne)}}for(let bt=0;bt<lt-1;bt++){const Tt=(bt+.5)/lt,Bt=(bt+1.5)/lt,Zt=J+Math.sin(Tt*Math.PI)*tt+1.02,Ot=J+Math.sin(Bt*Math.PI)*tt+1.02,Qt=It*(Bt-Tt),oe=R*(Bt-Tt),ie=Ot-Zt,ue=Math.hypot(Qt,oe,ie);for(const ne of[-1,1]){const qt=k.x+It*((Tt+Bt)*.5)+Z*ne*(X*.46),He=k.z+R*((Tt+Bt)*.5)+gt*ne*(X*.46),pe=(Zt+Ot)*.5,Pe=new M(new N(ue+.04,.09,.1),Dt);Pe.position.set(qt,pe,He),Pe.rotation.y=-$,Pe.rotation.z=Math.atan2(ie,Math.hypot(Qt,oe)),Pe.castShadow=!0,Rt.add(Pe)}}n.add(Rt),t.addBridgeSurface({ax:k.x,az:k.z,bx:B.x,bz:B.z,halfWidth:X*.5,getHeightAtT:bt=>J+Math.sin(bt*Math.PI)*tt+.06})};$t({start:{x:119.5,z:292.1},end:{x:133.2,z:301.2},width:3.2,archH:1.35,plankCount:26,postStep:3,deckMat:re,railMat:Ct}),$t({start:{x:100.8,z:186.5},end:{x:94.2,z:212},width:3.2,archH:1.65,plankCount:36,postStep:4,deckMat:Vt,railMat:te}),$t({start:{x:-2.7,z:181.6},end:{x:3.7,z:159.7},width:3.2,archH:1.45,plankCount:30,postStep:3,deckMat:re,railMat:Ct}),$t({start:{x:10.68,z:237.6},end:{x:24.24,z:231.12},width:3.2,archH:1.25,plankCount:24,postStep:3,deckMat:re,railMat:Ct});const xe=[{x:133.86,z:303.74,openDir:-1},{x:136.51,z:301.62,openDir:1}],le=-Math.atan2(301.62-303.74,136.51-133.86);for(const k of xe){const B=t.getSurfaceHeight(k.x,k.z),X=new M(new N(.95,4.35,.95),Gt);X.position.set(k.x,B+2.1,k.z),X.rotation.y=le,X.castShadow=!0,X.receiveShadow=!0,n.add(X);const tt=new M(new N(1.12,.22,1.12),Pt);tt.position.set(k.x,B+4.35,k.z),tt.rotation.y=le,tt.castShadow=!0,n.add(tt);const lt=new jt;lt.position.set(k.x,B,k.z),lt.rotation.y=le+k.openDir*1.15;const dt=new M(new N(1.45,2.2,.08),ae);dt.position.set(-k.openDir*.72,1.25,0),dt.castShadow=!0,lt.add(dt),n.add(lt)}const de=new H({color:988970,roughness:.4,metalness:.75}),Q=[{x:189.5,z:158.3,openDir:1},{x:189.6,z:153,openDir:-1}],Wt=Math.PI/2;for(const k of Q){const B=t.getSurfaceHeight(k.x,k.z),X=new M(new N(1.05,4.45,1.05),Gt);X.position.set(k.x,B+2.15,k.z),X.castShadow=!0,X.receiveShadow=!0,n.add(X);const tt=new M(new N(1.22,.24,1.22),Pt);tt.position.set(k.x,B+4.45,k.z),tt.castShadow=!0,n.add(tt);const lt=new jt;lt.position.set(k.x,B,k.z),lt.rotation.y=Wt+k.openDir*1.3;const dt=2.4,Xt=new M(new N(dt,.1,.08),de);Xt.position.set(k.openDir*(dt*.5),3.15,0),lt.add(Xt);const Dt=new M(new N(dt,.12,.08),de);Dt.position.set(k.openDir*(dt*.5),.35,0),lt.add(Dt);for(let It=0;It<=7;It++){const R=k.openDir*(.15+It/7*(dt-.25)),G=new M(new Ft(.035,.035,2.95,6),de);G.position.set(R,1.75,0),G.castShadow=!0,lt.add(G)}n.add(lt)}const ut=189.7,wt=128.4,Yt=t.getSurfaceHeight(ut,wt),Ht=new jt;Ht.position.set(ut,Yt,wt),Ht.rotation.y=Math.PI/2;const ee=2.6,Ee=2.6,Xe=new M(new N(ee,.1,.08),de);Xe.position.set(0,Ee,0),Xe.castShadow=!0,Ht.add(Xe);const Se=new M(new N(ee,.07,.07),de);Se.position.set(0,Ee*.52,0),Se.castShadow=!0,Ht.add(Se);const rn=new M(new N(ee,.1,.08),de);rn.position.set(0,.15,0),rn.castShadow=!0,Ht.add(rn);for(const k of[-ee*.5,ee*.5]){const B=new M(new N(.1,Ee,.1),de);B.position.set(k,Ee*.5+.05,0),B.castShadow=!0,Ht.add(B)}for(let k=1;k<9;k++){const B=-ee*.5+k/9*ee,X=new M(new Ft(.032,.032,Ee-.12,6),de);X.position.set(B,Ee*.5+.08,0),X.castShadow=!0,Ht.add(X)}n.add(Ht),e&&e.addBuilding({minX:ut-.35,maxX:ut+.35,minZ:wt-ee*.5,maxZ:wt+ee*.5,roofY:Yt+Ee+1});const hn=({start:k,end:B,roadW:X=7.6,roadColor:tt=4148059,archLift:lt=.24})=>{const dt=B.x-k.x,Xt=B.z-k.z,Dt=Math.hypot(dt,Xt),It=Math.atan2(Xt,dt),R=-Math.sin(It),G=Math.cos(It),$=t.getSurfaceHeight(k.x,k.z)+.26,J=t.getSurfaceHeight(B.x,B.z)+.26,Z=Me=>(1-Me)*$+Me*J+Math.sin(Me*Math.PI)*lt,gt=new H({color:tt,roughness:.9,side:_e,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),Rt=12,bt=X*.5,Tt=bt+.5,Bt=[],Zt=[],Ot=[],Qt=[];for(let Me=0;Me<=Rt;Me++){const be=Me/Rt,ve=k.x+dt*be,ce=k.z+Xt*be,Be=Z(be);if(Bt.push(ve+R*bt,Be,ce+G*bt),Bt.push(ve-R*bt,Be,ce-G*bt),Ot.push(ve+R*Tt,Be-.04,ce+G*Tt),Ot.push(ve-R*Tt,Be-.04,ce-G*Tt),Ot.push(ve+R*Tt,Be-.52,ce+G*Tt),Ot.push(ve-R*Tt,Be-.52,ce-G*Tt),Me<Rt){const Ze=Me*2;Zt.push(Ze,Ze+1,Ze+2,Ze+1,Ze+3,Ze+2);const Le=Me*4,Ce=(Me+1)*4;Qt.push(Le,Le+1,Ce,Le+1,Ce+1,Ce),Qt.push(Le,Ce,Le+2,Le+2,Ce,Ce+2),Qt.push(Le+1,Le+3,Ce+1,Le+3,Ce+3,Ce+1)}}const oe=new Re;oe.setAttribute("position",new se(Bt,3)),oe.setIndex(Zt),oe.computeVertexNormals();const ie=new M(oe,gt);ie.receiveShadow=!0,ie.renderOrder=5,n.add(ie);const ue=new Re;ue.setAttribute("position",new se(Ot,3)),ue.setIndex(Qt),ue.computeVertexNormals();const ne=new M(ue,Gt);ne.castShadow=!0,ne.receiveShadow=!0,n.add(ne);const qt=new jt,He=Math.atan2(J-$,Dt),pe=(k.x+B.x)*.5,Pe=(k.z+B.z)*.5;qt.position.set(pe,($+J)*.5+lt*.5,Pe),qt.rotation.order="YXZ",qt.rotation.y=-It,qt.rotation.z=He;for(const Me of[-1,1]){const be=Me*(bt+.25),ve=new M(new N(Dt,.92,.44),Gt);ve.position.set(0,.42,be),ve.castShadow=!0,ve.receiveShadow=!0,qt.add(ve);const ce=new M(new N(Dt+.1,.14,.56),Pt);ce.position.set(0,.92,be),ce.castShadow=!0,qt.add(ce);for(const Be of[-Dt*.5+.35,0,Dt*.5-.35]){const Ze=new M(new N(.7,1.15,.68),Pt);Ze.position.set(Be,.5,be),Ze.castShadow=!0,qt.add(Ze)}}n.add(qt),t.addBridgeSurface({ax:k.x,az:k.z,bx:B.x,bz:B.z,halfWidth:bt+.3,getHeightAtT:Z})};hn({start:{x:196.17,z:214.96},end:{x:193.39,z:244.91},roadW:7.6,roadColor:4148059,archLift:.28}),hn({start:{x:-274.95,z:235.65},end:{x:-285.01,z:215.68},roadW:6.6,roadColor:4674921,archLift:.18}),hn({start:{x:332.69,z:61.54},end:{x:320.4,z:61.54},roadW:7.6,roadColor:4148059,archLift:.22}),hn({start:{x:141.85,z:32.19},end:{x:134.73,z:56.15},roadW:6.4,roadColor:6583435,archLift:.32});const Fi=t.getSurfaceHeight(134.73,56.15);for(const k of[{x:131.05,z:55.05,dir:1},{x:138.4,z:57.25,dir:-1}]){const B=new jt;B.position.set(k.x,Fi,k.z),B.rotation.y=-.2888+k.dir*1.15;const X=3.5,tt=new M(new N(X,.12,.09),de);tt.position.set(k.dir*(X*.5),3.1,0),B.add(tt);const lt=new M(new N(X,.09,.08),de);lt.position.set(k.dir*(X*.5),1.65,0),B.add(lt);const dt=new M(new N(X,.14,.09),de);dt.position.set(k.dir*(X*.5),.3,0),B.add(dt);for(let Xt=0;Xt<=10;Xt++){const Dt=k.dir*(.15+Xt/10*(X-.3)),It=new M(new Ft(.038,.038,3.05,6),de);It.position.set(Dt,1.72,0),It.castShadow=!0,B.add(It)}n.add(B)}const Bi=new H({color:2386729,roughness:.88}),Pn=new H({color:1461798,roughness:.9}),si=(k,B)=>{const X=B.x-k.x,tt=B.z-k.z,lt=Math.hypot(X,tt),dt=Math.atan2(tt,X),Xt=-Math.sin(dt),Dt=Math.cos(dt),It=.08,R=.92,G=lt*(R-It),$=Math.max(4,Math.floor(G/4.6));for(const J of[-1,1]){const Z=Xt*J*3.1,gt=Dt*J*3.1,Rt=6;for(let bt=0;bt<Rt;bt++){const Tt=It+(R-It)*bt/Rt,Bt=It+(R-It)*(bt+1)/Rt,Zt=(Tt+Bt)*.5,Ot=k.x+X*Zt+Z,Qt=k.z+tt*Zt+gt,oe=t.getSurfaceHeight(Ot,Qt),ie=G/Rt+.08,ue=new M(new N(ie,3.6,2.2),Bi);ue.position.set(Ot,oe+2.2+1.8,Qt),ue.rotation.y=-dt,ue.castShadow=!0,ue.receiveShadow=!0,n.add(ue)}for(let bt=0;bt<=$;bt++){const Tt=It+(R-It)*bt/$,Bt=k.x+X*Tt+Z,Zt=k.z+tt*Tt+gt,Ot=t.getSurfaceHeight(Bt,Zt),Qt=new M(new Ft(.18,.24,2.4,7),p);Qt.position.set(Bt,Ot+1.2,Zt),Qt.castShadow=!0,n.add(Qt),e&&e.addBuilding({minX:Bt-.3,maxX:Bt+.3,minZ:Zt-.3,maxZ:Zt+.3,roofY:Ot+5.5})}}};si({x:73.99,z:211.38},{x:57.96,z:276.64}),si({x:114.86,z:223.16},{x:98.76,z:287.29});const ki=[[118.5,232,1.15],[125,234.5,1],[132,236,1.25],[139.5,238.5,.95],[146.5,241,1.1],[152.5,243.5,.9],[116.5,240,1.3],[123.5,242.5,1.05],[130.5,245,1.2],[138,246.5,1.35],[145,248.5,1],[114.5,249,1.1],[121.5,251.5,1.25],[129,253,.95],[136.5,254.5,1.15],[143,255,.9],[112,257.5,1.2],[119.5,259.5,1.05],[127,260.5,1.3],[133.5,262,1],[109.5,266,1.15],[117,267.5,1.25],[124,269,.95],[107,274.5,1.05],[114,275.5,1.2],[105,281.5,.95]];for(const[k,B,X]of ki){const tt=t.getSurfaceHeight(k,B),lt=new M(new Ft(.16*X,.26*X,2.8*X,7),p);lt.position.set(k,tt+1.4*X,B),lt.castShadow=!0,n.add(lt);for(const[dt,Xt,Dt]of[[2.8,1.85,3],[4.5,1.45,2.7],[6,1,2.3]]){const It=new M(new vi(Xt*X,Dt*X,9),Pn);It.position.set(k,tt+dt*X,B),It.castShadow=!0,It.receiveShadow=!0,n.add(It)}if(e){const dt=.32*X;e.addBuilding({minX:k-dt,maxX:k+dt,minZ:B-dt,maxZ:B+dt,roofY:tt+7.2*X})}}return i.add(n),{hedgeCount:g.length,treeCount:x.length,walkMeshes:f}}class q1{constructor(t,e,n){this.terrain=e,this.collisionWorld=n,this.position=new W(201.5,0,13),this.velocityY=0,this.onGround=!0,this.yaw=0,this.radius=.45,this.active=!0,this.flying=!1,this.indoorMode=!1,this.flyBoost=1,this.walkPhase=0,this.touchMoveX=0,this.touchMoveY=0,this.landmarkGroup=null,this.groundMeshes=null,this.indoorCollisionWorld=null,this.cars=null,this.raycaster=new Yc,this.downDir=new W(0,-1,0),this.rayOrigin=new W,this.mesh=this.createCharacterMesh(),t.add(this.mesh),this.snapToTerrain()}setLandmarkGroup(t){this.landmarkGroup=t}setGroundMeshes(t){this.groundMeshes=t}setRoofMeshes(t){this.roofMeshes=t||[]}setIndoorCollisionWorld(t){this.indoorCollisionWorld=t}getRoadSurfaceHeight(t,e,n){var o;if(!((o=this.groundMeshes)!=null&&o.length)||this.indoorMode)return-1/0;this.rayOrigin.set(t,n+1.4,e),this.raycaster.set(this.rayOrigin,this.downDir),this.raycaster.far=4;const s=this.raycaster.intersectObjects(this.groundMeshes,!1);return s.length>0?s[0].point.y+.03:-1/0}getRoofSurfaceHeight(t,e,n){var o;if(!((o=this.roofMeshes)!=null&&o.length)||this.indoorMode)return-1/0;this.rayOrigin.set(t,n+1.4,e),this.raycaster.set(this.rayOrigin,this.downDir),this.raycaster.far=6;const s=this.raycaster.intersectObjects(this.roofMeshes,!1);return s.length>0?s[0].point.y+.02:-1/0}setCars(t){this.cars=t}resolveCarCollisions(){if(!this.cars||this.indoorMode)return-1/0;let t=-1/0;for(let e=0;e<this.cars.length;e++){const n=this.cars[e],s=this.position.x-n.position.x,o=this.position.z-n.position.z;if(s*s+o*o>12)continue;const r=Math.cos(n.heading),a=Math.sin(n.heading),c=s*r-o*a,h=s*a+o*r,d=(n.modelType==="bus"?1.25:.88)+this.radius,u=(n.modelType==="bus"?5.1:n.modelType==="roomster"?2.12:1.78)+this.radius,p=n.position.y+(n.modelType==="bus"?3.05:n.modelType==="roomster"?1.52:1.4);if(Math.abs(c)<d&&Math.abs(h)<u)if(this.position.y>=p-.35)p>t&&(t=p);else{const l=d-Math.abs(c),g=u-Math.abs(h);let x=0,m=0;l<g?x=c>=0?l:-l:m=h>=0?g:-g,this.position.x+=x*r+m*a,this.position.z+=-x*a+m*r}}return t}getCustomLandmarkHeight(t,e,n){if(!this.landmarkGroup||this.indoorMode)return-1/0;this.rayOrigin.set(t,n+1.4,e),this.raycaster.set(this.rayOrigin,this.downDir),this.raycaster.far=80;const s=this.raycaster.intersectObjects(this.landmarkGroup.children,!0);return s.length>0?s[0].point.y:-1/0}createCharacterMesh(){const t=new jt,e=new H({color:16040595,roughness:.62}),n=new H({color:3876378,roughness:.78}),s=new H({color:16317180,roughness:.25}),o=new H({color:1976635,roughness:.25}),r=new H({color:223649,roughness:.58}),a=new H({color:481669,roughness:.65}),c=new H({color:14742270,roughness:.68}),h=new H({color:1976635,roughness:.76}),d=new H({color:1120295,roughness:.55}),u=new H({color:14870768,roughness:.7}),p=[new mt(.01,0),new mt(.19,.02),new mt(.205,.14),new mt(.195,.28),new mt(.225,.46),new mt(.215,.6),new mt(.135,.66),new mt(.08,.68)],l=new Ri(p,20),g=new M(l,r);g.scale.set(1.08,1,.72),g.position.y=.82,t.add(g);const x=new M(new Ft(.2,.205,.06,20),a);x.scale.set(1.07,1,.73),x.position.y=.84,t.add(x);const m=new M(new Fe(.185,16,12),h);m.scale.set(1.08,.78,.74),m.position.y=.79,t.add(m);const f=new M(new Vn(.105,.028,8,18),c);f.rotation.x=Math.PI/2,f.position.y=1.49,t.add(f);const v=new M(new Ft(.068,.082,.13,14),e);v.position.y=1.54,t.add(v);const _=new jt;_.position.y=1.72;const w=new M(new Fe(.175,22,16),e);w.scale.set(.94,1.06,.98),_.add(w);for(const O of[-1,1]){const F=new M(new Fe(.036,10,8),e);F.scale.set(.55,1,.75),F.position.set(O*.162,-.01,-.01),_.add(F)}const T=new M(new Fe(.181,20,14,0,Math.PI*2,0,Math.PI*.48),n);T.scale.set(.97,1.02,1.01),T.rotation.x=-.28,T.position.set(0,.02,-.015),_.add(T);const b=new M(new Fe(.168,16,12),n);b.scale.set(.94,.85,.72),b.position.set(0,-.02,-.065),_.add(b);for(const O of[-.058,.058]){const F=new M(new Fe(.019,10,8),s);F.scale.set(1,1.08,.5),F.position.set(O,.01,.158),_.add(F);const V=new M(new Fe(.012,8,8),o);V.scale.set(1,1,.6),V.position.set(O,.01,.164),_.add(V);const Y=new M(new mn(.005,.032,4,6),n);Y.rotation.z=Math.PI/2,Y.position.set(O,.044,.158),_.add(Y)}const A=new M(new Fe(.016,8,8),e);A.scale.set(.85,1,1.1),A.position.set(0,-.018,.172),_.add(A);const C=new M(new Vn(.024,.0045,6,10,Math.PI*.75),n);C.rotation.z=Math.PI*1.125,C.position.set(0,-.052,.156),_.add(C),t.add(_);const S=[new mt(.005,0),new mt(.072,.02),new mt(.07,.14),new mt(.062,.28),new mt(.052,.42),new mt(.038,.44)],y=new Ri(S,14);y.rotateX(Math.PI);const E=O=>{const F=new jt;F.position.set(O*.235,1.4,0);const V=new M(new Fe(.074,12,10),r);F.add(V);const Y=new M(y,r);F.add(Y);const at=new M(new Ft(.053,.05,.04,12),a);at.position.y=-.43,F.add(at);const it=new M(new Fe(.052,12,10),e);return it.scale.set(.85,1.15,.92),it.position.y=-.48,F.add(it),F};this.leftArm=E(-1),this.rightArm=E(1),t.add(this.leftArm),t.add(this.rightArm);const I=[new mt(.005,0),new mt(.095,.02),new mt(.092,.18),new mt(.08,.36),new mt(.072,.54),new mt(.064,.68),new mt(.045,.7)],U=new Ri(I,14);U.rotateX(Math.PI);const z=O=>{const F=new jt;F.position.set(O*.11,.79,0);const V=new M(new Fe(.094,12,10),h);F.add(V);const Y=new M(U,h);F.add(Y);const at=new M(new mn(.066,.11,6,12),d);at.rotation.x=Math.PI/2,at.scale.set(1,1,.78),at.position.set(0,-.73,.045),F.add(at);const it=new M(new mn(.068,.112,6,12),u);return it.rotation.x=Math.PI/2,it.scale.set(1.03,1.03,.28),it.position.set(0,-.768,.045),F.add(it),F};return this.leftLeg=z(-1),this.rightLeg=z(1),t.add(this.leftLeg),t.add(this.rightLeg),t.traverse(O=>{O.isMesh&&(O.castShadow=!0,O.receiveShadow=!0)}),t}snapToTerrain(){const t=this.terrain.getSurfaceHeight(this.position.x,this.position.z),e=this.getRoadSurfaceHeight(this.position.x,this.position.z,t);this.position.y=Math.max(t,e),this.mesh.position.copy(this.position)}setActive(t){this.active=t,this.mesh.visible=t,t||(this.flying=!1)}toggleFly(){return this.active?(this.flying=!this.flying,this.flyBoost=1,this.velocityY=0,this.flying&&this.onGround&&(this.position.y+=.6,this.onGround=!1),this.flying):!1}update(t,e,n){if(!this.active)return 0;let s=this.touchMoveY,o=this.touchMoveX;(e.has("KeyW")||e.has("ArrowUp"))&&(s+=1),(e.has("KeyS")||e.has("ArrowDown"))&&(s-=1),(e.has("KeyD")||e.has("ArrowRight"))&&(o+=1),(e.has("KeyA")||e.has("ArrowLeft"))&&(o-=1);const r=Math.abs(s)>.05||Math.abs(o)>.05,a=e.has("ShiftLeft")||e.has("ShiftRight");this.flying&&a?this.flyBoost=Math.min(8,this.flyBoost+t*2.8):this.flyBoost=Math.max(1,this.flyBoost-t*6);const c=this.flying?22*this.flyBoost:a?11.5:6.2;let h=0;if(r){const v=Math.sin(n),_=Math.cos(n);let w=-v*s+_*o,T=-_*s-v*o;const b=Math.hypot(w,T)||1;w/=b,T/=b;let A=this.position.x+w*c*t,C=this.position.z+T*c*t;if(this.indoorMode)if(this.indoorCollisionWorld){const S=this.indoorCollisionWorld.resolveCircle(A,C,this.radius,this.position.y);this.position.x=S.x,this.position.z=S.z}else this.position.x=A,this.position.z=C;else{if(this.landmarkGroup){const y=new W(w,0,T);for(const E of[.6,1.35]){this.rayOrigin.set(this.position.x,this.position.y+E,this.position.z),this.raycaster.set(this.rayOrigin,y),this.raycaster.far=this.radius+c*t+.15;const I=this.raycaster.intersectObjects(this.landmarkGroup.children,!0);if(I.length>0&&I[0].face){const U=I[0].face.normal.clone().transformDirection(I[0].object.matrixWorld);if(U.y=0,U.lengthSq()>1e-4){U.normalize();const z=(A-this.position.x)*U.x+(C-this.position.z)*U.z;z<0&&(A-=U.x*z,C-=U.z*z)}}}}const S=this.collisionWorld.resolveCircle(A,C,this.radius,this.position.y);this.position.x=S.x,this.position.z=S.z}this.yaw=Math.atan2(w,T),this.walkPhase+=t*(a?14:9),h=c}else{this.walkPhase=0;const v=this.indoorMode?this.indoorCollisionWorld:this.collisionWorld;if(v){const _=v.resolveCircle(this.position.x,this.position.z,this.radius,this.position.y);this.position.x=_.x,this.position.z=_.z}}const d=this.resolveCarCollisions(),u=this.indoorMode?0:this.terrain.getSurfaceHeight(this.position.x,this.position.z,this.position.y),p=this.indoorMode?this.indoorCollisionWorld:this.collisionWorld,l=p?p.getRoofHeightAt(this.position.x,this.position.z):-1/0,g=this.flying?-1/0:this.getRoadSurfaceHeight(this.position.x,this.position.z,this.position.y),x=l>-1/0?this.getRoofSurfaceHeight(this.position.x,this.position.z,this.position.y):-1/0,m=this.position.y>u+1.5?this.getCustomLandmarkHeight(this.position.x,this.position.z,this.position.y):-1/0,f=Math.max(u,g,x,l,m,d);if(this.flying){const v=14*Math.min(4.2,this.flyBoost);let _=0;e.has("Space")&&(_+=1),(e.has("KeyC")||e.has("ControlLeft"))&&(_-=1),this.position.y+=_*v*t,this.position.y<=f&&(this.position.y=f,this.flying=!1,this.onGround=!0),this.leftLeg.rotation.x=.15,this.rightLeg.rotation.x=-.15,this.leftArm.rotation.x=-.25,this.rightArm.rotation.x=-.25}else{e.has("Space")&&this.onGround&&(this.velocityY=7.2,this.onGround=!1),this.velocityY-=20*t,this.position.y+=this.velocityY*t,this.position.y<=f&&(this.position.y=f,this.velocityY=0,this.onGround=!0);const v=Math.sin(this.walkPhase)*.48;this.leftLeg.rotation.x=v,this.rightLeg.rotation.x=-v,this.leftArm.rotation.x=-v*.85,this.rightArm.rotation.x=v*.85}return this.mesh.position.copy(this.position),this.mesh.rotation.y=this.yaw,h}}class pi{constructor(t,e,n,s={}){this.scene=t,this.terrain=e,this.collisionWorld=n,this.modelType=s.model||"up",this.bodyColor=s.color??16317180,this.baseColor=new he(this.modelType==="bus"?16317180:this.bodyColor),this.stripeColor=this.bodyColor,this.position=new W(s.x??-28,0,s.z??-45),this.heading=s.heading??0,this.speed=0,this.trafficSpeed=0,this.steerAngle=0,this.touchSteer=0,this.touchThrottle=0,this.radius=this.modelType==="bus"?1.95:this.modelType==="vw_transporter"?1.75:1.55,this.occupied=!1,this.lockedForSale=!!s.lockedForSale,this.salePrice=s.salePrice??0,this.displayName=s.displayName??"",this.impactVx=0,this.impactVz=0,this.angularVel=0,this.stunTimer=0,this.health=100,this.damageLevel=0,this.isBurning=!1,this.exploded=!1,this.smokeTimer=0,this.flameTimer=0,this.smokeParticles=[],this.explosionEffects=[],this.wheels=[],this.bodyMesh=null,this.bodyMat=null,this.lightMat=null,this.tailMat=null,this.mesh=this.modelType==="bus"?this.createBusMesh(this.stripeColor):this.modelType==="roomster"?this.createRoomsterMesh(this.bodyColor):["vw_golf","vw_passat","vw_tiguan","vw_transporter","vw_beetle","skoda_fabia","skoda_octavia","skoda_kodiaq"].includes(this.modelType)?this.createVwMesh(this.modelType,this.bodyColor):this.createCarMesh(this.bodyColor),this.mesh.userData.carEntity=this,this.mesh.traverse(o=>{o.userData.carEntity=this}),t.add(this.mesh),this.snapToTerrain()}createRoomsterMesh(t=16317180){const e=new jt,n=new H({color:t,roughness:.22,metalness:.32}),s=new H({color:989995,roughness:.06,metalness:.85}),o=new H({color:1120295,roughness:.65}),r=new H({color:14870768,roughness:.2,metalness:.85}),a=new H({color:13358561,roughness:.3,metalness:.75}),c=new H({color:988970,roughness:.85}),h=new H({color:16707722,emissive:16707722,emissiveIntensity:.85}),d=new H({color:16096779,emissive:14251782,emissiveIntensity:.4}),u=new H({color:15680580,emissive:12131356,emissiveIntensity:.65}),p=new H({color:16777215,roughness:.4}),l=new dn;l.moveTo(-1.98,.28),l.quadraticCurveTo(-2.08,.42,-2.06,.66),l.quadraticCurveTo(-2.04,.84,-1.78,.9),l.lineTo(-1.12,1.02),l.quadraticCurveTo(-.88,1.38,-.52,1.5),l.lineTo(1.52,1.52),l.quadraticCurveTo(1.82,1.5,1.94,1.18),l.lineTo(2.04,.62),l.quadraticCurveTo(2.08,.36,1.95,.28),l.closePath();const g=1.44,x=new Ln(l,{depth:g,bevelEnabled:!0,bevelThickness:.14,bevelSize:.1,bevelSegments:4,curveSegments:12});x.translate(0,0,-g/2),x.rotateY(-Math.PI/2);const m=new M(x,n);this.bodyMesh=m,this.bodyMat=n,this.lightMat=h,this.tailMat=u,e.add(m),((E,I,U,z,O,F,V)=>{const Y=new dn;Y.moveTo(E,I),Y.quadraticCurveTo(U,z,O,F),Y.lineTo(O+.04,F-.05),Y.quadraticCurveTo(U+.05,z-.05,E+.05,I-.04),Y.closePath();const at=new Ln(Y,{depth:V,bevelEnabled:!1,curveSegments:12});at.translate(0,0,-V/2),at.rotateY(-Math.PI/2),e.add(new M(at,s))})(-1.16,1.07,-.94,1.46,-.53,1.605,1.38);for(const E of[-.28,.22]){const I=new M(new N(.42,.02,.03),o);I.position.set(E,1.14,-1.11),I.rotation.z=.08,e.add(I)}for(const E of[-.85,.85]){const I=Math.sign(E),U=new M(new mn(.045,.1,4,8),n);U.rotation.z=Math.PI/2,U.position.set(I*.94,.98,-.68),e.add(U);const z=new M(new mn(.025,2.7,4,8),o);z.rotation.x=Math.PI/2,z.position.set(I*.88,.48,.05),e.add(z);const O=new M(new N(.05,.46,2.38),o);O.position.set(E,1.25,.52),e.add(O);const F=new M(new N(.06,.39,.86),s);F.position.set(E+I*.015,1.24,-.2),e.add(F);const V=new M(new N(.06,.42,1.32),s);V.position.set(E+I*.015,1.26,.98),e.add(V);for(const Y of[.15,.92]){const at=new M(new N(.04,.035,.14),o);at.position.set(E+I*.03,.86,Y),e.add(at)}}const v=new M(new N(1.28,.44,.08),s);v.position.set(0,1.28,2.04),v.rotation.x=-.22,e.add(v);const _=new M(new N(.5,.13,.05),p);_.position.set(0,.62,2.13),e.add(_);const w=new M(new mn(.14,.48,4,10),r);w.rotation.z=Math.PI/2,w.position.set(0,.68,-2.18),e.add(w);const T=new M(new mn(.11,.44,4,10),o);T.rotation.z=Math.PI/2,T.position.set(0,.68,-2.2),e.add(T);const b=new M(new N(.5,.13,.05),p);b.position.set(0,.44,-2.19),e.add(b);for(const E of[-.54,.54]){const I=new M(new mn(.035,2,4,8),o);I.rotation.x=Math.PI/2,I.position.set(E,1.66,.48),e.add(I)}const A=new M(new Ft(.012,.02,.25,8),o);A.position.set(0,1.74,-.45),A.rotation.x=-.35,e.add(A);for(const E of[-.62,.62]){const I=Math.sign(E),U=new M(new N(.32,.18,.1),o);U.position.set(E,.7,-2.14),e.add(U);const z=new M(new N(.22,.13,.08),h);z.position.set(E-I*.03,.7,-2.17),e.add(z);const O=new M(new N(.08,.13,.08),d);O.position.set(E+I*.11,.7,-2.16),e.add(O);const F=new M(new mn(.08,.34,4,8),u);F.position.set(E*1.15,.88,2.09),e.add(F)}const C=new Ft(.34,.34,.22,20);C.rotateZ(Math.PI/2);const S=new Ft(.21,.21,.24,16);S.rotateZ(Math.PI/2);const y=new Ft(.07,.07,.26,12);y.rotateZ(Math.PI/2);for(const[E,I,U]of[[-.84,.34,-1.32],[.84,.34,-1.32],[-.84,.34,1.32],[.84,.34,1.32]]){const z=new jt;z.position.set(E,I,U),z.add(new M(C,c)),z.add(new M(S,a)),z.add(new M(y,o)),e.add(z),this.wheels.push(z)}return e.traverse(E=>{E.isMesh&&(E.castShadow=!0,E.receiveShadow=!0)}),e}createVwMesh(t,e=16317180){const n=new jt,s=new H({color:e,roughness:.22,metalness:.34}),o=new H({color:989995,roughness:.06,metalness:.85}),r=new H({color:1120295,roughness:.7}),a=new H({color:14870768,roughness:.2,metalness:.85}),c=new H({color:13358561,roughness:.3,metalness:.75}),h=new H({color:988970,roughness:.85}),d=new H({color:16707722,emissive:16707722,emissiveIntensity:.85}),u=new H({color:15680580,emissive:12131356,emissiveIntensity:.65}),p={vw_golf:{bodyW:1.54,wheelR:.34,wheelX:.87,wheelZ:1.35,pts:[[-2.02,.28],[-2.12,.56],[-1.96,.86],[-1.18,.96],[-.62,1.44],[1.46,1.44],[1.86,1.16],[2.04,.58],[1.96,.28]],ws:[-1.22,1,-.94,1.38,-.62,1.53],winY:1.19,winH:.38,winZ:.36,winLen:1.95,frontZ:-2.14,rearZ:2.06,hlY:.66,roofRails:!1,spoiler:!0,roundHL:!1},vw_passat:{bodyW:1.58,wheelR:.35,wheelX:.9,wheelZ:1.48,pts:[[-2.26,.28],[-2.36,.58],[-2.16,.86],[-1.22,.96],[-.66,1.44],[.92,1.44],[1.48,1],[2.22,.94],[2.32,.56],[2.22,.28]],ws:[-1.26,1,-.98,1.38,-.66,1.53],winY:1.19,winH:.36,winZ:.14,winLen:1.85,frontZ:-2.38,rearZ:2.34,hlY:.68,roofRails:!1,spoiler:!1,roundHL:!1},vw_tiguan:{bodyW:1.62,wheelR:.39,wheelX:.92,wheelZ:1.42,pts:[[-2.14,.34],[-2.24,.66],[-2.06,1],[-1.24,1.08],[-.72,1.64],[1.58,1.64],[2,1.32],[2.16,.68],[2.06,.34]],ws:[-1.28,1.12,-1,1.54,-.72,1.72],winY:1.34,winH:.42,winZ:.38,winLen:2.05,frontZ:-2.26,rearZ:2.18,hlY:.82,roofRails:!0,spoiler:!0,roundHL:!1},vw_transporter:{bodyW:1.68,wheelR:.37,wheelX:.95,wheelZ:1.56,pts:[[-2.32,.32],[-2.42,.72],[-2.26,1.06],[-1.72,1.12],[-1.32,1.94],[2.18,1.94],[2.36,1.6],[2.4,.62],[2.28,.32]],ws:[-1.76,1.16,-1.54,1.68,-1.32,2.02],winY:1.52,winH:.54,winZ:.38,winLen:3.15,frontZ:-2.44,rearZ:2.42,hlY:.84,roofRails:!1,spoiler:!1,roundHL:!1},vw_beetle:{bodyW:1.52,wheelR:.34,wheelX:.88,wheelZ:1.28,pts:[[-1.96,.28],[-2.06,.54],[-1.88,.84],[-1.26,.98],[-.62,1.5],[.22,1.56],[1.14,1.38],[1.82,.92],[1.96,.52],[1.86,.28]],ws:[-1.28,1.02,-.96,1.42,-.62,1.58],winY:1.22,winH:.36,winZ:.14,winLen:1.55,frontZ:-2.08,rearZ:1.98,hlY:.68,roofRails:!1,spoiler:!1,roundHL:!0},skoda_fabia:{bodyW:1.5,wheelR:.33,wheelX:.85,wheelZ:1.3,pts:[[-1.95,.27],[-2.05,.54],[-1.88,.84],[-1.14,.95],[-.58,1.42],[1.38,1.42],[1.78,1.12],[1.95,.56],[1.88,.27]],ws:[-1.18,.99,-.9,1.36,-.58,1.51],winY:1.17,winH:.37,winZ:.32,winLen:1.85,frontZ:-2.07,rearZ:1.97,hlY:.65,roofRails:!1,spoiler:!0,roundHL:!1},skoda_octavia:{bodyW:1.58,wheelR:.35,wheelX:.9,wheelZ:1.44,pts:[[-2.2,.28],[-2.3,.56],[-2.1,.86],[-1.18,.96],[-.62,1.43],[.98,1.43],[1.58,1.04],[2.16,.94],[2.26,.56],[2.16,.28]],ws:[-1.22,1,-.94,1.37,-.62,1.52],winY:1.18,winH:.36,winZ:.16,winLen:1.82,frontZ:-2.32,rearZ:2.28,hlY:.67,roofRails:!1,spoiler:!1,roundHL:!1},skoda_kodiaq:{bodyW:1.66,wheelR:.4,wheelX:.94,wheelZ:1.48,pts:[[-2.22,.35],[-2.32,.68],[-2.12,1.02],[-1.26,1.1],[-.72,1.68],[1.66,1.68],[2.08,1.34],[2.24,.68],[2.14,.35]],ws:[-1.3,1.14,-1.02,1.58,-.72,1.76],winY:1.37,winH:.42,winZ:.4,winLen:2.15,frontZ:-2.34,rearZ:2.26,hlY:.84,roofRails:!0,spoiler:!0,roundHL:!1}},l=p[t]||p.vw_golf,g=new dn;g.moveTo(l.pts[0][0],l.pts[0][1]);for(let z=1;z<l.pts.length;z++)g.lineTo(l.pts[z][0],l.pts[z][1]);g.closePath();const x=new Ln(g,{depth:l.bodyW,bevelEnabled:!0,bevelThickness:.14,bevelSize:.1,bevelSegments:4,curveSegments:12});x.translate(0,0,-l.bodyW/2),x.rotateY(-Math.PI/2);const m=new M(x,s);this.bodyMesh=m,this.bodyMat=s,this.lightMat=d,this.tailMat=u,n.add(m);const[f,v,_,w,T,b]=l.ws,A=new dn;A.moveTo(f,v),A.quadraticCurveTo(_,w,T,b),A.lineTo(T+.04,b-.05),A.quadraticCurveTo(_+.05,w-.05,f+.05,v-.04),A.closePath();const C=new Ln(A,{depth:l.bodyW-.1,bevelEnabled:!1,curveSegments:12});C.translate(0,0,-(l.bodyW-.1)/2),C.rotateY(-Math.PI/2),n.add(new M(C,o));const S=l.bodyW/2+.11;for(const z of[-1,1]){const O=new M(new N(.06,l.winH,l.winLen),o);O.position.set(z*S,l.winY,l.winZ),n.add(O);const F=new M(new mn(.04,.09,4,8),s);F.rotation.z=Math.PI/2,F.position.set(z*(S+.09),l.winY-.2,f+.35),n.add(F)}const y=new M(new N(l.bodyW*.62,.16,.06),r);y.position.set(0,l.hlY,l.frontZ),n.add(y);const E=new M(new Ft(.11,.11,.07,16),a);E.rotation.x=Math.PI/2,E.position.set(0,l.hlY+.04,l.frontZ-.02),n.add(E);for(const z of[-1,1]){if(l.roundHL){const F=new M(new Ft(.11,.11,.08,14),d);F.rotation.x=Math.PI/2,F.position.set(z*(l.bodyW*.36),l.hlY+.04,l.frontZ+.02),n.add(F)}else{const F=new M(new N(.26,.12,.08),d);F.position.set(z*(l.bodyW*.37),l.hlY,l.frontZ-.01),n.add(F)}const O=new M(new N(.26,.12,.08),u);O.position.set(z*(l.bodyW*.37),l.hlY+.12,l.rearZ),n.add(O)}if(l.roofRails)for(const z of[-1,1]){const O=new M(new N(.05,.06,1.85),a);O.position.set(z*(l.bodyW*.38),1.76,.45),n.add(O)}if(l.spoiler){const z=new M(new N(l.bodyW*.85,.05,.24),r);z.position.set(0,l.winY+l.winH*.72,l.rearZ-.22),n.add(z)}const I=new Ft(l.wheelR,l.wheelR,.23,20);I.rotateZ(Math.PI/2);const U=new Ft(l.wheelR*.62,l.wheelR*.62,.25,16);U.rotateZ(Math.PI/2);for(const[z,O,F]of[[-l.wheelX,l.wheelR,-l.wheelZ],[l.wheelX,l.wheelR,-l.wheelZ],[-l.wheelX,l.wheelR,l.wheelZ],[l.wheelX,l.wheelR,l.wheelZ]]){const V=new jt;V.position.set(z,O,F),V.add(new M(I,h)),V.add(new M(U,c)),n.add(V),this.wheels.push(V)}return n.traverse(z=>{z.isMesh&&(z.castShadow=!0,z.receiveShadow=!0)}),n}createCarMesh(t=16317180){const e=new jt,n=new H({color:t,roughness:.22,metalness:.32}),s=new H({color:989995,roughness:.06,metalness:.85}),o=new H({color:1120295,roughness:.7}),r=new H({color:13358561,roughness:.3,metalness:.75}),a=new H({color:988970,roughness:.85}),c=new H({color:16707722,emissive:16707722,emissiveIntensity:.85}),h=new H({color:16096779,emissive:14251782,emissiveIntensity:.4}),d=new H({color:15680580,emissive:12131356,emissiveIntensity:.65}),u=new dn;u.moveTo(-1.66,.26),u.quadraticCurveTo(-1.76,.4,-1.73,.64),u.quadraticCurveTo(-1.68,.82,-1.42,.88),u.lineTo(-.98,.96),u.quadraticCurveTo(-.74,1.32,-.36,1.4),u.lineTo(1.24,1.4),u.quadraticCurveTo(1.48,1.38,1.56,1.02),u.lineTo(1.66,.56),u.quadraticCurveTo(1.7,.34,1.58,.26),u.closePath();const p=1.42,l=new Ln(u,{depth:p,bevelEnabled:!0,bevelThickness:.14,bevelSize:.1,bevelSegments:4,curveSegments:12});l.translate(0,0,-p/2),l.rotateY(-Math.PI/2);const g=new M(l,n);this.bodyMesh=g,this.bodyMat=n,this.lightMat=c,this.tailMat=d,e.add(g),((C,S,y,E,I,U,z)=>{const O=new dn;O.moveTo(C,S),O.quadraticCurveTo(y,E,I,U),O.lineTo(I+.04,U-.05),O.quadraticCurveTo(y+.05,E-.05,C+.05,S-.04),O.closePath();const F=new Ln(O,{depth:z,bevelEnabled:!1,curveSegments:12});F.translate(0,0,-z/2),F.rotateY(-Math.PI/2),e.add(new M(F,s))})(-1.02,1.01,-.8,1.4,-.37,1.505,1.34);for(const C of[-.26,.2]){const S=new M(new N(.38,.02,.03),o);S.position.set(C,1.07,-.97),S.rotation.z=.08,e.add(S)}for(const C of[-.84,.84]){const S=Math.sign(C),y=new M(new mn(.04,.09,4,8),n);y.rotation.z=Math.PI/2,y.position.set(S*.93,.92,-.58),e.add(y);const E=new M(new N(.05,.42,1.66),o);E.position.set(C,1.18,.36),e.add(E);const I=new M(new N(.06,.36,.82),s);I.position.set(C+S*.015,1.18,-.05),e.add(I);const U=new M(new N(.06,.34,.64),s);U.position.set(C+S*.015,1.18,.82),e.add(U);const z=new M(new N(.04,.035,.13),o);z.position.set(C+S*.03,.84,.28),e.add(z)}const m=new M(new N(1.28,.44,.08),s);m.position.set(0,1.15,1.67),m.rotation.x=-.24,e.add(m);for(const C of[-.66,.66]){const S=new M(new mn(.08,.24,4,8),d);S.position.set(C,.78,1.72),e.add(S)}const f=new M(new mn(.09,1.1,4,8),o);f.rotation.z=Math.PI/2,f.position.set(0,.38,-1.82),e.add(f);const v=new M(new Ft(.11,.11,.06,16),r);v.rotation.x=Math.PI/2,v.position.set(0,.7,-1.84),e.add(v);for(const C of[-.58,.58]){const S=Math.sign(C),y=new M(new N(.3,.17,.1),o);y.position.set(C,.68,-1.8),e.add(y);const E=new M(new N(.2,.12,.08),c);E.position.set(C-S*.03,.68,-1.83),e.add(E);const I=new M(new N(.08,.12,.08),h);I.position.set(C+S*.1,.68,-1.82),e.add(I)}const _=new M(new Ft(.012,.02,.26,8),o);_.position.set(0,1.52,1.05),_.rotation.x=.25,e.add(_);const w=new Ft(.32,.32,.22,20);w.rotateZ(Math.PI/2);const T=new Ft(.2,.2,.24,16);T.rotateZ(Math.PI/2);const b=new Ft(.065,.065,.26,12);b.rotateZ(Math.PI/2);const A=[[-.81,.32,-1.12],[.81,.32,-1.12],[-.81,.32,1.12],[.81,.32,1.12]];for(const[C,S,y]of A){const E=new jt;E.position.set(C,S,y),E.add(new M(w,a)),E.add(new M(T,r)),E.add(new M(b,o)),e.add(E),this.wheels.push(E)}return e.traverse(C=>{C.isMesh&&(C.castShadow=!0,C.receiveShadow=!0)}),e}createVwMesh(t,e=16317180){const n=new jt,s=new H({color:e,roughness:.22,metalness:.34}),o=new H({color:989995,roughness:.06,metalness:.85}),r=new H({color:1120295,roughness:.7}),a=new H({color:14870768,roughness:.2,metalness:.85}),c=new H({color:13358561,roughness:.3,metalness:.75}),h=new H({color:988970,roughness:.85}),d=new H({color:16707722,emissive:16707722,emissiveIntensity:.85}),u=new H({color:15680580,emissive:12131356,emissiveIntensity:.65}),p={vw_golf:{bodyW:1.54,wheelR:.34,wheelX:.87,wheelZ:1.35,pts:[[-2.02,.28],[-2.12,.56],[-1.96,.86],[-1.18,.96],[-.62,1.44],[1.46,1.44],[1.86,1.16],[2.04,.58],[1.96,.28]],ws:[-1.22,1,-.94,1.38,-.62,1.53],winY:1.19,winH:.38,winZ:.36,winLen:1.95,frontZ:-2.14,rearZ:2.06,hlY:.66,roofRails:!1,spoiler:!0,roundHL:!1},vw_passat:{bodyW:1.58,wheelR:.35,wheelX:.9,wheelZ:1.48,pts:[[-2.26,.28],[-2.36,.58],[-2.16,.86],[-1.22,.96],[-.66,1.44],[.92,1.44],[1.48,1],[2.22,.94],[2.32,.56],[2.22,.28]],ws:[-1.26,1,-.98,1.38,-.66,1.53],winY:1.19,winH:.36,winZ:.14,winLen:1.85,frontZ:-2.38,rearZ:2.34,hlY:.68,roofRails:!1,spoiler:!1,roundHL:!1},vw_tiguan:{bodyW:1.62,wheelR:.39,wheelX:.92,wheelZ:1.42,pts:[[-2.14,.34],[-2.24,.66],[-2.06,1],[-1.24,1.08],[-.72,1.64],[1.58,1.64],[2,1.32],[2.16,.68],[2.06,.34]],ws:[-1.28,1.12,-1,1.54,-.72,1.72],winY:1.34,winH:.42,winZ:.38,winLen:2.05,frontZ:-2.26,rearZ:2.18,hlY:.82,roofRails:!0,spoiler:!0,roundHL:!1},vw_transporter:{bodyW:1.68,wheelR:.37,wheelX:.95,wheelZ:1.56,pts:[[-2.32,.32],[-2.42,.72],[-2.26,1.06],[-1.72,1.12],[-1.32,1.94],[2.18,1.94],[2.36,1.6],[2.4,.62],[2.28,.32]],ws:[-1.76,1.16,-1.54,1.68,-1.32,2.02],winY:1.52,winH:.54,winZ:.38,winLen:3.15,frontZ:-2.44,rearZ:2.42,hlY:.84,roofRails:!1,spoiler:!1,roundHL:!1},vw_beetle:{bodyW:1.52,wheelR:.34,wheelX:.88,wheelZ:1.28,pts:[[-1.96,.28],[-2.06,.54],[-1.88,.84],[-1.26,.98],[-.62,1.5],[.22,1.56],[1.14,1.38],[1.82,.92],[1.96,.52],[1.86,.28]],ws:[-1.28,1.02,-.96,1.42,-.62,1.58],winY:1.22,winH:.36,winZ:.14,winLen:1.55,frontZ:-2.08,rearZ:1.98,hlY:.68,roofRails:!1,spoiler:!1,roundHL:!0},skoda_fabia:{bodyW:1.5,wheelR:.33,wheelX:.85,wheelZ:1.3,pts:[[-1.95,.27],[-2.05,.54],[-1.88,.84],[-1.14,.95],[-.58,1.42],[1.38,1.42],[1.78,1.12],[1.95,.56],[1.88,.27]],ws:[-1.18,.99,-.9,1.36,-.58,1.51],winY:1.17,winH:.37,winZ:.32,winLen:1.85,frontZ:-2.07,rearZ:1.97,hlY:.65,roofRails:!1,spoiler:!0,roundHL:!1},skoda_octavia:{bodyW:1.58,wheelR:.35,wheelX:.9,wheelZ:1.44,pts:[[-2.2,.28],[-2.3,.56],[-2.1,.86],[-1.18,.96],[-.62,1.43],[.98,1.43],[1.58,1.04],[2.16,.94],[2.26,.56],[2.16,.28]],ws:[-1.22,1,-.94,1.37,-.62,1.52],winY:1.18,winH:.36,winZ:.16,winLen:1.82,frontZ:-2.32,rearZ:2.28,hlY:.67,roofRails:!1,spoiler:!1,roundHL:!1},skoda_kodiaq:{bodyW:1.66,wheelR:.4,wheelX:.94,wheelZ:1.48,pts:[[-2.22,.35],[-2.32,.68],[-2.12,1.02],[-1.26,1.1],[-.72,1.68],[1.66,1.68],[2.08,1.34],[2.24,.68],[2.14,.35]],ws:[-1.3,1.14,-1.02,1.58,-.72,1.76],winY:1.37,winH:.42,winZ:.4,winLen:2.15,frontZ:-2.34,rearZ:2.26,hlY:.84,roofRails:!0,spoiler:!0,roundHL:!1}},l=p[t]||p.vw_golf,g=new dn;g.moveTo(l.pts[0][0],l.pts[0][1]);for(let z=1;z<l.pts.length;z++)g.lineTo(l.pts[z][0],l.pts[z][1]);g.closePath();const x=new Ln(g,{depth:l.bodyW,bevelEnabled:!0,bevelThickness:.14,bevelSize:.1,bevelSegments:4,curveSegments:12});x.translate(0,0,-l.bodyW/2),x.rotateY(-Math.PI/2);const m=new M(x,s);this.bodyMesh=m,this.bodyMat=s,this.lightMat=d,this.tailMat=u,n.add(m);const[f,v,_,w,T,b]=l.ws,A=new dn;A.moveTo(f,v),A.quadraticCurveTo(_,w,T,b),A.lineTo(T+.04,b-.05),A.quadraticCurveTo(_+.05,w-.05,f+.05,v-.04),A.closePath();const C=new Ln(A,{depth:l.bodyW-.1,bevelEnabled:!1,curveSegments:12});C.translate(0,0,-(l.bodyW-.1)/2),C.rotateY(-Math.PI/2),n.add(new M(C,o));const S=l.bodyW/2+.11;for(const z of[-1,1]){const O=new M(new N(.06,l.winH,l.winLen),o);O.position.set(z*S,l.winY,l.winZ),n.add(O);const F=new M(new mn(.04,.09,4,8),s);F.rotation.z=Math.PI/2,F.position.set(z*(S+.09),l.winY-.2,f+.35),n.add(F)}const y=new M(new N(l.bodyW*.62,.16,.06),r);y.position.set(0,l.hlY,l.frontZ),n.add(y);const E=new M(new Ft(.11,.11,.07,16),a);E.rotation.x=Math.PI/2,E.position.set(0,l.hlY+.04,l.frontZ-.02),n.add(E);for(const z of[-1,1]){if(l.roundHL){const F=new M(new Ft(.11,.11,.08,14),d);F.rotation.x=Math.PI/2,F.position.set(z*(l.bodyW*.36),l.hlY+.04,l.frontZ+.02),n.add(F)}else{const F=new M(new N(.26,.12,.08),d);F.position.set(z*(l.bodyW*.37),l.hlY,l.frontZ-.01),n.add(F)}const O=new M(new N(.26,.12,.08),u);O.position.set(z*(l.bodyW*.37),l.hlY+.12,l.rearZ),n.add(O)}if(l.roofRails)for(const z of[-1,1]){const O=new M(new N(.05,.06,1.85),a);O.position.set(z*(l.bodyW*.38),1.76,.45),n.add(O)}if(l.spoiler){const z=new M(new N(l.bodyW*.85,.05,.24),r);z.position.set(0,l.winY+l.winH*.72,l.rearZ-.22),n.add(z)}const I=new Ft(l.wheelR,l.wheelR,.23,20);I.rotateZ(Math.PI/2);const U=new Ft(l.wheelR*.62,l.wheelR*.62,.25,16);U.rotateZ(Math.PI/2);for(const[z,O,F]of[[-l.wheelX,l.wheelR,-l.wheelZ],[l.wheelX,l.wheelR,-l.wheelZ],[-l.wheelX,l.wheelR,l.wheelZ],[l.wheelX,l.wheelR,l.wheelZ]]){const V=new jt;V.position.set(z,O,F),V.add(new M(I,h)),V.add(new M(U,c)),n.add(V),this.wheels.push(V)}return n.traverse(z=>{z.isMesh&&(z.castShadow=!0,z.receiveShadow=!0)}),n}createBusMesh(t=165063){const e=new jt,n=new H({color:16317180,roughness:.4,metalness:.15}),s=new H({color:t,roughness:.45}),o=new H({color:988970,roughness:.15,metalness:.7}),r=new H({color:1120295,roughness:.85}),a=new H({color:16096779,emissive:16096779,emissiveIntensity:.85}),c=new H({color:16707722,emissive:16707722,emissiveIntensity:.7}),h=new H({color:15680580,emissive:15680580,emissiveIntensity:.5});this.bodyMat=n,this.lightMat=c,this.tailMat=h;const d=new M(new N(2.45,2.55,10.2),n);d.position.set(0,1.65,0),d.castShadow=!0,d.receiveShadow=!0,e.add(d),this.bodyMesh=d;const u=new M(new N(2.48,.42,10.22),s);u.position.set(0,.95,0),e.add(u);const p=new M(new N(2.26,1.25,.08),o);p.position.set(0,2,-5.09),e.add(p);const l=new M(new N(2.49,1.05,8.8),o);l.position.set(0,2.05,.15),e.add(l);const g=new M(new N(1.5,.24,.09),a);g.position.set(0,2.75,-5.1),e.add(g);for(const m of[-.88,.88]){const f=new M(new N(.35,.18,.08),c);f.position.set(m,.72,-5.1),e.add(f);const v=new M(new N(.32,.22,.08),h);v.position.set(m,.82,5.1),e.add(v)}const x=new Ft(.46,.46,.3,18);x.rotateZ(Math.PI/2);for(const[m,f]of[[-1.12,-3.1],[1.12,-3.1],[-1.12,3],[1.12,3]]){const v=new jt;v.position.set(m,.46,f);const _=new M(x,r);_.castShadow=!0,v.add(_),e.add(v),this.wheels.push(v)}return e}snapToTerrain(){this.position.y=this.terrain.getSurfaceHeight(this.position.x,this.position.z)+.24,this.mesh.position.copy(this.position),this.mesh.rotation.y=this.heading}applyDamage(t){if(t<3.5)return;const e=Math.min(45,(t-3)*4.2);if(this.health=Math.max(0,this.health-e),this.damageLevel=1-this.health/100,this.mesh){const n=this.damageLevel;this.mesh.scale.set(1+n*.03,1-n*.04,1-n*.05)}if(this.bodyMat){const n=this.damageLevel,s=new he(3359061);this.bodyMat.color.copy(this.baseColor).lerp(s,n*.45),this.bodyMat.roughness=.26+n*.55}this.health<65&&this.lightMat&&(this.lightMat.emissiveIntensity=.05,this.lightMat.color.setHex(4674921)),this.health<40&&this.tailMat&&(this.tailMat.emissiveIntensity=.05)}applyBulletHit(t=28){if(!this.exploded){if(this.health=Math.max(0,this.health-t),this.damageLevel=1-this.health/100,this.bodyMat){const e=new he(3359061);this.bodyMat.color.copy(this.baseColor).lerp(e,this.damageLevel*.55),this.bodyMat.roughness=.26+this.damageLevel*.6}this.health<=50&&this.health>0&&(this.isBurning=!0),this.health<=0&&this.explode()}}explode(){if(this.exploded)return;this.exploded=!0,this.isBurning=!1,this.health=0,this.damageLevel=1,this.speed=0,this.trafficSpeed=0,this.stunTimer=999999,this.mesh&&this.mesh.scale.set(1.03,.91,1.02),this.bodyMat&&(this.bodyMat.color.setHex(1120295),this.bodyMat.roughness=.96,this.bodyMat.metalness=.04),this.lightMat&&(this.lightMat.emissiveIntensity=0,this.lightMat.color.setHex(2042167)),this.tailMat&&(this.tailMat.emissiveIntensity=0,this.tailMat.color.setHex(2042167));const t=new tn({color:16347926,transparent:!0,opacity:.92}),e=new M(new Fe(1.1,12,10),t);e.position.set(this.position.x,this.position.y+1.1,this.position.z),this.scene.add(e),this.explosionEffects.push({mesh:e,life:.75,maxLife:.75,grow:4.5});const n=new tn({color:16707722,transparent:!0,opacity:.95}),s=new M(new Fe(.7,10,8),n);s.position.set(this.position.x,this.position.y+1.2,this.position.z),this.scene.add(s),this.explosionEffects.push({mesh:s,life:.45,maxLife:.45,grow:5.5})}repair(){this.health=100,this.damageLevel=0,this.isBurning=!1,this.exploded=!1,this.stunTimer=0,this.mesh&&this.mesh.scale.set(1,1,1),this.bodyMat&&(this.bodyMat.color.copy(this.baseColor),this.bodyMat.roughness=.26,this.bodyMat.metalness=.35),this.lightMat&&(this.lightMat.emissiveIntensity=.65,this.lightMat.color.setHex(16707722)),this.tailMat&&(this.tailMat.emissiveIntensity=.45)}updateSmoke(t){for(let e=this.explosionEffects.length-1;e>=0;e--){const n=this.explosionEffects[e];n.life-=t,n.life<=0?(this.scene.remove(n.mesh),this.explosionEffects.splice(e,1)):(n.mesh.scale.addScalar(t*n.grow),n.mesh.position.y+=t*1.8,n.mesh.material.opacity=Math.max(0,n.life/n.maxLife*.92))}for(let e=this.smokeParticles.length-1;e>=0;e--){const n=this.smokeParticles[e];n.life-=t,n.life<=0?(this.scene.remove(n.mesh),this.smokeParticles.splice(e,1)):(n.mesh.position.y+=t*(n.rise||2.4),n.mesh.position.x+=n.vx*t,n.mesh.position.z+=n.vz*t,n.mesh.scale.addScalar(t*(n.grow||1.1)),n.mesh.material.opacity=Math.max(0,n.life/n.maxLife*(n.baseOpacity||.55)))}if(this.isBurning&&(this.flameTimer-=t,this.flameTimer<=0)){this.flameTimer=.08;const e=-Math.sin(this.heading),n=-Math.cos(this.heading),s=Math.random()>.4?16347926:16436245,o=new tn({color:s,transparent:!0,opacity:.88}),r=new M(new Fe(.28,7,6),o);r.position.set(this.position.x+e*1.2+(Math.random()-.5)*.6,this.position.y+1,this.position.z+n*1.2+(Math.random()-.5)*.6),this.scene.add(r),this.smokeParticles.push({mesh:r,life:.42,maxLife:.42,vx:(Math.random()-.5)*.6,vz:(Math.random()-.5)*.6,rise:3.1,grow:.5,baseOpacity:.88})}if(!(this.health>=60&&!this.exploded&&!this.isBurning)&&(this.smokeTimer-=t,this.smokeTimer<=0)){this.smokeTimer=this.isBurning?.09:this.exploded?.22:this.health<25?.12:.25;const e=-Math.sin(this.heading),n=-Math.cos(this.heading),s=new tn({color:this.exploded||this.isBurning||this.health<25?1120295:6583435,transparent:!0,opacity:.65}),o=new M(new Fe(this.exploded?.34:.24,7,6),s);o.position.set(this.position.x+e*1.25+(Math.random()-.5)*.4,this.position.y+1.15,this.position.z+n*1.25+(Math.random()-.5)*.4),this.scene.add(o),this.smokeParticles.push({mesh:o,life:this.exploded?1.5:1.1,maxLife:this.exploded?1.5:1.1,vx:(Math.random()-.5)*.8,vz:(Math.random()-.5)*.8})}}update(t,e){if(this.updateSmoke(t),this.exploded)return 0;this.stunTimer>0&&(this.stunTimer=Math.max(0,this.stunTimer-t));const n=this.health<=0?.45:1-this.damageLevel*.25,s=(e.has("ShiftLeft")||e.has("ShiftRight")?32:24)*n,o=-10,r=18*n,a=28,c=4.2;if(this.occupied){e.has("KeyR")&&this.repair();const g=this.touchThrottle+(e.has("KeyW")||e.has("ArrowUp")?1:0)-(e.has("KeyS")||e.has("ArrowDown")?1:0);if(g>.1)this.speed+=r*Math.min(1,g)*t;else if(g<-.1)this.speed-=(this.speed>0?a:r*.7)*Math.min(1,-g)*t;else{const f=Math.sign(this.speed),v=Math.max(0,Math.abs(this.speed)-c*t);this.speed=f*v}if(e.has("Space")){const f=Math.sign(this.speed),v=Math.max(0,Math.abs(this.speed)-a*1.4*t);this.speed=f*v}this.speed=Math.max(o,Math.min(s,this.speed));const x=this.touchSteer+(e.has("KeyA")||e.has("ArrowLeft")?1:0)-(e.has("KeyD")||e.has("ArrowRight")?1:0),m=Math.max(-1,Math.min(1,x))*.55;if(this.steerAngle+=(m-this.steerAngle)*Math.min(1,t*10),Math.abs(this.speed)>.25){const f=this.speed/12*(1/(1+Math.abs(this.speed)*.03));this.heading+=this.steerAngle*f*t*3.2}}else{const g=Math.sign(this.speed),x=Math.max(0,Math.abs(this.speed)-c*2*t);this.speed=g*x}this.heading+=this.angularVel*t,this.angularVel*=Math.max(0,1-t*5.5);const h=-Math.sin(this.heading),d=-Math.cos(this.heading),u=this.position.x+(h*this.speed+this.impactVx)*t,p=this.position.z+(d*this.speed+this.impactVz)*t;if(this.impactVx*=Math.max(0,1-t*4.5),this.impactVz*=Math.max(0,1-t*4.5),this.occupied||this.takenByPlayer||this.stunTimer>0||Math.abs(this.impactVx)>.2||Math.abs(this.impactVz)>.2||Math.abs(this.speed)>.1){const g=this.collisionWorld.resolveCircle(u,p,this.radius);if(this.position.x=g.x,this.position.z=g.z,g.collided){const f=Math.hypot(h*this.speed+this.impactVx,d*this.speed+this.impactVz);f>4&&this.applyDamage(f),this.speed=-this.speed*.25,this.impactVx*=-.25,this.impactVz*=-.25}const x=this.terrain.getSurfaceHeight(this.position.x,this.position.z)+.24,m=this.terrain.getSurfaceHeight(this.position.x+h*1.5,this.position.z+d*1.5)+.24;this.position.y=x,this.mesh.position.copy(this.position),this.mesh.rotation.order="YXZ",this.mesh.rotation.y=this.heading,this.mesh.rotation.x=Math.atan2(m-x,1.5)}return this.wheels[0].rotation.y=this.steerAngle,this.wheels[1].rotation.y=this.steerAngle,Math.abs(this.speed)}}function K1(i){for(let n=0;n<i.length;n++){const s=i[n];for(let o=n+1;o<i.length;o++){const r=i[o],a=r.position.x-s.position.x,c=r.position.z-s.position.z,h=a*a+c*c;if(h>=7.5625||h<1e-6)continue;const d=Math.sqrt(h),u=a/d,p=c/d,l=(2.75-d)*.5;s.position.x-=u*l,s.position.z-=p*l,r.position.x+=u*l,r.position.z+=p*l;const g=s.occupied?s.speed:s.trafficSpeed,x=r.occupied?r.speed:r.trafficSpeed,m=-Math.sin(s.heading)*g+s.impactVx,f=-Math.cos(s.heading)*g+s.impactVz,v=-Math.sin(r.heading)*x+r.impactVx,_=-Math.cos(r.heading)*x+r.impactVz,w=!s.occupied&&!s.takenByPlayer&&Math.hypot(s.impactVx,s.impactVz)<.5,T=!r.occupied&&!r.takenByPlayer&&Math.hypot(r.impactVx,r.impactVz)<.5;if(w&&T)continue;const b=(m-v)*u+(f-_)*p;if(b>.4){const A=b*.72;s.impactVx-=u*A,s.impactVz-=p*A,r.impactVx+=u*A,r.impactVz+=p*A,s.speed*=.4,r.speed*=.4,s.angularVel+=(Math.random()-.5)*.6*Math.min(3,b*.25),r.angularVel+=(Math.random()-.5)*.9*Math.min(4,b*.35),s.occupied||(s.stunTimer=Math.max(s.stunTimer,2.5)),r.occupied||(r.stunTimer=Math.max(r.stunTimer,2.5)),s.applyDamage(b),r.applyDamage(b)}}}}const Ah=[14427686,2450411,15381256,1483594,13358561,4674921,16347926,16317180];class $1{constructor(t,e,n,s,o=null,r=96,a=null,c=null){if(this.scene=t,this.terrain=e,this.collisionWorld=n,this.cars=o,this.roadPaths=s||[],this.findRoadPath=c,this.agents=[],this.buses=[],this.stationBuses=[],this.activeShuttle=null,this.roadPaths.length>0){this.nodeConnections=this.buildJunctionGraph(this.roadPaths);for(let l=0;l<r;l++){const g=Math.floor((l*13+3)%this.roadPaths.length),x=this.roadPaths[g],m=["up","roomster","vw_golf","vw_passat","vw_tiguan","vw_transporter","vw_beetle","skoda_fabia","skoda_octavia","skoda_kodiaq"],f=m[l%m.length],v=Ah[l%Ah.length],_=new pi(t,e,n,{model:f,color:v});o&&o.push(_);const w=l%3===0?-1:1,T=Math.max(0,x.length-2),b=x.length>=2?l*3%(T+1)+(w<0?1:0):0;this.agents.push({entity:_,pathIdx:g,path:x,segIdx:Math.min(x.length-1,Math.max(0,b)),t:l*.23%1,dir:w,speed:8.5+l%5*1.4,rngSeed:(l*9301+49297)%233280})}}if(a&&a.length>=2){const l=[{frac:.12,dir:1,stripe:165063},{frac:.45,dir:1,stripe:14427686},{frac:.58,dir:-1,stripe:165063},{frac:.86,dir:-1,stripe:1483594}];for(const g of l){const x=new pi(t,e,n,{model:"bus",color:g.stripe});o&&o.push(x);const m=Math.max(1,Math.min(a.length-2,Math.floor(g.frac*(a.length-1))));this.buses.push({entity:x,path:a,segIdx:m,t:0,dir:g.dir,speed:10.5,stopTimer:0,stopCooldown:0})}}const h=-72.5,d=-238.5,u=Math.atan2(55.2,43.5),p=new pi(t,e,n,{model:"bus",color:1920728,x:h,z:d,heading:u});o&&o.push(p),this.shuttleBus={entity:p,mesh:p.mesh,wheels:p.wheels,position:p.position,heading:u,speed:0,riding:!1,tripTime:0,tripDuration:5.2,startPos:new W(h,p.position.y,d),endPos:new W(h,p.position.y,d),destLabel:"",onArrive:null},this.stationBuses.push(this.shuttleBus)}spawnVillageBuses(t){if(t!=null&&t.length)for(const e of t){let n=e.x,s=e.z,o=Math.atan2(e.x,e.z);if(this.findRoadPath){const a=this.findRoadPath(0,0,e.x,e.z);if(a&&a.length>=2){const c=a[a.length-1];let h=Math.max(0,a.length-2);for(let f=a.length-1;f>=1;f--)if(Math.hypot(a[f].x-c.x,a[f].z-c.z)>=65){h=f;break}const d=a[h],u=a[Math.min(a.length-1,h+1)],p=u.x-d.x,l=u.z-d.z,g=Math.hypot(p,l)||1,x=p/g,m=l/g;n=d.x-m*1.8,s=d.z+x*1.8,o=Math.atan2(-x,-m)}}const r=new pi(this.scene,this.terrain,this.collisionWorld,{model:"bus",color:165063,x:n,z:s,heading:o});this.cars&&this.cars.push(r),this.stationBuses.push({entity:r,mesh:r.mesh,wheels:r.wheels,position:r.position,heading:o,speed:0,riding:!1,tripTime:0,tripDuration:7,startPos:new W(n,r.position.y,s),endPos:new W(n,r.position.y,s),destLabel:"",onArrive:null})}}getNearestStationBus(t){if(this.isShuttleRiding())return null;let e=null,n=7;for(const s of this.stationBuses){if(s.riding||s.entity.exploded||s.entity.occupied)continue;const o=Math.hypot(t.x-s.position.x,t.z-s.position.z);o<n&&(n=o,e=s)}return e}isNearShuttleBus(t){return!!this.getNearestStationBus(t)}isShuttleRiding(){var t;return!!((t=this.activeShuttle)!=null&&t.riding)}getRidingBus(){var t;return(t=this.activeShuttle)!=null&&t.riding?this.activeShuttle:null}estimateShuttleDistance(t,e,n=null){const s=n||this.shuttleBus;if(!s)return 0;const o=this.findRoadPath?this.findRoadPath(s.position.x,s.position.z,t,e):[];if(!o||o.length<2)return Math.hypot(t-s.position.x,e-s.position.z);let r=0;for(let a=1;a<o.length;a++)r+=Math.hypot(o[a].x-o[a-1].x,o[a].z-o[a-1].z);return r}startShuttleTrip(t,e,n,s,o=null){const r=o||this.shuttleBus;if(!r||this.isShuttleRiding())return;r.riding=!0,r.tripTime=0,this.activeShuttle=r;let a=this.findRoadPath?this.findRoadPath(r.position.x,r.position.z,t,e):[];(!a||a.length<2)&&(a=[{x:r.position.x,z:r.position.z},{x:t,z:e}]);const c=[0];let h=0;for(let d=1;d<a.length;d++)h+=Math.hypot(a[d].x-a[d-1].x,a[d].z-a[d-1].z),c.push(h);r.routePts=a,r.cumDist=c,r.totalDist=Math.max(1,h),r.tripDuration=Math.max(7,Math.min(14,r.totalDist/340)),r.destLabel=n,r.onArrive=s}createBusMesh(t=165063){const e=new jt,n=new H({color:16317180,roughness:.4,metalness:.15}),s=new H({color:t,roughness:.45}),o=new H({color:988970,roughness:.15,metalness:.7}),r=new H({color:1120295,roughness:.85}),a=new H({color:16096779,emissive:16096779,emissiveIntensity:.85}),c=new H({color:16707722,emissive:16707722,emissiveIntensity:.7}),h=new H({color:15680580,emissive:15680580,emissiveIntensity:.5}),d=new M(new N(2.45,2.55,10.2),n);d.position.set(0,1.65,0),d.castShadow=!0,d.receiveShadow=!0,e.add(d);const u=new M(new N(2.48,.42,10.22),s);u.position.set(0,.95,0),e.add(u);const p=new M(new N(2.26,1.25,.08),o);p.position.set(0,2,-5.09),e.add(p);const l=new M(new N(2.49,1.05,8.8),o);l.position.set(0,2.05,.15),e.add(l);const g=new M(new N(1.5,.24,.09),a);g.position.set(0,2.75,-5.1),e.add(g);for(const f of[-.88,.88]){const v=new M(new N(.35,.18,.08),c);v.position.set(f,.72,-5.1),e.add(v);const _=new M(new N(.32,.22,.08),h);_.position.set(f,.82,5.1),e.add(_)}const x=new Ft(.46,.46,.3,18);x.rotateZ(Math.PI/2);const m=[];for(const[f,v]of[[-1.12,-3.1],[1.12,-3.1],[-1.12,3],[1.12,3]]){const _=new M(x,r);_.position.set(f,.46,v),_.castShadow=!0,e.add(_),m.push(_)}return{mesh:e,wheels:m}}buildJunctionGraph(t){const e=t.map(r=>r.map(()=>[])),n=16,s=4.5,o=new Map;for(let r=0;r<t.length;r++){const a=t[r];for(let c=0;c<a.length;c++){const h=a[c],d=`${Math.round(h.x/s)},${Math.round(h.z/s)}`;let u=o.get(d);u||(u=[],o.set(d,u)),u.push({pIdx:r,i:c,x:h.x,z:h.z})}}for(let r=0;r<t.length;r++){const a=t[r];for(let c=0;c<a.length;c++){const h=a[c],d=Math.round(h.x/s),u=Math.round(h.z/s);for(let p=-1;p<=1;p++)for(let l=-1;l<=1;l++){const g=o.get(`${d+p},${u+l}`);if(g)for(const x of g){if(x.pIdx<=r)continue;const m=h.x-x.x,f=h.z-x.z;if(m*m+f*f<=n){const v=x.pIdx,_=x.i,w=t[v];_+1<w.length&&e[r][c].push({pathIdx:v,segIdx:_,dir:1}),_-1>=0&&e[r][c].push({pathIdx:v,segIdx:_,dir:-1}),c+1<a.length&&e[v][_].push({pathIdx:r,segIdx:c,dir:1}),c-1>=0&&e[v][_].push({pathIdx:r,segIdx:c,dir:-1})}}}}}return e}nextRand(t){return t.rngSeed=(t.rngSeed*9301+49297)%233280,t.rngSeed/233280}pickNextRoute(t,e,n,s,o){var d;const r=(d=this.nodeConnections[t.pathIdx])==null?void 0:d[e];if(!r||r.length===0||!o&&this.nextRand(t)>.4)return!1;const a=[];for(const u of r){const p=this.roadPaths[u.pathIdx],l=p[u.segIdx],g=p[u.segIdx+u.dir];if(!l||!g)continue;const x=g.x-l.x,m=g.z-l.z,f=Math.hypot(x,m)||1;x/f*n+m/f*s>-.35&&a.push(u)}const c=a.length>0?a:r,h=c[Math.floor(this.nextRand(t)*c.length)];return t.pathIdx=h.pathIdx,t.path=this.roadPaths[h.pathIdx],t.segIdx=h.segIdx,t.dir=h.dir,t.t=0,!0}update(t){var e,n;for(const s of this.agents){if(s.entity.occupied||s.entity.takenByPlayer||s.entity.exploded||s.entity.stunTimer>0)continue;const o=s.path,r=s.segIdx+s.dir;if(r<0||r>=o.length){const S=Math.max(0,Math.min(o.length-1,s.segIdx-s.dir)),y=o[S],E=o[s.segIdx],I=E.x-y.x,U=E.z-y.z,z=Math.hypot(I,U)||1;this.pickNextRoute(s,s.segIdx,I/z,U/z,!0)||(s.dir*=-1,s.t=0);continue}const a=o[s.segIdx],c=o[r],h=c.x-a.x,d=c.z-a.z,u=Math.hypot(h,d)||1,p=h/u,l=d/u,g=-l*1.5,x=p*1.5,m=a.x+h*s.t+g,f=a.z+d*s.t+x;let v=1;for(const S of this.agents){if(S===s)continue;const y=S.entity.position.x-m,E=S.entity.position.z-f;if(y*y+E*E>64)continue;const I=y*p+E*l,U=-y*l+E*p;if(I>.3&&I<7.5&&Math.abs(U)<2.2){if(I<4.6){v=0;break}v=Math.min(v,(I-4.6)/2.9)}}const _=s.speed*v;if(_<=.05){s.entity.trafficSpeed=0;continue}if(s.t+=_*t/u,s.t>=1){s.segIdx=r,s.t-=1;const S=s.segIdx+s.dir<0||s.segIdx+s.dir>=o.length;this.pickNextRoute(s,s.segIdx,p,l,S);continue}const w=a.x+h*s.t+g,T=a.z+d*s.t+x,b=this.terrain.getSurfaceHeight(w,T)+.24,A=this.terrain.getSurfaceHeight(w+p*1.5,T+l*1.5)+.24,C=Math.atan2(-p,-l);s.entity.position.set(w,b,T),s.entity.heading=C,s.entity.trafficSpeed=_,s.entity.mesh.position.set(w,b,T),s.entity.mesh.rotation.order="YXZ",s.entity.mesh.rotation.y=C,s.entity.mesh.rotation.x=Math.atan2(A-b,1.5);for(const S of s.entity.wheels)S.rotation.x-=_*t*3.1}for(const s of this.buses){if(s.entity.occupied||s.entity.takenByPlayer||s.entity.exploded||s.entity.stunTimer>0)continue;if(s.stopCooldown>0&&(s.stopCooldown=Math.max(0,s.stopCooldown-t)),s.stopTimer>0){s.stopTimer=Math.max(0,s.stopTimer-t),s.entity.trafficSpeed=0;continue}const o=s.path,r=s.segIdx+s.dir;if(r<0||r>=o.length){s.dir*=-1,s.t=0;continue}const a=o[s.segIdx],c=o[r],h=c.x-a.x,d=c.z-a.z,u=Math.hypot(h,d)||1,p=h/u,l=d/u;if(s.t+=s.speed*t/u,s.t>=1){s.segIdx=r,s.t-=1;continue}const g=-l*1.65,x=p*1.65,m=a.x+h*s.t+g,f=a.z+d*s.t+x;s.stopCooldown<=0&&Math.hypot(m- -75,f- -228)<4.5&&(s.stopTimer=2.5,s.stopCooldown=25);const v=this.terrain.getSurfaceHeight(m,f)+.24,_=this.terrain.getSurfaceHeight(m+p*2.5,f+l*2.5)+.24,w=Math.atan2(-p,-l);s.entity.position.set(m,v,f),s.entity.heading=w,s.entity.trafficSpeed=s.speed,s.entity.mesh.position.set(m,v,f),s.entity.mesh.rotation.order="YXZ",s.entity.mesh.rotation.y=w,s.entity.mesh.rotation.x=Math.atan2(_-v,2.5);for(const T of s.entity.wheels)T.rotation.x-=s.speed*t*2.1}if((e=this.activeShuttle)!=null&&e.riding&&((n=this.activeShuttle.routePts)==null?void 0:n.length)>=2){const s=this.activeShuttle;s.tripTime+=t;const o=Math.min(1,s.tripTime/s.tripDuration),a=o*o*(3-2*o)*s.totalDist;let c=0;for(;c<s.cumDist.length-2&&s.cumDist[c+1]<a;)c++;const h=s.cumDist[c],d=s.cumDist[c+1],u=Math.max(.01,d-h),p=Math.max(0,Math.min(1,(a-h)/u)),l=s.routePts[c],g=s.routePts[c+1],x=g.x-l.x,m=g.z-l.z,f=x/u,v=m/u,_=-v*1.65,w=f*1.65,T=l.x+x*p+_,b=l.z+m*p+w,A=this.terrain.getSurfaceHeight(T,b)+.24,C=this.terrain.getSurfaceHeight(T+f*2.5,b+v*2.5)+.24,S=Math.atan2(-f,-v);s.heading=S;const y=6*o*(1-o);s.speed=s.totalDist/s.tripDuration*y,s.position.set(T,A,b),s.entity.heading=s.heading,s.entity.trafficSpeed=s.speed,s.mesh.position.copy(s.position),s.mesh.rotation.order="YXZ",s.mesh.rotation.y=s.heading,s.mesh.rotation.x=Math.atan2(C-A,2.5);for(const E of s.wheels)E.rotation.x-=Math.min(45,s.speed)*t*2;if(o>=1){s.riding=!1,s.speed=0,s.entity.trafficSpeed=0,this.activeShuttle=null;const E=s.onArrive;s.onArrive=null,E&&E(s.position,s.heading)}}}}const ba=332.8,Ea=228.8,Ta=338,Aa=244,Ps=203.8,zs=47.2,fr={pistol:{id:"pistol",name:"Pistole 9mm",desc:"Přesná ruční zbraň na krátkou a střední vzdálenost",price:1200,damage:28,cooldown:.24,pellets:1,spread:0,auto:!1},shotgun:{id:"shotgun",name:"Brokovnice",desc:"Silný rozptyl 6 broků – zničí auto na 1–2 rány",price:3500,damage:18,cooldown:.85,pellets:6,spread:.045,auto:!1},rifle:{id:"rifle",name:"Útočná puška",desc:"Rychlá automatická palba při podržení levého tlačítka",price:6e3,damage:22,cooldown:.11,pellets:1,spread:.012,auto:!0}};class j1{constructor(t,e,n,s,o=null){this.scene=t,this.terrain=e,this.player=n,this.cars=s,this.collisionWorld=o,this.money=500,this.bankMoney=0,this.ammo=0,this.weapons=["none"],this.selectedIdx=0,this.isAiming=!1,this.isFiring=!1,this.cooldown=0,this.recoilTimer=0,this.effects=[],this.menuOpen=!1,this.minigameActive=!1,this.minigameEarned=0,this.minigameHits=0,this.savedLoadout=null,this.minigameTime=0,this.targets=[],this.rangePos=new W(ba,0,Ea),this.minigamePos=new W(Ta,0,Aa),this.atmPos=new W(Ps,0,zs),this.raycaster=new Yc,this.ndcCenter=new mt(0,0),this.buildHandModels(),this.buildRangeStand(),this.buildTargetRange(),this.buildAtmModel(),this.buildHud(),this.refreshPositions(),this.updateWeaponVisibility()}hasAnyWeapon(){return this.weapons.length>1}get currentWeapon(){return this.weapons[this.selectedIdx]||"none"}createGunMesh(t){const e=new jt,n=new H({color:1976635,roughness:.35,metalness:.78}),s=new H({color:988970,roughness:.8}),o=new H({color:7877903,roughness:.75});if(t==="pistol"){const r=new M(new N(.055,.24,.065),n);r.position.set(0,-.1,.04),r.castShadow=!0,e.add(r);const a=new M(new Ft(.015,.015,.06,8),n);a.position.set(0,-.23,.045),e.add(a);const c=new M(new N(.048,.075,.13),s);c.position.set(0,-.01,-.025),c.rotation.x=.2,c.castShadow=!0,e.add(c)}else if(t==="shotgun"){const r=new M(new N(.06,.26,.1),o);r.position.set(0,.06,.01),r.castShadow=!0,e.add(r);const a=new M(new Ft(.026,.028,.68,8),n);a.position.set(0,-.34,.045),a.castShadow=!0,e.add(a);const c=new M(new N(.07,.18,.07),o);c.position.set(0,-.32,.015),e.add(c)}else if(t==="rifle"){const r=new M(new N(.065,.44,.1),n);r.position.set(0,-.14,.04),r.castShadow=!0,e.add(r);const a=new M(new Ft(.016,.018,.34,8),n);a.position.set(0,-.48,.05),a.castShadow=!0,e.add(a);const c=new M(new N(.045,.08,.18),s);c.position.set(0,-.22,-.08),c.rotation.x=-.22,e.add(c);const h=new M(new N(.048,.07,.12),s);h.position.set(0,-.02,-.03),e.add(h)}return e}buildHandModels(){this.handModels={pistol:this.createGunMesh("pistol"),shotgun:this.createGunMesh("shotgun"),rifle:this.createGunMesh("rifle")};for(const e of Object.keys(this.handModels)){const n=this.handModels[e];n.position.set(0,-.49,.02),n.visible=!1,this.player.rightArm.add(n)}const t=new tn({color:16707722,transparent:!0,opacity:.95});this.muzzleFlash=new M(new Fe(.11,8,6),t),this.muzzleFlash.position.set(0,-.82,.05),this.muzzleFlash.visible=!1,this.player.rightArm.add(this.muzzleFlash)}buildRangeStand(){this.rangeGroup=new jt;const t=new ts(1.1,1.45,32);t.rotateX(-Math.PI/2);const e=new M(t,new tn({color:16436245,side:_e,transparent:!0,opacity:.85}));e.position.y=.08,this.rangeGroup.add(e);const n=new H({color:1976635,roughness:.5,metalness:.4}),s=new M(new N(.22,1.8,.22),n);s.position.y=.9,s.castShadow=!0,this.rangeGroup.add(s);const o=document.createElement("canvas");o.width=256,o.height=128;const r=o.getContext("2d");r.fillStyle="#0f172a",r.fillRect(0,0,256,128),r.strokeStyle="#facc15",r.lineWidth=6,r.strokeRect(4,4,248,120),r.fillStyle="#facc15",r.font="bold 30px system-ui, sans-serif",r.textAlign="center",r.fillText("STŘELNICE",128,54),r.fillStyle="#f8fafc",r.font="600 20px system-ui, sans-serif",r.fillText("Zbraně a náboje [E]",128,92);const a=new ke(o);a.colorSpace=ge;const c=new H({map:a,emissive:16777215,emissiveMap:a,emissiveIntensity:.25}),h=new M(new N(1.8,.9,.14),c);h.position.y=2.05,h.rotation.y=-Math.PI/2,this.rangeGroup.add(h),this.scene.add(this.rangeGroup)}buildTargetRange(){this.minigameStandGroup=new jt;const t=new M(new ts(1.75,2.15,28).rotateX(-Math.PI/2),new tn({color:2278750,transparent:!0,opacity:.72,side:_e}));t.position.y=.08,this.minigameStandGroup.add(t);const e=new H({color:1976635,roughness:.5,metalness:.4}),n=new M(new N(.2,1.8,.2),e);n.position.y=.9,n.castShadow=!0,this.minigameStandGroup.add(n);const s=document.createElement("canvas");s.width=256,s.height=128;const o=s.getContext("2d");o.fillStyle="#052e16",o.fillRect(0,0,256,128),o.strokeStyle="#4ade80",o.lineWidth=6,o.strokeRect(4,4,248,120),o.fillStyle="#4ade80",o.font="bold 26px system-ui, sans-serif",o.textAlign="center",o.fillText("TERČOVÁ STŘELBA",128,52),o.fillStyle="#f8fafc",o.font="600 18px system-ui, sans-serif",o.fillText("Zdarma · Výdělek [E]",128,90);const r=new ke(s);r.colorSpace=ge;const a=new H({map:r,emissive:16777215,emissiveMap:r,emissiveIntensity:.25}),c=new M(new N(1.9,.9,.14),a);c.position.y=2.05,this.minigameStandGroup.add(c),this.scene.add(this.minigameStandGroup),this.benchGroup=new jt;const h=new H({color:7877903,roughness:.8}),d=new M(new N(20,.12,.7),h);d.position.set(347,.92,246.2),d.castShadow=!0,d.receiveShadow=!0,this.benchGroup.add(d);for(const f of[337.5,347,356.5]){const v=new M(new N(.2,.92,.2),h);v.position.set(f,.46,246.2),v.castShadow=!0,this.benchGroup.add(v)}this.scene.add(this.benchGroup);const u=document.createElement("canvas");u.width=256,u.height=256;const p=u.getContext("2d");p.fillStyle="#f8fafc",p.fillRect(0,0,256,256);const l=[{r:118,col:"#0f172a"},{r:92,col:"#f8fafc"},{r:66,col:"#dc2626"},{r:40,col:"#f8fafc"},{r:18,col:"#facc15"}];for(const f of l)p.beginPath(),p.arc(128,128,f.r,0,Math.PI*2),p.fillStyle=f.col,p.fill();const g=new ke(u);g.colorSpace=ge;const x=new H({map:g,roughness:.55}),m=[{x:339.5,z:253,amp:0,speed:0,phase:0,reward:25},{x:351.5,z:255,amp:0,speed:0,phase:0,reward:30},{x:345,z:259,amp:3.2,speed:1.4,phase:.4,reward:45},{x:339.5,z:263.5,amp:3.8,speed:1.9,phase:1.8,reward:60},{x:352.5,z:267.5,amp:4.4,speed:2.3,phase:3.1,reward:75}];for(const f of m){const v=new jt,_=new M(new N(.14,1.35,.14),h);_.position.y=.675,_.castShadow=!0,v.add(_);const w=new jt;w.position.y=1.35;const T=new M(new N(1.15,1.15,.08),x);T.position.y=.35,T.castShadow=!0,w.add(T),v.add(w),this.scene.add(v);const b={group:v,pivot:w,board:T,baseX:f.x,baseZ:f.z,amp:f.amp,speed:f.speed,phase:f.phase,reward:f.reward,hitCooldown:0};T.userData.targetEntity=b,this.targets.push(b)}}buildAtmModel(){this.atmGroup=new jt,this.atmGroup.rotation.y=Math.PI-.15;const t=new H({color:1920728,roughness:.4,metalness:.35}),e=new H({color:13358561,roughness:.35,metalness:.6}),n=new H({color:3718648,emissive:165063,emissiveIntensity:.75,roughness:.2}),s=new M(new N(1.15,3.6,.85),t);s.position.y=.5,s.castShadow=!0,s.receiveShadow=!0,this.atmGroup.add(s);const o=new M(new je(.75,.52),n);o.position.set(0,1.55,.44),this.atmGroup.add(o);const r=new M(new N(.68,.08,.24),e);r.position.set(0,1.1,.48),r.rotation.x=.35,this.atmGroup.add(r);const a=document.createElement("canvas");a.width=256,a.height=64;const c=a.getContext("2d");c.fillStyle="#0f172a",c.fillRect(0,0,256,64),c.fillStyle="#facc15",c.font="bold 34px system-ui, sans-serif",c.textAlign="center",c.textBaseline="middle",c.fillText("BANKOMAT",128,34);const h=new ke(a);h.colorSpace=ge;const d=new M(new je(.95,.24),new H({map:h,emissive:16777215,emissiveMap:h,emissiveIntensity:.35}));d.position.set(0,2.08,.44),this.atmGroup.add(d);const u=new ts(1,1.3,32);u.rotateX(-Math.PI/2);const p=new M(u,new tn({color:3718648,side:_e,transparent:!0,opacity:.85}));p.position.set(0,.08,.9),this.atmGroup.add(p),this.scene.add(this.atmGroup),this.collisionWorld&&this.collisionWorld.addBuilding({minX:Ps-.65,maxX:Ps+.65,minZ:zs-.55,maxZ:zs+.55,roofY:this.terrain.getSurfaceHeight(Ps,zs)+2.4})}refreshPositions(){const t=this.terrain.getSurfaceHeight(ba,Ea);this.rangePos.set(ba,t,Ea),this.rangeGroup&&this.rangeGroup.position.copy(this.rangePos);const e=this.terrain.getSurfaceHeight(Ta,Aa);if(this.minigamePos.set(Ta,e,Aa),this.minigameStandGroup&&this.minigameStandGroup.position.copy(this.minigamePos),this.benchGroup){const s=this.terrain.getSurfaceHeight(347,246.2);this.benchGroup.position.y=s}for(const s of this.targets){const o=this.terrain.getSurfaceHeight(s.baseX,s.baseZ);s.group.position.set(s.baseX,o,s.baseZ)}const n=this.terrain.getSurfaceHeight(Ps,zs);this.atmPos.set(Ps,n,zs),this.atmGroup&&this.atmGroup.position.copy(this.atmPos)}buildHud(){const t=document.createElement("style");t.textContent=`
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
      `};s(),t.appendChild(n);const o=document.createElement("div");o.textContent="Zadej částku (Kč):",o.style.cssText="font-size:13px;color:#cbd5e1;margin-bottom:6px;",t.appendChild(o);const r=document.createElement("input");r.type="number",r.min="1",r.step="50",r.value="500",r.style.cssText="width:100%;box-sizing:border-box;padding:10px 12px;border-radius:10px;border:1px solid rgba(255,255,255,0.2);background:#1e293b;color:#f8fafc;font:600 15px system-ui,sans-serif;margin-bottom:10px;",t.appendChild(r);const a=document.createElement("div");a.style.cssText="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:12px;";for(const l of[100,500,1e3,5e3]){const g=document.createElement("button");g.type="button",g.textContent=`+${l.toLocaleString("cs-CZ")}`,g.style.cssText="padding:7px 4px;border-radius:8px;border:1px solid rgba(255,255,255,0.16);background:#1e293b;color:#e2e8f0;font:600 12px system-ui,sans-serif;cursor:pointer;",g.addEventListener("click",()=>{r.value=String((Number(r.value)||0)+l)}),a.appendChild(g)}t.appendChild(a);const c=document.createElement("div");c.style.cssText="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;";const h=document.createElement("button");h.type="button",h.textContent="Uložit peníze",h.style.cssText="padding:10px;border-radius:10px;border:none;background:#16a34a;color:#fff;font:700 14px system-ui,sans-serif;cursor:pointer;",h.addEventListener("click",()=>{const l=Math.max(0,Math.floor(Number(r.value)||0));if(!(l<=0)){if(l>this.money){this.showToast("Nemáš u sebe tolik hotovosti!");return}this.money-=l,this.bankMoney+=l,s(),this.updateWeaponVisibility(),this.showToast(`Uloženo ${this.formatKc(l)} do bankomatu`)}}),c.appendChild(h);const d=document.createElement("button");d.type="button",d.textContent="Vybrat peníze",d.style.cssText="padding:10px;border-radius:10px;border:none;background:#0284c7;color:#fff;font:700 14px system-ui,sans-serif;cursor:pointer;",d.addEventListener("click",()=>{const l=Math.max(0,Math.floor(Number(r.value)||0));if(!(l<=0)){if(l>this.bankMoney){this.showToast("V bankomatu nemáš tolik uložených peněz!");return}this.bankMoney-=l,this.money+=l,s(),this.updateWeaponVisibility(),this.showToast(`Vybráno ${this.formatKc(l)} z bankomatu`)}}),c.appendChild(d),t.appendChild(c);const u=document.createElement("button");u.type="button",u.textContent="Zavřít [Esc]",u.style.cssText="width:100%;padding:8px;border-radius:10px;border:1px solid rgba(255,255,255,0.16);background:transparent;color:#94a3b8;font:600 13px system-ui,sans-serif;cursor:pointer;",u.addEventListener("click",()=>this.closeMenus()),t.appendChild(u),this.modalEl.innerHTML="",this.modalEl.appendChild(t),this.modalEl.style.display="flex"}openShopMenu(){var e;this.minigameActive&&this.stopTargetMinigame(),(e=document.exitPointerLock)==null||e.call(document),this.isAiming=!1,this.isFiring=!1,this.menuOpen=!0;const t=()=>{const n=document.createElement("div");n.style.cssText="width:min(460px,94vw);background:#0f172a;color:#f8fafc;border:1px solid rgba(250,204,21,0.45);border-radius:16px;padding:18px;font-family:system-ui,sans-serif;box-shadow:0 20px 50px rgba(0,0,0,0.6);";const s=document.createElement("div");s.textContent="Střelnice · Obchod se zbraněmi",s.style.cssText="font-size:16px;font-weight:700;color:#facc15;margin-bottom:4px;",n.appendChild(s);const o=document.createElement("div");o.textContent=`Hotovost: ${this.formatKc(this.money)}  ·  Univerzální náboje: ${this.ammo} ks`,o.style.cssText="font-size:13px;font-weight:600;color:#4ade80;margin-bottom:14px;",n.appendChild(o);const r=document.createElement("div");r.textContent="Zbraně (3 varianty):",r.style.cssText="font-size:12px;font-weight:700;text-transform:uppercase;color:#94a3b8;margin-bottom:8px;",n.appendChild(r);for(const d of Object.values(fr)){const u=this.weapons.includes(d.id),p=document.createElement("div");p.style.cssText="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 10px;border-radius:10px;background:#1e293b;border:1px solid rgba(255,255,255,0.1);margin-bottom:8px;";const l=document.createElement("div");l.innerHTML=`<div style="font-weight:700;font-size:14px;">${d.name}</div><div style="font-size:12px;color:#94a3b8;">${d.desc}</div>`,p.appendChild(l);const g=document.createElement("button");g.type="button",u?(g.textContent="Zakoupeno",g.disabled=!0,g.style.cssText="padding:7px 11px;border-radius:8px;border:none;background:#14532d;color:#86efac;font:600 12px system-ui,sans-serif;"):(g.textContent=this.formatKc(d.price),g.style.cssText="padding:7px 11px;border-radius:8px;border:none;background:#eab308;color:#0f172a;font:700 12px system-ui,sans-serif;cursor:pointer;white-space:nowrap;",g.addEventListener("click",()=>{if(this.money<d.price){this.showToast("Nemáš dost peněz! Zajdi si k bankomatu u radnice.");return}this.money-=d.price,this.weapons.push(d.id),this.selectedIdx=this.weapons.length-1,this.updateWeaponVisibility(),this.showToast(`Zakoupena zbraň: ${d.name}`),t()})),p.appendChild(g),n.appendChild(p)}const a=document.createElement("div");a.textContent="Univerzální náboje (pro všechny zbraně):",a.style.cssText="font-size:12px;font-weight:700;text-transform:uppercase;color:#94a3b8;margin:12px 0 8px;",n.appendChild(a);const c=document.createElement("div");c.style.cssText="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px;";for(const d of[{count:30,price:300},{count:100,price:850},{count:300,price:2200}]){const u=document.createElement("button");u.type="button",u.innerHTML=`<div style="font-weight:700;">+${d.count} ks</div><div style="font-size:11px;color:#fde047;">${this.formatKc(d.price)}</div>`,u.style.cssText="padding:8px 6px;border-radius:10px;border:1px solid rgba(255,255,255,0.16);background:#1e293b;color:#f8fafc;font:600 13px system-ui,sans-serif;cursor:pointer;",u.addEventListener("click",()=>{if(this.money<d.price){this.showToast("Nemáš dost peněz! Zajdi si k bankomatu u radnice.");return}this.money-=d.price,this.ammo+=d.count,this.updateWeaponVisibility(),this.showToast(`Dokoupeno +${d.count} univerzálních nábojů`),t()}),c.appendChild(u)}n.appendChild(c);const h=document.createElement("button");h.type="button",h.textContent="Zavřít [Esc]",h.style.cssText="width:100%;padding:8px;border-radius:10px;border:1px solid rgba(255,255,255,0.16);background:transparent;color:#94a3b8;font:600 13px system-ui,sans-serif;cursor:pointer;",h.addEventListener("click",()=>this.closeMenus()),n.appendChild(h),this.modalEl.innerHTML="",this.modalEl.appendChild(n)};t(),this.modalEl.style.display="flex"}cycleWeapon(t=1){this.weapons.length<=1||(this.selectedIdx=(this.selectedIdx+t+this.weapons.length)%this.weapons.length,this.currentWeapon==="none"&&(this.isAiming=!1,this.isFiring=!1),this.updateWeaponVisibility())}setAiming(t){this.isAiming=t&&this.currentWeapon!=="none"&&this.player.active&&!this.menuOpen,this.crosshairEl&&this.crosshairEl.classList.toggle("aiming",this.isAiming)}setFiring(t){this.isFiring=t&&this.currentWeapon!=="none"&&this.player.active&&!this.menuOpen}updateWeaponVisibility(){const t=this.currentWeapon,e=t!=="none"&&this.player.active;for(const[n,s]of Object.entries(this.handModels))s.visible=e&&n===t;if(this.crosshairEl&&(this.crosshairEl.style.display=e?"block":"none",this.crosshairEl.classList.toggle("aiming",this.isAiming)),this.moneyEl&&(this.moneyEl.textContent=this.formatKc(this.money)),this.badgeEl)if(this.minigameActive&&this.player.active)this.badgeEl.style.display="block",this.badgeEl.textContent=`Zkušební pistole · Náboje zdarma (∞) · Výdělek: ${this.formatKc(this.minigameEarned)}`;else if(this.hasAnyWeapon()&&this.player.active){this.badgeEl.style.display="block";const n=fr[t];this.badgeEl.textContent=n?`${n.name} · ${this.ammo} nábojů`:`Holé ruce · ${this.ammo} nábojů`}else this.badgeEl.style.display="none"}spawnTracer(t,e){const n=t.distanceTo(e);if(n<.1)return;const s=new tn({color:16707722,transparent:!0,opacity:.9}),o=new Ft(.018,.018,n,5);o.rotateX(Math.PI/2);const r=new M(o,s);r.position.copy(t).add(e).multiplyScalar(.5),r.lookAt(e),this.scene.add(r),this.effects.push({mesh:r,life:.075,maxLife:.075})}spawnImpactSpark(t,e=!1){const n=new tn({color:e?16347926:14870768,transparent:!0,opacity:.95}),s=new M(new Fe(e?.24:.12,7,6),n);s.position.copy(t),this.scene.add(s),this.effects.push({mesh:s,life:.16,maxLife:.16,grow:2.2})}shoot(t){var r,a,c;const e=fr[this.currentWeapon];if(!e||!this.player.active||this.menuOpen||this.cooldown>0)return;if(!this.minigameActive){if(this.ammo<=0){this.cooldown=.35,this.showToast("Došly náboje! Kup si univerzální náboje na Střelnici.",2.5);return}this.ammo-=1}this.cooldown=e.cooldown,this.recoilTimer=Math.min(.16,e.cooldown*.85),this.player.rightArm.rotation.x=-Math.PI*.48,this.player.mesh.updateMatrixWorld(!0);const n=new W;this.muzzleFlash.getWorldPosition(n),this.muzzleFlash.visible=!0;const s=[];if(!this.minigameActive)for(const h of this.cars)h.mesh&&!h.occupied&&s.push(h.mesh);const o=this.minigameActive?this.targets.filter(h=>h.hitCooldown<=0).map(h=>h.board):[];for(let h=0;h<e.pellets;h++){const d=(Math.random()-.5)*e.spread*2,u=(Math.random()-.5)*e.spread*2;this.raycaster.setFromCamera(new mt(d,u),t),this.raycaster.far=160;const p=new W;if(this.raycaster.ray.at(120,p),this.minigameActive&&o.length>0){const x=this.raycaster.intersectObjects(o,!1);if(x.length>0){p.copy(x[0].point);const m=(r=x[0].object.userData)==null?void 0:r.targetEntity;if(m&&m.hitCooldown<=0){const f=new W;m.board.getWorldPosition(f);const v=x[0].point.distanceTo(f)<.22,_=v?m.reward*2:m.reward;this.money+=_,this.minigameEarned+=_,this.minigameHits+=1,m.hitCooldown=.75,this.spawnImpactSpark(p,!0),this.showToast(`+${this.formatKc(_)}${v?" (STŘED!)":""}`,1.8),this.spawnTracer(n,p);continue}}}const l=s.length>0?this.raycaster.intersectObjects(s,!0):[];let g=null;if(l.length>0){p.copy(l[0].point);let x=l[0].object;for(;x&&!((a=x.userData)!=null&&a.carEntity);)x=x.parent;g=((c=x==null?void 0:x.userData)==null?void 0:c.carEntity)||null}g?(g.applyBulletHit(e.damage),this.spawnImpactSpark(p,!0)):this.spawnImpactSpark(p,!1),this.spawnTracer(n,p)}this.updateWeaponVisibility()}update(t,e,n=null){var s;this.cooldown>0&&(this.cooldown=Math.max(0,this.cooldown-t)),this.recoilTimer>0?(this.recoilTimer=Math.max(0,this.recoilTimer-t),this.muzzleFlash&&(this.muzzleFlash.visible=this.recoilTimer>.08)):this.muzzleFlash&&(this.muzzleFlash.visible=!1),this.isFiring&&n&&((s=fr[this.currentWeapon])!=null&&s.auto)&&this.shoot(n),this.toastTimer>0&&(this.toastTimer=Math.max(0,this.toastTimer-t),this.toastTimer<=0&&this.toastEl&&(this.toastEl.style.display="none")),this.minigameTime+=t;for(const o of this.targets){if(o.amp>0){const r=o.baseX+Math.sin(this.minigameTime*o.speed+o.phase)*o.amp;o.group.position.x=r,o.group.position.y=this.terrain.getSurfaceHeight(r,o.baseZ)}o.hitCooldown>0?(o.hitCooldown=Math.max(0,o.hitCooldown-t),o.pivot.rotation.x=dl.lerp(o.pivot.rotation.x,Math.PI*.45,Math.min(1,t*18))):o.pivot.rotation.x=dl.lerp(o.pivot.rotation.x,0,Math.min(1,t*14))}if(this.minigameActive){const o=this.player.position;this.player.active&&o.x>=330&&o.x<=364&&o.z>=238&&o.z<=252||this.stopTargetMinigame("opuštěna střelnice")}this.promptEl&&(!this.menuOpen&&this.isNearAtm(this.player.position)?(this.promptEl.textContent="Bankomat – vklad a výběr [E]",this.promptEl.style.display="block"):!this.menuOpen&&this.isNearShootingRange(this.player.position)?(this.promptEl.textContent="Otevřít obchod Střelnice [E]",this.promptEl.style.display="block"):!this.menuOpen&&this.isNearTargetRange(this.player.position)?(this.promptEl.textContent=this.minigameActive?"Ukončit zkušební střelbu [E]":"Spustit zkušební střelbu na terče [E]",this.promptEl.style.display="block"):this.promptEl.style.display="none");for(let o=this.effects.length-1;o>=0;o--){const r=this.effects[o];r.life-=t,r.life<=0?(this.scene.remove(r.mesh),this.effects.splice(o,1)):(r.mesh.material.opacity=Math.max(0,r.life/r.maxLife),r.grow&&r.mesh.scale.addScalar(t*r.grow))}if(this.updateWeaponVisibility(),this.currentWeapon!=="none"&&this.player.active&&(this.isAiming||this.recoilTimer>0)){const o=this.recoilTimer/.16*.28;this.player.rightArm.rotation.x=-Math.PI*.48-o,this.player.yaw=e+Math.PI,this.player.mesh.rotation.y=this.player.yaw}}}const Yi=[{x:-102,z:487.5},{x:-95,z:486.8},{x:-86,z:486},{x:-71,z:484.5},{x:-71,z:533.5},{x:-122,z:533.5},{x:-114,z:504}],pr=-78.8,mr=517.2,Ch=[{model:"up",name:"VW up! 1.0 MPI",colorName:"Bílá",color:16317180,price:4500,x:-101.5,z:494.5,heading:0},{model:"skoda_fabia",name:"Škoda Fabia IV",colorName:"Modrá",color:165063,price:6200,x:-96,z:494.5,heading:0},{model:"vw_beetle",name:"VW Brouk (Beetle)",colorName:"Žlutá",color:16436245,price:8500,x:-81.5,z:494.5,heading:0},{model:"vw_golf",name:"VW Golf VIII",colorName:"Červená",color:14427686,price:11e3,x:-75.5,z:494.5,heading:0},{model:"roomster",name:"Škoda Roomster",colorName:"Stříbrná",color:13358561,price:7500,x:-108.5,z:504.5,heading:0},{model:"vw_golf",name:"VW Golf GTI",colorName:"Černá",color:1120295,price:14500,x:-102.5,z:504.5,heading:0},{model:"skoda_octavia",name:"Škoda Octavia RS",colorName:"Zelená RS",color:1483594,price:15500,x:-96.5,z:504.5,heading:0},{model:"vw_passat",name:"VW Passat B8",colorName:"Šedá",color:6583435,price:16500,x:-81.5,z:504.5,heading:0},{model:"vw_tiguan",name:"VW Tiguan R-Line",colorName:"Oranžová",color:15357964,price:26e3,x:-75.5,z:504.5,heading:0},{model:"up",name:"VW up! GTI",colorName:"Červená",color:12131356,price:6500,x:-112.5,z:515,heading:0},{model:"skoda_octavia",name:"Škoda Octavia 2.0 TDI",colorName:"Bílá",color:16317180,price:17e3,x:-106.5,z:515,heading:0},{model:"vw_passat",name:"VW Passat R-Line",colorName:"Tmavě modrá",color:1981066,price:18500,x:-100.5,z:515,heading:0},{model:"vw_tiguan",name:"VW Tiguan 2.0 TDI",colorName:"Zelená",color:1409085,price:22e3,x:-94.5,z:515,heading:0},{model:"skoda_kodiaq",name:"Škoda Kodiaq 4x4",colorName:"Černá",color:988970,price:27500,x:-114.5,z:526,heading:0},{model:"skoda_kodiaq",name:"Škoda Kodiaq RS",colorName:"Červená",color:14427686,price:31e3,x:-107,z:526,heading:0},{model:"vw_transporter",name:"VW Transporter T6",colorName:"Bílá",color:15857145,price:29e3,x:-98.5,z:526,heading:0}];function J1(i,t,e){let n=!1;for(let s=0,o=e.length-1;s<e.length;o=s++){const r=e[s].x,a=e[s].z,c=e[o].x,h=e[o].z;a>t!=h>t&&i<(c-r)*(t-a)/(h-a)+r&&(n=!n)}return n}class Q1{constructor(t,e,n,s,o,r){this.scene=t,this.terrain=e,this.collisionWorld=n,this.cars=s,this.weaponSystem=o,this.player=r,this.menuOpen=!1,this.kioskPos=new W(pr,0,mr),this.entries=[],this.terrainSynced=[],this.group=new jt,this.scene.add(this.group),this.buildAsphaltAndBays(),this.buildFenceAndGate(),this.buildOfficeSignAndRing(),this.spawnVehicles(),this.buildModal(),this.refreshPositions()}createSignTexture(t,e,n="#0f172a",s="#facc15"){const o=document.createElement("canvas");o.width=512,o.height=160;const r=o.getContext("2d");r.fillStyle=n,r.fillRect(0,0,512,160),r.strokeStyle=s,r.lineWidth=8,r.strokeRect(6,6,500,148),r.fillStyle=s,r.font="bold 40px system-ui, sans-serif",r.textAlign="center",r.fillText(t,256,72),r.fillStyle="#f8fafc",r.font="600 24px system-ui, sans-serif",r.fillText(e,256,120);const a=new ke(o);return a.colorSpace=ge,a}buildAsphaltAndBays(){const a=[],c=[],h=[],d=Array.from({length:23},()=>new Array(23).fill(-1));for(let x=0;x<=22;x++){const m=x/22,f=484.5+(533.5-484.5)*m;for(let v=0;v<=22;v++){const _=v/22,w=-122+51*_;d[x][v]=a.length/3,a.push(w,0,f),c.push(_,m)}}for(let x=0;x<22;x++)for(let m=0;m<22;m++){const f=-122+51*((m+.5)/22),v=484.5+(533.5-484.5)*((x+.5)/22);if(!J1(f,v,Yi))continue;const _=d[x][m],w=d[x][m+1],T=d[x+1][m],b=d[x+1][m+1];h.push(_,T,w,w,T,b)}const u=new Re;u.setAttribute("position",new se(a,3)),u.setAttribute("uv",new se(c,2)),u.setIndex(h),u.computeVertexNormals();const p=new H({color:3359061,roughness:.88,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});this.asphaltMesh=new M(u,p),this.asphaltMesh.receiveShadow=!0,this.group.add(this.asphaltMesh);const l=new tn({color:4674921,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),g=new tn({color:14870768,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6});for(const x of Ch){const m=new jt,f=new M(new je(3.4,5.4),l);f.rotation.x=-Math.PI/2,m.add(f);for(const v of[-1.8,1.8]){const _=new M(new je(.12,5.4),g);_.rotation.x=-Math.PI/2,_.position.set(v,.01,0),m.add(_)}m.rotation.y=x.heading,this.group.add(m),this.terrainSynced.push({obj:m,x:x.x,z:x.z,yOff:.08})}}buildFenceAndGate(){const t=new H({color:1976635,roughness:.5,metalness:.6}),e=new H({color:6583435,roughness:.4,metalness:.5,transparent:!0,opacity:.48,side:_e}),n=(p,l)=>{const g=l.x-p.x,x=l.z-p.z,m=Math.hypot(g,x),f=Math.max(2,Math.ceil(m/3.5)),v=Math.atan2(g,x);for(let w=0;w<f;w++){const T=w/f,b=(w+1)/f,A=p.x+g*T,C=p.z+x*T,S=p.x+g*b,y=p.z+x*b,E=Math.hypot(S-A,y-C),I=new jt,U=new M(new je(E,1.95),e);U.position.y=1.02,U.rotation.y=v+Math.PI/2,I.add(U);for(const O of[.25,1.02,1.92]){const F=new M(new N(.06,.06,E),t);F.position.y=O,F.rotation.y=v,I.add(F)}const z=new M(new N(.12,2.1,.12),t);z.position.set(A-(A+S)*.5,1.05,C-(C+y)*.5),z.castShadow=!0,I.add(z),this.group.add(I),this.terrainSynced.push({obj:I,x:(A+S)*.5,z:(C+y)*.5,yOff:0})}const _=new M(new N(.12,2.1,.12),t);if(_.position.y=1.05,_.castShadow=!0,this.group.add(_),this.terrainSynced.push({obj:_,x:l.x,z:l.z,yOff:0}),this.collisionWorld){const w=Math.max(2,Math.ceil(m/3));for(let T=0;T<w;T++){const b=p.x+g*((T+.5)/w),A=p.z+x*((T+.5)/w);this.collisionWorld.addBuilding({minX:b-.55,maxX:b+.55,minZ:A-.55,maxZ:A+.55,roofY:this.terrain.getSurfaceHeight(b,A)+2.2})}}};for(let p=0;p<Yi.length;p++){if(p===1)continue;const l=Yi[p],g=Yi[(p+1)%Yi.length];n(l,g)}const s=Yi[1],o=Yi[2],r=new jt,a=Math.atan2(o.x-s.x,o.z-s.z),c=Math.hypot(o.x-s.x,o.z-s.z);for(const p of[-c*.5,c*.5]){const l=new M(new N(.28,2.2,.28),t);l.position.set(Math.sin(a)*p,1.1,Math.cos(a)*p),l.castShadow=!0,r.add(l)}this.group.add(r),this.terrainSynced.push({obj:r,x:(s.x+o.x)*.5,z:(s.z+o.z)*.5,yOff:0});const h=new H({color:14427686,roughness:.6,side:_e}),d=new dn;d.moveTo(0,0),d.lineTo(.65,-.18),d.lineTo(0,-.45),d.closePath();const u=new Ni(d);for(const p of[-101,-96.5,-84.5,-79.5,-74.5]){const l=487.5-(p+102)/31*3,g=new jt,x=new M(new Ft(.025,.025,2.9,6),t);x.position.y=1.45,g.add(x);const m=new M(u,h);m.position.set(0,2.85,0),m.rotation.y=.35,g.add(m),this.group.add(g),this.terrainSynced.push({obj:g,x:p,z:l,yOff:0})}}buildOfficeSignAndRing(){const t=new H({color:1976635,roughness:.5,metalness:.4}),e=new jt;for(const a of[-2.4,2.4]){const c=new M(new N(.18,2.8,.18),t);c.position.set(a,1.4,0),c.castShadow=!0,e.add(c)}const n=this.createSignTexture("AUTOBAZAR KUDLÁČEK","Kancelář & Výběr VW [E]"),s=new H({map:n,emissive:16777215,emissiveMap:n,emissiveIntensity:.3}),o=new M(new N(5.6,1.35,.18),s);o.position.set(0,3.1,0),e.add(o),this.group.add(e),this.terrainSynced.push({obj:e,x:-78.8,z:519.4,yOff:0});const r=new M(new ts(1.6,2,28).rotateX(-Math.PI/2),new tn({color:16436245,transparent:!0,opacity:.82,side:_e}));this.group.add(r),this.terrainSynced.push({obj:r,x:pr,z:mr,yOff:.09})}spawnVehicles(){for(const t of Ch){const e=new pi(this.scene,this.terrain,this.collisionWorld,{model:t.model,color:t.color,x:t.x,z:t.z,heading:t.heading,lockedForSale:!0,salePrice:t.price,displayName:`${t.name} (${t.colorName})`});this.cars.push(e),this.entries.push({spec:t,car:e})}}refreshPositions(){if(this.asphaltMesh){const t=this.asphaltMesh.geometry.attributes.position;for(let e=0;e<t.count;e++){const n=t.getX(e),s=t.getZ(e);t.setY(e,this.terrain.getSurfaceHeight(n,s)+.05)}t.needsUpdate=!0,this.asphaltMesh.geometry.computeVertexNormals()}for(const t of this.terrainSynced)t.obj.position.set(t.x,this.terrain.getSurfaceHeight(t.x,t.z)+t.yOff,t.z);this.kioskPos.set(pr,this.terrain.getSurfaceHeight(pr,mr),mr);for(const t of this.entries)t.car.snapToTerrain()}isNearKiosk(t){return this.player.active&&Math.hypot(t.x-this.kioskPos.x,t.z-this.kioskPos.z)<5}getNearestForSaleEntry(t){let e=null,n=4.5;for(const s of this.entries){if(!s.car.lockedForSale||s.car.exploded)continue;const o=Math.hypot(t.x-s.car.position.x,t.z-s.car.position.z);o<n&&(n=o,e=s)}return e}isNearInteraction(t){return this.isNearKiosk(t)||!!this.getNearestForSaleEntry(t)}getPromptText(t){const e=this.getNearestForSaleEntry(t);return e?`Autobazar Kudláček · Koupit ${e.spec.name} (${this.weaponSystem.formatKc(e.spec.price)}) [E]`:"Autobazar Kudláček · Nabídka vozů VW [E]"}buildModal(){this.modalEl=document.createElement("div"),this.modalEl.style.cssText="position:fixed;inset:0;z-index:65;display:none;align-items:center;justify-content:center;background:rgba(2,6,23,0.74);backdrop-filter:blur(4px);",document.body.appendChild(this.modalEl)}closeMenu(){this.menuOpen=!1,this.modalEl.style.display="none"}buyEntry(t){if(!t.car.lockedForSale){this.weaponSystem.showToast("Toto auto už vlastníš! Nasedni klávesou [E].");return}if(this.weaponSystem.money<t.spec.price){this.weaponSystem.showToast("Nemáš dost peněz! Vydělej si na střelnici nebo vyber z bankomatu.");return}this.weaponSystem.money-=t.spec.price,this.weaponSystem.updateWeaponVisibility(),t.car.lockedForSale=!1,this.closeMenu(),this.player.position.set(t.car.position.x+2.2,t.car.position.y,t.car.position.z),this.player.snapToTerrain(),this.weaponSystem.showToast(`Zakoupeno: ${t.spec.name} za ${this.weaponSystem.formatKc(t.spec.price)}! Nasedni [E].`,4.5)}openMenu(){var e;(e=document.exitPointerLock)==null||e.call(document),this.weaponSystem.setAiming(!1),this.weaponSystem.setFiring(!1),this.menuOpen=!0,(()=>{const n=document.createElement("div");n.style.cssText="width:min(540px,95vw);max-height:86vh;overflow-y:auto;background:#0f172a;color:#f8fafc;border:1px solid rgba(250,204,21,0.45);border-radius:16px;padding:18px;font-family:system-ui,sans-serif;box-shadow:0 20px 50px rgba(0,0,0,0.65);";const s=document.createElement("div");s.textContent="Autobazar Kudláček · Vozy VW & Škoda",s.style.cssText="font-size:17px;font-weight:800;color:#facc15;margin-bottom:4px;",n.appendChild(s);const o=document.createElement("div");o.textContent=`Hotovost: ${this.weaponSystem.formatKc(this.weaponSystem.money)}`,o.style.cssText="font-size:13px;color:#4ade80;font-weight:700;margin-bottom:12px;",n.appendChild(o);const r=document.createElement("div");r.style.cssText="display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px;margin-bottom:14px;";for(const c of this.entries){const h=!c.car.lockedForSale,d=document.createElement("div");d.style.cssText="display:flex;flex-direction:column;justify-content:space-between;gap:6px;padding:10px;border-radius:10px;background:#1e293b;border:1px solid rgba(255,255,255,0.12);";const u=document.createElement("div");u.innerHTML=`<div style="font-weight:700;font-size:13px;color:#f8fafc;">${c.spec.name}</div><div style="font-size:11px;color:#94a3b8;">Barva: ${c.spec.colorName}</div>`,d.appendChild(u);const p=document.createElement("button");p.type="button",p.textContent=h?"Vlastněno (nasednout [E])":`Koupit · ${this.weaponSystem.formatKc(c.spec.price)}`,p.disabled=h,p.style.cssText=h?"padding:7px 10px;border-radius:8px;border:none;background:#334155;color:#94a3b8;font:600 12px system-ui,sans-serif;cursor:default;":"padding:7px 10px;border-radius:8px;border:none;background:#eab308;color:#0f172a;font:700 12px system-ui,sans-serif;cursor:pointer;",p.addEventListener("click",()=>this.buyEntry(c)),d.appendChild(p),r.appendChild(d)}n.appendChild(r);const a=document.createElement("button");a.type="button",a.textContent="Zavřít [Esc]",a.style.cssText="width:100%;padding:8px;border-radius:10px;border:1px solid rgba(255,255,255,0.16);background:transparent;color:#94a3b8;font:600 13px system-ui,sans-serif;cursor:pointer;",a.addEventListener("click",()=>this.closeMenu()),n.appendChild(a),this.modalEl.innerHTML="",this.modalEl.appendChild(n)})(),this.modalEl.style.display="flex"}}const t2=document.getElementById("app"),Rh=document.getElementById("status-text"),Qn=document.getElementById("mode-badge"),e2=document.getElementById("speed-text"),n2=document.getElementById("coords-text"),Ca=document.getElementById("map-open-btn"),Qi=document.getElementById("map-modal"),Ye=document.getElementById("map-canvas"),Ra=document.getElementById("map-close-btn"),di=document.getElementById("map-zoom-city"),ui=document.getElementById("map-zoom-region"),yn=document.getElementById("interior-btn"),Oe=new vd;Oe.fog=new Ur(13098216,48e-5);const In=new Tn(60,window.innerWidth/window.innerHeight,.25,3500),nn=new ax({antialias:!0});nn.setSize(window.innerWidth,window.innerHeight);nn.setPixelRatio(Math.min(window.devicePixelRatio,2));nn.shadowMap.enabled=!0;nn.shadowMap.type=kh;nn.toneMapping=Gh;nn.toneMappingExposure=1.05;nn.outputColorSpace=ge;t2.appendChild(nn.domElement);const i2=new W(140,145,110).normalize(),Nd=new M(new Fe(2800,32,20),new xi({side:en,depthWrite:!1,uniforms:{uSunDir:{value:i2}},vertexShader:`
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
    `}));Oe.add(Nd);const s2=new Cd(14412542,7037005,.95);Oe.add(s2);const Mn=new Pd(16773590,1.85);Mn.position.set(140,145,110);Mn.castShadow=!0;Mn.shadow.mapSize.set(2048,2048);Mn.shadow.camera.near=20;Mn.shadow.camera.far=900;Mn.shadow.bias=-4e-4;Mn.shadow.normalBias=.03;const Br=260;Mn.shadow.camera.left=-Br;Mn.shadow.camera.right=Br;Mn.shadow.camera.top=Br;Mn.shadow.camera.bottom=-Br;Oe.add(Mn);Oe.add(Mn.target);const Ge=new e1,gn=new Dd(25),Lt=new q1(Oe,Ge,gn),Tc=new pi(Oe,Ge,gn,{model:"up",x:205.8,z:13,heading:Math.PI/2}),Ph=We(15.89738,49.09417),o2=new pi(Oe,Ge,gn,{model:"roomster",x:Ph.x,z:Ph.z,heading:Math.PI/2}),Zn=[Tc,o2];Lt.setCars(Zn);const zh=[14427686,2450411,4674921,13358561,1483594,15381256,16317180,16347926],r2=[{x:197.2,z:-9,h:-Math.PI/2},{x:197.2,z:-3.5,h:-Math.PI/2},{x:197.2,z:2,h:-Math.PI/2},{x:197.2,z:7.5,h:-Math.PI/2},{x:197.2,z:13,h:-Math.PI/2},{x:197.2,z:18.5,h:-Math.PI/2},{x:197.2,z:24,h:-Math.PI/2},{x:205.8,z:-9,h:Math.PI/2},{x:205.8,z:-3.5,h:Math.PI/2},{x:205.8,z:2,h:Math.PI/2},{x:205.8,z:7.5,h:Math.PI/2},{x:205.8,z:18.5,h:Math.PI/2},{x:205.8,z:24,h:Math.PI/2}],Rr=["up","roomster","vw_golf","vw_passat","vw_tiguan","vw_beetle","vw_transporter","skoda_fabia","skoda_octavia","skoda_kodiaq"];r2.forEach((i,t)=>{const e=zh[t%zh.length],n=new pi(Oe,Ge,gn,{model:Rr[t%Rr.length],color:e,x:i.x,z:i.z,heading:i.h+(t%2===0?.03:-.02)});Zn.push(n)});let Jt=null;const ye=new j1(Oe,Ge,Lt,Zn,gn),An=new Q1(Oe,Ge,gn,Zn,ye,Lt),es=document.createElement("button");es.type="button";es.style.cssText="position:fixed;left:50%;bottom:188px;transform:translateX(-50%);z-index:45;display:none;padding:10px 18px;border-radius:12px;background:rgba(15,23,42,0.92);color:#facc15;border:1px solid rgba(250,204,21,0.55);font:600 14px/1.2 system-ui,sans-serif;cursor:pointer;";document.body.appendChild(es);es.addEventListener("click",()=>An.openMenu());const wn=new Set;let Ii=.2,Zs=.35,_n=11,vo=.35,Kc=0,Pr=.72,wo=125,$c=!1;const Ui=We(os.kostel.lon,os.kostel.lat),Ro=A1();Lt.setIndoorCollisionWorld(Ro.collisionWorld);let Qe=!1,Od=.2,Fd=11;function jc(){Qe||Jt||(Lt.position.clone(),Od=Ii,Fd=_n,Qe=!0,Lt.indoorMode=!0,Lt.flying=!1,Lt.velocityY=0,Lt.onGround=!0,Oe.remove(Lt.mesh),Ro.scene.add(Lt.mesh),Lt.position.copy(Ro.spawnPos),Lt.mesh.position.copy(Lt.position),Ii=-Math.PI/2,Zs=.22,_n=7.5)}function kr(){Qe&&(Qe=!1,Lt.indoorMode=!1,Ro.scene.remove(Lt.mesh),Oe.add(Lt.mesh),Lt.position.set(Ui.x-24,0,Ui.z),Lt.velocityY=0,Lt.onGround=!0,Lt.snapToTerrain(),Ii=Od,_n=Fd)}yn==null||yn.addEventListener("click",()=>{Qe?kr():jc()});let Ve=null,we=null,ti=!1,rs=!1,Te=null,Pa=0;const Fs=document.createElement("div");Fs.style.cssText="position:fixed;inset:0;z-index:60;display:none;align-items:center;justify-content:center;background:rgba(2,6,23,0.68);backdrop-filter:blur(4px);";document.body.appendChild(Fs);const Li=document.createElement("button");Li.type="button";Li.textContent="Nastoupit do autobusu [E]";Li.style.cssText="position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:45;display:none;padding:10px 18px;border-radius:12px;background:rgba(15,23,42,0.9);color:#fde047;border:1px solid rgba(250,204,21,0.5);font:600 14px/1.2 system-ui,sans-serif;cursor:pointer;";document.body.appendChild(Li);Li.addEventListener("click",()=>Bd());function Ac(){rs=!1,Fs.style.display="none"}function Bd(i=null){var p;if(!we||we.isShuttleRiding()||Jt)return;const t=i||we.getNearestStationBus(Lt.position)||we.shuttleBus;(p=document.exitPointerLock)==null||p.call(document),rs=!0;const e=[{key:"blatnice",label:"Blatnice"},{key:"bohusice",label:"Bohušice"},{key:"bonov",label:"Boňov"},{key:"lesunky",label:"Lesůňky"},{key:"lukov",label:"Lukov"},{key:"ohrazenice",label:"Ohrazenice"},{key:"popovice",label:"Popovice"},{key:"prilozany",label:"Příložany"},{key:"pristpo",label:"Příštpo"},{key:"ratiborice",label:"Ratibořice"},{key:"vacenovice",label:"Vacenovice"}],n=document.createElement("div");n.style.cssText="width:min(420px,92vw);background:#0f172a;color:#f8fafc;border:1px solid rgba(255,255,255,0.18);border-radius:16px;padding:18px;font-family:system-ui,sans-serif;box-shadow:0 20px 50px rgba(0,0,0,0.55);";const s=document.createElement("div");s.textContent="Autobusová linka · Vyber cílovou obec (3 Kč/km)",s.style.cssText="font-size:15px;font-weight:700;margin-bottom:4px;color:#facc15;",n.appendChild(s);const o=document.createElement("div");o.textContent=`Hotovost: ${ye.formatKc(ye.money)}`,o.style.cssText="font-size:13px;font-weight:600;color:#4ade80;margin-bottom:12px;",n.appendChild(o);const r=document.createElement("div");r.style.cssText="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px;";const a=(l,g,x,m)=>{if(ye.money<m){ye.showToast(`Nemáš dost peněz na jízdenku (${m} Kč)! Zajdi k bankomatu.`);return}ye.money-=m,ye.updateWeaponVisibility(),ye.showToast(`Jízdenka ${x}: -${m} Kč`),Ac(),Lt.setActive(!1),Lt.flying=!1,Kc=0,Pr=.72,vo=(t==null?void 0:t.heading)??0,_n=Math.max(_n,14),we.startShuttleTrip(l,g,x,f=>{Lt.position.set(f.x+2.8,f.y,f.z),Lt.snapToTerrain(),Lt.setActive(!0),Qn.textContent="Chůze"},t)};for(const l of e){const g=os[l.key];if(!g)continue;const{x,z:m}=We(g.lon,g.lat),f=we.estimateShuttleDistance(x,m,t)/1e3,v=Math.max(1,Math.round(f*3)),_=document.createElement("button");_.type="button",_.innerHTML=`<div style="font-weight:700;">${l.label}</div><div style="font-size:11px;color:#fde047;">${f.toFixed(1)} km · ${v} Kč</div>`,_.style.cssText="padding:8px 10px;border-radius:10px;border:1px solid rgba(255,255,255,0.14);background:#1e293b;color:#f8fafc;font:600 13px/1.25 system-ui,sans-serif;cursor:pointer;text-align:left;",_.addEventListener("click",()=>a(x,m,l.label,v)),r.appendChild(_)}n.appendChild(r);const c=we.estimateShuttleDistance(-72.5,-238.5,t)/1e3,h=c<.05?0:Math.max(1,Math.round(c*3)),d=document.createElement("button");d.type="button",d.textContent=h>0?`Zpět na Autobusové nádraží (${c.toFixed(1)} km · ${h} Kč)`:"Zpět na Autobusové nádraží Jaroměřice",d.style.cssText="width:100%;padding:9px 12px;border-radius:10px;border:1px solid rgba(56,189,248,0.45);background:#0c4a6e;color:#e0f2fe;font:600 13px/1.2 system-ui,sans-serif;cursor:pointer;margin-bottom:8px;",d.addEventListener("click",()=>a(-72.5,-238.5,"Autobusové nádraží",h)),n.appendChild(d);const u=document.createElement("button");u.type="button",u.textContent="Zavřít [Esc]",u.style.cssText="width:100%;padding:8px 12px;border-radius:10px;border:1px solid rgba(255,255,255,0.14);background:transparent;color:#94a3b8;font:600 13px/1.2 system-ui,sans-serif;cursor:pointer;",u.addEventListener("click",Ac),n.appendChild(u),Fs.innerHTML="",Fs.appendChild(n),Fs.style.display="flex"}const Ue={cx:40,cz:30,scale:.42},Ih=(i,t)=>i>=-750&&i<=950&&t>=-650&&t<=750,Lh=(i,t,e=320,n=null)=>{const s=!!Jt,o=s?Jt.position:Lt.position;let r=Ve!=null&&Ve.findRoadPath?Ve.findRoadPath(o.x,o.z,i,t):[];!r||r.length===0?r=[{x:o.x,z:o.z}]:Math.hypot(r[0].x-o.x,r[0].z-o.z)>2&&r.unshift({x:o.x,z:o.z});const a=r[r.length-1];if(Math.hypot(a.x-i,a.z-t)>2.5&&r.push({x:i,z:t}),r.length<2){n&&n();return}const c=[0];let h=0;for(let l=1;l<r.length;l++)h+=Math.hypot(r[l].x-r[l-1].x,r[l].z-r[l-1].z),c.push(h);if(h<3){s?(Jt.position.set(i,0,t),Jt.snapToTerrain()):(Lt.position.set(i,0,t),Lt.snapToTerrain()),n&&n();return}const d=r[1].x-r[0].x,u=r[1].z-r[0].z,p=Math.atan2(-d,-u);vo=p,s?Jt.speed=0:(Lt.flying=!1,Lt.velocityY=0),Te={routePts:r,cumDist:c,totalDist:h,time:0,duration:Math.max(1.4,Math.min(9,h/e)),isCar:s,heading:p,speed:0,onDone:n}},Dh=(i,t,e="Mimo Jaroměřice")=>{Qe&&kr();const s=!!Jt?Jt.position:Lt.position,o=Ih(s.x,s.z),r=Ih(i,t);if(!o){ye.showToast("Z obcí je možný pouze rychlý transport autobusem! Nastup do autobusu [E].",4.5);return}if(!r){Math.hypot(s.x- -70,s.z- -236)<12?ye.showToast("Jsi u autobusu na nádraží. Můžeš nastoupit [E] a vybrat obec.",4):(ye.showToast("Přesun k autobusu na autobusové nádraží…",3),Lh(-70,-236,380,()=>{ye.showToast("Jsi u autobusu na nádraží. Můžeš nastoupit [E] a vybrat obec.",4)}));return}Lh(i,t,320,null)},kd=()=>{const i=new Set(["bonov","ohrazenice","popovice","prilozany","ratiborice","vacenovice"]),t=new Set(["blatnice","bohusice","lesunky","lukov","pristpo"]),e=[];for(const[n,s]of Object.entries(os)){const{x:o,z:r}=We(s.lon,s.lat),a=t.has(n)?"village":i.has(n)?"district":"landmark";e.push({key:n,label:s.label.replace(" Jaroměřice nad Rokytnou",""),x:o,z:r,cat:a})}return e.push({key:"sportovni_areal",label:"Sportovní areál",x:-351,z:8.5,cat:"landmark"}),e.push({key:"autobusove_nadrazi",label:"Autobusové nádraží",x:-74,z:-188,cat:"landmark"}),e.push({key:"bankomat",label:"Bankomat (Radnice)",x:203.8,z:47.2,cat:"landmark"}),e.push({key:"strelnice",label:"Střelnice (Obchod)",x:332.8,z:228.8,cat:"landmark"}),e.push({key:"auto",label:"Auto",x:Tc.position.x,z:Tc.position.z,cat:"landmark"}),e.push({key:"autobazar",label:"Autobazar Kudláček",x:-92,z:502,cat:"landmark"}),e},Po=()=>{if(!ti||!Ye)return;const i=Ye.getBoundingClientRect(),t=Math.min(2,window.devicePixelRatio||1),e=Math.max(300,Math.round(i.width)),n=Math.max(240,Math.round(i.height));(Ye.width!==e*t||Ye.height!==n*t)&&(Ye.width=e*t,Ye.height=n*t);const s=Ye.getContext("2d");s.setTransform(t,0,0,t,0,0),s.fillStyle="#0f172a",s.fillRect(0,0,e,n);const o=(u,p)=>({sx:e*.5+(u-Ue.cx)*Ue.scale,sy:n*.5+(p-Ue.cz)*Ue.scale});if(Ve!=null&&Ve.parkPolys){s.fillStyle="rgba(21, 128, 61, 0.42)";for(const u of Ve.parkPolys)u.length<3||(s.beginPath(),u.forEach((p,l)=>{const{sx:g,sy:x}=o(p.x,p.z);l===0?s.moveTo(g,x):s.lineTo(g,x)}),s.closePath(),s.fill())}if(Ve!=null&&Ve.waterPaths){s.strokeStyle="#0284c7",s.lineCap="round",s.lineJoin="round";for(const u of Ve.waterPaths)u.pts.length<2||(s.lineWidth=Math.max(1.5,u.width*Ue.scale*.7),s.beginPath(),u.pts.forEach((p,l)=>{const{sx:g,sy:x}=o(p.x,p.z);l===0?s.moveTo(g,x):s.lineTo(g,x)}),s.stroke())}if(Ve!=null&&Ve.roadPaths){s.strokeStyle="#64748b",s.lineCap="round",s.lineJoin="round",s.lineWidth=Math.max(1,5.5*Ue.scale);for(const u of Ve.roadPaths)u.length<2||(s.beginPath(),u.forEach((p,l)=>{const{sx:g,sy:x}=o(p.x,p.z);l===0?s.moveTo(g,x):s.lineTo(g,x)}),s.stroke())}const r=kd(),a={landmark:"#facc15",district:"#4ade80",village:"#38bdf8"};s.font="600 11px system-ui, sans-serif",s.textBaseline="middle";for(const u of r){const{sx:p,sy:l}=o(u.x,u.z);if(p<-40||p>e+40||l<-20||l>n+20)continue;s.fillStyle=a[u.cat],s.beginPath(),s.arc(p,l,5.5,0,Math.PI*2),s.fill(),s.strokeStyle="#0f172a",s.lineWidth=1.5,s.stroke();const g=s.measureText(u.label).width;s.fillStyle="rgba(15, 23, 42, 0.84)",s.fillRect(p+8,l-8,g+8,16),s.fillStyle="#f8fafc",s.fillText(u.label,p+12,l)}const c=Jt?Jt.position:Lt.position,{sx:h,sy:d}=o(c.x,c.z);s.fillStyle="#ef4444",s.beginPath(),s.arc(h,d,6.5,0,Math.PI*2),s.fill(),s.strokeStyle="#ffffff",s.lineWidth=2,s.stroke()},Hd=i=>{i==="region"?(Ue.cx=-100,Ue.cz=200,Ue.scale=.068,ui==null||ui.classList.add("active"),di==null||di.classList.remove("active")):(Ue.cx=40,Ue.cz=30,Ue.scale=.42,di==null||di.classList.add("active"),ui==null||ui.classList.remove("active")),Po()},as=(i=null)=>{var t;ti=i!==null?i:!ti,Qi==null||Qi.classList.toggle("hidden",!ti),ti&&(wn.clear(),(t=document.exitPointerLock)==null||t.call(document),Po(),requestAnimationFrame(Po))};Ca==null||Ca.addEventListener("click",()=>as(!0));Ra==null||Ra.addEventListener("click",()=>as(!1));di==null||di.addEventListener("click",()=>Hd("city"));ui==null||ui.addEventListener("click",()=>Hd("region"));Qi==null||Qi.addEventListener("click",i=>{i.target===Qi&&as(!1)});let Kn=null;Ye==null||Ye.addEventListener("pointerdown",i=>{var t;Kn={x:i.clientX,y:i.clientY,cx:Ue.cx,cz:Ue.cz,moved:!1},(t=Ye.setPointerCapture)==null||t.call(Ye,i.pointerId)});Ye==null||Ye.addEventListener("pointermove",i=>{if(!Kn)return;const t=i.clientX-Kn.x,e=i.clientY-Kn.y;Math.hypot(t,e)>4&&(Kn.moved=!0),Ue.cx=Kn.cx-t/Ue.scale,Ue.cz=Kn.cz-e/Ue.scale,Po()});Ye==null||Ye.addEventListener("pointerup",i=>{if(!Kn)return;const t=!Kn.moved;if(Kn=null,!t)return;const e=Ye.getBoundingClientRect(),n=i.clientX-e.left,s=i.clientY-e.top,o=e.width,r=e.height,a=kd();let c=null,h=16;for(const p of a){const l=o*.5+(p.x-Ue.cx)*Ue.scale,g=r*.5+(p.z-Ue.cz)*Ue.scale,x=Math.hypot(n-l,s-g);x<h&&(h=x,c=p)}if(c){const p=c.key==="auto"?2.5:18;Dh(c.x,c.z+p,c.label),as(!1);return}const d=Ue.cx+(n-o*.5)/Ue.scale,u=Ue.cz+(s-r*.5)/Ue.scale;Dh(d,u,"Mimo Jaroměřice"),as(!1)});Ye==null||Ye.addEventListener("wheel",i=>{i.preventDefault();const t=i.deltaY<0?1.18:1/1.18;Ue.scale=Math.max(.03,Math.min(2.5,Ue.scale*t)),Po()},{passive:!1});window.addEventListener("keydown",i=>{if(i.code==="Space"&&!i.repeat&&Lt.active){const t=performance.now();if(t-Pa<320){const e=Lt.toggleFly();Qn.textContent=e?"Létání":"Chůze",Pa=0}else Pa=t}wn.add(i.code),i.code==="KeyE"&&(Qe?kr():ye.isNearAtm(Lt.position)&&!Jt&&!(we!=null&&we.isShuttleRiding())?ye.openAtmMenu():ye.isNearShootingRange(Lt.position)&&!Jt&&!(we!=null&&we.isShuttleRiding())?ye.openShopMenu():ye.isNearTargetRange(Lt.position)&&!Jt&&!(we!=null&&we.isShuttleRiding())?ye.toggleTargetMinigame():An.isNearInteraction(Lt.position)&&!Jt&&!(we!=null&&we.isShuttleRiding())?An.openMenu():we!=null&&we.isNearShuttleBus(Lt.position)&&!Jt&&!we.isShuttleRiding()?Bd():!Gd()&&!Jt&&Math.hypot(Lt.position.x-Ui.x,Lt.position.z-Ui.z)<26&&jc()),i.code==="KeyT"&&(Ge.enabled=!Ge.enabled,Ge.updateGeometry(),Lt.snapToTerrain(),Zn.forEach(t=>t.snapToTerrain()),An.refreshPositions()),i.code==="KeyO"&&(Ve!=null&&Ve.toggleOrtofotoRoofs)&&Ve.toggleOrtofotoRoofs(),i.code==="KeyM"&&as(),i.code==="Escape"&&(ti&&as(!1),rs&&Ac(),An.menuOpen&&An.closeMenu(),ye.menuOpen?ye.closeMenus():ye.minigameActive&&!ti&&!rs&&!An.menuOpen&&ye.stopTargetMinigame())});window.addEventListener("keyup",i=>wn.delete(i.code));nn.domElement.addEventListener("click",()=>{var i,t;document.pointerLockElement!==nn.domElement&&((t=(i=nn.domElement).requestPointerLock)==null||t.call(i))});nn.domElement.addEventListener("contextmenu",i=>i.preventDefault());window.addEventListener("mousedown",i=>{ti||rs||ye.menuOpen||An.menuOpen||(i.button===1?(i.preventDefault(),$c=!0):i.button===0&&document.pointerLockElement===nn.domElement?!Jt&&!Qe&&(ye.setFiring(!0),ye.shoot(In)):i.button===2&&!Jt&&!Qe&&ye.setAiming(!0))});window.addEventListener("mouseup",i=>{i.button===1?$c=!1:i.button===0?ye.setFiring(!1):i.button===2&&ye.setAiming(!1)});window.addEventListener("mousemove",i=>{(document.pointerLockElement===nn.domElement||$c)&&(we!=null&&we.isShuttleRiding()?(Kc-=i.movementX*.004,Pr=Math.max(.12,Math.min(1.42,Pr+i.movementY*.0035))):(Ii-=i.movementX*.0028,Zs=Math.max(.08,Math.min(1.35,Zs+i.movementY*.0025))))});window.addEventListener("wheel",i=>{if(we!=null&&we.isShuttleRiding()){wo=Math.max(12,Math.min(280,wo+i.deltaY*.08));return}if(!ti&&!Jt&&!Qe&&ye.hasAnyWeapon()&&!i.ctrlKey&&!i.shiftKey){ye.cycleWeapon(i.deltaY>0?1:-1);return}_n=Math.max(4,Math.min(45,_n+i.deltaY*.01))},{passive:!0});window.addEventListener("resize",()=>{In.aspect=window.innerWidth/window.innerHeight,In.updateProjectionMatrix(),nn.setSize(window.innerWidth,window.innerHeight)});function Gd(){if(Jt)return Jt.occupied=!1,Lt.position.set(Jt.position.x+2.4,Jt.position.y,Jt.position.z),Lt.setActive(!0),Jt=null,Qn.textContent=Lt.flying?"Létání":"Chůze",Qn.classList.remove("driving"),!0;{let i=null,t=5.5;for(const e of Zn){if(e.exploded||e.lockedForSale)continue;const n=Lt.position.distanceTo(e.position);n<t&&(t=n,i=e)}if(i){i.occupied=!0,i.takenByPlayer=!0,Jt=i,Lt.setActive(!1);const e={bus:"Autobus",roomster:"Roomster",vw_golf:"VW Golf",vw_passat:"VW Passat",vw_tiguan:"VW Tiguan",vw_transporter:"VW Transporter",vw_beetle:"VW Brouk",skoda_fabia:"Škoda Fabia",skoda_octavia:"Škoda Octavia",skoda_kodiaq:"Škoda Kodiaq",up:"VW up!"};return Qn.textContent=i.displayName||e[i.modelType]||"VW up!",Qn.classList.add("driving"),!0}}return!1}const Sn=document.getElementById("touch-joystick"),zr=document.getElementById("touch-knob"),Cn=document.getElementById("btn-touch-fly"),gr=document.getElementById("btn-touch-sprint"),Un=document.getElementById("btn-touch-down"),lo=document.getElementById("btn-touch-action"),_o=document.getElementById("btn-touch-repair"),fo=document.getElementById("btn-touch-jump");let zo=null;const Vd=(i,t)=>{if(!Sn||!zr)return;const e=Sn.getBoundingClientRect(),n=e.left+e.width*.5,s=e.top+e.height*.5,o=e.width*.38;let r=i-n,a=t-s;const c=Math.hypot(r,a);c>o&&(r=r/c*o,a=a/c*o),zr.style.transform=`translate(${r}px, ${a}px)`;const h=r/o,d=-a/o;Lt.touchMoveX=h,Lt.touchMoveY=d,Jt&&(Jt.touchSteer=-h,Jt.touchThrottle=d)},Wd=()=>{zo=null,zr&&(zr.style.transform="translate(0px, 0px)"),Lt.touchMoveX=0,Lt.touchMoveY=0,Jt&&(Jt.touchSteer=0,Jt.touchThrottle=0)};Sn==null||Sn.addEventListener("touchstart",i=>{if(i.preventDefault(),zo===null&&i.changedTouches.length>0){const t=i.changedTouches[0];zo=t.identifier,Vd(t.clientX,t.clientY)}},{passive:!1});Sn==null||Sn.addEventListener("touchmove",i=>{i.preventDefault();for(const t of i.changedTouches)if(t.identifier===zo){Vd(t.clientX,t.clientY);break}},{passive:!1});Sn==null||Sn.addEventListener("touchend",i=>{for(const t of i.changedTouches)t.identifier===zo&&Wd()});Sn==null||Sn.addEventListener("touchcancel",Wd);let Bs=null,Cc=0,Rc=0,Mo=0;nn.domElement.addEventListener("touchstart",i=>{if(i.touches.length===1&&Bs===null){const t=i.touches[0];Bs=t.identifier,Cc=t.clientX,Rc=t.clientY}else i.touches.length===2&&(Bs=null,Mo=Math.hypot(i.touches[0].clientX-i.touches[1].clientX,i.touches[0].clientY-i.touches[1].clientY))},{passive:!0});nn.domElement.addEventListener("touchmove",i=>{if(i.touches.length===1&&Bs!==null){const t=i.touches[0];t.identifier===Bs&&(Ii-=(t.clientX-Cc)*.0055,Zs=Math.max(.08,Math.min(1.35,Zs+(t.clientY-Rc)*.0045)),Cc=t.clientX,Rc=t.clientY)}else if(i.touches.length===2){const t=Math.hypot(i.touches[0].clientX-i.touches[1].clientX,i.touches[0].clientY-i.touches[1].clientY);Mo>0&&(_n=Math.max(4,Math.min(45,_n-(t-Mo)*.08))),Mo=t}},{passive:!0});nn.domElement.addEventListener("touchend",i=>{i.touches.length===0&&(Bs=null,Mo=0)});const Xd=(i,t)=>{if(!i)return;i.addEventListener("pointerdown",n=>{n.preventDefault(),wn.add(t),i.classList.add("is-active")});const e=()=>{wn.delete(t),i.classList.remove("is-active")};i.addEventListener("pointerup",e),i.addEventListener("pointercancel",e),i.addEventListener("pointerleave",e)};Xd(fo,"Space");Xd(Un,"KeyC");let xr=!1;gr==null||gr.addEventListener("click",()=>{xr=!xr,xr?wn.add("ShiftLeft"):wn.delete("ShiftLeft"),gr.classList.toggle("is-active",xr)});Cn==null||Cn.addEventListener("click",()=>{if(!Lt.active)return;const i=Lt.toggleFly();Qn.textContent=i?"Létání":"Chůze",Cn.classList.toggle("is-active",i),Un==null||Un.classList.toggle("hidden",!i)});lo==null||lo.addEventListener("click",()=>{Qe?kr():!Gd()&&!Jt&&Math.hypot(Lt.position.x-Ui.x,Lt.position.z-Ui.z)<26&&jc(),Jt?(lo.textContent="Vystoupit",Cn==null||Cn.classList.add("hidden"),Un==null||Un.classList.add("hidden"),fo&&(fo.textContent="Brzda")):(lo.textContent="Auto [E]",Cn==null||Cn.classList.remove("hidden"),Un==null||Un.classList.toggle("hidden",!Lt.flying),fo&&(fo.textContent="Skok"))});_o==null||_o.addEventListener("click",()=>{Jt==null||Jt.repair()});const za=document.getElementById("loading-screen"),Uh=document.getElementById("loading-bar"),Nh=document.getElementById("loading-status");function vr(i,t){Uh&&(Uh.style.width=`${i}%`),Nh&&t&&(Nh.textContent=t)}function a2(){za&&(za.style.opacity="0",setTimeout(()=>{za.style.display="none"},460))}async function c2(){try{vr(20,"Načítám výškopisný terén (ČÚZK DEM)…");const i=await Ge.loadOptionalDem("/terrain.json"),t=Ge.createMesh(12e3,480);Oe.add(t),vr(45,"Načítám budovy, silnice a řeku (map.geojson)…");const e=await L1(Oe,Ge,gn);Ve=e,Lt.setLandmarkGroup(e.landmarkGroup),Lt.setRoofMeshes(e.roofMeshes),Lt.setGroundMeshes(e.roadMeshes),vr(75,"Stavím park, náměstí, dopravu a linkové autobusy…"),we=new $1(Oe,Ge,gn,e.roadPaths,Zn,96,e.busRoute,e.findRoadPath);const n=["blatnice","bohusice","bonov","lesunky","lukov","ohrazenice","popovice","prilozany","pristpo","ratiborice","vacenovice"].map(h=>{const d=os[h];if(!d)return null;const u=We(d.lon,d.lat);return{key:h,label:d.label,x:u.x,z:u.z}}).filter(Boolean);we.spawnVillageBuses(n);const s=Y1(Oe,Ge,gn),o=y1(Oe,Ge,gn),r=b1(Oe,Ge);if(r!=null&&r.slots){const h=[14427686,2450411,16317180,1483594,9741240,16347926,1976635,15381256];r.slots.forEach((d,u)=>{if(u%3===1)return;const p=new pi(Oe,Ge,gn,{model:Rr[u%Rr.length],color:h[u%h.length],x:d.x,z:d.z,heading:d.h+(u%2===0?.03:-.02)});Zn.push(p)})}Lt.setGroundMeshes([...e.roadMeshes||[],...(s==null?void 0:s.walkMeshes)||[],...o||[],...r!=null&&r.groundMesh?[r.groundMesh]:[]]),C1(Oe,Ge,gn),S1(Oe,Ge,gn),T1(Oe,Ge,gn),E1(Oe,Ge,gn);const a=M1(Oe,Ge);Oe.add(bc("Hora Ebott",a.pos.x,a.baseY+a.peakH+5,a.pos.z));const c=i?"ČÚZK DEM":"údolí Rokytné";Rh.textContent=`Načteno (${e.sourceName}): ${e.buildingCount} budov, ${e.roadCount} cest, ${e.landmarkCount} dominant (${c})`}catch(i){Rh.textContent=`Chyba načtení mapy: ${i.message}`}finally{Lt.snapToTerrain(),ye.refreshPositions(),An.refreshPositions(),Zn.forEach(i=>i.snapToTerrain()),vr(100,"Svět připraven!"),setTimeout(a2,250)}}c2();const l2=new jx,Ia=new Yc,Oh=new W,Fh=new W;function Zd(){requestAnimationFrame(Zd);const i=Math.min(.05,l2.getDelta());let t=0;if(Te){Te.time+=i;const E=Math.min(1,Te.time/Te.duration),U=E*E*(3-2*E)*Te.totalDist;let z=0;for(;z<Te.cumDist.length-2&&Te.cumDist[z+1]<U;)z++;const O=Te.cumDist[z],F=Te.cumDist[z+1],V=Math.max(.01,F-O),Y=Math.max(0,Math.min(1,(U-O)/V)),at=Te.routePts[z],it=Te.routePts[z+1],_t=it.x-at.x,St=it.z-at.z,xt=_t/V,K=St/V,et=Te.isCar?1.5:0,ot=at.x+_t*Y-K*et,rt=at.z+St*Y+xt*et,vt=Ge.getSurfaceHeight(ot,rt)+(Te.isCar?.24:.03);Te.heading=Math.atan2(-xt,-K);const At=6*E*(1-E);if(Te.speed=Te.totalDist/Te.duration*At,t=Te.speed,Te.isCar&&Jt){Jt.position.set(ot,vt,rt),Jt.heading=Te.heading,Jt.mesh.position.copy(Jt.position),Jt.mesh.rotation.order="YXZ",Jt.mesh.rotation.y=Te.heading;const pt=Ge.getSurfaceHeight(ot+xt*1.5,rt+K*1.5)+.24;Jt.mesh.rotation.x=Math.atan2(pt-vt,1.5);for(const Ut of Jt.wheels)Ut.rotation.x-=Math.min(45,Te.speed)*i*3}else{Lt.position.set(ot,vt,rt),Lt.yaw=Te.heading+Math.PI,Lt.walkPhase+=i*18;const pt=Math.sin(Lt.walkPhase)*.55;Lt.leftLeg.rotation.x=pt,Lt.rightLeg.rotation.x=-pt,Lt.leftArm.rotation.x=-pt*.85,Lt.rightArm.rotation.x=pt*.85,Lt.mesh.position.copy(Lt.position),Lt.mesh.rotation.y=Lt.yaw}if(E>=1){const pt=Te.isCar,Ut=Te.onDone;Te=null,pt&&Jt?Jt.snapToTerrain():Lt.snapToTerrain(),Ut&&Ut()}}else t=Lt.update(i,wn,Ii);Qe&&(Lt.flying=!1,Lt.position.y<0&&(Lt.position.y=0),Lt.position.x=Math.max(-13.5,Math.min(20,Lt.position.x)),Lt.position.z=Math.max(-11.5,Math.min(11.5,Lt.position.z)),Lt.mesh.position.copy(Lt.position),_n=Math.min(_n,13.5)),we&&!Qe&&we.update(i),Qe||K1(Zn),ye.update(i,Ii,In);let e=0;for(const E of Zn){if(Te&&Te.isCar&&E===Jt){e=Te.speed;continue}const I=E.update(i,wn);E===Jt&&(e=I)}const n=we==null?void 0:we.getRidingBus(),s=!!n,o=!!Te,r=n?n.position:Jt?Jt.position:Lt.position,a=n?n.speed:Jt?e:t,c=ye.isAiming&&!Jt&&!s&&!o&&!Qe&&ye.currentWeapon!=="none";if(!ti&&!rs&&!ye.menuOpen&&!An.menuOpen){const E=wn.has("Equal")||wn.has("NumpadAdd")||wn.has("PageUp"),I=wn.has("Minus")||wn.has("NumpadSubtract")||wn.has("PageDown");if(E||I){const U=(I?1:0)-(E?1:0);s?wo=Math.max(12,Math.min(280,wo+U*65*i)):_n=Math.max(4,Math.min(45,_n+U*22*i))}}const h=c?48:s||o?52:60;Math.abs(In.fov-h)>.1&&(In.fov+=(h-In.fov)*Math.min(1,i*12),In.updateProjectionMatrix());const d=!Jt&&!s&&!o&&!Qe&&ye.currentWeapon!=="none",u=r.y+(s||o?1.5:(Jt==null?void 0:Jt.modelType)==="bus"?2.2:Jt?1.6:d?2.28:1.7);if(s||o){let I=(n?n.heading:Te.heading)+Kc-vo;for(;I>Math.PI;)I-=Math.PI*2;for(;I<-Math.PI;)I+=Math.PI*2;vo+=I*Math.min(1,i*4.5)}const p=s||o?vo:Ii,l=s?Pr:o?.58:Zs,g=Math.sin(p)*Math.cos(l),x=Math.sin(l),m=Math.cos(p)*Math.cos(l);let f=s?wo:o?Te.isCar?82:46:c?Math.min(_n,3.1):_n;if(!Qe&&!s&&!o){if(Ve!=null&&Ve.landmarkGroup){Fh.set(g,x,m);for(const E of[0,-.35]){Oh.set(r.x,u+E,r.z),Ia.set(Oh,Fh),Ia.far=f;const I=Ia.intersectObjects(Ve.landmarkGroup.children,!0);I.length>0&&(f=Math.min(f,Math.max(.25,I[0].distance-.38)))}}for(let E=.25;E<=f;E+=.25){const I=r.x+g*E,U=u+x*E,z=r.z+m*E;if(gn.resolveCircle(I,z,.42,U).collided){f=Math.min(f,Math.max(.25,E-.35));break}}}!Jt&&(Lt!=null&&Lt.mesh)&&(Lt.mesh.visible=f>=.55);const v=Math.cos(p),_=-Math.sin(p),w=c?.55:0,T=r.x+v*w,b=r.z+_*w,A=T+g*f;let C=u+x*f;const S=b+m*f;if(!Qe){const E=Ge.getSurfaceHeight(A,S)+.45;C<E&&(C=E)}if(In.position.set(A,C,S),In.lookAt(T,u,b),Nd.position.copy(In.position),Mn.position.set(r.x+140,r.y+145,r.z+110),Mn.target.position.copy(r),Qe)Qn.textContent="Kostel sv. Markéty",yn==null||yn.classList.remove("hidden"),yn&&(yn.textContent="Odejít z kostela [E]"),Li.style.display="none";else if(n)Qn.textContent=`Autobus → ${n.destLabel}`,Li.style.display="none",yn==null||yn.classList.add("hidden");else{Jt||(Qn.textContent=Lt.flying?"Létání":"Chůze");const E=!Jt&&!rs&&(we==null?void 0:we.isNearShuttleBus(Lt.position));Li.style.display=E?"block":"none",!Jt&&!An.menuOpen&&!ye.menuOpen&&An.isNearInteraction(Lt.position)?(es.textContent=An.getPromptText(Lt.position),es.style.display="block"):es.style.display="none";const U=!Jt&&!E&&Math.hypot(Lt.position.x-Ui.x,Lt.position.z-Ui.z)<26;yn&&(yn.classList.toggle("hidden",!U),U&&(yn.textContent="Vstoupit do kostela [E]"))}e2.textContent=`${Math.round(a*3.6)} km/h`,_o&&_o.classList.toggle("hidden",!(Jt&&Jt.health<99)),Un&&!Jt&&(Un.classList.toggle("hidden",!Lt.flying),Cn==null||Cn.classList.toggle("is-active",Lt.flying));const y=Ld(r.x,r.z);n2.textContent=`${y.lat.toFixed(5)}° N, ${y.lon.toFixed(5)}° E`,nn.render(Qe?Ro.scene:Oe,In)}Zd();
